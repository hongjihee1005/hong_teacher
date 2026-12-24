/* 상장·수료증 만들기 — 원본 _build/cert/cert.js (2026-12-13)
   명단 → 학생마다 한 장(상장·수료증·임명장). 종이 한 장 = .cf-pg(mm), 상장 한 장 = .cf-c. 인쇄·PDF·한글 저장은 이름표·라벨 인쇄와 같은 방식. */
(function(){
'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const KEY='hj-cert-v1';

/* 예시 상 — [상 이름, 까닭(뒤에 '다른 친구들에게 본보기가 되었으므로'가 이어지는 꼴)] */
const AWARDS=[
 ['웃음꽃상','늘 밝게 웃으며 교실을 환하게 밝혀'],
 ['친절상','친구가 어려울 때 먼저 다가가 따뜻하게 도와주어'],
 ['성실상','맡은 일을 하루도 빠짐없이 끝까지 해내어'],
 ['독서왕상','틈틈이 책을 즐겨 읽으며 생각의 키를 키워'],
 ['배려상','친구의 마음을 먼저 살피고 기꺼이 양보하여'],
 ['예의상','웃어른과 친구에게 바른 말과 고운 인사를 나누어'],
 ['발표왕상','자기 생각을 또렷하게 말하며 수업을 즐겁게 이끌어'],
 ['질문왕상','궁금한 것을 끝까지 묻고 찾아보며 배움을 넓혀'],
 ['정리정돈상','자기 자리와 교실을 늘 깔끔하게 정리하여'],
 ['환경지킴이상','물과 전기를 아끼고 쓰레기를 바르게 나누어 버려'],
 ['나눔상','자기가 가진 것을 친구들과 기꺼이 나누어'],
 ['우정상','친구들과 사이좋게 지내며 서로 믿는 마음을 키워'],
 ['노력상','어려운 일도 포기하지 않고 꾸준히 노력하여'],
 ['성장상','한 해 동안 몰라보게 씩씩하게 자라'],
 ['창의상','남다른 생각으로 새로운 방법을 찾아내어'],
 ['리더십상','모둠 활동에서 친구들의 생각을 모아 앞장서 이끌어'],
 ['협동상','친구들과 힘을 모아 모둠 활동을 끝까지 함께하여'],
 ['칭찬왕상','친구의 좋은 점을 찾아 아낌없이 칭찬하여'],
 ['인사왕상','날마다 먼저 밝게 인사하며 하루를 기분 좋게 열어'],
 ['수학탐구상','수학 문제를 여러 방법으로 끈기 있게 풀어'],
 ['과학탐구상','주변의 궁금한 일을 관찰하고 실험하며 탐구하여'],
 ['글쓰기상','자기 생각과 마음을 글로 솜씨 있게 나타내어'],
 ['미술상','그림과 만들기에서 자기만의 멋을 마음껏 펼쳐'],
 ['음악상','즐겁게 노래하고 연주하며 교실을 아름다운 소리로 채워'],
 ['체육상','몸을 움직이는 활동에 즐겁게 참여하고 규칙을 잘 지켜'],
 ['건강상','골고루 먹고 바르게 생활하며 몸과 마음을 튼튼하게 가꾸어'],
 ['안전지킴이상','교실과 복도에서 안전 약속을 지키며 친구들을 살펴'],
 ['도우미상','선생님과 친구들의 일을 기꺼이 도와'],
 ['책임감상','자기가 맡은 1인 1역을 책임 있게 해내어'],
 ['긍정상','어떤 일이든 할 수 있다는 마음으로 즐겁게 도전하여'],
 ['경청상','친구와 선생님의 말을 끝까지 귀 기울여 들어'],
 ['약속왕상','수업 시간과 친구와의 약속을 늘 잘 지켜'],
 ['꿈나무상','자기 꿈을 키우며 날마다 새로운 것을 배우려 애써'],
 ['용기상','어려운 일 앞에서도 용기를 내어 먼저 나서'],
 ['미소천사상','고운 말과 환한 미소로 친구들의 마음을 따뜻하게 해 주어'],
 ['아이디어상','재미있고 기발한 생각으로 우리 반 활동을 더 즐겁게 만들어']];
const AWX=Object.fromEntries(AWARDS);
/* 1인 1역 */
const ROLES=['학급 회장','학급 부회장','칠판 도우미','우유 도우미','급식 도우미','책꽂이 정리 도우미','분리수거 도우미','화분 물 주기 도우미','창문 여닫기 도우미','전등 끄기 도우미',
 '컴퓨터 도우미','알림장 도우미','우편함 도우미','학습지 나눔 도우미','줄 서기 도우미','신발장 정리 도우미','사물함 정리 도우미','체육 도구 도우미','학급 문고 도우미','칭찬 기록 도우미',
 '날씨 기록 도우미','시간표 도우미','청소 도구 도우미','교실 안전 도우미','손 소독 도우미'];

const KINDS={award:{nm:'상장',sub:'학생마다 다른 상 이름과 까닭',title:'상장'},
 done:{nm:'수료증',sub:'방과후·교육 과정을 마쳤을 때',title:'수료증'},
 appoint:{nm:'임명장',sub:'학급 임원, 1인 1역을 맡길 때',title:'임명장'}};
const BODY={award:'위 어린이는 {까닭} 다른 친구들에게 본보기가 되었으므로 이 상장을 주어 칭찬합니다.',
 done:'위 어린이는 {과정을} 성실하게 마쳤으므로 이 증서를 줍니다.',
 appoint:'위 어린이를 우리 반 {역할로} 임명합니다. 맡은 일을 책임 있게 해내어 함께 웃는 교실을 만들어 주기 바랍니다.'};
const REASON0='늘 바른 마음으로 즐겁게 생활하며';
/* 본문 예시 — [묶음, 이름, 글, 제목(있으면 제목도 바꿈)]. \n은 줄 바꿈. {까닭}은 '…하여/…며'처럼 이어지는 꼴로 들어감 */
const BODIES={
award:[
 ['칭찬하는 글 (까닭이 들어가요)','본보기가 되었어요 (처음 문구)',BODY.award],
 ['칭찬하는 글 (까닭이 들어가요)','즐거운 교실','위 어린이는 {까닭} 우리 반을 더 즐겁고 따뜻한 곳으로 만들었으므로 그 고운 마음을 칭찬하며 이 상장을 줍니다.'],
 ['칭찬하는 글 (까닭이 들어가요)','모두에게 기쁨','{이름} 어린이는 {까닭} 친구들과 선생님에게 큰 기쁨을 주었으므로 이 상을 주어 칭찬합니다.'],
 ['칭찬하는 글 (까닭이 들어가요)','우리 반의 자랑','위 어린이는 {까닭} 우리 반의 자랑이 되었습니다. 그 모습을 오래 기억하며 이 상장을 줍니다.'],
 ['칭찬하는 글 (까닭이 들어가요)','짧게','위 어린이는 {까닭} 이 상장을 주어 칭찬합니다.'],
 ['격려하는 글','앞으로 더 큰 꿈을','위 어린이는 {까닭} 친구들에게 힘이 되었으므로 이 상장을 주어 칭찬하며 앞으로 더 큰 꿈을 펼치기를 바랍니다.'],
 ['격려하는 글','빛나는 한 해','위 어린이는 {까닭} 빛나는 한 해를 보냈습니다. 지금처럼 밝고 씩씩하게 자라기를 바라며 이 상장을 줍니다.'],
 ['격려하는 글','어제보다 오늘 더','위 어린이는 {까닭} 어제보다 오늘 더 멋지게 자랐습니다. 그 노력과 성장을 칭찬하며 이 상장을 줍니다.'],
 ['격려하는 글','새 학년에서도','위 어린이는 한 해 동안 {까닭} 우리 반을 빛냈습니다. 새 학년에서도 꿈을 활짝 펼치기를 바라며 이 상장을 줍니다.'],
 ['공식 상장 꼴 (까닭 없이)','모범 어린이','위 어린이는 생활 태도가 바르고 학업에 성실하여 다른 어린이의 모범이 되므로 이 상장을 주어 칭찬합니다.'],
 ['공식 상장 꼴 (까닭 없이)','학급 발전','위 어린이는 품행이 바르고 맡은 일을 성실히 하여 학급 발전에 이바지하였으므로 이 상장을 줍니다.'],
 ['공식 상장 꼴 (까닭 없이)','대회 입상','위 어린이는 ○○ 대회에서 위와 같이 우수한 성적을 거두었으므로 이 상장을 주어 칭찬합니다.'],
 ['공식 상장 꼴 (까닭 없이)','아주 짧게','위 어린이를 칭찬하며 이 상장을 줍니다.'],
 ['행사','운동회','위 어린이는 운동회에서 끝까지 최선을 다하고 친구들을 힘껏 응원하여 모두가 즐거운 운동회를 만들었으므로 이 상장을 줍니다.'],
 ['행사','독서 행사','위 어린이는 독서 행사에서 많은 책을 즐겁게 읽고 생각을 친구들과 나누었으므로 이 상장을 주어 칭찬합니다.'],
 ['행사','발표회·학예회','위 어린이는 발표회 무대에서 그동안 갈고닦은 솜씨를 자신 있게 뽐내어 큰 박수를 받았으므로 이 상장을 줍니다.'],
 ['행사','과제·작품 전시','위 어린이는 정성을 다해 만든 작품으로 친구들에게 새로운 생각을 나누어 주었으므로 이 상장을 주어 칭찬합니다.'],
 ['친구·가족과 함께','친구들이 뽑은 상','우리 반 친구들은 {이름} 어린이가 {까닭} 우리 반을 빛낸 친구라고 뽑았습니다. 친구들의 마음을 모아 이 상을 드립니다.'],
 ['친구·가족과 함께','가족께도 고마움을','위 어린이는 {까닭} 학교생활을 훌륭하게 해냈습니다. 늘 곁에서 응원해 주신 가족께도 고마운 마음을 전하며 이 상장을 드립니다.'],
 ['편지·시처럼 (줄이 바뀌어요)','선생님의 편지','사랑하는 {이름}에게\n\n{까닭} 우리 반을 따뜻하게 해 준\n너의 한 해를 마음 깊이 칭찬해.\n늘 고마웠어. 앞으로도 지금처럼 씩씩하게 자라렴.'],
 ['편지·시처럼 (줄이 바뀌어요)','동시','반짝반짝 빛나던 너의 하루하루\n{까닭}\n모두를 웃게 했지.\n\n그 고운 마음에\n이 상을 보낸다.'],
 ['편지·시처럼 (줄이 바뀌어요)','세 줄 칭찬','참 잘했어요!\n{까닭} 멋진 모습을 보여 주었어요.\n정말 자랑스러워요.'],
 ['다른 이름의 상장 (제목도 바뀌어요)','칭찬장','{이름} 어린이는 {까닭} 친구들에게 웃음과 힘을 주었으므로 선생님이 마음을 담아 이 칭찬장을 줍니다.','칭찬장'],
 ['다른 이름의 상장 (제목도 바뀌어요)','감사장','{이름} 어린이에게\n\n{까닭} 우리 반을 위해 애써 준 마음을 잊지 않겠습니다.\n그 마음에 깊이 감사하며 이 감사장을 드립니다.','감사장'],
 ['다른 이름의 상장 (제목도 바뀌어요)','표창장','위 어린이는 {까닭} 학교생활에서 남다른 모범을 보였으므로 이에 표창합니다.','표창장'],
 ['직접 쓰기','빈 칸에서 처음부터 쓰기','']],
done:[
 ['기본','성실하게 마쳤어요 (처음 문구)',BODY.done],
 ['기본','모든 과정 이수','위 어린이는 {과정}의 모든 과정을 성실히 이수하였으므로 이 수료증을 줍니다.'],
 ['기본','빠짐없이 참여','위 어린이는 {과정}에 빠짐없이 참여하며 끝까지 배우고 익혔으므로 그 노력을 칭찬하며 이 증서를 줍니다.'],
 ['기본','짧게 증명','위 어린이는 {과정을} 모두 마쳤음을 증명합니다.'],
 ['방과후·동아리','꾸준한 연습','위 어린이는 {과정}에서 꾸준히 연습하고 친구들과 즐겁게 배우며 모든 시간을 마쳤으므로 이 수료증을 줍니다.'],
 ['방과후·동아리','실력을 인정해요','위 어린이는 {과정을} 마치고 마지막 확인 활동을 해냈으므로 그 실력을 인정하여 이 증서를 줍니다.'],
 ['방과후·동아리','한 걸음 더 자랐어요','위 어린이는 {과정}에서 배운 것을 바탕으로 한 걸음 더 자랐으므로 이를 축하하며 이 수료증을 줍니다.'],
 ['학교 교육·체험','안전 교육','위 어린이는 {과정을} 이수하여 생활 속에서 안전을 지키는 방법을 익혔으므로 이를 증명합니다.'],
 ['학교 교육·체험','학년을 마쳤어요','위 어린이는 이번 학년의 모든 교육 과정을 마쳤으므로 이 증서를 주어 축하합니다.'],
 ['학교 교육·체험','캠프·체험 활동','위 어린이는 {과정}에 참여하여 친구들과 함께 배우고 체험하며 소중한 추억을 만들었으므로 이 증서를 줍니다.'],
 ['편지·시처럼 (줄이 바뀌어요)','선생님의 편지','{이름}에게\n\n{과정을} 끝까지 함께해 주어 고마워.\n처음엔 어려웠던 것도 하나씩 해내는 모습이 정말 멋졌어.\n오늘 배운 것을 오래오래 간직하렴.'],
 ['편지·시처럼 (줄이 바뀌어요)','동시','처음엔 낯설었던 것도\n하나씩 익혀\n마침내 해냈어요.\n\n{과정을} 끝까지 마친\n너의 노력을 축하해.'],
 ['다른 이름의 증서 (제목도 바뀌어요)','인증서','위 어린이는 {과정을} 마치고 정해진 목표를 이루었으므로 이를 인증합니다.','인증서'],
 ['다른 이름의 증서 (제목도 바뀌어요)','참가증','위 어린이는 {과정}에 참가하여 끝까지 즐겁게 활동하였으므로 이 참가증을 줍니다.','참가증'],
 ['다른 이름의 증서 (제목도 바뀌어요)','졸업 축하','위 어린이는 초등학교의 모든 과정을 마쳤으므로 졸업을 축하하며 이 증서를 줍니다.','졸업 축하장'],
 ['직접 쓰기','빈 칸에서 처음부터 쓰기','']],
appoint:[
 ['기본','책임 있게 (처음 문구)',BODY.appoint],
 ['기본','짧게','위 어린이를 {역할로} 임명합니다.'],
 ['기본','공식 꼴','위 어린이를 {우리반} {역할로} 임명함.'],
 ['학급 임원','친구들이 뽑았어요','위 어린이는 친구들의 믿음을 받아 {우리반} {역할로} 뽑혔으므로 이에 임명합니다. 친구들의 목소리에 귀 기울이며 우리 반을 이끌어 주기 바랍니다.'],
 ['학급 임원','맡는 기간 적기','위 어린이를 {우리반} {역할로} 임명합니다.\n\n맡는 기간: {날짜}부터 한 학기 동안'],
 ['1인 1역','고마운 손길','위 어린이를 {역할로} 임명합니다. 작은 일도 정성껏 해내어 모두가 편안한 교실을 만들어 주세요.'],
 ['1인 1역','나의 약속','위 어린이를 {역할로} 임명합니다.\n\n나의 약속\n하나, 맡은 일을 날마다 잊지 않고 해요.\n둘, 친구들에게 친절하게 대해요.\n셋, 어려울 때는 함께 의논해요.'],
 ['1인 1역','하는 일 적기','위 어린이를 {역할로} 임명합니다.\n하는 일: ○○○○\n우리 반을 위해 책임 있게 해내 주기 바랍니다.'],
 ['편지처럼 (줄이 바뀌어요)','선생님의 편지','{이름}에게\n\n오늘부터 너는 우리 반의 {역할}이야.\n작은 일 같아도 너 덕분에 우리 반이 더 편해질 거야.\n믿고 맡길게!'],
 ['편지처럼 (줄이 바뀌어요)','응원','{이름} 어린이, {역할}의 일을 맡아 주어 고마워요.\n작은 손길 하나가 우리 반을 더 좋게 바꿀 거예요.'],
 ['다른 이름 (제목도 바뀌어요)','위촉장','위 어린이를 {역할로} 위촉합니다. 맡은 일에 정성을 다해 주기 바랍니다.','위촉장'],
 ['다른 이름 (제목도 바뀌어요)','도우미 증서','위 어린이는 오늘부터 우리 반 {역할}입니다. 이 증서를 가지고 맡은 일을 즐겁게 해내 주세요.','도우미 증서'],
 ['직접 쓰기','빈 칸에서 처음부터 쓰기','']]};
const SUB={award:'{상}',done:'',appoint:'{역할}'};

const COLORS=[['#A8781E','금색'],['#22406E','남색'],['#B23A30','빨강'],['#2F7A4A','초록'],['#6A4BB0','보라'],['#C23F7A','분홍'],['#2A6DB5','파랑'],['#333333','검정']];
const FRAMES=[['classic','겹선'],['gold','무늬 띠'],['wave','물결'],['cute','별과 꽃'],['simple','단정']];
const EMBS=[['','없음'],['medal','메달'],['laurel','월계관'],['trophy','트로피'],['star','별']];
const tint=(hex,a)=>{const n=parseInt(hex.slice(1),16),m=c=>Math.round(255-(255-c)*a);return '#'+[n>>16,(n>>8)&255,n&255].map(c=>m(c).toString(16).padStart(2,'0')).join('')};
const PAL=['#D9473A','#E07A1C','#C99A00','#3E9A3A','#2A6DB5','#6A4BB0','#C23F8A'];

/* 글꼴 — 구글 글꼴(SIL OFL)에서 쓰는 글자만 받아 넣음(text=). b 굵은 글 굵기 */
const FONTS=[
 {k:'myeongjo',nm:'나눔명조',g:'Nanum Myeongjo',w:'400;800',b:800},
 {k:'serif',nm:'본명조',g:'Noto Serif KR',w:'400;800',b:800},
 {k:'gowunb',nm:'고운바탕',g:'Gowun Batang',w:'400;700',b:700},
 {k:'noto',nm:'기본 고딕',g:'Noto Sans KR',w:'400;800',b:800},
 {k:'nanumg',nm:'나눔고딕',g:'Nanum Gothic',w:'400;800',b:800},
 {k:'jua',nm:'주아',g:'Jua',b:400},
 {k:'dohyeon',nm:'도현',g:'Do Hyeon',b:400},
 {k:'gowun',nm:'고운돋움',g:'Gowun Dodum',b:400},
 {k:'song',nm:'송명',g:'Song Myung',b:400},
 {k:'pen',nm:'나눔손글씨 펜',g:'Nanum Pen Script',b:400},
 {k:'gaegu',nm:'개구',g:'Gaegu',w:'400;700',b:700},
 {k:'himelody',nm:'하이멜로디',g:'Hi Melody',b:400}];
const FK=Object.fromEntries(FONTS.map(f=>[f.k,f]));
const famOf=f=>`'hjl-${f.g}','Nanum Myeongjo','AppleMyungjo','Batang','Pretendard Variable',Pretendard,serif`;

const today=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const DEF={kind:'award',school:'',grade:'',ban:'',names:'',blankN:1,title:{award:'상장',done:'수료증',appoint:'임명장'},body:Object.assign({},BODY),sub:Object.assign({},SUB),extra:{award:'',done:'',appoint:''},whoOn:'1',whoLb:'',whoPos:'r',align:'c',
 award:'',reason:'',course:'',role:'',date:'',giver:'',org:'',noOn:'0',noPre:'',noStart:1,seal:'0',
 size:'p',frame:'classic',color:'#A8781E',emb:'medal',fill:'0',font:'myeongjo',ov:{},off:{},shift:0};
let S;try{S=Object.assign(JSON.parse(JSON.stringify(DEF)),JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){S=JSON.parse(JSON.stringify(DEF))}
if(!S.w2){if(S.whoLb==='이름')S.whoLb='';S.w2=1}
['title','body','sub','extra'].forEach(k=>{S[k]=Object.assign({},DEF[k],S[k]||{})});
if(!S.date)S.date=today();
if(!S.noPre)S.noPre=S.date.slice(0,4)+'-';
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};

/* ── 명단 읽기(이름표·라벨 인쇄와 같은 규칙) ── */
function parseRoster(t){
 t=String(t||'').replace(/\r/g,'').trim();if(!t)return [];
 const out=[];let last=0;
 t.split('\n').forEach(line=>{
  const s=line.replace(/ /g,' ').trim();if(!s)return;
  if(/^(번호|번)\s*[\t,]?\s*(이름|성명)?$/.test(s))return;
  const m=/^(\d{1,3})\s*(?:번)?[\s\t,.)]*(.*)$/.exec(s);
  let no,nm;
  if(m){no=+m[1];nm=m[2].split('\t')[0].trim()}else{no=last+1;nm=s.split('\t')[0].trim()}
  last=no;if(out.length<200)out.push({no,nm});});
 return out}
const roster=()=>parseRoster(S.names);

/* ── 받침에 맞는 조사 ── */
function lastSound(w){const t=String(w||'').replace(/[\s)\]}」』"'’”.,!?·~-]+$/,'');if(!t)return null;const c=t[t.length-1],k=c.charCodeAt(0);
 if(k>=0xAC00&&k<=0xD7A3){const j=(k-0xAC00)%28;return j===0?'v':j===8?'l':'c'}
 if(/\d/.test(c))return '2459'.includes(c)?'v':'178'.includes(c)?'l':'c';
 return 'v'}
