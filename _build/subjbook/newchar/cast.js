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
/* 서기 */
const stand=(girl)=>{const top=girl?'#fbe08f':'#bcd28a',sh='M200 0';
 const shadow=`<ellipse cx="200" cy="400" rx="74" ry="10" fill="#e2e2e2"/>`;
 const shoe=p('M160 382C153 384 149 390 149 397C149 400 151 401 154 401H190C193 401 194 399 194 396V382Z','#e08a7d')+p('M152 394H192','none','stroke-width="3"');
 const legs=girl?mir(p('M168 325V384H190V325Z',SK)+p('M167 366H191V384H167Z','#fffdf7')+shoe):mir(shoe)+p('M157 288C156 320 157 352 159 384H194L200 326L206 384H241C243 352 244 320 243 288Z','#7986a1');
 const skirt=girl?p('M162 284C156 302 149 322 144 342C180 351 220 351 256 342C251 322 244 302 238 284Z','#e7a0ae')+p('M176 316L172 344M200 318V347M224 316L228 344','none','stroke-width="3.5"'):'';
 const arm=mir(p('M144 254C137 270 132 284 131 298C130 310 136 316 143 315C151 314 155 307 155 298L166 254Z',SK)+p('M154 293C147 293 145 299 149 304','none','stroke-width="3.5"'));
 const torso=p('M184 215L166 223C162 246 160 270 159 293C186 300 214 300 241 293C240 270 238 246 234 223L216 215Z',top)+(girl?p('M200 240V240M200 260V260','none','stroke-width="7"'):p('M163.500 252C188 256 212 256 236.500 252L238 268C212 272 188 272 162 268Z','#e3edd2','stroke="none"'));
 const slv=mir(p('M184 215C158 218 146 234 141 262C151 267 161 268 171 266L172 235Z',top,'stroke="none"')+p('M184 215C158 218 146 234 141 262C151 267 161 268 171 266L172 243'));
 const col=girl?mir(p('M200 224C190 222 184 216 182 211C172 214 168 222 172 230C182 238 196 234 200 224Z','#fffdf7','stroke-width="4"')):p('M184 215C189 229 211 229 216 215Z','#9db06f','stroke-width="4"');
 return shadow+(girl?gBack:'')+G(p('M187 205V222H213V205Z',SK)+legs+skirt+arm.replace(/^/,'')+torso+slv+col)+(girl?gHead:bh)};
const boyStand=stand(0),girlStand=stand(1);
const N=[['서 있는 남자아이',boyStand,0],['앉은 남자아이 (정하신 그림)',boySit,44],['서 있는 여자아이',girlStand,0],['앉은 여자아이',girlSit,44]];
(async()=>{const br=await chromium.launch(),pg=await br.newPage({viewport:{width:1600,height:700}});await pg.setContent(`<body style="margin:0"><svg viewBox="0 10 1080 450" width="1600" style="display:block;background:#fff">${N.map((s,i)=>`<g transform="translate(${i*265-60} 0)"><g transform="translate(0 ${s[2]})">${s[1]}</g><text x="200" y="444" font-family="sans-serif" font-size="16" font-weight="700" text-anchor="middle" fill="#444">${s[0]}</text></g>`).join('')}</svg>`);
await pg.locator('svg').screenshot({path:'새캐릭터_남녀.png'});await br.close()})()
