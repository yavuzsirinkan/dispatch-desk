/* ================= AKADEMİ: ODAKLI ÇALIŞMA ARAYÜZÜ =================
   Çalışma masası (yalnız sıradaki adım) + ders adımları (Oku → Özet → Test) + istenince açılan yol haritası. */
let _ORD=null;const ordL=()=>_ORD||(_ORD=(()=>{const o=[];PHASES.forEach(p=>p.ls.forEach(id=>{if(lessonById(id)&&!o.includes(id))o.push(id);}));L.forEach(l=>{if(!o.includes(l.id))o.push(l.id);});return o;})());
const phaseOf=id=>PHASES.findIndex(p=>p.ls.includes(id));
const txtLen=h=>stripT(h).trim().length;
function lsteps(l){if(l._st)return l._st;const html=withDiagrams(l);let raw=html.split(/(?=<h3>)/).filter(h=>txtLen(h)||/<figure|<table|<svg/.test(h));
  const parts=[];let buf='';raw.forEach((h,i)=>{buf+=h;const last=i===raw.length-1;if(last||txtLen(buf)>=700){parts.push(buf);buf='';}});if(buf)parts.length?parts[parts.length-1]+=buf:parts.push(buf);
  if(parts.length>1&&txtLen(parts[parts.length-1])<350){parts[parts.length-2]+=parts.pop();}
  const tt=h=>{const m=h.match(/<h3>([\s\S]*?)<\/h3>/);return m?stripT(m[1]).trim():'Giriş';};
  const st=parts.map(h=>({k:'read',t:/^\s*<h3>/.test(h)?tt(h):'Giriş',h}));
  const deep=lxHTML(l,'deep');if(deep)st.push({k:'read',t:'Derinleşme',h:deep});
  if(l.tool||l.tool2)st.push({k:'tool',t:'Hesapla'});
  const sum=lxHTML(l);if(sum)st.push({k:'sum',t:'Özet',h:sum});
  st.push({k:'quiz',t:'Test'});return l._st=st;}
const lsCur=l=>Math.min(Math.max(0,(PR.ls||{})[l.id]||0),lsteps(l).length-1);
const nextOf=id=>{const i=ordL().indexOf(id);return i>=0&&i<ordL().length-1?lessonById(ordL()[i+1]):null;};
function sbar(home){return `<div class="sbar">${home?`<span class="sbt">Dispeçer Akademisi</span>`:`<button class="sbb" data-act="apage" data-p="home">← Çalışma masası</button>`}<span class="sp"></span><button class="sbb" data-act="apage" data-p="search" aria-label="Ara ve sözlük">⌕ Ara</button><button class="sbb" data-act="amap">☰ Tüm dersler</button></div>`;}
function stepper(l,cur){const st=lsteps(l);return `<div class="stepper" role="list">${st.map((s,i)=>`<button role="listitem" class="sg ${i<cur?'dn':''} ${i===cur?'cu':''} k-${s.k}" data-act="lstep" data-l="${l.id}" data-i="${i}" title="${esc(s.t)}" aria-label="Adım ${i+1}: ${esc(s.t)}"></button>`).join('')}</div>`;}
function focusQuiz(l){const n=l.quiz.length,att=PR.acad.att[l.id]||0;PR.tq=PR.tq||{};let qi=PR.tq[l.id];if(qi==null){qi=l.quiz.findIndex((_,i)=>PR.acad.q[l.id+'_'+i]==null);if(qi<0)qi=n;PR.tq[l.id]=qi;}
  if(qi>=n){const sc=lessonScore(l),ok=sc.ok/sc.n>=PASS_L,nx=nextOf(l.id);
    return `<div class="fres ${ok?'pass':'fail'}"><div class="fbig mono">${sc.ok}/${sc.n}</div><h2>${ok?'Ders tamamlandı':'Biraz daha çalışalım'}</h2><p>${ok?'Yanlış yaptığın sorular tekrar listene eklendi; birkaç gün içinde yeniden karşına çıkacak.':'Dersi geçmek için en az '+Math.ceil(PASS_L*sc.n)+' doğru gerekir. Özeti bir kez daha okuyup testi yeniden çözebilirsin; şıkların yeri değişecek.'}</p>
    <div class="snav c">${ok?(nx?`<button class="btn pri big" data-act="lesson" data-id="${nx.id}">Sıradaki ders: ${nx.id} ${nx.t} →</button>`:`<button class="btn pri big" data-act="apage" data-p="exam">Tüm dersler bitti: deneme sınavına geç →</button>`):`<button class="btn pri big" data-act="aretry" data-l="${l.id}">Testi yeniden çöz</button>`}
    ${ok?`<button class="btn" data-act="aretry" data-l="${l.id}">Testi yeniden çöz</button>`:`<button class="btn" data-act="lstep" data-l="${l.id}" data-i="${lsteps(l).length-2}">Özete dön</button>`}<button class="btn" data-act="apage" data-p="home">Çalışma masası</button></div></div>`;}
  const Q=l.quiz[qi],a=PR.acad.q[l.id+'_'+qi],pm=permFor(l.id+'_'+qi+'#'+att,Q.opts.length);
  return `<div class="fq"><p class="qn mono">Soru ${qi+1} / ${n}</p><p class="qt">${Q.q}</p><div class="opts">${pm.map((oi,j)=>`<button data-act="aquiz" data-l="${l.id}" data-q="${qi}" data-o="${oi}" ${a!=null?'disabled':''} class="${a!=null?(oi===Q.a?'right':oi===a?'wrong':''):''}"><span class="mono">${'ABCD'[j]})</span> ${Q.opts[oi]}</button>`).join('')}</div>
  ${a!=null?`<div class="why"><b>${a===Q.a?'Doğru.':'Yanlış.'}</b> ${Q.why}</div><div class="snav"><span></span><button class="btn pri" data-act="tqn" data-l="${l.id}" data-i="${qi+1}">${qi+1<n?'Sonraki soru →':'Sonucu gör →'}</button></div>`:`<p class="note">Bir şık seç. Cevabın hemen açıklanır.</p>`}</div>`;}
