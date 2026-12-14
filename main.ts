const fs = require('fs');
const file = fs.readdirSync('/input')[0];
fs.writeFileSync('/output/' + file.replace('.in', '.out'), fs.readFileSync('/input/' + file, 'utf8').replace(/.*\n/, '').replace(/(.)\1*/g, (s, c) => s.length + c));
