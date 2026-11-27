/* ================= KURAL MOTORU + PUANLAMA (genel) ================= */
function evaluate(s){const p=computePlan(s),C=[];const add=(sev,title,pass,detail,ref)=>C.push({sev,title,pass,detail,ref});
  const parityOk=SC.legalFL.includes(p.fl);
  add('crit','Uçuş seviyesi yarım daire kuralına uygun',parityOk,parityOk?`FL${p.fl}: ${SC.dir==='E'?'doğu yönlü uçuş, tek':'batı yönlü uçuş, çift'} seviye.`:`FL${p.fl} seçildi. Rota ${Math.round(SC.track)}° (${SC.dir==='E'?'doğu':'batı'} yönlü); ${SC.dir==='E'?'tek':'çift'} seviyeler kullanılmalı.`,'SERA.5015 / ICAO Annex 2 App. 3');
  const cap=flCap();if(cap<999){const m=SC.mel.find(x=>x.eff&&x.eff.type==='flcap');add('crit','Seyir irtifası MEL kısıtına uygun',p.fl<=cap,p.fl<=cap?`FL${p.fl} ≤ FL${cap}.`:`FL${p.fl} seçildi. MEL ${m.ref} (O) prosedürü azami FL${cap} der.`,`MEL ${m.ref} (O) — ORO.MLR.105`);}
  if(SC.sigmet){const hit=sigHit(p.r,p.fl);if(hit){const ok=p.f.extra>=p.extraRef+300;
      add('warn',`Rota aktif SIGMET içinden geçiyor (${SC.sigmet.kind==='TS'?'EMBD TS':'SEV TURB FL'+SC.sigmet.base+'–'+SC.sigmet.top})`,ok,ok?'Sapma için ek extra fuel planlandı. Kabul edilebilir; ekip brifinginde vurgulanmalı.':
        (SC.sigmet.kind==='TS'?'Gömülü oraj: sapma neredeyse kesin. Başka bir rota seçmek ya da sapma için en az ~300 kg ek extra fuel planlamak gerekirdi.':'Şiddetli türbülans katmanının içindesin. Farklı bir seviye ya da rota seçmek veya sapma payı koymak gerekirdi.'),'GM1 CAT.OP.MPA.181 — meteorolojik koşullar');}
    else add('info','Rota/seviye SIGMET alanından kaçınıyor',true,`Rota ${p.r}, FL${p.fl}: ${SC.sigmet.fir} SIGMET alanına girmiyor.`,'SIGMET');}
  if(!s.alt)add('crit','Varış alternatı seçildi',false,'Alternat seçilmedi.','CAT.OP.MPA.182');
  else{const e=evalAlt(s.alt,p.eta);
    add('crit',`Alternat ${s.alt} — planlama minimaları`,e.wxOk,e.best?`Kullanılabilir en iyi yaklaşma: ${e.best.a.id} (Tip ${e.best.a.type}). Planlama minimaları: tavan ≥ ${e.best.pm.ceil} ft, görüş ≥ ${e.best.pm.vis} m. Pencere tahmini: ${wwText(e)} → ${e.wxOk?'UYGUN':'UYGUN DEĞİL'}.${wwIgnText(e)}`:'Kullanılabilir yaklaşma yok (NOTAM veya rüzgâr).','AMC6 CAT.OP.MPA.182 Tablo 2');
    add('crit',`Alternat ${s.alt} — ekip/havalimanı yetkisi`,e.crewOk,e.crewOk?`${s.alt} şirket kategorisi ${SC.apts[s.alt].cat}; ekip yetkili.`:`Şirket havalimanı kategorisi ${SC.apts[s.alt].cat}: ekibin bu meydan için yetkisi yok (Ops Manual Part C).`,'ORO.FC.105');
    const dc=destCheck(p.eta);
    add(dc.need2?'info':'info',`Varış ${SC.dest} — planlama minimaları`,true,dc.need2?`Varışta en iyi kullanılabilir yaklaşma ${dc.req?dc.req.id:'yok'} (RVR/VIS ≥ ${dc.req?dc.req.vis:'—'} m). Pencere tahmini ${ceilTxt(dc.ww.ceil)} / ${visTxt(dc.ww.vis)} → minimaların altında: iki varış alternatı gerekir.`:`Varış tahmini, kullanılabilir yaklaşmanın minimalarının üzerinde; bir alternat yeterli.`,'CAT.OP.MPA.185');
    if(dc.need2){const ok2=!!(s.alt2&&s.alt2!==s.alt);add('crit','İkinci varış alternatı seçildi',ok2,ok2?`İkinci alternat: ${s.alt2}. Alternate fuel, daha uzak olan alternata göre hesaplandı (${p.f.alt} kg).`:'Varış planlama minimalarının altında; iki varış alternatı seçilmeli.','CAT.OP.MPA.182 / AMC1 CAT.OP.MPA.181');
      if(ok2){const e2=evalAlt(s.alt2,p.eta);add('crit',`Alternat ${s.alt2} — planlama minimaları`,e2.wxOk,e2.best?`${e2.best.a.id}: ${e2.best.pm.ceil} ft / ${e2.best.pm.vis} m. Pencere: ${wwText(e2)} → ${e2.wxOk?'UYGUN':'UYGUN DEĞİL'}.`:'Kullanılabilir yaklaşma yok.','AMC6 CAT.OP.MPA.182 Tablo 2');
        add('crit',`Alternat ${s.alt2} — ekip/havalimanı yetkisi`,e2.crewOk,e2.crewOk?'Ekip yetkili.':`Kategori ${SC.apts[s.alt2].cat}: ekip yetkili değil.`,'ORO.FC.105');}}
    else if(s.alt2&&s.alt2!==s.alt)add('info','Gereksiz ikinci alternat',true,`Varış minimaları karşılanıyor; ikinci alternat gerekmiyordu. Alternate fuel daha uzak olana göre hesaplanıyorsa gereksiz yakıt taşınır.`,'Maliyet');
    const nb=SC.alts.map(k=>evalAlt(k,p.eta)).filter(x=>x.ok).sort((a,b)=>a.fuel-b.fuel)[0];
    if(e.ok&&nb&&nb.icao!==s.alt)add('info','Alternat maliyeti',true,`${s.alt} uygun ama ${nb.icao} daha yakın: alternat yakıtı ${e.fuel} kg (${nb.icao}: ${nb.fuel} kg). Her kilo, uçuş boyunca taşınır.`,'Maliyet');}
  const toActual=p.block-p.taxiReq,toReq=p.t.trip+p.contReq+p.f.alt+p.frfReq;
  if(toActual<toReq-10)add('crit','Kalkışta asgari yakıt sağlanıyor',false,`Taksi gerçekte ${SC.taxiExpMin} dk (${p.taxiReq} kg) sürecek. Planlanan taxi ${p.f.taxi} kg. Kalkışta kalan ${toActual} kg < gereken ${toReq} kg.`,'CAT.OP.MPA.181 / GM1 (yerel koşullar)');
  else add('warn','Taxi fuel yerel koşullara göre',p.f.taxi>=p.taxiReq-5,p.f.taxi>=p.taxiReq-5?`${p.f.taxi} kg ≥ ${p.taxiReq} kg (${SC.taxiExpMin} dk × ${AC.TAXI_RATE} kg/dk).`:`Planlanan ${p.f.taxi} kg; beklenen taksi ${SC.taxiExpMin} dk → ${p.taxiReq} kg.`,'GM1 CAT.OP.MPA.181 — local conditions');
  add('crit','Contingency fuel',p.f.cont>=p.contReq-5,`Gereken: max(%5 × trip = ${Math.round(0.05*p.t.trip)} kg, 5 dk bekleme = ${Math.round(holdFF(p.lw)*5/60)} kg) = ${p.contReq} kg. Planlanan: ${p.f.cont} kg.`,'AMC1 CAT.OP.MPA.181');
  add('crit','Final reserve fuel (30 dk)',p.f.frf>=p.frfReq-15,`Gereken: alternatta 1500 ft'te 30 dk bekleme, varış kütlesi ≈ ZFW + FRF = ${Math.round((p.zfw+p.frfReq)/100)/10} t → ${p.frfReq} kg. Planlanan: ${p.f.frf} kg.`,'CAT.OP.MPA.181(c)(5)');
  if(SC.holdExpMin)add('warn','Öngörülen gecikme için extra fuel',p.f.extra>=0.8*p.extraRef,`${SC.dest}'de ${SC.holdExpMin} dk'ya kadar bekleme → ≈ ${p.extraRef} kg. Planlanan extra: ${p.f.extra} kg.`,'AMC1 CAT.OP.MPA.181 — extra fuel');
  else if(p.f.extra>300)add('info','Gerekçesiz extra fuel',true,`Öngörülen bir gecikme yok; ${p.f.extra} kg extra, taşıma maliyeti doğurur.`,'Maliyet');
  add('crit','ZFW ≤ MZFW',p.zfw<=AC.MZFW,`ZFW ${p.zfw} kg / MZFW ${AC.MZFW} kg.`,'AFM — yapısal limit');
  add('crit','TOW ≤ MTOW',p.tow<=AC.MTOW,`TOW ${p.tow} kg / MTOW ${AC.MTOW} kg.`,'AFM — yapısal limit');
  add('crit','LW ≤ MLW',p.lw<=AC.MLW,`LW ${p.lw} kg / MLW ${AC.MLW} kg.${p.lw>AC.MLW?' Yük eklerken rezerv yakıtların da arttığını hesaba kat; inişte kalan yakıt LW\'nin parçasıdır.':''}`,'AFM — yapısal limit');
  const fc=fuelCap();add('crit','Kullanılabilir yakıt kapasitesi',p.block<=fc,`Block ${p.block} kg / kapasite ${fc} kg${fc<AC.MAXFUEL?' (MEL ile sınırlı)':''}.`,fc<AC.MAXFUEL?'MEL 28-22-01 (O)':'AFM');
  const N=s.notam||{},missed=SC.notams.filter(n=>n.rel&&N[n.id]!=='y'),fp=SC.notams.filter(n=>!n.rel&&N[n.id]==='y');
  add('warn','Kritik NOTAM\'lar tespit edildi',missed.length===0,missed.length?`Gözden kaçan: ${missed.map(n=>n.id+' ('+n.loc+')').join(', ')}.`:'Planı etkileyen NOTAM\'ların hepsi işaretlendi.','Durum farkındalığı');
  if(fp.length)add('info','Gereksiz yere "etkiler" işaretlenen NOTAM',true,fp.map(n=>n.id+': '+n.why).join(' '),'NOTAM filtreleme');
  if(SC.ops&&SC.ops.kind==='ctot'&&s.opsC&&s.opsC.k==='re'&&p.r!==SC.ops.rr)add('warn','Slot için dosyalanan rota korunuyor',false,`Slot iyileştirmesi Rota ${SC.ops.rr} ile alındı ama planda Rota ${p.r} seçili. Rota değişirse yeni ATC uçuş planı gerekir ve slot yeniden hesaplanır.`,'ATFCM / IFPS');
  if(p.f.tank>0)add('info','Tankering yakıtı',true,`${p.f.tank} kg tankering yakıtı planlandı. Tahmini net etki: ${Math.round(p.f.tank*((SC.pDest||SC.fuelPrice)-SC.fuelPrice))} USD fiyat farkı, taşıma maliyeti verimlilik hesabında.`,'Maliyet');
  add('info','Ek posta kararı',true,`Kabul edilen: ${num(s.cargoExtra)||0} kg / teklif ${SC.mailOffer} kg. Mevcut planla kalan underload: ${Math.round(p.underload)} kg (sınırlayan: ${p.limitBy}).`,'Load control');
  return {C,p};}
