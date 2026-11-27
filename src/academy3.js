/* ================= AKADEMİ 3 — atölye, soru bankası, deneme sınavları, program ================= */
const ri=(R,a,b)=>a+Math.floor(R()*(b-a+1)),pk=(R,a)=>a[Math.floor(R()*a.length)],rs=(R,a,b,s)=>a+s*Math.floor(R()*((b-a)/s+1));
const fHM=m=>{m=((Math.round(m)%1440)+1440)%1440;return p2(Math.floor(m/60))+':'+p2(m%60);};
const fDur=m=>Math.floor(m/60)+':'+p2(Math.round(m%60));
const parseHM=s=>{s=String(s||'').trim().replace(/[.,]/g,':');let m=s.match(/^(\d{1,2}):?(\d{2})$/);if(!m)return null;return (+m[1])*60+(+m[2]);};
const nf=n=>Math.round(n).toLocaleString('tr-TR');
const isaT=ft=>ft<36089?15-1.98*ft/1000:-56.5;

/* ---------- Alıştırma üreticileri: gen(R) → {html, fields:[{k,label,ans,tol,unit,hm}], sol} ---------- */
const EXS={
time:{t:'UTC ve yerel saat',ref:'1.3',gen(R){const C=[['İstanbul',180],['Londra',0],['Paris',60],['Atina',120],['Lizbon',0],['Moskova',180],['Bakü',240],['Dubai',240],['Delhi',330],['Tokyo',540],['New York',-300],['Kahire',120]];
  let a=pk(R,C),b=pk(R,C);while(b===a)b=pk(R,C);const dep=rs(R,300,1415,5),eet=rs(R,60,660,5);const du=dep-a[1],au=du+eet,al=au+b[1];
  return {html:`${a[0]} (UTC${a[1]>=0?'+':'−'}${fDur(Math.abs(a[1]))}) kalkış yerel <b>${fHM(dep)}</b>. Tahmini uçuş süresi (EET) <b>${fDur(eet)}</b>. Varış ${b[0]} (UTC${b[1]>=0?'+':'−'}${fDur(Math.abs(b[1]))}). Kasım, kış saati uygulanıyor.`,
   fields:[{k:'du',label:'Kalkış UTC',ans:du,hm:1},{k:'au',label:'Varış UTC',ans:au,hm:1},{k:'al',label:'Varış yerel',ans:al,hm:1}],
   sol:`Yerelden UTC'ye: yerel − fark → ${fHM(dep)} ${a[1]>=0?'−':'+'} ${fDur(Math.abs(a[1]))} = <b>${fHM(du)}Z</b>. Varış UTC: ${fHM(du)} + ${fDur(eet)} = <b>${fHM(au)}Z</b>. Varış yerel: UTC + fark → <b>${fHM(al)}</b>${al<0||al>=1440?' (tarih değişir)':''}.`};}},
wind:{t:'Rüzgâr bileşenleri',ref:'1.4',gen(R){const rw=rs(R,10,360,10),wd=rs(R,10,360,10),ws=ri(R,6,34);const th=(wd-rw)*Math.PI/180,h=ws*Math.cos(th),c=ws*Math.sin(th);let ang=((wd-rw)%360+540)%360-180;
  return {html:`Pist <b>${p2(rw/10)}</b> (manyetik ${rw}°). Kule rüzgârı <b>${String(wd).padStart(3,'0')}/${ws} kt</b>.`,
   fields:[{k:'h',label:'Karşı rüzgâr (kuyruk ise negatif)',ans:h,tol:1,unit:'kt'},{k:'c',label:'Yan rüzgâr',ans:Math.abs(c),tol:1,unit:'kt'}],
   sol:`Açı = rüzgâr − pist = ${ang}°. Karşı bileşen = ${ws} × cos ${Math.abs(ang)}° = <b>${h.toFixed(1)} kt</b>${h<0?' (kuyruk rüzgârı)':''}. Yan bileşen = ${ws} × sin ${Math.abs(ang)}° = <b>${Math.abs(c).toFixed(1)} kt</b>. Pratik kural: 30° ≈ yarısı yandan, 45° ≈ %70, 60° ≈ %87.`};}},
tas:{t:'Sıcaklık, TAS ve yer hızı',ref:'1.4',gen(R){const fl=rs(R,280,390,10),dev=ri(R,-10,15),m=rs(R,74,82,1)/100,hw=ri(R,-60,80);const oat=isaT(fl*100)+dev,a=38.967854*Math.sqrt(oat+273.15),tas=m*a;
  return {html:`FL${fl}, ISA${dev>=0?'+':'−'}${Math.abs(dev)}, Mach <b>${m.toFixed(2)}</b>. Seviyede rüzgâr bileşeni <b>${hw>=0?hw+' kt karşı':(-hw)+' kt kuyruk'}</b>.`,
   fields:[{k:'oat',label:'Dış hava sıcaklığı (SAT)',ans:oat,tol:0.6,unit:'°C'},{k:'tas',label:'TAS',ans:tas,tol:3,unit:'kt'},{k:'gs',label:'Yer hızı (GS)',ans:tas-hw,tol:3,unit:'kt'}],
   sol:`ISA sıcaklığı = 15 − 1,98 × ${fl/10} = ${isaT(fl*100).toFixed(1)}°C${fl*100>=36089?' (tropopoz üstü: −56,5°C)':''}; sapma eklenir → <b>${oat.toFixed(1)}°C</b>. Ses hızı a = 38,97 × √(${oat.toFixed(1)} + 273,15) = ${a.toFixed(0)} kt. TAS = ${m.toFixed(2)} × ${a.toFixed(0)} = <b>${tas.toFixed(0)} kt</b>. GS = TAS − karşı rüzgâr = <b>${(tas-hw).toFixed(0)} kt</b>.`};}},
fuel:{t:'Yakıt planı (EASA Basic)',ref:'5.2',gen(R){const trip=rs(R,2400,9000,10),ff=rs(R,2000,2600,50),alt=rs(R,900,2000,10),taxi=rs(R,150,320,10),extra=pk(R,[0,0,300,500,600]);
  const c5=Math.round(trip*0.05),h5=Math.round(ff/12),cont=Math.max(c5,h5),frf=Math.round(ff/2),blk=taxi+trip+cont+alt+frf+extra;
  return {html:`Taxi <b>${taxi} kg</b> · trip <b>${nf(trip)} kg</b> · alternate <b>${nf(alt)} kg</b> · extra <b>${extra} kg</b>${extra?' (beklenen ATC gecikmesi)':''}. Alternatta 1500 ft'te tahmini bekleme yakıt akışı <b>${nf(ff)} kg/saat</b>. Contingency politikası: trip'in %5'i, en az 5 dakikalık bekleme.`,
   fields:[{k:'cont',label:'Contingency',ans:cont,tol:3,unit:'kg'},{k:'frf',label:'Final reserve (30 dk)',ans:frf,tol:3,unit:'kg'},{k:'blk',label:'Asgari blok yakıt',ans:blk,tol:8,unit:'kg'}],
   sol:`Trip'in %5'i = ${c5} kg; 5 dk bekleme = ${nf(ff)}/12 = ${h5} kg → contingency büyük olan: <b>${cont} kg</b>. FRF = 30 dk = ${nf(ff)}/2 = <b>${frf} kg</b>. Blok = taxi + trip + contingency + alternate + FRF + extra = ${taxi} + ${trip} + ${cont} + ${alt} + ${frf} + ${extra} = <b>${nf(blk)} kg</b>. Discretionary kaptanın takdiridir; asgari bloğa girmez.`};}},
wt:{t:'Ağırlık zinciri ve underload',ref:'2.1',gen(R){const dow=rs(R,42800,45200,10),pax=ri(R,120,186),bag=rs(R,900,2600,10),cg=rs(R,0,2800,10),trip=rs(R,3000,7500,10),tof=trip+rs(R,3000,4600,10);
  const pl=pax*84+bag+cg,zfw=dow+pl,tow=zfw+tof,lw=tow-trip,MZ=64300,MT=79000,ML=67400;const u=[MZ-zfw,MT-tow,ML-lw],ul=Math.min(...u),lim=['MZFW','MTOW','MLW'][u.indexOf(ul)];
  return {html:`A320neo: DOW <b>${nf(dow)} kg</b>. ${pax} yolcu (standart kütle 84 kg, el bagajı dahil), bagaj <b>${nf(bag)} kg</b>, kargo <b>${nf(cg)} kg</b>. Takeoff fuel <b>${nf(tof)} kg</b>, trip <b>${nf(trip)} kg</b>. Limitler: MZFW 64.300 · MTOW 79.000 · MLW 67.400 kg.`,
   fields:[{k:'zfw',label:'ZFW',ans:zfw,tol:2,unit:'kg'},{k:'tow',label:'TOW',ans:tow,tol:2,unit:'kg'},{k:'lw',label:'LW',ans:lw,tol:2,unit:'kg'},{k:'ul',label:'Underload (aşımda negatif)',ans:ul,tol:2,unit:'kg'}],
   sol:`Payload = ${pax} × 84 + ${bag} + ${cg} = ${nf(pl)} kg. ZFW = ${nf(dow)} + ${nf(pl)} = <b>${nf(zfw)}</b>. TOW = ZFW + TOF = <b>${nf(tow)}</b>. LW = TOW − trip = <b>${nf(lw)}</b>. Marjlar: MZFW ${nf(u[0])}, MTOW ${nf(u[1])}, MLW ${nf(u[2])} → en küçüğü underload: <b>${nf(ul)} kg</b> (sınırlayan: ${lim})${ul<0?'. Negatif: uçak limit üstünde, yük ya da yakıt azaltılmalı':''}.`};}},
pmin:{t:'Alternat planlama minimaları',ref:'5.3',gen(R){const A=pk(R,[['ILS CAT I','B',200,550],['RNP LPV','B',240,750],['ILS CAT I','B',230,800],['RNP LNAV','A',420,1500],['VOR','A',480,1600],['LOC','A',390,1200]]);
  const b=A[1]==='B',rc=A[2]+(b?200:400),rv=A[3]+(b?800:1500);const fc=rs(R,Math.max(200,rc-300),rc+500,100),fv=pk(R,[1200,1500,2000,2500,3000,3500,4000,5000,6000,8000]);const ok=fc>=rc&&fv>=rv?1:0;
  return {html:`Alternatta kullanılacak yaklaşma: <b>${A[0]}</b> (Tip ${A[1]}), ${b?'DA/H':'MDA/H'} <b>${A[2]} ft</b>, RVR/VIS <b>${A[3]} m</b>. ETA penceresindeki en kötü tahmin: tavan <b>${fc} ft</b>, görüş <b>${fv} m</b>.`,
   fields:[{k:'rc',label:'Gereken tavan',ans:rc,tol:0,unit:'ft'},{k:'rv',label:'Gereken görüş',ans:rv,tol:0,unit:'m'},{k:'ok',label:'Uygun mu? (1 evet, 0 hayır)',ans:ok,tol:0}],
   sol:`Tip ${A[1]} için ekler: ${b?'+200 ft / +800 m':'+400 ft / +1500 m'}. Tavan ≥ ${A[2]} + ${b?200:400} = <b>${rc} ft</b>; görüş ≥ ${A[3]} + ${b?800:1500} = <b>${rv} m</b>. Tahmin ${fc} ft / ${fv} m → <b>${ok?'UYGUN':'UYGUN DEĞİL'}</b>${ok?'':` (${fc<rc?'tavan':''}${fc<rc&&fv<rv?' ve ':''}${fv<rv?'görüş':''} yetersiz)`}.`};}},
taf:{t:'TAF: ETA penceresinde en kötü koşul',ref:'3.2',gen(R){const V=[9999,8000,6000,5000,4000,3000,2500,2000,1500,1200,800,600],Cs=[3000,2500,2000,1500,1200,1000,800,600,500,400,300,200];
  const vi=()=>ri(R,0,4);let bv=V[vi()],bc=Cs[ri(R,0,5)];const imp=R()<0.5;let nv,nc;if(imp){nv=V[Math.max(0,V.indexOf(bv)-ri(R,1,3))];nc=Cs[Math.max(0,Cs.indexOf(bc)-ri(R,1,3))];if(nv===bv&&nc===bc){bv=V[V.indexOf(bv)+2];}}else{nv=V[Math.min(V.length-1,V.indexOf(bv)+ri(R,2,5))];nc=Cs[Math.min(Cs.length-1,Cs.indexOf(bc)+ri(R,2,5))];}
  const b1=ri(R,9,18),b2=b1+2,t1=ri(R,8,19),t2=t1+ri(R,2,4),tv=V[Math.min(V.length-1,Math.max(V.indexOf(bv),V.indexOf(nv))+ri(R,1,3))],tc=Cs[Math.min(Cs.length-1,Math.max(Cs.indexOf(bc),Cs.indexOf(nc))+ri(R,0,3))];
  const eta=rs(R,9*60,20*60,5),wa=eta-60,wb=eta+60;const g=[];if(wa<b2*60)g.push(['ana grup',bv,bc]);if(wb>b1*60)g.push(['BECMG',nv,nc]);if(wb>t1*60&&wa<t2*60)g.push(['TEMPO',tv,tc]);
  const mv=Math.min(...g.map(x=>x[1])),mc=Math.min(...g.map(x=>x[2]));const wx=v=>v>=5000?'':v>=1000?' BR':' FG';const cl=c=>' BKN'+p2(c/100).padStart(3,'0');const D=26,tt=h=>p2(D+Math.floor(h/24))+p2(h%24);
  const taf=`TAF LTXX ${D}0500Z ${D}06/${D+1}12 24008KT ${bv}${wx(bv)}${cl(bc)}\n  BECMG ${tt(b1)}/${tt(b2)} ${nv}${wx(nv)}${cl(nc)}\n  TEMPO ${tt(t1)}/${tt(t2)} ${tv}${tv>=5000?' -RA':tv>=1000?' RA':' FG'}${cl(tc)}`;
  return {html:`<pre class="mono">${taf}</pre>ETA <b>${fHM(eta)}Z</b>. Planlamada ETA ± 1 saatlik pencere esas alınır. TEMPO grubu oraj ya da sağanak içermediği için göz ardı edilemez.`,
   fields:[{k:'v',label:'Planlamada esas görüş',ans:mv,tol:0,unit:'m'},{k:'c',label:'Planlamada esas tavan',ans:mc,tol:0,unit:'ft'}],
   sol:`Pencere ${fHM(wa)}–${fHM(wb)}Z. BECMG bir ${imp?'iyileşme':'kötüleşme'}: ${imp?'iyileşme ancak aralığın sonundan ('+p2(b2)+'00Z) itibaren sayılır, o saate kadar ana grup geçerli':'kötüleşme aralığın başından ('+p2(b1)+'00Z) itibaren sayılır'}. TEMPO ${p2(t1)}–${p2(t2%24)}Z ${wb>t1*60&&wa<t2*60?'pencereyle örtüşüyor':'pencereyle örtüşmüyor'}. Pencerede etkili gruplar: ${g.map(x=>x[0]+' ('+x[1]+' m / '+x[2]+' ft)').join(', ')} → en kötü: <b>${mv} m</b> görüş, <b>${mc} ft</b> tavan.`};}},
bingo:{t:'Bingo ve bekleme süresi',ref:'6.2',gen(R){const fob=rs(R,3000,5600,10),alt=rs(R,900,1800,10),frf=rs(R,1000,1180,10),ff=rs(R,2200,2700,50);const bg=alt+frf,ht=Math.floor((fob-bg)/ff*60);
  return {html:`Uçak varış meydanında bekleme paternine giriyor. FOB <b>${nf(fob)} kg</b>. Bekleme noktasından alternata divert yakıtı <b>${nf(alt)} kg</b>, final reserve <b>${nf(frf)} kg</b>. Bekleme yakıt akışı <b>${nf(ff)} kg/saat</b>.`,
   fields:[{k:'bg',label:'Bingo yakıtı',ans:bg,tol:2,unit:'kg'},{k:'ht',label:'Azami bekleme süresi',ans:ht,tol:1,unit:'dk'}],
   sol:`Bingo = divert yakıtı + FRF = ${alt} + ${frf} = <b>${nf(bg)} kg</b>. Bekleme için kullanılabilir = ${nf(fob)} − ${nf(bg)} = ${nf(fob-bg)} kg → ${nf(fob-bg)} / ${nf(ff)} × 60 = <b>${ht} dk</b> (aşağı yuvarlanır). Bingo'da divert başlamazsa inişte FRF'nin altına düşülür (MAYDAY FUEL riski).`};}},
dist:{t:'Mesafe ve uçuş süresi',ref:'9.1',gen(R){const l1=ri(R,360,520)/10,o1=ri(R,-40,400)/10,l2=Math.min(60,Math.max(30,l1+ri(R,-90,90)/10)),o2=o1+(R()<0.5?-1:1)*ri(R,40,200)/10;const gs=rs(R,380,520,5);
  const dl=Math.abs(l2-l1)*60,dep=Math.abs(o2-o1)*60*Math.cos((l1+l2)/2*Math.PI/180),d=Math.sqrt(dl*dl+dep*dep),t=d/gs*60;const ll=(a,b)=>`${Math.abs(a).toFixed(1)}°${a>=0?'K':'G'} ${Math.abs(b).toFixed(1)}°${b>=0?'D':'B'}`;
  return {html:`A noktası <b>${ll(l1,o1)}</b>, B noktası <b>${ll(l2,o2)}</b>. Orta enlem yöntemiyle mesafeyi bul (1° enlem = 60 NM; boylam farkı × 60 × cos(orta enlem)). Ortalama yer hızı <b>${gs} kt</b>.`,
   fields:[{k:'d',label:'Mesafe',ans:d,tol:Math.max(3,d*0.02),unit:'NM'},{k:'t',label:'Uçuş süresi',ans:t,tol:2,unit:'dk'}],
   sol:`Δenlem = ${Math.abs(l2-l1).toFixed(1)}° × 60 = ${dl.toFixed(0)} NM. Orta enlem ${((l1+l2)/2).toFixed(1)}°, cos = ${Math.cos((l1+l2)/2*Math.PI/180).toFixed(3)}. Departure = ${Math.abs(o2-o1).toFixed(1)}° × 60 × ${Math.cos((l1+l2)/2*Math.PI/180).toFixed(3)} = ${dep.toFixed(0)} NM. Mesafe = √(${dl.toFixed(0)}² + ${dep.toFixed(0)}²) = <b>${d.toFixed(0)} NM</b>. Süre = ${d.toFixed(0)} / ${gs} × 60 = <b>${t.toFixed(0)} dk</b>. (Bu kısa mesafelerde büyük daireye çok yakındır.)`};}},
ftl:{t:'Azami FDP (EASA)',ref:'8.3',gen(R){const rep=rs(R,270,1320,5),sec=ri(R,1,6);const base=ftlBase(rep),mx=Math.max(540,base-30*Math.max(0,sec-2));
  return {html:`Aklimatize ekip, yerel <b>${fHM(rep)}</b>'de rapor veriyor; <b>${sec}</b> sektör planlı. Bölünmüş görev, kaptan takdiri ya da uzatma yok.`,
   fields:[{k:'mx',label:'Azami FDP',ans:mx,hm:1,dur:1},{k:'end',label:'Son on-block için en geç saat (yerel)',ans:rep+mx,hm:1}],
   sol:`Rapor ${fHM(rep)} için 1–2 sektör değeri: <b>${fDur(base)}</b>. ${sec>2?`${sec-2} ek sektör × 30 dk = ${fDur(30*(sec-2))} düşülür`:'Sektör düşümü yok'}${base-30*Math.max(0,sec-2)<540?'; sonuç 9:00 tabanının altına inemez':''} → <b>${fDur(mx)}</b>. En geç on-block: ${fHM(rep)} + ${fDur(mx)} = <b>${fHM(rep+mx)}</b>.`};}},
fl:{t:'Manyetik rota ve seviye seçimi',ref:'9.1',gen(R){const tt=ri(R,0,359),v=ri(R,2,9)*(R()<0.5?1:-1),cap=pk(R,[310,330,340,350,360,370,380,390]);const mt=((tt-v)%360+360)%360;const east=mt<180;
  const all=east?[250,270,290,310,330,350,370,390,410]:[260,280,300,320,340,360,380,400];const fl=Math.max(...all.filter(f=>f<=cap));
  return {html:`Rota segmentinin gerçek yönü <b>${p2(tt).padStart(3,'0')}°</b>, manyetik sapma <b>${Math.abs(v)}° ${v>0?'doğu':'batı'}</b>. MEL kalemi nedeniyle uçak en fazla <b>FL${cap}</b>'a çıkabiliyor. RVSM sahası, yarım daire kuralı (ICAO).`,
   fields:[{k:'mt',label:'Manyetik rota',ans:mt,tol:0,unit:'°'},{k:'fl',label:'Kullanılabilecek en yüksek seviye (FL)',ans:fl,tol:0}],
   sol:`${v>0?'Doğu sapma çıkarılır':'Batı sapma eklenir'}: ${tt} ${v>0?'−':'+'} ${Math.abs(v)} = <b>${mt}°</b>. ${east?'000–179° (doğu yönlü): tek binler (FL290, 310, 330…)':'180–359° (batı yönlü): çift binler (FL300, 320, 340…)'}. FL${cap} ve altındaki en yüksek uygun seviye: <b>FL${fl}</b>.`};}}
};
function ftlBase(r){r=((r%1440)+1440)%1440;if(r>=360&&r<810)return 780;if(r>=810&&r<1020)return 765-15*Math.floor((r-810)/30);if(r>=300&&r<360)return 720+15*Math.floor((r-300)/15);return 660;}
const EX_CORE=['fplan','fuel','cg','pmin','taf','bingo','pet','wtri','ftl','time'];
const mkEx=(t,seed)=>Object.assign({t,seed},EXS[t].gen(rng(seed)));
function gradeEx(ex,ans){let ok=0;const r=ex.fields.map(f=>{const raw=ans[f.k];let v=f.hm?parseHM(raw):(raw===''||raw==null?null:+String(raw).replace(',','.'));let good=false;
   if(v!=null&&!isNaN(v)){if(f.hm){const A=f.dur?f.ans:((f.ans%1440)+1440)%1440,V=f.dur?v:((v%1440)+1440)%1440;let df=Math.abs(V-Math.round(A));if(!f.dur)df=Math.min(df,1440-df);good=df<=(f.tol||0);}else good=Math.abs(v-f.ans)<=(f.tol||0)+1e-9;}if(good)ok++;return good;});return {r,ok,n:ex.fields.length,pct:ok/ex.fields.length};}
