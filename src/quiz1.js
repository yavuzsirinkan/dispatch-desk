/* ================= SORU BANKASI 1 — Modül 1–4 =================
   Biçim: [soru, [şıklar], doğru indeks, açıklama]. Şıklar gösterimde karıştırılır. */
const QB={};const QS=(id,a)=>{QB[id]=a;};
QS('1.1',[
 ["EASA sisteminde uçuşu başlatma ve sürdürme konusunda son söz kimdedir?",["Dispeçerde","Kaptanda","Duty manager'da","Hava trafik kontrolde"],1,"EASA'da dispeçer kaptanın kararını bilgiyle destekler; son söz kaptandadır."],
 ["FAA Part 121 yurt içi tarifeli seferlerde release için hangisi doğrudur?",["Yalnız kaptan imzalar","Kaptan ve dispeçer ortak sorumludur","Yalnız dispeçer imzalar","Load control imzalar"],1,"ABD'de kaptan ve lisanslı dispeçer ortak sorumludur; dispeçer imzalamazsa uçuş kalkamaz."],
 ["Bir uçağın MEL ertelemesi ve arıza çözümü OCC'de hangi masanın işidir?",["Crew Control","Load Control","MCC","Network Control"],2,"Maintenance Control Centre teknik durumu yönetir."],
 ["Operasyonel kontrolün tanımına en yakın ifade hangisidir?",["Uçuşun başlatılması, devamı ve yönünün değiştirilmesi üzerinde yetki kullanımı","Uçağın bakım programının hazırlanması ve takibi","Yolcu ve kargo satışının planlanması ve fiyatlandırılması","Hava trafik akışının sektörler arasında dengelenmesi"],0,"Operasyonel kontrol operatörün yetkisidir; dispeçer onu uçuş başına yürütür."],
 ["Dispeçerin değerini en iyi anlatan ifade hangisi?",["OFP'yi en hızlı basan kişi olması","Planlama sisteminin bilmediğini fark edip plana yansıtması","Yakıtı her zaman en düşük tutması","Kaptanın yerine karar vermesi"],1,"Sistem hesaplar; kapanan ILS, yetkisiz meydan, yakalanmamış sis gibi şeyleri dispeçer görür."]]);
QS('1.2',[
 ["Blok süresi hangi iki zaman arasıdır?",["OFF → ON","OUT → IN","OUT → ON","OFF → IN"],1,"Blok süresi park yerinden ayrılıştan (OUT) park yerine varışa (IN) kadardır."],
 ["Uçuş süresi (flight time, OOOI anlamında) hangisidir?",["OUT → IN","OFF → ON","OUT → OFF","ON → IN"],1,"Kalkıştan (OFF) inişe (ON) kadar."],
 ["Avrupa'da ATC uçuş planı tipik olarak ne zaman gönderilir?",["EOBT'den 10 dakika önce","EOBT'den yaklaşık 3 saat önce","Kalkıştan sonra","Bir hafta önce"],1,"IFPS'e genellikle EOBT−3 saat civarında gönderilir; slot (CTOT) bu aşamada gelebilir."],
 ["Bir tescilin sürekli planlanandan %2 fazla yakması planlamaya nasıl yansıtılır?",["Contingency kaldırılarak","Performance factor ile","Alternat değiştirilerek","Discretionary fuel ile"],1,"Sistematik sapmalar tescile özgü performance factor olarak planlamaya geri beslenir."],
 ["OOOI zamanları genellikle nasıl elde edilir?",["Ekibin telefonla bildirmesiyle","ACARS ile otomatik","ATC kayıtlarından ertesi gün","Yer hizmetleri formundan"],1,"Kapı, fren ve iniş takımı sensörleri ACARS üzerinden otomatik bildirir."]]);
