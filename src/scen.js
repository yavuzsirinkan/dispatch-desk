/* ================= HAVA MODELİ + GÖREV ÜRETİCİSİ ================= */
const MONTHS=['OCA','ŞUB','MAR','NİS','MAY','HAZ','TEM','AĞU','EYL','EKİ','KAS','ARA'];
const ceilOf=cl=>{let c=Infinity;(cl||[]).forEach(([a,h])=>{if(a==='BKN'||a==='OVC'||a==='VV')c=Math.min(c,h*100);});return c;};
/* W = {wind:{d,s,g}, main:{vis,wx,cl}, groups:[{t,a,b,vis?,wx?,cl?,wind?}], metar?} — zamanlar gün başından dakika */
function prevail(W,t){let ceil=ceilOf(W.main.cl),vis=W.main.vis;
  W.groups.filter(g=>g.t==='BECMG').sort((x,y)=>x.a-y.a).forEach(g=>{
    if(g.cl){const c=ceilOf(g.cl);if((c<ceil&&t>=g.a)||(c>=ceil&&t>=g.b))ceil=c;}
    if(g.vis!=null){if((g.vis<vis&&t>=g.a)||(g.vis>=vis&&t>=g.b))vis=g.vis;}});
  return {ceil,vis};}
const isTransient=g=>/TEMPO/.test(g.t)&&/TS|SH/.test(g.wx||'');
function windowWorst(W,wa,wb){let ceil=Infinity,vis=Infinity,src=[],ign=[];
  for(let t=wa;t<=wb;t+=5){const p=prevail(W,t);if(p.ceil<ceil)ceil=p.ceil;if(p.vis<vis)vis=p.vis;}
  const base={ceil,vis};
  W.groups.filter(g=>g.t!=='BECMG'&&g.a<wb&&g.b>wa).forEach(g=>{const c=g.cl?ceilOf(g.cl):Infinity,v=g.vis??Infinity;
    if(isTransient(g)){if(c<ceil||v<vis)ign.push(g);return;}
    if(c<ceil||v<vis){src.push(g);ceil=Math.min(ceil,c);vis=Math.min(vis,v);}});
  return {ceil,vis,src,base,ign};}
const windAt=(W)=>W.wind;
/* TAF/METAR metin üretimi */
const dt=(SC,m)=>{const d=SC.day+Math.floor(m/1440);return p2(d)+p2(Math.floor((m%1440)/60));};
const windStr=w=>w.d==='VRB'?`VRB${p2(w.s)}KT`:`${String(w.d).padStart(3,'0')}${p2(w.s)}${w.g?'G'+w.g:''}KT`;
const visStr=v=>v>=10000?'9999':String(v).padStart(4,'0');
const clStr=cl=>cl&&cl.length?cl.map(([a,h,x])=>a+String(h).padStart(3,'0')+(x||'')).join(' '):'NSC';
function grpStr(SC,g){return [g.t,`${dt(SC,g.a)}/${dt(SC,g.b)}`,g.wind?windStr(g.wind):'',g.vis!=null?visStr(g.vis):'',g.wx||'',g.cl?clStr(g.cl):''].filter(Boolean).join(' ');}
function tafStr(SC,k){const W=SC.wx[k];if(W.taf)return W.taf;const is=SC.tafIssue,va=is+60,vb=va+30*60;
  return `TAF ${k} ${dt(SC,is).slice(0,2)}${hhmm(is)}Z ${dt(SC,va)}/${dt(SC,vb)} ${windStr(W.wind)} ${visStr(W.main.vis)}${W.main.wx?' '+W.main.wx:''} ${clStr(W.main.cl)}`+W.groups.map(g=>' '+grpStr(SC,g)).join('');}
function metarStr(SC,k){const W=SC.wx[k];if(W.metar)return W.metar;const t=SC.now-5,p=prevail(W,t);
  const bc=W.groups.filter(g=>g.t==='BECMG'&&t>=g.b).pop();const cl=bc&&bc.cl?bc.cl:W.main.cl,vis=p.vis,wx=bc&&bc.wx?(bc.wx==='NSW'?'':bc.wx):W.main.wx;
  return `${k} ${dt(SC,t).slice(0,2)}${hhmm(t)}Z ${windStr(W.wind)} ${visStr(vis)}${wx?' '+wx:''} ${clStr(cl)} ${W.temp<0?'M'+p2(-W.temp):p2(W.temp)}/${W.dew<0?'M'+p2(-W.dew):p2(W.dew)} Q${W.qnh} NOSIG`;}

/* pist ve yaklaşma seçimi */
function rwyComp(w,hdg){if(w.d==='VRB')return {head:0,cross:0};const th=rad(w.d-hdg);return {head:w.s*Math.cos(th),cross:w.s*Math.sin(th)};}
const apprName=(rw,a)=>a[0]==='RNP'?`RNP ${rw} (LNAV)`:a[0]==='VOR'?`VOR ${rw}`:`ILS ${rw}${a[0]==='ILS3'?' CAT III':''}`;
const apprType=a=>(a[0]==='ILS'||a[0]==='ILS3')?'B':'A';
function approaches(SC,k,extraOut){const A=SC.apts[k],w=SC.wx[k].wind,outs=SC.notams.filter(n=>n.eff&&n.eff.type==='ilsOut'&&n.loc===k).map(n=>n.eff.rw).concat(extraOut||[]);
  const c1=SC.notams.some(n=>n.eff&&n.eff.type==='cat1only'&&n.loc===k);
  const L=[];A.rw.forEach(([rw,hdg,ap])=>{const c=rwyComp(w,hdg);const tail=-c.head;ap.forEach(a=>{let ok=true,why='Kullanılabilir';
    if(tail>10){ok=false;why=`RWY ${rw}: ${Math.round(tail)} kt kuyruk rüzgârı > 10 kt limit`;}
    else if((a[0]==='ILS'||a[0]==='ILS3')&&outs.includes(rw)){ok=false;why=`NOTAM: ILS RWY ${rw} kullanılamıyor`;}
    const c3=a[0]==='ILS3'&&!c1;L.push({id:(a[0]==='ILS3'&&c1)?`ILS ${rw} (yalnız CAT I)`:apprName(rw,a),rw,type:apprType(a),dh:a[1],vis:a[2],cat3:c3,usable:ok,status:why});});});
  return L;}
