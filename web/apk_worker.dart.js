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
if(a[b]!==s){A.v1(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.i(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.mg(b)
return new s(c,this)}:function(){if(s===null)s=A.mg(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.mg(a).prototype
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
mn(a,b,c,d){return{i:a,p:b,e:c,x:d}},
l2(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.ml==null){A.uE()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.b(A.ns("Return interceptor for "+A.H(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.jW
if(o==null)o=$.jW=A.l1(n)
p=q[o]}if(p!=null)return p
p=A.uM(a)
if(p!=null)return p
if(typeof a=="function")return B.d5
s=Object.getPrototypeOf(a)
if(s==null)return B.aA
if(s===Object.prototype)return B.aA
if(typeof q=="function"){o=$.jW
if(o==null)o=$.jW=A.l1(n)
Object.defineProperty(q,o,{value:B.Z,enumerable:false,writable:true,configurable:true})
return B.Z}return B.Z},
i6(a,b){if(a<0||a>4294967295)throw A.b(A.ad(a,0,4294967295,"length",null))
return J.pR(new Array(a),b)},
n7(a,b){if(a<0)throw A.b(A.K("Length must be a non-negative integer: "+a,null))
return A.i(new Array(a),b.h("G<0>"))},
cN(a,b){if(a<0)throw A.b(A.K("Length must be a non-negative integer: "+a,null))
return A.i(new Array(a),b.h("G<0>"))},
pR(a,b){var s=A.i(a,b.h("G<0>"))
s.$flags=1
return s},
pS(a,b){var s=t.e8
return J.pp(s.a(a),s.a(b))},
n8(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
pU(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.n8(r))break;++b}return b},
pV(a,b){var s,r,q
for(s=a.length;b>0;b=r){r=b-1
if(!(r<s))return A.a(a,r)
q=a.charCodeAt(r)
if(q!==32&&q!==13&&!J.n8(q))break}return b},
cG(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.dE.prototype
return J.fh.prototype}if(typeof a=="string")return J.by.prototype
if(a==null)return J.dF.prototype
if(typeof a=="boolean")return J.fg.prototype
if(Array.isArray(a))return J.G.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bz.prototype
if(typeof a=="symbol")return J.cP.prototype
if(typeof a=="bigint")return J.cO.prototype
return a}if(a instanceof A.E)return a
return J.l2(a)},
be(a){if(typeof a=="string")return J.by.prototype
if(a==null)return a
if(Array.isArray(a))return J.G.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bz.prototype
if(typeof a=="symbol")return J.cP.prototype
if(typeof a=="bigint")return J.cO.prototype
return a}if(a instanceof A.E)return a
return J.l2(a)},
bs(a){if(a==null)return a
if(Array.isArray(a))return J.G.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bz.prototype
if(typeof a=="symbol")return J.cP.prototype
if(typeof a=="bigint")return J.cO.prototype
return a}if(a instanceof A.E)return a
return J.l2(a)},
uy(a){if(typeof a=="number")return J.cj.prototype
if(a==null)return a
if(!(a instanceof A.E))return J.c2.prototype
return a},
ou(a){if(typeof a=="number")return J.cj.prototype
if(typeof a=="string")return J.by.prototype
if(a==null)return a
if(!(a instanceof A.E))return J.c2.prototype
return a},
uz(a){if(typeof a=="string")return J.by.prototype
if(a==null)return a
if(!(a instanceof A.E))return J.c2.prototype
return a},
ho(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.bz.prototype
if(typeof a=="symbol")return J.cP.prototype
if(typeof a=="bigint")return J.cO.prototype
return a}if(a instanceof A.E)return a
return J.l2(a)},
pl(a,b){if(typeof a=="number"&&typeof b=="number")return a+b
return J.ou(a).v(a,b)},
S(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.cG(a).a3(a,b)},
pm(a,b){if(typeof a=="number"&&typeof b=="number")return a>=b
return J.uy(a).aF(a,b)},
b_(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.uK(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.be(a).q(a,b)},
ht(a,b,c){return J.bs(a).i(a,b,c)},
pn(a,b){return J.bs(a).l(a,b)},
po(a,b){return J.uz(a).fa(a,b)},
eE(a){return J.ho(a).fb(a)},
dg(a,b,c){return J.ho(a).c5(a,b,c)},
hu(a){return J.ho(a).fc(a)},
cc(a,b,c){return J.ho(a).c6(a,b,c)},
pp(a,b){return J.ou(a).J(a,b)},
lp(a,b){return J.be(a).G(a,b)},
hv(a,b){return J.bs(a).a2(a,b)},
pq(a,b,c,d){return J.bs(a).bv(a,b,c,d)},
bf(a){return J.cG(a).gL(a)},
mQ(a){return J.be(a).gT(a)},
pr(a){return J.be(a).gaR(a)},
bv(a){return J.bs(a).gE(a)},
a5(a){return J.be(a).gj(a)},
ps(a){return J.ho(a).gfs(a)},
mR(a){return J.cG(a).gX(a)},
pt(a){return J.bs(a).gaO(a)},
pu(a,b,c,d,e){return J.bs(a).F(a,b,c,d,e)},
hw(a,b){return J.bs(a).aI(a,b)},
pv(a,b,c){return J.bs(a).aP(a,b,c)},
pw(a,b){return J.bs(a).dL(a,b)},
px(a){return J.bs(a).fG(a)},
bQ(a){return J.cG(a).k(a)},
fe:function fe(){},
fg:function fg(){},
dF:function dF(){},
dH:function dH(){},
bW:function bW(){},
fx:function fx(){},
c2:function c2(){},
bz:function bz(){},
cO:function cO(){},
cP:function cP(){},
G:function G(a){this.$ti=a},
ff:function ff(){},
i7:function i7(a){this.$ti=a},
cd:function cd(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
cj:function cj(){},
dE:function dE(){},
fh:function fh(){},
by:function by(){}},A={lz:function lz(){},
n0(a,b,c){if(t.O.b(a))return new A.e9(a,b.h("@<0>").O(c).h("e9<1,2>"))
return new A.ce(a,b.h("@<0>").O(c).h("ce<1,2>"))},
nb(a){return new A.cQ("Field '"+a+"' has been assigned during initialization.")},
i9(a){return new A.cQ("Field '"+a+"' has not been initialized.")},
pW(a){return new A.cQ("Field '"+a+"' has already been initialized.")},
ox(a){var s,r=a^48
if(r<=9)return r
s=a|32
if(97<=s&&s<=102)return s-87
return-1},
bJ(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
is(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
eC(a,b,c){return a},
mm(a){var s,r
for(s=$.aY.length,r=0;r<s;++r)if(a===$.aY[r])return!0
return!1},
cq(a,b,c,d){A.aE(b,"start")
if(c!=null){A.aE(c,"end")
if(b>c)A.d(A.ad(b,0,c,"start",null))}return new A.cp(a,b,c,d.h("cp<0>"))},
q_(a,b,c,d){if(t.O.b(a))return new A.dw(a,b,c.h("@<0>").O(d).h("dw<1,2>"))
return new A.bE(a,b,c.h("@<0>").O(d).h("bE<1,2>"))},
no(a,b,c){var s="count"
if(t.O.b(a)){A.hX(b,s,t.S)
A.aE(b,s)
return new A.cM(a,b,c.h("cM<0>"))}A.hX(b,s,t.S)
A.aE(b,s)
return new A.bH(a,b,c.h("bH<0>"))},
dD(){return new A.bl("No element")},
n6(){return new A.bl("Too many elements")},
n5(){return new A.bl("Too few elements")},
ct:function ct(a){this.a=0
this.b=a},
c6:function c6(){},
dt:function dt(a,b){this.a=a
this.$ti=b},
ce:function ce(a,b){this.a=a
this.$ti=b},
e9:function e9(a,b){this.a=a
this.$ti=b},
e7:function e7(){},
bw:function bw(a,b){this.a=a
this.$ti=b},
cQ:function cQ(a){this.a=a},
iq:function iq(){},
o:function o(){},
ac:function ac(){},
cp:function cp(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
bD:function bD(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bE:function bE(a,b,c){this.a=a
this.b=b
this.$ti=c},
dw:function dw(a,b,c){this.a=a
this.b=b
this.$ti=c},
dM:function dM(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
aD:function aD(a,b,c){this.a=a
this.b=b
this.$ti=c},
am:function am(a,b,c){this.a=a
this.b=b
this.$ti=c},
cr:function cr(a,b,c){this.a=a
this.b=b
this.$ti=c},
dA:function dA(a,b,c){this.a=a
this.b=b
this.$ti=c},
dB:function dB(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
bH:function bH(a,b,c){this.a=a
this.b=b
this.$ti=c},
cM:function cM(a,b,c){this.a=a
this.b=b
this.$ti=c},
e0:function e0(a,b,c){this.a=a
this.b=b
this.$ti=c},
dx:function dx(a){this.$ti=a},
dy:function dy(a){this.$ti=a},
aB:function aB(){},
c0:function c0(a,b){this.a=a
this.$ti=b},
et:function et(){},
oJ(a){var s=A.oI(a)
if(s!=null)return s
return"minified:"+a},
uK(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.aU.b(a)},
H(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.bQ(a)
return s},
dV(a){var s,r=$.ng
if(r==null)r=$.ng=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
lJ(a,b){var s,r,q,p,o,n=null,m=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(m==null)return n
if(3>=m.length)return A.a(m,3)
s=m[3]
if(b==null){if(s!=null)return parseInt(a,10)
if(m[2]!=null)return parseInt(a,16)
return n}if(b<2||b>36)throw A.b(A.ad(b,2,36,"radix",n))
if(b===10&&s!=null)return parseInt(a,10)
if(b<10||s==null){r=b<=10?47+b:86+b
q=m[1]
for(p=q.length,o=0;o<p;++o)if((q.charCodeAt(o)|32)>r)return n}return parseInt(a,b)},
fy(a){var s,r,q,p
if(a instanceof A.E)return A.aM(A.aN(a),null)
s=J.cG(a)
if(s===B.d4||s===B.d6||t.ak.b(a)){r=B.a6(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.aM(A.aN(a),null)},
nh(a){var s,r,q
if(a==null||typeof a=="number"||A.kx(a))return J.bQ(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.bV)return a.k(0)
if(a instanceof A.bp)return a.f6(!0)
s=$.pf()
for(r=0;r<1;++r){q=s[r].jG(a)
if(q!=null)return q}return"Instance of '"+A.fy(a)+"'"},
q4(){return Date.now()},
q6(){var s,r
if($.im!==0)return
$.im=1000
if(typeof window=="undefined")return
s=window
if(s==null)return
if(!!s.dartUseDateNowForTicks)return
r=s.performance
if(r==null)return
if(typeof r.now!="function")return
$.im=1e6
$.lK=new A.il(r)},
nf(a){var s,r,q,p,o=a.length
if(o<=500)return String.fromCharCode.apply(null,a)
for(s="",r=0;r<o;r=q){q=r+500
p=q<o?q:o
s+=String.fromCharCode.apply(null,a.slice(r,p))}return s},
q7(a){var s,r,q,p=A.i([],t.t)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.a1)(a),++r){q=a[r]
if(!A.cC(q))throw A.b(A.c8(q))
if(q<=65535)B.b.l(p,q)
else if(q<=1114111){B.b.l(p,55296+(B.a.m(q-65536,10)&1023))
B.b.l(p,56320+(q&1023))}else throw A.b(A.c8(q))}return A.nf(p)},
ni(a){var s,r,q
for(s=a.length,r=0;r<s;++r){q=a[r]
if(!A.cC(q))throw A.b(A.c8(q))
if(q<0)throw A.b(A.c8(q))
if(q>65535)return A.q7(a)}return A.nf(a)},
q8(a,b,c){var s,r,q,p
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(s=b,r="";s<c;s=q){q=s+500
p=q<c?q:c
r+=String.fromCharCode.apply(null,a.subarray(s,p))}return r},
W(a){var s
if(0<=a){if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.a.m(s,10)|55296)>>>0,s&1023|56320)}}throw A.b(A.ad(a,0,1114111,null,null))},
q5(a){var s=a.$thrownJsError
if(s==null)return null
return A.c9(s)},
nj(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.aa(a,s)
a.$thrownJsError=s
s.stack=b.k(0)}},
aZ(a){throw A.b(A.c8(a))},
a(a,b){if(a==null)J.a5(a)
throw A.b(A.kZ(a,b))},
kZ(a,b){var s,r="index"
if(!A.cC(b))return new A.aP(!0,b,r,null)
s=A.z(J.a5(a))
if(b<0||b>=s)return A.i4(b,s,a,r)
return A.nl(b,r)},
ur(a,b,c){if(a<0||a>c)return A.ad(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.ad(b,a,c,"end",null)
return new A.aP(!0,b,"end",null)},
c8(a){return new A.aP(!0,a,null,null)},
b(a){return A.aa(a,new Error())},
aa(a,b){var s
if(a==null)a=new A.bK()
b.dartException=a
s=A.v2
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
v2(){return J.bQ(this.dartException)},
d(a,b){throw A.aa(a,b==null?new Error():b)},
c(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.d(A.rD(a,b,c),s)},
rD(a,b,c){var s,r,q,p,o,n,m,l,k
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
return new A.bn("'"+s+"': Cannot "+o+" "+l+k+n)},
a1(a){throw A.b(A.aA(a))},
bL(a){var s,r,q,p,o,n
a=A.oC(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.i([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.it(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
iu(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
nr(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
lA(a,b){var s=b==null,r=s?null:b.method
return new A.fi(a,r,s?null:b.receiver)},
ab(a){var s
if(a==null)return new A.ih(a)
if(a instanceof A.dz){s=a.a
return A.cb(a,s==null?A.d7(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.cb(a,a.dartException)
return A.u3(a)},
cb(a,b){if(t.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
u3(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.a.m(r,16)&8191)===10)switch(q){case 438:return A.cb(a,A.lA(A.H(s)+" (Error "+q+")",null))
case 445:case 5007:A.H(s)
return A.cb(a,new A.dT())}}if(a instanceof TypeError){p=$.oR()
o=$.oS()
n=$.oT()
m=$.oU()
l=$.oX()
k=$.oY()
j=$.oW()
$.oV()
i=$.p_()
h=$.oZ()
g=p.aN(s)
if(g!=null)return A.cb(a,A.lA(A.r(s),g))
else{g=o.aN(s)
if(g!=null){g.method="call"
return A.cb(a,A.lA(A.r(s),g))}else if(n.aN(s)!=null||m.aN(s)!=null||l.aN(s)!=null||k.aN(s)!=null||j.aN(s)!=null||m.aN(s)!=null||i.aN(s)!=null||h.aN(s)!=null){A.r(s)
return A.cb(a,new A.dT())}}return A.cb(a,new A.fJ(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.e1()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.cb(a,new A.aP(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.e1()
return a},
c9(a){var s
if(a instanceof A.dz)return a.b
if(a==null)return new A.el(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.el(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
mo(a){if(a==null)return J.bf(a)
if(typeof a=="object")return A.dV(a)
return J.bf(a)},
uv(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.i(0,a[s],a[r])}return b},
uw(a,b){var s,r=a.length
for(s=0;s<r;++s)b.l(0,a[s])
return b},
rX(a,b,c,d,e,f){t.Z.a(a)
switch(A.z(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.b(A.lw("Unsupported number of arguments for wrapped closure"))},
db(a,b){var s=a.$identity
if(!!s)return s
s=A.ul(a,b)
a.$identity=s
return s},
ul(a,b){var s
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.rX)},
pK(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.fF().constructor.prototype):Object.create(new A.cL(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.n1(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.pG(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.n1(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
pG(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.b("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.pD)}throw A.b("Error in functionType of tearoff")},
pH(a,b,c,d){var s=A.n_
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
n1(a,b,c,d){if(c)return A.pJ(a,b,d)
return A.pH(b.length,d,a,b)},
pI(a,b,c,d){var s=A.n_,r=A.pE
switch(b?-1:a){case 0:throw A.b(new A.fC("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
pJ(a,b,c){var s,r
if($.mY==null)$.mY=A.mX("interceptor")
if($.mZ==null)$.mZ=A.mX("receiver")
s=b.length
r=A.pI(s,c,a,b)
return r},
mg(a){return A.pK(a)},
pD(a,b){return A.es(v.typeUniverse,A.aN(a.a),b)},
n_(a){return a.a},
pE(a){return a.b},
mX(a){var s,r,q,p=new A.cL("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.b(A.K("Field name "+a+" not found.",null))},
l1(a){return v.getIsolateTag(a)},
w0(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
uM(a){var s,r,q,p,o,n=A.r($.ov.$1(a)),m=$.l_[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.la[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.kj($.oq.$2(a,n))
if(q!=null){m=$.l_[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.la[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.lc(s)
$.l_[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.la[n]=s
return s}if(p==="-"){o=A.lc(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.oA(a,s)
if(p==="*")throw A.b(A.ns(n))
if(v.leafTags[n]===true){o=A.lc(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.oA(a,s)},
oA(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.mn(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
lc(a){return J.mn(a,!1,null,!!a.$iaR)},
uO(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.lc(s)
else return J.mn(s,c,null,null)},
uE(){if(!0===$.ml)return
$.ml=!0
A.uF()},
uF(){var s,r,q,p,o,n,m,l
$.l_=Object.create(null)
$.la=Object.create(null)
A.uD()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.oB.$1(o)
if(n!=null){m=A.uO(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
uD(){var s,r,q,p,o,n,m=B.aX()
m=A.da(B.aY,A.da(B.aZ,A.da(B.a7,A.da(B.a7,A.da(B.b_,A.da(B.b0,A.da(B.b1(B.a6),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.ov=new A.l5(p)
$.oq=new A.l6(o)
$.oB=new A.l7(n)},
da(a,b){return a(b)||b},
r1(a,b){var s,r
for(s=0;s<a.length;++s){r=a[s]
if(!(s<b.length))return A.a(b,s)
if(!J.S(r,b[s]))return!1}return!0},
uo(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
n9(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.b(A.B("Illegal RegExp pattern ("+String(o)+")",a,null))},
uX(a,b,c){var s=a.indexOf(b,c)
return s>=0},
mi(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
v_(a,b,c,d){var s=b.es(a,d)
if(s==null)return a
return A.oF(a,s.b.index,s.gcb(),c)},
oC(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
bu(a,b,c){var s
if(typeof b=="string")return A.uZ(a,b,c)
if(b instanceof A.dG){s=b.geH()
s.lastIndex=0
return a.replace(s,A.mi(c))}return A.uY(a,b,c)},
uY(a,b,c){var s,r,q,p
for(s=J.po(b,a),s=s.gE(s),r=0,q="";s.u();){p=s.gD()
q=q+a.substring(r,p.gdV())+c
r=p.gcb()}s=q+a.substring(r)
return s.charCodeAt(0)==0?s:s},
uZ(a,b,c){var s,r,q
if(b===""){if(a==="")return c
s=a.length
for(r=c,q=0;q<s;++q)r=r+a[q]+c
return r.charCodeAt(0)==0?r:r}if(a.indexOf(b,0)<0)return a
if(a.length<500||c.indexOf("$",0)>=0)return a.split(b).join(c)
return a.replace(new RegExp(A.oC(b),"g"),A.mi(c))},
v0(a,b,c,d){return d===0?a.replace(b.b,A.mi(c)):A.v_(a,b,c,d)},
oF(a,b,c,d){return a.substring(0,b)+d+a.substring(c)},
a3:function a3(a,b){this.a=a
this.b=b},
bN:function bN(a,b){this.a=a
this.b=b},
ei:function ei(a){this.a=a},
du:function du(){},
cf:function cf(a,b,c){this.a=a
this.b=b
this.$ti=c},
ea:function ea(a,b){this.a=a
this.$ti=b},
cx:function cx(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
dv:function dv(){},
cg:function cg(a,b,c){this.a=a
this.b=b
this.$ti=c},
il:function il(a){this.a=a},
dZ:function dZ(){},
it:function it(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
dT:function dT(){},
fi:function fi(a,b,c){this.a=a
this.b=b
this.c=c},
fJ:function fJ(a){this.a=a},
ih:function ih(a){this.a=a},
dz:function dz(a,b){this.a=a
this.b=b},
el:function el(a){this.a=a
this.b=null},
bV:function bV(){},
f_:function f_(){},
f0:function f0(){},
fH:function fH(){},
fF:function fF(){},
cL:function cL(a,b){this.a=a
this.b=b},
fC:function fC(a){this.a=a},
bA:function bA(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
i8:function i8(a){this.a=a},
ia:function ia(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
aS:function aS(a,b){this.a=a
this.$ti=b},
bB:function bB(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
dL:function dL(a,b){this.a=a
this.$ti=b},
bC:function bC(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
a7:function a7(a,b){this.a=a
this.$ti=b},
dK:function dK(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
l5:function l5(a){this.a=a},
l6:function l6(a){this.a=a},
l7:function l7(a){this.a=a},
bp:function bp(){},
cB:function cB(){},
d3:function d3(){},
dG:function dG(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
ec:function ec(a){this.b=a},
fP:function fP(a,b,c){this.a=a
this.b=b
this.c=c},
fQ:function fQ(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
fG:function fG(a,b){this.a=a
this.c=b},
hb:function hb(a,b,c){this.a=a
this.b=b
this.c=c},
hc:function hc(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
v1(a){throw A.aa(A.nb(a),new Error())},
e(){throw A.aa(A.i9(""),new Error())},
oH(){throw A.aa(A.pW(""),new Error())},
oG(){throw A.aa(A.nb(""),new Error())},
qO(){var s=new A.fU("")
return s.b=s},
jv(a){var s=new A.fU(a)
return s.b=s},
fU:function fU(a){this.a=a
this.b=null},
ko(a,b,c){},
V(a){var s,r,q
if(t.aP.b(a))return a
s=J.be(a)
r=A.cR(s.gj(a),null,!1,t.z)
for(q=0;q<s.gj(a);++q)B.b.i(r,q,s.q(a,q))
return r},
q0(a){return new DataView(new ArrayBuffer(a))},
q1(a,b,c){A.ko(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
lF(a){return new Int16Array(A.V(a))},
q2(a){return new Int8Array(a)},
q3(a){return new Uint16Array(a)},
dQ(a){return new Uint16Array(A.V(a))},
id(a){return new Uint32Array(A.V(a))},
ie(a){return new Uint8Array(a)},
bj(a){return new Uint8Array(A.V(a))},
lG(a,b,c){A.ko(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
bP(a,b,c){if(a>>>0!==a||a>=c)throw A.b(A.kZ(b,a))},
m7(a,b,c){var s
if(!(a>>>0!==a))if(b==null)s=a>c
else s=b>>>0!==b||a>b||b>c
else s=!0
if(s)throw A.b(A.ur(a,b,c))
if(b==null)return c
return b},
bX:function bX(){},
cT:function cT(){},
dO:function dO(){},
k8:function k8(a){this.a=a},
dN:function dN(){},
ao:function ao(){},
bY:function bY(){},
aT:function aT(){},
fq:function fq(){},
fr:function fr(){},
fs:function fs(){},
ft:function ft(){},
fu:function fu(){},
dP:function dP(){},
dR:function dR(){},
dS:function dS(){},
aU:function aU(){},
ee:function ee(){},
ef:function ef(){},
eg:function eg(){},
eh:function eh(){},
lL(a,b){var s=b.c
return s==null?b.c=A.eq(a,"a6",[b.x]):s},
nn(a){var s=a.w
if(s===6||s===7)return A.nn(a.x)
return s===11||s===12},
qc(a){return a.as},
uP(a,b){var s,r=b.length
for(s=0;s<r;++s)if(!a[s].b(b[s]))return!1
return!0},
cF(a){return A.k7(v.typeUniverse,a,!1)},
cE(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.cE(a1,s,a3,a4)
if(r===s)return a2
return A.nU(a1,r,!0)
case 7:s=a2.x
r=A.cE(a1,s,a3,a4)
if(r===s)return a2
return A.nT(a1,r,!0)
case 8:q=a2.y
p=A.d9(a1,q,a3,a4)
if(p===q)return a2
return A.eq(a1,a2.x,p)
case 9:o=a2.x
n=A.cE(a1,o,a3,a4)
m=a2.y
l=A.d9(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.m3(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.d9(a1,j,a3,a4)
if(i===j)return a2
return A.nV(a1,k,i)
case 11:h=a2.x
g=A.cE(a1,h,a3,a4)
f=a2.y
e=A.tV(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.nS(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.d9(a1,d,a3,a4)
o=a2.x
n=A.cE(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.m4(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.b(A.eS("Attempted to substitute unexpected RTI kind "+a0))}},
d9(a,b,c,d){var s,r,q,p,o=b.length,n=A.kc(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.cE(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
tW(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.kc(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.cE(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
tV(a,b,c,d){var s,r=b.a,q=A.d9(a,r,c,d),p=b.b,o=A.d9(a,p,c,d),n=b.c,m=A.tW(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.fY()
s.a=q
s.b=o
s.c=m
return s},
i(a,b){a[v.arrayRti]=b
return a},
mh(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.uB(s)
return a.$S()}return null},
uI(a,b){var s
if(A.nn(b))if(a instanceof A.bV){s=A.mh(a)
if(s!=null)return s}return A.aN(a)},
aN(a){if(a instanceof A.E)return A.q(a)
if(Array.isArray(a))return A.O(a)
return A.ma(J.cG(a))},
O(a){var s=a[v.arrayRti],r=t.gn
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
q(a){var s=a.$ti
return s!=null?s:A.ma(a)},
ma(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.rT(a,s)},
rT(a,b){var s=a instanceof A.bV?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.rb(v.typeUniverse,s.name)
b.$ccache=r
return r},
uB(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.k7(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
uA(a){return A.br(A.q(a))},
mf(a){var s
if(a instanceof A.bp)return a.ew()
s=a instanceof A.bV?A.mh(a):null
if(s!=null)return s
if(t.dm.b(a))return J.mR(a).a
if(Array.isArray(a))return A.O(a)
return A.aN(a)},
br(a){var s=a.r
return s==null?a.r=new A.k6(a):s},
uu(a,b){var s,r,q=b,p=q.length
if(p===0)return t.bQ
if(0>=p)return A.a(q,0)
s=A.es(v.typeUniverse,A.mf(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.a(q,r)
s=A.nX(v.typeUniverse,s,A.mf(q[r]))}return A.es(v.typeUniverse,s,a)},
b5(a){return A.br(A.k7(v.typeUniverse,a,!1))},
rS(a){var s=this
s.b=A.tP(s)
return s.b(a)},
tP(a){var s,r,q,p,o
if(a===t.K)return A.t2
if(A.cH(a))return A.t6
s=a.w
if(s===6)return A.rN
if(s===1)return A.oc
if(s===7)return A.rY
r=A.tO(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.cH)){a.f="$i"+q
if(q==="n")return A.t0
if(a===t.m)return A.t_
return A.t5}}else if(s===10){p=A.uo(a.x,a.y)
o=p==null?A.oc:p
return o==null?A.d7(o):o}return A.rL},
tO(a){if(a.w===8){if(a===t.S)return A.cC
if(a===t.i||a===t.o)return A.t1
if(a===t.N)return A.t4
if(a===t.y)return A.kx}return null},
rR(a){var s=this,r=A.rK
if(A.cH(s))r=A.rl
else if(s===t.K)r=A.d7
else if(A.dc(s)){r=A.rM
if(s===t.h6)r=A.eu
else if(s===t.dk)r=A.kj
else if(s===t.b)r=A.rj
else if(s===t.cg)r=A.o3
else if(s===t.cD)r=A.rk
else if(s===t.an)r=A.d6}else if(s===t.S)r=A.z
else if(s===t.N)r=A.r
else if(s===t.y)r=A.ki
else if(s===t.o)r=A.o2
else if(s===t.i)r=A.o1
else if(s===t.m)r=A.p
s.a=r
return s.a(a)},
rL(a){var s=this
if(a==null)return A.dc(s)
return A.uL(v.typeUniverse,A.uI(a,s),s)},
rN(a){if(a==null)return!0
return this.x.b(a)},
t5(a){var s,r=this
if(a==null)return A.dc(r)
s=r.f
if(a instanceof A.E)return!!a[s]
return!!J.cG(a)[s]},
t0(a){var s,r=this
if(a==null)return A.dc(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.E)return!!a[s]
return!!J.cG(a)[s]},
t_(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.E)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
ob(a){if(typeof a=="object"){if(a instanceof A.E)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
rK(a){var s=this
if(a==null){if(A.dc(s))return a}else if(s.b(a))return a
throw A.aa(A.o7(a,s),new Error())},
rM(a){var s=this
if(a==null||s.b(a))return a
throw A.aa(A.o7(a,s),new Error())},
o7(a,b){return new A.eo("TypeError: "+A.nL(a,A.aM(b,null)))},
nL(a,b){return A.f4(a)+": type '"+A.aM(A.mf(a),null)+"' is not a subtype of type '"+b+"'"},
b3(a,b){return new A.eo("TypeError: "+A.nL(a,b))},
rY(a){var s=this
return s.x.b(a)||A.lL(v.typeUniverse,s).b(a)},
t2(a){return a!=null},
d7(a){if(a!=null)return a
throw A.aa(A.b3(a,"Object"),new Error())},
t6(a){return!0},
rl(a){return a},
oc(a){return!1},
kx(a){return!0===a||!1===a},
ki(a){if(!0===a)return!0
if(!1===a)return!1
throw A.aa(A.b3(a,"bool"),new Error())},
rj(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.aa(A.b3(a,"bool?"),new Error())},
o1(a){if(typeof a=="number")return a
throw A.aa(A.b3(a,"double"),new Error())},
rk(a){if(typeof a=="number")return a
if(a==null)return a
throw A.aa(A.b3(a,"double?"),new Error())},
cC(a){return typeof a=="number"&&Math.floor(a)===a},
z(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.aa(A.b3(a,"int"),new Error())},
eu(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.aa(A.b3(a,"int?"),new Error())},
t1(a){return typeof a=="number"},
o2(a){if(typeof a=="number")return a
throw A.aa(A.b3(a,"num"),new Error())},
o3(a){if(typeof a=="number")return a
if(a==null)return a
throw A.aa(A.b3(a,"num?"),new Error())},
t4(a){return typeof a=="string"},
r(a){if(typeof a=="string")return a
throw A.aa(A.b3(a,"String"),new Error())},
kj(a){if(typeof a=="string")return a
if(a==null)return a
throw A.aa(A.b3(a,"String?"),new Error())},
p(a){if(A.ob(a))return a
throw A.aa(A.b3(a,"JSObject"),new Error())},
d6(a){if(a==null)return a
if(A.ob(a))return a
throw A.aa(A.b3(a,"JSObject?"),new Error())},
oi(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.aM(a[q],b)
return s},
tv(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.oi(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.aM(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
o8(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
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
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.aM(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.aM(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.aM(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.aM(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.aM(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
aM(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.aM(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.aM(a.x,b)+">"
if(l===8){p=A.u2(a.x)
o=a.y
return o.length>0?p+("<"+A.oi(o,b)+">"):p}if(l===10)return A.tv(a,b)
if(l===11)return A.o8(a,b,null)
if(l===12)return A.o8(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.a(b,n)
return b[n]}return"?"},
u2(a){var s=A.oI(a)
if(s!=null)return s
return"minified:"+a},
rc(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
rb(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.k7(a,b,!1)
else if(typeof m=="number"){s=m
r=A.er(a,5,"#")
q=A.kc(s)
for(p=0;p<s;++p)q[p]=r
o=A.eq(a,b,q)
n[b]=o
return o}else return m},
ra(a,b){return A.nZ(a.tR,b)},
r9(a,b){return A.nZ(a.eT,b)},
k7(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.nW(a,null,b,!1)
r.set(b,s)
return s},
es(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.nW(a,b,c,!0)
q.set(c,r)
return r},
nX(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.m3(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
nW(a,b,c,d){return A.r_(A.qU(a,b,c,d))},
c7(a,b){b.a=A.rR
b.b=A.rS
return b},
er(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.ba(null,null)
s.w=b
s.as=c
r=A.c7(a,s)
a.eC.set(c,r)
return r},
nU(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.r7(a,b,r,c)
a.eC.set(r,s)
return s},
r7(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.cH(b))if(!(b===t.P||b===t.T))if(s!==6)r=s===7&&A.dc(b.x)
if(r)return b
else if(s===1)return t.P}q=new A.ba(null,null)
q.w=6
q.x=b
q.as=c
return A.c7(a,q)},
nT(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.r5(a,b,r,c)
a.eC.set(r,s)
return s},
r5(a,b,c,d){var s,r
if(d){s=b.w
if(A.cH(b)||b===t.K)return b
else if(s===1)return A.eq(a,"a6",[b])
else if(b===t.P||b===t.T)return t.eH}r=new A.ba(null,null)
r.w=7
r.x=b
r.as=c
return A.c7(a,r)},
r8(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.ba(null,null)
s.w=13
s.x=b
s.as=q
r=A.c7(a,s)
a.eC.set(q,r)
return r},
ep(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
r4(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
eq(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.ep(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.ba(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.c7(a,r)
a.eC.set(p,q)
return q},
m3(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.ep(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.ba(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.c7(a,o)
a.eC.set(q,n)
return n},
nV(a,b,c){var s,r,q="+"+(b+"("+A.ep(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.ba(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.c7(a,s)
a.eC.set(q,r)
return r},
nS(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.ep(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.ep(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.r4(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.ba(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.c7(a,p)
a.eC.set(r,o)
return o},
m4(a,b,c,d){var s,r=b.as+("<"+A.ep(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.r6(a,b,c,r,d)
a.eC.set(r,s)
return s},
r6(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.kc(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.cE(a,b,r,0)
m=A.d9(a,c,r,0)
return A.m4(a,n,m,c!==m)}}l=new A.ba(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.c7(a,l)},
qU(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
r_(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.qW(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.nO(a,r,l,k,!1)
else if(q===46)r=A.nO(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.cz(a.u,a.e,k.pop()))
break
case 94:k.push(A.r8(a.u,k.pop()))
break
case 35:k.push(A.er(a.u,5,"#"))
break
case 64:k.push(A.er(a.u,2,"@"))
break
case 126:k.push(A.er(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.qY(a,k)
break
case 38:A.qX(a,k)
break
case 63:p=a.u
k.push(A.nU(p,A.cz(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.nT(p,A.cz(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.qV(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.nP(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.r0(a.u,a.e,o)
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
return A.cz(a.u,a.e,m)},
qW(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
nO(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.rc(s,o.x)[p]
if(n==null)A.d('No "'+p+'" in "'+A.qc(o)+'"')
d.push(A.es(s,o,n))}else d.push(p)
return m},
qY(a,b){var s,r=a.u,q=A.nN(a,b),p=b.pop()
if(typeof p=="string")b.push(A.eq(r,p,q))
else{s=A.cz(r,a.e,p)
switch(s.w){case 11:b.push(A.m4(r,s,q,a.n))
break
default:b.push(A.m3(r,s,q))
break}}},
qV(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.nN(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.cz(p,a.e,o)
q=new A.fY()
q.a=s
q.b=n
q.c=m
b.push(A.nS(p,r,q))
return
case-4:b.push(A.nV(p,b.pop(),s))
return
default:throw A.b(A.eS("Unexpected state under `()`: "+A.H(o)))}},
qX(a,b){var s=b.pop()
if(0===s){b.push(A.er(a.u,1,"0&"))
return}if(1===s){b.push(A.er(a.u,4,"1&"))
return}throw A.b(A.eS("Unexpected extended operation "+A.H(s)))},
nN(a,b){var s=b.splice(a.p)
A.nP(a.u,a.e,s)
a.p=b.pop()
return s},
cz(a,b,c){if(typeof c=="string")return A.eq(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.qZ(a,b,c)}else return c},
nP(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.cz(a,b,c[s])},
r0(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.cz(a,b,c[s])},
qZ(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.b(A.eS("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.b(A.eS("Bad index "+c+" for "+b.k(0)))},
uL(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.ai(a,b,null,c,null)
r.set(c,s)}return s},
ai(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.cH(d))return!0
s=b.w
if(s===4)return!0
if(A.cH(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.ai(a,c[b.x],c,d,e))return!0
q=d.w
p=t.P
if(b===p||b===t.T){if(q===7)return A.ai(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.ai(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.ai(a,b.x,c,d,e))return!1
return A.ai(a,A.lL(a,b),c,d,e)}if(s===6)return A.ai(a,p,c,d,e)&&A.ai(a,b.x,c,d,e)
if(q===7){if(A.ai(a,b,c,d.x,e))return!0
return A.ai(a,b,c,A.lL(a,d),e)}if(q===6)return A.ai(a,b,c,p,e)||A.ai(a,b,c,d.x,e)
if(r)return!1
p=s!==11
if((!p||s===12)&&d===t.Z)return!0
o=s===10
if(o&&d===t.gT)return!0
if(q===12){if(b===t.cj)return!0
if(s!==12)return!1
n=b.y
m=d.y
l=n.length
if(l!==m.length)return!1
c=c==null?n:n.concat(c)
e=e==null?m:m.concat(e)
for(k=0;k<l;++k){j=n[k]
i=m[k]
if(!A.ai(a,j,c,i,e)||!A.ai(a,i,e,j,c))return!1}return A.oa(a,b.x,c,d.x,e)}if(q===11){if(b===t.cj)return!0
if(p)return!1
return A.oa(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.rZ(a,b,c,d,e)}if(o&&q===10)return A.t3(a,b,c,d,e)
return!1},
oa(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.ai(a3,a4.x,a5,a6.x,a7))return!1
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
if(!A.ai(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.ai(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.ai(a3,k[h],a7,g,a5))return!1}f=s.c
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
if(!A.ai(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
rZ(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.es(a,b,r[o])
return A.o0(a,p,null,c,d.y,e)}return A.o0(a,b.y,null,c,d.y,e)},
o0(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.ai(a,b[s],d,e[s],f))return!1
return!0},
t3(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.ai(a,r[s],c,q[s],e))return!1
return!0},
dc(a){var s=a.w,r=!0
if(!(a===t.P||a===t.T))if(!A.cH(a))if(s!==6)r=s===7&&A.dc(a.x)
return r},
cH(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
nZ(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
kc(a){return a>0?new Array(a):v.typeUniverse.sEA},
ba:function ba(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
fY:function fY(){this.c=this.b=this.a=null},
k6:function k6(a){this.a=a},
fX:function fX(){},
eo:function eo(a){this.a=a},
qz(){var s,r,q
if(self.scheduleImmediate!=null)return A.uh()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.db(new A.jj(s),1)).observe(r,{childList:true})
return new A.ji(s,r,q)}else if(self.setImmediate!=null)return A.ui()
return A.uj()},
qA(a){self.scheduleImmediate(A.db(new A.jk(t.M.a(a)),0))},
qB(a){self.setImmediate(A.db(new A.jl(t.M.a(a)),0))},
qC(a){A.nq(B.b7,t.M.a(a))},
nq(a,b){var s=B.a.p(a.a,1000)
return A.r2(s,b)},
r2(a,b){var s=new A.k4()
s.ha(a,b)
return s},
w(a){return new A.fR(new A.R($.X,a.h("R<0>")),a.h("fR<0>"))},
v(a,b){a.$2(0,null)
b.b=!0
return b.a},
j(a,b){A.rm(a,b)},
u(a,b){b.c7(a)},
t(a,b){b.dr(A.ab(a),A.c9(a))},
rm(a,b){var s,r,q=new A.kk(b),p=new A.kl(b)
if(a instanceof A.R)a.f5(q,p,t.z)
else{s=t.z
if(a instanceof A.R)a.fF(q,p,s)
else{r=new A.R($.X,t._)
r.a=8
r.c=a
r.f5(q,p,s)}}},
x(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(q){e=q
d=c}}}}(a,1),r=$.X
return r.eS(r,t.cl.a(new A.kS(s)),t.H,t.S,t.z)},
nR(a,b,c){return 0},
hZ(a){var s
if(t.C.b(a)){s=a.gbh()
if(s!=null)return s}return B.K},
n4(a,b){var s
if(!b.b(null))throw A.b(A.b6(null,"computation","The type parameter is not nullable"))
s=new A.R($.X,b.h("R<0>"))
A.qg(a,new A.i2(null,s,b))
return s},
rU(a,b){var s=$.X
if(s===B.u)return null
s.hJ(s,a,b)
return null},
rV(a,b){if($.X!==B.u)A.rU(a,b)
if(b==null)if(t.C.b(a)){b=a.gbh()
if(b==null){A.nj(a,B.K)
b=B.K}}else b=B.K
else if(t.C.b(a))A.nj(a,b)
return new A.b0(a,b)},
fZ(a,b){var s=new A.R($.X,b.h("R<0>"))
b.a(a)
s.a=8
s.c=a
return s},
jM(a,b,c){var s,r,q,p,o,n={},m=n.a=a
for(s=t._;r=m.a,(r&4)!==0;m=a){a=s.a(m.c)
n.a=a}if(m===b){s=A.qd()
b.cF(new A.b0(new A.aP(!0,m,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=m.a=r|q
if((s&24)===0){p=t.F.a(b.c)
b.a=b.a&1|4
b.c=m
m.eL(p)
return}if(!c)if(b.c==null)m=(s&16)===0||q!==0
else m=!1
else m=!0
if(m){p=b.bD()
b.bV(n.a)
A.cv(b,p)
return}b.a^=2
o=b.b
o.bE(o,new A.jN(n,b))},
cv(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=e.a=a
for(s=t.n,r=t.F;;){q={}
p=d.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(d.c)
d=d.b
d.d_(d,m.a,m.b)}return}q.a=b
l=b.a
for(d=b;l!=null;d=l,l=k){d.a=null
A.cv(e.a,d)
q.a=l
k=l.a}j=e.a.c
q.b=n
q.c=j
if(o){p=d.c
p=(p&1)!==0||(p&15)===8}else p=!0
if(p){i=d.b.b
h=$.X
if(h!==i)$.X=i
else h=null
d=d.c
if((d&15)===8)new A.jR(q,e,n).$0()
else if(o){if((d&1)!==0)new A.jQ(q,j).$0()}else if((d&2)!==0)new A.jP(e,q).$0()
if(h!=null)$.X=h
d=q.c
if(d instanceof A.R){p=q.a.$ti
p=p.h("a6<2>").b(d)||!p.y[1].b(d)}else p=!1
if(p){g=q.a.b
if((d.a&24)!==0){f=r.a(g.c)
g.c=null
b=g.c_(f)
g.a=d.a&30|g.a&1
g.c=d.c
e.a=d
continue}else A.jM(d,g,!0)
return}}g=q.a.b
f=r.a(g.c)
g.c=null
b=g.c_(f)
d=q.b
p=q.c
if(!d){g.$ti.c.a(p)
g.a=8
g.c=p}else{s.a(p)
g.a=g.a&1|16
g.c=p}e.a=g
d=g}},
tw(a,b){var s=t.V
if(s.b(a))return b.eS(b,s.a(a),t.z,t.K,t.l)
s=t.w
if(s.b(a))return b.eU(b,s.a(a),t.z,t.K)
throw A.b(A.b6(a,"onError",u.c))},
th(){var s,r
for(s=$.d8;s!=null;s=$.d8){$.ey=null
r=s.b
$.d8=r
if(r==null)$.ex=null
s.a.$0()}},
tR(){$.mb=!0
try{A.th()}finally{$.ey=null
$.mb=!1
if($.d8!=null)$.mz().$1(A.or())}},
oj(a){var s=new A.fS(a),r=$.ex
if(r==null){$.d8=$.ex=s
if(!$.mb)$.mz().$1(A.or())}else $.ex=r.b=s},
tL(a){var s,r,q,p=$.d8
if(p==null){A.oj(a)
$.ey=$.ex
return}s=new A.fS(a)
r=$.ey
if(r==null){s.b=p
$.d8=$.ey=s}else{q=r.b
s.b=q
$.ey=r.b=s
if(q==null)$.ex=s}},
vj(a,b){A.eC(a,"stream",t.K)
return new A.ha(b.h("ha<0>"))},
qg(a,b){var s=$.X
if(s===B.u)return s.eg(s,a,t.M.a(b))
return s.eg(s,a,t.M.a(s.iP(b)))},
tG(a,b){A.tL(new A.kG(a,b))},
tH(a,b){if(B.u!==a)b=a.fe(b,t.H)
A.oj(b)},
jj:function jj(a){this.a=a},
ji:function ji(a,b,c){this.a=a
this.b=b
this.c=c},
jk:function jk(a){this.a=a},
jl:function jl(a){this.a=a},
k4:function k4(){},
k5:function k5(a,b){this.a=a
this.b=b},
fR:function fR(a,b){this.a=a
this.b=!1
this.$ti=b},
kk:function kk(a){this.a=a},
kl:function kl(a){this.a=a},
kS:function kS(a){this.a=a},
em:function em(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
d5:function d5(a,b){this.a=a
this.$ti=b},
b0:function b0(a,b){this.a=a
this.b=b},
i2:function i2(a,b,c){this.a=a
this.b=b
this.c=c},
fV:function fV(){},
cs:function cs(a,b){this.a=a
this.$ti=b},
cu:function cu(a,b,c,d,e){var _=this
_.a=null
_.b=a
_.c=b
_.d=c
_.e=d
_.$ti=e},
R:function R(a,b){var _=this
_.a=0
_.b=a
_.c=null
_.$ti=b},
jJ:function jJ(a,b){this.a=a
this.b=b},
jO:function jO(a,b){this.a=a
this.b=b},
jN:function jN(a,b){this.a=a
this.b=b},
jL:function jL(a,b){this.a=a
this.b=b},
jK:function jK(a,b){this.a=a
this.b=b},
jR:function jR(a,b,c){this.a=a
this.b=b
this.c=c},
jS:function jS(a,b){this.a=a
this.b=b},
jT:function jT(a){this.a=a},
jQ:function jQ(a,b){this.a=a
this.b=b},
jP:function jP(a,b){this.a=a
this.b=b},
fS:function fS(a){this.a=a
this.b=null},
ha:function ha(a){this.$ti=a},
iB:function iB(){},
iD:function iD(a,b,c){this.a=a
this.b=b
this.c=c},
iC:function iC(a,b){this.a=a
this.b=b},
kG:function kG(a,b){this.a=a
this.b=b},
pX(a,b){return new A.bA(a.h("@<0>").O(b).h("bA<1,2>"))},
cl(a,b,c){return b.h("@<0>").O(c).h("nc<1,2>").a(A.uv(a,new A.bA(b.h("@<0>").O(c).h("bA<1,2>"))))},
al(a,b){return new A.bA(a.h("@<0>").O(b).h("bA<1,2>"))},
pY(a){return new A.bd(a.h("bd<0>"))},
b1(a){return new A.bd(a.h("bd<0>"))},
cm(a,b){return b.h("lB<0>").a(A.uw(a,new A.bd(b.h("bd<0>"))))},
m1(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
qT(a,b,c){var s=new A.cy(a,b,c.h("cy<0>"))
s.c=a.e
return s},
nd(a,b,c){var s=A.pX(b,c)
s.b4(0,a)
return s},
lE(a){var s,r
if(A.mm(a))return"{...}"
s=new A.bm("")
try{r={}
B.b.l($.aY,a)
s.a+="{"
r.a=!0
a.bb(0,new A.ic(r,s))
s.a+="}"}finally{if(0>=$.aY.length)return A.a($.aY,-1)
$.aY.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
bd:function bd(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
eb:function eb(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
h2:function h2(a){this.a=a
this.b=null},
cy:function cy(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
F:function F(){},
a8:function a8(){},
ib:function ib(a){this.a=a},
ic:function ic(a,b){this.a=a
this.b=b},
bG:function bG(){},
ek:function ek(){},
tl(a,b){var s,r,q,p=null
try{p=JSON.parse(a)}catch(r){s=A.ab(r)
q=A.B(String(s),null,null)
throw A.b(q)}q=A.kp(p)
return q},
kp(a){var s
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.h0(a,Object.create(null))
for(s=0;s<a.length;++s)a[s]=A.kp(a[s])
return a},
re(a,b,c){var s,r,q,p,o,n=c-b
if(n<=4096)s=$.pc()
else s=new Uint8Array(n)
for(r=a.length,q=0;q<n;++q){p=b+q
if(!(p<r))return A.a(a,p)
o=a[p]
if((o&255)!==o)o=255
s[q]=o}return s},
rd(a,b,c,d){var s=a?$.pb():$.pa()
if(s==null)return null
if(0===c&&d===b.length)return A.nY(s,b)
return A.nY(s,b.subarray(c,d))},
nY(a,b){var s,r
try{s=a.decode(b)
return s}catch(r){}return null},
mV(a,b,c,d,e,f){if(B.a.B(f,4)!==0)throw A.b(A.B("Invalid base64 padding, padded length must be multiple of four, is "+f,a,c))
if(d+e!==f)throw A.b(A.B("Invalid base64 padding, '=' not at the end",a,b))
if(e>2)throw A.b(A.B("Invalid base64 padding, more than two '=' characters",a,b))},
qG(a,b,c,d,e,f,g,a0){var s,r,q,p,o,n,m,l,k,j,i=a0>>>2,h=3-(a0&3)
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
throw A.b(A.b6(b,"Not a byte value at index "+p+": 0x"+B.a.am(b[p],16),null))},
qF(a,b,c,d,a0,a1){var s,r,q,p,o,n,m,l,k,j,i="Invalid encoding before padding",h="Invalid character",g=B.a.m(a1,2),f=a1&3,e=$.mA()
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
if(f===3){if((g&3)!==0)throw A.b(A.B(i,a,p))
k=a0+1
q&2&&A.c(d)
s=d.length
if(!(a0<s))return A.a(d,a0)
d[a0]=g>>>10
if(!(k<s))return A.a(d,k)
d[k]=g>>>2}else{if((g&15)!==0)throw A.b(A.B(i,a,p))
q&2&&A.c(d)
if(!(a0<d.length))return A.a(d,a0)
d[a0]=g>>>4}j=(3-f)*3
if(n===37)j+=2
return A.nC(a,p+1,c,-j-1)}throw A.b(A.B(h,a,p))}if(o>=0&&o<=127)return(g<<2|f)>>>0
for(p=b;p<c;++p){if(!(p<s))return A.a(a,p)
if(a.charCodeAt(p)>127)break}throw A.b(A.B(h,a,p))},
qD(a,b,c,d){var s=A.qE(a,b,c),r=(d&3)+(s-b),q=B.a.m(r,2)*3,p=r&3
if(p!==0&&s<c)q+=p-1
if(q>0)return new Uint8Array(q)
return $.p0()},
qE(a,b,c){var s,r=a.length,q=c,p=q,o=0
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
nC(a,b,c,d){var s,r,q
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
if(b===c)break}if(b!==c)throw A.b(A.B("Invalid padding character",a,b))
return-s-1},
na(a,b,c){return new A.dI(a,b)},
rB(a){return a.aE()},
qR(a,b){return new A.jZ(a,[],A.um())},
qS(a,b,c){var s,r=new A.bm(""),q=A.qR(r,b)
q.cu(a)
s=r.a
return s.charCodeAt(0)==0?s:s},
rf(a){switch(a){case 65:return"Missing extension byte"
case 67:return"Unexpected extension byte"
case 69:return"Invalid UTF-8 byte"
case 71:return"Overlong encoding"
case 73:return"Out of unicode range"
case 75:return"Encoded surrogate"
case 77:return"Unfinished UTF-8 octet sequence"
default:return""}},
h0:function h0(a,b){this.a=a
this.b=b
this.c=null},
h1:function h1(a){this.a=a},
ka:function ka(){},
k9:function k9(){},
eP:function eP(){},
hf:function hf(){},
eQ:function eQ(a){this.a=a},
he:function he(){},
dp:function dp(a,b){this.a=a
this.b=b},
cK:function cK(a){this.a=a},
dq:function dq(a){this.a=a},
jn:function jn(a){this.a=0
this.b=a},
eU:function eU(){},
jm:function jm(){this.a=0},
eZ:function eZ(){},
d0:function d0(a){this.a=a},
az:function az(){},
P:function P(){},
f2:function f2(){},
dI:function dI(a,b){this.a=a
this.b=b},
fk:function fk(a,b){this.a=a
this.b=b},
fj:function fj(){},
fm:function fm(a){this.b=a},
fl:function fl(a){this.a=a},
k_:function k_(){},
k0:function k0(a,b){this.a=a
this.b=b},
jZ:function jZ(a,b,c){this.c=a
this.a=b
this.b=c},
fn:function fn(){},
fo:function fo(a,b){this.a=a
this.b=b},
fK:function fK(){},
fM:function fM(){},
kb:function kb(a){this.b=0
this.c=a},
fL:function fL(a){this.a=a},
hg:function hg(a){this.a=a
this.b=16
this.c=0},
nJ(a,b){var s=A.qN(a,b)
if(s==null)throw A.b(A.B("Could not parse BigInt",a,null))
return s},
qK(a,b){var s,r,q=$.ae(),p=a.length,o=4-p%4
if(o===4)o=0
for(s=0,r=0;r<p;++r){s=s*10+a.charCodeAt(r)-48;++o
if(o===4){q=q.U(0,$.mB()).v(0,A.c4(s))
s=0
o=0}}if(b)return q.af(0)
return q},
lW(a){if(48<=a&&a<=57)return a-48
return(a|32)-97+10},
qL(a,b,c){var s,r,q,p,o,n,m,l=a.length,k=l-b,j=B.w.iS(k/4),i=new Uint16Array(j),h=j-1,g=k-h*4
for(s=b,r=0,q=0;q<g;++q,s=p){p=s+1
if(!(s<l))return A.a(a,s)
o=A.lW(a.charCodeAt(s))
if(o>=16)return null
r=r*16+o}n=h-1
if(!(h>=0&&h<j))return A.a(i,h)
i[h]=r
for(;s<l;n=m){for(r=0,q=0;q<4;++q,s=p){p=s+1
if(!(s>=0&&s<l))return A.a(a,s)
o=A.lW(a.charCodeAt(s))
if(o>=16)return null
r=r*16+o}m=n-1
if(!(n>=0&&n<j))return A.a(i,n)
i[n]=r}if(j===1){if(0>=j)return A.a(i,0)
l=i[0]===0}else l=!1
if(l)return $.ae()
l=A.a9(j,i)
return new A.T(l===0?!1:c,i,l)},
qM(a,b,c){var s,r,q,p=$.ae(),o=A.c4(b)
for(s=a.length,r=0;r<s;++r){q=A.lW(a.charCodeAt(r))
if(q>=b)return null
p=p.U(0,o).v(0,A.c4(q))}if(c)return p.af(0)
return p},
qN(a,b){var s,r,q,p,o,n,m,l=null
if(a==="")return l
s=$.p2().ci(a)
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
if(b<2||b>36)throw A.b(A.ad(b,2,36,"radix",l))
if(b===10&&o!=null)return A.qK(o,p)
if(b===16)r=o!=null||m!=null
else r=!1
if(r){if(o==null){m.toString
r=m}else r=o
return A.qL(r,0,p)}r=o==null?m:o
if(r==null){n.toString
r=n}return A.qM(r,b,p)},
a9(a,b){var s,r=b.length
for(;;){if(a>0){s=a-1
if(!(s<r))return A.a(b,s)
s=b[s]===0}else s=!1
if(!s)break;--a}return a},
d_(a,b,c,d){var s,r,q,p=new Uint16Array(d),o=c-b
for(s=a.length,r=0;r<o;++r){q=b+r
if(!(q>=0&&q<s))return A.a(a,q)
q=a[q]
if(!(r<d))return A.a(p,r)
p[r]=q}return p},
cZ(a){var s
if(a===0)return $.ae()
if(a===1)return $.ak()
if(a===2)return $.mD()
if(Math.abs(a)<4294967296)return A.c4(B.a.cs(a))
s=A.qH(a)
return s},
c4(a){var s,r,q,p,o=a<0
if(o){if(a===-9223372036854776e3){s=new Uint16Array(4)
s[3]=32768
r=A.a9(4,s)
return new A.T(r!==0,s,r)}a=-a}if(a<65536){s=new Uint16Array(1)
s[0]=a
r=A.a9(1,s)
return new A.T(r===0?!1:o,s,r)}if(a<=4294967295){s=new Uint16Array(2)
s[0]=a&65535
s[1]=B.a.m(a,16)
r=A.a9(2,s)
return new A.T(r===0?!1:o,s,r)}r=B.a.p(B.a.gC(a)-1,16)+1
s=new Uint16Array(r)
for(q=0;a!==0;q=p){p=q+1
if(!(q<r))return A.a(s,q)
s[q]=a&65535
a=B.a.p(a,65536)}r=A.a9(r,s)
return new A.T(r===0?!1:o,s,r)},
qH(a){var s,r,q,p,o,n,m,l
if(isNaN(a)||a==1/0||a==-1/0)throw A.b(A.K("Value must be finite: "+a,null))
s=a<0
if(s)a=-a
a=Math.floor(a)
if(a===0)return $.ae()
r=$.p1()
for(q=r.$flags|0,p=0;p<8;++p){q&2&&A.c(r)
if(!(p<8))return A.a(r,p)
r[p]=0}q=J.eE(B.d.gP(r))
q.$flags&2&&A.c(q,13)
q.setFloat64(0,a,!0)
o=(r[7]<<4>>>0)+(r[6]>>>4)-1075
n=new Uint16Array(4)
n[0]=(r[1]<<8>>>0)+r[0]
n[1]=(r[3]<<8>>>0)+r[2]
n[2]=(r[5]<<8>>>0)+r[4]
n[3]=r[6]&15|16
m=new A.T(!1,n,4)
if(o<0)l=m.ap(0,-o)
else l=o>0?m.n(0,o):m
if(s)return l.af(0)
return l},
lX(a,b,c,d){var s,r,q,p,o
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
nI(a,b,c,d){var s,r,q,p,o,n,m,l=B.a.p(c,16),k=B.a.B(c,16),j=16-k,i=B.a.n(1,j)-1
for(s=b-1,r=a.length,q=d.$flags|0,p=0;s>=0;--s){if(!(s<r))return A.a(a,s)
o=a[s]
n=s+l+1
m=B.a.b1(o,j)
q&2&&A.c(d)
if(!(n>=0&&n<d.length))return A.a(d,n)
d[n]=(m|p)>>>0
p=B.a.n(o&i,k)}q&2&&A.c(d)
if(!(l>=0&&l<d.length))return A.a(d,l)
d[l]=p},
lY(a,b,c,d){var s,r,q,p=B.a.p(c,16)
if(B.a.B(c,16)===0)return A.lX(a,b,p,d)
s=b+p+1
A.nI(a,b,c,d)
for(r=d.$flags|0,q=p;--q,q>=0;){r&2&&A.c(d)
if(!(q<d.length))return A.a(d,q)
d[q]=0}r=s-1
if(!(r>=0&&r<d.length))return A.a(d,r)
if(d[r]===0)s=r
return s},
c5(a,b,c,d){var s,r,q,p,o,n,m=B.a.p(c,16),l=B.a.B(c,16),k=16-l,j=B.a.n(1,l)-1,i=a.length
if(!(m>=0&&m<i))return A.a(a,m)
s=B.a.b1(a[m],l)
r=b-m-1
for(q=d.$flags|0,p=0;p<r;++p){o=p+m+1
if(!(o<i))return A.a(a,o)
n=a[o]
o=B.a.n((n&j)>>>0,k)
q&2&&A.c(d)
if(!(p<d.length))return A.a(d,p)
d[p]=(o|s)>>>0
s=B.a.b1(n,l)}q&2&&A.c(d)
if(!(r>=0&&r<d.length))return A.a(d,r)
d[r]=s},
ap(a,b,c,d){var s,r,q,p,o=b-d
if(o===0)for(s=b-1,r=a.length,q=c.length;s>=0;--s){if(!(s<r))return A.a(a,s)
p=a[s]
if(!(s<q))return A.a(c,s)
o=p-c[s]
if(o!==0)return o}return o},
bo(a,b,c,d,e){var s,r,q,p,o,n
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
U(a,b,c,d,e){var s,r,q,p,o,n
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
lZ(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k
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
qJ(a,b,c,d,e){var s,r,q=b+d
for(s=e.$flags|0,r=q;--r,r>=0;){s&2&&A.c(e)
if(!(r<e.length))return A.a(e,r)
e[r]=0}for(s=c.length,r=0;r<d;){if(!(r<s))return A.a(c,r)
A.lZ(c[r],a,0,e,r,b);++r}return q},
qI(a,b,c){var s,r,q,p=b.length
if(!(c>=0&&c<p))return A.a(b,c)
s=b[c]
if(s===a)return 65535
r=c-1
if(!(r>=0&&r<p))return A.a(b,r)
q=B.a.V((s<<16|b[r])>>>0,a)
if(q>65535)return 65535
return q},
nD(b5,b6,b7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7="Not coprime",a8="must not be zero",a9=b5.c,b0=b6.c,b1=a9>b0?a9:b0,b2=A.d_(b5.b,0,a9,b1),b3=A.d_(b6.b,0,b0,b1),b4=0
if(b7){if(b0===1){if(0>=b3.length)return A.a(b3,0)
s=b3[0]===1}else s=!1
if(s)return $.ak()
if(b0!==0){if(0>=b3.length)return A.a(b3,0)
if((b3[0]&1)===0){if(0>=b2.length)return A.a(b2,0)
s=(b2[0]&1)===0}else s=!1}else s=!0
if(s)throw A.b(A.lw(a7))
r=b1}else{if(a9===0)throw A.b(A.b6(0,"this",a8))
if(b0===0)throw A.b(A.b6(0,"other",a8))
if(a9===1){if(0>=b2.length)return A.a(b2,0)
s=b2[0]===1}else s=!1
if(!s)if(b0===1){if(0>=b3.length)return A.a(b3,0)
s=b3[0]===1}else s=!1
else s=!0
if(s)return $.ak()
if(0>=b2.length)return A.a(b2,0)
s=b3.length
for(;;){if((b2[0]&1)===0){if(0>=s)return A.a(b3,0)
q=(b3[0]&1)===0}else q=!1
if(!q)break
A.c5(b2,a9,1,b2)
A.c5(b3,b0,1,b3);++b4}if(b4>=16){p=B.a.p(b4,16)
a9-=p
b0-=p
r=b1-p}else r=b1
if(0>=s)return A.a(b3,0)
if((b3[0]&1)===1){o=b0
b0=a9
a9=o
o=b3
b3=b2
b2=o}}n=A.d_(b2,0,a9,b1)
m=A.d_(b3,0,b0,b1+2)
if(0>=b2.length)return A.a(b2,0)
l=(b2[0]&1)===0
k=r+1
j=k+2
i=$.pe()
if(l){i=new Uint16Array(j)
if(0>=j)return A.a(i,0)
i[0]=1
h=new Uint16Array(j)}else h=i
g=new Uint16Array(j)
f=new Uint16Array(j)
if(0>=j)return A.a(f,0)
f[0]=1
for(s=n.length,q=m.length,e=h.length,d=i.length,c=!1,b=!1,a=!1,a0=!1;;){if(0>=s)return A.a(n,0)
while((n[0]&1)===0){A.c5(n,r,1,n)
if(l){if(0>=d)return A.a(i,0)
if((i[0]&1)!==1){if(0>=j)return A.a(g,0)
a1=(g[0]&1)===1}else a1=!0
if(a1){if(c){if(!(r>=0&&r<d))return A.a(i,r)
c=i[r]!==0||A.ap(i,r,b3,r)>0
if(c)A.U(i,k,b3,r,i)
else A.U(b3,r,i,r,i)}else A.bo(i,k,b3,r,i)
if(a)A.bo(g,k,b2,r,g)
else{if(!(r>=0&&r<j))return A.a(g,r)
a1=g[r]!==0||A.ap(g,r,b2,r)>0
if(a1)A.U(g,k,b2,r,g)
else A.U(b2,r,g,r,g)
a=!a1}}A.c5(i,k,1,i)}else{if(0>=j)return A.a(g,0)
if((g[0]&1)===1)if(a)A.bo(g,k,b2,r,g)
else{if(!(r>=0&&r<j))return A.a(g,r)
a1=g[r]!==0||A.ap(g,r,b2,r)>0
if(a1)A.U(g,k,b2,r,g)
else A.U(b2,r,g,r,g)
a=!a1}}A.c5(g,k,1,g)}if(0>=q)return A.a(m,0)
while((m[0]&1)===0){A.c5(m,r,1,m)
if(l){if(0>=e)return A.a(h,0)
if((h[0]&1)===1||(f[0]&1)===1){if(b){if(!(r>=0&&r<e))return A.a(h,r)
b=h[r]!==0||A.ap(h,r,b3,r)>0
if(b)A.U(h,k,b3,r,h)
else A.U(b3,r,h,r,h)}else A.bo(h,k,b3,r,h)
if(a0)A.bo(f,k,b2,r,f)
else{if(!(r>=0&&r<j))return A.a(f,r)
a1=f[r]!==0||A.ap(f,r,b2,r)>0
if(a1)A.U(f,k,b2,r,f)
else A.U(b2,r,f,r,f)
a0=!a1}}A.c5(h,k,1,h)}else if((f[0]&1)===1)if(a0)A.bo(f,k,b2,r,f)
else{if(!(r>=0&&r<j))return A.a(f,r)
a1=f[r]!==0||A.ap(f,r,b2,r)>0
if(a1)A.U(f,k,b2,r,f)
else A.U(b2,r,f,r,f)
a0=!a1}A.c5(f,k,1,f)}if(A.ap(n,r,m,r)>=0){A.U(n,r,m,r,n)
if(l)if(c===b){a2=A.ap(i,k,h,k)
if(a2>0)A.U(i,k,h,k,i)
else{A.U(h,k,i,k,i)
c=!c&&a2!==0}}else A.bo(i,k,h,k,i)
if(a===a0){a3=A.ap(g,k,f,k)
if(a3>0)A.U(g,k,f,k,g)
else{A.U(f,k,g,k,g)
a=!a&&a3!==0}}else A.bo(g,k,f,k,g)}else{A.U(m,r,n,r,m)
if(l)if(b===c){a4=A.ap(h,k,i,k)
if(a4>0)A.U(h,k,i,k,h)
else{A.U(i,k,h,k,h)
b=!b&&a4!==0}}else A.bo(h,k,i,k,h)
if(a0===a){a5=A.ap(f,k,g,k)
if(a5>0)A.U(f,k,g,k,f)
else{A.U(g,k,f,k,f)
a0=!a0&&a5!==0}}else A.bo(f,k,g,k,f)}a6=r
for(;;){if(a6>0){a1=a6-1
if(!(a1<s))return A.a(n,a1)
a1=n[a1]===0}else a1=!1
if(!a1)break;--a6}if(a6===0)break}if(!b7){s=A.a9(b4>0?A.lY(m,r,b4,m):r,m)
return new A.T(!1,m,s)}a6=r-1
for(;;){if(a6>0){if(!(a6<q))return A.a(m,a6)
s=m[a6]===0}else s=!1
if(!s)break;--a6}if(a6===0){if(0>=q)return A.a(m,0)
s=m[0]!==1}else s=!0
if(s)throw A.b(A.lw(a7))
if(a0){if(!(r>=0&&r<j))return A.a(f,r)
for(;;){if(!(f[r]!==0||A.ap(f,r,b2,r)>0))break
A.U(f,k,b2,r,f)}A.U(b2,r,f,r,f)}else{if(!(r>=0&&r<j))return A.a(f,r)
for(;;){if(!(f[r]!==0||A.ap(f,r,b2,r)>=0))break
A.U(f,k,b2,r,f)}}s=A.a9(r,f)
return new A.T(!1,f,s)},
hp(a,b,c){var s
A.r(a)
A.eu(c)
t.ck.a(b)
s=A.lJ(a,c)
if(s!=null)return s
if(b!=null)return b.$1(a)
throw A.b(A.B(a,null,null))},
pM(a,b){a=A.aa(a,new Error())
if(a==null)a=A.d7(a)
a.stack=b.k(0)
throw a},
cR(a,b,c,d){var s,r=c?J.n7(a,d):J.i6(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
lC(a,b,c){var s,r=A.i([],c.h("G<0>"))
for(s=J.bv(a);s.u();)B.b.l(r,c.a(s.gD()))
if(b)return r
r.$flags=1
return r},
b7(a,b){var s,r
if(Array.isArray(a))return A.i(a.slice(0),b.h("G<0>"))
s=A.i([],b.h("G<0>"))
for(r=J.bv(a);r.u();)B.b.l(s,r.gD())
return s},
pZ(a,b,c,d){var s,r=J.i6(a,d)
for(s=0;s<a;++s)B.b.i(r,s,b.$1(s))
return r},
lD(a,b){var s=A.lC(a,!1,b)
s.$flags=3
return s},
bI(a,b,c){var s,r,q,p,o
A.aE(b,"start")
s=c==null
r=!s
if(r){q=c-b
if(q<0)throw A.b(A.ad(c,b,null,"end",null))
if(q===0)return""}if(Array.isArray(a)){p=a
o=p.length
if(s)c=o
return A.ni(b>0||c<o?p.slice(b,c):p)}if(t.bm.b(a))return A.qf(a,b,c)
if(r)a=J.pw(a,c)
if(b>0)a=J.hw(a,b)
s=A.b7(a,t.S)
return A.ni(s)},
qf(a,b,c){var s=a.length
if(b>=s)return""
return A.q8(a,b,c==null||c>s?s:c)},
aK(a,b){return new A.dG(a,A.n9(a,!1,b,!1,!1,""))},
np(a,b,c){var s=J.bv(b)
if(!s.u())return a
if(c.length===0){do a+=A.H(s.gD())
while(s.u())}else{a+=A.H(s.gD())
while(s.u())a=a+c+A.H(s.gD())}return a},
qd(){return A.c9(new Error())},
f4(a){if(typeof a=="number"||A.kx(a)||a==null)return J.bQ(a)
if(typeof a=="string")return JSON.stringify(a)
return A.nh(a)},
n3(a,b){A.eC(a,"error",t.K)
A.eC(b,"stackTrace",t.l)
A.pM(a,b)},
eS(a){return new A.eR(a)},
K(a,b){return new A.aP(!1,null,b,a)},
b6(a,b,c){return new A.aP(!0,a,b,c)},
hX(a,b,c){return a},
nl(a,b){return new A.bF(null,null,!0,a,b,"Value not in range")},
ad(a,b,c,d,e){return new A.bF(b,c,!0,a,d,"Invalid value")},
qa(a,b,c,d){if(a<b||a>c)throw A.b(A.ad(a,b,c,d,null))
return a},
aF(a,b,c){if(0>a||a>c)throw A.b(A.ad(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.b(A.ad(b,a,c,"end",null))
return b}return c},
aE(a,b){if(a<0)throw A.b(A.ad(a,0,null,b,null))
return a},
i4(a,b,c,d){return new A.f8(b,!0,a,d,"Index out of range")},
c3(a){return new A.bn(a)},
ns(a){return new A.fI(a)},
M(a){return new A.bl(a)},
aA(a){return new A.f1(a)},
lw(a){return new A.jI(a)},
B(a,b,c){return new A.h(a,b,c)},
pQ(a,b,c){var s,r
if(A.mm(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.i([],t.s)
B.b.l($.aY,a)
try{A.t7(a,s)}finally{if(0>=$.aY.length)return A.a($.aY,-1)
$.aY.pop()}r=A.np(b,t.hf.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
i5(a,b,c){var s,r
if(A.mm(a))return b+"..."+c
s=new A.bm(b)
B.b.l($.aY,a)
try{r=s
r.a=A.np(r.a,a,", ")}finally{if(0>=$.aY.length)return A.a($.aY,-1)
$.aY.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
t7(a,b){var s,r,q,p,o,n,m,l=a.gE(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.u())return
s=A.H(l.gD())
B.b.l(b,s)
k+=s.length+2;++j}if(!l.u()){if(j<=5)return
if(0>=b.length)return A.a(b,-1)
r=b.pop()
if(0>=b.length)return A.a(b,-1)
q=b.pop()}else{p=l.gD();++j
if(!l.u()){if(j<=4){B.b.l(b,A.H(p))
return}r=A.H(p)
if(0>=b.length)return A.a(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gD();++j
for(;l.u();p=o,o=n){n=l.gD();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2;--j}B.b.l(b,"...")
return}}q=A.H(p)
r=A.H(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.b.l(b,m)
B.b.l(b,q)
B.b.l(b,r)},
lH(a,b,c,d){var s
if(B.t===c){s=B.a.gL(a)
b=J.bf(b)
return A.is(A.bJ(A.bJ($.hr(),s),b))}if(B.t===d){s=B.a.gL(a)
b=J.bf(b)
c=J.bf(c)
return A.is(A.bJ(A.bJ(A.bJ($.hr(),s),b),c))}s=B.a.gL(a)
b=J.bf(b)
c=J.bf(c)
d=J.bf(d)
d=A.is(A.bJ(A.bJ(A.bJ(A.bJ($.hr(),s),b),c),d))
return d},
ne(a){var s,r,q=$.hr()
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.a1)(a),++r)q=A.bJ(q,J.bf(a[r]))
return A.is(q)},
rw(a,b){return 65536+((a&1023)<<10)+(b&1023)},
T:function T(a,b,c){this.a=a
this.b=b
this.c=c},
jp:function jp(){},
jq:function jq(){},
jo:function jo(a,b){this.a=a
this.b=b},
bx:function bx(a){this.a=a},
jH:function jH(){},
Q:function Q(){},
eR:function eR(a){this.a=a},
bK:function bK(){},
aP:function aP(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
bF:function bF(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
f8:function f8(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
bn:function bn(a){this.a=a},
fI:function fI(a){this.a=a},
bl:function bl(a){this.a=a},
f1:function f1(a){this.a=a},
fv:function fv(){},
e1:function e1(){},
jI:function jI(a){this.a=a},
h:function h(a,b,c){this.a=a
this.b=b
this.c=c},
fd:function fd(){},
l:function l(){},
aC:function aC(a,b,c){this.a=a
this.b=b
this.$ti=c},
at:function at(){},
E:function E(){},
hd:function hd(){},
ir:function ir(){this.b=this.a=0},
fB:function fB(a){var _=this
_.a=a
_.c=_.b=0
_.d=-1},
bm:function bm(a){this.a=a},
ig:function ig(a){this.a=a},
ru(a,b,c){t.Z.a(a)
if(A.z(c)>=1)return a.$1(b)
return a.$0()},
J(a,b){var s=new A.R($.X,b.h("R<0>")),r=new A.cs(s,b.h("cs<0>"))
a.then(A.db(new A.le(r,b),1),A.db(new A.lf(r),1))
return s},
le:function le(a,b){this.a=a
this.b=b},
lf:function lf(a){this.a=a},
h_:function h_(a){this.a=a},
pF(a,b,c){return J.dg(a,b,c)},
k(a,b,c){var s=a.BYTES_PER_ELEMENT
c=A.aF(b,c,B.a.V(a.byteLength,s))
return J.dg(B.d.gP(a),a.byteOffset+b*s,(c-b)*s)},
D(a,b,c){var s=a.BYTES_PER_ELEMENT
c=A.aF(b,c,B.a.V(a.byteLength,s))
return J.cc(B.d.gP(a),a.byteOffset+b*s,(c-b)*s)},
f3:function f3(){},
lx(a,b){var s=new A.i3()
s.h4(a,b)
return s},
i3:function i3(){this.a=$
this.b=0
this.c=2147483647},
iy:function iy(){},
kd:function kd(){},
ke:function ke(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
iA:function iA(){},
kf:function kf(){},
pL(a,b,c,d,e){var s=A.m0(),r=A.m0(),q=A.m0(),p=new Uint16Array(16),o=new Uint32Array(573),n=new Uint8Array(573)
s=new A.i1(a,d,s,r,q,p,o,n)
s.hZ(c,b,e)
s.hA(B.I)
return s},
n2(a,b,c,d){var s,r=b*2,q=a.length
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
m0(){return new A.jU()},
qP(a,b,c){var s,r,q,p,o,n,m,l=new Uint16Array(16)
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
n=A.qQ(n,m)
a.$flags&2&&A.c(a)
if(!(o<q))return A.a(a,o)
a[o]=n}},
qQ(a,b){var s,r=0
do{s=A.aL(a,1)
r=(r|a&1)<<1>>>0
if(--b,b>0){a=s
continue}else break}while(!0)
return A.aL(r,1)},
nM(a){var s,r
if(a<256){s=$.mE()
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]}else{s=$.mE()
r=256+A.aL(a,7)
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}return s},
m2(a,b,c,d,e){return new A.k3(a,b,c,d,e)},
aL(a,b){if(a>=0)return B.a.ap(a,b)
else return B.a.ap(a,b)+B.a.A(2,(~b>>>0)+65536&65535)},
d1:function d1(a,b){this.a=a
this.b=b},
i1:function i1(a,b,c,d,e,f,g,h){var _=this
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
_.ak=_.aj=_.bI=_.cg=_.bt=_.aM=_.cf=_.y2=_.y1=_.xr=$},
b2:function b2(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
jU:function jU(){this.c=this.b=this.a=$},
k3:function k3(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
f9:function f9(a,b,c){var _=this
_.a=a
_.b=null
_.c=b
_.d=null
_.e=c
_.f=!1
_.w=_.r=0},
ix:function ix(){},
iz:function iz(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
e2:function e2(a){var _=this
_.c=_.b=_.a=0
_.d=a
_.f=_.e=0
_.r=!1
_.w=32},
qy(a,b,c,d,e){var s,r,q,p,o,n,m,l,k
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
nB(a,b,c,d){var s,r,q
a.$flags&2&&A.c(a,11)
s=d
r=c
q=b
do{a.setUint32(q,a.getUint32(r,!0),!0)
a.setUint32(q+4,a.getUint32(r+4,!0),!0)
q+=8
r+=8
s-=8}while(s>0)},
fO:function fO(a,b,c,d,e,f,g,h,i,j,k){var _=this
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
e3:function e3(a,b){var _=this
_.a=a
_.d=_.c=_.b=0
_.e=b},
e5(a){return new A.iG(a,null,null)},
rn(){return A.d(A.e5("Block header is truncated"))},
tq(){return A.d(A.e5("Raw block is truncated"))},
tC(){return A.d(A.e5("RLE block byte is missing"))},
rx(){return A.d(A.e5("Compressed block is truncated"))},
tB(){return A.d(A.e5("Reserved block type"))},
rp(a){return A.d(A.e5("Block of "+a+" bytes exceeds the block limit"))},
iG:function iG(a,b,c){this.a=a
this.b=b
this.c=c},
iE:function iE(a,b){this.a=a
this.b=b
this.c=!1},
qj(d0,d1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5=d1.b,c6=A.qu(d1.x,c5),c7=A.nt(),c8=A.nt(),c9=new Uint32Array(256)
c9=new A.j4(c7,c8,c9,new Uint32Array(1024))
s=new Uint32Array(198)
r=new Uint32Array(3)
q=new Uint32Array(3)
p=new Uint32Array(3)
if(c6==null)o=null
else{o=B.a.V(d0,c6.a)+1
n=new Uint32Array(o)
m=new Uint32Array(o)
o=new A.j1(n,m,new Uint32Array(o))}n=A.ny(d1)?B.a.A(1,d1.c):8
n=new Uint8Array(n)
m=$.mx()===B.i?0:7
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
a5=J.hu(B.d.gP(n))
a6=d1.a
a7=a6<2||a6>=4||A.j8(d1)?B.a.A(1,d1.c):1
a7=new Uint32Array(a7)
a8=a6===1||a6>=4||A.j8(d1)?B.a.n(1,d1.d):1
a8=new Uint32Array(a8)
a9=a6>=4
b0=a9?B.a.n(1,d1.d-1)-1:0
if(a9)a9=2
else a9=A.j8(d1)?1:0
b1=c5<17
b2=b1?c5:17
b3=d1.w
b4=b3===3
if(b4){b5=B.a.A(1,b1?c5:17)
b1=b5}else b1=1
b1=new Uint32Array(b1)
b5=b4?3:4
b6=A.qw(d1)
b7=d1.c
if(b3<4)b3=4
b8=A.cY(d1)
b9=B.a.A(1,A.cY(d1))
c0=B.a.A(1,A.cY(d1))
c1=B.a.A(1,B.a.A(1,A.cY(d1)))
c2=B.a.n(1,A.cY(d1)-3)
c3=A.cY(d1)
c4=A.ny(d1)?B.a.A(1,b7):1
n=new A.j6(d1,a7,a8,b6,64-b7,b3,b8,b9,c0-1,c1-1,c2,56-b7+c3,b0,a9,b5,b2,b1,new Uint32Array(c4),n,a5,m,l,k,j,i,h,g,f,e,d,new A.ja(c,b,a,a0,a1,a2,a3,a4),new A.j9())
m=b4?3:4
l=new Uint8Array(d0+32)
m=m===3?3:4
A.k(l,0,null)
m=B.a.V(d0,m)
m=new Uint32Array((m+2)*4)
k=new Uint32Array(64)
j=new Uint32Array(32)
i=new Uint32Array(64)
h=new Int16Array(53)
g=new Uint8Array(512)
f=new Uint16Array(53)
e=new Uint32Array(54)
k=new A.je(k,j,i,h,g,f,e,new Uint8Array(512),new A.en(A.cW(9,36),A.cW(9,36)),new A.en(A.cW(8,32),A.cW(8,32)),new A.en(A.cW(9,53),A.cW(9,53)))
j=B.a.m(d0,1)
j=new Uint8Array(d0+j+1024)
i=a6===5
c5=i&&c5>=17
h=A.oK(d1)
k.Q=a6
c9.w=A.v4(d1)
c9.x=a6===0&&d1.f>0
c9.Q=A.oK(d1)
c9.as=a6<3
c8.c=c7.c=i&&d1.r>=2
n.ae()
return new A.iF(c9,n,new A.jc(l,m),k,new A.jb(s),j,c6,o,c5,r,q,p,h,null)},
e4(a,b,c,d){var s=b?1:0,r=s|c<<1|d<<3
a.K(r&255)
a.K(r>>>8&255)
a.K(r>>>16&255)},
qk(a,b,c){var s,r,q=a.length
if(!(b>=0&&b<q))return A.a(a,b)
s=a[b]
for(r=b+1;r<c;++r){if(!(r<q))return A.a(a,r)
if(a[r]!==s)return!1}return!0},
iF:function iF(a,b,c,d,e,f,g,h,i,j,k,l,m,n){var _=this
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
ql(){var s=new Uint32Array(1024),r=new Uint32Array(1024)
return new A.iH(s,r,new Uint32Array(1024))},
iH:function iH(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.e=_.d=0},
lO:function lO(a,b,c,d,e,f,g,h,i,j){var _=this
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
aH(a){return new A.iP(a,null,null)},
tn(a){var s,r
for(s=1,r=0;r<a;++r)s*=2
return s},
oD(a,b,c,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
if(b>=c)throw A.b(A.aH("Frame header is missing"))
s=a.length
if(!(b>=0&&b<s))return A.a(a,b)
r=a[b]
if((r&8)!==0)throw A.b(A.aH("Reserved bit is set in the frame header"))
q=b+1
p=(r&32)===0
o=!p
if(p){if(q>=c)throw A.b(A.aH("Window descriptor is missing"))
if(!(q<s))return A.a(a,q)
n=a[q];++q
m=A.tn(10+(n>>>3))
l=m+B.a.p(m,8)*(n&7)}else l=0
k=B.V[r&3]
j=q+k
if(j>c)throw A.b(A.aH("Dictionary id is truncated"))
for(i=0,h=0;h<k;++h){p=q+h
if(!(p<s))return A.a(a,p)
i=(i|B.a.A(a[p],h<<3>>>0))>>>0}g=r>>>6
if(g===0)f=o?1:0
else f=B.a.A(1,g)
q=j+f
if(q>c)throw A.b(A.aH("Frame content size is truncated"))
if(f>0){for(h=f-1,e=0;h>=0;--h){if(e>35184372088832)throw A.b(A.aH("Frame content size is too large to decode"))
p=j+h
if(!(p<s))return A.a(a,p)
e=e*256+a[p]}if(f===2)e+=256
d=e}else{q=j
d=null}if(o){d.toString
l=d}if(l>a0)throw A.b(A.hW("Window of "+l+" bytes is above the "+a0+" limit"))
return new A.iQ(q-b,l,d,i,(r&4)!==0)},
qo(a,b){var s=b.c
if(s!=null&&a!==s)throw A.b(A.aH("Frame produced "+a+" bytes against the "+A.H(s)+" it declared"))},
iP:function iP(a,b,c){this.a=a
this.b=b
this.c=c},
iQ:function iQ(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
iN:function iN(a,b,c){this.a=a
this.b=b
this.c=c},
qp(a,b,c,d,e,f){var s,r,q,p,o,n,m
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
p=B.V[r]
for(o=0;o<p;++o)a.K(B.a.bn(f,o<<3>>>0)&255)
n=s===1?b-256:b
m=s===0?1:B.a.A(1,s)
for(o=0;o<m;++o){a.K(B.a.B(n,256))
n=B.a.p(n,256)}},
iO:function iO(a,b,c){this.a=a
this.b=b
this.c=c},
cX(a){return new A.iU(a,null,null)},
oE(a0,a1,a2,a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a
if(a1>=a2)A.tX()
for(s=a3.$flags|0,r=a4;r>=0;--r){s&2&&A.c(a3)
if(!(r<a3.length))return A.a(a3,r)
a3[r]=0}q=A.k(a0,0,null)
if(!(a1>=0&&a1<a0.length))return A.a(a0,a1)
p=(a0[a1]&15)+5
if(p>a5)A.rg(p,a5)
o=B.a.A(1,p)
n=o+1
m=p+1
s=a4+1
l=o
k=4
j=0
i=!1
for(;;){if(!(n>1&&j<=a4))break
if(i){for(h=0,g=3;g===3;){g=A.md(q,a1,a2,k,2)
k+=2
h+=g}j+=h
if(j>s)A.ub()
if(j>a4)break}f=(l<<1>>>0)-1-n
e=m-1
d=A.md(q,a1,a2,k,e)
if(d<f){k+=e
c=d}else{c=A.md(q,a1,a2,k,m)
if(c>=l)c-=f
k+=m}b=c-1
n-=b<0?-b:b
if(n<0)A.tp()
a3.$flags&2&&A.c(a3)
if(!(j>=0&&j<a3.length))return A.a(a3,j)
a3[j]=b;++j
i=b===0
if(n<l){if(n<=1)break
m=B.a.gC(n)-1+1
l=B.a.n(1,m-1)}}if(n!==1)A.to()
a=B.a.m(k+7,3)
if(a1+a>a2)A.tY()
return new A.iS(a3,j-1,p,a)},
uk(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k,j=B.a.A(1,d)
a.b=d
s=a.a
r=$.mK()
A.mt(b,c,j,e,f)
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
md(a,b,c,d,e){var s,r,q,p
if(e===0)return 0
s=b+B.a.m(d,3)
if(s+4<=c)r=a.getUint32(s,!0)
else for(r=0,q=0;q<4;++q){p=s+q
if(p<c)r|=B.a.A(a.getUint8(p),q<<3>>>0)}return(r>>>(d&7)&B.a.n(1,e)-1)>>>0},
mt(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j=c-1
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
while(l>p)}}if(l!==0)A.u_()},
tX(){return A.d(A.cX("Table description is empty"))},
ub(){return A.d(A.cX("Zero run runs past the last symbol"))},
tp(){return A.d(A.cX("Probabilities overshoot the table size"))},
to(){return A.d(A.cX("Probabilities do not add up to the table size"))},
tY(){return A.d(A.cX("Table description is truncated"))},
u_(){return A.d(A.cX("Table spread did not return to its start"))},
rg(a,b){return A.d(A.cX("Accuracy log "+a+" exceeds the "+b+" allowed here"))},
iV:function iV(a){this.a=a
this.b=0},
iS:function iS(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
iU:function iU(a,b,c){this.a=a
this.b=b
this.c=c},
lP(a){return new A.iT(a,null,null)},
ms(a,b,c){var s,r,q,p
if(b<=1)return 5
s=B.a.gC(b-1)-1-2
r=s>=0&&s<a?s:a
s=B.a.gC(b)-1+1
q=B.a.gC(c)-1+2
p=s<q?s:q
if(p>r)r=p
if(r<5)r=5
return r>a?a:r},
mr(a1,a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a6?-1:1,a0=B.a.ap(a3,a5)
B.a.V(0,a3)
B.a.n(1,62-a5-20)
s=B.a.n(1,20-a5)
r=new A.fN(a5,s)
r.en(1048576,0,0,a3)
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
r.eG(i)
h=r.f
g=B.a.V(h,s)
if(g<8){f=h-g*s
if(!(g>=0&&g<B.N.length))return A.a(B.N,g)
e=B.N[g]
d=B.a.b1(e,a5)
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
if(-m>=B.a.m(s,1))A.tQ(a1,a2,a3,a4,a5,a)
else{a1.$flags&2&&A.c(a1)
a1[l]=s+m}return!0},
tQ(a2,a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=2097152,a0=B.a.ap(a4,a6),a1=B.a.ap(a4*3,a6+1)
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
if(B.a.V(q,l)>a1){a1=B.a.V(q*3,l*2)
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
f=new A.fN(a6,s)
m=(s>>>1)-1
f.x=m
f.z=f.y=2097151
f.en(l*s+m,2097151,2097151,q)
for(m=a2.length,o=0;o<=a5;++o){if(!(o<m))return A.a(a2,o)
if(a2[o]===-2){if(!(o<r))return A.a(a3,o)
k=a3[o]
e=B.a.V(f.x,s)
f.eG(k)
d=f.z+f.w
c=f.y+f.r+B.a.p(d,a)
f.z=B.a.B(d,a)
f.y=B.a.B(c,a)
k=f.x+(f.f+B.a.p(c,a))
f.x=k
b=B.a.V(k,s)-e
if(b<1)throw A.b(A.lP("Accuracy of "+a6+" is too small for "+a5+" symbols"))
a2.$flags&2&&A.c(a2)
a2[o]=b}}return},
li(a,a0,a1,a2,a3){var s,r,q,p,o,n,m,l=B.a.n(1,a3),k=a3-5,j=l+1,i=a3+1,h=a1.length,g=a.$flags|0,f=a0,e=l,d=4,c=0,b=!1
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
if(j<1)throw A.b(A.lP("Probabilities overshoot the table size"))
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
d-=16}c=s}if(j!==1)throw A.b(A.lP("Probabilities do not add up to the table"))
g&2&&A.c(a)
h=a.length
if(!(f>=0&&f<h))return A.a(a,f)
a[f]=k&255
g=f+1
r=B.a.m(k,8)
if(!(g<h))return A.a(a,g)
a[g]=r&255
return f+B.a.m(d+7,3)-a0},
cW(a,b){var s=B.a.n(1,a)
s=new Uint16Array(s)
return new A.iR(s,new Int32Array(b*2))},
iT:function iT(a,b,c){this.a=a
this.b=b
this.c=c},
iR:function iR(a,b){var _=this
_.a=a
_.b=b
_.c=0
_.d=-1},
av(a){return new A.iY(a,null,null)},
qq(){var s=new Uint8Array(256),r=new Int16Array(256),q=new Uint8Array(64),p=new Uint16Array(256),o=new Uint32Array(13),n=new Uint32Array(64)
return new A.iZ(s,r,q,p,o,new A.iV(n),new A.e2(new DataView(new ArrayBuffer(0))))},
uT(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b>=c)A.u0()
s=a.length
if(!(b>=0&&b<s))return A.a(a,b)
r=a[b]
q=e.a
if(r>=128){p=r-127
o=B.a.m(p+1,1)
n=b+1
if(n+o>c)A.rE()
for(m=q.$flags|0,l=0;l<p;l+=2){k=n+(l>>>1)
if(!(k<s))return A.a(a,k)
j=a[k]
m&2&&A.c(q)
if(!(l<256))return A.a(q,l)
q[l]=j>>>4
k=l+1
if(k<p){if(!(k<256))return A.a(q,k)
q[k]=j&15}}i=1+o}else{s=b+1
if(s+r>c)A.ry()
p=A.tu(a,s,r,q,e)
i=1+r}A.rr(d,q,p,e.e)
return i},
tu(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j=A.oE(a,b,b+c,e.b,255,6),i=e.f
A.uk(i,j.a,j.b,j.c,e.c,e.d)
s=e.r
r=j.d
if(!s.cz(a,b+r,c-r))A.u4()
q=i.a
p=i.b
o=s.co(p)
n=s.co(p)
if(s.r||s.b>s.w)A.u5()
for(i=q.length,m=0;;){if(m+2>=256)A.on()
if(!(o>=0&&o<i))return A.a(q,o)
l=q[o]
k=m+1
d.$flags&2&&A.c(d)
if(!(m<256))return A.a(d,m)
d[m]=l&255
o=(l>>>16)+s.co(l>>>8&255)
s.dK()
if(s.r||s.b>s.w){if(!(n>=0&&n<i))return A.a(q,n)
l=q[n]
m=k+1
d.$flags&2&&A.c(d)
if(!(k<256))return A.a(d,k)
d[k]=l&255
break}if(k+2>=256)A.on()
if(!(n>=0&&n<i))return A.a(q,n)
l=q[n]
m=k+1
d.$flags&2&&A.c(d)
if(!(k<256))return A.a(d,k)
d[k]=l&255
n=(l>>>16)+s.co(l>>>8&255)
s.dK()
if(s.r||s.b>s.w){if(!(o<i))return A.a(q,o)
l=q[o]
k=m+1
d.$flags&2&&A.c(d)
if(!(m<256))return A.a(d,m)
d[m]=l&255
m=k
break}}return m},
rr(a,a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b
if(a1<1||a1>=256)A.u6(a1)
for(s=0,r=0;r<a1;++r){if(!(r<256))return A.a(a0,r)
q=a0[r]
if(q>11)A.u8(q)
if(q>0)s+=B.a.n(1,q-1)}if(s===0)A.rG()
p=B.a.gC(s)-1+1
if(p>11)A.tZ(p)
o=B.a.n(1,p)
n=o-s
if(n<=0||(n&n-1)>>>0!==0)A.u9()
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
if(h<2||(h&1)!==0)A.u7(h)
for(m=a2.$flags|0,g=0,q=1;q<=p;++q){if(!(q<13))return A.a(a2,q)
f=a2[q]
m&2&&A.c(a2)
if(!(q<13))return A.a(a2,q)
a2[q]=g
g+=f}if(g!==o)A.ua()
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
os(a,b,c,d,e,f,g){var s,r,q,p,o,n,m
if(g===0){s=new A.e2(new DataView(new ArrayBuffer(0)))
if(!s.cz(b,c,d)||!s.gfn())A.rF()
return}s=new A.e2(new DataView(new ArrayBuffer(0)))
if(!s.cz(b,c,d))A.tS()
r=a.a
for(q=32-a.b,p=0;p<g;++p){if(s.r||s.b>s.w)A.tT()
o=s.a
n=s.b
o=B.a.ag(B.a.n(o,n),q)
if(!(o<2048))return A.a(r,o)
m=r[o]
o=f+p
e.$flags&2&&A.c(e)
if(!(o>=0&&o<e.length))return A.a(e,o)
e[o]=m&255
s.b=n+(m>>>8)
s.dK()}if(!s.gfn())A.tU()},
u0(){return A.d(A.av("Tree description is empty"))},
rE(){return A.d(A.av("Direct weights are truncated"))},
ry(){return A.d(A.av("Compressed weights are truncated"))},
u4(){return A.d(A.av("Weight bitstream is empty or unterminated"))},
u5(){return A.d(A.av("Weight bitstream lacks its two initial states"))},
on(){return A.d(A.av("Too many weights"))},
rG(){return A.d(A.av("Every weight is zero"))},
u9(){return A.d(A.av("Weights do not complete a Huffman tree"))},
ua(){return A.d(A.av("Weights do not fill the table exactly"))},
tS(){return A.d(A.av("Stream is empty or unterminated"))},
rF(){return A.d(A.av("Stream owes no symbol but carries bits"))},
tT(){return A.d(A.av("Stream is shorter than its literals"))},
tU(){return A.d(A.av("Stream length does not match its literals"))},
u6(a){return A.d(A.av("Weight count "+a+" is out of range"))},
u8(a){return A.d(A.av("Weight "+a+" exceeds the longest code allowed"))},
u7(a){return A.d(A.av("A complete tree needs an even count of two or more longest codes, not "+a))},
tZ(a){return A.d(A.av("Table log "+a+" is too large"))},
j_:function j_(a){this.a=a
this.c=this.b=0},
iY:function iY(a,b,c){this.a=a
this.b=b
this.c=c},
iZ:function iZ(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
nt(){var s=new Uint16Array(256),r=new Uint8Array(256),q=new Uint8Array(1024),p=new Uint32Array(256),o=new Uint32Array(514),n=new Uint16Array(514),m=new Uint8Array(514),l=new Uint16Array(514),k=new Uint32Array(192),j=new Uint32Array(192),i=new Uint32Array(14),h=new Uint16Array(12)
return new A.iW(s,r,q,p,o,n,m,l,k,j,i,h,new Uint16Array(12))},
iX:function iX(a,b,c){this.a=a
this.b=b
this.c=c},
iW:function iW(a,b,c,d,e,f,g,h,i,j,k,l,m){var _=this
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
qu(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f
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
n=A.qt(q,s)
m=A.lN()
l=new Int32Array(64)
k=new Int32Array(64)
j=new Uint32Array(64)
i=B.a.n(1,o+p)
h=new Uint32Array(i)
i=new Uint32Array(i)
g=B.a.n(1,o)
f=new A.j0(q,p,o,b,h,i,new Uint8Array(g),m,l,k,j,n)
f.ax=A.nu(q,s,32)
return f},
qt(a,b){return A.nu(a,b,0)},
nu(a,b,c){var s,r,q,p,o=a<64?a:64,n=b>0&&b<=o?o-b:0
for(s=n+b,r=c+32,q=n,p=0;q<s;++q)if(q>=c&&q<r)p=(p|B.a.n(1,q-c))>>>0
return p},
qr(a,b,c,d,e){return A.mu(a,b,c,d,e)},
qs(a,b,c,d,e){var s,r,q,p=a.length,o=0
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
j1:function j1(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.f=_.e=_.d=0},
j9:function j9(){var _=this
_.a=null
_.f=_.e=_.d=_.c=_.b=0},
j0:function j0(a,b,c,d,e,f,g,h,i,j,k,l){var _=this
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
v3(a){if(a<-131072)return-131072
if(a===0)return 3
return a>22?22:a},
oK(a){return a.a===5&&a.r>=2?a.r+5:6},
v4(a){var s
if(a.a!==5)return 64
s=a.r
if(s===0)s=32
else s=s===2?16:8
return s},
v5(a,b){var s,r,q,p,o,n,m,l,k,j,i=A.v3(a),h=b<=262144?1:0,g=b<=131072?1:0,f=b<=16384?1:0,e=B.eh[h+g+f]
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
if(!(r<9))return A.a(B.at,r)
g=B.at[r]
f=s+3
if(!(f<161))return A.a(e,f)
f=e[f]
if(h)h=-i
else{h=s+5
if(!(h<161))return A.a(e,h)
h=e[h]}k=B.e6[r]
j=s+4
if(!(j<161))return A.a(e,j)
return new A.j2(g,q,o,p,f,h,k,e[j],r+1)},
j2:function j2(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i},
bc(a){return new A.j5(a,null,null)},
td(){return A.d(A.bc("Literals section is empty"))},
mc(){return A.d(A.bc("Literals header is truncated"))},
od(){return A.d(A.bc("Literals are larger than a block"))},
tD(){return A.d(A.bc("RLE literal byte is missing"))},
tr(){return A.d(A.bc("Raw literals are truncated"))},
rv(){return A.d(A.bc("Coded literals are truncated"))},
u1(){return A.d(A.bc("Treeless literals without an earlier tree"))},
tc(){return A.d(A.bc("Literal streams are missing"))},
rI(){return A.d(A.bc("Four streams need at least ten bytes"))},
rJ(){return A.d(A.bc("Four streams need at least six literals"))},
t9(){return A.d(A.bc("Jump table declares an empty stream"))},
ta(){return A.d(A.bc("Jump table overruns the streams"))},
j5:function j5(a,b,c){this.a=a
this.b=b
this.c=c},
j3:function j3(a,b,c,d,e){var _=this
_.a=a
_.c=_.b=0
_.d=b
_.e=c
_.f=d
_.r=e
_.w=!1},
nv(a,b){var s=b<256?0:6,r=b>=1024?1:0,q=b>=16384?1:0
return a+s+3+r+q},
bM(a,b,c,d,e,f){var s,r,q=e>31?1:0,p=e>4095?1:0,o=1+q+p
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
B.d.F(a,q,q+e,c,d)}return o+e},
nw(a,b,c,d,e,f,g){var s,r,q,p,o,n,m,l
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
j4:function j4(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.r=_.f=_.e=!1
_.w=64
_.z=_.y=_.x=!1
_.Q=6
_.as=!1},
j8(a){var s=a.a
return(s===2||s===3)&&a.b<=14},
ny(a){var s=a.a
return(s===2||s===3)&&a.b>14},
cY(a){var s=a.e
if(s<4)return 4
return s>6?6:s},
qw(a){var s,r=B.a.A(1,a.e)
if(a.a>=4)return r
s=B.a.A(1,A.cY(a))
return r<s?r:s},
j7(a,b){var s,r,q,p,o
for(s=a.length,r=a.$flags|0,q=0;q<s;++q){p=a[q]
o=p<=b?0:p-b
r&2&&A.c(a)
a[q]=o}},
nx(a,b){var s,r,q,p,o,n
for(s=a.length,r=a.$flags|0,q=b+2,p=0;p<s;++p){o=a[p]
if(o===1)continue
n=o<q?0:o-b
r&2&&A.c(a)
a[p]=n}},
qv(a,b,c,d,e){var s,r,q,p=a.length,o=0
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
j6:function j6(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2){var _=this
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
lQ(a,b,c){var s,r,q,p,o,n,m,l
for(s=a.$flags|0,r=b==null,q=0,p=0;p<c;++p){if(r)o=0
else{n=b.b
m=p*2
if(!(m<n.length))return A.a(n,m)
o=B.a.m(n[m]+65536-1,16)}l=o!==0?B.a.n(1,10-o):1
s&2&&A.c(a)
if(!(p<a.length))return A.a(a,p)
a[p]=l
q+=l}return q},
lR(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q)r+=a[q]
return r},
ja:function ja(a,b,c,d,e,f,g,h){var _=this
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
oM(a,b,c){var s,r,q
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
v6(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j=c.f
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
j[p]=k+3}}A.oM(a,j[p],n)
A.oM(b,o,n)}},
jb:function jb(a){var _=this
_.a=a
_.b=0
_.f=_.e=_.d=_.c=$},
aw(a){return new A.jg(a,null,null)},
tN(){return A.d(A.aw("Sequences section is empty"))},
ok(){return A.d(A.aw("Sequence count is truncated"))},
rH(){return A.d(A.aw("Extraneous data present in the sequences section"))},
rz(){return A.d(A.aw("Compression modes byte is missing"))},
tA(){return A.d(A.aw("Reserved bits in the compression modes"))},
tM(){return A.d(A.aw("Sequence bitstream is missing"))},
ro(){return A.d(A.aw("Block output is larger than a block"))},
tF(){return A.d(A.aw("RLE table symbol is missing"))},
tx(){return A.d(A.aw("Repeat mode with no table to repeat"))},
tk(a){return A.d(A.aw("Sequences reach outside the block: "+a.k(0)))},
tE(a){return A.d(A.aw("RLE table symbol "+a+" is too large"))},
jg:function jg(a,b,c){this.a=a
this.b=b
this.c=c},
jd:function jd(){},
oL(a){var s
if(a<64){s=$.mM()
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]}else s=A.df(a)+19
return s},
mq(a){var s
if(a<128){s=$.mN()
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]}else s=A.df(a)+36
return s},
lS(a,b,c,d,e,f,g,h){var s,r,q,p,o,n,m,l
for(s=b.length,r=0,q=0;q<=c;++q){if(!(q<s))return A.a(b,q)
if(b[q]!==0)r=q}if(a===1)p=0
else if(a===0)p=A.nA(e,f,b,r)
else{o=A.nz(d.r?d.b:d.a,b,r)
if(o<0)return h*10
p=B.a.m(o,8)}for(n=g==null,q=0;q<=r;++q){if(!(q<s))return A.a(b,q)
m=b[q]
if(m!==0){if(n)l=q
else{if(!(q<g.length))return A.a(g,q)
l=g[q]}p+=m*l}}return p>>>3},
nA(a,b,c,d){var s,r,q,p,o,n,m,l,k=8-b
for(s=a.length,r=c.length,q=0,p=0;p<=d;++p){if(!(p<s))return A.a(a,p)
o=a[p]
if(!(p<r))return A.a(c,p)
n=c[p]
m=$.mJ()
l=B.a.n(o!==-1?o:1,k)
if(!(l<m.length))return A.a(m,l)
q+=n*m[l]}return q>>>8},
qx(a,b,c){var s,r,q,p,o,n
for(s=a.length,r=0,q=0;q<=b;++q){if(!(q<s))return A.a(a,q)
p=a[q]
o=B.a.V(256*p,c)
if(p!==0&&o===0)o=1
n=$.mJ()
if(!(o>=0&&o<n.length))return A.a(n,o)
r+=p*n[o]}return r>>>8},
nz(a,b,c){var s,r,q,p,o,n,m,l,k,j,i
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
i=(k<<8>>>0)-B.a.b1((k<<16>>>0)-(j+B.a.n(1,s))<<8>>>0,s)
if(i>=r)return-1
n+=l*i}return n},
jf:function jf(a,b,c){this.a=a
this.b=b
this.c=c},
jc:function jc(a,b){var _=this
_.a=a
_.e=0
_.f=b
_.r=0},
en:function en(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.e=_.d=_.c=!1},
je:function je(a,b,c,d,e,f,g,h,i,j,k){var _=this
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
mv(a,b){var s
if(b===0)s=a
else{s=32-b
if(!(s>=0&&s<33))return A.a(B.C,s)
s=B.C[s]
if(!(b>=0&&b<33))return A.a(B.C,b)
s=((a&s-1)>>>0)*B.C[b]}return s},
C(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h,g=a.getUint32(b,!0),f=a.getUint32(b+4,!0),e=c===4?2654435761:3474701532
if(!(c<9))return A.a(B.av,c)
s=B.av[c]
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
if(d>=32)return B.a.ag(i,d-32)
h=32-d
if(!(h<33))return A.a(B.C,h)
return i*B.C[h]+B.a.ag((l&65535)+(k&65535)*65536,d)},
v7(a,b){var s=a&65535,r=b&65535
return s*r+((a>>>16)*r+s*(b>>>16)&65535)*65536>>>0},
mu(a,b,c,d,e){var s,r,q,p=0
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
fN:function fN(a,b){var _=this
_.a=a
_.b=b
_.z=_.y=_.x=_.w=_.r=_.f=_.e=_.d=_.c=0},
jh:function jh(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.y=_.x=_.w=_.r=_.f=_.e=_.d=0
_.z=!1},
qn(a){return a.length<B.a.m(J.ps(B.d.gP(a)),1)?new Uint8Array(A.V(a)):a},
qm(a,b,c){var s=B.a.p(b+2,3)*c
if(s>268435456)s=268435456
return a<s?a:s},
iJ(a,b){var s,r,q,p,o=a.length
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
iI:function iI(a,b){this.a=a
this.b=b},
iL:function iL(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
iK:function iK(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
iM:function iM(a,b){this.a=a
this.b=b},
ot(a,b,c){var s,r,q,p="The decoded data is larger than the "
if(b==null)return c.$1(a)
s=new A.dJ(a,b,a.a)
r=null
try{r=c.$1(s)}catch(q){if(s.e)throw A.b(A.hW(p+A.H(b)+" bytes allowed"))
throw q}if(s.e)throw A.b(A.hW(p+A.H(b)+" bytes allowed"))
return r},
dJ:function dJ(a,b,c){var _=this
_.b=a
_.c=b
_.d=0
_.e=!1
_.a=c},
r3(a,b){return new A.bO(a,b)},
oe(a,b){var s=a&65535,r=b&65535
return s*r+((a>>>16)*r+s*(b>>>16)<<16>>>0)>>>0},
lN(){var s=new A.iw(0,0,new A.bO(0,0),new A.bO(0,0),new A.bO(0,0),new A.bO(0,0),new A.bO(0,0),new Uint8Array(32))
s.ae()
return s},
qi(a,b,c){var s=$.hq()
s.a=b
s.b=c
s.a_(3266489917,668265295)
a.M(0,s.a,s.b)
a.aD(31)
a.a_(2654435761,2246822535)},
bO:function bO(a,b){this.a=a
this.b=b},
iw:function iw(a,b,c,d,e,f,g,h){var _=this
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
hV(a){return new A.bT(a,null,null)},
ls(a){return new A.dn(a,null,null)},
hW(a){return new A.eO(a,null,null)},
bT:function bT(a,b,c){this.a=a
this.b=b
this.c=c},
dn:function dn(a,b,c){this.a=a
this.b=b
this.c=c},
eO:function eO(a,b,c){this.a=a
this.b=b
this.c=c},
ds:function ds(a,b){this.a=a
this.b=b},
ow(a,b,c,d){var s,r,q,p=c,o=new A.jw($.m5)
$.m5=o
try{if(d.$0())return!0
if(p){r=A.hV("Invalid "+a+" data")
throw A.b(r)}return!1}catch(q){s=A.ab(q)
if(!A.oz(s))throw q
r=s instanceof A.eO
if(r)throw q
if(s instanceof A.dn){if(b&&c)throw q
if(c){r=A.hV(s.a)
throw A.b(r)}return!1}if(s instanceof A.bT){if(p)throw q
return!1}if(p){r=A.hV("Invalid "+a+" data: "+A.H(s))
throw A.b(r)}return!1}finally{$.m5=o.a}},
oz(a){return a instanceof A.bT||a instanceof A.dn||a instanceof A.h||t.G.b(a)||t.c.b(a)},
jw:function jw(a){this.a=a},
dC(a,b,c,d){var s,r,q,p,o=new A.fa(b)
if(d==null)d=0
A.aE(d,"offset")
if(d<0)d=0
else{s=a.length
if(d>s)d=s}r=a.length-d
if(c==null)c=r
if(c<0||c>r)c=r
q=t.p.b(a)?a:new Uint8Array(A.V(a))
p=J.cc(B.d.gP(q),q.byteOffset+d,c)
o.b=p
o.d=p.length
return o},
fa:function fa(a){var _=this
_.b=null
_.c=0
_.d=$
_.a=a},
fb:function fb(){},
dU(a,b){var s=b==null?32768:b
return new A.b9(new Uint8Array(s),a)},
b9:function b9(a,b){this.b=0
this.c=a
this.a=b},
bZ:function bZ(){},
ar(b1,b2,b3,b4,b5,b6,b7,b8){var s=0,r=A.w(t.cH),q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
var $async$ar=A.x(function(b9,c0){if(b9===1)return A.t(c0,r)
for(;;)switch(s){case 0:a4=new A.kY(b5,b7)
a4.$2(0,"inspectingApk")
if(b6.a===0)throw A.b(B.aN)
s=3
return A.j(A.dm(b1),$async$ar)
case 3:p=c0
o=p.d
if(!o.ac("AndroidManifest.xml")||!o.ac("assets/dynamic.rsb.smf"))throw A.b(B.aJ)
a5=A
s=4
return A.j(p.ad("AndroidManifest.xml",4194304),$async$ar)
case 4:n=a5.lr(c0)
if(!B.e.aa(n.gaU(),"com.popcap.pvz2cthd")||n.gcl()<24||n.gce()===!1)throw A.b(A.ax("unsupportedApk","Unsupported manifest: package="+n.gaU()+", minSdk="+n.gcl()+", extractNativeLibs="+A.H(n.gce()),null))
a5=n.gbq()!=="com.talkweb.securitypay.HookApplication"
if(a5){s=5
break}else c0=a5
s=6
break
case 5:s=7
return A.j(A.ew(p,b1,b8.d),$async$ar)
case 7:c0=!c0
case 6:if(c0)throw A.b(B.aE)
s=8
return A.j(A.ez(p,n.gbq(),b5),$async$ar)
case 8:m=c0
s=9
return A.j(A.kt(p,b5),$async$ar)
case 9:l=c0
k=t.N
j=t.p
i=A.al(k,j)
if(o.ac("lib/armeabi-v7a/libSrc.so"))i.i(0,"lib/armeabi-v7a/libSignatureHook.so",b8.b)
if(o.ac("lib/arm64-v8a/libSrc.so"))i.i(0,"lib/arm64-v8a/libSignatureHook.so",b8.c)
if(i.a===0)throw A.b(B.aK)
s=10
return A.j(A.hl(p,b5),$async$ar)
case 10:h=c0
A.an(b5)
a4.$2(0.06,"unpackingRsb")
s=11
return A.j(A.kA(p,b6,new A.kV(a4)),$async$ar)
case 11:g=c0
o=A.al(k,j)
o.i(0,"AndroidManifest.xml",n.jK(m))
o.i(0,"assets/dynamic.rsb.smf",g)
o.i(0,"assets/dynamic.rsb.tag.smf",new Uint8Array(A.V(B.F.I(A.bq(B.b4.I(g).a).toUpperCase()))))
o.i(0,l,b8.a)
o.b4(0,i)
o.b4(0,h)
i=A.al(k,k)
for(j=o.$ti.h("a7<1,2>"),f=new A.a7(o,j).gE(0),e=t.L;f.u();){d=f.d
c=d.a
b=e.a(d.b)
a=new A.ch()
a0=B.r.b7(a).a
if(a0.w)A.d(A.M("Hash.add() called after close()."))
a0.r=a0.r+b.length
a0.bB(b)
a0.a1()
i.i(0,c,A.bq(a.a.a))}k=A.al(k,t.S)
for(f=p.c,c=f.length,a1=0;a1<c;++a1){d=f[a1]
k.i(0,d.a,d.c)}s=12
return A.j(b1.Z(0),$async$ar)
case 12:f=c0
c=A.i([],t.u)
for(j=new A.a7(o,j).gE(0);j.u();){d=j.d
b=k.q(0,d.a)
if(b==null)b=0
c.push(new A.a3(b,d.b.length))}s=13
return A.j(b3.$1(A.ut(f,c)),$async$ar)
case 13:A.an(b5)
a4.$2(0.46,"writingApk")
s=14
return A.j(p.aC(b2,o,b5,new A.kW(a4)),$async$ar)
case 14:a4.$2(0.75,"signing")
s=15
return A.j(A.bt(b2,b4,b5,new A.kX(a4)),$async$ar)
case 15:s=16
return A.j(b2.R(),$async$ar)
case 16:a4.$2(0.97,"verifyingApk")
s=17
return A.j(A.dm(b2),$async$ar)
case 17:a2=c0
o=new A.a7(i,i.$ti.h("a7<1,2>")).gE(0)
case 18:if(!o.u()){s=19
break}k=o.d
k.toString
j=b5.$0()
if(j==null?!1:j)A.d(B.k)
a5=e
s=20
return A.j(a2.ad(k.a,268435456),$async$ar)
case 20:j=a5.a(c0)
a=new A.ch()
i=B.r.b7(a).a
if(i.w)A.d(A.M("Hash.add() called after close()."))
i.r=i.r+j.length
i.bB(j)
i.a1()
if(A.bq(a.a.a)!==k.b)throw A.b(B.a0)
s=18
break
case 19:a5=A
s=21
return A.j(a2.jz("AndroidManifest.xml"),$async$ar)
case 21:a3=a5.lr(c0)
if(a3.gbq()!=="com.talkweb.securitypay.HookApplication"||a3.gaU()!==n.gaU())throw A.b(B.a0)
a4.$2(1,"verifyingApk")
o=n.gaU()
k=n.bo("manifest","versionName")
k=k==null?null:J.bQ(k)
if(k==null)k=""
j=n.gdO()
i=A.bq(B.r.I(b4.c).a)
f=A.q(b6).h("aS<1>")
f=A.b7(new A.aS(b6,f),f.h("l.E"))
f.$flags=1
a5=A
a6=o
a7=k
a8=j
a9=i
b0=f
s=22
return A.j(b2.Z(0),$async$ar)
case 22:q=new a5.eH(a6,a7,a8,a9,b0,c0)
s=1
break
case 1:return A.u(q,r)}})
return A.v($async$ar,r)},
ez(a,b,c){var s=0,r=A.w(t.N),q,p,o,n,m,l,k,j,i,h,g,f
var $async$ez=A.x(function(d,e){if(d===1)return A.t(e,r)
for(;;)switch(s){case 0:if(b==="com.talkweb.securitypay.TwApplication"||b==="com.talkweb.securitypay.HookApplication"){q=b
s=1
break}p=a.c
o=A.O(p)
n=o.h("am<1>")
p=A.b7(new A.am(p,o.h("y(1)").a(new A.kQ()),n),n.h("l.E"))
p.$flags=1
m=p
p=t.N
l=new A.kR(A.al(p,t.W),m,c,a)
k=A.b1(p)
j=b
case 3:if(!(j!=="com.talkweb.securitypay.TwApplication")){s=5
break}if(j.length===0||k.a>=16||!k.l(0,j))throw A.b(B.aI)
s=6
return A.j(l.$1(j),$async$ez)
case 6:i=e
if(!i.c||i.b==null){p=i.e
if(p==null)p="unknown superclass"
throw A.b(A.ax("unsupportedApk","Unsupported Application initializer: "+j+" ("+p+")",null))}p=i.b
p.toString
case 4:j=p
s=3
break
case 5:s=7
return A.j(l.$1("com.talkweb.securitypay.TwApplication"),$async$ez)
case 7:p=m.length,h=0
case 8:if(!(h<m.length)){s=10
break}g=m[h]
o=c.$0()
if(o==null?!1:o)A.d(B.k)
f=A
s=11
return A.j(a.ad(g.a,33554432),$async$ez)
case 11:if(f.uC(e,k))throw A.b(B.aL)
case 9:m.length===p||(0,A.a1)(m),++h
s=8
break
case 10:q=b
s=1
break
case 1:return A.u(q,r)}})
return A.v($async$ez,r)},
hl(a,b){return A.tm(a,t.d.a(b))},
tm(a5,a6){var s=0,r=A.w(t.aH),q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4
var $async$hl=A.x(function(a7,a8){if(a7===1)return A.t(a8,r)
for(;;)switch(s){case 0:a3=A.al(t.N,t.p)
a4=A.aK("^lib/([^/]+)/libSrc\\.so$",!0)
p=a5.c,o=p.length,n=null,m=0
case 3:if(!(m<o)){s=5
break}l=p[m].a
k=a4.ci(l)
if(k==null){s=4
break}j=a6.$0()
if(j==null?!1:j)A.d(B.k)
s=6
return A.j(a5.ad(l,268435456),$async$hl)
case 6:j=a8
i=k.b
if(1>=i.length){q=A.a(i,1)
s=1
break}i=i[1]
i.toString
h=A.uR(j,i)
if(n!=null&&n!==h.b)throw A.b(B.aH)
n=h.b
a3.i(0,l,h.a)
case 4:++m
s=3
break
case 5:if(n==null)throw A.b(B.aG)
l=t.L,g=0,m=0
case 7:if(!(m<o)){s=9
break}j=A.aK("^classes(\\d*)\\.dex$",!0)
i=p[m].a
if(!j.b.test(i)){s=8
break}j=a6.$0()
if(j==null?!1:j)A.d(B.k)
s=10
return A.j(a5.ad(i,33554432),$async$hl)
case 10:f=a8
e=A.m9(f).a
j=e.b
if(j===0){s=8
break}g+=j
if(!e.c||g!==1)throw A.b(A.ax("unsupportedApk","Unsupported APK library loader: "+i,null))
d=A.m9(f)
c=d.b
j=d.a
if(!j.c||c==null)A.d(A.ax("unsupportedApk","Unsupported APK library-loader DEX ("+j.a+"; "+j.b+" target definitions)",null))
b=new Uint8Array(A.V(f))
if(!j.d){j=c.c
B.d.H(b,j+16,j+20,B.dk)
a=l.a(A.D(b,32,null))
a0=new A.ch()
a1=B.a8.b7(a0).a
if(a1.w)A.d(A.M("Hash.add() called after close()."))
a1.r=a1.r+a.length
a1.bB(a)
a1.a1()
B.d.H(b,12,32,a0.a.a)
a=A.k(b,0,null)
a1=A.o_(b,12)
a.$flags&2&&A.c(a,11)
a.setUint32(8,a1,!0)
a2=A.m9(b)
a=a2.a
a1=!0
if(a.c)if(a.d){a=a2.b
j=(a==null?null:a.c)!==j}else j=a1
else j=a1
if(j)A.d(B.aD)}a3.i(0,i,b)
case 8:++m
s=7
break
case 9:if(g!==1)throw A.b(B.aF)
A.an(a6)
q=a3
s=1
break
case 1:return A.u(q,r)}})
return A.v($async$hl,r)},
kA(a,b,c){var s=0,r=A.w(t.p),q,p,o,n,m,l
var $async$kA=A.x(function(d,e){if(d===1)return A.t(e,r)
for(;;)switch(s){case 0:s=3
return A.j(a.ad("assets/dynamic.rsb.smf",268435456),$async$kA)
case 3:o=e
n=A.uH(o).e
m=A.O(n)
l=new A.aD(n,m.h("m(1)").a(new A.kB()),m.h("aD<1,m>")).jF(0)
for(n=new A.bB(b,b.r,b.e,A.q(b).h("bB<1>"));n.u();){m=n.d
p=B.b.gbx(A.bu(m,"\\","/").split("/")).toUpperCase()
if(!l.G(0,p))throw A.b(A.ax("missingLevelSlot",p,null))}q=A.uQ(o,b,new A.kC(c))
s=1
break
case 1:return A.u(q,r)}})
return A.v($async$kA,r)},
o9(a,b){var s,r,q,p,o,n,m=b.length
if(m===0)return!1
for(s=a.length,r=0;r<s;){if(0>=m)return A.a(b,0)
q=B.d.fl(a,b[0],r)
if(q<0||q+m>s)return!1
o=1
for(;;){if(!(o<m)){p=!0
break}n=q+o
if(!(n>=0&&n<s))return A.a(a,n)
if(a[n]!==b[o]){p=!1
break}++o}if(p)return!0
r=q+1}return!1},
ew(a,b,c){var s=0,r=A.w(t.y),q,p,o,n,m,l,k,j
var $async$ew=A.x(function(d,e){if(d===1)return A.t(e,r)
for(;;)switch(s){case 0:if(c.length===0){q=!1
s=1
break}p=a.c,o=p.length,n=0
case 3:if(!(n<o)){s=5
break}m=p[n].a
s=B.e.aa(m.toUpperCase(),"META-INF/")&&B.e.b5(m.toUpperCase(),".RSA")?6:7
break
case 6:j=A
s=8
return A.j(a.ad(m,4194304),$async$ew)
case 8:if(j.o9(e,c)){q=!0
s=1
break}case 7:case 4:++n
s=3
break
case 5:s=9
return A.j(A.ca(b),$async$ew)
case 9:l=e
p=l.a
o=l.f
k=p-o
if(k<=0||k>4194304){q=!1
s=1
break}j=A
s=10
return A.j(A.aI(b,o,k),$async$ew)
case 10:q=j.o9(e,c)
s=1
break
case 1:return A.u(q,r)}})
return A.v($async$ew,r)},
kt(a0,a1){var s=0,r=A.w(t.N),q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a
var $async$kt=A.x(function(a2,a3){if(a2===1)return A.t(a3,r)
for(;;)A:switch(s){case 0:b=A.aK("^classes(\\d*)\\.dex$",!0)
a=A.i([],t.Y)
for(p=a0.c,o=p.length,n=0,m=0;m<o;++m){l=p[m]
k=l.a
j=b.ci(k)
if(j==null)continue
i=j.b
if(1>=i.length){q=A.a(i,1)
s=1
break A}h=i[1]
g=h.length===0?1:A.lJ(h,null)
i=!0
if(g!=null)if(!(g<1))k=k!==(g===1?"classes.dex":"classes"+A.H(g)+".dex")
else k=i
else k=i
if(k)throw A.b(B.Q)
B.b.l(a,l)
if(g>n)n=g}p=a.length
if(p===0||n!==p)throw A.b(B.Q)
f=null,m=0
case 3:if(!(m<a.length)){s=5
break}l=a[m]
o=a1.$0()
if(o==null?!1:o)A.d(B.k)
e=l.a
s=6
return A.j(a0.ad(e,33554432),$async$kt)
case 6:d=a3
c=A.rC(d)
if(c>0){if(f!=null||c!==1||A.k(d,0,null).getUint32(96,!0)!==1)throw A.b(B.Q)
f=e}case 4:a.length===p||(0,A.a1)(a),++m
s=3
break
case 5:q=f==null?"classes"+(n+1)+".dex":f
s=1
break
case 1:return A.u(q,r)}})
return A.v($async$kt,r)},
rC(a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=a2.length
if(a1<112||B.a3.fi(B.d.aP(a2,0,4),!0)!=="dex\n")throw A.b(B.y)
s=new A.kq(A.k(a2,0,null))
r=s.$1(56)
q=s.$1(60)
p=s.$1(64)
o=s.$1(68)
n=s.$1(96)
m=s.$1(100)
if(q+r*4>a1||o+p*4>a1||m+n*32>a1)throw A.b(B.y)
l=B.F.I("Lcom/talkweb/securitypay/HookApplication;")
k=t.S
j=A.b1(k)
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
break}++b}if(c)j.l(0,h)}a=A.b1(k)
for(h=0;h<p;++h)if(j.G(0,s.$1(o+h*4)))a.l(0,h)
for(a0=0,h=0;h<n;++h)if(a.G(0,s.$1(m+h*32)))++a0
return a0},
hB:function hB(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
eH:function eH(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
kY:function kY(a,b){this.a=a
this.b=b},
kV:function kV(a){this.a=a},
kW:function kW(a){this.a=a},
kX:function kX(a){this.a=a},
kQ:function kQ(){},
kR:function kR(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
kB:function kB(){},
kC:function kC(a){this.a=a},
kq:function kq(a){this.a=a},
uG(a,b){var s,r,q,p,o,n,m,l,k,j,i
try{s=A.m_(a)
s.dM()
r="L"+A.bu(b,".","/")+";"
q=null
p=0
for(;;){m=p
l=s
k=!1
k=l.a.length
k=96<=k&&4<=k-96
if(!k)A.d(B.c)
l=l.b.getUint32(96,!0)
if(typeof m!=="number")return m.aG()
if(!(m<l))break
m=s
l=!1
l=m.a.length
l=100<=l&&4<=l-100
if(!l)A.d(B.c)
m=m.b.getUint32(100,!0)
l=p
if(typeof l!=="number")return l.U()
o=m+l*32
m=s
l=s
k=A.z(o)
j=!1
if(k>=0){j=l.a.length
j=k<=j&&4<=j-k}if(!j)A.d(B.c)
l=l.b.getUint32(k,!0)
k=!1
k=m.a.length
k=64<=k&&4<=k-64
if(!k)A.d(B.c)
k=m.b
if(l>=k.getUint32(64,!0))A.d(B.l)
j=!1
j=m.a.length
j=68<=j&&4<=j-68
if(!j)A.d(B.c)
l=k.getUint32(68,!0)+l*4
j=!1
j=m.a.length
j=l<=j&&4<=j-l
if(!j)A.d(B.c)
if(m.W(k.getUint32(l,!0))===r)q=o
m=p
if(typeof m!=="number")return m.v()
p=m+1}if(q==null)return null
m=A.rQ(s,q,b,r)
return m}catch(i){m=A.ab(i)
if(m instanceof A.h){n=m
throw A.b(A.ax("invalidApk","Invalid DEX: "+n.a,null))}else throw i}},
rQ(b8,b9,c0,c1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4="Landroidx/multidex/MultiDex;->install(Landroid/content/Context;)V",b5={},b6=b8.t(b9+8),b7=b6===4294967295?null:b8.b3(b6)
if(b7!=null&&B.e.aa(b7,"L")&&B.e.b5(b7,";")){s=B.e.a6(b7,1,b7.length-1)
r=A.bu(s,"/",".")}else r=null
b5.a=!1
q=new A.ku(b5,c0,r)
s=t.S
if(!A.cm([1,17],s).G(0,b8.t(b9+4)))return q.$1("Application wrapper must be a concrete public class")
if(r==null||b7===c1)return q.$1("Application wrapper has no usable direct superclass")
p=b8.t(b9+12)
if(p!==0){b8.aZ(p,4)
o=b8.t(p)
if(B.a.B(p,4)!==0||o>B.a.p(b8.a.length-p-4,2))throw A.b(B.af)
for(n=b8.b,m=p+4,l=b8.a.length,k=64<=l,j=4<=l-64,i=68<=l,h=4<=l-68,g=0;g<o;++g){f=m+g*2
if(!(f<=l&&2<=l-f))A.d(B.c)
f=n.getUint16(f,!0)
if(!(k&&j))A.d(B.c)
if(f>=n.getUint32(64,!0))A.d(B.l)
if(!(i&&h))A.d(B.c)
f=n.getUint32(68,!0)+f*4
if(!(f<=l&&4<=l-f))A.d(B.c)
b8.W(n.getUint32(f,!0))}if(o!==0)return q.$1("Application wrapper declares interfaces")}if(b8.t(b9+28)!==0)return q.$1("Application wrapper declares static values")
e=b8.t(b9+24)
if(e===0)return q.$1("Application wrapper has no public constructor")
n=t.t
d=A.i([],n)
for(g=0;g<4;++g){c=b8.a5(e)
B.b.l(d,c.a)
e=c.b}m=d.length
if(0>=m)return A.a(d,0)
if(d[0]===0){if(1>=m)return A.a(d,1)
m=d[1]!==0}else m=!0
if(m)return q.$1("Application wrapper declares fields")
b=A.b1(t.N)
for(m=b8.f,l=m.length,k=c1.length+2,j=c1+"->",i=b8.b,h=b8.a.length,f=A.H(b7)+"->",a=0,a0=0;a0<m.length;m.length===l||(0,A.a1)(m),++a0){a1=m[a0]
a2=b8.aB(a1.a)
if(!B.e.aa(a2,j))continue
a3=B.e.bA(a2,k)
if(!b.l(0,a3))return q.$1("Application wrapper has duplicate method signatures")
a4=a3==="<init>()V"
a5=a3==="attachBaseContext(Landroid/content/Context;)V"
a6=B.es.q(0,a3)
a7=!0
if(!(!a4&&!a5&&a6==null))if(a1.d===a4)if(a4)a7=a1.b!==65537
else{a7=a1.b
a7=a5?!A.cm([1,4],s).G(0,a7):a7!==1}if(a7)return q.$1("Application wrapper declares an unsupported method")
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
b1=A.kv(b8,a1)
a7=!0
if(b1!=null){b0=b1.length
if(b0!==2)b0=!(a5&&b0===3)
else b0=!1
if(!b0)if(B.b.gbx(b1).c.length===1)if(B.b.gaO(B.b.gbx(b1).c)===14){a7=B.b.gba(b1)
b0=a4?112:111
b2=A.i(new Array(a8),n)
for(g=0;g<a8;++g)b2[g]=g
a7=!A.m6(b8,a7,b0,f+a3,b2)}}if(a7)return q.$1("Application wrapper does more than forward to its superclass")
a7=b1.length
if(a7===3){if(1>=a7)return A.a(b1,1)
b3=b1[1]
if(!A.m6(b8,b3,113,b4,B.da)&&!A.m6(b8,b3,113,b4,B.dc))return q.$1("Application wrapper has an unsupported MultiDex call")
b5.a=!0}}if(a!==1)return q.$1("Application wrapper must have one public no-argument constructor")
return q.$0()},
m6(a,b,c,d,e){var s,r,q,p,o,n,m=b.c,l=!0
if(!b.d){s=m.length
if(s===3){if(1>=s)return A.a(m,1)
l=a.aB(m[1])!==d}}if(l)return!1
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
l=m[2]!==B.b.gba(e)}else l=p}else l=p
if(l)return!1
o=e.length
n=J.cN(o,t.y)
for(q=0;q<o;++q){if(!(q<e.length))return A.a(e,q)
n[q]=e[q]===B.b.gba(e)+q}return B.b.cd(n,new A.kh())},
uC(c3,c4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2
try{s=A.m_(c3)
s.dM()
r=A.b1(t.N)
for(b2=A.qT(c4,c4.r,A.q(c4).c),b3=b2.$ti.c;b2.u();){b4=b2.d
q=b4==null?b3.a(b4):b4
J.pn(r,"L"+A.bu(q,".","/")+";")}p=r
if(p.a===0)return!1
o=new A.l3(p)
n=0
for(;;){r=n
b2=s
b3=!1
b3=b2.a.length
b3=96<=b3&&4<=b3-96
if(!b3)A.d(B.c)
b2=b2.b.getUint32(96,!0)
if(typeof r!=="number")return r.aG()
if(!(r<b2))break
A:{r=s
b2=!1
b2=r.a.length
b2=100<=b2&&4<=b2-100
if(!b2)A.d(B.c)
r=r.b.getUint32(100,!0)
b2=n
if(typeof b2!=="number")return b2.U()
m=r+b2*32
r=s
b2=s
b3=A.z(m)
b4=!1
if(b3>=0){b4=b2.a.length
b4=b3<=b4&&4<=b4-b3}if(!b4)A.d(B.c)
b2=b2.b.getUint32(b3,!0)
b3=!1
b3=r.a.length
b3=64<=b3&&4<=b3-64
if(!b3)A.d(B.c)
b3=r.b
if(b2>=b3.getUint32(64,!0))A.d(B.l)
b4=!1
b4=r.a.length
b4=68<=b4&&4<=b4-68
if(!b4)A.d(B.c)
b2=b3.getUint32(68,!0)+b2*4
b4=!1
b4=r.a.length
b4=b2<=b4&&4<=b4-b2
if(!b4)A.d(B.c)
if(J.lp(p,r.W(b3.getUint32(b2,!0))))break A
r=s
b2=m
if(typeof b2!=="number")return b2.v()
b2+=8
b3=!1
if(b2>=0){b3=r.a.length
b3=b2<=b3&&4<=b3-b2}if(!b3)A.d(B.c)
l=r.b.getUint32(b2,!0)
if(!J.S(l,4294967295)){r=s
b2=A.z(l)
b3=!1
b3=r.a.length
b3=64<=b3&&4<=b3-64
if(!b3)A.d(B.c)
b3=r.b
if(b2>=b3.getUint32(64,!0))A.d(B.l)
b4=!1
b4=r.a.length
b4=68<=b4&&4<=b4-68
if(!b4)A.d(B.c)
b2=b3.getUint32(68,!0)+b2*4
b4=!1
if(b2>=0){b4=r.a.length
b4=b2<=b4&&4<=b4-b2}if(!b4)A.d(B.c)
r=o.$1(r.W(b3.getUint32(b2,!0)))}else r=!1
if(r)return!0
r=s
b2=m
if(typeof b2!=="number")return b2.v()
b2+=12
b3=!1
if(b2>=0){b3=r.a.length
b3=b2<=b3&&4<=b3-b2}if(!b3)A.d(B.c)
k=r.b.getUint32(b2,!0)
if(!J.S(k,0)){r=s
b2=A.z(k)
b3=r.c
b3===$&&A.e()
if(b2<b3)A.d(B.v)
b3=!1
if(b2>=0){r=r.a.length
r=b2<=r&&4<=r-b2}else r=b3
if(!r)A.d(B.c)
r=s
b2=A.z(k)
b3=!1
if(b2>=0){b3=r.a.length
b3=b2<=b3&&4<=b3-b2}if(!b3)A.d(B.c)
j=r.b.getUint32(b2,!0)
r=k
if(typeof r!=="number")return r.B()
if(B.w.B(r,4)===0){r=j
b2=s.a
b3=k
if(typeof b3!=="number")return A.aZ(b3)
b3=B.w.p(b2.length-b3-4,2)
if(typeof r!=="number")return r.bf()
b3=r>b3
r=b3}else r=!0
if(r)throw A.b(B.af)
i=0
for(;;){r=i
b2=j
if(typeof r!=="number")return r.aG()
if(typeof b2!=="number")return A.aZ(b2)
if(!(r<b2))break
r=s
b2=s
b3=k
if(typeof b3!=="number")return b3.v()
b4=i
if(typeof b4!=="number")return b4.U()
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
if(b2>=b3.getUint32(64,!0))A.d(B.l)
b4=!1
b4=r.a.length
b4=68<=b4&&4<=b4-68
if(!b4)A.d(B.c)
b2=b3.getUint32(68,!0)+b2*4
b4=!1
b4=r.a.length
b4=b2<=b4&&4<=b4-b2
if(!b4)A.d(B.c)
if(o.$1(r.W(b3.getUint32(b2,!0))))return!0
r=i
if(typeof r!=="number")return r.v()
i=r+1}}}r=n
if(typeof r!=="number")return r.v()
n=r+1}h=0
for(;;){r=h
b2=s
b3=!1
b3=b2.a.length
b3=88<=b3&&4<=b3-88
if(!b3)A.d(B.c)
b2=b2.b.getUint32(88,!0)
if(typeof r!=="number")return r.aG()
if(!(r<b2))break
r=s
b2=!1
b2=r.a.length
b2=92<=b2&&4<=b2-92
if(!b2)A.d(B.c)
r=r.b.getUint32(92,!0)
b2=h
if(typeof b2!=="number")return b2.U()
g=r+b2*8
r=s
b2=s
b3=A.z(g)
b4=!1
if(b3>=0){b4=b2.a.length
b4=b3<=b4&&2<=b4-b3}if(!b4)A.d(B.c)
b2=b2.b.getUint16(b3,!0)
b3=!1
b3=r.a.length
b3=64<=b3&&4<=b3-64
if(!b3)A.d(B.c)
b3=r.b
if(b2>=b3.getUint32(64,!0))A.d(B.l)
b4=!1
b4=r.a.length
b4=68<=b4&&4<=b4-68
if(!b4)A.d(B.c)
b2=b3.getUint32(68,!0)+b2*4
b4=!1
b4=r.a.length
b4=b2<=b4&&4<=b4-b2
if(!b4)A.d(B.c)
if(!J.lp(p,r.W(b3.getUint32(b2,!0)))&&o.$1(s.aB(h)))return!0
r=h
if(typeof r!=="number")return r.v()
h=r+1}f=0
for(;;){r=f
b2=s
b3=!1
b3=b2.a.length
b3=80<=b3&&4<=b3-80
if(!b3)A.d(B.c)
b2=b2.b.getUint32(80,!0)
if(typeof r!=="number")return r.aG()
if(!(r<b2))break
if(o.$1(s.bJ(f)))return!0
r=f
if(typeof r!=="number")return r.v()
f=r+1}e=s.t(52)
d=s.t(e)
c=0
for(;;){r=c
b2=d
if(typeof r!=="number")return r.aG()
if(typeof b2!=="number")return A.aZ(b2)
if(!(r<b2))break
B:{r=e
if(typeof r!=="number")return r.v()
b2=c
if(typeof b2!=="number")return b2.U()
b=r+4+b2*12
r=s
b2=A.z(b)
b3=!1
if(b2>=0){b3=r.a.length
b3=b2<=b3&&2<=b3-b2}if(!b3)A.d(B.c)
if(r.b.getUint16(b2,!0)!==8)break B
r=s
b2=b
if(typeof b2!=="number")return b2.v()
b2+=4
b3=!1
if(b2>=0){b3=r.a.length
b3=b2<=b3&&4<=b3-b2}if(!b3)A.d(B.c)
a=r.b.getUint32(b2,!0)
r=s
b2=b
if(typeof b2!=="number")return b2.v()
b2+=8
b3=!1
if(b2>=0){b3=r.a.length
b3=b2<=b3&&4<=b3-b2}if(!b3)A.d(B.c)
a0=r.b.getUint32(b2,!0)
r=s
b2=a
if(typeof b2!=="number")return b2.U()
b2*=8
b3=A.z(a0)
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
if(B.w.B(r,4)!==0)throw A.b(B.ac)
a1=0
for(;;){r=a1
b2=a
if(typeof r!=="number")return r.aG()
if(typeof b2!=="number")return A.aZ(b2)
if(!(r<b2))break
r=a0
b2=a1
if(typeof b2!=="number")return b2.U()
if(typeof r!=="number")return r.v()
a2=r+b2*8
b2=s
r=A.z(a2)
b3=!1
if(r>=0){b3=b2.a.length
b3=r<=b3&&2<=b3-r}if(!b3)A.d(B.c)
a3=b2.b.getUint16(r,!0)
r=a3
if(typeof r!=="number")return r.bf()
b2=!0
if(!(r>8)){r=s
b3=a2
if(typeof b3!=="number")return b3.v()
b3+=2
b4=!1
if(b3>=0){b4=r.a.length
b4=b3<=b4&&2<=b4-b3}if(!b4)A.d(B.c)
if(r.b.getUint16(b3,!0)===0){r=s
b2=a2
if(typeof b2!=="number")return b2.v()
b2+=6
b3=!1
if(b2>=0){b3=r.a.length
b3=b2<=b3&&2<=b3-b2}if(!b3)A.d(B.c)
r=r.b.getUint16(b2,!0)!==0}else r=b2}else r=b2
if(r)throw A.b(B.ae)
r=s
b2=a2
if(typeof b2!=="number")return b2.v()
b2+=4
b3=!1
if(b2>=0){b3=r.a.length
b3=b2<=b3&&2<=b3-b2}if(!b3)A.d(B.c)
a4=r.b.getUint16(b2,!0)
r=a3
if(typeof r!=="number")return r.aF()
r=r>=4?s.aB(a4):s.bJ(a4)
if(o.$1(r))return!0
r=a1
if(typeof r!=="number")return r.v()
a1=r+1}}r=c
if(typeof r!=="number")return r.v()
c=r+1}for(r=s.f,b2=r.length,b3=t.S,b5=0;b5<r.length;r.length===b2||(0,A.a1)(r),++b5){a5=r[b5]
b4=s
b6=!1
b6=b4.a.length
b6=92<=b6&&4<=b6-92
if(!b6)A.d(B.c)
a6=b4.b.getUint32(92,!0)+a5.a*8
b4=s
b6=s
b7=A.z(a6)
b8=!1
if(b7>=0){b8=b6.a.length
b8=b7<=b8&&2<=b8-b7}if(!b8)A.d(B.c)
b6=b6.b.getUint16(b7,!0)
b7=!1
b7=b4.a.length
b7=64<=b7&&4<=b7-64
if(!b7)A.d(B.c)
b7=b4.b
if(b6>=b7.getUint32(64,!0))A.d(B.l)
b8=!1
b8=b4.a.length
b8=68<=b8&&4<=b8-68
if(!b8)A.d(B.c)
b6=b7.getUint32(68,!0)+b6*4
b8=!1
b8=b4.a.length
b8=b6<=b8&&4<=b8-b6
if(!b8)A.d(B.c)
if(J.lp(p,b4.W(b7.getUint32(b6,!0)))||a5.c===0)continue
a7=A.kv(s,a5)
if(a7==null)return!0
for(b4=a7,b6=b4.length,b9=0;b9<b4.length;b4.length===b6||(0,A.a1)(b4),++b9){a8=b4[b9]
if(a8.d)continue
a9=a8.b
b0=a8.c
if(A.cm([28,31,32,34,35,36,37],b3).G(0,a9)){b7=s
b8=J.b_(b0,1)
c0=!1
c0=b7.a.length
c0=64<=c0&&4<=c0-64
if(!c0)A.d(B.c)
c0=b7.b
if(b8>=c0.getUint32(64,!0))A.d(B.l)
c1=!1
c1=b7.a.length
c1=68<=c1&&4<=c1-68
if(!c1)A.d(B.c)
b8=c0.getUint32(68,!0)+b8*4
c1=!1
c1=b7.a.length
c1=b8<=c1&&4<=c1-b8
if(!c1)A.d(B.c)
b7=o.$1(b7.W(c0.getUint32(b8,!0)))}else b7=!1
if(b7)return!0
b7=a9
if(typeof b7!=="number")return b7.aF()
if(b7>=82){b7=a9
if(typeof b7!=="number")return b7.cv()
b7=b7<=109&&o.$1(s.bJ(J.b_(b0,1)))}else b7=!1
if(b7)return!0
b7=a9
if(!(b7>=110&&b7<=114))b7=b7>=116&&b7<=120||b7===250||b7===251
else b7=!0
if(b7&&o.$1(s.aB(J.b_(b0,1))))return!0
if(J.S(a9,250)||J.S(a9,251)||J.S(a9,255)){b7=J.S(a9,255)?J.b_(b0,1):J.b_(b0,3)
b7=A.ri(s,b7,o)}else b7=!1
if(b7)return!0
if(J.S(a9,252)||J.S(a9,253))return!0}}return!1}catch(c2){r=A.ab(c2)
if(r instanceof A.h){b1=r
throw A.b(A.ax("invalidApk","Invalid DEX: "+b1.a,null))}else throw c2}},
ri(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h
if(b>=a.t(72))throw A.b(B.a9)
s=a.t(76)+b*12
if(c.$1(a.b3(a.t(s+4))))return!0
r=a.t(s+8)
if(r===0)return!1
a.aZ(r,4)
q=a.t(r)
if(B.a.B(r,4)!==0||q>B.a.p(a.a.length-r-4,2))throw A.b(B.T)
for(p=a.b,o=r+4,n=a.a.length,m=64<=n,l=4<=n-64,k=68<=n,j=4<=n-68,i=0;i<q;++i){h=o+i*2
if(!(h<=n&&2<=n-h))A.d(B.c)
h=p.getUint16(h,!0)
if(!(m&&l))A.d(B.c)
if(h>=p.getUint32(64,!0))A.d(B.l)
if(!(k&&j))A.d(B.c)
h=p.getUint32(68,!0)+h*4
if(!(h<=n&&4<=n-h))A.d(B.c)
if(c.$1(a.W(p.getUint32(h,!0))))return!0}return!1},
m9(a){var s,r,q,p,o,n,m,l,k,j,i
try{s=A.m_(a)
r=s.dM()
q=A.bq(B.r.I(a).a)
p=J.a5(r)===1?J.pt(r):null
o=p!=null&&p.c!==0&&s.t(p.c+12)>=2&&s.t(p.c+16)===987154
n=p!=null&&A.tf(s,p,o)
l=J.a5(r)
k=n&&o
if(n)B.et.q(0,q)
j=n?p:null
return new A.jV(new A.hC(q,l,n,k),j)}catch(i){l=A.ab(i)
if(l instanceof A.h){m=l
throw A.b(A.ax("invalidApk","Invalid DEX: "+m.a,null))}else throw i}},
tf(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=b.c
if(d===0||b.b!==2||!b.d||a.S(d)!==8||a.S(d+2)!==1||a.S(d+4)!==3||a.S(d+6)!==0||a.t(d+12)!==70)return!1
if(!A.ky(a,b,0,B.dX,c))return!1
if(a.jj())return!1
s=A.al(t.N,t.c2)
for(r=a.r,q=r.length,p=0;p<r.length;r.length===q||(0,A.a1)(r),++p){o=r[p]
n=a.aB(o.a)
if(n==="Lcom/popcap/pvz2cthddev/SexyAppFrameworkActivity;->LazyCreate(Landroid/os/Bundle;)V"||n==="Lcom/popcap/pvz2cthddev/SexyAppFrameworkActivity;->onCreate(Landroid/os/Bundle;)V"){if(s.ac(n))return!1
s.i(0,n,o)}}if(s.a!==2)return!1
r=t.S
m=A.al(r,r)
for(r=new A.bC(s,s.r,s.e,s.$ti.h("bC<2>"));r.u();){q=r.d
l=q.a
k=B.e.G(a.aB(l),"->LazyCreate(")
if(!A.tg(a,q,k))return!1
m.i(0,l,k?3:22)}for(r=a.f,q=r.length,j=0,p=0;p<r.length;r.length===q||(0,A.a1)(r),++p){o=r[p]
if(o.c===0)continue
i=A.kv(a,o)
if(i==null)return!1
for(l=i.length,h=o.a,g=0;g<i.length;i.length===l||(0,A.a1)(i),++g){f=i[g]
e=f.b
if(!(e>=110&&e<=114))e=e>=116&&e<=120||e===250||e===251
else e=!0
if(e){e=f.c
if(1>=e.length)return A.a(e,1)
e=a.aB(e[1])===u.k}else e=!1
if(e){if(m.q(0,h)!==f.a)return!1;++j}}}return j===2},
ky(a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=a3.c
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
if(A.cC(b)){if(c!==b)return!1}else{a=A.z(B.b.gba(g))&255
if(a===26)a0=a2.W(c)
else if(a===34){if(!(q&&p))A.d(B.c)
if(c>=s.getUint32(64,!0))A.d(B.l)
if(!(o&&n))A.d(B.c)
f=s.getUint32(68,!0)+c*4
if(!(f<=r&&4<=r-f))A.d(B.c)
f=a2.W(s.getUint32(f,!0))
a0=f}else{f=a===99?a2.bJ(c):a2.aB(c)
a0=f}if(a0!==b)return!1}}i+=g.length}return!0},
tg(a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=u.x,b="Ljava/lang/System;->load(Ljava/lang/String;)V",a="Ljava/lang/System;->loadLibrary(Ljava/lang/String;)V",a0=a5.c,a1=a6?3:22,a2=a6?41:60,a3=!0
if(a0!==0)if(a5.b===1)if(!a5.d){s=a4.S(a0)
if(s===(a6?15:18))if(a4.S(a0+2)===2){s=a0+4
if(a4.S(s)>=2)if(a4.S(s)<=a4.S(a0))if(a4.t(a0+12)>a2){r=a6?13:16
q=a6?1:3
p=a6?4208:374
a3=t.f
s=q<<8
o=q<<4>>>0
a3=!A.ky(a4,a5,a1,A.i([A.i([p,u.k,r],a3),A.i([10],a3),A.i([57,29],a3),A.i([34,"Ljava/lang/StringBuilder;"],a3),A.i([4208,"Ljava/lang/StringBuilder;-><init>()V",0],a3),A.i([p,u.l,r],a3),A.i([(s|12)>>>0],a3),A.i([8302,c,o],a3),A.i([12],a3),A.i([(s|26)>>>0,"/libSrc.so"],a3),A.i([8302,c,o],a3),A.i([12],a3),A.i([4206,u.A,0],a3),A.i([12],a3),A.i([4209,b,0],a3),A.i([1576],a3),A.i([26,"Src"],a3),A.i([4209,a,0],a3)],t.Q),!1)}}}if(a3)return!1
if(a6&&!A.ky(a4,a5,0,B.en,!1))return!1
if(!a6&&!A.ky(a4,a5,0,B.dA,!1))return!1
n=A.kv(a4,a5)
if(n==null)return!1
a3=A.b1(t.S)
for(s=n.length,m=0;m<n.length;n.length===s||(0,A.a1)(n),++m){l=n[m]
if(!l.d)a3.l(0,l.a)}if(!a3.G(0,a1)||!a3.G(0,a2))return!1
for(s=n.length,o=a1+29,k=a1+35,m=0;m<n.length;n.length===s||(0,A.a1)(n),++m){l=n[m]
j=l.b
if(!(j>=110&&j<=114))j=j>=116&&j<=120||j===250||j===251
else j=!0
if(j){j=l.c
if(1>=j.length)return A.a(j,1)
i=a4.aB(j[1])
if(!(i===b&&l.a!==o))j=i===a&&l.a!==k
else j=!0
if(j)return!1}h=A.rq(n,l)
if(h==null)return!1
for(j=h.length,g=l.a>=a2,f=0;f<h.length;h.length===j||(0,A.a1)(h),++f){e=h[f]
if(a3.G(0,e))d=g&&e<a2
else d=!0
if(d)return!1}}return a4.fQ(a5,a3,0,a2)},
kv(a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,c=a1.c,b=a0.t(c+12),a=A.i([],t.b8)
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
else if(l===768){if(n+4>b||!A.cm([1,2,4,8],p).G(0,h))return d
i=m+4
if(!(i<=r&&4<=r-i))A.d(B.c)
g=4+B.a.p(h*s.getUint32(i,!0)+1,2)}else return d}else if(k===24)g=5
else{i=k!==250
if(!i||k===251)g=4
else{f=!0
if(!A.cm([3,6,9,20,23,27,36,37,38,42,43,44,252,253],p).G(0,k))if(!(k>=110&&k<=114))i=k>=116&&k<=120||!i||k===251
else i=f
else i=f
if(i)g=3
else{i=!0
if(!A.cm([2,5,8,19,21,22,25,26,28,31,32,34,35,41,254,255],p).G(0,k))if(!(k>=45&&k<=61))if(!(k>=68&&k<=109))if(!(k>=144&&k<=175))i=k>=208&&k<=226
if(i)g=2
else{i=!0
if(k>18)if(!A.cm([29,30,33,39,40],p).G(0,k))if(!(k>=123&&k<=143))i=k>=176&&k<=207
if(!i)return d
g=1}}}}if(g>b-n)return d
i=A.i([],q)
for(e=0;e<g;++e){f=m+e*2
if(!(f<=r&&2<=r-f))A.d(B.c)
i.push(s.getUint16(f,!0))}B.b.l(a,new A.cw(n,k,i,j))
n+=g}return a},
ol(a,b){var s=a+b*65536
return s>=2147483648?s-4294967296:s},
rq(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(b.d)return B.X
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
return A.i([q+A.ol(n,r[2])],t.t)}o=s===38
if(!o&&s!==43&&s!==44)return B.X
n=r.length
if(1>=n)return A.a(r,1)
m=r[1]
if(2>=n)return A.a(r,2)
n=A.O(a)
l=new A.am(a,n.h("y(1)").a(new A.km(q+A.ol(m,r[2]))),n.h("am<1>"))
if(l.gj(0)!==1)return null
k=l.gaO(0).c
n=k.length
if(0>=n)return A.a(k,0)
m=k[0]
if(o)j=768
else j=s===43?256:512
if(m!==j)return null
if(o)return B.X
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
m_(a){var s=t.S,r=t.N,q=t.gu,p=A.i([],q)
q=A.i([],q)
q=new A.jx(a,A.k(a,0,null),A.al(s,r),A.al(s,r),p,q)
q.h7(a)
return q},
o_(a,b){var s,r,q,p,o,n
for(s=a.length,r=b,q=1,p=0;r<s;){o=r+5552
o=o<s?o:s
for(;r<o;r=n){n=r+1
if(!(r>=0))return A.a(a,r)
q+=a[r]
p+=q}q=B.a.B(q,65521)
p=B.a.B(p,65521)}return p*65536+q},
bR:function bR(a,b,c){this.b=a
this.c=b
this.e=c},
ku:function ku(a,b,c){this.a=a
this.b=b
this.c=c},
kh:function kh(){},
l3:function l3(a){this.a=a},
l4:function l4(a){this.a=a},
hC:function hC(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jV:function jV(a,b){this.a=a
this.b=b},
ed:function ed(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cw:function cw(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
km:function km(a){this.a=a},
jx:function jx(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=$
_.d=c
_.e=d
_.f=e
_.r=f},
jz:function jz(a,b){this.a=a
this.b=b},
jA:function jA(){},
jy:function jy(a,b){this.a=a
this.b=b},
jB:function jB(a,b){this.a=a
this.b=b},
jC:function jC(){},
jD:function jD(){},
eI(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4,a5,a6,a7,a8){return new A.di(r,j,f,i,h,a2,d,q,n,a,a1,a5,b,m,k,l,g,a8,a7,p,e,a6,c,o,a0,a4,s,a3)},
py(a8){var s,r,q,p,o,n,m,l,k,j,i=new A.hA(a8),h=new A.hy(a8),g=new A.hz(a8),f=i.$1("stage"),e=i.$1("operation"),d=i.$1("errorType"),c=i.$1("message"),b=i.$1("location"),a=i.$1("storageSample"),a0=h.$1("bytesWritten"),a1=h.$1("requiredBytes"),a2=h.$1("previousAvailableBytes"),a3=h.$1("availableBytes"),a4=h.$1("storageQuotaBytes"),a5=h.$1("storageUsageBytes"),a6=i.$1("browser"),a7=i.$1("platform")
i=i.$1("outputMode")
s=g.$1("persistentStorage")
g=g.$1("likelyStaticQuota")
r=h.$1("writeOffset")
q=h.$1("writeChunkSize")
p=h.$1("requestedEndOffset")
o=h.$1("currentOutputFileSize")
n=h.$1("truncateLength")
m=h.$1("browserRemainingQuotaBytes")
l=h.$1("previousBrowserRemainingQuotaBytes")
k=h.$1("storageQuotaBeforeCleanupBytes")
j=h.$1("storageUsageBeforeCleanupBytes")
return A.eI(a3,a6,m,a0,o,d,g,b,c,e,i,s,a7,a2,l,p,a1,f,h.$1("storageQuotaAfterCleanupBytes"),k,a4,a,h.$1("storageUsageAfterCleanupBytes"),j,a5,n,q,r)},
lg(a){var s,r
if(a==null||B.e.fI(a).length===0)return null
s=B.e.fI(a)
r=A.aK('-----BEGIN|private[\\s_ -]*key|privateExponent|prime1|prime2|signingBackup|"(?:d|p|q|dp|dq|qi)"\\s*:',!1)
if(r.b.test(s)||B.e.aa(s,"{")||B.e.aa(s,"["))return"[redacted sensitive data]"
r=A.aK("[A-Za-z0-9+/=_-]{80,}",!0)
s=A.bu(s,r,"[redacted data]")
r=A.aK("[\\x00-\\x08\\x0b\\x0c\\x0e-\\x1f\\x7f]",!0)
s=A.bu(s,r,"")
return s.length<=1024?s:B.e.a6(s,0,1024)+"\u2026"},
di:function di(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4,a5,a6,a7,a8){var _=this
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
_.id=a8},
hA:function hA(a){this.a=a},
hy:function hy(a){this.a=a},
hz:function hz(a){this.a=a},
an(a){var s=a.$0()
if(s==null?!1:s)throw A.b(B.k)},
aI(a,b,c){var s=0,r=A.w(t.p),q,p
var $async$aI=A.x(function(d,e){if(d===1)return A.t(e,r)
for(;;)switch(s){case 0:if(b<0||c<0)throw A.b(B.bW)
s=3
return A.j(a.a9(b,c),$async$aI)
case 3:p=e
if(p.length!==c)throw A.b(B.b9)
q=p
s=1
break
case 1:return A.u(q,r)}})
return A.v($async$aI,r)},
eG:function eG(){},
hD:function hD(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.e=!1},
hE:function hE(a,b,c){this.a=a
this.b=b
this.c=c},
lr(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=A.k(a5,0,null),a4=a5.length
if(a4<8||a3.getUint16(0,!0)!==3||a3.getUint16(2,!0)!==8||a3.getUint32(4,!0)!==a4)throw A.b(B.cM)
s=A.i([],t.bS)
for(r=t.gS,q=-1,p=0,o=null,n=8;n<a4;){if(n+8>a4)throw A.b(B.bY)
m=a3.getUint16(n,!0)
l=a3.getUint16(n+2,!0)
k=a3.getUint32(n+4,!0)
if(l<8||k<l||n+k>a4)throw A.b(B.bl)
if(m===1){if(q>=0)throw A.b(B.bt)
o=A.pz(A.D(a5,n,n+k))
p=k
q=n}else if(m===258){if(o==null||k<36)throw A.b(B.cV)
j=a3.getUint32(n+20,!0)
i=o.length
if(j>=i)A.d(B.S)
if(!(j<i))return A.a(o,j)
h=o[j]
g=a3.getUint16(n+24,!0)
f=a3.getUint16(n+26,!0)
e=a3.getUint16(n+28,!0)
if(f<20||16+g+f*e>k)throw A.b(B.bq)
d=A.i([],r)
for(j=n+16+g,c=0;c<e;++c){b=j+f*c
a=a3.getUint32(b+4,!0)
if(a>=i)A.d(B.S)
if(!(a<i))return A.a(o,a)
a0=o[a]
a=b+15
if(!(a>=0&&a<a4))return A.a(a5,a)
a1=a5[a]
a2=a3.getUint32(b+16,!0)
if(a1===3){if(a2>=i)A.d(B.S)
if(!(a2<i))return A.a(o,a2)
a=o[a2]}else a=a2
B.b.l(d,new A.ag(a0,a1,a2,a))}B.b.l(s,new A.ah(h,d))}n+=k}if(n!==a4||q<0||o==null)throw A.b(B.bv)
return new A.hF(a5,q,p,o,s)},
pz(a){var s,r,q,p,o=A.k(a,0,null),n=a.length
if(n<28)throw A.b(B.cd)
s=o.getUint16(2,!0)
r=o.getUint32(8,!0)
q=o.getUint32(16,!0)
p=o.getUint32(20,!0)
if(s<28||s+r*4>n||p>n)throw A.b(B.cc)
return A.pZ(r,new A.hG(p,o,s,a,(q&256)!==0),!1,t.N)},
mS(a,b,c){var s,r,q,p,o=b+(c?1:2)>a.length
if(o)throw A.b(B.cn)
s=A.k(a,0,null)
if(c){if(!(b<a.length))return A.a(a,b)
r=a[b]}else r=s.getUint16(b,!0)
if((r&(c?128:32768))===0)return new A.a3(r,b+(c?1:2))
o=c?2:4
q=a.length
if(b+o>q)throw A.b(B.cy)
o=b+2
if(c){p=b+1
if(!(p<q))return A.a(a,p)
o=new A.a3((r&127)<<8|a[p],o)}else o=new A.a3((r&32767)<<16|s.getUint16(o,!0),b+4)
return o},
mT(a,b,c){var s,r,q
if(c){if(b>32767)throw A.b(B.be)
if(b>=128)a.c3((B.a.m(b,8)|128)>>>0)
a.c3(b&255)}else{s=b<32768
r=s?2:4
q=new DataView(new ArrayBuffer(r))
if(s)q.setUint16(0,b,!0)
else{q.setUint16(0,(B.a.m(b,16)|32768)>>>0,!0)
q.setUint16(2,b&65535,!0)}a.l(0,J.hu(B.Y.gP(q)))}},
pA(a0,a1){var s,r,q,p,o,n,m,l,k,j=A.k(a0,0,null),i=j.getUint16(2,!0),h=j.getUint32(16,!0),g=j.getUint32(20,!0),f=j.getUint32(24,!0),e=(h&256)!==0,d=new Uint8Array(A.V(A.D(a0,0,g))),c=A.k(d,0,null),b=t.a,a=new A.ct(A.i([],b))
for(s=c.$flags|0,r=0;r<a1.length;++r){q=a.gj(0)
s&2&&A.c(c,11)
c.setUint32(i+r*4,q,!0)
if(!(r<a1.length))return A.a(a1,r)
p=a1[r]
q=p.length
A.mT(a,q,e)
if(e){o=B.o.I(p)
A.mT(a,o.length,!0)
a.l(0,o)
a.c3(0)}else{o=new DataView(new ArrayBuffer(q*2+2))
for(n=0;n<q;++n)o.setUint16(n*2,p.charCodeAt(n),!0)
a.l(0,J.hu(B.Y.gP(o)))}}while(B.a.B(a.gj(0),4)!==0)a.c3(0)
m=a.bM()
q=f===0
if(q)l=new Uint8Array(0)
else l=A.D(a0,f,null)
k=m.length
s&2&&A.c(c,11)
c.setUint32(4,d.length+k+l.length,!0)
c.setUint32(16,(h&4294967294)>>>0,!0)
c.setUint32(24,q?0:g+k,!0)
b=new A.ct(A.i([],b))
b.l(0,d)
b.l(0,m)
b.l(0,l)
return b.bM()},
hF:function hF(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
hI:function hI(){},
hJ:function hJ(){},
hK:function hK(){},
hH:function hH(a){this.a=a},
hL:function hL(a){this.a=a},
hG:function hG(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
ah:function ah(a,b){this.a=a
this.b=b},
ag:function ag(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ks(a){var s,r,q,p=A.i([],t.t)
for(s=a.length,r=0;r<s;r=q){q=r+2
p.push(A.hp(B.e.a6(a,r,q),null,16))}return new Uint8Array(A.V(p))},
kr(a,b,c){var s,r,q,p
if(b<0||b+c.length>a.length)return!1
for(s=c.length,r=a.length,q=0;q<s;++q){p=b+q
if(!(p>=0&&p<r))return A.a(a,p)
if(a[p]!==c[q])return!1}return!0},
tj(a,b){var s,r,q,p,o,n
for(s=a.length,r=b.length,q=r===0,p=0,o=0;o<s;){if(q)A.d(A.dD())
if(0>=r)return A.a(b,0)
o=B.d.fl(a,b[0],o)
if(o<0)return p
if(A.kr(a,o,b)){++p
n=p>1}else n=!1
if(n)return p;++o}return p},
uR(a,b){var s,r,q,p,o,n,m,l,k,j=null,i="unsupportedApk",h=A.i([],t.ba),g=new A.jE(a,A.k(a,0,j),b,h)
g.h8(a,b)
s=A.bq(B.r.I(a).a)
h=a.length
q=g.f
p=0
for(;;){if(!(p<4)){r=j
break}o=B.dl[p]
n=!1
if(o.b===b)if(o.c===h)if(o.f===q)n=o.d===s||o.e===s
if(n){r=o
break}++p}if(r==null)throw A.b(A.ax(i,"Unsupported libSrc.so ("+b+", SHA256 "+s+")",j))
h=r.e
q=g.d
q===$&&A.e()
m=A.ks(q?"4aac8e520b0180522a0da072e8830039281540f9eb230039ea1302b8e00314aa":"47f26250c0f26900cdf811002868436908208df8040028460321012298472968")
l=A.ks(q?"0a008052":"40f20000")
if(s===h)B.d.H(m,0,l.length,l)
q=r.r
if(!g.je(q,m.length)||!A.kr(a,q,m)||A.tj(a,m)!==1)throw A.b(A.ax(i,"Unexpected native target: "+r.a+"/"+b,j))
k=new Uint8Array(A.V(a))
B.d.H(k,q,q+l.length,l)
if(A.bq(B.r.I(k).a)!==h)throw A.b(A.ax(i,"Native patch verification failed: "+r.a+"/"+b,j))
return new A.hM(k,r.a)},
hM:function hM(a,b){this.a=a
this.b=b},
cA:function cA(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
jE:function jE(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=$
_.e=d
_.f=""},
jF:function jF(){},
jG:function jG(a,b){this.a=a
this.b=b},
eK(a,b){if(a<0||b<0||a>9007199254740991-b)throw A.b(B.cL)},
nQ(a,b){return new A.d4(a,b.length,b,null,0)},
bg:function bg(a){var _=this
_.a=a
_.c=_.b=0
_.e=_.d=!1},
d4:function d4(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
uH(a){var s,r,q=A.nK(a)
A.k(a,4,8).getUint32(0,!0)
s=q.d
r=A.O(s)
return new A.hx(A.lD(new A.bE(new A.am(s,r.h("y(1)").a(new A.l8()),r.h("am<1>")),r.h("@(1)").a(new A.l9()),r.h("bE<1,@>")),t.N))},
uQ(a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=null
a7.$2(0,"\u8bfb\u53d6 dynamic \u8d44\u6e90\u7d22\u5f15")
s=A.nK(a5)
r=t.v
q=A.al(t.N,r)
for(p=s.d,o=A.O(p),n=o.h("y(1)").a(new A.ld()),p=B.b.gE(p),o=new A.cr(p,n,o.h("cr<1>"));o.u();){n=p.gD()
q.i(0,n.a.toUpperCase(),n)}m=A.al(r,t.p)
for(r=new A.a7(a6,A.q(a6).h("a7<1,2>")).gE(0);r.u();){l=r.d
p=l.a
k=q.q(0,A.tb(p))
if(k==null)throw A.b(A.B("dynamic \u4e2d\u4e0d\u5b58\u5728\u5173\u5361\u69fd\u4f4d\uff1a"+p,a4,a4))
if(m.ac(k))throw A.b(A.B("\u91cd\u590d\u7684\u5173\u5361\u69fd\u4f4d\uff1a"+p,a4,a4))
o=l.b
if(o.length===0)throw A.b(A.B("\u5173\u5361 RTON \u5185\u5bb9\u4e3a\u7a7a\uff1a"+p,a4,a4))
m.i(0,k,o)}if(m.a===0){a7.$2(1,"\u65e0\u9700\u66ff\u6362\u5173\u5361")
return a5}a7.$2(0.1,"\u89e3\u538b Packages \u8d44\u6e90")
r=s.f
j=new Uint8Array(A.V(B.d.aP(s.c,0,r)))
i=A.ty(s,m,j)
if(i==null){a7.$2(1,"\u5173\u5361\u5185\u5bb9\u4e0e\u539f\u8d44\u6e90\u4e00\u81f4")
return a5}a7.$2(0.4,"\u538b\u7f29 Packages \u8d44\u6e90")
q=s.e
if(q===258)h=new A.iM(3,a4).j7(i,!0)
else if((q&2)!==0){t.L.a(i)
q=i.length
g=A.dU(B.G,q<32768?q+64:a4)
B.b6.ja(A.dC(i,B.n,a4,a4),g,a4,!1,15)
h=g.aY()}else h=i
q=h.length
f=B.a.p(q+4095,4096)*4096
p=j.length
e=p+f
o=s.b
n=o.d
d=e-n
A.kD(j,28,f)
c=i.length
A.kD(j,32,c)
A.kD(j,40,e)
a7.$2(0.85,"\u66f4\u65b0 RSB \u957f\u5ea6\u4e0e\u504f\u79fb")
b=a5.length+d
g=new Uint8Array(b)
a=o.c
B.d.H(g,0,a,a5)
p=a+p
B.d.H(g,a,p,j)
B.d.H(g,p,p+q,h)
B.d.F(g,a+e,b,a5,a+n)
for(q=s.a,p=q.length,n=e>4294967295,b=c>4294967295,a0=0;a0<q.length;q.length===p||(0,A.a1)(q),++a0){a1=q[a0]
if(a1===o){a2=a1.b
a3=a2+132
if(n)A.d(B.B)
a3=A.k(g,a3,a3+4)
a3.$flags&2&&A.c(a3,11)
a3.setUint32(0,e,!0)
B.d.F(g,a2+140,a2+196,j,16)
a2+=160
if(b)A.d(B.B)
a2=A.k(g,a2,a2+4)
a2.$flags&2&&A.c(a2,11)
a2.setUint32(0,c,!0)}else{a2=a1.c
if(a2>a){a3=a1.b+128
a2+=d
if(a2<0||a2>4294967295)A.d(B.B)
a3=A.k(g,a3,a3+4)
a3.$flags&2&&A.c(a3,11)
a3.setUint32(0,a2,!0)}}}A.kD(g,s.x+128,r+c)
a7.$2(1,"dynamic \u5173\u5361\u66ff\u6362\u5b8c\u6210")
return g},
tb(a){var s=A.bu(a,"\\","/").toUpperCase()
if(!B.e.G(s,"/"))return"PACKAGES/LEVELS/"+s
return s},
ty(a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=4096,a1={},a2=a4.f,a3=A.D(a4.c,a2,a2+a4.r)
a1.a=null
a2=a4.e
if(a2===258){s=A.uc(a3)
A.tz(a3,s,a3.length,"Zstandard \u5bf9\u9f50\u586b\u5145")
a2=a4.w
r=a1.a=new A.iI(134217728,null).du(A.D(a3,0,s),a2,!0)
q=r
r=a2
a2=q}else{r=a4.w
if((a2&2)!==0){p=new A.ix().du(a3,r,!0)
a1.a=p
a2=p}else{p=A.D(a3,0,r)
a1.a=p
a2=p}}if(a2.length!==r)throw A.b(B.bp)
a2=A.q(a5).h("aS<1>")
r=a2.h("am<l.E>")
o=A.b7(new A.am(new A.aS(a5,a2),a2.h("y(l.E)").a(new A.kE(a1,a5)),r),r.h("l.E"))
B.b.bg(o,new A.kF())
a2=o.length
if(a2===0)return null
n=a1.a.length
for(m=0;r=o.length,m<r;o.length===a2||(0,A.a1)(o),++m){l=o[m]
n+=B.a.p(a5.q(0,l).length+4095,a0)*4096-B.a.p(l.d+4095,a0)*4096}A.o5(n)
k=new Uint8Array(n)
for(j=0,i=0,m=0;m<o.length;o.length===r||(0,A.a1)(o),++m){l=o[m]
a2=l.c
B.d.F(k,i,i+a2-j,a1.a,j)
i+=a2-j
h=a5.q(0,l)
g=h.length
B.d.H(k,i,i+g,h)
i+=B.a.p(g+4095,a0)*4096
j=a2+B.a.p(l.d+4095,a0)*4096}B.d.F(k,i,n,a1.a,j)
for(a2=a4.d,r=a2.length,m=0;m<a2.length;a2.length===r||(0,A.a1)(a2),++m){l=a2[m]
g=l.c
f=0
e=0
for(;;){d=o.length
if(!(e<d&&o[e].c<g))break
c=e+1
if(!(e<d))return A.a(o,e)
b=o[e]
f+=B.a.p(a5.q(0,b).length+4095,a0)*4096-B.a.p(b.d+4095,a0)*4096
e=c}d=l.e
a=d+4
g+=f
if(g<0||g>4294967295)A.d(B.B)
a=A.k(a6,a,a+4)
a.$flags&2&&A.c(a,11)
a.setUint32(0,g,!0)
if(a5.ac(l)){g=d+8
d=a5.q(0,l).length
if(d>4294967295)A.d(B.B)
g=A.k(a6,g,g+4)
g.$flags&2&&A.c(g,11)
g.setUint32(0,d,!0)}}return k},
tK(a,b,c){var s,r,q,p,o=c.length
if(o!==b.d)return!1
for(s=b.c,r=a.length,q=0;q<o;++q){p=s+q
if(!(p<r))return A.a(a,p)
if(a[p]!==c[q])return!1}return!0},
nK(b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=null,b1=4096
A.cD(b2,0,108,"RSB \u5934")
if(A.k(b2,0,4).getUint32(0,!0)!==1920164401)throw A.b(B.cm)
s=A.k(b2,4,8).getUint32(0,!0)
if(s!==3&&s!==4)throw A.b(A.B("\u4e0d\u652f\u6301 RSB \u7248\u672c "+s,b0,b0))
r=A.k(b2,40,44).getUint32(0,!0)
q=A.k(b2,44,48).getUint32(0,!0)
p=A.k(b2,48,52).getUint32(0,!0)
if(r===0||p<204)throw A.b(B.bd)
o=r*p
A.cD(b2,q,o,"RSB RSG \u8868")
n=A.i([],t.gI)
for(m=b2.length,l=0;l<r;++l){k=q+l*p
j=k+128
i=A.k(b2,j,j+4).getUint32(0,!0)
j=k+132
h=A.k(b2,j,j+4).getUint32(0,!0)
j=i+h>m
if(j)A.d(A.B("RSG \u6570\u636e \u8d8a\u754c\u6216\u6587\u4ef6\u5df2\u622a\u65ad",b0,b0))
if(B.a.B(i,b1)!==0||B.a.B(h,b1)!==0||h<4096)throw A.b(B.by)
B.b.l(n,new A.aW(A.of(b2,k),k,i,h))}m=A.b7(n,t.x)
B.b.bg(m,new A.js())
if(q+o>B.b.gba(m).c)throw A.b(B.c1)
for(o=m.length,l=1;l<o;++l){j=m[l-1]
if(j.c+j.d>m[l].c)throw A.b(B.bf)}g=new A.am(n,t.fp.a(new A.jt()),t.gY)
if(g.gj(0)!==1)throw A.b(B.bA)
f=g.gaO(0)
o=f.c
e=A.D(b2,o,o+f.d)
if(A.k(e,0,4).getUint32(0,!0)===1920165744)o=A.k(e,4,8).getUint32(0,!0)!==3&&A.k(e,4,8).getUint32(0,!0)!==4
else o=!0
if(o)throw A.b(B.cq)
d=A.k(e,16,20).getUint32(0,!0)
if(d!==258)o=d>3
else o=!1
if(o)throw A.b(A.B("\u4e0d\u652f\u6301 Packages \u538b\u7f29\u6807\u5fd7 0x"+B.a.am(d,16),b0,b0))
if(A.k(e,44,48).getUint32(0,!0)!==0||A.k(e,48,52).getUint32(0,!0)!==0)throw A.b(B.bb)
c=A.k(e,24,28).getUint32(0,!0)
b=A.k(e,28,32).getUint32(0,!0)
a=A.k(e,32,36).getUint32(0,!0)
A.cD(e,c,b,"Packages \u538b\u7f29\u6570\u636e")
o=!0
if(c>=80)if(B.a.B(c,b1)===0)if(B.a.B(b,b1)===0)if(B.a.B(a,b1)===0)if(c+b===e.length)o=d<2&&a>b
if(o)throw A.b(B.d0)
a0=A.tt(e,c)
o=A.b7(a0,t.v)
B.b.bg(o,new A.ju())
for(j=o.length,a1=0,a2=0;a2<j;++a2){a3=o[a2]
if(a3.b===0){a4=a3.c
a4=B.a.B(a4,b1)!==0||a4<a1||a4+B.a.p(a3.d+4095,b1)*4096>a}else a4=!0
if(a4)throw A.b(A.B("\u65e0\u6548\u7684 Packages \u6587\u4ef6\u6570\u636e\uff1a"+a3.a,b0,b0))
a1=a3.c+B.a.p(a3.d+4095,b1)*4096}a5=A.k(b2,72,76).getUint32(0,!0)
a6=A.k(b2,76,80).getUint32(0,!0)
a7=A.k(b2,80,84).getUint32(0,!0)
if(a7<136)throw A.b(B.bL)
o=a5*a7
A.cD(b2,a6,o,"RSB AutoPool \u8868")
if(a6+o>B.b.gba(m).c)throw A.b(B.d1)
a8=A.i([],t.t)
for(l=0;l<a5;++l){a9=a6+l*a7
if(A.of(b2,a9).toUpperCase()==="PACKAGES_AUTOPOOL")B.b.l(a8,a9)}if(a8.length===1){o=B.b.gaO(a8)+128
o=A.k(b2,o,o+4).getUint32(0,!0)!==c+a}else o=!0
if(o)throw A.b(B.cS)
return new A.jr(n,f,e,a0,d,c,b,a,B.b.gaO(a8))},
tt(a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=A.k(a2,76,80).getUint32(0,!0),a1=A.k(a2,72,76).getUint32(0,!0)
A.cD(a2,a0,a1,"Packages \u8def\u5f84\u7d22\u5f15")
if(a0<80||a0+a1>a3||B.a.B(a1,4)!==0)throw A.b(B.bM)
s=t.N
r=A.al(s,t.S)
q=A.i([],t.cs)
p=A.b1(s)
for(s=r.$ti.h("aS<1>"),o=s.h("l.E"),n=0;n<a1;){m=A.b7(new A.aS(r,s),o)
l=m.length
k=""
j=0
for(;j<m.length;m.length===l||(0,A.a1)(m),++j){i=m[j]
h=r.q(0,i)
h.toString
if(h<n)r.fC(0,i)
else k=i}for(;;n=g){g=n+4
if(g>a1)throw A.b(B.bT)
m=a0+n
f=A.k(a2,m,m+4).getUint32(0,!0)
e=f&255
d=(f>>>8)*4
if(d!==0){if(d<g||d>=a1)throw A.b(B.c8)
r.i(0,k,d)}if(e===0){n=g
break}k+=A.W(e)}if(n+12>a1)throw A.b(B.bU)
c=a0+n
m=c+4
b=A.k(a2,c,m).getUint32(0,!0)
a=A.bu(k,"\\","/")
if(!p.l(0,a.toUpperCase()))throw A.b(A.B("\u91cd\u590d\u7684 Packages \u6587\u4ef6\u8def\u5f84\uff1a"+a,null,null))
l=c+8
B.b.l(q,new A.aV(a,b,A.k(a2,m,m+4).getUint32(0,!0),A.k(a2,l,l+4).getUint32(0,!0),c))
n+=12+(b===1?20:0)}if(n!==a1)throw A.b(B.bN)
return q},
uc(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f="Zstandard \u5e27\u5934",e=null
A.cD(a,0,5,f)
if(A.k(a,0,4).getUint32(0,!0)!==4247762216)throw A.b(B.cD)
s=a.length
if(4>=s)return A.a(a,4)
r=a[4]
if((r&24)!==0)throw A.b(B.bR)
q=(r&32)!==0
p=r>>>6
o=B.V[r&3]
if(p===0)n=q?1:0
else{if(!(p<4))return A.a(B.an,p)
n=B.an[p]}m=5+(q?0:1)+o+n
A.cD(a,0,m,f)
for(;;){if(m>=0)l=m+3>s
else l=!0
if(l)A.d(A.B("Zstandard \u5757\u5934 \u8d8a\u754c\u6216\u6587\u4ef6\u5df2\u622a\u65ad",e,e))
if(!(m>=0&&m<s))return A.a(a,m)
l=a[m]
k=m+1
if(!(k<s))return A.a(a,k)
k=a[k]
j=m+2
if(!(j<s))return A.a(a,j)
i=l|k<<8|a[j]<<16
h=i>>>1&3
if(h===3)throw A.b(B.cu)
m+=3
g=h===1?1:i>>>3
l=m+g>s
if(l)A.d(A.B("Zstandard \u5757 \u8d8a\u754c\u6216\u6587\u4ef6\u5df2\u622a\u65ad",e,e))
m+=g
if((i&1)!==0)break}if((r&4)!==0)m+=4
A.cD(a,0,m,"Zstandard \u5e27\u6821\u9a8c\u548c")
return m},
tz(a,b,c,d){var s,r
for(s=a.length,r=b;r<c;++r){if(!(r<s))return A.a(a,r)
if(a[r]!==0)throw A.b(A.B(d+" \u4e0d\u662f\u5168\u96f6",null,null))}},
kD(a,b,c){var s
A.o5(c)
s=A.k(a,b,b+4)
s.$flags&2&&A.c(s,11)
s.setUint32(0,c,!0)},
o5(a){if(a<0||a>4294967295)throw A.b(B.B)},
cD(a,b,c,d){var s=b+c>a.length
if(s)throw A.b(A.B(d+" \u8d8a\u754c\u6216\u6587\u4ef6\u5df2\u622a\u65ad",null,null))},
of(a,b){var s,r=b+128,q=a.length,p=b
for(;;){if(p<r){if(!(p<q))return A.a(a,p)
s=a[p]!==0}else s=!1
if(!s)break;++p}if(p===r)throw A.b(B.bu)
return A.bI(A.D(a,b,p),0,null)},
hx:function hx(a){this.e=a},
l8:function l8(){},
l9:function l9(){},
ld:function ld(){},
kE:function kE(a,b){this.a=a
this.b=b},
kF:function kF(){},
jr:function jr(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i},
js:function js(){},
jt:function jt(){},
ju:function ju(){},
aW:function aW(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
aV:function aV(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
I(a){var s,r,q=new A.ct(A.i([],t.a))
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.a1)(a),++r)q.l(0,a[r])
return q.bM()},
aj(a){var s,r
if(a<0||a>=4294967295)throw A.b(B.cN)
s=new Uint8Array(4)
r=J.eE(B.d.gP(s))
r.$flags&2&&A.c(r,11)
r.setUint32(0,a,!0)
return s},
aq(a,b){var s,r=b.length,q=t.t,p=A.i([],q),o=r
do{B.b.dz(p,0,o&255)
o=o/256|0}while(o!==0)
s=A.i([a],q)
if(r<128)q=A.i([r],q)
else{q=A.i([(p.length|128)>>>0],q)
B.b.b4(q,p)}return A.I(A.i([s,q,b],t.q))},
kw(a){var s,r,q,p,o
if(a.a)throw A.b(A.K("DER integer must be positive",null))
s=a.am(0,16)
if((s.length&1)===1)s="0"+s
r=A.i([],t.t)
for(q=s.length,p=0;p<q;p=o){o=p+2
r.push(A.hp(B.e.a6(s,p,o),null,16))}if((B.b.gba(r)&128)!==0)B.b.dz(r,0,0)
return A.aq(2,r)},
kz(a){var s,r,q,p,o,n,m=t.bt,l=A.b7(new A.aD(A.i(a.split("."),t.s),t.e4.a(A.un()),m),m.h("ac.E"))
m=l.length
if(0>=m)return A.a(l,0)
s=l[0]
if(1>=m)return A.a(l,1)
m=t.t
s=A.i([40*s+l[1]],m)
B.b.b4(s,A.cq(l,2,null,A.O(l).c))
r=A.i([],m)
for(q=s.length,p=0;p<s.length;s.length===q||(0,A.a1)(s),++p){o=s[p]
n=A.i([o&127],m)
o=B.a.p(o,128)
while(o>0){B.b.dz(n,0,o&127|128)
o=B.a.p(o,128)}B.b.b4(r,n)}return A.aq(6,r)},
m8(a){var s=t.t,r=t.q
return A.aq(48,A.I(A.i([A.aq(48,A.I(A.i([A.kz("1.2.840.113549.1.1.1"),A.i([5,0],s)],r))),A.aq(3,A.I(A.i([A.i([0],s),A.aq(48,A.I(A.i([A.kw(a.a),A.kw(a.b)],r)))],r)))],r)))},
oh(a,b){var s,r,q,p,o=A.nk(A.ip(),"0609608648016503040201")
o.bK(!0,new A.dW(b,t.eZ))
s=o.d
s===$&&A.e()
if(!s)A.d(A.M("Signer was not initialised for signature generation"))
r=new Uint8Array(32)
s=o.b
s.ae()
s.an(a,0,a.length)
s.ca(r,0)
a=o.ei(r)
s=o.a
q=s.gaT()
p=new Uint8Array(q)
return B.d.aP(p,0,s.bL(a,0,a.length,p,0))},
pB(a,b){var s,r,q,p,o,n,m,l=$.lj(),k=J.cN(16,t.N)
for(s=0;s<16;++s)k[s]=B.e.dH(B.a.am(l.fz(256),16),2,"0")
r=A.nJ(B.b.bw(k),16).v(0,$.ak())
q=t.t
p=t.q
o=A.aq(48,A.I(A.i([A.kz("1.2.840.113549.1.1.11"),A.i([5,0],q)],p)))
n=A.aq(48,A.I(A.i([A.aq(49,A.aq(48,A.I(A.i([A.kz("2.5.4.3"),A.aq(12,B.o.I("C-Editor Local APK"))],p))))],p)))
m=A.aq(48,A.I(A.i([A.aq(160,A.kw($.mD())),A.kw(r),o,n,A.aq(48,A.I(A.i([A.aq(24,B.F.I("20200101000000Z")),A.aq(24,B.F.I("21200101000000Z"))],p))),n,A.m8(b)],p)))
return new A.dk(a,b,A.aq(48,A.I(A.i([m,o,A.aq(3,A.I(A.i([A.i([0],q),A.oh(m,a)],p)))],p))))},
mU(a){var s,r,q,p,o,n,m
if(!J.S(a.q(0,"version"),1))throw A.b(B.cg)
s=new A.hN(a)
r=s.$1("n")
q=s.$1("e")
p=A.op(r,q,s.$1("d"),s.$1("p"),s.$1("q"))
o=a.q(0,"certificateDer")
if(typeof o!="string"||o.length>24e3)throw A.b(B.ch)
n=B.a4.I(o)
m=new A.c_(r,q)
A.oo(n,m)
return new A.dk(p,m,n)},
op(a,b,c,d,e){var s,r,q,p,o,n,m,l=B.a.p(a.gC(0),2),k=!0
if(a.J(0,$.ae())>0)if(a.gC(0)>=2048)if(a.gC(0)<=4096){s=b.J(0,A.cZ(65537))
if(s===0){s=$.ak()
if(c.J(0,s)>0)if(c.J(0,a)<0)if(d.J(0,s)>0)if(e.J(0,s)>0){s=d.J(0,e)
if(s!==0)if(!d.gfo(0))if(!e.gfo(0)){s=l-1
if(d.gC(0)>=s){r=l+2
if(d.gC(0)<=r)if(e.gC(0)>=s)if(e.gC(0)<=r){k=d.U(0,e).J(0,a)
k=k!==0}}}}}}if(k)throw A.b(B.cx)
k=$.ak()
q=d.ah(0,k)
p=e.ah(0,k)
o=q.U(0,p)
n=q.V(0,q.fN(0,p)).U(0,p)
s=c.U(0,b).B(0,n).J(0,k)
if(s!==0)throw A.b(B.bz)
s=b.dF(0,o)
r=new A.bk(d,e,a,s)
m=d.U(0,e).J(0,a)
if(m!==0)A.d(A.b6("modulus inconsistent with RSA p and q",null,null))
r.e=s.dF(0,d.ah(0,k).U(0,e.ah(0,k)))
return r},
og(a,b,c){var s,r,q,p,o,n,m,l=b+2
if(l>c)throw A.b(B.am)
s=a.length
if(!(b<s))return A.a(a,b)
r=a[b]
q=b+1
if(!(q<s))return A.a(a,q)
p=a[q]
if(p>=128){o=p&127
q=!0
if(o!==0)if(o<=4)if(l+o<=c){if(!(l<s))return A.a(a,l)
q=a[l]===0}if(q)throw A.b(B.bP)
for(p=0,n=0;n<o;++n,l=m){m=l+1
if(!(l<s))return A.a(a,l)
p=p*256+a[l]}if(p<128)throw A.b(B.cs)}s=l+p
if(s>c)throw A.b(B.am)
return new A.fW(a,r,b,l,s)},
o6(a,b){var s,r,q=a.length,p=b.length
if(q!==p)return!1
for(s=0;s<q;++s){r=a[s]
if(!(s<p))return A.a(b,s)
if(r!==b[s])return!1}return!0},
oo(a,b){var s,r,q,p,o,n=a.length,m=A.og(a,0,n)
if(m.b!==48||m.e!==n)throw A.b(B.ce)
s=m.fg()
n=s.length
r=!0
if(n===3){if(0>=n)return A.a(s,0)
if(s[0].b===48){if(2>=n)return A.a(s,2)
r=s[2].b!==3}}if(r)throw A.b(B.cC)
if(0>=n)return A.a(s,0)
q=s[0].fg()
n=q.length
if(n!==0){if(0>=n)return A.a(q,0)
r=q[0].b===160}else r=!1
p=r?6:5
if(n>p){if(!(p<n))return A.a(q,p)
n=q[p]
n=!A.o6(A.D(n.a,n.c,n.e),A.m8(b))}else n=!0
if(n)throw A.b(B.cJ)
if(1>=s.length)return A.a(s,1)
n=s[1]
r=!0
if(A.o6(A.D(n.a,n.c,n.e),A.aq(48,A.I(A.i([A.kz("1.2.840.113549.1.1.11"),A.i([5,0],t.t)],t.q))))){if(2>=s.length)return A.a(s,2)
n=s[2]
if(A.D(n.a,n.d,n.e).length!==0){if(2>=s.length)return A.a(s,2)
n=s[2]
n=A.D(n.a,n.d,n.e)
if(0>=n.length)return A.a(n,0)
n=n[0]!==0}else n=r}else n=r
if(n)throw A.b(B.cU)
o=A.nk(A.ip(),"0609608648016503040201")
o.bK(!1,new A.dX(b,t.bL))
if(0>=s.length)return A.a(s,0)
n=s[0]
n=A.D(n.a,n.c,n.e)
if(2>=s.length)return A.a(s,2)
r=s[2]
if(!o.jI(n,new A.fA(A.D(A.D(r.a,r.d,r.e),1,null))))throw A.b(B.cG)},
bt(a,b,c,d){return A.uW(a,b,c,d)},
uW(b3,b4,b5,b6){var s=0,r=A.w(t.H),q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2
var $async$bt=A.x(function(b7,b8){if(b7===1)return A.t(b8,r)
for(;;)switch(s){case 0:b1={}
A.an(b5)
s=2
return A.j(A.ca(b3),$async$bt)
case 2:q=b8
p=q.f
s=3
return A.j(A.aI(b3,q.a,q.b),$async$bt)
case 3:o=b8
n=new Uint8Array(A.V(q.e))
m=A.k(n,0,null)
m.$flags&2&&A.c(m,11)
m.setUint32(16,p,!0)
m=B.a.p(p+1048576-1,1048576)
l=o.length
k=B.a.p(l+1048576-1,1048576)
j=n.length
i=B.a.p(j+1048576-1,1048576)
h=A.ip()
g=t.t
h.an(new Uint8Array(A.V(A.i([90],g))),0,1)
h.an(A.aj(m+k+i),0,4)
b1.a=0
f=new A.lh(b1,h,b6,p+l+j)
e=0
case 4:if(!(e<p)){s=6
break}m=b5.$0()
if(m==null?!1:m)A.d(B.k)
b2=f
s=7
return A.j(A.aI(b3,e,Math.min(1048576,p-e)),$async$bt)
case 7:b2.$1(b8)
case 5:e+=1048576
s=4
break
case 6:for(m=[o,n],k=m.length,d=0;d<k;++d){c=m[d]
for(i=c.length,e=0;e<i;e=a){b=b5.$0()
if(b==null?!1:b)A.d(B.k)
a=e+1048576
f.$1(A.D(c,e,Math.min(a,i)))}}a0=new Uint8Array(32)
h.ca(a0,0)
m=t.q
k=A.I(A.i([A.aj(259),A.I(A.i([A.aj(32),a0],m))],m))
k=A.I(A.i([A.aj(k.length),k],m))
k=A.I(A.i([A.aj(k.length),k],m))
i=b4.c
i=A.I(A.i([A.aj(i.length),i],m))
i=A.I(A.i([A.aj(i.length),i],m))
g=A.i([],g)
a1=A.I(A.i([k,i,A.I(A.i([A.aj(g.length),g],m))],m))
a2=A.oh(a1,b4.a)
g=A.I(A.i([A.aj(a1.length),a1],m))
i=A.I(A.i([A.aj(259),A.I(A.i([A.aj(a2.length),a2],m))],m))
i=A.I(A.i([A.aj(i.length),i],m))
i=A.I(A.i([A.aj(i.length),i],m))
k=A.m8(b4.b)
a3=A.I(A.i([g,i,A.I(A.i([A.aj(k.length),k],m))],m))
k=A.I(A.i([A.aj(a3.length),a3],m))
a4=A.I(A.i([A.aj(k.length),k],m))
k=A.aj(4+a4.length)
a5=A.I(A.i([A.I(A.i([k,new Uint8Array(4)],m)),A.aj(1896449818),a4],m))
a6=a5.length+24
k=A.aj(a6)
k=A.I(A.i([k,new Uint8Array(4)],m))
i=A.aj(a6)
a7=A.I(A.i([k,a5,A.I(A.i([i,new Uint8Array(4)],m)),B.F.I("APK Sig Block 42")],m))
a8=p+a7.length
m=a8+l
a9=m+j
if(a9>=4294967295)throw A.b(B.c4)
b0=new Uint8Array(A.V(n))
l=A.k(b0,0,null)
l.$flags&2&&A.c(l,11)
l.setUint32(16,a8,!0)
A.an(b5)
s=8
return A.j(b3.av(p,a7),$async$bt)
case 8:s=9
return A.j(b3.av(a8,o),$async$bt)
case 9:s=10
return A.j(b3.av(m,b0),$async$bt)
case 10:s=11
return A.j(b3.aX(0,a9),$async$bt)
case 11:s=12
return A.j(b3.R(),$async$bt)
case 12:b6.$2(1,"APK v2 \u7b7e\u540d\u5b8c\u6210")
return A.u(null,r)}})
return A.v($async$bt,r)},
dk:function dk(a,b,c){this.a=a
this.b=b
this.c=c},
hN:function hN(a){this.a=a},
fW:function fW(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
lh:function lh(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ut(a,b){var s,r,q,p,o,n
if(a<0)throw A.b(A.b6(a,null,null))
s=a+67108864
for(r=b.length,q=0;q<r;++q){p=b[q]
o=p.a
n=p.b
if(o<0||n<0)throw A.b(A.K("APK member byte counts must be nonnegative",null))
s+=n-o}return s<67108864?67108864:s},
eL:function eL(a,b){this.b=a
this.d=b},
bS:function bS(a,b,c){this.a=a
this.b=b
this.e=c},
eB(a){var s=0,r=A.w(t.m),q,p,o,n
var $async$eB=A.x(function(b,c){if(b===1)return A.t(c,r)
for(;;)switch(s){case 0:p=t.m
o=A
n=A
s=3
return A.j(A.J(A.p(a.getDirectory()),p),$async$eB)
case 3:q=o.J(n.p(c.getDirectoryHandle("c_editor_apk_testing",{create:!0})),p)
s=1
break
case 1:return A.u(q,r)}})
return A.v($async$eB,r)},
hm(a){var s=0,r=A.w(t.m),q,p,o
var $async$hm=A.x(function(b,c){if(b===1)return A.t(c,r)
for(;;)switch(s){case 0:p=A
o=A
s=3
return A.j(A.eB(a),$async$hm)
case 3:q=p.J(o.p(c.getDirectoryHandle("jobs",{create:!0})),t.m)
s=1
break
case 1:return A.u(q,r)}})
return A.v($async$hm,r)},
de(a,b){return A.uU(a,b)},
uU(a,b){var s=0,r=A.w(t.H),q,p=2,o=[],n,m,l,k,j,i,h
var $async$de=A.x(function(c,d){if(c===1){o.push(d)
s=p}for(;;)switch(s){case 0:i=A.aK("^job_[a-zA-Z0-9_]+$",!0)
if(!i.b.test(b)){s=1
break}n=0
i=t.H
l=t.X
case 3:k=n
if(typeof k!=="number"){q=k.aG()
s=1
break}if(!(k<8)){s=4
break}p=6
s=9
return A.j(A.hm(a),$async$de)
case 9:m=d
s=10
return A.j(A.J(A.p(m.removeEntry(b,{recursive:!0})),l),$async$de)
case 10:s=1
break
p=2
s=8
break
case 6:p=5
h=o.pop()
if(J.S(n,7)){s=1
break}k=n
if(typeof k!=="number"){q=k.v()
s=1
break}s=11
return A.j(A.n4(new A.bx(1000*(50*(k+1))),i),$async$de)
case 11:s=8
break
case 5:s=2
break
case 8:k=n
if(typeof k!=="number"){q=k.v()
s=1
break}n=k+1
s=3
break
case 4:case 1:return A.u(q,r)
case 2:return A.t(o.at(-1),r)}})
return A.v($async$de,r)},
eJ:function eJ(){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null},
dh:function dh(a,b){this.a=a
this.b=b},
dj:function dj(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=!1},
eA(a){return A.ud(a)},
ud(a){var s=0,r=A.w(t.m),q,p=2,o=[],n,m,l,k,j,i,h,g,f,e
var $async$eA=A.x(function(b,c){if(b===1){o.push(c)
s=p}for(;;)switch(s){case 0:if(!("createSyncAccessHandle" in a))throw A.b(B.z)
k=new A.ir()
$.my()
j=$.lK.$0()
k.a=j
k.b=null
n=k
j=t.H,i=t.m
case 3:p=6
s=9
return A.j(A.J(A.p(a.createSyncAccessHandle()),i),$async$eA)
case 9:h=c
q=h
s=1
break
p=2
s=8
break
case 6:p=5
e=o.pop()
m=A.ab(e)
l=!1
try{l=A.r(A.p(m).name)==="NoModificationAllowedError"}catch(d){}if(!l||n.gj3()>=3000)throw e
s=10
return A.j(A.n4(B.b8,j),$async$eA)
case 10:s=8
break
case 5:s=2
break
case 8:s=3
break
case 4:case 1:return A.u(q,r)
case 2:return A.t(o.at(-1),r)}})
return A.v($async$eA,r)},
ts(a){var s,r,q,p,o,n,m,l,k="counters",j="nextIndex"
if(a.length===0)return A.al(t.N,t.gg)
s=B.q.ds(B.R.bH(a),null)
r=t.eO
if(!r.b(s)||!J.S(s.q(0,"version"),1)||!r.b(s.q(0,k)))throw A.b(B.bO)
q=A.al(t.N,t.gg)
for(p=r.a(s.q(0,k)).gcc(),p=p.gE(p);p.u();){o=p.gD()
n=o.b
o=o.a
if(typeof o!="string"||!r.b(n)||typeof n.q(0,"source")!="string"||!A.cC(n.q(0,j)))throw A.b(B.cj)
m=A.r(n.q(0,"source"))
l=A.z(n.q(0,j))
if(B.o.I(m).length>4096||l<1||l>2147483647||A.hn(m,0).toLowerCase()!==o)throw A.b(B.cf)
q.i(0,o,new A.e8(m,l))}return q},
ti(a,b,c){var s,r,q,p,o,n,m,l=A.hn(a,b).toLowerCase(),k=c.ac(l)?b+1:b,j=A.aK("^level_test_([1-9][0-9]*)_",!0).ci(l)
if(j==null)s=null
else{r=j.b
if(1>=r.length)return A.a(r,1)
r=r[1]
r.toString
s=A.lJ(r,null)}if(s==null)return k
for(r=new A.bC(c,c.r,c.e,A.q(c).h("bC<2>")),q=b+1,p=b>0,o=b===s;r.u();){n=r.d
m=n.b
if(m<=s||A.hn(n.a,s).toLowerCase()!==l)continue
m=p&&o?m:q
if(m>k)k=m}return k},
b4(b5,b6){var s=0,r=A.w(t.N),q,p=2,o=[],n=[],m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4
var $async$b4=A.x(function(b7,b8){if(b7===1){o.push(b8)
s=p}for(;;)A:switch(s){case 0:a9=B.b.gbx(A.bu(b6,"\\","/").split("/"))
if(B.o.I(A.r(a9)).length>4096)throw A.b(B.E)
s=3
return A.j(A.eB(b5),$async$b4)
case 3:m=b8
a0=t.m
b3=A
s=5
return A.j(A.J(A.p(m.getFileHandle("output_names.lock",{create:!0})),a0),$async$b4)
case 5:s=4
return A.j(b3.eA(b8),$async$b4)
case 4:l=b8
p=6
s=9
return A.j(A.J(A.p(m.getFileHandle("output_names.json",{create:!0})),a0),$async$b4)
case 9:k=b8
if(!("createWritable" in k))throw A.b(B.z)
s=10
return A.j(A.J(A.p(k.getFile()),a0),$async$b4)
case 10:j=b8
if(A.z(j.size)>1048576)throw A.b(B.E)
i=null
p=12
b3=A
b4=A
s=15
return A.j(A.J(A.p(j.arrayBuffer()),t.h),$async$b4)
case 15:i=b3.ts(b4.lG(b8,0,null))
p=6
s=14
break
case 12:p=11
b0=o.pop()
if(A.ab(b0) instanceof A.h)throw A.b(B.E)
else throw b0
s=14
break
case 11:s=6
break
case 14:h=A.hn(a9,0).toLowerCase()
a2=J.b_(i,h)
a3=a2==null?null:a2.b
g=a3==null?0:a3
for(;;){a2=g
if(typeof a2!=="number"){q=a2.cv()
n=[1]
s=7
break A}if(!(a2<=2147483646))break
f=A.ti(a9,g,i)
if(J.S(f,g))break
g=f}a2=g
if(typeof a2!=="number"){q=a2.bf()
n=[1]
s=7
break}if(a2>2147483646)throw A.b(B.E)
e=A.hn(a9,g)
a2=i
a4=J.b_(i,h)
a4=a4==null?null:a4.a
if(a4==null)a4=a9
a5=g
if(typeof a5!=="number"){q=a5.v()
n=[1]
s=7
break}J.ht(a2,h,new A.e8(a4,a5+1))
a5=t.N
d=A.al(a5,t.gs)
for(a2=i,a2=new A.a7(a2,A.q(a2).h("a7<1,2>")).gE(0),a4=t.K;a2.u();){a6=a2.d
a6.toString
c=a6
a6=c.a
a7=c.b
J.ht(d,a6,A.cl(["source",a7.a,"nextIndex",a7.b],a5,a4))}b=new Uint8Array(A.V(B.o.I(B.q.bs(A.cl(["version",1,"counters",d],a5,a4),null))))
if(J.a5(b)>1048576)throw A.b(B.E)
s=16
return A.j(A.J(A.p(k.createWritable()),a0),$async$b4)
case 16:a=b8
p=18
d=t.X
s=21
return A.j(A.J(A.p(a.write(b)),d),$async$b4)
case 21:s=22
return A.j(A.J(A.p(a.close()),d),$async$b4)
case 22:p=6
s=20
break
case 18:p=17
b1=o.pop()
p=24
s=27
return A.j(A.J(A.p(a.abort()),t.X),$async$b4)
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
case 8:case 1:return A.u(q,r)
case 2:return A.t(o.at(-1),r)}})
return A.v($async$b4,r)},
e8:function e8(a,b){this.a=a
this.b=b},
dd(a){return A.uS(a)},
uS(a){var s=0,r=A.w(t.gf),q,p=2,o=[],n,m,l,k,j,i,h
var $async$dd=A.x(function(b,c){if(b===1){o.push(c)
s=p}for(;;)switch(s){case 0:if(!("estimate" in a)){q=B.a2
s=1
break}p=4
s=7
return A.j(A.J(A.p(a.estimate()),t.m),$async$dd)
case 7:n=c
m=A.eu(n.quota)
l=A.eu(n.usage)
k=m!=null&&m>=0?m:null
j=l!=null&&l>=0?l:null
q=new A.dl(k,j)
s=1
break
p=2
s=6
break
case 4:p=3
h=o.pop()
q=B.a2
s=1
break
s=6
break
case 3:s=2
break
case 6:case 1:return A.u(q,r)
case 2:return A.t(o.at(-1),r)}})
return A.v($async$dd,r)},
kU(a){return A.ug(a)},
ug(a){var s=0,r=A.w(t.b),q,p=2,o=[],n,m,l
var $async$kU=A.x(function(b,c){if(b===1){o.push(c)
s=p}for(;;)switch(s){case 0:p=4
if(!("persisted" in a)){q=null
s=1
break}s=7
return A.j(A.J(A.p(a.persisted()),t.y),$async$kU)
case 7:n=c
q=n
s=1
break
p=2
s=6
break
case 4:p=3
l=o.pop()
q=null
s=1
break
s=6
break
case 3:s=2
break
case 6:case 1:return A.u(q,r)
case 2:return A.t(o.at(-1),r)}})
return A.v($async$kU,r)},
kT(a){var s,r,q,p,o,n=null
try{s=A.p(a)
r=A.r(s.name)
if(!B.eI.G(0,r))return B.a1
q=null
try{q=A.r(s.message)}catch(p){}o=A.eI(n,n,n,n,n,r,n,n,A.lg(q),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n)
return o}catch(p){return B.a1}},
l0(a,b,c){var s=0,r=A.w(t.fk),q,p,o
var $async$l0=A.x(function(d,e){if(d===1)return A.t(e,r)
for(;;)switch(s){case 0:s=3
return A.j(A.dd(a),$async$l0)
case 3:o=e
if(b<0||c<0)A.d(A.K("APK storage byte counts must be nonnegative",null))
p=o.gaV()
if(o.gaV()!=null)o.gaV()
q=new A.eL(b+c+67108864,p)
s=1
break
case 1:return A.u(q,r)}})
return A.v($async$l0,r)},
uJ(a){var s,r,q
try{s=A.r(A.p(a).name)
r=J.S(s,"QuotaExceededError")||J.S(s,"NS_ERROR_DOM_QUOTA_REACHED")
return r}catch(q){return!1}},
dl:function dl(a,b){this.a=a
this.b=b},
me(a){if(a<0||a>=4294967295)throw A.b(B.ag)},
ca(a){var s=0,r=A.w(t.eh),q,p,o,n,m,l,k,j,i,h,g,f,e,d,c
var $async$ca=A.x(function(b,a0){if(b===1)return A.t(a0,r)
for(;;)switch(s){case 0:s=3
return A.j(a.Z(0),$async$ca)
case 3:c=a0
A.me(c)
if(c<22)throw A.b(B.cT)
p=Math.max(0,c-65557)
s=4
return A.j(A.aI(a,p,c-p),$async$ca)
case 4:o=a0
m=o.length
l=m-22
for(;;){if(!(l>=0)){n=-1
break}if(A.k(o,0,null).getUint32(l,!0)===101010256&&l+22+A.k(o,0,null).getUint16(l+20,!0)===m){n=l
break}--l}if(n<0)throw A.b(B.bm)
k=new Uint8Array(A.V(B.d.bi(o,n)))
j=A.k(k,0,null).getUint16(10,!0)
i=A.k(k,0,null).getUint32(12,!0)
h=A.k(k,0,null).getUint32(16,!0)
if(A.k(k,0,null).getUint16(4,!0)!==0||A.k(k,0,null).getUint16(6,!0)!==0||A.k(k,0,null).getUint16(8,!0)!==j)throw A.b(B.cv)
if(j===65535||i===4294967295||h===4294967295)throw A.b(B.bg)
if(i>67108864||h+i!==p+n)throw A.b(B.bS)
s=h>=24?5:7
break
case 5:s=8
return A.j(A.aI(a,h-24,24),$async$ca)
case 8:g=a0
s=B.a3.fi(B.d.bi(g,8),!0)==="APK Sig Block 42"?9:11
break
case 9:f=A.k(g,0,null).getUint32(0,!0)
if(A.k(g,0,null).getUint32(4,!0)!==0||f<24||f+8>h)throw A.b(B.cE)
e=h-f-8
s=12
return A.j(A.aI(a,e,8),$async$ca)
case 12:d=a0
if(A.k(d,0,null).getUint32(0,!0)!==f||A.k(d,0,null).getUint32(4,!0)!==0)throw A.b(B.bh)
s=10
break
case 11:e=h
case 10:s=6
break
case 7:e=h
case 6:q=new A.eN(h,i,j,k,e)
s=1
break
case 1:return A.u(q,r)}})
return A.v($async$ca,r)},
oy(a){var s,r=a.toUpperCase()
if(!B.e.aa(r,"META-INF/"))return!1
s=B.e.bA(r,9)
return r==="META-INF/MANIFEST.MF"||B.e.aa(s,"SIG-")||B.b.c4(A.i([".SF",".RSA",".DSA",".EC"],t.s),B.e.gjc(r))},
o4(a){var s,r,q,p
for(s=a.length,r=0;r<s;){if(r+4>s){if(B.d.cd(new Uint8Array(a.subarray(r,A.m7(r,null,s))),new A.kn()))return
throw A.b(B.bc)}q=A.k(a,0,null).getUint16(r,!0)
p=A.k(a,0,null).getUint16(r+2,!0)
if(q===1)throw A.b(B.cY)
r+=4+p
if(r>s)throw A.b(B.cQ)}},
te(a){var s,r,q,p,o,n=new A.ct(A.i([],t.a))
for(s=a.length,r=0;q=r+4,q<=s;r=o){p=A.k(a,0,null).getUint16(r,!0)
o=q+A.k(a,0,null).getUint16(r+2,!0)
if(p!==0&&p!==55605)n.l(0,A.D(a,r,o))}return n.bM()},
pC(a,b,c){var s,r,q,p=A.al(t.N,t.I)
for(s=c.length,r=0;r<s;++r){q=c[r]
p.i(0,q.a,q)}return new A.eM(a,b,c,p)},
dm(a6){var s=0,r=A.w(t.as),q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5
var $async$dm=A.x(function(a7,a8){if(a7===1)return A.t(a8,r)
for(;;)switch(s){case 0:s=3
return A.j(A.ca(a6),$async$dm)
case 3:a1=a8
s=4
return A.j(A.aI(a6,a1.a,a1.b),$async$dm)
case 4:a2=a8
a3=A.i([],t.Y)
a4=A.b1(t.N)
a5=A.b1(t.S)
for(p=a1.d,o=a2.length,n=t.L,m=a1.f,l=0,k=0;k<p;++k,l=h){if(l+46>o||A.k(a2,0,null).getUint32(l,!0)!==33639248)throw A.b(B.co)
j=46+A.k(a2,0,null).getUint16(l+28,!0)
i=j+A.k(a2,0,null).getUint16(l+30,!0)
h=l+(i+A.k(a2,0,null).getUint16(l+32,!0))
if(h>o)throw A.b(B.cH)
g=A.D(a2,l,h)
f=A.D(g,46,j)
e=A.k(g,0,null).getUint16(8,!0)
if((e&8257)!==0)A.d(B.cR)
if((e&2048)!==0){n.a(f)
d=new A.hg(!1).ee(f,0,null,!0)}else d=B.b2.bH(f)
if(d.length===0||B.e.G(d,"\x00")||!a4.l(0,d))throw A.b(A.B("Invalid or duplicate APK entry: "+d,null,null))
c=A.k(g,0,null).getUint32(24,!0)
b=A.k(g,0,null).getUint32(20,!0)
a=A.k(g,0,null).getUint32(42,!0)
if(c===4294967295||b===4294967295||a===4294967295||A.k(g,0,null).getUint16(34,!0)!==0)throw A.b(B.c7)
if(!a5.l(0,a)||a+30>m)throw A.b(B.cI)
A.o4(A.D(g,j,i))
a0=A.k(g,0,null).getUint16(10,!0)
j=a0===0
if(!j&&a0!==8)throw A.b(A.B("Unsupported APK ZIP compression: "+a0,null,null))
if(j&&c!==b)throw A.b(B.bG)
B.b.l(a3,new A.ay(d,c,b,A.k(g,0,null).getUint32(16,!0),a0,g,f,a,e))}if(l!==o)throw A.b(B.bB)
q=A.pC(a6,a1,A.lD(a3,t.I))
s=1
break
case 1:return A.u(q,r)}})
return A.v($async$dm,r)},
tJ(a,b){var s,r,q=a.length,p=b.length
if(q!==p)return!1
for(s=0;s<q;++s){r=a[s]
if(!(s<p))return A.a(b,s)
if(r!==b[s])return!1}return!0},
eN:function eN(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.d=c
_.e=d
_.f=e},
ay:function ay(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i},
kn:function kn(){},
d2:function d2(a,b,c){this.a=a
this.b=b
this.c=c},
eM:function eM(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hO:function hO(a,b){this.a=a
this.b=b},
hP:function hP(){},
hQ:function hQ(){},
hT:function hT(a,b,c){this.a=a
this.b=b
this.c=c},
hU:function hU(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
hR:function hR(){},
hS:function hS(){},
ej:function ej(a){this.a=a},
fT:function fT(a,b,c){var _=this
_.e=a
_.b=0
_.c=b
_.a=c},
ax(a,b,c){return new A.Y(a,b,c)},
uf(a){var s
A:{if(a instanceof A.Y){s=a.c
break A}if(a instanceof A.bS){s=a.e
break A}s=null
break A}return s},
ue(a,b,c,d){var s,r,q=null,p=A.aK("sign|identity|backup|restore",!1),o=p.b.test(d+" "+c)
A:{p=a instanceof A.Y
if(p){s=a.a
s=s!=="signing"&&s!=="invalidSigningBackup"}else s=!1
if(s){s=a.b
break A}if(a instanceof A.bS){s=A.i([],t.s)
s=B.b.fq(s," \xb7 ")
break A}if(a instanceof A.h&&!o){s=a.a
break A}if(a instanceof A.bl&&!o){s=a.a
break A}s=q
break A}B:{if(p){p="ApkExportException"
break B}if(a instanceof A.bS){p="ApkStorageAccessException"
break B}if(a instanceof A.h){p="FormatException"
break B}if(a instanceof A.bl){p="StateError"
break B}if(t.G.b(a)){p="RangeError"
break B}if(a instanceof A.aP){p="ArgumentError"
break B}if(t.d0.b(a)){p="UnsupportedError"
break B}if(t.c.b(a)){p="TypeError"
break B}p=A.aM(J.mR(a).a,q)
break B}r=A.eI(q,q,q,q,q,p,q,b,A.lg(s),c,q,q,q,q,q,q,q,d,q,q,q,q,q,q,q,q,q,q)
s=A.uf(a)
p=s==null?q:s.ck(r)
return p==null?r:p},
Y:function Y(a,b,c){this.a=a
this.b=b
this.c=c},
bq(a){var s,r,q,p,o="0123456789abcdef",n=a.length,m=n*2,l=new Uint8Array(m)
for(s=0,r=0;s<n;++s){q=a[s]
p=r+1
if(!(r<m))return A.a(l,r)
l[r]=o.charCodeAt(q>>>4&15)
r=p+1
if(!(p<m))return A.a(l,p)
l[p]=o.charCodeAt(q&15)}return A.bI(l,0,null)},
aQ:function aQ(a){this.a=a},
ch:function ch(){this.a=null},
f6:function f6(){},
f7:function f7(){},
h3:function h3(){},
h4:function h4(a,b,c,d,e){var _=this
_.y=a
_.a=b
_.b=c
_.c=null
_.d=d
_.e=0
_.f=e
_.r=0
_.w=!1},
k1:function k1(a,b){this.a=a
this.b=b},
h5:function h5(){},
h6:function h6(a,b,c,d,e,f){var _=this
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
h7:function h7(){},
h9:function h9(){},
h8:function h8(a,b,c,d,e,f){var _=this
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
bU:function bU(){},
bh:function bh(){},
ck:function ck(a){this.a=a},
cU:function cU(a,b,c){this.a=a
this.b=b
this.$ti=c},
dW:function dW(a,b){this.a=a
this.$ti=b},
dX:function dX(a,b){this.a=a
this.$ti=b},
cn:function cn(){},
bk:function bk(a,b,c,d){var _=this
_.c=a
_.d=b
_.e=null
_.a=c
_.b=d},
c_:function c_(a,b){this.a=a
this.b=b},
fA:function fA(a){this.a=a},
fw:function fw(a){var _=this
_.a=a
_.d=_.c=_.b=$},
fz:function fz(){var _=this
_.a=$
_.b=null
_.e=_.d=_.c=$},
eF:function eF(a){var _=this
_.a=0
_.b=$
_.c=!1
_.d=a},
ip(){var s=A.nm(0),r=new Uint8Array(4),q=t.S
q=new A.fD(s,r,B.A,8,A.cR(8,0,!1,q),A.cR(64,0,!1,q))
q.ae()
return q},
fD:function fD(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=$
_.d=c
_.e=d
_.f=e
_.r=f
_.w=$},
eT:function eT(a){var _=this
_.a=$
_.b=a
_.c=!1
_.d=$},
i0:function i0(a){this.a=a},
i_:function i_(a,b){this.a=a
this.b=b},
eY:function eY(a){var _=this
_.a=a
_.d=_.c=_.b=$},
f5:function f5(a){this.a=a
this.b=$},
nk(a,b){var s=new A.io(new A.fw(new A.fz()),a)
s.c=s.hU(b)
return s},
io:function io(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=$},
eV:function eV(){},
eW:function eW(){},
eX:function eX(){},
fp:function fp(){},
fE:function fE(){},
ij:function ij(){},
ik:function ik(){},
jX:function jX(a){this.a=a},
jY:function jY(){},
mp(a,b){b&=31
return(a&$.af[b])<<b>>>0},
a4(a,b){b&=31
return(B.a.m(a,b)|A.mp(a,32-b))>>>0},
cI(a,b,c,d){b=J.dg(B.d.gP(b),b.byteOffset,b.length)
b.$flags&2&&A.c(b,11)
b.setUint32(c,a,B.i===d)},
a_(a,b,c){a=J.dg(B.d.gP(a),a.byteOffset,a.length)
return a.getUint32(b,B.i===c)},
nm(a){var s=new A.cV()
s.dU(a,null)
return s},
cV:function cV(){this.b=this.a=$},
hk(a){var s,r,q,p=B.a4.I(B.aU.jr(a)),o=p.length
if(o===0||o>512)throw A.b(B.br)
s=$.ae()
for(r=0;r<o;++r){q=p[r]
s=s.n(0,8).dS(0,A.cZ(q))}return s},
hj(a){return A.rO(a)},
rO(a){var s=0,r=A.w(t.A),q,p=2,o=[],n,m,l,k,j,i,h,g,f,e
var $async$hj=A.x(function(b,c){if(b===1){o.push(c)
s=p}for(;;)switch(s){case 0:if(!("subtle" in a)||!("generateKey" in A.p(a.subtle))||!("exportKey" in A.p(a.subtle)))throw A.b(B.z)
p=4
k=t.X
e=A
s=7
return A.j(A.J(A.p(A.p(a.subtle).generateKey({name:"RSASSA-PKCS1-v1_5",modulusLength:2048,publicExponent:new Uint8Array(A.V(A.i([1,0,1],t.t))),hash:"SHA-256"},!0,A.i(["sign","verify"],t.s))),k),$async$hj)
case 7:n=e.p(c)
e=A
s=8
return A.j(A.J(A.p(A.p(a.subtle).exportKey("jwk",A.p(n.privateKey))),k),$async$hj)
case 8:m=e.p(c)
k=A.hk(A.r(m.n))
j=A.hk(A.r(m.e))
i=new A.c_(k,j)
h=A.pB(A.op(k,j,A.hk(A.r(m.d)),A.hk(A.r(m.p)),A.hk(A.r(m.q))),i)
A.oo(h.c,i)
q=h
s=1
break
p=2
s=6
break
case 4:p=3
f=o.pop()
l=A.ab(f)
k=A.ax("signing",null,A.kT(l))
throw A.b(k)
s=6
break
case 3:s=2
break
case 6:case 1:return A.u(q,r)
case 2:return A.t(o.at(-1),r)}})
return A.v($async$hj,r)},
uN(){var s,r=v.G,q=new A.lb(r)
if(typeof q=="function")A.d(A.K("Attempting to rewrap a JS function.",null))
s=function(a,b){return function(c){return a(b,c,arguments.length)}}(A.ru,q)
s[$.mw()]=q
r.onmessage=s
r.postMessage({kind:"ready",protocolVersion:2})},
aX(a,b,c,d,e){return A.rP(a,b,c,d,e)},
rP(a8,a9,b0,b1,b2){var s=0,r=A.w(t.A),q,p=2,o=[],n=[],m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7
var $async$aX=A.x(function(b4,b5){if(b4===1){o.push(b5)
s=p}for(;;)switch(s){case 0:a3=null
if(b2!=null)try{if(B.o.I(b2).length>65536)throw A.b(B.ct)
a3=A.mU(t.d1.a(B.q.ds(b2,null)))}catch(b3){throw A.b(B.J)}b0.$1("openSigningDirectory")
s=3
return A.j(A.eB(a8),$async$aX)
case 3:m=b5
b1.$1(0.001)
b0.$1("openSigningLock")
a=t.m
s=4
return A.j(A.J(A.p(m.getFileHandle("identity.lock",{create:!0})),a),$async$aX)
case 4:a0=b5
if(!("createSyncAccessHandle" in a0))throw A.b(B.z)
b0.$1("acquireSigningLock")
s=5
return A.j(A.eA(a0),$async$aX)
case 5:l=b5
k=!1
p=6
b1.$1(0.002)
b0.$1("openSigningIdentity")
s=9
return A.j(A.J(A.p(m.getFileHandle("identity.json",{create:!0})),a),$async$aX)
case 9:j=b5
if(!("createWritable" in j))throw A.b(B.z)
b0.$1("readSigningIdentity")
s=10
return A.j(A.J(A.p(j.getFile()),a),$async$aX)
case 10:i=b5
h=A.z(i.size)
g=null
s=a3!=null?11:13
break
case 11:g=a3
s=12
break
case 13:s=J.S(h,0)?14:16
break
case 14:b1.$1(0.003)
b0.$1("generateSigningIdentity")
s=17
return A.j(A.hj(a9),$async$aX)
case 17:g=b5
b1.$1(0.004)
s=15
break
case 16:a1=h
if(typeof a1!=="number"){q=a1.bf()
n=[1]
s=7
break}if(a1>65536)throw A.b(B.J)
f=null
p=19
a7=A
s=22
return A.j(A.J(A.p(i.arrayBuffer()),t.h),$async$aX)
case 22:f=a7.lG(b5,0,null)
p=6
s=21
break
case 19:p=18
a4=o.pop()
e=A.ab(a4)
a=A.kT(e)
throw A.b(new A.bS("browser-opfs","readSigningIdentity",a))
s=21
break
case 18:s=6
break
case 21:try{g=A.mU(t.d1.a(B.q.ds(B.R.bH(f),null)))}catch(b3){throw A.b(B.J)}case 15:case 12:s=a3!=null||J.S(h,0)?23:24
break
case 23:d=new Uint8Array(A.V(B.o.I(B.q.bs(g.aE(),null))))
b0.$1("writeSigningIdentity")
s=25
return A.j(A.J(A.p(j.createWritable()),a),$async$aX)
case 25:c=b5
p=27
a=t.X
s=30
return A.j(A.J(A.p(c.write(d)),a),$async$aX)
case 30:s=31
return A.j(A.J(A.p(c.close()),a),$async$aX)
case 31:p=6
s=29
break
case 27:p=26
a5=o.pop()
p=33
s=36
return A.j(A.J(A.p(c.abort()),t.X),$async$aX)
case 36:p=26
s=35
break
case 33:p=32
a6=o.pop()
s=35
break
case 32:s=26
break
case 35:throw a5
s=29
break
case 26:s=6
break
case 29:case 24:k=!0
a=g
q=a
n=[1]
s=7
break
n.push(8)
s=7
break
case 6:n=[2]
case 7:p=2
if(k)b0.$1("closeSigningLock")
try{l.close()}catch(b3){if(k)throw b3}s=n.pop()
break
case 8:case 1:return A.u(q,r)
case 2:return A.t(o.at(-1),r)}})
return A.v($async$aX,r)},
Z(a,b){return A.tI(a,b)},
tI(f1,f2){var s=0,r=A.w(t.H),q,p=2,o=[],n=[],m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0
var $async$Z=A.x(function(f4,f5){if(f4===1){o.push(f5)
s=p}for(;;)A:switch(s){case 0:d6={}
d7=null
d8=null
d9=null
e0=!1
e1=!1
e2=A.p(A.p(f1.navigator).storage)
e3=A.d6(f2.destination)!=null
e4=A.d6(f2.destination)
e5=e4==null?null:A.r(e4.name)
e6=e5==null?"browser-opfs":e5
d6.a=A.r(f2.operation)==="build"?0:65536
d6.b=null
d6.c="preparingSigning"
d6.d="checkBrowser"
m=null
l=null
k=null
j=null
i=new A.kO(d6)
h=new A.kN()
g=new A.kP(d6,h,f1)
p=4
if(!A.ki(f1.isSecureContext)||!("storage" in A.p(f1.navigator))||!("getDirectory" in e2))throw A.b(B.z)
try{l=A.r(A.p(f1.navigator).userAgent)}catch(f3){}try{k=A.r(A.p(f1.navigator).platform)}catch(f3){}s=7
return A.j(A.kU(e2),$async$Z)
case 7:m=f5
A.an(h)
e4=A.aK("^job_[a-zA-Z0-9_]+$",!0)
c1=A.r(f2.jobId)
if(!e4.b.test(c1)||!B.b.G(A.i(["build","backup","restore"],t.s),A.r(f2.operation)))throw A.b(B.a_)
if(A.r(f2.operation)==="restore"&&A.kj(f2.signingBackup)==null)throw A.b(B.J)
s=A.r(f2.operation)==="build"?8:9
break
case 8:f=A.d6(f2.source)
if(f==null)throw A.b(B.y)
s=e3?10:11
break
case 10:e4=A.d6(f2.destination)
e4.toString
d9=new A.hD(e4,i,new A.eJ())
j=d9.c
s=12
return A.j(d9.be(),$async$Z)
case 12:case 11:e4=t.r.a(f2.levelBuffers)
if(e4==null)c2=null
else{e4=t.fS.b(e4)?e4:new A.bw(e4,A.O(e4).h("bw<1,aU>"))
e4=J.pq(e4,0,new A.kH(),t.S)
c2=e4}e=c2==null?0:c2
d6.d="checkOutputSpace"
s=13
return A.j(A.l0(e2,A.z(f.size),e),$async$Z)
case 13:d=f5
d6.a=d.b
d6.b=d.d
case 9:g.$2(0,"preparingSigning")
e4=A.p(f1.crypto)
c1=A.r(f2.operation)==="restore"?A.kj(f2.signingBackup):null
s=14
return A.j(A.aX(e2,e4,i,new A.kI(g),c1),$async$Z)
case 14:c=f5
A.an(h)
if(A.r(f2.operation)!=="build"){a1=A.bq(B.r.I(c.c).a)
e4=A.r(f2.operation)==="backup"?B.q.bs(c.aE(),null):null
f1.postMessage({kind:"done",fingerprint:a1,signingBackup:e4})
n=[1]
s=5
break}b=A.d6(f2.source)
if(b==null||!B.e.b5(A.r(b.name).toLowerCase(),".apk"))throw A.b(B.y)
e4=t.r
c1=e4.a(f2.levelPaths)
if(c1==null)c3=null
else c3=t.dy.b(c1)?c1:new A.bw(c1,A.O(c1).h("bw<1,m>"))
a=c3
e4=e4.a(f2.levelBuffers)
if(e4==null)c4=null
else c4=t.fS.b(e4)?e4:new A.bw(e4,A.O(e4).h("bw<1,aU>"))
a0=c4
e4=!0
if(a!=null)if(a0!=null)if(J.a5(a)===J.a5(a0)){e4=t.dE
e4=e4.a(f2.dex)==null||e4.a(f2.arm32)==null||e4.a(f2.arm64)==null||e4.a(f2.originalCertificate)==null}if(e4)throw A.b(B.a_)
a1=A.al(t.N,t.p)
a2=0
for(;;){e4=a2
c1=J.a5(a)
if(typeof e4!=="number"){q=e4.aG()
n=[1]
s=5
break A}if(!(e4<c1))break
J.ht(a1,J.b_(a,a2),J.b_(a0,a2))
e4=a2
if(typeof e4!=="number"){q=e4.v()
n=[1]
s=5
break A}a2=e4+1}a3=a1
a4=null
a5=null
s=e3?15:17
break
case 15:d8=new A.bg(A.i([],t.aK))
a5=d8
s=16
break
case 17:d6.d="openOutputDirectory"
s=18
return A.j(A.hm(e2),$async$Z)
case 18:a6=f5
a1=t.m
s=19
return A.j(A.J(A.p(a6.getDirectoryHandle(A.r(f2.jobId),{create:!0})),a1),$async$Z)
case 19:a7=f5
d6.d="createOutput"
s=20
return A.j(A.J(A.p(a7.getFileHandle("test.apk",{create:!0})),a1),$async$Z)
case 20:a4=f5
f0=A
s=21
return A.j(A.J(A.p(a4.createSyncAccessHandle()),a1),$async$Z)
case 21:d7=new f0.dj(f5,i,new A.eJ())
j=d7.c
s=22
return A.j(d7.aX(0,0),$async$Z)
case 22:a5=d7
case 16:a1=a5
e4=t.dE
c1=e4.a(f2.dex)
c1.toString
c5=e4.a(f2.arm32)
c5.toString
c6=e4.a(f2.arm64)
c6.toString
e4=e4.a(f2.originalCertificate)
e4.toString
s=23
return A.j(A.ar(new A.dh(b,i),a1,new A.kJ(d6,e2,h),c,h,a3,new A.kK(g,e3),new A.hB(c1,c5,c6,e4)),$async$Z)
case 23:a8=f5
A.an(h)
d6.c="finalizing"
s=e3?24:26
break
case 24:a1=d9
a1.toString
e4=d8
e4.toString
s=27
return A.j(a1.ai(e4,new A.kL(d6,h,f1),h,new A.kM(g)),$async$Z)
case 27:e0=!0
f1.postMessage({kind:"done",savedLocally:!0,outputName:A.r(A.d6(f2.destination).name),reportJson:B.q.bs(a8.aE(),null),fingerprint:A.bq(B.r.I(c.c).a)})
s=25
break
case 26:s=28
return A.j(d7.R(),$async$Z)
case 28:s=29
return A.j(d7.a1(),$async$Z)
case 29:d7=null
d6.d="readCompletedOutput"
s=30
return A.j(A.J(A.p(a4.getFile()),t.m),$async$Z)
case 30:a9=f5
d6.d="allocateOutputName"
s=31
return A.j(A.b4(e2,A.r(b.name)),$async$Z)
case 31:b0=f5
A.an(h)
f1.postMessage({kind:"done",output:a9,outputName:b0,reportJson:B.q.bs(a8.aE(),null),fingerprint:A.bq(B.r.I(c.c).a)})
e0=!0
case 25:n.push(6)
s=5
break
case 4:p=3
e7=o.pop()
b1=A.ab(e7)
b2=d6.c
b3=d6.d
a1=d7
if(a1!=null)a1.iR()
a1=j
c7=a1==null?null:a1.gj2()
b4=c7==null?B.aQ:c7
s=32
return A.j(A.dd(e2),$async$Z)
case 32:b5=f5
b6=A.kT(b1).ck(A.ue(b1,e6,b3,b2)).ck(b4)
a1=d9
a1=a1==null?null:a1.bp()
s=33
return A.j(a1 instanceof A.R?a1:A.fZ(a1,t.H),$async$Z)
case 33:s=d7!=null?34:35
break
case 34:p=37
s=40
return A.j(d7.a1(),$async$Z)
case 40:p=3
s=39
break
case 37:p=36
e8=o.pop()
s=39
break
case 36:s=3
break
case 39:d7=null
case 35:s=!e3&&A.r(f2.operation)==="build"?41:42
break
case 41:s=43
return A.j(A.de(e2,A.r(f2.jobId)),$async$Z)
case 43:e1=!0
case 42:s=44
return A.j(A.dd(e2),$async$Z)
case 44:b7=f5
a1=l
e4=k
c1=e3?"localFile":"browserStorage"
c5=m
c6=b7
c6=c6.gaV()==null?null:c6.gaV()===10737418240
if(c6==null){c6=b5
c6=c6.gaV()==null?null:c6.gaV()===10737418240}c8=d6.a
c8=c8>0?c8:null
c9=b7.gaV()
d0=d6.b
d1=b7.a
d2=b7.b
d3=b5.a
d4=b5.b
b8=b6.ck(A.eI(null,a1,c9,null,null,null,c6,e6,null,null,c1,c5,e4,null,d0,null,c8,null,b7.a,d3,d1,"after_cleanup",b7.b,d4,d2,null,null,null))
if(b1 instanceof A.eG)d5="cancelled"
else if(b1 instanceof A.Y){a1=b1.a
d5=a1}else{if(b1 instanceof A.h)a1="invalidApk"
else{if(!A.uJ(b1))a1=b1 instanceof A.bl&&b1.a==="OPFS write made no progress"
else a1=!0
if(a1)a1="storage"
else a1=b1 instanceof A.bS||B.eJ.G(0,A.kT(b1).c)?"storageAccess":"operationFailed"}d5=a1}b9=d5
a1=b1 instanceof A.Y&&b1.a==="missingLevelSlot"?b1.b:null
e4=B.q.bs(b8.aE(),null)
c1=d6.a
c1=c1>0?c1:null
f1.postMessage({kind:"error",errorCode:b9,detail:a1,diagnosticJson:e4,storageLocation:e6,storageOperation:b3,requiredBytes:c1})
n.push(6)
s=5
break
case 3:n=[2]
case 5:p=2
a1=d9
a1=a1==null?null:a1.bp()
e4=t.H
s=45
return A.j(a1 instanceof A.R?a1:A.fZ(a1,e4),$async$Z)
case 45:p=47
a1=d7
a1=a1==null?null:a1.a1()
s=50
return A.j(a1 instanceof A.R?a1:A.fZ(a1,e4),$async$Z)
case 50:p=2
s=49
break
case 47:p=46
e9=o.pop()
s=49
break
case 46:s=2
break
case 49:a1=d8
a1=a1==null?null:a1.a1()
s=51
return A.j(a1 instanceof A.R?a1:A.fZ(a1,e4),$async$Z)
case 51:s=!e0&&!e1&&!e3&&A.r(f2.operation)==="build"?52:53
break
case 52:s=54
return A.j(A.de(e2,A.r(f2.jobId)),$async$Z)
case 54:case 53:$.hh=!1
$.kg=null
$.hi=!1
$.ev=null
s=n.pop()
break
case 6:case 1:return A.u(q,r)
case 2:return A.t(o.at(-1),r)}})
return A.v($async$Z,r)},
lb:function lb(a){this.a=a},
kO:function kO(a){this.a=a},
kN:function kN(){},
kP:function kP(a,b,c){this.a=a
this.b=b
this.c=c},
kH:function kH(){},
kI:function kI(a){this.a=a},
kJ:function kJ(a,b,c){this.a=a
this.b=b
this.c=c},
kK:function kK(a,b){this.a=a
this.b=b},
kM:function kM(a){this.a=a},
kL:function kL(a,b,c){this.a=a
this.b=b
this.c=c},
oI(a){return v.mangledGlobalNames[a]},
pT(a,b,c,d,e,f){var s=a[b](c)
return s},
uq(a,b,c,d,e,f,g,h){var s,r,q,p,o=g-3*h
if(o<0||o>h)throw A.b(A.av("Stream split does not add up"))
for(s=0;s<4;++s){r=c[s]
q=d[s]
p=s===3?o:h
A.os(a,b,r,q,e,f+s*h,p)}},
rs(){var s,r,q=new Uint8Array(2048)
for(s=1;s<2048;++s){r=B.a.gC(s)
if(!(s<2048))return A.a(q,s)
q[s]=r-1}return q},
df(a){return B.a.gC(a)-1},
ux(a){var s=A.mj(a.dI(a.gj(0)).fH(),1)
return s},
mj(a,b){var s=A.rh(a,b)
return s},
rh(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=b&65535,e=b>>>16,d=a.length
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
mk(a,b){var s,r,q,p=a.length
if(p>=32)return A.rA(a,b)
b^=4294967295
for(s=p,r=0;s>=8;){q=r+1
if(!(r<p))return A.a(a,r)
b=B.p[(b^a[r])&255]^b>>>8
r=q+1
if(!(q<p))return A.a(a,q)
b=B.p[(b^a[q])&255]^b>>>8
q=r+1
if(!(r<p))return A.a(a,r)
b=B.p[(b^a[r])&255]^b>>>8
r=q+1
if(!(q<p))return A.a(a,q)
b=B.p[(b^a[q])&255]^b>>>8
q=r+1
if(!(r<p))return A.a(a,r)
b=B.p[(b^a[r])&255]^b>>>8
r=q+1
if(!(q<p))return A.a(a,q)
b=B.p[(b^a[q])&255]^b>>>8
q=r+1
if(!(r<p))return A.a(a,r)
b=B.p[(b^a[r])&255]^b>>>8
r=q+1
if(!(q<p))return A.a(a,q)
b=B.p[(b^a[q])&255]^b>>>8
s-=8}if(s>0)do{q=r+1
if(!(r<p))return A.a(a,r)
b=B.p[(b^a[r])&255]^b>>>8
if(--s,s>0){r=q
continue}else break}while(!0)
return(b^4294967295)>>>0},
rt(a){var s,r,q,p,o,n,m,l=new Uint32Array(8192)
for(s=0;s<256;++s){r=a[s]
if(!(s<8192))return A.a(l,s)
l[s]=r}for(q=1;q<32;++q)for(r=(q-1)*256,p=q*256,s=0;s<256;++s){o=r+s
if(!(o>=0&&o<8192))return A.a(l,o)
n=l[o]
o=p+s
m=l[n&255]
if(!(o<8192))return A.a(l,o)
l[o]=(n>>>8^m)>>>0}return l},
rA(c8,c9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7=$.om
if(c7==null)c7=$.om=A.rt(B.p)
s=c8.length
r=J.dg(B.d.gP(c8),c8.byteOffset,s)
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
hn(a,b){var s,r,q,p,o,n,m,l
if(b<0)throw A.b(A.b6(b,"index",null))
s=B.b.gbx(A.bu(a,"\\","/").split("/"))
if(B.e.b5(s.toLowerCase(),".apk"))s=B.e.a6(s,0,s.length-4)
r=A.aK('[<>:"/\\\\|?*\\x00-\\x1f]',!0)
r=A.bu(s,r,"_")
q=A.aK("[. ]+$",!0)
A.qa(0,0,r.length,"startIndex")
s=A.v0(r,q,"",0)
if(s.length===0)s="game"
p=b===0?"level_test_":"level_test_"+b+"_"
o=247-B.o.I(p).length-4
n=new A.bm("")
for(r=new A.fB(s),m=0;r.u();){l=A.W(r.d)
m+=B.o.I(l).length
if(m>o)break
n.a+=l}return p+n.k(0)+".apk"},
uV(a,b){var s=b&31
return(a<<s|B.a.b1(a,32-s))>>>0},
up(a,b){var s,r,q,p
if(a===0)return $.ae()
s=b.length
if(s===1){if(0>=s)return A.a(b,0)
r=A.cZ(b[0])}else{r=A.cZ(0)
for(q=0;q<s;++q){p=s-q-1
if(!(p>=0))return A.a(b,p)
r=r.dS(0,A.cZ(b[p]).n(0,8*q))}}s=r.J(0,$.ae())
if(s!==0){s=r.gC(0)
p=$.ak()
r=r.bR(0,p.n(0,s).ah(0,p))}return r},
us(a){var s,r,q,p,o,n=$.ae(),m=a.J(0,n)
if(m===0)return new Uint8Array(A.V(A.i([0],t.t)))
if(a.J(0,n)>0){s=B.a.m(a.gC(0)+7,3)
n=a.ap(0,(s-1)*8)
m=$.pg()
n=n.bR(0,m).J(0,m)
r=n===0?1:0}else{s=B.a.m(a.gC(0)+8,3)
r=0}q=s+r
p=new Uint8Array(q)
for(o=0;o<s;++o){n=q-o-1
m=a.bR(0,$.pd()).cs(0)
if(!(n>=0&&n<q))return A.a(p,n)
p[n]=m
a=a.ap(0,8)}return p}},B={}
var w=[A,J,B]
var $={}
A.lz.prototype={}
J.fe.prototype={
a3(a,b){return a===b},
gL(a){return A.dV(a)},
k(a){return"Instance of '"+A.fy(a)+"'"},
gX(a){return A.br(A.ma(this))}}
J.fg.prototype={
k(a){return String(a)},
gL(a){return a?519018:218159},
gX(a){return A.br(t.y)},
$iN:1,
$iy:1}
J.dF.prototype={
a3(a,b){return null==b},
k(a){return"null"},
gL(a){return 0},
$iN:1}
J.dH.prototype={$ia0:1}
J.bW.prototype={
gL(a){return 0},
gX(a){return B.eR},
k(a){return String(a)}}
J.fx.prototype={}
J.c2.prototype={}
J.bz.prototype={
k(a){var s=a[$.oN()]
if(s==null)s=a[$.mw()]
if(s==null)return this.h_(a)
return"JavaScript function for "+J.bQ(s)},
$ici:1}
J.cO.prototype={
gL(a){return 0},
k(a){return String(a)}}
J.cP.prototype={
gL(a){return 0},
k(a){return String(a)}}
J.G.prototype={
l(a,b){A.O(a).c.a(b)
a.$flags&1&&A.c(a,29)
a.push(b)},
dz(a,b,c){var s
A.O(a).c.a(c)
a.$flags&1&&A.c(a,"insert",2)
s=a.length
if(b>s)throw A.b(A.nl(b,null))
a.splice(b,0,c)},
b4(a,b){var s
A.O(a).h("l<1>").a(b)
a.$flags&1&&A.c(a,"addAll",2)
if(Array.isArray(b)){this.hc(a,b)
return}for(s=J.bv(b);s.u();)a.push(s.gD())},
hc(a,b){var s,r
t.gn.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.b(A.aA(a))
for(r=0;r<s;++r)a.push(b[r])},
dn(a){a.$flags&1&&A.c(a,"clear","clear")
a.length=0},
fq(a,b){var s,r=A.cR(a.length,"",!1,t.N)
for(s=0;s<a.length;++s)this.i(r,s,A.H(a[s]))
return r.join(b)},
bw(a){return this.fq(a,"")},
dL(a,b){return A.cq(a,0,A.eC(b,"count",t.S),A.O(a).c)},
aI(a,b){return A.cq(a,b,null,A.O(a).c)},
bv(a,b,c,d){var s,r,q
d.a(b)
A.O(a).O(d).h("1(1,2)").a(c)
s=a.length
for(r=b,q=0;q<s;++q){r=c.$2(r,a[q])
if(a.length!==s)throw A.b(A.aA(a))}return r},
a2(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
gba(a){if(a.length>0)return a[0]
throw A.b(A.dD())},
gbx(a){var s=a.length
if(s>0)return a[s-1]
throw A.b(A.dD())},
gaO(a){var s=a.length
if(s===1){if(0>=s)return A.a(a,0)
return a[0]}if(s===0)throw A.b(A.dD())
throw A.b(A.n6())},
fD(a,b,c){a.$flags&1&&A.c(a,18)
A.aF(b,c,a.length)
a.splice(b,c-b)},
F(a,b,c,d,e){var s,r,q,p,o
A.O(a).h("l<1>").a(d)
a.$flags&2&&A.c(a,5)
A.aF(b,c,a.length)
s=c-b
if(s===0)return
A.aE(e,"skipCount")
if(t.j.b(d)){r=d
q=e}else{r=J.hw(d,e).by(0,!1)
q=0}p=J.be(r)
if(q+s>p.gj(r))throw A.b(A.n5())
if(q<b)for(o=s-1;o>=0;--o)a[b+o]=p.q(r,q+o)
else for(o=0;o<s;++o)a[b+o]=p.q(r,q+o)},
H(a,b,c,d){return this.F(a,b,c,d,0)},
N(a,b,c,d){var s,r,q=A.O(a)
q.h("1?").a(d)
a.$flags&2&&A.c(a,"fillRange")
A.aF(b,c,a.length)
s=d==null?q.c.a(d):d
for(r=b;r<c;++r)a[r]=s},
cr(a,b,c,d){var s,r,q,p,o,n,m=this
A.O(a).h("l<1>").a(d)
a.$flags&1&&A.c(a,"replaceRange","remove from or add to")
A.aF(b,c,a.length)
if(!t.O.b(d))d=J.px(d)
s=c-b
r=J.a5(d)
q=b+r
p=a.length
if(s>=r){o=s-r
n=p-o
m.H(a,b,q,d)
if(o!==0){m.F(a,q,n,a,c)
m.sj(a,n)}}else{n=p+(r-s)
a.length=n
m.F(a,q,n,a,c)
m.H(a,b,q,d)}},
c4(a,b){var s,r
A.O(a).h("y(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.b(A.aA(a))}return!1},
cd(a,b){var s,r
A.O(a).h("y(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.b(A.aA(a))}return!0},
bg(a,b){var s,r,q,p,o,n=A.O(a)
n.h("f(1,1)?").a(b)
a.$flags&2&&A.c(a,"sort")
s=a.length
if(s<2)return
if(b==null)b=J.rW()
if(s===2){r=a[0]
q=a[1]
n=b.$2(r,q)
if(typeof n!=="number")return n.bf()
if(n>0){a[0]=q
a[1]=r}return}p=0
if(n.c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.db(b,2))
if(p>0)this.is(a,p)},
is(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
G(a,b){var s
for(s=0;s<a.length;++s)if(J.S(a[s],b))return!0
return!1},
gT(a){return a.length===0},
gaR(a){return a.length!==0},
k(a){return A.i5(a,"[","]")},
by(a,b){var s=A.i(a.slice(0),A.O(a))
return s},
fG(a){return this.by(a,!0)},
gE(a){return new J.cd(a,a.length,A.O(a).h("cd<1>"))},
gL(a){return A.dV(a)},
gj(a){return a.length},
sj(a,b){a.$flags&1&&A.c(a,"set length","change the length of")
if(b<0)throw A.b(A.ad(b,0,null,"newLength",null))
if(b>a.length)A.O(a).c.a(null)
a.length=b},
q(a,b){if(!(b>=0&&b<a.length))throw A.b(A.kZ(a,b))
return a[b]},
i(a,b,c){A.O(a).c.a(c)
a.$flags&2&&A.c(a)
if(!(b>=0&&b<a.length))throw A.b(A.kZ(a,b))
a[b]=c},
gX(a){return A.br(A.O(a))},
$ias:1,
$io:1,
$il:1,
$in:1}
J.ff.prototype={
jG(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.fy(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.i7.prototype={}
J.cd.prototype={
gD(){var s=this.d
return s==null?this.$ti.c.a(s):s},
u(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.a1(q)
throw A.b(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iL:1}
J.cj.prototype={
J(a,b){var s
A.o2(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=this.gdC(b)
if(this.gdC(a)===s)return 0
if(this.gdC(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gdC(a){return a===0?1/a<0:a<0},
cs(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.b(A.c3(""+a+".toInt()"))},
iS(a){var s,r
if(a>=0){if(a<=2147483647){s=a|0
return a===s?s:s+1}}else if(a>=-2147483648)return a|0
r=Math.ceil(a)
if(isFinite(r))return r
throw A.b(A.c3(""+a+".ceil()"))},
jg(a){var s,r
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){s=a|0
return a===s?s:s-1}r=Math.floor(a)
if(isFinite(r))return r
throw A.b(A.c3(""+a+".floor()"))},
am(a,b){var s,r,q,p,o
if(b<2||b>36)throw A.b(A.ad(b,2,36,"radix",null))
s=a.toString(b)
r=s.length
q=r-1
if(!(q>=0))return A.a(s,q)
if(s.charCodeAt(q)!==41)return s
p=/^([\da-z]+)(?:\.([\da-z]+))?\(e\+(\d+)\)$/.exec(s)
if(p==null)A.d(A.c3("Unexpected toString result: "+s))
r=p.length
if(1>=r)return A.a(p,1)
s=p[1]
if(3>=r)return A.a(p,3)
o=+p[3]
r=p[2]
if(r!=null){s+=r
o-=r.length}return s+B.e.U("0",o)},
k(a){if(a===0&&1/a<0)return"-0.0"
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
V(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.f4(a,b)},
p(a,b){return(a|0)===a?a/b|0:this.f4(a,b)},
f4(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.b(A.c3("Result of truncating division is "+A.H(s)+": "+A.H(a)+" ~/ "+b))},
n(a,b){if(b<0)throw A.b(A.c8(b))
return b>31?0:a<<b>>>0},
A(a,b){return b>31?0:a<<b>>>0},
ap(a,b){var s
if(b<0)throw A.b(A.c8(b))
if(a>0)s=this.b9(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
m(a,b){var s
if(a>0)s=this.b9(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
b1(a,b){if(0>b)throw A.b(A.c8(b))
return this.b9(a,b)},
b9(a,b){return b>31?0:a>>>b},
ag(a,b){if(b<0)throw A.b(A.c8(b))
return this.bn(a,b)},
bn(a,b){if(b>31)return 0
return a>>>b},
bf(a,b){return a>b},
aF(a,b){return a>=b},
gX(a){return A.br(t.o)},
$iaJ:1,
$iA:1,
$iaO:1}
J.dE.prototype={
gC(a){var s,r=a<0?-a-1:a,q=r
for(s=32;q>=4294967296;){q=this.p(q,4294967296)
s+=32}return s-Math.clz32(q)},
gX(a){return A.br(t.S)},
$iN:1,
$if:1}
J.fh.prototype={
gX(a){return A.br(t.i)},
$iN:1}
J.by.prototype={
dk(a,b,c){var s=b.length
if(c>s)throw A.b(A.ad(c,0,s,null,null))
return new A.hb(b,a,c)},
fa(a,b){return this.dk(a,b,0)},
v(a,b){return a+b},
b5(a,b){var s,r
A.r(b)
s=b.length
r=a.length
if(s>r)return!1
return b===this.bA(a,r-s)},
cr(a,b,c,d){var s=A.aF(b,c,a.length)
return A.oF(a,b,s,d)},
aa(a,b){var s=b.length
if(s>a.length)return!1
return b===a.substring(0,s)},
a6(a,b,c){return a.substring(b,A.aF(b,c,a.length))},
bA(a,b){return this.a6(a,b,null)},
fI(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(0>=o)return A.a(p,0)
if(p.charCodeAt(0)===133){s=J.pU(p,1)
if(s===o)return""}else s=0
r=o-1
if(!(r>=0))return A.a(p,r)
q=p.charCodeAt(r)===133?J.pV(p,r):o
if(s===0&&q===o)return p
return p.substring(s,q)},
U(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.b(B.b3)
for(s=a,r="";;){if((b&1)===1)r=s+r
b=b>>>1
if(b===0)break
s+=s}return r},
dH(a,b,c){var s=b-a.length
if(s<=0)return a
return this.U(c,s)+a},
G(a,b){return A.uX(a,b,0)},
J(a,b){var s
A.r(b)
if(a===b)s=0
else s=a<b?-1:1
return s},
k(a){return a},
gL(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
gX(a){return A.br(t.N)},
gj(a){return a.length},
$ias:1,
$iN:1,
$iaJ:1,
$iii:1,
$im:1}
A.ct.prototype={
l(a,b){var s
t.L.a(b)
s=t.p.b(b)?b:new Uint8Array(A.V(b))
B.b.l(this.b,s)
this.a=this.a+s.length},
c3(a){var s=new Uint8Array(1)
s[0]=a
B.b.l(this.b,s);++this.a},
bM(){var s,r,q,p,o,n,m,l=this,k=l.a
if(k===0)return $.p3()
s=l.b
r=s.length
if(r===1){if(0>=r)return A.a(s,0)
q=s[0]
l.a=0
B.b.dn(s)
return q}q=new Uint8Array(k)
for(p=0,o=0;o<s.length;s.length===r||(0,A.a1)(s),++o,p=m){n=s[o]
m=p+n.length
B.d.H(q,p,m,n)}l.a=0
B.b.dn(s)
return q},
gj(a){return this.a}}
A.c6.prototype={
gE(a){return new A.dt(J.bv(this.gb2()),A.q(this).h("dt<1,2>"))},
gj(a){return J.a5(this.gb2())},
gT(a){return J.mQ(this.gb2())},
gaR(a){return J.pr(this.gb2())},
aI(a,b){var s=A.q(this)
return A.n0(J.hw(this.gb2(),b),s.c,s.y[1])},
a2(a,b){return A.q(this).y[1].a(J.hv(this.gb2(),b))},
k(a){return J.bQ(this.gb2())}}
A.dt.prototype={
u(){return this.a.u()},
gD(){return this.$ti.y[1].a(this.a.gD())},
$iL:1}
A.ce.prototype={
gb2(){return this.a}}
A.e9.prototype={$io:1}
A.e7.prototype={
q(a,b){return this.$ti.y[1].a(J.b_(this.a,b))},
i(a,b,c){var s=this.$ti
J.ht(this.a,b,s.c.a(s.y[1].a(c)))},
F(a,b,c,d,e){var s=this.$ti
J.pu(this.a,b,c,A.n0(s.h("l<2>").a(d),s.y[1],s.c),e)},
H(a,b,c,d){return this.F(0,b,c,d,0)},
$io:1,
$in:1}
A.bw.prototype={
gb2(){return this.a}}
A.cQ.prototype={
k(a){return"LateInitializationError: "+this.a}}
A.iq.prototype={}
A.o.prototype={}
A.ac.prototype={
gE(a){var s=this
return new A.bD(s,s.gj(s),A.q(s).h("bD<ac.E>"))},
gT(a){return this.gj(this)===0},
bw(a){var s,r,q=this,p=q.gj(q)
for(s=0,r="";s<p;++s){r+=A.H(q.a2(0,s))
if(p!==q.gj(q))throw A.b(A.aA(q))}return r.charCodeAt(0)==0?r:r},
ft(a,b,c){var s=A.q(this)
return new A.aD(this,s.O(c).h("1(ac.E)").a(b),s.h("@<ac.E>").O(c).h("aD<1,2>"))},
aI(a,b){return A.cq(this,b,null,A.q(this).h("ac.E"))},
dL(a,b){return A.cq(this,0,A.eC(b,"count",t.S),A.q(this).h("ac.E"))},
jF(a){var s,r=this,q=A.pY(A.q(r).h("ac.E"))
for(s=0;s<r.gj(r);++s)q.l(0,r.a2(0,s))
return q}}
A.cp.prototype={
h6(a,b,c,d){var s,r=this.b
A.aE(r,"start")
s=this.c
if(s!=null){A.aE(s,"end")
if(r>s)throw A.b(A.ad(r,0,s,"start",null))}},
ghI(){var s=J.a5(this.a),r=this.c
if(r==null||r>s)return s
return r},
giD(){var s=J.a5(this.a),r=this.b
if(r>s)return s
return r},
gj(a){var s,r=J.a5(this.a),q=this.b
if(q>=r)return 0
s=this.c
if(s==null||s>=r)return r-q
return s-q},
a2(a,b){var s=this,r=s.giD()+b
if(b<0||r>=s.ghI())throw A.b(A.i4(b,s.gj(0),s,"index"))
return J.hv(s.a,r)},
aI(a,b){var s,r,q=this
A.aE(b,"count")
s=q.b+b
r=q.c
if(r!=null&&s>=r)return new A.dx(q.$ti.h("dx<1>"))
return A.cq(q.a,s,r,q.$ti.c)},
by(a,b){var s,r,q,p=this,o=p.b,n=p.a,m=J.be(n),l=m.gj(n),k=p.c
if(k!=null&&k<l)l=k
s=l-o
if(s<=0){n=p.$ti.c
return b?J.n7(0,n):J.i6(0,n)}r=A.cR(s,m.a2(n,o),b,p.$ti.c)
for(q=1;q<s;++q){B.b.i(r,q,m.a2(n,o+q))
if(m.gj(n)<l)throw A.b(A.aA(p))}return r}}
A.bD.prototype={
gD(){var s=this.d
return s==null?this.$ti.c.a(s):s},
u(){var s,r=this,q=r.a,p=J.be(q),o=p.gj(q)
if(r.b!==o)throw A.b(A.aA(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.a2(q,s);++r.c
return!0},
$iL:1}
A.bE.prototype={
gE(a){return new A.dM(J.bv(this.a),this.b,A.q(this).h("dM<1,2>"))},
gj(a){return J.a5(this.a)},
gT(a){return J.mQ(this.a)},
a2(a,b){return this.b.$1(J.hv(this.a,b))}}
A.dw.prototype={$io:1}
A.dM.prototype={
u(){var s=this,r=s.b
if(r.u()){s.a=s.c.$1(r.gD())
return!0}s.a=null
return!1},
gD(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iL:1}
A.aD.prototype={
gj(a){return J.a5(this.a)},
a2(a,b){return this.b.$1(J.hv(this.a,b))}}
A.am.prototype={
gE(a){return new A.cr(J.bv(this.a),this.b,this.$ti.h("cr<1>"))}}
A.cr.prototype={
u(){var s,r
for(s=this.a,r=this.b;s.u();)if(r.$1(s.gD()))return!0
return!1},
gD(){return this.a.gD()},
$iL:1}
A.dA.prototype={
gE(a){return new A.dB(J.bv(this.a),this.b,B.a5,this.$ti.h("dB<1,2>"))}}
A.dB.prototype={
gD(){var s=this.d
return s==null?this.$ti.y[1].a(s):s},
u(){var s,r,q=this,p=q.c
if(p==null)return!1
for(s=q.a,r=q.b;!p.u();){q.d=null
if(s.u()){q.c=null
p=J.bv(r.$1(s.gD()))
q.c=p}else return!1}q.d=q.c.gD()
return!0},
$iL:1}
A.bH.prototype={
aI(a,b){A.hX(b,"count",t.S)
A.aE(b,"count")
return new A.bH(this.a,this.b+b,A.q(this).h("bH<1>"))},
gE(a){var s=this.a
return new A.e0(s.gE(s),this.b,A.q(this).h("e0<1>"))}}
A.cM.prototype={
gj(a){var s=this.a,r=s.gj(s)-this.b
if(r>=0)return r
return 0},
aI(a,b){A.hX(b,"count",t.S)
A.aE(b,"count")
return new A.cM(this.a,this.b+b,this.$ti)},
$io:1}
A.e0.prototype={
u(){var s,r
for(s=this.a,r=0;r<this.b;++r)s.u()
this.b=0
return s.u()},
gD(){return this.a.gD()},
$iL:1}
A.dx.prototype={
gE(a){return B.a5},
gT(a){return!0},
gj(a){return 0},
a2(a,b){throw A.b(A.ad(b,0,0,"index",null))},
aI(a,b){A.aE(b,"count")
return this}}
A.dy.prototype={
u(){return!1},
gD(){throw A.b(A.dD())},
$iL:1}
A.aB.prototype={}
A.c0.prototype={
gj(a){return J.a5(this.a)},
a2(a,b){var s=this.a,r=J.be(s)
return r.a2(s,r.gj(s)-1-b)}}
A.et.prototype={}
A.a3.prototype={$r:"+(1,2)",$s:1}
A.bN.prototype={$r:"+mode,size(1,2)",$s:2}
A.ei.prototype={$r:"+(1,2,3,4)",$s:3}
A.du.prototype={
gT(a){return this.gj(this)===0},
k(a){return A.lE(this)},
gcc(){return new A.d5(this.jd(),A.q(this).h("d5<aC<1,2>>"))},
jd(){var s=this
return function(){var r=0,q=1,p=[],o,n,m,l,k
return function $async$gcc(a,b,c){if(b===1){p.push(c)
r=q}for(;;)switch(r){case 0:o=s.gaS(),o=o.gE(o),n=A.q(s),m=n.y[1],n=n.h("aC<1,2>")
case 2:if(!o.u()){r=3
break}l=o.gD()
k=s.q(0,l)
r=4
return a.b=new A.aC(l,k==null?m.a(k):k,n),1
case 4:r=2
break
case 3:return 0
case 1:return a.c=p.at(-1),3}}}},
$ib8:1}
A.cf.prototype={
gj(a){return this.b.length},
geC(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
ac(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
q(a,b){if(!this.ac(b))return null
return this.b[this.a[b]]},
bb(a,b){var s,r,q,p
this.$ti.h("~(1,2)").a(b)
s=this.geC()
r=this.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])},
gaS(){return new A.ea(this.geC(),this.$ti.h("ea<1>"))}}
A.ea.prototype={
gj(a){return this.a.length},
gT(a){return 0===this.a.length},
gaR(a){return 0!==this.a.length},
gE(a){var s=this.a
return new A.cx(s,s.length,this.$ti.h("cx<1>"))}}
A.cx.prototype={
gD(){var s=this.d
return s==null?this.$ti.c.a(s):s},
u(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$iL:1}
A.dv.prototype={}
A.cg.prototype={
gj(a){return this.b},
gT(a){return this.b===0},
gaR(a){return this.b!==0},
gE(a){var s,r=this,q=r.$keys
if(q==null){q=Object.keys(r.a)
r.$keys=q}s=q
return new A.cx(s,s.length,r.$ti.h("cx<1>"))},
G(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.il.prototype={
$0(){return B.w.jg(1000*this.a.now())},
$S:4}
A.dZ.prototype={}
A.it.prototype={
aN(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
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
A.dT.prototype={
k(a){return"Null check operator used on a null value"}}
A.fi.prototype={
k(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.fJ.prototype={
k(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.ih.prototype={
k(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.dz.prototype={}
A.el.prototype={
k(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$ic1:1}
A.bV.prototype={
k(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.oJ(r==null?"unknown":r)+"'"},
gX(a){var s=A.mh(this)
return A.br(s==null?A.aN(this):s)},
$ici:1,
gjN(){return this},
$C:"$1",
$R:1,
$D:null}
A.f_.prototype={$C:"$0",$R:0}
A.f0.prototype={$C:"$2",$R:2}
A.fH.prototype={}
A.fF.prototype={
k(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.oJ(s)+"'"}}
A.cL.prototype={
a3(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.cL))return!1
return this.$_target===b.$_target&&this.a===b.a},
gL(a){return(A.mo(this.a)^A.dV(this.$_target))>>>0},
k(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.fy(this.a)+"'")}}
A.fC.prototype={
k(a){return"RuntimeError: "+this.a}}
A.bA.prototype={
gj(a){return this.a},
gT(a){return this.a===0},
gaS(){return new A.aS(this,A.q(this).h("aS<1>"))},
gcc(){return new A.a7(this,A.q(this).h("a7<1,2>"))},
ac(a){var s,r
if(typeof a=="string"){s=this.b
if(s==null)return!1
return s[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){r=this.c
if(r==null)return!1
return r[a]!=null}else return this.jk(a)},
jk(a){var s=this.d
if(s==null)return!1
return this.dA(this.ev(s,a),a)>=0},
b4(a,b){A.q(this).h("b8<1,2>").a(b).bb(0,new A.i8(this))},
q(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.jl(b)},
jl(a){var s,r,q=this.d
if(q==null)return null
s=this.ev(q,a)
r=this.dA(s,a)
if(r<0)return null
return s[r].b},
i(a,b,c){var s,r,q=this,p=A.q(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"){s=q.b
q.e1(s==null?q.b=q.d1():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=q.c
q.e1(r==null?q.c=q.d1():r,b,c)}else q.jm(b,c)},
jm(a,b){var s,r,q,p,o=this,n=A.q(o)
n.c.a(a)
n.y[1].a(b)
s=o.d
if(s==null)s=o.d=o.d1()
r=o.fm(a)
q=s[r]
if(q==null)s[r]=[o.d2(a,b)]
else{p=o.dA(q,a)
if(p>=0)q[p].b=b
else q.push(o.d2(a,b))}},
fB(a,b){var s,r,q=this,p=A.q(q)
p.c.a(a)
p.h("2()").a(b)
if(q.ac(a)){s=q.q(0,a)
return s==null?p.y[1].a(s):s}r=b.$0()
q.i(0,a,r)
return r},
fC(a,b){var s=this.ir(this.b,b)
return s},
bb(a,b){var s,r,q=this
A.q(q).h("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.b(A.aA(q))
s=s.c}},
e1(a,b,c){var s,r=A.q(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.d2(b,c)
else s.b=c},
ir(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.iH(s)
delete a[b]
return s.b},
eF(){this.r=this.r+1&1073741823},
d2(a,b){var s=this,r=A.q(s),q=new A.ia(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else{r=s.f
r.toString
q.d=r
s.f=r.c=q}++s.a
s.eF()
return q},
iH(a){var s=this,r=a.d,q=a.c
if(r==null)s.e=q
else r.c=q
if(q==null)s.f=r
else q.d=r;--s.a
s.eF()},
fm(a){return J.bf(a)&1073741823},
ev(a,b){return a[this.fm(b)]},
dA(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.S(a[r].a,b))return r
return-1},
k(a){return A.lE(this)},
d1(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$inc:1}
A.i8.prototype={
$2(a,b){var s=this.a,r=A.q(s)
s.i(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.q(this.a).h("~(1,2)")}}
A.ia.prototype={}
A.aS.prototype={
gj(a){return this.a.a},
gT(a){return this.a.a===0},
gE(a){var s=this.a
return new A.bB(s,s.r,s.e,this.$ti.h("bB<1>"))}}
A.bB.prototype={
gD(){return this.d},
u(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.b(A.aA(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iL:1}
A.dL.prototype={
gj(a){return this.a.a},
gT(a){return this.a.a===0},
gE(a){var s=this.a
return new A.bC(s,s.r,s.e,this.$ti.h("bC<1>"))}}
A.bC.prototype={
gD(){return this.d},
u(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.b(A.aA(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$iL:1}
A.a7.prototype={
gj(a){return this.a.a},
gT(a){return this.a.a===0},
gE(a){var s=this.a
return new A.dK(s,s.r,s.e,this.$ti.h("dK<1,2>"))}}
A.dK.prototype={
gD(){var s=this.d
s.toString
return s},
u(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.b(A.aA(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.aC(s.a,s.b,r.$ti.h("aC<1,2>"))
r.c=s.c
return!0}},
$iL:1}
A.l5.prototype={
$1(a){return this.a(a)},
$S:10}
A.l6.prototype={
$2(a,b){return this.a(a,b)},
$S:42}
A.l7.prototype={
$1(a){return this.a(A.r(a))},
$S:27}
A.bp.prototype={
gX(a){return A.br(this.ew())},
ew(){return A.uu(this.$r,this.cZ())},
k(a){return this.f6(!1)},
f6(a){var s,r,q,p,o,n=this.hM(),m=this.cZ(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.a(m,q)
o=m[q]
l=a?l+A.nh(o):l+A.H(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
hM(){var s,r=this.$s
while($.k2.length<=r)B.b.l($.k2,null)
s=$.k2[r]
if(s==null){s=this.hq()
B.b.i($.k2,r,s)}return s},
hq(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=t.K,j=J.cN(l,k)
for(s=0;s<l;++s)j[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.b.i(j,q,r[s])}}return A.lD(j,k)}}
A.cB.prototype={
cZ(){return[this.a,this.b]},
a3(a,b){if(b==null)return!1
return b instanceof A.cB&&this.$s===b.$s&&J.S(this.a,b.a)&&J.S(this.b,b.b)},
gL(a){return A.lH(this.$s,this.a,this.b,B.t)}}
A.d3.prototype={
cZ(){return this.a},
a3(a,b){if(b==null)return!1
return b instanceof A.d3&&this.$s===b.$s&&A.r1(this.a,b.a)},
gL(a){return A.lH(this.$s,A.ne(this.a),B.t,B.t)}}
A.dG.prototype={
k(a){return"RegExp/"+this.a+"/"+this.b.flags},
geH(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.n9(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
ci(a){var s=this.b.exec(a)
if(s==null)return null
return new A.ec(s)},
dk(a,b,c){var s=b.length
if(c>s)throw A.b(A.ad(c,0,s,null,null))
return new A.fP(this,b,c)},
fa(a,b){return this.dk(0,b,0)},
es(a,b){var s,r=this.geH()
if(r==null)r=A.d7(r)
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.ec(s)},
$iii:1,
$iqb:1}
A.ec.prototype={
gdV(){return this.b.index},
gcb(){var s=this.b
return s.index+s[0].length},
$icS:1,
$idY:1}
A.fP.prototype={
gE(a){return new A.fQ(this.a,this.b,this.c)}}
A.fQ.prototype={
gD(){var s=this.d
return s==null?t.cz.a(s):s},
u(){var s,r,q,p,o,n,m=this,l=m.b
if(l==null)return!1
s=m.c
r=l.length
if(s<=r){q=m.a
p=q.es(l,s)
if(p!=null){m.d=p
o=p.gcb()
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
$iL:1}
A.fG.prototype={
gcb(){return this.a+this.c.length},
$icS:1,
gdV(){return this.a}}
A.hb.prototype={
gE(a){return new A.hc(this.a,this.b,this.c)}}
A.hc.prototype={
u(){var s,r,q=this,p=q.c,o=q.b,n=o.length,m=q.a,l=m.length
if(p+n>l){q.d=null
return!1}s=m.indexOf(o,p)
if(s<0){q.c=l+1
q.d=null
return!1}r=s+n
q.d=new A.fG(s,o)
q.c=r===q.c?r+1:r
return!0},
gD(){var s=this.d
s.toString
return s},
$iL:1}
A.fU.prototype={
a7(){var s=this.b
if(s===this)throw A.b(A.i9(this.a))
return s}}
A.bX.prototype={
gfs(a){return a.byteLength},
gX(a){return B.eK},
c6(a,b,c){A.ko(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
fc(a){return this.c6(a,0,null)},
c5(a,b,c){A.ko(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
fb(a){return this.c5(a,0,null)},
$iN:1,
$ibX:1}
A.cT.prototype={$icT:1}
A.dO.prototype={
gP(a){if(((a.$flags|0)&2)!==0)return new A.k8(a.buffer)
else return a.buffer},
i2(a,b,c,d){var s=A.ad(b,0,c,d,null)
throw A.b(s)},
e9(a,b,c,d){if(b>>>0!==b||b>c)this.i2(a,b,c,d)},
$ia2:1}
A.k8.prototype={
gfs(a){return this.a.byteLength},
c6(a,b,c){var s=A.lG(this.a,b,c)
s.$flags=3
return s},
fc(a){return this.c6(0,0,null)},
c5(a,b,c){var s=A.q1(this.a,b,c)
s.$flags=3
return s},
fb(a){return this.c5(0,0,null)}}
A.dN.prototype={
gX(a){return B.eL},
$iN:1,
$ilu:1}
A.ao.prototype={
gj(a){return a.length},
eY(a,b,c,d,e){var s,r,q
t.dn.a(d)
s=a.length
this.e9(a,b,s,"start")
this.e9(a,c,s,"end")
if(b>c)throw A.b(A.ad(b,0,c,null,null))
r=c-b
if(e<0)throw A.b(A.K(e,null))
q=d.length
if(q-e<r)throw A.b(A.M("Not enough elements"))
if(e!==0||q!==r)d=d.subarray(e,e+r)
a.set(d,b)},
$ias:1,
$iaR:1}
A.bY.prototype={
q(a,b){A.bP(b,a,a.length)
return a[b]},
i(a,b,c){A.o1(c)
a.$flags&2&&A.c(a)
A.bP(b,a,a.length)
a[b]=c},
F(a,b,c,d,e){t.bM.a(d)
a.$flags&2&&A.c(a,5)
if(t.d4.b(d)){this.eY(a,b,c,d,e)
return}this.dX(a,b,c,d,e)},
H(a,b,c,d){return this.F(a,b,c,d,0)},
$io:1,
$il:1,
$in:1}
A.aT.prototype={
i(a,b,c){A.z(c)
a.$flags&2&&A.c(a)
A.bP(b,a,a.length)
a[b]=c},
F(a,b,c,d,e){t.hb.a(d)
a.$flags&2&&A.c(a,5)
if(t.eB.b(d)){this.eY(a,b,c,d,e)
return}this.dX(a,b,c,d,e)},
H(a,b,c,d){return this.F(a,b,c,d,0)},
$io:1,
$il:1,
$in:1}
A.fq.prototype={
gX(a){return B.eM},
$iN:1}
A.fr.prototype={
gX(a){return B.eN},
$iN:1}
A.fs.prototype={
gX(a){return B.eO},
q(a,b){A.bP(b,a,a.length)
return a[b]},
$iN:1,
$ifc:1}
A.ft.prototype={
gX(a){return B.eP},
q(a,b){A.bP(b,a,a.length)
return a[b]},
$iN:1,
$ily:1}
A.fu.prototype={
gX(a){return B.eQ},
q(a,b){A.bP(b,a,a.length)
return a[b]},
$iN:1}
A.dP.prototype={
gX(a){return B.eT},
q(a,b){A.bP(b,a,a.length)
return a[b]},
$iN:1,
$ilM:1}
A.dR.prototype={
gX(a){return B.eU},
q(a,b){A.bP(b,a,a.length)
return a[b]},
$iN:1,
$iiv:1}
A.dS.prototype={
gX(a){return B.eV},
gj(a){return a.length},
q(a,b){A.bP(b,a,a.length)
return a[b]},
$iN:1}
A.aU.prototype={
gX(a){return B.eW},
gj(a){return a.length},
q(a,b){A.bP(b,a,a.length)
return a[b]},
aP(a,b,c){return new Uint8Array(a.subarray(b,A.m7(b,c,a.length)))},
bi(a,b){return this.aP(a,b,null)},
$iN:1,
$iaU:1,
$iau:1}
A.ee.prototype={}
A.ef.prototype={}
A.eg.prototype={}
A.eh.prototype={}
A.ba.prototype={
h(a){return A.es(v.typeUniverse,this,a)},
O(a){return A.nX(v.typeUniverse,this,a)}}
A.fY.prototype={}
A.k6.prototype={
k(a){return A.aM(this.a,null)}}
A.fX.prototype={
k(a){return this.a}}
A.eo.prototype={$ibK:1}
A.jj.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:11}
A.ji.prototype={
$1(a){var s,r
this.a.a=t.M.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:44}
A.jk.prototype={
$0(){this.a.$0()},
$S:12}
A.jl.prototype={
$0(){this.a.$0()},
$S:12}
A.k4.prototype={
ha(a,b){if(self.setTimeout!=null)self.setTimeout(A.db(new A.k5(this,b),0),a)
else throw A.b(A.c3("`setTimeout()` not found."))}}
A.k5.prototype={
$0(){this.b.$0()},
$S:0}
A.fR.prototype={
c7(a){var s,r=this,q=r.$ti
q.h("1/?").a(a)
if(a==null)a=q.c.a(a)
if(!r.b)r.a.e4(a)
else{s=r.a
if(q.h("a6<1>").b(a))s.e8(a)
else s.ec(a)}},
dr(a,b){var s
if(b==null)b=A.hZ(a)
s=this.a
if(this.b)s.cJ(new A.b0(a,b))
else s.cF(new A.b0(a,b))}}
A.kk.prototype={
$1(a){return this.a.$2(0,a)},
$S:5}
A.kl.prototype={
$2(a,b){this.a.$2(1,new A.dz(a,t.l.a(b)))},
$S:63}
A.kS.prototype={
$2(a,b){this.a(A.z(a),b)},
$S:28}
A.em.prototype={
gD(){var s=this.b
return s==null?this.$ti.c.a(s):s},
it(a,b){var s,r,q
a=A.z(a)
b=b
s=this.a
for(;;)try{r=s(this,a,b)
return r}catch(q){b=q
a=1}},
u(){var s,r,q,p,o=this,n=null,m=0
for(;;){s=o.d
if(s!=null)try{if(s.u()){o.b=s.gD()
return!0}else o.d=null}catch(r){n=r
m=1
o.d=null}q=o.it(m,n)
if(1===q)return!0
if(0===q){o.b=null
p=o.e
if(p==null||p.length===0){o.a=A.nR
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
o.a=A.nR
throw n
return!1}if(0>=p.length)return A.a(p,-1)
o.a=p.pop()
m=1
continue}throw A.b(A.M("sync*"))}return!1},
jP(a){var s,r,q=this
if(a instanceof A.d5){s=a.a()
r=q.e
if(r==null)r=q.e=[]
B.b.l(r,q.a)
q.a=s
return 2}else{q.d=J.bv(a)
return 2}},
$iL:1}
A.d5.prototype={
gE(a){return new A.em(this.a(),this.$ti.h("em<1>"))}}
A.b0.prototype={
k(a){return A.H(this.a)},
$iQ:1,
gbh(){return this.b}}
A.i2.prototype={
$0(){this.c.a(null)
this.b.hn(null)},
$S:0}
A.fV.prototype={
dr(a,b){var s=this.a
if((s.a&30)!==0)throw A.b(A.M("Future already completed"))
s.cF(A.rV(a,b))},
dq(a){return this.dr(a,null)}}
A.cs.prototype={
c7(a){var s,r=this.$ti
r.h("1/?").a(a)
s=this.a
if((s.a&30)!==0)throw A.b(A.M("Future already completed"))
s.e4(r.h("1/").a(a))},
iU(){return this.c7(null)}}
A.cu.prototype={
jp(a){var s
if((this.c&15)!==6)return!0
s=this.b.b
return s.d9(s,t.al.a(this.d),a.a,t.y,t.K)},
ji(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.V.b(q))p=l.iu(l,q,m,a.b,o,n,t.l)
else p=l.d9(l,t.w.a(q),m,o,n)
try{o=r.$ti.h("2/").a(p)
return o}catch(s){if(t.c.b(A.ab(s))){if((r.c&1)!==0)throw A.b(A.K("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.b(A.K("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.R.prototype={
fF(a,b,c){var s,r,q,p=this.$ti
p.O(c).h("1/(2)").a(a)
s=$.X
if(s===B.u){if(b!=null&&!t.V.b(b)&&!t.w.b(b))throw A.b(A.b6(b,"onError",u.c))}else{r=p.c
a=s.eU(s,c.h("@<0/>").O(r).h("1(2)").a(a),c.h("0/"),r)
if(b!=null)b=A.tw(b,s)}q=new A.R(s,c.h("R<0>"))
r=b==null?1:3
this.cD(new A.cu(q,r,a,b,p.h("@<1>").O(c).h("cu<1,2>")))
return q},
f5(a,b,c){var s,r=this.$ti
r.O(c).h("1/(2)").a(a)
s=new A.R($.X,c.h("R<0>"))
this.cD(new A.cu(s,19,a,b,r.h("@<1>").O(c).h("cu<1,2>")))
return s},
iz(a){this.a=this.a&1|16
this.c=a},
bV(a){this.a=a.a&30|this.a&1
this.c=a.c},
cD(a){var s,r=this,q=r.a
if(q<=3){a.a=t.F.a(r.c)
r.c=a}else{if((q&4)!==0){s=t._.a(r.c)
if((s.a&24)===0){s.cD(a)
return}r.bV(s)}q=r.b
q.bE(q,new A.jJ(r,a))}},
eL(a){var s,r,q,p,o,n,m=this,l={}
l.a=a
if(a==null)return
s=m.a
if(s<=3){r=t.F.a(m.c)
m.c=a
if(r!=null){q=a.a
for(p=a;q!=null;p=q,q=o)o=q.a
p.a=r}}else{if((s&4)!==0){n=t._.a(m.c)
if((n.a&24)===0){n.eL(a)
return}m.bV(n)}l.a=m.c_(a)
s=m.b
s.bE(s,new A.jO(l,m))}},
bD(){var s=t.F.a(this.c)
this.c=null
return this.c_(s)},
c_(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
hn(a){var s,r=this,q=r.$ti
q.h("1/").a(a)
if(q.h("a6<1>").b(a))A.jM(a,r,!0)
else{s=r.bD()
q.c.a(a)
r.a=8
r.c=a
A.cv(r,s)}},
ec(a){var s,r=this
r.$ti.c.a(a)
s=r.bD()
r.a=8
r.c=a
A.cv(r,s)},
ho(a){var s=this.bD()
this.bV(a)
A.cv(this,s)},
cJ(a){var s=this.bD()
this.iz(a)
A.cv(this,s)},
e4(a){var s=this.$ti
s.h("1/").a(a)
if(s.h("a6<1>").b(a)){this.e8(a)
return}this.hd(a)},
hd(a){var s,r=this
r.$ti.c.a(a)
r.a^=2
s=r.b
s.bE(s,new A.jL(r,a))},
e8(a){A.jM(this.$ti.h("a6<1>").a(a),this,!1)
return},
cF(a){var s
this.a^=2
s=this.b
s.bE(s,new A.jK(this,a))},
$ia6:1}
A.jJ.prototype={
$0(){A.cv(this.a,this.b)},
$S:0}
A.jO.prototype={
$0(){A.cv(this.b,this.a.a)},
$S:0}
A.jN.prototype={
$0(){A.jM(this.a.a,this.b,!0)},
$S:0}
A.jL.prototype={
$0(){this.a.ec(this.b)},
$S:0}
A.jK.prototype={
$0(){this.a.cJ(this.b)},
$S:0}
A.jR.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
p=q.b.b
j=p.da(p,t.fO.a(q.d),t.z)}catch(o){s=A.ab(o)
r=A.c9(o)
if(k.c&&t.n.a(k.b.a.c).a===s){q=k.a
q.c=t.n.a(k.b.a.c)}else{q=s
p=r
if(p==null)p=A.hZ(q)
n=k.a
n.c=new A.b0(q,p)
q=n}q.b=!0
return}if(j instanceof A.R&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.n.a(j.c)
q.b=!0}return}if(j instanceof A.R){m=k.b.a
l=new A.R(m.b,m.$ti)
j.fF(new A.jS(l,m),new A.jT(l),t.H)
q=k.a
q.c=l
q.b=!1}},
$S:0}
A.jS.prototype={
$1(a){this.a.ho(this.b)},
$S:11}
A.jT.prototype={
$2(a,b){A.d7(a)
t.l.a(b)
this.a.cJ(new A.b0(a,b))},
$S:29}
A.jQ.prototype={
$0(){var s,r,q,p,o,n,m,l,k
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
l=p.b.b
q.c=l.d9(l,o.h("2/(1)").a(p.d),m,o.h("2/"),n)}catch(k){s=A.ab(k)
r=A.c9(k)
q=s
p=r
if(p==null)p=A.hZ(q)
o=this.a
o.c=new A.b0(q,p)
o.b=!0}},
$S:0}
A.jP.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.n.a(l.a.a.c)
p=l.b
if(p.a.jp(s)&&p.a.e!=null){p.c=p.a.ji(s)
p.b=!1}}catch(o){r=A.ab(o)
q=A.c9(o)
p=t.n.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.hZ(p)
m=l.b
m.c=new A.b0(p,n)
p=m}p.b=!0}},
$S:0}
A.fS.prototype={}
A.ha.prototype={}
A.iB.prototype={
jE(a){var s,r,q,p,o=this
t.M.a(a)
try{q=o.da(o,a,t.H)
return q}catch(p){s=A.ab(p)
r=A.c9(p)
o.d_(o,s,r)}},
fe(a,b){return new A.iD(this,this.eT(this,b.h("0()").a(a),b),b)},
iP(a){return new A.iC(this,this.eT(this,t.M.a(a),t.H))},
d_(a,b,c){var s,r,q,p,o,n,m,l
t.l.a(c)
s=null
if(s==null){A.tG(b,c)
return}r=s.gdQ()
q=r.gjO()
p=$.X
try{$.X=q
s.jh(r,r.gd4(),a,b,c)
$.X=p}catch(m){o=A.ab(m)
n=A.c9(m)
$.X=p
l=b===o?c:n
q.d_(r,o,l)}},
da(a,b,c){var s,r,q
c.h("0()").a(b)
r=$.X
if(r===a)return b.$0()
s=r
$.X=a
try{r=b.$0()
return r}finally{$.X=s}q=null.gdQ()
return null.jQ(q,q.gd4(),a,b)},
d9(a,b,c,d,e){var s,r,q
d.h("@<0>").O(e).h("1(2)").a(b)
e.a(c)
r=$.X
if(r===a)return b.$1(c)
s=r
$.X=a
try{r=b.$1(c)
return r}finally{$.X=s}q=null.gdQ()
return null.jh(q,q.gd4(),a,b,c)},
iu(a,b,c,d,e,f,g){var s,r,q
e.h("@<0>").O(f).O(g).h("1(2,3)").a(b)
f.a(c)
g.a(d)
r=$.X
if(r===a)return b.$2(c,d)
s=r
$.X=a
try{r=b.$2(c,d)
return r}finally{$.X=s}q=null.gdQ()
return null.jR(q,q.gd4(),a,b,c,d)},
eT(a,b,c){c.h("0()").a(b)
return b},
eU(a,b,c,d){c.h("@<0>").O(d).h("1(2)").a(b)
return b},
eS(a,b,c,d,e){c.h("@<0>").O(d).O(e).h("1(2,3)").a(b)
return b},
hJ(a,b,c){return null},
bE(a,b){A.tH(a,t.M.a(b))
return},
eg(a,b,c){t.M.a(c)
return A.nq(b,B.u!==a?a.fe(c,t.H):c)}}
A.iD.prototype={
$0(){var s=this.a
return s.da(s,this.b,this.c)},
$S(){return this.c.h("0()")}}
A.iC.prototype={
$0(){return this.a.jE(this.b)},
$S:0}
A.kG.prototype={
$0(){A.n3(this.a,this.b)},
$S:0}
A.bd.prototype={
gE(a){var s=this,r=new A.cy(s,s.r,A.q(s).h("cy<1>"))
r.c=s.e
return r},
gj(a){return this.a},
gT(a){return this.a===0},
gaR(a){return this.a!==0},
G(a,b){var s,r
if(typeof b=="string"&&b!=="__proto__"){s=this.b
if(s==null)return!1
return t.g.a(s[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
if(r==null)return!1
return t.g.a(r[b])!=null}else return this.hr(b)},
hr(a){var s=this.d
if(s==null)return!1
return this.cV(s[this.cK(a)],a)>=0},
l(a,b){var s,r,q=this
A.q(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.eb(s==null?q.b=A.m1():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.eb(r==null?q.c=A.m1():r,b)}else return q.hb(b)},
hb(a){var s,r,q,p=this
A.q(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.m1()
r=p.cK(a)
q=s[r]
if(q==null)s[r]=[p.cI(a)]
else{if(p.cV(q,a)>=0)return!1
q.push(p.cI(a))}return!0},
eb(a,b){A.q(this).c.a(b)
if(t.g.a(a[b])!=null)return!1
a[b]=this.cI(b)
return!0},
cI(a){var s=this,r=new A.h2(A.q(s).c.a(a))
if(s.e==null)s.e=s.f=r
else s.f=s.f.b=r;++s.a
s.r=s.r+1&1073741823
return r},
cK(a){return J.bf(a)&1073741823},
cV(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.S(a[r].a,b))return r
return-1},
$ilB:1}
A.eb.prototype={
cK(a){return A.mo(a)&1073741823},
cV(a,b){var s,r,q
if(a==null)return-1
s=a.length
for(r=0;r<s;++r){q=a[r].a
if(q==null?b==null:q===b)return r}return-1}}
A.h2.prototype={}
A.cy.prototype={
gD(){var s=this.d
return s==null?this.$ti.c.a(s):s},
u(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.b(A.aA(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.h("1?").a(r.a)
s.c=r.b
return!0}},
$iL:1}
A.F.prototype={
gE(a){return new A.bD(a,this.gj(a),A.aN(a).h("bD<F.E>"))},
a2(a,b){return this.q(a,b)},
gT(a){return this.gj(a)===0},
gaR(a){return!this.gT(a)},
cd(a,b){var s,r
A.aN(a).h("y(F.E)").a(b)
s=this.gj(a)
for(r=0;r<s;++r){if(!b.$1(this.q(a,r)))return!1
if(s!==this.gj(a))throw A.b(A.aA(a))}return!0},
bv(a,b,c,d){var s,r,q
d.a(b)
A.aN(a).O(d).h("1(1,F.E)").a(c)
s=this.gj(a)
for(r=b,q=0;q<s;++q){r=c.$2(r,this.q(a,q))
if(s!==this.gj(a))throw A.b(A.aA(a))}return r},
aI(a,b){return A.cq(a,b,null,A.aN(a).h("F.E"))},
dL(a,b){return A.cq(a,0,A.eC(b,"count",t.S),A.aN(a).h("F.E"))},
N(a,b,c,d){var s,r,q=A.aN(a)
q.h("F.E?").a(d)
s=d==null?q.h("F.E").a(d):d
A.aF(b,c,this.gj(a))
for(r=b;r<c;++r)this.i(a,r,s)},
F(a,b,c,d,e){var s,r,q,p,o
A.aN(a).h("l<F.E>").a(d)
A.aF(b,c,this.gj(a))
s=c-b
if(s===0)return
A.aE(e,"skipCount")
if(t.j.b(d)){r=e
q=d}else{q=J.hw(d,e).by(0,!1)
r=0}p=J.be(q)
if(r+s>p.gj(q))throw A.b(A.n5())
if(r<b)for(o=s-1;o>=0;--o)this.i(a,b+o,p.q(q,r+o))
else for(o=0;o<s;++o)this.i(a,b+o,p.q(q,r+o))},
H(a,b,c,d){return this.F(a,b,c,d,0)},
fl(a,b,c){var s
if(c<0)c=0
for(s=c;s<this.gj(a);++s)if(J.S(this.q(a,s),b))return s
return-1},
aH(a,b,c){A.aN(a).h("l<F.E>").a(c)
this.H(a,b,b+c.length,c)},
k(a){return A.i5(a,"[","]")}}
A.a8.prototype={
bb(a,b){var s,r,q,p=A.q(this)
p.h("~(a8.K,a8.V)").a(b)
for(s=this.gaS(),s=s.gE(s),p=p.h("a8.V");s.u();){r=s.gD()
q=this.q(0,r)
b.$2(r,q==null?p.a(q):q)}},
gcc(){return this.gaS().ft(0,new A.ib(this),A.q(this).h("aC<a8.K,a8.V>"))},
gj(a){var s=this.gaS()
return s.gj(s)},
gT(a){var s=this.gaS()
return s.gT(s)},
k(a){return A.lE(this)},
$ib8:1}
A.ib.prototype={
$1(a){var s=this.a,r=A.q(s)
r.h("a8.K").a(a)
s=s.q(0,a)
if(s==null)s=r.h("a8.V").a(s)
return new A.aC(a,s,r.h("aC<a8.K,a8.V>"))},
$S(){return A.q(this.a).h("aC<a8.K,a8.V>(a8.K)")}}
A.ic.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.H(a)
r.a=(r.a+=s)+": "
s=A.H(b)
r.a+=s},
$S:13}
A.bG.prototype={
gT(a){return this.gj(this)===0},
gaR(a){return this.gj(this)!==0},
k(a){return A.i5(this,"{","}")},
c4(a,b){var s
A.q(this).h("y(1)").a(b)
for(s=this.gE(this);s.u();)if(b.$1(s.gD()))return!0
return!1},
aI(a,b){return A.no(this,b,A.q(this).c)},
a2(a,b){var s,r
A.aE(b,"index")
s=this.gE(this)
for(r=b;s.u();){if(r===0)return s.gD();--r}throw A.b(A.i4(b,b-r,this,"index"))},
$io:1,
$il:1,
$ico:1}
A.ek.prototype={}
A.h0.prototype={
q(a,b){var s,r=this.b
if(r==null)return this.c.q(0,b)
else if(typeof b!="string")return null
else{s=r[b]
return typeof s=="undefined"?this.ih(b):s}},
gj(a){return this.b==null?this.c.a:this.bW().length},
gT(a){return this.gj(0)===0},
gaS(){if(this.b==null){var s=this.c
return new A.aS(s,A.q(s).h("aS<1>"))}return new A.h1(this)},
bb(a,b){var s,r,q,p,o=this
t.cA.a(b)
if(o.b==null)return o.c.bb(0,b)
s=o.bW()
for(r=0;r<s.length;++r){q=s[r]
p=o.b[q]
if(typeof p=="undefined"){p=A.kp(o.a[q])
o.b[q]=p}b.$2(q,p)
if(s!==o.c)throw A.b(A.aA(o))}},
bW(){var s=t.bE.a(this.c)
if(s==null)s=this.c=A.i(Object.keys(this.a),t.s)
return s},
ih(a){var s
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
s=A.kp(this.a[a])
return this.b[a]=s}}
A.h1.prototype={
gj(a){return this.a.gj(0)},
a2(a,b){var s=this.a
if(s.b==null)s=s.gaS().a2(0,b)
else{s=s.bW()
if(!(b>=0&&b<s.length))return A.a(s,b)
s=s[b]}return s},
gE(a){var s=this.a
if(s.b==null){s=s.gaS()
s=s.gE(s)}else{s=s.bW()
s=new J.cd(s,s.length,A.O(s).h("cd<1>"))}return s}}
A.ka.prototype={
$0(){var s,r
try{s=new TextDecoder("utf-8",{fatal:true})
return s}catch(r){}return null},
$S:14}
A.k9.prototype={
$0(){var s,r
try{s=new TextDecoder("utf-8",{fatal:false})
return s}catch(r){}return null},
$S:14}
A.eP.prototype={
fi(a,b){t.L.a(a)
if(b===!0)return B.aS.I(a)
else return B.aR.I(a)}}
A.hf.prototype={
I(a){var s,r,q,p,o,n
A.r(a)
s=a.length
r=A.aF(0,null,s)
q=new Uint8Array(r)
for(p=~this.a,o=0;o<r;++o){if(!(o<s))return A.a(a,o)
n=a.charCodeAt(o)
if((n&p)!==0)throw A.b(A.b6(a,"string","Contains invalid characters."))
if(!(o<r))return A.a(q,o)
q[o]=n}return q}}
A.eQ.prototype={}
A.he.prototype={
I(a){var s,r,q,p,o
t.L.a(a)
s=a.length
r=A.aF(0,null,s)
for(q=~this.b,p=0;p<r;++p){if(!(p<s))return A.a(a,p)
o=a[p]
if((o&q)!==0){if(!this.a)throw A.b(A.B("Invalid value in input: "+o,null,null))
return this.hs(a,0,r)}}return A.bI(a,0,r)},
hs(a,b,c){var s,r,q,p,o
t.L.a(a)
for(s=~this.b,r=a.length,q=b,p="";q<c;++q){if(!(q<r))return A.a(a,q)
o=a[q]
p+=A.W((o&s)!==0?65533:o)}return p.charCodeAt(0)==0?p:p}}
A.dp.prototype={}
A.cK.prototype={
gdv(){return this.a},
jr(a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=u.n,a="Invalid base64 encoding length ",a0=a3.length,a1=A.aF(0,null,a0),a2=$.mA()
for(s=a2.length,r=null,q=0,p=-1,o=-1,n=0,m=0;m<a1;m=l){l=m+1
if(!(m<a0))return A.a(a3,m)
k=a3.charCodeAt(m)
if(k===37){j=l+2
if(j<=a1){if(!(l<a0))return A.a(a3,l)
i=A.ox(a3.charCodeAt(l))
h=l+1
if(!(h<a0))return A.a(a3,h)
g=A.ox(a3.charCodeAt(h))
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
if(k===61)continue}k=f}if(e!==-2){if(r==null){r=new A.bm("")
h=r}else h=r
h.a+=B.e.a6(a3,q,m)
d=A.W(k)
h.a+=d
q=l
continue}}throw A.b(A.B("Invalid base64 data",a3,m))}if(r!=null){a0=B.e.a6(a3,q,a1)
a0=r.a+=a0
s=a0.length
if(p>=0)A.mV(a3,o,a1,p,n,s)
else{c=B.a.B(s-1,4)+1
if(c===1)throw A.b(A.B(a,a3,a1))
while(c<4){a0+="="
r.a=a0;++c}}a0=r.a
return B.e.cr(a3,0,a1,a0.charCodeAt(0)==0?a0:a0)}if(p>=0)A.mV(a3,o,a1,p,n,a1)
else{c=B.a.B(a1,4)
if(c===1)throw A.b(A.B(a,a3,a1))
if(c>1)a3=B.e.cr(a3,a1,a1,c===2?"==":"=")}return a3}}
A.dq.prototype={
I(a){var s
t.L.a(a)
s=a.length
if(s===0)return""
s=new A.jn(this.a?"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_":u.n).j4(a,0,s,!0)
s.toString
return A.bI(s,0,null)}}
A.jn.prototype={
j4(a,b,c,d){var s,r,q,p,o
t.L.a(a)
s=this.a
r=(s&3)+(c-b)
q=B.a.p(r,3)
p=q*4
if(r-q*3>0)p+=4
o=new Uint8Array(p)
this.a=A.qG(this.b,a,b,c,!0,o,0,s)
if(p>0)return o
return null}}
A.eU.prototype={
I(a){var s,r,q,p
A.r(a)
s=A.aF(0,null,a.length)
if(0===s)return new Uint8Array(0)
r=new A.jm()
q=r.iV(a,0,s)
q.toString
p=r.a
if(p<-1)A.d(A.B("Missing padding character",a,s))
if(p>0)A.d(A.B("Invalid length, must be multiple of four",a,s))
r.a=-1
return q}}
A.jm.prototype={
iV(a,b,c){var s,r=this,q=r.a
if(q<0){r.a=A.nC(a,b,c,q)
return null}if(b===c)return new Uint8Array(0)
s=A.qD(a,b,c,q)
r.a=A.qF(a,b,c,s,0,r.a)
return s}}
A.eZ.prototype={$ibb:1}
A.d0.prototype={}
A.az.prototype={}
A.P.prototype={
b7(a){A.q(this).h("bb<P.T>").a(a)
throw A.b(A.c3("This converter does not support chunked conversions: "+this.k(0)))}}
A.f2.prototype={}
A.dI.prototype={
k(a){var s=A.f4(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+s}}
A.fk.prototype={
k(a){return"Cyclic error in JSON stringify"}}
A.fj.prototype={
ds(a,b){var s=A.tl(a,this.gj0().a)
return s},
bs(a,b){var s=A.qS(a,this.gdv().b,null)
return s},
gdv(){return B.d8},
gj0(){return B.d7}}
A.fm.prototype={}
A.fl.prototype={}
A.k_.prototype={
fK(a){var s,r,q,p,o,n,m=a.length
for(s=this.c,r=0,q=0;q<m;++q){p=a.charCodeAt(q)
if(p>92){if(p>=55296){o=p&64512
if(o===55296){n=q+1
n=!(n<m&&(a.charCodeAt(n)&64512)===56320)}else n=!1
if(!n)if(o===56320){o=q-1
o=!(o>=0&&(a.charCodeAt(o)&64512)===55296)}else o=!1
else o=!0
if(o){if(q>r)s.a+=B.e.a6(a,r,q)
r=q+1
o=A.W(92)
s.a+=o
o=A.W(117)
s.a+=o
o=A.W(100)
s.a+=o
o=p>>>8&15
o=A.W(o<10?48+o:87+o)
s.a+=o
o=p>>>4&15
o=A.W(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.W(o<10?48+o:87+o)
s.a+=o}}continue}if(p<32){if(q>r)s.a+=B.e.a6(a,r,q)
r=q+1
o=A.W(92)
s.a+=o
switch(p){case 8:o=A.W(98)
s.a+=o
break
case 9:o=A.W(116)
s.a+=o
break
case 10:o=A.W(110)
s.a+=o
break
case 12:o=A.W(102)
s.a+=o
break
case 13:o=A.W(114)
s.a+=o
break
default:o=A.W(117)
s.a+=o
o=A.W(48)
s.a=(s.a+=o)+o
o=p>>>4&15
o=A.W(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.W(o<10?48+o:87+o)
s.a+=o
break}}else if(p===34||p===92){if(q>r)s.a+=B.e.a6(a,r,q)
r=q+1
o=A.W(92)
s.a+=o
o=A.W(p)
s.a+=o}}if(r===0)s.a+=a
else if(r<m)s.a+=B.e.a6(a,r,m)},
cH(a){var s,r,q,p
for(s=this.a,r=s.length,q=0;q<r;++q){p=s[q]
if(a==null?p==null:a===p)throw A.b(new A.fk(a,null))}B.b.l(s,a)},
cu(a){var s,r,q,p,o=this
if(o.fJ(a))return
o.cH(a)
try{s=o.b.$1(a)
if(!o.fJ(s)){q=A.na(a,null,o.geK())
throw A.b(q)}q=o.a
if(0>=q.length)return A.a(q,-1)
q.pop()}catch(p){r=A.ab(p)
q=A.na(a,r,o.geK())
throw A.b(q)}},
fJ(a){var s,r,q=this
if(typeof a=="number"){if(!isFinite(a))return!1
q.c.a+=B.w.k(a)
return!0}else if(a===!0){q.c.a+="true"
return!0}else if(a===!1){q.c.a+="false"
return!0}else if(a==null){q.c.a+="null"
return!0}else if(typeof a=="string"){s=q.c
s.a+='"'
q.fK(a)
s.a+='"'
return!0}else if(t.j.b(a)){q.cH(a)
q.jL(a)
s=q.a
if(0>=s.length)return A.a(s,-1)
s.pop()
return!0}else if(t.eO.b(a)){q.cH(a)
r=q.jM(a)
s=q.a
if(0>=s.length)return A.a(s,-1)
s.pop()
return r}else return!1},
jL(a){var s,r,q=this.c
q.a+="["
s=J.be(a)
if(s.gaR(a)){this.cu(s.q(a,0))
for(r=1;r<s.gj(a);++r){q.a+=","
this.cu(s.q(a,r))}}q.a+="]"},
jM(a){var s,r,q,p,o,n,m=this,l={}
if(a.gT(a)){m.c.a+="{}"
return!0}s=a.gj(a)*2
r=A.cR(s,null,!1,t.X)
q=l.a=0
l.b=!0
a.bb(0,new A.k0(l,r))
if(!l.b)return!1
p=m.c
p.a+="{"
for(o='"';q<s;q+=2,o=',"'){p.a+=o
m.fK(A.r(r[q]))
p.a+='":'
n=q+1
if(!(n<s))return A.a(r,n)
m.cu(r[n])}p.a+="}"
return!0}}
A.k0.prototype={
$2(a,b){var s,r
if(typeof a!="string")this.a.b=!1
s=this.b
r=this.a
B.b.i(s,r.a++,a)
B.b.i(s,r.a++,b)},
$S:13}
A.jZ.prototype={
geK(){var s=this.c.a
return s.charCodeAt(0)==0?s:s}}
A.fn.prototype={
bH(a){var s
t.L.a(a)
s=B.d9.I(a)
return s}}
A.fo.prototype={}
A.fK.prototype={
bH(a){t.L.a(a)
return B.eX.I(a)}}
A.fM.prototype={
I(a){var s,r,q,p,o
A.r(a)
s=a.length
r=A.aF(0,null,s)
if(r===0)return new Uint8Array(0)
q=new Uint8Array(r*3)
p=new A.kb(q)
if(p.hN(a,0,r)!==r){o=r-1
if(!(o>=0&&o<s))return A.a(a,o)
p.dg()}return B.d.aP(q,0,p.b)}}
A.kb.prototype={
dg(){var s,r=this,q=r.c,p=r.b,o=r.b=p+1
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
iL(a,b){var s,r,q,p,o,n=this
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
return!0}else{n.dg()
return!1}},
hN(a,b,c){var s,r,q,p,o,n,m,l,k=this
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
if(k.iL(n,a.charCodeAt(m)))o=m}else if(m===56320){if(k.b+3>q)break
k.dg()}else if(n<=2047){m=k.b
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
A.fL.prototype={
I(a){return new A.hg(this.a).ee(t.L.a(a),0,null,!0)}}
A.hg.prototype={
ee(a,b,c,d){var s,r,q,p,o,n,m,l=this
t.L.a(a)
s=A.aF(b,c,a.length)
if(b===s)return""
if(a instanceof Uint8Array){r=a
q=r
p=0}else{q=A.re(a,b,s)
s-=b
p=b
b=0}if(s-b>=15){o=l.a
n=A.rd(o,q,b,s)
if(n!=null){if(!o)return n
if(n.indexOf("\ufffd")<0)return n}}n=l.cL(q,b,s,!0)
o=l.b
if((o&1)!==0){m=A.rf(o)
l.b=0
throw A.b(A.B(m,a,p+l.c))}return n},
cL(a,b,c,d){var s,r,q=this
if(c-b>1000){s=B.a.p(b+c,2)
r=q.cL(a,b,s,!1)
if((q.b&1)!==0)return r
return r+q.cL(a,s,c,d)}return q.iY(a,b,c,d)},
iY(a,b,a0,a1){var s,r,q,p,o,n,m,l,k=this,j="AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFFFFFFFFFFFFFFFFGGGGGGGGGGGGGGGGHHHHHHHHHHHHHHHHHHHHHHHHHHHIHHHJEEBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBKCCCCCCCCCCCCDCLONNNMEEEEEEEEEEE",i=" \x000:XECCCCCN:lDb \x000:XECCCCCNvlDb \x000:XECCCCCN:lDb AAAAA\x00\x00\x00\x00\x00AAAAA00000AAAAA:::::AAAAAGG000AAAAA00KKKAAAAAG::::AAAAA:IIIIAAAAA000\x800AAAAA\x00\x00\x00\x00 AAAAA",h=65533,g=k.b,f=k.c,e=new A.bm(""),d=b+1,c=a.length
if(!(b>=0&&b<c))return A.a(a,b)
s=a[b]
A:for(r=k.a;;){for(;;d=o){if(!(s>=0&&s<256))return A.a(j,s)
q=j.charCodeAt(s)&31
f=g<=32?s&61694>>>q:(s&63|f<<6)>>>0
p=g+q
if(!(p>=0&&p<144))return A.a(i,p)
g=i.charCodeAt(p)
if(g===0){p=A.W(f)
e.a+=p
if(d===a0)break A
break}else if((g&1)!==0){if(r)switch(g){case 69:case 67:p=A.W(h)
e.a+=p
break
case 65:p=A.W(h)
e.a+=p;--d
break
default:p=A.W(h)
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
p=A.W(a[l])
e.a+=p}else{p=A.bI(a,d,n)
e.a+=p}if(n===a0)break A
d=o}else d=o}if(a1&&g>32)if(r){c=A.W(h)
e.a+=c}else{k.b=77
k.c=a0
return""}k.b=g
k.c=f
c=e.a
return c.charCodeAt(0)==0?c:c}}
A.T.prototype={
af(a){var s,r,q=this,p=q.c
if(p===0)return q
s=!q.a
r=q.b
p=A.a9(p,r)
return new A.T(p===0?!1:s,r,p)},
hE(a){var s,r,q,p,o,n,m,l=this.c
if(l===0)return $.ae()
s=l+a
r=this.b
q=new Uint16Array(s)
for(p=l-1,o=r.length;p>=0;--p){n=p+a
if(!(p<o))return A.a(r,p)
m=r[p]
if(!(n>=0&&n<s))return A.a(q,n)
q[n]=m}o=this.a
n=A.a9(s,q)
return new A.T(n===0?!1:o,q,n)},
hF(a){var s,r,q,p,o,n,m,l,k=this,j=k.c
if(j===0)return $.ae()
s=j-a
if(s<=0)return k.a?$.mC():$.ae()
r=k.b
q=new Uint16Array(s)
for(p=r.length,o=a;o<j;++o){n=o-a
if(!(o>=0&&o<p))return A.a(r,o)
m=r[o]
if(!(n<s))return A.a(q,n)
q[n]=m}n=k.a
m=A.a9(s,q)
l=new A.T(m===0?!1:n,q,m)
if(n)for(o=0;o<a;++o){if(!(o<p))return A.a(r,o)
if(r[o]!==0)return l.ah(0,$.ak())}return l},
n(a,b){var s,r,q,p,o,n=this
if(b<0)throw A.b(A.K("shift-amount must be posititve "+b,null))
s=n.c
if(s===0)return n
r=B.a.p(b,16)
if(B.a.B(b,16)===0)return n.hE(r)
q=s+r+1
p=new Uint16Array(q)
A.nI(n.b,s,b,p)
s=n.a
o=A.a9(q,p)
return new A.T(o===0?!1:s,p,o)},
ap(a,b){var s,r,q,p,o,n,m,l,k,j=this
if(b<0)throw A.b(A.K("shift-amount must be posititve "+b,null))
s=j.c
if(s===0)return j
r=B.a.p(b,16)
q=B.a.B(b,16)
if(q===0)return j.hF(r)
p=s-r
if(p<=0)return j.a?$.mC():$.ae()
o=j.b
n=new Uint16Array(p)
A.c5(o,s,b,n)
s=j.a
m=A.a9(p,n)
l=new A.T(m===0?!1:s,n,m)
if(s){s=o.length
if(!(r>=0&&r<s))return A.a(o,r)
if((o[r]&B.a.n(1,q)-1)!==0)return l.ah(0,$.ak())
for(k=0;k<r;++k){if(!(k<s))return A.a(o,k)
if(o[k]!==0)return l.ah(0,$.ak())}}return l},
J(a,b){var s,r
t.e.a(b)
s=this.a
if(s===b.a){r=A.ap(this.b,this.c,b.b,b.c)
return s?0-r:r}return s?-1:1},
bj(a,b){var s,r,q,p=this,o=p.c,n=a.c
if(o<n)return a.bj(p,b)
if(o===0)return $.ae()
if(n===0)return p.a===b?p:p.af(0)
s=o+1
r=new Uint16Array(s)
A.bo(p.b,o,a.b,n,r)
q=A.a9(s,r)
return new A.T(q===0?!1:b,r,q)},
aJ(a,b){var s,r,q,p=this,o=p.c
if(o===0)return $.ae()
s=a.c
if(s===0)return p.a===b?p:p.af(0)
r=new Uint16Array(o)
A.U(p.b,o,a.b,s,r)
q=A.a9(o,r)
return new A.T(q===0?!1:b,r,q)},
dZ(a,b){var s,r,q,p,o,n,m,l,k=this.c,j=a.c
k=k<j?k:j
s=this.b
r=a.b
q=new Uint16Array(k)
for(p=s.length,o=r.length,n=0;n<k;++n){if(!(n<p))return A.a(s,n)
m=s[n]
if(!(n<o))return A.a(r,n)
l=r[n]
if(!(n<k))return A.a(q,n)
q[n]=m&l}p=A.a9(k,q)
return new A.T(p===0?!1:b,q,p)},
dY(a,b){var s,r,q,p,o,n=this.c,m=this.b,l=a.b,k=new Uint16Array(n),j=a.c
if(n<j)j=n
for(s=m.length,r=l.length,q=0;q<j;++q){if(!(q<s))return A.a(m,q)
p=m[q]
if(!(q<r))return A.a(l,q)
o=l[q]
if(!(q<n))return A.a(k,q)
k[q]=p&~o}for(q=j;q<n;++q){if(!(q>=0&&q<s))return A.a(m,q)
r=m[q]
if(!(q<n))return A.a(k,q)
k[q]=r}s=A.a9(n,k)
return new A.T(s===0?!1:b,k,s)},
e_(a,b){var s,r,q,p,o,n,m,l,k=this.c,j=a.c,i=k>j?k:j,h=this.b,g=a.b,f=new Uint16Array(i)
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
f[o]=p}q=A.a9(i,f)
return new A.T(q===0?!1:b,f,q)},
bR(a,b){var s,r,q,p=this
t.e.a(b)
if(p.c===0||b.c===0)return $.ae()
s=p.a
if(s===b.a){if(s){s=$.ak()
return p.aJ(s,!0).e_(b.aJ(s,!0),!0).bj(s,!0)}return p.dZ(b,!1)}if(s){r=p
q=b}else{r=b
q=p}return q.dY(r.aJ($.ak(),!1),!1)},
dS(a,b){var s,r,q,p=this
if(p.c===0)return b
if(b.c===0)return p
s=p.a
if(s===b.a){if(s){s=$.ak()
return p.aJ(s,!0).dZ(b.aJ(s,!0),!0).bj(s,!0)}return p.e_(b,!1)}if(s){r=p
q=b}else{r=b
q=p}s=$.ak()
return r.aJ(s,!0).dY(q,!0).bj(s,!0)},
v(a,b){var s,r,q=this,p=q.c
if(p===0)return b
s=b.c
if(s===0)return q
r=q.a
if(r===b.a)return q.bj(b,r)
if(A.ap(q.b,p,b.b,s)>=0)return q.aJ(b,r)
return b.aJ(q,!r)},
ah(a,b){var s,r,q=this,p=q.c
if(p===0)return b.af(0)
s=b.c
if(s===0)return q
r=q.a
if(r!==b.a)return q.bj(b,r)
if(A.ap(q.b,p,b.b,s)>=0)return q.aJ(b,r)
return b.aJ(q,!r)},
U(a,b){var s,r,q,p,o,n,m,l=this.c,k=b.c
if(l===0||k===0)return $.ae()
s=l+k
r=this.b
q=b.b
p=new Uint16Array(s)
for(o=q.length,n=0;n<k;){if(!(n<o))return A.a(q,n)
A.lZ(q[n],r,0,p,n,l);++n}o=this.a!==b.a
m=A.a9(s,p)
return new A.T(m===0?!1:o,p,m)},
cO(a){var s,r,q,p
if(this.c<a.c)return $.ae()
this.em(a)
s=$.lU.a7()-$.e6.a7()
r=A.d_($.lT.a7(),$.e6.a7(),$.lU.a7(),s)
q=A.a9(s,r)
p=new A.T(!1,r,q)
return this.a!==a.a&&q>0?p.af(0):p},
bl(a){var s,r,q,p=this
if(p.c<a.c)return p
p.em(a)
s=A.d_($.lT.a7(),0,$.e6.a7(),$.e6.a7())
r=A.a9($.e6.a7(),s)
q=new A.T(!1,s,r)
if($.lV.a7()>0)q=q.ap(0,$.lV.a7())
return p.a&&q.c>0?q.af(0):q},
em(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b=c.c
if(b===$.nF&&a.c===$.nH&&c.b===$.nE&&a.b===$.nG)return
s=a.b
r=a.c
q=r-1
if(!(q>=0&&q<s.length))return A.a(s,q)
p=16-B.a.gC(s[q])
if(p>0){o=new Uint16Array(r+5)
n=A.lY(s,r,p,o)
m=new Uint16Array(b+5)
l=A.lY(c.b,b,p,m)}else{m=A.d_(c.b,0,b,b+2)
n=r
o=s
l=b}q=n-1
if(!(q>=0&&q<o.length))return A.a(o,q)
k=o[q]
j=l-n
i=new Uint16Array(l)
h=A.lX(o,n,j,i)
g=l+1
q=m.$flags|0
if(A.ap(m,l,i,h)>=0){q&2&&A.c(m)
if(!(l>=0&&l<m.length))return A.a(m,l)
m[l]=1
A.U(m,g,i,h,m)}else{q&2&&A.c(m)
if(!(l>=0&&l<m.length))return A.a(m,l)
m[l]=0}q=n+2
f=new Uint16Array(q)
if(!(n>=0&&n<q))return A.a(f,n)
f[n]=1
A.U(f,n+1,o,n,f)
e=l-1
for(q=m.length;j>0;){d=A.qI(k,m,e);--j
A.lZ(d,f,0,m,j,n)
if(!(e>=0&&e<q))return A.a(m,e)
if(m[e]<d){h=A.lX(f,n,j,i)
A.U(m,g,i,h,m)
while(--d,m[e]<d)A.U(m,g,i,h,m)}--e}$.nE=c.b
$.nF=b
$.nG=s
$.nH=r
$.lT.b=m
$.lU.b=g
$.e6.b=n
$.lV.b=p},
gL(a){var s,r,q,p,o=new A.jp(),n=this.c
if(n===0)return 6707
s=this.a?83585:429689
for(r=this.b,q=r.length,p=0;p<n;++p){if(!(p<q))return A.a(r,p)
s=o.$2(s,r[p])}return new A.jq().$1(s)},
a3(a,b){if(b==null)return!1
return b instanceof A.T&&this.J(0,b)===0},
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
V(a,b){if(b.c===0)throw A.b(B.H)
return this.cO(b)},
cq(a,b){if(b.c===0)throw A.b(B.H)
return this.bl(b)},
aF(a,b){return this.J(0,t.e.a(b))>=0},
B(a,b){var s
if(b.c===0)throw A.b(B.H)
s=this.bl(b)
if(s.a)s=b.a?s.ah(0,b):s.v(0,b)
return s},
gfo(a){var s
if(this.c!==0){s=this.b
if(0>=s.length)return A.a(s,0)
s=(s[0]&1)===0}else s=!0
return s},
dG(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
if(b.a)throw A.b(A.K("exponent must be positive: "+b.k(0),null))
if(c.J(0,$.ae())<=0)throw A.b(A.K("modulus must be strictly positive: "+c.k(0),null))
if(b.c===0)return $.ak()
s=c.c
r=2*s+4
q=b.gC(0)
if(q<=0)return $.ak()
p=c.b
o=s-1
if(!(o>=0&&o<p.length))return A.a(p,o)
n=new A.jo(c,c.n(0,16-B.a.gC(p[o])))
m=new Uint16Array(r)
l=new Uint16Array(r)
k=new Uint16Array(s)
j=n.fh(this,k)
for(i=j-1;i>=0;--i){if(!(i<s))return A.a(k,i)
p=k[i]
if(!(i<r))return A.a(m,i)
m[i]=p}for(h=q-2,g=j;h>=0;--h){f=n.fX(m,g,l)
if(b.bR(0,$.ak().n(0,h)).c!==0)g=n.eQ(m,A.qJ(l,f,k,j,m))
else{g=f
e=l
l=m
m=e}}p=A.a9(g,m)
return new A.T(!1,m,p)},
dF(a,b){var s,r=this,q=$.ae()
if(b.J(0,q)<=0)throw A.b(A.K("Modulus must be strictly positive: "+b.k(0),null))
s=b.J(0,$.ak())
if(s===0)return q
return A.nD(b,r.a||A.ap(r.b,r.c,b.b,b.c)>=0?r.B(0,b):r,!0)},
fN(a,b){var s=this
if(s.c===0)return b.a?b.af(0):b
if(b.c===0)return s.a?s.af(0):s
return A.nD(s,b,!1)},
cs(a){var s,r,q,p
for(s=this.c-1,r=this.b,q=r.length,p=0;s>=0;--s){if(!(s<q))return A.a(r,s)
p=p*65536+r[s]}return this.a?-p:p},
k(a){var s,r,q,p,o,n=this,m=n.c
if(m===0)return"0"
if(m===1){if(n.a){m=n.b
if(0>=m.length)return A.a(m,0)
return B.a.k(-m[0])}m=n.b
if(0>=m.length)return A.a(m,0)
return B.a.k(m[0])}s=A.i([],t.s)
m=n.a
r=m?n.af(0):n
while(r.c>1){q=$.mB()
if(q.c===0)A.d(B.H)
p=r.bl(q).k(0)
B.b.l(s,p)
o=p.length
if(o===1)B.b.l(s,"000")
if(o===2)B.b.l(s,"00")
if(o===3)B.b.l(s,"0")
r=r.cO(q)}q=r.b
if(0>=q.length)return A.a(q,0)
B.b.l(s,B.a.k(q[0]))
if(m)B.b.l(s,"-")
return new A.c0(s,t.bJ).bw(0)},
df(a){if(a<10)return 48+a
return 97+a-10},
am(a,b){var s,r,q,p,o,n,m,l=this
if(b<2||b>36)throw A.b(A.ad(b,2,36,null,null))
s=l.c
if(s===0)return"0"
if(s===1){s=l.b
if(0>=s.length)return A.a(s,0)
r=B.a.am(s[0],b)
if(l.a)return"-"+r
return r}if(b===16)return l.iG()
q=A.c4(b)
p=A.i([],t.t)
s=l.a
o=s?l.af(0):l
for(n=q.c===0;o.c!==0;){if(n)A.d(B.H)
m=o.bl(q).cs(0)
o=o.cO(q)
B.b.l(p,l.df(m))}r=A.bI(new A.c0(p,t.c5),0,null)
if(s)return"-"+r
return r},
iG(){var s,r,q,p,o,n,m,l=this,k=A.i([],t.t)
for(s=l.c-1,r=l.b,q=r.length,p=0;p<s;++p){if(!(p<q))return A.a(r,p)
o=r[p]
for(n=0;n<4;++n){B.b.l(k,l.df(o&15))
o=o>>>4}}if(!(s>=0&&s<q))return A.a(r,s)
m=r[s]
while(m!==0){B.b.l(k,l.df(m&15))
m=m>>>4}if(l.a)B.b.l(k,45)
return A.bI(new A.c0(k,t.c5),0,null)},
$idr:1,
$iaJ:1}
A.jp.prototype={
$2(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
$S:62}
A.jq.prototype={
$1(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
$S:15}
A.jo.prototype={
fh(a,b){var s,r,q,p,o,n,m=a.a
if(!m){s=this.a
s=A.ap(a.b,a.c,s.b,s.c)>=0}else s=!0
if(s){s=this.a
r=a.bl(s)
if(m&&r.c>0)r=r.v(0,s)
q=r.c
p=r.b}else{q=a.c
p=a.b}for(m=p.length,s=b.$flags|0,o=q;--o,o>=0;){if(!(o<m))return A.a(p,o)
n=p[o]
s&2&&A.c(b)
if(!(o<b.length))return A.a(b,o)
b[o]=n}return q},
eQ(a,b){var s
if(b<this.a.c)return b
s=A.a9(b,a)
return this.fh(new A.T(!1,a,s).bl(this.b),a)},
fX(a,b,c){var s,r,q,p,o,n=A.a9(b,a),m=new A.T(!1,a,n),l=m.U(0,m)
for(s=l.c,n=l.b,r=n.length,q=c.$flags|0,p=0;p<s;++p){if(!(p<r))return A.a(n,p)
o=n[p]
q&2&&A.c(c)
if(!(p<c.length))return A.a(c,p)
c[p]=o}for(n=2*b;s<n;++s){q&2&&A.c(c)
if(!(s>=0&&s<c.length))return A.a(c,s)
c[s]=0}return this.eQ(c,n)}}
A.bx.prototype={
aF(a,b){return B.a.aF(this.a,t.D.a(b).gjS())},
a3(a,b){if(b==null)return!1
return b instanceof A.bx&&this.a===b.a},
gL(a){return B.a.gL(this.a)},
J(a,b){return B.a.J(this.a,t.D.a(b).a)},
k(a){var s,r,q,p,o=this.a,n=B.a.p(o,36e8)
o%=36e8
s=B.a.p(o,6e7)
o%=6e7
r=s<10?"0":""
q=B.a.p(o,1e6)
p=q<10?"0":""
return""+n+":"+r+s+":"+p+q+"."+B.e.dH(B.a.k(o%1e6),6,"0")},
$iaJ:1}
A.jH.prototype={
k(a){return this.er()}}
A.Q.prototype={
gbh(){return A.q5(this)}}
A.eR.prototype={
k(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.f4(s)
return"Assertion failed"}}
A.bK.prototype={}
A.aP.prototype={
gcR(){return"Invalid argument"+(!this.a?"(s)":"")},
gcQ(){return""},
k(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.H(p),n=s.gcR()+q+o
if(!s.a)return n
return n+s.gcQ()+": "+A.f4(s.gdB())},
gdB(){return this.b}}
A.bF.prototype={
gdB(){return A.o3(this.b)},
gcR(){return"RangeError"},
gcQ(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.H(q):""
else if(q==null)s=": Not greater than or equal to "+A.H(r)
else if(q>r)s=": Not in inclusive range "+A.H(r)+".."+A.H(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.H(r)
return s}}
A.f8.prototype={
gdB(){return A.z(this.b)},
gcR(){return"RangeError"},
gcQ(){if(A.z(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
$ibF:1,
gj(a){return this.f}}
A.bn.prototype={
k(a){return"Unsupported operation: "+this.a}}
A.fI.prototype={
k(a){return"UnimplementedError: "+this.a},
$ibn:1}
A.bl.prototype={
k(a){return"Bad state: "+this.a}}
A.f1.prototype={
k(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.f4(s)+"."}}
A.fv.prototype={
k(a){return"Out of Memory"},
gbh(){return null},
$iQ:1}
A.e1.prototype={
k(a){return"Stack Overflow"},
gbh(){return null},
$iQ:1}
A.jI.prototype={
k(a){return"Exception: "+this.a}}
A.h.prototype={
k(a){var s,r,q,p,o,n,m,l,k,j,i,h=this.a,g=""!==h?"FormatException: "+h:"FormatException",f=this.c,e=this.b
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
k=""}return g+l+B.e.a6(e,i,j)+k+"\n"+B.e.U(" ",f-i+l.length)+"^\n"}else return f!=null?g+(" (at offset "+A.H(f)+")"):g}}
A.fd.prototype={
gbh(){return null},
k(a){return"IntegerDivisionByZeroException"},
$iQ:1,
$ibn:1}
A.l.prototype={
ft(a,b,c){var s=A.q(this)
return A.q_(this,s.O(c).h("1(l.E)").a(b),s.h("l.E"),c)},
bv(a,b,c,d){var s,r
d.a(b)
A.q(this).O(d).h("1(1,l.E)").a(c)
for(s=this.gE(this),r=b;s.u();)r=c.$2(r,s.gD())
return r},
by(a,b){var s=A.q(this).h("l.E")
if(b)s=A.b7(this,s)
else{s=A.b7(this,s)
s.$flags=1
s=s}return s},
fG(a){return this.by(0,!0)},
gj(a){var s,r=this.gE(this)
for(s=0;r.u();)++s
return s},
gT(a){return!this.gE(this).u()},
gaR(a){return!this.gT(this)},
aI(a,b){return A.no(this,b,A.q(this).h("l.E"))},
gaO(a){var s,r=this.gE(this)
if(!r.u())throw A.b(A.dD())
s=r.gD()
if(r.u())throw A.b(A.n6())
return s},
a2(a,b){var s,r
A.aE(b,"index")
s=this.gE(this)
for(r=b;s.u();){if(r===0)return s.gD();--r}throw A.b(A.i4(b,b-r,this,"index"))},
k(a){return A.pQ(this,"(",")")}}
A.aC.prototype={
k(a){return"MapEntry("+A.H(this.a)+": "+A.H(this.b)+")"}}
A.at.prototype={
gL(a){return A.E.prototype.gL.call(this,0)},
k(a){return"null"}}
A.E.prototype={$iE:1,
a3(a,b){return this===b},
gL(a){return A.dV(this)},
k(a){return"Instance of '"+A.fy(this)+"'"},
gX(a){return A.uA(this)},
toString(){return this.k(this)}}
A.hd.prototype={
k(a){return""},
$ic1:1}
A.ir.prototype={
gj3(){var s,r=this.b
if(r==null)r=$.lK.$0()
s=r-this.a
if($.my()===1000)return s
return B.a.p(s,1000)}}
A.fB.prototype={
gD(){return this.d},
u(){var s,r,q,p=this,o=p.b=p.c,n=p.a,m=n.length
if(o===m){p.d=-1
return!1}if(!(o<m))return A.a(n,o)
s=n.charCodeAt(o)
r=o+1
if((s&64512)===55296&&r<m){if(!(r<m))return A.a(n,r)
q=n.charCodeAt(r)
if((q&64512)===56320){p.c=r+1
p.d=A.rw(s,q)
return!0}}p.c=r
p.d=s
return!0},
$iL:1}
A.bm.prototype={
gj(a){return this.a.length},
k(a){var s=this.a
return s.charCodeAt(0)==0?s:s},
$iqe:1}
A.ig.prototype={
k(a){return"Promise was rejected with a value of `"+(this.a?"undefined":"null")+"`."}}
A.le.prototype={
$1(a){return this.a.c7(this.b.h("0/?").a(a))},
$S:5}
A.lf.prototype={
$1(a){if(a==null)return this.a.dq(new A.ig(a===undefined))
return this.a.dq(a)},
$S:5}
A.h_.prototype={
h9(){var s=self.crypto
if(s!=null)if(s.getRandomValues!=null)return
throw A.b(A.c3("No source of cryptographically secure random numbers available."))},
fz(a){var s,r,q,p,o,n,m,l,k=null
if(a<=0||a>4294967296)throw A.b(new A.bF(k,k,!1,k,k,"max must be in range 0 < max \u2264 2^32, was "+a))
if(a>255)if(a>65535)s=a>16777215?4:3
else s=2
else s=1
r=this.a
r.$flags&2&&A.c(r,11)
r.setUint32(0,0,!1)
q=4-s
p=A.z(Math.pow(256,s))
for(o=a-1,n=(a&o)===0;;){crypto.getRandomValues(J.cc(B.Y.gP(r),q,s))
m=r.getUint32(0,!1)
if(n)return(m&o)>>>0
l=m%a
if(m-l+a<p)return l}},
$iq9:1}
A.f3.prototype={}
A.i3.prototype={
h4(a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a1.length
for(s=0;s<a0;++s){r=a1[s]
if(r>a.b)a.b=r
if(r<a.c)a.c=r}r=a.b
if(r>15)throw A.b(B.bo)
q=r+1
p=new Uint16Array(q)
for(o=0;o<a0;++o){n=a1[o]
if(n!==0){if(!(n>=0&&n<q))return A.a(p,n)
m=p[n]
if(!(n<q))return A.a(p,n)
p[n]=m+1}}for(l=1,k=1;k<=r;++k){l=(l<<1>>>0)-p[k]
if(l<0)throw A.b(B.cP)}if(l>0)q=r>(a2?0:1)
else q=!1
if(q)throw A.b(B.cr)
j=B.a.n(1,r)
r=a.a=new Uint32Array(j)
for(q=a.b,m=a1.length,i=1,h=0,g=2;i<=q;){for(f=i<<16,s=0;s<a0;++s){if(!(s<m))return A.a(a1,s)
if(a1[s]===i){for(e=h,d=0,c=0;c<i;++c){d=(d<<1|e&1)>>>0
e=e>>>1}for(b=(f|s)>>>0,c=d;c<j;c+=g){if(!(c>=0&&c<j))return A.a(r,c)
r[c]=b}++h}}++i
h=h<<1>>>0
g=g<<1>>>0}}}
A.iy.prototype={}
A.kd.prototype={
iZ(a,b,c,d,e){var s,r=e,q=a.a
a.a=B.G
try{s=A.ow("zlib",e,r,new A.ke(this,a,b,e,!1))
return s}finally{a.sdm(q)}},
hv(a,b,c,d){var s,r,q,p,o,n,m,l,k,j="Invalid zlib checksum",i=a.c,h=a.d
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
if((o>>>5&1)!==0){a.dJ()
return!1}n=b instanceof A.b9&&b.b===0
h=n?b:null
r=null
q=a.b
i=q==null?0:q.length-i
if(i>=0&&i<8192)i=i<16?64:i*4
else i=r
if(h==null){if(i==null)i=32768
i=new A.b9(new Uint8Array(i),B.n)}else i=h
m=new A.f9(a,i,!0)
m.ey()
l=m.c.aY()
if(n){if(!m.f)return!1
i=a.b
if((i==null?0:i.length-a.c)<4)return!1
k=a.dJ()
if(c&&k!==A.mj(l,1))throw A.b(A.ls(j))
break A}if(!m.f){b.ao(l)
return!1}i=a.b
if((i==null?0:i.length-a.c)<4){b.ao(l)
return!1}k=a.dJ()
if(c)if(k!==A.mj(l,1)){b.ao(l)
throw A.b(A.ls(j))}s=l
break A}if(s!=null)b.ao(s)
return!0}}
A.ke.prototype={
$0(){var s=this
return s.a.hv(s.b,s.c,s.d,s.e)},
$S:6}
A.iA.prototype={}
A.kf.prototype={
ja(a,b,c,d,e){var s=b.a
b.a=B.G
try{this.iM(a,b,c,e)}finally{b.sdm(s)}},
iM(a,b,c,d){var s,r,q,p,o,n,m,l,k,j
if(d===8)s=9
else s=d==null?15:d
r=(s-8<<4|8)>>>0
b.K(r)
q=r*256
for(p=0;o=(p|0)>>>0,B.a.B(q+o,31)!==0;)++p
b.K(o)
n=a.c
m=A.ux(a)
a.c=n
o=d==null?15:d
l=a.gj(0)
A.pL(a,l,6,b,o)
o=m&255
l=m>>>24&255
k=m>>>16&255
j=m>>>8&255
if(b.a===B.G){b.K(l)
b.K(k)
b.K(j)
b.K(o)}else{b.K(o)
b.K(j)
b.K(k)
b.K(l)}}}
A.d1.prototype={
er(){return"_DeflateFlushMode."+this.b}}
A.i1.prototype={
hZ(a,b,c){var s,r,q,p,o,n,m=this
if(c===8)c=9
s=!0
if(c>=9)if(c<=15)s=a>9
if(s)throw A.b(A.K("Invalid Deflate parameters",null))
r=m.hS(a)
if(r==null)return!1
$.bi.b=r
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
m.cf=s
m.xr=3*s
m.k4=a
m.w=m.x=m.ok=0
m.c=113
m.d=0
s=m.p4
s.a=m.p1
s.c=$.p9()
s=m.R8
s.a=m.p2
s.c=$.p8()
s=m.RG
s.a=m.p3
s.c=$.p7()
m.ak=m.aj=0
m.bI=8
m.ez()
m.ay=2*m.Q
m.k2=m.fr=m.id=0
m.fx=m.k3=2
m.cx=m.go=0
return!0},
hA(a){var s,r,q,p,o=this,n=o.x
n===$&&A.e()
if(n!==0)o.cY()
n=o.a
s=n.c
n=n.d
n===$&&A.e()
r=!0
if(s>=n){n=o.k2
n===$&&A.e()
if(n===0)n=a!==B.P&&o.c!==666
else n=r}else n=r
if(n){switch($.bi.a7().e){case 0:q=o.hD(a)
break
case 1:q=o.hB(a)
break
case 2:q=o.hC(a)
break
default:q=-1
break}n=q===2
if(n||q===3)o.c=666
if(q===0||n)return 0
if(q===1){if(a===B.eY){o.Y(2,3)
n=$.ll()
o.bm(256,n)
o.fd()
s=o.bI
s===$&&A.e()
r=o.ak
r===$&&A.e()
if(1+s+10-r<9){o.Y(2,3)
o.bm(256,n)
o.fd()}o.bI=7}else{o.f7(0,0,!1)
if(a===B.eZ){n=o.cy
n===$&&A.e()
s=o.CW
p=0
for(;p<n;++p){s===$&&A.e()
s.$flags&2&&A.c(s)
if(!(p<s.length))return A.a(s,p)
s[p]=0}}}o.cY()}}if(a!==B.I)return 0
return 1},
ez(){var s=this,r=s.p1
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
s.y2=s.cg=s.aM=s.bt=0},
d5(a,b){var s,r,q,p,o,n,m=this.ry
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
o=A.n2(a,o,m[r],p)}else o=!1
if(o)++r
if(!(r>=0&&r<573))return A.a(m,r)
if(A.n2(a,s,m[r],p))break
o=m[r]
q&2&&A.c(m)
if(!(b>=0&&b<573))return A.a(m,b)
m[b]=o
n=r<<1>>>0
b=r
r=n}q&2&&A.c(m)
if(!(b>=0&&b<573))return A.a(m,b)
m[b]=s},
eW(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=a.length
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
hi(){var s,r,q=this,p=q.p1
p===$&&A.e()
s=q.p4.b
s===$&&A.e()
q.eW(p,s)
s=q.p2
s===$&&A.e()
p=q.R8.b
p===$&&A.e()
q.eW(s,p)
q.RG.cM(q)
for(r=18;r>=3;--r){p=q.p3
p===$&&A.e()
s=$.mF()
if(!(r<s.length))return A.a(s,r)
s=s[r]*2+1
if(!(s<78))return A.a(p,s)
if(p[s]!==0)break}p=q.aM
p===$&&A.e()
q.aM=p+(3*(r+1)+5+5+4)
return r},
iy(a,b,c){var s,r,q,p,o=this
o.Y(a-257,5)
s=b-1
o.Y(s,5)
o.Y(c-4,4)
for(r=0;r<c;++r){q=o.p3
q===$&&A.e()
p=$.mF()
if(!(r<p.length))return A.a(p,r)
p=p[r]*2+1
if(!(p<78))return A.a(q,p)
o.Y(q[p],3)}q=o.p1
q===$&&A.e()
o.eX(q,a-1)
q=o.p2
q===$&&A.e()
o.eX(q,s)},
eX(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=a.length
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
g.Y(h&65535,i[j]&65535)}while(--n,n!==0)}else if(s!==0){if(s!==o){m=g.p3
m===$&&A.e()
j=s*2
if(!(j<78))return A.a(m,j)
i=m[j];++j
if(!(j<78))return A.a(m,j)
g.Y(i&65535,m[j]&65535);--n}m=g.p3
m===$&&A.e()
g.Y(m[32]&65535,m[33]&65535)
g.Y(n-3,2)}else{m=g.p3
if(n<=10){m===$&&A.e()
g.Y(m[34]&65535,m[35]&65535)
g.Y(n-3,3)}else{m===$&&A.e()
g.Y(m[36]&65535,m[37]&65535)
g.Y(n-11,7)}}}if(l===0){q=k
r=138}else if(s===l){q=k
r=6}else{r=7
q=4}o=s
n=0}},
ip(a,b,c){var s,r,q=this
if(c===0)return
s=q.f
s===$&&A.e()
r=q.x
r===$&&A.e()
B.d.F(s,r,r+c,a,b)
q.x=q.x+c},
ar(a){var s,r=this.f
r===$&&A.e()
s=this.x
s===$&&A.e()
this.x=s+1
r.$flags&2&&A.c(r)
if(!(s>=0&&s<r.length))return A.a(r,s)
r[s]=a},
bm(a,b){var s,r=a*2,q=b.length
if(!(r<q))return A.a(b,r)
s=b[r];++r
if(!(r<q))return A.a(b,r)
this.Y(s&65535,b[r]&65535)},
Y(a,b){var s,r=this,q=r.ak
q===$&&A.e()
s=r.aj
if(q>16-b){s===$&&A.e()
q=r.aj=(s|B.a.n(a,q)&65535)>>>0
r.ar(q)
r.ar(A.aL(q,8))
r.aj=A.aL(a,16-r.ak)
r.ak=r.ak+(b-16)}else{s===$&&A.e()
r.aj=(s|B.a.n(a,q)&65535)>>>0
r.ak=q+b}},
bG(a,b){var s,r,q,p,o,n=this,m=n.f
m===$&&A.e()
s=n.cf
s===$&&A.e()
r=n.y2
r===$&&A.e()
r=s+r*2
s=A.aL(a,8)
m.$flags&2&&A.c(m)
if(!(r<m.length))return A.a(m,r)
m[r]=s
s=n.f
r=n.cf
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
m[s]=r+1}else{m=n.cg
m===$&&A.e()
n.cg=m+1
m=n.p1
m===$&&A.e()
s=$.mH()
if(!(b>=0&&b<s.length))return A.a(s,b)
s=(s[b]+256+1)*2
if(!(s<1146))return A.a(m,s)
r=m[s]
m.$flags&2&&A.c(m)
m[s]=r+1
r=n.p2
r===$&&A.e()
s=A.nM(a-1)*2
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
r=$.lk()
if(!(o<r.length))return A.a(r,o)
p+=q*(5+r[o])}p=A.aL(p,3)
r=n.cg
r===$&&A.e()
q=n.y2
if(r<q/2&&p<(m-s)/2)return!0
m=q}s=n.y1
s===$&&A.e()
return m===s-1},
ed(a,b){var s,r,q,p,o,n,m,l,k=this,j=k.y2
j===$&&A.e()
if(j!==0){s=0
do{j=k.f
j===$&&A.e()
r=k.cf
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
if(o===0)k.bm(n,a)
else{j=$.mH()
if(!(n<j.length))return A.a(j,n)
m=j[n]
k.bm(m+256+1,a)
j=$.mG()
if(!(m<j.length))return A.a(j,m)
l=j[m]
if(l!==0){j=$.p5()
if(!(m<j.length))return A.a(j,m)
k.Y(n-j[m],l)}--o
m=A.nM(o)
k.bm(m,b)
j=$.lk()
if(!(m<j.length))return A.a(j,m)
l=j[m]
if(l!==0){j=$.p4()
if(!(m<j.length))return A.a(j,m)
k.Y(o-j[m],l)}}}while(s<k.y2)}k.bm(256,a)
if(513>=a.length)return A.a(a,513)
k.bI=a[513]},
fS(){var s,r,q,p,o
for(s=this.p1,r=0,q=0;r<7;){s===$&&A.e()
p=r*2
if(!(p<1146))return A.a(s,p)
q+=s[p];++r}for(o=0;r<128;){s===$&&A.e()
p=r*2
if(!(p<1146))return A.a(s,p)
o+=s[p];++r}while(r<256){s===$&&A.e()
p=r*2
if(!(p<1146))return A.a(s,p)
q+=s[p];++r}this.y=q>A.aL(o,2)?0:1},
fd(){var s=this,r=s.ak
r===$&&A.e()
if(r===16){r=s.aj
r===$&&A.e()
s.ar(r)
s.ar(A.aL(r,8))
s.ak=s.aj=0}else if(r>=8){r=s.aj
r===$&&A.e()
s.ar(r)
s.aj=A.aL(s.aj,8)
s.ak=s.ak-8}},
e6(){var s=this,r=s.ak
r===$&&A.e()
if(r>8){r=s.aj
r===$&&A.e()
s.ar(r)
s.ar(A.aL(r,8))}else if(r>0){r=s.aj
r===$&&A.e()
s.ar(r)}s.ak=s.aj=0},
b0(a){var s,r,q,p,o,n=this,m=n.fr
m===$&&A.e()
if(m>=0)s=m
else s=-1
r=n.id
r===$&&A.e()
m=r-m
r=n.k4
r===$&&A.e()
if(r>0){if(n.y===2)n.fS()
n.p4.cM(n)
n.R8.cM(n)
q=n.hi()
r=n.aM
r===$&&A.e()
p=A.aL(r+3+7,3)
r=n.bt
r===$&&A.e()
o=A.aL(r+3+7,3)
if(o<=p)p=o}else{o=m+5
p=o
q=0}if(m+4<=p&&s!==-1)n.f7(s,m,a)
else if(o===p){n.Y(2+(a?1:0),3)
n.ed($.ll(),$.mI())}else{n.Y(4+(a?1:0),3)
m=n.p4.b
m===$&&A.e()
s=n.R8.b
s===$&&A.e()
n.iy(m+1,s+1,q+1)
s=n.p1
s===$&&A.e()
m=n.p2
m===$&&A.e()
n.ed(s,m)}n.ez()
if(a)n.e6()
n.fr=n.id
n.cY()},
hD(a){var s,r,q,p,o,n=this,m=n.r
m===$&&A.e()
s=m-5
s=65535>s?s:65535
for(m=a===B.P;;){r=n.k2
r===$&&A.e()
if(r<=1){n.cU()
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
n.b0(!1)}r=n.id
q=n.fr
o=n.Q
o===$&&A.e()
if(r-q>=o-262)n.b0(!1)}m=a===B.I
n.b0(m)
return m?3:1},
f7(a,b,c){var s,r=this
r.Y(c?1:0,3)
r.e6()
r.bI=8
r.ar(b)
r.ar(A.aL(b,8))
s=(~b>>>0)+65536&65535
r.ar(s)
r.ar(A.aL(s,8))
s=r.ax
s===$&&A.e()
r.ip(s,a,b)},
cU(){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a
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
B.d.F(r,0,s,r,s)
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
l=h.iq(s,h.id+h.k2,p)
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
hB(a){var s,r,q,p,o,n,m,l,k,j,i,h=this
for(s=a===B.P,r=$.bi.a,q=0;;){p=h.k2
p===$&&A.e()
if(p<262){h.cU()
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
if(p!==2)h.fx=h.eE(q)}p=h.fx
p===$&&A.e()
o=h.id
if(p>=3){o===$&&A.e()
j=h.bG(o-h.k1,p-3)
p=h.k2
o=h.fx
p-=o
h.k2=p
n=$.bi.b
if(n===$.bi)A.d(A.i9(r))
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
j=h.bG(0,p[o]&255)
h.k2=h.k2-1
h.id=h.id+1}if(j)h.b0(!1)}s=a===B.I
h.b0(s)
return s?3:1},
hC(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this
for(s=a===B.P,r=$.bi.a,q=0;;){p=g.k2
p===$&&A.e()
if(p<262){g.cU()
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
if(q!==0){n=$.bi.b
if(n===$.bi)A.d(A.i9(r))
if(p<n.b){p=g.id
p===$&&A.e()
o=g.Q
o===$&&A.e()
o=(p-q&65535)<=o-262
p=o}else p=o}else p=o
o=2
if(p){p=g.ok
p===$&&A.e()
if(p!==2){p=g.eE(q)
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
i=g.bG(p-1-g.fy,o-3)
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
if(i)g.b0(!1)}else{p=g.go
p===$&&A.e()
if(p!==0){p=g.ax
p===$&&A.e()
o=g.id
o===$&&A.e();--o
if(!(o>=0&&o<p.length))return A.a(p,o)
if(g.bG(0,p[o]&255))g.b0(!1)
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
g.bG(0,s[r]&255)
g.go=0}s=a===B.I
g.b0(s)
return s?3:1},
eE(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=$.bi.a7().d,a0=b.id
a0===$&&A.e()
s=b.k3
s===$&&A.e()
r=b.Q
r===$&&A.e()
r-=262
q=a0>r?a0-r:0
p=$.bi.a7().c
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
if(b.k3>=$.bi.a7().a)a=a>>>2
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
iq(a,b,c){var s,r,q,p,o,n,m=this
if(c!==0){s=m.a
r=s.c
s=s.d
s===$&&A.e()
s=r>=s}else s=!0
if(s)return 0
q=m.a.dI(c)
p=q.gj(0)
if(p===0)return 0
o=q.fH()
n=o.length
if(p>n)p=n
B.d.H(a,b,b+p,o)
m.e+=p
m.d=A.mk(o,m.d)
return p},
cY(){var s,r=this,q=r.x
q===$&&A.e()
s=r.f
s===$&&A.e()
r.b.b6(s,q)
s=r.w
s===$&&A.e()
r.w=s+q
q=r.x-q
r.x=q
if(q===0)r.w=0},
hS(a){switch(a){case 0:return new A.b2(0,0,0,0,0)
case 1:return new A.b2(4,4,8,4,1)
case 2:return new A.b2(4,5,16,8,1)
case 3:return new A.b2(4,6,32,32,1)
case 4:return new A.b2(4,4,16,16,2)
case 5:return new A.b2(8,16,32,32,2)
case 6:return new A.b2(8,16,128,128,2)
case 7:return new A.b2(8,32,128,256,2)
case 8:return new A.b2(32,128,258,1024,2)
case 9:return new A.b2(32,258,258,4096,2)}return null}}
A.b2.prototype={}
A.jU.prototype={
hQ(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=this,a3=a2.a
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
e=a4.aM
e===$&&A.e()
a4.aM=e+a*(m+b)
if(k){e=a4.bt
e===$&&A.e()
if(!(d<r.length))return A.a(r,d)
a4.bt=e+a*(r[d]+b)}}if(g===0)return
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
if(j!==m){e=a4.aM
e===$&&A.e()
if(!(n>=0&&n<i))return A.a(a3,n)
a4.aM=e+(m-j)*a3[n]
a3.$flags&2&&A.c(a3)
a3[k]=m}--f}}},
cM(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a.a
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
f=a1.aM
f===$&&A.e()
a1.aM=f-1
if(i){f=a1.bt
f===$&&A.e();++h
if(!(h<r.length))return A.a(r,h)
a1.bt=f-r[h]}}a.b=j
for(k=B.a.p(h,2);k>=1;--k)a1.d5(a0,k)
g=q
do{k=p[1]
i=a1.to--
if(!(i>=0&&i<573))return A.a(p,i)
i=p[i]
o&2&&A.c(p)
p[1]=i
a1.d5(a0,1)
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
a1.d5(a0,1)
if(a1.to>=2){g=b
continue}else break}while(!0)
s=--a1.x1
o=p[1]
if(!(s>=0&&s<573))return A.a(p,s)
p[s]=o
a.hQ(a1)
A.qP(a0,j,a1.rx)}}
A.k3.prototype={}
A.f9.prototype={
gaK(){var s=this.a
if(s==null)return s
s.d===$&&A.e()
return s},
ey(){var s,r,q,p=this
p.w=p.r=0
if(p.gaK()==null)return
s=p.c
if(!(s instanceof A.b9)){p.d=s
p.c=A.dU(B.n,32768)}try{for(;;){r=p.gaK()
q=r.c
r=r.d
r===$&&A.e()
if(!(q<r))break
if(!p.i6())return
p.ep(32768)}}finally{p.ep(0)
p.c=s
p.d=null}},
ep(a){var s,r,q,p,o=this.d
if(o==null)return
s=t.bl.a(this.c)
r=s.b-a
if(r<(a===0?1:1048576))return
q=s.aY()
o.ao(A.D(q,0,r))
p=A.dU(B.n,2097152)
p.ao(A.D(q,r,null))
this.c=p},
i6(){var s,r,q,p=this,o=p.gaK()
if(o!=null){s=o.c
r=o.d
r===$&&A.e()
r=s>=r
s=r}else s=!0
if(s)return!1
q=p.au(3)
s=(q&1)===0
switch(B.a.m(q,1)){case 0:if(p.ie()===-1)return!1
break
case 1:if(p.eh($.oP(),$.oO())===-1)return!1
break
case 2:if(p.ia()===-1)return!1
break
default:return!1}if(!s)p.f=!0
return s},
au(a){var s,r,q,p,o=this
if(a===0)return 0
while(s=o.w,s<a){s=o.gaK()
r=s.c
s=s.d
s===$&&A.e()
if(r>=s)return-1
s=o.gaK()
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
o.r=B.a.b9(r,a)
o.w=s-a
return(r&p-1)>>>0},
d7(a){var s,r,q,p,o,n,m=this,l=a.a
l===$&&A.e()
s=a.b
while(m.w<s){r=m.gaK()
q=r.c
r=r.d
r===$&&A.e()
if(q>=r)break
r=m.gaK()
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
m.r=B.a.b9(r,n)
m.w-=n
return o&65535},
ie(){var s,r,q=this
q.w=q.r=0
s=q.au(16)
if(s!==(q.au(16)^65535)>>>0)return-1
if(s>q.gaK().gj(0))return-1
r=q.gaK().dI(s)
q.c.bP(r)
return 0},
ia(){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.au(5)
if(f===-1)return-1
f+=257
if(f>286)return-1
s=g.au(5)
if(s===-1)return-1;++s
if(s>32)return-1
r=g.au(4)
if(r===-1)return-1
r+=4
if(r>19)return-1
q=new Uint8Array(19)
for(p=0;p<r;++p){o=g.au(3)
if(o===-1)return-1
n=B.ax[p]
if(!(n<19))return A.a(q,n)
q[n]=o}m=g.f2(q,!0)
if(m==null)return-1
n=f+s
l=new Uint8Array(n)
k=J.cc(B.d.gP(l),0,f)
j=J.cc(B.d.gP(l),f,s)
if(g.hY(n,m,l)===-1)return-1
i=g.f1(k)
n=i==null
h=n?null:g.f1(j)
if(n||h==null)return-1
return g.eh(i,h)},
f2(a,b){var s,r
t.L.a(a)
try{s=A.lx(a,b)
return s}catch(r){if(A.ab(r) instanceof A.h)throw r
else throw r}},
f1(a){return this.f2(a,!1)},
eh(a,b){var s,r,q,p,o,n,m,l,k,j=this
for(;;){s=j.d7(a)
if(s<0||s>285)return-1
if(s===256)break
if(s<256){j.c.K(s&255)
continue}r=s-257
if(!(r>=0&&r<31))return A.a(B.az,r)
q=j.au(B.az[r])
if(q<0)return-1
if(!(r<29))return A.a(B.ay,r)
p=B.ay[r]
o=j.d7(b)
if(o<0||o>29)return-1
if(!(o>=0&&o<30))return A.a(B.W,o)
n=j.au(B.W[o])
if(n<0)return-1
m=B.el[o]+n
if(m>=1){l=j.c
l=m>l.gj(l)}else l=!0
if(l)return-1
j.c.bO(m,p+q)}while(p=j.w,p>=8){j.w=p-8
p=j.gaK()
l=p.c
if(1>=l)p.c=0
else{k=p.d
k===$&&A.e()
if(1<=l-k)p.c=k
else p.c=l-1}}return 0},
hY(a,b,c){var s,r,q,p,o,n,m,l,k=this
for(s=0,r=0;r<a;){q=k.d7(b)
if(q===-1)return-1
p=0
switch(q){case 16:if(r===0)return-1
o=k.au(2)
if(o===-1)return-1
o+=3
if(r+o>a)return-1
for(n=c.$flags|0;m=o-1,o>0;o=m,r=l){l=r+1
n&2&&A.c(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=s}break
case 17:o=k.au(3)
if(o===-1)return-1
o+=3
if(r+o>a)return-1
for(n=c.$flags|0;m=o-1,o>0;o=m,r=l){l=r+1
n&2&&A.c(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=0}s=p
break
case 18:o=k.au(7)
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
A.ix.prototype={
du(a,b,c){var s,r=null
t.L.a(a)
s=A.dU(B.n,b<32768?b:r)
this.j_(A.dC(a,B.n,r,r),s,b,!1,r,!0)
return s.aY()},
j_(a,b,c,d,e,f){return A.ot(b,c,new A.iz(a,!0,!1,e))}}
A.iz.prototype={
$1(a){var s=this
return B.b5.iZ(s.a,a,s.c,s.d,s.b)},
$S:16}
A.e2.prototype={
gfn(){var s=this
return!s.r&&s.c===s.e&&s.b===s.w},
cz(a,b,c){var s,r,q,p,o,n,m,l,k=this
if(c<=0||b<0||b+c>a.length)return!1
s=b+c
r=s-1
q=a.length
if(!(r>=0&&r<q))return A.a(a,r)
p=a[r]
if(p===0)return!1
r=A.k(a,0,null)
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
jt(a){return B.a.ag(B.a.n(this.a,this.b),32-a)},
co(a){var s
if(a===0)return 0
s=this.jt(a)
this.b+=a
return s},
dK(){var s,r,q=this,p=q.b,o=q.w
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
A.fO.prototype={
dl(a5,a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=this,a3=B.a.A(1,a9),a4=$.mO()
if(!(a6<3))return A.a(a4,a6)
s=a4[a6]
r=$.mP()[a6]
q=$.mK()
a4=a2.e
p=a2.f
A.mt(a7,a8,a3,a4,p)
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
aQ(){var s=this,r=s.at,q=B.a.m(r,3),p=s.as,o=p-q,n=s.ay
if(o<n){s.at=r-(p-n<<3>>>0)
s.as=n
r=n}else{s.as=o
s.at=r&7
r=o}s.ax=s.ch.getUint32(r,!0)},
aw(a){var s,r,q
if(a===0)return 0
s=this.ax
r=this.at
q=B.a.ag(B.a.n(s,r),32-a)
this.at=r+a
return q},
iE(a){var s,r=this
if(a<=24)return r.aw(a)
s=r.aw(a-24)
r.aQ()
return s*16777216+r.aw(24)},
fE(b6,b7,b8,b9,c0,c1,c2,c3,c4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=this,a4="Sequences ran past the block",a5=a3.x,a6=a3.y,a7=a3.z,a8=a3.Q,a9=A.k(c1.c,0,null),b0=c1.r,b1=c0.c,b2=c1.e+c4,b3=b2+64,b4=b8+b9,b5=b4-1
if(!(b5>=0&&b5<b6.length))return A.a(b6,b5)
s=b6[b5]
if(s===0)throw A.b(A.aw("Bitstream ends in a zero byte"))
if(b9>=4){a3.ay=b8
r=32}else{a3.ay=b4-4
r=b9<<3>>>0}a3.ch=b7
b4-=4
a3.as=b4
a3.ax=b7.getUint32(b4,!0)
a3.at=8-(B.a.gC(s)-1)
b4=a3.a
b5=a3.b
q=b4[0]+a3.aw(b5[0])
a3.aQ()
p=b4[1]+a3.aw(b5[1])
a3.aQ()
o=b4[2]+a3.aw(b5[2])
n=c2[0]
m=c2[1]
l=c2[2]
k=c1.e
for(b4=a9.$flags|0,b5=b0!==0,j=c3,i=b3;j>0;--j){a3.aQ()
if(!(p>=0&&p<1440))return A.a(a8,p)
h=a8[p]+a3.iE(a7[p])
a3.aQ()
if(!(o>=0&&o<1440))return A.a(a8,o)
g=a8[o]+a3.aw(a7[o])
a3.aQ()
if(!(q>=0&&q<1440))return A.a(a8,q)
f=a8[q]+a3.aw(a7[q])
if(j!==1){a3.aQ()
q=a5[q]+a3.aw(a6[q])
a3.aQ()
o=a5[o]+a3.aw(a6[o])
a3.aQ()
p=a5[p]+a3.aw(a6[p])}if(h>3){e=h-3
l=m
m=n
n=e}else{d=f===0?h+1:h
if(d===1)e=n
else{if(d===2){e=m
c=e}else{if(d===3){e=l
c=e}else{e=n-1
if(e===0)throw A.b(A.aw("Repeat offset underflows"))
c=e}l=m}m=n
n=c}}b=k+f
a=b+g
if(a>b2)throw A.b(A.aw(a4))
A.nB(a9,k,i,f)
i+=f
a0=b-e
if(a0<0){a0+=b0
if(!b5||a0<=b)throw A.b(A.aw("Match offset "+e+" reaches before the start of the output"))
k=A.qy(c1.c,b,a0,g,b0)
continue}if(e>=8){A.nB(a9,b,a0,g)
k=a}else for(k=b;k<a;a0=a1,k=b){b=k+1
a1=a0+1
a2=a9.getUint8(a0)
b4&2&&A.c(a9,9)
a9.setUint8(k,a2)}}if(k>b2||i>b3+b1)throw A.b(A.aw(a4))
if(a3.as!==a3.ay||a3.at!==r)throw A.b(A.aw("Sequence bitstream was not fully consumed"))
b4=k+(b3+b1-i)
if(b4>b2)throw A.b(A.aw("Block output is larger than a block"))
b5=c1.c
B.d.F(b5,k,b4,b5,i)
c2.$flags&2&&A.c(c2)
if(0>=3)return A.a(c2,0)
c2[0]=n
if(1>=3)return A.a(c2,1)
c2[1]=m
if(2>=3)return A.a(c2,2)
c2[2]=l
return b4}}
A.e3.prototype={
M(a,b,c){this.dj(c>=32?b:(b&B.a.n(1,c)-1)>>>0,c)
return},
dj(a,b){var s=this,r=s.d&63
if(r>=32)s.c=(s.c|A.mv(a,r-32))>>>0
else{s.b=(s.b|A.mv(a,r))>>>0
if(r>0)s.c=(s.c|B.a.ag(a,32-r))>>>0}s.d+=b
return},
R(){var s,r=this,q=B.a.m(r.d,3),p=r.a,o=r.e,n=r.b
p.$flags&2&&A.c(p,11)
p.setUint32(o,n,!0)
p.setUint32(r.e+4,r.c,!0)
r.e+=q
r.d&=7
s=q<<3&63
if(s>=32){r.b=B.a.ag(r.c,s-32)
r.c=0}else if(s>0){r.b=(B.a.bn(r.b,s)|A.mv(r.c,32-s))>>>0
r.c=B.a.bn(r.c,s)}return},
a1(){var s,r=this
r.dj(1,1)
r.R()
s=r.e
return s+(r.d>0?1:0)}}
A.iG.prototype={
k(a){return"ZstdBlockException: "+this.a}}
A.iE.prototype={
dt(a,b,c,d,e,f){var s,r,q,p,o,n,m,l=b+3
if(l>c)A.rn()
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
if(n>f)A.rp(n)
switch(o>>>1&3){case 0:if(l+n>c)A.tq()
d.aW(n)
m=d.e
s=m+n
B.d.F(d.c,m,s,a,l)
d.e=s
return 3+n
case 1:if(l>=c)A.tC()
d.aW(n)
m=d.e
r=d.c
q=m+n
if(!(l>=0&&l<s))return A.a(a,l)
B.d.N(r,m,q,a[l])
d.e=q
return 4
case 2:s=l+n
if(s>c)A.rx()
d.aW(f*2+128)
r=this.a
this.b.iW(a,l+r.dt(a,l,s,f,d.c,d.e+f+64),s,r,d,e,f)
return 3+n
default:A.tB()}}}
A.iF.prototype={
jx(a,b,c,d){var s,r,q,p=this,o=null,n=p.b
n.p4=c
n.jw(a,b,c)
s=p.r
if(s!=null)s.jf(a,b,c)
s=p.d
s.dE(d)
if(d.e){r=p.a
r.jn(d.r,d.f.b)
q=n.k4
q.cx=r.e?r.a:o
n=s.x
q.cy=n.e?n.a:o
n=s.y
q.db=n.e?n.a:o
n=s.z
q.dx=n.e?n.a:o}},
fj(a2,a3,a4,a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this,a1=a0.at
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
if(n!=null&&m!=null){n.fO(a2,A.k(a2,0,null),a3,a4,m)
a0.b.p1=m}else if(l!=null)a0.b.p1=l
k=a0.b
j=a0.c
j.r=j.e=0
k.rx=!1
i=k.p2
if(i<a5)i=k.p2=a5
if(a3>i+384){h=a3-i-384
k.p2=a3-(h<192?h:192)}g=A.k(a2,0,null)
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
k.eI(a2,g,a3,a4,a5,j,i)
j.r=j.e=0
k.ae()}k.eI(a2,g,a3,a4,a5,j,a8)}else if(d===0)if(k.eO(a4,a5))k.ic(a2,g,a3,a4,a5,j,a8)
else k.ib(a2,g,a3,a4,a5,j,a8)
else if(d===1)if(k.eO(a4,a5))k.i9(a2,g,a3,a4,a5,j,a8)
else k.i8(a2,g,a3,a4,a5,j,a8)
else k.i7(a2,g,a3,a4,a5,j,a8,d===4)
if(l!=null)l.fU(s)
if(a0.x){c=a0.e.j1(a0.f,j,a0.a,a0.d)
if(c>0){a0.iK(a2,a3,s,a6,a7,a8,a1,c,q,p,o)
return}}b=j.e
a=a0.ea(a2,a3,s,0,j.r,0,b,a1)
if(a===1){a8.$flags&2&&A.c(a8)
a8[0]=q
a8[1]=p
a8[2]=o
A.e4(a6,a7,1,s)
if(!(a3>=0&&a3<a2.length))return A.a(a2,a3)
a6.K(a2[a3])
return}if(a>0){A.e4(a6,a7,2,a)
a6.ao(A.D(a0.f,0,a))
a0.d.az()
a0.a.az()
return}a8.$flags&2&&A.c(a8)
a8[0]=q
a8[1]=p
a8[2]=o}A.e4(a6,a7,0,s)
if(r)a6.ao(A.D(a2,a3,a4))},
iK(a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=this,a4=a3.y
a4.$flags&2&&A.c(a4)
a4[0]=b3
a4[1]=b4
a4[2]=b5
s=a3.z
B.j.aH(s,0,a4)
for(r=a3.Q,q=a3.c,p=a3.e.a,o=a5.length,n=a3.f,m=a3.d,l=m.x,k=m.y,m=m.z,j=a3.a,i=a6,h=0,g=0,f=0;f<=b2;++f,g=e){if(!(f<198))return A.a(p,f)
e=p[f]
d=q.cj(0,g)
c=q.cj(g,e)
b=e===q.r?q.e:d+c
a=c+q.jq(g,e)
h+=a
a0=f===b2
if(a0)a+=a7-h
B.j.aH(r,0,a4)
A.v6(a4,s,q,g,e)
a1=a3.ea(a5,i,a,g,e,d,b,b1)
a2=a0&&a9
if(a1>1){A.e4(a8,a2,2,a1)
a8.ao(A.D(n,0,a1))
l.az()
k.az()
m.az()
j.az()}else{if(a1===1){A.e4(a8,a2,1,a)
if(!(i>=0&&i<o))return A.a(a5,i)
a8.K(a5[i])}else{A.e4(a8,a2,0,a)
a8.ao(A.D(a5,i,i+a))}B.j.aH(a4,0,r)}i+=a}s=a4[0]
b0.$flags&2&&A.c(b0)
if(0>=3)return A.a(b0,0)
b0[0]=s
s=a4[1]
if(1>=3)return A.a(b0,1)
b0[1]=s
a4=a4[2]
if(2>=3)return A.a(b0,2)
b0[2]=a4},
ea(a,b,c,d,e,f,g,h){var s=this,r=e-d,q=r===0||B.a.V(g-f,r)>=20,p=s.f,o=s.c,n=s.a.j6(p,0,o.a,f,g,q),m=n+s.d.j5(p,n,o,d,e)
if(m>=c-(B.a.m(c,s.as)+2))m=0
if(!h&&m<25&&c>1&&A.qk(a,b,b+c))return 1
return m}}
A.iH.prototype={
fT(a,b,c,d,e,f){var s,r,q=c<d?c:d
if(q<131072||f<3)return q
s=e.a
if(!(s<6))return A.a(B.as,s)
r=B.as[s]
if(s===3&&e.r>1)r=3
return r===0?this.hP(a,b,q):this.hk(a,b,q,r-1)},
hP(a,b,c){var s,r,q,p,o,n,m=this,l=m.a
m.bC(a,b,512,l,1,8)
m.d=512
s=m.b
m.bC(a,b+c-512,512,s,1,8)
m.e=512
if(!m.el(0,8))return c
r=B.a.m(c,1)
q=m.c
m.bC(a,b+r-256,512,q,1,8)
p=m.cN(l,m.d,q,512,8)
o=m.cN(s,m.e,q,512,8)
n=p-o
if((n<0?-n:n)<87381)return r
return p>o?B.a.m(c,2):c-B.a.m(c,2)},
hk(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this
if(!(d>=0&&d<4))return A.a(B.aq,d)
s=B.aq[d]
r=B.dK[d]
q=f.a
f.bC(a,b,8191,q,s,r)
p=B.a.V(8191,s)
f.d=p
for(o=c-8192,n=f.b,m=q.$flags|0,l=3,k=8192;k<=o;k+=8192){f.bC(a,b+k,8191,n,s,r)
f.e=p
if(f.el(l,r))return k
for(j=B.a.A(1,r),i=0;i<j;++i){if(!(i<1024))return A.a(q,i)
h=q[i]
g=n[i]
m&2&&A.c(q)
q[i]=h+g}f.d=f.d+f.e
if(l>0)--l}return c},
bC(a,b,c,d,e,f){var s,r,q,p,o,n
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
p=B.a.ag(((o|a[p]<<8)>>>0)*2654435769>>>0,n)
if(!(p<1024))return A.a(d,p)
o=d[p]
r&2&&A.c(d)
if(!(p<1024))return A.a(d,p)
d[p]=o+1}},
el(a,b){var s=this
return s.cN(s.a,s.d,s.b,s.e,b)>=B.a.p(s.d*s.e*(14+a),16)},
cN(a,b,c,d,e){var s,r,q,p
for(s=B.a.A(1,e),r=0,q=0;q<s;++q){if(!(q<1024))return A.a(a,q)
p=a[q]*d-c[q]*b
r+=p<0?-p:p}return r}}
A.lO.prototype={}
A.iP.prototype={
k(a){return"ZstdFrameException: "+this.a}}
A.iQ.prototype={}
A.iN.prototype={
iX(a1,a2,a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=b.a,a0=a.a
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
B.D.aH(q.a,0,p.a)
q.b=p.b
a0.w=!0
s.dE(a7)}a0=b.b
s=r?null:a7.d
B.j.aH(a0,0,s==null?$.mL():s)
o=a5.e
if(o)b.c.ae()
n=a5.b
s=n<131072
m=s?n:131072
l=(s?n:131072)*2+128
a4.x=l
k=a4.gj(0)
for(j=a5.c,s=b.c,i=a4.b,r=j!=null,q=i!=null,h=a2;;){a4.aW(l)
g=a4.e
h+=a.dt(a1,h,a3,a4,a0,m)
if(o)s.an(a4.c,g,a4.e-g)
p=a4.f
f=a4.e
e=a4.w
d=p+f-e-k
if(r&&d>j){a4.e=g
if(r&&d!==j)A.d(A.aH("Frame produced "+d+" bytes against the "+A.H(j)+" it declared"))
p=g}else p=f
if(a4.z){g=a4.y
g=g>e?g:e
if(q&&p>g)a4.cX(i,g,p)
a4.y=a4.e}if(a.c)break}A.qo(a4.gj(0)-k,a5)
if(o){c=h+4
if(c>a3)throw A.b(A.aH("Content checksum is truncated"))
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
a=s.bk().b
if(a!==(a0|r<<8|q<<16|p<<24)>>>0)A.d(A.ls("Content checksum does not match"))
h=c}return h-a2}}
A.iO.prototype={
jb(a,b,c,d,e,f){var s=a.jJ(b)
if(s!=null){this.f8(null,s,0,b,c,!0,e,f)
return}this.f8(a,null,0,b,c,!0,e,f)},
f8(c5,c6,c7,c8,c9,d0,d1,d2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0=null,c1=d1==null,c2=!c1&&d1.c>=8&&!B.d.gT(d1.b)?d1:c0,c3=c2==null,c4=c3?c0:c2.b.length
if(c4==null)c4=0
c1=c1?c0:d1.c
s=A.v5(d2,c8+(c1==null?0:c1))
c1=s.b
r=B.a.A(1,c1)
q=c8<=r
p=q?c8:r
o=c9.b
n=c3?c0:c2.a
A.qp(c9,c8,q,!0,c1,n==null?0:n)
c1=this.a
c1.ae()
if(c6!=null)c1.an(c6,c7,c8)
m=p<131072?p:131072
l=A.qj(m,s)
n=l.b
k=n.gfW()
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
if(!c3)B.d.H(b,0,c4,c2.b)
if(d)B.d.F(b,c4,c4+c8,c6,c7)
a=c4
a0=b}else{a=c7
a0=c6}a1=a-c4
d=this.b
a2=c3?c0:c2.d
B.j.aH(d,0,a2==null?$.mL():a2)
if(!c3)l.jx(a0,a1,a,c2)
if(c8===0)l.fj(a0,a,a,a1,c9,!0,d)
a3=e?a:a+c8
a4=e?0:c8
for(c3=this.c,e=a0.length,a2=l.r,a5=0,a6=0;a6<c8;a=b6){if(a3-a<m&&a4<c8){if(a3===e){a7=a>r?a-r:0
a7-=B.a.B(a7,k)
a3-=a7
B.d.F(a0,0,a3,a0,a7)
a-=a7
a1=a1>a7?a1-a7:0
if(n.a.a>=4){A.nx(j,a7)
A.nx(i,a7)}else{A.j7(j,a7)
A.j7(i,a7)}A.j7(h,a7)
A.j7(g,a7)
a8=n.p2
n.p2=a8>a7?a8-a7:0
a8=n.CW
n.CW=a8>a7?a8-a7:0
a8=n.p4
n.p4=a8>a7?a8-a7:0
a8=n.R8
n.R8=a8>a7?a8-a7:0
if(a2!=null)a2.fV(a7)}a9=e-a3
b0=c8-a4
if(a9>b0)a9=b0
for(b1=0;b1<a9;){b2=c5.jA(a0,a3+b1,a9-b1)
if(b2<=0)throw A.b(A.hV("zstd: the input ended "+a9+" bytes early"))
b1+=b2}c1.an(a0,a3,a9)
a3+=a9
a4+=a9}b3=c3.fT(a0,a,c8-a6,m,s,a5)
a8=n.R8
b4=(a8!==0&&a+b3-a8>r?n.R8=0:a8)!==0?a1:a-r
b5=c9.b
b6=a+b3
a8=b4>a1?b4:a1
a6+=b3
l.fj(a0,a,b6,a8,c9,a6===c8,d)
a8=c9.b
a5+=b3-(a8-b5)
if(a6===b3&&a6<c8){b7=c8+B.a.m(c8,7)+64
b8=a8-o
a9=b8+B.a.V(b8*(c8-a6),a6)
a9+=B.a.m(a9,3)
c9.aW(o+(a9<b7?a9:b7))}}b9=c1.bk().b
c9.K(b9&255)
c9.K(b9>>>8&255)
c9.K(b9>>>16&255)
c9.K(b9>>>24&255)}}
A.iV.prototype={}
A.iS.prototype={}
A.iU.prototype={
k(a){return"ZstdFseException: "+this.a}}
A.iT.prototype={
k(a){return"ZstdFseEncoderException: "+this.a}}
A.iR.prototype={
br(a1,a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=B.a.n(1,a3)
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
a6[o]=n+l}A.mt(a1,a2,a0,a4,a5)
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
bc(a){var s,r,q,p,o=this.b,n=a*2,m=o.length
if(!(n>=0&&n<m))return A.a(o,n)
s=o[n]
r=B.a.m(s+32768,16)
q=this.a
p=B.a.m((r<<16>>>0)-s,r);++n
if(!(n<m))return A.a(o,n)
n=p+o[n]
if(!(n>=0&&n<q.length))return A.a(q,n)
return q[n]},
aL(a,b,c){var s,r,q,p=this.b,o=c*2,n=p.length
if(!(o>=0&&o<n))return A.a(p,o)
s=B.a.m(b+p[o],16)&63
a.M(0,b,s)
r=this.a
q=B.a.b9(b,s);++o
if(!(o<n))return A.a(p,o)
o=q+p[o]
if(!(o>=0&&o<r.length))return A.a(r,o)
return r[o]}}
A.j_.prototype={}
A.iY.prototype={
k(a){return"ZstdHuffmanException: "+this.a}}
A.iZ.prototype={}
A.iX.prototype={
k(a){return"ZstdHuffmanEncoderException: "+this.a}}
A.iW.prototype={
ff(a,b){var s,r,q,p,o,n,m,l,k=this
k.r=0
for(s=0,r=0;r<256;++r)if(a[r]!==0){++s
k.r=r}if(s<2)return!1
if(k.c)q=k.iw(a,s)
else{p=B.a.gC(b-1)-1-1
q=p>=0&&p<11?p:11
o=B.a.gC(b)-1+1
n=B.a.gC(k.r)-1+2
m=o<n?o:n
if(m>q)q=m
if(q<5)q=5}k.f_(a)
l=s-1
k.f=k.eD(l,q,k.e7(l))
k.e3(l)
return!0},
iw(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=B.a.gC(b)-1+1
for(s=g.b,r=b-1,q=g.d,p=f,o=4611686018427388e3,n=11;p<=11;++p){g.f_(a)
m=g.eD(r,p,g.e7(r))
if(m<p&&p>f)break
g.f=m
g.e3(r)
l=g.dP(q,0)
if(l<0)continue
for(k=g.r,j=0,i=0;i<=k;++i){if(!(i<256))return A.a(s,i)
j+=s[i]*a[i]}h=B.a.m(j,3)+l
if(h>o+1)break
if(h<o){n=p
o=h}}return n},
f_(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.Q
B.j.N(e,0,192,0)
for(s=0;s<=f.r;++s){if(!(s<256))return A.a(a,s)
r=a[s]
if(r!==0){q=r<165?r:A.df(r)+158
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
if(r!==0){h=(r<165?r:A.df(r)+158)+1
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
if(q-o>1)f.d6(o,q-1)}},
d6(a,b){var s,r,q,p,o,n=this
if(b-a<8){n.i1(a,b)
return}for(s=b,r=a;r<s;){q=n.ig(r,s)
p=q-1
o=q+1
if(q-r<s-q){n.d6(r,p)
r=o}else{n.d6(o,s)
s=p}}},
i1(a,b){var s,r,q,p,o,n,m,l,k,j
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
ig(a,b){var s,r,q,p=this.w
if(!(b>=0&&b<514))return A.a(p,b)
s=p[b]
r=a-1
for(q=a;q<b;++q){if(!(q>=0))return A.a(p,q)
if(p[q]>s){++r
this.f0(r,q)}}p=r+1
this.f0(p,b)
return p},
f0(a,b){var s,r,q,p,o=this.w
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
e7(a){var s,r,q,p,o,n,m,l,k,j=257+a-1,i=this.w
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
eD(a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this.y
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
a[o]=a1;--o}for(;;){if(!(o>=0&&a[o]===a1))break;--o}n=B.a.ap(n,r)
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
if(!c)break;++g}if(g>=14)throw A.b(new A.iX("No rank left to widen",null,null))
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
e3(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this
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
jo(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this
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
dP(a,b){var s,r,q,p,o,n,m,l,k=this,j=k.r,i=new Uint8Array(j)
for(s=k.f+1,r=k.b,q=0;q<j;++q){if(!(q<256))return A.a(r,q)
p=r[q]
p=p===0?0:s-p
if(!(q<j))return A.a(i,q)
i[q]=p}s=b+1
o=k.hp(a,s,i)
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
hp(a,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=a1.length
if(b<=2)return 0
s=new Uint32Array(13)
for(r=0,q=0;q<b;++q){p=a1[q]
if(!(p>=0&&p<13))return A.a(s,p)
s[p]=s[p]+1
if(p>r)r=p}for(o=0,p=0;p<=r;++p){if(!(p<13))return A.a(s,p)
n=s[p]
if(n>o)o=n}if(o===b||o===1)return 0
m=A.ms(6,b,r)
l=r+1
k=new Int16Array(l)
if(!A.mr(k,s,b,r,m,!1))return 0
j=A.li(a,a0,k,r,m)
i=A.cW(m,l)
h=B.a.n(1,m)
h=new Uint8Array(h)
l=new Uint16Array(l)
i.br(k,r,m,h,l,new Uint32Array(r+2))
g=new A.e3(A.k(a,0,null),a0+j)
f=b-1
e=f-1
if((b&1)!==0){d=i.bc(a1[f])
c=i.bc(a1[e])
f=e-1
d=i.aL(g,d,a1[f])
g.R()}else{c=i.bc(a1[f])
d=i.bc(a1[e])
f=e}if((b-2&2)!==0){--f
if(!(f>=0))return A.a(a1,f)
c=i.aL(g,c,a1[f]);--f
if(!(f>=0))return A.a(a1,f)
d=i.aL(g,d,a1[f])
g.R()}while(f>0){--f
c=i.aL(g,c,a1[f]);--f
if(!(f>=0))return A.a(a1,f)
d=i.aL(g,d,a1[f]);--f
if(!(f>=0))return A.a(a1,f)
c=i.aL(g,c,a1[f]);--f
if(!(f>=0))return A.a(a1,f)
d=i.aL(g,d,a1[f])
g.R()}g.M(0,c,m)
g.R()
g.M(0,d,m)
g.R()
return g.a1()-a0},
fk(a,b,c,d,e){var s,r,q,p,o,n,m,l,k=e-d
if(k<256||this.ch)return this.eq(a,b,c,d,e)
s=B.a.m(k+3,2)
r=b+6
for(q=0;q<4;++q){p=d+q*s
o=this.eq(a,r,c,p,q===3?e:p+s)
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
eq(a,b,c,d,e){var s,r,q,p,o,n,m=new A.e3(A.k(a,0,null),b)
for(s=this.e,r=c.length,q=e;q>d;){p=0
for(;;){if(!(p<4&&q>d))break;--q
if(!(q>=0&&q<r))return A.a(c,q)
o=c[q]
if(!(o<256))return A.a(s,o)
n=s[o]
m.dj(n&65535,n>>>16);++p}m.R()}return m.a1()-b}}
A.j1.prototype={
fU(a){var s,r,q,p=this,o=p.f+a,n=p.a,m=n.length,l=p.b,k=l.length
for(;;){if(!(o!==0&&p.e<p.d))break
s=p.e
if(!(s<m))return A.a(n,s)
r=n[s]
if(!(s<k))return A.a(l,s)
q=r+l[s]
if(o>=q){o-=q
p.e=s+1}else{p.f=o
return}}p.f=0}}
A.j9.prototype={
fA(a,b,c,d,e,f){var s,r,q=this,p=q.a
if(p!=null){s=p.d
s=s===0||q.b>=s}else s=!0
if(s)return c
s=q.e
if(d>=s){if(d>s)q.c1(p,d-s)
q.f3(p,d,e)}if(d<q.d||d>=q.e)return c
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
f3(a,b,c){var s,r,q,p,o,n,m,l=this,k=l.b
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
l.c1(a,c)
return}s=b+o
l.d=s
s+=n
l.e=s
m=a.c
if(!(k<m.length))return A.a(m,k)
l.f=m[k]
if(s>p){l.e=p
l.c1(a,p-b)}else l.c1(a,o+n)},
c1(a,b){var s,r,q,p,o=this,n=o.c+b,m=a.a,l=m.length,k=a.b,j=k.length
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
A.j0.prototype={
fV(a){var s,r,q,p,o
for(s=this.e,r=s.length,q=0;q<r;++q){p=s[q]
o=p<=a?0:p-a
s.$flags&2&&A.c(s)
s[q]=o}s=this.CW
this.CW=s>a+1?s-a:1},
jf(a,b,c){var s,r,q,p,o,n,m,l,k,j,i=this,h=B.a.n(1,i.c)-1
i.ay=4294967295
s=i.ch=0
for(r=i.y,q=i.a,p=i.x,o=b+q,n=b;n<c;){m=i.eu(a,n,c-n)
for(l=s;l<i.as;++l){if(!(l<64))return A.a(r,l)
k=n+r[l]
if(k<o)continue
j=k-q
p.ae()
p.an(a,j,q)
i.c2((p.bk().b&h)>>>0,p.bk().a,j)}n+=m}},
fO(a,b,c,d,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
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
h=i<q?i:e.hR(a,b,n,k,a0)
g=a0.d
if(l<g){if(!(l>=0&&l<r))return A.a(s,l)
f=s[l]
o&2&&A.c(s)
s[l]=f+m
m=h}else m+=i
l=g
n=k}},
hR(c8,c9,d0,d1,d2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8=this,b9=d2.a,c0=b9.length,c1=d1-8,c2=b8.CW-1,c3=b8.b,c4=B.a.n(1,c3),c5=B.a.n(1,b8.c)-1,c6=b8.a,c7=d0+c6
b8.ay=4294967295
b8.ch=0
for(s=b9.$flags|0,r=d2.b,q=r.$flags|0,p=d2.c,o=p.$flags|0,n=b8.f,m=n.length,l=b8.e,k=l.length,j=b8.y,i=b8.z,h=b8.Q,g=b8.x,f=j.$flags|0,e=i.$flags|0,d=h.$flags|0,c=d0;c7<c1;){b=b8.eu(c8,c7,c1-c7)
a=b8.as
for(a0=0;a0<a;++a0){if(!(a0<64))return A.a(j,a0)
a1=c7+j[a0]-c6
g.ae()
g.an(c8,a1,c6)
f&2&&A.c(j)
j[a0]=a1
a2=g.bk().b
e&2&&A.c(i)
i[a0]=(a2&c5)>>>0
a2=g.bk().a
d&2&&A.c(h)
h[a0]=a2}for(a2=c7+b,a0=0;a0<a;++a0){if(!(a0<64))return A.a(j,a0)
a1=j[a0]
a3=i[a0]
a4=h[a0]
if(a1<c){b8.c2(a3,a4,a1)
continue}a5=B.a.n(a3,c3)
for(a6=0,a7=0,a8=0,a9=-1,b0=0;b0<c4;++b0){b1=a5+b0
if(!(b1<k))return A.a(l,b1)
b2=l[b1]
if(!(b1<m))return A.a(n,b1)
if(n[b1]!==a4||b2<=b8.CW)continue
b3=b2-1
b4=A.qr(c8,c9,a1,b3,d1)
if(b4<c6)continue
b5=A.qs(c8,a1,c,b3,c2)
b6=b4+b5
if(b6>a6){a9=b3
a8=b5
a7=b4
a6=b6}}if(a9<0){b8.c2(a3,a4,a1)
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
b8.c2(a3,a4,a1)
c=a1+a7
if(c>a2){c7=c-b
break}}c7+=b}b9=d1-c
return b9<0?0:b9},
hL(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.ch,d=f.ay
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
eu(a,b,c){return this.hL(a,b,c)},
c2(a,b,c){var s,r=this,q=r.b,p=B.a.n(a,q),o=r.r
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
A.j2.prototype={}
A.j5.prototype={
k(a){return"ZstdLiteralsException: "+this.a}}
A.j3.prototype={
dt(a,b,c,d,e,f){var s,r,q=this
q.a=e
q.b=f
if(b>=c)A.td()
if(!(b>=0&&b<a.length))return A.a(a,b)
s=a[b]
r=s&3
if(r===0||r===1)return q.hy(a,b,c,d,r,s)
return q.hx(a,b,c,d,r,s)},
hy(a,b,c,d,e,f){var s,r,q,p,o,n,m=this,l=f>>>2&3
if((l&1)===0){s=f>>>3
r=1}else if(l===1){if(b+2>c)A.mc()
q=b+1
if(!(q>=0&&q<a.length))return A.a(a,q)
s=(f>>>4|a[q]<<4)>>>0
r=2}else{if(b+3>c)A.mc()
q=b+1
p=a.length
if(!(q>=0&&q<p))return A.a(a,q)
q=a[q]
o=b+2
if(!(o>=0&&o<p))return A.a(a,o)
s=(f>>>4|q<<4|a[o]<<12)>>>0
r=3}if(s>d)A.od()
n=b+r
if(e===1){if(n>=c)A.tD()
q=m.a
p=m.b
if(!(n>=0&&n<a.length))return A.a(a,n)
B.d.N(q,p,p+s,a[n])
m.c=s
return r+1}if(n+s>c)A.tr()
q=m.a
p=m.b
B.d.F(q,p,p+s,a,n)
m.c=s
return r+s},
hx(a0,a1,a2,a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=a5>>>2&3
if(a<=1){s=10
r=3}else if(a===2){s=14
r=4}else{s=18
r=5}q=a1+r
if(q>a2)A.mc()
for(p=r-1,o=a0.length,n=0;p>=0;--p){m=a1+p
if(!(m>=0&&m<o))return A.a(a0,m)
n=n*256+a0[m]}l=B.a.A(1,s)-1
k=(B.a.p(n,16)&l)>>>0
j=(B.a.V(n,B.a.A(1,4+s))&l)>>>0
if(k>a3)A.od()
if(j===0||q+j>a2)A.rv()
i=q+j
if(a4===2){q+=A.uT(a0,q,i,b.d,b.e)
b.w=!0}else if(!b.w)A.u1()
h=i-q
if(h<=0)A.tc()
if(a===0)A.os(b.d,a0,q,h,b.a,b.b,k)
else{if(h<10)A.rI()
if(k<6)A.rJ()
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
if(f===0||e===0||d===0)A.t9()
c=6+f+e+d
if(c>=h)A.ta()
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
A.uq(b.d,a0,o,m,b.a,b.b,k,k+3>>>2)}b.c=k
return r+j},
gj(a){return this.c}}
A.j4.prototype={
jn(a,b){var s,r,q
this.a.jo(a,b)
this.e=!0
s=a.length
r=s===256
q=0
for(;;){if(!(r&&q<s))break
if(!(q<s))return A.a(a,q)
r=a[q]!==0;++q}this.y=r},
az(){var s,r=this
if(r.r){s=r.a
r.a=r.b
r.b=s}r.e=r.f
r.y=r.z},
j6(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k,j,i,h,g=this
g.r=!1
g.f=g.e
s=g.y
g.z=s
r=e-d
if(!g.x){q=r<(s?6:g.w)
s=q}else s=!0
if(s)return A.bM(a,b,c,d,r,0)
if(f&&r>=40960)if(g.eM(c,d)+g.eM(c,e-4096)<=68)return A.bM(a,b,c,d,r,0)
s=r>=1024
q=s?1:0
p=r>=16384
o=p?1:0
if(g.as&&r<=1024&&g.y)return g.di(a,b,c,d,e,3+q+o,r)
n=g.f9(c,d,e)
if(n===r)return A.bM(a,b,c,d,r,1)
if(n<=B.a.m(r,7)+4)return A.bM(a,b,c,d,r,0)
s=s?1:0
q=p?1:0
m=3+s+q
l=g.e?g.bT(g.a):-1
if(g.as&&r<=1024&&l>=0)return g.di(a,b,c,d,e,m,r)
if(!g.b.ff(g.c,r))return A.bM(a,b,c,d,r,0)
s=b+m
k=g.b.dP(a,s)
if(k<0)return A.bM(a,b,c,d,r,0)
j=k+12>=r
if(l>=0)q=j||B.a.m(l,3)<=k+B.a.m(g.bT(g.b),3)
else q=!1
if(q)return g.di(a,b,c,d,e,m,r)
if(j)return A.bM(a,b,c,d,r,0)
q=g.b
q.ch=g.y&&m===3
i=q.fk(a,s+k,c,d,e)
if(i<0)return A.bM(a,b,c,d,r,0)
h=k+i
if(h>=r-(B.a.m(r,g.Q)+2))return A.bM(a,b,c,d,r,0)
g.f=g.r=!0
g.z=!1
A.nw(a,b,r,h,m,2,g.b.ch)
return m+h},
dw(a,b,c,d){var s,r,q,p,o,n,m=this,l=d-c
if(l<=(m.y?6:63))return l
s=m.f9(b,c,d)
if(s===l)return 1
if(s<=B.a.m(l,7)+4)return l
r=m.e?m.bT(m.a):-1
if(!m.b.ff(m.c,l))return l
q=m.b.dP(a,0)
if(q<0)return l
p=B.a.m(m.bT(m.b),3)
if(r>=0){o=B.a.m(r,3)
if(o<l)n=o<=q+p||q+12>=l
else n=!1
if(n)return A.nv(o,l)}n=p+q
if(n>=l)return l
return A.nv(n,l)},
di(a,b,c,d,e,f,g){var s,r=this,q=r.a
q.ch=r.y&&f===3
s=q.fk(a,b+f,c,d,e)
if(s<0||s>=g-(B.a.m(g,r.Q)+2))return A.bM(a,b,c,d,g,0)
A.nw(a,b,g,s,f,3,r.a.ch)
return f+s},
eM(a,b){var s,r,q,p,o,n,m=this.c
B.j.N(m,0,256,0)
for(s=a.length,r=m.$flags|0,q=0,p=0;p<4096;++p){o=b+p
if(!(o>=0&&o<s))return A.a(a,o)
o=a[o]
if(!(o<256))return A.a(m,o)
n=m[o]+1
r&2&&A.c(m)
m[o]=n
if(n>q)q=n}return q},
f9(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this.d
B.j.N(f,0,1024,0)
s=A.k(a,0,null)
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
bT(a){var s,r,q,p,o,n
for(s=a.b,r=this.c,q=0,p=0;p<256;++p){o=r[p]
if(o===0)continue
n=s[p]
if(n===0)return-1
q+=o*n}return q}}
A.j6.prototype={
a4(a,b,c){if(this.R8!==0)return b
return a-b>c?a-c:b},
eO(a,b){return this.p4>this.a4(a,b,B.a.A(1,this.a.b))},
ae(){var s=this,r=s.b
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
gfW(){var s=this.a
if(s.a>=4)return this.as+1
return A.j8(s)?B.a.n(1,s.d):1},
jw(a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=d.a,b=c.c,a=b+3,a0=c.d,a1=a0+1
if(a1>a)a=a1
s=a<31&&a4-a3>B.a.n(1,a)?a4-B.a.n(1,a):a3
d.R8=a4
r=a4-8
if(r<=s){d.CW=d.p2=a4
return}q=A.k(a2,0,null)
c=c.a
if(c===0)for(c=r+2,b=d.b,a0=d.f,p=d.e,o=b.$flags|0,n=s;m=n+3,m<c;n=m){l=A.C(q,n,a0,p)
o&2&&A.c(b)
if(!(l<b.length))return A.a(b,l)
b[l]=n+1}else if(c===1){k=64-b
j=64-a0
for(c=d.b,b=c.$flags|0,a0=d.c,p=d.f,o=a0.$flags|0,n=s;m=n+3,m-1<=r;n=m){l=A.C(q,n,8,k)
i=n+1
b&2&&A.c(c)
if(!(l<c.length))return A.a(c,l)
c[l]=i
l=A.C(q,n,p,j)
o&2&&A.c(a0)
if(!(l<a0.length))return A.a(a0,l)
a0[l]=i
continue}}else{c=d.at
if(c===0)d.cT(q,s,r)
else if(c===1){h=B.a.n(1,a0)-1
for(c=d.f,b=d.e,a0=d.c,p=d.b,o=p.length,l=a0.$flags|0,i=p.$flags|0,n=s;n<r;){g=A.C(q,n,c,b)
f=(n&h)>>>0
if(!(g<o))return A.a(p,g)
e=p[g]
l&2&&A.c(a0)
if(!(f>=0&&f<a0.length))return A.a(a0,f)
a0[f]=e;++n
i&2&&A.c(p)
p[g]=n}}else for(n=s;n<r;)n+=d.eB(a2,q,n,r,s,a4)}d.CW=d.p2=a4},
ib(c3,c4,c5,c6,c7,c8,c9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8=this,b9=c6-8,c0=b8.a,c1=B.a.A(1,c0.b),c2=b8.a4(c6,c7,c1)
c0=c0.f
s=c0+(c0===0?1:0)+1
c0=b8.p4
r=c5===(c2>c0?c2:c0)&&c2>=c0?c5+1:c5
q=c9[0]
p=c9[1]
o=b8.a4(r,c7,c1)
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
b=A.C(c4,r,l,k)
a=A.C(c4,e,l,k)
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
b1=A.C(c4,d,l,k)
m.$flags&2&&A.c(m)
m[a]=e+1
a4=a0-1
if(a4>=c2&&c4.getUint32(e,!0)===c4.getUint32(a4,!0)){if(a2<=4){m.$flags&2&&A.c(m)
if(!(b1<c0))return A.a(m,b1)
m[b1]=d+1}a3=e
r=a3
break}if(!(b1<c0))return A.a(m,b1)
a0=m[b1]
a=A.C(c4,c,l,k)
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
q=b5}a6+=b8.a0(c3,c4,r+a6,a4+a6,c6)
c8.ab(0,c3,g,r-g,a7,a6-3)
r+=a6
if(r<=b9){a1=A.C(c4,b4,l,k)
h&2&&A.c(m)
if(!(a1<c0))return A.a(m,a1)
m[a1]=b4+1
a1=A.C(c4,r-2,l,k)
if(!(a1<c0))return A.a(m,a1)
m[a1]=r-1
g=r
for(;;){if(!(p>0&&r<=b9&&c4.getUint32(r,!0)===c4.getUint32(r-p,!0)))break
b6=4+b8.a0(c3,c4,r+4,r-p+4,c6)
a1=A.C(c4,r,l,k)
if(!(a1<c0))return A.a(m,a1)
m[a1]=r+1
r+=b6
c8.ab(0,c3,g,0,1,b6-3)
g=r
b7=p
p=q
q=b7}}else g=r}c8.bu(c3,g,c6)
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
ic(c5,c6,c7,c8,c9,d0,d1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0=this,c1=c8-8,c2=c0.a,c3=c0.a4(c8,c9,B.a.A(1,c2.b)),c4=c0.p4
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
b=A.C(c6,h,q,p)
a=A.C(c6,e,q,p)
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
b1=A.C(c6,d,q,p)
r.$flags&2&&A.c(r)
r[a]=e+1
if(a0>=c3&&c6.getUint32(e,!0)===c6.getUint32(a0,!0)){a3=e
e=d
a4=a0
a=b1
h=a3
break}if(!(b1<c2))return A.a(r,b1)
a0=r[b1]-1
a=A.C(c6,c,q,p)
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
o=b5}a7+=c0.a0(c5,c6,h+a7,a4+a7,c8)
d0.ab(0,c5,g,h-g,a8,a7-3)
h+=a7
if(e<h){r.$flags&2&&A.c(r)
if(!(a>=0&&a<c2))return A.a(r,a)
r[a]=e+1}if(h<=c1){a1=A.C(c6,b4,q,p)
r.$flags&2&&A.c(r)
if(!(a1<c2))return A.a(r,a1)
r[a1]=b4+1
a1=A.C(c6,h-2,q,p)
r.$flags&2&&A.c(r)
if(!(a1<c2))return A.a(r,a1)
r[a1]=h-1
for(g=h;h<=c1;g=h,b7=n,n=o,o=b7){b8=h-n
if(n!==0){a1=c0.p4
a1=b8<a1&&b8>a1-4||c6.getUint32(b8,!0)!==c6.getUint32(h,!0)}else a1=!0
if(a1)break
b9=4+c0.a0(c5,c6,h+4,b8+4,c8)
a1=A.C(c6,h,q,p)
r.$flags&2&&A.c(r)
if(!(a1<c2))return A.a(r,a1)
r[a1]=h+1
h+=b9
d0.ab(0,c5,g,0,1,b9-3)}}else g=h}d0.bu(c5,g,c8)
if(k!==0&&o!==0)l=k
c2=o!==0?o:k
d1.$flags&2&&A.c(d1)
if(0>=3)return A.a(d1,0)
d1[0]=c2
c2=n!==0?n:l
if(1>=3)return A.a(d1,1)
d1[1]=c2},
i9(b8,b9,c0,c1,c2,c3,c4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=this,b4=c1-8,b5=b3.a,b6=b3.a4(c1,c2,B.a.A(1,b5.b)),b7=b3.p4
if(b6>b7)b7=b6
s=64-b5.c
r=64-b5.d
q=c4[0]
p=c4[1]
for(b5=b8.length,o=b3.b,n=o.length,m=o.$flags|0,l=b3.f,k=b3.c,j=k.length,i=k.$flags|0,h=c0,g=h;h<b4;){f=A.C(b9,h,l,r)
e=A.C(b9,h,8,s)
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
if(!(a<a0&&a>a0-4)&&q<=b-b6&&b9.getUint32(a,!0)===b9.getUint32(b,!0)){a1=4+b3.a0(b8,b9,h+5,a+4,c1)
c3.ab(0,b8,g,b-g,1,a1-3)}else{if(c>b6&&b9.getUint32(c,!0)===b9.getUint32(h,!0)&&b9.getUint32(c+4,!0)===b9.getUint32(h+4,!0)){a1=8+b3.a0(b8,b9,h+8,c+8,c1)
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
c3.ab(0,b8,g,b-g,a5+3,a1-3)}else if(d>b6&&b9.getUint32(d,!0)===b9.getUint32(h,!0)){a6=A.C(b9,b,8,s)
if(!(a6<n))return A.a(o,a6)
a7=o[a6]-1
o[a6]=h+2
if(a7>b6&&b9.getUint32(a7,!0)===b9.getUint32(b,!0)&&b9.getUint32(a7+4,!0)===b9.getUint32(b+4,!0)){a1=8+b3.a0(b8,b9,h+9,a7+8,c1)
a3=a7}else{a1=4+b3.a0(b8,b9,h+4,d+4,c1)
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
c3.ab(0,b8,g,b-g,a5+3,a1-3)}else{h+=B.a.m(h-g,8)+1
continue}p=q
q=a5}b+=a1
if(b<=b4){a8=h+2
a0=A.C(b9,a8,8,s)
a4=a8+1
if(!(a0<n))return A.a(o,a0)
o[a0]=a4
a0=A.C(b9,b-2,8,s)
a9=b-1
if(!(a0<n))return A.a(o,a0)
o[a0]=a9
a0=A.C(b9,a8,l,r)
if(!(a0<j))return A.a(k,a0)
k[a0]=a4
a9=A.C(b9,a9,l,r)
if(!(a9<j))return A.a(k,a9)
k[a9]=b
for(h=b,g=h;h<=b4;g=h,b0=p,p=q,q=b0){b1=h-p
a0=b3.p4
if(b1<a0&&b1>a0-4||p>h-b6||b9.getUint32(b1,!0)!==b9.getUint32(h,!0))break
b2=4+b3.a0(b8,b9,h+4,b1+4,c1)
c3.ab(0,b8,g,0,1,b2-3)
a0=A.C(b9,h,l,r)
a4=h+1
if(!(a0<j))return A.a(k,a0)
k[a0]=a4
a0=A.C(b9,h,8,s)
if(!(a0<n))return A.a(o,a0)
o[a0]=a4
h+=b2}}else{h=b
g=h}}c4.$flags&2&&A.c(c4)
if(0>=3)return A.a(c4,0)
c4[0]=q
if(1>=3)return A.a(c4,1)
c4[1]=p
c3.bu(b8,g,c1)},
i8(c5,c6,c7,c8,c9,d0,d1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8=this,b9=c8-8,c0=b8.a,c1=B.a.A(1,c0.b),c2=b8.a4(c8,c9,c1),c3=64-c0.c,c4=64-c0.d
c0=b8.p4
s=c7===(c2>c0?c2:c0)&&c2>=c0?c7+1:c7
r=d1[0]
q=d1[1]
p=b8.a4(s,c9,c1)
o=s-(p>c0?p:c0)
if(q>o){n=q
q=0}else n=0
if(r>o){m=r
r=0}else m=0
for(c0=b8.b,p=c0.length,l=b8.f,k=b8.c,j=k.length,i=c0.$flags|0,h=k.$flags|0,g=c5.length,f=c7;;){e=s+256
d=s+1
if(d>b9)break
c=A.C(c6,s,8,c3)
if(!(c<p))return A.a(c0,c)
b=c0[c]
a=r>0
a0=1
a1=0
do{a4=A.C(c6,s,l,c4)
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
if(a&&c6.getUint32(a2-r,!0)===c6.getUint32(a2,!0)){a3=4+b8.b_(c5,c6,a2+4,a2-r+4,c8)
d0.ab(0,c5,f,a2-f,1,a3-3)
a7=!0
break}a1=A.C(c6,d,8,c3)
if(b!==0){a8=b-1
a8=a8>=c2&&c6.getUint32(a8,!0)===c6.getUint32(s,!0)&&c6.getUint32(a8+4,!0)===c6.getUint32(s+4,!0)}else a8=!1
if(a8){a6=b-1
a3=8+b8.b_(c5,c6,s+8,a6+8,c8)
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
a3=4+b8.b_(c5,c6,s+4,a6+4,c8)
b0=a9-1
if(b0>c2&&c6.getUint32(b0,!0)===c6.getUint32(d,!0)&&c6.getUint32(b0+4,!0)===c6.getUint32(d+4,!0)){b1=8+b8.b_(c5,c6,d+8,b0+8,c8)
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
c0[a1]=d+1}d0.ab(0,c5,f,a2-f,b3+3,a3-3)
q=r
r=b3}a2+=a3
if(a2<=b9){b4=s+2
a=A.C(c6,b4,8,c3)
a8=b4+1
if(!(a<p))return A.a(c0,a)
c0[a]=a8
a=A.C(c6,a2-2,8,c3)
b5=a2-1
if(!(a<p))return A.a(c0,a)
c0[a]=b5
a=A.C(c6,b4,l,c4)
if(!(a<j))return A.a(k,a)
k[a]=a8
b5=A.C(c6,b5,l,c4)
if(!(b5<j))return A.a(k,b5)
k[b5]=a2
s=a2
f=s
for(;;){if(!(s<=b9&&q>0&&c6.getUint32(s,!0)===c6.getUint32(s-q,!0)))break
b6=4+b8.b_(c5,c6,s+4,s-q+4,c8)
a=A.C(c6,s,l,c4)
a8=s+1
if(!(a<j))return A.a(k,a)
k[a]=a8
a=A.C(c6,s,8,c3)
if(!(a<p))return A.a(c0,a)
c0[a]=a8
d0.ab(0,c5,f,0,1,b6-3)
s+=b6
f=s
b7=q
q=r
r=b7}}else{s=a2
f=s}}d0.bu(c5,f,c8)
c0=r!==0
p=c0?r:m
d1.$flags&2&&A.c(d1)
if(0>=3)return A.a(d1,0)
d1[0]=p
if(q!==0)c0=q
else c0=m!==0&&c0?m:n
if(1>=3)return A.a(d1,1)
d1[1]=c0},
i7(b2,b3,b4,b5,b6,b7,b8,b9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=a9.at===0?8:0,b1=b5-4-4-b0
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
if(g)if(h>=(a9.RG?a9.a4(i,b6,n):b6)){e=a9.p4
e=!(h<e&&h>e-4)&&b3.getUint32(h,!0)===b3.getUint32(i,!0)
f=e}d=f?4+a9.a0(b2,b3,i+4,h+4,b5):0
c=1
if(!f||b0){b=a9.dd(b2,b3,q,b6,b5)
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
if(g)if(a1>=(a9.RG?a9.a4(q,b6,n):b6)){e=a9.p4
e=!(a1<e&&a1>e-4)&&b3.getUint32(a1,!0)===b3.getUint32(q,!0)}if(e){a2=4+a9.a0(b2,b3,q+4,a1+4,b5)
if(a2*3>d*3-(B.a.gC(a)-1)+1){i=q
a=c
d=a2}}a3=a9.dd(b2,b3,q,b6,b5)
if(a3>=4&&a3*4-(B.a.gC(a9.p3+3)-1)>d*4-(B.a.gC(a)-1)+4){a=a9.p3+3
i=q
d=a3
break A}if(r&&q<b1){++q
a4=q-p
e=!1
if(g)if(a4>=(a9.RG?a9.a4(q,b6,n):b6)){e=a9.p4
e=!(a4<e&&a4>e-4)&&b3.getUint32(a4,!0)===b3.getUint32(q,!0)}if(e){a2=4+a9.a0(b2,b3,q+4,a4+4,b5)
if(a2*4>d*4-(B.a.gC(a)-1)+1){i=q
a=c
d=a2}}a5=a9.dd(b2,b3,q,b6,b5)
if(a5>=4&&a5*4-(B.a.gC(a9.p3+3)-1)>d*4-(B.a.gC(a)-1)+7){a=a9.p3+3
i=q
d=a5
break A}c=a}else c=a
break}}if(c>3){a6=c-3
a7=i-a6
g=a9.p4
if(a7<g)g=b6
else if(b6>g)g=b6
a8=A.qv(b2,i,a7,j,g)
i-=a8
d+=a8
o=p
p=a6}}a9.rx=!1
b7.ab(0,b2,j,i-j,c,d-3)
b8.$flags&2&&A.c(b8)
if(0>=3)return A.a(b8,0)
b8[0]=p
if(1>=3)return A.a(b8,1)
b8[1]=o
q=a9.hW(b2,b3,i+d,b1,b6,b5,b7,b8)
p=b8[0]
o=b8[1]
j=q}b7.bu(b2,j,b5)
b0=p!==0
r=b0?p:l
b8.$flags&2&&A.c(b8)
if(0>=3)return A.a(b8,0)
b8[0]=r
if(o!==0)b0=o
else b0=l!==0&&b0?l:k
if(1>=3)return A.a(b8,1)
b8[1]=b0},
hW(a,b,c,d,e,f,g,h){var s,r,q,p,o,n,m=this
for(s=h.$flags|0,r=m.a.b;c<=d;){q=h[1]
p=c-q
o=!0
if(q!==0)if(p>=(m.RG?m.a4(c,e,B.a.A(1,r)):e)){o=m.p4
o=p<o&&p>o-4||b.getUint32(p,!0)!==b.getUint32(c,!0)}if(o)break
n=4+m.a0(a,b,c+4,p+4,f)
o=h[0]
s&2&&A.c(h)
h[1]=o
h[0]=q
g.ab(0,a,c,0,1,n-3)
c+=n}return c},
dd(a,b,c,d,e){var s=this,r=s.at
if(r===2)return s.hg(a,b,c,d,e)
return r===1?s.hf(a,b,c,d,e):s.he(a,b,c,d,e)},
hf(a,b,c,d,e){var s,r,q,p,o,n,m=this,l=m.a,k=m.a4(c,d,B.a.A(1,l.b)),j=B.a.n(1,l.d),i=j-1,h=c>j?c-j:0,g=B.a.A(1,l.e),f=m.i0(b,c)-1
l=m.c
s=l.length
r=c+4
q=3
p=0
for(;;){if(!(f>=k&&g>0))break;--g
if(f<m.p4)o=b.getUint32(f,!0)===b.getUint32(c,!0)?4+m.b_(a,b,r,f+4,e):0
else o=b.getUint32(f+q-3,!0)===b.getUint32(c+q-3,!0)?m.b_(a,b,c,f,e):0
if(o>q){p=c-f
if(c+o>=e){q=o
break}q=o}if(f<=h)break
n=(f&i)>>>0
if(!(n>=0&&n<s))return A.a(l,n)
f=l[n]-1}m.p3=p
return q},
i0(a,b){var s,r,q,p,o,n,m,l,k,j,i=this,h=B.a.n(1,i.a.d)-1,g=i.p2
for(s=i.f,r=i.e,q=i.c,p=i.b,o=p.length,n=q.$flags|0,m=p.$flags|0;g<b;){l=A.C(a,g,s,r)
k=(g&h)>>>0
if(!(l<o))return A.a(p,l)
j=p[l]
n&2&&A.c(q)
if(!(k>=0&&k<q.length))return A.a(q,k)
q[k]=j;++g
m&2&&A.c(p)
p[l]=g
if(i.rx)break}i.p2=b
s=A.C(a,b,s,r)
if(!(s<o))return A.a(p,s)
return p[s]},
hh(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=this,a2=a1.a4(a5,a6,B.a.A(1,a1.a.b))
a1.i_(a4,a5)
s=A.C(a4,a5,a1.f,a1.Q)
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
a0=a1.b_(a3,a4,a5,a,a7)
if(a0>f){e=a5-a
b=a5+a0
if(b>=a7){f=a0
break}j=a4.getUint32(b-3,!0)
f=a0}}++d}a1.eA(r,q,a5)
a1.p2=a5+1
a1.p3=e
return f},
he(a,b,c,d,e){return this.hh(a,b,c,d,e)},
hg(a,b,c,d,e){var s=this
s.p3=0
if(c<s.p2)return 0
s.iI(b,c)
return s.iv(a,b,c,d,e)},
iI(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.p2
for(s=f.f,r=f.e,q=f.as,p=f.c,o=f.b,n=o.length,m=p.$flags|0,l=o.$flags|0;e<b;){k=A.C(a,e,s,r)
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
iv(b4,b5,b6,b7,b8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this,a6=A.C(b5,b6,a5.f,a5.e),a7=b6+2,a8=a5.a4(b6,b7,B.a.A(1,a5.a.b))+2,a9=a5.as,b0=a9>=a7?0:a7-a9,b1=b0>a8?b0:a8,b2=a5.d,b3=a5.b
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
a5.iC(b4,b5,s,b7,b8,o,b1);++o}h=(a7&a9)<<1>>>0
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
a4+=a5.a0(b4,b5,b6+a4,a2+a4,b8)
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
iC(a3,a4,a5,a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this,a1=a5-2,a2=a0.p4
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
c+=a0.a0(a3,a4,a1+c,e+c,a2)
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
hO(a,b,c,d,e){var s=this.p2
if(s<d)s=d
while(s<c)s+=this.eB(a,b,s,c,d,e)
this.p2=c},
eB(a8,a9,b0,b1,b2,b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this,a6=A.C(a9,b0,a5.f,a5.e),a7=a5.b
if(!(a6<a7.length))return A.a(a7,a6)
s=a7[a6]
r=b0+2
a7.$flags&2&&A.c(a7)
a7[a6]=r
a7=a5.as
q=(r&a7)<<1>>>0
p=q+1
o=a5.a4(b1,b2,B.a.A(1,a5.a.b))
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
a+=a5.a0(a8,a9,b0+a,c+a,b3)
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
e2(b9,c0,c1,c2,c3,c4,c5,c6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8=this
if(c1<b8.p2)return 0
b8.hO(b9,c0,c1,c2,c3)
s=b8.ax
r=s-1
q=b8.a4(c1,c2,B.a.A(1,b8.a.b))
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
c=s+b8.a0(b9,c0,n,f+s,c3)
if(c>r){e=c5?1:0
i&2&&A.c(j)
if(!(h<4096))return A.a(j,h)
j[h]=o-e+1
k&2&&A.c(l)
l[h]=c;++h
if(c>c6||c1+c>=c3)return h
r=c}}if(m&&r<3){f=b8.CW
if(f<c2)f=c2
for(n=b8.ch,m=32-b8.ay,e=n.$flags|0;f<c1;){b=B.a.ag(A.v7(c0.getUint32(f,!0)<<8>>>0,506832829),m);++f
e&2&&A.c(n)
if(!(b<n.length))return A.a(n,b)
n[b]=f}b8.CW=c1
m=b8.iA(c0,c1)
if(!(m<n.length))return A.a(n,m)
a=n[m]
a0=a-1
if(a!==0&&a0>=q&&c1-a0<262144){c=b8.a0(b9,c0,c1,a0,c3)
if(c>=3){i&2&&A.c(j)
j[0]=c1-a0+3
k&2&&A.c(l)
l[0]=c
if(c>c6||c1+c>=c3){b8.p2=c1+1
return 1}r=c
h=1}}}a1=A.C(c0,c1,b8.f,b8.e)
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
c+=b8.a0(b9,c0,c1+c,a0+c,c3)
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
d3(a,b,c,d){var s,r,q,p,o,n=a*3,m=b*3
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
eI(e2,e3,e4,e5,e6,e7,e8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7=this,d8=e5-8,d9=d7.k4,e0=d7.a,e1=e0.r
d9.ch=e1>2?2:e1
d9.jC(e2,e4,e5)
e1=d7.ok
s=d7.p1
e1.a=s
r=s==null
q=r?null:s.e
e1.b=q==null?0:q
q=r?null:s.f
e1.c=q==null?0:q
e1.f=e1.e=e1.d=0
if(!r)e1.f3(s,0,e5-e4)
p=e0.f
p=p<4095?p:4095
e0=d7.p4
o=e4===(e6>e0?e6:e0)?e4+1:e4
e0=d7.p2
d7.CW=e0<e6?d7.p2=e6:e0
for(e0=d7.k1,s=d7.id,r=d7.k2,q=s.$flags|0,n=r.$flags|0,m=e0.$flags|0,l=d7.k3,k=d7.go,j=k.$flags|0,i=l.$flags|0,h=d7.dy,g=d7.fr,f=d7.ax,e=d7.fy,d=e.$flags|0,c=e4;o<d8;){b=o-c
a=e1.fA(h,g,d7.e2(e2,e3,o,e6,e5,e8,b===0,p),o-e4,e5-o,f)
if(a===0){++o
continue}q&2&&A.c(s)
s[0]=0
m&2&&A.c(e0)
e0[0]=b
a0=d9.aA(b)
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
k[a7]=k[0]+d9.fw(a9,a7)+d9.aA(0)}else{b1=d9.fv(a9)
for(;a7<=b0;++a7){if(!(a7>=0&&a7<4099))return A.a(s,a7)
s[a7]=a7
n&2&&A.c(r)
r[a7]=a9
e0[a7]=0
k[a7]=k[0]+b1+d9.fu(a7)+d9.aA(0)}}}a5=a7-1
if(!(a7>=0&&a7<4099))return A.a(k,a7)
k[a7]=1073741824
for(b2=1;a2=!1,b2<=a5;++b2){b3=o+b2
a0=b2-1
if(!(a0<4099))return A.a(e0,a0)
b4=e0[a0]+1
b5=k[a0]+d9.dD(e2,b3-1,1)+d9.aA(b4)-d9.aA(b4-1)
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
c3=d9.aA(1)-d9.aA(0)
if(d9.ch>=1&&b9===0&&c3<0&&b3<e5){c4=b6+d9.dD(e2,b3,1)+c3
if(c4<b5+d9.dD(e2,b3,1)+d9.aA(b4+1)-d9.aA(b4)){a0=b2+1
if(!(a0<4099))return A.a(k,a0)
a0=c4<k[a0]}else a0=!1
if(a0){c5=b2-b7
a0=b2+1
if(!(a0<4099))return A.a(s,a0)
s[a0]=b7
r[a0]=b8
if(!(c5>=0&&c5<4099))return A.a(e0,c5)
d7.d3(c5,a0,b8,e0[c5]===0)
e0[a0]=1
k[a0]=c4
if(a5<a0)a5=a0}}}if(e0[b2]===0){a0=b2-s[b2]
b6=r[b2]
if(!(a0>=0&&a0<4099))return A.a(e0,a0)
d7.d3(a0,b2,b6,e0[a0]===0)}if(b3>d8)continue
if(b2===a5)break
if(d9.ch===0){a0=b2+1
if(!(a0<4099))return A.a(k,a0)
a0=k[a0]<=k[b2]+128}else a0=!1
if(a0)continue
c6=k[b2]+d9.aA(0)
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
a=e1.fA(h,g,d7.e2(e2,e3,b3,e6,e5,e,e0[b2]===0,p),b3-e4,e5-b3,f)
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
d1=c6+d9.fw(a9,d0)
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
k[a7]=d1}else break}else for(a0=c6+d9.fv(a9),d0=b0;d0>=c9;--d0){a7=b2+d0
d1=a0+d9.fu(d0)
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
d7.d3(b2,4098,a3,e0[b2]===0)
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
continue}d9.jB(e2,c,d5,a9,d0)
e7.ab(0,e2,c,d5,a9,d0-3)
c+=d5+d0
o=c}d9.cw()}e7.bu(e2,c,e5)},
i_(a,b){var s=this,r=s.p2
if(s.rx||r===b){s.p2=b
return}if(b-r>384){s.cT(a,r,r+96)
r=b-32}s.cT(a,r,b)
s.p2=b},
eA(a,b,c){var s,r,q,p=this,o=B.a.A(a,p.r),n=p.db,m=p.dx,l=(o^m)>>>0,k=n.length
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
cT(a,b,c){var s,r,q,p
for(s=this.Q,r=this.f,q=b;q<c;){p=A.C(a,q,r,s)
this.eA(p>>>8,p&255,q);++q}},
b_(a,b,c,d,e){return A.mu(a,b,c,d,e)},
a0(a,b,c,d,e){return A.mu(a,b,c,d,e)},
iA(a,b){var s=a.getUint32(b,!0)<<8,r=s&65535
return B.a.ag(r*42941+((s>>>16)*42941+r*7733&65535)*65536>>>0,32-this.ay)}}
A.ja.prototype={
a8(a){var s=a+1,r=B.a.gC(s)-1
if(this.ch===0)return r<<8>>>0
return(r<<8>>>0)+B.a.b1(s<<8>>>0,r)},
jC(a,b,c){var s,r,q,p,o,n,m,l=this
l.CW=!1
if(l.f===0){if(c-b<=8)l.CW=!0
s=l.cx
if(s!=null){l.ix(s)
l.eP()
l.cw()
return}r=l.a
B.j.N(r,0,256,0)
for(q=a.length,p=r.$flags|0,o=b;o<c;++o){if(!(o>=0&&o<q))return A.a(a,o)
n=a[o]
if(!(n<256))return A.a(r,n)
m=r[n]
p&2&&A.c(r)
r[n]=m+1}l.e=l.eo(r,8,!1)
r=l.b
B.j.N(r,0,36,1)
r.$flags&2&&A.c(r)
r[0]=4
r[1]=2
l.f=A.lR(r)
B.j.N(l.c,0,53,1)
l.r=53
r=l.d
B.j.N(r,0,32,1)
for(q=r.$flags|0,o=0;o<11;++o){p=B.ep[o]
q&2&&A.c(r)
r[o]=p}l.w=A.lR(r)}else{l.e=l.c0(l.a,12)
l.f=l.c0(l.b,11)
l.r=l.c0(l.c,11)
l.w=l.c0(l.d,11)}l.eP()
l.cw()},
ix(a){var s,r,q,p,o,n,m,l=this
l.CW=!1
l.e=0
for(s=l.a,r=s.$flags|0,q=a.b,p=0,o=0;p<256;++p){n=p>a.r?0:q[p]
m=n!==0?B.a.n(1,11-n):1
r&2&&A.c(s)
s[p]=m
o+=m
l.e=o}l.f=A.lQ(l.b,l.cy,36)
l.r=A.lQ(l.c,l.dx,53)
l.w=A.lQ(l.d,l.db,32)},
eP(){var s,r,q,p,o,n=this
for(s=n.x,r=n.a,q=s.$flags|0,p=0;p<256;++p){o=n.a8(r[p])
q&2&&A.c(s)
s[p]=o}for(s=n.y,r=n.b,q=s.$flags|0,p=0;p<36;++p){o=n.a8(r[p])
q&2&&A.c(s)
s[p]=o}for(s=n.z,r=n.c,q=s.$flags|0,p=0;p<53;++p){o=n.a8(r[p])
q&2&&A.c(s)
s[p]=o}for(s=n.Q,r=n.d,q=s.$flags|0,p=0;p<32;++p){o=n.a8(r[p])
q&2&&A.c(s)
s[p]=o}},
cw(){var s=this
s.as=s.a8(s.e)
s.at=s.a8(s.f)
s.ax=s.a8(s.r)
s.ay=s.a8(s.w)},
eo(a,b,c){var s,r,q,p,o,n
for(s=a.length,r=a.$flags|0,q=0,p=0;p<s;++p){if(c)o=1
else o=a[p]>0?1:0
n=o+B.a.b1(a[p],b)
r&2&&A.c(a)
a[p]=n
q+=n}return q},
c0(a,b){var s=A.lR(a),r=B.a.b9(s,b)
if(r<=1)return s
return this.eo(a,B.a.gC(r)-1,!0)},
dD(a,b,c){var s,r,q,p,o,n,m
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
aA(a){var s,r,q,p,o=this
if(o.CW)return o.a8(a)
if(a===131072)return 256+o.aA(131071)
s=A.oL(a)
r=$.hs()
if(!(s>=0&&s<r.length))return A.a(r,s)
r=r[s]
q=o.at
p=o.y
if(!(s<36))return A.a(p,s)
return(r<<8>>>0)+q-p[s]},
fw(a,b){var s,r,q,p,o,n=this,m=B.a.gC(a)-1,l=b-3
if(n.CW)return n.a8(l)+(16+m<<8>>>0)
s=n.ay
r=n.Q
if(!(m>=0&&m<32))return A.a(r,m)
q=(m<<8>>>0)+(s-r[m])
if(n.ch<2&&m>=20)q+=(m-19)*2*256
p=A.mq(l)
s=$.eD()
if(!(p>=0&&p<s.length))return A.a(s,p)
s=s[p]
r=n.ax
o=n.z
if(!(p<53))return A.a(o,p)
return q+((s<<8>>>0)+(r-o[p]))+51},
fv(a){var s,r,q,p=this,o=B.a.gC(a)-1
if(p.CW)return 16+o<<8>>>0
s=p.ay
r=p.Q
if(!(o>=0&&o<32))return A.a(r,o)
q=(o<<8>>>0)+(s-r[o])
return(p.ch<2&&o>=20?q+(o-19)*2*256:q)+51},
fu(a){var s,r,q,p,o=this,n=a-3
if(o.CW)return o.a8(n)
s=A.mq(n)
r=$.eD()
if(!(s>=0&&s<r.length))return A.a(r,s)
r=r[s]
q=o.ax
p=o.z
if(!(s<53))return A.a(p,s)
return(r<<8>>>0)+(q-p[s])},
jB(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i,h,g=this
for(s=a.length,r=g.a,q=r.$flags|0,p=g.x,o=p.$flags|0,n=0;n<c;++n){m=b+n
if(!(m>=0&&m<s))return A.a(a,m)
l=a[m]
if(!(l<256))return A.a(r,l)
k=r[l]+2
q&2&&A.c(r)
r[l]=k
m=g.a8(k)
o&2&&A.c(p)
p[l]=m}g.e=g.e+c*2
j=A.oL(c)
s=g.y
r=g.b
if(!(j>=0&&j<36))return A.a(r,j)
q=r[j]+1
r.$flags&2&&A.c(r)
r[j]=q
q=g.a8(q)
s.$flags&2&&A.c(s)
s[j]=q;++g.f
i=B.a.gC(d)-1
q=g.Q
s=g.d
if(!(i>=0&&i<32))return A.a(s,i)
r=s[i]+1
s.$flags&2&&A.c(s)
s[i]=r
r=g.a8(r)
q.$flags&2&&A.c(q)
q[i]=r;++g.w
h=A.mq(e-3)
r=g.z
q=g.c
if(!(h>=0&&h<53))return A.a(q,h)
s=q[h]+1
q.$flags&2&&A.c(q)
q[h]=s
s=g.a8(s)
r.$flags&2&&A.c(r)
r[h]=s;++g.r}}
A.jb.prototype={
j1(a,b,c,d){var s,r,q,p=this
p.b=0
s=b.r
if(s<=4)return 0
p.c=a
p.d=b
p.e=c
p.f=d
p.dc(0,s)
r=p.a
q=p.b
r.$flags&2&&A.c(r)
if(!(q<198))return A.a(r,q)
r[q]=s
return q},
dc(a,b){var s,r,q,p,o=this
if(b-a<300||o.b>=196)return
s=B.a.p(a+b,2)
r=o.cS(a,b)
if(o.cS(a,s)+o.cS(s,b)<r){o.dc(a,s)
q=o.a
p=o.b++
q.$flags&2&&A.c(q)
if(!(p<198))return A.a(q,p)
q[p]=s
o.dc(s,b)}},
cS(a,b){var s,r,q,p=this,o=p.d
o===$&&A.e()
s=o.cj(0,a)
o=p.d
r=b===o.r?o.e:s+o.cj(a,b)
o=p.e
o===$&&A.e()
q=p.c
q===$&&A.e()
q=o.dw(q,p.d.a,s,r)
o=p.f
o===$&&A.e()
return q+o.dw(p.c,p.d,a,b)+3}}
A.jg.prototype={
k(a){return"ZstdSequencesException: "+this.a}}
A.jd.prototype={
gjs(){var s=this.r
if(s===$)s=this.r=new Uint8Array(8)
return s},
dE(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this
for(s=a.w,r=a.x,q=a.y,p=f.a,o=p.$flags|0,n=f.b,m=n.$flags|0,l=f.c,k=l.$flags|0,j=0;j<3;++j){i=B.L[j]
if(!(j<s.length))return A.a(s,j)
h=s[j]
if(!(j<r.length))return A.a(r,j)
g=r[j]
if(!(j<q.length))return A.a(q,j)
f.dl(i,j,h,g,q[j])
g=B.L[j]
o&2&&A.c(p)
p[j]=g
if(!(j<q.length))return A.a(q,j)
g=q[j]
m&2&&A.c(n)
n[j]=g
k&2&&A.c(l)
l[j]=2}},
iW(a,b,c,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(b>=c)A.tN()
s=b
m=B.d.q(a,s)
r=null
if(m<128){r=m
l=s
if(typeof l!=="number")return l.v()
s=l+1}else if(m<255){l=s
if(typeof l!=="number")return l.v()
if(l+2>c)A.ok()
l=s
if(typeof l!=="number")return l.v();++l
if(l>>>0!==l||l>=a.length)return A.a(a,l)
r=(m-128<<8>>>0)+a[l]
l=s
if(typeof l!=="number")return l.v()
s=l+2}else{l=s
if(typeof l!=="number")return l.v()
if(l+3>c)A.ok()
l=s
if(typeof l!=="number")return l.v();++l
k=a.length
if(l>>>0!==l||l>=k)return A.a(a,l)
l=a[l]
j=s
if(typeof j!=="number")return j.v()
j+=2
if(j>>>0!==j||j>=k)return A.a(a,j)
r=l+(a[j]<<8>>>0)+32512
j=s
if(typeof j!=="number")return j.v()
s=j+3}if(J.S(r,0)){if(!J.S(s,c))A.rH()
i=a0.c
if(i>a3)A.ro()
s=a1.e
l=a1.c
k=s+i
B.d.F(l,s,k,l,s+a3+64)
a1.e=k
return}l=s
if(typeof l!=="number")return l.aF()
if(l>=c)A.rz()
h=B.d.q(a,s)
l=s
if(typeof l!=="number")return l.v()
s=l+1
if((h&3)!==0)A.tA()
l=s
k=d.d8(a,s,c,0,h>>>6&3)
if(typeof l!=="number")return l.v()
s=l+k
k=s
l=d.d8(a,s,c,1,h>>>4&3)
if(typeof k!=="number")return k.v()
s=k+l
l=s
k=d.d8(a,s,c,2,h>>>2&3)
if(typeof l!=="number")return l.v()
s=l+k
k=s
if(typeof k!=="number")return A.aZ(k)
q=c-k
l=q
if(typeof l!=="number")return l.cv()
if(l<=0)A.tM()
p=null
o=4
try{l=q
k=o
if(typeof l!=="number")return l.aF()
if(typeof k!=="number")return A.aZ(k)
if(l>=k)p=d.fE(a,A.k(a,0,null),s,q,a0,a1,a2,r,a3)
else{l=d.gjs()
B.d.N(l,0,o,0)
k=o
j=q
if(typeof k!=="number")return k.v()
if(typeof j!=="number")return A.aZ(j)
B.d.F(l,o,k+j,a,s)
g=d.w
if(g===$){f=A.k(l,0,null)
d.w!==$&&A.oG()
d.w=f
g=f}p=d.fE(l,g,o,q,a0,a1,a2,r,a3)}}catch(e){l=A.ab(e)
if(t.G.b(l)){n=l
A.tk(n)}else throw e}a1.sjv(p)},
d8(a,b,c,d,e){var s,r,q,p,o,n=this
if(!(d<3))return A.a(B.L,d)
s=B.L[d]
switch(e){case 0:r=n.a
q=B.de[d]
r.$flags&2&&A.c(r)
r[d]=q
q=n.b
r=B.dH[d]
q.$flags&2&&A.c(q)
q[d]=r
r=n.c
r.$flags&2&&A.c(r)
r[d]=1
return 0
case 1:if(b>=c)A.tF()
if(!(b>=0&&b<a.length))return A.a(a,b)
p=a[b]
if(p>B.ap[d])A.tE(p)
r=n.x
r.$flags&2&&A.c(r)
if(!(s<1440))return A.a(r,s)
r[s]=s
r=n.y
r.$flags&2&&A.c(r)
r[s]=0
r=n.z
q=$.mP()[d]
if(!(p<q.length))return A.a(q,p)
q=q[p]
r.$flags&2&&A.c(r)
r[s]=q
q=n.Q
r=$.mO()[d]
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
o=A.oE(a,b,c,r,B.ap[d],B.dO[d])
q=o.c
n.dl(s,d,r,o.b,q)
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
default:if(n.c[d]===0)A.tx()
return 0}}}
A.jf.prototype={
k(a){return"ZstdSequencesEncoderException: "+this.a}}
A.jc.prototype={
ab(a,b,c,d,e,f){var s,r,q,p,o,n=this
if(d>0){s=n.e
B.d.F(n.a,s,s+d,b,c)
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
cj(a,b){var s,r,q,p,o
for(s=a*4,r=b*4,q=this.f,p=q.length,o=0;s<r;s+=4){if(!(s<p))return A.a(q,s)
o+=q[s]}return o},
jq(a,b){var s,r,q,p,o,n
for(s=a*4,r=b*4,q=this.f,p=q.length,o=0;s<r;s+=4){n=s+1
if(!(n<p))return A.a(q,n)
o+=q[n]+3}return o},
bu(a,b,c){var s,r=c-b
if(r>0){s=this.e
B.d.F(this.a,s,s+r,a,b)
this.e+=r}}}
A.en.prototype={
az(){var s,r=this
if(r.r){s=r.a
r.a=r.b
r.b=s}r.c=r.d
r.e=r.f}}
A.je.prototype={
j5(a,b,c,d,e){var s,r,q,p,o,n,m=this,l=e-d
m.ex()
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
m.ef(c,d,e)
q=s+1
r=m.ek(a,q,c,l,e)
p=m.as
o=m.at
n=m.ax
a.$flags&2&&A.c(a)
if(!(s>=0&&s<a.length))return A.a(a,s)
a[s]=(p<<6|o<<4|n<<2)>>>0
return m.iJ(a,q+r,c,d,e)-b},
dw(a,b,c,d){var s=this,r=d-c,q=r>=128?1:0,p=r>=32512?1:0,o=2+q+p
if(r===0)return o
s.ex()
s.ef(b,c,d)
return o+s.ek(a,0,b,r,d)+A.lS(s.as,s.a,35,s.x,$.lm(),6,$.hs(),r)+A.lS(s.at,s.b,31,s.y,$.lo(),5,null,r)+A.lS(s.ax,s.c,52,s.z,$.ln(),6,$.eD(),r)},
ex(){var s,r,q,p
for(s=[this.x,this.y,this.z],r=s.length,q=0;q<r;++q){p=s[q]
p.r=!1
p.d=p.c
p.f=p.e}},
ef(a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=this.a
B.j.N(a6,0,64,0)
s=this.b
B.j.N(s,0,32,0)
r=this.c
B.j.N(r,0,64,0)
q=$.mM()
p=$.mN()
o=$.hs()
n=$.eD()
m=a7.f
l=a9*4
for(k=a8*4,j=m.length,i=o.length,h=n.length,g=a6.$flags|0,f=s.$flags|0,e=r.$flags|0,d=q.length,c=p.length;k<l;k+=4){if(!(k<j))return A.a(m,k)
b=m[k]
if(b<64){if(!(b>=0&&b<d))return A.a(q,b)
a=q[b]}else a=A.df(b)+19
a0=k+1
if(!(a0<j))return A.a(m,a0)
a1=m[a0]
if(a1<128){if(!(a1>=0&&a1<c))return A.a(p,a1)
a2=p[a1]}else a2=A.df(a1)+36
a0=k+2
if(!(a0<j))return A.a(m,a0)
a3=A.df(m[a0])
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
ek(a,b,c,d,e){var s,r,q,p,o,n=this,m=c.f,l=(e-1<<2>>>0)+3
if(!(l<m.length))return A.a(m,l)
s=m[l]
r=n.dh(a,b,n.a,d,35,9,$.lm(),6,n.x,s&63)
q=b+r.b
p=n.dh(a,q,n.b,d,31,8,$.lo(),5,n.y,B.a.m(s,12)&63)
q+=p.b
o=n.dh(a,q,n.c,d,52,9,$.ln(),6,n.z,B.a.m(s,6)&63)
n.as=r.a
n.at=p.a
n.ax=o.a
return q+o.b-b},
dh(a,b,a0,a1,a2,a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=1099511627776
a6.f=a6.d=a6.r=!1
for(s=a0.length,r=0,q=0,p=0,o=0;o<=a2;++o){if(!(o<s))return A.a(a0,o)
n=a0[o]
if(n===0)continue
if(n>q){q=n
r=o}p=o}m=a4.length-1
l=p<=m
if(q===a1){if(l&&a1<=2)return d.de(a4,m,a5,a6)
a.$flags&2&&A.c(a)
if(!(b>=0&&b<a.length))return A.a(a,b)
a[b]=r
d.hj(a6.b,r)
a6.r=!0
return B.eH}s=d.Q
if(s<3){if(l&&a6.e&&a1<1000){a6.f=a6.d=!0
return B.aB}k=B.a.m(B.a.A(1,a5)*(9-s),3)
if(l)s=a1<k||q<B.a.ap(a1,a5-1)
else s=!1
if(s)return d.de(a4,m,a5,a6)
j=A.ms(a3,a1,p)
d.ej(a0,a1,p,j,a7)
s=d.d
i=A.li(a,b,s,p,j)
a6.b.br(s,p,j,d.e,d.f,d.r)
a6.d=a6.r=!0
return new A.bN(2,i)}j=A.ms(a3,a1,p)
h=l?A.nA(a4,a5,a0,p):c
g=a6.c?A.nz(a6.a,a0,p):-1
f=g<0?c:B.a.m(g,8)
s=d.d
A.mr(s,a0,a1,p,j,a1>=2048)
e=(A.li(d.w,0,s,p,j)<<3>>>0)+A.qx(a0,p,a1)
if(l&&h<=f&&h<=e)return d.de(a4,m,a5,a6)
if(f<=e){a6.d=!0
a6.f=a6.e
return B.aB}d.ej(a0,a1,p,j,a7)
i=A.li(a,b,s,p,j)
a6.b.br(s,p,j,d.e,d.f,d.r)
a6.d=a6.r=!0
return new A.bN(2,i)},
ej(a,b,c,d,e){var s,r,q
if(!(e<a.length))return A.a(a,e)
s=a[e]
if(s>1){a.$flags&2&&A.c(a)
a[e]=s-1
r=b-1}else r=b
q=A.mr(this.d,a,r,c,d,r>=2048)
a.$flags&2&&A.c(a)
a[e]=s
if(!q)throw A.b(new A.jf("One code takes every sequence",null,null))},
de(a,b,c,d){d.b.br(a,b,c,this.e,this.f,this.r)
d.r=!0
return B.eG},
dE(a){var s,r=this
if(!a.e)return
s=a.x
if(0>=s.length)return A.a(s,0)
r.d0(r.x,a,0,s[0])
r.d0(r.y,a,1,31)
if(2>=s.length)return A.a(s,2)
r.d0(r.z,a,2,s[2])},
d0(a,b,c,d){var s,r=a.a,q=b.w
if(!(c<q.length))return A.a(q,c)
q=q[c]
s=b.y
if(!(c<s.length))return A.a(s,c)
r.br(q,d,s[c],this.e,this.f,this.r)
a.e=a.c=!0},
az(){this.x.az()
this.y.az()
this.z.az()},
hj(a,b){var s,r,q,p=this
for(s=p.d,r=s.$flags|0,q=0;q<=b;++q){r&2&&A.c(s)
if(!(q<53))return A.a(s,q)
s[q]=0}r&2&&A.c(s)
if(!(b<53))return A.a(s,b)
s[b]=1
a.br(s,b,0,p.e,p.f,p.r)},
iJ(a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=new A.e3(A.k(a0,0,null),a1),b=this.x,a=b.r?b.b:b.a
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
m=r.bc(B.a.m(n,6)&63)
b=B.a.m(n,12)&63
l=s.bc(b)
k=a.bc(n&63)
if(!(p>=0&&p<o))return A.a(q,p)
c.M(0,q[p],B.a.m(n,18)&31)
j=p+1
if(!(j<o))return A.a(q,j)
c.M(0,q[j],B.a.m(n,23)&31)
c.R()
j=p+2
if(!(j<o))return A.a(q,j)
c.M(0,q[j],b)
c.R()
i=a3*4
for(a1=p-4;a1>=i;a1-=4){b=a1+3
if(!(b<o))return A.a(q,b)
h=q[b]
g=B.a.m(h,12)&63
f=B.a.m(h,18)&31
e=B.a.m(h,23)&31
d=g+e+f
l=s.aL(c,l,g)
m=r.aL(c,m,B.a.m(h,6)&63)
k=a.aL(c,k,h&63)
if(d>=31)c.R()
if(!(a1<o))return A.a(q,a1)
c.M(0,q[a1],f)
b=a1+1
if(!(b<o))return A.a(q,b)
c.M(0,q[b],e)
if(d>56)c.R()
b=a1+2
if(!(b<o))return A.a(q,b)
c.M(0,q[b],g)
c.R()}c.M(0,m,r.c)
c.R()
c.M(0,l,s.c)
c.R()
c.M(0,k,a.c)
c.R()
return c.a1()}}
A.fN.prototype={
en(a,b,c,d){var s
this.c=B.a.V(a,d)
s=B.a.B(a,d)*2097152+b
this.d=B.a.V(s,d)
this.e=B.a.V(B.a.B(s,d)*2097152+c,d)},
eG(a){var s=this,r=2097152,q=a*s.e,p=a*s.d+B.a.p(q,r)
s.w=B.a.B(q,r)
s.r=B.a.B(p,r)
s.f=a*s.c+B.a.p(p,r)}}
A.jh.prototype={
gj(a){return this.f+this.e-this.w},
aW(a){var s,r,q,p,o,n=this,m=n.e
if(m+a<=n.d)return
s=n.b
r=s!=null
if(r){q=n.w
if(q>0&&m-q>=n.a){p=n.c
B.d.F(p,0,m-q,p,q)
q=n.e
p=n.w
q=n.e=q-p
m=n.y
n.y=m>p?m-p:0
m=n.w=0
o=q
q=m
m=o}if(q===0&&a===n.x&&m>=n.a+a){n.cX(s,n.y,m)
m=n.f
r=n.e
n.f=m+r
n.r=r
n.y=n.e=0
return}}n.hT(a,r)},
cX(a,b,c){var s,r,q
for(s=b;s<c;s=q){r=c-s
r=r<1048576?r:1048576
q=s+r
a.ao(A.D(this.c,s,q))}},
hT(a,b){var s,r,q=this,p=q.e,o=p+a,n=q.d
if(n===0)n=o
s=b?q.w+q.a+2*a:0
while(n<o){n=n<<1>>>0
if(b&&n>=33554432){n=s
break}}if(b&&n>s)n=s
if(n<o)n=o
r=new Uint8Array(n+32)
B.d.H(r,0,p,q.c)
q.c=r
q.d=n},
sjv(a){this.e=A.z(a)}}
A.iI.prototype={
du(a,b,c){var s,r,q
t.L.a(a)
s=A.dU(B.n,32768)
r=this.jH(a)
if(r!=null&&r>0){q=A.qm(r,a.length,131072)
s.aW(b<q?b:q)}A.ot(s,b,new A.iL(this,!0,!0,a,s))
return A.qn(s.aY())},
jH(a){var s,r,q,p,o,n,m,l,k,j
t.L.a(a)
s=a
r=0
q=0
try{m=this.a
for(;;){l=r
if(typeof l!=="number")return l.v()
if(!(l+4<=J.a5(s)))break
A:{p=A.iJ(s,r)
l=p
if(typeof l!=="number")return l.aF()
if(l>=407710288){l=p
if(typeof l!=="number")return l.cv()
l=l<=407710303}else l=!1
if(l){l=r
k=r
if(typeof k!=="number")return k.v()
k=A.iJ(s,k+4)
if(typeof l!=="number")return l.v()
r=l+(8+k)
break A}if(!J.S(p,4247762216))return null
l=r
if(typeof l!=="number")return l.v()
o=A.oD(s,l+4,J.a5(s),m)
n=o.c
if(n==null)return null
l=q
if(typeof l!=="number")return l.v()
q=l+n
l=r
if(typeof l!=="number")return l.v()
r=this.iB(s,l+4+o.a,o)}}}catch(j){return null}return q},
iN(b4,b5,b6,b7,b8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3
t.hc.a(b7)
s=b4.length
r=0
if(J.S(s,0))throw A.b(A.aH("No frame: the input is empty"))
m=b6==null
l=!m
k=b8 instanceof A.dJ
j=b8==null
i=this.a
h=this.b
for(;;){g=r
f=s
if(typeof g!=="number")return g.aG()
if(typeof f!=="number")return A.aZ(f)
if(!(g<f))break
A:{g=r
if(typeof g!=="number")return g.v()
f=s
if(typeof f!=="number")return A.aZ(f)
if(g+4>f)throw A.b(A.aH("Trailing bytes are not a frame"))
e=A.iJ(b4,r)
if(e>=407710288&&e<=407710303){g=r
if(typeof g!=="number")return g.v()
f=s
if(typeof f!=="number")return A.aZ(f)
if(g+8>f)throw A.b(A.aH("Skippable frame header is truncated"))
g=r
if(typeof g!=="number")return g.v()
d=A.iJ(b4,g+4)
g=r
if(typeof g!=="number")return g.v()
f=s
if(typeof f!=="number")return A.aZ(f)
if(g+8+d>f)throw A.b(A.aH("Skippable frame is truncated"))
g=r
if(typeof g!=="number")return g.v()
r=g+(8+d)
break A}if(e!==4247762216)throw A.b(A.aH("Not a zstd frame"))
g=r
if(typeof g!=="number")return g.v()
q=A.oD(b4,g+4,s,i)
p=h
if(q.d!==0)g=p==null||p.a!==q.d
else g=!1
if(g)throw A.b(A.aH("Frame needs dictionary "+q.d))
g=p
c=g==null?null:g.b.length
if(c==null)c=0
g=q.b
f=j?b6:b8
b=new A.jh(g,f,new Uint8Array(0))
b.z=k
o=b
d=q.c
if(m&&d!=null&&d>0){g=s
f=r
if(typeof g!=="number")return g.ah()
if(typeof f!=="number")return A.aZ(f)
a=q.a
a0=q.b
a0=a0<131072?a0:131072
a1=B.w.p(g-f-4-a+2,3)*a0
if(a1>268435456)a1=268435456
g=d<a1?d:a1
f=q.b
f=f<131072?f:131072
o.aW(c+g+(f*2+128))}if(c>0){g=o
f=p.b
a=f.length
g.aW(a)
B.d.H(g.c,0,a,f)
g.w=g.e=a}g=new Uint8Array(0)
f=new Uint16Array(2048)
a=A.qq()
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
a3=new A.fO(a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,new Uint16Array(53))
a4=a3.giQ()
a4.$5(1280,0,$.lm(),35,6)
a4.$5(1376,2,$.ln(),52,6)
a4.$5(1344,1,$.lo(),28,5)
n=new A.iN(new A.iE(new A.j3(g,new A.j_(f),a,a0,a2),a3),new Uint32Array(3),A.lN())
g=r
f=q.a
if(typeof g!=="number")return g.v()
r=g+(4+f)
try{g=r
f=n.iX(b4,r,s,o,q,!0,p)
if(typeof g!=="number")return g.v()
r=g+f}finally{if(l){g=o
b3=g.b
if(b3!=null&&g.e>g.w){f=g.y
a=g.w
f=f>a?f:a
g.cX(b3,f,g.e)
g.f=g.f+(g.e-g.w)
g.y=g.r=g.w=g.e=0}}else{b7.toString
B.b.l(b7,A.D(o.c,o.w,o.e))}}}}},
iB(a,b,c){var s,r,q,p,o,n,m
for(s=a.length,r=b;;){if(r+3>s)throw A.b(A.aH("Block header is truncated"))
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
A.iL.prototype={
$1(a){var s=this,r=s.b
return A.ow("zstd",r,s.c,new A.iK(s.a,s.d,r,s.e,a))},
$S:16}
A.iK.prototype={
$0(){var s=this
s.a.iN(s.b,s.c,s.d,null,s.e)
return!0},
$S:6}
A.iM.prototype={
j8(a,b,c){var s,r
t.L.a(a)
s=a.length
r=A.dU(B.n,s<32768?s+64:null)
this.j9(A.dC(a,B.n,null,null),r,!0,c)
return r.aY()},
j7(a,b){return this.j8(a,b,null)},
j9(a,b,c,d){var s,r,q,p,o,n,m,l
try{q=A.lN()
p=new Uint32Array(3)
o=A.ql()
n=a.gj(0)
m=d==null?this.a:d
new A.iO(q,p,o).jb(a,n,b,!0,this.b,m)}catch(l){s=A.ab(l)
r=A.c9(l)
q=s
if(A.oz(q)&&!(q instanceof A.bT))q=new A.bT("zstd: "+A.H(q),null,null)
A.n3(q,r)}}}
A.dJ.prototype={
bS(a){var s=this.c
if((this.d+=a)>s){this.e=!0
throw A.b(A.hW("The decoded data is larger than the "+s+" bytes allowed"))}},
gj(a){return this.b.b},
K(a){this.bS(1)
this.b.K(a)},
b6(a,b){t.L.a(a)
this.bS(a.length)
this.b.b6(a,b)},
ao(a){return this.b6(a,null)},
bP(a){this.bS(a.gj(0))
this.b.bP(a)},
bO(a,b){this.bS(b)
this.b.bO(a,b)},
cC(a,b){return this.b.cC(a,b)}}
A.bO.prototype={
M(a,b,c){var s,r,q=this,p=q.b+c
q.b=p>>>0
s=q.a
r=p>=4294967296?1:0
q.a=s+b+r>>>0},
bQ(a,b){var s=this
s.a=(s.a^a)>>>0
s.b=(s.b^b)>>>0},
a_(a,b){var s=this,r=s.b,q=r&65535,p=r>>>16,o=b&65535,n=b>>>16,m=q*o,l=q*n,k=p*o,j=(m>>>16)+(l&65535)+(k&65535)
s.a=(j>>>16)+(l>>>16)+(k>>>16)+p*n+A.oe(s.a,b)+A.oe(r,a)>>>0
s.b=(m&65535|(j&65535)<<16)>>>0},
aD(a){var s=this,r=32-a,q=s.a,p=B.a.A(q,a),o=s.b,n=B.a.ag(o,r)
s.b=(B.a.A(o,a)|B.a.ag(q,r))>>>0
s.a=(p|n)>>>0},
cA(a){var s,r,q=this
if(a>=32){q.b=B.a.ag(q.a,a-32)
q.a=0
return}s=B.a.bn(q.b,a)
r=q.a
q.b=(s|B.a.n(r,32-a))>>>0
q.a=B.a.bn(r,a)}}
A.iw.prototype={
gcG(){var s,r=this,q=r.z
if(q===$){s=A.k(r.y,0,null)
r.z!==$&&A.oG()
r.z=s
q=s}return q},
ae(){var s,r=this,q=3266489917,p=r.c,o=p.a=r.a,n=p.b=r.b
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
an(a,b,c){var s,r,q,p,o,n=this
if(c<=0)return
n.w+=c
s=n.x
if(s>0){r=32-s
if(c<r){B.d.F(n.y,s,s+c,a,b)
n.x+=c
return}B.d.F(n.y,s,32,a,b)
n.e0(n.gcG(),0,1)
n.x=0
q=b+r
p=c-r}else{p=c
q=b}o=B.a.m(p,5)
if(o>0){n.e0(A.k(a,0,null),q,o)
s=o<<5>>>0
q+=s
p-=s}if(p>0){B.d.F(n.y,0,p,a,q)
n.x=p}},
bk(){var s,r,q,p,o,n,m=this,l=4294967296,k=3266489917,j=668265295,i=2654435761,h=2246822535,g=2654435833,f=new A.bO(0,0)
if(m.w>=32){s=m.r
r=m.c
q=r.a
p=r.b
s.a=q
s.b=p
s.aD(1)
p=s.a
s=s.b
f.a=p
f.b=s
s=m.d
m.cE(f,s,7)
p=m.e
m.cE(f,p,12)
q=m.f
m.cE(f,q,18)
m.bZ(f,r)
m.bZ(f,s)
m.bZ(f,p)
m.bZ(f,q)}else{f.a=m.a
f.b=m.b
f.M(0,668265263,374761413)}s=m.w
f.M(0,B.a.p(s,l),B.a.B(s,l))
o=m.x
for(s=m.r,n=0;o>=8;){s.b=s.a=0
r=m.gcG()
q=r.getUint32(n+4,!0)
r=r.getUint32(n,!0)
p=$.hq()
p.a=q
p.b=r
p.a_(k,j)
s.M(0,p.a,p.b)
s.aD(31)
s.a_(i,h)
p=s.a
r=s.b
f.a=(f.a^p)>>>0
f.b=(f.b^r)>>>0
f.aD(27)
f.a_(i,h)
f.M(0,2246822519,3266489955)
n+=8
o-=8}if(o>=4){r=m.gcG().getUint32(n,!0)
s.a=0
s.b=r
s.a_(i,h)
f.bQ(s.a,s.b)
f.aD(23)
f.a_(k,j)
f.M(0,374761393,g)
n+=4
o-=4}for(r=m.y;o>0;){if(!(n<32))return A.a(r,n)
q=r[n]
s.a=0
s.b=q
s.a_(668265263,374761413)
q=s.a
p=s.b
f.a=(f.a^q)>>>0
f.b=(f.b^p)>>>0
f.aD(11)
f.a_(i,h);++n;--o}s=$.hq()
r=f.a
q=f.b
s.a=r
s.b=q
s.cA(33)
f.bQ(s.a,s.b)
f.a_(k,j)
q=f.a
r=f.b
s.a=q
s.b=r
s.cA(29)
f.bQ(s.a,s.b)
f.a_(374761393,g)
r=f.a
q=f.b
s.a=r
s.b=q
s.cA(32)
f.bQ(s.a,s.b)
return f},
e0(a,b,c){var s,r,q,p,o,n,m,l,k,j=this,i=3266489917,h=668265295,g=2654435761,f=2246822535
for(s=j.c,r=j.d,q=j.e,p=j.f,o=b,n=0;n<c;++n){m=a.getUint32(o+4,!0)
l=a.getUint32(o,!0)
k=$.hq()
k.a=m
k.b=l
k.a_(i,h)
s.M(0,k.a,k.b)
s.aD(31)
s.a_(g,f)
l=a.getUint32(o+12,!0)
m=a.getUint32(o+8,!0)
k.a=l
k.b=m
k.a_(i,h)
r.M(0,k.a,k.b)
r.aD(31)
r.a_(g,f)
m=a.getUint32(o+20,!0)
l=a.getUint32(o+16,!0)
k.a=m
k.b=l
k.a_(i,h)
q.M(0,k.a,k.b)
q.aD(31)
q.a_(g,f)
l=a.getUint32(o+28,!0)
m=a.getUint32(o+24,!0)
k.a=l
k.b=m
k.a_(i,h)
p.M(0,k.a,k.b)
p.aD(31)
p.a_(g,f)
o+=32}},
cE(a,b,c){var s=this.r,r=b.a,q=b.b
s.a=r
s.b=q
s.aD(c)
a.M(0,s.a,s.b)},
bZ(a,b){var s=this.r
s.b=s.a=0
A.qi(s,b.a,b.b)
a.bQ(s.a,s.b)
a.a_(2654435761,2246822535)
a.M(0,2246822519,3266489955)}}
A.bT.prototype={}
A.dn.prototype={}
A.eO.prototype={}
A.ds.prototype={
er(){return"ByteOrder."+this.b}}
A.jw.prototype={}
A.fa.prototype={
gj(a){var s=this.b
return s==null?0:s.length-this.c},
fZ(a,b){var s,r=this,q=r.b
if(q==null)return A.dC(A.i([],t.t),B.n,null,null)
if(b==null)b=r.c
if(a==null){s=r.d
s===$&&A.e()
a=s-b}return A.dC(q,r.a,a,b)},
cp(){var s,r=this.b
r.toString
s=this.c++
if(!(s>=0&&s<r.length))return A.a(r,s)
return r[s]},
jJ(a){var s,r,q=this,p=q.b
if(p==null||a>p.length-q.c)return null
s=q.c
r=A.D(p,s,s+a)
q.c+=a
return r},
jA(a,b,c){var s,r,q,p=this.b
if(p==null)return 0
s=p.length
r=this.c
q=s-r
q=c>q?q:c
if(q<=0)return 0
B.d.F(a,b,b+q,p,r)
this.c+=q
return q},
fH(){var s,r,q,p,o=this,n=o.b
if(n==null)return new Uint8Array(0)
s=o.gj(0)
r=n.length
q=o.c
p=r-q
if(s<0||s>p)s=p
if(q<0)throw A.b(A.ad(q,0,r,"position",null))
return J.cc(B.d.gP(n),o.b.byteOffset+o.c,s)}}
A.fb.prototype={
dJ(){var s=this,r=s.cp(),q=s.cp(),p=s.cp(),o=s.cp()
if(s.a===B.G)return(r<<24|q<<16|p<<8|o)>>>0
return(o<<24|p<<16|q<<8|r)>>>0},
dI(a){var s=this,r=s.fZ(a,s.c)
s.c=s.c+r.gj(0)
return r},
sdm(a){this.a=t.B.a(a)}}
A.b9.prototype={
aY(){return J.cc(B.d.gP(this.c),this.c.byteOffset,this.b)},
aW(a){var s,r=this.c
if(a>r.length){s=new Uint8Array(a)
B.d.H(s,0,this.b,r)
this.c=s}},
K(a){var s,r,q=this
if(q.b===q.c.length)q.hK()
s=q.c
r=q.b++
s.$flags&2&&A.c(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a},
b6(a,b){var s,r,q,p,o=this
t.L.a(a)
if(b==null)b=a.length
while(s=o.b,r=s+b,q=o.c,p=q.length,r>p)o.bX(r-p)
B.d.H(q,s,r,a)
o.b+=b},
ao(a){return this.b6(a,null)},
bP(a){var s,r,q,p,o=this,n=a.gj(0)
while(s=o.b,r=s+n,q=o.c,p=q.length,r>p)o.bX(r-p)
p=a.b
if(p!=null)B.d.F(q,s,r,p,a.c)
o.b+=n
return},
bO(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
while(s=i.b,r=s+b,q=i.c,p=q.length,r>p)i.bX(r-p)
o=s-a
if(a>=b)B.d.F(q,s,r,q,o)
else for(n=q.$flags|0,m=o;s<r;s=l,m=k){l=s+1
k=m+1
if(!(m>=0&&m<p))return A.a(q,m)
j=q[m]
n&2&&A.c(q)
if(!(s>=0))return A.a(q,s)
q[s]=j}i.b+=b},
cC(a,b){var s=this
if(b==null)b=s.b
else if(b<0)b=s.b+b
return J.cc(B.d.gP(s.c),s.c.byteOffset+a,b-a)},
bX(a){var s,r=this.c,q=r.length,p=q+(a==null?1:a),o=q===0?32768:q*2
if(o<p)o=p
s=new Uint8Array(o)
B.d.H(s,0,this.b,r)
this.c=s},
hK(){return this.bX(null)},
gj(a){return this.b}}
A.bZ.prototype={
aY(){return this.cC(0,this.gj(this))},
sdm(a){this.a=t.B.a(a)}}
A.hB.prototype={}
A.eH.prototype={
aE(){var s=this
return A.cl(["packageName",s.a,"versionName",s.b,"versionCode",s.c,"certificateSha256",s.d,"replacedSlots",s.e,"bytes",s.f],t.N,t.K)}}
A.kY.prototype={
$2(a,b){A.an(this.a)
this.b.$2(a,b)},
$S:1}
A.kV.prototype={
$2(a,b){this.a.$2(0.06+a*0.4,b)},
$S:1}
A.kW.prototype={
$2(a,b){return this.a.$2(0.46+a*0.29,"writingApk")},
$S:1}
A.kX.prototype={
$2(a,b){return this.a.$2(0.75+a*0.22,"signing")},
$S:1}
A.kQ.prototype={
$1(a){var s
t.I.a(a)
s=A.aK("^classes(\\d*)\\.dex$",!0)
return s.b.test(a.a)},
$S:23}
A.kR.prototype={
$1(a){var s=0,r=A.w(t.W),q,p=this,o,n,m,l,k,j,i,h,g,f,e
var $async$$1=A.x(function(b,c){if(b===1)return A.t(c,r)
for(;;)switch(s){case 0:f=p.a
if(f.ac(a)){f=f.q(0,a)
f.toString
q=f
s=1
break}o=p.b,n=o.length,m=p.d,l=p.c,k=null,j=0
case 3:if(!(j<o.length)){s=5
break}i=o[j]
h=l.$0()
if(h==null?!1:h)A.d(B.k)
e=A
s=6
return A.j(m.ad(i.a,33554432),$async$$1)
case 6:g=e.uG(c,a)
if(g==null){s=4
break}if(k!=null)throw A.b(A.ax("unsupportedApk","Duplicate Application definition: "+a,null))
k=g
case 4:o.length===n||(0,A.a1)(o),++j
s=3
break
case 5:if(k==null)throw A.b(A.ax("unsupportedApk","Missing Application definition: "+a,null))
f.i(0,a,k)
q=k
s=1
break
case 1:return A.u(q,r)}})
return A.v($async$$1,r)},
$S:50}
A.kB.prototype={
$1(a){return A.r(a).toUpperCase()},
$S:17}
A.kC.prototype={
$2(a,b){var s
if(a<0.1)s="unpackingRsg"
else s=a<0.4?"injecting":"repackingRsg"
return this.a.$2(a,s)},
$S:1}
A.kq.prototype={
$1(a){return this.a.getUint32(a,!0)},
$S:15}
A.bR.prototype={}
A.ku.prototype={
$1(a){return new A.bR(this.c,a==null,a)},
$0(){return this.$1(null)},
$S:24}
A.kh.prototype={
$1(a){return A.ki(a)},
$S:25}
A.l3.prototype={
$1(a){return this.a.c4(0,new A.l4(a))},
$S:7}
A.l4.prototype={
$1(a){return B.e.G(this.a,A.r(a))},
$S:7}
A.hC.prototype={}
A.jV.prototype={}
A.ed.prototype={}
A.cw.prototype={}
A.km.prototype={
$1(a){t.e1.a(a)
return a.a===this.a&&a.d},
$S:26}
A.jx.prototype={
h7(a){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a,f=g.length,e=!0
if(f>=112){if(0>=f)return A.a(g,0)
if(g[0]===100){if(1>=f)return A.a(g,1)
if(g[1]===101){if(2>=f)return A.a(g,2)
if(g[2]===120){if(3>=f)return A.a(g,3)
if(g[3]===10){if(7>=f)return A.a(g,7)
e=g[7]!==0}}}}}if(e)throw A.b(B.c0)
s=A.bI(B.d.aP(g,4,7),0,null)
if(!A.cm(["035","037","038","039","040"],t.N).G(0,s))throw A.b(A.ax("unsupportedApk","Unsupported DEX version "+s,null))
if(h.t(32)!==f||h.t(36)!==112||h.t(40)!==305419896)throw A.b(B.bH)
if(h.t(8)!==A.o_(g,12))throw A.b(B.cp)
g=B.a8.I(A.D(g,32,null))
r=J.cN(20,t.S)
for(q=0;q<20;++q)r[q]=q
if(!B.b.cd(r,new A.jz(h,g.a)))throw A.b(B.bK)
g=h.t(108)
h.c!==$&&A.oH()
h.c=g
if(g<112||B.a.B(g,4)!==0||h.t(104)!==f-g)throw A.b(B.bQ)
p=h.t(44)
o=h.t(48)
if(p===0?o!==0:!h.bY(o,p))throw A.b(B.c2)
n=A.i([],t.u)
for(e=h.b,m=0;m<6;++m){l=B.dw[m]
k=l.a
if(!(k>=0&&k<=f&&4<=f-k))A.d(B.c)
j=e.getUint32(k,!0)
k+=4
if(!(k>=0&&k<=f&&4<=f-k))A.d(B.c)
i=e.getUint32(k,!0)
if(j===0){if(i!==0)throw A.b(B.bV)}else{if(i<112||B.a.B(i,4)!==0||j>B.a.V(g-i,l.b)||i>g)throw A.b(B.bx)
B.b.l(n,new A.a3(i,i+j*l.b))}}B.b.bg(n,new A.jA())
for(g=n.length,q=1;q<g;++q)if(n[q].a<n[q-1].b)throw A.b(B.d2)
h.i3()},
bY(a,b){var s=!1
if(a>=0){s=this.a.length
s=a<=s&&b<=s-a}return s},
aZ(a,b){var s=this.c
s===$&&A.e()
if(a<s)throw A.b(B.v)
if(!this.bY(a,b))A.d(B.c)},
hu(a){return this.aZ(a,1)},
S(a){if(!this.bY(a,2))A.d(B.c)
return this.b.getUint16(a,!0)},
t(a){if(!this.bY(a,4))A.d(B.c)
return this.b.getUint32(a,!0)},
i3(){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.t(52)
g.aZ(f,4)
s=g.t(f)
if(B.a.B(f,4)!==0||s>B.a.p(g.a.length-f-4,12))throw A.b(B.bE)
r=A.al(t.S,t.R)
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
if(q.getUint16(j,!0)!==0||i===0||h>=o||h<n||r.ac(k))throw A.b(B.c9)
r.i(0,k,new A.a3(i,h))}if(!J.S(r.q(0,0),B.ez)||!J.S(r.q(0,4096),new A.a3(1,f)))throw A.b(B.cK)
for(m=1;m<=6;++m){p=m*8
j=48+p
if(!(j<=o&&4<=o-j))A.d(B.c)
i=q.getUint32(j,!0)
p=52+p
if(!(p<=o&&4<=o-p))A.d(B.c)
h=q.getUint32(p,!0)
if(i===0?r.ac(m):!J.S(r.q(0,m),new A.a3(i,h)))throw A.b(B.bi)}},
a5(a){var s,r,q,p,o,n
for(s=this.a,r=s.length,q=0,p=0;p<5;++p,a=o){if(!(a<=r&&1<=r-a))A.d(B.c)
o=a+1
if(!(a<r))return A.a(s,a)
n=s[a]
if(p===4&&n>15)throw A.b(B.bw)
q+=(n&127)*B.a.A(1,p*7)
if((n&128)===0)return new A.a3(q,o)}throw A.b(B.c6)},
W(a){if(a>=this.t(56))throw A.b(B.ba)
return this.d.fB(a,new A.jy(this,a))},
b3(a){var s=this
if(a>=s.t(64))throw A.b(B.l)
return s.W(s.t(s.t(68)+a*4))},
bJ(a){var s,r=this,q=r.t(80)
if(a>=q)throw A.b(B.bF)
s=r.t(84)+a*8
return r.b3(r.S(s))+"->"+r.W(r.t(s+4))+":"+r.b3(r.S(s+2))},
jj(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.t(52),d=f.t(e)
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
if(B.a.B(l,4)!==0)throw A.b(B.ac)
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
n=s.getUint16(n,!0)!==0}}if(n)throw A.b(B.ae)
if(i>=4){if(f.aB(h)===u.k)return!0}else f.bJ(h)}}return!1},
aB(a){return this.e.fB(a,new A.jB(this,a))},
eZ(a){var s,r,q,p,o,n,m
for(s=this.a,r=s.length,q=0,p=0,o=0;o<5;++o,a=n){if(!(a<=r&&1<=r-a))A.d(B.c)
n=a+1
if(!(a<r))return A.a(s,a)
m=s[a]
if(o===4&&m>7&&m<120)throw A.b(B.bJ)
q+=(m&127)*B.a.A(1,p)
p+=7
if((m&128)===0)return new A.a3((m&64)!==0?q-B.a.A(1,p):q,n)}throw A.b(B.c5)},
hm(a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this,a5=a4.t(a8+12),a6=a4.S(a8+6),a7=a8+16+a5*2
if(a6===0)return a7
if((a5&1)===1){if(a4.S(a7)!==0)throw A.b(B.aj)
a7+=2}s=a6*8
a4.aZ(a7,s+1)
r=a7+s
q=a4.a5(r)
p=q.b
s=q.a
o=a4.a.length
if(s>o-p)throw A.b(B.ah)
n=A.b1(t.S)
for(m=a4.b,l=64<=o,k=4<=o-64,j=68<=o,i=4<=o-68,h=0;h<s;++h){n.l(0,p-r)
g=a4.eZ(p)
p=g.b
f=g.a
e=Math.abs(f)
if(!(l&&k))A.d(B.c)
if(e>m.getUint32(64,!0))throw A.b(B.al)
for(d=0;d<e;++d){c=a4.a5(p)
b=c.a
if(!(l&&k))A.d(B.c)
if(b>=m.getUint32(64,!0))A.d(B.l)
if(!(j&&i))A.d(B.c)
b=m.getUint32(68,!0)+b*4
if(!(b<=o&&4<=o-b))A.d(B.c)
a4.W(m.getUint32(b,!0))
a=a4.a5(c.b)
p=a.b
if(a.a>=a5)throw A.b(B.ab)}if(f<=0){a=a4.a5(p)
p=a.b
if(a.a>=a5)throw A.b(B.ab)}}for(a0=0,h=0;h<a6;++h,a0=a3){a1=a7+h*8
if(!(a1<=o&&4<=o-a1))A.d(B.c)
a2=m.getUint32(a1,!0)
s=a1+4
if(!(s<=o&&2<=o-s))A.d(B.c)
a3=a2+m.getUint16(s,!0)
s=!0
if(a2>=a0)if(a2<a3)if(a3<=a5){s=a1+6
if(!(s<=o&&2<=o-s))A.d(B.c)
s=!n.G(0,m.getUint16(s,!0))}if(s)throw A.b(B.ai)}return p},
fQ(a9,b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=this
t.cJ.a(b0)
s=a9.c
r=a8.t(s+12)
q=a8.S(s+6)
if(q===0)return!0
p=s+16+r*2
if((r&1)===1){if(a8.S(p)!==0)throw A.b(B.aj)
p+=2}o=q*8
a8.aZ(p,o+1)
n=p+o
m=a8.a5(n)
l=m.b
o=m.a
k=a8.a.length
if(o>k-l)throw A.b(B.ah)
j=A.b1(t.S)
for(i=a8.b,h=64<=k,g=4<=k-64,f=68<=k,e=4<=k-68,d=0;d<o;++d){j.l(0,l-n)
c=a8.eZ(l)
l=c.b
b=c.a
a=Math.abs(b)
if(!(h&&g))A.d(B.c)
if(a>i.getUint32(64,!0))throw A.b(B.al)
for(a0=0;a0<a;++a0){a1=a8.a5(l)
a2=a1.a
if(!(h&&g))A.d(B.c)
if(a2>=i.getUint32(64,!0))A.d(B.l)
if(!(f&&e))A.d(B.c)
a2=i.getUint32(68,!0)+a2*4
if(!(a2<=k&&4<=k-a2))A.d(B.c)
a8.W(i.getUint32(a2,!0))
a3=a8.a5(a1.b)
l=a3.b
a2=a3.a
if(b0.G(0,a2))a2=a2>=b1&&a2<b2
else a2=!0
if(a2)return!1}if(b<=0){a3=a8.a5(l)
l=a3.b
b=a3.a
if(b0.G(0,b))b=b>=b1&&b<b2
else b=!0
if(b)return!1}}for(a4=0,d=0;d<q;++d,a4=a7){a5=p+d*8
if(!(a5<=k&&4<=k-a5))A.d(B.c)
a6=i.getUint32(a5,!0)
o=a5+4
if(!(o<=k&&2<=k-o))A.d(B.c)
a7=a6+i.getUint16(o,!0)
o=!0
if(a6>=a4)if(a6<a7)if(a7<=r)if(b0.G(0,a6))if(!(a7!==r&&!b0.G(0,a7))){o=a5+6
if(!(o<=k&&2<=k-o))A.d(B.c)
o=!j.G(0,i.getUint16(o,!0))}if(o)throw A.b(B.ai)
if(a6<b2&&a7>b1)return!1}return!0},
iF(a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=this
if(a2>=a1.t(88))throw A.b(B.aa)
s=a1.t(92)+a2*8
r=a1.S(s)
q=a1.S(s+2)
p=a1.t(s+4)
if(r!==a3||q>=a1.t(72))throw A.b(B.bD)
o=a1.b3(r)
n=a1.W(p)
m=a1.t(76)+q*12
l=a1.W(a1.t(m))
k=a1.b3(a1.t(m+4))
j=a1.t(m+8)
if(j!==0){a1.aZ(j,4)
i=a1.t(j)
if(B.a.B(j,4)!==0||i>B.a.p(a1.a.length-j-4,2))throw A.b(B.T)
for(h=a1.b,g=j+4,f=a1.a.length,e=64<=f,d=4<=f-64,c=68<=f,b=4<=f-68,a=0;a<i;++a){a0=g+a*2
if(!(a0<=f&&2<=f-a0))A.d(B.c)
a0=h.getUint16(a0,!0)
if(!(e&&d))A.d(B.c)
if(a0>=h.getUint32(64,!0))A.d(B.l)
if(!(c&&b))A.d(B.c)
a0=h.getUint32(68,!0)+a0*4
if(!(a0<=f&&4<=f-a0))A.d(B.c)
a1.W(h.getUint32(a0,!0))}}else i=0
return o===u.u&&n==="NeedLoadCacheLib"&&l==="Z"&&k==="Z"&&i===0},
dM(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this,a6=A.i([],t.gu),a7=A.b1(t.N),a8=A.i([],t.u),a9=a5.f,b0=a5.b,b1=a5.a.length,b2=a5.r,b3=88<=b1,b4=4<=b1-88,b5=t.S,b6=t.h9,b7=b6.h("bD<ac.E>"),b8=80<=b1,b9=4<=b1-80,c0=84<=b1,c1=4<=b1-84,c2=b6.h("ac.E"),c3=t.t,c4=96<=b1,c5=4<=b1-96,c6=100<=b1,c7=4<=b1-100,c8=64<=b1,c9=4<=b1-64,d0=68<=b1,d1=4<=b1-68,d2=0
for(;;){if(!(c4&&c5))A.d(B.c)
if(!(d2<b0.getUint32(96,!0)))break
A:{if(!(c6&&c7))A.d(B.c)
s=b0.getUint32(100,!0)+d2*32
if(!(s<=b1&&4<=b1-s))A.d(B.c)
r=b0.getUint32(s,!0)
if(!(c8&&c9))A.d(B.c)
if(r>=b0.getUint32(64,!0))A.d(B.l)
if(!(d0&&d1))A.d(B.c)
q=b0.getUint32(68,!0)+r*4
if(!(q<=b1&&4<=b1-q))A.d(B.c)
p=a5.W(b0.getUint32(q,!0))
if(!a7.l(0,p))throw A.b(B.bs)
q=s+24
if(!(q<=b1&&4<=b1-q))A.d(B.c)
o=b0.getUint32(q,!0)
if(o===0)break A
q=a5.c
q===$&&A.e()
if(o<q)A.d(B.v)
if(!(o<=b1&&1<=b1-o))A.d(B.c)
n=A.i([],c3)
for(m=0;m<4;++m){l=a5.a5(o)
B.b.l(n,l.a)
o=l.b}k=new A.cp(n,0,2,b6)
k.h6(n,0,2,b5)
k=new A.bD(k,k.gj(0),b7)
while(k.u()){j=k.d
if(j==null)j=c2.a(j)
if(!(b8&&b9))A.d(B.c)
if(j>b0.getUint32(80,!0))throw A.b(B.cl)
for(i=0,m=0;m<j;++m){h=a5.a5(o)
g=h.a
i+=g
o=a5.a5(h.b).b
if(!(b8&&b9))A.d(B.c)
f=!0
if(i<b0.getUint32(80,!0))if(!(m!==0&&g===0)){if(!(c0&&c1))A.d(B.c)
g=b0.getUint32(84,!0)+i*8
if(!(g<=b1&&2<=b1-g))A.d(B.c)
g=b0.getUint16(g,!0)!==r}else g=f
else g=f
if(g)throw A.b(B.bn)}}e=A.b1(b5)
for(k=p===u.u,d=2;d<4;++d){if(!(d<n.length))return A.a(n,d)
c=n[d]
if(!(b3&&b4))A.d(B.c)
if(c>b0.getUint32(88,!0))throw A.b(B.bZ)
for(j=d===2,i=0,m=0;m<c;++m){h=a5.a5(o)
g=h.a
i+=g
b=a5.a5(h.b)
a=a5.a5(b.b)
o=a.b
if(e.l(0,i))g=m!==0&&g===0
else g=!0
if(g)throw A.b(B.cO)
a0=a5.iF(i,r)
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
f=b0.getUint32(f,!0)>B.a.p(b1-g-16,2)}}if(f)throw A.b(B.cZ)
f=g+8
if(!(f<=b1&&4<=b1-f))A.d(B.c)
a3=b0.getUint32(f,!0)
if(a3!==0){if(a3<q)A.d(B.v)
if(!(a3<=b1&&1<=b1-a3))A.d(B.c)}B.b.l(a8,new A.a3(g,a5.hm(g)))}a4=new A.ed(i,b.a,g,j)
B.b.l(a9,a4)
if(k)B.b.l(b2,a4)
if(a0)B.b.l(a6,a4)}}}++d2}B.b.bg(a8,new A.jD())
for(a9=a8.length,d2=1;d2<a9;++d2)if(a8[d2].a<a8[d2-1].b)throw A.b(B.ca)
return a6}}
A.jz.prototype={
$1(a){var s,r
A.z(a)
s=this.a.a
r=12+a
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=this.b
if(!(a>=0&&a<s.length))return A.a(s,a)
return r===s[a]},
$S:8}
A.jA.prototype={
$2(a,b){var s=t.R
return B.a.J(s.a(a).a,s.a(b).a)},
$S:18}
A.jy.prototype={
$0(){var s,r,q,p,o,n,m,l,k,j,i=this.a,h=i.t(i.t(60)+this.b*4)
i.hu(h)
s=i.a5(h)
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
if(k)throw A.b(B.U)
B.b.l(r,l)}else{if((n&240)===224){if(!(o<=p&&2<=p-o))A.d(B.c)
h=o+1
if(!(o<p))return A.a(i,o)
m=i[o]
o=h+1
if(!(h<p))return A.a(i,h)
j=i[h]
l=(n&15)*4096+(m&63)*64+(j&63)
if((m&192)!==128||(j&192)!==128||l<2048)throw A.b(B.U)
B.b.l(r,l)}else throw A.b(B.U)
h=o}if(r.length>q)throw A.b(B.ad)}if(r.length!==q)throw A.b(B.ad)
return A.bI(r,0,null)},
$S:19}
A.jB.prototype={
$0(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this.b,b=this.a,a=b.t(88)
if(c>=a)throw A.b(B.aa)
s=b.t(92)+c*8
r=b.b3(b.S(s))
q=b.W(b.t(s+4))
p=b.S(s+2)
if(p>=b.t(72))throw A.b(B.a9)
o=b.t(76)+p*12
n=b.b3(b.t(o+4))
m=b.t(o+8)
l=A.i([],t.s)
if(m!==0){b.aZ(m,4)
k=b.t(m)
if(B.a.B(m,4)!==0||k>B.a.p(b.a.length-m-4,2))throw A.b(B.T)
for(c=m+4,a=b.a.length,j=64<=a,i=4<=a-64,h=68<=a,g=4<=a-68,f=b.b,e=0;e<k;++e){d=c+e*2
if(!(d<=a&&2<=a-d))A.d(B.c)
d=f.getUint16(d,!0)
if(!(j&&i))A.d(B.c)
if(d>=f.getUint32(64,!0))A.d(B.l)
if(!(h&&g))A.d(B.c)
d=f.getUint32(68,!0)+d*4
if(!(d<=a&&4<=a-d))A.d(B.c)
B.b.l(l,b.W(f.getUint32(d,!0)))}}c=new A.jC()
if(b.W(b.t(o))!==J.pl(c.$1(n),new A.aD(l,t.dG.a(c),t.dv).bw(0)))throw A.b(B.cz)
return r+"->"+q+"("+B.b.bw(l)+")"+n},
$S:19}
A.jC.prototype={
$1(a){A.r(a)
return B.e.aa(a,"L")||B.e.aa(a,"[")?"L":a},
$S:17}
A.jD.prototype={
$2(a,b){var s=t.R
return B.a.J(s.a(a).a,s.a(b).a)},
$S:18}
A.di.prototype={
ck(a){var s=t.z
s=A.nd(a.aE(),s,s)
s.b4(0,this.aE())
return A.py(s)},
aE(){var s,r,q,p,o=this,n=t.N,m=A.al(n,t.K)
for(s=A.cl(["stage",o.a,"operation",o.b,"errorType",o.c,"message",o.d,"location",o.e,"storageSample",o.f,"browser",o.as,"platform",o.at,"outputMode",o.ax],n,t.dk),s=new A.a7(s,A.q(s).h("a7<1,2>")).gE(0);s.u();){r=s.d
q=A.lg(r.b)
if(typeof q=="string")m.i(0,r.a,q)}for(s=A.cl(["bytesWritten",o.r,"requiredBytes",o.w,"previousAvailableBytes",o.x,"availableBytes",o.y,"storageQuotaBytes",o.z,"storageUsageBytes",o.Q,"writeOffset",o.CW,"writeChunkSize",o.cx,"requestedEndOffset",o.cy,"currentOutputFileSize",o.db,"truncateLength",o.dx,"browserRemainingQuotaBytes",o.dy,"previousBrowserRemainingQuotaBytes",o.fr,"storageQuotaBeforeCleanupBytes",o.fx,"storageUsageBeforeCleanupBytes",o.fy,"storageQuotaAfterCleanupBytes",o.go,"storageUsageAfterCleanupBytes",o.id],n,t.h6),s=new A.a7(s,A.q(s).h("a7<1,2>")).gE(0);s.u();){r=s.d
p=r.b
if(p!=null&&p>=0)m.i(0,r.a,p)}for(n=A.cl(["persistentStorage",o.ay,"likelyStaticQuota",o.ch],n,t.b),n=new A.a7(n,A.q(n).h("a7<1,2>")).gE(0);n.u();){r=n.d
s=r.b
if(s!=null)m.i(0,r.a,s)}return m}}
A.hA.prototype={
$1(a){var s=this.a
return typeof s.q(0,a)=="string"?A.lg(A.r(s.q(0,a))):null},
$S:30}
A.hy.prototype={
$1(a){var s=this.a
return A.cC(s.q(0,a))&&J.pm(s.q(0,a),0)?A.z(s.q(0,a)):null},
$S:31}
A.hz.prototype={
$1(a){var s=this.a
return A.kx(s.q(0,a))?A.ki(s.q(0,a)):null},
$S:32}
A.eG.prototype={}
A.hD.prototype={
be(){var s=0,r=A.w(t.H),q=this,p,o
var $async$be=A.x(function(a,b){if(a===1)return A.t(b,r)
for(;;)switch(s){case 0:q.b.$1("checkLocalOutput")
p=q.a
if(!B.e.b5(A.r(p.name).toLowerCase(),".apk"))throw A.b(B.aM)
o=A
s=2
return A.j(A.J(A.p(p.getFile()),t.m),$async$be)
case 2:if(o.z(b.size)!==0)throw A.b(B.aO)
return A.u(null,r)}})
return A.v($async$be,r)},
ai(a,b,c,d){t.d.a(c)
t.k.a(d)
return this.iT(a,t.fL.a(b),c,d)},
iT(a,b,c,d){var s=0,r=A.w(t.H),q=1,p=[],o=this,n,m,l,k,j,i,h,g,f,e
var $async$ai=A.x(function(a0,a1){if(a0===1){p.push(a1)
s=q}for(;;)switch(s){case 0:A.an(c)
s=2
return A.j(o.be(),$async$ai)
case 2:A.an(c)
l=o.b
l.$1("openLocalOutput")
k=o.a
j=t.m
s=3
return A.j(A.J(A.p(k.createWritable({keepExistingData:!1,mode:"exclusive"})),j),$async$ai)
case 3:n=a1
o.d=n
q=5
s=8
return A.j(a.bz(new A.hE(o,c,n),c,d),$async$ai)
case 8:A.an(c)
s=9
return A.j(o.be(),$async$ai)
case 9:A.an(c)
i=b.$0()
s=10
return A.j(i instanceof A.R?i:A.fZ(i,t.H),$async$ai)
case 10:s=11
return A.j(o.be(),$async$ai)
case 11:l.$1("commitLocalOutput")
s=12
return A.j(A.J(A.p(n.close()),t.X),$async$ai)
case 12:o.d=null
o.e=!0
m=null
q=14
e=A
s=17
return A.j(A.J(A.p(k.getFile()),j),$async$ai)
case 17:m=e.z(a1.size)
o.c.e=m
q=5
s=16
break
case 14:q=13
g=p.pop()
s=16
break
case 13:s=5
break
case 16:e=m!=null
if(e){s=18
break}else a1=e
s=19
break
case 18:e=m
s=20
return A.j(a.Z(0),$async$ai)
case 20:a1=e!==a1
case 19:if(a1)throw A.b(B.aP)
q=1
s=7
break
case 5:q=4
f=p.pop()
if(!o.e)o.c.e=null
s=21
return A.j(o.bp(),$async$ai)
case 21:throw f
s=7
break
case 4:s=1
break
case 7:return A.u(null,r)
case 1:return A.t(p.at(-1),r)}})
return A.v($async$ai,r)},
bp(){var s=0,r=A.w(t.H),q,p=2,o=[],n=this,m,l,k
var $async$bp=A.x(function(a,b){if(a===1){o.push(b)
s=p}for(;;)switch(s){case 0:l=n.d
n.d=null
if(l==null||n.e){s=1
break}p=4
s=7
return A.j(A.J(A.p(l.abort()),t.X),$async$bp)
case 7:p=2
s=6
break
case 4:p=3
k=o.pop()
s=6
break
case 3:s=2
break
case 6:case 1:return A.u(q,r)
case 2:return A.t(o.at(-1),r)}})
return A.v($async$bp,r)}}
A.hE.prototype={
$2(a,b){return this.fL(a,b)},
fL(a,b){var s=0,r=A.w(t.H),q=this,p,o
var $async$$2=A.x(function(c,d){if(c===1)return A.t(d,r)
for(;;)switch(s){case 0:A.an(q.b)
p=q.a
p.b.$1("writeLocalOutput")
p=p.c
o=b.length
p.iO(a,o)
s=2
return A.j(A.J(A.p(q.c.write({type:"write",position:a,data:b})),t.X),$async$$2)
case 2:p.a+=o
return A.u(null,r)}})
return A.v($async$$2,r)},
$S:33}
A.hF.prototype={
bo(a,b){var s,r,q,p,o,n,m,l
for(s=this.e,r=s.length,q=0;q<r;++q){p=s[q]
if(p.a!==a)continue
for(o=p.b,n=o.length,m=0;m<n;++m){l=o[m]
if(l.a===b)return l.d}}return null},
gaU(){var s=this.bo("manifest","package")
s=s==null?null:J.bQ(s)
return s==null?"":s},
gdO(){var s=A.eu(this.bo("manifest","versionCode"))
return s==null?0:s},
gcl(){var s=A.eu(this.bo("uses-sdk","minSdkVersion"))
return s==null?1:s},
gce(){var s=this.bo("application","extractNativeLibs")
if(s==null)return null
if(!A.cC(s))throw A.b(B.cF)
return s!==0},
gbq(){var s=this.bo("application","name"),r=s==null?null:J.bQ(s)
if(r==null)r=""
if(B.e.aa(r,"."))return this.gaU()+r
if(r.length!==0&&!B.e.G(r,"."))return this.gaU()+"."+r
return r},
jK(a){var s,r,q,p,o,n,m,l,k,j,i,h=this,g="com.talkweb.securitypay.HookApplication"
if(h.gbq()===g)return new Uint8Array(A.V(h.a))
if(a.length===0||h.gbq()!==a)throw A.b(B.bk)
s=h.e
r=A.O(s)
q=new A.am(s,r.h("y(1)").a(new A.hI()),r.h("am<1>")).gaO(0).b
p=A.O(q)
o=new A.am(q,p.h("y(1)").a(new A.hJ()),p.h("am<1>")).gaO(0)
if(o.b!==3)throw A.b(B.ci)
n=o.c
q=r.h("dA<1,+(ah,ag)>")
p=q.h("am<l.E>")
m=A.b7(new A.am(new A.dA(s,r.h("l<+(ah,ag)>(1)").a(new A.hK()),q),q.h("y(l.E)").a(new A.hL(n)),p),p.h("l.E"))
if(m.length!==1)throw A.b(B.bX)
s=A.b7(h.d,t.N)
B.b.i(s,n,g)
r=h.a
q=h.b
p=q+h.c
l=A.pA(A.D(r,q,p),s)
k=new A.ct(A.i([],t.a))
k.l(0,A.D(r,0,q))
k.l(0,l)
k.l(0,A.D(r,p,null))
j=k.bM()
s=A.k(j,0,null)
s.$flags&2&&A.c(s,11)
s.setUint32(4,j.length,!0)
i=A.lr(j)
if(i.gaU()!==h.gaU()||i.gdO()!==h.gdO()||i.gcl()!==h.gcl()||i.gce()!=h.gce()||i.gbq()!==g)throw A.b(B.d3)
return j}}
A.hI.prototype={
$1(a){return t.aW.a(a).a==="application"},
$S:34}
A.hJ.prototype={
$1(a){return t.fv.a(a).a==="name"},
$S:35}
A.hK.prototype={
$1(a){var s,r
t.aW.a(a)
s=a.b
r=A.O(s)
return new A.aD(s,r.h("+(ah,ag)(1)").a(new A.hH(a)),r.h("aD<1,+(ah,ag)>"))},
$S:36}
A.hH.prototype={
$1(a){return new A.a3(this.a,t.fv.a(a))},
$S:37}
A.hL.prototype={
$1(a){var s=t.bz.a(a).b
return s.b===3&&s.c===this.a},
$S:38}
A.hG.prototype={
$1(a){var s,r,q,p,o=this,n=o.b,m=o.d,l=o.e,k=A.mS(m,o.a+n.getUint32(o.c+a*4,!0),l),j=k.b
if(l){s=A.mS(m,j,!0)
j=s.b
n=j+s.a
l=m.length
if(n<l){if(!(n<l))return A.a(m,n)
l=m[n]!==0}else l=!0
if(l)throw A.b(B.cX)
return B.R.bH(A.D(m,j,n))}r=k.a
l=j+r*2
if(l+2>m.length||n.getUint16(l,!0)!==0)throw A.b(B.ck)
q=J.cN(r,t.S)
for(p=0;p<r;++p)q[p]=n.getUint16(j+p*2,!0)
return A.bI(q,0,null)},
$S:20}
A.ah.prototype={}
A.ag.prototype={}
A.hM.prototype={}
A.cA.prototype={
gj(a){return this.c}}
A.jE.prototype={
h8(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.a,c=d.length,b=!0
if(c>=52)if(A.kr(d,0,A.ks("7f454c46"))){if(5>=c)return A.a(d,5)
if(d[5]===1){if(6>=c)return A.a(d,6)
b=d[6]!==1}}if(b)e.aq()
if(4>=c)return A.a(d,4)
s=d[4]
if(s!==1&&s!==2)e.aq()
e.d!==$&&A.oH()
d=e.d=s===2
if(c<(d?64:52)||e.S(16)!==3||e.t(20)!==1)e.aq()
r=e.S(18)
c=e.c
if(c==="arm64-v8a")b=!d||r!==183
else b=!1
if(!b){if(c==="armeabi-v7a")b=d||r!==40
else b=!1
b=b||!B.b.G(A.i(["arm64-v8a","armeabi-v7a"],t.s),c)}else b=!0
if(b)throw A.b(A.ax("unsupportedApk","Native ABI mismatch: "+c,null))
q=d?e.bN(32):e.t(28)
p=e.S(d?54:42)
o=e.S(d?56:44)
if(p!==(d?56:32)||o===0||o>128)e.aq()
e.al(q,p*o)
for(c=e.b,b=e.e,n=0;n<o;++n){m=q+n*p
e.al(m,4)
l=c.getUint32(m,!0)
if(d)k=e.bN(m+8)
else{j=m+4
e.al(j,4)
k=c.getUint32(j,!0)}if(d)i=e.bN(m+16)
else{j=m+8
e.al(j,4)
i=c.getUint32(j,!0)}if(d)h=e.bN(m+32)
else{j=m+16
e.al(j,4)
h=c.getUint32(j,!0)}if(d)g=e.bN(m+40)
else{j=m+20
e.al(j,4)
g=c.getUint32(j,!0)}j=m+(d?4:24)
e.al(j,4)
f=c.getUint32(j,!0)
j=l===1
if(!j&&l!==4)continue
e.al(k,h)
if(j){if(h>g)e.aq()
B.b.l(b,new A.ei([k,i,h,f]))}else e.i4(k,h)}if(b.length===0)e.aq()},
aq(){return A.d(A.ax("invalidApk","Invalid ELF: "+this.c,null))},
al(a,b){var s=!0
s=this.a.length
s=a>s||b>s-a
if(s)this.aq()},
S(a){this.al(a,2)
return this.b.getUint16(a,!0)},
t(a){this.al(a,4)
return this.b.getUint32(a,!0)},
bN(a){var s=this.t(a),r=this.t(a+4)
if(r>2097151)this.aq()
return r*4294967296+s},
i4(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=a+b
for(s=f.b,r=f.a,q=r.length,p=a;p<e;p=i){if(e-p<12)f.aq()
f.al(p,4)
o=s.getUint32(p,!0)
n=p+4
f.al(n,4)
m=s.getUint32(n,!0)
n=p+8
f.al(n,4)
l=s.getUint32(n,!0)
k=p+12
j=k+B.a.p(o+3,4)*4
i=j+B.a.p(m+3,4)*4
if(i>e||i<=p)f.aq()
if(l===3&&o===4&&A.kr(r,k,A.ks("474e5500"))){if(m===0||m>64)f.aq()
n=new Uint8Array(r.subarray(j,A.m7(j,j+m,q)))
h=A.aN(n)
g=new A.aD(n,h.h("m(F.E)").a(new A.jF()),h.h("aD<F.E,m>")).bw(0)
n=f.f
if(n.length!==0&&n!==g)f.aq()
f.f=g}}},
je(a,b){return B.b.c4(this.e,new A.jG(a,b))}}
A.jF.prototype={
$1(a){return B.e.dH(B.a.am(A.z(a),16),2,"0")},
$S:20}
A.jG.prototype={
$1(a){var s=this.a,r=t.fC.a(a).a,q=r[0]
return s>=q&&s+this.b<=q+r[2]&&(r[3]&1)!==0&&r[1]+s-q===s},
$S:40}
A.bg.prototype={
cW(a){var s,r,q,p,o=this.a,n=o.length
for(s=n,r=0;r<s;){q=r+B.a.p(s-r,2)
if(!(q>=0&&q<n))return A.a(o,q)
p=o[q]
if(p.a+p.b<=a)r=q+1
else s=q}return r},
eV(a){var s,r,q,p,o,n,m,l=this,k=l.a
if(k.length!==0){s=B.b.gbx(k)
s=a.a>=s.a+s.b}else s=!0
if(s)B.b.l(k,a)
else{s=a.a
r=l.cW(s)
q=k.length
p=s+a.b
o=r
for(;;){if(o<q){if(!(o>=0))return A.a(k,o)
n=k[o].a<p}else n=!1
if(!n)break;++o}q=A.i([],t.aK)
n=r<o
if(n){if(!(r>=0&&r<k.length))return A.a(k,r)
m=k[r].a<s}else m=!1
if(m){if(!(r>=0&&r<k.length))return A.a(k,r)
m=k[r]
q.push(m.cB(0,m.a,s))}q.push(a)
if(n){s=o-1
if(!(s>=0&&s<k.length))return A.a(k,s)
s=k[s]
s=s.a+s.b>p}else s=!1
if(s){s=o-1
if(!(s>=0&&s<k.length))return A.a(k,s)
s=k[s]
q.push(s.cB(0,p,s.a+s.b))}B.b.cr(k,r,o,q)}l.b=Math.max(l.b,a.a+a.b);++l.c},
eR(a,b){var s,r,q,p,o
t.eb.a(b)
if(!b.l(0,this))return!1
for(s=this.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.a1)(s),++q){p=s[q].d
if(p!==a)o=p instanceof A.bg&&p.eR(a,b)
else o=!0
if(o)return!0}return!1},
av(a,b){var s=0,r=A.w(t.H),q,p=this,o
var $async$av=A.x(function(c,d){if(c===1)return A.t(d,r)
for(;;)switch(s){case 0:if(p.d)A.d(A.M("APK plan is closed"))
if(p.e)A.d(A.M("APK plan is being streamed"))
o=b.length
A.eK(a,o)
if(o===0){s=1
break}p.eV(A.nQ(a,new Uint8Array(A.V(b))))
case 1:return A.u(q,r)}})
return A.v($async$av,r)},
c8(a,b,c,d){var s=0,r=A.w(t.H),q,p=this,o
var $async$c8=A.x(function(e,f){if(e===1)return A.t(f,r)
for(;;)switch(s){case 0:if(p.d)A.d(A.M("APK plan is closed"))
if(p.e)A.d(A.M("APK plan is being streamed"))
A.eK(c,b)
A.eK(d,b)
if(a!==p)o=a instanceof A.bg&&a.eR(p,new A.eb(t.di))
else o=!0
if(o)throw A.b(A.K("APK plan cannot reference itself",null))
s=3
return A.j(a.Z(0),$async$c8)
case 3:o=f
if(typeof o!=="number"){q=A.aZ(o)
s=1
break}if(c+b>o)throw A.b(B.cB)
if(p.d)A.d(A.M("APK plan is closed"))
if(p.e)A.d(A.M("APK plan is being streamed"))
if(b!==0)p.eV(new A.d4(d,b,null,a,c))
case 1:return A.u(q,r)}})
return A.v($async$c8,r)},
Z(a){var s=0,r=A.w(t.S),q,p=this
var $async$Z=A.x(function(b,c){if(b===1)return A.t(c,r)
for(;;)switch(s){case 0:if(p.d)A.d(A.M("APK plan is closed"))
q=p.b
s=1
break
case 1:return A.u(q,r)}})
return A.v($async$Z,r)},
a9(a2,a3){var s=0,r=A.w(t.p),q,p=this,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
var $async$a9=A.x(function(a4,a5){if(a4===1)return A.t(a5,r)
for(;;)switch(s){case 0:if(p.d)A.d(A.M("APK plan is closed"))
A.eK(a2,a3)
o=p.b
if(a2>=o||a3===0){q=new Uint8Array(0)
s=1
break}n=Math.min(a3,o-a2)
m=p.c
l=new Uint8Array(n)
k=a2+n
j=p.cW(a2),o=p.a,i=t.p
case 3:if(!(h=o.length,j<h)){s=5
break}if(!(j>=0)){q=A.a(o,j)
s=1
break}g=o[j]
h=g.a
if(h>=k){s=5
break}f=Math.max(a2,h)
e=Math.min(k,h+g.b)
d=g.c
s=i.b(d)?6:8
break
case 6:B.d.F(l,f-a2,e-a2,d,f-h)
s=7
break
case 8:c=g.d,b=g.e,a=f
case 9:if(!(a<e)){s=11
break}n=Math.min(1048576,e-a)
c.toString
s=12
return A.j(A.aI(c,b+a-h,n),$async$a9)
case 12:a0=a5
if(p.d)A.d(A.M("APK plan is closed"))
if(m!==p.c)throw A.b(A.M("APK plan changed during read"))
a1=a-a2
B.d.H(l,a1,a1+n,a0)
case 10:a+=1048576
s=9
break
case 11:case 7:case 4:++j
s=3
break
case 5:q=l
s=1
break
case 1:return A.u(q,r)}})
return A.v($async$a9,r)},
aX(a,b){var s=0,r=A.w(t.H),q,p=this,o,n,m,l
var $async$aX=A.x(function(c,d){if(c===1)return A.t(d,r)
for(;;)switch(s){case 0:if(p.d)A.d(A.M("APK plan is closed"))
if(p.e)A.d(A.M("APK plan is being streamed"))
A.eK(b,0)
if(b<p.b){o=p.cW(b)
n=p.a
m=n.length
if(o<m){if(!(o>=0)){q=A.a(n,o)
s=1
break}l=n[o].a<b}else l=!1
if(l){if(!(o>=0&&o<m)){q=A.a(n,o)
s=1
break}m=n[o]
B.b.i(n,o,m.cB(0,m.a,b))
B.b.fD(n,o+1,n.length)}else B.b.fD(n,o,m)}p.b=b;++p.c
case 1:return A.u(q,r)}})
return A.v($async$aX,r)},
R(){var s=0,r=A.w(t.H),q,p=this
var $async$R=A.x(function(a,b){if(a===1)return A.t(b,r)
for(;;)switch(s){case 0:if(p.d)A.d(A.M("APK plan is closed"))
q=null
s=1
break
case 1:return A.u(q,r)}})
return A.v($async$R,r)},
bz(a,b,c){return this.fY(t.eT.a(a),t.d.a(b),t.k.a(c))},
fY(a,b,c){var s=0,r=A.w(t.H),q,p=2,o=[],n=[],m=this,l,k,j,i,h
var $async$bz=A.x(function(d,e){if(d===1){o.push(e)
s=p}for(;;)switch(s){case 0:if(m.d)A.d(A.M("APK plan is closed"))
if(m.e)A.d(A.M("APK plan is being streamed"))
m.e=!0
p=3
A.an(b)
l=0
case 6:j=l
i=m.b
if(typeof j!=="number"){q=j.aG()
n=[1]
s=4
break}if(!(j<i)){s=7
break}j=b.$0()
if(j==null?!1:j)A.d(B.k)
j=l
i=m.b
h=l
if(typeof h!=="number"){q=A.aZ(h)
n=[1]
s=4
break}s=8
return A.j(m.a9(j,Math.min(1048576,i-h)),$async$bz)
case 8:k=e
j=b.$0()
if(j==null?!1:j)A.d(B.k)
s=9
return A.j(a.$2(l,k),$async$bz)
case 9:j=b.$0()
if(j==null?!1:j)A.d(B.k)
j=l
i=J.a5(k)
if(typeof j!=="number"){q=j.v()
n=[1]
s=4
break}c.$2((j+i)/m.b,"writingApk")
j=l
if(typeof j!=="number"){q=j.v()
n=[1]
s=4
break}l=j+1048576
s=6
break
case 7:c.$2(1,"writingApk")
n.push(5)
s=4
break
case 3:n=[2]
case 4:p=2
m.e=!1
s=n.pop()
break
case 5:case 1:return A.u(q,r)
case 2:return A.t(o.at(-1),r)}})
return A.v($async$bz,r)},
a1(){var s=0,r=A.w(t.H),q,p=this
var $async$a1=A.x(function(a,b){if(a===1)return A.t(b,r)
for(;;)switch(s){case 0:if(p.d){s=1
break}if(p.e)A.d(A.M("APK plan is being streamed"))
B.b.dn(p.a)
p.b=0
p.d=!0
case 1:return A.u(q,r)}})
return A.v($async$a1,r)},
$icJ:1,
$ilq:1}
A.d4.prototype={
cB(a,b,c){var s=this,r=s.c,q=s.a
return r==null?new A.d4(b,c-b,null,s.d,s.e+b-q):A.nQ(b,A.D(r,b-q,c-q))},
gj(a){return this.b}}
A.hx.prototype={}
A.l8.prototype={
$1(a){return t.v.a(a).gfp()},
$S:9}
A.l9.prototype={
$1(a){return B.e.bA(t.v.a(a).a,16)},
$S:43}
A.ld.prototype={
$1(a){return t.v.a(a).gfp()},
$S:9}
A.kE.prototype={
$1(a){var s,r
t.v.a(a)
s=this.a.a
r=this.b.q(0,a)
r.toString
return!A.tK(s,a,r)},
$S:9}
A.kF.prototype={
$2(a,b){var s=t.v
return B.a.J(s.a(a).c,s.a(b).c)},
$S:21}
A.jr.prototype={}
A.js.prototype={
$2(a,b){var s=t.x
return B.a.J(s.a(a).c,s.a(b).c)},
$S:45}
A.jt.prototype={
$1(a){return t.x.a(a).a.toUpperCase()==="PACKAGES"},
$S:46}
A.ju.prototype={
$2(a,b){var s=t.v
return B.a.J(s.a(a).c,s.a(b).c)},
$S:21}
A.aW.prototype={
gj(a){return this.d}}
A.aV.prototype={
gfp(){var s=this.a.toUpperCase()
return B.e.aa(s,"PACKAGES/LEVELS/")&&B.e.b5(s,".RTON")&&!B.e.G(B.e.bA(s,16),"/")}}
A.dk.prototype={
aE(){var s,r,q,p,o=this.b,n=o.a.am(0,16)
o=o.b.am(0,16)
s=this.a
r=s.b.am(0,16)
q=s.c.am(0,16)
s=s.d.am(0,16)
p=t.bB.h("az.S").a(this.c)
return A.cl(["version",1,"n",n,"e",o,"d",r,"p",q,"q",s,"certificateDer",B.aT.gdv().I(p)],t.N,t.K)}}
A.hN.prototype={
$1(a){var s,r=this.a.q(0,a),q=!0
if(typeof r=="string"){s=r.length
if(s!==0)if(s<=1024){q=A.aK("^[0-9a-fA-F]+$",!0)
q=!q.b.test(r)}}if(q)throw A.b(B.d_)
return A.nJ(r,16)},
$S:47}
A.fW.prototype={
fg(){var s,r,q,p=A.i([],t.cO),o=this.d
for(s=this.e,r=this.a;o<s;){q=A.og(r,o,s)
B.b.l(p,q)
o=q.e}return p}}
A.lh.prototype={
$1(a){var s,r,q=this,p=A.ip(),o=a.length,n=A.I(A.i([A.i([165],t.t),A.aj(o)],t.q))
p.an(n,0,n.length)
p.an(a,0,o)
s=new Uint8Array(32)
p.ca(s,0)
q.b.an(s,0,32)
o=q.a.a+=o
r=q.d
o=r===0?1:o/r
q.c.$2(o,"\u8ba1\u7b97 APK \u7b7e\u540d\u6458\u8981")},
$S:48}
A.eL.prototype={}
A.bS.prototype={
k(a){return"ApkStorageAccessException("+this.b+", "+this.a+", OS null)"}}
A.eJ.prototype={
iO(a,b){var s=this
s.b=a
s.c=b
s.d=a+b
s.f=null},
gj2(){var s=this,r=null,q=s.a,p=s.b,o=s.c,n=s.d
return A.eI(r,r,r,q,s.e,r,r,r,r,r,r,r,r,r,r,n,r,r,r,r,r,r,r,r,r,s.f,o,p)}}
A.dh.prototype={
Z(a){var s=0,r=A.w(t.S),q,p=this
var $async$Z=A.x(function(b,c){if(b===1)return A.t(c,r)
for(;;)switch(s){case 0:q=A.z(p.a.size)
s=1
break
case 1:return A.u(q,r)}})
return A.v($async$Z,r)},
a9(a,b){var s=0,r=A.w(t.p),q,p=this,o,n,m,l,k,j,i,h,g,f
var $async$a9=A.x(function(c,d){if(c===1)return A.t(d,r)
for(;;)switch(s){case 0:p.b.$1("readSource")
if(a<0||b<0||a>A.z(p.a.size))throw A.b(B.ak)
o=p.a
n=Math.min(b,A.z(o.size)-a)
m=new Uint8Array(n)
l=t.h,k=0
case 3:if(!(k<n)){s=5
break}j=Math.min(1048576,n-k)
i=a+k
s=6
return A.j(A.J(A.p(A.p(o.slice(i,i+j)).arrayBuffer()),l),$async$a9)
case 6:h=d
g=new Uint8Array(h,0)
if(g.length!==j)throw A.b(B.bj)
f=k+j
B.d.H(m,k,f,g)
case 4:k=f
s=3
break
case 5:q=m
s=1
break
case 1:return A.u(q,r)}})
return A.v($async$a9,r)},
$icJ:1}
A.dj.prototype={
Z(a){var s=0,r=A.w(t.S),q,p=this
var $async$Z=A.x(function(b,c){if(b===1)return A.t(c,r)
for(;;)switch(s){case 0:p.b.$1("readOutputSize")
q=A.z(p.a.getSize())
s=1
break
case 1:return A.u(q,r)}})
return A.v($async$Z,r)},
a9(a,b){var s=0,r=A.w(t.p),q,p=this,o,n,m,l,k
var $async$a9=A.x(function(c,d){if(c===1)return A.t(d,r)
for(;;)switch(s){case 0:p.b.$1("readOutput")
if(a<0||b<0)throw A.b(B.ak)
o=p.a
n=Math.min(b,Math.max(0,A.z(o.getSize())-a))
m=new Uint8Array(n)
for(l=0;l<n;){k=A.z(o.read(A.D(m,l,Math.min(l+1048576,n)),{at:a+l}))
if(k<=0)throw A.b(B.cb)
l+=k}q=m
s=1
break
case 1:return A.u(q,r)}})
return A.v($async$a9,r)},
av(a,b){var s=0,r=A.w(t.H),q=this,p,o,n,m,l,k,j,i
var $async$av=A.x(function(c,d){if(c===1)return A.t(d,r)
for(;;)switch(s){case 0:q.b.$1("writeOutput")
if(a<0)throw A.b(B.c_)
for(p=b.length,o=q.c,n=q.a,m=0;m<p;){l=A.D(b,m,Math.min(m+1048576,p))
k=o.b=a+m
j=o.c=l.length
o.d=k+j
o.f=null
i=A.z(n.write(l,{at:k}))
if(i<=0||i>j)throw A.b(A.M("OPFS write made no progress"))
o.a+=i
m+=i}return A.u(null,r)}})
return A.v($async$av,r)},
aX(a,b){var s=0,r=A.w(t.H),q=this,p
var $async$aX=A.x(function(c,d){if(c===1)return A.t(d,r)
for(;;)switch(s){case 0:q.b.$1("truncateOutput")
p=q.c
p.d=p.c=p.b=null
p.f=b
q.a.truncate(b)
return A.u(null,r)}})
return A.v($async$aX,r)},
R(){var s=0,r=A.w(t.H),q=this
var $async$R=A.x(function(a,b){if(a===1)return A.t(b,r)
for(;;)switch(s){case 0:q.b.$1("flushOutput")
q.a.flush()
return A.u(null,r)}})
return A.v($async$R,r)},
a1(){var s=0,r=A.w(t.H),q,p=this
var $async$a1=A.x(function(a,b){if(a===1)return A.t(b,r)
for(;;)switch(s){case 0:if(p.d){s=1
break}p.d=!0
p.b.$1("closeOutput")
p.a.close()
case 1:return A.u(q,r)}})
return A.v($async$a1,r)},
iR(){var s
try{this.c.e=A.z(this.a.getSize())}catch(s){this.c.e=null}},
$icJ:1,
$ilq:1}
A.e8.prototype={
aE(){return A.cl(["source",this.a,"nextIndex",this.b],t.N,t.K)}}
A.dl.prototype={
gaV(){var s,r=this.a
if(r==null||this.b==null)r=null
else{s=this.b
s.toString
s=Math.max(0,r-s)
r=s}return r}}
A.eN.prototype={}
A.ay.prototype={}
A.kn.prototype={
$1(a){return A.z(a)===0},
$S:8}
A.d2.prototype={}
A.eM.prototype={
b8(a){var s=0,r=A.w(t.fF),q,p=this,o,n,m,l,k,j,i,h,g,f,e,d
var $async$b8=A.x(function(b,c){if(b===1)return A.t(c,r)
for(;;)switch(s){case 0:f=p.a
e=a.w
s=3
return A.j(A.aI(f,e,30),$async$b8)
case 3:d=c
if(A.k(d,0,null).getUint32(0,!0)!==67324752||A.k(d,0,null).getUint16(8,!0)!==a.e||A.k(d,0,null).getUint16(6,!0)!==a.x)throw A.b(A.B("ZIP local header mismatch: "+a.a,null,null))
o=A.k(d,0,null).getUint16(26,!0)
e+=30
s=4
return A.j(A.aI(f,e,o+A.k(d,0,null).getUint16(28,!0)),$async$b8)
case 4:n=c
m=a.r
if(o!==m.length||!A.tJ(A.D(n,0,o),m))throw A.b(A.B("ZIP local name mismatch: "+a.a,null,null))
A.o4(A.D(n,o,null))
if(A.k(d,0,null).getUint32(18,!0)===4294967295||A.k(d,0,null).getUint32(22,!0)===4294967295)throw A.b(B.cA)
m=n.length
l=e+m
e=a.c
k=l+e
j=p.b.f
if(k>j)throw A.b(B.cw)
s=(a.x&8)!==0?5:7
break
case 5:s=8
return A.j(A.aI(f,k,Math.min(16,j-k)),$async$b8)
case 8:i=c
f=new A.hO(i,a)
h=i.length>=16&&A.k(i,0,null).getUint32(0,!0)===134695760&&f.$1(4)
if(!h&&!f.$1(0))throw A.b(A.B("ZIP data descriptor mismatch: "+a.a,null,null))
k+=h?16:12
s=6
break
case 7:if(A.k(d,0,null).getUint32(14,!0)!==a.d||A.k(d,0,null).getUint32(18,!0)!==e||A.k(d,0,null).getUint32(22,!0)!==a.b)throw A.b(A.B("ZIP local size or CRC mismatch: "+a.a,null,null))
case 6:f=30+m
g=new Uint8Array(f)
B.d.H(g,0,30,d)
B.d.H(g,30,f,n)
q=new A.d2(g,l,k)
s=1
break
case 1:return A.u(q,r)}})
return A.v($async$b8,r)},
ad(a,b){var s=0,r=A.w(t.p),q,p=this,o,n,m,l,k,j,i,h,g
var $async$ad=A.x(function(c,d){if(c===1)return A.t(d,r)
for(;;)switch(s){case 0:i=p.d.q(0,a)
if(i==null)throw A.b(A.B("APK entry not found: "+a,null,null))
if(i.b>b||i.c>b+1048576)throw A.b(A.B("APK entry exceeds the read limit: "+a,null,null))
h=A
g=p.a
s=4
return A.j(p.b8(i),$async$ad)
case 4:s=3
return A.j(h.aI(g,d.b,i.c),$async$ad)
case 3:o=d
n=i.e
if(n===0)m=o
else if(n===8){n=i.b
l=Math.min(n,32768)
k=new A.fT(n,new Uint8Array(l),B.n)
n=A.dC(o,B.n,null,null)
j=new A.f9(n,k,!0)
j.ey()
if(!j.f)throw A.b(A.B("Truncated deflate entry: "+a,null,null))
m=k.aY()}else throw A.b(A.B("Unsupported ZIP compression: "+n,null,null))
if(m.length!==i.b||A.mk(m,0)!==i.d)throw A.b(A.B("APK entry size or CRC mismatch: "+a,null,null))
q=m
s=1
break
case 1:return A.u(q,r)}})
return A.v($async$ad,r)},
jz(a){return this.ad(a,67108864)},
aC(a,b,c,d){t.aH.a(b)
t.k.a(d)
return this.jD(a,b,t.d.a(c),d)},
jD(a2,a3,a4,a5){var s=0,r=A.w(t.H),q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
var $async$aC=A.x(function(a6,a7){if(a6===1)return A.t(a7,r)
for(;;)switch(s){case 0:a1={}
if(a2===q.a)throw A.b(A.K("APK rewrite requires a separate output file",null))
p=A.nd(a3,t.N,t.p)
for(o=A.q(p),n=new A.bB(p,p.r,p.e,o.h("bB<1>")),m=t.s;n.u();){l=n.d
if(l.length===0||B.e.G(l,"\x00")||B.e.aa(l,"/")||B.e.G(l,"\\")||B.b.G(A.i(l.split("/"),m),".."))throw A.b(A.B("Invalid replacement APK path: "+l,null,null))
if(B.aC.G(0,l)||A.oy(l))throw A.b(A.B("Conflicting APK replacement: "+l,null,null))
l=p.q(0,l).length
if(l>=4294967295)A.d(B.ag)}k=A.i([],t.a)
a1.a=a1.b=0
n=q.c
m=t.S
l=B.b.bv(n,0,new A.hP(),m)
j=new A.dL(p,o.h("dL<2>")).bv(0,0,new A.hQ(),m)
s=2
return A.j(a2.aX(0,0),$async$aC)
case 2:i=new A.hU(a1,q,a4,a2,new A.hT(a1,a5,l+j),k)
h=A.i(n.slice(0),A.O(n))
B.b.bg(h,new A.hR())
n=h.length,g=0,f=0
case 3:if(!(f<h.length)){s=5
break}e=h[f]
l=a4.$0()
if(l==null?!1:l)A.d(B.k)
s=6
return A.j(q.b8(e),$async$aC)
case 6:d=a7
if(e.w<g)throw A.b(B.c3)
g=d.c
l=e.a
if(B.aC.G(0,l)||A.oy(l)){a1.a=a1.a+e.c
s=4
break}c=p.fC(0,l)
if(c!=null)a1.a=a1.a+e.c
s=7
return A.j(i.$4(e,l,c,d),$async$aC)
case 7:case 4:h.length===n||(0,A.a1)(h),++f
s=3
break
case 5:o=new A.a7(p,o.h("a7<1,2>")).gE(0)
case 8:if(!o.u()){s=9
break}c=o.d
s=10
return A.j(i.$4(null,c.a,c.b,null),$async$aC)
case 10:s=8
break
case 9:if(k.length>=65535)throw A.b(B.bI)
b=a1.b
if(B.b.bv(k,0,new A.hS(),m)>67108864)throw A.b(B.bC)
o=k.length,f=0
case 11:if(!(f<k.length)){s=13
break}a=k[f]
n=a4.$0()
if(n==null?!1:n)A.d(B.k)
s=14
return A.j(a2.av(a1.b,a),$async$aC)
case 14:a1.b=a1.b+a.length
case 12:k.length===o||(0,A.a1)(k),++f
s=11
break
case 13:a0=new Uint8Array(A.V(q.b.e))
o=k.length
n=A.k(a0,0,null)
n.$flags&2&&A.c(n,10)
n.setUint16(8,o,!0)
o=k.length
n=A.k(a0,0,null)
n.$flags&2&&A.c(n,10)
n.setUint16(10,o,!0)
o=a1.b
n=A.k(a0,0,null)
n.$flags&2&&A.c(n,11)
n.setUint32(12,o-b,!0)
o=A.k(a0,0,null)
o.$flags&2&&A.c(o,11)
o.setUint32(16,b,!0)
o=a1.b
n=a0.length
A.me(o+n)
s=15
return A.j(a2.av(o,a0),$async$aC)
case 15:s=16
return A.j(a2.aX(0,a1.b+n),$async$aC)
case 16:s=17
return A.j(a2.R(),$async$aC)
case 17:a5.$2(1,"APK \u91cd\u5efa\u5b8c\u6210")
return A.u(null,r)}})
return A.v($async$aC,r)}}
A.hO.prototype={
$1(a){var s,r=this.a
if(r.length>=a+12){s=this.b
r=A.k(r,0,null).getUint32(a,!0)===s.d&&A.k(r,0,null).getUint32(a+4,!0)===s.c&&A.k(r,0,null).getUint32(a+8,!0)===s.b}else r=!1
return r},
$S:8}
A.hP.prototype={
$2(a,b){return A.z(a)+t.I.a(b).c},
$S:49}
A.hQ.prototype={
$2(a,b){return A.z(a)+t.p.a(b).length},
$S:22}
A.hT.prototype={
$0(){var s=this.c
s=s===0?1:Math.min(1,this.a.a/s)
s=this.b.$2(s,"\u91cd\u5efa APK")
return s},
$S:0}
A.hU.prototype={
$4(b0,b1,b2,b3){var s=0,r=A.w(t.H),q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$$4=A.x(function(b4,b5){if(b4===1)return A.t(b5,r)
for(;;)switch(s){case 0:a9=q.c
A.an(a9)
p=b0==null
o=p?null:b0.r
if(o==null)o=new Uint8Array(A.V(B.o.I(b1)))
n=b2==null
m=n?null:b2.length
if(m==null)m=b0.b
l=n?null:b2.length
if(l==null)l=b0.c
k=!n
j=k?A.mk(b2,0):b0.d
i=k?0:b0.e
h=p?null:b0.x
if(h==null)h=2048
g=h&(k?4294967281:4294967287)
if(b3==null)f=new Uint8Array(0)
else f=A.te(A.D(b3.a,30+o.length,null))
e=B.e.aa(b1,"lib/")&&B.e.b5(b1,".so")?16384:4
if(i===0&&B.a.B(q.a.b+30+o.length+f.length,e)!==0){h=f.length
d=B.a.B(e-B.a.B(q.a.b+30+o.length+h+6,e),e)
c=new Uint8Array(h+6+d)
B.d.H(c,0,h,f)
b=A.k(c,0,null)
b.$flags&2&&A.c(b,10)
b.setUint16(h,55605,!0)
b=A.k(c,0,null)
b.$flags&2&&A.c(b,10)
b.setUint16(h+2,2+d,!0)
b=A.k(c,0,null)
b.$flags&2&&A.c(b,10)
b.setUint16(h+4,e,!0)
f=c}h=o.length
if(h>65535||f.length>65535)throw A.b(B.cW)
b=q.a
a=f.length
A.me(b.b+30+h+a+l)
a0=30+h
a1=a0+a
a2=new Uint8Array(a1)
a3=A.k(a2,0,null)
a3.$flags&2&&A.c(a3,11)
a3.setUint32(0,67324752,!0)
a3=A.k(a2,0,null)
a3.$flags&2&&A.c(a3,10)
a3.setUint16(4,20,!0)
a3=A.k(a2,0,null)
a3.$flags&2&&A.c(a3,10)
a3.setUint16(6,g,!0)
a3=A.k(a2,0,null)
a3.$flags&2&&A.c(a3,10)
a3.setUint16(8,i,!0)
if(!p)B.d.F(a2,10,14,b0.f,12)
a3=A.k(a2,0,null)
a3.$flags&2&&A.c(a3,11)
a3.setUint32(14,j,!0)
a3=A.k(a2,0,null)
a3.$flags&2&&A.c(a3,11)
a3.setUint32(18,l,!0)
a3=A.k(a2,0,null)
a3.$flags&2&&A.c(a3,11)
a3.setUint32(22,m,!0)
a3=A.k(a2,0,null)
a3.$flags&2&&A.c(a3,10)
a3.setUint16(26,h,!0)
a3=A.k(a2,0,null)
a3.$flags&2&&A.c(a3,10)
a3.setUint16(28,a,!0)
B.d.H(a2,30,a0,o)
B.d.H(a2,a0,a1,f)
a4=b.b
a0=q.d
s=2
return A.j(a0.av(a4,a2),$async$$4)
case 2:a1=b.b+=a1
s=a0 instanceof A.bg?3:5
break
case 3:a9=n?q.b.a:new A.ej(b2)
s=6
return A.j(a0.c8(a9,l,n?b3.b:0,a1),$async$$4)
case 6:b.b+=l
b.a+=l
q.e.$0()
s=4
break
case 5:n=q.e,a=q.b.a,a5=0
case 7:if(!(a5<l)){s=9
break}a1=a9.$0()
if(a1==null?!1:a1)A.d(B.k)
a6=Math.min(1048576,l-a5)
s=k?10:12
break
case 10:b5=A.D(b2,a5,a5+a6)
s=11
break
case 12:s=13
return A.j(A.aI(a,b3.b+a5,a6),$async$$4)
case 13:case 11:a7=b5
s=14
return A.j(a0.av(b.b,a7),$async$$4)
case 14:b.b+=a6
b.a+=a6
n.$0()
case 8:a5+=1048576
s=7
break
case 9:case 4:if(p)a8=new Uint8Array(46+h)
else a8=new Uint8Array(A.V(b0.f))
a9=A.k(a8,0,null)
a9.$flags&2&&A.c(a9,11)
a9.setUint32(0,33639248,!0)
if(p){a9=A.k(a8,0,null)
a9.$flags&2&&A.c(a9,10)
a9.setUint16(4,20,!0)
a9=A.k(a8,0,null)
a9.$flags&2&&A.c(a9,10)
a9.setUint16(28,h,!0)
B.d.H(a8,46,a8.length,o)}a9=A.k(a8,0,null)
a9.$flags&2&&A.c(a9,10)
a9.setUint16(6,20,!0)
a9=A.k(a8,0,null)
a9.$flags&2&&A.c(a9,10)
a9.setUint16(8,g,!0)
a9=A.k(a8,0,null)
a9.$flags&2&&A.c(a9,10)
a9.setUint16(10,i,!0)
a9=A.k(a8,0,null)
a9.$flags&2&&A.c(a9,11)
a9.setUint32(16,j,!0)
a9=A.k(a8,0,null)
a9.$flags&2&&A.c(a9,11)
a9.setUint32(20,l,!0)
a9=A.k(a8,0,null)
a9.$flags&2&&A.c(a9,11)
a9.setUint32(24,m,!0)
a9=A.k(a8,0,null)
a9.$flags&2&&A.c(a9,11)
a9.setUint32(42,a4,!0)
B.b.l(q.f,a8)
return A.u(null,r)}})
return A.v($async$$4,r)},
$S:51}
A.hR.prototype={
$2(a,b){var s=t.I
return B.a.J(s.a(a).w,s.a(b).w)},
$S:52}
A.hS.prototype={
$2(a,b){return A.z(a)+t.p.a(b).length},
$S:22}
A.ej.prototype={
Z(a){var s=0,r=A.w(t.S),q,p=this
var $async$Z=A.x(function(b,c){if(b===1)return A.t(c,r)
for(;;)switch(s){case 0:q=p.a.length
s=1
break
case 1:return A.u(q,r)}})
return A.v($async$Z,r)},
a9(a,b){var s=0,r=A.w(t.p),q,p=this,o
var $async$a9=A.x(function(c,d){if(c===1)return A.t(d,r)
for(;;)switch(s){case 0:o=p.a
q=A.D(o,a,Math.min(o.length,a+b))
s=1
break
case 1:return A.u(q,r)}})
return A.v($async$a9,r)},
$icJ:1}
A.fT.prototype={
bU(a){if(this.b+a>this.e)throw A.b(A.M("Deflated APK entry exceeds its declared size"))},
K(a){this.bU(1)
this.h1(a)},
b6(a,b){t.L.a(a)
this.bU(b==null?a.length:b)
this.h2(a,b)},
ao(a){return this.b6(a,null)},
bP(a){this.bU(a.gj(0))
this.h3(a)},
bO(a,b){this.bU(b)
this.h0(a,b)}}
A.Y.prototype={
k(a){var s=this.b
s=s==null?"":": "+s
return"ApkExportException("+this.a+s+")"}}
A.aQ.prototype={
a3(a,b){var s,r,q,p,o,n,m
if(b==null)return!1
if(b instanceof A.aQ){s=this.a
r=b.a
q=s.length
p=r.length
if(q!==p)return!1
for(o=0,n=0;n<q;++n){m=s[n]
if(!(n<p))return A.a(r,n)
o|=m^r[n]}return o===0}return!1},
gL(a){return A.ne(this.a)},
k(a){return A.bq(this.a)}}
A.ch.prototype={$ibb:1}
A.f6.prototype={
I(a){var s,r
t.L.a(a)
s=new A.ch()
r=this.b7(s).a
if(r.w)A.d(A.M("Hash.add() called after close()."))
r.r=r.r+a.length
r.bB(a)
r.a1()
r=s.a
r.toString
return r}}
A.f7.prototype={
bB(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this
t.L.a(a)
s=g.e
r=g.d
q=r.length
if(g.c==null)g.c=J.eE(B.d.gP(r))
for(p=g.f,o=B.i===g.b,n=p.$flags|0,m=p.length,l=a.length,k=0;;s=0){j=s+l-k
if(j<q){B.d.F(r,s,j,a,k)
g.e=j
return}B.d.F(r,s,q,a,k)
k+=q-s
i=0
do{h=g.c.getUint32(i*4,o)
n&2&&A.c(p)
if(!(i<m))return A.a(p,i)
p[i]=h;++i}while(i<m)
g.dN(p)}},
a1(){var s,r,q,p,o,n,m,l,k,j,i=this
if(i.w)return
i.w=!0
s=i.r
if(s>1125899906842623)A.d(A.c3("Hashing is unsupported for messages with more than 2^53 bits."))
r=i.d.byteLength
r=((s+1+8+r-1&-r)>>>0)-s
q=new Uint8Array(r)
if(0>=r)return A.a(q,0)
q[0]=128
p=s*8
o=r-8
n=J.eE(B.d.gP(q))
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
n.setUint32(j,m,k)}i.bB(q)
s=i.a
r=i.hl()
if(s.a!=null)A.d(A.M("add may only be called once."))
s.a=new A.aQ(r)},
hl(){var s,r,q,p,o,n,m
if(this.b===$.mx())return J.hu(B.j.gP(this.gc9()))
s=this.gc9()
r=s.byteLength
q=new Uint8Array(r)
p=J.eE(B.d.gP(q))
for(r=s.length,o=p.$flags|0,n=0;n<r;++n){m=s[n]
o&2&&A.c(p,11)
p.setUint32(n*4,m,!1)}return q},
$ibb:1}
A.h3.prototype={
b7(a){var s,r,q
t.E.a(a)
s=new Uint32Array(4)
r=new Uint8Array(64)
q=new Uint32Array(16)
s[0]=1732584193
s[1]=4023233417
s[2]=2562383102
s[3]=271733878
return new A.d0(new A.h4(s,a,B.i,r,q))}}
A.h4.prototype={
dN(a){var s,r,q,p,o,n={}
if(15>=a.length)return A.a(a,15)
s=this.y
n.a=s[3]
n.b=s[2]
n.c=s[1]
n.d=s[0]
n.e=n.f=0
r=new A.k1(n,a)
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
gc9(){return this.y}}
A.k1.prototype={
$1(a){var s,r,q,p,o,n,m=this.a,l=m.a
m.a=m.b
s=m.c
m.b=s
r=m.d
q=m.f
if(!(a<64))return A.a(B.aw,a)
p=B.aw[a]
o=this.b
n=m.e
if(!(n<o.length))return A.a(o,n)
m.c=s+A.uV((r+q>>>0)+(p+o[n]>>>0)>>>0,B.dv[a])>>>0
m.d=l},
$S:53}
A.h5.prototype={
b7(a){var s,r,q,p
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
return new A.d0(new A.h6(s,r,a,B.A,q,p))}}
A.h6.prototype={
dN(a){var s,r,q,p,o,n,m,l=this.y,k=l[0],j=l[1],i=l[2],h=l[3],g=l[4]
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
gc9(){return this.y}}
A.h7.prototype={
b7(a){var s,r,q
t.E.a(a)
s=new Uint32Array(A.V(A.i([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],t.t)))
r=new Uint32Array(64)
q=new Uint8Array(64)
return new A.d0(new A.h8(s,r,a,B.A,q,new Uint32Array(16)))}}
A.h9.prototype={
dN(a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a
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
for(d=l,p=0;p<64;++p,e=f,f=g,g=h,h=b,i=j,j=k,k=d,d=a){c=(e+(((h>>>6|h<<26)^(h>>>11|h<<21)^(h>>>25|h<<7))>>>0)>>>0)+(((h&g^~h&f)>>>0)+(B.dV[p]+s[p]>>>0)>>>0)>>>0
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
A.h8.prototype={
gc9(){return this.y}}
A.bU.prototype={$ibh:1}
A.bh.prototype={}
A.ck.prototype={}
A.cU.prototype={$ibh:1}
A.dW.prototype={}
A.dX.prototype={}
A.cn.prototype={$ihY:1}
A.bk.prototype={
a3(a,b){var s
if(b==null)return!1
if(b instanceof A.bk){if(b.b.a3(0,this.b))s=b.a.J(0,this.a)===0
else s=!1
return s}return!1},
gL(a){return this.a.gL(0)+this.b.gL(0)}}
A.c_.prototype={
a3(a,b){var s
if(b==null)return!1
if(b instanceof A.c_){s=b.a.J(0,this.a)
return s===0&&b.b.a3(0,this.b)}return!1},
gL(a){return this.a.gL(0)+this.b.gL(0)}}
A.fA.prototype={
k(a){return A.i5(this.a,"[","]")},
a3(a,b){var s,r,q,p,o,n
if(b==null)return!1
if(!(b instanceof A.fA))return!1
s=b.a
r=s.length
q=this.a
p=q.length
if(r!==p)return!1
for(o=0;o<p;++o){n=q[o]
if(!(o<r))return A.a(s,o)
if(n!==s[o])return!1}return!0},
gL(a){return A.dV(this.a)}}
A.fw.prototype={
gbd(){var s=this.a.gbd(),r=this.c
r===$&&A.e()
if(r)return s-10
else return s},
gaT(){var s=this.a.gaT(),r=this.c
r===$&&A.e()
if(r)return s
else return s-10},
bL(a,b,c,d,e){var s=this.c
s===$&&A.e()
if(s)return this.hG(a,b,c,d,e)
else return this.hw(a,b,c,d,e)},
hG(a,b,c,d,e){var s,r,q,p,o,n,m,l=this
if(c>l.gbd())throw A.b(A.K("Input data too large",null))
s=l.a
r=s.gbd()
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
if(n>1048576)A.d(A.K("Fortuna PRNG cannot generate more than 1MB of random data per invocation",null))
o=o.b
o===$&&A.e()
B.d.H(q,1,p,o.cm(n))
for(m=1;m<p;++m)while(q[m]===0){o=l.b.b
o===$&&A.e()
q[m]=o.cn()}}if(!(p>=0))return A.a(q,p)
q[p]=0
B.d.H(q,p+1,r,B.d.bi(a,b))
return s.bL(q,0,r,d,e)},
hw(a,b,c,d,e){var s,r,q,p,o,n=null,m=this.a,l=m.gbd(),k=new Uint8Array(l)
k=B.d.aP(k,0,m.bL(a,b,c,k,0))
l=k.length
if(l<this.gaT())throw A.b(A.K("Block truncated",n))
if(0>=l)return A.a(k,0)
s=k[0]
r=this.d
r===$&&A.e()
if(r&&s!==2)throw A.b(A.K("Unsupported block type for private key: "+s,n))
if(!r&&s!==1)throw A.b(A.K("Unsupported block type for public key: "+s,n))
if(l!==m.gaT())throw A.b(A.K("Block size is incorrect: "+l,n))
for(m=s===1,q=1;q<l;++q){p=k[q]
if(p===0)break
if(m&&p!==255)throw A.b(A.K("Incorrect block padding",n))}++q
if(q>l||q<10)throw A.b(A.K("No data found in block, only padding",n))
o=l-q
B.d.H(d,e,e+o,B.d.bi(k,q))
return o}}
A.fz.prototype={
gbd(){var s,r,q=this.b
if(q==null)throw A.b(A.M("Input block size cannot be calculated until init() called"))
s=q.a.gC(0)
q=this.a
q===$&&A.e()
r=s+7
if(q)return B.a.p(r,8)-1
else return B.a.p(r,8)},
gaT(){var s,r,q=this.b
if(q==null)throw A.b(A.M("Output block size cannot be calculated until init() called"))
s=q.a.gC(0)
q=this.a
q===$&&A.e()
r=s+7
if(q)return B.a.p(r,8)
else return B.a.p(r,8)-1},
bL(a,b,c,d,e){var s,r=this,q=a.length,p=b+c
if(q<p)A.d(A.b6(b,"inpOff","Not enough data for RSA cipher (length="+c+", available="+q+")"))
if(r.gbd()+1<c)A.d(A.b6(c,"len","Too large for maximum RSA cipher input block size ("+r.gbd()+")"))
s=A.up(1,B.d.aP(a,b,p))
if(s.J(0,r.b.a)>=0)A.d(A.K("Input block too large for RSA key size",null))
return r.ht(r.ii(s),d,e)},
ht(a,b,c){var s,r,q=this,p=A.us(a),o=q.a
o===$&&A.e()
if(o){o=p.length
if(0>=o)return A.a(p,0)
if(p[0]===0&&o>q.gaT()){s=o-1
B.d.H(b,c,c+s,B.d.bi(p,1))
return s}if(o<q.gaT()){s=q.gaT()
r=c+s
B.d.H(b,r-o,r,p)
return s}}else{o=p.length
if(0>=o)return A.a(p,0)
if(p[0]===0){s=o-1
B.d.H(b,c,c+s,B.d.bi(p,1))
return s}}B.d.aH(b,c,p)
return p.length},
ii(a){var s,r,q,p,o,n,m=this,l=m.b
if(l instanceof A.bk){s=l.c
r=a.cq(0,s)
q=m.c
q===$&&A.e()
p=r.dG(0,q,s)
l=l.d
q=a.cq(0,l)
r=m.d
r===$&&A.e()
o=q.dG(0,r,l)
n=p.ah(0,o)
r=m.e
r===$&&A.e()
return n.U(0,r).B(0,s).U(0,l).v(0,o)}else return a.dG(0,l.b,l.a)}}
A.eF.prototype={
bF(a){return(B.m[a&255]&255|(B.m[a>>>8&255]&255)<<8|(B.m[a>>>16&255]&255)<<16|B.m[a>>>24&255]<<24)>>>0},
bK(a,b){var s,r=this
t.gA.a(b)
r.c=!0
r.b=t.J.a(r.fP(!0,b))
s=t.S
if(r.c)r.d=A.lC(B.m,!0,s)
else r.d=A.lC(B.x,!0,s)},
fP(a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=a1.a
a===$&&A.e()
s=a.length
if(s<16||s>32||(s&7)!==0)throw A.b(A.K("Key length not 128/192/256 bits.",null))
r=s>>>2
q=r+6
b.a=q
p=q+1
o=J.cN(p,t.L)
for(q=t.S,n=0;n<p;++n)o[n]=A.cR(4,0,!1,q)
switch(r){case 4:m=A.a_(a,0,B.i)
q=o.length
if(0>=q)return A.a(o,0)
l=o[0]
B.b.i(l,0,m)
k=A.a_(a,4,B.i)
B.b.i(l,1,k)
j=A.a_(a,8,B.i)
B.b.i(l,2,j)
i=A.a_(a,12,B.i)
B.b.i(l,3,i)
for(n=1;n<=10;++n){m=(m^b.bF((i>>>8|(i&$.af[24])<<24)>>>0)^B.dG[n-1])>>>0
if(!(n<q))return A.a(o,n)
a=o[n]
B.b.i(a,0,m)
k=(k^m)>>>0
B.b.i(a,1,k)
j=(j^k)>>>0
B.b.i(a,2,j)
i=(i^j)>>>0
B.b.i(a,3,i)}break
case 6:m=A.a_(a,0,B.i)
q=o.length
if(0>=q)return A.a(o,0)
l=o[0]
B.b.i(l,0,m)
k=A.a_(a,4,B.i)
B.b.i(l,1,k)
j=A.a_(a,8,B.i)
B.b.i(l,2,j)
i=A.a_(a,12,B.i)
B.b.i(l,3,i)
h=A.a_(a,16,B.i)
g=A.a_(a,20,B.i)
for(n=1,f=1;;){if(!(n<q))return A.a(o,n)
a=o[n]
B.b.i(a,0,h)
B.b.i(a,1,g)
e=f<<1
m=(m^b.bF((g>>>8|(g&$.af[24])<<24)>>>0)^f)>>>0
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
m=(m^b.bF((g>>>8|(g&$.af[24])<<24)>>>0)^e)>>>0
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
case 8:m=A.a_(a,0,B.i)
q=o.length
if(0>=q)return A.a(o,0)
l=o[0]
B.b.i(l,0,m)
k=A.a_(a,4,B.i)
B.b.i(l,1,k)
j=A.a_(a,8,B.i)
B.b.i(l,2,j)
i=A.a_(a,12,B.i)
B.b.i(l,3,i)
h=A.a_(a,16,B.i)
if(1>=q)return A.a(o,1)
l=o[1]
B.b.i(l,0,h)
g=A.a_(a,20,B.i)
B.b.i(l,1,g)
d=A.a_(a,24,B.i)
B.b.i(l,2,d)
c=A.a_(a,28,B.i)
B.b.i(l,3,c)
for(n=2,f=1;;f=e){e=f<<1
m=(m^b.bF((c>>>8|(c&$.af[24])<<24)>>>0)^f)>>>0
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
h=(h^b.bF(i))>>>0
if(!(n<q))return A.a(o,n)
a=o[n]
B.b.i(a,0,h)
g=(g^h)>>>0
B.b.i(a,1,g)
d=(d^g)>>>0
B.b.i(a,2,d)
c=(c^d)>>>0
B.b.i(a,3,c);++n}break
default:throw A.b(A.M("Should never get here"))}return o},
hH(b2,b3,b4,b5,b6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
t.J.a(b6)
s=A.a_(b2,b3,B.i)
r=A.a_(b2,b3+4,B.i)
q=A.a_(b2,b3+8,B.i)
p=A.a_(b2,b3+12,B.i)
o=b6.length
if(0>=o)return A.a(b6,0)
n=b6[0]
m=s^n[0]
l=r^n[1]
k=q^n[2]
j=p^n[3]
for(n=this.a-1,i=1;i<n;){h=B.h[m&255]
g=B.h[l>>>8&255]
f=$.af[8]
e=B.h[k>>>16&255]
d=$.af[16]
c=B.h[j>>>24&255]
b=$.af[24]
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
n=A.a4(B.h[l>>>8&255],24)
h=A.a4(B.h[k>>>16&255],16)
g=A.a4(B.h[j>>>24&255],8)
if(!(i<b6.length))return A.a(b6,i)
a0=o^n^h^g^b6[i][0]
g=B.h[l&255]
h=A.a4(B.h[k>>>8&255],24)
n=A.a4(B.h[j>>>16&255],16)
o=A.a4(B.h[m>>>24&255],8)
if(!(i<b6.length))return A.a(b6,i)
a1=g^h^n^o^b6[i][1]
o=B.h[k&255]
n=A.a4(B.h[j>>>8&255],24)
h=A.a4(B.h[m>>>16&255],16)
g=A.a4(B.h[l>>>24&255],8)
if(!(i<b6.length))return A.a(b6,i)
a2=o^n^h^g^b6[i][2]
g=B.h[j&255]
m=A.a4(B.h[m>>>8&255],24)
l=A.a4(B.h[l>>>16&255],16)
k=A.a4(B.h[k>>>24&255],8)
j=i+1
h=b6.length
if(!(i<h))return A.a(b6,i)
a3=g^m^l^k^b6[i][3]
k=B.m[a0&255]
l=B.m[a1>>>8&255]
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
d=B.m[a2>>>8&255]
c=B.m[a3>>>16&255]
b=a0>>>24&255
if(!(b<n))return A.a(m,b)
b=m[b]
a=h[1]
a4=a2&255
if(!(a4<n))return A.a(m,a4)
a4=m[a4]
a5=B.m[a3>>>8&255]
a6=B.m[a0>>>16&255]
a7=B.m[a1>>>24&255]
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
m=B.m[a2>>>24&255]
h=h[3]
A.cI((k&255^(l&255)<<8^(g&255)<<16^o<<24^f)>>>0,b4,b5,B.i)
A.cI((e&255^(d&255)<<8^(c&255)<<16^b<<24^a)>>>0,b4,b5+4,B.i)
A.cI((a4&255^(a5&255)<<8^(a6&255)<<16^a7<<24^a8)>>>0,b4,b5+8,B.i)
A.cI((a9&255^(b0&255)<<8^(b1&255)<<16^m<<24^h)>>>0,b4,b5+12,B.i)},
hz(b2,b3,b4,b5,b6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
t.J.a(b6)
s=A.a_(b2,b3,B.i)
r=A.a_(b2,b3+4,B.i)
q=A.a_(b2,b3+8,B.i)
p=A.a_(b2,b3+12,B.i)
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
f=$.af[8]
e=B.f[j>>>16&255]
d=$.af[16]
c=B.f[o>>>24&255]
b=$.af[24]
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
m=A.a4(B.f[h>>>8&255],24)
g=A.a4(B.f[j>>>16&255],16)
f=A.a4(B.f[o>>>24&255],8)
if(!(i>=0&&i<b6.length))return A.a(b6,i)
a=n^m^g^f^b6[i][0]
f=B.f[o&255]
g=A.a4(B.f[l>>>8&255],24)
m=A.a4(B.f[h>>>16&255],16)
n=A.a4(B.f[j>>>24&255],8)
if(!(i<b6.length))return A.a(b6,i)
a0=f^g^m^n^b6[i][1]
n=B.f[j&255]
m=A.a4(B.f[o>>>8&255],24)
g=A.a4(B.f[l>>>16&255],16)
f=A.a4(B.f[h>>>24&255],8)
if(!(i<b6.length))return A.a(b6,i)
a1=n^m^g^f^b6[i][2]
f=B.f[h&255]
j=A.a4(B.f[j>>>8&255],24)
o=A.a4(B.f[o>>>16&255],16)
l=A.a4(B.f[l>>>24&255],8)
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
A.cI((l&255^(j&255)<<8^(m&255)<<16^n<<24^e)>>>0,b4,b5,B.i)
A.cI((d&255^(c&255)<<8^(b&255)<<16^k<<24^a2)>>>0,b4,b5+4,B.i)
A.cI((a3&255^(a4&255)<<8^(a5&255)<<16^a6<<24^a7)>>>0,b4,b5+8,B.i)
A.cI((a8&255^(a9&255)<<8^(b0&255)<<16^b1<<24^g)>>>0,b4,b5+12,B.i)}}
A.fD.prototype={
jy(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7
for(s=this.r,r=s.length,q=16;q<64;++q){p=q-2
if(!(p<r))return A.a(s,p)
p=s[p]
o=B.a.m(p,17)
n=$.af[15]
m=B.a.m(p,19)
l=$.af[13]
k=B.a.m(p,10)
j=q-7
if(!(j<r))return A.a(s,j)
j=s[j]
i=q-15
if(!(i<r))return A.a(s,i)
i=s[i]
h=B.a.m(i,7)
g=$.af[25]
f=B.a.m(i,18)
e=$.af[14]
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
n=$.af[26]
m=B.a.m(a2,11)
l=$.af[21]
k=B.a.m(a2,25)
j=$.af[7]
if(!(q<64))return A.a($.aG,q)
i=$.aG[q]
if(!(q<r))return A.a(s,q)
a5=a5+(((o|(a2&n)<<26)^(m|(a2&l)<<21)^(k|(a2&j)<<7))>>>0)+((a2&a3^~a2&a4)>>>0)+i+s[q]>>>0
a1=a1+a5>>>0
i=B.a.m(a6,2)
k=$.af[30]
m=B.a.m(a6,13)
o=$.af[19]
h=B.a.m(a6,22)
g=$.af[10]
f=a6&a
a5=a5+(((i|(a6&k)<<30)^(m|(a6&o)<<19)^(h|(a6&g)<<10))>>>0)+((f^a6&a0^a&a0)>>>0)>>>0;++q
if(!(q<64))return A.a($.aG,q)
h=$.aG[q]
if(!(q<r))return A.a(s,q)
a4=a4+(((a1>>>6|(a1&n)<<26)^(a1>>>11|(a1&l)<<21)^(a1>>>25|(a1&j)<<7))>>>0)+((a1&a2^~a1&a3)>>>0)+h+s[q]>>>0
a0=a0+a4>>>0
h=a5&a6
a4=a4+(((a5>>>2|(a5&k)<<30)^(a5>>>13|(a5&o)<<19)^(a5>>>22|(a5&g)<<10))>>>0)+((h^a5&a^f)>>>0)>>>0;++q
if(!(q<64))return A.a($.aG,q)
f=$.aG[q]
if(!(q<r))return A.a(s,q)
a3=a3+(((a0>>>6|(a0&n)<<26)^(a0>>>11|(a0&l)<<21)^(a0>>>25|(a0&j)<<7))>>>0)+((a0&a1^~a0&a2)>>>0)+f+s[q]>>>0
a=a+a3>>>0
f=a4&a5
a3=a3+(((a4>>>2|(a4&k)<<30)^(a4>>>13|(a4&o)<<19)^(a4>>>22|(a4&g)<<10))>>>0)+((f^a4&a6^h)>>>0)>>>0;++q
if(!(q<64))return A.a($.aG,q)
h=$.aG[q]
if(!(q<r))return A.a(s,q)
a2=a2+(((a>>>6|(a&n)<<26)^(a>>>11|(a&l)<<21)^(a>>>25|(a&j)<<7))>>>0)+((a&a0^~a&a1)>>>0)+h+s[q]>>>0
a6=a6+a2>>>0
h=a3&a4
a2=a2+(((a3>>>2|(a3&k)<<30)^(a3>>>13|(a3&o)<<19)^(a3>>>22|(a3&g)<<10))>>>0)+((h^a3&a5^f)>>>0)>>>0;++q
if(!(q<64))return A.a($.aG,q)
f=$.aG[q]
if(!(q<r))return A.a(s,q)
a1=a1+(((a6>>>6|(a6&n)<<26)^(a6>>>11|(a6&l)<<21)^(a6>>>25|(a6&j)<<7))>>>0)+((a6&a^~a6&a0)>>>0)+f+s[q]>>>0
a5=a5+a1>>>0
f=a2&a3
a1=a1+(((a2>>>2|(a2&k)<<30)^(a2>>>13|(a2&o)<<19)^(a2>>>22|(a2&g)<<10))>>>0)+((f^a2&a4^h)>>>0)>>>0;++q
if(!(q<64))return A.a($.aG,q)
h=$.aG[q]
if(!(q<r))return A.a(s,q)
a0=a0+(((a5>>>6|(a5&n)<<26)^(a5>>>11|(a5&l)<<21)^(a5>>>25|(a5&j)<<7))>>>0)+((a5&a6^~a5&a)>>>0)+h+s[q]>>>0
a4=a4+a0>>>0
h=a1&a2
a0=a0+(((a1>>>2|(a1&k)<<30)^(a1>>>13|(a1&o)<<19)^(a1>>>22|(a1&g)<<10))>>>0)+((h^a1&a3^f)>>>0)>>>0;++q
if(!(q<64))return A.a($.aG,q)
f=$.aG[q]
if(!(q<r))return A.a(s,q)
a=a+(((a4>>>6|(a4&n)<<26)^(a4>>>11|(a4&l)<<21)^(a4>>>25|(a4&j)<<7))>>>0)+((a4&a5^~a4&a6)>>>0)+f+s[q]>>>0
a3=a3+a>>>0
f=a0&a1
a=a+(((a0>>>2|(a0&k)<<30)^(a0>>>13|(a0&o)<<19)^(a0>>>22|(a0&g)<<10))>>>0)+((f^a0&a2^h)>>>0)>>>0;++q
if(!(q<64))return A.a($.aG,q)
h=$.aG[q]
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
A.eT.prototype={
cn(){return A.z(this.e5(new A.i0(this)))},
cm(a){return t.p.a(this.e5(new A.i_(this,a)))},
e5(a){var s,r,q,p=this
if(p.c)return a.$0()
else{p.c=!0
s=a.$0()
r=p.d
r===$&&A.e()
q=p.cm(r)
r=p.a
r===$&&A.e()
r.dT(new A.ck(q))
p.c=!1
return s}},
$ie_:1}
A.i0.prototype={
$0(){var s=this.a.a
s===$&&A.e()
return s.cn()},
$S:4}
A.i_.prototype={
$0(){var s=this.a.a
s===$&&A.e()
return s.cm(this.b)},
$S:54}
A.eY.prototype={
dT(a){var s,r=this,q=r.c
q===$&&A.e()
r.d=q.length
q=r.a
if(a instanceof A.cU){s=r.b
s===$&&A.e()
B.d.aH(s,0,a.a)
q.bK(!0,a.b)}else q.bK(!0,a)},
cn(){var s,r,q,p,o=this,n=o.d
n===$&&A.e()
s=o.c
s===$&&A.e()
if(n===s.length){n=o.a
r=o.b
r===$&&A.e()
if(16>r.byteLength)A.d(A.K("Input buffer too short",null))
if(16>s.byteLength)A.d(A.K("Output buffer too short",null))
q=n.c
p=n.b
if(q){p===$&&A.e()
n.hH(r,0,s,0,p)}else{p===$&&A.e()
n.hz(r,0,s,0,p)}o.d=0
o.hX()}n=o.c
s=o.d
o.d=s+1
if(s>>>0!==s||s>=n.length)return A.a(n,s)
return n[s]&255},
hX(){var s,r,q,p=this.b
p===$&&A.e()
s=p.length
r=s
do{--r
if(!(r>=0))return A.a(p,r)
q=p[r]
p.$flags&2&&A.c(p)
p[r]=q+1}while(p[r]===0)}}
A.f5.prototype={$ie_:1}
A.io.prototype={
bK(a,b){var s,r,q,p,o,n,m,l,k,j=null
this.d=a
t.dx.a(b)
s=b.a
if(a&&!(s instanceof A.bk))throw A.b(A.K("Signing requires private key",j))
if(!a&&!(s instanceof A.c_))throw A.b(A.K("Verification requires public key",j))
this.b.ae()
r=this.a
q=J.i6(0,t.S)
q=new A.eF(q)
p=new A.f5(q)
o=new A.eT(!1)
q=new A.eY(q)
q.b=new Uint8Array(16)
q.c=new Uint8Array(16)
q.d=16
o.a=q
p.b=o
r.b=p
q=$.oQ().ju().dR(32)
o=q.length
if(o!==32)A.d(A.K("Fortuna PRNG can only be used with 256 bits keys",j))
n=new Uint8Array(16)
n[15]=1
p=p.b
p===$&&A.e()
m=t.aw
q=new A.cU(n,new A.ck(q),m)
if(m.b(q)){p.d=o
p=p.a
p===$&&A.e()
p.dT(q)}else A.d(A.K("Only types ParametersWithIV<KeyParameter> or KeyParameter allowed for seeding",j))
q=r.a
t.eq.a(b)
q.a=a
q.b=s
if(s instanceof A.bk){p=s.c
o=$.ak()
l=p.ah(0,o)
m=s.d
k=m.ah(0,o)
o=s.b
q.c=o.cq(0,l)
q.d=o.cq(0,k)
q.e=m.dF(0,p)}r.d=s instanceof A.bk
r.c=a},
jI(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.d
g===$&&A.e()
if(g)throw A.b(A.M("Signer was not initialised for signature verification"))
q=new Uint8Array(32)
g=h.b
g.ae()
g.an(a,0,a.length)
g.ca(q,0)
g=h.a
p=g.gaT()
s=new Uint8Array(p)
try{p=b.a
r=g.bL(p,0,p.length,s,0)
s=J.pv(s,0,r)}catch(o){if(A.ab(o) instanceof A.aP)return!1
else throw o}n=h.ei(q)
g=n.length
if(J.a5(s)===g){for(m=0;m<J.a5(s);++m){p=J.b_(s,m)
if(!(m<g))return A.a(n,m)
if(p!==n[m])return!1}return!0}else if(J.a5(s)===g-2){l=J.a5(s)-32-2
k=g-32-2
if(1>=g)return A.a(n,1)
p=n[1]
n.$flags&2&&A.c(n)
n[1]=p-2
if(3>=g)return A.a(n,3)
n[3]=n[3]-2
for(j=0,m=0;m<32;++m){p=J.b_(s,l+m)
i=k+m
if(!(i>=0))return A.a(n,i)
j|=p^n[i]}for(m=0;m<l;++m){p=J.b_(s,m)
if(!(m<g))return A.a(n,m)
j|=p^n[m]}return j===0}else return!1},
ei(a){var s,r,q,p,o,n,m=this.c
m===$&&A.e()
s=m.length
r=a.length
q=4+s+2+2+r
p=new Uint8Array(q)
p[0]=48
p[1]=q-2
p[2]=48
p[3]=s+2
B.d.aH(p,4,m)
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
B.d.aH(p,n+1,a)
return p},
hU(a){var s,r,q,p,o=a.length,n=B.a.p(o,2),m=new Uint8Array(n)
for(s=0;s<o;s=r){r=s+2
q=A.hp(B.e.a6(a,s,r),null,16)
p=B.a.p(s,2)
if(!(p<n))return A.a(m,p)
m[p]=q}return m}}
A.eV.prototype={$ilt:1}
A.eW.prototype={$imW:1}
A.eX.prototype={$ilv:1}
A.fp.prototype={
ae(){var s,r=this
r.a.fR(0)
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
ct(a){var s,r=this,q=r.b,p=r.c
p===$&&A.e()
s=p+1
r.c=s
q.$flags&2&&A.c(q)
if(!(p<4))return A.a(q,p)
q[p]=a&255
if(s===4){r.eN(q,0)
r.c=0}r.a.dW(1)},
an(a,b,c){var s=this.im(a,b,c)
b+=s
c-=s
s=this.io(a,b,c)
this.ij(a,b+s,c-s)},
ca(a,b){var s,r=this,q=A.nm(r.a),p=q.a
p===$&&A.e()
p=A.mp(p,3)
q.a=p
s=q.b
s===$&&A.e()
q.a=(p|s>>>29)>>>0
q.b=A.mp(s,3)
r.il()
r.ik(q)
r.cP()
r.i5(a,b)
r.ae()
return 32},
eN(a,b){var s=this,r=s.w
r===$&&A.e()
s.w=r+1
B.b.i(s.r,r,A.a_(a,b,s.d))
if(s.w===16)s.cP()},
cP(){this.jy()
this.w=0
B.b.N(this.r,0,16,0)},
ij(a,b,c){var s
for(s=a.length;c>0;){if(!(b<s))return A.a(a,b)
this.ct(a[b]);++b;--c}},
io(a,b,c){var s,r
for(s=this.a,r=0;c>4;){this.eN(a,b)
b+=4
c-=4
s.dW(4)
r+=4}return r},
im(a,b,c){var s,r=a.length,q=0
for(;;){s=this.c
s===$&&A.e()
if(!(s!==0&&c>0))break
if(!(b<r))return A.a(a,b)
this.ct(a[b]);++b;--c;++q}return q},
il(){this.ct(128)
for(;;){var s=this.c
s===$&&A.e()
if(!(s!==0))break
this.ct(0)}},
ik(a){var s,r=this,q=r.w
q===$&&A.e()
if(q>14)r.cP()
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
default:throw A.b(A.M("Invalid endianness: "+q.k(0)))}},
i5(a,b){var s,r,q,p,o,n,m,l
for(s=this.e,r=a.length,q=this.f,p=q.length,o=this.d,n=0;n<s;++n){if(!(n<p))return A.a(q,n)
m=q[n]
l=J.dg(B.d.gP(a),a.byteOffset,r)
l.$flags&2&&A.c(l,11)
l.setUint32(b+n*4,m,B.i===o)}}}
A.fE.prototype={
cm(a){var s,r,q=new Uint8Array(a)
for(s=0;s<a;++s){r=this.cn()
if(!(s<a))return A.a(q,s)
q[s]=r}return q},
$ie_:1}
A.ij.prototype={}
A.ik.prototype={
h5(){var s
try{$.lj()
$.lI=!0}catch(s){if(t.d0.b(A.ab(s)))$.lI=!1
else throw s}},
ju(){if($.lI)return new A.jX($.lj())
else return new A.jY()}}
A.jX.prototype={
dR(a){var s,r,q=J.cN(a,t.S)
for(s=this.a,r=0;r<a;++r)q[r]=s.fz(256)
return new Uint8Array(A.V(q))}}
A.jY.prototype={
dR(a){var s=new Uint8Array(a),r=t.h.a(B.d.gP(s))
A.d7(A.pT(A.p(v.G.require("crypto")),"randomFillSync",r,null,null,null))
return s}}
A.cV.prototype={
a3(a,b){var s,r,q
if(b==null)return!1
s=!1
if(b instanceof A.cV){r=this.a
r===$&&A.e()
q=b.a
q===$&&A.e()
if(r===q){s=this.b
s===$&&A.e()
r=b.b
r===$&&A.e()
r=s===r
s=r}}return s},
aF(a,b){var s
t.b5.a(b)
s=this.a
s===$&&A.e()
s=B.a.bf(s,b.ghV())
if(!s)b.ghV()
return s||this.a3(0,b)},
dU(a,b){var s,r=this
if(a instanceof A.cV){s=a.a
s===$&&A.e()
r.a=s
s=a.b
s===$&&A.e()
r.b=s}else{r.a=0
r.b=A.z(a)}},
fR(a){return this.dU(a,null)},
dW(a){var s,r=this,q=r.b
q===$&&A.e()
s=q+a
q=s>>>0
r.b=q
if(s!==q){q=r.a
q===$&&A.e();++q
r.a=q
r.a=q>>>0}},
k(a){var s=this,r=new A.bm(""),q=s.a
q===$&&A.e()
s.eJ(r,q)
q=s.b
q===$&&A.e()
s.eJ(r,q)
q=r.a
return q.charCodeAt(0)==0?q:q},
eJ(a,b){var s,r=B.a.am(b,16)
for(s=8-r.length;s>0;--s)a.a+="0"
a.a+=r},
gL(a){var s,r=this.a
r===$&&A.e()
s=this.b
s===$&&A.e()
return A.lH(r,s,B.t,B.t)}}
A.lb.prototype={
$1(a){var s,r=A.p(A.p(a).data)
if(A.r(r.operation)==="cancel"){if($.hh&&A.r(r.jobId)===$.kg){$.hi=!0
s=$.ev
if(s!=null&&(s.a.a&30)===0)s.dq(B.k)}return}if(A.r(r.operation)==="commit"){s=$.ev
if($.hh&&A.r(r.jobId)===$.kg&&!$.hi&&s!=null&&(s.a.a&30)===0)s.iU()
return}if($.hh){this.a.postMessage({kind:"error",errorCode:"operationFailed"})
return}$.hh=!0
$.kg=A.r(r.jobId)
$.hi=!1
A.Z(this.a,r)},
$S:55}
A.kO.prototype={
$1(a){return this.a.d=a},
$S:56}
A.kN.prototype={
$0(){return $.hi},
$S:6}
A.kP.prototype={
$2(a,b){var s
A.an(this.b)
s=this.a
s.d=s.c=b
this.c.postMessage({kind:"progress",value:a,phase:b})},
$S:1}
A.kH.prototype={
$2(a,b){return A.z(a)+t.bm.a(b).length},
$S:57}
A.kI.prototype={
$1(a){return this.a.$2(a,"preparingSigning")},
$S:58}
A.kJ.prototype={
$1(a){return this.fM(a)},
fM(a){var s=0,r=A.w(t.H),q=this,p,o,n
var $async$$1=A.x(function(b,c){if(b===1)return A.t(c,r)
for(;;)switch(s){case 0:n=q.a
n.d="checkOutputSpace"
n.a=a
s=2
return A.j(A.dd(q.b),$async$$1)
case 2:p=c
o=p.gaV()
n.b=o==null?n.b:o
A.an(q.c)
return A.u(null,r)}})
return A.v($async$$1,r)},
$S:59}
A.kK.prototype={
$2(a,b){var s=this.b?a*0.9:a
return this.a.$2(s,b)},
$S:1}
A.kM.prototype={
$2(a,b){return this.a.$2(0.9+a*0.1,"finalizing")},
$S:1}
A.kL.prototype={
$0(){var s=0,r=A.w(t.H),q=1,p=[],o=[],n=this,m,l,k
var $async$$0=A.x(function(a,b){if(a===1){p.push(b)
s=q}for(;;)switch(s){case 0:A.an(n.b)
n.a.d="awaitCommitPermission"
m=new A.cs(new A.R($.X,t.cd),t.ez)
$.ev=m
n.c.postMessage({kind:"commitReady"})
q=2
s=5
return A.j(m.a,$async$$0)
case 5:o.push(4)
s=3
break
case 2:o=[1]
case 3:q=1
l=$.ev
k=m
if(l==null?k==null:l===k)$.ev=null
s=o.pop()
break
case 4:return A.u(null,r)
case 1:return A.t(p.at(-1),r)}})
return A.v($async$$0,r)},
$S:60};(function aliases(){var s=J.bW.prototype
s.h_=s.k
s=A.F.prototype
s.dX=s.F
s=A.b9.prototype
s.h1=s.K
s.h2=s.b6
s.h3=s.bP
s.h0=s.bO})();(function installTearOffs(){var s=hunkHelpers._static_2,r=hunkHelpers._instance_1i,q=hunkHelpers._static_0,p=hunkHelpers._static_1,o=hunkHelpers.installStaticTearOff,n=hunkHelpers.installInstanceTearOff,m=hunkHelpers._instance_0i
s(J,"rW","pS",61)
r(J.by.prototype,"gjc","b5",7)
q(A,"t8","q4",4)
p(A,"uh","qA",3)
p(A,"ui","qB",3)
p(A,"uj","qC",3)
q(A,"or","tR",0)
p(A,"um","rB",10)
o(A,"un",1,null,["$3$onError$radix","$1"],["hp",function(a){return A.hp(a,null,null)}],41,0)
n(A.fO.prototype,"giQ",0,5,null,["$5"],["dl"],39,0,0)
m(A.bg.prototype,"gj","Z",2)
m(A.dh.prototype,"gj","Z",2)
m(A.dj.prototype,"gj","Z",2)
m(A.ej.prototype,"gj","Z",2)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.E,null)
q(A.E,[A.lz,J.fe,A.dZ,J.cd,A.ct,A.l,A.dt,A.Q,A.iq,A.bD,A.dM,A.cr,A.dB,A.e0,A.dy,A.aB,A.bp,A.du,A.cx,A.bG,A.bV,A.it,A.ih,A.dz,A.el,A.a8,A.ia,A.bB,A.bC,A.dK,A.dG,A.ec,A.fQ,A.fG,A.hc,A.fU,A.k8,A.ba,A.fY,A.k6,A.k4,A.fR,A.em,A.b0,A.fV,A.cu,A.R,A.fS,A.ha,A.iB,A.h2,A.cy,A.F,A.az,A.P,A.jn,A.jm,A.eZ,A.k_,A.kb,A.hg,A.T,A.jo,A.bx,A.jH,A.fv,A.e1,A.jI,A.h,A.fd,A.aC,A.at,A.hd,A.ir,A.fB,A.bm,A.ig,A.h_,A.f3,A.i3,A.iy,A.iA,A.i1,A.b2,A.jU,A.k3,A.f9,A.ix,A.e2,A.jd,A.e3,A.iE,A.iF,A.iH,A.lO,A.iQ,A.iN,A.iO,A.iV,A.iS,A.iR,A.j_,A.iZ,A.iW,A.j1,A.j9,A.j0,A.j2,A.j3,A.j4,A.j6,A.ja,A.jb,A.jc,A.en,A.je,A.fN,A.jh,A.iI,A.iM,A.bZ,A.bO,A.iw,A.jw,A.fb,A.hB,A.eH,A.bR,A.hC,A.jV,A.ed,A.cw,A.jx,A.di,A.eG,A.hD,A.hF,A.ah,A.ag,A.hM,A.cA,A.jE,A.bg,A.d4,A.hx,A.jr,A.aW,A.aV,A.dk,A.fW,A.eL,A.bS,A.eJ,A.dh,A.dj,A.e8,A.dl,A.eN,A.ay,A.d2,A.eM,A.ej,A.Y,A.aQ,A.ch,A.f7,A.bU,A.bh,A.cU,A.cn,A.fA,A.eV,A.eW,A.eX,A.eT,A.fE,A.f5,A.io,A.ij,A.jX,A.jY,A.cV])
q(J.fe,[J.fg,J.dF,J.dH,J.cO,J.cP,J.cj,J.by])
q(J.dH,[J.bW,J.G,A.bX,A.dO])
q(J.bW,[J.fx,J.c2,J.bz])
r(J.ff,A.dZ)
r(J.i7,J.G)
q(J.cj,[J.dE,J.fh])
q(A.l,[A.c6,A.o,A.bE,A.am,A.dA,A.bH,A.ea,A.fP,A.hb,A.d5])
q(A.c6,[A.ce,A.et])
r(A.e9,A.ce)
r(A.e7,A.et)
r(A.bw,A.e7)
q(A.Q,[A.cQ,A.bK,A.fi,A.fJ,A.fC,A.fX,A.dI,A.eR,A.aP,A.bn,A.fI,A.bl,A.f1])
q(A.o,[A.ac,A.dx,A.aS,A.dL,A.a7])
q(A.ac,[A.cp,A.aD,A.c0,A.h1])
r(A.dw,A.bE)
r(A.cM,A.bH)
q(A.bp,[A.cB,A.d3])
q(A.cB,[A.a3,A.bN])
r(A.ei,A.d3)
r(A.cf,A.du)
q(A.bG,[A.dv,A.ek])
r(A.cg,A.dv)
q(A.bV,[A.f_,A.f0,A.fH,A.l5,A.l7,A.jj,A.ji,A.kk,A.jS,A.ib,A.jq,A.le,A.lf,A.iz,A.iL,A.kQ,A.kR,A.kB,A.kq,A.ku,A.kh,A.l3,A.l4,A.km,A.jz,A.jC,A.hA,A.hy,A.hz,A.hI,A.hJ,A.hK,A.hH,A.hL,A.hG,A.jF,A.jG,A.l8,A.l9,A.ld,A.kE,A.jt,A.hN,A.lh,A.kn,A.hO,A.hU,A.k1,A.lb,A.kO,A.kI,A.kJ])
q(A.f_,[A.il,A.jk,A.jl,A.k5,A.i2,A.jJ,A.jO,A.jN,A.jL,A.jK,A.jR,A.jQ,A.jP,A.iD,A.iC,A.kG,A.ka,A.k9,A.ke,A.iK,A.jy,A.jB,A.hT,A.i0,A.i_,A.kN,A.kL])
r(A.dT,A.bK)
q(A.fH,[A.fF,A.cL])
q(A.a8,[A.bA,A.h0])
q(A.f0,[A.i8,A.l6,A.kl,A.kS,A.jT,A.ic,A.k0,A.jp,A.kY,A.kV,A.kW,A.kX,A.kC,A.jA,A.jD,A.hE,A.kF,A.js,A.ju,A.hP,A.hQ,A.hR,A.hS,A.kP,A.kH,A.kK,A.kM])
r(A.cT,A.bX)
q(A.dO,[A.dN,A.ao])
q(A.ao,[A.ee,A.eg])
r(A.ef,A.ee)
r(A.bY,A.ef)
r(A.eh,A.eg)
r(A.aT,A.eh)
q(A.bY,[A.fq,A.fr])
q(A.aT,[A.fs,A.ft,A.fu,A.dP,A.dR,A.dS,A.aU])
r(A.eo,A.fX)
r(A.cs,A.fV)
r(A.bd,A.ek)
r(A.eb,A.bd)
q(A.az,[A.f2,A.cK,A.fj])
q(A.f2,[A.eP,A.fn,A.fK])
q(A.P,[A.hf,A.he,A.dq,A.eU,A.fm,A.fl,A.fM,A.fL,A.f6])
r(A.eQ,A.hf)
q(A.he,[A.dp,A.fo])
r(A.d0,A.eZ)
r(A.fk,A.dI)
r(A.jZ,A.k_)
q(A.aP,[A.bF,A.f8])
r(A.kd,A.iy)
r(A.kf,A.iA)
q(A.jH,[A.d1,A.ds])
r(A.fO,A.jd)
r(A.bT,A.h)
q(A.bT,[A.iG,A.iP,A.iU,A.iT,A.iY,A.iX,A.j5,A.jg,A.jf,A.dn,A.eO])
q(A.bZ,[A.dJ,A.b9])
r(A.fa,A.fb)
r(A.fT,A.b9)
q(A.f6,[A.h3,A.h5,A.h7])
q(A.f7,[A.h4,A.h6,A.h9])
r(A.h8,A.h9)
r(A.ck,A.bh)
q(A.bU,[A.dW,A.dX])
q(A.cn,[A.bk,A.c_])
q(A.eV,[A.fw,A.fz])
r(A.eF,A.eW)
r(A.fp,A.eX)
r(A.fD,A.fp)
r(A.eY,A.fE)
r(A.ik,A.ij)
s(A.et,A.F)
s(A.ee,A.F)
s(A.ef,A.aB)
s(A.eg,A.F)
s(A.eh,A.aB)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{f:"int",A:"double",aO:"num",m:"String",y:"bool",at:"Null",n:"List",E:"Object",b8:"Map",a0:"JSObject"},mangledNames:{},types:["~()","~(A,m)","a6<f>()","~(~())","f()","~(@)","y()","y(m)","y(f)","y(aV)","@(@)","at(@)","at()","~(E?,E?)","@()","f(f)","y(bZ)","m(m)","f(+(f,f),+(f,f))","m()","m(f)","f(aV,aV)","f(f,au)","y(ay)","bR([m?])","y(y)","y(cw)","@(m)","~(f,@)","at(E,c1)","m?(m)","f?(m)","y?(m)","a6<~>(f,au)","y(ah)","y(ag)","l<+(ah,ag)>(ah)","+(ah,ag)(ag)","y(+(ah,ag))","~(f,f,fc,f,f)","y(+(f,f,f,f))","f(m{onError:f(m)?,radix:f?})","@(@,m)","m(aV)","at(~())","f(aW,aW)","y(aW)","dr(m)","~(au)","f(f,ay)","a6<bR>(m)","a6<~>(ay?,m,au?,d2?)","f(ay,ay)","~(f)","au()","at(a0)","~(m)","f(f,aU)","~(A)","a6<~>(f)","a6<~>()","f(@,@)","f(f,f)","at(@,c1)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.a3&&a.b(c.a)&&b.b(c.b),"2;mode,size":(a,b)=>c=>c instanceof A.bN&&a.b(c.a)&&b.b(c.b),"4;":a=>b=>b instanceof A.ei&&A.uP(a,b.a)}}
A.ra(v.typeUniverse,JSON.parse('{"bz":"bW","fx":"bW","c2":"bW","ve":"bX","G":{"n":["1"],"o":["1"],"a0":[],"l":["1"],"as":["1"]},"fg":{"y":[],"N":[]},"dF":{"N":[]},"dH":{"a0":[]},"bW":{"a0":[]},"ff":{"dZ":[]},"i7":{"G":["1"],"n":["1"],"o":["1"],"a0":[],"l":["1"],"as":["1"]},"cd":{"L":["1"]},"cj":{"A":[],"aO":[],"aJ":["aO"]},"dE":{"A":[],"f":[],"aO":[],"aJ":["aO"],"N":[]},"fh":{"A":[],"aO":[],"aJ":["aO"],"N":[]},"by":{"m":[],"aJ":["m"],"ii":[],"as":["@"],"N":[]},"c6":{"l":["2"]},"dt":{"L":["2"]},"ce":{"c6":["1","2"],"l":["2"],"l.E":"2"},"e9":{"ce":["1","2"],"c6":["1","2"],"o":["2"],"l":["2"],"l.E":"2"},"e7":{"F":["2"],"n":["2"],"c6":["1","2"],"o":["2"],"l":["2"]},"bw":{"e7":["1","2"],"F":["2"],"n":["2"],"c6":["1","2"],"o":["2"],"l":["2"],"F.E":"2","l.E":"2"},"cQ":{"Q":[]},"o":{"l":["1"]},"ac":{"o":["1"],"l":["1"]},"cp":{"ac":["1"],"o":["1"],"l":["1"],"l.E":"1","ac.E":"1"},"bD":{"L":["1"]},"bE":{"l":["2"],"l.E":"2"},"dw":{"bE":["1","2"],"o":["2"],"l":["2"],"l.E":"2"},"dM":{"L":["2"]},"aD":{"ac":["2"],"o":["2"],"l":["2"],"l.E":"2","ac.E":"2"},"am":{"l":["1"],"l.E":"1"},"cr":{"L":["1"]},"dA":{"l":["2"],"l.E":"2"},"dB":{"L":["2"]},"bH":{"l":["1"],"l.E":"1"},"cM":{"bH":["1"],"o":["1"],"l":["1"],"l.E":"1"},"e0":{"L":["1"]},"dx":{"o":["1"],"l":["1"],"l.E":"1"},"dy":{"L":["1"]},"c0":{"ac":["1"],"o":["1"],"l":["1"],"l.E":"1","ac.E":"1"},"a3":{"cB":[],"bp":[]},"bN":{"cB":[],"bp":[]},"ei":{"d3":[],"bp":[]},"du":{"b8":["1","2"]},"cf":{"du":["1","2"],"b8":["1","2"]},"ea":{"l":["1"],"l.E":"1"},"cx":{"L":["1"]},"dv":{"bG":["1"],"co":["1"],"o":["1"],"l":["1"]},"cg":{"dv":["1"],"bG":["1"],"co":["1"],"o":["1"],"l":["1"]},"dT":{"bK":[],"Q":[]},"fi":{"Q":[]},"fJ":{"Q":[]},"el":{"c1":[]},"bV":{"ci":[]},"f_":{"ci":[]},"f0":{"ci":[]},"fH":{"ci":[]},"fF":{"ci":[]},"cL":{"ci":[]},"fC":{"Q":[]},"bA":{"a8":["1","2"],"nc":["1","2"],"b8":["1","2"],"a8.K":"1","a8.V":"2"},"aS":{"o":["1"],"l":["1"],"l.E":"1"},"bB":{"L":["1"]},"dL":{"o":["1"],"l":["1"],"l.E":"1"},"bC":{"L":["1"]},"a7":{"o":["aC<1,2>"],"l":["aC<1,2>"],"l.E":"aC<1,2>"},"dK":{"L":["aC<1,2>"]},"cB":{"bp":[]},"d3":{"bp":[]},"dG":{"qb":[],"ii":[]},"ec":{"dY":[],"cS":[]},"fP":{"l":["dY"],"l.E":"dY"},"fQ":{"L":["dY"]},"fG":{"cS":[]},"hb":{"l":["cS"],"l.E":"cS"},"hc":{"L":["cS"]},"cT":{"bX":[],"a0":[],"N":[]},"aU":{"aT":[],"au":[],"F":["f"],"ao":["f"],"n":["f"],"aR":["f"],"o":["f"],"a0":[],"a2":[],"as":["f"],"l":["f"],"aB":["f"],"N":[],"F.E":"f"},"bX":{"a0":[],"N":[]},"dO":{"a0":[],"a2":[]},"dN":{"lu":[],"a0":[],"a2":[],"N":[]},"ao":{"aR":["1"],"a0":[],"a2":[],"as":["1"]},"bY":{"F":["A"],"ao":["A"],"n":["A"],"aR":["A"],"o":["A"],"a0":[],"a2":[],"as":["A"],"l":["A"],"aB":["A"]},"aT":{"F":["f"],"ao":["f"],"n":["f"],"aR":["f"],"o":["f"],"a0":[],"a2":[],"as":["f"],"l":["f"],"aB":["f"]},"fq":{"bY":[],"F":["A"],"ao":["A"],"n":["A"],"aR":["A"],"o":["A"],"a0":[],"a2":[],"as":["A"],"l":["A"],"aB":["A"],"N":[],"F.E":"A"},"fr":{"bY":[],"F":["A"],"ao":["A"],"n":["A"],"aR":["A"],"o":["A"],"a0":[],"a2":[],"as":["A"],"l":["A"],"aB":["A"],"N":[],"F.E":"A"},"fs":{"aT":[],"fc":[],"F":["f"],"ao":["f"],"n":["f"],"aR":["f"],"o":["f"],"a0":[],"a2":[],"as":["f"],"l":["f"],"aB":["f"],"N":[],"F.E":"f"},"ft":{"aT":[],"ly":[],"F":["f"],"ao":["f"],"n":["f"],"aR":["f"],"o":["f"],"a0":[],"a2":[],"as":["f"],"l":["f"],"aB":["f"],"N":[],"F.E":"f"},"fu":{"aT":[],"F":["f"],"ao":["f"],"n":["f"],"aR":["f"],"o":["f"],"a0":[],"a2":[],"as":["f"],"l":["f"],"aB":["f"],"N":[],"F.E":"f"},"dP":{"aT":[],"lM":[],"F":["f"],"ao":["f"],"n":["f"],"aR":["f"],"o":["f"],"a0":[],"a2":[],"as":["f"],"l":["f"],"aB":["f"],"N":[],"F.E":"f"},"dR":{"aT":[],"iv":[],"F":["f"],"ao":["f"],"n":["f"],"aR":["f"],"o":["f"],"a0":[],"a2":[],"as":["f"],"l":["f"],"aB":["f"],"N":[],"F.E":"f"},"dS":{"aT":[],"F":["f"],"ao":["f"],"n":["f"],"aR":["f"],"o":["f"],"a0":[],"a2":[],"as":["f"],"l":["f"],"aB":["f"],"N":[],"F.E":"f"},"fX":{"Q":[]},"eo":{"bK":[],"Q":[]},"em":{"L":["1"]},"d5":{"l":["1"],"l.E":"1"},"b0":{"Q":[]},"cs":{"fV":["1"]},"R":{"a6":["1"]},"bd":{"bG":["1"],"lB":["1"],"co":["1"],"o":["1"],"l":["1"]},"eb":{"bd":["1"],"bG":["1"],"lB":["1"],"co":["1"],"o":["1"],"l":["1"]},"cy":{"L":["1"]},"a8":{"b8":["1","2"]},"bG":{"co":["1"],"o":["1"],"l":["1"]},"ek":{"bG":["1"],"co":["1"],"o":["1"],"l":["1"]},"h0":{"a8":["m","@"],"b8":["m","@"],"a8.K":"m","a8.V":"@"},"h1":{"ac":["m"],"o":["m"],"l":["m"],"l.E":"m","ac.E":"m"},"eP":{"az":["m","n<f>"],"az.S":"m"},"hf":{"P":["m","n<f>"]},"eQ":{"P":["m","n<f>"],"P.T":"n<f>"},"he":{"P":["n<f>","m"]},"dp":{"P":["n<f>","m"],"P.T":"m"},"cK":{"az":["n<f>","m"],"az.S":"n<f>"},"dq":{"P":["n<f>","m"],"P.T":"m"},"eU":{"P":["m","n<f>"],"P.T":"n<f>"},"eZ":{"bb":["n<f>"]},"d0":{"bb":["n<f>"]},"f2":{"az":["m","n<f>"]},"dI":{"Q":[]},"fk":{"Q":[]},"fj":{"az":["E?","m"],"az.S":"E?"},"fm":{"P":["E?","m"],"P.T":"m"},"fl":{"P":["m","E?"],"P.T":"E?"},"fn":{"az":["m","n<f>"],"az.S":"m"},"fo":{"P":["n<f>","m"],"P.T":"m"},"fK":{"az":["m","n<f>"],"az.S":"m"},"fM":{"P":["m","n<f>"],"P.T":"n<f>"},"fL":{"P":["n<f>","m"],"P.T":"m"},"dr":{"aJ":["dr"]},"A":{"aO":[],"aJ":["aO"]},"bx":{"aJ":["bx"]},"f":{"aO":[],"aJ":["aO"]},"n":{"o":["1"],"l":["1"]},"aO":{"aJ":["aO"]},"dY":{"cS":[]},"m":{"aJ":["m"],"ii":[]},"T":{"dr":[],"aJ":["dr"]},"eR":{"Q":[]},"bK":{"Q":[]},"aP":{"Q":[]},"bF":{"Q":[]},"f8":{"bF":[],"Q":[]},"bn":{"Q":[]},"fI":{"bn":[],"Q":[]},"bl":{"Q":[]},"f1":{"Q":[]},"fv":{"Q":[]},"e1":{"Q":[]},"fd":{"bn":[],"Q":[]},"hd":{"c1":[]},"fB":{"L":["f"]},"bm":{"qe":[]},"h_":{"q9":[]},"lu":{"a2":[]},"pP":{"n":["f"],"o":["f"],"a2":[],"l":["f"]},"au":{"n":["f"],"o":["f"],"a2":[],"l":["f"]},"qh":{"n":["f"],"o":["f"],"a2":[],"l":["f"]},"fc":{"n":["f"],"o":["f"],"a2":[],"l":["f"]},"lM":{"n":["f"],"o":["f"],"a2":[],"l":["f"]},"ly":{"n":["f"],"o":["f"],"a2":[],"l":["f"]},"iv":{"n":["f"],"o":["f"],"a2":[],"l":["f"]},"pN":{"n":["A"],"o":["A"],"a2":[],"l":["A"]},"pO":{"n":["A"],"o":["A"],"a2":[],"l":["A"]},"dJ":{"bZ":[]},"fa":{"fb":[]},"b9":{"bZ":[]},"bg":{"lq":[],"cJ":[]},"dh":{"cJ":[]},"dj":{"lq":[],"cJ":[]},"ej":{"cJ":[]},"fT":{"b9":[],"bZ":[]},"ch":{"bb":["aQ"]},"f6":{"P":["n<f>","aQ"]},"f7":{"bb":["n<f>"]},"h3":{"P":["n<f>","aQ"],"P.T":"aQ"},"h4":{"bb":["n<f>"]},"h5":{"P":["n<f>","aQ"],"P.T":"aQ"},"h6":{"bb":["n<f>"]},"h7":{"P":["n<f>","aQ"],"P.T":"aQ"},"h9":{"bb":["n<f>"]},"h8":{"bb":["n<f>"]},"ck":{"bh":[]},"bU":{"bh":[]},"cU":{"bh":[]},"dW":{"bU":["1"],"bh":[]},"dX":{"bU":["1"],"bh":[]},"cn":{"hY":[]},"bk":{"cn":[],"hY":[]},"c_":{"cn":[],"hY":[]},"fw":{"lt":[]},"fz":{"lt":[]},"eF":{"mW":[]},"fD":{"lv":[]},"eT":{"e_":[]},"eY":{"e_":[]},"f5":{"e_":[]},"eV":{"lt":[]},"eW":{"mW":[]},"eX":{"lv":[]},"fp":{"lv":[]},"fE":{"e_":[]}}'))
A.r9(v.typeUniverse,JSON.parse('{"et":2,"ao":1,"ek":1}'))
var u={n:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type",u:"Lcom/popcap/pvz2cthddev/SexyAppFrameworkActivity;",l:"Lcom/popcap/pvz2cthddev/SexyAppFrameworkActivity;->GetUserDataFolder()Ljava/lang/String;",i:"Lcom/popcap/pvz2cthddev/SexyAppFrameworkActivity;->HideBottomUIMenu()V",k:"Lcom/popcap/pvz2cthddev/SexyAppFrameworkActivity;->NeedLoadCacheLib()Z",x:"Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;",A:"Ljava/lang/StringBuilder;->toString()Ljava/lang/String;"}
var t=(function rtii(){var s=A.cF
return{W:s("bR"),cH:s("eH"),A:s("dk"),fk:s("eL"),gf:s("dl"),as:s("eM"),I:s("ay"),eh:s("eN"),dx:s("bU<hY>"),eq:s("bU<cn>"),n:s("b0"),bB:s("cK"),B:s("ds"),e8:s("aJ<@>"),U:s("cg<m>"),D:s("bx"),O:s("o<@>"),C:s("Q"),Z:s("ci"),eT:s("a6<~>(f,au)"),bM:s("l<A>"),hf:s("l<@>"),hb:s("l<f>"),Y:s("G<ay>"),Q:s("G<n<E>>"),q:s("G<n<f>>"),f:s("G<E>"),u:s("G<+(f,f)>"),ba:s("G<+(f,f,f,f)>"),s:s("G<m>"),a:s("G<au>"),cO:s("G<fW>"),cs:s("G<aV>"),gI:s("G<aW>"),b8:s("G<cw>"),gS:s("G<ag>"),bS:s("G<ah>"),gu:s("G<ed>"),aK:s("G<d4>"),gn:s("G<@>"),t:s("G<f>"),aP:s("as<@>"),T:s("dF"),m:s("a0"),cj:s("bz"),aU:s("aR<@>"),gA:s("ck"),J:s("n<n<f>>"),fS:s("n<aU>"),dy:s("n<m>"),j:s("n<@>"),L:s("n<f>"),gs:s("b8<m,E>"),aH:s("b8<m,au>"),d1:s("b8<m,@>"),eO:s("b8<@,@>"),dv:s("aD<m,m>"),bt:s("aD<m,f>"),h:s("cT"),d4:s("bY"),eB:s("aT"),dn:s("ao<@>"),bm:s("aU"),P:s("at"),K:s("E"),bl:s("b9"),aw:s("cU<ck>"),eZ:s("dW<bk>"),bL:s("dX<c_>"),G:s("bF"),gT:s("vh"),bQ:s("+()"),bz:s("+(ah,ag)"),R:s("+(f,f)"),fC:s("+(f,f,f,f)"),cz:s("dY"),b5:s("cV"),bJ:s("c0<m>"),c5:s("c0<f>"),eb:s("co<bg>"),cJ:s("co<f>"),E:s("bb<aQ>"),l:s("c1"),N:s("m"),dG:s("m(m)"),h9:s("cp<f>"),dm:s("N"),c:s("bK"),p:s("au"),ak:s("c2"),d0:s("bn"),gY:s("am<aW>"),ez:s("cs<~>"),e:s("T"),gg:s("e8"),v:s("aV"),_:s("R<@>"),cd:s("R<~>"),x:s("aW"),e1:s("cw"),di:s("eb<bg>"),fF:s("d2"),fv:s("ag"),aW:s("ah"),c2:s("ed"),y:s("y"),al:s("y(E)"),fp:s("y(aW)"),i:s("A"),z:s("@"),fO:s("@()"),w:s("@(E)"),V:s("@(E,c1)"),S:s("f"),e4:s("f(m)"),eH:s("a6<at>?"),fL:s("a6<~>()?"),r:s("G<E?>?"),an:s("a0?"),hc:s("n<au>?"),bE:s("n<@>?"),dE:s("aU?"),X:s("E?"),dk:s("m?"),F:s("cu<@,@>?"),g:s("h2?"),b:s("y?"),d:s("y()?"),cD:s("A?"),h6:s("f?"),ck:s("f(m)?"),cg:s("aO?"),k:s("~(A,m)?"),o:s("aO"),H:s("~"),M:s("~()"),cA:s("~(m,@)"),cl:s("~(f,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.d4=J.fe.prototype
B.b=J.G.prototype
B.a=J.dE.prototype
B.w=J.cj.prototype
B.e=J.by.prototype
B.d5=J.bz.prototype
B.d6=J.dH.prototype
B.Y=A.dN.prototype
B.D=A.dP.prototype
B.j=A.dR.prototype
B.d=A.aU.prototype
B.aA=J.fx.prototype
B.Z=J.c2.prototype
B.aD=new A.Y("invalidApk","Patched DEX failed library-loader verification",null)
B.aE=new A.Y("unsupportedApk","Original game certificate not found in APK signing material",null)
B.aF=new A.Y("unsupportedApk","Missing APK library loader",null)
B.aG=new A.Y("unsupportedApk","Missing game native library",null)
B.aH=new A.Y("unsupportedApk","Mixed native versions",null)
B.aI=new A.Y("unsupportedApk","Invalid Application inheritance chain",null)
B.aJ=new A.Y("unsupportedApk","Missing AndroidManifest.xml or assets/dynamic.rsb.smf",null)
B.aK=new A.Y("unsupportedApk","Missing lib/armeabi-v7a/libSrc.so and lib/arm64-v8a/libSrc.so",null)
B.aL=new A.Y("unsupportedApk","Application wrapper has external type dependencies",null)
B.y=new A.Y("invalidApk",null,null)
B.aM=new A.Y("invalidOutputName",null,null)
B.J=new A.Y("invalidSigningBackup",null,null)
B.aN=new A.Y("missingLevelSlot",null,null)
B.a_=new A.Y("operationFailed",null,null)
B.aO=new A.Y("outputExists",null,null)
B.a0=new A.Y("signing",null,null)
B.Q=new A.Y("unsupportedApk",null,null)
B.z=new A.Y("unsupportedBrowser",null,null)
B.aP=new A.Y("invalidApk","Committed output size mismatch",null)
B.a1=new A.di(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.aQ=new A.di(null,null,null,null,null,null,0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.E=new A.bS("browser-opfs","nameOutput",null)
B.a2=new A.dl(null,null)
B.aR=new A.dp(!1,127)
B.aS=new A.dp(!0,127)
B.F=new A.eQ(127)
B.aV=new A.dq(!1)
B.aT=new A.cK(B.aV)
B.aW=new A.dq(!0)
B.aU=new A.cK(B.aW)
B.n=new A.ds(0,"littleEndian")
B.G=new A.ds(1,"bigEndian")
B.k=new A.eG()
B.a3=new A.eP()
B.a4=new A.eU()
B.a5=new A.dy(A.cF("dy<0&>"))
B.A=new A.f3()
B.i=new A.f3()
B.H=new A.fd()
B.a6=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.aX=function() {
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
B.b1=function(getTagFallback) {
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
B.aY=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.b0=function(hooks) {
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
B.b_=function(hooks) {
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
B.aZ=function(hooks) {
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
B.a7=function(hooks) { return hooks; }

B.q=new A.fj()
B.b2=new A.fn()
B.b3=new A.fv()
B.t=new A.iq()
B.R=new A.fK()
B.o=new A.fM()
B.u=new A.iB()
B.b4=new A.h3()
B.a8=new A.h5()
B.r=new A.h7()
B.K=new A.hd()
B.b5=new A.kd()
B.b6=new A.kf()
B.b7=new A.bx(0)
B.b8=new A.bx(25e3)
B.b9=new A.h("Truncated APK",null,null)
B.a9=new A.h("Invalid prototype index",null,null)
B.ba=new A.h("Invalid string index",null,null)
B.bb=new A.h("\u6682\u4e0d\u652f\u6301\u542b\u56fe\u50cf\u6570\u636e\u7684 Packages RSG",null,null)
B.bc=new A.h("Truncated ZIP extra field",null,null)
B.bd=new A.h("\u65e0\u6548\u7684 RSB RSG \u8868",null,null)
B.be=new A.h("AXML UTF-8 string too long",null,null)
B.bf=new A.h("RSB RSG \u6570\u636e\u91cd\u53e0",null,null)
B.aa=new A.h("Invalid method index",null,null)
B.bg=new A.h("ZIP64 APK archives are unsupported",null,null)
B.bh=new A.h("APK signing block sizes differ",null,null)
B.bi=new A.h("DEX map/id-table mismatch",null,null)
B.bj=new A.h("Truncated APK slice",null,null)
B.bk=new A.h("Unsupported Application class",null,null)
B.bl=new A.h("Invalid AXML chunk",null,null)
B.bm=new A.h("Missing ZIP end record",null,null)
B.bn=new A.h("DEX class field index",null,null)
B.bo=new A.h("Invalid Huffman code length",null,null)
B.bp=new A.h("Packages \u89e3\u538b\u957f\u5ea6\u4e0e RSG \u5934\u4e0d\u4e00\u81f4",null,null)
B.bq=new A.h("Invalid AXML attributes",null,null)
B.br=new A.h("Invalid Web Crypto RSA parameter",null,null)
B.bs=new A.h("Duplicate DEX class",null,null)
B.bt=new A.h("Multiple AXML string pools",null,null)
B.bu=new A.h("RSB \u540d\u79f0\u7f3a\u5c11\u7ed3\u675f\u6807\u8bb0",null,null)
B.bv=new A.h("Incomplete AXML",null,null)
B.bw=new A.h("DEX ULEB128 overflow",null,null)
B.bx=new A.h("DEX id table bounds",null,null)
B.by=new A.h("RSG \u672a\u6309 4096 \u5b57\u8282\u5bf9\u9f50",null,null)
B.bz=new A.h("APK RSA private key does not match public key",null,null)
B.bA=new A.h("dynamic \u5fc5\u987b\u5305\u542b\u552f\u4e00\u7684 Packages RSG",null,null)
B.bB=new A.h("Unexpected data in ZIP directory",null,null)
B.S=new A.h("Invalid AXML string index",null,null)
B.bC=new A.h("APK central directory exceeds the supported 64 MiB limit",null,null)
B.bD=new A.h("DEX method owner/prototype mismatch",null,null)
B.bE=new A.h("Invalid DEX map",null,null)
B.ab=new A.h("DEX catch address",null,null)
B.bF=new A.h("Invalid field index",null,null)
B.ac=new A.h("DEX method handle alignment",null,null)
B.bG=new A.h("Stored ZIP sizes differ",null,null)
B.ad=new A.h("DEX string length",null,null)
B.bH=new A.h("DEX size, header or byte order",null,null)
B.bI=new A.h("Too many APK entries; ZIP64 is unsupported",null,null)
B.T=new A.h("DEX parameter list bounds",null,null)
B.bJ=new A.h("DEX SLEB128 overflow",null,null)
B.bK=new A.h("DEX SHA1 mismatch",null,null)
B.bL=new A.h("\u65e0\u6548\u7684 RSB AutoPool \u8868",null,null)
B.bM=new A.h("\u65e0\u6548\u7684 Packages \u8def\u5f84\u7d22\u5f15\u8fb9\u754c",null,null)
B.bN=new A.h("Packages \u6587\u4ef6\u7d22\u5f15\u957f\u5ea6\u4e0d\u4e00\u81f4",null,null)
B.ae=new A.h("Invalid DEX method handle",null,null)
B.bO=new A.h("Invalid output-name counters",null,null)
B.bP=new A.h("Invalid certificate DER length",null,null)
B.bQ=new A.h("DEX data section bounds",null,null)
B.bR=new A.h("\u65e0\u6548\u7684 Zstandard \u5e27\u63cf\u8ff0\u7b26",null,null)
B.bS=new A.h("Invalid or oversized ZIP central directory",null,null)
B.bU=new A.h("Packages \u6587\u4ef6\u7d22\u5f15\u622a\u65ad",null,null)
B.bT=new A.h("Packages \u8def\u5f84\u7d22\u5f15\u622a\u65ad",null,null)
B.bV=new A.h("Nonempty zero-size table",null,null)
B.bW=new A.h("Invalid APK range",null,null)
B.bX=new A.h("Application string is shared",null,null)
B.bY=new A.h("Truncated AXML",null,null)
B.bZ=new A.h("DEX class method count",null,null)
B.U=new A.h("Invalid modified UTF8",null,null)
B.c_=new A.h("Invalid APK write range",null,null)
B.af=new A.h("DEX class interface list bounds",null,null)
B.c0=new A.h("Missing classic DEX header",null,null)
B.c1=new A.h("RSB RSG \u8868\u4e0e\u6570\u636e\u91cd\u53e0",null,null)
B.c2=new A.h("DEX link section bounds",null,null)
B.c3=new A.h("Overlapping ZIP local entries",null,null)
B.c4=new A.h("Signed APK would require ZIP64",null,null)
B.c5=new A.h("Unterminated DEX SLEB128",null,null)
B.c6=new A.h("Unterminated DEX ULEB128",null,null)
B.c7=new A.h("ZIP64 or multi-disk entries are unsupported",null,null)
B.c8=new A.h("Packages \u8def\u5f84\u524d\u7f00\u8df3\u8f6c\u8d8a\u754c",null,null)
B.c9=new A.h("Invalid DEX map entry",null,null)
B.ca=new A.h("Overlapping DEX method code",null,null)
B.cb=new A.h("Truncated OPFS APK",null,null)
B.cc=new A.h("Invalid AXML string table",null,null)
B.cd=new A.h("Truncated AXML string pool",null,null)
B.ce=new A.h("Invalid X.509 certificate",null,null)
B.cf=new A.h("Invalid output-name counter range",null,null)
B.cg=new A.h("Unsupported APK signing identity",null,null)
B.l=new A.h("Invalid type index",null,null)
B.ch=new A.h("Invalid APK signing certificate",null,null)
B.ci=new A.h("Application must be a string",null,null)
B.cj=new A.h("Invalid output-name counter",null,null)
B.ck=new A.h("Invalid AXML UTF-16 string",null,null)
B.cl=new A.h("DEX class field count",null,null)
B.cm=new A.h("\u4ec5\u652f\u6301\u539f\u59cb RSB\uff1b\u8bf7\u63d0\u4f9b\u4ee5 1bsr \u5f00\u5934\u7684 dynamic",null,null)
B.v=new A.h("Invalid DEX data offset",null,null)
B.cn=new A.h("Truncated AXML string length",null,null)
B.co=new A.h("Invalid ZIP central directory entry",null,null)
B.cp=new A.h("DEX Adler32 mismatch",null,null)
B.cq=new A.h("\u65e0\u6548\u7684 Packages RSG \u5934",null,null)
B.cr=new A.h("Incomplete Huffman table",null,null)
B.cs=new A.h("Non-canonical certificate DER",null,null)
B.ag=new A.h("APK exceeds the supported non-ZIP64 size",null,null)
B.ct=new A.h("Signing backup exceeds size limit",null,null)
B.cu=new A.h("\u65e0\u6548\u7684 Zstandard \u5757\u7c7b\u578b",null,null)
B.cv=new A.h("Multi-disk APK archives are unsupported",null,null)
B.cw=new A.h("ZIP entry payload is out of bounds",null,null)
B.cx=new A.h("Invalid APK RSA parameters",null,null)
B.cy=new A.h("Truncated AXML length",null,null)
B.ah=new A.h("DEX catch handler count",null,null)
B.cz=new A.h("DEX prototype shorty mismatch",null,null)
B.cA=new A.h("ZIP64 local entries are unsupported",null,null)
B.cB=new A.h("Truncated APK plan source",null,null)
B.cC=new A.h("Invalid X.509 certificate fields",null,null)
B.ai=new A.h("DEX try item bounds or handler",null,null)
B.aj=new A.h("DEX code padding",null,null)
B.cD=new A.h("Packages 0x102 \u6570\u636e\u4e0d\u662f Zstandard \u5e27",null,null)
B.cE=new A.h("Invalid APK signing block size",null,null)
B.cF=new A.h("Invalid extractNativeLibs attribute",null,null)
B.cG=new A.h("Invalid APK certificate signature",null,null)
B.cH=new A.h("Truncated ZIP directory",null,null)
B.cI=new A.h("Invalid or shared ZIP local record",null,null)
B.cJ=new A.h("APK certificate and RSA key do not match",null,null)
B.cK=new A.h("DEX map/header mismatch",null,null)
B.cL=new A.h("Invalid APK plan range",null,null)
B.ak=new A.h("Invalid APK read range",null,null)
B.cM=new A.h("Expected binary AndroidManifest.xml",null,null)
B.cN=new A.h("APK v2 field exceeds uint32",null,null)
B.al=new A.h("DEX catch type count",null,null)
B.cO=new A.h("Duplicate DEX method definition",null,null)
B.cP=new A.h("Oversubscribed Huffman table",null,null)
B.cQ=new A.h("Invalid ZIP extra field length",null,null)
B.cR=new A.h("Encrypted ZIP entries are unsupported",null,null)
B.am=new A.h("Truncated signing certificate",null,null)
B.cS=new A.h("Packages AutoPool \u957f\u5ea6\u4e0d\u4e00\u81f4",null,null)
B.cT=new A.h("APK is not a ZIP archive",null,null)
B.cU=new A.h("Unsupported APK certificate signature",null,null)
B.cV=new A.h("Missing AXML strings",null,null)
B.cW=new A.h("ZIP name or extra field is too large",null,null)
B.B=new A.h("RSB \u8d44\u6e90\u5927\u5c0f\u8d85\u51fa 32 \u4f4d\u683c\u5f0f\u8303\u56f4",null,null)
B.cX=new A.h("Invalid AXML UTF-8 string",null,null)
B.c=new A.h("Truncated DEX item",null,null)
B.cY=new A.h("ZIP64 extra fields are unsupported",null,null)
B.cZ=new A.h("DEX code item bounds",null,null)
B.d_=new A.h("Invalid APK RSA key",null,null)
B.d0=new A.h("\u65e0\u6548\u7684 Packages \u6570\u636e\u8fb9\u754c\u6216\u5bf9\u9f50",null,null)
B.d1=new A.h("RSB AutoPool \u8868\u4e0e\u6570\u636e\u91cd\u53e0",null,null)
B.d2=new A.h("Overlapping DEX id tables",null,null)
B.d3=new A.h("Manifest round-trip verification failed",null,null)
B.d7=new A.fl(null)
B.d8=new A.fm(null)
B.d9=new A.fo(!1,255)
B.da=s([0],t.t)
B.x=s([82,9,106,213,48,54,165,56,191,64,163,158,129,243,215,251,124,227,57,130,155,47,255,135,52,142,67,68,196,222,233,203,84,123,148,50,166,194,35,61,238,76,149,11,66,250,195,78,8,46,161,102,40,217,36,178,118,91,162,73,109,139,209,37,114,248,246,100,134,104,152,22,212,164,92,204,93,101,182,146,108,112,72,80,253,237,185,218,94,21,70,87,167,141,157,132,144,216,171,0,140,188,211,10,247,228,88,5,184,179,69,6,208,44,30,143,202,63,15,2,193,175,189,3,1,19,138,107,58,145,17,65,79,103,220,234,151,242,207,206,240,180,230,115,150,172,116,34,231,173,53,133,226,249,55,232,28,117,223,110,71,241,26,113,29,41,197,137,111,183,98,14,170,24,190,27,252,86,62,75,198,210,121,32,154,219,192,254,120,205,90,244,31,221,168,51,136,7,199,49,177,18,16,89,39,128,236,95,96,81,127,169,25,181,74,13,45,229,122,159,147,201,156,239,160,224,59,77,174,42,245,176,200,235,187,60,131,83,153,97,23,43,4,126,186,119,214,38,225,105,20,99,85,33,12,125],t.t)
B.V=s([0,1,2,4],t.t)
B.an=s([0,2,4,8],t.t)
B.L=s([0,512,768],t.t)
B.dc=s([1],t.t)
B.de=s([1280,1344,1376],t.t)
B.dk=s([18,16,15,0],t.t)
B.f0=new A.cA("4.3.0","arm64-v8a",101759568,"a16dd0b856223b5760f0844231b89b9e9fa4289541daaeb2db9b9160fc542967","0ff95a6e74f8589bfed58e848e5b351d9a16c7e5deb3114a6224bdcc898b975c","d1c7a18400e7a2bef4dcfff282cfcf80ed421723",36760164)
B.f1=new A.cA("4.3.0","armeabi-v7a",65597240,"51bc1ea3290e123e120f4b8ea45d6aafe7a0782f2d2accb582020542279a42ad","333225608eb6b7585c495d8581b5afeb41411aabc84dbd3280087bc6b61c9f74","ea4d73a113a8a9fde09af915e435c7cca207c1fe",16538376)
B.f2=new A.cA("4.3.2","arm64-v8a",104534176,"6c33c8f241730b8fe004122be8ab5aa239b1138b609bbd8819e4e8f12a6273ec","bcc0dc8b52a0cce5daa383028817d3dcec5804b8ff80304afe5f3338d928a9ae","d5c3aa46f6cf1a64819fe659b0e6b145ee46c6a4",37565648)
B.f_=new A.cA("4.3.2","armeabi-v7a",67524296,"0678c80fb5cc2f7d574c9bd3467f8d5e38ec5de3b1c0067bccb7593b48bafdf9","1f62365aabdc790bb6fff1e2674e46bfb5300c5ee892850f915cdaf25a791bdb","41ca94c62634dfb50b1e7dd14ea7b19b4addbf01",16936376)
B.dl=s([B.f0,B.f1,B.f2,B.f_],A.cF("G<cA>"))
B.dm=s([1,4,8],t.t)
B.dn=s([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],t.t)
B.dp=s([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,16,17,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24],t.t)
B.ds=s([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],t.t)
B.du=s([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],t.t)
B.dv=s([7,12,17,22,7,12,17,22,7,12,17,22,7,12,17,22,5,9,14,20,5,9,14,20,5,9,14,20,5,9,14,20,4,11,16,23,4,11,16,23,4,11,16,23,4,11,16,23,6,10,15,21,6,10,15,21,6,10,15,21,6,10,15,21],t.t)
B.ap=s([35,31,52],t.t)
B.eA=new A.a3(56,4)
B.eB=new A.a3(64,4)
B.eC=new A.a3(72,12)
B.eD=new A.a3(80,8)
B.eE=new A.a3(88,8)
B.eF=new A.a3(96,32)
B.dw=s([B.eA,B.eB,B.eC,B.eD,B.eE,B.eF],t.u)
B.aq=s([43,11,5,1],t.t)
B.dq=s([264,16],t.f)
B.dP=s([99,"Lcom/popcap/pvz2cthddev/SexyAppFrameworkActivity;->DEBUG:Z"],t.f)
B.dz=s([538,"Activity"],t.f)
B.dC=s([56,7],t.f)
B.ej=s([26,"onCreate."],t.f)
B.dY=s([8305,"Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I",2],t.f)
B.e0=s([375,"Lcom/talkweb/twOfflineSdk/TwOfflineSDK;->onCreate(Landroid/app/Activity;)V",16],t.f)
B.dt=s([629,"Landroid/app/Activity;->onCreate(Landroid/os/Bundle;)V",16],t.f)
B.dx=s([372,u.i,16],t.f)
B.dA=s([B.dq,B.dP,B.dz,B.dC,B.ej,B.dY,B.e0,B.dt,B.dx],t.Q)
B.dE=s([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,2,2,3,3,4,4,5,7,8,9,10,11,12,13,14,15,16],t.t)
B.dG=s([1,2,4,8,16,32,64,128,27,54,108,216,171,77,154,47,94,188,99,198,151,53,106,212,179,125,250,239,197,145],t.t)
B.dH=s([6,5,6],t.t)
B.dK=s([8,9,10,10],t.t)
B.dN=s([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],t.t)
B.dO=s([9,8,9],t.t)
B.N=s([0,473195,504333,520860,55e4,7e5,75e4,83e4],t.t)
B.dQ=s([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],t.t)
B.dR=s([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,18,20,22,24,28,32,40,48,64,128,256,512,1024,2048,4096,8192,16384,32768,65536],t.t)
B.dU=s([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],t.t)
B.dV=s([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],t.t)
B.W=s([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],t.t)
B.C=s([1,2,4,8,16,32,64,128,256,512,1024,2048,4096,8192,16384,32768,65536,131072,262144,524288,1048576,2097152,4194304,8388608,16777216,33554432,67108864,134217728,268435456,536870912,1073741824,2147483648,4294967296],t.t)
B.dW=s([1,1,1,1,1,1,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,-1,-1,-1,-1,-1],t.t)
B.dT=s([34,"Ljava/lang/StringBuilder;"],t.f)
B.dS=s([4208,"Ljava/lang/StringBuilder;-><init>()V",0],t.f)
B.e4=s([4208,u.l,7],t.f)
B.dr=s([268],t.f)
B.au=s([8302,u.x,16],t.f)
B.M=s([12],t.f)
B.dM=s([282,"/libSrc.so"],t.f)
B.dL=s([4206,u.A,0],t.f)
B.eo=s([290,"Ljava/io/File;"],t.f)
B.eg=s([8304,"Ljava/io/File;-><init>(Ljava/lang/String;)V",1],t.f)
B.e7=s([4206,"Ljava/io/File;->exists()Z",1],t.f)
B.ao=s([10],t.f)
B.dy=s([4626],t.f)
B.dD=s([57,3],t.f)
B.ar=s([527],t.f)
B.em=s([4208,"Lcom/popcap/pvz2cthddev/SexyAppFrameworkActivity;->GetCurrentVersionCode()Ljava/lang/String;",7],t.f)
B.dJ=s([786],t.f)
B.dh=s([8302,"Lcom/popcap/pvz2cthddev/SexyAppFrameworkActivity;->getPreferences(I)Landroid/content/SharedPreferences;",55],t.f)
B.dd=s([1036],t.f)
B.dg=s([1306,"HotUpdateSOHostVersionCode"],t.f)
B.dF=s([1562,""],t.f)
B.e2=s([12402,"Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;",1620],t.f)
B.df=s([1292],t.f)
B.ef=s([4206,"Ljava/lang/String;->isEmpty()Z",0],t.f)
B.di=s([1546],t.f)
B.dj=s([1593,9],t.f)
B.e9=s([8302,"Ljava/lang/String;->equals(Ljava/lang/Object;)Z",80],t.f)
B.dB=s([56,3],t.f)
B.dI=s([783],t.f)
B.ea=s([12400,"Lcom/popcap/pvz2cthddev/SexyAppFrameworkActivity;->InvalidateHotUpdateSO(Ljava/io/File;Landroid/content/SharedPreferences;)V",1047],t.f)
B.dX=s([B.dT,B.dS,B.e4,B.dr,B.au,B.M,B.dM,B.au,B.M,B.dL,B.M,B.eo,B.eg,B.e7,B.ao,B.dy,B.dD,B.ar,B.em,B.M,B.dJ,B.dh,B.dd,B.dg,B.dF,B.e2,B.df,B.ef,B.di,B.dj,B.e9,B.ao,B.dB,B.dI,B.ea,B.ar],t.Q)
B.f=s([1353184337,1399144830,3282310938,2522752826,3412831035,4047871263,2874735276,2466505547,1442459680,4134368941,2440481928,625738485,4242007375,3620416197,2151953702,2409849525,1230680542,1729870373,2551114309,3787521629,41234371,317738113,2744600205,3338261355,3881799427,2510066197,3950669247,3663286933,763608788,3542185048,694804553,1154009486,1787413109,2021232372,1799248025,3715217703,3058688446,397248752,1722556617,3023752829,407560035,2184256229,1613975959,1165972322,3765920945,2226023355,480281086,2485848313,1483229296,436028815,2272059028,3086515026,601060267,3791801202,1468997603,715871590,120122290,63092015,2591802758,2768779219,4068943920,2997206819,3127509762,1552029421,723308426,2461301159,4042393587,2715969870,3455375973,3586000134,526529745,2331944644,2639474228,2689987490,853641733,1978398372,971801355,2867814464,111112542,1360031421,4186579262,1023860118,2919579357,1186850381,3045938321,90031217,1876166148,4279586912,620468249,2548678102,3426959497,2006899047,3175278768,2290845959,945494503,3689859193,1191869601,3910091388,3374220536,0,2206629897,1223502642,2893025566,1316117100,4227796733,1446544655,517320253,658058550,1691946762,564550760,3511966619,976107044,2976320012,266819475,3533106868,2660342555,1338359936,2720062561,1766553434,370807324,179999714,3844776128,1138762300,488053522,185403662,2915535858,3114841645,3366526484,2233069911,1275557295,3151862254,4250959779,2670068215,3170202204,3309004356,880737115,1982415755,3703972811,1761406390,1676797112,3403428311,277177154,1076008723,538035844,2099530373,4164795346,288553390,1839278535,1261411869,4080055004,3964831245,3504587127,1813426987,2579067049,4199060497,577038663,3297574056,440397984,3626794326,4019204898,3343796615,3251714265,4272081548,906744984,3481400742,685669029,646887386,2764025151,3835509292,227702864,2613862250,1648787028,3256061430,3904428176,1593260334,4121936770,3196083615,2090061929,2838353263,3004310991,999926984,2809993232,1852021992,2075868123,158869197,4095236462,28809964,2828685187,1701746150,2129067946,147831841,3873969647,3650873274,3459673930,3557400554,3598495785,2947720241,824393514,815048134,3227951669,935087732,2798289660,2966458592,366520115,1251476721,4158319681,240176511,804688151,2379631990,1303441219,1414376140,3741619940,3820343710,461924940,3089050817,2136040774,82468509,1563790337,1937016826,776014843,1511876531,1389550482,861278441,323475053,2355222426,2047648055,2383738969,2302415851,3995576782,902390199,3991215329,1018251130,1507840668,1064563285,2043548696,3208103795,3939366739,1537932639,342834655,2262516856,2180231114,1053059257,741614648,1598071746,1925389590,203809468,2336832552,1100287487,1895934009,3736275976,2632234200,2428589668,1636092795,1890988757,1952214088,1113045200],t.t)
B.dZ=s([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],t.t)
B.e_=s([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],t.t)
B.as=s([0,1,2,2,3,4],t.t)
B.e1=s([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,32,33,33,34,34,35,35,36,36,36,36,37,37,37,37,38,38,38,38,38,38,38,38,39,39,39,39,39,39,39,39,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42],t.t)
B.at=s([0,1,2,3,3,4,5,5,5],t.t)
B.e5=s([3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,37,39,41,43,47,51,59,67,83,99,131,259,515,1027,2051,4099,8195,16387,32771,65539],t.t)
B.m=s([99,124,119,123,242,107,111,197,48,1,103,43,254,215,171,118,202,130,201,125,250,89,71,240,173,212,162,175,156,164,114,192,183,253,147,38,54,63,247,204,52,165,229,241,113,216,49,21,4,199,35,195,24,150,5,154,7,18,128,226,235,39,178,117,9,131,44,26,27,110,90,160,82,59,214,179,41,227,47,132,83,209,0,237,32,252,177,91,106,203,190,57,74,76,88,207,208,239,170,251,67,77,51,133,69,249,2,127,80,60,159,168,81,163,64,143,146,157,56,245,188,182,218,33,16,255,243,210,205,12,19,236,95,151,68,23,196,167,126,61,100,93,25,115,96,129,79,220,34,42,144,136,70,238,184,20,222,94,11,219,224,50,58,10,73,6,36,92,194,211,172,98,145,149,228,121,231,200,55,109,141,213,78,169,108,86,244,234,101,122,174,8,186,120,37,46,28,166,180,198,232,221,116,31,75,189,139,138,112,62,181,102,72,3,246,14,97,53,87,185,134,193,29,158,225,248,152,17,105,217,142,148,155,30,135,233,206,85,40,223,140,161,137,13,191,230,66,104,65,153,45,15,176,84,187,22],t.t)
B.e6=s([0,0,0,1,2,2,0,2,3],t.t)
B.eb=s([0,2048,1792,1642,1536,1453,1386,1329,1280,1236,1197,1162,1130,1100,1073,1047,1024,1001,980,960,941,923,906,889,874,859,844,830,817,804,791,779,768,756,745,734,724,714,704,694,685,676,667,658,650,642,633,626,618,610,603,595,588,581,574,567,561,554,548,542,535,529,523,517,512,506,500,495,489,484,478,473,468,463,458,453,448,443,438,434,429,424,420,415,411,407,402,398,394,390,386,382,377,373,370,366,362,358,354,350,347,343,339,336,332,329,325,322,318,315,311,308,305,302,298,295,292,289,286,282,279,276,273,270,267,264,261,258,256,253,250,247,244,241,239,236,233,230,228,225,222,220,217,215,212,209,207,204,202,199,197,194,192,190,187,185,182,180,178,175,173,171,168,166,164,162,159,157,155,153,151,149,146,144,142,140,138,136,134,132,130,128,126,123,121,119,117,115,114,112,110,108,106,104,102,100,98,96,94,93,91,89,87,85,83,82,80,78,76,74,73,71,69,67,66,64,62,61,59,57,55,54,52,50,49,47,46,44,42,41,39,37,36,34,33,31,30,28,26,25,23,22,20,19,17,16,14,13,11,10,8,7,5,4,2,1],t.t)
B.av=s([0,0,0,0,0,3137339392,3214606336,3215287040,3081069667],t.t)
B.h=s([2774754246,2222750968,2574743534,2373680118,234025727,3177933782,2976870366,1422247313,1345335392,50397442,2842126286,2099981142,436141799,1658312629,3870010189,2591454956,1170918031,2642575903,1086966153,2273148410,368769775,3948501426,3376891790,200339707,3970805057,1742001331,4255294047,3937382213,3214711843,4154762323,2524082916,1539358875,3266819957,486407649,2928907069,1780885068,1513502316,1094664062,49805301,1338821763,1546925160,4104496465,887481809,150073849,2473685474,1943591083,1395732834,1058346282,201589768,1388824469,1696801606,1589887901,672667696,2711000631,251987210,3046808111,151455502,907153956,2608889883,1038279391,652995533,1764173646,3451040383,2675275242,453576978,2659418909,1949051992,773462580,756751158,2993581788,3998898868,4221608027,4132590244,1295727478,1641469623,3467883389,2066295122,1055122397,1898917726,2542044179,4115878822,1758581177,0,753790401,1612718144,536673507,3367088505,3982187446,3194645204,1187761037,3653156455,1262041458,3729410708,3561770136,3898103984,1255133061,1808847035,720367557,3853167183,385612781,3309519750,3612167578,1429418854,2491778321,3477423498,284817897,100794884,2172616702,4031795360,1144798328,3131023141,3819481163,4082192802,4272137053,3225436288,2324664069,2912064063,3164445985,1211644016,83228145,3753688163,3249976951,1977277103,1663115586,806359072,452984805,250868733,1842533055,1288555905,336333848,890442534,804056259,3781124030,2727843637,3427026056,957814574,1472513171,4071073621,2189328124,1195195770,2892260552,3881655738,723065138,2507371494,2690670784,2558624025,3511635870,2145180835,1713513028,2116692564,2878378043,2206763019,3393603212,703524551,3552098411,1007948840,2044649127,3797835452,487262998,1994120109,1004593371,1446130276,1312438900,503974420,3679013266,168166924,1814307912,3831258296,1573044895,1859376061,4021070915,2791465668,2828112185,2761266481,937747667,2339994098,854058965,1137232011,1496790894,3077402074,2358086913,1691735473,3528347292,3769215305,3027004632,4199962284,133494003,636152527,2942657994,2390391540,3920539207,403179536,3585784431,2289596656,1864705354,1915629148,605822008,4054230615,3350508659,1371981463,602466507,2094914977,2624877800,555687742,3712699286,3703422305,2257292045,2240449039,2423288032,1111375484,3300242801,2858837708,3628615824,84083462,32962295,302911004,2741068226,1597322602,4183250862,3501832553,2441512471,1489093017,656219450,3114180135,954327513,335083755,3013122091,856756514,3144247762,1893325225,2307821063,2811532339,3063651117,572399164,2458355477,552200649,1238290055,4283782570,2015897680,2061492133,2408352771,4171342169,2156497161,386731290,3669999461,837215959,3326231172,3093850320,3275833730,2962856233,1999449434,286199582,3417354363,4233385128,3602627437,974525996],t.t)
B.O=s([4122539820,1601664860,2224250662,1803207698,3058150825,3396537548,2959457099,290435550,878202494,2352652240,1318576508,1793223429,973330243,3164186116,3469542436,583271503,1994290885,2233738654,2625972470,1538124490,2253797126,3792270633,688015199,2742409353,2947754647,967175142,3458667738,948168249,35565442,388163230,228194,2250290728,77237573,1569245941,2237060881,3868557632,83340916,4234173471,2191461428,1757231648,1342032005,3324319646,2222185988,2319298331,1358989346,2958444210,1775721746,3000093791,2359118361,361845948,3284930804,2881306627,3496860700,3971576721,3192448743,3984601134,880925489,3470800199,2898523772,3668038160,1707833117,2357171916,2394059127,89596893,3347682573,1154323646,2471488220,922792235,1581801233,3988648322,506341958,4251219578,694798961,3626957436,2638670227,1589361198,3763779198,98992683,2497134421,1939669920,3446673597,3063634435,1163852284,3617293044,2258416970,2269757793,953263354,1636160037,3027572335,2495343035,2752787784,1913215473,2062370688,3127584442,3503171140,970990354,2218159476,1618531592,2832111420,1928140734,566436770,2588084993,2573391383,3819929838,2869750045,2626484059,1393463014,3516550588,787909644,4114570610,3225053206,1084773638,1231965855,2620459367,2019034226,3046839456,657990850,993559927,1723830842,3562845523,1202592346,613595782,904070230,2653066841,1197807658,1183255407,1824175653,3909719058,3719076398,1501897409,1903298670,1717970162,3746563018,1346074679,2294333915,2018917641,1490360421,2902206621,393638318,3327272177,4219066530,1105815511,736223489,3403261082,1713727535,1848186987,966087493,2059431504,56491956,3258628980,1117631065,525642462,3307733672,58527753,1791698744,520824307,4099810641,3998188091,2332992217,2508243703,1005408668,3165970913,267670146,1035665674,2638409057,1329451623,1536365504,1649919355,2702489600,2338198594,3254661404,297876811,1726510654,2739688808,2342005489,3261263965,4001920762,2859858871,2321720528,3513957162,3242038435,3074726551,1841019549,3244098428,3347451935,496165105,3615916457,127973275,4128943913,1657383865,754783996,3553327833,2257345383,1147292961,635850889,2624904663,3120835316,2814604387,1320265017,1180319434,3188317168,990238154,2001623606,726954682,1201742354,701596621,1347095713,2398462687,3757825981,3796201145,1187851055,3202565684,4071553278,2174589123,897536630,3562642785,614811704,2042909667,142616200,2442310841,685413991,394451948,1324579904,1485740714,2285353222,1371316147,3244619585,3555780054,3155384842,1883992250,110942312,4150405850,3157768841,3770269867,1203849729,842355446,1325431115,2901317819,1896341117,1668966869,2293201211,3069322590,4089857643,2274997656,3263743510,2860464985,2177524687,1123853309,2295880398,916612939,218459091,2032372199,3848026476,1318966061,3204141125,1910948006,2527801873,1586620620,3213544216,3733928145,1725621640,23537158,2201706519,2267224059,3095140082,3519621220,3681970804,3851118236,2305138565,3323205566,3369774469,1611786764,1990505829,3070131886,2758398085,4129518354,2867869270,2208557420,1304130671,2217015224,104363354,4108627137,1031276533,3185984646,398355855,1539012153,151253197,1155282396,1740010218,4260436332,2792816531,3981214449,1377636356,3305455005,934976208,2630652418,2229620009,2058156881,168512375,1779708997,136369265,3792385166,410269756,3091023580,2548952775,2716852508,3006326027,467419818,500767061,3463503922,2769604024,2401843669,663823167,3641555411,2070350412,3306125979,2009103658,96919461,3816262502,1188079354,3013381850,1203070793,2470368328,2916871976,2944690934,2877098996,240841224,3949358665,1583751927,892652906,696102602,1122982766,2251140851,3545577894,3867615817,2408455849,2551993097,1036047730,4194939071,3213294581,816965985,1713479445,1894241382,3183803267,1516663662,905095401,3453704658,3082926831,3603419719,3530394006,3930995178,3369999267,1402768305,2678304754,167317068,1607796952,2739820886,4222563205,774868501,490664821,389452265,3091181249,3092942166,3204539257,2206349330,1732283107,3104804891,3183479149,2087375657,868019301,1991990831,747296149,957318426,1827958056,3286632013,2713901682,3307867152,486167433,3616452484,2751186224,931248610,680237438,1942157022,2822571460,69373494,1281056471,2642034399,228866321,2396847834,610821974,1584818087,3081352097,1280260255,2705553693,2961948930,1034407388,2058665530,3844714956,1968070962,3689369593,1902335042,2822364997,795849060,1069437662,2518551106,3480912247,4088683907,3634295530,3997033679,1248738971,3446163540,741512679,3838763366,1282958895,2571588747,1196189892,634861431,2783808267,13178289,3593910268,566409845,3652244186,1600871887,1619682465,3706925861,1610176268,1664848420,416208110,3241598432,2953098058,1489798064,1565208410,1588864221,2727232210,1658799926,2537147800,3034625060,2246364695,383905985,4188590567,2395181415,123080383,1656385069,4073495987,3422156031,2010659350,2027542480,2100018372,4015344865,3760996852,2373288210,2127362381,2847224630,3409742341,952380427,4099690385,1678283725,4098394211,2162963644,1465820520,972236021,3029248576,3923373343,2399097471,2451897349,2361762324,3132752048,1291745089,815439634,265245359,2774070252,1700946450,1112272011,2061155887,1096951059,2796463155,3096290005,843884440,3532092219,609560740,2588174718,1835577027,2064683966,793361192,1354493027,775785133,1826162467,3790242435,2306580084,833629171,564067787,864710727,990056944,2726037078,3675766673,3235616487,2362768747,1317381554,4205867269,1269186717,1087831683,531226585,2939522539,2910681374,3951889957,2791194200,3150697439,350258560,217534962,2127407915,726507855,638834932],t.t)
B.ed=s([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,2,2,3,3,4,6,7,8,9,10,11,12,13,14,15,16],t.t)
B.X=s([],t.t)
B.ee=s([5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],t.t)
B.aw=s([3614090360,3905402710,606105819,3250441966,4118548399,1200080426,2821735955,4249261313,1770035416,2336552879,4294925233,2304563134,1804603682,4254626195,2792965006,1236535329,4129170786,3225465664,643717713,3921069994,3593408605,38016083,3634488961,3889429448,568446438,3275163606,4107603335,1163531501,2850285829,4243563512,1735328473,2368359562,4294588738,2272392833,1839030562,4259657740,2763975236,1272893353,4139469664,3200236656,681279174,3936430074,3572445317,76029189,3654602809,3873151461,530742520,3299628645,4096336452,1126891415,2878612391,4237533241,1700485571,2399980690,4293915773,2240044497,1873313359,4264355552,2734768916,1309151649,4149444226,3174756917,718787259,3951481745],t.t)
B.p=s([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],t.t)
B.db=s([19,12,13,1,6,1,0,19,13,14,1,7,0,0,20,15,16,1,6,0,0,21,16,17,1,5,0,1,21,18,18,1,5,0,1,21,18,19,3,5,64,2,21,18,19,3,5,64,3,21,19,20,4,5,96,3,21,19,20,4,5,128,4,22,20,21,4,5,128,4,22,21,22,5,5,192,4,22,21,22,6,5,256,4,22,22,23,6,5,512,4,22,22,22,4,5,32,5,22,22,23,5,5,32,5,22,23,23,6,5,32,5,22,22,22,5,5,48,6,23,23,22,5,4,64,6,23,23,22,6,3,64,7,23,24,22,7,3,256,8,25,25,23,7,3,256,8,26,26,24,7,3,512,8,27,27,25,9,3,999,8],t.t)
B.e8=s([18,12,13,1,5,1,0,18,13,14,1,6,0,0,18,14,14,1,5,0,1,18,16,16,1,4,0,1,18,16,17,3,5,64,2,18,17,18,5,5,64,2,18,18,19,3,5,64,3,18,18,19,4,4,96,3,18,18,19,4,4,128,4,18,18,19,5,4,128,4,18,18,19,6,4,192,4,18,18,19,5,4,12,5,18,19,19,7,4,12,5,18,18,19,4,4,16,6,18,18,19,4,3,32,6,18,18,19,6,3,128,6,18,19,19,6,3,128,7,18,19,19,8,3,256,7,18,19,19,6,3,128,8,18,19,19,8,3,256,8,18,19,19,10,3,512,8,18,19,19,12,3,512,8,18,19,19,13,3,999,8],t.t)
B.ec=s([17,12,12,1,5,1,0,17,12,13,1,6,0,0,17,13,15,1,5,0,0,17,15,16,2,5,0,1,17,17,17,2,4,0,1,17,16,17,3,4,64,2,17,16,17,3,4,64,3,17,16,17,3,4,96,4,17,16,17,4,4,128,4,17,16,17,5,4,128,4,17,16,17,6,4,192,4,17,17,17,5,4,8,5,17,18,17,7,4,12,5,17,18,17,3,4,12,6,17,18,17,4,3,32,6,17,18,17,6,3,256,6,17,18,17,6,3,128,7,17,18,17,8,3,256,7,17,18,17,10,3,512,7,17,18,17,5,3,256,8,17,18,17,7,3,512,8,17,18,17,9,3,512,8,17,18,17,11,3,999,8],t.t)
B.eq=s([14,12,13,1,5,1,0,14,14,15,1,5,0,0,14,14,15,1,4,0,0,14,14,15,2,4,0,1,14,14,14,4,4,64,2,14,14,14,3,4,64,3,14,14,14,4,4,64,4,14,14,14,6,4,96,4,14,14,14,8,4,128,4,14,15,14,5,4,8,5,14,15,14,9,4,8,5,14,15,14,3,4,12,6,14,15,14,4,3,24,6,14,15,14,5,3,32,7,14,15,15,6,3,64,7,14,15,15,7,3,256,7,14,15,15,5,3,48,8,14,15,15,6,3,128,8,14,15,15,7,3,256,8,14,15,15,8,3,256,8,14,15,15,8,3,512,8,14,15,15,9,3,512,8,14,15,15,10,3,999,8],t.t)
B.eh=s([B.db,B.e8,B.ec,B.eq],t.q)
B.ax=s([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],t.t)
B.ei=s([4,3,2,2,2,2,2,2,2,2,2,2,2,1,1,1,2,2,2,2,2,2,2,2,2,3,2,1,1,1,1,1,-1,-1,-1,-1],t.t)
B.ek=s([1,4,3,2,2,2,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,-1,-1,-1,-1,-1,-1,-1],t.t)
B.ay=s([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],t.t)
B.el=s([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],t.t)
B.e3=s([4206,u.i,13],t.f)
B.en=s([B.e3],t.Q)
B.ep=s([6,2,1,1,2,3,4,4,4,3,2],t.t)
B.er=s([8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8],t.t)
B.az=s([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0],t.t)
B.ev={"onCreate()V":0,"onTerminate()V":1,"onConfigurationChanged(Landroid/content/res/Configuration;)V":2,"onLowMemory()V":3,"onTrimMemory(I)V":4}
B.es=new A.cf(B.ev,[1,1,2,1,2],A.cF("cf<m,f>"))
B.ey={c18cefb9815c3a3052c9954aded96f3eb5130cad497e69df8560ef189e4cf987:0,f44038d7d5377762be653d86ef8ac42265f40c94b2f4f264286c60329102a511:1,c28b0da939034ca1bf44eeeaa3b495736e271e9cb4aed354b52af7b88b733905:2,bebe619fbaa6b75638578abe7fd10d0acc26b2cfef180fb30a47dec8fc435cd2:3}
B.et=new A.cf(B.ey,["4.3.0","4.3.0","4.3.2","4.3.2"],A.cF("cf<m,m>"))
B.ez=new A.a3(1,0)
B.eG=new A.bN(0,0)
B.eH=new A.bN(1,1)
B.aB=new A.bN(3,0)
B.ew={QuotaExceededError:0,NS_ERROR_DOM_QUOTA_REACHED:1,NotAllowedError:2,SecurityError:3,NotFoundError:4,NotReadableError:5,InvalidStateError:6,NoModificationAllowedError:7,UnknownError:8,AbortError:9,NotSupportedError:10,DataError:11,OperationError:12}
B.eI=new A.cg(B.ew,13,t.U)
B.ex={}
B.aC=new A.cg(B.ex,0,t.U)
B.eu={QuotaExceededError:0,NS_ERROR_DOM_QUOTA_REACHED:1,NotAllowedError:2,SecurityError:3,NotFoundError:4,NotReadableError:5,InvalidStateError:6,NoModificationAllowedError:7,UnknownError:8}
B.eJ=new A.cg(B.eu,9,t.U)
B.eK=A.b5("v8")
B.eL=A.b5("lu")
B.eM=A.b5("pN")
B.eN=A.b5("pO")
B.eO=A.b5("fc")
B.eP=A.b5("ly")
B.eQ=A.b5("pP")
B.eR=A.b5("a0")
B.eS=A.b5("E")
B.eT=A.b5("lM")
B.eU=A.b5("iv")
B.eV=A.b5("qh")
B.eW=A.b5("au")
B.eX=new A.fL(!1)
B.P=new A.d1(0,"none")
B.eY=new A.d1(1,"partial")
B.eZ=new A.d1(2,"full")
B.I=new A.d1(3,"finish")})();(function staticFields(){$.jW=null
$.aY=A.i([],t.f)
$.ng=null
$.im=0
$.lK=A.t8()
$.mZ=null
$.mY=null
$.ov=null
$.oq=null
$.oB=null
$.l_=null
$.la=null
$.ml=null
$.k2=A.i([],A.cF("G<n<E>?>"))
$.d8=null
$.ex=null
$.ey=null
$.mb=!1
$.X=B.u
$.nE=null
$.nF=null
$.nG=null
$.nH=null
$.lT=A.jv("_lastQuoRemDigits")
$.lU=A.jv("_lastQuoRemUsed")
$.e6=A.jv("_lastRemUsed")
$.lV=A.jv("_lastRem_nsh")
$.bi=A.qO()
$.om=null
$.m5=null
$.aG=A.i([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],t.t)
$.lI=!1
$.af=A.i([4294967295,2147483647,1073741823,536870911,268435455,134217727,67108863,33554431,16777215,8388607,4194303,2097151,1048575,524287,262143,131071,65535,32767,16383,8191,4095,2047,1023,511,255,127,63,31,15,7,3,1,0],t.t)
$.hh=!1
$.kg=null
$.hi=!1
$.ev=null})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal,r=hunkHelpers.lazy
s($,"va","oN",()=>A.l1("_$dart_dartClosure"))
s($,"v9","mw",()=>A.l1("_$dart_dartClosure_dartJSInterop"))
s($,"vF","p3",()=>A.ie(0))
s($,"w_","pf",()=>A.i([new J.ff()],A.cF("G<dZ>")))
s($,"vk","oR",()=>A.bL(A.iu({
toString:function(){return"$receiver$"}})))
s($,"vl","oS",()=>A.bL(A.iu({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"vm","oT",()=>A.bL(A.iu(null)))
s($,"vn","oU",()=>A.bL(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(q){return q.message}}()))
s($,"vq","oX",()=>A.bL(A.iu(void 0)))
s($,"vr","oY",()=>A.bL(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(q){return q.message}}()))
s($,"vp","oW",()=>A.bL(A.nr(null)))
s($,"vo","oV",()=>A.bL(function(){try{null.$method$}catch(q){return q.message}}()))
s($,"vt","p_",()=>A.bL(A.nr(void 0)))
s($,"vs","oZ",()=>A.bL(function(){try{(void 0).$method$}catch(q){return q.message}}()))
s($,"vv","mz",()=>A.qz())
s($,"vV","pc",()=>A.ie(4096))
s($,"vT","pa",()=>new A.ka().$0())
s($,"vU","pb",()=>new A.k9().$0())
s($,"vx","mA",()=>A.q2(A.V(A.i([-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-1,-2,-2,-2,-2,-2,62,-2,62,-2,63,52,53,54,55,56,57,58,59,60,61,-2,-2,-2,-1,-2,-2,-2,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,-2,-2,-2,-2,63,-2,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,-2,-2,-2,-2,-2],t.t))))
s($,"vw","p0",()=>A.ie(0))
s($,"vX","pe",()=>A.q3(0))
s($,"vE","ae",()=>A.c4(0))
s($,"vC","ak",()=>A.c4(1))
s($,"vD","mD",()=>A.c4(2))
s($,"vA","mC",()=>$.ak().af(0))
s($,"vy","mB",()=>A.c4(1e4))
r($,"vB","p2",()=>A.aK("^\\s*([+-]?)((0x[a-f0-9]+)|(\\d+)|([a-z0-9]+))\\s*$",!1))
s($,"vz","p1",()=>A.ie(8))
s($,"vY","hr",()=>A.mo(B.eS))
s($,"vi","my",()=>{A.q6()
return $.im})
s($,"vg","lj",()=>{var q=new A.h_(A.q0(8))
q.h9()
return q})
s($,"vb","mx",()=>A.pF(B.D.gP(A.dQ(A.i([1],t.t))),0,null).getInt8(0)===1?B.i:B.A)
s($,"vM","mG",()=>A.bj(B.dn))
s($,"vL","lk",()=>A.bj(B.W))
s($,"vK","p6",()=>A.bj(B.du))
s($,"vJ","mF",()=>A.bj(B.ax))
s($,"vG","mE",()=>A.bj(B.dQ))
s($,"vN","mH",()=>A.bj(B.dU))
s($,"vI","p5",()=>A.dQ(B.ds))
s($,"vH","p4",()=>A.dQ(B.dN))
s($,"vS","ll",()=>A.dQ(B.dZ))
s($,"vQ","mI",()=>A.dQ(B.e_))
s($,"vR","p9",()=>A.m2($.ll(),$.mG(),257,286,15))
s($,"vP","p8",()=>A.m2($.mI(),$.lk(),0,30,15))
s($,"vO","p7",()=>A.m2(null,$.p6(),0,19,7))
s($,"vd","oP",()=>A.lx(B.er,!1))
s($,"vc","oO",()=>A.lx(B.ee,!1))
s($,"w3","mL",()=>A.id(B.dm))
s($,"w4","ph",()=>A.id(B.dR))
s($,"w6","hs",()=>A.bj(B.ed))
s($,"w7","pi",()=>A.id(B.e5))
s($,"w9","eD",()=>A.bj(B.dE))
s($,"wa","pj",()=>{var q,p=A.i([],t.t)
for(q=0;q<=31;++q)p.push(B.a.A(1,q))
return A.id(p)})
s($,"wb","pk",()=>{var q,p=A.i([],t.t)
for(q=0;q<=31;++q)p.push(q)
return A.bj(p)})
s($,"wf","mO",()=>A.i([$.ph(),$.pj(),$.pi()],A.cF("G<iv>")))
s($,"wg","mP",()=>A.i([$.hs(),$.pk(),$.eD()],t.a))
s($,"w2","mK",()=>A.rs())
s($,"wc","lm",()=>A.lF(B.ei))
s($,"wd","ln",()=>A.lF(B.ek))
s($,"we","lo",()=>A.lF(B.dW))
s($,"w5","mM",()=>A.bj(B.dp))
s($,"w8","mN",()=>A.bj(B.e1))
s($,"vZ","mJ",()=>A.dQ(B.eb))
s($,"vu","hq",()=>A.r3(0,0))
s($,"vf","oQ",()=>{var q=new A.ik()
q.h5()
return q})
r($,"vW","pd",()=>A.cZ(255))
s($,"w1","pg",()=>A.cZ(128))})();(function nativeSupport(){!function(){var s=function(a){var m={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({SharedArrayBuffer:A.bX,ArrayBuffer:A.cT,ArrayBufferView:A.dO,DataView:A.dN,Float32Array:A.fq,Float64Array:A.fr,Int16Array:A.fs,Int32Array:A.ft,Int8Array:A.fu,Uint16Array:A.dP,Uint32Array:A.dR,Uint8ClampedArray:A.dS,CanvasPixelArray:A.dS,Uint8Array:A.aU})
hunkHelpers.setOrUpdateLeafTags({SharedArrayBuffer:true,ArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.ao.$nativeSuperclassTag="ArrayBufferView"
A.ee.$nativeSuperclassTag="ArrayBufferView"
A.ef.$nativeSuperclassTag="ArrayBufferView"
A.bY.$nativeSuperclassTag="ArrayBufferView"
A.eg.$nativeSuperclassTag="ArrayBufferView"
A.eh.$nativeSuperclassTag="ArrayBufferView"
A.aT.$nativeSuperclassTag="ArrayBufferView"})()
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
var s=A.uN
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()