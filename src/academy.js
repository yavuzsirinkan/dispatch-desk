/* ================= AKADEMİ — müfredat ================= */
const LV={1:'Temel',2:'Orta',3:'İleri'};
const MODS=[
 {id:'m1',t:'Temeller',d:'Dispeçerin rolü, uçuşun yaşam döngüsü, havacılığın dili ve hız-rüzgâr ilişkisi.'},
 {id:'m2',t:'Uçak',d:'Ağırlık ve denge, MEL/CDL, yakıt tüketimini belirleyen faktörler.'},
 {id:'m3',t:'Meteoroloji',d:'METAR ve TAF okumaktan tehlikeli havaya, düşük görüş operasyonlarına kadar.'},
 {id:'m4',t:'Havacılık bilgisi',d:'NOTAM, hava sahası, ATFM slotları ve ICAO uçuş planı.'},
 {id:'m5',t:'Planlama ve yakıt',d:'Trip fuel hesabı, EASA yakıt politikası, alternat seçimi, tankering ve uzun menzil kısıtları.'},
 {id:'m6',t:'Uçuş takibi ve IROPS',d:'Flight watch, uçuş içi yakıt yönetimi ve divert kararı.'},
 {id:'m7',t:'İnsan faktörleri',d:'Durum farkındalığı, karar modelleri, bilişsel yanlılıklar ve DRM.'}
];
const L=[];
const lesson=(o)=>L.push(o);

/* ---------- MODÜL 1 ---------- */
lesson({id:'1.1',mod:'m1',lv:1,t:'Dispeçer ve operasyonel kontrol',min:8,step:0,body:`
<h3>Temel fikir</h3>
<p>Bir havayolunda uçuşlar tek tek pilotların inisiyatifine bırakılmaz. Operatörün bir <b>operasyonel kontrol</b> sistemi kurması zorunludur. Bu, her uçuşun başlatılması, sürdürülmesi ve gerekirse yönünün değiştirilmesi üzerinde yetki kullanılması demektir. Dispeçer (ICAO terimiyle <i>flight operations officer / flight dispatcher</i>) bu sistemin uçuş başına çalışan beynidir.</p>
<h3>OCC: Operasyon Kontrol Merkezi</h3>
<p>Dispeçer yalnız çalışmaz. Tipik bir OCC'de şu masalar bulunur:</p>
<ul><li><b>Duty / Ops Manager</b>: Vardiyanın genel sorumlusu; büyük kararlar burada verilir.</li>
<li><b>Flight Dispatch</b>: Uçuş planı, yakıt, alternat, release ve uçuş takibi.</li>
<li><b>Crew Control</b>: Ekip atamaları, görev süreleri, yedek ekipler.</li>
<li><b>MCC (Maintenance Control)</b>: Uçağın teknik durumu, MEL ertelemeleri, arıza çözümü.</li>
<li><b>Load Control</b>: Yükleme, ağırlık ve denge, loadsheet.</li>
<li><b>Ground Ops / Station Control</b>: Meydanlardaki yer hizmetleri, kapı, yakıt ikmali.</li>
<li><b>Network / Schedule Control</b>: Rötar ve iptallerin tüm ağa etkisi.</li></ul>
<h3>Sorumluluk modelleri</h3>
<p><b>FAA (ABD, Part 121)</b>: Yurt içi tarifeli seferlerde kaptan ile dispeçer, uçuşun ön planlamasından, gecikmesinden ve release'inden <b>ortaklaşa</b> sorumludur. Dispeçer FAA lisanslıdır (Part 65). Release'i imzalamazsa uçuş kalkamaz.</p>
<p><b>EASA (Avrupa)</b>: AB çapında bir dispeçer lisansı yoktur. Operatör, operasyonel kontrolü nasıl yaptığını Ops Manual'da tanımlar ve personelini kendi eğitim programıyla yetkilendirir. Uçuşu başlatma ve sürdürme konusunda son söz kaptandadır. Dispeçer, kaptanın kararını bilgiyle destekleyen uzmandır.</p>
<p><b>ICAO</b>: Annex 1 uçuş harekât uzmanı lisansını tanımlar. Eğitim rehberi uzun süre Doc 7192 Part D-3 idi; Aralık 2020'den beri yetkinlik temelli Doc 10106 kullanılır. Türkiye'de lisanslama SHGM tarafından yapılır.</p>
<h3>Bir dispeçer gün içinde ne yapar?</h3>
<ul><li>Uçuş planlarını hazırlar veya planlama sisteminin ürettiği planı denetler.</li><li>Hava durumu, NOTAM ve teknik durumu değerlendirir.</li><li>Yakıtı ve alternatları belirler, release eder ve ekibi brife eder.</li><li>Uçuşu takip eder, değişen koşullarda ekibe bilgi ve seçenek sunar.</li><li>Düzensiz operasyonlarda (IROPS) diğer masalarla koordinasyonu yürütür.</li></ul>
<h3>Sık yapılan hata</h3>
<p>Dispeçerliği "OFP basan kişi" olarak görmek. Planlama sistemleri hesaplar; dispeçerin değeri, sistemin bilmediğini bilmesindedir: kapanan bir ILS, ekibin yetkisi olmayan bir meydan ya da TAF'ın henüz yakalamadığı bir sis.</p>`,
quiz:[{q:'EASA sisteminde uçuşu başlatıp başlatmama konusunda son söz kimdedir?',opts:['Dispeçer','Kaptan','Duty manager','Otorite (SHGM/EASA)'],a:1,why:'EASA\'da dispeçer kaptanı destekler; son karar kaptanındır. FAA Part 121\'de ise yurt içi seferlerde ortak sorumluluk vardır.'},
 {q:'Uçağın açık arızalarını ve MEL ertelemelerini OCC\'de hangi masa yönetir?',opts:['Crew Control','Load Control','MCC (Maintenance Control)','Network Control'],a:2,why:'MCC teknik durumdan sorumludur; dispeçer MEL\'in operasyonel (O) etkilerini plana işler.'}]});

lesson({id:'1.2',mod:'m1',lv:1,t:'Bir uçuşun yaşam döngüsü',min:6,step:0,body:`
<h3>Zaman çizelgesi</h3>
<p>Kısa-orta menzilli tipik bir sefer için (zamanlar operatöre göre değişir):</p>
<table class="t"><tr><th>Zaman</th><th>Olay</th></tr>
<tr><td class="r">Günler önce</td><td>Tarife, uçak ve ekip ataması (rotation).</td></tr>
<tr><td class="r">EOBT − 3 sa</td><td>ATC uçuş planı (FPL) Eurocontrol IFPS'e gönderilir. Slot (CTOT) gelebilir.</td></tr>
<tr><td class="r">EOBT − 2 sa</td><td>Operasyonel uçuş planı (OFP) hazırlanır: hava, NOTAM, MEL, yakıt, alternat.</td></tr>
<tr><td class="r">EOBT − 75 dk</td><td>Ekip briefing paketini alır; kaptan yakıtı ve planı onaylar.</td></tr>
<tr><td class="r">EOBT − 30 dk</td><td>Son yük bilgisi, loadsheet, ek yakıt talebi.</td></tr>
<tr><td class="r">EOBT</td><td>Off-block (OUT). Taksi.</td></tr>
<tr><td class="r">Uçuş</td><td>Flight following: pozisyon raporları, yakıt kontrolü, değişen koşullar.</td></tr>
<tr><td class="r">Varış</td><td>ON (iniş) ve IN (on-block). Gerçekleşen yakıt ve süreler kaydedilir.</td></tr></table>
<h3>OOOI</h3>
<p>Havayolları uçuşu dört zaman damgasıyla izler: <b>OUT</b> (park yerinden ayrılış), <b>OFF</b> (kalkış), <b>ON</b> (iniş), <b>IN</b> (park yerine varış). Bu damgalar ACARS ile otomatik gelir. Blok süresi OUT→IN, uçuş süresi OFF→ON'dur.</p>
<h3>İleri seviye: plan ve gerçek arasındaki fark</h3>
<p>Her uçuş bittikten sonra planlanan ve gerçekleşen yakıt karşılaştırılır. Sistematik farklar (bir uçak tescilinin sürekli %2 fazla yakması gibi) <b>performance factor</b> ile planlamaya geri beslenir. İstatistiksel contingency fuel gibi ileri yakıt politikaları bu verilere dayanır.</p>`,
quiz:[{q:'Blok süresi hangi iki zaman damgası arasıdır?',opts:['OFF → ON','OUT → IN','OUT → ON','OFF → IN'],a:1,why:'Blok süresi park yerinden ayrılış (OUT) ile park yerine varış (IN) arasıdır.'},
 {q:'Planlanan ve gerçekleşen yakıt verisinin sistematik takibi ne için kullanılır?',opts:['Sadece arşiv','Performance factor ve istatistiksel yakıt politikaları','Ekip maaş hesabı','NOTAM üretimi'],a:1,why:'Tescile özgü performans sapmaları planlamaya yansıtılır; SCF gibi yöntemler bu veriye dayanır.'}]});

lesson({id:'1.3',mod:'m1',lv:1,t:'Havacılığın dili: zaman, birimler, irtifa',min:9,body:`
<h3>Zaman: UTC</h3>
<p>Havacılıkta tüm zamanlar <b>UTC</b>'dir ve "Z" (Zulu) ile yazılır. İstanbul UTC+3'tür: 0640Z, yerel saatle 09:40'tır. NOTAM'lar YYMMDDhhmm biçimini kullanır: <span class="mono">2611150600</span> = 2026, Kasım 15, 06:00Z.</p>
<h3>Birimler</h3>
<table class="t"><tr><th>Büyüklük</th><th>Birim</th><th>Not</th></tr>
<tr><td>Mesafe</td><td>NM (deniz mili)</td><td class="r">1 NM = 1852 m</td></tr>
<tr><td>Hız</td><td>kt (knot)</td><td class="r">1 kt = 1 NM/saat</td></tr>
<tr><td>İrtifa</td><td>ft</td><td class="r">1 ft = 0,3048 m</td></tr>
<tr><td>Görüş / RVR</td><td>m (ICAO), SM (ABD)</td><td></td></tr>
<tr><td>Kütle</td><td>kg veya lb</td><td class="r">1 kg = 2,2046 lb</td></tr>
<tr><td>Yakıt</td><td>kg (planlama), litre (ikmal)</td><td class="r">Jet A-1 ≈ 0,80 kg/L</td></tr></table>
<p>Yakıt ikmali litreyle yapılır ama plan kilogramla tutulur. Yoğunluk (0,775–0,840 kg/L) bilinmeden dönüşüm yapılamaz. Birim karışıklığı tarihte ciddi kazalara yol açmıştır: 1983'teki "Gimli Glider" vakasında kg ile lb karıştırıldığı için uçağa gerekenin yarısı kadar yakıt konmuştu.</p>
<h3>İrtifa ve basınç</h3>
<ul><li><b>QNH</b>: Altimetre deniz seviyesine göre irtifa gösterir. Alçak irtifada kullanılır.</li>
<li><b>QFE</b>: Pist eşiğinde sıfır gösterir (bazı bölgelerde).</li>
<li><b>Standart (QNE) 1013,25 hPa</b>: Geçiş irtifasının (transition altitude) üstünde herkes buna ayarlar ve irtifa <b>uçuş seviyesi (FL)</b> olur: FL300 ≈ standart basınçta 30.000 ft.</li></ul>
<p>Geçiş irtifası ABD'de sabit 18.000 ft'tir; Avrupa'da ülkeye ve meydana göre değişir.</p>
<h3>Uçuş seviyesi seçimi: yarım daire kuralı</h3>
<p>Karşılıklı trafikler aynı seviyede uçmasın diye seviye, manyetik rotaya göre seçilir. RVSM hava sahasında (FL290–FL410, 1000 ft ayırma) ICAO tablosuna göre:</p>
<ul><li><b>Doğu yönlü</b> (000°–179°): tek binler → FL290, 310, 330, 350, 370, 390, 410</li>
<li><b>Batı yönlü</b> (180°–359°): çift binler → FL300, 320, 340, 360, 380, 400</li></ul>
<p>LTFM → EDDM batıya gider (rota ~300°). Bu yüzden senaryoda FL300, FL320… kullanılır. Bazı ülkelerde farklı uygulamalar vardır (yerel AIP her zaman esastır).</p>`,
quiz:[{q:'İstanbul\'da yerel saat 14:20 ise UTC kaçtır?',opts:['1120Z','1420Z','1720Z','1020Z'],a:0,why:'İstanbul UTC+3; 14:20 − 3 saat = 11:20Z.'},
 {q:'Manyetik rotası 290° olan bir uçuş RVSM\'de hangi seviyeyi kullanabilir?',opts:['FL330','FL350','FL340','FL310'],a:2,why:'180°–359° batı yönlüdür → çift seviyeler (FL300, 320, 340...).'}]});

