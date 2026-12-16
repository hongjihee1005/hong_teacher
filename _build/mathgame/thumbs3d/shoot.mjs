import { createRequire } from 'module'; const require = createRequire('/home/claude/work/balloon/mc/package.json'); const puppeteer = require('puppeteer-core');
import fs from 'fs';
const exe = '/root/.cache/hyperframes/chrome/chrome-headless-shell/linux-158.0.8127.107/chrome-headless-shell-linux64/chrome-headless-shell';
const b = await puppeteer.launch({ executablePath: exe, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox', '--allow-file-access-from-files'] });
const p = await b.newPage(); p.on('pageerror', e => console.log('err', e.message)); p.on('console', m => console.log('log', m.text()));
await p.goto('file://' + process.cwd() + '/index.html');
for (const k of (process.argv[2] || 'balloon,mole,tower,rocket,invader,memory,vault,sort,ox,bingo,door,snake,race,buzz,land,ladder,tug,bingoduel,boss,relay').split(',')) {
  const d = await p.evaluate(k => window.go(k), k); fs.writeFileSync(k + '.png', Buffer.from(d.split(',')[1], 'base64')); console.log('ok', k);
}
await b.close();
