(function () {
  let saved = null;
  try { saved = localStorage.getItem('biocheck_theme'); } catch (e) {}
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.setAttribute('data-theme', saved || (prefersDark ? 'dark' : 'light'));
})();

const MENU = [
  { id: 'home', href: 'index.html', text: 'BioCheck' },
  { id: 'anatomi', href: 'anatomi.html', text: 'Anatomi' },
  { id: 'fizyoloji', href: 'fizyoloji.html', text: 'Fizyoloji' },
  { id: 'canli', href: 'canli-gosterim.html', text: 'Canlı Gösterim' },
  { id: 'soru', href: 'soru-cevap.html', text: 'Soru&Cevap' },
  { id: 'mypart', href: 'mypart.html', text: 'MyPart' }
];

const LOGO_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M7 3c0 4 10 5 10 9s-10 5-10 9"/><path d="M17 3c0 4-10 5-10 9s10 5 10 9"/>
  <path d="M8.5 6.5h7M8.5 17.5h7M10 12h4"/></svg>`;

function renderHeader() {
  const page = document.body.dataset.page || '';
  const header = document.createElement('header');
  header.className = 'site-header';
  header.innerHTML = `
    <nav class="container nav">
      <a class="brand" href="index.html"><span class="brand-logo">${LOGO_SVG}</span><span>Bio<span class="grad-text">Check</span></span></a>
      <button class="menu-btn" aria-label="Menüyü aç">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
      </button>
      <ul class="nav-links">
        ${MENU.map(m => `<li><a href="${m.href}" class="${m.id === page ? 'active' : ''}">${m.text}</a></li>`).join('')}
      </ul>
      <button class="theme-toggle" id="themeToggle" title="Tema değiştir (Dark / Light)" aria-label="Tema değiştir">
        <svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
        <svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
      </button>
    </nav>`;
  document.body.prepend(header);

  header.querySelector('#themeToggle').addEventListener('click', toggleTheme);
  const btn = header.querySelector('.menu-btn');
  const links = header.querySelector('.nav-links');
  btn.addEventListener('click', () => links.classList.toggle('open'));
}

function toggleTheme() {
  const cur = document.documentElement.getAttribute('data-theme');
  const next = cur === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  try { localStorage.setItem('biocheck_theme', next); } catch (e) {}
  window.dispatchEvent(new CustomEvent('themechange', { detail: next }));
}

function renderFooter() {
  const f = document.createElement('footer');
  f.className = 'site-footer';
  f.innerHTML = `<div class="container footer-inner">
      <div><b>BioCheck</b> &middot; Anatomi ve Fizyoloji Eğitim Platformu &copy; ${new Date().getFullYear()}</div>
      <div>Bu site eğitim amaçlıdır; tıbbi tavsiye yerine geçmez.</div>
    </div>`;
  document.body.appendChild(f);
}

function toast(msg, ms = 3200) {
  let box = document.querySelector('.toast-box');
  if (!box) { box = document.createElement('div'); box.className = 'toast-box'; document.body.appendChild(box); }
  const t = document.createElement('div');
  t.className = 'toast';
  t.innerHTML = msg;
  box.appendChild(t);
  setTimeout(() => { t.style.transition = '.4s'; t.style.opacity = '0'; t.style.transform = 'translateX(120%)'; }, ms);
  setTimeout(() => t.remove(), ms + 450);
}
window.toast = toast;

function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: .12 });
  els.forEach(e => io.observe(e));
}

window.addEventListener('badges', e => {
  e.detail.forEach(b => toast(`🏅 Yeni rozet kazandın: <b>${b.icon} ${b.name}</b>`, 4500));
});

document.addEventListener('DOMContentLoaded', () => {
  renderHeader();
  renderFooter();
  initReveal();
  const learnPages = ['anatomi', 'fizyoloji', 'canli', 'soru'];
  if (window.Store && learnPages.includes(document.body.dataset.page)) Store.logActivity();
});
