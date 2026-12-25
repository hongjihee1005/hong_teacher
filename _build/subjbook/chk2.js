// node chk2.js 출력.json — cover.txt의 표지 그림을 모두 그려 오류를 봄(이 폴더에서 실행)
const fs=require('fs');for(const f of ['core','bg','props','props2'])require('../changche/art/'+f+'.js');globalThis.FIG=new Function(fs.readFileSync('../mathdict/figs.js','utf8')+';return FIG')();for(const f of ['props3','props4','props5'])require('./'+f+'.js');
const out=[];for(const L of fs.readFileSync('cover.txt','utf8').split('\n')){if(!L||L[0]==='#')continue;const[k,a]=[L.slice(0,L.indexOf(' = ')),L.slice(L.indexOf(' = ')+3)];try{CCART.look=CCART.lookOf(k,1);const s=CCART.svg(a,{strict:true});if(/NaN|undefined/.test(s))console.log('NaN',k);out.push({f:'c',u:'',w:k,s})}catch(e){console.log(k,e.message)}}
if(process.argv[2])fs.writeFileSync(process.argv[2],JSON.stringify(out));console.log('표지',out.length);
