/* ================= ANA SAYFA (teknik) ================= */
let HOME_PLAYED=false,HSTEP=0,HNF='Q';
const HLIFE=[
 ['Brifing','Uçuş numarası, tescil, STD, tahmini yolcu ve yük, ekip. Görev rastgele bir tohumdan üretilir; aynı tohum her zaman aynı senaryoyu verir.','Kontrol: uçuş verisinin eksiksiz okunması'],
 ['Teknik durum','Açık MEL ve CDL kalemleri, kategori ve son tarihleriyle. Bir kalem irtifa sınırı, ek yakıt, buzlanma yasağı veya alternat şartı getirebilir.','Kontrol: MEL kısıtlarının plana yansıması'],
 ['Hava','Kalkış, varış ve alternatlar için METAR, TAF ve yol üstü SIGMET. TAF, tahmini varış saati etrafındaki pencereye göre yorumlanır; BECMG ve TEMPO ayrı ele alınır.','Kontrol: planlama minimaları, ETA ± 1 saat penceresi'],
 ['NOTAM','Q satırı ve E maddesiyle tam ICAO formatında NOTAM listesi. Uçuşu etkileyen kayıtlar (pist kapanışı, ILS arızası, kısıtlı saha) ayıklanır.','Kontrol: etkileyen NOTAM\'ların tespiti'],
 ['Rota ve irtifa','Üç alternatif rota, her biri için rüzgâr bileşeni, mesafe, süre ve trip yakıtı. Yarım daire kuralı, MEL irtifa sınırı ve SIGMET alanı seviyeyi kısıtlar.','Kontrol: yasal seviye, SIGMET kesişimi'],
 ['Alternat','Varış alternatı ve gerekiyorsa ikinci alternat. Alternatın hava durumu ve NOTAM\'ları ayrıca değerlendirilir.','Kontrol: alternat minimaları ve uygunluğu'],
 ['Yakıt','Taxi, trip, contingency, alternat, final reserve, ek ve ekstra yakıt. MEL, slot ve tankering kararları yakıtı etkiler.','Kontrol: zorunlu bileşenler, gerekçesiz ekstra yakıt'],
 ['Ağırlık ve denge','ZFW, TOW ve LW, A320neo yapısal limitlerine (MZFW, MTOW, MLW) ve yakıt kapasitesine göre. Ek kargo ile limitler arasında denge kurulur.','Kontrol: tüm yapısal ve kapasite limitleri'],
 ['Release ve takip','Plan kaptana sunulur; kaptan gerekçeyle reddedebilir. Uçuş sırasında sis, tıbbi acil veya basınç kaybı gibi olaylarda dispeçer seçenek hazırlar ve bingo yakıtı hesaplar.','Kontrol: karar kalitesi, karar süresi, bingo hesabı']];
const HROAD=[
 ['Faz 1','Planlama ve kural motoru','Yakıt, ağırlık, hava ve NOTAM kontrollerini mevzuat referanslı kurallara bağlayan ilk sürüm.','done'],
 ['Faz 2','Uçuş takibi ve akademi','Uçuş sırası karar noktaları, IROPS senaryoları ve temel dersler.','done'],
 ['Faz 2.5–2.8','Görev sistemi ve akademi','Rastgele görevler, kâğıt evrak ve imza, kaptan incelemesi; 67 derslik akademi, deneme sınavları, aralıklı tekrar; slot, görev süresi ve tankering kararları.','done'],
 ['Faz 3','Gerçek veri','Canlı METAR ve TAF, gerçek havayla kurulan görevler, gerçek meydan ve pist verisi, VOR katmanı ve kıyı/sınır haritası devrede. Sırada gerçek NOTAM\'lar ve rota noktalarının gerçek seyrüsefer verisine bağlanması.','now'],
 ['İnsan faktörleri','Tuzaklar ve TEM','Görevlere gömülü bilişsel tuzaklar (rutin alternat, maliyet baskısı, otomasyon hatası, son dakika değişikliği) ve LOSA çerçevesinde tehdit/hata debriefi devrede. Sırada kaptanla anlaşmazlık ve ACARS iletişimi.','now'],
 ['Faz 4','Performans ve yükleme','Kalkış performansı, loadsheet ve ağırlık merkezi; operasyonel kararların ayrıntılı modellenmesi.','next'],
 ['Faz 5–6','Vardiya ve analitik','Aynı anda birden fazla uçuşun izlendiği vardiya modu, iş yükü (NASA-TLX) ve durumsal farkındalık (SAGAT) ölçümleri, SimBrief OFP içe aktarma ve OFP PDF çıktısı.','next']];
