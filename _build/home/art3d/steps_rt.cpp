// 차근차근 메뉴 그림(p-dec 소수, p-same 약분과 통분, p-clock 시각과 시간, 2026-12-29 · p-fcalc 분수의 계산, 2027-01-02 · writing 글쓰기 공방 common/img/writing.webp, 2026-12-31)을 브라우저 없이 그리는 작은 광선 추적기 — prog.js와 같은 시점·빛·색. 결과(1330×980 float RGBA)는 pack_rt.py로 webp. g++ -O3 -ffast-math -march=native -pthread rt.cpp -o rt && ./rt p-clock out.pam 64
#include <cmath>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <functional>
#include <thread>
#include <vector>
#include <string>
using namespace std; typedef float F;
struct V{F x,y,z;V(F a=0,F b=0,F c=0):x(a),y(b),z(c){}V operator+(V b)const{return{x+b.x,y+b.y,z+b.z};}V operator-(V b)const{return{x-b.x,y-b.y,z-b.z};}V operator*(F k)const{return{x*k,y*k,z*k};}V operator*(V b)const{return{x*b.x,y*b.y,z*b.z};}};
F dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}V cr(V a,V b){return{a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x};}F len(V a){return sqrtf(dot(a,a));}V nz(V a){return a*(1/len(a));}
struct T{V c[3],t;}; // 열 = 축
T I(){return{{V(1,0,0),V(0,1,0),V(0,0,1)},V()};}
V ap(const T&m,V p){return m.c[0]*p.x+m.c[1]*p.y+m.c[2]*p.z+m.t;}V rot(const T&m,V p){return m.c[0]*p.x+m.c[1]*p.y+m.c[2]*p.z;}
T mul(const T&a,const T&b){T r;for(int i=0;i<3;i++)r.c[i]=rot(a,b.c[i]);r.t=ap(a,b.t);return r;}
T tr(F x,F y,F z,F rx=0,F ry=0,F rz=0){T X=I(),Y=I(),Z=I();X.c[1]=V(0,cosf(rx),sinf(rx));X.c[2]=V(0,-sinf(rx),cosf(rx));Y.c[0]=V(cosf(ry),0,-sinf(ry));Y.c[2]=V(sinf(ry),0,cosf(ry));Z.c[0]=V(cosf(rz),sinf(rz),0);Z.c[1]=V(-sinf(rz),cosf(rz),0);T m=mul(mul(X,Y),Z);m.t=V(x,y,z);return m;}
V inv(const T&m,V p){V q=p-m.t;return{dot(q,m.c[0]),dot(q,m.c[1]),dot(q,m.c[2])};}
F mx(F a,F b){return a>b?a:b;}F mn(F a,F b){return a<b?a:b;}
F ex(F d,F z,F h,F r){F a=d+r,b=fabsf(z)-h+r;return mn(mx(a,b),0)+hypotf(mx(a,0),mx(b,0))-r;}
struct O{int k;T m;F a,b,c,r;V col;F rough,metal;V bc;F br;}; // k 0상자 1원기둥(z축) 2고리(z) 3공 4부채꼴 5반구종 6원뿔대(z)
F sd(const O&o,V w){V p=inv(o.m,w);switch(o.k){
case 0:{V q(fabsf(p.x)-o.a+o.r,fabsf(p.y)-o.b+o.r,fabsf(p.z)-o.c+o.r);return len(V(mx(q.x,0),mx(q.y,0),mx(q.z,0)))+mn(mx(q.x,mx(q.y,q.z)),0)-o.r;}
case 1:return ex(hypotf(p.x,p.y)-o.a,p.z,o.b,o.r);
case 2:{F d=hypotf(p.x,p.y)-o.a;if(o.c>0&&p.y<0){return mn(len(V(p.x-o.a,p.y,p.z)),len(V(p.x+o.a,p.y,p.z)))-o.b;}return hypotf(d,p.z)-o.b;}
case 3:return len(p)-o.a;
case 4:{F sx=sinf(o.b),cx=cosf(o.b),X=fabsf(p.x),l=hypotf(X,p.y)-o.a,t=mx(0,mn(o.a,X*sx+p.y*cx)),m=hypotf(X-sx*t,p.y-cx*t);F s=cx*X-sx*p.y;return ex(mx(l,s<0?-m:m),p.z,o.c,o.r);}
case 6:{F l=2*o.b,q=hypotf(p.x,p.y),t=mx(0,mn(1,(p.z+o.b)/l)),R=o.a+(o.c-o.a)*t;F co=l/hypotf(l,o.a-o.c);return mx((q-R+o.r)*co,fabsf(p.z)-o.b+o.r)-o.r;}
case 5:{V q(p.x,p.y/.85f,p.z);F d=(len(q)-o.a)*.85f;return mx(d,-p.y);}
}return 1e9;}
vector<O>S;V hx(const char*s){int v=strtol(s+1,0,16);auto f=[](int c){F x=c/255.f;return x<=.04045f?x/12.92f:powf((x+.055f)/1.055f,2.4f);};return{f(v>>16&255),f(v>>8&255),f(v&255)};}
void add(int k,T m,F a,F b,F c,F r,const char*col,F rough=.3,F metal=0){O o{k,m,a,b,c,r,hx(col),rough,metal};F R=k==0?len(V(a,b,c)):k==1?hypotf(a,b):k==2?a+b:k==4?hypotf(a,c):k==6?hypotf(mx(a,c),b):a;o.bc=m.t;o.br=R+.01f;S.push_back(o);}
F map(V p,int*id=0){F d=1e9;for(size_t i=0;i<S.size();i++){F q=len(p-S[i].bc)-S[i].br;if(q>d||q>.4f){if(q<d){d=q;if(id)*id=i;}continue;}q=sd(S[i],p);if(q<d){d=q;if(id)*id=i;}}return d;}
bool hit(V o,V d,F mxT,F&t,int&id){t=.002f;for(int i=0;i<220&&t<mxT;i++){F h=map(o+d*t,&id);if(h<.0007f)return true;t+=h*.95f;}return false;}
V nrm(V p){F e=.0008f;V a(1,-1,-1),b(-1,-1,1),c(-1,1,-1),d(1,1,1);return nz(a*map(p+a*e)+b*map(p+b*e)+c*map(p+c*e)+d*map(p+d*e));}
struct Rg{unsigned s;F f(){s^=s<<13;s^=s>>17;s^=s<<5;return(s&0xffffff)/16777216.f;}};
bool pan(V d,V c,F w,F h){V n=nz(c*-1);F k=dot(d,n);if(fabsf(k)<1e-4)return false;F t=dot(c,n)/k;if(t<=0)return false;V p=d*t-c;V z=n,x=nz(cr(fabsf(z.y)>.999f?V(0,0,1):V(0,1,0),z)),y=cr(z,x);return fabsf(dot(p,x))<w/2&&fabsf(dot(p,y))<h/2;}
V env(V d){if(pan(d,V(-9,6,7),7,10))return hx("#fff2dc")*5;if(pan(d,V(9,3,4),3,9))return hx("#e4edff")*2;if(pan(d,V(0,12,0),12,10))return V(3,3,3);return hx("#8d8a88");}
V sph(Rg&r){F z=2*r.f()-1,a=6.28318f*r.f(),q=sqrtf(1-z*z);return{q*cosf(a),q*sinf(a),z};}
const V KD=nz(V(-2.2f,12,6));
V shade(V p,V rd,int id,Rg&g,int dep);
V trace(V o,V d,Rg&g,int dep){F t;int id;if(d.y<0){F f=-o.y/d.y;if(!hit(o,d,mn(f,30),t,id))return V(.72f,.72f,.72f);}else if(!hit(o,d,12,t,id))return env(d);return shade(o+d*t,d,id,g,dep);}
V shade(V p,V rd,int id,Rg&g,int dep){const O&o=S[id];V n=nrm(p),q=p+n*.004f,col=o.col,c;
 V l=nz(KD+sph(g)*.05f);F nl=dot(n,l),t;int j;if(nl>0&&!hit(q,l,12,t,j))c=c+V(1,.93f,.84f)*(col*(nl*2.1f/3.14159f*(1-o.metal)));
 V b=nz(n+sph(g)*.999f);F tt;int k;V amb;V hemi=V(1,1,1)*(.5f+.5f*n.y)+hx("#e6dccd")*(.5f-.5f*n.y);
 if(!hit(q,b,3,tt,k))amb=env(b)*.8f+hemi*(.85f/3.14159f);else amb=S[k].col*.18f;c=c+col*amb*(1-o.metal*.7f);
 if(dep<1){F cs=mx(0,-dot(rd,n)),fr=powf(1-cs,5);V r=nz(rd-n*(2*dot(rd,n))+sph(g)*(o.rough*o.rough*1.1f));if(dot(r,n)>0){V e=trace(q,r,g,dep+1);V f0=V(.04f,.04f,.04f)*(1-o.metal)+col*o.metal;V F0=f0+(V(1,1,1)-f0)*fr;c=c+e*F0*.8f+e*((.04f+.96f*fr)*.45f);}
  V h=nz(l-rd);F sp=powf(mx(0,dot(n,h)),60/(o.rough+.05f)*.6f);if(nl>0)c=c+V(1,1,1)*(sp*.25f*nl);}
 return c;}
