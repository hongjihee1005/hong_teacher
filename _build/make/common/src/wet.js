/* 물·유리·랩·물방울(입체). scene.js에서 const W=WET(K) */
const WET=K=>{const{T,G,phy,std,M,cyl,lat,sph,tor,box,rbox,contact,tex,canvas,cl,sm,lerp}=K;
 /* 투명한 것: 가장자리는 진하고, 빛이 비친 곳만 또렷하게(투과 계산 없이 가볍게) */
 function clear(c,o,e){const m=phy(c,Object.assign({roughness:.06,transparent:true,depthWrite:false,envMapIntensity:1.5,side:T.DoubleSide},o||{})),q=Object.assign({edge:'#7C97A3',k:.62,pow:2.4,sp:1},e||{}),u={eC:{value:new T.Color(q.edge)},eK:{value:new T.Vector3(q.k,q.pow,q.sp)}};
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);s.fragmentShader='uniform vec3 eC,eK;\n'+s.fragmentShader.replace('#include <opaque_fragment>','float gf=pow(1.-abs(dot(normalize(normal),normalize(vViewPosition))),eK.y);float gs=clamp((max(totalSpecular.r,max(totalSpecular.g,totalSpecular.b))-.16)*eK.z,0.,1.);outgoingLight=mix(outgoingLight,eC,gf*eK.x*(1.-gs));diffuseColor.a=clamp(diffuseColor.a+gf*eK.x+gs,0.,1.);\n#include <opaque_fragment>')};
  m.customProgramCacheKey=()=>'ggclear';m.forceSinglePass=false;return m}
 const glassM=clear('#C9DBE2',{opacity:.04,side:T.FrontSide},{edge:'#6F8E9B',k:.8,pow:2.3}),plasM=clear('#DCE8EC',{opacity:.2,roughness:.24,side:T.FrontSide},{edge:'#8FA6AE',k:.5});
 const waterM=(c,op)=>clear(c||'#86BFD4',{opacity:op==null?.34:op,roughness:.03,side:T.FrontSide},{edge:c?new T.Color(c).multiplyScalar(.62):'#4F8AA3',k:.45,pow:1.8});
 const order=(o,n)=>{o.traverse(m=>{if(m.isMesh&&m.material.transparent&&m.renderOrder>=0)m.renderOrder=n});return o};
 /* 옆모습 점 P=[[r,y]…](안쪽 벽)으로 만든 유리그릇. rAt(y) = 그 높이의 안쪽 반지름 */
 function vessel(P,th,ma){const g=G(),rAt=y=>{for(let i=1;i<P.length;i++)if(y<=P[i][1]){const a=P[i-1],b=P[i],t=(y-a[1])/Math.max(1e-6,b[1]-a[1]);return lerp(a[0],b[0],cl(t))}return P[P.length-1][0]};
  const top=P[P.length-1],o=[[0,0]].concat(P.map(q=>[q[0]+th,Math.max(0,q[1]-(q[1]<.2?th:0))])).concat([[top[0]+th*.5,top[1]+th*.6]]).concat(P.slice().reverse().map(q=>[q[0],q[1]])).concat([[0,P[0][1]]]);
  const m=M(g,lat(o,64),ma||glassM);m.castShadow=false;const rim=M(g,tor(top[0]+th*.5,th*.62),ma||glassM,0,top[1]+th*.2,0,1);rim.rotation.x=Math.PI/2;
  return Object.assign(g,{rAt,H:top[1],R:top[0],y0:P[0][1],mesh:m})}
 const bowl=(R,H)=>vessel([[R*.5,.07],[R*.68,.1],[R*.83,H*.28],[R*.93,H*.6],[R*.985,H*.9],[R,H]],.045);
 const cup=(r,h,ma)=>vessel([[r*.8,.06],[r*.84,.1],[r*.92,h*.55],[r,h]],.035,ma);
 /* 그릇 v에 담긴 물. set(높이) */
 function water(v,c,op){const g=G(),n=10,ge=lat(Array.from({length:n+2},(q,i)=>[.1,i*.1]),64),m=M(g,ge,waterM(c,op));m.castShadow=false;const sf=M(g,new T.CircleGeometry(1,64),clear(c?new T.Color(c).multiplyScalar(.62):'#9CCDDF',{opacity:op==null?.34:Math.min(1,op+.06),roughness:.02,envMapIntensity:c?.9:1.5},{edge:c?new T.Color(c).multiplyScalar(.8):'#6FA6BD',k:.3,pow:3}),0,0,0,1);sf.rotation.x=-Math.PI/2;let last=-1;
  g.set=h=>{g.visible=h>.004;if(h===last)return;last=h;const p=ge.attributes.position,seg=65;for(let j=0;j<seg;j++)for(let i=0;i<=n+1;i++){const a=j/64*Math.PI*2,y=i?v.y0+.004+h*(i-1)/n:v.y0+.004,r=i?v.rAt(y)-.012:0,k=j*(n+2)+i;p.setXYZ(k,Math.sin(a)*r,y,Math.cos(a)*r)}p.needsUpdate=true;ge.computeVertexNormals();const y=v.y0+.004+h,r=v.rAt(y)-.012;sf.position.y=y;sf.scale.set(r,r,1)};g.top=h=>v.y0+.004+h;g.set(0);return g}
 /* 물방울 여러 개(한 번에 그림). put(i,x,y,z,크기,눌림) */
 const beadM=clear('#DDF1F9',{opacity:.34,roughness:.02,envMapIntensity:2.2,side:T.FrontSide,depthWrite:false},{edge:'#2F6E8C',k:.85,pow:1.15,sp:2.2});
 function Beads(p,n,ma){const m=new T.InstancedMesh(sph(1,14),ma||beadM,n),o=new T.Object3D();m.frustumCulled=false;m.castShadow=m.receiveShadow=false;m.renderOrder=7;p.add(m);
  return{m,put(i,x,y,z,s,k){o.position.set(x,y,z);o.scale.set(s,s*(k||1),s);o.updateMatrix();m.setMatrixAt(i,o.matrix)},done(){m.instanceMatrix.needsUpdate=true}}}
 /* 수증기를 나타내는 점(진짜로는 보이지 않음 — 화면에 꼭 밝힐 것) */
 const dotM=new T.MeshBasicMaterial({color:'#FFFFFF',transparent:true,opacity:.92,depthWrite:false,toneMapped:false});
 const Dots=(p,n)=>{const b=Beads(p,n,dotM);b.m.renderOrder=5;return b};
 /* 비닐 랩: 둥근 입구(반지름 R, 높이 H)를 덮음. set({mx 눌린 곳, d 눌린 깊이, up 들린 높이, gap 한쪽이 뜬 정도}) */
 const crT=(()=>{const t=new T.CanvasTexture(canvas(512,512,x=>{x.fillStyle='#808080';x.fillRect(0,0,512,512);for(let i=0;i<90;i++){const X=rnd(i,1)*512,Y=rnd(i,2)*512,a=rnd(i,3)*6.28,l=40+rnd(i,4)*170;x.strokeStyle=i%2?'rgba(255,255,255,.5)':'rgba(0,0,0,.5)';x.lineWidth=1+rnd(i,5)*3.5;x.beginPath();x.moveTo(X,Y);x.quadraticCurveTo(X+Math.cos(a)*l*.5+rnd(i,6)*40-20,Y+Math.sin(a)*l*.5+rnd(i,7)*40-20,X+Math.cos(a)*l,Y+Math.sin(a)*l);x.stroke()}}));t.wrapS=t.wrapT=T.RepeatWrapping;return t})();
 const filmM=clear('#E8F1F5',{opacity:.05,roughness:.1,envMapIntensity:1.7,bumpMap:crT,bumpScale:2.2,clearcoat:.4},{edge:'#8FA9B5',k:.6,pow:2.2,sp:1.5});
 function film(R,H,wall){const g=G(),A=72,N=26,S=6,ge=new T.PlaneGeometry(1,1,A,N+S),m=M(g,ge,filmM);m.castShadow=false;m.frustumCulled=false;m.renderOrder=8;let Q={mx:0,d:0,up:0,gap:0},key='';
  const hit=(mx,a)=>{const c=Math.cos(a),s=Math.sin(a),b=mx*c;return-b+Math.sqrt(b*b+R*R-mx*mx)};
  const drop=(q,d,w)=>w*.05*(1-q*q)+d*Math.pow(1-q,1.32);
  g.at=(q,a)=>{const h=hit(Q.mx,a);return[Q.mx+Math.cos(a)*h*q,H+.05+Q.up-drop(q,Q.d,1)+lift(q,a),Math.sin(a)*h*q]};
  const lift=(q,a)=>Q.gap?Q.gap*Math.pow(q,4)*Math.exp(-Math.pow(Math.atan2(Math.sin(a-.55),Math.cos(a-.55))*1.5,2)):0;
  g.set=o=>{Q=Object.assign({mx:0,d:0,up:0,gap:0},o);const k=JSON.stringify(Q);if(k===key)return;key=k;const p=ge.attributes.position,uv=ge.attributes.uv;for(let j=0;j<=N+S;j++)for(let i=0;i<=A;i++){const a=i/A*Math.PI*2,n=j*(A+1)+i;let x,y,z;if(j<=N){const q=j/N;[x,y,z]=g.at(q,a)}else{const t=(j-N)/S,e=(.3+.13*Math.sin(a*5+1)+.07*Math.sin(a*11))*t,fr=lift(1,a),fl=Math.min(1,Q.up*1.2+fr*2.4),yy=H+.05-e,r=(wall?wall(Math.max(.1,yy)):R)+.075+.03*Math.sin(a*17)*t+.012+fl*e*1.5;x=Math.cos(a)*r;z=Math.sin(a)*r;y=H+.05+Q.up+fr-e*(1-fl*.55)}
    p.setXYZ(n,x,y,z);uv.setXY(n,x/R*.62+.5,z/R*.62+.5+(j>N?(j-N)*.05:0))}p.needsUpdate=true;uv.needsUpdate=true;ge.computeVertexNormals()};
  g.set({d:.0001});return g}
 /* 물줄기: a에서 b로 떨어지는 굽은 줄기 */
 function stream(p,c){const ma=waterM(c,.72);ma.side=T.DoubleSide;const m=M(p,cyl(1,1,1,14,1),ma,0,0,0,1);m.frustumCulled=false;m.renderOrder=6;const ge=new T.CylinderGeometry(1,1,1,14,16,true);m.geometry=ge;const P0=ge.attributes.position.array.slice();
  m.set=(a,b,r,on)=>{m.visible=on;if(!on)return;const p2=ge.attributes.position;for(let i=0;i<p2.count;i++){const t=.5-P0[i*3+1],w=r*(1-.35*t)*(1+.08*Math.sin(t*14)),X=lerp(a[0],b[0],Math.sqrt(t)*.55+t*.45),Y=lerp(a[1],b[1],t*t*.6+t*.4),Z=lerp(a[2],b[2],t);p2.setXYZ(i,X+P0[i*3]*w,Y,Z+P0[i*3+2]*w)}p2.needsUpdate=true;ge.computeVertexNormals()};return m}
 /* 따르는 물병(속이 비치지 않는 그릇). 물 색이 위에서 보임. 원점은 바닥 */
 function jug(c,h){const g=G(),H=h||1.25,w=phy('#F3F1EA',{roughness:.35,clearcoat:.5,side:T.DoubleSide});M(g,lat([[0,0],[.42,0],[.5,.06],[.56,H*.5],[.5,H*.82],[.54,H],[.5,H],[.46,H*.82],[.52,H*.5],[.46,.08],[0,.08]],48),w);const lp=M(g,new T.ConeGeometry(.17,.3,20,1,true,Math.PI*.5,Math.PI),w,-.53,H-.07,0);lp.rotation.set(Math.PI,Math.PI*.5+Math.PI,0);const hd=M(g,new T.TorusGeometry(.33,.06,14,30,Math.PI*1.1),w,.5,H*.56,0);hd.rotation.z=-Math.PI*.55;const s=M(g,new T.CircleGeometry(.47,40),phy(c,{roughness:.05,envMapIntensity:1.4}),0,H*.8,0);s.rotation.x=-Math.PI/2;g.liq=s;g.H=H;return g}
 const marbleM=phy('#2F6F8F',{roughness:.08,clearcoat:1,envMapIntensity:1.5});
 const marble=(p,r)=>{const g=G(),m=M(g,sph(r||.17,28),marbleM);const a=M(g,new T.TorusGeometry((r||.17)*.62,(r||.17)*.16,8,24),phy('#E9F2F4',{roughness:.1}),0,0,0,1);a.rotation.set(1,.5,0);a.scale.setScalar(.98);m.renderOrder=0;if(p)p.add(g);return g};
 /* 고무줄 */
 const bandR=phy('#B9674B',{roughness:.6});
 const elastic=(p,r,t,x,y,z,n)=>{const g=G();for(let i=0;i<(n||2);i++){const m=M(g,tor(r*(1+.02*i),t||.028),bandR,0,(i-((n||2)-1)/2)*(t||.028)*1.7,0);m.rotation.set(Math.PI/2+.05*(i%2?1:-1),.04*i,0)}g.position.set(x||0,y||0,z||0);p.add(g);return g};
 /* 비닐 랩 두루마리 */
 function roll(){const g=G(),r=M(g,cyl(.3,.3,2,40),clear('#EFF5F7',{opacity:.55,roughness:.18},{edge:'#9DB4BE',k:.5}),0,.31,0);r.rotation.z=Math.PI/2;const t=M(g,cyl(.13,.13,2.16,24),std('#C9A57A',{roughness:.85}),0,.31,0);t.rotation.z=Math.PI/2;const s=M(g,new T.PlaneGeometry(1.94,.9,12,6),filmM,0,.03,.5,1);s.rotation.x=-Math.PI/2;contact(g,0,.1,2.9,1.5,.4);return g}
 /* 창으로 들어온 햇빛 자리(바닥에 깔림). k=세기 */
 const sunT=tex(canvas(256,256,x=>{x.clearRect(0,0,256,256);x.filter='blur(5px)';x.fillStyle='#FFE9B0';[[24,24],[134,24],[24,134],[134,134]].forEach(q=>x.fillRect(q[0],q[1],98,98))}));
 function sunPatch(p,w,d,x,z){const m=M(p,new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:sunT,transparent:true,opacity:.3,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}),x||0,.03,z||0,1);const P=m.geometry.attributes.position;for(let i=0;i<P.count;i++)P.setX(i,P.getX(i)+P.getY(i)*.45);m.rotation.x=-Math.PI/2;m.renderOrder=-.5;return m}
 return{clear,glassM,plasM,waterM,order,vessel,bowl,cup,water,Beads,beadM,Dots,film,stream,jug,marble,elastic,bandR,roll,sunPatch}};
