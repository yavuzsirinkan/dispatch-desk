/* ================= FAZ 2 — UÇUŞ TAKİBİ VE IROPS (çok türlü) ================= */
const zt=t=>hhmm(SC.std+((S&&S.delay)||0)+t);
const HOLD=()=>SC.iro.hold;
const IT=()=>SC.iro.type||'lvp';
function ffModel(){const P=S.P,T0=SC.taxiExpMin,devA=sigHit(P.r,P.fl);
  const flightMin=Math.round(P.min*1.02)+(devA?10:0),tripA=Math.round(P.trip*1.03)+(devA?350:0);
  const tH=T0+flightMin-10,fobT0=P.block-T0*AC.TAXI_RATE,fobH=fobT0-(tripA-260);
  const tE=T0+Math.round(flightMin*(IT()==='medical'?0.45:0.5));
  return {T0,flightMin,tripA,tH,fobT0,fobH,devA,tE};}
function ffPath(){const pts=SC.routes[S.P.r].pts.slice(0,-1).map(p=>[p[1],p[2]]);pts.push(IT()==='lvp'?[HOLD()[1],HOLD()[2]]:[SC.apts[SC.dest].lat,SC.apts[SC.dest].lon]);return pts;}
function along(pts,f){const d=[0];for(let i=1;i<pts.length;i++)d.push(d[i-1]+gc(pts[i-1][0],pts[i-1][1],pts[i][0],pts[i][1]));
  const L=d[d.length-1]*Math.max(0,Math.min(1,f));for(let i=1;i<pts.length;i++)if(d[i]>=L){const k=(L-d[i-1])/((d[i]-d[i-1])||1);return [pts[i-1][0]+(pts[i][0]-pts[i-1][0])*k,pts[i-1][1]+(pts[i][1]-pts[i-1][1])*k];}
  return pts[pts.length-1];}
const aptLL=k=>[SC.apts[k].lat,SC.apts[k].lon];
const divFuel=k=>altFuel(k),divMin=k=>Math.round(14+altDist(k)/360*60);
function legFrom(a,b){const d=gc(...aptLL(a),...aptLL(b))*1.15+10;return {f:Math.round(250+6.2*d),m:Math.round(10+d/330*60)};}

/* ---------- LVP türü: uçuş içi değerlendirme ---------- */
function inflightWx(k){const deg=k===S.P.alt;const W=SC.wx[k];const eta=S.P.eta;
  if(deg)return {ceil:200,vis:350,txt:'TEMPO 0350 FG VV002',deg:true};const w=windowWorst(W,eta-30,eta+60);return {ceil:w.ceil,vis:w.vis,txt:`${visStr(w.vis)} ${ceilTxt(w.ceil)}`,deg:false};}
function opBest(k,deg){const ap=approaches(SC,k).filter(a=>a.usable).map(a=>{let dh=a.dh,vis=a.vis,id=a.id;if(a.cat3&&!deg){dh=50;vis=200;}if(a.cat3&&deg)id=a.id.replace(' CAT III','')+' (CAT I\'e düşürüldü)';return {id,dh,vis};});
  ap.sort((a,b)=>a.dh-b.dh||a.vis-b.vis);return ap[0];}
function inflightEval(k){const deg=k===S.P.alt;const best=opBest(k,deg);const w=inflightWx(k);const crewOk=SC.crew.cats.includes(SC.apts[k].cat);
  const ok=!!best&&w.ceil>=best.dh&&w.vis>=best.vis&&crewOk;const margin=best?Math.min(w.ceil-best.dh,(w.vis-best.vis)/5):0;return {k,best,w,crewOk,ok,margin,deg};}

