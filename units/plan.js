/* OpenMed: the Clinic hub, and the personal study plan (strengths by unit). */
(()=>{
const OMX=window.OM;if(!OMX||!OMX.V)return;
const st=document.createElement('style');st.textContent=`
.plan{border:1px solid var(--line);border-radius:18px;padding:18px;background:var(--bg);margin:0 0 28px}
.plan h2{margin:0 0 4px;font-size:22px}
.steps{display:grid;gap:8px;margin-top:12px;counter-reset:s}
.step{display:flex;gap:14px;align-items:center;text-decoration:none;color:inherit;border:1px solid var(--line);border-radius:12px;padding:12px 14px;min-height:56px;background:var(--bg);transition:transform .2s var(--ease),box-shadow .2s var(--ease)}
.step::before{counter-increment:s;content:counter(s);flex:none;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:var(--tonal);font:500 13px var(--fm,monospace)}
.step b{font-weight:500;display:block}.step small{color:var(--mut);font-size:13px}
.step .why{margin-left:auto;font-size:12px;color:var(--red);white-space:nowrap}
@media(hover:hover){.step:hover{transform:translateY(-2px);box-shadow:0 10px 24px -18px rgba(0,0,0,.45)}}
.str{width:100%;border-collapse:collapse;margin:12px 0;font-size:15px}.str td,.str th{padding:9px 8px 9px 0;border-bottom:1px solid var(--line);text-align:left;vertical-align:middle}.str th{font-weight:500;color:var(--mut);font-size:13px}
.str .b{height:6px;border-radius:6px;background:var(--line);overflow:hidden;min-width:60px}.str .b i{display:block;height:100%;background:var(--ink)}
.tagS,.tagO,.tagW,.tagN{font-size:12px;font-weight:500;padding:2px 9px;border-radius:99px;white-space:nowrap}.tagS{background:color-mix(in oklab,var(--ok) 15%,var(--bg));color:var(--ok)}.tagO{background:color-mix(in oklab,#b7791f 15%,var(--bg));color:#8a5a12}.tagW{background:color-mix(in oklab,var(--red) 13%,var(--bg));color:var(--red)}.tagN{background:var(--tonal);color:var(--mut)}

.hub .cc b{font-size:18px}`;
document.head.appendChild(st);

/* ---------- week helpers (Monday start) ---------- */
const dayIdx=()=>(new Date().getDay()+6)%7;
OMX.weekKey=()=>OMX.dkey(dayIdx());
OMX.weekPts=()=>{const S=OMX.get(),d=S.days||{};let n=0;for(let o=0;o<=dayIdx();o++)n+=d[OMX.dkey(o)]||0;return n};

/* ---------- strengths and the study plan ---------- */
function strengths(){const S=OMX.get(),{L,Q,F,UO,UN}=OMX;
  return UO.map(u=>{const les=OMX.ofU(u).length,done=OMX.doneN(u);const qs=Q.filter(q=>q[4]===u);const tried=qs.filter(q=>S.quiz[q[0]]!==undefined);const right=tried.filter(q=>S.quiz[q[0]]===true).length;
    const acc=tried.length?right/tried.length:null;const lvl=tried.length<3?'N':acc>=.8?'S':acc>=.6?'O':'W';
    return {u,name:UN[u].name,les,done,tried:tried.length,qs:qs.length,acc,lvl}})}
function plan(max){const S=OMX.get(),{L,UO,UN}=OMX,st=strengths(),out=[];
  const due=OMX.due().filter(i=>S.cards[OMX.CK(i)]).length;
  if(due)out.push({h:'#cards',b:`Review ${due} flashcard${due>1?'s':''} due today`,s:`About ${Math.max(2,Math.round(due*.3))} minutes`,w:'Due'});
  const weak=st.filter(x=>x.lvl==='W').sort((a,b)=>a.acc-b.acc)[0];
  if(weak)out.push({h:`#practice-${UO.indexOf(weak.u)+1}`,b:`Practise ${weak.name}`,s:`You are at ${Math.round(weak.acc*100)}% on its questions`,w:'Weak spot'});
  const ok=st.filter(x=>x.lvl==='O').sort((a,b)=>a.acc-b.acc)[0];
  if(ok&&out.length<3)out.push({h:`#practice-${UO.indexOf(ok.u)+1}`,b:`Tighten up ${ok.name}`,s:`${Math.round(ok.acc*100)}% so far. Aim for 80%`,w:'Almost there'});
  const untested=st.find(x=>x.done>0&&x.tried<3);
  if(untested&&out.length<3)out.push({h:`#practice-${UO.indexOf(untested.u)+1}`,b:`Test yourself on ${untested.name}`,s:`You have read ${untested.done} lesson${untested.done>1?'s':''} but answered few questions`,w:'Check it stuck'});
  const ni=OMX.next();if(L[ni]&&!S.done[L[ni].t])out.push({h:`#lesson-${ni}`,b:`Read: ${L[ni].t}`,s:`${UN[L[ni].u].name} · ${L[ni].m} min`,w:'Next lesson'});
  if(!(S.sims||{})['s-stemi']&&OMX.doneN('cv')>=3)out.push({h:'#sim-0',b:'Run the STEMI emergency sim',s:'Your cardiovascular lessons, put to work',w:'Apply it'});
  else if(!(S.ecg||{}).runs&&OMX.doneN('cv')>=2)out.push({h:'#ecg',b:'Try the ECG drill',s:'10 rhythm strips, about 5 minutes',w:'Apply it'});
  return out.slice(0,max)}
const planHTML=(max,title)=>{const p=plan(max);if(!p.length)return '';
  return `<div class="plan"><h2>${title}</h2><p class="mut small" style="margin:0">Built from what you have read, the questions you got wrong and the cards that are due.</p><div class="steps">${p.map(x=>`<a class="step" href="${x.h}"><span><b>${x.b}</b><small>${x.s}</small></span><span class="why">${x.w}</span></a>`).join('')}</div></div>`};
const tag={S:['tagS','Strong'],O:['tagO','OK'],W:['tagW','Weak'],N:['tagN','Not tested']};
const strHTML=()=>`<h2 style="margin-top:30px">Strength by unit</h2><p class="mut small">Strong is 80% or more on at least 3 questions, weak is under 60%.</p><div class="scroll"><table class="str"><thead><tr><th>Unit</th><th>Lessons</th><th>Questions right</th><th></th></tr></thead><tbody>${strengths().map(x=>`<tr><td>${x.name}</td><td><div class="b" title="${x.done} of ${x.les}"><i style="width:${Math.round(x.done/x.les*100)}%"></i></div></td><td>${x.acc===null?'<span class="mut">none yet</span>':Math.round(x.acc*100)+'% of '+x.tried}</td><td><span class="${tag[x.lvl][0]}">${tag[x.lvl][1]}</span></td></tr>`).join('')}</tbody></table></div>`;

const oldHome=OMX.V.home;
OMX.V.home=function(){const h=oldHome.apply(this,arguments);return h.replace('<h2 style="margin-top:8px">Your units</h2>',planHTML(3,'Your plan for today')+'<h2 style="margin-top:8px">Your units</h2>')};
const oldProg=OMX.V.progress;
OMX.V.progress=function(){let h=oldProg.apply(this,arguments);
  h=h.replace('<h1>Your progress</h1>','<h1>Your progress</h1>'+planHTML(4,'Your study plan'));
  const S=OMX.get(),extra=strHTML()+`<h2 style="margin-top:30px">This week</h2><p>${OMX.weekPts()} points since Monday.</p>`;
  const i=h.indexOf('<div class="stats">');const j=i<0?-1:h.indexOf('</div></div>',i);
  return j<0?h+extra:h.slice(0,j+12)+extra+h.slice(j+12)};

/* ---------- Clinic hub ---------- */
OMX.V.clinic=function(){const S=OMX.get();const nCases=(OMX.CASES||[]).length,solved=Object.keys(S.cases||{}).length;
  const card=(h,small,b,line,done)=>`<a class="cc" style="--uc:var(--red)" href="${h}" data-btn><small>${small}</small><b>${b}</b><small>${line}</small>${done?`<small class="ok">${done}</small>`:''}</a>`;
  return `<section class="band"><div class="wrap hub"><h1>Clinic</h1><p class="mut">Put the lessons to work on patients. Every activity here earns points toward your daily goal.</p><div class="cgrid">
  ${card('#sim-0','Emergency sims','Inferior STEMI in resus','The patient gets better or worse with each choice.',(S.sims||{})['s-stemi']?`Best ${S.sims['s-stemi'].s}/${S.sims['s-stemi'].of}`:'')}
  ${card('#vp','Virtual patients',`${OMX.vpCount||2} patients to work up`,'Ask your own questions, examine, order tests, diagnose.',Object.keys(S.vp||{}).length?`${Object.keys(S.vp).length} seen`:'')}
  ${card('#ecg','ECG drill',`${OMX.ecgCount||15} rhythms`,'Ten strips a round. Name the rhythm, see the key features.',(S.ecg||{}).best!==undefined?`Best ${S.ecg.best}/10`:'')}
  ${card('#osce','OSCE stations',`${OMX.osceCount||5} stations`,'Histories, examinations and breaking bad news, with an 8-minute timer and mark sheet.',Object.keys(S.osce||{}).length?`${Object.keys(S.osce).length} practised`:'')}
  ${card('#cases','Clinical cases',`${nCases} cases`,'Step-by-step patient stories across every unit.',solved?`${solved} of ${nCases} solved`:'')}
  </div></div></section>`};

})();
