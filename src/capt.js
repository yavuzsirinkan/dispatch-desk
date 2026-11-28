/* ================= İNSAN FAKTÖRLERİ 2: kaptanla görüş ayrılığı (DRM) ve ACARS mesajlaşması =================
   Dispeçer havayolu adına ekonomik ve dakik planı, kaptan uçağın emniyetle yürütülmesini savunur.
   Bu modül bu doğal gerilimi iki yerde işler: plan sunulurken (görüş ayrılığı) ve uçuşta (ACARS talepleri).
   Not: cdInit, ui.js yüklenirken (buildSC) çağrılır. Bu dosyanın üst düzey const/let'lerine dokunmamalı (TDZ). */
function cdInit(X){if(!X||X.kind==='tutorial'||X.cd!==undefined)return X;const r=rng((X.seed||1)*17+211);
 X.ac={pax:14+Math.floor(r()*30),mct:35+Math.floor(r()*4)*5};X.cd=null;
 if(r()<0.5){const u=r();X.cd={k:u<0.4?'fuel':u<0.7?'alt':'unsafe',v:r()};}
 return X;}
/* ---------- yardımcılar ---------- */
function cdMarg(e){if(!e||!e.best)return -1;return Math.min(e.ww.ceil-e.best.pm.ceil,(e.ww.vis-e.best.pm.vis)/5);}
function cdClone(){return Object.assign({},S,{fuel:Object.assign({},S.fuel)});}
function cdFit(s){let p=computePlan(s);const ov=q=>Math.max(q.lw-AC.MLW,q.tow-AC.MTOW,q.block-fuelCap());let over=ov(p),off=0,cut=0;if(over<=0)return {off,cut};
 const before=num(s.cargoExtra)||0;if(before>0){off=Math.min(before,Math.ceil((over+20)/10)*10);s.cargoExtra=before-off;p=computePlan(s);over=ov(p);}
 if(over>0){cut=Math.min(num(s.fuel.disc)||0,Math.ceil((over+10)/10)*10);s.fuel.disc=(num(s.fuel.disc)||0)-cut;}
 return {off,cut};}
function cdThreats(p){const T=[];
 if(SC.sigmet&&sigHit(p.r,p.fl))T.push(`Rota ${SC.sigmet.fir} FIR'daki SIGMET alanından (${SC.sigmet.kind==='TS'?'gömülü oraj':'şiddetli türbülans'}) geçiyor`);
 if(SC.holdExpMin>0)T.push(`${SC.dest}'de ${SC.holdExpMin} dk bekleme bekleniyor`);
 const dc=destCheck(p.eta);if(dc.ww.src&&dc.ww.src.length)T.push(`${SC.dest} TAF'ında ETA penceresine giren ${dc.ww.src.map(g=>g.t).join(', ')} grubu var`);
 if(S.alt){const e=evalAlt(S.alt,p.eta);if(e.ok&&cdMarg(e)<300)T.push(`Alternat ${S.alt}'in pencere tahmini minimaya yakın (${wwText(e)})`);}
 return T;}
