// Sağlık Bilgi Sistemleri Terimleri ve Açıklamaları

// Anatomi Terimleri (Türkçe)
export const anatomiTerimleri = {
  "1_genel_anatomik_yonelim_ve_konum": [
    { "terim": "Anterior", "aciklama": "Ön, ön tarafta bulunan." },
    { "terim": "Posterior", "aciklama": "Arka, arka tarafta bulunan." },
    { "terim": "Superior", "aciklama": "Üst, yukarıda olan." },
    { "terim": "Inferior", "aciklama": "Alt, aşağıda olan." },
    { "terim": "Medial", "aciklama": "İç yan, orta hatta yakın olan." },
    { "terim": "Lateral", "aciklama": "Dış yan, orta hattan uzak olan." },
    { "terim": "Proksimal", "aciklama": "Gövdeye veya başlangıç noktasına yakın olan." },
    { "terim": "Distal", "aciklama": "Gövdeden veya başlangıç noktasından uzak olan." },
    { "terim": "Süperfisyal", "aciklama": "Yüzeyel, deriye yakın." },
    { "terim": "Profundus", "aciklama": "Derin, iç tarafta." }
  ],
  "2_iskelet_ve_kas_sistemi": [
    { "terim": "Os (Osteo)", "aciklama": "Kemik." },
    { "terim": "Articulatio", "aciklama": "Eklem." },
    { "terim": "Musculus", "aciklama": "Kas." },
    { "terim": "Tendon", "aciklama": "Kasları kemiğe bağlayan sert bağ dokusu." },
    { "terim": "Ligament", "aciklama": "Kemikleri birbirine bağlayan bağ." },
    { "terim": "Vertebra", "aciklama": "Omur kemiği." },
    { "terim": "Costae", "aciklama": "Kaburga kemikleri." },
    { "terim": "Clavicula", "aciklama": "Köprücük kemiği." },
    { "terim": "Scapula", "aciklama": "Kürek kemiği." },
    { "terim": "Femur", "aciklama": "Uyluk kemiği (vücudun en uzun kemiği)." },
    { "terim": "Patella", "aciklama": "Diz kapağı." },
    { "terim": "Kıkırdak (Cartilago)", "aciklama": "Esnek destek dokusu." }
  ],
  "3_dolasim_ve_solunum_sistemi": [
    { "terim": "Arter", "aciklama": "Atardamar." },
    { "terim": "Ven", "aciklama": "Toplardamar." },
    { "terim": "Kapiller", "aciklama": "Kılcal damar." },
    { "terim": "Aort", "aciklama": "Vücudun en büyük atardamarı." },
    { "terim": "Atrium", "aciklama": "Kalbin kulakçığı." },
    { "terim": "Ventrikül", "aciklama": "Kalbin karıncığı." },
    { "terim": "Miyokard", "aciklama": "Kalp kası tabakası." },
    { "terim": "Trakea", "aciklama": "Soluk borusu." },
    { "terim": "Bronş", "aciklama": "Soluk borusunun akciğerlere ayrılan kolları." },
    { "terim": "Alveol", "aciklama": "Akciğerlerde gaz değişiminin yapıldığı hava kesecikleri." },
    { "terim": "Diyafram", "aciklama": "Göğüs ve karın boşluğunu ayıran ana solunum kası." },
    { "terim": "Plevra", "aciklama": "Akciğer zarı." }
  ],
  "4_sinir_sistemi": [
    { "terim": "Serebrum", "aciklama": "Büyük beyin." },
    { "terim": "Serebellum", "aciklama": "Beyincik." },
    { "terim": "Medulla Spinalis", "aciklama": "Omurilik." },
    { "terim": "Nöron", "aciklama": "Sinir hücresi." },
    { "terim": "Sinaps", "aciklama": "İki sinir hücresi arasındaki bağlantı noktası." },
    { "terim": "Korteks", "aciklama": "Beynin dış kabuk tabakası." },
    { "terim": "Hipotalamus", "aciklama": "Vücut dengesini (homeostazi) sağlayan beyin bölgesi." }
  ],
  "5_sindirim_ve_bosaltim_sistemi": [
    { "terim": "Özofagus", "aciklama": "Yemek borusu." },
    { "terim": "Gaster", "aciklama": "Mide." },
    { "terim": "İntestinum", "aciklama": "Bağırsak." },
    { "terim": "Hepar", "aciklama": "Karaciğer." },
    { "terim": "Vezika Biliaris", "aciklama": "Safra kesesi." },
    { "terim": "Pankreas", "aciklama": "Hem hormon hem enzim salgılayan bez." },
    { "terim": "Ren", "aciklama": "Böbrek." },
    { "terim": "Ureter", "aciklama": "Böbrekten mesaneye idrar taşıyan boru." },
    { "terim": "Vezika Ürinaria", "aciklama": "İdrar torbası (Mesane)." }
  ]
};
export const healthTerms = [
  // Grup 1: Temel Sistemler ve Standartlar
  {
    id: 1,
    term: "HBYS (Hastane Bilgi Yönetim Sistemi)",
    definition: "Bir hastanenin tüm idari, mali ve klinik süreçlerini dijital olarak kaydeden ve yöneten entegre yazılım sistemi."
  },
  {
    id: 2,
    term: "LBS (Laboratuvar Bilgi Sistemi)",
    definition: "Hasta numunelerinin kabulünden sonuçların raporlanmasına kadar tüm laboratuvar iş akışlarını yöneten sistem."
  },
  {
    id: 3,
    term: "RBS (Radyoloji Bilgi Sistemi)",
    definition: "Radyoloji departmanının randevu planlaması, hasta takibi ve raporlama işlemlerini yöneten sistem."
  },
  {
    id: 4,
    term: "PACS (Görüntü Arşivleme ve İletişim Sistemi)",
    definition: "MR, CT, Röntgen gibi tıbbi görüntüleri dijital olarak saklayan, ileten ve görüntülemeyi sağlayan sistem."
  },
  {
    id: 5,
    term: "EHR (Elektronik Sağlık Kaydı)",
    definition: "Bir bireyin farklı sağlık kuruluşlarındaki tüm tıbbi geçmişini içeren, boylamsal (uzun süreli) dijital sağlık kaydı."
  },
  {
    id: 6,
    term: "EMR (Elektronik Tıbbi Kayıt)",
    definition: "Bir sağlık kuruluşunun (örn. tek bir hastane) kendi bünyesinde tuttuğu, o kuruma özel dijital hasta tedavi kaydı."
  },
  {
    id: 7,
    term: "PHR (Kişisel Sağlık Kaydı)",
    definition: "Vatandaşın kendi sağlık verilerini (ilaçlar, alerjiler, test sonuçları) bizzat yönettiği ve sakladığı sistem (örn. E-Nabız)."
  },
  {
    id: 8,
    term: "HL7 (Health Level Seven)",
    definition: "Farklı sağlık yazılımlarının (örn. HBYS ile LBS) birbirleriyle 'konuşmasını' ve veri alışverişi yapmasını sağlayan uluslararası standart."
  },
  {
    id: 9,
    term: "DICOM (Digital Imaging and Communications in Medicine)",
    definition: "Tıbbi görüntülerin (PACS) formatı, saklanması ve iletilmesi için kullanılan evrensel standart."
  },
  {
    id: 10,
    term: "ICD-10 (Hastalıkların Uluslararası Sınıflandırılması)",
    definition: "Hastalıklara ve sağlık sorunlarına tanı koymak ve bunları raporlamak için kullanılan uluslararası kodlama sistemi."
  },
  {
    id: 11,
    term: "SNOMED CT",
    definition: "Klinik terimlerin ve kavramların standartlaştırıldığı, bilgisayarların anlayabileceği çok kapsamlı bir tıbbi terminoloji sistemi."
  },
  {
    id: 12,
    term: "Teletıp (Telemedicine)",
    definition: "Sağlık hizmetlerinin, özellikle konsültasyon ve tanının, iletişim teknolojileri (video, telefon) kullanılarak uzaktan sunulması."
  },
  {
    id: 13,
    term: "Mobil Sağlık (mHealth)",
    definition: "Sağlık hizmetlerinde akıllı telefonlar, tabletler ve giyilebilir cihazlar gibi mobil teknolojilerin kullanılması."
  },
  {
    id: 14,
    term: "KDS (Klinik Karar Destek Sistemleri)",
    definition: "Hekimlere tanı ve tedavi süreçlerinde (örn. ilaç etkileşimi uyarısı) öneriler sunarak yardımcı olan yazılım modülleri."
  },
  {
    id: 15,
    term: "E-Nabız",
    definition: "Türkiye'de Sağlık Bakanlığı tarafından yönetilen, vatandaşların tüm sağlık kayıtlarına erişebildiği ulusal Kişisel Sağlık Kaydı (PHR) uygulaması."
  },
  {
    id: 16,
    term: "MHRS (Merkezi Hekim Randevu Sistemi)",
    definition: "Vatandaşların kamu hastanelerinden ve aile hekimlerinden randevu almasını sağlayan ulusal sistem."
  },
  // Grup 2: Veri Güvenlik ve İdari Sistemler
  {
    id: 17,
    term: "Veri Madenciliği (Data Mining)",
    definition: "Büyük sağlık veri tabanları içinden, önceden bilinmeyen ancak faydalı olabilecek desenleri ve ilişkileri keşfetme süreci."
  },
  {
    id: 18,
    term: "Büyük Veri (Big Data)",
    definition: "Sağlık alanında üretilen (hasta kayıtları, genetik veriler, görüntüler) devasa hacimli, hızlı ve çeşitli veriler bütünü."
  },
  {
    id: 19,
    term: "Yapay Zeka (AI)",
    definition: "Tıbbi görüntülerin analizinde, tanı koymada veya kişiselleştirilmiş tedavi planları oluşturmada kullanılan bilgisayar algoritmaları."
  },
  {
    id: 20,
    term: "Nesnelerin İnterneti (IoT)",
    definition: "Uzaktan hasta takibi için kullanılan akıllı sensörler, giyilebilir tansiyon aletleri veya EKG cihazları gibi internete bağlı tıbbi cihazlar."
  },
  {
    id: 21,
    term: "Bulut Bilişim (Cloud Computing)",
    definition: "Sağlık verilerinin yerel sunucular yerine internet üzerindeki güvenli sunucularda depolanması, işlenmesi ve erişilmesi."
  },
  {
    id: 22,
    term: "KVKK (Kişisel Verilerin Korunması Kanunu)",
    definition: "Türkiye'de kişisel sağlık verilerinin mahremiyetini, işlenmesini ve korunmasını düzenleyen yasal çerçeve."
  },
  {
    id: 23,
    term: "Anonimleştirme",
    definition: "Bir veri setindeki hastanın kimliğini belirleyici bilgilerin (isim, T.C. kimlik no) geri döndürülemez şekilde kaldırılması."
  },
  {
    id: 24,
    term: "Veri Güvenliği",
    definition: "Sağlık bilgilerini yetkisiz erişim, siber saldırı, değişiklik veya imhaya karşı koruma önlemlerinin tümü."
  },
  {
    id: 25,
    term: "Siber Güvenlik",
    definition: "Sağlık sistemlerini fidye yazılımları (ransomware), virüsler ve hackleme girişimleri gibi dijital tehditlere karşı koruma."
  },
  {
    id: 26,
    term: "MEDULA",
    definition: "SGK ile sağlık hizmeti sunucuları (hastaneler, eczaneler) arasındaki faturalandırma ve geri ödeme süreçlerini yöneten sistem."
  },
  {
    id: 27,
    term: "GSS (Genel Sağlık Sigortası)",
    definition: "Türkiye'deki tüm vatandaşların sağlık hizmetlerine erişimini ve finansmanını düzenleyen ulusal sigorta sistemi."
  },
  {
    id: 28,
    term: "SUT (Sağlık Uygulama Tebliği)",
    definition: "SGK'nın hangi tedavileri, ilaçları ve malzemeleri hangi koşullarda ve hangi fiyattan geri ödeyeceğini belirleyen kurallar listesi."
  },
  {
    id: 29,
    term: "E-Reçete",
    definition: "İlaçların doktorlar tarafından kağıt yerine elektronik ortamda yazıldığı ve eczaneler tarafından görüntülendiği sistem."
  },
  {
    id: 30,
    term: "İTS (İlaç Takip Sistemi)",
    definition: "Her bir ilaç kutusunun üzerine konulan karekod ile ilacın üretimden hastaya ulaşana kadar takip edilmesini sağlayan sistem."
  },
  {
    id: 31,
    term: "Birlikte Çalışabilirlik (Interoperability)",
    definition: "Farklı sistemlerin sadece veri paylaşması değil, paylaşılan veriyi anlayıp doğru bir şekilde kullanabilme yeteneği."
  },
  {
    id: 32,
    term: "Entegrasyon (Integration)",
    definition: "Farklı yazılım modüllerinin (LBS, PACS, HBYS) birbirine bağlanarak tek bir sistem gibi çalışmasının sağlanması."
  },
  // Grup 3: Operasyonel ve Teknik Kavramlar
  {
    id: 33,
    term: "ÇKYS (Çekirdek Kaynak Yönetim Sistemi)",
    definition: "Sağlık Bakanlığı'nın personel atamaları, maaşlar, demirbaşlar ve malzeme stokları gibi idari kaynaklarını yönettiği merkezi sistem."
  },
  {
    id: 34,
    term: "SKRS (Sağlık Kodlama Referans Sunucusu)",
    definition: "Sağlık sistemlerinde kullanılan tüm tanımlayıcı kodların (ICD kodları, ilaç kodları, kurum kodları) bulunduğu merkezi veri bankası."
  },
  {
    id: 35,
    term: "İş Zekası (Business Intelligence)",
    definition: "Hastane yöneticilerinin karar vermesine yardımcı olmak için sistemdeki verileri analiz eden ve anlamlı raporlar (dashboard) sunan araçlar."
  },
  {
    id: 36,
    term: "Klinik İş Akışı (Clinical Workflow)",
    definition: "Bir hastanın kabulünden taburcu olmasına kadar olan tüm süreçlerin (muayene, tetkik, tedavi) mantıksal sıralaması ve yönetimi."
  },
  {
    id: 37,
    term: "CPOE (Bilgisayar Destekli Hekim İstem Girişi)",
    definition: "Hekimlerin ilaç ve tetkik istemlerini (order) el yazısı yerine doğrudan bilgisayar sistemi üzerinden girmesi."
  },
  {
    id: 38,
    term: "BCMA (Barkodlu İlaç Doğrulama)",
    definition: "Hastanın bilekliği ve ilacın barkodu okutularak, doğru ilacın, doğru dozda, doğru hastaya uygulanmasını sağlayan güvenlik sistemi."
  },
  {
    id: 39,
    term: "Hasta Portalı",
    definition: "Hastaların kendi randevularını yönetebildikleri, laboratuvar sonuçlarını görebildikleri ve doktorlarıyla iletişim kurabildikleri web arayüzü."
  },
  {
    id: 40,
    term: "Felaket Kurtarma (Disaster Recovery)",
    definition: "Bir sistem çökmesi, siber saldırı veya doğal afet durumunda HBYS verilerinin kaybını önlemek ve sistemi yeniden çalışır hale getirmek için yapılan plan."
  },
  {
    id: 41,
    term: "Veri Doğrulama (Data Validation)",
    definition: "Sisteme girilen verinin (örn. T.C. kimlik no, nabız değeri) mantıksal ve format olarak doğru olup olmadığının kontrol edilmesi."
  },
  {
    id: 42,
    term: "Kullanılabilirlik (Usability)",
    definition: "Bir sağlık bilgi sisteminin (örn. HBYS arayüzü) doktor veya hemşire tarafından ne kadar kolay, hızlı ve hatasız kullanılabildiğinin ölçüsü."
  },
  {
    id: 43,
    term: "Teleradyoloji",
    definition: "Radyoloji görüntülerinin (MR, CT) raporlanması için internet üzerinden uzaktaki bir radyoloğa gönderilmesi."
  },
  {
    id: 44,
    term: "EBYS (Elektronik Belge Yönetim Sistemi)",
    definition: "Hastanedeki resmi yazışmaların, gelen-giden evrakların ve iç dokümanların dijital ortamda yönetilmesi."
  },
  {
    id: 45,
    term: "Kaynak Planlaması (ERP)",
    definition: "Hastanenin finans, muhasebe, insan kaynakları ve satın alma gibi tüm idari kaynaklarını yöneten kurumsal kaynak planlama yazılımı."
  },
  {
    id: 46,
    term: "Epidemiyolojik Sürveyans",
    definition: "Toplumdaki hastalıkların (örn. grip salgını) yayılımını izlemek ve önlem almak için sağlık verilerinin toplanması ve analizi."
  },
  {
    id: 47,
    term: "Açık Kaynak (Open Source)",
    definition: "Geliştirme kodları herkese açık olan ve genellikle ücretsiz olan sağlık yazılımları (örn. OpenEMR)."
  },
  {
    id: 48,
    term: "Fidye Yazılımı (Ransomware)",
    definition: "Hastane sistemlerine sızarak verileri şifreleyen ve verileri geri vermek için fidye (para) isteyen kötü amaçlı yazılım."
  }
];