/* ---------- Acil durum türleri (tıbbi, basınç kaybı) ---------- */
function emCands(){const m=ffModel(),t=m.tE,pos=ffState(t,true).pos,fob=ffState(t,true).fob,P=S.P,press=IT()==='press';
  const ks=[...new Set([SC.base,SC.dest,...SC.alts,...(SC.enr||[])])];
  const L=ks.map(k=>{const a=SC.apts[k],d=gc(pos[0],pos[1],a.lat,a.lon),gs=press?300:430;const min=Math.round(d/gs*60+(press?8:14));
    const fuel=Math.round(press?(d/gs)*2950+260:260+5.2*d);const W=SC.wx[k];const ww=windowWorst(W,SC.std+t,SC.std+t+90);const best=opBest(k,false);
    const crewOk=SC.crew.cats.includes(a.cat);const wxOk=!!best&&ww.ceil>=best.dh&&ww.vis>=best.vis;const land=fob-fuel;
    const need=k===SC.dest?P.f.frf+divFuel(P.alt):P.f.frf;const fuelOk=land>=need;
    return {k,name:a.name,d:Math.round(d),min,fuel,land:Math.round(land),need,fuelOk,wxOk,crewOk,ok:wxOk&&crewOk&&fuelOk,ww,best,lw:Math.round(P.zfw+land)};}).sort((a,b)=>a.d-b.d);
  const top=L.slice(0,6);if(!top.find(x=>x.k===SC.dest))top.push(L.find(x=>x.k===SC.dest));return top;}
const CO={medical:[['amb','Varış istasyonundan ambulans ve sağlık ekibi talep et',1],['hand','Handling ve yolcu bakımı için istasyonu uyar',1],['ow','Aşırı ağırlıklı iniş (LW > MLW) olasılığını ekibe bildir',2],
   ['fuel','Yakıt ikmali ve devam uçuşu için istasyonu ve crew control\'ü uyar',1],['pa','Kabine anons yapıp diğer yolcuları bilgilendir',0],['sq','ATC\'ye 7700 kodunu bildir',0]],
 press:[['calc','FL100\'de kalan yakıtı ve rezervleri hesaplayıp ekibe ilet',1],['mcc','Varış istasyonunu ve teknik ekibi (MCC) uyar',1],['med','Olası yaralı yolcular için sağlık ekibi talep et',1],
   ['msa','Rota boyunca FL100\'ün minimum güvenli irtifaların üzerinde olduğunu teyit et',1],['climb','Ekibe FL300\'e geri tırmanmasını öner',0],['mask','Ekibe oksijen maskelerini çıkarmalarını söyle',0]]};
function coItems(){const it=CO[IT()]||[];return it.filter(x=>x[2]!==2||emChosen()&&emChosen().lw>AC.MLW).map(x=>({k:x[0],t:x[1],ok:x[2]>0}));}
const emChosen=()=>{const d=S.ff&&S.ff.d.em;if(!d)return null;return emCands().find(x=>x.k===d)||null;};

function ffEvents(){const m=ffModel(),fm=m.flightMin;let E=[{t:m.T0,id:'off'},{t:m.T0+Math.min(16,fm*0.15),id:'toc'}];
  if(IT()==='lvp'){E.push({t:m.T0+fm*0.35,id:'d1'},{t:m.T0+fm*0.48,id:'pos2'},{t:m.T0+fm*0.6,id:'d2'},{t:m.tH,id:'d3'});if(m.devA)E.push({t:m.T0+fm*0.42,id:'dev'});}
  else{E.push({t:m.T0+fm*0.3,id:'pos2'},{t:m.tE,id:'em'});if(m.devA&&m.T0+fm*0.42<m.tE)E.push({t:m.T0+fm*0.42,id:'dev'});}
  return E.map(e=>({...e,t:Math.round(e.t)})).sort((a,b)=>a.t-b.t);}

