/* ================= ARAYÜZ v3 ================= */
const PKEY='dd-profile-v3',MKEY='dd-mission-v4';
const $=id=>document.getElementById(id);
const fmt=n=>(n==null||isNaN(n))?'—':Math.round(n).toLocaleString('tr-TR');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let PR={name:'Dispeçer',base:'LTFM',sound:true,vlev:2,board:[],hist:[],mode:'home',lesson:null,apage:'home',acad:{q:{}},tools:{},ws:null,exam:null,examHist:[]};
const blankM=mk=>({mk,step:0,seen:{},quiz:{},notam:{},notamLocked:false,route:null,fl:null,alt:null,altShown:false,fuel:{taxi:200,cont:'',frf:'',extra:'',disc:0},
  cargoExtra:'',chk:{},pic:'',released:false,help:[],wxSel:{},nf:'all',rejects:0,lastReject:null,P:null,ff:null,sigD:false,alt2:null,clk:0,ts:{},views:0,decs:0,delay:0,relT:null,capt:null,opsC:null});
let S=null;
try{const v=JSON.parse(localStorage.getItem(PKEY)||'null');if(v)PR=Object.assign(PR,v);}catch(e){}
acadMigrate();
try{const v=JSON.parse(localStorage.getItem(MKEY)||'null');if(v&&v.mk){S=Object.assign(blankM(v.mk),v);SC=buildSC(v.mk);}}catch(e){S=null;}
if(PR.vlev==null)PR.vlev=PR.sound?2:0;const applyVol=()=>{FX.on=PR.vlev>0;FX.setVol(PR.vlev===2?0.38:0.13);};applyVol();
function buildSC(mk){return cdInit(mk.kind==='tutorial'?buildTutorial():mk.kind==='real'?rwBuild(mk):hfInit(opsInit(genMission(mk.base,mk.seed,new Date(mk.date)))));}
const save=()=>{try{localStorage.setItem(PKEY,JSON.stringify(PR));localStorage.setItem(MKEY,JSON.stringify(S));}catch(e){}};
const useHelp=k=>{if(!S.help.includes(k))S.help.push(k);};
function refillBoard(){const d=new Date().toISOString();while(PR.board.length<3)PR.board.push({kind:'random',seed:Math.floor(Math.random()*1e9),base:PR.base,date:d});}
if(!PR.board.length)refillBoard();

/* ---------- adımlar ---------- */
const STEPS=[
 {t:'Görev brifingi',done:s=>!!s.seen.brief},{t:'Teknik durum (MEL)',done:s=>s.quiz.mel!=null},{t:'Hava durumu',done:s=>['q1','q2','q3'].every(k=>s.quiz[k]!=null)},
 {t:'NOTAM',done:s=>s.notamLocked},{t:'Rota ve irtifa',done:s=>!!(s.route&&s.fl)},{t:'Alternat seçimi',done:s=>!!s.alt},
 {t:'Yakıt planı',done:s=>['cont','frf','extra'].every(k=>s.fuel[k]!==''&&s.fuel[k]!=null)},{t:'Ağırlık ve yük',done:s=>s.cargoExtra!==''},
 {t:'OFP ve imza',done:s=>s.released},{t:'Uçuş takibi',done:s=>!!(s.ff&&s.ff.end)},{t:'Debrief',done:s=>!!(s.ff&&s.ff.end)}];
const GROUPS={0:'Hazırlık',4:'Planlama',8:'İmza',9:'Uçuş'};
const LEARN=[
`<h3>Öğren · Dispeçerin rolü</h3><p><b>Uçuş harekât uzmanı</b>, bir uçuşun güvenli, yasal ve ekonomik olarak planlanmasından ve takibinden sorumludur. Teknik durumu, hava durumunu ve NOTAM'ları değerlendirir, yakıtı ve alternatı belirler, planı kaptana sunar ve uçuşu izler.</p><p>EASA sisteminde son karar kaptanındır. FAA Part 121'de dispeçer ile kaptan ortaklaşa sorumludur.</p><h4>Kural seti</h4><p>EASA Air OPS, <b>Basic Fuel Scheme</b>: <span class="ref">CAT.OP.MPA.181</span> <span class="ref">CAT.OP.MPA.182</span>.</p><p class="note">Kurgusal havayolu; uçak, meydan ve performans değerleri eğitim amaçlı temsili değerlerdir.</p>`,
`<h3>Öğren · MEL</h3><p><b>MEL</b>, hangi arızayla hangi koşulla uçulabileceğini söyler. Kategoriler: A (özel süre), B (3 gün), C (10 gün), D (120 gün).</p><p><b>(M)</b> bakım prosedürüdür. <b>(O)</b> ise operasyonel prosedürdür ve dispeçeri bağlar: irtifa limiti, yakıt kapasitesi, meydanda GPU/ASU gereksinimi gibi. <span class="ref">ORO.MLR.105</span></p>`,
`<h3>Öğren · METAR, TAF ve ETA penceresi</h3><p><b>METAR</b> o anki gözlemdir. <b>TAF</b> ise tahmindir ve planlama TAF'a göre yapılır.</p><p>Varış ve alternatlar için bakılan aralık <b>ETA − 1 saat → ETA + 1 saat</b>'tir. Timeline'daki macenta çerçeve bu penceredir ve seçtiğin rotaya ve irtifaya göre kayar.</p><ul><li><b>BECMG</b>: Kötüleşme aralığın başından, iyileşme aralığın sonundan itibaren sayılır.</li><li><b>TEMPO / PROB</b>: Pencereyle kesişen kötüleşmeler hesaba katılır.</li></ul><p><b>Tavan</b>, BKN veya OVC olan en alçak katmandır (VV de tavan sayılır).</p>`,
`<h3>Öğren · NOTAM okuma</h3><p>Kritik NOTAM çoğu zaman alakasızların arasında kaybolur. Bu bilinen bir insan faktörleri riskidir: <b>NOTAM yorgunluğu</b>.</p><p>Her NOTAM için üç filtre uygula:</p><ol><li><b>Zaman</b>: Uçuşumun ilgili anında aktif mi?</li><li><b>Mekân ve irtifa</b>: Rotama ve seviyeme dokunuyor mu?</li><li><b>İşlev</b>: Planımdaki bir unsuru (pist, yaklaşma, taksi süresi, alternat, yakıt) değiştiriyor mu?</li></ol>`,
`<h3>Öğren · Rota, irtifa ve trip fuel</h3><p>Trip fuel = tırmanış + seyir + alçalma + yaklaşma. Mesafe, rüzgâr, irtifa ve ağırlık birlikte belirler; hesap iteratiftir.</p><h4>Seviye seçimi</h4><p><b>Yarım daire kuralı</b>: Doğu yönlü (000°–179°) uçuşlarda tek, batı yönlü (180°–359°) uçuşlarda çift seviyeler kullanılır. MEL irtifa limiti ve SIGMET dikey sınırları da seçimi kısıtlar.</p>`,
`<h3>Öğren · Alternat seçimi</h3><p>Alternatın ETA penceresindeki tahmini <b>planlama minimalarının</b> üzerinde olmalıdır:</p><table class="t"><tr><th>Yaklaşma</th><th>Tavan</th><th>RVR/VIS</th></tr><tr><td>Tip B (ILS)</td><td class="r">DA/H + 200 ft</td><td class="r">+ 800 m</td></tr><tr><td>Tip A (LNAV, VOR)</td><td class="r">MDA/H + 400 ft</td><td class="r">+ 1500 m</td></tr></table><p><span class="ref">AMC6 CAT.OP.MPA.182 Tablo 2</span></p><p>Değerlendirme sırası: rüzgâra göre pist → o pistte <b>kullanılabilir</b> yaklaşmalar (NOTAM, kuyruk rüzgârı limiti) → en düşük minimalı yaklaşmanın planlama minimaları → pencere tahmini → şirket kategorisi ve ekip yetkisi.</p>`,
`<h3>Öğren · EASA yakıt bileşenleri</h3><ul><li><b>Taxi</b>: Yerel koşullara göre (NOTAM).</li><li><b>Trip</b>: Sistem hesaplar.</li><li><b>Contingency</b>: max(%5 trip, varışta 5 dk bekleme).</li><li><b>Alternate</b>: Sistem hesaplar.</li><li><b>Final reserve</b>: Alternatta 1500 ft'te 30 dk bekleme, kütle ≈ ZFW + FRF.</li><li><b>Extra</b>: Öngörülen gecikmeler ve sapmalar için.</li><li><b>Discretionary</b>: Kaptanın takdiri.</li></ul><p>Block fuel, MEL ile düşmüş olabilecek <b>kullanılabilir yakıt kapasitesini</b> aşamaz.</p>`,
`<h3>Öğren · Ağırlıklar ve underload</h3><p>ZFW = DOW + payload → MZFW. TOW = ZFW + takeoff fuel → MTOW. LW = TOW − trip → MLW.</p><p><b>Underload</b> = min(MZFW − ZFW, MTOW − TOW, MLW − LW). En küçük farkı veren limit <b>sınırlayan ağırlıktır</b>. Yük eklemek rezerv yakıtları da biraz artırır.</p>`,
`<h3>Öğren · OFP, imza ve kaptan</h3><p><b>OFP</b>, ekibin uçuşu yürüteceği belgedir. Dispeçer planı imzalar ve kaptana sunar. Kaptan planı inceler: yasal değilse reddeder, kabul ederse imzalar.</p><p>Her red emniyet puanından düşer. Reddedilen planı düzelttikten sonra yeniden imzalaman gerekir.</p><p>Kaptana yazacağın not, DRM'in somut aracıdır: kısa, öncelikli, eyleme dönük.</p>`,
`<h3>Öğren · Uçuş takibi</h3><p>Release'ten sonra uçuş hızlandırılmış zamanda ilerler. ACARS raporları, meteoroloji güncellemeleri ve ATC bilgileri yazıcıdan düşer. Kritik anlarda simülasyon durur ve senden karar bekler.</p><p class="mono">Bingo = alternate fuel + FRF</p><p class="mono">Bekleme (dk) = (FOB − bingo) ÷ akış (kg/dk)</p><p>Uçuşta alternatlar <b>operasyon minimalarına</b> göre değerlendirilir. Son karar kaptanındır; senin işin doğru bilgiyi doğru zamanda sunmak.</p><p>Ekip ve hub kontrol ACARS ile bilgi ya da talep gönderebilir. Doğru uplink taslağını seç ve hızlı yanıtla: gönderdiğin her sayı ekibin kararına girer.</p>`,
`<h3>Öğren · Debrief</h3><p>Planlama bölümünde her kontrol bir kurala bağlıdır. Uçuş takibi bölümü üç kararını ve sonucu değerlendirir. Görevi tamamladığında sonuç kariyer kaydına işlenir.</p>`];
const ADV=['Gerçek bir OCC\'de bu uçuş, aynı anda izlenen 15–40 uçuştan biri olurdu. Faz 5\'teki vardiya modu bu iş yükünü simüle edecek.',
'Birden fazla MEL kaleminin birleşik etkisine dikkat et ve her kalemin süresinin uçuş sonuna kadar geçerli olduğunu doğrula.',
'Sıcaklık ile çiy noktası arasındaki fark 1–2°C\'ye inmişse ve rüzgâr zayıfsa, sabah saatlerinde TAF\'ta olmasa bile sis riski vardır.',
'Bir NOTAM tek başına zararsız görünüp başka bir bilgiyle birleşince kritikleşebilir: alternatta ILS kaybı ve alçak tavan gibi.',
'SIGMET\'in dikey sınırlarına bak: oraj tepeleri genelde seyir irtifasının üstündedir ama bir türbülans katmanından seviye değiştirerek kaçınılabilir.',
'Uçuş içinde alternatlar operasyon minimalarına göre değerlendirilir. Burada elediğin bir meydan Faz 2\'de seçenek haline gelebilir.',
'Contingency harcanmak için konur; final reserve ise harcanmamak için.',
'Fazla yakıt LW\'yi büyütür; kısa sektörlerde MLW, uzun sektörlerde MTOW veya yakıt kapasitesi sınırlar.',
'Kaptan bir planı reddettiğinde bunu kişisel algılama: iki kişilik kontrol sistemi tam olarak bunun için var.',
'Alternatı değiştirmek bingo\'yu, dolayısıyla bekleme süresini değiştirir. Yakın ama marjinal bir alternat ile uzak ama sağlam bir alternat arasındaki ikilem, dispeçerliğin özüdür.',
'Havacılıktaki "just culture" yaklaşımı, hataların açıkça raporlanmasını ve sistemin iyileştirilmesini önceler.'];
const LINKS={0:['1.1','1.2'],1:['2.2'],2:['3.1','3.2'],3:['4.1'],4:['5.1','2.3','3.4','1.3'],5:['5.3','3.5'],6:['5.2','5.4'],7:['2.1'],8:['4.3','7.1'],9:['6.1','6.2','6.3','7.2'],10:['7.1','7.2']};
const lessonById=id=>L.find(l=>l.id===id),modById=id=>MODS.find(m=>m.id===id);
const lessonDone=l=>{const s=lessonScore(l);return s.ans===s.n&&s.ok/s.n>=PASS_L;};
const lvPill=lv=>`<span class="pill lv${lv}">${LV[lv]}</span>`;
function linksHTML(i){const ls=(LINKS[i]||[]).map(lessonById).filter(Boolean);return ls.length?`<div class="deep"><h4>Akademi'de derinleş</h4>${ls.map(l=>`<button class="lk" data-act="lesson" data-id="${l.id}"><span class="mono">${l.id}</span> ${l.t} ${lvPill(l.lv)}</button>`).join('')}</div>`:'';}
const advHTML=i=>ADV[i]?`<div class="adv"><h4>İleri seviye not</h4><p>${ADV[i]}</p></div>`:'';

/* ---------- canlı özet ---------- */
function summaryHTML(){const p=computePlan(S);const rows=[['Rota / FL',(S.route||'—')+' / '+(S.fl?'FL'+S.fl:'—')],['Alternat',S.alt||'—'],['Trip',fmt(p.t.trip)+' kg'],['Block',fmt(p.block)+' kg'],['ZFW',fmt(p.zfw)],['TOW',fmt(p.tow)],['LW',fmt(p.lw)],['EET',hm(p.t.min)],['ETA',hhmm(p.eta)+'Z']];
  const stale=(num(S.fuel.cont)!=null&&num(S.fuel.cont)<p.contReq-5)||(num(S.fuel.frf)!=null&&num(S.fuel.frf)<p.frfReq-15);
  return `<div class="card sum"><h3 style="margin:0 0 6px;font-size:13px">Canlı plan özeti</h3><table>${rows.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table>${stale?'<div class="alert">ZFW veya rota değişti: contingency/FRF artık asgarinin altında olabilir.</div>':''}<p class="note" style="margin-top:8px">Seçim yapılmayan alanlar için varsayılan değerlerle tahmin gösterilir.</p></div>`;}

