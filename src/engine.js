/* ================= MOTOR (senaryodan bağımsız) ================= */
let SC=null;
function routeDistSC(X,r){let d=0;const p=X.routes[r].pts;for(let i=1;i<p.length;i++)d+=gc(p[i-1][1],p[i-1][2],p[i][1],p[i][2]);return d+18;}
function altDistSC(X,k){const a=X.apts[X.dest],b=X.apts[k];return gc(a.lat,a.lon,b.lat,b.lon)*1.15+10;}
const altFuelSC=(X,k)=>Math.round(400+6.2*altDistSC(X,k));
const routeDist=r=>routeDistSC(SC,r),altDist=k=>altDistSC(SC,k),altFuel=k=>altFuelSC(SC,k);
const fuelCap=(X)=>{const m=(X||SC).mel.find(x=>x.eff&&x.eff.type==='fuelcap');return m?m.eff.kg:AC.MAXFUEL;};
const flCap=(X)=>{const m=(X||SC).mel.find(x=>x.eff&&x.eff.type==='flcap');return m?m.eff.fl:999;};
function computeTripSC(X,r,fl,tow){const R=X.routes[r],dist=routeDistSC(X,r),w=R.wind[fl],[ct,cd,cf]=AC.CLIMB[fl],[dt_,dd,df]=AC.DESC,[at,,af]=AC.APPR;
  const climbF=cf*(tow/70000),climbG=cd+w*0.6*ct/60,descG=dd+w*0.6*dt_/60;
  const cruiseG=Math.max(0,dist-climbG-descG),gs=AC.TAS[fl]+w,cruiseH=cruiseG/gs;let cruiseF=AC.FF66[fl]*cruiseH;
  for(let i=0;i<4;i++){const mid=tow-climbF-cruiseF/2;cruiseF=AC.FF66[fl]*(1+0.012*(mid/1000-66))*cruiseH;}
  return {trip:Math.round(climbF+cruiseF+df+af),min:Math.round(ct+cruiseH*60+dt_+at),dist:Math.round(dist),gs:Math.round(gs),wind:w};}
const computeTrip=(r,fl,tow)=>computeTripSC(SC,r,fl,tow);
function payloadSC(X,s){return X.pax*84+X.bags+X.cargo+(num(s.cargoExtra)||0)+(s.lmcKg||0);}
function computePlanSC(X,s,forceRef){const r=s.route||X.def.route,fl=s.fl||X.def.fl,alt=s.alt||X.def.alt,alt2=s.alt2&&s.alt2!==alt?s.alt2:null;
  const zfw=AC.DOW+payloadSC(X,s),aF=Math.max(altFuelSC(X,alt),alt2?altFuelSC(X,alt2):0);let tow=zfw+9000,t,contReq,frfReq,extraRef,f;
  for(let i=0;i<6;i++){t=computeTripSC(X,r,fl,tow);frfReq=1000;for(let k=0;k<4;k++)frfReq=0.5*holdFF(zfw+frfReq);frfReq=Math.round(frfReq);
    const lw=tow-t.trip;contReq=Math.round(Math.max(0.05*t.trip,holdFF(lw)*5/60));extraRef=Math.round(holdFF(lw)*X.holdExpMin/60);
    const U=forceRef?{}:(s.fuel||{});f={taxi:num(U.taxi)??AC.TAXI_STD,trip:t.trip,cont:num(U.cont)??contReq,alt:aF,frf:num(U.frf)??frfReq,add:0,extra:num(U.extra)??0,disc:num(U.disc)??0,tank:num(U.tank)??0};
    tow=zfw+f.trip+f.cont+f.alt+f.frf+f.add+f.extra+f.disc+f.tank;}
  const tof=tow-zfw,block=tof+f.taxi,lw=tow-t.trip,taxiReq=X.taxiExpMin*AC.TAXI_RATE,eta=X.std+X.taxiExpMin+t.min;
  const lim=[['MZFW',AC.MZFW-zfw],['MTOW',AC.MTOW-tow],['MLW',AC.MLW-lw]].sort((a,b)=>a[1]-b[1])[0];
  return {r,fl,alt,alt2,zfw,t,f,tof,tow,lw,block,contReq,frfReq,extraRef,taxiReq,eta,to:X.std+X.taxiExpMin,underload:lim[1],limitBy:lim[0],payload:payloadSC(X,s)};}
const computePlan=(s,fr)=>computePlanSC(SC,s,fr);
const refEta=X=>computePlanSC(X,{route:X.def.route,fl:X.def.fl,alt:X.def.alt||X.alts[0],fuel:{},cargoExtra:0},true).eta;
function evalAltSC(X,k,eta){const ap=approaches(X,k),use=ap.filter(a=>a.usable);let best=null;
  use.forEach(a=>{const pm=planMin(a);if(!best||pm.ceil<best.pm.ceil||(pm.ceil===best.pm.ceil&&pm.vis<best.pm.vis))best={a,pm};});
  const ww=windowWorst(X.wx[k],eta-60,eta+60);const wxOk=!!best&&ww.ceil>=best.pm.ceil&&ww.vis>=best.pm.vis;const crewOk=X.crew.cats.includes(X.apts[k].cat);
  return {icao:k,ap,best,ww,wxOk,crewOk,ok:wxOk&&crewOk,dist:Math.round(altDistSC(X,k)),fuel:altFuelSC(X,k)};}
const evalAlt=(k,eta)=>evalAltSC(SC,k,eta??computePlan(S).eta);
const ceilTxt=c=>c===Infinity?'tavan yok':c+' ft';
const visTxt=v=>v>=9999?'≥10 km':v+' m';
function wwText(e){const src=e.ww.src.length?`en kötü: ${e.ww.src.map(g=>g.t).join(', ')} grubu`:'ana koşullar';return `${ceilTxt(e.ww.ceil)} / ${visTxt(e.ww.vis)} (${src})`;}
const sigHit=(r,fl)=>{const X=SC;if(!X.sigmet)return false;const pts=X.routes[r].pts.map(p=>[p[1],p[2]]);if(!pathHits(pts,X.sigmet.poly))return false;
  return X.sigmet.kind==='TS'?true:(fl>=X.sigmet.base&&fl<=X.sigmet.top);};

function destCheckSC(X,eta){const ap=approaches(X,X.dest).filter(a=>a.usable);let req=null;
  ap.forEach(a=>{const r=a.cat3?{vis:75,ceil:0,id:a.id}:{vis:a.vis,ceil:a.type==='A'?a.dh:0,id:a.id};if(!req||r.vis<req.vis||(r.vis===req.vis&&r.ceil<req.ceil))req=r;});
  const ww=windowWorst(X.wx[X.dest],eta-60,eta+60);const ok=!!req&&ww.vis>=req.vis&&ww.ceil>=req.ceil;return {req,ww,ok,need2:!ok};}
const destCheck=eta=>destCheckSC(SC,eta);
function wwIgnText(e){return e.ww.ign&&e.ww.ign.length?` Not: ${e.ww.ign.map(g=>g.t+' '+(g.wx||'')).join(', ')} kısa ömürlü konvektif olay; planlamada göz ardı edilebilir, brifingde vurgulanır.`:'';}