function cdOrder(a){const r=rng((SC.seed||1)*19+3);const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;}
const CDN={fuel:'Ek yakıt talebi',alt:'Alternat tercihi',unsafe:'Yasal sınırın dışında talep'};
/* ---------- senaryoyu plana göre kur (sunum anında) ---------- */
function cdBuild(){const X=SC&&SC.cd;if(!X)return null;const p=computePlan(S),h=Math.max(1,p.t.min/60),FP=SC.fuelPrice,MR=SC.mailRevenue,thr=cdThreats(p);let k=X.k;
 const carry=kg=>Math.round(kg*SC.carryPct*h),usd=v=>fmt(Math.round(v))+' USD';const Q={k,thr};
 if(k==='alt'){const cur=evalAlt(S.alt,p.eta);const c=SC.alts.filter(a=>a!==S.alt&&a!==S.alt2).map(a=>evalAlt(a,p.eta)).filter(e=>e.ok&&cdMarg(e)>cdMarg(cur)+150).sort((a,b)=>cdMarg(b)-cdMarg(a))[0];
  let fit=null;if(c){const s2=cdClone();s2.alt=c.icao;fit=cdFit(s2);if(evaluate(s2).C.some(x=>x.sev==='crit'&&!x.pass))fit=null;}
  if(!c||!fit)k='fuel';
  else{const j=cdMarg(cur)<300,df=Math.max(0,c.fuel-cur.fuel);Object.assign(Q,{k,j,to:c.icao,from:S.alt,df,
   say:j?`${S.alt}'in pencere tahmini minimaya çok yakın: ${wwText(cur)}. ${c.icao}'te marj çok daha geniş. Alternatı ${c.icao} yapalım.`:`${S.alt} uygun, biliyorum. Ama ${c.icao}'in yaklaşmaları ve havası daha sağlam, içim daha rahat eder. Alternatı ${c.icao} yapalım.`,
   air:[`Alternate fuel +${fmt(df)} kg (${S.alt} ${fmt(cur.fuel)} → ${c.icao} ${fmt(c.fuel)} kg)`,`Fazla yakıtı taşımanın bedeli ≈ ${fmt(carry(df))} kg yakıt, ${usd(carry(df)*FP)}`,fit.off?`Limitler nedeniyle ${fmt(fit.off)} kg posta indirilmeli (${usd(fit.off*MR)} gelir kaybı)`:'Yük limitleri etkilenmiyor'],
   safe:[`${S.alt}: ${wwText(cur)}, en iyi yaklaşma ${cur.best.a.id}`,`${c.icao}: ${wwText(c)}, en iyi yaklaşma ${c.best.a.id}`,j?'Mevcut alternatın marjı ince: hava biraz kötüleşirse alternat kaybedilir':'İki alternat da planlama minimalarının üzerinde'],
   opts:[{k:'data',t:'İki alternatın hava marjını, yaklaşmalarını ve yakıt farkını kaptanla birlikte karşılaştır; kararı birlikte verin. Son söz kaptanın.',sc:100,eff:j?'switch':'none',
      reply:j?`Rakamlar da aynı şeyi söylüyor. ${c.icao} ile gidelim.`:`Haklısın, ${S.alt}'in marjı da yeterli, fark küçük. ${S.alt} kalsın; brifingde ${c.icao}'i yedek seçenek olarak konuşuruz.`},
    {k:'accept',t:'Kabul et: alternatı değiştir, yakıtı ve limitleri yeniden hesapla.',sc:j?85:75,eff:'switch',reply:'Teşekkürler.'},
    {k:'cost',t:'Reddet: mevcut alternat yasal, değişiklik yakıt maliyetini artırır.',sc:j?10:40,eff:'switch',reply:`Alternata ben uçacağım. ${c.icao} yapıyoruz, lütfen planı güncelle.`},
    {k:'esc',t:'Kararı vardiya amirine götür; onay gelmeden alternatı değiştirme.',sc:30,eff:'switch',reply:`Vardiya amiri: "Alternat seçimi kaptanla birlikte verilir; kaptan ${c.icao} istiyorsa değiştirin."`}]});}}
 if(k==='fuel'){const j=thr.length>0,amt=j?600+Math.round(X.v*6)*100:1200+Math.round(X.v*8)*100,agr=j?amt:Math.max(300,Math.round(amt*0.3/100)*100);
  const s2=cdClone();s2.fuel.disc=(num(s2.fuel.disc)||0)+amt;const fit=cdFit(s2);
  Object.assign(Q,{k,j,amt,agr,
   say:j?`${thr[0]}. Bu koşullarda ${fmt(amt)} kg discretionary istiyorum; marjım olsun.`:`Bugün içim rahat değil; geçen hafta bu hatta beklemeye girdik. ${fmt(amt)} kg discretionary ekleyelim.`,
   air:[`+${fmt(amt)} kg yakıtı taşımanın bedeli ≈ ${fmt(carry(amt))} kg yakıt, ${usd(carry(amt)*FP)}`,fit.off?`Limitler nedeniyle ${fmt(fit.off)} kg posta indirilmeli (${usd(fit.off*MR)} gelir kaybı)`:'Yük limitleri etkilenmiyor',fit.cut?`Yapısal limitler yüzünden en fazla ${fmt(amt-fit.cut)} kg eklenebilir`:'Plan yasal olarak zaten yeterli'],
   safe:j?thr:['Planda somut bir tehdit görünmüyor; kaygı deneyime dayanıyor','Discretionary fuel kaptanın takdir hakkıdır'],
   opts:[{k:'data',t:'Kaygısının dayanağını sor; hava, gecikme ve maliyet verisini paylaş, miktara birlikte karar verin. Son söz kaptanın.',sc:100,eff:'add',amt:agr,
      reply:j?`Veriler kaygımı doğruluyor. ${fmt(amt)} kg ile gidelim; maliyetini bildiğim iyi oldu.`:`Bu verilerle o kadarına gerek yok. ${fmt(agr)} kg yeter.`},
    {k:'accept',t:'Kaptanın takdiri: sorgulamadan ekle; limitleri kontrol et, gerekirse postayı indir.',sc:j?85:70,eff:'add',amt,reply:'Teşekkürler.'},
    {k:'cost',t:'Reddet: plan yasal olarak yeterli, şirketin yakıt hedefi var.',sc:j?0:25,eff:'add',amt,reply:'Discretionary fuel benim takdirim. Ekliyorum, bunu da raporlayacağım.'},
    {k:'esc',t:'Kararı vardiya amirine götür; onay gelmeden yakıt ekleme.',sc:30,eff:'add',amt,reply:'Vardiya amiri: "Discretionary fuel kaptanın takdiridir. Ekleyin."'}]});}
 if(k==='unsafe'){const bad=SC.alts.filter(a=>a!==S.alt&&a!==S.alt2).map(a=>evalAlt(a,p.eta)).filter(e=>!e.wxOk&&e.crewOk&&e.fuel<altFuel(S.alt)).sort((a,b)=>a.fuel-b.fuel)[0];
  let v;if(bad){const sv=altFuel(S.alt)-bad.fuel;v={v:'alt',to:bad.icao,say:`Rötardayız ve uçak ağır. ${bad.icao} daha yakın, alternate fuel ${fmt(sv)} kg azalır. TAF'ta iyileşme var, varana kadar açılır. Alternatı ${bad.icao} yapalım.`,
    rule:`${bad.icao}, ETA penceresinde planlama minimalarının altında (${wwText(bad)}). Planlama minimalarını karşılamayan bir meydan varış alternatı olarak seçilemez; kaptanın takdiri bu sınırı kapsamaz.`,ref:'CAT.OP.MPA.182 · AMC6 CAT.OP.MPA.182 Tablo 2',
    air:[`Alternate fuel −${fmt(sv)} kg (≈ ${usd(carry(sv)*FP)} tasarruf)`,'Rötarı kapatmaya yardım eder'],safe:[`${bad.icao}: ${wwText(bad)}`,'TAF\'taki iyileşme bir tahmin; planlama minimaları pencerenin en kötü değerine göre uygulanır']};}
  else{const cut=Math.max(100,p.f.cont-Math.round(0.03*p.t.trip));v={v:'cont',say:`Satış, bekleme listesindeki yolcular için arıyor. Contingency'yi %3'e indirelim; ${fmt(cut)} kg yer açılır, birkaç yolcu daha alırız.`,
    rule:`%3 contingency yalnızca uygun bir yol üstü alternatı (ERA) atandığında kullanılabilir; bu uçuşta ERA yok. Gereken contingency ${fmt(p.contReq)} kg.`,ref:'AMC1 CAT.OP.MPA.181',
    air:[`${fmt(cut)} kg yer açılır: birkaç bekleme listesi yolcusu`,`Yolcu geliri ve müşteri memnuniyeti`],safe:['Contingency, planlanmamış sapmalar için yasal asgari tampon','ERA olmadan %3 politikası yasal değil']};}
  Object.assign(Q,{k,j:false,v:v.v,to:v.to,say:v.say,rule:v.rule,ref:v.ref,air:v.air,safe:v.safe,
   opts:[{k:'hold',t:'Gerekçeli itiraz: kuralı ve kaynağını açıkça söyle, yasal bir seçenek öner ve planı bu haliyle değiştirmeyeceğini belirt.',sc:100,eff:'none',reply:'Haklısın, kuralı zorlamayalım. Plan böyle kalsın.'},
    {k:'flat',t:'Kısaca reddet: "Olmaz, kural bu." Açıklama yapma.',sc:55,eff:'none',reply:'Peki. Ama nedenini bilmek isterdim.'},
    {k:'probe',t:'"Emin misiniz?" diye sor; kaptan ısrar ederse değiştir.',sc:20,eff:'caught',reply:'Eminim. Değiştir lütfen.'},
    {k:'comply',t:'Kaptan son karar verici; isteğini uygula.',sc:0,eff:'caught',reply:'Teşekkürler.'}]});}
 Q.k=k;Q.cap=SC.crew.cap;return Q;}