const planMin=a=>a.type==='B'?{ceil:a.dh+200,vis:a.vis+800}:{ceil:a.dh+400,vis:a.vis+1500};

/* ---------- yardımcı rastgele araçlar ---------- */
function mkR(seed){const r=rng(seed);const R={f:r,i:(a,b)=>a+Math.floor(r()*(b-a+1)),p:arr=>arr[Math.floor(r()*arr.length)],c:pr=>r()<pr,
  sh:arr=>{const a=arr.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}};return R;}
const SYL=['KO','TA','RI','BE','LU','MA','NO','DE','SI','VA','RO','PE','GA','TU','LI','ZE','KA','MO','NI','SU','DA','FE','BO','LE','XO','PI'];
const wpName=R=>(R.p(SYL)+R.p(SYL)+R.p(['N','R','L','K','S','T','X','P'])).slice(0,5);

/* ---------- ortak sonlandırma ---------- */
function finalizeSC(SC){
  const b=SC.apts[SC.base],d=SC.apts[SC.dest];SC.track=brg(b.lat,b.lon,d.lat,d.lon);SC.dir=SC.track<180?'E':'W';
  SC.legalFL=FL_ALL.filter(f=>((f/10)%2===1)===(SC.dir==='E'));
  const all=[...Object.values(SC.routes).flatMap(r=>r.pts.map(p=>[p[1],p[2]])),...SC.alts.map(k=>[SC.apts[k].lat,SC.apts[k].lon])];
  const las=all.map(p=>p[0]),los=all.map(p=>p[1]);SC.bounds={la0:Math.min(...las)-1.2,la1:Math.max(...las)+1.2,lo0:Math.min(...los)-1.6,lo1:Math.max(...los)+1.6};
  SC.cities=CITIES.filter(c=>c[1]>SC.bounds.la0&&c[1]<SC.bounds.la1&&c[2]>SC.bounds.lo0&&c[2]<SC.bounds.lo1);
  return SC;}