QS('1.3',[
 ["NOTAM'da '2611150600' hangi zamanı gösterir?",["15 Kasım 2026, 06:00Z","26 Kasım 2015, 06:00Z","11 Haziran 2026, 15:06Z","15 Kasım 2026, 06:00 yerel"],0,"YYMMDDhhmm: 26-11-15 06:00 UTC."],
 ["0640Z İstanbul yerel saatiyle kaçtır?",["03:40","06:40","09:40","10:40"],2,"İstanbul UTC+3 → 09:40."],
 ["2.000 L Jet A-1, 0,80 kg/L yoğunlukta yaklaşık kaç kg'dır?",["1.600 kg","2.500 kg","2.000 kg","4.400 kg"],0,"2.000 × 0,80 = 1.600 kg."],
 ["Geçiş irtifasının üstünde altimetre hangi ayara getirilir?",["QNH","QFE","1013,25 hPa (standart)","Meydan rakımı"],2,"Standart ayarla irtifa uçuş seviyesi (FL) olarak okunur."],
 ["Batı yönlü (manyetik rota 270°) bir uçuş RVSM'de hangi seviyeyi kullanabilir?",["FL330","FL350","FL340","FL370"],2,"Batı yönlü çift binler: FL300, 320, 340…"]]);
QS('1.4',[
 ["Yer hızını (GS) belirleyen nedir?",["IAS ve irtifa","TAS ve rüzgâr bileşeni","Mach ve sıcaklık","IAS ve rüzgâr yönü"],1,"GS = TAS ± rüzgâr bileşeni; süreyi ve yakıtı belirler."],
 ["Ses hızı hangi değişkene bağlıdır?",["Basınca","Yalnızca sıcaklığa","Yoğunluk ve neme","İrtifa ve rüzgâra"],1,"a ≈ 38,97 × √T(K); yalnızca sıcaklık."],
 ["Rüzgâr pist ile 60° açı yapıyor, 20 kt. Yan bileşen yaklaşık kaçtır?",["10 kt","14 kt","17 kt","20 kt"],2,"20 × sin 60° ≈ 17 kt."],
 ["FL300'de ISA sıcaklığı yaklaşık kaçtır?",["−30°C","−44°C","−56,5°C","−15°C"],1,"15 − 1,98 × 30 ≈ −44,4°C."],
 ["METAR rüzgârı hangi kuzeye göre verilir?",["Manyetik","Gerçek","Grid","Pistin yönüne göre"],1,"METAR/TAF gerçek; ATIS ve kule rüzgârı manyetiktir."]]);
QS('1.5',[
 ["Telsizde '9' rakamı nasıl telaffuz edilir?",["Nine","Niner","Nain","Nueve"],1,"ICAO: niner."],
 ["'NOTOC' neyi ifade eder?",["Kaptana tehlikeli madde ve özel yük bildirimi","NOTAM özetinin kaptana verilmesi","Teknik kayıt defterindeki açık kalemler","Ekip görev listesinin değişikliği"],0,"Notification to Captain."],
 ["'U/S' kısaltması ne demektir?",["Kullanılabilir","Arızalı, hizmet dışı","Ertelenmiş kalem","Güncellenmiş"],1,"Unserviceable."],
 ["'CTOT' neyi gösterir?",["Hesaplanmış kalkış zamanı (slot)","Kaptanın tahmini kalkış zamanı","Kontrol kulesinin açılış saati","Kargo kapanış saati"],0,"Calculated Take-Off Time."],
 ["'G' harfi fonetik alfabede nasıl söylenir?",["George","Golf","Gamma","Germany"],1,"ICAO: Golf."]]);