const ansTxt=f=>f.hm?(f.dur?fDur(Math.round(f.ans)):fHM(Math.round(f.ans))):(Number.isInteger(f.ans)?nf(f.ans):(+f.ans).toFixed(1).replace('.',','))+(f.unit?' '+f.unit:'');

const X_BANK=[];
/* ---------- Soru erişimi ---------- */
function getQ(id){const p=id.split(':');if(p[0]==='L'){const l=lessonById(p[1]);const Q=l&&l.quiz[+p[2]];return Q&&{q:Q.q,opts:Q.opts,a:Q.a,why:Q.why,mod:l.mod,src:'Ders '+l.id,en:l.mod==='m14'};}
  const B=p[0]==='E'?EN_BANK:X_BANK,Q=B[+p[1]];return Q&&{q:Q.q,opts:Q.opts,a:Q.a,why:Q.why,mod:Q.m,src:p[0]==='E'?'İngilizce bankası':'Ek soru',en:p[0]==='E'};}
const shuf=(a,R)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const EXK={th:{t:'Teori sınavı: tam format',n:120,en:48,dur:150,d:'SHGM formatında: 120 soru, 2 saat 30 dakika, en az %40 İngilizce.'},thS:{t:'Teori sınavı: kısa deneme',n:40,en:16,dur:50,d:'Aynı karışımla 40 soru, 50 dakika. Hızlı ölçüm için.'},pr:{t:'Uygulama sınavı',n:10,dur:90,d:'10 yazılı hesap sorusu, 90 dakika. Her soru 10 puan; kısmi puan verilir.'}};
function buildExam(k){const seed=(Date.now()%2147483647)>>>0,R=rng(seed),K=EXK[k];
  if(k==='pr')return {k,seed,ex:EX_CORE.map((t,i)=>({t,seed:seed+i*7919})),ans:{},cur:0,t0:Date.now(),dur:K.dur};
  const tr=[];L.filter(l=>l.mod!=='m14').forEach(l=>l.quiz.forEach((_,i)=>tr.push('L:'+l.id+':'+i)));X_BANK.forEach((_,i)=>tr.push('X:'+i));const en=EN_BANK.map((_,i)=>'E:'+i);L.filter(l=>l.mod==='m14').forEach(l=>l.quiz.forEach((_,i)=>en.push('L:'+l.id+':'+i)));
  const ids=shuf([...shuf(en,R).slice(0,K.en),...shuf(tr,R).slice(0,K.n-K.en)],R);return {k,seed,ids,perm:ids.map((id,i)=>shuf([0,1,2,3].slice(0,getQ(id).opts.length),rng(seed+i))),ans:{},cur:0,t0:Date.now(),dur:K.dur};}
