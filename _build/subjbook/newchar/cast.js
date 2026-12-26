const {chromium}=require('playwright'),fs=require('fs');
const LN='#5b4037',SK='#fde0c8';
const G=s=>`<g stroke="${LN}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">${s}</g>`,p=(d,f='none',o='')=>`<path d="${d}" fill="${f}" ${o}/>`;
const mir=s=>s+`<g transform="translate(400 0) scale(-1 1)">${s}</g>`;
const BH=fs.readFileSync('cutehead.svg','utf8');
const bh=BH,face=bh.slice(bh.indexOf('<g stroke="none">'),bh.lastIndexOf('</g>'));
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
/* 표정: 눈·눈썹·입만 바꿈 */
const GH=gHead,D='#38261f',el=(x,y,a,b,f)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="none"/>`,ck=el(145,180,13,8,'#f8bcae')+el(255,180,13,8,'#f8bcae');
const eye=(dx,dy,k=1)=>[165,235].map(x=>el(x,157,10*k,13.5*k,D)+el(x+3.5+dx,151.5+dy,4*k,4*k,'#fff')).join('');
const FX={
 wow:ck+[165,235].map(x=>el(x,157,12,15.5,D)+el(x+4,150,5,5,'#fff')+el(x-4,164,2.5,2.5,'#fff')).join('')+mir(p('M153 133Q163 125 174 130','none','stroke-width="4.5"'))+p('M200 177C208 177 211 183 211 190C211 198 207 203 200 203C193 203 189 198 189 190C189 183 192 177 200 177Z','#c9524f','stroke-width="4"'),
 sad:ck+eye(0,0,.92)+mir(p('M152 141Q163 138 174 130','none','stroke-width="4.5"'))+p('M189 193Q200 182 211 193','none','stroke-width="4.5"')+p('M247 170C253 178 256 183 256 187C256 192 252 195 247 195C242 195 238 192 238 187C238 183 241 178 247 170Z','#a9d8ef','stroke-width="3"'),
 think:ck+[165,235].map(x=>el(x,157,10,13.5,D)+el(x+4.5,149.5,4.5,4.5,'#fff')).join('')+p('M154 137Q164 131 175 135M226 129Q238 122 248 129','none','stroke-width="4.5"')+p('M191 188Q200 184 210 187','none','stroke-width="4.5"')};
const EX=(h,k)=>k?h.replace(face,FX[k]):h;
/* 서기: 자세마다 팔을 통째로 그림. 팔은 보는 쪽 오른쪽 기준, m()으로 뒤집음 */
const m=x=>`<g transform="translate(400 0) scale(-1 1)">${x}</g>`;
const tube=(d,c=SK)=>p(d,'none','stroke-width="28" stroke-linecap="butt"')+p(d,'none',`stroke="${c}" stroke-width="18.500"`);
const at=(x,y,r,s)=>`<g transform="translate(${x} ${y}) rotate(${r})">${s}</g>`;
const armD=p('M256 254C263 270 269 283 270 298C271 311 266 319 259 318C253 317 250 312 249.500 306C249 312 239.500 312 239.500 304C239.500 297 243 293 242.500 287L234 254Z',SK)+p('M249.500 306L251.500 296','none','stroke-width="3.5"');
/* 편 손(손등, 엄지는 머리 쪽) · 가리키는 손 */
const open=p('M-11.600 6C-11.600 4 -11.600 2 -12 -1C-21 -4 -25 -13 -21 -17C-17 -21 -13 -16 -10 -13V-23C-10 -31 -2 -31 -2 -26C-1 -33 7 -33 7 -27C8 -31 15 -30 15 -22C15 -10 11.600 -4 11.600 6',SK)+p('M-2 -26V-17M7 -27V-17','none','stroke-width="3.5"');
const point=p('M-12 -11.600H-4C-3 -20 5 -27 11 -24C16 -21 12 -15 9 -11.600H27C34 -11.600 35 -4 31 -4C38 -4 38 4 32 4C35 5 32 11.600 25 11.600H-12',SK)+p('M31 -4H21M32 4H21','none','stroke-width="3.5"');
const grip=p('M-13 3C-15 -8 -6 -14 3 -12C11 -12 14 -6 12 -4C17 -3 17 2 13 3C15 8 9 11 2 11C-6 11 -12 9 -13 3Z',SK)+p('M12 -4H3M13 3H4','none','stroke-width="3.5"');
const fist2=(x,y,k)=>at(x,y,0,`<g transform="scale(${k*1.1} 1.1)">${grip}</g>`);
const slvD=t=>p('M216 215C242 218 254 234 259 262C252 266 245 267 238 266L228 263L226 235Z',t,'stroke="none"')+p('M216 215C242 218 254 234 259 262C252 266 245 267 238 266','none');
const slvU=t=>p('M214 215C234 214 254 218 271 224L264 254C254 254 245 253 237 256L222 240Z',t,'stroke="none"')+p('M214 215C234 214 254 218 271 224L264 254C254 254 245 253 237 256');
const book=p('M200 262C184 251 160 249 138 253V309C160 305 184 307 200 317C216 307 240 305 262 309V253C240 249 216 251 200 262Z','#6fa8cf')+p('M200 266C186 256 164 254 145 257V302C164 299 186 301 200 311C214 301 236 299 255 302V257C236 254 214 256 200 266ZM200 266V311','#fffdf7','stroke-width="4"')+p('M158 270C168 269 178 271 187 275M158 282C168 281 178 283 187 287M213 275C222 271 232 269 242 270M213 287C222 283 232 281 242 282','none','stroke="#c9c3bd" stroke-width="4"');
const stand=(girl,pose='',ex='')=>{const bh=EX(BH,ex),gHead=EX(GH,ex),top=girl?'#fbe08f':'#bcd28a';
 const shoe=p('M160 382C153 384 149 390 149 397C149 400 151 401 154 401H190C193 401 194 399 194 396V382Z','#e08a7d')+p('M152 394H192','none','stroke-width="3"');
 let legs=girl?mir(p('M168 325V384H190V325Z',SK)+p('M167 366H191V384H167Z','#fffdf7')+shoe):mir(shoe)+p('M161 288C158 320 158 352 160 384H194L200 326L206 384H240C242 352 242 320 239 288Z','#7986a1');
 let skirt=girl?p('M162 284C156 302 149 322 144 342C180 351 220 351 256 342C251 322 244 302 238 284Z','#e7a0ae')+p('M176 316L172 344M200 318V347M224 316L228 344','none','stroke-width="3.5"'):'';
 const torso=p('M184 215L166 223C162 246 160 270 159 293C186 300 214 300 241 293C240 270 238 246 234 223L216 215Z',top)+(girl?p('M200 240V240.100M200 260V260.100','none','stroke-width="7"'):p('M163 270C188 274 212 274 237 270L238 283C212 288 188 288 162 283Z','#e3edd2','stroke="none"'));
 const col=girl?COL:p('M184 215C189 229 211 229 216 215Z','#9db06f','stroke-width="4"');
 const S=slvD(top);let HB2='',back='',L=m(armD),R=armD,mid=m(S)+S,front='';
 if(pose==='raise'){R='';mid=m(S)+tube('M256 239Q300 246 315 196')+at(314.500,197.500,16.700,open)+slvU(top)}
 if(pose==='point'){R='';mid=m(S)+tube('M256 239L304 236')+at(306,235.850,-3.600,point)+slvU(top)}
 if(pose==='read'){L=R='';const a=tube('M246 255C247 274 262 288 252 301');mid=a+m(a)+S+m(S);front=book+at(255,300,0,`<g transform="scale(-1.150 1.150)">${grip}</g>`)+at(145,300,0,`<g transform="scale(1.150)">${grip}</g>`)}
 let over='';if(pose==='think'){R='';mid=m(S)+S+p('M260 262C267 280 261 297 245 294C233 291 227 268 227 238L246 234C246 246 247 254 249 261Z',SK,'stroke="none"')+p('M260 262C267 280 261 297 245 294C233 291 227 268 227 238M246 234C246 246 247 254 249 261','none');over=G(at(236,225,-8,`<g transform="scale(-1.200 1.200)">${grip}</g>`))}
 if(pose==='bag'){L=R='';back=p('M128 246C128 230 138 222 152 222H248C262 222 272 230 272 246V304C272 314 266 320 256 320H144C134 320 128 314 128 304Z','#7fa9d3')+p('M128 288H272','none','stroke-width="4"');
  const st=p('M211 216C217 230 219 248 218 272L231 274C233 248 231 230 224 216Z','#5f8fc4','stroke-width="4"'),a=tube('M246 255C248 278 254 288 230 274'),h=at(226,268,0,`<g transform="scale(-1.200 1.200)">${grip}</g>`);mid=a+m(a)+S+m(S)+st+m(st)+h+m(h)}
 /* 아래 자세는 앞에서 본 모습. 다리는 실제 사진(README)과 견주어 자세마다 통째로 그림 */
 const PD='#68748e',SD='#f2cbb0',fist=(x,y,k)=>at(x,y,0,`<g transform="scale(${k*1.15} 1.15)">${grip}</g>`),sh=(dx,dy,k)=>`<g transform="translate(${dx} ${dy}) translate(172 401) scale(${k}) translate(-172 -401)">${shoe}</g>`;
 const hatK=x=>G(x);
 if(pose==='box'){L=R='';const a=tube('M244 258C247 270 262 280 254 290');L=m(a);R=a;mid=S+m(S);front=p('M146 250H254V304H146Z','#dcb078')+p('M146 250L156 238H244L254 250Z','#eac793')+p('M190 238H210V268H190Z','#f6e3bf','stroke-width="4"')+fist2(256,288,-1)+fist2(144,288,1)}
 if(pose==='lens'){R='';mid=m(S)+tube('M256 239C288 246 304 240 306 220')+slvU(top);over=G(p('M306 226V196','none','stroke-width="13"')+p('M306 226V198','none','stroke="#c98b5e" stroke-width="5"')+`<circle cx="306" cy="172" r="25" fill="#d6edf6" stroke-width="6"/>`+p('M292 168C294 161 299 157 306 156','none','stroke="#fff" stroke-width="5"')+fist2(306,218,-1))}
 if(pose==='bike'){L=R='';const T='#4a4a50',F='#e2725f',a=tube('M244 258C248 270 264 280 256 290');
  const ped=p('M150 389H190M212 371H250','none','stroke-width="7"');
  legs=girl?ped+sh(-1,-13,.95)+`<g transform="translate(400 0) scale(-1 1)">${sh(-1,-31,.95)}</g>`+p('M165 330V372H187V330ZM213 330V354H235V330Z',SK)+p('M163 356H189V374H163ZM211 340H237V356H211Z','#fffdf7')
   :ped+sh(-1,-13,.95)+`<g transform="translate(400 0) scale(-1 1)">${sh(-1,-31,.95)}</g>`+p('M161 288C154 318 154 348 157 373H189C191 346 194 322 202 304V288Z','#7986a1')+p('M239 288C250 304 254 320 250 332C247 340 245 348 244 355H212C210 338 206 320 198 304V288Z','#7986a1');
  L=m(a);R=a;mid=S+m(S);
  front=`<ellipse cx="200" cy="364" rx="13" ry="45" fill="${T}"/><ellipse cx="200" cy="364" rx="4" ry="34" fill="#d9d9dc" stroke="none"/>`+p('M200 288V318M187 366V330C187 316 213 316 213 330V366','none','stroke-width="13"')+p('M200 288V318M187 366V330C187 316 213 316 213 330V366','none',`stroke="${F}" stroke-width="5"`)
   +p('M142 288C164 288 172 298 200 298C228 298 236 288 258 288','none','stroke-width="13"')+p('M142 288C164 288 172 298 200 298C228 298 236 288 258 288','none','stroke="#c9ccd2" stroke-width="5"')+`<circle cx="200" cy="309" r="11" fill="#fff3b8"/>`+fist2(256,288,-1)+fist2(144,288,1);
  over=G(p('M125 118C127 160 146 206 186 220M275 118C273 160 254 206 214 220','none','stroke="#6d7b8f" stroke-width="5"')+p('M110 124C100 64 142 22 200 22C258 22 300 64 290 124C264 108 232 102 200 102C168 102 136 108 110 124Z',girl?'#f2a3ae':'#7fb2d6')+p('M200 36V84M164 46C158 58 156 74 157 90M236 46C242 58 244 74 243 90','none','stroke-width="9"'))}
 if(pose==='hanbok'){L=R='';skirt='';const C1=girl?'#fbe08f':'#a9cbe0',C2=girl?'#e0808c':'#f4ecdc',C3=girl?'#c9566a':'#5f7ea8';
  const gs=girl?'#f6f1ea':'#5d5a5c',sho=p('M150 384C146 396 150 401 158 401H190C194 401 195 396 194 384Z',gs);
  legs=girl?mir(sho)+p('M170 244C152 296 126 346 116 382C168 397 232 397 284 382C274 346 248 296 230 244Z',C2)+p('M176 300C168 330 160 358 154 387M200 300V392M224 300C232 330 240 358 246 387','none','stroke-width="3.5"')
   :mir(sho)+p('M162 284C146 312 142 346 154 372L160 385H192C197 368 199 346 200 326C201 346 203 368 208 385H240L246 372C258 346 254 312 238 284Z',C2)+mir(p('M155 372C168 377 182 377 195 372','none',`stroke="${C3}" stroke-width="5"`));
  HB2=girl?p('M184 215L166 223C163 236 162 246 162 256C186 263 214 263 238 256C238 246 237 236 234 223L216 215Z',C1):p('M184 215L166 223C162 246 160 270 157 296C186 304 214 304 243 296C240 270 238 246 234 223L216 215Z',C1);
  const y=girl?336:312,gorum=p(`M187 246C187 270 187 ${y-20} 183 ${y}L193 ${y+2}C197 ${y-20} 197 270 195 248Z`,C3,'stroke-width="3.5"')+p(`M194 247C199 268 200 ${y-28} 201 ${y-10}L211 ${y-12}C209 ${y-30} 208 266 200 246Z`,C3,'stroke-width="3.5"'),loop=p('M190 243C202 230 221 234 224 242C221 250 204 254 190 248Z',C3,'stroke-width="3.5"'),dn=x=>`<g transform="translate(2 9)">${x}</g>`;
  const KC=girl?C3:'#6f9cbd',git=p('M182 208H218L198 242Z',SK,'stroke="none"')+p('M174 208L187 208L202 238L194 250Z',KC,'stroke-width="4"')+p('M182 211L187 210L202 238L198 243Z','#fff','stroke-width="2.5"')
   +p('M213 208L227 208C224 232 213 252 196 263L185 250C201 239 210 226 213 208Z',KC,'stroke-width="4"')+p('M213 210L219 211.500C216 228 208 240 197 248L192 244.500C204 235 211 223 213 210Z','#fff','stroke-width="2.5"');
  const sl=p('M216 215C248 219 264 240 267 262C269 286 246 302 214 293L209 270C224 270 234 262 237 250L226 235Z',C1,'stroke="none"')+p('M222 293L217 269L208 270L213 293Z','#fffdf7','stroke="none"')+p('M216 215C248 219 264 240 267 262C269 286 246 302 214 293L209 270C224 270 234 262 237 250M224 294L219 269','none');
  const hA=p('M210 272C200 268 188 272 186 279C185 287 196 293 214 291Z',SK),hB=m(hA)+m(p('M187 280L195 281','none','stroke-width="3"')),hAA=hA+p('M187 280L195 281','none','stroke-width="3"');
  mid=dn(gorum)+(girl?hA+hB:hB+hAA)+sl+m(sl)+git+dn(loop)}
 let tilt=0,drop=0,lift=0,shW=74;
 if(pose==='cheer'){L=R='';const a=tube('M256 238Q300 240 320 184')+at(320.500,182,16,open)+slvU(top);mid=a+m(a)}
 if(pose==='run'){tilt=-7;lift=11;shW=56;
  const up2=x=>`<g transform="translate(8 -17) rotate(-10 230 360)">${x}</g>`;
  const toe=p('M214 366C211 384 218 395 231 395C244 395 250 384 247 366Z','#e08a7d')+p('M217 383C225 388 237 388 245 383','none','stroke-width="3"');
  legs=girl?sh(12,0,1)+p('M170 325L175 384H197L194 325Z',SK)+p('M173 366H198V385H174Z','#fffdf7')+`<g transform="translate(3 0) rotate(-11 230 330)">${toe+p('M218 322V362H243V322Z',SK)+p('M216 359H245V374H216Z','#fffdf7')}</g>`
   :sh(12,0,1)+up2(toe+p('M212 336L215 372H247L248 336Z',PD))+p('M161 288C160 322 166 352 169 385H203C205 356 206 332 208 312L222 288Z','#7986a1')+p('M203 300C204 314 208 326 214 335C224 348 250 343 254 328C254 312 247 298 239 288H212','#7986a1');
  L=R='';const up=tube('M243 246C250 292 274 292 290 262')+fist(290,257,-1.080),lo=tube('M239 249C246 270 262 282 282 292')+fist(286,295,-1.080);L=m(up);R=lo;mid=S+m(S)}
 if(pose==='walk'){tilt=2;
  legs=girl?sh(8,-13,.9)+p('M170 325V370H191V325Z',SK)+p('M169 354H192V372H169Z','#fffdf7')+m(sh(6,3,1.08)+p('M173 325V386H196V325Z',SK)+p('M172 367H197V387H172Z','#fffdf7'))
   :sh(8,-13,.9)+p('M161 288C160 318 163 344 165 372H198L204 300Z',PD)+m(sh(6,3,1.08)+p('M161 288C159 320 161 354 162 387H200C202 356 203 330 203 300L190 288Z','#7986a1'));
  L=R='';const f=tube('M243.500 261C252 279 252 290 236 293')+fist(232,290,-1.080),bk=`<g transform="translate(-3 2) rotate(-9 246 240)">${armD}</g>`;R=bk;mid=S+m(f)+m(S)}
 if(pose==='chair'){drop=30;shW=92;const W='#d9a86c',W2='#c08f55';
  const seat=p('M138 262C138 254 143 250 150 250H250C257 250 262 254 262 262V350H138Z',W)+p('M138 286H262M138 316H262','none','stroke-width="4"')+p('M134 346H148V400H134ZM252 346H266V400H252Z',W2)+p('M128 338H272V354H128Z',W);
  const one=girl?p('M163 340V384H187V340Z',SK)+p('M162 366H188V385H162Z','#fffdf7'):'';
  legs=seat+mir(sh(1,0,1)+one)+(girl?p('M160 312C149 324 144 340 143 354C163 363 184 362 200 357C216 362 237 363 257 354C256 340 251 324 240 312Z','#e7a0ae')+p('M176 340L173 357M200 336V356M224 340L227 357','none','stroke-width="3.5"')
   :mir(p('M166 306C154 314 147 326 148 339C149 352 155 366 157 385H193C194 366 197 350 200 334V306Z','#7986a1','stroke="none"')+p('M149.500 345C160 357 186 358 198 344C196 358 194 370 193 385H157C155.500 368 152 356 149.500 345Z','#68748e','stroke="none"')+p('M166 306C154 314 147 326 148 339C149 352 155 366 157 385H193C194 366 197 350 200 334V306')));
  L=R='';const a=p('M258 254C262 270 260 280 258 288C261 296 260 304 258 309C256 314 250 314 248.500 311C247 316 240 316 238.500 311C236 314 231 311 230.500 305V300C229 308 218 308 217.500 300C217 293 227 290 233 283C238 276 239 268 238 258Z',SK,'stroke-width="4.500"')+p('M248.500 311V303M238.500 311L239 303','none','stroke-width="2.600"');mid=a+m(a)+S+m(S)}
 if(tilt||drop||shW!==74){const hair=girl?gBack:'',hd=girl?gHead:bh,U=x=>`<g transform="translate(0 ${drop})">${x}</g>`;
  return `<ellipse cx="200" cy="400" rx="${shW}" ry="10" fill="#e2e2e2"/><g transform="translate(0 ${-lift}) rotate(${tilt} 200 400)">`+(drop?G(legs)+U(hair)+U(G(p('M187 205V222H213V205Z',SK)+torso+mid+col)+hd):hair+G(p('M187 205V222H213V205Z',SK)+legs+skirt+L+R+torso+mid+col)+hd)+'</g>'}
 return `<ellipse cx="200" cy="400" rx="74" ry="10" fill="#e2e2e2"/>`+(girl?gBack:'')+G(p('M187 205V222H213V205Z',SK)+back+legs+skirt+L+R+(HB2||torso)+mid+(HB2?'':col)+front)+(girl?gHead:bh)+over};
/* 어른: 아이보다 머리가 작고 다리가 길다. 목은 드러내지 않음 */
const adult=o=>{const {top,inn,pant,hair,kind}=o,f=kind==='w'||kind==='gm';
 const shoe=p('M162 412C154 414 149 420 149 427C149 430 151 431 154 431H191C194 431 195 429 195 426V412Z',o.shoe);
 const legs=o.long?mir(p('M170 380V414H190V380Z',SK)+shoe)+p('M160 292C154 326 146 360 142 388C180 398 220 398 258 388C254 360 246 326 240 292Z',pant)+p('M174 340L169 388M226 340L231 388','none','stroke-width="3.5"')
  :mir(shoe)+p('M159 292C157 340 158 380 160 415H195L200 336L205 415H240C242 380 243 340 241 292Z',pant);
 const torso=p('M184 215L166 223C161 248 158 276 157 302C186 309 214 309 243 302C242 276 239 248 234 223L216 215Z',top);
 const open_=p('M184 214C186 236 189 270 190 306H210C211 270 214 236 216 214Z',inn)+(o.tie?p('M200 224L193 233L197 238L193 270L200 280L207 270L203 238L207 233Z',o.tie,'stroke-width="3.5"'):p('M200 244V244.100M200 264V264.100M200 284V284.100','none','stroke-width="5.500"'));
 const col=mir(p('M200 225L186 212L177 216C176 224 180 232 188 237Z',inn,'stroke-width="4"'));
 const hand=p('M271 296C277 316 273 333 263 333C256 333 252.500 327 252 319C250 325 240 324 240.500 315C241 309 248 306 249 296Z',SK)+p('M252 319L254 311','none','stroke-width="3"');
 const sv='M216 215C242 218 254 234 262 258C268 274 273 288 274 300L250 304C249 290 246 276 240 262';
 const arm=hand+p(sv+'L229 258L226 235Z',top,'stroke="none"')+p(sv,'none');
 return `<ellipse cx="200" cy="430" rx="78" ry="10" fill="#e2e2e2"/><g transform="translate(200 221) scale(.88) translate(-200 -221)">${G(HB[kind]||'')}</g>`+G(p('M187 205V222H213V205Z',SK)+legs+(o.under||'')+m(arm)+arm+torso+(o.front||open_)+(o.mid||'')+m(arm.slice(hand.length))+arm.slice(hand.length)+(o.cuff?o.cuff+m(o.cuff):'')+(o.nocol?'':col)+(o.over||''))+`<g transform="translate(200 221) scale(.88) translate(-200 -221)">${G(HF[kind]+(o.hat||''))}</g>`};
const ears=p('M122 145C109 140 101 149 103 161C105 173 115 179 125 174Z',SK)+p('M278 145C291 140 299 149 297 161C295 173 285 179 275 174Z',SK);
const eyA=[166,234].map(x=>el(x,157,8.5,11.5,D)+el(x+3,152.5,3.4,3.4,'#fff')).join(''),smE=mir(p('M154 160Q165 147 176 160','none','stroke-width="5.500"')),sm=p('M186 184Q200 197 214 184','none','stroke-width="5"');
const gl=mir(`<circle cx="165" cy="157" r="20" fill="none" stroke-width="4"/>`)+p('M185 155Q200 149 215 155','none','stroke-width="4"'),wr=mir(p('M139 151L133 148M139 159L132 160','none','stroke-width="3"'));
const GR='#d3d0cc',WB='#4f3b32',MB='#3f3c3b';
const HB={w:p('M200 40C140 40 106 82 106 140C106 178 100 210 92 238C90 250 100 258 116 256C140 262 170 260 200 260C230 260 260 262 284 256C300 258 310 250 308 238C300 210 294 178 294 140C294 82 260 40 200 40Z',WB),
 gm:p('M200 36C172 28 150 40 144 52C120 54 108 74 112 90C94 102 94 126 104 138C96 154 104 174 120 176H280C296 174 304 154 296 138C306 126 306 102 288 90C292 74 280 54 256 52C250 40 228 28 200 36Z',GR)};
const HF={
 w:p(FACE,SK)+p('M119 164C107 142 103 122 110 102C122 62 156 42 200 42C244 42 278 62 290 102C297 122 293 142 281 164C280 134 258 110 204 84C146 108 120 134 119 164Z',WB)+p('M146 80C154 69 165 62 178 59','none','stroke="#8a7266" stroke-width="7"')+ck+eyA+mir(p('M155 137Q165 131 175 135','none','stroke-width="4"'))+p('M187 180H213C213 191 208 197 200 197C192 197 187 191 187 180Z','#c9524f','stroke-width="4"'),
 man:ears+p(FACE,SK)+p('M117 152C106 88 142 44 200 42C262 42 294 88 283 152C277 142 274 128 273 112C250 112 180 110 150 92C146 104 136 114 128 118C127 131 123 143 117 152Z',MB)+p('M150 76C160 66 172 60 188 58','none','stroke="#7d7a77" stroke-width="7"')+ck+eyA+mir(p('M153 131Q165 125 177 130','none','stroke-width="5.500"'))+gl+sm,
 gm:p(FACE,SK)+p('M112 128C112 74 150 48 200 48C250 48 288 74 288 128L262 118L234 109L202 104L168 107L138 117Z',GR,'stroke="none"')+p('M118 150C112 128 116 108 130 100C134 84 152 78 166 86C176 74 194 74 204 84C216 74 234 76 242 88C258 84 272 92 274 106C284 114 288 130 282 150C276 136 270 126 262 120C250 124 240 120 234 112C224 118 210 116 202 108C190 116 176 116 168 110C160 120 146 124 138 120C130 128 122 138 118 150Z',GR,'stroke="none"')+p('M282 150C276 136 270 126 262 120C250 124 240 120 234 112C224 118 210 116 202 108C190 116 176 116 168 110C160 120 146 124 138 120C130 128 122 138 118 150')+p('M148 60Q160 50 174 56M208 54Q222 48 236 58M124 92Q128 80 140 76M262 76Q274 82 276 94','none','stroke-width="3.5"')+ck+smE+wr+gl.replace(/r="20"/g,'r="21"')+sm,
 gp:ears+p('M200 52C150 52 119 90 119 142C119 192 154 221 200 221C246 221 281 192 281 142C281 90 250 52 200 52Z',SK)+mir(p('M118 156C102 148 100 126 110 112C114 96 126 84 140 80C142 94 138 106 132 114C130 130 126 146 118 156Z',GR))+p('M178 66Q200 58 222 66','none','stroke-width="3"')+ck+smE+wr+mir(p('M151 136Q164 126 178 134','none',`stroke="${LN}" stroke-width="11"`)+p('M151 136Q164 126 178 134','none',`stroke="${GR}" stroke-width="5"`))+sm};
const Y='#f7d774',band=(y,h,c)=>p(`M159 ${y}C186 ${y+6} 214 ${y+6} 241 ${y}V${y+h}C214 ${y+h+6} 186 ${y+h+6} 159 ${y+h}Z`,c,'stroke-width="3.5"');
const JOB=[
 ['소방관',{kind:'w',top:'#e08a55',pant:'#e08a55',shoe:'#4f4a4a',nocol:1,inn:'#fff',
  front:p('M200 222V304','none')+band(272,13,Y)+p('M178 214C186 228 214 228 222 214L228 224C214 240 186 240 172 224Z','#c8703f','stroke-width="4"'),
  under:p('M160 372H196V385H160ZM204 372H240V385H204Z',Y,'stroke-width="3.5"'),cuff:p('M245 281L270 276L272.500 288L247.500 292Z',Y,'stroke-width="3.5"'),
  hat:p('M112 112C108 62 148 28 200 28C252 28 292 62 288 112Z','#d9534f')+p('M172 34C166 56 165 80 166 104M228 34C234 56 235 80 234 104','none','stroke-width="4"')+p('M98 108C132 94 268 94 302 108C308 121 296 126 284 122C240 108 160 108 116 122C104 126 92 121 98 108Z','#c24642')+p('M184 58H216V80C216 92 206 97 200 100C194 97 184 92 184 80Z',Y,'stroke-width="4"')}],
 ['경찰관',{kind:'cop',top:'#a9c6e3',pant:'#46536e',shoe:'#3c3a3e',inn:'#a9c6e3',
  front:p('M200 232V304M200 248V248.100','none','stroke-width="3.5"')+p('M200 224L193 233L197 238L193 270L200 280L207 270L203 238L207 233Z','#46536e','stroke-width="3.5"')+p('M211 250H225V259C225 265 221 268 218 269C215 268 211 265 211 259Z',Y,'stroke-width="3"'),
  over:p('M158 296C186 303 214 303 242 296V308C214 315 186 315 158 308Z','#38363a','stroke-width="4"')+p('M191 301H209V313H191Z','#d9d9dc','stroke-width="3.5"'),
  hat:p('M102 86C92 54 140 28 200 28C260 28 308 54 298 86C268 76 132 76 102 86Z','#46536e')+p('M114 84C158 74 242 74 286 84V106C242 95 158 95 114 106Z','#38435a')+p('M126 104C162 94 238 94 274 104C268 122 236 117 200 117C164 117 132 122 126 104Z','#2f3036')+`<circle cx="200" cy="74" r="10" fill="${Y}" stroke-width="4"/>`}],
 ['의사',{kind:'w',top:'#fbfaf5',pant:'#7f93ab',shoe:'#8a6350',inn:'#b9dbe0',
  mid:mir(p('M162 284L157 302C154 320 152 336 151 350C166 355 180 356 193 356L189.500 284Z','#fbfaf5','stroke="none"')+p('M157 300C154 320 152 336 151 350C166 355 180 356 193 356L189.500 284','none')+p('M161 322H180V338','none','stroke-width="3.5"')),
  over:p('M180 236C176 262 188 276 200 276C212 276 224 262 220 236M200 276V288','none','stroke="#5a6474" stroke-width="5"')+`<circle cx="200" cy="293" r="7" fill="#d9d9dc" stroke-width="4"/>`}],
 ['요리사',{kind:'man2',top:'#fbfaf5',pant:'#6b6f7c',shoe:'#4f4a4a',nocol:1,inn:'#fff',
  front:p('M187 247V247.100M213 247V247.100M187 263V263.100M213 263V263.100','none','stroke-width="7"')+p('M180 213C188 228 212 228 220 213L226 224C212 240 188 240 174 224Z','#e2725f','stroke-width="4"'),
  over:p('M158 276C186 283 214 283 242 276L246 362C216 370 184 370 154 362Z','#e9e3d6')+p('M176 304H224V322C224 330 218 334 212 334H188C182 334 176 330 176 322Z','#fbfaf5','stroke-width="3.5"'),
  hat:p('M130 84C102 78 98 38 134 34C146 10 182 8 200 20C218 8 254 10 266 34C302 38 298 78 270 84Z','#fffdf7')+p('M128 76C170 66 230 66 272 76V104C230 93 170 93 128 104Z','#fffdf7')+p('M172 44C170 52 170 58 172 64M228 44C230 52 230 58 228 64','none','stroke-width="3.5"')}]];
HF.cop=HF.man.replace(gl,'');HF.man2=HF.cop;
const SH={
 '새캐릭터_남녀':[['서 있는 남자아이',stand(0),0],['앉은 남자아이 (정하신 그림)',boySit,44],['서 있는 여자아이',stand(1),0],['앉은 여자아이',girlSit,44]],
 '새캐릭터_자세1':[0,1].flatMap(g=>[['손 들기','raise'],['가리키기','point'],['책 읽기','read'],['가방 메기','bag']].map(q=>[q[0],stand(g,q[1]),0])),
 '새캐릭터_자세2':[0,1].flatMap(g=>[['달리기','run'],['걷기','walk'],['만세','cheer'],['의자에 앉기','chair']].map(q=>[q[0],stand(g,q[1]),0])),
 '새캐릭터_표정':[0,1].flatMap(g=>[['웃음','',''],['놀람','','wow'],['슬픔','','sad'],['생각하기','think','think']].map(q=>[q[0],stand(g,q[1],q[2]),0])),
 '새캐릭터_어른':[['여자 선생님',{kind:'w',top:'#7fa6a0',inn:'#fffdf7',pant:'#6d6a7c',shoe:'#8a6350'}],['남자 선생님',{kind:'man',top:'#8fa9c9',inn:'#fffdf7',tie:'#d9836f',pant:'#6f6257',shoe:'#5f4a40'}],['할머니',{kind:'gm',top:'#d79aa6',inn:'#fdf1dc',pant:'#8d7f9e',shoe:'#8a6350',long:1}],['할아버지',{kind:'gp',top:'#a9a06f',inn:'#fffdf7',pant:'#75695f',shoe:'#5f4a40'}]].map(q=>[q[0],adult(q[1]),-20]),
 '새캐릭터_자세3':[0,1].flatMap(g=>[['상자 들기','box'],['돋보기 들기','lens'],['자전거 타기','bike'],['한복','hanbok']].map(q=>[q[0],stand(g,q[1]),0])),
 '새캐릭터_직업':JOB.map(q=>[q[0],adult(q[1]),-14])};
(async()=>{const br=await chromium.launch(),pg=await br.newPage({viewport:{width:1600,height:700}});for(const k in SH){const N=SH[k];await pg.setContent(`<body style="margin:0"><svg viewBox="0 10 1080 ${450*Math.ceil(N.length/4)}" width="1600" style="display:block;background:#fff">${N.map((s,i)=>`<g transform="translate(${i%4*265-60} ${(i>>2)*445})"><g transform="translate(0 ${s[2]})">${s[1]}</g><text x="200" y="444" font-family="sans-serif" font-size="16" font-weight="700" text-anchor="middle" fill="#444">${s[0]}</text></g>`).join('')}</svg>`);
await pg.locator('svg').screenshot({path:(process.argv[2]||'.')+'/'+k+'.png'})}await br.close()})()
