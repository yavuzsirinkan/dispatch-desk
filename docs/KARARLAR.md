# Tasarım kararları

Projenin neden bu hale geldiğinin kaydı. Yeni karar eklenirken en alta tarih, karar ve gerekçe yazılır.

## Temel mimari

- **Tek dosyalık statik site, çerçeve ve sunucu yok.**
  Gerekçe: Hem GitHub Pages'te hem Claude artifact'inde aynı dosya çalışabilsin, bakım maliyeti sıfıra yakın olsun. Kaynak modüllere ayrılır ve `build.py` ile birleştirilir.
- **Kurallar mevzuata bağlı.**
  Her kontrol bir EASA, ICAO veya AFM referansı taşır (CAT.OP.MPA.181/182, ORO.FTL.205, SERA.5015 …). Debrief "neden" sorusunu kaynakla cevaplar.
- **Senaryolar tohumla (seed) deterministik.**
  Aynı görev anahtarı her zaman aynı görevi üretir. İlerleme sunucusuz saklanabilir, testler tekrarlanabilir.
- **Kurgusal havayolu.**
  Havayolu (Lodos), uçuş numaraları ve rota noktaları kurgusal; meydanlar, hava ve seyrüsefer verisi gerçek.

## Akademi ve arayüz

- **Akademi adım adım.**
  Kullanıcı eski akademiyi karışık buldu. Yeni akademi yalnızca sıradaki adımı gösteren, dikkat dağıtmayan bir çalışma arayüzüne geçti.
- **Modlara göre ayrı tema.**
  Akademi, psikoloji ve simülasyon ayrı temalara sahip, böylece kullanıcı nerede olduğunu hemen anlar.
- **Psikoloji bölümü bilgilendirici.**
  10 kaynaklı yazı içerir. Kapsamı genişletilmeyecek; simülatöre işlev olarak bağlanacak (aşağıda).
- **İlerleme yedeği kodla.**
  Sunucu olmadığı için ilerleme sıkıştırılmış ve sağlama toplamlı bir kod ya da dosya olarak dışa ve içe aktarılır.

## Gerçekçilik

- **Karar anları: CTOT, FDP, tankering.**
  Gerçek dispeçerin günlük ekonomik ve yasal ikilemleri. Her biri maliyet ya da mevzuat gerekçesiyle puanlanır.
- **Ana sayfa teknik ve sade.**
  Kullanıcının isteği: "daha büyük bir geliştirici yapıyor gibi", kişisel bilgi yok, isim yalnızca en altta küçük. OFP, NOTAM ve harita görselleriyle desteklenir.

## Gerçek veri (Faz 3)

- **Canlı METAR/TAF bir Cloudflare Worker üzerinden.**
  aviationweather.gov tarayıcıdan doğrudan CORS'a izin vermiyor. Worker ücretsiz, önbellekli ve yalnızca kendi sitemize açık.
- **Gerçek hava görevi ancak anlamlıysa kurulur.**
  Varış TAF'ı ve en az bir uygun alternat yoksa görev kurulmaz. Böylece oyuncu çözümsüz bir senaryoyla karşılaşmaz.
- **Meydan ve seyrüsefer verisi OurAirports ve Natural Earth'ten.**
  İkisi de kamu malı, kayıt istemiyor. GitHub Actions ile haftalık yenilenir.
  Simülatördeki 8 meydanın pist tanımları güncel veriye göre düzeltildi (ör. EDDK 14L/32R → 13L/31R, LTBA yalnızca 05/23).

## Kasım 2026

- **Basit "herkes için" giriş katmanı reddedildi.**
  "Uçağa binmeden önce" anlatısı ve "günün kararı" önerildi. Kullanıcı, projeyi yüzeyselleştireceği gerekçesiyle vazgeçti; odak dispeçerlik derinliği.
