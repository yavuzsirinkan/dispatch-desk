/* ================= AKADEMİ 2 — lisans müfredatı genişletmesi ================= */
MODS.push(
 {id:'m8',t:'Hava hukuku ve mevzuat',d:'Chicago Sözleşmesi, ICAO ekleri, hava serbestlikleri, EASA/SHGM yapısı, AOC, Ops Manual ve ekip görev süreleri.'},
 {id:'m9',t:'Seyrüsefer ve hava sahası',d:'Koordinatlar, büyük daire, manyetik sapma, seyrüsefer yardımcıları, PBN, hava sahası sınıfları, AIP ve haritalar.'},
 {id:'m10',t:'Operasyonel prosedürler ve güvenlik',d:'Tehlikeli maddeler, güvenlik (security), kış operasyonları, acil durum müdahale planı.'},
 {id:'m11',t:'Haberleşme',d:'VHF/HF/SATCOM, ACARS ve CPDLC, frazeoloji, acil durum kodları.'},
 {id:'m12',t:'Kariyer ve sınav',d:'Türkiye\'de lisans yolu, sınav formatı, yetkinlikler ve hazırlık stratejisi.'});
const nl=o=>{o.quiz=o.quiz||[];L.push(o);};

/* ---------- Temeller ---------- */
nl({id:'1.5',mod:'m1',lv:1,t:'Fonetik alfabe, kısaltmalar ve havacılık İngilizcesi',min:10,body:`
<h3>Neden önemli?</h3><p>Dispeçerlik İngilizce yürüyen bir meslektir. METAR, NOTAM, ACARS, OFP ve mevzuatın büyük kısmı İngilizcedir. Lisans sınavında da soruların önemli bir kısmı İngilizce sorulur (Modül 12). Kısaltmaları tanımak, okuma hızını ve hatasız iletişimi doğrudan belirler.</p>
<h3>ICAO fonetik alfabesi</h3>
<table class="t"><tr><td>A Alfa</td><td>B Bravo</td><td>C Charlie</td><td>D Delta</td><td>E Echo</td><td>F Foxtrot</td><td>G Golf</td></tr>
<tr><td>H Hotel</td><td>I India</td><td>J Juliett</td><td>K Kilo</td><td>L Lima</td><td>M Mike</td><td>N November</td></tr>
<tr><td>O Oscar</td><td>P Papa</td><td>Q Quebec</td><td>R Romeo</td><td>S Sierra</td><td>T Tango</td><td>U Uniform</td></tr>
<tr><td>V Victor</td><td>W Whiskey</td><td>X X-ray</td><td>Y Yankee</td><td>Z Zulu</td><td colspan="2">3 "tree" · 5 "fife" · 9 "niner"</td></tr></table>
<h3>Sık kullanılan kısaltmalar</h3>
<table class="t"><tr><th>Kısaltma</th><th>Açılım</th><th>Anlam</th></tr>
<tr><td class="mono">EOBT / STD</td><td>Estimated Off-Block / Scheduled Time of Departure</td><td>Tahmini park yerinden ayrılış / tarifeli kalkış</td></tr>
<tr><td class="mono">ETA / EET</td><td>Estimated Time of Arrival / Elapsed Time</td><td>Tahmini varış / tahmini uçuş süresi</td></tr>
<tr><td class="mono">OFP</td><td>Operational Flight Plan</td><td>Operasyonel uçuş planı</td></tr>
<tr><td class="mono">FOB / TOF</td><td>Fuel On Board / Take-Off Fuel</td><td>Uçaktaki yakıt / kalkış yakıtı</td></tr>
<tr><td class="mono">PIC</td><td>Pilot-in-Command</td><td>Kaptan pilot</td></tr>
<tr><td class="mono">AOC</td><td>Air Operator Certificate</td><td>Hava işletme sertifikası</td></tr>
<tr><td class="mono">MEL / CDL</td><td>Minimum Equipment / Configuration Deviation List</td><td>Asgari teçhizat / konfigürasyon sapma listesi</td></tr>
<tr><td class="mono">LVP</td><td>Low Visibility Procedures</td><td>Düşük görüş prosedürleri</td></tr>
<tr><td class="mono">CTOT</td><td>Calculated Take-Off Time</td><td>Hesaplanmış kalkış zamanı (slot)</td></tr>
<tr><td class="mono">NOTOC</td><td>Notification to Captain</td><td>Kaptana tehlikeli madde bildirimi</td></tr>
<tr><td class="mono">WX / RWY / TWY</td><td>Weather / Runway / Taxiway</td><td>Hava / pist / taksi yolu</td></tr>
<tr><td class="mono">U/S, AVBL, CLSD</td><td>Unserviceable, Available, Closed</td><td>Arızalı, kullanılabilir, kapalı</td></tr></table>
<h3>İpucu</h3><p>NOTAM ve METAR'larda sözcük değil, kalıp tanımayı öğren. "RWY 16R/34L CLSD" bir kalıptır; ilk haftalarda bir kısaltma defteri tutmak okuma hızını birkaç kat artırır.</p>`,
quiz:[{q:'"TAF" gönderirken "9" rakamı telsizde nasıl söylenir?',opts:['Nine','Niner','Nein','Nain'],a:1,why:'ICAO telaffuzu "niner"dır; "nine" Almanca "nein" ile karışmasın diye.'},
 {q:'"NOTOC" neyi ifade eder?',opts:['NOTAM özeti','Kaptana tehlikeli madde bildirimi','Teknik kayıt defteri','Ekip listesi'],a:1,why:'Notification to Captain: uçağa yüklenen tehlikeli maddelerin kaptana yazılı bildirimidir.'},
 {q:'"U/S" ne demektir?',opts:['Kullanılabilir','Arızalı (unserviceable)','Ertelenmiş','Yeni'],a:1,why:'Unserviceable: hizmet dışı.'}]});

/* ---------- Hava hukuku ---------- */
nl({id:'8.1',mod:'m8',lv:1,t:'Chicago Sözleşmesi, ICAO ve ekler',min:12,body:`
<h3>Temel fikir</h3><p>Uluslararası sivil havacılık 1944 tarihli <b>Chicago Sözleşmesi</b>'ne dayanır. Sözleşme, her devletin kendi hava sahası üzerinde tam ve münhasır egemenliğe sahip olduğunu kabul eder ve 1947'de faaliyete geçen <b>ICAO</b>'yu (Uluslararası Sivil Havacılık Örgütü) kurar.</p>
<h3>SARPs ve ekler</h3><p>ICAO, <b>Standartlar ve Tavsiye Edilen Uygulamalar</b> (SARPs) yayımlar. Bunlar sözleşmenin <b>19 ekinde</b> (Annex) toplanır. Devletler standartlardan farklı uygularsa bunu ICAO'ya bildirir (fark bildirimi).</p>
<table class="t"><tr><th>Ek</th><th>Konu</th><th>Dispeçer için önemi</th></tr>
<tr><td>1</td><td>Personel lisanslama</td><td>Dispeçer lisansının bilgi alanları</td></tr><tr><td>2</td><td>Hava kuralları</td><td>Seviye seçimi, uçuş planı</td></tr>
<tr><td>3</td><td>Meteoroloji</td><td>METAR, TAF, SIGMET</td></tr><tr><td>4 / 15</td><td>Haritalar / Havacılık bilgi hizmetleri</td><td>AIP, NOTAM</td></tr>
<tr><td>6</td><td>Uçak işletmesi</td><td>Operasyonel kontrol, yakıt, alternat, dispeçer görevleri</td></tr><tr><td>8</td><td>Uçuşa elverişlilik</td><td>Tip sertifikası, MMEL/MEL ile ilişki</td></tr>
<tr><td>10 / 11</td><td>Haberleşme / Hava trafik hizmetleri</td><td>ATS, frekanslar</td></tr><tr><td>12 / 13</td><td>Arama-kurtarma / Kaza kırım incelemesi</td><td>ERP, olay bildirimleri</td></tr>
<tr><td>14</td><td>Havaalanları</td><td>Pist, ışıklandırma, RFFS</td></tr><tr><td>17 / 18</td><td>Güvenlik / Tehlikeli maddeler</td><td>Security, NOTOC</td></tr><tr><td>19</td><td>Emniyet yönetimi</td><td>SMS, raporlama kültürü</td></tr></table>
<h3>Hava serbestlikleri</h3><p>Ticari trafik hakları ikili anlaşmalarla verilir:</p>
<ol><li>Yabancı ülke üzerinden iniş yapmadan geçme.</li><li>Ticari olmayan teknik iniş (yakıt, bakım).</li><li>Kendi ülkesinden yabancı ülkeye yolcu/kargo taşıma.</li><li>Yabancı ülkeden kendi ülkesine taşıma.</li><li>Kendi ülkesinden başlayan ya da biten bir seferde iki yabancı ülke arasında taşıma.</li><li>Kendi ülkesi üzerinden iki yabancı ülke arasında taşıma (3 + 4 birleşimi; aktarma hub modeli).</li><li>Kendi ülkesine bağlantısı olmadan iki yabancı ülke arasında taşıma.</li><li>Ardışık kabotaj: kendi ülkesinden başlayan seferin yabancı ülke içinde iç hat bacağı.</li><li>Bağımsız kabotaj: yabancı ülke içinde iç hat seferi.</li></ol>
<p>1. ve 2. serbestlik çok taraflı Transit Anlaşması ile geniş ölçüde verilir. Diğerleri ikili anlaşma konusudur. Dispeçer için pratik sonuç: <b>overflight ve iniş izinleri</b>. Bazı ülkeler önceden izin ister ve izinsiz bir rota ya da teknik iniş operasyonel bir sorundur.</p>`,
quiz:[{q:'Dispeçerin görevlerini ve operasyonel kontrolü tanımlayan temel ICAO eki hangisidir?',opts:['Annex 1','Annex 6','Annex 14','Annex 17'],a:1,why:'Annex 6 (Operation of Aircraft) operasyonel kontrolü ve uçuş harekât uzmanının görevlerini tanımlar.'},
 {q:'İstanbul merkezli bir havayolunun Atina–Roma bacağında yolcu taşıması (İstanbul\'dan başlayan seferin devamı) hangi serbestliktir?',opts:['3.','5.','7.','9.'],a:1,why:'Kendi ülkesinden başlayan bir seferde iki yabancı ülke arasında taşıma 5. serbestliktir.'},
 {q:'Tehlikeli maddelerle ilgili ICAO eki hangisidir?',opts:['Annex 13','Annex 17','Annex 18','Annex 19'],a:2,why:'Annex 18: The Safe Transport of Dangerous Goods by Air.'}]});
