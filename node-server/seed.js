const pool = require('./db');
const QUESTIONS = require('../js/questions.js');

(async () => {
  try {
    await pool.query(`CREATE TABLE IF NOT EXISTS questions (
      id INT UNSIGNED PRIMARY KEY, kategori VARCHAR(20) NOT NULL, soru TEXT NOT NULL,
      secenek_a TEXT NOT NULL, secenek_b TEXT NOT NULL, secenek_c TEXT NOT NULL, secenek_d TEXT NOT NULL,
      dogru TINYINT UNSIGNED NOT NULL, aciklama TEXT, INDEX idx_kategori (kategori)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`);
    await pool.query('DELETE FROM questions');
    const rows = QUESTIONS.map(q => [q.id, q.k, q.q, q.o[0], q.o[1], q.o[2], q.o[3], q.a, q.e]);
    await pool.query('INSERT INTO questions (id, kategori, soru, secenek_a, secenek_b, secenek_c, secenek_d, dogru, aciklama) VALUES ?', [rows]);
    console.log(`✅ ${rows.length} soru veritabanına yüklendi.`);
  } catch (e) {
    console.error('❌ Hata:', e.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
})();
