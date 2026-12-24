/* 이 실험관에서 더 쓰는 아이콘 */
Object.assign(I,{moon:'<path d="M19 14.5A8 8 0 0 1 9.5 5a8 8 0 1 0 9.5 9.5z"/>',star:'<path d="M12 3.5l2.5 5.4 5.9.7-4.4 4 1.2 5.8L12 16.5l-5.2 2.9L8 13.6l-4.4-4 5.9-.7z"/>'});
/* ───────── 기록(이 기기에만) ───────── */
const KEY='hj-g4sky-v1';
function blank(){return {v:1,runs:{},cur:null,ui:{open:false,big:false},name:''}}
function newRun(){return {step:0,max:0,done:{},act:{},plan:{},planLast:null,planOk:false,pred:[],why:'',seen:{},rec:{},pend:{},last:{},tries:{},bl:[],clast:null,ctry:0,cmp:false,fin:false,more:{},st:{},obs:0}}
function load(){try{const s=JSON.parse(localStorage.getItem(KEY)||'null');
 if(s&&s.v===1&&s.runs){const o=Object.assign(blank(),s);o.ui=Object.assign(blank().ui,s.ui||{});
 Object.keys(o.runs).forEach(k=>{if(!EXPS[k]||!o.runs[k])delete o.runs[k];else o.runs[k]=Object.assign(newRun(),o.runs[k])});if(o.cur&&!EXPS[o.cur])o.cur=null;return o}}catch(e){}return blank()}
let DB=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(DB))}catch(e){}}

/* ───────── 화면 상태(저장 안 함) ───────── */
const UI={fx:null,nonce:0,timers:[],draft:{},inp:{},wrong:{},fb:{},focus:0,menu:false,rail:false,speaking:false,toast:'',mq:{},a0:null,attn:false};
function clearTimers(){UI.timers.forEach(t=>clearTimeout(t));UI.timers=[]}
function later(fn,ms){const t=setTimeout(fn,RM?Math.min(ms,120):ms);UI.timers.push(t);return t}
function resetUI(){clearTimers();UI.ring='';UI.tfb=null;UI.attn=false;UI.fx=null;UI.draft={};UI.inp={};UI.wrong={};UI.fb={};UI.focus=0;UI.rail=false;UI.toast='';UI.mq={};UI.a0=null;stopSay()}
const V=()=>EXPS[DB.cur],R=()=>DB.runs[DB.cur];
const narrow=()=>innerWidth<=820;
function endP(t){t=String(t).trim();return /[.?!]$/.test(t)?t:t+'.'}

/* ───────── 단계 판단 ───────── */
function stepOf(i){const v=V();return stepDef(v,v.steps[i])}
function idxOf(id){return V().steps.indexOf(id)}
function curStep(){return stepOf(R().step)}
function rowDone(row){const x=R().rec[row];return !!(x&&x.ok)}
function isDone(i){const r=R(),s=stepOf(i);
 if(s.k==='intro')return true;
 if(s.k==='scene')return !!r.done[s.id];
 if(s.k==='pred')return V().pred.every((q,j)=>r.pred[j]!=null);
 if(s.k==='meas')return s.rows.every(rowDone);
 if(s.k==='more')return true;
 if(s.k==='concl')return !!r.cmp;
 return !!r.fin}
function canNext(){const r=R();return r.step<V().steps.length-1&&isDone(r.step)&&!UI.fx}
function canGo(i){const r=R();return i>=0&&i<V().steps.length&&(i<=r.max||DB.ui.open||(i===r.max+1&&isDone(r.max)))}
function go(i,focusHead){if(!canGo(i))return;const r=R();r.step=i;r.max=Math.max(r.max,i);resetUI();enterStep();save();render();if(focusHead!==false){const h=$('#lbH1');if(h)h.focus({preventScroll:true})}}
function enterStep(){const v=V(),r=R(),s=stepOf(r.step);r.st=r.st||{};
 if(s.k==='sheet')r.fin=!!(r.cmp&&v.rows.every(rowDone));
 if(s.k==='concl'&&!r.bl.length)r.bl=v.ans.map(()=>'');
 if(s.k==='concl')UI.focus=Math.max(0,r.bl.findIndex(x=>!x))}
/* 예상은 예상 단계 뒤의 관찰을 시작하면 잠김 */
function predLocked(){const r=R();return !!r.obs}
function planChanged(r){if(!r.planLast)return true;return JSON.stringify(r.plan)!==JSON.stringify(r.planLast)}
/* ───────── 장면 ───────── */
function fxOn(id){return UI.fx&&UI.fx.id===id}
function has(id){const r=R(),k=idxOf(id);if(k<0)return false;return k<r.step||(k===r.step&&(!!r.done[id]||fxOn(id)))}
const sn=id=>!!R().seen[id]||fxOn(id);   /* 해 본 행동(또는 지금 하는 중) */
/* 시간 칸: 지금 보는 칸(방금 누른 칸, 없으면 마지막으로 본 칸) */
const fid=()=>UI.fx?UI.fx.id:null;
/* ───────── 그림에서 눌러 찾기 ───────── */
const TAP={
 tone:{key:'tone',hit:RINGS.map((q,i)=>'r'+i).filter((k,i)=>RINGS[i][2]),of:4,txt:n=>'② 둘레보다 짙은 회색인 동그라미를 눌러요. ('+n+'/4)'},
 hole:{key:'hole',hit:HOLES.map((q,i)=>'h'+i),of:HOLE_N,txt:n=>'② 움푹 파인 곳을 '+HOLE_N+'곳 찾아 눌러요. ('+n+'/'+HOLE_N+')'},
 dip:{key:'dip',seq:DIP,of:7,txt:n=>n?'② 가까이 있는 밝은 별을 이어서 눌러요.':'② 초록색 동그라미가 있는 별부터 눌러요.'},
 cas:{key:'cas',seq:CAS,of:5,txt:n=>n?'② 가까이 있는 밝은 별을 이어서 눌러요.':'② 초록색 동그라미가 있는 별부터 눌러요.'},
 pole:{key:'pole',seq:['np'],of:1,row:'k6',txt:()=>'② 자리가 거의 그대로인 별을 하늘에서 눌러요.'},
 mark:{key:'mark',seq:['np'],of:1,row:'h3',txt:()=>'② 두 선의 끝에서 가장 가까운 별을 눌러요.'}};
function tapL(k){const r=R(),x=r.st['tp_'+k];return Array.isArray(x)?x:(r.st['tp_'+k]=[])}
function tapN(k){return tapL(k).length}
function tapOk(k){return tapN(k)>=TAP[k].of}
function actsDone(s){return !s.acts||s.free||(R().st['q_'+s.id]||0)>=s.acts.length}
/* 지금 누를 수 있는가 */
function tapOn(s){return !!s.tap&&!UI.fx&&actsDone(s)&&!tapOk(s.tap)}
const linkN=k=>{const s=curStep(),i=idxOf(k);return i<0?0:R().step>i?TAP[k].of:R().step===i?tapN(k):0};
/* ───────── 장면 ───────── */
function skyA(s){const r=R(),q=r.st['q_turn']||0,f=fid();if(s.id!=='turn')return 0;if(f)return f==='t1'?45:f==='t2'?180:0;return q===1?45:q===2?180:0}
function skyTxt(s){if(s.id!=='turn')return SKYT.n;const f=fid(),q=R().st['q_turn']||0,k=f||(q===1?'t1':q===2?'t2':q===3?'t3':'');return k==='t1'?SKYT.t1(3):k==='t2'?SKYT.t2(6):k==='t3'?SKYT.t3(12):SKYT.n}
const ZD={z:1.9,c:[-30,-12.5]},ZC={z:2.4,c:[29,8.5]};
const VBT='110 -8 740 540';
function e1Scene(s){const id=s.id,q=R().st['q_'+id]||0,f=fid();
 if(id==='shape'){if(f==='s2'||q>=2)return [night('#05070D','#0B1120')+moonArt(200,270,128,180,0)+moonArt(480,270,128,180,-80)+moonArt(760,270,128,180,180),'40 90 880 360'];if(f==='s1'||q===1)return [night('#05070D','#0B1120')+moonArt(480,270,215,180),'200 20 560 500']}
 if(id==='tone')return [f==='z1'||q?ringArt({rings:1,on:tapL('tone').map(k=>+k.slice(1)),ring:UI.ring,hit:tapOn(s)}):ringArt({}),'200 20 560 500'];
 if(id==='hole')return f==='w1'||q?[holesArt({on:tapL('hole').map(k=>+k.slice(1)),ring:UI.ring,hit:tapOn(s)}),'60 20 850 500']:[ringArt({}),'200 20 560 500'];
 if(id==='concl')return [ringArt({}),'200 20 560 500'];
 return [night('#101B3A','#41507E')+moonArt(480,190,34,180)+hills(430,'#0C1626')+hills(480,'#070D18'),'160 40 640 460']}
const dayDone=()=>DAYS.filter(d=>rowDone('p'+d));
function e2Scene(s){const id=s.id,r=R(),f=fid(),q=r.st['q_'+id]||0,VB='160 20 640 500';
 if(id==='spot')return [spotArt({pin:r.done.spot||f}),'60 60 840 470'];
 if(id==='pred')return [nightArt({d:4}),VB];
 if(id==='mon')return [nightArt({d:f||q?34:4}),VB];
 if(id==='rule'||id==='concl')return [bgTop()+reportArt({list:dayDone(),names:id==='concl'||q||f}),'70 30 820 480'];
 const A=(s.acts||[]).map(a=>+a[0].slice(1)),i=f?A.indexOf(+f.slice(1)):q-1;return [nightArt({d:i<0?null:A[i]}),VB]}