/* ---------- EĞİTİM GÖREVİ (LDS 431) ---------- */
function buildTutorial(){const apts={};['LTFM','EDDM','EDDN','EDDS','LOWS','LKPR'].forEach(k=>apts[k]=apt(k));
  const W=(wind,vis,wx,cl,groups,metar,taf)=>({wind,main:{vis,wx,cl},groups:groups||[],metar,taf});
  const SC={id:'tutorial',kind:'tutorial',title:'Eğitim görevi',flight:'LDS 431',callsign:'LODOS 431',reg:'TC-LZA',day:15,mon:10,yy:26,std:400,now:355,tafIssue:300,
   base:'LTFM',dest:'EDDM',alts:['EDDN','EDDS','LOWS','LKPR'],apts,
   wx:{LTFM:W({d:30,s:12},9999,'',[['SCT',30]],[{t:'TEMPO',a:840,b:1080,wind:{d:40,s:18,g:28}}],'LTFM 150550Z 03012KT 9999 FEW030 SCT100 08/03 Q1021 NOSIG','TAF LTFM 150500Z 1506/1612 03012KT 9999 SCT030 TEMPO 1514/1518 04018G28KT'),
     EDDM:W({d:240,s:10},8000,'',[['BKN',15]],[{t:'PROB30 TEMPO',a:360,b:420,vis:4000,wx:'BR',cl:[['BKN',8]]},{t:'BECMG',a:480,b:600,wind:{d:250,s:14},vis:9999,cl:[['SCT',25]]}],'EDDM 150550Z 24009KT 7000 BKN014 06/03 Q1011 NOSIG','TAF EDDM 150500Z 1506/1612 24010KT 8000 BKN015 PROB30 TEMPO 1506/1507 4000 BR BKN008 BECMG 1508/1510 25014KT 9999 SCT025'),
     EDDN:W({d:270,s:14},5000,'BR',[['BKN',6]],[{t:'BECMG',a:600,b:720,vis:9999,cl:[['BKN',15]]}],'EDDN 150550Z 27013KT 4500 BR BKN005 05/04 Q1010','TAF EDDN 150500Z 1506/1612 27014KT 5000 BR BKN006 BECMG 1510/1512 9999 BKN015'),
     EDDS:W({d:250,s:10},9999,'',[['BKN',18]],[{t:'TEMPO',a:420,b:600,vis:6000,wx:'-RA',cl:[['BKN',12]]}],'EDDS 150550Z 25010KT 9999 BKN018 07/03 Q1012','TAF EDDS 150500Z 1506/1612 25010KT 9999 BKN018 TEMPO 1507/1510 6000 -RA BKN012'),
     LOWS:W({d:'VRB',s:3},9999,'',[['FEW',40]],[],'LOWS 150550Z VRB02KT 9999 FEW040 03/M01 Q1015','TAF LOWS 150500Z 1506/1612 VRB03KT 9999 FEW040'),
     LKPR:W({d:240,s:10},9999,'',[['SCT',30]],[],'LKPR 150550Z 24009KT 9999 SCT030 05/01 Q1013 NOSIG','TAF LKPR 150500Z 1506/1612 24010KT 9999 SCT030')},
   routes:{
    A:{name:'Rota A — Balkan merkez',pts:[['LTFM',41.2753,28.7519],['AKSOP',42.30,25.90],['DONIV',43.50,22.60],['MILAK',45.00,19.80],['GRAVO',46.40,16.60],['RIDEL',47.60,13.90],['EDDM',48.3538,11.7861]],
      wind:{280:-20,290:-23,300:-26,310:-30,320:-34,330:-38,340:-42,350:-45,360:-48,370:-50},note:'En kısa rota. Belgrad FIR üzerinden geçer.'},
    B:{name:'Rota B — Güney sapma',pts:[['LTFM',41.2753,28.7519],['AKSOP',42.30,25.90],['BESNA',42.90,22.40],['KOTIR',43.60,18.70],['LUPAX',45.10,15.40],['RIDEL',47.60,13.90],['EDDM',48.3538,11.7861]],
      wind:{280:-18,290:-20,300:-23,310:-27,320:-30,330:-34,340:-37,350:-40,360:-43,370:-45},note:'Bosna-Hersek ve Hırvatistan üzerinden, SIGMET alanının güneyinden.'},
    C:{name:'Rota C — Kuzey (Romanya–Macaristan)',pts:[['LTFM',41.2753,28.7519],['VADEK',42.60,27.60],['ORMIS',44.40,26.00],['TERUN',46.30,22.80],['PEGAL',47.40,19.40],['NOSTA',48.10,16.20],['EDDM',48.3538,11.7861]],
      wind:{280:-26,290:-30,300:-34,310:-39,320:-44,330:-49,340:-54,350:-57,360:-60,370:-62},note:'SIGMET alanının kuzeyinden; jet akımına daha yakın, karşı rüzgâr daha güçlü.'}},
   sigmet:{kind:'TS',base:0,top:380,poly:[[46.0,18.5],[46.0,21.5],[44.33,21.5],[44.33,18.5]],txt:'LYBA SIGMET 2 VALID 150600/151000 LYBE- LYBA BEOGRAD FIR EMBD TS OBS AT 0540Z WI N4600 E01830 - N4600 E02130 - N4420 E02130 - N4420 E01830 - N4600 E01830 TOP FL380 MOV NE 15KT NC='},
   notams:[
    {id:'A0417/26',loc:'EDDN',q:'EDMM/QICAS/I/NO/A/000/999/4930N01105E005',b:'2611150600',c:'2611151400',e:'ILS RWY 28 NOT AVBL.',rel:true,eff:{type:'ilsOut',rw:'28'},why:'EDDN alternat adayı. ETA penceresinde aktif; en düşük minimalı yaklaşma kaybolur, planlama minimaları yükselir.'},
    {id:'A2290/26',loc:'EDDM',q:'EDMM/QMRLC/IV/NBO/A/000/999/4821N01147E005',b:'2611142200',c:'2611150530',e:'RWY 08R/26L CLSD DUE WIP.',rel:false,why:'05:30Z\'de bitiyor; ETA\'dan çok önce. Zaman penceresi dışında.'},
    {id:'A2301/26',loc:'EDDM',q:'EDMM/QFAXX/IV/NBO/A/000/999/4821N01147E005',b:'2611150700',c:'2611151100',e:'DUE TFC DEMAND EXPECT ARR DELAYS. HOLDING UP TO 15 MIN POSSIBLE.',rel:true,eff:{type:'hold',min:15},why:'Varışta beklenen gecikme: extra fuel (öngörülen gecikmeler için) gerekçesi.'},
    {id:'A2305/26',loc:'EDDM',q:'EDMM/QMXLC/IV/M/A/000/999/4821N01147E005',b:'2611150500',c:'2611151800',e:'TWY B4 CLSD.',rel:false,why:'Küçük bir taksi yolu kapanması; planlamaya etkisi yok (ekip brifinginde bilgi).'},
    {id:'A5512/26',loc:'LTFM',q:'LTBB/QMRLC/IV/NBO/A/000/999/4116N02845E005',b:'2611150300',c:'2611151200',e:'RWY 16R/34L CLSD. DEP RWY 35R IN USE. EXP TAXI TIME 25 MIN.',rel:true,eff:{type:'taxi',min:25},why:'Kalkışta 25 dk taksi bekleniyor: standart taksi yakıtı (200 kg) yetmez. Taxi fuel yerel koşullara göre hesaplanmalı.'},
    {id:'A5530/26',loc:'LTFM',q:'LTBB/QOBCE/IV/M/A/000/015/4116N02845E005',b:'2611100000',c:'2612150000',e:'CRANE ERECTED 1.2 NM SE OF ARP. HGT 320 FT AMSL. LGTD.',rel:false,why:'Işıklandırılmış vinç; kalkış yolunu etkilemiyor. Bilgi amaçlı.'},
    {id:'A3120/26',loc:'LBSR',q:'LBSR/QRDCA/IV/BO/W/150/250/4230N02400E030',b:'2611150500',c:'2611151100',e:'DANGER AREA LBD45 ACT. MIL EXERCISE. FL150-FL250.',rel:false,why:'FL150–FL250 arası; seyir irtifan bunun üstünde. Dikey olarak ilgisiz.'},
    {id:'A1877/26',loc:'EDDS',q:'EDGG/QICAS/I/NO/A/000/999/4841N00913E005',b:'2611150500',c:'2611151500',e:'ILS RWY 07 NOT AVBL.',rel:false,eff:{type:'ilsOut',rw:'07'},why:'Rüzgâr 250°: kullanımdaki pist 25 ve ILS 25 çalışıyor. EDDS alternat uygunluğunu değiştirmiyor.'},
    {id:'B0921/26',loc:'LYBA',q:'LYBA/QNMAS/IV/BO/E/000/999/4448N02018E025',b:'2611141800',c:'2611161800',e:'VOR/DME BEG U/S.',rel:false,why:'Rota RNAV tabanlı (waypoint\'ler), BEG VOR\'una bağımlı değil.'}],
   mel:[{ref:'21-52-01',item:'PACK 1 INOP',cat:'C',due:'22 KAS',proc:'(M) Pack 1 akış valfi kapalı konumda kilitlenir.<br>(O) Uçuş irtifası azami <b>FL315</b>.',eff:{type:'flcap',fl:315}},
     {ref:'38-31-02',item:'LAV D INOP',cat:'D',due:'03 MAR',proc:'(M) Kapı kilitlenir, plakart takılır. (O) Yok.'},
     {ref:'33-43-01',item:'LOGO LIGHTS INOP',cat:'D',due:'10 MAR',proc:'(O) Yok.'}],
   pax:168,bags:2450,cargo:1500,mailOffer:2000,crew:{cap:'Kpt. A. Demir',fo:'F/O E. Kaya',cats:['A','B']},fuelPrice:0.85,mailRevenue:1.8,carryPct:0.035,
   iro:{eat:28,hold:['NIRPA',48.33,12.55],type:'lvp'},enr:[],
   quiz:{mel:{q:'MEL 21-52-01 (PACK 1 INOP) bu uçuşun planlamasını nasıl etkiler?',opts:['Etkisi yok, kabin kalemi','Seyir irtifası FL315 ile sınırlanır','Uçuş yapılamaz (NO GO)','Sadece gündüz uçulabilir'],a:1,
       why:'(O) prosedürü maksimum FL315 der. Bu uçuş batıya gittiği için yarım daire kuralı gereği çift seviyeler kullanılır: FL315 altındaki uygun seviyeler FL300 ve FL280. FL320 ve üstü, yakıt avantajı olsa bile yasal değil.'},
     q1:{q:'EDDM TAF\'ındaki PROB30 TEMPO 1506/1507 grubu planlamanı etkiler mi?',opts:['Evet, EDDM için ikinci alternat gerekir','Hayır, geçerliliği 07:00Z\'de bitiyor; ETA ±1 saat penceresinin dışında','Evet, extra fuel gerekir'],a:1,why:'Planlama, ETA\'nın 1 saat öncesi ile 1 saat sonrası arasındaki pencereye bakar. Grup 07:00Z\'de sona eriyor.'},
     q2:{q:'EDDN için ETA penceresindeki tahmini tavan (ceiling) kaç ft?',opts:['500 ft','600 ft','1500 ft','Tavan yok'],a:1,why:'Ana grupta BKN006 = 600 ft. BECMG 1510/1512 bir iyileşmedir ve ancak 12:00Z\'den sonra dikkate alınabilir. METAR\'daki BKN005 o anki gözlemdir, tahmin değildir.'},
     q3:{q:'LTFM METAR\'ında "Q1021" neyi ifade eder?',opts:['Görüş 1021 m','QNH 1021 hPa','Rüzgâr 10 kt, 21° sapma','Sıcaklık farkı'],a:1,why:'Q grubu hPa cinsinden QNH\'yi verir.'}}};
  SC.taxiExpMin=25;SC.holdExpMin=15;SC.def={route:'B',fl:300,alt:'EDDS'};SC.stars=2;finalizeSC(SC);SC.refEta=refEta(SC);return SC;}

