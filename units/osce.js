/* OpenMed OSCE stations: the brief, an 8-minute timer and the examiner's mark sheet.
   Practise alone (tick what you said or did) or with a friend reading the sheet as examiner. */
(()=>{
const OMX=window.OM;if(!OMX||!OMX.V)return;
const st=document.createElement('style');st.textContent=`
.osce-top{display:flex;align-items:center;gap:14px;flex-wrap:wrap;position:sticky;top:64px;z-index:3;background:var(--bg);padding:10px 0;border-bottom:1px solid var(--line);margin-bottom:12px}
@media(max-width:760px){.osce-top{top:56px}}
.timer{font:500 30px/1 var(--fm,monospace);font-variant-numeric:tabular-nums;min-width:96px}
.timer.low{color:var(--red)}
.ck{display:flex;gap:12px;align-items:flex-start;width:100%;text-align:left;padding:10px 12px;margin:6px 0;min-height:48px;height:auto;background:var(--bg);border-color:var(--line)}
.ck i{flex:none;width:22px;height:22px;border-radius:6px;border:1.5px solid var(--mut);display:grid;place-items:center;margin-top:1px}
.ck.on{border-color:var(--ok);background:color-mix(in oklab,var(--ok) 8%,var(--bg))}.ck.on i{background:var(--ok);border-color:var(--ok)}
.ck.on i::after{content:"";width:10px;height:6px;border:2px solid #fff;border-top:0;border-right:0;transform:rotate(-45deg) translate(1px,-1px)}
.ck small{display:block;color:var(--mut);font-size:13px}
.osce-sec{margin-top:18px;font-size:13px;font-weight:500;color:var(--red)}
.brief{border:1px solid var(--line);border-left:4px solid var(--red);border-radius:14px;padding:14px 18px;background:var(--card);margin:14px 0}`;
document.head.appendChild(st);

const ST=[
{id:'o-cp',t:'Chest pain history',kind:'History',brief:'You are a medical student in the emergency department. Mr Ali, 56, has come in with chest pain. Take a focused history. You have 8 minutes. You do not need to examine him.',
patient:'If a friend plays the patient: central tight pain for 2 hours, started walking upstairs, spreads to left arm, sweaty and sick. Smoker 25 pack-years, high blood pressure, father had MI at 50. Worried it is a heart attack.',
secs:[['Start',['Washes hands, introduces self and role','Checks name and date of birth','Explains the task and gets consent','Opens with an open question ("Tell me about the pain")']],
['The pain (SOCRATES)',['Site','Onset: sudden or gradual, what he was doing','Character: tight, sharp, burning','Radiation: arm, jaw, back','Associated symptoms: breathlessness, sweating, nausea, palpitations, fainting','Timing and duration, previous episodes','Exacerbating and relieving: exertion, rest, breathing, position','Severity out of 10']],
['Rest of the history',['Past history: MI, angina, high BP, diabetes, cholesterol, stroke','Drugs and allergies','Family history of early heart disease','Smoking (pack-years), alcohol, recreational drugs including cocaine','Ideas, concerns and expectations']],
['Finish',['Summarises back to the patient','Gives a likely diagnosis to the examiner (acute coronary syndrome)','Names first tests: ECG within 10 minutes, troponin','Thanks the patient']]]},
{id:'o-cvs',t:'Cardiovascular examination',kind:'Examination',brief:'Mrs Grant, 68, has been more breathless lately. Examine her cardiovascular system and present your findings. You have 8 minutes.',
secs:[['Start',['Washes hands, introduces self, checks ID','Explains and gets consent','Positions at 45 degrees, exposes the chest with a chaperone offered','General inspection: breathless, pale, cyanosed, oxygen, GTN spray, medications']],
['Hands, arms and face',['Hands: clubbing, splinter haemorrhages, capillary refill, temperature','Radial pulse: rate and rhythm','Checks for radio-radial delay','Asks for the blood pressure','Eyes: pallor, xanthelasma, corneal arcus','Mouth: central cyanosis, dental hygiene']],
['Neck and chest',['Carotid pulse: character and volume','JVP at 45 degrees, hepatojugular reflux','Inspects the chest for scars, pacemaker','Palpates the apex beat (position)','Feels for heaves and thrills','Listens in all 4 areas, timing with the carotid pulse','Left lateral position for mitral stenosis','Sitting forward on breath out for aortic regurgitation','Listens to lung bases','Checks for sacral and ankle oedema']],
['Finish',['Thanks the patient and helps her dress','Says what else to do: ECG, peripheral pulses, urine dip, fundoscopy','Presents findings clearly, with a likely diagnosis']]]},
{id:'o-resp',t:'Respiratory examination',kind:'Examination',brief:'Mr Hughes, 71, has a chronic cough. Examine his respiratory system and present your findings. You have 8 minutes.',
secs:[['Start',['Washes hands, introduces self, checks ID, gets consent','Positions at 45 degrees and exposes the chest','General inspection: breathless, accessory muscles, inhalers, sputum pot, oxygen']],
['Hands, face and neck',['Hands: clubbing, tar staining, peripheral cyanosis','Asks for a CO2 retention flap','Respiratory rate counted','Pulse','Face: central cyanosis, conjunctival pallor','Trachea position','Lymph nodes in the neck']],
['Chest (front and back)',['Inspects for shape, scars, asymmetry','Chest expansion','Percussion, comparing both sides','Listens for breath sounds and added sounds','Vocal resonance','Repeats on the back']],
['Finish',['Checks for ankle oedema','Thanks the patient','Says what else to do: peak flow, sputum, oxygen saturations, chest X-ray','Presents findings with a likely diagnosis']]]},
{id:'o-abdo',t:'Abdominal examination',kind:'Examination',brief:'Ms Reid, 45, has had tiredness and yellow eyes. Examine her abdomen and present your findings. You have 8 minutes.',
secs:[['Start',['Washes hands, introduces self, checks ID, gets consent, offers a chaperone','Lies the patient flat, exposes the abdomen','General inspection: jaundice, weight, distension']],
['Hands, face and chest',['Hands: clubbing, leuconychia, palmar erythema, Dupuytren\'s','Asks for a liver flap','Eyes: jaundice, pallor','Mouth: ulcers, angular stomatitis','Supraclavicular nodes (Virchow\'s)','Spider naevi, gynaecomastia']],
['Abdomen',['Inspects for scars, distension, caput medusae','Asks about pain before touching','Light palpation in all 9 regions, watching her face','Deep palpation','Liver: from the right iliac fossa up','Spleen: from the right iliac fossa toward the left','Ballots the kidneys','Percusses for shifting dullness','Listens for bowel sounds']],
['Finish',['Says they would examine the hernial orifices, external genitalia and do a rectal exam','Thanks the patient','Presents findings with a likely diagnosis']]]},
{id:'o-bbn',t:'Breaking bad news',kind:'Communication',brief:'Mrs Costa, 62, had a CT scan for weight loss. It shows a mass in the pancreas that is very likely cancer. She has come for the result. Your consultant has asked you to tell her and arrange the next steps. You have 8 minutes.',
patient:'If a friend plays the patient: came alone, husband at work, thought it was a stomach ulcer. Main worry: who will look after her grandchildren.',
secs:[['Setting (S)',['Private room, sits down, no interruptions','Introduces self, checks ID','Asks if she would like someone with her']],
['Perception and invitation (P, I)',['Asks what she knows so far','Asks how much she would like to know']],
['Knowledge (K)',['Gives a warning shot ("I\'m afraid the results are not what we hoped")','Gives the news in plain words, no jargon','Pauses and allows silence']],
['Emotions (E)',['Acknowledges her feelings','Responds with empathy','Explores her concerns (the grandchildren)']],
['Strategy and summary (S)',['Explains the next steps: specialist team, more tests','Checks her understanding','Offers written information and a contact number','Arranges follow-up and asks about support at home','Summarises and thanks her']]]}
];
const items=s=>s.secs.reduce((n,x)=>n+x[1].length,0);
let os=null,tick=null;
const app=document.getElementById('app');
const fmt=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
function stop(){clearInterval(tick);tick=null}
function list(){const S=OMX.get();const r=S.osce||{};
  return `<section class="band"><div class="wrap"><span class="simtag">OSCE practice</span><h1>OSCE stations</h1><p class="mut">Each station has the candidate brief, an 8-minute timer and the mark sheet an examiner uses. Practise with a friend reading the sheet, or tick what you covered yourself.</p>
  <div class="cgrid">${ST.map((s,k)=>`<a class="cc" style="--uc:var(--red)" href="#osce-${k}" data-btn><small>${s.kind} · ${items(s)} marks</small><b>${s.t}</b>${r[s.id]?`<small class="ok">Best ${r[s.id]}%</small>`:''}</a>`).join('')}</div></div></section>`}
function view(){const s=ST[os.i],tot=items(s),got=os.on.size,pct=Math.round(got/tot*100);
  let k=0;
  return `<section class="band"><div class="q"><span class="simtag">OSCE · ${s.kind}</span><h1>${s.t}</h1>
  <div class="brief"><b>Candidate brief.</b> ${s.brief}</div>${s.patient?`<details class="ud"><summary><b>Patient script</b><small>For the friend playing the patient</small></summary><p style="padding:0 16px 8px">${s.patient}</p></details>`:''}
  <div class="osce-top"><span class="timer ${os.left<=60?'low':''}" id="otime" role="timer" aria-live="off">${fmt(os.left)}</span><button class="${tick?'':'pri'}" data-ot>${tick?'Pause':os.left<480?'Resume':'Start 8 minutes'}</button><button data-or>Reset</button><span class="mut small" id="oscore">${got}/${tot} · ${pct}%</span></div>
  ${s.secs.map(([h,its])=>`<div class="osce-sec">${h}</div>${its.map(t=>{const id=k++;return `<button class="ck ${os.on.has(id)?'on':''}" data-oc="${id}" aria-pressed="${os.on.has(id)}"><i aria-hidden="true"></i><span>${t}</span></button>`}).join('')}`).join('')}
  <div class="row"><button class="pri" data-of>Finish and save score</button><a href="#osce" data-btn>All stations</a></div>
  ${os.saved!==undefined?`<div class="note" style="margin-top:14px"><b>Saved: ${os.saved}%.</b> ${os.saved>=80?'Strong pass level.':os.saved>=60?'Around a pass. Look at what you missed and run it again.':'Below a pass. Go through the unticked items and try again.'}</div>`:''}
  </div></section>`}
OMX.V.osce=function(n){stop();if(n===undefined||!ST[n]){os=null;return list()}if(!os||os.i!==n)os={i:n,on:new Set(),left:480};return view()};
app.addEventListener('click',e=>{const b=e.target.closest('[data-ot],[data-or],[data-oc],[data-of]');if(!b||!os)return;const d=b.dataset;
  if('oc' in d){const id=+d.oc;os.on.has(id)?os.on.delete(id):os.on.add(id);b.classList.toggle('on');b.setAttribute('aria-pressed',os.on.has(id));const s=ST[os.i],tot=items(s);document.getElementById('oscore').textContent=`${os.on.size}/${tot} · ${Math.round(os.on.size/tot*100)}%`;return}
  if('ot' in d){if(tick){stop()}else{tick=setInterval(()=>{os.left=Math.max(0,os.left-1);const el=document.getElementById('otime');if(!el){stop();return}el.textContent=fmt(os.left);el.classList.toggle('low',os.left<=60);if(!os.left){stop();OMX.toast&&OMX.toast('Time is up. Finish your summary.');app.querySelector('[data-ot]').textContent='Resume'}},1000)}
    app.querySelector('[data-ot]').textContent=tick?'Pause':'Resume';app.querySelector('[data-ot]').classList.toggle('pri',!tick);return}
  if('or' in d){stop();os.left=480;os.on.clear();os.saved=undefined;app.innerHTML=view();return}
  if('of' in d){stop();const s=ST[os.i],pct=Math.round(os.on.size/items(s)*100);const S=OMX.get();S.osce=S.osce||{};const first=S.osce[s.id]===undefined;if(!(S.osce[s.id]>=pct))S.osce[s.id]=pct;OMX.save();if(first)OMX.award(5);os.saved=pct;app.innerHTML=view()}
});
window.addEventListener('hashchange',()=>{if(!/^#osce-\d/.test(location.hash))stop()});
OMX.osceCount=ST.length;
})();