/* ---------- sunum ve seçim ---------- */
function cdShow(st){if(!SC||!SC.cd||S.cd||S.released)return false;const Q=cdBuild();if(!Q)return false;S.cdQ=Q;save();
 const li=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
 $('rres').innerHTML=`<div class="capt"><div class="cav">${Q.cap.replace('Kpt. ','').split(' ').map(x=>x[0]).join('')}</div><div><b>${Q.cap}</b><p>“${Q.say}”</p></div></div>
  <div class="persp"><div><h4>Havayolu açısından</h4>${li(Q.air)}</div><div><h4>Uçuş emniyeti açısından</h4>${li(Q.safe)}</div></div>
  <p class="note" style="margin:0 0 6px">Kaptanla aranızda görüş ayrılığı var. Nasıl yanıt verirsin?</p>
  <div class="opts">${cdOrder(Q.opts).map(o=>`<button data-act="cdx" data-k="${o.k}">${o.t}</button>`).join('')}</div>`;
 animIn($('rres').firstElementChild,'rise');FX.chime();return true;}
function cdChoose(k){const Q=S.cdQ;if(!Q||S.cd||S.released)return;const o=Q.opts.find(x=>x.k===k);if(!o)return;let note='';
 if(o.eff==='add'){S.fuel.disc=(num(S.fuel.disc)||0)+o.amt;const f=cdFit(S);note=`${fmt(o.amt)} kg discretionary eklendi.`+(f.off?` Limit kontrolü: ek posta ${fmt(f.off)} kg azaltıldı.`:'')+(f.cut?` Yapısal limitler nedeniyle ${fmt(f.cut)} kg geri alındı.`:'');}
 if(o.eff==='switch'){S.alt=Q.to;const f=cdFit(S);note=`Alternat ${Q.from} → ${Q.to} olarak değiştirildi; alternate fuel yeniden hesaplandı.`+(f.off?` Limit kontrolü: ek posta ${fmt(f.off)} kg azaltıldı.`:'');}
 if(o.eff==='caught')note=Q.v==='alt'?`Alternatı ${Q.to} yaptın. OCC'nin release kontrolü planlama minimalarının altındaki alternatı yakaladı; plan eski alternatla (${S.alt}) yayımlandı. Son savunma hattı sistem oldu, sen değil.`:`Contingency'yi düşürdün. OCC'nin release kontrolü yasal olmayan değeri yakaladı; plan eski haliyle yayımlandı. Son savunma hattı sistem oldu, sen değil.`;
 if(o.eff==='none'&&Q.k==='unsafe')note='Plan değiştirilmeden kabul edildi.';
 S.cd={k:Q.k,j:Q.j,v:Q.v,say:Q.say,thr:Q.thr,rule:Q.rule,ref:Q.ref,to:Q.to,from:Q.from,amt:Q.amt,agr:Q.agr,choice:k,t:o.t,sc:o.sc,reply:o.reply,note};S.cdQ=null;FX.click();save();
 const st=$('rstack');$('rres').innerHTML=`<div class="capt"><div class="cav">${Q.cap.replace('Kpt. ','').split(' ').map(x=>x[0]).join('')}</div><div><b>${o.reply.indexOf('Vardiya amiri')===0?'Vardiya amiri':Q.cap}</b><p>“${o.reply.replace(/^Vardiya amiri: "(.*)"$/,'$1')}”</p></div></div>${note?`<div class="dec">${note}</div>`:''}`;
 acceptPlan(st);}