function ffOutcome(){const P=S.P,m=ffModel(),d=S.ff.d;
  if(IT()!=='lvp'){const c=emChosen();if(!c)return null;const pos=ffState(m.tE,true).pos;const legs=[{a:m.tE,b:m.tE+c.min,f0:ffState(m.tE,true).fob,f1:ffState(m.tE,true).fob-c.fuel,ph:'',k:'em',from:pos,to:c.k}];
    let status='NORMAL',notes=[];if(c.land<P.f.frf)status='MAYDAY FUEL';
    if(!c.wxOk)notes.push(`${c.k}'te hava operasyon minimalarının altında; ekip ikinci bir meydan aramak zorunda kaldı.`);
    if(!c.crewOk)notes.push(`Ekip ${c.k} için yetkili değildi; kaptan riskli bir yaklaşma yaptı.`);
    if(c.lw>AC.MLW)notes.push(`İniş ağırlığı ${fmt(c.lw)} kg > MLW ${fmt(AC.MLW)} kg: aşırı ağırlıklı iniş. Bakım kontrolü (overweight landing inspection) gerekir.`);
    if(IT()==='medical')notes.push(c.min<=35?`Hasta olaydan ${c.min} dk sonra yerde; sağlık ekibine hızlı ulaştı.`:`Hasta ancak ${c.min} dk sonra yere indi. Tıbbi acillerde dakikalar önemlidir.`);
    else notes.push(`FL100'de uçuş ${c.min} dk sürdü; yakıt tüketimi seyirdekinin yaklaşık 1,3 katı.`);
    return {legs,end:m.tE+c.min,landFuel:c.land,land:c.k,status,notes,bingo:0,endur:0,hff:0};}
  const alt=d.d2.alt,eat=SC.iro.eat;const hff=holdFF(P.zfw+m.fobH)/60,bingo=divFuel(alt)+P.f.frf,endur=Math.max(0,(m.fobH-bingo)/hff);
  const legs=[];let t=m.tH,f=m.fobH,status='NORMAL',land=SC.dest,notes=[];
  const hold=min=>{legs.push({a:t,b:t+min,f0:f,f1:f-min*hff,ph:'BEKLEME',k:'hold'});t+=min;f-=min*hff;};
  const appr=()=>{legs.push({a:t,b:t+10,f0:f,f1:f-260,ph:'YAKLAŞMA',k:'appr'});t+=10;f-=260;};
  const divert=to=>{const mm=divMin(to),ff=divFuel(to);legs.push({a:t,b:t+mm,f0:f,f1:f-ff,ph:'DİVERT → '+to,k:'div',to});t+=mm;f-=ff;};
  const chain=()=>{const cands=SC.alts.filter(k=>k!==alt).map(inflightEval).filter(e=>e.ok).sort((a,b)=>legFrom(alt,a.k).f-legFrom(alt,b.k).f);const nx=cands[0]?cands[0].k:SC.dest;const x=legFrom(alt,nx);
    notes.push(`${alt}'te RVR 350 m: ILS CAT I'e düşürüldüğü için minima 550 m. Yaklaşma yasağı → ${nx}'e ikinci divert.`);legs.push({a:t,b:t+x.m,f0:f,f1:f-x.f,ph:'2. DİVERT → '+nx,k:'div2',from:alt,to:nx});t+=x.m;f-=x.f;land=nx;};
  const altBad=!inflightEval(alt).ok;
  if(d.d3==='hold'){if(endur>=eat){hold(eat);appr();notes.push(`Bekleme ${eat} dk sürdü; bingo'ya ulaşılmadan yaklaşma izni geldi. CAT III iniş.`);}else{hold(endur);notes.push(`Bingo'ya ${Math.round(endur)}. dakikada ulaşıldı; ekip ${alt}'e ayrıldı.`);divert(alt);land=alt;if(altBad)chain();}}
  else if(d.d3==='now'){notes.push('Beklemeye girmeden divert edildi.');divert(alt);land=alt;if(altBad)chain();}
  else{hold(eat);appr();notes.push('Bingo dikkate alınmadan EAT\'ye kadar beklendi.');if(eat>endur)status='MIN FUEL';}
  if(f<P.f.frf-1)status='MAYDAY FUEL';return {legs,end:t,landFuel:Math.round(f),land,status,notes,bingo,endur,hff};}