/* ---------- adım ekranları ---------- */
const R=[];
const roleOf=k=>k===SC.base?'Kalkış':k===SC.dest?'Varış':'Alternat adayı';
R[0]=()=>`<h1>Görev brifingi</h1><p class="lede">Saat ${hhmm(SC.now)}Z. Lodos Hava Yolları OCC'sinde vardiyadasın. ${hhmm(SC.std)}Z'de kalkacak ${SC.flight}'in uçuş planını hazırlayıp kaptana sunman gerekiyor.</p>
<div class="card"><div class="kv">
<div><span>Uçuş</span><b>${SC.flight} / ${SC.callsign}</b></div><div><span>Sektör</span><b>${SC.base} → ${SC.dest}</b></div><div><span>Varış</span><b>${SC.apts[SC.dest].name}</b></div>
<div><span>Uçak</span><b>A320neo · ${SC.reg}</b></div><div><span>STD</span><b>${hhmm(SC.std)}Z</b></div><div><span>Yolcu</span><b>${SC.pax} (std. 84 kg)</b></div>
<div><span>Bagaj</span><b>${fmt(SC.bags)} kg</b></div><div><span>Kargo</span><b>${fmt(SC.cargo)} kg</b></div><div><span>DOW</span><b>${fmt(AC.DOW)} kg</b></div>
<div><span>Ekip</span><b>${SC.crew.cap} · ${SC.crew.fo}</b></div><div><span>Ekip meydan yetkisi</span><b>Kategori A–B</b></div><div><span>Yakıt fiyatı</span><b>${SC.fuelPrice.toFixed(2).replace('.',',')} USD/kg</b></div></div></div>
<div class="card"><h2 style="margin-top:0">Limitler (A320neo)</h2><table class="t"><tr><th>Limit</th><th class="r">kg</th></tr><tr><td>MZFW</td><td class="r">${fmt(AC.MZFW)}</td></tr><tr><td>MTOW</td><td class="r">${fmt(AC.MTOW)}</td></tr><tr><td>MLW</td><td class="r">${fmt(AC.MLW)}</td></tr><tr><td>Kullanılabilir yakıt</td><td class="r">${fmt(AC.MAXFUEL)}</td></tr></table></div>
<p>Evraklar sağ üstteki <b>Evrak</b> çekmecesinde. Doldurdukça OFP ve loadsheet kâğıtları senin el yazınla dolacak.</p>
<button class="btn pri" data-act="brief">Brifingi okudum, başla</button>`;
R[1]=()=>`<h1>Teknik durum (MEL)</h1><p class="lede">${SC.reg}'nın açık ertelenmiş arızaları. Her kalemin plana etkisini değerlendir.</p>
<div class="card"><table class="t"><tr><th>MEL</th><th>Kalem</th><th>Kat.</th><th>Son gün</th><th>Prosedür</th></tr>${SC.mel.map(m=>`<tr><td class="mono">${m.ref}</td><td>${m.item}</td><td>${m.cat}</td><td class="mono">${m.due}</td><td>${m.proc}</td></tr>`).join('')}</table>
<p class="note" style="margin-top:8px">MEL numaraları ve prosedürleri eğitim amaçlı temsilidir.</p></div>${quizHTML('mel')}`;
function timeline(){const p=computePlan(S),h0=Math.floor((SC.std-60)/60),h1=h0+7,x=m=>((m/60-h0)/(h1-h0)*100);const wa=p.eta-60,wb=p.eta+60;
  const rows=[SC.base,SC.dest,...SC.alts].map(k=>{const W=SC.wx[k];const segs=[];const mc=ceilOf(W.main.cl),cls=c=>c<500?'c-lo':c<1000?'c-mid':'c-hi';
    const bc=W.groups.filter(g=>g.t==='BECMG').sort((a,b)=>a.a-b.a);let st=h0*60,cur={c:mc,txt:`${visStr(W.main.vis)} ${clStr(W.main.cl)}`};
    bc.forEach(g=>{segs.push([st,g.a,cur.txt,'base',cur.c]);segs.push([g.a,g.b,'BECMG → '+[g.vis!=null?visStr(g.vis):'',g.cl?clStr(g.cl):''].join(' '),'bc']);st=g.b;cur={c:g.cl?ceilOf(g.cl):cur.c,txt:[g.vis!=null?visStr(g.vis):'',g.cl?clStr(g.cl):''].join(' ')};});
    segs.push([st,h1*60,cur.txt,'base',cur.c]);W.groups.filter(g=>g.t!=='BECMG').forEach(g=>segs.push([g.a,g.b,`${g.t} ${g.vis!=null?visStr(g.vis):''} ${g.cl?clStr(g.cl):''}`,'sub',g.cl?ceilOf(g.cl):mc]));
    return `<div class="tlrow"><b>${k}</b><div class="lane">${segs.filter(s=>s[1]>h0*60&&s[0]<h1*60).map(s=>{const a=Math.max(s[0],h0*60),b=Math.min(s[1],h1*60);return `<div class="seg ${s[3]==='sub'?'sub':'base'} ${s[3]==='bc'?'c-bc':cls(s[4])}" style="left:${x(a)}%;width:${x(b)-x(a)}%" title="${esc(s[2])}">${esc(s[2])}</div>`;}).join('')}
    ${k!==SC.base?`<div class="win" style="left:${x(wa)}%;width:${x(wb)-x(wa)}%">${k===SC.dest?'<span>ETA ±1s</span>':''}</div>`:''}</div></div>`;}).join('');
  return `<div class="card"><div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px"><b>TAF zaman çizelgesi</b><span class="note">Macenta: ETA ${hhmm(p.eta)}Z ±1 saat (rota ${p.r}, FL${p.fl})</span></div>
  <div class="tl" style="margin-top:26px">${rows}</div><div class="axis"><span></span><div>${Array.from({length:8},(_,i)=>h0+i).map(h=>`<i style="left:${x(h*60)}%">${p2(h%24)}Z</i>`).join('')}</div></div>
  <p class="note">Mavi: tavan ≥ 1000 ft · Amber: 500–999 ft · Kırmızı: < 500 ft · Taralı: BECMG geçişi · İnce bant: TEMPO/PROB.</p></div>`;}
function tokRow(k,kind,txt){const sel=S.wxSel[k];return `<div class="tok"><span class="lbl">${kind}</span>${txt.split(' ').map((t,i)=>`<button data-act="tok" data-a="${k}" data-k="${kind}" data-i="${i}" class="${sel&&sel.k===kind&&sel.i===i?'on':''}">${esc(t)}</button>`).join('')}</div>`;}
function decodeToken(t){let m;if(t==='TAF')return 'Terminal Meydan Tahmini (TAF).';if(t==='AMD')return 'Değiştirilmiş tahmin.';if(t==='SPECI')return 'Özel (koşul değişince yayınlanan) gözlem.';
  if(/^[A-Z]{4}$/.test(t)&&SC&&SC.apts&&SC.apts[t])return `ICAO kodu: ${t} — ${SC.apts[t].name}.`;if(/^[A-Z]{4}$/.test(t)&&!['TEMPO','BECMG','NOSIG','AUTO','CAVOK','PROB'].includes(t)&&!/^(FEW|SCT|BKN|OVC)/.test(t))return `ICAO meydan kodu: ${t}.`;
  if(m=t.match(/^(\d\d)(\d\d)(\d\d)Z$/))return `Rapor/yayın zamanı: ayın ${m[1]}'i, ${m[2]}:${m[3]} UTC.`;
  if(m=t.match(/^(\d\d)(\d\d)\/(\d\d)(\d\d)$/))return `Aralık: ${m[1]}'i ${m[2]}:00Z → ${m[3]}'i ${m[4]}:00Z.`;
  if(m=t.match(/^(VRB|\d{3})(\d{2})(G(\d{2}))?KT$/))return `Rüzgâr: ${m[1]==='VRB'?'değişken yönlü':m[1]+'° (gerçek kuzeye göre)'}, ${+m[2]} kt${m[4]?`, hamle ${m[4]} kt`:''}.`;
  if(t==='9999')return 'Görüş: 10 km veya daha fazla.';if(/^\d{4}$/.test(t))return `Hâkim görüş: ${+t} m.`;if(t==='CAVOK')return 'CAVOK: görüş ≥10 km, 5000 ft altında bulut yok, önemli hava yok.';
  if(t==='NSC')return 'Önemli bulut yok.';if(t==='NSW')return 'Önemli hava olayı sona eriyor.';
  if(m=t.match(/^(FEW|SCT|BKN|OVC)(\d{3})(CB|TCU)?$/)){const n={FEW:'az (1–2/8)',SCT:'dağınık (3–4/8)',BKN:'kırık (5–7/8)',OVC:'kapalı (8/8)'}[m[1]];return `Bulut: ${n}, taban ${+m[2]*100} ft.${(m[1]==='BKN'||m[1]==='OVC')?' Bu katman TAVAN sayılır.':''}`;}
  if(m=t.match(/^VV(\d{3})$/))return `Dikey görüş ${+m[1]*100} ft — tavan olarak kabul edilir.`;
  if(m=t.match(/^R(\d\d[LRC]?)\/([PM]?)(\d{4})([UDN]?)$/))return `Pist ${m[1]} RVR: ${m[2]==='P'?'>':m[2]==='M'?'<':''}${+m[3]} m${m[4]?{U:', artıyor',D:', azalıyor',N:', değişmiyor'}[m[4]]:''}.`;
  if(m=t.match(/^(M?\d\d)\/(M?\d\d)$/)){const c=x=>x.replace('M','-');return `Sıcaklık ${c(m[1])}°C / çiy noktası ${c(m[2])}°C. Fark küçükse sis/pus riski artar.`;}
  if(m=t.match(/^Q(\d{4})$/))return `QNH: ${+m[1]} hPa.`;if(t==='NOSIG')return 'NOSIG: 2 saat içinde önemli değişiklik beklenmiyor.';
  if(t==='BECMG')return 'BECMG: kalıcı değişim. Kötüleşme aralığın başından, iyileşme aralığın sonundan itibaren dikkate alınır.';if(t==='TEMPO')return 'TEMPO: aralık içinde geçici dalgalanmalar.';
  if(m=t.match(/^PROB(30|40)$/))return `PROB${m[1]}: %${m[1]} olasılık.`;
  const WX={MI:'sığ',BC:'kümeler halinde',SH:'sağanak',TS:'oraj',FZ:'donan',DZ:'çisenti',RA:'yağmur',SN:'kar',GR:'dolu',BR:'pus (1000–5000 m)',FG:'sis (< 1000 m)',HZ:'kuru pus',VC:'civarda'};
  if(m=t.match(/^(\+|-|VC)?([A-Z]{2,6})$/)){const ps=m[2].match(/.{2}/g)||[];if(ps.every(p=>WX[p]))return `Hava olayı: ${m[1]==='+'?'şiddetli ':m[1]==='-'?'hafif ':''}${ps.map(p=>WX[p]).join(' ')}.`;}
  return 'Bu grup çözücüde tanımlı değil.';}
R[2]=()=>`<h1>Hava durumu</h1><p class="lede">Bir gruba tıkla, anlamı altında açılsın. Sonra ETA penceresine göre soruları cevapla.</p>${timeline()}
 ${SC.sigmet?`<div class="card"><b>SIGMET</b><pre class="mono" style="white-space:pre-wrap;font-size:12.5px;margin:6px 0 0">${SC.sigmet.txt}</pre></div>`:'<div class="card"><b>SIGMET</b><p class="note" style="margin:4px 0 0">Rota üzerinde yürürlükte SIGMET yok.</p></div>'}
 ${[SC.base,SC.dest,...SC.alts].map(k=>{const sel=S.wxSel[k];let dec='Bir gruba tıkla.';const mt=metarStr(SC,k),tf=tafStr(SC,k);if(sel){const tx=(sel.k==='METAR'?mt:tf).split(' ');dec=`<b class="mono">${esc(tx[sel.i])}</b> — ${decodeToken(tx[sel.i])}`;}
  return `<div class="card wxcard"><div class="wxhead"><b>${k}</b><span>${SC.apts[k].name}</span><span class="pill p-info">${roleOf(k)}</span></div>${tokRow(k,'METAR',mt)}${tokRow(k,'TAF',tf)}<div class="dec">${dec}</div></div>`;}).join('')}
 <h2>Kontrol soruları</h2>${quizHTML('q1')}${quizHTML('q2')}${quizHTML('q3')}`;
function quizHTML(k){const Q=SC.quiz[k];if(!Q)return '';const a=S.quiz[k];return `<div class="card q"><p>${Q.q}</p><div class="opts">${Q.opts.map((o,i)=>`<button data-act="quiz" data-k="${k}" data-i="${i}" ${a!=null?'disabled':''} class="${a!=null?(i===Q.a?'right':i===a?'wrong':''):''}">${o}</button>`).join('')}</div>${a!=null?`<div class="why"><b>${a===Q.a?'Doğru.':'Yanlış.'}</b> ${Q.why}</div>`:''}</div>`;}
R[3]=()=>{const f=S.nf,G={all:'Tümü',dep:'Kalkış',dest:'Varış',alt:'Alternatlar',enr:'Yol üstü'};const g=n=>n.loc===SC.base?'dep':n.loc===SC.dest?'dest':SC.alts.includes(n.loc)?'alt':'enr';
 const list=SC.notams.filter(n=>f==='all'||g(n)===f),ans=SC.notams.filter(n=>S.notam[n.id]).length;
 return `<h1>NOTAM</h1><p class="lede">Bu uçuşa ${SC.notams.length} NOTAM düştü. Her biri için planını etkileyip etkilemediğine karar ver.</p>
 <div class="chips">${Object.entries(G).map(([k,v])=>`<button data-act="nf" data-k="${k}" class="${f===k?'on':''}">${v}</button>`).join('')}</div>
 ${list.map(n=>{const a=S.notam[n.id];const res=S.notamLocked?(((a==='y')===n.rel)?'<span class="pill p-ok">DOĞRU</span>':'<span class="pill p-bad">YANLIŞ</span>'):'';
  return `<div class="card notam"><div><pre>${n.id} NOTAMN\nQ) ${n.q}\nA) ${n.loc} B) ${n.b} C) ${n.c}\nE) ${n.e}</pre>${S.notamLocked?`<div class="why">${res} <b>${n.rel?'Planı etkiler':'Etkilemez'}:</b> ${n.why}</div>`:''}</div>
  <div class="seg2"><button data-act="notam" data-id="${n.id}" data-v="y" class="${a==='y'?'on':''}" ${S.notamLocked?'disabled':''}>Planı etkiler</button><button data-act="notam" data-id="${n.id}" data-v="n" class="${a==='n'?'on':''}" ${S.notamLocked?'disabled':''}>Etkilemez</button></div></div>`;}).join('')}
 ${S.notamLocked?'':`<button class="btn pri" data-act="notamlock" ${ans<SC.notams.length?'disabled':''}>Değerlendirmeyi kilitle (${ans}/${SC.notams.length})</button>`}`;};
R[4]=()=>{const fl=S.fl||SC.def.fl,r0=S.route||SC.def.route;
 return `<h1>Rota ve irtifa</h1><p class="lede">Uçuş planlama sistemi üç rota önerdi. Büyük daire yönü ${Math.round(SC.track)}°. Bir rota ve bir seyir seviyesi seç; kısıtları unutma.</p>
 <div class="fig" id="map"><svg id="mapsvg" role="img" aria-label="Rota haritası"></svg></div>
 <p class="note">Waypoint'ler temsilidir; gerçek navigasyon verisi Faz 3'te eklenecek.${SC.sigmet?' Kırmızı taralı alan: SIGMET.':''}</p>
 <div class="ropts">${['A','B','C'].map(r=>{const t=computeTrip(r,fl,72000);return `<button class="ropt ${S.route===r?'on':''}" data-act="route" data-r="${r}"><b>${SC.routes[r].name}</b><span class="mono">${t.dist} NM · rüzgâr ${t.wind>0?'+':''}${t.wind} kt · ${hm(t.min)} · ${fmt(t.trip)} kg</span><small>${SC.routes[r].note}</small><small>FL${fl}, ~72 t için.</small></button>`;}).join('')}</div>
 <h2>Seyir seviyesi — Rota ${r0}</h2><div class="card" style="padding:4px 8px"><div class="scroll"><table class="t"><tr><th>FL</th><th class="r">TAS</th><th class="r">Rüzgâr</th><th class="r">GS</th><th class="r">EET</th><th class="r">Trip</th><th></th></tr>
 ${FL_ALL.map(f=>{const t=computeTrip(r0,f,72000);return `<tr class="${S.fl===f?'sel':''}"><td class="mono"><b>FL${f}</b></td><td class="r">${AC.TAS[f]}</td><td class="r">${t.wind>0?'+':''}${t.wind}</td><td class="r">${t.gs}</td><td class="r">${hm(t.min)}</td><td class="r">${fmt(t.trip)}</td><td class="r"><button class="btn sm" data-act="fl" data-f="${f}">${S.fl===f?'Seçili':'Seç'}</button></td></tr>`;}).join('')}</table></div></div>`;};
function drawMap(o){o=o||{fig:'map',svg:'mapsvg',route:S.route,alt:S.alt};const el=$(o.fig),svg=$(o.svg);if(!el||!svg)return;const W=el.clientWidth,H=el.clientHeight;if(!W||!H)return;
  const B=SC.bounds,cs=Math.cos(rad((B.la0+B.la1)/2));const s=Math.min((W-56)/((B.lo1-B.lo0)*cs),(H-24)/(B.la1-B.la0));const ox=(W-(B.lo1-B.lo0)*cs*s)/2,oy=(H-(B.la1-B.la0)*s)/2;const P=(la,lo)=>[ox+(lo-B.lo0)*cs*s,oy+(B.la1-la)*s];
  const st=getComputedStyle(document.documentElement),c=v=>st.getPropertyValue(v).trim();const MF='IBM Plex Mono,ui-monospace,monospace';
  let g=`<defs><pattern id="hat${o.svg}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="7" stroke="${c('--bad')}" stroke-width="2" opacity=".45"/></pattern></defs>`;
  const step=(B.lo1-B.lo0)>14?4:2;for(let lo=Math.ceil(B.lo0/step)*step;lo<=B.lo1;lo+=step){const [x1,y1]=P(B.la1,lo),[x2,y2]=P(B.la0,lo);g+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c('--grid')}"/><text x="${x2+3}" y="${H-6}" font-size="10" fill="${c('--mut')}" font-family="${MF}">${lo}°E</text>`;}
  for(let la=Math.ceil(B.la0/2)*2;la<=B.la1;la+=2){const [x1,y1]=P(la,B.lo0),[x2,y2]=P(la,B.lo1);g+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c('--grid')}"/><text x="5" y="${y1-3}" font-size="10" fill="${c('--mut')}" font-family="${MF}">${la}°N</text>`;}
  g+=navLayer(P,B,c,W,o);
  if(SC.sigmet){const poly=SC.sigmet.poly.map(p=>P(p[0],p[1]).join(',')).join(' ');const [sx,sy]=P(SC.sigmet.poly[0][0],SC.sigmet.poly[0][1]);
    g+=`<polygon points="${poly}" fill="url(#hat${o.svg})" stroke="${c('--bad')}" stroke-width="1.5"/><text x="${sx+2}" y="${sy-6}" font-size="11" font-weight="600" fill="${c('--bad')}" font-family="${MF}">${SC.sigmet.kind==='TS'?'EMBD TS · TOP FL'+SC.sigmet.top:'SEV TURB FL'+SC.sigmet.base+'–'+SC.sigmet.top}</text>`;}
  SC.cities.forEach(([n,la,lo])=>{const [x,y]=P(la,lo);g+=`<circle cx="${x}" cy="${y}" r="2.2" fill="${c('--mut')}" opacity=".6"/>${W>480?`<text x="${x+5}" y="${y+4}" font-size="10.5" font-family="IBM Plex Sans,system-ui,sans-serif" fill="${c('--mut')}">${n}</text>`:''}`;});
  ['A','B','C'].forEach(r=>{if(r===o.route)return;const R0=SC.routes[r];const pts=R0.pts.map(p=>P(p[1],p[2]).join(',')).join(' ');const [lx,ly]=P(R0.pts[3][1],R0.pts[3][2]);
    g+=`<polyline points="${pts}" fill="none" stroke="${c('--blue')}" stroke-width="1.4" stroke-dasharray="5 4" opacity=".55"/><text x="${lx+6}" y="${ly+14}" font-size="12" font-weight="700" fill="${c('--blue')}" opacity=".8">${r}</text>`;});
  if(o.route){const R0=SC.routes[o.route];g+=`<polyline points="${R0.pts.map(p=>P(p[1],p[2]).join(',')).join(' ')}" fill="none" stroke="${c('--mag')}" stroke-width="3.2" stroke-linejoin="round"/>`;
    R0.pts.slice(1,-1).forEach(([n,la,lo])=>{const [x,y]=P(la,lo);g+=`<path d="M${x} ${y-5} L${x+4.5} ${y+3.5} L${x-4.5} ${y+3.5}Z" fill="${c('--panel')}" stroke="${c('--mag')}" stroke-width="1.6"/>${W>420?`<text x="${x+7}" y="${y-6}" font-size="10.5" font-family="${MF}" font-weight="600" fill="${c('--mag')}">${n}</text>`:''}`;});}
  Object.keys(SC.apts).forEach(k=>{const a=SC.apts[k];const [x,y]=P(a.lat,a.lon);const main=k===SC.base||k===SC.dest,isAlt=o.alt===k;
    g+=`<circle cx="${x}" cy="${y}" r="${main?5.5:3.8}" fill="${main?c('--ink'):isAlt?c('--ok'):c('--panel')}" stroke="${main?c('--ink'):isAlt?c('--ok'):c('--blue')}" stroke-width="1.6"/><text x="${x+7}" y="${y+(main?4:-5)}" font-size="${main?12:10.5}" font-weight="${main?700:500}" font-family="${MF}" fill="${main?c('--ink'):c('--blue')}">${k}</text>`;});
  if(o.overlay)g+=o.overlay(P,c);svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.innerHTML=g;}
