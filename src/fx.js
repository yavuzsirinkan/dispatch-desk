/* ================= SES VE ANİMASYON ================= */
const FX={ctx:null,master:null,nb:null,pb:null,on:true,vol:0.38,
 init(){if(this.ctx||!this.on)return;try{const C=window.AudioContext||window.webkitAudioContext;this.ctx=new C();this.master=this.ctx.createGain();this.master.gain.value=this.vol;this.master.connect(this.ctx.destination);
   const n=this.ctx.sampleRate*2,b=this.ctx.createBuffer(1,n,this.ctx.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;this.nb=b;
   const pb=this.ctx.createBuffer(1,n,this.ctx.sampleRate),q=pb.getChannelData(0);let b0=0,b1=0,b2=0,b3=0,b4=0,b5=0,b6=0;
   for(let i=0;i<n;i++){const w=Math.random()*2-1;b0=0.99886*b0+w*0.0555179;b1=0.99332*b1+w*0.0750759;b2=0.969*b2+w*0.153852;b3=0.8665*b3+w*0.3104856;b4=0.55*b4+w*0.5329522;b5=-0.7616*b5-w*0.016898;q[i]=(b0+b1+b2+b3+b4+b5+b6+w*0.5362)*0.11;b6=w*0.115926;}this.pb=pb;}catch(e){this.ctx=null;}},
 setVol(v){this.vol=v;if(this.master)this.master.gain.value=v;},
 soft(t0,dur,f0,f1,peak,att,q){const c=this.ctx,s=c.createBufferSource();s.buffer=this.pb;s.loop=true;const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(f0,t0);lp.frequency.exponentialRampToValueAtTime(f1,t0+dur);lp.Q.value=q||0.5;
   const hp=c.createBiquadFilter();hp.type='highpass';hp.frequency.value=180;const g=c.createGain();g.gain.setValueAtTime(0.0001,t0);g.gain.linearRampToValueAtTime(peak,t0+att);g.gain.exponentialRampToValueAtTime(0.0001,t0+dur);
   s.connect(hp).connect(lp).connect(g).connect(this.master);s.start(t0,Math.random()*1.5);s.stop(t0+dur+0.05);},
 ok(){if(!this.on)return false;this.init();if(!this.ctx)return false;if(this.ctx.state==='suspended')this.ctx.resume().catch(()=>{});return true;},
 noise(t0,dur,type,f0,f1,q,peak,att){const c=this.ctx,s=c.createBufferSource();s.buffer=this.nb;s.loop=true;const fl=c.createBiquadFilter();fl.type=type;fl.frequency.setValueAtTime(f0,t0);if(f1)fl.frequency.exponentialRampToValueAtTime(f1,t0+dur);fl.Q.value=q||1;
   const g=c.createGain();g.gain.setValueAtTime(0.0001,t0);g.gain.exponentialRampToValueAtTime(peak,t0+(att||0.01));g.gain.exponentialRampToValueAtTime(0.0001,t0+dur);s.connect(fl).connect(g).connect(this.master);s.start(t0,Math.random());s.stop(t0+dur+0.05);return g;},
 tone(t0,dur,type,f0,f1,peak){const c=this.ctx,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f0,t0);if(f1)o.frequency.exponentialRampToValueAtTime(f1,t0+dur);
   g.gain.setValueAtTime(0.0001,t0);g.gain.exponentialRampToValueAtTime(peak,t0+0.008);g.gain.exponentialRampToValueAtTime(0.0001,t0+dur);o.connect(g).connect(this.master);o.start(t0);o.stop(t0+dur+0.05);},
 flip(){if(!this.ok())return;const t=this.ctx.currentTime;this.soft(t,0.42,900,2600,0.34,0.11);this.soft(t+0.2,0.36,2400,700,0.2,0.06);this.soft(t+0.47,0.12,500,300,0.16,0.008,1.2);},
 rustle(){if(!this.ok())return;const t=this.ctx.currentTime;this.soft(t,0.5,700,1800,0.22,0.14);this.soft(t+0.22,0.45,1500,600,0.16,0.1);},
 pen(dur){if(!this.ok())return;const c=this.ctx,t=c.currentTime,s=c.createBufferSource();s.buffer=this.nb;s.loop=true;const f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=3200;f.Q.value=1.6;
   const g=c.createGain();g.gain.setValueAtTime(0.0001,t);let x=t;while(x<t+dur){const l=0.02+Math.random()*0.05;g.gain.linearRampToValueAtTime(Math.random()<0.18?0.01:0.12+Math.random()*0.22,x+l*0.5);x+=l;}
   g.gain.linearRampToValueAtTime(0.0001,t+dur+0.05);s.connect(f).connect(g).connect(this.master);s.start(t);s.stop(t+dur+0.1);},
 stamp(){if(!this.ok())return;const t=this.ctx.currentTime;this.tone(t,0.22,'sine',130,42,0.9);this.noise(t,0.06,'lowpass',900,null,0.7,0.5,0.004);this.noise(t+0.01,0.12,'bandpass',300,null,1,0.25,0.01);},
 printer(n){if(!this.ok())return;const t=this.ctx.currentTime;n=n||9;for(let i=0;i<n;i++)this.tone(t+i*0.045,0.025,'square',1300+Math.random()*900,null,0.05);this.noise(t+n*0.045,0.22,'lowpass',700,null,0.7,0.14,0.02);},
 chime(){if(!this.ok())return;const t=this.ctx.currentTime;this.tone(t,0.6,'sine',880,null,0.26);this.tone(t+0.22,0.8,'sine',660,null,0.24);},
 alarm(){if(!this.ok())return;const t=this.ctx.currentTime;for(let i=0;i<3;i++){this.tone(t+i*0.32,0.22,'triangle',990,null,0.22);this.tone(t+i*0.32+0.11,0.18,'triangle',740,null,0.18);}},
 click(){if(!this.ok())return;const t=this.ctx.currentTime;this.tone(t,0.04,'sine',1400,700,0.06);},
 tear(){if(!this.ok())return;const t=this.ctx.currentTime;this.noise(t,0.28,'bandpass',5200,1400,1.2,0.4,0.01);},
 good(){if(!this.ok())return;const t=this.ctx.currentTime;this.tone(t,0.25,'sine',523,null,0.22);this.tone(t+0.12,0.4,'sine',784,null,0.22);},
 onMsg(id){if(id==='em'){this.printer(12);setTimeout(()=>this.alarm(),550);}else if(['d1','d2','d3'].includes(id)){this.printer(12);setTimeout(()=>this.chime(),650);}else this.printer(7);}
};
const RM=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches;}catch(e){return false;}};
function animIn(el,kind){if(!el||RM()||!el.animate)return;const K={
  sheet:[{transform:'perspective(1200px) rotateY(80deg)',transformOrigin:'left center',opacity:0.3},{transform:'perspective(1200px) rotateY(0)',transformOrigin:'left center',opacity:1}],
  slip:[{transform:'translateY(-14px)',opacity:0,clipPath:'inset(0 0 100% 0)'},{transform:'translateY(0)',opacity:1,clipPath:'inset(0 0 0 0)'}],
  rise:[{transform:'translateY(10px)',opacity:0},{transform:'none',opacity:1}],
  stamp:[{transform:'scale(2.6) rotate(-16deg)',opacity:0},{transform:'scale(.94) rotate(-8deg)',opacity:1,offset:.72},{transform:'scale(1) rotate(-8deg)',opacity:1}],
  pop:[{transform:'scale(.96)',opacity:.4},{transform:'scale(1)',opacity:1}]}[kind];
  el.animate(K,{duration:{sheet:520,slip:620,rise:320,stamp:420,pop:220}[kind],easing:kind==='stamp'?'cubic-bezier(.2,.9,.25,1)':'cubic-bezier(.2,.7,.2,1)',fill:'both'});}