function e3Scene(s){const id=s.id,r=R(),f=fid(),q=r.st['q_'+id]||0;
 if(id==='spot')return [spotArt({pin:r.done.spot||f,lamp:1}),'60 60 840 470'];
 if(id==='north')return [northArt({on:r.done.north||f}),'200 0 560 530'];
 const o={a:skyA(s),txt:skyTxt(s),dip:linkN('dip'),cas:linkN('cas'),ring:tapRing(s),hit:tapOn(s)};
 if(id==='dip')Object.assign(o,ZD);if(id==='cas')Object.assign(o,ZC,{dip:0});
 if(id==='turn')o.trail=f==='t1'||!f&&q===1?45:f==='t2'||!f&&q===2?180:0;
 if(id==='pole'){o.trail=f||q?45:0;const ok=tapOk('pole');o.found=ok?'np':'';o.umi=ok;o.tags=ok}
 if(id==='stick')return [bgTop()+plateArt(r.done.stick||f?{stick:1,dl:1,cl:1,mk:1,tags:1}:{stick:1,blank:1}),'40 0 880 530'];
 if(id==='concl')Object.assign(o,{umi:1,tags:1,found:'np'});
 return [bgTop()+skyArt(o),VBT]}
function tapRing(s){if(UI.ring)return UI.ring;if((s.id==='dip'||s.id==='cas')&&!tapN(s.tap))return TAP[s.tap].seq[0];return ''}
function e4Scene(s){const id=s.id,r=R(),f=fid(),i=idxOf(id),after=k=>r.step>idxOf(k),qq=k=>r.st['q_'+k]||0,on=(k,a,n)=>after(k)||id===k&&(qq(k)>=n||f===a);
 const d=after('draw')||id==='draw'&&(r.done.draw||f);const ok=tapOk('mark');
 return [bgTop()+plateArt({dl:d,cl:d,bd:on('bd','b2',2)?6:on('bd','b1',1)?1:0,x2:on('cd','g1',1),cd:on('cd','g3',3)?6:on('cd','g2',2)?1:0,mk:ok,ring:UI.ring||'',hit:id==='mark'&&tapOn(s),tags:d&&id!=='draw'||id==='draw'&&!!r.done.draw}),'40 0 880 530']}
function sceneSVG(){const v=V(),r=R(),s=curStep(),id=s.id;
 const T=(g,l,vb)=>svg(g,l||s.t,vb);
 if(id==='tools'){if(!(r.done.tools||fxOn('tools')))return T(bg({})+boxArt(480),'준비물 상자');return T(bg({})+toolsScene(v.tools,fxOn('tools')),'준비물: '+v.tools.map(x=>x[1]).join(', '))}
 const x=[0,e1Scene,e2Scene,e3Scene,e4Scene][v.no](s);return T(x[0],s.t,x[1])}
/* ───────── 오른쪽 카드 ───────── */
function cardHead(t,s){return '<div class="lb-card-h"><span class="lb-clip">'+ic('clip')+'</span><div><b>'+t+'</b><span>'+s+'</span></div></div>'}
function wrapB(h){return '<div class="lb-card-b"><div class="lb-fit">'+h+'</div></div>'}
function predCard(){const v=V(),r=R(),lock=predLocked();let h='';
 if(v.predHint)h+='<p class="lb-hint">'+esc(v.predHint)+'</p>';
 v.pred.forEach((q,j)=>{h+=(v.pred.length>1?'<p class="lb-q">'+esc(q.q)+'</p>':'')+'<div class="lb-opts'+(q.o.length>3&&q.o.every(t=>t.length<=7)?' lb-opts2':'')+'" role="group" aria-label="'+esc(q.q)+'">';
  q.o.forEach((t,i)=>{const on=r.pred[j]===i;h+='<button type="button" class="lb-opt'+(v.pred.length>1?' lb-optsm':'')+'" data-f="o'+j+i+'" data-pred="'+j+':'+i+'" aria-pressed="'+on+'"'+(lock?' disabled':'')+'><i>'+(on?ic('check'):'')+'</i><span>'+esc(t)+'</span></button>'});h+='</div>'});
 h+='<div><label class="lb-label" for="lbWhy">그렇게 생각한 까닭 (쓰고 싶으면)</label><input id="lbWhy" class="lb-input" maxlength="60" placeholder="왜냐하면 ~ 때문이에요." value="'+esc(r.why)+'"'+(lock?' readonly':'')+'></div>';
 if(lock)h+='<div class="lb-msg lb-plain">'+ic('lock')+'<span>관찰을 시작해서 예상을 바꿀 수 없어요.</span></div>';
 else if(r.pred.length)h+='<div class="lb-msg lb-plain" aria-live="polite">'+ic('info')+'<span>예상은 맞히기가 아니라 내 생각이에요.</span></div>';
 return cardHead('내 예상','고른 예상은 결과 한 장에 남아요')+wrapB(h)}

/* ───────── 기록 줄(③) ───────── */
function rowSum(row){const r=R(),R0=ROWS[row],x=r.rec[row]||{};
 if(R0.t==='sel'){if(R0.pic)return R0.sum;const F=fOf(row);return F.map((f,i)=>f.o[x.f[i]]).join(' · ')}
 if(R0.t==='num')return x.v+' '+R0.u;if(R0.t==='tap')return R0.v;
 if(R0.t==='note'){const w=R0.f.map((f,i)=>(x.t&&x.t[i])?x.t[i]:'').filter(Boolean);return w.length?w.join(' · '):'(쓰지 않았어요)'}
 return ''}
function gate(k){return k.charAt(0)==='@'?tapOk(k.slice(1)):!!R().seen[k]}
function rowReady(row){const x=R().rec[row]||{};return !!x.ok||ROWS[row].need.every(gate)}
function numOpen(row){return rowReady(row)&&!UI.fx}
function rowUI(row){const r=R(),R0=ROWS[row],x=r.rec[row]||{},done=!!x.ok,wr=UI.wrong[row]||[];
 if(done&&curStep().rows&&curStep().rows.length>1)return '<div class="lb-mrow lb-mdone lb-mone" title="'+esc(rowSum(row))+'"><div class="lb-mrh"><b>'+esc(R0.n)+'</b><span class="lb-okt">'+ic('check')+'기록했어요</span></div></div>';
 if(done){let h='<div class="lb-mrow lb-mdone"><div class="lb-mrh"><b>'+esc(R0.n)+'</b><span class="lb-okt">'+ic('check')+'기록했어요</span></div><p class="lb-recsum">'+esc(rowSum(row))+'</p>';
  if(UI.fb[row])h+='<div class="lb-msg lb-good" role="status">'+ic('check')+'<span>'+UI.fb[row][1]+'</span></div>';
  return h+'</div>'}
 let h='<div class="lb-mrow"><div class="lb-mrh"><b>'+esc(R0.n)+'</b></div>';
 const D=UI.draft[row]=UI.draft[row]||{};const ok=rowReady(row);
 const recB=on=>'<button type="button" class="lb-rec-btn" data-act="rowrec" data-row="'+row+'" data-f="rr'+row+'"'+(on?'':' disabled')+'>'+ic('check')+'기록하기</button>';
 if(R0.t==='tap')return '';
 if(R0.pic){D.f=D.f||[];const F=fOf(row)[0];h+='<div class="lb-mpick" role="group" aria-label="'+esc(R0.n)+' 모양 고르기">'+PICK.map((d,i)=>'<button type="button" class="lb-mpb'+(wr.length&&D.f[0]===i?' lb-wrongc':'')+'" data-f="'+row+'0-'+i+'" data-dr="'+row+':0:'+i+'" aria-label="'+esc(F.o[i])+'" aria-pressed="'+(D.f[0]===i)+'"'+(ok?'':' disabled')+'>'+moonIcon(d)+'</button>').join('')+'</div>'+recB(ok&&D.f[0]!=null)}
 else if(R0.t==='sel'){D.f=D.f||[];const F=fOf(row);
  const c2=F.every(f=>f.l.length<=7)?' lb-c2':'';
  F.forEach((f,j)=>{const long=c2?f.o.length>3||f.o.some(t=>t.length>9)||f.o.join('').length>15:f.o.some(t=>t.length>6)||f.o.length>3;
   h+='<div class="lb-cells lb-c1'+c2+(f.l===R0.n?' lb-nol':'')+'">'+(f.l===R0.n?'':'<span class="lb-cl">'+esc(f.l)+'</span>')+'<span class="lb-seg lb-kseg'+(long?' lb-kwrap':'')+(wr.indexOf(j)>=0?' lb-wrongc':'')+'" role="group" aria-label="'+esc(R0.n+' '+f.l)+'">'+f.o.map((o,i)=>'<button type="button" class="lb-s" data-f="'+row+j+'-'+i+'" data-dr="'+row+':'+j+':'+i+'" aria-pressed="'+(D.f[j]===i)+'"'+(ok?'':' disabled')+'>'+esc(o)+'</button>').join('')+'</span></div>'});
  h+=recB(ok&&F.every((f,j)=>D.f[j]!=null))}
 if(R0.t==='note'){D.t=D.t||[];
  h+='<p class="lb-hint2">쓰고 싶은 것을 짧게 써요. 쓰지 않아도 돼요.</p>'+R0.f.map((f,j)=>'<label class="lb-nrow"><span>'+esc(f.l)+'</span><input class="lb-input lb-ninp" maxlength="20" autocomplete="off" data-f="nt'+row+j+'" data-nt="'+row+':'+j+'" placeholder="'+esc(R0.ph)+'" value="'+esc(D.t[j]||'')+'"'+(ok?'':' disabled')+'></label>').join('');
  h+=recB(ok)}
 if(R0.t==='num'){const op=numOpen(row);
  h+='<div class="lb-trials"><label class="lb-trial'+(op?' lb-tcur':'')+'"><span>'+(R0.lab||'무게')+'</span><input class="lb-num lb-numw" inputmode="'+(R0.dec?'decimal':'numeric')+'" maxlength="6" autocomplete="off" data-f="in'+row+'" data-in="'+row+'" aria-label="'+esc(R0.n)+' 숫자" value="'+esc(UI.inp[row]||'')+'"'+(op?'':' disabled')+'><span>'+R0.u+'</span></label><button type="button" class="lb-mini" data-act="trial" data-row="'+row+'" data-f="tr'+row+'"'+(op?'':' disabled')+'>'+ic('check')+'적기</button></div>';}
 if(UI.fb[row])h+='<div class="lb-msg '+(UI.fb[row][0]?'lb-good':'lb-try')+'" role="status">'+ic(UI.fb[row][0]?'check':'info')+'<span>'+UI.fb[row][1]+'</span></div>';
 return h+'</div>'}
