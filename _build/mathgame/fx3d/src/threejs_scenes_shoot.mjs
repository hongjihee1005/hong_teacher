import { createRequire } from 'module'; import fs from 'fs';
const require = createRequire('/home/claude/work/balloon/mc/package.json'); const puppeteer = require('puppeteer-core');
const b = await puppeteer.launch({ executablePath: '/root/.cache/hyperframes/chrome/chrome-headless-shell/linux-158.0.8127.107/chrome-headless-shell-linux64/chrome-headless-shell', args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--allow-file-access-from-files'], protocolTimeout: 600000 });
const p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.message));
await p.goto('file:///home/claude/work/all/scenes.html'); await p.waitForFunction('window.ready');
fs.mkdirSync('out', { recursive: true });
const save = (n, u) => fs.writeFileSync('out/' + n, Buffer.from(u.split(',')[1], 'base64'));
const only = process.argv[2] ? process.argv[2].split(',') : null;
const K = await p.evaluate(() => window.keys);
for (const k of K.bg) if (!only || only.includes(k)) { save('bg_' + k + '.webp', await p.evaluate(k => bg(k), k)); console.log('bg', k); }
for (const k of K.sp) if (!only || only.includes(k)) { save('sp_' + k + '.png', await p.evaluate(k => sp(k), k)); console.log('sp', k); }
await b.close();