function ffState(t,raw){const P=S.P,m=ffModel();
  if(t<=m.T0)return {fob:P.block-AC.TAXI_RATE*t,ph:'TAKSİ',pos:aptLL(SC.base),hd:0};
  const em=IT()!=='lvp';const tEnd=em?m.T0+m.flightMin:m.tH;
  const cruise=(tt)=>{const k=(tt-m.T0)/(tEnd-m.T0),el=tt-m.T0;const fob=m.fobT0-(em?m.tripA:(m.tripA-260))*k;return {fob,ph:el<16?'TIRMANIŞ':(tEnd-tt)<22?'ALÇALMA':'SEYİR',pos:along(ffPath(),k)};};
  if(em){if(t<=m.tE||raw||!S.ff.d.em)return cruise(Math.min(t,m.tE));const o=ffOutcome();const lg=o.legs[0];const k=Math.max(0,Math.min(1,(t-lg.a)/((lg.b-lg.a)||1)));
    const e=aptLL(lg.to);const pos=[lg.from[0]+(e[0]-lg.from[0])*k,lg.from[1]+(e[1]-lg.from[1])*k];const ph=t>=o.end?'İNDİ ('+o.land+')':IT()==='press'&&t-lg.a<5?'ACİL ALÇALMA':'DİVERT → '+lg.to;
    return {fob:lg.f0+(lg.f1-lg.f0)*k,ph,pos};}
  if(t<=m.tH)return cruise(t);const H=HOLD();
  if(!S.ff.d.d3)return {fob:m.fobH,ph:'BEKLEME',pos:[H[1],H[2]]};
  const o=ffOutcome();const lg=o.legs.find(l=>t<=l.b)||o.legs[o.legs.length-1];if(!lg)return {fob:o.landFuel,ph:'İNDİ',pos:aptLL(o.land)};
  const k=Math.max(0,Math.min(1,(t-lg.a)/((lg.b-lg.a)||1)));const fob=lg.f0+(lg.f1-lg.f0)*k;let pos;const lin=(s,e)=>[s[0]+(e[0]-s[0])*k,s[1]+(e[1]-s[1])*k];
  if(lg.k==='hold'){const a=k*(lg.b-lg.a)/4*2*Math.PI;pos=[H[1]+0.09*Math.sin(a),H[2]+0.13*Math.cos(a)];}
  else if(lg.k==='appr')pos=lin([H[1],H[2]],aptLL(SC.dest));else if(lg.k==='div')pos=lin([H[1],H[2]],aptLL(lg.to));else pos=lin(aptLL(lg.from),aptLL(lg.to));
  return {fob,ph:t>=o.end?'İNDİ ('+o.land+')':lg.ph,pos};}
function planFOB(t){const P=S.P,T0p=P.f.taxi/AC.TAXI_RATE;if(t<=T0p)return P.block-AC.TAXI_RATE*t;if(t<=T0p+P.min)return P.block-P.f.taxi-P.trip*(t-T0p)/P.min;return P.block-P.f.taxi-P.trip;}

