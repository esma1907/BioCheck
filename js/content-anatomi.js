window.TOPIC_DATA = [
{
  id: 'a-temel', icon: '🧭', title: 'Temel Kavramlar ve Anatomik Terminoloji', organ: null,
  intro: 'Anatomi, vücudun yapısını; fizyoloji ise bu yapıların nasıl çalıştığını inceler. Anatomiyi doğru öğrenmenin ilk adımı ortak bir dil kullanmaktır.',
  sections: [
    { h: 'Organizasyon Düzeyleri', html: `
      <p>Canlı vücut basitten karmaşığa doğru <strong>kimyasal → hücre → doku → organ → sistem → organizma</strong> düzeylerinde örgütlenir. Yetişkin bir insan vücudunda yaklaşık <strong>37 trilyon</strong> hücre bulunduğu tahmin edilmektedir.</p>
      <p>Dört temel doku tipi vardır: <strong>epitel, bağ, kas ve sinir</strong> dokusu. İki veya daha fazla doku tipi bir araya gelerek organı, birlikte çalışan organlar da sistemi oluşturur.</p>` },
    { h: 'Anatomik Pozisyon', html: `
      <p>Tüm yön terimleri <strong>anatomik pozisyona</strong> göre tanımlanır: Vücut dik, yüz ve gözler öne bakar, kollar yanlarda, avuç içleri öne dönük, ayaklar paralel ve hafif aralıktır. Kişi yüzüstü yatıyorsa <strong>pron</strong>, sırtüstü yatıyorsa <strong>supin</strong> pozisyondadır.</p>` },
    { h: 'Yön Terimleri', html: `
      <div class="table-wrap"><table>
        <tr><th>Terim</th><th>Anlamı</th><th>Örnek</th></tr>
        <tr><td>Superior / İnferior</td><td>Yukarı (başa yakın) / Aşağı</td><td>Baş, boynun superiorundadır.</td></tr>
        <tr><td>Anterior (ventral) / Posterior (dorsal)</td><td>Ön / Arka</td><td>Sternum, kalbin anteriorundadır.</td></tr>
        <tr><td>Medial / Lateral</td><td>Orta hatta yakın / Uzak</td><td>Başparmak, serçe parmağın lateralindedir.</td></tr>
        <tr><td>Proksimal / Distal</td><td>Gövdeye veya bağlantı noktasına yakın / Uzak</td><td>Dirsek, bileğe göre proksimaldir.</td></tr>
        <tr><td>Süperfisiyel / Derin</td><td>Yüzeye yakın / Uzak</td><td>Deri, kaslara göre süperfisiyeldir.</td></tr>
        <tr><td>İpsilateral / Kontralateral</td><td>Aynı taraf / Karşı taraf</td><td>Sol beyin yarımküresi sağ eli kontralateral olarak yönetir.</td></tr>
      </table></div>` },
    { h: 'Vücut Düzlemleri ve Boşlukları', html: `
      <ul>
        <li><strong>Sagittal düzlem:</strong> Vücudu sağ ve sol olarak ayırır; tam ortadan geçene <strong>midsagittal (median)</strong> düzlem denir.</li>
        <li><strong>Frontal (koronal) düzlem:</strong> Vücudu ön ve arka parçalara ayırır.</li>
        <li><strong>Transvers (horizontal) düzlem:</strong> Vücudu üst ve alt parçalara ayırır; BT kesitleri bu düzlemdedir.</li>
      </ul>
      <p><strong>Dorsal boşluk</strong> kranial boşluk (beyin) ve vertebral kanaldan (omurilik) oluşur. <strong>Ventral boşluk</strong> ise diyafram ile ayrılan torakal boşluk (plevral boşluklar ve mediasten) ile abdominopelvik boşluktan oluşur. Karın bölgesi klinikte <strong>dört kadrana</strong> (sağ üst, sol üst, sağ alt, sol alt) veya <strong>dokuz bölgeye</strong> ayrılır.</p>
      <p>Seröz zarlar organları sarar: akciğeri <strong>plevra</strong>, kalbi <strong>perikard</strong>, karın organlarını <strong>periton</strong> örter. Her birinin organa yapışık <em>visseral</em> ve duvarı döşeyen <em>pariyetal</em> yaprağı vardır.</p>` }
  ],
  terms: [['Homeostazi', 'İç ortamın dinamik denge içinde sabit tutulması'], ['Mediasten', 'İki akciğer arasında kalan; kalp, trakea ve özofagusu içeren bölge'], ['Visseral', 'Organı doğrudan saran'], ['Pariyetal', 'Boşluk duvarını döşeyen'], ['Pron', 'Yüzüstü pozisyon'], ['Supin', 'Sırtüstü pozisyon']],
  dyk: 'Anatomi kelimesi Yunanca "ana" (yukarı/ayrı) ve "tome" (kesmek) kelimelerinden gelir; yani "kesip ayırmak" anlamındadır.'
},
{
  id: 'a-doku', icon: '🔬', title: 'Hücre ve Dokular', organ: null,
  intro: 'Hücre, canlılığın en küçük yapı ve işlev birimidir. Benzer hücreler ve hücreler arası madde bir araya gelerek dokuları oluşturur.',
  sections: [
    { h: 'Hücrenin Yapısı', html: `
      <p>Hücre; <strong>plazma zarı</strong>, <strong>sitoplazma</strong> ve <strong>çekirdek</strong> olmak üzere üç ana bölümden oluşur. Plazma zarı, fosfolipit çift tabakası içine gömülü proteinlerden oluşan <strong>akıcı mozaik</strong> yapıdadır ve seçici geçirgendir.</p>
      <div class="table-wrap"><table>
        <tr><th>Organel</th><th>Görevi</th></tr>
        <tr><td>Mitokondri</td><td>Oksidatif fosforilasyonla ATP üretimi; kendi DNA'sı vardır ve anneden kalıtılır</td></tr>
        <tr><td>Granüllü ER</td><td>Ribozomlarıyla salgı ve zar proteinlerinin sentezi</td></tr>
        <tr><td>Granülsüz ER</td><td>Lipit/steroid sentezi, detoksifikasyon; kas hücresinde (sarkoplazmik retikulum) Ca²⁺ deposu</td></tr>
        <tr><td>Golgi aygıtı</td><td>Proteinleri modifiye etme, paketleme ve yönlendirme</td></tr>
        <tr><td>Lizozom</td><td>Asit hidrolaz enzimleriyle hücre içi sindirim</td></tr>
        <tr><td>Peroksizom</td><td>Yağ asidi oksidasyonu, H₂O₂ yıkımı (katalaz)</td></tr>
        <tr><td>Sentrozom</td><td>Mikrotübül organizasyonu, iğ ipliklerinin oluşumu</td></tr>
      </table></div>` },
    { h: 'Epitel Doku', html: `
      <p>Vücut yüzeylerini örter, boşlukları döşer ve bezleri oluşturur. Damarsızdır, beslenmesini alttaki bağ dokudan difüzyonla sağlar; <strong>bazal membran</strong> üzerine oturur. Sınıflandırma <em>katman sayısı</em> (tek katlı, çok katlı, yalancı çok katlı) ve <em>hücre şekli</em> (yassı, kübik, prizmatik) ile yapılır.</p>
      <ul>
        <li><strong>Tek katlı yassı:</strong> Alveol, kapiller endoteli – difüzyon ve filtrasyon</li>
        <li><strong>Tek katlı prizmatik:</strong> Mide ve bağırsak – emilim ve salgı</li>
        <li><strong>Yalancı çok katlı silli prizmatik:</strong> Trakea – mukosiliyer temizlik</li>
        <li><strong>Çok katlı yassı keratinize:</strong> Epidermis; <strong>keratinize olmayan</strong>: ağız, özofagus, vajina</li>
        <li><strong>Değişici (transizyonel) epitel:</strong> Mesane ve üreter – gerilebilme</li>
      </ul>` },
    { h: 'Bağ, Kas ve Sinir Doku', html: `
      <p><strong>Bağ doku</strong> hücreler, lifler (kollajen, elastik, retiküler) ve ara maddeden oluşur. Gevşek ve sıkı bağ doku, yağ doku, kıkırdak (hiyalin, elastik, fibröz), kemik ve kan bağ doku örnekleridir.</p>
      <p><strong>Kas dokusu</strong> üç tiptir: çizgili iskelet kası (istemli, çok çekirdekli), kalp kası (istemsiz, interkalar disklerle bağlı) ve düz kas (istemsiz, iğ şekilli, tek çekirdekli).</p>
      <p><strong>Sinir dokusu</strong> uyarıları ileten <strong>nöronlar</strong> ve onları destekleyen <strong>glia hücrelerinden</strong> oluşur. MSS'de miyelini <em>oligodendrositler</em>, PSS'de <em>Schwann hücreleri</em> yapar.</p>` }
  ],
  terms: [['Bazal membran', 'Epitel ile bağ doku arasındaki ince ekstraselüler tabaka'], ['Mezotel', 'Seröz zarları döşeyen tek katlı yassı epitel'], ['Fibroblast', 'Kollajen ve ara madde üreten bağ doku hücresi'], ['Kondrosit', 'Kıkırdak hücresi'], ['Endotel', 'Damarları döşeyen tek katlı yassı epitel'], ['Glia', 'Sinir dokusunun destek hücreleri']],
  dyk: 'Bir insan beyninde yaklaşık 86 milyar nöron ve buna yakın sayıda glia hücresi bulunur.'
},
{
  id: 'a-iskelet', icon: '🦴', title: 'İskelet Sistemi', organ: 'kafatasi',
  intro: 'İskelet sistemi kemikler, kıkırdaklar, bağlar ve eklemlerden oluşur. Yetişkin iskeletinde standart olarak 206 kemik bulunur; yenidoğanda bu sayı kaynaşmalar nedeniyle daha fazladır (~270).',
  sections: [
    { h: 'Görevleri', html: `
      <ul>
        <li><strong>Destek ve şekil:</strong> Vücudun çatısını oluşturur.</li>
        <li><strong>Koruma:</strong> Kafatası beyni, göğüs kafesi kalp ve akciğerleri korur.</li>
        <li><strong>Hareket:</strong> Kaslar için kaldıraç görevi görür.</li>
        <li><strong>Mineral deposu:</strong> Vücuttaki kalsiyumun yaklaşık %99'u kemiktedir; fosfat da depolanır.</li>
        <li><strong>Hematopoez:</strong> Kırmızı kemik iliğinde kan hücreleri yapılır.</li>
        <li><strong>Enerji deposu:</strong> Sarı kemik iliğinde yağ depolanır.</li>
      </ul>` },
    { h: 'Aksiyel ve Apendiküler İskelet', html: `
      <p><strong>Aksiyel iskelet (80 kemik):</strong> Kafatası (kemik ve yüz kemikleri), kulak kemikçikleri, hyoid, omurga ve göğüs kafesi.</p>
      <p><strong>Apendiküler iskelet (126 kemik):</strong> Omuz kuşağı (klavikula, skapula), üst ekstremite, pelvis kuşağı (os coxae) ve alt ekstremite.</p>
      <div class="table-wrap"><table>
        <tr><th>Bölge</th><th>Kemikler</th></tr>
        <tr><td>Neurokranium (8)</td><td>Frontal, 2 parietal, 2 temporal, oksipital, sfenoid, etmoid</td></tr>
        <tr><td>Viserokranium (14)</td><td>Maksilla (2), zigomatik (2), nazal (2), lakrimal (2), palatin (2), inferior konka (2), vomer, mandibula</td></tr>
        <tr><td>Omurga</td><td>7 servikal, 12 torakal, 5 lomber, sakrum (5 kaynaşmış), koksiks</td></tr>
        <tr><td>Göğüs kafesi</td><td>Sternum + 12 çift kaburga (1–7 gerçek, 8–10 yalancı, 11–12 serbest)</td></tr>
        <tr><td>Üst ekstremite</td><td>Humerus, radius (lateral), ulna (medial), 8 karpal, 5 metakarp, 14 falanks</td></tr>
        <tr><td>Alt ekstremite</td><td>Femur, patella, tibia (medial), fibula (lateral), 7 tarsal, 5 metatars, 14 falanks</td></tr>
      </table></div>
      <p>Karpal kemikler proksimal sıradan lateralden mediale: <strong>skafoid, lunat, triquetrum, pisiform</strong>; distal sıra: <strong>trapezium, trapezoid, kapitat, hamat</strong>.</p>` },
    { h: 'Kemiğin Yapısı', html: `
      <p>Uzun bir kemikte gövdeye <strong>diafiz</strong>, uçlara <strong>epifiz</strong>, arada kalan bölgeye <strong>metafiz</strong> denir. Büyüme çağında metafizde <strong>epifiz plağı (büyüme kıkırdağı)</strong> bulunur. Kemiği dıştan <strong>periost</strong>, iç yüzeyden <strong>endost</strong> örter.</p>
      <p><strong>Kompakt kemiğin</strong> yapı birimi <strong>osteon (Havers sistemi)</strong>dir: merkezi Havers kanalı etrafında halkasal lameller ve lakünalarda osteositler bulunur. <strong>Süngerimsi kemik</strong> trabeküllerden oluşur ve kırmızı iliği barındırır.</p>
      <p>Hücreler: <strong>osteoblast</strong> (kemik yapar), <strong>osteosit</strong> (olgun hücre), <strong>osteoklast</strong> (kemiği yıkar; monosit-makrofaj kökenli, çok çekirdekli).</p>` },
    { h: 'Eklemler', html: `
      <p>Yapısal olarak <strong>fibröz</strong> (sütürler), <strong>kıkırdak</strong> (simfizis pubis, intervertebral diskler) ve <strong>sinovyal</strong> eklemler; işlevsel olarak sinartroz (hareketsiz), amfiartroz (az hareketli) ve diartroz (serbest hareketli) olarak sınıflanır.</p>
      <div class="table-wrap"><table>
        <tr><th>Sinovyal eklem tipi</th><th>Örnek</th></tr>
        <tr><td>Menteşe (ginglymus)</td><td>Humeroulnar (dirsek), interfalangeal</td></tr>
        <tr><td>Pivot (trokoid)</td><td>Atlantoaksiyel eklem, proksimal radioulnar</td></tr>
        <tr><td>Küresel (sferoid)</td><td>Omuz ve kalça eklemi</td></tr>
        <tr><td>Eyer (sellar)</td><td>Başparmağın karpometakarpal eklemi</td></tr>
        <tr><td>Elipsoid (kondiloid)</td><td>Radiokarpal (bilek) eklem</td></tr>
        <tr><td>Düzlem (plana)</td><td>İnterkarpal eklemler</td></tr>
      </table></div>` }
  ],
  terms: [['Foramen magnum', 'Oksipital kemikteki, medulla oblongatanın geçtiği büyük delik'], ['Atlas (C1)', 'Kafatasını taşıyan, gövdesi olmayan ilk boyun omuru'], ['Aksis (C2)', 'Dens (odontoid çıkıntı) taşıyan ikinci omur'], ['Asetabulum', 'Femur başının oturduğu kalça çukuru'], ['Fontanel', 'Bebek kafatasındaki kemikleşmemiş zarlı alanlar'], ['Sesamoid kemik', 'Tendon içinde gelişen kemik (örn. patella)']],
  dyk: 'Vücudun en uzun ve en güçlü kemiği femur, en küçük kemiği ise orta kulaktaki üzengi (stapes) kemiğidir.'
},
{
  id: 'a-kas', icon: '💪', title: 'Kas Sistemi', organ: 'pektoral',
  intro: 'İnsan vücudunda 600\'den fazla iskelet kası bulunur ve bu kaslar vücut ağırlığının yaklaşık %40\'ını oluşturur. Kaslar hareket, postür, ısı üretimi ve iç organların korunmasında görev alır.',
  sections: [
    { h: 'İskelet Kasının Yapısı', html: `
      <p>Kas dıştan <strong>epimizyum</strong> ile sarılır; kas lif demetleri (fasikül) <strong>perimizyum</strong>, tek tek kas lifleri <strong>endomizyum</strong> ile örtülüdür. Bu bağ doku katmanları birleşerek <strong>tendonu</strong> oluşturur.</p>
      <p>Kas lifi (hücre) içinde <strong>miyofibriller</strong>, miyofibrillerin içinde de kasılma birimi olan <strong>sarkomerler</strong> bulunur. Sarkomer iki <strong>Z çizgisi</strong> arasındaki bölgedir; ince filament <strong>aktin</strong>, kalın filament <strong>miyozin</strong>dir. A bandı miyozin uzunluğunca, I bandı yalnız aktin içeren bölgedir; H bölgesi yalnız miyozindir.</p>` },
    { h: 'Kasların İsimlendirilmesi ve Görev İlişkileri', html: `
      <p>Kaslar; şekil (deltoid = üçgen), büyüklük (maximus/minimus), yön (rectus = düz), baş sayısı (biceps, triceps, quadriceps), konum (temporalis) ve bağlanma noktalarına (sternokleidomastoid) göre adlandırılır.</p>
      <p>Hareketi esas yapan kas <strong>agonist (prime mover)</strong>, karşı hareketi yapan <strong>antagonist</strong>, yardımcı olan <strong>sinerjist</strong>, kemiği sabitleyen ise <strong>fiksatör</strong>dür. <strong>Origo</strong> sabit, <strong>insersiyo</strong> hareketli tutunma noktasıdır.</p>` },
    { h: 'Bölgelere Göre Önemli Kaslar', html: `
      <div class="table-wrap"><table>
        <tr><th>Kas</th><th>Ana görevi</th><th>Sinir</th></tr>
        <tr><td>Masseter, temporalis</td><td>Çiğneme – çeneyi kapatma</td><td>N. trigeminus (V3)</td></tr>
        <tr><td>Orbicularis oculi</td><td>Göz kapağını kapatma</td><td>N. facialis (VII)</td></tr>
        <tr><td>Sternokleidomastoid</td><td>Başı karşı tarafa döndürme</td><td>N. accessorius (XI)</td></tr>
        <tr><td>Diyafram</td><td>Ana inspirasyon kası</td><td>N. phrenicus (C3–C5)</td></tr>
        <tr><td>Deltoid</td><td>Kolun abdüksiyonu (15–90°)</td><td>N. axillaris</td></tr>
        <tr><td>Supraspinatus</td><td>Abdüksiyonun ilk 15°'si</td><td>N. suprascapularis</td></tr>
        <tr><td>Biceps brachii</td><td>Dirsek fleksiyonu, ön kol supinasyonu</td><td>N. musculocutaneus</td></tr>
        <tr><td>Triceps brachii</td><td>Dirsek ekstansiyonu</td><td>N. radialis</td></tr>
        <tr><td>Gluteus maximus</td><td>Kalça ekstansiyonu</td><td>N. gluteus inferior</td></tr>
        <tr><td>Quadriceps femoris</td><td>Diz ekstansiyonu</td><td>N. femoralis</td></tr>
        <tr><td>Hamstringler</td><td>Diz fleksiyonu, kalça ekstansiyonu</td><td>N. ischiadicus (tibial kısım)</td></tr>
        <tr><td>Gastroknemius, soleus</td><td>Ayak plantar fleksiyonu</td><td>N. tibialis</td></tr>
        <tr><td>Tibialis anterior</td><td>Ayak dorsifleksiyonu</td><td>N. fibularis profundus</td></tr>
      </table></div>
      <p><strong>Rotator manşet</strong> kasları: Supraspinatus, infraspinatus, teres minor ve subscapularis (SİTS).</p>` },
    { h: 'Kas Tiplerinin Karşılaştırması', html: `
      <div class="table-wrap"><table>
        <tr><th>Özellik</th><th>İskelet</th><th>Kalp</th><th>Düz</th></tr>
        <tr><td>Görünüm</td><td>Çizgili</td><td>Çizgili, dallı</td><td>Çizgisiz</td></tr>
        <tr><td>Çekirdek</td><td>Çok, periferde</td><td>1–2, merkezde</td><td>1, merkezde</td></tr>
        <tr><td>Kontrol</td><td>İstemli (somatik)</td><td>İstemsiz (otonom)</td><td>İstemsiz (otonom)</td></tr>
        <tr><td>Ca²⁺ bağlayan</td><td>Troponin C</td><td>Troponin C</td><td>Kalmodulin</td></tr>
        <tr><td>Rejenerasyon</td><td>Sınırlı (satellit hücreler)</td><td>Çok zayıf</td><td>İyi</td></tr>
      </table></div>` }
  ],
  terms: [['Sarkomer', 'İki Z çizgisi arası; kasılmanın temel birimi'], ['Motor ünite', 'Bir motor nöron ve uyardığı tüm kas lifleri'], ['Aponevroz', 'Yassı, geniş tendon yaprağı'], ['Fleksiyon', 'Eklem açısını küçülten hareket'], ['Abdüksiyon', 'Orta hattan uzaklaştırma'], ['Supinasyon', 'Avuç içini öne/yukarı çevirme']],
  dyk: 'Vücudun en büyük kası gluteus maximus, en küçük iskelet kası ise orta kulaktaki stapedius kasıdır.'
},
{
  id: 'a-sinir', icon: '🧠', title: 'Sinir Sistemi', organ: 'beyin',
  intro: 'Sinir sistemi vücudun iletişim ve kontrol merkezidir. Anatomik olarak merkezi sinir sistemi (MSS: beyin + omurilik) ve periferik sinir sistemi (PSS: kranial ve spinal sinirler, gangliyonlar) olarak ikiye ayrılır.',
  sections: [
    { h: 'Beynin Bölümleri', html: `
      <ul>
        <li><strong>Serebrum (uç beyin):</strong> İki hemisferden oluşur; korpus kallozum ile bağlanır. Lobları: frontal, parietal, temporal, oksipital ve insula.</li>
        <li><strong>Diensefalon (ara beyin):</strong> Talamus (duyuların aktarım istasyonu), hipotalamus (homeostaz, endokrin kontrol), epitalamus (pineal bez).</li>
        <li><strong>Beyin sapı:</strong> Mezensefalon (orta beyin), pons ve medulla oblongata; solunum ve kalp-damar merkezleri medulladadır.</li>
        <li><strong>Serebellum (beyincik):</strong> Denge, postür ve hareketlerin koordinasyonu; beyindeki nöronların çoğu buradadır.</li>
      </ul>
      <div class="table-wrap"><table>
        <tr><th>Kortikal alan</th><th>Konum</th><th>Görev</th></tr>
        <tr><td>Primer motor korteks</td><td>Presentral girus (frontal)</td><td>İstemli hareket</td></tr>
        <tr><td>Primer somatosensoriyel korteks</td><td>Postsentral girus (parietal)</td><td>Dokunma, ağrı, ısı, pozisyon</td></tr>
        <tr><td>Broca alanı</td><td>İnferior frontal girus (genelde sol)</td><td>Konuşmanın motor üretimi</td></tr>
        <tr><td>Wernicke alanı</td><td>Superior temporal girus arkası</td><td>Dilin anlaşılması</td></tr>
        <tr><td>Primer görme korteksi</td><td>Oksipital lob (kalkarin sulkus)</td><td>Görme</td></tr>
        <tr><td>Primer işitme korteksi</td><td>Transvers temporal girus (Heschl)</td><td>İşitme</td></tr>
      </table></div>` },
    { h: 'Meninksler ve BOS', html: `
      <p>Beyin ve omurilik dıştan içe <strong>dura mater</strong>, <strong>araknoid mater</strong> ve <strong>pia mater</strong> ile sarılır. Araknoid ile pia arasındaki <strong>subaraknoid aralıkta</strong> beyin-omurilik sıvısı (BOS) dolaşır.</p>
      <p>BOS, ventriküllerdeki <strong>koroid pleksus</strong> tarafından günde yaklaşık 500 mL üretilir. Yol: Lateral ventriküller → interventriküler (Monro) delik → 3. ventrikül → serebral akuadukt (Sylvius) → 4. ventrikül → subaraknoid aralık → araknoid granülasyonlarla venöz sinüslere emilim.</p>` },
    { h: 'Omurilik ve Spinal Sinirler', html: `
      <p>Omurilik foramen magnumdan başlar ve yetişkinde genellikle <strong>L1–L2</strong> düzeyinde <strong>konus medullaris</strong> ile sonlanır; altında <strong>kauda equina</strong> bulunur. Kesitte ortada kelebek şeklinde <strong>gri cevher</strong> (ön boynuz motor, arka boynuz duyu), çevrede <strong>beyaz cevher</strong> yer alır.</p>
      <p><strong>31 çift spinal sinir</strong> vardır: 8 servikal, 12 torakal, 5 lomber, 5 sakral, 1 koksigeal. Arka kök duyusal (gangliyonlu), ön kök motordur; birleşerek mikst spinal siniri oluştururlar. Önemli pleksuslar: servikal (C1–C4), brakiyal (C5–T1), lomber (L1–L4), sakral (L4–S4).</p>` },
    { h: '12 Çift Kranial Sinir', html: `
      <div class="table-wrap"><table>
        <tr><th>No</th><th>Sinir</th><th>Tip</th><th>Temel görev</th></tr>
        <tr><td>I</td><td>Olfaktoryus</td><td>Duyu</td><td>Koku</td></tr>
        <tr><td>II</td><td>Optikus</td><td>Duyu</td><td>Görme</td></tr>
        <tr><td>III</td><td>Okulomotorius</td><td>Motor (+parasempatik)</td><td>Çoğu göz kası, göz kapağı kaldırma, pupilla daralması</td></tr>
        <tr><td>IV</td><td>Troklearis</td><td>Motor</td><td>Superior oblik kas</td></tr>
        <tr><td>V</td><td>Trigeminus</td><td>Mikst</td><td>Yüz duyusu, çiğneme kasları</td></tr>
        <tr><td>VI</td><td>Abdusens</td><td>Motor</td><td>Lateral rektus kası</td></tr>
        <tr><td>VII</td><td>Fasiyalis</td><td>Mikst</td><td>Mimik kasları, dilin ön 2/3 tat, gözyaşı ve tükürük bezleri</td></tr>
        <tr><td>VIII</td><td>Vestibulokoklearis</td><td>Duyu</td><td>İşitme ve denge</td></tr>
        <tr><td>IX</td><td>Glossofaringeus</td><td>Mikst</td><td>Dilin arka 1/3 tat, parotis, karotis sinüs</td></tr>
        <tr><td>X</td><td>Vagus</td><td>Mikst</td><td>Göğüs ve karın organlarının parasempatik innervasyonu, larinks</td></tr>
        <tr><td>XI</td><td>Aksesorius</td><td>Motor</td><td>Sternokleidomastoid ve trapezius</td></tr>
        <tr><td>XII</td><td>Hipoglossus</td><td>Motor</td><td>Dil kasları</td></tr>
      </table></div>` },
    { h: 'Otonom Sinir Sistemi', html: `
      <p><strong>Sempatik</strong> bölüm torakolomber (T1–L2) çıkışlıdır, "savaş ya da kaç" yanıtını yönetir; preganglionik lifler kısa, postganglionik lifler uzundur. <strong>Parasempatik</strong> bölüm kraniosakral (III, VII, IX, X ve S2–S4) çıkışlıdır, "dinlen ve sindir" yanıtını yönetir; gangliyonlar organa yakındır.</p>` }
  ],
  terms: [['Girus / Sulkus', 'Beyin yüzeyindeki kıvrım / oluk'], ['Korpus kallozum', 'İki hemisferi birleştiren en büyük komissural yol'], ['Bazal gangliyonlar', 'Hareketin başlatılması ve düzenlenmesinde rol alan çekirdekler'], ['Limbik sistem', 'Duygu ve bellek (hipokampus, amigdala)'], ['Dermatom', 'Tek bir spinal sinir kökünün duyusal alanı'], ['Kauda equina', 'Konus medullaris altındaki sinir kökleri demeti']],
  dyk: 'Beyin vücut ağırlığının yalnızca ~%2\'si olduğu hâlde dinlenim hâlinde vücudun kullandığı enerjinin yaklaşık %20\'sini tüketir.'
},
{
  id: 'a-duyu', icon: '👁️', title: 'Duyu Organları', organ: 'goz',
  intro: 'Özel duyular (görme, işitme, denge, tat ve koku) özelleşmiş duyu organlarıyla; genel duyular (dokunma, basınç, ağrı, sıcaklık, propriosepsiyon) ise vücuda yayılmış reseptörlerle algılanır.',
  sections: [
    { h: 'Göz', html: `
      <p>Göz küresinin duvarı üç tabakadır: <strong>Fibröz tabaka</strong> (sklera ve kornea), <strong>vasküler tabaka – uvea</strong> (koroid, siliyer cisim, iris) ve <strong>nöral tabaka</strong> (retina).</p>
      <ul>
        <li><strong>Kornea:</strong> Işığı en çok kıran yapıdır; damarsızdır.</li>
        <li><strong>Lens:</strong> Siliyer kas aracılığıyla akomodasyon (yakın-uzak odaklanma) yapar.</li>
        <li><strong>Retina:</strong> Çubuk hücreler (karanlıkta görme, ~120 milyon) ve koni hücreler (renkli ve keskin görme, ~6 milyon). <strong>Fovea santralis</strong> yalnızca koni içerir; <strong>optik disk</strong> (kör nokta) fotoreseptör içermez.</li>
        <li><strong>Humör aköz:</strong> Siliyer cisim tarafından üretilir, Schlemm kanalından drene olur; drenaj bozulursa göz içi basıncı artar (glokom).</li>
      </ul>
      <p>Pupillayı <strong>sfinkter pupilla</strong> (parasempatik, n. III) daraltır, <strong>dilatator pupilla</strong> (sempatik) genişletir.</p>` },
    { h: 'Kulak', html: `
      <p><strong>Dış kulak:</strong> Kulak kepçesi (aurikula) ve dış kulak yolu; kulak zarında sonlanır.</p>
      <p><strong>Orta kulak:</strong> Kemikçikler <strong>malleus (çekiç), inkus (örs), stapes (üzengi)</strong>; östaki borusu basıncı dengeler. Stapes, oval pencereye oturur.</p>
      <p><strong>İç kulak:</strong> Kemik labirent içinde zar labirent. <strong>Koklea</strong> işitmeden sorumludur (Corti organı, baziler membran). <strong>Vestibül</strong> (utrikulus ve sakkulus: doğrusal ivme) ve <strong>yarım daire kanalları</strong> (açısal ivme) dengeyi sağlar.</p>` },
    { h: 'Tat ve Koku', html: `
      <p>Tat tomurcukları çoğunlukla dil papillalarında (çevresi hendekli – sirkumvallat, mantarsı – fungiform, yaprak – foliat) bulunur; filiform papillalarda tat tomurcuğu yoktur. Beş temel tat: tatlı, tuzlu, ekşi, acı ve umami.</p>
      <p>Koku reseptörleri burun boşluğunun tavanındaki <strong>olfaktör epitelde</strong> yer alır; koku yolu talamusa uğramadan doğrudan olfaktör kortekse ve limbik sisteme ulaşan tek duyudur.</p>` }
  ],
  terms: [['Akomodasyon', 'Lensin şekil değiştirerek yakına odaklanması'], ['Miyopi', 'Görüntünün retinanın önüne düşmesi; ıraksak (kalın kenarlı) mercekle düzeltilir'], ['Hipermetropi', 'Görüntünün retinanın arkasına düşmesi; yakınsak mercekle düzeltilir'], ['Endolenf', 'Zar labirent içindeki K⁺ zengin sıvı'], ['Perilenf', 'Kemik ve zar labirent arasındaki Na⁺ zengin sıvı'], ['Propriosepsiyon', 'Eklem ve vücut pozisyon duyusu']],
  dyk: 'İnsan gözü uygun koşullarda milyonlarca farklı renk tonunu ayırt edebilir; bunu yalnızca üç tip koni hücresiyle başarır.'
},
{
  id: 'a-dolasim', icon: '❤️', title: 'Dolaşım Sistemi', organ: 'kalp',
  intro: 'Dolaşım (kardiyovasküler) sistemi kalp, kan damarları ve kandan oluşur. Oksijen, besin, hormon ve atıkları taşır; vücut ısısının ve pH\'nın düzenlenmesine katkıda bulunur.',
  sections: [
    { h: 'Kalbin Anatomisi', html: `
      <p>Kalp, mediastende iki akciğer arasında, sternumun arkasında yer alır; kütlesinin yaklaşık üçte ikisi orta hattın solundadır. Tepesi (<strong>apeks</strong>) sola, aşağıya ve öne bakar; yetişkinde yaklaşık yumruk büyüklüğünde ve 250–350 g ağırlığındadır.</p>
      <p>Duvar katmanları: <strong>epikard</strong> (visseral perikard), <strong>miyokard</strong> (kalp kası) ve <strong>endokard</strong>. Kalbi saran çift katlı kese <strong>perikard</strong>tır.</p>
      <p>Dört boşluğu vardır: sağ ve sol <strong>atriyum</strong>, sağ ve sol <strong>ventrikül</strong>. Sol ventrikül duvarı, sistemik dolaşıma kan pompaladığı için en kalın olandır.</p>
      <div class="table-wrap"><table>
        <tr><th>Kapak</th><th>Konum</th><th>Yapı</th></tr>
        <tr><td>Triküspit</td><td>Sağ atriyum – sağ ventrikül</td><td>3 yaprakçık, korda tendinea</td></tr>
        <tr><td>Mitral (biküspit)</td><td>Sol atriyum – sol ventrikül</td><td>2 yaprakçık</td></tr>
        <tr><td>Pulmoner</td><td>Sağ ventrikül – pulmoner gövde</td><td>3 yarımay yaprakçık</td></tr>
        <tr><td>Aort</td><td>Sol ventrikül – aorta</td><td>3 yarımay yaprakçık</td></tr>
      </table></div>` },
    { h: 'Kanın Kalpteki Yolu', html: `
      <ol>
        <li>Üst ve alt <strong>vena kava</strong> + koroner sinüs → sağ atriyum</li>
        <li>Triküspit kapak → sağ ventrikül → pulmoner kapak → <strong>pulmoner arter</strong> (oksijeni az kan)</li>
        <li>Akciğer kapillerleri (gaz değişimi) → 4 <strong>pulmoner ven</strong> (oksijeni zengin kan) → sol atriyum</li>
        <li>Mitral kapak → sol ventrikül → aort kapak → <strong>aorta</strong> → sistemik dolaşım</li>
      </ol>
      <p>Kalbi besleyen <strong>koroner arterler</strong> aortun başlangıcından (aort sinüslerinden) çıkar: Sol koroner arter (LAD ve sirkumfleks dalları) ve sağ koroner arter.</p>` },
    { h: 'İleti Sistemi', html: `
      <p>Elektriksel uyarı <strong>sinoatriyal (SA) düğüm</strong>den başlar (doğal pacemaker, sağ atriyum duvarında) → atriyumlar → <strong>atriyoventriküler (AV) düğüm</strong> (iletide gecikme) → <strong>His demeti</strong> → sağ ve sol dal → <strong>Purkinje lifleri</strong> → ventrikül miyokardı.</p>` },
    { h: 'Kan Damarları', html: `
      <p>Arter ve venlerin duvarı üç tabakadır: <strong>tunika intima</strong> (endotel), <strong>tunika media</strong> (düz kas, elastik lifler) ve <strong>tunika eksterna/adventisya</strong>. Arterlerde media kalın; venlerde lümen geniş, duvar ince ve özellikle bacaklarda <strong>kapakçıklar</strong> vardır. Kapillerler tek katlı endotelden oluşur ve madde alışverişinin yapıldığı yerdir.</p>
      <p><strong>Aortanın dalları:</strong> Arkus aortadan sırasıyla <strong>brakiyosefalik gövde</strong> (sağ subklavyen + sağ ortak karotis), <strong>sol ortak karotis</strong> ve <strong>sol subklavyen arter</strong> çıkar. Abdominal aortadan çölyak gövde, superior ve inferior mezenterik arterler, renal arterler çıkar; aorta L4 düzeyinde ortak iliak arterlere ayrılır.</p>
      <p><strong>Hepatik portal sistem:</strong> Sindirim kanalından gelen kan (superior mezenterik ve splenik venlerin birleşmesiyle oluşan portal ven) önce karaciğere gider; böylece emilen maddeler işlenir.</p>` }
  ],
  terms: [['Sistol / Diyastol', 'Kasılma / gevşeme evresi'], ['Korda tendinea', 'AV kapakları papiller kaslara bağlayan lifler'], ['Foramen ovale', 'Fetüste atriyumlar arası açıklık; doğumdan sonra fossa ovalis olur'], ['Duktus arteriozus', 'Fetüste pulmoner arter ile aortu bağlayan damar; ligamentum arteriozum olur'], ['Anastomoz', 'Damarlar arası bağlantı'], ['Willis poligonu', 'Beyin tabanındaki arteriyel halka']],
  dyk: 'Bir yetişkinin tüm kan damarları uç uca eklenirse uzunluğunun yaklaşık 100.000 km olduğu tahmin edilir — Dünya\'nın çevresini iki kez dolaşabilir!'
},
{
  id: 'a-lenf', icon: '🛡️', title: 'Lenf ve Bağışıklık Sistemi', organ: 'dalak',
  intro: 'Lenfatik sistem dokulardan sızan sıvıyı (lenf) toplayıp kana geri döndürür, yağların emiliminde görev alır ve bağışıklık hücrelerinin olgunlaştığı, karşılaştığı organları içerir.',
  sections: [
    { h: 'Lenf Damarları ve Akışı', html: `
      <p>Kapillerlerden dokuya sızan sıvının bir kısmı uçları kapalı <strong>lenf kapillerlerine</strong> girer. Lenf; lenf damarları → lenf düğümleri → lenf gövdeleri → kanallar yoluyla venöz sisteme döner.</p>
      <ul>
        <li><strong>Duktus torasikus:</strong> En büyük lenf kanalı; vücudun alt yarısının ve sol üst kısmının lenfini toplar, sol venöz açıya (sol iç juguler + sol subklavyen ven) dökülür. Başlangıcında <strong>sisterna kili</strong> bulunur.</li>
        <li><strong>Sağ lenf kanalı:</strong> Sağ baş-boyun, sağ kol ve sağ göğüs yarısının lenfini sağ venöz açıya boşaltır.</li>
      </ul>
      <p>İnce bağırsaktaki lenf kapillerlerine <strong>lakteal</strong> denir; yağlar şilomikronlar hâlinde buraya emilir.</p>` },
    { h: 'Lenfoid Organlar', html: `
      <p><strong>Primer (merkezi) lenfoid organlar:</strong> Kemik iliği (B lenfositlerin olgunlaşması) ve <strong>timus</strong> (T lenfositlerin olgunlaşması; ergenlikten sonra küçülür).</p>
      <p><strong>Sekonder (periferik) lenfoid organlar:</strong> Lenf düğümleri, dalak, bademcikler (tonsiller) ve mukozayla ilişkili lenfoid doku (MALT, ince bağırsakta <strong>Peyer plakları</strong>).</p>
      <p><strong>Dalak</strong> sol üst kadranda, 9–11. kaburgalar hizasındadır. <em>Beyaz pulpa</em> bağışıklık yanıtında, <em>kırmızı pulpa</em> yaşlı eritrositlerin yıkımında görev alır.</p>` }
  ],
  terms: [['Lenf düğümü', 'Lenfi süzen, fasulye şekilli organ'], ['Lakteal', 'İnce bağırsak villuslarındaki lenf kapilleri'], ['Timus', 'T hücrelerinin olgunlaştığı organ'], ['Peyer plakları', 'İleumdaki lenfoid foliküller'], ['Waldeyer halkası', 'Farinks çevresindeki tonsiller halkası'], ['Ödem', 'Dokuda aşırı sıvı birikimi']],
  dyk: 'Kalp gibi bir pompası olmayan lenf sistemi, akışını iskelet kaslarının kasılması, solunum hareketleri ve damarlardaki kapakçıklar sayesinde sağlar.'
},
{
  id: 'a-solunum', icon: '🫁', title: 'Solunum Sistemi', organ: 'akciger-sag',
  intro: 'Solunum sistemi havayı iletip ısıtan, nemlendiren ve temizleyen iletim bölümü ile gaz değişiminin yapıldığı solunum bölümünden oluşur.',
  sections: [
    { h: 'Üst Solunum Yolları', html: `
      <p><strong>Burun boşluğu</strong> konkalarla havayı ısıtır ve nemlendirir; paranazal sinüsler (frontal, maksiller, etmoid, sfenoid) kafatasını hafifletir ve sese rezonans katar. <strong>Farinks</strong> nazofarinks, orofarinks ve laringofarinks olarak üç bölümdür.</p>
      <p><strong>Larinks (gırtlak)</strong> ses tellerini taşır; tiroid (Âdem elması), krikoid ve epiglot kıkırdakları başlıcalarıdır. Yutkunma sırasında <strong>epiglot</strong> gırtlak girişini kapatır.</p>` },
    { h: 'Alt Solunum Yolları', html: `
      <p><strong>Trakea</strong> yaklaşık 10–12 cm uzunluğundadır; arkası açık C şeklinde 16–20 hiyalin kıkırdak halka içerir. Yaklaşık <strong>T4–T5</strong> düzeyinde (karina) sağ ve sol ana bronşa ayrılır. <strong>Sağ ana bronş</strong> daha kısa, geniş ve dik olduğundan yutulan yabancı cisimler daha sık buraya kaçar.</p>
      <p>Bronş ağacı: Ana bronş → lober bronş → segmenter bronş → bronşiyoller → terminal bronşiyoller (iletim bölgesinin sonu) → respiratuvar bronşiyoller → alveoler kanallar → <strong>alveoller</strong>.</p>` },
    { h: 'Akciğerler ve Alveoller', html: `
      <p><strong>Sağ akciğer 3 lobludur</strong> (üst, orta, alt; oblik ve horizontal fissür). <strong>Sol akciğer 2 lobludur</strong> (üst ve alt; yalnızca oblik fissür), kalbe yer açan <strong>kardiyak çentik</strong> ve <strong>lingula</strong> içerir.</p>
      <p>Alveol duvarında <strong>Tip I pnömositler</strong> (gaz değişimi, yüzeyin ~%95'i) ve <strong>Tip II pnömositler</strong> (sürfaktan salgısı) bulunur; alveoler makrofajlar (toz hücreleri) temizlik yapar. İki akciğerde yaklaşık <strong>300–500 milyon alveol</strong> vardır.</p>
      <p>Akciğerleri <strong>plevra</strong> sarar: visseral ve pariyetal yapraklar arasındaki ince sıvı tabakası yüzey gerilimi oluşturarak akciğerlerin göğüs duvarını izlemesini sağlar.</p>` }
  ],
  terms: [['Karina', 'Trakeanın ana bronşlara ayrıldığı çatal'], ['Sürfaktan', 'Alveol yüzey gerilimini azaltan lipoprotein'], ['Hilus', 'Bronş, damar ve sinirlerin akciğere girdiği bölge'], ['Glottis', 'Ses telleri ve aralarındaki açıklık'], ['Bronkopulmoner segment', 'Kendi segmenter bronşu olan akciğer birimi'], ['Pnömotoraks', 'Plevral boşluğa hava girmesi']],
  dyk: 'Tüm alveollerin açık yüzey alanı yaklaşık 70 m² kadardır — kabaca bir tenis kortunun üçte biri!'
},
{
  id: 'a-sindirim', icon: '🍽️', title: 'Sindirim Sistemi', organ: 'mide',
  intro: 'Sindirim sistemi ağızdan anüse uzanan sindirim kanalı ile tükürük bezleri, karaciğer, safra kesesi ve pankreas gibi yardımcı organlardan oluşur.',
  sections: [
    { h: 'Sindirim Kanalının Duvar Yapısı', html: `
      <p>Özofagustan anüse kadar duvar dört tabakalıdır: <strong>mukoza</strong>, <strong>submukoza</strong> (Meissner pleksusu), <strong>muskularis eksterna</strong> (iç sirküler ve dış longitudinal kaslar arasında Auerbach – miyenterik pleksus) ve <strong>seroza/adventisya</strong>.</p>` },
    { h: 'Ağız, Farinks ve Özofagus', html: `
      <p>Yetişkinde <strong>32 diş</strong> (her yarım çenede 2 kesici, 1 köpek, 2 küçük azı, 3 büyük azı), çocukta 20 süt dişi bulunur. Tükürük bezleri: <strong>parotis</strong> (en büyük, seröz), <strong>submandibular</strong> (en çok tükürük üreten), <strong>sublingual</strong>.</p>
      <p><strong>Özofagus</strong> yaklaşık 25 cm'dir; diyaframdaki özofageal hiatustan geçer. Üst üçte biri çizgili, alt üçte biri düz kas içerir.</p>` },
    { h: 'Mide', html: `
      <p>Mide bölümleri: <strong>kardiya, fundus, korpus</strong> ve <strong>pilor</strong> (pilor sfinkteri). Muskularis eksternasında üçüncü bir <strong>oblik kas</strong> tabakası bulunur. İç yüzeyde kıvrımlar (<strong>rugalar</strong>) vardır.</p>
      <div class="table-wrap"><table>
        <tr><th>Hücre</th><th>Salgı</th></tr>
        <tr><td>Parietal (oksintik) hücre</td><td>HCl ve intrinsik faktör (B12 emilimi için)</td></tr>
        <tr><td>Esas (şef) hücre</td><td>Pepsinojen, mide lipazı</td></tr>
        <tr><td>G hücresi (antrum)</td><td>Gastrin</td></tr>
        <tr><td>D hücresi</td><td>Somatostatin</td></tr>
        <tr><td>Mukus boyun hücreleri</td><td>Koruyucu mukus ve bikarbonat</td></tr>
      </table></div>` },
    { h: 'İnce ve Kalın Bağırsak', html: `
      <p><strong>İnce bağırsak</strong> ~6 m uzunluğundadır: <strong>duodenum</strong> (~25 cm, C şeklinde; safra ve pankreas kanalları Vater ampullasına açılır), <strong>jejunum</strong> ve <strong>ileum</strong> (B12 ve safra tuzlarının emildiği yer). Yüzey alanı <em>sirküler katlantılar → villuslar → mikrovilluslar</em> ile büyük ölçüde artar.</p>
      <p><strong>Kalın bağırsak</strong> ~1,5 m'dir: çekum (+ apendiks), çıkan, transvers, inen ve sigmoid kolon, rektum ve anal kanal. Dış longitudinal kas üç şerit hâlinde (<strong>tenia koli</strong>) toplanır; keseler (<strong>haustra</strong>) oluşur. Görevi su ve elektrolit emilimidir.</p>` },
    { h: 'Yardımcı Organlar', html: `
      <p><strong>Karaciğer</strong> vücudun en büyük iç organı ve en büyük bezidir (~1,5 kg), sağ üst kadrandadır. Yapı birimi <strong>hepatik lobül</strong>dür; kan hem hepatik arterden (%25) hem portal venden (%75) gelir. Safra üretir; glikojen depolar, plazma proteinlerini (albümin, pıhtılaşma faktörleri) sentezler, ilaç ve toksinleri detoksifiye eder.</p>
      <p><strong>Safra kesesi</strong> safrayı depolar ve yoğunlaştırır. <strong>Pankreas</strong> hem ekzokrin (sindirim enzimleri, HCO₃⁻) hem endokrin (Langerhans adacıkları) bezdir; başı duodenum kavsine oturur.</p>` }
  ],
  terms: [['Peristaltizm', 'Kanal boyunca ilerleyen ritmik kasılma dalgası'], ['Kimus', 'Mideden çıkan yarı sıvı besin bulamacı'], ['Villus', 'İnce bağırsak mukozasının parmaksı çıkıntısı'], ['Oddi sfinkteri', 'Ortak safra kanalının duodenuma açılımını kontrol eden sfinkter'], ['Mezenter', 'Bağırsakları karın arka duvarına asan periton katlantısı'], ['Haustra', 'Kalın bağırsak duvarındaki keseler']],
  dyk: 'Karaciğer, kütlesinin büyük bölümü cerrahi olarak çıkarılsa bile yeniden büyüyebilen olağanüstü bir rejenerasyon yeteneğine sahiptir.'
},
{
  id: 'a-bosaltim', icon: '💧', title: 'Boşaltım (Üriner) Sistem', organ: 'bobrek-sol',
  intro: 'Üriner sistem iki böbrek, iki üreter, mesane ve üretradan oluşur. Kan plazmasını süzerek atıkları uzaklaştırır; sıvı-elektrolit dengesini, asit-baz dengesini ve kan basıncını düzenler.',
  sections: [
    { h: 'Böbreğin Konumu ve Yapısı', html: `
      <p>Böbrekler <strong>retroperitoneal</strong> yerleşimlidir ve yaklaşık T12–L3 vertebralar arasındadır; <strong>sağ böbrek</strong> karaciğer nedeniyle biraz <strong>daha aşağıdadır</strong>. Üstlerinde <strong>adrenal (böbreküstü) bezler</strong> oturur.</p>
      <p>Böbrek dıştan içe: renal kapsül → <strong>korteks</strong> → <strong>medulla</strong> (renal piramitler; aralarında renal kolonlar) → minör kaliksler → majör kaliksler → <strong>renal pelvis</strong> → üreter. Damar, sinir ve üreterin girip çıktığı yer <strong>hilum</strong>dur.</p>` },
    { h: 'Nefron', html: `
      <p>Böbreğin yapısal ve işlevsel birimi <strong>nefron</strong>dur; her böbrekte yaklaşık <strong>1 milyon</strong> nefron bulunur.</p>
      <ol>
        <li><strong>Renal korpuskül:</strong> Glomerül (kapiller yumağı) + Bowman kapsülü</li>
        <li><strong>Proksimal kıvrımlı tübül</strong> (fırçamsı kenarlı, geri emilimin büyük kısmı)</li>
        <li><strong>Henle kulpu</strong> (inen ve çıkan kol)</li>
        <li><strong>Distal kıvrımlı tübül</strong></li>
        <li><strong>Toplayıcı kanal</strong> (birçok nefron ortaktır)</li>
      </ol>
      <p>Kan yolu: Renal arter → segmental → interlober → arkuat → interlobüler arterler → <strong>afferent arteriyol</strong> → glomerül → <strong>efferent arteriyol</strong> → peritübüler kapillerler / vaza rekta. <strong>Jukstaglomerüler aparat</strong> (granüler hücreler + makula densa) renin salgılar.</p>
      <p>Korteksteki nefronlar <strong>kortikal</strong> (%85), kortikomedüller sınırdakiler <strong>jukstamedüller</strong> nefronlardır; uzun Henle kulpları idrarın yoğunlaştırılmasını sağlar.</p>` },
    { h: 'Üreter, Mesane ve Üretra', html: `
      <p><strong>Üreterler</strong> ~25–30 cm uzunluğunda, peristaltizmle idrarı taşır. <strong>Mesane</strong> değişici epitelle döşelidir; duvar kası <strong>detrusor</strong>dur, tabanındaki üçgen bölge <strong>trigon</strong> olarak adlandırılır. Normal kapasite ~400–600 mL'dir.</p>
      <p><strong>Üretra</strong> kadında ~4 cm, erkekte ~18–20 cm'dir (prostatik, membranöz ve süngerimsi bölümler). İç üretral sfinkter düz kastan (istemsiz), dış üretral sfinkter iskelet kasından (istemli) oluşur.</p>` }
  ],
  terms: [['Retroperitoneal', 'Periton arkasında yer alan'], ['Podosit', 'Bowman kapsülünün visseral yaprağındaki ayaksı hücreler'], ['Makula densa', 'Distal tübüldeki NaCl algılayıcı hücreler'], ['Vaza rekta', 'Jukstamedüller nefronların uzun peritübüler kapillerleri'], ['Mikturisyon', 'İdrar yapma refleksi'], ['Trigon', 'Mesane tabanındaki üçgen düz alan']],
  dyk: 'Böbrekler her gün yaklaşık 180 litre plazmayı süzer, ama bunun %99\'unu geri emer; sonuçta günde yalnızca ~1,5 litre idrar oluşur.'
},
{
  id: 'a-endokrin', icon: '⚗️', title: 'Endokrin Sistem', organ: 'tiroid',
  intro: 'Endokrin sistem, kanala salgı yapan kanalsız bezlerden ve onların hormonlarından oluşur. Hormonlar kan yoluyla hedef hücrelerdeki reseptörlere bağlanarak etki eder.',
  sections: [
    { h: 'Başlıca Endokrin Bezler', html: `
      <div class="table-wrap"><table>
        <tr><th>Bez</th><th>Konum</th><th>Başlıca hormonlar</th></tr>
        <tr><td>Hipotalamus</td><td>Diensefalon</td><td>TRH, CRH, GnRH, GHRH, somatostatin, dopamin; ADH ve oksitosin (üretir)</td></tr>
        <tr><td>Hipofiz ön lobu (adenohipofiz)</td><td>Sella turcika</td><td>GH, TSH, ACTH, FSH, LH, prolaktin</td></tr>
        <tr><td>Hipofiz arka lobu (nörohipofiz)</td><td>Sella turcika</td><td>ADH ve oksitosin (depolar, salgılar)</td></tr>
        <tr><td>Pineal bez</td><td>Epitalamus</td><td>Melatonin</td></tr>
        <tr><td>Tiroid</td><td>Boyun ön yüzü, larinks altı</td><td>T3, T4 (foliküler hücre); kalsitonin (parafoliküler C hücresi)</td></tr>
        <tr><td>Paratiroid (genelde 4)</td><td>Tiroidin arka yüzü</td><td>Parathormon (PTH)</td></tr>
        <tr><td>Timus</td><td>Üst mediasten</td><td>Timozin</td></tr>
        <tr><td>Adrenal korteks</td><td>Böbrek üstü</td><td>Aldosteron (glomerüloza), kortizol (fasikülata), androjenler (retikülaris)</td></tr>
        <tr><td>Adrenal medulla</td><td>Böbrek üstü</td><td>Adrenalin, noradrenalin</td></tr>
        <tr><td>Pankreas adacıkları</td><td>Karın</td><td>Glukagon (α), insülin (β), somatostatin (δ)</td></tr>
        <tr><td>Over / Testis</td><td>Pelvis / Skrotum</td><td>Östrojen, progesteron / Testosteron, inhibin</td></tr>
      </table></div>` },
    { h: 'Hipotalamus–Hipofiz İlişkisi', html: `
      <p>Hipotalamus, ön hipofize <strong>hipofizeal portal sistem</strong> aracılığıyla salgılatıcı ve engelleyici hormonlar gönderir. Arka hipofiz ise hipotalamusun (supraoptik ve paraventriküler çekirdekler) aksonlarının uzantısıdır; ADH ve oksitosin bu aksonlarla taşınır.</p>
      <p>Adrenal korteksin tabakaları dıştan içe <strong>zona glomerüloza, fasikülata, retikülaris</strong>tir ("tuz, şeker, seks" diye hatırlanır).</p>` },
    { h: 'Diğer Hormon Salgılayan Dokular', html: `
      <p>Kalp atriyumları <strong>ANP</strong>, böbrekler <strong>eritropoietin</strong> ve <strong>renin</strong>, mide <strong>gastrin</strong>, duodenum <strong>sekretin</strong> ve <strong>CCK</strong>, yağ dokusu <strong>leptin</strong> salgılar.</p>` }
  ],
  terms: [['Sella turcika', 'Sfenoid kemikte hipofizin oturduğu çukur'], ['Tropik hormon', 'Başka bir endokrin bezi uyaran hormon (TSH, ACTH)'], ['Kolloid', 'Tiroid foliküllerinde tiroglobulin içeren madde'], ['Langerhans adacıkları', 'Pankreasın endokrin hücre kümeleri'], ['Negatif geri bildirim', 'Ürünün kendi salgısını baskılaması'], ['Kromaffin hücre', 'Adrenal medullada katekolamin salgılayan hücre']],
  dyk: 'Tiroid bezi kelebeğe benzer: iki lobu ortada ince bir köprü olan "istmus" ile birbirine bağlanır.'
},
{
  id: 'a-ureme', icon: '🧬', title: 'Üreme Sistemi', organ: 'uterus',
  intro: 'Üreme sistemi gamet (sperm ve yumurta) üretimi, cinsiyet hormonlarının salgılanması ve döllenme-gebeliğin sürdürülmesinden sorumludur. Kadın ve erkek üreme organları yapı olarak belirgin farklılıklar gösterir.',
  sections: [
    { h: 'Erkek Üreme Sistemi', html: `
      <ul>
        <li><strong>Testisler:</strong> Skrotum içinde, vücut sıcaklığından ~2–3 °C daha serin ortamda bulunur. <strong>Seminifer tübüllerde</strong> spermatogenez olur; <strong>Sertoli hücreleri</strong> spermatogenezi destekler (kan-testis bariyeri, inhibin), <strong>Leydig hücreleri</strong> testosteron salgılar.</li>
        <li><strong>Epididimis:</strong> Spermlerin olgunlaştığı ve depolandığı kıvrımlı kanal.</li>
        <li><strong>Duktus deferens:</strong> Spermleri epididimisten ejakülatör kanala taşır; spermatik kord içinde seyreder.</li>
        <li><strong>Yardımcı bezler:</strong> Seminal veziküller (fruktozdan zengin, semen hacminin ~%60'ı), prostat (mesanenin altında, üretrayı çevreler), bulbo-üretral (Cowper) bezler.</li>
      </ul>` },
    { h: 'Kadın Üreme Sistemi', html: `
      <ul>
        <li><strong>Overler:</strong> Oogenez ve östrojen/progesteron salgısı; folliküller burada gelişir.</li>
        <li><strong>Tuba uterina (fallop tüpleri):</strong> İnfundibulum (fimbriyalar), <strong>ampulla</strong> (döllenmenin en sık gerçekleştiği yer), istmus ve intramural kısım.</li>
        <li><strong>Uterus:</strong> Armut şeklinde; fundus, korpus ve serviks bölümleri. Duvarı <strong>endometrium</strong> (döngüsel olarak değişir), <strong>miyometrium</strong> (düz kas) ve <strong>perimetrium</strong>dan oluşur. Genellikle <em>antevert–antefleks</em> pozisyondadır.</li>
        <li><strong>Vajina</strong> ve dış genital organlar (vulva).</li>
        <li><strong>Meme bezleri:</strong> Modifiye ter bezleri; prolaktin süt yapımını, oksitosin süt salınımını uyarır.</li>
      </ul>` },
    { h: 'Karşılaştırma', html: `
      <div class="table-wrap"><table>
        <tr><th>Özellik</th><th>Erkek</th><th>Kadın</th></tr>
        <tr><td>Gonad</td><td>Testis</td><td>Over</td></tr>
        <tr><td>Gamet üretimi</td><td>Ergenlikten itibaren sürekli</td><td>Döngüsel; oositler doğum öncesi oluşur</td></tr>
        <tr><td>Mayoz ürünü</td><td>1 spermatositten 4 sperm</td><td>1 oositten 1 yumurta + kutup cisimcikleri</td></tr>
        <tr><td>Ana hormon</td><td>Testosteron</td><td>Östrojen, progesteron</td></tr>
        <tr><td>Pelvis</td><td>Dar, derin, kalp şeklinde giriş</td><td>Geniş, sığ, oval giriş (doğuma uygun)</td></tr>
      </table></div>` }
  ],
  terms: [['Spermatogenez', 'Sperm hücresi üretimi (~64–74 gün)'], ['Oogenez', 'Yumurta hücresi üretimi'], ['Korpus luteum', 'Ovulasyon sonrası progesteron salgılayan yapı'], ['Akrozom', 'Sperm başındaki enzim içeren kese'], ['Endometrium', 'Uterusun iç, döngüsel dökülen tabakası'], ['Ampulla', 'Tuba uterinanın en geniş kısmı']],
  dyk: 'Kız bebek doğduğunda overlerinde yaklaşık 1–2 milyon primer oosit bulunur; yaşam boyunca bunların yalnızca 400–500 kadarı ovüle olur.'
},
{
  id: 'a-deri', icon: '🌡️', title: 'Örtü Sistemi (Deri)', organ: null,
  intro: 'Deri ve eklentileri (kıl, tırnak, ter ve yağ bezleri) örtü sistemini oluşturur. Deri, yetişkinde yaklaşık 1,5–2 m² yüzey alanıyla vücudun en büyük organıdır.',
  sections: [
    { h: 'Katmanlar', html: `
      <p><strong>Epidermis</strong> çok katlı yassı keratinize epiteldir ve damar içermez. Derinden yüzeye katmanları: <strong>stratum basale</strong> (germinativum) → <strong>spinosum</strong> → <strong>granulosum</strong> → <strong>lucidum</strong> (yalnız kalın deride: avuç içi, ayak tabanı) → <strong>corneum</strong>.</p>
      <p>Hücreler: <strong>keratinositler</strong> (çoğunluk), <strong>melanositler</strong> (melanin pigmenti), <strong>Langerhans hücreleri</strong> (antijen sunan) ve <strong>Merkel hücreleri</strong> (dokunma).</p>
      <p><strong>Dermis</strong> papiller (gevşek bağ doku) ve retiküler (sıkı düzensiz bağ doku) tabakalardan oluşur; damarlar, sinirler, kıl kökleri ve bezler buradadır. Altında <strong>hipodermis</strong> (subkutan yağ dokusu) yer alır.</p>` },
    { h: 'Eklentiler ve Görevler', html: `
      <ul>
        <li><strong>Ekrin ter bezleri:</strong> Tüm vücutta; ısı düzenlenmesi.</li>
        <li><strong>Apokrin ter bezleri:</strong> Koltuk altı ve genital bölge; ergenlikle aktifleşir.</li>
        <li><strong>Sebase (yağ) bezleri:</strong> Sebum salgılar; kıl folliküllerine açılır.</li>
        <li><strong>Arrector pili kası:</strong> Kılı dikleştirir ("tüylerin diken diken olması").</li>
      </ul>
      <p>Derinin görevleri: koruma, ısı düzenlenmesi, duyu, <strong>D vitamini sentezi</strong> (UV-B ile), su kaybını önleme ve bağışıklık.</p>` }
  ],
  terms: [['Keratin', 'Epidermise dayanıklılık veren yapısal protein'], ['Melanin', 'UV ışınlarına karşı koruyan pigment'], ['Meissner cisimciği', 'Hafif dokunma reseptörü (dermal papillada)'], ['Pacini cisimciği', 'Derin basınç ve titreşim reseptörü'], ['Sebum', 'Deriyi ve kılı yağlayan salgı'], ['Hipodermis', 'Derinin altındaki yağlı bağ doku']],
  dyk: 'Epidermisin yüzey hücreleri sürekli dökülür; epidermis yaklaşık 4–6 haftada bir kendini tamamen yeniler.'
}
];
