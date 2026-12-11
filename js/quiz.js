(function () {
  const NODE_API = 'api/questions';
  const $ = id => document.getElementById(id);
  const LETTERS = ['A', 'B', 'C', 'D', 'E'];
  const CATS = Store.CATS;

  function bindRange(input, out) {
    const upd = () => {
      out.textContent = input.value;
      input.style.setProperty('--p', ((input.value - input.min) / (input.max - input.min) * 100) + '%');
    };
    input.addEventListener('input', upd); upd();
  }
  bindRange($('timeRange'), $('timeVal'));
  bindRange($('countRange'), $('countVal'));

  const TR = window.QUESTIONS || [];
  const OS = window.QUESTIONS_OPENSTAX || [];
  const qsParams = new URLSearchParams(location.search);
  let bank = ['tr', 'openstax', 'mix'].includes(qsParams.get('bank')) ? qsParams.get('bank') : 'tr';
  if (!OS.length) bank = 'tr';
  const pool = () => bank === 'tr' ? TR : bank === 'openstax' ? OS : TR.concat(OS);
  function renderBanks() {
    const box = $('bankChips'); if (!box) return;
    const B = [['tr', '📗 BioCheck', TR.length], ['openstax', '📘 OpenStax ders kitabı', OS.length], ['mix', '🔀 Karışık', TR.length + OS.length]];
    box.innerHTML = B.filter(b => b[2]).map(([k, n, c]) => `<button class="chip ${bank === k ? 'on' : ''}" data-bank="${k}">${n} <small>(${c})</small></button>`).join('');
    $('bankNote').textContent = bank === 'tr' ? 'BioCheck\'in kendi 500 soruluk Türkçe bankası.'
      : bank === 'openstax' ? `OpenStax Anatomy & Physiology kitabının bölüm sonu soruları (CC BY). Tüm sorular Türkçeye çevrildi. Açıklamada ilgili kitap ünitesine bağlantı var.`
      : 'İki banka birlikte: BioCheck ve OpenStax soruları karışık gelir.';
  }

  let counts = {};
  const selectedCats = new Set();
  function recount(keepSel) {
    counts = {};
    pool().forEach(q => counts[q.k] = (counts[q.k] || 0) + 1);
    const prev = keepSel ? [...selectedCats].filter(k => counts[k]) : [];
    selectedCats.clear();
    (prev.length ? prev : Object.keys(counts)).forEach(k => selectedCats.add(k));
  }
  function renderChips() {
    const all = selectedCats.size === Object.keys(counts).length;
    $('catChips').innerHTML = `<button class="chip ${all ? 'on' : ''}" data-cat="__all">🔀 Karışık (tümü)</button>` +
      Object.keys(Store.CATS).filter(k => counts[k]).map(k => `<button class="chip ${!all && selectedCats.has(k) ? 'on' : ''}" data-cat="${k}">${CATS[k].icon} ${CATS[k].name} <small>(${counts[k]})</small></button>`).join('');
  }
  $('catChips').addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    const c = b.dataset.cat, all = selectedCats.size === Object.keys(counts).length;
    if (c === '__all') { Object.keys(counts).forEach(k => selectedCats.add(k)); }
    else if (all) { selectedCats.clear(); selectedCats.add(c); }
    else { selectedCats.has(c) ? selectedCats.delete(c) : selectedCats.add(c); if (!selectedCats.size) Object.keys(counts).forEach(k => selectedCats.add(k)); }
    renderChips();
  });
  if ($('bankChips')) $('bankChips').addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    bank = b.dataset.bank; recount(true); renderBanks(); renderChips();
  });
  recount(false);
  const wantCat = qsParams.get('cat');
  if (wantCat && counts[wantCat]) { selectedCats.clear(); selectedCats.add(wantCat); }
  renderBanks(); renderChips();

  function showLast() {
    const r = Store.data.quizResults.slice(-1)[0];
    $('lastResult').innerHTML = r ? `<div class="notice">Son testin: <b>${r.correct}/${r.total}</b> doğru · <b>%${r.percent}</b> · ${new Date(r.date).toLocaleDateString('tr-TR')}</div>` : '';
  }
  showLast();

  function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  async function fetchQuestions(n, cats) {
    if (bank !== 'tr') {
      const src = pool().filter(q => cats.has(q.k));
      $('sourceInfo').textContent = bank === 'openstax' ? '📘 Sorular OpenStax bölüm sonu sorularından (688) alındı.' : '🔀 Sorular Türkçe + OpenStax bankalarından karışık alındı.';
      return shuffle(src.slice()).slice(0, n);
    }
    try {
      const ctrl = new AbortController(); const t = setTimeout(() => ctrl.abort(), 1500);
      const res = await fetch(`${NODE_API}?count=${n}&cats=${[...cats].join(',')}`, { signal: ctrl.signal });
      clearTimeout(t);
      if (!res.ok) throw new Error();
      const data = await res.json();
      if (!data.questions || !data.questions.length) throw new Error();
      $('sourceInfo').textContent = '✅ Sorular Node.js + MySQL sunucusundan alındı.';
      return data.questions;
    } catch (e) {
      $('sourceInfo').textContent = 'ℹ️ Sorular yerel soru bankasından (500 soru) alındı.';
      return shuffle(TR.filter(q => cats.has(q.k))).slice(0, n);
    }
  }

  let qs = [], answers = [], idx = 0, endTime = 0, timerId = null, startedAt = 0, totalSec = 0, instant = true;

  $('startBtn').addEventListener('click', async () => {
    const n = +$('countRange').value, min = +$('timeRange').value;
    $('startBtn').disabled = true; $('startBtn').textContent = 'Sorular hazırlanıyor...';
    qs = await fetchQuestions(n, selectedCats);
    qs = qs.map(q => { const order = shuffle([0, 1, 2, 3]); return { ...q, o: order.map(i => q.o[i]), a: order.indexOf(q.a) }; });
    answers = new Array(qs.length).fill(null); idx = 0; instant = $('instant').checked;
    totalSec = min * 60; startedAt = Date.now(); endTime = startedAt + totalSec * 1000;
    $('setup').classList.add('hidden'); $('result').classList.add('hidden'); $('quiz').classList.remove('hidden');
    $('startBtn').disabled = false; $('startBtn').textContent = '🚀 Testi Başlat';
    if (qs.length < n) toast(`Seçtiğin konularda ${qs.length} soru bulundu.`);
    tick(); timerId = setInterval(tick, 500);
    render(); window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  function tick() {
    const left = Math.max(0, Math.round((endTime - Date.now()) / 1000));
    $('timeLeft').textContent = String(Math.floor(left / 60)).padStart(2, '0') + ':' + String(left % 60).padStart(2, '0');
    $('timer').classList.toggle('warn', left <= 60);
    if (left <= 0) { toast('⏰ Süre doldu! Test otomatik olarak bitirildi.'); finish(); }
  }

  const bookLink = q => q.m ? ` <a href="kitap.html?m=${q.m}" target="_blank" rel="noopener">📘 Kitapta oku</a>` : '';
  const em = t => esc(t).replace(/\*([^*\s][^*]{0,60}?)\*/g, '<em>$1</em>');
  const esc = t => String(t).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

  function render() {
    const q = qs[idx], ans = answers[idx], locked = instant && ans !== null;
    $('qCounter').textContent = `Soru ${idx + 1} / ${qs.length} · Cevaplanan: ${answers.filter(a => a !== null).length}`;
    $('qBar').style.width = ((idx + 1) / qs.length * 100) + '%';
    $('qCat').textContent = `${CATS[q.k].icon} ${CATS[q.k].name}`;
    $('qId').textContent = `#${q.id}`;
    $('qText').innerHTML = em(q.q);
    $('options').innerHTML = q.o.map((o, i) => {
      let cls = '';
      if (locked) { if (i === q.a) cls = 'correct'; else if (i === ans) cls = 'wrong'; }
      else if (i === ans) cls = 'selected';
      return `<button class="option ${cls}" data-i="${i}" ${locked ? 'disabled' : ''}><span class="letter">${LETTERS[i]}</span><span>${em(o)}</span></button>`;
    }).join('');
    $('explain').innerHTML = locked ? `<div class="explain">${ans === q.a ? '✅ <b>Doğru!</b>' : '❌ <b>Yanlış.</b> Doğru cevap: <b>' + LETTERS[q.a] + '</b>'} — ${q.e}${bookLink(q)}</div>` : '';
    $('prevBtn').disabled = idx === 0;
    $('nextBtn').textContent = idx === qs.length - 1 ? '🏁 Bitir' : 'Sonraki →';
  }

  $('options').addEventListener('click', e => {
    const b = e.target.closest('.option'); if (!b || b.disabled) return;
    answers[idx] = +b.dataset.i; render();
  });
  $('prevBtn').addEventListener('click', () => { if (idx > 0) { idx--; render(); } });
  $('nextBtn').addEventListener('click', () => { if (idx < qs.length - 1) { idx++; render(); } else confirmFinish(); });
  $('finishBtn').addEventListener('click', confirmFinish);
  document.addEventListener('keydown', e => {
    if ($('quiz').classList.contains('hidden')) return;
    const k = e.key.toUpperCase();
    if (['A', 'B', 'C', 'D'].includes(k) && !(instant && answers[idx] !== null)) { answers[idx] = LETTERS.indexOf(k); render(); }
    if (e.key === 'ArrowRight') $('nextBtn').click();
    if (e.key === 'ArrowLeft') $('prevBtn').click();
  });

  function confirmFinish() {
    const empty = answers.filter(a => a === null).length;
    if (empty && !window.confirm(`${empty} soru boş. Yine de testi bitirmek istiyor musun?`)) return;
    finish();
  }

  function finish() {
    if (!timerId) return;
    clearInterval(timerId); timerId = null;
    const duration = Math.min(totalSec, Math.round((Date.now() - startedAt) / 1000));
    const cats = {}; let correct = 0, wrong = 0, empty = 0;
    qs.forEach((q, i) => {
      cats[q.k] = cats[q.k] || { c: 0, w: 0 };
      if (answers[i] === null) { empty++; return; }
      if (answers[i] === q.a) { correct++; cats[q.k].c++; } else { wrong++; cats[q.k].w++; }
    });
    const { result, newBadges } = Store.addQuizResult({ total: qs.length, correct, duration, cats });
    showResult(result, correct, wrong, empty, duration, cats, newBadges);
  }

  function showResult(r, correct, wrong, empty, duration, cats, newBadges) {
    $('quiz').classList.add('hidden');
    const pct = r.percent, C = 2 * Math.PI * 80;
    const msg = pct >= 90 ? 'Muhteşem! Tam bir uzman gibisin. 🏆' : pct >= 70 ? 'Çok iyi! Biraz daha pratikle zirvedesin. 💪' : pct >= 50 ? 'Fena değil! Yanlışlarını gözden geçir. 📖' : 'Konuları tekrar edip yeniden dene. Başarabilirsin! 🌱';
    const el = $('result');
    el.innerHTML = `
      <div class="card" style="text-align:center">
        <div class="result-ring">
          <svg width="190" height="190"><defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1a73e8"/><stop offset="1" stop-color="#10b981"/></linearGradient></defs>
            <circle cx="95" cy="95" r="80" fill="none" stroke="var(--surface-2)" stroke-width="16"/>
            <circle cx="95" cy="95" r="80" fill="none" stroke="url(#rg)" stroke-width="16" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C}" id="ringArc" style="transition:stroke-dashoffset 1.4s ease"/></svg>
          <div class="val">%${pct}</div>
        </div>
        <h2>${msg}</h2>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:22px">
          <div class="kpi"><b style="color:var(--green)">${correct}</b><span>Doğru</span></div>
          <div class="kpi"><b style="color:var(--danger)">${wrong}</b><span>Yanlış</span></div>
          <div class="kpi"><b>${empty}</b><span>Boş</span></div>
          <div class="kpi"><b>${Math.floor(duration / 60)}:${String(duration % 60).padStart(2, '0')}</b><span>Süre</span></div>
        </div>
        ${newBadges.length ? `<div class="notice" style="margin-top:20px">🏅 Yeni rozet: ${newBadges.map(b => `<b>${b.icon} ${b.name}</b>`).join(', ')}</div>` : ''}
        <div style="display:flex;gap:10px;justify-content:center;margin-top:22px;flex-wrap:wrap">
          <button class="btn btn-primary" id="againBtn">🔁 Yeni test</button>
          <a class="btn btn-ghost" href="mypart.html">🏅 MyPart'a git</a>
        </div>
      </div>
      <div class="card" style="margin-top:20px"><h3 style="margin-bottom:14px">Kategorilere göre başarı</h3><div class="bar-chart">
        ${Object.entries(cats).map(([k, s]) => { const t = s.c + s.w, p = t ? Math.round(s.c / t * 100) : 0; return `<div class="bar-row"><span>${CATS[k].icon} ${CATS[k].name}</span><div class="track"><i style="width:${p}%"></i></div><span>%${p}</span></div>`; }).join('')}
      </div></div>
      <div class="card" style="margin-top:20px"><h3 style="margin-bottom:14px">Cevap anahtarı</h3>
        ${qs.map((q, i) => { const a = answers[i], ok = a === q.a; return `<div class="review-item ${ok ? 'ok' : 'no'}"><b>${i + 1}. ${esc(q.q)}</b>
          <p style="margin-top:6px">${a === null ? '⚪ Boş bırakıldı' : ok ? '✅ ' + q.o[a] : '❌ Senin cevabın: ' + q.o[a]}${ok ? '' : `<br>✔️ Doğru cevap: <b>${q.o[q.a]}</b>`}</p>
          <p class="muted" style="font-size:.9rem;margin-top:4px">${q.e}${bookLink(q)}</p></div>`; }).join('')}
      </div>`;
    el.classList.remove('hidden');
    requestAnimationFrame(() => setTimeout(() => { $('ringArc').style.strokeDashoffset = C * (1 - pct / 100); }, 50));
    $('againBtn').onclick = () => { el.classList.add('hidden'); $('setup').classList.remove('hidden'); showLast(); window.scrollTo({ top: 0 }); };
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  window.addEventListener('beforeunload', e => { if (timerId) { e.preventDefault(); e.returnValue = ''; } });
  Store.init();
})();
