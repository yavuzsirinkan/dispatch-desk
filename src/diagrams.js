/* ================= AKADEMİ DİYAGRAMLARI (SVG, tema değişkenleriyle) ================= */
const _T=(x,y,s,o)=>`<text x="${x}" y="${y}" ${o||''}>${s}</text>`;
const DG={};
DG.occ=`<svg viewBox="0 0 720 270"><g class="dgf">
<rect x="285" y="105" width="150" height="56" rx="10" class="b2"/>${_T(360,130,'Duty / Ops Manager','text-anchor="middle" class="tb"')}${_T(360,148,'vardiya sorumlusu','text-anchor="middle" class="ts"')}
${[[40,20,'Flight Dispatch','plan · release · takip',1],[285,10,'Crew Control','ekip · FTL'],[530,20,'MCC','teknik durum · MEL'],[40,190,'Load Control','loadsheet · NOTOC'],[285,205,'Network','rötar · iptal · ağ'],[530,190,'Ground Ops','istasyon · handling']].map(([x,y,t,s,h])=>`<rect x="${x}" y="${y}" width="150" height="50" rx="8" class="${h?'b3':'b1'}"/>${_T(x+75,y+22,t,'text-anchor="middle" class="tb"')}${_T(x+75,y+39,s,'text-anchor="middle" class="ts"')}<line x1="${x+75}" y1="${y+(y<100?50:0)}" x2="360" y2="${y<100?105:161}" class="ln"/>`).join('')}
<rect x="40" y="105" width="150" height="56" rx="8" class="b4"/>${_T(115,128,'Kaptan / ekip','text-anchor="middle" class="tb"')}${_T(115,145,'ACARS · SATCOM · telefon','text-anchor="middle" class="ts"')}<line x1="115" y1="70" x2="115" y2="105" class="ln2"/>
<rect x="530" y="105" width="150" height="56" rx="8" class="b1"/>${_T(605,128,'ATC · NM · MET','text-anchor="middle" class="tb"')}${_T(605,145,'dış paydaşlar','text-anchor="middle" class="ts"')}<line x1="435" y1="133" x2="530" y2="133" class="ln"/>
</g></svg>`;
DG.life=`<svg viewBox="0 0 720 150"><g class="dgf"><line x1="30" y1="70" x2="700" y2="70" class="ax"/>
${[[40,'EOBT−3s','ATC FPL'],[140,'EOBT−2s','OFP hazırlığı'],[240,'EOBT−75dk','brifing'],[330,'EOBT−30dk','loadsheet'],[420,'OUT','off-block'],[490,'OFF','kalkış'],[600,'ON','iniş'],[680,'IN','on-block']].map(([x,a,b],i)=>`<circle cx="${x}" cy="70" r="7" class="${i>=4?'dm':'db'}"/>${_T(x,45,a,'text-anchor="middle" class="tb"')}${_T(x,98,b,'text-anchor="middle" class="ts"')}`).join('')}
<rect x="490" y="112" width="110" height="20" rx="4" class="b3"/>${_T(545,126,'uçuş takibi','text-anchor="middle" class="ts"')}<rect x="420" y="136" width="260" height="8" rx="3" class="b2"/>${_T(30,140,'blok süresi OUT→IN','class="ts"')}
</g></svg>`;
DG.isa=`<svg viewBox="0 0 720 300"><g class="dgf"><line x1="80" y1="260" x2="680" y2="260" class="ax"/><line x1="80" y1="20" x2="80" y2="260" class="ax"/>
${[-60,-40,-20,0,20].map(t=>{const x=80+(t+60)*600/80;return `<line x1="${x}" y1="260" x2="${x}" y2="265" class="ax"/>${_T(x,280,t+'°C','text-anchor="middle" class="ts"')}`;}).join('')}
${[0,10,20,30,40].map(a=>{const y=260-a*1000*240/45000;return `<line x1="75" y1="${y}" x2="80" y2="${y}" class="ax"/>${_T(70,y+4,a+'k ft','text-anchor="end" class="ts"')}`;}).join('')}
<polyline points="${80+75*7.5},260 ${80+3.5*7.5},${260-36089*240/45000} ${80+3.5*7.5},${260-45000*240/45000}" class="lm" fill="none"/>
<line x1="80" y1="${260-36089*240/45000}" x2="680" y2="${260-36089*240/45000}" class="ld"/>${_T(470,260-36089*240/45000-8,'tropopoz 36.089 ft · −56,5°C','class="ts"')}
${_T(650,250,'15°C (MSL)','class="ts"')}${_T(420,168,'−1,98°C / 1000 ft','class="tb" transform="rotate(-16.6 420 168)"')}
<circle cx="${80+(-44.4+60)*7.5}" cy="${260-30000*240/45000}" r="5" class="db"/>${_T(80+(-44.4+60)*7.5+10,260-30000*240/45000+4,'FL300 ≈ −44°C','class="ts"')}
</g></svg>`;
DG.wind=`<svg viewBox="0 0 720 280"><defs><marker id="ah" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--mag)"/></marker><marker id="ah2" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--blue)"/></marker></defs><g class="dgf">
<rect x="250" y="20" width="44" height="245" rx="4" class="b1"/><line x1="272" y1="30" x2="272" y2="250" class="ld"/>${_T(272,256,'24','text-anchor="middle" class="tb"')}${_T(240,140,'pist 240°','text-anchor="end" class="ts"')}${_T(240,156,'iniş yönü ↑','text-anchor="end" class="ts"')}
<line x1="347" y1="40" x2="274" y2="168" class="lm" marker-end="url(#ah)"/>${_T(340,30,'rüzgâr 270°/20 kt (pist ile 30°)','class="tb"')}
<line x1="347" y1="40" x2="347" y2="166" class="lb" marker-end="url(#ah2)"/><line x1="347" y1="170" x2="279" y2="170" class="lb" marker-end="url(#ah2)"/>
${_T(360,100,'karşı rüzgâr = 20 × cos 30° ≈ 17 kt','class="tb"')}${_T(360,118,'pist ekseni boyunca, karşıdan','class="ts"')}${_T(360,190,'yan rüzgâr = 20 × sin 30° = 10 kt','class="tb"')}${_T(360,208,'sağdan','class="ts"')}
${_T(360,250,'Pratik kural: 30° → yarısı, 45° → %70, 60° → %87 yandan','class="ts"')}
</g></svg>`;
DG.wchain=`<svg viewBox="0 0 720 230"><g class="dgf">
${[['DOW',0,44.6,'b1'],['Payload',44.6,18,'b3'],['TOF',62.6,9.3,'b4']].map(([t,a,w,c])=>`<rect x="${60+a*7.5}" y="40" width="${w*7.5}" height="34" class="${c}"/>${_T(60+a*7.5+w*7.5/2,62,t,'text-anchor="middle" class="tb"')}`).join('')}
${[['ZFW',62.6,64.3,'MZFW'],['TOW',71.9,79,'MTOW'],['LW',66,67.4,'MLW']].map(([t,v,l,ln],i)=>{const y=110+i*36;return `<rect x="60" y="${y}" width="${v*7.5}" height="22" rx="3" class="${i==2?'b2':'b1'}"/>${_T(66,y+16,t+' '+v+' t','class="tb"')}<line x1="${60+l*7.5}" y1="${y-4}" x2="${60+l*7.5}" y2="${y+26}" class="lr"/>${_T(60+l*7.5+6,y+16,ln+' '+l+' t','class="ts"')}`;}).join('')}
${_T(60,25,'DOW + payload = ZFW · ZFW + takeoff fuel = TOW · TOW − trip = LW','class="ts"')}
</g></svg>`;
DG.cg=`<svg viewBox="0 0 720 290"><g class="dgf"><line x1="90" y1="250" x2="680" y2="250" class="ax"/><line x1="90" y1="20" x2="90" y2="250" class="ax"/>
${[15,20,25,30,35,40].map(c=>{const x=90+(c-12)*19;return `${_T(x,270,c+'%','text-anchor="middle" class="ts"')}<line x1="${x}" y1="250" x2="${x}" y2="20" class="gr"/>`;}).join('')}${_T(380,288,'CG (%MAC)','text-anchor="middle" class="ts"')}
${[40,50,60,70,80].map(w=>{const y=250-(w-35)*5;return `${_T(82,y+4,w+' t','text-anchor="end" class="ts"')}`;}).join('')}
<polygon points="${[[17,40],[15,55],[18,79],[33,79],[38,66],[37,40]].map(([c,w])=>(90+(c-12)*19)+','+(250-(w-35)*5)).join(' ')}" class="env"/>
${_T(90+(26-12)*19,250-(79-35)*5-6,'MTOW','text-anchor="middle" class="ts"')}
<circle cx="${90+(27-12)*19}" cy="${250-(62.6-35)*5}" r="6" class="db"/>${_T(90+(27-12)*19+10,250-(62.6-35)*5+4,'ZFW 62,6 t · %27','class="tb"')}
<circle cx="${90+(25.5-12)*19}" cy="${250-(71.9-35)*5}" r="6" class="dm"/>${_T(90+(25.5-12)*19+10,250-(71.9-35)*5+4,'TOW 71,9 t · %25,5','class="tb"')}
<line x1="${90+(25.5-12)*19}" y1="${250-(71.9-35)*5}" x2="${90+(27-12)*19}" y2="${250-(62.6-35)*5}" class="ld"/>${_T(330,92,'yakıt yandıkça CG kayar','text-anchor="end" class="ts"')}
</g></svg>`;
DG.metar=`<svg viewBox="0 0 720 150"><g class="dgf">
${[['EDDM','istasyon',0],['150550Z','gün/saat',1],['24009KT','rüzgâr',2],['7000','görüş',3],['R26R/P1500N','RVR',4],['BKN014','bulut/tavan',5],['06/03','sıcaklık/çiy',6],['Q1011','QNH',7],['NOSIG','trend',8]].reduce((a,[t,l,i])=>{const w=t.length*9.2+16;a.s+=`<rect x="${a.x}" y="30" width="${w}" height="34" rx="5" class="${['b1','b2','b3','b4'][i%4]}"/>${_T(a.x+w/2,52,t,'text-anchor="middle" class="tm"')}${_T(a.x+w/2,86+(i%2)*18,l,'text-anchor="middle" class="ts"')}`;a.x+=w+6;return a;},{x:10,s:''}).s}
</g></svg>`;
DG.taf=`<svg viewBox="0 0 720 200"><g class="dgf"><line x1="40" y1="150" x2="690" y2="150" class="ax"/>
${[6,7,8,9,10,11,12,13].map((h,i)=>`<line x1="${40+i*92.8}" y1="150" x2="${40+i*92.8}" y2="155" class="ax"/>${_T(40+i*92.8,170,p2(h)+'Z','text-anchor="middle" class="ts"')}`).join('')}
<rect x="40" y="46" width="370" height="30" class="b1"/>${_T(225,66,'ana grup: 5000 BR BKN006','text-anchor="middle" class="tb"')}
<rect x="410" y="46" width="186" height="30" class="hat"/>${_T(503,66,'BECMG 10–12 → 9999','text-anchor="middle" class="tb"')}<rect x="596" y="46" width="94" height="30" class="b2"/>${_T(643,66,'9999','text-anchor="middle" class="tb"')}
<rect x="133" y="92" width="278" height="24" class="b4"/>${_T(272,109,'TEMPO 07–10 3000 -RA BKN008','text-anchor="middle" class="ts"')}
<rect x="${40+2.49*92.8}" y="32" width="${2*92.8}" height="118" class="win"/>${_T(40+3.49*92.8,24,'ETA 0929Z ± 1 saat','text-anchor="middle" class="tm2"')}
${_T(40,192,'Pencere 0829–1029Z: TEMPO ve ana grup etkili, BECMG iyileşmesi henüz sayılmaz → en kötü: 3000 m, tavan 600 ft.','class="ts"')}
</g></svg>`;
DG.front=`<svg viewBox="0 0 720 250"><g class="dgf"><line x1="20" y1="220" x2="700" y2="220" class="ax"/>
<path d="M60 220 L250 220 L250 60 Q235 140 60 220Z" class="b1"/>${_T(120,205,'soğuk hava','class="tb"')}<path d="M250 60 L250 220" class="lb"/>
<path d="M210 70 q20 -40 50 -10 q30 -30 50 10 q-40 30 -100 0z" class="cb"/>${_T(325,50,'CB · TS · sağanak','class="ts"')}${_T(30,22,'SOĞUK CEPHE: dik, hızlı ilerler →','class="tb"')}
<path d="M420 220 L690 120 L690 220Z" class="b1"/>${_T(600,205,'soğuk hava','class="tb"')}<path d="M420 220 L690 120" class="lr"/>
<path d="M440 150 h220 q10 -14 -10 -20 h-200 q-20 6 -10 20z" class="cl"/><path d="M500 110 h180 q8 -10 -6 -14 h-170 q-14 4 -4 14z" class="cl"/>${_T(590,84,'NS · AS · uzun yağış · alçak tavan','text-anchor="middle" class="ts"')}
${_T(700,22,'SICAK CEPHE: yavaş, geniş alan →','text-anchor="end" class="tb"')}${_T(380,170,'sıcak hava ↑','text-anchor="middle" class="ts"')}
</g></svg>`;
DG.ils=`<svg viewBox="0 0 720 230"><g class="dgf"><line x1="20" y1="200" x2="700" y2="200" class="ax"/><rect x="600" y="196" width="100" height="8" class="b2"/>${_T(650,222,'pist eşiği →','text-anchor="middle" class="ts"')}
<line x1="140" y1="40" x2="600" y2="200" class="lm"/>${_T(150,30,'glide path ~3°','class="tb"')}
${[[200,'CAT I · DH 200 ft · RVR ≥ 550 m','lb'],[100,'CAT II · DH 100 ft · RVR ≥ 300 m','lr'],[50,'CAT III · DH < 100 ft veya yok · RVR 75 m\'ye kadar','ld']].map(([h,t,c])=>{const y=200-h*0.5,x=600-(200-y)*460/160;return `<line x1="30" y1="${y}" x2="${x}" y2="${y}" class="${c}"/><line x1="${x}" y1="${y}" x2="${x}" y2="200" class="ld"/><circle cx="${x}" cy="${y}" r="5" class="dm"/>${_T(34,y-6,t,'class="ts"')}`;}).join('')}
${_T(700,30,'karar yüksekliğinde pist görülmüyorsa pas geçilir','text-anchor="end" class="ts"')}
</g></svg>`;
DG.decl=`<svg viewBox="0 0 720 220"><g class="dgf"><rect x="60" y="100" width="480" height="30" class="b1"/>${_T(300,120,'pist','text-anchor="middle" class="tb"')}
<rect x="540" y="100" width="70" height="30" class="hat"/>${_T(575,150,'stopway','text-anchor="middle" class="ts"')}<rect x="540" y="96" width="140" height="38" class="cw"/>${_T(650,150,'clearway','text-anchor="middle" class="ts"')}
<line x1="130" y1="92" x2="130" y2="138" class="lr"/>${_T(130,160,'kaydırılmış eşik','text-anchor="middle" class="ts"')}
${[['TORA',60,540,80],['ASDA',60,610,58],['TODA',60,680,36],['LDA',130,540,182]].map(([t,a,b,y])=>`<line x1="${a}" y1="${y}" x2="${b}" y2="${y}" class="lb"/><line x1="${a}" y1="${y-5}" x2="${a}" y2="${y+5}" class="lb"/><line x1="${b}" y1="${y-5}" x2="${b}" y2="${y+5}" class="lb"/>${_T((a+b)/2,y-6,t,'text-anchor="middle" class="tb"')}`).join('')}
</g></svg>`;
DG.fuel=`<svg viewBox="0 0 720 320"><g class="dgf">
${(()=>{const B=[['Taxi',275,'b2',22],['Trip',5810,'b1',96],['Contingency',291,'b4',26],['Alternate',1203,'b3',34],['Final reserve',1090,'br',32],['Extra',555,'b4',26]];let y=300,s='';const Y=[];B.forEach(([t,v,c,h])=>{y-=h;Y.push([y,h]);s+=`<rect x="250" y="${y}" width="130" height="${h}" class="${c}"/>${_T(315,y+h/2+4,t,'text-anchor="middle" class="tb"')}${_T(392,y+h/2+4,v.toLocaleString('tr-TR')+' kg','class="ts mono"')}`;});
 const top=Y[5][0],b=(x,y1,y2,t,c,anc)=>`<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" class="${c}"/><line x1="${x}" y1="${y1}" x2="${x+(anc?-8:8)}" y2="${y1}" class="${c}"/><line x1="${x}" y1="${y2}" x2="${x+(anc?-8:8)}" y2="${y2}" class="${c}"/>${_T(anc?x-14:x+14,(y1+y2)/2+4,t,anc?'text-anchor="end" class="tb"':'class="tb"')}`;
 return s+b(240,top,Y[1][0]+Y[1][1],'takeoff fuel','lb',1)+b(240,top,Y[2][0]+Y[2][1],'','lr',0)+_T(150,top+50,'inişte kalması planlanan','text-anchor="end" class="ts"')+_T(150,top+64,'(Trip dışındaki her şey)','text-anchor="end" class="ts"')+b(480,top,300,'BLOCK 9.224 kg','lm',0)+_T(480,18,'Bloklar ölçeksizdir; değerler Ders 5.2 örneğidir.','class="ts"');})()}
