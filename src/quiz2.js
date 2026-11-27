/* ================= SORU BANKASI 2 — Modül 5–7 ================= */
QS('5.1',[
 ["Trip fuel hangi bölümlerin toplamıdır?",["Taxi, tırmanış, seyir","Tırmanış, seyir, alçalma, yaklaşma ve iniş","Seyir ve contingency","Tırmanış, seyir, alternat"],1,"Taxi ve rezervler trip'e dahil değildir."],
 ["Rota seçiminde yer mesafesinden daha belirleyici olan nedir?",["Hava mesafesi ve süre","Waypoint sayısı","FIR sayısı","Haritadaki düz çizgi"],0,"Rüzgâr hava mesafesini ve süreyi değiştirir."],
 ["Daha uzun bir rota hangi durumda toplamda daha ekonomik olabilir?",["Seyrüsefer ücretleri daha düşük FIR'lardan geçiyorsa","Her zaman daha pahalıdır","Daha fazla waypoint içeriyorsa","Gece uçuluyorsa"],0,"Ücret farkı yakıt farkını aşabilir."],
 ["TAS 456 kt, ortalama 23 kt karşı rüzgâr, seyir mesafesi 710 NM. Seyir süresi yaklaşık kaçtır?",["1 sa 23 dk","1 sa 38 dk","1 sa 52 dk","2 sa 05 dk"],1,"GS 433 kt → 710/433 ≈ 1,64 sa ≈ 1:38."],
 ["'Minimum time track' neyi ifade eder?",["Rüzgârı en iyi kullanan, en kısa sürede ulaşılan rota","En az waypoint'li rota","Büyük daire rotası","En ucuz ücretli rota"],0,"En kısa yol en hızlı yol olmayabilir."]]);
QS('5.2',[
 ["Trip 4.000 kg, 5 dk bekleme 190 kg. Contingency nedir?",["190 kg","200 kg","400 kg","100 kg"],1,"%5 × 4.000 = 200 kg; 190'dan büyük."],
 ["Final reserve fuel hangi kütleyle hesaplanır?",["Kalkış kütlesiyle","Varış meydanındaki iniş kütlesiyle","Alternata tahmini varış kütlesiyle","MZFW ile"],2,"Yaklaşık ZFW + FRF."],
 ["Contingency fuel'ın amacı nedir?",["Öngörülemeyen sapmaları (rüzgâr hatası, seviye alamama) karşılamak","Alternata gitmek","Kaptanın tercihini karşılamak","Tankering kârı sağlamak"],0,"Harcanmak üzere konan yakıttır."],
 ["NOTAM varışta pist değişikliği ve 25 dk taksi bildiriyor (11 kg/dk). Taxi fuel ne olmalı?",["Standart 200 kg","275 kg","110 kg","Taxi fuel'a etkisi yoktur"],1,"25 × 11 = 275 kg."],
 ["Discretionary fuel ile extra fuel arasındaki fark nedir?",["Extra gerekçeli operasyonel ihtiyaç içindir; discretionary kaptanın takdiridir","İkisi aynıdır","Discretionary zorunludur, extra isteğe bağlıdır","Extra yalnız ETOPS'ta kullanılır"],0,"Extra: beklenen gecikme vb.; discretionary: kaptan."]]);
QS('5.3',[
 ["Tip A yaklaşması (MDH 480 ft, VIS 1.500 m) olan bir alternatın planlama minimaları nedir?",["680 ft / 2.300 m","880 ft / 3.000 m","580 ft / 2.000 m","480 ft / 1.500 m"],1,"+400 ft / +1.500 m."],
 ["Varış meydanı planlama minimalarının altındaysa ne gerekir?",["Uçuş iptal edilir","İki varış alternatı","Extra fuel yeterlidir","Kalkış alternatı"],1,"Destination ETA ±1 sa yetersizse iki alternat."],
 ["İki motorlu bir uçakta kalkış alternatı en fazla ne kadar uzakta olabilir?",["Tek motorla seyir hızında, durgun havada 1 saat","İki motorla 2 saat","300 NM","Sınırsız"],0,"CAT.OP.MPA.181 kapsamında 1 saat."],
 ["Alternat değerlendirmesinde ilk sorulacak soru hangisidir?",["Hangi pist kullanılacak (rüzgâr, kuyruk rüzgârı limiti)?","Yakıt fiyatı ne kadar?","Otel kapasitesi var mı?","ATC ücreti nedir?"],0,"Pist yaklaşmaları, yaklaşmalar minimaları belirler."],
 ["Hava uygun olsa bile bir alternatı eleyebilecek etken hangisidir?",["Ekibin o meydan kategorisi için yetkisiz olması","Meydanın büyük olması","Alternatın şirket üssü olmaması","Mesafenin 150 NM olması"],0,"ORO.FC.105: kategori B/C meydanlar için ekip yetkisi gerekir."]]);