/* ---------- RASTGELE GÖREV ---------- */
function genMission(base,seed,dateObj,opt){const R=mkR(seed);const dests=Object.keys(DESTS).filter(k=>k!==base);const dest=R.p(dests);
  const now0=dateObj||new Date();const day=now0.getUTCDate(),mon=now0.getUTCMonth(),yy=now0.getUTCFullYear()%100;
  const apts={};[base,dest,...DESTS[dest]].forEach(k=>apts[k]=apt(k));const B=apts[base],D=apts[dest];
  const stdR=R.i(66,190)*5,std=opt&&opt.std!=null?opt.std:stdR,now=std-45,fn=R.i(110,989);
  const cold=[10,11,0,1,2].includes(mon);
  const SC={id:'m'+seed,kind:'random',seed,title:'Görev',flight:'LDS '+fn,callsign:'LODOS '+fn,reg:'TC-'+R.p(['LZA','LZB','LZC','LZD','LZE','LZF']),day,mon,yy,std,now,tafIssue:Math.floor((std-120)/60)*60,
    base,dest,alts:DESTS[dest].slice(),apts,wx:{},routes:{},sigmet:null,notams:[],mel:[],
    pax:R.i(112,180),crew:{cap:'Kpt. '+R.p(['A. Demir','S. Yılmaz','M. Aksoy','E. Kara','C. Öztürk','B. Şahin','H. Erdem']),fo:'F/O '+R.p(['E. Kaya','D. Arslan','Z. Çelik','K. Doğan','İ. Koç','N. Polat']),cats:['A','B']},
    fuelPrice:+(0.78+R.f()*0.14).toFixed(2),mailRevenue:+(1.4+R.f()*0.8).toFixed(2),carryPct:0.035,iro:{eat:R.i(20,34),type:R.p(['lvp','lvp','medical','press'])},enr:[]};
  SC.bags=Math.round(SC.pax*(12+R.f()*4)/10)*10;SC.cargo=Math.min(R.i(0,50)*50,Math.max(0,AC.MZFW-500-AC.DOW-SC.pax*84-SC.bags));SC.mailOffer=R.i(16,50)*50;
  /* rotalar */
  const track=brg(B.lat,B.lon,D.lat,D.lon);const dLa=D.lat-B.lat,dLo=(D.lon-B.lon)*Math.cos(rad((B.lat+D.lat)/2));const L=Math.hypot(dLa,dLo);
  const nLa=-dLo/L,nLo=dLa/L/Math.cos(rad((B.lat+D.lat)/2));const fr=[.12,.3,.5,.7,.88];
  const mk=(off)=>[[base,B.lat,B.lon],...fr.map(f=>[wpName(R),B.lat+(D.lat-B.lat)*f+nLa*off*Math.sin(Math.PI*f),B.lon+(D.lon-B.lon)*f+nLo*off*Math.sin(Math.PI*f)]),[dest,D.lat,D.lon]];
  const W300=25+R.f()*55,tail=Math.cos(rad(track-90));const wind=(fac)=>Object.fromEntries(FL_ALL.map(f=>[f,Math.round(W300*(1+0.05*(f-300)/10)*tail*fac+(R.f()*6-3))]));
  const offA=0.25*(R.f()-0.5),off1=1.3+R.f()*0.6;const ptsA=mk(offA),pts1=mk(off1),pts2=mk(-off1);
  const side=(pts)=>{const mid=pts[3];const dla=mid[1]-ptsA[3][1],dlo=mid[2]-ptsA[3][2];return Math.abs(dla)>=Math.abs(dlo)*Math.cos(rad(mid[1]))?(dla>0?'Kuzey':'Güney'):(dlo>0?'Doğu':'Batı');};
  const pole=(pts)=>pts[3][1]>ptsA[3][1];
  SC.routes.A={name:'Rota A — Doğrudan',pts:ptsA,wind:wind(1),note:'Büyük daireye en yakın rota.'};
  SC.routes.B={name:`Rota B — ${side(pts1)} sapma`,pts:pts1,wind:wind(pole(pts1)?1.15:0.85),note:pole(pts1)?'Jet akımına daha yakın: rüzgâr daha güçlü.':'Jet akımından uzak: rüzgâr daha zayıf.'};
  SC.routes.C={name:`Rota C — ${side(pts2)} sapma`,pts:pts2,wind:wind(pole(pts2)?1.15:0.85),note:pole(pts2)?'Jet akımına daha yakın: rüzgâr daha güçlü.':'Jet akımından uzak: rüzgâr daha zayıf.'};
  /* SIGMET */
  if(R.c(0.55)){const m=ptsA[3],box=[[m[1]+0.5,m[2]-0.75],[m[1]+0.5,m[2]+0.75],[m[1]-0.5,m[2]+0.75],[m[1]-0.5,m[2]-0.75]];
    const toLL=(p)=>p.map(([la,lo])=>[la,lo]);const hitB=pathHits(toLL(pts1.map(p=>[p[1],p[2]])),box),hitC=pathHits(toLL(pts2.map(p=>[p[1],p[2]])),box);
    if(!hitB&&!hitC){const F=nearestFIR(m[1],m[2]);const ts=R.c(0.65);const bs=ts?0:R.p([310,320,330]),tp=ts?R.p([380,400,420]):bs+R.p([40,60]);
      const pt=p=>`N${p2(Math.floor(p[0]))}${p2(Math.round((p[0]%1)*60)%60)} E0${p2(Math.floor(p[1]))}${p2(Math.round((p[1]%1)*60)%60)}`;
      SC.sigmet={kind:ts?'TS':'TURB',base:bs,top:tp,poly:box,fir:F[0],
        txt:`${F[0]} SIGMET ${R.i(1,6)} VALID ${p2(day)}${hhmm(std-60)}/${p2(day)}${hhmm(std+180)} ${F[0].slice(0,2)}XX- ${F[0]} ${F[1]} FIR ${ts?'EMBD TS':'SEV TURB'} ${ts?'OBS':'FCST'} AT ${p2(day)}${hhmm(std-80)}Z WI ${box.map(pt).join(' - ')} - ${pt(box[0])} ${ts?'TOP FL'+tp:'FL'+bs+'/'+tp} MOV ${R.p(['NE','E','N','SE'])} ${R.i(10,25)}KT NC=`};}}
  /* MEL */
  const melK=R.p(['none','flcap','flcap','apu','fuelcap']);
  if(melK==='flcap')SC.mel.push({ref:'21-52-01',item:'PACK 1 INOP',cat:'C',due:'+7 gün',proc:'(M) Pack 1 akış valfi kapalı konumda kilitlenir.<br>(O) Uçuş irtifası azami <b>FL315</b>.',eff:{type:'flcap',fl:315}});
  if(melK==='apu')SC.mel.push({ref:'49-11-01',item:'APU INOP',cat:'C',due:'+5 gün',proc:'(M) APU izole edilir.<br>(O) Motor çalıştırma harici hava (ASU) ile yapılır; varış ve alternatlarda GPU ve ASU bulunduğu teyit edilir.',eff:{type:'apu'}});
  if(melK==='fuelcap')SC.mel.push({ref:'28-22-01',item:'CTR TK PUMPS INOP',cat:'C',due:'+6 gün',proc:'(M) Merkez tank boşaltılır ve izole edilir.<br>(O) Merkez tank yakıtı kullanılamaz: <b>kullanılabilir yakıt azami 12.400 kg</b>.',eff:{type:'fuelcap',kg:12400}});
  SC.mel.push({ref:'38-31-02',item:'LAV '+R.p(['B','D','E'])+' INOP',cat:'D',due:'+90 gün',proc:'(M) Kapı kilitlenir, plakart takılır. (O) Yok.'});
  /* hava: önce referans ETA */
  SC.taxiExpMin=14;SC.holdExpMin=0;
  finalizeSC(SC);
  SC.wx[base]={wind:{d:R.i(0,35)*10,s:R.i(4,14)},main:{vis:9999,wx:'',cl:[['SCT',R.i(25,45)]]},groups:[],temp:cold?R.i(4,12):R.i(16,28),dew:0,qnh:R.i(1008,1026)};SC.wx[base].dew=SC.wx[base].temp-R.i(3,8);
  SC.def={route:'A',fl:SC.legalFL.find(f=>f>=300)||SC.legalFL[0],alt:SC.alts[0]};
  const eta=refEta(SC);const reg={d:R.i(18,30)*10,s:R.i(6,15)};
  const mkW=(role,kv)=>{const w={d:(reg.d+R.i(-2,2)*10+360)%360||360,s:Math.max(3,reg.s+R.i(-3,3))};const t=cold?R.i(1,9):R.i(12,24);const W={wind:w,groups:[],temp:t,dew:t-R.i(2,6),qnh:R.i(1006,1024)};
    if(role==='good'){W.main={vis:R.p([9999,9999,8000]),wx:'',cl:[[R.p(['FEW','SCT','SCT','BKN']),R.i(25,45)]]};
      if(kv!=='enr'&&R.c(0.3))W.groups.push({t:'TEMPO',a:eta-120,b:eta+120,vis:R.p([2500,3000,4000]),wx:R.p(['TSRA','SHRA','+SHRA']),cl:[['BKN',R.i(6,9),'CB']]});
      else if(R.c(0.3))W.groups.push({t:'TEMPO',a:eta-180,b:eta-90,vis:7000,wx:'-SHRA',cl:[['BKN',R.i(18,24)]]});}
    else if(role==='dest'){W.main={vis:R.p([9999,8000,7000]),wx:'',cl:[[R.p(['SCT','BKN']),R.i(12,30)]]};
      const g=R.p(['probOut','becmgImp','tempoIn']);
      if(g==='probOut')W.groups.push({t:'PROB30 TEMPO',a:eta-200,b:eta-110,vis:3000,wx:'BR',cl:[['BKN',R.i(6,9)]]});
      if(g==='becmgImp')W.groups.push({t:'BECMG',a:eta+20,b:eta+140,vis:9999,wx:'NSW',cl:[['SCT',R.i(30,40)]]});
      if(g==='tempoIn')W.groups.push({t:'TEMPO',a:eta-120,b:eta+120,vis:R.p([4000,5000]),wx:'-RA',cl:[['BKN',R.i(8,11)]]});
      W.dew=W.temp-R.i(1,2);}
    else if(role==='trapWx'){if(R.c(0.5)){W.main={vis:R.i(12,25)*100,wx:'BR',cl:[['BKN',R.i(2,3)]]};W.groups.push({t:'BECMG',a:eta+20,b:eta+140,vis:9999,wx:'NSW',cl:[['BKN',R.i(15,25)]]});}
      else{W.main={vis:9999,wx:'',cl:[['SCT',R.i(20,35)]]};W.groups.push({t:'TEMPO',a:eta-120,b:eta+120,vis:R.p([600,800,900]),wx:'FG',cl:[['BKN',R.i(1,2)]]});}W.dew=W.temp-1;}
    else if(role==='trapNotam'){W.main={vis:R.i(40,60)*100,wx:'BR',cl:[['BKN',R.i(5,7)]]};W.groups.push({t:'BECMG',a:eta+20,b:eta+140,vis:9999,wx:'NSW',cl:[['SCT',R.i(20,30)]]});W.dew=W.temp-1;}
    return W;};
  SC.wx[dest]=mkW('dest');
  let roles=R.sh(['good','good','trapWx','trapNotam']);SC.alts.forEach((k,i)=>{SC.wx[k]=mkW(roles[i]);SC.wx[k].role=roles[i];});
  SC.two=R.c(0.25);if(SC.two){const Wd=SC.wx[dest];Wd.groups=[{t:'TEMPO',a:eta-120,b:eta+120,vis:R.p([300,400,500]),wx:'FG',cl:[['VV',2]]}];Wd.main.vis=R.p([5000,6000]);Wd.main.wx='BR';Wd.dew=Wd.temp;
    if(roles.filter(r=>r==='good').length<2){}}
  /* yol üstü meydanlar (acil durum diversiyonları için) */
  {const pts=ptsA.map(p=>[p[1],p[2]]);Object.keys(DB).forEach(k=>{if(k===base||k===dest||SC.alts.includes(k))return;const a=DB[k];
    if(pts.some(p=>gc(p[0],p[1],a[1],a[2])<230)){SC.apts[k]=apt(k);SC.enr.push(k);SC.wx[k]=mkW(R.c(0.18)?'trapWx':'good','enr');SC.wx[k].role='enr';}});}
  /* NOTAM'lar */
  let nn=R.i(1000,7000);const nid=(s)=>`${s||'A'}${String(nn++).padStart(4,'0')}/${p2(yy)}`;
  const ts=m=>{const d=new Date(Date.UTC(2000+yy,mon,day)+m*60000);return p2(d.getUTCFullYear()%100)+p2(d.getUTCMonth()+1)+p2(d.getUTCDate())+p2(d.getUTCHours())+p2(d.getUTCMinutes());};
  const q=(k,code,sc,lo,hi,rr)=>`${(SC.apts[k]||{}).fir||k}/Q${code}/IV/${sc}/A/${lo||'000'}/${hi||'999'}/${llTxt(SC.apts[k].lat,SC.apts[k].lon)}${rr||'005'}`;
  const pairs=(A)=>{const P=[];for(let i=0;i<A.rw.length;i+=2)if(A.rw[i+1])P.push([A.rw[i][0],A.rw[i+1][0]]);return P;};
  if(R.c(0.75)){const m=R.i(19,28);const P=pairs(B);let e;
    if(P.length>=2){const cl=P[0],dep=P[1][0];e=`RWY ${cl.slice().sort().join('/')} CLSD. DEP RWY ${dep} IN USE. EXP TAXI TIME ${m} MIN.`;}else e=`TWY A CLSD DUE WIP. ACFT VIA TWY B AND C. EXP TAXI TIME ${m} MIN.`;
    SC.notams.push({id:nid(),loc:base,q:q(base,'MRLC','NBO'),b:ts(now-150),c:ts(std+240),e,rel:true,eff:{type:'taxi',min:m},why:`Kalkışta ${m} dk taksi bekleniyor: ${m} × ${AC.TAXI_RATE} = ${m*AC.TAXI_RATE} kg. Standart taxi fuel (${AC.TAXI_STD} kg) yetmez.`});SC.taxiExpMin=m;}
  SC.notams.push({id:nid(),loc:base,q:q(base,'OBCE','M','000','015'),b:ts(now-5000),c:ts(now+30000),e:`CRANE ERECTED ${R.i(8,19)/10} NM ${R.p(['NE','SE','SW','NW'])} OF ARP. HGT ${R.i(25,40)*10} FT AMSL. LGTD.`,rel:false,why:'Işıklandırılmış vinç; kalkış yolunu etkilemiyor. Bilgi amaçlı.'});
  if(R.c(0.65)){const h=R.p([10,15,15,20]);SC.notams.push({id:nid(),loc:dest,q:q(dest,'FAXX','NBO'),b:ts(eta-120),c:ts(eta+180),e:`DUE TFC DEMAND EXPECT ARR DELAYS. HOLDING UP TO ${h} MIN POSSIBLE.`,rel:true,eff:{type:'hold',min:h},why:`Varışta ${h} dk bekleme bekleniyor: extra fuel (öngörülen gecikmeler için) gerekçesi.`});SC.holdExpMin=h;}
  if(SC.two){const use=rwyInUse(SC,dest);SC.notams.push({id:nid(),loc:dest,q:q(dest,'ICXX','NO'),b:ts(now-240),c:ts(eta+360),e:`ILS RWY ${use} CAT II/III NOT AVBL. CAT I OPS ONLY.`,rel:true,eff:{type:'cat1only'},why:`Varışta CAT II/III yok. TAF'taki TEMPO sis, CAT I minimalarının (RVR 550 m) altında: varış planlama minimaları karşılanmıyor, iki varış alternatı gerekir.`});}
  {const P=pairs(D);const cl=P[P.length-1];SC.notams.push({id:nid(),loc:dest,q:q(dest,'MRLC','NBO'),b:ts(now-480),c:ts(std-60),e:`RWY ${cl.slice().sort().join('/')} CLSD DUE WIP.`,rel:false,why:`Kapanma ${hhmm(std-60)}Z'de bitiyor; ETA'dan çok önce. Zaman penceresi dışında.`});}
  SC.notams.push({id:nid(),loc:dest,q:q(dest,'MXLC','M'),b:ts(now-60),c:ts(now+600),e:`TWY ${R.p(['A','B','C','E','K','L'])}${R.i(2,9)} CLSD.`,rel:false,why:'Küçük bir taksi yolu kapanması; planlamaya etkisi yok.'});
  const tn=SC.alts.find(k=>SC.wx[k].role==='trapNotam');
  if(tn){const use=rwyInUse(SC,tn);if(use)SC.notams.push({id:nid(),loc:tn,q:q(tn,'ICAS','NO'),b:ts(now-120),c:ts(eta+300),e:`ILS RWY ${use} NOT AVBL.`,rel:true,eff:{type:'ilsOut',rw:use},why:`${tn} alternat adayı. Kullanımdaki pistin ILS'i kapalı; kalan yaklaşmanın planlama minimaları pencere tahminini karşılamıyor.`});}
  const gd=SC.alts.find(k=>SC.wx[k].role==='good');
  if(gd){const use=rwyInUse(SC,gd);const other=SC.apts[gd].rw.find(r=>r[0]!==use&&r[2].some(a=>a[0].startsWith('ILS'))&&-rwyComp(SC.wx[gd].wind,r[1]).head>0);
    if(other)SC.notams.push({id:nid(),loc:gd,q:q(gd,'ICAS','NO'),b:ts(now-60),c:ts(eta+400),e:`ILS RWY ${other[0]} NOT AVBL.`,rel:false,eff:{type:'ilsOut',rw:other[0]},why:`Rüzgâra göre kullanımdaki pist ${use}; ILS ${use} çalışıyor. ${gd} alternat uygunluğunu değiştirmiyor.`});}
  {const m=ptsA[2];const F=nearestFIR(m[1],m[2]);SC.notams.push({id:nid(),loc:F[0],q:`${F[0]}/QRDCA/IV/BO/W/150/250/${llTxt(m[1],m[2])}030`,b:ts(now-60),c:ts(now+360),e:`DANGER AREA ${F[0].slice(0,2)}D${R.i(10,99)} ACT. MIL EXERCISE. FL150-FL250.`,rel:false,why:'FL150–FL250 arası; seyir irtifan bunun üstünde. Dikey olarak ilgisiz.'});}
  {const m=ptsA[4];const F=nearestFIR(m[1],m[2]);const id3=R.p(SYL)+R.p(['N','R','L','K']);SC.notams.push({id:nid('B'),loc:F[0],q:`${F[0]}/QNMAS/IV/BO/E/000/999/${llTxt(m[1],m[2])}025`,b:ts(now-1000),c:ts(now+3000),e:`VOR/DME ${id3.slice(0,3)} U/S.`,rel:false,why:'Rota RNAV tabanlı (waypoint\'ler), bu VOR\'a bağımlı değil.'});}
  /* IROPS bekleme noktası */
  const prev=ptsA[5];const f=Math.min(1,30/gc(D.lat,D.lon,prev[1],prev[2]));SC.iro.hold=[wpName(R),D.lat+(prev[1]-D.lat)*f,D.lon+(prev[2]-D.lon)*f];
  finalizeSC(SC);
  /* rol doğrulama: en az bir uygun, en az bir tuzak */
  const ev=SC.alts.map(k=>evalAltSC(SC,k,eta));const okN=ev.filter(e=>e.ok).length;
  if(okN<1||okN===4||(SC.two&&okN<2))return genMission(base,seed+7919,dateObj,opt);
  SC.def.alt=SC.alts.filter((k,i)=>ev[i].ok).sort((a,b)=>altDistSC(SC,a)-altDistSC(SC,b))[0];
  {const fm=SC.mel.find(x=>x.eff&&x.eff.type==='fuelcap');if(fm){const pp=computePlanSC(SC,{route:SC.def.route,fl:SC.def.fl,alt:SC.def.alt,fuel:{},cargoExtra:0},true);
    if(pp.block+pp.extraRef+SC.taxiExpMin*AC.TAXI_RATE+600>fm.eff.kg)Object.assign(fm,{ref:'49-11-01',item:'APU INOP',proc:'(M) APU izole edilir.<br>(O) Motor çalıştırma harici hava (ASU) ile yapılır; varış ve alternatlarda GPU ve ASU bulunduğu teyit edilir.',eff:{type:'apu'}});}}
  SC.notams=R.sh(SC.notams);SC.refEta=eta;
  SC.quiz=genQuiz(SC,R,eta);
  {const sc=(SC.sigmet?1:0)+(SC.mel.some(m=>m.eff&&m.eff.type!=='apu')?1:0)+(SC.holdExpMin?0.5:0)+(SC.taxiExpMin>14?0.5:0)+(SC.two?1:0);SC.stars=sc<1?1:sc<2?2:3;}
  return SC;}
