/* ================= FAZ 3 · GERÇEK HAVAYLA GÖREV =================
   Gerçek METAR/TAF → simülatörün hava modeli (W = {wind, main:{vis,wx,cl}, groups:[{t,a,b,...}], temp, dew, qnh, metar, taf}).
   Görev, alındığı andaki hava anlık görüntüsüyle (mk.wx) saklanır; sayfa yenilense de aynı hava kullanılır. */
function rwVis(t){if(t==='CAVOK')return 9999;if(/^\d{4}$/.test(t))return t==='9999'?9999:+t;if(/^P\d+SM$/.test(t))return 9999;let m=t.match(/^(\d+)SM$/);if(m)return Math.min(9999,Math.round(+m[1]*1609));m=t.match(/^(\d)\/(\d)SM$/);if(m)return Math.round(+m[1]/+m[2]*1609);m=t.match(/^(\d) (\d)\/(\d)SM$/);return null;}
function rwWind(t){const m=t.match(/^(VRB|\d{3})(\d{2,3})(G(\d{2,3}))?(KT|MPS)$/);if(!m)return null;const f=m[5]==='MPS'?1.944:1;const w={d:m[1]==='VRB'?360:(+m[1]||360),s:Math.round(+m[2]*f)};if(m[4])w.g=Math.round(+m[4]*f);if(m[1]==='VRB')w.vrb=true;return w;}
function rwCond(toks){const o={};const cl=[];let nsc=false;
 toks.forEach(t=>{let m;const w=rwWind(t);if(w){o.wind=w;return;}
  if(t==='CAVOK'){o.vis=9999;nsc=true;o.wx='';return;}const v=rwVis(t);if(v!=null){o.vis=v;return;}
  if(t==='NSC'||t==='SKC'||t==='CLR'||t==='NCD'){nsc=true;return;}if(t==='NSW'){o.wx='NSW';return;}
  if(m=t.match(/^(FEW|SCT|BKN|OVC)(\d{3})(CB|TCU)?$/)){cl.push(m[3]?[m[1],+m[2],m[3]]:[m[1],+m[2]]);return;}
  if(m=t.match(/^VV(\d{3})$/)){cl.push(['VV',+m[1]]);return;}
  if(/^(\+|-|VC)?(MI|BC|PR|DR|BL|SH|TS|FZ)?((DZ|RA|SN|SG|PL|GR|GS|UP|BR|FG|FU|VA|DU|SA|HZ|PO|SQ|FC|SS|DS)+)$/.test(t)){o.wx=o.wx?o.wx+' '+t:t;}});
 if(cl.length)o.cl=cl;else if(nsc)o.cl=[];return o;}
/* DDHH → görev gününün başından dakika */
function rwT(X,dd,hh,mm){let d=+dd-X.day;if(d<-15)d+=new Date(Date.UTC(2000+X.yy,X.mon+1,0)).getUTCDate();if(d>15)d-=new Date(Date.UTC(2000+X.yy,X.mon,0)).getUTCDate();return d*1440+(+hh)*60+(+(mm||0));}
function parseTAF(X,raw){const toks=String(raw||'').replace(/\s+/g,' ').trim().split(' ');let i=0;
 if(toks[i]==='TAF')i++;while(toks[i]==='AMD'||toks[i]==='COR')i++;i++;/* ICAO */if(/^\d{6}Z$/.test(toks[i]))i++;if(/^\d{4}\/\d{4}$/.test(toks[i]))i++;
 const chunks=[];let cur={t:'BASE',a:null,b:null,toks:[]};
 for(;i<toks.length;i++){const t=toks[i];if(t==='RMK')break;if(/^T[XN]M?\d\d\/\d{4}Z$/.test(t))continue;let m;
  if(m=t.match(/^FM(\d\d)(\d\d)(\d\d)$/)){chunks.push(cur);const a=rwT(X,m[1],m[2],m[3]);cur={t:'FM',a,b:a,toks:[]};continue;}
  if(t==='BECMG'||t==='TEMPO'){if(cur.t==='PROB30'||cur.t==='PROB40'){if(!cur.toks.length&&cur.a==null){cur.t+=' '+t;continue;}}chunks.push(cur);cur={t,a:null,b:null,toks:[]};continue;}
  if(t==='PROB30'||t==='PROB40'){chunks.push(cur);cur={t,a:null,b:null,toks:[]};continue;}
  if((m=t.match(/^(\d\d)(\d\d)\/(\d\d)(\d\d)$/))&&cur.t!=='BASE'&&cur.a==null){cur.a=rwT(X,m[1],m[2]);cur.b=rwT(X,m[3],m[4]);continue;}
  cur.toks.push(t);}
 chunks.push(cur);
 const base=rwCond(chunks[0].toks);const W={wind:base.wind||{d:360,s:0},main:{vis:base.vis??9999,wx:base.wx&&base.wx!=='NSW'?base.wx:'',cl:base.cl||[]},groups:[]};
 chunks.slice(1).forEach(c=>{if(c.a==null)return;const o=rwCond(c.toks);const g={t:c.t==='FM'?'BECMG':c.t,a:c.a,b:c.b};if(c.t==='FM')g.fm=true;
  if(o.wind)g.wind=o.wind;if(o.vis!=null)g.vis=o.vis;if(o.wx)g.wx=o.wx;if(o.cl)g.cl=o.cl;W.groups.push(g);});
 return W;}