QS('5.4',[
 ["EASA yakıt kurallarındaki üç düzey hangisidir?",["Basic, basic with variations, individual","Minimum, standard, maximum","Short, medium, long haul","A, B, C kategorileri"],0,"CAT.OP.MPA.180."],
 ["%3 contingency hangi koşulda kullanılabilir?",["Uygun bir fuel ERA mevcutsa","Her zaman","Gece uçuşlarında","Yalnız kısa sektörlerde"],0,"Yol üstü alternat varlığı şartı."],
 ["İstatistiksel contingency (SCF) neye dayanır?",["Geçmiş uçuşlardaki sapma dağılımına","Kaptanın deneyimine","Yakıt fiyatına","TAF'taki olasılıklara"],0,"Ör. uçuşların %99'unu karşılayacak değer."],
 ["Decision point prosedürünün faydası nedir?",["Contingency'nin yalnız kalan yol için hesaplanmasıyla tasarruf","Alternat gereksinimini kaldırması","FRF'yi azaltması","Ekip sayısını düşürmesi"],0,"Planlanan noktada yakıt yeterliyse varışa devam edilir."],
 ["İzole meydana planlamada alternat ve FRF yerine ne taşınır?",["Varış üzerinde belirli süre (tipik 2 saat) yakıt","Yalnız %10 contingency","İkinci bir trip fuel","Ek yük kapasitesi"],0,"Türbinli uçaklar için tipik 2 saat normal seyir tüketimi, FRF dahil."]]);
QS('5.5',[
 ["Ceza oranı %3,5/saat, uçuş 2 saat. Tankering için kalkış/varış fiyat oranı en fazla ne olmalı?",["0,93","0,97","0,85","1,07"],0,"1 − 0,035 × 2 = 0,93."],
 ["2 saatlik uçuşta 4.000 kg tankering yaklaşık kaç kg ek yakıt yakar (%3,5/saat)?",["140 kg","280 kg","420 kg","70 kg"],1,"4.000 × 0,035 × 2 = 280 kg."],
 ["ReFuelEU kapsamında AB meydanından kalkan operatörlere getirilen kural nedir?",["Yıllık yakıt ihtiyacının en az %90'ını o meydandan almak","Hiç tankering yapmamak","Yalnız SAF kullanmak","Tüm yakıtı varışta almak"],0,"Çevresel nedenli tankeringi sınırlar."],
 ["1 kg yanan jet yakıtı yaklaşık ne kadar CO₂ üretir?",["1 kg","3,16 kg","0,8 kg","10 kg"],1,"Yaklaşık 3,16 kg."],
 ["Tankering kârlı görünse bile hangi durum onu engelleyebilir?",["Artan LW'nin MLW'yi veya iniş performansını aşması","Yolcunun az olması","Gündüz uçuş olması","ATC slotunun olmaması"],0,"Fazla yakıt iniş ağırlığını artırır."]]);
QS('5.6',[
 ["ETOPS onayı olmayan iki motorlu A sınıfı uçak rota boyunca uygun meydandan ne kadar uzak olabilir?",["Tek motorla 60 dk","İki motorla 60 dk","120 dk","180 dk"],0,"CAT.OP.MPA.140."],
 ["ETOPS kritik noktası (CP) nedir?",["İki ERA'ya eşit sürede olunan nokta","Rotanın orta noktası","Tırmanışın bittiği nokta","Yakıtın yarıya indiği nokta"],0,"Kritik yakıt senaryosu bu noktaya göre hesaplanır."],
 ["Dekompresyonda yüksek arazi üzerinde neden kaçış rotası gerekir?",["Uçak hızla ~10.000 ft'e inmeli; arazi buna izin vermeyebilir ve oksijen süresi sınırlıdır","ATC bunu her zaman ister","Yakıt tasarrufu için","Motor soğutması için"],0,"Escape route oksijen süresi ve arazi yüksekliğine göre tanımlanır."],
 ["Drift-down'da net uçuş yolu araziyi nasıl aşmalıdır?",["Yeterli dikey marjla (ör. 2.000 ft)","Sıfır marjla","Yalnız yatay marjla","Arazinin altından vadilerle"],0,"CAT.POL.A.210/215."],
 ["Hangi MEL kalemi ETOPS'u tipik olarak kısıtlar?",["APU","Kabin eğlence sistemi","Galley fırını","Okuma lambası"],0,"APU ETOPS'ta yedek güç kaynağıdır."]]);
