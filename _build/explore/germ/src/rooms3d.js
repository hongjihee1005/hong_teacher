  const paint=(w,h,d,o)=>tex(canvas(w,h,d),o);
  /* 나무 마루·벽 */
  const woodT=(rx,ry,a,b)=>{const t=paint(512,512,(x,w,h)=>{x.fillStyle=a;x.fillRect(0,0,w,h);for(let i=0;i<8;i++){const y=i*64;x.fillStyle=i%2?'rgba(255,240,210,.12)':'rgba(120,70,20,.06)';x.fillRect(0,y,w,64);x.strokeStyle=b;x.lineWidth=2.5;x.beginPath();x.moveTo(0,y);x.lineTo(w,y);x.stroke();const s=(i*197)%512;x.beginPath();x.moveTo(s,y);x.lineTo(s,y+64);x.stroke();
     x.lineWidth=1;x.globalAlpha=.25;for(let k=0;k<5;k++){x.beginPath();x.moveTo(0,y+8+k*12);x.bezierCurveTo(170,y+4+k*12+(k%2)*8,340,y+14+k*11,512,y+8+k*12);x.stroke()}x.globalAlpha=1}});t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);return t};
  function floor(sc,map,col){const f=add(sc,new T.PlaneGeometry(24,9),std(col||'#fff',{map:map||null,roughness:.7}),0,0,1.2,1);f.rotation.x=-Math.PI/2;return f}
  function wallp(sc,top,bot,z){const w=add(sc,new T.PlaneGeometry(24,9),std('#fff',{map:paint(8,256,(x,W,H)=>{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,top);g.addColorStop(1,bot);x.fillStyle=g;x.fillRect(0,0,W,H)}),roughness:.95}),0,4.5,z,1);return w}
  const ROOMS={
   cough(sc,S){sc.background=new T.Color('#F3E3CC');floor(sc,woodT(5,2,'#D9B07A','#B98A55'));const Z=-2.3;wallp(sc,'#FBEFDC','#F3DFC2',Z);
    add(sc,box(24,.3,.09),std('#C99C68'),0,.15,Z+.05);
    /* 칠판 */
    const b=new T.Group();b.position.set(-1.75,3.02,Z+.08);sc.add(b);add(b,rbox(4.3,2.15,.12,.08),std('#A8733F',{roughness:.55}));
    const bt=paint(1024,500,(x,w,h)=>{x.fillStyle='#2F6A55';x.fillRect(0,0,w,h);for(let i=0;i<60;i++){x.fillStyle='rgba(255,255,255,'+(.012+.02*((i*37%10)/10))+')';x.beginPath();x.ellipse((i*173)%w,(i*97)%h,150,26,.4,0,7);x.fill()}
      x.strokeStyle='rgba(240,250,244,.88)';x.lineWidth=9;x.lineCap='round';x.beginPath();x.arc(170,190,62,0,7);x.stroke();for(let i=0;i<8;i++){const a=i*.785;x.beginPath();x.moveTo(170+Math.cos(a)*88,190+Math.sin(a)*88);x.lineTo(170+Math.cos(a)*116,190+Math.sin(a)*116);x.stroke()}
      x.beginPath();x.moveTo(380,150);x.lineTo(760,150);x.moveTo(380,240);x.lineTo(650,240);x.moveTo(380,330);x.lineTo(860,330);x.stroke()});
    add(b,new T.PlaneGeometry(4,1.86),std('#fff',{map:bt,roughness:.85}),0,0,.085,1);add(b,box(4.1,.07,.24),std('#8F5F33'),0,-1.1,.12);[['#FFFFFF',.9],['#F6C15C',1.25],['#F09BB0',-.6]].forEach(c=>{const m=add(b,cyl(.03,.03,.24,14),std(c[0]),c[1],-1.035,.16);m.rotation.z=Math.PI/2});add(b,rbox(.34,.1,.12,.02),std('#41597E'),-1.3,-1.02,.16);
    /* 창문·커튼 */
    const w=new T.Group();w.position.set(3.05,3.02,Z+.06);sc.add(w);
    const sky=paint(512,420,(x,W,H)=>{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#8CC9F0');g.addColorStop(1,'#E8F6FD');x.fillStyle=g;x.fillRect(0,0,W,H);x.fillStyle='#fff';[[130,130,60],[180,110,46],[90,140,40],[380,230,56],[430,222,40]].forEach(c=>{x.beginPath();x.ellipse(c[0],c[1],c[2],c[2]*.5,0,0,7);x.fill()});x.fillStyle='#8CC48A';x.beginPath();x.moveTo(0,360);x.quadraticCurveTo(150,300,300,350);x.quadraticCurveTo(420,310,512,340);x.lineTo(512,420);x.lineTo(0,420);x.fill()});
    add(w,new T.PlaneGeometry(2.4,1.95),new T.MeshBasicMaterial({map:sky}),0,0,.01,1);const fr=std('#FFFFFF',{roughness:.5});[[0,1,2.6,.12],[0,-1,2.75,.14],[0,.05,2.4,.07]].forEach(a=>add(w,box(a[2],a[3],.16),fr,a[0],a[1],.06));[-1.24,0,1.24].forEach(x=>add(w,box(x?.12:.07,2,.16),fr,x,0,.06));
    const cur=s=>{const n=40,g=new T.PlaneGeometry(.62,2.75,n,1),p=g.attributes.position;for(let i=0;i<p.count;i++){const u=p.getX(i);p.setZ(i,.07*Math.sin(u*46))}g.computeVertexNormals();return add(w,g,std('#F0A58C',{side:T.DoubleSide,roughness:.95}),s*1.42,-.12,.24)};cur(-1);cur(1);const rod=add(w,cyl(.035,.035,3.7,14),std('#A8733F'),0,1.27,.24);rod.rotation.z=Math.PI/2;
    /* 시계 */
    const c=new T.Group();c.position.set(.98,3.75,Z+.08);sc.add(c);const cf=add(c,cyl(.32,.32,.08,48),std('#C98E55'));cf.rotation.x=Math.PI/2;const c2=add(c,cyl(.27,.27,.09,48),std('#FFFFFF'));c2.rotation.x=Math.PI/2;add(c,box(.03,.18,.02),std('#3A2E28'),0,.08,.06);const mh=add(c,box(.028,.15,.02),std('#3A2E28'),.055,-.035,.06);mh.rotation.z=1.05;
    /* 책상 둘·화분 */
    const desk=(x,z)=>{const g=new T.Group();g.position.set(x,0,z);sc.add(g);add(g,rbox(1.25,.07,.62,.03),std('#E3B77E',{roughness:.5}),0,.86,0);[[-.54,-.24],[.54,-.24],[-.54,.24],[.54,.24]].forEach(q=>add(g,cyl(.03,.03,.84,10),std('#8E9AA6',{metalness:.7,roughness:.35}),q[0],.42,q[1]));add(g,box(1.1,.16,.02),std('#C99C68'),0,.74,-.28);return g};
    const d1=desk(-3.5,-1.35),d2=desk(0,-1.45);add(d1,rbox(.34,.06,.44,.02),std('#4E8FD0'),-.2,.93,.02).rotation.y=.2;add(d1,rbox(.3,.05,.4,.02),std('#F2B84B'),-.18,.985,.03).rotation.y=-.1;add(d2,rbox(.36,.06,.44,.02),std('#E8795F'),.25,.93,0).rotation.y=-.25;
    const pot=new T.Group();pot.position.set(4.35,0,-1.35);sc.add(pot);add(pot,new T.CylinderGeometry(.33,.24,.5,32),std('#D2794B'),0,.25,0);add(pot,cyl(.36,.36,.09),std('#DB8657'),0,.5,0);add(pot,cyl(.3,.3,.02),std('#5B4030'),0,.53,0);
    for(let i=0;i<9;i++){const s=new T.Shape();s.moveTo(0,0);s.quadraticCurveTo(.13,.42,0,1);s.quadraticCurveTo(-.13,.42,0,0);const ge=new T.ShapeGeometry(s,14),p=ge.attributes.position;for(let q=0;q<p.count;q++){const y=p.getY(q);p.setZ(q,.42*y*y)}ge.computeVertexNormals();const l=add(pot,ge,std(i%2?'#5FA765':'#79BC6E',{side:T.DoubleSide,roughness:.6}),0,.5,0);l.rotation.y=i*.7;l.scale.setScalar(.75+.25*((i*7%5)/5))}
    /* 창으로 드는 빛 */
    const bm=add(sc,new T.PlaneGeometry(2.6,2.6),new T.MeshBasicMaterial({map:paint(64,64,(x)=>{const g=x.createLinearGradient(0,0,0,64);g.addColorStop(0,'rgba(255,244,205,.55)');g.addColorStop(1,'rgba(255,244,205,0)');x.fillStyle=g;x.fillRect(0,0,64,64)}),transparent:true,depthWrite:false}),2.5,.012,-.6,1);bm.rotation.x=-Math.PI/2;bm.rotation.z=.25;
    const A=puppet(S.A),B=puppet(S.B);[A,B].forEach(p=>sc.add(p.g,p.A));
    const say=sign(S.say,bubbleSVG('에취!',70),104,64,-6,-6,.5),sh=sign(S.shield,SHIELD,60,60,-30,-30,.35),sp=sign(S.spark,SPARK,48,48,-24,-24,.45,1);sc.add(say.g,sh.g,sp.g);
    const ring=add(sc,new T.TorusGeometry(.46,.018,10,60),new T.MeshBasicMaterial({color:'#9A2BD0',transparent:true}),0,0,.3,1);
    return {cam:{x:.2,y:2.35,d:9.6,ty:1.72,w:9.1,h:3.95},lz:.15,update(t){A.update(0);B.update(0);germs(S.P,p=>p.type==='air'?.1:.16,t);[say,sh,sp].forEach(x=>x.update(t));
      const o=+S.ring.getAttribute('opacity');ring.visible=o>.03;ring.material.opacity=o;ring.position.set(wx(+S.ring.getAttribute('cx')),wy(+S.ring.getAttribute('cy'))+.07,.3);ring.scale.setScalar(1+.05*Math.sin(t*4))}}}
  };