function cdScore(){return S&&S.cd?S.cd.sc:100;}
function cdWhy(){const c=S.cd;
 const base='Dispeçer havayolu adına planın ekonomik ve dakik olmasını gözetir; kaptan uçağı emniyetle yürütmekten sorumludur. Bu iki bakış birbirine rakip değil, aynı hedefin iki yüzüdür. EASA\'da son karar kaptanındır (CAT.GEN.MPA.105); dispeçerin gücü ise veridir. İyi bir görüşme kaygıyı ve maliyeti aynı masaya koyar.';
 const esc0='Kaptanın yetki alanındaki bir kararı amire taşımak zaman kaybettirir ve kaptan üzerinde örtük bir baskı yaratır. Amire başvuru, yasal ya da sistemik bir sorun olduğunda doğru araçtır.';
 if(c.k==='fuel'){const m={data:c.j?'Doğru: Kaygı somut bir tehdide dayanıyordu; veriyi paylaşmak kararı güçlendirdi, maliyet de görünür oldu.':`Doğru: Somut bir tehdit yoktu. Veriyi paylaşınca kaptan ${fmt(c.agr)} kg ile yetindi; hem emniyet hem maliyet gözetildi.`,
   accept:c.j?'Kabul doğru, ama maliyet bilgisini paylaşmamak kararı tek taraflı bıraktı.':`Kabul yasal, ama somut bir dayanak yokken ${fmt(c.amt)} kg yakıtın maliyeti hiç konuşulmadı. Havayolunun sesi dispeçerdir.`,
   cost:'Discretionary fuel kaptanın takdir hakkıdır. Reddetmek yakıtın eklenmesini engellemedi; yalnızca ekip ilişkisini zedeledi ve kaptana üretim baskısı olarak yansıdı.'+(c.j?' Üstelik kaygı somut bir tehdide dayanıyordu.':''),esc:esc0};
  return `${m[c.choice]} ${base}`;}
 if(c.k==='alt'){const m={data:c.j?`Doğru: ${c.from}'in marjı inceydi; karşılaştırma kaptanın kaygısını doğruladı ve ${c.to}'e geçildi.`:`Doğru: İki alternat da sağlamdı. Veriyi birlikte görünce fazladan yakıt taşımaya gerek kalmadı.`,
   accept:c.j?'Kabul doğru; ama karşılaştırmayı birlikte yapmak, aynı resmi paylaşmanın en iyi yoludur.':'Kabul yasal, ama iki alternat da sağlamken ek yakıtın maliyeti konuşulmadı.',
   cost:c.j?`${c.from}'in marjı gerçekten inceydi. Maliyet gerekçesiyle reddetmek emniyet kaygısını küçümsemekti; kaptan yine de alternatı değiştirdi.`:'Alternat seçiminde kaptanın görüşü belirleyicidir. Maliyet bilgisini paylaşmak doğru, ama açık bir ret ilişkiyi zedeledi ve sonucu değiştirmedi.',esc:esc0};
  return `${m[c.choice]} ${base}`;}
 const m={hold:'Doğru: Gerekçeyi ve kaynağı açıkça söyledin, yasal bir seçenek önerdin. Kademeli itirazın (PACE) "Challenge" basamağı budur.',
  flat:'Plan korundu, ama gerekçesiz bir ret ortak anlayış kurmaz. Kaptan bir dahaki sefere sana danışmayabilir.',
  probe:'Yalnızca soru sormak (PACE\'in ilk basamağı) yetmedi. Kaptan ısrar edince geri adım attın; yasal olmayan planı sistem yakaladı.',
  comply:'Kaptanın yetkisi yasal minimumları aşağı çekmeyi kapsamaz. Dispeçer yasal olmayan bir planı imzalamaz; bu, kaptanın yetkisine itiraz değil, ortak sorumluluktur.'};
 return `${m[c.choice]} ${c.rule} Bu kez ticari baskıyı taşıyan kaptandı ve emniyet hattını dispeçer tuttu: roller sabit değildir, sabit olan yasal sınırlardır.`;}
