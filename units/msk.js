(()=>{const {lab}=OM;
const sarc=(y,z1,z2,title)=>{const mid=300,thick=[mid-140,mid+140];const thin=[[z1,z1+200],[z2-200,z2]];
return `<text x="20" y="${y-50}" font-weight="700" fill="var(--ink)">${title}</text>
<g stroke="#57534e" stroke-width="5"><path d="M${z1} ${y-40}V${y+40}M${z2} ${y-40}V${y+40}"/></g><path d="M${mid} ${y-36}V${y+36}" stroke="#a8a29e" stroke-width="3" stroke-dasharray="4 3"/>
<g stroke="#e0473e" stroke-width="4">${[-24,-8,8,24].map(d=>`<path d="M${thin[0][0]} ${y+d}H${thin[0][1]}M${thin[1][0]} ${y+d}H${thin[1][1]}"/>`).join('')}</g>
<g stroke="#4338ca" stroke-width="9" stroke-linecap="round">${[-16,16].map(d=>`<path d="M${thick[0]} ${y+d}H${thick[1]}"/>`).join('')}</g>
<g stroke="#4338ca" stroke-width="2.5">${[-16,16].map(d=>Array.from({length:10},(_,k)=>{const x=thick[0]+10+k*13;const x2=thick[1]-10-k*13;return `<path d="M${x} ${y+d}l-6 ${d<0?-7:7}M${x2} ${y+d}l6 ${d<0?-7:7}"/>`}).join('')).join('')}</g>`};
const sarcomere=`<svg viewBox="0 0 600 380" role="img" aria-label="Sarcomere relaxed and contracted: thin actin filaments slide over thick myosin filaments">
${sarc(110,40,560,'Relaxed')}${sarc(290,110,490,'Contracted')}
<g font-size="12.5" fill="var(--ink)"><text x="40" y="170" text-anchor="middle" font-weight="700">Z line</text><text x="300" y="170" text-anchor="middle" font-weight="700">M line</text>
<path d="M160 56H440" stroke="#4338ca" stroke-width="1.5"/><text x="300" y="50" text-anchor="middle" fill="#4338ca" font-weight="700">A band = myosin length (never changes)</text>
<path d="M44 186H156" stroke="#e0473e" stroke-width="1.5"/><text x="100" y="202" text-anchor="middle" fill="#e0473e" font-weight="700">I band</text>
<path d="M240 186H360" stroke="var(--mut)" stroke-width="1.5"/><text x="300" y="202" text-anchor="middle" fill="var(--mut)" font-weight="700">H zone</text></g>
<text x="300" y="360" text-anchor="middle" font-size="12.5" fill="var(--mut)">Contraction: Z lines move closer · I band and H zone shrink · A band stays the same</text>
<g font-size="12.5"><circle cx="420" cy="18" r="6" fill="#e0473e"/><text x="432" y="22" fill="var(--ink)">actin (thin)</text><circle cx="520" cy="18" r="6" fill="#4338ca"/><text x="532" y="22" fill="var(--ink)">myosin</text></g></svg>`;

OM.add({id:'msk',name:'Musculoskeletal',n:9,c:'light-dark(#57534e,#d6d3d1)',
icon:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M7.5 3a2.5 2.5 0 0 0-2.3 3.5A2.5 2.5 0 0 0 6.6 11l6.4 6.4a2.5 2.5 0 0 0 4.5 1.4A2.5 2.5 0 0 0 21 16.5a2.5 2.5 0 0 0-3.5-2.3L10.2 6.9A2.5 2.5 0 0 0 7.5 3z"/></svg>',
wave:'M0 24L20 24L30 12L40 24L80 24L90 12L100 24L140 24L150 12L160 24L200 24L210 12L220 24L260 24L270 12L280 24L320 24L330 12L340 24L380 24L390 12L400 24',
lessons:[
{t:'Bone: structure, remodelling & fractures',m:12,img:[['smart-bone-structure-overview','Spongy bone with blood supply'],['osteon','Compact bone: osteons'],['osteoblast','Osteoblast — builds bone'],['osteoclast','Osteoclast — breaks bone down']],body:`
<p>Bone is living tissue: a collagen (type I) framework hardened with calcium phosphate crystals (hydroxyapatite).</p>
<ul><li><b>Compact (cortical) bone</b> — the dense outer shell, built from <b>osteons</b>: rings of bone around a central canal carrying vessels and nerves.</li><li><b>Spongy (trabecular) bone</b> — the honeycomb inside, at bone ends and in vertebrae; holds red marrow.</li></ul>
<h3>The cells</h3>
<table><tr><th>Cell</th><th>Job</th></tr><tr><td>Osteoblast</td><td>Builds new bone (and signals osteoclasts)</td></tr><tr><td>Osteocyte</td><td>An osteoblast trapped in bone; senses strain</td></tr><tr><td>Osteoclast</td><td>Large multinucleated cell that dissolves bone (from the monocyte line)</td></tr></table>
<p>Bone is constantly <b>remodelled</b> — osteoclasts remove, osteoblasts rebuild. PTH and vitamin D influence the balance; oestrogen slows bone loss, which is why bone loss speeds up after menopause.</p>
<h3>Growth</h3>
<p>Long bones lengthen at the <b>growth plates</b> (epiphyseal plates) until they close after puberty. Fractures through a child's growth plate need careful management.</p>
<h3>Fracture healing</h3>
<ol><li>Haematoma (clot) forms</li><li>Soft callus (cartilage and fibrous tissue)</li><li>Hard callus (woven bone)</li><li>Remodelling into strong lamellar bone over months</li></ol>
<p>Healing needs blood supply, stability and nutrition. Smoking, diabetes and poor blood flow slow it down. Some bones have fragile blood supply and can die after fractures (e.g. the scaphoid, the femoral head).</p>
<h3>Osteoporosis</h3>
<p>Low bone mass and weak structure → fractures from minor falls (wrist, hip, vertebrae). Diagnosed by <b>DEXA scan</b>: a <b>T-score of −2.5 or lower</b>. Risk factors: older age, female sex and menopause, long-term steroids, low body weight, smoking, alcohol, family history.</p>
<p><b>Osteomalacia</b> (adults) and <b>rickets</b> (children) are softened bones from <b>vitamin D deficiency</b> — poor mineralisation, not loss of bone amount.</p>`,
key:['Osteoblasts build, osteoclasts resorb, osteocytes sense','Fracture healing: haematoma → soft callus → hard callus → remodelling','Osteoporosis: DEXA T-score ≤ −2.5','Rickets/osteomalacia = vitamin D deficiency'],
q:[['Which cell resorbs bone?',['Osteoblast','Osteocyte','Osteoclast','Chondrocyte'],2,'Osteoclasts dissolve bone.'],
['Osteoporosis on DEXA is a T-score of…',['−1.0 or higher','Between −1 and −2.5','−2.5 or lower','+2.5 or higher'],2,'≤ −2.5 defines osteoporosis.'],
['Rickets is caused by deficiency of…',['Vitamin C','Vitamin D','Vitamin K','Iron'],1,'Poor mineralisation from vitamin D deficiency.']],
f:[['Osteoblast','Builds bone'],['Osteoclast','Resorbs bone (multinucleated)'],['Osteon','Unit of compact bone around a central canal'],['Osteoporosis T-score','≤ −2.5'],['Fracture healing stages','Haematoma, soft callus, hard callus, remodelling'],['Main bone collagen','Type I']]},

{t:'Skeletal muscle & how it contracts',m:12,img:[['smart-muscles','Muscle → fascicles → fibres'],['sarcomere-and-sarcoplasmic-reticulum','Myofibrils wrapped in sarcoplasmic reticulum'],['neuromuscular-synapse-sagittal','Nerve meeting muscle (neuromuscular junction)']],fig:sarcomere,body:`
<p>A muscle is made of bundles (fascicles) of long cells called <b>muscle fibres</b>. Each fibre is packed with <b>myofibrils</b>, which are chains of repeating units called <b>sarcomeres</b>.</p>
<h3>The sliding filament model</h3>
<p>Thin filaments (<b>actin</b>) attach to the Z lines. Thick filaments (<b>myosin</b>) sit in the middle. Myosin heads grab actin and pull it toward the centre, so the filaments <b>slide past each other</b> — neither one shortens.</p>
<h3>From nerve signal to contraction</h3>
<ol><li>Motor nerve releases <b>acetylcholine</b> at the neuromuscular junction.</li><li>An action potential spreads over the fibre and down the <b>T-tubules</b>.</li><li>This triggers <b>Ca²⁺ release from the sarcoplasmic reticulum</b>.</li><li>Ca²⁺ binds <b>troponin C</b>, which shifts <b>tropomyosin</b> off actin's binding sites.</li><li>Myosin heads bind actin and pull (the power stroke).</li><li><b>ATP</b> is needed for myosin to let go. Without ATP after death, the heads stay stuck → <b>rigor mortis</b>.</li><li>Ca²⁺ is pumped back into the SR and the muscle relaxes.</li></ol>
<h3>Fibre types</h3>
<ul><li><b>Type I (slow, red)</b> — lots of mitochondria and myoglobin; endurance, posture.</li><li><b>Type II (fast, white)</b> — quick, powerful, tire faster; sprinting.</li></ul>
<h3>Rhabdomyolysis</h3>
<p>Muscle breakdown (crush injury, extreme exercise, some drugs, prolonged lying after a fall) releases <b>creatine kinase (CK)</b>, <b>myoglobin</b> and potassium. Myoglobin can injure the kidneys (dark "cola" urine, AKI), and high potassium can cause dangerous arrhythmias.</p>`,
key:['Actin slides over myosin; A band constant','Ca²⁺ from SR binds troponin C → tropomyosin moves','ATP needed to release myosin (no ATP → rigor)','Rhabdo: ↑ CK, myoglobinuria, AKI, ↑ K⁺'],
q:[['During contraction, which band stays the same length?',['I band','H zone','A band','The whole sarcomere'],2,'The A band equals myosin length.'],
['Calcium starts contraction by binding…',['Myosin','Actin','Troponin C','Tropomyosin'],2,'Troponin C shifts tropomyosin away.'],
['Rigor mortis happens because…',['Too much calcium is pumped back','No ATP to release myosin from actin','Actin breaks down','Nerves keep firing'],1,'ATP is needed for detachment.'],
['Dark urine and very high CK after a crush injury suggest…',['Gout','Rhabdomyolysis','Myasthenia gravis','Osteomyelitis'],1,'Muscle breakdown releasing myoglobin.']],
f:[['Thin filament','Actin'],['Thick filament','Myosin'],['Ca²⁺ stored in','Sarcoplasmic reticulum'],['Ca²⁺ binds','Troponin C'],['Rigor mortis cause','No ATP — myosin can\'t detach'],['Rhabdomyolysis markers','↑ CK, myoglobinuria, ↑ K⁺'],['Type I fibres','Slow, oxidative, endurance']]},

{t:'Joints & arthritis',m:13,img:[['normal-joint','Healthy synovial joint'],['osteoarthritis','Osteoarthritis: worn cartilage at the finger joints'],['arthritis','Rheumatoid arthritis: inflamed joints of the hand']],body:`
<p>Synovial joints (knee, hip, fingers) have smooth <b>articular cartilage</b> on bone ends, a <b>synovial membrane</b> that makes lubricating fluid, and a capsule held by ligaments.</p>
<h3>Osteoarthritis vs rheumatoid arthritis</h3>
<table><tr><th></th><th>Osteoarthritis (OA)</th><th>Rheumatoid arthritis (RA)</th></tr>
<tr><td>What it is</td><td>Wear and failed repair of cartilage</td><td>Autoimmune inflammation of the synovium</td></tr>
<tr><td>Who</td><td>Older adults, obesity, old injury</td><td>Any adult age, more in women</td></tr>
<tr><td>Joints</td><td>Weight-bearing (knees, hips), finger end joints (DIP)</td><td>Small joints of hands and feet, symmetrical; MCP and PIP; spares DIP</td></tr>
<tr><td>Stiffness</td><td>Short (&lt; 30 min), worse after use</td><td>Long morning stiffness (&gt; 1 hour), better with use</td></tr>
<tr><td>Signs</td><td>Bony swellings (Heberden's at DIP, Bouchard's at PIP)</td><td>Warm, soft swollen joints; later deformities</td></tr>
<tr><td>X-ray</td><td>Joint narrowing, osteophytes, sclerosis</td><td>Erosions, bone thinning near joints</td></tr>
<tr><td>Blood tests</td><td>Normal</td><td>Rheumatoid factor, <b>anti-CCP</b> (more specific), raised inflammatory markers</td></tr></table>
<h3>Crystal arthritis</h3>
<ul><li><b>Gout</b> — monosodium urate crystals: <b>needle-shaped, negatively birefringent</b>. Sudden red, hot, very painful joint, classically the <b>big toe</b>. Triggers: alcohol, red meat and seafood, dehydration, diuretics.</li><li><b>Pseudogout</b> — calcium pyrophosphate crystals: <b>rhomboid, positively birefringent</b>. Often the knee in older adults.</li></ul>
<h3>Septic arthritis — don't miss it</h3>
<p>A single hot, swollen, painful joint with fever is <b>septic until proven otherwise</b>. Joint fluid must be sampled (aspirated) before antibiotics. <i>Staphylococcus aureus</i> is the most common cause. It can destroy a joint within days.</p>
<h3>Ankylosing spondylitis</h3>
<p>Inflammatory back pain in young adults (better with exercise, worse with rest), linked to <b>HLA-B27</b>; can fuse the spine.</p>`,
key:['OA: wear, DIP, short stiffness; RA: autoimmune, MCP/PIP, long morning stiffness','Anti-CCP is the most specific RA test','Gout: needle, negatively birefringent, big toe','Hot swollen joint = aspirate to exclude septic arthritis'],
q:[['Morning stiffness over an hour with symmetrical MCP swelling suggests…',['Osteoarthritis','Rheumatoid arthritis','Gout','Pseudogout'],1,'Classic inflammatory pattern of RA.'],
['Needle-shaped, negatively birefringent crystals are…',['Calcium pyrophosphate','Monosodium urate','Cholesterol','Calcium oxalate'],1,'Gout.'],
['A single hot swollen knee with fever. Most important first step?',['Start NSAIDs','Aspirate the joint','Order an X-ray only','Physiotherapy'],1,'Joint fluid analysis rules septic arthritis in or out.'],
['Heberden\'s nodes (at the DIP joints) are typical of…',['RA','OA','Gout','Lupus'],1,'Bony swellings in osteoarthritis.']],
f:[['Gout crystals','Monosodium urate — needle, negatively birefringent'],['Pseudogout crystals','CPPD — rhomboid, positively birefringent'],['Most specific RA blood test','Anti-CCP'],['Heberden\'s nodes','DIP — osteoarthritis'],['RA spares which joints','DIP'],['Commonest cause of septic arthritis','Staphylococcus aureus'],['Ankylosing spondylitis gene','HLA-B27']]},

{t:'Upper limb: brachial plexus & nerve injuries',m:12,img:[['arm-bones','Bones of the arm and hand']],body:`
<p>The <b>brachial plexus</b> is formed by nerve roots <b>C5 to T1</b> and gives the main nerves of the arm.</p>
<table><tr><th>Nerve</th><th>Main job</th><th>Classic injury</th><th>What you see</th></tr>
<tr><td>Axillary (C5–C6)</td><td>Deltoid; skin over the shoulder</td><td>Shoulder dislocation; fracture of the humerus neck</td><td>Can't lift arm sideways; numb "badge" patch</td></tr>
<tr><td>Musculocutaneous</td><td>Biceps (elbow flexion)</td><td>Rare in isolation</td><td>Weak elbow flexion</td></tr>
<tr><td>Radial</td><td>Extends elbow, wrist, fingers</td><td>Fracture of the humerus shaft; "Saturday night palsy"</td><td><b>Wrist drop</b></td></tr>
<tr><td>Median</td><td>Thumb muscles (thenar), forearm flexors</td><td><b>Carpal tunnel</b> at the wrist</td><td>Tingling in thumb, index, middle fingers; weak thumb; "ape hand" if severe</td></tr>
<tr><td>Ulnar</td><td>Small hand muscles (interossei), little finger side</td><td>Elbow (medial epicondyle) or wrist injury</td><td><b>Claw hand</b>; numb little finger</td></tr></table>
<h3>Carpal tunnel syndrome</h3>
<p>The median nerve is squeezed under the wrist ligament. Tingling and pain in the thumb, index and middle fingers, often <b>worse at night</b>. Linked to pregnancy, hypothyroidism, diabetes, rheumatoid arthritis and repetitive use. Tests: Phalen's (wrists flexed) and Tinel's (tapping) reproduce symptoms.</p>
<h3>Birth plexus injuries</h3>
<ul><li><b>Erb palsy (C5–C6)</b> — arm hangs by the side, turned inward, wrist flexed: the "waiter's tip" position. From the head and shoulder being pulled apart.</li><li><b>Klumpke palsy (C8–T1)</b> — claw hand; from the arm being pulled upward.</li></ul>
<h3>Dermatomes worth knowing</h3>
<p>C6 = thumb, C7 = middle finger, C8 = little finger, T4 = nipple level, T10 = belly button.</p>`,
key:['Brachial plexus = C5–T1','Radial = wrist drop; ulnar = claw; median = carpal tunnel','Axillary nerve at risk with shoulder dislocation','Erb (C5–C6) = waiter\'s tip'],
q:[['A midshaft humerus fracture with wrist drop injured which nerve?',['Ulnar','Median','Radial','Axillary'],2,'The radial nerve runs in a groove on the humerus shaft.'],
['Night-time tingling of the thumb, index and middle finger suggests…',['Ulnar neuropathy','Carpal tunnel syndrome','C8 radiculopathy','Radial palsy'],1,'Median nerve compression at the wrist.'],
['After a shoulder dislocation the patient can\'t lift the arm sideways and has a numb patch over the shoulder. Which nerve?',['Radial','Axillary','Musculocutaneous','Ulnar'],1,'Axillary nerve → deltoid and the "badge" area.']],
f:[['Brachial plexus roots','C5–T1'],['Wrist drop','Radial nerve'],['Claw hand','Ulnar nerve (or C8–T1)'],['Carpal tunnel nerve','Median'],['Erb palsy roots','C5–C6 — waiter\'s tip'],['C6 dermatome','Thumb'],['T10 dermatome','Belly button']]},

{t:'Spine, hip & lower limb',m:12,img:[['vertebral-column','The vertebral column'],['disc-herniation','Herniated disc pressing on a nerve root'],['sciatic-nerve','The sciatic nerve'],['knee-frontal-view','Knee joint with menisci and ligaments']],body:`
<h3>The spine</h3>
<p>7 cervical, 12 thoracic, 5 lumbar vertebrae, then the sacrum (5 fused) and coccyx. Between vertebrae sit <b>discs</b>: a tough outer ring with a soft gel centre. In adults the spinal cord ends around L1–L2; below that the nerve roots continue as the <b>cauda equina</b>.</p>
<h3>Disc herniation and sciatica</h3>
<p>Most lumbar disc herniations are at <b>L4–L5 or L5–S1</b>. A typical (posterolateral) herniation presses on the nerve root of the <b>lower</b> vertebra — an L4–L5 disc usually hits the <b>L5</b> root.</p>
<table><tr><th>Root</th><th>Weakness</th><th>Numbness</th><th>Reflex</th></tr>
<tr><td>L4</td><td>Knee extension</td><td>Inner shin</td><td>Knee ↓</td></tr>
<tr><td>L5</td><td>Big toe / foot lifting</td><td>Top of foot, big toe</td><td>None reliable</td></tr>
<tr><td>S1</td><td>Pushing foot down (plantarflexion)</td><td>Outer foot, sole</td><td>Ankle ↓</td></tr></table>
<p>Most back pain settles with time. <b>Red flags</b>: saddle numbness or bladder/bowel change (cauda equina), progressive weakness, fever, history of cancer, unexplained weight loss, major trauma.</p>
<h3>Lower limb nerves</h3>
<ul><li><b>Femoral</b> — quadriceps (straightens the knee).</li><li><b>Sciatic</b> → splits into <b>tibial</b> (pushes foot down) and <b>common fibular (peroneal)</b>, which wraps around the neck of the fibula. Injury there → <b>foot drop</b>.</li></ul>
<h3>The knee</h3>
<ul><li><b>ACL tear</b> — twisting injury, pop, rapid swelling; positive Lachman / anterior drawer test.</li><li><b>Meniscus tear</b> — twisting, pain on the joint line, locking or catching.</li><li><b>MCL</b> — injured by a blow to the outside of the knee.</li></ul>
<h3>Hip fracture</h3>
<p>Classic in older adults after a fall: the leg is <b>shortened and externally rotated</b>. Common and serious — high risk of complications, so it needs prompt surgery.</p>`,
key:['L4–L5 disc usually compresses the L5 root','S1 = ankle reflex, plantarflexion','Common fibular nerve injury → foot drop','Hip fracture: shortened, externally rotated leg'],
q:[['An L4–L5 posterolateral disc herniation usually compresses which root?',['L3','L4','L5','S1'],2,'It affects the root of the lower vertebra.'],
['Loss of the ankle reflex and weak plantarflexion suggest which root?',['L4','L5','S1','S3'],2,'S1.'],
['Foot drop after a fracture of the fibular neck injures the…',['Femoral nerve','Tibial nerve','Common fibular nerve','Obturator nerve'],2,'It wraps around the fibular neck.'],
['An older woman falls; her leg is shortened and externally rotated. Most likely?',['Knee dislocation','Hip fracture','ACL tear','Ankle sprain'],1,'Classic hip fracture posture.']],
f:[['Vertebrae count','7 C, 12 T, 5 L, sacrum, coccyx'],['Adult spinal cord ends','~L1–L2'],['L4–L5 disc compresses','L5 root'],['S1 root signs','↓ ankle reflex, weak plantarflexion'],['Foot drop nerve','Common fibular (peroneal)'],['ACL test','Lachman / anterior drawer'],['Hip fracture posture','Shortened, externally rotated']]}
]});})();
