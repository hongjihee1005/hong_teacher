/* 창체 자료실 사용법 — 도구를 더하면 G에 한 줄(주소, 이름, 한 문장, 필요한 것) */
(()=>{
const G=[
['새 학년을 준비할 때',['classroom; teacher:point/smile@195; calendar:3월@295,150*1.3'],[['plan.html','연간 계획표','한 해 수업을 달마다 나눠 놓은 표예요. 우리 반에 맞게 고쳐요.','컴퓨터']]],
['아침 시간에',['classroom; tv@290; girl:sit/smile@180'],[['morning.html','아침 5분 안전','날짜와 계절에 맞는 이야기가 하나씩 나와요.','교실 TV']]],
['수업할 때',['classroom; teacher:point/talk@195; boy:up/smile@300','playground; girl2:stop/worry@190; boy3:wave/talk@290'],[['index.html','영상, PPT, 학습지','차시 제목을 누르면 모두 나와요.','교실 TV, 인쇄'],['role.html','역할놀이','바른 말과 행동을 몸으로 익혀요.','인쇄, 교실 TV'],['doll.html','스티커 인형','역할놀이에 쓰는 종이 인형이에요.','인쇄, 가위, 풀']]],
['수업을 마칠 때',['classroom; girl:hold/smile+=pencil@190; boy:think/smile@290','classroom; boy2:cheer/happy@190; girl3:cheer/happy@290; star@240,70'],[['check.html','배움 확인지','A4 한 장으로 풀고 답지로 확인해요.','인쇄'],['bell.html','골든벨','반 전체가 함께 문제를 풀어요.','교실 TV'],['game.html','말판놀이','모둠이 주사위를 굴리며 풀어요.','인쇄, 교실 TV'],['book.html','약속 책','아이마다 작은 책을 만들어요.','인쇄, 가위, 풀']]],
['교실과 집으로 이을 때',['hallway; poster:약속@300; girl2:point/smile@190'],[['poster.html','교실 포스터','약속과 차례를 벽에 붙여요. 색칠용도 있어요.','인쇄'],['letter.html','가정 알림장','집에서 나눌 이야기와 약속표를 보내요.','인쇄, 한글 파일']]],
['수업한 것을 적을 때',['classroom; desk@290; computer@290,165; teacher:stand/smile@190'],[['log.html','수업 기록장','한 수업을 누르면 영역마다 남은 시간이 보여요.','컴퓨터']]]];
const Q=[['5분밖에 없어요','<a href="morning.html">아침 5분 안전</a>을 열거나 <a href="check.html">배움 확인지</a>를 반 장으로 나눠 주세요.'],
['비가 와서 교실에 있어요','<a href="bell.html">골든벨</a>이나 <a href="game.html">말판놀이</a>를 교실 TV로 해 보세요.'],
['지진 대피 훈련이 있어요','<a href="index.html">자료실</a> 찾기 칸에 ‘지진’을 쓰면 그 차시가 모여요.'],
['글씨 쓰기가 어려운 1학년이에요','학생용 화면과 <a href="doll.html">스티커 인형</a>은 거의 쓰지 않고도 할 수 있어요.'],
['아이들이 기기로 하게 하고 싶어요','차시 화면의 ‘수업 안내’에서 학생용 주소를 복사하세요.'],
['영역마다 몇 시간 했는지 궁금해요','<a href="log.html">수업 기록장</a>에서 보고 엑셀이나 한글로 받으세요.']];
const $=q=>document.querySelector(q);
$('#g').innerHTML=G.map(([t,a,L],i)=>{CCART.look=i+1;return `<article><div class="pics">${a.map(x=>`<div class="pic">${CCART.svg(x,{}).replace('<svg ','<svg preserveAspectRatio="xMidYMid slice" ')}</div>`).join('')}</div><div><h3>${t}</h3>${L.map(([u,n,d,p])=>`<a href="${u}"><b>${n}</b><span>${d}</span><i>${p}</i></a>`).join('')}</div></article>`}).join('');
$('#q').innerHTML=Q.map(([q,a])=>`<li><b>${q}</b><span>${a}</span></li>`).join('');
CCART.look=0;$('#kd').innerHTML=[['girl','wave/happy'],['teacher','point/smile'],['boy','cheer/happy']].map(([w,p],i)=>`<g transform="translate(${60+i*105} 146) scale(.86)">${CCART.h.person(w,p)}</g>`).join('');
const q=qrcode(0,'M');q.addData('https://hongjihee1005.github.io/hong_teacher2/project/changche/index.html');q.make();$('#qr').innerHTML=q.createSvgTag({cellSize:4,margin:0,scalable:true});
$('#pr').onclick=()=>document.fonts.ready.then(()=>print());
})();