nl({id:'8.2',mod:'m8',lv:2,t:'EASA, SHGM, AOC ve Operasyon El Kitabı',min:11,body:`
<h3>Avrupa yapısı</h3><p>AB'de temel çerçeve <b>Temel Tüzük</b>'tür (Regulation (EU) 2018/1139). Hava operasyonları ise <b>Air OPS</b> tüzüğüyle (Regulation (EU) 965/2012) düzenlenir. Air OPS ekleri:</p>
<table class="t"><tr><th>Ek</th><th>Bölüm</th><th>Kapsam</th></tr><tr><td>II</td><td>Part-ARO</td><td>Otorite gereklilikleri</td></tr><tr><td>III</td><td>Part-ORO</td><td>Organizasyon gereklilikleri: yönetim sistemi, MEL, ekip, FTL</td></tr>
<tr><td>IV</td><td>Part-CAT</td><td>Ticari hava taşımacılığı: operasyon prosedürleri, yakıt, alternat, performans</td></tr><tr><td>V</td><td>Part-SPA</td><td>Özel onaylar: ETOPS, LVO, PBN, RVSM, tehlikeli maddeler</td></tr>
<tr><td>VI–VIII</td><td>NCC, NCO, SPO</td><td>Ticari olmayan ve özel operasyonlar</td></tr></table>
<p>Her kuralın yanında <b>AMC</b> (kabul edilebilir uyum yöntemi) ve <b>GM</b> (rehber materyal) bulunur. AMC'ye uyan operatör kurala uymuş sayılır; farklı bir yöntem için alternatif uyum yöntemi onayı gerekir.</p>
<h3>Türkiye</h3><p>Türkiye'de otorite SHGM'dir ve kurallarını büyük ölçüde EASA ile uyumlu ulusal düzenlemeler olarak yayımlar. Dispeçer lisansı SHY-UHU yönetmeliği ile düzenlenir (Modül 12).</p>
<h3>AOC ve Ops Manual</h3><p>Ticari taşımacılık için operatörün bir <b>AOC</b>'si olmalıdır. AOC'nin eki olan operasyon şartnamesi (OpSpecs) hangi uçaklarla, hangi bölgelerde ve hangi özel onaylarla uçulabileceğini gösterir (örneğin ETOPS 120, CAT IIIA, RNP AR).</p>
<p><b>Operasyon El Kitabı (Ops Manual)</b> dört bölümdür:</p>
<ul><li><b>Part A, Genel:</b> Politikalar, yakıt politikası, operasyonel kontrol, FTL, dispeçer görevleri.</li><li><b>Part B, Uçak:</b> Tipe özgü prosedürler, performans, ağırlık-denge, MEL.</li>
<li><b>Part C, Rota ve meydanlar:</b> Meydan kategorileri, minimalar, rota bilgileri.</li><li><b>Part D, Eğitim:</b> Personel eğitim programları.</li></ul>
<p>Dispeçerin günlük işi büyük ölçüde Part A ve Part C'den yürür. Simülasyondaki "şirket havalimanı kategorisi C" bilgisi Part C'den gelir.</p>
<h3>Operasyonel kontrol</h3><p>Operatör bir operasyonel kontrol sistemi kurmak zorundadır <span class="ref">ORO.GEN.110</span>. Uçuşun başlatılması, devamı ve yönünün değiştirilmesi bu sistemin konusudur. Dispeçer (uçuş harekât uzmanı) bu sistemin uçuş başına yürütücüsüdür.</p>`,
quiz:[{q:'Ticari hava taşımacılığının operasyon prosedürlerini (yakıt, alternat, performans) içeren EASA bölümü hangisidir?',opts:['Part-ORO','Part-CAT','Part-SPA','Part-ARO'],a:1,why:'Part-CAT (Ek IV) ticari hava taşımacılığı operasyonlarını düzenler.'},
 {q:'Ops Manual\'da meydan kategorileri ve rota bilgileri hangi bölümdedir?',opts:['Part A','Part B','Part C','Part D'],a:2,why:'Part C: Route/role/area and aerodrome instructions.'},
 {q:'AMC nedir?',opts:['Zorunlu kural metni','Kurala uyumun kabul edilebilir yöntemi','Uçak bakım kaydı','Bir ATC talimatı'],a:1,why:'Acceptable Means of Compliance: uyulduğunda kurala uyulmuş sayılan yöntem.'}]});
nl({id:'8.3',mod:'m8',lv:2,t:'Ekip görev ve dinlenme süreleri (FTL)',min:12,body:`
<h3>Neden dispeçeri ilgilendirir?</h3><p>Rötar, divert ya da IROPS her zaman bir soruyu doğurur: <b>Bu ekip bu uçuşu yasal olarak tamamlayabilir mi?</b> Crew control bu hesabı yapar; dispeçer ise riski erken görmeli ve plan değişikliklerinde FTL etkisini akılda tutmalıdır.</p>
<h3>Temel kavramlar</h3><ul><li><b>FDP (Flight Duty Period):</b> Rapor saatinden son sektörün on-block'una kadar geçen süre.</li><li><b>Görev süresi:</b> Ekibin işveren adına çalıştığı tüm süre.</li>
<li><b>Aklimatize:</b> Ekibin bulunduğu saat dilimine uyum durumu.</li><li><b>WOCL (Window of Circadian Low):</b> 02:00–05:59 arası, yorgunluğun en yüksek olduğu dilim.</li></ul>
<h3>Azami günlük FDP (EASA, aklimatize ekip)</h3><p>Rapor saatine ve sektör sayısına bağlıdır. 1–2 sektör için:</p>
<table class="t"><tr><th>Rapor saati (yerel)</th><th class="r">1–2 sektör</th></tr><tr><td>06:00–13:29</td><td class="r">13:00</td></tr><tr><td>13:30–16:59</td><td class="r">12:45 → 11:15 (her 30 dk'da 15 dk azalır)</td></tr>
<tr><td>17:00–04:59</td><td class="r">11:00</td></tr><tr><td>05:00–05:59</td><td class="r">12:00 → 12:45 (her 15 dk'da 15 dk artar)</td></tr></table>
<p>Üçüncü sektörden itibaren <b>her sektör için 30 dakika</b> düşülür; azami FDP 9 saatin altına inmez. <span class="ref">ORO.FTL.205</span></p>
<h3>Kümülatif limitler</h3><ul><li>Görev: 7 günde 60 saat, 14 günde 110 saat, 28 günde 190 saat.</li><li>Uçuş süresi: 28 günde 100 saat, takvim yılında 900 saat, 12 ayda 1000 saat.</li></ul>
<h3>Dinlenme</h3><p>Asgari dinlenme, önceki görev süresi kadar ya da ana üste 12 saat, üs dışında 10 saattir (hangisi büyükse). Belirli aralıklarla iki yerel gece içeren 36 saatlik uzatılmış dinlenme verilir.</p>
<h3>Kaptan takdiri ve FRM</h3><p>Öngörülemeyen durumlarda kaptan FDP'yi sınırlı ölçüde uzatabilir. Bu bir hak değil, emniyet değerlendirmesidir ve raporlanır. Operatörler FTL'i yorgunluk risk yönetimiyle (FRM) birlikte yürütür <span class="ref">ORO.FTL.120</span>.</p>
<h3>Örnek</h3><p>Ekip yerel 07:15'te rapor veriyor, 4 sektör uçacak: 13:00 − 2 × 0:30 = <b>12:00</b> azami FDP → en geç 19:15'te son sektör on-block olmalı. Üçüncü sektörde 90 dakikalık rötar, dördüncü sektörün iptalini ya da ekip değişimini gündeme getirebilir.</p>
<p class="note">Değerler EASA ORO.FTL temel tablosunun özetidir; operatörün onaylı FTL şeması (bölünmüş görev, standby gibi) ek kurallar içerir.</p>`,
quiz:[{q:'Aklimatize ekip yerel 08:00\'de rapor veriyor ve 3 sektör uçacak. Azami FDP nedir?',opts:['13:00','12:30','12:00','11:00'],a:1,why:'06:00–13:29 arası rapor: 13:00. Üçüncü sektör için 30 dk düşülür → 12:30.'},
 {q:'WOCL hangi saat aralığıdır?',opts:['00:00–03:59','02:00–05:59','04:00–07:59','22:00–01:59'],a:1,why:'Window of Circadian Low: 02:00–05:59.'},
 {q:'28 günlük kümülatif uçuş süresi limiti nedir?',opts:['60 saat','100 saat','190 saat','900 saat'],a:1,why:'Uçuş süresi 28 günde 100 saat; 190 saat görev süresi limitidir.'}]});

/* ---------- Seyrüsefer ve hava sahası ---------- */
nl({id:'9.1',mod:'m9',lv:1,t:'Koordinatlar, büyük daire, manyetik sapma, saat dilimleri',min:12,body:`
<h3>Koordinatlar</h3><p>Enlem ekvatordan kuzey-güney açısal uzaklıktır (0–90°), boylam Greenwich'ten doğu-batı açısal uzaklıktır (0–180°). OFP ve NOTAM'larda <span class="mono">4821N01147E</span> gibi yazılır: 48°21' kuzey, 11°47' doğu.</p>
<p><b>1 derece enlem = 60 NM</b>, 1 dakika enlem = 1 NM. Boylam dereceleri ise kutuplara doğru daralır: bir derece boylam ≈ 60 × cos(enlem) NM. 48° enlemde ≈ 40 NM.</p>
<h3>Büyük daire ve loksodrom</h3><p>İki nokta arasındaki en kısa yol, merkezi dünyanın merkezi olan <b>büyük daire</b> yayıdır. Mercator haritasında eğri görünür ve rotası (yönü) sürekli değişir. <b>Loksodrom</b> (rhumb line) ise meridyenleri hep aynı açıyla keser; haritada düz görünür ama daha uzundur. Uzun menzilde fark yüzlerce mil olabilir; planlama sistemleri büyük daireye dayalı hesap yapar.</p>
<h3>Manyetik sapma</h3><p>Pusula manyetik kuzeyi gösterir. Gerçek kuzey ile arasındaki açı <b>manyetik sapma</b>dır (variation). Doğu sapmada manyetik yön = gerçek yön − sapma; batı sapmada manyetik yön = gerçek yön + sapma. Kısa formül: "East is least, West is best."</p>
<p>Dispeçer için sonuç: METAR/TAF rüzgârı <b>gerçek</b> kuzeye göredir; pistler ve ATIS rüzgârı <b>manyetiktir</b>. Yarım daire kuralı da <b>manyetik</b> rotaya göre uygulanır.</p>
<h3>Saat dilimleri</h3><p>Dünya 360°/24 saat = her 15° bir saattir. Havacılık UTC kullanır ama ekip dinlenmesi, meydan açılış saatleri ve yolcu bilgilendirmesi yerel saatle ilgilidir. Yaz saati uygulaması farkı her yıl iki kez değiştirir.</p>
<h3>Örnek</h3><p>İstanbul (UTC+3) 14:20 kalkış, uçuş süresi 3:10, Londra (kışın UTC+0). Varış: 11:20Z + 3:10 = 14:30Z = Londra yerel 14:30.</p>`,
quiz:[{q:'Enlemde 3 derecelik fark kaç NM eder?',opts:['60','120','180','300'],a:2,why:'1° enlem = 60 NM → 3 × 60 = 180 NM.'},
 {q:'Gerçek rota 290°, sapma 5° doğu. Manyetik rota kaçtır?',opts:['285°','290°','295°','275°'],a:0,why:'Doğu sapma: manyetik = gerçek − sapma → 290 − 5 = 285°.'},
 {q:'Büyük daire rotası Mercator haritasında nasıl görünür?',opts:['Düz çizgi','Eğri','Daire','Görünmez'],a:1,why:'Büyük daire en kısa yoldur ama Mercator\'da eğri görünür; düz görünen loksodromdur.'}]});