</g></svg>`;
DG.hold=`<svg viewBox="0 0 720 230"><g class="dgf"><path d="M220 70 H480 A50 50 0 0 1 480 170 H220 A50 50 0 0 1 220 70Z" class="lmF"/>
<circle cx="220" cy="170" r="7" class="dm"/>${_T(220,200,'bekleme noktası (fix)','text-anchor="middle" class="tb"')}
${_T(350,158,'← inbound bacak · FL140 ve altı 1 dk','text-anchor="middle" class="ts"')}${_T(350,62,'outbound bacak','text-anchor="middle" class="ts"')}${_T(560,124,'standart: sağa dönüşler','class="ts"')}
<path d="M80 170 H213" class="lb"/>${_T(80,160,'giriş','class="ts"')}
</g></svg>`;
DG.air=`<svg viewBox="0 0 720 250"><g class="dgf"><line x1="20" y1="230" x2="700" y2="230" class="ax"/>
<rect x="20" y="20" width="680" height="45" class="b2"/>${_T(360,48,'Sınıf A/C · üst hava sahası (FL195 üzeri, örnek)','text-anchor="middle" class="tb"')}
<path d="M200 65 H520 V110 H460 V160 H400 V230 H320 V160 H260 V110 H200Z" class="b1"/>${_T(360,92,'TMA (C/D)','text-anchor="middle" class="tb"')}${_T(360,205,'CTR','text-anchor="middle" class="tb"')}
<rect x="20" y="170" width="180" height="60" class="b4"/><rect x="520" y="170" width="180" height="60" class="b4"/>${_T(110,205,'G / E','text-anchor="middle" class="tb"')}${_T(610,205,'G / E','text-anchor="middle" class="tb"')}
<circle cx="360" cy="228" r="5" class="dm"/>${_T(360,246,'meydan','text-anchor="middle" class="ts"')}
</g></svg>`;
DG.gc=`<svg viewBox="0 0 720 260"><g class="dgf">${[60,120,180,240,300,360,420,480,540,600,660].map(x=>`<line x1="${x}" y1="20" x2="${x}" y2="240" class="gr"/>`).join('')}${[60,110,160,210].map(y=>`<line x1="20" y1="${y}" x2="700" y2="${y}" class="gr"/>`).join('')}
<circle cx="100" cy="190" r="7" class="dm"/><circle cx="620" cy="170" r="7" class="dm"/>${_T(100,214,'A','text-anchor="middle" class="tb"')}${_T(620,194,'B','text-anchor="middle" class="tb"')}
<line x1="100" y1="190" x2="620" y2="170" class="lb"/>${_T(360,195,'loksodrom: sabit yön, daha uzun','text-anchor="middle" class="ts"')}
<path d="M100 190 Q360 20 620 170" class="lm" fill="none"/>${_T(360,90,'büyük daire: en kısa yol (Mercator\'da eğri)','text-anchor="middle" class="tb"')}
</g></svg>`;
DG.etops=`<svg viewBox="0 0 720 250"><g class="dgf"><circle cx="150" cy="140" r="110" class="cw"/><circle cx="560" cy="140" r="110" class="cw"/>
<circle cx="150" cy="140" r="6" class="dm"/><circle cx="560" cy="140" r="6" class="dm"/>${_T(150,165,'ERA 1','text-anchor="middle" class="tb"')}${_T(560,165,'ERA 2','text-anchor="middle" class="tb"')}
<line x1="20" y1="80" x2="700" y2="80" class="lm"/>${_T(360,70,'rota','text-anchor="middle" class="tb"')}<line x1="355" y1="60" x2="355" y2="230" class="ld"/>${_T(360,240,'kritik nokta (eşit süre)','text-anchor="middle" class="ts"')}
${_T(360,20,'Yarıçap: onaylı tek motor divert süresi (ör. 120 dk)','text-anchor="middle" class="ts"')}
</g></svg>`;
DG.drift=`<svg viewBox="0 0 720 240"><g class="dgf"><line x1="40" y1="220" x2="700" y2="220" class="ax"/>
<path d="M40 220 L120 170 L180 190 L260 120 L330 150 L410 110 L480 160 L560 140 L700 190 L700 220Z" class="terr"/>${_T(470,205,'arazi','class="ts"')}
<path d="M40 30 H200 Q300 40 380 70 H700" class="lm" fill="none"/>${_T(60,22,'FL370 · motor arızası','class="tb"')}${_T(560,62,'tek motor tavanı (drift-down)','class="ts"')}
<path d="M40 50 H200 Q300 60 380 90 H700" class="ld" fill="none"/>${_T(700,104,'net yol: arazinin en az 2000 ft üstünde','text-anchor="end" class="ts"')}
</g></svg>`;
DG.cheese=`<svg viewBox="0 0 720 240"><defs><marker id="ahc" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--bad)"/></marker></defs><g class="dgf">
${['Mevzuat ve prosedürler','Planlama sistemi','Dispeçer kontrolü','Kaptan incelemesi'].map((t,i)=>{const x=150+i*135;return `<rect x="${x}" y="40" width="40" height="150" rx="8" class="ch"/><circle cx="${x+20}" cy="${70+i*13%40}" r="7" class="hole"/><circle cx="${x+20}" cy="120" r="9" class="hole"/><circle cx="${x+20}" cy="${165-i*9}" r="6" class="hole"/>${_T(x+20,212,t,'text-anchor="middle" class="ts"')}`;}).join('')}
<line x1="40" y1="120" x2="690" y2="120" class="lr" stroke-dasharray="7 5" marker-end="url(#ahc)"/>${_T(40,110,'tehlike','class="tb"')}${_T(690,108,'olay','text-anchor="end" class="tb"')}
${_T(360,24,'Her katmanın zayıf noktaları (delikler) aynı anda hizalanırsa tehlike olaya ulaşır.','text-anchor="middle" class="ts"')}
</g></svg>`;
DG.sa=`<svg viewBox="0 0 720 170"><g class="dgf">
${[['Algı','neler oluyor?',20],['Anlama','bu ne demek?',200],['Öngörü','ne olacak?',380],['Karar ve eylem','',560]].map(([t,s,x],i)=>`<rect x="${x}" y="40" width="${i==3?140:150}" height="60" rx="10" class="${['b1','b3','b4','b2'][i]}"/>${_T(x+(i==3?70:75),66,t,'text-anchor="middle" class="tb"')}${_T(x+75,84,s,'text-anchor="middle" class="ts"')}${i<3?`<line x1="${x+150}" y1="70" x2="${x+180}" y2="70" class="lb"/>`:''}`).join('')}
<path d="M630 100 V140 H95 V100" class="ld" fill="none"/>${_T(360,158,'geri bildirim: sonuçlar yeni algıyı besler','text-anchor="middle" class="ts"')}
</g></svg>`;
DG.dg=`<svg viewBox="0 0 720 170"><g class="dgf">${['Patlayıcı','Gaz','Yanıcı sıvı','Yanıcı katı','Oksitleyici','Zehirli/bulaşıcı','Radyoaktif','Aşındırıcı','Çeşitli'].map((t,i)=>{const x=45+i*78;return `<rect x="${x-24}" y="34" width="48" height="48" transform="rotate(45 ${x} 58)" class="${['br','b3','br','b4','b4','b2','b4','b2','b1'][i]}"/>${_T(x,65,i+1,'text-anchor="middle" class="tbig"')}${_T(x,120,t,'text-anchor="middle" class="ts"')}`;}).join('')}
${_T(360,155,'Sınıf numaraları (etiketler temsilidir)','text-anchor="middle" class="ts"')}</g></svg>`;
const DIAG={'1.1':[['occ','Bir OCC\'nin yapısı ve dispeçerin bilgi akışındaki yeri.']],'1.2':[['life','Kısa-orta menzilli bir uçuşun yaşam döngüsü.']],'1.4':[['isa','ISA: sıcaklık irtifayla düşer, tropopozda sabitlenir.'],['wind','Rüzgâr vektörünün karşı ve yan bileşenlerine ayrılması.']],
 '2.1':[['wchain','Ağırlık zinciri ve yapısal limitler (örnek değerler).']],'2.6':[['cg','Ağırlık ve %MAC ekseninde CG zarfı; ZFW ve TOW noktaları.']],'3.1':[['metar','Bir METAR\'ın grupları ve sırası.']],'3.2':[['taf','ETA penceresi ve değişim gruplarının planlamaya uygulanması.']],
 '3.6':[['front','Soğuk ve sıcak cephe kesiti.']],'3.5':[['ils','ILS yaklaşmasında kategorilere göre karar yükseklikleri.']],'2.5':[['decl','Beyan edilen mesafeler.']],'5.2':[['fuel','Yakıt bileşenleri yığını (Ders 5.2 örneği).']],'6.2':[['hold','Standart bekleme paterni.']],
 '9.3':[['air','Hava sahası yapısına örnek: CTR, TMA ve üst hava sahası.']],'9.1':[['gc','Büyük daire ile loksodromun karşılaştırması.']],'5.6':[['etops','ETOPS: ERA\'ların tek motor süre yarıçapları ve kritik nokta.'],['drift','Motor arızasında drift-down profili ve arazi marjı.']],
 '7.2':[['cheese','Reason\'ın İsviçre peyniri modeli.']],'7.1':[['sa','Endsley\'nin durum farkındalığı modeli.']],'10.1':[['dg','Dokuz tehlikeli madde sınıfı.']]};
function figHTML(k,cap){return `<figure class="dgfig">${DG[k]}<figcaption>${cap}</figcaption></figure>`;}
function withDiagrams(l){const ds=DIAG[l.id];if(!ds)return l.body;const figs=ds.map(([k,c])=>figHTML(k,c));const P=l.body.split('<h3>');
  if(P.length<3)return l.body+figs.join('');const out=P.map((p,i)=>i===0?p:'<h3>'+p);const ins={};
  figs.forEach((f,i)=>{const j=Math.min(i===0?2:Math.max(3,out.length-1),out.length-1);ins[j]=(ins[j]||'')+f;});
  Object.keys(ins).forEach(j=>{out[j]=ins[j]+out[j];});return out.join('');}
