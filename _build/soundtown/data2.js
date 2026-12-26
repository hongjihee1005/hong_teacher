/* 2~5단계(2026-12-26): 낱말을 글자 조각(pt)으로 나눔. 집마다 살펴볼 조각 t, 조각의 소리 sn(빈 글자는 소리 없음), 듣고 만들기에 섞는 조각 dx, 견주어 듣는 두 낱말 pr
   build.py가 조각을 어떻게 늘어놓아도 넣지 않는 말이 나오지 않는지 봄 */
(function(){
var H=function(id,sg,t,ws,dx,pr,c,d,sn){var p={},on=ws.split(', ').map(function(w){var a=w.split(' ');p[a.join('')]=a;return a.join('')});return{id:id,sg:sg,t:t.split(' '),on:on,pt:p,dx:dx.split(' '),pr:pr.split(' '),alt:[],c:c,d:d,sn:sn||{}}};
var L=[
{id:'sh',st:2,nm:'두 글자 골목',ko:'두 글자가 한 소리를 내요.',houses:[
 H('sh','sh','sh','sh i p, sh o p, f i sh, d i sh','s ch','sip ship','#B4574A','#7C362C'),
 H('ch','ch','ch','ch i n, ch i p, ch o p, ch a t','sh s','tip chip','#3F7C86','#25535B'),
 H('th','th','th','b a th, m a th, p a th, m o th','s f','mat math','#7E6A2E','#554618'),
 H('ck','ck','ck','d u ck, s o ck, l o ck, r o ck','p b','rug rock','#6A6399','#443E6B')],story:[
 {k:'b1',t:'The duck has a shop.',ko:'오리에게 가게가 있어요.'},{k:'b2',t:'A sock and a lock.',ko:'양말과 자물쇠.'},{k:'b3',t:'A fish in the shop!',ko:'가게에 온 물고기!'},
 {k:'b4',t:'The duck and the fish chat.',ko:'오리와 물고기가 이야기를 나눠요.'},{k:'b5',t:'A chip in a dish.',ko:'접시에 담긴 감자칩.'},{k:'b6',t:'A moth on the chip!',ko:'감자칩 위에 나방이!'}]},
{id:'bl',st:3,nm:'이어진 자음 골목',ko:'자음 둘이 이어져도 소리는 하나씩 나요.',houses:[
 H('_l','_l','l','f l a g, c l o ck, p l u m, s l e d','r d','lock clock','#A65568','#713444'),
 H('_r','_r','r','f r o g, c r a b, d r u m, b r i ck','l e','fog frog','#48805A','#2B563A'),
 H('s_','s_','s','s w i m, s t o p, s p i n, s k i p','z e','top stop','#356F9A','#1F4968'),
 H('_t','_nt','st nd nt mp','n e s t, h a n d, t e n t, l a m p','c i','ten tent','#A36F2D','#6E4817')],story:[
 {k:'c1',t:'A frog on a sled.',ko:'썰매를 탄 개구리.'},{k:'c2',t:'A crab has a drum.',ko:'게에게 북이 있어요.'},{k:'c3',t:'Swim, crab, swim!',ko:'헤엄쳐라, 게야, 헤엄쳐라!'},
 {k:'c4',t:'The frog and the crab skip.',ko:'개구리와 게가 줄넘기를 해요.'},{k:'c5',t:'A lamp in the tent.',ko:'천막 안의 등불.'},{k:'c6',t:'Stop! A nest on the tent!',ko:'멈춰! 천막 위에 둥지가 있어!'}]},
{id:'me',st:4,nm:'소리 없는 e 골목',ko:'끝의 e는 소리를 내지 않고, 앞 모음이 제 이름처럼 소리 나요.',houses:[
 H('a_e','a_e','a','c a p e, c a k e, t a p e, g a t e','i n','cap cape','#B65B3C','#7E3A22',{a:'_aL',e:''}),
 H('i_e','i_e','i','p i n e, k i t e, b i k e, n i n e','a m','pin pine','#4B7C49','#2D522C',{i:'_iL',e:''}),
 H('o_e','o_e','o','r o p e, c o n e, h o m e, n o t e','i b','not note','#4C6AA0','#2F456F',{o:'_oL',e:''}),
 H('u_e','u_e','u','c u b e, c u t e, m u l e, m u t e','o p','cub cube','#8A5A8E','#5E3962',{u:'_uL',e:''})],story:[
 {k:'d1',t:'The mule has a cape.',ko:'노새에게 망토가 있어요.'},{k:'d2',t:'A mule on a bike!',ko:'자전거를 탄 노새!'},{k:'d3',t:'A kite on a gate.',ko:'대문에 걸린 연.'},
 {k:'d4',t:'The mule has a note.',ko:'노새에게 쪽지가 있어요.'},{k:'d5',t:'Home, mule, home!',ko:'집으로, 노새야, 집으로!'},{k:'d6',t:'A cake and a hug!',ko:'케이크와 포옹!'}]},
{id:'vt',st:5,nm:'모음 짝 골목',ko:'모음 글자 둘이 모여 긴 소리 하나를 내요.',houses:[
 H('ai','ai','ai','r ai n, t r ai n, n ai l, s n ai l','ee a','ran rain','#3E7597','#234D66'),
 H('ee','ee','ee','t r ee, b ee, f ee t, sh ee p','ai i','ship sheep','#5E7F35','#3D551F'),
 H('oa','oa','oa','b oa t, g oa t, r oa d, s oa p','oo o','got goat','#B0673A','#774221'),
 H('oo','oo','oo','m oo n, s p oo n, r oo f, b oo t','oa u','rug roof','#6F5C9C','#493B6D')],story:[
 {k:'f1',t:'A goat in a boat.',ko:'배를 탄 염소.'},{k:'f2',t:'The goat has a spoon.',ko:'염소에게 숟가락이 있어요.'},{k:'f3',t:'Rain, rain, rain!',ko:'비, 비, 비!'},
 {k:'f4',t:'A snail on the roof.',ko:'지붕 위의 달팽이.'},{k:'f5',t:'A sheep on a train.',ko:'기차를 탄 양.'},{k:'f6',t:'The moon and the tree.',ko:'달과 나무.'}]}];
LANES.forEach(function(l){l.st=1});LANES.push.apply(LANES,L);
window.SND={k:'_c',ck:'_c',ai:'_aL',ee:'_eL',oa:'_oL',oo:'_oo'};
var add=function(o,b){for(var k in b)o[k]=b[k]};
add(KO,{ship:'배',shop:'가게',fish:'물고기',dish:'접시',chin:'턱',chip:'감자칩',chop:'썰다',chat:'이야기를 나누다',bath:'목욕',math:'수학',path:'오솔길',moth:'나방',duck:'오리',sock:'양말',lock:'자물쇠',rock:'바위',
flag:'깃발',clock:'벽시계',plum:'자두',sled:'썰매',frog:'개구리',crab:'게',drum:'북',brick:'벽돌',swim:'헤엄치다',stop:'멈추다',spin:'뱅글 돌다',skip:'줄넘기하다',nest:'둥지',hand:'손',tent:'천막',lamp:'등, 램프',
cape:'망토',cake:'케이크',tape:'테이프',gate:'대문',pine:'소나무',kite:'연',bike:'자전거',nine:'아홉, 9',rope:'밧줄',cone:'원뿔 모양',home:'집',note:'쪽지',cube:'정육면체',cute:'귀엽다',mule:'노새',mute:'소리 끄기',
rain:'비',train:'기차',nail:'못',snail:'달팽이',tree:'나무',bee:'벌',feet:'두 발',sheep:'양',boat:'작은 배',goat:'염소',road:'길, 도로',soap:'비누',moon:'달',spoon:'숟가락',roof:'지붕',boot:'장화'});
add(TIP,{sh:['입술을 앞으로 내밀고 바람을 길게 내보내요.','조용히 하라고 할 때의 ‘쉬’에서 목소리를 뺀 소리예요. s와 h를 따로 읽지 않아요.'],ch:['입술을 내밀고 혀를 잇몸 뒤에 붙였다 터뜨리며 숨만 내보내요.','‘치’에서 ‘이’를 뺀 소리예요. sh와 달리 짧게 끊겨요.'],
th:['혀끝을 윗니와 아랫니 사이에 살짝 대고 바람을 내보내요.','우리말에 없는 소리예요. s는 혀가 이 뒤에 있고, th는 혀끝이 보여요.'],ck:['c, k와 같은 소리예요. 글자는 둘이지만 한 번만 소리 내요.','짧은 모음 뒤 낱말 끝에 자주 와요.'],k:['c와 같은 소리예요. 혀 뒤쪽을 입천장에 붙였다 떼며 숨만 내보내요.','‘크’처럼 ‘으’를 붙이지 않아요.'],
ai:['알파벳 이름 a처럼 소리 나요. ‘에’에서 ‘이’로 미끄러져요.','a_e의 a와 같은 소리예요. 낱말 가운데에 자주 와요.'],ee:['알파벳 이름 e처럼 소리 나요. 입을 옆으로 당기고 ‘이’를 길게 내요.','짧은 i는 입에 힘을 빼고 짧게, ee는 당겨서 길게 내요.'],oa:['알파벳 이름 o처럼 소리 나요. ‘오’에서 ‘우’로 입술을 오므려요.','o_e의 o와 같은 소리예요.'],oo:['입술을 동그랗게 내밀고 ‘우’를 길게 내요.','book처럼 짧게 나는 낱말도 있지만 이 집의 낱말은 모두 길어요.']});
window.TIPL={a:['알파벳 이름 a처럼 소리 나요. ‘에’에서 ‘이’로 미끄러져요.','끝의 e가 알려 주는 소리예요. cap의 a와 견주어 들어요.'],i:['알파벳 이름 i처럼 소리 나요. ‘아’에서 ‘이’로 미끄러져요.','끝의 e가 알려 주는 소리예요. pin의 i와 견주어 들어요.'],o:['알파벳 이름 o처럼 소리 나요. ‘오’에서 ‘우’로 입술을 오므려요.','끝의 e가 알려 주는 소리예요. not의 o와 견주어 들어요.'],u:['알파벳 이름 u처럼 ‘유’라고 소리 나요.','끝의 e가 알려 주는 소리예요. cub의 u와 견주어 들어요.'],e:['낱말 끝의 이 e는 소리를 내지 않아요.','대신 앞에 있는 모음이 제 이름처럼 소리 나게 해요.']};
CLASH.push('ship boat','shop home','dish bath','chat mute','path road','rock brick','lock gate','skip rope','skip hop','spin top','hand feet','home hut','home roof','roof hut','swim fish','rain moon','note math','pine tree','cute cat','cute pet','sled jog','moth bug','bee bug','bath soap','stop hand','nest pine','nest tree','chop pan','mule goat','cute chat','path pine','path tree','kite flag','cone tent','cube brick','boot feet','ten nine','nine math','sum math','ten math','math note','drum hum','mute hum','chat hum','dish chip','goat sheep','sock boot','sock feet','cap cape');
})();
