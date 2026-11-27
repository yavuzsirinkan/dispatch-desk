/* ================= FAZ 3 · CANLI HAVA: Cloudflare aktarıcısı üzerinden gerçek METAR/TAF ================= */
const WX_API='https://dispatch-hava.yavuzselimsirinkan.workers.dev';
const LWX={data:{},t:0,busy:false,err:null,sel:null,open:false};
const FLC={VFR:['VFR','p-ok','Görsel uçuş koşulları'],MVFR:['MVFR','p-warn','Sınırda görsel'],IFR:['IFR','p-bad','Aletli uçuş koşulları'],LIFR:['LIFR','p-bad','Düşük aletli: tavan < 500 ft veya görüş < 1,6 km']};
const lvIds=()=>{const s=(PR.lvIds||'').toUpperCase().split(/[\s,]+/).filter(x=>/^[A-Z]{4}$/.test(x));return s.length?s.slice(0,12):[PR.base,'EDDM','EGLL','LFPG'].filter((x,i,a)=>a.indexOf(x)===i);};
async function lvGet(ids,force){ids=ids.filter((x,i,a)=>/^[A-Z]{4}$/.test(x)&&a.indexOf(x)===i).slice(0,12);if(!ids.length)return;
 const fresh=ids.every(k=>LWX.data[k]&&Date.now()-LWX.data[k].at<5*60e3);if(fresh&&!force)return;
 LWX.busy=true;LWX.err=null;render();
 try{const q=encodeURIComponent(ids.join(','));const ctl=typeof AbortController!=='undefined'?new AbortController():null;const to=setTimeout(()=>ctl&&ctl.abort(),12000);
   const [m,t]=await Promise.all([fetch(`${WX_API}/metar?ids=${q}`,{signal:ctl&&ctl.signal}),fetch(`${WX_API}/taf?ids=${q}`,{signal:ctl&&ctl.signal})]);clearTimeout(to);
   if(!m.ok||!t.ok)throw new Error('http');const mj=await m.json(),tj=await t.json();const now=Date.now();
   ids.forEach(k=>{LWX.data[k]={at:now,metar:null,taf:null,name:null};});
   (Array.isArray(mj)?mj:[]).forEach(o=>{const k=o.icaoId;if(!LWX.data[k])return;const d=LWX.data[k];if(!d.metar||(o.obsTime||0)>(d.metar.obsTime||0))d.metar=o;d.name=d.name||o.name;});
   (Array.isArray(tj)?tj:[]).forEach(o=>{const k=o.icaoId;if(!LWX.data[k])return;const d=LWX.data[k];if(!d.taf||(o.issueTime||'')>(d.taf.issueTime||''))d.taf=o;d.name=d.name||o.name;});
   LWX.t=now;}
 catch(e){LWX.err=(location.hostname.endsWith('github.io')||location.hostname==='localhost')?'Canlı hava şu an alınamadı. İnternet bağlantını kontrol edip biraz sonra yeniden dene.':'Canlı hava yalnızca sitenin GitHub adresinde çalışır: yavuzsirinkan.github.io/dispatch-desk';}
 LWX.busy=false;render();}