function josa(w,p){const s=lastSound(w);if(!s)return p;const v=s==='v',l=s==='l';
 const T={'을':['을','를'],'를':['을','를'],'이':['이','가'],'가':['이','가'],'은':['은','는'],'는':['은','는'],'과':['과','와'],'와':['과','와'],'이라':['이라','라'],'라':['이라','라'],'아':['아','야'],'야':['아','야']};
 if(p==='으로'||p==='로')return v||l?'로':'으로';
 const t=T[p];return t?(v?t[1]:t[0]):p}

/* ── 학생 한 명의 글 ── */
function valsOf(st){const o=S.ov[st.no]||{};
 const aw=(o.a||'').trim()||S.award.trim(),rs=(o.r||'').trim()||S.reason.trim()||(AWX[aw]||'')||REASON0;
 const g=String(S.grade).trim(),b=String(S.ban).trim();
 return {이름:st.nm||'　　　',상:aw,까닭:rs,역할:(o.o||'').trim()||S.role.trim(),과정:S.course.trim(),학년:g,반:b,학교:S.school.trim(),우리반:g&&b?`${g}학년 ${b}반`:'우리 반',날짜:dateText(),선생님:S.giver.trim()}}
const PH=/\{(이름|상|까닭|역할|과정|학년|반|학교|우리반|날짜|선생님)(을|를|이라|이|가|은|는|으로|로|과|와|라|아|야)?\}/g;
function fillText(t,st){const V=valsOf(st);
 return String(t||'').replace(/\r/g,'').replace(PH,(m,k,p)=>{const v=V[k]||'';return v+(p&&v?josa(v,p):'')})
  .split('\n').map(l=>l.replace(/[ \t]{2,}/g,' ').trim()).join('\n').replace(/^\n+|\n+$/g,'')}