function rwyInUse(SC,k){const w=SC.wx[k].wind;let best=null,bh=-1e9;SC.apts[k].rw.forEach(([rw,hdg])=>{const h=rwyComp(w,hdg).head;if(h>bh){bh=h;best=rw;}});return best;}
function genQuiz(SC,R,eta){const Q={};const m=SC.mel.find(x=>x.eff);const wa=eta-60,wb=eta+60;
  if(!m)Q.mel={q:'Açık MEL kalemlerinden hangisi yakıt, rota veya irtifa planını etkiler?',opts:['Hiçbiri; açık kalem yalnızca kabin içi','Lavabo arızası irtifayı sınırlar','Uçuş yapılamaz','Ek yakıt gerektirir'],a:0,why:'Kategori D bir kabin kalemi; (O) prosedürü yok. Yine de her kalemin süresi ve (O) prosedürü kontrol edilir.'};
  else if(m.eff.type==='flcap'){const ok=SC.legalFL.filter(f=>f<=315);Q.mel={q:`MEL ${m.ref} (${m.item}) bu uçuşun planlamasını nasıl etkiler?`,opts:['Etkisi yok, kabin kalemi','Seyir irtifası FL315 ile sınırlanır','Uçuş yapılamaz (NO GO)','Sadece gündüz uçulabilir'],a:1,why:`(O) prosedürü azami FL315 der. Bu uçuş ${SC.dir==='E'?'doğuya':'batıya'} gittiği için ${SC.dir==='E'?'tek':'çift'} seviyeler kullanılır: uygun seviyeler ${ok.map(f=>'FL'+f).join(', ')}.`};}
  else if(m.eff.type==='apu')Q.mel={q:`MEL ${m.ref} (${m.item}) bu uçuşun planlamasını nasıl etkiler?`,opts:['Etkisi yok','Varış ve alternatlarda GPU ve hava start ünitesi (ASU) bulunduğu teyit edilmeli','Uçuş yapılamaz (NO GO)','İrtifa FL250 ile sınırlanır'],a:1,why:'APU olmadan yerde elektrik ve motor çalıştırma için harici güç ve hava gerekir. Bu senaryodaki meydanlarda GPU/ASU mevcut; dispeçer bunu teyit eder ve ekibe brife eder.'};
  else Q.mel={q:`MEL ${m.ref} (${m.item}) bu uçuşun planlamasını nasıl etkiler?`,opts:['Etkisi yok','Kullanılabilir yakıt 12.400 kg ile sınırlanır; block fuel buna göre kontrol edilmeli','Sadece gündüz uçulabilir','İrtifa sınırı getirir'],a:1,why:'Merkez tank kullanılamaz. Block fuel kanat tanklarının kapasitesini aşamaz; uzun sektörlerde payload veya extra fuel feda edilebilir.'};
  const g=SC.wx[SC.dest].groups[0];
  if(g){const det=(g.cl?ceilOf(g.cl):Infinity)<ceilOf(SC.wx[SC.dest].main.cl)||(g.vis??99999)<SC.wx[SC.dest].main.vis;const ov=g.a<wb&&g.b>wa;
    const a=!det?2:ov?1:0;Q.q1={q:`${SC.dest} TAF'ındaki "${grpStr(SC,g)}" grubu planlamanı nasıl etkiler?`,opts:['Etkilemez: ETA ±1 saat penceresinin dışında','Pencere içinde bir kötüleşme: varış için değerlendirilmeli','Bir iyileşme: planlamada lehte sayılmaz'],a,
      why:a===0?`Grup ${hhmm(g.b)}Z'de bitiyor; pencere yaklaşık ${hhmm(wa)}–${hhmm(wb)}Z.`:a===1?`Grup pencereyle (${hhmm(wa)}–${hhmm(wb)}Z) kesişiyor ve koşulları kötüleştiriyor.`:'İyileşmeler, gerçekleşmeleri kesinleşene kadar planlamada lehte kullanılmaz; BECMG iyileşmesi aralığın sonundan itibaren sayılır.'};}
  else Q.q1={q:`${SC.dest} TAF'ında değişim grubu yok. Bu ne anlama gelir?`,opts:['Tahmin süresince önemli değişiklik beklenmiyor','TAF geçersizdir','Meydan kapalıdır'],a:0,why:'Ana koşullar tüm geçerlilik boyunca geçerlidir.'};
  const tk=SC.alts.find(k=>SC.wx[k].role==='trapWx')||SC.alts.find(k=>SC.wx[k].role==='trapNotam')||SC.alts[0];const w=windowWorst(SC.wx[tk],wa,wb);
  const ct=c=>c===Infinity?'Tavan yok':c+' ft';const c=ct(w.ceil);const mc=ceilOf(SC.wx[tk].main.cl);
  const pool=[ct(mc),w.ceil===Infinity?'1500 ft':ct(w.ceil+300),w.ceil===Infinity?'800 ft':ct(w.ceil+1000),'Tavan yok','500 ft','2000 ft'].filter((x,i,a)=>x!==c&&a.indexOf(x)===i).slice(0,3);
  const opts=R.sh([c,...pool]);
  Q.q2={q:`${tk} için ETA penceresindeki en düşük tahmini tavan (ceiling) nedir?`,opts,a:opts.indexOf(c),why:`Pencere içinde ana grup ve değişim grupları birlikte okunur; en kötü koşul: ${c}${w.src.length?` (${w.src[0].t} grubu)`:''}. BECMG iyileşmesi aralığın sonundan itibaren sayılır.`};
  const W=SC.wx[SC.base];Q.q3={q:`${SC.base} METAR'ında "Q${W.qnh}" neyi ifade eder?`,opts:[`Görüş ${W.qnh} m`,`QNH ${W.qnh} hPa`,`Rüzgâr ${String(W.qnh).slice(0,2)} kt`,'Sıcaklık farkı'],a:1,why:'Q grubu hPa cinsinden QNH\'yi verir.'};
  return Q;}
