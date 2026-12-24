(()=>{var y1=Object.create;var Hm=Object.defineProperty;var _1=Object.getOwnPropertyDescriptor;var S1=Object.getOwnPropertyNames;var b1=Object.getPrototypeOf,M1=Object.prototype.hasOwnProperty;var w1=(n=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(n,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):n)(function(n){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+n+'" is not supported')});var me=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var A1=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var T1=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of S1(e))!M1.call(n,r)&&r!==t&&Hm(n,r,{get:()=>e[r],enumerable:!(i=_1(e,r))||i.enumerable});return n};var E1=(n,e,t)=>(t=n!=null?y1(b1(n)):{},T1(e||!n||!n.__esModule?Hm(t,"default",{value:n,enumerable:!0}):t,n));function Ml(n,e){return n==null||e==null?NaN:n<e?-1:n>e?1:n>=e?0:NaN}function C1(n,e){return n==null||e==null?NaN:e<n?-1:e>n?1:e>=n?0:NaN}function Wm(n){let e,t,i;n.length!==2?(e=Ml,t=(o,c)=>Ml(n(o),c),i=(o,c)=>n(o)-c):(e=n===Ml||n===C1?n:R1,t=n,i=n);function r(o,c,l=0,u=o.length){if(l<u){if(e(c,c)!==0)return u;do{let f=l+u>>>1;t(o[f],c)<0?l=f+1:u=f}while(l<u)}return l}function a(o,c,l=0,u=o.length){if(l<u){if(e(c,c)!==0)return u;do{let f=l+u>>>1;t(o[f],c)<=0?l=f+1:u=f}while(l<u)}return l}function s(o,c,l=0,u=o.length){let f=r(o,c,l,u-1);return f>l&&i(o[f-1],c)>-i(o[f],c)?f-1:f}return{left:r,center:s,right:a}}function R1(){return 0}function P1(n){return n===null?NaN:+n}function Xm(n){return function(e,t,i=t){if(!((t=+t)>=0))throw new RangeError("invalid rx");if(!((i=+i)>=0))throw new RangeError("invalid ry");let{data:r,width:a,height:s}=e;if(!((a=Math.floor(a))>=0))throw new RangeError("invalid width");if(!((s=Math.floor(s!==void 0?s:r.length/a))>=0))throw new RangeError("invalid height");if(!a||!s||!t&&!i)return e;let o=t&&n(t),c=i&&n(i),l=r.slice();return o&&c?(wa(o,l,r,a,s),wa(o,r,l,a,s),wa(o,l,r,a,s),Aa(c,r,l,a,s),Aa(c,l,r,a,s),Aa(c,r,l,a,s)):o?(wa(o,r,l,a,s),wa(o,l,r,a,s),wa(o,r,l,a,s)):c&&(Aa(c,r,l,a,s),Aa(c,l,r,a,s),Aa(c,r,l,a,s)),e}}function wa(n,e,t,i,r){for(let a=0,s=i*r;a<s;)n(e,t,a,a+=i,1)}function Aa(n,e,t,i,r){for(let a=0,s=i*r;a<i;++a)n(e,t,a,a+s,i)}function I1(n){let e=Ym(n);return(t,i,r,a,s)=>{r<<=2,a<<=2,s<<=2,e(t,i,r+0,a+0,s),e(t,i,r+1,a+1,s),e(t,i,r+2,a+2,s),e(t,i,r+3,a+3,s)}}function Ym(n){let e=Math.floor(n);if(e===n)return L1(n);let t=n-e,i=2*n+1;return(r,a,s,o,c)=>{if(!((o-=c)>=s))return;let l=e*a[s],u=c*e,f=u+c;for(let d=s,h=s+u;d<h;d+=c)l+=a[Math.min(o,d)];for(let d=s,h=o;d<=h;d+=c)l+=a[Math.min(o,d+u)],r[d]=(l+t*(a[Math.max(s,d-f)]+a[Math.min(o,d+f)]))/i,l-=a[Math.max(s,d-u)]}}function L1(n){let e=2*n+1;return(t,i,r,a,s)=>{if(!((a-=s)>=r))return;let o=n*i[r],c=s*n;for(let l=r,u=r+c;l<u;l+=s)o+=i[Math.min(a,l)];for(let l=r,u=a;l<=u;l+=s)o+=i[Math.min(a,l+c)],t[l]=o/e,o-=i[Math.max(r,l-c)]}}function*N1(n){for(let e of n)yield*e}function Od(n){return Array.from(N1(n))}function Or(n,e,t){n=+n,e=+e,t=(r=arguments.length)<2?(e=n,n=0,1):r<3?1:+t;for(var i=-1,r=Math.max(0,Math.ceil((e-n)/t))|0,a=new Array(r);++i<r;)a[i]=n+i*t;return a}function k1(n){return function(t,i=0,r=t.length){let a=r-(i=+i);for(;a;){let s=n()*a--|0,o=t[a+i];t[a+i]=t[s+i],t[s+i]=o}return t}}var qm,MC,wC,AC,TC,EC,Cn,D1,CC,RC,PC,IC,LC,Zm=me(()=>{qm=Wm(Ml),MC=qm.right,wC=qm.left,AC=Wm(P1).center,TC=Xm(Ym),EC=Xm(I1);Cn=class{constructor(){this._partials=new Float64Array(32),this._n=0}add(e){let t=this._partials,i=0;for(let r=0;r<this._n&&r<32;r++){let a=t[r],s=e+a,o=Math.abs(e)<Math.abs(a)?e-(s-a):a-(s-e);o&&(t[i++]=o),e=s}return t[i]=e,this._n=i+1,this}valueOf(){let e=this._partials,t=this._n,i,r,a,s=0;if(t>0){for(s=e[--t];t>0&&(i=s,r=e[--t],s=i+r,a=r-(s-i),!a););t>0&&(a<0&&e[t-1]<0||a>0&&e[t-1]>0)&&(r=a*2,i=s+r,r==i-s&&(s=i))}return s}},D1=Array.prototype,CC=D1.slice,RC=Math.sqrt(50),PC=Math.sqrt(10),IC=Math.sqrt(2);LC=k1(Math.random)});function bg(n){return n>1?0:n<-1?Mt:Math.acos(n)}function bi(n){return n>1?cn:n<-1?-cn:Math.asin(n)}function un(){}function Il(n,e){n&&jm.hasOwnProperty(n.type)&&jm[n.type](n,e)}function Wd(n,e,t){var i=-1,r=n.length-t,a;for(e.lineStart();++i<r;)a=n[i],e.point(a[0],a[1],a[2]);e.lineEnd()}function $m(n,e){var t=-1,i=n.length;for(e.polygonStart();++t<i;)Wd(n[t],e,1);e.polygonEnd()}function Vr(n,e){n&&Jm.hasOwnProperty(n.type)?Jm[n.type](n,e):Il(n,e)}function B1(){Hi.point=O1}function F1(){Ag(Mg,wg)}function O1(n,e){Hi.point=Ag,Mg=n,wg=e,n*=Kt,e*=Kt,qd=n,Xd=St(e=e/2+Pl),Yd=gt(e)}function Ag(n,e){n*=Kt,e*=Kt,e=e/2+Pl;var t=n-qd,i=t>=0?1:-1,r=i*t,a=St(e),s=gt(e),o=Yd*s,c=Xd*a+o*St(r),l=o*i*gt(r);Ll.add(Gr(l,c)),qd=n,Xd=a,Yd=s}function Dl(n){return[Gr(n[1],n[0]),bi(n[2])]}function Hr(n){var e=n[0],t=n[1],i=St(t);return[i*St(e),i*gt(e),gt(t)]}function Al(n,e){return n[0]*e[0]+n[1]*e[1]+n[2]*e[2]}function Ca(n,e){return[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]]}function zd(n,e){n[0]+=e[0],n[1]+=e[1],n[2]+=e[2]}function Tl(n,e){return[n[0]*e,n[1]*e,n[2]*e]}function Nl(n){var e=Mi(n[0]*n[0]+n[1]*n[1]+n[2]*n[2]);n[0]/=e,n[1]/=e,n[2]/=e}function Zd(n,e){fr.push(Wi=[Vt=n,Yt=n]),e<Rn&&(Rn=e),e>kn&&(kn=e)}function Cg(n,e){var t=Hr([n*Kt,e*Kt]);if(Ea){var i=Ca(Ea,t),r=[i[1],-i[0],0],a=Ca(r,i);Nl(a),a=Dl(a);var s=n-zr,o=s>0?1:-1,c=a[0]*Xn*o,l,u=Pt(s)>180;u^(o*zr<c&&c<o*n)?(l=a[1]*Xn,l>kn&&(kn=l)):(c=(c+360)%360-180,u^(o*zr<c&&c<o*n)?(l=-a[1]*Xn,l<Rn&&(Rn=l)):(e<Rn&&(Rn=e),e>kn&&(kn=e))),u?n<zr?Nn(Vt,n)>Nn(Vt,Yt)&&(Yt=n):Nn(n,Yt)>Nn(Vt,Yt)&&(Vt=n):Yt>=Vt?(n<Vt&&(Vt=n),n>Yt&&(Yt=n)):n>zr?Nn(Vt,n)>Nn(Vt,Yt)&&(Yt=n):Nn(n,Yt)>Nn(Vt,Yt)&&(Vt=n)}else fr.push(Wi=[Vt=n,Yt=n]);e<Rn&&(Rn=e),e>kn&&(kn=e),Ea=t,zr=n}function Qm(){Vi.point=Cg}function eg(){Wi[0]=Vt,Wi[1]=Yt,Vi.point=Zd,Ea=null}function Rg(n,e){if(Ea){var t=n-zr;Vs.add(Pt(t)>180?t+(t>0?360:-360):t)}else Tg=n,Eg=e;Hi.point(n,e),Cg(n,e)}function z1(){Hi.lineStart()}function V1(){Rg(Tg,Eg),Hi.lineEnd(),Pt(Vs)>ht&&(Vt=-(Yt=180)),Wi[0]=Vt,Wi[1]=Yt,Ea=null}function Nn(n,e){return(e-=n)<0?e+360:e}function G1(n,e){return n[0]-e[0]}function tg(n,e){return n[0]<=n[1]?n[0]<=e&&e<=n[1]:e<n[0]||n[1]<e}function Pg(n){var e,t,i,r,a,s,o;if(kn=Yt=-(Vt=Rn=1/0),fr=[],Vr(n,Vi),t=fr.length){for(fr.sort(G1),e=1,i=fr[0],a=[i];e<t;++e)r=fr[e],tg(i,r[0])||tg(i,r[1])?(Nn(i[0],r[1])>Nn(i[0],i[1])&&(i[1]=r[1]),Nn(r[0],i[1])>Nn(i[0],i[1])&&(i[0]=r[0])):a.push(i=r);for(s=-1/0,t=a.length-1,e=0,i=a[t];e<=t;i=r,++e)r=a[e],(o=Nn(i[1],r[0]))>s&&(s=o,Vt=r[0],Yt=i[1])}return fr=Wi=null,Vt===1/0||Rn===1/0?[[NaN,NaN],[NaN,NaN]]:[[Vt,Rn],[Yt,kn]]}function Jd(n,e){function t(i,r){return i=n(i,r),e(i[0],i[1])}return n.invert&&e.invert&&(t.invert=function(i,r){return i=e.invert(i,r),i&&n.invert(i[0],i[1])}),t}function jd(n,e){return Pt(n)>Mt&&(n-=Math.round(n/Pn)*Pn),[n,e]}function H1(n,e,t){return(n%=Pn)?e||t?Jd(ig(n),rg(e,t)):ig(n):e||t?rg(e,t):jd}function ng(n){return function(e,t){return e+=n,Pt(e)>Mt&&(e-=Math.round(e/Pn)*Pn),[e,t]}}function ig(n){var e=ng(n);return e.invert=ng(-n),e}function rg(n,e){var t=St(n),i=gt(n),r=St(e),a=gt(e);function s(o,c){var l=St(c),u=St(o)*l,f=gt(o)*l,d=gt(c),h=d*t+u*i;return[Gr(f*r-h*a,u*t-d*i),bi(h*r+f*a)]}return s.invert=function(o,c){var l=St(c),u=St(o)*l,f=gt(o)*l,d=gt(c),h=d*r-f*a;return[Gr(f*r+d*a,u*t+h*i),bi(h*t-u*i)]},s}function W1(n,e,t,i,r,a){if(t){var s=St(e),o=gt(e),c=i*t;r==null?(r=e+i*Pn,a=e-c/2):(r=ag(s,r),a=ag(s,a),(i>0?r<a:r>a)&&(r+=i*Pn));for(var l,u=r;i>0?u>a:u<a;u-=c)l=Dl([s,-o*St(u),-o*gt(u)]),n.point(l[0],l[1])}}function ag(n,e){e=Hr(e),e[0]-=n,Nl(e);var t=bg(-e[1]);return((-e[2]<0?-t:t)+Pn-ht)%Pn}function Ig(){var n=[],e;return{point:function(t,i,r){e.push([t,i,r])},lineStart:function(){n.push(e=[])},lineEnd:un,rejoin:function(){n.length>1&&n.push(n.pop().concat(n.shift()))},result:function(){var t=n;return n=[],e=null,t}}}function Rl(n,e){return Pt(n[0]-e[0])<ht&&Pt(n[1]-e[1])<ht}function El(n,e,t,i){this.x=n,this.z=e,this.o=t,this.e=i,this.v=!1,this.n=this.p=null}function Lg(n,e,t,i,r){var a=[],s=[],o,c;if(n.forEach(function(p){if(!((_=p.length-1)<=0)){var _,g=p[0],m=p[_],v;if(Rl(g,m)){if(!g[2]&&!m[2]){for(r.lineStart(),o=0;o<_;++o)r.point((g=p[o])[0],g[1]);r.lineEnd();return}m[0]+=2*ht}a.push(v=new El(g,p,null,!0)),s.push(v.o=new El(g,null,v,!1)),a.push(v=new El(m,p,null,!1)),s.push(v.o=new El(m,null,v,!0))}}),!!a.length){for(s.sort(e),sg(a),sg(s),o=0,c=s.length;o<c;++o)s[o].e=t=!t;for(var l=a[0],u,f;;){for(var d=l,h=!0;d.v;)if((d=d.n)===l)return;u=d.z,r.lineStart();do{if(d.v=d.o.v=!0,d.e){if(h)for(o=0,c=u.length;o<c;++o)r.point((f=u[o])[0],f[1]);else i(d.x,d.n.x,1,r);d=d.n}else{if(h)for(u=d.p.z,o=u.length-1;o>=0;--o)r.point((f=u[o])[0],f[1]);else i(d.x,d.p.x,-1,r);d=d.p}d=d.o,u=d.z,h=!h}while(!d.v);r.lineEnd()}}}function sg(n){if(e=n.length){for(var e,t=0,i=n[0],r;++t<e;)i.n=r=n[t],r.p=i,i=r;i.n=r=n[0],r.p=i}}function Vd(n){return Pt(n[0])<=Mt?n[0]:U1(n[0])*((Pt(n[0])+Mt)%Pn-Mt)}function q1(n,e){var t=Vd(e),i=e[1],r=gt(i),a=[gt(t),-St(t),0],s=0,o=0,c=new Cn;r===1?i=cn+ht:r===-1&&(i=-cn-ht);for(var l=0,u=n.length;l<u;++l)if(d=(f=n[l]).length)for(var f,d,h=f[d-1],p=Vd(h),_=h[1]/2+Pl,g=gt(_),m=St(_),v=0;v<d;++v,p=S,g=M,m=x,h=y){var y=f[v],S=Vd(y),T=y[1]/2+Pl,M=gt(T),x=St(T),b=S-p,N=b>=0?1:-1,R=N*b,k=R>Mt,W=g*M;if(c.add(Gr(W*N*gt(R),m*x+W*St(R))),s+=k?b+N*Pn:b,k^p>=t^S>=t){var E=Ca(Hr(h),Hr(y));Nl(E);var P=Ca(a,E);Nl(P);var A=(k^b>=0?-1:1)*bi(P[2]);(i>A||i===A&&(E[0]||E[1]))&&(o+=k^b>=0?1:-1)}}return(s<-ht||s<ht&&c<-vg)^o&1}function Dg(n,e,t,i){return function(r){var a=e(r),s=Ig(),o=e(s),c=!1,l,u,f,d={point:h,lineStart:_,lineEnd:g,polygonStart:function(){d.point=m,d.lineStart=v,d.lineEnd=y,u=[],l=[]},polygonEnd:function(){d.point=h,d.lineStart=_,d.lineEnd=g,u=Od(u);var S=q1(l,i);u.length?(c||(r.polygonStart(),c=!0),Lg(u,Y1,S,t,r)):S&&(c||(r.polygonStart(),c=!0),r.lineStart(),t(null,null,1,r),r.lineEnd()),c&&(r.polygonEnd(),c=!1),u=l=null},sphere:function(){r.polygonStart(),r.lineStart(),t(null,null,1,r),r.lineEnd(),r.polygonEnd()}};function h(S,T){n(S,T)&&r.point(S,T)}function p(S,T){a.point(S,T)}function _(){d.point=p,a.lineStart()}function g(){d.point=h,a.lineEnd()}function m(S,T){f.push([S,T]),o.point(S,T)}function v(){o.lineStart(),f=[]}function y(){m(f[0][0],f[0][1]),o.lineEnd();var S=o.clean(),T=s.result(),M,x=T.length,b,N,R;if(f.pop(),l.push(f),f=null,!!x){if(S&1){if(N=T[0],(b=N.length-1)>0){for(c||(r.polygonStart(),c=!0),r.lineStart(),M=0;M<b;++M)r.point((R=N[M])[0],R[1]);r.lineEnd()}return}x>1&&S&2&&T.push(T.pop().concat(T.shift())),u.push(T.filter(X1))}}return d}}function X1(n){return n.length>1}function Y1(n,e){return((n=n.x)[0]<0?n[1]-cn-ht:cn-n[1])-((e=e.x)[0]<0?e[1]-cn-ht:cn-e[1])}function Z1(n){var e=NaN,t=NaN,i=NaN,r;return{lineStart:function(){n.lineStart(),r=1},point:function(a,s){var o=a>0?Mt:-Mt,c=Pt(a-e);Pt(c-Mt)<ht?(n.point(e,t=(t+s)/2>0?cn:-cn),n.point(i,t),n.lineEnd(),n.lineStart(),n.point(o,t),n.point(a,t),r=0):i!==o&&c>=Mt&&(Pt(e-i)<ht&&(e-=i*ht),Pt(a-o)<ht&&(a-=o*ht),t=J1(e,t,a,s),n.point(i,t),n.lineEnd(),n.lineStart(),n.point(o,t),r=0),n.point(e=a,t=s),i=o},lineEnd:function(){n.lineEnd(),e=t=NaN},clean:function(){return 2-r}}}function J1(n,e,t,i){var r,a,s=gt(n-t);return Pt(s)>ht?Zs((gt(e)*(a=St(i))*gt(t)-gt(i)*(r=St(e))*gt(n))/(r*a*s)):(e+i)/2}function j1(n,e,t,i){var r;if(n==null)r=t*cn,i.point(-Mt,r),i.point(0,r),i.point(Mt,r),i.point(Mt,0),i.point(Mt,-r),i.point(0,-r),i.point(-Mt,-r),i.point(-Mt,0),i.point(-Mt,r);else if(Pt(n[0]-e[0])>ht){var a=n[0]<e[0]?Mt:-Mt;r=t*a/2,i.point(-a,r),i.point(0,r),i.point(a,r)}else i.point(e[0],e[1])}function $1(n){var e=St(n),t=2*Kt,i=e>0,r=Pt(e)>ht;function a(u,f,d,h){W1(h,n,t,d,u,f)}function s(u,f){return St(u)*St(f)>e}function o(u){var f,d,h,p,_;return{lineStart:function(){p=h=!1,_=1},point:function(g,m){var v=[g,m],y,S=s(g,m),T=i?S?0:l(g,m):S?l(g+(g<0?Mt:-Mt),m):0;if(!f&&(p=h=S)&&u.lineStart(),S!==h&&(y=c(f,v),(!y||Rl(f,y)||Rl(v,y))&&(v[2]=1)),S!==h)_=0,S?(u.lineStart(),y=c(v,f),u.point(y[0],y[1])):(y=c(f,v),u.point(y[0],y[1],2),u.lineEnd()),f=y;else if(r&&f&&i^S){var M;!(T&d)&&(M=c(v,f,!0))&&(_=0,i?(u.lineStart(),u.point(M[0][0],M[0][1]),u.point(M[1][0],M[1][1]),u.lineEnd()):(u.point(M[1][0],M[1][1]),u.lineEnd(),u.lineStart(),u.point(M[0][0],M[0][1],3)))}S&&(!f||!Rl(f,v))&&u.point(v[0],v[1]),f=v,h=S,d=T},lineEnd:function(){h&&u.lineEnd(),f=null},clean:function(){return _|(p&&h)<<1}}}function c(u,f,d){var h=Hr(u),p=Hr(f),_=[1,0,0],g=Ca(h,p),m=Al(g,g),v=g[0],y=m-v*v;if(!y)return!d&&u;var S=e*m/y,T=-e*v/y,M=Ca(_,g),x=Tl(_,S),b=Tl(g,T);zd(x,b);var N=M,R=Al(x,N),k=Al(N,N),W=R*R-k*(Al(x,x)-1);if(!(W<0)){var E=Mi(W),P=Tl(N,(-R-E)/k);if(zd(P,x),P=Dl(P),!d)return P;var A=u[0],B=f[0],U=u[1],O=f[1],F;B<A&&(F=A,A=B,B=F);var H=B-A,ne=Pt(H-Mt)<ht,ye=ne||H<ht;if(!ne&&O<U&&(F=U,U=O,O=F),ye?ne?U+O>0^P[1]<(Pt(P[0]-A)<ht?U:O):U<=P[1]&&P[1]<=O:H>Mt^(A<=P[0]&&P[0]<=B)){var pe=Tl(N,(-R+E)/k);return zd(pe,x),[P,Dl(pe)]}}}function l(u,f){var d=i?n:Mt-n,h=0;return u<-d?h|=1:u>d&&(h|=2),f<-d?h|=4:f>d&&(h|=8),h}return Dg(s,o,a,i?[0,-n]:[-Mt,n-Mt])}function K1(n,e,t,i,r,a){var s=n[0],o=n[1],c=e[0],l=e[1],u=0,f=1,d=c-s,h=l-o,p;if(p=t-s,!(!d&&p>0)){if(p/=d,d<0){if(p<u)return;p<f&&(f=p)}else if(d>0){if(p>f)return;p>u&&(u=p)}if(p=r-s,!(!d&&p<0)){if(p/=d,d<0){if(p>f)return;p>u&&(u=p)}else if(d>0){if(p<u)return;p<f&&(f=p)}if(p=i-o,!(!h&&p>0)){if(p/=h,h<0){if(p<u)return;p<f&&(f=p)}else if(h>0){if(p>f)return;p>u&&(u=p)}if(p=a-o,!(!h&&p<0)){if(p/=h,h<0){if(p>f)return;p>u&&(u=p)}else if(h>0){if(p<u)return;p<f&&(f=p)}return u>0&&(n[0]=s+u*d,n[1]=o+u*h),f<1&&(e[0]=s+f*d,e[1]=o+f*h),!0}}}}}function Q1(n,e,t,i){function r(l,u){return n<=l&&l<=t&&e<=u&&u<=i}function a(l,u,f,d){var h=0,p=0;if(l==null||(h=s(l,f))!==(p=s(u,f))||c(l,u)<0^f>0)do d.point(h===0||h===3?n:t,h>1?i:e);while((h=(h+f+4)%4)!==p);else d.point(u[0],u[1])}function s(l,u){return Pt(l[0]-n)<ht?u>0?0:3:Pt(l[0]-t)<ht?u>0?2:1:Pt(l[1]-e)<ht?u>0?1:0:u>0?3:2}function o(l,u){return c(l.x,u.x)}function c(l,u){var f=s(l,1),d=s(u,1);return f!==d?f-d:f===0?u[1]-l[1]:f===1?l[0]-u[0]:f===2?l[1]-u[1]:u[0]-l[0]}return function(l){var u=l,f=Ig(),d,h,p,_,g,m,v,y,S,T,M,x={point:b,lineStart:W,lineEnd:E,polygonStart:R,polygonEnd:k};function b(A,B){r(A,B)&&u.point(A,B)}function N(){for(var A=0,B=0,U=h.length;B<U;++B)for(var O=h[B],F=1,H=O.length,ne=O[0],ye,pe,Z=ne[0],le=ne[1];F<H;++F)ye=Z,pe=le,ne=O[F],Z=ne[0],le=ne[1],pe<=i?le>i&&(Z-ye)*(i-pe)>(le-pe)*(n-ye)&&++A:le<=i&&(Z-ye)*(i-pe)<(le-pe)*(n-ye)&&--A;return A}function R(){u=f,d=[],h=[],M=!0}function k(){var A=N(),B=M&&A,U=(d=Od(d)).length;(B||U)&&(l.polygonStart(),B&&(l.lineStart(),a(null,null,1,l),l.lineEnd()),U&&Lg(d,o,A,a,l),l.polygonEnd()),u=l,d=h=p=null}function W(){x.point=P,h&&h.push(p=[]),T=!0,S=!1,v=y=NaN}function E(){d&&(P(_,g),m&&S&&f.rejoin(),d.push(f.result())),x.point=b,S&&u.lineEnd()}function P(A,B){var U=r(A,B);if(h&&p.push([A,B]),T)_=A,g=B,m=U,T=!1,U&&(u.lineStart(),u.point(A,B));else if(U&&S)u.point(A,B);else{var O=[v=Math.max(Cl,Math.min(Us,v)),y=Math.max(Cl,Math.min(Us,y))],F=[A=Math.max(Cl,Math.min(Us,A)),B=Math.max(Cl,Math.min(Us,B))];K1(O,F,n,e,t,i)?(S||(u.lineStart(),u.point(O[0],O[1])),u.point(F[0],F[1]),U||u.lineEnd(),M=!1):U&&(u.lineStart(),u.point(A,B),M=!1)}v=A,y=B,S=U}return x}}function lg(n,e,t){var i=Or(n,e-ht,t).concat(e);return function(r){return i.map(function(a){return[r,a]})}}function cg(n,e,t){var i=Or(n,e-ht,t).concat(e);return function(r){return i.map(function(a){return[a,r]})}}function eS(){var n,e,t,i,r,a,s,o,c=10,l=c,u=90,f=360,d,h,p,_,g=2.5;function m(){return{type:"MultiLineString",coordinates:v()}}function v(){return Or(wl(i/u)*u,t,u).map(p).concat(Or(wl(o/f)*f,s,f).map(_)).concat(Or(wl(e/c)*c,n,c).filter(function(y){return Pt(y%u)>ht}).map(d)).concat(Or(wl(a/l)*l,r,l).filter(function(y){return Pt(y%f)>ht}).map(h))}return m.lines=function(){return v().map(function(y){return{type:"LineString",coordinates:y}})},m.outline=function(){return{type:"Polygon",coordinates:[p(i).concat(_(s).slice(1),p(t).reverse().slice(1),_(o).reverse().slice(1))]}},m.extent=function(y){return arguments.length?m.extentMajor(y).extentMinor(y):m.extentMinor()},m.extentMajor=function(y){return arguments.length?(i=+y[0][0],t=+y[1][0],o=+y[0][1],s=+y[1][1],i>t&&(y=i,i=t,t=y),o>s&&(y=o,o=s,s=y),m.precision(g)):[[i,o],[t,s]]},m.extentMinor=function(y){return arguments.length?(e=+y[0][0],n=+y[1][0],a=+y[0][1],r=+y[1][1],e>n&&(y=e,e=n,n=y),a>r&&(y=a,a=r,r=y),m.precision(g)):[[e,a],[n,r]]},m.step=function(y){return arguments.length?m.stepMajor(y).stepMinor(y):m.stepMinor()},m.stepMajor=function(y){return arguments.length?(u=+y[0],f=+y[1],m):[u,f]},m.stepMinor=function(y){return arguments.length?(c=+y[0],l=+y[1],m):[c,l]},m.precision=function(y){return arguments.length?(g=+y,d=lg(a,r,90),h=cg(e,n,g),p=lg(o,s,90),_=cg(i,t,g),m):g},m.extentMajor([[-180,-90+ht],[180,90-ht]]).extentMinor([[-180,-80-ht],[180,80+ht]])}function Ng(){return eS()()}function tS(){Gi.point=nS}function nS(n,e){Gi.point=Bg,kg=Qd=n,Ug=ef=e}function Bg(n,e){Kd.add(ef*n-Qd*e),Qd=n,ef=e}function iS(){Bg(kg,Ug)}function rS(n,e){n<Ra&&(Ra=n),n>Xs&&(Xs=n),e<kl&&(kl=e),e>Ul&&(Ul=e)}function Wr(n,e){tf+=n,nf+=e,++Bs}function ug(){Yn.point=aS}function aS(n,e){Yn.point=sS,Wr(_i=n,Si=e)}function sS(n,e){var t=n-_i,i=e-Si,r=Mi(t*t+i*i);Fl+=r*(_i+n)/2,Ol+=r*(Si+e)/2,Ta+=r,Wr(_i=n,Si=e)}function dg(){Yn.point=Wr}function oS(){Yn.point=cS}function lS(){zg(Fg,Og)}function cS(n,e){Yn.point=zg,Wr(Fg=_i=n,Og=Si=e)}function zg(n,e){var t=n-_i,i=e-Si,r=Mi(t*t+i*i);Fl+=r*(_i+n)/2,Ol+=r*(Si+e)/2,Ta+=r,r=Si*n-_i*e,rf+=r*(_i+n),af+=r*(Si+e),Fs+=r*3,Wr(_i=n,Si=e)}function Vg(n){this._context=n}function uS(n,e){Ys.point=Wg,Gg=Os=n,Hg=zs=e}function Wg(n,e){Os-=n,zs-=e,sf.add(Mi(Os*Os+zs*zs)),Os=n,zs=e}function qg(n){let e=1;this._+=n[0];for(let t=n.length;e<t;++e)this._+=arguments[e]+n[e]}function dS(n){let e=Math.floor(n);if(!(e>=0))throw new RangeError(`invalid digits: ${n}`);if(e>15)return qg;if(e!==fg){let t=10**e;fg=e,zl=function(r){let a=1;this._+=r[0];for(let s=r.length;a<s;++a)this._+=Math.round(arguments[a]*t)/t+r[a]}}return zl}function Js(n,e){let t=3,i=4.5,r,a;function s(o){return o&&(typeof i=="function"&&a.pointRadius(+i.apply(this,arguments)),Vr(o,r(a))),a.result()}return s.area=function(o){return Vr(o,r(Gi)),Gi.result()},s.measure=function(o){return Vr(o,r(Ys)),Ys.result()},s.bounds=function(o){return Vr(o,r(Bl)),Bl.result()},s.centroid=function(o){return Vr(o,r(Yn)),Yn.result()},s.projection=function(o){return arguments.length?(r=o==null?(n=null,$d):(n=o).stream,s):n},s.context=function(o){return arguments.length?(a=o==null?(e=null,new Vl(t)):new Vg(e=o),typeof i!="function"&&a.pointRadius(i),s):e},s.pointRadius=function(o){return arguments.length?(i=typeof o=="function"?o:(a.pointRadius(+o),+o),s):i},s.digits=function(o){if(!arguments.length)return t;if(o==null)t=null;else{let c=Math.floor(o);if(!(c>=0))throw new RangeError(`invalid digits: ${o}`);t=c}return e===null&&(a=new Vl(t)),s},s.projection(n).digits(t).context(e)}function cf(n){return function(e){var t=new of;for(var i in n)t[i]=n[i];return t.stream=e,t}}function of(){}function uf(n,e,t){var i=n.clipExtent&&n.clipExtent();return n.scale(150).translate([0,0]),i!=null&&n.clipExtent(null),Vr(t,n.stream(Bl)),e(Bl.result()),i!=null&&n.clipExtent(i),n}function Xg(n,e,t){return uf(n,function(i){var r=e[1][0]-e[0][0],a=e[1][1]-e[0][1],s=Math.min(r/(i[1][0]-i[0][0]),a/(i[1][1]-i[0][1])),o=+e[0][0]+(r-s*(i[1][0]+i[0][0]))/2,c=+e[0][1]+(a-s*(i[1][1]+i[0][1]))/2;n.scale(150*s).translate([o,c])},t)}function fS(n,e,t){return Xg(n,[[0,0],e],t)}function hS(n,e,t){return uf(n,function(i){var r=+e,a=r/(i[1][0]-i[0][0]),s=(r-a*(i[1][0]+i[0][0]))/2,o=-a*i[0][1];n.scale(150*a).translate([s,o])},t)}function pS(n,e,t){return uf(n,function(i){var r=+e,a=r/(i[1][1]-i[0][1]),s=-a*i[0][0],o=(r-a*(i[1][1]+i[0][1]))/2;n.scale(150*a).translate([s,o])},t)}function gg(n,e){return+e?xS(n,e):gS(n)}function gS(n){return cf({point:function(e,t){e=n(e,t),this.stream.point(e[0],e[1])}})}function xS(n,e){function t(i,r,a,s,o,c,l,u,f,d,h,p,_,g){var m=l-i,v=u-r,y=m*m+v*v;if(y>4*e&&_--){var S=s+d,T=o+h,M=c+p,x=Mi(S*S+T*T+M*M),b=bi(M/=x),N=Pt(Pt(M)-1)<ht||Pt(a-f)<ht?(a+f)/2:Gr(T,S),R=n(N,b),k=R[0],W=R[1],E=k-i,P=W-r,A=v*E-m*P;(A*A/y>e||Pt((m*E+v*P)/y-.5)>.3||s*d+o*h+c*p<mS)&&(t(i,r,a,s,o,c,k,W,N,S/=x,T/=x,M,_,g),g.point(k,W),t(k,W,N,S,T,M,l,u,f,d,h,p,_,g))}}return function(i){var r,a,s,o,c,l,u,f,d,h,p,_,g={point:m,lineStart:v,lineEnd:S,polygonStart:function(){i.polygonStart(),g.lineStart=T},polygonEnd:function(){i.polygonEnd(),g.lineStart=v}};function m(b,N){b=n(b,N),i.point(b[0],b[1])}function v(){f=NaN,g.point=y,i.lineStart()}function y(b,N){var R=Hr([b,N]),k=n(b,N);t(f,d,u,h,p,_,f=k[0],d=k[1],u=b,h=R[0],p=R[1],_=R[2],mg,i),i.point(f,d)}function S(){g.point=m,i.lineEnd()}function T(){v(),g.point=M,g.lineEnd=x}function M(b,N){y(r=b,N),a=f,s=d,o=h,c=p,l=_,g.point=y}function x(){t(f,d,u,h,p,_,a,s,r,o,c,l,mg,i),g.lineEnd=S,S()}return g}}function yS(n){return cf({point:function(e,t){var i=n(e,t);return this.stream.point(i[0],i[1])}})}function _S(n,e,t,i,r){function a(s,o){return s*=i,o*=r,[e+n*s,t-n*o]}return a.invert=function(s,o){return[(s-e)/n*i,(t-o)/n*r]},a}function xg(n,e,t,i,r,a){if(!a)return _S(n,e,t,i,r);var s=St(a),o=gt(a),c=s*n,l=o*n,u=s/n,f=o/n,d=(o*t-s*e)/n,h=(o*e+s*t)/n;function p(_,g){return _*=i,g*=r,[c*_-l*g+e,t-l*_-c*g]}return p.invert=function(_,g){return[i*(u*_-f*g+d),r*(h-f*_-u*g)]},p}function Yg(n){return SS(function(){return n})()}function SS(n){var e,t=150,i=480,r=250,a=0,s=0,o=0,c=0,l=0,u,f=0,d=1,h=1,p=null,_=og,g=null,m,v,y,S=$d,T=.5,M,x,b,N,R;function k(A){return b(A[0]*Kt,A[1]*Kt)}function W(A){return A=b.invert(A[0],A[1]),A&&[A[0]*Xn,A[1]*Xn]}k.stream=function(A){return N&&R===A?N:N=vS(yS(u)(_(M(S(R=A)))))},k.preclip=function(A){return arguments.length?(_=A,p=void 0,P()):_},k.postclip=function(A){return arguments.length?(S=A,g=m=v=y=null,P()):S},k.clipAngle=function(A){return arguments.length?(_=+A?$1(p=A*Kt):(p=null,og),P()):p*Xn},k.clipExtent=function(A){return arguments.length?(S=A==null?(g=m=v=y=null,$d):Q1(g=+A[0][0],m=+A[0][1],v=+A[1][0],y=+A[1][1]),P()):g==null?null:[[g,m],[v,y]]},k.scale=function(A){return arguments.length?(t=+A,E()):t},k.translate=function(A){return arguments.length?(i=+A[0],r=+A[1],E()):[i,r]},k.center=function(A){return arguments.length?(a=A[0]%360*Kt,s=A[1]%360*Kt,E()):[a*Xn,s*Xn]},k.rotate=function(A){return arguments.length?(o=A[0]%360*Kt,c=A[1]%360*Kt,l=A.length>2?A[2]%360*Kt:0,E()):[o*Xn,c*Xn,l*Xn]},k.angle=function(A){return arguments.length?(f=A%360*Kt,E()):f*Xn},k.reflectX=function(A){return arguments.length?(d=A?-1:1,E()):d<0},k.reflectY=function(A){return arguments.length?(h=A?-1:1,E()):h<0},k.precision=function(A){return arguments.length?(M=gg(x,T=A*A),P()):Mi(T)},k.fitExtent=function(A,B){return Xg(k,A,B)},k.fitSize=function(A,B){return fS(k,A,B)},k.fitWidth=function(A,B){return hS(k,A,B)},k.fitHeight=function(A,B){return pS(k,A,B)};function E(){var A=xg(t,0,0,d,h,f).apply(null,e(a,s)),B=xg(t,i-A[0],r-A[1],d,h,f);return u=H1(o,c,l),x=Jd(e,B),b=Jd(u,x),M=gg(x,T),P()}function P(){return N=R=null,k}return function(){return e=n.apply(this,arguments),k.invert=e.invert&&W,E()}}function Zg(n){return function(e,t){var i=St(e),r=St(t),a=n(i*r);return a===1/0?[2,0]:[a*r*gt(e),a*gt(t)]}}function js(n){return function(e,t){var i=Mi(e*e+t*t),r=n(i),a=gt(r),s=St(r);return[Gr(e*a,i*s),bi(i&&t*a/i)]}}function wS(n,e){return[n,_g(Sg((cn+e)/2))]}function lf(n,e){return[n,e]}function Jg(){return Yg(lf).scale(152.63)}function TS(n,e){var t=bi(Gl*gt(e)),i=t*t,r=i*i*i;return[n*St(t)/(Gl*(Gs+3*Hs*i+r*(7*Ws+9*qs*i))),t*(Gs+Hs*i+r*(Ws+qs*i))]}function ES(n,e){var t=St(e),i=St(n)*t;return[t*gt(n)/i,gt(e)/i]}function CS(n,e){var t=e*e,i=t*t;return[n*(.8707-.131979*t+i*(-.013791+i*(.003971*t-.001529*i))),e*(1.007226+t*(.015085+i*(-.044475+.028874*t-.005916*i)))]}function jg(n,e){return[St(e)*gt(n),gt(e)]}function $g(){return Yg(jg).scale(249.5).clipAngle(90+ht)}function RS(n,e){var t=St(e),i=1+St(n)*t;return[t*gt(n)/i,gt(e)/i]}function PS(n,e){return[_g(Sg((cn+e)/2)),-n]}var ht,vg,Mt,cn,Pl,Pn,Xn,Kt,Pt,Zs,Gr,St,wl,yg,_g,gt,U1,Mi,Sg,Jm,jm,Ll,Km,Mg,wg,qd,Xd,Yd,Hi,Vt,Rn,Yt,kn,zr,Tg,Eg,Ea,Vs,fr,Wi,Vi,og,Us,Cl,$d,Gd,Kd,kg,Ug,Qd,ef,Gi,Ra,kl,Xs,Ul,Bl,tf,nf,Bs,Fl,Ol,Ta,rf,af,Fs,Fg,Og,_i,Si,Yn,sf,Hd,Gg,Hg,Os,zs,Ys,fg,zl,hg,pg,Vl,mg,mS,vS,bS,MS,Gs,Hs,Ws,qs,Gl,AS,df=me(()=>{Zm();ht=1e-6,vg=1e-12,Mt=Math.PI,cn=Mt/2,Pl=Mt/4,Pn=Mt*2,Xn=180/Mt,Kt=Mt/180,Pt=Math.abs,Zs=Math.atan,Gr=Math.atan2,St=Math.cos,wl=Math.ceil,yg=Math.exp,_g=Math.log,gt=Math.sin,U1=Math.sign||function(n){return n>0?1:n<0?-1:0},Mi=Math.sqrt,Sg=Math.tan;Jm={Feature:function(n,e){Il(n.geometry,e)},FeatureCollection:function(n,e){for(var t=n.features,i=-1,r=t.length;++i<r;)Il(t[i].geometry,e)}},jm={Sphere:function(n,e){e.sphere()},Point:function(n,e){n=n.coordinates,e.point(n[0],n[1],n[2])},MultiPoint:function(n,e){for(var t=n.coordinates,i=-1,r=t.length;++i<r;)n=t[i],e.point(n[0],n[1],n[2])},LineString:function(n,e){Wd(n.coordinates,e,0)},MultiLineString:function(n,e){for(var t=n.coordinates,i=-1,r=t.length;++i<r;)Wd(t[i],e,0)},Polygon:function(n,e){$m(n.coordinates,e)},MultiPolygon:function(n,e){for(var t=n.coordinates,i=-1,r=t.length;++i<r;)$m(t[i],e)},GeometryCollection:function(n,e){for(var t=n.geometries,i=-1,r=t.length;++i<r;)Il(t[i],e)}};Ll=new Cn,Km=new Cn,Hi={point:un,lineStart:un,lineEnd:un,polygonStart:function(){Ll=new Cn,Hi.lineStart=B1,Hi.lineEnd=F1},polygonEnd:function(){var n=+Ll;Km.add(n<0?Pn+n:n),this.lineStart=this.lineEnd=this.point=un},sphere:function(){Km.add(Pn)}};Vi={point:Zd,lineStart:Qm,lineEnd:eg,polygonStart:function(){Vi.point=Rg,Vi.lineStart=z1,Vi.lineEnd=V1,Vs=new Cn,Hi.polygonStart()},polygonEnd:function(){Hi.polygonEnd(),Vi.point=Zd,Vi.lineStart=Qm,Vi.lineEnd=eg,Ll<0?(Vt=-(Yt=180),Rn=-(kn=90)):Vs>ht?kn=90:Vs<-ht&&(Rn=-90),Wi[0]=Vt,Wi[1]=Yt},sphere:function(){Vt=-(Yt=180),Rn=-(kn=90)}};jd.invert=jd;og=Dg(function(){return!0},Z1,j1,[-Mt,-cn]);Us=1e9,Cl=-Us;$d=n=>n,Gd=new Cn,Kd=new Cn,Gi={point:un,lineStart:un,lineEnd:un,polygonStart:function(){Gi.lineStart=tS,Gi.lineEnd=iS},polygonEnd:function(){Gi.lineStart=Gi.lineEnd=Gi.point=un,Gd.add(Pt(Kd)),Kd=new Cn},result:function(){var n=Gd/2;return Gd=new Cn,n}};Ra=1/0,kl=Ra,Xs=-Ra,Ul=Xs,Bl={point:rS,lineStart:un,lineEnd:un,polygonStart:un,polygonEnd:un,result:function(){var n=[[Ra,kl],[Xs,Ul]];return Xs=Ul=-(kl=Ra=1/0),n}};tf=0,nf=0,Bs=0,Fl=0,Ol=0,Ta=0,rf=0,af=0,Fs=0,Yn={point:Wr,lineStart:ug,lineEnd:dg,polygonStart:function(){Yn.lineStart=oS,Yn.lineEnd=lS},polygonEnd:function(){Yn.point=Wr,Yn.lineStart=ug,Yn.lineEnd=dg},result:function(){var n=Fs?[rf/Fs,af/Fs]:Ta?[Fl/Ta,Ol/Ta]:Bs?[tf/Bs,nf/Bs]:[NaN,NaN];return tf=nf=Bs=Fl=Ol=Ta=rf=af=Fs=0,n}};Vg.prototype={_radius:4.5,pointRadius:function(n){return this._radius=n,this},polygonStart:function(){this._line=0},polygonEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){this._line===0&&this._context.closePath(),this._point=NaN},point:function(n,e){switch(this._point){case 0:{this._context.moveTo(n,e),this._point=1;break}case 1:{this._context.lineTo(n,e);break}default:{this._context.moveTo(n+this._radius,e),this._context.arc(n,e,this._radius,0,Pn);break}}},result:un};sf=new Cn,Ys={point:un,lineStart:function(){Ys.point=uS},lineEnd:function(){Hd&&Wg(Gg,Hg),Ys.point=un},polygonStart:function(){Hd=!0},polygonEnd:function(){Hd=null},result:function(){var n=+sf;return sf=new Cn,n}};Vl=class{constructor(e){this._append=e==null?qg:dS(e),this._radius=4.5,this._=""}pointRadius(e){return this._radius=+e,this}polygonStart(){this._line=0}polygonEnd(){this._line=NaN}lineStart(){this._point=0}lineEnd(){this._line===0&&(this._+="Z"),this._point=NaN}point(e,t){switch(this._point){case 0:{this._append`M${e},${t}`,this._point=1;break}case 1:{this._append`L${e},${t}`;break}default:{if(this._append`M${e},${t}`,this._radius!==hg||this._append!==zl){let i=this._radius,r=this._;this._="",this._append`m0,${i}a${i},${i} 0 1,1 0,${-2*i}a${i},${i} 0 1,1 0,${2*i}z`,hg=i,zl=this._append,pg=this._,this._=r}this._+=pg;break}}}result(){let e=this._;return this._="",e.length?e:null}};of.prototype={constructor:of,point:function(n,e){this.stream.point(n,e)},sphere:function(){this.stream.sphere()},lineStart:function(){this.stream.lineStart()},lineEnd:function(){this.stream.lineEnd()},polygonStart:function(){this.stream.polygonStart()},polygonEnd:function(){this.stream.polygonEnd()}};mg=16,mS=St(30*Kt);vS=cf({point:function(n,e){this.stream.point(n*Kt,e*Kt)}});bS=Zg(function(n){return Mi(2/(1+n))});bS.invert=js(function(n){return 2*bi(n/2)});MS=Zg(function(n){return(n=bg(n))&&n/gt(n)});MS.invert=js(function(n){return n});wS.invert=function(n,e){return[n,2*Zs(yg(e))-cn]};lf.invert=lf;Gs=1.340264,Hs=-.081106,Ws=893e-6,qs=.003796,Gl=Mi(3)/2,AS=12;TS.invert=function(n,e){for(var t=e,i=t*t,r=i*i*i,a=0,s,o,c;a<AS&&(o=t*(Gs+Hs*i+r*(Ws+qs*i))-e,c=Gs+3*Hs*i+r*(7*Ws+9*qs*i),t-=s=o/c,i=t*t,r=i*i*i,!(Pt(s)<vg));++a);return[Gl*n*(Gs+3*Hs*i+r*(7*Ws+9*qs*i))/St(t),bi(gt(t)/Gl)]};ES.invert=js(Zs);CS.invert=function(n,e){var t=e,i=25,r;do{var a=t*t,s=a*a;t-=r=(t*(1.007226+a*(.015085+s*(-.044475+.028874*a-.005916*s)))-e)/(1.007226+a*(.015085*3+s*(-.044475*7+.028874*9*a-.005916*11*s)))}while(Pt(r)>ht&&--i>0);return[n/(.8707+(a=t*t)*(-.131979+a*(-.013791+a*a*a*(.003971-.001529*a)))),t]};jg.invert=js(bi);RS.invert=js(function(n){return 2*Zs(n)});PS.invert=function(n,e){return[-e,2*Zs(yg(n))-cn]}});function ff(n){return n}var hf=me(()=>{});function Hl(n){if(n==null)return ff;var e,t,i=n.scale[0],r=n.scale[1],a=n.translate[0],s=n.translate[1];return function(o,c){c||(e=t=0);var l=2,u=o.length,f=new Array(u);for(f[0]=(e+=o[0])*i+a,f[1]=(t+=o[1])*r+s;l<u;)f[l]=o[l],++l;return f}}var Wl=me(()=>{hf()});var pf=me(()=>{Wl()});function Kg(n,e){for(var t,i=n.length,r=i-e;r<--i;)t=n[r],n[r++]=n[i],n[i]=t}var Qg=me(()=>{});function $s(n,e){return typeof e=="string"&&(e=n.objects[e]),e.type==="GeometryCollection"?{type:"FeatureCollection",features:e.geometries.map(function(t){return e0(n,t)})}:e0(n,e)}function e0(n,e){var t=e.id,i=e.bbox,r=e.properties==null?{}:e.properties,a=mf(n,e);return t==null&&i==null?{type:"Feature",properties:r,geometry:a}:i==null?{type:"Feature",id:t,properties:r,geometry:a}:{type:"Feature",id:t,bbox:i,properties:r,geometry:a}}function mf(n,e){var t=Hl(n.transform),i=n.arcs;function r(u,f){f.length&&f.pop();for(var d=i[u<0?~u:u],h=0,p=d.length;h<p;++h)f.push(t(d[h],h));u<0&&Kg(f,p)}function a(u){return t(u)}function s(u){for(var f=[],d=0,h=u.length;d<h;++d)r(u[d],f);return f.length<2&&f.push(f[0]),f}function o(u){for(var f=s(u);f.length<4;)f.push(f[0]);return f}function c(u){return u.map(o)}function l(u){var f=u.type,d;switch(f){case"GeometryCollection":return{type:f,geometries:u.geometries.map(l)};case"Point":d=a(u.coordinates);break;case"MultiPoint":d=u.coordinates.map(a);break;case"LineString":d=s(u.arcs);break;case"MultiLineString":d=u.arcs.map(s);break;case"Polygon":d=c(u.arcs);break;case"MultiPolygon":d=u.arcs.map(c);break;default:return null}return{type:f,coordinates:d}}return l(e)}var ql=me(()=>{Qg();Wl()});var gf=me(()=>{});var t0=me(()=>{ql();gf()});var n0=me(()=>{ql();gf()});var i0=me(()=>{});var r0=me(()=>{i0()});var xf=me(()=>{hf()});var a0=me(()=>{pf();xf()});var vf=me(()=>{pf();ql();t0();n0();r0();a0();Wl();xf()});var Xl,s0=me(()=>{Xl={AW:["Aruba","Americas","533",12.5,-69.96666666],AF:["Afghanistan","Asia","004",33,65],AO:["Angola","Africa","024",-12.5,18.5],AI:["Anguilla","Americas","660",18.25,-63.16666666],AX:["\xC5land Islands","Europe","248",60.116667,19.9],AL:["Albania","Europe","008",41,20],AD:["Andorra","Europe","020",42.5,1.5],AE:["United Arab Emirates","Asia","784",24,54],AR:["Argentina","Americas","032",-34,-64],AM:["Armenia","Asia","051",40,45],AS:["American Samoa","Oceania","016",-14.33333333,-170],AQ:["Antarctica","Antarctic","010",-90,0],TF:["French Southern and Antarctic Lands","Antarctic","260",-49.25,69.167],AG:["Antigua and Barbuda","Americas","028",17.05,-61.8],AU:["Australia","Oceania","036",-27,133],AT:["Austria","Europe","040",47.33333333,13.33333333],AZ:["Azerbaijan","Asia","031",40.5,47.5],BI:["Burundi","Africa","108",-3.5,30],BE:["Belgium","Europe","056",50.83333333,4],BJ:["Benin","Africa","204",9.5,2.25],BF:["Burkina Faso","Africa","854",13,-2],BD:["Bangladesh","Asia","050",24,90],BG:["Bulgaria","Europe","100",43,25],BH:["Bahrain","Asia","048",26,50.55],BS:["Bahamas","Americas","044",24.25,-76],BA:["Bosnia and Herzegovina","Europe","070",44,18],BL:["Saint Barth\xE9lemy","Americas","652",18.5,-63.41666666],SH:["Saint Helena, Ascension and Tristan da Cunha","Africa","654",-15.95,-5.72],BY:["Belarus","Europe","112",53,28],BZ:["Belize","Americas","084",17.25,-88.75],BM:["Bermuda","Americas","060",32.33333333,-64.75],BO:["Bolivia","Americas","068",-17,-65],BQ:["Caribbean Netherlands","Americas","535",12.18,-68.25],BR:["Brazil","Americas","076",-10,-55],BB:["Barbados","Americas","052",13.16666666,-59.53333333],BN:["Brunei","Asia","096",4.5,114.66666666],BT:["Bhutan","Asia","064",27.5,90.5],BV:["Bouvet Island","Antarctic","074",-54.43333333,3.4],BW:["Botswana","Africa","072",-22,24],CF:["Central African Republic","Africa","140",7,21],CA:["Canada","Americas","124",60,-95],CC:["Cocos (Keeling) Islands","Oceania","166",-12.5,96.83333333],CH:["Switzerland","Europe","756",47,8],CL:["Chile","Americas","152",-30,-71],CN:["China","Asia","156",35,105],CI:["Ivory Coast","Africa","384",8,-5],CM:["Cameroon","Africa","120",6,12],CD:["DR Congo","Africa","180",0,25],CG:["Republic of the Congo","Africa","178",-1,15],CK:["Cook Islands","Oceania","184",-21.23333333,-159.76666666],CO:["Colombia","Americas","170",4,-72],KM:["Comoros","Africa","174",-12.16666666,44.25],CV:["Cape Verde","Africa","132",16,-24],CR:["Costa Rica","Americas","188",10,-84],CU:["Cuba","Americas","192",21.5,-80],CW:["Cura\xE7ao","Americas","531",12.116667,-68.933333],CX:["Christmas Island","Oceania","162",-10.5,105.66666666],KY:["Cayman Islands","Americas","136",19.5,-80.5],CY:["Cyprus","Europe","196",35,33],CZ:["Czechia","Europe","203",49.75,15.5],DE:["Germany","Europe","276",51,9],DJ:["Djibouti","Africa","262",11.5,43],DM:["Dominica","Americas","212",15.41666666,-61.33333333],DK:["Denmark","Europe","208",56,10],DO:["Dominican Republic","Americas","214",19,-70.66666666],DZ:["Algeria","Africa","012",28,3],EC:["Ecuador","Americas","218",-2,-77.5],EG:["Egypt","Africa","818",27,30],ER:["Eritrea","Africa","232",15,39],EH:["Western Sahara","Africa","732",24.5,-13],ES:["Spain","Europe","724",40,-4],EE:["Estonia","Europe","233",59,26],ET:["Ethiopia","Africa","231",8,38],FI:["Finland","Europe","246",64,26],FJ:["Fiji","Oceania","242",-18,175],FK:["Falkland Islands","Americas","238",-51.75,-59],FR:["France","Europe","250",46,2],FO:["Faroe Islands","Europe","234",62,-7],FM:["Micronesia","Oceania","583",6.91666666,158.25],GA:["Gabon","Africa","266",-1,11.75],GB:["United Kingdom","Europe","826",54,-2],GE:["Georgia","Asia","268",42,43.5],GG:["Guernsey","Europe","831",49.46666666,-2.58333333],GH:["Ghana","Africa","288",8,-2],GI:["Gibraltar","Europe","292",36.13333333,-5.35],GN:["Guinea","Africa","324",11,-10],GP:["Guadeloupe","Americas","312",16.25,-61.583333],GM:["Gambia","Africa","270",13.46666666,-16.56666666],GW:["Guinea-Bissau","Africa","624",12,-15],GQ:["Equatorial Guinea","Africa","226",2,10],GR:["Greece","Europe","300",39,22],GD:["Grenada","Americas","308",12.11666666,-61.66666666],GL:["Greenland","Americas","304",72,-40],GT:["Guatemala","Americas","320",15.5,-90.25],GF:["French Guiana","Americas","254",4,-53],GU:["Guam","Oceania","316",13.46666666,144.78333333],GY:["Guyana","Americas","328",5,-59],HK:["Hong Kong","Asia","344",22.267,114.188],HM:["Heard Island and McDonald Islands","Antarctic","334",-53.1,72.51666666],HN:["Honduras","Americas","340",15,-86.5],HR:["Croatia","Europe","191",45.16666666,15.5],HT:["Haiti","Americas","332",19,-72.41666666],HU:["Hungary","Europe","348",47,20],ID:["Indonesia","Asia","360",-5,120],IM:["Isle of Man","Europe","833",54.25,-4.5],IN:["India","Asia","356",20,77],IO:["British Indian Ocean Territory","Africa","086",-6,71.5],IE:["Ireland","Europe","372",53,-8],IR:["Iran","Asia","364",32,53],IQ:["Iraq","Asia","368",33,44],IS:["Iceland","Europe","352",65,-18],IL:["Israel","Asia","376",31.47,35.13],IT:["Italy","Europe","380",42.83333333,12.83333333],JM:["Jamaica","Americas","388",18.25,-77.5],JE:["Jersey","Europe","832",49.25,-2.16666666],JO:["Jordan","Asia","400",31,36],JP:["Japan","Asia","392",36,138],KZ:["Kazakhstan","Asia","398",48,68],KE:["Kenya","Africa","404",1,38],KG:["Kyrgyzstan","Asia","417",41,75],KH:["Cambodia","Asia","116",13,105],KI:["Kiribati","Oceania","296",1.41666666,173],KN:["Saint Kitts and Nevis","Americas","659",17.33333333,-62.75],KR:["South Korea","Asia","410",37,127.5],XK:["Kosovo","Europe","",42.666667,21.166667],KW:["Kuwait","Asia","414",29.5,45.75],LA:["Laos","Asia","418",18,105],LB:["Lebanon","Asia","422",33.83333333,35.83333333],LR:["Liberia","Africa","430",6.5,-9.5],LY:["Libya","Africa","434",25,17],LC:["Saint Lucia","Americas","662",13.88333333,-60.96666666],LI:["Liechtenstein","Europe","438",47.26666666,9.53333333],LK:["Sri Lanka","Asia","144",7,81],LS:["Lesotho","Africa","426",-29.5,28.5],LT:["Lithuania","Europe","440",56,24],LU:["Luxembourg","Europe","442",49.75,6.16666666],LV:["Latvia","Europe","428",57,25],MO:["Macau","Asia","446",22.16666666,113.55],MF:["Saint Martin","Americas","663",18.08333333,-63.95],MA:["Morocco","Africa","504",32,-5],MC:["Monaco","Europe","492",43.73333333,7.4],MD:["Moldova","Europe","498",47,29],MG:["Madagascar","Africa","450",-20,47],MV:["Maldives","Asia","462",3.25,73],MX:["Mexico","Americas","484",23,-102],MH:["Marshall Islands","Oceania","584",9,168],MK:["North Macedonia","Europe","807",41.83333333,22],ML:["Mali","Africa","466",17,-4],MT:["Malta","Europe","470",35.83333333,14.58333333],MM:["Myanmar","Asia","104",22,98],ME:["Montenegro","Europe","499",42.5,19.3],MN:["Mongolia","Asia","496",46,105],MP:["Northern Mariana Islands","Oceania","580",15.2,145.75],MZ:["Mozambique","Africa","508",-18.25,35],MR:["Mauritania","Africa","478",20,-12],MS:["Montserrat","Americas","500",16.75,-62.2],MQ:["Martinique","Americas","474",14.666667,-61],MU:["Mauritius","Africa","480",-20.28333333,57.55],MW:["Malawi","Africa","454",-13.5,34],MY:["Malaysia","Asia","458",2.5,112.5],YT:["Mayotte","Africa","175",-12.83333333,45.16666666],NA:["Namibia","Africa","516",-22,17],NC:["New Caledonia","Oceania","540",-21.5,165.5],NE:["Niger","Africa","562",16,8],NF:["Norfolk Island","Oceania","574",-29.03333333,167.95],NG:["Nigeria","Africa","566",10,8],NI:["Nicaragua","Americas","558",13,-85],NU:["Niue","Oceania","570",-19.03333333,-169.86666666],NL:["Netherlands","Europe","528",52.5,5.75],NO:["Norway","Europe","578",62,10],NP:["Nepal","Asia","524",28,84],NR:["Nauru","Oceania","520",-.53333333,166.91666666],NZ:["New Zealand","Oceania","554",-41,174],OM:["Oman","Asia","512",21,57],PK:["Pakistan","Asia","586",30,70],PA:["Panama","Americas","591",9,-80],PN:["Pitcairn Islands","Oceania","612",-25.06666666,-130.1],PE:["Peru","Americas","604",-10,-76],PH:["Philippines","Asia","608",13,122],PW:["Palau","Oceania","585",7.5,134.5],PG:["Papua New Guinea","Oceania","598",-6,147],PL:["Poland","Europe","616",52,20],PR:["Puerto Rico","Americas","630",18.25,-66.5],KP:["North Korea","Asia","408",40,127],PT:["Portugal","Europe","620",39.5,-8],PY:["Paraguay","Americas","600",-23,-58],PS:["Palestine","Asia","275",31.9,35.2],PF:["French Polynesia","Oceania","258",-15,-140],QA:["Qatar","Asia","634",25.5,51.25],RE:["R\xE9union","Africa","638",-21.15,55.5],RO:["Romania","Europe","642",46,25],RU:["Russia","Europe","643",60,100],RW:["Rwanda","Africa","646",-2,30],SA:["Saudi Arabia","Asia","682",25,45],SD:["Sudan","Africa","729",15,30],SN:["Senegal","Africa","686",14,-14],SG:["Singapore","Asia","702",1.36666666,103.8],GS:["South Georgia","Antarctic","239",-54.5,-37],SJ:["Svalbard and Jan Mayen","Europe","744",78,20],SB:["Solomon Islands","Oceania","090",-8,159],SL:["Sierra Leone","Africa","694",8.5,-11.5],SV:["El Salvador","Americas","222",13.83333333,-88.91666666],SM:["San Marino","Europe","674",43.76666666,12.41666666],SO:["Somalia","Africa","706",10,49],PM:["Saint Pierre and Miquelon","Americas","666",46.83333333,-56.33333333],RS:["Serbia","Europe","688",44,21],SS:["South Sudan","Africa","728",7,30],ST:["S\xE3o Tom\xE9 and Pr\xEDncipe","Africa","678",1,7],SR:["Suriname","Americas","740",4,-56],SK:["Slovakia","Europe","703",48.66666666,19.5],SI:["Slovenia","Europe","705",46.11666666,14.81666666],SE:["Sweden","Europe","752",62,15],SZ:["Eswatini","Africa","748",-26.5,31.5],SX:["Sint Maarten","Americas","534",18.033333,-63.05],SC:["Seychelles","Africa","690",-4.58333333,55.66666666],SY:["Syria","Asia","760",35,38],TC:["Turks and Caicos Islands","Americas","796",21.75,-71.58333333],TD:["Chad","Africa","148",15,19],TG:["Togo","Africa","768",8,1.16666666],TH:["Thailand","Asia","764",15,100],TJ:["Tajikistan","Asia","762",39,71],TK:["Tokelau","Oceania","772",-9,-172],TM:["Turkmenistan","Asia","795",40,60],TL:["Timor-Leste","Asia","626",-8.83333333,125.91666666],TO:["Tonga","Oceania","776",-20,-175],TT:["Trinidad and Tobago","Americas","780",11,-61],TN:["Tunisia","Africa","788",34,9],TR:["T\xFCrkiye","Asia","792",39,35],TV:["Tuvalu","Oceania","798",-8,178],TW:["Taiwan","Asia","158",23.5,121],TZ:["Tanzania","Africa","834",-6,35],UG:["Uganda","Africa","800",1,32],UA:["Ukraine","Europe","804",49,32],UM:["United States Minor Outlying Islands","Americas","581",19.3,166.633333],UY:["Uruguay","Americas","858",-33,-56],US:["United States","Americas","840",38,-97],UZ:["Uzbekistan","Asia","860",41,64],VA:["Vatican City","Europe","336",41.9,12.45],VC:["Saint Vincent and the Grenadines","Americas","670",13.25,-61.2],VE:["Venezuela","Americas","862",8,-66],VG:["British Virgin Islands","Americas","092",18.431383,-64.62305],VI:["United States Virgin Islands","Americas","850",18.35,-64.933333],VN:["Vietnam","Asia","704",16.16666666,107.83333333],VU:["Vanuatu","Oceania","548",-16,167],WF:["Wallis and Futuna","Oceania","876",-13.3,-176.2],WS:["Samoa","Oceania","882",-13.58333333,-172.33333333],YE:["Yemen","Asia","887",15,48],ZA:["South Africa","Africa","710",-29,24],ZM:["Zambia","Africa","894",-15,30],ZW:["Zimbabwe","Africa","716",-20,30]}});function Zl(n,e=Date.now()){let t=n.filter(l=>qr(l,7,e)),i=t.length,r=new Set(t.flatMap(l=>l.c)).size,a=t.filter(l=>l.money||l.recordCount>0).length,s=t.filter(l=>/disruption|ransomware|theft|destruction/i.test(l.cat)).length,o=[Math.min(40,4*i),Math.min(25,5*r),Math.min(20,s*5),Math.min(15,a*5)],c=o.reduce((l,u)=>l+u,0);return{week:t,places:r,factors:o,score:c,label:["Minimal","Guarded","Elevated","Severe","Critical"][Math.max(0,Math.ceil(c/20)-1)],single:t.filter(l=>l.reports?.length===1).length}}function Ks(n){let e={B_maha:{returned:["INR",392e5],frozen:["INR",17e7]},B_banpara:{transferred:["BRL",8494558]},E842:{stolen:["USD",81e6]},E1144:{stolen:["USD",135e5]}};return{...n.money?{reported:n.money}:{},...e[n.id],...n.amount}}function qi(n){let e={reported:{},stolen:{},returned:{},transferred:{},frozen:{},records:0},t=new Set;for(let i of n)if(!(i.id&&t.has(i.id))){t.add(i.id);for(let[r,a]of Object.entries(Ks(i))){if(!Object.hasOwn(e,r)||r==="records"||!Array.isArray(a))continue;let[s,o]=a;/^[A-Z]{3}$/.test(s)&&Number.isFinite(o)&&o>0&&(e[r][s]=(e[r][s]||0)+o)}Number.isSafeInteger(i.recordCount)&&i.recordCount>0&&(e.records+=i.recordCount)}return e}function o0(n,e,t,i=[]){let r=Yl(e),a=/24 hours|today|last day/.test(r)?1:/week|7 days/.test(r)?7:/month|30 days/.test(r)?30:0,s=r.match(/\b(?:19|20)\d\d\b/)?.[0],o=/loss|lost|cost|stole|stolen|amount|financial damage|recover|money/.test(r),c=/actor|group|who |gang|responsib/.test(r),l=new Set(r.split(" ").filter(m=>m.length>=3&&!/^(and|the|are|for|was|what|who|how|were|did|bank|banks|this|has|have|can|with|about|from|that|which|its|any|there|most|new|reported|attack|attacks|incident|incidents|hack|hacked|data|breach|national|central|largest|united|group|latest|news|recent|their|loss|why|where|when|these|them|country|financial|corporation|customers)$/.test(m))),u=m=>[m.org,At(m),...m.c.map(v=>t[v]?.[0]),...m.aliases||[]].some(v=>v&&Yl(v).split(" ").some(y=>l.has(y))),f=n.filter(m=>m.org&&m.org!=="Not available"&&r.includes(Yl(m.org))),d=f.length?f:n.filter(u),p=(d.length?d:i.length&&!a&&!s&&!/all banks|worldwide|global/.test(r)?n.filter(m=>i.includes(m.id)):n).filter(m=>(!a||qr(m,a))&&(!s||Lt(m)?.startsWith(s))).sort(Mn);if(!d.length&&(!i.length||a||s||/worldwide|global/.test(r))){o&&(p=p.filter(m=>m.money||m.loss||["E842","E1144"].includes(m.id))),c&&(p=p.filter(m=>At(m))),/\bai\b|artificial intelligence/.test(r)&&(p=p.filter(m=>m.ai));for(let m of["ransomware","ddos","data breach"])r.includes(m)&&(p=p.filter(v=>Yl(v.cat+" "+v.title+" "+v.impact).includes(m)))}o&&p.sort((m,v)=>+!!(v.money||["E842","E1144"].includes(v.id))-+!!(m.money||["E842","E1144"].includes(m.id)));let _=qi(p),g=p.length+" matching bank incident"+(p.length===1?"":"s")+(a?" in the last "+a+" day"+(a>1?"s":""):s?" in "+s:"")+".";if(o&&(g+=" Reported estimates \xB7 "+ri(_.reported)+". Documented theft \xB7 "+ri(_.stolen)+". Documented returns \xB7 "+ri(_.returned)+"."),/countr/.test(r)){let m={};for(let v of p)for(let y of v.c)if(o){let S=qi([v]);for(let[T,M]of Object.entries({...S.reported,...S.stolen}))m[T]??={},m[T][y]=(m[T][y]||0)+M}else m.incidents??={},m.incidents[y]=(m.incidents[y]||0)+1;for(let[v,y]of Object.entries(m)){let[S,T]=Object.entries(y).sort((M,x)=>x[1]-M[1])[0];g+=" "+t[S][0]+" leads \xB7 "+T.toLocaleString("en-US")+" "+v+"."}}return p.length||(g="No matching bank reports in the available coverage. Try another institution or a wider period."),{intro:g,found:p}}var kS,yf,At,Lt,Xi,Mn,qr,ri,Yl,Yi=me(()=>{kS={E3585:"LockBit",E2773:"LockBit",E2253:"LockBit",E2422:"BlackCat",E2291:"Anonymous Sudan",E2151:"Anonymous Sudan",E2015:"NB65",E1753:"IT Army of Ukraine",E1818:"IT Army of Ukraine",E1653:"IT Army of Ukraine",E1945:"NoName057(16)",E2297:"NoName057(16)",E1056:"Lazarus",E842:"Lazarus",E911:"Lazarus",E817:"Lazarus",E752:"Lazarus",E1134:"APT38",E769:"Monte Melkonian Cyber Army",E902:"Monte Melkonian Cyber Army",E4079:"Near2tlg",B_sepah:"Predatory Sparrow"},yf={BlackCat:"ALPHV",Lazarus:"HIDDEN COBRA (overlapping designation)","Monte Melkonian Cyber Army":"MMCA"},At=n=>kS[n.id]||n.group||"",Lt=n=>n.reports?.at(-1)?.date||n.date,Xi=n=>n.reports?.[0]?.link||n.links?.find(e=>e.startsWith("https://"))||"https://zenodo.org/records/14965395",Mn=(n,e)=>(Lt(e)||"").localeCompare(Lt(n)||""),qr=(n,e,t=Date.now())=>{let i=t-Date.parse(Lt(n));return i>=0&&i<e*864e5};ri=n=>Object.entries(n).map(([e,t])=>e+" "+t.toLocaleString("en-US")).join(" \xB7 ")||"Unknown",Yl=n=>String(n||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim()});function US(){return Jl||(Jl=fetch("/world.json",{signal:AbortSignal.timeout(8e3)}).then(n=>n.json()).then(n=>$s(n,n.objects.countries).features).catch(()=>(Jl=null,[]))),Jl}async function f0(n,e,t,i,r){let a=await US(),[,,,s=15,o=12]=Xl[e.c[0]]||[],c=$g().rotate([-o,-s]).translate([0,0]).scale(r),l=Js(c,n);n.save(),n.translate(t,i);function u(p,_,g=0){n.beginPath(),n.arc(0,0,p,0,Math.PI*2),g?(n.lineWidth=g,n.strokeStyle=_,n.stroke()):(n.fillStyle=_,n.fill())}let f=n.createRadialGradient(0,0,0,0,0,r*1.26);f.addColorStop(0,"#16d77a44"),f.addColorStop(.78,"#24d58f38"),f.addColorStop(1,"#16a56700"),u(r*1.26,f),u(r*1.13,"#38ffa92c",1.2),u(r,"#06201c");let d=e.c.map(p=>Xl[p]?.[2]).filter(Boolean);for(let p of a){let _=p.id&&d.includes(p.id)||e.c.includes({Kosovo:"XK",France:"FR",Norway:"NO"}[p.properties.name]);n.beginPath(),l(p),n.fillStyle=_?"#61ffb4":"#10503d",n.fill(),n.strokeStyle=_?"#d4ffe9":"#439679",n.lineWidth=_?1.9:.95,n.stroke()}n.beginPath(),l(Ng()),n.strokeStyle="#91ffca33",n.lineWidth=.8,n.stroke();let h=n.createRadialGradient(-r*.32,-r*.32,0,0,0,r);h.addColorStop(0,"#33f2ae16"),h.addColorStop(.54,"#0225190a"),h.addColorStop(.95,"#000908be"),h.addColorStop(1,"#0bc58223"),u(r,h),u(r,"#85ffcf95",1.8),a.length&&Xl[e.c[0]]&&(u(r*.13,"#a0ffbe66",1.7),u(r*.072,"#c9ffe4",2.4),u(r*.035,"#002516"),u(r*.019,"#cdffe4")),n.restore()}function Sf(n,e,t,i){let r=[],a="";for(let s of e.trim().split(/\s+/)){let o=a?a+" "+s:s;if(n.measureText(o).width<=t){a=o;continue}a&&r.push(a),a="";for(let c of s)n.measureText(a+c).width>t&&(r.push(a),a=""),a+=c}if(a&&r.push(a),r.length>i){let s=Array.from(r[i-1]);for(;s.length&&n.measureText(s.join("")+"\u2026").width>t;)s.pop();r[i-1]=s.join("")+"\u2026"}return r.slice(0,i)}async function BS(n,e,t){n.width=1600,n.height=900;let i=n.getContext("2d"),r=i.createLinearGradient(0,0,1570,890);r.addColorStop(0,"#0a2b23"),r.addColorStop(.5,"#041411"),r.addColorStop(1,"#071d17"),i.fillStyle=r,i.fillRect(0,0,1600,900),i.fillStyle="#8dffc620";for(let h=25;h<1600;h+=24)for(let p=22;p<900;p+=24)i.fillRect(h,p,2,2);await Promise.all([document.fonts.ready,f0(i,e,1250,438,266)]);let a="#73ffb4",s="#edfff7",o="#add2c3";function c(h,p,_,g,m=s,v=!1,y=1460,S=600){i.fillStyle=m,i.font=v?"500 "+g+"px Plex,monospace":S+" "+g+"px Space,sans-serif",i.fillText(Sf(i,h,y,1)[0]||"",p,_)}i.fillStyle=a,i.fillRect(74,64,9,42),c("Bankrupt.exe",105,101,46),c("BANK INCIDENT    /    "+e.id,969,94,25,a,!0,552),i.fillStyle="#5ccb9959",i.fillRect(74,145,1450,2),i.fillRect(74,751,1450,2),c(t(e).toUpperCase(),74,237,30,a,!0,802);let l=Pa(e),u=92,f;do{if(i.font="700 "+u+"px Space,sans-serif",f=Sf(i,l,811,9),f.length<=2||u<=48)break;u-=4}while(!0);Sf(i,l,811,2).forEach((h,p)=>c(h,70,277+u+p*u*1.06,u,s,!1,818,700)),c(Qs(e),74,529,50,s,!1,820,500),c(d0(e).toUpperCase(),74,636,24,o,!0),c(Af(e),74,693,38),c("ASSESSMENT",504,636,24,o,!0),c(Mf(e),504,693,38,s,!1,405),c("COUNTRY REFERENCE",1115,737,22,o,!0),c("Source  /  "+(wf(e)[0]?.source||"Archive"),74,831,26,o,!0,695),i.textAlign="right";let d=location.host+"/#incident="+encodeURIComponent(e.id);c(d,1524,831,Math.min(25,Math.floor(1200/d.length)),a,!0,748)}function h0({banksNow:n,esc:e,icon:t,locations:i,geo:r,launchRow:a,mark:s}){let o=document.createElement("dialog");o.id="prPanel",o.setAttribute("aria-labelledby","prName"),document.body.append(o);let c="",l="",u="",f=0,d,h="",p;function _(){if(p){let A=p;setTimeout(()=>URL.revokeObjectURL(A),3e4)}p=null}let g=[["bank","Landmark","Profile"],["graph","Network","Connections"],["card","Share2","Share graphic"]],m=(A,B,U,O="",F="")=>'<button type="button" class="'+O+'" data-pr="'+A+'" data-rid="'+e(B)+'" '+F+">"+U+"</button>",v=(A,B,U,O,F="")=>m(A,B,t(U,16)+"<span>"+e(O)+"</span>",F),y=(A,B)=>'<div class="prTabs" role="group" aria-label="Bank research">'+g.map(([U,O,F])=>m(U,A.id,t(O,17)+"<span>"+F+"</span>","",'aria-pressed="'+(U===B)+'"')).join("")+"</div>",S=A=>y(A,""),T=A=>n().find(B=>B.id===A),M=A=>'<div class="prSources">'+wf(A).map(B=>'<a rel="noopener noreferrer" target="_blank" href="'+e(B.url)+'">'+e(B.source)+t("ArrowUpRight",14)+"</a>").join("")+"</div>",x=A=>v("case",A.id,"ArrowUpRight","View incident","prLink");function b(A,B){let U=B.filter(H=>u0(A,H)).sort(Mn),O=l0(U.flatMap(H=>wf(H).map(ne=>ne.url))).length;return'<div class="prBanner"><div><div class="prMicro">All recorded periods</div><div class="prFacts">'+[[U.length,"Incidents"],[O,"Sources"],[l0(U.map(Qs)).length,"Attack types"]].map(([H,ne])=>"<div><strong>"+H+"</strong><span>"+ne+"</span></div>").join("")+"</div><p>"+(bf(A)?"History matches the institution name and country on file. Coverage varies by year.":"This record covers a group or unnamed institution. Its history is limited to this case.")+'</p></div><canvas width="460" height="400" aria-hidden="true"></canvas></div><div class="prStep">Incident history</div><div class="prTimeline">'+U.map(H=>'<article><div class="prMeta">'+e(d0(H)+" \xB7 "+Af(H))+"<em>"+e(Mf(H))+"</em></div><h3>"+e(H.title||Qs(H))+"</h3><p>"+e(H.impact||H.evidence)+'</p><div class="prMeta">'+e([Qs(H),At(H)&&"Reported group \xB7 "+At(H),H.records||H.loss].filter(Boolean).join("  /  "))+"</div>"+M(H)+'<div class="prLine">'+x(H)+v("card",H.id,"Share2","Graphic","prLink")+"</div></article>").join("")+"</div>"}function N(A,B){let U=[{title:Pa(A),type:"Institution",symbol:"Landmark",test:pe=>u0(A,pe)},...A.c.map(pe=>({title:r(pe),type:"Country",symbol:"Earth",test:Z=>Z.c.includes(pe)}))];At(A)&&U.unshift({title:At(A),type:"Reported group",symbol:"Fingerprint",test:pe=>At(pe)===At(A)});let O=B.filter(pe=>pe.id!==A.id).map(pe=>({x:pe,via:U.flatMap((Z,le)=>Z.test(pe)?[le]:[])})).filter(pe=>pe.via.length);O.sort((pe,Z)=>Z.via.length-pe.via.length||pe.via[0]-Z.via[0]||Mn(pe.x,Z.x));let F=O.filter(pe=>u===""||pe.via.includes(+u)),H=matchMedia("(max-width: 680px)").matches?2:5,ne=Math.max(0,Math.ceil(F.length/H)-1);f=Math.min(ne,f);let ye=F.slice(f*H,f*H+H);return'<div class="prIntro">Select a connection to filter. Select a case to explore its links.</div><div class="prNet"><svg aria-hidden="true" class="prEdges"></svg><div class="prRoots"><div class="prNode prRoot">'+t("FileText",18)+"<small>Selected case</small><b>"+e(Pa(A))+"</b><small>"+e(_f(A))+'</small></div></div><div class="prTags">'+U.map((pe,Z)=>m("filter",Z,t(pe.symbol,17)+"<small>"+pe.type+"</small><b>"+e(pe.title)+"</b><small>"+O.filter(le=>le.via.includes(Z)).length+" other cases</small>","prNode",'aria-pressed="'+(String(Z)===u)+'"')).join("")+'</div><div class="prPeers">'+(ye.map(({x:pe,via:Z})=>m("graph",pe.id,"<b>"+e(Pa(pe))+"</b><small>"+e(_f(pe))+"</small>","prNode",'data-via="'+Z.filter(le=>u===""||le===+u).join(",")+'"')).join("")||"<p>No other cases share this connection.</p>")+'</div></div><div class="prLine">'+v("filter","","Network",u===""?"All connections":"Clear filter","prLink")+(ne?'<div class="prPages">'+m("prev","",t("ChevronDown",20),"",'aria-label="Previous cases" '+(f?"":"disabled"))+"<span>"+(f+1)+" / "+(ne+1)+"</span>"+m("next","",t("ChevronDown",20),"",'aria-label="More cases" '+(f>=ne?"disabled":""))+"</div>":"")+'</div><p class="prIntro">Lines show shared fields in public records. They do not establish coordination or confirm attribution. Countries refer to affected institutions.</p><h3>'+e(A.title)+"</h3>"+M(A)+x(A)}function R(){let A=o.querySelector(".prNet"),B=A.querySelector(".prEdges"),U=Array.from(A.querySelectorAll(".prTags button")),O=A.querySelector(".prRoot");d=new ResizeObserver(()=>{if(!A.isConnected)return;let F=A.getBoundingClientRect(),H=getComputedStyle(A).display==="flex",ne=(pe,Z,le)=>{let be=pe.getBoundingClientRect(),Oe=Z.getBoundingClientRect(),[Ae,Ve,st,Xe]=H?[be.left+be.width/2,be.bottom,Oe.left+Oe.width/2,Oe.top]:[be.right,be.top+be.height/2,Oe.left,Oe.top+Oe.height/2],$e=(Ae+st)/2,lt=(Ve+Xe)/2,Q=H?[Ae,lt,st,lt]:[$e,Ve,$e,Xe];return'<path d="M'+Ae+" "+Ve+" C"+Q.join(" ")+" "+st+" "+Xe+'" stroke="'+(le?"#66efac":"#397859")+'"/>'},ye=U.map(pe=>ne(O,pe,pe.getAttribute("aria-pressed")==="true")).join("");for(let pe of A.querySelectorAll("[data-via]"))for(let Z of pe.dataset.via.split(","))ye+=ne(U[Z],pe,u!=="");B.innerHTML='<g transform="translate('+-F.left+" "+-F.top+')">'+ye+"</g>"}),d.observe(A);for(let F of A.querySelectorAll(".prNode"))d.observe(F)}let k=A=>'<canvas class="prArt" role="img" aria-label="'+e([Pa(A),i(A),_f(A),Mf(A)].join(", "))+'"></canvas><div class="prLine"><span class="prMicro">PNG \xB7 1600 \xD7 900</span>'+m("save",A.id,t("Download",18)+" Download PNG","prSave","disabled")+"</div>"+M(A)+x(A),W=(A,B)=>"#"+A+"="+encodeURIComponent(B);function E(A,B,U=!0){let O=n(),F=O.find(pe=>pe.id===B);if(!F)return!1;U&&(u="",f=0),o.open||(h=/^#(bank|graph|card)=/.test(location.hash)?"":location.hash),d?.disconnect(),_(),c=B,l=A;let H=W(A,B);location.hash!==H&&history.replaceState(history.state,"",H);let ne=document.fullscreenElement||document.body;o.parentNode!==ne&&ne.append(o);let ye=A==="bank"?b(F,O):A==="graph"?N(F,O):k(F);if(o.innerHTML='<div class="prTop"><div class="prMicro">Bankrupt.exe &nbsp; / &nbsp; '+e(F.id)+"</div>"+v("copy",B,"Share2","Copy link","prLink")+m("close","",t("X",20),"prClose",'aria-label="Close research"')+'</div><div class="prBody"><div class="prName">'+s(F)+'<div><h2 id="prName">'+e(Pa(F))+"</h2><small>"+e(i(F))+"</small></div></div>"+y(F,A)+'<div class="prStatus" role="status"></div>'+ye+"</div>",o.open||o.showModal(),U&&(o.scrollTop=0),A==="graph"&&R(),A==="bank"&&f0(o.querySelector("canvas").getContext("2d"),F,230,200,164),A==="card"){let pe=o.querySelector(".prArt");BS(pe,F,i).then(()=>new Promise(Z=>pe.toBlob(Z,"image/png"))).then(Z=>{if(!Z)throw Error("Image unavailable");pe.isConnected&&(p=URL.createObjectURL(Z),o.querySelector(".prSave").disabled=!1)}).catch(()=>{pe.isConnected&&(o.querySelector(".prStatus").textContent="Could not render the graphic. Please reopen it.")})}return U&&o.querySelector('[aria-pressed="true"]')?.focus({preventScroll:!0}),!0}function P(){let A=location.hash.match(/^#(bank|graph|card)=(.+)$/);if(A)try{if(E(A[1],decodeURIComponent(A[2])))return!0}catch{}return o.open&&o.close(),!1}return o.addEventListener("close",()=>{o.open||(d?.disconnect(),_(),location.hash===W(l,c)&&history.replaceState(history.state,"",location.pathname+location.search+h),o.replaceChildren())}),document.addEventListener("click",async A=>{let B=A.target.closest("button[data-pr]");if(!B)return;let{pr:U,rid:O}=B.dataset;if(U==="close")return o.close();if(U==="case")return o.close(),a(T(O));if(U==="copy"){let F=location.origin+"/"+W(l,c),H=o.querySelector(".prStatus");try{await navigator.clipboard.writeText(F),H.textContent="Link copied"}catch{let ne=document.createElement("input");ne.readOnly=!0,ne.value=F,ne.setAttribute("aria-label","Copy this link"),H.replaceChildren(ne),ne.select()}return}if(U==="save"&&p){let F=document.createElement("a");F.href=p,F.download="Bankrupt.exe-"+O+".png",o.append(F),F.click(),F.remove();return}if(U==="filter"||U==="next"||U==="prev"){U==="filter"?(u=u===O?"":O,f=0):f+=U==="next"?1:-1,E("graph",c,!1),Array.from(o.querySelectorAll("[data-pr]")).find(F=>F.dataset.pr===U&&F.dataset.rid===O&&!F.disabled)?.focus({preventScroll:!0});return}g.some(([F])=>U===F)&&E(U,O)}),{actions:S,open:A=>E("bank",A),graph:A=>E("graph",A),share:A=>E("card",A),route:P}}var l0,bf,Pa,Af,Qs,d0,Mf,_f,c0,u0,wf,Jl,p0=me(()=>{df();vf();s0();Yi();l0=n=>[...new Set(n)],bf=n=>n.org&&!/^(not available|unknown|unnamed|unidentified|undisclosed)\b|\bbanks\b|^(?:a |an )?(?:commercial |central |national )?bank$/i.test(n.org.trim()),Pa=n=>n.org&&n.org!=="Not available"?n.org:"Unnamed bank",Af=n=>n.period||Lt(n)?.slice(0,10)||"Undated",Qs=n=>n.cat||"Unclassified",d0=n=>n.basis||(n.coverage==="Archive"?"Archive date":"First report"),Mf=n=>n.confidence||"Unclassified",_f=n=>[Af(n),Qs(n)].join(" \xB7 "),c0=n=>n.normalize("NFKC").toLowerCase().trim().replace(/\s+/g," "),u0=(n,e)=>n.id===e.id||bf(n)&&bf(e)&&n.c.some(t=>e.c.includes(t))&&c0(n.org)===c0(e.org),wf=n=>{let e=new Map;for(let t of[...n.reports||[],...(n.links||[]).map(i=>({link:i})),{link:Xi(n)}])try{let i=new URL(t.link);if(!["http:","https:"].includes(i.protocol)||i.username||i.password||e.has(i.href))continue;let r=t.source||i.hostname.replace(/^www\./,"");e.set(i.href,{url:i.href,source:r,date:t.date?.slice(0,10)})}catch{}return[...e.values()]}});var FS,OS,m0,g0=me(()=>{FS={est:"https://www.ccdcoe.org/uploads/2018/10/legalconsiderations_0.pdf#page=22",boi:"https://www.computerworld.com/article/1583558/bank-of-india-site-hacked-serves-up-22-exploits.html",sk:"https://fsc.go.kr/eng/pr010101/21862",dd:"https://www.justice.gov/usao-sdny/pr/manhattan-us-attorney-announces-charges-against-seven-iranians-conducting-coordinated",post:"https://www.gov.za/news/media-statements/parliament-condemns-bank-heist-16-jan-2012",jp:"https://www.sec.gov/Archives/edgar/data/19617/000119312514362173/d799478d8k.htm",aus:"https://www.gadgets360.com/internet/news/cyber-thieves-exploit-banks-faith-in-swift-transfer-network-840155",tes:"https://www.fca.org.uk/news/press-releases/fca-fines-tesco-bank-failures-2016-cyber-attack",bmo:"https://www.priv.gc.ca/en/opc-actions-and-decisions/investigations/investigations-into-businesses/2021/pipeda-2021-003/",isl:"https://www.dawn.com/news/1442324",mal:"https://timesofmalta.com/article/bank-of-valletta-resumes-operations.701970",co:"https://www.justice.gov/usao-wdwa/pr/seattle-tech-worker-arrested-data-theft-involving-large-financial-services-company",cay:"https://www.caymannational.com/about/news/29-press-release/40-data-hack-at-cayman-national-in-the-isle-of-man",ch:"https://www.bleepingcomputer.com/news/security/development-bank-of-seychelles-hit-by-ransomware-attack/",pac:"https://www.sec.gov/Archives/edgar/data/1423869/000142386921000038/pcb-20211007.htm",flag2:"https://www.sec.gov/files/litigation/admin/2024/33-11343.pdf#page=3"},OS=[["est","2007-05-09","EE","Hansapank and SEB Eesti \xDChispank","Disruption","Estonian online banking services disrupted","NATO CCDCOE documents interruptions to two banks in the May campaign. Counted once across the two institutions.","Campaign start"],["boi","2007-08-31","IN","Bank of India","Intrusion","Bank of India public website compromised","Computerworld reported malware distribution from the public site. This report does not establish access to customer accounts.","Report"],["sk","2009-07-07","KR","South Korean banks","Disruption","Seven Korean banks report interrupted internet banking","The Financial Services Commission reported delays and outages across seven banks during July 7\u20139. It found no illegal transfers or disclosure of private information.","Campaign start"],["dd","2011-12","US","US banks","Disruption","Coordinated denial of service campaign against US financial institutions","The US Justice Department described recurring online banking outages through 2013 in an indictment. This entry groups the campaign.","Approximate start"],["post","2012-01-01","ZA","Postbank","Data theft","South African Parliament reports a Postbank theft","A parliamentary statement described a three-day cyber theft of 42 million rand. The notice does not establish how much was recovered.","Reported start",{stolen:["ZAR",42e6]}],["jp","2014-10-02","US","JPMorgan Chase","Data breach","JPMorgan Chase discloses a breach of contact data","The bank estimated that the incident affected around 76 million households and seven million small businesses. Its filing reported no evidence of compromised account credentials.","Disclosure"],["aus","2015-01-12","EC","Banco del Austro","Intrusion","Fraudulent international transfers at Banco del Austro","Reuters documented USD 12 million in transfers from the bank\u2019s account. The amount transferred does not establish its final loss.","First transfer",{transferred:["USD",12e6]}],["tes","2016-11","GB","Tesco Bank","Intrusion","Tesco Bank current accounts targeted","The UK Financial Conduct Authority said the attackers took GBP 2.26 million. The later regulatory fine is excluded from this figure.","Attack month",{stolen:["GBP",226e4]}],["bmo1","2017-06","CA","Bank of Montreal","Data breach","First of two distinct BMO online banking breaches","Canada\u2019s privacy commissioner identified an initial attack between June and November 2017. The combined customer count for both attacks is excluded to avoid double counting.","First period","bmo"],["bmo2","2017-12","CA","Bank of Montreal","Data breach","Second BMO online banking breach","Canada\u2019s privacy commissioner documented a separate attack in late December 2017. Both incidents appear in the same investigation.","Second period","bmo"],["isl","2018-10-27","PK","BankIslami","Intrusion","BankIslami suspends international payments after unauthorized transactions","Dawn reported a PKR 2.6 million loss and customer account reversals. Reimbursements do not establish recovery from the perpetrators.","Attack",{stolen:["PKR",26e5]}],["mal","2019-02-13","MT","Bank of Valletta","Intrusion","Bank of Valletta suspends services after unauthorized transfers","The bank temporarily suspended operations. The Times of Malta reported EUR 13 million in transfers to overseas accounts.","Interruption",{transferred:["EUR",13e6]}],["co","2019-07-29","US","Capital One","Data breach","Capital One credit application records accessed","The US Justice Department announced an arrest following unauthorized access to stored Capital One application data.","Disclosure"],["cay","2019-11-17","IM","Cayman National Bank (Isle of Man)","Data theft","Cayman National reports theft affecting Isle of Man operations","The bank identified its Isle of Man bank and trust business as affected. Its notice distinguishes their operations from those in the Cayman Islands.","Claim date"],["cl","2020-09-07","CL","BancoEstado","Ransomware","Chilean bank closes branches after ransomware attack","BancoEstado closed branches after an attack over the weekend. The press report also describes a separate incident in Seychelles.","Branch closure","ch"],["ch","2020-09-09","SC","Development Bank of Seychelles","Ransomware","Development Bank of Seychelles reports ransomware","The central bank reported a ransomware incident at the development bank. The date records notification to the regulator.","Notification"],["pac","2021-08-30","US","Pacific City Bank","Data breach","Pacific City Bank detects unusual network activity","The bank subsequently determined an external actor accessed or acquired data. Its SEC filing distinguished that finding from ransomware claims.","Detection"],["flag2","2021-12-03","US","Flagstar Bank","Data breach","Flagstar Bank network breach interrupts operations","A subsequent SEC order covered the December 3\u20134 breach and resulting interruption of bank operations.","Incident start"]],m0=OS.map(([n,e,t,i,r,a,s,o,c])=>{let l=FS[typeof c=="string"?c:n],u=typeof c=="object"?c:void 0;return{id:"H_"+n,org:i,c:[t],date:e.length===7?e+"-01":e,period:e,basis:o,cat:r,title:a,impact:s,links:[l],confidence:"Reviewed",evidence:o+" \xB7 "+e+" \xB7 "+new URL(l).hostname,actor:"Unknown",motive:"Unknown",sector:"Finance",coverage:"Archive",...u?{amount:u,loss:Object.entries(u).map(([f,[d,h]])=>d+" "+h.toLocaleString("en-US")+" "+f).join(" ")}:{}}})});function Tf(n){let e=n.match(/\b(?:lockbit|qilin|cl0p|alphv|blackcat|akira|play ransomware|ransomhouse|predatory sparrow|killnet|shinyhunters|black basta)\b/i)?.[0]?.toLowerCase(),t=/ddos/i.test(n)?"ddos":/ransomware/i.test(n)?"ransomware":/data breach|data leak/i.test(n)?"breach":"",i=n.match(/(?:incident|attack|breach) (?:of|on) (\d{4}-\d\d-\d\d)/i)?.[1];return{group:e,type:t,event:i}}function eo(n,e,t=!1){let i=Tf(n.reports.map(s=>s.normalized||s.title).join(" ")),r=Tf(e.normalized||e.title);if(i.event&&r.event)return i.event===r.event;if(i.group&&r.group&&i.group!==r.group||i.type&&r.type&&i.type!==r.type&&[i.type,r.type].includes("ddos"))return!1;let a=Math.abs(Date.parse(e.date)-Date.parse(n.date))/864e5;return a<=90&&zS(n.reports.map(s=>s.title).join(" "),e.title)>=.6?!0:t||a<(r.group&&i.group===r.group||r.type&&i.type===r.type||!n.id.startsWith("A")?90:14)}function v0(n){if(!n.reports.length)return;let e=n.reports.map(i=>i.title).join(" | "),t=Tf(e).group;n.publishers=new Set(n.reports.map(i=>(i.source||"unknown").toLowerCase().split(" \xB7 ")[0])).size,n.confidence==="Automated"&&(n.confidence=/claim|alleged|suspected/i.test(e)?"Claim":n.publishers>1?"Multiple reports":"Automated",n.evidence+=" "+n.publishers+" named publisher(s). Headline matches are provisional."),t&&(n.group=t),!n.ai&&/\bAI[- ](?:powered|assisted|driven|enabled) (?:cyber)?(?:attack|hack|intrusion)/i.test(e)&&(n.ai="AI involvement stated in linked headline");for(let i of n.reports){if(/could|may |estimated|up to|denies|no loss|demand|avert|prevent|alleged|nearly/i.test(i.title))continue;let r=i.title.match(/(?:loses|lost|stole|theft of|loss of)\s+(USD|EUR|GBP|INR|€|£)\s*([\d,]+(?:\.\d+)?)\s*(million|billion|crore|thousand)?\b/i);if(r&&!n.loss){let s=Number(r[2].replaceAll(",",""))*({million:1e6,billion:1e9,crore:1e7,thousand:1e3}[r[3]?.toLowerCase()]||1);Number.isSafeInteger(s)&&(n.money=[{"\u20AC":"EUR","\xA3":"GBP"}[r[1]]||r[1].toUpperCase(),s],n.loss=r[0],n.lossSource=i.link)}let a=i.title.match(/(?<![\d,.])\b(\d{1,3}(?:,\d{3})+|\d+)\s+(?:customer )?records\b/i);a&&!n.records&&(n.recordCount=Number(a[1].replaceAll(",","")),n.records=a[0],n.recordSource=i.link)}}function Ef(n,e=Date.now()){let t=n.map(o=>Date.parse(o.reports.at(-1)?.date||o.date)).filter(o=>o<=e),i=(o,c)=>t.filter(l=>l>e-c*864e5&&l<=e-o*864e5).length,r=[7,30,365].map(o=>[o,i(0,o),i(o,o*2)]),a=i(0,2),s=i(2,30)/14;return{periods:r,recent:a,baseline:s,warning:a>=4&&s>=1&&a>=s*2}}function x0(n){let e=new Set;for(let[t,i]of Object.entries({cards:/card payments?|debit cards?|credit cards?/i,transfers:/unauthori[sz]ed (?:payments?|transfers?)|wire transfers?|swift transfers?/i,atm:/cash withdrawals?|atms?\b/i,online:/mobile banking|online services|banking app|online banking/i,email:/mailbox|email account/i,identities:/social security|\bssns?\b/i,offline:/offline|service disruption|suspends|outage/i,theft:/theft|stolen|stole|exfiltrat/i,extortion:/extortion|ransom demand/i}))i.test(n)&&e.add(t);for(let t of n.match(/\b\d[\d,]{3,}\s+(?:records|customers|accounts|people)\b/gi)||[])e.add(t.replaceAll(",","").toLowerCase());return e}function zS(n,e){let t=x0(n),i=x0(e),r=new Set([...t,...i]);return r.size<2?0:[...t].filter(a=>i.has(a)).length/r.size}function y0(n,e,t=Date.now()){let i=new Map([["Worldwide",n]]);for(let r of n)for(let a of new Set(r.c.map(s=>e[s]?.[1]).filter(Boolean)))i.has(a)||i.set(a,[]),i.get(a).push(r);return[...i].flatMap(([r,a])=>{let s=Ef(a,t);if(!s.warning)return[];let o=new Map;for(let c of a){let l=Date.parse(c.reports.at(-1)?.date||c.date);l<=t&&l>t-2*864e5&&o.set(c.cat,(o.get(c.cat)||0)+1)}return[{region:r,recent:s.recent,baseline:s.baseline,top:[...o].sort((c,l)=>l[1]-c[1])[0][0]}]})}var Xr,P3,jl=me(()=>{Xr=[["Resona Bank","JP","\u308A\u305D\u306A\u9280\u884C"],["Korea Investment Savings Bank","KR","\uD55C\uAD6D\uD22C\uC790\uC800\uCD95\uC740\uD589"],["Hana Savings Bank","KR","\uD558\uB098\uC800\uCD95\uC740\uD589"],["BAWAG (easybank)","AT","BAWAG","BAWAG P.S.K.","easybank"],["Grupo Cooperativo Cajamar","ES","Cajamar","Cajamar Caja Rural"],["Interbank","PE","Banco Internacional del Per\xFA"],["Bank of America","US","bofa"],["JPMorgan Chase","US","jp morgan chase","jpmorgan"],["Citibank","US","citigroup"],["Wells Fargo","US"],["Western Alliance Bank","US"],["Huntington Bank","US"],["FinWise Bank","US"],["Deutsche Bank","DE","\u30C9\u30A4\u30C4\u9280\u884C"],["Commerzbank","DE"],["Santander","ES","banco santander"],["BBVA","ES"],["CaixaBank","ES"],["HSBC","GB","\u6ED9\u8C50\u9280\u884C","\u6C47\u4E30\u94F6\u884C"],["Barclays","GB"],["Cr\xE9dit Agricole","FR"],["BNP Paribas","FR"],["La Banque Postale","FR"],["Soci\xE9t\xE9 G\xE9n\xE9rale","FR"],["Banco do Brasil","BR"],["Banco Ita\xFA","BR","ita\xFA unibanco"],["Banco Bradesco","BR"],["State Bank of India","IN","\u092D\u093E\u0930\u0924\u0940\u092F \u0938\u094D\u091F\u0947\u091F \u092C\u0948\u0902\u0915"],["Bank of India","IN","\u092C\u0948\u0902\u0915 \u0911\u092B \u0907\u0902\u0921\u093F\u092F\u093E"],["HDFC Bank","IN","\u090F\u091A\u0921\u0940\u090F\u092B\u0938\u0940 \u092C\u0948\u0902\u0915"],["ICICI Bank","IN","\u0906\u0908\u0938\u0940\u0906\u0908\u0938\u0940\u0906\u0908 \u092C\u0948\u0902\u0915"],["Bank of China","CN","\u4E2D\u56FD\u94F6\u884C","\u4E2D\u570B\u9280\u884C"],["ICBC","CN","\u4E2D\u56FD\u5DE5\u5546\u94F6\u884C","\u4E2D\u570B\u5DE5\u5546\u9280\u884C"],["Cathay United Bank","TW","\u570B\u6CF0\u4E16\u83EF\u9280\u884C"],["MUFG Bank","JP","\u4E09\u83F1UFJ\u9280\u884C"],["Mizuho Bank","JP","\u307F\u305A\u307B\u9280\u884C"],["SMBC Bank","JP","\u4E09\u4E95\u4F4F\u53CB\u9280\u884C"],["Sberbank","RU","\u0441\u0431\u0435\u0440\u0431\u0430\u043D\u043A"],["VTB Bank","RU","\u0431\u0430\u043D\u043A \u0432\u0442\u0431"],["Al Rajhi Bank","SA","\u0645\u0635\u0631\u0641 \u0627\u0644\u0631\u0627\u062C\u062D\u064A"],["National Bank of Egypt","EG","\u0627\u0644\u0628\u0646\u0643 \u0627\u0644\u0623\u0647\u0644\u064A \u0627\u0644\u0645\u0635\u0631\u064A"],["Qatar National Bank","QA","\u0628\u0646\u0643 \u0642\u0637\u0631 \u0627\u0644\u0648\u0637\u0646\u064A"],["Zenith Bank","NG"],["Access Bank","NG"],["Punjab & Sind Bank","IN","punjab and sind bank"],["Bank of Maharashtra","IN","\u092C\u0948\u0902\u0915 \u0911\u092B \u092E\u0939\u093E\u0930\u093E\u0937\u094D\u091F\u094D\u0930"],["Caixa Geral de Dep\xF3sitos","PT"],["Belize Bank","BZ"]],P3=Xr.flatMap(([n,e,...t])=>[n,...t].map(i=>[i.toLowerCase(),n,e])).sort((n,e)=>e[0].length-n[0].length)});function Zt(n){if(!n)return!1;if(n.verified===!0&&n.coverage==="Feed")return!0;if(n.coverage==="Archive")return VS.has(n.id)||n.id.startsWith("H_");if(n.id.startsWith("B_")||n.id==="L27")return!0;let e=(n.org||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"");return!(!WS.test(e)&&!Xr.some(([t])=>t===n.org)||qS.test(e)||XS.test(n.title)||/\b(?:customers?|clients?|depositors?|users?|employees?|subsidiary|bank accounts?|payment processor|retailer|school|hospital|university|insurer|fintech)\b/i.test(e)||/\b(?:bank|hsbc|santander|barclays|citibank)(?:['’]s)?\s+(?:customers?|users?|clients?|accounts?)\s+(?:hit|hacked|targeted|attacked|fall|lose|suffer)/i.test(n.title))}function _0(n){return{...n,org:GS[n.id]||n.org,c:HS[n.id]||n.c}}function S0(n,e=3){return n.filter(t=>Zt(t)&&t.date).map(t=>{let i=t.coverage==="Feed"?t.reports.at(-1):null;return{item:t,id:t.id,title:i?.title||t.title,date:i?.date,sortDate:i?.date||t.date}}).sort((t,i)=>i.sortDate.localeCompare(t.sortDate)||t.id.localeCompare(i.id)).slice(0,e)}var VS,GS,HS,WS,qS,XS,to=me(()=>{jl();VS=new Set("4092 4079 3989 3969 3785 3700 3642 3634 3585 3559 3467 3321 3160 3145 3134 2773 2725 2548 2469 2440 2433 2422 2362 2347 2297 2291 2286 2253 2151 2046 2027 2019 2015 1945 1835 1818 1797 1753 1653 1575 1511 1503 1437 1145 1144 1134 1056 923 911 906 902 842 817 770 769 752 576 502 442 200 177".split(" ").map(n=>"E"+n)),GS={E3989:"Bank of Italy",E3785:"ICBC London",E3700:"Iranian banks",E3467:"Santander",E3134:"Cr\xE9dit Agricole",E2440:"Pakistani public sector bank",E2433:"Russian bank",E2286:"Portuguese banks",E2151:"Israeli banks",E2027:"VTB Bank",E2019:"Mexican banks",E2015:"Petersburg Social Commercial Bank",E1753:"VTB Bank",E1575:"Ukrainian banks",E1511:"Ukrainian bank",E1144:"Cosmos Bank",E1056:"Far Eastern Bank",E911:"Polish banks",E177:"Citigroup"},HS={E4092:["UG"],E2433:["RU"],E911:["PL"]},WS=/\b(?:banks?|banco|banca|banque|banking institutions?|hsbc|barclays|citigroup|citibank|santander|jpmorgan(?: chase)?|jp morgan|wells fargo|capital one|bnp paribas|societe generale|unicredit|natwest|lloyds|standard chartered|scotiabank|gtbank|intesa sanpaolo|icbc|rabobank|raiffeisenbank|commerzbank)\b/i,qS=/\b(?:food|blood|power|river|memory|gene|seed|organ|sperm|cell|tissue|word|question|subject|data|milk|eye|land|water|fuel|battery|bone marrow|community food)\s+banks?\b|\b(?:bank|banking)\s+(?:accounts?|cards?|details|information|credentials|software|vendors?|providers?|malware|trojans?|consultants?|suppliers?|partners?|regulators?|customers?|users?|technology|apps?|insurance)\b/i,XS=/\b(?:supplier|vendor|third[- ]party|service provider|contractor|food bank|blood bank|banking trojan|phishing (?:targets?|campaign)|impersonat\w*)\b/i});function Zi(n,e,t,i=""){return'<a class="swLink '+i+'" href="'+t(n)+'" target="_blank" rel="noopener noreferrer">'+t(e)+M0+"</a>"}function $S(n){try{let e=new URL(n);if(e.protocol!=="https:"||e.username||e.password||e.port||!/^(?:(?:mobile|www)\.)?(?:twitter|x)\.com$/.test(e.hostname))return;let t=e.pathname.match(/^\/([a-zA-Z0-9_]{1,15}|i\/web)\/status\/([1-9]\d{0,19})\/?$/);if(t)return{id:t[2],url:"https://x.com/"+(t[1]==="i/web"?"i":t[1])+"/status/"+t[2]}}catch{}}function w0(n){let e=new Map,t=(r,a,s=!1)=>{let o=$S(r);o&&!e.has(o.id)&&e.set(o.id,{...o,label:a,context:s})},i=b0[n.id];i&&t(i[0],"Bank notice on X");for(let r of n.reports||[])t(r.link,"Source on X");for(let[r,a]of YS[n.id]||[])t(r,a+" on X",!0);for(let r of Array.isArray(n.relatedX)?n.relatedX:[n.relatedX])r&&t(r,"Related X post",!0);return[...e.values()]}function $l(n,e){let t=w0(n);if(!t.length)return"";let i=b0[n.id];return'<aside class="swRelated" aria-label="Related posts on X"><div class="swLinks">'+t.map((r,a)=>{let s=r.label+(t.filter(o=>o.label===r.label).length>1?" "+(1+t.slice(0,a).filter(o=>o.label===r.label).length):"");return Zi(r.url,s,e,r.context?"swAmber":"")}).join("")+(i?Zi(i[1],"Le Parisien",e):"")+"</div>"+(t.some(r=>r.context)?'<div class="swCaution">Related posts are unverified context. Their claims may differ from the reporting.</div>':"")+"</aside>"}function KS(n,e){let t=new Map,i=[...n.reports||[]].sort((a,s)=>Number(a.link?.startsWith("https://news.google."))-Number(s.link?.startsWith("https://news.google."))),r=new Set;for(let a of i)try{let s=new URL(a.link),o=s.hostname.replace(/^www\./,"");if(s.protocol!=="https:"||s.username||s.password||/(^|\.)(?:twitter|x)\.com$/.test(o)||t.has(o)||r.has(a.source||o))continue;r.add(a.source||o),t.set(o,Zi(s.href,a.source||o,e))}catch{}return'<div class="swLinks">'+[...t.values()].slice(0,3).join("")+"</div>"}function Ia(n){return!n.some(e=>e.reports?.some(t=>[A0,T0].includes(t.link?.split(/[?#]/)[0]))||e.c?.includes("IN")&&/^(?:csb bank|catholic syrian bank|csbbank)(?: (?:ltd\.?|limited))?$/i.test(e.org)&&Math.abs(Date.parse(e.date)-Date.parse("2026-12-24"))<14*864e5)}function QS(n){return'<article class="swEntry" id="csb-disclosure"><div class="swRail"><span>India \xB7 CSB Bank</span><span>24 Dec 2026</span></div><h3>CSB Bank restored digital services after unauthorized transactions</h3><p>CSB Bank found unauthorized transactions in some customer accounts. It temporarily suspended several digital services and restored them before filing its notice. The bank suspected a cyber incident but did not establish the cause.</p><div class="swLinks">'+Zi(A0,"CSB Bank filing \xB7 NSE",n)+Zi(T0,"Business Standard",n)+Zi("https://x.com/AimInvestments/status/2136145105199468683","AIM Investments on X \xB7 Context only",n,"swAmber")+'</div><div class="swCaution">The bank did not disclose the number of affected customers or the amounts involved.</div></article>'}function eb(n){return'<article class="swCanada"><div class="swRail"><span>CA &nbsp; / &nbsp; Branch access</span><span>22\u201323 Dec 2026</span></div><h3>Canadian branches faced uneven demand for cash</h3><p>After Ottawa issued cyber preparedness guidance, some branches ran low on notes. These reports describe local demand and do not establish a bank attack.</p><div class="swSample"><div><strong>4 of 5</strong><span>TD branches visited in Ottawa reported no withdrawal restrictions.</span></div><div class="swBars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div><small>The fifth lacked $5 and $10 notes. Global News checked these five branches on 22 December. This sample covers only those locations.</small></div><div class="swEvents"><div><b>Ottawa \xB7 22 Dec</b><span>A Royal Bank teller said cash deliveries had increased and the branch had lifted restrictions.</span></div><div><b>Bank of Canada \xB7 23 Dec</b><span>The central bank said it had enough cash to meet the extra demand and was arranging deliveries with banks.</span></div></div><div class="swLinks">'+Zi(ZS,"Global News \xB7 Branch checks",n)+Zi(JS,"Global News \xB7 Bank response",n)+Zi(jS,"X \xB7 Unverified discussion",n,"swAmber")+'</div><div class="swCaution">Reports are dated observations. Current branch availability may differ.</div></article>'}function E0(n,e,t,i){let r=new Set,a=n.filter(o=>!Zt(o)||o.coverage!=="Feed"||!o.org||/^(?:not available|unknown|unnamed|unidentified|undisclosed)\b|\bbanks\b/i.test(o.org)||r.has(o.id)||!w0(o).length&&!(o.cat==="Disruption"&&o.reports?.length)?!1:(r.add(o.id),!0)).sort(Mn),s=o=>'<article class="swEntry"><div class="swRail"><span>'+e(o.c.map(i).join(" \xB7 ")||"Country unknown")+"</span><span>"+e(Lt(o)?.slice(0,10)||"Undated")+"</span></div>"+t("detail:"+o.id,e(o.org)+M0,"swCase")+'<div class="swCaution">'+e([o.cat,o.confidence].filter(Boolean).join(" \xB7 "))+"</div>"+KS(o,e)+$l(o,e)+"</article>";return'<section class="swPanel"><div class="swLabel">Service context \xB7 Excluded from attack totals</div>'+(Ia(n)?QS(e):"")+eb(e)+(a.length?'<div class="swHeading">Linked bank incidents</div><p>Service disruptions and related X posts from existing records. Open each case to check the evidence.</p>'+a.slice(0,6).map(s).join("")+(a.length>6?"<details><summary>Earlier records ("+(a.length-6)+")</summary>"+a.slice(6).map(s).join("")+"</details>":""):"")+"</section>"}var b0,YS,ZS,JS,jS,M0,A0,T0,Cf=me(()=>{Yi();to();b0={B_postale:["https://x.com/LaBanquePostale/status/2003001246698131494","https://www.leparisien.fr/economie/un-incident-technique-entraine-un-dysfonctionnement-a-la-banque-postale-la-caisse-depargne-et-la-banque-populaire-22-12-2025-7XPVOHVD7JA5NBDKMT52WNAPDE.php"]},YS={B_boi_20261224:[["https://x.com/BSCNews/status/2136138582553419961","BSC News"]],B_maha:[["https://x.com/PTI_News/status/2134941971076763697","Press Trust of India"],["https://x.com/fpjindia/status/2134587607694856368","Free Press Journal"]],B_arkea:[["https://x.com/le20hfrancetele/status/2118087587814351207","France T\xE9l\xE9visions"]]},ZS="https://globalnews.ca/news/12203704/canada-bank-cash-shortages-emergency-adviceberattack-warning/",JS="https://globalnews.ca/news/12205141/canada-bank-withdrawal-advice/",jS="https://x.com/Tablesalt13/status/2135825869881188473",M0='<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 12 12 4M4 4h8v8"/></svg>';A0="https://nsearchives.nseindia.in/corporate/CSBBANK_24122026173012_BSENSEReg30Intimation24122026f.pdf",T0="https://www.business-standard.com/industry/banking/csb-bank-detects-unauthorised-transactions-in-suspected-cyber-incident-126122401112_1.html"});function R0(n){try{let e=new URL(n);if(e.protocol==="https:"&&!e.username&&!e.password&&e.href.length<=1024)return e.href}catch{}return""}function Kl(n,e){let t=new Map;for(let i of n){if(i.coverage!=="Feed"||!Zt(i)||t.has(i.id)||!(i.verified===!0||i.backfill===!0)||!Array.isArray(i.reports)||!(Date.parse(Lt(i))<=e))continue;let r=new Set(i.reports.filter(a=>Date.parse(a.date)<=e&&R0(a.link)).map(a=>a.source));(["Disclosed","Bank disclosure"].includes(i.confidence)&&r.size||i.confidence==="Corroborated"&&r.size>=2)&&t.set(i.id,i)}return[...t.values()].sort(Mn)}function C0(n){let e=new Map;for(let t of n)e.set(t,(e.get(t)||0)+1);return[...e].sort(([t,i],[r,a])=>a-i||t.localeCompare(r))}function Ql(n,e=Date.now()){let t=Date.parse(La(e))-(new Date(e).getUTCDay()+6)%7*hr,i=t-7*hr,r=Kl(n,e).filter(l=>Date.parse(Lt(l))<t),a=r.filter(l=>Date.parse(Lt(l))>=i),s=r.filter(l=>Date.parse(Lt(l))<i&&Date.parse(Lt(l))>=i-7*hr),o=C0(a.flatMap(l=>[...new Set(l.c)])),c=Array(7).fill(0);for(let l of a)c[Math.floor((Date.parse(Lt(l))-i)/hr)]++;return{start:La(i),end:La(t-1),total:a.length,previous:s.length,countries:o.length,targets:new Set(a.map(l=>l.org)).size,categories:C0(a.map(l=>l.cat)),places:o,ids:a.map(l=>l.id),days:c,sources:new Set(a.flatMap(l=>l.reports.filter(u=>R0(u.link)&&Date.parse(u.date)<t).map(u=>u.source))).size}}var hr,La,Rf=me(()=>{to();Yi();hr=864e5,La=n=>new Date(n).toISOString().slice(0,10)});function nb(n,e,t,i){let r=e-t*hr,a=r-i*hr,s=[],o=new Map;for(let l of Kl(n,e)){let u=Date.parse(Lt(l));if(!(u<=a)){u>r&&s.push(l);for(let[f,d]of[["category",l.cat],...If(l.c).map(h=>["country",h])]){if(!d)continue;let h=f+"|"+d;o.has(h)||o.set(h,{kind:f,key:d,events:[],previous:0});let p=o.get(h);u>r?p.events.push(l):p.previous++}}}let c=[];for(let l of o.values()){let{events:u,previous:f}=l,d=If(u.map(I0).filter(Boolean)).length,h=f*t/i;d<2||u.length<Math.max(3,3*h)||c.push({...l,size:d,expected:h})}return{current:s,clusters:c.sort((l,u)=>u.events.length-l.events.length||l.expected-u.expected||l.key.localeCompare(u.key))}}function L0(n,e,t,i,r=Date.now(),a=!1){let s=Kl(n,r),o=Ql(s,r),c=new Map(s.map(v=>[v.id,v])),l=v=>'<span class="ptTag">'+t(v)+"</span>";function u(v,y="View evidence"){return v.length?'<details class="ptMore"><summary>'+t(y)+" <span>"+v.length+'</span></summary><div class="ptCases">'+v.map(S=>{let T=La(Date.parse(Lt(S)))+" \xB7 "+S.c.map(e).join(", ")+" \xB7 "+S.cat;return"<div>"+i("detail:"+S.id,"<span>"+t(S.org)+"</span><small>"+t(T)+"</small>","ptOpen","Inspect sources for "+S.org)+(a?i("ask:"+S.id,"Ask analyst","chip","Ask analyst about "+S.org):"")+"</div>"}).join("")+"</div></details>":""}function f(v,y){let{events:S,expected:T,kind:M,key:x,size:b,previous:N}=v,R=M==="country"?e(x):x,k=N?Yr(N,"case")+" in the preceding "+y+" days. The corresponding average for this window is "+T.toFixed(1)+".":"No matching reports in the preceding "+y+" days. Earlier coverage may be sparse.",W=N?(S.length/T).toFixed(1)+"\xD7 average":"No baseline";return'<article class="ptSignal"><div class="ptHead"><h4>'+t(R)+"</h4>"+l(W)+'</div><div class="ptMeta">'+Yr(S.length,"case")+" \xB7 "+Yr(b,"bank target")+" \xB7 "+(M==="country"?"Same country":"Same category")+"</div><p>"+t(k)+"</p>"+u(S)+"</article>"}function d([v,y,S],T){let{current:M,clusters:x}=nb(s,r,v,y),b=If(M.map(I0)).length,N=x.length?x.map(R=>f(R,y)).join(""):'<div class="ptQuiet"><h4>'+(M.length<3||b<2?"Limited evidence":"No unusual concentration")+"</h4><p>"+(M.length<3||b<2?"A signal needs three or more cases across at least two banks. Try a longer window.":"No group meets both the size and frequency thresholds in this window.")+"</p></div>";return'<section class="ptRange ptR'+T+'" aria-label="Last '+S+'"><div class="ptReadout">'+[[M.length,"Incidents"],[b,"Bank targets"],[x.length,"Clusters"]].map(([R,k])=>"<div><b>"+R+"</b><small>"+k+"</small></div>").join("")+"</div>"+N+u(M,"All cases in this window")+"</section>"}let h=Math.max(1,...o.days),p=o.days.map((v,y)=>{let S=La(Date.parse(o.start)+y*hr),T=t(Pf(S)+" \xB7 "+Yr(v,"incident"));return'<div role="img" title="'+T+'" aria-label="'+T+'"><b>'+v+'</b><i style="--ptHeight:'+(v/h*100).toFixed(1)+'%"></i><small>'+tb[y]+"</small></div>"}).join(""),_=o.ids.map(v=>c.get(v)).filter(Boolean),m=[["Countries",o.places.map(([v,y])=>[e(v),y])],["Categories",o.categories]].map(([v,y])=>"<div><h4>"+v+"</h4>"+y.map(([S,T])=>'<div class="ptRank"><span>'+t(S)+"</span><b>"+T+"</b></div>").join("")+"</div>").join("");return'<div class="ptRoot"><div class="ptHead"><div class="ptKicker">Reporting patterns</div><time>'+t(new Date(r).toISOString().slice(0,16).replace("T"," "))+' UTC</time></div><p>Compare recent bank disclosures and corroborated reports. Shared timing alone cannot establish a common attacker.</p><fieldset class="ptWindows"><legend>Reporting period</legend>'+P0.map(([,,v],y)=>'<input type="radio" name="ptWindow" id="ptWindow'+y+'" '+(y===2?"checked":"")+'><label for="ptWindow'+y+'">'+v+"</label>").join("")+P0.map(d).join("")+'</fieldset><section class="ptWeekly"><div class="ptHead"><div class="ptKicker">Weekly global report</div>'+l("Mon \u2013 Sun \xB7 UTC")+"</div><h3>"+t(Pf(o.start)+" \u2013 "+Pf(o.end))+'</h3><div class="ptWeekGrid"><div><strong>'+o.total+"</strong> "+(o.total===1?"incident":"incidents")+"<small>"+Yr(o.previous,"incident")+" in the prior week</small><p>"+o.countries+(o.countries===1?" country":" countries")+" \xB7 "+Yr(o.targets,"bank target")+"<br>"+Yr(o.sources,"publisher")+'</p></div><div class="ptChart">'+p+"</div></div>"+(o.total?'<div class="ptRanks">'+m+"</div>"+u(_,"Weekly evidence"):"<p>No qualifying first reports for the completed week. Missing coverage does not establish that no attacks occurred.</p>")+'</section><details class="ptMore ptMethod"><summary>How patterns are measured</summary><p>Each incident counts once by its earliest linked publication. We include verified feed cases and reviewed disclosures or corroborated reports. Late additions can change the figures.</p><p>A cluster requires at least three reports of distinct incidents across two or more bank targets in one country or category, at least triple the earlier reporting rate. The 48-hour, 14-day and 30-day windows use the previous 28, 56 and 90 days respectively. A zero baseline is flagged separately.</p><p>One case can appear in several clusters or countries. Counts depend on coverage, which varies by place and language. These comparisons measure publication activity. They cannot predict future attacks.</p></details></div>'}var P0,tb,If,I0,Pf,Yr,D0=me(()=>{Yi();Rf();P0=[[2,28,"48 hours"],[14,56,"14 days"],[30,90,"30 days"]],tb=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],If=n=>[...new Set(n)],I0=n=>n.org.normalize("NFKD").toLowerCase().replace(/[^\p{L}\p{N}]/gu,""),Pf=n=>new Date(n).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"}),Yr=(n,e)=>n+" "+e+(n===1?"":"s")});function N0({banksNow:n,esc:e,btn:t,icon:i,geo:r,external:a,chat:s,signals:o}){let c=[["watchdesk","Radio","Service watch"],["patterns","ChartNoAxesCombined","Patterns & weekly"],["finance","Coins","Money trail"],["directory","Landmark","Bank profiles"],["api","Code","Research API"]],l=g=>g.org==="Not available"?"Unnamed bank":g.org;function u(){let g=n(),m=qi(g),v=Ql(g),y=(T,M,x,b,N)=>t("hub:"+T,"<span>"+i(M,16)+x+i("ArrowUpRight",15)+"</span><strong>"+e(b)+"</strong><small>"+e(N)+"</small>","rdTile"),S=o()[0];return'<section class="rdRibbon" aria-label="Research desk">'+y("watchdesk","Radio","Service watch",S?r(S.country)+" \xB7 "+S.topic:Ia(g)?"CSB Bank \xB7 India":"Cash access in Canada",S?"View corroborating reports":Ia(g)?"Digital services restored \xB7 Cause under review":"Branch checks and the central bank response")+y("patterns","ChartNoAxesCombined","Last full week",v.total+" reviewed cases",v.start+" \u2013 "+v.end+" UTC")+y("finance","Coins","Documented thefts",m.stolen.USD?"USD "+(m.stolen.USD/1e6).toFixed(1)+"M":"See ledger","USD cases only \xB7 All currencies inside")+y("directory","Landmark","Bank profiles",g.length+" cases in the library","Since 2007 \xB7 All periods")+"</section>"}function f(){let g=n(),m=qi(g),v=[["stolen","Documented thefts"],["returned","Returned funds"],["frozen","Frozen funds"],["transferred","Unauthorized transfers"],["reported","Reported estimates"]],y=g.filter(T=>Object.keys(Ks(T)).length),S=([T,M])=>"<div><small>"+M+"</small>"+Object.entries(m[T]).map(([x,b])=>"<strong>"+e(x)+" "+b.toLocaleString("en-US")+"</strong>").join("")+"</div>";return'<div class="rdTitle">Where the money went</div><p>'+y.length+" of "+g.length+' cases have a classified amount across all periods. These are documented figures from the library. Unknown amounts are excluded. A frozen balance may later be returned, so categories must never be added together.</p><div class="metrics rdMoney">'+v.map(S).join("")+"<div><small>Exact record counts</small><strong>"+m.records.toLocaleString("en-US")+"</strong><small>Customers and bookings excluded</small></div></div>"+y.map(T=>t("detail:"+T.id,"<span><b>"+e(l(T))+"</b><small>"+e(T.period||T.date)+"</small></span><span>"+v.filter(([M])=>Ks(T)[M]).map(([M,x])=>{let[b,N]=Ks(T)[M];return"<small>"+x+"</small><b>"+e(ri({[b]:N}))+"</b>"}).join("")+"</span>"+i("ArrowUpRight",17),"rdCase")).join("")+"<p>"+a("https://indianexpress.com/article/cities/pune/bank-of-maharashtra-cyberattack-17-crore-frozen-recovered-bcci-11013732/","Bank of Maharashtra \xB7 recovery and frozen funds")+"</p>"}function d(){let g=n(),m=new Map;for(let v of g){let y=v.org==="Not available"||/\bbanks\b/i.test(v.org)?v.id:v.c[0]+"|"+v.org;m.has(y)||m.set(y,[]),m.get(y).push(v)}return'<div class="rdTitle">Explore the bank archive</div><p>'+g.length+' incidents across all periods. Multi-bank campaigns stay grouped. Open a profile to view sources, connections and share graphics.</p><input class="rdSearch" id="rdSearch" type="search" placeholder="Find an institution, country or year\u2026" aria-label="Filter bank profiles"><div id="rdCount" aria-live="polite"></div>'+[...m.values()].map(v=>{let y=v[0],S=v.flatMap(T=>[T.org,T.title,T.date,...T.c.map(r),...T.aliases||[]]).join(" ").toLowerCase();return'<button class="rdCase" data-pr="bank" data-rid="'+e(y.id)+'" data-bank-search="'+e(S)+'"><span><b>'+e(l(y))+"</b><small>"+e(y.c.map(r).join(" \xB7 "))+"</small></span><span>"+v.length+" case"+(v.length>1?"s":"")+"<small>"+e(y.period||Lt(y)?.slice(0,10)||"Undated")+"</small></span>"+i("ChevronRight")+"</button>"}).join("")}let h=()=>'<div class="rdTitle">Public research API</div><p>Explore all recorded bank incidents, including the historical archive. Each case includes the source links, reported attribution, original currencies, date basis and share links. News coverage varies. Cite each original publisher. Historical EuRepoC material is subject to CC BY-NC 4.0.</p><div class="rdLinks">'+[["incidents?limit=500","View JSON"],["incidents?format=csv","Download CSV"],["weekly","Weekly report"]].map(([g,m])=>'<a target="_blank" rel="noopener" href="/api/v2/'+g+'">'+e(m)+i("ArrowUpRight",16)+"</a>").join("")+`</div><pre>GET /api/v2/incidents?country=KR&amp;since=2026-11-01
GET /api/v2/incidents?bank=Jeju&amp;format=csv
GET /api/v2/weekly</pre><p>Filter by bank, country, category, group, id, coverage (all, feed, archive), since or until. Use YYYY-MM-DD, two-letter country codes and a limit of 1\u2013500. Continue with offset. The original feed is available at /api/v1/incidents. Production allows 60 reads per minute per IP.</p>`;function p(){return o().map(m=>'<article class="swEntry"><div class="swRail"><span>'+e(r(m.country))+"</span><span>"+e(m.date.slice(0,10))+"</span></div><h3>"+e(m.topic)+'</h3><p>Two publishers reported on this topic. Check the source dates and locations for details. This signal does not establish an attack.</p><div class="swLinks">'+m.links.map(v=>a(v.link,v.source)).join(" \xB7 ")+"</div></article>").join("")+E0(n(),e,t,r)}let _=g=>'<div class="rdBar">'+c.map(([m,v,y])=>t("hub:"+m,i(v,15)+y,m===g?"rdOn":"")).join("")+"</div>"+{watchdesk:p,patterns:()=>L0(n(),r,e,t,Date.now(),s()),finance:f,directory:d,api:h}[g]();return document.addEventListener("input",g=>{if(g.target.id!=="rdSearch")return;let m=g.target.value.toLowerCase().trim(),v=0;for(let y of document.querySelectorAll("[data-bank-search]"))y.hidden=!y.dataset.bankSearch.includes(m),y.hidden||v++;document.getElementById("rdCount").textContent=v?v+" results":"No matching profiles"}),{tabs:c,ribbon:u,render:_,has:g=>c.some(([m])=>g===m)}}var k0=me(()=>{Yi();Cf();D0();Rf()});function pr(n){let e=new Map;for(let t of n.filter(Boolean))e.set(t,(e.get(t)||0)+1);return Array.from(e).sort((t,i)=>i[1]-t[1]||t[0].localeCompare(i[0]))}function ec(n){let e=no(n);return{total:e.length,banks:new Set(e.map(t=>t.org)).size,countries:new Set(e.flatMap(t=>t.c)).size,publications:e.reduce((t,i)=>t+(i.reports?.length||0),0),types:pr(e.map(t=>t.cat)),groups:pr(e.map(At)),...qi(e)}}function Lf(n,e=Date.now()){let t=ib(e-864e5),i=[],r=new Set;for(let o of no(n)){let c=o.reports?.filter(u=>u.date?.slice(0,10)===t)||[];if(!c.length)continue;for(let u of c)u.source&&r.add(u.source);let l=c[0];i.push({id:o.id,fresh:Lt(o)?.slice(0,10)===t,org:o.org,category:o.cat,confidence:o.confidence,countries:o.c,title:l.title,source:l.source,link:l.link,date:l.date,count:c.length})}i.sort((o,c)=>Number(c.fresh)-Number(o.fresh)||c.date.localeCompare(o.date));let a=i.filter(o=>o.fresh).length,s=r.size;return{date:t,created:new Date(e).toISOString(),summary:Nf(i),method:"TextRank",list:i,fresh:a,sources:s,updates:i.length-a,publications:i.reduce((o,c)=>o+c.count,0)}}function B0(n){let e=[...n.reports||[]].reverse();return e.length?e.map((t,i)=>{let r=t.title||"",a=[i?"Follow-up":"First report"];/\b(?:claims?|alleges?|alleged|reportedly)\b/i.test(r)&&a.push("Claim");let s=/\b(?:not|no|denies|denied|unconfirmed|never|unable|may|might|still|possibly|yet|could|reportedly|claimed|claims|alleged)\b|[?]/i.test(r);return!s&&/\b(?:bank|lender|banco|credit union)\b.{0,50}\b(?:confirms?|confirmed|discloses?|acknowledges?|notifies)\b/i.test(r)&&a.push("Disclosure"),!s&&/\b(?:investigat(?:es|ion|ing)|probe[sd]?|probing)\b/i.test(r)&&a.push("Investigation"),!s&&/\b(?:services? (?:fully )?restored|back online|resumes? operations|restores? (?:online )?(?:banking|services)|recovery completed)\b/i.test(r)&&a.push("Service recovery"),{...t,label:a.join(" \xB7 ")}}):[{date:n.date,label:"Archive record",link:Xi(n),title:n.title}]}function Df(n,e=Date.now()){return{at:e,items:Object.fromEntries(n.filter(t=>t.coverage==="Feed").map(t=>[t.id,[t.confidence,...t.reports.map(i=>i.link)]]))}}function F0(n,e){let t={fresh:[],updated:[]};if(!e?.items)return t;for(let i of no(n).filter(r=>r.coverage==="Feed")){let r=e.items[i.id];Array.isArray(r)?(r[0]!==i.confidence||i.reports.some(a=>!r.includes(a.link)))&&t.updated.push(i):t.fresh.push(i)}return t}function Nf(n){let e=n.slice(0,40).map((s,o)=>{let c=(s.reports?.[0]?.title||s.title||s.impact||"").trim(),l=new Set((c.toLowerCase().match(/[\p{L}\p{N}]+/gu)||[]).filter(u=>u.length>2&&!["the","and","for","that","from","with","bank","banks","after","into","its","this"].includes(u)));return{i:o,headline:c,words:l}}).filter(s=>s.headline);if(!e.length)return"";let t=e.map(s=>e.map(o=>s===o?0:[...s.words].filter(c=>o.words.has(c)).length/Math.sqrt((s.words.size||1)*(o.words.size||1)))),i=t.map(s=>s.reduce((o,c)=>o+c,0)),r=e.map(()=>1);for(let s=0;s<20;s++)r=e.map((o,c)=>.15+.85*r.reduce((l,u,f)=>l+u*(i[f]?t[f][c]/i[f]:1/e.length),0));let a=[];for(;a.length<Math.min(e.length,3);){let s=r.map((o,c)=>({i:c,score:o*(1-Math.max(0,...a.map(l=>t[c][l])))})).filter(o=>!a.includes(o.i)).sort((o,c)=>c.score-o.score)[0];if(!s||s.score<=0)break;a.push(s.i)}return a.map(s=>{let o=e[s],c=o.headline.length>130?o.headline.slice(0,127)+"\u2026":o.headline;return"["+(o.i+1)+"] "+c}).join(`
`)}var no,ib,U0,O0=me(()=>{Yi();no=n=>[...new Map(n.map(e=>[e.id,e])).values()].sort(Mn),ib=n=>new Date(n).toISOString().slice(0,10),U0=(n,e="",t="")=>n.filter(i=>{let r=Lt(i)?.slice(0,10);return(!e||r>=e)&&(!t||r<=t)})});function H0({state:n,esc:e,btn:t,tool:i,icon:r,geo:a,locations:s,external:o,go:c,matched:l,listRows:u,launch:f}){let d=[["board","LayoutDashboard","My desk"],["brief","Newspaper","Daily brief"],["network","Network","Network"],["countries","Earth","Compare"],["reports","FileText","Reports"]],h=z0("bexe.visit",null),p=h,_="board",g="",m="",v="",y="",S=0,T={bank:"",country:"",from:"",to:""},M="",x=z0("bexe.personal",{bank:"",country:"",cat:"",watch:!1}),b=()=>no(n().rows),N=q=>q.org==="Not available"?"Unnamed bank"+(q.c.length?" \xB7 "+s(q):""):q.org,R=q=>document.querySelector(q),k=(q,L,oe,te="dxButton")=>t("desk:"+q,(oe?r(oe):"")+e(L),te),W=q=>q?String.fromCodePoint(...[...q].map(L=>127397+L.charCodeAt(0)))+" ":"",E=(q,L=3)=>q.slice(0,L).map(([oe,te])=>e(oe)+" \xB7 "+te).join(" &nbsp; / &nbsp; ")||"Unknown",P=(q,L,oe="")=>'<div class="dxStat"><small>'+e(q)+"</small><b>"+e(L)+"</b>"+(oe?"<small>"+e(oe)+"</small>":"")+"</div>",A=(q,L=6)=>q.length?u(q.slice(0,L))+(q.length>L?"<details><summary>Show "+(q.length-L)+" more</summary>"+u(q.slice(L))+"</details>":""):'<p class="dxEmpty">No matching reports in the available coverage.</p>',B=(q,L)=>q.filter(oe=>(!L.bank||oe.org===L.bank)&&(!L.country||oe.c.includes(L.country))&&(!L.cat||oe.cat===L.cat)&&(!L.watch||l(oe))),U=()=>Da(b().flatMap(q=>q.c)).sort((q,L)=>a(q).localeCompare(a(L))),O=()=>Da(b().map(q=>q.org).filter(q=>q!=="Not available")),F=(q,L,oe,te,Ie="",ie=Re=>Re)=>"<label>"+e(L)+'<select data-desk-input="'+q+'">'+(Ie?'<option value="">'+e(Ie)+"</option>":"")+oe.map(Re=>'<option value="'+e(Re)+'" '+(te===Re?"selected":"")+">"+e(ie(Re))+"</option>").join("")+"</select></label>",H=q=>W(q)+a(q);function ne(){let q=b();if(!q.some(oe=>oe.coverage==="Feed"))return;let L=Df(q);p||(p=L),kf("bexe.visit",L)}function ye(){return F0(b(),p)}function pe(){let{fresh:q,updated:L}=ye();return q.length+L.length?t("desk:missed",r("History")+" Since your visit \xB7 "+q.length+" new \xB7 "+L.length+" updated","watchLink"):""}function Z(q){let L=qi(q),oe=te=>Object.entries(te).map(([Ie,ie])=>"<span>"+e(Ie)+' <b data-amount="'+ie+'">'+io(ie)+"</b></span>").join("")||"<span>Unknown</span>";return'<div class="dxLedger">'+[["Documented theft",L.stolen],["Reported estimates",L.reported],["Returned funds",L.returned]].map(([te,Ie])=>"<div><small>"+te+"</small>"+oe(Ie)+"</div>").join("")+"</div>"}function le(){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;let q=[...document.querySelectorAll("#page [data-amount]")];if(!q.length)return;let L=performance.now(),oe=te=>{if(!q[0].isConnected)return;let Ie=Math.max(0,Math.min(1,(te-L)/900));for(let ie of q)ie.textContent=io(Ie===1?+ie.dataset.amount:Math.floor(+ie.dataset.amount*(1-(1-Ie)**3)));Ie<1&&requestAnimationFrame(oe)};requestAnimationFrame(oe)}function be(){let q=b(),L=x,oe=B(q,L),te=ec(oe),{fresh:Ie,updated:ie}=ye(),Re=Ie.length+ie.length;return`<div class="dxGrid">
   <section class="dxBox dxWide"><div class="dxLine"><h2>My coverage</h2><small>Saved on this device</small></div>
   <div class="dxFields">${F("personalBank","Institution",O(),L.bank,"All banks")}${F("personalCountry","Country",U(),L.country,"Worldwide",H)}${F("personalCategory","Category",Da(q.map(Te=>Te.cat)),L.cat,"All categories")}</div>
   <div class="dxLine"><label class="dxCheck"><input type="checkbox" data-desk-input="onlyWatch" ${L.watch?"checked":""}> Watchlist only</label>${k("reset","Reset","RotateCcw","dxPlain")}</div>
   <div class="dxStats">${P("Incidents",te.total,"All dates")}${P("Last 30 days",oe.filter(Te=>qr(Te,30)).length,"First reports")}${P("Countries",te.countries)}${P("Records",te.records?io(te.records):"Unknown")}</div></section>
   <div class="dxStack">
   <section class="dxBox"><div class="dxLine"><h2>What you missed</h2>${Re?k("read","Mark read","Check","dxPlain"):""}</div>
   <p>${h?Re?Ie.length+" new incidents and "+ie.length+" updated since "+new Date(p.at).toLocaleString()+".":"You\u2019re caught up on worldwide bank reports.":"Your first visit sets the starting point for future updates."}</p>
   ${Ie.length?"<h3>Added to the feed</h3>"+A(Ie,3):""}${ie.length?"<h3>Follow-ups and revisions</h3>"+A(ie,3):""}</section>
   <section class="dxBox"><div class="dxLine"><h2>Latest in my coverage</h2>${k("myreport","Report","FileText","dxPlain")}</div>${A(oe,5)}</section></div>
   <div class="dxStack"><section class="dxBox"><div class="dxLine"><h2>Global financial impact</h2>${i("hub:finance","Coins","Review amounts and sources")}</div>${Z(q)}
   <p>All recorded dates. Amounts are separate, can overlap and are never converted. Totals change when evidence changes.</p></section>
   <section class="dxBox"><h2>My top categories</h2>${Oe(te.types)}<p>Reported groups \xB7 ${E(te.groups)}</p></section></div></div>`}function Oe(q){return q.slice(0,5).map(([L,oe])=>'<div class="dxBar"><div class="dxLine"><span>'+e(L)+"</span><b>"+oe+'</b></div><i style="width:'+100*oe/q[0][1]+'%"></i></div>').join("")||"<p>Insufficient data</p>"}function Ae(){let q=n().data.edition||Lf(b()),L=pr(q.list.flatMap(oe=>oe.countries.map(a)));return`<section class="dxBox dxBrief"><div class="dxLine"><span class="eyebrow">Morning briefing &nbsp; / &nbsp; ${e(q.date)} UTC</span>${k("briefPdf","Daily PDF","Download")}</div>
  <h2>${q.fresh} first reports \xB7 ${q.updates} follow-ups</h2>
  <p>${q.publications} publications from ${q.sources} sources. The daily edition covers the previous UTC day. Further coverage can arrive later.</p>
  ${q.summary?'<div class="dxAbstract"><small>'+(q.method==="OpenAI"?"AI briefing":"TextRank \xB7 Selected headlines")+" \xB7 Check references</small><p>"+e(q.summary)+"</p></div>":"<p>Leading categories \xB7 "+E(pr(q.list.map(oe=>oe.category)))+"</p>"}
  <small>Affected countries \xB7 ${E(L,6)}</small></section>
  <section class="dxBox"><h2>Source register</h2>${q.list.map((oe,te)=>'<div class="dxNews"><b>['+(te+1)+"]</b><div>"+t("detail:"+oe.id,e(oe.org),"dxPlain")+"<small> \xB7 "+(oe.fresh?"First report":"Follow-up")+" \xB7 "+e(oe.confidence)+"</small><p>"+e(oe.title)+"</p>"+o(oe.link,oe.source)+" \xB7 "+oe.count+" publication"+(oe.count===1?"":"s")+"</div></div>").join("")||"<p>No linked banking publications in this edition.</p>"}</section>`}function Ve(){let q=b().filter(At),L=pr(q.map(At));if(!L.length)return"<p>No named groups in current coverage.</p>";L.some(([ve])=>ve===g)||(g=L[0][0]);let oe=q.filter(ve=>At(ve)===g),te=oe.find(ve=>ve.id===m)||oe[0];m=te.id;let Ie=oe.indexOf(te),ie=Math.floor(Ie/8)*8,Re=oe.slice(ie,ie+8),Te=Re.map((ve,I)=>{let w=Math.PI*2*I/Re.length-Math.PI/2;return{r:ve,i:I,x:50+33*Math.cos(w),y:50+35*Math.sin(w)}});return`<div class="dxGrid"><section class="dxBox"><div class="dxLine"><h2>Reported connections</h2><small>${oe.length} incidents</small></div>
  ${F("actor","Reported group",L.map(([ve])=>ve),g)}
  <div class="dxOrbit"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><circle cx="50" cy="50" r="33"/><circle cx="50" cy="50" r="18"/>${Te.map(ve=>'<line x1="50" y1="50" x2="'+ve.x+'" y2="'+ve.y+'" class="'+(ve.r===te?"isSelected":"")+'"/>').join("")}</svg>
  <div class="dxCore">${r("Fingerprint",22)}<b>${e(g)}</b></div>
  ${Te.map(({r:ve,i:I,x:w,y:X})=>'<button class="dxPoint '+(ve===te?"isSelected":"")+'" style="left:'+w+"%;top:"+X+'%" data-a="desk:node" data-id="'+e(ve.id)+'" aria-pressed="'+(ve===te)+'" aria-label="'+e(ve.org+" "+mr(ve))+'">'+r("Landmark",15)+"<span>"+e(ve.c[0]||"\u2014")+" \xB7 "+mr(ve).slice(0,4)+"</span></button>").join("")}</div>
  <small>Each line links a reported group to a historical bank incident. Attribution can be disputed.</small></section>
  <section class="dxBox"><div class="eyebrow">Selected incident \xB7 ${e(mr(te))}</div><h2>${e(N(te))}</h2>
  <p>${e(s(te))} \xB7 ${e(te.cat)} \xB7 ${e(te.confidence)}</p>
  <p>${e(te.impact||te.title)}</p><div class="dxLine">${k("inspect","Open incident","ArrowUpRight")}${o(Xi(te),"Source")}</div>
  <h3>Explore the network</h3>${oe.map(ve=>'<button class="dxPick '+(ve===te?"active":"")+'" data-a="desk:node" data-id="'+e(ve.id)+'"><span>'+e(N(ve))+"</span><small>"+e(mr(ve))+"</small></button>").join("")}</section></div>`}function st(q){let L=S===30?"day":S?"month":"year",oe=Re=>Re.slice(0,S===30?10:S?7:4),te=q.map(Re=>new Map(pr(Re.map(Te=>oe(mr(Te))).filter(Te=>/^\d/.test(Te))))),Ie=S?[...new Set(Array.from({length:S},(Re,Te)=>oe(new Date(Date.now()-Te*864e5).toISOString())))].reverse():Da(te.flatMap(Re=>[...Re.keys()]));if(!Ie.length)return"";if(!S)for(let Re=+Ie.at(-1)-1;Re>+Ie[0];Re--)Ie.includes(String(Re))||Ie.push(String(Re));Ie.sort();let ie=Math.max(1,...te.flatMap(Re=>[...Re.values()]));return'<section class="dxBox dxWide"><div class="dxLine"><h2>First reports by '+L+"</h2><small>"+e(a(v))+" \xB7 Mint &nbsp; / &nbsp; "+e(a(y))+' \xB7 Blue</small></div><div class="dxSequence">'+Ie.map(Re=>{let Te=te.map(I=>I.get(Re)||0),ve=Re+" \xB7 "+a(v)+" "+Te[0]+" \xB7 "+a(y)+" "+Te[1];return'<div tabindex="0" aria-label="'+e(ve)+'" data-note="'+e(ve)+'">'+Te.map(I=>'<i style="height:'+100*I/ie+'%"></i>').join("")+"</div>"}).join("")+'</div><div class="dxLine"><small>'+Ie[0]+"</small><small>Peak \xB7 "+ie+"</small><small>"+Ie.at(-1)+"</small></div></section>"}function Xe(){let q=U();v=v||(q.includes("US")?"US":q[0]),y=y||(q.includes("IN")?"IN":q[1]);let L=[v,y].map(te=>b().filter(Ie=>Ie.c.includes(te)&&(!S||mr(Ie)>=new Date(Date.now()-(S-1)*864e5).toISOString().slice(0,10)&&mr(Ie)<=Uf()))),oe=L.map(te=>te.length);return'<section class="dxBox"><div class="dxFields">'+F("left","First country",q,v,"",H)+F("right","Second country",q,y,"",H)+F("duration","Period",["0","30","365"],String(S),"",te=>+te?"Last "+te+" days":"All dates")+'</div><p>First reports and archive starts. A multi-country incident counts once in each affected country. Coverage varies across countries.</p></section><div class="dxGrid">'+st(L)+L.map((te,Ie)=>{let ie=[v,y][Ie],Re=ec(te);return'<section class="dxBox"><div class="dxLine"><h2>'+e(H(ie))+"</h2>"+k("country"+Ie,"PDF","FileText","dxPlain")+'</div><div class="dxStats">'+P("Incidents",Re.total)+P("Bank labels",Re.banks)+P("Records",Re.records?io(Re.records):"Unknown")+'</div><div class="dxBar"><i style="width:'+Re.total*100/Math.max(...oe,1)+'%"></i></div><p>Reported amounts \xB7 '+e(ri(Re.reported))+"<br>Documented theft \xB7 "+e(ri(Re.stolen))+"</p><h3>Categories</h3>"+Oe(Re.types)+"<h3>Incident history</h3>"+A(te,4)+"</section>"}).join("")+"</div>"}function $e(){let q=T.incident?b().filter(te=>te.id===T.incident):U0(B(b(),T),T.from,T.to),L=T.incident&&q.length?N(q[0])+" \xB7 "+T.incident:[T.bank,T.country?a(T.country):"",T.cat,T.watch?"Watchlist":""].filter(Boolean).join(" \xB7 ")||"Worldwide banking incidents",oe=(T.from||"Earliest record")+" to "+(T.to||Uf())+" UTC";return{rows:q,scope:L,range:oe,locations:s}}function lt(){let q=$e(),L=q.rows.length,oe=(te,Ie)=>"<label>"+Ie+'<input type="date" data-desk-input="'+te+'" value="'+e(T[te])+'"></label>';return`<div class="dxGrid"><section class="dxBox"><div class="eyebrow">Report builder</div><h2>Intelligence report</h2>
  <div class="dxFields dxTwo">${F("bank","Institution",O(),T.bank,"All banks")}${F("country","Country",U(),T.country,"Worldwide",H)}${oe("from","Start \xB7 UTC")}${oe("to","End \xB7 UTC")}${F("cat","Category",Da(b().map(te=>te.cat)),T.cat,"All categories")}</div>
  <label class="dxCheck"><input type="checkbox" data-desk-input="watch" ${T.watch?"checked":""}> Watchlist only</label>
  <div class="dxProof"><small>BANKRUPT.EXE &nbsp; / &nbsp; INTELLIGENCE</small><h2>${e(q.scope)}</h2><p>${e(q.range)}</p><strong>${L}</strong> incidents</div>
  <p>Includes totals for the selection and up to 40 recent incidents with links to original sources.</p>
  <div class="dxActions">${L?k("pdf","Download PDF","Download")+k("aiPdf",n().data.reportAI?"AI report PDF":"TextRank PDF","Sparkles","dxButton dxAlt"):""}${k("clear","Reset","RotateCcw","dxPlain")}</div>
  ${n().data.reportAI?"<small>AI reports summarize up to eight incidents through OpenAI. Check the citations.</small>":"<small>TextRank selects representative headlines from the cited records on this device.</small>"}
  <div id="reportStatus" role="status"></div></section><section class="dxBox"><h2>Evidence preview</h2>${A(q.rows.slice(0,40),5)}</section></div>`}let Q=!1;async function Me(q,L,oe=!1){if(Q)return;let te=$e(),Ie=R("#reportStatus")||q.parentElement.appendChild(document.createElement("small"));if(oe){let ie=n().data.edition||Lf(b()),Re=new Map(b().map(Te=>[Te.id,Te]));te.scope="Daily briefing",te.range=ie.date+" UTC \xB7 Linked coverage",te.rows=ie.list.map(Te=>{let ve=Re.get(Te.id);return ve?{...ve,reports:[Te]}:null}).filter(Boolean),te.rows.length===ie.list.length&&(te.summary=ie.summary,te.method=ie.method)}if(!te.rows.length){Ie.textContent="No incidents in this selection.";return}q.disabled=!0,Q=!0;try{let{save:ie,pdfReport:Re}=await V0();if(L&&!n().data.reportAI)te.summary=Nf(te.rows),te.method="TextRank";else if(L){Ie.textContent="Preparing an AI summary\u2026";let Te=await fetch("/api/report",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({ids:te.rows.slice(0,8).map(ve=>ve.id)}),signal:AbortSignal.timeout(35e3)});if(!Te.ok){Ie.textContent=Te.status===429?"Rate limit reached. Try again in one minute.":"AI summary unavailable. Download the standard PDF instead.";return}te.summary=(await Te.json()).answer}Ie.textContent="Building report\u2026",ie(await Re(te),"Bankrupt.exe-"+(oe?"brief-":"report-")+Uf()+".pdf"),Ie.textContent="PDF ready."}catch{Ie.textContent="Could not create the PDF. Try again when connected."}finally{q.disabled=!1,Q=!1}}function fe(){return'<div class="dxWorkspace"><div class="dxTabs">'+d.map(([q,L,oe])=>k(q,oe,L,"dxTab "+(_===q?"active":""))).join("")+"</div>"+{board:be,brief:Ae,network:Ve,countries:Xe,reports:lt}[_]()+"</div>"}function Le(q){_=q,R("#detail").open&&R("#detail").close(),R("#hub").open&&R("#hub").close(),R("#notifications").matches(":popover-open")&&R("#notifications").hidePopover(),c("Workspace")}function Ee(){let q=R("#page .dxWorkspace");q&&(q.outerHTML=fe(),le())}function Ze(q){let L=q.dataset.deskInput;if(!L)return!1;T.incident&&delete T.incident;let oe=q.type==="checkbox"?q.checked:q.value,te={personalBank:"bank",personalCountry:"country",personalCategory:"cat",onlyWatch:"watch"};return te[L]?(x[te[L]]=oe,kf("bexe.personal",x)):L==="actor"?(g=oe,m=""):L==="left"||L==="right"?L==="left"?(oe===y&&(y=v),v=oe):(oe===v&&(v=y),y=oe):L==="duration"?S=Number(oe):T[L]=oe,Ee(),R('[data-desk-input="'+L+'"]')?.focus({preventScroll:!0}),!0}function ze(q,L){if(d.some(oe=>q===oe[0]))return Le(q);if(q==="missed"){Le("board"),R("#page .dxStack")?.scrollIntoView({block:"center"});return}if(q==="read"&&(p=Df(b()),R(".missedNotice")?.remove()),q==="node"&&(m=L.dataset.id),q==="inspect")return f(b().find(oe=>oe.id===(m||b().find(te=>At(te)===g)?.id)));if(q==="reset"&&(x={},kf("bexe.personal",x)),q==="clear"&&(T={}),q==="myreport")return T={...x},Le("reports");if(q==="bankPdf")return T=M.org==="Not available"?{incident:M.id}:{bank:M.org},Le("reports");if(q==="country0"||q==="country1")return T={country:q==="country0"?v:y,from:S?new Date(Date.now()-(S-1)*864e5).toISOString().slice(0,10):""},Le("reports");if(q==="relations")return g=L.dataset.group,m=L.dataset.id,Le("network");if(q==="pdf"||q==="aiPdf"||q==="briefPdf")return Me(L,q==="aiPdf",q==="briefPdf");if(q==="share")return et(L.dataset.id);Ee()}async function et(q){let L=b().find(Re=>Re.id===q);if(!L)return;let oe=R("#sharePreview");if(oe.childElementCount){oe.replaceChildren();return}oe.innerHTML='<canvas aria-label="Incident graphic"></canvas><div class="dxActions"><button class="dxButton" disabled>Preparing\u2026</button><button class="dxPlain">Copy incident link</button></div><small role="status"></small>',oe.scrollIntoView({block:"nearest"});let[te,Ie]=oe.querySelectorAll("button"),ie=oe.querySelector("small");Ie.onclick=async()=>{try{await navigator.clipboard.writeText(G0(L)),ie.textContent="Incident link copied."}catch{ie.textContent=G0(L)}};try{let{graphic:Re,save:Te}=await V0(),ve=oe.querySelector("canvas");await Re(ve,L,n().C),te.disabled=!1,te.textContent="Download PNG",te.onclick=()=>ve.toBlob(I=>{I&&Te(I,"Bankrupt.exe-"+L.id+".png")},"image/png")}catch{ie.textContent="Graphic unavailable. You can still copy the link.",te.remove()}}function dt(q,L){M=q;let oe=ec(L),te=At(q),Ie=Da(L.map(Re=>Re.records)),ie=pr(L.map(Re=>mr(Re).slice(0,4))).sort((Re,Te)=>Te[0].localeCompare(Re[0]));return`<div class="dxExposure"><div class="dxActions"><button class="dxButton" data-a="desk:share" data-id="${e(q.id)}">${r("Share2")} Share card</button>${k("bankPdf","Create PDF","FileText","dxButton dxAlt")}${te?'<button class="dxPlain" data-a="desk:relations" data-group="'+e(te)+'" data-id="'+e(q.id)+'">'+r("Network")+" Network</button>":""}</div>
  <div id="sharePreview"></div>
  <details open><summary>Bank exposure \xB7 ${oe.total} recorded incident${oe.total===1?"":"s"}</summary>
  <div class="dxStats">${P("Past year",L.filter(Re=>qr(Re,365)).length)}${P("Affected records",oe.records?io(oe.records):"Unknown")}${P("Reported amounts",ri(oe.reported))}</div>
  ${Ie.length?"<p>Reported scope \xB7 "+Ie.map(e).join(" / ")+"</p>":""}<p>Documented theft \xB7 ${e(ri(oe.stolen))} &nbsp; / &nbsp; Returns \xB7 ${e(ri(oe.returned))}</p>
  <small>Incident counts by year \xB7 ${E(ie,10)}</small><p>Categories \xB7 ${E(oe.types)}</p><small>Matching institution labels and countries. Coverage is incomplete.</small></details>
  <details open><summary>Incident timeline</summary><small>Stages follow published wording and may be unverified. Missing stages remain unknown.</small><div class="dxTrail">${B0(q).map(Re=>"<div><small>"+e(Re.date?.slice(0,10)||"Undated")+"</small><b>"+e(Re.label)+"</b><p>"+e(Re.title)+"</p>"+o(Re.link,Re.source||"Source")+"</div>").join("")}</div></details></div>`}return{capture:ne,missed:pe,render:fe,click:ze,change:Ze,exposure:dt,animate:le}}var z0,kf,mr,Da,io,V0,Uf,rb,G0,W0=me(()=>{Yi();O0();z0=(n,e)=>{try{return JSON.parse(localStorage.getItem(n))??e}catch{return e}},kf=(n,e)=>{try{return localStorage.setItem(n,JSON.stringify(e)),!0}catch{return!1}},mr=n=>Lt(n)?.slice(0,10)||"Undated",Da=n=>[...new Set(n.filter(Boolean))].sort((e,t)=>e.localeCompare(t)),io=n=>n.toLocaleString("en-US"),V0=()=>import("./exports.js"),Uf=()=>new Date().toISOString().slice(0,10),rb=n=>"#incident="+encodeURIComponent(n.id),G0=n=>location.origin+"/"+rb(n)});var q0,X0=me(()=>{to();q0=n=>/\b(?:forecast(?:ing|s)?|predict(?:ions?|ing|ed|s)?|next (?:week|seven days|7 days)|(?:will|might|could) .{0,60}(?:attacked|be next|hit next))\b/i.test(n)});var Zn,Bf=me(()=>{Zn={VA:["Vatican City",41.903,12.453],SM:["San Marino",43.936,12.442],LI:["Vaduz",47.134,9.517],LU:["Luxembourg",49.612,6.13],FM:["Palikir",6.917,158.15],MH:["Majuro",7.103,171.38],TV:["Funafuti",-8.517,179.217],PW:["Melekeok",7.487,134.627],MC:["Monaco",43.74,7.407],KI:["Tarawa",1.338,173.018],KM:["Moroni",-11.704,43.24],AD:["Andorra",42.5,1.516],TT:["Port-of-Spain",10.652,-61.517],RW:["Kigali",-1.952,30.059],SZ:["Mbabane",-26.317,31.133],SI:["Ljubljana",46.055,14.515],SK:["Bratislava",48.15,17.117],QA:["Doha",25.287,51.533],ME:["Podgorica",42.466,19.266],CH:["Bern",46.917,7.467],DM:["Roseau",15.301,-61.387],DJ:["Djibouti",11.595,43.148],GM:["Banjul",13.454,-16.592],MK:["Skopje",42,21.433],BB:["Bridgetown",13.102,-59.617],BI:["Bujumbura",-3.376,29.36],VC:["Kingstown",13.148,-61.212],LC:["Castries",14.002,-61],KN:["Basseterre",17.302,-62.717],MU:["Port Louis",-20.167,57.5],GD:["Saint George's",12.053,-61.742],BH:["Manama",26.236,50.583],AG:["Saint John's",17.118,-61.85],UY:["Montevideo",-34.856,-56.173],TG:["Lom\xE9",6.134,1.221],TN:["Tunis",36.803,10.18],AE:["Abu Dhabi",24.467,54.367],TM:["Ashgabat",37.95,58.383],ZM:["Lusaka",-15.415,28.281],ZW:["Harare",-17.816,31.043],TL:["Dili",-8.559,125.579],VU:["Port Vila",-17.733,168.317],HN:["Tegucigalpa",14.104,-87.219],GY:["Georgetown",6.802,-58.167],IS:["Reykjav\xEDk",64.15,-21.95],HT:["Port-au-Prince",18.543,-72.338],UG:["Kampala",.319,32.581],SR:["Paramaribo",5.835,-55.167],NE:["Niamey",13.519,2.115],TJ:["Dushanbe",38.56,68.774],PY:["Asunci\xF3n",-25.294,-57.643],NI:["Managua",12.155,-86.27],SL:["Freetown",8.472,-13.236],PK:["Islamabad",33.702,73.165],NP:["Kathmandu",27.719,85.315],ZA:["Cape Town",-33.918,18.433],PG:["Port Moresby",-9.465,147.193],SB:["Honiara",-9.438,159.95],PA:["Panama City",8.97,-79.535],MA:["Rabat",34.025,-6.836],MD:["Chi\u0219in\u0103u",47.005,28.858],MZ:["Maputo",-25.953,32.587],SO:["Mogadishu",2.069,45.365],OM:["Muscat",23.613,58.593],LK:["Colombo",6.932,79.858],MN:["Ulaanbaatar",47.919,106.915],NA:["Windhoek",-22.57,17.084],NG:["Abuja",9.085,7.531],GW:["Bissau",11.865,-15.598],JO:["Amman",31.952,35.931],LT:["Vilnius",54.683,25.317],LV:["Riga",56.95,24.1],KG:["Bishkek",42.875,74.583],LS:["Maseru",-29.317,27.483],MG:["Antananarivo",-18.915,47.515],EC:["Quito",-.213,-78.502],CR:["San Jos\xE9",9.937,-84.086],SV:["San Salvador",13.712,-89.205],JM:["Kingston",17.977,-76.767],TD:["N'Djamena",12.115,15.047],GQ:["Malabo",3.75,8.783],ER:["Asmara",15.333,38.933],HR:["Zagreb",45.8,16],EE:["Tallinn",59.434,24.728],MW:["Lilongwe",-13.983,33.783],GT:["Guatemala City",14.623,-90.529],GA:["Libreville",.385,9.458],FJ:["Suva",-18.133,178.442],MR:["Nouakchott",18.086,-15.975],ML:["Bamako",12.652,-8.002],LB:["Beirut",33.874,35.508],GE:["Tbilisi",41.727,44.789],KZ:["Nur-Sultan",51.181,71.428],LA:["Vientiane",17.967,102.6],CG:["Brazzaville",-4.257,15.283],GN:["Conakry",9.533,-13.682],CI:["Abidjan",5.322,-4.042],CA:["Ottawa",45.419,-75.702],RS:["Belgrade",44.821,20.466],BN:["Bandar Seri Begawan",4.883,114.933],BO:["La Paz",-16.496,-68.152],BZ:["Belmopan",17.252,-88.767],CF:["Bangui",4.367,18.558],CM:["Yaound\xE9",3.869,11.515],AL:["Tirana",41.328,19.819],AM:["Yerevan",40.183,44.512],AZ:["Baku",40.397,49.86],KH:["Phnom Penh",11.552,104.915],BJ:["Cotonou",6.402,2.518],BG:["Sofia",42.685,23.315],BY:["Minsk",53.902,27.565],BT:["Thimphu",27.473,89.639],BW:["Gaborone",-24.646,25.912],AU:["Canberra",-35.283,149.129],BF:["Ouagadougou",12.372,-1.527],BA:["Sarajevo",43.85,18.383],MM:["Naypyidaw",19.769,96.117],BM:["Hamilton",32.294,-64.784],TO:["Nuku'alofa",-21.139,-175.221],SC:["Victoria",-4.617,55.45],ST:["S\xE3o Tom\xE9",.333,6.733],WS:["Apia",-13.842,-171.739],MT:["Valletta",35.9,14.515],MV:["Mal\xE9",4.167,73.5],IL:["Jerusalem",31.778,35.207],CV:["Praia",14.917,-23.517],BS:["Nassau",25.083,-77.35],CY:["Nicosia",35.167,33.367],NZ:["Wellington",-41.3,174.783],VN:["Hanoi",21.035,105.848],TR:["Ankara",39.929,32.862],HU:["Budapest",47.502,19.081],YE:["Sanaa",15.357,44.205],RO:["Bucharest",44.435,26.098],SY:["Damascus",33.502,36.298],PT:["Lisbon",38.725,-9.147],SD:["Khartoum",15.59,32.532],NO:["Oslo",59.919,10.748],PL:["Warsaw",52.252,20.998],KP:["Pyongyang",39.021,125.753],TZ:["Dar es Salaam",-6.798,39.266],IE:["Dublin",53.335,-6.251],LR:["Monrovia",6.315,-10.8],MY:["Kuala Lumpur",3.169,101.698],CU:["Havana",23.134,-82.366],CZ:["Prague",50.085,14.464],KW:["Kuwait City",29.372,47.976],DO:["Santo Domingo",18.472,-69.902],GH:["Accra",5.552,-.219],LY:["Tripoli",32.892,13.18],FI:["Helsinki",60.178,24.932],DK:["K\xF8benhavn",55.681,12.562],BR:["Bras\xEDlia",-15.781,-47.918],BE:["Brussels",50.835,4.331],BD:["Dhaka",23.725,90.407],AO:["Luanda",-8.836,13.232],DZ:["Algiers",36.765,3.049],VE:["Caracas",10.503,-66.919],UA:["Kyiv",50.435,30.515],UZ:["Tashkent",41.314,69.293],ES:["Madrid",40.402,-3.685],SE:["Stockholm",59.353,18.095],TH:["Bangkok",13.752,100.515],PE:["Lima",-12.046,-77.052],SN:["Dakar",14.718,-17.475],NL:["Amsterdam",52.352,4.915],KR:["Seoul",37.568,126.998],PH:["Manila",14.606,120.98],DE:["Berlin",52.524,13.4],CD:["Kinshasa",-4.328,15.313],IN:["New Delhi",28.6,77.2],GR:["Athens",37.985,23.731],IQ:["Baghdad",33.341,44.392],ET:["Addis Ababa",9.035,38.698],IR:["Tehran",35.674,51.422],AR:["Buenos Aires",-34.601,-58.399],AF:["Kabul",34.519,69.181],AT:["Vienna",48.202,16.365],TW:["Taipei",25.036,121.568],US:["Washington,  D.C.",38.901,-77.011],GB:["London",51.502,-.119],SA:["Riyadh",24.643,46.771],RU:["Moscow",55.754,37.614],MX:["Mexico City",19.444,-99.133],IT:["Rome",41.898,12.481],CN:["Beijing",39.931,116.386],KE:["Nairobi",-1.281,36.815],ID:["Jakarta",-6.172,106.827],CO:["Bogota",4.598,-74.085],EG:["Cairo",30.052,31.248],JP:["Tokyo",35.687,139.749],FR:["Paris",48.869,2.331],CL:["Santiago",-33.448,-70.669],SG:["Singapore",1.295,103.854]}});var tc,Y0=me(()=>{tc={B_wa:["B_wa.ico","https://www.westernalliancebancorporation.com/themes/custom/cohesion-theme-child/favicon.ico"],B_bz:["B_bz.png","https://www.belizebank.com/favicon.ico"],B_arg:["B_arg.png","https://www.argenta.be/etc.clientlibs/argenta/clientlibs/clientlib-site/resources/img/favicons/favicon-32x32.png"],B_ibc:["B_ibc.ico","https://www.ibc.com/favicon.ico"],B_tw:["B_tw.ico","https://www.cathaybk.com.tw/favicon.ico"],B_bred:["B_bred.png","https://www.bred.fr/icon_bred.png"],B_buck:["B_buck.png","https://www.joinbsb.com/assets/img/logos/favicons/favicon-96x96.png"],B_amp:["B_amp.ico","https://www.amp.com.au/etc.clientlibs/amp-2024/clientlibs/clientlib-react/resources/assets/images/favicon.ico"],B_finwise:["B_finwise.png","https://www.finwise.bank/wp-content/uploads/2022/10/cropped-blue-owl-favicon-32x32.png"],E3989:["E3989.png","https://www.bancaditalia.it/application/themes/bdi2/img/favicon.png"],E3585:["E3585.png","https://www.getevolved.com/wp-content/uploads/2025/03/Logo.png"],E3559:["E3559.png","https://www.truist.com/favicon.ico"],E3969:["E3969.png","https://nbg.gov.ge/images/favicon.png"],E3634:["E3634.png","https://www.bb.org.bd/en/assets/img/website/favicon.png"],E3321:["E3321.png","https://cbl.gov.ly/micifaf/2023/07/favicon.png"],E3145:["E3145.ico","https://www.southstatebank.com/favicon.ico?favicon.0puxwa3m-hw_d.ico"],E3467:["E3467.png","https://www.santander.com/content/dam/santander-com/resources/favicon/apple-touch-icon.png"],E2773:["E2773.png","https://www.icbc.com.cn/favicon.ico"],E3134:["E3134.png","https://www.credit-agricole.com/themes/custom/prothis/images/favicons/apple-touch-icon.png"],E2362:["E2362.png","https://www.eib.org/img/icons/favicons/favicon-32x32.png?v=0.1"],E2469:["E2469.ico","https://www.intesasanpaolo.com/etc/designs/vetrina/favicon.ico"],E2347:["E2347.ico","https://www.dbsa.org/themes/custom/dbsa2020/favicon.ico"],E2046:["E2046.ico","https://www.td.com/etc.clientlibs/tdsite/clientlibs/clientlib-wealth/resources/images/favicon.ico"],E177:["E177.png","https://www.citigroup.com/global/citigroup-ui/akpublic/images/gpa_favicon.ico"],E2291:["E2291.ico","https://www.bankfab.com/favicon.ico"],B_nab:["B_nab.ico","https://www.nab.com.au/favicon.ico"],E442:["E442.ico","https://www.federalreserve.gov/favicon.ico"],E1945:["E1945.png","https://www.eestipank.ee/favicon.ico"],E1653:["E1653.ico","https://www.cbr.ru/favicon.ico"],E1835:["E1835.ico","https://www.nationalbanken.dk/favicon.ico"],E576:["E576.png","https://www.tcmb.gov.tr/wps/wcm/connect/aceca2cb-abc7-49e9-973a-74e5e4fd986a/Favicon%281%29.png?MOD=AJPERES&amp;CACHEID=ROOTWORKSPACE-aceca2cb-abc7-49e9-973a-74e5e4fd986a-nrp7cpr"],E2297:["E2297.ico","https://www.bccroma.it/favicon.ico"],E1056:["E1056.png","https://www.feib.com.tw/static/images/common/favicon-32x32.png"],E1145:["E1145.ico","https://www.bde.es/f/webbe/INF/assets/images/favicon.ico"]}});function ob(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function cb(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function $a(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function dv(){let n=$a("canvas");return n.style.display="block",n}function Jh(...n){let e="THREE."+n.shift();Ka?Ka("log",e,...n):console.log(e,...n)}function fv(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function je(...n){n=fv(n);let e="THREE."+n.shift();if(Ka)Ka("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Qe(...n){n=fv(n);let e="THREE."+n.shift();if(Ka)Ka("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ei(...n){let e=n.join(" ");e in Z0||(Z0[e]=!0,je(...n))}function hv(n,e,t){return new Promise(function(i,r){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}function fa(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]).toLowerCase()}function ct(n,e,t){return Math.max(e,Math.min(t,n))}function jh(n,e){return(n%e+e)%e}function ub(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function db(n,e,t){return n!==e?(t-n)/(e-n):0}function fo(n,e,t){return(1-t)*n+t*e}function fb(n,e,t,i){return fo(n,e,1-Math.exp(-t*i))}function hb(n,e=1){return e-Math.abs(jh(n,e*2)-e)}function pb(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function mb(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function gb(n,e){return n+Math.floor(Math.random()*(e-n+1))}function xb(n,e){return n+Math.random()*(e-n)}function vb(n){return n*(.5-Math.random())}function yb(n){n!==void 0&&(J0=n);let e=J0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _b(n){return n*uo}function Sb(n){return n*Qa}function bb(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Mb(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function nl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function wb(n,e,t,i,r){let a=Math.cos,s=Math.sin,o=a(t/2),c=s(t/2),l=a((e+i)/2),u=s((e+i)/2),f=a((e-i)/2),d=s((e-i)/2),h=a((i-e)/2),p=s((i-e)/2);switch(r){case"XYX":n.set(o*u,c*f,c*d,o*l);break;case"YZY":n.set(c*d,o*u,c*f,o*l);break;case"ZXZ":n.set(c*f,c*d,o*u,o*l);break;case"XZX":n.set(o*u,c*p,c*h,o*l);break;case"YXY":n.set(c*h,o*u,c*p,o*l);break;case"ZYZ":n.set(c*p,c*h,o*u,o*l);break;default:je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function $h(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mv(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=$h(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function gv(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=$h(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}function Ab(){let n={enabled:!0,workingColorSpace:go,spaces:{},convert:function(r,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===It&&(r.r=er(r.r),r.g=er(r.g),r.b=er(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===It&&(r.r=Za(r.r),r.g=Za(r.g),r.b=Za(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===sr?xo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[go]:{primaries:e,whitePoint:i,transfer:xo,toXYZ:$0,fromXYZ:K0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:e,whitePoint:i,transfer:It,toXYZ:$0,fromXYZ:K0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),n}function er(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Za(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function zf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Wc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}function qf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function Qf(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){jr.fromArray(n,a);let o=r.x*Math.abs(jr.x)+r.y*Math.abs(jr.y)+r.z*Math.abs(jr.z),c=e.dot(jr),l=t.dot(jr),u=i.dot(jr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}function Gb(n,e,t,i,r,a,s,o){let c;if(e.side===En?c=i.intersectTriangle(s,a,r,!0,o):c=i.intersectTriangle(r,a,s,e.side===Cr,o),c===null)return null;_c.copy(o),_c.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(_c);return l<t.near||l>t.far?null:{distance:l,point:_c.clone(),object:n}}function Sc(n,e,t,i,r,a,s,o,c,l){n.getVertexAttribute("position",o,hc),n.getVertexAttribute("position",c,pc),n.getVertexAttribute("position",l,mc);let u=Gb(n,e,t,i,hc,pc,mc,fx);if(u){let f=new V;So.getBarycoord(fx,hc,pc,mc,f),r&&(n.getVertexAttribute("uv",o,gc),n.getVertexAttribute("uv",c,xc),n.getVertexAttribute("uv",l,vc),u.uv=new xe().addScaledVector(gc,f.x).addScaledVector(xc,f.y).addScaledVector(vc,f.z)),a&&(n.getVertexAttribute("uv1",o,gc),n.getVertexAttribute("uv1",c,xc),n.getVertexAttribute("uv1",l,vc),u.uv1=new xe().addScaledVector(gc,f.x).addScaledVector(xc,f.y).addScaledVector(vc,f.z)),s&&(n.getVertexAttribute("normal",o,cx),n.getVertexAttribute("normal",c,ux),n.getVertexAttribute("normal",l,dx),u.normal=new V().addScaledVector(cx,f.x).addScaledVector(ux,f.y).addScaledVector(dx,f.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new V,materialIndex:0};So.getNormal(hc,pc,mc,d.normal),u.face=d,u.barycoord=f}return u}function wc(n,e,t,i,r,a,s){let o=n.geometry.attributes.position;if(Jc.fromBufferAttribute(o,r),jc.fromBufferAttribute(o,a),t.distanceSqToSegment(Jc,jc,ah,mx)>i)return;ah.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(ah);if(!(l<e.near||l>e.far))return{distance:l,point:mx.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}function Kh(){let n=0,e=0,t=0,i=0;function r(a,s,o,c){n=a,e=o,t=-3*a+3*s-2*o-c,i=2*a-2*s+o+c}return{initCatmullRom:function(a,s,o,c,l){r(s,o,l*(o-a),l*(c-s))},initNonuniformCatmullRom:function(a,s,o,c,l,u,f){let d=(s-a)/l-(o-a)/(l+u)+(o-s)/u,h=(o-s)/u-(c-s)/(u+f)+(c-o)/f;d*=u,h*=u,r(s,o,d,h)},calc:function(a){let s=a*a,o=s*a;return n+e*a+t*s+i*o}}}function _x(n,e,t,i,r){let a=(i-e)*.5,s=(r-t)*.5,o=n*n,c=n*o;return(2*t-2*i+a+s)*c+(-3*t+3*i-2*a-s)*o+a*n+t}function Wb(n,e){let t=1-n;return t*t*e}function qb(n,e){return 2*(1-n)*n*e}function Xb(n,e){return n*n*e}function ho(n,e,t,i){return Wb(n,e)+qb(n,t)+Xb(n,i)}function Yb(n,e){let t=1-n;return t*t*t*e}function Zb(n,e){let t=1-n;return 3*t*t*n*e}function Jb(n,e){return 3*(1-n)*n*n*e}function jb(n,e){return n*n*n*e}function po(n,e,t,i,r){return Yb(n,e)+Zb(n,t)+Jb(n,i)+jb(n,r)}function $b(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,a=vv(n,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,c,l;if(i&&(a=nM(n,e,a,t)),n.length>80*t){o=n[0],c=n[1];let u=o,f=c;for(let d=t;d<r;d+=t){let h=n[d],p=n[d+1];h<o&&(o=h),p<c&&(c=p),h>u&&(u=h),p>f&&(f=p)}l=Math.max(u-o,f-c),l=l!==0?32767/l:0}return Lo(a,s,t,o,c,l,0),s}function vv(n,e,t,i,r){let a;if(r===hM(n,e,t,i)>0)for(let s=e;s<t;s+=i)a=Sx(s/i|0,n[s],n[s+1],a);else for(let s=t-i;s>=e;s-=i)a=Sx(s/i|0,n[s],n[s+1],a);return a&&ss(a,a.next)&&(No(a),a=a.next),a}function aa(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ss(t,t.next)||Gt(t.prev,t,t.next)===0)){if(No(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Lo(n,e,t,i,r,a,s){if(!n)return;!s&&a&&oM(n,i,r,a);let o=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(a?Qb(n,i,r,a):Kb(n)){e.push(c.i,n.i,l.i),No(n),n=l.next,o=l.next;continue}if(n=l,n===o){s?s===1?(n=eM(aa(n),e),Lo(n,e,t,i,r,a,2)):s===2&&tM(n,e,t,i,r,a):Lo(aa(n),e,t,i,r,a,1);break}}}function Kb(n){let e=n.prev,t=n,i=n.next;if(Gt(e,t,i)>=0)return!1;let r=e.x,a=t.x,s=i.x,o=e.y,c=t.y,l=i.y,u=Math.min(r,a,s),f=Math.min(o,c,l),d=Math.max(r,a,s),h=Math.max(o,c,l),p=i.next;for(;p!==e;){if(p.x>=u&&p.x<=d&&p.y>=f&&p.y<=h&&co(r,o,a,c,s,l,p.x,p.y)&&Gt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Qb(n,e,t,i){let r=n.prev,a=n,s=n.next;if(Gt(r,a,s)>=0)return!1;let o=r.x,c=a.x,l=s.x,u=r.y,f=a.y,d=s.y,h=Math.min(o,c,l),p=Math.min(u,f,d),_=Math.max(o,c,l),g=Math.max(u,f,d),m=mh(h,p,e,t,i),v=mh(_,g,e,t,i),y=n.prevZ,S=n.nextZ;for(;y&&y.z>=m&&S&&S.z<=v;){if(y.x>=h&&y.x<=_&&y.y>=p&&y.y<=g&&y!==r&&y!==s&&co(o,u,c,f,l,d,y.x,y.y)&&Gt(y.prev,y,y.next)>=0||(y=y.prevZ,S.x>=h&&S.x<=_&&S.y>=p&&S.y<=g&&S!==r&&S!==s&&co(o,u,c,f,l,d,S.x,S.y)&&Gt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;y&&y.z>=m;){if(y.x>=h&&y.x<=_&&y.y>=p&&y.y<=g&&y!==r&&y!==s&&co(o,u,c,f,l,d,y.x,y.y)&&Gt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;S&&S.z<=v;){if(S.x>=h&&S.x<=_&&S.y>=p&&S.y<=g&&S!==r&&S!==s&&co(o,u,c,f,l,d,S.x,S.y)&&Gt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function eM(n,e){let t=n;do{let i=t.prev,r=t.next.next;!ss(i,r)&&_v(i,t,t.next,r)&&Do(i,r)&&Do(r,i)&&(e.push(i.i,t.i,r.i),No(t),No(t.next),t=n=r),t=t.next}while(t!==n);return aa(t)}function tM(n,e,t,i,r,a){let s=n;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&uM(s,o)){let c=Sv(s,o);s=aa(s,s.next),c=aa(c,c.next),Lo(s,e,t,i,r,a,0),Lo(c,e,t,i,r,a,0);return}o=o.next}s=s.next}while(s!==n)}function nM(n,e,t,i){let r=[];for(let a=0,s=e.length;a<s;a++){let o=e[a]*i,c=a<s-1?e[a+1]*i:n.length,l=vv(n,o,c,i,!1);l===l.next&&(l.steiner=!0),r.push(cM(l))}r.sort(iM);for(let a=0;a<r.length;a++)t=rM(r[a],t);return t}function iM(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function rM(n,e){let t=aM(n,e);if(!t)return e;let i=Sv(t,n);return aa(i,i.next),aa(t,t.next)}function aM(n,e){let t=e,i=n.x,r=n.y,a=-1/0,s;if(ss(n,t))return t;do{if(ss(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>a&&(a=f,s=t.x<t.next.x?t:t.next,f===i))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,c=s.x,l=s.y,u=1/0;t=s;do{if(i>=t.x&&t.x>=c&&i!==t.x&&yv(r<l?i:a,r,c,l,r<l?a:i,r,t.x,t.y)){let f=Math.abs(r-t.y)/(i-t.x);Do(t,n)&&(f<u||f===u&&(t.x>s.x||t.x===s.x&&sM(s,t)))&&(s=t,u=f)}t=t.next}while(t!==o);return s}function sM(n,e){return Gt(n.prev,n,e.prev)<0&&Gt(e.next,n,n.next)<0}function oM(n,e,t,i){let r=n;do r.z===0&&(r.z=mh(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,lM(r)}function lM(n){let e,t=1;do{let i=n,r;n=null;let a=null;for(e=0;i;){e++;let s=i,o=0;for(let l=0;l<t&&(o++,s=s.nextZ,!!s);l++);let c=t;for(;o>0||c>0&&s;)o!==0&&(c===0||!s||i.z<=s.z)?(r=i,i=i.nextZ,o--):(r=s,s=s.nextZ,c--),a?a.nextZ=r:n=r,r.prevZ=a,a=r;i=s}a.nextZ=null,t*=2}while(e>1);return n}function mh(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function cM(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function yv(n,e,t,i,r,a,s,o){return(r-s)*(e-o)>=(n-s)*(a-o)&&(n-s)*(i-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(i-o)}function co(n,e,t,i,r,a,s,o){return!(n===s&&e===o)&&yv(n,e,t,i,r,a,s,o)}function uM(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!dM(n,e)&&(Do(n,e)&&Do(e,n)&&fM(n,e)&&(Gt(n.prev,n,e.prev)||Gt(n,e.prev,e))||ss(n,e)&&Gt(n.prev,n,n.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ss(n,e){return n.x===e.x&&n.y===e.y}function _v(n,e,t,i){let r=Tc(Gt(n,e,t)),a=Tc(Gt(n,e,i)),s=Tc(Gt(t,i,n)),o=Tc(Gt(t,i,e));return!!(r!==a&&s!==o||r===0&&Ac(n,t,e)||a===0&&Ac(n,i,e)||s===0&&Ac(t,n,i)||o===0&&Ac(t,e,i))}function Ac(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Tc(n){return n>0?1:n<0?-1:0}function dM(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&_v(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Do(n,e){return Gt(n.prev,n,n.next)<0?Gt(n,e,n.next)>=0&&Gt(n,n.prev,e)>=0:Gt(n,e,n.prev)<0||Gt(n,n.next,e)<0}function fM(n,e){let t=n,i=!1,r=(n.x+e.x)/2,a=(n.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&r<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Sv(n,e){let t=gh(n.i,n.x,n.y),i=gh(e.i,e.x,e.y),r=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function Sx(n,e,t,i){let r=gh(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function No(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function gh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hM(n,e,t,i){let r=0;for(let a=e,s=t-i;a<t;a+=i)r+=(n[s]-n[a])*(n[a+1]+n[s+1]),s=a;return r}function bx(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Mx(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}function mM(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let a=n[i];t.shapes.push(a.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function ha(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(wx(r))r.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(wx(r[0])){let a=[];for(let s=0,o=r.length;s<o;s++)a[s]=r[s].clone();e[t][i]=a}else e[t][i]=r.slice();else e[t][i]=r}}return e}function gn(n){let e={};for(let t=0;t<n.length;t++){let i=ha(n[t]);for(let r in i)e[r]=i[r]}return e}function wx(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function gM(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Qh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}function Wa(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ec(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function Mv(n,e,t,i,r){let a=1-n;return a*a*a*e+3*a*a*n*t+3*a*n*n*i+n*n*n*r}function yM(n,e,t,i,r){let a=1-n;return 3*a*a*(t-e)+6*a*n*(i-t)+3*n*n*(r-i)}function _M(n,e,t,i,r){let a=(n-e)/(r-e);for(let s=0;s<8;s++){let o=Mv(a,e,t,i,r)-n;if(Math.abs(o)<1e-10)break;let c=yM(a,e,t,i,r);if(Math.abs(c)<1e-10)break;a=Math.max(0,Math.min(1,a-o/c))}return a}function Ax(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Tx(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}function Ex(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function np(n,e,t,i){let r=RM(i);switch(t){case Gh:return n*e;case Wh:return n*e/r.components*r.byteLength;case wu:return n*e/r.components*r.byteLength;case Pr:return n*e*2/r.components*r.byteLength;case Au:return n*e*2/r.components*r.byteLength;case Hh:return n*e*3/r.components*r.byteLength;case fi:return n*e*4/r.components*r.byteLength;case Tu:return n*e*4/r.components*r.byteLength;case jo:case $o:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ko:case Qo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cu:case Pu:return Math.max(n,16)*Math.max(e,8)/4;case Eu:case Ru:return Math.max(n,8)*Math.max(e,8)/2;case Iu:case Lu:case Nu:case ku:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Du:case el:case Uu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ou:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case zu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Vu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Gu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Hu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Wu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case qu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Xu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Yu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Zu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ju:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ju:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case $u:case Ku:case Qu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ed:case td:return Math.ceil(n/4)*Math.ceil(e/4)*8;case tl:case nd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function RM(n){switch(n){case In:case Fh:return{byteLength:1,components:1};case hs:case Oh:case di:return{byteLength:2,components:1};case bu:case Mu:return{byteLength:2,components:4};case ui:case Su:case Ln:return{byteLength:4,components:1};case zh:case Vh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var Tr,Er,Lx,bh,Dx,oa,Nx,ds,Cr,En,Ii,la,fs,Mh,wh,Ah,kx,ca,Ux,Bx,Fx,Ox,zx,Vx,Gx,Hx,Th,Eh,Wx,qx,Xx,Yx,Zx,Jx,jx,$x,Kx,Nc,kc,Uc,Ja,Bc,Fc,Oc,zc,Ch,Qx,ev,Li,Rh,Ph,Ih,Lh,Dh,Nh,kh,Uh,ar,Rr,Zo,Jo,Vc,Ti,Gc,Ht,_u,Bh,An,tv,ua,In,Fh,Oh,hs,Su,ui,Ln,di,bu,Mu,da,zh,Vh,Gh,Hh,fi,Ci,Di,Wh,wu,Pr,Au,Tu,jo,$o,Ko,Qo,Eu,Cu,Ru,Pu,Iu,Lu,Du,Nu,ku,el,Uu,Bu,Fu,Ou,zu,Vu,Gu,Hu,Wu,qu,Xu,Yu,Zu,Ju,ju,$u,Ku,Qu,ed,td,tl,nd,mo,Hc,Ic,uh,dh,fh,hh,nv,id,iv,sr,wn,go,xo,It,Lc,rv,av,sv,ov,qh,lv,cv,Xh,Yh,uv,Zh,jn,ja,lb,Z0,Ka,pv,ci,dn,J0,uo,Qa,rd,xe,On,V,Ff,j0,rt,Of,$0,K0,xt,Na,Wc,Tb,es,Eb,Vf,pn,Nt,qc,zn,vo,Xc,Ft,ka,ai,Cb,Rb,gr,nc,Un,Q0,ex,tr,yo,Pb,tx,Ua,Ji,ic,ro,Ib,Lb,nx,ix,rx,ax,Db,Ba,Gf,Hf,Wf,Tn,Qr,Nb,ts,xv,si,Zr,ut,fn,_o,ta,oi,ji,Xf,$i,Fa,Oa,sx,Yf,Zf,Jf,jf,$f,Kf,So,_r,Ki,li,rc,za,Va,Ga,xr,vr,Jr,ao,ac,sc,jr,kb,Jt,oc,Ub,$n,ns,is,Et,Bb,so,eh,na,Fb,Jn,th,Ha,Bn,oo,wi,lc,cc,rn,nh,Ob,zb,Fn,Vb,nr,Qi,ih,uc,dc,ia,ir,ox,$r,fc,lx,hc,pc,mc,cx,ux,dx,gc,xc,vc,rh,yc,fx,_c,mn,Yc,Kr,Hb,bc,Sr,hx,Zc,bo,Jc,jc,px,lo,Mc,ah,mx,$c,gx,xx,Kc,Mo,ra,rr,wo,Ao,Ri,To,Qc,Vn,rs,eu,vx,yx,sh,oh,lh,tu,Eo,nu,Co,iu,Ro,ru,Po,ph,au,Io,as,xh,ea,ko,pM,Uo,br,Bo,Fo,bv,xM,vM,Kn,su,Pi,ou,lu,Mr,cu,uu,du,fu,Gn,wr,hu,pu,mu,Oo,Ar,gu,Dc,xu,wv,os,qa,vu,zo,ls,Vo,ch,Cx,Rx,Go,Cc,Rc,Ai,Ho,yr,Px,Ix,hn,vh,Wo,sa,yh,qo,Xa,Ya,cs,yu,ep,SM,tp,bM,MM,wM,AM,TM,EM,CM,Pc,_h,zt,rR,us,Sh,Xo,Yo,ip=me(()=>{Tr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Er={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Lx=0,bh=1,Dx=2,oa=1,Nx=2,ds=3,Cr=0,En=1,Ii=2,la=0,fs=1,Mh=2,wh=3,Ah=4,kx=5,ca=100,Ux=101,Bx=102,Fx=103,Ox=104,zx=200,Vx=201,Gx=202,Hx=203,Th=204,Eh=205,Wx=206,qx=207,Xx=208,Yx=209,Zx=210,Jx=211,jx=212,$x=213,Kx=214,Nc=0,kc=1,Uc=2,Ja=3,Bc=4,Fc=5,Oc=6,zc=7,Ch=0,Qx=1,ev=2,Li=0,Rh=1,Ph=2,Ih=3,Lh=4,Dh=5,Nh=6,kh=7,Uh=300,ar=301,Rr=302,Zo=303,Jo=304,Vc=1e3,Ti=1001,Gc=1002,Ht=1003,_u=1004,Bh=1005,An=1006,tv=1007,ua=1008,In=1009,Fh=1010,Oh=1011,hs=1012,Su=1013,ui=1014,Ln=1015,di=1016,bu=1017,Mu=1018,da=1020,zh=35902,Vh=35899,Gh=1021,Hh=1022,fi=1023,Ci=1026,Di=1027,Wh=1028,wu=1029,Pr=1030,Au=1031,Tu=1033,jo=33776,$o=33777,Ko=33778,Qo=33779,Eu=35840,Cu=35841,Ru=35842,Pu=35843,Iu=36196,Lu=37492,Du=37496,Nu=37488,ku=37489,el=37490,Uu=37491,Bu=37808,Fu=37809,Ou=37810,zu=37811,Vu=37812,Gu=37813,Hu=37814,Wu=37815,qu=37816,Xu=37817,Yu=37818,Zu=37819,Ju=37820,ju=37821,$u=36492,Ku=36494,Qu=36495,ed=36283,td=36284,tl=36285,nd=36286,mo=2300,Hc=2301,Ic=2302,uh=2303,dh=2400,fh=2401,hh=2402,nv=3200,id=0,iv=1,sr="",wn="srgb",go="srgb-linear",xo="linear",It="srgb",Lc=7680,rv=519,av=512,sv=513,ov=514,qh=515,lv=516,cv=517,Xh=518,Yh=519,uv=35044,Zh="300 es",jn=2e3,ja=2001;lb={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(lb.Float16Array=Float16Array);Z0={},Ka=null;pv={[Nc]:Nc,[Uc]:Oc,[Bc]:Bc,[Ja]:Fc,[kc]:kc,[Oc]:Uc,[zc]:zc,[Fc]:Ja},ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],J0=1234567,uo=Math.PI/180,Qa=180/Math.PI;rd={DEG2RAD:uo,RAD2DEG:Qa,generateUUID:fa,clamp:ct,euclideanModulo:jh,mapLinear:ub,inverseLerp:db,lerp:fo,damp:fb,pingpong:hb,smoothstep:pb,smootherstep:mb,randInt:gb,randFloat:xb,randFloatSpread:vb,seededRandom:yb,degToRad:_b,radToDeg:Sb,isPowerOfTwo:bb,ceilPowerOfTwo:Mb,floorPowerOfTwo:nl,setQuaternionFromProperEuler:wb,normalize:gv,denormalize:mv},xe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},On=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let c=i[r+0],l=i[r+1],u=i[r+2],f=i[r+3],d=a[s+0],h=a[s+1],p=a[s+2],_=a[s+3];if(f!==_||c!==d||l!==h||u!==p){let g=c*d+l*h+u*p+f*_;g<0&&(d=-d,h=-h,p=-p,_=-_,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),y=Math.sin(v);m=Math.sin(m*v)/y,o=Math.sin(o*v)/y,c=c*m+d*o,l=l*m+h*o,u=u*m+p*o,f=f*m+_*o}else{c=c*m+d*o,l=l*m+h*o,u=u*m+p*o,f=f*m+_*o;let v=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=v,l*=v,u*=v,f*=v}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],c=i[r+1],l=i[r+2],u=i[r+3],f=a[s],d=a[s+1],h=a[s+2],p=a[s+3];return e[t]=o*p+u*f+c*h-l*d,e[t+1]=c*p+u*d+l*f-o*h,e[t+2]=l*p+u*h+o*d-c*f,e[t+3]=u*p-o*f-c*d-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(r/2),f=o(a/2),d=c(i/2),h=c(r/2),p=c(a/2);switch(s){case"XYZ":this._x=d*u*f+l*h*p,this._y=l*h*f-d*u*p,this._z=l*u*p+d*h*f,this._w=l*u*f-d*h*p;break;case"YXZ":this._x=d*u*f+l*h*p,this._y=l*h*f-d*u*p,this._z=l*u*p-d*h*f,this._w=l*u*f+d*h*p;break;case"ZXY":this._x=d*u*f-l*h*p,this._y=l*h*f+d*u*p,this._z=l*u*p+d*h*f,this._w=l*u*f-d*h*p;break;case"ZYX":this._x=d*u*f-l*h*p,this._y=l*h*f+d*u*p,this._z=l*u*p-d*h*f,this._w=l*u*f+d*h*p;break;case"YZX":this._x=d*u*f+l*h*p,this._y=l*h*f+d*u*p,this._z=l*u*p-d*h*f,this._w=l*u*f-d*h*p;break;case"XZY":this._x=d*u*f-l*h*p,this._y=l*h*f-d*u*p,this._z=l*u*p+d*h*f,this._w=l*u*f+d*h*p;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],c=t[9],l=t[2],u=t[6],f=t[10],d=i+o+f;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-c)*h,this._y=(a-l)*h,this._z=(s-r)*h}else if(i>o&&i>f){let h=2*Math.sqrt(1+i-o-f);this._w=(u-c)/h,this._x=.25*h,this._y=(r+s)/h,this._z=(a+l)/h}else if(o>f){let h=2*Math.sqrt(1+o-i-f);this._w=(a-l)/h,this._x=(r+s)/h,this._y=.25*h,this._z=(c+u)/h}else{let h=2*Math.sqrt(1+f-i-o);this._w=(s-r)/h,this._x=(a+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+s*o+r*l-a*c,this._y=r*u+s*c+a*o-i*l,this._z=a*u+s*l+i*c-r*o,this._w=s*u-i*o-r*c-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,a=-a,s=-s,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+a*t,this._w=this._w*c+s*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+a*t,this._w=this._w*c+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(j0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(j0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,c=e.w,l=2*(s*r-o*i),u=2*(o*t-a*r),f=2*(a*i-s*t);return this.x=t+c*l+s*f-o*u,this.y=i+c*u+o*l-a*f,this.z=r+c*f+a*u-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,c=t.z;return this.x=r*c-a*o,this.y=a*s-i*c,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ff.copy(this).projectOnVector(e),this.sub(Ff)}reflect(e){return this.sub(Ff.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ff=new V,j0=new On,rt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,a,s,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,c,l)}set(e,t,i,r,a,s,o,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=a,u[5]=c,u[6]=i,u[7]=s,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],c=i[6],l=i[1],u=i[4],f=i[7],d=i[2],h=i[5],p=i[8],_=r[0],g=r[3],m=r[6],v=r[1],y=r[4],S=r[7],T=r[2],M=r[5],x=r[8];return a[0]=s*_+o*v+c*T,a[3]=s*g+o*y+c*M,a[6]=s*m+o*S+c*x,a[1]=l*_+u*v+f*T,a[4]=l*g+u*y+f*M,a[7]=l*m+u*S+f*x,a[2]=d*_+h*v+p*T,a[5]=d*g+h*y+p*M,a[8]=d*m+h*S+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*s*u-t*o*l-i*a*u+i*o*c+r*a*l-r*s*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],u=e[8],f=u*s-o*l,d=o*c-u*a,h=l*a-s*c,p=t*f+i*d+r*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=f*_,e[1]=(r*l-u*i)*_,e[2]=(o*i-r*s)*_,e[3]=d*_,e[4]=(u*t-r*c)*_,e[5]=(r*a-o*t)*_,e[6]=h*_,e[7]=(i*c-l*t)*_,e[8]=(s*t-i*a)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let c=Math.cos(a),l=Math.sin(a);return this.set(i*c,i*l,-i*(c*s+l*o)+s+e,-r*l,r*c,-r*(-l*s+c*o)+o+t,0,0,1),this}scale(e,t){return Ei("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Of.makeScale(e,t)),this}rotate(e){return Ei("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Of.makeRotation(-e)),this}translate(e,t){return Ei("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Of.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Of=new rt,$0=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),K0=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);xt=Ab();Wc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Na===void 0&&(Na=$a("canvas")),Na.width=e.width,Na.height=e.height;let r=Na.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Na}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$a("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=er(a[s]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(er(t[i]/255)*255):t[i]=er(t[i]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Tb=0,es=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tb++}),this.uuid=fa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(zf(r[s].image)):a.push(zf(r[s]))}else a=zf(r);i.url=a}return t||(e.images[this.uuid]=i),i}};Eb=0,Vf=new V,pn=class n extends ci{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ti,r=Ti,a=An,s=ua,o=fi,c=In,l=n.DEFAULT_ANISOTROPY,u=sr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Eb++}),this.uuid=fa(),this.name="",this.source=new es(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vf).x}get height(){return this.source.getSize(Vf).y}get depth(){return this.source.getSize(Vf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vc:e.x=e.x-Math.floor(e.x);break;case Ti:e.x=e.x<0?0:1;break;case Gc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vc:e.y=e.y-Math.floor(e.y);break;case Ti:e.y=e.y<0?0:1;break;case Gc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=Uh;pn.DEFAULT_ANISOTROPY=1;Nt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ct(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,c=e.elements,l=c[0],u=c[4],f=c[8],d=c[1],h=c[5],p=c[9],_=c[2],g=c[6],m=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+_)<.1&&Math.abs(p+g)<.1&&Math.abs(l+h+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,S=(h+1)/2,T=(m+1)/2,M=(u+d)/4,x=(f+_)/4,b=(p+g)/4;return y>S&&y>T?y<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(y),r=M/i,a=x/i):S>T?S<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(S),i=M/r,a=b/r):T<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(T),i=x/a,r=b/a),this.set(i,r,a,t),this}let v=Math.sqrt((g-p)*(g-p)+(f-_)*(f-_)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(f-_)/v,this.z=(d-u)/v,this.w=Math.acos((l+h+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qc=class extends ci{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new pn({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,s=this.textures.length;a<s;a++){let o=this.textures[a],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new es(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends qc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},vo=class extends pn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Xc=class extends pn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Ft=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,a,s,o,c,l,u,f,d,h,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,c,l,u,f,d,h,p,_,g)}set(e,t,i,r,a,s,o,c,l,u,f,d,h,p,_,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=r,m[1]=a,m[5]=s,m[9]=o,m[13]=c,m[2]=l,m[6]=u,m[10]=f,m[14]=d,m[3]=h,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/ka.setFromMatrixColumn(e,0).length(),a=1/ka.setFromMatrixColumn(e,1).length(),s=1/ka.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(a),f=Math.sin(a);if(e.order==="XYZ"){let d=s*u,h=s*f,p=o*u,_=o*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=h+p*l,t[5]=d-_*l,t[9]=-o*c,t[2]=_-d*l,t[6]=p+h*l,t[10]=s*c}else if(e.order==="YXZ"){let d=c*u,h=c*f,p=l*u,_=l*f;t[0]=d+_*o,t[4]=p*o-h,t[8]=s*l,t[1]=s*f,t[5]=s*u,t[9]=-o,t[2]=h*o-p,t[6]=_+d*o,t[10]=s*c}else if(e.order==="ZXY"){let d=c*u,h=c*f,p=l*u,_=l*f;t[0]=d-_*o,t[4]=-s*f,t[8]=p+h*o,t[1]=h+p*o,t[5]=s*u,t[9]=_-d*o,t[2]=-s*l,t[6]=o,t[10]=s*c}else if(e.order==="ZYX"){let d=s*u,h=s*f,p=o*u,_=o*f;t[0]=c*u,t[4]=p*l-h,t[8]=d*l+_,t[1]=c*f,t[5]=_*l+d,t[9]=h*l-p,t[2]=-l,t[6]=o*c,t[10]=s*c}else if(e.order==="YZX"){let d=s*c,h=s*l,p=o*c,_=o*l;t[0]=c*u,t[4]=_-d*f,t[8]=p*f+h,t[1]=f,t[5]=s*u,t[9]=-o*u,t[2]=-l*u,t[6]=h*f+p,t[10]=d-_*f}else if(e.order==="XZY"){let d=s*c,h=s*l,p=o*c,_=o*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=d*f+_,t[5]=s*u,t[9]=h*f-p,t[2]=p*f-h,t[6]=o*u,t[10]=_*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cb,e,Rb)}lookAt(e,t,i){let r=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),gr.crossVectors(i,Un),gr.lengthSq()===0&&(Math.abs(i.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),gr.crossVectors(i,Un)),gr.normalize(),nc.crossVectors(Un,gr),r[0]=gr.x,r[4]=nc.x,r[8]=Un.x,r[1]=gr.y,r[5]=nc.y,r[9]=Un.y,r[2]=gr.z,r[6]=nc.z,r[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],c=i[8],l=i[12],u=i[1],f=i[5],d=i[9],h=i[13],p=i[2],_=i[6],g=i[10],m=i[14],v=i[3],y=i[7],S=i[11],T=i[15],M=r[0],x=r[4],b=r[8],N=r[12],R=r[1],k=r[5],W=r[9],E=r[13],P=r[2],A=r[6],B=r[10],U=r[14],O=r[3],F=r[7],H=r[11],ne=r[15];return a[0]=s*M+o*R+c*P+l*O,a[4]=s*x+o*k+c*A+l*F,a[8]=s*b+o*W+c*B+l*H,a[12]=s*N+o*E+c*U+l*ne,a[1]=u*M+f*R+d*P+h*O,a[5]=u*x+f*k+d*A+h*F,a[9]=u*b+f*W+d*B+h*H,a[13]=u*N+f*E+d*U+h*ne,a[2]=p*M+_*R+g*P+m*O,a[6]=p*x+_*k+g*A+m*F,a[10]=p*b+_*W+g*B+m*H,a[14]=p*N+_*E+g*U+m*ne,a[3]=v*M+y*R+S*P+T*O,a[7]=v*x+y*k+S*A+T*F,a[11]=v*b+y*W+S*B+T*H,a[15]=v*N+y*E+S*U+T*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],c=e[9],l=e[13],u=e[2],f=e[6],d=e[10],h=e[14],p=e[3],_=e[7],g=e[11],m=e[15],v=c*h-l*d,y=o*h-l*f,S=o*d-c*f,T=s*h-l*u,M=s*d-c*u,x=s*f-o*u;return t*(_*v-g*y+m*S)-i*(p*v-g*T+m*M)+r*(p*y-_*T+m*x)-a*(p*S-_*M+g*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[1],s=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(s*u-o*l)-i*(a*u-o*c)+r*(a*l-s*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],u=e[8],f=e[9],d=e[10],h=e[11],p=e[12],_=e[13],g=e[14],m=e[15],v=t*o-i*s,y=t*c-r*s,S=t*l-a*s,T=i*c-r*o,M=i*l-a*o,x=r*l-a*c,b=u*_-f*p,N=u*g-d*p,R=u*m-h*p,k=f*g-d*_,W=f*m-h*_,E=d*m-h*g,P=v*E-y*W+S*k+T*R-M*N+x*b;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/P;return e[0]=(o*E-c*W+l*k)*A,e[1]=(r*W-i*E-a*k)*A,e[2]=(_*x-g*M+m*T)*A,e[3]=(d*M-f*x-h*T)*A,e[4]=(c*R-s*E-l*N)*A,e[5]=(t*E-r*R+a*N)*A,e[6]=(g*S-p*x-m*y)*A,e[7]=(u*x-d*S+h*y)*A,e[8]=(s*W-o*R+l*b)*A,e[9]=(i*R-t*W-a*b)*A,e[10]=(p*M-_*S+m*v)*A,e[11]=(f*S-u*M-h*v)*A,e[12]=(o*N-s*k-c*b)*A,e[13]=(t*k-i*N+r*b)*A,e[14]=(_*y-p*T-g*v)*A,e[15]=(u*T-f*y+d*v)*A,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,c=e.z,l=a*s,u=a*o;return this.set(l*s+i,l*o-r*c,l*c+r*o,0,l*o+r*c,u*o+i,u*c-r*s,0,l*c-r*o,u*c+r*s,a*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,o=t._z,c=t._w,l=a+a,u=s+s,f=o+o,d=a*l,h=a*u,p=a*f,_=s*u,g=s*f,m=o*f,v=c*l,y=c*u,S=c*f,T=i.x,M=i.y,x=i.z;return r[0]=(1-(_+m))*T,r[1]=(h+S)*T,r[2]=(p-y)*T,r[3]=0,r[4]=(h-S)*M,r[5]=(1-(d+m))*M,r[6]=(g+v)*M,r[7]=0,r[8]=(p+y)*x,r[9]=(g-v)*x,r[10]=(1-(d+_))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let s=ka.set(r[0],r[1],r[2]).length(),o=ka.set(r[4],r[5],r[6]).length(),c=ka.set(r[8],r[9],r[10]).length();a<0&&(s=-s),ai.copy(this);let l=1/s,u=1/o,f=1/c;return ai.elements[0]*=l,ai.elements[1]*=l,ai.elements[2]*=l,ai.elements[4]*=u,ai.elements[5]*=u,ai.elements[6]*=u,ai.elements[8]*=f,ai.elements[9]*=f,ai.elements[10]*=f,t.setFromRotationMatrix(ai),i.x=s,i.y=o,i.z=c,this}makePerspective(e,t,i,r,a,s,o=jn,c=!1){let l=this.elements,u=2*a/(t-e),f=2*a/(i-r),d=(t+e)/(t-e),h=(i+r)/(i-r),p,_;if(c)p=a/(s-a),_=s*a/(s-a);else if(o===jn)p=-(s+a)/(s-a),_=-2*s*a/(s-a);else if(o===ja)p=-s/(s-a),_=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=jn,c=!1){let l=this.elements,u=2/(t-e),f=2/(i-r),d=-(t+e)/(t-e),h=-(i+r)/(i-r),p,_;if(c)p=1/(s-a),_=s/(s-a);else if(o===jn)p=-2/(s-a),_=-(s+a)/(s-a);else if(o===ja)p=-1/(s-a),_=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ka=new V,ai=new Ft,Cb=new V(0,0,0),Rb=new V(1,1,1),gr=new V,nc=new V,Un=new V,Q0=new Ft,ex=new On,tr=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],c=r[1],l=r[5],u=r[9],f=r[2],d=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-ct(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(ct(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-ct(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,h),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Q0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Q0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ex.setFromEuler(this),this.setFromQuaternion(ex,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};tr.DEFAULT_ORDER="XYZ";yo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Pb=0,tx=new V,Ua=new On,Ji=new Ft,ic=new V,ro=new V,Ib=new V,Lb=new On,nx=new V(1,0,0),ix=new V(0,1,0),rx=new V(0,0,1),ax={type:"added"},Db={type:"removed"},Ba={type:"childadded",child:null},Gf={type:"childremoved",child:null},Hf=!0,Wf=!0,Tn=class n extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pb++}),this.uuid=fa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new tr,i=new On,r=new V(1,1,1);function a(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ft},normalMatrix:{value:new rt}}),this.matrix=new Ft,this.matrixWorld=new Ft,this.matrixAutoUpdate=Hf,this.matrixWorldAutoUpdate=Wf,this.matrixWorldNeedsUpdate=!1,this.layers=new yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ua.setFromAxisAngle(e,t),this.quaternion.multiply(Ua),this}rotateOnWorldAxis(e,t){return Ua.setFromAxisAngle(e,t),this.quaternion.premultiply(Ua),this}rotateX(e){return this.rotateOnAxis(nx,e)}rotateY(e){return this.rotateOnAxis(ix,e)}rotateZ(e){return this.rotateOnAxis(rx,e)}translateOnAxis(e,t){return tx.copy(e).applyQuaternion(this.quaternion),this.position.add(tx.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nx,e)}translateY(e){return this.translateOnAxis(ix,e)}translateZ(e){return this.translateOnAxis(rx,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ic.copy(e):ic.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(ro,ic,this.up):Ji.lookAt(ic,ro,this.up),this.quaternion.setFromRotationMatrix(Ji),r&&(Ji.extractRotation(r.matrixWorld),Ua.setFromRotationMatrix(Ji),this.quaternion.premultiply(Ua.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ax),Ba.child=e,this.dispatchEvent(Ba),Ba.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Db),Gf.child=e,this.dispatchEvent(Gf),Gf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ax),Ba.child=e,this.dispatchEvent(Ba),Ba.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,e,Ib),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,Lb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*r,a[13]+=i-a[1]*t-a[5]*i-a[9]*r,a[14]+=r-a[2]*t-a[6]*i-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];a(e.shapes,f)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(e.materials,this.material[c]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(a(e.animations,c))}}if(t){let o=s(e.geometries),c=s(e.materials),l=s(e.textures),u=s(e.images),f=s(e.shapes),d=s(e.skeletons),h=s(e.animations),p=s(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),p.length>0&&(i.nodes=p)}return i.object=r,i;function s(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hf}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hf=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wf=e}};Tn.DEFAULT_UP=new V(0,1,0);Qr=class extends Tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nb={type:"move"},ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,i),m=this._getHandJoint(l,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,p=.005;l.inputState.pinching&&d>h+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=h-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nb)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Qr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},xv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},Zr={h:0,s:0,l:0};ut=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=xt.workingColorSpace){return this.r=e,this.g=t,this.b=i,xt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=xt.workingColorSpace){if(e=jh(e,1),t=ct(t,0,1),i=ct(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=qf(s,a,e+1/3),this.g=qf(s,a,e),this.b=qf(s,a,e-1/3)}return xt.colorSpaceToWorking(this,r),this}setStyle(e,t=wn){function i(a){a!==void 0&&parseFloat(a)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wn){let i=xv[e.toLowerCase()];return i!==void 0?this.setHex(i,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}copyLinearToSRGB(e){return this.r=Za(e.r),this.g=Za(e.g),this.b=Za(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wn){return xt.workingToColorSpace(fn.copy(this),e),Math.round(ct(fn.r*255,0,255))*65536+Math.round(ct(fn.g*255,0,255))*256+Math.round(ct(fn.b*255,0,255))}getHexString(e=wn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(fn.copy(this),t);let i=fn.r,r=fn.g,a=fn.b,s=Math.max(i,r,a),o=Math.min(i,r,a),c,l,u=(o+s)/2;if(o===s)c=0,l=0;else{let f=s-o;switch(l=u<=.5?f/(s+o):f/(2-s-o),s){case i:c=(r-a)/f+(r<a?6:0);break;case r:c=(a-i)/f+2;break;case a:c=(i-r)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=wn){xt.workingToColorSpace(fn.copy(this),e);let t=fn.r,i=fn.g,r=fn.b;return e!==wn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(si),this.setHSL(si.h+e,si.s+t,si.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(si),e.getHSL(Zr),si.s===0&&(si.h=Zr.h),Zr.s===0&&(Zr.h=si.h);let i=fo(si.h,Zr.h,t),r=fo(si.s,Zr.s,t),a=fo(si.l,Zr.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new ut;ut.NAMES=xv;_o=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ut(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},ta=class extends Tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tr,this.environmentIntensity=1,this.environmentRotation=new tr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},oi=new V,ji=new V,Xf=new V,$i=new V,Fa=new V,Oa=new V,sx=new V,Yf=new V,Zf=new V,Jf=new V,jf=new Nt,$f=new Nt,Kf=new Nt,So=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),oi.subVectors(e,t),r.cross(oi);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){oi.subVectors(r,t),ji.subVectors(i,t),Xf.subVectors(e,t);let s=oi.dot(oi),o=oi.dot(ji),c=oi.dot(Xf),l=ji.dot(ji),u=ji.dot(Xf),f=s*l-o*o;if(f===0)return a.set(0,0,0),null;let d=1/f,h=(l*c-o*u)*d,p=(s*u-o*c)*d;return a.set(1-h-p,p,h)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(e,t,i,r,a,s,o,c){return this.getBarycoord(e,t,i,r,$i)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,$i.x),c.addScaledVector(s,$i.y),c.addScaledVector(o,$i.z),c)}static getInterpolatedAttribute(e,t,i,r,a,s){return jf.setScalar(0),$f.setScalar(0),Kf.setScalar(0),jf.fromBufferAttribute(e,t),$f.fromBufferAttribute(e,i),Kf.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(jf,a.x),s.addScaledVector($f,a.y),s.addScaledVector(Kf,a.z),s}static isFrontFacing(e,t,i,r){return oi.subVectors(i,t),ji.subVectors(e,t),oi.cross(ji).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),oi.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;Fa.subVectors(r,i),Oa.subVectors(a,i),Yf.subVectors(e,i);let c=Fa.dot(Yf),l=Oa.dot(Yf);if(c<=0&&l<=0)return t.copy(i);Zf.subVectors(e,r);let u=Fa.dot(Zf),f=Oa.dot(Zf);if(u>=0&&f<=u)return t.copy(r);let d=c*f-u*l;if(d<=0&&c>=0&&u<=0&&c-u>0)return s=c/(c-u),t.copy(i).addScaledVector(Fa,s);Jf.subVectors(e,a);let h=Fa.dot(Jf),p=Oa.dot(Jf);if(p>=0&&h<=p)return t.copy(a);let _=h*l-c*p;if(_<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(i).addScaledVector(Oa,o);let g=u*p-h*f;if(g<=0&&f-u>=0&&h-p>=0)return sx.subVectors(a,r),o=(f-u)/(f-u+(h-p)),t.copy(r).addScaledVector(sx,o);let m=1/(g+_+d);return s=_*m,o=d*m,t.copy(i).addScaledVector(Fa,s).addScaledVector(Oa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_r=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,li):li.fromBufferAttribute(a,s),li.applyMatrix4(e.matrixWorld),this.expandByPoint(li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),rc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),rc.copy(i.boundingBox)),rc.applyMatrix4(e.matrixWorld),this.union(rc)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,li),li.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ao),ac.subVectors(this.max,ao),za.subVectors(e.a,ao),Va.subVectors(e.b,ao),Ga.subVectors(e.c,ao),!Qf(kb,za,Va,Ga,ac)))return!1;xr.subVectors(Va,za),vr.subVectors(Ga,Va),Jr.subVectors(za,Ga);let t=[0,-xr.z,xr.y,0,-vr.z,vr.y,0,-Jr.z,Jr.y,xr.z,0,-xr.x,vr.z,0,-vr.x,Jr.z,0,-Jr.x,-xr.y,xr.x,0,-vr.y,vr.x,0,-Jr.y,Jr.x,0];return Qf(t,za,Va,Ga,ac)?(sc.crossVectors(xr,vr),t=[sc.x,sc.y,sc.z],Qf(t,za,Va,Ga,ac)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ki=[new V,new V,new V,new V,new V,new V,new V,new V],li=new V,rc=new _r,za=new V,Va=new V,Ga=new V,xr=new V,vr=new V,Jr=new V,ao=new V,ac=new V,sc=new V,jr=new V,kb=[1,0,0,0,1,0,0,0,1];Jt=new V,oc=new xe,Ub=0,$n=class extends ci{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ub++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=uv,this.updateRanges=[],this.gpuType=Ln,this.version=0,this._normalizationScale=e!==void 0?$h(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)oc.fromBufferAttribute(this,t),oc.applyMatrix3(e),this.setXY(t,oc.x,oc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):mv(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):gv(e,this.array)}},ns=class extends $n{constructor(e,t,i){super(new Uint16Array(e),t,i)}},is=class extends $n{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Et=class extends $n{constructor(e,t,i){super(new Float32Array(e),t,i)}},Bb=new _r,so=new V,eh=new V,na=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Bb.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;so.subVectors(e,this.center);let t=so.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(so,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(eh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(so.copy(e.center).add(eh)),this.expandByPoint(so.copy(e.center).sub(eh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Fb=0,Jn=new Ft,th=new Tn,Ha=new V,Bn=new _r,oo=new _r,wi=new V,lc=new V,cc=new V,rn=class n extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fb++}),this.uuid=fa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ob(e)?is:ns)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new rt().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,i){return Jn.makeTranslation(e,t,i),this.applyMatrix4(Jn),this}scale(e,t,i){return Jn.makeScale(e,t,i),this.applyMatrix4(Jn),this}lookAt(e){return th.lookAt(e),th.updateMatrix(),this.applyMatrix4(th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ha).negate(),this.translate(Ha.x,Ha.y,Ha.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Et(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _r);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];Bn.setFromBufferAttribute(a),this.morphTargetsRelative?(lc.addVectors(this.boundingBox.min,Bn.min),cc.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(lc),this.boundingBox.expandByPoint(cc)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new na);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];oo.setFromBufferAttribute(o),this.morphTargetsRelative?(lc.addVectors(Bn.min,oo.min),cc.addVectors(Bn.max,oo.max),Bn.expandByPoint(lc),Bn.expandByPoint(cc)):(Bn.expandByPoint(oo.min),Bn.expandByPoint(oo.max))}Bn.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)wi.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(wi));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)wi.fromBufferAttribute(o,l),c&&(Ha.fromBufferAttribute(e,l),wi.add(Ha)),r=Math.max(r,i.distanceToSquared(wi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,a=t.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==i.count)&&(s=new $n(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));let o=[],c=[],l=new Uint8Array(i.count);for(let N=0;N<i.count;N++)o[N]=new V,c[N]=new V;let u=new V,f=new V,d=new V,h=new xe,p=new xe,_=new xe,g=new V,m=new V;function v(N,R,k){l[N]=l[R]=l[k]=1,u.fromBufferAttribute(i,N),f.fromBufferAttribute(i,R),d.fromBufferAttribute(i,k),h.fromBufferAttribute(a,N),p.fromBufferAttribute(a,R),_.fromBufferAttribute(a,k),f.sub(u),d.sub(u),p.sub(h),_.sub(h);let W=1/(p.x*_.y-_.x*p.y);isFinite(W)&&(g.copy(f).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(W),m.copy(d).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(W),o[N].add(g),o[R].add(g),o[k].add(g),c[N].add(m),c[R].add(m),c[k].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let N=0,R=y.length;N<R;++N){let k=y[N],W=k.start,E=k.count;for(let P=W,A=Math.min(e.count,W+E);P<A;P+=3)v(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let S=new V,T=new V,M=new V,x=new V;function b(N){M.fromBufferAttribute(r,N),x.copy(M);let R=o[N];S.copy(R),S.sub(M.multiplyScalar(M.dot(R))).normalize(),S.lengthSq()===0&&(Math.abs(x.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(x,S).normalize()),T.crossVectors(x,R);let W=T.dot(c[N])<0?-1:1;s.setXYZW(N,S.x,S.y,S.z,W)}for(let N=0,R=i.count;N<R;++N)l[N]&&b(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new $n(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);let r=new V,a=new V,s=new V,o=new V,c=new V,l=new V,u=new V,f=new V;if(e)for(let d=0,h=e.count;d<h;d+=3){let p=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(t,p),a.fromBufferAttribute(t,_),s.fromBufferAttribute(t,g),u.subVectors(s,a),f.subVectors(r,a),u.cross(f),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),o.add(u),c.add(u),l.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,h=t.count;d<h;d+=3)r.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),u.subVectors(s,a),f.subVectors(r,a),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)wi.fromBufferAttribute(e,t),wi.normalize(),e.setXYZ(t,wi.x,wi.y,wi.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,f=o.normalized,d=new l.constructor(c.length*u),h=0,p=0;for(let _=0,g=c.length;_<g;_++){o.isInterleavedBufferAttribute?h=c[_]*o.data.stride+o.offset:h=c[_]*u;for(let m=0;m<u;m++)d[p++]=l[h++]}return new $n(d,u,f)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let c=r[o],l=e(c,i);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let c=[],l=a[o];for(let u=0,f=l.length;u<f;u++){let d=l[u],h=e(d,i);c.push(h)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,c=s.length;o<c;o++){let l=s[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},a=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,d=l.length;f<d;f++){let h=l[f];u.push(h.toJSON(e.data))}u.length>0&&(r[c]=u,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let a=e.morphAttributes;for(let l in a){let u=[],f=a[l];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let l=0,u=s.length;l<u;l++){let f=s[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},nh=new V,Ob=new V,zb=new rt,Fn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=nh.subVectors(i,t).cross(Ob.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(nh),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||zb.getNormalMatrix(e),r=this.coplanarPoint(nh).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Vb=0,nr=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vb++}),this.uuid=fa(),this.name="",this.type="Material",this.blending=fs,this.side=Cr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Th,this.blendDst=Eh,this.blendEquation=ca,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=Ja,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lc,this.stencilZFail=Lc,this.stencilZPass=Lc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let s=[];for(let o in a){let c=a[o];delete c.metadata,s.push(c)}return s}if(t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ut().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Fn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new xe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Qi=new V,ih=new V,uc=new V,dc=new V,ia=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qi.copy(this.origin).addScaledVector(this.direction,t),Qi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){ih.copy(e).add(t).multiplyScalar(.5),uc.copy(t).sub(e).normalize(),dc.copy(this.origin).sub(ih);let a=e.distanceTo(t)*.5,s=-this.direction.dot(uc),o=dc.dot(this.direction),c=-dc.dot(uc),l=dc.lengthSq(),u=Math.abs(1-s*s),f,d,h,p;if(u>0)if(f=s*c-o,d=s*o-c,p=a*u,f>=0)if(d>=-p)if(d<=p){let _=1/u;f*=_,d*=_,h=f*(f+s*d+2*o)+d*(s*f+d+2*c)+l}else d=a,f=Math.max(0,-(s*d+o)),h=-f*f+d*(d+2*c)+l;else d=-a,f=Math.max(0,-(s*d+o)),h=-f*f+d*(d+2*c)+l;else d<=-p?(f=Math.max(0,-(-s*a+o)),d=f>0?-a:Math.min(Math.max(-a,-c),a),h=-f*f+d*(d+2*c)+l):d<=p?(f=0,d=Math.min(Math.max(-a,-c),a),h=d*(d+2*c)+l):(f=Math.max(0,-(s*a+o)),d=f>0?a:Math.min(Math.max(-a,-c),a),h=-f*f+d*(d+2*c)+l);else d=s>0?-a:a,f=Math.max(0,-(s*d+o)),h=-f*f+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(ih).addScaledVector(uc,d),h}intersectSphere(e,t){if(e.radius<0)return null;Qi.subVectors(e.center,this.origin);let i=Qi.dot(this.direction),r=Qi.dot(Qi)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,c=i+s;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),u>=0?(a=(e.min.y-d.y)*u,s=(e.max.y-d.y)*u):(a=(e.max.y-d.y)*u,s=(e.min.y-d.y)*u),i>s||a>r||((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),f>=0?(o=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Qi)!==null}intersectTriangle(e,t,i,r,a){let s=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,f=e.x-s.x,d=e.y-s.y,h=e.z-s.z,p=t.x-s.x,_=t.y-s.y,g=t.z-s.z,m=i.x-s.x,v=i.y-s.y,y=i.z-s.z,S=Math.abs(c),T=Math.abs(l),M=Math.abs(u),x,b,N,R,k,W,E,P,A,B,U,O;if(S>=T&&S>=M?(N=c,W=f,A=p,O=m,c>=0?(x=l,b=u,R=d,k=h,E=_,P=g,B=v,U=y):(x=u,b=l,R=h,k=d,E=g,P=_,B=y,U=v)):T>=M?(N=l,W=d,A=_,O=v,l>=0?(x=u,b=c,R=h,k=f,E=g,P=p,B=y,U=m):(x=c,b=u,R=f,k=h,E=p,P=g,B=m,U=y)):(N=u,W=h,A=g,O=y,u>=0?(x=c,b=l,R=f,k=d,E=p,P=_,B=m,U=v):(x=l,b=c,R=d,k=f,E=_,P=p,B=v,U=m)),N===0)return null;let F=x/N,H=b/N,ne=1/N,ye=R-F*W,pe=k-H*W,Z=E-F*A,le=P-H*A,be=B-F*O,Oe=U-H*O,Ae=be*le-Oe*Z,Ve=ye*Oe-pe*be,st=Z*pe-le*ye;if(r){if(Ae<0||Ve<0||st<0)return null}else if((Ae<0||Ve<0||st<0)&&(Ae>0||Ve>0||st>0))return null;let Xe=Ae+Ve+st;if(Xe===0)return null;let $e=ne*(Ae*W+Ve*A+st*O);return(Xe>0?$e<0:$e>0)?null:this.at($e/Xe,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ir=class extends nr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tr,this.combine=Ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ox=new Ft,$r=new ia,fc=new na,lx=new V,hc=new V,pc=new V,mc=new V,cx=new V,ux=new V,dx=new V,gc=new xe,xc=new xe,vc=new xe,rh=new Nt,yc=new Nt,fx=new V,_c=new V,mn=class extends Tn{constructor(e=new rn,t=new ir){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){let o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,a=r.attributes[e],s=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(a,t);let c=this.morphTargetInfluences;if(s&&c){yc.setScalar(0);for(let l=0,u=s.length;l<u;l++){let f=c[l];f!==0&&(rh.fromBufferAttribute(s[l],t),o?yc.addScaledVector(rh,f):yc.addScaledVector(rh.sub(i),f))}i.add(yc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fc.copy(i.boundingSphere),fc.applyMatrix4(a),$r.copy(e.ray).recast(e.near),!(fc.containsPoint($r.origin)===!1&&($r.intersectSphere(fc,lx)===null||$r.origin.distanceToSquared(lx)>(e.far-e.near)**2))&&(ox.copy(a).invert(),$r.copy(e.ray).applyMatrix4(ox),!(i.boundingBox!==null&&$r.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,$r)))}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,u=a.attributes.uv1,f=a.attributes.normal,d=a.groups,h=a.drawRange;if(o!==null)if(Array.isArray(s))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=s[g.materialIndex],v=Math.max(g.start,h.start),y=Math.min(o.count,Math.min(g.start+g.count,h.start+h.count));for(let S=v,T=y;S<T;S+=3){let M=o.getX(S),x=o.getX(S+1),b=o.getX(S+2);r=Sc(this,m,e,i,l,u,f,M,x,b),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,h.start),_=Math.min(o.count,h.start+h.count);for(let g=p,m=_;g<m;g+=3){let v=o.getX(g),y=o.getX(g+1),S=o.getX(g+2);r=Sc(this,s,e,i,l,u,f,v,y,S),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(s))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=s[g.materialIndex],v=Math.max(g.start,h.start),y=Math.min(c.count,Math.min(g.start+g.count,h.start+h.count));for(let S=v,T=y;S<T;S+=3){let M=S,x=S+1,b=S+2;r=Sc(this,m,e,i,l,u,f,M,x,b),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,h.start),_=Math.min(c.count,h.start+h.count);for(let g=p,m=_;g<m;g+=3){let v=g,y=g+1,S=g+2;r=Sc(this,s,e,i,l,u,f,v,y,S),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};Yc=class extends pn{constructor(e=null,t=1,i=1,r,a,s,o,c,l=Ht,u=Ht,f,d){super(null,s,o,c,l,u,r,a,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Kr=new na,Hb=new xe(.5,.5),bc=new V,Sr=class{constructor(e=new Fn,t=new Fn,i=new Fn,r=new Fn,a=new Fn,s=new Fn){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=jn,i=!1){let r=this.planes,a=e.elements,s=a[0],o=a[1],c=a[2],l=a[3],u=a[4],f=a[5],d=a[6],h=a[7],p=a[8],_=a[9],g=a[10],m=a[11],v=a[12],y=a[13],S=a[14],T=a[15];if(r[0].setComponents(l-s,h-u,m-p,T-v).normalize(),r[1].setComponents(l+s,h+u,m+p,T+v).normalize(),r[2].setComponents(l+o,h+f,m+_,T+y).normalize(),r[3].setComponents(l-o,h-f,m-_,T-y).normalize(),i)r[4].setComponents(c,d,g,S).normalize(),r[5].setComponents(l-c,h-d,m-g,T-S).normalize();else if(r[4].setComponents(l-c,h-d,m-g,T-S).normalize(),t===jn)r[5].setComponents(l+c,h+d,m+g,T+S).normalize();else if(t===ja)r[5].setComponents(c,d,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Kr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Kr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Kr)}intersectsSprite(e){Kr.center.set(0,0,0);let t=Hb.distanceTo(e.center);return Kr.radius=.7071067811865476+t,Kr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Kr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(bc.x=r.normal.x>0?e.max.x:e.min.x,bc.y=r.normal.y>0?e.max.y:e.min.y,bc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(bc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hx=new Ft,Zc=class n{constructor(){this.coordinateSystem=jn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let a=t[r];hx.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[r]===void 0&&(i[r]=new Sr),i[r].setFromProjectionMatrix(hx,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Sr),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}},bo=class extends nr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Jc=new V,jc=new V,px=new Ft,lo=new ia,Mc=new na,ah=new V,mx=new V,$c=class extends Tn{constructor(e=new rn,t=new bo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)Jc.fromBufferAttribute(t,r-1),jc.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Jc.distanceTo(jc);e.setAttribute("lineDistance",new Et(i,1))}else je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Mc.copy(i.boundingSphere),Mc.applyMatrix4(r),Mc.radius+=a,e.ray.intersectsSphere(Mc)===!1)return;px.copy(r).invert(),lo.copy(e.ray).applyMatrix4(px);let o=a/r.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let h=Math.max(0,s.start),p=Math.min(u.count,s.start+s.count);for(let _=h,g=p-1;_<g;_+=l){let m=u.getX(_),v=u.getX(_+1),y=wc(this,e,lo,c,m,v,_);y&&t.push(y)}if(this.isLineLoop){let _=u.getX(p-1),g=u.getX(h),m=wc(this,e,lo,c,_,g,p-1);m&&t.push(m)}}else{let h=Math.max(0,s.start),p=Math.min(d.count,s.start+s.count);for(let _=h,g=p-1;_<g;_+=l){let m=wc(this,e,lo,c,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){let _=wc(this,e,lo,c,p-1,h,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){let o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};gx=new V,xx=new V,Kc=class extends $c{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,a=t.count;r<a;r+=2)gx.fromBufferAttribute(t,r),xx.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+gx.distanceTo(xx);e.setAttribute("lineDistance",new Et(i,1))}else je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Mo=class extends pn{constructor(e=[],t=ar,i,r,a,s,o,c,l,u){super(e,t,i,r,a,s,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ra=class extends pn{constructor(e,t,i,r,a,s,o,c,l){super(e,t,i,r,a,s,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},rr=class extends pn{constructor(e,t,i=ui,r,a,s,o=Ht,c=Ht,l,u=Ci,f=1){if(u!==Ci&&u!==Di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,r,a,s,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new es(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},wo=class extends rr{constructor(e,t=ui,i=ar,r,a,s=Ht,o=Ht,c,l=Ci){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,i,r,a,s,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ao=class extends pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ri=class n extends rn{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let c=[],l=[],u=[],f=[],d=0,h=0;p("z","y","x",-1,-1,i,t,e,s,a,0),p("z","y","x",1,-1,i,t,-e,s,a,1),p("x","z","y",1,1,e,i,t,r,s,2),p("x","z","y",1,-1,e,i,-t,r,s,3),p("x","y","z",1,-1,e,t,i,r,a,4),p("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(c),this.setAttribute("position",new Et(l,3)),this.setAttribute("normal",new Et(u,3)),this.setAttribute("uv",new Et(f,2));function p(_,g,m,v,y,S,T,M,x,b,N){let R=S/x,k=T/b,W=S/2,E=T/2,P=M/2,A=x+1,B=b+1,U=0,O=0,F=new V;for(let H=0;H<B;H++){let ne=H*k-E;for(let ye=0;ye<A;ye++){let pe=ye*R-W;F[_]=pe*v,F[g]=ne*y,F[m]=P,l.push(F.x,F.y,F.z),F[_]=0,F[g]=0,F[m]=M>0?1:-1,u.push(F.x,F.y,F.z),f.push(ye/x),f.push(1-H/b),U+=1}}for(let H=0;H<b;H++)for(let ne=0;ne<x;ne++){let ye=d+ne+A*H,pe=d+ne+A*(H+1),Z=d+(ne+1)+A*(H+1),le=d+(ne+1)+A*H;c.push(ye,pe,le),c.push(pe,Z,le),O+=6}o.addGroup(h,O,N),h+=O,d+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},To=class n extends rn{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),a=Math.floor(a);let u=[],f=[],d=[],h=[],p=0,_=[],g=i/2,m=0;v(),s===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Et(f,3)),this.setAttribute("normal",new Et(d,3)),this.setAttribute("uv",new Et(h,2));function v(){let S=new V,T=new V,M=0,x=(t-e)/i;for(let b=0;b<=a;b++){let N=[],R=b/a,k=R*(t-e)+e;for(let W=0;W<=r;W++){let E=W/r,P=E*c+o,A=Math.sin(P),B=Math.cos(P);T.x=k*A,T.y=-R*i+g,T.z=k*B,f.push(T.x,T.y,T.z),S.set(A,x,B).normalize(),d.push(S.x,S.y,S.z),h.push(E,1-R),N.push(p++)}_.push(N)}for(let b=0;b<r;b++)for(let N=0;N<a;N++){let R=_[N][b],k=_[N+1][b],W=_[N+1][b+1],E=_[N][b+1];(e>0||N!==0)&&(u.push(R,k,E),M+=3),(t>0||N!==a-1)&&(u.push(k,W,E),M+=3)}l.addGroup(m,M,0),m+=M}function y(S){let T=p,M=new xe,x=new V,b=0,N=S===!0?e:t,R=S===!0?1:-1;for(let W=1;W<=r;W++)f.push(0,g*R,0),d.push(0,R,0),h.push(.5,.5),p++;let k=p;for(let W=0;W<=r;W++){let P=W/r*c+o,A=Math.cos(P),B=Math.sin(P);x.x=N*B,x.y=g*R,x.z=N*A,f.push(x.x,x.y,x.z),d.push(0,R,0),M.x=A*.5+.5,M.y=B*.5*R+.5,h.push(M.x,M.y),p++}for(let W=0;W<r;W++){let E=T+W,P=k+W;S===!0?u.push(P,P+1,E):u.push(P+1,P,E),b+=3}l.addGroup(m,b,S===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qc=class n extends rn{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];o(r),l(i),u(),this.setAttribute("position",new Et(a,3)),this.setAttribute("normal",new Et(a.slice(),3)),this.setAttribute("uv",new Et(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new V,S=new V,T=new V;for(let M=0;M<t.length;M+=3)h(t[M+0],y),h(t[M+1],S),h(t[M+2],T),c(y,S,T,v)}function c(v,y,S,T){let M=T+1,x=[];for(let b=0;b<=M;b++){x[b]=[];let N=v.clone().lerp(S,b/M),R=y.clone().lerp(S,b/M),k=M-b;for(let W=0;W<=k;W++)W===0&&b===M?x[b][W]=N:x[b][W]=N.clone().lerp(R,W/k)}for(let b=0;b<M;b++)for(let N=0;N<2*(M-b)-1;N++){let R=Math.floor(N/2);N%2===0?(d(x[b][R+1]),d(x[b+1][R]),d(x[b][R])):(d(x[b][R+1]),d(x[b+1][R+1]),d(x[b+1][R]))}}function l(v){let y=new V;for(let S=0;S<a.length;S+=3)y.x=a[S+0],y.y=a[S+1],y.z=a[S+2],y.normalize().multiplyScalar(v),a[S+0]=y.x,a[S+1]=y.y,a[S+2]=y.z}function u(){let v=new V;for(let y=0;y<a.length;y+=3){v.x=a[y+0],v.y=a[y+1],v.z=a[y+2];let S=g(v)/2/Math.PI+.5,T=m(v)/Math.PI+.5;s.push(S,1-T)}p(),f()}function f(){for(let v=0;v<s.length;v+=6){let y=s[v+0],S=s[v+2],T=s[v+4],M=Math.max(y,S,T),x=Math.min(y,S,T);M>.9&&x<.1&&(y<.2&&(s[v+0]+=1),S<.2&&(s[v+2]+=1),T<.2&&(s[v+4]+=1))}}function d(v){a.push(v.x,v.y,v.z)}function h(v,y){let S=v*3;y.x=e[S+0],y.y=e[S+1],y.z=e[S+2]}function p(){let v=new V,y=new V,S=new V,T=new V,M=new xe,x=new xe,b=new xe;for(let N=0,R=0;N<a.length;N+=9,R+=6){v.set(a[N+0],a[N+1],a[N+2]),y.set(a[N+3],a[N+4],a[N+5]),S.set(a[N+6],a[N+7],a[N+8]),M.set(s[R+0],s[R+1]),x.set(s[R+2],s[R+3]),b.set(s[R+4],s[R+5]),T.copy(v).add(y).add(S).divideScalar(3);let k=g(T);_(M,R+0,v,k),_(x,R+2,y,k),_(b,R+4,S,k)}}function _(v,y,S,T){T<0&&v.x===1&&(s[y]=v.x-1),S.x===0&&S.z===0&&(s[y]=T/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,a=i.length,s;t?s=t:s=e*i[a-1];let o=0,c=a-1,l;for(;o<=c;)if(r=Math.floor(o+(c-o)/2),l=i[r]-s,l<0)o=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===s)return r/(a-1);let u=i[r],d=i[r+1]-u,h=(s-u)/d;return(r+h)/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),c=t||(s.isVector2?new xe:new V);return c.copy(o).sub(s).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new V,r=[],a=[],s=[],o=new V,c=new Ft;for(let h=0;h<=e;h++){let p=h/e;r[h]=this.getTangentAt(p,new V)}a[0]=new V,s[0]=new V;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=l&&(l=u,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let h=1;h<=e;h++){if(a[h]=a[h-1].clone(),s[h]=s[h-1].clone(),o.crossVectors(r[h-1],r[h]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ct(r[h-1].dot(r[h]),-1,1));a[h].applyMatrix4(c.makeRotationAxis(o,p))}s[h].crossVectors(r[h],a[h])}if(t===!0){let h=Math.acos(ct(a[0].dot(a[e]),-1,1));h/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(h=-h);for(let p=1;p<=e;p++)a[p].applyMatrix4(c.makeRotationAxis(r[p],h*p)),s[p].crossVectors(r[p],a[p])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},rs=class extends Vn{constructor(e=0,t=0,i=1,r=1,a=0,s=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new xe){let i=t,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(s?a=0:a=r),this.aClockwise===!0&&!s&&(a===r?a=-r:a=a-r);let o=this.aStartAngle+e*a,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,h=l-this.aY;c=d*u-h*f+this.aX,l=d*f+h*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},eu=class extends rs{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};vx=new V,yx=new V,sh=new Kh,oh=new Kh,lh=new Kh,tu=class extends Vn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new V){let i=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o=Math.floor(s),c=s-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:c===0&&o===a-1&&(o=a-2,c=1);let l,u;this.closed||o>0?l=r[(o-1)%a]:(yx.subVectors(r[0],r[1]).add(r[0]),l=yx);let f=r[o%a],d=r[(o+1)%a];if(this.closed||o+2<a?u=r[(o+2)%a]:(vx.subVectors(r[a-1],r[a-2]).add(r[a-1]),u=vx),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(f),h),_=Math.pow(f.distanceToSquared(d),h),g=Math.pow(d.distanceToSquared(u),h);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),sh.initNonuniformCatmullRom(l.x,f.x,d.x,u.x,p,_,g),oh.initNonuniformCatmullRom(l.y,f.y,d.y,u.y,p,_,g),lh.initNonuniformCatmullRom(l.z,f.z,d.z,u.z,p,_,g)}else this.curveType==="catmullrom"&&(sh.initCatmullRom(l.x,f.x,d.x,u.x,this.tension),oh.initCatmullRom(l.y,f.y,d.y,u.y,this.tension),lh.initCatmullRom(l.z,f.z,d.z,u.z,this.tension));return i.set(sh.calc(c),oh.calc(c),lh.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new V().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Eo=class extends Vn{constructor(e=new xe,t=new xe,i=new xe,r=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new xe){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(po(e,r.x,a.x,s.x,o.x),po(e,r.y,a.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nu=class extends Vn{constructor(e=new V,t=new V,i=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new V){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(po(e,r.x,a.x,s.x,o.x),po(e,r.y,a.y,s.y,o.y),po(e,r.z,a.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Co=class extends Vn{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},iu=class extends Vn{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ro=class extends Vn{constructor(e=new xe,t=new xe,i=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new xe){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(ho(e,r.x,a.x,s.x),ho(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ru=class extends Vn{constructor(e=new V,t=new V,i=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new V){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(ho(e,r.x,a.x,s.x),ho(e,r.y,a.y,s.y),ho(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Po=class extends Vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,c=r[s===0?s:s-1],l=r[s],u=r[s>r.length-2?r.length-1:s+1],f=r[s>r.length-3?r.length-1:s+2];return i.set(_x(o,c.x,l.x,u.x,f.x),_x(o,c.y,l.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new xe().fromArray(r))}return this}},ph=Object.freeze({__proto__:null,ArcCurve:eu,CatmullRomCurve3:tu,CubicBezierCurve:Eo,CubicBezierCurve3:nu,EllipseCurve:rs,LineCurve:Co,LineCurve3:iu,QuadraticBezierCurve:Ro,QuadraticBezierCurve3:ru,SplineCurve:Po}),au=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ph[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,o=this.curves[a],c=o.getLength(),l=c===0?0:1-s/c;return o.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,c=s.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new ph[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Io=class extends au{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Co(this.currentPoint.clone(),new xe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new Ro(this.currentPoint.clone(),new xe(e,t),new xe(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let o=new Eo(this.currentPoint.clone(),new xe(e,t),new xe(i,r),new xe(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Po(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,r,a,s,o,c),this}absellipse(e,t,i,r,a,s,o,c){let l=new rs(e,t,i,r,a,s,o,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},as=class extends Io{constructor(e){super(e),this.uuid=fa(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Io().fromJSON(r))}return this}};xh=class{static triangulate(e,t,i=2){return $b(e,t,i)}},ea=class n{static area(e){let t=e.length,i=0;for(let r=t-1,a=0;a<t;r=a++)i+=e[r].x*e[a].y-e[a].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],a=[];bx(e),Mx(i,e);let s=e.length;t.forEach(bx);for(let c=0;c<t.length;c++)r.push(s),s+=t[c].length,Mx(i,t[c]);let o=xh.triangulate(i,r);for(let c=0;c<o.length;c+=3)a.push(o.slice(c,c+3));return a}};ko=class n extends rn{constructor(e=new as([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];s(l)}this.setAttribute("position",new Et(r,3)),this.setAttribute("uv",new Et(a,2)),this.computeVertexNormals();function s(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:h-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:pM,y,S=!1,T,M,x,b;if(m){y=m.getSpacedPoints(u),S=!0,d=!1;let Q=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(u,Q),M=new V,x=new V,b=new V}d||(g=0,h=0,p=0,_=0);let N=o.extractPoints(l),R=N.shape,k=N.holes;!ea.isClockWise(R)&&(R=R.reverse());for(let Q=0,Me=k.length;Q<Me;Q++){let fe=k[Q];ea.isClockWise(fe)&&(k[Q]=fe.reverse())}function E(Q){let fe=10000000000000001e-36,Le=Q[0];for(let Ee=1;Ee<=Q.length;Ee++){let Ze=Ee%Q.length,ze=Q[Ze],et=ze.x-Le.x,dt=ze.y-Le.y,q=et*et+dt*dt,L=Math.max(Math.abs(ze.x),Math.abs(ze.y),Math.abs(Le.x),Math.abs(Le.y)),oe=fe*L*L;if(q<=oe){Q.splice(Ze,1),Ee--;continue}Le=ze}}E(R),k.forEach(E);let P=k.length,A=R;for(let Q=0;Q<P;Q++){let Me=k[Q];R=R.concat(Me)}function B(Q,Me,fe){return Me||Qe("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(Me,fe)}let U=R.length;function O(Q,Me,fe){let Le,Ee,Ze,ze=Q.x-Me.x,et=Q.y-Me.y,dt=fe.x-Q.x,q=fe.y-Q.y,L=ze*ze+et*et,oe=ze*q-et*dt;if(Math.abs(oe)>Number.EPSILON){let te=Math.sqrt(L),Ie=Math.sqrt(dt*dt+q*q),ie=Me.x-et/te,Re=Me.y+ze/te,Te=fe.x-q/Ie,ve=fe.y+dt/Ie,I=((Te-ie)*q-(ve-Re)*dt)/(ze*q-et*dt);Le=ie+ze*I-Q.x,Ee=Re+et*I-Q.y;let w=Le*Le+Ee*Ee;if(w<=2)return new xe(Le,Ee);Ze=Math.sqrt(w/2)}else{let te=!1;ze>Number.EPSILON?dt>Number.EPSILON&&(te=!0):ze<-Number.EPSILON?dt<-Number.EPSILON&&(te=!0):Math.sign(et)===Math.sign(q)&&(te=!0),te?(Le=-et,Ee=ze,Ze=Math.sqrt(L)):(Le=ze,Ee=et,Ze=Math.sqrt(L/2))}return new xe(Le/Ze,Ee/Ze)}let F=[];for(let Q=0,Me=A.length,fe=Me-1,Le=Q+1;Q<Me;Q++,fe++,Le++)fe===Me&&(fe=0),Le===Me&&(Le=0),F[Q]=O(A[Q],A[fe],A[Le]);let H=[],ne,ye=F.concat();for(let Q=0,Me=P;Q<Me;Q++){let fe=k[Q];ne=[];for(let Le=0,Ee=fe.length,Ze=Ee-1,ze=Le+1;Le<Ee;Le++,Ze++,ze++)Ze===Ee&&(Ze=0),ze===Ee&&(ze=0),ne[Le]=O(fe[Le],fe[Ze],fe[ze]);H.push(ne),ye=ye.concat(ne)}let pe;if(g===0)pe=ea.triangulateShape(A,k);else{let Q=[],Me=[];for(let fe=0;fe<g;fe++){let Le=fe/g,Ee=h*Math.cos(Le*Math.PI/2),Ze=p*Math.sin(Le*Math.PI/2)+_;for(let ze=0,et=A.length;ze<et;ze++){let dt=B(A[ze],F[ze],Ze);Ve(dt.x,dt.y,-Ee),Le===0&&Q.push(dt)}for(let ze=0,et=P;ze<et;ze++){let dt=k[ze];ne=H[ze];let q=[];for(let L=0,oe=dt.length;L<oe;L++){let te=B(dt[L],ne[L],Ze);Ve(te.x,te.y,-Ee),Le===0&&q.push(te)}Le===0&&Me.push(q)}}pe=ea.triangulateShape(Q,Me)}let Z=pe.length,le=p+_;for(let Q=0;Q<U;Q++){let Me=d?B(R[Q],ye[Q],le):R[Q];S?(x.copy(T.normals[0]).multiplyScalar(Me.x),M.copy(T.binormals[0]).multiplyScalar(Me.y),b.copy(y[0]).add(x).add(M),Ve(b.x,b.y,b.z)):Ve(Me.x,Me.y,0)}for(let Q=1;Q<=u;Q++)for(let Me=0;Me<U;Me++){let fe=d?B(R[Me],ye[Me],le):R[Me];S?(x.copy(T.normals[Q]).multiplyScalar(fe.x),M.copy(T.binormals[Q]).multiplyScalar(fe.y),b.copy(y[Q]).add(x).add(M),Ve(b.x,b.y,b.z)):Ve(fe.x,fe.y,f/u*Q)}for(let Q=g-1;Q>=0;Q--){let Me=Q/g,fe=h*Math.cos(Me*Math.PI/2),Le=p*Math.sin(Me*Math.PI/2)+_;for(let Ee=0,Ze=A.length;Ee<Ze;Ee++){let ze=B(A[Ee],F[Ee],Le);Ve(ze.x,ze.y,f+fe)}for(let Ee=0,Ze=k.length;Ee<Ze;Ee++){let ze=k[Ee];ne=H[Ee];for(let et=0,dt=ze.length;et<dt;et++){let q=B(ze[et],ne[et],Le);S?Ve(q.x,q.y+y[u-1].y,y[u-1].x+fe):Ve(q.x,q.y,f+fe)}}}be(),Oe();function be(){let Q=r.length/3;if(d){let Me=0,fe=U*Me;for(let Le=0;Le<Z;Le++){let Ee=pe[Le];st(Ee[2]+fe,Ee[1]+fe,Ee[0]+fe)}Me=u+g*2,fe=U*Me;for(let Le=0;Le<Z;Le++){let Ee=pe[Le];st(Ee[0]+fe,Ee[1]+fe,Ee[2]+fe)}}else{for(let Me=0;Me<Z;Me++){let fe=pe[Me];st(fe[2],fe[1],fe[0])}for(let Me=0;Me<Z;Me++){let fe=pe[Me];st(fe[0]+U*u,fe[1]+U*u,fe[2]+U*u)}}i.addGroup(Q,r.length/3-Q,0)}function Oe(){let Q=r.length/3,Me=0;Ae(A,Me),Me+=A.length;for(let fe=0,Le=k.length;fe<Le;fe++){let Ee=k[fe];Ae(Ee,Me),Me+=Ee.length}i.addGroup(Q,r.length/3-Q,1)}function Ae(Q,Me){let fe=Q.length;for(;--fe>=0;){let Le=fe,Ee=fe-1;Ee<0&&(Ee=Q.length-1);for(let Ze=0,ze=u+g*2;Ze<ze;Ze++){let et=U*Ze,dt=U*(Ze+1),q=Me+Le+et,L=Me+Ee+et,oe=Me+Ee+dt,te=Me+Le+dt;Xe(q,L,oe,te)}}}function Ve(Q,Me,fe){c.push(Q),c.push(Me),c.push(fe)}function st(Q,Me,fe){$e(Q),$e(Me),$e(fe);let Le=r.length/3,Ee=v.generateTopUV(i,r,Le-3,Le-2,Le-1);lt(Ee[0]),lt(Ee[1]),lt(Ee[2])}function Xe(Q,Me,fe,Le){$e(Q),$e(Me),$e(Le),$e(Me),$e(fe),$e(Le);let Ee=r.length/3,Ze=v.generateSideWallUV(i,r,Ee-6,Ee-3,Ee-2,Ee-1);lt(Ze[0]),lt(Ze[1]),lt(Ze[3]),lt(Ze[1]),lt(Ze[2]),lt(Ze[3])}function $e(Q){r.push(c[Q*3+0]),r.push(c[Q*3+1]),r.push(c[Q*3+2])}function lt(Q){a.push(Q.x),a.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return mM(t,i,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new ph[r.type]().fromJSON(r)),new n(i,e.options)}},pM={generateTopUV:function(n,e,t,i,r){let a=e[t*3],s=e[t*3+1],o=e[i*3],c=e[i*3+1],l=e[r*3],u=e[r*3+1];return[new xe(a,s),new xe(o,c),new xe(l,u)]},generateSideWallUV:function(n,e,t,i,r,a){let s=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],f=e[i*3+2],d=e[r*3],h=e[r*3+1],p=e[r*3+2],_=e[a*3],g=e[a*3+1],m=e[a*3+2];return Math.abs(o-u)<Math.abs(s-l)?[new xe(s,1-c),new xe(l,1-f),new xe(d,1-p),new xe(_,1-m)]:[new xe(o,1-c),new xe(u,1-f),new xe(h,1-p),new xe(g,1-m)]}};Uo=class n extends Qc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},br=class n extends rn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),c=Math.floor(r),l=o+1,u=c+1,f=e/o,d=t/c,h=[],p=[],_=[],g=[];for(let m=0;m<u;m++){let v=m*d-s;for(let y=0;y<l;y++){let S=y*f-a;p.push(S,-v,0),_.push(0,0,1),g.push(y/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<o;v++){let y=v+l*m,S=v+l*(m+1),T=v+1+l*(m+1),M=v+1+l*m;h.push(y,S,M),h.push(S,T,M)}this.setIndex(h),this.setAttribute("position",new Et(p,3)),this.setAttribute("normal",new Et(_,3)),this.setAttribute("uv",new Et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Bo=class n extends rn{constructor(e=1,t=32,i=16,r=0,a=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(s+o,Math.PI),l=0,u=[],f=new V,d=new V,h=[],p=[],_=[],g=[];for(let m=0;m<=i;m++){let v=[],y=m/i,S=s+y*o,T=e*Math.cos(S),M=Math.sqrt(e*e-T*T),x=0;m===0&&s===0?x=.5/t:m===i&&c===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let N=b/t,R=r+N*a;f.x=-M*Math.cos(R),f.y=T,f.z=M*Math.sin(R),p.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),g.push(N+x,1-y),v.push(l++)}u.push(v)}for(let m=0;m<i;m++)for(let v=0;v<t;v++){let y=u[m][v+1],S=u[m][v],T=u[m+1][v],M=u[m+1][v+1];(m!==0||s>0)&&h.push(y,S,M),(m!==i-1||c<Math.PI)&&h.push(S,T,M)}this.setIndex(h),this.setAttribute("position",new Et(p,3)),this.setAttribute("normal",new Et(_,3)),this.setAttribute("uv",new Et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Fo=class n extends rn{constructor(e=1,t=.4,i=12,r=48,a=Math.PI*2,s=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a,thetaStart:s,thetaLength:o},i=Math.floor(i),r=Math.floor(r);let c=[],l=[],u=[],f=[],d=new V,h=new V,p=new V;for(let _=0;_<=i;_++){let g=s+_/i*o;for(let m=0;m<=r;m++){let v=m/r*a;h.x=(e+t*Math.cos(g))*Math.cos(v),h.y=(e+t*Math.cos(g))*Math.sin(v),h.z=t*Math.sin(g),l.push(h.x,h.y,h.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),p.subVectors(h,d).normalize(),u.push(p.x,p.y,p.z),f.push(m/r),f.push(_/i)}}for(let _=1;_<=i;_++)for(let g=1;g<=r;g++){let m=(r+1)*_+g-1,v=(r+1)*(_-1)+g-1,y=(r+1)*(_-1)+g,S=(r+1)*_+g;c.push(m,v,S),c.push(v,y,S)}this.setIndex(c),this.setAttribute("position",new Et(l,3)),this.setAttribute("normal",new Et(u,3)),this.setAttribute("uv",new Et(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};bv={clone:ha,merge:gn},xM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kn=class extends nr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xM,this.fragmentShader=vM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ha(e.uniforms),this.uniformsGroups=gM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new ut().setHex(r.value);break;case"v2":this.uniforms[i].value=new xe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new V().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Nt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new rt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ft().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},su=class extends Kn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Pi=class extends nr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=id,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ou=class extends nr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},lu=class extends nr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Mr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];n:{e:{let s;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let c=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0;break t}break n}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},cu=class extends Mr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dh,endingEnd:dh}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],c=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case fh:a=e,o=2*t-i;break;case hh:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case fh:s=e,c=2*i-t;break;case hh:s=1,c=i+r[1]-r[0];break;default:s=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=a*u,this._offsetNext=s*u}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,h=this._weightNext,p=(i-t)/(r-t),_=p*p,g=_*p,m=-d*g+2*d*_-d*p,v=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*p+1,y=(-1-h)*g+(1.5+h)*_+.5*p,S=h*g-h*_;for(let T=0;T!==o;++T)a[T]=m*s[u+T]+v*s[l+T]+y*s[c+T]+S*s[f+T];return a}},uu=class extends Mr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(i-t)/(r-t),f=1-u;for(let d=0;d!==o;++d)a[d]=s[l+d]*f+s[c+d]*u;return a}},du=class extends Mr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},fu=class extends Mr{interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(i-t)/(r-t),_=1-p;for(let g=0;g!==o;++g)a[g]=s[l+g]*_+s[c+g]*p;return a}let d=o*2,h=e-1;for(let p=0;p!==o;++p){let _=s[l+p],g=s[c+p],m=h*d+p*2,v=f[m],y=f[m+1],S=e*d+p*2,T=u[S],M=u[S+1],x=_M(i,t,v,T,r);a[p]=Mv(x,_,y,M,g)}return a}};Gn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wa(t,this.TimeBufferType),this.values=Wa(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Wa(e.times,Array),values:Wa(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Ec(e.settings)&&(i.settings={inTangents:Wa(e.settings.inTangents,Array),outTangents:Wa(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new du(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case mo:t=this.InterpolantFactoryMethodDiscrete;break;case Hc:t=this.InterpolantFactoryMethodLinear;break;case Ic:t=this.InterpolantFactoryMethodSmooth;break;case uh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return je("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mo;case this.InterpolantFactoryMethodLinear:return Hc;case this.InterpolantFactoryMethodSmooth:return Ic;case this.InterpolantFactoryMethodBezier:return uh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Ec(this.settings)&&(Ax(this.settings.inTangents,e),Ax(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Ec(this.settings)&&(Tx(this.settings.inTangents,e),Tx(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Qe("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(s!==null&&s>c){Qe("KeyframeTrack: Out of order keys.",this,o,c,s),e=!1;break}s=c}if(r!==void 0&&cb(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){Qe("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Ic,a=e.length-1,s=1;for(let o=1;o<a;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(r)c=!0;else{let f=o*i,d=f-i,h=f+i;for(let p=0;p!==i;++p){let _=t[f+p];if(_!==t[d+p]||_!==t[h+p]){c=!0;break}}}if(c){if(o!==s){e[s]=e[o];let f=o*i,d=s*i;for(let h=0;h!==i;++h)t[d+h]=t[f+h]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,c=s*i,l=0;l!==i;++l)t[c+l]=t[o+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Ec(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=Hc;wr=class extends Gn{constructor(e,t,i){super(e,t,i)}};wr.prototype.ValueTypeName="bool";wr.prototype.ValueBufferType=Array;wr.prototype.DefaultInterpolation=mo;wr.prototype.InterpolantFactoryMethodLinear=void 0;wr.prototype.InterpolantFactoryMethodSmooth=void 0;hu=class extends Gn{constructor(e,t,i,r){super(e,t,i,r)}};hu.prototype.ValueTypeName="color";pu=class extends Gn{constructor(e,t,i,r){super(e,t,i,r)}};pu.prototype.ValueTypeName="number";mu=class extends Mr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=(i-t)/(r-t),l=e*o;for(let u=l+o;l!==u;l+=4)On.slerpFlat(a,0,s,l-o,s,l,c);return a}},Oo=class extends Gn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new mu(this.times,this.values,this.getValueSize(),e)}};Oo.prototype.ValueTypeName="quaternion";Oo.prototype.InterpolantFactoryMethodSmooth=void 0;Ar=class extends Gn{constructor(e,t,i){super(e,t,i)}};Ar.prototype.ValueTypeName="string";Ar.prototype.ValueBufferType=Array;Ar.prototype.DefaultInterpolation=mo;Ar.prototype.InterpolantFactoryMethodLinear=void 0;Ar.prototype.InterpolantFactoryMethodSmooth=void 0;gu=class extends Gn{constructor(e,t,i,r){super(e,t,i,r)}};gu.prototype.ValueTypeName="vector";Dc={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Ex(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Ex(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};xu=class{constructor(e,t,i){let r=this,a=!1,s=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,a===!1&&r.onStart!==void 0&&r.onStart(u,s,o),a=!0},this.itemEnd=function(u){s++,r.onProgress!==void 0&&r.onProgress(u,s,o),s===o&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=l.length;f<d;f+=2){let h=l[f],p=l[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wv=new xu,os=class{constructor(e){this.manager=e!==void 0?e:wv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};os.DEFAULT_MATERIAL_NAME="__DEFAULT";qa=new WeakMap,vu=class extends os{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=Dc.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);else{let f=qa.get(s);f===void 0&&(f=[],qa.set(s,f)),f.push({onLoad:t,onError:r})}return s}let o=$a("img");function c(){u(),t&&t(this);let f=qa.get(this)||[];for(let d=0;d<f.length;d++){let h=f[d];h.onLoad&&h.onLoad(this)}qa.delete(this),a.manager.itemEnd(e)}function l(f){u(),r&&r(f),Dc.remove(`image:${e}`);let d=qa.get(this)||[];for(let h=0;h<d.length;h++){let p=d[h];p.onError&&p.onError(f)}qa.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Dc.add(`image:${e}`,o),a.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},zo=class extends os{constructor(e){super(e)}load(e,t,i,r){let a=new pn,s=new vu(this.manager);return s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},i,r),a}},ls=class extends Tn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ut(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Vo=class extends ls{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ut(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ch=new Ft,Cx=new V,Rx=new V,Go=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new Ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sr,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Cx.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cx),Rx.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rx),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){ch.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(ch,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,s=r?r.z/a.x:1,o=r?r.w/a.y:1,c=r?r.x/a.x:0,l=r?r.y/a.y:0;e.coordinateSystem===ja||e.reversedDepth?t.set(.5*s,0,0,.5*s+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(ch)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Cc=new V,Rc=new On,Ai=new V,Ho=class extends Tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ft,this.projectionMatrix=new Ft,this.projectionMatrixInverse=new Ft,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Cc,Rc,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cc,Rc,Ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Cc,Rc,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cc,Rc,Ai.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},yr=new V,Px=new xe,Ix=new xe,hn=class extends Ho{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(uo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qa*2*Math.atan(Math.tan(uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){yr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yr.x,yr.y).multiplyScalar(-e/yr.z),yr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(yr.x,yr.y).multiplyScalar(-e/yr.z)}getViewSize(e,t){return this.getViewBounds(e,Px,Ix),t.subVectors(Ix,Px)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(uo*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let c=s.fullWidth,l=s.fullHeight;a+=s.offsetX*r/c,t-=s.offsetY*i/l,r*=s.width/c,i*=s.height/l}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vh=class extends Go{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0}},Wo=class extends ls{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new vh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},sa=class extends Ho{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,s=a+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},yh=class extends Go{constructor(){super(new sa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qo=class extends ls{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.target=new Tn,this.shadow=new yh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Xa=-90,Ya=1,cs=class extends Tn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new hn(Xa,Ya,e,t);r.layers=this.layers,this.add(r);let a=new hn(Xa,Ya,e,t);a.layers=this.layers,this.add(a);let s=new hn(Xa,Ya,e,t);s.layers=this.layers,this.add(s);let o=new hn(Xa,Ya,e,t);o.layers=this.layers,this.add(o);let c=new hn(Xa,Ya,e,t);c.layers=this.layers,this.add(c);let l=new hn(Xa,Ya,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,c]=t;for(let l of t)this.remove(l);if(e===jn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ja)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,c,l,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,d,h),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},yu=class extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ep="\\[\\]\\.:\\/",SM=new RegExp("["+ep+"]","g"),tp="[^"+ep+"]",bM="[^"+ep.replace("\\.","")+"]",MM=/((?:WC+[\/:])*)/.source.replace("WC",tp),wM=/(WCOD+)?/.source.replace("WCOD",bM),AM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tp),TM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tp),EM=new RegExp("^"+MM+wM+AM+TM+"$"),CM=["material","materials","bones","map"],Pc=["__proto__","constructor","prototype"],_h=class{constructor(e,t,i){let r=i||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},zt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(SM,"")}static parseTrackName(e){let t=EM.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);CM.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){je("PropertyBinding: No target node found for track: "+this.path+".");return}if(Pc.includes(i)||Pc.includes(t.objectIndex)||Pc.includes(r)||Pc.includes(a)){Qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let s=e[r];if(s===void 0){let l=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}if(s[a]===void 0){Qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(c=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=_h;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];rR=new Float32Array(1),us=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ct(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(ct(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Sh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=r,this}},Xo=class extends Kc{constructor(e=10,t=10,i=4473924,r=8947848){i=new ut(i),r=new ut(r);let a=t/2,s=e/t,o=e/2,c=[],l=[];for(let d=0,h=0,p=-o;d<=t;d++,p+=s){c.push(-o,0,p,o,0,p),c.push(p,0,-o,p,0,o);let _=d===a?i:r;_.toArray(l,h),h+=3,_.toArray(l,h),h+=3,_.toArray(l,h),h+=3,_.toArray(l,h),h+=3}let u=new rn;u.setAttribute("position",new Et(c,3)),u.setAttribute("color",new Et(l,3));let f=new bo({vertexColors:!0,toneMapped:!1});super(u,f),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Yo=class extends ci{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Xv(){let n=null,e=!1,t=null,i=null;function r(a,s){i=n.requestAnimationFrame(r),t(a,s)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function BM(n){let e=new WeakMap;function t(c,l){let u=c.array,f=c.usage,d=u.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,u,f),c.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:d}}function i(c,l,u){let f=l.array,d=l.updateRanges;if(n.bindBuffer(u,c),d.length===0)n.bufferSubData(u,0,f);else{d.sort(r);let h=0;for(let p=1;p<d.length;p++){let _=d[h],g=d[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++h,d[h]=g)}d.length=h+1;for(let p=0,_=d.length;p<_;p++){let g=d[p];n.bufferSubData(u,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(c,l){return c.start-l.start}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function s(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(n.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=e.get(c);(!f||f.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,c,l),u.version=c.version}}return{get:a,remove:s,update:o}}function ld(n,e,t){return new al(n,{minFilter:ua,generateMipmaps:e,type:di,colorSpace:go,depthBuffer:t})}function gs(n,e,t){return new Kn({name:n,uniforms:e,vertexShader:ft.cube_vert,fragmentShader:t,side:En,blending:la,depthTest:!1,depthWrite:!1})}function Av(n){return gs(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Tv(n){return gs(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function yT(){return gs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}function ST(n,e,t,i,r,a){let s=new ut(0),o=r===!0?0:1,c,l,u=null,f=0,d=null,h=new WeakMap,p=null;function _(T){let M=T.isScene===!0?T.background:null;if(M&&M.isTexture){let x=M.mapping;(x===ar||x===Rr||x===Zo||x===Jo)&&T.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(T):M=e.get(M)}return M}function g(T){let M=T.background,x=h.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},h.set(T,x));let b=T.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==b){let N=M.image;if(!(N&&(M.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;p===null&&(p=new sp(n)),x.renderTarget=p.fromTexture(M,b,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function m(T){let M=!1,x=_(T);x===null?y(s,o):x&&x.isColor&&(y(x,1),M=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(T,M){let x=_(M);x&&x.isCubeTexture?(l===void 0&&(l=new mn(new Ri(1,1,1),new Kn({name:"BackgroundCubeMaterial",uniforms:ha(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,N,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(_T.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Yv),l.material.toneMapped=xt.getTransfer(x.colorSpace)!==It,(u!==x||f!==x.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,d=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new mn(new br(2,2),new Kn({name:"BackgroundMaterial",uniforms:ha(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:Cr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=xt.getTransfer(x.colorSpace)!==It,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,d=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function y(T,M){T.getRGB(ad,Qh(n)),t.buffers.color.setClear(ad.r,ad.g,ad.b,M,a)}function S(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return s},setClearColor:function(T,M=1){s.set(T),o=M,y(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,y(s,o)},render:m,addToRenderList:v,dispose:S}}function bT(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),a=r,s=!1;function o(k,W,E,P,A){let B=!1,U=f(k,P,E,W);a!==U&&(a=U,l(a.object)),B=h(k,P,E,A),B&&p(k,P,E,A),A!==null&&e.update(A,n.ELEMENT_ARRAY_BUFFER),(B||s)&&(s=!1,S(k,W,E,P),A!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(A).buffer))}function c(){return n.createVertexArray()}function l(k){return n.bindVertexArray(k)}function u(k){return n.deleteVertexArray(k)}function f(k,W,E,P){let A=P.wireframe===!0,B=i[W.id];B===void 0&&(B={},i[W.id]=B);let U=k.isInstancedMesh===!0?k.id:0,O=B[U];O===void 0&&(O={},B[U]=O);let F=O[E.id];F===void 0&&(F={},O[E.id]=F);let H=F[A];return H===void 0&&(H=d(c()),F[A]=H),H}function d(k){let W=[],E=[],P=[];for(let A=0;A<t;A++)W[A]=0,E[A]=0,P[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:E,attributeDivisors:P,object:k,attributes:{},index:null}}function h(k,W,E,P){let A=a.attributes,B=W.attributes,U=0,O=E.getAttributes();for(let F in O)if(O[F].location>=0){let ne=A[F],ye=B[F];if(ye===void 0&&(F==="instanceMatrix"&&k.instanceMatrix&&(ye=k.instanceMatrix),F==="instanceColor"&&k.instanceColor&&(ye=k.instanceColor)),ne===void 0||ne.attribute!==ye||ye&&ne.data!==ye.data)return!0;U++}return a.attributesNum!==U||a.index!==P}function p(k,W,E,P){let A={},B=W.attributes,U=0,O=E.getAttributes();for(let F in O)if(O[F].location>=0){let ne=B[F];ne===void 0&&(F==="instanceMatrix"&&k.instanceMatrix&&(ne=k.instanceMatrix),F==="instanceColor"&&k.instanceColor&&(ne=k.instanceColor));let ye={};ye.attribute=ne,ne&&ne.data&&(ye.data=ne.data),A[F]=ye,U++}a.attributes=A,a.attributesNum=U,a.index=P}function _(){let k=a.newAttributes;for(let W=0,E=k.length;W<E;W++)k[W]=0}function g(k){m(k,0)}function m(k,W){let E=a.newAttributes,P=a.enabledAttributes,A=a.attributeDivisors;E[k]=1,P[k]===0&&(n.enableVertexAttribArray(k),P[k]=1),A[k]!==W&&(n.vertexAttribDivisor(k,W),A[k]=W)}function v(){let k=a.newAttributes,W=a.enabledAttributes;for(let E=0,P=W.length;E<P;E++)W[E]!==k[E]&&(n.disableVertexAttribArray(E),W[E]=0)}function y(k,W,E,P,A,B,U){U===!0?n.vertexAttribIPointer(k,W,E,A,B):n.vertexAttribPointer(k,W,E,P,A,B)}function S(k,W,E,P){_();let A=P.attributes,B=E.getAttributes(),U=W.defaultAttributeValues;for(let O in B){let F=B[O];if(F.location>=0){let H=A[O];if(H===void 0&&(O==="instanceMatrix"&&k.instanceMatrix&&(H=k.instanceMatrix),O==="instanceColor"&&k.instanceColor&&(H=k.instanceColor)),H!==void 0){let ne=H.normalized,ye=H.itemSize,pe=e.get(H);if(pe===void 0)continue;let Z=pe.buffer,le=pe.type,be=pe.bytesPerElement,Oe=le===n.INT||le===n.UNSIGNED_INT||H.gpuType===Su;if(H.isInterleavedBufferAttribute){let Ae=H.data,Ve=Ae.isInterleavedBuffer===!0?Ae.stride:Ae.itemSize,st=H.offset;if(Ae.isInstancedInterleavedBuffer||Ae.isInstancedBufferAttribute){for(let Xe=0;Xe<F.locationSize;Xe++)m(F.location+Xe,Ae.meshPerAttribute);k.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let Xe=0;Xe<F.locationSize;Xe++)g(F.location+Xe);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Xe=0;Xe<F.locationSize;Xe++)y(F.location+Xe,ye/F.locationSize,le,ne,Ve*be,(st+ye/F.locationSize*Xe)*be,Oe)}else{if(H.isInstancedBufferAttribute){for(let Ae=0;Ae<F.locationSize;Ae++)m(F.location+Ae,H.meshPerAttribute);k.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let Ae=0;Ae<F.locationSize;Ae++)g(F.location+Ae);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Ae=0;Ae<F.locationSize;Ae++)y(F.location+Ae,ye/F.locationSize,le,ne,ye*be,ye/F.locationSize*Ae*be,Oe)}}else if(U!==void 0){let ne=U[O];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(F.location,ne);break;case 3:n.vertexAttrib3fv(F.location,ne);break;case 4:n.vertexAttrib4fv(F.location,ne);break;default:n.vertexAttrib1fv(F.location,ne)}}}}v()}function T(){N();for(let k in i){let W=i[k];for(let E in W){let P=W[E];for(let A in P){let B=P[A];for(let U in B)u(B[U].object),delete B[U];delete P[A]}}delete i[k]}}function M(k){if(i[k.id]===void 0)return;let W=i[k.id];for(let E in W){let P=W[E];for(let A in P){let B=P[A];for(let U in B)u(B[U].object),delete B[U];delete P[A]}}delete i[k.id]}function x(k){for(let W in i){let E=i[W];for(let P in E){let A=E[P];if(A[k.id]===void 0)continue;let B=A[k.id];for(let U in B)u(B[U].object),delete B[U];delete A[k.id]}}}function b(k){for(let W in i){let E=i[W],P=k.isInstancedMesh===!0?k.id:0,A=E[P];if(A!==void 0){for(let B in A){let U=A[B];for(let O in U)u(U[O].object),delete U[O];delete A[B]}delete E[P],Object.keys(E).length===0&&delete i[W]}}}function N(){R(),s=!0,a!==r&&(a=r,l(a.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:N,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function MT(n,e,t){let i;function r(c){i=c}function a(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function s(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let d=0;for(let h=0;h<u;h++)d+=l[h];t.update(d,i,1)}this.setMode=r,this.render=a,this.renderInstances=s,this.renderMultiDraw=o}function wT(n,e,t,i){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(x){return!(x!==fi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===di&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==In&&x!==Ln&&!b&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(je("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:s,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:S,maxSamples:T,samples:M}}function AT(n){let e=this,t=null,i=0,r=!1,a=!1,s=new Fn,o=new rt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let h=f.length!==0||d||i!==0||r;return r=d,i=f.length,h},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,h){let p=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,m=n.get(f);if(!r||p===null||p.length===0||a&&!g)a?u(null):l();else{let v=a?0:i,y=v*4,S=m.clippingState||null;c.value=S,S=u(p,d,y,h);for(let T=0;T!==y;++T)S[T]=t[T];m.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,h,p){let _=f!==null?f.length:0,g=null;if(_!==0){if(g=c.value,p!==!0||g===null){let m=h+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,S=h;y!==_;++y,S+=4)s.copy(f[y]).applyMatrix4(v,o),s.normal.toArray(g,S),g[S+3]=s.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function IT(){return gs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zv}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function LT(){return gs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jv}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function DT(){return gs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ET}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function NT(n){let e=new WeakMap,t=new WeakMap,i=null;function r(d,h=!1){return d==null?null:h?s(d):a(d)}function a(d){if(d&&d.isTexture){let h=d.mapping;if(h===Zo||h===Jo)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new al(p.height);return _.fromEquirectangularTexture(n,d),e.set(d,_),d.addEventListener("dispose",l),o(_.texture,d.mapping)}else return null}}return d}function s(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let h=d.mapping,p=h===Zo||h===Jo,_=h===ar||h===Rr;if(p||_){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new cd(n)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let v=d.image;return p&&v&&v.height>0||_&&v&&c(v)?(i===null&&(i=new cd(n)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function o(d,h){return h===Zo?d.mapping=ar:h===Jo&&(d.mapping=Rr),d}function c(d){let h=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&h++;return h===p}function l(d){let h=d.target;h.removeEventListener("dispose",l);let p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function u(d){let h=d.target;h.removeEventListener("dispose",u);let p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function kT(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Ei("WebGLRenderer: "+i+" extension not supported."),r}}}function UT(n,e,t,i){let r={},a=new WeakMap,s=new FinalizationRegistry(p=>delete r[p]);function o(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete r[p.id],s.unregister(p);let _=a.get(p);_&&(e.remove(_),a.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,_){return r[_.id]!==void 0||(_.addEventListener("dispose",o),r[_.id]=new WeakRef(_),s.register(_,_.id,_),t.memory.geometries++),_}function u(p){let _=p.attributes;for(let g in _)e.update(_[g],n.ARRAY_BUFFER)}function f(p){let _=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let v=_!==null?_.count:g.count-1,y=g.count>=65535?is:ns,S=new y(Math.ceil(v/3)*6,1),T=S.array;if(_!==null){let x=_.array;m=_.version;for(let b=0,N=0;b<v;b+=3){let R=x[b+0],k=x[b+1],W=x[b+2];T[N++]=R,T[N++]=k,T[N++]=k,T[N++]=W,T[N++]=W,T[N++]=R}}else{m=g.version;for(let x=0,b=0;x<v;x+=3){let N=x+0,R=x+1,k=x+2;T[b++]=N,T[b++]=R,T[b++]=R,T[b++]=k,T[b++]=k,T[b++]=N}}S.version=m;let M=a.get(p);M&&e.remove(M),a.set(p,S)}function d(p){let _=a.get(p);if(_){let g=p.index;g!==null&&_.version<g.version&&f(p)}else f(p);return a.get(p)}function h(){for(let p in r){let _=r[p].deref();_!==void 0&&c(_)}}return{get:l,update:u,getWireframeAttribute:d,dispose:h}}function BT(n,e,t){let i;function r(f){i=f}let a,s;function o(f){a=f.type,s=f.bytesPerElement}function c(f,d){n.drawElements(i,d,a,f*s),t.update(d,i,1)}function l(f,d,h){h!==0&&(n.drawElementsInstanced(i,d,a,f*s,h),t.update(d,i,h))}function u(f,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,a,f,0,h);let _=0;for(let g=0;g<h;g++)_+=d[g];t.update(_,i,1)}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function FT(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,s,o){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:Qe("WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function OT(n,e,t){let i=new WeakMap,r=new Nt;function a(s,o,c){let l=s.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==f){let N=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();let h=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;h===!0&&(y=1),p===!0&&(y=2),_===!0&&(y=3);let S=o.attributes.position.count*y,T=1;S>e.maxTextureSize&&(T=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let M=new Float32Array(S*T*4*f),x=new vo(M,S,T,f);x.type=Ln,x.needsUpdate=!0;let b=y*4;for(let R=0;R<f;R++){let k=g[R],W=m[R],E=v[R],P=S*T*4*R;for(let A=0;A<k.count;A++){let B=A*b;h===!0&&(r.fromBufferAttribute(k,A),M[P+B+0]=r.x,M[P+B+1]=r.y,M[P+B+2]=r.z,M[P+B+3]=0),p===!0&&(r.fromBufferAttribute(W,A),M[P+B+4]=r.x,M[P+B+5]=r.y,M[P+B+6]=r.z,M[P+B+7]=0),_===!0&&(r.fromBufferAttribute(E,A),M[P+B+8]=r.x,M[P+B+9]=r.y,M[P+B+10]=r.z,M[P+B+11]=E.itemSize===4?r.w:1)}}d={count:f,texture:x,size:new xe(S,T)},i.set(o,d),o.addEventListener("dispose",N)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let h=0;for(let _=0;_<l.length;_++)h+=l[_];let p=o.morphTargetsRelative?1:1-h;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:a}}function zT(n,e,t,i,r){let a=new WeakMap;function s(l){let u=r.render.frame,f=l.geometry,d=e.get(l,f);if(a.get(d)!==u&&(e.update(d),a.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),a.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),a.set(l,u))),l.isSkinnedMesh){let h=l.skeleton;a.get(h)!==u&&(h.update(),a.set(h,u))}return d}function o(){a=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:s,dispose:o}}function GT(n,e,t,i,r,a){let s=new zn(e,t,{type:n,depthBuffer:r,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new rn;u.setAttribute("position",new Et([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Et([0,2,0,0,2,0],2));let f=new su({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new mn(u,f),h=new sa(-1,1,1,-1,0,1),p=null,_=null,g=!1,m,v=null,y=[],S=!1,T=performance.now();this.setSize=function(M,x){s.setSize(M,x),o!==null&&o.setSize(M,x),c!==null&&c.setSize(M,x);for(let b=0;b<y.length;b++){let N=y[b];N.setSize&&N.setSize(M,x)}},this.setEffects=function(M){y=M,S=y.length>0&&y[0].isRenderPass===!0;let x=s.width,b=s.height;y.length>0&&o===null&&(o=new zn(x,b,{type:di,depthBuffer:!1,stencilBuffer:!1}),c=new zn(x,b,{type:di,depthBuffer:!1,stencilBuffer:!1}));let N=r===!0&&y.some(R=>R.needsDepthTexture===!0);N!==(s.depthTexture!==null)&&(N===!0&&l===null&&(l=new rr(x,b),a===!0&&(l.format=Di,l.type=da)),s.dispose(),s.depthTexture=N?l:null,s.resolveDepthBuffer=N,s.storeMultisampledDepthBuffer=N);for(let R=0;R<y.length;R++){let k=y[R];k.setSize&&k.setSize(x,b),N&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(l)}},this.begin=function(M,x){if(g||M.toneMapping===Li&&y.length===0)return!1;if(v=x,x!==null){let b=x.width,N=x.height;(s.width!==b||s.height!==N)&&this.setSize(b,N)}return S===!1&&M.setRenderTarget(s),m=M.toneMapping,M.toneMapping=Li,!0},this.hasRenderPass=function(){return S},this.end=function(M){M.toneMapping=m,g=!0;let x=performance.now(),b=(x-T)/1e3;T=x;let N=s,R=o;for(let k=0;k<y.length;k++){let W=y[k];W.enabled!==!1&&(W.render(M,R,N,b),W.needsSwap!==!1&&(N=R,R=R===o?c:o))}if(p!==M.outputColorSpace||_!==M.toneMapping){p=M.outputColorSpace,_=M.toneMapping,f.defines={},xt.getTransfer(p)===It&&(f.defines.SRGB_TRANSFER="");let k=VT[_];k&&(f.defines[k]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=N.texture,M.setRenderTarget(v),M.render(d,h),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}function xs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=Rv[r];if(a===void 0&&(a=new Float32Array(r),Rv[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function Qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function en(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ud(n,e){let t=Pv[e];t===void 0&&(t=new Int32Array(e),Pv[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function HT(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function WT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2fv(this.addr,e),en(t,e)}}function qT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;n.uniform3fv(this.addr,e),en(t,e)}}function XT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4fv(this.addr,e),en(t,e)}}function YT(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;Dv.set(i),n.uniformMatrix2fv(this.addr,!1,Dv),en(t,i)}}function ZT(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;Lv.set(i),n.uniformMatrix3fv(this.addr,!1,Lv),en(t,i)}}function JT(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;Iv.set(i),n.uniformMatrix4fv(this.addr,!1,Iv),en(t,i)}}function jT(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function $T(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2iv(this.addr,e),en(t,e)}}function KT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3iv(this.addr,e),en(t,e)}}function QT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4iv(this.addr,e),en(t,e)}}function e2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function t2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2uiv(this.addr,e),en(t,e)}}function n2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3uiv(this.addr,e),en(t,e)}}function i2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4uiv(this.addr,e),en(t,e)}}function dd(n){return n.version===0&&(n.compareFunction=Yh,n.needsUpdate=!0),n}function r2(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a;this.type===n.SAMPLER_2D_SHADOW?a=dd($v):a=jv,t.setTexture2D(e||a,r)}function a2(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||ey,r)}function s2(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a;this.type===n.SAMPLER_CUBE_SHADOW?a=dd(Kv):a=ty,t.setTextureCube(e||a,r)}function o2(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Qv,r)}function l2(n){switch(n){case 5126:return HT;case 35664:return WT;case 35665:return qT;case 35666:return XT;case 35674:return YT;case 35675:return ZT;case 35676:return JT;case 5124:case 35670:return jT;case 35667:case 35671:return $T;case 35668:case 35672:return KT;case 35669:case 35673:return QT;case 5125:return e2;case 36294:return t2;case 36295:return n2;case 36296:return i2;case 35678:case 36198:case 36298:case 36306:case 35682:return r2;case 35679:case 36299:case 36307:return a2;case 35680:case 36300:case 36308:case 36293:return s2;case 36289:case 36303:case 36311:case 36292:return o2}}function c2(n,e){n.uniform1fv(this.addr,e)}function u2(n,e){let t=xs(e,this.size,2);n.uniform2fv(this.addr,t)}function d2(n,e){let t=xs(e,this.size,3);n.uniform3fv(this.addr,t)}function f2(n,e){let t=xs(e,this.size,4);n.uniform4fv(this.addr,t)}function h2(n,e){let t=xs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function p2(n,e){let t=xs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function m2(n,e){let t=xs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function g2(n,e){n.uniform1iv(this.addr,e)}function x2(n,e){n.uniform2iv(this.addr,e)}function v2(n,e){n.uniform3iv(this.addr,e)}function y2(n,e){n.uniform4iv(this.addr,e)}function _2(n,e){n.uniform1uiv(this.addr,e)}function S2(n,e){n.uniform2uiv(this.addr,e)}function b2(n,e){n.uniform3uiv(this.addr,e)}function M2(n,e){n.uniform4uiv(this.addr,e)}function w2(n,e,t){let i=this.cache,r=e.length,a=ud(t,r);Qt(i,a)||(n.uniform1iv(this.addr,a),en(i,a));let s;this.type===n.SAMPLER_2D_SHADOW?s=dd($v):s=jv;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||s,a[o])}function A2(n,e,t){let i=this.cache,r=e.length,a=ud(t,r);Qt(i,a)||(n.uniform1iv(this.addr,a),en(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||ey,a[s])}function T2(n,e,t){let i=this.cache,r=e.length,a=ud(t,r);Qt(i,a)||(n.uniform1iv(this.addr,a),en(i,a));let s;this.type===n.SAMPLER_CUBE_SHADOW?s=dd(Kv):s=ty;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||s,a[o])}function E2(n,e,t){let i=this.cache,r=e.length,a=ud(t,r);Qt(i,a)||(n.uniform1iv(this.addr,a),en(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Qv,a[s])}function C2(n){switch(n){case 5126:return c2;case 35664:return u2;case 35665:return d2;case 35666:return f2;case 35674:return h2;case 35675:return p2;case 35676:return m2;case 5124:case 35670:return g2;case 35667:case 35671:return x2;case 35668:case 35672:return v2;case 35669:case 35673:return y2;case 5125:return _2;case 36294:return S2;case 36295:return b2;case 36296:return M2;case 35678:case 36198:case 36298:case 36306:case 35682:return w2;case 35679:case 36299:case 36307:return A2;case 35680:case 36300:case 36308:case 36293:return T2;case 36289:case 36303:case 36311:case 36292:return E2}}function Nv(n,e){n.seq.push(e),n.map[e.id]=e}function R2(n,e,t){let i=n.name,r=i.length;for(rp.lastIndex=0;;){let a=rp.exec(i),s=rp.lastIndex,o=a[1],c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&s+2===r){Nv(t,l===void 0?new op(o,n,e):new lp(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new cp(o),Nv(t,f)),t=f}}}function kv(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function L2(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){let o=s+1;i.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return i.join(`
`)}function D2(n){xt._getMatrix(Uv,xt.workingColorSpace,n);let e=`mat3( ${Uv.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(n)){case xo:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Bv(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";let s=/ERROR: 0:(\d+)/.exec(a);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+a+`

`+L2(n.getShaderSource(e),o)}else return a}function N2(n,e){let t=D2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function U2(n,e){let t=k2[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function B2(){xt.getLuminanceCoefficients(sd);let n=sd.x.toFixed(4),e=sd.y.toFixed(4),t=sd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function F2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rl).join(`
`)}function O2(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function z2(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let a=n.getActiveAttrib(e,r),s=a.name,o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:n.getAttribLocation(e,s),locationSize:o}}return t}function rl(n){return n!==""}function Fv(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ov(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function up(n){return n.replace(V2,G2)}function G2(n,e){let t=ft[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return up(t)}function zv(n){return n.replace(H2,W2)}function W2(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Vv(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function X2(n){return q2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Z2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Y2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function j2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":J2[n.combine]||"ENVMAP_BLENDING_NONE"}function $2(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,c=X2(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Z2(t),f=j2(t),d=F2(t),h=O2(a),p=r.createProgram(),_,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(rl).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(rl).join(`
`),g.length>0&&(g+=`
`)):(_=[Vv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rl).join(`
`),g=[Vv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Li?"#define TONE_MAPPING":"",t.toneMapping!==Li?ft.tonemapping_pars_fragment:"",t.toneMapping!==Li?U2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,N2("linearToOutputTexel",t.outputColorSpace),B2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(rl).join(`
`)),s=up(s),s=Fv(s,t),s=Ov(s,t),o=up(o),o=Fv(o,t),o=Ov(o,t),s=zv(s),o=zv(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===Zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+_+s,y=m+g+o,S=kv(r,r.VERTEX_SHADER,v),T=kv(r,r.FRAGMENT_SHADER,y);r.attachShader(p,S),r.attachShader(p,T),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function M(R){if(n.debug.checkShaderErrors){let k=r.getProgramInfoLog(p)||"",W=r.getShaderInfoLog(S)||"",E=r.getShaderInfoLog(T)||"",P=k.trim(),A=W.trim(),B=E.trim(),U=!0,O=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,S,T);else{let F=Bv(r,S,"vertex"),H=Bv(r,T,"fragment");Qe("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+F+`
`+H)}else P!==""?je("WebGLProgram: Program Info Log:",P):(A===""||B==="")&&(O=!1);O&&(R.diagnostics={runnable:U,programLog:P,vertexShader:{log:A,prefix:_},fragmentShader:{log:B,prefix:g}})}r.deleteShader(S),r.deleteShader(T),x=new ps(r,p),b=z2(r,p)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=r.getProgramParameter(p,P2)),N},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=I2++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=T,this}function Q2(n){return n===Pr||n===el||n===tl}function eE(n,e,t,i,r,a){let s=new yo,o=new dp,c=new Set,l=[],u=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,b,N,R,k,W){let E=R.fog,P=k.geometry,A=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,U=e.get(x.envMap||A,B),O=d[x.type],F=i.precision;x.precision!==null&&(F=i.getMaxPrecision(x.precision),F!==x.precision&&je("WebGLProgram.getParameters:",x.precision,"not supported, using",F,"instead."));let H=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ne=H!==void 0?H.length:0,ye=0;P.morphAttributes.position!==void 0&&(ye=1),P.morphAttributes.normal!==void 0&&(ye=2),P.morphAttributes.color!==void 0&&(ye=3);let pe,Z,le,be;if(O){let ge=ki[O];pe=ge.vertexShader,Z=ge.fragmentShader}else{pe=x.vertexShader,Z=x.fragmentShader;let ge=o.getVertexShaderStage(x),qe=o.getFragmentShaderStage(x);o.update(x,ge,qe),le=ge.id,be=qe.id}let Oe=n.getRenderTarget(),Ae=n.state.buffers.depth.getReversed(),Ve=k.isInstancedMesh===!0,st=k.isBatchedMesh===!0,Xe=!!x.map,$e=!!x.matcap,lt=!!U,Q=lt&&U.isPMREMTexture===!0,Me=!!x.aoMap,fe=!!x.lightMap,Le=!!x.bumpMap&&x.wireframe===!1,Ee=!!x.normalMap,Ze=!!x.displacementMap,ze=!!x.emissiveMap,et=!!x.metalnessMap,dt=!!x.roughnessMap,q=x.anisotropy>0,L=x.clearcoat>0,oe=x.diffuseRoughness>0,te=x.dispersion>0,Ie=x.retroreflectivity>0,ie=x.iridescence>0,Re=x.sheen>0,Te=x.transmission>0,ve=q&&!!x.anisotropyMap,I=L&&!!x.clearcoatMap,w=L&&!!x.clearcoatNormalMap,X=L&&!!x.clearcoatRoughnessMap,ue=oe&&!!x.diffuseRoughnessMap,ae=ie&&!!x.iridescenceMap,we=ie&&!!x.iridescenceThicknessMap,Pe=Re&&!!x.sheenColorMap,ee=Re&&!!x.sheenRoughnessMap,z=!!x.specularMap,$=!!x.specularColorMap,he=!!x.specularIntensityMap,D=Te&&!!x.transmissionMap,Y=Te&&!!x.thicknessMap,se=!!x.gradientMap,re=!!x.alphaMap,_e=x.alphaTest>0,Se=!!x.alphaHash,Ge=!!x.extensions,ce=Li;x.toneMapped&&(Oe===null||Oe.isXRRenderTarget===!0)&&(ce=n.toneMapping);let Ke=Q?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,De={shaderID:O,shaderType:x.type,shaderName:x.name,vertexShader:pe,fragmentShader:Z,defines:x.defines,customVertexShaderID:le,customFragmentShaderID:be,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:F,batching:st,batchingColor:st&&k._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&k.instanceColor!==null,instancingMorph:Ve&&k.morphTexture!==null,outputColorSpace:Oe===null?n.outputColorSpace:Oe.isXRRenderTarget===!0?Oe.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Xe,matcap:$e,envMap:lt,envMapMode:lt&&U.mapping,envMapPMREM:Q,envMapMaxLod:Q?Ke.length-1:null,envMapSize:Q?Ke[0].width:null,aoMap:Me,lightMap:fe,bumpMap:Le,normalMap:Ee,displacementMap:Ze,emissiveMap:ze,normalMapObjectSpace:Ee&&x.normalMapType===iv,normalMapTangentSpace:Ee&&x.normalMapType===id,packedNormalMap:Ee&&x.normalMapType===id&&Q2(x.normalMap.format),metalnessMap:et,roughnessMap:dt,anisotropy:q,anisotropyMap:ve,clearcoat:L,clearcoatMap:I,clearcoatNormalMap:w,clearcoatRoughnessMap:X,diffuseRoughness:oe,diffuseRoughnessMap:ue,dispersion:te,retroreflection:Ie,iridescence:ie,iridescenceMap:ae,iridescenceThicknessMap:we,sheen:Re,sheenColorMap:Pe,sheenRoughnessMap:ee,specularMap:z,specularColorMap:$,specularIntensityMap:he,transmission:Te,transmissionMap:D,thicknessMap:Y,gradientMap:se,opaque:x.transparent===!1&&x.blending===fs&&x.alphaToCoverage===!1,alphaMap:re,alphaTest:_e,alphaHash:Se,combine:x.combine,mapUv:Xe&&h(x.map.channel),aoMapUv:Me&&h(x.aoMap.channel),lightMapUv:fe&&h(x.lightMap.channel),bumpMapUv:Le&&h(x.bumpMap.channel),normalMapUv:Ee&&h(x.normalMap.channel),displacementMapUv:Ze&&h(x.displacementMap.channel),emissiveMapUv:ze&&h(x.emissiveMap.channel),metalnessMapUv:et&&h(x.metalnessMap.channel),roughnessMapUv:dt&&h(x.roughnessMap.channel),anisotropyMapUv:ve&&h(x.anisotropyMap.channel),clearcoatMapUv:I&&h(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&h(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&h(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&h(x.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&h(x.iridescenceMap.channel),iridescenceThicknessMapUv:we&&h(x.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&h(x.sheenColorMap.channel),sheenRoughnessMapUv:ee&&h(x.sheenRoughnessMap.channel),specularMapUv:z&&h(x.specularMap.channel),specularColorMapUv:$&&h(x.specularColorMap.channel),specularIntensityMapUv:he&&h(x.specularIntensityMap.channel),transmissionMapUv:D&&h(x.transmissionMap.channel),thicknessMapUv:Y&&h(x.thicknessMap.channel),alphaMapUv:re&&h(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Ee||q),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!P.attributes.uv&&(Xe||re),fog:!!E,useFog:x.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&Ee===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Ae,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:ye,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:W.filter(ge=>ge.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:ce,decodeVideoTexture:Xe&&x.map.isVideoTexture===!0&&xt.getTransfer(x.map.colorSpace)===It,decodeVideoTextureEmissive:ze&&x.emissiveMap.isVideoTexture===!0&&xt.getTransfer(x.emissiveMap.colorSpace)===It,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ii,flipSided:x.side===En,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ge&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&x.extensions.multiDraw===!0||st)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return De.vertexUv1s=c.has(1),De.vertexUv2s=c.has(2),De.vertexUv3s=c.has(3),c.clear(),De}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let N in x.defines)b.push(N),b.push(x.defines[N]);return x.isRawShaderMaterial===!1&&(g(b,x),m(b,x)),b.push(x.customProgramCacheKey),b.join()}function g(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){s.disableAll(),b.instancing&&s.enable(0),b.instancingColor&&s.enable(1),b.instancingMorph&&s.enable(2),b.matcap&&s.enable(3),b.envMap&&s.enable(4),b.normalMapObjectSpace&&s.enable(5),b.normalMapTangentSpace&&s.enable(6),b.clearcoat&&s.enable(7),b.iridescence&&s.enable(8),b.alphaTest&&s.enable(9),b.vertexColors&&s.enable(10),b.vertexAlphas&&s.enable(11),b.vertexUv1s&&s.enable(12),b.vertexUv2s&&s.enable(13),b.vertexUv3s&&s.enable(14),b.vertexTangents&&s.enable(15),b.anisotropy&&s.enable(16),b.alphaHash&&s.enable(17),b.batching&&s.enable(18),b.dispersion&&s.enable(19),b.retroreflection&&s.enable(24),b.diffuseRoughness&&s.enable(25),b.batchingColor&&s.enable(20),b.gradientMap&&s.enable(21),b.packedNormalMap&&s.enable(22),b.vertexNormals&&s.enable(23),x.push(s.mask),s.disableAll(),b.fog&&s.enable(0),b.useFog&&s.enable(1),b.flatShading&&s.enable(2),b.logarithmicDepthBuffer&&s.enable(3),b.reversedDepthBuffer&&s.enable(4),b.skinning&&s.enable(5),b.morphTargets&&s.enable(6),b.morphNormals&&s.enable(7),b.morphColors&&s.enable(8),b.premultipliedAlpha&&s.enable(9),b.shadowMapEnabled&&s.enable(10),b.doubleSided&&s.enable(11),b.flipSided&&s.enable(12),b.useDepthPacking&&s.enable(13),b.dithering&&s.enable(14),b.transmission&&s.enable(15),b.sheen&&s.enable(16),b.opaque&&s.enable(17),b.pointsUvs&&s.enable(18),b.decodeVideoTexture&&s.enable(19),b.decodeVideoTextureEmissive&&s.enable(20),b.alphaToCoverage&&s.enable(21),b.numLightProbeGrids>0&&s.enable(22),b.hasPositionAttribute&&s.enable(23),x.push(s.mask)}function v(x){let b=d[x.type],N;if(b){let R=ki[b];N=bv.clone(R.uniforms)}else N=x.uniforms;return N}function y(x,b){let N=u.get(b);return N!==void 0?++N.usedTimes:(N=new $2(n,b,x,r),l.push(N),u.set(b,N)),N}function S(x){if(--x.usedTimes===0){let b=l.indexOf(x);l[b]=l[l.length-1],l.pop(),u.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:y,releaseProgram:S,releaseShaderCache:T,programs:l,dispose:M}}function tE(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function i(s){n.delete(s)}function r(s,o,c){n.get(s)[o]=c}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:a}}function nE(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Gv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Hv(){let n=[],e=0,t=[],i=[],r=[];function a(){e=0,t.length=0,i.length=0,r.length=0}function s(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function o(d,h,p,_,g,m){let v=n[e];return v===void 0?(v={id:d.id,object:d,geometry:h,material:p,materialVariant:s(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:m},n[e]=v):(v.id=d.id,v.object=d,v.geometry=h,v.material=p,v.materialVariant=s(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=g,v.group=m),e++,v}function c(d,h,p,_,g,m,v){v.reversedDepth===!0&&(g=-g);let y=o(d,h,p,_,g,m);p.transmission>0?i.push(y):p.transparent===!0?r.push(y):t.push(y)}function l(d,h,p,_,g,m){let v=o(d,h,p,_,g,m);p.transmission>0?i.unshift(v):p.transparent===!0?r.unshift(v):t.unshift(v)}function u(d,h){t.length>1&&t.sort(d||nE),i.length>1&&i.sort(h||Gv),r.length>1&&r.sort(h||Gv)}function f(){for(let d=e,h=n.length;d<h;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:a,push:c,unshift:l,finish:f,sort:u}}function iE(){let n=new WeakMap;function e(i,r){let a=n.get(i),s;return a===void 0?(s=new Hv,n.set(i,[s])):r>=a.length?(s=new Hv,a.push(s)):s=a[r],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function rE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new ut};break;case"SpotLight":t={position:new V,direction:new V,color:new ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new ut,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new ut,groundColor:new ut};break;case"RectAreaLight":t={color:new ut,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function aE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function oE(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function lE(n){let e=new rE,t=aE(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new V,a=new Ft,s=new Ft;function o(l){let u=0,f=0,d=0,h=0,p=0,_=0,g=0,m=0,v=0,y=0,S=0,T=0,M=0,x=0,b=0,N=0;l.sort(oE);for(let k=0,W=l.length;k<W;k++){let E=l[k],P=E.color,A=E.intensity,B=E.distance,U=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===Pr?U=E.shadow.map.texture:U=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)u+=P.r*A,f+=P.g*A,d+=P.b*A;else if(E.isSunLight){let O=e.get(E);if(O.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let F=E.shadow,H=t.get(E);H.shadowIntensity=F.intensity,H.shadowBias=F.bias,H.shadowNormalBias=F.normalBias,H.shadowRadius=F.radius,H.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),i.sunShadow[p]=H,i.sunShadowMap[p]=U;let ne=F.getViewportCount();for(let ye=0;ye<ne;ye++)i.sunShadowMatrix[_+ye]=F.getMatrix(ye),i.sunShadowCascade[_+ye]=F._cascadeData[ye];_+=ne,p++}i.sun[h]=O,h++}else if(E.isDirectionalLight){let O=e.get(E);if(O.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let F=E.shadow,H=t.get(E);H.shadowIntensity=F.intensity,H.shadowBias=F.bias,H.shadowNormalBias=F.normalBias,H.shadowRadius=F.radius,H.shadowMapSize=F.mapSize,i.directionalShadow[g]=H,i.directionalShadowMap[g]=U,i.directionalShadowMatrix[g]=E.shadow.matrix,T++}i.directional[g]=O,g++}else if(E.isSpotLight){let O=e.get(E);O.position.setFromMatrixPosition(E.matrixWorld),O.color.copy(P).multiplyScalar(A),O.distance=B,O.coneCos=Math.cos(E.angle),O.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),O.decay=E.decay,i.spot[v]=O;let F=E.shadow;if(E.map&&(i.spotLightMap[b]=E.map,b++,F.updateMatrices(E),E.castShadow&&N++),i.spotLightMatrix[v]=F.matrix,E.castShadow){let H=t.get(E);H.shadowIntensity=F.intensity,H.shadowBias=F.bias,H.shadowNormalBias=F.normalBias,H.shadowRadius=F.radius,H.shadowMapSize=F.mapSize,i.spotShadow[v]=H,i.spotShadowMap[v]=U,x++}v++}else if(E.isRectAreaLight){let O=e.get(E);O.color.copy(P).multiplyScalar(A),O.halfWidth.set(E.width*.5,0,0),O.halfHeight.set(0,E.height*.5,0),i.rectArea[y]=O,y++}else if(E.isPointLight){let O=e.get(E);if(O.color.copy(E.color).multiplyScalar(E.intensity),O.distance=E.distance,O.decay=E.decay,E.castShadow){let F=E.shadow,H=t.get(E);H.shadowIntensity=F.intensity,H.shadowBias=F.bias,H.shadowNormalBias=F.normalBias,H.shadowRadius=F.radius,H.shadowMapSize=F.mapSize,H.shadowCameraNear=F.camera.near,H.shadowCameraFar=F.camera.far,i.pointShadow[m]=H,i.pointShadowMap[m]=U,i.pointShadowMatrix[m]=E.shadow.matrix,M++}i.point[m]=O,m++}else if(E.isHemisphereLight){let O=e.get(E);O.skyColor.copy(E.color).multiplyScalar(A),O.groundColor.copy(E.groundColor).multiplyScalar(A),i.hemi[S]=O,S++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Be.LTC_FLOAT_1,i.rectAreaLTC2=Be.LTC_FLOAT_2):(i.rectAreaLTC1=Be.LTC_HALF_1,i.rectAreaLTC2=Be.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;let R=i.hash;(R.sunLength!==h||R.directionalLength!==g||R.pointLength!==m||R.spotLength!==v||R.rectAreaLength!==y||R.hemiLength!==S||R.numSunShadows!==p||R.numDirectionalShadows!==T||R.numPointShadows!==M||R.numSpotShadows!==x||R.numSpotMaps!==b)&&(i.sun.length=h,i.directional.length=g,i.spot.length=v,i.rectArea.length=y,i.point.length=m,i.hemi.length=S,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+b-N,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=N,R.sunLength=h,R.directionalLength=g,R.pointLength=m,R.spotLength=v,R.rectAreaLength=y,R.hemiLength=S,R.numSunShadows=p,R.numDirectionalShadows=T,R.numPointShadows=M,R.numSpotShadows=x,R.numSpotMaps=b,i.version=sE++)}function c(l,u){let f=0,d=0,h=0,p=0,_=0,g=0,m=u.matrixWorldInverse;for(let v=0,y=l.length;v<y;v++){let S=l[v];if(S.isSunLight){let T=i.sun[f];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(m),f++}else if(S.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(m),d++}else if(S.isSpotLight){let T=i.spot[p];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let T=i.rectArea[_];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(m),s.identity(),a.copy(S.matrixWorld),a.premultiply(m),s.extractRotation(a),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(s),T.halfHeight.applyMatrix4(s),_++}else if(S.isPointLight){let T=i.point[h];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(m),h++}else if(S.isHemisphereLight){let T=i.hemi[g];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:i}}function Wv(n){let e=new lE(n),t=[],i=[],r=[];function a(f){u.camera=f,t.length=0,i.length=0,r.length=0}function s(f){f.isLightProbeGrid?r.push(f):t.push(f)}function o(f){i.push(f)}function c(){e.setup(t),r.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function l(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:s,pushShadow:o}}function cE(n){let e=new WeakMap;function t(r,a=0){let s=e.get(r),o;return s===void 0?(o=new Wv(n),e.set(r,[o])):a>=s.length?(o=new Wv(n),s.push(o)):o=s[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}function pE(n,e,t){let i=new Sr,r=new xe,a=new xe,s=new Nt,o=new ou,c=new lu,l={},u=t.maxTextureSize,f={[Cr]:En,[En]:Cr,[Ii]:Ii},d=new Kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:uE,fragmentShader:dE}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let p=new rn;p.setAttribute("position",new $n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new mn(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oa;let m=this.type;this.render=function(M,x,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Nx&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=oa);let N=n.getRenderTarget(),R=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),W=n.state;W.setBlending(la),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let E=m!==this.type;E&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(A=>A.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,A=M.length;P<A;P++){let B=M[P],U=B.shadow;if(U===void 0){je("WebGLShadowMap:",B,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);let O=U.getFrameExtents();r.multiply(O),a.copy(U.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(a.x=Math.floor(u/O.x),r.x=a.x*O.x,U.mapSize.x=a.x),r.y>u&&(a.y=Math.floor(u/O.y),r.y=a.y*O.y,U.mapSize.y=a.y));let F=n.state.buffers.depth.getReversed();if(U.camera._reversedDepth=F,U.map===null||E===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===ds){if(B.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new zn(r.x,r.y,{format:Pr,type:di,minFilter:An,magFilter:An,generateMipmaps:!1}),U.map.texture.name=B.name+".shadowMap",U.map.depthTexture=new rr(r.x,r.y,Ln),U.map.depthTexture.name=B.name+".shadowMapDepth",U.map.depthTexture.format=Ci,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ht,U.map.depthTexture.magFilter=Ht}else B.isPointLight?(U.map=new al(r.x),U.map.depthTexture=new wo(r.x,ui)):(U.map=new zn(r.x,r.y),U.map.depthTexture=new rr(r.x,r.y,ui)),U.map.depthTexture.name=B.name+".shadowMap",U.map.depthTexture.format=Ci,this.type===oa?(U.map.depthTexture.compareFunction=F?Xh:qh,U.map.depthTexture.minFilter=An,U.map.depthTexture.magFilter=An):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ht,U.map.depthTexture.magFilter=Ht);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==r.x||U.map.height!==r.y)&&U.map.setSize(r.x,r.y);let H=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();B.isPointLight!==!0&&U.updateMatrices(B,b);let ne=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:b.layers;for(let ye=0;ye<H;ye++){let pe=U.getCamera(ye);if(B.isPointLight){let Z=U.camera,le=U.matrix,be=B.distance||Z.far;be!==Z.far&&(Z.far=be,Z.updateProjectionMatrix()),il.setFromMatrixPosition(B.matrixWorld),Z.position.copy(il),ap.copy(Z.position),ap.add(fE[ye]),Z.up.copy(hE[ye]),Z.lookAt(ap),Z.updateMatrixWorld(),le.makeTranslation(-il.x,-il.y,-il.z),qv.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),U._frustum.setFromProjectionMatrix(qv,Z.coordinateSystem,Z.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)n.setRenderTarget(U.map,ye),n.clear();else{ye===0&&(n.setRenderTarget(U.map),n.clear());let Z=U.getViewport(ye);s.set(a.x*Z.x,a.y*Z.y,a.x*Z.z,a.y*Z.w),W.viewport(s)}i=U.getFrustum(ye),S(x,b,pe,B,ne,this.type)}U.isPointLightShadow!==!0&&this.type===ds&&v(U,b),U.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(N,R,k)};function v(M,x){let b=e.update(_);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,h.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),M.mapPass===null?M.mapPass=new zn(r.x,r.y,{format:Pr,type:di}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(x,null,b,d,_,null),h.uniforms.shadow_pass.value=M.mapPass.texture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(x,null,b,h,_,null)}function y(M,x,b,N){let R=null,k=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(k!==void 0)R=k;else if(R=b.isPointLight===!0?c:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let W=R.uuid,E=x.uuid,P=l[W];P===void 0&&(P={},l[W]=P);let A=P[E];A===void 0&&(A=R.clone(),P[E]=A,x.addEventListener("dispose",T)),R=A}if(R.visible=x.visible,R.wireframe=x.wireframe,N===ds?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:f[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let W=n.properties.get(R);W.light=b}return R}function S(M,x,b,N,R,k){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&k===ds)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let P=e.update(M),A=M.material;if(Array.isArray(A)){let B=P.groups;for(let U=0,O=B.length;U<O;U++){let F=B[U],H=A[F.materialIndex];if(H&&H.visible){let ne=y(M,H,N,k);M.onBeforeShadow(n,M,x,b,P,ne,F),n.renderBufferDirect(b,null,P,ne,M,F),M.onAfterShadow(n,M,x,b,P,ne,F)}}}else if(A.visible){let B=y(M,A,N,k);M.onBeforeShadow(n,M,x,b,P,B,null),n.renderBufferDirect(b,null,P,B,M,null),M.onAfterShadow(n,M,x,b,P,B,null)}}let E=M.children;for(let P=0,A=E.length;P<A;P++)S(E[P],x,b,N,R,k)}function T(M){M.target.removeEventListener("dispose",T);for(let b in l){let N=l[b],R=M.target.uuid;R in N&&(N[R].dispose(),delete N[R])}}}function mE(n,e){function t(){let D=!1,Y=new Nt,se=null,re=new Nt(0,0,0,0);return{setMask:function(_e){se!==_e&&!D&&(n.colorMask(_e,_e,_e,_e),se=_e)},setLocked:function(_e){D=_e},setClear:function(_e,Se,Ge,ce,Ke){Ke===!0&&(_e*=ce,Se*=ce,Ge*=ce),Y.set(_e,Se,Ge,ce),re.equals(Y)===!1&&(n.clearColor(_e,Se,Ge,ce),re.copy(Y))},reset:function(){D=!1,se=null,re.set(-1,0,0,0)}}}function i(){let D=!1,Y=!1,se=null,re=null,_e=null;return{setReversed:function(Se){if(Y!==Se){let Ge=e.get("EXT_clip_control");Se?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),Y=Se;let ce=_e;_e=null,this.setClear(ce)}},getReversed:function(){return Y},setTest:function(Se){Se?Ae(n.DEPTH_TEST):Ve(n.DEPTH_TEST)},setMask:function(Se){se!==Se&&!D&&(n.depthMask(Se),se=Se)},setFunc:function(Se){if(Y&&(Se=pv[Se]),re!==Se){switch(Se){case Nc:n.depthFunc(n.NEVER);break;case kc:n.depthFunc(n.ALWAYS);break;case Uc:n.depthFunc(n.LESS);break;case Ja:n.depthFunc(n.LEQUAL);break;case Bc:n.depthFunc(n.EQUAL);break;case Fc:n.depthFunc(n.GEQUAL);break;case Oc:n.depthFunc(n.GREATER);break;case zc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}re=Se}},setLocked:function(Se){D=Se},setClear:function(Se){_e!==Se&&(_e=Se,Y&&(Se=1-Se),n.clearDepth(Se))},reset:function(){D=!1,se=null,re=null,_e=null,Y=!1}}}function r(){let D=!1,Y=null,se=null,re=null,_e=null,Se=null,Ge=null,ce=null,Ke=null;return{setTest:function(De){D||(De?Ae(n.STENCIL_TEST):Ve(n.STENCIL_TEST))},setMask:function(De){Y!==De&&!D&&(n.stencilMask(De),Y=De)},setFunc:function(De,ge,qe){(se!==De||re!==ge||_e!==qe)&&(n.stencilFunc(De,ge,qe),se=De,re=ge,_e=qe)},setOp:function(De,ge,qe){(Se!==De||Ge!==ge||ce!==qe)&&(n.stencilOp(De,ge,qe),Se=De,Ge=ge,ce=qe)},setLocked:function(De){D=De},setClear:function(De){Ke!==De&&(n.clearStencil(De),Ke=De)},reset:function(){D=!1,Y=null,se=null,re=null,_e=null,Se=null,Ge=null,ce=null,Ke=null}}}let a=new t,s=new i,o=new r,c={},l=new WeakMap,u={},f={},d={},h=new WeakMap,p=[],_=null,g=!1,m=null,v=null,y=null,S=null,T=null,M=null,x=null,b=new ut(0,0,0),N=0,R=!1,k=null,W=null,E=null,P=null,A=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,O=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(F)[1]),U=O>=1):F.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),U=O>=2);let H=null,ne={},ye=n.getParameter(n.SCISSOR_BOX),pe=n.getParameter(n.VIEWPORT),Z=new Nt().fromArray(ye),le=new Nt().fromArray(pe);function be(D,Y,se,re){let _e=new Uint8Array(4),Se=n.createTexture();n.bindTexture(D,Se),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ge=0;Ge<se;Ge++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(Y,0,n.RGBA,1,1,re,0,n.RGBA,n.UNSIGNED_BYTE,_e):n.texImage2D(Y+Ge,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_e);return Se}let Oe={};Oe[n.TEXTURE_2D]=be(n.TEXTURE_2D,n.TEXTURE_2D,1),Oe[n.TEXTURE_CUBE_MAP]=be(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Oe[n.TEXTURE_2D_ARRAY]=be(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Oe[n.TEXTURE_3D]=be(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),Ae(n.DEPTH_TEST),s.setFunc(Ja),Ee(!1),Ze(bh),Ae(n.CULL_FACE),fe(la);function Ae(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function Ve(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function st(D,Y){return D===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===Y&&d[n.READ_FRAMEBUFFER]===Y?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Y),d[n.DRAW_FRAMEBUFFER]=Y,d[n.READ_FRAMEBUFFER]=Y,!0):d[D]===Y?!1:(n.bindFramebuffer(D,Y),d[D]=Y,!0)}function Xe(D){return D===n.FRAMEBUFFER&&(D=n.DRAW_FRAMEBUFFER),d[D]||null}function $e(D,Y){let se=p,re=!1;if(D){se=h.get(Y),se===void 0&&(se=[],h.set(Y,se));let _e=D.textures;if(se.length!==_e.length||se[0]!==n.COLOR_ATTACHMENT0){for(let Se=0,Ge=_e.length;Se<Ge;Se++)se[Se]=n.COLOR_ATTACHMENT0+Se;se.length=_e.length,re=!0}}else se[0]!==n.BACK&&(se[0]=n.BACK,re=!0);re&&n.drawBuffers(se)}function lt(D){return _!==D?(n.useProgram(D),_=D,!0):!1}let Q={[ca]:n.FUNC_ADD,[Ux]:n.FUNC_SUBTRACT,[Bx]:n.FUNC_REVERSE_SUBTRACT};Q[Fx]=n.MIN,Q[Ox]=n.MAX;let Me={[zx]:n.ZERO,[Vx]:n.ONE,[Gx]:n.SRC_COLOR,[Th]:n.SRC_ALPHA,[Zx]:n.SRC_ALPHA_SATURATE,[Xx]:n.DST_COLOR,[Wx]:n.DST_ALPHA,[Hx]:n.ONE_MINUS_SRC_COLOR,[Eh]:n.ONE_MINUS_SRC_ALPHA,[Yx]:n.ONE_MINUS_DST_COLOR,[qx]:n.ONE_MINUS_DST_ALPHA,[Jx]:n.CONSTANT_COLOR,[jx]:n.ONE_MINUS_CONSTANT_COLOR,[$x]:n.CONSTANT_ALPHA,[Kx]:n.ONE_MINUS_CONSTANT_ALPHA};function fe(D,Y,se,re,_e,Se,Ge,ce,Ke,De){if(D===la){g===!0&&(Ve(n.BLEND),g=!1);return}if(g===!1&&(Ae(n.BLEND),g=!0),D!==kx){if(D!==m||De!==R){if((v!==ca||T!==ca)&&(n.blendEquation(n.FUNC_ADD),v=ca,T=ca),De)switch(D){case fs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mh:n.blendFunc(n.ONE,n.ONE);break;case wh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ah:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Qe("WebGLState: Invalid blending: ",D);break}else switch(D){case fs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case wh:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ah:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",D);break}y=null,S=null,M=null,x=null,b.set(0,0,0),N=0,m=D,R=De}return}_e=_e||Y,Se=Se||se,Ge=Ge||re,(Y!==v||_e!==T)&&(n.blendEquationSeparate(Q[Y],Q[_e]),v=Y,T=_e),(se!==y||re!==S||Se!==M||Ge!==x)&&(n.blendFuncSeparate(Me[se],Me[re],Me[Se],Me[Ge]),y=se,S=re,M=Se,x=Ge),(ce.equals(b)===!1||Ke!==N)&&(n.blendColor(ce.r,ce.g,ce.b,Ke),b.copy(ce),N=Ke),m=D,R=!1}function Le(D,Y){D.side===Ii?Ve(n.CULL_FACE):Ae(n.CULL_FACE);let se=D.side===En;Y&&(se=!se),Ee(se),D.blending===fs&&D.transparent===!1?fe(la):fe(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),s.setFunc(D.depthFunc),s.setTest(D.depthTest),s.setMask(D.depthWrite),a.setMask(D.colorWrite);let re=D.stencilWrite;o.setTest(re),re&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),et(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Ae(n.SAMPLE_ALPHA_TO_COVERAGE):Ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(D){k!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),k=D)}function Ze(D){D!==Lx?(Ae(n.CULL_FACE),D!==W&&(D===bh?n.cullFace(n.BACK):D===Dx?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ve(n.CULL_FACE),W=D}function ze(D){D!==E&&(U&&n.lineWidth(D),E=D)}function et(D,Y,se){D?(Ae(n.POLYGON_OFFSET_FILL),(P!==Y||A!==se)&&(P=Y,A=se,s.getReversed()&&(Y=-Y,se=-se),n.polygonOffset(Y,se))):Ve(n.POLYGON_OFFSET_FILL)}function dt(D){D?Ae(n.SCISSOR_TEST):Ve(n.SCISSOR_TEST)}function q(D){D===void 0&&(D=n.TEXTURE0+B-1),H!==D&&(n.activeTexture(D),H=D)}function L(D,Y,se){se===void 0&&(H===null?se=n.TEXTURE0+B-1:se=H);let re=ne[se];re===void 0&&(re={type:void 0,texture:void 0},ne[se]=re),(re.type!==D||re.texture!==Y)&&(H!==se&&(n.activeTexture(se),H=se),n.bindTexture(D,Y||Oe[D]),re.type=D,re.texture=Y)}function oe(){let D=ne[H];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function te(){try{n.compressedTexImage2D(...arguments)}catch(D){Qe("WebGLState:",D)}}function Ie(){try{n.compressedTexImage3D(...arguments)}catch(D){Qe("WebGLState:",D)}}function ie(){try{n.texSubImage2D(...arguments)}catch(D){Qe("WebGLState:",D)}}function Re(){try{n.texSubImage3D(...arguments)}catch(D){Qe("WebGLState:",D)}}function Te(){try{n.compressedTexSubImage2D(...arguments)}catch(D){Qe("WebGLState:",D)}}function ve(){try{n.compressedTexSubImage3D(...arguments)}catch(D){Qe("WebGLState:",D)}}function I(){try{n.texStorage2D(...arguments)}catch(D){Qe("WebGLState:",D)}}function w(){try{n.texStorage3D(...arguments)}catch(D){Qe("WebGLState:",D)}}function X(){try{n.texImage2D(...arguments)}catch(D){Qe("WebGLState:",D)}}function ue(){try{n.texImage3D(...arguments)}catch(D){Qe("WebGLState:",D)}}function ae(D){return f[D]!==void 0?f[D]:n.getParameter(D)}function we(D,Y){f[D]!==Y&&(n.pixelStorei(D,Y),f[D]=Y)}function Pe(D){Z.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),Z.copy(D))}function ee(D){le.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),le.copy(D))}function z(D,Y){let se=l.get(Y);se===void 0&&(se=new WeakMap,l.set(Y,se));let re=se.get(D);re===void 0&&(re=n.getUniformBlockIndex(Y,D.name),n.uniformBlockBinding(Y,re,re),se.set(D,re))}function $(D,Y,se){let _e=l.get(Y).get(D);c[_e]!==se&&(n.bindBufferBase(n.UNIFORM_BUFFER,_e,se),c[_e]=se)}function he(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},H=null,ne={},d={},c={},h=new WeakMap,p=[],_=null,g=!1,m=null,v=null,y=null,S=null,T=null,M=null,x=null,b=new ut(0,0,0),N=0,R=!1,k=null,W=null,E=null,P=null,A=null,Z.set(0,0,n.canvas.width,n.canvas.height),le.set(0,0,n.canvas.width,n.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:Ae,disable:Ve,bindFramebuffer:st,getBoundFramebuffer:Xe,drawBuffers:$e,useProgram:lt,setBlending:fe,setMaterial:Le,setFlipSided:Ee,setCullFace:Ze,setLineWidth:ze,setPolygonOffset:et,setScissorTest:dt,activeTexture:q,bindTexture:L,unbindTexture:oe,compressedTexImage2D:te,compressedTexImage3D:Ie,texImage2D:X,texImage3D:ue,pixelStorei:we,getParameter:ae,updateUBOMapping:z,uniformBlockBinding:$,texStorage2D:I,texStorage3D:w,texSubImage2D:ie,texSubImage3D:Re,compressedTexSubImage2D:Te,compressedTexSubImage3D:ve,scissor:Pe,viewport:ee,reset:he}}function gE(n,e,t,i,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xe,u=new WeakMap,f=new Set,d,h=new WeakMap,p=new Set,_=new FinalizationRegistry(I=>p.delete(I)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,w){return g?new OffscreenCanvas(I,w):$a("canvas")}function v(I,w,X){let ue=1,ae=ve(I);if((ae.width>X||ae.height>X)&&(ue=X/Math.max(ae.width,ae.height)),ue<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let we=Math.floor(ue*ae.width),Pe=Math.floor(ue*ae.height);d===void 0&&(d=m(we,Pe));let ee=w?m(we,Pe):d;return ee.width=we,ee.height=Pe,ee.getContext("2d").drawImage(I,0,0,we,Pe),je("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+we+"x"+Pe+")."),ee}else return"data"in I&&je("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),I;return I}function y(I){return I.type===Ln&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function S(I){n.generateMipmap(I)}function T(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(I,w,X,ue,ae,we=!1){if(I!==null){if(n[I]!==void 0)return n[I];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Pe;ue&&(Pe=e.get("EXT_texture_norm16"),Pe||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=w;if(w===n.RED&&(X===n.FLOAT&&(ee=n.R32F),X===n.HALF_FLOAT&&(ee=n.R16F),X===n.UNSIGNED_BYTE&&(ee=n.R8),X===n.UNSIGNED_SHORT&&Pe&&(ee=Pe.R16_EXT),X===n.SHORT&&Pe&&(ee=Pe.R16_SNORM_EXT)),w===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.R8UI),X===n.UNSIGNED_SHORT&&(ee=n.R16UI),X===n.UNSIGNED_INT&&(ee=n.R32UI),X===n.BYTE&&(ee=n.R8I),X===n.SHORT&&(ee=n.R16I),X===n.INT&&(ee=n.R32I)),w===n.RG&&(X===n.FLOAT&&(ee=n.RG32F),X===n.HALF_FLOAT&&(ee=n.RG16F),X===n.UNSIGNED_BYTE&&(ee=n.RG8),X===n.UNSIGNED_SHORT&&Pe&&(ee=Pe.RG16_EXT),X===n.SHORT&&Pe&&(ee=Pe.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.RG8UI),X===n.UNSIGNED_SHORT&&(ee=n.RG16UI),X===n.UNSIGNED_INT&&(ee=n.RG32UI),X===n.BYTE&&(ee=n.RG8I),X===n.SHORT&&(ee=n.RG16I),X===n.INT&&(ee=n.RG32I)),w===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),X===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),X===n.UNSIGNED_INT&&(ee=n.RGB32UI),X===n.BYTE&&(ee=n.RGB8I),X===n.SHORT&&(ee=n.RGB16I),X===n.INT&&(ee=n.RGB32I)),w===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),X===n.UNSIGNED_INT&&(ee=n.RGBA32UI),X===n.BYTE&&(ee=n.RGBA8I),X===n.SHORT&&(ee=n.RGBA16I),X===n.INT&&(ee=n.RGBA32I)),w===n.RGB&&(X===n.UNSIGNED_SHORT&&Pe&&(ee=Pe.RGB16_EXT),X===n.SHORT&&Pe&&(ee=Pe.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),w===n.RGBA){let z=we?xo:xt.getTransfer(ae);X===n.FLOAT&&(ee=n.RGBA32F),X===n.HALF_FLOAT&&(ee=n.RGBA16F),X===n.UNSIGNED_BYTE&&(ee=z===It?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&Pe&&(ee=Pe.RGBA16_EXT),X===n.SHORT&&Pe&&(ee=Pe.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function x(I,w){let X;return I?w===null||w===ui||w===da?X=n.DEPTH24_STENCIL8:w===Ln?X=n.DEPTH32F_STENCIL8:w===hs&&(X=n.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ui||w===da?X=n.DEPTH_COMPONENT24:w===Ln?X=n.DEPTH_COMPONENT32F:w===hs&&(X=n.DEPTH_COMPONENT16),X}function b(I,w){return y(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ht&&I.minFilter!==An?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function N(I){let w=new WeakRef(I);i.get(I).__ref=w,p.add(w),_.register(I,w,w)}function R(I){let w=i.get(I).__ref;w!==void 0&&(p.delete(w),_.unregister(w))}function k(I){E(I.target)}function W(I){P(I.target)}function E(I){I.removeEventListener("dispose",k),R(I),B(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&f.delete(I)}function P(I){I.removeEventListener("dispose",W),R(I),O(I)}function A(){for(let I of p){let w=I.deref();w!==void 0&&(w.isRenderTarget===!0?P(w):E(w))}p.clear(),f.clear()}function B(I){let w=i.get(I);if(w.__webglInit===void 0)return;let X=I.source,ue=h.get(X);if(ue){let ae=ue[w.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&U(I),Object.keys(ue).length===0&&h.delete(X)}i.remove(I)}function U(I){let w=i.get(I);n.deleteTexture(w.__webglTexture);let X=I.source,ue=h.get(X);delete ue[w.__cacheKey],s.memory.textures--}function O(I){let w=i.get(I);w.__depthDisposeCallback&&w.__depthDisposeCallback();let X=I.depthTexture;if(X&&X.renderTarget===I&&E(X),I.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(w.__webglFramebuffer[ae]))for(let we=0;we<w.__webglFramebuffer[ae].length;we++)n.deleteFramebuffer(w.__webglFramebuffer[ae][we]);else n.deleteFramebuffer(w.__webglFramebuffer[ae]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[ae])}else{if(Array.isArray(w.__webglFramebuffer))for(let ae=0;ae<w.__webglFramebuffer.length;ae++)n.deleteFramebuffer(w.__webglFramebuffer[ae]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ae=0;ae<w.__webglColorRenderbuffer.length;ae++)w.__webglColorRenderbuffer[ae]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[ae]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ue=I.textures;for(let ae=0,we=ue.length;ae<we;ae++){let Pe=i.get(ue[ae]);Pe.__webglTexture&&(n.deleteTexture(Pe.__webglTexture),s.memory.textures--),i.remove(ue[ae])}i.remove(I)}let F=0;function H(){F=0}function ne(){return F}function ye(I){F=I}function pe(){let I=F;return I>=r.maxTextures&&je("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+r.maxTextures),F+=1,I}function Z(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.mipmapsAutoUpdate),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function le(I,w){let X=i.get(I);if(I.isVideoTexture&&Re(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&X.__version!==I.version){let ue=I.image;if(ue===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(X,I,w);return}}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+w)}function be(I,w){let X=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){fe(X,I,w);return}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+w)}function Oe(I,w){let X=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){fe(X,I,w);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+w)}function Ae(I,w){let X=i.get(I);if(I.version>0&&X.__version!==I.version){Le(X,I,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+w)}let Ve={[Vc]:n.REPEAT,[Ti]:n.CLAMP_TO_EDGE,[Gc]:n.MIRRORED_REPEAT},st={[Ht]:n.NEAREST,[_u]:n.NEAREST_MIPMAP_NEAREST,[Bh]:n.NEAREST_MIPMAP_LINEAR,[An]:n.LINEAR,[tv]:n.LINEAR_MIPMAP_NEAREST,[ua]:n.LINEAR_MIPMAP_LINEAR},Xe={[av]:n.NEVER,[Yh]:n.ALWAYS,[sv]:n.LESS,[qh]:n.LEQUAL,[ov]:n.EQUAL,[Xh]:n.GEQUAL,[lv]:n.GREATER,[cv]:n.NOTEQUAL};function $e(I,w){let X=w.magFilter,ue=w.minFilter;if(w.type===Ln&&w.format!==Ci&&w.format!==Di&&e.has("OES_texture_float_linear")===!1&&((X!==Ht||ue!==Ht&&ue!==_u)&&Ei("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Ht,ue=ue!==Ht&&ue!==An&&w.mipmaps.length>0?_u:Ht),n.texParameteri(I,n.TEXTURE_WRAP_S,Ve[w.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Ve[w.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Ve[w.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,st[X]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,st[ue]),w.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Xe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ht||w.minFilter!==Bh&&w.minFilter!==ua||w.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let ae=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function lt(I,w){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",k),N(w));let ue=w.source,ae=h.get(ue);ae===void 0&&(ae={},h.set(ue,ae));let we=Z(w);if(we!==I.__cacheKey){ae[we]===void 0&&(ae[we]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,X=!0),ae[we].usedTimes++;let Pe=ae[I.__cacheKey];Pe!==void 0&&(ae[I.__cacheKey].usedTimes--,Pe.usedTimes===0&&U(w)),I.__cacheKey=we,I.__webglTexture=ae[we].texture}return X}function Q(I,w,X){return Math.floor(Math.floor(I/X)/w)}function Me(I,w,X,ue){let we=I.updateRanges;if(we.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,X,ue,w.data);else{we.sort((he,D)=>he.start-D.start);let Pe=0;for(let he=1;he<we.length;he++){let D=we[Pe],Y=we[he],se=D.start+D.count,re=Q(Y.start,w.width,4),_e=Q(D.start,w.width,4);Y.start<=se+1&&re===_e&&Q(Y.start+Y.count-1,w.width,4)===re?D.count=Math.max(D.count,Y.start+Y.count-D.start):(++Pe,we[Pe]=Y)}we.length=Pe+1;let ee=t.getParameter(n.UNPACK_ROW_LENGTH),z=t.getParameter(n.UNPACK_SKIP_PIXELS),$=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let he=0,D=we.length;he<D;he++){let Y=we[he],se=Math.floor(Y.start/4),re=Math.ceil(Y.count/4),_e=se%w.width,Se=Math.floor(se/w.width),Ge=re,ce=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(n.UNPACK_SKIP_ROWS,Se),t.texSubImage2D(n.TEXTURE_2D,0,_e,Se,Ge,ce,X,ue,w.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ee),t.pixelStorei(n.UNPACK_SKIP_PIXELS,z),t.pixelStorei(n.UNPACK_SKIP_ROWS,$)}}function fe(I,w,X){let ue=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ue=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ue=n.TEXTURE_3D);let ae=lt(I,w),we=w.source;t.bindTexture(ue,I.__webglTexture,n.TEXTURE0+X);let Pe=i.get(we);if(we.version!==Pe.__version||ae===!0){if(t.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ce=xt.getPrimaries(xt.workingColorSpace),Ke=w.colorSpace===sr?null:xt.getPrimaries(w.colorSpace),De=w.colorSpace===sr||ce===Ke?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let z=v(w.image,!1,r.maxTextureSize);z=Te(w,z);let $=a.convert(w.format,w.colorSpace),he=a.convert(w.type),D=M(w.internalFormat,$,he,w.normalized,w.colorSpace,w.isVideoTexture);$e(ue,w);let Y,se=w.mipmaps,re=w.isVideoTexture!==!0,_e=Pe.__version===void 0||ae===!0,Se=we.dataReady,Ge=b(w,z);if(w.isDepthTexture)D=x(w.format===Di,w.type),_e&&(re?t.texStorage2D(n.TEXTURE_2D,1,D,z.width,z.height):t.texImage2D(n.TEXTURE_2D,0,D,z.width,z.height,0,$,he,null));else if(w.isDataTexture)if(se.length>0){re&&_e&&t.texStorage2D(n.TEXTURE_2D,Ge,D,se[0].width,se[0].height);for(let ce=0,Ke=se.length;ce<Ke;ce++)Y=se[ce],re?Se&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Y.width,Y.height,$,he,Y.data):t.texImage2D(n.TEXTURE_2D,ce,D,Y.width,Y.height,0,$,he,Y.data);w.generateMipmaps=!1}else re?(_e&&t.texStorage2D(n.TEXTURE_2D,Ge,D,z.width,z.height),Se&&Me(w,z,$,he)):t.texImage2D(n.TEXTURE_2D,0,D,z.width,z.height,0,$,he,z.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){re&&_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ge,D,se[0].width,se[0].height,z.depth);for(let ce=0,Ke=se.length;ce<Ke;ce++)if(Y=se[ce],w.format!==fi)if($!==null)if(re){if(Se)if(w.layerUpdates.size>0){let De=np(Y.width,Y.height,w.format,w.type);for(let ge of w.layerUpdates){let qe=Y.data.subarray(ge*De/Y.data.BYTES_PER_ELEMENT,(ge+1)*De/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,ge,Y.width,Y.height,1,$,qe)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Y.width,Y.height,z.depth,$,Y.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,D,Y.width,Y.height,z.depth,0,Y.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?Se&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Y.width,Y.height,z.depth,$,he,Y.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,D,Y.width,Y.height,z.depth,0,$,he,Y.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{re&&_e&&t.texStorage2D(n.TEXTURE_2D,Ge,D,se[0].width,se[0].height);for(let ce=0,Ke=se.length;ce<Ke;ce++)Y=se[ce],w.format!==fi?$!==null?re?Se&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,Y.width,Y.height,$,Y.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,D,Y.width,Y.height,0,Y.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?Se&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Y.width,Y.height,$,he,Y.data):t.texImage2D(n.TEXTURE_2D,ce,D,Y.width,Y.height,0,$,he,Y.data)}else if(w.isDataArrayTexture)if(re){if(_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ge,D,z.width,z.height,z.depth),Se)if(w.layerUpdates.size>0){let ce=np(z.width,z.height,w.format,w.type);for(let Ke of w.layerUpdates){let De=z.data.subarray(Ke*ce/z.data.BYTES_PER_ELEMENT,(Ke+1)*ce/z.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ke,z.width,z.height,1,$,he,De)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,z.width,z.height,z.depth,$,he,z.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,D,z.width,z.height,z.depth,0,$,he,z.data);else if(w.isData3DTexture)re?(_e&&t.texStorage3D(n.TEXTURE_3D,Ge,D,z.width,z.height,z.depth),Se&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,z.width,z.height,z.depth,$,he,z.data)):t.texImage3D(n.TEXTURE_3D,0,D,z.width,z.height,z.depth,0,$,he,z.data);else if(w.isFramebufferTexture){if(_e)if(re)t.texStorage2D(n.TEXTURE_2D,Ge,D,z.width,z.height);else{let ce=z.width,Ke=z.height;for(let De=0;De<Ge;De++)t.texImage2D(n.TEXTURE_2D,De,D,ce,Ke,0,$,he,null),ce>>=1,Ke>>=1}}else if(w.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ce=n.canvas;if(ce.getAttribute("content")!=="drawable"&&ce.setAttribute("content","drawable"),z.hasAttribute("drawable")||z.setAttribute("drawable",""),z.parentNode!==ce){ce.appendChild(z),f.add(w),ce.onpaint=qe=>{let it=qe.changedElements;for(let wt of f)it.includes(wt.image)&&(wt.needsUpdate=!0)},ce.requestPaint();return}let Ke;try{Ke=ce.getElementImageDefaultSize(z)}catch(qe){if(qe.name!=="InvalidStateError")throw qe;ce.requestPaint();return}let De=Math.ceil(Ke.width),ge=Math.ceil(Ke.height);if(De===0||ge===0)return;(_e||I.__width!==De||I.__height!==ge)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,De,ge,0,n.RGBA,n.UNSIGNED_BYTE,null),I.__width=De,I.__height=ge),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,z,{width:De,height:ge}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(se.length>0){if(re&&_e){let ce=ve(se[0]);t.texStorage2D(n.TEXTURE_2D,Ge,D,ce.width,ce.height)}for(let ce=0,Ke=se.length;ce<Ke;ce++)Y=se[ce],re?Se&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,$,he,Y):t.texImage2D(n.TEXTURE_2D,ce,D,$,he,Y);w.generateMipmaps=!1}else if(re){if(_e){let ce=ve(z);t.texStorage2D(n.TEXTURE_2D,Ge,D,ce.width,ce.height)}Se&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,$,he,z)}else t.texImage2D(n.TEXTURE_2D,0,D,$,he,z);y(w)&&w.mipmapsAutoUpdate===!0&&S(ue),Pe.__version=we.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function Le(I,w,X){if(w.image.length!==6)return;let ue=lt(I,w),ae=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+X);let we=i.get(ae);if(ae.version!==we.__version||ue===!0){t.activeTexture(n.TEXTURE0+X);let Pe=xt.getPrimaries(xt.workingColorSpace),ee=w.colorSpace===sr?null:xt.getPrimaries(w.colorSpace),z=w.colorSpace===sr||Pe===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,z);let $=w.isCompressedTexture||w.image[0].isCompressedTexture,he=w.image[0]&&w.image[0].isDataTexture,D=[];for(let ge=0;ge<6;ge++)!$&&!he?D[ge]=v(w.image[ge],!0,r.maxCubemapSize):D[ge]=he?w.image[ge].image:w.image[ge],D[ge]=Te(w,D[ge]);let Y=D[0],se=a.convert(w.format,w.colorSpace),re=a.convert(w.type),_e=M(w.internalFormat,se,re,w.normalized,w.colorSpace),Se=w.isVideoTexture!==!0,Ge=we.__version===void 0||ue===!0,ce=ae.dataReady,Ke=b(w,Y);$e(n.TEXTURE_CUBE_MAP,w);let De;if(w.isDepthTexture){if(_e=x(w.format===Di,w.type),Ge)if(Se)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,_e,Y.width,Y.height);else for(let ge=0;ge<6;ge++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,_e,Y.width,Y.height,0,se,re,null)}else if($){Se&&Ge&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ke,_e,Y.width,Y.height);for(let ge=0;ge<6;ge++){De=D[ge].mipmaps;for(let qe=0;qe<De.length;qe++){let it=De[qe];w.format!==fi?se!==null?Se?ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,qe,0,0,it.width,it.height,se,it.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,qe,_e,it.width,it.height,0,it.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,qe,0,0,it.width,it.height,se,re,it.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,qe,_e,it.width,it.height,0,se,re,it.data)}}}else{if(De=w.mipmaps,Se&&Ge){De.length>0&&Ke++;let ge=ve(D[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ke,_e,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(he){Se?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,D[ge].width,D[ge].height,se,re,D[ge].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,_e,D[ge].width,D[ge].height,0,se,re,D[ge].data);for(let qe=0;qe<De.length;qe++){let wt=De[qe].image[ge].image;Se?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,qe+1,0,0,wt.width,wt.height,se,re,wt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,qe+1,_e,wt.width,wt.height,0,se,re,wt.data)}}else{Se?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,se,re,D[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,_e,se,re,D[ge]);for(let qe=0;qe<De.length;qe++){let it=De[qe];Se?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,qe+1,0,0,se,re,it.image[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,qe+1,_e,se,re,it.image[ge])}}}y(w)&&w.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),we.__version=ae.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function Ee(I,w,X,ue,ae,we){let Pe=a.convert(X.format,X.colorSpace),ee=a.convert(X.type),z=M(X.internalFormat,Pe,ee,X.normalized,X.colorSpace),$=i.get(w),he=i.get(X);if(he.__renderTarget=w,!$.__hasExternalTextures){let D=Math.max(1,w.width>>we),Y=Math.max(1,w.height>>we);ae===n.TEXTURE_3D||ae===n.TEXTURE_2D_ARRAY?t.texImage3D(ae,we,z,D,Y,w.depth,0,Pe,ee,null):t.texImage2D(ae,we,z,D,Y,0,Pe,ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),ie(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,ae,he.__webglTexture,0,Ie(w)):(ae===n.TEXTURE_2D||ae>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ue,ae,he.__webglTexture,we),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ze(I,w,X){if(n.bindRenderbuffer(n.RENDERBUFFER,I),w.depthBuffer){let ue=w.depthTexture,ae=ue&&ue.isDepthTexture?ue.type:null,we=x(w.stencilBuffer,ae),Pe=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ie(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie(w),we,w.width,w.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie(w),we,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,we,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,I)}else{let ue=w.textures;for(let ae=0;ae<ue.length;ae++){let we=ue[ae],Pe=a.convert(we.format,we.colorSpace),ee=a.convert(we.type),z=M(we.internalFormat,Pe,ee,we.normalized,we.colorSpace);ie(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie(w),z,w.width,w.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie(w),z,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,z,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ze(I,w,X){let ue=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=i.get(w.depthTexture);ae.__renderTarget=w;let we=ue?w.depthTexture.image[0]:w.depthTexture.image;(!ae.__webglTexture||we.width!==w.width||we.height!==w.height)&&(we.width=w.width,we.height=w.height,w.depthTexture.needsUpdate=!0),ue?Ae(w.depthTexture,0):le(w.depthTexture,0);let Pe=ae.__webglTexture,ee=Ie(w),z=ue?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,$=w.depthTexture.format===Di?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===Ci)ie(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,z,Pe,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,$,z,Pe,0);else if(w.depthTexture.format===Di)ie(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,z,Pe,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,$,z,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function et(I){let w=i.get(I),X=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let ue=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ue){let ae=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ue.removeEventListener("dispose",ae)};ue.addEventListener("dispose",ae),w.__depthDisposeCallback=ae}w.__boundDepthTexture=ue}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if(X)for(let ue=0;ue<6;ue++)ze(w.__webglFramebuffer[ue],I,ue);else I.texture.mipmaps.length>0?ze(w.__webglFramebuffer[0],I,0):ze(w.__webglFramebuffer,I,0);else if(X){w.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[ue]),w.__webglDepthbuffer[ue]===void 0)w.__webglDepthbuffer[ue]=n.createRenderbuffer(),Ze(w.__webglDepthbuffer[ue],I,!1);else{let ae=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=w.__webglDepthbuffer[ue];n.bindRenderbuffer(n.RENDERBUFFER,we),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,we)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Ze(w.__webglDepthbuffer,I,!1);else{let ae=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,we),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,we)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function dt(I,w,X){let ue=i.get(I);w!==void 0&&Ee(ue.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&et(I)}function q(I){let w=I.texture,X=i.get(I),ue=i.get(w);I.addEventListener("dispose",W),N(I);let ae=I.textures,we=I.isWebGLCubeRenderTarget===!0,Pe=ae.length>1;if(Pe||(ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture()),ue.__version=w.version,s.memory.textures++),we){X.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(w.mipmaps.length>0){X.__webglFramebuffer[ee]=[];for(let z=0;z<w.mipmaps.length;z++)X.__webglFramebuffer[ee][z]=n.createFramebuffer()}else X.__webglFramebuffer[ee]=n.createFramebuffer()}else{if(w.mipmaps.length>0){X.__webglFramebuffer=[];for(let ee=0;ee<w.mipmaps.length;ee++)X.__webglFramebuffer[ee]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(Pe)for(let ee=0,z=ae.length;ee<z;ee++){let $=i.get(ae[ee]);$.__webglTexture===void 0&&($.__webglTexture=n.createTexture(),s.memory.textures++)}if(I.samples>0&&ie(I)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ee=0;ee<ae.length;ee++){let z=ae[ee];X.__webglColorRenderbuffer[ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[ee]);let $=a.convert(z.format,z.colorSpace),he=a.convert(z.type),D=M(z.internalFormat,$,he,z.normalized,z.colorSpace,I.isXRRenderTarget===!0),Y=Ie(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Y,D,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,X.__webglColorRenderbuffer[ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),Ze(X.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(we){t.bindTexture(n.TEXTURE_CUBE_MAP,ue.__webglTexture),$e(n.TEXTURE_CUBE_MAP,w);for(let ee=0;ee<6;ee++)if(w.mipmaps.length>0)for(let z=0;z<w.mipmaps.length;z++)Ee(X.__webglFramebuffer[ee][z],I,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,z);else Ee(X.__webglFramebuffer[ee],I,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);y(w)?S(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Pe){for(let ee=0,z=ae.length;ee<z;ee++){let $=ae[ee],he=i.get($),D=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(D=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(D,he.__webglTexture),$e(D,$),Ee(X.__webglFramebuffer,I,$,n.COLOR_ATTACHMENT0+ee,D,0),y($)&&S(D)}t.unbindTexture()}else{let ee=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ee=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,ue.__webglTexture),$e(ee,w),w.mipmaps.length>0)for(let z=0;z<w.mipmaps.length;z++)Ee(X.__webglFramebuffer[z],I,w,n.COLOR_ATTACHMENT0,ee,z);else Ee(X.__webglFramebuffer,I,w,n.COLOR_ATTACHMENT0,ee,0);y(w)?S(ee):w.mipmaps.length>0&&n.texParameteri(ee,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&et(I)}function L(I){let w=I.textures;for(let X=0,ue=w.length;X<ue;X++){let ae=w[X];if(y(ae)&&ae.mipmapsAutoUpdate===!0){let we=T(I),Pe=i.get(ae).__webglTexture;t.bindTexture(we,Pe),S(we),t.unbindTexture()}}}let oe=[];function te(I){if(I.samples>0){if(ie(I)===!1){let w=I.textures,X=I.width,ue=I.height,ae=n.COLOR_BUFFER_BIT,we=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=i.get(I),ee=w.length>1;if(ee)for(let $=0;$<w.length;$++)t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let $=0;$<w.length;$++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ae|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ae|=n.STENCIL_BUFFER_BIT)),ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[$]);let he=i.get(w[$]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,he,0)}n.blitFramebuffer(0,0,X,ue,0,0,X,ue,ae,n.NEAREST),c===!0&&(oe.length=0,oe.push(n.COLOR_ATTACHMENT0+$),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&oe.push(we),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,oe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ee)for(let $=0;$<w.length;$++){t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[$]);let he=i.get(w[$]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.TEXTURE_2D,he,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let w=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Ie(I){return Math.min(r.maxSamples,I.samples)}function ie(I){let w=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Re(I){let w=s.render.frame;u.get(I)!==w&&(u.set(I,w),I.update())}function Te(I,w){let X=I.colorSpace,ue=I.format,ae=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==go&&X!==sr&&(xt.getTransfer(X)===It?(ue!==fi||ae!==In)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",X)),w}function ve(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=pe,this.resetTextureUnits=H,this.getTextureUnits=ne,this.setTextureUnits=ye,this.setTexture2D=le,this.setTexture2DArray=be,this.setTexture3D=Oe,this.setTextureCube=Ae,this.rebindTextures=dt,this.setupRenderTarget=q,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=ie,this.dispose=A}function xE(n,e){function t(i,r=sr){let a,s=xt.getTransfer(r);if(i===In)return n.UNSIGNED_BYTE;if(i===bu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Mu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===zh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Vh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Fh)return n.BYTE;if(i===Oh)return n.SHORT;if(i===hs)return n.UNSIGNED_SHORT;if(i===Su)return n.INT;if(i===ui)return n.UNSIGNED_INT;if(i===Ln)return n.FLOAT;if(i===di)return n.HALF_FLOAT;if(i===Gh)return n.ALPHA;if(i===Hh)return n.RGB;if(i===fi)return n.RGBA;if(i===Ci)return n.DEPTH_COMPONENT;if(i===Di)return n.DEPTH_STENCIL;if(i===Wh)return n.RED;if(i===wu)return n.RED_INTEGER;if(i===Pr)return n.RG;if(i===Au)return n.RG_INTEGER;if(i===Tu)return n.RGBA_INTEGER;if(i===jo||i===$o||i===Ko||i===Qo)if(s===It)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===jo)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===$o)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ko)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Qo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===jo)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===$o)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ko)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Qo)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Eu||i===Cu||i===Ru||i===Pu)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Eu)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Cu)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ru)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Pu)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Iu||i===Lu||i===Du||i===Nu||i===ku||i===el||i===Uu)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Iu||i===Lu)return s===It?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Du)return s===It?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===Nu)return a.COMPRESSED_R11_EAC;if(i===ku)return a.COMPRESSED_SIGNED_R11_EAC;if(i===el)return a.COMPRESSED_RG11_EAC;if(i===Uu)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Bu||i===Fu||i===Ou||i===zu||i===Vu||i===Gu||i===Hu||i===Wu||i===qu||i===Xu||i===Yu||i===Zu||i===Ju||i===ju)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Bu)return s===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fu)return s===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ou)return s===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===zu)return s===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Vu)return s===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gu)return s===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Hu)return s===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Wu)return s===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===qu)return s===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xu)return s===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Yu)return s===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zu)return s===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ju)return s===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ju)return s===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$u||i===Ku||i===Qu)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===$u)return s===It?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ku)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Qu)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ed||i===td||i===tl||i===nd)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===ed)return a.COMPRESSED_RED_RGTC1_EXT;if(i===td)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===tl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===nd)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===da?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function SE(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Qh(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,v,y,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?a(g,m):m.isMeshLambertMaterial?(a(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(a(g,m),f(g,m)):m.isMeshPhongMaterial?(a(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(a(g,m),d(g,m),m.isMeshPhysicalMaterial&&h(g,m,S)):m.isMeshMatcapMaterial?(a(g,m),p(g,m)):m.isMeshDepthMaterial?a(g,m):m.isMeshDistanceMaterial?(a(g,m),_(g,m)):m.isMeshNormalMaterial?a(g,m):m.isLineBasicMaterial?(s(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,v,y):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===En&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===En&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=e.get(m),y=v.envMap,S=v.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(_E.makeRotationFromEuler(S)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ny),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function s(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,v,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=y*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function h(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===En&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function bE(n,e,t,i){let r={},a={};function s(v,y){let S=y.program;i.uniformBlockBinding(v,S,r[v.id])}function o(v,y){let S=r[v.id];S===void 0&&(p(v),S=c(v),r[v.id]=S,v.addEventListener("dispose",g));let T=y.program;i.updateUBOMapping(v,T);let M=e.render.frame;a[v.id]!==M&&(l(v),a[v.id]=M)}function c(v){let y=n.createBuffer(),S=v.__size,T=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,S,T),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function l(v){let y=r[v.id],S=v.uniforms,T=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let M=0,x=S.length;M<x;M++){let b=S[M];if(Array.isArray(b))for(let N=0,R=b.length;N<R;N++)u(b[N],M,N,T);else u(b,M,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,y,S,T){if(d(v,y,S,T)===!0){let M=v.__offset,x=v.value;if(Array.isArray(x)){let b=0;for(let N=0;N<x.length;N++){let R=x[N],k=_(R,!0);f(R,v.__data,b),b+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,v.__data)}}function f(v,y,S){typeof v=="number"||typeof v=="boolean"?y[S]=v:v.isMatrix3?(y[S]=v.elements[0],y[S+1]=v.elements[1],y[S+2]=v.elements[2],y[S+3]=0,y[S+4]=v.elements[3],y[S+5]=v.elements[4],y[S+6]=v.elements[5],y[S+7]=0,y[S+8]=v.elements[6],y[S+9]=v.elements[7],y[S+10]=v.elements[8],y[S+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-S),S):v.toArray(y,S)}function d(v,y,S,T){let M=v.value,x=y+"_"+S;if(Array.isArray(M)){T[x]===void 0&&(T[x]=[]);let b=T[x],N=!1;for(let R=0;R<M.length;R++)h(M[R],b,R)===!0&&(N=!0);return N}return h(M,T,x)}function h(v,y,S){if(y[S]===void 0)return typeof v=="number"||typeof v=="boolean"?y[S]=v:ArrayBuffer.isView(v)?y[S]=v.slice():y[S]=v.clone(),!0;{let T=y[S];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return y[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function p(v){let y=v.uniforms,S=0,T=16;for(let x=0,b=y.length;x<b;x++){let N=Array.isArray(y[x])?y[x]:[y[x]];for(let R=0,k=N.length;R<k;R++){let W=N[R],E=Array.isArray(W.value)?W.value:[W.value],P=Array.isArray(y[x])||Array.isArray(W.value),A=S;for(let U=0,O=E.length;U<O;U++){let F=E[U],H=_(F,P),ne=S%T,ye=ne%H.boundary,pe=ne+ye;S+=ye,pe!==0&&T-pe<H.storage&&(S+=T-pe),U===0&&(A=S),S+=H.storage}let B=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new B((S-A)/Float32Array.BYTES_PER_ELEMENT),W.__offset=A}}let M=S%T;return M>0&&(S+=T-M),v.__size=S,v.__cache={},this}function _(v,y){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):je("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(v){let y=v.target;y.removeEventListener("dispose",g),n.deleteBuffer(r[y.id]),delete r[y.id],delete a[y.id]}function m(){for(let v in r)n.deleteBuffer(r[v]);r={},a={}}return{bind:s,update:o,dispose:m}}function wE(){return Ni===null&&(Ni=new Yc(ME,16,16,Pr,di),Ni.name="DFG_LUT",Ni.minFilter=An,Ni.magFilter=An,Ni.wrapS=Ti,Ni.wrapT=Ti,Ni.generateMipmaps=!1,Ni.needsUpdate=!0),Ni}var FM,OM,zM,VM,GM,HM,WM,qM,XM,YM,ZM,JM,jM,$M,KM,QM,ew,tw,nw,iw,rw,aw,sw,ow,lw,cw,uw,dw,fw,hw,pw,mw,gw,xw,vw,yw,_w,Sw,bw,Mw,ww,Aw,Tw,Ew,Cw,Rw,Pw,Iw,Lw,Dw,Nw,kw,Uw,Bw,Fw,Ow,zw,Vw,Gw,Hw,Ww,qw,Xw,Yw,Zw,Jw,jw,$w,Kw,Qw,eA,tA,nA,iA,rA,aA,sA,oA,lA,cA,uA,dA,fA,hA,pA,mA,gA,xA,vA,yA,_A,SA,bA,MA,wA,AA,TA,EA,CA,RA,PA,IA,LA,DA,NA,kA,UA,BA,FA,OA,zA,VA,GA,HA,WA,qA,XA,YA,ZA,JA,jA,$A,KA,QA,eT,tT,nT,iT,rT,aT,sT,oT,lT,cT,uT,dT,fT,hT,pT,mT,gT,ft,al,od,xT,Ev,vT,sp,Be,ki,ad,_T,Yv,Cv,TT,ET,Zv,Jv,CT,RT,PT,cd,VT,jv,$v,Kv,Qv,ey,ty,Rv,Pv,Iv,Lv,Dv,op,lp,cp,rp,ps,P2,I2,Uv,k2,sd,V2,H2,q2,Y2,J2,K2,dp,fp,sE,uE,dE,fE,hE,qv,il,ap,vE,yE,hp,pp,_E,ny,ME,Ni,ms,sl=me(()=>{ip();ip();FM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,OM=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,zM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,VM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,GM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,HM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,WM=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,qM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,XM=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,YM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ZM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,JM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jM=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,$M=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,KM=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,QM=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ew=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,iw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,aw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,ow=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,lw=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,cw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,uw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hw="gl_FragColor = linearToOutputTexel( gl_FragColor );",pw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mw=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,gw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xw=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,vw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yw=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,_w=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ww=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Aw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ew=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cw=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Rw=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Pw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Iw=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dw=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nw=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,kw=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Uw=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Bw=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Fw=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ow=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,zw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ww=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Yw=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$w=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qw=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,eA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,nA=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,iA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,aA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,sA=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,oA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,uA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fA=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,hA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yA=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,_A=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,SA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,bA=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,MA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wA=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,AA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,TA=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,EA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,CA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,RA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,PA=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,IA=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,LA=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,DA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,NA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,kA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,UA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,BA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,FA=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zA=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,VA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,GA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,WA=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,qA=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,XA=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,YA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ZA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,JA=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,jA=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$A=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,KA=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,QA=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,eT=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tT=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,nT=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,iT=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,rT=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,aT=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sT=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,oT=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,lT=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cT=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,uT=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dT=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,fT=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,hT=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pT=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,mT=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,gT=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ft={alphahash_fragment:FM,alphahash_pars_fragment:OM,alphamap_fragment:zM,alphamap_pars_fragment:VM,alphatest_fragment:GM,alphatest_pars_fragment:HM,aomap_fragment:WM,aomap_pars_fragment:qM,batching_pars_vertex:XM,batching_vertex:YM,begin_vertex:ZM,beginnormal_vertex:JM,bsdfs:jM,iridescence_fragment:$M,bumpmap_pars_fragment:KM,clipping_planes_fragment:QM,clipping_planes_pars_fragment:ew,clipping_planes_pars_vertex:tw,clipping_planes_vertex:nw,color_fragment:iw,color_pars_fragment:rw,color_pars_vertex:aw,color_vertex:sw,common:ow,defaultnormal_vertex:lw,displacementmap_pars_vertex:cw,displacementmap_vertex:uw,emissivemap_fragment:dw,emissivemap_pars_fragment:fw,colorspace_fragment:hw,colorspace_pars_fragment:pw,envmap_fragment:mw,envmap_common_pars_fragment:gw,envmap_pars_fragment:xw,envmap_pars_vertex:vw,envmap_physical_pars_fragment:Rw,envmap_vertex:yw,fog_vertex:_w,fog_pars_vertex:Sw,fog_fragment:bw,fog_pars_fragment:Mw,gradientmap_pars_fragment:ww,lightmap_pars_fragment:Aw,lights_lambert_fragment:Tw,lights_lambert_pars_fragment:Ew,lights_pars_begin:Cw,lights_toon_fragment:Pw,lights_toon_pars_fragment:Iw,lights_phong_fragment:Lw,lights_phong_pars_fragment:Dw,lights_physical_fragment:Nw,lights_physical_pars_fragment:kw,lights_fragment_begin:Uw,lights_fragment_maps:Bw,lights_fragment_end:Fw,lightprobes_pars_fragment:Ow,logdepthbuf_fragment:zw,logdepthbuf_pars_fragment:Vw,logdepthbuf_pars_vertex:Gw,logdepthbuf_vertex:Hw,map_fragment:Ww,map_pars_fragment:qw,map_particle_fragment:Xw,map_particle_pars_fragment:Yw,metalnessmap_fragment:Zw,metalnessmap_pars_fragment:Jw,morphinstance_vertex:jw,morphcolor_vertex:$w,morphnormal_vertex:Kw,morphtarget_pars_vertex:Qw,morphtarget_vertex:eA,normal_fragment_begin:tA,normal_fragment_maps:nA,normal_pars_fragment:iA,normal_pars_vertex:rA,normal_vertex:aA,normalmap_pars_fragment:sA,clearcoat_normal_fragment_begin:oA,clearcoat_normal_fragment_maps:lA,clearcoat_pars_fragment:cA,iridescence_pars_fragment:uA,opaque_fragment:dA,packing:fA,premultiplied_alpha_fragment:hA,project_vertex:pA,dithering_fragment:mA,dithering_pars_fragment:gA,roughnessmap_fragment:xA,roughnessmap_pars_fragment:vA,shadowmap_pars_fragment:yA,shadowmap_pars_vertex:_A,shadowmap_vertex:SA,shadowmask_pars_fragment:bA,skinbase_vertex:MA,skinning_pars_vertex:wA,skinning_vertex:AA,skinnormal_vertex:TA,specularmap_fragment:EA,specularmap_pars_fragment:CA,tonemapping_fragment:RA,tonemapping_pars_fragment:PA,transmission_fragment:IA,transmission_pars_fragment:LA,uv_pars_fragment:DA,uv_pars_vertex:NA,uv_vertex:kA,worldpos_vertex:UA,background_vert:BA,background_frag:FA,backgroundCube_vert:OA,backgroundCube_frag:zA,cube_vert:VA,cube_frag:GA,depth_vert:HA,depth_frag:WA,distance_vert:qA,distance_frag:XA,equirect_vert:YA,equirect_frag:ZA,linedashed_vert:JA,linedashed_frag:jA,meshbasic_vert:$A,meshbasic_frag:KA,meshlambert_vert:QA,meshlambert_frag:eT,meshmatcap_vert:tT,meshmatcap_frag:nT,meshnormal_vert:iT,meshnormal_frag:rT,meshphong_vert:aT,meshphong_frag:sT,meshphysical_vert:oT,meshphysical_frag:lT,meshtoon_vert:cT,meshtoon_frag:uT,points_vert:dT,points_frag:fT,shadow_vert:hT,shadow_frag:pT,sprite_vert:mT,sprite_frag:gT},al=class extends zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Mo(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Ri(5,5,5),a=new Kn({name:"CubemapFromEquirect",uniforms:ha(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:En,blending:la});a.uniforms.tEquirect.value=t;let s=new mn(r,a),o=t.minFilter;return t.minFilter===ua&&(t.minFilter=An),new cs(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}},od=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new cs(1,10,null),this._boxMesh=new mn(new Ri(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===ar||e.mapping===Rr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tv(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Av(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tv(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Av(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};xT=256,Ev=256,vT=512,sp=class{constructor(e){this._cubeMapGenerator=new od(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,a=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,s=Math.min(Math.max(nl(6/a),16),xT),o=Math.min(2*s,Ev),c=2/o,l=2/s,u=Math.max(Math.sqrt(Math.max(a*a-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==s&&(i.dispose(),i=null),i===null&&(i=ld(s,!1,!1),i.texture.minFilter=An);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=yT());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(f.width/o),d.sourceSize.value=o,d.radius.value=s>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===ar||e.mapping===Rr?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(nl(r),Ev),vT);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ld(a,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};Be={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},ki={basic:{uniforms:gn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:gn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new ut(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:gn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:gn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:gn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new ut(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:gn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:gn([Be.points,Be.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:gn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:gn([Be.common,Be.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:gn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:gn([Be.sprite,Be.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:gn([Be.common,Be.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:gn([Be.lights,Be.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};ki.physical={uniforms:gn([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};ad={r:0,b:0,g:0},_T=new Ft,Yv=new rt;Yv.set(-1,0,0,0,1,0,0,0,1);Cv=256,TT=3,ET=20,Zv=256,Jv=16,CT=3,RT=new V,PT=new ut,cd=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new od(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,a={}){let{size:s=256,position:o=RT}=a,c=this._renderer;this._setSize(s);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,d=c.autoClearColor,h=c.autoClearDepth,p=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(PT));let g=new cs(i,r,u);return g.position.copy(o),g.update(c,e),c.autoClear=f,c.autoClearColor=d,c.autoClearDepth=h,c.autoClearStencil=p,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cv,nl(e))}_fromTexture(e,t){e.mapping===ar||e.mapping===Rr?this._setSize(e.image.length===0?Cv:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=ld(e,!1,!1),i=Math.log2(e)-TT;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ld(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=IT(),this._integrationMaterial=LT());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Jv);for(let s=0;s<=i;s++){let o=n.lodToRoughness(s,i);if(s>i-CT)a.roughness.value=o,this._cubeMapGenerator.render(e,s,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Zv*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=c,this._cubeMapGenerator.render(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=DT());let i=this._blurMaterial,r=i.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(a,0,i)}};VT={[Rh]:"LINEAR_TONE_MAPPING",[Ph]:"REINHARD_TONE_MAPPING",[Ih]:"CINEON_TONE_MAPPING",[Lh]:"ACES_FILMIC_TONE_MAPPING",[Nh]:"AGX_TONE_MAPPING",[kh]:"NEUTRAL_TONE_MAPPING",[Dh]:"CUSTOM_TONE_MAPPING"};jv=new pn,$v=new rr(1,1),Kv=new wo(1),Qv=new vo,ey=new Xc,ty=new Mo,Rv=[],Pv=[],Iv=new Float32Array(16),Lv=new Float32Array(9),Dv=new Float32Array(4);op=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=l2(t.type)}},lp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=C2(t.type)}},cp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},rp=/(\w+)(\])?(\[|\.)?/g;ps=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let o=e.getActiveUniform(t,s),c=e.getUniformLocation(t,o.name);R2(o,c,this)}let r=[],a=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};P2=37297,I2=0;Uv=new rt;k2={[Rh]:"Linear",[Ph]:"Reinhard",[Ih]:"Cineon",[Lh]:"ACESFilmic",[Nh]:"AgX",[kh]:"Neutral",[Dh]:"Custom"};sd=new V;V2=/^[ \t]*#include +<([\w\d./]+)>/gm;H2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;q2={[oa]:"SHADOWMAP_TYPE_PCF",[ds]:"SHADOWMAP_TYPE_VSM"};Y2={[Rr]:"ENVMAP_MODE_REFRACTION"};J2={[Ch]:"ENVMAP_BLENDING_MULTIPLY",[Qx]:"ENVMAP_BLENDING_MIX",[ev]:"ENVMAP_BLENDING_ADD"};K2=0,dp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new fp(e),t.set(e,i)),i}},fp=class{constructor(e){this.id=K2++,this.code=e,this.usedTimes=0}};sE=0;uE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dE=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,fE=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],hE=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],qv=new Ft,il=new V,ap=new V;vE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yE=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,hp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ao(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Kn({vertexShader:vE,fragmentShader:yE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mn(new br(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pp=class extends ci{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",c=1,l=null,u=null,f=null,d=null,h=null,p=null,_=typeof XRWebGLBinding<"u",g=new hp,m={},v=t.getContextAttributes(),y=null,S=null,T=[],M=[],x=new xe,b=null,N=null,R=new hn;R.viewport=new Nt;let k=new hn;k.viewport=new Nt;let W=[R,k],E=new yu,P=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let le=T[Z];return le===void 0&&(le=new ts,T[Z]=le),le.getTargetRaySpace()},this.getControllerGrip=function(Z){let le=T[Z];return le===void 0&&(le=new ts,T[Z]=le),le.getGripSpace()},this.getHand=function(Z){let le=T[Z];return le===void 0&&(le=new ts,T[Z]=le),le.getHandSpace()};function B(Z){let le=M.indexOf(Z.inputSource);if(le===-1)return;let be=T[le];be!==void 0&&(be.update(Z.inputSource,Z.frame,l||s),be.dispatchEvent({type:Z.type,data:Z.inputSource}))}function U(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",O);for(let Z=0;Z<T.length;Z++){let le=M[Z];le!==null&&(M[Z]=null,T[Z].disconnect(le))}P=null,A=null,g.reset();for(let Z in m)delete m[Z];if(e.setRenderTarget(y),h=null,d=null,f=null,r=null,S=null,pe.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),N!==null){let Z=N.camera;Z.fov=N.fov,Z.zoom=N.zoom,Z.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){a=Z,i.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",U),r.addEventListener("inputsourceschange",O),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Oe=null,Ae=null;v.depth&&(Ae=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=v.stencil?Di:Ci,Oe=v.stencil?da:ui);let Ve={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:a};f=this.getBinding(),d=f.createProjectionLayer(Ve),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new zn(d.textureWidth,d.textureHeight,{format:fi,type:In,depthTexture:new rr(d.textureWidth,d.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let be={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};h=new XRWebGLLayer(r,t,be),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),S=new zn(h.framebufferWidth,h.framebufferHeight,{format:fi,type:In,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await r.requestReferenceSpace(o),pe.setContext(r),pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function O(Z){for(let le=0;le<Z.removed.length;le++){let be=Z.removed[le],Oe=M.indexOf(be);Oe>=0&&(M[Oe]=null,T[Oe].disconnect(be))}for(let le=0;le<Z.added.length;le++){let be=Z.added[le],Oe=M.indexOf(be);if(Oe===-1){for(let Ve=0;Ve<T.length;Ve++)if(Ve>=M.length){M.push(be),Oe=Ve;break}else if(M[Ve]===null){M[Ve]=be,Oe=Ve;break}if(Oe===-1)break}let Ae=T[Oe];Ae&&Ae.connect(be)}}function F(Z,le){le===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(le.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let le=Z.near,be=Z.far;g.texture!==null&&(g.depthNear>0&&(le=g.depthNear),g.depthFar>0&&(be=g.depthFar)),E.near=k.near=R.near=le,E.far=k.far=R.far=be,(P!==E.near||A!==E.far)&&(r.updateRenderState({depthNear:E.near,depthFar:E.far}),P=E.near,A=E.far),E.layers.mask=Z.layers.mask|6,R.layers.mask=E.layers.mask&-5,k.layers.mask=E.layers.mask&-3;let Oe=Z.parent,Ae=E.cameras;F(E,Oe);for(let Ve=0;Ve<Ae.length;Ve++)F(Ae[Ve],Oe);E.projectionMatrix.copy(R.projectionMatrix),E.projectionMatrixInverse.copy(R.projectionMatrixInverse),N===null&&Z.isPerspectiveCamera&&(N={camera:Z,fov:Z.fov,zoom:Z.zoom}),H(Z,E,Oe)};function H(Z,le,be){be===null?Z.matrix.copy(le.matrixWorld):(Z.matrix.copy(be.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(le.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(le.projectionMatrix),Z.projectionMatrixInverse.copy(le.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Qa*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(d===null&&h===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(E)},this.getCameraTexture=function(Z){return m[Z]};let ne=null;function ye(Z,le){if(u=le.getViewerPose(l||s),p=le,u!==null){let be=u.views;h!==null&&(e.setRenderTargetFramebuffer(S,h.framebuffer),e.setRenderTarget(S));let Oe=!1;be.length!==E.cameras.length&&(E.cameras.length=0,Oe=!0);for(let Xe=0;Xe<be.length;Xe++){let $e=be[Xe],lt=null;if(h!==null)lt=h.getViewport($e);else{let Me=f.getViewSubImage(d,$e);lt=Me.viewport,Xe===0&&(e.setRenderTargetTextures(S,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(S))}let Q=W[Xe];Q===void 0&&(Q=new hn,Q.layers.enable(Xe),Q.viewport=new Nt,W[Xe]=Q),Q.matrix.fromArray($e.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray($e.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(lt.x,lt.y,lt.width,lt.height),Xe===0&&(E.matrix.copy(Q.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),Oe===!0&&E.cameras.push(Q)}let Ae=r.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){f=i.getBinding();let Xe=f.getDepthInformation(be[0]);Xe&&Xe.isValid&&Xe.texture&&g.init(Xe,r.renderState)}if(Ae&&Ae.includes("camera-access")&&_){e.state.unbindTexture(),f=i.getBinding();for(let Xe=0;Xe<be.length;Xe++){let $e=be[Xe].camera;if($e){let lt=m[$e];lt||(lt=new Ao,m[$e]=lt);let Q=f.getCameraImage($e);lt.sourceTexture=Q}}}}for(let be=0;be<T.length;be++){let Oe=M[be],Ae=T[be];Oe!==null&&Ae!==void 0&&Ae.update(Oe,le,l||s)}ne&&ne(Z,le),le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:le}),p=null}let pe=new Xv;pe.setAnimationLoop(ye),this.setAnimationLoop=function(Z){ne=Z},this.dispose=function(){}}},_E=new Ft,ny=new rt;ny.set(-1,0,0,0,1,0,0,0,1);ME=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ni=null;ms=class{constructor(e={}){let{canvas:t=dv(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:h=In}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=s;let _=h,g=new Set([Tu,Au,wu]),m=new Set([In,ui,hs,da,bu,Mu]),v=new Uint32Array(4),y=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,M=null,x=[],b=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,k=!1,W=null,E=null,P=null,A=null;this._outputColorSpace=wn;let B=0,U=0,O=null,F=-1,H=null,ne=new Nt,ye=new Nt,pe=null,Z=new ut(0),le=0,be=t.width,Oe=t.height,Ae=1,Ve=null,st=null,Xe=new Nt(0,0,be,Oe),$e=new Nt(0,0,be,Oe),lt=!1,Q=new Sr,Me=new Zc,fe=!1,Le=!1,Ee=new Ft,Ze=new V,ze=new Nt,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dt=!1;function q(){return O===null?Ae:1}let L=i;function oe(C,G){return t.getContext(C,G)}let te,Ie,ie,Re,Te,ve,I,w,X,ue,ae,we,Pe,ee,z,$,he,D,Y,se,re,_e,Se;try{let C={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ke,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",ge,!1),L===null){let G="webgl2";if(L=oe(G,C),L===null)throw oe(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ge()}catch(C){throw t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Qe("WebGLRenderer: "+C.message),C}function Ge(){te=new kT(L),te.init(),re=new xE(L,te),Ie=new wT(L,te,e,re),ie=new mE(L,te),Ie.reversedDepthBuffer&&d&&ie.buffers.depth.setReversed(!0),E=L.createFramebuffer(),P=L.createFramebuffer(),A=L.createFramebuffer(),Re=new FT(L),Te=new tE,ve=new gE(L,te,ie,Te,Ie,re,Re),I=new NT(R),w=new BM(L),_e=new bT(L,w),X=new UT(L,w,Re,_e),ue=new zT(L,X,w,_e,Re),D=new OT(L,Ie,ve),z=new AT(Te),ae=new eE(R,I,te,Ie,_e,z),we=new SE(R,Te),Pe=new iE,ee=new cE(te),he=new ST(R,I,ie,ue,p,c),$=new pE(R,ue,Ie),Se=new bE(L,Re,Ie,ie),Y=new MT(L,te,Re),se=new BT(L,te,Re),Re.programs=ae.programs,R.capabilities=Ie,R.extensions=te,R.properties=Te,R.renderLists=Pe,R.shadowMap=$,R.state=ie,R.info=Re}_!==In&&(N=new GT(_,t.width,t.height,o,r,a));let ce=new pp(R,L);this.xr=ce,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let C=te.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=te.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Ae},this.setPixelRatio=function(C){C===void 0||C===Ae||(Ae=C,this.setSize(be,Oe,!1))},this.getSize=function(C){return C.set(be,Oe)},this.setSize=function(C,G,K=!0){if(ce.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}be=C,Oe=G,t.width=Math.floor(C*Ae),t.height=Math.floor(G*Ae),K===!0&&(t.style.width=C+"px",t.style.height=G+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(be*Ae,Oe*Ae).floor()},this.setDrawingBufferSize=function(C,G,K){be=C,Oe=G,Ae=K,t.width=Math.floor(C*K),t.height=Math.floor(G*K),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,C,G)},this.setEffects=function(C){if(_===In){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let G=0;G<C.length;G++)if(C[G].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(ne)},this.getViewport=function(C){return C.copy(Xe)},this.setViewport=function(C,G,K,J){C.isVector4?Xe.set(C.x,C.y,C.z,C.w):Xe.set(C,G,K,J),ie.viewport(ne.copy(Xe).multiplyScalar(q()).round())},this.getScissor=function(C){return C.copy($e)},this.setScissor=function(C,G,K,J){C.isVector4?$e.set(C.x,C.y,C.z,C.w):$e.set(C,G,K,J),ie.scissor(ye.copy($e).multiplyScalar(q()).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(C){ie.setScissorTest(lt=C)},this.setOpaqueSort=function(C){Ve=C},this.setTransparentSort=function(C){st=C},this.getClearColor=function(C){return C.copy(he.getClearColor())},this.setClearColor=function(){he.setClearColor(...arguments)},this.getClearAlpha=function(){return he.getClearAlpha()},this.setClearAlpha=function(){he.setClearAlpha(...arguments)},this.clear=function(C=!0,G=!0,K=!0){let J=0;if(C){let j=!1;if(O!==null){let Ne=O.texture.format;j=g.has(Ne)}if(j){let Ne=O.texture.type,He=m.has(Ne),ke=he.getClearColor(),Fe=he.getClearAlpha(),Je=ke.r,tt=ke.g,mt=ke.b;He?(v[0]=Je,v[1]=tt,v[2]=mt,v[3]=Fe,L.clearBufferuiv(L.COLOR,0,v)):(y[0]=Je,y[1]=tt,y[2]=mt,y[3]=Fe,L.clearBufferiv(L.COLOR,0,y))}else J|=L.COLOR_BUFFER_BIT}G&&(J|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(J|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&L.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),W=C},this.dispose=function(){t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),N!==null&&N.dispose(),he.dispose(),Pe.dispose(),ee.dispose(),ve.dispose(),Te.dispose(),I.dispose(),ue.dispose(),X.dispose(),_e.dispose(),Se.dispose(),ae.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Ur),ce.removeEventListener("sessionend",_l),vi.stop()};function Ke(C){C.preventDefault(),Jh("WebGLRenderer: Context Lost."),k=!0}function De(){Jh("WebGLRenderer: Context Restored."),k=!1;let C=Re.autoReset,G=$.enabled,K=$.autoUpdate,J=$.needsUpdate,j=$.type;Ge(),Re.autoReset=C,$.enabled=G,$.autoUpdate=K,$.needsUpdate=J,$.type=j}function ge(C){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function qe(C){let G=C.target;G.removeEventListener("dispose",qe),it(G)}function it(C){wt(C),Te.remove(C)}function wt(C){let G=Te.get(C).programs;G!==void 0&&(G.forEach(function(K){ae.releaseProgram(K)}),(C.isShaderMaterial||C.isNodeMaterial)&&ae.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,K,J,j,Ne){G===null&&(G=et);let He=j.isMesh&&j.matrixWorld.determinantAffine()<0,ke=g1(C,G,K,J,j);ie.setMaterial(J,He);let Fe=K.index,Je=1;if(J.wireframe===!0){if(Fe=X.getWireframeAttribute(K),Fe===void 0)return;Je=2}let tt=K.drawRange,mt=K.attributes.position,Ye=tt.start*Je,pt=(tt.start+tt.count)*Je;Ne!==null&&(Ye=Math.max(Ye,Ne.start*Je),pt=Math.min(pt,(Ne.start+Ne.count)*Je)),Fe!==null?(Ye=Math.max(Ye,0),pt=Math.min(pt,Fe.count)):mt!=null&&(Ye=Math.max(Ye,0),pt=Math.min(pt,mt.count));let Xt=pt-Ye;if(Xt<0||Xt===1/0)return;_e.setup(j,J,ke,K,Fe);let Bt,Dt=Y;if(Fe!==null&&(Bt=w.get(Fe),Dt=se,Dt.setIndex(Bt)),j.isMesh)J.wireframe===!0?(ie.setLineWidth(J.wireframeLinewidth*q()),Dt.setMode(L.LINES)):Dt.setMode(L.TRIANGLES);else if(j.isLine){let on=J.linewidth;on===void 0&&(on=1),ie.setLineWidth(on*q()),j.isLineSegments?Dt.setMode(L.LINES):j.isLineLoop?Dt.setMode(L.LINE_LOOP):Dt.setMode(L.LINE_STRIP)}else j.isPoints?Dt.setMode(L.POINTS):j.isSprite&&Dt.setMode(L.TRIANGLES);if(j.isBatchedMesh)if(te.get("WEBGL_multi_draw"))Dt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let on=j._multiDrawStarts,We=j._multiDrawCounts,bn=j._multiDrawCount,Tt=Fe?w.get(Fe).bytesPerElement:1,Br=Te.get(J).currentProgram.getUniforms();for(let ln=0;ln<bn;ln++)Br.setValue(L,"_gl_DrawID",ln),Dt.render(on[ln]/Tt,We[ln])}else if(j.isInstancedMesh)Dt.renderInstances(Ye,Xt,j.count);else if(K.isInstancedBufferGeometry){let on=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,We=Math.min(K.instanceCount,on);Dt.renderInstances(Ye,Xt,We)}else Dt.render(Ye,Xt)};function qt(C,G,K,J){W!==null&&C.isNodeMaterial&&W.setObject(J,C),fe===!0&&z.setState(C,K,!1),C.transparent===!0&&C.side===Ii&&C.forceSinglePass===!1?(C.side=En,C.needsUpdate=!0,ks(C,G,J),C.side=Cr,C.needsUpdate=!0,ks(C,G,J),C.side=Ii):ks(C,G,J)}this.compile=function(C,G,K=null){K===null&&(K=C),W!==null&&W.renderStart(C,G,K),M=ee.get(K),M.init(G),b.push(M),K.traverseVisible(function(j){j.isLight&&j.layers.test(G.layers)&&(M.pushLight(j),j.castShadow&&M.pushShadow(j))}),C!==K&&C.traverseVisible(function(j){j.isLight&&j.layers.test(G.layers)&&(M.pushLight(j),j.castShadow&&M.pushShadow(j))}),M.setupLights(),W!==null&&W.updateLights(M.state.lightsArray),Le=this.localClippingEnabled,fe=z.init(this.clippingPlanes,Le),fe===!0&&z.setGlobalState(this.clippingPlanes,G),W!==null&&$.render(M.state.shadowsArray,K,G);let J=new Set;return C.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Ne=j.material;if(Ne)if(Array.isArray(Ne))for(let He=0;He<Ne.length;He++){let ke=Ne[He];qt(ke,K,G,j),J.add(ke)}else qt(Ne,K,G,j),J.add(Ne)}),M=b.pop(),W!==null&&W.renderEnd(),J},this.compileAsync=function(C,G,K=null){let J=this.compile(C,G,K);return new Promise(j=>{function Ne(){if(J.forEach(function(He){let Fe=Te.get(He).currentProgram;(Fe===void 0||Fe.isReady())&&J.delete(He)}),J.size===0){j(C);return}setTimeout(Ne,10)}te.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let Sn=null;function ni(C){Sn&&Sn(C)}function Ur(){vi.stop()}function _l(){vi.start()}let vi=new Xv;vi.setAnimationLoop(ni),typeof self<"u"&&vi.setContext(self),this.setAnimationLoop=function(C){Sn=C,ce.setAnimationLoop(C),C===null?vi.stop():vi.start()},ce.addEventListener("sessionstart",Ur),ce.addEventListener("sessionend",_l),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;W!==null&&W.renderStart(C,G);let K=ce.enabled===!0&&ce.isPresenting===!0,J=N!==null&&(O===null||K)&&N.begin(R,O);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(G),G=ce.getCamera()),C.isScene===!0&&C.onBeforeRender(R,C,G,O),M=ee.get(C,b.length),M.init(G),M.state.textureUnits=ve.getTextureUnits(),b.push(M),Ee.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Me.setFromArrayCamera(G):Q.setFromProjectionMatrix(Ee,jn,G.reversedDepth),Le=this.localClippingEnabled,fe=z.init(this.clippingPlanes,Le),T=Pe.get(C,x.length),T.init(),x.push(T),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let He=R.xr.getDepthSensingMesh();He!==null&&Ns(He,G,-1/0,R.sortObjects)}Ns(C,G,0,R.sortObjects),T.finish(),W!==null&&W.updateLights(M.state.lightsArray),R.sortObjects===!0&&T.sort(Ve,st),dt=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,dt&&he.addToRenderList(T,C),this.info.autoReset===!0&&this.info.reset(),fe===!0&&z.beginShadows();let j=M.state.shadowsArray;if($.render(j,C,G),fe===!0&&z.endShadows(),(J&&N.hasRenderPass())===!1){let He=T.opaque,ke=T.transmissive;if(M.setupLights(),G.isArrayCamera){let Fe=G.cameras;if(ke.length>0)for(let Je=0,tt=Fe.length;Je<tt;Je++){let mt=Fe[Je];Um(He,ke,C,mt)}dt&&he.render(C);for(let Je=0,tt=Fe.length;Je<tt;Je++){let mt=Fe[Je];km(T,C,mt,mt.viewport)}}else ke.length>0&&Um(He,ke,C,G),dt&&he.render(C),km(T,C,G)}O!==null&&U===0&&(ve.updateMultisampleRenderTarget(O),ve.updateRenderTargetMipmap(O)),J&&N.end(R),C.isScene===!0&&C.onAfterRender(R,C,G),_e.resetDefaultState(),F=-1,H=null,b.pop(),b.length>0?(M=b[b.length-1],ve.setTextureUnits(M.state.textureUnits),fe===!0&&z.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,W!==null&&W.renderEnd()};function Ns(C,G,K,J){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)K=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLight)M.pushLight(C),C.castShadow&&M.pushShadow(C);else if(C.isSprite){let He=G.isArrayCamera?Me:Q;if(!C.frustumCulled||C.intersectsFrustum(He)){J&&ze.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ee);let ke=ue.update(C),Fe=C.material;Fe.visible&&T.push(C,ke,Fe,K,ze.z,null,G)}}else if(C.isMesh||C.isLine||C.isPoints){let He=G.isArrayCamera?Me:Q;if(!C.frustumCulled||C.intersectsFrustum(He)){let ke=ue.update(C),Fe=C.material;if(J&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ze.copy(C.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),ze.copy(ke.boundingSphere.center)),ze.applyMatrix4(C.matrixWorld).applyMatrix4(Ee)),Array.isArray(Fe)){let Je=ke.groups;for(let tt=0,mt=Je.length;tt<mt;tt++){let Ye=Je[tt],pt=Fe[Ye.materialIndex];pt&&pt.visible&&T.push(C,ke,pt,K,ze.z,Ye,G)}}else Fe.visible&&T.push(C,ke,Fe,K,ze.z,null,G)}}}let Ne=C.children;for(let He=0,ke=Ne.length;He<ke;He++)Ns(Ne[He],G,K,J)}function km(C,G,K,J){let{opaque:j,transmissive:Ne,transparent:He}=C;M.setupLightsView(K),fe===!0&&z.setGlobalState(R.clippingPlanes,K),J&&ie.viewport(ne.copy(J)),j.length>0&&Sl(j,G,K),Ne.length>0&&Sl(Ne,G,K),He.length>0&&Sl(He,G,K),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function Um(C,G,K,J){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[J.id]===void 0){let Ye=te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[J.id]=new zn(1,1,{generateMipmaps:!0,type:Ye?di:In,minFilter:ua,samples:Math.max(4,Ie.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}let Ne=M.state.transmissionRenderTarget[J.id],He=J.viewport||ne;Ne.setSize(He.z*R.transmissionResolutionScale,He.w*R.transmissionResolutionScale);let ke=R.getRenderTarget(),Fe=R.getActiveCubeFace(),Je=R.getActiveMipmapLevel();R.setRenderTarget(Ne),R.getClearColor(Z),le=R.getClearAlpha(),le<1&&R.setClearColor(16777215,.5),R.clear(),dt&&he.render(K);let tt=R.toneMapping;R.toneMapping=Li;let mt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),M.setupLightsView(J),fe===!0&&z.setGlobalState(R.clippingPlanes,J),Sl(C,K,J),ve.updateMultisampleRenderTarget(Ne),ve.updateRenderTargetMipmap(Ne),te.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let pt=0,Xt=G.length;pt<Xt;pt++){let Bt=G[pt],{object:Dt,geometry:on,material:We,group:bn}=Bt;if(We.side===Ii&&Dt.layers.test(J.layers)){let Tt=We.side;We.side=En,We.needsUpdate=!0,Bm(Dt,K,J,on,We,bn),We.side=Tt,We.needsUpdate=!0,Ye=!0}}Ye===!0&&(ve.updateMultisampleRenderTarget(Ne),ve.updateRenderTargetMipmap(Ne))}R.setRenderTarget(ke,Fe,Je),R.setClearColor(Z,le),mt!==void 0&&(J.viewport=mt),R.toneMapping=tt}function Sl(C,G,K){let J=G.isScene===!0?G.overrideMaterial:null;for(let j=0,Ne=C.length;j<Ne;j++){let He=C[j],{object:ke,geometry:Fe,group:Je}=He,tt=He.material;tt.allowOverride===!0&&J!==null&&(tt=J),ke.layers.test(K.layers)&&Bm(ke,G,K,Fe,tt,Je)}}function Bm(C,G,K,J,j,Ne){W!==null&&j.isNodeMaterial&&W.setObject(C,j),C.onBeforeRender(R,G,K,J,j,Ne),C.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),j.onBeforeRender(R,G,K,J,C,Ne),j.transparent===!0&&j.side===Ii&&j.forceSinglePass===!1?(j.side=En,j.needsUpdate=!0,R.renderBufferDirect(K,G,J,j,C,Ne),j.side=Cr,j.needsUpdate=!0,R.renderBufferDirect(K,G,J,j,C,Ne),j.side=Ii):R.renderBufferDirect(K,G,J,j,C,Ne),C.onAfterRender(R,G,K,J,j,Ne)}function Fm(C){let G=0;for(let K of C)K.texture!==null&&G++;return G}function ks(C,G,K){G.isScene!==!0&&(G=et);let J=Te.get(C),j=M.state.lights,Ne=M.state.shadowsArray,He=j.state.version,ke=ae.getParameters(C,j.state,Ne,G,K,M.state.lightProbeGridArray),Fe=ae.getProgramCacheKey(ke),Je=J.programs;J.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?G.environment:null,J.fog=G.fog;let tt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;J.envMap=I.get(C.envMap||J.environment,tt),J.envMapRotation=J.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,Je===void 0&&(C.addEventListener("dispose",qe),Je=new Map,J.programs=Je,J.programVariants=new Map);let mt=Je.get(Fe);if(mt!==void 0){if(J.currentProgram===mt&&J.lightsStateVersion===He)return zm(C,ke),mt}else ke.uniforms=ae.getUniforms(C),W!==null&&C.isNodeMaterial&&W.build(C,K,ke),C.onBeforeCompile(ke,R),mt=ae.acquireProgram(ke,Fe),Je.set(Fe,mt),J.uniforms=ke.uniforms;let Ye=J.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ye.clippingPlanes=z.uniform),zm(C,ke),J.needsLights=v1(C),J.lightsStateVersion=He,J.needsLights&&(Ye.ambientLightColor.value=j.state.ambient,Ye.sunLights.value=j.state.sun,Ye.sunLightShadows.value=j.state.sunShadow,Ye.directionalLights.value=j.state.directional,Ye.directionalLightShadows.value=j.state.directionalShadow,Ye.spotLights.value=j.state.spot,Ye.spotLightShadows.value=j.state.spotShadow,Ye.rectAreaLights.value=j.state.rectArea,Ye.ltc_1.value=j.state.rectAreaLTC1,Ye.ltc_2.value=j.state.rectAreaLTC2,Ye.pointLights.value=j.state.point,Ye.pointLightShadows.value=j.state.pointShadow,Ye.hemisphereLights.value=j.state.hemi,Ye.sunShadowMatrix.value=j.state.sunShadowMatrix,Ye.sunShadowCascade.value=j.state.sunShadowCascade,Ye.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ye.spotLightMatrix.value=j.state.spotLightMatrix,Ye.spotLightMap.value=j.state.spotLightMap,Ye.pointShadowMatrix.value=j.state.pointShadowMatrix),J.numLightProbeGrids=Fm(M.state.lightProbeGridArray),J.currentProgram=mt,J.uniformsList=null,mt}function m1(C,G,K,J,j){let Ne=Te.get(C),He=Ne.currentProgram.id+","+J+","+j,ke=Ne.programVariants.get(He);return ke===void 0?(ke=ks(C,G,K),Ne.programVariants.set(He,ke)):(Ne.currentProgram=ke,Ne.uniformsList=null,Ne.outputColorSpace=J,Ne.toneMapping=j),ke}function Om(C){if(C.uniformsList===null){let G=C.currentProgram.getUniforms();C.uniformsList=ps.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function zm(C,G){let K=Te.get(C);K.outputColorSpace=G.outputColorSpace,K.batching=G.batching,K.batchingColor=G.batchingColor,K.instancing=G.instancing,K.instancingColor=G.instancingColor,K.instancingMorph=G.instancingMorph,K.skinning=G.skinning,K.morphTargets=G.morphTargets,K.morphNormals=G.morphNormals,K.morphColors=G.morphColors,K.morphTargetsCount=G.morphTargetsCount,K.numClippingPlanes=G.numClippingPlanes,K.numIntersection=G.numClipIntersection,K.vertexAlphas=G.vertexAlphas,K.vertexTangents=G.vertexTangents,K.toneMapping=G.toneMapping}function g1(C,G,K,J,j){G.isScene!==!0&&(G=et),ve.resetTextureUnits();let Ne=G.fog,He=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?G.environment:null,ke=O===null?R.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:xt.workingColorSpace,Fe=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Je=I.get(J.envMap||He,Fe),tt=J.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,mt=!!K.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ye=!!K.morphAttributes.position,pt=!!K.morphAttributes.normal,Xt=!!K.morphAttributes.color,Bt=Li;J.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Bt=R.toneMapping);let Dt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,on=Dt!==void 0?Dt.length:0,We=Te.get(J),bn=M.state.lights;if(fe===!0&&(Le===!0||C!==H)){let Ot=C===H&&J.id===F;z.setState(J,C,Ot)}let Tt=!1,Br=!1;J.version===We.__version?We.needsLights&&We.lightsStateVersion!==bn.state.version||j.isBatchedMesh&&We.batching===!1||!j.isBatchedMesh&&We.batching===!0||j.isBatchedMesh&&We.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&We.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&We.instancing===!1||!j.isInstancedMesh&&We.instancing===!0||j.isSkinnedMesh&&We.skinning===!1||!j.isSkinnedMesh&&We.skinning===!0||j.isInstancedMesh&&We.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&We.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&We.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&We.instancingMorph===!1&&j.morphTexture!==null||We.envMap!==Je||J.fog===!0&&We.fog!==Ne||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==z.numPlanes||We.numIntersection!==z.numIntersection)||We.vertexAlphas!==tt||We.vertexTangents!==mt||We.morphTargets!==Ye||We.morphNormals!==pt||We.morphColors!==Xt||We.morphTargetsCount!==on||We.numLightProbeGrids!==Fm(M.state.lightProbeGridArray)?Tt=!0:(We.outputColorSpace!==ke||We.toneMapping!==Bt)&&(Br=!0):(Tt=!0,We.__version=J.version);let ln=We.currentProgram;(Tt===!0||Br===!0)&&(ln=Br===!0?m1(J,G,j,ke,Bt):ks(J,G,j),W&&J.isNodeMaterial&&W.onUpdateProgram(J,ln,We));let bl=!1,dr=!1,Fr=!1,bt=ln.getUniforms(),nn=We.uniforms;if(ie.useProgram(ln.program)&&(bl=!0,dr=!0,Fr=!0),J.id!==F&&(F=J.id,dr=!0),bl||H!==C){ie.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),bt.setValue(L,"projectionMatrix",C.projectionMatrix),bt.setValue(L,"viewMatrix",C.matrixWorldInverse);let $t=bt.map.cameraPosition;$t!==void 0&&$t.setValue(L,Ze.setFromMatrixPosition(C.matrixWorld)),Ie.logarithmicDepthBuffer&&bt.setValue(L,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&bt.setValue(L,"isOrthographic",C.isOrthographicCamera===!0),H!==C&&(H=C,dr=!0,Fr=!0)}if(We.needsLights&&(bn.state.sunShadowMap.length>0&&bt.setValue(L,"sunShadowMap",bn.state.sunShadowMap,ve),bn.state.directionalShadowMap.length>0&&bt.setValue(L,"directionalShadowMap",bn.state.directionalShadowMap,ve),bn.state.spotShadowMap.length>0&&bt.setValue(L,"spotShadowMap",bn.state.spotShadowMap,ve),bn.state.pointShadowMap.length>0&&bt.setValue(L,"pointShadowMap",bn.state.pointShadowMap,ve)),j.isSkinnedMesh){bt.setOptional(L,j,"bindMatrix"),bt.setOptional(L,j,"bindMatrixInverse");let Ot=j.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),bt.setValue(L,"boneTexture",Ot.boneTexture,ve))}j.isBatchedMesh&&(bt.setOptional(L,j,"batchingTexture"),bt.setValue(L,"batchingTexture",j._matricesTexture,ve),bt.setOptional(L,j,"batchingIdTexture"),bt.setValue(L,"batchingIdTexture",j._indirectTexture,ve),bt.setOptional(L,j,"batchingColorTexture"),j._colorsTexture!==null&&bt.setValue(L,"batchingColorTexture",j._colorsTexture,ve));let ii=K.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&D.update(j,K,ln),(dr||We.receiveShadow!==j.receiveShadow)&&(We.receiveShadow=j.receiveShadow,bt.setValue(L,"receiveShadow",j.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&G.environment!==null&&(nn.envMapIntensity.value=G.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=wE()),dr){if(bt.setValue(L,"toneMappingExposure",R.toneMappingExposure),We.needsLights&&x1(nn,Fr),Ne&&J.fog===!0&&we.refreshFogUniforms(nn,Ne),we.refreshMaterialUniforms(nn,J,Ae,Oe,M.state.transmissionRenderTarget[C.id]),We.needsLights&&We.numLightProbeGrids>0){let Ot=S,$t=0;for(let yi of M.state.lightProbeGridArray)yi.texture!==null&&(Ot.textures[$t]=yi.texture,Ot.min[$t]=yi.boundingBox.min,Ot.max[$t]=yi.boundingBox.max,Ot.resolution[$t]=yi.resolution,Ot.intensity[$t]=yi.intensity,$t++);for(let yi in Ot)Ot[yi].length=$t;nn.probesSH.value=Ot.textures,nn.probesMin.value=Ot.min,nn.probesMax.value=Ot.max,nn.probesResolution.value=Ot.resolution,nn.probesIntensity.value=Ot.intensity}ps.upload(L,Om(We),nn,ve)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(ps.upload(L,Om(We),nn,ve),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&bt.setValue(L,"center",j.center),bt.setValue(L,"modelViewMatrix",j.modelViewMatrix),bt.setValue(L,"normalMatrix",j.normalMatrix),bt.setValue(L,"modelMatrix",j.matrixWorld),J.uniformsGroups!==void 0){let Ot=J.uniformsGroups;for(let $t=0,yi=Ot.length;$t<yi;$t++){let Gm=Ot[$t];Se.update(Gm,ln),Se.bind(Gm,ln)}}return ln}function x1(C,G){C.ambientLightColor.needsUpdate=G,C.sunLights.needsUpdate=G,C.sunLightShadows.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function v1(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(C,G,K){let J=Te.get(C);J.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Te.get(C.texture).__webglTexture=G,Te.get(C.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:K,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,G){let K=Te.get(C);K.__webglFramebuffer=G,K.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(C,G=0,K=0){O=C,B=G,U=K;let J=null,j=!1,Ne=!1;if(C){let ke=Te.get(C);if(ke.__useDefaultFramebuffer!==void 0){ie.bindFramebuffer(L.FRAMEBUFFER,ke.__webglFramebuffer),ne.copy(C.viewport),ye.copy(C.scissor),pe=C.scissorTest,ie.viewport(ne),ie.scissor(ye),ie.setScissorTest(pe),F=-1;return}else if(ke.__webglFramebuffer===void 0)ve.setupRenderTarget(C);else if(ke.__hasExternalTextures)ve.rebindTextures(C,Te.get(C.texture).__webglTexture,Te.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let tt=C.depthTexture;if(ke.__boundDepthTexture!==tt){if(tt!==null&&Te.has(tt)&&(C.width!==tt.image.width||C.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ve.setupDepthRenderbuffer(C)}}let Fe=C.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Ne=!0);let Je=Te.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Je[G])?J=Je[G][K]:J=Je[G],j=!0):C.samples>0&&ve.useMultisampledRTT(C)===!1?J=Te.get(C).__webglMultisampledFramebuffer:Array.isArray(Je)?J=Je[K]:J=Je,ne.copy(C.viewport),ye.copy(C.scissor),pe=C.scissorTest}else ne.copy(Xe).multiplyScalar(Ae).round(),ye.copy($e).multiplyScalar(Ae).round(),pe=lt;if(K!==0&&(J=E),ie.bindFramebuffer(L.FRAMEBUFFER,J)&&ie.drawBuffers(C,J),ie.viewport(ne),ie.scissor(ye),ie.setScissorTest(pe),j){let ke=Te.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+G,ke.__webglTexture,K)}else if(Ne){let ke=G;for(let Fe=0;Fe<C.textures.length;Fe++){let Je=Te.get(C.textures[Fe]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Fe,Je.__webglTexture,K,ke)}}else if(C!==null&&K!==0){let ke=Te.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ke.__webglTexture,K)}F=-1};function Vm(C){let G=Te.get(C);return(G.__readFormat!==C.format||G.__readType!==C.type)&&(G.__readFormat=C.format,G.__readType=C.type,G.__formatReadable=Ie.textureFormatReadable(C.format),G.__typeReadable=Ie.textureTypeReadable(C.type)),G}this.readRenderTargetPixels=function(C,G,K,J,j,Ne,He,ke=0){if(!(C&&C.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Te.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&He!==void 0&&(Fe=Fe[He]),Array.isArray(Fe)&&(Fe=Fe[0]),Fe){let Je=ie.getBoundFramebuffer(L.READ_FRAMEBUFFER);ie.bindFramebuffer(L.READ_FRAMEBUFFER,Fe);try{let tt=C.textures[ke],mt=tt.format,Ye=tt.type;C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ke);let pt=Vm(tt);if(pt.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pt.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-J&&K>=0&&K<=C.height-j&&L.readPixels(G,K,J,j,re.convert(mt),re.convert(Ye),Ne)}finally{ie.bindFramebuffer(L.READ_FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(C,G,K,J,j,Ne,He,ke=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Te.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&He!==void 0&&(Fe=Fe[He]),Array.isArray(Fe)&&(Fe=Fe[0]),Fe)if(G>=0&&G<=C.width-J&&K>=0&&K<=C.height-j){let Je=ie.getBoundFramebuffer(L.READ_FRAMEBUFFER);ie.bindFramebuffer(L.READ_FRAMEBUFFER,Fe);let tt=C.textures[ke],mt=tt.format,Ye=tt.type;C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ke);let pt=Vm(tt);if(pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Xt),L.bufferData(L.PIXEL_PACK_BUFFER,Ne.byteLength,L.STREAM_READ),L.readPixels(G,K,J,j,re.convert(mt),re.convert(Ye),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),ie.bindFramebuffer(L.READ_FRAMEBUFFER,Je);let Bt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await hv(L,Bt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Xt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Ne),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Xt),L.deleteSync(Bt),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,G=null,K=0){let J=Math.pow(2,-K),j=Math.floor(C.image.width*J),Ne=Math.floor(C.image.height*J),He=G!==null?G.x:0,ke=G!==null?G.y:0;ve.setTexture2D(C,0),ie.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,K,0,0,He,ke,j,Ne),ie.unbindTexture()},this.copyTextureToTexture=function(C,G,K=null,J=null,j=0,Ne=0){let He,ke,Fe,Je,tt,mt,Ye,pt,Xt,Bt=C.isCompressedTexture?C.mipmaps[Ne]:C.image;if(K!==null)He=K.max.x-K.min.x,ke=K.max.y-K.min.y,Fe=K.isBox3?K.max.z-K.min.z:1,Je=K.min.x,tt=K.min.y,mt=K.isBox3?K.min.z:0;else{let bt=Math.pow(2,-j);He=Math.floor(C.width*bt),ke=Math.floor(C.height*bt),C.isDataArrayTexture?Fe=Bt.depth:C.isData3DTexture?Fe=Math.floor(Bt.depth*bt):Fe=1,Je=0,tt=0,mt=0}J!==null?(Ye=J.x,pt=J.y,Xt=J.z):(Ye=0,pt=0,Xt=0);let Dt=re.convert(G.format),on=re.convert(G.type),We;G.isData3DTexture?(ve.setTexture3D(G,0),We=L.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(ve.setTexture2DArray(G,0),We=L.TEXTURE_2D_ARRAY):(ve.setTexture2D(G,0),We=L.TEXTURE_2D),ie.activeTexture(L.TEXTURE0),ie.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,G.flipY),ie.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),ie.pixelStorei(L.UNPACK_ALIGNMENT,G.unpackAlignment);let bn=ie.getParameter(L.UNPACK_ROW_LENGTH),Tt=ie.getParameter(L.UNPACK_IMAGE_HEIGHT),Br=ie.getParameter(L.UNPACK_SKIP_PIXELS),ln=ie.getParameter(L.UNPACK_SKIP_ROWS),bl=ie.getParameter(L.UNPACK_SKIP_IMAGES);ie.pixelStorei(L.UNPACK_ROW_LENGTH,Bt.width),ie.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Bt.height),ie.pixelStorei(L.UNPACK_SKIP_PIXELS,Je),ie.pixelStorei(L.UNPACK_SKIP_ROWS,tt),ie.pixelStorei(L.UNPACK_SKIP_IMAGES,mt);let dr=C.isDataArrayTexture||C.isData3DTexture,Fr=G.isDataArrayTexture||G.isData3DTexture;if(C.isDepthTexture){let bt=Te.get(C),nn=Te.get(G),ii=Te.get(bt.__renderTarget),Ot=Te.get(nn.__renderTarget);ie.bindFramebuffer(L.READ_FRAMEBUFFER,ii.__webglFramebuffer),ie.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let $t=0;$t<Fe;$t++)dr&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Te.get(C).__webglTexture,j,mt+$t),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Te.get(G).__webglTexture,Ne,Xt+$t)),L.blitFramebuffer(Je,tt,Je+He,tt+ke,Ye,pt,Ye+He,pt+ke,L.DEPTH_BUFFER_BIT,L.NEAREST);ie.bindFramebuffer(L.READ_FRAMEBUFFER,null),ie.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(j!==0||C.isRenderTargetTexture||Te.has(C)){let bt=Te.get(C),nn=Te.get(G);ie.bindFramebuffer(L.READ_FRAMEBUFFER,P),ie.bindFramebuffer(L.DRAW_FRAMEBUFFER,A);for(let ii=0;ii<Fe;ii++)dr?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,bt.__webglTexture,j,mt+ii):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,bt.__webglTexture,j),Fr?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,nn.__webglTexture,Ne,Xt+ii):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,nn.__webglTexture,Ne),j!==0?L.blitFramebuffer(Je,tt,Je+He,tt+ke,Ye,pt,Ye+He,pt+ke,L.COLOR_BUFFER_BIT,L.NEAREST):Fr?L.copyTexSubImage3D(We,Ne,Ye,pt,Xt+ii,Je,tt,He,ke):L.copyTexSubImage2D(We,Ne,Ye,pt,Je,tt,He,ke);ie.bindFramebuffer(L.READ_FRAMEBUFFER,null),ie.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Fr?C.isDataTexture||C.isData3DTexture?L.texSubImage3D(We,Ne,Ye,pt,Xt,He,ke,Fe,Dt,on,Bt.data):G.isCompressedArrayTexture?L.compressedTexSubImage3D(We,Ne,Ye,pt,Xt,Bt.width,Bt.height,Fe,Dt,Bt.data):L.texSubImage3D(We,Ne,Ye,pt,Xt,He,ke,Fe,Dt,on,Bt):C.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Ne,Ye,pt,He,ke,Dt,on,Bt.data):C.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Ne,Ye,pt,Bt.width,Bt.height,Dt,Bt.data):L.texSubImage2D(L.TEXTURE_2D,Ne,Ye,pt,He,ke,Dt,on,Bt);ie.pixelStorei(L.UNPACK_ROW_LENGTH,bn),ie.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Tt),ie.pixelStorei(L.UNPACK_SKIP_PIXELS,Br),ie.pixelStorei(L.UNPACK_SKIP_ROWS,ln),ie.pixelStorei(L.UNPACK_SKIP_IMAGES,bl),Ne===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&L.generateMipmap(We),ie.unbindTexture()},this.initRenderTarget=function(C){Te.get(C).__webglFramebuffer===void 0&&ve.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ve.setTextureCube(C,0):C.isData3DTexture?ve.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ve.setTexture2DArray(C,0):ve.setTexture2D(C,0),ie.unbindTexture()},this.resetState=function(){B=0,U=0,O=null,ie.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}}});function TE(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function EE(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function CE(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(sy),this.state=Ct.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function RE(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Tr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Ct.DOLLY;break;case Tr.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ct.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ct.ROTATE}break;case Tr.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ct.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ct.PAN}break;default:this.state=Ct.NONE}this.state!==Ct.NONE&&this.dispatchEvent(gp)}function PE(n){switch(this.state){case Ct.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Ct.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Ct.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function IE(n){this.enabled===!1||this.enableZoom===!1||this.state!==Ct.NONE||(n.preventDefault(),this.dispatchEvent(gp),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(sy))}function LE(n){this.enabled!==!1&&this._handleKeyDown(n)}function DE(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Er.ROTATE:if(this.enableRotate===!1){this.state=Ct.NONE;break}this._handleTouchStartRotate(n),this.state=Ct.TOUCH_ROTATE;break;case Er.PAN:if(this.enablePan===!1){this.state=Ct.NONE;break}this._handleTouchStartPan(n),this.state=Ct.TOUCH_PAN;break;default:this.state=Ct.NONE}break;case 2:switch(this.touches.TWO){case Er.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Ct.TOUCH_DOLLY_PAN;break;case Er.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Ct.TOUCH_DOLLY_ROTATE;break;default:this.state=Ct.NONE}break;default:this.state=Ct.NONE}this.state!==Ct.NONE&&this.dispatchEvent(gp)}function NE(n){switch(this._trackPointer(n),this.state){case Ct.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Ct.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Ct.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Ct.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Ct.NONE}}function kE(n){this.enabled!==!1&&n.preventDefault()}function UE(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function BE(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ry,gp,sy,fd,ay,AE,tn,Dn,Ct,mp,hd,oy=me(()=>{sl();ry={type:"change"},gp={type:"start"},sy={type:"end"},fd=new ia,ay=new Fn,AE=Math.cos(70*rd.DEG2RAD),tn=new V,Dn=2*Math.PI,Ct={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},mp=1e-6,hd=class extends Yo{constructor(e,t=null){super(e,t),this.state=Ct.NONE,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Tr.ROTATE,MIDDLE:Tr.DOLLY,RIGHT:Tr.PAN},this.touches={ONE:Er.ROTATE,TWO:Er.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new V,this._lastQuaternion=new On,this._lastTargetPosition=new V,this._quat=new On().setFromUnitVectors(e.up,new V(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new us,this._sphericalDelta=new us,this._scale=1,this._panOffset=new V,this._rotateStart=new xe,this._rotateEnd=new xe,this._rotateDelta=new xe,this._panStart=new xe,this._panEnd=new xe,this._panDelta=new xe,this._dollyStart=new xe,this._dollyEnd=new xe,this._dollyDelta=new xe,this._dollyDirection=new V,this._mouse=new xe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=EE.bind(this),this._onPointerDown=TE.bind(this),this._onPointerUp=CE.bind(this),this._onContextMenu=kE.bind(this),this._onMouseWheel=IE.bind(this),this._onKeyDown=LE.bind(this),this._onTouchStart=DE.bind(this),this._onTouchMove=NE.bind(this),this._onMouseDown=RE.bind(this),this._onMouseMove=PE.bind(this),this._interceptControlDown=UE.bind(this),this._interceptControlUp=BE.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ct.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(ry),this.update(),this.state=Ct.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;tn.copy(t).sub(this.target),tn.applyQuaternion(this._quat),this._spherical.setFromVector3(tn),this.autoRotate&&this.state===Ct.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=Dn:i>Math.PI&&(i-=Dn),r<-Math.PI?r+=Dn:r>Math.PI&&(r-=Dn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let s=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=s!=this._spherical.radius}if(tn.setFromSpherical(this._spherical),tn.applyQuaternion(this._quatInverse),t.copy(this.target).add(tn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let s=null;if(this.object.isPerspectiveCamera){let o=tn.length();s=this._clampDistance(o*this._scale);let c=o-s;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),a=!!c}else if(this.object.isOrthographicCamera){let o=new V(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=c!==this.object.zoom;let l=new V(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),s=tn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;s!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(s).add(this.object.position):(fd.origin.copy(this.object.position),fd.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(fd.direction))<AE?this.object.lookAt(this.target):(ay.setFromNormalAndCoplanarPoint(this.object.up,this.target),fd.intersectPlane(ay,this.target))))}else if(this.object.isOrthographicCamera){let s=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),s!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>mp||8*(1-this._lastQuaternion.dot(this.object.quaternion))>mp||this._lastTargetPosition.distanceToSquared(this.target)>mp?(this.dispatchEvent(ry),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Dn/60*this.autoRotateSpeed*e:Dn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){tn.setFromMatrixColumn(t,0),tn.multiplyScalar(-e),this._panOffset.add(tn)}_panUp(e,t){this.screenSpacePanning===!0?tn.setFromMatrixColumn(t,1):(tn.setFromMatrixColumn(t,0),tn.crossVectors(this.object.up,tn)),tn.multiplyScalar(e),this._panOffset.add(tn)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;tn.copy(r).sub(this.target);let a=tn.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/i.clientHeight,this.object.matrix),this._panUp(2*t*a/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=e-i.left,a=t-i.top,s=i.width,o=i.height;this._mouse.x=r/s*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Dn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Dn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(i*i+r*r);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),a=.5*(e.pageY+i.y);this._rotateEnd.set(r,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Dn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Dn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let s=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(s,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new xe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}});function cy(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),a={},s={},o=n[0].morphTargetsRelative,c=new rn;c.morphTargetsRelative=o;let l=0;for(let u=0;u<n.length;++u){let f=n[u],d=0,h=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(f.morphAttributes[p]),h++}if(h!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,u),l+=p}}if(t){let u=0,f=[];for(let d=0;d<n.length;++d){let h=n[d].index;for(let p=0;p<h.count;++p)f.push(h.getX(p)+u);u+=n[d].attributes.position.count}c.setIndex(f)}for(let u in a){let f=ly(a[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(let u in s){let f=s[u][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<f;++d){let h=[];for(let _=0;_<s[u].length;++_)h.push(s[u][_][d]);let p=ly(h);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}}return c}function ly(n){let e,t,i,r=-1,a=0;for(let l=0;l<n.length;++l){let u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?Ln:u.gpuType;if(r===-1&&(r=f),r!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=u.count*t}let s=new e(a),o=new $n(s,t,i),c=0;for(let l=0;l<n.length;++l){let u=n[l];if(u.isInterleavedBufferAttribute){let f=c/t;for(let d=0,h=u.count;d<h;d++)for(let p=0;p<t;p++){let _=u.getComponent(d,p);o.setComponent(d+f,p,_)}}else s.set(u.array,c);c+=u.count*t}return r!==void 0&&(o.gpuType=r),o}var FE,rL,uy=me(()=>{sl();FE=new Float64Array(1),rL=new Int32Array(FE.buffer)});function xp(n,e){let t;try{t=new ms({alpha:!0,antialias:!0})}catch{return n.textContent="3D requires WebGL 2.",()=>{}}let i=Array.from(e).reduce((E,P)=>Math.imul(31,E)+P.codePointAt(0)>>>0,0),r=i%3,a=new ta,s=new hn(34,1,.1,100);t.setPixelRatio(Math.min(devicePixelRatio,2)),t.shadowMap.enabled=!0,t.shadowMap.type=oa,n.append(t.domElement);let o=new hd(s,t.domElement);o.enablePan=!1,o.minDistance=10,o.maxDistance=31,o.maxPolarAngle=1.55,o.minPolarAngle=.12,o.target.set(0,2.2,0),s.position.set(8.4,7.6,15.8),o.update(),o.saveState();let c=new Pi({color:10473144,roughness:.63}),l=new Pi({color:13172704,roughness:.51}),u=new Pi({color:1256487,metalness:.4}),f=new Pi({color:534816,metalness:.6,roughness:.15}),d=new ir({color:4915097}),h=new Pi({color:10007686,metalness:.45}),p=new ir({color:3903604}),_=new ir({color:16768931}),g=new Map;function m(E,P,A,B,U){g.has(P)||g.set(P,[]);let O=E.index?E.toNonIndexed():E;g.get(P).push(O.translate(A,B,U))}let v=(E,P,A,B,U,O,F)=>m(new Ri(P,A,B),E,U,O,F),y=(E,P,A,B,U,O,F,H=32)=>m(new To(P,A,B,H),E,U,O,F);v(u,10.7,.24,8.1,0,-.18,0),v(d,10.64,.026,8.04,0,-.05,0),v(u,10.5,.1,7.96,0,.01,0);for(let E=0;E<6;E++)v(E%2?c:l,8.6-E*.14,.105,6.8-E*.32,0,.11+E*.105,-.05-E*.08);v(c,7.56,3.27,4.04,0,2.32,-.53);for(let E=0;E<12;E++)v(h,7.58,.018,4.055,0,.82+E*.27,-.53);for(let E of[-1,1]){for(let P=0;P<4;P++){let A=-2.03+P*1.01;v(l,.17,2.51,.76,E*3.77,2.28,A),v(f,.21,2.32,.61,E*3.77,2.28,A);for(let B=0;B<5;B++)v(B%3?h:p,.23,.038,.6,E*3.77,1.5+B*.39,A);v(l,.26,2.92,.14,E*3.78,2.27,A-.48)}for(let P=1;P<=3;P++){let A=E*P*1.045;for(let B of[1.51,-2.57]){v(l,.93,2.44,.1,A,2.27,B),v(f,.78,2.29,.13,A,2.27,B),v(h,.035,2.3,.15,A,2.27,B);for(let U=0;U<4;U++)v(U===3?p:h,.78,.043,.16,A,1.44+U*.49,B)}}v(f,.53,2.16,.18,E*.28,1.8,1.59),v(h,.034,.7,.1,E*.09,1.7,1.71),v(l,.13,2.5,.34,E*.62,1.92,1.64)}if(v(u,1.49,.33,.5,0,3.06,1.65),v(d,1.46,.04,.5,0,2.9,1.66),r===2){for(let E=-6;E<=6;E++){let P=E*.57;v(f,.54,3.05,.07,P,2.24,2.13),v(h,.026,3.08,.08,P+.275,2.24,2.16);for(let A=0;A<3;A++)v(A===2&&E%2?_:p,.49,.77,.035,P,1.28+A*.94,2.18)}for(let E of[-1,1])v(l,.2,3.26,.4,E*3.78,2.31,2.08),v(u,.67,1.27,.15,E*.35,1.32,2.3),v(h,.024,.56,.03,E*.09,1.26,2.405),v(h,.09,1.65,.12,E*1,1.51,2.86);v(u,3.65,.12,1.1,0,2.28,2.77),v(d,3.65,.028,1.1,0,2.2,2.77)}else for(let E=0;E<6;E++){let P=(E-2.5)*1.36,A=2.04;v(l,.6,.17,.62,P,.79,A),y(c,.26,.31,.15,P,.94,A),y(l,.18,.225,2.44,P,2.21,A);for(let B=0;B<15;B++){let U=B*2*Math.PI/15;y(c,.014,.016,2.4,P+.195*Math.cos(U),2.23,A+.195*Math.sin(U),8)}for(let[B,U]of[[1.05,.25],[3.39,.23],[3.48,.27],[3.58,.31]])y(l,U,U,.085,P,B,A);v(c,.64,.17,.64,P,3.7,A)}for(let[E,P,A,B]of[[3.86,7.95,.2,l],[4.02,8.15,.12,h],[4.27,7.95,.43,u],[4.54,8.24,.14,l],[4.66,8.45,.12,c]])v(B,P,A,5.35,0,E,-.15);for(let E=-16;E<=16;E++)v(l,.14,.13,.15,E*.24,4.52,2.55);if(v(d,7.96,.031,.04,0,4.1,2.54),r){let E=5+i%5;o.target.y=3.9+(E-5)*.23,s.position.set(10,9.7,19+(E-5)*.8),o.update(),o.saveState();for(let P=0;P<E;P++){let A=r===1?Math.floor(P/3)*.68:P*.09,B=7.4-A*2,U=4.55-A*.84,O=5+P*.56;v(f,B,.55,U,0,O,-.15),v(r===1?l:u,B+.11,.08,U+.12,0,O+.265,-.15);for(let F of[-1,1]){for(let H=0;H<12;H++){let ne=(H-5.5)*B/12;v((i+13*P+H*H+F*H)%7<2?_:(H+P)%3?p:f,B/12-.085,.32,.02,ne,O,F*(U/2)-.15),v(r===1?c:u,.047,.55,.09,ne-B/24,O,F*U/2-.15)}for(let H=0;H<8;H++)v((i+7*H+P)%5?p:_,.02,.34,U/8-.064,F*B/2,O,(H-3.5)*U/8-.15)}(P===E-1||r===1&&P%3===2)&&v(d,B+.12,.035,U+.13,0,O+.32,-.15)}v(u,2.7,.52,1.8,0,5+E*.56,-.15),y(h,.02,.06,1.08,.96,5.74+E*.56,-.3),y(d,.05,.05,.1,.96,6.28+E*.56,-.3)}else{let E=(P,A,B,U,O,F)=>{let H=new as;H.moveTo(-P/2,0),H.lineTo(P/2,0),H.lineTo(0,A),H.closePath(),m(new ko(H,{depth:B,bevelEnabled:!1}),F,0,U,O)};E(8.35,1.34,5.43,4.71,-2.86,c),E(7.37,1.12,.05,4.76,2.57,u),E(6.75,.97,.04,4.78,2.62,h),E(6.34,.86,.03,4.79,2.66,u);for(let P of[-1,1]){m(new Ri(4.55,.14,5.66).rotateZ(-P*.316),l,P*2.11,5.39,-.15),m(new Ri(4.48,.035,.05).rotateZ(-P*.316),d,P*2.11,5.39,2.69);for(let A=0;A<3;A++){let B=P*4.65,U=A*2.45-2.4;y(u,.33,.27,.22,B,.17,U),y(h,.05,.055,.6,B,.55,U);for(let O=0;O<3;O++)y(u,0,.43-O*.09,.82,B,.92+O*.32,U,9)}for(let A=0;A<4;A++){let B=P*(1.9+A*.87);y(u,.073,.085,.42,B,.28,3.62),y(d,.07,.07,.09,B,.5,3.62)}}m(new Fo(.27,.026,10,48),d,0,5.14,2.72);for(let P=-1;P<=1;P++)v(d,.044,P===0?.34:.21,.035,P*.106,5.14,2.73)}for(let E of[-1,1])for(let P of[-2.8,-1,.85,2.6]){let A=E*4.78;v(c,.54,.19,.56,A,.16,P),y(h,.045,.064,.48,A,.45,P,8),m(new Uo(.375,1).scale(1,1.6,1),u,A,.98,P)}for(let E of[-1,1]){v(u,15,.09,2,0,-.25,E*5.11),v(u,2,.09,8.2,E*6.45,-.25,0);for(let P=-5;P<=5;P++)v(c,.56,.012,.036,P*1.35,-.198,E*5.11);for(let P=0;P<6;P++)v(l,.65,.01,.13,E*4.82,-.195,4.4+P*.28);for(let P=-1;P<=1;P++){let A=E*5.05,B=P*3.65;y(h,.023,.042,1.6,A,.8,B,8),v(_,.21,.11,.21,A,1.62,B),v(u,.25,.05,.25,A,1.71,B)}v(c,.95,.22,.41,E*2.9,-.07,E*5.54),v(f,.57,.17,.37,E*2.9,.12,E*5.54);for(let P of[-.12,.12])v(_,.03,.062,.09,E*3.38,-.02,E*5.54+P)}for(let[E,P]of g){let A=new mn(cy(P),E);A.receiveShadow=!0,A.castShadow=!E.isMeshBasicMaterial,a.add(A),P.forEach(B=>B.dispose())}let S=document.createElement("canvas");S.width=1536,S.height=96;let T=S.getContext("2d");T.fillStyle="#daffdf",T.textAlign="center",T.font="bold 69px Georgia",T.fillText(e.toUpperCase(),768,73,1470);let M=new ra(S);M.colorSpace=wn;let x=new mn(new br(6.8,.4),new ir({map:M,transparent:!0}));x.position.set(0,4.29,2.56),a.add(x);let b=new Xo(42,70,2399587,1393202);b.position.y=-.33,a.add(b),a.fog=new _o(200713,.026),a.add(new Vo(13303774,1389861,1.4));for(let[E,P,A,B,U]of[[-6,10,6,14155754,2.2],[5,3,-3,3276695,2.3]]){let O=new qo(B,U);O.position.set(E,P,A),E<0&&(O.castShadow=!0,O.shadow.mapSize.set(1024,1024),Object.assign(O.shadow.camera,{left:-10,right:10,bottom:-10,top:10,near:.1,far:40}),O.shadow.normalBias=.025),a.add(O)}let N=new mn(new br(15,12.4),new Pi({color:1257255,roughness:.85}));N.rotation.x=-Math.PI/2,N.position.y=-.31,N.receiveShadow=!0,a.add(N);for(let E of[-4.9,4.9]){let P=new Wo(16768416,4,4);P.position.set(E,1.52,3.5),a.add(P)}let R=()=>t.render(a,s);o.addEventListener("change",R);let k=new ResizeObserver(()=>{n.clientWidth&&(s.aspect=n.clientWidth/n.clientHeight,s.updateProjectionMatrix(),t.setSize(n.clientWidth,n.clientHeight),R())});k.observe(n);let W=E=>{if(E==="reset")return o.reset();let P=s.position.clone().sub(o.target);E==="left"||E==="right"?P.applyAxisAngle(new V(0,1,0),E==="left"?-.27:.27):P.multiplyScalar(E==="in"?.84:1.18),s.position.copy(P.add(o.target)),o.update()};return n.parentElement.querySelectorAll("[data-bank]").forEach(E=>E.onclick=()=>W(E.dataset.bank)),n.onkeydown=E=>{let P={ArrowLeft:"left",ArrowRight:"right","+":"in","-":"out",Home:"reset"}[E.key];P&&(E.preventDefault(),W(P))},()=>{k.disconnect(),o.dispose(),a.traverse(E=>{E.geometry?.dispose(),E.material?.dispose()}),M.dispose(),t.dispose(),t.forceContextLoss()}}var dy=me(()=>{sl();oy();uy()});async function fy(n,e,t,i){let r=await fetch("/world.json").then(z=>z.json()),a=$s(r,r.objects.countries).features,s=matchMedia("(prefers-reduced-motion: reduce)"),o=s.matches,c=innerWidth<650?2048:4096,l=document.createElement("canvas");l.width=c,l.height=c/2;let u=l.getContext("2d",{willReadFrequently:!0}),f=Js(Jg().scale(c/(2*Math.PI)).translate([c/2,c/4]),u),d=Object.keys(e),h=Object.fromEntries(d.map(z=>[e[z][2],z])),p={};a.forEach(z=>{let $=h[z.id]||{Kosovo:"XK",France:"FR",Norway:"NO"}[z.properties.name];$&&(p[$]=z,u.fillStyle="rgb("+(d.indexOf($)+1)+",0,0)",u.beginPath(),f(z),u.fill())});let _=l.cloneNode(),g=_.getContext("2d"),m=Js(f.projection(),g),v=new ra(_),y=!0,S="";function T(z,$={}){let he=[y,z,y?d.map(D=>vp($[D])).join(""):""].join(":");if(he!==S){S=he,g.fillStyle="#000",g.fillRect(0,0,c,c/2);for(let[D,Y]of Object.entries(p)){let se=y?Math.round(255*vp($[D])/4):D===z?128:0;g.beginPath(),m(Y),g.fillStyle="rgb(255,0,"+se+")",g.fill(),g.strokeStyle="rgb(255,153,"+(y?se:0)+")",g.lineWidth=c/5700,g.stroke()}p[z]&&(g.beginPath(),m(p[z]),g.lineWidth=3,g.strokeStyle=y?"rgb(255,255,"+Math.round(255*vp($[z])/4)+")":"#ffffff",g.stroke()),v.needsUpdate=!0}}T("");let M;try{M=new ms({alpha:!0,antialias:!0})}catch{return n.innerHTML='<button id="fallback">Browse countries \xB7 3D unavailable</button>',n.firstChild.onclick=()=>t("list"),()=>{}}let x=new ta,b=new sa(-1,1,1,-1,.01,30);b.position.z=10;let N=new zo,R=new Set,k=0,W=[],E="",P={reveal:{value:1},sunDir:{value:new V(1,0,0)},night:{value:N.load("/night.jpg",()=>be=!0)},land:{value:v},heightMap:{value:N.load("/height.jpg",()=>be=!0)},photo:{value:N.load("/earth.jpg",()=>be=!0)},mode:{value:ol}},A=new Kn({uniforms:P,vertexShader:`
 varying vec2 v;varying vec3 n;
 void main(){v=uv;n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
 `,fragmentShader:`
 varying vec2 v;varying vec3 n;
 uniform sampler2D land,heightMap,photo,night;uniform vec3 sunDir;uniform float mode,reveal;
 void main(){
 vec3 m=texture2D(land,v).rgb;
 float h=texture2D(heightMap,v).r;
 float relief=clamp((h-texture2D(heightMap,v+vec2(-.001,.001)).r)*3.,-.35,.35);
 vec3 sun=normalize(sunDir);
 vec3 N=normalize(n);
 vec3 dx=dFdx(N),dy=dFdy(N);
 vec3 terrain=normalize(N-clamp(dFdx(h)*8.,-.4,.4)*normalize(dx)-clamp(dFdy(h)*8.,-.4,.4)*normalize(dy));
 float light=dot(normalize(mix(N,terrain,m.r)),sun);
 float sheen=pow(max(dot(N,normalize(sun+vec3(0.,0.,1.))),0.),34.);
 
 float edge=1.-max(n.z,0.);
 vec2 grid=v*vec2(540.,270.);
 float dots=1.-smoothstep(.14,.29,length(fract(grid)-.5));
 float fade=1.-smoothstep(.45,1.25,length(fwidth(grid)));
 vec3 earth=texture2D(photo,v).rgb;
 vec3 dark=texture2D(night,v).rgb;
 float dusk=smoothstep(-.17,.26,light);
 vec3 lamps=max(dark-vec3(.07,.10,.15),vec3(0.))*vec3(1.45,1.27,1.1);
 vec3 water=vec3(.002,.043,.05)+vec3(.018,.2,.21)*max(0.,light);
 float lum=dot(earth,vec3(.27,.6,.13));
 vec3 landTint=vec3(.025,.30,.19)+vec3(.33,.60,.47)*(lum*.85+relief*.8+h*.32);
 vec3 afterDark=mix(vec3(.006,.042,.056),vec3(.035,.146,.139)+lum*.084,m.r)+lamps;
 vec3 col=mix(afterDark,mix(water,landTint,m.r)*(.63+.52*max(light,0.)),dusk);
 if(mode==1.) col=mix(water,vec3(.09,.27,.19)+vec3(.64,.63,.41)*(h+relief*1.8)+lum*.27,m.r)*(.88+.23*light);
 if(mode==2.) col=mix(afterDark,earth*(.92+.25*light)+relief*.3,dusk);
 if(mode==5.) col=afterDark+lamps*.36;
 if(mode==4.){
  float level=clamp(4.*m.b/max(m.r,.001),0.,4.);
  vec3 tint=mix(vec3(.035,.145,.118),vec3(.045,.56,.35),min(level,1.));
  tint=mix(tint,vec3(.58,.85,.23),clamp(level-1.,0.,1.));
  tint=mix(tint,vec3(1.,.69,.15),clamp(level-2.,0.,1.));
  tint=mix(tint,vec3(1.,.23,.095),clamp(level-3.,0.,1.));
  float shade=clamp(.74+.29*lum+.16*h+.56*relief+.10*N.z,.58,1.08);
  col=mix(vec3(.006,.041,.044),tint*shade,m.r);
  col=mix(col,vec3(.49,.99,.77),m.g*.5);
  col=mix(col,vec3(.93,1.,.85),smoothstep(.62,.96,m.g));
 }
 vec2 lines=v*vec2(24.,12.);
 vec2 q=abs(fract(lines+.5)-.5)/max(fwidth(lines),vec2(.00001));
 float wire=1.-smoothstep(.15,1.,min(q.x,q.y));
 if(mode==0.)col+=vec3(.01,.048,.045)*wire;
 if(mode==3.)col=vec3(.001,.024,.018)+vec3(.08,.74,.38)*(dots*fade*m.r*.7+wire*.36+m.r*.10);
 if(mode<3.)col+=vec3(.19,.43,.46)*sheen*(1.-m.r);
 if(mode!=4.)col+=m.g*vec3(.15,.56,.37)*(mode==2.?.22:1.)+m.b*vec3(.33,.6,.18);
 col+=vec3(.012,.27,.19)*pow(edge,2.3)+vec3(.43,.98,.69)*pow(edge,11.);
 // Raking light over the North Atlantic, then blend back into live daylight.
 if(reveal<1.){
  float ignite=smoothstep(.0,.28,reveal);
  float spread=smoothstep(.1,.5,reveal);
  float facing=dot(terrain,vec3(-.66,.75,0.));
  float dawn=smoothstep(.58,1.,facing);
  float rim=pow(edge,8.);
  float arc=pow(max(dot(N,vec3(-.66,.75,0.)),0.),10.);
  vec3 ice=vec3(.22,1.,.75);
  vec3 surface=vec3(.006,.022,.024)+vec3(.085,.22,.20)*m.r*(.25+lum+relief);
  float lights=dot(dark,vec3(.299,.587,.114));
  surface+=vec3(.39,1.,.88)*smoothstep(.105,.86,lights);
  surface+=dawn*(.24+.95*lum+.2*m.r)*ice;
  vec3 opening=surface*spread+ice*rim*(.12+.14*spread+arc*1.9)*(.34+.66*ignite);
  opening+=ice*pow(edge,2.4)*(.018+.86*arc)*ignite;
  col=mix(opening,col,smoothstep(.64,1.,reveal));
 }
 gl_FragColor=vec4(col,1.);
 }`}),B=new mn(new Bo(1,192,128).rotateY(-Math.PI/2),A);x.add(B);let U=document.createElement("canvas"),O=U.getContext("2d");n.append(M.domElement,U);let F,H,ne,ye=23,pe=24,Z=1,le=[23,24,1],be=!0,Oe={},Ae=new Set,Ve=!1,st="",Xe=!1,$e=[],lt=0,Q=n.closest("#hero"),Me=n.previousElementSibling,fe=!o&&!Q.inert&&!Q.classList.contains("war"),Le=0,Ee=0,Ze=document.createElement("span");Ze.className="sunrise",Ze.setAttribute("aria-hidden","true");function ze(){fe&&(fe=!1,be=!0,P.reveal.value=1,Q.classList.remove("revealing"),Q.style.removeProperty("--arrival"),Ze.remove(),F&&H&&Re(),document.removeEventListener("pointerdown",ze,!0),document.removeEventListener("keydown",ze,!0),document.removeEventListener("wheel",ze,!0))}fe&&(Q.classList.add("revealing"),n.append(Ze),document.addEventListener("pointerdown",ze,!0),document.addEventListener("keydown",ze,!0),document.addEventListener("wheel",ze,{capture:!0,passive:!0}));let et=new Map;function dt({only:z,pins:$}){Ve=z;for(let[he,D]of et)$.has(he)||(D.remove(),et.delete(he));for(let[he,D]of $){let Y=et.get(he);if(!Y){Y=document.createElement("button"),Y.className="bankPin",Y.dataset.country=he,Y.hidden=!0,Y.innerHTML='<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2 1 8v1h22V8zM4 10h3v8H4zm6.5 0h3v8h-3zm6.5 0h3v8h-3zM3 19h18v1H3zm-2 2h22v2H1z"/></svg>',Y.onclick=re=>{re.stopPropagation(),i(),t(he,!0)};for(let re of["pointerdown","pointermove","pointerup","keydown"])Y.addEventListener(re,_e=>{_e.stopPropagation(),i()});n.append(Y),et.set(he,Y)}let se=D.split(" \xB7 ")[0].split(/ +/).filter(re=>/^[A-Z]/.test(re)).slice(0,2).map(re=>re[0]).join("");Y.dataset.monogram=se||he,Y.classList.toggle("fresh",Ae.has(he)),Y.classList.toggle("burst",R.has(he)),Y.setAttribute("aria-label",D),Y.dataset.hint=D}}function q(){let z=[],$=new Set,he=F<450?12:14;for(let[D,Y,se]of $e.filter(re=>et.has(re[2])).reverse()){if(D<0||D>F||Y<0||Y>H)continue;let re=et.get(se),_e=1/0,Se,Ge;for(let ce of Ve?[0,29,45,61]:[24,34,45,58,74]){for(let Ke=0;Ke<(ce?16:1);Ke++){let De=(Ke-4)*Math.PI/8,ge=D+ce*Math.cos(De),qe=Y+ce*Math.sin(De);if(ge<he+2||ge>F-he-2||qe<H*.04+he||qe>H*.96-he||qe<64&&Math.abs(ge-F/2)<Math.min(195,F*.38)&&F>460||ge>F*.96-52&&qe>H*.89-235&&qe<H*.89+20||E&&Z>2&&Math.abs(ge-F/2)<90&&Math.abs(qe-H/2+46)<18||z.some(([wt,qt])=>(wt-ge)**2+(qt-qe)**2<(he*2+3)**2))continue;let it=ce+Ke*.05;if(!Ve)for(let[wt,qt]of $e){let Sn=(ge-wt)**2+(qe-qt)**2;Sn<(he+6)**2?it+=60:Sn<(he+9)**2&&(it+=8)}it<_e&&(_e=it,Se=ge,Ge=qe)}if(_e<ce+6)break}Se!==void 0&&(z.push([Se,Ge]),$.add(se),re.hidden=!1,re.style.transform="translate3d("+Math.round(Se)+"px,"+Math.round(Ge)+"px,0) translate(-50%,-50%)",Math.hypot(Se-D,Ge-Y)>he&&(O.beginPath(),O.moveTo(D,Y),O.lineTo(Se,Ge),O.strokeStyle="#87ffb4b5",O.stroke()))}for(let[D,Y]of et)$.has(D)||(Y.hidden=!0)}let L=Math.min(devicePixelRatio,2),oe,te,Ie,ie;function Re(){F=n.clientWidth,H=n.clientHeight,ne=Math.min(F*.463,H*.46),ie=fe&&innerWidth>940;let z=Q.getBoundingClientRect(),$=n.getBoundingClientRect();Ie=fe&&!ie?Math.min(48,Math.round($.top-z.top)):0,oe=fe?Math.ceil(z.right-$.left):F,te=fe?Math.ceil(Math.min(z.bottom-$.top,H+80))+Ie:H,M.domElement.style.top=-Ie+"px",M.setPixelRatio(L),M.setSize(oe,te),U.width=F*L,U.height=H*L,O.setTransform(L,0,0,L,0,0),be=!0}new ResizeObserver(Re).observe(n);let Te=z=>z*z*(3-2*z),ve=Math.PI/180,I=(z,$,he)=>Math.min(he,Math.max($,z)),w=z=>new V().setFromSphericalCoords(1,(90-e[z][3])*ve,e[z][4]*ve);function X(z){if(requestAnimationFrame(X),!F||!H||document.hidden||((z-k>3e4||!k)&&(k=z,be=!0),fe&&(Q.inert||Q.classList.contains("war")||s.matches)&&ze(),Xe&&!Q.inert&&!ue.size&&(le[1]+=Math.min(60,z-lt)*.002,be=!0),lt=z,!be))return;let $=o?1:.097,he=((le[1]-pe)%360+540)%360-180;ye+=(le[0]-ye)*$,pe+=he*$,Z+=(le[2]-Z)*$,be=Math.abs(le[0]-ye)+Math.abs(he)+Math.abs(le[2]-Z)>.001;let D=Le?I((z-Le)/2650,0,1):0;fe&&D>=1&&ze();let Y=F/2,se=H/2,re=ne*(Q.inert?1:Z),_e=ye,Se=pe;if(fe){let De=Te(I((D-.04)/.96,0,1)),ge=D*(1.52-.52*D),qe=ie?Math.min(.82*H,.49*Q.clientWidth):H*.73,it=Math.max(ne*1.48,Math.min(qe,F*.99)),wt=ie?F*.34:F*.15;re=it+(re-it)*De,Y=(wt+it)*(1-De)+Y*De,se=(it+H*.008-Ie)*(1-De)+se*De,Se=pe-91*(1-ge),_e=ye+6*(1-ge),P.reveal.value=D;let qt=Te(I(D/.22,0,1))*(1-Te(I((D-.52)/.43,0,1)));Ze.style.left=Y-.66*re+"px",Ze.style.top=se-.7513*re+"px",Ze.style.opacity=String(1.12*qt+.18*(1-D)),Q.style.setProperty("--arrival",Te(I((D-.77)/.23,0,1))),be=!0}B.rotation.set(_e*ve,-Se*ve,0,"XYZ");let Ge=Date.now(),ce=Ge/864e5,Ke=23.44*Math.sin((Ge-Date.UTC(new Date(Ge).getUTCFullYear(),2,20))/864e5/365.2422*2*Math.PI);if(P.sunDir.value.setFromSphericalCoords(1,(90-Ke)*ve,(.5-ce%1)*Math.PI*2).applyQuaternion(B.quaternion),Me.style.width=Me.style.height=2*re+"px",Me.style.opacity=(fe?Te(I((D-.78)/.22,0,1)):1)*Math.max(0,1-Math.abs(re/ne-1)*12),Object.assign(b,{left:-Y/re,right:(oe-Y)/re,top:(se+Ie)/re,bottom:(se+Ie-te)/re}),b.updateProjectionMatrix(),M.render(x,b),n.classList.add("painted"),O.clearRect(0,0,F,H),$e=[],fe&&!Le&&P.photo.value.image&&P.night.value.image&&(Le=performance.now()),fe&&!Le&&!Ee&&(Ee=performance.now()),fe&&!Le&&z-Ee>400&&(Le=z),!(Q.inert||fe)){O.save();for(let[De,ge]of W){let qe=w(De),it=w(ge);O.beginPath();let wt=!1;for(let qt=0;qt<=48;qt++){let Sn=qt/48,ni=qe.clone().lerp(it,Sn).normalize().multiplyScalar(1+.13*Math.sin(Math.PI*Sn)).applyQuaternion(B.quaternion);if(ni.z<0){wt=!1;continue}O[wt?"lineTo":"moveTo"](F/2+ni.x*re,H/2-ni.y*re),wt=!0}O.setLineDash([4,4]),O.strokeStyle="#ffcf81",O.lineWidth=1.6,O.stroke()}if(O.restore(),E&&Zn[E]){let[De,ge,qe]=Zn[E],it=new V().setFromSphericalCoords(1,(90-ge)*ve,qe*ve).applyQuaternion(B.quaternion),wt=F/2+it.x*re,qt=H/2-it.y*re;it.z>0&&Z>2&&(O.save(),O.fillStyle="#ceffdc",O.fillRect(wt-3,qt-3,6,6),O.font="bold 12px monospace",O.textAlign="center",O.shadowColor="#000",O.shadowBlur=4,O.fillText(De+" \xB7 capital",wt,qt-42),O.restore())}for(let[De,ge]of Object.entries(Oe).sort((qe,it)=>qe[1]-it[1])){let ni=function(_l,vi,Ns){O.beginPath(),O.arc(it,wt,_l,0,Math.PI*2),Ns?(O.strokeStyle=vi,O.stroke()):(O.fillStyle=vi,O.fill())};if(!e[De])continue;let qe=w(De).applyQuaternion(B.quaternion);if(qe.z<.04)continue;let it=F/2+qe.x*re,wt=H/2-qe.y*re;if(it<-30||it>F+30||wt<-30||wt>H+30)continue;$e.push([it,wt,De]);let qt=(ge>=25?5:ge>=10?3.7:ge>=4?2.7:1.8)*(F<450?.8:1);if(y){(Ae.has(De)||st===De)&&(O.beginPath(),O.arc(it,wt,10,0,Math.PI*2),O.strokeStyle="#bcffdf",O.stroke());continue}let Sn=ge>=25?"#ff7543":ge>=10?"#ffdc63":ge>=4?"#adff70":"#5de5b4",Ur=O.createRadialGradient(it,wt,0,it,wt,qt*5);Ur.addColorStop(0,Sn+"ec"),Ur.addColorStop(.25,Sn+"80"),Ur.addColorStop(1,Sn+"00"),ni(qt*5,Ur),(ge>=10||st===De)&&ni(qt*2.6,st===De?"white":Sn+"d0",!0),Ae.has(De)&&ni(Math.max(10,qt*3.5),"#a7ffcf",!0),ni(qt,Sn),ni(qt*.51,"#fff6db")}q()}}let ue=new Map;requestAnimationFrame(X);function ae(z){let $=n.getBoundingClientRect(),he=z.clientX-$.left,D=z.clientY-$.top,Y=$e.map(([Ge,ce,Ke])=>[Math.hypot(Ge-he,ce-D),Ke]).sort((Ge,ce)=>Ge[0]-ce[0])[0];if(Y?.[0]<(Ve?12:7))return Y[1];let se=(he-F/2)/(ne*Z),re=(H/2-D)/(ne*Z),_e=1-se*se-re*re;if(_e<0)return;let Se=new V(se,re,Math.sqrt(_e)).applyQuaternion(B.quaternion.clone().invert());return d[u.getImageData(c*(.5+Math.atan2(Se.x,Se.z)/(2*Math.PI)),c*(.25-Math.asin(Se.y)/(2*Math.PI)),1,1).data[0]-1]}let we=!1,Pe=0,ee=()=>{let[z,$]=[...ue.values()];return Math.hypot(z.clientX-$.clientX,z.clientY-$.clientY)};return n.onpointerdown=z=>{n.setPointerCapture(z.pointerId),ue.set(z.pointerId,z),we=ue.size>1,we&&(Pe=ee()),i()},n.onpointermove=z=>{let $=ue.get(z.pointerId);if(!$){i(ae(z),z);return}if(ue.set(z.pointerId,z),ue.size===2){let he=ee();le[2]=I(le[2]*he/(Pe||1),.7,20),Pe=he}else{let he=65/(ne*Z);le[1]-=(z.clientX-$.clientX)*he,le[0]=I(le[0]+(z.clientY-$.clientY)*he,-89,89),Math.hypot(z.clientX-$.clientX,z.clientY-$.clientY)>1&&(we=!0)}be=!0},n.onpointerup=z=>{ue.delete(z.pointerId),!we&&ae(z)&&t(ae(z))},n.onpointercancel=z=>ue.delete(z.pointerId),n.onpointerleave=()=>i(),n.addEventListener("wheel",z=>{(z.ctrlKey||z.shiftKey||document.fullscreenElement)&&(z.preventDefault(),le[2]=I(le[2]*Math.exp(-z.deltaY*.003),.7,20),be=!0)},{passive:!1}),n.onkeydown=z=>{let $=z.key;if($==="Enter")return z.preventDefault(),t("list");$.startsWith("Arrow")&&(z.preventDefault(),le[1]+=$==="ArrowRight"?10:$==="ArrowLeft"?-10:0,le[0]=I(le[0]+($==="ArrowUp"?10:$==="ArrowDown"?-10:0),-89,89),be=!0)},(z,$)=>{if(z==="links"&&(W=$),z==="fly"&&e[$]&&(E=Zn[$]?$:"",le=E?[Zn[$][1],Zn[$][2],4.25]:[e[$][3],e[$][4],2.15]),z==="capital"&&Zn[$]&&(E=$,le=[Zn[$][1],Zn[$][2],13]),(z==="focus"||z==="spin"&&$)&&(E=""),z==="mode"&&(y=$===ol,T(st,Oe)),z==="data"&&(Oe=$,y&&T(st,Oe)),z==="burst"){R=$;for(let[he,D]of et)D.classList.toggle("burst",R.has(he))}if(z==="recent"&&(Ae=$),z==="banks"&&dt($),z==="mode"&&(P.mode.value=$),z==="zoom"&&(le[2]=I(le[2]*$,.7,20)),z==="spin"&&(Xe=$),z==="focus"&&(st=$,T(st,Oe),le=[23,24,1],e[st])){let he=3;if(p[st]){let[[D,Y],[se,re]]=Pg(p[st]);he=Math.max(re-Y,(se-D+360)%360*Math.cos(e[st][3]*ve))}le=[e[st][3],e[st][4],I(58/he,1.25,17)]}be=!0}}var ol,vp,hy=me(()=>{Bf();sl();vf();df();ol=4,vp=n=>n>=25?4:n>=10?3:n>=4?2:n>0?1:0});var my,py=me(()=>{my=[{id:"B_wa",org:"Western Alliance Bank",c:["US"],cat:"Data breach",impact:"The bank disclosed exposure of customer information through a file transfer tool.",confidence:"Reported",aliases:[],records:"Nearly 22,000 customers",loss:"",articles:[{title:"Western Alliance Bank \xB7 Data breach",source:"The Record",date:"2025-03-18T18:00:03.000Z",link:"https://therecord.media/western-alliance-bank-data-breach"},{title:"Western Alliance Bank Discloses Data Breach Linked to Cleo Hack",source:"SecurityWeek",date:"2025-03-18T07:00:00.000Z",link:"https://news.google.com/rss/articles/CBMimAFBVV95cUxNdVIyblBtX0ZIWDU1SEtucFk3ZWhoMXA4SnZfaGZndWN4Qm1ZU3I4QTlZdWFiNkNFMkhZanF6akVTU1VGQlVlVnRuSFBqUDB6a09weHZfWEVzU0ZPQ1hFM0JWV3BFcGZHT3k4clIwRmZFWXIzTEhkenNYSDA4M29SaTIzUmVYaFY1UElGMnhhSkJkNE5mcFRiQw"},{title:"Western Alliance Bank Discloses Data Breach Impacting Nearly 22,000 Customers",source:"Bitdefender",date:"2025-03-19T07:00:00.000Z",link:"https://news.google.com/rss/articles/CBMiywFBVV95cUxPZVhWSG1vMWZFU2FYclZIUnBTTmlSMlFheS1TT3h6V1hEaXl3eUhNSmFMb085cUgzdDJYNHdHVGlYTlhYa1UyYWVGQXVlQnRlT2o3UEdKdkNnZXY4OUp6ZUEzeUZhR0FlS0VpeHNjY1JHczZvelZPMTY5SDZ1emRURWdwYU9lUHZGNXVIdm5sSEhpaE8zdGF5Q3V6NXJIMTJxVnFhQl9GNTE2VS0zb3VqUHVCOWswVkxDYldtVXpJMG9tc2J3UUhfdWU3VQ"}]},{id:"B_sepah",org:"Bank Sepah",c:["IR"],cat:"Disruption",impact:"Card payments and withdrawals were disrupted. Predatory Sparrow claimed responsibility.",confidence:"Reported",aliases:["sepah bank"],records:"",loss:"",articles:[{title:"Bank Sepah \xB7 Disruption",source:"The Record",date:"2025-06-17T11:49:44.000Z",link:"https://therecord.media/pro-israel-hackers-claim-attack-on-iranian-bank"}],group:"predatory sparrow"},{id:"B_iran",org:"Iranian banks",c:["IR"],cat:"Disruption",impact:"Iran says card-based banking hit by cyberattack on three lenders",confidence:"Reported",aliases:[],records:"",loss:"",articles:[{title:"Iran says card-based banking hit by cyberattack on three lenders",source:"Reuters",date:"2026-06-23T07:00:00.000Z",link:"https://news.google.com/rss/articles/CBMitgFBVV95cUxNRHhTemlqM2FLbkZLRG9tYmpfMVBxREt3dGF3QUNuOE9xLWF5U1A4bXYyVmc1OW1VbmtvZld3d21VNG5wYkRXYzAtRVl5QkN3eDBuc3NDRE54RVpFNUlfRW5lWWYxTWhDRDYtMUtYR1FYYURuclhRZndvMlRlRkl3M0EzYXpjS1c3SVhrcHZaNzdqNjVvUktlUkFKV3d3czRTcWFuZ2VtLWQ0SV9OYUdMMmdMdnpVdw"}]},{id:"B_baroda",org:"Bank of Baroda",c:["IN"],cat:"Intrusion",impact:"Employee email was compromised. Access to core banking systems was not confirmed.",confidence:"Reported",aliases:[],records:"",loss:"",articles:[{title:"Bank of Baroda \xB7 Intrusion",source:"The Record",date:"2026-07-28T14:46:04.000Z",link:"https://therecord.media/india-bank-of-baroda-reports-cybersecurity-incident"}]},{id:"B_korea",org:"South Korean banks",c:["KR"],cat:"Intrusion",impact:"Officials investigated a campaign across multiple institutions.",confidence:"Reported",aliases:[],records:"At least 68,000 people",loss:"",articles:[{title:"South Korean banks \xB7 Intrusion",source:"The Record",date:"2026-10-06T15:33:03.000Z",link:"https://therecord.media/south-korean-bank-hacks-ai-agents"}],ai:"South Korean officials suspected AI agents in the campaign."},{id:"B_jan",org:"Janata Bank",c:["BD"],cat:"Disruption",impact:"Janata Bank website hit by cyberattack despite being taken offline",confidence:"Reported",aliases:[],records:"",loss:"",articles:[{title:"Janata Bank website hit by cyberattack despite being taken offline",source:"Prothom Alo English",date:"2026-10-25T07:00:00.000Z",link:"https://news.google.com/rss/articles/CBMiVEFVX3lxTE1UNkhuY2UxUHFoZVNwTi1rb0pmTzlqQXFJUjdnQjZaUFBnd2hqR2pDYTdJaE4wZVNoOW55YXJsSmlvY1JOX0Y5RTMyaDlEZzFZdTg2StIBYkFVX3lxTE1CVDdaRnltM1dmbTBKUEg1T0gySHNSV1dWNkRaVTJQTDZGTVlDenJMRk9ZY2tUTUVHU2IyekZ3dEVyc1JVZ1hFY2k0dUhKM1FCQVQxSWJtYmVwYmpXbGpBT0dR"}]},{id:"B_arkea",org:"Cr\xE9dit Mutuel Ark\xE9a",c:["FR"],cat:"Intrusion",impact:"Unauthorized transfers affected the bank\u2019s own account. The bank reported no access to customer accounts.",confidence:"Reported",aliases:["arkea"],records:"",loss:"\u20AC100 million reported missing initially. Final loss unknown.",articles:[{title:"Cr\xE9dit Mutuel Ark\xE9a \xB7 Intrusion",source:"The Record",date:"2026-11-04T19:01:55.000Z",link:"https://therecord.media/french-bank-confirms-cyber-heist"},{title:"French bank Credit Mutuel Arkea says \u20AC100 million missing after cyberattack",source:"Reuters",date:"2026-11-05T08:00:00.000Z",link:"https://news.google.com/rss/articles/CBMixgFBVV95cUxObnU2SlpvVWVvS09oNFhpM25OcnhQeDhHLVF5SC1HSjZSY2dUMVZ1eFlyX1J6OGxyQVctbVRGRnF6X2luaFhnZVlaTmRnaTl3MXd2YnVONS1fbFZhQ2xBUFZmR3JETFQwTWh6cjF1Ty0yMjFlTjRDN2QwVzFFekhPZTMwY19la3QxdldNUUhFbFVoRjNtOXdFSTNlMzBHRU1JRnlaWUxUY01RVHUyeTUtYjZDSDhPUjFlOXcwV3B5Nkkzakh0c1E"},{link:"https://gbhackers.com/french-bank-credit-mutuel-arkea-cyberattack/",source:"GBHackers News",title:"French Bank Cr\xE9dit Mutuel Ark\xE9a Cyberattack Losses Could Reach \u20AC220 Million",date:"2026-12-23T11:15:56.000Z",seen:"2026-12-24T01:07:49.485Z"}],money:["EUR",1e8]},{id:"B_ghana",org:"Ghanaian banks",c:["GH"],cat:"Disruption",impact:"The central bank reported disruptions across financial institutions.",confidence:"Reported",aliases:[],records:"",loss:"",articles:[{title:"Ghanaian banks \xB7 Disruption",source:"The Record",date:"2026-11-30T21:17:39.000Z",link:"https://therecord.media/ghana-cyberattack-financial-system"}]},{id:"B_bred",org:"BRED Banque Populaire",c:["FR"],cat:"Data breach",impact:"Customer identifiers and IBANs were exposed. The bank restricted online access.",confidence:"Reported",aliases:[],records:"Fewer than 3% of 1.7 million customers",loss:"",articles:[{title:"BRED Banque Populaire \xB7 Data breach",source:"The Record",date:"2026-12-03T16:14:20.000Z",link:"https://therecord.media/france-cyberattack-bred-breach"}]},{id:"B_nab",org:"National Australia Bank",c:["AU"],cat:"Disruption",impact:"National Australia Bank says cyberattack disrupts banking services",confidence:"Reported",aliases:["nab"],records:"",loss:"",articles:[{title:"National Australia Bank says cyberattack disrupts banking services",source:"Reuters",date:"2026-12-09T08:00:00.000Z",link:"https://news.google.com/rss/articles/CBMiywFBVV95cUxPeUtYLUUxajZRWmZYSlRRcHUyd0tXbXpTUEQwSFJFc2FjRVFWZUdBd1NsNmNYYVhjQWxfQ2YyT3A4d3JKNUowd2lGUHhXNTM1ODZ1ZHF0UW9QQS1jUnpzZzZJUjliV0dWd3FXNXMyREtvNTJaWi1TckV3bWIzTkdzU0lSMmt4ajk5UUVZekdMVF9GZmtjeVQ4cFBtMUdxR3JYMm9uSVlyZU1sS2hhMEVxTWJLS0pOZUlKdXJ6YVlQRFpsRXZaaXplMXpRdw"}]},{id:"B_ibc",org:"International Bank of Commerce",c:["US"],cat:"Data theft",impact:"The bank reported theft of customer account details and Social Security numbers.",confidence:"Reported",aliases:["ibc bank"],records:"",loss:"",articles:[{title:"International Bank of Commerce \xB7 Data theft",source:"The Record",date:"2026-12-09T17:32:48.000Z",link:"https://therecord.media/texas-bank-cyberattack-ransomware"}]},{id:"B_hunt",org:"Huntington Bank",c:["US"],cat:"Intrusion",impact:"Huntington investigates claim that hackers breached systems",confidence:"Claim",aliases:["huntington"],records:"",loss:"",articles:[{title:"Huntington investigates claim that hackers breached systems",source:"American Banker",date:"2026-12-11T08:00:00.000Z",link:"https://news.google.com/rss/articles/CBMimwFBVV95cUxOQXdXbk1Sb3lTNjlTbjQyWmpVSUl5Q3BpRUNtMDhxMlB2eUpablBtOTlaSmRycFB2S1hCM3FhYUNXaW05eGJtMExINUFsWXJ5N0Z4WVpIVmdiS3RKUUVEeHlGNkxvTk9YbGEtVXNGVndzQ1dXMk9nMGRkQnR2cXBMRzVFYXMxc25La2tCYTRTRmd5WVp0SHNBNnlwcw"},{title:"Investigation into cyber \u2018incident\u2019 at Huntington is ongoing, bank says",source:"Crain's Cleveland Business",date:"2026-12-14T19:34:00.000Z",link:"https://news.google.com/rss/articles/CBMilwFBVV95cUxObWI1NEtYYWZWV0IwSEVVdGhpU3ZWdHVSWk9nT1hiNGF2bUlMV0d3N1MtbWVtZFk3UjVybUtTT0FEOWF6b0loMDhTbFNOTVBfN05YOVNldWNsS0tmMTdjUWNtM3ZkcmdhcGdqT015b0hQSHZLbVA2cTRkQjdsMU1CM2o1TVYtRHNJcFIzeWo4SWhnUW5keV9j"}]},{id:"B_art",org:"Artea Bank",c:["LT"],cat:"Data breach",impact:"Lithuania probes data breach affecting 25,000 Artea Bank customers: Report",confidence:"Reported",aliases:[],records:"25,000 customers reported",loss:"",articles:[{title:"Lithuania probes data breach affecting 25,000 Artea Bank customers: Report",source:"Anadolu Ajans\u0131",date:"2026-12-14T08:00:00.000Z",link:"https://news.google.com/rss/articles/CBMiswFBVV95cUxQWmxrSko0RWFzSXZzMEt5MXlwQllmTWtjdEh4OWk0enROczFFeXdJZzhENGhNN2pYb1NjVHo0OG1rZlNDVjdfT3Q5bjNfMDRTMUVaM1JjbzY4aHRDb1I0em5qYTB4MnM1VkhJV0N1UEx5OUh2OEZJeWR4a2pzbno5TnlGOWttVV9rUVR2LWlxcFh1UFJiS0dRcWFyY1kwTjhCQXNsa240ZHNoQjYyallQd082aw"}]},{id:"B_buck",org:"Buckeye State Bank",c:["US"],cat:"Data breach",impact:"Buckeye State Bank Data Breach Exposes Social Security Numbers",confidence:"Reported",aliases:[],records:"",loss:"",articles:[{title:"Buckeye State Bank Data Breach Exposes Social Security Numbers",source:"Claim Depot",date:"2026-12-18T18:37:54.000Z",link:"https://news.google.com/rss/articles/CBMic0FVX3lxTE5ETld6YlJKbFhTMWxVamFPNGgxWWpwcWtkSmZGUmpSZnR3ZWZraWtPcjZoNzFxWGpVWjc0N1FNUEdqbGMzM1JrUHhzRTRFMF93em83V1cydXhmQl9CdlJCS0NzaFNZWWVHQkhMLVRzX0d2MVU"}]},{id:"B_amp",org:"AMP Bank",c:["AU"],cat:"Data breach",impact:"Australian Shares Close Higher; AMP Bank Discloses Data Breach",confidence:"Reported",aliases:[],records:"",loss:"",articles:[{title:"Australian Shares Close Higher; AMP Bank Discloses Data Breach",source:"Yahoo Finance Australia",date:"2026-12-18T05:37:00.000Z",link:"https://news.google.com/rss/articles/CBMiiwFBVV95cUxPbTBkLWwyb0o5Z3BmcUVXZ3RfM1NmTDRtLTVyMFhxYS00cXMtYnF3VTI4cm5RMjlHc0g2YTdNdTVoVHd3LVRnMUdRMEdvOTlncmc4emYtYXIxUHpvRGkzWENrY1pMcnZBWWZIZjBjaGdyUF9YdW5OZFFlMlU0SHJ6aUVmYTcyYXZiU1pJ"}]},{id:"B_maha",org:"Bank of Maharashtra",c:["IN"],cat:"Intrusion",impact:"Investigators reported funds frozen and a partial return to the BCCI. Frozen funds do not establish the final recovery.",confidence:"Reported",aliases:[],records:"",loss:"\u20B992.54 crore alleged theft \xB7 \u20B917 crore frozen",articles:[{title:"Bank of Maharashtra \xB7 Intrusion",source:"The Indian Express",date:"2026-12-20T09:34:56.000Z",link:"https://indianexpress.com/article/cities/pune/bank-of-maharashtra-cyberattack-17-crore-frozen-recovered-bcci-11013732/"},{title:"IP addresses used in Bank of Maharashtra cyberattack flagged a month ago: Probe",source:"The Indian Express",date:"2026-12-23T01:49:38.000Z",link:"https://news.google.com/rss/articles/CBMi1wFBVV95cUxOOUxkbUd4QzRNd1lQVkV6TW5sZHBzdW5Pdkk3WTc2RFcwQjh0YlkzQXhSWi14eW5neV9wTW92cTEwOENDVVpuMFh5QnVQa3FRYVBRcEs3enJlY0hJdkg0QzBHR1ZEcHFsTld2YzVxVjFEMHJ3OHhFRlo4TGhjWW1MNDRVbmtSS1NTb2R4TWlaWE85eGh0ZFFaUGd1YW1OVEczbVgzSWF0TWU1N19qeG5IYlNnOGpGUktwRkJxRDdYNC1sSHVtY1pJaDR0SzF1SV9wQnRHUjEtSdIB3gFBVV95cUxPSDF3dzRSUTdxUUF1aUF3N0U5QVpRaXJzNDgwR2JpalBuSEVBaDNfN1pwa1lub0Fuamp4Nm5uMU9TTExYZ20yUDdNc0QtMEt0VW5Rd1BQY2dhMkN0d1NsNWZBa0lYTkV5NENXWklzTlJab2JMU3BWa0xELVgwRFZnbUoyTkljNW5hMlRMbTJ2ZmJ3WEVVaGpCVEpLVmNhQmZtbFdOa01mdmRrSW02TmI2RGg3enRmcV90RUw3dUN4NnhMb1RpNFdPb0JGVUdMeUh1Qkt4UmdJUHctNmc4V0E"},{title:"Bank of Maharashtra files cyber incident disclosure",date:"2026-12-19T08:37:26.000Z",source:"NSE \xB7 Bank disclosure",link:"https://nsearchives.nseindia.com/corporate/MAHABANK_19122026140726_LettertoSE_Cyber_breach_incident_19122026.pdf"}],money:["INR",9254e5]},{id:"B_cgd",org:"Caixa Geral de Dep\xF3sitos",c:["PT"],cat:"Disruption",impact:"Online access was disrupted. The bank reported no loss of customer data.",confidence:"Reported",aliases:["portugal largest bank","portuguese bank cgd","caixa geral","cgd"],records:"",loss:"",articles:[{title:"Portugal's largest bank targeted by cyberattack",source:"The Brussels Times",date:"2026-12-23T00:07:57.000Z",link:"https://www.brusselstimes.com/business/2461347/portugals-largest-bank-targeted-by-cyberattack"},{title:"Portugal\u2019s largest bank suspends online services after cyberattack",source:"Anadolu Ajans\u0131",date:"2026-12-21T14:48:17.000Z",link:"https://news.google.com/rss/articles/CBMiqgFBVV95cUxQQWNrUzUtYmdUYkJvNVRIdlR2ZHNkRTFoY0liWXR4VkxiQUNPSmJxOWpSZ09OTzlyODJKRWpVSVRFay12XzE2UWgyUHFsa3NfX19hLWtVSlhib1c4U00tZ0h4NFBiRzFGWnBQMDA0NzdvWWFySTJmQTczM0xEV1ZNSUQxc0dNY19maDJhbTgyYzZtdllYTE1JdllROWFkRXE5X0R3bUJSX29Hdw"},{title:"Portugal\u2019s largest bank Caixa Geral de Depositos targeted by cyberattack",source:"The Straits Times",date:"2026-12-22T00:05:00.000Z",link:"https://news.google.com/rss/articles/CBMizwFBVV95cUxNcjYyU3NXcjRNaWdkLWlZUEkyeTVuSHBSaVdqTWpHTEprM1VJRW1YR3gteWdwdjh1QTlUUlh3Z3AzX1ZJeDdnc3d1NEloR01XOURFQjA0OTdrMkt3NzFKTElVdGJxUDdOR2FWNC1RUXB1YXZXUXJRNUdKY1J1bXhrbmJScTB5elJsTEJrcm9YcUhsTjNNd19ONDNsZUFCdmRwb3NlSkd1WGQxZEpVaFdDcDNacUxSRHJ5ZjdQaGFFSUY4cjNtU1pfeVVDVGlXWTg"},{title:"Portugal\u2019s Largest Bank Hit by Cyberattack Ahead of Holidays",source:"Yahoo",date:"2026-12-23T19:24:45.000Z",link:"https://news.google.com/rss/articles/CBMimgFBVV95cUxNcTVFLUtXbWNFak5xTWFLVFE3amtMNlJ1d29JMHVvZTFSVFhsZlFvQXJjZ3pTeVMxYXphR2VfSkVUUHhFR1ZRSGstTFNzQUExdVVmSzVPUEw1c1lRa01LVDRDUVN3a0E0TWJ1T2FGYnNjWjY0TDlsQzJZUUlaZC1iYXREYU94Vm42Wk1NeDhnLTBXcmZrX0FueWhB"},{title:"International News: Portugal\u2019s largest bank suspends online services following cyberattack",source:"Belize News and Opinion on www.breakingbelizenews.com",date:"2026-12-23T20:27:57.000Z",link:"https://news.google.com/rss/articles/CBMi0AFBVV95cUxQUlVSREhXMk1ZY3hpWmtWSlpFelo5aXd6T0Vnc2ZIVWFha1lqUzJVWUhSR2VpdmlmN2VrX3ZMeHpUa3UxZlhuei04ZEtyQ2tYYVRVdHExejZTVm1sT1VlNGFXV0g5YTBzNkRKODNram9TTU5hTXJOZTlSMENNUDZJX01XNWJ1M0prSWF4ai0zaGxTUWlweHppNm91WFBxUF9HMmRsSnFrd2VlUVVreGgxNi02R2lCR2RrUmg1bUJGYjNNQmtQbzN2Uy1rVUlMQTZ0"}]},{id:"B_arg",org:"Argenta",c:["BE"],cat:"Data breach",impact:"Argenta hacked: Belgian bank victim of a data leak",confidence:"Claim",aliases:[],records:"",loss:"",articles:[{title:"Argenta hacked: Belgian bank victim of a data leak",source:"French Breaches",date:"2026-12-21T14:11:00.000Z",link:"https://news.google.com/rss/articles/CBMipwFBVV95cUxQZW1yQ3IyREUtLU41NTYyalNUTVAyTjFhMFh1V3UxTk54Q2J2bV9lU1pRVDgyVU5JWHV2S1hrWDFLZENsdWpXUU1hV1ptNEZhdFJFdEdsTURqQzN5Q3EtRktuVmhHVWJzQkRWZEo5OXhBT3Vqejg4Z05xWEVyRDFLZ0QzTnBwY1VCQUxibGxvM1dWQTZ4cTl5RmJTTWFMUjc4LUhKeWVDWQ"}]},{id:"B_tw",org:"Cathay United Bank",c:["TW"],cat:"Intrusion",impact:"The bank reported abnormal login attempts and no personal data leak.",confidence:"Reported",aliases:["cathay united"],records:"",loss:"",articles:[{title:"Cathay United Bank reports no personal data leaked after cyberattack in Taiwan",source:"Taiwan News",date:"2026-12-22T02:16:00.000Z",link:"https://www.taiwannews.com.tw/news/6491498"}]},{id:"B_bz",org:"Belize Bank",c:["BZ"],cat:"Disruption",impact:"Online services were taken offline following unauthorized activity.",confidence:"Reported",aliases:[],records:"",loss:"",articles:[{title:"Belize Bank \xB7 Disruption",source:"Greater Belize Media",date:"2026-12-22T18:20:28.000Z",link:"https://www.greaterbelize.com/belize-bank-digital-banking-stays-offline-after-unauthorized-activity-confirmed/"},{title:"PM Confirms Cyberattack on Belize Bank Ahead of Christmas",source:"Love FM Belize",date:"2026-12-23T03:18:24.000Z",link:"https://lovefm.com/pm-confirms-cyberattack-on-belize-bank-ahead-of-christmas/"},{title:"Belize Bank confirms cyberattack as online and mobile banking remain offline days before Christmas",source:"Belize News and Opinion on www.breakingbelizenews.com",date:"2026-12-23T17:23:33.000Z",link:"https://news.google.com/rss/articles/CBMi3gFBVV95cUxPSGlXZElzT2hUNTJORmxYbG1iS1ctUlhqS1ZoaDR1Tl8zX1d2T1cweTMwU3B1UE90ckgxN2JScFZmNVZNd09JUkxoUFpCc1RQRWt3NXFYUmJKRXFkbVo2LU9ieFlBSDZsY2JsT2NjdVQ0YzFCSjRZVnZkMEZudFR1S1pQenNZTHJ6a0l0bHR5Y2toMWREbUx1Rm5PRUFTUTR6RWlTUzJ0cEw3cFFGSmY3MXdZSTFtbEJkS1dkU3gzZ3I5b2VIZUYzNHhacG4tLUVVZU9ZNTNQYTlEWTVxS1E"}]},{id:"B_psb",org:"Punjab & Sind Bank",c:["IN"],cat:"Intrusion",impact:"The bank reported an attempted intrusion and no initial loss of customer funds.",confidence:"Reported",aliases:["punjab and sind bank"],records:"",loss:"No initial loss reported",articles:[{title:"Punjab & Sind Bank \xB7 Intrusion",source:"India Today",date:"2026-12-23T09:33:25.000Z",link:"https://www.indiatoday.in/technology/news/story/punjab-sind-bank-flags-cyber-attempt-says-customer-funds-and-services-safe-3067394-2026-12-23"},{title:"Punjab & Sind Bank reports attempted cyberattack with no financial loss",source:"TechGig",date:"2026-12-23T23:39:43.000Z",link:"https://news.google.com/rss/articles/CBMi7wFBVV95cUxPWjViYUxaeHdkcEpUYkdvOUJHbFBSeXM5UkZWQ1dDX0JxRXRSdTJ5ay1oSF9YYUtxdVFSbERIaGlneHRhM2Noc0NGZVNQejVON1VTWWl0c2ptLTlXQjNNcS1FdGpSblg1dEttTnJkNFJUbERTaHVEVjVHZ20zSDVYcU1qeFlEWjFPUU1ESnZBNnJwWGRYVlZ3VzJDSm9QcVJ6emlPUWYwSHNpazJqT1M2Sk9mVXZyNlVmNG9ULVVVUXIzQXhhelNocmhfenZUMGJ0eXBVOUdkSlI5R2QwN0VuV3MxQk01bHJxelRjenVzUdIBvwFBVV95cUxNVTN0b3NLRHRPOFllN0k5REt2eVJRdHU4TzNralB0R0pBX2Exa29Vd0JNVlF4UExWdHZmQ2otZFZhMW1kcFNQdlczUEZONXluLXhSbkRVdEUtRG1YWjAyUTdGLWNmNWF4c0xHa1NfamNjdTVrbUM5enNYRU42Q2lxQkI1QzVoUTFwQ3kxQVBKVDlUUVlpMkh4RW1GYnRQUzFlRFoyWUNyVHpkaG9PcEd5VzlhXzduRDU0YUIzRnE1RQ"},{title:"Punjab & Sind Bank discloses attempted intrusion",date:"2026-12-22T18:05:47.000Z",source:"NSE \xB7 Bank disclosure",link:"https://nsearchives.nseindia.com/corporate/PSB_22122026233547_bsense22122026.pdf"}]},{id:"B_finwise",org:"FinWise Bank",c:["US"],cat:"Data breach",impact:"An insider accessed data held for American First Finance. The reported customer count is specific to that partner.",aliases:[],confidence:"Reported",records:"689,000 partner customers",articles:[{title:"FinWise Bank \xB7 Data breach",source:"BleepingComputer",date:"2025-09-15T00:00:00.000Z",link:"https://www.bleepingcomputer.com/news/security/finwise-insider-breach-impacts-689k-american-first-finance-customers/"}]},{id:"B_postale",org:"La Banque Postale",c:["FR"],cat:"Disruption",impact:"A DDoS incident disrupted access to mobile and online banking. Card payments and ATM withdrawals continued.",aliases:[],confidence:"Reported",records:"",articles:[{title:"La Banque Postale \xB7 Disruption",source:"The Record",date:"2025-12-22T00:00:00.000Z",link:"https://therecord.media/la-poste-france-ddos-disruption-days-before-christmas"}]}]});function Qn(n){let e=new URL(n);e.hash="";for(let t of[...e.searchParams.keys()])/^(utm_|fbclid|gclid|ref$|mc_)/i.test(t)&&e.searchParams.delete(t);return e.searchParams.sort(),e.href.replace(/\/$/,"")}function vy(n){let e=0;for(let t of n)e=Math.imul(e,31)+t.charCodeAt(0)>>>0;return e.toString(36)}function yy(n,e,t){let i=new Map,r=new Map,a=new Map;function s(l,u){if(!u)return;let f=[pa(u.org),...u.aliases||[],...gy[l]||[]];for(let d of f)d.length>2&&!["kansas","unknown","not available"].includes(d)&&i.set(d,l)}for(let[l,u]of n)(u.aliases||l.startsWith("L")||gy[l])&&s(l,u);for(let l of e)l.id&&n.has(l.id)&&r.set(l.title.normalize().toLowerCase().trim(),l.id);let o=[...Object.entries(t).flatMap(([l,u])=>[pa(u[0]),...zE[l]||[]].map(f=>[f,l]))].sort((l,u)=>u[0].length-l[0].length);function c(l,u){let f=n.get(u);f&&(l.item=f,l.id=u,f.reports.push({normalized:l.normalized,lang:l.lang,link:l.link,source:l.source,title:l.title,date:l.date,seen:l.seen}),r.set(l.title.normalize().toLowerCase().trim(),u))}for(let l of[...e].reverse()){if(l.id||l.seeded||l.origin==="filing")continue;let u=l.normalized||l.title,f=pa(u),d=l.title.normalize().toLowerCase().trim();if(r.has(d)&&eo(n.get(r.get(d)),l)){c(l,r.get(d));continue}if(!/\b(?:breach(?:es|ed)?|ransomware|cyber ?attacks?|cyber incident|hacked|hacks|hack|data (?:leak|theft)|stolen|stole|steal|leak(?:s|ed)?|expos(?:es|ed|ing)|ddos|unauthorized access|compromised|attack on|cyber intrusion|hit by|intrusion)\b/.test(f)||/\b(?:analysis|rethinking|opinion|regulatory|preparing|simulation|behind a wave|could|might|would|prevents?|thwart|fears?|vulnerabilit\w*|flaws?|tips|how to|simulation|drill|patches|training|at risk of|denies|averted|foiled|avoids?|no evidence of|no breach|no cyberattack|precautionary|disaster recovery plan|not breached)\b/.test(f))continue;let h=/\b(?:settlement|lawsuit|arrested|sentenced|indicted|guilty|fined|roundup|recap|anniversary|dies|charged|extradited|charges|conviction|last year)\b/.test(f),p=u.match(/(?:\b(?:at|against|on|hits?|targeting|targets?|breach(?:es)?|compromises?|hacks?|from|attacks?)\s+)([^,;:]{2,72}?)(?=\s+(?:exposes?|affects?|impacts?|disrupts?|in |after |as |leaves|leaks?|confirmed|affecting |exposed |records |data |customer |and |using )|[,;:]|$)/i),_=u.split(/(?:['’]s)?\s+(?:hit by|targeted by|falls victim|reports?|suffers?|faces?|was |confirms?|discloses?|warns?|announces?|acknowledges?|reveals?|says?|breached|hacked|attacked|notifies|investigates?|shuts|systems? |customer |victim of|dealing with|experiences?|ransomware|security breach|cyber ?attack|data (?:theft|breach|leak)|breach|compromised|has been|strike|leaks?|exposes?)\b|[:;,]/i)[0],g=(/^(hackers?|cyber|breach|attack|ransomware|data |unknown|threat |criminal|suspected|new |[a-z]+ gang)/i.test(_)&&p?p[1]:_).replace(/^(the |a |an )/i,"").trim();if(/\b(?:bank|hsbc|santander|barclays|citibank) (?:customers|users|vendors?|contractors?|service providers?|suppliers?|accounts?)\b/.test(f))continue;let m=[...i].filter(([E])=>vs(f,E)).sort(([E],[P])=>f.indexOf(E)-f.indexOf(P)||P.length-E.length)[0],v=/\b(?:another|second|separate|again|unrelated|new incident)\b/.test(f);if(m&&!v){let E=a.get(xy(n.get(m[1]).org));if(E&&eo(E,l,h)){c(l,E.id);continue}let P=n.get(m[1]);if(!E&&eo(P,l,h)){c(l,P.id);continue}}if(l.origin==="search"&&!m&&!/^(?:[\p{Lu}][\p{L}&.-]* +){1,5}Bank(?: of [\p{Lu}][\p{L}]+)? (?:reports?|confirms?|discloses?|suffers?|hit by|hacked|breached|data breach|cyberattack|investigates?)\b/iu.test(l.title)&&!yp.some(E=>E[2]==="Finance"&&E.slice(3).some(P=>f.startsWith(P+" "))))continue;if(h){let E=[...a].find(([P])=>P.length>=5&&vs(f,P))?.[1];E&&c(l,E.id);continue}if(/\b(?:202[0-5]|201\d)\b/.test(f)&&!/dating back/.test(f))continue;let y=yp.find(E=>l.target&&E[0]===l.target)||yp.find(E=>E.slice(3).some(P=>vs(pa(g),P)||vs(f,P)&&/^(?:hackers?|data breach|ransomware)/.test(f))),S=y?.[0]||n.get(m?.[1])?.org||g;if(!y&&(S===l.title||S.length>72||/^(?:hackers?|police|investigation|officials?|companies|victims|ransomware|security|threat actors?|data|cyberattack|breach|cyber|new|researchers|how|why|attack|report|over |\d)/i.test(S)||!/\p{Lu}/u.test(S)))continue;let T=pa(g),M=o.find(([E])=>E&&vs(T,E)),x=l.country||y?.[1]||M?.[1]||(/^(?:US|U\.S\.)\s/.test(g)?"US":y?.[1]||n.get(m?.[1])?.c[0]),b=xy(y?S:M&&T.startsWith(M[0]+" ")?T.slice(M[0].length+1):S);if(!b||/^(?:bank|hospital|victim|organization|government|agency|company|firm|users|employees|customers|personal information|unknown|university|major bank|data breach)$/.test(b))continue;let N=l.category||(/ransomware/.test(f)?"Ransomware":/ddos|disrupt|offline/.test(f)?"Disruption":/stole|theft|steal/.test(f)?"Data theft":/breach|leak|expos/.test(f)?"Data breach":"Intrusion"),R=a.get(b)||[...a].find(([E])=>E.length>=5&&vs(f,E)&&!/^(?:bank|city|university|hospital|energy|government|technology|schools|banks|institutions)$/.test(E))?.[1];if(R&&(!x||!R.c.length||R.c.includes(x))&&!v&&eo(R,l)){!R.c.length&&x&&(R.c=[x]),c(l,R.id);continue}let k="A"+vy(b)+"-"+vy(l.link),W={id:k,title:l.title,date:l.date.slice(0,10),org:S,c:x?[x]:[],cat:N,sector:y?.[2]||VE(T),impact:"Publisher headline indicates a possible incident. Scale, attribution and consequences have not been independently verified.",coverage:"Feed",confidence:"Automated",evidence:"Automatically grouped by named target and reporting window. "+(x?M?"Country named in the target description.":"Country from the organization directory or target label.":"Target location unresolved."),reports:[],links:[],actor:"Unknown",motive:"Unknown",ai:/\bai (assisted|driven|powered|enabled)\b/.test(f)?"Explicit AI involvement in publisher headline":void 0};n.set(k,W),a.set(b,W),c(l,k)}for(let l of n.values())l.reports.length&&(l.reports.sort((u,f)=>f.date.localeCompare(u.date)),v0(l))}var pa,yp,gy,zE,vs,VE,xy,_y=me(()=>{jl();pa=n=>String(n).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[’']s\b/g,"").replace(/[^a-z0-9]+/g," ").trim();yp=[...Xr.map(([n,e,...t])=>[n,e,"Finance",n,...t].map((i,r)=>r<3?i:pa(i)).filter(Boolean)),["OMEGA","CH","Business","omega"],["US Justice Department","US","Government","us justice department","department of justice","doj"],["Redis","US","Technology","redis"],["Booking.com","NL","Technology","booking com"],["1Password","CA","Technology","1password"],["Deloitte","","Business","deloitte"],["Polish energy companies","PL","Energy","polish energy"],["Quest Diagnostics","US","Health","quest diagnostics"],["Konami","JP","Technology","konami"],["Eurostar","GB","Transportation","eurostar"],["Coinbase","US","Finance","coinbase"],["Zenith Bank","NG","Finance","zenith bank"],["Access Bank","NG","Finance","access bank"],["First Bank of Nigeria","NG","Finance","first bank of nigeria"],["Guaranty Trust Bank","NG","Finance","gtbank","guaranty trust bank"],["United Bank for Africa","NG","Finance","united bank for africa"],["MoneyGram","US","Finance","moneygram"],["JPMorgan Chase","US","Finance","jpmorgan","jp morgan chase"],["Bank of America","US","Finance","bank of america"],["HSBC","GB","Finance","hsbc"],["Barclays","GB","Finance","barclays"],["Wells Fargo","US","Finance","wells fargo"],["Deutsche Bank","DE","Finance","deutsche bank"],["Santander","ES","Finance","santander"],["Microsoft","US","Technology","microsoft"],["Google","US","Technology","google"],["Apple","US","Technology","apple"],["Amazon","US","Technology","amazon"],["OpenAI","US","Technology","openai"],["Meta","US","Technology","meta platforms"],["PayPal","US","Finance","paypal"],["Equifax","US","Finance","equifax"],["Capital One","US","Finance","capital one"],["Bank of Canada","CA","Finance","bank of canada"],["Bank of England","GB","Finance","bank of england"]],gy={L27:["bangladesh bank finds","bb probes 12 banks","banking in bangladesh"],L1:["sompo"],L3:["voya"],L9:["nestle"],L10:["casio","yotpo"],L13:["digicert","barnes and noble"],L20:["dicker data"],L23:["usps","us postal service"],L36:["omaha"],L37:["fidelity uk"],E3830:["moneygram"]},zE={US:["united states","american","u s","us based"],GB:["uk","british","united kingdom","england"],FR:["french"],AU:["australian"],DE:["german"],JP:["japanese"],BR:["brazilian"],CA:["canadian"],PL:["polish"],NL:["dutch"],IT:["italian"],ES:["spanish"],IN:["indian"],KR:["south korean"],UA:["ukrainian"],NG:["nigerian"],SG:["singaporean"],CH:["swiss"],ZA:["south african"]},vs=(n,e)=>(" "+n+" ").includes(" "+e+" "),VE=n=>/bank|credit union|financial|insurance/.test(n)?"Finance":/hospital|clinic|health|pharma/.test(n)?"Health":/university|school|college/.test(n)?"Education":/government|ministry|city of|council/.test(n)?"Government":/rail|airport|airline/.test(n)?"Transportation":"Unknown",xy=n=>pa(n).replace(/^(?:the |a |an |major |leading |global |giant |company |firm |retailer |software |tech |financial services |insurance |luxury watchmaker |watchmaker |giant |provider |group |us |uk )+/,"").replace(/ (?:plc|inc|llc|ltd|corp|corporation|limited|group|company)$/,"")});function Sy(n,e,t,i=[],r={}){let a=new Map(e.map(d=>[Qn(d.link),d]));for(let d of t)a.has(Qn(d.link))&&d.source.includes("Bluesky")||a.set(Qn(d.link),{...d,date:new Date(d.date).toISOString()});let s={title:"BB probes 12 banks after cyberattack reports",source:"The Daily Star",date:"2026-12-23T18:34:07.000Z",link:"https://www.thedailystar.net/business/news/bb-probes-12-banks-after-cyberattack-reports-4366911"};i.includes(s.link)||a.set(Qn(s.link),s);let o=new Map(e.map((d,h)=>[Qn(d.link),h]));for(let d of i)a.delete(Qn(d));let c=new Map(n.map(d=>[d.id,{...d,coverage:"Archive",reports:[]}]));for(let[d,h,p,_,g,m,v,y,S]of[["H1","Morris worm disrupts early internet research networks","1988-11-02","US universities and research centers",["US"],"Science","A rapidly spreading worm interrupted work on connected academic and government systems.","https://www.fbi.gov/history/cases-and-criminals/morris-worm"],["H2","Melissa virus overwhelms email systems","1999-03-26","Multiple organizations",["US"],"Business","The spread of infected messages disrupted mail service. The US is one documented location, and the full geographic extent is uncertain.","https://www.fbi.gov/history/cases-and-criminals/melissa-virus"],["H3","Marks & Spencer reports service disruption","2025-04-23","Marks & Spencer",["GB"],"Business","The retailer changed operations to protect customers while responding to a cyber incident. The date is an update, not the start of the disruption.","https://corporate.marksandspencer.com/newsroom/press-releases/cyber-incident-further-update","2025-04-23"]])c.set(d,{id:d,title:h,date:p,org:_,c:g,sector:m,impact:v,links:[y],reports:[],published:S,coverage:"Archive",cat:"Disruption",actor:"Unknown",motive:"Unknown",confidence:S?"Disclosed":"Reviewed",evidence:S?"Company update":"FBI historical account"});let l=new Map;for(let{articles:d,...h}of my){let p=[...d].sort((_,g)=>_.date.localeCompare(g.date))[0];c.set(h.id,{...h,title:p.title,date:p.date.slice(0,10),coverage:"Feed",sector:"Finance",actor:"Unknown",motive:"Unknown",evidence:"Selected bank reporting. Dates reflect the earliest linked publication.",reports:[],links:[]});for(let _ of d){let g=Qn(_.link);i.some(m=>Qn(m)===g)||(a.set(g,{..._,seen:a.get(g)?.seen}),l.set(g,h.id))}}let u=new Set([...a.values()].filter(d=>!d.link.includes("news.google.com/")).map(d=>d.source+"|"+d.title.toLowerCase())),f=[];for(let d of[...a.values()].sort((h,p)=>p.date.localeCompare(h.date))){if(d.origin==="search"&&!l.has(Qn(d.link))&&u.has(d.source+"|"+d.title.toLowerCase()))continue;let h=o.get(Qn(d.link)),p=GE.find(m=>m[0].includes(h)),_=l.get(Qn(d.link))||(h===35?"E3830":"");if(p){let[m,v,y,S,T,M,x="Reported",b,N]=p;_="L"+m[0],c.has(_)||c.set(_,{id:_,org:v,c:y?[y]:[],sector:S,cat:T,impact:M,confidence:x,ai:b,records:N,title:d.title,date:d.date.slice(0,10),coverage:"Feed",evidence:"Editorial classification from attributed reporting. Location refers to organization or named target.",reports:[],links:[],actor:"Unknown",motive:"Unknown"})}let g=c.get(_);g&&g.reports.push(d),f.push({...d,id:_,item:g,seeded:h!==void 0})}yy(c,f,r);for(let[d,h]of c)d.startsWith("B_")&&!h.reports.length&&c.delete(d);return{all:[...c.values()],news:f}}var GE,by=me(()=>{py();_y();GE=[[[0],"Aerospace and defense firms","US","Defence industry","Campaign","A reported AI-assisted campaign targeted firms in the US and Europe. Other countries are unspecified.","Reported","AI-assisted campaign in SecurityWeek headline"],[[1,19,30],"Sompo","JP","Finance","Data breach","A supplier breach may have put insurance customer information at risk.","Reported","","Up to 27.57 million at risk"],[[3,16],"Voya Financial","US","Finance","Data breach","The company disclosed a breach involving financial advisors.","Disclosed"],[[5],"Yazio","DE","Technology","Data breach","A nutrition app reportedly lost control of user information.","Reported","","26.5 million users"],[[9],"Nestl\xE9","CH","Business","Data breach","The report describes exposure of email addresses.","Reported","","1 million addresses"],[[10],"Casio","JP","Business","Data breach","Casio says a breach at its provider Yotpo exposed customer information.","Disclosed","","1.35 million records"],[[12],"W3C","","Technology","Data breach","The standards body reset account passwords after unauthorized access.","Disclosed"],[[13],"DigiCert and Barnes & Noble","US","Business","Data theft","Compromised websites put payment card information at risk. Theft totals remain unclear."],[[15],"itch.io","US","Technology","Data breach","The game marketplace disclosed exposure affecting early adopters.","Disclosed"],[[20],"Dicker Data","AU","Technology","Intrusion","A report describes unauthorized access to cloud partner environments."],[[23,34],"USPS","US","Transportation","Intrusion","USPS acknowledged an attack. The reported theft remains a separate claim.","Disclosed"],[[25],"Jacksonville University","US","Education","Data theft","Qilin reportedly published documents with personal information about students and families.","Claim"],[[26],"Total Waste Solutions","BE","Business","Intrusion","A listing linked to a supplier hack named 143 municipalities. The extent of exposure is unclear."],[[27],"Banks in Bangladesh","BD","Finance","Disruption","Bangladesh Bank inspectors reported disruptions at 13 of 14 targeted banks and financial institutions. The report does not identify each bank."],[[28],"Allstate","US","Finance","Intrusion","Reporting examines staffing changes preceding an incident. A causal connection is unproven."],[[29],"CloudSEK","IN","Technology","Data theft","WhiteArmor claims it took company data. Independent confirmation is pending.","Claim"],[[31],"Kansas","US","Government","Disruption","Kansas declared a disaster in response to a cyberattack."],[[32],"Ivanti","US","Technology","Disruption","The provider halted IT service management cloud services following an attack.","Reported","DataBreaches describes the attack as AI-driven"],[[36],"City of Omaha","US","Government","Ransomware","Omaha acknowledged a ransomware incident amid state emergency declarations.","Disclosed"],[[37],"Fidelity UK","GB","Finance","Data breach","A UK investment platform reported a breach.","Disclosed"],[[39],"French accounting software provider","FR","Technology","Intrusion","Bank account testing was reported after a provider was attacked."]]});var _p,My=me(()=>{_p=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"}]]});var Sp,wy=me(()=>{Sp=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]]});var bp,Ay=me(()=>{bp=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]]});var Mp,Ty=me(()=>{Mp=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]]});var wp,Ey=me(()=>{wp=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"}]]});var Ap,Cy=me(()=>{Ap=[["path",{d:"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"}],["path",{d:"m9 10 2 2 4-4"}]]});var Tp,Ry=me(()=>{Tp=[["path",{d:"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"}]]});var Ep,Py=me(()=>{Ep=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]]});var Cp,Iy=me(()=>{Cp=[["path",{d:"M12 13h4"}],["path",{d:"M12 18h6a2 2 0 0 1 2 2v1"}],["path",{d:"M12 8h8"}],["path",{d:"M12 9a4.17 4.17 0 0 1-3 4"}],["path",{d:"M16 8V5a2 2 0 0 1 2-2"}],["path",{d:"M6 18a4 4 0 0 1-2-7.465"}],["path",{d:"M6.004 5.125a4 4 0 0 0-2.526 5.77"}],["path",{d:"M6.294 6.294A3 3 0 1 1 12 5v13a4 4 0 1 1-7.967-.518"}],["circle",{cx:"16",cy:"13",r:".5",fill:"currentColor"}],["circle",{cx:"18",cy:"3",r:".5",fill:"currentColor"}],["circle",{cx:"20",cy:"21",r:".5",fill:"currentColor"}],["circle",{cx:"20",cy:"8",r:".5",fill:"currentColor"}]]});var pd,Ly=me(()=>{pd=[["path",{d:"M10 12h4"}],["path",{d:"M10 8h4"}],["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3"}],["path",{d:"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"}],["path",{d:"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"}]]});var Rp,Dy=me(()=>{Rp=[["path",{d:"M8 2v3"}],["path",{d:"M16 2v3"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}],["path",{d:"M3 9h18"}],["path",{d:"M8 13h.01"}],["path",{d:"M12 13h.01"}],["path",{d:"M16 13h.01"}],["path",{d:"M8 17h.01"}],["path",{d:"M12 17h.01"}],["path",{d:"M16 17h.01"}]]});var Pp,Ny=me(()=>{Pp=[["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}],["path",{d:"M16 2v3"}],["path",{d:"M3 9h18"}],["path",{d:"M8 2v3"}],["path",{d:"M17 13h-6"}],["path",{d:"M13 17H7"}],["path",{d:"M7 13h.01"}],["path",{d:"M17 17h.01"}]]});var Ip,ky=me(()=>{Ip=[["path",{d:"M12 16v5"}],["path",{d:"M16 14.639V21"}],["path",{d:"M20 10.656V21"}],["path",{d:"m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15"}],["path",{d:"M4 18.463V21"}],["path",{d:"M8 14.656V21"}]]});var Lp,Uy=me(()=>{Lp=[["path",{d:"M20 6 9 17l-5-5"}]]});var Dp,By=me(()=>{Dp=[["path",{d:"m6 9 6 6 6-6"}]]});var Np,Fy=me(()=>{Np=[["path",{d:"m9 18 6-6-6-6"}]]});var kp,Oy=me(()=>{kp=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6l4 2"}]]});var Up,zy=me(()=>{Up=[["path",{d:"m16 18 6-6-6-6"}],["path",{d:"m8 6-6 6 6 6"}]]});var Bp,Vy=me(()=>{Bp=[["path",{d:"M13.744 17.736a6 6 0 1 1-7.48-7.48"}],["path",{d:"M15 6h1v4"}],["path",{d:"m6.134 14.768.866-.5 2 3.464"}],["circle",{cx:"16",cy:"8",r:"6"}]]});var Fp,Gy=me(()=>{Fp=[["path",{d:"M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3"}]]});var Op,Hy=me(()=>{Op=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]]});var md,Wy=me(()=>{md=[["path",{d:"M21.54 15H17a2 2 0 0 0-2 2v4.54"}],["path",{d:"M7 3.34V5a3 3 0 0 0 3 3 2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17"}],["path",{d:"M11 21.95V18a2 2 0 0 0-2-2 2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05"}],["circle",{cx:"12",cy:"12",r:"10"}]]});var zp,qy=me(()=>{zp=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M10 9H8"}],["path",{d:"M16 13H8"}],["path",{d:"M16 17H8"}]]});var gd,Xy=me(()=>{gd=[["path",{d:"M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"}],["path",{d:"M14 13.12c0 2.38 0 6.38-1 8.88"}],["path",{d:"M17.29 21.02c.12-.6.43-2.3.5-3.02"}],["path",{d:"M2 12a10 10 0 0 1 18-6"}],["path",{d:"M2 16h.01"}],["path",{d:"M21.8 16c.2-2 .131-5.354 0-6"}],["path",{d:"M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2"}],["path",{d:"M8.65 22c.21-.66.45-1.32.57-2"}],["path",{d:"M9 6.8a6 6 0 0 1 9 5.2v2"}]]});var Vp,Yy=me(()=>{Vp=[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"}]]});var Gp,Zy=me(()=>{Gp=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]]});var ll,Jy=me(()=>{ll=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 9h18"}],["path",{d:"M3 15h18"}],["path",{d:"M9 3v18"}],["path",{d:"M15 3v18"}]]});var Hp,jy=me(()=>{Hp=[["path",{d:"M6 16c5 0 7-8 12-8a4 4 0 0 1 0 8c-5 0-7-8-12-8a4 4 0 1 0 0 8"}]]});var Wp,$y=me(()=>{Wp=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]]});var qp,Ky=me(()=>{qp=[["path",{d:"M10 18v-7"}],["path",{d:"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"}],["path",{d:"M14 18v-7"}],["path",{d:"M18 18v-7"}],["path",{d:"M3 22h18"}],["path",{d:"M6 18v-7"}]]});var xd,Qy=me(()=>{xd=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]]});var Xp,e_=me(()=>{Xp=[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1"}]]});var Yp,t_=me(()=>{Yp=[["path",{d:"M12.75 7.09a3 3 0 0 1 2.16 2.16"}],["path",{d:"M17.072 17.072c-1.634 2.17-3.527 3.912-4.471 4.727a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 1.432-4.568"}],["path",{d:"m2 2 20 20"}],["path",{d:"M8.475 2.818A8 8 0 0 1 20 10c0 1.183-.31 2.377-.81 3.533"}],["path",{d:"M9.13 9.13a3 3 0 0 0 3.74 3.74"}]]});var Zp,n_=me(()=>{Zp=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]]});var Jp,i_=me(()=>{Jp=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]]});var jp,r_=me(()=>{jp=[["path",{d:"M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"}],["path",{d:"M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1"}]]});var $p,a_=me(()=>{$p=[["path",{d:"M5 12h14"}]]});var Kp,s_=me(()=>{Kp=[["path",{d:"M15.033 9.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56V7.648a.645.645 0 0 1 .967-.56z"}],["path",{d:"M12 17v4"}],["path",{d:"M8 21h8"}],["rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}]]});var Qp,o_=me(()=>{Qp=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]]});var em,l_=me(()=>{em=[["path",{d:"M9.895 2.553a1 1 0 0 0-1.777-.021l-.061.135-6 17A1 1 0 0 0 3 21h18a1 1 0 0 0 .942-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z"}]]});var tm,c_=me(()=>{tm=[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"}],["path",{d:"M12 12V8"}]]});var nm,u_=me(()=>{nm=[["path",{d:"M15 18h-5"}],["path",{d:"M18 14h-8"}],["path",{d:"M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2"}],["rect",{width:"8",height:"4",x:"10",y:"6",rx:"1"}]]});var im,d_=me(()=>{im=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]]});var rm,f_=me(()=>{rm=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]]});var am,h_=me(()=>{am=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]]});var sm,p_=me(()=>{sm=[["path",{d:"M16.247 7.761a6 6 0 0 1 0 8.478"}],["path",{d:"M19.075 4.933a10 10 0 0 1 0 14.134"}],["path",{d:"M4.925 19.067a10 10 0 0 1 0-14.134"}],["path",{d:"M7.753 16.239a6 6 0 0 1 0-8.478"}],["circle",{cx:"12",cy:"12",r:"2"}]]});var om,m_=me(()=>{om=[["path",{d:"M12 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 12 18z"}],["path",{d:"M22 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 22 18z"}]]});var vd,g_=me(()=>{vd=[["path",{d:"m15.194 13.707 3.814 1.86-1.86 3.814"}],["path",{d:"M16.472 7.528A5 10 0 1 0 13 21.798"}],["path",{d:"M21.798 11A10 5 0 1 0 19 15.57"}]]});var yd,x_=me(()=>{yd=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}],["path",{d:"M12 7v5l4 2"}]]});var lm,v_=me(()=>{lm=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]]});var cm,y_=me(()=>{cm=[["path",{d:"m13.5 6.5-3.148-3.148a1.205 1.205 0 0 0-1.704 0L6.352 5.648a1.205 1.205 0 0 0 0 1.704L9.5 10.5"}],["path",{d:"M16.5 7.5 19 5"}],["path",{d:"m17.5 10.5 3.148 3.148a1.205 1.205 0 0 1 0 1.704l-2.296 2.296a1.205 1.205 0 0 1-1.704 0L13.5 14.5"}],["path",{d:"M9 21a6 6 0 0 0-6-6"}],["path",{d:"M9.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l4.296-4.296a1.205 1.205 0 0 0 0-1.704l-2.296-2.296a1.205 1.205 0 0 0-1.704 0z"}]]});var um,__=me(()=>{um=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["circle",{cx:"12",cy:"12",r:"1"}],["path",{d:"M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0"}]]});var dm,S_=me(()=>{dm=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]]});var fm,b_=me(()=>{fm=[["circle",{cx:"18",cy:"5",r:"3"}],["circle",{cx:"6",cy:"12",r:"3"}],["circle",{cx:"18",cy:"19",r:"3"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49"}]]});var hm,M_=me(()=>{hm=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}]]});var pm,w_=me(()=>{pm=[["path",{d:"M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z"}],["path",{d:"M3 20V4"}]]});var mm,A_=me(()=>{mm=[["path",{d:"M21 4v16"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}]]});var gm,T_=me(()=>{gm=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]]});var _d,E_=me(()=>{_d=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]]});var xm,C_=me(()=>{xm=[["path",{d:"m10.065 12.493-6.18 1.318a.934.934 0 0 1-1.108-.702l-.537-2.15a1.07 1.07 0 0 1 .691-1.265l13.504-4.44"}],["path",{d:"m13.56 11.747 4.332-.924"}],["path",{d:"m16 21-3.105-6.21"}],["path",{d:"M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455z"}],["path",{d:"m6.158 8.633 1.114 4.456"}],["path",{d:"m8 21 3.105-6.21"}],["circle",{cx:"12",cy:"13",r:"2"}]]});var vm,R_=me(()=>{vm=[["path",{d:"M12 19h8"}],["path",{d:"m4 17 6-6-6-6"}]]});var ym,P_=me(()=>{ym=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]]});var _m,I_=me(()=>{_m=[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"}],["path",{d:"m16.5 14.5 5-5"}],["path",{d:"m16.5 9.5 5 5"}]]});var Sm,L_=me(()=>{Sm=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]});var D_=me(()=>{My();wy();Ay();Ty();Ey();Cy();Ry();Py();Iy();Ly();Dy();Ny();ky();Uy();By();Fy();Oy();zy();Vy();Gy();Hy();Wy();qy();Xy();Yy();Zy();Jy();jy();$y();Ky();Qy();e_();t_();n_();i_();r_();a_();s_();o_();l_();c_();u_();d_();f_();h_();p_();m_();g_();x_();v_();y_();__();S_();b_();M_();w_();A_();T_();E_();C_();R_();P_();I_();L_();});var SC=A1(()=>{p0();g0();k0();Cf();W0();X0();Yi();Bf();Y0();jl();dy();to();hy();by();D_();var HE={Search:dm,ChevronDown:Dp,CalendarDays:Rp,Earth:md,Globe:Gp,SlidersHorizontal:gm,Download:Op,Shield:hm,Activity:_p,Radio:sm,ArrowRight:bp,ArrowUpRight:Mp,Plus:am,Minus:$p,Maximize:Jp,Rotate3d:vd,Mountain:em,Satellite:cm,RotateCcw:lm,Info:Wp,Layers:xd,Building2:pd,X:Sm,ChevronRight:Np,Sparkles:_d,Share2:fm,MapPin:Zp,ChartNoAxesCombined:Ip,Landmark:qp,Newspaper:nm,Telescope:xm,BrainCircuit:Cp,AllTime:Hp,ArrowLeft:Sp,Clock:kp,CalendarRange:Pp,MapPinOff:Yp,ScanEye:um,Box:Ep,Bell:wp,History:yd,Volume2:ym,VolumeX:_m,Play:rm,Pause:im,MessagesSquare:jp,Bookmark:Tp,BookmarkCheck:Ap,Fingerprint:gd,Coins:Bp,Terminal:vm,Code:Up,MonitorPlay:Kp,Command:Fp,Rewind:om,SkipBack:pm,SkipForward:mm,Grid3X3:ll,Flame:Vp,Moon:Qp,LayoutDashboard:Xp,Network:tm,FileText:zp,Check:Lp},Ce=n=>document.querySelector(n),Rt=(n,e)=>Ce(n).innerHTML=e,de=n=>String(n??"").replace(/[&<>"']/g,e=>"&#"+e.charCodeAt(0)+";"),nt=(n,e=17)=>`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${HE[n].map(([t,i])=>"<"+t+" "+Object.entries(i).map(([r,a])=>r+'="'+a+'"').join(" ")+"/>").join("")}</svg>`,at=(n,e,t="",i="")=>`<button data-a="${de(n)}" class="${t}" ${i?'title="'+de(i)+'" aria-label="'+de(i)+'"':""}>${e}</button>`,ot=(n,e,t,i="",r="")=>'<button data-a="'+de(n)+'" class="tool '+i+'" aria-label="'+de(t)+'" data-hint="'+de(t)+'">'+nt(e,20)+r+"</button>",wm=["Overview","Workspace","Incidents","Analytics","Insights","News","Outlook"],Am="2022-11-30",ys=n=>new Date(n).toISOString().slice(0,10),Ir=()=>ys(Date.now()),As=n=>ys(Date.now()-864e5*n),Ue=Object.fromEntries(new URLSearchParams(location.search)),yt=wm.includes(Ue.view)?Ue.view:wm[0],ei=0,bd="Newest",wd=ol,Fi=!1,_t=()=>{},vt={},an=[],xl=[],Ut=[],Ad=[],gi={},jt="Incidents",or=!1;delete Ue.view;jt=Ue.metric==="Reports"?"Reports":"Incidents";delete Ue.metric;Ue.start&&!/^\d{4}-\d{2}-\d{2}$/.test(Ue.start)&&(Ue.start="");Ue.end&&!/^\d{4}-\d{2}-\d{2}$/.test(Ue.end)&&(Ue.end="");var qn=n=>n.toLocaleString("en-US"),_s=n=>`<time tabindex="0" data-time="${de(n)}" title="${de(new Date(n).toString()+" \xB7 "+new Date(n).toUTCString())}">${H_(n)}</time>`;function H_(n){let e=Math.max(0,Math.floor((Date.now()-Date.parse(n))/6e4));return e<1?"Just now":e<60?e+" min ago":e<1440?Math.floor(e/60)+" hr ago":e<2880?"1 day ago":Math.floor(e/1440)+" days ago"}var ur={country:"Country",region:"Region",sector:"Sector",cat:"Attack type",actor:"Actor type",motive:"Motive",ai:"AI involvement",confidence:"Confidence",coverage:"Coverage"},ya=n=>[...new Set(n)].sort(),WE=async n=>{let e=await fetch(n,{signal:AbortSignal.timeout(25e3)});if(!e.ok)throw Error();return e.json()},Wt=n=>yn[n]?.[0]||"Unlocated",W_=n=>yn[n]?String.fromCodePoint(...[...n].map(e=>127397+e.charCodeAt(0))):"\u25CC",yn,ul,q_,xi=n=>n.c.map(Wt).join(", ")||"Unlocated",Tm=n=>jt==="Reports"?n.reports.length:1,pl=n=>n.reduce((e,t)=>e+Tm(t),0);function Td(n,e=Ut){let t={};for(let i of e)for(let r of n==="country"?i.c:[i[n]])Tm(i)&&(t[r]=(t[r]||0)+Tm(i));return t}var X_=n=>Object.entries(n).sort((e,t)=>t[1]-e[1]);function N_(n,e,t=!1){if(e.banks&&!Zt(n)||!t&&(e.start&&n.date<e.start||e.end&&(!n.date||n.date>e.end))||e.q&&!t&&!n.search.includes(e.q.toLowerCase()))return!1;for(let i in ur)if(e[i]){if(i==="country"){if(e[i]==="??"?n.c.length:!n.c.includes(e[i]))return!1}else if(i==="region"){if(!n.c.some(r=>yn[r]?.[1]===e[i]))return!1}else if(i==="ai"){if(!!n.ai!=(e.ai==="Explicit"))return!1}else if(e[i]!==n[i])return!1}return!0}function Em(n){yt==="Overview"&&(n={...n,banks:"1"});let e=new Set,t=new Map;return Ad=xl.filter(i=>n.start&&i.date.slice(0,10)<n.start||n.end&&i.date.slice(0,10)>n.end||n.q&&!(i.title+" "+i.source+" "+(i.item?.search||"")).toLowerCase().includes(n.q.toLowerCase())||(i.item?!N_(i.item,n,!0):n.banks||Object.keys(ur).some(r=>n[r]))?!1:(i.item&&(e.add(i.id),t.has(i.id)||t.set(i.id,[]),t.get(i.id).push(i)),!0)),an.filter(i=>i.coverage==="Feed"||jt==="Reports"?e.has(i.id):N_(i,n)).map(i=>({...i,reports:t.get(i.id)||[]}))}function Y_(){let n=an.filter(d=>Zt(d)&&d.date),e=Ut.filter(Zt),t=Ef(n),i={},r=new Map,a=0,s=0;for(let d of e){if(d.money){let[h,p]=d.money;i[h]=(i[h]||0)+p}d.recordCount>0&&(a+=d.recordCount,s++),At(d)&&r.set(At(d),(r.get(At(d))||0)+1)}let o=Object.entries(i).map(([d,h])=>de(d)+" "+qn(h)).join(" \xB7 "),c=(d,h,p)=>"<div><small>"+d+"</small><strong>"+h+"</strong><small>"+p+"</small></div>",l=t.periods.map(([d,h,p])=>c(d+" days",qn(h),qn(p)+" in prior "+d+" days")).join(""),u=t.warning?"Elevated reporting volume":"48-hour reporting volume",f=[...r].sort((d,h)=>h[1]-d[1]).slice(0,4).map(([d,h])=>de(d)+" \xD7 "+h).join(" \xB7 ");return'<section class="card pulse"><div class="line"><h2>Bank activity worldwide</h2><div class="row">'+at("go:Outlook",nt("Telescope")+" Forecast","chip")+ot("method","Info","Calculation details")+'</div></div><div class="metrics">'+l+'</div><div class="signal '+(t.warning?"high":"")+'">'+nt("Activity")+"<span><b>"+u+"</b> \xB7 "+t.recent+" distinct incidents \xB7 "+t.baseline.toFixed(1)+' per 48 hours in the previous 28 days</span></div><small>First reports and historical incident dates. Coverage varies across periods.</small><h2>Bank impact in selection</h2><div class="metrics">'+c("Reported amounts",o||"Unknown","Includes provisional amounts before recovery")+c("Exposed records",s?qn(a):"Unknown",s+" incidents with exact record counts")+c("Explicit AI mentions",e.filter(d=>d.ai).length,"Linked bank incidents")+"</div><small>Named groups in reports \xB7 "+(f||"None identified")+"</small></section>"}function qE(n){let e=[...ul.map(r=>({...r,coverage:"Archive",reports:[]})),...n.history.map(r=>({...r,reports:[]})),...n.events.map(r=>({...r,reports:[]}))],t=new Map(e.map(r=>[r.id,r])),i=n.articles.map(r=>{let a=t.get(r.id);return a&&a.reports.push(r),{...r,item:a}});return{all:e,news:i}}function Z_(){({all:an,news:xl}=vt.intel?.version===2?qE(vt.intel):Sy(ul,q_,vt.rows||[],vt.withdrawn,yn));for(let n of an)Zt(n)&&Object.assign(n,_0(n));Dd();for(let n of an)n.search=[n.title,n.org,...n.aliases||[],...Xr.find(e=>e[0]===n.org)?.slice(2)||[],n.impact,n.cat,n.sector,n.actor,xi(n),n.id,...n.reports.map(e=>e.title+" "+e.source)].join(" ").toLowerCase()}var Dr=!1,kd=matchMedia("(prefers-reduced-motion: reduce)").matches,va=!1,ga,Ss=!1,cl,k_,Ts,bs,Wn=[],Ui=0,Nr=document.createElement("div");Nr.id="arrival";Nr.setAttribute("role","status");document.body.append(Nr);function J_(){if(!(!Ss||!ga))for(let[n,e]of[587,880].entries()){let t=ga.createOscillator(),i=ga.createGain(),r=ga.currentTime+n*.12;t.frequency.value=e,t.connect(i).connect(ga.destination),i.gain.setValueAtTime(.001,r),i.gain.exponentialRampToValueAtTime(.064,r+.025),i.gain.exponentialRampToValueAtTime(.001,r+.36),t.start(r),t.stop(r+.4)}}function XE(n){let e=n.filter(t=>t.date&&!cl?.has(t.id)&&Date.now()-Date.parse(t.date)<864e5);if(cl&&e.length){_t("burst",new Set(e.flatMap(i=>i.item.c))),clearTimeout(B_),B_=setTimeout(()=>_t("burst",new Set),45e3);let t=e.find(i=>ml(i.item))||e[0];Nr.innerHTML=at("arrival:"+t.id,nt("Bell")+"<span>"+(ml(t.item)?"Watchlist alert":"New bank incident")+"<br><b>"+de(t.item.org)+" \xB7 "+de(xi(t.item))+"</b></span>"+nt("ArrowRight"))+ot("dismiss","X","Dismiss"),clearTimeout(k_),k_=setTimeout(()=>Nr.replaceChildren(),9e3),J_()}cl=new Set([...cl||[],...n.map(t=>t.id)])}function Ms(n,e=[]){if(n){if(clearTimeout(Ts),!Zt(n)||!yn[n.c[0]]||Ce("#detail").open||(Oi(),(yt!=="Overview"||!Ut.some(t=>t.id===n.id))&&(yt="Overview",jt="Incidents",pi({},!0)),document.fullscreenElement||Ce("#middle").scrollIntoView({block:"center",behavior:"instant"}),Fi=!1,_t("spin",!1),Ma(),_t("fly",n.c[0]),kd))return Lr(n,e);Ts=setTimeout(()=>Lr(n,e),780)}}function Oi(){clearInterval(bs),bs=null;let n=Ce('[data-a="replay"]');n&&(n.innerHTML=nt("Play"),n.dataset.hint="Play timeline",n.setAttribute("aria-label",n.dataset.hint))}function j_(){return Dr=!1,Wn=Ut.filter(n=>n.date&&yn[n.c[0]]).sort((n,e)=>n.date.localeCompare(e.date)),Ui=0,Wn.length?'<div class="replay"><div class="transport">'+ot("rewind","Rewind","Rewind")+ot("prevEvent","SkipBack","Previous incident")+ot("replay","Play","Play timeline")+ot("nextEvent","SkipForward","Next incident")+at("speed",ma+"\xD7","pace","Playback speed")+'</div><input id="scrub" aria-label="Incident timeline" type="range" min="0" max="'+(Wn.length-1)+'" value="0"><button data-a="event" id="event">'+de(Wn[0].date+" \xB7 "+Wn[0].org)+'</button><button id="returnLive" hidden data-a="leaveReplay">Exit replay \xD7</button></div>':""}function Ed(n){Ui=n,Dr=!0;let e=Wn[n],t=Wn.slice(0,n+1),i={};for(let r of t)for(let a of r.c)i[a]=(i[a]||0)+1;_t("data",i),_t("recent",new Set(e.c)),_t("banks",{only:!0,pins:new Map(Object.keys(i).map(r=>[r,Is(t.filter(a=>a.c.includes(r)).at(-1))+" \xB7 "+Wt(r)]))}),Ce("#returnLive").hidden=!1,Ce("#scrub").value=n,Ce("#event").textContent=e.date+" \xB7 "+e.org,_t("fly",e.c[0]),_t("links",c1(e))}function YE(){let n=Ut.filter(e=>e.loss||e.records).sort((e,t)=>t.date.localeCompare(e.date));return n.length?'<section class="card impact"><h2>Reported losses & exposure</h2><small>Figures by incident \xB7 estimates may change</small>'+n.map(e=>at("detail:"+e.id,"<b>"+de(e.org)+"</b><span>"+de([e.loss,e.records].filter(Boolean).join(" \xB7 "))+"</span>"+nt("ChevronRight"))).join("")+"</section>":""}function ZE(){if(kd)return;let n=Ce("#hub .metrics strong");if(!n)return;let e=n.textContent,t=performance.now();function i(r){if(!n.isConnected)return;let a=Math.min(1,Math.max(0,(r-t)/640));n.textContent=e.replace(/[0-9,]+/g,s=>qn(Math.round(Number(s.replaceAll(",",""))*(1-(1-a)**4)))),a<1&&requestAnimationFrame(i)}requestAnimationFrame(i)}function JE(){let n=Ce("#summary .big"),e=pl(Ut);if(kd||!n||!e)return;let t=performance.now();function i(r){if(!n.isConnected)return;let a=Math.min(1,Math.max(0,(r-t)/550));n.textContent=qn(Math.round(e*(1-(1-a)**3))),a<1&&requestAnimationFrame(i)}requestAnimationFrame(i)}var _n=()=>an.filter(Zt).sort(Mn),Ud=[["watchdesk","Radio","Service watch"],["analyst","MessagesSquare","Incident analyst"],["watch","Bookmark","Watchlist"],["groups","Fingerprint","Threat groups"],["finance","Coins","Financial impact"],["compare","CalendarRange","Compare periods"],["console","Terminal","Processing terminal"],["api","Code","Developer API"],["room","MonitorPlay","War room"],["palette","Command","Commands \xB7 \u2318 K"]],jE=Ud.filter(([n])=>n!=="analyst").map(([n,e,t])=>ot("hub:"+n,e,t)).join(""),kt=document.createElement("dialog");kt.id="hub";document.body.append(kt);var Es="",xn=new Set,cr=[],ws=[],dl="",mi=!1,ma=1,fl,Cd,vn=[],Rd=0,lr=!1;try{xn=new Set(JSON.parse(localStorage.watchBanks||"[]"))}catch{}var ml=n=>xn.has("bank|"+n.org)||n.c.some(e=>xn.has("country|"+Wt(e)))||!!At(n)&&xn.has("group|"+At(n)),Lm=n=>ot("follow:"+encodeURIComponent(n),xn.has(n)?"BookmarkCheck":"Bookmark",(xn.has(n)?"Unfollow ":"Follow ")+n.split("|")[1],xn.has(n)?"on":""),ba=n=>n.period||Lt(n)?.slice(0,10)||"Undated",Dm=n=>{let e=tc[n.id]||tc[_n().find(t=>t.org===n.org&&tc[t.id])?.id];return e?'<img width="30" height="30" class="insignia" src="/marks/'+de(e[0])+'" alt="'+de(n.org)+' site icon">':nt("Landmark",21)},Bd=n=>at("detail:"+n.id,Dm(n)+"<span><b>"+de(n.org==="Not available"?"Unnamed banking institution":n.org)+"</b><small>"+de(ba(n)+" \xB7 "+n.cat+" \xB7 "+xi(n))+"</small></span>"+nt("ChevronRight"),"case"),vl=n=>n.map(Bd).join("")||'<p class="muted">No incidents in this selection.</p>',$_=h0({banksNow:_n,esc:de,icon:nt,geo:Wt,locations:xi,launchRow:Pd,mark:Dm}),ti=N0({banksNow:_n,esc:de,btn:at,icon:nt,geo:Wt,external:(...n)=>sn(...n),chat:()=>vt.chatEnabled,signals:()=>vt.serviceSignals||[]});kt.addEventListener("close",()=>{!kt.open&&ti.has(location.hash.slice(1))&&history.replaceState(null,"",location.pathname+location.search)});var U_=Object.fromEntries([...Ud,...ti.tabs].map(([n,,e])=>[n,e]));function K_(){let n=Zl(_n());return at("hub:index",'<span class="dial" style="--score:'+n.score+'%"><b>'+n.score+"</b></span><span><small>THREAT INDEX</small><strong>"+n.label+"</strong><small>7 days \xB7 Worldwide</small></span>"+nt("ChevronRight"),"indexBadge","How the threat index works")}function $E(){let n=Zl(_n());return K_()+"<p>A 7-day measure of public reporting. It cannot predict the safety of any bank.</p>"+["Frequency \xB7 4 per incident, up to 40","Reach \xB7 5 per country, up to 25","Severity \xB7 5 per disruption, theft or ransomware incident, up to 20","Impact \xB7 5 per quantified monetary or record loss, up to 15"].map((e,t)=>'<div class="split"><span>'+e+"</span><strong>+"+n.factors[t]+"</strong></div>").join("")+"<p>0\u201320 Minimal \xB7 21\u201340 Guarded \xB7 41\u201360 Elevated \xB7 61\u201380 Severe \xB7 81\u2013100 Critical</p><p>"+n.single+" of "+n.week.length+" incidents have only one linked report. Publication delays and missing figures can lower the score.</p>"+vl(n.week)}var zi=H0({state:()=>({data:vt,C:yn,rows:_n()}),esc:de,btn:at,tool:ot,icon:nt,geo:Wt,locations:xi,external:(...n)=>sn(...n),go:xa,matched:ml,listRows:vl,launch:Pd}),B_;function KE(n){let e=_n().filter(a=>a.org===n.org&&n.org!=="Not available"&&a.c.some(s=>n.c.includes(s))),t=At(n),i={E2773:"China \u2194 United States \xB7 ICBC and its affected US operations",E752:"Vietnam \u2194 Philippines \xB7 banks named in the same campaign"}[n.id],r=e.length?e:[n];return'<section class="profile"><div class="line">'+Dm(n)+"<b>"+de(n.org==="Not available"?"Unnamed banking institution":n.org)+"</b>"+(n.org==="Not available"?"":Lm("bank|"+n.org))+ot("ask:"+n.id,"MessagesSquare","Ask about this incident")+'</div><div class="tags">'+n.c.map(a=>at("follow:"+encodeURIComponent("country|"+Wt(a)),nt(xn.has("country|"+Wt(a))?"BookmarkCheck":"Bookmark",14)+" "+de(Wt(a)),"chip")).join("")+(t?at("group:"+encodeURIComponent(t),nt("Fingerprint")+" "+de(t),"chip"):"")+(Zn[n.c[0]]?at("city:"+n.c[0],nt("MapPin")+" "+de(Zn[n.c[0]][0])+" \xB7 capital","chip"):"")+"</div>"+(i?"<small>"+de(i)+"</small>":"")+"<p>"+de(n.impact)+"</p>"+zi.exposure(n,r)+"<details><summary>Incident history \xB7 "+r.length+" &nbsp; / &nbsp; Linked reports \xB7 "+r.reduce((a,s)=>a+s.reports.length,0)+"</summary>"+r.map(a=>Bd(a)+a.reports.map(s=>'<div class="ref">'+de(s.date.slice(0,10))+" \xB7 "+sn(s.link,s.source)+"<br>"+de(s.title)+"</div>").join("")).join("")+"</details></section>"}function QE(n){let e=_n().filter(r=>At(r)),t=ya(e.map(At));if(!n)return"<p>Publicly named groups, including disputed claims. Select a group to inspect the evidence.</p>"+t.map(r=>at("group:"+encodeURIComponent(r),nt("Fingerprint")+"<span><b>"+de(r)+"</b><small>"+e.filter(a=>At(a)===r).length+" linked incidents</small></span>"+nt("ChevronRight"),"case")).join("");let i=e.filter(r=>At(r)===n);return'<div class="line">'+ot("hub:groups","ArrowLeft","All groups")+"<h3>"+de(n)+"</h3>"+Lm("group|"+n)+"</div><p>"+de(yf[n]?"Also referenced as "+yf[n]+" \xB7 ":"")+de(ya(i.flatMap(r=>r.c.map(Wt))).join(", "))+"</p><small>Attribution is based on public reporting. An incident confidence label does not confirm the actor.</small>"+i.map(r=>Bd(r)+"<p>"+de(r.title)+" \xB7 "+de(r.confidence)+"</p>"+sn(Xi(r),"Evidence")).join("")}function eC(){let n=_n();return'<p>Follow banks, countries or groups on this device. Matching alerts appear first while the site is open.</p><div class="line"><select id="watchPick" aria-label="Follow a bank, country or group">'+[...ya(n.filter(t=>t.org!=="Not available").map(t=>"bank|"+t.org)),...ya(n.flatMap(t=>t.c.map(i=>"country|"+Wt(i)))),...ya(n.filter(At).map(t=>"group|"+At(t)))].filter(t=>!xn.has(t)).map(t=>'<option value="'+de(t)+'">'+de(t.replace("|"," \xB7 "))+"</option>").join("")+"</select>"+ot("addWatch","Plus","Follow selection")+'</div><div class="tags">'+[...xn].map(t=>at("follow:"+encodeURIComponent(t),de(t.split("|")[1])+" \xD7","chip")).join("")+"</div>"+vl(n.filter(ml))}function Q_(){let n=vt.runs||[];return'<div class="line"><div class="eyebrow">Cloudflare \xB7 UTC \xB7 Last 24 checks</div>'+ot("poll","RotateCcw","Refresh log")+'</div><p>Actual completed imports. Unchanged links are skipped. Counts cover all monitored sectors.</p><div id="runs">'+(n.map(e=>"<section><div><time>"+de(e.at.slice(11,19))+"</time> IMPORT &nbsp; "+Number(e.count)+" read \xB7 "+Number(e.added)+" new"+(e.revised!=null?" \xB7 "+e.revised+" revised":"")+"</div>"+(e.events||[]).map(t=>at("detail:"+t.id,"\u21B3 "+de(t.kind+" \xB7 "+t.org+" \xB7 "+t.count),"link")).join("")+(e.errors?.length?'<div class="warn">UNAVAILABLE &nbsp; '+de(e.errors.join(" \xB7 "))+"</div>":"")+"</section>").join("")||"Waiting for an import log.")+"</div>"}function tC(){return'<p>Compare worldwide bank incidents by first publication or archive date, inclusive UTC. Historical coverage varies.</p><div id="periods">'+[0,1].map(n=>"<fieldset><legend>Period "+(n?"B":"A")+'</legend><input aria-label="Start '+n+'" type="date" value="'+As(29+30*n)+'"><input aria-label="End '+n+'" type="date" value="'+As(30*n)+'"><div></div></fieldset>').join("")+'</div><p id="delta"></p>'}function e1(){let n=[];for(let e of kt.querySelectorAll("fieldset")){let[t,i]=[...e.querySelectorAll("input")].map(s=>s.value),r=t&&i&&t<=i,a=_n().filter(s=>Lt(s)&&ba(s)>=t&&ba(s)<=i);e.querySelector("div").innerHTML=r?"<strong>"+a.length+" incidents</strong><small>"+new Set(a.flatMap(s=>s.c)).size+" countries \xB7 "+a.filter(s=>s.ai).length+" AI mentions</small>"+vl(a):"Select a valid range.",n.push(r?a.length:null)}Ce("#delta").textContent=n.includes(null)?"":"A minus B \xB7 "+(n[0]-n[1])+" incidents"}function nC(){return'<input type="search" id="commands" placeholder="Find a command, bank or country\u2026" aria-label="Find a command"><div id="results"></div>'}function t1(n=""){let e=t=>t.toLowerCase().includes(n.toLowerCase());Rt("#results",[...Ud.slice(0,-1),["index","Activity","Threat index"]].filter(t=>e(t[2])).map(([t,i,r])=>at("hub:"+t,nt(i)+" "+r,"case")).join("")+(n.trim()&&e("CSB Bank Catholic Syrian Bank India")&&Ia(_n())?at("hub:watchdesk",nt("Radio")+" CSB Bank \xB7 Service watch","case"):"")+_n().filter(t=>e(t.org+" "+xi(t))).map(Bd).join(""))}function Bi(n,e=""){if(n==="room")return n1();Oi(),clearTimeout(Ts),Ce("#detail").open&&Ce("#detail").close(),Ls(),Es=n,kt.classList.toggle("rdWide",ti.has(n)),ti.has(n)&&history.replaceState(null,"","#"+n),kt.classList.toggle("chatPanel",n==="analyst"),kt.setAttribute("closedby",n==="analyst"?"any":"closerequest"),kt.setAttribute("aria-label",U_[n]||"Bankrupt Threat Index");let t=document.fullscreenElement||document.body;kt.parentElement!==t&&t.append(kt),kt.innerHTML='<div class="line"><h2>'+nt([...Ud,...ti.tabs].find(i=>i[0]===n)?.[1]||"Activity",20)+" "+de(U_[n]||"Bankrupt Threat Index")+"</h2>"+ot("close","X","Close panel")+'</div><section class="inside">'+(ti.has(n)?ti.render(n):{index:$E,console:Q_,groups:()=>QE(e),watch:eC,compare:tC,palette:nC,analyst:iC}[n]())+"</section>",kt.open||kt.showModal(),Ls(),kt.scrollTop=0,n==="palette"&&(t1(),Ce("#commands").focus()),n==="compare"&&e1(),n==="finance"&&ZE(),n==="analyst"&&gl()}function F_(n,e){if(n){xn.has(n)?xn.delete(n):xn.add(n);try{localStorage.watchBanks=JSON.stringify([...xn])}catch{}if(kt.open&&Es==="watch")return Bi("watch");e.classList.contains("chip")?e.querySelector("svg").outerHTML=nt(xn.has(n)?"BookmarkCheck":"Bookmark",14):e.outerHTML=Lm(n)}}var Md=!1;function iC(){return Md=!!vt.chatEnabled,`<div id="discussion" aria-live="polite"></div>
 <div id="starters"><p>What would you like to know?</p><div class="tags">${["Daily forecast","Banks attacked this week","Reported losses","Which threat groups?"].map(n=>at("prompt",n,"chip")).join("")}</div></div>
 <form id="ask"><input id="question" autocomplete="off" maxlength="500" required placeholder="Ask about a bank or incident\u2026" aria-label="Incident question" ${Md?"":'aria-describedby="chatOffline"'}>${ot("submitQuestion","ArrowRight","Send question")}</form>
 ${Md?"":'<small id="chatOffline">Searching saved reports while AI is offline.</small>'}
 ${at("clearChat","Clear conversation","link")}`}function rC(){Ce("#discussion")&&(Ce("#discussion").scrollTop=Ce("#discussion").scrollHeight)}function gl(){!kt.open||Es!=="analyst"||(Rt("#discussion",cr.join("")+(mi?"<small>Reading incident evidence\u2026</small>":"")),Ce("#starters").hidden=!!cr.length,Ce('[data-a="clearChat"]').hidden=!cr.length||mi,Ce("#ask button").disabled=mi,Ce("#question").disabled=mi,mi||Ce("#question").focus({preventScroll:!0}),rC())}async function Cm(n,e){if(mi||!n.trim())return;let t=q0(n),i=t?Nm():null,{intro:r,found:a}=t?{found:[]}:e?{intro:"Selected incident \xB7 "+ba(e),found:[e]}:o0(_n(),n,yn,ws),s=a.slice(0,6);ws=s.map(u=>u.id),cr.push('<p class="question">'+de(n)+"</p>"),mi=!0,Ce("#question").value="",gl();let o="",c="";if(Md&&vt.chatEnabled&&(s.length||t&&!i.reason))try{let u=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({q:n,previous:dl,ids:ws}),signal:AbortSignal.timeout(35e3)});if(u.ok){let f=await u.json();o=f.answer,t&&f.forecast&&(i=f.forecast)}else c=u.status===429?"Chat rate limit reached. Try again in a minute.":"AI unavailable. Showing linked evidence."}catch{c="AI unavailable. Showing linked evidence."}dl=o&&!t?n:"";let l=t?at("showForecast","View forecast and data \u2197","link"):s.map((u,f)=>'<div class="source">'+at("detail:"+u.id,"["+(f+1)+"] "+de(u.org)+" \xB7 "+de(ba(u)),"link")+sn(Xi(u),"Source")+"</div>"+(o?"":"<small>"+de([u.cat,At(u),u.impact,u.loss,u.records].filter(Boolean).join(" \xB7 "))+"</small>")).join("");cr.push('<div class="answer"><b>'+de(t?cC(i):r)+"</b><p>"+de(o||c)+"</p>"+l+"</div>"),cr=cr.slice(-16),mi=!1,gl()}kt.onkeydown=n=>{n.target.id==="commands"&&n.key==="Enter"&&(n.preventDefault(),Ce("#results button")?.click())};kt.onsubmit=n=>{n.preventDefault(),n.target.id==="ask"&&Cm(Ce("#question").value)};function Fd(){if(!vn.length)return Cs();if(lr)return;let n=vn[Rd++%vn.length];Cd?.();let e=Zl(_n());_t("spin",!1),_t("fly",n.c[0]),Rt("#roomPanel",'<div class="eyebrow">Monitoring \xB7 '+String((Rd-1)%vn.length+1).padStart(2,"0")+" / "+vn.length+"</div><h2>"+de(n.org)+'</h2><div class="muted">'+de(xi(n)+" \xB7 "+ba(n))+'</div><section class="model"><div id="roomModel"></div></section><strong>'+de(n.cat)+" \xB7 "+de(n.confidence)+"</strong><p>"+de(n.impact)+"</p>"+at("roomCase:"+n.id,"Inspect report \u2197","link")),Rt("#roomStats","<strong>"+e.score+" / 100</strong> "+e.label+" \xB7 "+e.week.length+" incidents in 7 days \xB7 "+e.places+" countries"),Cd=xp(Ce("#roomModel"),Is(n)),clearTimeout(fl),fl=setTimeout(()=>{_t("focus",""),_t("spin",!kd),fl=setTimeout(Fd,5500)},8500)}function n1(){if(kt.close(),Oi(),clearTimeout(Ts),yt!=="Overview"&&xa("Overview"),vn=Ut.filter(n=>n.date&&yn[n.c[0]]).sort(Mn).slice(0,12),!vn.length)return kr("War room","<p>No mapped incidents in this selection. Clear the filters to monitor all banks.</p>");Rd=0,lr=!1,Fi=!1,Dr=!1,Ps(),Ce("#hero").classList.add("war"),document.body.classList.add("presenting"),Rt("#broadcast",'<div class="roomHead"><b>Bankrupt.exe</b><div id="roomStats"></div>'+ot("pauseRoom","Pause","Pause tour")+ot("nextRoom","ArrowRight","Next incident")+ot("endRoom","X","Exit war room")+'</div><aside id="roomPanel"></aside>'),Fd()}function Cs(){clearTimeout(fl),Cd?.(),Cd=null,vn=[],Ce("#hero").classList.remove("war"),document.body.classList.remove("presenting"),Rt("#broadcast",""),_t("spin",!1),_t("focus",Ue.country),Ma()}function i1(){lr=!lr,clearTimeout(fl),_t("spin",!1),Ce('[data-a="pauseRoom"]').outerHTML=ot("pauseRoom",lr?"Play":"Pause",lr?"Resume tour":"Pause tour"),lr||(Rd--,Fd())}function Pd(n){if(n)return kt.open&&kt.close(),vn.length&&Cs(),Lr(n)}function bm(n){Wn.length&&(Oi(),Fi=!1,_t("spin",!1),Ma(),Ed(Math.max(0,Math.min(n,Wn.length-1))))}document.addEventListener("keydown",n=>{if((n.ctrlKey||n.metaKey)&&n.key.toLowerCase()==="k")return n.preventDefault(),vn.length&&Cs(),Ce("#drawer").open&&Ce("#drawer").close(),Bi("palette");if(n.key==="Escape"&&vn.length)return Cs();if(n.target.id==="search"&&n.key==="Enter"&&!n.isComposing&&yt==="Overview"&&Ue.q?.trim()){let e=Ut.filter(Zt).sort(Mn),t=e.filter(r=>r.org.toLowerCase()===Ue.q.trim().toLowerCase()),i=t.length?t:e;if(i.length&&new Set(i.map(r=>r.org)).size===1)return n.preventDefault(),Ms(i[0],i)}if(!(n.target.matches("input,select,textarea,[contenteditable]")||document.querySelector("dialog[open]")||n.metaKey||n.ctrlKey||n.altKey)){if(vn.length){n.key===" "&&(n.preventDefault(),i1());return}n.key==="/"&&(n.preventDefault(),Ce("#search").focus()),n.key==="d"&&zi.click("board"),n.key==="w"&&n1(),n.key==="t"&&Bi("console"),n.key==="a"&&Bi("analyst")}});var Hn=Ce("#notifications"),Id=[],Ld=new Set;try{Ld=new Set(JSON.parse(localStorage.getItem("bankocalypse.seen")||"[]"))}catch{}function r1(){for(let n of Id)Ld.add(n.id);try{localStorage.setItem("bankocalypse.seen",JSON.stringify([...Ld].slice(-200)))}catch{}a1()}function a1(){let n=Id.filter(t=>!Ld.has(t.id)).length,e=Ce("#alertCount");e.hidden=!n,e.textContent=n||"",Ce("#bell").setAttribute("aria-label","Notifications"+(n?", "+n+" unread":""))}function aC(){Rt("#dock",jE),Rt("#clock",(location.hostname.startsWith("bankrupt-research-preview.")?"PREVIEW \xB7 ":"")+nt("Radio",15)+"<time></time>");let n=()=>Ce("#clock time").textContent=new Date().toISOString().slice(11,19)+" UTC";n(),setInterval(n,1e3),Rt("#right",'<button class="tool" id="bell" popovertarget="notifications" data-hint="Notifications" aria-label="Notifications">'+nt("Bell",21)+'<span id="alertCount" hidden></span></button>'+ot("export","Download","Export CSV","export")),Rt("footer",at("method","Data & methodology \xB7 EuRepoC / CC BY-NC 4.0","link")+ot("share","Share2","Copy view link")),Hn.innerHTML='<div class="line"><div><h2>Notifications</h2><small>Latest 3 bank incidents worldwide</small></div><div id="noticeTools"></div><button class="tool" popovertarget="notifications" popovertargetaction="hide" aria-label="Close notifications">'+nt("X",18)+'</button></div><div id="alerts"></div>',Hn.addEventListener("beforetoggle",e=>{e.newState==="open"&&(Ls(),va=!1,Dd(),r1())})}function Dd(){let n=S0(an,1/0),t=y0(an.filter(Zt),yn).map(a=>'<div class="signal high">'+nt("Activity")+"<span>"+de(a.region)+" \xB7 "+a.recent+" incidents in 48 hours \xB7 prior average "+a.baseline.toFixed(1)+" \xB7 leading type "+de(a.top)+"</span></div>").join("");Hn.querySelector("#warnings")||Ce("#alerts").insertAdjacentHTML("beforebegin",'<div id="warnings"></div>'),Rt("#warnings",'<div class="missedNotice">'+zi.missed()+"</div>"+t+(xn.size?at("hub:watch",nt("Bookmark",15)+" "+n.filter(a=>ml(a.item)&&qr(a.item,7)).length+" watchlist incidents \xB7 7 days","watchLink"):"")),Id=n.slice(0,3),XE(n),Rt("#noticeTools",ot("sound",Ss?"Volume2":"VolumeX",Ss?"Mute alerts":"Enable alert sound",Ss?"on":"")+ot("history",va?"Bell":"History",va?"Latest three":"Incident history")),Hn.querySelector("small").textContent=va?"Bank incident history":"Latest 3 bank incidents worldwide";let i=document.activeElement?.dataset.a,r=Hn.contains(document.activeElement);Rt("#alerts",(va?n:Id).map(a=>Rm(a,a.date?void 0:"Archive \xB7 "+a.item.date,!0)).join("")||"<p>No bank reports available.</p>"),r&&i&&[...Hn.querySelectorAll("[data-a]")].find(a=>a.dataset.a===i)?.focus({preventScroll:!0}),Hn.matches(":popover-open")?r1():a1()}var Sd;function Ds(){return Sd||(Sd=sC().finally(()=>{Sd=null})),Sd}async function sC(){try{let n=await fetch("/api",{headers:{"X-Intel":vt.intel?.created||"initial"},signal:AbortSignal.timeout(15e3)});if(!n.ok)return;let e=await n.json(),t=e?.forecast?.from!==vt.forecast?.from||e?.forecast?.reason!==vt.forecast?.reason,i=e?.edition?.date!==vt.edition?.date||e?.edition?.summary!==vt.edition?.summary||e?.reportAI!==vt.reportAI;if(e?.unchanged&&["updates","posts"].some(s=>Array.isArray(e[s])&&JSON.stringify(vt[s])!==JSON.stringify(e[s]))){let s=new Set([...document.querySelectorAll(".liveStory details[open]")].map(o=>o.parentNode.querySelector("h2").textContent));for(let o of["updates","posts"])Array.isArray(e[o])&&(vt[o]=e[o]);if(yt==="News"){Sa();for(let o of document.querySelectorAll(".liveStory details"))s.has(o.parentNode.querySelector("h2").textContent)&&(o.open=!0)}}if(e?.unchanged&&JSON.stringify(vt.serviceSignals||[])!==JSON.stringify(e.serviceSignals||[])&&(vt.serviceSignals=e.serviceSignals||[],yt==="Overview"&&Ce(".rdRibbon")&&(Ce(".rdRibbon").outerHTML=ti.ribbon()),kt.open&&Es==="watchdesk"&&Rt("#hub .inside",ti.render("watchdesk"))),e?.unchanged&&(vt.edition=e.edition,vt.reportAI=e.reportAI,vt.runs=e.runs,vt.chatEnabled=e.chatEnabled,vt.forecast=e.forecast),e?.unchanged&&(zi.capture(),i&&yt==="Workspace"&&Sa()),e?.unchanged&&t&&yt==="Outlook"&&Sa(),e?.unchanged&&t&&yt==="Overview"&&Rt("#homeProjection",l1()),e?.runs&&kt.open&&Es==="console"&&(vt.runs=e.runs,Rt("#hub .inside",Q_())),!e||e.unchanged){yt==="Overview"&&!bs&&!vn.length&&!Dr&&Ps();return}let r=i||t||e.intel?.created!==vt.intel?.created||["rows","posts","updates","withdrawn"].some(a=>JSON.stringify(e[a])!==JSON.stringify(vt[a]));vt=e;try{localStorage.desk=JSON.stringify(e)}catch{}r?(Z_(),zi.capture(),yl(!1),vn.length&&(vn=Ut.filter(a=>a.date&&yn[a.c[0]]).sort(Mn).slice(0,12))):(zi.capture(),yt==="Overview"&&!Dr&&Ps())}catch{}}function pi(n,e=!1){Ue=e?{...n}:{...Ue,...n},ei=0,yl()}var hl;function yl(n=!0){if(Oi(),clearTimeout(Ts),Ut=Em(Ue),gi=Td("country"),n){let s=new URLSearchParams(Object.entries(Ue).filter(([,o])=>o));yt!=="Overview"&&s.set("view",yt),jt!=="Incidents"&&s.set("metric",jt),history.replaceState(null,"",location.pathname+(s.size?"?"+s:""))}Rt("#nav",wm.map((s,o)=>ot("go:"+s,["Landmark","LayoutDashboard","Shield","ChartNoAxesCombined","BrainCircuit","Newspaper","Telescope"][o],s,yt===s?"active":"")).join(""));let e=yt==="Overview",t=Ue.start===Am&&!Ue.end?"AI era":!Ue.start&&!Ue.end?"All time":Ue.start===As(6)&&!Ue.end?"Last 7 days":Ue.start===As(29)&&!Ue.end?"Last 30 days":"Custom dates",i=(s,o,c)=>ot(s,o,c,"pill"),r=Object.keys(ur).filter(s=>Ue[s]),a=r.length+ +!!(Ue.start||Ue.end)+ +(!!Ue.banks&&!e)+ +!!Ue.q;if((document.activeElement!==Ce("#search")||!Ce("#search"))&&Rt("#toolbar",`<label class="field">${nt("Search",19)}<input type="search" aria-label="Search incidents" id="search" placeholder="${e?"Search banks or countries\u2026":"Search incidents or countries\u2026"}" value="${de(Ue.q)}"></label>`+i("dates","CalendarDays",t)+ot("alltime","AllTime",t==="All time"?"AI era":"All time",t==="All time"?"on":"")+i("country","Earth",Ue.country?Wt(Ue.country):"All locations")+i("cat","Layers",Ue.cat||"Attack types")+(e?ot("banklist","Landmark","Browse 3D banks"):ot("banks","Landmark",Ue.banks?"Show all sectors":"Banks only",Ue.banks?"on":""))+ot("filters","SlidersHorizontal","Filters","solid",a?'<b class="badge">'+a+"</b>":"")),Rt("#chips",(!e&&Ue.banks?at("banks","Banks \xD7")+at("banklist",nt("Landmark")+" Browse 3D banks"):"")+[...r,...Ue.q?["q"]:[],...t!=="All time"?["dates"]:[]].map(s=>at("remove:"+s,de(s==="country"?Wt(Ue.country):s==="dates"?t==="Custom dates"?(Ue.start||"Any")+" \u2013 "+(Ue.end||Ir()):t:Ue[s])+" \xD7")).join("")+(a?at("reset","Reset view"):"")),Ce("#toolbar").hidden=Ce("#chips").hidden=yt==="Workspace",Ce("#hero").classList.toggle("behind",!e),Ce("#hero").inert=!e,Ce("#below").hidden=!e,Ce("#page").hidden=e,e){Ps();let o=(Ue.q?.trim()&&Object.keys(gi).length===1?Object.keys(gi)[0]:"")||Ue.country;hl!==o&&(hl=o,_t("focus",hl));let c=Ue.country?Wt(Ue.country):Ue.region||"Bank incidents";Rt("#summary",`<div class="eyebrow">${nt("Activity",16)} Bank observatory</div><h1>${de(c)}</h1><div class="big">${qn(pl(Ut))}</div><div class="dim">${jt==="Reports"?"Linked reports":"Reported incidents"}</div><div class="stats">${at("country","<b>"+Object.keys(gi).length+"</b>"+nt("Earth",15)+"Countries")}${at("banklist","<b>"+Object.keys(Td("org")).length+"</b>"+nt("Landmark",15)+"Targets")}</div>`+at("method",nt("Info",14)+" "+(t==="All time"?"All time \xB7 Since 2007":t==="AI era"?"Since 30 Nov 2022 \xB7 AI era":"Selected coverage")+"<br>Public reports \xB7 Coverage varies","note")+`<div class="legend"><div class="eyebrow">${jt} per country</div><div class="scale"></div><div class="line"><span>1\u20133</span><span>4\u20139</span><span>10\u201324</span><span>25+</span></div></div>`),JE(),Rt(".legend",'<div id="heatScale" role="group"><span>1\u20133</span><span>4\u20139</span><span>10\u201324</span><span>25+</span></div><div id="homeProjection">'+l1()+"</div>"+K_());let l=new Set,u=Ut.filter(d=>d.coverage==="Feed"&&d.reports.length).map(d=>({...d.reports[0],update:d.reports[0].date!==an.find(h=>h.id===d.id)?.reports.at(-1)?.date,item:d,id:d.id})).sort((d,h)=>h.date.localeCompare(d.date)).slice(0,4);for(let d of u)l.add(d.id);let f=u.map(d=>Rm(d)).concat([...Ut].filter(d=>!l.has(d.id)).sort((d,h)=>h.date.localeCompare(d.date)).slice(0,4-u.length).map(d=>Rm({title:d.title,id:d.id,item:d},d.date)));Rt("#latest",'<div class="line"><h2>Latest bank reports</h2><div class="row">'+ot("banklist","Search","Find a bank")+ot("desk:brief","Newspaper","Daily briefing")+"</div></div>"+(f.length?f.join(""):_a())+at("allbanks",nt("ArrowRight",19),"more","View all bank incidents")),Rt("#below",ti.ribbon()+(Ut.length?Y_()+YE()+s1():_a())),Ma(),Ce("#replaySlot").innerHTML=j_()}else Sa()}function Rm(n,e,t=!1){let i=!t&&Ue.country&&n.item?.c.includes(Ue.country)?Ue.country:n.item?.c[0];return at(n.id?"detail:"+n.id:"news:"+xl.indexOf(n),"<strong>"+(n.item&&Zt(n.item)?nt("Landmark",15)+" ":"")+de(n.title)+'</strong><div class="meta">'+(i?W_(i)+" "+de(Wt(i)):n.item?"Unlocated":de(n.source?.includes("Bluesky")?"Bluesky post":n.source||"Unlocated"))+" "+(n.update?'<span class="tag">Update</span>':Nd(n.item))+" "+(n.date?_s(n.date):"<small>"+de(e||"Undated")+"</small>")+"</div>","report")}var Nd=n=>'<span class="tag '+(n?.confidence||"")+'">'+(n?.confidence||"News")+"</span>",_a=()=>'<div class="empty"><h3>No matching records</h3><p>Try a wider date range or clear the filters.</p>'+at("clear","Show all time","pill")+"</div>";function Ma(){Rt("#tools",ot("world","Earth","World \xB7 reset camera and location")+ot("plus","Plus","Zoom in")+ot("minus","Minus","Zoom out")+ot("spin","Rotate3d","Toggle rotation",Fi?"on":"")+ot("full","Maximize","Full screen"));let n=Ce("#heatScale");n&&(n.hidden=wd!==ol,n.setAttribute("aria-label",jt+" per country")),Rt("#modes",["Signals \xB7 solar lighting","Terrain","Satellite \xB7 solar lighting","Wireframe","Incident heatmap","Night lights"].map((e,t)=>ot("mode:"+t,["Activity","Mountain","Satellite","Grid3X3","Flame","Moon"][t],e,wd===t?"on":"")).join(""))}function oC(n){let[e,t]=X_(Td(n))[0]||[],i=pl(Ut);return t?at("drill:"+n+"="+e,nt("Sparkles",20)+'<span class="eyebrow">Key insight</span><span><b>'+de(n==="country"?Wt(e):e)+"</b> accounts for "+qn(t)+" of "+qn(i)+" "+jt.toLowerCase()+" ("+Math.round(t/i*100)+"%) in this selection. "+(i<20?"Small sample.":n==="sector"?"Public reporting can favor regulated sectors.":"This reflects coverage, not risk.")+"</span>"+nt("ArrowRight"),"strip"):""}function s1(){let n=pl(Ut),e=(d,h)=>'<div class="card"><h2>'+d+"</h2><small>"+qn(n)+" "+jt.toLowerCase()+" \xB7 "+de(Ue.start||"All time")+" \u2013 "+de(Ue.end||Ir())+"</small>"+h+"</div>";function t(d){let h=X_(Td(d)).slice(0,6);return h.map(([p,_])=>{let g=d==="country"?Wt(p):p;return at(d==="org"?"target:"+encodeURIComponent(p):"set:"+d+"="+p,"<span>"+de(g)+'</span><div><i style="width:'+_/h[0][1]*100+'%"></i></div><small>'+qn(_)+"</small>","bar",g+" \xB7 "+_+" / "+n)}).join("")||"<p>No country identified.</p>"}let i=Ut.flatMap(d=>jt==="Reports"?d.reports.map(h=>h.date.slice(0,10)):[d.date]).filter(Boolean).sort(),r=Ue.start||i[0]||Ir(),a=Ue.end||Ir(),s=(Date.parse(a)-Date.parse(r))/26298e5,o=s>60?4:s>1.5?7:10,c={};for(let d of i)c[d.slice(0,o)]=(c[d.slice(0,o)]||0)+1;let l=new Date(r.slice(0,o)),u="",f=Math.max(1,...Object.values(c));for(let d=0;d<80&&l<=new Date(a);d++){let h=ys(l).slice(0,o),p=ys(l),_=c[h];o===4?l.setUTCFullYear(l.getUTCFullYear()+1):o===7?l.setUTCMonth(l.getUTCMonth()+1):l.setUTCDate(l.getUTCDate()+1);let g=ys(+l-864e5);u+=_?at("range:"+(p<r?r:p)+"="+(g>a?a:g),'<i style="height:'+Math.max(2,_/f*100)+'%"></i>',"column",h+" \xB7 "+_):'<button disabled class="column" title="'+h+' \xB7 No data"></button>'}return'<div class="grid">'+e(jt+" over time",'<div class="chart">'+u+'</div><div class="line"><small>'+de(r)+"</small><small>"+de(a)+'</small></div><p class="note">Hatching indicates missing observations.</p>')+e("Top countries",t("country"))+(yt==="Overview"?e("Top bank targets",t("org")):e("Top sectors",t("sector")))+e("Attack types",t("cat"))+e("Actor types",t("actor"))+e("Reported AI involvement",'<div class="big">'+pl(Ut.filter(d=>d.ai))+"</div><p>Explicit mentions only. Date alone is insufficient evidence.</p><br>"+at("set:ai=Explicit","See evidence \u2192","link"))+"</div>"}var sn=(n,e)=>{try{let t=new URL(n);if(t.protocol==="https:"&&!t.username&&!t.password)return'<a target="_blank" rel="noopener noreferrer" href="'+de(t.href)+'">'+de(e||t.hostname)+" \u2197</a>"}catch{}return""},Rs=n=>new Date(n+"T00:00:00Z").toLocaleDateString("en-GB",{day:"numeric",month:"short",timeZone:"UTC"}),o1=n=>Rs(n.from)+" \u2013 "+Rs(n.through)+" "+n.through.slice(0,4)+" UTC",Nm=()=>vt.forecast?.from===Ir()?vt.forecast:{reason:"Waiting for the latest worldwide data."};function l1(){let n=Nm(),e=n.reason?'<span class="fcWait">'+de(n.reason)+"</span>":'<span class="homeNumbers"><span>Today <b>'+n.daily.toFixed(1)+"</b></span><span>7 days <b>\u2248 "+n.estimate+"</b></span></span>";return at("go:Outlook",'<span class="homeForecastTitle">'+nt("Telescope",16)+" Daily forecast "+nt("ChevronRight",15)+"</span>"+e+"<small>Worldwide \xB7 Provisional</small>","homeForecast")}var Mm={average:"seven-day average",recent:"exponentially weighted average of the last 14 days",fortnight:"14-day average",weekday:"blend of the last week and four matching weekdays"};function lC(n){let e=n.dayModel?.method||"average",t=n.weekModel?.method||"average";return e===t?"Both estimates use the "+Mm[e]+".":"Daily method \xB7 "+Mm[e]+". Weekly method \xB7 "+Mm[t]+"."}function cC(n){return n.reason?n.reason:"Worldwide \xB7 "+Rs(n.from)+" UTC \xB7 Today\u2019s projected pace is "+n.daily.toFixed(1)+" newly reported banking incidents per day. About "+n.estimate+" would be reported over seven days ("+o1(n)+"). Reporting volume only \xB7 provisional."}function O_(n){let e=n.history||[];return'<details class="fcHistory"><summary>Daily forecasts vs. first reports</summary>'+(e.length?"<table><thead><tr><th>Day \xB7 UTC</th><th>Forecast</th><th>Reported</th></tr></thead><tbody>"+e.map(t=>"<tr><td>"+Rs(t.date)+"</td><td>"+t.estimate.toFixed(1)+"</td><td>"+(t.observed??"No coverage")+"</td></tr>").join("")+"</tbody></table><p>Past seven days with saved estimates. Reported counts can change as new sources arrive.</p>":"<p>The first comparison will appear after a full UTC day closes. Earlier estimates are never reconstructed.</p>")+"</details>"}function uC(){let n=Nm();if(n.reason)return'<section class="card forecast"><div class="eyebrow">Worldwide \xB7 Daily forecast</div><p>'+de(n.reason)+"</p>"+O_(n)+"</section>";let e=new Set(n.incidentIds),t=_n().filter(s=>s.coverage==="Feed"&&e.has(s.id)),i=Math.max(...n.days.map(s=>s.count)),r=n.days.map(s=>`<div title="${de(s.date)} \xB7 ${s.count} first reports"><b>${s.count}</b><i style="height:${Math.max(2,86*s.count/i)}px"></i><small>${Rs(s.date)}${s.active?"":"*"}</small></div>`).join(""),a=n.meanAbsoluteError===null?"There are too few comparable weeks to measure typical error.":"Across "+n.comparisons+" historical comparisons, the average absolute error was "+n.meanAbsoluteError+" incidents per week. This uses today\u2019s snapshot and may include late reports.";return`<section class="card forecast">
 <div class="fcHead"><div class="eyebrow">${nt("Telescope")} Worldwide \xB7 Daily forecast</div><span>Provisional</span></div>
 <div class="fcBody"><div>
 <h2>Newly reported banking incidents</h2>
 <div class="fcTotals"><div><small>Today \xB7 ${Rs(n.from)}</small><div class="fcNumber">${n.daily.toFixed(1)}</div></div>
 <div><small>Next 7 days</small><div class="fcNumber">\u2248 ${n.estimate}</div></div></div>
 <small>${o1(n)} \xB7 Includes today</small>
 <p>${lC(n)} Reports can arrive late or in batches.</p>
 <div class="fcAction">${at("explainForecast",nt("MessagesSquare")+" Explain forecast","fcAsk")}<small>Updates daily at 00:00 UTC</small></div></div>
 <div class="fcChart"><strong>First reports by day</strong><div class="fcBars">${r}</div>
 <small>${n.coverage} of 7 days with feed articles \xB7 UTC${n.coverage<7?" \xB7 * No new feed articles":""}</small></div></div>
 <div class="fcFoot"><div><strong>How sensitive is the seven-day average?</strong>
 <p>Using the six remaining days to estimate a full week gives <b>${n.omitBusiest}</b> without the busiest day and <b>${n.omitQuietest}</b> without the quietest. The actual count can fall outside these scenarios.</p></div>
 <div><strong>Coverage and limits</strong><p>${a} Counts use one first publication per incident across all banks, regardless of page filters. The forecast cannot identify future victims.</p></div></div>
 <details><summary>How the forecast model is chosen</summary><p>We test earlier dates using the data now available for preceding days. We compare a seven-day average with estimates that give more weight to recent days, combine matching weekdays or use a longer window. A switch requires at least 10% lower average absolute error over 14 daily or four weekly comparisons. Late publications can change these comparisons.</p><p>${n.dayModel?.error!=null?"Daily test \xB7 "+n.dayModel.comparisons+" days \xB7 "+n.dayModel.error+" reports average absolute error.":"Too few comparable days to assess daily accuracy."}</p></details>
 ${O_(n)}
 <details><summary>Review supporting incidents (${t.length})</summary>${vl(t)}</details>
 </section>`}var dC=`<div class="card bodycopy"><div class="eyebrow">Scenarios \xB7 outside the historical record</div>
<h2>2027 outlook</h2><h3>Shared providers could magnify the reach of a breach</h3><p>The Casio and Sompo disclosures describe exposure through suppliers. Better isolation could limit future spillover. Watch for separate customers naming the same provider and for corrected exposure totals.</p>
<h3>AI use may become easier to document</h3><p>Reports on defense targets and Ivanti explicitly mention AI. Attribution can rest on indirect evidence, and ordinary automation may explain similar behavior. Watch for independent investigations that document actual model use.</p>
<h3>More visible disruptions could reflect disclosure practices</h3><p>Omaha and Kansas illustrate how emergency responses bring incidents into view. Quieter interruptions may go unreported. Compare outage durations and disclosure requirements within the same jurisdictions.</p><small>Editorial scenarios based on December 2026 coverage. No probabilities assigned.</small></div>`;function fC(n){if(n.origin==="filing")return"Regulatory disclosure. The filing alone does not establish a direct attack against the bank.";if(n.normalized)return"Automated summary \xB7 "+n.normalized+" \xB7 source language "+n.lang;if(n.id==="E3830")return"A later settlement concerns the 2024 MoneyGram incident. Settlement value and stolen funds are distinct.";if(n.item)return n.item.impact;let e=n.title.toLowerCase();return/sentenc|prison|extradit|plead|convict/.test(e)?"A legal development is being tracked separately from the underlying activity. No additional incident is counted.":/patch|vulnerabilit|zero.day|flaw/.test(e)?"Coverage concerns a software security issue. The headline alone does not establish how many organizations were affected.":/breach|ransomware|cyberattack|attack|theft/.test(e)?"The publisher describes a possible security incident. Its scope and any overlap with previous reports still need review.":"Security news from "+n.source+". The newsroom has not linked this item to a distinct incident."}function Sa(){let n="",e="",t=Ut;if(yt==="Analytics"&&(e=["Incidents","Reports"].map(i=>ot("metric:"+i,i==="Incidents"?"Shield":"Newspaper",i,jt===i?"on":"")).join(""),n=Y_()+"<p>Reports counts linked feed publications only. Country totals can overlap. Dates use archive starts or feed publications.</p>"+(t.length?s1():_a())),yt==="Insights"&&(n=ti.render("patterns")+(t.length?["country","sector","cat","actor"].map(i=>oC(i)+"<br>").join("")+"<p>Base period "+de(Ue.start||"All time")+" through "+de(Ue.end||Ir())+". See Analytics for worldwide bank activity over comparable time windows.</p>":_a())),yt==="Outlook"&&(n=uC()+dC),yt==="Workspace"&&(n=zi.render(),e=ot("hub:watch","Bookmark","Manage watchlist")),yt==="Incidents"||yt==="News"){let i=yt==="News";if(i){e=ot("articles","Newspaper","Latest news",or?"":"on")+ot("posts","Radio","Social posts",or?"on":"");let r=new Set(xl.map(l=>l.link)),a=(vt.updates||[]).filter(l=>r.has(l.link)||Date.parse(l.date)<=Date.now()-ys||Ue.start&&l.date.slice(0,10)<Ue.start||Ue.end&&l.date.slice(0,10)>Ue.end||Ue.q&&!(l.title+" "+l.source+" "+(l.label||"")).toLowerCase().includes(Ue.q.toLowerCase())||Ue.country&&Ue.country!==l.cc||Ue.region&&Ue.region!==yn[l.cc]?.[1]||Ue.banks&&!l.bank?!1:!Object.keys(ur).some(u=>u!=="country"&&u!=="region"&&Ue[u])),s=new Map;for(let l of a){if(!l.social)continue;let u=l.source+"|"+l.title;s.has(u)?s.get(u).also.push(l):s.set(u,{...l,also:[]})}let o=[...s.values()],c=(vt.posts||[]).map(l=>({...l,article:Ad.find(u=>u.link===l.link)})).filter(l=>l.article);t=(or?[...o,...c]:[...Ad,...o,...a.filter(l=>!l.social).map(l=>({...l,supplement:!0}))]).sort((l,u)=>u.date.localeCompare(l.date)),n=at("hub:watchdesk",nt("Radio")+" Service watch \xB7 Bank notices and service updates","chip")+"<p>"+(or?"Selected X reports and publisher posts on Bluesky.":"Latest reporting and selected X updates.")+" Unverified reports do not count as bank attacks.</p>"}else e='<select id="sort" aria-label="Sort incidents">'+["Newest","Oldest","Organization"].map(r=>"<option "+(bd===r?"selected":"")+">"+r+"</option>").join("")+"</select>",t=[...Ut].sort((r,a)=>bd==="Organization"?r.org.localeCompare(a.org):bd==="Newest"?a.date.localeCompare(r.date):r.date.localeCompare(a.date)),n="<p>Archive start dates \xB7 feed publication dates \xB7 "+qn(t.length)+" incidents</p>";ei=Math.min(ei,Math.max(0,Math.ceil(t.length/12)-1)),n+='<div class="card" style="margin-top:18px">'+t.slice(ei*12,ei*12+12).map(r=>{if(!i)return at("detail:"+r.id,"<small>"+de(r.period||r.date||"Undated")+"</small><span>"+de(r.title)+'</span><span class="dim">'+de(r.c.length>1?r.c.length+" countries":xi(r))+"</span><span>"+Nd(r)+"</span>"+nt("ChevronRight"),"listrow");if(r.social||r.supplement){let s=r.social?"Unverified":r.label,o=r.also?.length?'<details class="moreSources"><summary>'+r.also.length+" more on this topic</summary>"+r.also.map(c=>"<div>"+_s(c.date)+" \xB7 "+sn(c.link,"View on X")+"</div>").join("")+"</details>":"";return'<article class="story liveStory"><div class="meta">'+de(r.source)+" \xB7 "+_s(r.date)+' <span class="tag">'+de(s)+"</span></div><h2>"+(r.cc?W_(r.cc)+" ":"")+de(r.title)+"</h2>"+sn(r.link,r.social?"View original on X":"Read source")+o+"</article>"}let a=r.article||r;return'<article class="story"><div class="meta">'+de(or?"@bleepingcomputer.com":a.source)+" \xB7 "+_s(r.date)+" "+Nd(a.item)+"</div><h2>"+de(a.title)+"</h2><p>"+de(fC(a))+"</p>"+sn(r.url||r.link,or?"View post":"Read source")+(or?sn(a.link,"Related article"):"")+(a.id?at("detail:"+a.id,"Incident details","link"):"")+(a.item&&Zt(a.item)?$l(a.item,de):"")+"</article>"}).join("")+(t.length?'<div class="line" style="margin-top:20px">'+(ei?ot("prev","ArrowLeft","Previous"):"<span></span>")+"<small>Page "+(ei+1)+" / "+Math.ceil(t.length/12)+"</small>"+(t.length>12*(ei+1)?ot("next","ArrowRight","Next"):"<span></span>")+"</div>":_a())+"</div>"}Rt("#page",'<div class="line sectionTitle"><h1>'+yt+'</h1><div class="controls">'+e+"</div></div>"+n),yt==="Workspace"&&zi.animate()}function kr(n,e,t=!1){let i=Ce(t?"#drawer":"#detail");document.fullscreenElement&&!document.fullscreenElement.contains(i)&&document.fullscreenElement.append(i),i.innerHTML='<div class="line"><h2>'+de(n)+"</h2>"+at("close",nt("X",22),"","Close")+"</div>"+e,i.open||i.showModal(),i.scrollTop=0}function c1(n){return{E2773:[["CN","US"]],E752:[["VN","PH"]]}[n.id]||[]}function Ps(){if(yt!=="Overview")return;_t("data",gi),_t("links",Ut.flatMap(c1)),_t("recent",new Set(Ut.filter(e=>e.coverage==="Feed"&&e.reports.length&&Date.now()-Date.parse(an.find(t=>t.id===e.id)?.reports.at(-1)?.date)<864e5).flatMap(e=>e.c)));let n=new Map;for(let e of Ut.filter(Zt).sort((t,i)=>i.date.localeCompare(t.date)))for(let t of e.c)gi[t]&&(n.has(t)||n.set(t,[]),n.get(t).push(e));_t("banks",{only:!0,pins:new Map([...n].map(([e,t])=>[e,Is(t[0])+" \xB7 "+Wt(e)]))})}function hC(n){let e=Ut.filter(r=>Zt(r)&&(!n||r.c.includes(n))).sort((r,a)=>a.date.localeCompare(r.date));if(e.length===1)return Lr(e[0]);kr(n?"Banks \xB7 "+Wt(n):"Bank incidents",e.length?'<input id="bankFind" type="search" aria-label="Find a bank or country" placeholder="Find a bank or country\u2026" enterkeyhint="search"><div class="options" id="bankMatches">'+e.map(r=>at("detail:"+r.id,nt("Landmark")+" "+de(Is(r))+"<br><small>"+de(r.date)+" \xB7 "+de(xi(r))+"</small>")).join("")+"</div>":_a());let t=Ce("#bankFind");if(!t)return;let i=[...document.querySelectorAll("#bankMatches button")];t.oninput=()=>{let r=t.value.trim().toLowerCase();i.forEach((s,o)=>{s.hidden=!e[o].search.includes(r)});let a=i.filter(s=>!s.hidden).length;t.setCustomValidity(a?"":"No bank in these filters matches your search.")},t.onkeydown=r=>{if(r.key==="Enter"&&!r.isComposing){let a=i.find(s=>!s.hidden);a?a.click():t.reportValidity()}},t.focus({preventScroll:!0})}function Is(n){return n.org&&n.org!=="Not available"?n.org.replace(/ and other institutions$/i,""):n.title.match(/(?:[A-Z][a-z]+ ){0,3}Bank(?: of [A-Z][a-z]+)?/)?.[0]||"Bank"}var Pm;function u1(){Pm?.(),Pm=null,Ce("#detail").classList.remove("bankDialog")}Ce("#detail").addEventListener("close",()=>{Ce("#detail").classList.contains("bankDialog")&&_t("focus",Ue.country),u1()});function Lr(n,e=[]){if(!n)return;clearTimeout(Ts),u1();let t=n.coverage==="Archive",i=Zt(n)?'<section class="model"><div id="bank" tabindex="0" aria-label="Interactive bank illustration. Use arrows to rotate, plus and minus to zoom."></div><div class="modelKeys">'+[["left","ArrowLeft","Rotate left"],["right","ArrowRight","Rotate right"],["in","Plus","Zoom in"],["out","Minus","Zoom out"],["reset","RotateCcw","Reset view"]].map(([s,o,c])=>'<button data-bank="'+s+'" data-hint="'+c+'" aria-label="'+c+'" class="tool">'+nt(o)+"</button>").join("")+"</div></section>":"",r=e.length>1?'<label class="bankPicker">Bank reports<select id="chooseBank">'+e.map(s=>'<option value="'+de(s.id)+'" '+(s.id===n.id?"selected":"")+">"+de(Is(s))+" \xB7 "+de(s.date)+"</option>").join("")+"</select></label>":"",a=i?'<aside class="hud"><div class="eyebrow">'+nt("Landmark")+" "+de(n.c[0]||"\u2014")+"</div><h3>"+de(n.org==="Not available"?"Unnamed banking institution":n.org)+"</h3>"+[n.cat,n.period||n.date,n.confidence,n.loss,n.records].filter(Boolean).map(s=>"<div>"+de(s)+"</div>").join("")+"</aside>":"";kr(n.title,(i?'<div class="scene">'+i+a+"</div>":"")+r+(i?$_.actions(n)+KE(n)+$l(n,de):"")+'<div class="bodycopy">'+Nd(n)+" <small>"+n.id+"</small>"+(i?"":"<p>"+de(n.impact)+"</p>")+"<dl>"+Object.entries({Organization:n.org,Country:xi(n),Precision:n.c.length?"Country only":"Unknown",Sector:n.sector,Category:n.cat,Actor:n.actor,Motive:n.motive,[n.basis||"Start date"]:t&&!n.published?n.period||n.date:"",Reported:n.reports[0]?.date||n.published||"","Named group":At(n),Publishers:n.publishers,Assessment:n.evidence,"AI evidence":n.ai||"No explicit evidence coded","Loss / recovery":n.loss,"Affected customers":n.customers?.toLocaleString("en-US"),"Affected records":n.records,Retrieved:n.reports[0]?.seen}).map(([s,o])=>"<dt>"+s+"</dt><dd>"+de(o||"Not established")+"</dd>").join("")+"</dl><h3>Sources</h3>"+n.reports.map(s=>"<p>"+sn(s.link,s.source)+" \xB7 "+_s(s.date)+"<br><small>"+de(s.normalized?s.normalized+" \xB7 "+s.title:s.title)+"</small></p>").join("")+n.links.map(s=>"<p>"+sn(s)+"</p>").join("")+(n.id.startsWith("E")?sn("https://zenodo.org/records/14965395","EuRepoC \xB7 "+n.id):"")+"</div>"),r&&(Ce("#chooseBank").onchange=s=>Lr(e.find(o=>o.id===s.target.value),e)),i&&(Ce("#detail").classList.add("bankDialog"),Pm=xp(Ce("#bank"),Is(n)))}var pC=`<div class="bodycopy"><h3>Globe layers</h3><p>Night lights use NASA Black Marble 2016, by Joshua Stevens using Suomi NPP VIIRS data. Populated places are from Natural Earth. Sunlight is an approximate UTC simulation. Capital markers are geographic references. Dashed amber arcs indicate a documented relationship between two affected countries or an institution and its affected operation. They do not show traffic or an attacker\u2019s location.</p><p>Bank models are illustrative. Icons come from institution websites where available, with generic symbols elsewhere. Press W for War Room, T for the import log, A for the analyst, / for search or \u2318/Ctrl K for commands.</p><p>30 November 2022 marks the public launch of ${sn("https://openai.com/index/chatgpt/","ChatGPT")}. The AI era is a date preset. Only explicit claims appear in the AI subset.</p>
<h3>Reporting trends</h3><p>Worldwide counts use distinct first reports and historical start dates across all filters. A worldwide or regional signal appears at four or more cases in 48 hours, at least twice the prior 28-day rate, with a baseline of at least one event per 48 hours. Sparse archives, new sources and delayed reports can distort comparisons. Signals describe reporting activity and do not predict attacks.</p><p>Amounts include selected reported thefts and initial estimates grouped by currency. Recoveries, demands and approximate economic impact bands are excluded. Records exclude estimates and counts of people. Group names reflect mentions in headlines or linked reporting. Multiple publishers can repeat a single source.</p><p>Selected international headlines are matched against bank names and local incident terms. The English summary is a classification. SEC Item 1.05 filings for selected US issuers appear in News. Filing alone does not establish a direct bank attack.</p><h3>What is counted?</h3><p>The globe and notifications include attacks targeting banks, including central banks. The bell uses the first linked report per incident and fills remaining slots with dated archive records. Archive dates may reflect the incident, discovery or disclosure as indicated in the case. Other views retain wider coverage.</p><p>One incident per archive ID or grouped event. Some archive dates are approximate. All time includes undated entries. Feed incidents use publication dates. Boundaries include both UTC calendar dates. News also includes unclassified coverage and follow-ups.</p>
<p>The ${sn("https://zenodo.org/records/14965395","EuRepoC Global Dataset v1.3.2")} by Zettl-Schabath et al. covers politically relevant incidents in 2000\u20132024. Adapted, shortened and regrouped under ${sn("https://creativecommons.org/licenses/by-nc/4.0/","CC BY-NC 4.0")}. Selected FBI histories extend the timeline to 1988. A Marks & Spencer update uses the company\u2019s publication date. Selected 2025 and 2026 reports supplement the archive. Additional sources include Banking Dive, Finextra, FinTech Futures, Cyber Security News, Infosecurity Magazine and The Hacker News. Google News search is supplementary and subject to availability. The report panel uses the latest publication per incident. Playback visits dated targets in sequence, skipping gaps. No continuous historical monitoring is implied.</p>
<p>Country centers indicate named targets or organizational bases, never attack origins or street addresses. One event may affect several countries. Heat covers country polygons using the selected metric. Dark land has no matching reports. Bank symbols are country-level controls. Sector, actor and type summarize primary classifications. Missing data is not a measured zero.</p>
<p>Reviewed means archive research. Disclosed indicates reported acknowledgment, Reported indicates press coverage, Claim indicates an allegation. New bank incidents require an explicit attack disclosure from a monitored bank account or matching reports from two distinct publishers within 72 hours. Corroborated reports can still share sources. The assessment and source links appear in each incident. Older automated entries used headline matching. Repeat links and matching titles are combined. Matching organizations are compared by event date, named group and type. Similar reports can merge within 14 to 90 days. Matches can be wrong. Unresolved locations remain unplaced. Mint rings highlight feed incidents first reported within 24 hours.</p>
<p>Bank symbols open illustrative models labeled with the institution name. They do not identify a particular branch. Where several reports share a symbol, the latest opens first. Drag to rotate, Shift + scroll or pinch to zoom. Press Enter on the globe to pick a country. World resets location.</p>
<p>Geography \xB7 Natural Earth via world-atlas, ${sn("https://github.com/mledoze/countries","world-countries (ODbL)")}. Earth imagery via Three.js examples and WebGL Earth.</p></div>`;function d1(n){return n==="country"?["??",...Object.keys(yn).sort((e,t)=>Wt(e).localeCompare(Wt(t)))]:n==="region"?ya(Object.values(yn).map(e=>e[1])):n==="ai"?["Explicit","No evidence coded"]:ya((yt==="Overview"?an.filter(Zt):an).map(e=>e[n]))}var f1=(n,e)=>n==="country"?Wt(e):e;function h1(n){let e=d1(n);kr(ur[n],'<input type="search" id="find" placeholder="Find '+ur[n].toLowerCase()+'" aria-label="Find option"><div class="options">'+at("set:"+n+"=","All "+(n==="country"?"locations":ur[n].toLowerCase()+"s"))+e.map(t=>at(n==="org"?"target:"+encodeURIComponent(t):"set:"+n+"="+t,de(f1(n,t))+(n==="country"?" \xB7 "+(t==="??"?Ut.filter(i=>!i.c.length).length:gi[t]||0):""))).join("")+"</div>",!0),Ce("#find").oninput=t=>document.querySelectorAll(".options button").forEach(i=>i.hidden=!i.textContent.toLowerCase().includes(t.target.value.toLowerCase()))}function mC(){let n=Object.entries(ur).map(([i,r])=>"<label>"+r+'<select name="'+i+'"><option value="">All</option>'+d1(i).map(a=>'<option value="'+de(a)+'" '+(Ue[i]===a?"selected":"")+">"+de(f1(i,a))+"</option>").join("")+"</select></label>");kr("Filters",'<form id="form"><div class="controls">'+[["all","All time"],["era","AI era"],["week","7 days"],["month","30 days"]].map(([i,r])=>'<button type="button" data-a="preset:'+i+'">'+r+"</button>").join("")+'</div><p class="note">AI era starts with ChatGPT\u2019s public launch on 30 Nov 2022. AI involvement is separate.</p><div class="row">'+["start","end"].map(i=>"<label>"+i.toUpperCase()+' \xB7 UTC<input type="date" name="'+i+'" min="1900-01-01" max="'+Ir()+'" value="'+de(Ue[i])+'"></label>').join("")+"</div>"+n.join("")+'<div class="actions"><button type="button" data-a="clear">Clear all</button><button class="pill solid" id="apply">Apply</button></div></form>',!0);let e=Ce("#form"),t=()=>({...Ue,...Object.fromEntries(new FormData(e))});e.oninput=()=>{let i=t(),r=i.start&&i.end&&i.start>i.end;Ce("#apply").disabled=!!r;let a=Em(i);Ce("#apply").textContent=r?"Check dates":"Show "+qn(yt==="News"?Ad.length:a.length)+" "+(yt==="News"?"stories":"incidents"),Em(Ue)},e.onsubmit=i=>{i.preventDefault(),Ce("#drawer").close(),pi(t())},e.oninput()}function gC(){let n=Ut.flatMap(i=>(jt==="Reports"?i.reports:[null]).map(r=>({id:i.id,title:r?.title||i.title,organization:i.org,countries:xi(i),sector:i.sector,category:i.cat,actor:i.actor,motive:i.motive,confidence:i.confidence,evidence:i.evidence,impact:i.impact,ai:i.ai,loss:i.loss,records:i.records,start:i.coverage==="Archive"&&!i.published?i.period||i.date:"",date_basis:i.basis||"",published:i.published||r?.date||i.reports.map(a=>a.date).join(" | "),retrieved:r?.seen||i.reports.map(a=>a.seen).join(" | "),references:r?.link||[...i.links,...i.reports.map(a=>a.link)].join(" | "),source:i.id.startsWith("H")?"Primary reference":i.coverage==="Archive"?"EuRepoC CC BY-NC 4.0 https://zenodo.org/records/14965395":"Press"})));if(!n.length)return kr("Export",_a());let e=i=>'"'+String(i??"").replace(/^([\s]*[=+@-])/,"'$1").replaceAll('"','""')+'"',t=document.createElement("a");t.href=URL.createObjectURL(new Blob(["\uFEFF"+[Object.keys(n[0]),...n.map(Object.values)].map(i=>i.map(e).join(",")).join(`\r
`)],{type:"text/csv"})),t.download="Bankrupt.exe-"+jt+"-"+Ir()+".csv",t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),5e3)}function xC(n,e=!1){if(Dr){let t=Wn.slice(0,Ui+1).reverse().filter(i=>i.c.includes(n));return t.length?Ms(t[0],t):void 0}if(e||n!=="list"&&gi[n]){let t=Ut.filter(i=>Zt(i)&&i.c.includes(n)).sort((i,r)=>r.date.localeCompare(i.date));if(t.length)return Ms(t[0],t)}return Im(n)}function Im(n){if(n==="list")return h1("country");Fi=!1,_t("spin",!1),pi({country:n,region:""})}function xa(n){yt=n,ei=0,yl(),n==="News"&&Ds(),window.scrollTo(0,0)}document.onclick=n=>{let e=n.target.closest("button");if(!e)return;if(e.dataset.go)return xa(e.dataset.go);if(!e.dataset.a)return;let[t,i]=e.dataset.a.split(":"),[r,a]=(i||"").split("=");if(t==="desk")return zi.click(i,e);if(t==="showForecast")return kt.close(),vn.length&&Cs(),xa("Outlook");if(t==="explainForecast")return Bi("analyst"),mi?void 0:Cm("Explain today\u2019s daily forecast");if(t==="hub")return Hn.matches(":popover-open")&&Hn.hidePopover(),Bi(i);if(t==="follow")return F_(decodeURIComponent(i),e);if(t==="addWatch")return F_(Ce("#watchPick").value,e);if(t==="group")return Bi("groups",decodeURIComponent(i));if(t==="poll")return Ds().then(()=>{kt.open&&Es==="console"&&Bi("console")});if(t==="detail"&&kt.contains(e))return Pd(an.find(s=>s.id===i));if(t==="prompt")return n.preventDefault(),mi?void 0:(dl="",ws=[],Cm(e.textContent));if(t==="clearChat"){mi||(cr=[],ws=[],dl="",gl());return}if(t==="ask"){let s=an.find(o=>o.id===i);Bi("analyst"),ws=[i],dl="",Ce("#question").placeholder="Ask about "+s.org,cr.push("<small>Selected \xB7 "+de(s.org)+" \xB7 "+de(ba(s))+"</small>"),gl();return}if(t==="city"){Ce("#detail").close(),yt!=="Overview"&&xa("Overview"),Fi=!1,_t("spin",!1),Ce("#middle").scrollIntoView({block:"center"}),setTimeout(()=>_t("capital",i),120);return}if(t==="leaveReplay"){Oi(),Dr=!1,Ps(),_t("focus",Ue.country),Ce("#replaySlot").innerHTML=j_();return}if(t==="prevEvent")return bm(Ui-1);if(t==="nextEvent")return bm(Ui+1);if(t==="rewind")return bm(0);if(t==="speed"){let s=!!bs;Oi(),ma=ma===1?2:ma===2?4:ma===4?.5:1,e.textContent=ma+"\xD7",s&&Ce('[data-a="replay"]').click();return}if(t==="pauseRoom")return i1();if(t==="nextRoom")return lr&&(lr=!1,Ce('[data-a="pauseRoom"]').outerHTML=ot("pauseRoom","Pause","Pause tour")),Fd();if(t==="endRoom")return Cs();if(t==="roomCase")return Pd(an.find(s=>s.id===i));if(t==="target")return Ce("#search").value=decodeURIComponent(i),pi({q:decodeURIComponent(i)});if(t==="history"){va=!va,Dd(),Hn.scrollTop=0;return}if(t==="sound"){ga??=new AudioContext,ga.resume(),Ss=!Ss,J_(),Dd();return}if(t==="dismiss")return Nr.replaceChildren();if(t==="arrival")return Nr.replaceChildren(),Ms(an.find(s=>s.id===i));if(t==="event")return Ms(Wn[Ui]);if(t==="replay"){if(bs)return Oi();Fi=!1,_t("spin",!1),Ma(),Ed(Ui===Wn.length-1?0:Ui),e.innerHTML=nt("Pause"),e.dataset.hint="Pause timeline",e.setAttribute("aria-label",e.dataset.hint),bs=setInterval(()=>{if(Ui>=Wn.length-1)return Oi();Ed(Ui+1)},2300/ma);return}if(t==="banks")return pi({banks:Ue.banks?"":"1"});if(t==="allbanks")return Ue.banks="1",xa("Incidents");if(t==="banklist")return hC();if(t==="close")return e.closest("dialog").close();if(t==="go")return i==="News"&&(or=!1),xa(i);if(t==="set"||t==="drill"){Ce("#drawer").close(),t==="drill"&&(yt==="Overview"&&(Ue.banks="1"),yt="Incidents"),r==="country"?Im(a):pi({[r]:a}),t==="drill"&&scrollTo(0,0);return}if(t==="range")return pi({start:r,end:a});if(t==="remove")return pi(i==="dates"?{start:"",end:""}:{[i]:""});if(t==="reset"||t==="clear")return document.querySelectorAll("dialog").forEach(s=>s.close()),jt="Incidents",pi({},!0);if(Hn.contains(e)&&Hn.hidePopover(),t==="detail")return(Hn.contains(e)||e.closest("#latest")?Ms:Lr)(an.find(s=>s.id===i));if(t==="news"){let s=xl[i];return kr(s.title,"<p>"+de(s.source)+" \xB7 "+_s(s.date)+"</p><br>"+sn(s.link,"Open original report")+"<p>News only \xB7 no distinct incident identified</p>")}if(t==="alltime")return pi({start:Ue.start||Ue.end?"":Am,end:""});if(t==="filters"||t==="dates")return mC();if(t==="preset"){let s=Ce("#form");return s.elements.start.value={era:Am,all:"",week:As(6),month:As(29)}[i],s.elements.end.value="",s.oninput()}if(ur[t])return h1(t);if(t==="method")return kr("Coverage & methodology",pC);if(t==="share")return navigator.clipboard.writeText(location.href).then(()=>{Rt("#toast","View link copied"),setTimeout(()=>Rt("#toast",""),2200)});if(t==="export")return gC();if(t==="next"||t==="prev"){ei+=t==="next"?1:-1,Sa(),scrollTo(0,0);return}if(t==="articles"||t==="posts"){or=t==="posts",ei=0,Sa();return}if(t==="metric")return jt=i,yl();if(t==="world"){Dr=!1,Im(""),_t("focus","");return}if((t==="plus"||t==="minus")&&_t("zoom",t==="plus"?1.3:1/1.3),t==="spin"&&_t("spin",Fi=!Fi),t==="full")return Ce("#hero").requestFullscreen?document.fullscreenElement?document.exitFullscreen():Ce("#hero").requestFullscreen():Ce("#hero").classList.toggle("expanded");t==="mode"&&_t("mode",wd=+i),["mode","spin"].includes(t)&&(Ma(),document.querySelector('[data-a="'+e.dataset.a+'"]')?.focus({preventScroll:!0}))};document.oninput=n=>{if(n.target.id==="commands")return t1(n.target.value);if(n.target.closest("#periods"))return e1();if(n.target.id==="scrub")return Oi(),Fi=!1,_t("spin",!1),Ma(),Ed(+n.target.value);n.target.id==="search"&&pi({q:n.target.value})};document.onchange=n=>{zi.change(n.target)||n.target.id==="sort"&&(bd=n.target.value,ei=0,Sa())};var z_;function vC(){clearInterval(z_);let n=Ce("#stars"),e=n.getContext("2d");if(n.width=n.clientWidth,n.height=n.clientHeight,!n.width)return;let t="01\u30E1\u30A2\u30B9\u30AB\u30CF\u30BF\u30DF\u30ED\u30E6\u30CB\u30C4\u30CA\u30C6\u30A2\u30A4\u30B5\u30F2\u30AD\u30E8\u30B7\u30EF\u30D5\u30E90123456789",i=Array.from({length:Math.floor(n.width/21)},(a,s)=>({x:s*21,y:Math.random()*(n.height+500),v:.28+Math.random()*.68,a:.06+Math.random()*.16}));e.font="12px monospace";function r(){if(!document.hidden){e.clearRect(0,0,n.width,n.height);for(let a of i){a.y=(a.y+a.v)%(n.height+500);for(let s=0;s<28;s++){let o=a.y-s*16;o<0||o>n.height||(e.globalAlpha=(s===0?1.45:1-s/28)*a.a,e.fillStyle=s?"#16fb76":"#94ffba",e.fillText(t[Math.abs((a.x*73+s*41+Math.floor(a.y/160)*53)%t.length)],a.x,o))}}}}r(),matchMedia("(prefers-reduced-motion: reduce)").matches||(z_=setInterval(r,42))}var hi=document.createElement("div");hi.id="hint";hi.hidden=!0;function Ls(){hi.hidden=!0}function p1(n){let e=n.target.closest("[data-hint]");if(!e||n.pointerType==="touch")return Ls();let t=e.closest("dialog")||document.fullscreenElement||document.body;hi.parentNode!==t&&t.append(hi),hi.textContent=e.dataset.hint,hi.hidden=!1;let i=e.getBoundingClientRect();hi.style.left=Math.max(6,Math.min(innerWidth-hi.offsetWidth-6,i.left+(i.width-hi.offsetWidth)/2))+"px",hi.style.top=(i.bottom+46<innerHeight?i.bottom+7:i.top-39)+"px"}document.addEventListener("pointerover",p1);document.addEventListener("focusin",p1);for(let n of["scroll","pointerout","focusout","pointerdown","keydown"])document.addEventListener(n,Ls,!0);async function yC(){[yn,ul,q_]=await Promise.all(["countries","archive","seed"].map(t=>WE("/"+t+".json")));try{vt=JSON.parse(localStorage.desk||"{}")}catch{}ul=[...ul,...m0],aC(),Z_(),yl(!location.hash),!vt.intel?.created&&!vt.rows?.length&&(cl=void 0);let n=t=>{if(t){let i=_n().find(r=>encodeURIComponent(r.id)===t);i?Lr(i):(Rt("#toast","This incident is no longer in the current feed."),setTimeout(()=>Rt("#toast",""),4e3))}},e=()=>{if($_.route())return;if(location.hash.startsWith("#incident="))return n(location.hash.slice(10));let t=location.hash.slice(1);ti.has(t)&&Bi(t)};Ds().finally(e),window.addEventListener("hashchange",e),new ResizeObserver(vC).observe(Ce("#hero")),_t=await fy(Ce("#globe"),yn,xC,(t,i)=>{let r=Ce("#tip");r.hidden=!t,t&&(r.textContent=Wt(t)+" \xB7 "+(gi[t]||0)+" "+(gi[t]===1?jt.slice(0,-1):jt).toLowerCase()+(gi[t]?" \xB7 3D":""),r.style.left=Math.min(innerWidth-r.offsetWidth-6,i.clientX+12)+"px",r.style.top=i.clientY+16+"px")}),Ps(),_t("mode",wd),hl&&_t("focus",hl)}yC().catch(n=>{console.error(n),Rt("#toast","Some assets failed to load. Reconnect and refresh.")});var _C=0;setInterval(()=>{document.hidden||(document.querySelectorAll("[data-time]").forEach(n=>n.textContent=H_(n.dataset.time)),(++_C%3===0||yt==="News")&&Ds())},1e4);window.addEventListener("online",Ds);document.addEventListener("visibilitychange",()=>{document.hidden||Ds()});"serviceWorker"in navigator&&navigator.serviceWorker.register("/sw.js").catch(()=>{});document.addEventListener("fullscreenchange",()=>{if((document.fullscreenElement||document.body).append(Nr,Ce("#chatBubble"),Ce("#contract")),!document.fullscreenElement)for(let e of document.querySelectorAll("#hero dialog"))document.body.append(e)});var V_=Ce("#address").textContent;Ce(".caShort").textContent=V_.slice(0,4)+"\u2026"+V_.slice(-4);var G_;Ce("#copyAddress").onclick=async()=>{let n=Ce("#address"),e=Ce("#copyAddress"),t=n.textContent,i=!1;try{await navigator.clipboard.writeText(t),i=!0}catch{e.classList.add("manual");let r=window.getSelection(),a=document.createRange();a.selectNodeContents(n),r.removeAllRanges(),r.addRange(a);try{i=document.execCommand("copy")}catch{}i&&r.removeAllRanges()}Ls(),e.classList.toggle("copied",i),i&&e.classList.remove("manual"),Ce("#toast").textContent=i?"Contract address copied":"Address selected \xB7 Use Copy",clearTimeout(G_),G_=setTimeout(()=>{e.classList.remove("copied"),Ce("#toast").textContent=""},2200)}});SC();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

lucide/dist/esm/icons/activity.mjs:
lucide/dist/esm/icons/arrow-left.mjs:
lucide/dist/esm/icons/arrow-right.mjs:
lucide/dist/esm/icons/arrow-up-right.mjs:
lucide/dist/esm/icons/bell.mjs:
lucide/dist/esm/icons/bookmark-check.mjs:
lucide/dist/esm/icons/bookmark.mjs:
lucide/dist/esm/icons/box.mjs:
lucide/dist/esm/icons/brain-circuit.mjs:
lucide/dist/esm/icons/building-complex.mjs:
lucide/dist/esm/icons/calendar-days.mjs:
lucide/dist/esm/icons/calendar-range.mjs:
lucide/dist/esm/icons/chart-no-axes-combined.mjs:
lucide/dist/esm/icons/check.mjs:
lucide/dist/esm/icons/chevron-down.mjs:
lucide/dist/esm/icons/chevron-right.mjs:
lucide/dist/esm/icons/clock.mjs:
lucide/dist/esm/icons/code.mjs:
lucide/dist/esm/icons/coins.mjs:
lucide/dist/esm/icons/command.mjs:
lucide/dist/esm/icons/download.mjs:
lucide/dist/esm/icons/earth.mjs:
lucide/dist/esm/icons/file-text.mjs:
lucide/dist/esm/icons/fingerprint-pattern.mjs:
lucide/dist/esm/icons/flame.mjs:
lucide/dist/esm/icons/globe.mjs:
lucide/dist/esm/icons/grid-3x3.mjs:
lucide/dist/esm/icons/infinity.mjs:
lucide/dist/esm/icons/info.mjs:
lucide/dist/esm/icons/landmark.mjs:
lucide/dist/esm/icons/layers.mjs:
lucide/dist/esm/icons/layout-dashboard.mjs:
lucide/dist/esm/icons/map-pin-off.mjs:
lucide/dist/esm/icons/map-pin.mjs:
lucide/dist/esm/icons/maximize.mjs:
lucide/dist/esm/icons/messages-square.mjs:
lucide/dist/esm/icons/minus.mjs:
lucide/dist/esm/icons/monitor-play.mjs:
lucide/dist/esm/icons/moon.mjs:
lucide/dist/esm/icons/mountain.mjs:
lucide/dist/esm/icons/network.mjs:
lucide/dist/esm/icons/newspaper.mjs:
lucide/dist/esm/icons/pause.mjs:
lucide/dist/esm/icons/play.mjs:
lucide/dist/esm/icons/plus.mjs:
lucide/dist/esm/icons/radio.mjs:
lucide/dist/esm/icons/rewind.mjs:
lucide/dist/esm/icons/rotate-3d.mjs:
lucide/dist/esm/icons/rotate-ccw-clock.mjs:
lucide/dist/esm/icons/rotate-ccw.mjs:
lucide/dist/esm/icons/satellite.mjs:
lucide/dist/esm/icons/scan-eye.mjs:
lucide/dist/esm/icons/search.mjs:
lucide/dist/esm/icons/share-2.mjs:
lucide/dist/esm/icons/shield.mjs:
lucide/dist/esm/icons/skip-back.mjs:
lucide/dist/esm/icons/skip-forward.mjs:
lucide/dist/esm/icons/sliders-horizontal.mjs:
lucide/dist/esm/icons/sparkles.mjs:
lucide/dist/esm/icons/telescope.mjs:
lucide/dist/esm/icons/terminal.mjs:
lucide/dist/esm/icons/volume-2.mjs:
lucide/dist/esm/icons/volume-x.mjs:
lucide/dist/esm/icons/x.mjs:
lucide/dist/esm/lucide.mjs:
  (**
   * @license lucide v1.96.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