function fillBody(st){const o=S.ov[st.no]||{};return fillText((o.b||'').trim()?o.b:S.body[S.kind],st)}
const dateText=()=>{const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(S.date||'');return m?`${m[1]}년 ${+m[2]}월 ${+m[3]}일`:''};
function orgText(){if(S.org.trim())return S.org.trim();const g=String(S.grade).trim(),b=String(S.ban).trim(),sc=S.school.trim();
 const cls=g&&b?`${g}학년 ${b}반`:'';return (sc||cls)?[sc,cls,'담임교사'].filter(Boolean).join(' '):''}

/* ── 그림 ── */
const r2=v=>Math.round(v*100)/100;
function starPath(cx,cy,R,r,n){n=n||5;let d='';for(let i=0;i<n*2;i++){const a=-Math.PI/2+i*Math.PI/n,q=i%2?r:R;d+=(i?'L':'M')+r2(cx+q*Math.cos(a))+' '+r2(cy+q*Math.sin(a))}return d+'Z'}
function frameSvg(kind,W,H,u,col,fill){
 const tc=tint(col,.13),bg=fill==='1'?tint(col,.06):'#fff';let s='';
 const rect=(m,sw,c,extra)=>`<rect x="${r2(m)}" y="${r2(m)}" width="${r2(W-2*m)}" height="${r2(H-2*m)}" fill="none" stroke="${c}" stroke-width="${r2(sw)}"${extra||''}/>`;
 const corners=g=>[`translate(0 0)`,`translate(${W} 0) scale(-1 1)`,`translate(0 ${H}) scale(1 -1)`,`translate(${W} ${H}) scale(-1 -1)`].map(t=>`<g transform="${t}">${g}</g>`).join('');
 if(kind==='classic'){const a=7*u,b=10.5*u;
  s+=`<rect x="${r2(b)}" y="${r2(b)}" width="${r2(W-2*b)}" height="${r2(H-2*b)}" fill="${bg}"/>`+rect(a,1.8*u,col)+rect(b,.5*u,col);
  const c=b+2*u;s+=corners(`<path d="M${r2(c)} ${r2(c+14*u)}V${r2(c)}H${r2(c+14*u)}" fill="none" stroke="${col}" stroke-width="${r2(.9*u)}"/><path d="M${r2(c+3*u)} ${r2(c+9*u)}V${r2(c+3*u)}H${r2(c+9*u)}" fill="none" stroke="${col}" stroke-width="${r2(.5*u)}"/><rect x="${r2(c+5*u)}" y="${r2(c+5*u)}" width="${r2(2.4*u)}" height="${r2(2.4*u)}" fill="${col}" transform="rotate(45 ${r2(c+6.2*u)} ${r2(c+6.2*u)})"/>`);
  return {svg:s,b:b+2*u}}
 if(kind==='gold'){const a=6*u,b=a+7.5*u;
  s+=`<rect x="${r2(a)}" y="${r2(a)}" width="${r2(W-2*a)}" height="${r2(H-2*a)}" fill="${tc}"/><rect x="${r2(b)}" y="${r2(b)}" width="${r2(W-2*b)}" height="${r2(H-2*b)}" fill="${bg}"/>`+rect(a,1*u,col)+rect(b,1*u,col)+rect(b+1.6*u,.3*u,col);
  const mid=(a+b)/2,step=5*u,h=1.9*u;let d='';
  const edge=(x0,y0,x1,y1)=>{const L=Math.hypot(x1-x0,y1-y0),n=Math.max(1,Math.round(L/step));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;d+=`M${r2(x)} ${r2(y-h)}L${r2(x+h)} ${r2(y)}L${r2(x)} ${r2(y+h)}L${r2(x-h)} ${r2(y)}Z`}};
  edge(mid,mid,W-mid,mid);edge(mid,H-mid,W-mid,H-mid);edge(mid,mid,mid,H-mid);edge(W-mid,mid,W-mid,H-mid);
  s+=`<path d="${d}" fill="${col}" opacity=".85"/>`;return {svg:s,b:b+2*u}}
 if(kind==='wave'){const m=10*u,r0=3.2*u,ib=m+3.4*u;
  s+=`<rect x="${r2(m)}" y="${r2(m)}" width="${r2(W-2*m)}" height="${r2(H-2*m)}" fill="${bg}"/>`;
  let d=`M${r2(m)} ${r2(m)}`;
  const side=(x0,y0,x1,y1)=>{const L=Math.hypot(x1-x0,y1-y0),n=Math.max(2,Math.round(L/(2*r0))),r=L/n/2;for(let i=1;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;d+=`A${r2(r)} ${r2(r)} 0 0 1 ${r2(x)} ${r2(y)}`}};
  side(m,m,W-m,m);side(W-m,m,W-m,H-m);side(W-m,H-m,m,H-m);side(m,H-m,m,m);
  s+=`<path d="${d}Z" fill="${tc}" stroke="${col}" stroke-width="${r2(.9*u)}"/><rect x="${r2(m)}" y="${r2(m)}" width="${r2(W-2*m)}" height="${r2(H-2*m)}" fill="${bg}"/>`+rect(ib,.5*u,col);
  s+=corners(`<path d="${starPath(m+6*u,m+6*u,3.2*u,1.4*u)}" fill="${col}"/>`);
  return {svg:s,b:ib+1*u}}
 if(kind==='cute'){const a=8*u,b=11*u;
  s+=`<rect x="${r2(a)}" y="${r2(a)}" width="${r2(W-2*a)}" height="${r2(H-2*a)}" rx="${r2(9*u)}" fill="${bg}" stroke="${col}" stroke-width="${r2(1.5*u)}"/><rect x="${r2(b)}" y="${r2(b)}" width="${r2(W-2*b)}" height="${r2(H-2*b)}" rx="${r2(6.5*u)}" fill="none" stroke="${tint(col,.55)}" stroke-width="${r2(.6*u)}" stroke-dasharray="${r2(1.6*u)} ${r2(1.6*u)}"/>`;
  const dots=(y)=>{let o='';const n=Math.max(4,Math.floor((W-60*u)/(9*u)));for(let i=0;i<n;i++){const x=30*u+(W-60*u)*(i+.5)/n;o+=`<circle cx="${r2(x)}" cy="${r2(y)}" r="${r2(1.3*u)}" fill="${PAL[i%PAL.length]}"/>`}return o};
  s+=dots(a/2+.2*u)+dots(H-a/2-.2*u);
  [[a+1*u,a+1*u],[W-a-1*u,a+1*u],[a+1*u,H-a-1*u],[W-a-1*u,H-a-1*u]].forEach(([x,y],i)=>{s+=`<path d="${starPath(x,y,6.5*u,2.8*u)}" fill="${PAL[(i*2+1)%PAL.length]}" stroke="#fff" stroke-width="${r2(.6*u)}"/>`});
  return {svg:s,b:b+3*u}}
 /* simple */
 const m=9.5*u,L=18*u,a=6.5*u;
 s+=`<rect x="${r2(m)}" y="${r2(m)}" width="${r2(W-2*m)}" height="${r2(H-2*m)}" fill="${bg}"/>`+rect(m,.45*u,col);
 s+=corners(`<path d="M${r2(a)} ${r2(a+L)}V${r2(a)}H${r2(a+L)}" fill="none" stroke="${col}" stroke-width="${r2(1.5*u)}"/>`);
 return {svg:s,b:m+1*u}}