// Rastgele öneriler havuzu (her oyunda 10 tanesi seçilecek)
export const recommendations = [
  "HL7 standardını detaylı öğrenerek sistemler arası entegrasyonu güçlendirebilirsin",
  "DICOM formatını görüntüleme sistemlerinde nasıl kullanıldığını araştır",
  "Hastane bilgi sistemlerinin modüler yapısını incelemeye devam et",
  "Elektronik sağlık kayıtlarının gizlilik ve güvenlik standartlarını öğren",
  "PACS sisteminin radyoloji iş akışındaki rolünü detaylı çalış",
  "Laboratuvar bilgi sistemlerinin entegrasyonunu pratik yaparak pekiştir",
  "Telemedicine uygulamalarının yasal düzenlemelerini takip et",
  "ICD-10 kodlama sistemini pratik örneklerle çalış",
  "SNOMED CT terminolojisinin avantajlarını öğren",
  "Sağlık sistemlerinde veri analitği ve yapay zeka uygulamalarını araştır",
  "Mobil sağlık uygulamalarının hasta takibindeki etkilerini incele",
  "Klinik karar destek sistemlerinin yapay zeka entegrasyonunu öğren",
  "Hasta portal sistemlerinin kullanıcı deneyimi tasarımını incele",
  "Sağlık bilgi güvenliği ve KVKK uyumluluğunu detaylı öğren",
  "Bulut tabanlı sağlık sistemlerinin avantaj ve dezavantajlarını araştır",
  "IoT cihazlarının sağlık sistemlerine entegrasyonunu öğren",
  "Blok zincir teknolojisinin sağlık kayıtlarında kullanımını araştır",
  "Sağlık verisi standardizasyonunun önemini kavra",
  "E-reçete sistemlerinin işleyişini ve güvenliğini öğren",
  "Tıbbi cihaz entegrasyonu ve protokollerini incele",
  "Sağlık bilişiminde proje yönetimi becerilerini geliştir",
  "Hastane enformasyon sistemlerinin performans optimizasyonunu öğren",
  "Sağlık verilerinin yedekleme ve kurtarma stratejilerini incele",
  "Uzaktan hasta izleme sistemlerinin teknik altyapısını öğren",
  "Sağlık bilişimi etik ilkelerini ve mevzuatını takip et",
  "API tasarımı ve RESTful servisleri sağlık sistemlerinde uygula",
  "Sağlık sistemlerinde kullanıcı eğitimi ve adaptasyonunu araştır",
  "Hasta güvenliği ve hata raporlama sistemlerini öğren",
  "Sağlık bilişimi sertifikasyon programlarını takip et",
  "Gerçek zamanlı hasta monitörizasyon sistemlerini incele"
];

