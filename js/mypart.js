(function () {
  const $ = id => document.getElementById(id);
  const NODE = 'api';

  function render() {
    const d = Store.data, u = Store.user;
    $('userName').textContent = u ? u.username : 'Misafir Öğrenci';
    $('avatar').textContent = u ? u.username[0].toUpperCase() : '👤';
    $('userInfo').textContent = u ? `${u.email} · İlerlemen MySQL'e kaydediliyor` : 'Verilerin bu tarayıcıda saklanıyor.';
    $('logoutBtn').classList.toggle('hidden', !u);
    $('authCard').classList.toggle('hidden', !!u);

    const tests = d.quizResults.length;
    const avg = tests ? Math.round(d.quizResults.reduce((a, r) => a + r.percent, 0) / tests) : 0;
    $('kpis').innerHTML = [
      [tests, 'Tamamlanan test'], ['%' + avg, 'Ortalama başarı'], [Store.streak() + ' 🔥', 'Günlük seri'], [d.badges.length, 'Rozet']
    ].map(([b, s]) => `<div class="kpi"><b>${b}</b><span>${s}</span></div>`).join('');

    $('streakNum').textContent = Store.streak();
    const set = new Set(d.activityDays); let cal = '';
    for (let i = 27; i >= 0; i--) {
      const dt = new Date(); dt.setDate(dt.getDate() - i);
      const key = dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0');
      cal += `<i class="${set.has(key) ? 'on' : ''} ${i === 0 ? 'today' : ''}" title="${dt.toLocaleDateString('tr-TR')}"></i>`;
    }
    $('streakCal').innerHTML = cal;

    const last = d.quizResults.slice(-10);
    if (!last.length) $('chartBox').innerHTML = '<p class="muted">Henüz test çözmedin. <a href="soru-cevap.html">İlk testini başlat →</a></p>';
    else {
      const W = 520, H = 180, P = 26, step = last.length > 1 ? (W - 2 * P) / (last.length - 1) : 0;
      const pts = last.map((r, i) => [P + i * step, H - P - (r.percent / 100) * (H - 2 * P)]);
      const line = pts.map(p => p.join(',')).join(' ');
      $('chartBox').innerHTML = `<svg viewBox="0 0 ${W} ${H}" class="line-chart">
        <defs><linearGradient id="lg" x1="0" x2="1"><stop offset="0" stop-color="#1a73e8"/><stop offset="1" stop-color="#10b981"/></linearGradient>
        <linearGradient id="la" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#10b981" stop-opacity=".35"/><stop offset="1" stop-color="#10b981" stop-opacity="0"/></linearGradient></defs>
        ${[0, 50, 100].map(v => { const y = H - P - v / 100 * (H - 2 * P); return `<line x1="${P}" x2="${W - P}" y1="${y}" y2="${y}" stroke="var(--border)" stroke-dasharray="4 4"/><text x="2" y="${y + 4}" font-size="10" fill="var(--muted)">%${v}</text>`; }).join('')}
        ${pts.length > 1 ? `<polygon points="${P},${H - P} ${line} ${pts[pts.length - 1][0]},${H - P}" fill="url(#la)"/>` : ''}
        <polyline points="${line}" fill="none" stroke="url(#lg)" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
        ${pts.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#fff" stroke="#10b981" stroke-width="3"><title>%${last[i].percent} – ${new Date(last[i].date).toLocaleString('tr-TR')}</title></circle>`).join('')}
      </svg><p class="muted" style="font-size:.85rem">Son ${last.length} test · En iyi: %${Math.max(...d.quizResults.map(r => r.percent))}</p>`;
    }

    $('badgeCount').textContent = `${d.badges.length} / ${Store.BADGES.length}`;
    $('badges').innerHTML = Store.BADGES.map(b => {
      const earned = d.badges.includes(b.id);
      let prog = '';
      if (b.cat && !earned) {
        const s = d.catStats[b.cat] || { c: 0, w: 0 }, rate = s.c + s.w ? Math.round(s.c / (s.c + s.w) * 100) : 0;
        const tp = Store.TOPICS.filter(t => t.cat === b.cat), td = tp.filter(t => d.completedTopics.includes(t.id)).length;
        prog = `<small>📖 ${td}/${tp.length} konu · ✔ ${Math.min(s.c, Store.EXPERT_MIN_CORRECT)}/${Store.EXPERT_MIN_CORRECT} · %${rate}</small>`;
      }
      return `<div class="badge ${earned ? 'earned' : ''}" title="${b.desc}"><span class="bi">${b.icon}</span><b>${b.name}</b><small>${b.desc}</small>${prog}</div>`;
    }).join('');

    const sec = page => {
      const list = Store.TOPICS.filter(t => t.page === page), done = list.filter(t => d.completedTopics.includes(t.id)).length;
      return `<div style="margin-bottom:16px"><div style="display:flex;justify-content:space-between;font-weight:700"><span>${page === 'anatomi' ? '🦴 Anatomi' : '⚡ Fizyoloji'}</span><span>${done}/${list.length}</span></div>
        <div class="progress-mini" style="margin:8px 0"><i style="width:${done / list.length * 100}%"></i></div>
        <div class="cat-chips">${list.map(t => `<a class="chip ${d.completedTopics.includes(t.id) ? 'on' : ''}" href="${page}.html#${t.id}">${d.completedTopics.includes(t.id) ? '✔' : '○'} ${t.title}</a>`).join('')}</div></div>`;
    };
    $('topicsBox').innerHTML = sec('anatomi') + sec('fizyoloji');

    const favName = id => (window.ORGANS[id] || {}).ad || id.replace(/^za-/, '').replace(/-/g, ' ').replace(/^./, c => c.toUpperCase());
    $('favs').innerHTML = d.favorites.length ? d.favorites.map(id => `<span class="fav-item">⭐ <a href="canli-gosterim.html${window.ORGANS[id] ? '?organ=' + id : ''}">${favName(id)}</a><button data-id="${id}" title="Kaldır">✕</button></span>`).join('')
      : '<p class="muted">Henüz favori organın yok. <a href="canli-gosterim.html">Canlı Gösterim</a>\'de bir organa tıklayıp ☆ Favorile\'ye bas.</p>';

    const answered = Object.values(d.catStats).reduce((a, s) => a + s.c + s.w, 0);
    const totalCorrect = Store.totalCorrect();
    const studyMin = Math.round(d.quizResults.reduce((a, r) => a + (r.duration || 0), 0) / 60);
    const best = Object.entries(d.catStats).filter(([, s]) => s.c + s.w >= 5).sort((a, b) => b[1].c / (b[1].c + b[1].w) - a[1].c / (a[1].c + a[1].w))[0];
    $('stats').innerHTML = [
      [answered, 'Cevaplanan soru'], [totalCorrect, 'Doğru cevap'], [answered ? '%' + Math.round(totalCorrect / answered * 100) : '–', 'Genel doğruluk'],
      [studyMin + ' dk', 'Test süresi'], [d.viewedOrgans.length, '3D incelenen yapı'], [d.activityDays.length, 'Aktif gün'],
      [d.completedTopics.length + '/' + Store.TOPICS.length, 'Tamamlanan konu'], [best ? Store.CATS[best[0]].icon + ' ' + Store.CATS[best[0]].name : '–', 'En güçlü alan']
    ].map(([b, s]) => `<div class="kpi"><b style="font-size:1.5rem">${b}</b><span>${s}</span></div>`).join('');
    const rows = Object.entries(Store.CATS).map(([k, c]) => { const s = d.catStats[k] || { c: 0, w: 0 }, t = s.c + s.w; return [k, c, t, t ? Math.round(s.c / t * 100) : 0]; });
    $('catBars').innerHTML = '<h4 style="margin-bottom:6px">Kategoriye göre doğruluk</h4>' + rows.map(([k, c, t, p]) =>
      `<div class="bar-row"><span>${c.icon} ${c.name}</span><div class="track"><i style="width:${p}%"></i></div><span>${t ? '%' + p : '–'}</span></div>`).join('');
  }

  $('favs').addEventListener('click', e => { const b = e.target.closest('button[data-id]'); if (b) { Store.toggleFavorite(b.dataset.id); render(); } });

  document.querySelectorAll('.auth-tabs button').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.auth-tabs button').forEach(x => x.classList.toggle('on', x === b));
    $('loginForm').classList.toggle('hidden', b.dataset.tab !== 'login');
    $('registerForm').classList.toggle('hidden', b.dataset.tab !== 'register');
  }));
  const msg = (t, err) => { $('authMsg').textContent = t; $('authMsg').classList.toggle('err', !!err); };
  if (!Store.serverAvailable) msg('Giriş/kayıt için siteyi Node.js sunucusundan aç: node-server klasöründe npm start, sonra http://localhost:3000. Şu an misafir modundasın.', true);
  $('loginForm').addEventListener('submit', async e => {
    e.preventDefault(); const f = new FormData(e.target);
    try { await Store.login(f.get('username'), f.get('password')); toast('👋 Hoş geldin!'); render(); loadLeaderboard(); }
    catch (err) { msg(err.message === 'offline' ? 'Sunucuya ulaşılamadı. Node.js sunucusu (npm start) ve MySQL çalışıyor mu?' : err.message, true); }
  });
  $('registerForm').addEventListener('submit', async e => {
    e.preventDefault(); const f = new FormData(e.target);
    try { await Store.register(f.get('username'), f.get('email'), f.get('password')); toast('🎉 Hesabın oluşturuldu!'); render(); }
    catch (err) { msg(err.message === 'offline' ? 'Sunucuya ulaşılamadı. Node.js sunucusu (npm start) ve MySQL çalışıyor mu?' : err.message, true); }
  });
  $('logoutBtn').addEventListener('click', async () => { await Store.logout(); toast('Çıkış yapıldı.'); render(); });
  $('resetBtn').addEventListener('click', () => {
    if (confirm('Bu tarayıcıdaki tüm ilerleme verileri silinecek. Emin misin? (Sunucudaki hesabın etkilenmez)')) { Store.resetLocal(); render(); toast('Veriler sıfırlandı.'); }
  });

  async function loadLeaderboard() {
    try {
      const ctrl = new AbortController(); setTimeout(() => ctrl.abort(), 1500);
      const r = await fetch(NODE + '/leaderboard', { signal: ctrl.signal }); const j = await r.json();
      if (!j.leaders || !j.leaders.length) { $('leaderboard').textContent = 'Henüz kayıtlı test sonucu yok.'; return; }
      $('leaderboard').classList.remove('muted');
      $('leaderboard').innerHTML = j.leaders.map((l, i) => `<div class="leader-row"><span>${['🥇', '🥈', '🥉'][i] || (i + 1) + '.'} ${l.username}</span><span>%${Math.round(l.avg_percent)} · ${l.tests} test</span></div>`).join('');
    } catch (e) {}
  }

  render();
  Store.init().then(() => { render(); loadLeaderboard(); });
  window.addEventListener('badges', () => setTimeout(render, 50));
})();
