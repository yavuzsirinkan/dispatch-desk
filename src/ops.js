/* ================= OPERASYONEL KARAR ANLARI: ATFM slotu (CTOT), ekip görev süresi (FDP), tankering ================= */
const DLY_USD=90;
function opsInit(X){if(!X||X.kind==='tutorial'||X.ops!==undefined)return X;const r=rng((X.seed||1)*7+101),ri=(a,b)=>a+Math.floor(r()*(b-a+1)),pk=a=>a[Math.floor(r()*a.length)];
 const u=r();const kind=u<0.36?'ctot':u<0.68?'fdp':'tank';X.ops=null;
 if(kind==='ctot'){const fl=X.def.fl;const hit=(rt)=>{if(!X.sigmet)return false;const pts=X.routes[rt].pts.map(p=>[p[1],p[2]]);if(!pathHits(pts,X.sigmet.poly))return false;return X.sigmet.kind==='TS'?true:(fl>=X.sigmet.base&&fl<=X.sigmet.top);};
   const tA=computeTripSC(X,'A',fl,72000).trip;const cand=['B','C'].filter(k=>!hit(k)).map(k=>({k,t:computeTripSC(X,k,fl,72000).trip})).sort((a,b)=>a.t-b.t)[0];
   let reg=cand&&!hit('A')&&r()<0.6?'enr':'arr';const d0=ri(6,13)*5;const mid=X.routes.A.pts[3];const F=nearestFIR(mid[1],mid[2]);
   const o={kind,reg,d0,eobt:X.std,fir:F[0],firName:F[1],reason:reg==='enr'?pk(['ATC kapasitesi','ATC personel durumu','hava (oraj hücreleri)']):pk(['varış kapasitesi (hava)','varış kapasitesi (pist bakımı)','varış kapasitesi (yoğun trafik)'])};
   if(reg==='enr'){o.rr=cand.k;o.extra=Math.max(60,Math.round((cand.t-tA)/10)*10);const good=r()<0.55;if(good)o.d1=ri(0,2)*5;else{const sm=Math.floor(o.extra*X.fuelPrice/90);o.d1=Math.max(0,o.d0-5*Math.max(0,Math.floor((sm-1)/5)));}}
   else{o.rr=cand?cand.k:(X.routes.B?'B':'C');o.extra=cand?Math.max(60,Math.round((cand.t-tA)/10)*10):300;o.d1=o.d0;}
   const cAcc=o.d0*90,cRr=o.d1*90+o.extra*X.fuelPrice;o.cost={acc:Math.round(cAcc),re:Math.round(cRr)};o.best=reg==='enr'&&cRr<cAcc?'re':'acc';if(o.best==='re')o.refRoute=o.rr;X.ops=o;}
 if(kind==='fdp'){const repL=pk([300,330,345,360,420,480,540,600,690,780,840]);const n=pk([3,4,4]);const k=n-1;const max=Math.max(540,ftlBase(repL)-30*Math.max(0,n-2));const slack=ri(2,8)*5;const exc=ri(3,14)*5;const dly=slack+exc;
   X.ops={kind,repL,repU:(repL-180+1440)%1440,n,k,max,plan:max-slack,dly,exc,cause:pk(['hidrolik sistem kontrolü','yakıt miktar göstergesi arızası','kabin basınç kontrol ünitesi değişimi','fren aşınma ölçümü'])};}
 if(kind==='tank'){const h=Math.max(1.2,((X.refEta||X.std+150)-X.std)/60);const be=1+X.carryPct*h;const prof=r()<0.6;const ratio=prof?be+0.06+r()*0.22:0.97+r()*Math.max(0.02,be-1.01);
   X.ops={kind,h,be:+be.toFixed(3),prof,pDest:+(X.fuelPrice*ratio).toFixed(2)};X.pDest=X.ops.pDest;}
 return X;}
const OPSN={ctot:'ATFM slotu (CTOT)',fdp:'Ekip görev süresi (FDP)',tank:'Tankering kararı'};
const OPSSTEP={ctot:4,fdp:8,tank:6};
const opsPending=()=>!!(SC&&SC.ops&&S&&!S.opsC);
const hmm=m=>`${Math.floor(m/60)}:${p2(Math.round(m%60))}`;
function tankLim(){const s=Object.assign({},S,{fuel:Object.assign({},S.fuel,{tank:0})});const p=computePlan(s);
 const lim=[['MLW',AC.MLW-p.lw],['MTOW',AC.MTOW-p.tow],['yakıt kapasitesi',fuelCap()-p.block]].sort((a,b)=>a[1]-b[1])[0];return {max:Math.max(0,Math.floor(lim[1]/100)*100),by:lim[0],p,ret:Math.round(p.t.trip/100)*100};}
