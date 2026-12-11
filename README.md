# Clinical Skills Quiz (electrocardiogram and phlebotomy)

Personal refresher and job-readiness study. Not continuing education (CE)
credit, and not affiliated with or endorsed by the National Healthcareer
Association (NHA). Plain JavaScript, no dependencies, works offline after
the first visit. Progress saves on the device under
`nha-ekg-phlebotomy-quiz-save-v1`. Original practice questions only; no
copied NHA paid material.

## Content (Dec 11, 2026)

- **304 questions** in `data.js`, each with a why and a why-wrong for every
  distractor. Electrocardiogram 94: ekg1 Safety, Compliance and Coordinated
  Patient Care 30, ekg2 EKG Acquisition 33, ekg3 EKG Analysis and
  Interpretation 31. Phlebotomy 210, 30 each: cpt1 Fundamentals of
  Phlebotomy, cpt2 Safety and Compliance, cpt3 Patient Preparation, cpt4
  Routine Blood Collections, cpt5 Special Collections, cpt6 Processing,
  and cpt7 Original Skills Scenarios. **cpt7 honesty note:** module 7 had
  no readable lessons in the material reviewed, so cpt7 is labelled, on
  the site and here, as original skills-style practical scenarios drawing
  on the earlier phlebotomy modules. It is not claimed National
  Healthcareer Association challenge content and does not imply these
  questions came from the association. The 35 tracings below are separate.
- **159 tappable definitions** (160 merged glossary entries; the engine
  de-duplicates HIPAA, which both subject lists carry), plus a searchable
  Study tab.
- **35 real ECG tracings** in `tracings.js` + `tracings/` (35 PNGs,
  8,597,510 bytes total after lossless recompression: the fully opaque
  alpha channel was dropped and PNG compression maxed, 10,540,556 to
  8,597,510 bytes, 18.4 percent smaller, every image verified
  pixel-identical in RGB so the grid is untouched). Zoom buttons, pinch,
  drag to pan, double tap; the recorded label stays hidden until answering.
- **154 flashcards** in `flashcards.js`, 61 electrocardiogram
  (18/22/21 by module) and 93 phlebotomy (14/13/12/15/13/13/13): terms, lead
  placement, intervals and rhythms, artifacts and fixes, order of draw,
  tubes and additives, patient identification, complications, and specimen
  handling. Tap to flip, decks for all / each subject / each module /
  still learning, shuffle, previous and next, Know it and Still learning
  marks saved by stable card id (`fc-ekg-...`, `fc-cpt-...`) in the same
  save, progress counts, keyboard (arrows, space, K, L), and no flip
  animation under reduced motion. Older saves and backup codes without a
  flashcards field load unchanged, and marks ride along in new backup
  codes. Only one side of a card is ever in the page, and a front term is
  held back when it appears on the back, when the front asks what it
  means, or when its own definition shares even one distinctive word or
  number with the back (12 safe incidental front terms, 135 on backs, zero
  leaks in tests). Tapping a term never flips the card.

- **36 original schematic diagrams** in `visuals.js` (inline SVG, no
  copied images), on **240 of 304 questions** and **119 of 154 flashcards**,
  plus a labelled gallery in the Study tab. Electrocardiogram: 12-lead
  electrode placement, waveform and intervals, paper grid and
  calibration, artifacts, rhythms, heart blocks, conduction system,
  heart blood flow and valves. Phlebotomy: order of draw, tube additives,
  venipuncture angle, tourniquet and antecubital veins, capillary sites,
  identification and labeling, centrifuge and specimen appearance, blood
  culture bottles. Dec 11 coverage additions (19 diagrams): heart rate by
  age, Korotkoff sounds, OPQRST, adult CPR values, Holter / event / stress,
  coronary arteries and Bachmann bundle, Einthoven / Wilson / lead colors,
  dextrocardia and modified leads, rate methods, junctional / premature /
  paced / ischemic strips, ABO and Rh, hemostasis, chain of infection,
  sites to avoid, inversions / gauges / capillary order, urinalysis,
  smears / newborn spots / donors, cold / dark / critical / tracked
  specimens, and arterial puncture, plus a posterior torso showing leads
  V7 to V9 (blank back with no dots before answering). Of the 52 coverage
  questions 48 carry a diagram and of the 33 coverage cards 31 do; both
  posterior questions and the posterior card carry the new diagram; defense mechanisms, therapeutic
  communication, and OSHA / CLIA policy stay text only, as do older ethics
  and policy questions. The Dec 11 expansion reuses these diagrams only
  (art unchanged): 102 of its 112 questions and 30 of its 32 cards carry
  one; temperature, communication and policy, quality assurance versus
  control, basal state, and refusal stay text only. Leak
  rule: before answering, and on a flashcard front, only the blank
  version renders. Blank versions contain no text at all and drop
  answer-bearing details (electrode dots, cap colours in sequence,
  arrows, numbers, highlighted sites, the needle); the labelled version
  replaces it after answering or flipping. Assignments carry explicit
  pre and post fields keyed by stable question and card ids, so progress
  and backup codes are untouched. Landmarks, grid values, order of draw,
  tourniquet distance, and needle angle were checked against StatPearls
  and Clinical and Laboratory Standards Institute public summaries on
  Dec 11, 2026. Schematics are labelled as schematics; real tracings
  remain the PTB-XL recordings.