lesson({id:'1.4',mod:'m1',lv:1,t:'Hız, sıcaklık ve rüzgâr',min:12,tool:'tas',tool2:'wind',body:`
<h3>Dört hız</h3>
<ul><li><b>IAS</b> (gösterge hava hızı): Pitot basıncından okunur. Uçağın aerodinamik davranışını belirler (stall, flap limitleri).</li>
<li><b>TAS</b> (gerçek hava hızı): Uçağın hava kütlesine göre gerçek hızı. Hava inceldikçe aynı IAS daha yüksek TAS demektir. Kabaca her 1000 ft'te IAS'ın %2'si kadar artar.</li>
<li><b>Mach</b>: TAS'ın o sıcaklıktaki ses hızına oranı. Jetler yüksekte Mach ile uçar (A320 tipik M0,78).</li>
<li><b>GS</b> (yer hızı): TAS + rüzgâr bileşeni. Süreyi ve dolayısıyla yakıtı belirleyen budur.</li></ul>
<h3>ISA: standart atmosfer</h3>
<p>Deniz seviyesinde 15°C ve 1013,25 hPa. Sıcaklık her 1000 ft'te yaklaşık 1,98°C düşer. 36.089 ft'te (tropopoz) −56,5°C'de sabitlenir. Gerçek sıcaklığın ISA'dan farkına <b>ISA sapması</b> denir (örneğin ISA+10).</p>
<p>Ses hızı yalnızca sıcaklığa bağlıdır: <span class="mono">a ≈ 38,97 × √T(K)</span> kt. Bu yüzden aynı Mach'ta sıcak havada TAS daha yüksektir. Ama sıcak hava motor performansını ve tırmanışı da olumsuz etkiler.</p>
<h3>Rüzgâr bileşenleri</h3>
<p>Rüzgâr ile rota ya da pist arasındaki açı θ ise:</p>
<ul><li><b>Karşı/kuyruk bileşeni</b> = V × cos θ</li><li><b>Yan bileşen</b> = V × sin θ</li></ul>
<p>Pratik kısayol: 30° → yanın %50'si, 45° → %70'i, 60° → %87'si.</p>
<p><b>Dikkat:</b> METAR ve TAF rüzgârı <b>gerçek kuzeye</b> göredir. ATIS ve kuledeki rüzgâr ise pist yönleri gibi <b>manyetiktir</b>. Manyetik sapmanın büyük olduğu bölgelerde bu fark önemlidir.</p>
<h3>İleri seviye: rüzgârın yakıta etkisi</h3>
<p>Yakıt, havada kalınan süreyle orantılıdır. 900 NM'lik bir uçuşta 30 kt karşı rüzgâr, 450 kt TAS'ta süreyi yaklaşık %7 uzatır; seyir yakıtı da aynı oranda artar. Bu yüzden optimum irtifa yalnızca motor verimine değil, rüzgâr profiline de bağlıdır. Bazen alçakta, rüzgârın zayıf olduğu seviye toplamda daha ekonomik çıkar.</p>`,
quiz:[{q:'FL340\'ta ISA sıcaklığı yaklaşık kaçtır?',opts:['−15°C','−52°C','−56,5°C','−40°C'],a:1,why:'15 − 1,98 × 34 ≈ −52°C. Tropopoz (36.089 ft) altında olduğu için −56,5\'e henüz ulaşılmadı.'},
 {q:'Rüzgâr 270/20, pist 24. Yan rüzgâr bileşeni yaklaşık kaç kt?',opts:['5','10','17','20'],a:1,why:'Açı 30° → sin30 = 0,5 → 20 × 0,5 = 10 kt.'}]});

/* ---------- MODÜL 2 ---------- */
lesson({id:'2.1',mod:'m2',lv:1,t:'Ağırlık ve denge temelleri',min:10,step:7,body:`
<h3>Ağırlık zinciri</h3>
<table class="t"><tr><th>Terim</th><th>Tanım</th></tr>
<tr><td><b>BEM</b></td><td>Basic Empty Mass: üretici boş ağırlığı + sabit ekipman.</td></tr>
<tr><td><b>DOW</b></td><td>Dry Operating Weight: BEM + ekip + catering + kabin ekipmanı. Yakıt ve yük hariç.</td></tr>
<tr><td><b>Payload</b></td><td>Yolcu + bagaj + kargo + posta.</td></tr>
<tr><td><b>ZFW</b></td><td>DOW + payload. "Yakıtsız uçak."</td></tr>
<tr><td><b>TOW</b></td><td>ZFW + takeoff fuel.</td></tr>
<tr><td><b>LW</b></td><td>TOW − trip fuel.</td></tr></table>
<h3>Yapısal limitler neden var?</h3>
<ul><li><b>MZFW</b>: Yakıt kanatta durur ve kanadın yukarı bükülmesini dengeler (bending relief). Gövdedeki yük arttıkça kanat köküne binen yük artar; MZFW bu sınırı korur.</li>
<li><b>MTOW</b>: Kalkışta yapısal sınır. Ayrıca performans limiti bunun altında olabilir (kısa pist, sıcak hava, yüksek meydan).</li>
<li><b>MLW</b>: İnişteki darbe yükü; iniş takımı ve yapı.</li></ul>
<h3>Standart kütleler</h3>
<p>Yolcular tek tek tartılmaz. EASA, yetişkin yolcu için el bagajı dahil standart bir değer kullanılmasına izin verir (bu senaryoda 84 kg). Operatör kendi anketiyle ölçtüğü değerleri de onaylatabilir.</p>
<h3>Denge: ağırlık merkezi (CG)</h3>
<p>CG, ortalama aerodinamik kirişin yüzdesi olarak (%MAC) ifade edilir ve sertifikalı bir zarf içinde kalmalıdır.</p>
<ul><li><b>Önde CG</b>: Daha stabil, ama kuyruk daha fazla aşağı kuvvet üretir. Trim sürüklemesi ve yakıt tüketimi artar, stall hızı yükselir.</li>
<li><b>Arkada CG</b>: Daha az sürükleme, biraz daha iyi yakıt. Ama stabilite azalır; zarfın dışı tehlikelidir.</li></ul>
<p>Load control, yükü kompartımanlara dağıtıp CG'yi hesaplar. Loadsheet; ZFW, TOW, LW, CG ve trim ayarını içerir ve kaptan tarafından imzalanır.</p>
<h3>İleri seviye: underload ve sınırlayan ağırlık</h3>
<p>Ek yük kapasitesi = min(MZFW − ZFW, MTOW − TOW, MLW − LW). Fazla yakıt LW'yi büyütür; kısa sektörlerde MLW, uzun sektörlerde MTOW sınırlayan olur. Payload ile yakıt arasındaki bu takas, tankering kararlarının da temelidir.</p>`,
quiz:[{q:'MZFW limitinin temel yapısal nedeni nedir?',opts:['İniş takımı yükü','Kanattaki yakıtın kanat kökündeki bükülmeyi azaltması','Motor itkisi','Kabin basıncı'],a:1,why:'Kanattaki yakıt bending relief sağlar; ZFW büyüdükçe kanat köküne binen yük artar.'},
 {q:'ZFW 62.000, takeoff fuel 9.000, trip 6.000 kg. LW kaçtır?',opts:['65.000','71.000','56.000','68.000'],a:0,why:'TOW = 71.000; LW = 71.000 − 6.000 = 65.000 kg.'}]});

lesson({id:'2.2',mod:'m2',lv:2,t:'MEL, CDL ve teknik durum',min:9,step:1,body:`
<h3>Mantık</h3>
<p>Modern uçaklarda yedekli sistemler vardır. Bir parçanın arızası uçuşu her zaman yasaklamaz. Hangi arızayla, hangi koşulla uçulabileceğini <b>MEL</b> söyler.</p>
<ul><li><b>MMEL</b>: Üreticinin hazırlayıp otoritenin onayladığı ana liste.</li>
<li><b>MEL</b>: Operatörün MMEL'den türettiği, kendi filosuna ve operasyonuna uygun, MMEL'den daha gevşek olamayan liste. <span class="ref">ORO.MLR.105</span></li></ul>
<h3>Bir MEL kalemi nasıl okunur?</h3>
<p>Örnek: <span class="mono">21-52-01 PACK 1 — Kat. C — kurulu 2, gerekli 1 — (M)(O)</span></p>
<ul><li><b>21-52</b>: ATA bölümü (21 = klima/basınçlandırma).</li>
<li><b>Kategori</b>: A (kalemde belirtilen süre), B (3 gün), C (10 gün), D (120 gün).</li>
<li><b>(M)</b>: Bakım prosedürü (valfi kapalı kilitle, plakart tak).</li>
<li><b>(O)</b>: Operasyonel prosedür: dispeçeri ve ekibi bağlayan kısıt.</li></ul>
<h3>Dispeçerin MEL kontrol listesi</h3>
<ol><li>Kalemin süresi uçuş sonuna kadar geçerli mi?</li><li>(O) prosedürü ne istiyor? İrtifa limiti, ek yakıt, belirli meydan donanımı (GPU, hava start ünitesi), gündüz/gece kısıtı, buzlanma koşulu yasağı…</li><li>Birden fazla kalemin birleşik etkisi var mı?</li><li>Plan bu kısıtları sağlıyor mu?</li></ol>
<h3>Örnekler ve operasyonel etkileri</h3>
<table class="t"><tr><th>Arıza</th><th>Tipik (O) etkisi</th></tr>
<tr><td>Bir pack arızalı</td><td>İrtifa limiti (örneğin FL315) → daha fazla yakıt.</td></tr>
<tr><td>APU arızalı</td><td>Varışta GPU/hava start gerekir; ETOPS kısıtı.</td></tr>
<tr><td>Bir thrust reverser arızalı</td><td>Islak/kontamine pistte iniş performans cezası.</td></tr>
<tr><td>Anti-skid arızalı</td><td>Kalkış ve iniş mesafesinde büyük artış; ağırlık limiti.</td></tr>
<tr><td>Yakıt pompası arızalı</td><td>Kullanılamayan yakıt; tank kapasitesi düşer.</td></tr></table>
<h3>CDL</h3>
<p><b>Configuration Deviation List</b>: Eksik ikincil dış parçalar (bir erişim paneli, bir flap fairing'i) için. Genellikle performans cezası (ağırlık ya da sürükleme artışı) getirir ve OFP'ye işlenmelidir.</p>
<h3>İleri seviye</h3>
<p>Tekrarlayan arızalar (repetitive defects), aynı sistemde birden fazla erteleme ve ertelemenin süresinin uçuş sırasında dolması, dispeçer ile MCC'nin birlikte değerlendirdiği konulardır. "GO / GO IF / NO GO" ayrımı bazı üreticilerin dökümanlarında da görülür.</p>`,
quiz:[{q:'MEL kalemindeki (O) işareti neyi belirtir?',opts:['Bakım yapılacak','Operasyonel prosedür; plana ve ekibe kısıt','Opsiyonel kalem','Kalem kaldırıldı'],a:1,why:'(O) operasyonel prosedürdür; dispeçer bunu plana işlemek zorundadır.'},
 {q:'Kategori C bir MEL kalemi için düzeltme aralığı nedir?',opts:['3 gün','10 gün','120 gün','Süresiz'],a:1,why:'B = 3, C = 10, D = 120 takvim günü.'}]});