nl({id:'9.2',mod:'m9',lv:2,t:'Seyrüsefer yardımcıları, PBN, SID ve STAR',min:12,body:`
<h3>Yer tabanlı yardımcılar</h3><table class="t"><tr><th>Sistem</th><th>Frekans</th><th>Verdiği bilgi</th></tr>
<tr><td>NDB</td><td>LF/MF (190–1750 kHz)</td><td>Yön (ADF ile); eski, giderek kaldırılıyor</td></tr><tr><td>VOR</td><td>VHF 108–117.95 MHz</td><td>İstasyona göre manyetik radyal</td></tr>
<tr><td>DME</td><td>UHF</td><td>Eğik mesafe (slant range), NM</td></tr><tr><td>ILS</td><td>Localizer VHF 108.10–111.95; glide path UHF</td><td>Yanal ve dikey yaklaşma rehberliği (tipik 3°)</td></tr></table>
<h3>GNSS ve PBN</h3><p>Uydu seyrüseferi (GPS, Galileo) ile <b>performansa dayalı seyrüsefer</b> (PBN) yaygınlaştı. PBN'de rota bir istasyona değil, gereken seyrüsefer doğruluğuna göre tanımlanır.</p>
<ul><li><b>RNAV 10 / RNP 4:</b> Okyanus ve uzak bölgeler.</li><li><b>RNAV 5:</b> Avrupa en-route (eski adıyla B-RNAV).</li><li><b>RNAV 1 / RNP 1:</b> Terminal sahalar, SID ve STAR.</li>
<li><b>RNP APCH:</b> LNAV (2D, Tip A); LNAV/VNAV (3D, DA/H genelde 250 ft üzerinde olduğundan çoğunlukla Tip A); LPV (3D, DA/H 250 ft altındaysa Tip B).</li><li><b>RNP AR APCH:</b> Özel onay gerektiren, dar alanlı yaklaşmalar.</li></ul>
<p><b>RNP</b> ile <b>RNAV</b> farkı: RNP'de uçak, seyrüsefer performansını kendi izler ve uyarı verir (on-board performance monitoring and alerting).</p>
<h3>Dispeçerin işi</h3><ul><li>Uçağın PBN onayları FPL madde 10 ve 18'de (PBN/…) doğru yazılmalı.</li><li>MEL'de bir GNSS alıcısı veya FMS arızası, RNP yaklaşmaları ve bazı rotaları kullanılamaz yapar. Alternat seçimi buna göre değişir.</li>
<li>GNSS kesintisi (jamming) NOTAM'ları, özellikle bazı bölgelerde, RNP yaklaşmalarının ve hatta rotaların kullanılabilirliğini etkiler.</li></ul>
<h3>SID ve STAR</h3><p><b>SID</b> (Standard Instrument Departure) kalkıştan en-route yapıya, <b>STAR</b> (Standard Terminal Arrival Route) en-route yapıdan yaklaşmanın başlangıcına kadar olan standart prosedürlerdir. Pist yönü değişince kullanılan SID/STAR, dolayısıyla mesafe ve yakıt da değişir. Planlama sistemleri bunu "SID/STAR payı" olarak hesaplar.</p>`,
quiz:[{q:'DME hangi bilgiyi verir?',opts:['Manyetik radyal','Eğik mesafe','Glide path açısı','Rüzgâr'],a:1,why:'DME, uçak ile istasyon arasındaki eğik (slant) mesafeyi verir.'},
 {q:'RNP APCH LNAV hangi yaklaşma tipidir?',opts:['Tip A (2D)','Tip B (3D)','CAT II','Circling'],a:0,why:'LNAV yalnızca yanal rehberlik verir: 2D, Tip A. LPV ve LNAV/VNAV 3D\'dir.'},
 {q:'GNSS alıcısı MEL\'e girdi. Dispeçer için ilk soru nedir?',opts:['Yakıt fiyatı','RNP yaklaşmalarına ve PBN rotalarına bağımlı bir planlama var mı?','Ekip yemeği','Kabin sıcaklığı'],a:1,why:'GNSS kaybı RNP yaklaşmalarını ve bazı rotaları kullanılamaz yapabilir; alternat ve rota seçimi etkilenir.'}]});
nl({id:'9.3',mod:'m9',lv:2,t:'Hava sahası sınıfları ve hava trafik hizmetleri',min:11,body:`
<h3>Hava sahası yapısı</h3><p>Hava sahası FIR'lara (uçuş bilgi bölgesi), yüksek irtifada bazen UIR'lara ayrılır. Kontrollü sahalar: <b>CTR</b> (meydan çevresi, yerden başlar), <b>TMA</b> (terminal kontrol sahası, birkaç meydanı kapsar), <b>CTA</b> ve hava yolları.</p>
<h3>ICAO hava sahası sınıfları</h3><table class="t"><tr><th>Sınıf</th><th>Uçuşlar</th><th>Ayırma</th></tr>
<tr><td>A</td><td>Yalnız IFR</td><td>Tüm uçuşlar ATC tarafından ayrılır</td></tr><tr><td>B</td><td>IFR ve VFR</td><td>Tüm uçuşlar ayrılır</td></tr>
<tr><td>C</td><td>IFR ve VFR</td><td>IFR, IFR ve VFR'den ayrılır; VFR, IFR'den ayrılır</td></tr><tr><td>D</td><td>IFR ve VFR</td><td>IFR, IFR'den ayrılır; diğerlerine trafik bilgisi</td></tr>
<tr><td>E</td><td>IFR ve VFR</td><td>IFR, IFR'den ayrılır; VFR kontrolsüz</td></tr><tr><td>F / G</td><td>IFR ve VFR</td><td>Kontrolsüz: tavsiye (F) veya yalnız uçuş bilgisi (G)</td></tr></table>
<h3>Hava trafik hizmetleri</h3><ul><li><b>ATC:</b> Meydan (kule), yaklaşma ve saha kontrol. Ayırma ve trafik akışı sağlar.</li><li><b>FIS:</b> Uçuş bilgi hizmeti.</li><li><b>Alerting:</b> Arama-kurtarmanın tetiklenmesi.</li></ul>
<h3>Ayırma (genel değerler)</h3><p>Dikey: 1000 ft (FL290–FL410 RVSM dahil), RVSM üstünde 2000 ft. Radar ile yatay ayırma tipik olarak saha kontrolde 5 NM, terminalde 3 NM'dir. Ayırma kapasiteyi belirler. Kapasite talebi karşılayamayınca ATFM devreye girer (Ders 4.2).</p>
<h3>RVSM</h3><p>FL290–FL410 arasında 1000 ft dikey ayırma, yalnızca RVSM onaylı uçak ve operatörlere açıktır <span class="ref">SPA.RVSM</span>. Bir irtifa ölçer veya otopilot irtifa tutma arızası RVSM'yi kaybettirir. Uçak FL290 altında uçmak zorunda kalır ve yakıt dramatik şekilde artar.</p>`,
quiz:[{q:'Hangi sınıf hava sahasında yalnızca IFR uçuşlarına izin verilir?',opts:['A','C','E','G'],a:0,why:'A sınıfı hava sahası yalnız IFR uçuşlara açıktır.'},
 {q:'RVSM kapsamında dikey ayırma kaç fittir?',opts:['500','1000','2000','4000'],a:1,why:'FL290–FL410 arasında 1000 ft.'},
 {q:'Bir uçağın RVSM onayı MEL kalemi nedeniyle düştü. Planlamaya etkisi nedir?',opts:['Yok','FL290 altında uçmak; yakıtın ve sürenin artması','Sadece gündüz uçuşu','Alternat gerekmez'],a:1,why:'RVSM dışı uçak RVSM sahasına giremez; alçak seviyede yakıt tüketimi belirgin şekilde artar.'}]});