## Coverage pass and source flags (Dec 11, 2026)

52 original questions, 33 cards, and 24 glossary entries were appended
with new stable ids after a topics-only coverage review; no NHA questions
or text were copied. Already covered and not duplicated: amputation
electrode placement, basic pacemaker spikes, ST elevation, 300 and
six-second rate methods, order of draw, bilirubin light protection,
ammonia chilling, cold agglutinins, newborn spot saturation basics,
chain of custody definition, sharps disposal, and failed quality control.
Genuine gaps filled include age heart rates, Korotkoff, OPQRST, stress /
Holter / event preparation, coronary arteries, Bachmann bundle, Wilson
and Einthoven, lead colors, dextrocardia pattern, modified-lead protocol and labeling, 1500
and sequence calculations, junctional rhythms, premature ventricular
patterns, failure to capture, ischemia, ABO / Rh, hemostasis,
communication and defense mechanisms, OSHA versus CLIA, chain of
infection, unsuitable veins and protected arms, urinalysis, tube
inversions, gauges, full capillary order, smears, newborn screening
technique, donor criteria, pediatric volume limits, thermolabile and
photosensitive specimens, broken custody seals, critical values, and the
laboratory information system.

Values were checked Dec 11, 2026 against American Heart Association
guidance summaries, StatPearls / National Institutes of Health material,
Centers for Disease Control and Prevention CLIA material, Clinical and
Laboratory Standards Institute public summaries, manufacturer tube
summaries, and American Red Cross donor criteria. Flags: CPR uses
current guidance (100 to 120 a minute, 2 to 2.4 inches, full recoil,
pauses under 10 seconds, 30 to 2 without an advanced airway), not older
"at least 100, as deep as possible" wording a dated guide may still
carry. Pediatric heart rate ranges, urine standing time, tube inversion
counts, and donor details vary by source, manufacturer, and facility, so
the site says "about", "commonly", or "by policy" and tells the learner
the manufacturer or facility rule wins. American lead colors differ from
international colors, so printed labels are confirmed too.

Posterior leads were added Dec 11, 2026 after verification (2 questions,
1 card, 1 glossary entry, 1 diagram): V7 on the left posterior axillary
line, V8 at the tip and midscapular line of the left scapula, V9 in the
left paraspinal region, all at the same horizontal level as V6, with the
tracing relabeled when the V4 to V6 wires are moved. They are used when
posterior myocardial infarction is suspected, such as ST depression in
V1 to V3, and ST elevation of 0.5 millimeters or more in V7 to V9 can
indicate posterior injury. Sources: StatPearls, Posterior Myocardial
Infarction (NBK553168), https://www.ncbi.nlm.nih.gov:443/sites/books/NBK553168/
and the American Association of Critical-Care Nurses lead placement
reference, https://aacn.s3-us-west-2.amazonaws.com/Courses/ecg/resources/module1/Lead_Placement_for_12-Lead_ECG.pdf

## Expansion and source flags (Dec 11, 2026)