function examResult(E){if(E.k==='pr'){const rows=E.ex.map((x,i)=>{const ex=mkEx(x.t,x.seed),g=gradeEx(ex,E.ans[i]||{});return {t:EXS[x.t].t,pts:Math.round(g.pct*100)/10,g};});const s=Math.round(rows.reduce((a,r)=>a+r.pts,0));return {score:s,rows};}
  const by={};let ok=0;E.ids.forEach((id,i)=>{const Q=getQ(id),good=E.ans[i]===Q.a;if(good)ok++;const m=Q.en?'EN':Q.mod;by[m]=by[m]||[0,0];by[m][1]++;if(good)by[m][0]++;});return {score:Math.round(ok/E.ids.length*100),ok,n:E.ids.length,by};}
function finishExam(){const E=PR.exam;if(!E||E.res)return;E.res=examResult(E);if(E.k!=='pr')E.ids.forEach((id,i)=>{const Q=getQ(id);if(E.ans[i]!=null)srsRecord(id,E.ans[i]===Q.a);else srsRecord(id,false);});E.t1=Date.now();PR.examHist=PR.examHist||[];PR.examHist.unshift({date:new Date().toISOString().slice(5,10).split('-').reverse().join('.'),k:E.k,score:E.res.score,pass:E.res.score>=75,min:Math.round((E.t1-E.t0)/60000)});PR.examHist=PR.examHist.slice(0,30);}
const exLeft=E=>Math.max(0,E.dur*60-Math.floor((Date.now()-E.t0)/1000));
const fmtLeft=s=>Math.floor(s/3600)+':'+p2(Math.floor(s%3600/60))+':'+p2(s%60);

