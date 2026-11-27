/* ================= YENİ DERSLER A ================= */
nl({id:'1.6',mod:'m1',lv:2,t:'Altimetri: QNH, QFE, geçiş seviyesi ve sıcaklık düzeltmesi',min:12,body:`
<h3>Altimetre neyi ölçer?</h3><p>Altimetre aslında bir <b>barometredir</b>. Dış basıncı ölçer ve bunu, girilen referans basınca göre standart atmosferde karşılık gelen yüksekliğe çevirir. Referansı ne seçersen, gösterge o yüzeyin üzerindeki yüksekliği verir.</p>
<table class="t"><tr><th>Ayar</th><th>Referans</th><th>Altimetre ne gösterir?</th></tr>
<tr><td class="mono">QNH</td><td>Meydan basıncının deniz seviyesine indirgenmiş hali</td><td>Deniz seviyesine göre irtifa (altitude). Yerde meydan rakımını gösterir.</td></tr>
<tr><td class="mono">QFE</td><td>Pist eşiğindeki gerçek basınç</td><td>Pistin üzerindeki yükseklik (height). Yerde sıfır gösterir.</td></tr>
<tr><td class="mono">QNE / STD</td><td>1013,25 hPa</td><td>Basınç irtifası; yüze bölününce uçuş seviyesi (FL).</td></tr></table>
<h3>Geçiş irtifası, geçiş seviyesi, geçiş katmanı</h3><ul><li><b>Geçiş irtifası (TA):</b> Tırmanışta bunu geçerken altimetre STD'ye alınır. Meydana göre sabittir ve AIP'de yayımlanır.</li>
<li><b>Geçiş seviyesi (TL):</b> Alçalmada bu seviyeden geçerken QNH'a geçilir. QNH değiştikçe değişir ve ATIS'te yayımlanır.</li><li><b>Geçiş katmanı:</b> TA ile TL arası; burada seviyeyle uçulmaz.</li></ul>
<p>Neden? Alçak irtifada araziden ayrılık için gerçek irtifa (QNH) gerekir. Yüksekte ise herkesin aynı referansı (STD) kullanması ayırmayı güvenli kılar.</p>
<h3>Basınç değişince ne olur?</h3><p>Basınç yüksek bölgeden alçak bölgeye uçan ve altimetresini güncellemeyen bir uçak, gerçekte gösterdiğinden daha alçaktadır. Kural: <b>"Yüksekten alçağa, aşağıya dikkat."</b> Yaklaşık olarak 1 hPa, deniz seviyesine yakın 27–30 ft'e karşılık gelir.</p>
<h3>Sıcaklık hatası</h3><p>Altimetre standart sıcaklığı varsayar. Hava ISA'dan <b>soğuksa</b> hava sıkışır; uçak, altimetrenin gösterdiğinden <b>daha alçaktadır</b>. Pratik kural: ISA'nın her 10°C altı için yükseklikte yaklaşık %4 hata. Örneğin meydanın 3.000 ft üzerinde ve ISA−20'de, gerçek yükseklik yaklaşık 240 ft daha düşüktür.</p>
<p>Dispeçer açısından: Çok soğuk meydanlarda yaklaşma minimalarına ve engel aşma irtifalarına sıcaklık düzeltmesi uygulanır. Bu bazen yaklaşmanın kullanılabilirliğini etkiler. Yüksek ve sıcak meydanlarda ise <b>yoğunluk irtifası</b> performansı düşürür (Ders 2.5).</p>
<h3>Basınç ve yoğunluk irtifası</h3><ul><li><b>Basınç irtifası (PA)</b> ≈ rakım + (1013 − QNH) × 27</li><li><b>Yoğunluk irtifası (DA)</b> ≈ PA + 120 × (OAT − ISA sıcaklığı)</li></ul>
<p>Örnek: Rakım 5.000 ft, QNH 1003 → PA ≈ 5.270 ft. ISA sıcaklığı ≈ 4,6°C, gerçek sıcaklık 30°C → DA ≈ 5.270 + 120 × 25,4 ≈ <b>8.320 ft</b>. Uçak, kalkış performansı açısından 8.000 ft'in üzerindeymiş gibi davranır.</p>`});
lx('1.6',["QNH irtifa, QFE yükseklik, STD uçuş seviyesi verir.","TA sabit (AIP), TL QNH'a göre değişir (ATIS).","Soğukta gerçek irtifa daha düşüktür: ISA'nın her 10°C altı ≈ %4.","DA ≈ PA + 120 × (OAT − ISA)."],["Alçak basınca doğru uçarken altimetre güncellemenin önemini küçümsemek.","Soğuk havada minimalara sıcaklık düzeltmesi gerektiğini unutmak."]);
QS('1.6',[
 ["Yerde QFE ayarlı bir altimetre ne gösterir?",["Meydan rakımını","Sıfırı","1013,25 hPa'ya göre irtifayı","Geçiş irtifasını"],1,"QFE pist eşiğindeki basınçtır; yerde altimetre sıfır gösterir. QNH ayarlı olsaydı meydan rakımını gösterirdi."],
 ["Geçiş seviyesi (TL) neden sabit değildir?",["Uçak tipine göre değiştiği için","QNH değiştikçe TA ile arasında güvenli katman korunmak üzere ayarlandığı için","Mevsime göre AIP'de değiştiği için","Kule tercihine bırakıldığı için"],1,"TL, QNH'a göre seçilir; amaç TA ile TL arasında güvenli bir geçiş katmanı bırakmaktır. ATIS'te yayımlanır."],
 ["ISA'dan 20°C soğuk havada, meydanın 3.000 ft üzerinde altimetre ne kadar hatalıdır?",["Gerçek yükseklik yaklaşık 240 ft daha düşüktür","Gerçek yükseklik yaklaşık 240 ft daha yüksektir","Hata yoktur","Gerçek yükseklik 600 ft daha düşüktür"],0,"Pratik kural: her 10°C için ~%4 → %8 × 3.000 ≈ 240 ft. Soğukta uçak göstergeden alçaktadır."],
 ["Rakım 2.000 ft, QNH 993 hPa. Basınç irtifası yaklaşık kaçtır?",["1.460 ft","2.000 ft","2.540 ft","3.000 ft"],2,"(1013 − 993) × 27 = 540 ft eklenir: ~2.540 ft. Düşük basınç, basınç irtifasını yükseltir."],
 ["'Yüksekten alçağa, aşağıya dikkat' kuralı neyi anlatır?",["Yüksek basınçtan alçak basınca giderken altimetre güncellenmezse uçak göstergeden alçaktadır","Yüksek irtifadan alçalırken hız azaltılmalıdır","Yüksek arazide alçak uçulmamalıdır","Yüksek sıcaklıktan alçak sıcaklığa geçişte yakıt artar"],0,"Aynı ayarla basınç düşen bölgeye girmek, gerçekte daha alçakta olmak demektir. Soğuk hava da aynı yönde hata yapar."]]);