QS('2.1',[
 ["DOW'a hangisi dahildir?",["Yolcular","Ekip ve catering","Trip fuel","Kargo"],1,"DOW = BEM + ekip + catering + kabin ekipmanı; yakıt ve yük hariç."],
 ["MZFW'nin var olma nedeni nedir?",["Kanattaki yakıtın kök yükünü hafifletmesi; yakıtsız durumda kanat kökünün korunması","İniş takımının darbe yükünün sınırlanması","Kalkış performansının pist uzunluğuna göre sınırlanması","Kabin basınç farkının yapısal sınırı"],0,"Bending relief; yakıtsız uçakta gövde yükü kanat köküne binen yükü belirler."],
 ["CG öne kaydıkça ne olur?",["Stabilite azalır, yakıt tüketimi düşer","Stabilite artar, trim sürüklemesi ve yakıt tüketimi artar","Stall hızı düşer","Değişiklik olmaz"],1,"Kuyruk daha fazla aşağı kuvvet üretir; sürükleme artar."],
 ["ZFW 62.000, MZFW 64.300; TOW 76.500, MTOW 79.000; LW 70.100, MLW 67.400. Durum nedir?",["Underload 2.300 kg","Underload 2.500 kg","MLW 2.700 kg aşılmış","Tüm limitler uygun"],2,"LW 70.100 > MLW 67.400: 2.700 kg aşım; yakıt veya yük azaltılmalı."],
 ["Kısa sektörlerde en sık sınırlayan ağırlık hangisidir?",["MZFW","MLW","MTOW","DOW"],1,"Trip yakıtı az olduğundan LW, TOW'a yakın kalır; MLW sınırlar."]]);
QS('2.2',[
 ["MEL ile MMEL arasındaki ilişki nedir?",["MEL, MMEL'den daha gevşek olabilir","MEL operatörce MMEL'den türetilir ve ondan gevşek olamaz","İkisi aynı belgedir","MMEL operatöre özgüdür"],1,"ORO.MLR.105."],
 ["MEL kategori C kalemin erteleme süresi kaç gündür?",["3","10","120","Kalemde belirtilen"],1,"A: belirtilen, B: 3, C: 10, D: 120 gün."],
 ["'(O)' işaretli bir MEL kalemi kimi doğrudan bağlar?",["Yalnızca bakım teknisyenini","Ekibi ve dispeçeri (operasyonel kısıt)","Yer hizmetlerini","Satış birimini"],1,"(O) operasyonel prosedür; (M) bakım prosedürü."],
 ["Bir pack arızasının tipik operasyonel etkisi nedir?",["Varışta GPU gereksinimi","İrtifa limiti ve artan yakıt","Islak pistte iniş cezası","Tank kapasitesinin azalması"],1,"Tek pack ile azami seviye sınırlanır."],
 ["CDL neyi kapsar?",["Eksik ikincil dış parçaları ve performans cezalarını","Kabin içi eğlence sistemlerini","Ekip eksikliklerini","Yazılım sürümlerini"],0,"Configuration Deviation List: eksik panel, fairing vb.; genelde sürükleme veya ağırlık cezası."]]);
QS('2.3',[
 ["Ağır bir uçağın seyir yakıt akışı neden yüksektir?",["Daha fazla kaldırma, dolayısıyla daha fazla sürükleme gerekir","Motorlar ağır uçakta daha soğuk çalışır","Ağırlık TAS'ı otomatik olarak düşürür","Yakıt yoğunluğu ağırlıkla artar"],0,"Kaldırma ihtiyacı arttıkça indüklenmiş sürükleme artar."],
 ["Cost Index 0 neyi hedefler?",["En kısa süreyi","En az yakıtı","En düşük ATC ücretini","En yüksek irtifayı"],1,"CI = zaman maliyeti / yakıt maliyeti; 0 yalnız yakıtı önemser."],
 ["LRC'nin MRC'ye göre özelliği nedir?",["Daha az yakıt, daha yavaş","Menzil verimliliğinin ~%99'u, belirgin şekilde daha hızlı","Her zaman en yüksek irtifada uçulur","Yalnız ETOPS'ta kullanılır"],1,"Long Range Cruise küçük yakıt bedeliyle hız kazandırır."],
 ["Uzun uçuşlarda step climb neden yapılır?",["ATC her zaman ister","Yakıt yandıkça optimum irtifa yükselir","Türbülanstan kaçmak için","Kabin basıncı için"],1,"Hafifleyen uçağın optimum irtifası artar."],
 ["Yakıt hesabının iteratif olmasının nedeni nedir?",["Yakıt da ağırlıktır; eklenen yakıt trip fuel'ı artırır","Rüzgâr verisi saatte bir değişir","Planlama yazılımı yavaştır","ATC seviyeyi sonradan verir"],0,"Ağırlık-yakıt döngüsü birkaç tekrarla yakınsar."]]);