/* ---------- Alıştırma kartı ---------- */
function exCard(ex,ans,scope,idx,show){const g=show?gradeEx(ex,ans):null;
  return `<div class="card ex"><div class="wxhead"><b>${EXS[ex.t].t}</b><span class="note">Ders ${EXS[ex.t].ref} · #${ex.seed%100000}</span></div><div class="exq">${ex.html}</div>
  <div class="exf">${ex.fields.map((f,i)=>`<label class="${g?(g.r[i]?'okf':'badf'):''}"><span>${f.label}${f.unit?` <i>(${f.unit})</i>`:''}${f.hm?' <i>(SS:DD)</i>':''}</span><input ${f.hm?'type="text" inputmode="numeric" placeholder="SS:DD"':'type="number" step="any"'} data-in="${scope}" data-i="${idx}" data-k="${f.k}" value="${ans[f.k]!=null?esc(String(ans[f.k])):''}" ${g&&scope==='exf'?'disabled':''}>${g?`<em>${g.r[i]?'✓':'✗ doğru: '+ansTxt(f)}</em>`:''}</label>`).join('')}</div>
  ${g?`<div class="dec sol"><b>Çözüm.</b> ${ex.sol}</div>`:''}</div>`;}

/* ---------- Sayfalar ---------- */
const PHASES=[
 {t:'Oryantasyon ve havacılık dili',h:12,ls:['1.1','1.2','1.3','1.5','1.4','1.6','12.1','14.1'],d:'Mesleği, OCC\'yi, havacılık dilini ve altimetriyi tanı.'},
 {t:'Hava hukuku ve mevzuat',h:14,ls:['8.1','8.2','8.4','8.5','8.3'],d:'Kuralların nereden geldiğini, Türkiye\'deki karşılıklarını ve dispeçeri bağlayan maddeleri öğren.'},
 {t:'Seyrüsefer, hava sahası ve havacılık bilgisi',h:20,ls:['9.1','9.5','9.2','9.3','9.4','9.6','4.1','4.2','4.3','14.2'],d:'Haritalar, rüzgâr üçgeni, PET/PNR, okyanus, NOTAM, slot ve uçuş planı.'},
 {t:'Meteoroloji',h:16,ls:['3.6','3.1','3.2','3.3','3.7','3.4','3.5'],d:'Atmosferden METAR/TAF\'a, oradan tehlikeli havaya ve düşük görüşe.'},
 {t:'Uçak, performans, ağırlık-denge',h:16,ls:['2.7','2.1','2.6','2.4','2.2','2.3','2.5'],d:'Uçağın sınırlarını ve MEL\'in plana etkisini oku.'},
 {t:'Uçuş planlama ve yakıt',h:22,ls:['5.1','5.2','5.3','5.4','5.5','5.6','5.7','6.4','14.3'],d:'Mesleğin çekirdeği. Ardından eğitim görevini ve ilk rastgele görevleri yap.',prac:['tut']},
 {t:'Uçuş takibi, haberleşme ve acil durumlar',h:16,ls:['11.1','11.2','6.1','6.2','6.3','10.1','10.2','10.3','10.4'],d:'Kalkıştan sonra: izleme, mesajlar, IROPS, DG, güvenlik, kış ve kriz.',prac:['iro']},
 {t:'İnsan faktörleri ve vaka analizleri',h:12,ls:['7.1','7.2','7.3','13.1','13.2','13.3','13.4'],d:'Karar kalitesi, yanlılıklar, TEM ve gerçek olaylardan çıkan dersler. Psikoloji bölümündeki yazılar bu aşamayı tamamlar.'},
 {t:'Uygulama ve sınav hazırlığı',h:24,ls:[],d:'Atölyede her hesap türünü otomatikleştir, deneme sınavlarını geç.',prac:['ws','pr','th']}];
