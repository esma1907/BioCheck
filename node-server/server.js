const path = require('path');
const express = require('express');
const session = require('express-session');
const bcrypt = require('bcryptjs');
const pool = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;
const ROOT = path.join(__dirname, '..');
const CATEGORIES = ['genel', 'hucre', 'iskelet', 'kas', 'sinir', 'duyu', 'dolasim', 'lenf', 'solunum', 'sindirim', 'bosaltim', 'endokrin', 'ureme', 'deri'];

app.use(express.json({ limit: '1mb' }));
app.use(session({
  name: 'biocheck.sid',
  secret: process.env.SESSION_SECRET || 'biocheck-gizli-anahtar-degistir',
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: 'lax', maxAge: 1000 * 60 * 60 * 24 * 30 }
}));

const ok = (res, data = {}) => res.json({ ok: true, ...data });
const fail = (res, msg, code = 400) => res.status(code).json({ ok: false, error: msg });
const ID_RE = /^[a-z0-9-]{1,40}$/;
const CAT_RE = /^[a-z]{2,20}$/;
const int = (v, d = 0) => { const n = parseInt(v, 10); return Number.isFinite(n) ? n : d; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const publicUser = u => ({ id: u.id, username: u.username, email: u.email });
const dbError = (res, e) => fail(res, 'Veritabanına bağlanılamadı. MySQL çalışıyor mu ve "npm run setup" yapıldı mı? (' + e.message + ')', 500);

function requireUser(req, res, next) {
  if (!req.session.uid) return fail(res, 'Bu işlem için giriş yapmalısın.', 401);
  next();
}

app.get('/api/auth/me', async (req, res) => {
  if (!req.session.uid) return ok(res, { user: null });
  try {
    const [[u]] = await pool.query('SELECT id, username, email FROM users WHERE id = ?', [req.session.uid]);
    ok(res, { user: u ? publicUser(u) : null });
  } catch (e) { dbError(res, e); }
});

app.post('/api/auth/register', async (req, res) => {
  const username = String(req.body.username || '').trim();
  const email = String(req.body.email || '').trim();
  const password = String(req.body.password || '');
  if (!/^[\p{L}0-9_.]{3,40}$/u.test(username)) return fail(res, 'Kullanıcı adı 3–40 karakter olmalı (harf, rakam, _ ve .).');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120) return fail(res, 'Geçerli bir e-posta gir.');
  if (password.length < 6) return fail(res, 'Şifre en az 6 karakter olmalı.');
  try {
    const [exists] = await pool.query('SELECT 1 FROM users WHERE username = ? OR email = ?', [username, email]);
    if (exists.length) return fail(res, 'Bu kullanıcı adı veya e-posta zaten kayıtlı.');
    const hash = await bcrypt.hash(password, 10);
    const [r] = await pool.query('INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)', [username, email, hash]);
    req.session.regenerate(err => {
      if (err) return fail(res, 'Oturum açılamadı.', 500);
      req.session.uid = r.insertId;
      ok(res, { user: { id: r.insertId, username, email } });
    });
  } catch (e) { dbError(res, e); }
});

app.post('/api/auth/login', async (req, res) => {
  const login = String(req.body.username || '').trim();
  const password = String(req.body.password || '');
  try {
    const [[u]] = await pool.query('SELECT * FROM users WHERE username = ? OR email = ? LIMIT 1', [login, login]);
    const valid = u && await bcrypt.compare(password, String(u.password_hash).replace(/^\$2y\$/, '$2a$'));
    if (!valid) return fail(res, 'Kullanıcı adı veya şifre hatalı.', 401);
    req.session.regenerate(err => {
      if (err) return fail(res, 'Oturum açılamadı.', 500);
      req.session.uid = u.id;
      ok(res, { user: publicUser(u) });
    });
  } catch (e) { dbError(res, e); }
});

app.post('/api/auth/logout', (req, res) => {
  req.session.destroy(() => { res.clearCookie('biocheck.sid'); ok(res); });
});