nl({id:'2.7',mod:'m2',lv:1,t:'Temel aerodinamik ve uçuş aletleri',min:13,body:`
<h3>Dört kuvvet</h3><p>Düz uçuşta <b>kaldırma</b> ağırlığa, <b>itki</b> sürüklemeye eşittir. Ağırlık arttıkça daha fazla kaldırma gerekir; bu da ya daha yüksek hız ya da daha büyük hücum açısı demektir.</p>
<p>Kaldırma formülü: <span class="mono">L = ½ · ρ · V² · S · C<sub>L</sub></span>. ρ hava yoğunluğu, V hız, S kanat alanı, C<sub>L</sub> kaldırma katsayısıdır (hücum açısıyla artar).</p>
<p>Bu formül dispeçere neyi anlatır?</p><ul><li><b>Yoğunluk düşükse</b> (sıcak ve yüksek meydan, ya da yüksek seviye), aynı kaldırma için daha yüksek gerçek hız gerekir. Kalkış koşusu uzar.</li><li><b>Ağır uçak</b> daha yüksek hızlarla kalkar ve iner; fren enerjisi ve iniş mesafesi artar.</li></ul>
<h3>Stall</h3><p>Hücum açısı <b>kritik açıyı</b> aşınca hava akımı kanattan ayrılır ve kaldırma çöker. Stall hızı ağırlıkla ve yük faktörüyle (dönüşte) artar. Kanatta buz, kritik açıyı düşürür ve stall hızını yükseltir. Temiz uçak kavramı bu yüzden hayatidir (Ders 10.3).</p>
<h3>Sürükleme</h3><ul><li><b>Parazit sürükleme:</b> Hızla artar (≈ V²).</li><li><b>İndüklenmiş sürükleme:</b> Kaldırma üretmenin bedelidir. Hız düştükçe ve ağırlık arttıkça artar.</li></ul>
<p>İkisinin toplamının en düşük olduğu hız, en az sürükleme hızıdır. Bekleme hızları bu bölgeye yakındır; bu yüzden bekleme yakıt akışı seyirden düşüktür.</p>
<h3>Yüksek irtifa ve Mach</h3><p>Yükseldikçe stall'a karşılık gelen gösterge hızı yaklaşık sabit kalır, ama azami hız sınırı (Mach) aşağı iner. İkisi arasındaki marj daralır. Ağır bir uçağın çok yükseğe çıkmaması bu yüzdendir: Buffet marjı (genelde 1,3 g) korunmalıdır. Planlama sistemlerinin "azami seviye" hesabı bu marja dayanır.</p>
<h3>Uçuş aletleri: pitot-statik sistem</h3><table class="t"><tr><th>Alet</th><th>Kullandığı basınç</th><th>Not</th></tr>
<tr><td>Hız göstergesi (ASI)</td><td>Pitot (toplam) + statik</td><td>Dinamik basıncı gösterir: IAS</td></tr><tr><td>Altimetre</td><td>Statik</td><td>Ders 1.6</td></tr><tr><td>Dikey hız göstergesi (VSI)</td><td>Statik (değişim hızı)</td><td>Tırmanış ve alçalma oranı</td></tr></table>
<p><b>Hız kavramları:</b> IAS (gösterge) → CAS (alet ve konum hatası düzeltilmiş) → TAS (yoğunluk düzeltilmiş) → GS (rüzgâr eklenmiş). Yüksekte TAS, IAS'ın çok üzerindedir.</p>
<h3>Dispeçer açısından</h3><p>Pitot ısıtma, ADR (hava verisi) ya da statik port arızaları MEL kalemi olarak karşına çıkar. Sonuçları RVSM kaybı, bilinen buzlanmada uçuş yasağı ya da düşük görüş yetkisinin kaybı olabilir.</p>`});
lx('2.7',["L = ½ρV²SC_L: yoğunluk düşerse veya ağırlık artarsa daha yüksek hız gerekir.","Buz kritik açıyı düşürür, stall hızını yükseltir.","Yüksekte stall ile Mach sınırı arasındaki marj daralır; azami seviye buna göre belirlenir.","IAS → CAS → TAS → GS."],["Yoğunluk irtifasının kalkış hızlarına ve mesafesine etkisini göz ardı etmek.","Pitot-statik arızalarını yalnız 'gösterge sorunu' sanmak; RVSM ve LVO yetkilerini etkiler."]);
QS('2.7',[
 ["Hava yoğunluğu azaldığında aynı kaldırmayı üretmek için ne gerekir?",["Daha düşük gerçek hız","Daha yüksek gerçek hız veya hücum açısı","Daha az itki","Daha küçük kanat alanı"],1,"L = ½ρV²SC_L: ρ azalınca V veya C_L (hücum açısı) artmalıdır. Sıcak ve yüksek meydanda kalkış koşusu bu yüzden uzar."],
 ["Kanatta buz birikmesinin aerodinamik etkisi nedir?",["Kritik hücum açısı düşer, stall hızı yükselir","Kritik açı artar, stall hızı düşer","Yalnız ağırlık artar, aerodinamik etki olmaz","Sürükleme azalır"],0,"Buz, profil şeklini bozar; akım daha düşük açıda ayrılır. Az miktarda kırağı bile tehlikelidir."],
 ["İndüklenmiş sürükleme hangi durumda en yüksektir?",["Düşük hız ve yüksek ağırlıkta","Yüksek hız ve düşük ağırlıkta","Yalnız seyirde","Yalnız tırmanışta"],0,"İndüklenmiş sürükleme kaldırma üretmenin bedelidir; düşük hızda yüksek hücum açısı gerektirdiğinden artar."],
 ["Pitot tüpü tıkanırsa hangi alet doğrudan etkilenir?",["Altimetre","Hız göstergesi","Dikey hız göstergesi","Manyetik pusula"],1,"ASI pitot ve statik basıncı kullanır. Altimetre ve VSI yalnız statiğe bağlıdır."],
 ["Ağır bir uçağın çok yüksek seviyede planlanmamasının aerodinamik nedeni nedir?",["Stall ile azami Mach arasındaki marjın (buffet marjı) daralması","Motorların yüksekte durması","Kabin basıncının korunamaması","Altimetrenin yanlış göstermesi"],0,"Yükseklerde iki sınır birbirine yaklaşır. Planlama sistemleri azami seviyeyi buffet marjına göre hesaplar."]]);