QS('2.4',[
 ["APU arızalı bir uçak için varış meydanında ne gerekir?",["İkinci bir alternat","GPU ve hava start ünitesi","Daha uzun pist","Ek kabin ekibi"],1,"APU yerde elektrik ve çalıştırma havası sağlar."],
 ["Anti-ice sistemi açıkken yakıt tüketimi nasıl etkilenir?",["Azalır","Artar","Değişmez","Yalnız inişte artar"],1,"Bleed havası ve elektrik yükü verimi düşürür."],
 ["Normal operasyonda kabin irtifası yaklaşık hangi değerin altında tutulur?",["2.000 ft","8.000 ft","14.000 ft","25.000 ft"],1,"Tipik tasarım: azami ~8.000 ft."],
 ["Merkez tank pompalarının arızası dispeçere ne anlatır?",["Kullanılabilir yakıt ve tank kapasitesi azalabilir","Uçuş yalnız gündüz yapılabilir","Ekip sayısı artırılmalıdır","Seyir hızı sınırlanır"],0,"Merkez tank yakıtı kullanılamayabilir; blok yakıt kapasitesi düşer."],
 ["Anti-skid arızasının en önemli planlama etkisi nedir?",["Kalkış ve iniş mesafesinde büyük artış, ağırlık limiti","Seyir irtifasının sınırlanması","Telsiz haberleşmesinin kısıtlanması","APU kullanımının yasaklanması"],0,"Frenleme etkinliği düşer; performans limitli ağırlıklar azalır."]]);
QS('2.5',[
 ["TODA nasıl tanımlanır?",["TORA + stopway","TORA + clearway","LDA + clearway","ASDA + stopway"],1,"Take-Off Distance Available = TORA + clearway."],
 ["V1 nedir?",["Burun kaldırma hızı","Kalkıştan vazgeçme için ilk aksiyonun alınabileceği azami hız","35 ft'teki asgari hız","Flap açma hızı"],1,"Karar hızı."],
 ["Yüksek rakım ve yüksek sıcaklık kalkış ağırlığına nasıl etki eder?",["Artırır","Azaltır","Etkilemez","Yalnız MLW'yi etkiler"],1,"Yoğunluk irtifası artar; itki ve kaldırma düşer."],
 ["Islak pistte (turbojet) planlama iniş mesafesi kuru değere göre nasıl değişir?",["%15 artar","%30 azalır","Değişmez","%5 artar"],0,"Kuru gereken mesafenin %115'i."],
 ["Kuyruk rüzgârı kalkış performansını nasıl etkiler?",["İyileştirir","Kalkış mesafesini uzatır, RTOW'u düşürür","Yalnız tırmanışı etkiler","Etkisizdir"],1,"Yer hızı daha yüksek olduğundan mesafe uzar."]]);