app.get('/api/progress', requireUser, async (req, res) => {
  const uid = req.session.uid;
  try {
    const col = async (sql) => (await pool.query(sql, [uid]))[0].map(r => Object.values(r)[0]);
    const [quiz] = await pool.query('SELECT client_id, total, correct, percent, duration_sec, cats, created_at FROM quiz_results WHERE user_id = ? ORDER BY created_at', [uid]);
    const [stats] = await pool.query('SELECT category, correct, wrong FROM category_stats WHERE user_id = ?', [uid]);
    const parse = v => { try { return typeof v === 'string' ? JSON.parse(v || '{}') : (v || {}); } catch (e) { return {}; } };
    ok(res, { data: {
      completedTopics: await col('SELECT topic_id FROM completed_topics WHERE user_id = ?'),
      favorites: await col('SELECT organ_id FROM favorites WHERE user_id = ?'),
      badges: await col('SELECT badge_id FROM badges WHERE user_id = ?'),
      activityDays: await col("SELECT DATE_FORMAT(day, '%Y-%m-%d') AS d FROM activity_days WHERE user_id = ?"),
      viewedOrgans: await col('SELECT organ_id FROM viewed_organs WHERE user_id = ?'),
      quizResults: quiz.map(r => ({
        id: r.client_id, total: r.total, correct: r.correct, percent: r.percent,
        duration: r.duration_sec, cats: parse(r.cats), date: new Date(r.created_at).toISOString()
      })),
      catStats: Object.fromEntries(stats.map(r => [r.category, { c: r.correct, w: r.wrong }]))
    } });
  } catch (e) { dbError(res, e); }
});

const addTopic = (db, uid, t) => db.query('INSERT IGNORE INTO completed_topics (user_id, topic_id) VALUES (?, ?)', [uid, t]);
const addFav = (db, uid, o) => db.query('INSERT IGNORE INTO favorites (user_id, organ_id) VALUES (?, ?)', [uid, o]);
const addViewed = (db, uid, o) => db.query('INSERT IGNORE INTO viewed_organs (user_id, organ_id) VALUES (?, ?)', [uid, o]);
const addBadge = (db, uid, b) => db.query('INSERT IGNORE INTO badges (user_id, badge_id) VALUES (?, ?)', [uid, b]);
const addDay = (db, uid, d) => /^\d{4}-\d{2}-\d{2}$/.test(String(d)) ? db.query('INSERT IGNORE INTO activity_days (user_id, day) VALUES (?, ?)', [uid, d]) : null;

