(()=>{const {lab}=OM;
const seg=(d,c,w)=>`<path d="${d}" fill="none" stroke="#3b2a12" stroke-width="${w+4}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const nephron=`<svg viewBox="-90 0 760 450" role="img" aria-label="Nephron with each segment labelled with what it reabsorbs and which diuretic acts there">
<rect x="-90" y="0" width="760" height="210" fill="color-mix(in srgb,#a16207 8%,transparent)"/><rect x="-90" y="210" width="760" height="240" fill="color-mix(in srgb,#a16207 18%,transparent)"/>
<text x="660" y="22" text-anchor="end" font-size="12" font-weight="500" fill="var(--mut)">CORTEX</text><text x="660" y="232" text-anchor="end" font-size="12" font-weight="500" fill="var(--mut)">MEDULLA</text>
${seg('M10 92H48','#c2392f',9)}${seg('M48 128H10','#8f2a22',7)}
<circle cx="80" cy="110" r="44" fill="color-mix(in srgb,#f4d9a8 70%,transparent)" stroke="#a16207" stroke-width="4"/>
<path d="M52 100c10-26 30-26 34-6s20 14 22-4c4-20 22-6 12 10s-22 22-36 18-30 14-30-2 4-8-2-16" fill="none" stroke="#c2392f" stroke-width="5" stroke-linecap="round"/>
${seg('M122 112C150 80 180 140 210 100S258 62 268 118S300 170 292 210','#2a9d8f',13)}
${seg('M292 210V400','#89b4c9',7)}${seg('M292 400C292 430 332 430 332 400','#89b4c9',7)}${seg('M332 400V210','#e76f51',12)}
${seg('M332 210C340 160 380 176 384 134S424 84 438 124','#f4a261',11)}${seg('M438 124V440','#6a4c93',14)}
<circle cx="40" cy="92" r="7" fill="#e7b84a" stroke="#7a5200" stroke-width="2"/>
<g>${lab(-82,40,'Glomerulus + Bowman\'s capsule',70,80)}${lab(-82,200,'JG cells (renin)',40,96)}${lab(-82,166,'Efferent arteriole',22,130)}
${lab(-82,290,'PCT · 65–70% of Na⁺ & water',210,100)}<text x="-82" y="308" font-size="12" fill="var(--mut)">all filtered glucose & amino acids</text><text x="-82" y="326" font-size="12" fill="var(--mut)">SGLT2 inhibitors, acetazolamide</text>
${lab(-82,400,'Thin descending limb · water out',292,330)}
${lab(662,40,'DCT · NaCl via NCC',384,140,'end')}<text x="662" y="58" font-size="12" fill="var(--mut)" text-anchor="end">thiazides act here</text>
${lab(662,280,'Thick ascending limb',332,290,'end')}<text x="662" y="298" font-size="12" fill="var(--mut)" text-anchor="end">NKCC2 · no water · loops</text>
${lab(662,170,'Collecting duct',438,200,'end')}<text x="662" y="188" font-size="12" fill="var(--mut)" text-anchor="end">ADH: water · aldosterone: Na⁺</text></g></svg>`;
const box=(x,y,w,t,s,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${s?52:40}" rx="10" fill="${c||'var(--card)'}" stroke="#a16207" stroke-width="2"/><text x="${x+w/2}" y="${y+25}" text-anchor="middle" font-weight="500" font-size="14" fill="var(--ink)">${t}</text>${s?`<text x="${x+w/2}" y="${y+43}" text-anchor="middle" font-size="11.5" fill="var(--mut)">${s}</text>`:''}`;
const raas=`<svg viewBox="0 0 620 470" role="img" aria-label="Renin–angiotensin–aldosterone system flow">
<defs><marker id="ra" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a16207"/></marker></defs>
${box(10,10,280,'Trigger','↓ renal perfusion · ↓ NaCl at macula densa · β1')}
${box(10,94,280,'JG cells release renin','kidney')}
${box(10,178,280,'Angiotensinogen → Angiotensin I','made by liver; renin cuts it')}
${box(10,262,280,'Angiotensin I → Angiotensin II','ACE, mostly in lung capillaries')}
<g stroke="#a16207" stroke-width="2.5" fill="none" marker-end="url(#ra)"><path d="M150 62V90"/><path d="M150 134V174"/><path d="M150 230V258"/><path d="M290 286H330"/></g>
<g>${[['Arteriole constriction','↑ resistance → ↑ BP'],['Adrenal: aldosterone','Na⁺ kept, K⁺ & H⁺ lost'],['Pituitary: ADH + thirst','more water kept'],['Efferent arteriole squeeze','protects GFR'],['PCT Na⁺ reabsorption','direct effect']].map(([a,b],i)=>box(340,10+i*76,270,a,b,'color-mix(in srgb,#a16207 10%,var(--card))')).join('')}</g>
<g stroke="#a16207" stroke-width="2" fill="none">${[36,112,188,264,340].map(y=>`<path d="M330 286C334 286 334 ${y} 338 ${y}"/>`).join('')}</g>
<rect x="10" y="400" width="600" height="56" rx="12" fill="#a16207"/><text x="310" y="425" text-anchor="middle" fill="#fff" font-weight="500">↑ blood volume + ↑ blood pressure</text><text x="310" y="444" text-anchor="middle" fill="#fff" font-size="12">which switches renin back off (negative feedback)</text>
<path d="M150 314V396" stroke="#a16207" stroke-width="2.5" marker-end="url(#ra)"/></svg>`;

OM.add({id:'ren',name:'Renal',n:4,c:'light-dark(#a16207,#facc15)',
icon:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M9 3C4.5 3 3 7.5 3 11.5S4.5 21 9 21c3 0 3.5-2.5 2.5-4.5-.8-1.6-.8-3.4 0-5C12.5 9.5 13 3 9 3zm6 0c4.5 0 6 4.5 6 8.5S19.5 21 15 21c-1.2 0-1.9-.4-2.2-1 .9-1.4 1.1-3.3.1-5.2-.5-1-.5-2 0-3 1-2 1.4-6.2-.2-8.4.6-.3 1.4-.4 2.3-.4z"/></svg>',
wave:'M0 28C20 28 24 8 34 8S48 28 68 28 92 8 102 8 116 28 136 28 160 8 170 8 184 28 204 28 228 8 238 8 252 28 272 28 296 8 306 8 320 28 340 28 364 8 374 8 388 28 400 28',
lessons:[
{t:'Kidney anatomy & the nephron',m:11,fig:nephron,body:`
<p>Each kidney has about a million <b>nephrons</b>, the working units that filter blood and fine-tune what ends up in urine. The kidneys get around <b>20–25% of cardiac output</b> even though they're small.</p>
<h3>The kidney's jobs</h3>
<ul><li>Remove waste (urea, creatinine, drugs)</li><li>Control water, sodium, potassium and acid–base balance</li><li>Control blood pressure (renin)</li><li>Make hormones: <b>erythropoietin</b> (red cell production) and active <b>vitamin D</b> (calcitriol)</li></ul>
<h3>Following the filtrate</h3>
<ol><li><b>Glomerulus</b> — a knot of capillaries inside Bowman's capsule. Blood enters by the <b>afferent</b> arteriole and leaves by the <b>efferent</b> arteriole. Water and small molecules are pushed out; cells and big proteins stay in.</li>
<li><b>Proximal convoluted tubule (PCT)</b> — the workhorse. Reabsorbs about two-thirds of filtered sodium and water, and normally <b>all</b> filtered glucose and amino acids. Also handles bicarbonate and secretes many drugs.</li>
<li><b>Loop of Henle</b> — the thin descending limb lets water out; the <b>thick ascending limb</b> pumps out Na⁺, K⁺ and Cl⁻ (via NKCC2) but is impermeable to water. This builds the salty medulla that lets the kidney concentrate urine.</li>
<li><b>Distal convoluted tubule (DCT)</b> — reabsorbs NaCl (via NCC) and is where PTH increases calcium reabsorption.</li>
<li><b>Collecting duct</b> — final adjustments. <b>Aldosterone</b> acts on principal cells (Na⁺ in, K⁺ out). <b>ADH</b> inserts aquaporin-2 water channels. Intercalated cells handle acid and base.</li></ol>
<div class="note">The <b>juxtaglomerular apparatus</b> is where the DCT touches its own afferent arteriole: macula densa cells sense NaCl, and JG cells release renin.</div>`,
key:['Kidneys get ~20–25% of cardiac output','PCT reabsorbs most Na⁺/water and all glucose normally','Thick ascending limb: NKCC2, water-impermeable','Collecting duct: aldosterone (Na⁺/K⁺) and ADH (water)'],
q:[['Which segment normally reabsorbs ALL filtered glucose?',['PCT','Thick ascending limb','DCT','Collecting duct'],0,'SGLT transporters in the PCT take it all back up unless the load is too high.'],
['Which segment is impermeable to water?',['Thin descending limb','Thick ascending limb','PCT','Collecting duct with ADH'],1,'It pumps salt out without water, diluting the filtrate.'],
['ADH increases water reabsorption by…',['Opening NKCC2','Inserting aquaporin-2 in the collecting duct','Increasing GFR','Blocking ENaC'],1,'ADH acts on V2 receptors to put aquaporin-2 into the membrane.']],
f:[['Kidney share of cardiac output','~20–25%'],['PCT reabsorbs','~65–70% of Na⁺ & water; all glucose/amino acids'],['Thick ascending limb transporter','NKCC2 (Na⁺-K⁺-2Cl⁻)'],['DCT transporter','NCC (Na⁺-Cl⁻)'],['ADH acts on','Collecting duct — aquaporin-2'],['Kidney hormones made','EPO, calcitriol (active vit D), renin']]},

{t:'Glomerular filtration & clearance',m:11,body:`
<p>The glomeruli filter about <b>125 mL of plasma per minute</b> — around 180 L a day. Almost all of it is reabsorbed; only 1–2 L becomes urine.</p>
<h3>The filter</h3>
<p>Three layers: fenestrated <b>endothelium</b>, the <b>glomerular basement membrane</b>, and <b>podocytes</b> with slit diaphragms. Size and negative charge keep albumin out. Damage lets protein through (proteinuria).</p>
<h3>What sets GFR</h3>
<p>Starling forces: glomerular capillary pressure pushes fluid out; plasma oncotic pressure (proteins) and pressure in Bowman's space push back. The kidney adjusts GFR mainly by changing the arteriole sizes.</p>
<table><tr><th>Change</th><th>GFR</th><th>Renal plasma flow</th></tr>
<tr><td>Afferent constriction (e.g. NSAIDs block dilating prostaglandins)</td><td>↓</td><td>↓</td></tr>
<tr><td>Efferent constriction (angiotensin II)</td><td>↑ (mild)</td><td>↓</td></tr>
<tr><td>Efferent dilation (ACE inhibitors / ARBs)</td><td>↓</td><td>↑</td></tr>
<tr><td>Ureter blockage (↑ Bowman's pressure)</td><td>↓</td><td>—</td></tr></table>
<p><b>Filtration fraction</b> = GFR ÷ renal plasma flow, normally about 20%.</p>
<h3>Clearance</h3>
<p>Clearance is the volume of plasma completely cleared of a substance per minute: <b>C = (U × V) ÷ P</b> (urine concentration × urine flow ÷ plasma concentration).</p>
<ul><li><b>Inulin</b> is filtered but not reabsorbed or secreted, so its clearance equals GFR exactly (the gold standard, used in research).</li><li><b>Creatinine</b> is used in practice. It's slightly secreted, so it overestimates GFR a little. Labs report an <b>eGFR</b> calculated from blood creatinine, age and sex.</li><li><b>PAH</b> is filtered and almost completely secreted, so its clearance estimates renal plasma flow.</li></ul>
<div class="note">Why ACE inhibitors and NSAIDs together are risky: one widens the efferent, the other narrows the afferent — both lower glomerular pressure and GFR.</div>`,
key:['Normal GFR ≈ 125 mL/min (~180 L/day)','Afferent constriction ↓GFR; efferent constriction ↑GFR','Filtration fraction ≈ 20%','Inulin = true GFR; creatinine ≈ GFR (slight overestimate); PAH ≈ RPF'],
q:[['Angiotensin II constricts the efferent arteriole. Effect on GFR?',['Falls','Rises slightly','No change','Falls to zero'],1,'Narrowing the exit raises glomerular pressure, so GFR rises (while plasma flow falls).'],
['Which substance\'s clearance best estimates renal plasma flow?',['Inulin','Creatinine','PAH','Glucose'],2,'PAH is filtered and nearly fully secreted.'],
['Why does creatinine clearance slightly overestimate GFR?',['Creatinine is reabsorbed','Creatinine is slightly secreted','Creatinine is not filtered','It binds albumin'],1,'Secretion adds extra creatinine to the urine.']],
f:[['Normal GFR','~125 mL/min (~180 L/day)'],['Filtration fraction','GFR ÷ RPF ≈ 20%'],['Clearance formula','(U × V) ÷ P'],['Gold-standard GFR marker','Inulin'],['RPF marker','PAH'],['NSAIDs affect which arteriole','Afferent (constrict)'],['ACE inhibitors affect which arteriole','Efferent (dilate)']]},

{t:'Tubular transport & where diuretics act',m:11,body:`
<p>Diuretics make more urine by blocking sodium reabsorption somewhere along the nephron. Where they act decides what side effects they cause.</p>
<table><tr><th>Site</th><th>Target</th><th>Drug class</th><th>Notes</th></tr>
<tr><td>PCT</td><td>Carbonic anhydrase</td><td>Carbonic anhydrase inhibitors (acetazolamide)</td><td>Lose bicarbonate → mild metabolic acidosis</td></tr>
<tr><td>PCT</td><td>SGLT2</td><td>SGLT2 inhibitors</td><td>Glucose in urine; also used in diabetes, heart failure and CKD</td></tr>
<tr><td>Thick ascending limb</td><td>NKCC2</td><td>Loop diuretics (furosemide)</td><td>Most powerful; lose K⁺, Mg²⁺ <b>and Ca²⁺</b></td></tr>
<tr><td>DCT</td><td>NCC</td><td>Thiazides</td><td>Lose K⁺ but <b>keep Ca²⁺</b>; can raise glucose, uric acid</td></tr>
<tr><td>Collecting duct</td><td>Aldosterone receptor</td><td>Spironolactone, eplerenone</td><td>K⁺-sparing</td></tr>
<tr><td>Collecting duct</td><td>ENaC</td><td>Amiloride</td><td>K⁺-sparing</td></tr>
<tr><td>Whole nephron</td><td>Osmotic</td><td>Mannitol</td><td>Pulls water into tubule</td></tr></table>
<h3>Why many diuretics lower potassium</h3>
<p>Blocking Na⁺ upstream sends more Na⁺ and fluid to the collecting duct. There, Na⁺ gets reabsorbed through ENaC in exchange for K⁺ secretion. Volume loss also raises aldosterone. Net result: <b>hypokalaemia</b> and often metabolic alkalosis with loop and thiazide diuretics.</p>
<h3>Calcium trick</h3>
<p>"<b>Loops lose calcium</b>" — useful in high calcium. Thiazides do the opposite and are sometimes used to reduce calcium kidney stones.</p>
<h3>Glucose threshold</h3>
<p>The PCT can only carry so much glucose. When blood glucose rises above roughly 180–200 mg/dL (≈10–11 mmol/L), glucose spills into urine — one reason uncontrolled diabetes causes thirst and frequent urination.</p>`,
key:['Loop diuretics → NKCC2, lose Ca²⁺','Thiazides → NCC (DCT), keep Ca²⁺','K⁺-sparing: spironolactone, amiloride','Loops/thiazides → hypokalaemia + metabolic alkalosis'],
q:[['A diuretic that RAISES blood calcium acts on…',['NKCC2','NCC in the DCT','ENaC','Carbonic anhydrase'],1,'Thiazides increase calcium reabsorption.'],
['Which diuretic is potassium-sparing?',['Furosemide','Hydrochlorothiazide','Spironolactone','Acetazolamide'],2,'Blocking aldosterone reduces K⁺ secretion.'],
['Acetazolamide typically causes…',['Metabolic alkalosis','Metabolic acidosis','Hypercalcaemia','Hyperkalaemia'],1,'Bicarbonate is lost in urine.']],
f:[['Loop diuretic target','NKCC2 — thick ascending limb'],['Thiazide target','NCC — DCT'],['Diuretic that loses Ca²⁺','Loop'],['Diuretic that keeps Ca²⁺','Thiazide'],['Amiloride blocks','ENaC'],['Glucose spills into urine above','~180–200 mg/dL']]},

{t:'Hormones: RAAS, ADH, EPO & vitamin D',m:11,fig:raas,body:`
<p>The kidney both <b>responds to</b> and <b>makes</b> hormones. The big one for blood pressure is the <b>renin–angiotensin–aldosterone system (RAAS)</b>.</p>
<h3>RAAS step by step</h3>
<ol><li>Renin is released by JG cells when renal perfusion falls, the macula densa senses low NaCl, or sympathetic β1 receptors fire.</li><li>Renin cuts <b>angiotensinogen</b> (from the liver) into angiotensin I.</li><li><b>ACE</b> (mainly in lung capillaries) turns angiotensin I into <b>angiotensin II</b>.</li><li>Angiotensin II raises blood pressure several ways: constricts arterioles, releases <b>aldosterone</b>, triggers <b>ADH</b> and thirst, boosts PCT Na⁺ reabsorption, and constricts the efferent arteriole to protect GFR.</li></ol>
<p>ACE also breaks down bradykinin. That's why ACE inhibitors can cause a <b>dry cough</b> and, rarely, angioedema.</p>
<h3>Aldosterone</h3>
<p>Made in the adrenal cortex (zona glomerulosa). Released by angiotensin II and by <b>high potassium</b>. Acts on the collecting duct: keeps Na⁺ (and water), excretes K⁺ and H⁺.</p>
<h3>ADH (vasopressin)</h3>
<p>Made in the hypothalamus and released from the posterior pituitary. The main trigger is <b>high plasma osmolality</b>; big drops in volume also trigger it. Puts aquaporin-2 into the collecting duct so water is kept and urine becomes concentrated.</p>
<h3>Other kidney hormones</h3>
<ul><li><b>Erythropoietin (EPO)</b> — made by peritubular interstitial cells when oxygen delivery is low. Stimulates red cell production. Low in CKD → anaemia.</li><li><b>Calcitriol</b> — the PCT activates vitamin D with 1α-hydroxylase (stimulated by PTH). Low in CKD → low calcium, high PTH.</li><li><b>ANP/BNP</b> — from the heart when it's stretched. Make the kidney lose sodium; counter RAAS.</li></ul>`,
key:['Renin → Ang I → (ACE) → Ang II','Ang II: vasoconstriction, aldosterone, ADH, efferent constriction','Aldosterone: Na⁺ in, K⁺ & H⁺ out; triggered by high K⁺ too','EPO and active vitamin D fall in CKD'],
q:[['Which enzyme converts angiotensin I to angiotensin II?',['Renin','ACE','1α-hydroxylase','Carbonic anhydrase'],1,'ACE, mostly in the pulmonary capillaries.'],
['Besides angiotensin II, aldosterone release is directly stimulated by…',['Low potassium','High potassium','High calcium','Low glucose'],1,'High K⁺ stimulates the zona glomerulosa.'],
['A dry cough on ACE inhibitors is due to…',['Low aldosterone','Bradykinin build-up','High renin','Low ADH'],1,'ACE normally breaks bradykinin down.'],
['The main trigger for ADH release is…',['Low plasma osmolality','High plasma osmolality','High blood glucose only','Low potassium'],1,'Osmoreceptors in the hypothalamus respond to rising osmolality.']],
f:[['Renin is released by','JG cells'],['ACE is mainly in','Lung capillaries'],['Aldosterone triggers','Angiotensin II, high K⁺'],['Aldosterone effect','Na⁺ kept; K⁺ & H⁺ excreted'],['ADH main trigger','↑ plasma osmolality'],['EPO made by','Peritubular interstitial cells'],['Enzyme that activates vit D in kidney','1α-hydroxylase']]},

{t:'Acid–base made simple',m:13,body:`
<p>Body pH is kept between <b>7.35 and 7.45</b>. The lungs control CO₂ (an acid) in minutes; the kidneys control bicarbonate (a base) over days.</p>
<p><b>CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻</b></p>
<h3>Normal values</h3>
<table><tr><td>pH</td><td>7.35–7.45</td></tr><tr><td>PaCO₂</td><td>35–45 mmHg</td></tr><tr><td>HCO₃⁻</td><td>22–26 mEq/L</td></tr></table>
<h3>Step by step</h3>
<ol><li><b>pH</b>: below 7.35 = acidaemia, above 7.45 = alkalaemia.</li><li><b>Which one explains it?</b> If CO₂ moved in the matching direction (high CO₂ with low pH), it's <b>respiratory</b>. If HCO₃⁻ matches (low HCO₃⁻ with low pH), it's <b>metabolic</b>.</li><li><b>Is it compensated?</b> The other system moves in the same direction to push pH back.</li><li><b>If metabolic acidosis: anion gap</b> = Na⁺ − (Cl⁻ + HCO₃⁻). Normal about 8–12 (labs vary).</li></ol>
<table><tr><th>Disorder</th><th>Primary change</th><th>Compensation</th><th>Common causes</th></tr>
<tr><td>Metabolic acidosis</td><td>↓ HCO₃⁻</td><td>Breathe faster (↓ CO₂)</td><td>DKA, lactic acidosis, kidney failure, diarrhoea</td></tr>
<tr><td>Metabolic alkalosis</td><td>↑ HCO₃⁻</td><td>Breathe slower (↑ CO₂)</td><td>Vomiting, diuretics</td></tr>
<tr><td>Respiratory acidosis</td><td>↑ CO₂</td><td>Kidneys keep HCO₃⁻</td><td>COPD, opioid overdose, weak breathing muscles</td></tr>
<tr><td>Respiratory alkalosis</td><td>↓ CO₂</td><td>Kidneys lose HCO₃⁻</td><td>Anxiety, pain, early PE, high altitude</td></tr></table>
<h3>Anion gap</h3>
<ul><li><b>High gap</b> (extra unmeasured acid): ketoacidosis, lactic acidosis, kidney failure, toxic alcohols (methanol, ethylene glycol), salicylates.</li><li><b>Normal gap</b> (bicarbonate lost, chloride rises): diarrhoea, renal tubular acidosis.</li></ul>
<p><b>Winter's formula</b> checks breathing compensation in metabolic acidosis: expected PaCO₂ = 1.5 × HCO₃⁻ + 8 (± 2). If actual CO₂ is higher, there's also a respiratory acidosis.</p>
<div class="note">Worked example: pH 7.25, PaCO₂ 28, HCO₃⁻ 12, Na⁺ 140, Cl⁻ 100. Acidaemia, low HCO₃⁻ → metabolic acidosis. Gap = 140 − 112 = 28 → high gap. Expected CO₂ = 1.5×12 + 8 = 26 ± 2 → 28 fits, so compensation is appropriate. Think DKA or lactic acidosis.</div>`,
key:['pH 7.35–7.45, CO₂ 35–45, HCO₃⁻ 22–26','Match the direction to find the primary problem','Anion gap = Na⁺ − (Cl⁻ + HCO₃⁻), ~8–12','Vomiting → metabolic alkalosis; diarrhoea → normal-gap acidosis'],
q:[['pH 7.30, PaCO₂ 60, HCO₃⁻ 28. Primary disorder?',['Metabolic acidosis','Respiratory acidosis','Metabolic alkalosis','Respiratory alkalosis'],1,'Low pH with high CO₂ = respiratory acidosis; HCO₃⁻ is rising to compensate.'],
['Na⁺ 138, Cl⁻ 110, HCO₃⁻ 14. Anion gap?',['14','24','8','28'],0,'138 − (110 + 14) = 14, which is mildly high to high depending on the lab range.'],
['Persistent vomiting usually causes…',['Metabolic acidosis','Metabolic alkalosis','Respiratory acidosis','No change'],1,'Losing stomach acid (HCl) leaves extra bicarbonate.'],
['Severe diarrhoea typically causes…',['High anion gap acidosis','Normal anion gap acidosis','Metabolic alkalosis','Respiratory alkalosis'],1,'Bicarbonate is lost in stool, chloride rises — gap stays normal.']],
f:[['Normal pH','7.35–7.45'],['Anion gap formula','Na⁺ − (Cl⁻ + HCO₃⁻)'],['Winter\'s formula','Expected PaCO₂ = 1.5×HCO₃⁻ + 8 ± 2'],['Vomiting → ?','Metabolic alkalosis'],['Diarrhoea → ?','Normal-gap metabolic acidosis'],['Opioid overdose → ?','Respiratory acidosis'],['High-gap acidosis causes','Ketoacidosis, lactate, kidney failure, toxic alcohols, salicylates']]},

{t:'Acute kidney injury & chronic kidney disease',m:12,body:`
<p><b>Acute kidney injury (AKI)</b> is a fast drop in kidney function (rising creatinine and/or falling urine output over hours to days). <b>Chronic kidney disease (CKD)</b> is reduced function or kidney damage lasting <b>more than 3 months</b>.</p>
<h3>AKI: three places it can go wrong</h3>
<table><tr><th>Type</th><th>Problem</th><th>Examples</th><th>Clues</th></tr>
<tr><td>Prerenal</td><td>Not enough blood reaching the kidney</td><td>Dehydration, bleeding, heart failure, sepsis</td><td>BUN:creatinine often &gt;20; urine sodium low; FENa &lt;1%</td></tr>
<tr><td>Intrinsic</td><td>Damage inside the kidney</td><td>Acute tubular necrosis (prolonged low flow, toxins, contrast), glomerulonephritis, interstitial nephritis (drugs)</td><td>ATN: "muddy brown" casts, FENa &gt;2%</td></tr>
<tr><td>Postrenal</td><td>Urine can't get out</td><td>Enlarged prostate, stones, tumours</td><td>Hydronephrosis on ultrasound</td></tr></table>
<p>Dangerous complications of AKI: <b>high potassium</b>, fluid overload, metabolic acidosis, and uraemia (confusion, pericarditis).</p>
<h3>CKD stages (by eGFR, mL/min/1.73m²)</h3>
<table><tr><th>Stage</th><th>eGFR</th></tr><tr><td>G1</td><td>≥ 90 (with signs of damage)</td></tr><tr><td>G2</td><td>60–89</td></tr><tr><td>G3a</td><td>45–59</td></tr><tr><td>G3b</td><td>30–44</td></tr><tr><td>G4</td><td>15–29</td></tr><tr><td>G5</td><td>&lt; 15 (kidney failure)</td></tr></table>
<p>Albumin in the urine (albuminuria) is staged separately and also predicts risk.</p>
<p>The most common causes of CKD are <b>diabetes</b> and <b>high blood pressure</b>.</p>
<h3>What CKD does to the body</h3>
<ul><li><b>Anaemia</b> — not enough EPO.</li><li><b>Bone–mineral disease</b> — low active vitamin D and phosphate retention → low calcium, high PTH.</li><li><b>High potassium</b> and <b>metabolic acidosis</b>.</li><li><b>Hypertension and fluid overload</b>.</li><li>Big increase in cardiovascular risk.</li></ul>`,
key:['AKI: prerenal, intrinsic, postrenal','Prerenal: FENa <1%; ATN: FENa >2%, muddy brown casts','CKD = >3 months; staged by eGFR (G1–G5) and albuminuria','CKD → anaemia, bone disease, high K⁺, acidosis'],
q:[['A dehydrated patient has rising creatinine and FENa 0.4%. Most likely?',['Prerenal AKI','Acute tubular necrosis','Postrenal AKI','Glomerulonephritis'],0,'Kidneys are holding on to sodium because they sense low volume.'],
['"Muddy brown" granular casts suggest…',['Prerenal AKI','Acute tubular necrosis','Nephrotic syndrome','Urinary tract infection'],1,'Dead tubular cells form granular casts.'],
['eGFR 38 for over a year is CKD stage…',['G2','G3a','G3b','G4'],2,'30–44 = G3b.'],
['Why are CKD patients often anaemic?',['Iron overload','Low erythropoietin','Too much vitamin D','High aldosterone'],1,'Damaged kidneys make less EPO.']],
f:[['CKD definition','Reduced function/damage > 3 months'],['Prerenal FENa','< 1%'],['ATN urine finding','Muddy brown granular casts'],['CKD G4 eGFR','15–29'],['CKD G5 eGFR','< 15'],['Top two causes of CKD','Diabetes, hypertension'],['Postrenal AKI example','Enlarged prostate blocking outflow']]}
]});})();
