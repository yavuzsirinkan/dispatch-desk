# Dispatch Desk: proje rehberi

Bu dosya, projeye yeni bir oturumda devam eden geliştirici (veya Claude) için yazıldı. Önce bunu, sonra `docs/KARARLAR.md`'yi oku.

## Proje ve çalışma biçimi

- Eğitim amaçlı, EASA tabanlı uçuş harekât (dispeçer) simülatörü ve akademisi. Arayüz dili Türkçe.
- Sahibi: Yavuz Selim Şirinkan. Kod yazmıyor; kararları ve testi o veriyor, uygulamayı Claude yapıyor. Yanıtlar Türkçe.
- Hedef: gerçekçi ve teknik. Basitleştirilmiş "herkes için" katmanları bilinçli olarak reddedildi (bkz. KARARLAR).
- Ana sayfa teknik ve sade kalmalı. Sahibinin adı yalnızca en altta küçük harfle geçer; kariyerinden söz edilmez.
- Yeni içerikte kaynak gösterilir: mevzuat referansı (CAT.OP.MPA.181 gibi) ya da APA biçiminde akademik kaynak.

## Çalışma tercihleri (kullanıcının belirttikleri)

- **Önemli noktalarda dur ve konuş.** Bir faz bittiğinde ya da yön değişecekse durumu özetle, fikir sun ve onayını al. Kullanıcı "burada duralım, şunları araya alalım" dediğinde o işler yol haritasına eklenir.
- **Hiçbir fikri atlama.** Konuşulup onaylanan geliştirme fikirleri, sırası değişse bile yol haritasından düşürülmez. Kullanıcının ifadesi: "diğer unsurları es geçmeni istemiyorum".
- **Odak dispeçerlik.** Psikoloji bölümü genişletilmez; insan faktörleri yalnızca simülatörün içinde, operasyonel gerçekçiliğe hizmet ettiği kadar işlenir.
- **Hedef LinkedIn'de proje olarak paylaşmak.** Paylaşmadan önce yayına hazırlık maddeleri (aşağıda) tamamlanır.
- **Büyük işleri faz olarak ver.** İş bitince test et, GitHub'a yükle, KARARLAR.md'yi güncelle ve kısaca ne değiştiğini anlat.

## Bekleyen kararlar

- **NOTAM kaynağı:** kayıt gerektiren servis kabul edildi (28 Kasım 2026); hangi servisin kullanılacağı araştırılacak.
- İngilizce dil seçeneği en son eklenecek; README'deki Claude ifadesi kalıyor (bkz. KARARLAR).

## Depo yapısı

| Yol | İçerik |
|---|---|
| `src/*.js`, `src/shell.html` | Kaynak modüller ve HTML/CSS iskeleti |
| `src/build.py` | Derleyici: modülleri `shell.html`'deki `/*__ANAHTAR__*/` yerlerine koyup kökte `index.html` üretir |
| `index.html` | Derlenmiş site. GitHub Pages bunu yayınlar. **Elle düzenlenmez.** |
| `tests/` | `t.js` (senaryo üretici kontrolü), `test4.py`, `test4r.py`, `test5.py`, `test6.py` (Playwright uçtan uca) |
| `scripts/build_navdata.py` | OurAirports ve Natural Earth'ten `data/navdata.json` üretir (yalnızca stdlib) |
| `.github/workflows/navdata.yml` | navdata'yı her pazartesi 03:17 UTC'de ve elle tetiklenince yeniler |
| `worker/hava-aktarici.js` | Cloudflare Worker: aviationweather.gov METAR/TAF aktarıcısı |
| `docs/KARARLAR.md` | Tasarım kararları ve gerekçeleri |

## Derleme ve yayın

```bash
python3 src/build.py        # index.html'i üretir
git add -A && git commit    # kaynak + index.html birlikte commit edilir
git push                    # main → GitHub Pages (birkaç dakika)
```

Commit mesajlarının sonuna şu satırlar eklenir:

```
Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: <oturum bağlantısı>
```

Sitenin bir kopyası Claude artifact'i olarak da tutuluyor. Orada canlı veri (METAR, navdata) çalışmaz; yalnızca github.io ve localhost'ta çalışır.

## Yükleme sırası ve TDZ kuralı (en önemli tuzak)

Bütün modüller tek bir `<script>` içinde birleştirilir; sıra `build.py` içindeki `ORDER` listesidir. `ui.js` yüklenirken hemen `buildSC()` ve `render()` çalışır.

- `ui.js`'ten **sonra** yüklenen modüllerin üst düzey `const`/`let` değişkenleri bu anda henüz tanımsızdır (temporal dead zone).
- `buildSC` içinden çağrılan fonksiyonlar (`opsInit`, `hfInit`, `cdInit`, `rwBuild`) **function declaration** olmalı ve kendi dosyalarının üst düzey `const`/`let`'lerine dokunmamalıdır.
- Geç yüklenen modüller ekranı genişletmek için `R[i]`'yi sarmalar ve dosyanın sonunda `render()`'ı yeniden çağırır. Örnekler: `ops.js`, `hf.js`, `navdata.js`.
- Yeni modül eklerken: `shell.html`'e `/*__ANAHTAR__*/` satırı, `build.py`'deki `ORDER`'a kayıt.

## Durum modeli

