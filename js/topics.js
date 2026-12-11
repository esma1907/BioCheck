(function () {
  const topics = window.TOPIC_DATA || [];
  const list = document.getElementById('topicList');
  const content = document.getElementById('topicContent');
  const search = document.getElementById('topicSearch');
  const bar = document.getElementById('topicProgress');
  let current = null;

  const BOOK_MAP = {
    'a-temel': [1], 'a-doku': [3, 4], 'a-iskelet': [6, 7, 8, 9], 'a-kas': [10, 11], 'a-sinir': [12, 13, 15], 'a-duyu': [14],
    'a-dolasim': [19, 20], 'a-lenf': [21], 'a-solunum': [22], 'a-sindirim': [23], 'a-bosaltim': [25], 'a-endokrin': [17],
    'a-ureme': [27], 'a-deri': [5],
    'f-homeostazi': [1], 'f-hucre': [3], 'f-sinir': [12], 'f-kas': [10], 'f-kemik': [6], 'f-duyu': [14], 'f-kalp': [19],
    'f-kan': [18, 20], 'f-bagisiklik': [21], 'f-solunum': [22], 'f-sindirim': [23], 'f-bobrek': [25, 26], 'f-endokrin': [17],
    'f-ureme': [27, 28], 'f-metabolizma': [24]
  };
  function bookCard(t) {
    const toc = window.BOOK_TOC; const nums = BOOK_MAP[t.id];
    if (!toc || !nums) return '';
    const chs = toc.units.flatMap(u => u.chapters).filter(c => nums.includes(c.n));
    if (!chs.length) return '';
    return `<div class="card topic-section book-card"><h3>📘 OpenStax ders kitabında oku</h3>
      <p class="muted" style="margin:0">Bu konunun ayrıntılı anlatımı, şekilleri, sözlüğü ve bölüm sonu soruları:</p>
      <div class="book-chips">${chs.map(c => `<a href="kitap.html?m=${c.id}">Bölüm ${c.n}: ${(window.BOOK_TITLES_TR || {})[c.id] || c.title} · ${c.sections.length} ünite</a>`).join('')}</div></div>`;
  }

  function renderList(filter = '') {
    const f = filter.toLocaleLowerCase('tr');
    list.innerHTML = topics
      .filter(t => !f || t.title.toLocaleLowerCase('tr').includes(f) || JSON.stringify(t.sections).toLocaleLowerCase('tr').includes(f))
      .map(t => `<button class="topic-link ${current && current.id === t.id ? 'active' : ''}" data-id="${t.id}">
          <span class="ti">${t.icon}</span><span>${t.title}</span>
          ${Store.isCompleted(t.id) ? '<span class="done">✔</span>' : ''}
        </button>`).join('') || '<p class="muted" style="padding:10px">Sonuç bulunamadı.</p>';
    const done = topics.filter(t => Store.isCompleted(t.id)).length;
    bar.style.width = (done / topics.length * 100) + '%';
    document.getElementById('topicProgressText').textContent = `${done} / ${topics.length} konu tamamlandı`;
  }

  function renderTopic(t) {
    current = t;
    const done = Store.isCompleted(t.id);
    content.innerHTML = `
      <div class="topic-header">
        <div class="big-icon">${t.icon}</div>
        <div><span class="tag">${document.body.dataset.page === 'anatomi' ? 'Anatomi' : 'Fizyoloji'}</span><h2>${t.title}</h2></div>
      </div>
      <p style="font-size:1.08rem" class="muted">${t.intro}</p>
      <div class="topic-actions">
        <button class="btn ${done ? 'btn-success' : 'btn-primary'}" id="completeBtn">${done ? '✔ Tamamlandı' : '✓ Konuyu tamamladım'}</button>
        ${t.organ ? `<a class="btn btn-ghost" href="canli-gosterim.html?organ=${t.organ}">🧍 3D'de incele</a>` : ''}
        <a class="btn btn-ghost" href="soru-cevap.html">📝 Kendini test et</a>
      </div>
      ${t.sections.map(s => `<div class="card topic-section reveal in"><h3>${s.h}</h3>${s.html}</div>`).join('')}
      <div class="card topic-section"><h3>Anahtar Terimler</h3>
        <div class="terms-grid">${t.terms.map(([a, b]) => `<div class="term"><b>${a}</b><span>${b}</span></div>`).join('')}</div>
      </div>
      ${bookCard(t)}
      <div class="card did-you-know"><div class="dyk-icon">💡</div><div><b>Biliyor muydun?</b><p>${t.dyk}</p></div></div>`;

    document.getElementById('completeBtn').addEventListener('click', () => {
      const on = Store.toggleTopic(t.id);
      toast(on ? `✅ "${t.title}" tamamlandı olarak işaretlendi.` : 'İşaret kaldırıldı.');
      renderTopic(t); renderList(search.value);
    });
    history.replaceState(null, '', '#' + t.id);
    renderList(search.value);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  list.addEventListener('click', e => {
    const b = e.target.closest('.topic-link');
    if (b) renderTopic(topics.find(t => t.id === b.dataset.id));
  });
  search.addEventListener('input', () => renderList(search.value));

  const fromHash = topics.find(t => '#' + t.id === location.hash);
  renderTopic(fromHash || topics[0]);
  Store.init().then(() => renderList(search.value));
})();
