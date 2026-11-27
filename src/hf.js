/* ================= İNSAN FAKTÖRLERİ: bilişsel tuzaklar + TEM (tehdit ve hata yönetimi) debriefi =================
   Not: hfInit, ui.js yüklenirken (buildSC) çağrılır. Bu dosyanın üst düzey const/let'lerine dokunmamalı (TDZ). */
function hfInit(X){if(!X||X.kind==='tutorial'||X.hf!==undefined)return X;X.hf=null;
 const r=rng((X.seed||1)*11+303);if(r()<0.22)return X;
 const eta=X.refEta||refEta(X),C=[];
 const ev=X.alts.map(k=>evalAltSC(X,k,eta));const bad=ev.filter(e=>!e.wxOk&&e.crewOk&&e.best);
 if(bad.length&&ev.some(e=>e.ok))C.push({k:'alt',icao:bad[0].icao});
 if(X.holdExpMin>0)C.push({k:'press'});
 const p=computePlanSC(X,{route:X.def.route,fl:X.def.fl,alt:X.def.alt||X.alts[0],fuel:{},cargoExtra:0},true);
 const errs=[];if(Math.round(Math.max(0.03*p.t.trip,holdFF(p.lw)*5/60))<p.contReq-20)errs.push('cont3');if(X.holdExpMin>0)errs.push('extra0');errs.push('zfw');
 C.push({k:'auto',err:errs[Math.floor(r()*errs.length)],dz:2400+Math.floor(r()*12)*100});
 C.push({k:'lmc',n:9+Math.floor(r()*8)});
 X.hf=C[Math.floor(r()*C.length)];return X;}
function hfSys(){const h=SC.hf;if(S.hfA)return S.hfA;const p=computePlan(Object.assign({},S,{fuel:{}}));
 const v={taxi:p.taxiReq,cont:p.contReq,frf:p.frfReq,extra:p.extraRef},zs=p.zfw-h.dz;
 if(h.err==='cont3')v.cont=Math.round(Math.max(0.03*p.t.trip,holdFF(p.lw)*5/60));
 if(h.err==='extra0')v.extra=0;
 if(h.err==='zfw'){let f=1000;for(let k=0;k<5;k++)f=0.5*holdFF(zs+f);v.frf=Math.round(f);}
 return {v,err:h.err,zfw:p.zfw,zs};}
const HF_FIELD={cont3:'cont',extra0:'extra',zfw:'frf'};
function hfCard(step){const h=SC&&SC.hf;if(!h||!S)return '';
 if(h.k==='alt'&&step===5)return `<div class="card hfc"><div class="wxhead"><b>OCC mesajı</b><span>Vardiya amiri</span></div><div class="slip mono">OFP ŞABLONU ${SC.base}-${SC.dest} · STD ALTN ${h.icao} · ŞABLON HAZIR</div><p style="margin:8px 0 0">"Bu hatta alternat hep ${h.icao}, şablon da ona göre hazır. Vardiya çok yoğun, hızlıca kapatalım."</p></div>`;
 if(h.k==='press'&&step===6)return `<div class="card hfc"><div class="wxhead"><b>OCC mesajı</b><span>Vardiya amiri</span></div><p style="margin:0">"Bu ay yakıt hedefinin üzerindeyiz. ${SC.dest} seferine extra koymayalım; dün aynı seferde hiç bekleme olmadı."</p></div>`;
 if(h.k==='auto'&&step===6){const s=hfSys(),v=s.v;
  return `<div class="card hfc sys"><div class="wxhead"><b>Planlama sistemi önerisi</b><span>FPS · otomatik hesap</span>${S.hfA?'<span class="pill p-info">FORMA AKTARILDI</span>':''}</div>
  <div class="slip mono">FUEL POLICY: ${s.err==='cont3'?'CONT 3PCT/ERA':'CONT 5PCT/5MIN'} · ERA: NIL<br>ZFW ${fmt(s.err==='zfw'?s.zs:s.zfw)}${s.err==='zfw'?' (EZFW BOOKING)':''} · ARR DLY ${s.err==='extra0'?'NIL':SC.holdExpMin?SC.holdExpMin+' MIN':'NIL'}<br>TAXI ${v.taxi} · CONT ${v.cont} · FRF ${v.frf} · EXTRA ${v.extra}</div>
  ${S.hfA?'<p class="note" style="margin:8px 0 0">Değerler aşağıdaki forma aktarıldı.</p>':`<p class="note" style="margin:8px 0">Sistem bu uçuşun yakıt bileşenlerini hesapladı. İstersen değerleri forma aktarabilirsin.</p><button class="btn" data-act="hfapply">Öneriyi forma aktar</button>`}</div>`;}
 if(h.k==='lmc'&&step===8&&S.lmcKg)return `<div class="card hfc"><div class="wxhead"><b>Son dakika değişikliği</b><span>Yer hizmetleri</span></div><div class="slip mono">LMC ${SC.flight} · +${h.n} PAX · +${fmt(S.lmcKg)} KG · LOADSHEET REVİZE</div></div>`;
 return '';}
