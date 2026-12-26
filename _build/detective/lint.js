// 자료 점검: 번호가 맞는지, 답 자리가 한쪽으로 몰리지 않는지
const fs=require('fs');global.window={};for(const f of ['cases.js',...[1,2,4,5,6].map(g=>`cases_g${g}.js`)])eval(fs.readFileSync(__dirname+'/'+f,'utf8'));
let bad=0;const no=(c,m)=>{bad++;console.log(c.id,m)};const pos=[0,0,0];
for(const c of window.CASES){const ok=(p,s,w)=>{if(!c.paras[p]||c.paras[p].s[s]===undefined)no(c,`${w} ${p},${s} 없는 문장`)};
 if(!c.std.length||c.fields.length!==2||c.frag.length!==3)no(c,'std·fields·frag');const all=c.paras.flatMap(p=>p.s).join(' ');for(const f of c.frag)if(!all.includes(f))no(c,'글에 없는 낱말 '+f);
 for(const s of c.steps){if(s.type==='key')c.paras.forEach((p,i)=>{ok(i,p.k,'key');p.s.forEach((_,j)=>{if(j!==p.k&&!p.why[j])no(c,`why ${i},${j}`)});if(!p.ok)no(c,'ok '+i)});
  if(s.type==='order')c.paras.forEach((p,i)=>{if(!p.ok||i&&!p.wait)no(c,'order '+i)});
  if(s.type==='pick'){if(s.opts.filter(o=>o.ok).length!==1||s.opts.some(o=>!o.ok&&!o.w))no(c,'pick');if(Array.isArray(s.list))s.list.forEach(e=>ok(...e,'list'))}
  for(const x of s.items||[]){(x.ev||x.hit||(x.p===undefined&&x.t?[]:[[x.p,x.s]])).forEach(e=>ok(...e,s.type));if(x.o){pos[x.a]++;if(!x.h||x.o.length!==3)no(c,'inf '+x.q)}if(s.type==='word'&&!x.w)no(c,'word')}
  if(s.type==='sort'){const a=s.items.map(x=>x.a).join('');if(/^(01)+0?$|^(10)+1?$/.test(a)||!a.includes('0')||!a.includes('1'))no(c,'나누기 답이 번갈아 나옴 '+a)}}}
console.log(window.CASES.length+'사건, 문제 '+bad+', 답 자리',pos.join('/'));