nl({id:'5.7',mod:'m5',lv:3,t:'Tam bir uçuş planı: adım adım',min:15,step:4,body:`
<h3>Amaç</h3><p>Planlama sistemleri bu işi saniyeler içinde yapar. Ama dispeçer, sistemin çıktısını denetleyebilmek ve sistem çöktüğünde elle plan yapabilmek için adımları bilmelidir. Uygulama sınavlarında da bu türden çok adımlı sorular beklenir. Aşağıdaki örnek, atölyedeki "Çok adımlı uçuş planı" alıştırmasıyla aynı yöntemi kullanır.</p>
<h3>Veriler</h3><table class="t"><tr><td>Rota (yer) mesafesi</td><td class="r">1.100 NM</td></tr><tr><td>Seyir TAS / ortalama rüzgâr</td><td class="r">450 kt / 30 kt karşı</td></tr><tr><td>Seyir yakıt akışı</td><td class="r">2.500 kg/sa</td></tr>
<tr><td>Tırmanış + alçalma (tablodan)</td><td class="r">25 dk · 1.900 kg · 160 NM</td></tr><tr><td>Taxi / alternate</td><td class="r">200 kg / 1.400 kg</td></tr><tr><td>Alternatta bekleme akışı</td><td class="r">2.200 kg/sa</td></tr>
<tr><td>DOW / payload</td><td class="r">44.000 / 16.000 kg</td></tr><tr><td>MZFW / MTOW / MLW</td><td class="r">64.300 / 79.000 / 67.400 kg</td></tr></table>
<p class="note">Tablolar eğitim amaçlıdır; gerçek planlamada operatörün onaylı performans verisi kullanılır.</p>
<h3>Adım 1: Süre</h3><p>Seyir mesafesi = 1.100 − 160 = 940 NM. GS = 450 − 30 = 420 kt. Seyir süresi = 940 / 420 × 60 ≈ 134,3 dk. <b>EET = 25 + 134 = 2:39</b>.</p>
<h3>Adım 2: Trip fuel</h3><p>Seyir yakıtı = 2.500 × 134,3 / 60 ≈ 5.595 kg. <b>Trip = 1.900 + 5.595 = 7.495 kg</b>.</p>
<h3>Adım 3: Rezervler</h3><ul><li>Contingency = max(%5 × 7.495 = 375; 5 dk bekleme = 2.200/12 ≈ 183) = <b>375 kg</b>.</li><li>FRF = 30 dk × 2.200 kg/sa = <b>1.100 kg</b>.</li><li>Alternate = 1.400 kg (pas geçme + alternata uçuş + yaklaşma).</li></ul>
<h3>Adım 4: Blok</h3><p>Blok = 200 + 7.495 + 375 + 1.400 + 1.100 = <b>10.570 kg</b>. Gerekçeli extra yok, discretionary kaptana bırakılır.</p>
<h3>Adım 5: Ağırlık kontrolü</h3><ul><li>ZFW = 44.000 + 16.000 = 60.000 (MZFW 64.300; marj 4.300)</li><li>TOW = 60.000 + (10.570 − 200) = 70.370 (MTOW 79.000; marj 8.630)</li><li>LW = 70.370 − 7.495 = 62.875 (MLW 67.400; marj 4.525)</li></ul>
<p><b>Underload = 4.300 kg</b>, sınırlayan MZFW. Satış ekibi en fazla 4,3 ton ek yük alabilir. Yakıt eklemek (tankering) MZFW'yi değil TOW ve LW'yi etkiler; burada 4,5 tona kadar fazladan yakıt LW sınırına takılmaz.</p>
<h3>Adım 6: Kontroller</h3><ul><li>Yakıt kapasiteyi aşıyor mu? (A320neo ~18.700 kg kullanılabilir: hayır)</li><li>ETA ± 1 sa varış ve alternat hava durumu planlama minimalarında mı? (Ders 5.3)</li><li>Seviye yarım daire kuralına ve MEL'e uygun mu?</li><li>Ekip FDP'si ETA'yı karşılıyor mu? (Ders 8.3)</li></ul>`});
lx('5.7',["Sıra: süre → trip → rezervler → blok → ağırlıklar → kontroller.","Tırmanış/alçalma mesafesini seyirden düşmeyi unutma.","Underload'u en kısıtlayıcı limit belirler; yakıt MZFW'yi etkilemez."],["Taxi fuel'ı TOW'a eklemek.","Contingency'yi 5 dakikalık bekleme alt sınırıyla karşılaştırmamak.","Hesap bittikten sonra hava, NOTAM ve FTL kontrollerini atlamak."]);
QS('5.7',[
 ["Rota 1.000 NM, tırmanış+alçalma 160 NM. GS 400 kt ise seyir süresi kaçtır?",["2:06","2:30","2:15","1:52"],0,"(1.000 − 160) / 400 = 2,1 sa = 2 sa 6 dk. Tırmanış ve alçalma mesafesi seyirden düşülür."],
 ["Blok 10.570 kg, taxi 200 kg, ZFW 60.000 kg. TOW kaçtır?",["70.570","70.370","60.200","70.770"],1,"TOW = ZFW + (blok − taxi) = 60.000 + 10.370. Taxi yakıtı kalkıştan önce yanar."],
 ["Trip 7.500 kg ve 5 dk bekleme 183 kg ise contingency nedir?",["183 kg","375 kg","750 kg","558 kg"],1,"%5 × 7.500 = 375 kg; 183 kg'dan büyük olduğu için contingency 375 kg."],
 ["Underload MZFW ile sınırlıysa fazladan yakıt eklemek underload'u nasıl etkiler?",["Azaltır","Etkilemez; yakıt ZFW'yi değiştirmez (TOW/LW marjları yeterliyse)","Artırır","Sıfırlar"],1,"ZFW yakıtsız ağırlıktır. Fazla yakıt yalnız TOW ve LW marjlarını tüketir."],
 ["Yakıt ve ağırlık hesabı bittikten sonra hangi kontrol yine de gereklidir?",["ETA ± 1 sa hava, NOTAM, seviye/MEL ve ekip FDP kontrolü","Hiçbiri; sayılar doğruysa plan tamamdır","Yalnız yolcu sayısı kontrolü","Yalnız yakıt fiyatı kontrolü"],0,"Sayısal olarak doğru bir plan, hava veya NOTAM nedeniyle geçersiz olabilir."]]);