nl({id:'9.4',mod:'m9',lv:2,t:'AIP, AIRAC ve havacılık haritaları',min:10,body:`
<h3>AIP</h3><p>Her devletin <b>Havacılık Bilgi Yayını</b> (AIP) üç kısımdır: <b>GEN</b> (genel, kurallar, ücretler), <b>ENR</b> (en-route: hava sahası, rotalar, kısıtlı sahalar) ve <b>AD</b> (meydanlar: pistler, prosedürler, haritalar). Kalıcı değişiklikler <b>AIP AMDT</b>, geçici uzun süreli değişiklikler <b>AIP SUP</b>, idari ve açıklayıcı bilgiler <b>AIC</b> ile yayımlanır. Kısa süreli ve acil değişiklikler NOTAM'dır.</p>
<h3>AIRAC döngüsü</h3><p>Önemli değişiklikler, dünya çapında ortak <b>28 günlük AIRAC</b> tarihlerinde yürürlüğe girer. Böylece planlama sistemleri, FMS veritabanları ve haritalar aynı gün güncellenir. Dispeçer için önemli olan, AIRAC geçiş günlerinde FMS veritabanı ile planlama sisteminin aynı döngüde olduğunu bilmektir.</p>
<h3>Harita türleri</h3><ul><li><b>En-route haritaları:</b> Hava yolları, waypoint'ler, MEA/MORA, FIR sınırları, frekanslar.</li><li><b>SID/STAR haritaları.</b></li>
<li><b>Yaklaşma haritaları (approach plate):</b> Üst kısımda frekanslar ve MSA; ortada plan görünümü; altta profil, minimalar ve pas geçme prosedürü.</li><li><b>Meydan haritaları:</b> Pistler, taksi yolları, park yerleri.</li></ul>
<h3>Minimum irtifalar</h3><ul><li><b>MEA:</b> Hava yolu segmentinde seyrüsefer kapsamı ve engel aşmayı garanti eden asgari irtifa.</li><li><b>MORA / Grid MORA:</b> Rota veya grid karesinde engel aşma irtifası.</li><li><b>MSA:</b> Yaklaşma haritasında, bir istasyon çevresinde 25 NM içindeki asgari emniyet irtifası.</li></ul>
<p>Basınç kaybı veya motor arızası senaryolarında MEA ve MORA, kaçış rotası planlamasının temelidir.</p>`,
quiz:[{q:'AIRAC döngüsü kaç gündür?',opts:['7','14','28','30'],a:2,why:'Dünya çapında ortak 28 günlük AIRAC döngüsü.'},
 {q:'Meydan pist ve prosedür bilgileri AIP\'nin hangi kısmındadır?',opts:['GEN','ENR','AD','SUP'],a:2,why:'AD (Aerodromes) kısmı.'},
 {q:'Yaklaşma haritasındaki MSA neyi belirtir?',opts:['Minimum hız','Bir istasyon çevresinde 25 NM içinde asgari emniyet irtifasını','Maksimum seviye','Yakıt limiti'],a:1,why:'Minimum Sector Altitude: 25 NM yarıçap içinde engel aşma sağlayan asgari irtifa.'}]});

/* ---------- Uçak ---------- */
nl({id:'2.4',mod:'m2',lv:2,t:'Dispeçer için uçak sistemleri',min:12,body:`
<h3>Neden sistem bilgisi?</h3><p>Dispeçer uçak uçurmaz, ama MEL kalemlerinin, arıza raporlarının ve ekip taleplerinin operasyonel anlamını kavrayabilmelidir. Bir arızayı "bu, planımda neyi değiştirir?" sorusuyla okuyabilmek için temel sistem bilgisi şarttır.</p>
<h3>Motorlar ve APU</h3><p>Modern yolcu jetleri <b>turbofan</b> motor kullanır. İtkinin büyük kısmını fan (bypass havası) üretir. APU, kuyruktaki küçük bir türbindir: yerde elektrik ve basınçlı hava (klima, motor çalıştırma) sağlar ve uçuşta yedek güç kaynağıdır. APU arızalıysa varışta harici güç (GPU) ve hava start ünitesi (ASU) gerekir. ETOPS uçuşlarında APU kısıtları da vardır.</p>
<h3>Basınçlandırma</h3><p>Motorlardan alınan bleed havası, <b>pack</b>'lerde (klima üniteleri) şartlandırılıp kabine verilir. Kabin irtifası normal operasyonda yaklaşık 8000 ft'in altında tutulur. Bir pack arızası genellikle bir irtifa limiti getirir (Ders 2.2). Basınç kaybında acil alçalma yapılır ve yolcu oksijeni kısa süreliğine yeterlidir; bu yüzden yüksek arazide kaçış rotaları planlanır (Ders 5.6).</p>
<h3>Yakıt sistemi</h3><p>Yakıt kanat tanklarında ve merkez tankta taşınır. Pompalar, crossfeed valfi ve gösterge sistemi vardır. Merkez tank pompalarının arızası kullanılabilir yakıtı azaltır. Gösterge arızası ise yakıtın elle ölçülmesini (dipstick/magnastick) ve ek prosedürleri gerektirebilir.</p>
<h3>Buzlanma koruması</h3><p>Kanat ve motor girişleri sıcak bleed havası veya elektrikle korunur. Anti-ice sistemi açıkken yakıt tüketimi artar. Arızalıysa bilinen buzlanma koşullarında uçuş yasaklanabilir; bu durumda rota ve seviye seçimi doğrudan etkilenir.</p>
<h3>Elektrik ve hidrolik</h3><p>Uçakta birden fazla jeneratör (her motorda bir, ayrıca APU) ve genellikle üç hidrolik sistem bulunur. Yedeklilik azaldıkça MEL kısıtları sertleşir: örneğin bir jeneratör arızalıyken APU'nun çalışır durumda olması şart koşulabilir.</p>
<h3>Uçuş kontrol ve fren</h3><p>Spoiler, thrust reverser ve anti-skid arızaları <b>iniş performansını</b> etkiler. Islak veya kontamine pistte gereken iniş mesafesi uzar ve azami iniş ağırlığı düşebilir.</p>`,
quiz:[{q:'APU arızalı bir uçak için varış meydanında ne gerekir?',opts:['Ek ekip','GPU ve hava start ünitesi','İkinci alternat','Daha uzun pist'],a:1,why:'APU yerde elektrik ve motor çalıştırma havası sağlar; yokluğunda harici GPU ve ASU gerekir.'},
 {q:'Anti-ice açıkken yakıt tüketimine ne olur?',opts:['Azalır','Değişmez','Artar','Sıfırlanır'],a:2,why:'Bleed havası ve elektrik yükü motor verimini düşürür; tüketim artar.'},
 {q:'Normal operasyonda kabin irtifası yaklaşık hangi değerin altında tutulur?',opts:['2000 ft','8000 ft','15000 ft','25000 ft'],a:1,why:'Tipik tasarım değeri: kabin irtifası azami ~8000 ft.'}]});
nl({id:'2.5',mod:'m2',lv:2,t:'Kalkış ve iniş performansı',min:14,body:`
<h3>Temel soru</h3><p>Bir uçağın o gün, o pistten ve o koşullarda kalkabileceği azami ağırlık, yapısal MTOW'dan genellikle daha düşüktür. Buna <b>performans limitli kalkış ağırlığı</b> (RTOW) denir. Dispeçer, yük ile yakıtı bu sınıra göre dengeler.</p>
<h3>Beyan edilen mesafeler</h3><ul><li><b>TORA:</b> Kalkış koşusu için kullanılabilir pist uzunluğu.</li><li><b>TODA:</b> TORA + clearway (engelsiz alan; TORA'nın yarısını aşamaz).</li>
<li><b>ASDA:</b> TORA + stopway (kalkıştan vazgeçmede durma için kullanılabilen alan).</li><li><b>LDA:</b> İniş için kullanılabilir mesafe (eşik kaydırılmışsa kısalır).</li></ul>
<h3>Kalkış hızları</h3><ul><li><b>V1:</b> Karar hızı. Bu hızdan önce bir arızada kalkıştan vazgeçilir, sonra kalkışa devam edilir.</li><li><b>VR:</b> Burun kaldırma (rotation) hızı.</li><li><b>V2:</b> Kalkış emniyet hızı; tek motorla 35 ft'e ulaşıldığında olması gereken asgari hız.</li></ul>
<h3>Kalkış ağırlığını sınırlayan faktörler</h3><ol><li><b>Pist limiti:</b> Mevcut TORA, TODA ve ASDA'ya göre hızlanma-durma ve hızlanma-devam mesafeleri.</li><li><b>Tırmanış limiti:</b> Tek motorla asgari tırmanış gradyanları. İki motorlu uçaklarda ikinci segmentte brüt %2,4.</li>
<li><b>Engel limiti:</b> Net uçuş yolu, kalkış yolundaki engelleri en az 35 ft dikey marjla aşmalıdır.</li><li><b>Lastik hızı ve fren enerjisi</b> limitleri.</li></ol>
<p>Ağırlığı düşüren koşullar: yüksek rakım, yüksek sıcaklık (yoğunluk irtifası), kuyruk rüzgârı, yokuş yukarı pist, ıslak veya kontamine pist, MEL kalemleri (anti-skid, reverser).</p>
<h3>Esnek itki (flex / assumed temperature)</h3><p>Ağırlık limitin altındaysa, motor ömrünü korumak için gerçekten daha sıcak bir hava varsayılarak düşük itkiyle kalkılır. Dispeçer açısından önemli olan, bunun ancak performans marjı olduğu sürece mümkün olmasıdır.</p>
<h3>İniş performansı</h3><p>Planlamada, turbojet uçaklarda kuru pist için gereken iniş mesafesi gerçek iniş mesafesinin 1/0,6'sıdır, yani yaklaşık 1,67 katı. Islak pistte bu değere %15 eklenir <span class="ref">CAT.POL.A.230 / 235</span>. Kısa pistli bir varış veya alternat, izin verilen iniş ağırlığını MLW'nin altına çekebilir. Bu durumda yakıt ile yük birlikte yeniden planlanır.</p>
<h3>Sıcak ve yüksek meydan örneği</h3><p>Yaz öğleden sonrası 5.700 ft rakımlı bir meydanda sıcaklık 30°C ise yoğunluk irtifası 9.000 ft dolayına çıkar. Motorlar daha az itki üretir, kalkış mesafesi uzar ve RTOW birkaç ton düşebilir. Dispeçerin seçenekleri: yükü azaltmak, yakıtı azaltıp ara iniş planlamak ya da kalkışı daha serin bir saate kaydırmak.</p>`,
quiz:[{q:'ASDA nedir?',opts:['TORA + clearway','TORA + stopway','İniş mesafesi','Taksi mesafesi'],a:1,why:'Accelerate-Stop Distance Available: TORA + stopway.'},
 {q:'İki motorlu uçakta ikinci segment asgari brüt tırmanış gradyanı nedir?',opts:['%1,2','%2,4','%3,0','%5,0'],a:1,why:'Twin-engine için ikinci segment brüt gradyanı %2,4.'},
 {q:'Kuru pist için gerçek iniş mesafesi 1.200 m. Planlama için gereken iniş mesafesi yaklaşık kaçtır?',opts:['1.200 m','1.380 m','2.000 m','2.300 m'],a:2,why:'1.200 / 0,6 ≈ 2.000 m.'}]});