function opsOptions(){const o=SC.ops;if(!o)return [];
 if(o.kind==='ctot'){const rn=SC.routes[o.rr].name.replace(/^Rota [A-C] — /,'');return [
   {k:'re',t:`Kısıtlı alandan kaçınan Rota ${o.rr}'yi (${rn}) dosyala ve yeni slot iste`,s:o.reg==='enr'?`Rota ${o.rr}: trip yaklaşık +${fmt(o.extra)} kg, beklenen yeni CTOT gecikmesi ${o.d1} dk.`:`Rota ${o.rr}: trip yaklaşık +${fmt(o.extra)} kg.`},
   {k:'acc',t:'Slotu kabul et; ekibi, istasyonu ve crew control\'ü bilgilendir, hazır olunca REA iste',s:`Gecikme ${o.d0} dk.`},
   {k:'ign',t:'Slotu dikkate alma; uçağı EOBT\'de hazırla, kalkış sırasını kule ayarlar',s:''}];}
 if(o.kind==='fdp')return [
   {k:'cc',t:'Crew control\'e hemen bildir, yedek ekip seçeneğini başlat; uzatma kararını kaptana bırak ve baskı yapma',s:''},
   {k:'ask',t:'Programı korumak için kaptandan takdir yetkisini kullanmasını iste',s:''},
   {k:'cnl',t:'Dönüş seferini hemen iptal ettir',s:''},
   {k:'none',t:'Bir şey yapma; görev süresi crew control\'ün işi',s:''}];
 if(o.kind==='tank'){const T=tankLim();return [
   {k:'no',t:'Tankering yapma',s:'Varışta yakıtı yerel fiyattan al.',amt:0},
   {k:'max',t:`Limitlere kadar tanker et: ${fmt(T.max)} kg`,s:`Sınırlayan: ${T.by}.`,amt:T.max},
   {k:'full',t:`Dönüş yakıtının tamamını taşı: ${fmt(T.ret)} kg`,s:'Dönüş seferi için tahmini trip.',amt:T.ret}];}
 return [];}
function opsScore(){const o=SC&&SC.ops;if(!o)return null;const c=S&&S.opsC;if(!c)return 0;
 if(o.kind==='ctot'){if(c.k==='ign')return 0;if(c.k===o.best)return 100;return o.reg==='arr'?30:50;}
 if(o.kind==='fdp')return {cc:100,cnl:40,ask:30,none:0}[c.k];
 if(o.kind==='tank'){if(o.prof)return c.k==='max'?100:c.k==='no'?50:(c.over?0:70);return c.k==='no'?100:c.k==='max'?(c.amt>0?20:100):(c.over?0:10);}
 return null;}