R[5]=()=>{const p=computePlan(S),dc=destCheck(p.eta),Wd=SC.wx[SC.dest];
 return `<h1>Alternat seçimi</h1><p class="lede">Önce varış meydanını değerlendir: tahmin, kullanılabilir yaklaşmanın minimalarını karşılıyor mu? Karşılamıyorsa <b>iki</b> varış alternatı gerekir. Pencere: ${hhmm(p.eta-60)}–${hhmm(p.eta+60)}Z.</p>
 <div class="card destc"><div class="wxhead"><b>${SC.dest}</b><span>${SC.apts[SC.dest].name}</span><span class="pill p-info">Varış</span></div>
  <p class="note" style="margin:0 0 6px">Rüzgâr ${windStr(Wd.wind)} · kullanımdaki pist ${rwyInUse(SC,SC.dest)}</p>
  <div class="scroll"><table class="t"><tr><th>Yaklaşma</th><th class="r">DH/MDH</th><th class="r">RVR/VIS</th><th>Kategori</th></tr>${approaches(SC,SC.dest).filter(a=>a.usable).slice(0,4).map(a=>`<tr><td class="mono">${a.id}</td><td class="r">${a.cat3?'—':a.dh+' ft'}</td><td class="r">${a.cat3?'75 m':a.vis+' m'}</td><td>${a.cat3?'<span class="pill p-ok">CAT III</span>':'<span class="pill p-warn">CAT I</span>'}</td></tr>`).join('')}</table></div>
  <p class="mono" style="margin:8px 0 0;font-size:13px">${esc(tafStr(SC,SC.dest))}</p>
  ${S.altShown?`<div class="dec" style="margin-top:8px">Varış planlama minimaları: RVR/VIS ≥ ${dc.req?dc.req.vis:'—'} m${dc.req&&dc.req.ceil?`, tavan ≥ ${dc.req.ceil} ft`:''}. Pencere: ${ceilTxt(dc.ww.ceil)} / ${visTxt(dc.ww.vis)} → <b>${dc.need2?'karşılanmıyor: iki alternat gerekir':'karşılanıyor: bir alternat yeterli'}</b>.</div>`:''}</div>
 ${SC.alts.map(k=>{const e=evalAlt(k,p.eta),W=SC.wx[k];return `<div class="card ${S.alt===k||S.alt2===k?'picked':''}"><div class="wxhead"><b>${k}</b><span>${SC.apts[k].name}</span><span class="pill p-info">${e.dist} NM · alt. yakıt ${fmt(e.fuel)} kg</span><span class="pill ${SC.apts[k].cat==='C'?'p-warn':'p-info'}">Şirket kat. ${SC.apts[k].cat}</span>${S.alt===k?'<span class="pill p-ok">1. ALTERNAT</span>':''}${S.alt2===k?'<span class="pill p-ok">2. ALTERNAT</span>':''}</div>
  <p class="note" style="margin:0 0 6px">Rüzgâr ${windStr(W.wind)} · kullanımdaki pist ${rwyInUse(SC,k)}</p>
  <div class="scroll"><table class="t"><tr><th>Yaklaşma</th><th>Tip</th><th class="r">DH/MDH</th><th class="r">RVR/VIS</th><th>Durum</th></tr>${e.ap.map(a=>`<tr><td class="mono">${a.id}</td><td>${a.type}</td><td class="r">${a.dh} ft</td><td class="r">${a.vis} m</td><td>${a.usable?'<span class="pill p-ok">KULLANILABİLİR</span>':'<span class="pill p-bad">YOK</span>'} ${a.usable?'':a.status}</td></tr>`).join('')}</table></div>
  <p class="mono" style="margin:8px 0 0;font-size:13px">${esc(tafStr(SC,k))}</p>
  ${S.altShown?`<div class="dec" style="margin-top:8px">${e.best?`En iyi kullanılabilir: <b>${e.best.a.id}</b> → planlama minimaları ${e.best.pm.ceil} ft / ${e.best.pm.vis} m. Pencere: ${wwText(e)} → <b>${e.wxOk?'hava UYGUN':'hava UYGUN DEĞİL'}</b>.${wwIgnText(e)}`:'Kullanılabilir yaklaşma yok.'} ${e.crewOk?'':' Ekip yetkisi yok → <b>seçilemez</b>.'}</div>`:''}
  <div class="altbtns"><button class="btn ${S.alt===k?'pri':''}" data-act="alt" data-k="${k}">${S.alt===k?'1. alternat ✓':'1. alternat yap'}</button><button class="btn sm ${S.alt2===k?'pri':''}" data-act="alt2" data-k="${k}">${S.alt2===k?'2. alternat ✓ (kaldır)':'2. alternat yap'}</button></div></div>`;}).join('')}
 ${S.altShown?'':'<button class="btn" data-act="altshow">Hesap analizini göster (yardım, bilgi puanını düşürür)</button>'}`;};
R[6]=()=>{const p=computePlan(S),F=S.fuel;const inp=k=>`<input type="number" inputmode="numeric" min="0" step="1" data-in="fuel" data-k="${k}" value="${F[k]??''}" aria-label="${k}">`;const help=k=>`<button class="btn sm" data-act="fhelp" data-k="${k}">Hesabı göster</button>`;
 return `<h1>Yakıt planı</h1><p class="lede">Trip ve alternate yakıtını planlama sistemi hesapladı. Taxi, contingency, final reserve ve extra yakıtı sen belirleyeceksin.</p>
 <div class="card"><div class="kv"><div><span>Trip (sistem)</span><b data-live="trip">${fmt(p.t.trip)} kg · ${hm(p.t.min)}</b></div><div><span>ZFW</span><b data-live="zfw">${fmt(p.zfw)} kg</b></div><div><span>Tahmini iniş kütlesi</span><b data-live="lw">${fmt(p.lw)} kg</b></div><div><span>Alternat</span><b>${p.alt} · ${fmt(p.f.alt)} kg</b></div><div><span>Kullanılabilir yakıt</span><b>${fmt(fuelCap())} kg</b></div></div>
 <h2>Bekleme yakıt akışı · 1500 ft, ISA</h2><div class="scroll"><table class="t"><tr><th>Kütle (t)</th>${HOLD_TABLE.map(h=>`<td class="r">${h[0]}</td>`).join('')}</tr><tr><th>kg/saat</th>${HOLD_TABLE.map(h=>`<td class="r">${fmt(h[1])}</td>`).join('')}</tr></table></div>
 <p class="note">Tablo doğrusaldır. Taksi tüketimi ${AC.TAXI_RATE} kg/dk; şirket standart taxi fuel ${AC.TAXI_STD} kg.</p></div>
 <div class="card fuel" style="padding:4px 8px"><table class="t"><tr><th>Bileşen</th><th class="r">kg</th><th></th></tr>
 <tr><td><b>Taxi</b><small>Yerel koşullar</small></td><td class="r">${inp('taxi')}</td><td>${help('taxi')}</td></tr>
 <tr><td><b>Trip</b><small>Sistem · rota ${p.r}, FL${p.fl}</small></td><td class="r" data-live="trip2">${fmt(p.t.trip)}</td><td></td></tr>
 <tr><td><b>Contingency</b><small>max(%5 trip, 5 dk bekleme)</small></td><td class="r">${inp('cont')}</td><td>${help('cont')}</td></tr>
 <tr><td><b>Alternate</b><small>Sistem · ${p.alt}</small></td><td class="r">${fmt(p.f.alt)}</td><td></td></tr>
 <tr><td><b>Final reserve</b><small>30 dk @ alternat</small></td><td class="r">${inp('frf')}</td><td>${help('frf')}</td></tr>
 <tr><td><b>Additional</b><small>Bu uçuşta gerekmiyor</small></td><td class="r">0</td><td></td></tr>
 <tr><td><b>Extra</b><small>Öngörülen gecikmeler / sapmalar</small></td><td class="r">${inp('extra')}</td><td>${help('extra')}</td></tr>
 <tr><td><b>Discretionary</b><small>Kaptan talebi</small></td><td class="r">${inp('disc')}</td><td></td></tr>${SC.ops&&SC.ops.kind==='tank'&&S.opsC?`<tr><td><b>Tankering</b><small>Ekonomik ek yakıt</small></td><td class="r">${inp('tank')}</td><td></td></tr>`:''}
 <tr class="tot"><td>Takeoff fuel</td><td class="r" data-live="tof">${fmt(p.tof)}</td><td></td></tr><tr class="tot"><td>Block fuel</td><td class="r" data-live="block">${fmt(p.block)}</td><td class="note" data-live="cap">${p.block>fuelCap()?'Kapasiteyi aşıyor!':'Kapasite: '+fmt(fuelCap())}</td></tr></table></div>
 <div>${S.help.filter(h=>h.startsWith('f:')).map(h=>fuelHelp(h.slice(2),p)).join('')}</div>`;};
function fuelHelp(k,p){const t={taxi:`Taxi: beklenen taksi ${SC.taxiExpMin} dk → ${SC.taxiExpMin} × ${AC.TAXI_RATE} = <b>${p.taxiReq} kg</b>.`,
 cont:`Contingency: %5 × ${fmt(p.t.trip)} = ${fmt(0.05*p.t.trip)} kg; 5 dk bekleme @ ~${(p.lw/1000).toFixed(1)} t = ${fmt(holdFF(p.lw)*5/60)} kg → <b>${fmt(p.contReq)} kg</b>.`,
 frf:`FRF: alternata varış kütlesi ≈ ZFW + FRF ≈ ${((p.zfw+p.frfReq)/1000).toFixed(1)} t → ${fmt(holdFF(p.zfw+p.frfReq))} kg/saat × 0,5 = <b>${fmt(p.frfReq)} kg</b>.`,
 extra:SC.holdExpMin?`Extra: ${SC.dest}'de ${SC.holdExpMin} dk bekleme → <b>${fmt(p.extraRef)} kg</b>.${sigHit(p.r,p.fl)?' Rota SIGMET içinden geçiyor: sapma payı (+~300 kg) da düşün.':''}`:`Extra: öngörülen bir gecikme NOTAM'ı yok → <b>0 kg</b>.${sigHit(p.r,p.fl)?' Ama rota SIGMET içinden geçiyor: sapma payı (+~300 kg) düşün.':''}`};return `<div class="dec" style="margin-bottom:6px">${t[k]}</div>`;}
R[7]=()=>{const p=computePlan(S);const bar=(v,l)=>`<div class="bar"><i class="${v>l?'hot':''}" style="width:${Math.min(100,v/l*100)}%"></i></div>`;
 return `<h1>Ağırlık ve yük</h1><p class="lede">Kargo departmanı ${fmt(SC.mailOffer)} kg ek posta yüklemek istiyor (gelir ${SC.mailRevenue.toFixed(2).replace('.',',')} USD/kg). Mevcut yakıt planınla ne kadarını kabul edebilirsin?</p>
 <div class="card wt" style="padding:4px 8px"><table class="t"><tr><th>Kalem</th><th class="r">kg</th><th class="r">Limit</th><th class="r">Marj</th></tr>
 <tr><td>DOW</td><td class="r">${fmt(AC.DOW)}</td><td></td><td></td></tr><tr><td>Yolcu ${SC.pax} × 84</td><td class="r">${fmt(SC.pax*84)}</td><td></td><td></td></tr><tr><td>Bagaj</td><td class="r">${fmt(SC.bags)}</td><td></td><td></td></tr><tr><td>Kargo</td><td class="r">${fmt(SC.cargo)}</td><td></td><td></td></tr>
 <tr><td><b>Ek posta</b></td><td class="r"><input type="number" min="0" max="${SC.mailOffer}" step="1" data-in="cargo" value="${S.cargoExtra}" aria-label="Ek posta"></td><td class="r">teklif ${fmt(SC.mailOffer)}</td><td></td></tr>
 <tr><td><b>ZFW</b>${bar(p.zfw,AC.MZFW)}</td><td class="r" data-live="w-zfw">${fmt(p.zfw)}</td><td class="r">${fmt(AC.MZFW)}</td><td class="r" data-live="m-zfw">${fmt(AC.MZFW-p.zfw)}</td></tr>
 <tr><td>Takeoff fuel</td><td class="r" data-live="w-tof">${fmt(p.tof)}</td><td></td><td></td></tr>
 <tr><td><b>TOW</b>${bar(p.tow,AC.MTOW)}</td><td class="r" data-live="w-tow">${fmt(p.tow)}</td><td class="r">${fmt(AC.MTOW)}</td><td class="r" data-live="m-tow">${fmt(AC.MTOW-p.tow)}</td></tr>
 <tr><td>Trip</td><td class="r" data-live="w-trip">${fmt(p.t.trip)}</td><td></td><td></td></tr>
 <tr><td><b>LW</b>${bar(p.lw,AC.MLW)}</td><td class="r" data-live="w-lw">${fmt(p.lw)}</td><td class="r">${fmt(AC.MLW)}</td><td class="r" data-live="m-lw">${fmt(AC.MLW-p.lw)}</td></tr></table></div>
 <div class="dec" data-live="ul2">${ulText()}</div><p class="note">Yükü değiştirdikten sonra yakıt planını yeniden kontrol et.</p>`;};
function ulText(){const q=computePlan(Object.assign({},S,{fuel:Object.assign({},S.fuel,{cont:'',frf:''})}));return `Contingency ve FRF bu ZFW'ye göre yeniden hesaplanırsa: TOW ${fmt(q.tow)}, LW ${fmt(q.lw)} → kalan underload <b>${fmt(q.underload)} kg</b> (sınırlayan: ${q.limitBy}).`;}