function focusLesson(l){const st=lsteps(l),cur=lsCur(l),s=st[cur],m=modById(l.mod),mi=MODS.indexOf(m);let body;
  if(s.k==='quiz')body=focusQuiz(l);
  else if(s.k==='tool')body=`<p class="note">Bu dersin hesap aracı. Değerleri değiştirip sonucun nasıl değiştiğini gözle.</p>${l.tool?toolHTML(l.tool):''}${l.tool2?toolHTML(l.tool2):''}`;
  else if(s.k==='sum')body=`<p class="note">Geçmeden önce: ana noktalar ve sık yapılan hatalar.</p>${s.h}`;
  else body=s.h;
  const nav=s.k==='quiz'?'':`<div class="snav">${cur>0?`<button class="btn" data-act="lstep" data-l="${l.id}" data-i="${cur-1}">← Geri</button>`:'<span></span>'}<button class="btn pri big" data-act="lstep" data-l="${l.id}" data-i="${cur+1}">${st[cur+1].k==='quiz'?'Teste geç →':'Devam →'}</button></div>`;
  return `${sbar()}<header class="lhead"><p class="crumb">Modül ${mi+1} · ${m.t}</p><h1>${l.id} ${l.t}</h1>${stepper(l,cur)}<p class="stn"><span class="note">Adım ${cur+1} / ${st.length}${s.k!=='read'||!/^\s*<h3>/.test(s.h)?' · <b>'+s.t+'</b>':''}${lessonDone(l)?' · <span class="okt">tamamlandı</span>':''}</span><button class="lnk" data-act="aview">tek sayfada göster</button></p></header>
  <article class="lesson reading">${body}</article>${nav}`;}
