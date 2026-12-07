(()=>{const {lab}=OM;
const node=(x,y,t,c)=>`<circle cx="${x}" cy="${y}" r="20" fill="${c}" stroke="#7a1f33" stroke-width="2"/><text x="${x}" y="${y+40}" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">${t}</text>`;
const hemato=`<svg viewBox="0 0 700 330" role="img" aria-label="Haematopoiesis: stem cell splits into myeloid and lymphoid lines that make every blood cell">
<g stroke="#be123c" stroke-width="2.5" fill="none"><path d="M350 46L200 110M350 46L540 110"/>${[40,110,180,250,320,390].map(x=>`<path d="M200 132L${x} 232"/>`).join('')}${[500,580,660].map(x=>`<path d="M540 132L${x} 232"/>`).join('')}</g>
<circle cx="350" cy="30" r="22" fill="#f6c6d2" stroke="#7a1f33" stroke-width="2"/><text x="380" y="26" font-weight="700" fill="var(--ink)" font-size="13.5">Haematopoietic stem cell</text><text x="380" y="44" font-size="12" fill="var(--mut)">bone marrow</text>
<rect x="130" y="108" width="140" height="30" rx="15" fill="#fde2e8" stroke="#be123c"/><text x="200" y="128" text-anchor="middle" font-weight="700" font-size="13" fill="#7a1f33">Myeloid line</text>
<rect x="470" y="108" width="140" height="30" rx="15" fill="#e0e7ff" stroke="#4338ca"/><text x="540" y="128" text-anchor="middle" font-weight="700" font-size="13" fill="#312e81">Lymphoid line</text>
${node(40,250,'Red cell','#e0473e')}${node(110,250,'Platelets','#c4b5fd')}${node(180,250,'Neutrophil','#f9d5dc')}${node(250,250,'Eosinophil','#f8a5a5')}${node(320,250,'Basophil','#8b7fd1')}${node(390,250,'Monocyte','#cfe8d0')}${node(500,250,'B cell','#bfdbfe')}${node(580,250,'T cell','#bfdbfe')}${node(660,250,'NK cell','#bfdbfe')}
<g font-size="11.5" fill="var(--mut)" text-anchor="middle"><text x="40" y="306">O₂ carrier</text><text x="110" y="306">clotting</text><text x="180" y="306">bacteria</text><text x="250" y="306">parasites</text><text x="320" y="306">allergy</text><text x="390" y="306">→ macrophage</text><text x="500" y="306">→ plasma cell</text><text x="580" y="306">cell-mediated</text><text x="660" y="306">kills infected</text></g></svg>`;
const bx=(x,y,w,t,c)=>`<rect x="${x}" y="${y}" width="${w}" height="38" rx="10" fill="${c||'var(--card)'}" stroke="#be123c" stroke-width="2"/><text x="${x+w/2}" y="${y+24}" text-anchor="middle" font-weight="700" font-size="13.5" fill="var(--ink)">${t}</text>`;
const cascade=`<svg viewBox="0 0 640 450" role="img" aria-label="Coagulation cascade: intrinsic and extrinsic pathways joining at factor X and making fibrin">
<defs><marker id="hca" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#be123c"/></marker></defs>
<text x="130" y="22" text-anchor="middle" font-weight="700" fill="#4338ca">Intrinsic · aPTT</text><text x="510" y="22" text-anchor="middle" font-weight="700" fill="#0e7490">Extrinsic · PT/INR</text>
${bx(60,36,140,'XII')}${bx(60,100,140,'XI')}${bx(60,164,140,'IX + VIII')}${bx(430,36,160,'Tissue factor')}${bx(430,120,160,'VII')}
${bx(200,236,240,'X + V','color-mix(in srgb,#be123c 12%,var(--card))')}${bx(200,300,240,'Prothrombin (II) → thrombin','color-mix(in srgb,#be123c 12%,var(--card))')}${bx(200,364,240,'Fibrinogen (I) → fibrin','color-mix(in srgb,#be123c 12%,var(--card))')}
<g stroke="#be123c" stroke-width="2.5" fill="none" marker-end="url(#hca)"><path d="M130 74V96"/><path d="M130 138V160"/><path d="M130 202C130 230 160 255 196 255"/><path d="M510 74V116"/><path d="M510 158C510 220 480 255 444 255"/><path d="M320 274V296"/><path d="M320 338V360"/></g>
<text x="320" y="228" text-anchor="middle" font-size="12" fill="var(--mut)">common pathway</text>
<rect x="20" y="414" width="600" height="30" rx="8" fill="var(--card)"/><text x="320" y="434" text-anchor="middle" font-size="12.5" fill="var(--ink)">Haemophilia A = VIII · Haemophilia B = IX · Warfarin lowers II, VII, IX, X · factor XIII cross-links fibrin</text></svg>`;

OM.add({id:'heme',name:'Haematology',n:8,c:'light-dark(#be123c,#fb7185)',
icon:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 2s-7 8-7 13a7 7 0 0 0 14 0c0-5-7-13-7-13z"/></svg>',
wave:'M0 22C10 22 14 10 24 10S38 22 48 22 62 10 72 10 86 22 96 22 110 10 120 10 134 22 144 22 158 10 168 10 182 22 192 22 206 10 216 10 230 22 240 22 254 10 264 10 278 22 288 22 302 10 312 10 326 22 336 22 350 10 360 10 374 22 384 22 400 16',
lessons:[
{t:'Blood & haematopoiesis',m:11,img:[['hematopoietic-stem-cell','Haematopoietic stem cell'],['erythrocyte-12','Red blood cell'],['neutrophil-granulocyte','Neutrophil — multi-lobed nucleus'],['lymphocyte','Lymphocyte'],['monocyte','Monocyte'],['platelet','Platelet (activated)']],fig:hemato,body:`
<p>Spin a tube of blood and it separates: about <b>55% plasma</b> (water, proteins, clotting factors, nutrients, hormones) on top, a thin <b>buffy coat</b> of white cells and platelets, and about <b>45% red cells</b> at the bottom (the <b>haematocrit</b>).</p>
<h3>Where blood cells come from</h3>
<p>In adults, all blood cells are made in the <b>bone marrow</b> (mainly pelvis, spine, ribs, sternum) from <b>haematopoietic stem cells</b>. They split into two lines:</p>
<ul><li><b>Myeloid</b> — red cells, platelets (budding off giant megakaryocytes), neutrophils, eosinophils, basophils and monocytes.</li><li><b>Lymphoid</b> — B cells, T cells and natural killer (NK) cells.</li></ul>
<p>The kidney's <b>erythropoietin</b> drives red cell production. Young red cells released into blood are <b>reticulocytes</b>; a high count means the marrow is working hard (e.g. after bleeding or haemolysis).</p>
<h3>Red cells</h3>
<p>No nucleus, no mitochondria, packed with haemoglobin. Biconcave shape for flexibility. They live about <b>120 days</b>, then the spleen removes them. Platelets live about 7–10 days.</p>
<h3>White cells</h3>
<table><tr><th>Cell</th><th>Typical share</th><th>Main job / high in</th></tr>
<tr><td>Neutrophil</td><td>40–70% (most common)</td><td>First responders to bacteria</td></tr>
<tr><td>Lymphocyte</td><td>20–40%</td><td>Immunity; high in viral infections</td></tr>
<tr><td>Monocyte</td><td>2–8%</td><td>Become macrophages in tissues</td></tr>
<tr><td>Eosinophil</td><td>1–4%</td><td>Parasites, allergy, asthma</td></tr>
<tr><td>Basophil</td><td>&lt;1%</td><td>Release histamine</td></tr></table>
<p>Memory trick from most to least: "<b>N</b>ever <b>L</b>et <b>M</b>onkeys <b>E</b>at <b>B</b>ananas".</p>`,
key:['Plasma ~55%, red cells ~45% (haematocrit)','All blood cells come from marrow stem cells','Red cells live ~120 days; reticulocytes = new red cells','Neutrophils most common; eosinophils = parasites/allergy'],
q:[['Which white cell is most common in normal blood?',['Lymphocyte','Neutrophil','Monocyte','Eosinophil'],1,'Neutrophils make up 40–70%.'],
['A high reticulocyte count suggests…',['Marrow failure','The marrow responding to blood loss or haemolysis','Iron overload','Vitamin B12 excess'],1,'More young red cells means increased production.'],
['Platelets come from…',['Lymphocytes','Megakaryocytes','Monocytes','Reticulocytes'],1,'They bud off giant megakaryocytes in the marrow.']],
f:[['Red cell lifespan','~120 days'],['Platelet lifespan','~7–10 days'],['Haematocrit','% of blood volume that is red cells (~45%)'],['Most common white cell','Neutrophil'],['High eosinophils suggest','Parasites or allergy'],['Monocytes become','Macrophages'],['Reticulocyte','Young red cell — marker of marrow output']]},

{t:'Anaemia: a step-by-step approach',m:14,img:[['erythrocyte-12','Normal red cell'],['smart-erythrocyte-falciform','Sickle-shaped red cell']],body:`
<p>Anaemia means haemoglobin below the normal range — roughly <b>below 13 g/dL in men and 12 g/dL in non-pregnant women</b> (WHO cut-offs). Symptoms: tiredness, breathlessness, pallor, fast heart rate.</p>
<h3>Step 1: sort by red cell size (MCV)</h3>
<table><tr><th>Type</th><th>MCV</th><th>Main causes</th></tr>
<tr><td>Microcytic (small)</td><td>&lt; 80 fL</td><td><b>Iron deficiency</b> (most common worldwide), thalassaemia, anaemia of chronic disease (sometimes)</td></tr>
<tr><td>Normocytic</td><td>80–100 fL</td><td>Acute blood loss, chronic disease, CKD, haemolysis</td></tr>
<tr><td>Macrocytic (large)</td><td>&gt; 100 fL</td><td><b>B12 or folate deficiency</b>, alcohol, liver disease, hypothyroidism, some drugs</td></tr></table>
<h3>Iron deficiency vs anaemia of chronic disease</h3>
<table><tr><th></th><th>Iron deficiency</th><th>Chronic disease</th></tr>
<tr><td>Ferritin (iron stores)</td><td>↓ <b>Low</b></td><td>Normal or ↑</td></tr>
<tr><td>TIBC (transferrin)</td><td>↑</td><td>↓</td></tr>
<tr><td>Transferrin saturation</td><td>↓</td><td>↓ or normal</td></tr></table>
<p>Ferritin also rises with inflammation, so a "normal" ferritin doesn't rule out iron deficiency if the patient is unwell.</p>
<div class="note">Iron deficiency in a man or a woman after menopause means <b>look for blood loss from the gut</b> (including bowel cancer) until proven otherwise.</div>
<h3>B12 vs folate</h3>
<p>Both cause large red cells and <b>hypersegmented neutrophils</b>. <b>B12 deficiency</b> can also damage nerves (numbness, unsteady walking — the spinal cord's dorsal columns), so it's never treated with folate alone. Common B12 causes: pernicious anaemia (autoimmune loss of intrinsic factor), vegan diet, terminal ileum disease, metformin.</p>
<h3>Haemolysis (red cells destroyed early)</h3>
<p>Signs: ↑ reticulocytes, ↑ LDH, ↑ unconjugated bilirubin (jaundice), ↓ <b>haptoglobin</b>. Causes include:</p>
<ul><li><b>Sickle cell disease</b> — abnormal haemoglobin S makes cells sickle, block small vessels (painful crises) and break early.</li><li><b>G6PD deficiency</b> — haemolysis triggered by infections, certain drugs or fava beans.</li><li>Autoimmune haemolysis, hereditary spherocytosis, mechanical heart valves.</li></ul>`,
key:['Sort by MCV: micro <80, normo, macro >100','Iron deficiency: low ferritin, high TIBC','B12 deficiency can cause neurological damage','Haemolysis: ↑ LDH, ↑ unconjugated bilirubin, ↓ haptoglobin, ↑ retics'],
q:[['MCV 68 fL, ferritin low. Most likely?',['B12 deficiency','Iron deficiency anaemia','Anaemia of chronic disease','Haemolysis'],1,'Small cells with empty iron stores.'],
['A 65-year-old man has new iron-deficiency anaemia. Most important next step?',['Start iron and stop','Investigate the GI tract for blood loss','Check B12','Reassure'],1,'Occult GI bleeding, including cancer, must be excluded.'],
['Which deficiency can cause anaemia plus numbness and unsteady walking?',['Iron','Folate','Vitamin B12','Vitamin C'],2,'B12 deficiency affects the dorsal columns and nerves.'],
['Which lab finding fits haemolysis?',['High haptoglobin','Low LDH','Low haptoglobin','Low reticulocytes'],2,'Haptoglobin is used up binding free haemoglobin.']],
f:[['Microcytic MCV','< 80 fL'],['Macrocytic MCV','> 100 fL'],['Iron deficiency labs','↓ ferritin, ↑ TIBC'],['Anaemia of chronic disease labs','Ferritin normal/↑, TIBC ↓'],['Haemolysis markers','↑ LDH, ↑ unconj. bilirubin, ↓ haptoglobin, ↑ retics'],['Pernicious anaemia','Autoimmune loss of intrinsic factor → B12 deficiency'],['Hypersegmented neutrophils','B12 or folate deficiency']]},

{t:'Haemostasis, clotting & thrombosis',m:13,img:[['coagulation','A clot forming at a wound'],['venous-thrombosis','Clot (thrombus) inside a vein']],fig:cascade,body:`
<h3>Stopping bleeding in two stages</h3>
<ol><li><b>Primary haemostasis — the platelet plug.</b> The vessel narrows; platelets stick to exposed collagen via <b>von Willebrand factor</b>, activate, and clump together (fibrinogen bridges them via GPIIb/IIIa).</li><li><b>Secondary haemostasis — the clotting cascade.</b> A chain of clotting factors ends in <b>thrombin</b>, which turns fibrinogen into <b>fibrin</b> to reinforce the plug.</li></ol>
<h3>The tests</h3>
<ul><li><b>PT / INR</b> — extrinsic + common pathway (factor VII). Used to monitor <b>warfarin</b>, and raised in liver disease and vitamin K deficiency.</li><li><b>aPTT</b> — intrinsic + common pathway. Raised in haemophilia; used to monitor unfractionated heparin.</li><li><b>Platelet count</b> and <b>fibrinogen</b>.</li><li><b>D-dimer</b> — a breakdown product of fibrin. A normal result helps rule out clots in low-risk patients.</li></ul>
<h3>Bleeding patterns</h3>
<table><tr><th>Platelet / vessel problem</th><th>Clotting factor problem</th></tr>
<tr><td>Petechiae, easy bruising, nosebleeds, gum and heavy menstrual bleeding</td><td>Deep bleeding into joints and muscles; delayed bleeding after injury</td></tr>
<tr><td>e.g. low platelets, von Willebrand disease</td><td>e.g. haemophilia</td></tr></table>
<ul><li><b>Von Willebrand disease</b> — the most common inherited bleeding disorder.</li><li><b>Haemophilia A (factor VIII)</b> and <b>B (factor IX)</b> — X-linked, mostly males; prolonged aPTT with normal PT.</li><li><b>DIC</b> — clotting runs wild in severe illness (sepsis, trauma), using up platelets and factors: low platelets, low fibrinogen, prolonged PT and aPTT, very high D-dimer.</li></ul>
<h3>When blood clots wrongly: thrombosis</h3>
<p><b>Virchow's triad</b>: <b>stasis</b> (immobility, long flights), <b>vessel injury</b> (surgery, trauma), and <b>hypercoagulability</b> (cancer, pregnancy, oestrogen, inherited conditions like factor V Leiden).</p>
<p>A <b>deep vein thrombosis (DVT)</b> causes a swollen, painful calf. A piece can break off and travel to the lungs → <b>pulmonary embolism</b> (sudden breathlessness, chest pain, fast heart rate).</p>`,
key:['Primary = platelet plug (vWF); secondary = cascade → fibrin','PT/INR: extrinsic, warfarin; aPTT: intrinsic, haemophilia','Platelet bleeding = mucosal/petechiae; factor bleeding = joints/muscles','Virchow: stasis, vessel injury, hypercoagulability'],
q:[['Prolonged aPTT, normal PT, bleeding into joints in a boy. Most likely?',['Von Willebrand disease','Haemophilia A','Liver disease','Warfarin effect'],1,'Factor VIII deficiency — intrinsic pathway, X-linked.'],
['Which test monitors warfarin?',['aPTT','INR','Platelet count','D-dimer'],1,'Warfarin lowers vitamin K factors, mainly showing up in PT/INR.'],
['The most common inherited bleeding disorder is…',['Haemophilia A','Von Willebrand disease','Haemophilia B','Factor V Leiden'],1,'vWD.'],
['Low platelets, low fibrinogen, long PT and aPTT, very high D-dimer in sepsis suggest…',['ITP','DIC','Haemophilia','Vitamin K deficiency'],1,'Disseminated intravascular coagulation consumes everything.']],
f:[['PT/INR measures','Extrinsic + common pathway (VII); warfarin'],['aPTT measures','Intrinsic + common pathway; heparin, haemophilia'],['Haemophilia A','Factor VIII deficiency, X-linked'],['Haemophilia B','Factor IX deficiency'],['Most common inherited bleeding disorder','Von Willebrand disease'],['Virchow\'s triad','Stasis, endothelial injury, hypercoagulability'],['DIC labs','↓ platelets, ↓ fibrinogen, ↑ PT/aPTT, ↑↑ D-dimer']]},

{t:'Blood groups & transfusion',m:11,body:`
<h3>ABO groups</h3>
<p>Red cells carry A and/or B antigens. Plasma naturally contains antibodies against whichever antigen you <b>don't</b> have.</p>
<table><tr><th>Group</th><th>Antigens on red cells</th><th>Antibodies in plasma</th><th>Can receive red cells from</th></tr>
<tr><td>A</td><td>A</td><td>Anti-B</td><td>A, O</td></tr><tr><td>B</td><td>B</td><td>Anti-A</td><td>B, O</td></tr><tr><td>AB</td><td>A and B</td><td>None</td><td>A, B, AB, O</td></tr><tr><td>O</td><td>None</td><td>Anti-A and anti-B</td><td>O only</td></tr></table>
<ul><li><b>O negative</b> red cells = universal donor (used in emergencies before cross-matching).</li><li><b>AB positive</b> = universal red cell recipient.</li><li>For <b>plasma</b> it flips: AB plasma (no antibodies) is the universal plasma donor.</li></ul>
<h3>Rhesus (Rh) D</h3>
<p>Rh-positive people carry the D antigen. Rh-negative people don't make anti-D until they're exposed to Rh-positive blood.</p>
<p><b>Haemolytic disease of the newborn</b>: an Rh-negative mother carrying an Rh-positive baby can be sensitised at birth (or bleeding in pregnancy). In a later pregnancy her anti-D antibodies cross the placenta and destroy the baby's red cells. This is prevented by giving <b>anti-D immunoglobulin</b> to Rh-negative mothers at set times.</p>
<h3>Transfusion reactions</h3>
<table><tr><th>Reaction</th><th>Clues</th></tr>
<tr><td>Acute haemolytic (ABO mismatch)</td><td>Fever, chills, back or flank pain, low BP, dark urine soon after starting — <b>stop the transfusion immediately</b>. Usually caused by a labelling or identification error.</td></tr>
<tr><td>Febrile non-haemolytic</td><td>Fever and chills only; the most common reaction</td></tr>
<tr><td>Allergic / anaphylaxis</td><td>Hives; rarely anaphylaxis (e.g. in IgA deficiency)</td></tr>
<tr><td>TACO (circulatory overload)</td><td>Breathlessness, high BP, fluid overload — especially in elderly or heart failure patients</td></tr>
<tr><td>TRALI (lung injury)</td><td>Sudden breathing failure within hours, without fluid overload</td></tr></table>`,
key:['Plasma has antibodies against the antigens you lack','O negative = universal red cell donor; AB = universal plasma donor','Anti-D prevents haemolytic disease of the newborn','ABO mismatch: stop transfusion immediately'],
q:[['A group A patient has antibodies against…',['A','B','A and B','None'],1,'Group A people make anti-B.'],
['Which red cells are given in an emergency before cross-matching?',['AB positive','O negative','A negative','B positive'],1,'O negative carries no A, B or D antigens.'],
['Why is anti-D given to Rh-negative mothers?',['To treat anaemia','To stop them making anti-D antibodies','To boost the baby\'s immunity','To prevent clotting'],1,'It clears fetal Rh-positive cells before sensitisation.'],
['The most common transfusion reaction is…',['Acute haemolytic','Febrile non-haemolytic','Anaphylaxis','TRALI'],1,'Fever and chills without haemolysis.']],
f:[['Universal red cell donor','O negative'],['Universal plasma donor','AB'],['Group O plasma antibodies','Anti-A and anti-B'],['ABO-mismatch reaction','Fever, back pain, low BP, dark urine — stop now'],['TACO','Transfusion fluid overload'],['Anti-D purpose','Prevent Rh sensitisation in pregnancy']]},

{t:'White cell cancers: leukaemia, lymphoma & myeloma',m:13,img:[['lymph-node','Lymph node'],['spleen','Spleen']],body:`
<h3>Leukaemias (cancer of the marrow, spilling into blood)</h3>
<table><tr><th>Type</th><th>Typical patient</th><th>Clues</th></tr>
<tr><td>ALL — acute lymphoblastic</td><td>Children (the most common childhood cancer)</td><td>Bone pain, bruising, infections; lymphoblasts in blood/marrow</td></tr>
<tr><td>AML — acute myeloid</td><td>Adults, risk rises with age</td><td>Myeloblasts; <b>Auer rods</b></td></tr>
<tr><td>CLL — chronic lymphocytic</td><td>Older adults; common in Western adults</td><td>Often found by chance on a blood count; very high lymphocytes; "smudge cells"</td></tr>
<tr><td>CML — chronic myeloid</td><td>Middle-aged adults</td><td><b>Philadelphia chromosome</b> t(9;22) → <b>BCR-ABL</b>; big spleen; treated with tyrosine kinase inhibitors</td></tr></table>
<p>Acute leukaemias crowd out normal marrow, so patients present with the effects of <b>low normal cells</b>: anaemia (tiredness), low platelets (bleeding), and low working white cells (infections).</p>
<h3>Lymphomas (cancer of lymphocytes in lymph nodes)</h3>
<ul><li><b>Hodgkin lymphoma</b> — <b>Reed–Sternberg cells</b>; peaks in young adults and again later in life; often painless neck nodes; usually very treatable.</li><li><b>Non-Hodgkin lymphoma</b> — more common, many subtypes, from slow-growing to aggressive.</li></ul>
<p><b>B symptoms</b> (fever, drenching night sweats, losing more than 10% of body weight in 6 months) suggest more active disease.</p>
<h3>Multiple myeloma</h3>
<p>A cancer of <b>plasma cells</b> in older adults. They make one abnormal antibody (an <b>M-protein</b> or "paraprotein"); free light chains in urine are called <b>Bence Jones protein</b>.</p>
<p>Remember <b>CRAB</b>: high <b>C</b>alcium, <b>R</b>enal failure, <b>A</b>naemia, <b>B</b>one lesions (lytic "punched-out" holes, fractures, back pain).</p>
<h3>Warning signs that need a blood count</h3>
<p>Unexplained bruising or bleeding, recurrent infections, persistent tiredness, swollen painless nodes, night sweats, weight loss, or bone pain.</p>`,
key:['ALL = children; AML = adults, Auer rods','CML = Philadelphia chromosome, BCR-ABL','Hodgkin = Reed–Sternberg cells','Myeloma CRAB: calcium, renal, anaemia, bone'],
q:[['The most common cancer in children is…',['AML','ALL','CML','Hodgkin lymphoma'],1,'Acute lymphoblastic leukaemia.'],
['The Philadelphia chromosome is the hallmark of…',['CLL','CML','AML','Myeloma'],1,'t(9;22) creates BCR-ABL in CML.'],
['Reed–Sternberg cells indicate…',['Non-Hodgkin lymphoma','Hodgkin lymphoma','Myeloma','CLL'],1,'They define Hodgkin lymphoma.'],
['High calcium, kidney failure, anaemia and bone lesions in an older adult suggest…',['Leukaemia','Multiple myeloma','Lymphoma','Osteoporosis'],1,'CRAB features of myeloma.']],
f:[['Commonest childhood cancer','ALL'],['Auer rods','AML'],['Philadelphia chromosome','CML — t(9;22), BCR-ABL'],['Smudge cells','CLL'],['Reed–Sternberg cells','Hodgkin lymphoma'],['Myeloma CRAB','Calcium ↑, Renal failure, Anaemia, Bone lesions'],['B symptoms','Fever, night sweats, >10% weight loss in 6 months']]}
]});})();