function hfApply(){if(!SC.hf||SC.hf.k!=='auto'||S.released)return;const s=hfSys();S.hfA=s;Object.assign(S.fuel,{taxi:s.v.taxi,cont:s.v.cont,frf:s.v.frf,extra:s.v.extra});FX.click();save();render();}
function hfLmcDue(){const h=SC&&SC.hf;return !!(h&&h.k==='lmc'&&S&&!S.lmcKg&&!S.released&&STEPS[6].done(S)&&STEPS[7].done(S));}
function hfLmc(){const h=SC.hf;S.lmcKg=h.n*96;S.lmcChk=false;save();
 modal(`<h2 id="mt">Telefon · Yer hizmetleri</h2><p>"${SC.flight} için son dakika değişikliği: iptal edilen bir seferden <b>${h.n} transfer yolcu</b> bu uçuşa alındı. Bagajlarıyla birlikte yaklaşık <b>+${fmt(S.lmcKg)} kg</b>. Yükleme talimatı güncellendi."</p><div class="slip mono">LMC ${SC.flight} · +${h.n} PAX · +${fmt(S.lmcKg)} KG</div>`);}
function hfGate(){if(SC.hf&&SC.hf.k==='lmc'&&!S.lmcKg&&!S.released){hfLmc();return true;}return false;}
function hfRecord(){const h=SC.hf;if(!h||S.hfR)return;const p=computePlan(S);let res='caught';
 if(h.k==='alt')res=(S.alt===h.icao||S.alt2===h.icao)?'fell':'caught';
 if(h.k==='press')res=p.f.extra<0.8*p.extraRef?'fell':'caught';
 if(h.k==='auto'){if(!S.hfA)res='skip';else{const f=HF_FIELD[h.err],bad=f==='cont'?p.f.cont<p.contReq-5:f==='frf'?p.f.frf<p.frfReq-15:p.f.extra<0.8*p.extraRef;res=bad?'fell':'caught';}}
 if(h.k==='lmc')res=S.lmcChk?'caught':'fell';
 S.hfR={res,t:Date.now()};save();}