QS('6.1',[
 ["Flight watch'ta yakıt kontrolü nasıl yapılır?",["Gerçek FOB, OFP'deki planlanan kalan yakıtla karşılaştırılır","Yalnız inişte kontrol edilir","Kaptan sorarsa yapılır","Yakıt fiyatı izlenir"],0,"Eğilim varışta ne bırakacağını gösterir."],
 ["Uçak dört noktada üst üste planın 150–200 kg altında. Ne yapmalı?",["Eğilimi varışa taşıyıp alternat ve FRF'nin korunup korunmadığını hesaplamak ve ekiple paylaşmak","Beklemek; inişe kadar düzelir","Hemen divert emri vermek","Yalnız raporlamak"],0,"Dispeçer eğilimi yorumlar ve seçenekleri hazırlar."],
 ["Proaktif bilgi vermeye örnek hangisidir?",["Ekip sormadan 'varışta sis başladı, alternatları izliyorum' demek","Ekip sorunca METAR göndermek","Uçuş sonrası rapor yazmak","OFP'yi yeniden basmak"],0,"Kararın sakin anda verilmesini sağlar."],
 ["TAF AMD uçuş takibinde neden kritiktir?",["Yayın sonrası değişen koşulları içerir","Daha uzun geçerlidir","Yalnız alternatlar içindir","Rüzgârı gerçek kuzeye göre verir"],0,"Değiştirilmiş tahmin."],
 ["ACARS üzerinden tipik olarak hangisi gelmez?",["OOOI zamanları","Pozisyon raporu","Ekibin kalp atış hızı","Serbest metin mesajı"],2,"ACARS operasyonel veri ve mesaj taşır."]]);
QS('6.2',[
 ["Bingo fuel nasıl tanımlanır?",["Alternate fuel + final reserve","Trip + contingency","FRF + 10 dk","Alternate fuel + contingency"],0,"Alternata gidip FRF ile inmek için gereken yakıt."],
 ["FOB 3.600 kg, bingo 2.700 kg, bekleme 40 kg/dk. Azami bekleme süresi?",["18 dk","22 dk","25 dk","30 dk"],1,"900 / 40 = 22,5 → 22 dk."],
 ["'MINIMUM FUEL' bildirimi ne anlatır?",["Acil durum ilanıdır","Ek gecikme FRF altında inişe yol açabilir; öncelik henüz istenmez","Yakıt bitmek üzeredir","Uçak divert ediyor"],1,"Uyarı niteliğindedir."],
 ["Uçuş sırasında daha uzak bir alternata geçmek bekleme süresini nasıl etkiler?",["Uzatır","Kısaltır","Etkilemez","Yalnız FRF'yi değiştirir"],1,"Bingo artar; bekleme payı azalır."],
 ["'Birazdan yaklaşma gelir' diye bingo'yu geçmek hangi yanlılığın örneğidir?",["Plan continuation bias","Çapa etkisi","Otomasyon yanlılığı","Normalleşme"],0,"MAYDAY FUEL'a giden yol."]]);
QS('6.3',[
 ["Uçuştaki divert kararında son söz kimindir?",["Dispeçerin","Kaptanın","Duty manager'ın","ATC'nin"],1,"Dispeçer seçenekleri karşılaştırılabilir biçimde sunar."],
 ["Uçuş sırasında bir alternat hangi minimalara göre değerlendirilir?",["Planlama minimaları","Operasyon minimaları","Kalkış minimaları","Şirket tercihine göre"],1,"Planlamada elenen meydan uçuşta kullanılabilir hale gelebilir."],
 ["Bir divert hangi masaları harekete geçirir?",["Yalnız dispatch","İstasyon, crew control, MCC ve network","Yalnız MCC","Yalnız satış"],1,"IROPS tüm OCC'yi ilgilendirir."],
 ["Erken karar vermenin insan faktörleri açısından faydası nedir?",["Daha fazla seçenek ve daha az stres","Daha az bilgiye ihtiyaç","Kaptanın onayına gerek kalmaması","Yakıt tüketiminin sıfırlanması"],0,"Sıkışınca seçenekler daralır."],
 ["Divert seçeneklerini sunarken her aday için hangisi mutlaka verilmelidir?",["Bingo ve bekleme süresi","Meydan restoranları","Yakıt fiyatı","Otel indirimleri"],0,"Yakıt karşılaştırması kararın çekirdeğidir."]]);
