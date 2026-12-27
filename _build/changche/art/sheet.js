// 목록 그림: node sheet.js out.html
const fs=require('fs');for(const f of ['core','bg','props','props2','look'])require('./'+f+'.js');const C=globalThis.CCART;const o=[];const cell=(n,s)=>{let v;try{v=C.svg(s,{strict:true})}catch(e){v='ERR '+e.message;console.log(n,e.message)}o.push(`<div><div class=b>${v}</div>${n}</div>`)};
const mode=process.argv[3];
if(mode==='bg')Object.keys(C.BG).forEach(b=>cell(b,`${b}; girl:stand@240`));
if(mode==='who'){Object.keys(C.WHO).forEach(w=>cell(w,`plain; ${w}:stand/smile@150; ${w}:wave/happy@320`));Object.keys(C.POSE).forEach(w=>cell(w,`plain:warm; boy:${w}@150; mom:${w}@330`));['helmet+pads','mask','goggles+labcoat','hardhat+vest','lifevest','rain+hood','winterhat+coat+scarf','sunhat','sling','cast','knee','burn','bandage','belt','bag','earmuff','=phone','=book','=water'].forEach(a=>cell(a,`plain:mint; girl:hold+${a}@150; boy:wave+${a}@330`))}
if(mode==='prop')Object.keys(C.PROP).forEach(w=>cell(w,`plain:warm; ${w}${['rules','chat','phonebig','board'].includes(w)?':안녕/그만해':['text','title','label','say','thinkb','banner'].includes(w)?':안전 약속':''}@240`));
fs.writeFileSync(process.argv[2],`<meta charset=utf8><style>body{margin:8px;display:grid;grid-template-columns:repeat(${mode==='prop'?10:6},1fr);gap:4px;font:12px sans-serif;background:#fff}svg{width:100%;display:block}</style>${o.join('')}`);