function wsAcc(t){const s=(PR.ws&&PR.ws.st&&PR.ws.st[t])||[0,0];return s[0]?s[1]/s[0]:0;}
function readiness(){const lsDone=L.filter(lessonDone).length;const H=PR.hist||[];const types=new Set(H.filter(h=>h.total>=80).map(h=>h.route));const eh=PR.examHist||[];
  return [{t:'Tüm dersler ve testleri',ok:lsDone===L.length,v:`${lsDone}/${L.length}`},
   {t:'Eğitim görevi tamamlandı',ok:H.some(h=>/431/.test(h.flight)),v:H.some(h=>/431/.test(h.flight))?'tamam':'—'},
   {t:'En az 6 görev, toplam puan ≥ 80',ok:H.filter(h=>h.total>=80).length>=6,v:`${H.filter(h=>h.total>=80).length}/6`},
   {t:'Atölye: uygulama sınavındaki 10 temel türün her birinde ≥ 3 deneme ve ≥ %80',ok:EX_CORE.every(t=>(PR.ws&&PR.ws.st&&PR.ws.st[t]||[0])[0]>=3&&wsAcc(t)>=0.8),v:`${EX_CORE.filter(t=>(PR.ws&&PR.ws.st&&PR.ws.st[t]||[0])[0]>=3&&wsAcc(t)>=0.8).length}/10`},
   {t:'Uygulama denemesi ≥ 75',ok:eh.some(e=>e.k==='pr'&&e.pass),v:(eh.find(e=>e.k==='pr')||{}).score??'—'},
   {t:'Tam format teori denemesi ≥ 75',ok:eh.some(e=>e.k==='th'&&e.pass),v:(eh.find(e=>e.k==='th')||{}).score??'—'}];}