const HNOTAM=[
 ['Q','Q) EDMM/QMRLC/IV/NBO/A/000/999/4821N01147E005','Niteleyici satır. EDMM: München FIR. QMRLC: Q kodu; MR pist, LC kapalı. IV: IFR ve VFR trafiğini etkiler. NBO: amaç (operatör brifingi, uçuş öncesi brifing, uçuş operasyonu). A: kapsam meydan. 000/999: alt ve üst sınır (FL). 4821N01147E005: merkez koordinat ve 5 NM yarıçap.'],
 ['A','A) EDDM','Etkilenen meydan: München.'],
 ['B','B) 2611270600','Başlangıç: 27 Kasım 2026, 06:00 UTC (YYMMDDhhmm).'],
 ['C','C) 2611271400','Bitiş: 27 Kasım 2026, 14:00 UTC. Sonunda EST olsaydı tahmini bitiş anlamına gelirdi.'],
 ['E','E) RWY 08R/26L CLSD DUE MAINT.','Açık metin: 08R/26L pisti bakım nedeniyle kapalı. Dispeçer için sorular: Tek pistle kapasite düşecek mi, slot ya da bekleme beklenir mi, hangi yaklaşmalar kullanılabilir?']];
function homeSpecs(){const q=L.reduce((a,l)=>a+(l.quiz?l.quiz.length:0),0);let nApt=47,nFir=24;try{nApt=Object.keys(DB).length;nFir=FIRS.length;}catch(e){}const t=x=>(x/1000).toFixed(1).replace('.',',');
 return [['Uçak modeli',`${AC.name}: DOW ${t(AC.DOW)} t, MZFW ${t(AC.MZFW)} t, MTOW ${t(AC.MTOW)} t, MLW ${t(AC.MLW)} t`],['Performans','FL280–FL370 için TAS, yakıt akışı, tırmanış ve alçalma tabloları; rüzgâr bileşenine göre yer hızı'],
  ['Veritabanı',`Görevlerde ${nApt} meydan, ${nFir} FIR, 3 üs (LTFM, LTFJ, LTAI). Gerçek meydan, pist ve VOR/DME/NDB verisi OurAirports'tan, harita Natural Earth'ten; GitHub Actions ile haftalık güncellenir.`],['Kural motoru','27 kontrol; her biri bir mevzuat ya da operasyon el kitabı referansıyla'],
  ['Uçuş sırası olaylar','Düşük görüş (LVP), tıbbi acil, kabin basınç kaybı'],['Operasyonel kararlar','ATFM slotu (CTOT), ekip görev süresi (FDP), tankering'],
  ['Akademi',`${MODS.length} modül, ${L.length} ders, ${q} ders sorusu, ${typeof EN_BANK!=='undefined'?EN_BANK.length:99} İngilizce soru, ${GLOSS.length} terim, Leitner tipi aralıklı tekrar`],['Canlı veri','METAR ve TAF: NOAA Aviation Weather Center, Cloudflare Worker üzerinden. Gerçek havalı görevlerde TAF\'lar ayrıştırılıp kural motorunun hava modeline çevrilir.'],
  ['Kayıt','İlerleme tarayıcıda tutulur; sıkıştırılmış ve doğrulamalı yedek koduyla taşınır']];}
