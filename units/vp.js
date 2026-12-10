/* OpenMed virtual patients: take the history, examine, order tests, then diagnose and manage.
   Scripted answers (no AI service), scored on the key questions, findings and tests you used. */
(()=>{
const OMX=window.OM;if(!OMX||!OMX.V)return;
const st=document.createElement('style');st.textContent=`
.vp-vit{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}.vp-vit span{border:1px solid var(--line);background:var(--bg);border-radius:999px;padding:3px 11px;font-size:14px;font-variant-numeric:tabular-nums}
.vp-vit span.al{border-color:var(--red);color:var(--red)}
.vp-tabs{display:flex;gap:6px;flex-wrap:wrap;margin:14px 0;position:sticky;top:64px;background:var(--bg);padding:8px 0;z-index:3;border-bottom:1px solid var(--line)}
@media(max-width:760px){.vp-tabs{top:56px}}
.vp-tabs button{min-height:40px}.vp-tabs button.on{background:var(--ink);color:var(--bg)}
.chat{display:grid;gap:8px;margin:12px 0}
.bub{max-width:85%;padding:10px 14px;border-radius:16px;line-height:1.45;font-size:15.5px}
.bub.me{justify-self:end;background:var(--ink);color:var(--bg);border-bottom-right-radius:4px}
.bub.pt{justify-self:start;background:var(--card);border-bottom-left-radius:4px}
.vp-grp{margin-top:14px;font-size:13px;font-weight:500;color:var(--mut)}
.vp-qs{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}.vp-qs button{min-height:40px;height:auto;padding:8px 14px;text-align:left;border-color:var(--line);background:var(--bg)}
.vp-res{border:1px solid var(--line);border-radius:12px;padding:12px 14px;margin:8px 0;background:var(--bg)}.vp-res b{font-weight:500}
.vp-sum li{margin:4px 0}.vp-sum .miss{color:var(--red)}`;
document.head.appendChild(st);

const P=[
{id:'vp-pe',t:'Sharp chest pain and breathless',who:'Sarah, 26',setting:'Emergency department',
open:'Hi... I\'ve got this sharp pain on the right side of my chest and I can\'t catch my breath.',
vit:[['HR 112',1],['BP 118/76',0],['RR 24',1],['SpO₂ 93% on air',1],['Temp 37.4 °C',0]],
qs:[
['The problem','When did it start?','Yesterday evening, quite suddenly. I was just sitting on the sofa.',1],
['The problem','What is the pain like?','Sharp, like a stab. It\'s much worse when I breathe in deeply.',1],
['The problem','Does the pain spread anywhere?','No, it stays here, on the right side under my ribs.',0],
['The problem','Are you short of breath?','Yes, even walking to the toilet. That\'s new for me.',1],
['The problem','Any cough, or blood when you cough?','A little dry cough. This morning there was a streak of blood.',1],
['The problem','Any fever or sweats?','I felt a bit hot, but no shivers.',0],
['The problem','Any pain or swelling in your legs?','Now you say it, my right calf has been sore and a bit swollen for a few days.',1],
['The problem','Have you fainted?','No, I felt lightheaded once.',0],
['Background','Have you travelled recently?','I flew back from Sydney 5 days ago. About 14 hours on the plane.',1],
['Background','Any recent surgery or time stuck in bed?','No.',0],
['Background','Any medical problems?','No, I\'m normally well.',0],
['Background','Have you or your family had blood clots?','Not me. My mum had one in her leg after having my brother.',1],
['Medicines','Do you take any medicines?','Just the combined pill. I\'ve been on it 3 years.',1],
['Medicines','Any allergies?','No.',0],
['Life and worries','Do you smoke?','About 5 a day.',0],
['Life and worries','Could you be pregnant?','I don\'t think so. My last period was 2 weeks ago.',1],
['Life and worries','What are you most worried about?','That something is wrong with my heart.',0]],
exam:[['General look','Anxious and breathless, but speaking in full sentences.',0],['Chest','Air entry equal on both sides. No crackles, no wheeze. Chest moves equally.',1],['Heart','Fast, regular. Normal heart sounds, no murmur, no rub.',0],['Legs','Right calf 3 cm bigger than the left, tender along the deep veins.',1]],
tests:[['ECG','Sinus tachycardia, 112 a minute. No ST changes.',1],['Chest X-ray','Normal. No pneumothorax, no consolidation.',1],['Pregnancy test','Negative.',1],['FBC, kidney function, clotting','All normal. eGFR over 90.',1],['D-dimer','Raised.',-1,'With PE likely (Wells over 4), you go straight to CTPA. D-dimer is for when PE is unlikely.'],['CT pulmonary angiogram (CTPA)','Filling defects in the right lower lobe pulmonary arteries. No right heart strain.',1],['Troponin','Normal.',0],['Arterial blood gas','On air: pO₂ 8.9 kPa (low), pCO₂ 4.0 kPa (low), pH 7.47.',0],['CT head','Normal.',-1,'Nothing in her story points to the head.']],
dx:{o:['Pulmonary embolism','Pneumothorax','Pneumonia','Pericarditis','Panic attack'],a:0,why:'Sudden pain on breathing in, breathlessness, blood in the sputum, a fast pulse and low oxygen, with a swollen calf, a 14-hour flight and the combined pill. Her Wells score is 8.5 (PE likely), and the CTPA confirms it.'},
mx:{o:['Start anticoagulation (such as apixaban or rivaroxaban) and stop the combined pill','Thrombolysis now','Antibiotics','Reassure her and send her home'],a:0,why:'She is stable (no shock), so she needs anticoagulation, usually for at least 3 months for a clot with a clear trigger. Oestrogen contraception stops; talk about other options. Thrombolysis is only for PE with shock.'}},
{id:'vp-hf',t:'Breathless with swollen ankles',who:'Mr Evans, 74',setting:'GP surgery',
open:'I just can\'t get my breath like I used to, doctor. And my ankles are like balloons.',
vit:[['HR 96',0],['BP 148/88',1],['RR 22',1],['SpO₂ 94% on air',0],['Temp 36.7 °C',0]],
qs:[
['The problem','When did this start?','It has crept up over about 3 weeks.',1],
['The problem','How far can you walk?','I used to walk to the shops. Now I stop after about 50 metres.',1],
['The problem','Can you lie flat?','I need 3 pillows now, or I feel like I\'m drowning.',1],
['The problem','Do you wake up at night short of breath?','A couple of times I\'ve woken gasping and had to sit on the edge of the bed.',1],
['The problem','Tell me about the ankle swelling','Swollen for a couple of weeks, worse by the evening.',1],
['The problem','Any change in your weight?','My trousers are tight. I\'m up about 4 kilos.',0],
['The problem','Any chest pain?','No chest pain.',1],
['The problem','Any cough?','A bit at night. Frothy white stuff.',0],
['The problem','Any fever?','No.',0],
['Background','Any heart or medical problems?','I had a heart attack 6 years ago, and I\'ve got high blood pressure.',1],
['Medicines','What medicines do you take?','Aspirin, a statin and ramipril. Oh, and ibuprofen for my knee lately.',1],
['Medicines','Any allergies?','No.',0],
['Life and worries','Do you smoke?','Gave up after the heart attack. 40 years of 20 a day before that.',0],
['Life and worries','How much alcohol do you drink?','A couple of pints at the weekend.',0],
['Life and worries','What are you worried about?','Am I going to end up in hospital?',0]],
exam:[['General look','Breathless when talking, sitting upright.',0],['Neck (JVP)','Raised, 6 cm above the sternal angle.',1],['Heart','Apex beat displaced to the 6th space, anterior axillary line. A third heart sound.',1],['Chest','Fine crackles at both bases.',1],['Legs','Pitting oedema up to both knees.',1]],
tests:[['ECG','Sinus rhythm, 96 a minute. Q waves in V1 to V4 from the old anterior MI. No new ST changes.',1],['NT-proBNP','4,200 pg/mL (high).',1],['Chest X-ray','Big heart, upper lobe diversion, Kerley B lines, small effusions at both bases.',1],['Echocardiogram','Left ventricular ejection fraction 30%. The anterior wall barely moves.',1],['Kidney function and potassium','Creatinine 128 µmol/L, K⁺ 4.8 mmol/L. Slightly up from his usual.',1],['FBC','Hb 132 g/L. Normal.',0],['Thyroid function','Normal.',0],['D-dimer','Raised.',-1,'Nothing points to a clot, and D-dimer is raised in many older patients anyway.'],['CT abdomen','Normal apart from a little fluid.',-1,'Not needed. The heart explains everything.']],
dx:{o:['Heart failure with reduced ejection fraction','COPD exacerbation','Pneumonia','Pulmonary embolism','Nephrotic syndrome'],a:0,why:'Breathless lying flat and at night, swollen ankles, raised JVP, a third heart sound, crackles, a high NT-proBNP and an ejection fraction of 30% after an old anterior MI. The ibuprofen probably tipped him over: it holds on to salt and water.'},
mx:{o:['Loop diuretic (furosemide), stop the ibuprofen, then start heart failure drugs low and build up','Full-dose beta-blocker today','IV fluids','Antibiotics'],a:0,why:'A loop diuretic clears the fluid. Stop the NSAID. For reduced ejection fraction, four drug groups save lives: an ACE inhibitor (or sacubitril-valsartan), a beta-blocker, an MRA and an SGLT2 inhibitor, each started low and built up.'}}
];
let vs=null;
const app=document.getElementById('app');
const begin=i=>{vs={i,tab:'h',chat:[['pt',P[i].open]],asked:new Set(),ex:new Set(),te:new Set(),dx:null,mx:null}};
function score(p){const kq=p.qs.filter(q=>q[3]),ke=p.exam.filter(e=>e[2]),kt=p.tests.filter(t=>t[2]===1),bad=p.tests.filter(t=>t[2]===-1);
  const hq=kq.filter(q=>vs.asked.has(p.qs.indexOf(q))).length,he=ke.filter(e=>vs.ex.has(p.exam.indexOf(e))).length,ht=kt.filter(t=>vs.te.has(p.tests.indexOf(t))).length,hb=bad.filter(t=>vs.te.has(p.tests.indexOf(t)));
  const pct=Math.max(0,Math.round(40*hq/kq.length+15*he/ke.length+20*ht/kt.length+15*(vs.dx===p.dx.a)+10*(vs.mx===p.mx.a)-5*hb.length));
  return {pct,hq,kq,he,ke,ht,kt,hb}}
function list(){const S=OMX.get();const r=S.vp||{};
  return `<section class="band"><div class="wrap"><span class="simtag">Virtual patients</span><h1>Virtual patients</h1><p class="mut">Ask your own questions, examine, order tests, then make the diagnosis and the plan. You are scored on the key questions, findings and tests you used, and on tests you did not need.</p>
  <div class="cgrid">${P.map((p,k)=>`<a class="cc" style="--uc:var(--red)" href="#vp-${k}" data-btn><small>${p.setting} · ${p.who}</small><b>${p.t}</b>${r[p.id]!==undefined?`<small class="ok">Best ${r[p.id]}%</small>`:''}</a>`).join('')}</div></div></section>`}
function view(){const p=P[vs.i];let body='';
  if(vs.tab==='h'){const groups=[...new Set(p.qs.map(q=>q[0]))];
    body=`<div class="chat" aria-live="polite">${vs.chat.map(([w,t])=>`<div class="bub ${w}">${t}</div>`).join('')}</div>
    ${groups.map(g=>{const left=p.qs.map((q,i)=>[q,i]).filter(([q,i])=>q[0]===g&&!vs.asked.has(i));return left.length?`<div class="vp-grp">${g}</div><div class="vp-qs">${left.map(([q,i])=>`<button data-vq="${i}">${q[1]}</button>`).join('')}</div>`:''}).join('')}
    <div class="row"><button class="pri" data-vt="e">Examine the patient</button></div>`}
  else if(vs.tab==='e'){body=`<p class="mut">Pick what to examine.</p><div class="vp-qs">${p.exam.map((e,i)=>vs.ex.has(i)?'':`<button data-ve="${i}">${e[0]}</button>`).join('')}</div>${[...vs.ex].map(i=>`<div class="vp-res"><b>${p.exam[i][0]}.</b> ${p.exam[i][1]}</div>`).join('')}<div class="row"><button class="pri" data-vt="t">Order tests</button></div>`}
  else if(vs.tab==='t'){body=`<p class="mut">Order only what helps. Tests you do not need cost marks.</p><div class="vp-qs">${p.tests.map((t,i)=>vs.te.has(i)?'':`<button data-vx="${i}">${t[0]}</button>`).join('')}</div>${[...vs.te].map(i=>`<div class="vp-res"><b>${p.tests[i][0]}.</b> ${p.tests[i][1]}</div>`).join('')}<div class="row"><button class="pri" data-vt="d">Make a diagnosis</button></div>`}
  else if(vs.tab==='d'){
    if(vs.dx===null)body=`<h2>What is the diagnosis?</h2>${p.dx.o.map((o,i)=>`<button class="opt" data-vd="${i}">${o}</button>`).join('')}`;
    else if(vs.mx===null)body=`<div class="sim__fb g${vs.dx===p.dx.a?2:0}" style="border-radius:14px;padding:14px 16px;border:1px solid var(--line)"><b>${vs.dx===p.dx.a?'Correct.':'Not quite. It is '+p.dx.o[p.dx.a].toLowerCase()+'.'}</b> ${p.dx.why}</div><h2>What do you do first?</h2>${p.mx.o.map((o,i)=>`<button class="opt" data-vm="${i}">${o}</button>`).join('')}`;
    else body=summary()}
  const tabs=vs.mx===null?`<div class="vp-tabs" role="tablist">${[['h','History'],['e','Examine'],['t','Tests'],['d','Diagnose']].map(([k,l])=>`<button class="${vs.tab===k?'on':''}" data-vt="${k}" role="tab" aria-selected="${vs.tab===k}">${l}</button>`).join('')}</div>`:'';
  return `<section class="band"><div class="q"><span class="simtag">Virtual patient · ${p.setting}</span><h1>${p.who}</h1><div class="vp-vit">${p.vit.map(([v,a])=>`<span class="${a?'al':''}">${v}</span>`).join('')}</div>${tabs}${body}</div></section>`}
function summary(){const p=P[vs.i],s=score(p);
  const missQ=s.kq.filter(q=>!vs.asked.has(p.qs.indexOf(q))),missE=s.ke.filter(e=>!vs.ex.has(p.exam.indexOf(e))),missT=s.kt.filter(t=>!vs.te.has(p.tests.indexOf(t)));
  return `<div class="sim__fb g${vs.dx===p.dx.a?2:0}" style="border-radius:14px;padding:14px 16px;border:1px solid var(--line)"><b>${vs.dx===p.dx.a?'Diagnosis correct: '+p.dx.o[p.dx.a]+'.':'Diagnosis: '+p.dx.o[p.dx.a]+', not '+p.dx.o[vs.dx].toLowerCase()+'.'}</b> ${p.dx.why}</div><div class="sim__fb g${vs.mx===p.mx.a?2:0}" style="border-radius:14px;padding:14px 16px;border:1px solid var(--line)"><b>${vs.mx===p.mx.a?'Right plan.':'Not the best first step. Best: '+p.mx.o[p.mx.a].charAt(0).toLowerCase()+p.mx.o[p.mx.a].slice(1)+'.'}</b> ${p.mx.why}</div>
  <div class="sim__end"><h2>Your score: ${s.pct}%</h2><div class="big"><div><b>${s.hq}/${s.kq.length}</b><small>key questions</small></div><div><b>${s.he}/${s.ke.length}</b><small>key findings</small></div><div><b>${s.ht}/${s.kt.length}</b><small>key tests</small></div><div><b>${s.hb.length}</b><small>tests not needed</small></div></div>
  <ul class="vp-sum">${missQ.map(q=>`<li class="miss">Missed question: ${q[1]}</li>`).join('')}${missE.map(e=>`<li class="miss">Missed exam: ${e[0]}</li>`).join('')}${missT.map(t=>`<li class="miss">Missed test: ${t[0]}</li>`).join('')}${s.hb.map(t=>`<li class="miss">Not needed: ${t[0]}. ${t[3]}</li>`).join('')}${!missQ.length&&!missE.length&&!missT.length&&!s.hb.length?'<li>Nothing missed. Clean work-up.</li>':''}</ul></div>
  <div class="row"><button class="pri" data-vr>See this patient again</button><a href="#vp" data-btn>All patients</a></div>`}
OMX.V.vp=function(n){if(n===undefined||!P[n]){return list()}if(!vs||vs.i!==n||vs.mx!==null&&vs.done)begin(n);return view()};
app.addEventListener('click',e=>{const b=e.target.closest('[data-vq],[data-ve],[data-vx],[data-vt],[data-vd],[data-vm],[data-vr]');if(!b||!vs)return;const d=b.dataset,p=P[vs.i];
  if('vq' in d){const i=+d.vq;vs.asked.add(i);vs.chat.push(['me',p.qs[i][1]],['pt',p.qs[i][2]]);app.innerHTML=view();const c=app.querySelector('.chat');c&&c.lastElementChild.scrollIntoView({block:'nearest'});return}
  if('ve' in d){vs.ex.add(+d.ve);app.innerHTML=view();return}
  if('vx' in d){vs.te.add(+d.vx);app.innerHTML=view();return}
  if('vt' in d){vs.tab=d.vt;app.innerHTML=view();scrollTo(0,0);return}
  if('vd' in d){vs.dx=+d.vd;app.innerHTML=view();return}
  if('vm' in d){vs.mx=+d.vm;vs.done=true;const s=score(p);const S=OMX.get();S.vp=S.vp||{};const first=S.vp[p.id]===undefined;if(!(S.vp[p.id]>=s.pct))S.vp[p.id]=s.pct;OMX.save();if(first)OMX.award(5);app.innerHTML=view();return}
  if('vr' in d){begin(vs.i);app.innerHTML=view();scrollTo(0,0)}
});
OMX.vpCount=P.length;
})();