nl({id:'8.4',mod:'m8',lv:2,t:'Türkiye: mevzuat, kurumlar ve hava sahası',min:11,body:`
<h3>Mevzuat hiyerarşisi</h3><ol><li><b>Uluslararası sözleşmeler:</b> Chicago Sözleşmesi, 5/6/1945 tarihli ve 4749 sayılı Kanun ile onaylanmıştır.</li>
<li><b>Kanunlar:</b> 14.10.1983 tarihli ve 2920 sayılı <b>Türk Sivil Havacılık Kanunu</b>; 10.11.2005 tarihli ve 5431 sayılı SHGM Teşkilat ve Görevleri Hakkında Kanun.</li>
<li><b>Yönetmelikler (SHY):</b> Örneğin <b>SHY-6A Ticari Hava Taşıma İşletmeleri Yönetmeliği</b> (RG 16.11.2013, 28823), SHY-1 Pilot Lisans, SHY-SMS Emniyet Yönetim Sistemi.</li>
<li><b>Talimatlar (SHT):</b> Örneğin <b>SHT-OPS</b> (Uçuş Operasyonlarına Yönelik Usul ve Esaslar Talimatı, 01.10.2020), SHT-OLAY (emniyet olaylarının raporlanması), SHT-KİRALAMA.</li>
<li><b>Operatör belgeleri:</b> Ops Manual A–D ve prosedürler. Otoritenin kabul ya da onayıyla geçerlidir.</li></ol>
<p>Türkiye EASA üyesi değildir, ama ticari operasyon kuralları büyük ölçüde AB'nin 965/2012 sayılı Air OPS tüzüğüyle uyumlu yazılmıştır. Akademideki EASA kuralları bu yüzden Türkiye'deki uygulamaya da büyük ölçüde karşılık gelir. Kesin değer için her zaman SHGM metnine bakılır.</p>
<h3>Kurumlar</h3><table class="t"><tr><th>Kurum</th><th>Rolü</th></tr>
<tr><td>SHGM</td><td>Otorite: lisanslar, işletme ruhsatları, denetim, mevzuat</td></tr>
<tr><td>DHMİ</td><td>Hava seyrüsefer hizmetleri (ATC) ve havacılık bilgi hizmetleri: Türkiye AIP'si, NOTAM ofisi; aynı zamanda birçok meydanın işletmecisi</td></tr>
<tr><td>Ulaştırma Emniyeti İnceleme Merkezi (UEİM)</td><td>Kaza ve ciddi olay incelemesi (Annex 13 karşılığı)</td></tr>
<tr><td>Meteoroloji Genel Müdürlüğü (MGM)</td><td>Havacılık meteorolojisi: METAR, TAF, SIGMET</td></tr></table>
<h3>Hava sahası</h3><p>Türkiye hava sahası iki uçuş bilgi bölgesine ayrılır: <b>Ankara FIR (LTAA)</b> ve <b>İstanbul FIR (LTBB)</b>. NOTAM'ların Q satırında hangi FIR'ın geçerli olduğu yazar (Ders 4.1). Saha kontrolünü DHMİ'nin kontrol merkezleri yürütür. Askeri tatbikat sahaları sık sık NOTAM'la aktive edilir; bu, rota ve seviye planlamasında önemli bir girdidir.</p>
<h3>Raporlama</h3><p>Emniyet olaylarının bildirimi SHT-OLAY kapsamında yapılır. Bu yükümlülük dispeçeri de kapsar: yanlış yakıt planı, yanlış alternat ya da kaçırılmış bir NOTAM gibi olaylar, "suçlu bulmak" için değil, sistemi düzeltmek için raporlanır (Ders 10.4 ve Psikoloji bölümündeki adil kültür yazısı).</p>`});
lx('8.4',["Sıra: sözleşme → kanun (2920) → yönetmelik (SHY) → talimat (SHT) → Ops Manual.","SHY-6A ticari işletmeler, SHT-OPS uçuş operasyonları.","DHMİ: ATC ve AIP; UEİM: kaza incelemesi; MGM: meteoroloji.","FIR'lar: Ankara (LTAA) ve İstanbul (LTBB)."],["EASA kuralını Türkiye'de doğrudan geçerli sanmak; SHGM metnini kontrol etmemek.","Askeri saha NOTAM'larını ilgisiz sanıp okumamak."]);
QS('8.4',[
 ["Türk Sivil Havacılık Kanunu'nun sayısı nedir?",["2920","5431","4749","2918"],0,"14.10.1983 tarihli ve 2920 sayılı Kanun. 5431 SHGM'nin teşkilat kanunudur."],
 ["Türkiye AIP'sini yayımlayan ve ATC hizmeti veren kurum hangisidir?",["SHGM","DHMİ","MGM","UEİM"],1,"DHMİ hava seyrüsefer ve havacılık bilgi hizmetlerini yürütür."],
 ["Türkiye'deki iki FIR hangileridir?",["Ankara (LTAA) ve İstanbul (LTBB)","Ankara ve İzmir","İstanbul ve Antalya","Tek FIR vardır"],0,"NOTAM Q satırında FIR kodu yer alır."],
 ["Ticari hava taşıma işletmelerinin ruhsatlandırılmasını düzenleyen yönetmelik hangisidir?",["SHY-1","SHY-6A","SHT-OLAY","SHY-SMS"],1,"SHY-6A Ticari Hava Taşıma İşletmeleri Yönetmeliği."],
 ["Türkiye'de havacılık kaza ve ciddi olaylarını inceleyen kurum hangisidir?",["SHGM Denetim Dairesi","Ulaştırma Emniyeti İnceleme Merkezi","DHMİ","Havayolunun kendi emniyet birimi"],1,"Annex 13 kapsamındaki bağımsız inceleme UEİM tarafından yapılır."]]);