function homeBg(){return `<svg class="hbg" viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
 ${[...Array(13)].map((_,i)=>`<line x1="${i*100}" y1="0" x2="${i*100}" y2="560" class="bgl"/>`).join('')}${[...Array(6)].map((_,i)=>`<line x1="0" y1="${i*100+40}" x2="1200" y2="${i*100+40}" class="bgl"/>`).join('')}
 ${[...Array(12)].map((_,i)=>_T(i*100+4,36,`${String(8+i).padStart(3,'0')}°E`,'class="bgt"')).join('')}${[...Array(5)].map((_,i)=>_T(4,i*100+136,`${49-i}°N`,'class="bgt"')).join('')}
 <path d="M-20 200 L230 92 L700 20 L1220 0" class="bga"/><path d="M130 -10 L230 92 L-20 290" class="bga"/><path d="M0 520 L700 470 L1220 540" class="bga"/>
 ${_T(380,48,'UL851','class="bgt"')}${_T(30,232,'UN606','class="bgt"')}${_T(900,500,'UM725','class="bgt"')}
 <g transform="translate(230 92)" class="bgvor"><circle r="46"/>${[...Array(36)].map((_,i)=>{const a=i*10*Math.PI/180,r1=i%3?42:38;return `<line x1="${(Math.sin(a)*r1).toFixed(1)}" y1="${(-Math.cos(a)*r1).toFixed(1)}" x2="${(Math.sin(a)*46).toFixed(1)}" y2="${(-Math.cos(a)*46).toFixed(1)}"/>`;}).join('')}<polygon points="0,-6 5.2,3 -5.2,3"/></g>
 ${_T(284,98,'VOR/DME 114.2','class="bgt"')}</svg>`;}
function homeChart(){const fx=[['TUDEP',318,128],['NOBOR',262,92],['BELUL',200,74],['LISUN',140,72],['LELIS',92,78]];
 return `<svg class="hchart" viewBox="0 0 420 200" role="img" aria-label="LTFM'den EDDM'ye örnek rota">
 <defs><pattern id="hgrid" width="35" height="35" patternUnits="userSpaceOnUse"><path d="M35 0H0V35" fill="none" class="hg"/></pattern></defs>
 <rect width="420" height="200" fill="url(#hgrid)"/>
 <path d="M8 150 C70 140 100 168 150 160 S240 146 270 156 340 186 414 170" class="hcoast" fill="none"/>
 <path d="M52 92 L36 150" class="halt" fill="none"/><circle cx="36" cy="150" r="4" class="hfix"/><text x="46" y="160" class="hlbl s">EDDS</text>
 <path id="hroute" d="M372 150 L318 128 L262 92 L200 74 L140 72 L92 78 L52 92" class="hroute" fill="none" pathLength="1"/>
 ${fx.map(([n,x,y])=>`<path d="M${x} ${y-5} L${x+5} ${y+4} L${x-5} ${y+4}Z" class="hfixt"/><text x="${x}" y="${y-9}" text-anchor="middle" class="hlbl s">${n}</text>`).join('')}
 <circle cx="372" cy="150" r="6" class="hapt"/><circle cx="52" cy="92" r="6" class="hapt"/>
 <text x="372" y="176" text-anchor="middle" class="hlbl">LTFM</text><text x="52" y="118" text-anchor="middle" class="hlbl">EDDM</text>
 <text x="410" y="18" text-anchor="end" class="hlbl s">FL360 · 856 NM · W/C M035</text>
 ${HOME_PLAYED?`<g class="hplane fly" transform="translate(58 90) rotate(161)">`:`<g class="hplane">`}<path d="M-9 0 L6 -2 L9 0 L6 2 Z M-2 -1 L-5 -8 L-2 -8 L3 -1 Z M-2 1 L-5 8 L-2 8 L3 1 Z M-8 -1 L-10 -4 L-8 -4 L-6 -1 Z M-8 1 L-10 4 L-8 4 L-6 1 Z" class="hpl"/>
 ${HOME_PLAYED?'':`<animateMotion dur="3.4s" begin="indefinite" fill="freeze" rotate="auto" keyPoints="0;0.985" keyTimes="0;1" calcMode="spline" keySplines="0.4 0 0.2 1"><mpath href="#hroute"/></animateMotion>`}</g></svg>`;}
