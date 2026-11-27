/* ================= AKADEMİ 4 — test mekaniği, hata defteri, aralıklı tekrar, arama, menü ================= */
L.forEach(l=>{if(QB[l.id])l.quiz=QB[l.id].map(([q,opts,a,why])=>({q,opts,a,why}));});
const hashS=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;};
const permFor=(key,n)=>shuf([...Array(n).keys()],rng(hashS(key)));
const PASS_L=0.8;
function lessonScore(l){const r=l.quiz.map((Q,i)=>PR.acad.q[l.id+'_'+i]);const ans=r.filter(x=>x!=null).length;const ok=l.quiz.filter((Q,i)=>r[i]===Q.a).length;return {ans,ok,n:l.quiz.length};}
function acadMigrate(){if(PR.acadV!==2){PR.acad={q:{},att:{}};PR.acadV=2;}PR.acad.att=PR.acad.att||{};PR.srs=PR.srs||{};PR.examHist=PR.examHist||[];}

/* ---------- Aralıklı tekrar (Leitner) ---------- */
const BOX_DAYS={1:0,2:1,3:3,4:7,5:16};const DAY=864e5;
function srsRecord(qid,good){const s=PR.srs;const e=s[qid];const now=Date.now();
  if(!good){s[qid]={b:1,due:now+BOX_DAYS[1]*DAY,w:((e&&e.w)||0)+1,r:(e&&e.r)||0,t:now};return;}
  if(!e)return; e.r=(e.r||0)+1;e.t=now; if(e.b>=5){e.b=6;e.due=Infinity;} else {e.b++;e.due=now+BOX_DAYS[e.b]*DAY;}}
const srsDue=()=>Object.entries(PR.srs||{}).filter(([id,e])=>e.b<6&&e.due<=Date.now()&&getQ(id)).map(([id])=>id);
const srsOpen=()=>Object.entries(PR.srs||{}).filter(([id,e])=>e.b<6&&getQ(id));
function revHTML(){const due=srsDue(),open=srsOpen(),R=PR.rev;
  if(R&&!R.done){const id=R.ids[R.i],Q=getQ(id),pm=permFor(id+'#'+R.seed,Q.opts.length),a=R.ans[R.i];
   return `<p class="crumb">Akademi · Tekrar</p><div class="exbar"><b>Tekrar oturumu</b><span>${R.i+1} / ${R.ids.length}</span><span class="note">${Q.src}</span></div>
   <div class="card q exam ${Q.en?'en':''}"><p class="qq">${Q.q}</p><div class="opts">${pm.map((oi,j)=>`<button data-act="rvans" data-o="${oi}" ${a!=null?'disabled':''} class="${a!=null?(oi===Q.a?'right':oi===a?'wrong':''):''}"><span class="mono">${'ABCD'[j]})</span> ${Q.opts[oi]}</button>`).join('')}</div>
   ${a!=null?`<div class="why"><b>${a===Q.a?'Doğru.':'Yanlış.'}</b> ${Q.why} ${a===Q.a?`<span class="pill p-ok">${PR.srs[id]&&PR.srs[id].b>=6?'ÖĞRENİLDİ':'kutu '+(PR.srs[id]?PR.srs[id].b:'')+' · sonraki tekrar '+nextTxt(PR.srs[id])}</span>`:'<span class="pill p-bad">kutu 1’e döndü</span>'}</div>`:''}</div>
   <div class="nav"><button class="btn sm" data-act="rvquit">Oturumu bitir</button>${a!=null?`<button class="btn pri" data-act="rvnext">${R.i<R.ids.length-1?'Sonraki →':'Sonuçları gör'}</button>`:'<span></span>'}</div>`;}
  const last=R&&R.done?`<div class="card res ${R.ok/R.ids.length>=0.8?'pass':''}"><div class="big mono">${R.ok}/${R.ids.length}</div><div><b>Son oturum</b> · doğru bilinenler bir üst kutuya geçti, yanlışlar kutu 1’e döndü.</div></div>`:'';
  const boxes=[1,2,3,4,5].map(b=>open.filter(([_,e])=>e.b===b).length),learned=Object.values(PR.srs||{}).filter(e=>e.b>=6).length;
  return `<p class="crumb">Akademi · Tekrar</p><h1>Aralıklı tekrar</h1><p class="lede">Yanlış yaptığın her soru (ders testleri, deneme sınavları) buraya düşer ve unutma eğrisine göre geri gelir: hemen, sonra 1, 3, 7 ve 16 gün sonra. Beş kez üst üste doğru bildiğin soru öğrenilmiş sayılır.</p>${last}
  <div class="card"><div class="wxhead"><b>Bugün tekrar edilecek</b><span class="pill ${due.length?'p-warn':'p-ok'}">${due.length}</span></div>
  <div class="boxes">${boxes.map((n,i)=>`<div class="bx"><b class="mono">${n}</b><span>Kutu ${i+1}<br><i>${['hemen','1 gün','3 gün','7 gün','16 gün'][i]}</i></span></div>`).join('')}<div class="bx ok"><b class="mono">${learned}</b><span>Öğrenildi</span></div></div>
  <div class="nav" style="margin-top:12px"><span class="note">${open.length?'':'Henüz hata defterinde soru yok. Ders testleri ve deneme sınavlarındaki yanlışlar burada birikir.'}</span><button class="btn pri" data-act="rvstart" ${due.length?'':'disabled'}>Tekrara başla (${Math.min(20,due.length)} soru)</button></div></div>
  ${notebookHTML()}`;}