nl({id:'8.5',mod:'m8',lv:2,t:'Hava kuralları (Annex 2) ve arama-kurtarma (Annex 12)',min:10,body:`
<h3>Hava kuralları</h3><p>Annex 2, her uçuşun uyması gereken genel kuralları, VFR ve IFR kurallarını içerir. Dispeçer için önemli olanlar:</p>
<ul><li><b>Uçuş planı zorunluluğu:</b> Kontrollü sahada IFR uçuşlar ve uluslararası uçuşlar için uçuş planı verilir (Ders 4.3).</li><li><b>Seyir seviyeleri:</b> Annex 2'nin seviye tablosu yarım daire kuralının dayanağıdır.</li>
<li><b>IFR asgari irtifa:</b> Rota üzerindeki tahmini konumun 8 km çevresindeki en yüksek engelin en az 1.000 ft üzeri; dağlık bölgede 2.000 ft (devletin aksine belirlemesi yoksa).</li>
<li><b>VFR görüş ve bulut mesafeleri (kontrollü saha, örnek):</b> 10.000 ft üstünde 8 km görüş; 10.000 ft altında 5 km görüş; buluttan yatayda 1.500 m, dikeyde 1.000 ft.</li>
<li><b>Önleme (interception):</b> İşaretler ve 121,5 MHz acil frekansı. Rota izni olmayan bir sahaya giren uçak önlenebilir; overflight izinleri bu yüzden ciddiye alınır.</li></ul>
<h3>Arama-kurtarma (SAR)</h3><p>ATS birimleri bir uçaktan haber alınamadığında üç aşamalı bir alarm süreci başlatır:</p>
<table class="t"><tr><th>Aşama</th><th>Ne zaman?</th></tr><tr><td class="mono">INCERFA</td><td>Belirsizlik: beklenen rapor 30 dakika içinde gelmezse veya uçak ETA'dan 30 dakika sonra varmazsa.</td></tr>
<tr><td class="mono">ALERFA</td><td>Alarm: Ulaşma girişimleri sonuçsuz kalırsa, iniş izni sonrası 5 dk içinde inmezse ya da uçağın emniyetinin tehlikede olduğu bilgisi alınırsa.</td></tr>
<tr><td class="mono">DETRESFA</td><td>Tehlike: Yakıtın bittiği hesaplanıyorsa, uçağın acil iniş yapmış olabileceği bilgisi varsa veya alarm aşamasındaki girişimler sonuç vermezse.</td></tr></table>
<p>Uçaklarda <b>ELT</b> (acil durum konum vericisi) bulunur; 406 MHz sinyalleri COSPAS-SARSAT uyduları ile algılanır.</p>
<h3>Dispeçerin SAR'daki rolü</h3><ul><li>Uçağa ACARS, SATCOM ya da telefonla ulaşmaya çalışmak ve ATS ile koordinasyon.</li><li>ATS'ye yakıt dayanma süresi, kişi sayısı (POB), DG ve acil ekipman bilgilerini vermek. Bunlar FPL madde 19'daki bilgilerdir (Ders 4.3).</li>
<li>Şirket kriz sürecini başlatmak (Ders 10.4).</li></ul>`});
lx('8.5',["IFR asgari irtifa: 8 km içinde en yüksek engelin 1.000 ft (dağlıkta 2.000 ft) üzeri.","SAR aşamaları: INCERFA → ALERFA → DETRESFA.","Madde 19 bilgileri SAR'da hayat kurtarır: dayanma süresi, POB, ekipman."],["Overflight izni olmayan rotaları 'kısa yol' diye planlamak.","Uçakla bağlantı koparken ATS'yi geç bilgilendirmek."]);
QS('8.5',[
 ["Uçak ETA'dan 30 dakika sonra varmadıysa ATS hangi aşamayı başlatır?",["DETRESFA","ALERFA","INCERFA","SAR gerekmez"],2,"İlk aşama belirsizlik (INCERFA) aşamasıdır; ardından ALERFA ve DETRESFA gelir."],
 ["Yakıtının bittiği hesaplanan bir uçak için hangi aşama ilan edilir?",["INCERFA","ALERFA","DETRESFA","Hiçbiri"],2,"Yakıtın tükendiği kabul edildiğinde tehlike (DETRESFA) aşamasına geçilir."],
 ["IFR uçuşta dağlık olmayan bölgede asgari irtifa kuralı nedir?",["8 km içindeki en yüksek engelin en az 1.000 ft üzeri","5 km içindeki engelin 500 ft üzeri","Her zaman FL100","Arazinin 2.000 ft üzeri"],0,"Dağlık bölgede 2.000 ft; devlet farklı belirleyebilir."],
 ["ELT sinyallerini uydudan algılayan sistem hangisidir?",["ADS-B","COSPAS-SARSAT","ACARS","GNSS"],1,"406 MHz ELT sinyalleri COSPAS-SARSAT uydularıyla algılanır."],
 ["SAR sırasında dispeçerin ATS'ye vereceği kritik bilgiler hangileridir?",["Yakıt dayanma süresi, kişi sayısı, DG ve acil ekipman","Yolcu yemek tercihleri","Bilet fiyatları","Bagaj etiket numaraları"],0,"Bunlar FPL madde 19 bilgileridir; arama planını doğrudan etkiler."]]);

