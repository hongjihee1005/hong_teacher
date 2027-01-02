/* 첫 화면을 건너뛰고 예전처럼 줄 서기부터: node -r ./skip.js n1.js A */
const pw=require('playwright'),l=pw.chromium.launch.bind(pw.chromium);
pw.chromium.launch=async o=>{const b=await l(o),n=b.newContext.bind(b);b.newContext=async c=>{const x=await n(c);await x.addInitScript(()=>{for(const k of['hj-jikimi-v1','hj-jikimi-demo1'])try{const s=JSON.parse(localStorage.getItem(k)||'{}');s.hm=Date.now()+1e12;localStorage.setItem(k,JSON.stringify(s))}catch(e){}});return x};return b};
