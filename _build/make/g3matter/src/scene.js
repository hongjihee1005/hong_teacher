/* 입체: 물질처럼 보이는 재질과 물질 다섯 가지 견주기. 나머지는 ../common3/scene3.js */
const SCENE=K=>SCENE3(K,(K,H)=>{const{T,G,std,phy,M,contact,lab,box,rbox,tor,cyl,sph,canvas,tex}=K;
 const wt=H.woodT.clone();wt.wrapS=wt.wrapT=T.RepeatWrapping;wt.repeat.set(.32,.32);wt.needsUpdate=true;
 const rub=tex(canvas(256,256,(x,w,h)=>{x.fillStyle='#596165';x.fillRect(0,0,w,h);for(let i=0;i<8;i++){x.fillStyle='rgba(20,24,26,.35)';x.fillRect(0,i*32+20,w,9);x.fillStyle='rgba(255,255,255,.08)';x.fillRect(0,i*32+17,w,3)}}),{wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping});
 const clear=(c,o)=>phy(c,{transparent:true,opacity:o,roughness:.08,clearcoat:1,clearcoatRoughness:.05,depthWrite:false,side:T.DoubleSide,envMapIntensity:1.5});
 const mats={'금속':phy('#AFC2D1',{metalness:.2,roughness:.28,clearcoat:.7,clearcoatRoughness:.15}),'나무':std('#FFFFFF',{map:wt,roughness:.55}),'플라스틱':phy('#6F9DB8',{roughness:.32,clearcoat:.6,clearcoatRoughness:.2}),'유리':clear('#D5ECEC',.3),'투명 유리':clear('#CFEAEA',.32),'투명 플라스틱':clear('#A9CFE2',.36),'고무':std('#FFFFFF',{map:rub,roughness:.95}),'안 고름':std('#EFE9DB',{roughness:.95})};
 H.BM.water=phy('#3F93C2',{transparent:true,opacity:.7,roughness:.1,clearcoat:1});
 return{feat:{},mats,more({show}){return{
  part:show('done',{lab:1,fit(f,s){if(s.nar)f.w*=1.5}}),need:show('done'),
  mats(){const g=G(),N=['금속','나무','플라스틱','유리','고무'],W=N.map((n,i)=>{const h=G();g.add(h);const top=G();h.add(top);
     if(n==='금속'){M(top,rbox(1.5,.95,1.1,.05),mats[n],0,0,0)}
     if(n==='나무'){const w=H.woodT.clone();w.repeat.set(1,.6);w.needsUpdate=true;M(top,rbox(1.5,.95,1.1,.03),std('#FFFFFF',{map:w,roughness:.6}),0,0,0)}
     if(n==='플라스틱'){M(top,rbox(1.5,.95,1.1,.16),mats[n],0,0,0)}
     if(n==='유리'){const m=M(top,rbox(1.5,.95,1.1,.04),mats[n],0,0,0);m.castShadow=false;[-.42,0,.42].forEach((x,j)=>M(top,box(.1,.02,.9),std('#5E7F8E'),x,.012,0))}
     if(n==='고무'){[0,1,2].forEach(j=>M(top,rbox(1.5,.29,1.1,.08),std(['#50595D','#5B6468','#50595D'][j],{roughness:.97}),0,j*.31,0))}
     contact(h,.05,.05,2.2,1.8,.45);const l=lab(h,n,0,-.02,.95,{f:1});return{h,top,l,n}});
   return{g,fit:s=>s.nar?{x:0,y:.6,z:.6,w:2.9,h:3.0,pit:.72}:{x:0,y:.55,z:.2,w:5.6,h:1.5,pit:.42},pose(s,p,t){W.forEach((q,i)=>{const on=s.v===q.n;if(s.nar)q.h.position.set([-1.85,0,1.85,-1,1][i],0,i<3?-1.0:1.6);else q.h.position.set((i-2)*2.15,0,0);q.top.position.y=on?.28:0;q.top.rotation.y=on?.42:.2;q.l.sel=on})}}}}}}});