function msg(t,from,txt){S.ff.msgs.unshift({z:zt(t),from,txt,n:S.ff.msgs.length});}
function setPend(id){S.ff.pend=id;S.ff.pt=Date.now();}
function fire(ev){const P=S.P,m=ffModel(),st=ffState(ev.t,true),fob=Math.round(st.fob),pl=Math.round(planFOB(ev.t)),D=SC.dest,A=P.alt;const dd=p2(SC.day);
  switch(ev.id){
  case 'off':msg(ev.t,'ACARS',`OUT ${zt(0)} OFF ${zt(m.T0)} FOB ${fob}`);if(P.f.taxi<SC.taxiExpMin*AC.TAXI_RATE-20)msg(ev.t,'CREW',`TAXI ${SC.taxiExpMin} MIN. TAXI FUEL EXCEEDED PLAN BY ${SC.taxiExpMin*AC.TAXI_RATE-P.f.taxi} KG.`);break;
  case 'toc':msg(ev.t,'ACARS',`POS TOC FL${P.fl} FOB ${fob} PLN ${pl} DIFF ${fob-pl>=0?'+':''}${fob-pl}`);break;
  case 'dev':msg(ev.t,'CREW',`DEVIATING 35NM OFF TRACK DUE ${SC.sigmet.kind==='TS'?'EMBD CB':'SEV TURB'} (${SC.sigmet.fir} SIGMET). EST +10 MIN / +350 KG.`);break;
  case 'pos2':msg(ev.t,'ACARS',`POS ${SC.routes[P.r].pts[IT()==='lvp'?3:2][0]} FL${P.fl} FOB ${fob} PLN ${pl} DIFF ${fob-pl>=0?'+':''}${fob-pl}`);break;
  case 'em':if(IT()==='medical')msg(ev.t,'CREW',`MEDICAL EMERGENCY. PAX ROW ${12+(SC.day%14)} SUSPECTED ${SC.day%2?'STROKE':'HEART ATTACK'}. DOCTOR ON BOARD ADVISES LANDING ASAP. REQ NEAREST SUITABLE AIRPORT WITH MEDICAL FACILITIES. FOB ${fob}.`);
    else msg(ev.t,'CREW',`CABIN PRESSURE LOSS. EMERGENCY DESCENT TO FL100 IN PROGRESS. SQUAWK 7700. ALL PAX ON OXYGEN. REQ FUEL ADVICE AT FL100 AND DIVERSION OPTIONS. FOB ${fob}.`);
    setPend('em');break;
  case 'd1':msg(ev.t,'MET',`SPECI ${D} ${dd}${zt(ev.t-2)}Z ${windStr({d:SC.wx[D].wind.d==='VRB'?'VRB':SC.wx[D].wind.d,s:4})} 0900 R${rwyInUse(SC,D)}/1100D FG BKN003 05/05 Q1011 BECMG 0400 FG`);setPend('d1');break;
  case 'd2':{const is=ev.t-8;
    msg(ev.t,'MET',`TAF AMD ${D} ${dd}${zt(is)}Z ${windStr({d:'VRB',s:3})} 0300 FG VV001 BECMG ${dt(SC,SC.std+ev.t+90)}/${dt(SC,SC.std+ev.t+210)} 4000 BR BKN006`);
    msg(ev.t,'NM',`${D} LVP IN FORCE. ARRIVAL RATE REDUCED. EXPECT HOLDING ${SC.iro.eat-5}-${SC.iro.eat+2} MIN.`);
    msg(ev.t,'NOTAM',`A${String(SC.day*137%9000+1000)}/${p2(SC.yy)} ${A} ILS RWY ${rwyInUse(SC,A)} DOWNGRADED TO CAT I. CAT II/III NOT AVBL.`);
    msg(ev.t,'MET',`TAF AMD ${A} ${dd}${zt(is-5)}Z ${windStr(SC.wx[A].wind)} 2500 BR BKN004 TEMPO 0350 FG VV002`);
    msg(ev.t,'MET',SC.alts.filter(k=>k!==A).map(k=>{const w=inflightWx(k);return `METAR ${k} ${dd}${zt(is)}Z ${windStr(SC.wx[k].wind)} ${visStr(w.vis)} ${w.ceil===Infinity?'NSC':'BKN'+String(Math.round(w.ceil/100)).padStart(3,'0')}`;}).join(' · '));
    msg(ev.t,'CREW',S.ff.d.d1==='c'?`ATIS ${D} SHOWS FG AND LVP. NO UPDATE RECEIVED FROM OCC. REQ ALTN PLAN. FOB ${fob}.`:`REQ UPDATE ${D} WX AND ALTN PLAN. FOB ${fob}.`);setPend('d2');break;}
  case 'd3':msg(ev.t,'ATC',`${SC.flight.replace(' ','')} HOLD AT ${HOLD()[0]}. EXPECT APPROACH CLEARANCE ${zt(ev.t+SC.iro.eat)}.`);
    msg(ev.t,'CREW',`HOLDING ${HOLD()[0]} FL100. EAT ${zt(ev.t+SC.iro.eat)}. FOB ${fob}. REQ CONFIRM ALTN AND BINGO.`);setPend('d3');break;}
  S.ff.fired[ev.id]=true;if(typeof FX!=='undefined')FX.onMsg(ev.id);}

