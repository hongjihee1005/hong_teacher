const {chromium}=require('playwright'),fs=require('fs');
const LN='#5b4037',SK='#fde0c8';
const G=s=>`<g stroke="${LN}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">${s}</g>`,p=(d,f='none',o='')=>`<path d="${d}" fill="${f}" ${o}/>`;
const mir=s=>s+`<g transform="translate(400 0) scale(-1 1)">${s}</g>`;
const bh=fs.readFileSync('cutehead.svg','utf8');
const face=bh.slice(bh.indexOf('<g stroke="none">'),bh.lastIndexOf('</g>'));
const FACE='M200 58C150 58 119 92 119 142C119 192 154 221 200 221C246 221 281 192 281 142C281 92 250 58 200 58Z';
const HG='#6b4a3a';
const gBack=G(p('M200 40C142 40 106 82 106 140C106 168 104 190 97 208C95 217 102 224 114 226C140 231 168 230 200 230C232 230 260 231 286 226C298 224 305 217 303 208C296 190 294 168 294 140C294 82 258 40 200 40Z',HG));
const gHead=G(p(FACE,SK)+p('M119 160C109 140 104 122 110 104C122 62 156 42 200 42C244 42 278 62 290 104C296 122 291 140 281 160C279 140 272 122 254 104C240 92 228 84 220 76C200 106 164 124 134 126C126 136 122 148 119 160Z',HG)+p('M146 80C154 69 165 62 178 59','none','stroke="#a07f6c" stroke-width="7"')+p('M250 82L268 97','none',`stroke-width="15"`)+p('M250 82L268 97','none','stroke="#ef8a80" stroke-width="7"')+face);
const inner=f=>`<g transform="translate(200 356) scale(.84 .82) translate(-200 -356)">${f.replace('<!--HEAD-->','').replace('stroke-width="5"','stroke-width="6"')}</g>`;
const short=fs.readFileSync('short.svg','utf8');
const boySit=inner(short)+bh;
/* 여자아이 앉기: 다리 자리에 무릎을 덮는 치마 */
const a=short.indexOf('<!-- 뒤쪽 다리 -->'),b=short.indexOf('<!-- 목 -->');
const skirtSit=mir(p('M194 338C182 334 166 336 158 345C153 351 153 358 158 361H194Z','#e08a7d')+p('M160 355H190','none','stroke-width="3"'))+p('M164 256C146 262 122 278 108 304C102 316 96 328 92 338C104 346 118 347 130 343C142 350 160 351 172 346C186 352 214 352 228 346C240 351 258 350 270 343C282 347 296 346 308 338C304 328 298 316 292 304C278 278 254 262 236 256Z','#e7a0ae')+p('M144 294C137 310 132 326 130 343M256 294C263 310 268 326 270 343M182 306C177 320 174 333 172 346M218 306C223 320 226 333 228 346','none','stroke-width="3.5"');
let gs=short.slice(0,a)+skirtSit+short.slice(b);
gs=gs.replace('<!-- 팔과 손','<path d="M200 226V226.1M200 246V246.1" fill="none" stroke-width="8"/><!-- 팔과 손').replace(/#bcd28a/g,'#fbe08f').replace(/#e3edd2/g,'#fbe08f').replace(/#9db06f/g,'#fffdf7');
const COL=mir(p('M200 224C190 222 184 216 182 211C172 214 168 222 172 230C182 238 196 234 200 224Z','#fffdf7','stroke-width="4"'));const girlSit=gBack+inner(gs)+G(COL)+gHead;
/* 서기: 자세마다 팔을 통째로 그림. 팔은 보는 쪽 오른쪽 기준, m()으로 뒤집음 */
const m=x=>`<g transform="translate(400 0) scale(-1 1)">${x}</g>`;
const tube=(d,c=SK)=>p(d,'none','stroke-width="28" stroke-linecap="butt"')+p(d,'none',`stroke="${c}" stroke-width="18.500"`);
const at=(x,y,r,s)=>`<g transform="translate(${x} ${y}) rotate(${r})">${s}</g>`;
const armD=p('M256 254C263 270 268 284 269 298C270 310 264 316 257 315C249 314 245 307 245 298L234 254Z',SK)+p('M246 293C253 293 255 299 251 304','none','stroke-width="3.5"');
/* 편 손(손등, 엄지는 머리 쪽) · 가리키는 손 */
const open=p('M-11.600 6C-11.600 4 -11.600 2 -12 -1C-21 -4 -25 -13 -21 -17C-17 -21 -13 -16 -10 -13V-22C-10 -33 15 -33 15 -20C15 -10 11.600 -4 11.600 6',SK)+p('M-1 -28V-18M7 -28V-18','none','stroke-width="3.5"');
const point=p('M-12 -11.600H-4C-3 -20 5 -27 11 -24C16 -21 12 -15 9 -11.600H25C36 -11.600 38 -4 34 -1C36 5 32 11.600 23 11.600H-12',SK)+p('M22 -3.500H34M21 4H33','none','stroke-width="3.5"');
const grip=p('M-13 3C-15 -8 -6 -14 3 -12C13 -11 16 -3 14 5C12 13 -9 14 -13 3Z',SK)+p('M2 -4H14M3 3H14','none','stroke-width="3.5"');
const slvD=t=>p('M216 215C242 218 254 234 259 262C249 267 239 268 229 266L228 235Z',t,'stroke="none"')+p('M216 215C242 218 254 234 259 262C249 267 239 268 229 266L228 243');
const slvU=t=>p('M214 215C234 214 254 218 271 224L264 254C254 254 245 253 237 256L222 240Z',t,'stroke="none"')+p('M214 215C234 214 254 218 271 224L264 254C254 254 245 253 237 256');
const book=p('M200 262C184 251 160 249 138 253V309C160 305 184 307 200 317C216 307 240 305 262 309V253C240 249 216 251 200 262Z','#6fa8cf')+p('M200 266C186 256 164 254 145 257V302C164 299 186 301 200 311C214 301 236 299 255 302V257C236 254 214 256 200 266ZM200 266V311','#fffdf7','stroke-width="4"')+p('M158 270C168 269 178 271 187 275M158 282C168 281 178 283 187 287M213 275C222 271 232 269 242 270M213 287C222 283 232 281 242 282','none','stroke="#c9c3bd" stroke-width="4"');
const stand=(girl,pose='')=>{const top=girl?'#fbe08f':'#bcd28a';
 const shoe=p('M160 382C153 384 149 390 149 397C149 400 151 401 154 401H190C193 401 194 399 194 396V382Z','#e08a7d')+p('M152 394H192','none','stroke-width="3"');
 let legs=girl?mir(p('M168 325V384H190V325Z',SK)+p('M167 366H191V384H167Z','#fffdf7')+shoe):mir(shoe)+p('M161 288C158 320 158 352 160 384H194L200 326L206 384H240C242 352 242 320 239 288Z','#7986a1');
 const skirt=girl?p('M162 284C156 302 149 322 144 342C180 351 220 351 256 342C251 322 244 302 238 284Z','#e7a0ae')+p('M176 316L172 344M200 318V347M224 316L228 344','none','stroke-width="3.5"'):'';
 const torso=p('M184 215L166 223C162 246 160 270 159 293C186 300 214 300 241 293C240 270 238 246 234 223L216 215Z',top)+(girl?p('M200 240V240.100M200 260V260.100','none','stroke-width="7"'):p('M163.500 252C188 256 212 256 236.500 252L238 268C212 272 188 272 162 268Z','#e3edd2','stroke="none"'));
 const col=girl?COL:p('M184 215C189 229 211 229 216 215Z','#9db06f','stroke-width="4"');
 const S=slvD(top);let back='',L=m(armD),R=armD,mid=m(S)+S,front='';
 if(pose==='raise'){R='';mid=m(S)+tube('M256 239Q300 246 315 196')+at(314.500,197.500,16.700,open)+slvU(top)}
 if(pose==='point'){R='';mid=m(S)+tube('M256 239L304 236')+at(306,235.850,-3.600,point)+slvU(top)}
 if(pose==='read'){L=R='';const a=tube('M241 251C242 272 262 288 252 301');mid=a+m(a)+S+m(S);front=book+at(255,300,0,`<g transform="scale(-1.150 1.150)">${grip}</g>`)+at(145,300,0,`<g transform="scale(1.150)">${grip}</g>`)}
 if(pose==='bag'){L=R='';back=p('M128 246C128 230 138 222 152 222H248C262 222 272 230 272 246V304C272 314 266 320 256 320H144C134 320 128 314 128 304Z','#7fa9d3')+p('M128 288H272','none','stroke-width="4"');
  const st=p('M211 216C217 230 219 248 218 272L231 274C233 248 231 230 224 216Z','#5f8fc4','stroke-width="4"'),a=tube('M241 251C243 276 254 288 230 274'),h=at(226,268,0,`<g transform="scale(-1.200 1.200)">${grip}</g>`);mid=a+m(a)+S+m(S)+st+m(st)+h+m(h)}
 /* 아래 자세는 앞에서 본 모습. 다리는 실제 사진(README)과 견주어 자세마다 통째로 그림 */
 const PD='#68748e',SD='#f2cbb0',fist=(x,y,k)=>at(x,y,0,`<g transform="scale(${k*1.15} 1.15)">${grip}</g>`),sh=(dx,dy,k)=>`<g transform="translate(${dx} ${dy}) translate(172 401) scale(${k}) translate(-172 -401)">${shoe}</g>`;
 let tilt=0,drop=0,lift=0,shW=74;
 if(pose==='cheer'){L=R='';const a=tube('M256 238Q300 240 320 184')+at(320.500,182,16,open)+slvU(top);mid=a+m(a)}
 if(pose==='run'){tilt=-7;lift=11;shW=56;
  const up2=x=>`<g transform="translate(8 -17) rotate(-10 230 360)">${x}</g>`;
  const toe=p('M214 366C211 384 218 395 231 395C244 395 250 384 247 366Z','#e08a7d')+p('M217 383C225 388 237 388 245 383','none','stroke-width="3"');
  legs=girl?sh(12,0,1)+p('M170 325L175 384H197L194 325Z',SK)+p('M173 366H198V385H174Z','#fffdf7')+`<g transform="translate(3 0) rotate(-11 230 330)">${toe+p('M218 322V362H243V322Z',SK)+p('M216 359H245V374H216Z','#fffdf7')}</g>`
   :sh(12,0,1)+up2(toe+p('M212 336L215 372H247L248 336Z',PD))+p('M161 288C160 322 166 352 169 385H203C205 356 206 332 208 312L222 288Z','#7986a1')+p('M203 300C204 314 208 326 214 335C224 348 250 343 254 328C254 312 247 298 239 288H212','#7986a1');
  L=R='';const up=tube('M243 246C250 292 274 292 290 262')+fist(290,257,-1.080),lo=tube('M239 249C246 270 262 282 282 292')+fist(286,295,-1.080);mid=m(up)+lo+S+m(S)}
 if(pose==='walk'){tilt=2;
  legs=girl?sh(8,-13,.9)+p('M170 325V370H191V325Z',SK)+p('M169 354H192V372H169Z','#fffdf7')+m(sh(6,3,1.08)+p('M173 325V386H196V325Z',SK)+p('M172 367H197V387H172Z','#fffdf7'))
   :sh(8,-13,.9)+p('M161 288C160 318 163 344 165 372H198L204 300Z',PD)+m(sh(6,3,1.08)+p('M161 288C159 320 161 354 162 387H200C202 356 203 330 203 300L190 288Z','#7986a1'));
  L=R='';const f=tube('M242 248C252 276 254 290 236 293')+fist(232,290,-1.080),bk=`<g transform="translate(-3 2) rotate(-9 246 240)">${armD}</g>`;mid=bk+S+m(f)+m(S)}
 if(pose==='chair'){drop=30;shW=92;const W='#d9a86c',W2='#c08f55';
  const seat=p('M138 262C138 254 143 250 150 250H250C257 250 262 254 262 262V350H138Z',W)+p('M138 286H262M138 316H262','none','stroke-width="4"')+p('M134 346H148V400H134ZM252 346H266V400H252Z',W2)+p('M128 338H272V354H128Z',W);
  const one=girl?p('M163 340V384H187V340Z',SK)+p('M162 366H188V385H162Z','#fffdf7'):'';
  legs=seat+mir(sh(1,0,1)+one)+(girl?p('M160 312C149 324 144 340 143 354C163 363 184 362 200 357C216 362 237 363 257 354C256 340 251 324 240 312Z','#e7a0ae')+p('M176 340L173 357M200 336V356M224 340L227 357','none','stroke-width="3.5"')
   :mir(p('M166 306C154 314 147 326 148 339C149 352 155 366 157 385H193C194 366 197 350 200 334V306Z','#7986a1','stroke="none"')+p('M149.500 345C160 357 186 358 198 344C196 358 194 370 193 385H157C155.500 368 152 356 149.500 345Z','#68748e','stroke="none"')+p('M166 306C154 314 147 326 148 339C149 352 155 366 157 385H193C194 366 197 350 200 334V306')));
  L=R='';const a=tube('M243 250C254 270 251 280 237 289')+at(230,292,35,`<g transform="scale(-1.150 1.150)">${grip}</g>`);mid=a+m(a)+S+m(S)}
 if(tilt||drop||shW!==74){const hair=girl?gBack:'',hd=girl?gHead:bh,U=x=>`<g transform="translate(0 ${drop})">${x}</g>`;
  return `<ellipse cx="200" cy="400" rx="${shW}" ry="10" fill="#e2e2e2"/><g transform="translate(0 ${-lift}) rotate(${tilt} 200 400)">`+(drop?G(legs)+U(hair)+U(G(p('M187 205V222H213V205Z',SK)+torso+mid+col)+hd):hair+G(p('M187 205V222H213V205Z',SK)+legs+skirt+torso+mid+col)+hd)+'</g>'}
 return `<ellipse cx="200" cy="400" rx="74" ry="10" fill="#e2e2e2"/>`+(girl?gBack:'')+G(p('M187 205V222H213V205Z',SK)+back+legs+skirt+L+R+torso+mid+col+front)+(girl?gHead:bh)};
const SH={
 '새캐릭터_남녀':[['서 있는 남자아이',stand(0),0],['앉은 남자아이 (정하신 그림)',boySit,44],['서 있는 여자아이',stand(1),0],['앉은 여자아이',girlSit,44]],
 '새캐릭터_자세1':[0,1].flatMap(g=>[['손 들기','raise'],['가리키기','point'],['책 읽기','read'],['가방 메기','bag']].map(q=>[q[0],stand(g,q[1]),0])),
 '새캐릭터_자세2':[0,1].flatMap(g=>[['달리기','run'],['걷기','walk'],['만세','cheer'],['의자에 앉기','chair']].map(q=>[q[0],stand(g,q[1]),0]))};
(async()=>{const br=await chromium.launch(),pg=await br.newPage({viewport:{width:1600,height:700}});for(const k in SH){const N=SH[k];await pg.setContent(`<body style="margin:0"><svg viewBox="0 10 1080 ${450*Math.ceil(N.length/4)}" width="1600" style="display:block;background:#fff">${N.map((s,i)=>`<g transform="translate(${i%4*265-60} ${(i>>2)*445})"><g transform="translate(0 ${s[2]})">${s[1]}</g><text x="200" y="444" font-family="sans-serif" font-size="16" font-weight="700" text-anchor="middle" fill="#444">${s[0]}</text></g>`).join('')}</svg>`);
await pg.locator('svg').screenshot({path:(process.argv[2]||'.')+'/'+k+'.png'})}await br.close()})()