function embSvg(k,col){const tc=tint(col,.2),lc=tint(col,.45);
 if(k==='medal')return `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M34 52 24 94l12-6 8 10 10-40Z" fill="${lc}"/><path d="M66 52l10 42-12-6-8 10-10-40Z" fill="${lc}"/><circle cx="50" cy="40" r="31" fill="${tc}" stroke="${col}" stroke-width="3.5"/><circle cx="50" cy="40" r="23" fill="none" stroke="${col}" stroke-width="1.5"/><path d="${starPath(50,41,15,6.5)}" fill="${col}"/></svg>`;
 if(k==='laurel'){let o='';for(let i=0;i<8;i++){const a=(102+i*17)*Math.PI/180,x=50+35*Math.cos(a),y=50+35*Math.sin(a),deg=(102+i*17)+(i%2?-22:22);
   o+=`<ellipse cx="${r2(x)}" cy="${r2(y)}" rx="4.4" ry="9.5" fill="${i%2?col:lc}" transform="rotate(${r2(deg)} ${r2(x)} ${r2(y)})"/>`}
  const br=`<path d="M47 86A36 36 0 0 1 20 26" fill="none" stroke="${col}" stroke-width="2.2"/>${o}`;
  return `<svg viewBox="0 0 100 100" aria-hidden="true">${br}<g transform="translate(100 0) scale(-1 1)">${br}</g><path d="${starPath(50,48,19,8.5)}" fill="${col}"/></svg>`}
 if(k==='trophy')return `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M30 18h40v20a20 20 0 0 1-40 0Z" fill="${tc}" stroke="${col}" stroke-width="3.5" stroke-linejoin="round"/><path d="M30 24H18a12 12 0 0 0 14 16M70 24h12a12 12 0 0 1-14 16" fill="none" stroke="${col}" stroke-width="3.5"/><path d="M46 57h8v14h-8Z" fill="${col}"/><path d="M33 71h34v8H33ZM28 79h44v9H28Z" fill="${col}"/><path d="${starPath(50,34,9,4)}" fill="${col}"/></svg>`;
 if(k==='star')return `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${starPath(50,52,40,17)}" fill="${tc}" stroke="${col}" stroke-width="3.5" stroke-linejoin="round"/><path d="${starPath(50,54,16,7)}" fill="${col}"/><path d="${starPath(14,18,8,3.5)}" fill="${lc}"/><path d="${starPath(87,20,6,2.6)}" fill="${lc}"/></svg>`;
 return ''}
function sealSvg(name,fam){let t=String(name||'').replace(/\s+/g,'');if(!t)return '';
 t=t.length===2?t+'지인':t.length===3?t+'인':t.slice(0,6);
 const cols=t.length<=4?2:3,rows=2,ch=[...t];
 const cw=80/cols,rh=80/rows,fs=Math.min(cw,rh)*.86;let o='';
 ch.forEach((c,i)=>{const col=Math.floor(i/rows),row=i%rows,x=90-cw*(col+.5),y=10+rh*(row+.5);o+=`<text x="${r2(x)}" y="${r2(y)}" font-size="${r2(fs)}" text-anchor="middle" dominant-baseline="central" fill="#C8302A" font-weight="700" style="font-family:${esc(fam)}">${esc(c)}</text>`});
 return `<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="4" y="4" width="92" height="92" rx="5" fill="none" stroke="#C8302A" stroke-width="5.5"/>${o}</svg>`}

/* ── 상장 한 장 ── */
function certHtml(st,i,x,y,W,H){
 const u=Math.min(W,H)/210,col=S.color,f=FK[S.font]||FONTS[0],fam=famOf(f);
 const fr=frameSvg(S.frame,W,H,u,col,S.fill);
 const inX=fr.b+(H<W?16:12)*u,inT=fr.b+8*u,inB=fr.b+8*u;
 const V=valsOf(st),title=S.title[S.kind]||'';
 const no=S.noOn==='1'?`<div class="cf-no">제 ${esc(S.noPre)}${(+S.noStart||1)+i} 호</div>`:'';
 const aw=fillText(S.sub[S.kind],st);
 const cls=V.학년&&V.반?`${V.학년}학년 ${V.반}반`:'';
 const lb=String(S.whoLb||'').trim();
 const who=S.whoOn==='0'?'':`<div class="cf-who cf-who-${S.whoPos||'r'}">${cls?`<span class="cl">${esc(cls)}</span>`:''}${lb?`<span class="lb">${esc(lb)}</span>`:''}${st.nm?`<b>${esc(st.nm)}</b>`:'<span class="bl"></span>'}</div>`;
 const org=orgText(),gv=S.giver.trim();
 const seal=S.seal==='1'&&gv?`<span class="cf-seal">${sealSvg(gv,fam)}</span>`:'';
 const gvl=org||gv?`<div class="cf-gv">${org?`<span>${esc(org)}</span>`:''}${gv?`<b>${esc(gv)}</b>`:''}${seal}</div>`:'';
 const dt=dateText(),ex=fillText(S.extra[S.kind],st);
 return `<div class="cf-c" style="left:${r2(x)}mm;top:${r2(y)}mm;width:${r2(W)}mm;height:${r2(H)}mm;--u:${r2(u)};--cc:${col};--fb:${f.b};font-family:${esc(fam)}">`
  +`<svg class="cf-fr" viewBox="0 0 ${r2(W)} ${r2(H)}" preserveAspectRatio="none" aria-hidden="true">${fr.svg}</svg>`
  +`<div class="cf-in" style="left:${r2(inX)}mm;right:${r2(inX)}mm;top:${r2(inT)}mm;bottom:${r2(inB)}mm">`+no
  +(S.emb?`<div class="cf-emb">${embSvg(S.emb,col)}</div>`:`<div style="height:calc(var(--u)*var(--k)*8mm);flex:none"></div>`)
  +`<div class="cf-t${[...title].length>3?' long':''}" style="color:${col}">${esc(title)}</div>`
  +(aw?`<div class="cf-aw">${esc(aw)}</div>`:'')
  +`<div class="cf-g"></div>`+who+`<div class="cf-g"></div><div class="cf-body${S.align==='l'?' l':''}">${esc(fillBody(st))}</div>${ex?`<div class="cf-ex${S.align==='l'?' l':''}">${esc(ex)}</div>`:''}<div class="cf-sp"></div>`
  +(dt?`<div class="cf-date">${esc(dt)}</div>`:'')+gvl+`</div></div>`}

