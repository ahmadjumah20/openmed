(()=>{const {lab}=OM;
const neuron=`<svg viewBox="-90 0 700 340" role="img" aria-label="A neuron with dendrites, cell body, axon hillock, myelinated axon with nodes of Ranvier, and axon terminals">
<defs><radialGradient id="nso" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#c7cdf7"/><stop offset="1" stop-color="#5b63c9"/></radialGradient></defs>
<g fill="none" stroke="#4a51a8" stroke-linecap="round"><g stroke-width="6"><path d="M60 170L10 120M60 170L0 180M60 170L20 230M60 170L70 100M60 170L80 240"/></g><g stroke-width="3"><path d="M10 120L-20 100M10 120L-10 86M0 180L-34 170M0 180L-26 204M20 230L-6 256M20 230L24 266M70 100L56 70M70 100L94 76M80 240L70 276M80 240L106 268"/></g></g>
<path d="M30 170C30 130 90 120 108 150C126 180 104 220 66 218C40 216 30 196 30 170Z" fill="url(#nso)" stroke="#2f3590" stroke-width="3"/><circle cx="72" cy="168" r="16" fill="#2f3590"/><circle cx="76" cy="164" r="5" fill="#c7cdf7"/>
<path d="M106 166L134 170" stroke="#4a51a8" stroke-width="9" stroke-linecap="round"/>
<path d="M134 170H470" stroke="#4a51a8" stroke-width="6"/>
${[150,214,278,342,406].map(x=>`<rect x="${x}" y="154" width="54" height="32" rx="16" fill="#f4efe1" stroke="#b9a68c" stroke-width="2"/>`).join('')}
<g fill="none" stroke="#4a51a8" stroke-width="4" stroke-linecap="round"><path d="M470 170L520 130M470 170L530 170M470 170L520 214M520 130L550 110M520 130L548 140M530 170L566 160M530 170L562 190M520 214L548 232M520 214L540 246"/></g>
<g fill="#e7b84a" stroke="#8a6d00" stroke-width="1.5">${[[550,110],[548,140],[566,160],[562,190],[548,232],[540,246]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7"/>`).join('')}</g>
<path d="M150 230H520" stroke="#c2410c" stroke-width="2.5" marker-end="url(#nar)"/><text x="335" y="252" text-anchor="middle" font-size="12.5" fill="var(--mut)">signal travels this way · jumps node to node (saltatory)</text>
<defs><marker id="nar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#c2410c"/></marker></defs>
<g>${lab(-82,30,'Dendrites (receive)',40,108)}${lab(-82,300,'Cell body + nucleus',72,200)}${lab(330,322,'Axon hillock (starts AP)',118,174,'end')}
${lab(560,40,'Myelin (Schwann cell / oligodendrocyte)',240,156,'end')}${lab(470,110,'Node of Ranvier',278,166,'end')}${lab(602,300,'Axon terminals → synapse',552,236,'end')}</g></svg>`;
const brain=`<svg viewBox="-90 0 760 420" role="img" aria-label="Side view of the brain with frontal, parietal, temporal and occipital lobes, cerebellum and brainstem">
<defs><clipPath id="ncl"><path d="M70 210C60 120 140 40 260 40C380 36 470 90 480 180C486 240 450 280 400 290C380 300 340 300 320 296C300 310 250 312 220 300C170 300 120 290 90 260C76 246 70 230 70 210Z"/></clipPath></defs>
<path d="M336 286C330 320 326 360 322 410H362C360 360 362 320 368 290Z" fill="#d6c2a8" stroke="#8d7556" stroke-width="2.5"/>
<ellipse cx="410" cy="318" rx="76" ry="44" fill="#c9b3e6" stroke="#6b4c94" stroke-width="2.5"/><g fill="none" stroke="#8d6cb8" stroke-width="2">${[-24,-12,0,12,24].map(d=>`<path d="M${346} ${318+d}C380 ${308+d} 440 ${308+d} 476 ${318+d}"/>`).join('')}</g>
<g clip-path="url(#ncl)"><path d="M0 0H300C285 120 270 180 250 250L150 250L0 300Z" fill="#8ec5e8"/><path d="M300 0H430L440 230L330 210L250 250C270 180 285 120 300 0Z" fill="#f2c48b"/><path d="M430 0H600V400H420L440 230Z" fill="#e8a3b8"/><path d="M0 300L150 250L330 210L440 230L420 400H0Z" fill="#a7d7a0"/>
<path d="M274 50C262 130 248 190 232 248" fill="none" stroke="#c0392b" stroke-width="10" opacity=".35"/><path d="M322 48C310 130 296 190 280 238" fill="none" stroke="#2f6fd0" stroke-width="10" opacity=".35"/></g>
<path d="M70 210C60 120 140 40 260 40C380 36 470 90 480 180C486 240 450 280 400 290C380 300 340 300 320 296C300 310 250 312 220 300C170 300 120 290 90 260C76 246 70 230 70 210Z" fill="none" stroke="#5a4a3a" stroke-width="3"/>
<g fill="none" stroke="#5a4a3a" stroke-width="2.5"><path d="M300 42C286 120 272 180 252 250"/><path d="M150 252C220 240 280 222 330 210"/><path d="M430 72C436 140 440 190 440 230"/></g>
<g fill="none" stroke="#5a4a3a" stroke-width="1.3" opacity=".45"><path d="M110 150C150 130 200 150 230 120M120 200C160 180 200 210 240 180M340 100C370 120 400 110 420 140M360 170C390 160 410 190 430 200M190 280C230 270 280 280 320 262"/></g>
<circle cx="182" cy="232" r="9" fill="#fff" stroke="#1d3660" stroke-width="3"/><circle cx="356" cy="232" r="9" fill="#fff" stroke="#1d5c26" stroke-width="3"/>
<g font-weight="500" font-size="15" fill="#22303c" text-anchor="middle"><text x="170" y="140">Frontal</text><text x="370" y="130">Parietal</text><text x="462" y="150" font-size="12" transform="rotate(80 462 150)">Occipital</text><text x="270" y="282">Temporal</text></g>
<g>${lab(-82,40,'Primary motor cortex',262,90)}<text x="-82" y="58" font-size="12" fill="var(--mut)">precentral gyrus</text>${lab(-82,230,'Broca\'s area · speech output',176,232)}${lab(-82,340,'Lateral (Sylvian) fissure',190,246)}
${lab(662,30,'Primary sensory cortex',318,80,'end')}<text x="662" y="48" text-anchor="end" font-size="12" fill="var(--mut)">postcentral gyrus</text>${lab(662,110,'Central sulcus',294,70,'end')}${lab(662,250,'Wernicke\'s area',362,234,'end')}${lab(662,330,'Cerebellum',470,318,'end')}${lab(662,400,'Brainstem',360,380,'end')}<text x="662" y="268" text-anchor="end" font-size="12" fill="var(--mut)">understanding language</text><text x="662" y="348" text-anchor="end" font-size="12" fill="var(--mut)">balance & coordination</text></g></svg>`;

OM.add({id:'neuro',name:'Neuroscience',n:7,c:'light-dark(#4338ca,#a5b4fc)',
icon:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M9 3a3 3 0 0 0-3 3 3 3 0 0 0-2.5 4.4A3.5 3.5 0 0 0 5 17a3 3 0 0 0 4 3.6V3.2zM15 3a3 3 0 0 1 3 3 3 3 0 0 1 2.5 4.4A3.5 3.5 0 0 1 19 17a3 3 0 0 1-4 3.6V3.2z"/></svg>',
wave:'M0 24H40L48 24L56 6L64 30L72 24H130L138 24L146 6L154 30L162 24H220L228 24L236 6L244 30L252 24H310L318 24L326 6L334 30L342 24H400',
lessons:[
{t:'Neurons, action potentials & synapses',m:12,fig:neuron,body:`
<p>A neuron receives signals on its <b>dendrites</b>, adds them up at the <b>axon hillock</b>, and if the total reaches threshold, fires an <b>action potential</b> down the axon.</p>
<h3>The action potential</h3>
<ol><li>Resting: about <b>−70 mV</b>.</li><li>Threshold (around −55 mV) is reached → voltage-gated <b>Na⁺ channels open</b>, Na⁺ rushes in → depolarisation (inside goes positive).</li><li>Na⁺ channels inactivate and <b>K⁺ channels open</b>, K⁺ flows out → repolarisation.</li><li>A brief overshoot below rest (hyperpolarisation), then the Na⁺/K⁺ pump restores the gradients.</li></ol>
<p>During the <b>refractory period</b> the neuron can't fire again straight away, which keeps signals moving one way. Local anaesthetics like lidocaine work by blocking Na⁺ channels.</p>
<h3>Myelin</h3>
<p>Myelin insulates the axon so the signal jumps between gaps (<b>nodes of Ranvier</b>) — much faster. <b>Schwann cells</b> make myelin in the peripheral nerves; <b>oligodendrocytes</b> do it in the brain and spinal cord.</p>
<ul><li><b>Multiple sclerosis</b> — immune attack on CNS myelin.</li><li><b>Guillain–Barré syndrome</b> — attack on peripheral myelin, often after an infection; causes ascending weakness and lost reflexes.</li></ul>
<h3>The synapse</h3>
<p>When the signal reaches the terminal, <b>Ca²⁺ enters</b> and triggers release of neurotransmitter into the gap. It binds receptors on the next cell, then is broken down or taken back up.</p>
<table><tr><th>Neurotransmitter</th><th>Role</th></tr><tr><td>Glutamate</td><td>Main excitatory transmitter in the brain</td></tr><tr><td>GABA</td><td>Main inhibitory transmitter (benzodiazepines boost it)</td></tr><tr><td>Acetylcholine</td><td>Nerve-to-muscle junction; parasympathetic; memory</td></tr><tr><td>Dopamine</td><td>Movement, reward (lost in Parkinson disease)</td></tr><tr><td>Serotonin</td><td>Mood, sleep, gut (SSRIs raise it)</td></tr><tr><td>Noradrenaline</td><td>Alertness; sympathetic system</td></tr></table>
<p><b>Myasthenia gravis</b>: antibodies block acetylcholine receptors at the muscle, causing weakness that worsens with use (droopy eyelids, double vision).</p>`,
key:['Na⁺ in = depolarise; K⁺ out = repolarise','Myelin: Schwann cells (PNS), oligodendrocytes (CNS)','MS = CNS demyelination; Guillain–Barré = PNS','Glutamate excites, GABA inhibits; myasthenia = anti-ACh-receptor'],
q:[['The rising phase of the action potential is due to…',['K⁺ leaving','Na⁺ entering','Cl⁻ entering','Ca²⁺ leaving'],1,'Voltage-gated Na⁺ channels open.'],
['Which cells make myelin in the brain?',['Schwann cells','Oligodendrocytes','Astrocytes','Microglia'],1,'Oligodendrocytes myelinate CNS axons.'],
['Weakness that worsens with repeated use and droopy eyelids suggest…',['Multiple sclerosis','Myasthenia gravis','Parkinson disease','Guillain–Barré'],1,'Antibodies against ACh receptors cause fatigable weakness.'],
['The main inhibitory neurotransmitter in the brain is…',['Glutamate','GABA','Dopamine','Acetylcholine'],1,'GABA.']],
f:[['Depolarisation ion','Na⁺ in'],['Repolarisation ion','K⁺ out'],['CNS myelin cells','Oligodendrocytes'],['PNS myelin cells','Schwann cells'],['Triggers transmitter release','Ca²⁺ influx'],['Main excitatory transmitter','Glutamate'],['Myasthenia gravis target','Acetylcholine receptors']]},

{t:'Brain anatomy & function',m:12,fig:brain,body:`
<h3>The lobes</h3>
<table><tr><th>Lobe</th><th>Main jobs</th><th>Damage causes</th></tr>
<tr><td>Frontal</td><td>Movement (motor cortex), planning, personality, speech output (Broca's area)</td><td>Weakness, personality change, poor judgement, expressive aphasia</td></tr>
<tr><td>Parietal</td><td>Touch and body sense (sensory cortex), spatial awareness</td><td>Numbness; neglect of one side (usually right parietal → left neglect)</td></tr>
<tr><td>Temporal</td><td>Hearing, memory (hippocampus), understanding language (Wernicke's)</td><td>Memory loss, receptive aphasia</td></tr>
<tr><td>Occipital</td><td>Vision</td><td>Visual field loss</td></tr></table>
<h3>Language</h3>
<p>In most people (nearly all right-handers) language lives in the <b>left</b> hemisphere.</p>
<ul><li><b>Broca's aphasia</b> — speech is slow and effortful but understanding is fairly good.</li><li><b>Wernicke's aphasia</b> — speech flows but makes little sense, and understanding is poor.</li></ul>
<h3>Motor and sensory maps</h3>
<p>Each hemisphere controls the <b>opposite</b> side of the body. Along the motor and sensory strips the body is mapped upside-down (the "homunculus"): the leg sits near the midline at the top, and the face and hand sit lower on the side. This explains stroke patterns later.</p>
<h3>Deeper structures</h3>
<ul><li><b>Cerebellum</b> — coordination and balance. Damage causes clumsiness on the <b>same</b> side, unsteady walking, intention tremor.</li><li><b>Basal ganglia</b> — start and smooth movement. In <b>Parkinson disease</b>, dopamine neurons of the substantia nigra die → resting tremor, rigidity, slow movement.</li><li><b>Thalamus</b> — relay station for almost all sensation.</li><li><b>Brainstem</b> — breathing, heart rate, consciousness, and cranial nerve nuclei.</li></ul>
<h3>Coverings and fluid</h3>
<p>The brain is wrapped in three <b>meninges</b>: dura, arachnoid and pia. Cerebrospinal fluid (CSF) is made by the choroid plexus in the ventricles and flows around the brain and cord before being reabsorbed.</p>`,
key:['Frontal: motor, Broca, personality; temporal: memory, Wernicke','Language is left-sided in most people','Cerebellum = same side; cortex = opposite side','Parkinson = substantia nigra dopamine loss'],
q:[['Slow, effortful speech with good understanding suggests damage to…',['Wernicke\'s area','Broca\'s area','Occipital lobe','Cerebellum'],1,'Expressive (Broca\'s) aphasia.'],
['Left cerebellar damage causes clumsiness on which side?',['Left','Right','Both','Neither'],0,'The cerebellum works on the same side.'],
['Parkinson disease is caused by loss of dopamine neurons in the…',['Hippocampus','Substantia nigra','Thalamus','Cerebellum'],1,'Substantia nigra pars compacta.']],
f:[['Broca\'s area lobe','Frontal'],['Wernicke\'s area lobe','Temporal'],['Primary motor cortex','Precentral gyrus'],['Primary sensory cortex','Postcentral gyrus'],['Cerebellum lesion side','Same side (ipsilateral)'],['Parkinson triad','Resting tremor, rigidity, bradykinesia'],['Meninges (out → in)','Dura, arachnoid, pia']]},

{t:'Spinal cord, tracts & UMN vs LMN',m:12,body:`
<h3>Three tracts you must know</h3>
<table><tr><th>Tract</th><th>Carries</th><th>Crosses over</th></tr>
<tr><td>Dorsal columns</td><td>Fine touch, vibration, joint position</td><td>In the <b>medulla</b></td></tr>
<tr><td>Spinothalamic</td><td>Pain and temperature</td><td>In the <b>spinal cord</b>, within 1–2 levels of entry</td></tr>
<tr><td>Corticospinal</td><td>Voluntary movement</td><td>In the <b>medulla</b> (pyramids)</td></tr></table>
<p><b>Brown-Séquard syndrome</b> (half the cord cut): same-side weakness and loss of vibration/position sense, but <b>opposite-side</b> loss of pain and temperature.</p>
<h3>Upper vs lower motor neuron</h3>
<p>Upper motor neurons run from the cortex down the cord; lower motor neurons run from the cord to the muscle.</p>
<table><tr><th>Sign</th><th>UMN lesion</th><th>LMN lesion</th></tr>
<tr><td>Tone</td><td>Increased (spastic)</td><td>Decreased (floppy)</td></tr>
<tr><td>Reflexes</td><td>Brisk</td><td>Reduced or absent</td></tr>
<tr><td>Plantar response</td><td>Up-going (Babinski)</td><td>Down-going</td></tr>
<tr><td>Wasting</td><td>Little</td><td>Marked</td></tr>
<tr><td>Fasciculations</td><td>No</td><td>Yes</td></tr></table>
<p>Examples: stroke = UMN. Peripheral nerve injury = LMN. <b>ALS (motor neurone disease)</b> shows both.</p>
<h3>Reflexes and their roots</h3>
<table><tr><td>Biceps</td><td>C5–C6</td></tr><tr><td>Triceps</td><td>C7</td></tr><tr><td>Knee</td><td>L3–L4</td></tr><tr><td>Ankle</td><td>S1</td></tr></table>
<h3>Red flag: cauda equina syndrome</h3>
<p>Compression of the nerve roots below the cord: back pain with <b>saddle numbness</b>, new bladder or bowel problems, and leg weakness. An emergency needing urgent MRI.</p>`,
key:['Dorsal columns & corticospinal cross in the medulla; spinothalamic crosses in the cord','UMN: spastic, brisk, Babinski; LMN: floppy, absent reflexes, wasting, fasciculations','Knee L3–L4, ankle S1, biceps C5–C6, triceps C7','Saddle numbness + bladder change = cauda equina emergency'],
q:[['Pain and temperature fibres cross over…',['In the medulla','In the spinal cord near entry','In the thalamus','They don\'t cross'],1,'Spinothalamic fibres cross within 1–2 segments.'],
['Spasticity, brisk reflexes and an up-going plantar suggest…',['LMN lesion','UMN lesion','Muscle disease','Neuromuscular junction disease'],1,'Classic UMN signs.'],
['The ankle reflex tests which root?',['L4','L5','S1','C7'],2,'Ankle jerk = S1.'],
['Back pain with saddle numbness and urinary retention suggests…',['Simple sciatica','Cauda equina syndrome','Muscle strain','Kidney stone'],1,'A surgical emergency.']],
f:[['Dorsal columns carry','Fine touch, vibration, proprioception'],['Spinothalamic carries','Pain and temperature'],['Corticospinal crosses at','Medullary pyramids'],['UMN signs','Spasticity, hyperreflexia, Babinski'],['LMN signs','Flaccid, areflexia, wasting, fasciculations'],['Knee reflex root','L3–L4'],['Ankle reflex root','S1']]},

{t:'The cranial nerves',m:12,body:`
<table><tr><th>#</th><th>Nerve</th><th>Main job</th><th>Quick test</th></tr>
<tr><td>I</td><td>Olfactory</td><td>Smell</td><td>Identify a smell</td></tr>
<tr><td>II</td><td>Optic</td><td>Vision</td><td>Acuity, fields, pupil reaction</td></tr>
<tr><td>III</td><td>Oculomotor</td><td>Most eye movements, lifts eyelid, constricts pupil</td><td>Follow a target</td></tr>
<tr><td>IV</td><td>Trochlear</td><td>Superior oblique (look down and in)</td><td>Follow a target</td></tr>
<tr><td>V</td><td>Trigeminal</td><td>Face sensation, chewing</td><td>Light touch on face; clench jaw</td></tr>
<tr><td>VI</td><td>Abducens</td><td>Lateral rectus (look out)</td><td>Look to the side</td></tr>
<tr><td>VII</td><td>Facial</td><td>Facial expression, taste front ⅔ of tongue</td><td>Raise eyebrows, smile, close eyes</td></tr>
<tr><td>VIII</td><td>Vestibulocochlear</td><td>Hearing, balance</td><td>Whisper test</td></tr>
<tr><td>IX</td><td>Glossopharyngeal</td><td>Swallowing, gag (sensory), taste back ⅓</td><td>Gag reflex</td></tr>
<tr><td>X</td><td>Vagus</td><td>Palate, voice, parasympathetic to heart/gut</td><td>Say "ah" — uvula deviates away from a lesion</td></tr>
<tr><td>XI</td><td>Accessory</td><td>Sternocleidomastoid, trapezius</td><td>Shrug, turn head</td></tr>
<tr><td>XII</td><td>Hypoglossal</td><td>Tongue movement</td><td>Stick out tongue — it points <b>toward</b> the lesion</td></tr></table>
<h3>Clinical patterns</h3>
<ul><li><b>CN III palsy</b> — eye "down and out", droopy lid, possibly a dilated pupil. A <b>dilated pupil</b> with a III palsy can mean compression (e.g. aneurysm) — urgent.</li><li><b>CN VI palsy</b> — can't look outward; double vision looking to that side. Can be an early sign of raised intracranial pressure.</li><li><b>Facial weakness: stroke vs Bell's palsy.</b> The forehead gets input from both hemispheres. A stroke (UMN) <b>spares the forehead</b>. Bell's palsy (LMN, the nerve itself) paralyses the <b>whole half</b> of the face, including the forehead.</li></ul>`,
key:['III: down-and-out eye, ptosis, ± dilated pupil','Tongue points toward a XII lesion; uvula away from a X lesion','UMN facial weakness spares the forehead','Bell\'s palsy = whole half of face'],
q:[['A patient can\'t wrinkle the forehead or close the eye on one side, and can\'t smile on that side. Most likely?',['Stroke','Bell\'s palsy','Trigeminal neuralgia','CN III palsy'],1,'LMN facial palsy affects the whole half of the face.'],
['Eye "down and out" with a droopy eyelid suggests a lesion of…',['CN IV','CN VI','CN III','CN VII'],2,'Oculomotor palsy.'],
['The tongue deviates to the right on protrusion. Which side is the XII lesion?',['Left','Right','Both','Can\'t tell'],1,'The tongue points toward the weak side.']],
f:[['CN III','Oculomotor — most eye movements, eyelid, pupil'],['CN IV','Trochlear — superior oblique'],['CN VI','Abducens — lateral rectus'],['CN VII','Facial — expression, taste front ⅔'],['CN XII lesion: tongue deviates','Toward the lesion'],['Forehead-sparing facial weakness','UMN lesion (e.g. stroke)'],['CN V','Trigeminal — face sensation, chewing']]},

{t:'Stroke & the brain\'s blood supply',m:13,body:`
<p>The brain is supplied by the two internal carotids (front) and two vertebral arteries (back), joined at the base by the <b>circle of Willis</b>.</p>
<h3>Which artery → which deficit</h3>
<table><tr><th>Artery</th><th>Typical deficit (opposite side)</th></tr>
<tr><td>Anterior cerebral (ACA)</td><td>Leg weakness and numbness &gt; arm</td></tr>
<tr><td>Middle cerebral (MCA)</td><td>Face and arm weakness &gt; leg; <b>aphasia</b> if left (dominant) side; <b>neglect</b> if right side</td></tr>
<tr><td>Posterior cerebral (PCA)</td><td>Loss of the same half of vision in both eyes (homonymous hemianopia), often sparing the centre</td></tr>
<tr><td>Posterior circulation (vertebrobasilar)</td><td>Vertigo, double vision, slurred speech, unsteadiness, crossed signs</td></tr></table>
<p>This fits the homunculus: MCA covers the side of the brain (face and arm), ACA covers the midline (leg).</p>
<h3>Types</h3>
<ul><li><b>Ischaemic</b> (most strokes, roughly 85%) — a clot blocks an artery: from the heart (often atrial fibrillation), from atherosclerosis in the carotids, or small-vessel disease.</li><li><b>Haemorrhagic</b> — bleeding into the brain (often high blood pressure) or around it (subarachnoid haemorrhage).</li><li><b>TIA</b> — symptoms that fully resolve, usually within an hour, with no infarct. A warning sign: stroke risk is highest in the following days.</li></ul>
<h3>Recognise it fast</h3>
<p><b>BE-FAST</b>: Balance, Eyes, Face drooping, Arm weakness, Speech difficulty, Time to call emergency services. "Time is brain" — clot-busting and clot-retrieval treatments only work within limited time windows.</p>
<p>A <b>CT scan first</b> rules out bleeding, because clot-busting treatment would be dangerous in a haemorrhage.</p>
<h3>Subarachnoid haemorrhage</h3>
<p>Usually a burst <b>berry aneurysm</b>: a sudden "<b>thunderclap</b>" headache — the worst ever, peaking within a minute — often with neck stiffness, vomiting, or collapse.</p>
<h3>Biggest modifiable risk factor</h3>
<p><b>High blood pressure</b>. Others: atrial fibrillation, smoking, diabetes, high cholesterol.</p>`,
key:['MCA: face/arm > leg, aphasia (left) or neglect (right)','ACA: leg > arm; PCA: homonymous hemianopia','CT first to exclude haemorrhage','Thunderclap headache = think subarachnoid haemorrhage'],
q:[['Right arm and face weakness with difficulty speaking suggests which artery?',['Right MCA','Left MCA','Left ACA','Right PCA'],1,'Left hemisphere (opposite side) + language = left MCA.'],
['Weakness mainly of the left leg suggests…',['Right ACA','Left ACA','Right MCA','Basilar artery'],0,'ACA supplies the midline leg area; the opposite hemisphere.'],
['Why is CT done before clot-busting treatment?',['To find the clot','To rule out bleeding','To check the heart','To measure blood pressure'],1,'Thrombolysis in a haemorrhage would be catastrophic.'],
['A sudden "worst headache of life" peaking within a minute suggests…',['Migraine','Tension headache','Subarachnoid haemorrhage','Sinusitis'],2,'Thunderclap headache needs urgent assessment.']],
f:[['MCA stroke','Face & arm > leg; aphasia or neglect'],['ACA stroke','Leg > arm'],['PCA stroke','Homonymous hemianopia'],['First scan in acute stroke','Non-contrast CT (rule out bleed)'],['Thunderclap headache','Subarachnoid haemorrhage (berry aneurysm)'],['BE-FAST','Balance, Eyes, Face, Arm, Speech, Time'],['Top modifiable stroke risk','Hypertension']]}
]});})();