const D1=()=>[{k:'a',t:`SPECI'yi ekibe ACARS ile ilet; ${SC.dest} TAF AMD, NM bilgisi ve alternatların güncel durumunu yakından izlemeye başla.`,p:20,w:'Doğru: Bilgi erken paylaşıldı; ekip ve dispeçer aynı resmi görüyor (DODAR: Diagnose).'},
 {k:'d',t:`Ekibe hemen ${S.P.alt}'e divert etmesini öner.`,p:6,w:'Erken ve dayanaksız: Henüz gecikme bilgisi yok ve CAT III iniş mümkün.'},
 {k:'b',t:`Uçuşun ${SC.base}'e dönmesini öner.`,p:4,w:'Aşırı tepki: CAT III yetkisi ve uygun alternatlar varken dönüş en kötü seçenek.'},
 {k:'c',t:'Bir şey yapma; TAF hâlâ iyi diyor, ekip ATIS\'ten öğrenir.',p:0,w:'Doğrulama yanlılığı: TAF eski, SPECI yeni bilgi. Değerli zaman kaybedilir.'}];
const D3=()=>{const a=S.ff.d.d2.alt;return [{k:'hold',t:`Beklemeye devam; bingo'ya (${fmt(divFuel(a)+S.P.f.frf)} kg) gelinirse ${a}'e ayrıl.`},{k:'now',t:`Beklemeye girmeden hemen ${a}'e divert et.`},
 {k:'ignore',t:`Yaklaşma sırası gelene kadar bekle; gerekirse bingo'nun altına in, ${SC.dest}'e CAT III ile inilir.`}];};