nl({id:'2.6',mod:'m2',lv:3,t:'Ağırlık-denge uygulaması ve loadsheet',min:12,body:`
<h3>Loadsheet</h3><p>Loadsheet, uçağın kalkış öncesi son ağırlık ve denge belgesidir. Load control hazırlar, kaptan imzalar. İçinde DOW ve DOI (kuru operasyon indeksi), yolcu dağılımı (kabin bölümlerine göre), kompartımanlara göre bagaj ve kargo, ZFW, TOF, TOW, trip, LW ve bunların limitleri, ZFW ve TOW için CG (%MAC) ve trim ayarı bulunur.</p>
<h3>İndeks yöntemi</h3><p>Her ağırlığın kolu (arm) ve momenti hesaplanabilir, ama pratikte <b>indeks</b> kullanılır: <span class="mono">İndeks = (kol − referans kol) × ağırlık / sabit + K</span>. İndeksler toplanabilir. DOI'ye her yük kaleminin indeks değişimi eklenir ve sonuçtan CG %MAC'a çevrilir.</p>
<h3>CG zarfı</h3><p>Hesaplanan ZFW ve TOW noktaları, ağırlık ve %MAC eksenli bir zarfın içinde kalmalıdır. Zarf genelde operasyonel marjlarla daraltılır (yolcuların koltuk dağılımı, kabin hareketleri, yakıt kullanım sırası). Kalkıştan inişe kadar yakıt yanarken CG'nin izlediği yol da zarf içinde kalmalıdır.</p>
<h3>Son dakika değişiklikleri (LMC)</h3><p>Kapılar kapanmadan gelen birkaç yolcu veya bagaj değişikliği, operatörün belirlediği limitler içinde loadsheet yeniden basılmadan, el ile LMC olarak işlenebilir. Limit aşılırsa yeni loadsheet gerekir.</p>
<h3>NOTOC</h3><p>Tehlikeli madde veya özel yük (canlı hayvan, insan kalıntısı, ağır ambalajlı parça) varsa kaptana yazılı NOTOC verilir. Konumları ve miktarları belirtilir (Ders 10.1).</p>
<h3>Dispeçer ile load control arasındaki iş birliği</h3><ul><li>Tahmini ZFW ile plan yapılır; kesin ZFW gelince yakıt yeniden kontrol edilir (simülasyondaki "ZFW değişti" uyarısı).</li><li>Underload, kargo satışının girdisidir.</li><li>Yakıt dağılımı ve tankering CG'yi etkiler.</li></ul>`,
quiz:[{q:'İndeks yönteminin temel avantajı nedir?',opts:['Daha az yakıt','İndeks değerlerinin toplanabilmesi; hesap kolaylığı','Kaptan imzası gerekmez','ATC onayı'],a:1,why:'İndeksler toplanabilir; moment hesabı sadeleşir.'},
 {q:'Loadsheet\'i kim imzalar?',opts:['Dispeçer','Kaptan','ATC','Yer hizmetleri şefi'],a:1,why:'Loadsheet kaptan tarafından kabul edilip imzalanır.'},
 {q:'Son dakikada limitlerin üzerinde bagaj değişikliği oldu. Ne gerekir?',opts:['LMC yeterli','Yeni loadsheet','Hiçbir şey','Uçuş iptali'],a:1,why:'LMC limitini aşan değişiklikte yeni loadsheet hazırlanır.'}]});

/* ---------- Meteoroloji ---------- */
nl({id:'3.6',mod:'m3',lv:1,t:'Atmosfer, basınç sistemleri, hava kütleleri ve cepheler',min:12,body:`
<h3>Basınç sistemleri</h3><p>Kuzey yarımkürede alçak basınç (siklon) etrafında hava saat yönünün tersine, yüksek basınç (antisiklon) etrafında saat yönünde döner. Alçak basınç yükselici hava, bulut ve yağış; yüksek basınç alçalıcı hava, genelde açık hava demektir. Ama kışın yüksek basınç altında, rüzgârsız gecelerde <b>radyasyon sisi</b> ve inversiyon oluşur. Simülasyondaki sabah sisi senaryosunun meteorolojik temeli budur.</p>
<h3>Hava kütleleri</h3><p>Geniş bir bölgede benzer sıcaklık ve nem özelliği taşıyan hava kütleleri; kaynak bölgesine göre polar/tropikal ve denizel/karasal olarak adlandırılır. İki farklı hava kütlesinin sınırı <b>cephedir</b>.</p>
<h3>Cepheler</h3><ul><li><b>Soğuk cephe:</b> Soğuk hava sıcak havanın altına kama gibi girer. Dik yükselme, kümülonimbüs (CB), oraj, sağanak, türbülans ve rüzgâr kesmesi getirir. Geçişi hızlıdır; arkasından açılma ve rüzgâr dönüşü gelir.</li>
<li><b>Sıcak cephe:</b> Sıcak hava soğuk havanın üzerine yavaşça tırmanır. Geniş alanda tabakalı bulut (stratus, nimbostratus), uzun süreli yağış, alçak tavan ve düşük görüş getirir. Etkisi saatlerce sürer.</li>
<li><b>Oklüzyon:</b> Soğuk cephenin sıcak cepheye yetişmesi. İkisinin özelliklerini birlikte taşır.</li></ul>
<h3>Bulut türleri (planlama açısından)</h3><table class="t"><tr><th>Tür</th><th>Anlamı</th></tr><tr><td>Stratus (ST)</td><td>Alçak, tabakalı; düşük tavan</td></tr><tr><td>Kümülüs (CU) / TCU</td><td>Konvektif; gelişiyorsa türbülans</td></tr>
<tr><td>Kümülonimbüs (CB)</td><td>Oraj, dolu, buzlanma, rüzgâr kesmesi; uzak durulur</td></tr><tr><td>Sirrus (CI)</td><td>Yüksek, buz kristali; genelde zararsız</td></tr></table>
<h3>Dispeçerin okuma alışkanlığı</h3><p>Yüzey analiz haritasında rotayı kesen bir soğuk cephe; varış saatinde TAF'ta TSRA ve CB, yol üzerinde SIGMET ve sapma payı demektir. Yavaş ilerleyen bir sıcak cephe ise varışta saatlerce alçak tavan ve alternat ihtiyacı demektir.</p>`,
quiz:[{q:'Kuzey yarımkürede alçak basınç etrafında rüzgâr hangi yönde döner?',opts:['Saat yönünde','Saat yönünün tersine','Dönmez','Mevsime göre'],a:1,why:'Coriolis etkisiyle siklonlar kuzey yarımkürede saat yönünün tersine döner.'},
 {q:'Hangi cephe tipik olarak CB ve oraj getirir?',opts:['Sıcak cephe','Soğuk cephe','Durgun antisiklon','Hiçbiri'],a:1,why:'Soğuk cephedeki dik yükselme konvektif bulutlar ve oraj üretir.'},
 {q:'Kış gecesi, rüzgârsız, yüksek basınç altında hangi tehlike beklenir?',opts:['Oraj','Radyasyon sisi','Kum fırtınası','Dolu'],a:1,why:'Açık ve sakin gecelerde yer soğur; nemli havada radyasyon sisi oluşur.'}]});
nl({id:'3.7',mod:'m3',lv:2,t:'Meteoroloji haritaları: SIGWX ve rüzgâr/sıcaklık',min:10,body:`
<h3>WAFS</h3><p>Dünya Saha Tahmin Sistemi (WAFS), iki merkezden (Londra ve Washington) küresel yüksek irtifa tahminleri yayınlar. Planlama sistemleri rüzgâr ve sıcaklık verilerini buradan alır.</p>
<h3>Önemli hava haritası (SIGWX)</h3><p>Yüksek seviye SIGWX (genelde FL250–FL630) şunları gösterir:</p>
<ul><li><b>Jet akımları:</b> Kalın ok; üzerindeki bayrak (50 kt) ve tüyler (10 kt) hızı, yanındaki FL seviyeyi gösterir. Oku kesen çift çizgiler (change bars) 20 kt'lik hız değişimlerini işaretler.</li><li><b>CAT alanları:</b> Kesikli çizgiyle çevrili; şiddet ve seviye aralığı.</li>
<li><b>CB alanları:</b> ISOL / OCNL / FRQ ve EMBD nitelikleri, tepe seviyesi.</li><li><b>Tropopoz yükseklikleri</b>, volkan ve tropikal siklon sembolleri.</li></ul>
<p>Orta seviye SIGWX (FL100–FL450) bölgesel olarak yayınlanır ve buzlanma ile türbülans için daha ayrıntılıdır.</p>
<h3>Rüzgâr ve sıcaklık haritaları</h3><p>Belirli seviyelerde (FL300, FL340, FL390 gibi) rüzgâr okları ve sıcaklıklar gösterilir. Dispeçer bunları seviye seçimi, step climb ve sapma kararlarında kullanır. Planlama sistemi bunları otomatik uygular; dispeçerin işi sonucu sorgulamaktır. "Bu rota neden 20 dakika uzun çıktı?" sorusunun cevabı çoğu zaman bir jet akımıdır.</p>
<h3>Uydu ve radar</h3><p>Kızılötesi uydu görüntüsünde parlak beyaz ve soğuk bulut tepeleri derin konveksiyonu gösterir. Radar kompozitleri yağış şiddetini verir. Uçuş takibinde, gelişen bir oraj hattının rotaya veya varışa etkisini erken görmek için kullanılır.</p>`,
quiz:[{q:'SIGWX haritasında jet okunu kesen çift çizgiler (change bars) neyi gösterir?',opts:['Sıcaklığı','20 kt\'lik hız değişimlerini','Bulut tipini','Tropopozu'],a:1,why:'Change bar\'lar jet boyunca 20 kt\'lik hız değişimini işaretler; hız bayrak (50) ve tüylerle (10) okunur.'},
 {q:'WAFS ürünlerini hangi merkezler yayınlar?',opts:['Paris ve Roma','Londra ve Washington','Ankara ve Atina','Tokyo ve Pekin'],a:1,why:'WAFC Londra ve WAFC Washington.'},
 {q:'SIGWX\'te "FRQ EMBD CB" neden önemlidir?',opts:['Bulutlar seyrek','Sık ve gömülü oraj: görsel olarak kaçınmak zor','Yalnızca gece','Türbülans yok'],a:1,why:'Sık (FRQ) ve gömülü (EMBD) CB\'ler rota planlamasında ciddi sapma ve rota değişikliği gerektirir.'}]});