const lvAge=o=>{const t=o&&(o.obsTime?o.obsTime*1000:Date.parse(o.reportTime||''));if(!t)return '';const m=Math.round((Date.now()-t)/60000);return m<1?'az önce':m<60?m+' dk önce':Math.floor(m/60)+' sa '+(m%60)+' dk önce';};
function lvDecode(t){try{return decodeToken(t);}catch(e){return /^[A-Z]{4}$/.test(t)?`ICAO meydan kodu: ${t}.`:'';}}
function lvTok(k,kind,txt){const s=LWX.sel;return `<div class="tok"><span class="lbl">${kind}</span>${txt.split(/\s+/).filter(Boolean).map((t,i)=>`<button data-act="lvtok" data-a="${k}" data-k="${kind}" data-i="${i}" class="${s&&s.a===k&&s.k===kind&&s.i===i?'on':''}">${esc(t)}</button>`).join('')}</div>`;}
function lvCard(k){const d=LWX.data[k];if(!d)return `<div class="lvc"><div class="wxhead"><b>${k}</b><span class="note">bekleniyor…</span></div></div>`;
 const m=d.metar,f=d.taf,fc=m&&FLC[m.fltCat];const s=LWX.sel&&LWX.sel.a===k?LWX.sel:null;let dec='';
 if(s){const src=s.k==='METAR'?(m&&m.rawOb):(f&&f.rawTAF);const tk=(src||'').split(/\s+/).filter(Boolean)[s.i];if(tk)dec=`<div class="dec"><b class="mono">${esc(tk)}</b> · ${lvDecode(tk)||'Bu grup için açıklama yok; Akademi 3.1–3.3 derslerine bakabilirsin.'}</div>`;}
 return `<div class="lvc"><div class="wxhead"><b>${k}</b><span>${esc(d.name||(SC&&SC.apts&&SC.apts[k]?SC.apts[k].name:''))}</span>${fc?`<span class="pill ${fc[1]}" title="${fc[2]}">${fc[0]}</span>`:''}<span class="note">${m?lvAge(m):''}</span></div>
 ${m?lvTok(k,'METAR',m.rawOb||''):'<p class="note">Bu meydan için güncel METAR yok.</p>'}${f?lvTok(k,'TAF',f.rawTAF||''):'<p class="note">Bu meydan için TAF yayımlanmıyor ya da güncel TAF yok.</p>'}${dec}</div>`;}
function lvPanel(ids,ctx){const has=ids.some(k=>LWX.data[k]);
 return `${LWX.err?`<p class="dec bad">${LWX.err}</p>`:''}${LWX.busy?'<p class="note">Gerçek veriler alınıyor…</p>':''}${has?ids.map(lvCard).join(''):''}
 <p class="note" style="margin-top:8px">Kaynak: NOAA Aviation Weather Center (aviationweather.gov), 5 dakikada bir yenilenir. ${ctx==='sim'?'Görevdeki hava senaryo gereği kurgusaldır; bu kutu yalnızca karşılaştırma içindir ve puanlanmaz.':'Eğitim amaçlıdır; gerçek uçuş planlamasında resmî brifing kaynaklarını kullan.'}</p>`;}
function lvBase(){const ids=lvIds();return `<div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:8px"><h2>Canlı hava <span class="pill p-ok" style="vertical-align:middle">GERÇEK VERİ</span></h2><button class="btn sm" data-act="lvget" data-f="1">${LWX.t?'Yenile':'Getir'}</button></div>
 <div class="card"><label class="lvin"><span class="note">Meydanlar (ICAO, virgülle, en fazla 12)</span><input type="text" data-in="lvids" value="${esc(ids.join(', '))}" maxlength="80" autocomplete="off" spellcheck="false"></label>
 <p class="note">Bir gruba tıkla, anlamı altında açılsın. Gerçek bir METAR'ı okumak, Akademi'de öğrendiklerini sınamanın en iyi yolu.</p>${lvPanel(ids,'base')}</div>`;}
function lvSim(){const ids=[SC.base,SC.dest,...SC.alts].filter((x,i,a)=>a.indexOf(x)===i);
 return `<details class="card lvsim" ${LWX.open?'open':''}><summary data-act="lvopen"><b>Gerçek dünya:</b> bu meydanlarda şu an hava nasıl? <span class="pill p-ok">CANLI</span></summary>${LWX.open?lvPanel(ids,'sim'):''}</details>`;}
/* yerleştirme */
{const _b=baseHTML;baseHTML=function(){const h=_b();const j=h.indexOf('<h2>Görev kaydı</h2>');return j<0?h+lvBase():h.slice(0,j)+lvBase()+h.slice(j);};}
{const f=R[2];R[2]=()=>f()+lvSim();}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act,d=b.dataset;
 if(a==='lvget'){e.stopPropagation();lvGet(lvIds(),!!d.f);}
 else if(a==='lvtok'){e.stopPropagation();LWX.sel={a:d.a,k:d.k,i:+d.i};render();}
 else if(a==='lvopen'){e.preventDefault();e.stopPropagation();LWX.open=!LWX.open;render();if(LWX.open)lvGet([SC.base,SC.dest,...SC.alts]);}
},true);
document.addEventListener('change',e=>{if(e.target&&e.target.dataset&&e.target.dataset.in==='lvids'){PR.lvIds=e.target.value;save();lvGet(lvIds());}});
if(PR.mode==='base')setTimeout(()=>lvGet(lvIds()),400);
