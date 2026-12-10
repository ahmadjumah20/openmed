(()=>{
const pk=(()=>{let d='',y=0,pts=[];const k=Math.log(2)/1;for(let t=0;t<=8;t+=0.05){const doses=Math.floor(t/1)+1;let c=0;for(let n=0;n<doses;n++){c+=Math.exp(-k*(t-n))}pts.push([t,c])}
d=pts.map(([t,c],i)=>(i?'L':'M')+(50+t*62).toFixed(1)+' '+(250-c*95).toFixed(1)).join('');
return `<svg viewBox="0 0 600 330" role="img" aria-label="Drug level rising with repeated doses until it levels off at steady state after about 4 to 5 half-lives">
<g stroke="var(--line)"><path d="M50 250H560M50 20V250"/></g><path d="M50 ${250-2*95}H560" stroke="#15803d" stroke-dasharray="6 5" stroke-width="2"/>
<path d="${d}" fill="none" stroke="#15803d" stroke-width="3.5" stroke-linejoin="round"/>
<g font-size="12" fill="var(--mut)">${[0,1,2,3,4,5,6,7,8].map(t=>`<text x="${50+t*62}" y="268" text-anchor="middle">${t}</text>`).join('')}<text x="305" y="290" text-anchor="middle">time (in half-lives) · one dose given every half-life</text><text x="40" y="24" text-anchor="end">level</text></g>
<g font-size="12.5" font-weight="500"><text x="62" y="${250-2*95-8}" fill="#15803d">steady state (peak)</text><path d="M298 40V230" stroke="var(--mut)" stroke-dasharray="3 4"/><text x="304" y="50" fill="var(--ink)">~4–5 half-lives: ~94–97% of steady state</text></g>
<text x="300" y="318" text-anchor="middle" font-size="12" fill="var(--mut)">Illustrative only — shape, not a real drug.</text></svg>`})();
const dr=(()=>{const X=l=>60+(l+2)*120,Y=e=>250-e*2;const hill=(ec,em)=>{let s='';for(let l=-2;l<=2.01;l+=0.05){const c=10**l;const e=em*c/(c+ec);s+=(l>-2?'L':'M')+X(l).toFixed(1)+' '+Y(e).toFixed(1)}return s};
return `<svg viewBox="0 0 600 330" role="img" aria-label="Dose–response curves: agonist alone, with a competitive antagonist shifted right, and with a non-competitive antagonist with a lower maximum">
<g stroke="var(--line)"><path d="M60 250H540M60 30V250"/></g><path d="M60 ${Y(100)}H540" stroke="var(--line)" stroke-dasharray="4 4"/>
<path d="${hill(0.1,100)}" fill="none" stroke="#15803d" stroke-width="3.5"/><path d="${hill(1,100)}" fill="none" stroke="#0e7490" stroke-width="3" stroke-dasharray="8 5"/><path d="${hill(0.1,55)}" fill="none" stroke="#c2410c" stroke-width="3" stroke-dasharray="3 4"/>
<g font-size="12" fill="var(--mut)"><text x="300" y="274" text-anchor="middle">dose (log scale) →</text><text x="50" y="${Y(100)+4}" text-anchor="end">max</text><text x="50" y="254" text-anchor="end">0</text></g>
<g font-size="12.5" font-weight="500"><text x="200" y="${Y(100)-10}" fill="#15803d">Agonist alone</text><text x="430" y="${Y(72)}" fill="#0e7490">+ competitive antagonist</text><text x="430" y="${Y(72)+16}" font-weight="400" font-size="12" fill="var(--mut)">shifted right, same max</text><text x="390" y="${Y(40)+8}" fill="#c2410c">+ non-competitive</text><text x="390" y="${Y(40)+24}" font-weight="400" font-size="12" fill="var(--mut)">lower max</text></g>
<text x="300" y="318" text-anchor="middle" font-size="12" fill="var(--mut)">Left-shifted curve = more potent · higher maximum = more efficacious</text></svg>`})();

OM.add({id:'pharm',name:'Pharmacology',n:11,c:'light-dark(#15803d,#86efac)',
icon:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M4.6 13.4a5 5 0 0 1 0-7l1.8-1.8a5 5 0 0 1 7 0L8.5 9.5zM10.6 19.4a5 5 0 0 1-7-7l.6-.6 7 7z" opacity=".7"/><path d="M13.4 4.6a5 5 0 0 1 7 7l-1.8 1.8-7-7zM9.5 8.5l7 7-1.9 1.9a5 5 0 0 1-7-7z"/></svg>',
wave:'M0 26H30Q40 6 50 26H90Q100 6 110 26H150Q160 6 170 26H210Q220 6 230 26H270Q280 6 290 26H330Q340 6 350 26H400',
lessons:[
{t:'Pharmacokinetics: what the body does to a drug',m:13,fig:pk,body:`
<p>Pharmacokinetics follows a drug through four stages: <b>A</b>bsorption, <b>D</b>istribution, <b>M</b>etabolism, <b>E</b>xcretion (ADME).</p>
<h3>Absorption & bioavailability</h3>
<p><b>Bioavailability</b> is the fraction of a dose that reaches the bloodstream unchanged. IV drugs are 100%. Swallowed drugs pass through the gut wall and the liver first (<b>first-pass metabolism</b>), which can destroy much of them — that's why some drugs work only by injection, under the tongue, or as patches.</p>
<h3>Distribution</h3>
<p><b>Volume of distribution (Vd)</b> describes how widely a drug spreads. A small Vd means it stays mostly in blood (often highly protein-bound or very water-soluble); a large Vd means it soaks into tissues like fat (e.g. many fat-soluble drugs).</p>
<h3>Metabolism</h3>
<p>Mainly in the liver. <b>Phase I</b> (often cytochrome P450 enzymes) changes the molecule; <b>Phase II</b> attaches groups (like glucuronide) to make it water-soluble for excretion. Some <b>prodrugs</b> only become active after metabolism.</p>
<h3>Excretion</h3>
<p>Mostly by the kidneys (and bile). In kidney disease, drugs cleared by the kidney can build up — doses often need adjusting.</p>
<h3>Half-life and steady state</h3>
<ul><li><b>Half-life</b> — time for the drug level to fall by half.</li><li>With regular dosing, levels reach <b>steady state after about 4–5 half-lives</b>. Stopping a drug: it's mostly gone after about 4–5 half-lives too.</li><li>A <b>loading dose</b> is used when you can't wait that long to reach the target level.</li></ul>
<h3>First-order vs zero-order</h3>
<p>Most drugs follow <b>first-order</b> elimination: a constant <i>fraction</i> is removed per hour. A few (e.g. <b>alcohol</b>, and phenytoin or aspirin at high levels) follow <b>zero-order</b>: a constant <i>amount</i> per hour, because the enzymes are saturated — so levels can climb dangerously with small dose increases.</p>`,
key:['ADME: absorption, distribution, metabolism, excretion','First-pass metabolism lowers oral bioavailability','Steady state ≈ 4–5 half-lives','Zero-order (alcohol): constant amount removed per hour'],
q:[['Bioavailability of an IV drug is…',['50%','Depends on first pass','100%','0%'],2,'It goes straight into the blood.'],
['Roughly how many half-lives to reach steady state?',['1','2','4–5','10'],2,'About 94–97% of steady state after 4–5 half-lives.'],
['Which follows zero-order elimination?',['Most antibiotics','Alcohol','Paracetamol at normal doses','Insulin'],1,'Alcohol dehydrogenase is saturated at usual levels.'],
['A drug with a very large volume of distribution is mostly…',['In plasma','In tissues','Bound to albumin only','In urine'],1,'It spreads widely into tissues.']],
f:[['ADME','Absorption, Distribution, Metabolism, Excretion'],['Bioavailability','Fraction of dose reaching circulation unchanged'],['First-pass metabolism','Gut wall + liver remove drug before it reaches circulation'],['Steady state reached after','~4–5 half-lives'],['Zero-order example','Alcohol'],['Phase II metabolism','Conjugation (e.g. glucuronidation) → water-soluble'],['Loading dose purpose','Reach target level quickly']]},

{t:'Pharmacodynamics: what a drug does to the body',m:11,fig:dr,body:`
<p>Most drugs act on <b>receptors</b>, enzymes, ion channels or transporters.</p>
<h3>Types of drug action at receptors</h3>
<ul><li><b>Agonist</b> — binds and activates the receptor (e.g. salbutamol at β2).</li><li><b>Partial agonist</b> — activates, but can't produce the full effect even at high doses; can also block a full agonist (e.g. buprenorphine at opioid receptors).</li><li><b>Competitive antagonist</b> — binds the same spot without activating; can be overcome by more agonist. The curve shifts <b>right</b>, same maximum (e.g. naloxone vs opioids).</li><li><b>Non-competitive antagonist</b> — blocks in a way more agonist can't overcome. The <b>maximum effect falls</b>.</li><li><b>Inverse agonist</b> — produces the opposite of the normal effect.</li></ul>
<h3>Potency vs efficacy</h3>
<p><b>Potency</b> = how <i>much</i> drug you need for an effect (curve further left = more potent). <b>Efficacy</b> = the <i>biggest</i> effect a drug can produce (higher plateau). A drug can be very potent but have low efficacy, and the reverse.</p>
<h3>Therapeutic index</h3>
<p>The gap between the dose that helps and the dose that harms. Drugs with a <b>narrow therapeutic index</b> need careful monitoring of blood levels or effects:</p>
<ul><li>Warfarin (INR)</li><li>Digoxin</li><li>Lithium</li><li>Phenytoin</li><li>Aminoglycoside antibiotics (e.g. gentamicin)</li></ul>
<h3>Tolerance and dependence</h3>
<p><b>Tolerance</b> means needing more drug for the same effect (opioids, benzodiazepines, nitrates). <b>Dependence</b> means withdrawal symptoms when stopped — so some drugs must be tapered, not stopped suddenly (e.g. steroids, benzodiazepines, β-blockers).</p>`,
key:['Competitive antagonist: right shift, same max','Non-competitive antagonist: lower max','Potency = dose needed; efficacy = maximum effect','Narrow TI: warfarin, digoxin, lithium, phenytoin, aminoglycosides'],
q:[['A competitive antagonist shifts the dose–response curve…',['Down','Right, same maximum','Left','Up'],1,'More agonist overcomes it.'],
['Efficacy describes…',['How little drug is needed','The maximum possible effect','How fast it works','How long it lasts'],1,'Efficacy = maximal response.'],
['Which drug has a narrow therapeutic index?',['Amoxicillin','Lithium','Paracetamol at normal doses','Omeprazole'],1,'Lithium levels must be monitored.']],
f:[['Agonist','Binds and activates receptor'],['Competitive antagonist effect','Right shift, same max'],['Non-competitive antagonist effect','Lower maximum'],['Potency','Dose needed (EC50)'],['Efficacy','Maximum effect (Emax)'],['Narrow therapeutic index drugs','Warfarin, digoxin, lithium, phenytoin, aminoglycosides']]},

{t:'The autonomic nervous system & its drugs',m:13,body:`
<p>The <b>sympathetic</b> system is "fight or flight"; the <b>parasympathetic</b> system is "rest and digest". Most organs get both.</p>
<h3>Receptors and what they do</h3>
<table><tr><th>Receptor</th><th>Main effects</th><th>Drug example</th></tr>
<tr><td>α1</td><td>Vessels constrict, pupil dilates, bladder neck tightens</td><td>Phenylephrine (agonist); tamsulosin (blocker, for BPH)</td></tr>
<tr><td>α2</td><td>Reduces noradrenaline release (calming effect)</td><td>Clonidine (agonist)</td></tr>
<tr><td>β1</td><td>Heart rate and force ↑; renin release</td><td>β-blockers like bisoprolol (blockers)</td></tr>
<tr><td>β2</td><td>Airways open; vessels in muscle dilate; uterus relaxes; K⁺ moves into cells</td><td>Salbutamol (agonist)</td></tr>
<tr><td>Muscarinic (M)</td><td>Heart slows; airways narrow; more secretions; gut moves; pupil constricts; bladder empties</td><td>Atropine, ipratropium (blockers)</td></tr></table>
<p><b>Adrenaline</b> acts on α and β receptors — which is why it's the key drug in <b>anaphylaxis</b>: it raises blood pressure (α1), opens the airways (β2) and supports the heart (β1).</p>
<p>Non-selective β-blockers can tighten the airways (β2 block) — a caution in asthma.</p>
<h3>Two toxic patterns (toxidromes)</h3>
<table><tr><th>Anticholinergic (too little ACh effect)</th><th>Cholinergic (too much ACh)</th></tr>
<tr><td>Hot, dry skin; flushed; dilated pupils; confusion; urinary retention; fast heart rate. "Hot as a hare, dry as a bone, red as a beet, blind as a bat, mad as a hatter."</td><td>Lots of secretions: salivation, tears, sweating, urination, diarrhoea, vomiting; small pupils; slow heart rate; wheeze. Classic cause: <b>organophosphate</b> pesticides or nerve agents.</td></tr>
<tr><td>Causes: antihistamines, tricyclic antidepressants, atropine, some plants</td><td>Treated with atropine (blocks muscarinic effects) plus a drug to reactivate the enzyme, in hospital</td></tr></table>`,
key:['β1 = heart; β2 = airways; α1 = vessels constrict; M = rest and digest','Adrenaline for anaphylaxis: α1 + β1 + β2','Non-selective β-blockers can worsen asthma','Anticholinergic: hot, dry, dilated pupils; cholinergic: wet, small pupils, slow heart'],
q:[['Salbutamol opens the airways by acting on…',['α1','β1','β2','Muscarinic'],2,'β2 agonist → bronchodilation.'],
['Dry, flushed, hot skin with dilated pupils and confusion suggests…',['Opioid overdose','Anticholinergic toxicity','Cholinergic toxicity','Hypoglycaemia'],1,'Classic anticholinergic toxidrome.'],
['Why is adrenaline used in anaphylaxis?',['Only to raise heart rate','It acts on α and β receptors to raise BP and open airways','It blocks histamine','It is a steroid'],1,'α1 vasoconstriction plus β2 bronchodilation.'],
['Heavy salivation, sweating, small pupils and slow heart after pesticide exposure suggest…',['Anticholinergic poisoning','Organophosphate (cholinergic) poisoning','Sympathomimetic poisoning','Alcohol'],1,'Too much acetylcholine.']],
f:[['β1 effect','↑ heart rate and contractility'],['β2 effect','Bronchodilation'],['α1 effect','Vasoconstriction'],['Muscarinic effects','Slow HR, bronchoconstriction, secretions, miosis'],['Anticholinergic toxidrome','Hot, dry, red, dilated pupils, confused'],['Cholinergic toxidrome cause','Organophosphates'],['Anaphylaxis first-line drug','Adrenaline (IM)']]},

{t:'Antimicrobials: how antibiotics work',m:13,body:`
<p>Antibiotics exploit differences between bacteria and our cells. Grouping them by <b>target</b> makes them much easier to learn.</p>
<table><tr><th>Target</th><th>Classes</th><th>Notes</th></tr>
<tr><td>Cell wall</td><td><b>β-lactams</b> (penicillins, cephalosporins, carbapenems); vancomycin</td><td>Bactericidal. Allergy to penicillin is the most commonly reported drug allergy</td></tr>
<tr><td>Protein synthesis — 30S</td><td>Aminoglycosides (gentamicin), tetracyclines (doxycycline)</td><td>Aminoglycosides can damage kidneys and hearing; tetracyclines stain developing teeth</td></tr>
<tr><td>Protein synthesis — 50S</td><td>Macrolides (azithromycin, clarithromycin), clindamycin, linezolid</td><td>Macrolides can prolong QT; clindamycin strongly linked to C. difficile</td></tr>
<tr><td>DNA</td><td>Fluoroquinolones (ciprofloxacin) — block DNA gyrase; metronidazole</td><td>Quinolones: tendon damage, QT; metronidazole: anaerobes, avoid alcohol</td></tr>
<tr><td>Folate synthesis</td><td>Trimethoprim, sulfonamides</td><td>Often combined (co-trimoxazole)</td></tr></table>
<h3>Bactericidal vs bacteriostatic</h3>
<p>Bactericidal drugs kill bacteria (β-lactams, aminoglycosides, quinolones). Bacteriostatic drugs stop them growing so the immune system can clear them (tetracyclines, macrolides at usual levels). In serious infections in weak immune systems, killing drugs are often preferred.</p>
<h3>Resistance</h3>
<ul><li><b>MRSA</b> — Staph aureus resistant to most β-lactams (altered penicillin-binding protein).</li><li><b>ESBL</b> organisms — make enzymes that destroy many penicillins and cephalosporins.</li><li><b>β-lactamase inhibitors</b> (like clavulanic acid) protect some β-lactams.</li></ul>
<h3>Clostridioides difficile</h3>
<p>Broad-spectrum antibiotics wipe out normal gut bacteria, letting C. difficile overgrow → watery diarrhoea, sometimes severe colitis. Classic culprits include clindamycin, cephalosporins, quinolones and co-amoxiclav.</p>
<h3>Antibiotic stewardship</h3>
<p>Take cultures before starting when possible, use the narrowest effective drug, review at 48–72 hours, and stop when no longer needed. Antibiotics don't treat viral infections like colds.</p>`,
key:['Cell wall: β-lactams, vancomycin','30S: aminoglycosides, tetracyclines; 50S: macrolides, clindamycin, linezolid','Quinolones: DNA gyrase; tendon damage','Broad-spectrum antibiotics → C. difficile'],
q:[['β-lactam antibiotics act on…',['Ribosomes','The cell wall','DNA gyrase','Folate synthesis'],1,'They block cell wall cross-linking.'],
['Which class can cause tendon rupture?',['Macrolides','Fluoroquinolones','Penicillins','Tetracyclines'],1,'Especially in older adults and with steroids.'],
['Gentamicin\'s main toxicities are…',['Liver and skin','Kidney and hearing','Heart and lung','Bone marrow only'],1,'Nephrotoxicity and ototoxicity.'],
['Severe watery diarrhoea after clindamycin suggests…',['Lactose intolerance','C. difficile infection','Coeliac disease','IBS'],1,'Classic antibiotic-associated C. difficile.']],
f:[['β-lactams target','Cell wall'],['Aminoglycoside toxicity','Kidney + ear'],['Fluoroquinolone target','DNA gyrase'],['Fluoroquinolone side effect','Tendon damage, QT prolongation'],['Tetracycline caution','Stains developing teeth'],['MRSA','S. aureus resistant to most β-lactams'],['Classic C. difficile culprit','Clindamycin (and other broad-spectrum)']]},

{t:'Drug safety, interactions & overdose',m:13,body:`
<h3>Adverse drug reactions</h3>
<ul><li><b>Type A (augmented)</b> — predictable from the drug's action, dose-related, common (e.g. bleeding on anticoagulants, low glucose on insulin).</li><li><b>Type B (bizarre)</b> — unpredictable, not dose-related, often immune (e.g. anaphylaxis, severe skin reactions).</li></ul>
<p>A <b>side effect</b> (e.g. nausea) is not the same as an <b>allergy</b> (hives, swelling, anaphylaxis). Recording this correctly matters, because a false "penicillin allergy" leads to worse antibiotic choices.</p>
<h3>Cytochrome P450 interactions</h3>
<table><tr><th>Inducers → <b>lower</b> other drug levels</th><th>Inhibitors → <b>raise</b> other drug levels</th></tr>
<tr><td>Rifampicin, carbamazepine, phenytoin, St John's wort, long-term alcohol</td><td>Clarithromycin/erythromycin, azole antifungals, grapefruit juice, some HIV drugs</td></tr></table>
<p>Example: starting <b>rifampicin</b> in someone on warfarin or the contraceptive pill can make those drugs fail. Starting <b>clarithromycin</b> can push other drugs to toxic levels.</p>
<h3>Special groups</h3>
<ul><li><b>Pregnancy</b> — some drugs harm the fetus (teratogens), e.g. warfarin, valproate, isotretinoin, ACE inhibitors.</li><li><b>Older adults</b> — more sensitive to sedatives and anticholinergics (falls, confusion); many take multiple drugs (polypharmacy).</li><li><b>Kidney or liver disease</b> — drugs can accumulate.</li></ul>
<h3>Overdoses to recognise</h3>
<table><tr><th>Drug</th><th>Clues</th><th>Specific treatment</th></tr>
<tr><td>Paracetamol (acetaminophen)</td><td>Often <b>no early symptoms</b>; liver damage appears 1–3 days later</td><td><b>N-acetylcysteine</b></td></tr>
<tr><td>Opioids</td><td><b>Pinpoint pupils</b>, slow breathing, drowsiness</td><td><b>Naloxone</b></td></tr>
<tr><td>Benzodiazepines</td><td>Sedation, usually with normal-ish breathing unless mixed with other drugs</td><td>Mainly supportive care</td></tr>
<tr><td>Tricyclic antidepressants</td><td>Anticholinergic signs, seizures, wide QRS on ECG</td><td>Sodium bicarbonate (in hospital)</td></tr>
<tr><td>Salicylate (aspirin)</td><td>Ringing ears, fast breathing; mixed respiratory alkalosis + metabolic acidosis</td><td>Supportive; bicarbonate; dialysis if severe</td></tr></table>
<div class="note">Any suspected overdose needs urgent medical care and the local poison centre, even if the person seems well — paracetamol is the classic example of "looks fine now, very sick later".</div>`,
key:['Type A = predictable, dose-related; Type B = unpredictable','CYP inducers (rifampicin) lower levels; inhibitors (clarithromycin) raise them','Paracetamol overdose: silent early, N-acetylcysteine','Opioids: pinpoint pupils, slow breathing, naloxone'],
q:[['Starting rifampicin in a woman on the combined pill may…',['Increase pill effect','Make the pill less effective','Have no effect','Cause bleeding only'],1,'Rifampicin induces enzymes that clear the hormones.'],
['Which is a CYP450 inhibitor?',['Rifampicin','Carbamazepine','Clarithromycin','St John\'s wort'],2,'Macrolides like clarithromycin inhibit CYP3A4.'],
['Pinpoint pupils and slow breathing suggest overdose of…',['Paracetamol','An opioid','A tricyclic','Aspirin'],1,'Naloxone reverses it.'],
['The antidote for paracetamol overdose is…',['Naloxone','Flumazenil','N-acetylcysteine','Atropine'],2,'It replenishes glutathione to protect the liver.']],
f:[['Type A ADR','Predictable, dose-related'],['Type B ADR','Unpredictable, often immune'],['CYP inducers','Rifampicin, carbamazepine, phenytoin, St John\'s wort'],['CYP inhibitors','Clarithromycin, azoles, grapefruit juice'],['Paracetamol antidote','N-acetylcysteine'],['Opioid antidote','Naloxone'],['TCA overdose ECG','Wide QRS']]}
]});})();
