const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');

(async () => {
  let conn;
  try {
    conn = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASS || '',
      charset: 'utf8mb4',
      multipleStatements: true
    });
    const sql = fs.readFileSync(path.join(__dirname, '..', 'database', 'biocheck.sql'), 'utf8');
    await conn.query(sql);
    const [[r]] = await conn.query('SELECT COUNT(*) AS n FROM biocheck.questions');
    console.log(`✅ Veritabanı hazır: biocheck (${r.n} soru). Şimdi "npm start" yaz.`);
  } catch (e) {
    console.error('❌ Kurulum hatası:', e.message);
    console.error('   MySQL çalışıyor mu? Root şifren varsa: DB_PASS=sifren npm run setup');
    process.exitCode = 1;
  } finally {
    if (conn) await conn.end();
  }
})();
