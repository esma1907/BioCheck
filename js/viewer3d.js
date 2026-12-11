const loading = document.getElementById('loading');
const showError = html => { if (loading) loading.innerHTML = `<div class="v-error">${html}</div>`; };

if (location.protocol === 'file:') {
  showError('⚠️ 3D model, dosyaya çift tıklanarak açıldığında yüklenemez.<br>Siteyi Node.js sunucusundan aç: <b>node-server</b> klasöründe <code>npm start</code>, sonra <b>http://localhost:3000</b>');
} else {
  try { await import('./viewer-za.js'); }
  catch (err) {
    console.error('3D model yüklenemedi:', err);
    showError('⚠️ 3D model yüklenemedi. İnternet bağlantını kontrol edip sayfayı yenile.');
  }
}