function opsFacts(){const o=SC.ops;
 if(o.kind==='ctot')return `<div class="slip mono">-TITLE SAM -ARCID ${SC.callsign.replace('LODOS ','LDS')} -ADEP ${SC.base} -ADES ${SC.dest} -EOBT ${hhmm(o.eobt)} -CTOT ${hhmm(o.eobt+SC.taxiExpMin+o.d0)} -REGUL ${o.reg==='enr'?o.fir+'U':SC.dest+'A'} -REGCAUSE ${o.reg==='enr'?'CE':'WA'}</div>
  <p>Network Manager bu uçuş için bir kalkış slotu verdi. Kısıt: <b>${o.reg==='enr'?`${o.firName} FIR üst sektörleri (yol üstü), ${o.reason}`:`${SC.dest} ${o.reason}`}</b>. Beklenen gecikme <b>${o.d0} dk</b>.</p>
  <table class="t mini"><tr><td>Rötar maliyeti (temsili)</td><td class="r">${DLY_USD} USD/dk</td></tr><tr><td>Yakıt fiyatı</td><td class="r">${SC.fuelPrice.toFixed(2).replace('.',',')} USD/kg</td></tr><tr><td>Slot toleransı</td><td class="r">CTOT −5 / +10 dk</td></tr></table>`;
 if(o.kind==='fdp')return `<div class="slip mono">CREW CONTROL: ${SC.flight} EKİBİ · RAPOR ${hhmm(o.repU)}Z (${hhmm(o.repL)} YEREL) · BUGÜN ${o.n} SEKTÖR · BU UÇUŞ ${o.k}. SEKTÖR<br>MCC: ${o.cause.toUpperCase()} · TAHMİNİ GECİKME ${o.dly} DK</div>
  <p>Ekip rapor verdikten <b>sonra</b> ortaya çıkan teknik bir gecikme var. Ekip aklimatize; günün son sektörü dönüş seferi.</p>
  <table class="t mini"><tr><td>Azami günlük FDP (ORO.FTL.205, ${o.n} sektör, rapor ${hhmm(o.repL)} yerel)</td><td class="r"><b>${hmm(o.max)}</b></td></tr><tr><td>Planlanan FDP</td><td class="r">${hmm(o.plan)}</td></tr><tr><td>Gecikmeyle beklenen FDP</td><td class="r"><b>${hmm(o.plan+o.dly)}</b></td></tr><tr><td>Aşım</td><td class="r"><b>${o.exc} dk</b></td></tr></table>`;
 if(o.kind==='tank'){const T=tankLim();const s=o.pDest-SC.fuelPrice*o.be;return `<div class="slip mono">FUEL DESK: ${SC.base} ${SC.fuelPrice.toFixed(2)} USD/KG · ${SC.dest} ${o.pDest.toFixed(2)} USD/KG · DÖNÜŞ SEKTÖRÜ TRIP ≈ ${fmt(T.ret)} KG</div>
  <p>Varış meydanında yakıt fiyatı farklı. Fazla yakıt taşımak, taşınan her kilo için ek yakıt yakmak demektir.</p>
  <table class="t mini"><tr><td>Fiyat oranı (varış / kalkış)</td><td class="r"><b>${(o.pDest/SC.fuelPrice).toFixed(3).replace('.',',')}</b></td></tr><tr><td>Uçuş süresi</td><td class="r">${hmm(Math.round(o.h*60))}</td></tr><tr><td>Taşıma maliyeti (saatte taşınan yakıtın %${(SC.carryPct*100).toFixed(1).replace('.',',')}'i)</td><td class="r">başabaş oranı ≈ ${o.be.toFixed(3).replace('.',',')}</td></tr><tr><td>Mevcut plana göre azami tanker</td><td class="r">${fmt(T.max)} kg (sınırlayan: ${T.by})</td></tr></table>
  <p class="note">Kilo başına net etki ≈ varış fiyatı − kalkış fiyatı × başabaş oranı = ${s>=0?'+':''}${s.toFixed(3).replace('.',',')} USD/kg.</p>`;}
 return '';}
