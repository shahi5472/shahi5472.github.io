((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
bk5(){return new b.G.XMLHttpRequest()},
bk8(){return b.G.document.createElement("img")},
b2_(d,e,f){var x=new A.a3y(d,B.c([],y.v),B.c([],y.l),B.c([],y.u))
x.ahr(d,e,f)
return x},
zp:function zp(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
asK:function asK(d,e,f){this.a=d
this.b=e
this.c=f},
asL:function asL(d,e){this.a=d
this.b=e},
asI:function asI(d,e,f){this.a=d
this.b=e
this.c=f},
asJ:function asJ(d,e,f){this.a=d
this.b=e
this.c=f},
a3y:function a3y(d,e,f,g){var _=this
_.y=d
_.z=!1
_.Q=$
_.as=!1
_.at=$
_.a=e
_.b=f
_.e=_.d=_.c=null
_.f=!1
_.r=0
_.w=!1
_.x=g},
aGQ:function aGQ(d){this.a=d},
aGR:function aGR(d,e){this.a=d
this.b=e},
aGS:function aGS(d){this.a=d},
aGT:function aGT(d){this.a=d},
aGU:function aGU(d){this.a=d},
B9:function B9(d,e){this.a=d
this.b=e},
bes(d,e){return new A.zq("HTTP request failed, statusCode: "+d+", "+e.j(0))},
a0m:function a0m(d,e){this.a=d
this.b=e},
zq:function zq(d){this.b=d},
bew(d,e){var x=new A.WS(B.c([],y.v),B.c([],y.l),B.c([],y.u))
x.ahe(d,e)
return x},
WS:function WS(d,e,f){var _=this
_.a=d
_.b=e
_.e=_.d=_.c=null
_.f=!1
_.r=0
_.w=!1
_.x=f},
asZ:function asZ(d,e){this.a=d
this.b=e},
aUu(d){var x,w,v
for(x=d.length,w=0,v=0;v<x;++v)w|=d[v].a
return new B.mM(w)},
aTx(d,e,f,g,h,i,j,k){var x=null
return new B.q1(B.awj(x,x,new A.zp(d,1,g,j)),x,i,e,k,h,x,C.eA,x,f,C.Y,C.dX,!1,x)}},D
J=c[1]
B=c[0]
C=c[2]
A=a.updateHolder(c[6],A)
D=c[8]
A.zp.prototype={
vE(d){return new B.d6(this,y.i)},
rB(d,e){return A.b2_(this.xz(d,e),d.a,null)},
rC(d,e){return A.b2_(this.xz(d,e),d.a,null)},
xz(d,e){return this.as7(d,e)},
as7(d,e){var x=0,w=B.I(y.R),v,u=2,t=[],s=this,r,q,p,o,n
var $async$xz=B.D(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:p=new A.asK(s,e,d)
o=new A.asL(s,d)
case 3:switch(s.d.a){case 0:x=5
break
case 2:x=6
break
case 1:x=7
break
default:x=4
break}break
case 5:v=p.$0()
x=1
break
case 6:v=o.$0()
x=1
break
case 7:u=9
x=12
return B.v(p.$0(),$async$xz)
case 12:r=g
v=r
x=1
break
u=2
x=11
break
case 9:u=8
n=t.pop()
r=o.$0()
v=r
x=1
break
x=11
break
case 8:x=2
break
case 11:x=4
break
case 4:case 1:return B.G(v,w)
case 2:return B.F(t.at(-1),w)}})
return B.H($async$xz,w)},
xa(d){var x=0,w=B.I(y.p),v,u=this,t,s,r,q,p,o,n
var $async$xa=B.D(function(e,f){if(e===1)return B.F(f,w)
for(;;)switch(x){case 0:s=u.a
r=B.B2().a7(s)
q=new B.al($.ap,y.Z)
p=new B.bj(q,y.x)
o=A.bk5()
o.open("GET",s,!0)
o.responseType="arraybuffer"
o.addEventListener("load",B.j7(new A.asI(o,p,r)))
o.addEventListener("error",B.j7(new A.asJ(p,o,r)))
o.send()
x=3
return B.v(q,$async$xa)
case 3:s=o.response
s.toString
t=B.b_F(y.a.a(s),0,null)
if(t.byteLength===0)throw B.i(A.bes(B.S(o,"status"),r))
n=d
x=4
return B.v(B.yZ(t),$async$xa)
case 4:v=n.$1(f)
x=1
break
case 1:return B.G(v,w)}})
return B.H($async$xa,w)},
k(d,e){var x=this
if(e==null)return!1
if(J.a_(e)!==B.t(x))return!1
return e instanceof A.zp&&e.a===x.a&&e.b===x.b&&e.d===x.d&&B.t5(e.c,x.c)},
gt(d){var x=this
return B.W(x.a,x.b,x.d,D.a_2.iV(x.c),C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)},
j(d){var x=this
return'NetworkImage("'+x.a+'", scale: '+C.h.aj(x.b,1)+", webHtmlElementStrategy: "+x.d.b+", headers: "+B.n(x.c)+")"}}
A.a3y.prototype={
ahr(d,e,f){var x=this
x.e=e
x.y.cG(new A.aGQ(x),new A.aGR(x,f),y.P)},
ga6y(){var x=this,w=x.at
return w===$?x.at=new B.ic(new A.aGS(x),new A.aGT(x),new A.aGU(x)):w},
Qz(){var x,w=this
if(w.z){x=w.Q
x===$&&B.b()
x.K(w.ga6y())}w.as=!0
w.acZ()}}
A.B9.prototype={
Ny(){return new A.B9(this.a,this.b)},
l(){},
gf_(){return B.Z(B.bw("Could not create image data for this image because access to it is restricted by the Same-Origin Policy.\nSee https://developer.mozilla.org/en-US/docs/Web/Security/Same-origin_policy"))},
gpY(){return 1},
gT7(){var x=this.a
return C.d.el(4*x.naturalWidth*x.naturalHeight)},
$iho:1,
gjm(){return this.b}}
A.a0m.prototype={
I(){return"WebHtmlElementStrategy."+this.b}}
A.zq.prototype={
j(d){return this.b},
$ibD:1}
A.WS.prototype={
ahe(d,e){d.cG(this.gabl(),new A.asZ(this,e),y.H)}}
var z=a.updateTypes([])
A.asK.prototype={
$0(){var x=0,w=B.I(y.R),v,u=this,t,s,r
var $async$$0=B.D(function(d,e){if(d===1)return B.F(e,w)
for(;;)switch(x){case 0:t=u.c
s=B
r=B
x=3
return B.v(u.a.xa(u.b),$async$$0)
case 3:v=s.Wr(r.cF(e,y.p),t.a,null,t.b)
x=1
break
case 1:return B.G(v,w)}})
return B.H($async$$0,w)},
$S:254}
A.asL.prototype={
$0(){var x=0,w=B.I(y.R),v,u=this,t,s,r
var $async$$0=B.D(function(d,e){if(d===1)return B.F(e,w)
for(;;)switch(x){case 0:s=A.bk8()
r=u.b.a
s.src=r
x=3
return B.v(B.fd(s.decode(),y.X),$async$$0)
case 3:t=A.bew(B.cF(new A.B9(s,r),y.J),null)
t.e=r
v=t
x=1
break
case 1:return B.G(v,w)}})
return B.H($async$$0,w)},
$S:254}
A.asI.prototype={
$1(d){var x=this.a,w=x.status,v=w>=200&&w<300,u=w>307&&w<400,t=v||w===0||w===304||u,s=this.b
if(t)s.fF(x)
else s.nj(new A.zq("HTTP request failed, statusCode: "+B.n(w)+", "+this.c.j(0)))},
$S:44}
A.asJ.prototype={
$1(d){return this.a.nj(new A.zq("HTTP request failed, statusCode: "+B.n(this.b.status)+", "+this.c.j(0)))},
$S:2}
A.aGQ.prototype={
$1(d){var x=this.a
x.z=!0
if(x.as){d.xB()
return}x.Q!==$&&B.b9()
x.Q=d
d.Y(x.ga6y())},
$S:682}
A.aGR.prototype={
$2(d,e){this.a.mx(B.aO("resolving an image stream completer"),d,this.b,!0,e)},
$S:12}
A.aGS.prototype={
$2(d,e){this.a.B3(d)},
$S:196}
A.aGT.prototype={
$1(d){this.a.a8e(d)},
$S:110}
A.aGU.prototype={
$2(d,e){this.a.aMk(d,e)},
$S:127}
A.asZ.prototype={
$2(d,e){this.a.mx(B.aO("resolving a single-frame image stream"),d,this.b,!0,e)},
$S:12};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.zp,B.f2)
w(B.tH,[A.asK,A.asL])
w(B.kY,[A.asI,A.asJ,A.aGQ,A.aGT])
w(B.fF,[A.a3y,A.WS])
w(B.tI,[A.aGR,A.aGS,A.aGU,A.asZ])
w(B.M,[A.B9,A.zq])
x(A.a0m,B.BA)})()
B.aOe(b.typeUniverse,JSON.parse('{"zp":{"f2":["aTY"],"f2.T":"aTY"},"a3y":{"fF":[]},"B9":{"ho":[]},"aTY":{"f2":["aTY"]},"zq":{"bD":[]},"WS":{"fF":[]}}'))
var y=(function rtii(){var x=B.ac
return{p:x("en"),J:x("ho"),R:x("fF"),v:x("p<ic>"),u:x("p<~()>"),l:x("p<~(M,cj?)>"),a:x("qt"),P:x("ba"),i:x("d6<zp>"),x:x("bj<aX>"),Z:x("al<aX>"),X:x("M?"),H:x("~")}})();(function constants(){D.ki=new B.TZ(1,"italic")
D.a_2=new B.mu(C.fk,C.fk,B.ac("mu<m,m>"))
D.KW=new A.a0m(0,"never")
D.aGL=new A.a0m(1,"fallback")})()};
(a=>{a["IGw129Nep2wsLdrRmO6JerTD0ac="]=a.current})($__dart_deferred_initializers__);