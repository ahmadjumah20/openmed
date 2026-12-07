(()=>{const {lab}=OM;
const tract=`<svg viewBox="-90 0 700 480" role="img" aria-label="The digestive system: oesophagus, stomach, liver, gallbladder, pancreas, small intestine, colon and rectum">
<defs><linearGradient id="gst" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f2a9a0"/><stop offset="1" stop-color="#d06a5e"/></linearGradient><linearGradient id="gli" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b85a3c"/><stop offset="1" stop-color="#7a3420"/></linearGradient></defs>
<path d="M262 6C262 40 270 90 278 124" fill="none" stroke="#9e4a40" stroke-width="20" stroke-linecap="round"/><path d="M262 6C262 40 270 90 278 124" fill="none" stroke="#e39a90" stroke-width="13" stroke-linecap="round"/>
<path d="M140 238V400" fill="none" stroke="#8d5a3a" stroke-width="40" stroke-linecap="round"/><path d="M140 238H420V400" fill="none" stroke="#8d5a3a" stroke-width="40" stroke-linejoin="round"/><path d="M420 400C420 440 340 420 300 440" fill="none" stroke="#8d5a3a" stroke-width="34" stroke-linecap="round"/>
<path d="M140 238V400M140 238H420V400C420 440 340 420 300 440" fill="none" stroke="#d9a27a" stroke-width="32" stroke-linejoin="round" stroke-linecap="round"/>
<g stroke="#a86f4a" stroke-width="2">${[260,290,320,350,380].map(y=>`<path d="M124 ${y}h32M404 ${y}h32"/>`).join('')}${[180,230,280,330,380].map(x=>`<path d="M${x} 222v32"/>`).join('')}</g>
<path d="M290 444V474" stroke="#8d5a3a" stroke-width="26" stroke-linecap="round"/><path d="M290 444V474" stroke="#d9a27a" stroke-width="19" stroke-linecap="round"/>
<path d="M128 410C120 426 118 438 124 452" fill="none" stroke="#8d5a3a" stroke-width="11" stroke-linecap="round"/><path d="M128 410C120 426 118 438 124 452" fill="none" stroke="#d9a27a" stroke-width="6" stroke-linecap="round"/>
<path d="M196 290C230 270 250 300 230 316S190 340 214 356 280 340 300 320 350 296 370 320 340 370 300 372 230 390 210 380" fill="none" stroke="#b5615a" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/><path d="M196 290C230 270 250 300 230 316S190 340 214 356 280 340 300 320 350 296 370 320 340 370 300 372 230 390 210 380" fill="none" stroke="#f0b0a7" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M278 124C300 108 362 108 384 140C404 182 384 232 334 240C300 246 278 230 268 212C262 190 270 150 278 124Z" fill="url(#gst)" stroke="#9e4a40" stroke-width="3"/><path d="M300 130C330 124 360 140 368 170" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="6" stroke-linecap="round"/>
<path d="M268 212C246 220 238 248 252 266C266 282 296 284 310 272" fill="none" stroke="#9e4a40" stroke-width="20" stroke-linecap="round"/><path d="M268 212C246 220 238 248 252 266C266 282 296 284 310 272" fill="none" stroke="#f0b0a7" stroke-width="13" stroke-linecap="round"/>
<path d="M262 246C290 236 360 236 400 250C380 266 300 266 266 262Z" fill="#f2d28a" stroke="#a6822a" stroke-width="2.5"/>
<path d="M88 124C140 86 246 96 298 120C292 158 240 192 160 202C118 206 90 182 88 124Z" fill="url(#gli)" stroke="#5e2614" stroke-width="3"/><path d="M110 130C150 108 210 108 250 118" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="7" stroke-linecap="round"/>
<path d="M206 192C218 196 226 214 214 228C204 238 190 230 192 216Z" fill="#4f9a4a" stroke="#2f6a2c" stroke-width="2"/>
<g>${lab(-82,30,'Oesophagus',262,40)}${lab(-82,100,'Liver',140,140)}${lab(-82,212,'Gallbladder',202,222)}${lab(-82,300,'Ascending colon',140,320)}${lab(-82,380,'Caecum',140,400)}${lab(-82,450,'Appendix',122,440)}
${lab(602,110,'Stomach',372,160,'end')}${lab(602,200,'Duodenum',252,252,'end')}${lab(602,240,'Pancreas',380,252,'end')}${lab(602,300,'Transverse colon',400,238,'end')}${lab(602,360,'Small intestine',350,318,'end')}${lab(602,420,'Descending colon',420,380,'end')}${lab(602,466,'Rectum',300,466,'end')}</g></svg>`;
const bx=(x,y,w,t,s,f)=>`<rect x="${x}" y="${y}" width="${w}" height="50" rx="10" fill="${f||'var(--card)'}" stroke="#c2410c" stroke-width="2"/><text x="${x+w/2}" y="${y+22}" text-anchor="middle" font-weight="700" font-size="13.5" fill="var(--ink)">${t}</text><text x="${x+w/2}" y="${y+40}" text-anchor="middle" font-size="11.5" fill="var(--mut)">${s}</text>`;
const bili=`<svg viewBox="0 0 620 440" role="img" aria-label="Bilirubin pathway from old red cells to urine and stool, with where each type of jaundice arises">
<defs><marker id="gba" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#c2410c"/></marker></defs>
${bx(10,10,270,'Old red cells broken down','macrophages, mainly spleen')}${bx(10,96,270,'Unconjugated bilirubin','fat-soluble · carried on albumin')}${bx(10,182,270,'Liver conjugates it (UGT)','now water-soluble')}${bx(10,268,270,'Bile → gut','conjugated bilirubin')}${bx(10,354,270,'Gut bacteria → urobilinogen','most → stercobilin (brown stool)')}
${bx(330,354,280,'Some reabsorbed → kidney','urobilin (yellow urine)')}
<g stroke="#c2410c" stroke-width="2.5" fill="none" marker-end="url(#gba)"><path d="M145 60V92"/><path d="M145 146V178"/><path d="M145 232V264"/><path d="M145 318V350"/><path d="M280 379H326"/></g>
<g font-size="12.5"><rect x="330" y="10" width="280" height="96" rx="10" fill="color-mix(in srgb,#c2410c 10%,var(--card))"/><text x="344" y="32" font-weight="700" fill="#c2410c">Pre-hepatic</text><text x="344" y="52" fill="var(--ink)">too much breakdown (haemolysis)</text><text x="344" y="70" fill="var(--mut)">↑ unconjugated · normal-coloured urine</text>
<rect x="330" y="120" width="280" height="96" rx="10" fill="color-mix(in srgb,#c2410c 10%,var(--card))"/><text x="344" y="142" font-weight="700" fill="#c2410c">Hepatic</text><text x="344" y="162" fill="var(--ink)">liver can't process (hepatitis, Gilbert)</text><text x="344" y="180" fill="var(--mut)">unconjugated, conjugated or both</text>
<rect x="330" y="230" width="280" height="96" rx="10" fill="color-mix(in srgb,#c2410c 10%,var(--card))"/><text x="344" y="252" font-weight="700" fill="#c2410c">Post-hepatic</text><text x="344" y="272" fill="var(--ink)">bile can't drain (stone, tumour)</text><text x="344" y="290" fill="var(--mut)">↑ conjugated · dark urine · pale stool</text></g>
<g stroke="#c2410c" stroke-dasharray="4 4" stroke-width="1.5"><path d="M280 35H330M280 207H330M280 293H330"/></g></svg>`;

OM.add({id:'gi',name:'Gastrointestinal',n:5,c:'light-dark(#c2410c,#fdba74)',
icon:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M10 2h2v4c3.5-.5 7 1.5 7 5.5 0 3.6-3 6-6.5 5.5-.9-.1-1.7.6-1.7 1.6V22H8.6v-3.3c0-2 1.5-3.6 3.6-3.4 2.4.2 4.6-1.2 4.6-3.8 0-2.9-3-4.2-5.6-3.4L10 8.5z"/></svg>',
wave:'M0 20C20 6 40 34 60 20S100 6 120 20 160 34 180 20 220 6 240 20 280 34 300 20 340 6 360 20 400 20',
lessons:[
{t:'GI tract anatomy, wall layers & blood supply',m:11,fig:tract,body:`
<p>The GI tract is one long tube from mouth to anus, with helper organs (liver, gallbladder, pancreas) emptying into it.</p>
<h3>The four layers of the wall</h3>
<ol><li><b>Mucosa</b> — lining epithelium, the lamina propria under it, and a thin muscle layer (muscularis mucosae).</li><li><b>Submucosa</b> — blood vessels, glands, and the <b>submucosal (Meissner) plexus</b>, which controls secretions and blood flow.</li><li><b>Muscularis externa</b> — inner circular and outer longitudinal muscle, with the <b>myenteric (Auerbach) plexus</b> between them, which controls movement (peristalsis).</li><li><b>Serosa</b> (or adventitia where the gut isn't covered by peritoneum).</li></ol>
<p>Loss of the myenteric plexus causes <b>achalasia</b> (oesophagus) and <b>Hirschsprung disease</b> (colon).</p>
<h3>Blood supply</h3>
<table><tr><th>Artery</th><th>Gut region</th><th>Supplies</th></tr>
<tr><td>Coeliac trunk</td><td>Foregut</td><td>Stomach, first half of duodenum, liver, gallbladder, pancreas (part), spleen</td></tr>
<tr><td>Superior mesenteric (SMA)</td><td>Midgut</td><td>Rest of duodenum, jejunum, ileum, colon up to about two-thirds of the transverse colon</td></tr>
<tr><td>Inferior mesenteric (IMA)</td><td>Hindgut</td><td>Last third of transverse colon to upper rectum</td></tr></table>
<h3>Portal circulation</h3>
<p>Blood from the gut, spleen and pancreas drains into the <b>portal vein</b> and passes through the liver before reaching the heart. That's why swallowed drugs face "first-pass" metabolism, and why liver scarring (cirrhosis) backs pressure up into the gut veins — causing <b>oesophageal varices</b> and an enlarged spleen.</p>`,
key:['Mucosa → submucosa → muscularis externa → serosa','Myenteric plexus = movement; submucosal plexus = secretion','Coeliac = foregut, SMA = midgut, IMA = hindgut','Portal hypertension → varices, splenomegaly'],
q:[['The myenteric (Auerbach) plexus mainly controls…',['Secretion','Motility','Absorption','Blood clotting'],1,'It sits between the muscle layers and coordinates peristalsis.'],
['Which artery supplies the jejunum and ileum?',['Coeliac trunk','SMA','IMA','Splenic artery'],1,'They are midgut.'],
['Oesophageal varices in cirrhosis are caused by…',['Portal hypertension','Low platelets','High stomach acid','Vitamin K deficiency'],0,'Blood backs up into portal–systemic connections.']],
f:[['Four layers of gut wall','Mucosa, submucosa, muscularis externa, serosa'],['Myenteric plexus controls','Motility'],['Submucosal plexus controls','Secretion, local blood flow'],['Foregut artery','Coeliac trunk'],['Midgut artery','SMA'],['Hindgut artery','IMA']]},

{t:'The stomach & GI hormones',m:11,body:`
<h3>Cells of the stomach</h3>
<table><tr><th>Cell</th><th>Makes</th><th>Where</th></tr>
<tr><td>Parietal</td><td>HCl and <b>intrinsic factor</b></td><td>Body / fundus</td></tr>
<tr><td>Chief</td><td>Pepsinogen (→ pepsin in acid)</td><td>Body / fundus</td></tr>
<tr><td>G cells</td><td>Gastrin</td><td>Antrum</td></tr>
<tr><td>D cells</td><td>Somatostatin (the brake)</td><td>Throughout</td></tr>
<tr><td>Mucous cells</td><td>Mucus + bicarbonate (protection)</td><td>Throughout</td></tr></table>
<h3>What turns acid on</h3>
<p>Three signals act on parietal cells: <b>gastrin</b>, <b>histamine</b> (from ECL cells, via H2 receptors), and <b>acetylcholine</b> (from the vagus nerve). All end at the <b>H⁺/K⁺-ATPase</b> (proton pump) — which is why proton pump inhibitors (PPIs) are the strongest acid blockers, and H2 blockers are weaker.</p>
<p>Because parietal cells make intrinsic factor, losing them (autoimmune gastritis, stomach surgery) causes <b>vitamin B12 deficiency</b>.</p>
<h3>GI hormones</h3>
<table><tr><th>Hormone</th><th>From</th><th>Main actions</th></tr>
<tr><td>Gastrin</td><td>G cells (antrum)</td><td>↑ acid, ↑ stomach growth</td></tr>
<tr><td>CCK</td><td>I cells (duodenum, jejunum)</td><td>Gallbladder contracts, pancreatic enzymes, slows stomach emptying — triggered by fat and protein</td></tr>
<tr><td>Secretin</td><td>S cells (duodenum)</td><td>Pancreatic <b>bicarbonate</b> to neutralise acid — triggered by acid</td></tr>
<tr><td>GIP</td><td>K cells</td><td>Boosts insulin release after eating</td></tr>
<tr><td>GLP-1</td><td>L cells (ileum, colon)</td><td>Boosts insulin, slows emptying, reduces appetite (basis of GLP-1 drugs)</td></tr>
<tr><td>Motilin</td><td>Small intestine</td><td>"Housekeeping" waves between meals</td></tr>
<tr><td>Somatostatin</td><td>D cells</td><td>Switches most GI secretions off</td></tr></table>
<div class="note">Why does oral glucose cause a bigger insulin response than the same glucose given IV? The incretins (GIP and GLP-1).</div>`,
key:['Parietal cells: HCl + intrinsic factor','Acid triggers: gastrin, histamine (H2), ACh → proton pump','CCK = fat → gallbladder + enzymes; secretin = acid → bicarbonate','Incretins GIP & GLP-1 boost insulin after meals'],
q:[['Which cell makes intrinsic factor?',['Chief cell','Parietal cell','G cell','D cell'],1,'Parietal cells make both HCl and intrinsic factor.'],
['Fat entering the duodenum mainly releases…',['Secretin','Gastrin','CCK','Motilin'],2,'CCK contracts the gallbladder and releases pancreatic enzymes.'],
['Which drug class blocks the final step of acid secretion?',['H2 blockers','Proton pump inhibitors','Antacids','Prokinetics'],1,'PPIs block the H⁺/K⁺-ATPase itself.']],
f:[['Parietal cells make','HCl + intrinsic factor'],['Chief cells make','Pepsinogen'],['Gastrin source','G cells (antrum)'],['CCK actions','Gallbladder contraction, pancreatic enzymes, slow emptying'],['Secretin action','Pancreatic bicarbonate'],['Incretins','GIP and GLP-1'],['Final common pathway of acid','H⁺/K⁺-ATPase']]},

{t:'Digestion & absorption',m:11,body:`
<h3>Carbohydrates</h3>
<p>Salivary and pancreatic <b>amylase</b> break starch into smaller sugars. <b>Brush-border enzymes</b> (lactase, sucrase, maltase) finish the job. Only monosaccharides (glucose, galactose, fructose) can be absorbed. Low lactase → <b>lactose intolerance</b>: bloating and diarrhoea after dairy.</p>
<h3>Proteins</h3>
<p>Pepsin starts in the stomach. In the duodenum, <b>enteropeptidase</b> (from the brush border) activates <b>trypsinogen → trypsin</b>, which then activates the other pancreatic enzymes. Amino acids and small peptides are absorbed.</p>
<h3>Fats</h3>
<ol><li>Bile salts emulsify fat into small droplets.</li><li>Pancreatic lipase breaks triglycerides down.</li><li>Products form <b>micelles</b> that deliver them to the gut wall.</li><li>Inside, they're rebuilt into triglycerides and packaged as <b>chylomicrons</b>, which enter lymph (lacteals), not blood.</li></ol>
<p>Fat malabsorption causes pale, greasy, smelly stools (<b>steatorrhoea</b>) and deficiency of the <b>fat-soluble vitamins A, D, E and K</b>.</p>
<h3>Where things are absorbed</h3>
<table><tr><th>Nutrient</th><th>Main site</th></tr><tr><td>Iron, calcium</td><td>Duodenum</td></tr><tr><td>Folate</td><td>Jejunum</td></tr><tr><td>Vitamin B12 (needs intrinsic factor)</td><td>Terminal ileum</td></tr><tr><td>Bile salts (recycled)</td><td>Terminal ileum</td></tr><tr><td>Most water, sugars, amino acids, fats</td><td>Small intestine</td></tr><tr><td>Remaining water and electrolytes</td><td>Colon</td></tr></table>
<div class="note">Crohn's disease of the terminal ileum (or surgery removing it) → B12 deficiency and bile-salt loss (which can cause gallstones and diarrhoea).</div>`,
key:['Only monosaccharides are absorbed','Enteropeptidase activates trypsin, which activates the rest','Fats → micelles → chylomicrons → lymph','Iron: duodenum; folate: jejunum; B12 + bile salts: terminal ileum'],
q:[['Vitamin B12 is absorbed in the…',['Duodenum','Jejunum','Terminal ileum','Colon'],2,'B12 bound to intrinsic factor is taken up in the terminal ileum.'],
['Which enzyme activates trypsinogen?',['Pepsin','Enteropeptidase','Amylase','Lipase'],1,'Enteropeptidase from the duodenal brush border starts the cascade.'],
['Fat malabsorption causes deficiency of which vitamins?',['B and C','A, D, E, K','Folate and B12','Niacin and thiamine'],1,'Fat-soluble vitamins need fat absorption.']],
f:[['Iron absorbed in','Duodenum'],['Folate absorbed in','Jejunum'],['B12 absorbed in','Terminal ileum (with intrinsic factor)'],['Fat-soluble vitamins','A, D, E, K'],['Chylomicrons enter','Lymph (lacteals)'],['Trypsinogen activator','Enteropeptidase']]},

{t:'Liver, bile & jaundice',m:12,fig:bili,body:`
<p>The liver makes most plasma proteins (including <b>albumin</b> and most <b>clotting factors</b>), stores glycogen, makes bile, and breaks down drugs, hormones and bilirubin.</p>
<h3>Reading liver tests</h3>
<table><tr><th>Pattern</th><th>Tests</th><th>Suggests</th></tr>
<tr><td>Hepatocellular</td><td>ALT and AST up a lot</td><td>Hepatitis (viral, drugs like paracetamol overdose, ischaemia). AST:ALT ratio above 2 points toward alcohol.</td></tr>
<tr><td>Cholestatic</td><td>ALP and GGT up most</td><td>Bile blockage (stones, tumour) or bile-duct disease</td></tr>
<tr><td>Synthetic function</td><td>Albumin ↓, PT/INR ↑</td><td>The liver is failing to make proteins</td></tr></table>
<p>Vitamin K is needed to make factors <b>II, VII, IX and X</b>. A high INR can come from liver failure or vitamin K deficiency.</p>
<h3>Bilirubin and jaundice</h3>
<p>Jaundice (yellow skin and eyes) appears when bilirubin builds up. The diagram shows the pathway and where it can go wrong. <b>Gilbert syndrome</b> is common and harmless: slightly reduced conjugation, with mild jaundice during fasting or illness.</p>
<h3>Gallstones</h3>
<p>Most are <b>cholesterol</b> stones. Risk factors include female sex, older age, obesity, pregnancy and rapid weight loss.</p>
<ul><li><b>Biliary colic</b> — stone temporarily blocks the gallbladder outlet: right upper quadrant pain after fatty meals, settles in hours.</li><li><b>Acute cholecystitis</b> — inflamed gallbladder: longer pain, fever, <b>Murphy's sign</b> (pain stops breathing in when pressing under the right ribs).</li><li><b>Choledocholithiasis</b> — stone in the common bile duct: jaundice, dark urine, pale stool.</li><li><b>Ascending cholangitis</b> — infected blocked duct: <b>Charcot's triad</b> of fever, RUQ pain and jaundice. An emergency.</li></ul>`,
key:['ALT/AST high = liver-cell damage; ALP/GGT high = cholestasis','INR and albumin show synthetic function','Vitamin K factors: II, VII, IX, X','Charcot\'s triad: fever, RUQ pain, jaundice'],
q:[['Very high ALT and AST with mild ALP rise suggest…',['Cholestasis','Hepatocellular injury','Haemolysis','Normal liver'],1,'Transaminases leak from injured liver cells.'],
['Dark urine and pale stools suggest…',['Pre-hepatic jaundice','Post-hepatic (obstructive) jaundice','Gilbert syndrome','Haemolysis'],1,'Conjugated bilirubin goes into urine but can\'t reach the gut.'],
['Fever, RUQ pain and jaundice together are…',['Murphy\'s sign','Charcot\'s triad','Courvoisier\'s law','Virchow\'s triad'],1,'Classic for ascending cholangitis.'],
['Which clotting factors need vitamin K?',['I, V, VIII','II, VII, IX, X','XI, XII','VIII, IX only'],1,'II, VII, IX and X (plus proteins C and S).']],
f:[['Hepatocellular pattern','↑↑ ALT/AST'],['Cholestatic pattern','↑↑ ALP/GGT'],['Vitamin K factors','II, VII, IX, X'],['Unconjugated bilirubin travels on','Albumin'],['Charcot\'s triad','Fever, RUQ pain, jaundice'],['Murphy\'s sign suggests','Acute cholecystitis'],['Gilbert syndrome','Benign ↓ conjugation; mild unconjugated jaundice']]},

{t:'Upper GI disease',m:11,body:`
<h3>Gastro-oesophageal reflux disease (GORD/GERD)</h3>
<p>Acid flows back up because the lower oesophageal sphincter is weak or relaxes too often. Heartburn, acid taste, worse lying down or after big meals. Long-term reflux can cause <b>Barrett's oesophagus</b>: the lining changes from squamous to columnar (metaplasia), which raises the risk of <b>oesophageal adenocarcinoma</b>.</p>
<h3>Peptic ulcer disease</h3>
<p>The two big causes are <b>Helicobacter pylori</b> infection and <b>NSAIDs</b>.</p>
<ul><li><b>Duodenal ulcers</b> are more common. Classically pain improves with food.</li><li><b>Gastric ulcers</b> classically worsen with food, and need follow-up because some are cancers.</li></ul>
<p>H. pylori is diagnosed with a urea breath test, stool antigen test or biopsy, and treated with a PPI plus antibiotics.</p>
<h3>Upper GI bleeding</h3>
<p>Signs: vomiting blood (haematemesis), "coffee-ground" vomit, black tarry stool (<b>melaena</b>). Common causes: peptic ulcer, varices, oesophagitis, Mallory–Weiss tear after forceful vomiting.</p>
<h3>Coeliac disease</h3>
<p>An immune reaction to <b>gluten</b> damages the small intestine, flattening the villi (villous atrophy), mainly in the duodenum. Causes diarrhoea, weight loss, iron-deficiency anaemia, and an itchy blistering rash (dermatitis herpetiformis). Tested with <b>anti-tissue transglutaminase (tTG) IgA</b> while still eating gluten; confirmed with biopsy. Treated with a lifelong gluten-free diet.</p>
<h3>Red flags for upper GI cancer</h3>
<p>Difficulty swallowing, unintended weight loss, persistent vomiting, GI bleeding or iron-deficiency anaemia, and new symptoms in older adults — these warrant endoscopy.</p>`,
key:['Barrett\'s = squamous → columnar metaplasia → adenocarcinoma risk','Ulcer causes: H. pylori and NSAIDs','Melaena = black tarry stool from upper GI bleed','Coeliac: anti-tTG IgA, villous atrophy, gluten-free diet'],
q:[['Barrett\'s oesophagus is a change to which epithelium?',['Stratified squamous','Columnar','Transitional','Ciliated pseudostratified'],1,'Squamous lining becomes columnar (intestinal-type) epithelium.'],
['The two commonest causes of peptic ulcers are…',['Stress and spicy food','H. pylori and NSAIDs','Alcohol and coffee','Smoking and gallstones'],1,'H. pylori and NSAIDs account for most ulcers.'],
['Best first blood test for coeliac disease?',['Anti-tTG IgA','ANA','Rheumatoid factor','CEA'],0,'Anti-tissue transglutaminase IgA, while still eating gluten.']],
f:[['Barrett\'s oesophagus','Columnar metaplasia; ↑ adenocarcinoma risk'],['Melaena','Black tarry stool (upper GI bleed)'],['Peptic ulcer causes','H. pylori, NSAIDs'],['Coeliac blood test','Anti-tTG IgA'],['Coeliac biopsy finding','Villous atrophy'],['Mallory–Weiss tear','Bleeding after forceful vomiting']]},

{t:'Lower GI disease & the pancreas',m:12,body:`
<h3>Inflammatory bowel disease</h3>
<table><tr><th></th><th>Crohn's disease</th><th>Ulcerative colitis</th></tr>
<tr><td>Where</td><td>Anywhere mouth to anus, often terminal ileum; "skip lesions"</td><td>Colon only, starts at rectum and spreads continuously</td></tr>
<tr><td>Depth</td><td>Full thickness (transmural)</td><td>Mucosa only</td></tr>
<tr><td>Typical features</td><td>Fistulas, strictures, granulomas, "cobblestone" look</td><td>Bloody diarrhoea, crypt abscesses</td></tr>
<tr><td>Smoking</td><td>Makes it worse</td><td>Linked to lower risk</td></tr>
<tr><td>Linked liver disease</td><td>—</td><td>Primary sclerosing cholangitis</td></tr></table>
<p>Both raise colorectal cancer risk when the colon is involved for many years.</p>
<h3>Appendicitis</h3>
<p>Pain starts around the belly button, then moves to the <b>right lower quadrant</b> (McBurney's point), with fever, nausea and loss of appetite. Risk: rupture and peritonitis.</p>
<h3>Diverticular disease</h3>
<p>Small pouches in the colon wall, most often the sigmoid. <b>Diverticulitis</b> (inflamed pouches) classically gives left lower quadrant pain and fever. Diverticula can also bleed painlessly.</p>
<h3>Colorectal cancer</h3>
<p>Most arise from <b>adenomatous polyps</b> over years — the reason screening (stool tests, colonoscopy) works. Warning signs: change in bowel habit, rectal bleeding, iron-deficiency anaemia, weight loss.</p>
<h3>Acute pancreatitis</h3>
<p>The two most common causes are <b>gallstones</b> and <b>alcohol</b>. Others include very high triglycerides, high calcium, some drugs, and after ERCP.</p>
<p>Diagnosis needs <b>2 of 3</b>: typical upper abdominal pain (often going through to the back), lipase or amylase <b>at least 3× the upper limit of normal</b>, or typical imaging findings.</p>
<p><b>Chronic pancreatitis</b> (often alcohol) destroys the gland over time → fatty stools (no enzymes) and diabetes (no insulin).</p>`,
key:['Crohn\'s: transmural, skip lesions, anywhere; UC: mucosal, continuous from rectum','Appendicitis: periumbilical → RLQ pain','Most colorectal cancers start as adenomatous polyps','Pancreatitis: gallstones + alcohol; 2 of 3 criteria, lipase ≥3× ULN'],
q:[['Skip lesions and transmural inflammation suggest…',['Ulcerative colitis','Crohn\'s disease','Coeliac disease','Diverticulitis'],1,'Crohn\'s is patchy and full-thickness.'],
['Inflammation starting at the rectum and spreading continuously suggests…',['Crohn\'s disease','Ulcerative colitis','Appendicitis','IBS'],1,'UC always involves the rectum and spreads proximally.'],
['The two commonest causes of acute pancreatitis are…',['Gallstones and alcohol','Mumps and steroids','Trauma and drugs','Hypercalcaemia and smoking'],0,'Gallstones and alcohol cause most cases.'],
['Lipase must be at least how many times the upper limit to count toward pancreatitis diagnosis?',['1.5×','2×','3×','10×'],2,'≥3× ULN is one of the three criteria.']],
f:[['Crohn\'s pattern','Skip lesions, transmural, anywhere GI'],['UC pattern','Continuous from rectum, mucosal only'],['UC-linked liver disease','Primary sclerosing cholangitis'],['Appendicitis pain shift','Periumbilical → right lower quadrant'],['Diverticulitis classic site','Sigmoid colon (LLQ pain)'],['Pancreatitis diagnosis','2 of 3: pain, lipase ≥3× ULN, imaging'],['Chronic pancreatitis leads to','Steatorrhoea + diabetes']]}
]});})();