/* ───────── 할 일 카드: ① 해 보기 → ② 살펴보기 → ③ 기록하기 ───────── */
function acted(s){const r=R();return !!(r.act&&r.act[s.id])||(s.k==='scene'&&!!r.done[s.id])||!s.acts}
function looked(s){if(s.k==='scene')return !!R().done[s.id];if(s.k==='meas')return s.rows.every(rowReady)&&actsDone(s);return true}
function hintOf(s){const r=R(),id=s.id,D=isDone(r.step);
 if(s.k==='scene'){if(UI.fx)return s.look;if(r.done[id])return '잘했어요. 이어서 가요.';return s.opts?s.ask:'① '+jo(s.act,'을','를')+' 눌러요.'}
 if(D)return '다 했어요. 이어서 가요.';
 if(UI.fx)return s.look;
 const need=s.rows.find(k=>!rowDone(k)),R0=ROWS[need];
 if(s.tap&&actsDone(s)&&!tapOk(s.tap))return TAP[s.tap].txt(tapN(s.tap));
 if(R0.t!=='tap'&&rowReady(need)){if(R0.pic)return '③ 하늘에서 본 '+R0.n+'과 같은 그림을 골라요.';if(R0.t==='num')return '③ 센 수를 ‘'+R0.n+'’ 칸에 써요.';
  return '③ '+R0.n+': 알맞은 것을 골라요.'}
 const cur=actsOf(s).find(b=>b.hide===false&&!b.pressed);if(cur)return '① '+jo(cur.label.replace(/^\d\/\d · /,''),'를','를')+' 눌러요.';
 return '① 단추를 눌러요.'}
function taskCard(s){const r=R(),A=acted(s),L=looked(s),D=isDone(r.step);
 let h='<p class="lb-stat'+(D?' lb-statok':'')+'" role="status">'+ic(D?'check':'info')+'<span>'+esc(hintOf(s))+'</span></p><ol class="lb-guide">';
 if(s.k==='scene'){let b1;const dn=!!r.done[s.id];
  if(s.opts&&!dn&&!fxOn(s.id))b1='<div class="lb-acts" role="group" aria-label="'+esc(s.ask)+'">'+s.opts.map((o,i)=>'<button type="button" class="lb-act lb-act2" data-act="pick" data-i="'+i+'" data-f="pk'+i+'">'+ic('hand')+'<span>'+esc(o.t)+'</span></button>').join('')+'</div>';
  else if(!dn||fxOn(s.id))b1='<div class="lb-acts"><button type="button" class="lb-act" data-act="doit" data-f="doit"'+(UI.fx?' disabled':'')+'>'+ic('hand')+'<span>'+esc(s.act||'하는 중')+'</span></button></div>';
  else b1='<div class="lb-acts"><button type="button" class="lb-act lb-act3" data-act="replay" data-f="replay">'+ic('replay')+'<span>처음부터 보기</span></button></div>';
  h+=gPart(1,'해 보기',dn?'ok':'cur',b1)+gPart(2,'살펴보기',dn?'ok':UI.fx?'cur':'wait',UI.fx?'':'<p>'+esc(s.look)+'</p>');
  return cardHead('할 일',stepName(s))+wrapB(h+'</ol>')}
 const nx=s.rows.find(k=>!rowDone(k)),rec=nx&&ROWS[nx].t!=='tap'&&rowReady(nx)&&!UI.fx,ad=actsDone(s)&&!s.free,tapping=tapOn(s);
 const fbk=Object.keys(UI.fb).find(k=>s.rows.indexOf(k)>=0&&rowDone(k)&&UI.fb[k][0]),fb=fbk?'<div class="lb-msg lb-good" role="status">'+ic('check')+'<span>'+UI.fb[fbk][1]+'</span></div>':'';
 if(s.acts)h+=gPart(1,'해 보기',ad||D?'ok':'cur',s.free?(D?'':'<div class="lb-acts"><button type="button" class="lb-act lb-act2" data-act="x" data-x="'+s.acts[0][0]+'" data-f="x'+s.acts[0][0]+'"'+(UI.fx?' disabled':'')+'>'+ic('replay')+'<span>'+esc(s.acts[0][1])+'</span></button></div>'):ad?again(s):s.lock&&rec?'':actBtns(s));
 let b2='';
 if(tapping)b2='<p>'+esc(s.look)+'</p><div class="lb-acts"><button type="button" class="lb-act lb-act3" data-act="thelp" data-f="thelp">'+ic('eye')+'<span>찾기 도움</span></button></div>'+(UI.tfb?'<div class="lb-msg '+(UI.tfb[0]?'lb-good':'lb-try')+'" role="status">'+ic(UI.tfb[0]?'check':'info')+'<span>'+esc(UI.tfb[1])+'</span></div>':'');
 else if(!rec&&!D)b2=(UI.fx?'':'<p>'+esc(s.look)+'</p>');
 h+=gPart(2,'살펴보기',!A?'wait':L&&!tapping?'ok':'cur',b2);
 const st3=D?'ok':rec?'cur':'wait';h+=gPart(3,'기록하기',D&&fb?'cur':st3,D?fb:st3==='wait'?(fb&&!UI.fx?fb:'<p class="lb-hint2">해 보기와 살펴보기를 마치면 열려요.</p>'):fb+rowUI(nx));
 return cardHead('할 일',stepName(s))+wrapB(h+'</ol>')}
/* 다 해 본 행동은 한 번 더 볼 수 있게 */
function again(s){if(s.id!=='shape'&&s.id!=='turn'&&s.id!=='mon'&&s.id!=='bd'&&s.id!=='cd')return '';const a=s.acts[s.acts.length-1];return '<div class="lb-acts">'+(s.id==='turn'?s.acts:[a]).map(a=>'<button type="button" class="lb-act lb-act3" data-act="again" data-x="'+a[0]+'" data-f="ag'+a[0]+'"'+(UI.fx?' disabled':'')+'>'+ic('replay')+'<span>'+esc(s.id==='turn'?a[1]:'다시 보기')+'</span></button>').join('')+'</div>'}
function gPart(n,t,st,body){return '<li class="lb-gp lb-'+st+'"'+(st==='wait'?' inert aria-disabled="true"':'')+'><div class="lb-gh"><i>'+(st==='ok'?ic('check'):n)+'</i><b>'+t+'</b></div>'+(body?'<div class="lb-gb">'+body+'</div>':'')+'</li>'}
function actBtns(s,cellsOnly){const A=actsOf(s),cells=A.filter(a=>a.cell),rest=cellsOnly?[]:A.filter(a=>!a.cell&&!a.hide);let h='';
 const seq=cellsOnly?[]:A.filter(a=>a.hide!=null);if(seq.length)h+='<ol class="lb-seq" aria-label="차례">'+seq.map((a,i)=>'<li class="'+(a.pressed?'lb-d':!a.hide?'lb-n':'')+'">'+(a.pressed?ic('check'):'<b>'+(i+1)+'</b>')+'<span>'+esc(a.label.replace(/^\d\/\d · /,''))+'</span></li>').join('')+'</ol>';
 if(rest.length)h+='<div class="lb-acts">'+rest.map(a=>'<button type="button" class="lb-act'+(a.sub?' lb-act2':'')+(UI.attn&&!a.dis&&!a.sub?' lb-attn':'')+'" data-act="x" data-x="'+a.id+'" data-f="x'+a.id+'"'+(a.pressed!=null?' aria-pressed="'+!!a.pressed+'"':'')+(a.dis?' disabled':'')+'>'+ic(a.icon||'hand')+'<span>'+esc(a.label)+'</span></button>').join('')+'</div>';
 const grps=[];cells.forEach(a=>{let g=grps.find(x=>x.n===a.grp);if(!g)grps.push(g={n:a.grp,c:[]});g.c.push(a)});
 grps.forEach(G=>{const n=G.c.length,mini=cellsOnly&&G.c.every(a=>a.seen&&a.label.length<=3),cols=mini?n:G.c.some(a=>a.label.length>6)?(n>2?2:n):n===8||n===4?4:n>4?3:n;
  /* 모두 본 뒤(기록하는 동안)에는 시간 칸을 한 줄로 작게 — 기록 칸이 카드 안에 들어가게 */
  h+='<div class="lb-cellrow'+(mini?' lb-cellmini':'')+'" role="group" aria-label="'+esc(G.n)+'"><span class="lb-cl">'+esc(G.n)+(mini?' · 다시 볼 때 눌러요':'')+'</span><div style="grid-template-columns:repeat('+cols+',minmax(0,1fr))">'+G.c.map(a=>'<button type="button" class="lb-cellb'+(a.label.length>6?' lb-cellw':'')+(UI.attn&&!a.dis?' lb-attn':'')+(a.seen?' lb-seen':'')+'" data-act="x" data-x="'+a.id+'" data-f="x'+a.id+'" aria-pressed="'+!!a.pressed+'"'+(a.dis?' disabled':'')+' aria-label="'+esc(G.n+' '+a.label)+(a.seen?' (해 봤어요)':'')+'">'+(a.seen&&!mini?ic('check'):'')+'<span>'+esc(a.label)+'</span></button>').join('')+'</div></div>'});
 return h}