function list(){const R=roster().filter(x=>!S.off[x.no]);
 if(roster().length)return R;
 return Array.from({length:Math.max(1,Math.min(100,+S.blankN||1))},()=>({no:'',nm:''}))}
function pages(){const L=list(),out=[];
 if(S.size==='a5'){for(let i=0;i<L.length;i+=2){let h=certHtml(L[i],i,0,0,148.5,210);if(L[i+1])h+=certHtml(L[i+1],i+1,148.5,0,148.5,210);out.push({l:1,h:h+'<div class="cf-cut"></div>'})}}
 else{const l=S.size==='l';L.forEach((st,i)=>out.push({l,h:certHtml(st,i,0,0,l?297:210,l?210:297)}))}
 return out}
const pageHtml=P=>`<div class="cf-pg${P.l?' l':''}">${P.h}</div>`;
function fit(root){root.querySelectorAll('.cf-in').forEach(el=>{let k=1;el.style.setProperty('--k',k);
 /* 자리가 남으면 1.3배까지 키우고(빈 곳이 크지 않게), 넘치면 줄임 */
 for(let n=0;n<12&&k<1.3&&el.scrollHeight<=el.clientHeight+1&&el.scrollWidth<=el.clientWidth+1;n++){k=Math.min(1.3,k*1.05);el.style.setProperty('--k',k.toFixed(3))}
 for(let n=0;n<40&&k>.45&&(el.scrollHeight>el.clientHeight+.5||el.scrollWidth>el.clientWidth+.5);n++){k*=.97;el.style.setProperty('--k',k.toFixed(3))}})}

/* ── 글꼴 받기 ── */
const FCACHE={};let fontKey='';
function usedText(){const d=document.createElement('div');d.innerHTML=pages().map(pageHtml).join('');
 const s=new Set((d.textContent+'0123456789제호년월일학반이름지인').split(''));return [...s].filter(c=>!/\s/.test(c)).sort().join('')}
async function toData(url){if(FCACHE[url])return FCACHE[url];const r=await fetch(url);if(!r.ok)throw new Error('글꼴');const b=await r.blob();
 const d=await new Promise((ok,no)=>{const fr=new FileReader();fr.onload=()=>ok(fr.result);fr.onerror=no;fr.readAsDataURL(b)});return FCACHE[url]=d}