/* ---------- KÂĞIT EVRAK ---------- */
const HC={};
const hand=(key,v,red)=>`<span class="hand${red?' red':''}" data-h="${key}">${esc(v==null||v===''?'':v)}</span>`;
function ofpPaper(){const p=computePlan(S),R0=SC.routes[p.r],sel=SC.notams.filter(n=>S.notam[n.id]==='y').map(n=>n.id).join(' ');
  const row=(a,b,c)=>`<div class="pl"><span>${a}</span><span>${b}</span><span>${c||''}</span></div>`;
  return `<div class="paper ofp-p"><div class="ph"><b>LODOS HAVA YOLLARI</b><span>OPERATIONAL FLIGHT PLAN</span></div>
  <div class="pm">${SC.flight.replace(' ','')} &nbsp;${p2(SC.day)}${MONTHS[SC.mon]} &nbsp;${SC.base}-${SC.dest} &nbsp;A20N ${SC.reg}<br>STD ${hhmm(SC.std)}Z &nbsp;ETA ${hhmm(p.eta)}Z &nbsp;EET ${hm(p.t.min)} &nbsp;DIST ${p.t.dist}NM</div>
  <div class="pm">RTE ${hand('rte',p.r)} ${R0.pts.map(x=>x[0]).join(' ')}<br>FL ${hand('fl',S.fl?'FL'+S.fl:'')} &nbsp; ALTN ${hand('alt',S.alt||'')} ${S.alt2?hand('alt2','/ '+S.alt2):''}</div>
  <div class="pt"><div class="pl hd"><span>FUEL</span><span>KG</span><span></span></div>${row('TAXI',hand('taxi',S.fuel.taxi))}${row('TRIP',p.t.trip,hm(p.t.min))}${row('CONT',hand('cont',S.fuel.cont))}${row('ALTN '+p.alt,p.f.alt)}${row('FINRES',hand('frf',S.fuel.frf),'0:30')}${row('EXTRA',hand('extra',S.fuel.extra))}${row('DISCR',hand('disc',S.fuel.disc))}
  ${row('<b>BLOCK</b>',hand('block',(S.fuel.cont!==''&&S.fuel.frf!=='')?p.block:''))}</div>
  <div class="pm">ZFW ${p.zfw} / ${AC.MZFW} &nbsp; TOW ${p.tow} / ${AC.MTOW} &nbsp; LAW ${p.lw} / ${AC.MLW}</div>
  <div class="pm">MEL ${SC.mel.map(m=>m.ref+' '+m.item).join(' · ')}<br>NOTAM ${hand('nsel',sel,true)}</div>
  ${S.pic?`<div class="pm">KAPTANA NOT: ${hand('pic',S.pic)}</div>`:''}
  <div class="sigs"><div><span>DISPATCHER</span><svg id="sigD" class="sig" width="210" height="58" viewBox="0 0 210 58">${S.sigD?`<path d="${sigPath(PR.name,210,58)}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`:''}</svg><small>${esc(PR.name)}</small></div>
  <div><span>PIC</span><svg id="sigC" class="sig" width="210" height="58" viewBox="0 0 210 58">${S.released?`<path d="${sigPath(SC.crew.cap,210,58)}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`:''}</svg><small>${SC.crew.cap}</small>
  ${S.released?'<div class="stampx ok">KABUL</div>':S.lastReject?'<div class="stampx no">REDDEDİLDİ</div>':''}</div></div></div>`;}
function ofpText(){const p=computePlan(S),R0=SC.routes[p.r],L=(a,b,c='')=>a.padEnd(18)+String(b).padStart(8)+String(c).padStart(8);
  return [`LODOS HAVA YOLLARI · OFP`,`${SC.flight.replace(' ','')} ${p2(SC.day)}${MONTHS[SC.mon]} ${SC.base}-${SC.dest} ALTN ${p.alt}${p.alt2?'/'+p.alt2:''} A20N ${SC.reg}`,`STD ${hhmm(SC.std)}Z ETA ${hhmm(p.eta)}Z EET ${hm(p.t.min)} DIST ${p.t.dist}NM FL${p.fl}`,`RTE ${p.r}: ${R0.pts.map(x=>x[0]).join(' ')}`,'-'.repeat(36),
   L('TAXI',p.f.taxi),L('TRIP',p.t.trip,hm(p.t.min)),L('CONT',p.f.cont),L('ALTN',p.f.alt),L('FINRES',p.f.frf,'0:30'),L('EXTRA',p.f.extra),L('DISCR',p.f.disc),...(p.f.tank?[L('TANKER',p.f.tank)]:[]),L('BLOCK',p.block),'-'.repeat(36),
   `ZFW ${p.zfw}/${AC.MZFW} TOW ${p.tow}/${AC.MTOW} LAW ${p.lw}/${AC.MLW}`,`MEL ${SC.mel.map(m=>m.ref).join(' ')}`,`NOTAM ${SC.notams.filter(n=>S.notam[n.id]==='y').map(n=>n.id).join(' ')}`,S.pic?`PIC NOTE: ${S.pic}`:''].filter(Boolean).join('\n');}
function wxPaper(){return `<div class="paper"><div class="ph"><b>METEOROLOJİ PAKETİ</b><span>${SC.flight} · ${hhmm(SC.now)}Z</span></div>
  ${[SC.base,SC.dest,...SC.alts].map(k=>`<div class="pm"><b>${k}</b> ${roleOf(k).toUpperCase()}${S.alt===k?' '+hand('wxalt','ALTN ✓',true):''}<br>${esc(metarStr(SC,k))}<br>${esc(tafStr(SC,k))}</div>`).join('')}
  <div class="pm"><b>SIGMET</b><br>${SC.sigmet?esc(SC.sigmet.txt):'NIL'}</div></div>`;}
function notamPaper(){return `<div class="paper"><div class="ph"><b>NOTAM PAKETİ</b><span>${SC.notams.length} adet</span></div>${SC.notams.map(n=>`<div class="pm${S.notam[n.id]==='y'?' circled':''}">${n.id} ${n.loc} ${S.notam[n.id]==='y'?hand('n'+n.id,'← ETKİLER',true):''}<br>${esc(n.e)}</div>`).join('')}</div>`;}
function techPaper(){return `<div class="paper"><div class="ph"><b>TEKNİK KAYIT · ${SC.reg}</b><span>ertelenmiş arızalar</span></div>${SC.mel.map(m=>`<div class="pm">${m.ref} ${m.item} · KAT ${m.cat} · ${m.due}<br>${m.proc.replace(/<[^>]+>/g,' ')} ${S.quiz.mel!=null&&m.eff?hand('mel'+m.ref,'(O) plana işlendi',true):''}</div>`).join('')}</div>`;}
function loadPaper(){const p=computePlan(S);const r=(a,b,c)=>`<div class="pl"><span>${a}</span><span>${b}</span><span>${c||''}</span></div>`;
  return `<div class="paper"><div class="ph"><b>LOADSHEET</b><span>${SC.flight} · ${SC.reg}</span></div><div class="pt">${r('DOW',AC.DOW)}${r('PAX '+SC.pax+' × 84',SC.pax*84)}${r('BAG',SC.bags)}${r('CGO',SC.cargo)}${r('MAIL',hand('mail',S.cargoExtra))}
  ${r('<b>ZFW</b>',hand('lzfw',S.cargoExtra!==''?p.zfw:''),'MAX '+AC.MZFW)}${r('TOF',hand('ltof',S.fuel.cont!==''?p.tof:''))}${r('<b>TOW</b>',hand('ltow',S.cargoExtra!==''&&S.fuel.cont!==''?p.tow:''),'MAX '+AC.MTOW)}${r('TRIP',p.t.trip)}${r('<b>LAW</b>',hand('llw',S.cargoExtra!==''&&S.fuel.cont!==''?p.lw:''),'MAX '+AC.MLW)}</div>
  <div class="pm">UNDERLOAD ${hand('ul',S.cargoExtra!==''?Math.round(p.underload)+' ('+p.limitBy+')':'')}</div></div>`;}
const PAPERS=[['OFP',ofpPaper],['METEO',wxPaper],['NOTAM',notamPaper],['TEKNİK',techPaper],['LOADSHEET',loadPaper]];
let drawerTab=0,drawerOpen=false;
function renderDrawer(anim){if(!S){closeDrawer();return;}$('drawer').innerHTML=`<div class="dhead"><b>Evrak</b><button class="btn sm" data-act="dclose">Kapat</button></div><div class="dtabs">${PAPERS.map((p,i)=>`<button data-act="dtab" data-i="${i}" class="${i===drawerTab?'on':''}">${p[0]}</button>`).join('')}</div><div class="dbody" id="dbody">${PAPERS[drawerTab][1]()}</div>`;
  if(anim)animIn($('dbody').firstElementChild,'sheet');handWrite($('drawer'));}
function handWrite(root){let wrote=false;root.querySelectorAll('.hand').forEach(el=>{const k=el.dataset.h,v=el.textContent;if(HC[k]!==v){if(HC[k]!==undefined&&v){writeIn(el);wrote=true;}HC[k]=v;}});if(wrote)FX.pen(0.35);}
function openDrawer(){drawerOpen=true;$('drawer').classList.add('open');FX.rustle();renderDrawer(true);}
function closeDrawer(){drawerOpen=false;$('drawer').classList.remove('open');}

/* ---------- OFP ve imza ---------- */
const CHK=['MEL kalemleri ve (O) prosedürleri plana işlendi','Kalkış, varış ve alternat hava durumu ETA penceresinde kontrol edildi','NOTAM\'lar zaman, irtifa ve işlev açısından gözden geçirildi','Rota ve seviye tehlikeli hava ve yarım daire kuralı açısından değerlendirildi','Yakıt planı son ZFW ile güncel','Ağırlıklar ve yakıt kapasitesi limitler içinde','Ekip brifingi için kritik noktalar belirlendi'];
R[8]=()=>{const all=CHK.every((_,i)=>S.chk[i]),ready=all&&S.route&&S.fl&&S.alt;
 const rej=(!S.released&&S.lastReject)?`<div class="verdict v-bad">Kaptan planı reddetti<small>Düzelt, yeniden imzala ve sun. Toplam red: ${S.rejects}.</small></div><div class="card">${S.lastReject.map(c=>`<div class="chkrow"><span class="pill p-bad">KRİTİK</span><div><b>${c.title}</b><p>${c.detail}</p><span class="ref">${c.ref}</span></div></div>`).join('')}</div>`:'';
 return `<h1>OFP ve imza</h1><p class="lede">Planı son kez gözden geçir, kontrol listesini tamamla, imzala ve kaptana sun. Kaptan planı inceleyecek: yasal değilse reddeder.</p>${rej}
 <div class="desk-paper" id="ofpwrap">${ofpPaper()}</div><div style="margin:0 0 8px"><button class="btn sm" data-act="copy">OFP metnini kopyala</button></div>
 <h2>Release kontrol listesi</h2><div class="card chk">${CHK.map((c,i)=>`<label><input type="checkbox" data-in="chk" data-k="${i}" ${S.chk[i]?'checked':''} ${S.released?'disabled':''}><span>${c}</span></label>`).join('')}
 <p style="margin:12px 0 6px"><b>Kaptana not</b> (isteğe bağlı)</p><textarea data-in="pic" ${S.released?'disabled':''} placeholder="Örn. MEL nedeniyle irtifa sınırı, varışta bekleme olası…">${esc(S.pic)}</textarea></div>
 ${S.released?`<div class="alert">Plan kaptan tarafından kabul edildi.</div><button class="btn pri" data-act="go" data-i="9">Uçuş takibine geç →</button>`:
  `<div class="sigbar"><button class="btn ${S.sigD?'':'pri'}" data-act="sign" ${ready&&!S.sigD?'':'disabled'}>${S.sigD?'İmzalandı':'İmzala'}</button><button class="btn pri" data-act="present" ${S.sigD?'':'disabled'}>Kaptana sun</button>${ready?'':'<span class="note">Kontrol listesi, rota, seviye ve alternat tamamlanmalı.</span>'}</div>`}`;};
function presentToCaptain(){const ev=evaluate(S);const crit=ev.C.filter(c=>c.sev==='crit'&&!c.pass);
  $('mbox').innerHTML=`<h2 id="mt">Kaptan planı inceliyor</h2><p class="note">${SC.crew.cap} OFP'yi, meteoroloji ve NOTAM paketini okuyor…</p><div class="review"><div class="rstack" id="rstack">${ofpPaper()}</div></div><div id="rres"></div>`;
  $('modal').classList.add('open');const st=$('rstack');let i=0;const flips=['METEO','NOTAM','TEKNİK','OFP'];
  const step=()=>{if(i<flips.length){FX.flip();st.innerHTML=PAPERS.find(p=>p[0]===flips[i])[1]();animIn(st.firstElementChild,'sheet');i++;setTimeout(step,700);return;}
    if(crit.length){S.rejects++;S.rejAll=(S.rejAll||[]).concat(crit.map(c=>c.title));S.lastReject=crit.map(c=>({title:c.title,detail:c.detail,ref:c.ref}));S.sigD=false;save();
      st.insertAdjacentHTML('beforeend','<div class="stampx no big">REDDEDİLDİ</div>');FX.stamp();animIn(st.querySelector('.stampx'),'stamp');
      $('rres').innerHTML=`<div class="verdict v-bad">Kaptan: "Bu planla kalkamayız."<small>${crit.map(c=>c.title).join(' · ')}</small></div><div style="text-align:right"><button class="btn pri" data-act="close">Planı düzelt</button></div>`;}
    else{const rv=st.parentElement;if(rv)rv.scrollTop=rv.scrollHeight;const rq=captainRequest(ev);
      if(!(rq&&rq.kind==='fix')&&!S.capt&&cdShow(st))return;
      if(rq&&!S.capt){$('rres').innerHTML=`<div class="capt"><div class="cav">${SC.crew.cap.replace('Kpt. ','').split(' ').map(x=>x[0]).join('')}</div><div><b>${SC.crew.cap}</b><p>“${rq.say}”</p></div></div>
        <div class="opts">${[['A','Kabul et; limitleri kontrol edip planı güncelle'],['B','Reddet; plan yasal olarak yeterli'],['C','Kabul et; olduğu gibi ekle']].map(o=>`<button data-act="capt" data-k="${o[0]}">${o[1]}</button>`).join('')}</div>`;
        animIn($('rres').firstElementChild,'rise');FX.chime();window.__rq=rq;return;}
      acceptPlan(st);}};
  setTimeout(step,500);}
function captainRequest(ev){const w=ev.C.filter(c=>c.sev==='warn'&&!c.pass).map(c=>c.title).join('|');const p=ev.p;
  if(/SIGMET/.test(w))return {kind:'fix',amt:300,say:`Rota SIGMET alanından geçiyor ve sapma payı göremiyorum. 300 kg discretionary istiyorum.`};
  if(/gecikme/.test(w))return {kind:'fix',amt:Math.max(100,Math.round((p.extraRef-p.f.extra)/10)*10),say:`${SC.dest}'de ${SC.holdExpMin} dakikaya kadar bekleme var ama extra fuel bunu karşılamıyor. Farkı discretionary olarak ekleyelim.`};
  if(/Taxi/.test(w))return {kind:'fix',amt:Math.max(50,p.taxiReq-p.f.taxi),say:`Taksi ${SC.taxiExpMin} dakika sürecek, taxi fuel yetmez. Farkı ekleyelim.`};
  const r=rng((SC.seed||431)+7)();if(r<0.35){const amt=[300,400,500][Math.floor(r*30)%3];return {kind:'disc',amt,say:`Hava ve trafik içime sinmedi; ${amt} kg discretionary fuel almak istiyorum.`};}
  return null;}
function applyCapt(k){const rq=window.__rq;const st=$('rstack');const before=num(S.cargoExtra)||0;let note='';
  if(k==='B'){S.capt={...rq,choice:'B'};note=rq.kind==='fix'?'Kaptan: "Anlaşıldı, ama kaygımı kayda geçiriyorum."':'Kaptan: "Peki. Discretionary benim takdir hakkım ama tartışmayalım."';}
  else{S.fuel.disc=(num(S.fuel.disc)||0)+rq.amt;let p=computePlan(S);const over=Math.max(p.lw-AC.MLW,p.tow-AC.MTOW,p.block-fuelCap());
    if(over>0&&k==='A'){if(before>=over+20){S.cargoExtra=Math.max(0,before-Math.ceil((over+20)/10)*10);note=`Limit kontrolü: discretionary ile limit aşılıyordu; ek posta ${fmt(before)} → ${fmt(S.cargoExtra)} kg'a düşürüldü.`;}
      else{S.fuel.disc=Math.max(0,S.fuel.disc-(Math.ceil(over/10)*10+10));note='Limit kontrolü: discretionary, yapısal limitlere sığacak kadar azaltıldı.';}}
    else if(k==='A')note=`Limit kontrolü: ${rq.amt} kg discretionary limitlere sığıyor.`;
    S.capt={...rq,choice:k,over:over>0};p=computePlan(S);
    if(over>0&&k==='C'){S.rejects++;S.lastReject=[{title:'Discretionary sonrası limit aşımı',detail:`Discretionary eklenince limitler aşıldı (LW ${p.lw} / ${AC.MLW}, TOW ${p.tow} / ${AC.MTOW}, block ${p.block} / ${fuelCap()}). Yakıt eklerken yük ve limitler birlikte kontrol edilmeli.`,ref:'Load control'}];S.sigD=false;S.fuel.disc-=rq.amt;S.capt=null;save();
      st.insertAdjacentHTML('beforeend','<div class="stampx no big">REDDEDİLDİ</div>');FX.stamp();animIn(st.querySelector('.stampx.big'),'stamp');
      $('rres').innerHTML=`<div class="verdict v-bad">Kaptan: "Bu haliyle limitleri aşıyoruz."<small>Yakıtı ve yükü birlikte düzelt.</small></div><div style="text-align:right"><button class="btn pri" data-act="close">Planı düzelt</button></div>`;return;}}
  save();$('rres').innerHTML=note?`<div class="dec">${note}</div>`:'';acceptPlan(st);}
function acceptPlan(st){const p=computePlan(S);const box=st.querySelector('#sigC');
  if(box){drawSig(box,SC.crew.cap,()=>{box.parentElement.insertAdjacentHTML('beforeend','<div class="stampx ok">KABUL</div>');FX.stamp();animIn(box.parentElement.querySelector('.stampx'),'stamp');setTimeout(()=>FX.good(),300);});}
  S.relT=SC.now+S.clk;S.delay=SC.kind==='tutorial'?0:Math.max(0,Math.round(S.relT-(SC.std-20)));
  S.released=true;S.lastReject=null;S.P={r:p.r,fl:p.fl,alt:p.alt,alt2:p.alt2,f:p.f,block:p.block,zfw:p.zfw,tow:p.tow,lw:p.lw,trip:p.t.trip,min:p.t.min,eta:p.eta};S.ff=null;save();
  $('rres').insertAdjacentHTML('beforeend',`<div class="verdict v-ok">Kaptan: "Plan uygun, imzalıyorum."<small>${S.delay?`OFP ${S.delay} dk geç hazırlandı: uçuş ${hhmm(SC.std+S.delay)}Z'de off-block yapacak (rötar).`:`Uçuş ${hhmm(SC.std)}Z'de zamanında off-block yapacak.`}</small></div><div style="text-align:right"><button class="btn pri" data-act="startflight">Uçuş takibine geç →</button></div>`);}


