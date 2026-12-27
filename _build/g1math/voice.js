// 단원에서 읽을 말을 모두 모음: node voice.js u2 → JSON
const fs = require('fs'), R = f => fs.readFileSync(__dirname + '/' + f, 'utf8'); process.stdout.write(JSON.stringify(new Function(R('words.js') + (process.argv[2][0] === 'v' ? R('words2.js') : '') + '\n' + R(process.argv[2] + '.js') + '\nreturn voice()')()));