QS('2.6',[
 ["İndeks yönteminin pratik avantajı nedir?",["İndekslerin toplanabilmesi","Kaptan imzası gerektirmemesi","Yakıt tasarrufu sağlaması","CG zarfını genişletmesi"],0,"Moment hesabı toplamaya indirgenir."],
 ["Loadsheet'i kim kabul edip imzalar?",["Dispeçer","Kaptan","Load controller","İstasyon şefi"],1,"Kaptan kabul eder."],
 ["Son dakika değişikliği LMC limitini aşarsa ne yapılır?",["El ile not düşülür","Yeni loadsheet hazırlanır","Uçuş iptal edilir","Dispeçer onaylar"],1,"Limit aşımında yeni loadsheet gerekir."],
 ["CG hesabında hangi iki nokta zarf içinde kontrol edilir?",["ZFW ve TOW","DOW ve LW","BEM ve ZFW","TOW ve MTOW"],0,"Yakıt yanarken CG yolu da zarf içinde kalmalıdır."],
 ["Kesin ZFW tahmini değerden 1.200 kg fazla geldi. Dispeçer ne yapmalı?",["Hiçbir şey; fark küçüktür","Trip fuel ve limitleri yeniden kontrol etmeli","Yalnız kaptanı bilgilendirmeli","Alternatı değiştirmeli"],1,"Ağırlık değişimi trip fuel'ı ve LW/TOW marjlarını değiştirir."]]);
QS('3.1',[
 ["METAR'da tavan (ceiling) nasıl belirlenir?",["En alçak FEW katmanı","BKN veya OVC olan en alçak katman (ya da VV)","En yüksek bulut katmanı","Görüş değerinden"],1,"FEW ve SCT tavan sayılmaz."],
 ["'R26R/P1500N' ne anlama gelir?",["26R RVR 1500 m'den fazla, değişim yok","26R RVR 1500 m, azalıyor","26R kapalı, 1500'de açılacak","26R sürtünme 1500"],0,"P = more than, N = no change."],
 ["FG ile BR arasındaki fark nedir?",["FG görüşü 1.000 m altında, BR 1.000–5.000 m arası","FG yağmurlu sistir, BR kuru sistir","FG gece, BR gündüz kullanılır","İkisi aynıdır"],0,"Sis 1.000 m altı; pus 1.000–5.000 m."],
 ["CAVOK hangi koşulu içermez?",["Görüş ≥ 10 km","5.000 ft altında bulut yok","CB/TCU yok","Rüzgâr 10 kt altında"],3,"CAVOK rüzgâr hakkında bir şey söylemez."],
 ["Sabah saatinde sıcaklık 4°C, çiy noktası 3°C, rüzgâr sakin. Ne beklenir?",["Oraj","Sis riski","Kuvvetli rüzgâr","Kar fırtınası"],1,"Spread 1°C ve sakin rüzgâr: sis riski yüksek."]]);
QS('3.2',[
 ["Planlamada varış ve alternat için hangi zaman penceresi değerlendirilir?",["ETA ± 30 dk","ETA − 1 sa → ETA + 1 sa","Kalkıştan varışa kadar","ETA + 2 sa"],1,"ETA ± 1 saat."],
 ["BECMG ile bildirilen kötüleşme ne zamandan itibaren geçerli sayılır?",["Aralığın başından","Aralığın sonundan","Aralığın ortasından","TAF yayın saatinden"],0,"Kötüleşme muhafazakâr olarak erken sayılır."],
 ["TEMPO grubunu tanımlayan özellik hangisidir?",["Kalıcı geçiş","Her biri 1 saatten kısa, toplamda sürenin yarısından az dalgalanma","Tamamen yeni koşullar","%30 olasılık"],1,"FM yeni koşullar, BECMG kalıcı geçiştir."],
 ["'FM151030' ne anlatır?",["15'i 10:30'dan itibaren tamamen yeni koşullar","15:10'dan 30 dakika boyunca geçici değişim","Tahmin 151030'da yayınlandı","%15 olasılıkla değişim"],0,"FM: from."],
 ["TEMPO TSRA grubu planlamada nasıl değerlendirilebilir?",["Her koşulda esas alınır","Oraj ve sağanak kaynaklı geçici kötüleşmeler belirli koşullarda göz ardı edilebilir","Hiçbir zaman okunmaz","Yalnız gece esas alınır"],1,"AMC izin verir; uçuş içinde yine izlenir."]]);