lesson({id:'2.3',mod:'m2',lv:2,t:'Yakıt tüketimini ne belirler?',min:10,step:4,body:`
<h3>Temel denklem</h3>
<p>Yakıt = yakıt akışı (kg/saat) × süre. Süre mesafe ve yer hızından gelir. Yakıt akışı ise ağırlığa, irtifaya, hıza ve sıcaklığa bağlıdır.</p>
<h3>Ağırlık</h3>
<p>Ağır uçak daha fazla kaldırma kuvveti ister → daha fazla sürükleme → daha fazla yakıt. Kabaca 1 ton ek kütle, seyir yakıt akışını %1–1,5 artırır. Yakıt da ağırlık olduğu için yakıt hesabı <b>iteratiftir</b>: yakıt ekledikçe kalkış ağırlığı artar, bu da trip fuel'ı artırır.</p>
<h3>İrtifa</h3>
<p>Jet motorları yükseklerde, soğuk ve ince havada daha verimlidir. Ama her ağırlık için bir <b>optimum irtifa</b> vardır. Ağır uçak hemen en yükseğe çıkamaz. Yakıt yandıkça optimum irtifa yükselir ve uzun uçuşlarda <b>step climb</b> yapılır (2.000 ft'lik adımlar).</p>
<h3>Hız: MRC, LRC ve cost index</h3>
<ul><li><b>MRC</b> (Maximum Range Cruise): Kilogram başına en çok mesafe. En az yakıt, en yavaş.</li>
<li><b>LRC</b> (Long Range Cruise): MRC'nin menzil verimliliğinin %99'u, ama belirgin şekilde daha hızlı.</li>
<li><b>Cost Index (CI)</b>: Zaman maliyeti ÷ yakıt maliyeti. CI = 0 en az yakıtı, yüksek CI en kısa süreyi verir. Zaman maliyeti ekip, bakım saati, kaçan aktarmalar ve rötar zincirinden gelir. Airbus'ta CI 0–999 (kg/dk) arasıdır.</li></ul>
<p>Rötarlı bir uçuşta dispeçer, CI'yı yükselterek zaman kazanmayı önerebilir. Ama her dakika kazanmanın yakıt bedeli doğrusal değildir; hız arttıkça maliyet hızla artar.</p>
<h3>Sıcaklık ve diğerleri</h3>
<p>ISA sapması TAS'ı ve motor verimini etkiler. Buzlanmada açılan anti-ice sistemleri yakıt tüketir. Bazı MEL kalemleri sürükleme cezası getirir. Tescile özgü <b>performance factor</b> (eski motorlar, kirli gövde) her şeyi birkaç yüzde kaydırabilir.</p>`,
quiz:[{q:'Cost index 0 ne anlama gelir?',opts:['En hızlı uçuş','En az yakıtlı uçuş (MRC)','Otomatik pilot kapalı','Yakıt fiyatı sıfır'],a:1,why:'CI = zaman maliyeti / yakıt maliyeti. 0 ise yalnızca yakıt önemlidir → MRC.'},
 {q:'Uzun uçuşlarda step climb neden yapılır?',opts:['ATC zorunluluğu','Yakıt yandıkça optimum irtifa yükseldiği için','Türbülanstan kaçmak için','Yolcu konforu'],a:1,why:'Uçak hafifledikçe optimum irtifa yükselir; adım adım tırmanmak verimi korur.'}]});

/* ---------- MODÜL 3 ---------- */
lesson({id:'3.1',mod:'m3',lv:1,t:'METAR\'ı baştan sona okumak',min:12,step:2,body:`
<h3>Yapı</h3>
<p>Bir METAR her zaman aynı sırayla ilerler. Örnek:</p>
<pre class="mono">EDDM 150550Z 24009KT 7000 R26R/P1500N BKN014 06/03 Q1011 NOSIG</pre>
<table class="t"><tr><th>Grup</th><th>Anlam</th></tr>
<tr><td class="mono">EDDM</td><td>İstasyon (ICAO kodu)</td></tr>
<tr><td class="mono">150550Z</td><td>Ayın 15'i, 05:50 UTC gözlem</td></tr>
<tr><td class="mono">24009KT</td><td>Rüzgâr 240° (gerçek), 9 kt. G ile hamle (24009G21KT), VRB değişken, 240V300 yön değişkenliği</td></tr>
<tr><td class="mono">7000</td><td>Hâkim görüş 7 km. 9999 = 10 km ve üstü</td></tr>
<tr><td class="mono">R26R/P1500N</td><td>Pist 26R RVR'si: P = 1500 m'den fazla, N = değişim yok (U artıyor, D azalıyor)</td></tr>
<tr><td class="mono">BKN014</td><td>Kırık bulut, taban 1.400 ft</td></tr>
<tr><td class="mono">06/03</td><td>Sıcaklık 6°C, çiy noktası 3°C (M = eksi)</td></tr>
<tr><td class="mono">Q1011</td><td>QNH 1011 hPa (A2985 = 29,85 inHg)</td></tr>
<tr><td class="mono">NOSIG</td><td>Trend: 2 saat içinde önemli değişiklik yok (BECMG/TEMPO da olabilir)</td></tr></table>
<h3>Bulut miktarları (okta = sekizde bir)</h3>
<p>FEW 1–2 · SCT 3–4 · BKN 5–7 · OVC 8. <b>Tavan</b> (ceiling), BKN veya OVC olan en alçak katmandır; gök görünmüyorsa VV (vertical visibility) tavan sayılır. CB ve TCU ekleri konvektif bulutu gösterir ve her zaman dikkat ister.</p>
<h3>Hava olayı kodları</h3>
<p>Yoğunluk (− hafif, + şiddetli, VC civarda) + tanımlayıcı (SH sağanak, TS oraj, FZ donan, BC kümeler) + olay (RA, SN, DZ, FG, BR, HZ…). Örnek: <span class="mono">+TSRA</span> = şiddetli yağmurlu oraj, <span class="mono">FZFG</span> = donan sis.</p>
<p>FG (sis) görüş 1.000 m altıdır; BR (pus) 1.000–5.000 m arasıdır.</p>
<h3>Ek gruplar</h3>
<ul><li><b>CAVOK</b>: Görüş ≥ 10 km, 5.000 ft altında bulut yok, CB/TCU yok, önemli hava yok.</li>
<li><b>NSC</b>: Önemli bulut yok. <b>NCD</b>: Otomatik istasyon bulut algılamadı.</li>
<li><b>RE..</b>: Son saatteki hava (RERA = az önce yağmur vardı).</li>
<li><b>WS R26</b>: Pistte rüzgâr kesmesi bildirildi.</li></ul>
<h3>Pratik okuma alışkanlığı</h3>
<p>Sıcaklık ile çiy noktası arasındaki fark (spread) 1–2°C'ye inmişse ve rüzgâr zayıfsa, özellikle sabah saatlerinde sis riski artar. METAR o anı söyler; yönünü TAF ve trend söyler.</p>`,
quiz:[{q:'"BKN008 OVC015" ifadesinde tavan kaç ft?',opts:['1.500','800','Tavan yok','2.300'],a:1,why:'Tavan BKN/OVC olan en alçak katmandır: BKN008 = 800 ft.'},
 {q:'"R26R/0450D" ne anlatır?',opts:['26R görüşü 450 m, azalıyor','Rüzgâr 260/45','26R kapalı','RVR 450 m, artıyor'],a:0,why:'R26R pist, 0450 RVR metre, D (down) azalan eğilim.'}]});

lesson({id:'3.2',mod:'m3',lv:2,t:'TAF ve planlamaya uygulanması',min:12,step:2,body:`
<h3>TAF yapısı</h3>
<pre class="mono">TAF EDDN 150500Z 1506/1612 27014KT 5000 BR BKN006
     BECMG 1510/1512 9999 BKN015</pre>
<p>150500Z yayın saati; 1506/1612 geçerlilik (15'i 06Z → 16'sı 12Z). İlk satır ana koşullardır; sonraki gruplar değişimleri anlatır.</p>
<h3>Değişim grupları</h3>
<table class="t"><tr><th>Grup</th><th>Anlam</th></tr>
<tr><td><b>FM151030</b></td><td>15'i 10:30'dan itibaren tamamen yeni koşullar.</td></tr>
<tr><td><b>BECMG</b></td><td>Belirtilen aralıkta kalıcı geçiş.</td></tr>
<tr><td><b>TEMPO</b></td><td>Aralık içinde, her biri 1 saatten kısa, toplamda sürenin yarısından azını kaplayan dalgalanmalar.</td></tr>
<tr><td><b>PROB30/40</b></td><td>%30 veya %40 olasılık. Tek başına ya da TEMPO ile.</td></tr></table>
<h3>Planlamada uygulama</h3>
<p>Varış ve alternat meydanlar için bakılan zaman aralığı: <b>ETA − 1 saat → ETA + 1 saat</b>. Bu pencereye denk gelen her grup değerlendirilir.</p>
<ul><li><b>BECMG kötüleşme</b>: Aralığın <b>başından</b> itibaren geçerli sayılır.</li>
<li><b>BECMG iyileşme</b>: Aralığın <b>sonundan</b> itibaren geçerli sayılır.</li>
<li><b>TEMPO kötüleşme</b>: Kalıcı koşullar (sis, pus, alçak bulut, sürekli yağış) dikkate alınmalıdır. Oraj veya sağanak gibi kısa ömürlü olaylara bağlı geçici kötüleşmeler belirli koşullarda göz ardı edilebilir.</li>
<li><b>İyileşmeler</b>: Planlama lehine sayılmaz; ancak gerçekleşmiş sayılabilecekleri andan itibaren kullanılır.</li></ul>
<p>Kesin tablo EASA'nın CAT.OP.MPA.182 kapsamındaki AMC'lerinde ve operatörün Ops Manual'ında yer alır. Bu simülasyon pencere içindeki en kötü koşulu esas alarak muhafazakâr davranır.</p>
<h3>Örnek değerlendirme</h3>
<p>ETA 0929Z ise pencere 0829–1029Z'dir. EDDN TAF'ında ana grup BKN006. BECMG 1510/1512 bir iyileşmedir ve ancak 12:00Z'den sonra kullanılabilir. Dolayısıyla pencere boyunca tavan <b>600 ft</b> kabul edilir.</p>
<h3>İleri seviye</h3>
<ul><li><b>TAF AMD</b>: Değiştirilmiş tahmin. Yayın sonrası koşullar değişirse çıkar ve uçuş takibinde kritik olabilir.</li>
<li><b>Trend (METAR sonundaki)</b>: Yalnızca 2 saat geçerlidir ve büyük meydanlarda yayınlanır.</li>
<li>TAF bir meydanın 8 km'lik çevresi içindir. Yerel sis veya orajın zamanlaması ±1 saat sapabilir. Pencerenin varlık nedeni budur.</li></ul>`,
quiz:[{q:'ETA 0930Z. TAF: "BECMG 1008/1010 1500 BR OVC004". Bu kötüleşme ne zamandan itibaren dikkate alınır?',opts:['10:00Z','08:00Z','09:30Z','Dikkate alınmaz'],a:1,why:'BECMG kötüleşme aralığın başından (08:00Z) itibaren geçerli sayılır.'},
 {q:'Planlama penceresi ETA\'ya göre nasıl tanımlanır?',opts:['ETA ± 30 dk','ETA − 1 sa → ETA + 1 sa','Sadece ETA anı','TAF\'ın tüm geçerliliği'],a:1,why:'Varış ve alternat değerlendirmesi ETA\'nın 1 saat öncesi ile 1 saat sonrası arasını kapsar.'}]});