/* ---------- FAZ 2 ekranı ---------- */
const ffEnsure=()=>{if(!S.ff)S.ff={t:0,run:false,spd:60,fired:{},msgs:[],d:{},pend:null,end:false};};
const ffAlt=()=>S.ff&&S.ff.d.d2?S.ff.d.d2.alt:S.P.alt;
function ffStatHTML(){const st=ffState(S.ff.t),pl=planFOB(S.ff.t),diff=st.fob-pl,alt=ffAlt(),bingo=divFuel(alt)+S.P.f.frf;
  return [['Saat',zt(S.ff.t)+'Z'],['Faz',st.ph],['FOB',fmt(st.fob)+' kg'],['Plan FOB',fmt(pl)+' kg'],['Fark',(diff>=0?'+':'')+fmt(diff)+' kg'],['Alternat',alt],IT()==='lvp'?['Bingo',fmt(bingo)+' kg']:['Rötar',(S.delay||0)+' dk'],['FRF',fmt(S.P.f.frf)+' kg']].map(x=>`<div><span>${x[0]}</span><b>${x[1]}</b></div>`).join('');}
let msgShown=0;
function ffMsgsHTML(){if(!S.ff.msgs.length)return '<p class="note" style="margin:0">Yazıcı boş. Simülasyonu başlat.</p>';return S.ff.msgs.map((m,i)=>`<div class="slip" data-n="${m.n}"><div class="sh"><span class="mono">${m.z}Z</span><span class="from f-${m.from}">${m.from}</span></div><div class="mono txt">${esc(m.txt)}</div></div>`).join('');}
function ffDecHTML(){const f=S.ff,P=S.P,m=ffModel();
  if(f.end){const o=ffOutcome(),sc=ffScore();return `<div class="verdict ${o.status==='NORMAL'?'v-ok':'v-bad'}">Uçuş tamamlandı · ${o.land} · ${o.status}<small>İniş yakıtı ${fmt(o.landFuel)} kg (FRF ${fmt(P.f.frf)} kg). ${o.notes.join(' ')}</small></div><p>Uçuş takibi puanı: <b>${sc.total} / ${sc.max}</b>.</p><button class="btn pri" data-act="go" data-i="10">Debrief'e git →</button>`;}
  if(f.pend==='em'){const C=emCands(),med=IT()==='medical';
    return `<div class="card dcard emg"><p class="crumb"><span class="pill p-bad">ACİL</span> ${zt(f.t)}Z · karar süresi işliyor</p><h2 style="margin-top:0">${med?'Uçakta tıbbi acil durum':'Kabin basıncı kaybı'}</h2>
    <p>${med?'Kabinde bir yolcu ağır hasta; uçaktaki doktor en kısa sürede iniş öneriyor. Ekip en yakın uygun meydanı istiyor.':'Uçak FL100\'e acil alçalma yaptı. FL100\'de yakıt akışı yaklaşık 2.950 kg/saat ve yer hızı ~300 kt. Ekip seçenekler ve yakıt durumu istiyor.'} Uçuşta <b>operasyon minimaları</b> geçerli. Varışa devam için iniş yakıtı alternat + FRF'i karşılamalı; diversiyon meydanı için FRF yeterli.</p>
    <div class="kv" style="margin-bottom:10px"><div><span>FOB</span><b>${fmt(ffState(f.t,true).fob)} kg</b></div><div><span>FRF</span><b>${fmt(S.P.f.frf)} kg</b></div><div><span>Alternat yakıtı (${S.P.alt})</span><b>${fmt(divFuel(S.P.alt))} kg</b></div><div><span>Tahmini kütle</span><b>${fmt(S.P.zfw+ffState(f.t,true).fob)} kg</b></div></div>
    <div class="scroll"><table class="t"><tr><th>Meydan</th><th class="r">Mesafe</th><th class="r">Süre</th><th class="r">Gerekli yakıt</th><th>Hava</th><th>En iyi yaklaşma</th><th>Kat.</th><th></th></tr>
    ${C.map(c=>`<tr class="${f.d.emtmp===c.k?'sel':''}"><td class="mono"><b>${c.k}</b><br><small>${c.name}${c.k===SC.dest?' (varış)':c.k===SC.base?' (kalkış)':''}</small></td><td class="r">${c.d} NM</td><td class="r">${c.min} dk</td><td class="r">${fmt(c.fuel)} kg</td><td class="mono" style="font-size:12px">${visStr(c.ww.vis)} ${ceilTxt(c.ww.ceil)}</td><td style="font-size:12.5px">${c.best?`${c.best.id} · ${c.best.dh} ft / ${c.best.vis} m`:'yok'}</td><td>${SC.apts[c.k].cat}</td><td><button class="btn sm ${f.d.emtmp===c.k?'pri':''}" data-act="emsel" data-k="${c.k}">Seç</button></td></tr>`).join('')}</table></div>
    <div style="margin-top:10px"><button class="btn pri" data-act="emok" ${f.d.emtmp?'':'disabled'}>Ekibe öner</button></div></div>`;}
  if(f.pend==='co'){const it=coItems();return `<div class="card dcard"><p class="crumb">Koordinasyon · ${zt(f.t)}Z</p><h2 style="margin-top:0">Yer tarafını harekete geçir</h2><p>Ekip ${f.d.em}'e yöneldi. Dispeçer olarak şimdi neleri başlatırsın? Yalnızca senin görevin olanları seç.</p>
    <div class="chk">${it.map(x=>`<label><input type="checkbox" data-in="co" data-k="${x.k}" ${(f.d.cotmp||[]).includes(x.k)?'checked':''}><span>${x.t}</span></label>`).join('')}</div><div style="margin-top:10px"><button class="btn pri" data-act="cook">Başlat</button></div></div>`;}
  if(f.pend==='d1')return `<div class="card dcard"><p class="crumb">Karar 1 · ${zt(f.t)}Z</p><h2 style="margin-top:0">${SC.dest}'de sis başladı</h2><p>Yeni bir SPECI geldi: ${SC.dest}'de görüş 900 m'ye düştü, RVR azalıyor, trend 400 m sis. TAF hâlâ iyi koşullar veriyor. Uçak ve ekip CAT III yetkili.</p><div class="opts">${D1().map(o=>`<button data-act="d1" data-k="${o.k}">${o.t}</button>`).join('')}</div></div>`;
  if(f.pend==='d2'){const cat=f.d.catTried?'<div class="alert">Kaptan: "Bu meydan için yetkimiz yok." Başka bir alternat seç.</div>':'';
    return `<div class="card dcard"><p class="crumb">Karar 2 · ${zt(f.t)}Z</p><h2 style="margin-top:0">LVP, bekleme ve bozulan alternat</h2>
    <p>${SC.dest}'de LVP yürürlükte ve ${SC.iro.eat-5}–${SC.iro.eat+2} dk bekleme bekleniyor. Planlanan alternat ${P.alt}'in ILS'i CAT I'e düşürüldü ve TAF AMD sis veriyor. Ekip güncel bir alternat ve bingo fuel istiyor. Uçuşta <b>operasyon minimaları</b> geçerli.</p>
    <div class="kv" style="margin-bottom:10px"><div><span>Şu anki FOB</span><b>${fmt(ffState(f.t).fob)} kg</b></div><div><span>${HOLD()[0]}'da tahmini FOB</span><b>${fmt(m.fobH)} kg</b></div><div><span>Planlanan FRF</span><b>${fmt(P.f.frf)} kg</b></div><div><span>Bekleme akışı</span><b>${fmt(holdFF(P.zfw+m.fobH))} kg/sa</b></div></div>
    <div class="scroll"><table class="t"><tr><th>Meydan</th><th class="r">${SC.dest}'den</th><th class="r">Alt. yakıt</th><th>Güncel hava</th><th>En iyi kullanılabilir yaklaşma</th><th>Kat.</th><th></th></tr>
    ${SC.alts.map(k=>{const e=inflightEval(k);return `<tr class="${f.d.d2tmp===k?'sel':''}"><td class="mono"><b>${k}</b></td><td class="r">${Math.round(altDist(k))} NM</td><td class="r">${fmt(divFuel(k))} kg</td><td class="mono" style="font-size:12.5px">${e.w.txt}</td><td style="font-size:13px">${e.best?`${e.best.id} · ${e.best.dh} ft / ${e.best.vis} m`:'yok'}</td><td>${SC.apts[k].cat}</td><td><button class="btn sm ${f.d.d2tmp===k?'pri':''}" data-act="d2alt" data-k="${k}">Seç</button></td></tr>`;}).join('')}</table></div>${cat}
    <p style="margin:12px 0 6px"><b>Bingo fuel</b> (kg)</p><div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center"><input class="bi" type="number" data-in="bingo" value="${f.d.bingoTmp??''}" placeholder="kg" aria-label="Bingo fuel"><button class="btn pri" data-act="d2ok" ${f.d.d2tmp&&f.d.bingoTmp?'':'disabled'}>Ekibe gönder</button><span class="note">Bingo = alternate fuel + final reserve</span></div></div>`;}
  if(f.pend==='d3'){const alt=f.d.d2.alt,bingo=divFuel(alt)+P.f.frf,hff=holdFF(P.zfw+m.fobH)/60,end=Math.max(0,(m.fobH-bingo)/hff);
    return `<div class="card dcard"><p class="crumb">Karar 3 · ${zt(f.t)}Z</p><h2 style="margin-top:0">Beklemede: ${HOLD()[0]}</h2><p>ATC yaklaşma izni için ${zt(f.t+SC.iro.eat)}Z veriyor (EAT, ${SC.iro.eat} dk sonra).</p>
    <div class="kv" style="margin-bottom:10px"><div><span>FOB</span><b>${fmt(m.fobH)} kg</b></div><div><span>Bingo (${alt})</span><b>${fmt(bingo)} kg</b></div><div><span>Bekleme akışı</span><b>${hff.toFixed(1)} kg/dk</b></div><div><span>Bingo'ya kadar</span><b>${Math.round(end)} dk</b></div><div><span>EAT'ye kadar</span><b>${SC.iro.eat} dk</b></div></div>
    <div class="opts">${D3().map(o=>`<button data-act="d3" data-k="${o.k}">${o.t}</button>`).join('')}</div></div>`;}
  return '';}
R[9]=()=>{if(!S.released)return `<h1>Uçuş takibi</h1><p class="lede">Uçuş takibi, kaptan planı kabul ettikten sonra başlar.</p>`;ffEnsure();const f=S.ff;
  return `<h1>Uçuş takibi</h1><p class="lede">${SC.flight} havada. ACARS, meteoroloji ve ATC mesajları yazıcıdan düşüyor; karar anlarında simülasyon durur.</p>
  <div class="card"><div class="kv" id="ffstat">${ffStatHTML()}</div><div class="ffctl">${f.end?'':`<button class="btn pri" data-act="ffplay" ${f.pend?'disabled':''}>${f.run?'Duraklat':'Başlat'}</button>
   <div class="chips" style="margin:0">${[30,60,120,300].map(v=>`<button data-act="ffspd" data-v="${v}" class="${f.spd===v?'on':''}">${v}×</button>`).join('')}</div><button class="btn sm" data-act="ffskip" ${f.pend?'disabled':''}>Sonraki olaya atla</button>`}<button class="btn sm" data-act="ffreset">Uçuşu baştan başlat</button></div></div>
  <div class="phbar" id="phbar">${phaseBar()}</div>
  <div id="ffdec">${ffDecHTML()}</div>
  <div class="ffgrid"><div class="fig" id="map2"><svg id="mapsvg2" role="img" aria-label="Uçuş haritası"></svg></div><div class="fig" id="chart"><svg id="chartsvg" role="img" aria-label="Yakıt grafiği"></svg></div></div>
  <p class="note">Grafik: kesikli çizgi plan FOB, macenta gerçek FOB, amber bingo, kırmızı final reserve.</p>
  <h2>ACARS yazıcısı</h2><div class="printer"><div class="pslot"></div><div class="msgs" id="ffmsgs">${ffMsgsHTML()}</div></div>`;};
function phaseBar(){if(!S.ff)return '';const m=ffModel(),end=S.ff.end?ffOutcome().end:(IT()==='lvp'?m.tH+SC.iro.eat+10:m.T0+m.flightMin);const t=S.ff.t;
  const seg=[['Taksi',0,m.T0],['Tırmanış',m.T0,m.T0+16],['Seyir',m.T0+16,(IT()==='lvp'?m.tH:m.T0+m.flightMin)-22],['Alçalma',(IT()==='lvp'?m.tH:m.T0+m.flightMin)-22,IT()==='lvp'?m.tH:m.T0+m.flightMin]];if(IT()==='lvp')seg.push(['Bekleme / iniş',m.tH,end]);
  const tot=Math.max(end,t+1);return `<div class="phs">${seg.map(s=>`<div class="pseg ${t>=s[2]?'done':t>=s[1]?'on':''}" style="flex:${Math.max(1,s[2]-s[1])}"><span>${s[0]}</span></div>`).join('')}</div><div class="phplane" style="left:${Math.min(100,t/tot*100)}%"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" fill="currentColor" transform="rotate(90 12 12)"/></svg></div>`;}
function ffOverlay(P,c){const f=S.ff;if(!f)return '';let g='';const H=HOLD();const fog=k=>{const [x,y]=P(SC.apts[k].lat,SC.apts[k].lon);return `<circle cx="${x}" cy="${y}" r="22" fill="${c('--mut')}" opacity=".22"/><text x="${x-9}" y="${y+34}" font-size="10.5" font-weight="700" font-family="IBM Plex Mono,monospace" fill="${c('--mut')}">FG</text>`;};
  if(f.fired.d1)g+=fog(SC.dest);if(f.fired.d2)g+=fog(S.P.alt);const pts=[];for(let t=0;t<=f.t;t+=2)pts.push(P(...ffState(t).pos).join(','));pts.push(P(...ffState(f.t).pos).join(','));
  g+=`<polyline points="${pts.join(' ')}" fill="none" stroke="${c('--ok')}" stroke-width="2.4" stroke-linejoin="round"/>`;const [hx,hy]=P(H[1],H[2]);
  g+=`<ellipse cx="${hx}" cy="${hy}" rx="9" ry="6" fill="none" stroke="${c('--warn')}" stroke-width="1.4"/><text x="${hx+4}" y="${hy+18}" font-size="10" font-family="IBM Plex Mono,monospace" fill="${c('--warn')}">${H[0]}</text>`;
  if(f.d.d2){const [ax,ay]=P(SC.apts[f.d.d2.alt].lat,SC.apts[f.d.d2.alt].lon);g+=`<line x1="${hx}" y1="${hy}" x2="${ax}" y2="${ay}" stroke="${c('--warn')}" stroke-width="1.4" stroke-dasharray="4 3"/>`;}
  if(IT()!=='lvp'&&f.fired.em){emCands().forEach(e=>{const [ex,ey]=P(SC.apts[e.k].lat,SC.apts[e.k].lon);const sel=f.d.em===e.k||f.d.emtmp===e.k;g+=`<circle cx="${ex}" cy="${ey}" r="${sel?6:4}" fill="${sel?c('--warn'):c('--panel')}" stroke="${c('--warn')}" stroke-width="1.6"/><text x="${ex+7}" y="${ey-5}" font-size="10.5" font-family="IBM Plex Mono,monospace" fill="${c('--warn')}">${e.k}</text>`;});}
  const s0=ffState(Math.max(0,f.t-2)).pos,s1=ffState(f.t).pos;const [x0,y0]=P(...s0),[x,y]=P(...s1);const ang=Math.atan2(y-y0,x-x0)*180/Math.PI;
  g+=`<circle cx="${x}" cy="${y}" r="11" fill="${c('--ok')}" opacity=".18"/><g transform="translate(${x} ${y}) rotate(${isNaN(ang)?0:ang})"><path d="M10 0 L-6 -7 L-3 0 L-6 7 Z" fill="${c('--ok')}" stroke="${c('--panel')}" stroke-width="1.2"/></g>`;return g;}