QS('3.3',[
 ["Jet akımı kuzey yarımkürede genellikle hangi yöne eser?",["Doğudan batıya","Batıdan doğuya","Kuzeyden güneye","Mevsime göre tersine döner"],1,"Batılı rüzgâr şeritleridir."],
 ["Kışın jet akımı nasıl davranır?",["Kuzeye çekilip zayıflar","Güneye iner ve güçlenir","Tamamen kaybolur","Alçak seviyeye iner"],1,"Sıcaklık farkı arttığından güçlenir."],
 ["Açık hava türbülansı (CAT) en çok nerede görülür?",["Jet akımının kenarlarında, kuvvetli rüzgâr kesmesi olan bölgelerde","Kümülonimbüs bulutlarının içinde","Deniz üzerinde alçak irtifada","Sis tabakasının üstünde"],0,"Bulutsuzdur, radarla görülmez."],
 ["Kuzey Atlantik izleri (NAT tracks) neden her gün yeniden çizilir?",["Jet akımının konumu değiştiği için","Ekip saatleri değiştiği için","Hava sahası ücretleri değiştiği için","ATC personeli değiştiği için"],0,"İzler o günkü rüzgâr alanına göre optimize edilir."],
 ["ISA'dan çok sıcak bir günde ağır bir uçak için ne olabilir?",["İlk seyir seviyesi daha düşük alınmak zorunda kalabilir","Daha yükseğe daha erken çıkar","Yakıt tüketimi kesin azalır","Mach sınırı kalkar"],0,"İtki düşer; optimum irtifaya geç ulaşılır."]]);
QS('3.4',[
 ["SIGMET'te 'EMBD TS' neden ciddidir?",["Oraj bulut içine gömülü olduğundan görsel olarak kaçınmak zordur","Oraj yalnız gece gelişir","Oraj tepesi her zaman FL200 altındadır","Bölge hava sahasına kapalıdır"],0,"Gömülü CB'ler başka bulutların içinde saklanır."],
 ["Buzlanma en çok hangi sıcaklık aralığında beklenir?",["+10 ile +20°C","0 ile yaklaşık −20°C","−40 ile −60°C","Sıcaklıktan bağımsızdır"],1,"Aşırı soğumuş su damlacıkları bu aralıkta yoğundur."],
 ["Oraj ve türbülans SIGMET'leri genellikle en fazla ne kadar geçerlidir?",["1 saat","4 saat","12 saat","24 saat"],1,"Volkanik kül ve tropikal siklon için daha uzun olabilir."],
 ["Rota tepesi FL380 olan EMBD TS alanından geçiyor ve uçak FL370'te. Hangisi geçerli bir seçenek değildir?",["Rotayı değiştirmek","Sapma için extra fuel koymak","Alanın üstünden geçmek","Seviyeyi düşürüp alanı çevrelemek"],2,"Tepeler FL380; A320 için üstünden aşmak mümkün değil."],
 ["Volkanik kül için tahminleri kim yayınlar?",["VAAC","WAFC","NOTAM ofisi","Eurocontrol NM"],0,"Volcanic Ash Advisory Centre."]]);
QS('3.5',[
 ["CAT II operasyonda tipik karar yüksekliği ve RVR nedir?",["200 ft / 550 m","100 ft / 300 m","50 ft / 75 m","250 ft / 800 m"],1,"CAT II: DH 100 ft, RVR ≥ 300 m."],
 ["CAT II/III için hangi üçlünün birlikte yetkili olması gerekir?",["Uçak, ekip, meydan","Uçak, dispeçer, ATC","Ekip, MCC, istasyon","Meydan, NOTAM, TAF"],0,"Biri eksikse operasyon yapılamaz."],
 ["LVP'nin dispeçer için en doğrudan sonucu nedir?",["Kapasite düşüşü, bekleme ve yakıt sorunu","Ekip değişikliği","Kargo kısıtlaması","Bilet fiyatı değişimi"],0,"Varış kapasitesi azalır; holding beklenir."],
 ["GRF'de RWYCC 5 neyi gösterir?",["Kuru","Islak","Çok kaygan","Kar kaplı"],1,"6 kuru, 5 ıslak … 0 çok kaygan."],
 ["Bir meydanda ILS'in CAT I'e düşürülmesi sisli bir sabahta neye yol açabilir?",["Meydan o sabah kullanılamaz hale gelebilir","Kapasite artar","Yakıt ihtiyacı azalır","Kalkış pisti değişmez"],0,"RVR CAT I minimalarının altındaysa iniş yapılamaz."]]);