112 fresh original questions (ekg1 +3; cpt1 +17, cpt2 +16, cpt3 +17,
cpt4 +10, cpt5 +14, cpt6 +13, cpt7 +22; ekg2 33 and ekg3 31 unchanged),
32 cards, and 51 glossary entries were appended with new stable ids; no
National Healthcareer Association questions or text were copied, and a
search result containing study-guide material was not used. Cross-fragment
de-duplication dropped duplicate glossary requisition, postprandial,
bevel, and iatrogenic anemia entries, a duplicate adult cardiopulmonary
resuscitation card (the electrocardiogram card already covers it), and a
second 24-hour urine card. The new capillary vessel entry got its own id
(`capillary-vessel`; `capillary` was already capillary collection), and
peak level carries no bare "peak" alias, which would have linked
electrocardiogram peaks to a drug level. Two near-duplicate stems were
rewritten as distinct follow-on decisions rather than repeats: cpt6-q20
asks what happens after centrifuge spill decontamination (cpt2-q22 is the
immediate response), and cpt7-q10 asks about standing and driving after a
near-faint (cpt4-q28 is the mid-draw response). Remaining shared topics
(24-hour urine setup versus a missed void, cpt7 conflicts with a second
constraint) are distinct scenarios.

Sources checked Dec 11, 2026 by the content passes: American Heart
Association blood pressure and resuscitation guidance; StatPearls /
National Institutes of Health (white cells, phlebotomy, 24-hour urine);
Centers for Disease Control and Prevention (sepsis, cough etiquette, hand
hygiene, blood culture collection and contamination, specimen collection,
Category B packing, waived testing, Clostridioides difficile); Occupational
Safety and Health Administration bloodborne pathogens standard 29 CFR
1910.1030; The Joint Commission laboratory patient safety goals; Centers
for Medicare and Medicaid Services CLIA material; Clinical and Laboratory
Standards Institute public order-of-draw summary; World Health Organization
blood-drawing guidelines; American Red Cross blood types and autologous
donation; Health Resources and Services Administration newborn screening;
Substance Abuse and Mental Health Services Administration custody and
control form; American Diabetes Association postprandial timing; BD tube
guide; and laboratory references (Mayo Clinic Laboratories ammonia and cold
agglutinin, UCSF microbiology and critical values, Alberta Precision
Laboratories pediatric volume limits citing CLSI GP41, university and
children's hospital collection instructions). Flags: blood volume is a
stated rough 70 mL/kg estimate and plasma share is approximate; attempt
limits, minor consent, fasting length, antiseptic substitutes, protective
precautions, vein visualization authorization, urine preservative and
storage, semen timing, cuff pressure, newborn drying time, glucose
tolerance timing, pediatric volume percent, tube colours, donor criteria,
turnaround endpoints, centrifuge spill wait, pneumatic eligibility, drug
peak timing, critical escalation, rejection limits, infusion pause wait,
pressure duration, isolation hand hygiene, legal kit preparation, and
label-error handling are worded by facility, laboratory, manufacturer, or
stated protocol, with the governing rule named in the stem where a number
is tested. Blood pressure diagnosis, interpreters, exposure, and escalation
are worded by policy or clinician.

## Attribution and disclaimer

Real ECGs from PTB-XL 1.0.3 (Wagner et al. 2022, PhysioNet, DOI
10.13026/kfzx-aw45), CC BY 4.0. Tracings rendered for this quiz;
explanations are original, state standard criteria, and were not reviewed
by a cardiologist for this site. That credit is visible in the tracing
mode and in the site footer; `tracings-README.md` ships with the site and
carries the full citation, selection criteria, rendering notes, records
used, and caveats. Study only, never a diagnosis.

## Answer-length audit (Dec 11, 2026, enforced by the tests)

- 304 questions: correct answer longest in 78 (59 uniquely longest, 19
  ties), shortest in 95 (73 uniquely shortest), answer positions
  75/76/77/76. Chance for longest is 76, so 78 including ties (59 unique)
  is in line, and the correct answer is shortest far more often than
  longest. The 112 expansion questions alone: longest 27 (23 unique,
  chance 28), shortest 40 (36 unique), positions 27/28/29/28.
- 35 tracings: longest in 9 (0 uniquely longest, every one a tie),
  shortest in 11 (8 unique), positions 9/8/9/9.
- Choices are also shuffled at play time, so stored position is not what
  the learner sees.

## Adding questions, tracings, or cards later

1. **Stable ids forever.** Never renumber, rename, or reuse an id in
   `data.js`, `tracings.js`, or `flashcards.js`; missed lists, accuracy,
   and flashcard marks are keyed by id, so appending with new ids keeps
   every existing save and backup code working. Deleting an item is safe
   (its save entries are simply ignored), reusing its id is not.
2. Append in the same schemas: questions `{id,chapter,subject,q,
   choices:[4],answer,why,wrong:[4, null at answer]}`, tracings
   `{id,image,age,sex,label,choices:[4],answer,why,wrong}`, cards
   `{id,subject,chapter,front,back}`, glossary `{id,term,aliases,full,
   def,example}`. Module ids ekg1 to ekg3 and cpt1 to cpt7. Nothing in
   the engine hard-codes counts, so modes, decks, and accuracy follow the
   data.
3. Write original wording, spell out abbreviations, match distractor
   length and detail to the correct answer, then update the exact counts
   and audit numbers in `test-engine.js` in the same change (they are
   exact on purpose, so a silent drop never passes) and run
   `node test-engine.js`.
4. Data, tracings, and cards are network-first (`nha-clinical-quiz-v6`,
   bumped for the Dec 11 expansion); a bump is not strictly needed for
   content alone, and is required if the precache list changes. Never tell the learner to clear site data; the save
   lives there.

## Economy

Correct answer 5 coins and 10 experience points (plus streak bonuses),
wrong 2 experience points, streak milestones 5 coins at 5 and 10 at every
10, finishing a round of 5 or more 10 + 2 per full 5 questions, perfect
round of 5 or more +10. Spendable experience points exchange 5 for 1 coin;
levels run on lifetime points and never drop. Quick 10 at 7 of 10 pays at
least 49 coins (54 if the 7 come in one streak), perfect Quick 10 pays 89.
Paid cosmetics start at 25 coins, power-ups at 12. 76 cosmetics in 10
slots, 8 power-ups, fixed prices, no real money, no random boxes, and the
Clinical Challenge stakes nothing the learner owns.

## Tappable definitions (standing rule, Dec 11, 2026)

Clinical terminology is tappable same-screen wherever it appears in
descriptive text: question, choices, why, why-wrong, the expandable other
choices, tracing heading/speed/gain/credit and recorded label, home and
module headings, results, shop descriptions, progress module titles, the
definition panel itself, flashcard backs (and safe incidental terms on
fronts), and a searchable Study tab listing every glossary
definition (merged files are de-duplicated by term). Text inside a real
button or label (mode and module cards, power-up chips, aria labels) stays
plain so buttons never nest; the Study tab covers those terms. A choice row
is a tappable `div`, its letter is the real answer button, and a highlighted
term inside it is its own button, so tapping a term never picks an answer.
Term buttons stay live after answering and on removed or crossed choices.

Answer-leak rule, pre-answer only (after answering, everything links,
choices and expandable others included): a glossary entry is held back for
the whole question when its term or an alias is at least half of the
normalized correct choice (lowercased, punctuation dropped, word-boundary
match, share counted in non-space characters), or when the question itself
asks what that term means or how it is defined ("What does QNS mean",
"What is an aliquot?", "What is serum, compared with plasma?", define /
definition of / meaning of / best defines). Suppression is by entry, so
aliases go with it. Separately, in any one choice a term that is at least
half of that choice is not linked there, right or wrong, so an unlinked
correct choice never stands out against linked distractors, which matters
most for tracing diagnoses. Ordinary terminology inside a longer question
or choice stays tappable: checked against the real build files on
Dec 11, 2026, 18 of 304 questions hold back an entry, 302 choice term
buttons remain pre-answer (344 after), and tracing choices go from 18
pre-answer to 106 after, because most are bare diagnosis names.

## Tests

`node test-engine.js`: 122 checks (Dec 11, 2026) covering the economy,
power-ups, exact real-content counts and audits, image files on disk,
tappable definitions and leak suppression on questions, tracings, and
cards, diagram counts and the blank-diagram leak rule, zoom logic, flashcards clicked through in a document stub
(filters, flip, term tap, marks, keyboard, reload, shuffle, old-save and
old-backup compatibility), and full quiz, shop, Study, and tracing rounds.
