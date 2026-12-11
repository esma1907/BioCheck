const fs = require('fs'), path = require('path');
const Q = require('../js/questions.js');
const esc = s => "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
let sql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
sql += '\n-- 500 soru\nDELETE FROM questions;\nINSERT INTO questions (id, kategori, soru, secenek_a, secenek_b, secenek_c, secenek_d, dogru, aciklama) VALUES\n';
sql += Q.map(q => `(${q.id}, ${esc(q.k)}, ${esc(q.q)}, ${q.o.map(esc).join(', ')}, ${q.a}, ${esc(q.e)})`).join(',\n') + ';\n';
fs.writeFileSync(path.join(__dirname, 'biocheck.sql'), sql);
console.log('biocheck.sql oluşturuldu:', Q.length, 'soru');