function programHTML(){const rd=readiness(),nOk=rd.filter(r=>r.ok).length,tot=PHASES.reduce((a,p)=>a+p.h,0);
  const ph=PHASES.map((p,i)=>{const d=p.ls.filter(id=>{const l=lessonById(id);return l&&lessonDone(l);}).length;const pct=p.ls.length?d/p.ls.length:0;
   const pr=(p.prac||[]).map(x=>({tut:`<button class="btn sm" data-act="take" data-i="-1">Eğitim görevi</button>`,iro:`<button class="btn sm" data-act="mode" data-m="base">Üs: IROPS görevleri</button>`,ws:`<button class="btn sm" data-act="apage" data-p="ws">Uygulama atölyesi</button>`,pr:`<button class="btn sm" data-act="apage" data-p="exam">Uygulama denemesi</button>`,th:`<button class="btn sm" data-act="apage" data-p="exam">Teori denemesi</button>`})[x]).join(' ');
   return `<div class="card phz"><div class="phn">${i+1}</div><div><div class="wxhead"><b>${p.t}</b><span class="note">~${p.h} saat</span></div><p class="note" style="margin:2px 0 8px">${p.d}</p>
   ${p.ls.length?`<div class="bar"><i style="width:${pct*100}%"></i></div><div class="chips">${p.ls.map(id=>{const l=lessonById(id);return l?`<button class="chip ${lessonDone(l)?'done':''}" data-act="lesson" data-id="${id}">${id} ${l.t}</button>`:'';}).join('')}</div>`:''}${pr?`<div class="prc">${pr}</div>`:''}</div></div>`;}).join('');
  return `<p class="crumb">Akademi · Program</p><h1>Sıfırdan dispeçerliğe: eğitim programı</h1>
  <p class="lede">Bu program, hiç bilgisi olmayan birini uçuş harekât uzmanı lisans kursunun teorik müfredatına, pratik hesaplarına ve sınav formatına hazırlar. Toplam ~${tot} saatlik çalışma öngörür.</p>
  <div class="card legal"><b>Önemli: bu site bir lisans vermez.</b> Türkiye'de dispeçer olarak çalışmak için SHGM yetkili bir eğitim kuruluşunda kursu tamamlamak (taslak yönetmeliğe göre deneyimsiz aday için en az 285 saat teori), LOFT ve 13 haftalık iş başında eğitimi bitirmek ve SHGM teori ve uygulama sınavlarından en az 75 almak gerekir. Bu program o yolu hızlandırır ve sağlamlaştırır; yerini tutmaz. Ayrıntı: <button class="lnk" data-act="lesson" data-id="12.1">Ders 12.1</button>.</div>
  <div class="card"><div class="wxhead"><b>Hazırlık göstergesi</b><span class="pill ${nOk===rd.length?'p-ok':'p-warn'}">${nOk}/${rd.length}</span></div>
  ${rd.map(r=>`<div class="rdy ${r.ok?'ok':''}"><span class="ck">${r.ok?'✓':''}</span><span>${r.t}</span><b class="mono">${r.v}</b></div>`).join('')}
  <p class="note" style="margin:8px 0 0">Tümü tamamlandığında lisans kursuna ve iş görüşmesindeki teknik sorulara güçlü bir temelle girersin. Gerçek operasyon deneyimi yalnızca OJT ile kazanılır.</p></div>
  <svg class="road" viewBox="0 0 720 96" aria-label="Lisans yolu"><g class="dgf">${[['Bu akademi','teori + pratik hazırlık'],['Yetkili kurs','≥285 s teori'],['LOFT','4 s simülatör'],['OJT','13 hafta'],['SHGM sınavları','teori + uygulama ≥75'],['Lisans','2 yıl geçerli']].map(([a,b],i)=>`<rect x="${6+i*119}" y="18" width="108" height="56" rx="8" class="${i===0?'b3':i===5?'b4':'b1'}"/><text x="${60+i*119}" y="42" text-anchor="middle" class="tb">${a}</text><text x="${60+i*119}" y="60" text-anchor="middle" class="ts">${b}</text>${i<5?`<line x1="${114+i*119}" y1="46" x2="${125+i*119}" y2="46" class="lb"/>`:''}`).join('')}</g></svg>
  <h2>Aşamalar</h2>${ph}`;}