function fullLesson(l){return `${sbar()}<p class="note" style="text-align:right;margin:-6px 0 6px"><button class="lnk" data-act="aview">adım adım göster</button></p>${lessonHTML(l).replace('<div class="lesson">','<div class="lesson reading">')}`;}
function deskHome(){const done=L.filter(lessonDone).length,due=srsDue().length;
  const last=PR.alast&&lessonById(PR.alast),nx=(last&&!lessonDone(last))?last:lessonById(ordL().find(id=>!lessonDone(lessonById(id)))||'');
  const fresh=!done&&!last;let main;
  if(nx){const pi=phaseOf(nx.id),P=PHASES[pi],started=(PR.ls||{})[nx.id]>0,st=lsteps(nx);const pd=P?P.ls.filter(id=>lessonDone(lessonById(id))).length:0;
    main=`<div class="nextc"><p class="kick">${started?'Kaldığın yerden devam et':fresh?'İlk adım':'Sıradaki ders'}</p><h2>${nx.id} ${nx.t}</h2><p class="note">${modById(nx.mod).t} · ~${nx.min} dk · ${st.length} adım${started?` · ${lsCur(nx)+1}. adımdasın`:''}</p>
    <button class="btn pri big" data-act="lesson" data-id="${nx.id}">${started?'Devam et':'Başla'} →</button></div>
    ${P?`<div class="phl"><div class="wxhead"><span class="note">Aşama ${pi+1} / ${PHASES.length}</span><b>${P.t}</b><span class="mono note">${pd}/${P.ls.length}</span></div><div class="bar"><i style="width:${pd/P.ls.length*100}%"></i></div></div>`:''}`;}
  else main=`<div class="nextc"><p class="kick">Tüm dersler tamamlandı</p><h2>Sıra uygulamada</h2><p class="note">Atölyede hesap türlerini otomatikleştir, ardından deneme sınavlarını çöz.</p><button class="btn pri big" data-act="apage" data-p="ws">Uygulama atölyesi →</button> <button class="btn big" data-act="apage" data-p="exam">Deneme sınavları</button></div>`;
  const prevP=nx?PHASES[phaseOf(nx.id)-1]:null,pracHint=prevP&&prevP.prac&&prevP.prac.includes('tut')?`<div class="side"><b>Önerilen uygulama:</b> Planlama aşamasını bitirdin. Eğitim görevini yapmak, öğrendiklerini masada birleştirir. <button class="lnk" data-act="take" data-i="-1">Eğitim görevini aç</button></div>`:'';
  return `${sbar(true)}<div class="deskh">${fresh?`<h1>Dispeçerliği adım adım öğren</h1><p class="lede">Her ders birkaç kısa bölümden, bir özetten ve 5 soruluk bir testten oluşur. Sadece önündeki adıma odaklan; sıra senin için hazır.</p>`:`<h1>Bugün nereden devam ediyoruz?</h1><p class="lede">${done} / ${L.length} ders tamamlandı.</p><div class="bar thin"><i style="width:${done/L.length*100}%"></i></div>`}</div>
  ${main}${due?`<div class="side rv"><span><b>${due} soru tekrar bekliyor.</b> Yaklaşık ${Math.max(1,Math.round(due*0.5))} dk. Unutmadan önce bakmak en verimli zaman.</span><button class="btn" data-act="rvstart">Tekrar et</button></div>`:''}${pracHint}${bkNeeded()?`<div class="side"><span><b>İlerlemeni yedekle.</b> Son yedek: ${bkAgo(PR.lastBk)}.</span><button class="btn" data-act="bkopen">Yedek al</button></div>`:''}
  <details class="more"><summary>Diğer çalışma araçları</summary><div class="morel">${[['prog','Eğitim programı','9 aşamalı yol ve hazırlık göstergesi'],['ws','Uygulama atölyesi','Sınırsız hesap sorusu, adım adım çözüm'],['exam','Deneme sınavları','Teori ve uygulama, SHGM formatına yakın'],['rev','Tekrar ve hata defteri','Yanlışların aralıklı tekrarı'],['search','Ara ve sözlük',GLOSS.length+' terim']].map(([p,t,d])=>`<button class="lk" data-act="apage" data-p="${p}"><b>${t}</b><br><span class="note">${d}</span></button>`).join('')}</div></details>`;}
function studyHTML(){const l=PR.lesson?lessonById(PR.lesson):null;
  if(l)return `<div class="scol">${PR.aview==='full'?fullLesson(l):focusLesson(l)}</div>`;
  const p=PR.apage;if(!p||p==='home')return `<div class="scol">${deskHome()}</div>`;
  const inner=p==='prog'?programHTML():p==='ws'?wsHTML():p==='exam'?examHTML():p==='rev'?revHTML():p==='search'?searchHTML():deskHome();
  return `<div class="scol wide">${sbar()}${inner}</div>`;}
const mapHead=()=>`<li class="maph"><b>Yol haritası</b><button class="btn sm" data-act="amap" aria-label="Kapat">✕ Kapat</button></li>`;