function cWrong(v,r,i){return !!(r.clast&&r.bl[i]&&r.bl[i]===r.clast[i]&&r.bl[i]!==v.ans[i])}
function cChanged(r){return !r.clast||r.bl.some((w,i)=>w!==r.clast[i])}
function frameHTML(v,bl,mode){const r=R();let t=esc(v.frame);
 return t.replace(/\{(\d)\}/g,(m,i)=>{i=+i;const w=bl[i]||'';
  if(mode==='edit'){const st=w?' lb-fill':'';const f=UI.focus===i?' lb-focus':'';const wr=cWrong(v,r,i)?' lb-wrong':'';
   return '<button type="button" class="lb-blank'+st+f+wr+'" data-f="b'+i+'" data-blank="'+i+'" aria-label="빈칸 '+(i+1)+(w?': '+w:': 비어 있음')+(wr?', 다시 생각해 봐요':'')+'">'+(w?esc(w):'&#8203;')+'</button>'}
  return w?'<mark>'+esc(w)+'</mark>':'<span class="lb-sh-gap">______</span>'})}
/* 결론 쓰기: 왼쪽 그림 자리에 내 예상과 내 기록을 크게(카드에 몰아 넣으면 글자가 작아졌음) */
function recLines(k){const r=R(),R0=ROWS[k],x=r.rec[k]||{};if(!x.ok)return '—';
 if(R0.pic)return '<span class="lb-recmoon">'+moonIcon(+k.slice(1))+esc(R0.sum)+'</span>';if(R0.t==='sel')return fOf(k).map((f,i)=>'<span>'+esc(f.o[x.f[i]])+'</span>').join('');
 if(R0.t==='num')return '<span>'+esc(x.v+' '+R0.u)+'</span>';if(R0.t==='tap')return '<span>'+esc(R0.v)+'</span>';
 const w=R0.f.map((f,i)=>(x.t&&x.t[i])?'<span><b>'+esc(f.l)+'</b> '+esc(x.t[i])+'</span>':'').filter(Boolean);return w.length?w.join(''):'<span>(쓰지 않았어요)</span>'}
function recPanel(){const v=V(),r=R();let h='<div class="lb-recpanel" tabindex="0" aria-label="내 예상과 내 기록">';
 h+='<section><h2>'+ic('clip')+'내 기록</h2><table class="lb-rtbl"><tbody>'+v.rows.map(k=>'<tr><th scope="row">'+esc(ROWS[k].n)+'</th><td>'+recLines(k)+'</td></tr>').join('')+'</tbody></table></section>';
 if(r.pred.length)h+='<section class="lb-rpred"><h2>'+ic('why')+'내 예상</h2><ul>'+v.pred.map((q,j)=>'<li>'+esc(q.q)+' <b>'+(r.pred[j]!=null?esc(q.o[r.pred[j]]):'(고르지 않았어요)')+'</b></li>').join('')+'</ul></section>';
 return h+'</div>'}
function conclCard(){const v=V(),r=R();let h='<p class="lb-hint2">'+(narrow()?'위의':'오른쪽')+' 내 기록을 보고 빈칸을 채워요.</p>';
 h+='<p class="lb-frame">'+frameHTML(v,r.bl,'edit')+'</p><div class="lb-chips" role="group" aria-label="낱말 카드">'+v.chips.map((c,i)=>'<button type="button" class="lb-chip" data-f="c'+i+'" data-chip="'+i+'">'+esc(c)+'</button>').join('')+'</div>';
 const all=r.bl.length&&r.bl.every(x=>x);
 if(!r.cmp)h+='<button type="button" class="lb-act" data-act="cmp" data-f="doit"'+(all&&cChanged(r)?'':' disabled')+'>'+ic('flask')+'<span>기록과 견주기</span></button>';
 if(r.cmp)h+='<div class="lb-cmp" role="status"><b>'+ic('flask')+esc(v.bookLabel)+'</b>'+esc(v.book)+'</div><div class="lb-msg lb-good">'+ic('check')+'<span>내 결론이 기록과 맞아요.</span></div>';
 else if(r.clast&&!cChanged(r)){const wr=r.bl.map((w,i)=>i).filter(i=>cWrong(v,r,i));h+='<div class="lb-msg lb-try" role="status">'+ic('info')+'<span>빨간 빈칸을 기록과 다시 견줘요.'+(r.ctry>=2&&wr.length?' '+wr.map(i=>esc(v.hint[i])).join(' '):'')+'</span></div>'}
 return cardHead('결론 쓰기','빈칸을 누르고 낱말 카드를 골라요')+wrapB(h)}
/* ───────── 결과 한 장 ───────── */
function sheetTable(v,r){const cell=k=>rowDone(k)?esc(rowSum(k)):'—';
 let h='<table class="lb-tbl"><caption class="lb-sr">관찰 기록</caption><thead><tr><th scope="col">무엇을</th><th scope="col">내 기록</th></tr></thead><tbody>';
 v.rows.filter(k=>!ROWS[k].pic).forEach(k=>{h+='<tr><th scope="row">'+esc(ROWS[k].n)+'</th><td>'+cell(k)+'</td></tr>'});
 return h+'</tbody></table>'}
/* 실험 2: 날마다 고른 달 */
function moonRow(v){return '<section class="lb-sh-sec lb-sh-moons"><h3><i></i>날마다 기록한 달</h3><div>'+DAYS.map(d=>{const ok=rowDone('p'+d);return '<figure>'+(ok?moonIcon(d):'<svg class="lb-moonic" viewBox="-26 -26 52 52" aria-hidden="true"><rect x="-26" y="-26" width="52" height="52" rx="9" fill="none" stroke="#C9CFD4" stroke-width="1.5"/></svg>')+'<figcaption>'+esc(d>30?'다음 달 4일':dayT(d))+(ok&&NAME[d]?'<b>'+NAME[d]+'</b>':'')+'</figcaption></figure>'}).join('')+'</div></section>'}
function sheetHTML(){const v=V(),r=R();const done=v.steps.map(id=>stepDef(v,id)).filter(s=>(s.k==='scene'||s.k==='meas')&&s.id!=='tools');
 const today=new Date();const ds=today.getFullYear()+'. '+(today.getMonth()+1)+'. '+today.getDate()+'.';
 const stepT=s=>s.t;
 let h='<article class="lb-sheet lb-sh-e'+v.no+'" id="lbSheet" aria-label="실험 결과 한 장"><div class="lb-sh-in"><header class="lb-sh-h"><div><h2>실험 결과 한 장 · '+esc(v.title)+'</h2><span>탐구 실험관 · 4학년 2학기 과학 · 1. 밤하늘 관찰 · '+ds+'</span></div><div class="lb-sh-name">이름 <u>'+(esc(DB.name)||'&nbsp;')+'</u></div></header><div class="lb-sh-grid"><div class="lb-sh-col">';
 h+='<section class="lb-sh-sec"><h3><i></i>실험 문제</h3><p><b>'+esc(v.q)+'</b></p>'+'</section>';
 h+='<section class="lb-sh-sec lb-sh-po"><h3><i></i>실험한 차례</h3><div class="lb-sh-steps">'+done.map((s,i)=>'<div><b>'+(i+1)+'.</b> '+esc(stepT(s))+'</div>').join('')+'</div></section>';
 h+='<section class="lb-sh-sec"><h3><i></i>내 예상</h3><p>'+v.pred.map((q,j)=>(v.pred.length>1?esc(q.q)+' ':'')+(r.pred[j]!=null?esc(q.o[r.pred[j]]):'(고르지 않았어요)')).join('<br>')+(r.why?'<br>까닭: '+esc(r.why):'')+'</p></section>';
 h+='</div><div class="lb-sh-col"><section class="lb-sh-sec"><h3><i></i>관찰 기록</h3>'+sheetTable(v,r)+'</section>';
 h+='<section class="lb-sh-sec"><h3><i></i>내 결론</h3><div class="lb-sh-box"><p class="lb-sh-concl">'+frameHTML(v,r.bl,'sheet')+'</p>'+(r.cmp?'<p class="lb-sh-book">'+esc(v.bookLabel)+': '+esc(v.book)+'</p>':'')+'</div></section>';
 h+='</div></div>'+(v.no===2?moonRow(v):'')+picsHTML(snapList(v,r))+'<section class="lb-sh-sec lb-sh-po lb-sh-fill"><h3><i></i>새로 알게 된 것 · 더 알고 싶은 것</h3><div class="lb-sh-lines">'+'<div class="lb-ln"></div>'.repeat(9)+'</div></section>';
 h+='<footer class="lb-sh-f"><span>아주 단순하게 만든 모형으로 본 결과예요. 맑은 날 밤에 보호자와 함께 직접 관찰해 봐요.</span><span>만든 사람: 초등교사 홍지희</span></footer></div></article>';
 return h}
const LABNAME='g4sky';
function snapsOf(v,r){const L=[],no=v.no,S=(g,vb,cap)=>L.push([S3.sheet(no,cap)||svg(g,cap,vb),cap]);const ok=k=>rowDone(k);
 if(no===1){if(ok('m1'))S(ringArt({}),'200 20 560 500','크게 본 달');if(ok('m3'))S(holesArt({}),'60 20 850 500','더 크게 본 달의 표면');L.push(['<svg viewBox="0 0 300 200" role="img" aria-label="달을 그릴 자리"><circle cx="150" cy="100" r="88" fill="none" stroke="#6B7686" stroke-width="2" stroke-dasharray="6 5"/></svg>','연필로 그린 달(직접 그려요)'])}
 if(no===2){}
 if(no===3){const o={dip:7,cas:5,a:0,tags:ok('k6'),umi:ok('k6'),found:ok('k6')?'np':''};if(ok('k1')&&ok('k3'))S(bgTop()+skyArt(o),VBT,'9월 15일 밤 9시의 북쪽 하늘');if(ok('k5'))S(bgTop()+skyArt({dip:7,cas:5,a:45,trail:45}),VBT,'세 시간 뒤의 북쪽 하늘')}
 if(no===4&&ok('h1'))S(bgTop()+plateArt({dl:1,cl:1,bd:6,x2:ok('h2'),cd:ok('h2')?6:0,mk:ok('h3'),tags:1}),'40 0 880 530','선을 그어 북극성을 찾은 투영판');
 return L}