- **İnsan faktörleri, ayrı bir bölüm olarak değil, simülatöre gömülü.**
  - Görevlerin yaklaşık %80'inde gizli bir bilişsel tuzak var: rutin alternat, maliyet baskısı, planlama sistemi hatası, son dakika yük değişikliği.
  - Tuzaklar önceden duyurulmaz.
  - Sonuç debriefte açıklanır ve psikoloji yazısına bağlanır.
  - Gerekçe: DRM ve TEM gerçek dispeçer eğitiminin parçası; kazalarda belirleyici olan çoğu zaman hesap değil karar.
- **TEM debriefi LOSA çerçevesinde.**
  Tehdit, hata ve istenmeyen durum ayrımı (ICAO Doc 9803). Puan yerine operasyon değerlendirmesi dili kullanılır.
- **İnsan faktörleri sonucu toplam puana eklenmez.**
  Tuzağın sonuçları zaten emniyet puanına (kaptan reddi, uyarılar) yansıyor; çift sayım yapılmaz.
- **Kalkış yakıtı kontrolüne 10 kg tolerans.**
  Doğru girilmiş planlar iteratif hesaptaki 1 kg'lık yuvarlama farkıyla reddediliyordu.
- **Kaynak kod depoya taşındı.**
  Önceden yalnızca derlenmiş dosya depodaydı; geliştirme tek bir sohbet oturumuna bağımlıydı.

## 28 Kasım 2026

- **Bekleyen üç karar verildi.**
  - README'deki "Claude ile yapay zekâ destekli geliştirildi" ifadesi kalıyor.
  - NOTAM için kayıt (API anahtarı) gerektiren bir servis kabul edildi. Öneri: anahtar tarayıcıya değil Worker'a konur.
  - İngilizce dil seçeneği en son, yayına hazırlığın sonunda eklenecek.
- **İnsan faktörleri, 2. kısım: kaptanla görüş ayrılığı (`capt.js`).**
  - Görevlerin yaklaşık yarısında, plan kaptana sunulunca bir görüş ayrılığı çıkar. Plandaki gerçek bir zayıflıktan doğan eski "fix" talepleri önceliklidir.
  - Üç tür var: ek yakıt talebi, daha sağlam bir alternat tercihi, yasal sınırın dışında talep (ERA'sız %3 contingency ya da minimaların altındaki yakın alternat).
  - Kullanıcının eklemesi: dispeçer havayolu için en iyi yolu, kaptan uçağı güvenle uçurmak için en iyi yolu ister. Kartta bu yüzden "Havayolu açısından" ve "Uçuş emniyeti açısından" yan yana gösterilir (maliyet, posta kaybı / tehditler, marj).
  - Kaptanın takdirindeki konularda ret sonucu değiştirmez (kaptan yine ekler), yalnızca puanı ve ilişkiyi düşürür. Gerekçe: CAT.GEN.MPA.105, son karar kaptanındır.
  - Yasal sınır dışı talepte roller ters döner: ticari baskıyı kaptan taşır, emniyet hattını dispeçer tutar. Doğru yanıt PACE'in "Challenge" basamağı (Besco, 1994; Fischer ve Orasanu, 2000).
  - Puan mevcut "Kaptan koordinasyonu" ölçeğine yazılır; toplam puandaki ağırlık değişmedi (%10).
- **ACARS mesajlaşması.**
  - Uçuş takibinde üç talep gelir: ekipten güncel hava, hub kontrolden hızlanma talebi (ticari), ekipten yakıt kontrolü.
  - Yanıt serbest metinle değil, hazır uplink taslaklarından seçilerek verilir. Gerekçe: serbest metin doğru değerlendirilemez. Yanlış taslaklar gerçek hatalara dayanır: eski gözlem, yanlış meydan, FRF'i ya da alternate fuel'ı unutan hesap, sayısız "fuel OK".
  - Puan uçuş takibi puanının içinde sayılır (her talep 10 puan, yanıt süresi çarpanı). Debriefte "ACARS iletişimi" başlığı altında gösterilir.
  - Eğitim görevinde ACARS talepleri ve görüş ayrılığı yok; eğitim akışı değişmedi.