function homeRelease(){const fuel=[['TAXI','200'],['TRIP','5 269'],['CONT 5%','263'],['ALTN EDDS','1 203'],['FINRES','1 055'],['EXTRA','0'],['BLOCK','7 990']];
 const wt=[['ZFW','60 708','64 300'],['TOW','68 498','79 000'],['LW','63 229','67 400']];
 return `<figure class="hrel"><div class="hrel-h"><span>OPERATIONAL FLIGHT PLAN</span><span>LDS 969 · TC-LZE</span></div>${homeChart()}
 <div class="hofp"><div class="hrow" style="--i:0"><span>LTFM 0605Z</span><span>EDDM 0846Z</span><span>A20N · FL360</span></div>
 <div class="hrow r" style="--i:1">LTFM TUDEP NOBOR BELUL LISUN LELIS EDDM</div>
 <div class="hcols"><table style="--i:2"><caption>YAKIT (KG)</caption>${fuel.map(([a,b])=>`<tr class="${a==='BLOCK'?'tot':''}"><th>${a}</th><td>${b}</td></tr>`).join('')}</table>
 <table style="--i:3"><caption>AĞIRLIK (KG)</caption><tr><th></th><td>PLAN</td><td>LİMİT</td></tr>${wt.map(([a,b,c])=>`<tr><th>${a}</th><td>${b}</td><td class="lim">${c}</td></tr>`).join('')}</table></div></div>
 <div class="hrel-f"><span>DSP ✓ · PIC ✓ · REL 0505Z</span></div><div class="hstamp" aria-hidden="true">RELEASED</div>
 <figcaption>Simülatörün ürettiği bir görevden örnek OFP özeti; sayılar motorun kendi hesabıdır.</figcaption></figure>`;}
function homeMetar(){const ids=lvIds().slice(0,4);const rows=ids.map(k=>LWX.data[k]&&LWX.data[k].metar).filter(Boolean);
 if(!rows.length)return '';return `<section class="hsec hlive"><div class="hsh"><h2>Canlı veri</h2><span class="note">NOAA Aviation Weather Center, ${lvAge(rows[0])}</span></div>
 <ul class="hmetar">${rows.map(m=>{const fc=FLC[m.fltCat];return `<li><b>${m.icaoId}</b>${fc?`<span class="pill ${fc[1]}">${fc[0]}</span>`:''}<code>${esc((m.rawOb||'').replace(/^METAR\s+/,''))}</code></li>`;}).join('')}</ul></section>`;}
function homeNotam(){const cur=HNOTAM.find(x=>x[0]===HNF)||HNOTAM[0];
 return `<section class="hsec hnot"><h2>Bir NOTAM'ın anatomisi</h2><p class="hlead">Görevlerdeki NOTAM'lar ICAO formatındadır. Bir satıra dokun; o alanın ne anlattığını gör.</p>
 <div class="hnot-g"><div class="hnotam" aria-label="Örnek NOTAM"><span class="hn-id">A1234/26 NOTAMN</span>${HNOTAM.map(([k,t])=>`<button data-act="hnf" data-k="${k}" class="${k===HNF?'on':''}" aria-pressed="${k===HNF}">${esc(t)}</button>`).join('')}</div>
 <div class="hnot-d" role="status"><p class="hnk">${cur[0]}) alanı</p><p>${cur[2]}</p></div></div></section>`;}
