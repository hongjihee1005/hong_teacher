/* 연습 장터 자료(2026-12-26): 낱말 사슬 CH · 처음 보는 말 NW · 어디서부터 PL · 소리판 SB. 낱말은 voice/에 녹음이 있어야 함(build.py가 봄)
   사슬은 한 번에 소리 하나만 바뀌거나 하나가 더해지게 씀. 처음 보는 말은 뜻 없는 말이라 새로 지을 때 속어가 아닌지 볼 것 */
(function(){
KO.box='상자';KO.quilt='누비이불';
TIP.q=['q는 거의 언제나 u와 함께 qu로 써요. c 소리에 w 소리를 바로 이어요.','‘쿠’라고 하지 않고 입술을 모았다가 얼른 풀어요.'];
TIP.x=['c 소리에 s 소리를 바로 이어요. 글자는 하나인데 소리는 둘이에요.','‘엑스’는 이름이에요. 낱말 끝에 자주 와요.'];
SND.q='_q';SND.x='_x';
window.CH={a:['cat hat bat mat map nap tap cap'],i:['pig big bin pin fin win wig dig'],o:['dog dot hot hop mop pop pot cot'],e:['ten hen men pen pet vet jet net'],u:['bug rug run sun sum hum hug mug'],
 m:['pan pen pet pot hot hat hut hug bug big bag'],sh:['ship shop chop chip chin','rock lock sock','path bath math'],bl:['top stop','lock clock','fog frog','net nest','ten tent','pin spin','sip skip'],
 me:['cap cape tape','pin pine nine','mule mute cute','not note'],vt:['boot boat goat','ran rain train','nail snail','ship sheep']};
window.NW={a:['vab van vap','hap hat map','jat cat jet','bap bat tap'],i:['zin zip fin','hig hip pig','mip mig lip','lig lip big'],o:['dop dot top','jop jog hop','mog mop fog','tog top dog'],
 e:['jen jet hen','nen net ten','wen wed men','ren red pen'],u:['wug bug run','lun fun bug','zum hum sun','zug zum rug'],m:['zin zen? fin','dop dip? top','jen jet hen','wug wig bug'],
 sh:['shap shop chap?','chun chin sun','thap tap math','vock lock rock'],bl:['glab crab cab','snop stop top','flig flag fig','zent tent ten'],me:['zake cake tape','vope rope hop','fipe pine fip','mune mule moon'],vt:['zoat boat boot','zail nail rain','zeep sheep zip','voon moon van']};
NW.m=['zin fin zip','dop dot top','jen jet hen','wug wig bug'];NW.sh[0]='shap shop sap';
window.PL=[['a','pan pen pin'],['i','lip lap lop'],['o','top tap tip'],['e','net nat not'],['u','bun ban bin'],['sh','ship chip sip'],['sh','math mat map'],['bl','stop top spin'],['bl','nest net ten'],['me','cape cap cake'],['me','note not net'],['vt','sheep ship chip'],['vt','goat got gate']];
/* 소리판: 묶음마다 [글자, 보기 낱말]. 짝 글자(a_e)는 소리 aL 등으로 */
window.SB=[['짧은 모음','a cat, e bed, i pig, o pot, u bug'],['자음','b bat, c cat, d dog, f fan, g gum, h hat, j jet, k kite, l lip, m mop, n net, p pen, qu quilt, r red, s sun, t ten, v van, w wig, x box, y yum, z zip'],['두 글자 한 소리','sh ship, ch chin, th bath, ck duck'],['소리 없는 e','a_e cake, i_e bike, o_e rope, u_e cube'],['모음 짝','ai rain, ee tree, oa boat, oo moon']].map(function(g){return[g[0],g[1].split(', ').map(function(x){return x.split(' ')})]});
var LP={};LANES.forEach(function(l){l.houses.forEach(function(h){if(h.pt)for(var w in h.pt)LP[w]=h.pt[w]})});
window.TOK=function(w){return LP[w]||w.match(/sh|ch|th|ck|qu|ai|ee|oa|oo|./g)};
/* 낱말의 소리: [{g 글자, k 소리판 이름, s 녹음}], 소리 없는 e는 s가 빈 글자 */
var LG={a:'_aL',i:'_iL',o:'_oL',u:'_uL'};
window.SEQ=function(w){var a=TOK(w),n=a.length,m=n>2&&a[n-1]==='e'&&LG[a[n-3]]&&!LG[a[n-2]]&&a[n-2]!=='e';return a.map(function(g,i){return m&&i===n-1?{g:g,k:'',s:''}:m&&i===n-3?{g:g,k:g+'_e',s:LG[g]}:{g:g,k:g,s:SND[g]||'_'+g}})};
var V=['a','e','i','o','u'],D=['sh','ch','th','ck'],L=['ai','ee','oa','oo'],C='b d f g h m n p s t w l r c'.split(' ');
/* 넣지 않을 짝: 빈칸 자리(_)에 그 글자를 넣으면 쓰지 않는 말이 되는 것 */
var AV={cra_:'p',spi_:'c',be_:'t',_at:'f',gu_:'n',_ine:'w',_ape:'frpv',_ube:'p',cu_e:'mn','ho_e':'r',_rick:'pd',fr_g:'i',fu_:'ckp',_ish:'b',_ig:'n',_ap:'fw',_ot:'f',_op:'r',_um:'cbd',_un:'cg',_et:'bw',_it:'st',_ag:'f',b_t:'e',f_g:'a',w_g:'o',d_ck:'i',s_ck:'u',shi_:'t',fa_:'gtp',cu_:'m',bu_:'mt',ti_:'t',pi_:'s',pu_:'s',we_:'t',ho_:'r'};
/* 고를 글자 넷: 바꿀 글자와 같은 갈래에서, 언제나 같은 것 */
function bank(b,p,a){var g=b[p],own=b.concat(a),n=b.join('').length*3+g.charCodeAt(0),o=[g],av=AV[b.map(function(x,i){return i===p?'_':x}).join('')]||'',from=V.indexOf(g)>=0&&!(g==='e'&&p===b.length-1)?V:L.indexOf(g)>=0?L:D.indexOf(g)>=0?D.slice(0,3):C;
 for(var i=0;o.length<4&&i<from.length*2;i++){var x=from[(n+i*3)%from.length];if(o.indexOf(x)<0&&av.indexOf(x)<0&&(from!==C||own.indexOf(x)<0))o.push(x)}for(i=0;o.length<4;i++)if(own.indexOf(C[i])<0&&av.indexOf(C[i])<0&&o.indexOf(C[i])<0)o.push(C[i]);
 for(i=0;i<n%4;i++)o.push(o.shift());return o}
window.BANK=bank;window.STEPS=function(id){var out=[];CH[id].forEach(function(c){c=c.split(' ');for(var i=1;i<c.length;i++){var a=TOK(c[i-1]).slice(),b=TOK(c[i]),p=0;if(a.length<b.length){while(p<a.length&&a[p]===b[p])p++;a.splice(p,0,'')}else while(a[p]===b[p])p++;
 if(a.length!==b.length||a.some(function(x,j){return j!==p&&x!==b[j]}))throw Error('사슬 '+c[i-1]+' '+c[i]);out.push({from:c[i-1],to:c[i],a:a,b:b,p:p,add:!a[p],bank:bank(b,p,a),head:i===1})}});return out};
})();
