(()=>{const {lab}=OM;
const pit=`<svg viewBox="-90 0 700 440" role="img" aria-label="Hypothalamus and pituitary with the hormones each part releases and their target glands">
<defs><radialGradient id="ebr" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#f6d6cf"/><stop offset="1" stop-color="#d9a79c"/></radialGradient><radialGradient id="epa" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#9fd8e6"/><stop offset="1" stop-color="#3d93ab"/></radialGradient><radialGradient id="epp" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#e6d4f2"/><stop offset="1" stop-color="#a083c4"/></radialGradient></defs>
<path d="M40 150C40 60 140 10 260 10S470 60 470 150C470 190 440 210 400 214H120C80 212 40 194 40 150Z" fill="url(#ebr)" stroke="#a2655a" stroke-width="3"/>
<g fill="none" stroke="#b98377" stroke-width="2.5" opacity=".7"><path d="M90 110C120 80 150 120 180 90S240 70 260 100 320 80 350 100 410 90 430 120"/><path d="M80 160C120 140 150 170 190 150S260 140 290 160 360 150 400 170"/></g>
<ellipse cx="250" cy="196" rx="64" ry="26" fill="#e3a28a" stroke="#a2655a" stroke-width="2.5"/>
<path d="M240 220C242 238 244 252 246 266M262 220C262 238 262 252 262 266" stroke="#a2655a" stroke-width="3"/><path d="M240 220L246 266H262L262 220Z" fill="#e3a28a"/>
<g stroke="#a6822a" stroke-width="5" stroke-linecap="round"><path d="M184 220L212 236M184 236L212 220"/></g><ellipse cx="232" cy="290" rx="34" ry="28" fill="url(#epa)" stroke="#1f6476" stroke-width="2.5"/><ellipse cx="284" cy="290" rx="24" ry="24" fill="url(#epp)" stroke="#6b4c94" stroke-width="2.5"/>
<g fill="none" stroke="#6b4c94" stroke-width="2" stroke-dasharray="4 3"><path d="M268 206C276 236 280 258 284 274"/></g>
<g fill="none" stroke="#c2392f" stroke-width="2.5"><path d="M236 214C230 236 232 252 232 266"/></g>
<g font-weight="500" font-size="12" fill="#fff" text-anchor="middle"><text x="232" y="294">Ant.</text><text x="284" y="294">Post.</text></g>
<g stroke="var(--line)" stroke-width="1.5"><path d="M-80 340H600"/></g>
<g font-size="12.5"><text x="-80" y="366" font-weight="500" fill="#0e7490">Anterior pituitary (own cells)</text><text x="-80" y="386" fill="var(--ink)">GH · prolactin · ACTH · TSH · LH · FSH</text><text x="-80" y="406" fill="var(--mut)">controlled by hypothalamic releasing hormones</text><text x="-80" y="424" fill="var(--mut)">carried in portal blood vessels</text>
<text x="600" y="366" text-anchor="end" font-weight="500" fill="#6b4c94">Posterior pituitary (nerve endings)</text><text x="600" y="386" text-anchor="end" fill="var(--ink)">ADH · oxytocin</text><text x="600" y="406" text-anchor="end" fill="var(--mut)">made in hypothalamus, stored here</text></g>
<g>${lab(-82,40,'Brain',120,80)}${lab(-82,200,'Hypothalamus',200,196)}${lab(-82,260,'Hypophyseal portal vessels',234,240)}${lab(602,200,'Pituitary stalk',258,240,'end')}${lab(-82,310,'Optic chiasm',198,228)}${lab(602,290,'Nerve axons',276,240,'end')}</g></svg>`;
const thy=`<svg viewBox="-90 0 700 400" role="img" aria-label="Front view of the thyroid gland on the trachea, with the parathyroid glands behind it">
<defs><radialGradient id="eth" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#f0a19a"/><stop offset="1" stop-color="#b54a42"/></radialGradient></defs>
<rect x="232" y="10" width="56" height="390" rx="20" fill="#efe4d6" stroke="#b9a68c" stroke-width="2"/><g stroke="#cbb99f" stroke-width="3">${[150,180,210,240,270,300,330,360].map(y=>`<path d="M236 ${y}h48"/>`).join('')}</g>
<path d="M214 30L306 30L292 110L228 110Z" fill="#e9d8bf" stroke="#b9a68c" stroke-width="2"/><path d="M250 50L260 90L270 50" fill="none" stroke="#b9a68c" stroke-width="2"/>

<path d="M240 200C226 150 190 140 172 160C150 186 154 250 180 274C204 296 236 280 246 252Z" fill="url(#eth)" stroke="#7e2b25" stroke-width="2.5"/>
<path d="M280 200C294 150 330 140 348 160C370 186 366 250 340 274C316 296 284 280 274 252Z" fill="url(#eth)" stroke="#7e2b25" stroke-width="2.5"/>
<path d="M236 230H284V258H236Z" fill="url(#eth)" stroke="#7e2b25" stroke-width="2"/>
<path d="M190 180C200 170 214 170 222 182" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="5" stroke-linecap="round"/>
<g fill="#f2c94c" stroke="#8a6d00" stroke-width="1.5" stroke-dasharray="3 2">${[[176,190],[180,262],[344,190],[340,262]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="11" ry="8"/>`).join('')}</g>
<g>${lab(-82,40,'Thyroid cartilage (larynx)',224,60)}${lab(-82,180,'Right lobe',186,210)}${lab(-82,300,'Parathyroid glands',178,264)}<text x="-82" y="318" font-size="12" fill="var(--mut)">behind the thyroid · make PTH</text>${lab(-82,380,'Trachea',240,372)}${lab(602,240,'Isthmus',282,244,'end')}${lab(602,300,'Left lobe',340,240,'end')}<text x="602" y="360" text-anchor="end" font-size="12" fill="var(--mut)">Follicular cells → T4/T3 · C cells → calcitonin</text></g></svg>`;

OM.add({id:'endo',name:'Endocrine',n:6,c:'light-dark(#0e7490,#67e8f9)',
icon:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M11 4h2v6c1-2 3-3.5 5-3.5 2.5 0 3 3 2 6s-3.5 5-6 4c-1.2-.5-2-1.4-2-2.5h-0c0 1.1-.8 2-2 2.5-2.5 1-5-1-6-4s-.5-6 2-6c2 0 4 1.5 5 3.5z"/></svg>',
wave:'M0 26C40 26 40 8 80 8S120 26 160 26 200 8 240 8 280 26 320 26 360 8 400 8',
lessons:[
{t:'Hormones & the hypothalamic–pituitary axis',m:12,fig:pit,body:`
<p>Hormones are chemical messengers carried in blood. <b>Peptide hormones</b> (insulin, ADH) can't cross membranes, so they bind surface receptors. <b>Steroid and thyroid hormones</b> enter the cell and act on receptors that switch genes on and off — slower but longer-lasting.</p>
<p>Most axes run on <b>negative feedback</b>: the final hormone switches off the hormones above it. That's how you work out where a problem is — e.g. low cortisol with high ACTH means the adrenal is failing; low cortisol with low ACTH points to the pituitary.</p>
<h3>Anterior pituitary</h3>
<table><tr><th>Hypothalamus releases</th><th>Pituitary releases</th><th>Target</th></tr>
<tr><td>GHRH (+), somatostatin (−)</td><td>Growth hormone</td><td>Liver → IGF-1, growth</td></tr>
<tr><td><b>Dopamine (−)</b></td><td>Prolactin</td><td>Breast milk</td></tr>
<tr><td>CRH</td><td>ACTH</td><td>Adrenal cortex → cortisol</td></tr>
<tr><td>TRH</td><td>TSH</td><td>Thyroid → T4/T3</td></tr>
<tr><td>GnRH</td><td>LH, FSH</td><td>Ovaries / testes</td></tr></table>
<p>Prolactin is unusual: it's mainly <b>held back</b> by dopamine. Anything that cuts dopamine's path (stalk damage, antipsychotic drugs) raises prolactin.</p>
<h3>Posterior pituitary</h3>
<p><b>ADH</b> and <b>oxytocin</b> are made in the hypothalamus and travel down nerve axons to be released from the posterior pituitary.</p>
<h3>Common problems</h3>
<ul><li><b>Prolactinoma</b> — the most common functioning pituitary tumour: missed periods and milk discharge in women, low libido and erectile problems in men.</li><li><b>Big pituitary tumours</b> press on the optic chiasm above → <b>bitemporal hemianopia</b> (loss of the outer halves of both visual fields).</li><li><b>Acromegaly</b> — GH excess in adults: growing hands, feet, jaw; screened with IGF-1.</li><li><b>Diabetes insipidus</b> — not enough ADH (or kidneys ignore it): lots of dilute urine and thirst.</li><li><b>SIADH</b> — too much ADH: water retention and <b>low sodium</b>.</li></ul>`,
key:['Peptides → surface receptors; steroids/thyroid → nuclear receptors','Negative feedback localises the problem','Dopamine inhibits prolactin','Pituitary tumour → bitemporal hemianopia'],
q:[['Low cortisol with HIGH ACTH suggests the problem is in the…',['Hypothalamus','Pituitary','Adrenal gland','Kidney'],2,'The pituitary is trying hard but the adrenal can\'t respond — primary adrenal failure.'],
['Which hypothalamic signal mainly INHIBITS prolactin?',['TRH','Dopamine','GnRH','CRH'],1,'Dopamine is the main brake on prolactin.'],
['A pituitary tumour pressing on the optic chiasm classically causes…',['Total blindness in one eye','Bitemporal hemianopia','Homonymous hemianopia','Central scotoma'],1,'The crossing nasal fibres (serving outer fields) are hit.'],
['Too much ADH typically causes…',['High sodium','Low sodium','High potassium','High glucose'],1,'Water is retained, diluting sodium (SIADH).']],
f:[['Prolactin inhibited by','Dopamine'],['Posterior pituitary hormones','ADH, oxytocin'],['GH acts mainly via','IGF-1 from the liver'],['Pituitary tumour visual defect','Bitemporal hemianopia'],['Most common functioning pituitary tumour','Prolactinoma'],['SIADH sodium','Low (hyponatraemia)'],['Diabetes insipidus','Lots of dilute urine — no ADH effect']]},

{t:'The thyroid',m:12,fig:thy,body:`
<p>Thyroid follicular cells use <b>iodine</b> to make <b>T4</b> (mostly) and some <b>T3</b>. T4 is converted to the more active T3 in tissues. Thyroid hormone sets metabolic rate, heat production, heart rate and is vital for brain development in babies.</p>
<p>The hypothalamus releases TRH → pituitary releases <b>TSH</b> → thyroid releases T4/T3, which feed back to switch TSH off. <b>TSH is the best single screening test</b>.</p>
<h3>Reading thyroid tests</h3>
<table><tr><th>TSH</th><th>Free T4</th><th>Meaning</th></tr>
<tr><td>High</td><td>Low</td><td>Primary hypothyroidism</td></tr>
<tr><td>High</td><td>Normal</td><td>Subclinical hypothyroidism</td></tr>
<tr><td>Low</td><td>High</td><td>Primary hyperthyroidism</td></tr>
<tr><td>Low</td><td>Low</td><td>Central (pituitary/hypothalamic) hypothyroidism</td></tr></table>
<h3>Hypothyroidism</h3>
<p>Tiredness, weight gain, feeling cold, constipation, dry skin, slow heart rate, heavy periods, low mood. Worldwide the main cause is <b>iodine deficiency</b>; where diet has enough iodine, it's <b>Hashimoto thyroiditis</b> (autoimmune, anti-TPO antibodies).</p>
<h3>Hyperthyroidism</h3>
<p>Weight loss despite eating, heat intolerance, sweating, tremor, palpitations, anxiety, frequent stools. It can trigger atrial fibrillation.</p>
<ul><li><b>Graves disease</b> — the most common cause. Antibodies <b>stimulate the TSH receptor</b>. Unique features: bulging eyes (exophthalmos) and thickened skin on the shins.</li><li><b>Toxic multinodular goitre</b> and <b>toxic adenoma</b> — nodules that work on their own.</li><li><b>Thyroiditis</b> — leakage of stored hormone, often followed by a hypothyroid phase.</li></ul>
<p><b>Thyroid storm</b> is a life-threatening surge (fever, very fast heart rate, confusion) needing emergency care.</p>
<h3>Thyroid nodules and cancer</h3>
<p>Nodules are common and mostly benign. <b>Papillary carcinoma</b> is the most common thyroid cancer and usually has an excellent outlook. <b>Medullary carcinoma</b> comes from C cells (which make calcitonin).</p>`,
key:['TSH is the best first test','High TSH + low T4 = primary hypothyroidism','Hashimoto (anti-TPO) vs Graves (TSH-receptor stimulating antibodies)','Papillary = most common thyroid cancer'],
q:[['TSH high, free T4 low. Diagnosis?',['Primary hyperthyroidism','Primary hypothyroidism','Central hypothyroidism','Normal'],1,'The thyroid is failing and the pituitary is shouting louder.'],
['Exophthalmos with hyperthyroidism points to…',['Hashimoto thyroiditis','Graves disease','Toxic adenoma','Iodine deficiency'],1,'Eye disease is specific to Graves.'],
['Graves disease antibodies act by…',['Destroying thyroid cells','Stimulating the TSH receptor','Blocking iodine uptake','Binding T4 in blood'],1,'They mimic TSH and switch the gland on.'],
['The most common thyroid cancer is…',['Medullary','Anaplastic','Papillary','Follicular'],2,'Papillary carcinoma is most common.']],
f:[['Best thyroid screening test','TSH'],['Primary hypothyroid labs','↑ TSH, ↓ T4'],['Hashimoto antibody','Anti-TPO'],['Graves mechanism','TSH-receptor stimulating antibodies'],['Graves-only signs','Exophthalmos, pretibial myxoedema'],['Commonest thyroid cancer','Papillary'],['C cells make','Calcitonin']]},

{t:'The adrenal glands',m:12,body:`
<p>Each adrenal has an outer <b>cortex</b> (steroid hormones) and an inner <b>medulla</b> (adrenaline).</p>
<table><tr><th>Layer</th><th>Hormone</th><th>Controlled by</th></tr>
<tr><td>Zona glomerulosa</td><td>Aldosterone ("salt")</td><td>Angiotensin II, potassium</td></tr>
<tr><td>Zona fasciculata</td><td>Cortisol ("sugar")</td><td>ACTH</td></tr>
<tr><td>Zona reticularis</td><td>Androgens ("sex")</td><td>ACTH</td></tr>
<tr><td>Medulla</td><td>Adrenaline, noradrenaline</td><td>Sympathetic nerves</td></tr></table>
<p>Memory trick: <b>G-F-R</b> from outside in = salt, sugar, sex.</p>
<h3>Cortisol</h3>
<p>The stress hormone: raises blood glucose, breaks down protein and fat, suppresses inflammation and the immune system, and helps maintain blood pressure. It peaks in the early morning.</p>
<h3>Cushing syndrome (too much cortisol)</h3>
<p>Central weight gain, round face, fat pad on the upper back, purple stretch marks, thin skin and easy bruising, muscle weakness, high blood pressure and glucose, osteoporosis.</p>
<ul><li>Most common cause: <b>steroid medication</b>.</li><li><b>Cushing disease</b> specifically means a pituitary tumour making ACTH.</li><li>Others: adrenal tumour, ACTH from a lung tumour.</li></ul>
<h3>Addison disease (primary adrenal insufficiency)</h3>
<p>The adrenal cortex fails — usually autoimmune in high-income countries; TB is a cause worldwide. Low cortisol and aldosterone: tiredness, weight loss, low blood pressure, <b>low sodium, high potassium</b>, and <b>darker skin</b> (high ACTH comes with more melanocyte-stimulating fragments). An <b>adrenal crisis</b> (shock) is an emergency.</p>
<h3>Conn syndrome (primary hyperaldosteronism)</h3>
<p>High aldosterone with <b>low renin</b>: hypertension, often low potassium. A common, under-tested cause of high blood pressure.</p>
<h3>Phaeochromocytoma</h3>
<p>A medulla tumour making catecholamines: episodes of <b>headache, sweating and palpitations</b> with high blood pressure. Tested with plasma or urine <b>metanephrines</b>.</p>`,
key:['Cortex G-F-R: aldosterone, cortisol, androgens','Commonest cause of Cushing syndrome = steroid medication','Addison: low Na⁺, high K⁺, hyperpigmentation','Conn: high aldosterone, low renin; phaeo: metanephrines'],
q:[['The zona fasciculata mainly makes…',['Aldosterone','Cortisol','Adrenaline','Androgens'],1,'Fasciculata = sugar = cortisol.'],
['Hyperpigmentation, low sodium and high potassium suggest…',['Cushing syndrome','Addison disease','Conn syndrome','Phaeochromocytoma'],1,'Primary adrenal failure with high ACTH.'],
['Episodic headache, sweating and palpitations with hypertension — best test?',['Cortisol','Plasma metanephrines','Renin','TSH'],1,'Screens for phaeochromocytoma.'],
['Hypertension, low potassium and LOW renin suggest…',['Renal artery stenosis','Primary hyperaldosteronism','Addison disease','SIADH'],1,'Autonomous aldosterone suppresses renin.']],
f:[['Adrenal cortex layers (out → in)','Glomerulosa, fasciculata, reticularis'],['Zona glomerulosa makes','Aldosterone'],['Most common cause of Cushing syndrome','Exogenous steroids'],['Cushing disease','Pituitary ACTH-secreting adenoma'],['Addison electrolytes','↓ Na⁺, ↑ K⁺'],['Phaeochromocytoma test','Metanephrines'],['Conn syndrome','↑ aldosterone, ↓ renin']]},

{t:'Diabetes mellitus',m:14,body:`
<p><b>Insulin</b> (from pancreatic β-cells) is the "fed" hormone: it moves glucose into muscle and fat, builds glycogen, fat and protein, and stops the liver making glucose and ketones. <b>Glucagon</b> does the opposite.</p>
<h3>Types</h3>
<table><tr><th></th><th>Type 1</th><th>Type 2</th></tr>
<tr><td>Cause</td><td>Autoimmune destruction of β-cells → no insulin</td><td>Insulin resistance + gradually failing β-cells</td></tr>
<tr><td>Typical patient</td><td>Often young, often thin</td><td>Usually adults; strong link to obesity, family history, inactivity</td></tr>
<tr><td>Treatment</td><td>Always needs insulin</td><td>Lifestyle, then oral or injectable medicines, sometimes insulin</td></tr>
<tr><td>Acute crisis</td><td>DKA</td><td>HHS (DKA can occur too)</td></tr></table>
<h3>Diagnosis (ADA criteria)</h3>
<ul><li>Fasting glucose <b>≥ 126 mg/dL</b> (7.0 mmol/L)</li><li>2-hour glucose on oral glucose tolerance test <b>≥ 200 mg/dL</b> (11.1 mmol/L)</li><li>HbA1c <b>≥ 6.5%</b> (48 mmol/mol)</li><li>Random glucose ≥ 200 mg/dL <b>with</b> classic symptoms</li></ul>
<p>Without symptoms, an abnormal result is confirmed by repeat testing. HbA1c 5.7–6.4% is the prediabetes range.</p>
<p>Classic symptoms: <b>polyuria</b> (glucose drags water into urine), <b>thirst</b>, weight loss, tiredness, blurred vision.</p>
<h3>Emergencies</h3>
<ul><li><b>Diabetic ketoacidosis (DKA)</b> — no insulin → fat breakdown → ketones → <b>high anion gap acidosis</b>. Vomiting, abdominal pain, deep fast breathing, dehydration. Body potassium is depleted even if the first blood level looks normal or high.</li><li><b>Hyperosmolar hyperglycaemic state (HHS)</b> — usually older type 2 patients: very high glucose and severe dehydration, confusion, little or no ketones.</li><li><b>Hypoglycaemia</b> — shaking, sweating, hunger, confusion, seizures. Usually from insulin or sulfonylureas. Needs fast-acting glucose.</li></ul>
<h3>Long-term complications</h3>
<p><b>Microvascular</b>: retinopathy (blindness), nephropathy (a top cause of kidney failure), neuropathy (numb feet → ulcers). <b>Macrovascular</b>: heart attack, stroke, peripheral artery disease.</p>`,
key:['Type 1 = no insulin (autoimmune); type 2 = resistance + β-cell decline','Diagnosis: FPG ≥126, OGTT ≥200, HbA1c ≥6.5%','DKA = ketones + high-gap acidosis; HHS = very high glucose, no ketosis','Micro: eyes, kidneys, nerves; macro: heart, brain, legs'],
q:[['Which HbA1c meets the diagnostic threshold for diabetes?',['5.7%','6.0%','6.5%','5.5%'],2,'≥ 6.5% (48 mmol/mol).'],
['DKA causes which acid–base disorder?',['Respiratory alkalosis','High anion gap metabolic acidosis','Normal gap acidosis','Metabolic alkalosis'],1,'Ketoacids add unmeasured anions.'],
['An elderly type 2 patient with glucose 900 mg/dL, confusion and no ketones most likely has…',['DKA','HHS','Hypoglycaemia','Addison crisis'],1,'Severe hyperglycaemia and dehydration without ketosis.'],
['Which is a MICROvascular complication?',['Stroke','Myocardial infarction','Retinopathy','Peripheral artery disease'],2,'Eyes, kidneys and nerves are microvascular.']],
f:[['Fasting glucose diagnostic','≥ 126 mg/dL (7.0 mmol/L)'],['HbA1c diagnostic','≥ 6.5%'],['Prediabetes HbA1c','5.7–6.4%'],['2-h OGTT diagnostic','≥ 200 mg/dL (11.1 mmol/L)'],['Type 1 cause','Autoimmune β-cell destruction'],['DKA hallmark','Ketones + high-gap acidosis'],['Microvascular complications','Retinopathy, nephropathy, neuropathy']]},

{t:'Calcium, PTH & vitamin D',m:11,body:`
<p>Blood calcium is kept in a tight range because nerves, muscles and the heart depend on it.</p>
<h3>The three controllers</h3>
<ul><li><b>Parathyroid hormone (PTH)</b> — released when calcium falls. Raises calcium by: releasing it from bone, keeping it in the kidney (DCT), making the kidney <b>lose phosphate</b>, and activating vitamin D.</li><li><b>Vitamin D (calcitriol)</b> — skin makes it with sunlight; liver then kidney activate it. Increases gut absorption of calcium <b>and</b> phosphate.</li><li><b>Calcitonin</b> — from thyroid C cells, lowers calcium; a minor role in adults.</li></ul>
<h3>High calcium (hypercalcaemia)</h3>
<p>"<b>Bones, stones, groans and moans</b>": bone pain, kidney stones, abdominal pain/constipation, and confusion or low mood. Also thirst and polyuria, and a short QT on ECG.</p>
<p>Two causes explain most cases: <b>primary hyperparathyroidism</b> (usually a single parathyroid adenoma; common in outpatients) and <b>cancer</b> (common in hospital patients).</p>
<h3>Low calcium (hypocalcaemia)</h3>
<p>Tingling around the mouth and fingers, muscle cramps, <b>tetany</b>, seizures, prolonged QT. Two bedside signs: <b>Chvostek</b> (tapping the facial nerve twitches the face) and <b>Trousseau</b> (a blood-pressure cuff causes hand spasm).</p>
<p>Causes: damage to the parathyroids during thyroid surgery, vitamin D deficiency, CKD, low magnesium.</p>
<h3>Lab patterns</h3>
<table><tr><th>Condition</th><th>Calcium</th><th>Phosphate</th><th>PTH</th></tr>
<tr><td>Primary hyperparathyroidism</td><td>↑</td><td>↓</td><td>↑</td></tr>
<tr><td>Hypoparathyroidism</td><td>↓</td><td>↑</td><td>↓</td></tr>
<tr><td>Vitamin D deficiency</td><td>↓ or normal</td><td>↓</td><td>↑ (secondary)</td></tr>
<tr><td>CKD</td><td>↓</td><td>↑</td><td>↑ (secondary)</td></tr>
<tr><td>Cancer-related</td><td>↑</td><td>varies</td><td>↓ (suppressed)</td></tr></table>`,
key:['PTH: ↑ Ca²⁺, ↓ phosphate, activates vitamin D','Vitamin D: ↑ gut absorption of Ca²⁺ and phosphate','Hypercalcaemia: stones, bones, groans, moans; usually hyperparathyroidism or cancer','Hypocalcaemia: tetany, Chvostek, Trousseau, long QT'],
q:[['High calcium, low phosphate, high PTH suggests…',['Primary hyperparathyroidism','Hypoparathyroidism','Vitamin D deficiency','CKD'],0,'Classic pattern of a parathyroid adenoma.'],
['Hand spasm when a BP cuff is inflated is…',['Chvostek sign','Trousseau sign','Murphy sign','Kernig sign'],1,'Trousseau sign of hypocalcaemia.'],
['PTH makes the kidney…',['Keep phosphate','Lose phosphate','Lose calcium','Stop making vitamin D'],1,'PTH increases phosphate excretion.'],
['Most common cause of hypercalcaemia in hospital inpatients?',['Hyperparathyroidism','Malignancy','Vitamin D overdose','Thiazides'],1,'Cancer dominates in hospital; hyperparathyroidism in outpatients.']],
f:[['PTH effect on phosphate','Lowers it (urine loss)'],['Vitamin D effect','↑ gut Ca²⁺ and phosphate absorption'],['Hypercalcaemia mnemonic','Bones, stones, groans, moans'],['Top two hypercalcaemia causes','Primary hyperparathyroidism, malignancy'],['Chvostek sign','Facial twitch on tapping — low Ca²⁺'],['Hypocalcaemia ECG','Prolonged QT'],['CKD bone labs','↓ Ca²⁺, ↑ phosphate, ↑ PTH']]}
]});})();
