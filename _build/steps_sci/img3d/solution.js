/* 차근차근 용액(JS=force,light,bio,land,matter,solution) */
const SD=(c='#ffffff',r=.86,h=.2,y=.1)=>at(sl([[r,0],[r*.9,h*.35],[r*.5,h*.85],[0,h]],M(c,{roughness:1})),0,y,0);
/* 물속의 흰 물질: 물을 그린 뒤에 또렷하게 */
const WT=(m,e=.32)=>{m.traverse(q=>{if(q.isMesh){q.renderOrder=9;q.material=q.material.clone();q.material.transparent=true;q.material.opacity=.98;q.material.emissive=q.material.color.clone();q.material.emissiveIntensity=e}});return m};
const GR=(g,n,cs,r,y0,y1,q0,q1)=>{for(let i=0;i<n;i++){const a=rn()*6.28,d=Math.sqrt(rn())*r;g.add(rock(q0+rn()*(q1-q0),cs[i%cs.length],Math.cos(a)*d,y0+rn()*(y1-y0),Math.sin(a)*d,.2))}return g};
/* 뚜껑 있는 유리병 */
const GJ=(c,o,sed,lid=1)=>{const g=GP(lathe([[0,0],[.72,.02],[.78,.15],[.78,1.55],[.56,1.8],[.56,2.05],[.52,2.05],[.52,1.78],[.73,1.53],[.73,.18],[0,.08]],GLS('#d5ecf5',.34)),cyl(.72,.71,1.2,o<.65?TK(LQ(c,o)):LQ(c,o),0,.1));if(sed)g.add(WT(SD(sed,.7,.34)));if(lid)g.add(cyl(.62,.62,.26,'#d2453a',0,1.98));return g};
const HEAP=(c='#ffffff',cs=['#ffffff','#eef2f5','#dfe6ea'])=>{const g=GP(lathe([[0,0],[1.1,0],[1.45,.5],[1.38,.5],[1.06,.08],[0,.06]],'#8fb7d8'));g.add(at(sl([[1.2,0],[1,.3],[.5,.66],[0,.78]],new T.MeshStandardMaterial({map:SPK(c,cs,5200,2,4.5),roughness:1})),0,.22,0));return g};
const CUBE=(x,y,z,s=.42,r=0)=>at(rbox(s,s,s,M('#ffffff',{roughness:1}),0,0,0,.035),x,y,z,0,r);
const TOM=(y,x=0)=>GP(EL(.34,'#d93a28',x,y,.1,1,1.08,1,{roughness:.2}),EL(.08,'#3f8a3a',x,y+.36,.1,1.6,.4,1.6),EL(.06,'#ffffff',x-.13,y+.15,.4,.8,1.3,.4));
const SIE=()=>{const g=GP(lathe([[1.5,0],[1.6,.7],[1.66,.72],[1.56,0]],'#b5793f'));for(let i=-9;i<=9;i++){const q=i*.16,l=Math.sqrt(Math.max(0,1.5*1.5-q*q));g.add(rod([q,.03,-l],[q,.03,l],.012,'#8d969f'),rod([-l,.03,q],[l,.03,q],.012,'#8d969f'))}return g};
const DBT=(c,o,cap='#3f7fd0')=>GP(lathe([[0,0],[.5,.02],[.56,.12],[.56,1.2],[.3,1.5],[.3,1.65]],GLS('#e4eff4',.34)),cyl(.52,.52,1,LQ(c,o),0,.08),cyl(.34,.34,.34,cap,0,1.6),at(new T.Mesh(new T.ConeGeometry(.13,.5,20),M(cap)),0,2.18,0));
const LIT=(a,b)=>GP(rbox(.62,1.9,.05,a,0,1.2,0,.02),rbox(.62,1.05,.052,b,0,.18,0,.02));
/* 홈판: 홈마다 용액 색 */
const WELL=(cs)=>{const n=cs.length,W=n*.92+.3,g=GP(rbox(W,.34,1.3,'#f7f9fa',0,0,0,.08));cs.forEach((c,i)=>{const x=(i-(n-1)/2)*.92;g.add(tor(.37,.045,'#cfd8de',x,.36,0).rotateX(Math.PI/2),cyl(.35,.35,.03,M(c,{roughness:.08,emissive:c,emissiveIntensity:.12}),x,.335,0),EL(.07,'#ffffff',x-.13,.37,.1,1.5,.2,.8))});g.rotation.x=.32;return GP(g)};
const FISH=()=>GP(EL(.62,'#8fa6b5',0,0,0,2,.5,.95),at(ext([[0,0],[.6,.45],[.48,0],[.6,-.45]],.1,'#6f8796',{b:.03}),1.1,0,0,-1.57),EL(.07,'#ffffff',-.95,.22,.2),EL(.04,'#1e1a18',-.97,.27,.22),...[-.4,0,.4].map(x=>at(box(.05,.02,.7,'#5a7080'),x,.3,0,0,.4)));
Object.assign(I,{
 js:()=>GJ('#9fd6ee',.5),jv:()=>GJ('#ffd23a',.72),jcal:()=>GJ('#cfdde4',.5,'#ffffff'),
 sugar:()=>HEAP(),salt:()=>HEAP('#f4f6f8',['#ffffff','#e3eaee','#cfd9df']),alum:()=>HEAP('#eef3f8',['#ffffff','#dde8f2','#c6d5e4']),powd:()=>HEAP('#f2a54a',['#f6b868','#e0913a','#f9cc8c']),
 sugc(){const g=GP(DISH());g.add(CUBE(-.35,.3,.1,.5,.3),CUBE(.32,.3,-.1,.5,-.2),CUBE(0,.8,0,.5,.5));return g},
 swat:()=>BK(.95,2.2,.66),mudw(){const g=BK(.95,2.2,.66,'#b98a5a',{o:.55});g.add(SD('#5f3f24',.88,.55));return g},misu:()=>GP(BK(.95,2.2,.66,'#e0bd84',{o:.62}),SD('#a87a3c',.88,.4)),
 ssc0:()=>GP(SCL(),at(GJ('#9fd6ee',.5),-.42,.52,-.2),at(GP(lathe([[0,0],[.42,0],[.5,.16],[.46,.16],[.4,.05],[0,.04]],GLS('#cfe8f4',.5)),CUBE(-.14,.16,0,.24,.3),CUBE(.15,.16,.05,.24),CUBE(0,.4,0,.24,.5)),.88,.52,.1)),
 ssc1:()=>GP(SCL(),at(GJ('#9fd6ee',.5),-.42,.52,-.2),at(lathe([[0,0],[.42,0],[.5,.16],[.46,.16],[.4,.05],[0,.04]],GLS('#cfe8f4',.5)),.88,.52,.1)),
 cu0:()=>GP(BK(.95,2,.7,'#86ccee',{o:.34}),WT(CUBE(0,.38,.1,.56,.4))),cu1(){const g=BK(.95,2,.7,'#86ccee',{o:.34});g.add(WT(GP(SD('#ffffff',.55,.34),CUBE(0,.5,.1,.3,.4),GR(new T.Group(),26,['#ffffff','#f4f8fa'],.55,.45,1,.02,.045))));return g},cu2:()=>BK(.95,2,.7),
 alc:()=>GP(BK(.95,2,.7,'#86ccee',{o:.34}),WT(SD('#ffffff',.87,.46))),alw(){const g=BK(.95,2,.7,'#a8dcef');for(let i=0;i<9;i++)g.add(MIST(.2+rn()*.12,'#e6ecf0',(rn()-.5)*1,1.55+rn()*.5,(rn()-.5)*.8,.16));return g},aln:()=>GP(BK(.95,2,.7,'#86ccee',{o:.34}),WT(SD('#ffffff',.87,.26))),
 stir:()=>GP(BK(.95,2,.7,'#86ccee',{o:.34}),RO(rod([-.3,.3,.1],[.75,2.7,.1],.06,M('#e4f2f8',{transparent:true,opacity:.95})),6),WT(SD('#ffffff',.5,.2))),
 brl:()=>BK(.95,2.1,.68,'#f4bf62',{o:.7}),brd:()=>BK(.95,2.1,.68,'#8a4a1a',{o:.9}),
 tlo:()=>GP(BK(.95,2.1,.7,'#86ccee',{o:.34}),WT(TOM(.46),.12)),tmi:()=>GP(BK(.95,2.1,.7,'#86ccee',{o:.34}),WT(TOM(.85),.12)),thi:()=>GP(BK(.95,2.1,.7,'#86ccee',{o:.34}),WT(TOM(1.5),.12)),
 /* 혼합물의 분리 */
 mixs(){const g=GP(DISH());g.add(at(sl([[1.15,0],[.95,.22],[.45,.4],[0,.46]],SANDT()),0,.07,0));return GR(g,26,['#8a8f94','#a06a4a','#6f7a80','#d9d2c4'],.95,.3,.5,.12,.2)},
 siev(){const g=at(SIE(),0,1.75,0);GR(g,30,['#8a8f94','#a06a4a','#6f7a80','#d9d2c4'],1.1,.18,.42,.17,.27);const w=GP(g,cyl(1.95,1.85,.12,'#4a8fd6'),at(sl([[1.35,0],[1,.3],[.4,.62],[0,.7]],SANDT()),0,.12,0));for(let i=0;i<70;i++){const a=rn()*6.28,d=Math.sqrt(rn())*1.1;w.add(sph(.022+rn()*.02,'#d9b670',Math.cos(a)*d,.8+rn()*.9,Math.sin(a)*d,8))}return w},
 sie0:()=>at(SIE(),0,0,0,.5),
 bean(){const g=GP(DISH());for(let i=0;i<40;i++){const a=rn()*6.28,d=Math.sqrt(rn())*1.05;g.add(EL(.13,'#8a3a2a',Math.cos(a)*d,.16+rn()*.22,Math.sin(a)*d,1.25,.95,1,{roughness:.35}))}for(let i=0;i<150;i++){const a=rn()*6.28,d=Math.sqrt(rn())*1.1;g.add(EL(.05,'#fbf6e6',Math.cos(a)*d,.2+rn()*.26,Math.sin(a)*d,1.7,.8,.8))}return g},
 mask(){const g=new T.Group(),p=new T.PlaneGeometry(2.6,1.7,40,24),q=p.attributes.position;for(let i=0;i<q.count;i++){const x=q.getX(i)/1.3,y=q.getY(i)/.85;q.setZ(i,.75*(1-x*x)*(1-y*y*.45)+Math.sin(y*9)*.018)}p.computeVertexNormals();g.add(new T.Mesh(p,M('#f4f8fb',{side:2,roughness:1})));[-1,1].forEach(s=>g.add(tube([[s*1.28,.62,0],[s*1.85,.5,-.3],[s*1.95,0,-.4],[s*1.85,-.5,-.3],[s*1.28,-.62,0]],.035,'#dfe6ea')));g.position.y=1;return GP(g)},
 oil0:()=>GP(BK(.95,2.1,.5),cyl(.89,.89,.34,LQ('#f2c21a',.85),0,1.1)),
 oil1(){const g=BK(.95,2.1,.68,'#b9dce0',{o:.3});for(let i=0;i<70;i++){const a=rn()*6.28,d=Math.sqrt(rn())*.78;g.add(RO(sph(.05+rn()*.09,M('#f2c21a',{transparent:true,opacity:.9,roughness:.1}),Math.cos(a)*d,.2+rn()*1.15,Math.sin(a)*d,14),6))}return g},
 oildr(){const g=I.oil0();g.add(RO(GP(rod([.1,1.25,.1],[.5,3,.1],.07,M('#e4f2f8',{transparent:true,opacity:.7})),rod([.12,1.34,.1],[.32,2.2,.1],.055,'#f2c21a')),6),at(EL(.2,'#d2453a',0,0,0,1,1.9,1),.58,3.3,.1,0,0,-.22));return g},
 pad(){const g=I.oil0();g.add(RO(at(rbox(1.15,.07,.9,'#fbf7ec',0,0,0,.02),.0,1.47,.05),6),EL(.4,'#f2c95a',0,1.52,.1,1.1,.06,.8),rod([.3,1.55,0],[1.2,2.9,.1],.035,met('#aeb8c1')),rod([.3,1.55,.12],[1.3,2.86,.2],.035,met('#aeb8c1')));return g},
 soup(){const g=GP(lathe([[0,0],[.7,0],[.75,.12],[1.35,.6],[1.5,1.05],[1.42,1.05],[1.25,.62],[0,.2]],'#fbf7ec'),cyl(1.37,1.2,.12,M('#c9743a',{roughness:.1}),0,.8));[[-.5,.2,.28],[.3,.5,.2],[.5,-.3,.32],[-.2,-.5,.18],[-.85,-.3,.14],[.05,.05,.15]].forEach(([x,z,r])=>g.add(EL(r,'#f6cf52',x,.93,z,1,.08,1,{roughness:.05})));return g},
 filt(s=1){const g=GP(rbox(2.6,.16,1.6,'#4a525b',-.2,0,-.2,.04),rod([-1.2,.1,-.5],[-1.2,4.2,-.5],.06,met()),rod([-1.2,2.75,-.5],[0,2.75,0],.05,met()),tor(.72,.05,met(),0,2.75,0).rotateX(Math.PI/2));g.add(lathe([[.07,1.5],[.07,2.2],[.95,3.15],[.9,3.15],[.03,2.24],[.03,1.5]],GLS('#d5ecf5',.4)),lathe([[.05,2.3],[.8,3.1]],M('#fffdf6',{side:2,roughness:1})));if(s)g.add(at(sl([[.48,0],[.3,.1],[0,.16]],SANDT()),0,2.76,0));g.add(at(BK(.72,1.35,.42),0,.16,0),rod([0,1.5,0],[0,.7,0],.018,'#7cc8ec'));return g},
 paper:()=>GP(cyl(1.35,1.35,.03,'#fffdf6'),at(sl([[.9,0],[.6,.16],[.25,.3],[0,.34]],SANDT()),0,.03,0)),
 ssmix(){const g=GP(DISH());g.add(at(sl([[1.15,0],[.95,.24],[.45,.44],[0,.5]],new T.MeshStandardMaterial({map:SPK('#dcbf86',['#ffffff','#ffffff','#c9a262','#eed6a2'],6500,2,5),roughness:1})),0,.07,0));return g},
 evp0(){const g=GP(HEAT(),at(lathe([[0,0],[.5,0],[.95,.55],[1.05,.6],[.9,.58],[.48,.08],[0,.06]],'#fbfbf8'),0,.52,0),cyl(.9,.62,.42,LQ('#8fd0ee',.85),0,.64));STEAM(g,12,1.15,.7,.16);return g},
 evp1(){const g=GP(HEAT(),at(lathe([[0,0],[.5,0],[.95,.55],[1.05,.6],[.9,.58],[.48,.08],[0,.06]],'#8d6f58'),0,.52,0));GR(g,95,['#ffffff','#f4f8fa','#e6eef2'],.78,.92,1.1,.05,.1);return g},
 pep(){const g=GP(DISH());g.add(at(sl([[1.15,0],[.95,.24],[.45,.44],[0,.5]],new T.MeshStandardMaterial({map:SPK('#f4f6f8',['#3a342e','#5a4a3a','#ffffff','#ffffff'],1500,3,6),roughness:1})),0,.07,0));return g},
 tbag(){const g=GP(MUG(GLS('#d5ecf5',.4),{}),cyl(.72,.66,1.1,LQ('#c9863a',.75),0,.12),RO(at(rbox(.6,.62,.16,'#e9dcc0',0,0,0,.05),.05,.75,.15),6),tube([[.05,1.1,.15],[.3,1.7,.3],[.85,1.5,.3],[1,.9,.3]],.015,'#ffffff'),rbox(.34,.4,.03,'#3f9a6b',1,.5,.3,.01));return g},
 /* 산과 염기 */
 bvin:()=>DBT('#f2dc8a',.6),blem:()=>DBT('#f4e27a',.95),bsoap:()=>DBT('#eef1f2',.97),blime:()=>DBT('#b9e0f0',.3),bhcl:()=>DBT('#b9e0f0',.3,'#d2453a'),bnaoh:()=>DBT('#b9e0f0',.3,'#3f9a6b'),bcab:()=>DBT('#7a3fa8',.9,'#7a3fa8'),bph:()=>DBT('#b9e0f0',.3,'#8d969f'),
 litb:()=>LIT('#5f8fd0','#5f8fd0'),litr:()=>LIT('#e0708a','#e0708a'),litbr:()=>LIT('#5f8fd0','#e0506a'),litrb:()=>LIT('#e0708a','#3f6fc8'),
 w0:()=>WELL(['#dceef6','#dceef6','#dceef6']),wp:()=>WELL(['#e2397a','#e2397a','#e2397a']),wca:()=>WELL(['#e0406a','#d9457f','#dc3a58']),wcb:()=>WELL(['#3f86c8','#46a878','#d6c93a']),
 wg:()=>WELL(['#e0406a','#c2489a','#8a5ac0','#4a7fd0','#3fae8a','#d6cb3a']),wgr:()=>WELL(['#d6cb3a','#3fae8a','#4a7fd0','#8a5ac0','#c2489a','#e0406a']),
 cab(){const g=GP(EL(1,'#7a2f78',0,.95,0,1.05,.95,1.05,{roughness:.5}));for(let i=0;i<9;i++){const a=i*.7,l=at(LF(1.9,1.3,i%2?'#8f3f8c':'#6d2a6c',{b:.5,p:.5}),Math.cos(a)*.5,.05,Math.sin(a)*.5,0,-a+1.57,0);l.rotateX(.28);g.add(l)}return g},
 hotw(){const g=BK(1.15,2,.6,'#8a4fb0',{o:.6});for(let i=0;i<9;i++)g.add(WT(at(LF(.9,.5,i%2?'#8f3f8c':'#6d2a6c',{b:.4,p:.5}),(rn()-.5)*1.1,.25+rn()*.6,(rn()-.5)*1.1,rn()*2,rn()*3,rn()*2),.1));STEAM(g,13,1.5,.7,.16);return g},
 cabcut(){const g=GP(EL(1.15,'#6d2a6c',0,1.1,0,1,1,.35),EL(1.05,'#f3e6f2',0,1.1,.12,1,1,.3));for(let i=0;i<5;i++)for(const s of[-1,1])g.add(tube([[s*.06,.45+i*.1,.46],[s*(.35+i*.1),.75+i*.12,.42],[s*(.5+i*.07),1.2+i*.08,.38],[s*(.28+i*.05),1.65+i*.07,.36],[s*.05,1.78+i*.05,.36]],.035,'#8f3f8c'));g.add(EL(.2,'#f9f3f8',0,.5,.42,1,1.8,.6));return g},
 lemon:()=>GP(EL(.75,'#f4d21e',-.5,.72,0,1.25,.95,.95,{roughness:.4}),EL(.14,'#e6c218',-1.45,.72,0,1.2,1,1),at(GP(cyl(.7,.7,.16,'#f4d21e'),cyl(.62,.62,.17,'#fdf6cc',0,0),...[0,1,2,3,4,5,6,7].map(i=>{const a=i*.785;return EL(.19,'#f6dc4a',Math.cos(a)*.36,.175,Math.sin(a)*.36,1,.1,1)})),.85,.75,.35,1.35)),
 soapb:()=>GP(rbox(2,.7,1.2,M('#f3e2a8',{roughness:.5}),0,0,0,.2),...[[-.7,.85,.4],[-.3,.95,.1],[.2,.85,.35],[.6,.9,0],[.0,.9,-.2],[-.9,.7,0]].map(([x,y,z],i)=>sph(.16+i%3*.07,GLS('#d5eef8',.5),x,y,z,24))),
 eggs:()=>GP(EL(.8,'#e3b08a',0,.95,0,1,1.25,1,{roughness:.6})),
 eshel(){const g=GP(BK(.95,1.9,.66,'#86ccee',{o:.34}));[[-.3,.1,.3],[.3,.25,.2],[0,-.3,.24]].forEach(([x,z,r],i)=>g.add(WT(at(new T.Mesh(new T.SphereGeometry(r+.1,24,12,0,6.28,0,1.3),M('#e3b08a',{side:2,roughness:.8})),x,r+.24+i*.03,z,Math.PI*.9+i*.3),.15)));return g},
 eshac(){const g=I.eshel();BUB(g,60,.75,.2,1.25,.075);for(let i=0;i<24;i++)g.add(sph(.08,M('#ffffff',{transparent:true,opacity:.9}),Math.cos(i)*Math.sqrt(rn())*.8,1.28,Math.sin(i)*Math.sqrt(rn())*.8,12));return g},
 whit:()=>GP(BK(.95,1.9,.66,'#86ccee',{o:.34}),WT(at(rbox(.6,.45,.5,'#fdfcf6',0,0,0,.08),-.25,.35,.1,0,.4)),WT(at(rbox(.5,.4,.45,'#fdfcf6',0,0,0,.08),.38,.32,.05,0,-.3))),
 whna(){const g=BK(.95,1.9,.66,'#f1f0d2',{o:.64});g.add(WT(EL(.3,'#fdfcf0',-.2,.3,.2,1.2,.6,1)),RO(EL(.2,'#fdfcf0',.35,.28,.2,1.2,.6,1)));return g},
 lfish:()=>GP(lathe([[0,0],[1.3,0],[1.75,.2],[1.7,.24],[1.28,.08],[0,.06]],'#dfeaf2').rotateY(0),at(FISH(),0,.38,-.1),at(cyl(.3,.3,.07,'#f6dc4a'),-.3,.3,.85),at(cyl(.3,.3,.07,'#f6dc4a'),.35,.3,.9)),
 pill:()=>GP(cyl(.6,.6,1.35,'#fbfbf8'),cyl(.605,.605,.6,'#8fc4e8',0,.4),cyl(.45,.55,.14,'#fbfbf8',0,1.35),cyl(.48,.48,.34,'#4a8fd6',0,1.48),...[[.95,.1,.2],[1.3,.1,-.1],[1.15,.1,.55]].map(([x,y,z])=>cyl(.17,.17,.1,'#fdfdfb',x,y-.1,z))),
 board(){const g=GP(rbox(3,.22,1.8,WOODT(),0,0,0,.06));g.add(at(FISH(),0,.52,0));return g}
});
Object.assign(SC,{
 saltf(s){s.background=new T.Color('#bfe3f5');s.fog=new T.Fog('#d5ecf5',16,40);hills(s,'#7fa66e',-14);s.add(terr(44,34,80,()=>0,()=>'#a8916c'));for(let i=0;i<3;i++)for(let j=0;j<3;j++){const x=-5.4+i*5.4,z=-6.5+j*4.2;s.add(box(4.9,.07,3.7,M('#a9d8ea',{roughness:.03,metalness:.3}),x,.01,z));}[[-3.4,2.4],[0,2.1],[3.5,2.5],[-1.9,-1.2],[2.2,-1.5],[5.3,-.9]].forEach(([x,z],i)=>s.add(at(sl([[1,0],[.7,.4],[.3,.8],[0,.92]],M('#ffffff',{roughness:1})),x,.08,z)));const h=O.house();h.scale.setScalar(1.3);h.position.set(-6,0,-10.5);s.add(h);const q=I.sun();q.scale.setScalar(.8);q.position.set(4.6,6.2,-12);s.add(q);return{p:[0,4,9.5],l:[0,1,-2],f:44}}
});
