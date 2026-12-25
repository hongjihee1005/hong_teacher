// 표준 입력의 {"키":"장면 글"}을 창체 자료실 그림 틀(_build/changche/art)로 그려 SVG로 돌려줍니다. 장면 문법은 그 폴더 README.md
const R=__dirname+'/../../../_build/changche/art/';for(const f of ['core','bg','props','props2'])require(R+f+'.js');
const q=JSON.parse(require('fs').readFileSync(0,'utf8')),o={};CCART.look=q.look||0;
for(const k in q.p)o[k]=CCART.svg(q.p[k],{strict:true});process.stdout.write(JSON.stringify(o));