function rwApply(X,snap){if(!snap)return null;const keep=[X.base,X.dest,...X.alts,...(X.enr||[])];
 const mk=k=>{const s=snap[k];if(!s||!s.t)return null;const W=parseTAF(X,s.t);const m=s.m||{};
  W.taf=s.t.trim();if(m.raw)W.metar=m.raw.replace(/^(METAR|SPECI)\s+/,'').trim();
  W.temp=m.temp!=null?Math.round(m.temp):10;W.dew=m.dewp!=null?Math.round(m.dewp):W.temp-4;W.qnh=m.altim!=null?Math.round(m.altim):1013;
  if(m.wdir!=null&&m.wspd!=null&&k===X.base){W.wind={d:m.wdir==='VRB'?360:(+m.wdir||360),s:Math.round(+m.wspd)};if(m.wgst)W.wind.g=Math.round(+m.wgst);}
  W.real=true;return W;};
 const Wd=mk(X.dest);if(!Wd)return null;const Wb=mk(X.base);
 if(Wb)X.wx[X.base]=Wb;X.wx[X.dest]=Object.assign(Wd,{role:X.wx[X.dest].role});
 X.alts=X.alts.filter(k=>{const W=mk(k);if(!W)return false;W.role=X.wx[k].role;X.wx[k]=W;return true;});
 (X.enr||[]).forEach(k=>{const W=mk(k);if(W){W.role='enr';X.wx[k]=W;}});
 if(!X.alts.length)return null;
 const eta=X.refEta;const ev=X.alts.map(k=>({k,e:evalAltSC(X,k,eta)}));const ok=ev.filter(x=>x.e.ok).map(x=>x.k);if(!ok.length)return null;
 X.def.alt=ok.sort((a,b)=>altDistSC(X,a)-altDistSC(X,b))[0];
 X.kind='real';X.real={at:snap._at||null};X.title='Gerçek hava';X.iro.type=(X.seed%2)?'medical':'press';X.two=false;
 try{X.quiz=genQuiz(X,mkR(X.seed+11),eta);}catch(e){}
 return X;}
function rwBuild(mk){const X=genMission(mk.base,mk.seed,new Date(mk.date),{std:mk.std});const Y=rwApply(X,mk.wx);if(!Y)throw new Error('realwx');return hfInit(opsInit(Y));}
function rwIdsFor(X){return [X.base,X.dest,...X.alts,...(X.enr||[])].filter((k,i,a)=>a.indexOf(k)===i);}
async function rwFetch(ids){const out={};const need=ids.filter(k=>!(LWX.data[k]&&Date.now()-LWX.data[k].at<10*60e3));
 for(let i=0;i<need.length;i+=12){const part=need.slice(i,i+12),q=encodeURIComponent(part.join(','));
  const [m,t]=await Promise.all([fetch(`${WX_API}/metar?ids=${q}`),fetch(`${WX_API}/taf?ids=${q}`)]);if(!m.ok||!t.ok)throw new Error('http');
  const mj=await m.json(),tj=await t.json();const now=Date.now();part.forEach(k=>{LWX.data[k]={at:now,metar:null,taf:null,name:null};});
  (Array.isArray(mj)?mj:[]).forEach(o=>{const d=LWX.data[o.icaoId];if(d&&(!d.metar||(o.obsTime||0)>(d.metar.obsTime||0))){d.metar=o;d.name=d.name||o.name;}});
  (Array.isArray(tj)?tj:[]).forEach(o=>{const d=LWX.data[o.icaoId];if(d&&(!d.taf||(o.issueTime||'')>(d.taf.issueTime||''))){d.taf=o;d.name=d.name||o.name;}});}
 ids.forEach(k=>{const d=LWX.data[k];if(!d)return;const m=d.metar;out[k]={t:d.taf&&d.taf.rawTAF||null,m:m?{raw:m.rawOb,temp:m.temp,dewp:m.dewp,altim:m.altim,wdir:m.wdir,wspd:m.wspd,wgst:m.wgst,cat:m.fltCat}:null};});
 out._at=new Date().toISOString();return out;}
