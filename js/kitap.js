(function () {
  const TOC = window.BOOK_TOC || { units: [] };
  const GLOSS = window.BOOK_GLOSSARY || [];
  const tocEl = document.getElementById('bookToc');
  const content = document.getElementById('bookContent');
  const search = document.getElementById('bookSearch');
  const hitsEl = document.getElementById('glossHits');
  const READ_KEY = 'biocheck_book_read';
  const LANG_KEY = 'biocheck_book_lang';
  const TT = window.BOOK_TITLES_TR || {};
  const DONE = new Set(window.BOOK_TR_DONE || []);
  const GLOSS_TR = window.BOOK_GLOSSARY_TR || [];
  let lang = 'tr';
  try { lang = localStorage.getItem(LANG_KEY) || 'tr'; } catch (e) {}
  const T = (id, en) => (lang === 'tr' && TT[id]) || en;
  const UT = en => (lang === 'tr' && TT[en]) || en;
  const L = (tr, en) => lang === 'tr' ? tr : en;

  const CAT_TR = {
    genel: 'Genel', hucre: 'Hücre & Doku', deri: 'Deri', iskelet: 'İskelet', kas: 'Kas', sinir: 'Sinir',
    duyu: 'Duyu', endokrin: 'Endokrin', dolasim: 'Dolaşım', lenf: 'Lenf & Bağışıklık', solunum: 'Solunum',
    sindirim: 'Sindirim', bosaltim: 'Boşaltım', ureme: 'Üreme'
  };

  const flat = [];
  if (TOC.preface) flat.push({ id: TOC.preface.id, label: 'Preface', title: TOC.preface.title });
  const titleOf = id => { const x = flat.find(f => f.id === id); return x ? T(id, x.title) : ''; };
  TOC.units.forEach(u => u.chapters.forEach(c => {
    flat.push({ id: c.id, label: `Bölüm ${c.n}`, title: c.title, ch: c, intro: true });
    c.sections.forEach(s => flat.push({ id: s.id, label: s.n, title: s.title, ch: c }));
  }));
  const byId = Object.fromEntries(flat.map(x => [x.id, x]));

  let read = [];
  try { read = JSON.parse(localStorage.getItem(READ_KEY) || '[]'); } catch (e) {}
  const saveRead = () => { try { localStorage.setItem(READ_KEY, JSON.stringify(read)); } catch (e) {} };

  const em = s => String(s).replace(/\*([^*\s][^*]{0,60}?)\*/g, '<em>$1</em>');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let currentId = null;
  const openChapters = new Set();

  function renderToc(filter = '') {
    const f = filter.trim().toLocaleLowerCase(lang);
    const has = (id, en) => (T(id, en) + ' ' + en).toLocaleLowerCase(lang).includes(f);
    const badge = id => lang === 'tr' && !DONE.has(id) ? '<em class="en-badge" title="Henüz çevrilmedi">EN</em>' : '';
    let html = '';
    if (TOC.preface && !f) html += `<button class="topic-link book-link ${currentId === TOC.preface.id ? 'active' : ''}" data-id="${TOC.preface.id}"><span class="ti">📖</span><span>${L('Önsöz', 'Preface')}</span>${badge(TOC.preface.id)}</button>`;
    TOC.units.forEach(u => {
      const chs = u.chapters.map(c => {
        const secs = c.sections.filter(s => !f || has(s.id, s.title) || has(c.id, c.title));
        if (f && !secs.length && !has(c.id, c.title)) return '';
        const open = f || openChapters.has(c.n);
        const done = c.sections.filter(s => read.includes(s.id)).length;
        return `<div class="book-ch ${open ? 'open' : ''}">
          <button class="book-ch-head" data-ch="${c.n}"><span class="num">${c.n}</span><span class="t">${esc(T(c.id, c.title))}</span><small>${done}/${c.sections.length}</small></button>
          <div class="book-secs">
            <button class="book-link ${currentId === c.id ? 'active' : ''}" data-id="${c.id}"><i>›</i>${L('Giriş', 'Introduction')}${badge(c.id)}</button>
            ${secs.map(s => `<button class="book-link ${currentId === s.id ? 'active' : ''} ${read.includes(s.id) ? 'read' : ''}" data-id="${s.id}"><i>${s.n}</i>${esc(T(s.id, s.title))}${badge(s.id)}</button>`).join('')}
          </div></div>`;
      }).join('');
      if (chs.trim()) html += `<h4 class="book-unit">${esc(UT(u.title))}</h4>${chs}`;
    });
    tocEl.innerHTML = html || '<p class="muted" style="padding:10px">Sonuç yok.</p>';
    const total = flat.filter(x => x.ch && !x.intro).length;
    const n = read.length;
    document.getElementById('bookProgress').style.width = (n / total * 100) + '%';
    document.getElementById('bookProgressText').textContent = `${n} / ${total} ünite okundu` + (lang === 'tr' ? ` · ${DONE.size}/${flat.length} çevrildi` : '');
  }

  function renderGlossHits(filter) {
    const f = filter.trim().toLocaleLowerCase(lang);
    if (f.length < 2) { hitsEl.innerHTML = ''; return; }
    const src = lang === 'tr' ? GLOSS_TR.concat(GLOSS.filter(g => !GLOSS_TR.some(t => t[2] === g[2] && t[3] === g[0]))) : GLOSS;
    const hits = src.filter(g => g[0].toLocaleLowerCase(lang).includes(f) || (g[3] || '').toLowerCase().includes(f)).sort((a, b) => a[0].length - b[0].length).slice(0, 8);
    hitsEl.innerHTML = hits.length ? `<h4>${L('Sözlük', 'Glossary')}</h4>` + hits.map(g =>
      `<button class="gloss-hit" data-id="${g[2]}" title="${esc(g[1])}"><b>${esc(g[0])}</b><span>${esc(g[1])}</span></button>`).join('') : '';
  }

  tocEl.addEventListener('click', e => {
    const h = e.target.closest('.book-ch-head');
    if (h) { const n = +h.dataset.ch; openChapters.has(n) ? openChapters.delete(n) : openChapters.add(n); renderToc(search.value); return; }
    const b = e.target.closest('.book-link');
    if (b) openPage(b.dataset.id);
  });
  hitsEl.addEventListener('click', e => { const b = e.target.closest('.gloss-hit'); if (b) openPage(b.dataset.id, b.querySelector('b').textContent); });
  search.addEventListener('input', () => { renderToc(search.value); renderGlossHits(search.value); });

  const cache = {};
  let pending = null;
  window.BOOK_PAGE = function (p) { const k = (p.lang || 'en') + p.id; cache[k] = p; if (pending && pending.key === k) { pending.resolve(p); pending = null; } };

  function loadRaw(id, lg) {
    const key = lg + id;
    if (cache[key]) return Promise.resolve(cache[key]);
    return new Promise((resolve, reject) => {
      pending = { key, resolve };
      const s = document.createElement('script');
      s.src = lg === 'tr' ? `assets/book/tr/${id}.js` : `assets/book/${id}.js`;
      s.onerror = () => reject(new Error('Ünite bulunamadı: ' + id));
      s.onload = () => s.remove();
      document.head.appendChild(s);
    });
  }
  function loadPage(id) {
    if (lang !== 'tr' || !DONE.has(id)) return loadRaw(id, 'en');
    return loadRaw(id, 'tr').catch(() => loadRaw(id, 'en'));
  }

  const TR_BY = new Map(GLOSS_TR.map(g => [g[2] + '|' + (g[3] || '').toLowerCase(), g]));
  function trGloss(p) {
    return (p.glossary || []).map(g => {
      const en = (g[2] || g[0]).toLowerCase();
      const t = TR_BY.get(p.id + '|' + en);
      return t ? [t[0], t[1], t[3]] : g;
    });
  }
  function glossFor(p) {
    const m = new Map();
    GLOSS.forEach(g => m.set(g[0].toLowerCase(), g[1]));
    if (p.lang === 'tr') {
      GLOSS_TR.forEach(g => { m.set(g[0].toLocaleLowerCase('tr'), g[1]); if (g[3]) m.set(g[3].toLowerCase(), g[1]); });
      trGloss(p).forEach(g => { m.set(g[0].toLocaleLowerCase('tr'), g[1]); if (g[2]) m.set(g[2].toLowerCase(), g[1]); });
    } else (p.glossary || []).forEach(g => m.set(g[0].toLowerCase(), g[1]));
    return m;
  }
  function defOf(map, term) {
    const t = term.toLowerCase().trim();
    const tries = [t, t.replace(/ies$/, 'y'), t.replace(/es$/, ''), t.replace(/s$/, ''), t.replace(/\s+/g, ' ')];
    for (const x of tries) if (map.has(x)) return map.get(x);
    return null;
  }

  function enhance(root, p) {
    root.querySelectorAll('.bk-abstract p, .chapter-objectives p').forEach(par => {
      const parts = par.innerHTML.split(/\n\*\s+/);
      if (parts.length > 1) par.outerHTML = `<p>${parts[0]}</p><ul>${parts.slice(1).map(x => `<li>${x}</li>`).join('')}</ul>`;
    });
    const icons = { interactive: '🖱️', disorders: '⚕️', everyday: '🌍', homeostatic: '⚖️', career: '💼', aging: '⏳', diseases: '🦠' };
    root.querySelectorAll('[data-type="note"]').forEach(n => {
      const k = Object.keys(icons).find(c => n.classList.contains(c));
      n.classList.add('bk-note');
      const t = n.querySelector('[data-type="title"]');
      if (t && k) t.textContent = icons[k] + ' ' + t.textContent;
    });
    root.querySelectorAll('.multiple-choice, .free-response, .interactive-exercise').forEach(x => x.remove());
    root.querySelectorAll('a[href^="#"]').forEach(a => {
      if (a.textContent.trim() === '[link]') a.textContent = L('şekil', 'figure') + (a.nextSibling && a.nextSibling.nodeName === 'STRONG' ? ' ' : '');
      a.addEventListener('click', ev => {
        ev.preventDefault();
        const figs = [...root.querySelectorAll('figure')];
        const after = figs.find(f => a.compareDocumentPosition(f) & Node.DOCUMENT_POSITION_FOLLOWING) || figs[figs.length - 1];
        if (after) { after.scrollIntoView({ behavior: 'smooth', block: 'center' }); after.classList.add('flash'); setTimeout(() => after.classList.remove('flash'), 1200); }
      });
    });
    root.querySelectorAll('a[href^="http"]').forEach(a => { a.target = '_blank'; a.rel = 'noopener'; });
    const map = glossFor(p);
    root.querySelectorAll('.term, [data-type="term"]').forEach(t => {
      const d = (t.dataset.en && defOf(map, t.dataset.en)) || defOf(map, t.textContent);
      if (d) { t.classList.add('has-def'); t.dataset.def = d; t.tabIndex = 0; }
    });
    root.querySelectorAll('.bk-fig img').forEach(img => img.addEventListener('click', () => {
      const box = document.createElement('div');
      box.className = 'img-zoom';
      box.innerHTML = `<img src="${img.src}" alt=""><small>${esc(img.closest('figure').querySelector('figcaption')?.textContent || '')}</small>`;
      box.addEventListener('click', () => box.remove());
      document.body.appendChild(box);
    }));
  }

  function layoutPartial(body) {
    const h = [...body.querySelectorAll('h2,h3,h4')].find(x => x.textContent.trim() === 'Bölüm Özeti');
    const card = document.createElement('div');
    card.className = 'bk-summary-tr';
    card.innerHTML = '<h3>📌 Türkçe Özet</h3>';
    if (h) {
      let n = h.nextElementSibling;
      while (n && !/^H[2-4]$/.test(n.tagName)) { const nx = n.nextElementSibling; card.appendChild(n); n = nx; }
      h.remove();
    }
    const ab = body.querySelector('.bk-abstract');
    const anchor = ab ? ab.nextSibling : body.firstChild;
    if (card.children.length > 1) body.insertBefore(card, anchor);
    const sep = document.createElement('div');
    sep.className = 'bk-en-sep';
    sep.innerHTML = '🇬🇧 <b>Ayrıntılı metin (İngilizce aslı)</b><span>Bu ünitede hedefler, özet, sorular ve terim tanımları Türkçe; uzun metin özgün haliyle duruyor. Altı çizili terimlerin üzerine gelince Türkçe tanımı görünür.</span>';
    body.insertBefore(sep, card.parentNode ? card.nextSibling : anchor);
    let after = false;
    [...body.children].forEach(el => { if (el === sep) after = true; else if (after && !el.querySelector('[data-tr]') && !el.hasAttribute('data-tr')) el.setAttribute('lang', 'en'); });
  }

  function exercisesHtml(p) {
    const ex = p.exercises || [];
    if (!ex.length) return '';
    const mc = ex.filter(e => e.type === 'mc'), op = ex.filter(e => e.type !== 'mc');
    const LET = 'ABCDE';
    return `<div class="card topic-section book-ex"><h3>📝 ${L('Tekrar Soruları', 'Review Questions')} <small class="muted">(${mc.length} ${L('çoktan seçmeli', 'multiple choice')})</small></h3>
      ${mc.map((e, i) => `<div class="bq" data-a="${e.a}"><p class="bq-q"><b>${i + 1}.</b> ${em(e.q)}</p>
        <div class="bq-opts">${e.o.map((o, j) => `<button class="bq-opt" data-j="${j}"><span>${LET[j]}</span>${em(o)}</button>`).join('')}</div></div>`).join('')}
      ${op.length ? `<h3 style="margin-top:22px">💭 ${L('Eleştirel Düşünme Soruları', 'Critical Thinking Questions')} <small class="muted">(${op.length} ${L('açık uçlu', 'open-ended')})</small></h3>
        ${op.map((e, i) => `<div class="bq open"><div class="bq-q"><b>${i + 1}.</b> ${em(e.q)}</div>
          ${e.s ? `<details><summary>${L('Cevabı göster', 'Show answer')}</summary><div class="bq-sol">${e.s}</div></details>` : ''}</div>`).join('')}` : ''}
      <p class="muted bq-score" id="bqScore"></p></div>`;
  }

  function bindExercises() {
    let right = 0, done = 0;
    const total = content.querySelectorAll('.bq[data-a]').length;
    content.querySelectorAll('.bq[data-a]').forEach(q => {
      q.addEventListener('click', e => {
        const b = e.target.closest('.bq-opt');
        if (!b || q.classList.contains('answered')) return;
        const a = +q.dataset.a, j = +b.dataset.j;
        q.classList.add('answered');
        q.querySelectorAll('.bq-opt')[a].classList.add('correct');
        if (j !== a) b.classList.add('wrong'); else right++;
        done++;
        document.getElementById('bqScore').textContent = `${done}/${total} cevaplandı · ${right} doğru`;
        if (done === total) toast(`📘 Ünite soruları: ${right}/${total} doğru`);
      });
    });
  }

  async function openPage(id, highlight) {
    const meta = byId[id];
    if (!meta) id = flat[1] ? flat[1].id : id;
    currentId = id;
    const m = byId[id];
    if (m && m.ch) openChapters.add(m.ch.n);
    renderToc(search.value);
    content.innerHTML = '<div class="card book-loading">Yükleniyor…</div>';
    let p;
    try { p = await loadPage(id); }
    catch (err) { content.innerHTML = `<div class="card book-loading">⚠️ ${esc(err.message)}</div>`; return; }

    const isRead = read.includes(id);
    const cat = m && m.ch ? m.ch.cat : null;
    const nav = `<div class="book-nav">
        ${p.prev ? `<button class="btn btn-ghost" data-go="${p.prev}">← ${esc(titleOf(p.prev) || 'Önceki')}</button>` : '<span></span>'}
        ${p.next ? `<button class="btn btn-ghost" data-go="${p.next}">${esc(titleOf(p.next) || 'Sonraki')} →</button>` : '<span></span>'}
      </div>`;
    const isTr = p.lang === 'tr';
    const chTitle = m && m.ch ? T(m.ch.id, p.chapterTitle) : p.chapterTitle;
    content.innerHTML = `
      <div class="topic-header">
        <div class="big-icon">📘</div>
        <div>
          <span class="tag">${p.ch ? `${L('Bölüm', 'Chapter')} ${p.ch} · ${esc(isTr ? p.chapterTitle : chTitle)}` : 'OpenStax A&P'}</span>
          ${cat ? `<span class="tag tag-green">${CAT_TR[cat] || cat}</span>` : ''}
          <h2>${p.sec ? `<span class="muted">${p.ch}.${p.sec}</span> ` : ''}${esc(isTr ? p.title : T(id, p.title))}</h2>
        </div>
      </div>
      <div class="topic-actions">
        ${m && m.ch && !m.intro ? `<button class="btn ${isRead ? 'btn-success' : 'btn-primary'}" id="readBtn">${isRead ? '✔ Okundu' : '✓ Okudum'}</button>` : ''}
        ${cat ? `<a class="btn btn-ghost" href="soru-cevap.html?bank=openstax&cat=${cat}">📝 Bu sistemden OpenStax testi</a>` : ''}
        <button class="btn btn-ghost" id="langBtn" title="Dili değiştir">${lang === 'tr' ? '🇬🇧 English' : '🇹🇷 Türkçe'}</button>
      </div>
      ${lang === 'tr' && !isTr ? `<div class="notice book-untr">🌐 Bu ünitenin Türkçe çevirisi henüz hazır değil; şimdilik İngilizce aslı gösteriliyor.</div>` : ''}
      <div class="card topic-section book-body" id="bookBody">${p.html}</div>
      ${exercisesHtml(p)}
      ${p.glossary && p.glossary.length ? `<div class="card topic-section"><h3>${L('Sözlük', 'Glossary')}</h3>
        <div class="terms-grid">${(lang === 'tr' ? trGloss(p) : p.glossary).map(([a, b]) => `<div class="term"><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</div></div>` : ''}
      ${nav}
      <p class="book-attr">Bu içerik <b>OpenStax College, <i>Anatomy &amp; Physiology</i></b> (Rice University, 2013) kitabından alınmıştır ve
        <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener">CC BY 3.0</a> lisansı ile kullanılmaktadır.
        ${isTr ? 'Türkçe çeviri BioCheck tarafından yapılmıştır; şekillerin içindeki etiketler özgün (İngilizce) haliyle bırakılmıştır. ' : ''}Görseller web için yeniden boyutlandırılmıştır. Ücretsiz tam sürüm: <a href="https://openstax.org/details/books/anatomy-and-physiology-2e" target="_blank" rel="noopener">openstax.org</a>.</p>`;

    document.getElementById('bookBody').lang = isTr ? 'tr' : 'en';
    document.getElementById('langBtn').addEventListener('click', () => {
      lang = lang === 'tr' ? 'en' : 'tr';
      try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
      renderGlossHits(search.value); openPage(id);
    });
    if (isTr && p.partial) layoutPartial(document.getElementById('bookBody'));
    enhance(document.getElementById('bookBody'), p);
    bindExercises();
    const rb = document.getElementById('readBtn');
    if (rb) rb.addEventListener('click', () => {
      const i = read.indexOf(id);
      if (i >= 0) read.splice(i, 1); else { read.push(id); toast('📘 Ünite okundu olarak işaretlendi.'); }
      saveRead(); if (window.Store) Store.logActivity();
      openPage(id);
    });
    content.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => openPage(b.dataset.go)));
    history.replaceState(null, '', '?m=' + id);
    if (highlight) {
      const t = [...content.querySelectorAll('.term')].find(x => x.textContent.toLowerCase().includes(highlight.toLowerCase()));
      if (t) { t.scrollIntoView({ behavior: 'smooth', block: 'center' }); t.classList.add('flash'); setTimeout(() => t.classList.remove('flash'), 1600); return; }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const qs = new URLSearchParams(location.search);
  let start = qs.get('m');
  if (!start && qs.get('ch')) { const c = flat.find(x => x.intro && x.ch.n === +qs.get('ch')); if (c) start = c.id; }
  openPage(start && byId[start] ? start : (flat.find(x => x.intro) || flat[0]).id);
  if (window.Store) Store.init && Store.init();
})();