/* ───────── 결과 한 장: 관찰 그림 · 이미지로 복사/저장 ───────── */
function picsHTML(list){if(!list||!list.length)return '';
 return '<section class="lb-sh-sec lb-sh-picsec"><h3><i></i>관찰 그림</h3><div class="lb-sh-pics" style="--n:'+list.length+'">'+list.map(p=>'<figure class="lb-sh-pic">'+p[0]+'<figcaption>'+esc(p[1])+'</figcaption></figure>').join('')+'</div></section>'}
function snapList(v,r){const n0=NAR,l0=LEG;NAR=true;LEG=[];let L=[];try{L=snapsOf(v,r)}catch(e){L=[]}NAR=n0;LEG=l0;return L}
const SH_SKIP=/^(animation|transition|will-change|cursor|caret|scroll|overscroll|touch-action|user-select|-webkit-user|pointer-events|view-transition|content-visibility|contain-intrinsic)/;
function shInline(src,dst){const cs=getComputedStyle(src);let t='';
 if(src instanceof SVGElement){if(src.tagName.toLowerCase()==='svg'&&src.parentNode&&!(src.parentNode instanceof SVGElement)){for(const p of ['width','height','display','margin','vertical-align','max-width','max-height','box-sizing'])t+=p+':'+cs.getPropertyValue(p)+';'}
  for(const p of ['fill','fill-opacity','stroke','stroke-width','stroke-opacity','stroke-dasharray','stroke-linecap','stroke-linejoin','opacity','font-size','font-weight','font-family','text-anchor','dominant-baseline','paint-order','visibility','display','color'])t+=p+':'+cs.getPropertyValue(p)+';'}
 else{for(let i=0;i<cs.length;i++){const p=cs[i];if(SH_SKIP.test(p))continue;t+=p+':'+cs.getPropertyValue(p)+';'}}
 t+='animation:none;transition:none;';dst.setAttribute('style',t);dst.removeAttribute('class');
 for(let i=0;i<src.children.length;i++)if(dst.children[i])shInline(src.children[i],dst.children[i])}
function sheetBlob(){return new Promise((ok,no)=>{const box=document.createElement('div');box.className='lb-shimg';box.setAttribute('aria-hidden','true');
 box.innerHTML=sheetHTML().replace('id="lbSheet"','');document.body.appendChild(box);
 const run=()=>{try{const el=box.firstElementChild;const w=Math.ceil(el.offsetWidth),h=Math.ceil(el.offsetHeight);const cl=el.cloneNode(true);const hi=[...el.querySelectorAll('.lb-sh-sec h3 i')],ci=[...cl.querySelectorAll('.lb-sh-sec h3 i')];let nn=0;hi.forEach((e,i)=>{if(e.getClientRects().length)ci[i].textContent=++nn});shInline(el,cl);
  cl.style.margin='0';const xml=new XMLSerializer().serializeToString(cl);
  const sv='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'"><foreignObject x="0" y="0" width="'+w+'" height="'+h+'">'+xml+'</foreignObject></svg>';
  box.remove();const img=new Image();img.onload=()=>{try{const k=2,c=document.createElement('canvas');c.width=w*k;c.height=h*k;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.scale(k,k);x.drawImage(img,0,0);c.toBlob(b=>b?ok(b):no(new Error('blob')),'image/png')}catch(e){no(e)}};img.onerror=()=>no(new Error('img'));
  img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(sv)}catch(e){box.remove();no(e)}};
 (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(()=>requestAnimationFrame(()=>requestAnimationFrame(run)))})}
function imgName(){const d=new Date(),p=n=>String(n).padStart(2,'0');return 'lab-'+LABNAME+'-'+DB.cur+'-'+d.getFullYear()+p(d.getMonth()+1)+p(d.getDate())+'.png'}
function saveImg(blob){const go=b=>{const u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=imgName();document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)};
 return (blob?Promise.resolve(blob):sheetBlob()).then(go)}
function copyImg(){const p=sheetBlob();
 if(!(navigator.clipboard&&navigator.clipboard.write&&window.ClipboardItem)){p.then(b=>saveImg(b)).then(()=>flash('이 브라우저는 이미지 복사를 못 해서 파일로 저장했어요.','info'),()=>flash('이미지를 만들지 못했어요. 인쇄하기를 써 주세요.','info'));return}
 let it;try{it=new ClipboardItem({'image/png':p})}catch(e){it=null}
 (it?navigator.clipboard.write([it]):p.then(b=>navigator.clipboard.write([new ClipboardItem({'image/png':b})])))
  .then(()=>flash('결과 한 장을 이미지로 복사했어요. 붙여 넣기 하면 돼요.','info'))
  .catch(()=>p.then(b=>saveImg(b)).then(()=>flash('복사가 안 되어 이미지 파일로 저장했어요.','info'),()=>flash('이미지를 만들지 못했어요. 인쇄하기를 써 주세요.','info')))}
function sheetBody(){return '<div class="lb-sheetwrap"><div class="lb-sheetside"><div class="lb-sideinfo"><label class="lb-label" for="lbName" style="margin:0">이름</label><input id="lbName" class="lb-input" maxlength="12" autocomplete="off" placeholder="이름을 써요" value="'+esc(DB.name)+'"><span>이름은 이 기기에만 저장돼요.</span></div>'+
 '<button type="button" class="lb-btn" data-act="print" data-f="print">'+ic('print')+'인쇄하기</button><button type="button" class="lb-btn" data-act="copyimg" data-f="copyimg">'+ic('copy')+'이미지로 복사</button><button type="button" class="lb-btn" data-act="saveimg" data-f="saveimg">'+ic('image')+'이미지로 저장</button><div class="lb-sideinfo"><span><b>A4 한 장</b>으로 인쇄돼요. 공책에 붙여도 좋아요.</span><span>실제 실험 결과와 견주어 봐요.</span></div></div>'+sheetHTML()+'</div>'}

/* ───────── 그리기 ───────── */
function set(el,h){if(!el||el._h===h)return false;const a=document.activeElement,f=a&&el.contains(a)&&a.dataset?a.dataset.f:null;const sel=a&&a.tagName==='INPUT'?[a.selectionStart,a.selectionEnd]:null;el.innerHTML=h;el._h=h;if(f){const n=el.querySelector('[data-f="'+f+'"]');if(n&&!n.disabled){n.focus({preventScroll:true});if(sel&&n.setSelectionRange)try{n.setSelectionRange(sel[0],sel[1])}catch(e){}}}return true}
function render(){const H=document.documentElement;H.classList.toggle('lb-big',!!DB.ui.big);
 $('#lbOpenMi').setAttribute('aria-pressed',!!DB.ui.open);$('#lbBigMi').setAttribute('aria-pressed',!!DB.ui.big);
 const main=$('#lbMain');
 if(!DB.cur||!EXPS[DB.cur]){H.classList.remove('lb-inrun');$('#lbSub').textContent='4학년 2학기 과학 · 1단원 밤하늘 관찰';$('#lbChoose').hidden=true;$('#lbClearMi').hidden=true;
  if(main.dataset.mode!=='home'){main.dataset.mode='home';main.className='lb-homewrap';main.innerHTML='';main._h=null}
  set(main,homeHTML());return}
 H.classList.add('lb-inrun');const v=V(),r=R(),s=curStep();
 $('#lbSub').textContent='실험 '+v.no+' · '+v.name;$('#lbChoose').hidden=false;$('#lbClearMi').hidden=false;
 if(main.dataset.mode!=='run'){main.dataset.mode='run';main.className='lb-run';main._h=null;
  main.innerHTML='<nav class="lb-rail" id="lbRail" aria-label="실험 과정"></nav><section class="lb-stage" aria-labelledby="lbH1"><div class="lb-head" id="lbHead"></div><div class="lb-body" id="lbBody"></div><div class="lb-foot" id="lbFoot"></div></section>'}
 set($('#lbRail'),railHTML());$('#lbRail').classList.toggle('lb-open',UI.rail);
 set($('#lbHead'),'<div><div class="lb-kick"><em>'+(r.step+1)+'단계</em>'+GROUPS[s.g]+(s.k==='more'?' · 건너뛰어도 돼요':'')+'</div><h1 id="lbH1" tabindex="-1">'+esc(s.t)+'</h1></div>'+(s.k==='sheet'?'':'<button class="lb-say" type="button" data-act="say" data-f="say" aria-pressed="'+UI.speaking+'">'+ic('speak')+'<span>'+(UI.speaking?'멈추기':'읽어 주기')+'</span></button>'));
 const body=$('#lbBody');
 if(s.k==='sheet'){if(body.dataset.k!=='sheet'){body.dataset.k='sheet';body._h=null}set(body,sheetBody())}
 else if(s.k==='intro'){if(body.dataset.k!=='intro'){body.dataset.k='intro';body._h=null}set(body,introBody())}
 else{if(body.dataset.k!=='main'){body.dataset.k='main';body._h=null;body.innerHTML='<div class="lb-col"><div class="lb-scene" id="lbScene"></div><div class="lb-leg" id="lbLeg"></div><div class="lb-notes" id="lbNotes"></div></div><aside class="lb-card" id="lbCard" tabindex="-1" aria-label="기록 카드"></aside>';body._h='x'}
  renderScene();set($('#lbNotes'),notesHTML(s));
  const card=$('#lbCard');const ch=s.k==='pred'?predCard():(s.k==='meas'||s.k==='scene')?taskCard(s):s.k==='concl'?conclCard():'';card.hidden=!ch;set(card,ch)}
 set($('#lbFoot'),footHTML(v,r,s));
 fitAll();clearTimeout(render.ft);render.ft=setTimeout(fitAll,350)}