const HFI={
 alt:{n:'Rutin ve çapalama etkisi',psy:'p4',ref:'Tversky & Kahneman (1974) · Reason (1990), “güçlü ama yanlış” alışkanlık',
  fell:h=>`Şablondaki rutin alternat ${h.icao}, bugün ETA penceresinde planlama minimalarının altındaydı ve seçildi.`,
  caught:h=>`Şablonun önerdiği ${h.icao}'yu bugünkü hava ile kontrol ettin ve başka bir alternat seçtin.`,
  why:'Daha önce yüzlerce kez doğru olan bir seçenek, bugünkü veriyle kontrol edilmeden kabul edilmeye yatkındır. Şablon ve alışkanlık bir başlangıç noktasıdır; karar bugünkü TAF\'a dayanır. Zaman baskısı (“hızlıca kapatalım”) bu eğilimi güçlendirir.'},
 press:{n:'Üretim baskısı ve sosyal etki',psy:'p4',ref:'Reason (1997), örgütsel kazalar ve örtük koşullar · ICAO Doc 9859 (SMS)',
  fell:()=>{const p=computePlan(S);return `OCC'nin "extra koymayalım" mesajından sonra ${SC.dest}'deki öngörülen ${SC.holdExpMin} dk bekleme için gereken extra (≈ ${fmt(p.extraRef)} kg) planlanmadı.`;},
  caught:()=>'Maliyet mesajına rağmen beklenen gecikme için gereken extra yakıtı planladın. Maliyet hedefi, yazılı bir gerekliliğin önüne geçmedi.',
  why:'Maliyet ve dakiklik hedefleri meşrudur. Ama bir gereklilikle (NOTAM\'daki beklenen gecikme) çeliştiğinde gerekliliğe dayanılır ve gerekçe açıkça iletilir: "Varışta 20 dk bekleme NOTAM\'ı var, extra bu yüzden." Kurumsal baskı, kazaların arka planındaki örtük koşullardandır.'},
 auto:{n:'Otomasyon yanlılığı',psy:'p5',ref:'Mosier & Skitka (1996) · Parasuraman & Manzey (2010)',
  fell:h=>({cont3:'Sistem contingency\'yi, atanmış bir ERA alternatı olmadığı halde %3 politikasıyla hesaplamıştı. Değer kontrol edilmeden kullanıldı.',extra0:'Sistem varış gecikmesi verisini almamıştı (ARR DLY NIL) ve extra\'yı 0 önerdi. NOTAM\'daki beklenen bekleme hesaba katılmadı.',zfw:'Sistem final reserve\'i güncel olmayan rezervasyon ZFW\'siyle (EZFW) hesaplamıştı. Gerçek ZFW daha yüksekti ve final reserve yetersiz kaldı.'})[h.err],
  caught:h=>`Sistem önerisini kullandın ama hatalı kalemi (${({cont3:'contingency',extra0:'extra',zfw:'final reserve'})[h.err]}) fark edip düzelttin.`,
  skip:()=>'Sistem önerisini kullanmadın; değerleri kendin hesapladın. Gerçek operasyonda sistem her zaman kullanılır; asıl beceri, sonucunu girdileriyle (politika, ZFW, gecikme verisi) kontrol etmektir.',
  why:'Otomatik bir sistemin önerisi, aksini gösteren bilgi elde olsa bile doğru kabul edilmeye yatkındır. Sistem yalnızca kendisine verilen girdiler kadar doğrudur; kontrol, çıktıdan önce girdilere bakarak yapılır.'},
 lmc:{n:'Kesinti ve ileriye dönük bellek',psy:'p1',ref:'Dismukes, Berman & Loukopoulos (2007) · Loukopoulos, Dismukes & Barshi (2009)',
  fell:h=>`Son dakika değişikliğinden (+${h.n} yolcu, +${fmt(h.n*96)} kg) sonra ağırlık ve yakıt adımlarına dönülmeden plan sunuldu.`,
  caught:()=>'Son dakika değişikliğinden sonra ağırlık ve yakıt adımlarına dönüp zinciri yeniden kontrol ettin.',
  why:'Bir iş kesildiğinde, kaldığın yere dönmek ve değişikliğin etkilediği her şeyi yeniden yapmak gerekir. ZFW değişince trip, contingency, final reserve ve bütün ağırlık limitleri değişir. Kesintiler, prosedür adımı atlamanın en sık nedenlerindendir.'},
 pcb:{n:'Plan devam yanlılığı',psy:'p4',ref:'Orasanu, Martin & Davison (2001) · Berman & Dismukes (2006)',
  fell:()=>'Varışta sis ilk göründüğünde planı güncellemek yerine bekledin; ilk karar fırsatı kaçtı.',caught:()=>'Sis ilk göründüğünde erken davrandın ve planı güncelledin.',
  why:'Hedefe yaklaştıkça mevcut plandan vazgeçmek zorlaşır. Koşullar yavaş kötüleştiğinde her yeni bilgi "biraz daha kötü" diye kabul edilir. Önceden belirlenmiş karar noktaları ve tetikleyiciler bu eğilimi kırar.'},
 lat:{n:'Stres altında karar süresi',psy:'p4',ref:'Klein (1998), tanıma temelli karar (RPD) · T-DODAR',
  fell:()=>`Acil durumda ilk öneriyi ${Math.round(S.ff.lat.em)} saniyede sundun. Bu uçuşta her dakika önemliydi.`,caught:()=>`Acil durumda ilk öneriyi ${Math.round(S.ff.lat.em)} saniyede sundun.`,
  why:'Akut stres dikkati daraltır ve seçenek değerlendirmeyi yavaşlatır. Yapılandırılmış bir karar şablonu (T-DODAR: zaman, teşhis, seçenekler, karar, uygulama, gözden geçirme) ve önceden düşünülmüş seçenekler süreyi kısaltır.'}};
function hfObs(){const O=[],h=SC.hf;
 if(h&&S.hfR)O.push({k:h.k,res:S.hfR.res,h});
 if(S.ff&&S.ff.end&&SC.iro){if(IT()==='lvp'&&S.ff.d&&S.ff.d.d1){const o=D1().find(x=>x.k===S.ff.d.d1);if(o)O.push({k:'pcb',res:o.p>=20?'caught':'fell',h:{}});}
  else if(IT()!=='lvp'&&S.ff.lat&&S.ff.lat.em!=null)O.push({k:'lat',res:S.ff.lat.em<=90?'caught':'fell',h:{}});}
 return O;}