- `PR`: kalıcı profil (localStorage): mod, kariyer geçmişi, akademi ilerlemesi, ayarlar. `PR.mode`: `home | base | sim | acad | psy`.
- `SC`: görev senaryosu. `buildSC(mk)` ile görev anahtarından (`{kind, seed, base, date, …}`) **deterministik** üretilir.
- `S`: oyuncunun görevdeki durumu: seçimler, yakıt girdileri, kararlar, uçuş takibi.
- `R[0..10]`: adım ekranlarını üreten fonksiyonlar. `STEPS` (ui.js) adım adlarını ve tamamlanma koşullarını tutar.
- Tıklamalar `data-act` ile tek bir dinleyicide işlenir (ui.js). Geç modüller kendi eylemleri için capture-phase dinleyici ekler (live.js, hf.js).
- `window.__dd`: testlerin kullandığı kancalar (`start`, `S`, `SC`, `refState`, `computePlan`, `score`, `ffScore` …).

## Senaryo ve puanlama zinciri

`genMission` (scen.js) → `opsInit` (ops.js: CTOT / FDP / tankering) → `hfInit` (hf.js: bilişsel tuzak) → `cdInit` (capt.js: görüş ayrılığı ve ACARS). Gerçek hava görevlerinde araya `rwApply` (realwx.js) girer.

- `computePlanSC` (engine.js): trip, rezervler, ağırlıklar, ETA. LMC kütlesi `payloadSC` içinde.
- `evaluate` (rules.js): mevzuat referanslı kontroller (`crit / warn / info`). Kaptan, `crit` varsa planı reddeder.
- `refState` / `costOf` (rules.js): verimlilik puanı için referans plan.
- Toplam puan ağırlıkları `ui.js` → `finish` eyleminde.
- Uçuş içi senaryolar ve puanı: flight.js (`ffScore`, `ffOutcome`).
- `capt.js`: kaptanla görüş ayrılığı (`cdInit` → `cdShow` / `cdChoose`, puan `cdScore`) ve uçuştaki ACARS talepleri (`acw`, `acc`, `acf`; `ffEvents`, `fire`, `ffDecHTML`, `ffScore` sarmalanır).
- `hf.js`: tuzaklar (`alt`, `press`, `auto`, `lmc`). `hfRecord()` ilk sunumda sonucu kaydeder. Debriefte `temHTML()` ve `hfHTML()` gösterilir.

## Canlı veri

- Worker: `https://dispatch-hava.yavuzselimsirinkan.workers.dev/metar?ids=…` ve `/taf?ids=…` (en fazla 12 ICAO). CORS yalnızca `https://yavuzsirinkan.github.io`.
- `data/navdata.json` biçimi:
  - `apt[ICAO] = [ad, lat, lon, elev, ülke, şehir, [[le, he, uzunluk_ft, genişlik_ft, yüzey, ışık, le_hdgT]]]`
  - `nav = [[ident, tip, freq_khz, lat, lon, ad]]`
  - `coast`, `border` = çizgi listeleri
- OurAirports'taki pist yönleri bazen yanlış. Pist tanımı ve uzunluk güvenilir; yön için pist adından türetilen değer kullanılır.

## Testler

Gerekenler: Node, Python 3 ve Playwright. Chrome yolu `CHROME` ortam değişkeniyle verilir; varsayılan `/usr/bin/google-chrome`. Ekran görüntüleri `DD_OUT` klasörüne gider; varsayılan `/tmp/dd-test`.

```bash
node tests/t.js                       # senaryo üretici: "crit 0" görülmeli
python3 tests/test4.py 0 t0           # eğitim görevi uçtan uca
python3 tests/test4.py 8 t8           # rastgele görev (seed 8)
python3 tests/test4.py 16 f16 A fell  # tuzağa bilerek düşen akış
python3 tests/test4r.py 1 r1          # gerçek hava görevi (ağ taklitli)
python3 tests/test5.py; python3 tests/test6.py   # akademi ve arayüz turu
```

Her değişiklikten sonra en az şunlar çalıştırılır: `t.js`, `test4.py` 0/8/19, `test4r.py`, `test5.py` ve `test6.py`. Hepsinde `ERR []` / `ERRS []` görülmeli.

## Yol haritası (Kasım 2026 itibarıyla)

1. ~~**İnsan faktörleri, 2. kısım:** kaptanla anlaşmazlık senaryoları ve ACARS iletişimi.~~ Tamamlandı (28 Kasım 2026, `capt.js`).
2. **Faz 3'ün devamı:**
   - Gerçek NOTAM kaynağı (araştırılacak, çoğu kayıt istiyor)
   - Rota noktalarının gerçek VOR ve hava yollarına bağlanması
   - Harita altlığı
3. **Çıktılar:** OFP'nin PDF olarak indirilmesi, SimBrief OFP içe aktarma.
4. **Vardiya modu:** aynı anda birden fazla uçuş, NASA-TLX, SAGAT soruları, KSS.
5. **Yayına hazırlık:**
   - "Eğitim amaçlıdır" uyarısı
   - Mobil kontrol
   - Ziyaretçi istatistiği (Cloudflare Web Analytics)
   - Testlerin CI'da çalışması
   - Kendi alan adı
   - İngilizce dil seçeneği (kullanıcı kararı: en son eklenecek)
6. **Paylaşım:** demo video, bir dispeçerin incelemesi, LinkedIn.

## Bilinen küçük sorunlar

- Bazı akademi adımlarının uzunlukları dengesiz.
- Birkaç kısa açıklama İngilizce kaldı.
