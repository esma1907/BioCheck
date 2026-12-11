# 🧬 BioCheck – Anatomi ve Fizyoloji Eğitim Platformu

HTML · CSS · JavaScript · Node.js · MySQL ile yapılmış etkileşimli eğitim sitesi.

## 📁 Klasör yapısı

```
biocheck/
├── index.html              → BioCheck (ana sayfa + kaynakça)
├── anatomi.html            → Anatomi (14 sistem/konu)
├── fizyoloji.html          → Fizyoloji (15 konu)
├── canli-gosterim.html     → 3D insan vücudu (Three.js)
├── soru-cevap.html         → Zamanlı test (Türkçe 500 + OpenStax 688 soru)
├── mypart.html             → Profil, rozetler, seri, istatistik
├── kitap.html              → OpenStax ders kitabı okuyucu (menüde yok; konu sayfalarından açılır)
├── assets/
│   ├── hero.svg            → Ana sayfa görseli
│   ├── models/             → Z-Anatomy 3D modelleri (7 sistem, .glb) + lisans dosyaları
│   ├── draco/              → Sıkıştırılmış modelleri açan Draco çözücüsü
│   ├── data/               → Latince adlar (lexicon.json) ve tanımlar (definitions.json)
│   └── book/               → OpenStax A&P: 198 ünite (.js), toc.js, glossary.js, img/ (725 WebP şekil)
├── css/
│   ├── style.css           → Tüm sitenin stili (mavi-yeşil tema, dark/light)
│   ├── viewer.css          → 3D sayfasının stili
│   └── kitap.css           → Kitap okuyucu + konu sayfalarındaki kitap kartı
├── js/
│   ├── main.js             → Menü, tema düğmesi, bildirimler
│   ├── store.js            → İlerleme, rozet ve seri sistemi (localStorage + Node.js)
│   ├── topics.js           → Anatomi/Fizyoloji sayfa çizici
│   ├── content-anatomi.js  → Anatomi içerikleri
│   ├── content-fizyoloji.js→ Fizyoloji içerikleri
│   ├── organ-data.js       → 3D modeldeki ~70 yapının bilgileri
│   ├── viewer3d.js         → 3D başlatıcı
│   ├── viewer-za.js        → Gerçekçi 3D motor (Z-Anatomy, 2.800+ yapı)
│   ├── questions.js        → 500 soru
│   ├── questions-openstax.js → OpenStax bölüm sonu soruları (688, Türkçe çeviri)
│   ├── kitap.js            → Kitap okuyucu
│   ├── quiz.js             → Test motoru
│   └── mypart.js           → MyPart paneli
├── database/
│   ├── biocheck.sql        → Tablolar + 500 soru (npm run setup bunu yükler)
│   ├── schema.sql          → Yalnızca tablolar
│   └── build-sql.js        → questions.js değişirse biocheck.sql'i yeniden üretir
└── node-server/            → Node.js sunucusu (siteyi sunar + tüm API)
    ├── package.json
    ├── db.js               → MySQL bağlantısı
    ├── server.js           → Express: site dosyaları, giriş/kayıt, ilerleme, sorular, liderlik
    ├── setup.js            → Veritabanını kurar (npm run setup)
    └── seed.js             → Yalnızca soru tablosunu yeniden yükler
```

## 🚀 Kurulum (Windows/Mac + VS Code)

Gerekenler: **Node.js** (LTS, https://nodejs.org) ve **MySQL**. MySQL için XAMPP'ın MySQL'i, MAMP ya da MySQL Community Server kullanılabilir; Apache ve PHP **gerekmez**.

1. MySQL'i başlat (XAMPP kullanıyorsan Control Panel'den yalnızca **MySQL**).
2. VS Code'da `biocheck` klasörünü aç. **Terminal → New Terminal**:
   ```bash
   cd node-server
   npm install
   npm run setup      # yalnızca ilk sefer: biocheck veritabanı, tablolar ve 500 soru
   npm start
   ```
   `✅ BioCheck çalışıyor: http://localhost:3000` yazısını görmelisin.
3. Siteyi aç: **http://localhost:3000**

> MySQL'de root şifren varsa: `node-server/db.js` ve `node-server/setup.js` içindeki şifreyi değiştir ya da komutları şifreyle çalıştır: `DB_PASS=sifren npm run setup`, `DB_PASS=sifren npm start` (Windows PowerShell: `$env:DB_PASS="sifren"; npm start`).
> Klasörün yeri önemli değil; `htdocs` içinde olması gerekmez.

## 🔗 Parçalar nasıl birlikte çalışıyor?

| Katman | Görev |
|---|---|
| **HTML/CSS/JS** | Tüm sayfalar, 3D model, test ve panel arayüzü |
| **Node.js (Express)** (`node-server/`) | Site dosyalarını sunar; kayıt/giriş ve oturum (`/api/auth`), konu, favori, rozet, seri ve test sonuçlarını kaydetme (`/api/progress`), rastgele soru (`/api/questions`), liderlik tablosu (`/api/leaderboard`) |
| **MySQL** | Kullanıcılar, ilerleme verileri ve 500 soru |

- Şifreler bcrypt ile hashlenerek saklanır; oturum çerezi `httpOnly`'dir.
- Node.js kapalıysa ya da `index.html` çift tıklanarak açılırsa site yine çalışır: test `js/questions.js` içindeki aynı 500 soruyu kullanır, ilerleme tarayıcıda (localStorage) tutulur. Giriş/kayıt için sunucu gerekir.
- Giriş yapılmadıysa ilerleme tarayıcıda tutulur; giriş yapınca hesaba aktarılır.
- **Canlı Gösterim** sayfası Three.js'i internetten (CDN) yükler; internet bağlantısı gerekir.