const nextTxt=e=>{if(!e||e.due===Infinity)return '—';const d=(e.due-Date.now())/DAY;return d<0.05?'şimdi':Math.round(d)+' gün sonra';};
function notebookHTML(){const f=PR.nbf||'all';const items=Object.entries(PR.srs||{}).map(([id,e])=>[id,e,getQ(id)]).filter(x=>x[2]&&(f==='all'||(f==='EN'?x[2].en:x[2].mod===f&&!x[2].en))).sort((a,b)=>(b[1].w-a[1].w)||(a[1].b-b[1].b));
  const mods=[...new Set(Object.keys(PR.srs||{}).map(getQ).filter(Boolean).map(Q=>Q.en?'EN':Q.mod))];
  return `<h2>Hata defteri</h2><div class="chips">${['all',...mods].map(m=>`<button class="chip ${f===m?'done':''}" data-act="nbf" data-m="${m}">${m==='all'?'Tümü':m==='EN'?'İngilizce':(MODS.indexOf(modById(m))+1)+' · '+modById(m).t}</button>`).join('')}</div>
  ${items.length?items.slice(0,60).map(([id,e,Q])=>`<div class="card q nb"><p class="note" style="margin:0">${Q.src} · ${e.w} kez yanlış · ${e.b>=6?'<b>öğrenildi</b>':'kutu '+e.b}</p><p>${Q.q}</p><p>Doğru cevap: <b>${Q.opts[Q.a]}</b></p><div class="why">${Q.why}</div></div>`).join(''):'<p class="note">Bu filtrede kayıt yok.</p>'}`;}
function rvStart(){const due=shuf(srsDue(),rng(Date.now()>>>0)).slice(0,20);if(!due.length)return;PR.rev={ids:due,i:0,ans:{},ok:0,seed:(Date.now()%1e6)|0,done:false};}

/* ---------- Ders testi ---------- */
function lessonQuizHTML(l){const att=PR.acad.att[l.id]||0,sc=lessonScore(l),done=sc.ans===sc.n;
  const qs=l.quiz.map((Q,qi)=>{const a=PR.acad.q[l.id+'_'+qi];const pm=permFor(l.id+'_'+qi+'#'+att,Q.opts.length);
   return `<div class="card q"><p><span class="mono note">${qi+1}/${sc.n}</span> ${Q.q}</p><div class="opts">${pm.map((oi,j)=>`<button data-act="aquiz" data-l="${l.id}" data-q="${qi}" data-o="${oi}" ${a!=null?'disabled':''} class="${a!=null?(oi===Q.a?'right':oi===a?'wrong':''):''}"><span class="mono">${'ABCD'[j]})</span> ${Q.opts[oi]}</button>`).join('')}</div>${a!=null?`<div class="why"><b>${a===Q.a?'Doğru.':'Yanlış.'}</b> ${Q.why}</div>`:''}</div>`;}).join('');
  const res=done?`<div class="card res ${sc.ok/sc.n>=PASS_L?'pass':'fail'}"><div class="big mono">${sc.ok}/${sc.n}</div><div><b>${sc.ok/sc.n>=PASS_L?'Ders tamamlandı.':'Ders tamamlanmadı: en az '+Math.ceil(PASS_L*sc.n)+' doğru gerekir.'}</b> Yanlışların tekrar listesine eklendi.<div style="margin-top:8px"><button class="btn sm" data-act="aretry" data-l="${l.id}">Testi yeniden çöz (şıklar karışır)</button></div></div></div>`:'';
  return `<h2>Kendini test et</h2><p class="note">Ders, ${sc.n} sorudan en az ${Math.ceil(PASS_L*sc.n)} doğruyla tamamlanır. Şıkların sırası her denemede değişir.</p>${qs}${res}`;}