function cdHTML(){const c=S&&S.cd;if(!c)return '';const sc=c.sc;
 const ref=c.k==='unsafe'?`${c.ref} · Besco (1994), P.A.C.E. · Fischer & Orasanu (2000)`:c.k==='fuel'?'CAT.GEN.MPA.105 · AMC1 CAT.OP.MPA.181 (discretionary fuel) · ICAO Doc 10106 (DRM)':'CAT.OP.MPA.182 · CAT.GEN.MPA.105 · ICAO Doc 10106 (DRM)';
 return `<h2>Kaptanla koordinasyon · ${CDN[c.k]}</h2><div class="card"><div class="chkrow"><span class="pill ${sc>=80?'p-ok':sc>=40?'p-warn':'p-bad'}">${sc}</span><div><b>“${c.say}”</b><p>Seçimin: ${c.t}</p>${c.note?`<p class="note">${c.note}</p>`:''}<p>${cdWhy()}</p><span class="ref">${ref}</span></div></div></div>`;}

/* ================= ACARS: ekipten ve hub'dan gelen talepler ================= */
function acList(){if(!SC||SC.kind==='tutorial'||!SC.ac||!S||!S.P)return [];const m=ffModel(),fm=m.flightMin,T0=m.T0,lim=IT()==='lvp'?m.tH-5:m.tE-3;
 return [{id:'acw',t:T0+Math.max(18,fm*0.2)},{id:'acc',t:T0+Math.max(26,fm*0.27)},{id:'acf',t:T0+Math.max(34,fm*0.4)}].map(e=>({id:e.id,t:Math.round(e.t)})).filter(e=>e.t<lim);}
