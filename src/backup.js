/* ================= İLERLEME YEDEĞİ: kopyala/yapıştır kodu ve dosya ================= */
const BKV=1;let BK_DL=null;(async()=>{try{if(window.claude&&typeof window.claude.use==='function')BK_DL=await window.claude.use('downloads');}catch(e){BK_DL=null;}})();
const b64u={enc:u8=>{let s='';for(let i=0;i<u8.length;i+=0x8000)s+=String.fromCharCode.apply(null,u8.subarray(i,i+0x8000));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');},
 dec:str=>{str=str.replace(/-/g,'+').replace(/_/g,'/');while(str.length%4)str+='=';const s=atob(str);const u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u;}};
async function bkZip(txt){try{if(typeof CompressionStream!=='undefined'){const st=new Blob([txt]).stream().pipeThrough(new CompressionStream('deflate-raw'));return {z:1,b:new Uint8Array(await new Response(st).arrayBuffer())};}}catch(e){}return {z:0,b:new TextEncoder().encode(txt)};}
async function bkUnzip(u8,z){if(!z)return new TextDecoder().decode(u8);if(typeof DecompressionStream==='undefined')throw new Error('nozip');const st=new Blob([u8]).stream().pipeThrough(new DecompressionStream('deflate-raw'));return await new Response(st).text();}
const bkSum=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return (h>>>0).toString(36).padStart(7,'0').slice(-6);};
async function bkMake(){const data={v:BKV,t:new Date().toISOString(),p:PR,m:S&&!S.done?S:null};const {z,b}=await bkZip(JSON.stringify(data));const body=b64u.enc(b);return `DD${BKV}${z?'z':'r'}.${body}.${bkSum(body)}`;}
async function bkRead(code){code=String(code||'').replace(/\s+/g,'');const m=code.match(/^DD(\d)([zr])\.([A-Za-z0-9_-]+)\.([0-9a-z]{6})$/);
  if(!m)throw new Error('Bu bir Dispatch Desk yedek kodu gibi görünmüyor. Kodun tamamını, "DD1" ile başlayan kısımdan sonuna kadar kopyaladığından emin ol.');
  if(bkSum(m[3])!==m[4])throw new Error('Kod eksik ya da bozulmuş (doğrulama tutmadı). Kopyalarken bir kısmı kesilmiş olabilir.');
  let d;try{d=JSON.parse(await bkUnzip(b64u.dec(m[3]),m[2]==='z'));}catch(e){throw new Error('Kod çözülemedi. Tarayıcın sıkıştırmayı desteklemiyor olabilir; güncel bir Chrome, Safari veya Firefox dene.');}
  if(!d||d.v!==BKV||!d.p||typeof d.p!=='object')throw new Error('Kodun içeriği tanınmadı.');return d;}
function bkStats(p){const old=PR;let r;try{PR=Object.assign({},old,p,{acad:p.acad||{q:{}}});r={done:L.filter(lessonDone).length,miss:(p.hist||[]).length,name:p.name||'Dispeçer',srs:Object.keys(p.srs||{}).length,exams:(p.examHist||[]).length};}catch(e){r={done:'?',miss:(p.hist||[]).length,name:p.name,srs:0,exams:0};}finally{PR=old;}return r;}
const bkAgo=iso=>{if(!iso)return 'hiç alınmadı';const d=Math.floor((Date.now()-new Date(iso))/864e5);return d<=0?'bugün':d===1?'dün':d+' gün önce';};
function bkHTML(){const st=bkStats(PR);return `<h2 id="mt">İlerleme yedeği</h2><p class="lede" style="margin-bottom:12px">İlerlemen yalnızca bu tarayıcıda saklanır. Tarayıcı verilerini silersen ya da başka bir cihaza geçersen kaybolur. Bir yedek kodu al ve güvenli bir yere (notlar, e-posta, bulut) kaydet.</p>
 <div class="card"><div class="kv"><div><span>Tamamlanan ders</span><b>${st.done} / ${L.length}</b></div><div><span>Görev</span><b>${st.miss}</b></div><div><span>Tekrar kartı</span><b>${st.srs}</b></div><div><span>Son yedek</span><b>${bkAgo(PR.lastBk)}</b></div></div></div>
 <h3>1 · Yedek al</h3><p class="note">Kod; derslerini, test cevaplarını, tekrar listeni, atölye ve sınav geçmişini, görev kaydını ve devam eden görevi içerir.</p>
 <button class="btn pri" data-act="bkmake">Yedek kodu oluştur</button><div id="bkout"></div>
 <h3 style="margin-top:22px">2 · Geri yükle</h3><p class="note">Başka bir cihazda ya da tarayıcıda aldığın kodu buraya yapıştır veya yedek dosyasını seç.</p>
 <textarea id="bkin" class="bkta" placeholder="DD1z.… ile başlayan kodu buraya yapıştır" spellcheck="false" autocomplete="off"></textarea>
 <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button class="btn" data-act="bkcheck">Kodu kontrol et</button><label class="btn" style="display:inline-flex;align-items:center;cursor:pointer">Dosyadan seç<input type="file" id="bkfile" accept=".txt,text/plain" style="display:none"></label></div><div id="bkchk"></div>`;}