lesson({id:'3.3',mod:'m3',lv:2,t:'Yüksek irtifa: rüzgâr, jet akımı ve sıcaklık',min:8,step:4,body:`
<h3>Jet akımı</h3>
<p>Tropopoz yakınlarında (genellikle FL300–FL400) batıdan doğuya esen, kışın 150–200 kt'a ulaşabilen dar rüzgâr şeritleridir. Kuzey yarımkürede kışın güneye iner ve güçlenir.</p>
<ul><li>Doğuya giden uçuşlar jet akımını arkaya alıp süre kazanır.</li>
<li>Batıya gidenler ondan kaçar: daha alçak seviye veya farklı enlem. Kuzey Atlantik'te izler (NAT tracks) her gün jet akımına göre yeniden çizilir.</li></ul>
<h3>Rüzgâr ve sıcaklık tahminleri</h3>
<p>Planlama sistemleri dünya çapındaki sayısal modellerin (WAFS; GFS, UKMO) belirli seviyelerdeki rüzgâr ve sıcaklık verilerini kullanır. Ortalama rüzgâr bileşeni rota boyunca entegre edilir.</p>
<h3>Türbülans (CAT)</h3>
<p>Açık hava türbülansı jet akımının kenarlarında, güçlü rüzgâr kesmesi olan bölgelerde görülür. Bulut yoktur, radarla görülmez. Pilot raporları (PIREP/AIREP) ve tahmin haritaları dispeçerin bilgi kaynaklarıdır.</p>
<h3>İleri seviye: sıcaklık ve performans</h3>
<p>ISA'dan sıcak bir atmosferde aynı Mach daha yüksek TAS verir. Ama motor daha az itki üretir ve uçak optimum irtifaya geç ulaşır. Yüksek ISA sapmalı yaz günlerinde ağır uçaklar ilk seviyeyi düşük almak zorunda kalabilir.</p>`,
quiz:[{q:'Kuzey yarımkürede jet akımı genel olarak hangi yöne eser?',opts:['Doğudan batıya','Batıdan doğuya','Kuzeyden güneye','Mevsime göre tersine döner'],a:1,why:'Batılı rüzgârlar; doğuya giden uçuşlar avantaj sağlar.'},
 {q:'Açık hava türbülansını (CAT) radarla görmek mümkün müdür?',opts:['Evet, her zaman','Hayır, bulut ve yağış içermez','Sadece gece','Sadece hava radarı açıkken'],a:1,why:'CAT bulutsuz havada oluşur; radar yağışı görür.'}]});

lesson({id:'3.4',mod:'m3',lv:2,t:'Tehlikeli hava: SIGMET, oraj, buzlanma, kül',min:11,step:4,body:`
<h3>SIGMET</h3>
<p>Seyir sırasındaki uçuşları etkileyen tehlikeli hava için FIR bazında yayınlanan uyarıdır. Oraj ve türbülans gibi olaylar için genellikle en fazla 4 saat geçerlidir; volkanik kül ve tropikal siklon için daha uzun olabilir.</p>
<pre class="mono">LYBA SIGMET 2 VALID 150600/151000 LYBE-
LYBA BEOGRAD FIR EMBD TS OBS AT 0540Z
WI N4600 E01830 - N4600 E02130 - N4420 E02130 - N4420 E01830
TOP FL380 MOV NE 15KT NC=</pre>
<p>Okuma: Belgrad FIR'da, 05:40Z'de gözlenmiş, bulut içine gömülü (EMBD) oraj; çokgenin içinde; tepeleri FL380; kuzeydoğuya 15 kt ile hareket ediyor; şiddette değişim yok (NC). INTSF güçleniyor, WKN zayıflıyor anlamına gelir.</p>
<h3>Oraj (TS/CB)</h3>
<p>Şiddetli türbülans, dolu, buzlanma, rüzgâr kesmesi ve yıldırım bir arada bulunur. <b>EMBD</b> (gömülü), <b>OBSC</b> (perdelenmiş), <b>FRQ</b> (sık), <b>SQL</b> (hat) gibi nitelikler kaçınmayı zorlaştırır. Ekipler CB'lerden genellikle 20 NM kadar uzak durmaya çalışır. Sapma hem süre hem yakıt demektir.</p>
<h3>Buzlanma</h3>
<p>0°C ile yaklaşık −20°C arasında, aşırı soğumuş su damlacıklarında oluşur. Kalkış öncesi yerde de-icing/anti-icing gerekir: süre, maliyet ve "holdover time" sınırı. Seyirde anti-ice yakıt tüketir.</p>
<h3>Volkanik kül</h3>
<p>Motorlara ciddi zarar verebilir. VAAC'lar (Volcanic Ash Advisory Centre) tahmin yayınlar. Avrupa'da 2010 Eyjafjallajökull krizinden sonra risk temelli bir yaklaşım benimsendi; operatörlerin güvenlik risk değerlendirmesi esastır.</p>
<h3>Dispeçerin kararı</h3>
<p>Rota tehlikeli bir alandan geçiyorsa üç yol vardır: rotayı değiştirmek, irtifayı değiştirmek veya sapma için ek yakıt (extra fuel) koyup ekibi brife etmek. Senaryodaki EMBD TS'in tepesi FL380 olduğu için üstünden geçmek seçenek değildir.</p>`,
quiz:[{q:'SIGMET\'teki "EMBD TS" neden özellikle tehlikelidir?',opts:['Sadece gece olur','Oraj bulut içine gömülüdür, dışarıdan görülmez','Hafif bir orajdır','Yerde olur'],a:1,why:'Gömülü oraj görsel olarak fark edilmez; radarla ve dikkatli planlamayla kaçınmak gerekir.'},
 {q:'"MOV NE 15KT INTSF" ne anlatır?',opts:['Kuzeydoğuya 15 kt hareket ediyor, güçleniyor','Kuzeydoğudan geliyor, zayıflıyor','Sabit, değişmiyor','15 dakika içinde bitecek'],a:0,why:'MOV hareket yönü ve hızı; INTSF güçlenme (WKN zayıflama, NC değişim yok).'}]});

lesson({id:'3.5',mod:'m3',lv:3,t:'Düşük görüş operasyonları ve pist durumu',min:11,tool:'wind',body:`
<h3>Yaklaşma kategorileri</h3>
<table class="t"><tr><th>Operasyon</th><th class="r">DH</th><th class="r">RVR</th></tr>
<tr><td>CAT I</td><td class="r">≥ 200 ft</td><td class="r">≥ 550 m</td></tr>
<tr><td>CAT II</td><td class="r">100 ft</td><td class="r">≥ 300 m</td></tr>
<tr><td>CAT III</td><td class="r">< 100 ft veya DH yok</td><td class="r">75 m'ye kadar</td></tr></table>
<p>CAT II/III için üç şeyin birden yetkili olması gerekir: <b>uçak</b> (sertifika ve çalışan ekipman), <b>ekip</b> (eğitim ve güncellik), <b>meydan</b> (ILS kategorisi, ışıklar, LVP). Biri eksikse operasyon yapılamaz. Örneğin bir ILS'in CAT I'e düşürülmesi, sisli bir sabahta o meydanı kullanılamaz kılabilir.</p>
<h3>LVP (Low Visibility Procedures)</h3>
<p>Meydan düşük görüşte özel prosedürlere geçer: ILS hassas alanları korunur, iniş aralıkları açılır. Saatteki varış kapasitesi ciddi biçimde düşer. Sonuç: <b>bekleme (holding)</b> ve gecikme. Dispeçer için bu doğrudan bir yakıt sorunudur.</p>
<h3>Pist durumu: GRF ve RWYCC</h3>
<p>2021'den beri ICAO'nun Global Reporting Format'ı kullanılır. Pistin her üçte biri için 0–6 arası bir <b>RWYCC</b> (Runway Condition Code) raporlanır: 6 kuru, 5 ıslak, ... 0 çok kaygan. RWYCC iniş performansını, dolayısıyla izin verilen iniş ağırlığını ve hatta meydan seçimini etkiler.</p>
<h3>Yan rüzgâr ve kuyruk rüzgârı</h3>
<p>Her uçağın gösterilmiş yan rüzgâr değeri vardır (A320 için yaklaşık 38 kt). Operatörler bunu pist durumuna göre azaltır. Kuyruk rüzgârı limiti genellikle 10 kt'tır (bazı modifikasyonlarla 15 kt). Senaryoda EDDN pist 10'un kullanılamamasının nedeni budur.</p>
<h3>İleri seviye: planlama minimaları ve operasyon minimaları</h3>
<p>Planlama aşamasında alternatlar için marjlı <b>planlama minimaları</b> kullanılır (Ders 5.3). Uçuş sırasında ise karar <b>operasyon minimalarına</b> göre verilir. Bu yüzden planlamada uygun olmayan bir meydan uçuş içinde kullanılabilir hale gelebilir. Tersine, planlamada uygun görünen bir meydan, ekipman arızasıyla birlikte kullanılamaz da olabilir.</p>`,
quiz:[{q:'CAT III iniş için hangisi yeterli değildir?',opts:['Uçağın CAT III sertifikası','Ekibin CAT III yetkisi','Meydanın sadece CAT I ILS\'i olması','LVP\'nin yürürlükte olması'],a:2,why:'Uçak, ekip ve meydanın üçü de CAT III yetkili olmalı. CAT I ILS CAT III\'e izin vermez.'},
 {q:'Bir meydan LVP\'ye geçtiğinde dispeçer için en olası sonuç nedir?',opts:['Daha kısa taksi','Varış kapasitesi düşer, bekleme ve ek yakıt ihtiyacı doğar','Yakıt fiyatı düşer','Hiçbir etkisi olmaz'],a:1,why:'LVP\'de varış aralıkları açılır; bekleme yakıtı ve alternat stratejisi önem kazanır.'}]});