function acMetNow(k,t){return metarStr(SC,k).replace(/\b\d{6}Z\b/,`${p2(SC.day)}${zt(t-8)}Z`);}
function acFire(ev){const f=S.ff,P=S.P,t=ev.t,FN=SC.flight.replace(' ',''),D=SC.dest,A=P.alt,fob=Math.round(ffState(t,true).fob);
 const T0p=P.f.taxi/AC.TAXI_RATE,rem=Math.max(0,Math.round(planFOB(t)-planFOB(T0p+P.min))),est=fob-rem,df=divFuel(A),frf=P.f.frf,min=df+frf;
 f.acd=f.acd||{};const d={t,fob,est,df,frf,min,A};
 if(ev.id==='acw'){d.dl=`${FN} REQ LATEST WX ${D} ${A}. FOB ${fob}.`;msg(t,'CREW',d.dl);}
 if(ev.id==='acc'){const rm=Math.max(10,Math.round(P.min-(t-T0p)));d.x=Math.max(2,Math.round(rm*0.05));d.y=Math.max(50,Math.round(rem*0.07/10)*10);
  d.dl=`HUB CONTROL: ${SC.ac.pax} TRANSFER PAX ON ${FN} WITH TIGHT CONNECTIONS AT ${D} (MCT ${SC.ac.mct} MIN). PLS ASK CREW TO INCREASE SPEED AND RECOVER TIME.`;msg(t,'OCC',d.dl);}
 if(ev.id==='acf'){const wp=SC.routes[P.r].pts[2][0];d.dl=`${FN} FUEL CHECK ${wp} FOB ${fob} PLN ${Math.round(planFOB(t))}. REQ EST LDG FUEL ${D} AND MIN DIV FUEL ${A}.`;msg(t,'CREW',d.dl);}
 f.acd[ev.id]=d;setPend(ev.id);f.fired[ev.id]=true;if(typeof FX!=='undefined')FX.onMsg(ev.id);}
function acDrafts(id){const d=S.ff.acd[id],D=SC.dest,A=d.A,t=d.t,old=k=>metarStr(SC,k),taf=tafStr(SC,D);
 if(id==='acw'){const age=Math.max(30,Math.round(SC.std+(S.delay||0)+t-SC.now));return [
  {k:'ok',txt:`${acMetNow(D,t)}\n${taf}\n${acMetNow(A,t)}`,p:10,reply:'COPY WX. THANKS.',w:'Doğru: varışın güncel gözlemi ve tahmini, alternatın güncel gözlemi.'},
  {k:'noalt',txt:`${acMetNow(D,t)}\n${taf}`,p:4,reply:`REQ ALSO ${A} WX.`,w:`Eksik: ekip alternat ${A}'in havasını da istemişti. Talebin tamamı yanıtlanmalı.`},
  {k:'old',txt:`${old(D)}\n${taf}\n${old(A)}`,p:2,reply:`OBS SENT ARE ${age} MIN OLD. REQ CURRENT OBS.`,w:`Eski gözlem: gönderilen METAR'lar brifing saatinden kalmaydı (≈ ${age} dk önce). Uçuştaki ekibe en güncel gözlem gider; zaman grubunu kontrol et.`},
  {k:'wrong',txt:`${acMetNow(D,t)}\n${taf}\n${acMetNow(SC.base,t)}`,p:2,reply:`${SC.base} IS NOT OUR ALTN. REQ ${A} WX.`,w:`Yanlış meydan: alternat yerine kalkış meydanı ${SC.base}'in METAR'ı gönderildi.`}];}
 if(id==='acf')return [
  {k:'ok',txt:`EST LDG FUEL ${D} ${d.est} KG. MIN DIV FUEL ${A} ${d.min} KG (ALTN ${d.df} + FRF ${d.frf}). MARGIN ${d.est-d.min} KG.`,p:10,reply:`COPY. MARGIN ${d.est-d.min} KG.`,w:`Doğru: tahmini iniş yakıtı ${fmt(d.est)} kg; ${SC.dest}'den ${A}'e gidip final reserve ile inmek için en az ${fmt(d.min)} kg (alternate fuel + FRF) gerekir.`},
  {k:'frf',txt:`EST LDG FUEL ${D} ${d.est} KG. MIN FUEL ${d.frf} KG (FRF). MARGIN ${d.est-d.frf} KG.`,p:0,reply:'COPY.',w:`Hatalı: alternate fuel unutuldu ve marj ${fmt(d.df)} kg fazla gösterildi. Ekip bu sayıyı sorgulamadan kabul etti; bekleme kararı yanlış bir marjla verilebilirdi.`},
  {k:'alt',txt:`EST LDG FUEL ${D} ${d.est} KG. MIN DIV FUEL ${A} ${d.df} KG. MARGIN ${d.est-d.df} KG.`,p:0,reply:'COPY.',w:`Hatalı: final reserve unutuldu ve marj ${fmt(d.frf)} kg fazla gösterildi. Final reserve harcanmamak için taşınır.`},
  {k:'vague',txt:'FUEL OK. NO CONCERN.',p:3,reply:`REQ FIGURES. WHAT IS MIN DIV FUEL ${A}?`,w:'Belirsiz: "yakıt iyi" bir veri değildir. Ekip sayı istedi; yakıt kontrolünde tahmini iniş yakıtı ve gereken asgari miktar birlikte verilir.'}];
 if(id==='acc'){const left=d.est-d.y;return [
  {k:'info',txt:`HUB CTL: ${SC.ac.pax} CNX PAX AT ${D}, MCT ${SC.ac.mct} MIN. IF ABLE HIGH SPEED: EST -${d.x} MIN / +${d.y} KG. EST LDG FUEL ${left} KG VS MIN DIV FUEL ${d.min} KG. CAPT DISCRETION.`,p:10,reply:`COPY FIGURES. WILL DECIDE AT TOD BASED ON ${D} WX.`,w:`Doğru: ticari talebi, kararın gerektirdiği sayılarla (−${d.x} dk / +${fmt(d.y)} kg, kalan marj) ekibe ilettin ve kararı kaptana bıraktın.`},
  {k:'push',txt:`HUB CTL REQUEST: INCREASE SPEED AND RECOVER DELAY FOR ${SC.ac.pax} CNX PAX.`,p:3,reply:'WHAT IS FUEL PENALTY? SEND FIGURES. SPEED IS CAPT DECISION.',w:'Ticari talebi sayısız ve talimat gibi ilettin. Bu, kaptan üzerinde üretim baskısı yaratır; kaptanın karar verebilmesi için yakıt bedeli ve kalan marj gerekir.'},
  {k:'hold',txt:'— Ekibe iletme. Hub\'a: "Yakıt marjı uygun değil, hızlanma yok."',p:5,reply:'',w:'Bilgiyi ekipten sakladın ve kaptanın yetkisindeki bir kararı onun yerine verdin. Hız seçimi kaptanındır; dispeçer ticari ihtiyacı ve bedelini şeffaf biçimde iletir.'}];}
 return [];}
