process.chdir(require('path').join(__dirname,'..','src'));
const fs=require('fs');
eval(['world.js','scen.js','engine.js','rules.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n')+`
var S={};
SC=buildTutorial();
let rs=refState();let sc=score(Object.assign(rs,{rejects:0}));
console.log('TUT ref',rs.route,rs.fl,rs.alt,rs.cargoExtra,JSON.stringify(rs.fuel),'crit',sc.crit,'warn',sc.warn,sc.C.filter(c=>!c.pass).map(c=>c.title));
console.log(SC.alts.map(k=>{const e=evalAlt(k,computePlan(rs).eta);return k+':'+e.ok+' '+(e.best&&e.best.a.id)+' '+wwText(e)}).join(' | '));
console.log(tafStr(SC,'EDDN'));
let bad=0,stats={sig:0,mel:{},hold:0,taxi:0,okAlts:[0,0,0,0,0],dests:{},crit:0,fuelcapFail:0};
for(let i=0;i<300;i++){const base=BASES[i%3];
  try{SC=genMission(base,1000+i,new Date(Date.UTC(2026,10,26)));
    const r=refState();const c=score(Object.assign(r,{rejects:0}));
    if(c.crit){stats.crit++; if(stats.crit<4)console.log('CRIT',SC.id,base,SC.dest,c.C.filter(x=>!x.pass&&x.sev==='crit').map(x=>x.title+': '+x.detail));}
    stats.sig+=SC.sigmet?1:0;const m=(SC.mel.find(x=>x.eff)||{eff:{type:'none'}}).eff.type;stats.mel[m]=(stats.mel[m]||0)+1;
    stats.hold+=SC.holdExpMin?1:0;stats.taxi+=SC.taxiExpMin>14?1:0;stats.dests[SC.dest]=(stats.dests[SC.dest]||0)+1;
    const eta=computePlan(r).eta;stats.okAlts[SC.alts.filter(k=>evalAlt(k,eta).ok).length]++;
    ['mel','q1','q2','q3'].forEach(k=>{const q=SC.quiz[k];if(!q||q.a<0||q.a>=q.opts.length||new Set(q.opts).size!==q.opts.length){bad++;if(bad<5)console.log('QUIZ',SC.id,k,JSON.stringify(q&&q.opts),q&&q.a);}});
  }catch(e){bad++;console.log('ERR',base,i,e.stack.split('\\n').slice(0,3).join(' '));if(bad>5)break;}}
console.log(JSON.stringify(stats),'bad',bad);
SC=genMission('LTFM',4242,new Date(Date.UTC(2026,10,26)));
console.log(SC.flight,SC.base,'->',SC.dest,hhmm(SC.std),SC.routes.B.name,SC.routes.C.name,'track',Math.round(SC.track),SC.legalFL.join(','));
console.log(tafStr(SC,SC.dest));SC.alts.forEach(k=>console.log(SC.wx[k].role,tafStr(SC,k)));console.log(metarStr(SC,SC.base));
SC.notams.forEach(n=>console.log(n.id,n.loc,n.rel,n.e));console.log(SC.sigmet&&SC.sigmet.txt);console.log(JSON.stringify(SC.quiz.q2));
`);
eval(require('fs').readFileSync('world.js','utf8')+require('fs').readFileSync('scen.js','utf8')+require('fs').readFileSync('engine.js','utf8')+require('fs').readFileSync('rules.js','utf8')+`
var S={};let n2=0,crit=0,ty={},ign=0,enr=0;
for(let i=0;i<300;i++){SC=genMission(BASES[i%3],5000+i,new Date(Date.UTC(2026,10,26)));ty[SC.iro.type]=(ty[SC.iro.type]||0)+1;enr+=SC.enr.length;
 const r=refState();const c=score(Object.assign(r,{rejects:0}));if(SC.two)n2++;if(c.crit){crit++;if(crit<3)console.log('CRIT',SC.id,c.C.filter(x=>!x.pass&&x.sev==='crit').map(x=>x.title+':'+x.detail));}
 const eta=computePlan(r).eta;SC.alts.forEach(k=>{if(evalAlt(k,eta).ww.ign.length)ign++;});
 if(SC.two&&!destCheck(eta).need2)console.log('two but not need2',SC.id);}
console.log('two',n2,'crit',crit,JSON.stringify(ty),'ignAlts',ign,'avgEnr',(enr/300).toFixed(1));
`);
