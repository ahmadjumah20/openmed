(()=>{const {lab}=OM;
const cell=`<svg viewBox="-90 0 700 400" role="img" aria-label="Animal cell with nucleus, endoplasmic reticulum, Golgi, mitochondria and lysosomes">
<defs><radialGradient id="fcy" cx=".42" cy=".38" r=".75"><stop offset="0" stop-color="#e9faf7"/><stop offset="1" stop-color="#a8e3d9"/></radialGradient><radialGradient id="fnu" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#c9b8f0"/><stop offset="1" stop-color="#7d62c4"/></radialGradient><linearGradient id="fmi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7b267"/><stop offset="1" stop-color="#d9731f"/></linearGradient></defs>
<ellipse cx="260" cy="200" rx="250" ry="180" fill="url(#fcy)" stroke="#0f766e" stroke-width="6"/><ellipse cx="260" cy="200" rx="243" ry="173" fill="none" stroke="#0f766e" stroke-width="1.5" opacity=".6"/>
<g fill="none" stroke="#5aa89a" stroke-width="5" stroke-linecap="round"><path d="M150 130C170 110 200 118 214 100M138 160C164 140 200 150 222 124M136 194C160 178 196 186 214 166M150 262C176 250 200 262 222 246M164 290C190 280 214 292 236 278"/></g>
<g fill="#2f6f63">${[[160,126],[180,116],[200,112],[150,156],[176,150],[204,140],[150,190],[176,182],[200,176],[166,262],[192,256],[212,252],[180,288],[206,286],[226,282]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g>
<circle cx="300" cy="190" r="74" fill="url(#fnu)" stroke="#4b3591" stroke-width="4"/><circle cx="316" cy="176" r="22" fill="#4b3591"/>${[0,1,2,3,4,5,6,7].map(k=>{const a=k*Math.PI/4;return `<circle cx="${(300+74*Math.cos(a)).toFixed(1)}" cy="${(190+74*Math.sin(a)).toFixed(1)}" r="4" fill="#e9faf7"/>`}).join('')}
<g fill="none" stroke="#c0841a" stroke-width="7" stroke-linecap="round"><path d="M404 120C430 130 440 150 438 170"/><path d="M420 112C450 124 462 150 458 176"/><path d="M436 106C468 120 482 150 476 182"/></g>
<g fill="#e7b84a">${[[452,198],[468,210],[440,212]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7"/>`).join('')}</g>
${[[120,220,-20],[410,290,15],[290,320,0]].map(([x,y,r])=>`<g transform="rotate(${r} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="40" ry="20" fill="url(#fmi)" stroke="#9a4d10" stroke-width="2.5"/><path d="M${x-28} ${y}q7 -12 14 0t14 0 14 0 14 0" fill="none" stroke="#9a4d10" stroke-width="2"/></g>`).join('')}
${[[380,90],[200,340],[90,280]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="13" fill="#e88aa0" stroke="#a8324e" stroke-width="2"/><circle cx="${x-3}" cy="${y-3}" r="3" fill="#a8324e"/>`).join('')}
<g stroke="#0f766e" stroke-width="3"><path d="M230 70l14 22M238 66l14 22"/></g>
<g>${lab(-82,40,'Cell membrane',40,110)}${lab(-82,120,'Rough ER (ribosomes)',150,130)}${lab(-82,226,'Mitochondrion',96,220)}${lab(-82,300,'Lysosome',80,284)}${lab(-82,370,'Smooth ER',176,290)}${lab(602,40,'Centrioles',244,78,'end')}${lab(602,110,'Golgi apparatus',448,140,'end')}${lab(602,200,'Secretory vesicles',460,208,'end')}${lab(602,270,'Nucleolus',318,178,'end')}${lab(602,330,'Nucleus + pores',372,190,'end')}</g></svg>`;
const dogma=`<svg viewBox="-90 0 700 300" role="img" aria-label="Central dogma: DNA is transcribed to RNA in the nucleus and translated to protein at the ribosome">
<rect x="-80" y="20" width="360" height="260" rx="24" fill="color-mix(in srgb,#7d62c4 12%,transparent)" stroke="#7d62c4" stroke-width="2" stroke-dasharray="6 6"/><text x="-60" y="48" font-weight="700" fill="#7d62c4">Nucleus</text>
<g fill="none" stroke-width="5" stroke-linecap="round"><path d="M-40 120C-20 90 0 150 20 120S60 90 80 120 120 150 140 120" stroke="#2f6fd0"/><path d="M-40 140C-20 170 0 110 20 140S60 170 80 140 120 110 140 140" stroke="#d0442f"/></g>
<g stroke="#999" stroke-width="2">${[-30,-10,10,30,50,70,90,110,130].map(x=>`<path d="M${x} 124V136"/>`).join('')}</g>
<text x="50" y="190" text-anchor="middle" font-weight="700" fill="var(--ink)">DNA</text><text x="50" y="208" text-anchor="middle" font-size="12" fill="var(--mut)">replication copies it</text>
<path d="M150 130H220" stroke="var(--ink)" stroke-width="3" marker-end="url(#fda)"/><text x="185" y="118" text-anchor="middle" font-size="12" fill="var(--mut)">transcription</text>
<path d="M226 130C240 110 254 150 268 130S300 110 320 130 360 150 380 130" fill="none" stroke="#0f9d7a" stroke-width="5" stroke-linecap="round"/><text x="300" y="166" text-anchor="middle" font-weight="700" fill="var(--ink)">mRNA</text><text x="300" y="184" text-anchor="middle" font-size="12" fill="var(--mut)">leaves via nuclear pore</text>
<ellipse cx="440" cy="118" rx="44" ry="26" fill="#9fb8d9" stroke="#3a5f8f" stroke-width="2"/><ellipse cx="440" cy="148" rx="54" ry="30" fill="#6f8fbf" stroke="#3a5f8f" stroke-width="2"/><text x="440" y="200" text-anchor="middle" font-weight="700" fill="var(--ink)">Ribosome</text><text x="440" y="218" text-anchor="middle" font-size="12" fill="var(--mut)">translation</text>
<g>${[0,1,2,3,4,5].map(k=>`<circle cx="${490+k*20}" cy="${100+(k%2?8:-8)}" r="9" fill="${['#e7b84a','#e06054','#5aa89a','#7d62c4','#e7b84a','#2f6fd0'][k]}"/>`).join('')}</g><text x="592" y="54" text-anchor="end" font-weight="700" fill="var(--ink)">Protein</text><text x="592" y="72" text-anchor="end" font-size="12" fill="var(--mut)">amino-acid chain folds</text>
<defs><marker id="fda" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--ink)"/></marker></defs></svg>`;

OM.add({id:'fnd',name:'Foundations',n:1,c:'light-dark(#0f766e,#5eead4)',
icon:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="13" cy="11" r="4" fill="currentColor"/></svg>',
wave:'M0 20C30 8 40 32 70 20S110 8 140 20 180 32 210 20 250 8 280 20 320 32 350 20 390 8 400 20',
lessons:[
{t:'The cell & its organelles',m:11,fig:cell,body:`
<p>Every tissue you'll study is built from cells, and most diseases start as something going wrong inside one. Knowing what each organelle does lets you predict what breaks when it fails.</p>
<h3>The parts and their jobs</h3>
<ul><li><b>Cell membrane</b> — a phospholipid bilayer with proteins floating in it. Decides what gets in and out, and carries receptors.</li>
<li><b>Nucleus</b> — holds the DNA. The <b>nucleolus</b> inside it builds ribosomal RNA. Nuclear pores let mRNA out.</li>
<li><b>Ribosomes</b> — make proteins. Free ribosomes make proteins that stay in the cytoplasm; ribosomes stuck to the ER make proteins that will be secreted or put in membranes.</li>
<li><b>Rough ER</b> — studded with ribosomes. Very well developed in cells that secrete lots of protein, like plasma cells (antibodies) and pancreatic acinar cells (enzymes).</li>
<li><b>Smooth ER</b> — no ribosomes. Makes lipids and steroid hormones, detoxifies drugs (big in liver cells), and stores calcium. In muscle it's called the <b>sarcoplasmic reticulum</b>.</li>
<li><b>Golgi apparatus</b> — the post office. Modifies proteins (adds sugars) and sorts them. It tags enzymes headed for lysosomes with <b>mannose-6-phosphate</b>; when that tagging fails, enzymes get secreted instead (I-cell disease).</li>
<li><b>Mitochondria</b> — make most of the cell's ATP by oxidative phosphorylation. They have their own DNA, inherited only from the mother.</li>
<li><b>Lysosomes</b> — bags of digestive enzymes that work in acid. Missing one enzyme causes a <b>lysosomal storage disease</b> (e.g. Tay–Sachs, Gaucher).</li>
<li><b>Peroxisomes</b> — break down very-long-chain fatty acids and hydrogen peroxide.</li></ul>
<h3>The cytoskeleton</h3>
<table><tr><th>Filament</th><th>Made of</th><th>Job</th></tr><tr><td>Microfilaments</td><td>Actin</td><td>Cell shape, movement, muscle contraction</td></tr><tr><td>Intermediate filaments</td><td>e.g. keratin, vimentin, desmin</td><td>Strength; useful tumour markers</td></tr><tr><td>Microtubules</td><td>Tubulin</td><td>Cell division (spindle), cilia, transport along axons</td></tr></table>
<div class="note">Exam pattern: "cell makes lots of protein to export" → lots of rough ER. "Cell makes steroids" (adrenal cortex, gonads) → lots of smooth ER.</div>`,
key:['Rough ER = secreted/membrane proteins; smooth ER = lipids, steroids, detox','Golgi adds mannose-6-phosphate to lysosomal enzymes','Mitochondrial DNA is maternally inherited','Microtubules build the mitotic spindle and cilia'],
q:[['A plasma cell secreting antibodies will have a very prominent…',['Smooth ER','Rough ER','Peroxisome','Lysosome'],1,'Antibodies are secreted proteins, made by ribosomes on the rough ER.'],
['Which organelle tags enzymes with mannose-6-phosphate?',['Rough ER','Golgi apparatus','Lysosome','Nucleolus'],1,'The Golgi adds the tag that sends enzymes to lysosomes.'],
['A disease passed from a mother to all her children but never from a father is most likely…',['X-linked','Autosomal dominant','Mitochondrial','Autosomal recessive'],2,'Mitochondria (and their DNA) come from the egg.']],
f:[['Rough ER makes','Secreted and membrane proteins'],['Smooth ER makes','Lipids, steroids; detox; stores Ca²⁺'],['Golgi job','Modify (glycosylate) and sort proteins'],['Lysosomal enzyme tag','Mannose-6-phosphate (added in Golgi)'],['Mitochondrial DNA inherited from','Mother only'],['Peroxisomes break down','Very-long-chain fatty acids, H₂O₂']]},

{t:'Membranes, transport & resting potential',m:10,body:`
<p>The membrane is a fatty barrier, so small non-polar molecules (O₂, CO₂, steroid hormones) slip straight through, while ions and big polar molecules need a protein to help.</p>
<h3>Ways across</h3>
<table><tr><th>Type</th><th>Energy?</th><th>Example</th></tr>
<tr><td>Simple diffusion</td><td>No — down the gradient</td><td>O₂ and CO₂ in the lungs</td></tr>
<tr><td>Facilitated diffusion</td><td>No — uses a carrier or channel</td><td>Glucose through GLUT transporters</td></tr>
<tr><td>Primary active transport</td><td>Yes — uses ATP directly</td><td>Na⁺/K⁺-ATPase</td></tr>
<tr><td>Secondary active transport</td><td>Uses the Na⁺ gradient the pump made</td><td>SGLT moves glucose in with Na⁺ (gut, kidney)</td></tr>
<tr><td>Endocytosis / exocytosis</td><td>Yes</td><td>Taking in LDL; releasing neurotransmitters</td></tr></table>
<h3>The Na⁺/K⁺ pump</h3>
<p>Every cycle pushes <b>3 Na⁺ out</b> and brings <b>2 K⁺ in</b>, using one ATP. That keeps Na⁺ high outside and K⁺ high inside. Digoxin works by blocking this pump in heart muscle.</p>
<h3>Water and tonicity</h3>
<p>Water follows solutes (osmosis). Put a red cell in a <b>hypotonic</b> solution and water rushes in until it swells and can burst. In a <b>hypertonic</b> solution it shrinks. <b>Isotonic</b> solutions (like 0.9% saline) leave its size unchanged.</p>
<h3>Resting membrane potential</h3>
<p>Inside a resting nerve cell is about <b>−70 mV</b> compared with outside. The main reason is that the membrane leaks K⁺ much more than Na⁺, so K⁺ drifts out and leaves negative charge behind. That's why changes in blood K⁺ affect nerves and the heart so much.</p>`,
key:['Na⁺/K⁺-ATPase: 3 Na⁺ out, 2 K⁺ in, 1 ATP','Secondary active transport rides on the Na⁺ gradient','Hypotonic → cell swells; hypertonic → cell shrinks','Resting potential (~−70 mV) is mostly set by K⁺ leak'],
q:[['The Na⁺/K⁺-ATPase moves…',['2 Na⁺ out, 3 K⁺ in','3 Na⁺ out, 2 K⁺ in','3 Na⁺ in, 2 K⁺ out','1 Na⁺ out, 1 K⁺ in'],1,'3 sodium out, 2 potassium in, per ATP.'],
['Glucose uptake by SGLT in the gut is an example of…',['Simple diffusion','Facilitated diffusion','Secondary active transport','Exocytosis'],2,'SGLT uses the Na⁺ gradient (made by the pump) to pull glucose in.'],
['A red cell placed in pure water will…',['Shrink','Stay the same','Swell and may burst','Become isotonic'],2,'Water is hypotonic, so water moves into the cell.']],
f:[['Na⁺/K⁺ pump ratio','3 Na⁺ out : 2 K⁺ in'],['Resting membrane potential (neuron)','About −70 mV'],['Main ion setting resting potential','K⁺ (leak out)'],['Secondary active transport example','SGLT (Na⁺–glucose)'],['Hypotonic solution effect','Cell swells']]},

{t:'From DNA to protein & how genes are inherited',m:12,fig:dogma,body:`
<p>The <b>central dogma</b>: DNA is copied into RNA (<b>transcription</b>, in the nucleus), and RNA is read into protein (<b>translation</b>, at ribosomes). Each 3-letter <b>codon</b> codes for one amino acid. AUG is the start codon; UAA, UAG and UGA are stop codons.</p>
<h3>Before mRNA leaves the nucleus</h3>
<p>It gets a 5′ cap, a poly-A tail, and its <b>introns</b> are spliced out so only <b>exons</b> remain.</p>
<h3>Types of mutation</h3>
<table><tr><th>Mutation</th><th>What happens</th></tr><tr><td>Silent</td><td>New codon, same amino acid</td></tr><tr><td>Missense</td><td>Different amino acid (sickle cell: glutamate → valine)</td></tr><tr><td>Nonsense</td><td>Creates an early stop codon → short protein</td></tr><tr><td>Frameshift</td><td>Insertion/deletion not in multiples of 3 shifts every codon after it (many Duchenne cases)</td></tr></table>
<h3>Inheritance patterns</h3>
<table><tr><th>Pattern</th><th>Clues</th><th>Examples</th></tr>
<tr><td>Autosomal dominant</td><td>Every generation; males and females; 50% risk to child of one affected parent</td><td>Huntington disease, familial hypercholesterolaemia, Marfan syndrome</td></tr>
<tr><td>Autosomal recessive</td><td>Skips generations; parents usually unaffected carriers; 25% risk when both carry</td><td>Cystic fibrosis, sickle cell disease, phenylketonuria</td></tr>
<tr><td>X-linked recessive</td><td>Mostly males; no father-to-son passing</td><td>Duchenne muscular dystrophy, haemophilia A and B</td></tr>
<tr><td>Mitochondrial</td><td>From mother to all children</td><td>MELAS, Leber hereditary optic neuropathy</td></tr></table>
<div class="note">Trisomy 21 (Down syndrome) is most often caused by <b>nondisjunction</b> in the mother's egg, and its risk rises with maternal age.</div>`,
key:['Transcription in nucleus, translation at ribosomes','Introns are removed; exons stay','Nonsense = early stop; frameshift = shifted reading frame','X-linked recessive: no male-to-male transmission'],
q:[['A mutation changes a codon to UAG. This is a…',['Silent mutation','Missense mutation','Nonsense mutation','Frameshift'],2,'UAG is a stop codon — a nonsense mutation.'],
['Two unaffected parents have a child with cystic fibrosis. Risk for each future child?',['50%','25%','100%','0%'],1,'Both are carriers of an autosomal recessive condition: 1 in 4.'],
['Which pattern NEVER shows father-to-son transmission?',['Autosomal dominant','Autosomal recessive','X-linked recessive','Multifactorial'],2,'Fathers give sons their Y, not their X.']],
f:[['Start codon','AUG'],['Stop codons','UAA, UAG, UGA'],['Sickle cell mutation','Missense: glutamate → valine'],['Huntington inheritance','Autosomal dominant'],['Cystic fibrosis inheritance','Autosomal recessive'],['Haemophilia A inheritance','X-linked recessive'],['Spliced out of pre-mRNA','Introns']]},

{t:'Metabolism: how cells make energy',m:12,body:`
<p>Cells turn food into <b>ATP</b>. Glucose is the classic fuel, but fat and protein feed into the same machinery.</p>
<h3>The main pathway</h3>
<ol><li><b>Glycolysis</b> (cytoplasm) — glucose → 2 pyruvate. Net gain of <b>2 ATP</b>. Needs no oxygen.</li>
<li><b>Pyruvate dehydrogenase</b> (mitochondria) — pyruvate → acetyl-CoA. Needs <b>thiamine (vitamin B1)</b> as a cofactor, which is why thiamine deficiency hits energy-hungry brain and heart tissue.</li>
<li><b>TCA (Krebs) cycle</b> (mitochondria) — acetyl-CoA is burned to CO₂, loading up NADH and FADH₂.</li>
<li><b>Electron transport chain</b> (inner mitochondrial membrane) — NADH and FADH₂ hand over electrons, O₂ is the final acceptor, and most of the ATP is made here. Total yield is roughly <b>30–32 ATP per glucose</b>.</li></ol>
<p>Without oxygen, pyruvate becomes <b>lactate</b> instead, so glycolysis can keep going. That's why shock and poor perfusion cause lactic acidosis.</p>
<h3>Fed vs fasting</h3>
<table><tr><th></th><th>Fed (insulin high)</th><th>Fasting (glucagon high)</th></tr>
<tr><td>Glucose</td><td>Taken up and stored as glycogen</td><td>Liver breaks down glycogen, then makes new glucose (gluconeogenesis)</td></tr>
<tr><td>Fat</td><td>Stored</td><td>Broken down; liver turns fatty acids into <b>ketone bodies</b></td></tr>
<tr><td>Protein</td><td>Built</td><td>Muscle releases amino acids for gluconeogenesis</td></tr></table>
<p>Liver glycogen lasts roughly a day of fasting. The brain switches to using a lot of ketones in prolonged starvation. The liver makes ketones but can't use them itself.</p>
<div class="note">Red blood cells have no mitochondria, so they rely only on glycolysis.</div>`,
key:['Glycolysis: cytoplasm, net 2 ATP, no O₂ needed','PDH needs thiamine (B1)','Most ATP comes from the electron transport chain','No O₂ → lactate; fasting → ketones'],
q:[['Where does glycolysis happen?',['Mitochondrial matrix','Cytoplasm','Inner mitochondrial membrane','Nucleus'],1,'Glycolysis is cytoplasmic.'],
['Which vitamin is needed for pyruvate dehydrogenase?',['B12','Folate','Thiamine (B1)','Vitamin C'],2,'Thiamine pyrophosphate is a PDH cofactor.'],
['Red blood cells get ATP from…',['Oxidative phosphorylation','Glycolysis only','Ketone oxidation','Fatty-acid oxidation'],1,'No mitochondria — glycolysis only.']],
f:[['Net ATP from glycolysis','2'],['PDH cofactor vitamin','Thiamine (B1)'],['Final electron acceptor in ETC','Oxygen'],['Anaerobic product of pyruvate','Lactate'],['Organ that makes but can\'t use ketones','Liver'],['ATP per glucose (approx.)','30–32']]},

{t:'Tissues & basic histology',m:10,body:`
<p>The body has just <b>four tissue types</b>: epithelium, connective tissue, muscle and nervous tissue.</p>
<h3>Epithelium</h3>
<p>Named by <b>layers</b> (simple = one, stratified = many) and <b>cell shape</b> (squamous = flat, cuboidal, columnar).</p>
<table><tr><th>Type</th><th>Where</th></tr><tr><td>Simple squamous</td><td>Alveoli, blood vessel lining (endothelium)</td></tr><tr><td>Simple cuboidal</td><td>Kidney tubules, thyroid follicles</td></tr><tr><td>Simple columnar</td><td>Stomach and intestines</td></tr><tr><td>Pseudostratified ciliated columnar</td><td>Airways ("respiratory epithelium")</td></tr><tr><td>Stratified squamous</td><td>Skin (keratinised), mouth, oesophagus, vagina</td></tr><tr><td>Transitional (urothelium)</td><td>Bladder and ureters — stretches</td></tr></table>
<h3>Cell junctions</h3>
<ul><li><b>Tight junctions</b> — seal cells together so things can't leak between them.</li><li><b>Desmosomes</b> — spot-welds between cells (attacked in pemphigus vulgaris).</li><li><b>Hemidesmosomes</b> — anchor cells to the basement membrane (attacked in bullous pemphigoid).</li><li><b>Gap junctions</b> — tunnels that let ions pass, so heart cells contract together.</li></ul>
<h3>Collagen</h3>
<table><tr><th>Type</th><th>Found in</th></tr><tr><td>I</td><td>Bone, skin, tendon (most common)</td></tr><tr><td>II</td><td>Cartilage</td></tr><tr><td>III</td><td>Blood vessels, early wound healing</td></tr><tr><td>IV</td><td>Basement membrane</td></tr></table>
<p>Collagen synthesis needs <b>vitamin C</b>, so deficiency (scurvy) causes bleeding gums and poor wound healing.</p>
<h3>Muscle</h3>
<p><b>Skeletal</b> — striated, voluntary, many nuclei at the edge. <b>Cardiac</b> — striated, involuntary, joined by intercalated discs. <b>Smooth</b> — not striated, involuntary, in vessel walls and gut.</p>`,
key:['Four tissues: epithelial, connective, muscle, nervous','Airways = pseudostratified ciliated columnar','Desmosome → pemphigus; hemidesmosome → pemphigoid','Collagen I bone, II cartilage, III vessels, IV basement membrane'],
q:[['Which epithelium lines the bladder?',['Simple squamous','Transitional','Simple columnar','Keratinised stratified squamous'],1,'Transitional epithelium (urothelium) stretches as the bladder fills.'],
['Autoantibodies against desmosomes cause…',['Bullous pemphigoid','Pemphigus vulgaris','Psoriasis','Vitiligo'],1,'Pemphigus = desmosomes; pemphigoid = hemidesmosomes.'],
['Which collagen type is the main one in cartilage?',['Type I','Type II','Type III','Type IV'],1,'Type II = cartilage.']],
f:[['Four tissue types','Epithelial, connective, muscle, nervous'],['Airway epithelium','Pseudostratified ciliated columnar'],['Gap junctions do','Let ions pass between cells'],['Pemphigus vulgaris target','Desmosomes'],['Collagen type IV','Basement membrane'],['Vitamin needed for collagen','Vitamin C']]},

{t:'Cell injury, cell death & inflammation',m:12,body:`
<p>When cells are stressed (low oxygen, toxins, infection), they can recover — or die. <b>Reversible injury</b> shows swelling and fatty change. <b>Irreversible injury</b> shows membrane damage and the nucleus breaking down.</p>
<h3>Two ways to die</h3>
<table><tr><th></th><th>Necrosis</th><th>Apoptosis</th></tr><tr><td>Planned?</td><td>No — accidental</td><td>Yes — programmed</td></tr><tr><td>Cells</td><td>Swell and burst</td><td>Shrink and break into neat fragments</td></tr><tr><td>Inflammation</td><td>Yes</td><td>No</td></tr><tr><td>Key enzymes</td><td>—</td><td>Caspases</td></tr></table>
<h3>Patterns of necrosis</h3>
<ul><li><b>Coagulative</b> — the usual type after ischaemia (heart attack, kidney infarct). Cell outlines stay for a while.</li><li><b>Liquefactive</b> — tissue turns to liquid: brain infarcts and abscesses.</li><li><b>Caseous</b> — cheese-like, typical of tuberculosis.</li><li><b>Fat necrosis</b> — enzymes digest fat, e.g. acute pancreatitis.</li><li><b>Fibrinoid</b> — in vessel walls with vasculitis or severe hypertension.</li><li><b>Gangrenous</b> — coagulative necrosis of a limb; "wet" if infected.</li></ul>
<h3>Acute inflammation</h3>
<p>Fast (minutes to days), led by <b>neutrophils</b>. Vessels dilate and leak. The classic signs: redness, heat, swelling, pain, and loss of function.</p>
<h3>Chronic inflammation</h3>
<p>Slow (weeks to years), led by <b>macrophages and lymphocytes</b>, often with scarring. A <b>granuloma</b> is a ball of activated macrophages walling something off (TB, sarcoidosis).</p>
<h3>Healing</h3>
<p>Tissue either regenerates or forms a scar. Early wound repair lays down collagen type III, which is later replaced by stronger type I.</p>`,
key:['Apoptosis = programmed, no inflammation, caspases','Coagulative necrosis = most infarcts; brain = liquefactive','Caseous necrosis = TB','Acute = neutrophils; chronic = macrophages + lymphocytes'],
q:[['Necrosis after a stroke is typically…',['Coagulative','Liquefactive','Caseous','Fat'],1,'Brain infarcts liquefy.'],
['Which is TRUE of apoptosis?',['Causes inflammation','Cells swell and burst','Uses caspases','Is always pathological'],2,'Caspases carry out programmed cell death, with no inflammation.'],
['The main cell in acute inflammation is the…',['Lymphocyte','Neutrophil','Plasma cell','Eosinophil'],1,'Neutrophils arrive first.'],
['Caseous necrosis is classically seen in…',['Myocardial infarction','Tuberculosis','Pancreatitis','Vasculitis'],1,'Cheese-like necrosis inside TB granulomas.']],
f:[['Necrosis in heart attack','Coagulative'],['Necrosis in brain infarct','Liquefactive'],['Necrosis in TB','Caseous'],['Necrosis in pancreatitis','Fat necrosis'],['Apoptosis enzymes','Caspases'],['Granuloma is made of','Activated macrophages (± giant cells)'],['Acute inflammation cell','Neutrophil']]}
]});})();