function drawChart(){const el=$('chart'),svg=$('chartsvg');if(!el||!svg||!S.ff)return;const W=el.clientWidth,H=el.clientHeight;if(!W||!H)return;const st=getComputedStyle(document.documentElement),c=v=>st.getPropertyValue(v).trim();const P=S.P,m=ffModel();
  const o=(S.ff.d.d3||S.ff.d.em)?ffOutcome():null;const xmax=Math.max(o?o.end:(IT()==='lvp'?m.tH+40:m.T0+m.flightMin+10),S.ff.t+5),ymax=Math.ceil(P.block/1000)*1000;const l=46,r=12,t=14,b=28;const X=v=>l+(W-l-r)*v/xmax,Y=v=>t+(H-t-b)*(1-v/ymax);const MF='IBM Plex Mono,monospace';let g='';
  for(let v=0;v<=ymax;v+=2000)g+=`<line x1="${l}" x2="${W-r}" y1="${Y(v)}" y2="${Y(v)}" stroke="${c('--grid')}"/><text x="${l-6}" y="${Y(v)+4}" text-anchor="end" font-size="10" font-family="${MF}" fill="${c('--mut')}">${v/1000}t</text>`;
  const tick=xmax>150?30:15;for(let v=0;v<=xmax;v+=tick)g+=`<text x="${X(v)}" y="${H-8}" text-anchor="middle" font-size="10" font-family="${MF}" fill="${c('--mut')}">${zt(v)}</text>`;
  const pl=[];for(let v=0;v<=Math.min(xmax,(P.f.taxi/AC.TAXI_RATE)+P.min);v+=2)pl.push(X(v)+','+Y(planFOB(v)));g+=`<polyline points="${pl.join(' ')}" fill="none" stroke="${c('--mut')}" stroke-width="1.5" stroke-dasharray="5 4"/>`;
  g+=`<line x1="${l}" x2="${W-r}" y1="${Y(P.f.frf)}" y2="${Y(P.f.frf)}" stroke="${c('--bad')}" stroke-dasharray="3 3"/><text x="${W-r}" y="${Y(P.f.frf)-4}" text-anchor="end" font-size="10" fill="${c('--bad')}" font-family="${MF}">FRF</text>`;
  const bi=divFuel(ffAlt())+P.f.frf;if(IT()==='lvp')g+=`<line x1="${l}" x2="${W-r}" y1="${Y(bi)}" y2="${Y(bi)}" stroke="${c('--warn')}" stroke-dasharray="6 3"/><text x="${W-r}" y="${Y(bi)-4}" text-anchor="end" font-size="10" fill="${c('--warn')}" font-family="${MF}">BINGO ${ffAlt()}</text>`;
  const ac=[];for(let v=0;v<=S.ff.t;v+=1)ac.push(X(v)+','+Y(ffState(v).fob));ac.push(X(S.ff.t)+','+Y(ffState(S.ff.t).fob));g+=`<polyline points="${ac.join(' ')}" fill="none" stroke="${c('--mag')}" stroke-width="2.4"/><circle cx="${X(S.ff.t)}" cy="${Y(ffState(S.ff.t).fob)}" r="4" fill="${c('--mag')}"/>`;
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.innerHTML=g;}
let lastDraw=0;const drawFlightMap=()=>drawMap({fig:'map2',svg:'mapsvg2',route:S.P.r,alt:ffAlt(),overlay:ffOverlay});
function ffRefresh(full){if(PR.mode!=='sim'||!S||S.step!==9||!S.ff)return;const s=$('ffstat');if(s)s.innerHTML=ffStatHTML();const pb=$('phbar');if(pb)pb.innerHTML=phaseBar();if(full){render();return;}const now=performance.now();if(now-lastDraw>220){lastDraw=now;drawFlightMap();drawChart();}}
function advanceTo(nt){const f=S.ff;const ev=ffEvents().find(e=>!f.fired[e.id]&&e.t<=nt);
  if(ev){f.t=ev.t;fire(ev);if(f.pend)f.run=false;save();ffRefresh(true);return true;}
  if(f.d.d3||(IT()!=='lvp'&&f.d.em&&f.d.co)){const o=ffOutcome();if(nt>=o.end){f.t=o.end;f.end=true;f.run=false;if(o.status==='MAYDAY FUEL')msg(o.end-8,'CREW','MAYDAY MAYDAY MAYDAY FUEL. LANDING FUEL BELOW FINAL RESERVE.');if(o.status==='MIN FUEL')msg(o.end-12,'CREW',`MINIMUM FUEL. COMMITTED TO ${SC.dest}.`);
    msg(o.end,'ACARS',`ON ${zt(o.end)} ${o.land} FOB ${o.landFuel}`);FX.printer(8);if(o.status==='NORMAL')setTimeout(()=>FX.good(),600);save();ffRefresh(true);return true;}}
  f.t=nt;return false;}
setInterval(()=>{if(PR.mode!=='sim'||!S||S.step!==9||!S.ff||!S.ff.run||S.ff.pend||S.ff.end)return;advanceTo(S.ff.t+S.ff.spd/60*0.1);ffRefresh(false);},100);
setInterval(()=>{if(S&&S.ff&&S.ff.run)save();},3000);
function ffDecide(id,k){const f=S.ff,t=f.t,FN=SC.flight.replace(' ','');f.lat=f.lat||{};if(f.pt)f.lat[id]=(Date.now()-f.pt)/1000;
  if(id==='d1'){f.d.d1=k;const T={a:`${FN}: ${SC.dest} SPECI FG 0900 RVR DOWNWARD, TREND 0400 FG. LVP LIKELY. MONITORING ${SC.dest} AND ALTN WX. WILL UPDATE.`,d:`${FN}: ${SC.dest} FOG REPORTED. RECOMMEND DIVERT ${S.P.alt}.`,b:`${FN}: ${SC.dest} FOG. RECOMMEND RETURN ${SC.base}.`}[k];
    if(T)msg(t,'OCC',T);if(k==='d'||k==='b')msg(t,'CREW',`NEGATIVE. AC AND CREW CAT III CAPABLE. CONTINUING ${SC.dest}. PLS PROVIDE ALTN WX UPDATES.`);}
  if(id==='d3'){f.d.d3=k;const a=f.d.d2.alt;msg(t,'OCC',{hold:`${FN}: CONTINUE HOLDING. BINGO ${divFuel(a)+S.P.f.frf} KG, THEN DIVERT ${a}.`,now:`${FN}: RECOMMEND DIVERT ${a} NOW.`,ignore:`${FN}: CONTINUE HOLDING UNTIL APPROACH CLEARANCE.`}[k]);msg(t,'CREW','COPY.');}
  FX.printer(5);f.pend=null;f.run=true;save();render();}

/* ---------- DEBRIEF ---------- */
R[10]=()=>{if(!S.released)return `<h1>Debrief</h1><p class="lede">Debrief, uçuş başladıktan sonra açılır.</p>`;const r=score(S);const fs=ffScore();const fp=fs&&S.ff&&S.ff.end?Math.round(fs.total/fs.max*100):null;
 const icon=c=>c.pass?'<span class="pill p-ok">GEÇTİ</span>':c.sev==='crit'?'<span class="pill p-bad">KRİTİK</span>':c.sev==='warn'?'<span class="pill p-warn">UYARI</span>':'<span class="pill p-info">BİLGİ</span>';
 const ord={crit:0,warn:1,info:2},C=r.C.slice().sort((a,b)=>(a.pass-b.pass)||(ord[a.sev]-ord[b.sev]));const rp=r.cr.p,up=r.cu.p;
 return `<h1>Debrief · ${SC.flight}</h1><div class="verdict ${S.rejects?'v-bad':'v-ok'}">Plan ${S.rejects?S.rejects+' red sonrası':'ilk sunumda'} kabul edildi<small>${r.warn} uyarı. ${fp==null?'Uçuş takibi henüz tamamlanmadı.':'Uçuş tamamlandı.'}</small></div>
 <div class="meters">${[['Emniyet ve mevzuat',r.safety],['Verimlilik',r.eff],['Bilgi',r.know],['Kaptan koordinasyonu',captScore()],...(SC.ops?[['Operasyonel karar',opsScore()]]:[]),['Uçuş takibi',fp]].map(([t,v])=>`<div class="meter"><span>${t}</span><b>${v==null?'—':v}</b><div class="bar"><i class="${v!=null&&v<50?'hot':''}" style="width:${v||0}%"></i></div></div>`).join('')}</div>
 ${timesHTML()}
 ${fs&&S.ff.end?`<h2>Uçuş takibi</h2><div class="card">${fs.I.map(x=>`<div class="chkrow"><span class="pill ${x.p>=x.max*0.8?'p-ok':x.p>=x.max*0.4?'p-warn':'p-bad'}">${x.p}/${x.max}</span><div><b>${x.t}</b><p><i>${x.c}</i></p><p>${x.w}</p></div></div>`).join('')}</div>`:'<div class="alert">Uçuş takibi tamamlandığında kararlarının değerlendirmesi burada görünecek.</div>'}
 ${SC.ops?`<h2>Operasyonel karar · ${OPSN[SC.ops.kind]}</h2><div class="card"><div class="chkrow"><span class="pill ${opsScore()>=80?'p-ok':opsScore()>=40?'p-warn':'p-bad'}">${opsScore()}</span><div><b>${S.opsC?esc(S.opsC.t):'Karar verilmedi'}</b><p>${opsWhy()}</p><span class="ref">${{ctot:'EUROCONTROL ATFCM · CTOT −5/+10',fdp:'ORO.FTL.205(f) · commander’s discretion',tank:'Yakıt ekonomisi · ReFuelEU Aviation Md. 5'}[SC.ops.kind]}</span></div></div></div>`:''}
 ${S.capt?`<h2>Kaptanla koordinasyon</h2><div class="card"><div class="chkrow"><span class="pill ${captScore()>=80?'p-ok':captScore()>=40?'p-warn':'p-bad'}">${captScore()}</span><div><b>“${S.capt.say}”</b><p>Seçimin: ${{A:'Kabul + limit kontrolü',B:'Reddetmek',C:'Kontrolsüz kabul'}[S.capt.choice]}.</p><p>${S.capt.choice==='A'?'Doğru: Discretionary fuel kaptanın takdiridir; dispeçerin görevi bunu limitlerle (MLW, MTOW, kapasite, yük) birlikte değerlendirip planı güncellemektir.':S.capt.choice==='C'?'Kabul doğru ama limitleri kontrol etmeden eklemek riskli: yakıt LW\'yi ve TOW\'u büyütür.':S.capt.kind==='fix'?'Kaptanın kaygısı planındaki gerçek bir zayıflığı gösteriyordu; reddetmek hem emniyeti hem ekip ilişkisini zayıflatır (DRM).':'Discretionary fuel kaptanın takdir hakkıdır. Yasal ve limitler içindeyse reddetmek yerine maliyeti bilgi olarak paylaşmak daha doğrudur.'}</p><span class="ref">AMC1 CAT.OP.MPA.181 — discretionary fuel · DRM</span></div></div></div>`:''}
 ${SC.kind!=='tutorial'?`<h2>Dakiklik</h2><div class="card"><div class="chkrow"><span class="pill ${S.delay?'p-warn':'p-ok'}">${S.delay?'+'+S.delay+' dk':'ZAMANINDA'}</span><div><b>OFP hazır: ${hhmm(S.relT||SC.now)}Z · son saat ${hhmm(SC.std-20)}Z</b><p>${S.delay?`Plan geç hazırlandığı için uçuş ${S.delay} dk rötarla kalktı. Temsili rötar maliyeti ${fmt(S.delay*90)} USD (90 USD/dk) verimlilik puanına yansıdı.`:'Plan ekip brifingi için zamanında hazırdı.'}</p></div></div></div>`:''}
 <h2>Planlama kontrolleri</h2><div class="card">${C.map(c=>`<div class="chkrow">${icon(c)}<div><b>${c.title}</b><p>${c.detail}</p><span class="ref">${c.ref}</span></div></div>`).join('')}</div>
 <h2>Referans planla karşılaştırma</h2><div class="card" style="padding:4px 8px"><table class="t"><tr><th></th><th class="r">Senin planın</th><th class="r">Referans</th></tr>
 <tr><td>Rota / FL</td><td class="r">${up.r} / FL${up.fl}</td><td class="r">${rp.r} / FL${rp.fl}</td></tr><tr><td>Alternat</td><td class="r">${up.alt}</td><td class="r">${rp.alt}</td></tr>
 <tr><td>Trip</td><td class="r">${fmt(up.t.trip)}</td><td class="r">${fmt(rp.t.trip)}</td></tr><tr><td>Block</td><td class="r">${fmt(up.block)}</td><td class="r">${fmt(rp.block)}</td></tr>
 <tr><td>Ek posta</td><td class="r">${fmt(num(S.cargoExtra)||0)} kg</td><td class="r">${fmt(r.rs.cargoExtra)} kg</td></tr><tr><td>Net maliyet farkı (USD)</td><td class="r"><b>${r.diff>0?'+':''}${fmt(r.diff)}</b></td><td class="r">0</td></tr></table>
 <p class="note">Referans: SIGMET'e girmeyen, yasal seviyelerdeki en düşük trip fuel'lı kombinasyon; en yakın uygun alternat; kuralın gerektirdiği yakıtlar ve limitlerin izin verdiği posta.</p></div>
 <p>Bilgi: ${r.qc}/4 soru · ${r.nc}/${SC.notams.length} NOTAM doğru · ${S.help.length} yardım.</p>
 ${fp!=null?'<button class="btn pri" data-act="finish">Görevi tamamla ve üsse dön</button>':''}`;};

function timesHTML(){const T=STEPS.map((st,i)=>[st.t,S.ts[i]||0]);const mx=Math.max(60,...T.map(x=>x[1]));const ms=s=>Math.floor(s/60)+':'+p2(s%60);const lat=(S.ff&&S.ff.lat)||{};
  const L=Object.entries(lat).map(([k,v])=>`${{em:'Acil durum kararı',d1:'Sis (D1)',d3:'Bekleme (D3)'}[k]||k}: ${Math.round(v)} sn`).join(' · ');
  return `<h2>Karar süreleri ve bilgi kullanımı</h2><div class="card"><p class="note" style="margin:0 0 8px">Her adımda geçirdiğin gerçek süre. İnsan faktörleri açısından: hangi adımda yavaşladığın, iş yükünün nerede yoğunlaştığını gösterir.</p>
  ${T.map(([t,s])=>`<div class="trow"><span>${t}</span><div class="bar"><i style="width:${s/mx*100}%"></i></div><b class="mono">${ms(s)}</b></div>`).join('')}
  <p style="margin:10px 0 0">${L?L+' · ':''}Evrak sayfası açma: ${S.views||0} · METAR/TAF çözme: ${S.decs||0} · yardım: ${S.help.length}</p></div>`;}
/* ---------- ÜS EKRANI ---------- */
const RANKS=[[0,'Stajyer dispeçer'],[3,'Dispeçer'],[8,'Kıdemli dispeçer'],[15,'Duty manager']];
function rankOf(){const n=PR.hist.length,avg=n?PR.hist.reduce((a,h)=>a+h.total,0)/n:0;let r=RANKS[0][1];RANKS.forEach(([k,t])=>{if(n>=k&&(k===0||avg>=60))r=t;});return {r,n,avg:Math.round(avg)};}
function ticketHTML(mk,i){const X=buildSC(mk);const tut=mk.kind==='tutorial';
  return `<div class="ticket ${tut?'tut':''}"><div class="stub"><span>${tut?'EĞİTİM':'GÖREV'}</span><b class="mono">${X.flight.replace('LDS ','')}</b></div><div class="tb">
   <div class="tt"><b class="mono">${X.base} → ${X.dest}</b><span>${X.apts[X.dest].name}</span></div>
   <div class="tg mono"><span>STD ${hhmm(X.std)}Z</span><span>A20N ${X.reg}</span><span>PAX ${X.pax}</span><span>Zorluk ${'●'.repeat(X.stars)}${'○'.repeat(3-X.stars)}</span></div>
   <p class="note" style="margin:6px 0 10px">${tut?'Adım adım öğreten sabit senaryo: Münih, sis ve bozulan alternat.':'Rastgele üretilmiş görev: hava, NOTAM, MEL, rota ve IROPS her seferinde farklı.'}</p>
   <button class="btn pri" data-act="take" data-i="${i}">Görevi al</button></div></div>`;}