nl({id:'9.5',mod:'m9',lv:2,t:'Rüzgâr üçgeni, eşit süre noktası (PET) ve dönüşü olmayan nokta (PNR)',min:14,body:`
<h3>Rüzgâr üçgeni</h3><p>Uçak havaya göre hareket eder; hava da yere göre hareket eder. Yerdeki rotayı (TC) izlemek için uçak burnunu rüzgâra doğru çevirir. Bu açıya <b>rüzgâr düzeltme açısı (WCA)</b> denir.</p>
<ul><li>Yan bileşen = rüzgâr hızı × sin(rüzgâr − rota)</li><li>WCA = asin(yan bileşen / TAS) ≈ 60 × yan bileşen / TAS (derece)</li><li>Baş (HDG) = TC ± WCA (rüzgâr sağdan geliyorsa sağa)</li><li>GS = TAS × cos(WCA) − karşı bileşen</li></ul>
<p>Örnek: TC 090°, TAS 450 kt, rüzgâr 140°/60 kt. Açı 50°: yan bileşen 46 kt (sağdan), karşı bileşen 39 kt. WCA ≈ 5,9° → HDG ≈ 096°. GS ≈ 448 − 39 ≈ 409 kt.</p>
<h3>Eşit süre noktası (PET)</h3><p>Rota üzerinde, ileri devam etmek ile geri dönmek arasında <b>süre bakımından fark olmayan</b> noktadır. Arıza (tıbbi acil, motor arızası, dekompresyon) bu noktadan önce olursa dönmek, sonra olursa devam etmek daha hızlıdır.</p>
<p><span class="mono">PET mesafesi = D × GS<sub>dönüş</sub> / (GS<sub>ileri</sub> + GS<sub>dönüş</sub>)</span></p>
<p>Rüzgâr yoksa PET tam ortadadır. Karşı rüzgârda PET kalkış meydanına doğru kayar; kuyruk rüzgârında varışa doğru kayar. Gerçek uygulamada arıza sonrası TAS da değişir (örneğin tek motorla daha yavaş). O zaman o senaryoya ait hızlar kullanılır. ETOPS'taki kritik nokta (Ders 5.6) aynı mantıktır, ama alternatif meydanlar arasında hesaplanır.</p>
<h3>Dönüşü olmayan nokta (PNR)</h3><p>Mevcut yakıtla (rezervler hariç) kalkış meydanına geri dönülebilecek en uzak noktadır.</p>
<p><span class="mono">PNR süresi = E × GS<sub>dönüş</sub> / (GS<sub>ileri</sub> + GS<sub>dönüş</sub>)</span>, E: kullanılabilir dayanma süresi. Mesafe = süre × GS<sub>ileri</sub>.</p>
<p>Örnek: E = 5 sa, TAS 450, ileri 50 kt karşı (GSo 400, GSh 500). PNR süresi = 5 × 500 / 900 = 2,78 sa; mesafe = 2,78 × 400 ≈ 1.111 NM.</p>
<h3>Nerede kullanılır?</h3><ul><li>Okyanus ve ıssız bölge geçişleri: kalkış meydanına geri dönüş tek seçenekse.</li><li>Alternatifi olmayan izole adalara uçuşlar (Ders 5.4).</li><li>Tıbbi acil ve basınç kaybı senaryolarında hızlı karar desteği.</li></ul>`,tool:'wind'});
lx('9.5',["WCA ≈ 60 × yan bileşen / TAS; rüzgâr sağdansa burun sağa.","PET = D × GSh / (GSo + GSh); karşı rüzgârda geriye kayar.","PNR süresi = E × GSh / (GSo + GSh)."],["PET'i her zaman rotanın ortası sanmak.","Arıza senaryosunun hızını (tek motor) normal TAS yerine kullanmamak.","PNR hesabında rezervleri dayanma süresine dahil etmek."]);
QS('9.5',[
 ["Rüzgâr rotanın sağından esiyorsa uçağın başı nasıl ayarlanır?",["Rotanın soluna","Rotanın sağına","Rota ile aynı","Rüzgârın tersine 90°"],1,"Uçak burnunu rüzgâra doğru çevirir; sağdan gelen rüzgârda baş, rotanın sağındadır."],
 ["TAS 480 kt, yan bileşen 40 kt. WCA yaklaşık kaçtır?",["2°","5°","8°","12°"],1,"60 × 40 / 480 = 5°."],
 ["Rüzgârsız durumda PET nerededir?",["Rotanın tam ortasında","Kalkış meydanına çok yakın","Varış meydanına çok yakın","PNR ile aynı noktada"],0,"İleri ve dönüş hızları eşitse PET orta noktadır."],
 ["Rota boyunca karşı rüzgâr varsa PET nereye kayar?",["Varışa doğru","Kalkış meydanına doğru","Değişmez","Rotanın dışına"],1,"Dönüş kuyruk rüzgârlı olduğu için daha hızlıdır; eşit süre noktası kalkışa doğru kayar."],
 ["D = 1.200 NM, GSo = 400 kt, GSh = 500 kt. PET'in A'dan uzaklığı?",["533 NM","600 NM","667 NM","720 NM"],2,"1.200 × 500 / 900 = 667 NM."]]);

