const Store = (() => {
  const KEY = 'biocheck_data_v1';
  const API = 'api/';

  const TOPICS = [
    ['a-temel', 'Temel Kavramlar', 'genel', 'anatomi'],
    ['a-doku', 'Hücre ve Dokular', 'hucre', 'anatomi'],
    ['a-iskelet', 'İskelet Sistemi', 'iskelet', 'anatomi'],
    ['a-kas', 'Kas Sistemi', 'kas', 'anatomi'],
    ['a-sinir', 'Sinir Sistemi', 'sinir', 'anatomi'],
    ['a-duyu', 'Duyu Organları', 'duyu', 'anatomi'],
    ['a-dolasim', 'Dolaşım Sistemi', 'dolasim', 'anatomi'],
    ['a-lenf', 'Lenf ve Bağışıklık', 'lenf', 'anatomi'],
    ['a-solunum', 'Solunum Sistemi', 'solunum', 'anatomi'],
    ['a-sindirim', 'Sindirim Sistemi', 'sindirim', 'anatomi'],
    ['a-bosaltim', 'Boşaltım Sistemi', 'bosaltim', 'anatomi'],
    ['a-endokrin', 'Endokrin Sistem', 'endokrin', 'anatomi'],
    ['a-ureme', 'Üreme Sistemi', 'ureme', 'anatomi'],
    ['a-deri', 'Örtü Sistemi (Deri)', 'deri', 'anatomi'],
    ['f-homeostazi', 'Homeostazi', 'genel', 'fizyoloji'],
    ['f-hucre', 'Hücre Fizyolojisi', 'hucre', 'fizyoloji'],
    ['f-sinir', 'Sinir Fizyolojisi', 'sinir', 'fizyoloji'],
    ['f-kas', 'Kas Fizyolojisi', 'kas', 'fizyoloji'],
    ['f-kemik', 'Kemik ve Mineral Fizyolojisi', 'iskelet', 'fizyoloji'],
    ['f-duyu', 'Duyu Fizyolojisi', 'duyu', 'fizyoloji'],
    ['f-kalp', 'Kalp Fizyolojisi', 'dolasim', 'fizyoloji'],
    ['f-kan', 'Kan ve Damar Fizyolojisi', 'dolasim', 'fizyoloji'],
    ['f-bagisiklik', 'Bağışıklık Fizyolojisi', 'lenf', 'fizyoloji'],
    ['f-solunum', 'Solunum Fizyolojisi', 'solunum', 'fizyoloji'],
    ['f-sindirim', 'Sindirim Fizyolojisi', 'sindirim', 'fizyoloji'],
    ['f-bobrek', 'Böbrek ve Asit-Baz Fizyolojisi', 'bosaltim', 'fizyoloji'],
    ['f-endokrin', 'Endokrin Fizyoloji', 'endokrin', 'fizyoloji'],
    ['f-ureme', 'Üreme Fizyolojisi', 'ureme', 'fizyoloji'],
    ['f-metabolizma', 'Metabolizma ve Isı Düzenlenmesi', 'deri', 'fizyoloji']
  ].map(([id, title, cat, page]) => ({ id, title, cat, page }));

  const CATS = {
    genel: { name: 'Genel', icon: '📘' },
    hucre: { name: 'Hücre', icon: '🔬', badge: 'Hücre Uzmanı' },
    iskelet: { name: 'İskelet', icon: '🦴', badge: 'İskelet Uzmanı' },
    kas: { name: 'Kas', icon: '💪', badge: 'Kas Uzmanı' },
    sinir: { name: 'Sinir', icon: '🧠', badge: 'Nöron Ustası' },
    duyu: { name: 'Duyu', icon: '👁️', badge: 'Duyu Uzmanı' },
    dolasim: { name: 'Dolaşım', icon: '❤️', badge: 'Dolaşım Uzmanı' },
    lenf: { name: 'Lenf/Bağışıklık', icon: '🛡️', badge: 'Bağışıklık Uzmanı' },
    solunum: { name: 'Solunum', icon: '🫁', badge: 'Solunum Uzmanı' },
    sindirim: { name: 'Sindirim', icon: '🍽️', badge: 'Sindirim Uzmanı' },
    bosaltim: { name: 'Boşaltım', icon: '💧', badge: 'Boşaltım Uzmanı' },
    endokrin: { name: 'Endokrin', icon: '⚗️', badge: 'Hormon Uzmanı' },
    ureme: { name: 'Üreme', icon: '🧬', badge: 'Üreme Uzmanı' },
    deri: { name: 'Deri/Metabolizma', icon: '🌡️', badge: 'Örtü ve Metabolizma Uzmanı' }
  };

  const EXPERT_MIN_CORRECT = 15;
  const EXPERT_MIN_RATE = 70;

  const BADGES = [];
  BADGES.push({ id: 'ilk-adim', icon: '🚀', name: 'İlk Adım', desc: 'İlk testini tamamla', test: d => d.quizResults.length >= 1 });
  Object.entries(CATS).forEach(([key, c]) => {
    if (!c.badge) return;
    const topics = TOPICS.filter(t => t.cat === key).map(t => t.id);
    BADGES.push({
      id: 'uzman-' + key, icon: c.icon, name: c.badge, cat: key,
      desc: `${c.name} konularını tamamla + bu kategoride en az ${EXPERT_MIN_CORRECT} doğru ve %${EXPERT_MIN_RATE} başarı`,
      test: d => {
        const s = d.catStats[key] || { c: 0, w: 0 };
        const rate = s.c + s.w ? (s.c / (s.c + s.w)) * 100 : 0;
        return topics.every(t => d.completedTopics.includes(t)) && s.c >= EXPERT_MIN_CORRECT && rate >= EXPERT_MIN_RATE;
      }
    });
  });
  BADGES.push(
    { id: 'seri-3', icon: '🔥', name: '3 Günlük Seri', desc: '3 gün üst üste öğren', test: d => streakOf(d) >= 3 },
    { id: 'seri-7', icon: '⚡', name: 'Haftalık Seri', desc: '7 gün üst üste öğren', test: d => streakOf(d) >= 7 },
    { id: 'seri-30', icon: '🌟', name: 'Aylık Seri', desc: '30 gün üst üste öğren', test: d => streakOf(d) >= 30 },
    { id: 'mukemmel', icon: '💯', name: 'Kusursuz', desc: 'En az 20 soruluk testte %100', test: d => d.quizResults.some(r => r.total >= 20 && r.correct === r.total) },
    { id: 'maraton', icon: '🏃', name: 'Maratoncu', desc: '50 soruluk bir testi bitir', test: d => d.quizResults.some(r => r.total >= 50) },
    { id: 'yuzluk', icon: '🎯', name: 'Yüzlük', desc: 'Toplam 100 soruyu doğru cevapla', test: d => totalCorrect(d) >= 100 },
    { id: 'kasif', icon: '🔭', name: '3D Kaşif', desc: 'Canlı gösterimde 20 farklı yapı incele', test: d => d.viewedOrgans.length >= 20 },
    { id: 'koleksiyon', icon: '⭐', name: 'Koleksiyoncu', desc: '10 organı favorilere ekle', test: d => d.favorites.length >= 10 },
    { id: 'anatomist', icon: '📗', name: 'Anatomist', desc: 'Tüm anatomi konularını tamamla', test: d => TOPICS.filter(t => t.page === 'anatomi').every(t => d.completedTopics.includes(t.id)) },
    { id: 'fizyolog', icon: '📙', name: 'Fizyolog', desc: 'Tüm fizyoloji konularını tamamla', test: d => TOPICS.filter(t => t.page === 'fizyoloji').every(t => d.completedTopics.includes(t.id)) },
    { id: 'biocheck-master', icon: '👑', name: 'BioCheck Ustası', desc: 'Tüm uzmanlık rozetlerini kazan', test: d => Object.keys(CATS).filter(k => CATS[k].badge).every(k => d.badges.includes('uzman-' + k)) }
  );

  const empty = () => ({
    completedTopics: [], quizResults: [], catStats: {}, favorites: [],
    badges: [], activityDays: [], viewedOrgans: []
  });

  let data = load();
  let user = null;

  function load() {
    try { return Object.assign(empty(), JSON.parse(localStorage.getItem(KEY)) || {}); }
    catch (e) { return empty(); }
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {} }

  function today(offset = 0) {
    const d = new Date(); d.setDate(d.getDate() + offset);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function streakOf(d) {
    const set = new Set(d.activityDays);
    let s = 0, i = set.has(today()) ? 0 : -1;
    while (set.has(today(i))) { s++; i--; }
    return s;
  }
  function totalCorrect(d) { return Object.values(d.catStats).reduce((a, s) => a + s.c, 0); }

  const serverAvailable = location.protocol.startsWith('http');
  async function api(file, opts = {}) {
    if (!serverAvailable) throw new Error('offline');
    const res = await fetch(API + file, { credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, ...opts });
    const json = await res.json();
    if (!res.ok || json.ok === false) throw new Error(json.error || 'Sunucu hatası');
    return json;
  }
  function push(action, payload) {
    if (!user) return;
    api('progress', { method: 'POST', body: JSON.stringify({ action, ...payload }) }).catch(() => {});
  }

  function checkBadges() {
    const fresh = [];
    for (let round = 0; round < 2; round++) {
      BADGES.forEach(b => {
        if (!data.badges.includes(b.id) && b.test(data)) { data.badges.push(b.id); fresh.push(b); push('badge', { badge: b.id }); }
      });
    }
    if (fresh.length) { save(); window.dispatchEvent(new CustomEvent('badges', { detail: fresh })); }
    return fresh;
  }

  function mergeServer(s) {
    const uni = (a, b) => Array.from(new Set([...(a || []), ...(b || [])]));
    data.completedTopics = uni(data.completedTopics, s.completedTopics);
    data.favorites = uni(data.favorites, s.favorites);
    data.badges = uni(data.badges, s.badges);
    data.activityDays = uni(data.activityDays, s.activityDays);
    data.viewedOrgans = uni(data.viewedOrgans, s.viewedOrgans);
    const ids = new Set(data.quizResults.map(r => r.id));
    (s.quizResults || []).forEach(r => { if (!ids.has(r.id)) data.quizResults.push(r); });
    data.quizResults.sort((a, b) => a.date.localeCompare(b.date));
    Object.entries(s.catStats || {}).forEach(([k, v]) => {
      const cur = data.catStats[k] || { c: 0, w: 0 };
      data.catStats[k] = { c: Math.max(cur.c, v.c), w: Math.max(cur.w, v.w) };
    });
    save();
  }

  return {
    TOPICS, CATS, BADGES, EXPERT_MIN_CORRECT, EXPERT_MIN_RATE,
    get data() { return data; },
    get user() { return user; },
    serverAvailable,

    async init() {
      if (!serverAvailable) return null;
      try {
        const r = await api('auth/me');
        user = r.user || null;
        if (user) {
          const p = await api('progress');
          mergeServer(p.data);
          push('sync', { data });
        }
      } catch (e) { user = null; }
      return user;
    },
    async register(username, email, password) {
      const r = await api('auth/register', { method: 'POST', body: JSON.stringify({ username, email, password }) });
      user = r.user; push('sync', { data }); return user;
    },
    async login(username, password) {
      const r = await api('auth/login', { method: 'POST', body: JSON.stringify({ username, password }) });
      user = r.user;
      const p = await api('progress'); mergeServer(p.data); push('sync', { data });
      return user;
    },
    async logout() { try { await api('auth/logout', { method: 'POST' }); } catch (e) {} user = null; },

    isCompleted: id => data.completedTopics.includes(id),
    toggleTopic(id) {
      const i = data.completedTopics.indexOf(id);
      if (i >= 0) data.completedTopics.splice(i, 1); else data.completedTopics.push(id);
      save(); push('topic', { topic: id, on: i < 0 }); this.logActivity(); checkBadges();
      return i < 0;
    },
    isFavorite: id => data.favorites.includes(id),
    toggleFavorite(id) {
      const i = data.favorites.indexOf(id);
      if (i >= 0) data.favorites.splice(i, 1); else data.favorites.push(id);
      save(); push('favorite', { organ: id, on: i < 0 }); checkBadges();
      return i < 0;
    },
    viewOrgan(id) {
      if (!data.viewedOrgans.includes(id)) { data.viewedOrgans.push(id); save(); push('viewed', { organ: id }); checkBadges(); }
    },
    logActivity() {
      const t = today();
      if (!data.activityDays.includes(t)) { data.activityDays.push(t); save(); push('activity', { day: t }); }
      checkBadges();
    },
    addQuizResult(r) {
      const result = {
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        date: new Date().toISOString(), total: r.total, correct: r.correct,
        percent: Math.round((r.correct / r.total) * 100), duration: r.duration, cats: r.cats
      };
      data.quizResults.push(result);
      Object.entries(r.cats).forEach(([k, v]) => {
        const cur = data.catStats[k] || { c: 0, w: 0 };
        data.catStats[k] = { c: cur.c + v.c, w: cur.w + v.w };
      });
      save(); push('quiz', { result }); this.logActivity();
      return { result, newBadges: checkBadges() };
    },
    streak: () => streakOf(data),
    totalCorrect: () => totalCorrect(data),
    checkBadges,
    resetLocal() { data = empty(); save(); }
  };
})();
window.Store = Store;
