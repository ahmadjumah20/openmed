/* OpenMed emergency sims: the patient's vitals, rhythm and outcome change with each choice.
   Each sim: {id,u,t,teaser,lesson,who,stem,start:{hr,sys,dia,spo2,rr,rhythm,pain},first,nodes:{key:node}}
   node: {say,q,main?,wait?,o:[{l,g:2|1|0,fb,dt,v:{...},next}]} · g 2 best, 1 acceptable, 0 wrong.
   end node: {end:true}. Scores count only main decisions; recovery nodes fix earlier mistakes. */
(()=>{
const OMX=window.OM;if(!OMX||!OMX.V)return;
const css=`
.sim{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:28px;align-items:start;margin-top:20px}
@media(max-width:860px){.sim{grid-template-columns:1fr;gap:18px}}
.mon{position:sticky;top:80px;background:#0d100e;color:#e8f2ea;border-radius:18px;padding:14px 16px 16px;border:1px solid #232a25;box-shadow:0 18px 40px -26px rgba(0,0,0,.7);font-family:var(--fm,ui-monospace,monospace)}
@media(max-width:860px){.mon{position:sticky;top:60px;z-index:3;padding:10px 12px 12px;border-radius:14px}}
.mon__top{display:flex;justify-content:space-between;font-size:12px;color:#8fa596;letter-spacing:.02em}
.mon__top b{color:#e8f2ea;font-weight:500}
.mon__strip{position:relative;height:96px;margin:8px 0 10px;overflow:hidden;border-radius:8px;background:#0a0d0b linear-gradient(#ffffff08 1px,transparent 1px) 0 0/20px 20px,linear-gradient(90deg,#ffffff08 1px,transparent 1px) 0 0/20px 20px}
@media(max-width:860px){.mon__strip{height:70px;margin:6px 0 8px}}
.mon__strip svg{position:absolute;left:0;top:0;height:100%;width:200%;animation:sweep 6s linear infinite}
.mon__strip path{fill:none;stroke-width:2;stroke-linejoin:round;vector-effect:non-scaling-stroke}
@keyframes sweep{to{transform:translateX(-50%)}}
.mon__v{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.mon__v div{background:#121713;border-radius:10px;padding:8px 10px}
.mon__v small{display:block;font-size:11px;color:#8fa596}
.mon__v b{display:block;font-weight:500;font-size:clamp(20px,2.6vw,30px);line-height:1.1;font-variant-numeric:tabular-nums;transition:color .3s}
@media(max-width:860px){.mon__v{gap:6px}.mon__v div{padding:6px 8px}.mon__v b{font-size:19px}}
.mon .hr b{color:#3ddc84}.mon .bp b{color:#ff8a80}.mon .sp b{color:#4fc3f7}.mon .rr b{color:#ffd54f}
.mon .al{animation:blink 1s steps(2) infinite}@keyframes blink{50%{opacity:.35}}
.sim__q h2{font-size:clamp(20px,2.4vw,26px);margin:18px 0 6px}
.sim__say{font-size:17px}
.sim__fb{border-radius:14px;padding:14px 16px;margin:14px 0;border:1px solid var(--line);background:var(--card)}
.sim__fb.g2{border-color:var(--ok);background:color-mix(in oklab,var(--ok) 10%,var(--bg))}
.sim__fb.g1{border-color:#b7791f;background:color-mix(in oklab,#b7791f 10%,var(--bg))}
.sim__fb.g0{border-color:var(--red);background:color-mix(in oklab,var(--red) 9%,var(--bg))}
.sim__fb b{font-weight:500}
.sim__log{margin-top:22px;border-top:1px solid var(--line);padding-top:12px;font-size:14px;color:var(--mut)}
.sim__log li{margin:4px 0}.sim__log em{font-style:normal;font-family:var(--fm);font-size:12px;margin-right:8px}
.sim__log .g0{color:var(--red)}.sim__log .g2{color:var(--ok)}
.sim__end{border-radius:16px;padding:18px 20px;border:1px solid var(--line);background:var(--card);margin:16px 0}
.sim__end h2{margin:0 0 6px}
.sim__end .big{display:flex;gap:22px;flex-wrap:wrap;margin:12px 0}.sim__end .big div b{display:block;font-size:28px;font-weight:500;font-variant-numeric:tabular-nums}.sim__end .big small{color:var(--mut);font-size:13px}
.simtag{display:inline-block;font-size:12px;font-weight:500;color:var(--red);margin-bottom:4px}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* ---------- the rhythm strip: 6 s on screen, drawn twice so the sweep loops ---------- */
const G=(t,m,w,a)=>a*Math.exp(-((t-m)*(t-m))/(2*w*w));
function beat(p,ste){ /* p: seconds into the beat */
  return G(p,.10,.025,.12)+G(p,.19,.008,-.10)+G(p,.215,.011,1)+G(p,.24,.01,-.28)
   +(ste?G(p,.32,.05,ste)+G(p,.40,.06,.18):G(p,.42,.05,.28));
}
function wave(kind,hr){
  const W=600,H=100,pts=[];
  if(kind==='vf'){
    for(let x=0;x<=W;x+=2){const t=x/100;
      const env=.55+.25*Math.sin(2*Math.PI*t*2/6)+.15*Math.sin(2*Math.PI*t*3/6+1);
      const y=env*(.5*Math.sin(2*Math.PI*t*29/6)+.35*Math.sin(2*Math.PI*t*37/6+.7)+.25*Math.sin(2*Math.PI*t*23/6+2.1));
      pts.push([x,y*.7])}
  }else if(kind==='flat'){for(let x=0;x<=W;x+=10)pts.push([x,0])}
  else{
    const n=Math.max(1,Math.round(6*hr/60)),per=6/n,ste=kind==='ste'?.42:0;
    for(let x=0;x<=W;x+=1.5){const t=x/100;pts.push([x,beat(t%per,ste)])}
  }
  const d=o=>pts.map(([x,y],i)=>(i?'L':'M')+(x+o).toFixed(1)+' '+(62-y*48).toFixed(1)).join('');
  return `<svg viewBox="0 0 1200 ${H}" preserveAspectRatio="none" aria-hidden="true"><path stroke="#3ddc84" d="${d(0)}${d(600).replace('M','L')}"/></svg>`;
}

/* ---------- the sims ---------- */
const SIMS=[
{id:'s-stemi',u:'cv',t:'Inferior STEMI in resus',teaser:'Mr K, 58, crushing chest pain. His heart rate, blood pressure and rhythm change with every choice you make.',
lesson:'Coronary circulation & ischaemia',
who:'Mr K, 58, brought in by ambulance',
stem:'Crushing central chest pain for 40 minutes, spreading to his left arm and jaw, started while lifting weights. He is sweating and feels sick. Smoker, type 2 diabetes.',
start:{hr:104,sys:108,dia:70,spo2:95,rr:22,rhythm:'ste',pain:8},first:'arrive',
nodes:{
arrive:{main:1,say:'He is on the trolley in resus, pale and clammy. The monitor is on. The clock starts now.',q:'What do you do first?',o:[
 {l:'Record a 12-lead ECG',g:2,dt:4,next:'ecg',fb:'An ECG within 10 minutes of arrival decides whether this is a STEMI. Nothing else comes before it.'},
 {l:'Send a chest X-ray',g:0,dt:20,v:{sys:-4,hr:4},next:'ecg',fb:'The X-ray does not change what happens next, and it cost 20 minutes. You get the ECG afterwards anyway.'},
 {l:'Send troponin and wait for the result',g:0,dt:45,v:{sys:-8,hr:8},next:'ecg',fb:'A STEMI is diagnosed on the ECG, not the troponin, which can take hours to rise. 45 minutes of heart muscle lost.'},
 {l:'Oxygen at 15 litres by mask',g:0,dt:5,next:'ecg',fb:'His saturation is 95%. Routine oxygen does not help in a heart attack unless saturations are low (below about 90 to 94%). Then you get the ECG.'}]},
ecg:{main:1,say:'The 12-lead shows <b>ST elevation in II, III and aVF</b>, with ST depression in I and aVL.',q:'What now?',o:[
 {l:'Call the cath lab for primary PCI and give aspirin 300 mg to chew',g:2,dt:3,next:'pain',fb:'This is an inferior STEMI. Primary PCI (opening the artery with a balloon and stent) is the treatment, and aspirin starts now. Local protocols add a second antiplatelet and heparin. US protocols use 162 to 325 mg of aspirin.'},
 {l:'Give clot-busting drugs and keep him here',g:1,dt:8,next:'pain',fb:'Thrombolysis is the plan only when PCI cannot happen within about 2 hours. This hospital has a cath lab, so you call it in, a few minutes later than ideal.'},
 {l:'Admit to the ward and repeat the ECG in an hour',g:0,dt:30,v:{sys:-8,hr:6},next:'pain',fb:'A STEMI is an emergency. Waiting lets the blocked artery kill more muscle. Your senior calls the cath lab 30 minutes later.'}]},
pain:{main:1,say:'He says the pain is 8 out of 10 and asks for something for it.',q:'What do you do?',o:[
 {l:'GTN spray under the tongue',g:0,dt:3,v:{sys:-32,dia:-22,hr:8},next:'gtn',fb:'His blood pressure crashes to 76/48. Inferior MIs often involve the right ventricle, which needs good filling. Nitrates drop the filling.'},
 {l:'Record right-sided leads (V4R) first',g:2,dt:3,next:'v4r',fb:'Good catch. Before nitrates in an inferior MI, check the right ventricle.'},
 {l:'Nothing until the cath lab',g:0,dt:2,v:{hr:6},next:'v4r',fb:'Leaving him in severe pain pushes his heart rate and stress up. Treat it, safely. Your registrar asks for V4R.'}]},
gtn:{say:'BP 76/48. He is lightheaded and his hands are cold.',q:'How do you fix this?',o:[
 {l:'Lie him flat and give a fluid bolus, then reassess',g:2,dt:6,v:{sys:20,dia:14,hr:-6},next:'brady',fb:'Fluids refill the right ventricle and his pressure comes back to the 90s. No more nitrates.'},
 {l:'Give another GTN spray',g:0,dt:2,v:{sys:-8,dia:-6,hr:6},next:'gtn',fb:'Worse. More nitrate drops the filling further.'},
 {l:'Give IV furosemide',g:0,dt:3,v:{sys:-6,dia:-4,hr:4},next:'gtn',fb:'A diuretic takes fluid away. He needs more filling, not less.'}]},
v4r:{main:1,say:'V4R shows ST elevation: the <b>right ventricle is involved</b>. Nitrates are out. The pain is still 8 out of 10.',q:'How do you treat the pain?',o:[
 {l:'IV morphine in small doses, with an anti-sickness drug',g:2,dt:4,v:{hr:-6,pain:-5},next:'brady',fb:'Small, titrated doses of opioid ease the pain and the adrenaline surge without crashing his pressure.'},
 {l:'Start a GTN infusion',g:0,dt:3,v:{sys:-30,dia:-20,hr:8},next:'gtn',fb:'Nitrates with right ventricular involvement drop his pressure: 78/50.'},
 {l:'Paracetamol by mouth',g:0,dt:3,next:'brady',fb:'Too weak for ischaemic chest pain, and it takes time to work.'}]},
brady:{main:1,wait:6,set:{hr:38,sys:82,dia:50},say:'While the cath lab team is on the way, the monitor alarms. He is grey and sweaty and says he feels faint.',q:'What do you do?',o:[
 {l:'Atropine IV, repeated if needed',g:2,dt:4,set:{hr:64,sys:104,dia:66},next:'cath',fb:'The right coronary artery usually supplies the SA and AV nodes, so inferior MIs cause slow rhythms. Atropine blocks the vagus and his rate comes up. Dose: 500 micrograms, repeated to 3 mg (UK and European guidelines), or 1 mg (American). Pacing is next if it fails.'},
 {l:'Adenosine 6 mg IV',g:0,dt:3,set:{hr:30,sys:70,dia:44},next:'brady2',fb:'Adenosine blocks the AV node. It is for fast rhythms like SVT. His rate drops to 30.'},
 {l:'Amiodarone 300 mg IV',g:0,dt:4,set:{hr:34,sys:74,dia:46},next:'brady2',fb:'Amiodarone is for fast rhythms and cardiac arrest. It slows him further.'},
 {l:'Watch and wait',g:0,dt:5,set:{hr:34,sys:74,dia:46},next:'brady2',fb:'Low blood pressure and feeling faint are adverse features. A slow rhythm with adverse features needs treatment now.'}]},
brady2:{say:'He is getting drowsier. His rate is in the low 30s and the pressure is falling.',q:'What now?',o:[
 {l:'Atropine IV',g:2,dt:3,set:{hr:62,sys:100,dia:64},next:'cath',fb:'His rate comes up to the 60s and he looks pinker.'},
 {l:'Transcutaneous pacing',g:2,dt:6,set:{hr:70,sys:102,dia:64},next:'cath',fb:'Pacing works, though atropine is usually tried first because it is quicker. Pads on, capture at 70.'},
 {l:'Wait for the cath lab team',g:0,dt:5,set:{hr:28,sys:64,dia:40},next:'brady2',fb:'He is close to arrest. He needs treatment now.'}]},
cath:{main:1,wait:25,set:{rhythm:'vf',hr:0,sys:0,dia:0,spo2:0,rr:0},pci:1,say:'In the cath lab, the right coronary artery is blocked. A stent opens it. Seconds later the monitor shows this, and he stops responding. No pulse.',q:'What do you do?',o:[
 {l:'Shock now, then CPR',g:2,dt:2,set:{rhythm:'sinus',hr:78,sys:112,dia:72,spo2:97,rr:16},next:'end',fb:'Ventricular fibrillation is common the moment an artery reopens. A witnessed VF arrest on a monitor gets an immediate shock. He is back after one.'},
 {l:'Atropine 1 mg IV',g:0,dt:1,next:'vf2',fb:'Atropine does nothing for VF. Every minute without a shock lowers his chance of survival.'},
 {l:'Check his blood pressure again',g:0,dt:1,next:'vf2',fb:'No pulse and VF means cardiac arrest. Do not recheck: shock.'},
 {l:'Amiodarone 300 mg IV first',g:0,dt:1,next:'vf2',fb:'Amiodarone comes after the third shock, never before the first.'}]},
vf2:{say:'Still VF. A minute has gone by.',q:'What now?',o:[
 {l:'Shock now',g:2,dt:2,set:{rhythm:'sinus',hr:82,sys:104,dia:68,spo2:96,rr:18},next:'end',fb:'Back in sinus rhythm with a pulse.'},
 {l:'Two minutes of CPR first',g:0,dt:2,next:'vf2',fb:'CPR buys time, but VF needs a shock.'}]},
end:{end:true}
},
teach:['ECG within 10 minutes. A STEMI is diagnosed on the ECG, not troponin.','Aim to open the artery within 90 minutes of first medical contact. Primary PCI beats clot-busting drugs when it is available in time.','Inferior MI (II, III, aVF) is usually the right coronary artery. Check V4R: if the right ventricle is involved, no nitrates, and give fluids for low pressure.','The right coronary often supplies the SA and AV nodes, so expect slow rhythms. Atropine first, then pacing.','VF when the artery reopens is common. Monitored VF gets an immediate shock.']
}
];

/* ---------- state ---------- */
const maxOf=s=>Object.values(s.nodes).filter(n=>n.main).length*2;
let ss=null;
const begin=i=>{const s=SIMS[i];ss={i,node:s.first,v:Object.assign({},s.start),t:0,picked:null,log:[],score:0,main:0,errs:0,pci:null}};
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
function apply(o){const v=ss.v;
  if(o.v)for(const k in o.v)v[k]=(v[k]||0)+o.v[k];
  if(o.set)Object.assign(v,o.set);
  v.hr=clamp(v.hr,0,190);v.sys=clamp(v.sys,0,220);v.dia=clamp(v.dia,0,140);v.pain=clamp(v.pain||0,0,10);
  ss.t+=o.dt||0}
function enter(key){const s=SIMS[ss.i],n=s.nodes[key];ss.node=key;if(!n||n.end)return;
  if(n.wait)ss.t+=n.wait;if(n.set)Object.assign(ss.v,n.set);if(n.pci&&ss.pci===null)ss.pci=ss.t}

/* ---------- views ---------- */
const vit=(cls,lab,val,al)=>`<div class="${cls}"><small>${lab}</small><b class="${al?'al':''}">${val}</b></div>`;
function monitor(){const v=ss.v,arrest=v.rhythm==='vf';
  return `<div class="mon" role="img" aria-label="Patient monitor: heart rate ${arrest?'none':v.hr}, blood pressure ${arrest?'none':v.sys+' over '+v.dia}, oxygen ${arrest?'none':v.spo2+'%'}, breathing rate ${arrest?'none':v.rr}">
  <div class="mon__top"><span>Lead II</span><b>T+${ss.t} min</b></div>
  <div class="mon__strip">${wave(v.rhythm==='vf'?'vf':v.rhythm==='ste'?'ste':'sinus',v.hr||60)}</div>
  <div class="mon__v">${vit('hr','HR',arrest?'---':v.hr,arrest||v.hr<50||v.hr>120)}${vit('bp','BP',arrest?'--/--':v.sys+'/'+v.dia,arrest||v.sys<90)}${vit('sp','SpO₂',arrest?'--':v.spo2+'%',arrest||v.spo2<92)}${vit('rr','RR',arrest?'--':v.rr,arrest)}</div></div>`}
function outcome(){const s=SIMS[ss.i],of=maxOf(s),t=ss.pci===null?ss.t:ss.pci;
  const ok=t<=90,clean=ss.errs===0;
  const head=ok&&clean?'He makes a full recovery':ok?'He survives, artery open in time':'He survives, with heart damage';
  const line=ok&&clean?`The artery was open by T+${t} minutes, inside the 90-minute target, with no risky choices. He goes home in a few days with good heart function.`
   :ok?`The artery was open by T+${t} minutes, inside the 90-minute target, but ${ss.errs} choice${ss.errs>1?'s':''} put him in danger along the way.`
   :`The artery opened at T+${t} minutes, past the 90-minute target. More heart muscle died, and his pumping function is reduced, which raises his risk of heart failure.`;
  return `<div class="sim__end"><h2>${head}</h2><p>${line}</p><div class="big"><div><b>${ss.score}/${of}</b><small>decision score</small></div><div><b>${t} min</b><small>to open artery</small></div><div><b>${ss.errs}</b><small>risky choices</small></div></div></div>
  <div class="key"><h3>Teaching points</h3><ul>${s.teach.map(x=>`<li>${x}</li>`).join('')}</ul></div>`}
function view(){const s=SIMS[ss.i],n=s.nodes[ss.node],u=(OMX.UN||{})[s.u]||{name:''};
  const li=OMX.L?OMX.L.findIndex(l=>l.t===s.lesson):-1;
  let body='';
  if(n.end){body=outcome()+`<div class="row"><button class="pri" data-sr>Run it again</button>${li>=0?`<a href="#lesson-${li}" data-btn>Read: ${s.lesson}</a>`:''}<a href="#cases" data-btn>All cases</a></div>`}
  else{const p=ss.picked;
    body=`<div class="sim__q">${ss.t===0&&ss.node===s.first?`<div class="pt" style="--uc:var(--red)"><h3>${s.who}</h3><p>${s.stem}</p></div>`:''}<p class="sim__say">${n.say}</p><h2>${n.q}</h2>
    ${n.o.map((o,k)=>{const c=p===null?'':k===p?(o.g===2?'right':o.g===0?'wrong':''):(o.g===2&&ss.picked!==null&&n.o[p].g!==2?'right':'');return `<button class="opt ${c}" data-so="${k}" ${p!==null?'disabled':''}>${o.l}</button>`}).join('')}
    ${p!==null?`<div class="sim__fb g${n.o[p].g}"><b>${n.o[p].g===2?'Good call.':n.o[p].g===1?'Works, not the best.':'Risky.'}</b> ${n.o[p].fb}</div><div class="row"><button class="pri" data-sn>Continue</button></div>`:''}</div>`}
  const log=ss.log.length?`<ol class="sim__log">${ss.log.map(e=>`<li class="g${e.g}"><em>T+${e.t}</em>${e.l}</li>`).join('')}</ol>`:'';
  return `<section class="band"><div class="wrap"><span class="simtag">Emergency sim · ${u.name}</span><h1>${s.t}</h1>
  <div class="sim"><div>${monitor()}</div><div id="simq">${body}${log}</div></div></div></section>`}

/* ---------- list on the cases page ---------- */
const oldCases=OMX.V.cases;
OMX.V.cases=function(){const S=OMX.get();const sims=S.sims||{};
  const cards=SIMS.map((s,k)=>{const u=(OMX.UN||{})[s.u]||{name:'',c:'var(--red)'},r=sims[s.id];
    return `<a class="cc" style="--uc:${u.c}" href="#sim-${k}" data-btn><small>Emergency sim · ${u.name}</small><b>${s.t}</b><small>${s.teaser}</small>${r?`<small class="ok">Best ${r.s}/${r.of}</small>`:''}</a>`}).join('');
  return oldCases().replace('<div class="cgrid">',`<h2 style="margin-top:22px">Emergency sims</h2><p class="mut small">The patient gets better or worse depending on what you do.</p><div class="cgrid">${cards}</div><h2 style="margin-top:30px">Cases</h2><div class="cgrid">`)};
OMX.V.sim=function(n){if(!SIMS[n])return OMX.V.cases();if(!ss||ss.i!==n||SIMS[n].nodes[ss.node].end)begin(n);return view()};

/* ---------- clicks ---------- */
const app=document.getElementById('app');
const paint=(scroll)=>{app.innerHTML=view();if(scroll){const q=document.getElementById('simq');q&&q.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})}};
app.addEventListener('click',e=>{const b=e.target.closest('[data-so],[data-sn],[data-sr]');if(!b||!ss)return;const d=b.dataset;const s=SIMS[ss.i];
  if('so' in d&&ss.picked===null){const n=s.nodes[ss.node],o=n.o[+d.so];ss.picked=+d.so;
    ss.log.push({t:ss.t,l:o.l,g:o.g});apply(o);
    if(n.main){ss.main++;ss.score+=o.g}if(o.g===0)ss.errs++;
    OMX.award&&OMX.award(1);paint(false);return}
  if('sn' in d&&ss.picked!==null){const n=s.nodes[ss.node],o=n.o[ss.picked];ss.picked=null;enter(o.next);
    if(s.nodes[ss.node].end){const S=OMX.get();S.sims=S.sims||{};const was=S.sims[s.id];
      if(!was||ss.score>was.s)S.sims[s.id]={s:ss.score,of:maxOf(s)};if(!was&&OMX.award)OMX.award(5);OMX.save&&OMX.save()}
    paint(true);return}
  if('sr' in d){begin(ss.i);paint(true)}
});
})();
