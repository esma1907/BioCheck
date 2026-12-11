window.TOPIC_DATA = [
{
  id: 'f-homeostazi', icon: '⚖️', title: 'Homeostazi ve Kontrol Sistemleri', organ: null,
  intro: 'Homeostazi, dış ortam değişse bile iç ortamın (hücre dışı sıvının) bileşiminin, sıcaklığının ve hacminin dar sınırlar içinde tutulmasıdır. Fizyolojinin merkezi kavramıdır.',
  sections: [
    { h: 'Vücut Sıvıları', html: `
      <p>Yetişkin erkekte vücut ağırlığının yaklaşık <strong>%60'ı su</strong>dur. Toplam suyun ~2/3'ü <strong>hücre içi sıvı (HİS)</strong>, ~1/3'ü <strong>hücre dışı sıvı (HDS)</strong>dır. HDS'nin ~3/4'ü interstisyel sıvı, ~1/4'ü plazmadır ("60-40-20 kuralı": toplam su %60, HİS %40, HDS %20).</p>
      <div class="table-wrap"><table>
        <tr><th>İyon</th><th>HDS (mmol/L)</th><th>HİS (mmol/L)</th></tr>
        <tr><td>Na⁺</td><td>~142</td><td>~10–14</td></tr>
        <tr><td>K⁺</td><td>~4</td><td>~140</td></tr>
        <tr><td>Ca²⁺ (serbest)</td><td>~1,2</td><td>~0,0001</td></tr>
        <tr><td>Cl⁻</td><td>~103</td><td>~4–10</td></tr>
      </table></div>` },
    { h: 'Geri Bildirim Mekanizmaları', html: `
      <p>Bir kontrol sistemi <strong>reseptör (sensör) → kontrol merkezi → efektör</strong> bileşenlerinden oluşur.</p>
      <ul>
        <li><strong>Negatif geri bildirim:</strong> Sapmayı tersine çevirir; vücuttaki düzenlemelerin çoğu böyledir (vücut ısısı, kan basıncı, kan şekeri).</li>
        <li><strong>Pozitif geri bildirim:</strong> Değişimi büyütür; bir olayı hızla tamamlamaya yarar (doğumda oksitosin, kan pıhtılaşması, ovulasyon öncesi LH patlaması, aksiyon potansiyelinde Na⁺ kanallarının açılması).</li>
        <li><strong>İleri besleme (feedforward):</strong> Değişim olmadan önce beklenen sapmaya hazırlık (yemek kokusuyla mide salgısının başlaması).</li>
      </ul>
      <p>Bir sistemin etkinliği <strong>kazanç</strong> ile ifade edilir: Kazanç = Düzeltme / Kalan hata.</p>` }
  ],
  terms: [['Set noktası', 'Düzenlenen değişkenin hedef değeri'], ['Efektör', 'Yanıtı gerçekleştiren kas veya bez'], ['Allostaz', 'Değişen koşullara uyum için set noktasının değişmesi'], ['İnterstisyel sıvı', 'Hücreler arasındaki sıvı'], ['Ozmolarite', 'Litre çözeltideki ozmotik parçacık sayısı (~290 mOsm/L)'], ['Pozitif geri bildirim', 'Uyaranı güçlendiren döngü']],
  dyk: '"Homeostazi" terimini 1920\'lerde Walter Cannon ortaya atmıştır; fikrin temeli ise Claude Bernard\'ın "iç ortam (milieu intérieur)" kavramına dayanır.'
},
{
  id: 'f-hucre', icon: '🔬', title: 'Hücre Fizyolojisi ve Membran Taşınımı', organ: null,
  intro: 'Hücre zarından madde geçişi ve zar potansiyelleri; sinir, kas, böbrek ve sindirim fizyolojisinin temelini oluşturur.',
  sections: [
    { h: 'Pasif Taşınım', html: `
      <ul>
        <li><strong>Basit difüzyon:</strong> Küçük, apolar moleküller (O₂, CO₂, steroidler) zardan doğrudan geçer. Hız; konsantrasyon farkı, yüzey alanı ve geçirgenlikle doğru, zar kalınlığıyla ters orantılıdır (<strong>Fick yasası</strong>).</li>
        <li><strong>Kanal aracılı difüzyon:</strong> İyonlar seçici kanallardan geçer (voltaj, ligand veya mekanik kapılı).</li>
        <li><strong>Kolaylaştırılmış difüzyon:</strong> Taşıyıcı protein gerekir; doygunluk gösterir (glukozun GLUT ile taşınması).</li>
        <li><strong>Ozmoz:</strong> Suyun yarı geçirgen zardan çözünen derişimi yüksek tarafa geçişi (akuaporinler).</li>
      </ul>` },
    { h: 'Aktif Taşınım', html: `
      <p><strong>Primer aktif taşınım</strong> doğrudan ATP kullanır. En önemlisi <strong>Na⁺/K⁺-ATPaz</strong>dır: her ATP için <strong>3 Na⁺ dışarı, 2 K⁺ içeri</strong> pompalar; bu nedenle elektrojeniktir ve hücre hacmini korur. Diğer örnekler: Ca²⁺-ATPaz, H⁺/K⁺-ATPaz (mide).</p>
      <p><strong>Sekonder aktif taşınım</strong>, Na⁺'un elektrokimyasal gradyanının enerjisini kullanır: <strong>simport</strong> (SGLT1 ile Na⁺-glukoz), <strong>antiport</strong> (Na⁺/Ca²⁺ değiştiricisi, Na⁺/H⁺ değiştiricisi).</p>
      <p><strong>Veziküler taşınım:</strong> Endositoz (fagositoz, pinositoz, reseptör aracılı) ve ekzositoz.</p>` },
    { h: 'Dinlenim Membran Potansiyeli', html: `
      <p>Bir nöronun dinlenim membran potansiyeli yaklaşık <strong>−70 mV</strong>dur (iskelet kasında ~−90 mV). Bunun ana nedeni zarın dinlenimde <strong>K⁺'a geçirgenliğinin yüksek</strong> olması ve K⁺'un hücre dışına sızmasıdır; Na⁺/K⁺ pompası katkıda bulunur ve gradyanları korur.</p>
      <p>Bir iyonun denge potansiyeli <strong>Nernst denklemi</strong> ile hesaplanır:</p>
      <div class="formula">E = (61,5 / z) × log ( [iyon]dış / [iyon]iç )  (37 °C)</div>
      <p>Yaklaşık değerler: E<sub>K</sub> ≈ −90 mV, E<sub>Na</sub> ≈ +60 mV. Birden çok iyonun katkısı <strong>Goldman-Hodgkin-Katz</strong> denklemiyle hesaplanır.</p>` }
  ],
  terms: [['Tonisite', 'Çözeltinin hücre hacmine etkisi (izotonik, hipotonik, hipertonik)'], ['Akuaporin', 'Su kanalı proteini'], ['Elektrokimyasal gradyan', 'Konsantrasyon + elektriksel güçlerin toplamı'], ['Simport', 'İki maddenin aynı yöne taşınması'], ['Antiport', 'İki maddenin zıt yönlere taşınması'], ['Denge potansiyeli', 'İyonun net akışının sıfır olduğu potansiyel']],
  dyk: 'Na⁺/K⁺ pompası, dinlenim hâlinde vücudun harcadığı ATP\'nin önemli bir kısmını (bazı tahminlere göre beyinde yarısından fazlasını) tüketir.'
},
{
  id: 'f-sinir', icon: '⚡', title: 'Sinir Fizyolojisi', organ: 'beyin',
  intro: 'Nöronlar, zar potansiyelindeki hızlı değişimlerle (aksiyon potansiyeli) bilgi iletir ve sinapslarda kimyasal habercilerle birbirleriyle iletişim kurar.',
  sections: [
    { h: 'Aksiyon Potansiyeli', html: `
      <ol>
        <li><strong>Eşik:</strong> Membran yaklaşık <strong>−55 mV</strong>'a ulaşınca voltaj kapılı Na⁺ kanalları açılır.</li>
        <li><strong>Depolarizasyon:</strong> Na⁺ hızla içeri girer; potansiyel ~+30 mV'a çıkar (pozitif geri bildirim).</li>
        <li><strong>Repolarizasyon:</strong> Na⁺ kanalları inaktive olur, voltaj kapılı K⁺ kanalları açılır, K⁺ dışarı çıkar.</li>
        <li><strong>Hiperpolarizasyon:</strong> K⁺ kanalları yavaş kapandığından potansiyel kısa süre dinlenim değerinin altına iner.</li>
      </ol>
      <p>AP <strong>"ya hep ya hiç"</strong> kuralına uyar; uyarı şiddeti AP'nin büyüklüğünü değil <strong>frekansını</strong> değiştirir. <strong>Mutlak refrakter dönemde</strong> (Na⁺ kanalları inaktif) yeni AP oluşamaz; <strong>göreceli refrakter dönemde</strong> daha güçlü uyarı gerekir.</p>` },
    { h: 'İletim Hızı', html: `
      <p>İletim hızı akson <strong>çapı</strong> ve <strong>miyelin</strong> ile artar. Miyelinli aksonlarda AP yalnızca <strong>Ranvier boğumlarında</strong> oluşur ve boğumdan boğuma "atlar" (<strong>saltatorik iletim</strong>). Kalın miyelinli Aα lifleri ~80–120 m/s, ince miyelinsiz C lifleri ~0,5–2 m/s hızla iletir.</p>` },
    { h: 'Sinaps ve Nörotransmitterler', html: `
      <p>Kimyasal sinapsta AP akson ucuna gelince <strong>voltaj kapılı Ca²⁺ kanalları</strong> açılır; Ca²⁺ girişi veziküllerin <strong>ekzositozu</strong>nu tetikler. Nörotransmitter postsinaptik reseptöre bağlanarak EPSP (uyarıcı) veya IPSP (inhibitör) oluşturur. Postsinaptik nöronda bunlar <strong>zamansal</strong> ve <strong>uzaysal sumasyon</strong> ile toplanır.</p>
      <div class="table-wrap"><table>
        <tr><th>Nörotransmitter</th><th>Önemli özellik</th></tr>
        <tr><td>Asetilkolin</td><td>Nöromüsküler kavşak, otonom gangliyonlar, parasempatik postganglionik; asetilkolinesterazla yıkılır</td></tr>
        <tr><td>Noradrenalin</td><td>Çoğu sempatik postganglionik lif</td></tr>
        <tr><td>Glutamat</td><td>MSS'nin ana uyarıcı nörotransmitteri</td></tr>
        <tr><td>GABA</td><td>Beynin ana inhibitör nörotransmitteri</td></tr>
        <tr><td>Glisin</td><td>Omuriliğin başlıca inhibitör nörotransmitteri</td></tr>
        <tr><td>Dopamin</td><td>Ödül, hareket (substantia nigra); eksikliği Parkinson</td></tr>
        <tr><td>Serotonin</td><td>Duygudurum, uyku; rafe çekirdekleri</td></tr>
      </table></div>` },
    { h: 'Refleksler ve Otonom Etkiler', html: `
      <p><strong>Refleks yayı:</strong> Reseptör → duyu nöronu → integrasyon merkezi → motor nöron → efektör. <strong>Patella refleksi</strong> monosinaptiktir (kas iğciği → Ia lifi → α motor nöron, L2–L4). <strong>Golgi tendon organı</strong> ise kas gerimini algılar.</p>
      <div class="table-wrap"><table>
        <tr><th>Organ</th><th>Sempatik</th><th>Parasempatik</th></tr>
        <tr><td>Kalp hızı</td><td>Artar (β1)</td><td>Azalır (M2)</td></tr>
        <tr><td>Bronşlar</td><td>Genişler (β2)</td><td>Daralır</td></tr>
        <tr><td>Pupilla</td><td>Genişler (midriyazis)</td><td>Daralır (miyozis)</td></tr>
        <tr><td>GİS hareketliliği</td><td>Azalır</td><td>Artar</td></tr>
        <tr><td>Mesane (detrusor)</td><td>Gevşer</td><td>Kasılır</td></tr>
      </table></div>` }
  ],
  terms: [['Eşik potansiyeli', 'AP başlatmak için ulaşılması gereken potansiyel'], ['Saltatorik iletim', 'Miyelinli aksonda boğumdan boğuma iletim'], ['EPSP', 'Uyarıcı postsinaptik potansiyel (depolarizan)'], ['IPSP', 'İnhibitör postsinaptik potansiyel (hiperpolarizan)'], ['Akson tepeciği', 'AP\'nin başladığı, Na⁺ kanalından zengin bölge'], ['Nöroplastisite', 'Sinapsların kullanıma göre değişebilmesi']],
  dyk: 'Sinapslarda iletim kimyasal olduğu için tek yönlüdür; bu yüzden sinir sistemi bilgiyi düzenli bir yönde işler.'
},
{
  id: 'f-kas', icon: '💪', title: 'Kas Fizyolojisi', organ: 'biseps',
  intro: 'Kas kasılması, aktin ve miyozin filamentlerinin ATP enerjisiyle birbiri üzerinde kaymasıyla gerçekleşir (kayan filamentler teorisi).',
  sections: [
    { h: 'Uyarım–Kasılma Eşleşmesi (İskelet Kası)', html: `
      <ol>
        <li>Motor nöron ucundan <strong>asetilkolin</strong> salınır; motor son plaktaki nikotinik reseptörler açılır → son plak potansiyeli.</li>
        <li>AP sarkolemma boyunca yayılır ve <strong>T tübüllerinden</strong> içeri iner.</li>
        <li>T tübüldeki <strong>dihidropiridin (DHP) reseptörleri</strong> sarkoplazmik retikulumdaki <strong>riyanodin reseptörlerini</strong> mekanik olarak açar.</li>
        <li>SR'den salınan <strong>Ca²⁺, troponin C</strong>'ye bağlanır; <strong>tropomiyozin</strong> aktindeki miyozin bağlanma bölgelerinden çekilir.</li>
        <li>Miyozin başları aktine bağlanır (çapraz köprü) ve <strong>güç vuruşu</strong> yapar.</li>
        <li>Yeni <strong>ATP</strong> bağlanınca miyozin aktinden ayrılır; ATP hidrolizi başı yeniden "kurar".</li>
        <li>Gevşeme: Ca²⁺, <strong>SERCA</strong> pompasıyla SR'ye geri alınır.</li>
      </ol>
      <p>Kasılma sırasında <strong>A bandının boyu değişmez</strong>; I bandı ve H bölgesi kısalır, Z çizgileri yaklaşır. Ölümden sonra ATP tükenince miyozin aktinden ayrılamaz: <strong>rigor mortis</strong>.</p>` },
    { h: 'Kasılmanın Derecelendirilmesi', html: `
      <ul>
        <li><strong>Twitch (seğirme):</strong> Tek AP'ye yanıt; latent, kasılma ve gevşeme evreleri.</li>
        <li><strong>Sumasyon ve tetanus:</strong> Uyarı frekansı artınca kasılmalar üst üste biner; tam tetanusta sürekli maksimum kasılma.</li>
        <li><strong>Motor ünite kazanımı (Henneman ilkesi):</strong> Önce küçük, sonra büyük motor üniteler devreye girer.</li>
        <li><strong>Uzunluk-gerim ilişkisi:</strong> Maksimum gerim, aktin-miyozin örtüşmesinin optimal olduğu dinlenim uzunluğunda oluşur.</li>
        <li><strong>İzotonik</strong> (boy değişir; konsantrik/eksantrik) ve <strong>izometrik</strong> (boy değişmez) kasılma.</li>
      </ul>` },
    { h: 'Enerji Kaynakları ve Lif Tipleri', html: `
      <p>ATP kaynakları hız sırasıyla: <strong>kreatin fosfat</strong> (ilk ~10 sn), <strong>anaerobik glikoliz</strong> (laktat oluşur), <strong>oksidatif fosforilasyon</strong> (uzun süreli).</p>
      <div class="table-wrap"><table>
        <tr><th>Özellik</th><th>Tip I (yavaş oksidatif)</th><th>Tip IIx (hızlı glikolitik)</th></tr>
        <tr><td>Renk</td><td>Kırmızı (miyoglobin bol)</td><td>Beyaz</td></tr>
        <tr><td>Mitokondri</td><td>Çok</td><td>Az</td></tr>
        <tr><td>Yorulma</td><td>Dirençli</td><td>Çabuk yorulur</td></tr>
        <tr><td>Örnek</td><td>Postür kasları (soleus)</td><td>Göz kasları, sprint</td></tr>
      </table></div>
      <p><strong>Düz kasta</strong> Ca²⁺ kalmoduline bağlanır → <strong>miyozin hafif zincir kinazı (MLCK)</strong> aktifleşir → miyozin fosforillenir. "Latch" mekanizması düşük enerjiyle uzun süreli tonus sağlar.</p>` }
  ],
  terms: [['Çapraz köprü', 'Miyozin başının aktine bağlanması'], ['Tetanus', 'Yüksek frekansta sürekli kasılma'], ['Miyoglobin', 'Kasta O₂ depolayan protein'], ['Sarkoplazmik retikulum', 'Kas hücresinin Ca²⁺ deposu'], ['Triad', 'Bir T tübül + iki terminal sisterna'], ['Tonus', 'Dinlenimdeki hafif sürekli gerginlik']],
  dyk: 'Kalp kası, iskelet kasından farklı olarak tetanik kasılma yapamaz; uzun refrakter dönemi sayesinde her atımdan sonra mutlaka gevşer ve dolabilir.'
},
{
  id: 'f-kemik', icon: '🦴', title: 'Kemik ve Mineral Fizyolojisi', organ: 'femur',
  intro: 'Kemik canlı ve sürekli yenilenen bir dokudur. Kalsiyum ve fosfat dengesi; PTH, D vitamini (kalsitriol) ve kalsitonin ile sıkı biçimde düzenlenir.',
  sections: [
    { h: 'Kemik Yapımı ve Yıkımı', html: `
      <p><strong>Kemikleşme</strong> iki yolla olur: <strong>İntramembranöz</strong> (yassı kafatası kemikleri, klavikula) ve <strong>endokondral</strong> (uzun kemikler; hiyalin kıkırdak model üzerinden). Boyca uzama epifiz plağındaki kondrositlerin çoğalmasıyla, kalınlaşma ise periosttan <strong>appozisyonel</strong> büyümeyle olur.</p>
      <p><strong>Yeniden şekillenme (remodeling):</strong> Osteoklastlar kemiği yıkar, osteoblastlar yeniden yapar. Osteoblastların salgıladığı <strong>RANKL</strong>, osteoklast öncüllerindeki RANK'a bağlanıp osteoklastları aktive eder; <strong>osteoprotegerin (OPG)</strong> ise RANKL'yi bağlayarak yıkımı frenler. Mekanik yük kemiği güçlendirir (<strong>Wolff yasası</strong>).</p>` },
    { h: 'Kalsiyum Dengesi', html: `
      <div class="table-wrap"><table>
        <tr><th>Hormon</th><th>Kaynak</th><th>Kan Ca²⁺</th><th>Başlıca etkiler</th></tr>
        <tr><td>Parathormon (PTH)</td><td>Paratiroid</td><td>↑</td><td>Osteoklastik yıkım (dolaylı) ↑, böbrekte Ca²⁺ geri emilimi ↑, fosfat atılımı ↑, 1α-hidroksilaz ↑</td></tr>
        <tr><td>Kalsitriol (1,25-(OH)₂ D₃)</td><td>Böbrek (son aktivasyon)</td><td>↑</td><td>Bağırsaktan Ca²⁺ ve fosfat emilimi ↑</td></tr>
        <tr><td>Kalsitonin</td><td>Tiroid C hücreleri</td><td>↓</td><td>Osteoklast aktivitesi ↓</td></tr>
      </table></div>
      <p>D vitamini sentezi: Deride 7-dehidrokolesterol + UV-B → kolekalsiferol → karaciğerde 25-hidroksilasyon → böbrekte <strong>1α-hidroksilasyon</strong> (aktif form). Ca²⁺ algılanması paratiroiddeki <strong>kalsiyum algılayıcı reseptör (CaSR)</strong> ile olur.</p>` }
  ],
  terms: [['Osteoid', 'Henüz mineralize olmamış kemik matriksi'], ['Hidroksiapatit', 'Kemiğin mineral kristali (Ca₁₀(PO₄)₆(OH)₂)'], ['Osteoporoz', 'Kemik kütlesi ve mikro yapısının azalması'], ['Raşitizm', 'Çocuklukta D vitamini eksikliğine bağlı mineralizasyon bozukluğu'], ['Tetani', 'Düşük Ca²⁺\'a bağlı kas spazmları'], ['Wolff yasası', 'Kemiğin yük yönüne göre şekillenmesi']],
  dyk: 'Yetişkin iskeleti yılda yaklaşık %10 oranında yenilenir; yani yaklaşık 10 yılda iskeletinizin büyük kısmı baştan yapılmış olur.'
},
{
  id: 'f-duyu', icon: '👂', title: 'Duyu Fizyolojisi', organ: 'goz',
  intro: 'Duyusal reseptörler fiziksel ve kimyasal uyaranları reseptör potansiyeline dönüştürür (transdüksiyon). Uyaranın şiddeti, ateşleme frekansı ve aktive olan reseptör sayısıyla kodlanır.',
  sections: [
    { h: 'Reseptör Özellikleri', html: `
      <ul>
        <li><strong>Adekuat uyaran:</strong> Her reseptör belirli bir enerji türüne en duyarlıdır.</li>
        <li><strong>Adaptasyon:</strong> Sürekli uyaranda yanıtın azalması. <strong>Fazik</strong> (hızlı adapte olan: Pacini) ve <strong>tonik</strong> (yavaş adapte olan: ağrı reseptörleri, kas iğciği).</li>
        <li><strong>Labeled line (etiketli hat) ilkesi:</strong> Algılanan duyu türü, uyarılan sinir yolu ve kortikal alanla belirlenir.</li>
      </ul>
      <p>Somatosensoriyel yollar: İnce dokunma, titreşim ve propriosepsiyon <strong>dorsal kolon–medial lemniskus</strong> yolu ile (medullada çaprazlaşır); ağrı ve ısı <strong>anterolateral (spinotalamik)</strong> yol ile (omurilikte çaprazlaşır) taşınır.</p>` },
    { h: 'Görme', html: `
      <p>Karanlıkta fotoreseptörlerde cGMP kapılı Na⁺ kanalları açıktır ("karanlık akım") ve hücre depolarizedir, glutamat salar. Işık <strong>rodopsindeki 11-cis retinali all-trans retinale</strong> çevirir → transdusin (G proteini) → fosfodiesteraz aktifleşir → cGMP azalır → kanallar kapanır → <strong>hiperpolarizasyon</strong>. Yani fotoreseptörler ışıkla hiperpolarize olur.</p>
      <p>Görme yolu: Retina → optik sinir → <strong>optik kiazma</strong> (nazal lifler çaprazlaşır) → optik traktus → talamustaki <strong>lateral genikulat cisim</strong> → optik radyasyon → primer görme korteksi.</p>` },
    { h: 'İşitme ve Denge', html: `
      <p>Ses dalgaları kulak zarını titreştirir; kemikçikler ve kulak zarı-oval pencere alan farkı basıncı yaklaşık 20 kat yükseltir. Kokleada <strong>baziler membran</strong>; tabanda (oval pencereye yakın, dar ve sert) <strong>yüksek frekanslara</strong>, tepede (helikotrema, geniş ve esnek) <strong>düşük frekanslara</strong> yanıt verir (tonotopi).</p>
      <p>Tüylü hücrelerin stereosilyaları büküldüğünde endolenfteki yüksek <strong>K⁺</strong> hücreye girer ve depolarizasyon oluşur. İnsan kulağı yaklaşık <strong>20–20.000 Hz</strong> aralığını işitir.</p>` }
  ],
  terms: [['Transdüksiyon', 'Uyaranın elektriksel sinyale çevrilmesi'], ['Reseptif alan', 'Bir duyu nöronunu uyaran bölge'], ['Rodopsin', 'Çubuk hücrelerdeki görme pigmenti'], ['Tonotopi', 'Frekansların düzenli yerleşimi'], ['Nosiseptör', 'Ağrı reseptörü'], ['Yansıyan ağrı', 'İç organ ağrısının deri bölgesinde hissedilmesi']],
  dyk: 'Karanlığa tam uyum (dark adaptation) yaklaşık 20–30 dakika sürer; bu sürede rodopsin yeniden sentezlenir.'
},
{
  id: 'f-kalp', icon: '💓', title: 'Kalp Fizyolojisi', organ: 'kalp',
  intro: 'Kalp, kendi elektriksel uyarısını üreten (otomatisite) bir pompadır. Kalp debisi, kalp hızı ile atım hacminin çarpımına eşittir.',
  sections: [
    { h: 'Kalbin Elektriksel Aktivitesi', html: `
      <p><strong>Pacemaker (SA düğüm) hücreleri</strong> sabit bir dinlenim potansiyeline sahip değildir: <strong>funny akım (I<sub>f</sub>, HCN kanalları)</strong> ile yavaş diyastolik depolarizasyon olur, depolarizasyonu ise <strong>L tipi Ca²⁺ kanalları</strong> sağlar. SA düğüm dakikada ~60–100 uyarı üretir.</p>
      <p><strong>Ventrikül kas hücresi AP'si</strong> 5 fazlıdır: Faz 0 (hızlı Na⁺ girişi), faz 1 (geçici K⁺ çıkışı), <strong>faz 2 – plato</strong> (L tipi Ca²⁺ girişi ≈ K⁺ çıkışı), faz 3 (repolarizasyon, K⁺ çıkışı), faz 4 (dinlenim, ~−90 mV). Plato sayesinde refrakter dönem uzundur ve tetani oluşmaz.</p>
      <div class="table-wrap"><table>
        <tr><th>EKG bileşeni</th><th>Anlamı</th></tr>
        <tr><td>P dalgası</td><td>Atriyal depolarizasyon</td></tr>
        <tr><td>PR aralığı (0,12–0,20 sn)</td><td>AV düğümden geçiş süresi</td></tr>
        <tr><td>QRS kompleksi (&lt;0,12 sn)</td><td>Ventriküler depolarizasyon (atriyal repolarizasyon gizlenir)</td></tr>
        <tr><td>ST segmenti</td><td>Ventriküllerin tamamen depolarize olduğu dönem</td></tr>
        <tr><td>T dalgası</td><td>Ventriküler repolarizasyon</td></tr>
      </table></div>` },
    { h: 'Kalp Döngüsü', html: `
      <ol>
        <li><strong>Atriyal sistol:</strong> Ventrikül dolumunun son ~%20–25'i (EKG'de P sonrası).</li>
        <li><strong>İzovolümetrik kasılma:</strong> AV kapaklar kapanır (<strong>S1 sesi</strong>), semilunar kapaklar henüz kapalı; hacim sabit, basınç hızla artar.</li>
        <li><strong>Ejeksiyon:</strong> Ventrikül basıncı aort basıncını aşınca semilunar kapaklar açılır.</li>
        <li><strong>İzovolümetrik gevşeme:</strong> Semilunar kapaklar kapanır (<strong>S2 sesi</strong>); tüm kapaklar kapalı.</li>
        <li><strong>Ventriküler dolum:</strong> AV kapaklar açılır; dolumun çoğu pasiftir.</li>
      </ol>
      <p>Diyastol sonu hacim (EDV) ~120 mL, sistol sonu hacim (ESV) ~50 mL'dir.</p>
      <div class="formula">Atım hacmi (SV) = EDV − ESV ≈ 70 mL &nbsp;|&nbsp; Ejeksiyon fraksiyonu = SV / EDV ≈ %55–70</div>` },
    { h: 'Kalp Debisi ve Düzenlenmesi', html: `
      <div class="formula">Kalp debisi (CO) = Kalp hızı × Atım hacmi ≈ 70 atım/dk × 70 mL ≈ 5 L/dk</div>
      <ul>
        <li><strong>Ön yük (preload):</strong> Diyastol sonu gerilme. <strong>Frank-Starling yasası:</strong> Ventriküle dönen kan arttıkça (makul sınırlarda) kasılma gücü ve atım hacmi artar.</li>
        <li><strong>Art yük (afterload):</strong> Ventrikülün kan atmak için yenmesi gereken direnç (aort basıncı).</li>
        <li><strong>Kontraktilite (inotropi):</strong> Sempatik uyarı (β1) ve adrenalin artırır.</li>
        <li><strong>Kronotropi:</strong> Sempatik uyarı kalp hızını artırır; vagus (asetilkolin, M2) azaltır. Dinlenimde vagal tonus baskındır.</li>
      </ul>` }
  ],
  terms: [['Otomatisite', 'Dış uyarı olmadan kendiliğinden uyarı üretme'], ['Frank-Starling', 'Gerilme arttıkça kasılma gücünün artması'], ['Ejeksiyon fraksiyonu', 'Her atımda atılan kan oranı'], ['İnotropi', 'Kasılma gücü'], ['Kronotropi', 'Kalp hızı'], ['Dromotropi', 'İleti hızı']],
  dyk: 'Kalp bir insan ömrü boyunca 2,5 milyardan fazla kez atar ve dinlenimde bile her dakika yaklaşık 5 litre kan pompalar.'
},
{
  id: 'f-kan', icon: '🩸', title: 'Kan ve Damar Fizyolojisi', organ: 'aorta',
  intro: 'Kan; plazma (~%55) ve şekilli elemanlardan (~%45) oluşan sıvı bir bağ dokudur. Damar sistemi kan basıncını ve doku perfüzyonunu düzenler.',
  sections: [
    { h: 'Kanın Bileşenleri', html: `
      <ul>
        <li><strong>Plazma:</strong> ~%92 su; albümin (onkotik basıncın ana kaynağı), globulinler, fibrinojen, elektrolitler, besinler. Fibrinojeni çıkarılmış plazmaya <strong>serum</strong> denir.</li>
        <li><strong>Eritrositler:</strong> Çekirdeksiz, bikonkav; hemoglobinle O₂ taşır, ömürleri ~120 gün. Yapımları böbrekten salınan <strong>eritropoietin</strong> ile uyarılır.</li>
        <li><strong>Lökositler:</strong> Nötrofil (en çok, fagositoz), lenfosit, monosit (en büyük, makrofaja dönüşür), eozinofil (parazit, alerji), bazofil (histamin).</li>
        <li><strong>Trombositler:</strong> Megakaryosit parçaları; ömürleri ~7–10 gün.</li>
      </ul>
      <p>Hematokrit erkekte ~%40–50, kadında ~%36–46'dır.</p>` },
    { h: 'Hemostaz ve Kan Grupları', html: `
      <p>Hemostaz: <strong>Vasküler spazm → trombosit tıkacı</strong> (von Willebrand faktörü ile adezyon, ADP ve TXA₂ ile agregasyon) → <strong>pıhtılaşma kaskadı</strong> (intrinsik ve ekstrinsik yollar ortak yolda birleşir: faktör X → protrombin → <strong>trombin</strong> → fibrinojen → <strong>fibrin</strong>) → fibrinoliz (plazmin). Pek çok pıhtılaşma faktörünün sentezi için <strong>K vitamini</strong> gerekir (II, VII, IX, X).</p>
      <div class="table-wrap"><table>
        <tr><th>Kan grubu</th><th>Eritrosit antijeni</th><th>Plazma antikoru</th></tr>
        <tr><td>A</td><td>A</td><td>Anti-B</td></tr>
        <tr><td>B</td><td>B</td><td>Anti-A</td></tr>
        <tr><td>AB (genel alıcı)</td><td>A ve B</td><td>Yok</td></tr>
        <tr><td>0 (genel verici)</td><td>Yok</td><td>Anti-A ve Anti-B</td></tr>
      </table></div>
      <p>Rh(−) anne Rh(+) bebeğe gebe kaldığında oluşabilecek <strong>eritroblastozis fetalis</strong> riskine karşı anti-D immünoglobulin uygulanır.</p>` },
    { h: 'Hemodinami ve Kan Basıncı', html: `
      <div class="formula">Akım (Q) = ΔP / R &nbsp;&nbsp;|&nbsp;&nbsp; OAB = Kalp debisi × Toplam periferik direnç</div>
      <p><strong>Poiseuille yasasına</strong> göre direnç, damar yarıçapının <strong>dördüncü kuvvetiyle ters orantılıdır</strong>; yani yarıçap yarıya inerse direnç 16 kat artar. Toplam periferik direncin en büyük kısmı <strong>arteriyollerde</strong> oluşur; kanın en büyük kısmı (~%60–70) ise <strong>venlerde</strong> bulunur. Akım hızı toplam kesit alanı en büyük olan <strong>kapillerlerde en yavaştır</strong>.</p>
      <div class="formula">Ortalama arter basıncı ≈ Diyastolik + (Sistolik − Diyastolik) / 3 &nbsp; (120/80 için ≈ 93 mmHg)</div>
      <p><strong>Kısa dönem düzenleme:</strong> Karotis sinüsü (n. IX) ve arkus aorta (n. X) <strong>baroreseptörleri</strong>. Basınç düşerse sempatik aktivite artar, vagal etki azalır. <strong>Uzun dönem düzenleme:</strong> Böbrekler, RAAS, ADH ve ANP.</p>
      <p><strong>Starling kuvvetleri:</strong> Kapillerde sıvı hareketini hidrostatik basınç (dışarı iter) ve plazma onkotik basıncı (içeri çeker) belirler.</p>` }
  ],
  terms: [['Hematokrit', 'Eritrositlerin kan hacmine oranı'], ['Onkotik basınç', 'Plazma proteinlerinin oluşturduğu ozmotik basınç'], ['Baroreseptör', 'Basınca duyarlı gerim reseptörü'], ['Trombin', 'Fibrinojeni fibrine çeviren enzim'], ['Nabız basıncı', 'Sistolik − diyastolik basınç'], ['Vazokonstriksiyon', 'Damar daralması']],
  dyk: 'Kemik iliği her saniye yaklaşık 2–3 milyon yeni eritrosit üretir.'
},
{
  id: 'f-bagisiklik', icon: '🛡️', title: 'Bağışıklık Fizyolojisi', organ: 'dalak',
  intro: 'Bağışıklık sistemi; hızlı ama özgül olmayan doğal (innate) bağışıklık ile yavaş ama özgül ve bellekli kazanılmış (adaptif) bağışıklıktan oluşur.',
  sections: [
    { h: 'Doğal Bağışıklık', html: `
      <ul>
        <li><strong>Fiziksel ve kimyasal engeller:</strong> Deri, mukoza, mide asidi, lizozim, defensinler.</li>
        <li><strong>Hücreler:</strong> Nötrofiller, makrofajlar, dendritik hücreler, <strong>doğal öldürücü (NK) hücreler</strong>.</li>
        <li><strong>Kompleman sistemi:</strong> Opsonizasyon (C3b), kemotaksi (C5a), hücre zarında delik açan <strong>membran atak kompleksi</strong> (C5b–C9).</li>
        <li><strong>İnflamasyon:</strong> Kızarıklık, ısı artışı, şişlik, ağrı ve işlev kaybı; histamin ve prostaglandinler aracılık eder.</li>
        <li><strong>Ateş:</strong> Pirojenler (IL-1, IL-6, TNF-α) hipotalamustaki set noktasını prostaglandin E₂ aracılığıyla yükseltir.</li>
      </ul>` },
    { h: 'Kazanılmış Bağışıklık', html: `
      <p><strong>Hümoral bağışıklık</strong> B lenfositler aracılığıyla olur: Aktive B hücreleri <strong>plazma hücrelerine</strong> dönüşüp antikor salgılar. <strong>Hücresel bağışıklık</strong> T lenfositlerle yürür.</p>
      <ul>
        <li><strong>CD4⁺ yardımcı T hücreleri:</strong> <strong>MHC sınıf II</strong> ile sunulan antijeni tanır; sitokinlerle B ve T hücrelerini yönlendirir.</li>
        <li><strong>CD8⁺ sitotoksik T hücreleri:</strong> <strong>MHC sınıf I</strong> ile sunulan antijeni tanır; virüslü ve tümör hücrelerini perforin/granzim ile öldürür.</li>
      </ul>
      <div class="table-wrap"><table>
        <tr><th>Antikor</th><th>Özellik</th></tr>
        <tr><td>IgG</td><td>Kanda en bol; plasentayı geçen tek antikor</td></tr>
        <tr><td>IgM</td><td>Pentamer; primer yanıtta ilk üretilen</td></tr>
        <tr><td>IgA</td><td>Salgılarda (anne sütü, tükürük); mukoza koruması</td></tr>
        <tr><td>IgE</td><td>Alerji ve parazit; mast hücrelerine bağlanır</td></tr>
        <tr><td>IgD</td><td>Naif B hücre yüzey reseptörü</td></tr>
      </table></div>
      <p><strong>Aktif bağışıklık</strong> kişinin kendi antikorunu üretmesidir (hastalık geçirme, aşı); <strong>pasif bağışıklık</strong> hazır antikor alınmasıdır (anne sütü, serum).</p>` }
  ],
  terms: [['Antijen', 'Bağışıklık yanıtını tetikleyen molekül'], ['Opsonizasyon', 'Fagositozu kolaylaştıran işaretleme'], ['MHC', 'Antijen sunan doku uygunluk molekülleri'], ['Sitokin', 'Bağışıklık hücreleri arası haberci protein'], ['Bellek hücresi', 'İkincil yanıtı hızlandıran uzun ömürlü lenfosit'], ['Otoimmünite', 'Bağışıklığın vücudun kendi dokusuna yönelmesi']],
  dyk: 'Aşılar, hastalığı geçirmeden bellek hücresi oluşturarak ikincil bağışıklık yanıtının hızını ve gücünü kazandırır.'
},
{
  id: 'f-solunum', icon: '🌬️', title: 'Solunum Fizyolojisi', organ: 'akciger-sag',
  intro: 'Solunum; havanın akciğerlere girip çıkması (ventilasyon), alveollerde gaz değişimi, gazların kanla taşınması ve dokularda gaz değişimi aşamalarından oluşur.',
  sections: [
    { h: 'Solunum Mekaniği', html: `
      <p><strong>Boyle yasası</strong>na göre sabit sıcaklıkta gaz basıncı hacimle ters orantılıdır. <strong>İnspirasyon aktiftir:</strong> Diyafram kasılıp aşağı iner, dış interkostaller kaburgaları kaldırır → göğüs hacmi artar → alveol basıncı atmosfer basıncının altına düşer → hava girer. Dinlenimde <strong>ekspirasyon pasiftir</strong> (akciğerin elastik geri çekilmesi); zorlu ekspirasyonda iç interkostaller ve karın kasları çalışır.</p>
      <p>İntraplevral basınç normalde atmosfer basıncından düşüktür (~−4 ila −5 cmH₂O); bu negatif basınç akciğerleri açık tutar. <strong>Sürfaktan</strong> yüzey gerilimini azaltır ve küçük alveollerin sönmesini önler (<strong>Laplace yasası</strong>: P = 2T/r). <strong>Kompliyans</strong>, akciğerin genişleyebilme yeteneğidir.</p>` },
    { h: 'Akciğer Hacimleri ve Kapasiteleri', html: `
      <div class="table-wrap"><table>
        <tr><th>Parametre</th><th>Tanım</th><th>Yaklaşık değer</th></tr>
        <tr><td>Tidal hacim (TV)</td><td>Normal soluk</td><td>500 mL</td></tr>
        <tr><td>İnspiratuvar yedek hacim</td><td>Normal inspirasyonun üzerine alınabilecek</td><td>3000 mL</td></tr>
        <tr><td>Ekspiratuvar yedek hacim</td><td>Normal ekspirasyondan sonra verilebilecek</td><td>1100 mL</td></tr>
        <tr><td>Rezidüel hacim (RV)</td><td>Zorlu ekspirasyon sonrası kalan</td><td>1200 mL</td></tr>
        <tr><td>Vital kapasite</td><td>TV + IRV + ERV</td><td>4600 mL</td></tr>
        <tr><td>Fonksiyonel rezidüel kapasite</td><td>ERV + RV</td><td>2300 mL</td></tr>
        <tr><td>Total akciğer kapasitesi</td><td>Tümü</td><td>5800 mL</td></tr>
      </table></div>
      <p>Rezidüel hacim ve FRC spirometre ile ölçülemez. Anatomik ölü boşluk ~150 mL'dir.</p>
      <div class="formula">Alveoler ventilasyon = (TV − Ölü boşluk) × Solunum hızı = (500 − 150) × 12 ≈ 4,2 L/dk</div>` },
    { h: 'Gaz Değişimi ve Taşınması', html: `
      <p>Gazlar kısmi basınç farkıyla difüze olur (<strong>Dalton</strong> ve <strong>Henry</strong> yasaları). Alveolde P<sub>O₂</sub> ≈ 100 mmHg, P<sub>CO₂</sub> ≈ 40 mmHg; venöz kanda P<sub>O₂</sub> ≈ 40, P<sub>CO₂</sub> ≈ 46 mmHg. CO₂, O₂'den yaklaşık <strong>20 kat daha çözünür</strong> olduğundan küçük basınç farkıyla kolayca difüze olur.</p>
      <p><strong>O₂ taşınması:</strong> ~%98,5'i hemoglobine bağlı. Her Hb molekülü 4 O₂ bağlar. <strong>Oksihemoglobin ayrışma eğrisi</strong> sigmoid şekillidir. Eğriyi <strong>sağa kaydıranlar</strong> (O₂ bırakmayı kolaylaştırır): ↑CO₂, ↑H⁺ (↓pH – <strong>Bohr etkisi</strong>), ↑sıcaklık, ↑2,3-BPG. Fetal hemoglobin (HbF) ve CO eğriyi sola kaydırır.</p>
      <p><strong>CO₂ taşınması:</strong> ~%70 <strong>bikarbonat</strong> (eritrositteki karbonik anhidraz ile; HCO₃⁻ plazmaya geçerken Cl⁻ içeri girer – <strong>klorür kayması</strong>), ~%20–23 karbaminohemoglobin, ~%7–10 çözünmüş.</p>` },
    { h: 'Solunumun Kontrolü', html: `
      <p>Solunum ritmi <strong>medulla oblongata</strong>daki merkezlerce (dorsal ve ventral solunum grupları; pre-Bötzinger kompleksi) üretilir; <strong>pons</strong> ritmi ince ayarlar. <strong>Santral kemoreseptörler</strong> (medulla) BOS'taki H⁺ artışına — dolayısıyla P<sub>CO₂</sub>'ye — duyarlıdır ve solunumun en önemli belirleyicisidir. <strong>Periferik kemoreseptörler</strong> (karotis ve aort cisimcikleri) özellikle P<sub>O₂</sub>'nin ~60 mmHg'nin altına düşmesine yanıt verir.</p>` }
  ],
  terms: [['Kompliyans', 'Basınç değişimine karşı hacim değişimi (ΔV/ΔP)'], ['Ölü boşluk', 'Gaz değişimine katılmayan hava hacmi'], ['Bohr etkisi', 'Asidozda Hb\'nin O₂ afinitesinin azalması'], ['Haldane etkisi', 'Deoksi-Hb\'nin daha çok CO₂ taşıması'], ['Hipoksi', 'Dokulara yetersiz O₂ sunumu'], ['V/Q oranı', 'Ventilasyon/perfüzyon oranı (~0,8)']],
  dyk: 'Dinlenim hâlinde dakikada yaklaşık 12–16 kez nefes alırız; bu günde 20.000\'den fazla soluk demektir.'
},
{
  id: 'f-sindirim', icon: '🥗', title: 'Sindirim Fizyolojisi', organ: 'mide',
  intro: 'Sindirim; mekanik ve kimyasal parçalanma, salgı, emilim ve hareket süreçlerini kapsar. Bu süreçler enterik sinir sistemi, otonom sinirler ve GİS hormonlarıyla düzenlenir.',
  sections: [
    { h: 'Kimyasal Sindirim', html: `
      <div class="table-wrap"><table>
        <tr><th>Enzim</th><th>Kaynak</th><th>Substrat → Ürün</th></tr>
        <tr><td>Tükürük amilazı (ptiyalin)</td><td>Tükürük bezleri</td><td>Nişasta → maltoz, dekstrinler</td></tr>
        <tr><td>Pepsin</td><td>Mide (pepsinojen, HCl ile aktifleşir)</td><td>Protein → peptitler</td></tr>
        <tr><td>Pankreas amilazı</td><td>Pankreas</td><td>Nişasta → maltoz</td></tr>
        <tr><td>Tripsin, kimotripsin</td><td>Pankreas (zimojen)</td><td>Protein/peptit → küçük peptitler</td></tr>
        <tr><td>Pankreas lipazı (+ kolipaz)</td><td>Pankreas</td><td>Trigliserit → monogliserit + serbest yağ asidi</td></tr>
        <tr><td>Laktaz, sukraz, maltaz</td><td>İnce bağırsak fırçamsı kenarı</td><td>Disakkaritler → monosakkaritler</td></tr>
        <tr><td>Enterokinaz (enteropeptidaz)</td><td>Duodenum</td><td>Tripsinojen → tripsin</td></tr>
      </table></div>
      <p><strong>Safra tuzları</strong> enzim değildir; yağları <strong>emülsifiye</strong> eder ve misel oluşturarak emilimi kolaylaştırır. Safra tuzlarının ~%95'i terminal ileumdan geri emilip karaciğere döner (<strong>enterohepatik dolaşım</strong>).</p>` },
    { h: 'Mide Asidi Salgısı', html: `
      <p>Parietal hücrede <strong>H⁺/K⁺-ATPaz (proton pompası)</strong> H⁺'yi mide lümenine pompalar; bazolateral yüzde HCO₃⁻ kana geçer ("alkalen dalga"). Uyarıcılar: <strong>asetilkolin</strong> (vagus), <strong>gastrin</strong> ve <strong>histamin</strong> (H₂ reseptörü). İnhibitörler: somatostatin, düşük mide pH'sı.</p>
      <p>Salgı evreleri: <strong>Sefalik</strong> (görme, koku, düşünme – vagus), <strong>gastrik</strong> (midenin gerilmesi, peptitler) ve <strong>intestinal</strong> evre.</p>` },
    { h: 'GİS Hormonları', html: `
      <div class="table-wrap"><table>
        <tr><th>Hormon</th><th>Kaynak</th><th>Uyaran</th><th>Etki</th></tr>
        <tr><td>Gastrin</td><td>Mide antrumu (G hücresi)</td><td>Peptitler, mide gerilmesi, vagus</td><td>HCl salgısı ↑, mide motilitesi ↑</td></tr>
        <tr><td>Sekretin</td><td>Duodenum (S hücresi)</td><td>Duodenumda asit</td><td>Pankreastan HCO₃⁻ ↑, gastrik salgı ↓</td></tr>
        <tr><td>Kolesistokinin (CCK)</td><td>Duodenum (I hücresi)</td><td>Yağ ve aminoasitler</td><td>Safra kesesi kasılması, pankreas enzimleri ↑, mide boşalması ↓</td></tr>
        <tr><td>GIP</td><td>Duodenum/jejunum (K hücresi)</td><td>Glukoz, yağ</td><td>İnsülin salgısı ↑</td></tr>
        <tr><td>Motilin</td><td>Duodenum</td><td>Açlık</td><td>Migrating motor complex</td></tr>
        <tr><td>Grelin</td><td>Mide</td><td>Açlık</td><td>İştah ↑</td></tr>
      </table></div>` },
    { h: 'Emilim', html: `
      <p>Glukoz ve galaktoz <strong>SGLT1</strong> (Na⁺ ile sekonder aktif), fruktoz <strong>GLUT5</strong> (kolaylaştırılmış difüzyon) ile enterosite girer; hepsi bazolateral <strong>GLUT2</strong> ile kana geçer. Yağlar enterositte trigliseride yeniden sentezlenip <strong>şilomikron</strong> olarak lenfe (lakteal) verilir. Demir duodenumdan, <strong>B12 vitamini</strong> intrinsik faktörle birlikte <strong>terminal ileumdan</strong> emilir.</p>` }
  ],
  terms: [['Zimojen', 'Enzimin inaktif öncül formu'], ['Misel', 'Safra tuzu ile yağların oluşturduğu küçük kümeler'], ['Segmentasyon', 'İçeriği karıştıran bağırsak hareketi'], ['Enterik sinir sistemi', 'GİS duvarındaki "ikinci beyin"'], ['Gastrokolik refleks', 'Mide dolunca kolon hareketlerinin artması'], ['Şilomikron', 'Yağları lenfe taşıyan lipoprotein']],
  dyk: 'Mide asidinin pH\'sı 1,5–3,5 arasındadır; mideyi bu asitten koruyan, kalın mukus ve bikarbonat tabakasıdır.'
},
{
  id: 'f-bobrek', icon: '💧', title: 'Böbrek ve Asit-Baz Fizyolojisi', organ: 'bobrek-sol',
  intro: 'Böbrekler glomerüler filtrasyon, tübüler geri emilim ve tübüler salgı yoluyla idrarı oluşturur; böylece sıvı hacmini, ozmolariteyi, elektrolitleri ve pH\'yı düzenler.',
  sections: [
    { h: 'Glomerüler Filtrasyon', html: `
      <p>Filtrasyon bariyeri: <strong>fenestralı endotel → glomerüler bazal membran → podosit yarık diyaframları</strong>. Bariyer büyüklüğe ve yüke göre seçicidir; negatif yüklü albümin normalde süzülmez.</p>
      <div class="formula">Net filtrasyon basıncı = P(glomerül kapiller) − P(Bowman) − π(glomerül onkotik) ≈ 55 − 15 − 30 = 10 mmHg</div>
      <p>Normal <strong>GFR ≈ 125 mL/dk (≈180 L/gün)</strong>. GFR'yi ölçmek için ideal madde <strong>inülin</strong>dir (serbestçe süzülür, ne geri emilir ne salgılanır); klinikte <strong>kreatinin klirensi</strong> kullanılır. <strong>Para-aminohippurik asit (PAH) klirensi</strong> renal plazma akımını gösterir.</p>
      <p><strong>Otoregülasyon:</strong> Miyojenik yanıt ve <strong>tübüloglomerüler geri bildirim</strong> (makula densa) sayesinde GFR, ortalama arter basıncı ~80–180 mmHg arasında görece sabit kalır.</p>` },
    { h: 'Tübüler Fonksiyonlar', html: `
      <ul>
        <li><strong>Proksimal tübül:</strong> Süzülen Na⁺ ve suyun ~%65'i; glukoz ve aminoasitlerin <strong>tamamına yakını</strong>; HCO₃⁻'ün ~%80'i geri emilir. Glukozun taşıyıcıları doyunca (kan glukozu ~180 mg/dL, <strong>renal eşik</strong>) idrarda glukoz görülür.</li>
        <li><strong>İnen Henle kolu:</strong> Suya geçirgen, tuza değil.</li>
        <li><strong>Kalın çıkan Henle kolu:</strong> Suya geçirgen değil; <strong>Na⁺-K⁺-2Cl⁻ (NKCC2)</strong> taşıyıcısıyla tuz geri emer ("seyreltici segment"). Loop diüretikleri (furosemid) burayı etkiler.</li>
        <li><strong>Distal tübül:</strong> Na⁺-Cl⁻ kotransportu (tiyazidler buraya etkir); PTH ile Ca²⁺ geri emilimi.</li>
        <li><strong>Toplayıcı kanal:</strong> <strong>Aldosteron</strong> esas hücrelerde Na⁺ geri emilimi ve K⁺ salgısını artırır; <strong>ADH</strong>, V2 reseptörü ile <strong>akuaporin-2</strong> kanallarını zara yerleştirerek su geri emilimini artırır.</li>
      </ul>
      <p>Henle kulpunun <strong>ters akım çoğaltıcı (countercurrent multiplier)</strong> mekanizması ve vaza rektanın ters akım değiştiricisi, medullada ~1200 mOsm/L'ye varan ozmotik gradyan oluşturur.</p>` },
    { h: 'Renin–Anjiyotensin–Aldosteron Sistemi', html: `
      <p>Böbrek perfüzyonu düştüğünde jukstaglomerüler hücreler <strong>renin</strong> salgılar → anjiyotensinojen (karaciğer) → <strong>anjiyotensin I</strong> → ACE (özellikle akciğerde) → <strong>anjiyotensin II</strong>.</p>
      <p>Anjiyotensin II: güçlü vazokonstriksiyon, adrenal korteksten <strong>aldosteron</strong> salgısı, ADH salgısı ve susama hissi, efferent arteriyol daralması (GFR'yi korur).</p>` },
    { h: 'Asit-Baz Dengesi', html: `
      <p>Arteriyel kanın normal pH'sı <strong>7,35–7,45</strong>'tir. En önemli tampon sistemi bikarbonat tamponudur:</p>
      <div class="formula">CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻ &nbsp;|&nbsp; pH = 6,1 + log ( [HCO₃⁻] / (0,03 × P<sub>CO₂</sub>) )</div>
      <div class="table-wrap"><table>
        <tr><th>Bozukluk</th><th>pH</th><th>Birincil değişim</th><th>Kompanzasyon</th></tr>
        <tr><td>Solunumsal asidoz</td><td>↓</td><td>P<sub>CO₂</sub> ↑ (hipoventilasyon)</td><td>Böbrek HCO₃⁻ tutar</td></tr>
        <tr><td>Solunumsal alkaloz</td><td>↑</td><td>P<sub>CO₂</sub> ↓ (hiperventilasyon)</td><td>Böbrek HCO₃⁻ atar</td></tr>
        <tr><td>Metabolik asidoz</td><td>↓</td><td>HCO₃⁻ ↓ (ör. diyabetik ketoasidoz, ishal)</td><td>Hiperventilasyon (Kussmaul)</td></tr>
        <tr><td>Metabolik alkaloz</td><td>↑</td><td>HCO₃⁻ ↑ (ör. kusma)</td><td>Hipoventilasyon</td></tr>
      </table></div>` }
  ],
  terms: [['Klirens', 'Bir maddeden birim zamanda temizlenen plazma hacmi'], ['GFR', 'Glomerüler filtrasyon hızı'], ['Renal eşik', 'Maddenin idrara geçmeye başladığı plazma düzeyi'], ['Diürez', 'İdrar miktarının artması'], ['ADH (vazopressin)', 'Toplayıcı kanalda su geri emilimini artıran hormon'], ['Tübüloglomerüler geri bildirim', 'Makula densa aracılı GFR ayarı']],
  dyk: 'Kalp debisinin yaklaşık %20–25\'i böbreklere gider; ağırlıklarına göre böbrekler vücudun en çok kanlanan organları arasındadır.'
},
{
  id: 'f-endokrin', icon: '🧪', title: 'Endokrin Fizyoloji', organ: 'tiroid',
  intro: 'Hormonlar kimyasal yapılarına göre peptit, steroit ve amin türevi olarak sınıflanır; yapıları etki mekanizmalarını belirler.',
  sections: [
    { h: 'Hormon Etki Mekanizmaları', html: `
      <ul>
        <li><strong>Peptit hormonlar ve katekolaminler</strong> (suda çözünür): Hücre zarındaki reseptörlere bağlanır; <strong>ikincil haberciler</strong> (cAMP, IP₃/DAG, Ca²⁺) veya tirozin kinaz aracılığıyla hızlı etki ederler. İnsülin reseptörü bir <strong>tirozin kinaz</strong> reseptörüdür.</li>
        <li><strong>Steroit hormonlar ve tiroid hormonları</strong> (yağda çözünür): Hücre içine geçer, sitoplazmik veya <strong>nükleer reseptörlere</strong> bağlanıp gen transkripsiyonunu değiştirir; etkileri yavaş ama uzun sürelidir. Kanda taşıyıcı proteinlere bağlı taşınırlar.</li>
      </ul>` },
    { h: 'Eksenler ve Geri Bildirim', html: `
      <div class="table-wrap"><table>
        <tr><th>Eksen</th><th>Hipotalamus → Hipofiz → Hedef</th><th>Negatif geri bildirim</th></tr>
        <tr><td>Tiroid</td><td>TRH → TSH → T3/T4</td><td>T3/T4, TSH ve TRH'yi baskılar</td></tr>
        <tr><td>Adrenal</td><td>CRH → ACTH → Kortizol</td><td>Kortizol, ACTH ve CRH'yi baskılar</td></tr>
        <tr><td>Gonadal</td><td>GnRH → FSH/LH → Seks steroitleri</td><td>Testosteron/östrojen; inhibin FSH'yi baskılar</td></tr>
        <tr><td>Büyüme</td><td>GHRH (+) / Somatostatin (−) → GH → IGF-1 (karaciğer)</td><td>IGF-1, GH'yi baskılar</td></tr>
      </table></div>
      <p><strong>Tiroid hormonları:</strong> Tiroglobulin üzerindeki tirozinlerin iyotlanmasıyla sentezlenir. Bez çoğunlukla <strong>T4</strong> salgılar; dokularda deiyodinazlarla daha aktif <strong>T3</strong>'e dönüşür. Bazal metabolizma hızını, ısı üretimini ve sinir sistemi gelişimini artırır.</p>
      <p><strong>Kortizol:</strong> Glukoneogenezi artırır, anti-inflamatuvar ve immünosüpresif etkilidir, sirkadiyen ritim gösterir (sabah en yüksek).</p>` },
    { h: 'Kan Glukozunun Düzenlenmesi', html: `
      <p>Açlık kan glukozu normalde ~70–100 mg/dL'dir.</p>
      <ul>
        <li><strong>İnsülin (β hücreleri):</strong> Glukoz β hücresine GLUT2 ile girer → ATP artar → ATP-duyarlı K⁺ kanalları kapanır → depolarizasyon → Ca²⁺ girişi → insülin ekzositozu. Kas ve yağ dokusunda <strong>GLUT4</strong>'ü zara taşır; glikojen, yağ ve protein sentezini artırır. Kan şekerini <strong>düşüren tek hormondur</strong>.</li>
        <li><strong>Glukagon (α hücreleri):</strong> Karaciğerde glikojenoliz ve glukoneogenezi artırır.</li>
        <li>Kontra-regülatuvar hormonlar: glukagon, adrenalin, kortizol, büyüme hormonu.</li>
      </ul>` },
    { h: 'Su ve Stres Hormonları', html: `
      <p><strong>ADH</strong>, plazma ozmolaritesi arttığında (hipotalamik ozmoreseptörler) veya kan hacmi belirgin düştüğünde salgılanır. Eksikliği <strong>diyabetes insipitus</strong>a (çok miktarda seyreltik idrar) yol açar.</p>
      <p>Stres yanıtında adrenal medulladan salınan <strong>adrenalin</strong> kalp hızını, kan şekerini ve bronş çapını artırır.</p>` }
  ],
  terms: [['İkincil haberci', 'Hormon sinyalini hücre içine taşıyan molekül (cAMP)'], ['Up-regülasyon', 'Reseptör sayısının artması'], ['Sirkadiyen ritim', 'Yaklaşık 24 saatlik biyolojik döngü'], ['Glukoneogenez', 'Karbonhidrat olmayan kaynaklardan glukoz sentezi'], ['Guatr', 'Tiroid bezinin büyümesi'], ['Permisif etki', 'Bir hormonun diğerinin etkisine izin vermesi']],
  dyk: 'Kortizol düzeyi sabah uyanmadan hemen önce ve sonra zirve yapar, gece yarısı civarında ise en düşük düzeyine iner.'
},
{
  id: 'f-ureme', icon: '🌸', title: 'Üreme Fizyolojisi', organ: 'over',
  intro: 'Üreme fizyolojisi hipotalamus-hipofiz-gonad ekseniyle yönetilir. Kadında bu eksen yaklaşık 28 günlük döngüsel bir düzen gösterir.',
  sections: [
    { h: 'Erkek Üreme Fizyolojisi', html: `
      <p><strong>LH</strong>, Leydig hücrelerinden <strong>testosteron</strong> salgısını uyarır. <strong>FSH</strong>, Sertoli hücrelerine etki ederek spermatogenezi destekler ve androjen bağlayıcı protein (ABP) ile inhibin salgılatır. <strong>İnhibin</strong> seçici olarak FSH'yi baskılar.</p>
      <p>Testosteron hedef dokularda <strong>5α-redüktaz</strong> ile daha güçlü <strong>dihidrotestosterona (DHT)</strong> dönüşür. Spermatogenez: spermatogonyum → primer spermatosit → (mayoz I) → sekonder spermatosit → (mayoz II) → spermatid → (spermiyogenez) → spermatozoon.</p>` },
    { h: 'Menstrüel (Ovaryan ve Uterin) Döngü', html: `
      <div class="table-wrap"><table>
        <tr><th>Evre (≈ gün)</th><th>Over</th><th>Hormonlar</th><th>Uterus</th></tr>
        <tr><td>1–5</td><td>Foliküllerin seçimi başlar</td><td>Östrojen ve progesteron düşük</td><td>Menstruasyon</td></tr>
        <tr><td>6–13</td><td>Foliküler evre: dominant follikül</td><td>FSH etkisiyle östrojen ↑</td><td>Proliferatif evre</td></tr>
        <tr><td>~14</td><td>Ovulasyon</td><td>Yüksek östrojen → <strong>pozitif geri bildirim</strong> → <strong>LH patlaması</strong></td><td>—</td></tr>
        <tr><td>15–28</td><td>Luteal evre: korpus luteum</td><td>Progesteron (+ östrojen) ↑</td><td>Sekretuvar evre</td></tr>
      </table></div>
      <p>Döllenme olmazsa korpus luteum ~14 günde geriler (korpus albikans); progesteronun düşmesiyle endometrium dökülür. Döllenme olursa trofoblastın salgıladığı <strong>hCG</strong> korpus luteumu korur (gebelik testlerinin temeli). Luteal evrenin süresi görece sabittir (~14 gün); döngü uzunluğundaki farklar çoğunlukla foliküler evreden kaynaklanır.</p>
      <p>Progesteron bazal vücut ısısını ~0,3–0,5 °C artırır.</p>` },
    { h: 'Gebelik, Doğum ve Laktasyon', html: `
      <p>Döllenme genellikle tuba uterinanın <strong>ampullasında</strong> olur; blastosist yaklaşık 6.–7. günde endometriuma <strong>implante</strong> olur. Plasenta hCG, hPL, östrojen ve progesteron salgılar.</p>
      <p>Doğumda bebek başının serviksi germesi <strong>oksitosin</strong> salgısını artırır; oksitosin uterus kasılmalarını güçlendirir — klasik bir <strong>pozitif geri bildirim</strong> örneğidir (Ferguson refleksi). Laktasyonda <strong>prolaktin</strong> süt yapımını, emme ile salınan <strong>oksitosin</strong> süt salınımını (miyoepitel kasılması) sağlar.</p>` }
  ],
  terms: [['Ovulasyon', 'Olgun folikülden oositin atılması'], ['LH patlaması', 'Ovulasyonu tetikleyen ani LH artışı'], ['hCG', 'Gebeliğin erken döneminde korpus luteumu koruyan hormon'], ['İmplantasyon', 'Embriyonun endometriuma yerleşmesi'], ['Kapasitasyon', 'Spermin dişi üreme kanalında döllenme yeteneği kazanması'], ['Menopoz', 'Over fonksiyonlarının kalıcı olarak sona ermesi']],
  dyk: 'Sperm hücreleri dişi üreme kanalında 3–5 gün canlı kalabilirken, ovüle olan yumurta yaklaşık 12–24 saat döllenebilir durumdadır.'
},
{
  id: 'f-metabolizma', icon: '🔥', title: 'Metabolizma ve Isı Düzenlenmesi', organ: null,
  intro: 'Metabolizma, vücuttaki tüm kimyasal reaksiyonların toplamıdır. Enerji üretimi, besinlerin kullanımı ve vücut ısısının sabit tutulması bu başlık altında incelenir.',
  sections: [
    { h: 'Hücresel Solunum', html: `
      <ol>
        <li><strong>Glikoliz</strong> (sitoplazma): 1 glukoz → 2 piruvat; net 2 ATP + 2 NADH. Oksijen yoksa piruvat laktata çevrilir.</li>
        <li><strong>Piruvat dehidrogenaz:</strong> Piruvat → asetil-KoA (mitokondri).</li>
        <li><strong>Krebs (sitrik asit) döngüsü</strong> (mitokondri matriksi): NADH, FADH₂, GTP ve CO₂ üretimi.</li>
        <li><strong>Elektron taşıma zinciri ve oksidatif fosforilasyon</strong> (iç zar): Son elektron alıcısı O₂'dir; ATP sentaz ile ATP'nin çoğu üretilir.</li>
      </ol>
      <p>Bir glukozdan toplam yaklaşık <strong>30–32 ATP</strong> elde edilir. Besinlerin enerji değerleri: karbonhidrat ve protein ~4 kcal/g, yağ ~9 kcal/g.</p>` },
    { h: 'Tokluk ve Açlık Durumları', html: `
      <p><strong>Tokluk (absorptif) dönemde</strong> insülin baskındır: glikojen ve trigliserit sentezi artar. <strong>Açlık (postabsorptif) dönemde</strong> glukagon ve kortizol baskındır: önce karaciğer glikojenolizi, sonra glukoneogenez ve lipoliz; uzamış açlıkta karaciğer <strong>keton cisimleri</strong> üretir ve beyin bir kısmını enerji kaynağı olarak kullanır.</p>
      <p><strong>Bazal metabolizma hızı (BMH)</strong>, dinlenik, tok olmayan ve termonötral ortamdaki enerji harcamasıdır; tiroid hormonları en önemli belirleyicidir.</p>` },
    { h: 'Termoregülasyon', html: `
      <p>Vücut iç (kor) sıcaklığı ~37 °C civarında tutulur; termostat <strong>hipotalamus</strong>tadır (preoptik alan). Isı kaybı yolları: <strong>radyasyon</strong> (dinlenimde en fazla), <strong>kondüksiyon</strong>, <strong>konveksiyon</strong> ve <strong>evaporasyon</strong> (çevre sıcaklığı deri sıcaklığından yüksekse tek etkin yol).</p>
      <div class="table-wrap"><table>
        <tr><th>Soğuğa yanıt</th><th>Sıcağa yanıt</th></tr>
        <tr><td>Deri damarlarında vazokonstriksiyon</td><td>Deri damarlarında vazodilatasyon</td></tr>
        <tr><td>Titreme (ısı üretimi ↑)</td><td>Terleme (ekrin bezler, sempatik kolinerjik)</td></tr>
        <tr><td>Kahverengi yağ dokusunda titremesiz termogenez (UCP-1, termogenin)</td><td>Metabolizma ve iştahta azalma</td></tr>
        <tr><td>Tüylerin dikleşmesi, tiroid aktivitesi ↑</td><td>Davranışsal: gölgeye geçme, sıvı alımı</td></tr>
      </table></div>` }
  ],
  terms: [['Katabolizma', 'Büyük moleküllerin yıkımı, enerji açığa çıkar'], ['Anabolizma', 'Büyük moleküllerin sentezi, enerji harcanır'], ['Keton cisimleri', 'Asetoasetat, β-hidroksibütirat, aseton'], ['Termonötral bölge', 'Ek ısı üretimi/kaybı gerektirmeyen çevre sıcaklığı'], ['UCP-1', 'Kahverengi yağda ısı üreten ayırıcı protein'], ['Hipertermi', 'Set noktası değişmeden vücut ısısının yükselmesi']],
  dyk: 'Yenidoğanlarda titreme yeterince gelişmediği için ısı üretiminde kahverengi yağ dokusu çok önemli bir rol oynar.'
}
];