/* ---------- Arama ve sözlük ---------- */
const stripT=s=>s.replace(/<[^>]+>/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/\s+/g,' ');
const norm=s=>s.toLocaleLowerCase('tr-TR').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i');
let SIDX=null;const sIdx=()=>SIDX||(SIDX=L.map(l=>{const t=stripT(l.body+' '+(LX[l.id]?LX[l.id].key.join(' ')+' '+LX[l.id].err.join(' '):''));return {l,t,n:norm(l.t+' '+t)};}));
function searchRes(q){q=(q||'').trim();if(q.length<2)return `<p class="note">En az iki harf yaz. Örnek: <i>bingo</i>, <i>TEMPO</i>, <i>MZFW</i>, <i>ETOPS</i>, <i>7600</i>.</p>`;
  const nq=norm(q),words=nq.split(/\s+/).filter(Boolean);
  const g=GLOSS.filter(x=>words.every(w=>norm(x[0]+' '+x[1]+' '+x[2]).includes(w))).slice(0,12);
  const ls=sIdx().map(x=>{const hits=words.reduce((a,w)=>a+(x.n.split(w).length-1),0);return {x,hits,title:words.every(w=>norm(x.l.t).includes(w))};}).filter(r=>words.every(w=>r.x.n.includes(w))).sort((a,b)=>(b.title-a.title)||(b.hits-a.hits)).slice(0,15);
  const snip=t=>{const i=norm(t).indexOf(words[0]);const a=Math.max(0,i-70),b=Math.min(t.length,i+130);return (a?'…':'')+esc(t.slice(a,b)).replace(new RegExp('('+words.map(w=>w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')','gi'),'<mark>$1</mark>')+(b<t.length?'…':'');};
  return `${g.length?`<h3>Sözlük (${g.length})</h3>${g.map(x=>`<div class="gl"><b class="mono">${x[0]}</b><span>${x[1]}</span><p>${x[2]}${x[3]?` <button class="lnk" data-act="lesson" data-id="${x[3]}">Ders ${x[3]}</button>`:''}</p></div>`).join('')}`:''}
  <h3>Dersler (${ls.length})</h3>${ls.length?ls.map(r=>`<button class="lk srh" data-act="lesson" data-id="${r.x.l.id}"><span class="mono">${r.x.l.id}</span> <b>${r.x.l.t}</b><br><span class="note">${snip(r.x.t)}</span></button>`).join(''):'<p class="note">Derslerde eşleşme yok.</p>'}`;}
function searchHTML(){const q=PR.sq||'';return `<p class="crumb">Akademi · Ara ve sözlük</p><h1>Ara ve sözlük</h1><p class="lede">47 dersin tamamında ve ${GLOSS.length} terimlik sözlükte ara. Kısaltmalar, kurallar, kodlar.</p>
  <input class="srch" type="search" data-in="srch" placeholder="Ara: bingo, TEMPO, MZFW, 7600…" value="${esc(q)}" aria-label="Akademide ara"><div id="srchres">${searchRes(q)}</div>
  <h2>Tüm sözlük</h2><div class="glall">${GLOSS.slice().sort((a,b)=>a[0].localeCompare(b[0],'tr')).map(x=>`<div class="gl"><b class="mono">${x[0]}</b><span>${x[1]}</span><p>${x[2]}${x[3]?` <button class="lnk" data-act="lesson" data-id="${x[3]}">Ders ${x[3]}</button>`:''}</p></div>`).join('')}</div>`;}

/* ---------- Menü ---------- */
const OPENM=new Set();
function acadRail2(){const cur=PR.lesson?lessonById(PR.lesson):null;const due=srsDue().length;
  const pg=(p,n,t,b)=>`<li class="pg"><button data-act="apage" data-p="${p}" ${!PR.lesson&&PR.apage===p?'aria-current="step"':''}><span class="n">${n}</span><span>${t}</span><span>${b||''}</span></button></li>`;
  const big=typeof innerWidth==='undefined'||innerWidth>980;
  return pg('home','◆','Akademi ana sayfası')+pg('prog','▤','Eğitim programı')+pg('rev','↻','Tekrar ve hata defteri',due?`<span class="pill p-warn">${due}</span>`:'')+pg('ws','∑','Uygulama atölyesi')+pg('exam','✎','Deneme sınavları')+pg('search','⌕','Ara ve sözlük')+
  `<li class="mods"><details ${big?'open':''} data-dt="all"><summary>Modüller ve dersler${cur?` <span class="note">· şu an ${cur.id}</span>`:''}</summary>${MODS.map((m,mi)=>{const ls=L.filter(l=>l.mod===m.id),d=ls.filter(lessonDone).length;const open=(cur&&cur.mod===m.id)||OPENM.has(m.id);
   return `<details class="md" data-m="${m.id}" ${open?'open':''}><summary><span class="mono">${mi+1}</span><span>${m.t}</span><span class="mono note">${d}/${ls.length}</span></summary><ol>${ls.map(l=>`<li><button data-act="lesson" data-id="${l.id}" ${PR.lesson===l.id?'aria-current="step"':''}><span class="n">${l.id}</span><span>${l.t}</span><span class="dot ${lessonDone(l)?'done':''}"></span></button></li>`).join('')}</ol></details>`;}).join('')}</details></li>`;}
document.addEventListener('toggle',e=>{const d=e.target;if(d.classList&&d.classList.contains('md')){d.open?OPENM.add(d.dataset.m):OPENM.delete(d.dataset.m);}},true);