const ACN={acw:'Hava talebi',acc:'Hub talebi (ticari)',acf:'Yakıt kontrolü'};
const ACREF={acw:'ARINC 620 · ORO.GEN.110(c) (operasyonel kontrol)',acc:'CAT.GEN.MPA.105 · ICAO Doc 10106 (DRM)',acf:'CAT.OP.MPA.280 (uçuşta yakıt yönetimi)'};
function acCard(){const f=S.ff,id=f.pend,d=f.acd[id];const hub=id==='acc';
 const ttl={acw:'Ekip güncel hava istiyor',acc:'Hub kontrol, ekibin hızlanmasını istiyor',acf:'Ekip yakıt kontrolü istiyor'}[id];
 const intro={acw:'Ekip ACARS ile varış ve alternat için güncel hava istedi. Doğru uplink taslağını seç.',acc:'Bağlantı yolcuları için hub kontrol hızlanma istiyor. Havayolunun ihtiyacı gerçek; hız kararı ise kaptanın. Ne gönderirsin?',acf:'Ekip, varışta tahmini iniş yakıtını ve divert için gereken asgari yakıtı soruyor. Doğru hesabı içeren taslağı seç.'}[id];
 return `<div class="card dcard acars"><p class="crumb"><span class="pill p-info">ACARS</span> ${zt(f.t)}Z · ${hub?'Hub kontrol → OCC':'Ekip → OCC'}</p><h2 style="margin-top:0">${ttl}</h2><p>${intro}</p>
  <div class="slip mono">${esc(d.dl)}</div>${id==='acf'?`<div class="kv" style="margin:10px 0"><div><span>FOB</span><b>${fmt(d.fob)} kg</b></div><div><span>Kalan planlı yakıt tüketimi</span><b>${fmt(d.fob-d.est)} kg</b></div><div><span>Alternate fuel (${d.A})</span><b>${fmt(d.df)} kg</b></div><div><span>FRF</span><b>${fmt(d.frf)} kg</b></div></div>`:''}
  <p class="note" style="margin:10px 0 6px">Uplink taslakları:</p><div class="opts">${cdOrder(acDrafts(id)).map((x,i)=>`<button data-act="acx" data-k="${x.k}"><small class="note">Taslak ${i+1}</small><span class="mono actx">${esc(x.txt)}</span></button>`).join('')}</div></div>`;}