// Rastgele 10 öneri seç
export function getRandomRecommendations() {
  const shuffled = [...recommendations].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 10);
}


// Anatomi terimlerini healthTerms formatına dönüştür
function flattenAnatomiTerms() {
  const result = [];
  let id = 1001; // Sağlık terimlerinden ayırmak için yüksekten başlat
  for (const kategori in anatomiTerimleri) {
    for (const t of anatomiTerimleri[kategori]) {
      result.push({
        id: id++,
        term: t.terim,
        definition: t.aciklama
      });
    }
  }
  return result;
}

// Rastgele terim seç (hem sağlık hem anatomi terimleri dahil)
export function getRandomTerms(count, includeAnatomi = true) {
  let allTerms = [...healthTerms];
  if (includeAnatomi) {
    allTerms = allTerms.concat(flattenAnatomiTerms());
  }
  const shuffled = allTerms.sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

// Çoktan seçmeli soru için yanlış seçenekler üret
export function generateMultipleChoiceOptions(correctTerm, allTerms) {
  // Doğru cevap hariç diğer tüm terimleri al
  const wrongTerms = allTerms.filter(t => t.id !== correctTerm.id);
  
  // Yanlış terimlerden rastgele 3 tane seç
  const shuffledWrong = [...wrongTerms].sort(() => Math.random() - 0.5);
  const wrongOptions = shuffledWrong.slice(0, 3).map(t => t.term);
  
  // Doğru cevabı ekle ve hepsini karıştır
  const allOptions = [...wrongOptions, correctTerm.term];
  
  // Her seferinde farklı sırada olması için tekrar karıştır
  return allOptions.sort(() => Math.random() - 0.5);
}