F ntm(F x){return x;}
V tone(V c){c=c*.98f;const F s=.8f-.04f,ds=.15f;F x=mn(c.x,mn(c.y,c.z)),of=x<.08f?x-6.25f*x*x:.04f;c=c-V(of,of,of);F pk=mx(c.x,mx(c.y,c.z));if(pk<s)return c;F d=1-s,np=1-d*d/(pk+d-s);c=c*(np/pk);F g=1-1/(ds*(pk-np)+1);return c*(1-g)+V(np,np,np)*g;}
F ds=3.14159265f;
void scene(string s){const char*RD="#D9382E",*B="#2F78D2",*Or="#F08A24",*K="#2A3550";
 if(s=="p-dec"){T g=tr(0,0,0,0,.8f,0);F u=.36f;auto R=[&](const char*c,int n,F z){for(int i=0;i<n;i++)add(0,mul(g,tr(-1.62f+u*i,u*.5f,z)),u*.493f,u*.493f,u*.493f,.04f,c);};R(B,10,-.42f);R(Or,3,.42f);}
 if(s=="p-same"){auto D=[&](int n,int on,F x,F ry){T g=tr(x,1.03f,0,-.3f,ry,0);add(1,g,1.06f,.07f,0,.05f,"#ffffff");for(int i=0;i<n;i++){F a=2*ds/n,m=i*a+a/2;F e=.03f/sinf(mn(a/2,ds/2));T w=mul(g,tr(-sinf(m)*e,cosf(m)*e,.1f,0,0,m));add(4,w,.92f-(e-.03f)*.6f,a/2,.07f,.028f,i<on?"#EE5A45":"#DCE4EE");}};D(2,1,-1.13f,.1f);D(4,2,1.13f,-.02f);}
 if(s=="p-fcalc"){T g=tr(-.95f,1.08f,0,-.3f,.12f,0);add(1,g,1.12f,.07f,0,.05f,"#ffffff");for(int i=0;i<6;i++){F a=ds/3,m=i*a+a/2,e=.03f/sinf(a/2);add(4,mul(g,tr(-sinf(m)*e,cosf(m)*e,.1f,0,0,m)),.97f-(e-.03f)*.6f,a/2,.07f,.028f,i<3?"#EE5A45":i<5?"#2F78D2":"#DCE4EE");}
  const char*Q[4]={"#F08A24","#2F78D2","#3FA66B","#D9382E"};for(int i=0;i<4;i++){F x=i%2?2.02f:1.02f,y=i<2?1.56f:.56f;T h=tr(x,y,-.02f*i,-.18f,-.12f,0);auto W=[&](F dx,F dy,F a,F b,F r){add(0,mul(h,tr(dx,dy,.17f,0,0,r)),a,b,.03f,.025f,"#ffffff",.5f);};add(0,h,.45f,.45f,.14f,.1f,Q[i],.35f);
   if(i==0){W(0,0,.25f,.055f,0);W(0,0,.055f,.25f,0);}if(i==1)W(0,0,.25f,.055f,0);if(i==2){W(0,0,.27f,.055f,ds/4);W(0,0,.27f,.055f,-ds/4);}if(i==3){W(0,0,.25f,.05f,0);add(1,mul(h,tr(0,.2f,.17f)),.07f,.03f,0,.02f,"#ffffff",.5f);add(1,mul(h,tr(0,-.2f,.17f)),.07f,.03f,0,.02f,"#ffffff",.5f);}}}
 if(s=="writing"){T g=tr(-.75f,1.02f,-.1f,-.62f,.16f,0);auto A=[&](int k,T m,F a,F b,F c,F r,const char*q,F ro=.3f,F me=0){add(k,mul(g,m),a,b,c,r,q,ro,me);};
  for(int d=-1;d<=1;d+=2){T h=tr(d*.03f,0,0,0,-d*.13f,0);auto H=[&](F x,F y,F z,F a,F b,F c,F r,const char*q,F ro=.45f){add(0,mul(mul(g,h),tr(d*x,y,z)),a,b,c,r,q,ro,0);};
   H(1.02f,0,0,1.06f,1.2f,.05f,.045f,"#2F78D2",.35f);H(.98f,0,.09f,.98f,1.11f,.045f,.03f,"#ffffff",.6f);
   const char*C[2][4]={{"#F08A24","#C9D3E0","#C9D3E0","#C9D3E0"},{"#3FA66B","#C9D3E0","#C9D3E0","#C9D3E0"}};F L[2][4]={{.42f,.72f,.72f,.5f},{.42f,.72f,.6f,.3f}};
   for(int i=0;i<4;i++){int q=d>0;F w=L[q][i];F x0=q?.24f+w:1.72f-w;H(x0,.74f-i*.44f,.137f,w,i?.05f:.1f,.012f,.01f,C[q][i],.6f);}}
  for(int i=0;i<5;i++)A(2,tr(0,.92f-i*.46f,.07f,0,1.5708f,0),.13f,.032f,0,0,"#2A3550",.3f,.3f);
  // 연필: 오른쪽 아래를 짚고 선 노란 연필
  T p=tr(1.2f,1.42f,1.05f,0,0,0);V a=nz(V(.55f,.78f,-.12f));V x=nz(cr(V(0,0,1),a)),y=cr(a,x);p.c[0]=x;p.c[1]=y;p.c[2]=a;auto P=[&](int k,F z,F a,F b,F c,F r,const char*q,F ro=.3f,F me=0){add(k,mul(p,tr(0,0,z)),a,b,c,r,q,ro,me);};
  P(1,.1f,.175f,.98f,0,.04f,"#FFC23A");P(6,-1.1f,.055f,.22f,.172f,.004f,"#F2D3A6",.6f);P(6,-1.385f,.008f,.07f,.055f,.002f,"#2A3550",.5f);P(1,1.17f,.182f,.12f,0,.02f,"#B9C2CE",.25f,.5f);P(1,1.4f,.175f,.15f,0,.09f,"#EE6A5C",.5f);}
 if(s=="p-clock"){T g=tr(0,1.3f,0,-.05f,-.28f,0);auto A=[&](int k,T m,F a,F b,F c,F r,const char*q,F ro=.3f,F me=0){add(k,mul(g,m),a,b,c,r,q,ro,me);};
  A(1,tr(0,0,-.05f),1.02f,.27f,0,.08f,RD);A(2,tr(0,0,.2f),1,.12f,0,0,RD);A(1,tr(0,0,.2f),.93f,.035f,0,.01f,"#ffffff",.5f);
  for(int i=0;i<12;i++){F t=i*ds/6;A(0,tr(sinf(t)*.76f,cosf(t)*.76f,.245f,0,0,-t),i%3?.022f:.036f,i%3?.05f:.085f,.014f,.008f,K);}
  auto H=[&](F L,F w,F a,F z){A(0,mul(tr(0,0,z,0,0,-a),tr(0,L/2-.07f,0)),w/2,L/2,.016f,.012f,K);};H(.56f,.11f,(10+10/60.f)*ds/6,.275f);H(.76f,.08f,10*ds/30,.315f);A(1,tr(0,0,.32f),.085f,.045f,0,.02f,Or);
  for(int s=-1;s<=1;s+=2){A(5,tr(s*.62f,1.0f,0,0,0,-s*.55f),.38f,0,0,0,"#FFC23A",.28f,.25f);A(3,mul(tr(s*.62f,1.0f,0,0,0,-s*.55f),tr(0,.35f,0)),.075f,0,0,0,"#FFC23A",.28f,.25f);A(1,mul(tr(s*.66f,-1.05f,0,0,0,s*.5f),tr(0,0,0,ds/2,0,0)),.085f,.24f,0,.04f,K);A(3,tr(s*.76f,-1.2f,0),.1f,0,0,0,K);}
  A(2,tr(0,1.22f,0),.27f,.045f,1,0,"#FFC23A",.28f,.25f);}
}
int main(int n,char**v){scene(v[1]);int W=1330/1,H=980,N=atoi(v[3]);vector<F>im(W*H*4);V cam(1.1f,4.4f,14.6f),f=nz(V(0,.95f,0)-cam),r=nz(cr(f,V(0,1,0))),u=cr(r,f);F tn=tanf(17*ds/360),as=760.f/560;
 vector<thread>th;int J=4;for(int q=0;q<J;q++)th.emplace_back([&,q]{for(int y=q;y<H;y+=J)for(int x=0;x<W;x++){Rg g{(unsigned)(y*W+x)*2654435761u+12345u|1u};for(int i=0;i<5;i++)g.f();V c;F al=0;int bg=0;for(int s=0;s<N;s++){if(s==8&&bg==8)break;F px=((x+g.f())/W*2-1)*tn*as,py=(1-(y+g.f())/H*2)*tn;V d=nz(f+r*px+u*py);F t;int id;F fl=d.y<0?-cam.y/d.y:60;F start=9;V o=cam+d*start;if(hit(o,d,fl-start,t,id)){V q2=tone(shade(o+d*t,d,id,g,0));auto e=[](F a){a=mx(0,mn(1,a));return a<=.0031308f?a*12.92f:1.055f*powf(a,1/2.4f)-.055f;};c=c+V(e(q2.x),e(q2.y),e(q2.z));al+=1;}else{V p=cam+d*fl+V(0,.004f,0);V l=nz(KD+sph(g)*.07f);if(hit(p,l,12,t,id))al+=.18f;else bg++;}}
  F*o=&im[(y*W+x)*4];F K=(bg==8&&al==0)?8:N;o[0]=c.x/K;o[1]=c.y/K;o[2]=c.z/K;o[3]=al/K;}});for(auto&t:th)t.join();
 FILE*o=fopen(v[2],"wb");fwrite(im.data(),4,im.size(),o);fclose(o);}