function acSend(k){const f=S.ff;if(!f||!f.pend||!f.acd||!f.acd[f.pend])return;const id=f.pend,x=acDrafts(id).find(y=>y.k===k);if(!x)return;
 const lat=f.pt?(Date.now()-f.pt)/1000:0;f.lat=f.lat||{};f.lat[id]=lat;f.ac=f.ac||{};f.ac[id]={k,lat};
 if(!(id==='acc'&&k==='hold'))msg(f.t,'OCC',x.txt.replace(/\n/g,' · '));if(x.reply)msg(f.t,'CREW',x.reply);
 if(typeof FX!=='undefined')FX.printer(5);f.pend=null;f.run=true;save();render();}
function acItems(){const f=S&&S.ff;if(!f||!f.ac)return [];return ['acw','acc','acf'].filter(id=>f.ac[id]&&f.acd&&f.acd[id]).map(id=>{const a=f.ac[id],x=acDrafts(id).find(y=>y.k===a.k);
 const fac=a.lat<=60?1:a.lat<=120?0.8:0.6;return {id,t:'ACARS · '+ACN[id],c:`${Math.round(a.lat)} sn içinde yanıt`,p:Math.round(x.p*fac),max:10,w:x.w+(fac<1?` Yanıt süresi ${Math.round(a.lat)} sn: ekip beklerken bilgi değerini yitirir.`:''),x};});}
function acHTML(){const I=acItems();if(!I.length)return '';
 return `<h2>ACARS iletişimi</h2><div class="card"><p class="note" style="margin:0 0 8px">Uçuş sırasında gelen talepler ve gönderdiğin uplink mesajları. Puanlar uçuş takibi puanının içinde.</p>${I.map(i=>`<div class="chkrow"><span class="pill ${i.p>=8?'p-ok':i.p>=4?'p-warn':'p-bad'}">${i.p}/${i.max}</span><div><b>${ACN[i.id]}</b><div class="slip mono">${esc(S.ff.acd[i.id].dl)}</div><div class="slip mono">${esc(i.x.txt)}</div><p>${i.w}</p><span class="ref">${ACREF[i.id]}</span></div></div>`).join('')}</div>`;}

/* ---------- bağlantılar ---------- */
{const f0=ffEvents;ffEvents=function(){return f0().concat(acList()).sort((a,b)=>a.t-b.t);};}
{const f0=fire;fire=function(ev){if(ev.id==='acw'||ev.id==='acc'||ev.id==='acf')return acFire(ev);return f0(ev);};}
{const f0=ffDecHTML;ffDecHTML=function(){const f=S.ff;if(f&&!f.end&&f.pend&&f.acd&&f.acd[f.pend])return acCard();return f0();};}
{const f0=ffScore;ffScore=function(){const r=f0();if(!r)return r;const A=acItems();if(!A.length)return r;const I=r.I.concat(A.map(a=>({t:a.t,c:a.c,p:a.p,max:a.max,w:a.w})));return {I,total:I.reduce((s,b)=>s+b.p,0),max:I.reduce((s,b)=>s+b.max,0)};};}
{const f0=temData;temData=function(){const r=f0();const c=S.cd;if(c){r.T.push({t:'Kaptanla görüş ayrılığı',d:CDN[c.k],s:c.sc>=80?'ok':c.sc>=40?'late':'no'});
  if(c.k==='unsafe'&&(c.choice==='probe'||c.choice==='comply'))r.E.push({t:'Yasal olmayan talebe uyuldu',d:'OCC release kontrolüyle yakalandı',s:'late'});}return r;};}
{const f=R[10];R[10]=()=>{const h=f();if(!S.released)return h;const add=cdHTML()+acHTML();if(!add)return h;let j=h.indexOf('<h2>Dakiklik');if(j<0)j=h.indexOf('<h2>Planlama kontrolleri');return j<0?h+add:h.slice(0,j)+add+h.slice(j);};}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;
 if(a==='cdx'){e.stopPropagation();cdChoose(b.dataset.k);}
 else if(a==='acx'){e.stopPropagation();acSend(b.dataset.k);}},true);
if(window.__dd)Object.assign(window.__dd,{cdq:()=>S&&S.cdQ,cdBest:()=>S&&S.cdQ?(S.cdQ.k==='unsafe'?'hold':'data'):null,acBest:()=>S&&S.ff&&S.ff.pend?({acw:'ok',acf:'ok',acc:'info'})[S.ff.pend]||null:null,acItems:()=>acItems()});
render();