let BK_PENDING=null;
async function bkAct(a){
 if(a==='bkopen'){modal(bkHTML());return;}
 if(a==='bkmake'){const o=$('bkout');o.innerHTML='<p class="note">Hazırlanıyor…</p>';try{const code=await bkMake();PR.lastBk=new Date().toISOString();save();
   o.innerHTML=`<textarea id="bkcode" class="bkta" readonly spellcheck="false">${code}</textarea><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button class="btn pri" data-act="bkcopy">Kopyala</button>${BK_DL?'<button class="btn" data-act="bkdl">Dosya olarak indir</button>':''}<span class="note" style="align-self:center">${code.length.toLocaleString('tr-TR')} karakter</span></div>`;}
   catch(e){o.innerHTML='<p class="dec bad">Yedek oluşturulamadı: '+esc(e.message)+'</p>';}return;}
 if(a==='bkcopy'){const t=$('bkcode');if(!t)return;let ok=false;try{await navigator.clipboard.writeText(t.value);ok=true;}catch(e){try{t.focus();t.select();ok=document.execCommand('copy');}catch(e2){}}
   const b=document.querySelector('[data-act=bkcopy]');if(b)b.textContent=ok?'Kopyalandı ✓':'Kodu seçip elle kopyala';if(!ok){t.focus();t.select();}return;}
 if(a==='bkdl'){const t=$('bkcode');const btn=document.querySelector('[data-act=bkdl]');if(!t||!BK_DL)return;try{await BK_DL.save({filename:'dispatch-desk-yedek-'+new Date().toISOString().slice(0,10)+'.txt',data:t.value});if(btn)btn.textContent='İndirildi ✓';}catch(e){const c=e&&e.code;if(btn)btn.textContent=c==='declined'?'İndirme iptal edildi':c==='rate_limited'?'Biraz bekleyip tekrar dene':'Bu görünümde indirilemiyor; kodu kopyala';if(c==='unavailable'||c==='host_unavailable'||c==='not_granted'||c==='capability_disabled'||c==='capability_removed'){if(btn)btn.disabled=true;}}return;}
 if(a==='bkcheck'){const c=$('bkchk');BK_PENDING=null;try{const d=await bkRead(($('bkin')||{}).value);const s=bkStats(d.p);BK_PENDING=d;
   c.innerHTML=`<div class="card" style="margin-top:10px;border-left:4px solid var(--ok)"><b>Geçerli yedek.</b> ${new Date(d.t).toLocaleString('tr-TR')} tarihli · ${esc(s.name)}<div class="kv" style="margin-top:8px"><div><span>Tamamlanan ders</span><b>${s.done} / ${L.length}</b></div><div><span>Görev</span><b>${s.miss}</b></div><div><span>Tekrar kartı</span><b>${s.srs}</b></div><div><span>Deneme sınavı</span><b>${s.exams}</b></div></div>
   <p class="note" style="margin:10px 0">Yüklersen bu tarayıcıdaki mevcut ilerlemenin yerini alır. Emin değilsen önce yukarıdan mevcut ilerlemenin yedeğini al.</p><button class="btn pri" data-act="bkload">Bu yedeği yükle</button></div>`;}
   catch(e){c.innerHTML='<p class="dec bad" style="margin-top:10px">'+esc(e.message)+'</p>';}return;}
 if(a==='bkload'){if(!BK_PENDING)return;const d=BK_PENDING;BK_PENDING=null;Object.keys(PR).forEach(k=>delete PR[k]);
   Object.assign(PR,{name:'Dispeçer',base:'LTFM',sound:true,vlev:2,board:[],hist:[],mode:'base',lesson:null,apage:'home',acad:{q:{}},tools:{},ws:null,exam:null,examHist:[]},d.p);
   try{acadMigrate();}catch(e){}L.forEach(l=>{delete l._st;});
   try{if(d.m&&d.m.mk){S=Object.assign(blankM(d.m.mk),d.m);SC=buildSC(d.m.mk);}else{S=null;SC=null;}}catch(e){S=null;}
   PR.exam=null;PR.amap=false;PR.lesson=null;PR.apage='home';save();applyVol();$('mbox').innerHTML=`<h2 id="mt">Yedek yüklendi</h2><p>İlerlemen geri geldi: ${bkStats(PR).done} ders, ${(PR.hist||[]).length} görev.</p><div style="margin-top:16px;text-align:right"><button class="btn pri" data-act="close">Tamam</button></div>`;return;}
}
document.addEventListener('change',e=>{if(e.target&&e.target.id==='bkfile'){const f=e.target.files&&e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const t=$('bkin');if(t){t.value=String(r.result||'').trim();bkAct('bkcheck');}};r.readAsText(f);}});
const bkNeeded=()=>{const n=L.filter(lessonDone).length+(PR.hist||[]).length;if(n<3)return false;if(!PR.lastBk)return true;return (Date.now()-new Date(PR.lastBk))/864e5>=14;};