const WS_ORDER=['fplan','fuel','bingo','wt','cg','ldg','pmin','taf','metar','notam','time','wind','wtri','tas','da','dist','pet','fl','ftl'];
function wsHTML(){PR.ws=PR.ws||{t:'time',seed:1,ans:{},chk:false,st:{}};const W=PR.ws,ex=mkEx(W.t,W.seed);
  return `<p class="crumb">Akademi · Uygulama atölyesi</p><h1>Uygulama atölyesi</h1><p class="lede">Dispeçerin her gün yaptığı hesaplar, her seferinde yeni sayılarla. Uygulama sınavı bu türlerden oluşur.</p>
  <div class="wst">${WS_ORDER.filter(t=>EXS[t]).map(t=>{const s=W.st[t]||[0,0];return `<button class="wsb ${W.t===t?'on':''}" data-act="wsnew" data-t="${t}"><b>${EXS[t].t}</b><span>${s[0]?`${s[0]} deneme · %${Math.round(s[1]/s[0]*100)}`:'denenmedi'}</span></button>`;}).join('')}</div>
  ${exCard(ex,W.ans,'wsf',0,W.chk)}
  <div class="nav"><span>${W.chk?'':`<button class="btn pri" data-act="wschk">Kontrol et</button>`}</span><button class="btn" data-act="wsnew" data-t="${W.t}">Yeni soru →</button></div>
  <p class="note">Hesap makinesi kullanabilirsin; sınavda da serbesttir. Saatleri SS:DD biçiminde yaz (ör. 07:45).</p>`;}