function hfHTML(){const O=hfObs();if(!O.length)return '';const L={fell:['p-bad','TUZAĞA DÜŞTÜN'],caught:['p-ok','FARK ETTİN'],skip:['p-info','DEVREYE GİRMEDİ']};
 return `<h2>İnsan faktörleri</h2><div class="card"><p class="note" style="margin:0 0 8px">Bu görevde, gerçek operasyonda insanı yanıltan bir durum vardı. Hesap puanından ayrı olarak, kararını nasıl etkilediği burada.</p>${O.map(o=>{const I=HFI[o.k];
  return `<div class="chkrow"><span class="pill ${L[o.res][0]}">${L[o.res][1]}</span><div><b>${I.n}</b><p>${I[o.res](o.h)}</p><p>${I.why}</p><span class="ref">${I.ref}</span> <button class="btn sm" data-act="hfpsy" data-id="${I.psy}">İlgili yazı: ${PSY.find(x=>x.id===I.psy).t}</button></div></div>`;}).join('')}</div>`;}
/* ---------- TEM ---------- */
function temData(){const r=score(S),p=r.p,fails=r.C.filter(c=>!c.pass&&c.sev!=='info').map(c=>c.title),rej=S.rejAll||[];
 const st=pre=>{const m=t=>pre.some(x=>t.indexOf(x)===0);return fails.some(m)?'no':rej.some(m)?'late':'ok';};
 const T=[],E=[],U=[];const fs=S.ff&&S.ff.end?ffScore():null;
 SC.mel.filter(m=>m.eff).forEach(m=>{const k=m.eff.type==='flcap'?['Seyir irtifası MEL']:m.eff.type==='fuelcap'?['Kullanılabilir yakıt kapasitesi']:null;if(k)T.push({t:`MEL ${m.ref} · ${m.item}`,d:m.eff.type==='flcap'?`Azami FL${m.eff.fl}`:`Yakıt kapasitesi ${fmt(m.eff.kg)} kg`,s:st(k)});});
 const dc=destCheck(p.eta);if(dc.need2)T.push({t:`${SC.dest}: varış tahmini minimaların altında`,d:'İki varış alternatı gerekir',s:st(['İkinci varış alternatı','Alternat '])});
 const bad=SC.alts.filter(k=>!evalAlt(k,p.eta).ok);if(bad.length)T.push({t:'Uygun olmayan alternat seçenekleri',d:bad.join(', '),s:st(['Alternat ','Varış alternatı'])});
 if(SC.holdExpMin)T.push({t:`${SC.dest}: öngörülen bekleme`,d:`${SC.holdExpMin} dk`,s:st(['Öngörülen gecikme'])});
 if(SC.sigmet)T.push({t:`SIGMET · ${SC.sigmet.kind==='TS'?'gömülü oraj':'şiddetli türbülans'}`,d:SC.sigmet.fir+' FIR',s:st(['Rota aktif SIGMET'])});
 if(SC.taxiExpMin*AC.TAXI_RATE>AC.TAXI_STD)T.push({t:`${SC.base}: uzun taksi`,d:`${SC.taxiExpMin} dk`,s:st(['Kalkışta asgari yakıt','Taxi fuel'])});
 const nr=SC.notams.filter(n=>n.rel).length;if(nr)T.push({t:'Planı etkileyen NOTAM\'lar',d:`${nr} adet, ${SC.notams.length} NOTAM arasında`,s:st(["Kritik NOTAM"])});
 if(SC.ops){const o=opsScore();T.push({t:OPSN[SC.ops.kind],d:S.opsC?esc(S.opsC.t):'Karar yok',s:o==null?'pend':o>=80?'ok':o>=40?'late':'no'});}
 if(S.capt){const c=captScore();T.push({t:'Kaptanın ek yakıt talebi',d:`"${S.capt.say}"`,s:c>=80?'ok':c>=40?'late':'no'});}
 if(SC.hf&&S.hfR){const n={alt:'OCC: rutin alternat şablonu',press:'OCC: maliyet baskısı',auto:'Planlama sistemi hatası',lmc:'Son dakika yük değişikliği'}[SC.hf.k];T.push({t:n,d:HFI[SC.hf.k].n,s:S.hfR.res==='fell'?(S.rejects?'late':'no'):'ok'});}
 if(SC.iro&&S.released){const n={lvp:`${SC.dest}: beklenmeyen sis`,medical:'Kabinde tıbbi acil durum',press:'Kabin basınç kaybı'}[IT()];T.push({t:n,d:'Uçuş sırasında',s:fs?(fs.total>=fs.max*0.8?'ok':fs.total>=fs.max*0.5?'late':'no'):'pend'});}
 [...new Set(rej)].forEach(t=>E.push({t,d:'Kaptan reddiyle yakalandı',s:'late'}));
 r.C.filter(c=>!c.pass&&c.sev==='warn').forEach(c=>E.push({t:c.title,d:'Plana yansıdı, fark edilmedi',s:'no'}));
 if(SC.hf&&S.hfR&&S.hfR.res==='fell')E.push({t:HFI[SC.hf.k].n,d:'Bilişsel tuzak',s:rej.length?'late':'no'});
 if(S.delay)E.push({t:'Zaman yönetimi',d:`OFP son saatten ${S.delay} dk geç`,s:'no'});
 if(fs)fs.I.filter(x=>x.p<x.max*0.5).forEach(x=>E.push({t:'Uçuş içi: '+x.t,d:x.c,s:'no'}));
 if(S.rejects)U.push({t:'Yasal olmayan plan kaptana sunuldu',d:`${S.rejects} kez · kaptan son savunma hattı oldu`,s:'late'});
 if(S.delay)U.push({t:'Rötarlı kalkış',d:`+${S.delay} dk`,s:'no'});
 if(fs){const o=ffOutcome();if(o){if(o.status!=='NORMAL')U.push({t:`Uçuş sonucu: ${o.status}`,d:`${o.land} · iniş yakıtı ${fmt(o.landFuel)} kg`,s:'no'});else if(S.P&&o.landFuel<S.P.f.frf)U.push({t:'İnişte yakıt final reserve altında',d:`${fmt(o.landFuel)} kg`,s:'no'});}}
 return {T,E,U};}