nl({id:'9.6',mod:'m9',lv:3,t:'Okyanus operasyonları: Kuzey Atlantik (NAT HLA)',min:11,body:`
<h3>Neden farklı?</h3><p>Okyanus üzerinde radar kapsaması yoktur ya da sınırlıdır. Ayırma, uçağın kendi seyrüsefer doğruluğuna ve raporlarına dayanır. Dünyanın en yoğun okyanus hava sahası Kuzey Atlantik'tir. Prosedürleri ICAO'nun NAT Doc 007 belgesinde toplanır.</p>
<h3>NAT HLA</h3><ul><li><b>Yüksek seviye sahası (HLA):</b> FL285–FL420 arası. Eski adıyla MNPS.</li><li><b>Onay:</b> Uçak ve operatör NAT HLA onaylı olmalı. Bu bir operasyonel onaydır; uygun seyrüsefer sistemleri, ekip eğitimi ve prosedürler gerektirir.</li>
<li><b>RVSM ve PBN:</b> RVSM ve uygun RNP/RNAV spesifikasyonları gerekir. Veri bağlantısı (CPDLC ve ADS-C) ve performansa dayalı haberleşme-gözetim (PBCS) gereklilikleri bazı izlerde ve seviyelerde uygulanır.</li></ul>
<h3>Organize iz sistemi (OTS)</h3><p>Jet akımını en iyi kullanmak için her gün iki kez izler yayımlanır: Batıya giden gündüz trafiği için Shanwick, doğuya giden gece trafiği için Gander yayımlar. İzler harflerle adlandırılır: batı yönlü izler A, B, C… diye; doğu yönlü izler alfabenin sonundan, Z, Y, X… diye. Her iz mesajında bir <b>TMI</b> (Track Message Identification) numarası bulunur. Dispeçer, OFP'deki izin ve TMI'nin güncel mesajla uyumunu kontrol eder.</p>
<h3>Haberleşme ve raporlar</h3><ul><li>HF telsiz ve SELCAL, ya da veri bağlantısı (CPDLC ve ADS-C).</li><li>Planlanan raporlama noktalarında pozisyon raporu (Ders 11.2).</li><li>Okyanus girişinde, izin verilen iz, seviye ve Mach sayısının tutulması.</li></ul>
<h3>SLOP: stratejik yanal ofset</h3><p>Çok doğru seyrüsefer sistemleri, aynı izdeki uçakların tam aynı çizgide uçmasına yol açar. Çarpışma riskini azaltmak için uçaklar merkez hattın <b>en fazla 2 NM sağına</b> ofset uygulayabilir. Ofset kararı ekiptedir.</p>
<h3>Olağandışı durumlar</h3><p>ATC izni alınamadan izden ayrılmak gerekirse (basınç kaybı, motor arızası), PANS-ATM'deki olağandışı durum prosedürü uygulanır. Uçak en az 30° dönerek izden ayrılır ve 5 NM'lik bir ofset izine yerleşir. Seviyeyi de normalde kullanılan seviyelerden farklı tutar: FL410 altında 500 ft, üstünde 1.000 ft. Ardından mümkün olan en kısa sürede ATC ile iletişim kurar.</p>
<h3>Dispeçerin işi</h3><ul><li>İz seçimi: rüzgâr, yakıt ve seviye uygunluğu; uçağın onayları (HLA, RVSM, PBCS).</li><li>ETOPS gereklilikleri ve ERA'lar (Ders 5.6).</li><li>Okyanus girişinden önce güncel iz mesajı ve hava kontrolü; HF ve SATCOM ile uçuş takibi.</li></ul>`});
lx('9.6',["NAT HLA: FL285–FL420, operasyonel onay gerekir.","OTS günde iki kez: batı yönlü (Shanwick) ve doğu yönlü (Gander); TMI ile tanımlanır.","SLOP: merkez hattın en fazla 2 NM sağı."],["OFP'deki izin güncel TMI ile uyumunu kontrol etmemek.","HLA ya da RVSM onayı düşmüş uçağı okyanus izine planlamak."]);
QS('9.6',[
 ["NAT HLA hangi seviye aralığını kapsar?",["FL195–FL660","FL285–FL420","FL290–FL410","FL250–FL450"],1,"NAT HLA FL285–FL420 arasıdır; RVSM ise FL290–FL410'dur."],
 ["Batı yönlü gündüz izlerini hangi merkez yayımlar?",["Gander","Shanwick","Reykjavik","New York"],1,"Batı yönlü izleri Shanwick, doğu yönlü gece izlerini Gander yayımlar."],
 ["SLOP kapsamında ofset nasıl uygulanır?",["Merkez hattın en fazla 2 NM soluna","Merkez hattın en fazla 2 NM sağına","5 NM sağa veya sola","Ofset uygulanmaz"],1,"Stratejik yanal ofset yalnız sağa ve en fazla 2 NM'dir."],
 ["OFP'deki iz bilgisinin güncel olduğunu hangi değer doğrular?",["TMI numarası","Uçuş numarası","AIRAC tarihi","SELCAL kodu"],0,"Track Message Identification her iz mesajını tanımlar."],
 ["İzden ATC izni olmadan ayrılmak gereken bir acil durumda ofset ne kadardır?",["2 NM","5 NM","15 NM","30 NM"],1,"Güncel PANS-ATM prosedürü 5 NM ofset ve seviye farkı öngörür."]]);

