const fs = require('fs');
const name = fs.readdirSync('/input')[0];
fs.writeFileSync('/output/' + name.replace(/in$/, 'out'), fs.readFileSync('/input/' + name, 'utf8').replace(/^.*\n/, '').replace(/(.)\1*/g, (s, c) => s.length + c));