/* ---------- MODÜL 4 ---------- */
lesson({id:'4.1',mod:'m4',lv:1,t:'NOTAM anatomisi ve filtreleme',min:10,step:3,body:`
<h3>NOTAM nedir?</h3>
<p>Havacılıkla ilgili tesis, hizmet, prosedür veya tehlikelerdeki geçici ya da kısa vadeli değişikliklerin duyurusudur. Kalıcı değişiklikler AIP'ye işlenir.</p>
<h3>Bir NOTAM'ın parçaları</h3>
<pre class="mono">A0417/26 NOTAMN
Q) EDMM/QICAS/I/NO/A/000/999/4930N01105E005
A) EDDN B) 2611150600 C) 2611151400
E) ILS RWY 28 NOT AVBL.</pre>
<table class="t"><tr><th>Alan</th><th>Anlam</th></tr>
<tr><td>A0417/26 NOTAMN</td><td>Seri/numara/yıl. N yeni, R değiştiren, C iptal eden.</td></tr>
<tr><td>Q) EDMM</td><td>FIR (München)</td></tr>
<tr><td>QICAS</td><td>Q + konu (IC = ILS) + durum (AS = kullanılamaz)</td></tr>
<tr><td>I</td><td>Trafik: I = IFR, V = VFR, IV = ikisi</td></tr>
<tr><td>NO</td><td>Amaç: N = ekip için acil önem, B = brifing, O = operasyonel, M = diğer</td></tr>
<tr><td>A</td><td>Kapsam: A = meydan, E = yol, W = seyrüsefer uyarısı</td></tr>
<tr><td>000/999</td><td>Alt/üst limit (FL)</td></tr>
<tr><td>4930N01105E005</td><td>Merkez koordinat ve 5 NM yarıçap</td></tr>
<tr><td>B) / C)</td><td>Başlangıç ve bitiş: YYMMDDhhmm (UTC). EST tahmini, PERM kalıcı</td></tr>
<tr><td>E)</td><td>Açık metin</td></tr></table>
<h3>Üç filtre yöntemi</h3>
<ol><li><b>Zaman</b>: Uçuşumun ilgili anında aktif mi? Kalkışta, yol üstünde ve ETA penceresinde.</li>
<li><b>Mekân ve irtifa</b>: Rotama ve seviyeme dokunuyor mu? (FL150–FL250 arası bir askeri saha FL300'de uçana dokunmaz.)</li>
<li><b>İşlev</b>: Planımdaki bir unsuru değiştiriyor mu? Kullanılacak pist ve yaklaşma, alternatın minimaları, taksi süresi, yakıt, slot, ekip yetkisi.</li></ol>
<h3>NOTAM yorgunluğu</h3>
<p>Uzun bir uçuşta yüzlerce NOTAM olabilir. Kritik olanın kaybolması bilinen bir risktir. Birçok kaza ve olay soruşturması, ilgili bilginin NOTAM'da yer aldığı ama fark edilmediği sonucuna varmıştır. Modern sistemler Q-kodu ve geometriyle ön filtreleme yapar; yine de son değerlendirme insandadır.</p>`,
quiz:[{q:'Q-kodu "QMRLC" neyi anlatır?',opts:['Pist kapalı (MR = pist, LC = kapalı)','ILS arızalı','Taksi yolu ışıkları','Hava sahası aktif'],a:0,why:'MR = runway, LC = closed.'},
 {q:'FL150–FL250 arasında aktif bir tehlike sahası, FL300\'de seyreden uçuşu nasıl etkiler?',opts:['Rota değişmeli','Dikey olarak ilgisizdir (tırmanış/alçalma profili kesişmiyorsa)','Ek yakıt gerekir','Uçuş iptal edilir'],a:1,why:'Dikey filtre: seyir irtifası sahanın üstündedir. Tırmanış veya alçalma sırasında sahadan geçilip geçilmediği ayrıca kontrol edilir.'}]});

lesson({id:'4.2',mod:'m4',lv:2,t:'Hava sahası, ATFM ve slotlar',min:9,body:`
<h3>FIR ve hava sahası</h3>
<p>Dünya, her biri bir hava trafik hizmet merkezinin sorumluluğunda olan <b>FIR</b>'lara bölünmüştür (örneğin LTBB Ankara/İstanbul, LYBA Belgrad, EDMM München). Overflight izinleri, seyrüsefer ücretleri ve yerel kurallar FIR'a göre değişir.</p>
<h3>ATFM: akış yönetimi</h3>
<p>Avrupa'da talep kapasiteyi aştığında Eurocontrol Network Manager <b>regülasyon</b> uygular. Etkilenen uçuşa bir <b>CTOT</b> (Calculated Take-Off Time) atanır. Uçuş CTOT'un <b>−5 / +10 dakikalık</b> penceresinde kalkmalıdır.</p>
<p>Dispeçerin araçları:</p><ul><li>Daha iyi bir slot için yeniden dosyalama (rota ya da seviye değişikliğiyle regüle sektörden kaçmak).</li><li>Slot iyileştirme talebi.</li><li>Rötarın ekip görev süresine ve aktarmalara etkisini hesaplamak.</li></ul>
<h3>RAD ve rota kısıtları</h3>
<p>Avrupa'da hangi havayolu segmentinin, hangi seviyede, hangi trafik için kullanılabileceği <b>RAD</b> (Route Availability Document) ile tanımlanır. Planlama sistemi geçerli bir rota bulmak için bu kısıtları uygular. IFPS'in reddettiği bir uçuş planı sisteme kabul edilmez.</p>
<h3>İleri seviye: hava sahası kapanmaları</h3>
<p>Çatışma bölgeleri ve askeri faaliyetler hava sahalarını kapatabilir veya riskli hale getirebilir. EASA, Conflict Zone Information Bulletin'leri (CZIB) yayınlar. Bu durum dispeçerin rota seçiminde artık rutin bir değerlendirmedir.</p>`,
quiz:[{q:'CTOT 0715Z ise uçuş hangi aralıkta kalkmalıdır?',opts:['0710–0725Z','0700–0730Z','0715–0720Z','0705–0715Z'],a:0,why:'Slot toleransı −5/+10 dk.'},
 {q:'Avrupa\'da hangi segmentin hangi koşulda kullanılabileceğini tanımlayan doküman hangisidir?',opts:['AIP SUP','RAD','MEL','TAF'],a:1,why:'Route Availability Document.'}]});

lesson({id:'4.3',mod:'m4',lv:2,t:'ICAO uçuş planı (FPL)',min:8,body:`
<h3>ATC uçuş planı ile OFP farkı</h3>
<p><b>ATC FPL</b>, hava trafik hizmetlerine gönderilen standart mesajdır: kim, nereye, hangi rotadan, hangi ekipmanla. <b>OFP</b> ise operatörün iç belgesidir: yakıt, ağırlık, hava durumu, NOTAM.</p>
<h3>Başlıca FPL maddeleri</h3>
<table class="t"><tr><th>Madde</th><th>İçerik</th><th>Örnek</th></tr>
<tr><td>7</td><td>Uçak tanıtımı (çağrı adı)</td><td class="mono">LDS431</td></tr>
<tr><td>8</td><td>Uçuş kuralları / tipi</td><td class="mono">IS (IFR, tarifeli)</td></tr>
<tr><td>9</td><td>Tip / iz türbülansı kategorisi</td><td class="mono">A20N/M</td></tr>
<tr><td>10</td><td>Telsiz, seyrüsefer ve gözetim ekipmanı</td><td class="mono">SDE2E3FGHIJ1RWY/LB1</td></tr>
<tr><td>13</td><td>Kalkış meydanı ve EOBT</td><td class="mono">LTFM0640</td></tr>
<tr><td>15</td><td>Seyir hızı, seviye, rota</td><td class="mono">N0456F300 AKSOP ... RIDEL</td></tr>
<tr><td>16</td><td>Varış, toplam EET, alternatlar</td><td class="mono">EDDM0224 EDDS</td></tr>
<tr><td>18</td><td>Diğer bilgiler (PBN, REG, DOF, RMK…)</td><td class="mono">PBN/A1B1D1 REG/TCLZA</td></tr>
<tr><td>19</td><td>Ek bilgi: dayanma süresi, kişi sayısı</td><td class="mono">E/0430 P/174</td></tr></table>
<p>Madde 15'teki <span class="mono">N0456F300</span>: N = knot cinsinden TAS 456, F = uçuş seviyesi 300.</p>
<h3>İleri seviye: madde 10 ve PBN</h3>
<p>Ekipman kodları, uçağın hangi seyrüsefer spesifikasyonlarına uygun olduğunu söyler (RNAV1, RNP APCH…). Bir ekipman arızası (MEL) bu kodları değiştirebilir. Örneğin bir RNP yeteneğinin kaybı bazı rotaları ve yaklaşmaları kullanılamaz yapar. FPL'in güncellenmesi dispeçerin işidir.</p>`,
quiz:[{q:'Madde 15\'teki "N0456F300" ne anlatır?',opts:['TAS 456 kt, FL300','Kuzey 45,6°, 300 NM','456 yolcu, 300 kg','NOTAM numarası'],a:0,why:'N = knot cinsinden hız, F = uçuş seviyesi.'},
 {q:'Alternat meydan ATC FPL\'de hangi maddede yer alır?',opts:['13','15','16','19'],a:2,why:'Madde 16: varış, toplam EET ve alternatlar.'}]});

/* ---------- MODÜL 5 ---------- */
lesson({id:'5.1',mod:'m5',lv:2,t:'Rota ve trip fuel hesabı',min:12,step:4,body:`
<h3>Uçuşun profili</h3>
<p>Trip fuel dört bölümün toplamıdır: <b>tırmanış</b> + <b>seyir</b> + <b>alçalma</b> + <b>yaklaşma ve iniş</b>. Planlama sistemleri bunu rota boyunca, segment segment, rüzgâr ve sıcaklık verisiyle hesaplar.</p>
<h3>Adım adım örnek (bu simülasyonun modeli)</h3>
<p>Rota B, FL300, ortalama rüzgâr −23 kt, mesafe ~912 NM, kalkış ağırlığı ~73 t:</p>
<ol><li><b>Tırmanış</b>: 16 dk, 104 NM (hava mesafesi), ~1.180 kg × (73/70) ≈ 1.230 kg.</li>
<li><b>Alçalma + yaklaşma</b>: 28 dk, 110 NM, ~420 kg.</li>
<li><b>Seyir mesafesi</b> (yer): 912 − tırmanış ve alçalmanın yer mesafesi ≈ 710 NM.</li>
<li><b>Yer hızı</b>: TAS 456 − 23 = 433 kt → seyir süresi ≈ 1 sa 38 dk.</li>
<li><b>Seyir yakıt akışı</b>: 66 t için 2.510 kg/sa, her ton farkı için %1,2 düzeltme. Uçak ~71 t ortalama ağırlıkta → ~2.660 kg/sa → ~4.350 kg.</li>
<li><b>Toplam</b> ≈ 6.000 kg. Ağırlık yakıta bağlı olduğu için hesap birkaç kez tekrarlanır (iterasyon).</li></ol>
<h3>Rota seçiminde değerlendirilenler</h3>
<ul><li>Mesafe ve rüzgâr (yer mesafesi değil, hava mesafesi ve süre önemlidir).</li><li>Seyrüsefer ücretleri. Bazen daha uzun bir rota, ucuz FIR'lardan geçtiği için toplamda daha ekonomiktir.</li><li>Tehlikeli hava, hava sahası kısıtları, ATFM regülasyonları.</li><li>Uçağın ve ekibin kısıtları (MEL irtifa limiti, ETOPS).</li></ul>
<h3>İleri seviye: büyük daire</h3>
<p>Küre üzerindeki en kısa yol, düz harita üzerinde eğri görünen <b>büyük daire</b> (great circle) rotasıdır. Ama gerçek rota havayollarına, SID/STAR'lara ve RAD kısıtlarına uyar. Ayrıca en kısa yol en hızlı yol olmayabilir: rüzgârı en iyi kullanan rota <b>minimum time track</b> olarak hesaplanır.</p>`,
quiz:[{q:'Aynı rotada FL320 trip fuel\'ı FL300\'den neden fazla çıkabilir?',opts:['FL320 daha kısa','Daha güçlü karşı rüzgâr süreyi uzatır','Motor yüksekte daha verimsiz','Yasal sınır'],a:1,why:'Rüzgâr irtifayla güçlenebilir; süre artınca motor verimindeki küçük kazanç silinir.'},
 {q:'Yakıt hesabının iteratif olmasının nedeni nedir?',opts:['Bilgisayar hatası','Yakıt da ağırlıktır; yakıt arttıkça trip fuel artar','Rüzgâr değişir','Mevzuat şartı'],a:1,why:'Kalkış ağırlığı yakıta bağlı, trip fuel de ağırlığa bağlı.'}]});