async function loadFont(){
 const f=FK[S.font]||FONTS[0],txt=usedText(),k=f.k+'|'+txt;if(k===fontKey)return true;
 const url=`https://fonts.googleapis.com/css2?family=${encodeURIComponent(f.g).replace(/%20/g,'+')}${f.w?':wght@'+f.w:''}&text=${encodeURIComponent(txt)}&display=block`;
 try{let css=FCACHE[url];if(!css){const r=await fetch(url);if(!r.ok)throw new Error('css');css=await r.text();FCACHE[url]=css}
  const urls=[...new Set([...css.matchAll(/url\(([^)]+)\)/g)].map(m=>m[1].replace(/['"]/g,'')))];
  let out=css.replace(/font-family:\s*'([^']+)'/g,(m,n)=>`font-family:'hjl-${n}'`);
  for(const u of urls)out=out.split(u).join(await toData(u));
  if(k!==((FK[S.font]||FONTS[0]).k+'|'+usedText()))return false;
  fontKey=k;let st=$('#cfFontCss');if(!st){st=document.createElement('style');st.id='cfFontCss';document.head.appendChild(st)}st.textContent=out;
  try{await document.fonts.load(`${f.b} 20px 'hjl-${f.g}'`,txt.slice(0,40));await document.fonts.load(`400 20px 'hjl-${f.g}'`,txt.slice(0,40))}catch(e){}
  $('#cfFontMsg').textContent='';return true}
 catch(e){$('#cfFontMsg').textContent='글꼴을 받지 못해 컴퓨터에 있는 글꼴로 보여요(인터넷 연결이나 학교 망을 확인해 주세요).';return false}}
let fontT=0;function refreshFont(){clearTimeout(fontT);fontT=setTimeout(async()=>{if(await loadFont())draw()},300)}

/* ── 화면 ── */
let PG=[],cur=0,busy=false;
function setPressed(id,v){$$('#'+id+' button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===String(v))))}
function render(){
 save();document.body.dataset.kind=S.kind;
 $$('#cfKinds button').forEach(b=>b.setAttribute('aria-checked',String(b.dataset.k===S.kind)));
 setPressed('segNo',S.noOn);setPressed('segSeal',S.seal);setPressed('segSize',S.size);setPressed('segFrame',S.frame);setPressed('segColor',S.color);setPressed('segEmb',S.emb);setPressed('segFill',S.fill);
 $$('#cfFonts button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.f===S.font)));
 $('#cfNoIn').hidden=S.noOn!=='1';
 $('#cfTitle').value=S.title[S.kind]||'';$('#cfBody').value=S.body[S.kind]||'';$('#cfSub').value=S.sub[S.kind]||'';$('#cfExtra').value=S.extra[S.kind]||'';
 setPressed('segWho',S.whoOn);setPressed('segWhoPos',S.whoPos||'r');$('#cfWhoPosRow').hidden=S.whoOn==='0';setPressed('segAlign',S.align);$('#cfWhoIn').hidden=S.whoOn==='0';$('#cfWhoLb').value=S.whoLb;
 renderTpl();renderKeys();
 $('#cfBlankRow').hidden=!!roster().length;
 renderTable();draw();refreshFont()}
function renderTable(){
 const R=roster(),k=S.kind;
 $('#cfListBox').hidden=!R.length;
 $('#cfListTitle').textContent=k==='award'?'학생마다 다른 상 주기':k==='appoint'?'학생마다 다른 일 맡기기 (1인 1역)':'만들 학생 고르기';
 $('#cfListCnt').textContent=R.length?`(${R.filter(x=>!S.off[x.no]).length} / ${R.length}명)`:'';
 $('#cfListHelp').textContent=k==='award'?'비워 두면 위의 공통 상 이름과 까닭이 들어가요. 예시 상 이름을 고르면 까닭도 저절로 채워져요. 체크를 끄면 그 학생은 만들지 않아요.'
  :k==='appoint'?'비워 두면 위의 공통 맡은 일이 들어가요. 체크를 끄면 그 학생은 만들지 않아요.':'체크를 끄면 그 학생은 만들지 않아요.';
 $('#cfListBtns').innerHTML=(k==='award'?'<button class="lt-btn sm" type="button" data-a="spread">🎁 예시 상 골고루 나눠 주기</button><button class="lt-btn sm" type="button" data-a="shift">🔀 다른 상으로 바꾸기</button><button class="lt-btn sm" type="button" data-a="clear">칸 모두 비우기</button>'
  :k==='appoint'?'<button class="lt-btn sm" type="button" data-a="roles">📋 역할 차례로 나눠 주기</button><button class="lt-btn sm" type="button" data-a="clear">칸 모두 비우기</button>':'')
  +'<button class="lt-btn sm" type="button" data-a="on">모두 고르기</button><button class="lt-btn sm" type="button" data-a="off">모두 끄기</button>';
 $('#cfTbl').innerHTML=R.map(st=>{const o=S.ov[st.no]||{},off=!!S.off[st.no];
  const nm=`<label><input type="checkbox" data-no="${st.no}"${off?'':' checked'}> ${st.no} ${esc(st.nm||'(이름 없음)')}</label>`;
  const bd=`<details class="cf-tb"${(o.b||'').trim()?' open':''}><summary>이 학생만 본문 따로 쓰기${(o.b||'').trim()?' ✓':''}</summary><textarea class="lt-in" rows="3" data-no="${st.no}" data-f="b" placeholder="비우면 공통 본문이 들어가요" aria-label="${st.no}번 본문">${esc(o.b||'')}</textarea></details>`;
  if(k==='award')return `<div class="cf-tr${off?' off':''}">${nm}<input class="lt-in" data-no="${st.no}" data-f="a" list="cfAwardList" value="${esc(o.a||'')}" placeholder="${esc(S.award||'상 이름')}" aria-label="${st.no}번 상 이름"><input class="lt-in" data-no="${st.no}" data-f="r" value="${esc(o.r||'')}" placeholder="${esc(S.reason||AWX[o.a]||'까닭')}" aria-label="${st.no}번 까닭">${bd}</div>`;
  if(k==='appoint')return `<div class="cf-tr${off?' off':''}">${nm}<input class="lt-in" data-no="${st.no}" data-f="o" list="cfRoleList" value="${esc(o.o||'')}" placeholder="${esc(S.role||'맡은 일')}" aria-label="${st.no}번 맡은 일">${bd}</div>`;
  return `<div class="cf-tr${off?' off':''}">${nm}<span></span>${bd}</div>`}).join('')}
const TPLTITLES=new Set(Object.values(BODIES).flat().map(t=>t[3]).filter(Boolean));
function renderTpl(){const L=BODIES[S.kind]||[],cur=S.body[S.kind]||'';let g='',h='<option value="">— 예시 문구를 골라 주세요 —</option>';
 L.forEach((t,i)=>{if(t[0]!==g){if(g)h+='</optgroup>';g=t[0];h+=`<optgroup label="${esc(g)}">`}
  const pv=t[2]?' · '+t[2].replace(/\n+/g,' / ').slice(0,34)+(t[2].length>34?'…':''):'';h+=`<option value="${i}">${esc(t[1]+pv)}</option>`});
 $('#cfTpl').innerHTML=h+'</optgroup>';const m=L.findIndex(t=>t[2]===cur&&(t[2]||!cur));$('#cfTpl').value=m>=0?String(m):'';
 $('#cfTplCnt').textContent=`예시 ${L.filter(t=>t[2]).length}가지`}
const KEYS={award:['이름','상','까닭'],done:['이름','과정'],appoint:['이름','역할']};
function renderKeys(){$('#cfKeys').innerHTML=[...KEYS[S.kind],'학교','우리반','학년','반','날짜','선생님'].map(k=>`<button class="lt-btn sm" type="button" data-k="{${k}}">{${k}}</button>`).join('')}
function warnText(){const w=[],R=roster();
 if(!R.length)w.push('명단이 없어 이름 칸을 비워 둔 상장을 만들어요.');
 if(S.kind==='done'&&!S.course.trim()&&/\{과정/.test(S.body.done))w.push('마친 과정을 적어 주세요.');
 if(S.kind==='appoint'&&/\{역할/.test(S.body.appoint)&&list().some(st=>!valsOf(st).역할))w.push('맡은 일이 빈 학생이 있어요.');
 if(S.kind==='award'&&list().some(st=>!valsOf(st).상))w.push('상 이름이 빈 학생이 있어요.');
 if(S.seal==='1'&&!S.giver.trim())w.push('도장을 넣으려면 주는 사람 이름을 적어 주세요.');
 return w.join(' ')}
function draw(){
 PG=pages();if(cur>=PG.length)cur=Math.max(0,PG.length-1);
 const st=$('#cfStage');
 st.innerHTML=PG.length?`<div class="cf-scale">${pageHtml(PG[cur])}</div>`:'<p class="cf-empty">만들 학생이 없어요.</p>';
 fit(st);scale();
 $('#cfPgNo').textContent=`${PG.length?cur+1:0} / ${PG.length}`;
 const n=list().length;$('#cfInfo').textContent=`${n}장 · 종이 ${PG.length}장`;
 $('#cfWarn').textContent=warnText()}
function scale(){const st=$('#cfStage'),sc=st.querySelector('.cf-scale');if(!sc)return;const pg=sc.firstElementChild,W=pg.offsetWidth,H=pg.offsetHeight;
 const k=Math.min(1,(st.clientWidth-2)/W,Math.max(.35,(innerHeight-(innerWidth>=1080?200:120))/H));sc.style.transform=`scale(${k})`;sc.style.width=W+'px';
 sc.style.marginLeft=Math.max(0,(st.clientWidth-W*k)/2)+'px';st.style.height=(H*k+2)+'px'}
addEventListener('resize',()=>{clearTimeout(scale.t);scale.t=setTimeout(scale,80)});

/* ── 인쇄 ── */
async function readyPages(){
 const host=$('#cfPrintHost');if(!PG.length)return null;
 await loadFont();try{if(document.fonts)await Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,2500))])}catch(e){}
 host.innerHTML=PG.map(pageHtml).join('');host.classList.add('cf-measure');fit(host);host.classList.remove('cf-measure');
 return host}
async function doPrint(){
 const host=await readyPages();if(!host)return;
 document.documentElement.classList.add('cf-printing');
 const done=()=>{document.documentElement.classList.remove('cf-printing');host.innerHTML='';removeEventListener('afterprint',done)};
 addEventListener('afterprint',done);setTimeout(()=>print(),60)}

/* ── 그림 파일로(쪽마다): foreignObject → canvas ── */
function pageCss(){let out='*,*::before,*::after{box-sizing:border-box}';
 for(const sh of document.styleSheets){let rs;try{rs=sh.cssRules}catch(e){continue}if(!rs)continue;
  for(const r of rs){const t=r.cssText;
   if(r.type===5){if(/hjl-/.test(t)&&/url\("?data:/.test(t)&&!/https?:/.test(t))out+=t}
   else if(r.type===1&&/\.cf-(pg|c|fr|in|no|emb|t|aw|who|body|sp|date|gv|seal|cut)\b/.test(r.selectorText)&&!/cf-printing|cf-scale|cf-stage|cf-tr|cf-tbl|cf-kinds|cf-seg|cf-row|cf-noin/.test(r.selectorText))out+=t}}
 return out}
const loadImg=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>no(new Error('그림을 만들지 못했어요'));i.src=src});
async function rasterize(host,dpi,onStep){
 const css=pageCss(),pxmm=96/25.4,k=dpi/96,ser=new XMLSerializer(),out=[];
 const pgs=[...host.querySelectorAll('.cf-pg')];
 for(let i=0;i<pgs.length;i++){const l=pgs[i].classList.contains('l'),wm=l?297:210,hm=l?210:297,W=Math.round(wm*pxmm*k),H=Math.round(hm*pxmm*k);
  const x=ser.serializeToString(pgs[i]);
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><foreignObject x="0" y="0" width="${W}" height="${H}"><div xmlns="http://www.w3.org/1999/xhtml" style="width:${wm}mm;height:${hm}mm;transform:scale(${k});transform-origin:0 0"><style>${css.replace(/&/g,'&amp;').replace(/</g,'&lt;')}</style>${x}</div></foreignObject></svg>`;
  const img=await loadImg('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg));
  try{await img.decode()}catch(e){}
  const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,W,H);g.drawImage(img,0,0,W,H);
  c.dataset.l=l?'1':'';out.push(c);if(onStep)onStep(i+1,pgs.length);await new Promise(r=>setTimeout(r,0))}
 return out}
const loadScript=(u)=>new Promise((ok,no)=>{if(document.querySelector(`script[src="${u}"]`))return ok();const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>no(new Error('도구를 받지 못했어요'));document.head.appendChild(s)});
const toBlob=(c,type,q)=>new Promise((ok,no)=>c.toBlob(b=>b?ok(b):no(new Error('그림을 만들지 못했어요')),type,q));
function saveBlob(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500)}
const fname=ext=>`certificate-${S.kind}-${new Date().toISOString().slice(0,10)}.${ext}`;
function upright(c){if(!c.dataset.l)return c;const r=document.createElement('canvas');r.width=c.height;r.height=c.width;const g=r.getContext('2d');g.translate(r.width,0);g.rotate(Math.PI/2);g.drawImage(c,0,0);return r}
async function exportAs(kind){
 if(busy)return;busy=true;const msg=$('#cfExpMsg');msg.className='lt-msg';
 const host=$('#cfPrintHost');
 try{
  msg.textContent='쪽을 준비하고 있어요…';
  await readyPages();host.classList.add('cf-measure');
  const cv=await rasterize(host,kind==='pdf'?200:180,(i,n)=>msg.textContent=`그림으로 바꾸는 중… ${i} / ${n}쪽`);
  host.classList.remove('cf-measure');host.innerHTML='';
  if(kind==='pdf'){
   msg.textContent='PDF를 만들고 있어요…';
   await loadScript('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js');
   const o0=cv[0].dataset.l?'landscape':'portrait';
   const doc=new window.jspdf.jsPDF({unit:'mm',format:'a4',orientation:o0,compress:true});
   cv.forEach((c,i)=>{const l=!!c.dataset.l;if(i)doc.addPage('a4',l?'landscape':'portrait');doc.addImage(c.toDataURL('image/jpeg',.93),'JPEG',0,0,l?297:210,l?210:297,undefined,'FAST')});
   doc.setProperties({title:KINDS[S.kind].nm,creator:'초등교사 홍지희'});
   saveBlob(doc.output('blob'),fname('pdf'));
  }else{
   msg.textContent='한글 파일을 만들고 있어요…';
   await loadScript('https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js');
   const up=cv.map(upright),pngs=[];for(const c of up)pngs.push(await toBlob(c,'image/png'));
   const sm=document.createElement('canvas');sm.width=Math.round(up[0].width/6);sm.height=Math.round(up[0].height/6);sm.getContext('2d').drawImage(up[0],0,0,sm.width,sm.height);
   saveBlob(await makeHwpx(pngs,await toBlob(sm,'image/png')),fname('hwpx'));
  }
  msg.className='lt-msg ok';msg.textContent=`✔ ${cv.length}쪽짜리 ${kind==='pdf'?'PDF':'한글(HWPX)'} 파일을 저장했어요. 내려받기 폴더를 확인해 주세요.`;
 }catch(e){msg.className='lt-msg bad';msg.textContent='파일을 만들지 못했어요: '+(e&&e.message||e)+' (인터넷 연결을 확인하거나, 인쇄하기 → 인쇄 창의 PDF로 저장을 써 보세요)';host.classList.remove('cf-measure');host.innerHTML=''}
 busy=false;draw()}

/* 한글(HWPX): 쪽마다 A4 크기 그림 한 장(종이 기준 0,0). 틀은 수학 활동지 한글 틀(build.py가 window.CFHWPX로 넣음) — 이름표·라벨 인쇄와 같은 방식 */
async function makeHwpx(pngs,prv){
 const B=window.CFHWPX,W=59528,H=84189,zip0=new window.JSZip(),zip={file:(n,d,o)=>zip0.file(n,d,Object.assign({createFolders:false},o||{})),generateAsync:o=>zip0.generateAsync(o)};
 const bins=pngs.map((b,i)=>'BIN'+String(i+1).padStart(4,'0'));
 const pic=(i)=>{const id=1000+i;return `<hp:pic textWrap="IN_FRONT_OF_TEXT" textFlow="BOTH_SIDES" reverse="0" id="${id}" zOrder="${i}" numberingType="PICTURE" lock="0" dropcapstyle="None" href="" groupLevel="0" instid="${id}"><hp:offset x="0" y="0"/><hp:orgSz width="${W}" height="${H}"/><hp:curSz width="${W}" height="${H}"/><hp:flip horizontal="0" vertical="0"/><hp:rotationInfo angle="0" centerX="${W>>1}" centerY="${H>>1}" rotateimage="1"/><hp:renderingInfo><hc:transMatrix e1="1" e2="0" e3="0" e4="0" e5="1" e6="0"/><hc:scaMatrix e1="1" e2="0" e3="0" e4="0" e5="1" e6="0"/><hc:rotMatrix e1="1" e2="0" e3="0" e4="0" e5="1" e6="0"/></hp:renderingInfo><hp:imgRect><hc:pt0 x="0" y="0"/><hc:pt1 x="${W}" y="0"/><hc:pt2 x="${W}" y="${H}"/><hc:pt3 x="0" y="${H}"/></hp:imgRect><hp:imgClip left="0" right="${W}" top="0" bottom="${H}"/><hp:inMargin left="0" right="0" top="0" bottom="0"/><hp:imgDim dimwidth="${W}" dimheight="${H}"/><hc:img binaryItemIDRef="${bins[i]}" bright="0" contrast="0" effect="REAL_PIC" alpha="0"/><hp:effects/><hp:sz width="${W}" height="${H}" widthRelTo="ABSOLUTE" heightRelTo="ABSOLUTE" protect="0"/><hp:pos treatAsChar="0" affectLSpacing="0" flowWithText="0" allowOverlap="1" holdAnchorAndSO="0" vertRelTo="PAPER" horzRelTo="PAPER" vertAlign="TOP" horzAlign="LEFT" vertOffset="0" horzOffset="0"/><hp:outMargin left="0" right="0" top="0" bottom="0"/><hp:shapeComment>${KINDS[S.kind].nm} ${i+1}쪽</hp:shapeComment></hp:pic>`};
 let sec=B.section.replace(/<hp:margin header="\d+" footer="\d+" gutter="\d+" left="\d+" right="\d+" top="\d+" bottom="\d+"\/>/,'<hp:margin header="0" footer="0" gutter="0" left="1417" right="1417" top="1417" bottom="1417"/>');
 const first=/<hp:run charPrIDRef="0"><hp:t\/><\/hp:run><hp:linesegarray>.*?<\/hp:linesegarray><\/hp:p>/;
 if(!first.test(sec))throw new Error('한글 틀이 달라요');
 sec=sec.replace(first,`<hp:run charPrIDRef="0">${pic(0)}</hp:run><hp:run charPrIDRef="0"><hp:t/></hp:run></hp:p>`);
 let more='';for(let i=1;i<pngs.length;i++)more+=`<hp:p id="${i}" paraPrIDRef="0" styleIDRef="0" pageBreak="1" columnBreak="0" merged="0"><hp:run charPrIDRef="0">${pic(i)}</hp:run><hp:run charPrIDRef="0"><hp:t/></hp:run></hp:p>`;
 sec=sec.replace('</hs:sec>',more+'</hs:sec>');
 const head=B.header.replace(/<hh:binDataList .*?<\/hh:binDataList>/s,`<hh:binDataList itemCnt="${bins.length}">`+bins.map((b,i)=>`<hh:binItem id="${i}" Type="Embedding" BinData="${b}.png" Format="png"/>`).join('')+'</hh:binDataList>');
 const iso=new Date().toISOString().replace(/\.\d+Z$/,'Z');
 let hpf=B.hpf.replace(/<opf:title>.*?<\/opf:title>/,`<opf:title>${KINDS[S.kind].nm}</opf:title>`)
  .replace(/(<opf:meta name="(?:CreatedDate|ModifiedDate)" content="text">).*?(<\/opf:meta>)/g,`$1${iso}$2`)
  .replace(/<opf:item id="BIN\d+"[^>]*\/>/g,'');
 hpf=hpf.replace('<opf:item id="settings"',bins.map(b=>`<opf:item id="${b}" href="BinData/${b}.png" media-type="image/png" isEmbeded="1"/>`).join('')+'<opf:item id="settings"');
 zip.file('mimetype',B.mimetype,{compression:'STORE'});
 zip.file('settings.xml',B.settings);zip.file('version.xml',B.version);
 pngs.forEach((b,i)=>zip.file(`BinData/${bins[i]}.png`,b));
 zip.file('Contents/content.hpf',hpf);zip.file('Contents/header.xml',head);zip.file('Contents/section0.xml',sec);
 for(const m of ['container.rdf','container.xml','manifest.xml'])zip.file('META-INF/'+m,B.meta[m]);
 zip.file('Preview/PrvImage.png',prv);zip.file('Preview/PrvText.txt',KINDS[S.kind].nm+' '+list().map(x=>(x.no+' '+x.nm).trim()).join(' ').slice(0,900));
 return zip.generateAsync({type:'blob',compression:'DEFLATE',mimeType:'application/hwp+zip'})}

/* ── 우리 반 교실에서 가져오기 ── */
function classData(){let D;try{D=JSON.parse(localStorage.getItem('hj-class-v1')||'null')}catch(e){D=null}if(!D)return null;
 const L=(D.classes&&D.classes.length?D.classes:[{id:D.cur||'_',name:'우리 반',data:null}]).map(c=>({name:c.name||'우리 반',d:c.id===D.cur||!c.data?D:c.data}));
 return {D,L}}
function rosterOf(d){const n=Math.max(0,Math.min(60,+d.count||0)),names=String(d.names||'').split('\n'),nums=[];
 String(d.nums||'').split(/[,\s]+/).forEach(t=>{const m=/^(\d+)(?:[-~](\d+))?$/.exec(t);if(!m)return;for(let k=+m[1];k<=(m[2]?+m[2]:+m[1])&&nums.length<60;k++)nums.push(k)});
 const out=[];for(let i=0;i<n;i++){const s=(names[i]||'').trim(),m=/^(\d+)\s*번\s*(.*)$/.exec(s);out.push(m?(m[1]+' '+m[2].trim()).trim():((nums[i]||i+1)+(s?' '+s:'')))}return out.join('\n')}
function useClass(c,D){
 const t=rosterOf(c.d);if(!t){$('#cfRosterMsg').textContent='그 반에는 아직 명단이 없어요.';return}
 if(S.names.trim()&&S.names.trim()!==t&&!confirm('지금 적힌 명단을 우리 반 교실 명단으로 바꿀까요?'))return;
 S.names=t;$('#cfNames').value=t;S.off={};S.ov={};
 const m=/(\d)\s*학년\s*(\d+)\s*반/.exec((c.d.title||'')+' '+c.name)||/(\d)\s*-\s*(\d+)/.exec(c.name);
 if(m){S.grade=m[1];S.ban=m[2]}
 const N=D&&D.neis;if(N&&N.schoolName&&!S.school.trim())S.school=N.schoolName;
 $('#cfGrade').value=S.grade;$('#cfBan').value=S.ban;$('#cfSchool').value=S.school;
 render();$('#cfRosterMsg').textContent=`${roster().length}명을 가져왔어요.`}
$('#cfFromClass').onclick=()=>{const C=classData();if(!C){$('#cfRosterMsg').textContent='이 기기에는 우리 반 교실 명단이 없어요. 우리 반 교실 → 선생님 설정에서 먼저 넣어 주세요.';return}
 const sel=$('#cfClassSel');if(C.L.length<2){sel.hidden=true;useClass(C.L[0],C.D);return}
 sel.innerHTML='<option value="">반 고르기…</option>'+C.L.map((c,i)=>`<option value="${i}">${esc(c.name)}</option>`).join('');sel.hidden=false;sel.focus();
 sel.onchange=()=>{if(sel.value!=='')useClass(C.L[+sel.value],C.D)}};

/* ── 단추 채우기 ── */
$('#cfKinds').innerHTML=Object.entries(KINDS).map(([k,v])=>`<button type="button" role="radio" data-k="${k}"><b>${v.nm}</b><small>${v.sub}</small></button>`).join('');
$('#cfKinds').onclick=e=>{const b=e.target.closest('button');if(!b)return;S.kind=b.dataset.k;cur=0;render()};
$('#segFrame').innerHTML=FRAMES.map(([k,n])=>`<button type="button" data-v="${k}"><svg viewBox="0 0 105 148.5" aria-hidden="true">${frameSvg(k,105,148.5,.5,'#22406E','0').svg}</svg>${n}</button>`).join('');
$('#segColor').innerHTML=COLORS.map(([c,n])=>`<button type="button" data-v="${c}" title="${n}" aria-label="${n}" style="--sw:${c}"></button>`).join('');
const drawEmbBtns=()=>{$('#segEmb').innerHTML=EMBS.map(([k,n])=>`<button type="button" data-v="${k}">${k?embSvg(k,S.color):'<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M30 30 70 70M70 30 30 70" stroke="#9AA3AE" stroke-width="4"/></svg>'}${n}</button>`).join('')};
drawEmbBtns();
$('#cfFonts').innerHTML=FONTS.map(f=>`<button type="button" data-f="${f.k}" style="font-family:${famOf(f).replace(/"/g,'&quot;')};font-weight:${f.b}">${f.nm}</button>`).join('');
$('#cfFonts').onclick=e=>{const b=e.target.closest('button');if(!b)return;S.font=b.dataset.f;render()};
(async()=>{try{let all='';
 for(const f of FONTS){const u=`https://fonts.googleapis.com/css2?family=${encodeURIComponent(f.g).replace(/%20/g,'+')}${f.w?':wght@'+f.w:''}&text=${encodeURIComponent(f.nm)}&display=swap`;
  const r=await fetch(u);if(r.ok)all+=(await r.text()).replace(/font-family:\s*'([^']+)'/g,(m,n)=>`font-family:'hjl-${n}'`)}
 const st=document.createElement('style');st.id='cfFontBtnCss';st.textContent=all;document.head.insertBefore(st,document.head.firstChild)}catch(e){}})();
$('#cfAwardList').innerHTML=AWARDS.map(a=>`<option value="${esc(a[0])}">`).join('');
$('#cfRoleList').innerHTML=ROLES.map(r=>`<option value="${esc(r)}">`).join('');
[['segNo','noOn'],['segSeal','seal'],['segSize','size'],['segFrame','frame'],['segFill','fill']].forEach(([id,k])=>{$('#'+id).onclick=e=>{const b=e.target.closest('button');if(!b)return;S[k]=b.dataset.v;cur=0;render()}});
$('#segColor').onclick=e=>{const b=e.target.closest('button');if(!b)return;S.color=b.dataset.v;drawEmbBtns();render()};
$('#segEmb').onclick=e=>{const b=e.target.closest('button');if(!b)return;S.emb=b.dataset.v;render()};

/* ── 입력 칸 ── */
const deb=(f,ms)=>{let t;return()=>{clearTimeout(t);t=setTimeout(f,ms)}};
const reDraw=deb(()=>{save();draw();refreshFont()},300);
const reAll=deb(render,300);
$('#cfNames').value=S.names;$('#cfSchool').value=S.school;$('#cfGrade').value=S.grade;$('#cfBan').value=S.ban;$('#cfBlankN').value=S.blankN;
$('#cfAward').value=S.award;$('#cfReason').value=S.reason;$('#cfCourse').value=S.course;$('#cfRole').value=S.role;
$('#cfDate').value=S.date;$('#cfGiver').value=S.giver;$('#cfOrg').value=S.org;$('#cfNoPre').value=S.noPre;$('#cfNoStart').value=S.noStart;
$('#cfNames').oninput=()=>{S.names=$('#cfNames').value;reAll()};
[['cfSchool','school'],['cfGrade','grade'],['cfBan','ban'],['cfCourse','course'],['cfDate','date'],['cfGiver','giver'],['cfOrg','org'],['cfNoPre','noPre']].forEach(([id,k])=>{$('#'+id).oninput=()=>{S[k]=$('#'+id).value;reDraw()}});
[['cfAward','award'],['cfReason','reason'],['cfRole','role']].forEach(([id,k])=>{$('#'+id).oninput=()=>{S[k]=$('#'+id).value;reDraw();clearTimeout(reAll.t2);reAll.t2=setTimeout(renderTable,600)}});
$('#cfAward').onchange=()=>{const r=AWX[S.award.trim()];if(r&&!S.reason.trim()){S.reason=r;$('#cfReason').value=r;render()}};
$('#cfNoStart').oninput=()=>{const v=parseInt($('#cfNoStart').value);if(v>0){S.noStart=v;reDraw()}};
$('#cfBlankN').oninput=()=>{const v=parseInt($('#cfBlankN').value);if(v>0){S.blankN=Math.min(100,v);reDraw()}};
$('#cfTitle').oninput=()=>{S.title[S.kind]=$('#cfTitle').value;reDraw()};
$('#cfBody').oninput=()=>{S.body[S.kind]=$('#cfBody').value;reDraw();clearTimeout(reAll.t3);reAll.t3=setTimeout(renderTpl,600)};
$('#cfSub').oninput=()=>{S.sub[S.kind]=$('#cfSub').value;reDraw()};
$('#cfExtra').oninput=()=>{S.extra[S.kind]=$('#cfExtra').value;reDraw()};
$('#cfWhoLb').oninput=()=>{S.whoLb=$('#cfWhoLb').value;reDraw()};
[['segWho','whoOn'],['segWhoPos','whoPos'],['segAlign','align']].forEach(([id,k])=>{$('#'+id).onclick=e=>{const b=e.target.closest('button');if(!b)return;S[k]=b.dataset.v;render()}});
$('#cfTpl').onchange=()=>{const t=(BODIES[S.kind]||[])[+$('#cfTpl').value];if(!t)return;const cur=(S.body[S.kind]||'').trim();
 if(cur&&!(BODIES[S.kind]||[]).some(x=>x[2]===cur)&&!confirm('지금 본문을 예시 문구로 바꿀까요? 고쳐 쓴 글은 사라져요.')){renderTpl();return}
 S.body[S.kind]=t[2];if(t[3])S.title[S.kind]=t[3];else if(TPLTITLES.has(S.title[S.kind]))S.title[S.kind]=KINDS[S.kind].title;
 render();if(!t[2])$('#cfBody').focus()};
let lastTxt='cfBody';['cfBody','cfExtra','cfSub','cfTitle'].forEach(id=>$('#'+id).addEventListener('focus',()=>{lastTxt=id}));
$('#cfKeys').onclick=e=>{const b=e.target.closest('button');if(!b)return;const el=$('#'+lastTxt),v=el.value,a=el.selectionStart??v.length,z=el.selectionEnd??v.length;
 el.value=v.slice(0,a)+b.dataset.k+v.slice(z);el.focus();el.selectionStart=el.selectionEnd=a+b.dataset.k.length;el.dispatchEvent(new Event('input'))};
$('#cfBodyReset').onclick=()=>{S.body[S.kind]=BODY[S.kind];S.title[S.kind]=KINDS[S.kind].title;S.sub[S.kind]=SUB[S.kind];S.extra[S.kind]='';render()};
$('#cfTbl').oninput=e=>{const x=e.target.closest('input.lt-in,textarea');if(!x)return;const no=x.dataset.no,o=S.ov[no]||(S.ov[no]={});o[x.dataset.f]=x.value;reDraw()};
$('#cfTbl').onchange=e=>{const c=e.target.closest('input[type=checkbox]');
 if(c){if(c.checked)delete S.off[c.dataset.no];else S.off[c.dataset.no]=1;render();return}
 const x=e.target.closest('input[data-f="a"]');if(x){const o=S.ov[x.dataset.no]||(S.ov[x.dataset.no]={}),r=AWX[x.value.trim()];if(r&&!(o.r||'').trim()){o.r=r;renderTable();draw()}}};
$('#cfListBtns').onclick=e=>{const b=e.target.closest('button');if(!b)return;const R=roster(),a=b.dataset.a;
 if(a==='spread'||a==='shift'){if(a==='shift')S.shift=(S.shift+7)%AWARDS.length;
  if(R.some(st=>{const o=S.ov[st.no];return o&&(o.a||o.r)})&&a==='spread'&&!confirm('학생마다 적어 둔 상 이름과 까닭을 예시 상으로 바꿀까요?'))return;
  R.forEach((st,i)=>{const w=AWARDS[(i+S.shift)%AWARDS.length];S.ov[st.no]=Object.assign(S.ov[st.no]||{},{a:w[0],r:w[1]})})}
 else if(a==='roles'){if(R.some(st=>(S.ov[st.no]||{}).o)&&!confirm('학생마다 적어 둔 맡은 일을 목록 차례로 바꿀까요?'))return;R.forEach((st,i)=>{(S.ov[st.no]=S.ov[st.no]||{}).o=ROLES[i%ROLES.length]})}
 else if(a==='clear'){R.forEach(st=>{const o=S.ov[st.no];if(!o)return;if(S.kind==='award'){delete o.a;delete o.r}else delete o.o})}
 else if(a==='on')S.off={};
 else if(a==='off')R.forEach(st=>S.off[st.no]=1);
 render()};
$('#cfPrev').onclick=()=>{if(cur>0){cur--;draw()}};$('#cfNext').onclick=()=>{if(cur<PG.length-1){cur++;draw()}};
$('#cfPrint').onclick=()=>doPrint();
$('#cfPdf').onclick=()=>exportAs('pdf');$('#cfHwpx').onclick=()=>exportAs('hwpx');
$('#cfClear').onclick=()=>{if(!confirm('이 기기에 저장한 명단과 설정을 지울까요?'))return;try{localStorage.removeItem(KEY)}catch(e){}location.reload()};
window.CFAPP={pages:()=>PG,state:()=>S,josa,fillBody,fillText,BODIES};
render();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>draw());
})();
