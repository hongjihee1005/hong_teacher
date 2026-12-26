/* 낱말 그림 100×100 */
(function(){
var C=window.CAST,cat=C.cat,
cap='<path fill="#2F6FB0" d="M16 62q0-38 36-38 32 0 34 32v12H16z"/><path fill="#24568C" d="M16 60h66q14 4 14 12-24 2-80-2z"/><path fill="#F4F1E8" d="M48 26h8q10 16 8 34H40q-2-18 8-34z"/><circle cx="52" cy="24" r="4" fill="#24568C"/><path fill="#D9503F" d="M46 42h12v12H46z"/>',
fan='<path fill="#7D8AA0" d="M45 66h10v18H45z"/><path fill="#5D6980" d="M28 82h44q4 0 4 8H24q0-8 4-8z"/><circle cx="50" cy="40" r="32" fill="#E9F3F6"/><g fill="#4FA3B8"><path d="M50 40q-20-2-20-18 12-8 20 18zM50 40q2-20 18-20 8 12-18 20zM50 40q20 2 20 18-12 8-20-18zM50 40q-2 20-18 20-8-12 18-20z"/></g><circle cx="50" cy="40" r="6" fill="#D9503F"/><circle cx="50" cy="40" r="32" fill="none" stroke="#7D8AA0" stroke-width="4"/><path fill="none" stroke="#7D8AA0" stroke-width="1.500" d="M50 8v64M18 40h64M27 17l46 46M73 17L27 63"/>',
van='<path fill="#E9B44C" d="M8 30q0-6 6-6h50q5 0 8 5l12 20 9 5q3 2 3 6v18H8z"/><path fill="#C9932F" d="M8 62h88v6H8z"/><path fill="#DDEFF5" d="M16 33h20v17H16zM41 33h20v17H41zM66 33h3q2 0 3 2l8 15H66z"/><g fill="#2A2436"><circle cx="27" cy="78" r="11"/><circle cx="76" cy="78" r="11"/></g><g fill="#D6DAE2"><circle cx="27" cy="78" r="5"/><circle cx="76" cy="78" r="5"/></g><path fill="#fff" d="M90 60h6v7h-6z"/>',
mat='<path fill="#A9473C" d="M18 40h64l14 40H4z"/><path fill="#F0C56B" d="M22 46h56l2.500 7h-61zM14.500 66h71l2.500 7h-76z"/><path fill="#F4E8D0" d="M50 50l14 10-14 10-14-10z"/><path fill="none" stroke="#A9473C" stroke-width="2.500" d="M8 80v7M20 80v7M32 80v7M44 80v7M56 80v7M68 80v7M80 80v7M92 80v7"/>',
can='<path fill="#D9503F" d="M28 20h44v64q-22 9-44 0z"/><ellipse cx="50" cy="20" rx="22" ry="6.500" fill="#D6DAE2"/><ellipse cx="50" cy="20" rx="17" ry="4.500" fill="#AEB6C4"/><path fill="#8A93A6" d="M46 16h11v5H46z"/><path fill="#F4F1E8" d="M28 40q22 8 44 0v22q-22 8-44 0z"/><circle cx="50" cy="54" r="7" fill="#E9B44C"/><path fill="#B53D2F" d="M28 78q22 9 44 0v6q-22 9-44 0z"/>',
bat='<path fill="#C98D4E" d="M80 8q10 2 12 12-6 16-26 30L34 78l-8-8 28-32Q66 14 80 8z"/><path fill="#A86F37" d="M34 78l-8-8-8 8 8 8z"/><path fill="#6B4322" d="M14 78l12 12-4 4-12-12z"/><path fill="#E3B57F" d="M80 14q-12 6-20 22l4 2q8-16 18-20z"/><circle cx="76" cy="74" r="14" fill="#F8F5EC"/><path fill="none" stroke="#D9503F" stroke-width="2.200" d="M66 65q7 9 1 19M86 64q-7 9-1 20"/>',
hat='<path fill="#5B4A86" d="M28 62q-2-40 22-42 24 2 22 42z"/><path fill="#46386B" d="M4 66q46-16 92 0 0 14-46 16Q4 80 4 66z"/><path fill="#E9B44C" d="M27 52q23 8 46 0v11q-23 9-46 0z"/>',
pan='<circle cx="38" cy="52" r="33" fill="#3B4152"/><circle cx="38" cy="52" r="26" fill="#565E73"/><path fill="#8A5A34" d="M66 40l28-14q5 4 3 11L70 50z"/><path fill="#FBF8EF" d="M22 50q2-16 16-14 16-2 18 14 0 18-18 18-16-2-16-18z"/><circle cx="39" cy="52" r="8" fill="#F2B035"/>',
map='<path fill="#EFE3C4" d="M8 24l28-10 28 10 28-10v64L64 88 36 78 8 88z"/><path fill="#DCCB9F" d="M36 14l28 10v64L36 78z"/><path fill="#8FC0A0" d="M12 58q14-10 24-2v18L12 82zM64 30l24-9v22q-14 6-24 0z"/><path fill="none" stroke="#5E9FBF" stroke-width="4" d="M12 40q16-6 26 6t28 14 24 2"/><path fill="none" stroke="#D9503F" stroke-width="3" stroke-dasharray="5 4" d="M22 70q20-26 48-14"/><path fill="none" stroke="#D9503F" stroke-width="4" stroke-linecap="round" d="M68 50l10 10M78 50l-10 10"/>',
nap=C.nap,
tap='<path fill="#9DA8BA" d="M6 40h42q26 0 26 26v4H56v-4q0-8-8-8H6z"/><path fill="#7D8AA0" d="M2 34h10v30H2zM34 26h10v16H34z"/><path fill="#D9503F" d="M20 16h38v11H20z"/><path fill="#7D8AA0" d="M52 68h26v7H52z"/><path fill="#4FA3D6" d="M65 80q8 12 0 16-8-4 0-16z"/><path fill="#C4CCD9" d="M14 44h34q14 0 20 10-8-5-20-5H14z"/>';
/* 짧은 i */
var pig=C.pig(),
hair=C.hf,
wig=C.wig,
big=C.big,
dig='<path fill="#8A5F3C" d="M4 72h92v22H4z"/><path fill="#5E3E25" d="M30 72q20 26 44 0z"/><path fill="#A97A50" d="M70 72q4-16 13-16t13 16z"/><g fill="#6F4A2C"><circle cx="82" cy="65" r="2"/><circle cx="16" cy="82" r="2"/><circle cx="88" cy="84" r="2.500"/></g><path fill="#C98D4E" d="M24 14l5-4 24 38-6 4z"/><path fill="#D9503F" d="M16 14l16-10 3 5-16 10z"/><path fill="#8A93A6" d="M40 52l17-11q12 12 8 36-20-5-25-25z"/><path fill="#AEB6C4" d="M46 53l6-4q7 9 9 23-11-6-15-19z"/>',
pin='<path fill="none" stroke="#8A93A6" stroke-width="5.500" stroke-linecap="round" stroke-linejoin="round" d="M24 62h53a10.500 10.500 0 0 0 1-21L26 34"/><path fill="none" stroke="#C4CCD9" stroke-width="1.800" stroke-linecap="round" d="M28 61h48M30 34l44 6"/><path fill="#E9B44C" d="M12 28q0-5 8-5t10 6v33q-2 6-10 6t-8-6z"/><path fill="#F6D283" d="M16 29q0-3 4-3v38q-4 0-4-3z"/>',
fin='<path fill="#BFE0EC" d="M4 14h92v60H4z"/><path fill="#5D6F8A" d="M30 68Q38 26 70 16q-8 26 8 52z"/><path fill="#7F92AE" d="M36 68q8-32 28-44-20 24-18 44z"/><path fill="#3E86B5" d="M4 66q11-8 23 0t23 0 23 0 23 0v24H4z"/><path fill="none" stroke="#DDF0F7" stroke-width="3" stroke-linecap="round" d="M12 77q8-5 16 0M44 82q8-5 16 0M72 76q8-5 16 0"/>',
bin='<path fill="#4F8A6B" d="M22 34h56l-6 58H28z"/><path fill="#3B6E54" d="M35 42h6l2 42h-6zM47 42h6v42h-6zM59 42h6l-2 42h-6z"/><path fill="#3B6E54" d="M16 26h68v9H16zM40 17h20v9h-5v-4H45v4h-5z"/>',
win='<path fill="none" stroke="#D9902B" stroke-width="6" d="M30 24H14q0 24 20 26M70 24h16q0 24-20 26"/><path fill="#F2B035" d="M28 14h44q2 46-22 48-24-2-22-48z"/><path fill="#D9902B" d="M45 60h10v16H45z"/><path fill="#8A5A34" d="M30 76h40v14H30z"/><path fill="#FFF3CF" d="M50 22l4 9 10 1-7.500 6.500 2.300 9.500-8.800-5-8.800 5 2.300-9.500L36 32l10-1z"/>',
lip='<path fill="#C8364A" d="M8 50q16-22 32-24 6 0 10 5 4-5 10-5 16 2 32 24-20 4-42 4T8 50z"/><path fill="#E2566A" d="M8 50q20 4 42 4t42-4Q76 80 50 80T8 50z"/><path fill="none" stroke="#8E2032" stroke-width="3" stroke-linecap="round" d="M10 50q18 6 40 4 22 2 40-4"/><path fill="none" stroke="#F6B6BE" stroke-width="4" stroke-linecap="round" d="M34 68q14 6 28 1"/>',
zip='<path fill="#3E6DAE" d="M14 10h14l20 46v34H14zM86 10H72L52 56v34h34z"/><path fill="none" stroke="#C4CCD9" stroke-width="6" stroke-dasharray="4 3" d="M28 10l21 48M72 10L51 58"/><path fill="none" stroke="#C4CCD9" stroke-width="9" stroke-dasharray="4 3" d="M50 62v28"/><path fill="#E9B44C" d="M41 50h18l-3 16H44z"/><path fill="none" stroke="#D9902B" stroke-width="4" d="M45 66h10v18q-5 5-10 0z"/>',
rip='<path fill="#F8F5EC" d="M12 16l34-6 4 12-7 9 9 10-8 10 8 11-6 11 3 13-37 4z"/><path fill="#E9E1CB" d="M62 12l28 6-4 72-28 2-2-11 7-11-8-11 8-10-9-10 8-10z"/><path fill="none" stroke="#6D89BC" stroke-width="3" stroke-linecap="round" d="M20 30h16M20 42h22M20 54h16M20 66h22M70 34h12M70 46h12M68 58h13M70 70h11"/><path fill="none" stroke="#D9503F" stroke-width="3.500" stroke-linecap="round" d="M53 6v8M46 4l2 5M60 4l-2 5"/>',
drink='<path fill="none" stroke="#D9503F" stroke-width="5" stroke-linejoin="round" d="M22 88L32 50l30 3"/><path fill="#DDEFF5" fill-opacity=".75" d="M6 60h36l-4 34H10z"/><path fill="#F2B035" d="M7 69h34l-3 25H10z"/><path fill="none" stroke="#9DB8C4" stroke-width="2.500" d="M6 60h36l-4 34H10z"/>',
sip='<g transform="translate(22 4) scale(.8)">'+cat+C.catsip+'</g>'+'<g transform="translate(-2 -7)">'+drink+'</g>';
/* 짧은 o */
var steam='<path fill="none" stroke="#B9C4D0" stroke-width="4" stroke-linecap="round" d="M36 24q-6-6 0-12t0-10M52 22q-6-6 0-12t0-10M68 24q-6-6 0-12t0-10"/>',
pot='<path fill="#5E6B80" d="M2 46h16v10H2zM82 46h16v10H82z"/><path fill="#7F92AE" d="M14 40h72v38q0 14-14 14H28q-14 0-14-14z"/><path fill="#97A9C4" d="M22 48h8v32h-8z"/><path fill="#5E6B80" d="M10 32h80v9H10z"/><path fill="#7F92AE" d="M18 32q6-14 32-14t32 14z"/><circle cx="50" cy="15" r="6" fill="#D9503F"/>',
hot='<g transform="translate(-2 2)">'+steam+'</g><path fill="none" stroke="#C8503F" stroke-width="7" d="M74 48h8q10 0 10 12T82 72h-8"/><path fill="#D9503F" d="M18 36h58v34q0 18-18 18H36q-18 0-18-18z"/><path fill="#F3B9A8" d="M26 46h7v24h-7z"/><path fill="#8A2F24" d="M18 36h58v7H18z"/><path fill="#E9E4D6" d="M10 88h74v6H10z"/>',
dot='<rect x="10" y="10" width="80" height="80" rx="4" fill="#fff"/><path fill="none" stroke="#D6DAE2" stroke-width="2" d="M10 10h80v80H10z"/><circle cx="50" cy="50" r="13" fill="#D9503F"/>',
cot='<path fill="none" stroke="#7A5230" stroke-width="6" stroke-linecap="round" d="M20 58l22 30M42 58L20 88M58 58l22 30M80 58L58 88"/><path fill="#4F8A6B" d="M4 48h92v12H4z"/><path fill="#3B6E54" d="M4 56h92v4H4z"/><rect x="8" y="34" width="26" height="15" rx="6" fill="#FBF8EF"/><path fill="#E9B44C" d="M38 38h54q4 0 4 5v6H38z"/>',
dog=C.dog,
log='<path fill="#8A5A34" d="M20 36h62q14 4 14 20T82 76H20z"/><path fill="none" stroke="#6B4322" stroke-width="3" stroke-linecap="round" d="M44 46h26M52 57h32M42 67h22"/><path fill="#8A5A34" d="M58 38l8-18 9 4-6 16z"/><path fill="#6FA35A" d="M74 24q0-14 15-13 0 14-15 13z"/><ellipse cx="22" cy="56" rx="15" ry="20" fill="#E3B57F"/><ellipse cx="22" cy="56" rx="9.500" ry="13" fill="none" stroke="#B98248" stroke-width="2.500"/><ellipse cx="22" cy="56" rx="4" ry="6" fill="#B98248"/>',
fog='<path fill="#B7C6D2" d="M4 8h92v84H4z"/><path fill="#7F95A3" d="M22 80V46L36 22l14 24v34zM54 80V54l12-22 12 22v26z"/><path fill="#94A8B5" d="M74 80V60l8-14 9 14v20z"/><g fill="none" stroke="#F1F5F8" stroke-width="9" stroke-linecap="round"><path d="M12 44h40M64 44h20M20 60h62M10 76h34M56 76h32"/></g><path fill="none" stroke="#DCE6EC" stroke-width="7" stroke-linecap="round" d="M30 90h50M40 28h34"/>',
jog=C.jog,
mop='<path fill="#C98D4E" d="M47 4h7v52h-7z"/><path fill="#3E6DAE" d="M34 52h33v11H34z"/><g fill="none" stroke-width="8" stroke-linecap="round"><path stroke="#DDE2EA" d="M40 66q-8 12-18 20M50 66v24M61 66q8 12 18 20"/><path stroke="#F4F1E8" d="M45 66q-4 12-9 24M56 66q4 12 9 24"/></g><path fill="#9CCBE0" d="M6 92q44-8 88 0-44 8-88 0z"/>',
top='<path fill="#8A5A34" d="M46 6h8v22h-8z"/><path fill="#D9503F" d="M10 38q4-14 40-14t40 14z"/><path fill="#E9B44C" d="M10 38h80q0 10-10 20H20Q10 48 10 38z"/><path fill="#2F6FB0" d="M20 58h60Q66 74 54 82h-8Q34 74 20 58z"/><path fill="#5E6B80" d="M46 82h8l-4 11z"/><path fill="none" stroke="#B9C4D0" stroke-width="3.500" stroke-linecap="round" d="M14 78q8 12 22 14M86 78q-8 12-22 14"/>',
hop=C.hop,
pop='<path fill="#D9503F" d="M50 44L38 14l22 18L74 4l0 28 24-8-18 20 18 12-26 0 8 26-20-18-14 26-2-28-28 12 18-24L6 40z"/><path fill="#FFE3A3" d="M50 30l5 13 14-2-10 9 7 12-13-5-8 11-2-14-14-1 12-7-6-12 12 5z"/><path fill="none" stroke="#7D8AA0" stroke-width="3" stroke-linecap="round" d="M48 78q8 8 0 18"/>';
window.ART={pot:pot,hot:hot,dot:dot,cot:cot,dog:dog,log:log,fog:fog,jog:jog,mop:mop,top:top,hop:hop,pop:pop,pig:pig,wig:wig,big:big,dig:dig,pin:pin,fin:fin,bin:bin,win:win,lip:lip,zip:zip,rip:rip,sip:sip,cat:cat,cap:cap,fan:fan,van:van,mat:mat,can:can,bat:bat,hat:hat,pan:pan,map:map,nap:nap,tap:tap};
var g=function(a,x,y,s){return'<g transform="translate('+x+' '+y+') scale('+s+')">'+a+'</g>'};
var pigw=function(x,y,s,a,l,r){return g(C.hb,x-3*s,y-4*s,s*1.06)+g(C.pig(l,r),x,y,s)+g(C.hf+(a||''),x-2*s,y-6*s,s*1.04)},
tear='<path fill="#7A4A10" d="M54 4l5 9-6 5 7 5-4 7-4-7-6-4 5-6-5-5z"/>',spin='<g transform="translate(36 1) scale(.36)">'+pin+'</g>',
sky='<path fill="#CFE6EC" d="M0 0h300v146H0z"/><path fill="#8DB77A" d="M0 126h300v54H0z"/>';
/* 이야기 그림 300×180 */
window.SCENE={
 u1:sky+g(log,62,46,1.750)+g(dog,112,2,1.050),
 u2:sky+'<path fill="none" stroke="#6D93A3" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 10" d="M60 140q24-104 74-96"/>'+g(log,8,98,.720)+'<g transform="rotate(-6 180 70)">'+g(C.leap,118,16,1.250)+'</g><ellipse cx="184" cy="158" rx="42" ry="6" fill="#6E9A5C"/>',
 u3:g(dog,64,22,1.500)+g(pot,170,78,.850),
 u4:g(dog,20,34,1.350)+g(steam,170,-2,1.100)+'<path fill="#E9B44C" d="M194 172q-8-18 4-36 4 10 10 10-1-14 14-22 1 14 12 20 3-6 6-8 12 18 4 36z"/>'+g(pot,162,20,1.200),
 u5:'<g>'+[[60,38],[92,20],[128,44],[160,16],[196,40],[232,22],[76,72],[222,68],[146,70],[110,76],[188,74]].map(function(p,i){return'<g transform="translate('+p[0]+' '+p[1]+') rotate('+i*37+')"><g fill="#FFF8E3" stroke="#E3C489" stroke-width="1.500"><circle cx="-7" cy="-3" r="8"/><circle cx="6" cy="-6" r="8"/><circle cx="0" cy="7" r="8"/></g><circle r="4" fill="#F2C35B"/></g>'}).join('')+'</g>'+g('<path fill="#5E6B80" d="M2 46h16v10H2zM82 46h16v10H82z"/><path fill="#7F92AE" d="M14 40h72v38q0 14-14 14H28q-14 0-14-14z"/><path fill="#97A9C4" d="M22 48h8v32h-8z"/><path fill="#5E6B80" d="M10 32h80v9H10z"/>',88,52,1.250),
 u6:g(cot,48,8,1.850)+g(dog,142,20,.900),
 t1:sky+'<path fill="#B8926A" d="M8 104h284v7H8zM8 122h284v7H8zM22 94h9v46h-9zM92 94h9v46h-9zM200 94h9v46h-9zM270 94h9v46h-9z"/>'+g(pig,68,6,1.700),
 t2:pigw(76,22,1.500),
 t3:sky+'<path fill="#8A5F3C" d="M0 140h300v40H0z"/><path fill="#5E3E25" d="M150 140q34 40 80 0z"/><path fill="#A97A50" d="M222 140q10-32 30-32t30 32z"/><path fill="#8A5F3C" d="M176 96l8-3 4 5-7 4zM200 76l7 1 1 6-7-1zM214 98l6-3 4 5-6 4z"/>'+pigw(52,30,1.150,'',null,'M72 66q8 0 12-12')+'<path stroke="#C98D4E" stroke-width="6" stroke-linecap="round" d="M146 78l30 52"/><path fill="#8A93A6" d="M164 124l20-11q14 14 8 38-22-4-28-27z"/>',
 t4:pigw(76,22,1.500,tear)+'<path fill="none" stroke="#D9503F" stroke-width="5" stroke-linecap="round" d="M192 18l12-9M200 34l15-3M176 8l5-6"/>',
 t5:pigw(76,22,1.500,tear+spin),
 t6:pigw(110,26,1.450,'','M28 66q-8 2-9 9')+g(drink,104,42,1.150),
 s1:g(cat,75,14,1.500),
 s2:'<g transform="translate(300 0) scale(-1 1)">'+g(cat,98,2,1.050)+'</g>'+'<g transform="translate(150 178) rotate(180) translate(-90 0)">'+g(cap,-2,-14,1.720)+'</g>',
 s3:g(mat,60,38,1.800)+g(can,105,58,.900),
 s4:g(van,40,-26,2.200)+g(fan,136,49,.360),
 s5:g(bat,30,38,1.250)+g(hat,165,46,1.200),
 s6:g(nap,58,0,1.850)};
/* 물건 색을 인물에 맞게 가라앉힘 */
var SOFT={'#D9503F':'#CB6450','#B53D2F':'#A94E3D','#A9473C':'#9C5347','#2F6FB0':'#4B7390','#24568C':'#3A5C75','#3E6DAE':'#4B7390','#E9B44C':'#E0AC4C','#F2B035':'#E3AE48','#D9902B':'#C48E2F','#5B4A86':'#6C5F86','#46386B':'#544A6B','#4F8A6B':'#5C8A76','#3B6E54':'#48705F','#4FA3B8':'#6A9FAA','#4FA3D6':'#74A9C4','#C8364A':'#B9505A','#E2566A':'#CF6F76','#8E2032':'#7E3A42','#7F92AE':'#8799A8','#97A9C4':'#A5B5C1','#5E6B80':'#66737F','#CFE6EC':'#D3E2E1','#8DB77A':'#A3BB8B','#6E9A5C':'#87A274','#C98D4E':'#BC8A5A','#8A5A34':'#8A654A','#2A2436':'#3A3038'};
function soft(o){for(var k in o)o[k]=o[k].replace(/#[0-9A-F]{6}/g,function(c){return SOFT[c]||c})}soft(ART);soft(SCENE);
})();