/* ---------- Haberleşme ---------- */
nl({id:'11.1',mod:'m11',lv:1,t:'Haberleşme sistemleri, veri bağlantısı ve acil durum kodları',min:11,body:`
<h3>Ses haberleşmesi</h3><ul><li><b>VHF (118–137 MHz):</b> Görüş hattı; kısa-orta menzil. ATC ve şirket frekansları.</li><li><b>HF:</b> Okyanus ve uzak bölgeler; uzun menzil ama kalitesi değişken. <b>SELCAL</b> ile ekip sürekli dinlemek zorunda kalmadan çağrılır.</li>
<li><b>SATCOM:</b> Uydu üzerinden ses ve veri; okyanus aşırı uçuşlarda dispeçer ile ekip arasında doğrudan bağlantı.</li></ul>
<h3>Veri bağlantısı</h3><ul><li><b>ACARS:</b> Uçak ile operatör arasında kısa mesajlar: OOOI zamanları, pozisyon raporları, hava durumu talebi, serbest metin, OFP ve loadsheet yükleme.</li>
<li><b>CPDLC:</b> Pilot ile kontrolör arasında yazılı mesajlaşma; frekans yoğunluğunu azaltır.</li><li><b>ADS-B / ADS-C:</b> Uçağın konumunu otomatik yayınlaması (B) veya sözleşmeli raporlaması (C).</li></ul>
<h3>Frazeoloji ve iletişim disiplini</h3><p>Dispeçer–ekip iletişimi kısa, net ve standart olmalıdır. Kritik sayılar (yakıt, frekans, seviye) teyit için tekrarlanır (readback). Mesajda belirsizlik bırakılmaz: "Yakıt durumu iyi" yerine "FOB 3.250 kg, bingo 2.597 kg, 17 dakika bekleme imkânı".</p>
<h3>Acil durum kodları</h3><table class="t"><tr><th>Kod</th><th>Anlamı</th></tr><tr><td class="mono">7500</td><td>Yasadışı müdahale (hijack)</td></tr><tr><td class="mono">7600</td><td>Telsiz haberleşme kaybı</td></tr><tr><td class="mono">7700</td><td>Genel acil durum</td></tr></table>
<p><b>MAYDAY</b> tehlike (distress, acil yardım gerekir), <b>PAN PAN</b> aciliyet (urgency, yardım gerekebilir) mesajıdır. "MAYDAY FUEL" ve "MINIMUM FUEL" ilanları Ders 6.2'de anlatıldı.</p>
<h3>Dispeçer açısından</h3><p>Bir uçak 7500 squawk ederse ya da ACARS'tan sıra dışı bir mesaj gelirse, şirketin güvenlik prosedürü devreye girer (Ders 10.2). Haberleşme kaybında (7600) ACARS ve SATCOM alternatif kanaldır.</p>`,
quiz:[{q:'Yasadışı müdahale için transponder kodu nedir?',opts:['7500','7600','7700','2000'],a:0,why:'7500 hijack, 7600 haberleşme kaybı, 7700 genel acil durum.'},
 {q:'Ekibi sürekli HF dinlemeden çağırmaya yarayan sistem hangisidir?',opts:['ACARS','SELCAL','ADS-B','ILS'],a:1,why:'SELCAL, belirli bir uçağı seçici olarak çağırır.'},
 {q:'"PAN PAN" mesajı neyi ifade eder?',opts:['Tehlike','Aciliyet','Rutin bilgi','Telsiz testi'],a:1,why:'PAN PAN aciliyet; MAYDAY ise tehlike (distress) mesajıdır.'}]});

/* ---------- Operasyonel prosedürler ve güvenlik ---------- */
nl({id:'10.1',mod:'m10',lv:2,t:'Tehlikeli maddeler (DG)',min:12,body:`
<h3>Çerçeve</h3><p>Hava yoluyla tehlikeli madde taşımacılığı ICAO <b>Annex 18</b> ve ayrıntılı kuralları içeren <b>Teknik Talimatlar</b> (ICAO Doc 9284) ile düzenlenir. Sektör, bunların üzerine kurulan IATA <b>Dangerous Goods Regulations</b> (DGR) ile çalışır.</p>
<h3>Dokuz sınıf</h3><table class="t"><tr><th>Sınıf</th><th>Tür</th><th>Örnek</th></tr><tr><td>1</td><td>Patlayıcılar</td><td>Havai fişek, mühimmat</td></tr><tr><td>2</td><td>Gazlar</td><td>Aerosol, oksijen tüpü</td></tr>
<tr><td>3</td><td>Yanıcı sıvılar</td><td>Boya, yakıt</td></tr><tr><td>4</td><td>Yanıcı katılar</td><td>Kibrit, magnezyum</td></tr><tr><td>5</td><td>Oksitleyiciler, organik peroksitler</td><td>Bazı kimyasallar</td></tr>
<tr><td>6</td><td>Zehirli ve bulaşıcı maddeler</td><td>Tıbbi numuneler</td></tr><tr><td>7</td><td>Radyoaktif</td><td>Tıbbi izotoplar</td></tr><tr><td>8</td><td>Aşındırıcılar</td><td>Asitler, akü sıvısı</td></tr><tr><td>9</td><td>Çeşitli</td><td>Lityum piller, kuru buz</td></tr></table>
<p>Bazı maddeler hava yoluyla hiç taşınamaz, bazıları yalnız kargo uçaklarında (CAO) taşınabilir.</p>
<h3>NOTOC</h3><p>Yüklenen tehlikeli maddeler kaptana yazılı <b>NOTOC</b> ile bildirilir: madde, sınıf, BM numarası, miktar ve yükleme konumu. Annex 6 ve Annex 18 uyarınca, operasyonel kontrolden sorumlu personele, yani dispeçere de bu bilgi sağlanır.</p>
<h3>Dispeçerin rolü</h3><ul><li>NOTOC bilgisini bilmek ve gerektiğinde ATC/acil servislere iletebilmek. Örneğin bir divertte ilk sorulardan biri "uçakta DG var mı?"dır.</li>
<li>Kabin veya kargo yangını, duman ya da sızıntı durumunda acil durum müdahale prosedürlerini başlatmak.</li><li>Lityum pil olayları kabin ekibi prosedürü olsa da, divert kararı dispeçerin önüne gelir.</li></ul>
<p>Dispeçerler tehlikeli madde farkındalık eğitimi alır ve bu eğitim periyodik olarak yenilenir.</p>`,
quiz:[{q:'Lityum piller hangi DG sınıfındadır?',opts:['Sınıf 3','Sınıf 7','Sınıf 9','Sınıf 2'],a:2,why:'Lityum piller Sınıf 9 (çeşitli tehlikeli maddeler) kapsamındadır.'},
 {q:'Tehlikeli maddelere ilişkin ayrıntılı ICAO kuralları hangi dokümandadır?',opts:['Doc 4444','Doc 9284 (Teknik Talimatlar)','Doc 8168','Doc 7192'],a:1,why:'ICAO Technical Instructions for the Safe Transport of Dangerous Goods by Air, Doc 9284.'},
 {q:'Bir divertte varış meydanının acil servisleri için kritik bilgi nedir?',opts:['Yolcu yemekleri','Uçakta tehlikeli madde olup olmadığı (NOTOC)','Kabin sıcaklığı','Yakıt fiyatı'],a:1,why:'İtfaiye ve acil servisler müdahale yöntemini DG bilgisine göre belirler.'}]});
nl({id:'10.2',mod:'m10',lv:2,t:'Havacılık güvenliği (security) ve yasadışı müdahale',min:10,body:`
<h3>Çerçeve</h3><p>Havacılık güvenliği ICAO <b>Annex 17</b> ile düzenlenir. Emniyetten (safety) farkı, kasıtlı eylemlere karşı korumadır: kaçırma, sabotaj, bomba tehdidi, siber saldırı.</p>
<h3>Bomba tehdidi</h3><p>Operatörlerin bir tehdit değerlendirme prosedürü vardır. Tehdidin <b>özgüllüğü</b> değerlendirilir: uçuş numarası, uçak, zaman ve konum belirtiliyor mu? Değerlendirmeye göre:</p>
<ul><li><b>Yerde:</b> Uçağın aranması, yolcuların ve bagajın yeniden taranması.</li><li><b>Havada:</b> En kısa sürede güvenli bir meydana iniş. Uçaklarda, şüpheli bir cismin konulacağı <b>en düşük riskli bomba yeri</b> (LRBL) tanımlıdır.</li></ul>
<p>Dispeçerin işi: tehdidi alan birimle koordinasyon, ekibe net bilgi, en uygun divert meydanının (uzak park pozisyonu ve güvenlik güçleri) belirlenmesi ve olay kaydı.</p>
<h3>Yasadışı müdahale</h3><p>Ekip 7500 squawk eder ya da önceden belirlenmiş kod ifadeleri kullanır. OCC'de kriz prosedürü başlar. Dispeçer ekiple iletişimde mesajları kısıtlı ve dikkatli tutar; ekibi tehlikeye atabilecek sorular sorulmaz. Yetkililerle koordinasyon güvenlik birimi üzerinden yürür.</p>
<h3>Bilgi güvenliği</h3><p>OFP, ekip listeleri ve uçuş bilgileri hassas verilerdir. Uçuş planlama ve ACARS sistemlerine yetkisiz erişim, siber güvenlik olayı olarak raporlanır.</p>`,
quiz:[{q:'Havacılık güvenliğini (security) düzenleyen ICAO eki hangisidir?',opts:['Annex 6','Annex 13','Annex 17','Annex 19'],a:2,why:'Annex 17: Security.'},
 {q:'Bir bomba tehdidinin değerlendirilmesinde temel ölçüt nedir?',opts:['Arayanın sesi','Tehdidin özgüllüğü (uçuş, zaman, konum)','Hava durumu','Yakıt miktarı'],a:1,why:'Özgül tehditler ciddi kabul edilir ve daha kapsamlı önlem gerektirir.'},
 {q:'LRBL nedir?',opts:['Kargo kapısı','Uçakta şüpheli cismin konulacağı en düşük riskli yer','Bir NOTAM türü','Pist ışığı'],a:1,why:'Least Risk Bomb Location.'}]});