function opsCard(step){const o=SC&&SC.ops;if(!o||OPSSTEP[o.kind]!==step||!S)return '';const c=S.opsC;
 if(o.kind==='tank'&&!c&&['cont','frf','extra'].some(k=>S.fuel[k]===''||S.fuel[k]==null))return `<div class="card opsc"><div class="wxhead"><b>Operasyonel karar</b><span>${OPSN[o.kind]}</span><span class="pill p-warn">BEKLİYOR</span></div><p class="note" style="margin:0">Yakıt bileşenlerini (contingency, final reserve, extra) doldurduktan sonra tankering kararı açılacak.</p></div>`;
 const opts=opsOptions();
 return `<div class="card opsc ${c?'done':''}"><div class="wxhead"><b>Operasyonel karar</b><span>${OPSN[o.kind]}</span><span class="pill ${c?'p-ok':'p-warn'}">${c?'KARAR VERİLDİ':'KARAR BEKLİYOR'}</span></div>${opsFacts()}
 ${c?`<p><b>Kararın:</b> ${esc(c.t)}</p><p class="note">Değerlendirme debrief'te. ${o.kind==='tank'?'Tankering miktarını yakıt tablosundaki "Tankering" satırından değiştirebilirsin.':''}${o.kind==='ctot'&&c.k==='re'?`Rota ${o.rr} olarak ayarlandı.`:''}</p>`:
 `<p class="note">Kararını ver. Seçimin kayda geçer ve kaptana sunmadan önce gereklidir.</p><div class="opts">${opsOrder(opts).map(x=>`<button data-act="opsc" data-k="${x.k}"><b>${x.t}</b>${x.s?`<br><span class="note">${x.s}</span>`:''}</button>`).join('')}</div>`}</div>`;}
function opsOrder(a){const r=rng((SC.seed||1)*13+7);const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;}
function opsChoose(k){const o=SC.ops;if(!o||S.opsC||S.released)return;const x=opsOptions().find(y=>y.k===k);if(!x)return;const c={k,t:x.t};
 if(o.kind==='ctot'){if(k==='re')S.route=o.rr;c.delay=k==='re'?o.d1:o.d0;}
 if(o.kind==='tank'){S.fuel.tank=x.amt;const p=computePlan(S);c.amt=x.amt;c.over=p.lw>AC.MLW||p.tow>AC.MTOW||p.block>fuelCap();}
 S.opsC=c;FX.click();save();render();}
function opsWhy(){const o=SC.ops,c=S.opsC||{};
 if(o.kind==='ctot'){const base=`Slot toleransı CTOT'nin 5 dk öncesi ile 10 dk sonrasıdır; slotu yok saymak ATFM düzenine uymamaktır ve kule uçağı slot dışında kaldırmaz.`;
   if(o.reg==='arr')return `Kısıt varış meydanındaydı (${SC.dest}). Rota değiştirmek varış kapasitesini değiştirmez; slot aynı kalır, sadece yakıt artar. Doğru yol: slotu kabul etmek, ekip ve istasyonu bilgilendirmek, ekip görev süresini kontrol etmek ve uçak hazır olunca kule üzerinden REA (hazır) mesajıyla iyileşme talep etmek. ${base}`;
   return `Kısıt yol üstü sektördeydi. Karşılaştırma: kabul ${o.d0} dk × ${DLY_USD} = ${fmt(o.cost.acc)} USD; Rota ${o.rr} ${o.d1} dk × ${DLY_USD} + ${fmt(o.extra)} kg × ${SC.fuelPrice.toFixed(2)} = ${fmt(o.cost.re)} USD. ${o.best==='re'?`Kısıtlı sektörden kaçınan rota daha ekonomikti.`:`Yeni rota slotu yeterince iyileştirmiyordu; kabul etmek daha ekonomikti.`} ${base}`;}
 if(o.kind==='fdp')return `Gecikme ekip rapor verdikten sonra ortaya çıktığı için öngörülmemiş bir durumdur. EASA'da kaptan bu durumda azami günlük FDP'yi iki pilotlu ekipte en fazla 2 saat uzatabilir; karar ekibin yorgunluk durumuna bakılarak kaptan tarafından verilir ve raporlanır. Dispeçerin görevi durumu crew control'e hemen bildirmek, yedek ekip gibi seçenekleri erken açmak ve kaptana baskı yapmamaktır. Takdir yetkisini planlama aracı gibi kullanmak (kaptandan "programı kurtar" istemek) yorgunluk riskini büyütür; hemen iptal ise seçenekler değerlendirilmeden verilmiş aşırı bir karardır.`;
 if(o.kind==='tank'){const r=(o.pDest/SC.fuelPrice);return `Fiyat oranı ${r.toFixed(3)}, başabaş ≈ ${o.be.toFixed(3)}. ${o.prof?'Oran başabaşın üzerindeydi: limitler içinde kalarak tanker etmek ekonomikti.':'Oran başabaşın altındaydı: taşınan her kilo, kazandırdığından fazlasını yaktırıyordu.'} Tankering yapılırken iniş ağırlığı (MLW), kalkış ağırlığı ve yakıt kapasitesi limitleri aşılmamalıdır. ${c.over?'Seçtiğin miktar limitleri aşıyordu. ':''}Not: AB'nin ReFuelEU Aviation tüzüğü, operatörlerin AB meydanlarında yıllık gerekli yakıtın en az %90'ını almasını şart koşar; bu yüzden AB'ye sistematik tankering artık yıllık bazda sınırlıdır.`;}
 return '';}
/* R adımlarına kart ekle (lede paragrafından sonra) */
[4,6,8].forEach(i=>{const f=R[i];if(!f)return;R[i]=()=>{const h=f();const c=opsCard(i);if(!c)return h;const j=h.indexOf('</p>');return j<0?c+h:h.slice(0,j+4)+c+h.slice(j+4);};});
render();