function fitBox(box,inner,min){if(!box||!inner)return;inner.style.zoom='';if(narrow()||!box.clientHeight)return;if(box.scrollHeight<=box.clientHeight+1)return;let z=Math.max(min,box.clientHeight/box.scrollHeight);inner.style.zoom=z.toFixed(3);let n=0;while(box.scrollHeight>box.clientHeight+1&&z>min&&n++<12){z=Math.max(min,z-.02);inner.style.zoom=z.toFixed(3)}}
function fitAll(){fitBox($('#lbCard .lb-card-b'),$('#lbCard .lb-fit'),.76);fitBox($('#lbRail'),$('#lbRail .lb-rwrap'),.7);fitBox($('#lbSheet'),$('#lbSheet .lb-sh-in'),.56)}
function renderScene(){const r=R(),s=curStep(),el=$('#lbScene');if(!el)return;NAR=narrow();LEG=[];
 let over='';
 if(UI.toast)over+='<div class="lb-toast '+(UI.toastK==='info'?'lb-toast3':'lb-toast2')+'" role="status">'+esc(UI.toast)+'</div>';
 const sv=sceneSVG();NAR=false;set(el,over+sv);S3.sync();
 const lg=$('#lbLeg');if(lg)lg.classList.toggle('lb-legrec',s.k==='concl');if(lg)set(lg,s.k==='concl'?recPanel():LEG.length?LEG.map(x=>'<span class="lb-lg">'+esc(x[1])+'</span>').join(''):'')}
function notesHTML(s){if(!s.why&&!s.care)return '';const hideWhy=s.k==='more'&&R().more.a==null;let h=hideWhy?'<div class="lb-note lb-know">'+ic('info')+'<div><b>알아 두어요</b>먼저 해 보고 골라요.</div></div>':'<div class="lb-note lb-why">'+ic('why')+'<div><b>왜 그렇게 할까요?</b>'+esc(s.why)+'</div></div>';
 if(s.care)h+=s.care[0]==='care'?'<div class="lb-note lb-care">'+ic('care')+'<div><b>조심해요</b>'+esc(s.care[1])+'</div></div>':'<div class="lb-note lb-know">'+ic('info')+'<div><b>알아 두어요</b>'+esc(s.care[1])+'</div></div>';
 return h}
function stepName(s){return !R().planOk&&s.n0&&V().plan?s.n0:s.n}
function railHTML(){const v=V(),r=R(),N=v.steps.length;let h='<div class="lb-mtop"><b>'+(r.step+1)+'/'+N+' · '+esc(stepName(stepOf(r.step)))+'</b><span class="lb-mbar" aria-hidden="true">'+v.steps.map((x,i)=>'<i class="'+(i<=r.step?'lb-d':'')+'"></i>').join('')+'</span><button type="button" class="lb-mlist" data-act="rail" data-f="mlist" aria-expanded="'+UI.rail+'">'+ic('list')+'단계 목록</button></div>';
 {const m=GROUPS.map((t,q)=>{const L=v.steps.map((id,i)=>i).filter(i=>stepOf(i).g===q);return L.length?'<span class="lb-mg'+(stepOf(r.step).g===q?' lb-now':'')+'">'+t+'<span aria-hidden="true">'+L.map(i=>'<i class="'+(i===r.step?'lb-n':i<r.step||isDone(i)&&canGo(i)?'lb-d':'')+'"></i>').join('')+'</span></span>':''}).join('');h=h.replace('<div class="lb-mtop">','<div class="lb-mtop"><span class="lb-mex">실험 '+v.no+'</span>'+m)}
 h+='<div class="lb-rwrap"><p class="lb-rk">실험 '+v.no+'</p><h2>'+esc(v.name)+'</h2><div class="lb-rlist">';
 let g=-1;v.steps.forEach((id,i)=>{const s=stepOf(i);if(s.g!==g){g=s.g;h+='<div class="lb-grp">'+GROUPS[g]+'</div>'}
  const done=isDone(i)&&i!==r.step&&(s.k!=='more'||r.max>i),now=i===r.step,ok=canGo(i);
  h+='<button type="button" class="lb-rs'+(now?' lb-now':done?' lb-done':'')+'" data-go="'+i+'" data-f="g'+i+'"'+(now?' aria-current="step"':'')+(ok?'':' disabled')+'><i>'+(done?ic('check'):i+1)+'</i>'+esc(stepName(s))+(s.k==='more'?'<small>선택</small>':'')+'<span class="lb-sr">'+(done?' (끝냄)':now?' (지금 단계)':ok?'':' (아직)')+'</span></button>'});
 h+='</div><div class="lb-rail-note"><p>아주 단순하게 만든 모형이에요. 실제로는 결과가 조금 다를 수 있어요.</p><p>만든 사람: 초등교사 홍지희</p></div></div>';
 return h}
/* 이 단계의 행동 단추 */
function actsOf(s){const A=[],busy=!!UI.fx;if(!s.acts||s.free)return A;const c=R().st['q_'+s.id]||0,n=s.acts.length,lk=s.lock&&c>0&&!rowDone(s.rows[c-1]);
 s.acts.forEach((a,i)=>A.push({id:a[0],label:(n>1?(i+1)+'/'+n+' · ':'')+a[1],dis:busy||i!==c||!!lk,pressed:i<c,hide:i!==Math.min(c,n-1)}));return A}
/* 아래 막대: 이전 · 진행 · 이어서 */
function footHTML(v,r,s){const N=v.steps.length;
 let h='<button type="button" class="lb-btn" data-act="prev" data-f="prev"'+(r.step===0?' disabled':'')+'>'+ic('left')+'이전</button>';
 h+='<div class="lb-fmid"><span class="lb-pgn">'+(r.step+1)+' / '+N+'</span><span class="lb-prog" aria-hidden="true">'+v.steps.map((x,i)=>'<i class="'+(i<r.step?'lb-d':i===r.step?'lb-n':'')+'"></i>').join('')+'</span></div>';
 let pri='이어서',priOn=canNext(),priAct='next';if(s.k==='sheet'){pri='실험 고르기로';priOn=true;priAct='home'}
 return h+'<button type="button" class="lb-btn lb-pri'+(priOn&&priAct==='next'?' lb-go':'')+'" data-act="'+priAct+'" data-f="pri"'+(priOn?'':' disabled')+'>'+esc(pri)+ic('right')+'</button>'}

/* ───────── 오늘의 실험: 탐구 문제 · 이렇게 해요 · 이것을 살펴봐요 (결과는 보여 주지 않음) ───────── */
function introPic(no,k){const p3=S3.intro(no,k);if(p3)return p3;const n0=NAR,l0=LEG;NAR=true;LEG=[];let g='',vb='0 0 960 540';
 if(k==='far'){g=bgTop()+'<g transform="translate(480 270) scale(4.6)">'+itemArt('pad')+'</g>';vb='150 30 660 480'}
 if(k==='ring'){g=night('#05070D','#0B1120')+'<circle cx="480" cy="270" r="200" fill="#3A4152"/><circle cx="400" cy="220" r="34" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="10 7"/><circle cx="560" cy="330" r="34" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="10 7"/>';vb='200 30 560 480'}
 if(k==='hole'){g=night('#05070D','#0B1120')+'<circle cx="430" cy="270" r="170" fill="#3A4152"/><circle cx="560" cy="250" r="95" fill="rgba(234,246,251,.25)" stroke="#C9D0D6" stroke-width="14"/><path d="M628 322 L720 420" stroke="#B5522F" stroke-width="24" stroke-linecap="round"/>';vb='180 30 620 480'}
 if(k==='draw'&&no===1){g=bgTop()+'<g transform="translate(480 270) scale(4.6)">'+itemArt('art')+'</g>';vb='150 30 660 480'}
 if(k==='spot'){g=spotArt({lamp:no===3});vb='60 60 840 470'}
 if(k==='first'){g=nightArt({d:null})+'<rect x="352" y="90" width="256" height="150" rx="10" fill="#FFFDF8" stroke="#B99E6E" stroke-width="3"/><text x="480" y="150" text-anchor="middle" font-size="34" font-weight="800" fill="#1F2836">음력 4일</text><text x="480" y="205" text-anchor="middle" font-size="34" font-weight="800" fill="#1F2836">저녁 7시</text>';vb='160 20 640 500'}
 if(k==='days'||k==='paper'){g=bgTop()+reportArt({list:[]});vb='70 30 820 480'}
 if(k==='link'){g=bgTop()+skyArt({z:1.9,c:[-30,-12.5]});vb=VBT}
 if(k==='turn'){g=bgTop()+skyArt({txt:'시각 바꾸기'});vb=VBT}
 if(k==='find'){g=bgTop()+skyArt({});vb=VBT}
 if(no===4){g=bgTop()+plateArt({dl:k!=='draw',cl:k!=='draw',bd:k==='two'?1:0,x2:k==='mid'});vb='40 0 880 530'}
 const s=svg(g,'',vb).replace(' role="img" aria-label=""',' aria-hidden="true"');NAR=n0;LEG=l0;return s}
function introBody(){const v=V();
 return '<div class="lb-intro"><div class="lb-iq"><span class="lb-itag">'+ic('flask')+'탐구 문제</span><p>'+esc(v.q)+'</p></div>'+
 '<section class="lb-isec" aria-labelledby="lbIh1"><h2 id="lbIh1">'+ic('hand')+'이렇게 해요</h2><ol class="lb-isteps">'+v.how.map((x,i)=>'<li><div class="lb-ipic">'+introPic(v.no,x[0])+'</div><p><b>'+(i+1)+'</b><span>'+esc(x[1])+'</span></p></li>').join('')+'</ol></section>'+
 '<section class="lb-isec lb-ilook" aria-labelledby="lbIh2"><h2 id="lbIh2">'+ic('eye')+'이것을 살펴봐요</h2><ul>'+v.look.map(t=>'<li>'+ic('check')+'<span>'+esc(t)+'</span></li>').join('')+'</ul></section></div>'}
function homeArt(no){const p3=S3.home(no,'실험 '+no+' 처음 모습');if(p3)return p3;NAR=true;LEG=[];let g,vb;
 if(no===1){g=night('#101B3A','#41507E')+moonArt(480,190,60,180)+hills(330,'#0C1626')+hills(370,'#070D18');vb='120 60 720 330'}
 if(no===2){g=nightArt({d:null});vb='120 240 720 300'}
 if(no===3){g=bgTop()+skyArt({});vb='60 60 840 400'}
 if(no===4){g=bgTop()+plateArt({});vb='40 80 880 370'}
 const s=svg(g,'실험 '+no+' 처음 모습',vb);NAR=false;LEG=[];return s}