function writeIn(el){if(!el||RM()||!el.animate)return;el.animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0 0 0)'}],{duration:Math.min(900,180+el.textContent.length*45),easing:'steps(14,end)',fill:'both'});}
/* isimden imza yolu üret */
function sigPath(name,w,h){let s=0;for(const ch of name)s=(s*31+ch.charCodeAt(0))>>>0;const r=rng(s||7);const n=Math.max(5,Math.min(9,name.replace(/[^A-Za-zÇĞİÖŞÜçğıöşü]/g,'').length));
  const T=n*2*Math.PI,x0=10,span=w-46,b=span/n*0.32;const amps=Array.from({length:n},(_,i)=>i===0?h*0.36:h*(0.12+r()*0.16));const pts=[];
  for(let k=0;k<=n*24;k++){const t=k/24*Math.PI/12*12/ (1) ;const tt=k/(n*24)*T;const li=Math.min(n-1,Math.floor(tt/(2*Math.PI)));const a=amps[li];
    pts.push([x0+span*(tt/T)-b*Math.sin(tt),h*0.58-a*(1-Math.cos(tt))*0.9+(li===0?0:h*0.04)]);}
  let d=`M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;for(let i=1;i<pts.length;i++)d+=` L${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)}`;
  const e=pts[pts.length-1];d+=` C${(e[0]+16).toFixed(1)} ${(h*0.5).toFixed(1)} ${(e[0]+4).toFixed(1)} ${(h*0.9).toFixed(1)} ${(e[0]-span*0.4).toFixed(1)} ${(h*0.86).toFixed(1)} S${(x0+8).toFixed(1)} ${(h*0.8).toFixed(1)} ${(x0+2).toFixed(1)} ${(h*0.88).toFixed(1)}`;return d;}
function drawSig(svg,name,cb){if(!svg)return;const w=+svg.getAttribute('width')||220,h=+svg.getAttribute('height')||64;const p=document.createElementNS('http://www.w3.org/2000/svg','path');
  p.setAttribute('d',sigPath(name,w,h));p.setAttribute('fill','none');p.setAttribute('stroke','currentColor');p.setAttribute('stroke-width','2');p.setAttribute('stroke-linecap','round');p.setAttribute('stroke-linejoin','round');svg.innerHTML='';svg.appendChild(p);
  const L=p.getTotalLength?p.getTotalLength():600;const dur=1.15;FX.pen(dur);
  if(RM()||!p.animate){cb&&cb();return;}p.style.strokeDasharray=L;p.style.strokeDashoffset=L;const a=p.animate([{strokeDashoffset:L},{strokeDashoffset:0}],{duration:dur*1000,easing:'cubic-bezier(.35,.1,.3,1)',fill:'forwards'});a.onfinish=()=>{p.style.strokeDashoffset=0;cb&&cb();};}