function refState(){let best=null;
  Object.keys(SC.routes).forEach(r=>SC.legalFL.filter(f=>f<=flCap()).forEach(fl=>{if(sigHit(r,fl))return;const t=computeTrip(r,fl,72000);if(!best||t.trip<best.t)best={r,fl,t:t.trip};}));
  if(!best){const fl=SC.legalFL.filter(f=>f<=flCap())[0];best={r:'A',fl};}
  if(SC.ops&&SC.ops.refRoute&&!sigHit(SC.ops.refRoute,best.fl))best.r=SC.ops.refRoute;
  const s={route:best.r,fl:best.fl,alt:null,cargoExtra:0,fuel:{},notam:{},quiz:{},help:[],lmcKg:(S&&S.lmcKg)||0};
  const eta=computePlan(s,true).eta;const okA=SC.alts.map(k=>evalAlt(k,eta)).filter(e=>e.ok).sort((a,b)=>a.fuel-b.fuel);s.alt=okA[0]?.icao||SC.alts[0];if(destCheck(eta).need2&&okA[1])s.alt2=okA[1].icao;
  let p=computePlan(s,true);s.fuel={taxi:p.taxiReq,cont:p.contReq,frf:p.frfReq,extra:p.extraRef+(sigHit(s.route,s.fl)?300:0),disc:0};
  for(let i=0;i<4;i++){p=computePlan(s);const cap=p.underload;
    s.cargoExtra=Math.max(0,Math.min(SC.mailOffer,Math.floor((num(s.cargoExtra)||0)+cap)));p=computePlan(s);s.fuel={taxi:p.taxiReq,cont:p.contReq,frf:p.frfReq,extra:p.extraRef,disc:0};}
  return s;}