lesson({id:'5.2',mod:'m5',lv:2,t:'Yakıt bileşenleri: EASA Basic Fuel Scheme',min:14,step:6,body:`
<h3>Yakıt planının yapısı</h3>
<table class="t"><tr><th>Bileşen</th><th>Kural (Basic Fuel Scheme)</th></tr>
<tr><td>Taxi</td><td>Yerel koşullar: beklenen taksi süresi, APU kullanımı, de-icing.</td></tr>
<tr><td>Trip</td><td>Kalkıştan varış meydanına inişe kadar.</td></tr>
<tr><td>Contingency</td><td>Trip'in %5'i veya varışın 1.500 ft üzerinde 5 dk bekleme; hangisi büyükse.</td></tr>
<tr><td>Alternate</td><td>Varışta DA/MDA'dan pas geçme + tırmanış + seyir + alçalma + alternatta yaklaşma ve iniş.</td></tr>
<tr><td>Final reserve</td><td>Alternatın 1.500 ft üzerinde, standart koşullarda 30 dk bekleme. Alternata tahmini varış kütlesiyle hesaplanır.</td></tr>
<tr><td>Additional</td><td>Özel durumlar: alternatsız izole meydan, ERA senaryoları.</td></tr>
<tr><td>Extra</td><td>Öngörülen gecikmeler veya özel operasyonel kısıtlar için.</td></tr>
<tr><td>Discretionary</td><td>Kaptanın takdiri.</td></tr></table>
<p><span class="ref">CAT.OP.MPA.181</span> <span class="ref">AMC1 CAT.OP.MPA.181</span></p>
<h3>Örnek hesap</h3>
<p>ZFW 62,7 t, trip 5.810 kg, alternat EDDS (1.203 kg). Bekleme tablosu doğrusal: 60 t'da 2.050 kg/sa.</p>
<ol><li><b>Contingency</b>: %5 × 5.810 = 291 kg. 5 dk bekleme, iniş kütlesi ~65 t'da: 2.221 × 5/60 = 185 kg. Büyük olan → <b>291 kg</b>.</li>
<li><b>Final reserve</b>: Alternata varış kütlesi ≈ ZFW + FRF ≈ 63,8 t → 2.180 kg/sa × 0,5 = <b>1.090 kg</b>.</li>
<li><b>Taxi</b>: NOTAM 25 dk diyor → 25 × 11 = <b>275 kg</b> (şirket standardı 200 kg yetmez).</li>
<li><b>Extra</b>: Varışta 15 dk bekleme bekleniyor → ~<b>555 kg</b>.</li>
<li><b>Block</b> = 275 + 5.810 + 291 + 1.203 + 1.090 + 555 ≈ <b>9.224 kg</b>.</li></ol>
<h3>Neden bu kadar katman?</h3>
<p>Her katmanın bir işlevi vardır. Contingency, öngörülemeyen sapmalar için (rüzgâr tahmini hatası, irtifa alınamaması) harcanmak üzere konur. Alternate fuel, varışa inilemezse gidebilmek içindir. Final reserve ise <b>dokunulmaması gereken</b> son güvencedir. Ona girmek bir acil durumdur (MAYDAY FUEL, Ders 6.2).</p>
<h3>Sık yapılan hatalar</h3>
<ul><li>FRF'i varış meydanının kütlesiyle hesaplamak. Doğrusu alternata varış kütlesidir.</li>
<li>Taxi fuel'ı NOTAM'daki pist değişikliğine rağmen standart bırakmak.</li>
<li>Extra fuel'ı gerekçesiz koymak. Taşınan her kilo yakıt, yakıt yakar (Ders 5.5).</li></ul>`,
quiz:[{q:'Trip 4.000 kg, varışta 5 dk bekleme 180 kg. Contingency kaç kg?',opts:['180','200','400','380'],a:1,why:'%5 × 4.000 = 200 > 180 → 200 kg.'},
 {q:'Final reserve fuel hangi kütleyle hesaplanır?',opts:['Kalkış kütlesi','Varış meydanına iniş kütlesi','Alternata tahmini varış kütlesi','MTOW'],a:2,why:'FRF, alternatın 1.500 ft üzerinde 30 dk bekleme; alternata varış kütlesiyle hesaplanır.'}]});

lesson({id:'5.3',mod:'m5',lv:2,t:'Alternat seçimi ve planlama minimaları',min:13,step:5,tool:'pm',body:`
<h3>Alternat türleri</h3>
<ul><li><b>Kalkış alternatı</b>: Kalkış meydanının hava durumu iniş minimalarının altındaysa veya başka nedenle dönülemiyorsa gerekir. İki motorlu uçaklar için tek motorla seyir hızında, durgun havada 1 saat mesafede olmalıdır.</li>
<li><b>Varış alternatı</b>: Varışa inilemezse gidilecek meydan.</li>
<li><b>Yol üstü alternatları (ERA)</b>: Bazı yakıt politikalarında ve ETOPS'ta kullanılır.</li></ul>
<h3>Varış alternatı ne zaman gerekir, kaç tane?</h3>
<ul><li>Genel kural: en az bir varış alternatı.</li>
<li>Varışın tahmini (ETA ±1 sa) planlama minimalarının altındaysa veya meteorolojik bilgi yoksa: <b>iki</b> alternat.</li>
<li>Alternatsız planlama yalnızca belirli koşullarla mümkündür (kısa uçuş, iki ayrı kullanılabilir pist, iyi hava) ya da izole meydanlarda ek yakıtla yapılır.</li></ul>
<h3>Planlama minimaları</h3>
<table class="t"><tr><th>Yaklaşma</th><th>Tavan</th><th>RVR/VIS</th></tr>
<tr><td>Tip B (3D: ILS, GLS, LPV)</td><td class="r">DA/H + 200 ft</td><td class="r">+ 800 m</td></tr>
<tr><td>Tip A (2D: LNAV, VOR, NDB)</td><td class="r">DA/H veya MDA/H + 400 ft</td><td class="r">+ 1.500 m</td></tr>
<tr><td>Circling</td><td class="r">MDA/H + 400 ft</td><td class="r">+ 1.500 m</td></tr></table>
<p><span class="ref">AMC6 CAT.OP.MPA.182 Tablo 2</span>. Değişken uygulamalar (AMC8/9) birden fazla Tip B yaklaşma varsa daha düşük marjlara izin verebilir.</p>
<h3>Değerlendirme sırası</h3>
<ol><li>Hangi pist kullanılacak? (Rüzgâr: kuyruk rüzgârı limiti, yan rüzgâr.)</li><li>O piste hangi yaklaşmalar <b>kullanılabilir</b>? (NOTAM, ekipman arızası, uçak/ekip yetkisi.)</li><li>En düşük minimalı kullanılabilir yaklaşmanın planlama minimalarını hesapla.</li><li>ETA ±1 saat penceresindeki en kötü tahmini (Ders 3.2 kurallarıyla) karşılaştır.</li><li>Şirket havalimanı kategorisi ve ekip yetkisi uygun mu? <span class="ref">ORO.FC.105</span></li><li>Teknik uygunluk: pist uzunluğu, yangın kategorisi (RFFS), açık olma saatleri, yakıt, handling.</li></ol>
<h3>Örnek: EDDN neden elendi?</h3>
<p>ILS 28 NOTAM'la kapalı. Pist 10 kuyruk rüzgârı limitini aşıyor. Kalan RNP 28 (LNAV), MDH 480 ft / 1.500 m bir Tip A yaklaşmadır → planlama minimaları 880 ft / 3.000 m. Pencere tahmini 600 ft / 5.000 m → <b>uygun değil</b>. ILS çalışsaydı (400 ft / 1.350 m) uygun olacaktı. Bu, NOTAM ile hava durumunun birlikte okunmasının klasik bir örneğidir.</p>`,
quiz:[{q:'ILS DH 200 ft, RVR 550 m. Planlama minimaları nedir?',opts:['200 ft / 550 m','400 ft / 1.350 m','600 ft / 2.050 m','400 ft / 800 m'],a:1,why:'Tip B: +200 ft, +800 m → 400 ft / 1.350 m.'},
 {q:'Varış meydanının ETA penceresi tahmini planlama minimalarının altındaysa ne gerekir?',opts:['Uçuş iptali','İki varış alternatı','Ek contingency','Kalkış alternatı'],a:1,why:'Bu durumda iki varış alternatı seçilmelidir.'}]});

lesson({id:'5.4',mod:'m5',lv:3,t:'İleri yakıt politikaları',min:11,step:6,body:`
<h3>Üç düzey</h3>
<p>EASA'nın 2022'de yürürlüğe giren yakıt kuralları operatöre üç seçenek sunar: <span class="ref">CAT.OP.MPA.180</span></p>
<ol><li><b>Basic fuel scheme</b>: Bu simülasyonda kullanılan, AMC'lerdeki sabit kurallar.</li>
<li><b>Basic fuel scheme with variations</b>: Belirli koşullarla azaltılmış contingency gibi varyasyonlar.</li>
<li><b>Individual fuel scheme</b>: Operatörün kendi verisine ve gelişmiş risk yönetimine dayanan, otoritenin özel onayıyla kullanılan şema.</li></ol>
<h3>Contingency varyasyonları</h3>
<ul><li><b>%3 contingency</b>: Uygun bir <b>fuel ERA</b> (yol üstü alternat) mevcutsa.</li>
<li><b>20 dk seyir</b> esaslı yöntemler.</li>
<li><b>İstatistiksel contingency (SCF)</b>: Aynı şehir çifti ve uçak tipindeki geçmiş uçuşların sapma dağılımından hesaplanır. Örneğin uçuşların %99'unu karşılayacak değer seçilir.</li>
<li>Hepsinde alt sınır: varışın üzerinde 5 dk bekleme.</li></ul>
<h3>Karar noktası (decision point) prosedürü</h3>
<p>Planlanan bir noktada kalan yakıt kontrol edilir. Yeterliyse uçuş varışa devam eder; değilse yakın bir ara meydana iner. Bu yöntem contingency'yi yalnızca kalan yol için hesaplatır ve uzun uçuşlarda önemli tasarruf sağlar.</p>
<h3>İzole meydanlar</h3>
<p>Makul bir alternatı olmayan meydanlar (okyanus adaları gibi) için alternat yakıtı ve FRF yerine, varışın üzerinde belirli bir süre (türbinli uçaklarda tipik olarak 2 saat normal seyir tüketimi, FRF dahil) yakıt taşınır.</p>
<h3>Neden bu kadar karmaşık?</h3>
<p>Her kilo fazla yakıt, taşınması için yakıt yakar ve CO₂ üretir. Her kilo eksik yakıt ise risk demektir. İleri politikalar, güvenlik seviyesini koruyarak gereksiz taşımayı azaltmak için veriye dayanır. Bu da dispeçer ile veri analizi arasındaki bağı güçlendirir.</p>`,
quiz:[{q:'%3 contingency hangi koşula bağlı bir varyasyondur?',opts:['Gece uçuşu','Uygun bir fuel ERA\'nın mevcut olması','İki pilotlu ekip','Kısa uçuş'],a:1,why:'Yol üstü bir alternat (fuel ERA) bulunması koşuluyla.'},
 {q:'İstatistiksel contingency fuel neye dayanır?',opts:['Pilot tercihine','Geçmiş uçuşlardaki plan-gerçek sapma dağılımına','Yakıt fiyatına','Tarifeye'],a:1,why:'Aynı şehir çifti ve tipteki uçuşların sapma istatistiğine.'}]});