## 🏅 Rozet sistemi

- **Uzmanlık rozetleri** (ör. *Dolaşım Uzmanı*): O sistemin tüm anatomi + fizyoloji konularını "tamamladım" olarak işaretle **ve** o kategoride en az **15 doğru** ile **%70** başarıya ulaş.
- Diğerleri: İlk Adım, 3/7/30 günlük seri, Kusursuz (%100), Maratoncu (50 soru), Yüzlük, 3D Kaşif, Koleksiyoncu, Anatomist, Fizyolog, BioCheck Ustası.
- Eşikleri değiştirmek için: `js/store.js` → `EXPERT_MIN_CORRECT`, `EXPERT_MIN_RATE`.

## 🧬 Gerçekçi 3D model (Z-Anatomy)

- 7 sistem: iskelet, eklem ve bağlar, kas, iç organlar, sinir, dolaşım, lenf. Bir katman açıldığında o sistemin modeli yüklenir; toplam yaklaşık 19 MB.
- Modeller yalnızca sayfa **sunucu üzerinden** açıldığında yüklenir (`npm start` → `http://localhost:3000`). Sayfa dosyaya çift tıklanarak açılırsa model yüklenemez; ekranda nasıl açılacağı yazar.
- Önemli organlara tıklayınca Türkçe bilgi kartı açılır. Diğer yüzlerce yapıda Latince ad, İngilizce Wikipedia tanımı ve bağlı olduğu yapı gösterilir. Sol paneldeki aramaya Latince ya da İngilizce ad yazılabilir (ör. "femur", "gyrus").
- Veri seti erkek bedenine dayanır. **Kadın** görünümünde erkeğe özgü organlar gizlenir, rahim, yumurtalıklar ve fallop tüpleri eklenir, beden silüeti değişir.
- **Lisans:** 3D modeller CC BY-NC-SA 4.0 koşullarıyla kullanılır: ticari kullanım yasak, kaynak gösterilmesi zorunlu, türev çalışmalar aynı lisansla paylaşılmalı. Kaynak notu 3D sayfasının altında ve ana sayfa kaynakçasındadır. `assets/models/License.txt`, `NOTICE.txt` ve `LICENSE.txt` dosyalarını silmeyin.

## 📘 Ders kitabı (OpenStax Anatomy & Physiology)

- `kitap.html` sayfası kitabın tamamını gösterir: 28 bölüm, 198 ünite, 725 şekil, 3.187 terimlik sözlük.
- **Türkçe çeviri:** Her ünitenin öğrenme hedefleri, "Bölüm Özeti", tüm başlıklar, 28 bölüm giriş sayfası, Önsöz, 688 çoktan seçmeli soru ve 3.187 terimlik sözlüğün tamamı Türkçeye çevrildi. Ayrıntılı ders metni İngilizce aslıyla, Türkçe özetin altında durur. Sağ üstteki 🇬🇧/🇹🇷 düğmesiyle tamamen İngilizce görünüme geçilebilir.
- **Nereden açılır?** Anatomi ve Fizyoloji sayfalarında her konunun altında "📘 OpenStax ders kitabında oku" kartı vardır. Ana sayfadaki "Ders Kitabı" kartından da açılır.
- Sol panelde bölüm/ünite listesi ve arama vardır. Arama kutusuna bir başlık ya da İngilizce terim yazınca (ör. "nefron", "nephron") sonuçlar çıkar.
- Metindeki noktalı altı çizili terimlerin üzerine gelince tanımları görünür. Şekle tıklayınca büyür.
- Her ünitenin sonundaki çoktan seçmeli sorular sayfada çözülür, açık uçlu sorularda "Cevabı göster" vardır. "✓ Okudum" düğmesi ilerlemeyi kaydeder.
- **Soru&Cevap** sayfasında soru bankası seçilebilir: Türkçe (500), OpenStax (688, Türkçe) ya da Karışık (1.188). OpenStax sorularında açıklamanın yanında "📘 Kitapta oku" bağlantısı vardır. Kategori istatistikleri ve rozetler her iki bankada da çalışır.
- Doğrudan bağlantı: `kitap.html?m=m45985` (ünite) veya `kitap.html?ch=19` (bölüm). Hazır test: `soru-cevap.html?bank=openstax&cat=dolasim`.
- Sayfa `file://` ile çift tıklanarak da açılır, sunucu gerekmez.
- **Lisans:** OpenStax College, *Anatomy & Physiology*, Rice University, 2013 – CC BY 3.0. Kaynak göstermek yeterlidir. Atıf her kitap sayfasının altında ve ana sayfa kaynakçasında yer alır. Şekiller web için küçültülüp WebP'ye çevrilmiştir.

## 🧍 3D Canlı Gösterim kısayolları

- Sürükle: döndür · Tekerlek: yakınlaştır · Sağ tık: kaydır · Tıkla: organı seç · `Esc`: seçimi kaldır
- Doğrudan organ açma: `canli-gosterim.html?organ=kalp` (id'ler `js/organ-data.js` içinde)

## 📚 Kaynaklar

Ana sayfanın en altındaki **Kaynakça** bölümünde listelenmiştir (OpenStax A&P 1. baskı – site içinde – ve 2e, NCBI StatPearls, TeachMeAnatomy, Kenhub, MedlinePlus vb.).