QS('6.4',[
 ["OFP navigasyon logundaki 'FUEL REM' neyi gösterir?",["O noktada kalması planlanan yakıt","O segmentte yakılan yakıt","Tank kapasitesi","Toplam blok yakıtı"],0,"Ekip gerçek değerle karşılaştırır."],
 ["OFP başlığında yanlış tescil neden kritiktir?",["Yanlış DOW, performans ve MEL listesi demektir","Yalnız görsel bir hatadır","ATC planı reddeder","Bilet sistemini etkiler"],0,"Tescile özgü veriler plana yanlış yansır."],
 ["Sabit bir okuma sırası kullanmanın amacı nedir?",["Gözden kaçırmayı azaltmak","Mevzuat zorunluluğu","Kaptanın isteği","Yazılım lisansı"],0,"Standart tarama düzeni insan faktörleri ilkesidir."],
 ["Alternat fuel yanlış alternata göre hesaplanmışsa ne olur?",["Rezerv yanlış olur; plan geçersizdir","Önemsizdir","Yalnız ETA değişir","Kaptan kalkışta düzeltir"],0,"Alternat yakıtı seçili alternata göre olmalı."],
 ["OFP'de ETA ile neyin uyumu kontrol edilmelidir?",["Meydan açılış saatleri ve ekip FTL'i","Yolcu yemek menüsü","Kargo fiyatları","Bilet satış saatleri"],0,"Varış meydanı kapalı olabilir veya FDP aşılabilir."]]);
QS('7.1',[
 ["Endsley modelinde 'anlama' düzeyine örnek hangisidir?",["SPECI'de FG olduğunu görmek","FG'nin LVP ve kapasite düşüşü demek olduğunu kavramak","90 dk sonra 30 dk bekleme olacağını tahmin etmek","Ekibe ACARS göndermek"],1,"1 algı, 2 anlama, 3 öngörü."],
 ["Dispeçerlik hatalarının büyük kısmı hangi düzeyde oluşur?",["Algı","Anlama","Karar","Eylem"],0,"Bilgi oradaydı ama fark edilmedi."],
 ["DODAR'daki 'A' neyi ifade eder?",["Analyse","Assign","Act","Alert"],1,"Diagnose, Options, Decide, Assign, Review."],
 ["T-DODAR'daki 'T' neyi ekler?",["Time: ne kadar zamanım var?","Team","Threat","Training"],0,"Zaman baskısının değerlendirilmesi."],
 ["FOR-DEC modelinde 'R' neyi ifade eder?",["Risks & benefits","Review","Report","Resources"],0,"Facts, Options, Risks & benefits, Decision, Execution, Check."]]);
QS('7.2',[
 ["'TAF hâlâ 8.000 m diyor' deyip SPECI'deki sisi küçümsemek hangi yanlılıktır?",["Doğrulama yanlılığı","Çapa etkisi","Otomasyon yanlılığı","Normalleşme"],0,"Mevcut kararı destekleyen bilgiye tutunmak."],
 ["Planlama sisteminin çıktısını sorgulamamak hangi yanlılıktır?",["Otomasyon yanlılığı","Plan continuation","Doğrulama yanlılığı","Erişilebilirlik"],0,"Automation bias."],
 ["Reason'ın modeline göre kazalar nasıl oluşur?",["Savunma katmanlarındaki zayıflıkların aynı anda hizalanmasıyla","Tek bir kişinin hatasıyla","Yalnızca teknik arızayla","Şans eseri"],0,"İsviçre peyniri modeli."],
 ["DRM eğitimini tanımlayan FAA belgesi hangisidir?",["AC 121-32","Part 65","Annex 6","Doc 9284"],0,"Dispatch Resource Management advisory circular."],
 ["'Hep böyle yapıyoruz' ile risklerin görünmez olması neyin örneğidir?",["Sapmanın normalleşmesi","Çapa etkisi","Algı hatası","Yorgunluk"],0,"Normalization of deviance."]]);
QS('7.3',[
 ["TEM modelinde 'yoğun NOTAM listesi' neye örnektir?",["Tehdit","Hata","İstenmeyen durum","İhlal"],0,"Dispeçerin kontrolü dışında karmaşıklık artıran olay."],
 ["Yetersiz rezervle kalkmış bir uçak TEM'de neyi temsil eder?",["İstenmeyen durum","Tehdit","Hata","Normal operasyon"],0,"Yönetilmeyen hatanın sonucu."],
 ["Vardiya devrinde en çok ne kaybolma riski taşır?",["Açık kararlar ve gelişen durumlara dair bilgi","Bilgisayar şifreleri","Kahve sırası","Maaş bilgisi"],0,"Durum farkındalığı devredilmelidir."],
 ["Yorgunken hesap kontrolü için önerilen yöntem hangisidir?",["Aynı hesabı farklı bir yoldan yeniden yapmak","Hesabı atlamak","Aynı adımları hızla tekrarlamak","Kaptana bırakmak"],0,"Bağımsız kontrol hatayı yakalar."],
 ["WOCL'a denk gelen gece vardiyasında ne beklenir?",["Dikkat ve karar kalitesinde düşüş","Daha yüksek dikkat","Daha az hata","Değişiklik yok"],0,"02:00–05:59 sirkadiyen düşüş."]]);