lesson({id:'5.5',mod:'m5',lv:3,t:'Tankering ve yakıt ekonomisi',min:9,tool:'tank',body:`
<h3>Tankering nedir?</h3>
<p>Yakıtı ucuz olan meydandan, dönüş uçuşu için de yetecek kadar fazla alıp pahalı meydanda ikmal yapmamaktır.</p>
<h3>Taşıma cezası</h3>
<p>Fazla yakıt ağırlıktır ve taşınması yakıt yakar. Pratik bir kural: taşınan ek kütlenin uçuş saati başına yaklaşık %3–4'ü yanar. 2 saatlik bir uçuşta 3.000 kg tankering ≈ 3.000 × 0,035 × 2 = 210 kg ek yakıt yakar.</p>
<h3>Başabaş hesabı</h3>
<p>Tankering kârlıdır, eğer: <span class="mono">P<sub>kalkış</sub> / P<sub>varış</sub> &lt; 1 − (ceza oranı × uçuş süresi)</span></p>
<p>Örnek: %3,5/saat, 2 saat → oran 0,93'ün altında olmalı. Kalkışta yakıt varıştan %7'den fazla ucuzsa kârlı başlar.</p>
<h3>Kısıtlar</h3>
<ul><li>Fazla yakıt LW'yi artırır: MLW ve iniş performansı, payload kaybı.</li><li>Fren ısısı ve lastik aşınması (ağır iniş).</li><li><b>CO₂</b>: Yanan her kg yakıt yaklaşık 3,16 kg CO₂ demektir. Ekonomik tankering çevresel maliyet doğurur.</li>
<li><b>ReFuelEU Aviation</b>: AB'de operatörlerin bir AB meydanından kalkışta, ihtiyaç duyulan yakıtın yıllık en az %90'ını o meydandan alması gerekir. Amaç çevresel nedenli tankeringi sınırlamaktır.</li></ul>
<h3>Dispeçerin rolü</h3>
<p>Planlama sistemleri tankering önerisini otomatik hesaplar. Dispeçer ise limitleri, dönüş uçuşunun gerçekleşme olasılığını (iptal riski), yükü ve mevzuat kısıtlarını değerlendirir.</p>`,
quiz:[{q:'Taşıma cezası %3,5/sa, uçuş 3 saat. Tankering için yakıt fiyat oranı en fazla ne olmalı?',opts:['0,965','0,895','0,93','0,80'],a:1,why:'1 − 0,035 × 3 = 0,895.'},
 {q:'1.000 kg yakıt yandığında yaklaşık ne kadar CO₂ oluşur?',opts:['1.000 kg','3.160 kg','316 kg','10.000 kg'],a:1,why:'≈ 3,16 kg CO₂ / kg yakıt.'}]});

lesson({id:'5.6',mod:'m5',lv:3,t:'Uzun menzil kısıtları: 60 dk, ETOPS, dekompresyon',min:10,body:`
<h3>60 dakika kuralı</h3>
<p>ETOPS onayı olmayan iki motorlu, performans sınıfı A uçaklar (20 ve üzeri yolcu koltuğu veya 45.360 kg ve üzeri MTOM) rota boyunca, uygun bir meydana tek motorla seyir hızında <b>60 dakikadan</b> uzak olamaz. <span class="ref">CAT.OP.MPA.140</span></p>
<h3>ETOPS (ICAO: EDTO)</h3>
<p>Onaylı operatör ve uçaklar bu sınırı 120, 180 veya daha fazla dakikaya genişletebilir. Bunun karşılığında:</p>
<ul><li>Rota boyunca <b>ETOPS ERA</b>'lar belirlenir ve hava durumları özel planlama minimalarıyla kontrol edilir.</li>
<li><b>Kritik nokta (CP)</b> ve <b>kritik yakıt senaryosu</b> hesaplanır: motor arızası ve/veya dekompresyonla en yakın ERA'ya gidebilmek.</li>
<li>Bazı MEL kalemleri (APU gibi) ETOPS'u kısıtlar.</li></ul>
<h3>Dekompresyon ve yüksek arazi</h3>
<p>Kabin basıncı kaybında uçak hızla yaklaşık 10.000 ft'e iner; yolcu oksijeni sınırlı süreyle sağlanır. Alpler, Himalayalar ya da And dağları üzerinde bu mümkün olmayabilir. Dispeçer, oksijen süresi ve arazi yüksekliğine göre <b>kaçış rotaları</b> (escape routes) tanımlar.</p>
<h3>Motor arızası ve drift-down</h3>
<p>Tek motorda uçak daha düşük bir azami irtifaya iner. Net uçuş yolunun araziden yeterli marjla geçmesi gerekir. <span class="ref">CAT.POL.A.210/215</span> Ağır uçaklarda yüksek arazi üzerinde bu, ağırlık veya rota kısıtı demektir.</p>
<h3>Bağlantı</h3>
<p>Bu senaryoda (İstanbul–Münih) uygun meydan bolluğu nedeniyle bu kısıtlar devreye girmez. Faz 4 ve sonrasında okyanus aşırı ve yüksek arazili senaryolarda kullanılacak.</p>`,
quiz:[{q:'ETOPS onayı olmayan bir A320\'nin rota boyunca uygun meydana azami uzaklığı nedir?',opts:['30 dk','60 dk (tek motor seyir hızında)','120 dk','Sınır yok'],a:1,why:'CAT.OP.MPA.140: 60 dakika kuralı.'},
 {q:'Yüksek arazi üzerinde kaçış rotası (escape route) hangi senaryo için tanımlanır?',opts:['Yakıt fiyatı','Dekompresyon ve motor arızası','ATC slotu','Yolcu talebi'],a:1,why:'Oksijen süresi ve drift-down kısıtları nedeniyle.'}]});

/* ---------- MODÜL 6 ---------- */
lesson({id:'6.1',mod:'m6',lv:3,t:'Flight watch: uçuşu izlemek',min:9,step:9,body:`
<h3>Release bitiş değildir</h3>
<p>Uçuş kalktıktan sonra koşullar değişmeye devam eder. Dispeçer, kalkıştan inişe kadar uçuşu izler ve ekibin yerdeki gözü olur. Bu kurgu operatöre göre değişir: tam <b>flight following</b> veya daha pasif bir <b>flight watch</b>.</p>
<h3>Bilgi kanalları</h3>
<ul><li><b>ACARS</b>: Uçak ile operatör arasında veri bağlantısı. OOOI zamanları, pozisyon raporları, yakıt durumu, serbest metin mesajları, hava durumu istekleri.</li>
<li><b>ADS-B / uydu takip</b>: Konum.</li>
<li><b>Meteoroloji</b>: METAR, SPECI, TAF AMD, SIGMET güncellemeleri.</li>
<li><b>NOTAM</b> güncellemeleri ve ATFM/NM bilgileri.</li>
<li><b>Diğer masalar</b>: Varış istasyonu, MCC, crew control.</li></ul>
<h3>Yakıt kontrolü</h3>
<p>Ekip belirli noktalarda gerçek yakıtı (FOB, fuel on board) plandaki değerle karşılaştırır. Dispeçer de aynı karşılaştırmayı yapar:</p>
<ul><li>Gerçek &lt; plan ise: Contingency harcanıyor. Neden? Rüzgâr mı, seviye mi, sapma mı?</li>
<li>Bu eğilim varışta ne bırakır? Alternat ve final reserve korunuyor mu?</li></ul>
<h3>Proaktif bilgi verme</h3>
<p>İyi bir dispeçer, ekip sormadan önce bilgi verir: "EDDM'de sis başladı, LVP bekleniyor. Alternatları izliyorum." Bu, ekibin <b>durum farkındalığını</b> yükseltir (Ders 7.1) ve kararın sakin bir anda verilmesini sağlar.</p>`,
quiz:[{q:'Seyir sırasında gerçek FOB, planlanan FOB\'un 300 kg altında. İlk düşünülmesi gereken nedir?',opts:['Hemen divert','Sapmanın nedeni ve varışta kalacak yakıta etkisi','Görmezden gel','Seviyeyi yükselt'],a:1,why:'Önce nedeni ve eğilimi anla; contingency bu tür sapmalar içindir.'},
 {q:'ACARS hangi bilgiyi otomatik iletir?',opts:['Yolcu isimlerini','OOOI zamanları ve pozisyon/yakıt raporlarını','Kokpit ses kaydını','NOTAM üretimini'],a:1,why:'OOOI ve rapor mesajları ACARS ile gelir.'}]});

lesson({id:'6.2',mod:'m6',lv:3,t:'Uçuş içi yakıt yönetimi: bingo, MIN FUEL, MAYDAY FUEL',min:10,step:9,body:`
<h3>Bingo fuel</h3>
<p>Bekleme veya gecikme sırasında, alternata güvenle gidebilmek için ayrılmak zorunda olunan yakıt seviyesidir:</p>
<p class="mono">Bingo = alternate fuel (o anki alternata) + final reserve fuel</p>
<p>Bekleme süresi, mevcut yakıtla bingo arasındaki farktan gelir:</p>
<p class="mono">Bekleme süresi (dk) = (FOB − bingo) ÷ bekleme yakıt akışı (kg/dk)</p>
<h3>Örnek</h3>
<p>FOB 3.250 kg, alternat LKPR (1.481 kg), FRF 1.116 kg → bingo 2.597 kg. Bekleme akışı ~38 kg/dk → (3.250 − 2.597) / 38 ≈ <b>17 dakika</b>. ATC 28 dakikalık gecikme veriyorsa, ekibin yaklaşık 17. dakikada Prag'a ayrılması gerekir.</p>
<h3>ICAO yakıt ilanları</h3>
<ul><li><b>MINIMUM FUEL</b>: Ekip belirli bir meydana inmeye taahhüt etmiştir ve planlanan iniş yakıtında küçük bir değişiklik bile final reserve'in altına inmeye yol açabilir. Bu bir acil durum değil, ATC'ye bir uyarıdır.</li>
<li><b>MAYDAY MAYDAY MAYDAY FUEL</b>: Güvenli inilebilecek en yakın meydana iniş yakıtının final reserve'in altında kalacağı hesaplanmıştır. Bu bir acil durumdur.</li></ul>
<p><span class="ref">CAT.OP.MPA.185</span> <span class="ref">ICAO Annex 6 Part I</span></p>
<h3>Alternatı değiştirmek</h3>
<p>Planlanan alternat bozulursa (hava, NOTAM) uçuş sırasında yeni bir alternat seçilir ve bingo yeniden hesaplanır. Daha uzak alternat daha yüksek bingo, yani <b>daha kısa bekleme</b> demektir. Daha yakın ama marjinal bir alternat daha uzun bekleme sağlar ama risk taşır. Bu, dispeçerin en tipik ileri seviye ikilemidir.</p>
<h3>Sık yapılan hata</h3>
<p>"Birazdan yaklaşma izni gelir" umuduyla bingo'yu geçmek. Bu <b>plan continuation bias</b>'ın (Ders 7.2) klasik örneğidir ve MAYDAY FUEL'a giden yoldur.</p>`,
quiz:[{q:'FOB 3.000, alternate fuel 1.000, FRF 1.100, bekleme akışı 36 kg/dk. Yaklaşık kaç dk beklenebilir?',opts:['25','50','83','14'],a:0,why:'Bingo 2.100; (3.000 − 2.100)/36 = 25 dk.'},
 {q:'"MAYDAY FUEL" ne zaman ilan edilir?',opts:['Bingo\'ya gelindiğinde','En yakın uygun meydana iniş yakıtının FRF\'in altında kalacağı hesaplandığında','Contingency bittiğinde','Yakıt uyarı ışığı yanınca'],a:1,why:'Final reserve\'in altına inilecekse acil durumdur.'}]});