nl({id:'11.2',mod:'m11',lv:2,t:'ATS mesajları, pozisyon raporu ve telsiz frazeolojisi',min:11,body:`
<h3>ATS mesajları</h3><p>Uçuş planı bir kez gönderilip unutulmaz. Değişiklikler standart mesajlarla bildirilir (ICAO Doc 4444, Ek 3):</p>
<table class="t"><tr><th>Mesaj</th><th>Ne zaman?</th></tr><tr><td class="mono">FPL</td><td>Uçuş planı</td></tr><tr><td class="mono">DLA</td><td>Rötar: EOBT ileri alınınca</td></tr><tr><td class="mono">CHG</td><td>Değişiklik: rota, seviye, tip, tescil, alternat vb.</td></tr>
<tr><td class="mono">CNL</td><td>İptal</td></tr><tr><td class="mono">DEP / ARR</td><td>Kalkış ve varış bildirimi</td></tr></table>
<p>Avrupa'da IFPS bir planı kabul edince <b>ACK</b>, reddedince <b>REJ</b> gönderir. EOBT 15 dakikadan fazla değişirse plan güncellenmelidir. Güncellenmeyen planlar slot sistemini ve ATC'yi yanıltır.</p>
<h3>Slot mesajları (Network Manager)</h3><table class="t"><tr><th>Mesaj</th><th>Anlamı</th></tr><tr><td class="mono">SAM</td><td>Slot tahsisi: CTOT bildirimi</td></tr><tr><td class="mono">SRM</td><td>Slot revizyonu: yeni CTOT</td></tr><tr><td class="mono">SLC</td><td>Slot gerekliliği kalktı</td></tr><tr><td class="mono">FLS</td><td>Uçuş askıya alındı (ör. güncellenmemiş EOBT)</td></tr></table>
<h3>Pozisyon raporu</h3><p>Radar olmayan sahalarda (okyanus) ve istendiğinde şu sırayla verilir:</p><ol><li>Uçağın tanıtımı (çağrı adı)</li><li>Konum</li><li>Zaman</li><li>Seviye</li><li>Bir sonraki konum ve tahmini zaman</li><li>Ondan sonraki önemli nokta</li></ol>
<pre class="mono">"LDS431, BESNA 1012, FL350, ESTIMATING RIDEL 1041, NEXT ODEGI"</pre>
<h3>Frazeoloji ve geri okuma</h3><p>ATC'nin şu talimatları <b>her zaman geri okunur</b>: izinler (rota), pist talimatları (kalkış, iniş, pist geçişi, pistte bekleme), seviyeler, başlar, hızlar, transponder kodları ve frekanslar. Dispeçer ile ekip arasında da aynı disiplin geçerlidir: Yakıt, frekans, seviye ve saat gibi kritik sayılar karşı taraftan tekrar ettirilir.</p>
<h3>İyi bir dispeçer mesajı</h3><ul><li>Konu en başta: "DIVERT OPTIONS", "WX UPDATE EDDM".</li><li>Sayılar birimleriyle: kg, dk, NM, Z.</li><li>Tek anlamlı: "consider" yerine net bir öneri ve gerekçe.</li><li>Kısa: ACARS ekranı küçüktür, ekip meşguldür.</li></ul>
<pre class="mono">WX UPDATE EDDM 0920Z
RVR 26R 350M FG, TREND NOSIG
EAT 0955Z. FOB AT HOLD 3250KG
BINGO EDDS 2597KG = 17 MIN
SUGGEST DIVERT EDDS IF NO APCH BY 0952Z
DISPATCH IST/OCC</pre>`});
lx('11.2',["FPL, DLA, CHG, CNL, DEP, ARR; IFPS: ACK/REJ.","Slot: SAM, SRM, SLC, FLS.","Pozisyon raporu: tanıtım, konum, zaman, seviye, sonraki nokta/ETA, ondan sonraki nokta.","Kritik sayılar geri okunur."],["EOBT değiştiği hâlde DLA göndermemek (FLS riski).","ACARS mesajında birimsiz sayı ve belirsiz öneri yazmak."]);
QS('11.2',[
 ["EOBT 40 dakika ileri alındı. Hangi mesaj gönderilir?",["CNL","DLA","ARR","SAM"],1,"Delay mesajı EOBT'yi günceller; 15 dakikayı aşan değişikliklerde gereklidir."],
 ["Network Manager yeni bir CTOT bildirdiğinde hangi mesaj gelir?",["SAM","SRM","SLC","REJ"],1,"Slot Revision Message; ilk tahsis SAM ile gelir."],
 ["IFPS'in uçuş planını reddettiğini bildiren mesaj hangisidir?",["ACK","REJ","MAN","FLS"],1,"REJ: plan reddedildi, düzeltilip yeniden gönderilmeli."],
 ["Pozisyon raporunda 'seviye'den hemen sonra ne gelir?",["Bir sonraki konum ve tahmini zaman","Yakıt miktarı","Sıcaklık","Kişi sayısı"],0,"Sıra: tanıtım, konum, zaman, seviye, sonraki konum ve ETA, ondan sonraki önemli nokta."],
 ["Aşağıdakilerden hangisi her zaman geri okunması gereken bir ATC talimatıdır?",["Trafik bilgisi","Transponder kodu","Hava durumu bilgisi","Rüzgâr bilgisi (bilgi amaçlı)"],1,"İzinler, pist talimatları, seviye, baş, hız, SSR kodu ve frekans geri okunur."]]);