QS('3.6',[
 ["Kuzey yarımkürede yüksek basınç etrafında rüzgâr hangi yönde döner?",["Saat yönünde","Saat yönünün tersine","Dönmez","Rüzgâr hızına göre değişir"],0,"Antisiklonlar saat yönünde döner."],
 ["Sıcak cephenin tipik etkisi hangisidir?",["Kısa ve şiddetli sağanaklar","Geniş alanda tabakalı bulut, uzun yağış, alçak tavan","Ani açılma ve kuvvetli hamleler","Kuru ve berrak hava"],1,"Sıcak hava yavaşça tırmanır."],
 ["Soğuk cephe geçtikten sonra genellikle ne olur?",["Açılma ve rüzgâr dönüşü","Saatlerce süren sis","Sıcaklık artışı","Uzun süren çisenti"],0,"Geçiş hızlıdır."],
 ["Oklüzyon nedir?",["Soğuk cephenin sıcak cepheye yetişmesi","İki yüksek basıncın birleşmesi","Jet akımının kopması","Deniz meltemi"],0,"İki cephenin özelliklerini birlikte taşır."],
 ["Kış gecesi, rüzgârsız, yüksek basınç altında hangi tehlike beklenir?",["Oraj","Radyasyon sisi","Kum fırtınası","Dolu"],1,"Yer soğur; nemli havada sis oluşur."]]);
QS('3.7',[
 ["Yüksek seviye SIGWX hangi aralığı kapsar?",["FL100–FL250","FL250–FL630","Yüzey–FL100","FL450–FL600"],1,"Orta seviye FL100–FL450 bölgesel yayınlanır."],
 ["SIGWX'te jet okunu kesen çift çizgiler (change bars) neyi gösterir?",["Tropopoz yüksekliğini","20 kt'lik hız değişimlerini","CB tepe seviyesini","Bulut tipini"],1,"Hız bayrak (50 kt) ve tüylerle (10 kt) okunur."],
 ["WAFS ürünlerini hangi merkezler yayınlar?",["Paris ve Roma","Londra ve Washington","Frankfurt ve Tokyo","Ankara ve Atina"],1,"WAFC London ve WAFC Washington."],
 ["'FRQ EMBD CB' rota planlamasında neden önemlidir?",["Seyrek ve görülebilir oraj","Sık ve gömülü oraj; görsel kaçınma zordur","Yalnız alçak seviyede türbülans","Volkanik kül uyarısı"],1,"Ciddi sapma veya rota değişikliği gerektirir."],
 ["Kızılötesi uydu görüntüsünde parlak beyaz, çok soğuk bulut tepeleri neyi gösterir?",["Sis","Derin konveksiyon","Sirrus perdesi","Kar örtüsü"],1,"Soğuk tepe = yüksek bulut = derin konveksiyon."]]);