function homeHTML(){const card=k=>{const v=EXPS[k],r=DB.runs[k];const st=r?(r.fin?'끝냄 · 결과 보기':(r.step+1)+'단계부터 이어서'):'실험 시작하기';
 return '<section class="lb-exc" aria-labelledby="lbE'+v.no+'"><div class="lb-exc-art">'+homeArt(v.no)+'</div><div class="lb-exc-b"><h2 id="lbE'+v.no+'"><em>실험 '+v.no+'</em>'+esc(v.name)+'</h2><p class="lb-exp">'+esc(v.sub)+'</p><button type="button" class="lb-pickb" data-pick="'+k+'" data-f="k'+k+'"><i>'+ic(['','moon','cal','star','grid'][v.no])+'</i><span><b>'+st+'</b><span>'+(v.no===4?'같은 주제 다른 탐구':'교과서 탐구 활동')+'</span></span>'+(r&&r.fin?'<small>'+ic('check')+'</small>':'')+'</button></div></section>'};
 return '<div class="lb-home"><div class="lb-home-h"><div class="lb-kick"><em>4학년 2학기 과학</em>1. 밤하늘 관찰</div><h1>무엇을 관찰할까요?</h1><p>한 단계씩 직접 해 보고, 내 눈으로 본 것을 기록해요.</p></div>'+
 '<div class="lb-ex">'+['e1','e2','e3','e4'].map(card).join('')+'</div>'+
 '<p class="lb-model">'+ic('info')+'<span>아주 단순하게 만든 모형이에요. 북쪽 하늘의 밝은 별은 9월 15일 밤 9시에 보이는 자리대로 놓았어요. 이 실험관에서 정한 것도 있어요. 달의 모양은 날마다 똑같은 만큼씩 바뀌어 30일 만에 처음 모양이 돼요. 음력 19일·23일·27일에 달을 보는 시각, 달의 작은 구덩이와 뒤쪽 모습, 흐린 별의 자리도 정한 것이에요. 실험 4의 자와 예상하기는 더한 것이에요. 맑은 날 밤에 보호자와 함께 진짜 하늘도 관찰해 봐요.</span></p></div>'}
/* ───────── 동작 ───────── */
function fx(id,ms,after){UI.toast='';UI.fx={id,n:++UI.nonce,ms};render();later(()=>{UI.fx=null;if(after)after();save();render()},ms)}
function doAnim(id,ms){const r0=R();if(r0&&idxOf('pred')>=0&&r0.step>idxOf('pred'))r0.obs=1;fx(id,ms,()=>{const r=R();if(r)r.done[id]=true;const p=$('#lbFoot [data-act="next"]');if(p&&!p.disabled)p.focus({preventScroll:true})})}
function act(a,el){const v=V(),r=R();
 if(a==='prev'){if(r.step>0)go(r.step-1);return}
 if(a==='next'){if(canNext())go(r.step+1);return}
 if(a==='home'){DB.cur=null;resetUI();save();render();scrollTo(0,0);return}
 if(a==='doit'){const s=curStep();if(UI.fx)return;doAnim(s.id,s.dur||1500);return}
 if(a==='pick'){const s=curStep(),o=s.opts[+el.dataset.i];if(UI.fx||!o)return;if(o.bad){flash(o.bad);return}doAnim(s.id,s.dur||1500);return}
 if(a==='replay'){const s=curStep();doAnim(s.id,s.dur||1500);return}
 if(a==='x'){doX(el.dataset.x);return}
 if(a==='trial'){trial(el.dataset.row);return}
 if(a==='rowrec'){rowRec(el.dataset.row);return}
 if(a==='cmp'){if(!r.bl.every(x=>x)||!cChanged(r))return;if(r.bl.every((w,i)=>w===v.ans[i])){r.cmp=true;r.clast=r.bl.slice()}else{r.ctry=(r.ctry||0)+1;r.clast=r.bl.slice()}save();render();return}
 if(a==='copyimg'){copyImg();return}if(a==='saveimg'){saveImg().catch(()=>flash('이미지를 만들지 못했어요. 인쇄하기를 써 주세요.','info'));return}if(a==='print'){window.print();return}
 if(a==='say'){toggleSay();return}
 if(a==='rail'){UI.rail=!UI.rail;render();return}
 if(a==='thelp'){tapHelp();return}
 if(a==='again'){const s=curStep(),x=s.acts.find(q=>q[0]===el.dataset.x);if(UI.fx||!x)return;fx(x[0],x[2]);return}}
/* 실험 단계의 행동: 차례대로 */
function doX(id){const r=R(),s=curStep(),st=r.st;if(UI.fx||!s.acts)return;const i=s.acts.findIndex(a=>a[0]===id),key='q_'+s.id,c=st[key]||0;if(i<0)return;if(!s.free&&c!==i)return;
 r.act[s.id]=1;if(idxOf('pred')>=0&&r.step>idxOf('pred'))r.obs=1;UI.fb={};UI.tfb=null;UI.ring='';
 fx(id,s.acts[i][2],()=>{st[key]=Math.max(c,i+1);r.seen[id]=1})}
/* 그림에서 누르기 */
function tapped(id){const s=curStep(),r=R();if(!tapOn(s))return;const t=TAP[s.tap],L=tapL(s.tap);
 if(idxOf('pred')>=0&&r.step>idxOf('pred'))r.obs=1;r.act[s.id]=1;UI.ring='';UI.tfb=null;
 if(t.seq){const w=t.seq[L.length];
  if(id===w){L.push(id);if(t.row){r.rec[t.row]={ok:1,v:ROWS[t.row].v};UI.fb={};UI.fb[t.row]=[1,s.id==='pole'?'맞아요. 이 별이 북극성이에요. 작은곰자리에 있어요.':'맞아요. 북극성을 찾아 표시했어요.']}}
  else if(L.indexOf(id)>=0)UI.tfb=[0,'이미 이은 별이에요. 이어지지 않은 밝은 별을 찾아봐요.'];
  else if(s.id==='pole')UI.tfb=[0,'이 별은 시간이 지나면 자리가 바뀌어요. ‘별이 지나간 자리 보기’를 눌러 견줘 봐요.'];
  else if(s.id==='mark')UI.tfb=[0,'두 선의 끝에서 더 가까운 별이 있어요.'];
  else UI.tfb=[0,L.length?'방금 이은 별에서 더 가까운 밝은 별이 있어요. 다시 찾아봐요.':'초록색 동그라미가 있는 별에서 시작해요.']}
 else{const p=L.indexOf(id);if(p>=0){L.splice(p,1)}
  else if(t.hit.indexOf(id)<0)UI.tfb=[0,'여기는 밝은 회색으로 보여요. 둘레보다 짙은 곳을 찾아봐요.'];
  else{L.push(id);if(L.length<t.of)UI.tfb=[1,'잘 찾았어요.']}}
 save();render()}
function tapHelp(){const s=curStep();if(!tapOn(s))return;const t=TAP[s.tap],L=tapL(s.tap);UI.ring=t.seq?t.seq[L.length]:t.hit.find(k=>L.indexOf(k)<0);UI.tfb=[1,'초록색 동그라미를 봐요.'];render()}
/* 숫자 적기: 화면 숫자와 같은지만 알려 줌. 같은 값으로 다시 누르면 세지 않음 */
function tryKey(k,val){const r=R();if(r.last[k]===val)return -1;r.last[k]=val;r.tries[k]=(r.tries[k]||0)+1;return r.tries[k]}
function trial(row){const r=R(),R0=ROWS[row];if(!R0||R0.t!=='num'||!numOpen(row))return;const txt=String(UI.inp[row]||'').trim();
 if(!txt||!/^\d+(\.\d+)?$/.test(txt)){UI.fb[row]=[0,'숫자로 써요.'];render();return}
 if(txt===R0.v){r.rec[row]={ok:1,v:R0.v};UI.inp[row]='';UI.mq.hl=false;UI.attn=false;UI.fb={};UI.fb[row]=[1,R0.dec?'잘 읽고 적었어요.':'잘 적었어요.'];save();render();const p=$('#lbFoot [data-act="next"]:not(:disabled)');if(p&&isDone(r.step))p.focus({preventScroll:true});return}
 const t=tryKey(row+':t',txt);
 if(t===-1){UI.fb[row]=[0,'숫자가 그대로예요. 다시 봐요.'];render();return}
 UI.fb[row]=[0,R0.bad];
 save();render()}
function rowRec(row){const r=R(),R0=ROWS[row],D=UI.draft[row]||{};let ok,wrong=[],key;
 if(R0.t==='note'){if(!rowReady(row))return;r.rec[row]={ok:1,t:R0.f.map((f,j)=>String((D.t||[])[j]||'').trim())};UI.fb={};UI.fb[row]=[1,'살펴본 것을 기록했어요.'];save();render();const p=$('#lbFoot [data-act="next"]:not(:disabled)');if(p&&isDone(R().step))p.focus({preventScroll:true});return}
 if(R0.t==='sel'){if(!rowReady(row))return;const f=D.f||[];fOf(row).forEach((x,j)=>{if(f[j]!==x.ok)wrong.push(j)});ok=!wrong.length;key=(R0.crit?r.st[R0.crit]+':':'')+f.join(',')}
 if(ok){UI.attn=false;r.rec[row]=R0.t==='sel'?{ok:1,f:D.f.slice(),c:R0.crit?r.st[R0.crit]:undefined}:{ok:1,o:D.o.slice()};UI.fb={};UI.fb[row]=[1,R0.say||'잘 살펴보고 적었어요.'];UI.wrong[row]=[];save();render();const p=$('#lbFoot [data-act="next"]:not(:disabled)');if(p&&isDone(R().step))p.focus({preventScroll:true});return}
 const t=tryKey(row+':r',key);
 if(R0.pic){UI.fb[row]=[0,t===-1?'고른 달이 그대로예요. 하늘의 달을 다시 봐요.':t>=2?'밝은 쪽이 왼쪽인지 오른쪽인지, 얼마나 넓은지 하늘의 달과 견줘 봐요.':'하늘에서 본 달과 모양이 달라요. 밝은 쪽을 다시 봐요.'];render();return}
 if(t===-1){UI.fb[row]=[0,'고른 것이 그대로예요. 다시 살펴봐요.'];render();return}
 UI.wrong[row]=wrong;
 if(t>=2)UI.fb[row]=[0,'빨간 칸을 다시 봐요. 그림과 내 기록을 한 번 더 살펴봐요.'];
 else UI.fb[row]=[0,'빨간 칸을 다시 살펴보고 골라요.'];
 save();render()}

