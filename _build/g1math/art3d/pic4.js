/* 2학년 물건. ns()로 감싼 것은 그림자 없이 찍음(자로 재거나 겹쳐 쌓는 것이라 바깥 크기가 정확해야 함) */
const ns=(k,f)=>{P1[k]=()=>{const g=f();g.traverse(o=>{if(o.isMesh)o.castShadow=false});return g}};
P1.flat=()=>{const g=new T.Group();for(let i=0;i<10;i++)for(let j=0;j<10;j++)g.add(M(rb(.86,.8,.86,.09),pl((i+j)%2?'#D9573F':'#E4664C'),(j-4.5)*.88,.45,(i-4.5)*.88));return g};
/* 쌓기나무: 앞은 왼쪽 아래, 오른쪽은 오른쪽 아래로 보이게 돌림(TH) */
const TH=-.5,wdc=(c)=>()=>{const g=new T.Group(),m=M(rb(1,1,1,.045),c?pl(c):wd('#EBC58E'),0,.5,0,0,TH,0);g.add(m);return g};
ns('wood',wdc());ns('woodr',wdc('#E8574A'));lie(.52,'wood','woodr');
/* 길이를 재는 물건: 왼쪽 끝에서 오른쪽 끝까지가 그림의 너비 */
const X9=Math.PI/2;
ns('lp',()=>{const g=new T.Group();g.add(M(cyl(.3,.3,5.2,6),std('#F2B233',{roughness:.35,clearcoat:.4,flatShading:true}),.1,.3,0,0,0,X9));g.add(M(cyl(.3,.07,.75,24),std('#F0CF9C'),-2.86,.3,0,0,0,X9+Math.PI));g.add(M(new T.ConeGeometry(.075,.2,20),std('#3a2f28'),-3.32,.3,0,0,0,X9));g.add(M(cyl(.31,.31,.28,32),std('#C9D3E0',{metalness:.7,roughness:.3}),2.8,.3,0,0,0,X9));g.add(M(cyl(.29,.29,.36,32),std('#F08AA0'),3.1,.3,0,0,0,X9));return g});
ns('lc',()=>{const g=new T.Group(),c='#E8483B';g.add(M(cyl(.42,.42,3.2,40),std(c,{roughness:.5}),.2,.42,0,0,0,X9));g.add(M(cyl(.43,.43,2.3,40),std('#B92F25',{roughness:.7}),.35,.42,0,0,0,X9));g.add(M(cyl(.44,.44,.9,40),std('#FFE7C2'),.35,.42,0,0,0,X9));g.add(M(cyl(.36,.13,.6,40),std(c,{roughness:.5}),-1.7,.42,0,0,0,X9+Math.PI));return g});
ns('le',()=>{const g=new T.Group();g.add(M(rb(2.4,.6,1.1,.12),std('#fff',{roughness:.7}),0,.3,0));g.add(M(rb(1.5,.64,1.14,.04),pl('#3D86CC'),.45,.3,0));g.add(M(rb(.3,.66,1.15,.02),pl('#F4F6F8'),.45,.3,0));return g});
ns('lk',()=>{const g=new T.Group(),m=std('#E7B23C',{metalness:.55,roughness:.28});g.add(M(new T.TorusGeometry(.62,.2,20,60),m,-1.6,.2,0,X9));g.add(M(rb(2.5,.26,.28,.08),m,.35,.2,0));for(const[x,h]of[[1.42,.5],[1.0,.36]])g.add(M(rb(.2,.24,h,.05),m,x,.2,.12+h/2));return g});
ns('ls',()=>{const g=new T.Group(),m=std('#C9D3E0',{metalness:.75,roughness:.22});g.add(M(sph(.72,64,40),m,-2.0,.14,0,0,0,0,[1.25,.2,.85]));g.add(M(rb(3.6,.14,.26,.06),m,.6,.16,0));g.add(M(sph(.26,40,24),m,2.35,.16,0,0,0,0,[1.6,.3,1]));return g});
ns('lb',()=>{const g=new T.Group();g.add(M(rb(5.2,.24,.42,.1),pl('#4FA97B'),0,.2,0));g.add(M(rb(1.35,.4,.52,.06),std('#fff',{roughness:.8}),-1.85,.5,0));g.add(M(rb(.4,.42,.53,.05),std('#8FD0F2',{roughness:.8}),-1.85,.51,0));return g});
ns('clip',()=>{const g=new T.Group(),m=pl('#3D86CC');g.add(tube([[-.55,.1,.2],[.65,.1,.2],[.88,.1,0],[.65,.1,-.24],[-.72,.1,-.24],[-1.02,.1,.06],[-.72,.1,.36],[.85,.1,.36]],.055,m));return g});
ns('btile',()=>{const g=new T.Group();g.add(M(rb(1,.6,1,.06),pl('#F2B233'),0,.3,0));g.add(M(cyl(.24,.24,.12),pl('#F2B233'),0,.62,0));return g});
lie(1.52,'lp','lc','le','lk','ls','lb','clip','btile');