function homeArch(){const B=(x,y,w,t,s,c)=>`<g class="hab ${c||''}"><rect x="${x}" y="${y}" width="${w}" height="54" rx="4"/>${_T(x+12,y+23,t,'class="habt"')}${_T(x+12,y+41,s,'class="habs"')}</g>`;
 const A=(x1,y1,x2,y2)=>`<path d="M${x1} ${y1} L${x2} ${y2}" class="haw" marker-end="url(#ham)"/>`;
 return `<svg class="harch" viewBox="0 0 960 300" role="img" aria-label="Sistem mimarisi şeması"><defs><marker id="ham" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8Z" class="hamk"/></marker></defs>
 ${B(10,30,176,'Görev üreteci','tohum → hava, NOTAM, MEL')}${A(188,57,202,57)}${B(204,30,160,'Planlama arayüzü','11 adım, kâğıt evrak')}${A(366,57,380,57)}${B(382,30,166,'Kural motoru','27 kontrol, referanslı','k')}${A(550,57,564,57)}${B(566,30,186,'Kaptan incelemesi','kabul ya da gerekçeli ret')}${A(754,57,768,57)}${B(770,30,180,'Uçuş modeli','konum, yakıt, olaylar')}
 <path d="M860 86 V120 H110 V150" class="haw" marker-end="url(#ham)" fill="none"/>${B(10,152,230,'Debrief','TEM, insan faktörleri, süreler','k')}
 ${B(400,152,200,'Akademi','67 ders, sınav, tekrar')}${B(620,152,330,'Canlı veri','aviationweather.gov → Worker → tarayıcı','l')}
 ${B(400,236,550,'Yerel kayıt','tarayıcı depolaması; sıkıştırılmış, doğrulamalı yedek kodu')}</svg>`;}
