/* ================= FAZ 3 · GERÇEK SEYRÜSEFER VERİSİ (OurAirports + Natural Earth, data/navdata.json) ================= */
let NAVD=null,NAVD_ERR=false;
function navLoad(){if(NAVD||NAVD_ERR)return;if(!/github\.io$|^localhost$|^127\./.test(location.hostname)){NAVD_ERR=true;return;}try{fetch('data/navdata.json',{cache:'force-cache'}).then(r=>{if(!r.ok)throw 0;return r.json();}).then(d=>{NAVD=d;if(PR.mode==='sim'&&S&&(S.step===4||S.step===9))redraw();if(PR.mode==='sim'&&S&&(S.step===2||S.step===5))render();}).catch(()=>{NAVD_ERR=true;});}catch(e){NAVD_ERR=true;}}
function navLayer(P,B,c,W,o){if(!NAVD)return '';const inB=(la,lo,p)=>la>=B.la0-p&&la<=B.la1+p&&lo>=B.lo0-p&&lo<=B.lo1+p;
 const line=(arr,st)=>{let g='';arr.forEach(L=>{let pts=[];const flush=()=>{if(pts.length>1)g+=`<polyline points="${pts.join(' ')}" fill="none" ${st}/>`;pts=[];};
  L.forEach(([lo,la])=>{if(inB(la,lo,1)){const [x,y]=P(la,lo);pts.push(x.toFixed(1)+','+y.toFixed(1));}else flush();});flush();});return g;};
 let g=line(NAVD.coast,`stroke="${c('--mut')}" stroke-width="1" opacity=".55"`)+line(NAVD.border,`stroke="${c('--mut')}" stroke-width=".8" stroke-dasharray="4 3" opacity=".45"`);
 const R=SC.routes[o.route||SC.def.route];const rp=R?R.pts.map(p=>[p[1],p[2]]):[];
 const near=(la,lo)=>rp.some(([a,b])=>gc(a,b,la,lo)<45);
 const apts=Object.values(SC.apts);const placed=[];
 const vors=NAVD.nav.filter(n=>/VOR/.test(n[1])&&inB(n[3],n[4],0)&&near(n[3],n[4])&&!apts.some(a=>gc(a.lat,a.lon,n[3],n[4])<22));
 vors.forEach(n=>{const [x,y]=P(n[3],n[4]);if(placed.some(([px,py])=>Math.abs(px-x)<74&&Math.abs(py-y)<14))return;if(placed.length>=18)return;placed.push([x,y]);
  g+=`<g opacity=".8"><path d="M${x-4} ${y} L${x-2} ${y-3.5} L${x+2} ${y-3.5} L${x+4} ${y} L${x+2} ${y+3.5} L${x-2} ${y+3.5}Z" fill="none" stroke="${c('--blue')}" stroke-width="1.1"/><circle cx="${x}" cy="${y}" r=".9" fill="${c('--blue')}"/>${W>520?`<text x="${x+6}" y="${y-5}" font-size="9" font-family="IBM Plex Mono,monospace" fill="${c('--blue')}">${n[0]} ${(n[2]/1000).toFixed(2)}</text>`:''}</g>`;});
 return g;}
const ftm=ft=>Math.round(ft*0.3048).toLocaleString('tr-TR');
const SURF={ASP:'asfalt',ASPH:'asfalt',CON:'beton',CONC:'beton',PEM:'asfalt'};
function navAptCard(k){if(!NAVD||!NAVD.apt[k])return '';const a=NAVD.apt[k];
 return `<div class="navapt"><span class="note">Gerçek meydan verisi (OurAirports):</span> <span class="mono">${a[1].toFixed(3)}N ${a[2].toFixed(3)}E · ${a[3]} ft</span> · ${a[6].map(r=>`<span class="mono rwy" title="${r[2].toLocaleString('tr-TR')} ft">${r[0]}/${r[1]} ${ftm(r[2])} m ${SURF[r[4]]||r[4].toLowerCase()}${r[5]?'':' · ışıksız'}</span>`).join(' ')}</div>`;}
/* hava adımındaki meydan kartlarına gerçek pist bilgisi ekle */
{const f2=R[2];R[2]=()=>{let h=f2();if(!NAVD)return h;return h.replace(/<div class="card wxcard"><div class="wxhead"><b>([A-Z]{4})<\/b>(.*?)<\/div>/g,(m,k,rest)=>m+navAptCard(k));};}
navLoad();