function baseHTML(){const rk=rankOf(),B=apt(PR.base);
  return `<div class="occbar"><div><span>UTC</span><b class="mono" id="utc2">${new Date().toISOString().slice(11,16)}</b></div><div><span>Üs</span><b>${PR.base}</b></div><div><span>Rütbe</span><b>${rk.r}</b></div><div><span>Görev</span><b>${rk.n}</b></div><div><span>Ortalama</span><b>${rk.n?rk.avg:'—'}</b></div></div>
  <h1>Operasyon merkezi · ${B.name} (${PR.base})</h1><p class="lede">Lodos Hava Yolları OCC'si. Üssünü seç, görev panosundan bir uçuş al, planla, kaptana imzalat ve uçuşu sonuna kadar takip et.</p>
  <div class="card"><div class="kv"><div><span>Dispeçer</span><b>${esc(PR.name)}</b></div><div><span>Rütbe</span><b>${rk.r}</b></div><div><span>Tamamlanan görev</span><b>${rk.n}</b></div><div><span>Ortalama puan</span><b>${rk.n?rk.avg:'—'}</b></div></div>
  <div class="setrow"><label><span>İmza adı</span><input type="text" data-in="pname" value="${esc(PR.name)}" maxlength="28"></label>
  <div><span class="note">Üs</span><div class="chips" style="margin:4px 0 0">${BASES.map(b=>`<button data-act="base" data-k="${b}" class="${PR.base===b?'on':''}">${b} · ${apt(b).name}</button>`).join('')}</div></div></div></div>
  ${bkNeeded()?`<div class="card legal" style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><span><b>İlerlemeni yedekle.</b> Son yedek: ${bkAgo(PR.lastBk)}. Tarayıcı verisi silinirse ilerleme kaybolur.</span><button class="btn sm" data-act="bkopen">Yedek al</button></div>`:''}
  ${S&&!S.done?`<div class="card resume"><div><b>Devam eden görev:</b> ${SC.flight} · ${SC.base} → ${SC.dest} · adım ${S.step+1}/11</div><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn pri" data-act="resume">Devam et</button><button class="btn" data-act="abandon">Görevi bırak</button></div></div>`:''}
  <div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:8px"><h2>Görev panosu</h2><button class="btn sm" data-act="refresh">Panoyu yenile</button></div>
  <div class="board">${ticketHTML({kind:'tutorial'},-1)}${PR.board.map((mk,i)=>ticketHTML(mk,i)).join('')}</div>
  <h2>Görev kaydı</h2>${PR.hist.length?`<div class="card" style="padding:4px 8px"><div class="scroll"><table class="t"><tr><th>Tarih</th><th>Uçuş</th><th>Sektör</th><th>Sonuç</th><th class="r">Emniyet</th><th class="r">Uçuş</th><th class="r">Toplam</th></tr>${PR.hist.slice(0,20).map(h=>`<tr><td class="mono">${h.date}</td><td class="mono">${h.flight}</td><td class="mono">${h.route}</td><td>${h.out}</td><td class="r">${h.safety}</td><td class="r">${h.fly}</td><td class="r"><b>${h.total}</b></td></tr>`).join('')}</table></div></div>`:'<p class="note">Henüz tamamlanan görev yok.</p>'}`;}

/* ---------- AKADEMİ ---------- */
function acadRail(){const pg=(p,n,t)=>`<li><button data-act="apage" data-p="${p}" ${!PR.lesson&&PR.apage===p?'aria-current="step"':''}><span class="n">${n}</span><span>${t}</span><span></span></button></li>`;return pg('home','◆','Akademi ana sayfası')+pg('prog','▤','Eğitim programı')+pg('ws','∑','Uygulama atölyesi')+pg('exam','✎','Deneme sınavları')+MODS.map((m,mi)=>`<li class="mh">Modül ${mi+1} · ${m.t}</li>`+L.filter(l=>l.mod===m.id).map(l=>`<li><button data-act="lesson" data-id="${l.id}" ${PR.lesson===l.id?'aria-current="step"':''}><span class="n">${l.id}</span><span>${l.t}</span><span class="dot ${lessonDone(l)?'done':''}"></span></button></li>`).join('')).join('');}
function acadHome(){const done=L.filter(lessonDone).length;return `<h1>Dispeçer Akademisi</h1><p class="lede">Uçuş harekât uzmanı lisans müfredatını ${MODS.length} modül, ${L.length} ders, ${Object.keys(DG).length} diyagram, uygulama atölyesi ve deneme sınavlarıyla çalıştıran eğitim merkezi.</p>
 <div class="card"><div class="kv"><div><span>Tamamlanan</span><b>${done} / ${L.length}</b></div>${[1,2,3].map(lv=>`<div><span>${LV[lv]}</span><b>${L.filter(l=>l.lv===lv&&lessonDone(l)).length} / ${L.filter(l=>l.lv===lv).length}</b></div>`).join('')}</div><div class="bar" style="margin-top:10px"><i style="width:${done/L.length*100}%"></i></div></div>
 <div class="hub">${[['prog','▤','Eğitim programı','Sıfırdan başlayana dokuz aşamalı yol ve hazırlık göstergesi.'],['rev','↻','Tekrar ve hata defteri','Yanlışların aralıklı tekrarla geri gelir: hemen, 1, 3, 7, 16 gün.'],['search','⌕','Ara ve sözlük','Tüm derslerde ve kısaltma sözlüğünde ara.'],['ws','∑','Uygulama atölyesi','11 hesap türü, sonsuz yeni soru, adım adım çözüm.'],['exam','✎','Deneme sınavları','SHGM formatında teori (120 soru, %40 İngilizce) ve uygulama sınavı.']].map(([p,n,t,d])=>`<button class="hubc" data-act="apage" data-p="${p}"><span class="hi">${n}</span><b>${t}</b><span>${d}</span></button>`).join('')}</div>
 <p>Sıfırdan başlıyorsan <b>Eğitim programı</b>ndaki sırayı izle. Modüller konuya göre, program ise öğrenme sırasına göre dizilmiştir.</p>
 ${MODS.map((m,mi)=>`<div class="card"><div class="wxhead"><b>Modül ${mi+1}</b><span style="font-weight:600">${m.t}</span></div><p class="note" style="margin:0 0 8px">${m.d}</p>${L.filter(l=>l.mod===m.id).map(l=>`<button class="lk" data-act="lesson" data-id="${l.id}"><span class="mono">${l.id}</span> ${l.t} ${lvPill(l.lv)} <span class="note">~${l.min} dk</span>${lessonDone(l)?' <span class="pill p-ok">TAMAM</span>':''}</button>`).join('')}</div>`).join('')}`;}
function toolHTML(k){const T=TOOLS[k];PR.tools[k]=PR.tools[k]||Object.fromEntries(T.f.map(f=>[f[0],f[2]]));const v=PR.tools[k];return `<div class="card tool"><h3>${T.t}</h3><div class="tf">${T.f.map(f=>`<label><span>${f[1]}</span><input type="number" step="any" data-in="tool" data-tool="${k}" data-k="${f[0]}" value="${v[f[0]]}"></label>`).join('')}</div><div class="dec" id="tool-${k}">${T.calc(v)}</div></div>`;}
function lessonHTML(l){const i=L.indexOf(l),m=modById(l.mod),mi=MODS.indexOf(m);
  return `<p class="crumb">Modül ${mi+1} · ${m.t}</p><h1>${l.id} ${l.t}</h1><p class="meta">${lvPill(l.lv)} <span class="note">~${l.min} dk okuma</span>${lessonDone(l)?' <span class="pill p-ok">TAMAMLANDI</span>':''}</p>
  <div class="lesson">${withDiagrams(l)}${lxHTML(l,'deep')}${lxHTML(l)}</div>${l.tool?toolHTML(l.tool):''}${l.tool2?toolHTML(l.tool2):''}${lessonQuizHTML(l)}
  <div class="nav">${i>0?`<button class="btn" data-act="lesson" data-id="${L[i-1].id}">← ${L[i-1].id} ${L[i-1].t}</button>`:'<span></span>'}${i<L.length-1?`<button class="btn" data-act="lesson" data-id="${L[i+1].id}">${L[i+1].id} ${L[i+1].t} →</button>`:''}</div>`;}
const acadLearn=()=>`<h3>Akademi</h3><p>${lvPill(1)} Dil, kavramlar ve temel kurallar.</p><p>${lvPill(2)} Planlama ve release için uygulamalı bilgi.</p><p>${lvPill(3)} Uçuş içi kararlar, ileri politikalar ve insan faktörleri.</p><p class="note">Özet niteliğindedir; resmi uygulamada güncel mevzuat ve operatörün Ops Manual'ı esastır.</p>`;

/* ---------- OCC SAATİ ---------- */
const occNow=()=>SC.now+(S.clk||0);
function clockHTML(){if(!S)return `<span class="clk"><b id="utc">${new Date().toISOString().slice(11,16).replace(':','')}Z</b> UTC</span>`;
  if(SC.kind==='tutorial'&&!S.released)return `<span class="clk">OCC <b>${hhmm(SC.now)}Z</b> · eğitim: saat duruyor</span>`;
  if(S.released)return `<span class="clk ${S.delay?'late':''}">Release <b>${hhmm(S.relT||SC.now)}Z</b>${S.delay?` · rötar ${S.delay} dk`:' · zamanında'}</span>`;
  const left=Math.round(SC.std-20-occNow());return `<span class="clk ${left<0?'late':left<10?'warn':''}">OCC <b>${hhmm(occNow())}Z</b> · OFP son ${hhmm(SC.std-20)}Z (${left>=0?left+' dk kaldı':(-left)+' dk gecikme'})</span>`;}
setInterval(()=>{if(document.visibilityState!=='visible')return;if(S&&PR.mode==='sim'){S.ts[S.step]=(S.ts[S.step]||0)+1;if(!S.released&&SC.kind!=='tutorial')S.clk+=2/60;}
  const c=$('clock');if(c)c.innerHTML=clockHTML();const u2=$('utc2');if(u2)u2.textContent=new Date().toISOString().slice(11,16);if(S&&S.ts[S.step]%5===0)save();},1000);
const captScore=()=>{if(S.cd)return cdScore();const c=S.capt;if(!c)return 100;if(c.choice==='A')return 100;if(c.choice==='C')return 60;return c.kind==='fix'?0:30;};
/* ---------- ANA ÇİZİM ---------- */
function render(){
  document.querySelectorAll('[data-act=mode]').forEach(b=>{b.classList.toggle('on',b.dataset.m===PR.mode);if(b.dataset.m==='sim')b.disabled=!S;});
  $('docbtn').style.display=S?'':'none';$('clock').innerHTML=clockHTML();$('sndbtn').textContent=['Ses: kapalı','Ses: kısık','Ses: açık'][PR.vlev];
  $('strip').innerHTML=S?`<span><b>${SC.flight}</b></span><span><b>${SC.base} → ${SC.dest}</b></span><span>STD <b>${hhmm(SC.std)}Z</b></span>`:`<span>Üs <b>${PR.base}</b></span><span>${esc(PR.name)}</span>`;
  const desk=document.querySelector('.desk');document.documentElement.dataset.mode=PR.mode;desk.classList.remove('study','mapopen');desk.classList.toggle('nolearn',PR.mode==='base'||PR.mode==='home');document.querySelector('.rail').classList.toggle('acad',PR.mode==='acad'||PR.mode==='psy');
  if(PR.mode==='home'){$('rail').innerHTML='';$('railhint').textContent='';$('learn').innerHTML='';try{$('work').innerHTML=homeHTML();homePlay();}catch(e){$('work').innerHTML='';}return;}
  if(PR.mode==='base'){$('rail').innerHTML='';$('railhint').textContent='';$('work').innerHTML=baseHTML();$('learn').innerHTML='';return;}
  if(PR.mode==='psy'){$('rail').innerHTML=psyRail();$('work').innerHTML=psyHTML();$('learn').innerHTML=psyLearn();$('railhint').textContent='Destekleyici okumalar. Tıbbi ya da psikolojik tavsiye yerine geçmez.';return;}
  if(PR.mode==='acad'){desk.classList.add('study');desk.classList.toggle('mapopen',!!PR.amap);$('rail').innerHTML=mapHead()+acadRail2();$('work').innerHTML=studyHTML();$('learn').innerHTML='';$('railhint').textContent='';const dt=document.querySelector('.rail details[data-dt=all]');if(dt)dt.open=true;return;}
  $('railhint').textContent='Adımlar arasında serbestçe gezebilirsin.';
  const nd=STEPS.filter(st=>st.done(S)).length;$('rail').innerHTML=`<li class="rprog"><div class="bar"><i style="width:${nd/STEPS.length*100}%"></i></div><span>${nd}/${STEPS.length}</span></li>`+STEPS.map((st,i)=>`${GROUPS[i]?`<li class="mh">${GROUPS[i]}</li>`:''}<li><button data-act="go" data-i="${i}" ${S.step===i?'aria-current="step"':''}><span class="n">${p2(i+1)}</span><span>${st.t}</span><span class="dot ${st.done(S)?'done':''}"></span></button></li>`).join('');
  $('work').innerHTML=R[S.step]()+`<div class="nav">${S.step>0?`<button class="btn" data-act="go" data-i="${S.step-1}">← ${STEPS[S.step-1].t}</button>`:'<span></span>'}${S.step<STEPS.length-1?`<button class="btn" data-act="go" data-i="${S.step+1}">${STEPS[S.step+1].t} →</button>`:''}</div>`;
  $('learn').innerHTML=LEARN[S.step]+advHTML(S.step)+linksHTML(S.step)+(S.step>=4&&S.step<=8?summaryHTML():'');
  if(S.step===4)requestAnimationFrame(()=>drawMap());
  if(S.step===8){handWrite($('work'));}
  if(S.step===9&&S.released){requestAnimationFrame(()=>{drawFlightMap();drawChart();});const box=$('ffmsgs');if(box&&S.ff){const n=S.ff.msgs.length;box.querySelectorAll('.slip').forEach(el=>{if(+el.dataset.n>=msgShown)animIn(el,'slip');});msgShown=n;}
    const dc=$('ffdec');if(dc&&dc.firstElementChild&&S.ff&&(S.ff.pend||S.ff.end))animIn(dc.firstElementChild,'rise');}
  if(drawerOpen)renderDrawer(false);}
function live(){const p=computePlan(S);const m={trip:fmt(p.t.trip)+' kg · '+hm(p.t.min),trip2:fmt(p.t.trip),zfw:fmt(p.zfw)+' kg',lw:fmt(p.lw)+' kg',tof:fmt(p.tof),block:fmt(p.block),cap:p.block>fuelCap()?'Kapasiteyi aşıyor!':'Kapasite: '+fmt(fuelCap()),
  'w-zfw':fmt(p.zfw),'w-tof':fmt(p.tof),'w-tow':fmt(p.tow),'w-trip':fmt(p.t.trip),'w-lw':fmt(p.lw),'m-zfw':fmt(AC.MZFW-p.zfw),'m-tow':fmt(AC.MTOW-p.tow),'m-lw':fmt(AC.MLW-p.lw)};
  document.querySelectorAll('[data-live]').forEach(el=>{const k=el.dataset.live;if(m[k]!=null)el.textContent=m[k];});const u2=document.querySelector('[data-live=ul2]');if(u2)u2.innerHTML=ulText();
  document.querySelectorAll('.wt .bar i').forEach((el,i)=>{const v=[p.zfw,p.tow,p.lw][i],l=[AC.MZFW,AC.MTOW,AC.MLW][i];el.style.width=Math.min(100,v/l*100)+'%';el.classList.toggle('hot',v>l);});
  const sb=$('learn').querySelector('.sum');if(sb){const tmp=document.createElement('div');tmp.innerHTML=summaryHTML();sb.replaceWith(tmp.firstElementChild);}
  const dots=document.querySelectorAll('#rail .dot');STEPS.forEach((st,i)=>dots[i]&&dots[i].classList.toggle('done',st.done(S)));if(drawerOpen)renderDrawer(false);}
function modal(html){$('mbox').innerHTML=html+'<div style="margin-top:16px;text-align:right"><button class="btn pri" data-act="close">Kapat</button></div>';$('modal').classList.add('open');}
const ABOUT=`<h2 id="mt">Model ve yol haritası</h2><p>Dispatch Desk; görev planlama ve imza (Faz 1), uçuş takibi ve IROPS (Faz 2), rastgele görev üreten bir üs operasyonu ve 25 derslik bir akademiden oluşur.</p>
<h4>Model varsayımları</h4><ul><li>A320neo performansı basitleştirilmiş tablolardan hesaplanır.</li><li>Meydan pist ve yaklaşma verileri, rotalar, hava durumu, NOTAM ve MEL kalemleri eğitim amaçlı temsilidir; canlı değildir.</li><li>Planlama minimaları AMC6 CAT.OP.MPA.182 Tablo 2; yakıt AMC1 CAT.OP.MPA.181 (Basic Fuel Scheme).</li><li>Sesler tarayıcıda sentezlenir; dosya yüklenmez.</li></ul>
<h4>Yol haritası</h4><div class="phase"><b>Faz 1</b><div>Planlama, kural motoru, eğitim. <i>(tamam)</i></div></div><div class="phase"><b>Faz 2</b><div>Uçuş takibi ve IROPS, Akademi. <i>(tamam)</i></div></div>
<div class="phase"><b>Faz 2.5</b><div>Üs operasyonu, rastgele görevler, kâğıt evrak, imza ve kaptan incelemesi, ses ve animasyon. <i>(tamam)</i></div></div><div class="phase"><b>Faz 2.6</b><div>Üç IROPS türü (LVP, tıbbi acil, basınç kaybı), OCC saati ve rötar, kaptan diyaloğu, TEMPO istisnası, iki varış alternatı, karar süreleri. <i>(tamam)</i></div></div>
<div class="phase"><b>Faz 2.7</b><div>Akademi: eğitim programı, atölye, deneme sınavları, hata defteri ve aralıklı tekrar, arama ve sözlük.</div></div><div class="phase now"><b>Faz 2.8</b><div>Odaklı çalışma arayüzü (çalışma masası, adım adım dersler, istenince açılan yol haritası) ve ayrı temalar; 14 modül, 67 ders, 72 diyagram, 181 terimlik sözlük; uçak takibi, soğuk yakıt ve kutup, planlama sistemleri ve EFB, SMS, GNSS ve çatışma bölgeleri dersleri; Havacılık Psikolojisi bölümü; ilerleme yedeği (kopyala/yapıştır kodu); görevlerde ATFM slotu, ekip görev süresi ve tankering karar anları. <i>(bu sürüm)</i></div></div>
<div class="phase"><b>Faz 3</b><div>Gerçek veri: canlı METAR/TAF/SIGMET, gerçek meydan ve navigasyon verisi, harita altlığı. Kendi sunucumuzu gerektirir.</div></div>
<div class="phase"><b>Faz 4</b><div>Kalkış performansı, load sheet ve CG; slot, görev süresi ve tankering kararlarının daha ayrıntılı modellenmesi.</div></div><div class="phase"><b>Faz 5–6</b><div>Vardiya modu; senaryo editörü ve insan faktörleri analitiği.</div></div>`;
function startMission(mk){S=blankM(mk);SC=buildSC(mk);PR.mode='sim';for(const k in HC)delete HC[k];msgShown=0;save();render();window.scrollTo({top:0});}

document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act,d=b.dataset;FX.init();
  if(a.startsWith('bk')){bkAct(a);return;}
  if(a==='lstep'){PR.ls=PR.ls||{};PR.ls[d.l]=+d.i;FX.click();save();render();window.scrollTo({top:0});return;}
  if(a==='tqn'){PR.tq=PR.tq||{};PR.tq[d.l]=+d.i;FX.click();save();render();window.scrollTo({top:0});return;}
  if(a==='amap'){PR.amap=!PR.amap;render();return;}
  if(a==='aview'){PR.aview=PR.aview==='full'?'focus':'full';save();render();window.scrollTo({top:0});return;}
  if(a==='psy'){PR.psy=d.id||null;FX.click();save();render();window.scrollTo({top:0});return;}
  if(a==='kss'){PR.kss=+d.v;save();render();return;}
  if(a==='mode'){if(d.m==='sim'&&!S)return;PR.mode=d.m;FX.click();save();render();window.scrollTo({top:0});return;}
  if(a==='lesson'){PR.mode='acad';PR.amap=false;PR.lesson=d.id||null;if(d.id)PR.alast=d.id;if(!d.id)PR.apage='home';FX.flip();save();render();window.scrollTo({top:0});return;}
  if(a==='apage'){PR.mode='acad';PR.amap=false;PR.lesson=null;PR.apage=d.p;FX.flip();save();render();window.scrollTo({top:0});return;}
  if(a==='wsnew'){const W=PR.ws;W.t=d.t;W.seed=(Math.random()*1e9)>>>0;W.ans={};W.chk=false;FX.flip();save();render();return;}
  if(a==='wschk'){const W=PR.ws;if(W.chk)return;W.chk=true;const g=gradeEx(mkEx(W.t,W.seed),W.ans);const s=W.st[W.t]||(W.st[W.t]=[0,0]);s[0]++;s[1]+=g.pct;g.pct===1?FX.good():FX.click();save();render();return;}
  if(a==='exstart'){if(PR.exam&&!PR.exam.res&&b.dataset.confirm!=='1'){b.dataset.confirm='1';b.textContent='Süren sınav silinecek. Emin misin?';return;}PR.exam=buildExam(d.k);PR.apage='exam';PR.lesson=null;FX.rustle();save();render();window.scrollTo({top:0});return;}
  if(a==='exans'){const E=PR.exam;if(!E||E.res)return;E.ans[E.cur]=+d.o;FX.click();save();render();return;}
  if(a==='exgo'){const E=PR.exam;if(!E)return;E.cur=+d.i;FX.flip();save();render();window.scrollTo({top:0});return;}
  if(a==='exfin'){const E=PR.exam;if(!E||E.res)return;if(b.dataset.confirm!=='1'){b.dataset.confirm='1';b.textContent='Bitirmek için tekrar tıkla';return;}finishExam();FX.stamp();save();render();window.scrollTo({top:0});return;}
  if(a==='exquit'){if(PR.exam&&!PR.exam.res&&b.dataset.confirm!=='1'){b.dataset.confirm='1';b.textContent='Emin misin? Tekrar tıkla';return;}PR.exam=null;save();render();window.scrollTo({top:0});return;}
  if(a==='gostep'){if(!S)return;PR.mode='sim';S.step=+d.i;save();render();window.scrollTo({top:0});return;}
  if(a==='go'){S.step=+d.i;PR.mode='sim';FX.flip();save();render();window.scrollTo({top:0});return;}
  if(a==='take'){const mk=+d.i<0?{kind:'tutorial'}:PR.board[+d.i];if(S&&!S.done&&b.dataset.confirm!=='1'){b.dataset.confirm='1';b.textContent='Devam eden görev silinecek. Emin misin?';return;}
    FX.tear();const t=b.closest('.ticket');if(t)animIn(t,'pop');if(+d.i>=0){PR.board.splice(+d.i,1);refillBoard();}setTimeout(()=>startMission(mk),RM()?0:260);return;}
  if(a==='resume'){PR.mode='sim';save();render();return;}
  if(a==='abandon'){if(b.dataset.confirm!=='1'){b.dataset.confirm='1';b.textContent='Emin misin?';return;}S=null;closeDrawer();save();render();return;}
  if(a==='refresh'){PR.board=[];refillBoard();FX.rustle();save();render();document.querySelectorAll('.ticket').forEach(t=>animIn(t,'rise'));return;}
  if(a==='base'){PR.base=d.k;PR.board=[];refillBoard();FX.click();save();render();return;}
  if(a==='snd'){PR.vlev=(PR.vlev+2)%3;applyVol();if(PR.vlev){FX.init();FX.flip();}save();render();return;}
  if(a==='docs'){drawerOpen?closeDrawer():openDrawer();return;}
  if(a==='dclose'){closeDrawer();return;}
  if(a==='dtab'){drawerTab=+d.i;if(S)S.views=(S.views||0)+1;FX.flip();renderDrawer(true);return;}
  if(a==='about'){modal(ABOUT);return;}
  if(a==='close'){$('modal').classList.remove('open');render();return;}
  if(a==='aquiz'){const k=d.l+'_'+d.q;if(PR.acad.q[k]==null){PR.acad.q[k]=+d.o;const Q=lessonById(d.l).quiz[+d.q];srsRecord('L:'+d.l+':'+d.q,+d.o===Q.a);FX.click();const l=lessonById(d.l);if(lessonDone(l))FX.good();}save();render();return;}
  if(a==='aretry'){const l=lessonById(d.l);if(PR.tq)delete PR.tq[l.id];l.quiz.forEach((_,i)=>delete PR.acad.q[l.id+'_'+i]);PR.acad.att[l.id]=(PR.acad.att[l.id]||0)+1;FX.flip();save();render();return;}
  if(a==='rvstart'){rvStart();FX.flip();save();render();window.scrollTo({top:0});return;}
  if(a==='rvans'){const R=PR.rev;if(!R||R.ans[R.i]!=null)return;const id=R.ids[R.i],Q=getQ(id),good=+d.o===Q.a;R.ans[R.i]=+d.o;if(good)R.ok++;srsRecord(id,good);good?FX.good():FX.click();save();render();return;}
  if(a==='rvnext'){const R=PR.rev;if(!R)return;if(R.i<R.ids.length-1)R.i++;else R.done=true;FX.flip();save();render();window.scrollTo({top:0});return;}
  if(a==='rvquit'){if(PR.rev)PR.rev.done=true;save();render();return;}
  if(a==='nbf'){PR.nbf=d.m;save();render();return;}
  if(!S)return;
  if(a==='brief'){S.seen.brief=true;S.step=1;FX.flip();}
  else if(a==='quiz'){if(S.quiz[d.k]==null){S.quiz[d.k]=+d.i;FX.click();}}
  else if(a==='tok'){S.wxSel[d.a]={k:d.k,i:+d.i};S.decs=(S.decs||0)+1;}
  else if(a==='nf'){S.nf=d.k;}
  else if(a==='notam'){if(!S.notamLocked){S.notam[d.id]=d.v;FX.click();}}
  else if(a==='notamlock'){S.notamLocked=true;FX.rustle();}
  else if(a==='route'){if(S.released)return;S.route=d.r;S.sigD=false;FX.click();}
  else if(a==='fl'){if(S.released)return;S.fl=+d.f;S.sigD=false;FX.click();}
  else if(a==='alt'){if(S.released)return;S.alt=d.k;if(S.alt2===d.k)S.alt2=null;S.sigD=false;FX.click();}
  else if(a==='alt2'){if(S.released)return;S.alt2=S.alt2===d.k?null:d.k;if(S.alt===S.alt2)S.alt=null;S.sigD=false;FX.click();}
  else if(a==='capt'){applyCapt(d.k);return;}
  else if(a==='copy'){try{navigator.clipboard.writeText(ofpText()).then(()=>{b.textContent='Kopyalandı';},()=>{b.textContent='Kopyalanamadı';});}catch(err){b.textContent='Kopyalanamadı';}return;}
  else if(a==='emsel'){S.ff.d.emtmp=d.k;FX.click();}
  else if(a==='emok'){const f=S.ff,FN=SC.flight.replace(' ','');f.lat=f.lat||{};if(f.pt)f.lat.em=(Date.now()-f.pt)/1000;f.d.em=f.d.emtmp;const c=emChosen();
    msg(f.t,'OCC',`${FN}: RECOMMEND DIVERT ${c.k}. DIST ${c.d}NM EST ${c.min} MIN. FUEL REQ ${c.fuel} KG, EST LANDING FUEL ${c.land} KG.`);msg(f.t,'CREW',c.crewOk?`COPY. PROCEEDING ${c.k}.`:`${c.k} IS CAT ${SC.apts[c.k].cat}, WE ARE NOT QUALIFIED BUT PROCEEDING DUE EMERGENCY.`);FX.printer(6);f.pend='co';f.d.cotmp=[];}
  else if(a==='cook'){const f=S.ff;f.d.co=(f.d.cotmp||[]).slice();const it=coItems().filter(x=>f.d.co.includes(x.k));if(it.length)msg(f.t,'OCC',it.map(x=>x.t.toUpperCase()).join('. ')+'.');FX.printer(5);f.pend=null;f.run=true;}
  else if(a==='altshow'){S.altShown=true;useHelp('alt');}
  else if(a==='fhelp'){useHelp('f:'+d.k);}
  else if(a==='sign'){S.sigD=true;save();const svg=$('sigD');if(svg)drawSig(svg,PR.name,()=>{render();});else render();return;}
  else if(a==='present'){if(hfGate())return;if(opsPending()){const st=OPSSTEP[SC.ops.kind];modal(`<h2 id="mt">Bekleyen operasyonel karar</h2><p>${OPSN[SC.ops.kind]} için kararını vermeden planı kaptana sunamazsın.</p><button class="btn pri" data-act="go" data-i="${st}">Karara git: adım ${st+1} →</button>`);return;}hfRecord();presentToCaptain();return;}
  else if(a==='opsc'){opsChoose(d.k);return;}
  else if(a==='startflight'){$('modal').classList.remove('open');S.step=9;FX.flip();}
  else if(a==='ffplay'){S.ff.run=!S.ff.run;FX.click();}
  else if(a==='ffspd'){S.ff.spd=+d.v;}
  else if(a==='ffskip'){const ev=ffEvents().find(x=>!S.ff.fired[x.id]);if(ev)advanceTo(ev.t);else if(S.ff.d.d3||S.ff.d.co)advanceTo(ffOutcome().end);save();render();return;}
  else if(a==='ffreset'){if(b.dataset.confirm!=='1'){b.dataset.confirm='1';b.textContent='Emin misin? Tekrar tıkla';return;}S.ff=null;msgShown=0;ffEnsure();}
  else if(a==='d1'||a==='d3'){ffDecide(a,d.k);return;}
  else if(a==='d2alt'){if(!SC.crew.cats.includes(SC.apts[d.k].cat)){S.ff.d.catTried=true;S.ff.d.d2tmp=null;msg(S.ff.t,'CREW',`UNABLE ${d.k}. CREW NOT QUALIFIED (CAT ${SC.apts[d.k].cat} AERODROME).`);FX.printer(5);}else{S.ff.d.d2tmp=d.k;FX.click();}}
  else if(a==='d2ok'){const f=S.ff,FN=SC.flight.replace(' ','');f.d.d2={alt:f.d.d2tmp,bingo:+f.d.bingoTmp,catTried:!!f.d.catTried};const tb=divFuel(f.d.d2.alt)+S.P.f.frf;
    msg(f.t,'OCC',`${FN}: ${SC.dest} LVP, EXP HOLDING. NEW ALTN ${f.d.d2.alt}. BINGO ${f.d.d2.bingo} KG.`);msg(f.t,'CREW',Math.abs(f.d.d2.bingo-tb)<=80?`COPY ALTN ${f.d.d2.alt} BINGO ${f.d.d2.bingo}.`:`COPY ALTN ${f.d.d2.alt}. OUR CALC BINGO ${tb} KG, USING ${tb}.`);FX.printer(6);f.pend=null;f.run=true;}
  else if(a==='finish'){const r=score(S),fs=ffScore(),fp=Math.round(fs.total/fs.max*100),o=ffOutcome();const os=opsScore();const total=os==null?Math.round(r.safety*0.3+r.eff*0.15+r.know*0.15+captScore()*0.1+fp*0.3):Math.round(r.safety*0.3+r.eff*0.15+r.know*0.1+captScore()*0.1+os*0.1+fp*0.25);
    PR.hist.unshift({date:new Date().toISOString().slice(5,10).split('-').reverse().join('.'),flight:SC.flight,route:SC.base+'–'+SC.dest,out:`${o.land} · ${o.status}`,safety:r.safety,fly:fp,total});S.done=true;S=null;PR.mode='base';closeDrawer();FX.good();save();render();window.scrollTo({top:0});return;}
  save();render();});