function homeHTML(){const s=HLIFE[HSTEP];
 return `<div class="home ${HOME_PLAYED?'still':''}">
 <section class="hhero">${homeBg()}<div class="hhero-t"><h1>Dispeçer masası, tarayıcıda.</h1>
  <p class="hlead">Dispatch Desk, ticari bir uçuşun yerdeki planlamasını uçtan uca simüle eder: MEL, hava, NOTAM, rota, yakıt, ağırlık ve denge, kaptan onayı ve uçuş takibi. Her karar kurallara göre denetlenir ve gerekçesiyle değerlendirilir.</p>
  <div class="hcta"><button class="btn pri big" data-act="mode" data-m="base">Görev al</button><button class="btn big" data-act="mode" data-m="acad">Akademiyi aç</button></div></div>${homeRelease()}</section>
 ${homeMetar()}
 <section class="hsec hpur"><h2>Sitenin amacı</h2><div class="hpur-g"><div class="hprose">
  <p>Uçuş harekât dispeçeri, bir uçuşun yerdeki planlamasını yapan ve uçuş boyunca operasyonel kontrolü kaptanla birlikte yürüten kişidir. ABD kurallarında dispeçer, uçuş öncesi planlamadan ve kalkış izninden kaptanla ortak sorumludur; Avrupa'da ve Türkiye'de görev tanımı operatöre göre değişse de bu kararların merkezi uçuş harekât birimidir.</p>
  <p>Pilotaj için ayrıntılı simülatörler yaygın; dispeçer masasını kurallarıyla birlikte deneyimletecek araçlar ise oldukça sınırlı. Dispatch Desk bu boşluk için tasarlandı: dispeçerin karar sürecini gerçekçi veriler, mevzuat referanslı kontroller ve açıklamalı geri bildirimle öğretmeyi amaçlayan, kurulum gerektirmeyen ücretsiz bir ortam.</p>
  <p>Site eğitim amaçlıdır. Gerçek operasyonda kullanılmaz; lisans ya da operatör eğitiminin yerini tutmaz.</p></div>
  <dl class="hprin"><div><dt>Kurala dayalı</dt><dd>Her kontrol bir mevzuat ya da operasyon el kitabı referansına bağlı.</dd></div><div><dt>Açıklanabilir</dt><dd>Her puan ve her ret nedeniyle birlikte gösterilir.</dd></div><div><dt>Tekrarlanabilir</dt><dd>Görevler tohumdan üretilir; aynı tohum aynı senaryoyu verir.</dd></div><div><dt>Gerçek veriye açık</dt><dd>Canlı METAR ve TAF ile başladı; NOTAM ve seyrüsefer verisi sırada.</dd></div></dl></div></section>
 <section class="hsec hlife"><h2>Bir görevin akışı</h2><p class="hlead">Her görev bu sırayla ilerler. Bir aşamaya dokun; simülatörün o adımda neyi denetlediğini gör.</p>
  <ol class="hsteps" role="tablist">${HLIFE.map(([t],i)=>`<li><button role="tab" aria-selected="${i===HSTEP}" data-act="hstep" data-i="${i}" class="${i===HSTEP?'on':''} ${i<HSTEP?'past':''}"><span class="hn">${i+1}</span><span>${t}</span></button></li>`).join('')}</ol>
  <div class="hstep-d" role="tabpanel"><h3>${s[0]}</h3><p>${s[1]}</p><p class="hck">${s[2]}</p></div></section>
 ${homeNotam()}
 <section class="hsec harc"><h2>Sistem mimarisi</h2><p class="hlead">Görevden debrief'e veri akışı ve sistemin bileşenleri.</p><div class="harch-w">${homeArch()}</div>
  <table class="hspec"><tbody>${homeSpecs().map(([a,b])=>`<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join('')}</tbody></table></section>
 <section class="hsec hexp"><h2>Bölümler</h2>
  <div class="hroute3"><button data-act="mode" data-m="base"><b>Simülasyon</b><span>Üs seçimi, görev panosu, 11 adımlı planlama, kaptan incelemesi, uçuş takibi ve TEM/insan faktörleri debriefi.</span></button>
  <button data-act="mode" data-m="acad"><b>Akademi</b><span>Temelden ileri seviyeye ${L.length} ders, hesap atölyesi, SHGM formatına yakın deneme sınavları ve aralıklı tekrar.</span></button>
  <button data-act="mode" data-m="psy"><b>Havacılık psikolojisi</b><span>İş yükü, vardiya ve yorgunluk, stres, karar verme ve tükenmişlik üzerine kaynaklı yazılar.</span></button></div></section>
 <section class="hsec hroad"><h2>Yol haritası</h2><ol class="hphases">${HROAD.map(([n,t,d,s])=>`<li class="${s}"><span class="hdot" aria-hidden="true"></span><div><p class="hph"><b>${n}</b> ${t}${s==='now'?' <span class="pill p-warn">devam ediyor</span>':''}</p><p>${d}</p></div></li>`).join('')}</ol></section>
 <footer class="hfoot"><p>Eğitim amaçlıdır; gerçek uçuş planlamasında kullanılmaz. Lodos Hava Yolları ve görevlerdeki rota noktaları kurgusaldır. Hava verisi: NOAA Aviation Weather Center. Meydan ve seyrüsefer verisi: OurAirports. Harita: Natural Earth.</p>
  <p class="hby"><a href="https://github.com/yavuzsirinkan/dispatch-desk" target="_blank" rel="noopener">GitHub</a> · Yavuz Selim Şirinkan</p></footer></div>`;}
function homePlay(){if(HOME_PLAYED)return;HOME_PLAYED=true;const reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;const am=document.querySelector('.hplane animateMotion');const pl=document.querySelector('.hplane');
 if(am&&!reduce){setTimeout(()=>{try{if(pl)pl.classList.add('fly');am.beginElement();}catch(e){}},1000);}else if(am){try{am.setAttribute('dur','0.001s');am.beginElement();if(pl)pl.classList.add('fly');}catch(e){}}
 setTimeout(()=>{if(PR.mode==='home')lvGet(lvIds());},4800);}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act=hstep],[data-act=hnf]');if(!b)return;e.stopPropagation();
 if(b.dataset.act==='hstep'){HSTEP=+b.dataset.i;render();const t=document.querySelector('.hsteps .on');if(t)t.focus({preventScroll:true});}
 else{HNF=b.dataset.k;render();const t=document.querySelector('.hnotam .on');if(t)t.focus({preventScroll:true});}},true);
if(PR.mode==='home')render();