/* ───────── 읽어 주기 ───────── */
function sayText(){const v=V(),r=R(),s=curStep(),out=[endP(s.t)];
 if(s.k==='intro'){out.push('탐구 문제. '+endP(v.q),'이렇게 해요. '+v.how.map((x,i)=>(i+1)+'번, '+x[1]).join(' '),'이것을 살펴봐요. '+v.look.join(' '));return out.join(' ')}
 if(s.k==='pred')v.pred.forEach(q=>{if(v.pred.length>1)out.push(endP(q.q));out.push(q.o.map((t,i)=>(i+1)+'번, '+t).join(' '))});
 if(s.k==='meas'||s.k==='scene'){out.push(endP(hintOf(s).replace(/^[①②③] /,'')));if(s.look)out.push('살펴보기. '+endP(s.look))}
 if(s.k==='concl'){out.push(v.frame.replace(/\{(\d)\}/g,(m,i)=>r.bl[+i]||'빈칸'));out.push('낱말 카드: '+v.chips.join(', ')+'.')}
 if(s.why)out.push('왜 그렇게 할까요? '+endP(s.why));if(s.care)out.push((s.care[0]==='care'?'조심해요. ':'알아 두어요. ')+endP(s.care[1]));
 return out.join(' ')}
function pickVoice(){const ss=window.speechSynthesis;if(!ss)return null;const vs=ss.getVoices().filter(x=>/^ko/i.test(x.lang));if(!vs.length)return null;return vs.find(x=>/Natural|Online/i.test(x.name))||vs.find(x=>/Google/i.test(x.name))||vs[0]}
function toggleSay(){const ss=window.speechSynthesis;if(UI.speaking){stopSay();render();return}
 if(!ss||typeof SpeechSynthesisUtterance==='undefined'){flash('이 기기에서는 읽어 주기를 쓸 수 없어요.');return}
 try{const u=new SpeechSynthesisUtterance(sayText());u.lang='ko-KR';const vo=pickVoice();if(vo)u.voice=vo;u.rate=.95;u.onend=u.onerror=()=>{UI.speaking=false;render()};ss.cancel();ss.speak(u);UI.speaking=true;render()}catch(e){flash('이 기기에서는 읽어 주기를 쓸 수 없어요.')}}
function stopSay(){UI.speaking=false;try{window.speechSynthesis&&speechSynthesis.cancel()}catch(e){}}
let flashT=0;
function flash(t,kind){const f=$('#lbFlash');if(kind!=='info'&&DB.cur&&$('#lbScene')){UI.toast=t;UI.toastK=kind||'';renderScene();clearTimeout(flashT);flashT=setTimeout(()=>{UI.toast='';renderScene()},3200)}else if(f){f.textContent=t;f.hidden=false;clearTimeout(flashT);flashT=setTimeout(()=>{f.hidden=true},2600)}}

/* ───────── 선생님 메뉴: 1초 동안 누르기(키보드는 확인 창) ───────── */
function openMenu(o){UI.menu=o;$('#lbMenu').hidden=!o;$('#lbTeach').setAttribute('aria-expanded',o);if(o){const b=$('#lbMenu button:not([hidden])');if(b)b.focus()}}
(function(){const b=$('#lbTeach');let t=0,held=false;const stop=()=>{clearTimeout(t);b.classList.remove('lb-holding')};
 b.addEventListener('pointerdown',e=>{if(UI.menu)return;held=false;b.classList.add('lb-holding');t=setTimeout(()=>{held=true;b.classList.remove('lb-holding');openMenu(true)},1000)});
 ['pointerup','pointerleave','pointercancel'].forEach(n=>b.addEventListener(n,stop));b.addEventListener('contextmenu',e=>e.preventDefault());
 b.addEventListener('click',e=>{if(UI.menu){if(!held)openMenu(false);held=false;return}if(held){held=false;return}if(e.detail===0){if(confirm('선생님 메뉴를 열까요?'))openMenu(true);return}flash('선생님 단추는 1초 동안 꾹 눌러요.')})})();

/* ───────── 입력 연결 ───────── */
function svgTap(g){if(!DB.cur)return false;tapped(g.dataset.tap);return true}
document.addEventListener('click',e=>{const sg=e.target.closest&&e.target.closest('[data-tap]');if(sg&&svgTap(sg))return;const t=e.target.closest('button');
 if(UI.menu&&!e.target.closest('#lbMenu,#lbTeach'))openMenu(false);
 if(!t||t.id==='lbTeach')return;const r=DB.cur?R():null;
 if(t.id==='lbOpenMi'){DB.ui.open=!DB.ui.open;save();render();return}
 if(t.id==='lbBigMi'){DB.ui.big=!DB.ui.big;save();render();return}
 if(t.id==='lbChoose'){act('home');return}
 if(t.id==='lbClearMi'){if(DB.cur&&confirm('이 실험의 기록을 지울까요?')){DB.runs[DB.cur]=newRun();resetUI();enterStep();save();openMenu(false);render()}return}
 if(t.id==='lbClearAll'){if(confirm('이 기기에 저장한 모든 실험 기록을 지울까요?')){const ui=DB.ui;DB=blank();DB.ui=ui;resetUI();save();openMenu(false);render()}return}
 if(t.dataset.pick){DB.cur=t.dataset.pick;if(!DB.runs[DB.cur])DB.runs[DB.cur]=newRun();resetUI();enterStep();save();render();scrollTo(0,0);const h=$('#lbH1');if(h)h.focus({preventScroll:true});return}
 if(!r)return;
 if(t.dataset.go!=null){UI.rail=false;go(+t.dataset.go);return}
 if(t.dataset.act){act(t.dataset.act,t);return}
 if(t.dataset.pred!=null){if(predLocked())return;const [j,i]=t.dataset.pred.split(':').map(Number);r.pred[j]=i;save();render();return}
 if(t.dataset.dr){const [row,j,i]=t.dataset.dr.split(':');const D=UI.draft[row]=UI.draft[row]||{};D.f=D.f||[];D.f[+j]=+i;if(UI.wrong[row])UI.wrong[row]=UI.wrong[row].filter(w=>w!==+j);render();return}
 if(t.dataset.mq!=null){r.more.a=+t.dataset.mq;save();render();return}
 if(t.dataset.blank!=null){const i=+t.dataset.blank;if(UI.focus===i&&r.bl[i]&&!r.cmp){r.bl[i]='';save()}UI.focus=i;render();return}
 if(t.dataset.chip!=null){const v=V(),w=v.chips[+t.dataset.chip];r.bl[UI.focus]=w;if(r.cmp&&r.bl.some((x,i)=>x!==v.ans[i]))r.cmp=false;const nx=r.bl.findIndex(x=>!x);if(nx>=0)UI.focus=nx;save();render();return}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(UI.menu){openMenu(false);$('#lbTeach').focus()}else if(UI.rail){UI.rail=false;render()}return}
 const tg=e.target;
 if((e.key==='Enter'||e.key===' ')&&tg.dataset&&tg.dataset.tap){e.preventDefault();svgTap(tg);return}
 if(tg.dataset&&tg.dataset.in!=null&&e.key==='Enter'){e.preventDefault();trial(tg.dataset.in);return}
 if(tg.closest&&tg.closest('input,textarea,select'))return;
 if(!DB.cur||e.altKey||e.ctrlKey||e.metaKey)return;
 if(e.key==='ArrowLeft'&&!tg.closest('.lb-seg')){if(R().step>0){e.preventDefault();go(R().step-1)}}
 if(e.key==='ArrowRight'&&!tg.closest('.lb-seg')){if(canNext()){e.preventDefault();go(R().step+1)}}});
document.addEventListener('input',e=>{const t=e.target;if(t.id==='lbWhy'&&!predLocked()){R().why=t.value;save()}
 if(t.dataset&&t.dataset.nt){const [row,j]=t.dataset.nt.split(':');const D=UI.draft[row]=UI.draft[row]||{};D.t=D.t||[];D.t[+j]=t.value}
 if(t.dataset&&t.dataset.in!=null){const dec=!!(ROWS[t.dataset.in]&&ROWS[t.dataset.in].dec);UI.inp[t.dataset.in]=t.value.replace(dec?/[^\d.]/g:/[^\d]/g,'');if(t.value!==UI.inp[t.dataset.in])t.value=UI.inp[t.dataset.in]}
 if(t.id==='lbName'){DB.name=t.value;save();const u=$('#lbSheet .lb-sh-name u');if(u)u.textContent=DB.name||' '}});
let rzT=0,wasN=narrow();addEventListener('resize',()=>{clearTimeout(rzT);rzT=setTimeout(()=>{const n=narrow();if(n!==wasN){wasN=n;const s=$('#lbScene');if(s)s._h=null}if(DB.cur)render();else fitAll()},150)});
if(DB.cur&&EXPS[DB.cur]){if(!DB.runs[DB.cur])DB.runs[DB.cur]=newRun();enterStep()}
render();

addEventListener('beforeprint',()=>{const s=$('#lbSheet .lb-sh-in');if(s)s.style.zoom=''});addEventListener('afterprint',()=>{try{fitAll()}catch(e){}});