function examHTML(){const E=PR.exam;
  if(!E){const eh=PR.examHist||[];return `<p class="crumb">Akademi · Deneme sınavları</p><h1>Deneme sınavları</h1><p class="lede">SHGM uçuş harekât uzmanı sınavlarının formatında çalış. Geçme notu her iki sınavda da 75.</p>
   ${Object.entries(EXK).map(([k,K])=>`<div class="card"><div class="wxhead"><b>${K.t}</b><span class="note">${K.dur} dk</span></div><p style="margin:4px 0 10px">${K.d}</p><button class="btn pri" data-act="exstart" data-k="${k}">Başla</button></div>`).join('')}
   <p class="note">Soru havuzu: ${L.reduce((a,l)=>a+l.quiz.length,0)+X_BANK.length} Türkçe, ${EN_BANK.length} İngilizce soru. Her denemede yeniden karıştırılır. Format, 2020 tarihli SHY-UHU taslağına dayanır.</p>
   ${eh.length?`<h2>Geçmiş</h2><div class="card"><table class="t"><tr><th>Tarih</th><th>Sınav</th><th class="r">Süre</th><th class="r">Puan</th><th></th></tr>${eh.map(e=>`<tr><td>${e.date}</td><td>${EXK[e.k].t}</td><td class="r">${e.min} dk</td><td class="r mono">${e.score}</td><td><span class="pill ${e.pass?'p-ok':'p-bad'}">${e.pass?'GEÇTİ':'KALDI'}</span></td></tr>`).join('')}</table></div>`:''}`;}
  const K=EXK[E.k];
  if(E.res){const r=E.res,pass=r.score>=75;let body='';
   if(E.k==='pr')body=`<div class="card"><table class="t"><tr><th>#</th><th>Soru</th><th class="r">Puan</th></tr>${r.rows.map((x,i)=>`<tr><td>${i+1}</td><td>${x.t}</td><td class="r mono">${x.pts.toFixed(1)} / 10</td></tr>`).join('')}</table></div><h2>Çözümler</h2>${E.ex.map((x,i)=>exCard(mkEx(x.t,x.seed),E.ans[i]||{},'exf',i,true)).join('')}`;
   else{const wr=E.ids.map((id,i)=>[getQ(id),i]).filter(([Q,i])=>E.ans[i]!==Q.a);
    body=`<div class="card"><b>Modüllere göre</b>${Object.entries(r.by).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1]).map(([m,v])=>`<div class="trow"><span>${m==='EN'?'İngilizce sorular':(MODS.indexOf(modById(m))+1)+' · '+modById(m).t}</span><div class="bar"><i class="${v[0]/v[1]<0.75?'hot':''}" style="width:${v[0]/v[1]*100}%"></i></div><b class="mono">${v[0]}/${v[1]}</b></div>`).join('')}</div>
    <h2>Yanlış ve boş bırakılanlar (${wr.length})</h2>${wr.map(([Q,i])=>`<div class="card q"><p class="note" style="margin:0">${Q.src}</p><p>${Q.q}</p><p>${E.ans[i]!=null?`Senin cevabın: <s>${Q.opts[E.ans[i]]}</s><br>`:'<i>Boş</i><br>'}Doğru: <b>${Q.opts[Q.a]}</b></p><div class="why">${Q.why}</div></div>`).join('')}`;}
   return `<p class="crumb">Akademi · Deneme sınavları</p><h1>${K.t}: sonuç</h1><div class="card res ${pass?'pass':'fail'}"><div class="big mono">${r.score}</div><div><b>${pass?'GEÇTİ':'KALDI'}</b> · geçme notu 75${E.k!=='pr'?` · ${r.ok}/${r.n} doğru`:''} · ${Math.round((E.t1-E.t0)/60000)} dk</div></div>${body}
   <div class="nav"><button class="btn" data-act="exquit">Sınav listesine dön</button><button class="btn pri" data-act="exstart" data-k="${E.k}">Yeni deneme</button></div>`;}
  const N=E.k==='pr'?E.ex.length:E.ids.length,i=E.cur,left=exLeft(E);let q;
  if(E.k==='pr'){const x=E.ex[i];q=exCard(mkEx(x.t,x.seed),E.ans[i]||{},'exf',i,false);}
  else{const Q=getQ(E.ids[i]),pm=E.perm[i];q=`<div class="card q exam ${Q.en?'en':''}" ${Q.en?'lang="en"':''}><p class="note" style="margin:0">Soru ${i+1} / ${N}${Q.en?' · English':''}</p><p class="qq">${Q.q}</p><div class="opts">${pm.map((oi,j)=>`<button data-act="exans" data-o="${oi}" class="${E.ans[i]===oi?'sel':''}"><span class="mono">${'ABCD'[j]})</span> ${Q.opts[oi]}</button>`).join('')}</div></div>`;}
  const nAns=E.k==='pr'?E.ex.filter((_,j)=>E.ans[j]&&Object.values(E.ans[j]).some(v=>v!==''&&v!=null)).length:Object.keys(E.ans).length;
  return `<div class="exbar"><b>${K.t}</b><span>${nAns}/${N} cevaplandı</span><span class="exclk mono ${left<300?'warn':''}" id="extime">${fmtLeft(left)}</span></div>${q}
  <div class="nav">${i>0?`<button class="btn" data-act="exgo" data-i="${i-1}">← Önceki</button>`:'<span></span>'}${i<N-1?`<button class="btn" data-act="exgo" data-i="${i+1}">Sonraki →</button>`:`<button class="btn pri" data-act="exfin">Sınavı bitir</button>`}</div>
  <div class="card"><div class="exgrid">${Array.from({length:N},(_,j)=>{const a=E.k==='pr'?(E.ans[j]&&Object.values(E.ans[j]).some(v=>v!==''&&v!=null)):E.ans[j]!=null;return `<button data-act="exgo" data-i="${j}" class="${j===i?'cur':''} ${a?'ans':''}">${j+1}</button>`;}).join('')}</div>
  <div class="nav" style="margin-top:10px"><button class="btn sm" data-act="exquit">Sınavı iptal et</button><button class="btn sm" data-act="exfin">Sınavı bitir</button></div></div>`;}
setInterval(()=>{const E=PR.exam;if(!E||E.res)return;const el=$('extime');const s=exLeft(E);if(el){el.textContent=fmtLeft(s);el.classList.toggle('warn',s<300);}if(s<=0){finishExam();save();if(PR.mode==='acad'&&PR.apage==='exam')render();}},1000);
