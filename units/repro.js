(()=>{
const X=d=>40+(d-1)*(520/27),Y=v=>260-v*2;
const curve=pts=>pts.map(([d,v],i)=>(i?'L':'M')+X(d).toFixed(1)+' '+Y(v).toFixed(1)).join('');
const cycle=`<svg viewBox="0 0 600 360" role="img" aria-label="Hormone levels across a 28-day menstrual cycle: FSH, LH surge, oestrogen and progesterone">
<rect x="40" y="20" width="${X(14)-40}" height="240" fill="color-mix(in srgb,#db2777 6%,transparent)"/><rect x="${X(14)}" y="20" width="${560-X(14)}" height="240" fill="color-mix(in srgb,#7c3aed 6%,transparent)"/>
<g stroke="var(--line)"><path d="M40 260H560M40 20V260"/></g><path d="M${X(14)} 20V260" stroke="var(--mut)" stroke-dasharray="5 5"/>
<path d="${curve([[1,30],[4,36],[7,34],[10,26],[12,24],[13,40],[14,48],[15,28],[18,14],[24,12],[27,18],[28,26]])}" fill="none" stroke="#0e7490" stroke-width="3"/>
<path d="${curve([[1,18],[8,18],[12,22],[13,60],[14,105],[15,48],[16,22],[20,16],[28,16]])}" fill="none" stroke="#c2410c" stroke-width="3"/>
<path d="${curve([[1,12],[5,18],[9,36],[12,72],[13,84],[14,60],[16,40],[20,52],[22,56],[25,40],[28,14]])}" fill="none" stroke="#db2777" stroke-width="3.5"/>
<path d="${curve([[1,6],[13,6],[15,14],[18,50],[21,80],[23,74],[26,34],[28,8]])}" fill="none" stroke="#7c3aed" stroke-width="3.5"/>
<g font-size="12" fill="var(--mut)">${[1,7,14,21,28].map(d=>`<text x="${X(d)}" y="278" text-anchor="middle">day ${d}</text>`).join('')}</g>
<g font-weight="500" font-size="13"><text x="${X(7)}" y="40" text-anchor="middle" fill="#db2777">Follicular phase</text><text x="${X(21)}" y="40" text-anchor="middle" fill="#7c3aed">Luteal phase</text><text x="${X(14)+12}" y="96" fill="var(--ink)">ovulation</text></g>
<g font-size="12.5" font-weight="500"><circle cx="60" cy="312" r="6" fill="#0e7490"/><text x="72" y="316" fill="var(--ink)">FSH</text><circle cx="130" cy="312" r="6" fill="#c2410c"/><text x="142" y="316" fill="var(--ink)">LH (surge triggers ovulation)</text><circle cx="360" cy="312" r="6" fill="#db2777"/><text x="372" y="316" fill="var(--ink)">Oestrogen</text><circle cx="460" cy="312" r="6" fill="#7c3aed"/><text x="472" y="316" fill="var(--ink)">Progesterone</text></g>
<text x="300" y="346" text-anchor="middle" font-size="12" fill="var(--mut)">Shape only (not to scale). Day 1 = first day of the period; a 28-day cycle shown.</text></svg>`;

OM.add({id:'repro',name:'Reproductive',n:10,c:'light-dark(#db2777,#f9a8d4)',
icon:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><circle cx="12" cy="9" r="6" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M11 15h2v7h-2zM8 18h8v2H8z"/></svg>',
wave:'M0 26C30 26 40 8 70 8S110 26 140 26 170 8 200 8 240 26 270 26 300 8 330 8 370 26 400 26',
lessons:[
{t:'The male reproductive system',m:10,img:[['penis','Male reproductive organs']],body:`
<h3>The testes</h3>
<p>Two cell types work side by side:</p>
<table><tr><th>Cell</th><th>Driven by</th><th>Job</th></tr>
<tr><td>Leydig cells (between tubules)</td><td>LH</td><td>Make <b>testosterone</b></td></tr>
<tr><td>Sertoli cells (inside tubules)</td><td>FSH</td><td>Nurse developing sperm, form the blood–testis barrier, make <b>inhibin</b> (which switches FSH off)</td></tr></table>
<p>Testosterone also feeds back to switch off GnRH and LH. That's why <b>taking anabolic steroids shrinks the testes</b> and lowers sperm production.</p>
<h3>The path of sperm</h3>
<p>Seminiferous tubules → <b>epididymis</b> (sperm mature and are stored) → <b>vas deferens</b> → ejaculatory duct → urethra. The seminal vesicles and prostate add most of the fluid. Making one sperm takes roughly two to two-and-a-half months.</p>
<p>The testes sit outside the body because sperm production needs a temperature a few degrees below core body temperature.</p>
<h3>The prostate</h3>
<ul><li><b>Benign prostatic hyperplasia (BPH)</b> — very common with age. Grows in the central (transition) zone, squeezing the urethra: weak stream, hesitancy, getting up at night to urinate.</li><li><b>Prostate cancer</b> — usually starts in the outer (peripheral) zone, so early disease often causes no symptoms. PSA is a blood test that can be raised by cancer, BPH, infection or recent ejaculation.</li></ul>
<h3>Emergencies</h3>
<p><b>Testicular torsion</b>: sudden severe testicular pain (often in teens), high-riding testis, absent cremasteric reflex. The testis can die within hours — it needs urgent surgery.</p>
<p>A painless lump in the testis needs prompt assessment for <b>testicular cancer</b>, the most common solid cancer in young men and usually very curable.</p>`,
key:['Leydig (LH) → testosterone; Sertoli (FSH) → sperm support + inhibin','Anabolic steroids shrink the testes via negative feedback','BPH = transition zone; cancer = usually peripheral zone','Torsion = surgical emergency'],
q:[['Which cells make testosterone?',['Sertoli','Leydig','Spermatogonia','Granulosa'],1,'Leydig cells respond to LH.'],
['Why do anabolic steroids shrink the testes?',['Direct toxicity','Negative feedback lowers LH and FSH','They block blood flow','They cause infection'],1,'Suppressed gonadotropins stop the testes working.'],
['Sudden severe testicular pain in a 14-year-old with a high-riding testis suggests…',['Epididymitis','Testicular torsion','Hydrocele','Varicocele'],1,'A surgical emergency.']],
f:[['Leydig cells','LH → testosterone'],['Sertoli cells','FSH → support sperm, make inhibin'],['Inhibin switches off','FSH'],['Sperm mature in','Epididymis'],['BPH zone','Transition (central)'],['Prostate cancer zone','Usually peripheral'],['Testicular torsion','Emergency — surgery within hours']]},

{t:'Female anatomy & the menstrual cycle',m:13,img:[['genital-apparatus','Female reproductive organs'],['ovary','Ovary: follicles developing and the corpus luteum'],['uterine-cycle','Uterine lining across the cycle']],fig:cycle,body:`
<p>The ovaries release an egg roughly once a month and make <b>oestrogen</b> and <b>progesterone</b>. The uterus prepares its lining (endometrium) for a possible pregnancy and sheds it if none happens.</p>
<h3>The cycle (28-day example)</h3>
<ol><li><b>Menstruation (days 1–5)</b> — the lining sheds because progesterone has fallen.</li><li><b>Follicular phase</b> — FSH grows follicles; the leading follicle makes rising <b>oestrogen</b>, which rebuilds the lining (<b>proliferative</b> phase).</li><li><b>Ovulation (~day 14)</b> — high oestrogen flips to positive feedback, causing the <b>LH surge</b>, which releases the egg about a day later.</li><li><b>Luteal phase</b> — the empty follicle becomes the <b>corpus luteum</b>, making <b>progesterone</b>, which makes the lining thick and glandular (<b>secretory</b> phase).</li><li>No pregnancy → the corpus luteum fades after about 14 days → progesterone falls → period.</li></ol>
<p>The <b>luteal phase is fairly fixed at about 14 days</b>. When cycles are longer or shorter, it's mostly the follicular phase that changes.</p>
<h3>Anatomy in one line each</h3>
<ul><li>Fertilisation usually happens in the <b>ampulla of the fallopian tube</b>.</li><li>The cervix connects uterus and vagina; its transformation zone is where cervical cancer usually starts (linked to HPV).</li></ul>
<h3>Menopause</h3>
<p>The ovaries run out of follicles; average age around 51. Oestrogen falls, so <b>FSH and LH rise</b>. Symptoms: hot flushes, sleep problems, vaginal dryness; bone loss speeds up.</p>`,
key:['Follicular phase: FSH, oestrogen, proliferative lining','LH surge triggers ovulation (~day 14 of 28)','Luteal phase: corpus luteum makes progesterone; ~14 days','Menopause: low oestrogen, high FSH/LH'],
q:[['What triggers ovulation?',['A fall in progesterone','The LH surge','A fall in FSH','hCG'],1,'High oestrogen triggers the LH surge.'],
['The corpus luteum mainly makes…',['FSH','Progesterone','Prolactin','Testosterone'],1,'Progesterone (plus some oestrogen).'],
['Which phase length is most constant between women?',['Follicular','Luteal','Menstrual','All vary equally'],1,'About 14 days.'],
['In menopause, FSH is…',['Low','High','Unchanged','Absent'],1,'Low oestrogen removes negative feedback.']],
f:[['Ovulation trigger','LH surge'],['Proliferative phase hormone','Oestrogen'],['Secretory phase hormone','Progesterone'],['Luteal phase length','~14 days'],['Usual fertilisation site','Ampulla of fallopian tube'],['Menopause labs','↓ oestrogen, ↑ FSH/LH'],['Period starts because','Progesterone falls']]},

{t:'Pregnancy & the placenta',m:13,img:[['pregnancy','Pregnancy'],['placenta','The placenta: maternal and fetal blood side by side'],['ectopic-pregnancy','Ectopic pregnancy in the fallopian tube']],body:`
<h3>From fertilisation to implantation</h3>
<p>The fertilised egg divides as it travels down the tube and implants in the uterine wall about <b>a week after fertilisation</b>. Its outer cells (trophoblast) start making <b>hCG</b>.</p>
<p><b>hCG</b> keeps the corpus luteum alive so progesterone stays high until the placenta takes over (around 10 weeks). It's the hormone detected by <b>pregnancy tests</b>.</p>
<h3>The placenta</h3>
<p>Maternal and fetal blood don't mix — they exchange across a thin barrier: oxygen, glucose and antibodies (IgG) in; CO₂ and waste out. The placenta also makes hormones (progesterone, oestrogen, hPL). Many drugs, alcohol and some infections can cross it.</p>
<h3>How the mother's body changes</h3>
<ul><li>Blood volume rises a lot (roughly 40–50%), plasma more than red cells → mild <b>dilutional anaemia</b>.</li><li>Cardiac output ↑, heart rate ↑, blood pressure dips mid-pregnancy.</li><li>GFR ↑ → creatinine normally falls.</li><li>Breathing ↑ → mild respiratory alkalosis.</li><li>Blood becomes <b>more likely to clot</b> → higher risk of DVT and PE.</li></ul>
<h3>Problems to recognise</h3>
<ul><li><b>Ectopic pregnancy</b> — implants outside the uterus, usually in the fallopian tube. Positive test + abdominal pain ± vaginal bleeding. Can rupture and cause life-threatening bleeding. <b>Any person of reproductive age with abdominal pain needs a pregnancy test.</b></li><li><b>Pre-eclampsia</b> — new high blood pressure <b>after 20 weeks</b> with protein in urine or signs of organ involvement (headache, vision changes, upper abdominal pain). Can progress to seizures (eclampsia).</li><li><b>Gestational diabetes</b> — high glucose in pregnancy; increases risk of a large baby and later type 2 diabetes.</li><li><b>Bleeding in later pregnancy</b> — painless bleeding suggests a low-lying placenta (placenta praevia); painful bleeding with a hard uterus suggests placental abruption.</li></ul>`,
key:['hCG keeps the corpus luteum going; detected by pregnancy tests','Pregnancy: ↑ blood volume, ↑ CO, ↑ GFR, hypercoagulable','Ectopic: pain + positive test — test everyone of reproductive age with abdominal pain','Pre-eclampsia: new hypertension after 20 weeks + proteinuria or organ signs'],
q:[['What does hCG do in early pregnancy?',['Triggers ovulation','Keeps the corpus luteum making progesterone','Starts labour','Makes milk'],1,'It rescues the corpus luteum.'],
['Creatinine in normal pregnancy tends to…',['Rise','Fall','Stay the same','Double'],1,'GFR rises, so creatinine falls.'],
['Most ectopic pregnancies occur in the…',['Ovary','Cervix','Fallopian tube','Abdomen'],2,'The tube is by far the most common site.'],
['New hypertension at 32 weeks with proteinuria suggests…',['Gestational diabetes','Pre-eclampsia','Placenta praevia','Normal pregnancy'],1,'After 20 weeks with protein in urine.']],
f:[['Pregnancy test hormone','hCG'],['hCG role','Maintains corpus luteum'],['Placenta takes over progesterone','~10 weeks'],['Antibody that crosses placenta','IgG'],['Pre-eclampsia','New HTN after 20 weeks + proteinuria/organ signs'],['Commonest ectopic site','Fallopian tube'],['Painless late bleeding','Placenta praevia']]},

{t:'Common gynaecological conditions',m:12,body:`
<h3>Polycystic ovary syndrome (PCOS)</h3>
<p>Very common. Diagnosed (Rotterdam criteria) by <b>2 of 3</b>: irregular or absent ovulation, signs of high androgens (acne, excess hair, or high testosterone on blood tests), and polycystic-looking ovaries on ultrasound — after ruling out other causes. Linked to insulin resistance, weight gain and type 2 diabetes, and is a common cause of difficulty getting pregnant.</p>
<h3>Endometriosis</h3>
<p>Tissue like the uterine lining grows <b>outside</b> the uterus (ovaries, pelvis). It bleeds with each cycle, causing <b>painful periods</b>, pain during sex, chronic pelvic pain and fertility problems. Often takes years to diagnose; laparoscopy can confirm it.</p>
<h3>Fibroids (leiomyomas)</h3>
<p>Benign smooth-muscle tumours of the uterus. Very common; can cause <b>heavy periods</b> (→ iron-deficiency anaemia), pressure symptoms, or none. They tend to shrink after menopause.</p>
<h3>Sexually transmitted infections</h3>
<ul><li><b>Chlamydia</b> — the most common bacterial STI; often <b>no symptoms</b>. Untreated, it can cause pelvic inflammatory disease, infertility and ectopic pregnancy.</li><li><b>Gonorrhoea</b> — similar complications; growing antibiotic resistance.</li><li><b>HPV</b> — causes most cervical cancers; prevented by vaccination and caught early by cervical screening.</li></ul>
<h3>Cervical cancer screening</h3>
<p>Screening looks for high-risk HPV and abnormal cells so changes can be treated <b>before</b> cancer develops. Ages and intervals vary by country.</p>
<h3>Red flags</h3>
<ul><li>Bleeding after menopause → must be investigated (endometrial cancer).</li><li>Bleeding after sex or between periods → needs assessment of the cervix.</li><li>Persistent bloating, early fullness, pelvic pain in older women → consider ovarian cancer.</li></ul>`,
key:['PCOS: 2 of 3 — anovulation, high androgens, polycystic ovaries','Endometriosis: painful periods, painful sex, infertility','Chlamydia is often silent but can cause infertility','Post-menopausal bleeding always needs investigation'],
q:[['PCOS diagnosis requires…',['All three Rotterdam features','2 of 3 Rotterdam features','Only an ultrasound','Only high testosterone'],1,'Any 2 of 3, after excluding other causes.'],
['Painful periods, painful sex and difficulty conceiving suggest…',['Fibroids','Endometriosis','PCOS','Menopause'],1,'Classic endometriosis triad.'],
['The most common bacterial STI is…',['Syphilis','Gonorrhoea','Chlamydia','Trichomonas'],2,'Chlamydia — often without symptoms.'],
['Bleeding after menopause must be investigated for…',['Fibroids only','Endometrial cancer','PCOS','Normal variation'],1,'It is endometrial cancer until proven otherwise.']],
f:[['PCOS criteria','2 of 3: anovulation, hyperandrogenism, polycystic ovaries'],['Endometriosis','Endometrial-type tissue outside uterus'],['Fibroids','Benign smooth-muscle tumours; heavy periods'],['Commonest bacterial STI','Chlamydia'],['Cervical cancer cause','High-risk HPV'],['Post-menopausal bleeding','Investigate for endometrial cancer']]}
]});})();
