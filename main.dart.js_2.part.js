((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
bjR(){return new b.G.XMLHttpRequest()},
bjU(){return b.G.document.createElement("img")},
b1K(d,e,f){var x=new A.a3u(d,B.c([],y.v),B.c([],y.l),B.c([],y.u))
x.aho(d,e,f)
return x},
zp:function zp(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
asG:function asG(d,e,f){this.a=d
this.b=e
this.c=f},
asH:function asH(d,e){this.a=d
this.b=e},
asE:function asE(d,e,f){this.a=d
this.b=e
this.c=f},
asF:function asF(d,e,f){this.a=d
this.b=e
this.c=f},
a3u:function a3u(d,e,f,g){var _=this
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
aGJ:function aGJ(d){this.a=d},
aGK:function aGK(d,e){this.a=d
this.b=e},
aGL:function aGL(d){this.a=d},
aGM:function aGM(d){this.a=d},
aGN:function aGN(d){this.a=d},
B9:function B9(d,e){this.a=d
this.b=e},
bec(d,e){return new A.zq("HTTP request failed, statusCode: "+d+", "+e.j(0))},
a0j:function a0j(d,e){this.a=d
this.b=e},
zq:function zq(d){this.b=d},
beg(d,e){var x=new A.WO(B.c([],y.v),B.c([],y.l),B.c([],y.u))
x.ahb(d,e)
return x},
WO:function WO(d,e,f){var _=this
_.a=d
_.b=e
_.e=_.d=_.c=null
_.f=!1
_.r=0
_.w=!1
_.x=f},
asV:function asV(d,e){this.a=d
this.b=e},
aUh(d){var x,w,v
for(x=d.length,w=0,v=0;v<x;++v)w|=d[v].a
return new B.mK(w)},
aTk(d,e,f,g,h,i,j,k){var x=null
return new B.q0(B.awf(x,x,new A.zp(d,1,g,j)),x,i,e,k,h,x,C.ey,x,f,C.Y,C.dX,!1,x)}},D
J=c[1]
B=c[0]
C=c[2]
A=a.updateHolder(c[6],A)
D=c[8]
A.zp.prototype={
vD(d){return new B.d6(this,y.i)},
rz(d,e){return A.b1K(this.xy(d,e),d.a,null)},
rA(d,e){return A.b1K(this.xy(d,e),d.a,null)},
xy(d,e){return this.as4(d,e)},
as4(d,e){var x=0,w=B.I(y.R),v,u=2,t=[],s=this,r,q,p,o,n
var $async$xy=B.E(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:p=new A.asG(s,e,d)
o=new A.asH(s,d)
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
return B.v(p.$0(),$async$xy)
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
return B.H($async$xy,w)},
x9(d){var x=0,w=B.I(y.p),v,u=this,t,s,r,q,p,o,n
var $async$x9=B.E(function(e,f){if(e===1)return B.F(f,w)
for(;;)switch(x){case 0:s=u.a
r=B.B2().a7(s)
q=new B.al($.ap,y.Z)
p=new B.bj(q,y.x)
o=A.bjR()
o.open("GET",s,!0)
o.responseType="arraybuffer"
o.addEventListener("load",B.j6(new A.asE(o,p,r)))
o.addEventListener("error",B.j6(new A.asF(p,o,r)))
o.send()
x=3
return B.v(q,$async$x9)
case 3:s=o.response
s.toString
t=B.b_q(y.a.a(s),0,null)
if(t.byteLength===0)throw B.i(A.bec(B.S(o,"status"),r))
n=d
x=4
return B.v(B.yZ(t),$async$x9)
case 4:v=n.$1(f)
x=1
break
case 1:return B.G(v,w)}})
return B.H($async$x9,w)},
k(d,e){var x=this
if(e==null)return!1
if(J.a_(e)!==B.t(x))return!1
return e instanceof A.zp&&e.a===x.a&&e.b===x.b&&e.d===x.d&&B.t4(e.c,x.c)},
gt(d){var x=this
return B.W(x.a,x.b,x.d,D.ZY.iU(x.c),C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)},
j(d){var x=this
return'NetworkImage("'+x.a+'", scale: '+C.h.aj(x.b,1)+", webHtmlElementStrategy: "+x.d.b+", headers: "+B.n(x.c)+")"}}
A.a3u.prototype={
aho(d,e,f){var x=this
x.e=e
x.y.cG(new A.aGJ(x),new A.aGK(x,f),y.P)},
ga6w(){var x=this,w=x.at
return w===$?x.at=new B.ib(new A.aGL(x),new A.aGM(x),new A.aGN(x)):w},
Qz(){var x,w=this
if(w.z){x=w.Q
x===$&&B.b()
x.K(w.ga6w())}w.as=!0
w.acW()}}
A.B9.prototype={
Ny(){return new A.B9(this.a,this.b)},
l(){},
gf_(){return B.Z(B.bw("Could not create image data for this image because access to it is restricted by the Same-Origin Policy.\nSee https://developer.mozilla.org/en-US/docs/Web/Security/Same-origin_policy"))},
gpX(){return 1},
gT7(){var x=this.a
return C.d.el(4*x.naturalWidth*x.naturalHeight)},
$ihn:1,
gjl(){return this.b}}
A.a0j.prototype={
I(){return"WebHtmlElementStrategy."+this.b}}
A.zq.prototype={
j(d){return this.b},
$ibC:1}
A.WO.prototype={
ahb(d,e){d.cG(this.gabi(),new A.asV(this,e),y.H)}}
var z=a.updateTypes([])
A.asG.prototype={
$0(){var x=0,w=B.I(y.R),v,u=this,t,s,r
var $async$$0=B.E(function(d,e){if(d===1)return B.F(e,w)
for(;;)switch(x){case 0:t=u.c
s=B
r=B
x=3
return B.v(u.a.x9(u.b),$async$$0)
case 3:v=s.Wn(r.cF(e,y.p),t.a,null,t.b)
x=1
break
case 1:return B.G(v,w)}})
return B.H($async$$0,w)},
$S:253}
A.asH.prototype={
$0(){var x=0,w=B.I(y.R),v,u=this,t,s,r
var $async$$0=B.E(function(d,e){if(d===1)return B.F(e,w)
for(;;)switch(x){case 0:s=A.bjU()
r=u.b.a
s.src=r
x=3
return B.v(B.fy(s.decode(),y.X),$async$$0)
case 3:t=A.beg(B.cF(new A.B9(s,r),y.J),null)
t.e=r
v=t
x=1
break
case 1:return B.G(v,w)}})
return B.H($async$$0,w)},
$S:253}
A.asE.prototype={
$1(d){var x=this.a,w=x.status,v=w>=200&&w<300,u=w>307&&w<400,t=v||w===0||w===304||u,s=this.b
if(t)s.fF(x)
else s.nj(new A.zq("HTTP request failed, statusCode: "+B.n(w)+", "+this.c.j(0)))},
$S:45}
A.asF.prototype={
$1(d){return this.a.nj(new A.zq("HTTP request failed, statusCode: "+B.n(this.b.status)+", "+this.c.j(0)))},
$S:2}
A.aGJ.prototype={
$1(d){var x=this.a
x.z=!0
if(x.as){d.xA()
return}x.Q!==$&&B.b9()
x.Q=d
d.Y(x.ga6w())},
$S:678}
A.aGK.prototype={
$2(d,e){this.a.mx(B.aN("resolving an image stream completer"),d,this.b,!0,e)},
$S:11}
A.aGL.prototype={
$2(d,e){this.a.B2(d)},
$S:197}
A.aGM.prototype={
$1(d){this.a.a8c(d)},
$S:110}
A.aGN.prototype={
$2(d,e){this.a.aMf(d,e)},
$S:113}
A.asV.prototype={
$2(d,e){this.a.mx(B.aN("resolving a single-frame image stream"),d,this.b,!0,e)},
$S:11};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.zp,B.f2)
w(B.tG,[A.asG,A.asH])
w(B.kX,[A.asE,A.asF,A.aGJ,A.aGM])
w(B.fF,[A.a3u,A.WO])
w(B.tH,[A.aGK,A.aGL,A.aGN,A.asV])
w(B.M,[A.B9,A.zq])
x(A.a0j,B.BA)})()
B.aO6(b.typeUniverse,JSON.parse('{"zp":{"f2":["aTL"],"f2.T":"aTL"},"a3u":{"fF":[]},"B9":{"hn":[]},"aTL":{"f2":["aTL"]},"zq":{"bC":[]},"WO":{"fF":[]}}'))
var y=(function rtii(){var x=B.ab
return{p:x("en"),J:x("hn"),R:x("fF"),v:x("p<ib>"),u:x("p<~()>"),l:x("p<~(M,ch?)>"),a:x("qs"),P:x("ba"),i:x("d6<zp>"),x:x("bj<aX>"),Z:x("al<aX>"),X:x("M?"),H:x("~")}})();(function constants(){D.kh=new B.TV(1,"italic")
D.ZY=new B.ms(C.fk,C.fk,B.ab("ms<m,m>"))
D.KW=new A.a0j(0,"never")
D.aGE=new A.a0j(1,"fallback")})()};
(a=>{a["FOXpGNnbxGfZWLuhDGGnb3QT6wo="]=a.current})($__dart_deferred_initializers__);