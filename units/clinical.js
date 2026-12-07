(()=>{
const steps=[['A','Airway','Talking? Noises (stridor, gurgling)? Open it, call for help','#be123c'],['B','Breathing','Rate, SpO₂, effort, listen to the chest; give oxygen if low','#c2410c'],['C','Circulation','Pulse, BP, capillary refill, skin, urine output; IV access, fluids if needed','#a16207'],['D','Disability','AVPU or GCS, pupils, blood glucose','#15803d'],['E','Exposure','Look everywhere: rashes, bleeding, swelling; temperature; keep warm','#1f4e8c']];
const abcde=`<svg viewBox="0 0 620 420" role="img" aria-label="The ABCDE approach: airway, breathing, circulation, disability, exposure">
${steps.map(([l,t,s,c],i)=>`<g transform="translate(0 ${10+i*78})"><rect x="10" y="0" width="600" height="64" rx="14" fill="color-mix(in srgb,${c} 10%,var(--card))" stroke="${c}" stroke-width="2"/><circle cx="46" cy="32" r="22" fill="${c}"/><text x="46" y="40" text-anchor="middle" fill="#fff" font-weight="700" font-size="22">${l}</text><text x="82" y="27" font-weight="700" font-size="15" fill="var(--ink)">${t}</text><text x="82" y="47" font-size="12.5" fill="var(--mut)">${s}</text></g>`).join('')}
<text x="310" y="410" text-anchor="middle" font-size="12.5" fill="var(--ink)" font-weight="700">Fix each problem before moving on · reassess often · call for help early</text></svg>`;

OM.add({id:'clin',name:'Clinical skills',n:12,c:'light-dark(#334155,#cbd5e1)',
icon:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 3v6a4 4 0 0 0 8 0V3M10 13v3a5 5 0 0 0 10 0v-2"/><circle cx="20" cy="12" r="2"/></svg>',
wave:'M0 24H60L68 24L76 10L84 30L92 24H180L188 24L196 10L204 30L212 24H300L308 24L316 10L324 30L332 24H400',
lessons:[
{t:'Taking a history',m:12,body:`
<p>Most diagnoses are made — or strongly suspected — from the history alone. A clear structure means nothing important gets missed.</p>
<h3>The structure</h3>
<ol><li><b>Introduction</b> — name, role, confirm patient identity, gain consent, check comfort and privacy.</li><li><b>Presenting complaint</b> — in the patient's own words.</li><li><b>History of presenting complaint</b> — explore it fully (see SOCRATES below), plus relevant red flags.</li><li><b>Past medical and surgical history</b>.</li><li><b>Drug history and allergies</b> — including over-the-counter, herbal and recreational drugs; what the allergy reaction actually was.</li><li><b>Family history</b>.</li><li><b>Social history</b> — smoking, alcohol, occupation, living situation, function, travel.</li><li><b>Systems review</b> — quick questions about other body systems.</li><li><b>ICE</b> — the patient's <b>Ideas</b>, <b>Concerns</b> and <b>Expectations</b>.</li><li><b>Summarise</b> back to the patient and check you've got it right.</li></ol>
<h3>SOCRATES for pain</h3>
<table><tr><td><b>S</b>ite</td><td>Where exactly?</td></tr><tr><td><b>O</b>nset</td><td>Sudden or gradual? What were you doing?</td></tr><tr><td><b>C</b>haracter</td><td>Sharp, dull, crushing, burning?</td></tr><tr><td><b>R</b>adiation</td><td>Does it go anywhere?</td></tr><tr><td><b>A</b>ssociated symptoms</td><td>Nausea, sweating, fever…</td></tr><tr><td><b>T</b>iming</td><td>Constant or comes and goes? How long?</td></tr><tr><td><b>E</b>xacerbating / relieving</td><td>What makes it worse or better?</td></tr><tr><td><b>S</b>everity</td><td>Score out of 10</td></tr></table>
<h3>Good technique</h3>
<ul><li>Start with <b>open questions</b> ("Tell me about…"), then narrow to closed ones.</li><li>Don't interrupt too early; use silence and summarising.</li><li>Ask sensitive questions (sexual, mental health, substance use) matter-of-factly and explain why you're asking.</li><li>Use a professional interpreter rather than family when there's a language barrier.</li></ul>`,
key:['Structure: PC, HPC, PMH, DH + allergies, FH, SH, systems review, ICE','SOCRATES for any pain','Open questions first, then closed','Always ask what the allergy reaction was'],
q:[['In SOCRATES, the "R" stands for…',['Relieving factors','Radiation','Rate','Rhythm'],1,'Does the pain spread anywhere?'],
['ICE in a history stands for…',['Investigations, Care, Exam','Ideas, Concerns, Expectations','Illness, Course, Effects','Insight, Capacity, Emotions'],1,'The patient\'s perspective.'],
['Best way to start exploring a complaint?',['A list of yes/no questions','An open question','A leading question','Examining first'],1,'Open questions let the patient tell the story.']],
f:[['SOCRATES','Site, Onset, Character, Radiation, Associated, Timing, Exacerbating/relieving, Severity'],['ICE','Ideas, Concerns, Expectations'],['History order','PC, HPC, PMH, DH/allergies, FH, SH, ROS'],['Interpreter choice','Professional, not family'],['Allergy history must include','What the reaction was']]},

{t:'Vital signs & examination basics',m:12,img:[['smart-blood-pressure-equipment-measurement','Measuring blood pressure']],body:`
<h3>Normal adult vital signs (resting)</h3>
<table><tr><th>Sign</th><th>Typical normal range</th></tr>
<tr><td>Heart rate</td><td>60–100 per minute</td></tr>
<tr><td>Respiratory rate</td><td>12–20 per minute</td></tr>
<tr><td>Oxygen saturation</td><td>About 95–100% on air (lower targets, often 88–92%, may be set for some people with chronic lung disease)</td></tr>
<tr><td>Temperature</td><td>About 36.5–37.5 °C; fever usually ≥ 38.0 °C (100.4 °F)</td></tr>
<tr><td>Blood pressure</td><td>Normal is below 120/80 mmHg (ACC/AHA)</td></tr></table>
<p><b>Blood pressure categories differ by guideline.</b> The US ACC/AHA guideline defines hypertension from 130/80 mmHg; many others (e.g. UK NICE, European ESC) use 140/90 mmHg in clinic. Diagnosis needs repeated readings, ideally confirmed outside the clinic.</p>
<p><b>Respiratory rate</b> is the vital sign most often skipped, and one of the best early signs that a patient is getting worse. Many hospitals combine vitals into an <b>early warning score</b> (e.g. NEWS2) to trigger review.</p>
<h3>Measuring BP well</h3>
<p>Patient seated and rested, back supported, feet flat, arm at heart level, right cuff size (too small a cuff over-reads), no talking.</p>
<h3>The examination routine</h3>
<ol><li>Wash hands, introduce yourself, explain and get consent; offer a chaperone for intimate exams.</li><li>Position and expose appropriately, keeping dignity.</li><li>General inspection from the end of the bed: comfortable or distressed? colour? breathing? attachments (oxygen, drips)?</li><li>Then the classic sequence: <b>inspection → palpation → percussion → auscultation</b> (in the abdomen, listening often comes before pressing).</li><li>Hands are a great start: temperature, capillary refill, clubbing, tremor, pulse.</li><li>Thank the patient, help them dress, wash hands, summarise findings.</li></ol>
<h3>A few signs worth knowing</h3>
<ul><li><b>Capillary refill</b> over 2 seconds → poor perfusion.</li><li><b>Clubbing</b> → lung cancer, chronic lung infection, cyanotic heart disease, IBD, cirrhosis and others.</li><li><b>Central cyanosis</b> (blue lips/tongue) → low oxygen in blood.</li></ul>`,
key:['HR 60–100, RR 12–20, SpO₂ ~95–100%, fever ≥ 38.0 °C','BP: normal < 120/80; hypertension thresholds differ by guideline (130/80 vs 140/90)','Respiratory rate is an early warning sign','Inspection → palpation → percussion → auscultation'],
q:[['Normal adult resting respiratory rate?',['6–10','12–20','22–30','30–40'],1,'12–20 breaths per minute.'],
['A blood pressure cuff that is too small will…',['Under-read','Over-read','Make no difference','Stop working'],1,'A small cuff gives falsely high readings.'],
['Capillary refill of 4 seconds suggests…',['Normal','Poor perfusion','High blood pressure','Fever'],1,'Over 2 seconds is prolonged.']],
f:[['Normal adult HR','60–100/min'],['Normal adult RR','12–20/min'],['Fever threshold','≥ 38.0 °C (100.4 °F)'],['Normal BP (ACC/AHA)','< 120/80'],['Exam order','Inspect, palpate, percuss, auscultate'],['Prolonged capillary refill','> 2 seconds']]},

{t:'Clinical reasoning & building a differential',m:12,body:`
<p>A <b>differential diagnosis</b> is a ranked list of possible causes. A good one balances <b>what's likely</b> with <b>what's dangerous</b>.</p>
<h3>Two questions every time</h3>
<ol><li>What is <b>most likely</b>? (Common things are common.)</li><li>What must I <b>not miss</b>? (Rare but deadly.)</li></ol>
<h3>Worked example: chest pain</h3>
<table><tr><th>Can't miss</th><th>Common</th></tr>
<tr><td>Acute coronary syndrome, pulmonary embolism, aortic dissection, tension pneumothorax, cardiac tamponade, oesophageal rupture</td><td>Musculoskeletal pain, reflux, anxiety, chest infection</td></tr></table>
<p>The history, exam, ECG and a few targeted tests move each possibility up or down the list.</p>
<h3>The surgical sieve</h3>
<p>When stuck, run through categories: <b>V</b>ascular, <b>I</b>nfection, <b>T</b>rauma, <b>A</b>utoimmune, <b>M</b>etabolic, <b>I</b>atrogenic (drugs), <b>N</b>eoplastic, <b>C</b>ongenital, <b>D</b>egenerative, <b>E</b>ndocrine.</p>
<h3>Using tests wisely</h3>
<ul><li><b>Sensitivity</b> — how good a test is at catching disease. A highly <b>sensitive</b> test that comes back <b>negative</b> helps rule disease <b>out</b> ("SnNOut").</li><li><b>Specificity</b> — how good a test is at being negative in people without disease. A highly <b>specific</b> test that comes back <b>positive</b> helps rule disease <b>in</b> ("SpPIn").</li><li>A test result means most when you've thought about how likely the disease was beforehand (pre-test probability). Example: D-dimer is useful to rule out clots in low-risk patients, but a positive result means little on its own.</li></ul>
<h3>Common thinking traps</h3>
<ul><li><b>Anchoring</b> — sticking to your first idea despite new information.</li><li><b>Premature closure</b> — stopping once you've found one answer.</li><li><b>Availability bias</b> — overrating what you saw recently.</li><li><b>Diagnostic momentum</b> — accepting a label someone else gave without checking it.</li></ul>
<p>Safety net: tell patients what to watch for and when to come back.</p>`,
key:['Likely vs can\'t-miss — always both','Chest pain killers: ACS, PE, dissection, pneumothorax, tamponade, oesophageal rupture','SnNOut / SpPIn','Watch for anchoring and premature closure'],
q:[['A highly sensitive test that is negative helps you…',['Rule the disease in','Rule the disease out','Nothing','Confirm treatment'],1,'SnNOut.'],
['Which is a "can\'t miss" cause of chest pain?',['Costochondritis','Aortic dissection','Muscle strain','Reflux'],1,'Dissection is rare but lethal.'],
['Sticking to the first diagnosis despite new evidence is…',['Availability bias','Anchoring','Confirmation of results','Safety-netting'],1,'Anchoring bias.']],
f:[['SnNOut','Sensitive test, Negative result → rule Out'],['SpPIn','Specific test, Positive result → rule In'],['Surgical sieve','VITAMIN CDE'],['Anchoring bias','Fixating on the first impression'],['Six chest pain killers','ACS, PE, dissection, tension pneumothorax, tamponade, oesophageal rupture']]},

{t:'The ABCDE approach & basic life support',m:13,fig:abcde,body:`
<p>When a patient is acutely unwell, the <b>ABCDE approach</b> tackles the most immediately life-threatening problems first. <b>Fix each problem as you find it</b> before moving on, and reassess after every intervention.</p>
<h3>D: checking consciousness</h3>
<p><b>AVPU</b>: Alert, responds to Voice, responds to Pain, Unresponsive.</p>
<p><b>Glasgow Coma Scale (GCS)</b>, scored 3–15:</p>
<table><tr><th>Component</th><th>Score range</th><th>Best response</th></tr><tr><td>Eyes</td><td>1–4</td><td>Open spontaneously = 4</td></tr><tr><td>Verbal</td><td>1–5</td><td>Oriented = 5</td></tr><tr><td>Motor</td><td>1–6</td><td>Obeys commands = 6</td></tr></table>
<p>A GCS of 8 or below raises serious concern about protecting the airway. Always check <b>blood glucose</b> in anyone confused or drowsy — low sugar is quick to find and fix.</p>
<h3>Sepsis</h3>
<p>Sepsis is life-threatening organ dysfunction from infection. Warning signs: fast breathing, confusion, low blood pressure, fast heart rate, mottled skin, low urine output. Early recognition, cultures, antibiotics and fluids save lives — use your hospital's sepsis pathway.</p>
<h3>Basic life support (adult)</h3>
<ol><li>Check the scene is safe. Check for a response and <b>normal breathing</b>.</li><li>If unresponsive and not breathing normally: <b>call emergency services</b> and get an <b>AED</b>.</li><li>Start <b>chest compressions</b>: centre of the chest, <b>100–120 per minute</b>, about <b>5–6 cm deep</b>, letting the chest fully recoil.</li><li>If trained and willing, give rescue breaths at <b>30 compressions : 2 breaths</b>; otherwise continuous compressions.</li><li>Attach the AED as soon as it arrives and follow its prompts. Minimise pauses.</li></ol>
<div class="note">Gasping (agonal breathing) is NOT normal breathing — start CPR.</div>`,
key:['ABCDE: fix as you find, reassess often','GCS 3–15: eyes 4, verbal 5, motor 6','Check glucose in anyone drowsy or confused','CPR: 100–120/min, 5–6 cm, 30:2, AED early'],
q:[['A patient opens eyes to voice (3), is confused (4) and localises pain (5). GCS?',['10','12','13','15'],1,'3 + 4 + 5 = 12.'],
['Adult chest compression rate?',['60–80/min','80–100/min','100–120/min','140–160/min'],2,'100–120 per minute.'],
['In the ABCDE approach, what comes right after Airway?',['Circulation','Breathing','Disability','Exposure'],1,'Breathing.'],
['Which quick test should be checked in every drowsy patient?',['Troponin','Blood glucose','D-dimer','Urine culture'],1,'Hypoglycaemia is common and reversible.']],
f:[['ABCDE','Airway, Breathing, Circulation, Disability, Exposure'],['GCS range','3–15 (E4 V5 M6)'],['AVPU','Alert, Voice, Pain, Unresponsive'],['CPR rate','100–120/min'],['CPR depth (adult)','5–6 cm'],['Compression:breath ratio','30:2'],['Agonal gasping','Not normal breathing — start CPR']]},

{t:'Communication, handover & consent',m:11,body:`
<h3>SBAR handover</h3>
<p>A structure for passing on information clearly, especially in urgent situations:</p>
<table><tr><td><b>S</b>ituation</td><td>Who you are, who the patient is, what's happening now</td></tr><tr><td><b>B</b>ackground</td><td>Relevant history and context</td></tr><tr><td><b>A</b>ssessment</td><td>Your findings (ABCDE, vitals) and what you think is going on</td></tr><tr><td><b>R</b>ecommendation</td><td>What you need — e.g. "please review within 15 minutes"</td></tr></table>
<h3>Breaking bad news: SPIKES</h3>
<ol><li><b>S</b>etting — private, sitting down, no interruptions, support person if wanted.</li><li><b>P</b>erception — "What do you understand so far?"</li><li><b>I</b>nvitation — how much do they want to know?</li><li><b>K</b>nowledge — give a warning shot, then the news in plain language, in small chunks. No jargon.</li><li><b>E</b>motions — pause, acknowledge feelings, allow silence.</li><li><b>S</b>trategy and summary — next steps, questions, follow-up.</li></ol>
<h3>Consent</h3>
<p>Valid consent needs three things:</p>
<ul><li><b>Capacity</b> — the person can understand, retain and weigh the information, and communicate a decision. Capacity is decision-specific and assumed unless shown otherwise.</li><li><b>Information</b> — what it involves, benefits, significant risks, alternatives (including doing nothing).</li><li><b>Voluntariness</b> — no pressure or coercion.</li></ul>
<p>A capable adult may refuse treatment, even if others disagree. Rules for children and people without capacity vary by country.</p>
<h3>Confidentiality</h3>
<p>Patient information is shared only with those directly involved in care, or with consent, except in limited legal situations (e.g. serious risk to others), which differ by country.</p>
<h3>Checking understanding</h3>
<p>Use <b>teach-back</b>: "Just so I know I explained it well, can you tell me how you'll take this?" — it checks your explanation, not their intelligence.</p>`,
key:['SBAR: Situation, Background, Assessment, Recommendation','SPIKES for bad news','Consent: capacity, information, voluntariness','Teach-back checks understanding'],
q:[['In SBAR, "R" is…',['Results','Recommendation','Review','Reason'],1,'What you need from the person you\'re calling.'],
['The first step of SPIKES is…',['Knowledge','Setting','Strategy','Emotions'],1,'Arrange a private, appropriate setting.'],
['Which is NOT one of the three requirements for valid consent?',['Capacity','Information','Voluntariness','A family member\'s signature'],3,'A capable adult consents for themselves.']],
f:[['SBAR','Situation, Background, Assessment, Recommendation'],['SPIKES','Setting, Perception, Invitation, Knowledge, Emotions, Strategy'],['Valid consent needs','Capacity, information, voluntariness'],['Capacity test','Understand, retain, weigh, communicate'],['Teach-back','Patient explains back in own words']]}
]});})();