nl({id:'10.3',mod:'m10',lv:2,t:'Kış operasyonları: buz çözme ve kontamine pistler',min:11,body:`
<h3>Temiz uçak kavramı</h3><p>Kalkışta kanat, kuyruk ve kontrol yüzeylerinde buz, kar veya kırağı bulunamaz. Çok ince bir kırağı bile kaldırma kuvvetini belirgin şekilde düşürür.</p>
<h3>De-icing ve anti-icing</h3><ul><li><b>De-icing:</b> Mevcut buzun ısıtılmış sıvıyla temizlenmesi.</li><li><b>Anti-icing:</b> Yeniden buzlanmayı belirli bir süre önleyen koruyucu sıvı.</li></ul>
<p>Tek adımda (one-step) ya da iki adımda (two-step: önce de-icing, sonra anti-icing) yapılır.</p>
<table class="t"><tr><th>Sıvı</th><th>Özellik</th></tr><tr><td>Tip I</td><td>Isıtılmış, inceltilmemiş; de-icing; koruma süresi kısa</td></tr><tr><td>Tip II / IV</td><td>Kıvamlı (thickened); anti-icing; koruma süresi uzun</td></tr><tr><td>Tip III</td><td>Daha düşük rotasyon hızlı uçaklar için</td></tr></table>
<h3>Koruma süresi (holdover time, HOT)</h3><p>Anti-icing sıvısının koruma sağladığı tahmini süredir. Son uygulamanın başlangıcıyla başlar. Yağış türüne, şiddetine, sıcaklığa ve sıvı tipine bağlıdır ve tablolardan okunur. HOT aşılırsa kalkış öncesi kontrol ya da yeniden işlem gerekir.</p>
<h3>Dispeçer açısından</h3><ul><li><b>Zaman:</b> De-icing sırası, pozisyon ve süre; slot (CTOT) ile çatışma.</li><li><b>Yakıt:</b> Uzun taksi ve de-icing beklemesi taxi fuel'ı artırır; motorlar çalışırken bekleme.</li>
<li><b>Performans:</b> Kontamine pist (kar, buz, slush) kalkış ve iniş mesafelerini uzatır, RTOW ve izin verilen iniş ağırlığını düşürür. Pist durumu GRF formatında RWYCC ile raporlanır (Ders 3.5).</li>
<li><b>Alternatlar:</b> Pist ve yan rüzgâr limitleri kontamine pistte daha düşüktür.</li><li><b>MEL:</b> Anti-ice sistemi kalemleri bilinen buzlanma koşullarında uçuşu yasaklayabilir.</li></ul>`,
quiz:[{q:'Anti-icing sıvısının koruma süresi (HOT) ne zaman başlar?',opts:['Kalkışta','Son uygulamanın başlangıcında','De-icing\'in sonunda','Taksi başlangıcında'],a:1,why:'HOT, son sıvı uygulamasının başladığı anda başlar.'},
 {q:'Uzun koruma süresi sağlayan kıvamlı sıvılar hangileridir?',opts:['Tip I','Tip II ve IV','Sadece su','Tip 0'],a:1,why:'Tip II ve IV kıvamlı anti-icing sıvılarıdır.'},
 {q:'Kontamine pist dispeçer için ne demektir?',opts:['Daha kısa kalkış mesafesi','Uzayan mesafeler, düşen RTOW ve iniş ağırlığı, daha düşük yan rüzgâr limiti','Etkisi yok','Daha az yakıt'],a:1,why:'Kontaminasyon fren etkinliğini düşürür; performans limitleri sertleşir.'}]});
nl({id:'10.4',mod:'m10',lv:3,t:'Acil durum müdahale planı (ERP) ve kriz yönetimi',min:10,body:`
<h3>ERP nedir?</h3><p>Operatörün bir kaza veya ciddi olay sonrası nasıl tepki vereceğini tanımlayan plandır. Amaç insanlara yardım, bilgi akışının kontrolü, delillerin korunması ve operasyonun sürdürülmesidir.</p>
<h3>İlk dakikalarda OCC</h3><ol><li><b>Doğrulama:</b> Bilgiyi kaynağından teyit et (ATC, meydan, ekip, ACARS).</li><li><b>Bildirim zinciri:</b> Duty manager, kriz yönetim ekibi, otorite (SHGM), kaza kırım inceleme kurulu.</li>
<li><b>Kayıt:</b> Zaman damgalı olay günlüğü tut.</li><li><b>Kayıtların korunması:</b> OFP, loadsheet, NOTOC, ACARS mesajları, ekip listesi ve yolcu manifestosu güvenceye alınır.</li></ol>
<h3>Kriz merkezi</h3><p>Görevler önceden tanımlıdır: kriz direktörü, operasyon, iletişim (basın), aile destek, hukuk ve güvenlik. Kaza durumunda yolcu yakınlarına destek ve bilgilendirme, birçok ülkede yasal bir yükümlülüktür.</p>
<h3>Kaza kırım incelemesi</h3><p>ICAO <b>Annex 13</b>'e göre incelemenin tek amacı benzer kazaları önlemektir; suç veya sorumluluk belirlemek değildir. Bu, "just culture" ve gönüllü raporlamanın temelidir.</p>
<h3>Dispeçerin rolü</h3><p>Olay anında dispeçer genellikle en güncel uçuş bilgisine sahip kişidir: yakıt, kişi sayısı (POB), DG, rota ve son mesajlar. Bu bilgileri hızlı, doğru ve tek kaynaktan iletmek kriz yönetiminin ilk adımıdır. Aynı anda diğer uçuşlar da devam eder: OCC, olayı yönetirken ağı korumak zorundadır.</p>`,
quiz:[{q:'Annex 13\'e göre kaza incelemesinin amacı nedir?',opts:['Suçluyu bulmak','Tazminat belirlemek','Benzer kazaları önlemek','Sigorta işlemleri'],a:2,why:'Kaza kırım incelemesinin tek amacı önlemedir.'},
 {q:'Bir olay sonrası dispeçerin ilk önceliklerinden biri nedir?',opts:['Basın açıklaması','Bilgiyi doğrulamak ve bildirim zincirini başlatmak','Yakıt siparişi','Tarife değişikliği'],a:1,why:'Önce doğrulama ve doğru kişilere hızlı bildirim.'},
 {q:'Bir olaydan sonra hangi kayıtlar korunmalıdır?',opts:['Sadece OFP','OFP, loadsheet, NOTOC, ACARS, ekip ve yolcu listeleri','Hiçbiri','Sadece yolcu listesi'],a:1,why:'İnceleme için tüm operasyonel belgeler güvenceye alınır.'}]});

/* ---------- Uçuş takibi / insan faktörleri ---------- */
nl({id:'6.4',mod:'m6',lv:2,t:'OFP\'yi satır satır okumak',min:10,body:`
<h3>Neden?</h3><p>Planlama sistemi OFP'yi saniyeler içinde üretir. Dispeçerin değeri, o çıktıyı hızla ve hatasız <b>denetleyebilmesindedir</b>. Bir OFP'yi her seferinde aynı sırayla okumak, gözden kaçırmayı azaltır.</p>
<h3>Okuma sırası</h3><ol><li><b>Başlık:</b> Uçuş numarası, tarih, tescil, tip, kalkış, varış ve alternatlar. Doğru uçak mı, doğru tarih mi?</li>
<li><b>Zamanlar:</b> STD, EET, ETA. ETA ile meydan açılış saatleri ve ekip FTL uyumlu mu?</li><li><b>Rota ve seviye:</b> Yarım daire kuralı, MEL irtifa limiti, SIGMET, RAD kısıtları.</li>
<li><b>Yakıt bloğu:</b> Her bileşen politikaya uygun mu? Taxi yerel koşulları, extra gerekçeli mi?</li><li><b>Ağırlıklar:</b> ZFW, TOW ve LW limitlerle; performans limitli ağırlık da hesaba katılmış mı?</li>
<li><b>Navigasyon logu:</b> Waypoint bazında süre, yakıt, rüzgâr ve sıcaklık. Burada ekip uçuş sırasında planlanan ve gerçek yakıtı karşılaştırır.</li><li><b>Ek bölümler:</b> ETOPS/kritik nokta hesapları, kaçış rotaları, tankering önerisi.</li>
<li><b>Ekler:</b> Meteoroloji ve NOTAM paketi, MEL listesi, NOTOC.</li></ol>
<h3>Navigasyon logu örneği</h3><pre class="mono">WPT    AWY    FL  WIND    T   DIST  TIME  ACC   FUEL REM
AKSOP  UL605  300 270/45 -44   175  0:25  0:41   8120
BESNA  UM860  300 265/52 -46   180  0:26  1:07   6980</pre>
<p>Satır: waypoint, hava yolu, seviye, rüzgâr ve sıcaklık, mesafe, segment süresi, toplam süre ve o noktada uçakta kalması planlanan yakıt.</p>
<h3>Sık bulunan hatalar</h3><ul><li>Yanlış tescil, yani yanlış MEL listesi ve yanlış DOW.</li><li>Eski hava verisi.</li><li>NOTAM'la kapanmış bir hava yolu.</li><li>Alternat fuel'ın yanlış alternata göre hesaplanması.</li></ul>`,
quiz:[{q:'OFP navigasyon logundaki "FUEL REM" sütunu neyi gösterir?',opts:['Yakılan yakıt','O noktada uçakta kalması planlanan yakıt','Yakıt fiyatı','Tank kapasitesi'],a:1,why:'Planlanan kalan yakıt; ekip gerçek değerle karşılaştırır.'},
 {q:'OFP başlığında tescilin yanlış olması neden kritiktir?',opts:['Önemsizdir','Yanlış DOW ve yanlış MEL listesi demektir','Sadece görsel bir hatadır','ATC reddeder'],a:1,why:'Tescile özgü ağırlıklar, performans ve MEL kalemleri plana yanlış yansır.'},
 {q:'Okuma sırasının sabit olmasının amacı nedir?',opts:['Hız kazanmak ve gözden kaçırmayı azaltmak','Zorunlu bir kural','Kaptanın isteği','Yazılım şartı'],a:0,why:'Standart tarama düzeni hatayı azaltır; insan faktörlerinin temel ilkesidir.'}]});
