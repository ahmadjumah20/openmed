/* OpenMed ECG drill: 10-second lead II strips on ECG paper (25 mm/s, 10 mm/mV), drawn from code. */
(()=>{
const OMX=window.OM;if(!OMX||!OMX.V)return;
const st=document.createElement('style');st.textContent=`
.ecgp{position:relative;border-radius:12px;overflow:hidden;border:1px solid #e9c7c4;background:#fff7f6}
.ecgp .gs{stroke:#f8d3cf;stroke-width:.5}.ecgp .gb{stroke:#eeaaa4;stroke-width:1}
.ecgp svg{display:block;width:100%;height:auto}
.ecgp svg>path{fill:none;stroke:#1c1d1f;stroke-width:1.6;stroke-linejoin:round;vector-effect:non-scaling-stroke}.ecgp pattern path{fill:none}
.ecgp .lb{position:absolute;left:8px;top:6px;font:500 12px var(--fm,monospace);color:#7a3b36}
.ecgwrap{overflow-x:auto;overscroll-behavior-x:contain}
.ecgwrap .ecgp{min-width:640px}
.ecghint{font-size:14px;color:var(--mut);margin:8px 0 0}
.ecgdone{display:flex;gap:22px;flex-wrap:wrap;margin:12px 0}.ecgdone b{display:block;font-size:28px;font-weight:500;font-variant-numeric:tabular-nums}.ecgdone small{color:var(--mut);font-size:13px}
.rlist{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:10px;margin-top:14px}
.rlist div{border:1px solid var(--line);border-radius:12px;padding:12px 14px;background:var(--bg)}.rlist small{display:block;color:var(--mut);font-size:13px}`;
document.head.appendChild(st);

/* seeded random so a strip looks the same each time */
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const G=(t,m,w,a)=>a*Math.exp(-((t-m)*(t-m))/(2*w*w));
/* events: {p:time} P wave, {q:time,w:QRS width,ste,tall,inv,delta,amp} */
function sample(ev,t,extra){let y=extra?extra(t):0;
  for(const e of ev){if(Math.abs(t-(e.p??e.q))>1.2)continue;
    if(e.p!==undefined){y+=G(t,e.p,.028,.14);continue}
    const q=e.q,w=e.w||.08,a=e.amp||1.1;
    if(e.broad){y+=G(t,q,w*.32,a)+G(t,q+w*.55,w*.3,-a*.55)+G(t,q+w+.18,.07,e.inv?-.35:.3);continue}
    if(e.delta)y+=G(t,q-.05,.032,.5)+G(t,q-.025,.02,.25);
    y+=G(t,q-w*.3,w*.1,-.1)+G(t,q,w*.13,a)+G(t,q+w*.32,w*.13,-.3);
    if(e.ste)y+=G(t,q+.15,.07,e.ste);
    y+=e.tall?G(t,q+.26,.04,.95):G(t,q+.3,.06,.3)}
  return y}
const regular=(hr,o={})=>{const ev=[],per=60/hr;for(let t=.35;t<10.4;t+=per){if(!o.noP)ev.push({p:t-(o.pr||.16)});ev.push(Object.assign({q:t},o))}return ev};
const R={
nsr:{n:'Normal sinus rhythm',make:()=>({ev:regular(75)}),why:'Rate 60 to 100, regular, a P wave before every QRS, PR 120 to 200 ms, narrow QRS.'},
brady:{n:'Sinus bradycardia',make:()=>({ev:regular(45)}),why:'Normal P-QRS-T in order, but under 60 a minute. Causes: fitness, beta-blockers, hypothyroidism, inferior MI.'},
tachy:{n:'Sinus tachycardia',make:()=>({ev:regular(125)}),why:'Normal P waves in front of every QRS, over 100 a minute. Look for the cause: pain, fever, bleeding, PE, anxiety.'},
af:{n:'Atrial fibrillation',make:()=>{const r=rng(7),ev=[];let t=.3;while(t<10.4){ev.push({q:t});t+=.42+r()*.55}
  return {ev,extra:t=>.045*Math.sin(t*2*Math.PI*6.3)+.03*Math.sin(t*2*Math.PI*8.9+1)}},why:'Irregularly irregular QRS, no clear P waves, a wobbly baseline.'},
flutter:{n:'Atrial flutter',make:()=>{const ev=[];for(let t=.3;t<10.4;t+=.8)ev.push({q:t});
  return {ev,extra:t=>{const f=(t*5)%1;return .22*(f<.75?-f/.75:-(1-f)/.25)+.1}}},why:'Sawtooth flutter waves at about 300 a minute, best seen in II, III and aVF. Here 4 flutter waves per QRS (4:1 block), so the rate is 75.'},
svt:{n:'Supraventricular tachycardia (SVT)',make:()=>({ev:regular(180,{noP:true})}),why:'Regular, narrow QRS, about 180 a minute, no visible P waves. Vagal manoeuvres, then adenosine if stable.'},
vt:{n:'Ventricular tachycardia',make:()=>({ev:regular(170,{noP:true,broad:true,w:.16,amp:1.3,inv:true})}),why:'Regular broad-complex tachycardia. Treat a broad, regular fast rhythm as VT until proven otherwise. No pulse: shock.'},
vf:{n:'Ventricular fibrillation',make:()=>({ev:[],extra:t=>{const e=.6+.3*Math.sin(t*1.3)+.2*Math.sin(t*.7+1);return .55*e*(.45*Math.sin(t*2*Math.PI*5.1)+.3*Math.sin(t*2*Math.PI*6.7+.8)+.2*Math.sin(t*2*Math.PI*3.9+2))}}),why:'Chaotic, irregular waves with no QRS complexes. Cardiac arrest: shock immediately.'},
first:{n:'First-degree heart block',make:()=>({ev:regular(68,{pr:.32})}),why:'Every P conducts, but the PR interval is fixed and longer than 200 ms (more than one big box).'},
mob1:{n:'Second-degree block, Mobitz I (Wenckebach)',make:()=>{const ev=[];let t=.4;const prs=[.16,.26,.34];while(t<10.4){for(const pr of prs){ev.push({p:t});ev.push({q:t+pr});t+=.8}ev.push({p:t});t+=.8}return {ev}},why:'The PR gets longer beat by beat until a P wave is not followed by a QRS. Then it resets.'},
mob2:{n:'Second-degree block, Mobitz II',make:()=>{const ev=[];let t=.4,k=0;while(t<10.4){ev.push({p:t});if(k%3!==2)ev.push({q:t+.18});k++;t+=.72}return {ev}},why:'The PR stays the same, then a P wave suddenly fails to conduct. Can progress to complete block, so it usually needs a pacemaker.'},
chb:{n:'Third-degree (complete) heart block',make:()=>{const ev=[];for(let t=.25;t<10.4;t+=.68)ev.push({p:t});for(let t=.55;t<10.4;t+=1.5)ev.push({q:t,w:.13});return {ev}},why:'P waves march through at their own rate, the QRS complexes at a slower one, with no link between them.'},
stemi:{n:'ST elevation (acute STEMI)',make:()=>({ev:regular(88,{ste:.42})}),why:'The ST segment is raised above the baseline after the QRS. In a full 12-lead, elevation in matching leads (like II, III, aVF) means an acute MI.'},
hyperk:{n:'Hyperkalaemia (peaked T waves)',make:()=>({ev:regular(72,{tall:true})}),why:'Tall, narrow, tented T waves. Worse potassium widens the QRS and flattens the P waves. Check the K+ urgently.'},
wpw:{n:'Wolff-Parkinson-White pattern',make:()=>({ev:regular(80,{pr:.1,delta:true,w:.11})}),why:'Short PR (under 120 ms) and a slurred start to the QRS, the delta wave, from an accessory pathway.'}
};
const KEYS=Object.keys(R);
function strip(key,label){const r=R[key].make();const W=1000,H=150,mid=95,pts=[];
  for(let x=0;x<=W;x+=1.25){const t=x/100;pts.push((x?'L':'M')+x.toFixed(1)+' '+(mid-sample(r.ev,t,r.extra)*40).toFixed(1))}
  return `<div class="ecgp"><span class="lb">${label||'II'}</span><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Rhythm strip, lead II, 10 seconds"><defs><pattern id="eg-s" width="4" height="4" patternUnits="userSpaceOnUse"><path class="gs" d="M4 0H0V4"/></pattern><pattern id="eg-b" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="url(#eg-s)"/><path class="gb" d="M20 0H0V20"/></pattern></defs><rect width="${W}" height="${H}" fill="url(#eg-b)"/><path d="${pts.join('')}"/></svg></div>`}
OMX.ecgStrip=strip;

/* ---------- drill ---------- */
let es=null;
const shuffle=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
const start=()=>{const order=shuffle(KEYS).slice(0,10);es={order,i:0,score:0,picked:null,opts:[]};mkOpts()};
function mkOpts(){const k=es.order[es.i];es.opts=shuffle([k,...shuffle(KEYS.filter(x=>x!==k)).slice(0,3)]);es.picked=null}
function view(){const S=OMX.get();S.ecg=S.ecg||{};
  if(!es)return intro();
  if(es.i>=es.order.length){const best=Math.max(S.ecg.best||0,es.score);
    return `<section class="band"><div class="q"><span class="simtag">ECG drill</span><h1>Drill done</h1><div class="ecgdone"><div><b>${es.score}/${es.order.length}</b><small>this round</small></div><div><b>${best}/10</b><small>your best</small></div></div>
    <div class="row"><button class="pri" data-es>Another 10 strips</button><a href="#clinic" data-btn>Back to clinic</a></div></div></section>`}
  const k=es.order[es.i],p=es.picked;
  return `<section class="band"><div class="q"><span class="simtag">ECG drill · strip ${es.i+1} of ${es.order.length} · score ${es.score}</span><h1>What is this rhythm?</h1>
  <div class="ecgwrap">${strip(k)}</div><p class="ecghint">10 seconds at 25 mm/s. Heart rate: count the QRS complexes and multiply by 6.</p>
  ${es.opts.map((o,j)=>`<button class="opt ${p===null?'':o===k?'right':j===p?'wrong':''}" data-eo="${j}" ${p!==null?'disabled':''}>${R[o].n}</button>`).join('')}
  ${p!==null?`<div class="note" style="margin-top:12px"><b>${R[k].n}.</b> ${R[k].why}</div><div class="row"><button class="pri" data-en>${es.i+1<es.order.length?'Next strip':'See score'}</button></div>`:''}</div></section>`}
function intro(){const S=OMX.get();const b=(S.ecg||{}).best;
  return `<section class="band"><div class="q"><span class="simtag">ECG drill</span><h1>Read the rhythm</h1><p class="mut">Ten 10-second strips, picked at random from ${KEYS.length} rhythms. Name each one, then see the key features.${b!==undefined?` Your best: ${b}/10.`:''}</p>
  <div class="row"><button class="pri" data-es>Start the drill</button></div>
  <h2 style="margin-top:30px">How to read a strip</h2><ol><li><b>Rate:</b> QRS complexes in 10 seconds × 6, or 300 ÷ big boxes between two R waves.</li><li><b>Rhythm:</b> regular or irregular? Check the R-R gaps.</li><li><b>P waves:</b> present? One before every QRS?</li><li><b>PR interval:</b> 3 to 5 small boxes (120 to 200 ms), fixed or changing?</li><li><b>QRS:</b> narrow (under 3 small boxes) or broad?</li><li><b>ST and T:</b> raised, lowered, peaked?</li></ol>
  <h2 style="margin-top:24px">The ${KEYS.length} rhythms</h2><div class="rlist">${KEYS.map(k=>`<div><b>${R[k].n}</b><small>${R[k].why}</small></div>`).join('')}</div></div></section>`}
OMX.V.ecg=()=>view();
OMX.ecgCount=KEYS.length;OMX.ecgKeys=KEYS;
const app=document.getElementById('app');
app.addEventListener('click',e=>{const b=e.target.closest('[data-es],[data-eo],[data-en]');if(!b)return;const d=b.dataset;
  if('es' in d){start();app.innerHTML=view();scrollTo(0,0);return}
  if(!es)return;
  if('eo' in d&&es.picked===null){es.picked=+d.eo;if(es.opts[es.picked]===es.order[es.i])es.score++;OMX.award&&OMX.award(1);app.innerHTML=view();return}
  if('en' in d){es.i++;if(es.i<es.order.length)mkOpts();else{const S=OMX.get();S.ecg=S.ecg||{};if(!(S.ecg.best>=es.score))S.ecg.best=es.score;S.ecg.runs=(S.ecg.runs||0)+1;OMX.save()}app.innerHTML=view();scrollTo(0,0)}
});
})();