let RW_BUSY=false,RW_ERR=null;
async function rwStart(){if(RW_BUSY)return;RW_BUSY=true;RW_ERR=null;render();
 try{const d=new Date();const nowMin=d.getUTCHours()*60+d.getUTCMinutes();const std=Math.ceil((nowMin+45)/5)*5;const date=d.toISOString();
  for(let n=0;n<10;n++){const seed=Math.floor(Math.random()*1e9);const X0=genMission(PR.base,seed,new Date(date),{std});
   const snap=await rwFetch(rwIdsFor(X0));const mk={kind:'real',seed:X0.seed,base:PR.base,date,std,wx:snap};
   let X=null;try{X=buildSC(mk);}catch(e){X=null;}
   if(X&&X.kind==='real'){RW_BUSY=false;startMission(mk);return;}}
  RW_ERR='Şu anki gerçek havayla uygun bir görev kurulamadı (varışta TAF yok ya da hiçbir alternat planlama minimalarını karşılamıyor). Birkaç dakika sonra yeniden dene.';}
 catch(e){RW_ERR=(location.hostname.endsWith('github.io')||location.hostname==='localhost')?'Gerçek hava verisi alınamadı. İnternet bağlantını kontrol edip yeniden dene.':'Gerçek havalı görev yalnızca sitenin GitHub adresinde çalışır: yavuzsirinkan.github.io/dispatch-desk';}
 RW_BUSY=false;render();}
function rwTicket(){return `<div class="ticket real"><div class="stub"><span>CANLI</span><b class="mono">WX</b></div><div class="tb">
 <div class="tt"><b class="mono">${PR.base} → ?</b><span>Gerçek hava görevi</span></div>
 <div class="tg mono"><span>STD ≈ şimdi + 45 dk</span><span>A20N</span><span>METAR/TAF: AWC</span></div>
 <p class="note" style="margin:6px 0 10px">Kalkış, varış, alternat ve yol üstü meydanların havası şu anki gerçek METAR ve TAF'tır. SIGMET, NOTAM, MEL ve uçuş sırası olaylar simülasyondur.</p>
 ${RW_ERR?`<p class="dec bad" style="margin:0 0 10px">${RW_ERR}</p>`:''}
 <button class="btn pri" data-act="rwstart" ${RW_BUSY?'disabled':''}>${RW_BUSY?'Gerçek hava alınıyor…':'Gerçek havayla görev al'}</button></div></div>`;}
const rwBanner=()=>SC&&SC.kind==='real'?`<div class="card rwban"><span class="pill p-ok">GERÇEK HAVA</span> Bu görevdeki METAR ve TAF'lar ${SC.real&&SC.real.at?new Date(SC.real.at).toISOString().slice(11,16)+'Z\'de ':''}NOAA Aviation Weather Center'dan alınan gerçek raporlardır. SIGMET, NOTAM, MEL, yük ve uçuş sırası olaylar simülasyondur.</div>`:'';
/* yerleştirme */
{const _t=ticketHTML;ticketHTML=function(mk,i){if(mk&&mk.kind==='tutorial')return rwTicket()+_t(mk,i);return _t(mk,i);};}
{const f0=R[0],f2=R[2];R[0]=()=>{const h=f0();const j=h.indexOf('</p>');return j<0?rwBanner()+h:h.slice(0,j+4)+rwBanner()+h.slice(j+4);};R[2]=()=>{const h=f2();if(SC&&SC.kind==='real'){const k=h.indexOf('<details class="card lvsim"');const hh=k<0?h:h.slice(0,k);const j=hh.indexOf('</p>');return j<0?rwBanner()+hh:hh.slice(0,j+4)+rwBanner()+hh.slice(j+4);}return h;};}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act=rwstart]');if(!b)return;e.stopPropagation();
 if(S&&!S.done&&b.dataset.confirm!=='1'){b.dataset.confirm='1';b.textContent='Devam eden görev silinecek. Emin misin?';return;}rwStart();},true);