lesson({id:'6.3',mod:'m6',lv:3,t:'Divert kararı ve IROPS koordinasyonu',min:10,step:9,body:`
<h3>Divert kimin kararı?</h3>
<p>Uçuştaki son karar kaptanındır. Dispeçerin görevi en iyi kararın verilebilmesi için doğru bilgiyi, doğru zamanda, karşılaştırılabilir seçenekler halinde sunmaktır.</p>
<h3>Bir divert değerlendirmesinde ne olmalı?</h3>
<ul><li>Varış meydanı: beklenen gecikme (EAT), trend, kapasite, LVP.</li>
<li>Alternat adayları: <b>operasyon minimaları</b>na göre hava, kullanılabilir yaklaşmalar, NOTAM, ekip yetkisi, açık olma saatleri.</li>
<li>Yakıt: her aday için bingo ve bekleme süresi.</li>
<li>Ticari ve operasyonel sonuç: yolcu handling, otel, ekip görev süresi, uçağın sonraki seferi, bakım imkânı.</li></ul>
<h3>Planlama minimaları ile operasyon minimaları</h3>
<p>Planlamada alternatlar marjlı minimalarla seçilir. Uçuş sırasında ise operasyon minimaları geçerlidir. EDDN, planlamada 880 ft gerektiriyordu ve 600 ft tahminle elenmişti. Uçuş sırasında ise RNP yaklaşmasının 480 ft'lik MDH'ı ile kullanılabilir hale gelir. Ama marj incedir; trend dikkatle izlenmelidir.</p>
<h3>IROPS koordinasyonu</h3>
<p>Bir divert, OCC'nin tüm masalarını harekete geçirir: varış istasyonu (handling, yakıt, yolcu), crew control (görev süresi, otel), MCC (teknik destek), network (sonraki sefer, yedek uçak). İyi bir dispeçer kararı verdirirken sonraki adımları da başlatır.</p>
<h3>Erken karar, sakin karar</h3>
<p>Sıkıştıktan sonra verilen kararlar daha az seçenekle ve daha fazla stresle verilir. Bilgiyi erken toplamak ve seçenekleri önceden hazırlamak, insan faktörleri açısından da en etkili önlemdir.</p>`,
quiz:[{q:'Uçuş içinde alternat değerlendirilirken hangi minimalar esastır?',opts:['Planlama minimaları','Operasyon minimaları','VFR minimaları','Kalkış minimaları'],a:1,why:'Planlama marjları planlama aşaması içindir; uçuşta operasyon minimaları uygulanır.'},
 {q:'Bir divert sonrası crew control\'ün öncelikli sorusu nedir?',opts:['Yakıt fiyatı','Ekibin görev süresi limitleri ve konaklama','NOTAM','Rüzgâr'],a:1,why:'FTL limitleri ve ekibin sonraki görevleri planlanmalıdır.'}]});

/* ---------- MODÜL 7 ---------- */
lesson({id:'7.1',mod:'m7',lv:3,t:'Durum farkındalığı ve karar modelleri',min:10,body:`
<h3>Durum farkındalığı (Endsley)</h3>
<p>Mica Endsley'nin (1995) modeli durum farkındalığını üç düzeyde tanımlar:</p>
<ol><li><b>Algı</b>: Ne oluyor? (EDDM SPECI'sinde FG var.)</li><li><b>Anlama</b>: Bu ne demek? (LVP başlayacak, kapasite düşecek.)</li><li><b>Öngörü</b>: Ne olacak? (Uçağımız 90 dk sonra varınca 25–30 dk bekleyecek; alternatlar da etkilenebilir.)</li></ol>
<p>Dispeçerlikteki hataların büyük kısmı algı düzeyindedir: bilgi oradaydı ama fark edilmedi (NOTAM yorgunluğu). Diğer önemli kısım ise öngörü düzeyindedir: bilgi fark edildi ama sonuçları ileri taşınmadı.</p>
<h3>Yapılandırılmış karar modelleri</h3>
<p><b>DODAR</b> (British Airways):</p>
<ul><li><b>D</b>iagnose: Sorun ne?</li><li><b>O</b>ptions: Seçenekler neler?</li><li><b>D</b>ecide: Karar.</li><li><b>A</b>ssign: Görev dağılımı.</li><li><b>R</b>eview: Gözden geçir. Plan hâlâ geçerli mi?</li></ul>
<p>T-DODAR başa <b>Time</b> ekler: Ne kadar zamanım var?</p>
<p><b>FOR-DEC</b> (DLR/Lufthansa): Facts, Options, Risks & benefits, Decision, Execution, Check.</p>
<h3>Dispeçere uyarlanmış hali</h3>
<p>Senaryodaki sis durumu için: <i>Zaman</i>: varışa 70 dk, bekleme süresi yakıtla sınırlı. <i>Teşhis</i>: varışta LVP + alternat bozuldu. <i>Seçenekler</i>: EDDN (yakın, marjinal), LKPR (uzak, sağlam), bekleme. <i>Karar ve atama</i>: yeni alternat, bingo hesabı, ekibe ACARS, istasyonu uyar. <i>Gözden geçirme</i>: EDDN trendi, EAT güncellemeleri.</p>`,
quiz:[{q:'Endsley modelinde "Uçağımız varınca 30 dk bekleyecek" hangi düzeydir?',opts:['Algı','Anlama','Öngörü','Eylem'],a:2,why:'Geleceğe yönelik projeksiyon üçüncü düzeydir.'},
 {q:'DODAR\'daki son adım "Review" neden önemlidir?',opts:['Raporlama için','Durum değiştikçe kararın hâlâ geçerli olup olmadığını kontrol etmek için','Yasal zorunluluk','Ekibi suçlamak için'],a:1,why:'Kararlar değişen koşullara göre yeniden değerlendirilmelidir.'}]});

lesson({id:'7.2',mod:'m7',lv:3,t:'Yanlılıklar, hata ve DRM',min:11,body:`
<h3>Plan continuation bias</h3>
<p>İnsanlar, koşullar değişse bile başlangıçtaki plana devam etme eğilimindedir. Hedefe yaklaştıkça bu eğilim güçlenir ("get-there-itis"). NASA'nın kaza analizleri bu yanlılığı birçok yaklaşma ve iniş kazasında önemli bir etken olarak tanımlar. Dispeçerlikteki karşılığı, bingo'yu geçip beklemeye devam etmek ya da bozulan alternatı değiştirmemektir.</p>
<h3>Diğer yanlılıklar</h3>
<ul><li><b>Doğrulama yanlılığı</b>: Mevcut kararı destekleyen bilgiyi aramak, çelişeni küçümsemek. "TAF hâlâ 8.000 m diyor" demek, SPECI'deki sisi görmezden gelmektir.</li>
<li><b>Çapa etkisi</b>: İlk sayıya takılmak ("15 dk bekleme bekleniyordu").</li>
<li><b>Otomasyon yanlılığı</b>: Planlama sisteminin çıktısını sorgulamamak.</li>
<li><b>Normalleşme</b>: "Hep böyle yapıyoruz" ile risklerin görünmez olması.</li></ul>
<h3>Hata modeli: İsviçre peyniri</h3>
<p>James Reason'ın modeline göre kazalar, savunma katmanlarındaki deliklerin aynı anda hizalanmasıyla oluşur. Dispeçer bu katmanlardan biridir: MEL kısıtını yakalayan, kapanan ILS'i fark eden, bingo'yu hatırlatan kişi.</p>
<h3>İş yükü ve yorgunluk</h3>
<p>Aynı anda çok sayıda uçuşu izleyen bir dispeçerin dikkati bölünür. IROPS anlarında iş yükü katlanır. Vardiya düzeni ve gece çalışması yorgunluk riski taşır. Bu nedenle bazı operatörler yorgunluk risk yönetim sistemlerini (FRMS) OCC'ye de uygular.</p>
<h3>DRM: Dispatch Resource Management</h3>
<p>CRM'in dispeçerliğe uyarlanmış halidir. FAA'nın AC 121-32 danışma genelgesi bu eğitimi tanımlar. İçeriği: iletişim, ekip çalışması, karar verme, durum farkındalığı ve iş yükü yönetimi. Dispeçer ile kaptan arasındaki net, öngörülebilir iletişim en güçlü güvenlik araçlarından biridir.</p>
<h3>Bu simülasyonda ne ölçülecek?</h3>
<p>Faz 6'da karar süreleri, hangi bilgi panellerinin açıldığı ve iş yükü altındaki hata oranları kaydedilecek. Böylece simülasyon, dispeçer karar verme süreçlerini incelemek için bir araştırma aracına dönüşebilir.</p>`,
quiz:[{q:'Bekleme sırasında "Birazdan sıramız gelir" diyerek bingo\'yu geçmek hangi yanlılığa örnektir?',opts:['Çapa etkisi','Plan continuation bias','Otomasyon yanlılığı','Halo etkisi'],a:1,why:'Değişen koşullara rağmen orijinal plana devam etme eğilimi.'},
 {q:'Reason\'ın İsviçre peyniri modelinde kaza nasıl oluşur?',opts:['Tek bir kişinin hatasıyla','Savunma katmanlarındaki zayıflıkların aynı anda hizalanmasıyla','Sadece teknik arızayla','Şans eseri'],a:1,why:'Birden çok katmandaki deliklerin hizalanması.'}]});

/* ---------- interaktif araçlar ---------- */
const TOOLS={
 tas:{t:'Hesaplayıcı: ISA, ses hızı ve TAS',f:[['fl','Uçuş seviyesi (FL)',300],['dev','ISA sapması (°C)',0],['m','Mach',0.78]],
  calc:v=>{const alt=v.fl*100;const isa=alt<36089?15-1.98*alt/1000:-56.5;const oat=isa+v.dev;const a=38.967854*Math.sqrt(oat+273.15);
   return `ISA sıcaklığı <b>${isa.toFixed(1)}°C</b> · gerçek sıcaklık <b>${oat.toFixed(1)}°C</b> · ses hızı <b>${a.toFixed(0)} kt</b> · TAS = ${v.m} × ${a.toFixed(0)} = <b>${(v.m*a).toFixed(0)} kt</b>`;}},
 wind:{t:'Hesaplayıcı: rüzgâr bileşenleri',f:[['wd','Rüzgâr yönü (°)',270],['ws','Rüzgâr hızı (kt)',14],['rw','Pist / rota yönü (°)',100]],
  calc:v=>{const th=rad(v.wd-v.rw);const h=v.ws*Math.cos(th),c=v.ws*Math.sin(th);
   return `${h>=0?'Karşı':'Kuyruk'} rüzgâr <b>${Math.abs(h).toFixed(0)} kt</b> · yan rüzgâr <b>${Math.abs(c).toFixed(0)} kt</b> ${Math.abs(c)<0.5?'':c>0?'(sağdan)':'(soldan)'}${h<-10?' · <b>Kuyruk rüzgârı 10 kt limitini aşıyor</b>':''}`;}},
 pm:{t:'Hesaplayıcı: planlama minimaları',f:[['ty','Yaklaşma tipi (B=1, A=2, circling=3)',1],['dh','DA/H veya MDA/H (ft)',200],['vis','RVR/VIS (m)',550],['fc','Tahmini tavan (ft)',600],['fv','Tahmini görüş (m)',5000]],
  calc:v=>{const b=v.ty===1;const c=v.dh+(b?200:400),vi=v.vis+(b?800:1500);const ok=v.fc>=c&&v.fv>=vi;
   return `Planlama minimaları: tavan ≥ <b>${c} ft</b>, görüş ≥ <b>${vi} m</b> → tahmin ${v.fc} ft / ${v.fv} m: <b>${ok?'UYGUN':'UYGUN DEĞİL'}</b>`;}},
 tank:{t:'Hesaplayıcı: tankering',f:[['pd','Kalkış yakıt fiyatı (USD/t)',780],['pa','Varış yakıt fiyatı (USD/t)',900],['q','Tankering miktarı (kg)',3000],['h','Uçuş süresi (saat)',2.4],['k','Taşıma cezası (%/saat)',3.5]],
  calc:v=>{const burn=v.q*v.k/100*v.h;const cost=v.q*v.pd/1000;const val=(v.q-burn)*v.pa/1000;const be=1-v.k/100*v.h;const net=val-cost;
   return `Ek yanma <b>${burn.toFixed(0)} kg</b> (≈ ${(burn*3.16).toFixed(0)} kg CO₂) · net ${net>=0?'kazanç':'kayıp'} <b>${Math.abs(net).toFixed(0)} USD</b> · fiyat oranı ${(v.pd/v.pa).toFixed(3)} / başabaş ${be.toFixed(3)}`;}}
};