function costOf(s){const p=computePlan(s);const land=p.lw-p.zfw,h=p.t.min/60;const dl=(s.delay||0)*90;
  const fuel=(p.t.trip+p.taxiReq+land*SC.carryPct*h)*SC.fuelPrice,rev=(num(s.cargoExtra)||0)*SC.mailRevenue;const sav=(p.f.tank||0)*((SC.pDest||SC.fuelPrice)-SC.fuelPrice);return {fuel,rev,dl,sav,net:fuel+dl-rev-sav,p};}
function score(s){const {C,p}=evaluate(s);const crit=C.filter(c=>c.sev==='crit'&&!c.pass).length,warn=C.filter(c=>c.sev==='warn'&&!c.pass).length;
  const safety=Math.max(0,100-25*crit-15*(s.rejects||0)-8*warn);const rs=refState(),cu=costOf(s),cr=costOf(rs),diff=cu.net-cr.net;const valid=crit===0;
  const eff=valid?Math.round(Math.max(0,Math.min(100,100-Math.max(0,diff)/12))):0;
  let qc=0;['mel','q1','q2','q3'].forEach(k=>{if(SC.quiz[k]&&s.quiz[k]===SC.quiz[k].a)qc++;});
  const N=s.notam||{},nc=SC.notams.filter(n=>N[n.id]&&((N[n.id]==='y')===n.rel)).length;
  const know=Math.round(Math.max(0,Math.min(100,qc/4*60+nc/SC.notams.length*40-8*s.help.length)));
  return {C,p,crit,warn,safety,eff,know,diff:Math.round(diff),cu,cr,rs,qc,nc,valid};}