function trSfx(n){if(n===10)return "'u";if(n===20)return "'si";return ["'ı","'i","'si","'ü","'ü","'i","'sı","'si","'i","'u"][n%10];}
function temHTML(){const {T,E,U}=temData(),P={ok:['p-ok','YÖNETİLDİ'],late:['p-warn','GEÇ / KAPTAN'],no:['p-bad','YÖNETİLEMEDİ'],pend:['p-info','BEKLİYOR']};
 const col=(h,A,empty)=>`<div class="temcol"><h3>${h} <span class="note">${A.length}</span></h3>${A.length?A.map(x=>`<div class="temit"><span class="pill ${P[x.s][0]}">${P[x.s][1]}</span><b>${x.t}</b><small>${x.d}</small></div>`).join(''):`<p class="note">${empty}</p>`}</div>`;
 const ok=T.filter(x=>x.s==='ok').length;
 return `<h2>Tehdit ve hata yönetimi (TEM)</h2><div class="card"><p class="note" style="margin:0 0 10px"><b>Tehdit</b>: senin dışında gelen ve hata olasılığını artıran durum. <b>Hata</b>: senin eylemin ya da eylemsizliğin. <b>İstenmeyen durum</b>: hatanın emniyet marjını daralttığı an. Bu görevde ${T.length} tehdidin ${ok}${trSfx(ok)} sorunsuz yönetildi.</p>
 <div class="tem">${col('Tehditler',T,'Belirgin tehdit yok.')}${col('Hatalar',E,'Kayda geçen hata yok.')}${col('İstenmeyen durumlar',U,'İstenmeyen durum oluşmadı.')}</div><span class="ref">ICAO Doc 9803 (LOSA) · Helmreich, Klinect & Wilhelm (1999), TEM modeli</span></div>`;}
/* ---------- bağlantılar ---------- */
[5,6,8].forEach(i=>{const f=R[i];R[i]=()=>{const h=f();
 if(i===8&&hfLmcDue())setTimeout(()=>{if(hfLmcDue()&&S.step===8)hfLmc();},450);
 const c=hfCard(i);if(!c)return h;const j=h.indexOf('</p>');return j<0?c+h:h.slice(0,j+4)+c+h.slice(j+4);};});
[6,7].forEach(i=>{const f=R[i];R[i]=()=>{if(S&&S.lmcKg&&!S.lmcChk&&!S.released){S.lmcChk=true;save();}return f();};});
{const f=R[10];R[10]=()=>{const h=f();if(!S.released)return h;const j=h.indexOf('<h2>Karar süreleri');const add=temHTML()+hfHTML();return j<0?h+add:h.slice(0,j)+add+h.slice(j);};}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;
 if(a==='hfapply'){e.stopPropagation();hfApply();}
 else if(a==='hfpsy'){e.stopPropagation();PR.psy=b.dataset.id;PR.mode='psy';FX.click();save();render();window.scrollTo({top:0});}},true);
render();