nl({id:'7.3',mod:'m7',lv:3,t:'Tehdit ve hata yönetimi (TEM) ve yorgunluk',min:10,body:`
<h3>TEM modeli</h3><p>Tehdit ve Hata Yönetimi, operasyonel emniyetin günlük işleyişini anlatır:</p>
<ul><li><b>Tehditler:</b> Dispeçerin kontrolü dışında oluşan ve karmaşıklığı artıran olaylar: kötü hava, yoğun NOTAM, MEL kalemleri, sistem arızası, sıkışık zaman çizelgesi.</li>
<li><b>Hatalar:</b> Dispeçerin kendi eylem ya da eylemsizlikleri: yanlış alternat, eksik yakıt, kaçırılan NOTAM, yanlış girilen ZFW.</li><li><b>İstenmeyen durumlar:</b> Hatanın yönetilmemesi sonucu emniyet marjının daraldığı durumlar: yetersiz rezervle kalkmış bir uçak gibi.</li></ul>
<p>Amaç tehditleri öngörmek, hataları yakalamak ve istenmeyen durumları erken düzeltmektir. Simülasyondaki kaptan incelemesi, hatayı istenmeyen duruma dönüşmeden yakalayan bir savunma katmanıdır.</p>
<h3>Dispeçerde yorgunluk</h3><p>OCC 7/24 çalışır. Gece vardiyaları WOCL'a (02:00–05:59) denk gelir; dikkat, kısa süreli bellek ve karar kalitesi düşer. İş yükü gece genelde azdır ama IROPS gece de olur.</p>
<ul><li>Vardiya planlaması, dinlenme ve vardiya devri (handover) prosedürleri yorgunluk riskini azaltır.</li><li><b>Vardiya devri:</b> Açık uçuşlar, bekleyen kararlar, MEL ve NOTAM gelişmeleri yazılı ve sözlü aktarılır. Bilginin kaybolduğu en kritik anlardan biridir.</li></ul>
<h3>Kendi kontrol listen</h3><p>Yorgunken iki kontrol yap: hesaplarını bir kez daha, bu kez farklı yoldan kontrol et (örneğin bekleme süresini hem kg hem dakika olarak); kritik mesajları göndermeden önce bir meslektaşına sesli oku.</p>`,
quiz:[{q:'TEM modelinde "kötü hava" neye örnektir?',opts:['Hata','Tehdit','İstenmeyen durum','Kural'],a:1,why:'Dispeçerin kontrolü dışında gelişen olaylar tehdittir.'},
 {q:'Vardiya devri neden kritik bir andır?',opts:['Maaş hesabı','Açık işlere dair bilginin kaybolabileceği an','Kahve molası','Yasal zorunluluk değil'],a:1,why:'Açık kararlar ve gelişmeler aktarılmazsa durum farkındalığı kaybolur.'},
 {q:'Yanlış girilen ZFW TEM modelinde nedir?',opts:['Tehdit','Hata','İstenmeyen durum','Hiçbiri'],a:1,why:'Dispeçerin kendi eylemi: hata.'}]});

/* ---------- Kariyer ve sınav ---------- */
nl({id:'12.1',mod:'m12',lv:1,t:'Türkiye\'de dispeçer olmak: lisans yolu',min:12,body:`
<h3>Gerçekçi bir başlangıç</h3><p>Bu akademi, lisans eğitiminin bilgi alanlarını ve pratik hesaplarını kapsamlı biçimde çalıştırır. Ama Türkiye'de uçuş harekât uzmanı (dispeçer) olarak çalışmak için <b>SHGM lisansı</b> gerekir. Lisans, yetkili bir eğitim kuruluşunda verilen eğitim ve SHGM'nin teori ve uygulama sınavlarıyla alınır. Bu site o yolun yerini tutmaz; seni o yola en iyi şekilde hazırlar.</p>
<h3>Başvuru şartları (güncel uygulama)</h3><p>Duyurularda ve yetkili kurumlarda yer alan şartlar şunlardır:</p>
<table class="t"><tr><th>Şart</th><th>Açıklama</th></tr>
<tr><td>Yaş</td><td>21 yaşını doldurmuş olmak.</td></tr>
<tr><td>Eğitim</td><td>En az bir <b>ön lisans</b> programından mezun olmak. Lise mezuniyeti yeterli değildir.</td></tr>
<tr><td>İngilizce</td><td>ÖSYM'nin yaptığı veya eşdeğerliğini kabul ettiği bir sınavdan (YDS, e-YDS vb.) <b>en az 50</b> puan ya da eşdeğeri.</td></tr>
<tr><td>Sağlık</td><td>SHGM'nin yetkilendirdiği havacılık tıp merkezlerinden rapor: görevi engelleyecek fiziksel veya akli rahatsızlık olmaması, normal merkezi sinir sistemi, gözlüklü veya gözlüksüz <b>en az 6/9</b> görme keskinliği, yeterli işitme ve normal kulak-burun-boğaz fonksiyonları. Randevu ve süreç SHGM'nin KDM-ERP hava sağlık sistemi üzerinden yürür.</td></tr></table>
<h3>Üç giriş yolu</h3><ol>
<li><b>Yetkili eğitim kuruluşunda kurs:</b> Teori ve pratik eğitim, ardından SHGM sınavları.</li>
<li><b>Havayolu yetiştirme programları:</b> Bazı havayolları adayları kendisi seçip eğitir. Örneğin THY, Haziran 2026'da ücretsiz bir Dispeçer Yetiştirme Programı ilanı açtı. Dil şartı YDS/e-YDS en az 50, TOEFL iBT en az 60, PTE Academic en az 45 idi. Mülakat ve sınavı geçenler eğitimden sonra Entegre Operasyon Kontrol (IOCC) bünyesinde göreve başlıyor. İlanlar genellikle birkaç hafta açık kalır; şartlar her ilanda değişebilir.</li>
<li><b>Uçuş Harekât Yöneticiliği ön lisans programları:</b> Bazı üniversitelerin meslek yüksekokullarında bulunur. Mezunlar lisanslanırken yine SHGM'nin mesleki sağlık şartlarını karşılamalıdır.</li></ol>
<h3>SHGM sınavları</h3><ul><li><b>Yer:</b> SHGM Türk Sivil Havacılık Akademisi, Yeşilköy, İstanbul.</li><li><b>Sıklık:</b> 2025'te yılda dört kez yapıldı (Mart, Haziran, Eylül, Aralık). Başvurular sınavdan yaklaşık bir iki hafta önce, dilekçeyle yapılır.</li>
<li><b>Ücret:</b> 2025'te 2.880 TL idi; her yıl güncellenir.</li>
<li><b>Format:</b> SHGM'nin sınav duyurusu soru sayısını, süreyi ve geçme notunu yayımlamıyor. 2020 tarihli taslak yönetmelik (SHY-UHU) 120 soruluk, 2 saat 30 dakikalık, en az %40'ı İngilizce bir teori sınavı ile 10 yazılı sorudan oluşan 90 dakikalık bir uygulama sınavı öngörür; geçme notu her ikisinde 75'tir. Akademideki deneme sınavları bu taslağa göre kurulmuştur. Gerçek format için kursunu aldığın kuruluşa veya SHGM Uçuş Ekibi Lisans Müdürlüğüne danış.</li></ul>
<h3>Eğitim içeriği (taslak yönetmeliğe göre)</h3><ul><li><b>Teorik eğitim:</b> Deneyimsiz adaylar için en az 285 saat. Ticari pilot, hava trafik kontrolörü veya en az 2 yıl uçuş harekât biriminde çalışmış adaylar için en az 160 saat.</li>
<li><b>Pratik eğitim:</b> LOFT (4 saatlik simülatör uçuşu dahil), 13 haftalık iş başında eğitim (OJT) ve 1 haftalık rota tanıma.</li>
<li><b>Geçerlilik:</b> Lisans 2 yıl; 12 aydan uzun ara verilirse tazeleme eğitimi gerekir.</li>
<li><b>Asistan dispeçer (AFD):</b> Lisans almadan, lisanslı bir dispeçerin yanında operasyonel sorumluluk taşımadan çalışılan rol.</li></ul>
<p class="note">Taslağın kesinleşmiş hali ya da farklı bir düzenleme yürürlükte olabilir. Başvurmadan önce SHGM'nin güncel mevzuatını kontrol et.</p>
<h3>Bu akademinin bu yoldaki yeri</h3><table class="t"><tr><th>Lisans yolu</th><th>Akademide karşılığı</th></tr>
<tr><td>Teorik bilgi alanları</td><td>Tüm modüller ve dersler</td></tr><tr><td>Teori sınavı</td><td>Deneme sınavı (taslak formatında)</td></tr>
<tr><td>Uygulama sınavı</td><td>Uygulama atölyesi ve uygulama denemesi</td></tr><tr><td>LOFT ve OJT</td><td>Simülasyon görevleri (gerçek OJT'nin yerini tutmaz)</td></tr>
<tr><td>İngilizce şartı (YDS 50)</td><td>İngilizce soru bankası ve havacılık İngilizcesi modülü</td></tr></table>
<h3>Uluslararası durum</h3><ul><li><b>ICAO:</b> Eğitim rehberi Aralık 2020'den beri yetkinlik temelli <b>Doc 10106</b>'dır.</li><li><b>FAA:</b> Dispeçer lisansı ayrı bir yazılı sınav ve pratik testle verilir.</li>
<li><b>EASA:</b> Şu an AB çapında bir dispeçer lisansı yok; operatör, operasyonel kontrol personelini kendisi eğitir. EASA ise 2023'te uçuş harekât uzmanları için standart asgari bir yeterlilik öneren NPA 2023-01'i yayımladı. 2026'daki 01/2026 sayılı Görüş de operasyon kontrol personelinin görevlerine, eğitimine ve sürekli yetkinlik değerlendirmesine yeni şartlar getirmeyi öneriyor. Kurallar Avrupa Komisyonu kabul ettiğinde yürürlüğe girer.</li></ul>
<h3>Kaynaklar</h3><ul class="src">
<li><a href="https://web.shgm.gov.tr/documents/sivilhavacilik/files/sinavlar/DISPECER6012025.pdf" target="_blank" rel="noopener">SHGM, 2025 Yılı Uçuş Harekât Uzmanı Lisans Sınavları duyurusu</a></li>
<li><a href="https://web.shgm.gov.tr/documents/sivilhavacilik/files/mevzuat/sektorel/taslaklar/2020/SHY-UHU.pdf" target="_blank" rel="noopener">SHGM, Uçuş Harekat Uzmanı Lisans Yönetmeliği (SHY-UHU) taslağı, 2020</a></li>
<li><a href="https://web.shgm.gov.tr/documents/sivilhavacilik/files/duyurular/2026-bilgi.pdf" target="_blank" rel="noopener">SHGM, 2026 bilgilendirme: mesleki sağlık süreci (KDM-ERP)</a></li>
<li><a href="https://www.easa.europa.eu/document-library/notices-of-proposed-amendment/npa-2023-01" target="_blank" rel="noopener">EASA, NPA 2023-01: Training requirements for flight operations officers and flight dispatchers</a></li>
<li><a href="https://www.easa.europa.eu/en/document-library/opinions/opinion-no-012026" target="_blank" rel="noopener">EASA, Opinion No 01/2026: Regular update of the air operations rules</a></li></ul>`});

L.sort((a,b)=>{const [a1,a2]=a.id.split('.').map(Number),[b1,b2]=b.id.split('.').map(Number);return a1-b1||a2-b2;});