const latPts=(s,max)=>s==null?0:s<=60?max:s<=120?Math.round(max*0.6):s<=240?Math.round(max*0.3):0;
function ffScore(){if(!S.ff||!S.P)return null;const d=S.ff.d,I=[],lat=S.ff.lat||{};
  if(IT()!=='lvp'){const C=emCands(),c=emChosen();
    if(c){const ok=C.filter(x=>x.ok).sort((a,b)=>a.min-b.min),best=ok[0];let p,w;
      if(!c.ok){p=0;w=!c.fuelOk?`Yakıt yetersiz: ${c.k}'e iniş yakıtı ${fmt(c.land)} kg, gereken ${fmt(c.need)} kg.`:!c.wxOk?`${c.k}'te hava, kullanılabilir yaklaşmanın minimalarının altında.`:'Ekip bu meydan için yetkili değil.';}
      else if(best&&c.k===best.k){p=40;w=`Doğru: uygun meydanlar arasında en hızlı ulaşılan (${c.min} dk).`;}
      else if(best&&c.min<=best.min+10){p=30;w=`Uygun ama en yakını değil: ${best.k} ${best.min} dk, seçilen ${c.min} dk.`;}
      else if(c.k===SC.dest){p=IT()==='press'?25:5;w=IT()==='press'?`Yakıt yeterliyse varışa devam yasal olarak mümkün; ama yolcular maske kullandı ve olası yaralanmalar var. Çoğu operatör en yakın uygun meydanı tercih eder (${best?best.k+', '+best.min+' dk':''}).`:`Tıbbi acilde varışa devam (${c.min} dk) hasta için çok uzun; ${best?best.k+' '+best.min+' dk':''}.`;}
      else{p=20;w=`Uygun ama belirgin şekilde daha uzak: ${best?best.k+' '+best.min+' dk':''}, seçilen ${c.min} dk.`;}
      I.push({t:IT()==='medical'?'Diversiyon meydanı (tıbbi acil)':'Diversiyon kararı (basınç kaybı)',c:`${c.k} · ${c.min} dk · iniş yakıtı ${fmt(c.land)} kg`,p,max:40,w});
      I.push({t:'Karar süresi',c:lat.em!=null?`${Math.round(lat.em)} sn`:'—',p:latPts(lat.em,20),max:20,w:'Acil durumda ilk 60 saniye içinde net bir öneri sunmak tam puan; 2 dakikanın üstü ciddi kayıp. Yapılandırılmış karar (T-DODAR) hız kazandırır.'});}
    if(d.co){const it=coItems();let p=0;it.forEach(x=>{const sel=d.co.includes(x.k);if(sel&&x.ok)p++;if(sel&&!x.ok)p--;});const need=it.filter(x=>x.ok).length;const pts=Math.max(0,Math.round(20*p/need));
      I.push({t:'IROPS koordinasyonu',c:it.filter(x=>d.co.includes(x.k)).map(x=>x.t).join(' · ')||'—',p:pts,max:20,w:`Dispeçerin işi yer tarafını harekete geçirmek: ${it.filter(x=>x.ok).map(x=>x.t.toLowerCase()).join('; ')}. ${it.filter(x=>!x.ok).map(x=>'"'+x.t+'"').join(' ve ')} ekibin ya da ATC'nin işidir veya yanlıştır.`});}
    if(S.ff.end){const o=ffOutcome();I.push({t:'Sonuç',c:`${o.land} · iniş yakıtı ${fmt(o.landFuel)} kg · ${o.status}`,p:o.status==='NORMAL'?20:0,max:20,w:o.notes.join(' ')});}
    const total=I.reduce((a,b)=>a+b.p,0),max=I.reduce((a,b)=>a+b.max,0);return {I,total,max};}
  if(d.d1){const o=D1().find(x=>x.k===d.d1);I.push({t:'Sis ilk görüldüğünde (D1)',c:o.t,p:o.p,max:20,w:o.w});}
  if(d.d2){const a=d.d2.alt,e=inflightEval(a);let ap,w;
    if(e.deg){ap=0;w=`Hatalı: ${a}'in ILS'i CAT I'e düşürüldü ve TEMPO sis CAT I minimalarının altında.`;}else if(!e.crewOk){ap=0;w='Ekip bu meydan için yetkili değil.';}
    else if(!e.ok){ap=0;w=`Uçuş içi operasyon minimaları karşılanmıyor.`;}else if(e.margin>=400){ap=25;w=`Sağlam seçim: ${e.best.id} ile geniş marj.`;}
    else{ap=22;w=`Geçerli ama ince marjlı: ${e.best.id} (${e.best.dh} ft / ${e.best.vis} m), hava ${ceilTxt(e.w.ceil)} / ${visTxt(e.w.vis)}. Trend dikkatle izlenmeli.`;}
    I.push({t:'Yeni alternat (D2)',c:a+(d.d2.catTried?' (önce yetkisiz meydan denendi)':''),p:Math.max(0,ap-(d.d2.catTried?5:0)),max:25,w});
    const tb=divFuel(a)+S.P.f.frf,diff=Math.abs(d.d2.bingo-tb);I.push({t:'Bingo fuel hesabı',c:`${fmt(d.d2.bingo)} kg (doğru: ${fmt(tb)} kg)`,p:diff<=80?15:diff<=250?7:0,max:15,w:diff<=80?'Doğru hesap.':'Bingo = yeni alternata alternate fuel + final reserve.'});}
  if(d.d3){const o=ffOutcome(),eat=SC.iro.eat;let p,w;
    if(d.d3==='hold'){p=30;w=`Doğru yöntem: bingo'ya kadar ${Math.round(o.endur)} dk, EAT ${eat} dk.`;}
    else if(d.d3==='now'){p=o.endur>=eat?12:22;w=o.endur>=eat?`Gereksiz erken divert: ${Math.round(o.endur)} dk bekleme hakkı vardı.`:`Savunulabilir; ama bingo'ya kadar beklemek EAT'nin öne çekilmesi şansını korurdu.`;}
    else{p=0;w='Plan continuation bias: bingo geçildikten sonra tek seçenek varış meydanıydı.';}
    I.push({t:'Bekleme stratejisi (D3)',c:D3().find(x=>x.k===d.d3).t,p,max:30,w});
    I.push({t:'Sonuç',c:`${o.land} · iniş yakıtı ${fmt(o.landFuel)} kg · ${o.status}`,p:o.status==='NORMAL'?10:o.status==='MIN FUEL'?3:0,max:10,w:o.notes.join(' ')});}
  const total=I.reduce((a,b)=>a+b.p,0),max=I.reduce((a,b)=>a+b.max,0);return {I,total,max};}