async function addQuiz(db, uid, r, updateStats) {
  const id = String(r.id || '').replace(/[^a-z0-9]/g, '').slice(0, 20);
  if (!id) return;
  const total = clamp(int(r.total), 1, 100);
  const correct = clamp(int(r.correct), 0, total);
  const cats = r.cats && typeof r.cats === 'object' && !Array.isArray(r.cats) ? r.cats : {};
  const d = new Date(r.date || Date.now());
  const date = (isNaN(d) ? new Date() : d).toISOString().slice(0, 19).replace('T', ' ');
  const [ins] = await db.query(
    'INSERT IGNORE INTO quiz_results (user_id, client_id, total, correct, percent, duration_sec, cats, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    [uid, id, total, correct, Math.round(correct / total * 100), Math.max(0, int(r.duration)), JSON.stringify(cats), date]);
  if (updateStats && ins.affectedRows > 0) {
    for (const [k, v] of Object.entries(cats)) {
      if (!CAT_RE.test(k)) continue;
      await db.query(`INSERT INTO category_stats (user_id, category, correct, wrong) VALUES (?, ?, ?, ?)
                      ON DUPLICATE KEY UPDATE correct = correct + VALUES(correct), wrong = wrong + VALUES(wrong)`,
        [uid, k, Math.max(0, int(v && v.c)), Math.max(0, int(v && v.w))]);
    }
  }
}

app.post('/api/progress', requireUser, async (req, res) => {
  const uid = req.session.uid;
  const b = req.body || {};
  const idOf = v => { const s = String(v || ''); return ID_RE.test(s) ? s : null; };
  try {
    switch (b.action) {
      case 'topic': {
        const t = idOf(b.topic); if (!t) return fail(res, 'Geçersiz değer.');
        if (b.on) await addTopic(pool, uid, t); else await pool.query('DELETE FROM completed_topics WHERE user_id = ? AND topic_id = ?', [uid, t]);
        return ok(res);
      }
      case 'favorite': {
        const o = idOf(b.organ); if (!o) return fail(res, 'Geçersiz değer.');
        if (b.on) await addFav(pool, uid, o); else await pool.query('DELETE FROM favorites WHERE user_id = ? AND organ_id = ?', [uid, o]);
        return ok(res);
      }
      case 'viewed': { const o = idOf(b.organ); if (!o) return fail(res, 'Geçersiz değer.'); await addViewed(pool, uid, o); return ok(res); }
      case 'badge': { const x = idOf(b.badge); if (!x) return fail(res, 'Geçersiz değer.'); await addBadge(pool, uid, x); return ok(res); }
      case 'activity': await addDay(pool, uid, b.day); return ok(res);
      case 'quiz': await addQuiz(pool, uid, b.result || {}, true); return ok(res);
      case 'sync': {
        const d = b.data || {};
        const list = v => Array.isArray(v) ? v : [];
        const conn = await pool.getConnection();
        try {
          await conn.beginTransaction();
          for (const t of list(d.completedTopics)) if (idOf(t)) await addTopic(conn, uid, t);
          for (const o of list(d.favorites)) if (idOf(o)) await addFav(conn, uid, o);
          for (const o of list(d.viewedOrgans)) if (idOf(o)) await addViewed(conn, uid, o);
          for (const x of list(d.badges)) if (idOf(x)) await addBadge(conn, uid, x);
          for (const x of list(d.activityDays)) await addDay(conn, uid, x);
          for (const r of list(d.quizResults)) await addQuiz(conn, uid, r || {}, false);
          for (const [k, v] of Object.entries(d.catStats || {})) {
            if (!CAT_RE.test(k)) continue;
            await conn.query(`INSERT INTO category_stats (user_id, category, correct, wrong) VALUES (?, ?, ?, ?)
                              ON DUPLICATE KEY UPDATE correct = GREATEST(correct, VALUES(correct)), wrong = GREATEST(wrong, VALUES(wrong))`,
              [uid, k, Math.max(0, int(v && v.c)), Math.max(0, int(v && v.w))]);
          }
          await conn.commit();
        } catch (e) { await conn.rollback(); throw e; } finally { conn.release(); }
        return ok(res);
      }
      default: return fail(res, 'Bilinmeyen işlem.', 404);
    }
  } catch (e) { dbError(res, e); }
});

app.get('/api/health', async (req, res) => {
  try {
    const [[row]] = await pool.query('SELECT COUNT(*) AS n FROM questions');
    ok(res, { questions: row.n });
  } catch (e) { dbError(res, e); }
});

app.get('/api/questions', async (req, res) => {
  const count = clamp(int(req.query.count, 20), 10, 50);
  const cats = String(req.query.cats || '').split(',').filter(c => CATEGORIES.includes(c));
  try {
    const where = cats.length ? `WHERE kategori IN (${cats.map(() => '?').join(',')})` : '';
    const [rows] = await pool.query(
      `SELECT id, kategori, soru, secenek_a, secenek_b, secenek_c, secenek_d, dogru, aciklama
       FROM questions ${where} ORDER BY RAND() LIMIT ?`, [...cats, count]);
    ok(res, { questions: rows.map(r => ({
      id: r.id, k: r.kategori, q: r.soru,
      o: [r.secenek_a, r.secenek_b, r.secenek_c, r.secenek_d],
      a: r.dogru, e: r.aciklama
    })) });
  } catch (e) { dbError(res, e); }
});

app.get('/api/stats', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT kategori, COUNT(*) AS adet FROM questions GROUP BY kategori ORDER BY adet DESC');
    ok(res, { categories: rows });
  } catch (e) { dbError(res, e); }
});

app.get('/api/leaderboard', async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT u.username, COUNT(q.id) AS tests, AVG(q.percent) AS avg_percent, SUM(q.correct) AS total_correct
       FROM quiz_results q JOIN users u ON u.id = q.user_id
       GROUP BY u.id, u.username
       ORDER BY avg_percent DESC, total_correct DESC
       LIMIT 10`);
    ok(res, { leaders: rows.map(r => ({ ...r, avg_percent: Number(r.avg_percent), total_correct: Number(r.total_correct) })) });
  } catch (e) { dbError(res, e); }
});

app.use('/api', (req, res) => fail(res, 'Böyle bir API yok.', 404));

app.use(['/node-server', '/database'], (req, res) => res.status(404).send('Bulunamadı'));
app.use(express.static(ROOT, { extensions: ['html'], dotfiles: 'ignore' }));

app.listen(PORT, () => {
  console.log(`✅ BioCheck çalışıyor: http://localhost:${PORT}`);
  console.log(`   Veritabanı kontrolü: http://localhost:${PORT}/api/health`);
});