QS('4.1',[
 ["NOTAM numarasındaki 'NOTAMR' neyi belirtir?",["Yeni NOTAM","Önceki bir NOTAM'ı değiştiren NOTAM","İptal NOTAM'ı","Kalıcı NOTAM"],1,"N yeni, R değiştiren, C iptal eden."],
 ["Q satırındaki 'QICAS' neyi kodlar?",["ILS kullanılamaz","Pist kapalı","Taksi yolu ışıkları arızalı","Kısıtlı saha aktif"],0,"IC = ILS, AS = unserviceable."],
 ["FL150–FL250 arasında aktif bir askeri saha FL340'ta uçan bir uçak için nasıl değerlendirilir?",["Dikey olarak dokunmadığı için genelde ilgisizdir","Mutlaka rota değişikliği gerektirir","Alternatı geçersiz kılar","Taxi fuel'ı artırır"],0,"Mekân ve irtifa filtresi: rotaya ve seviyeye dokunmuyor."],
 ["NOTAM'da C) maddesinde 'EST' ne anlatır?",["Bitiş zamanı tahminidir","NOTAM kalıcıdır","Doğu yönlü uçuşları etkiler","Acil önemdedir"],0,"Estimated."],
 ["NOTAM yorgunluğunun en önemli riski nedir?",["Kritik bilginin uzun listede gözden kaçması","Yakıtın fazla planlanması","Ekip görev süresinin uzaması","Uçuş planının IFPS'te reddedilmesi"],0,"Pek çok olayda bilgi NOTAM'daydı ama fark edilmemişti."]]);
QS('4.2',[
 ["CTOT'un Avrupa'daki uygulama penceresi nedir?",["±2 dk","−5 / +10 dk","±15 dk","+30 dk"],1,"Uçuş bu aralıkta kalkmalıdır."],
 ["Bir slotu iyileştirmenin yollarından biri hangisidir?",["Regüle sektörden kaçan farklı bir rota veya seviyeyle yeniden dosyalamak","Ekip sayısını artırmak","Contingency fuel'ı azaltmak","Alternatı kaldırmak"],0,"Regülasyondan kaçınmak daha iyi bir slot sağlayabilir."],
 ["RAD neyi tanımlar?",["Hangi hava yolu segmentinin hangi seviyede ve trafik için kullanılabileceğini","Meydanların açılış saatlerini","Radar kapsama alanlarını","Yakıt fiyatlarını"],0,"Route Availability Document."],
 ["IFPS bir uçuş planını reddederse ne olur?",["Plan sisteme kabul edilmez; düzeltilip yeniden gönderilmelidir","Uçuş otomatik olarak slot alır","Kaptan kalkışta düzeltebilir","Plan yine de geçerlidir"],0,"Geçerli rota ve format şarttır."],
 ["EASA'nın CZIB yayınları neyle ilgilidir?",["Çatışma bölgeleri ve hava sahası riskleri","Yakıt kalitesi","Kabin güvenliği","Gürültü kısıtları"],0,"Conflict Zone Information Bulletin."]]);
QS('4.3',[
 ["ATC FPL ile OFP arasındaki temel fark nedir?",["FPL hava trafik hizmetlerine; OFP operatörün iç planlama belgesidir","FPL yakıt hesabını, OFP rotayı içerir","İkisi aynı belgedir","OFP ATC'ye gönderilir"],0,"OFP yakıt, ağırlık, hava ve NOTAM içerir."],
 ["Madde 15'teki 'N0456F300' ne demektir?",["TAS 456 kt, FL300","Mach 0,456, 30.000 m","GS 456 kt, 300 NM","Kuzey 45,6°, FL300"],0,"N = knot TAS, F = uçuş seviyesi."],
 ["FPL madde 19'daki 'E/0430' neyi bildirir?",["Yakıt dayanma süresi 4 saat 30 dk","Kalkış saati 04:30","EET 4:30","Ekip sayısı"],0,"Endurance."],
 ["'A20N/M' FPL'de neyi ifade eder?",["A320neo, orta iz türbülansı kategorisi","A320, askeri uçuş","Ağır kategori A220","Alternat 20 NM"],0,"Tip kodu / wake turbulence category."],
 ["Bir RNP yeteneği MEL'e girdiğinde FPL açısından ne yapılmalı?",["Madde 10 ve 18'deki ekipman ve PBN kodları güncellenmeli","Hiçbir şey; FPL değişmez","Yalnız kaptana söylenir","Uçuş VFR'ye çevrilir"],0,"Yanlış kodlar uygun olmayan rota ve yaklaşma atanmasına yol açar."]]);