document.addEventListener('input',e=>{const el=e.target,k=el.dataset.in;if(!k)return;
  if(k==='lvids')return;
  if(k==='pname'){PR.name=el.value.trim()||'Dispeçer';save();return;}
  if(k==='srch'){PR.sq=el.value;const r=$('srchres');if(r)r.innerHTML=searchRes(el.value);save();return;}
  if(k==='wsf'){if(PR.ws&&!PR.ws.chk){PR.ws.ans[el.dataset.k]=el.value;save();}return;}
  if(k==='exf'){const E=PR.exam;if(E&&!E.res){const i=+el.dataset.i;(E.ans[i]=E.ans[i]||{})[el.dataset.k]=el.value;save();}return;}
  if(k==='tool'){const t=el.dataset.tool;PR.tools[t][el.dataset.k]=+el.value;const o=$('tool-'+t);if(o)o.innerHTML=TOOLS[t].calc(PR.tools[t]);save();return;}
  if(!S)return;
  if(k==='co'){const L=S.ff.d.cotmp||(S.ff.d.cotmp=[]);const i=L.indexOf(el.dataset.k);if(el.checked&&i<0)L.push(el.dataset.k);if(!el.checked&&i>=0)L.splice(i,1);FX.click();save();return;}
  if(k==='bingo'){S.ff.d.bingoTmp=el.value===''?null:+el.value;const bt=document.querySelector('[data-act=d2ok]');if(bt)bt.disabled=!(S.ff.d.d2tmp&&S.ff.d.bingoTmp);save();return;}
  if(S.released)return;
  if(k==='fuel'){S.fuel[el.dataset.k]=el.value===''?'':Math.max(0,Math.round(+el.value));S.sigD=false;}
  else if(k==='cargo'){S.cargoExtra=el.value===''?'':Math.max(0,Math.min(SC.mailOffer,Math.round(+el.value)));S.sigD=false;}
  else if(k==='chk'){S.chk[el.dataset.k]=el.checked;FX.click();save();render();return;}
  else if(k==='pic'){S.pic=el.value;save();return;}
  save();live();});
$('modal').addEventListener('click',e=>{if(e.target.id==='modal'){$('modal').classList.remove('open');render();}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('modal').classList.remove('open');closeDrawer();if(PR.amap){PR.amap=false;render();}}});
document.addEventListener('click',e=>{if(PR.amap&&!e.target.closest('.rail')&&!e.target.closest('[data-act=amap]')){PR.amap=false;render();}},true);
const redraw=()=>{if(PR.mode!=='sim'||!S)return;if(S.step===4)drawMap();if(S.step===9&&S.released&&S.ff){drawFlightMap();drawChart();}};
const ro=new ResizeObserver(redraw);ro.observe(document.body);new MutationObserver(redraw).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
if(PR.mode==='sim'&&!S)PR.mode='base';
render();
window.__dd={aview:v=>{PR.aview=v;save();render();},start:mk=>startMission(mk),emc:()=>emCands(),get S(){return S},get SC(){return SC},refState:()=>refState(),evaluate:()=>evaluate(S),inflight:k=>inflightEval(k),computePlan:()=>computePlan(S),score:()=>score(S),ffScore:()=>ffScore(),ffOutcome:()=>ffOutcome(),evalAlt:(k)=>evalAlt(k),divFuel:k=>divFuel(k),exAns:i=>{const x=PR.exam.ex[i];return mkEx(x.t,x.seed).fields.map(f=>f.hm?(f.dur?fDur(f.ans):fHM(f.ans)):String(Math.round(f.ans*10)/10));},get PR(){return PR},dgAll:()=>Object.keys(DG).map(k=>figHTML(k,k)).join(''),dgOne:ks=>ks.map(k=>figHTML(k,k)).join(''),cue:()=>{const out=[];L.forEach(l=>l.quiz.forEach((q,i)=>{const g=q.opts.map(o=>o.length),c=g[q.a],mx=Math.max(...g.filter((_,j)=>j!==q.a));if(c-mx>=6)out.push(l.id+'#'+i+' | '+q.q.slice(0,60)+' || OK: '+q.opts[q.a]+' || '+q.opts.filter((_,j)=>j!==q.a).join(' ; '))}));return out;},audit:()=>{const all=L.flatMap(l=>l.quiz.map(q=>({...q,l:l.id})));const lg=qs=>{let s=0;qs.forEach(q=>{const g=q.opts.map(o=>o.length),m=Math.max(...g),t=g.filter(x=>x===m).length;if(g[q.a]===m)s+=1/t;});return Math.round(s/qs.length*100);};return {mods:MODS.length,lessons:L.length,q:all.length,en:EN_BANK.length,gloss:GLOSS.length,dg:Object.keys(DG).length,lessonsWithDg:L.filter(l=>DIAG[l.id]).length,noDg:L.filter(l=>!DIAG[l.id]).map(l=>l.id),not5:L.filter(l=>l.quiz.length!==5).map(l=>l.id),shortWhy:all.filter(q=>q.why.length<45).length,shortWhyEn:EN_BANK.filter(q=>q.why.length<40).length,longTR:lg(all.filter(q=>!q.l.startsWith('14'))),longEN:lg([...EN_BANK,...all.filter(q=>q.l.startsWith('14'))]),noLX:L.filter(l=>!LX[l.id]).map(l=>l.id),badA:all.filter(q=>q.a>=q.opts.length).length,exs:Object.keys(EXS).length};},lessons:()=>L.length,lq:id=>lessonById(id).quiz.map(q=>q.a),done:id=>lessonDone(lessonById(id)),due:()=>srsDue().length,posStats:()=>{const c=[0,0,0,0];L.forEach(l=>l.quiz.forEach((Q,i)=>{c[permFor(l.id+'_'+i+'#0',Q.opts.length).indexOf(Q.a)]++}));return c;}};
