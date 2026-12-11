/* Real ECG tracings from PTB-XL 1.0.3 (Wagner et al. 2022,
   DOI 10.13026/kfzx-aw45), CC BY 4.0. See tracings-README.md for full
   attribution, selection criteria and disclaimer. Stable ids: never
   renumber or reuse an id. */
window.TRACINGS = [
  {
    "id": "ptbxl-00791",
    "image": "tracings/ecg-00791.png",
    "age": 32,
    "sex": "female",
    "label": "Normal sinus rhythm",
    "choices": [
      "Sinus tachycardia",
      "Sinus bradycardia",
      "Normal sinus rhythm",
      "Atrial fibrillation"
    ],
    "answer": 2,
    "why": "Rate about 80 beats a minute, regular, with an upright P wave in lead II before every narrow QRS and a steady PR interval. That is the standard picture of normal sinus rhythm. Check the lead II rhythm strip first, then confirm nothing focal stands out in the chest leads.",
    "wrong": [
      "Sinus tachycardia needs a sinus rate over 100 beats a minute. This rate is well under that.",
      "Sinus bradycardia needs a sinus rate under 60 beats a minute. This rate is above that cutoff.",
      null,
      "Atrial fibrillation has no consistent P wave before each QRS and the R to R gaps vary with no pattern. Here the P waves are consistent and the rhythm is regular."
    ]
  },
  {
    "id": "ptbxl-03487",
    "image": "tracings/ecg-03487.png",
    "age": 50,
    "sex": "male",
    "label": "Sinus tachycardia",
    "choices": [
      "Sinus tachycardia",
      "Atrial fibrillation",
      "Atrial flutter",
      "Normal sinus rhythm"
    ],
    "answer": 0,
    "why": "A regular narrow complex rhythm at about 109 beats a minute, with a consistent P wave before each QRS in lead II. Over 100 beats a minute with sinus P waves is sinus tachycardia. At this speed the P wave can crowd the T wave before it, so march out the lead II strip carefully.",
    "wrong": [
      null,
      "Atrial fibrillation is irregularly irregular with no consistent P waves. This rhythm is regular, with the same P wave before each QRS.",
      "Flutter shows a sawtooth baseline, best seen in II, III and aVF, instead of separate P waves. That sawtooth is not here.",
      "The rhythm is sinus, but normal sinus rhythm tops out at 100 beats a minute and this tracing runs faster than that."
    ]
  },
  {
    "id": "ptbxl-19261",
    "image": "tracings/ecg-19261.png",
    "age": 55,
    "sex": "female",
    "label": "Sinus bradycardia",
    "choices": [
      "Atrial fibrillation",
      "Normal sinus rhythm",
      "First-degree AV block",
      "Sinus bradycardia"
    ],
    "answer": 3,
    "why": "A regular rhythm at about 43 beats a minute with an upright P wave in lead II before every narrow QRS. Under 60 beats a minute with sinus P waves is sinus bradycardia. Count the large boxes between R waves on the rhythm strip to see how slow it is.",
    "wrong": [
      "Atrial fibrillation has no consistent P waves and irregular R to R gaps. Here each QRS has the same upright P wave in front of it.",
      "The rhythm is sinus, but normal sinus rhythm starts at 60 beats a minute and this tracing runs slower than that.",
      "First degree block is about a long PR interval, over 0.20 seconds, not about a slow rate. The PR interval here is not prolonged.",
      null
    ]
  },
  {
    "id": "ptbxl-12056",
    "image": "tracings/ecg-12056.png",
    "age": 70,
    "sex": "male",
    "label": "Atrial fibrillation",
    "choices": [
      "Atrial flutter",
      "Atrial fibrillation",
      "Normal sinus rhythm",
      "Sinus tachycardia"
    ],
    "answer": 1,
    "why": "The R to R gaps change from beat to beat with no repeating pattern, and there is no consistent P wave before the QRS complexes. That irregularly irregular rhythm without P waves is atrial fibrillation. The lead II rhythm strip shows it best. Do not judge this one from a single 2.5 second lead.",
    "wrong": [
      "Flutter has an organized sawtooth baseline and often a regular ventricular response. This baseline has no sawtooth and the response is irregular.",
      null,
      "Normal sinus rhythm needs a consistent P wave before each QRS and a regular rate. Neither is present here.",
      "Sinus tachycardia is regular with the same P wave before each QRS. This rhythm is irregularly irregular, whatever the average rate."
    ]
  },
  {
    "id": "ptbxl-12986",
    "image": "tracings/ecg-12986.png",
    "age": 60,
    "sex": "male",
    "label": "Atrial flutter",
    "choices": [
      "Sinus tachycardia",
      "Atrial tachycardia",
      "Atrial flutter",
      "Atrial fibrillation"
    ],
    "answer": 2,
    "why": "A regular narrow complex tachycardia at about 150 beats a minute with a continuous sawtooth baseline in II, III and aVF and no flat segment between beats. A ventricular rate near 150 should always make you look for flutter, since the atria are often near 300 with every second impulse conducted. This is the hardest tracing in the set, so use the rhythm strip and the inferior leads.",
    "wrong": [
      "Sinus tachycardia has a separate P wave before each QRS and a flat baseline between beats. Here the baseline never settles, it keeps undulating.",
      "A focal atrial tachycardia usually shows one discrete P wave shape with flat baseline between beats, not a continuous sawtooth.",
      null,
      "Fibrillation is disorganized, with no sawtooth baseline and an irregularly irregular response. This ventricular response is regular and the baseline is organized."
    ]
  },
  {
    "id": "ptbxl-04387",
    "image": "tracings/ecg-04387.png",
    "age": 48,
    "sex": "male",
    "label": "First-degree AV block",
    "choices": [
      "First-degree AV block",
      "Third-degree AV block",
      "Normal sinus rhythm",
      "Second-degree AV block"
    ],
    "answer": 0,
    "why": "Every P wave conducts to a QRS, but the PR interval is longer than 0.20 seconds, more than one large box, and it stays the same beat after beat. That is first degree AV block. Measure it in lead II, where the P wave is clearest, from the start of the P to the start of the QRS.",
    "wrong": [
      null,
      "Complete heart block has P waves and QRS complexes marching independently. Here each P wave still conducts with the same long PR.",
      "Everything conducts, but the PR interval runs past 0.20 seconds, which takes it out of normal.",
      "Second degree block drops QRS complexes, so some P waves have no QRS after them. Here every P wave is followed by a QRS."
    ]
  },
  {
    "id": "ptbxl-01024",
    "image": "tracings/ecg-01024.png",
    "age": 23,
    "sex": "female",
    "label": "Right bundle branch block",
    "choices": [
      "Complete left bundle branch block",
      "Wolff-Parkinson-White pattern",
      "First-degree AV block",
      "Right bundle branch block"
    ],
    "answer": 3,
    "why": "The QRS is wide, at least 0.12 seconds, with an rsR prime pattern in V1, a second taller upright peak, and a wide slurred S wave in the lateral leads such as I and V6. The right ventricle is activated late, which is what makes that extra peak in V1. Start with V1, then confirm the slurred S laterally.",
    "wrong": [
      "Left bundle branch block is mostly negative in V1 with a broad upright QRS in I and V6. This tracing has the extra late upright peak in V1 instead.",
      "Pre-excitation starts with a short PR interval and a slurred delta wave upstroke. Here the PR is not short and the delay is at the end of the QRS.",
      "First degree block lengthens the PR interval and leaves the QRS shape alone. Here the abnormality is the wide, split QRS.",
      null
    ]
  },
  {
    "id": "ptbxl-17546",
    "image": "tracings/ecg-17546.png",
    "age": 67,
    "sex": "female",
    "label": "Left bundle branch block",
    "choices": [
      "Ventricular paced rhythm",
      "Left bundle branch block",
      "Wolff-Parkinson-White pattern",
      "Complete right bundle branch block"
    ],
    "answer": 1,
    "why": "The QRS is wide, at least 0.12 seconds, deep and mostly negative in V1, with a broad upright QRS in I and V6 and no normal septal q wave laterally. The ST segment and T wave point opposite the main QRS direction, which is expected here. Compare V1 with V6 to lock it in.",
    "wrong": [
      "A paced rhythm shows a sharp pacing spike right before each wide QRS. There are no spikes here, and P waves conduct normally.",
      null,
      "Pre-excitation needs a short PR interval and a delta wave. Here the PR is not short and the whole QRS is broad.",
      "Right bundle branch block puts an extra late upright peak in V1. Here V1 is deep and mostly negative, the opposite pattern."
    ]
  },
  {
    "id": "ptbxl-00532",
    "image": "tracings/ecg-00532.png",
    "age": 73,
    "sex": "female",
    "label": "Inferior myocardial infarction",
    "choices": [
      "Complete right bundle branch block",
      "Anteroseptal myocardial infarction",
      "Inferior myocardial infarction",
      "Complete left bundle branch block"
    ],
    "answer": 2,
    "why": "Pathological Q waves, deep or wide, in the inferior leads II, III and aVF, the territory that looks at the bottom of the heart. Compare those three leads with each other rather than trusting lead III alone, since III can show a Q wave from axis alone. A tracing like this shows infarcted territory. Timing an infarct takes the ST segment, the symptoms and old tracings, so do not date it from the Q waves alone.",
    "wrong": [
      "Right bundle branch block is read from the extra late peak in V1 and a slurred lateral S wave. That pattern is not what stands out here.",
      "An anteroseptal infarct puts its Q waves and lost R waves in V1 to V3. Here the damage pattern sits in the inferior leads.",
      null,
      "Left bundle branch block widens the QRS everywhere with a deep V1 and broad lateral QRS. The QRS here is not that wide, and the finding is focal."
    ]
  },
  {
    "id": "ptbxl-12605",
    "image": "tracings/ecg-12605.png",
    "age": 72,
    "sex": "female",
    "label": "Anteroseptal myocardial infarction",
    "choices": [
      "Anteroseptal myocardial infarction",
      "Inferior myocardial infarction",
      "Complete left bundle branch block",
      "Complete right bundle branch block"
    ],
    "answer": 0,
    "why": "Q waves or QS complexes with lost R wave progression across V1 to V3, the leads over the septum and front of the heart. Normal R waves should grow from V1 toward V4, and here they fail to. Walk the chest leads in order. As with any infarct pattern, do not date it from Q waves alone.",
    "wrong": [
      null,
      "An inferior infarct puts its pathological Q waves in II, III and aVF. Here the lost forces are in the early chest leads.",
      "Left bundle branch block also makes V1 deep, but it widens the QRS to at least 0.12 seconds with a broad lateral QRS. This QRS is narrower than that.",
      "Right bundle branch block gives V1 an extra late upright peak. Here V1 to V3 have lost their upright R waves instead."
    ]
  },
  {
    "id": "ptbxl-03425",
    "image": "tracings/ecg-03425.png",
    "age": 57,
    "sex": "male",
    "label": "Left ventricular hypertrophy",
    "choices": [
      "Complete left bundle branch block",
      "Right ventricular hypertrophy",
      "Normal sinus rhythm",
      "Left ventricular hypertrophy"
    ],
    "answer": 3,
    "why": "Very tall R waves in the left sided chest leads with deep S waves in V1 and V2. The classic voltage rule adds the S in V1 to the R in V5 or V6, and over 35 mm supports left ventricular hypertrophy. Voltage alone can overcall this in young thin people, so in real life it is a clue, not proof, and an ultrasound settles it.",
    "wrong": [
      "Left bundle branch block widens the QRS to at least 0.12 seconds. Here the QRS is tall but not that wide.",
      "Right ventricular hypertrophy makes V1 tall and upright. Here V1 is deep and the tall R waves are on the left side, in V5 and V6.",
      "The rhythm itself is sinus, but the QRS voltage is far past normal limits, so calling the whole tracing normal misses the finding.",
      null
    ]
  },
  {
    "id": "ptbxl-11889",
    "image": "tracings/ecg-11889.png",
    "age": 55,
    "sex": "male",
    "label": "Wolff-Parkinson-White pattern",
    "choices": [
      "Complete left bundle branch block",
      "Wolff-Parkinson-White pattern",
      "First-degree AV block",
      "Complete right bundle branch block"
    ],
    "answer": 1,
    "why": "A short PR interval, under 0.12 seconds, with a slurred slow start to the QRS, the delta wave, which widens the QRS. An extra electrical pathway bypasses the normal AV node delay, so part of the ventricle starts early. The delta wave shows better in some leads than others, so check I and the lateral chest leads, not just lead II.",
    "wrong": [
      "Left bundle branch block widens the QRS with a normal PR interval. Here the widening comes with a short PR and a delta wave.",
      null,
      "First degree block makes the PR interval long. This PR interval is short, the exact opposite problem.",
      "Right bundle branch block delays the end of the QRS and adds a late peak in V1. Here the QRS starts early, with a slurred upstroke."
    ]
  },
  {
    "id": "ptbxl-08967",
    "image": "tracings/ecg-08967.png",
    "age": 70,
    "sex": "female",
    "label": "Ventricular paced rhythm",
    "choices": [
      "Complete left bundle branch block",
      "Sinus rhythm with premature ventricular complexes",
      "Ventricular paced rhythm",
      "Wolff-Parkinson-White pattern"
    ],
    "answer": 2,
    "why": "A thin vertical pacing spike sits immediately before every wide QRS, and the ST segment and T wave point opposite the QRS. The pacemaker lead is stimulating the ventricle directly, so activation spreads slowly muscle to muscle instead of using the fast conduction system. The spikes are easiest to see where they stand tallest, so scan all twelve leads.",
    "wrong": [
      "Left bundle branch block can look similar, but it has no pacing spike before the QRS. The sharp vertical spikes here give it away.",
      "Premature ventricular complexes are occasional early wide beats among normal ones. Here every beat is wide and every beat has a spike.",
      null,
      "Pre-excitation has a short PR and a delta wave, not a thin vertical spike sitting right in front of each QRS."
    ]
  },
  {
    "id": "ptbxl-17300",
    "image": "tracings/ecg-17300.png",
    "age": 73,
    "sex": "female",
    "label": "Sinus rhythm with PVCs",
    "choices": [
      "Sinus rhythm with PVCs",
      "Atrial fibrillation",
      "Ventricular paced rhythm",
      "Sinus rhythm with premature atrial complexes"
    ],
    "answer": 0,
    "why": "An underlying regular sinus rhythm interrupted by early, wide, bizarre QRS complexes with no P wave in front of them and a pause afterward. Those are premature ventricular complexes. Use the full lead II rhythm strip, since a single 2.5 second lead can miss them completely.",
    "wrong": [
      null,
      "Fibrillation is irregular all the way through with no consistent P waves. Here the underlying rhythm is regular sinus, interrupted by early wide beats.",
      "A paced rhythm has a spike before every wide QRS. There are no spikes here, and most beats are normal sinus beats.",
      "A premature atrial complex comes early but usually keeps a narrow QRS, since it still uses the normal conduction system. These early beats are wide and bizarre."
    ]
  },
  {
    "id": "ptbxl-03197",
    "image": "tracings/ecg-03197.png",
    "age": 38,
    "sex": "male",
    "label": "Normal sinus rhythm",
    "choices": [
      "Atrial fibrillation",
      "Sinus tachycardia",
      "Sinus bradycardia",
      "Normal sinus rhythm"
    ],
    "answer": 3,
    "why": "Rate about 71 beats a minute, regular, with an upright P wave in lead II before every narrow QRS and a steady PR interval. That is the standard picture of normal sinus rhythm. Check the lead II rhythm strip first, then confirm nothing focal stands out in the chest leads.",
    "wrong": [
      "Atrial fibrillation has no consistent P wave before each QRS and the R to R gaps vary with no pattern. Here the P waves are consistent and the rhythm is regular.",
      "Sinus tachycardia needs a sinus rate over 100 beats a minute. This rate is well under that.",
      "Sinus bradycardia needs a sinus rate under 60 beats a minute. This rate is above that cutoff.",
      null
    ]
  },
  {
    "id": "ptbxl-15908",
    "image": "tracings/ecg-15908.png",
    "age": 69,
    "sex": "female",
    "label": "Sinus tachycardia",
    "choices": [
      "Normal sinus rhythm",
      "Sinus tachycardia",
      "Atrial fibrillation",
      "Atrial flutter"
    ],
    "answer": 1,
    "why": "A regular narrow complex rhythm at about 103 beats a minute, with a consistent P wave before each QRS in lead II. Over 100 beats a minute with sinus P waves is sinus tachycardia. At this speed the P wave can crowd the T wave before it, so march out the lead II strip carefully.",
    "wrong": [
      "The rhythm is sinus, but normal sinus rhythm tops out at 100 beats a minute and this tracing runs faster than that.",
      null,
      "Atrial fibrillation is irregularly irregular with no consistent P waves. This rhythm is regular, with the same P wave before each QRS.",
      "Flutter shows a sawtooth baseline, best seen in II, III and aVF, instead of separate P waves. That sawtooth is not here."
    ]
  },
  {
    "id": "ptbxl-04474",
    "image": "tracings/ecg-04474.png",
    "age": 60,
    "sex": "male",
    "label": "Sinus bradycardia",
    "choices": [
      "First-degree AV block",
      "Atrial fibrillation",
      "Sinus bradycardia",
      "Normal sinus rhythm"
    ],
    "answer": 2,
    "why": "A regular rhythm at about 48 beats a minute with an upright P wave in lead II before every narrow QRS. Under 60 beats a minute with sinus P waves is sinus bradycardia. Count the large boxes between R waves on the rhythm strip to see how slow it is.",
    "wrong": [
      "First degree block is about a long PR interval, over 0.20 seconds, not about a slow rate. The PR interval here is not prolonged.",
      "Atrial fibrillation has no consistent P waves and irregular R to R gaps. Here each QRS has the same upright P wave in front of it.",
      null,
      "The rhythm is sinus, but normal sinus rhythm starts at 60 beats a minute and this tracing runs slower than that."
    ]
  },
  {
    "id": "ptbxl-15834",
    "image": "tracings/ecg-15834.png",
    "age": 82,
    "sex": "female",
    "label": "Atrial fibrillation",
    "choices": [
      "Atrial fibrillation",
      "Sinus tachycardia",
      "Atrial flutter",
      "Normal sinus rhythm"
    ],
    "answer": 0,
    "why": "The R to R gaps change from beat to beat with no repeating pattern, and there is no consistent P wave before the QRS complexes. That irregularly irregular rhythm without P waves is atrial fibrillation. The lead II rhythm strip shows it best. Do not judge this one from a single 2.5 second lead.",
    "wrong": [
      null,
      "Sinus tachycardia is regular with the same P wave before each QRS. This rhythm is irregularly irregular, whatever the average rate.",
      "Flutter has an organized sawtooth baseline and often a regular ventricular response. This baseline has no sawtooth and the response is irregular.",
      "Normal sinus rhythm needs a consistent P wave before each QRS and a regular rate. Neither is present here."
    ]
  },
  {
    "id": "ptbxl-06727",
    "image": "tracings/ecg-06727.png",
    "age": 28,
    "sex": "female",
    "label": "First-degree AV block",
    "choices": [
      "Normal sinus rhythm",
      "Second-degree AV block",
      "Third-degree AV block",
      "First-degree AV block"
    ],
    "answer": 3,
    "why": "Every P wave conducts to a QRS, but the PR interval is longer than 0.20 seconds, more than one large box, and it stays the same beat after beat. That is first degree AV block. Measure it in lead II, where the P wave is clearest, from the start of the P to the start of the QRS.",
    "wrong": [
      "Everything conducts, but the PR interval runs past 0.20 seconds, which takes it out of normal.",
      "Second degree block drops QRS complexes, so some P waves have no QRS after them. Here every P wave is followed by a QRS.",
      "Complete heart block has P waves and QRS complexes marching independently. Here each P wave still conducts with the same long PR.",
      null
    ]
  },
  {
    "id": "ptbxl-05451",
    "image": "tracings/ecg-05451.png",
    "age": 69,
    "sex": "female",
    "label": "Right bundle branch block",
    "choices": [
      "Wolff-Parkinson-White pattern",
      "Right bundle branch block",
      "First-degree AV block",
      "Complete left bundle branch block"
    ],
    "answer": 1,
    "why": "The QRS is wide, at least 0.12 seconds, with an rsR prime pattern in V1, a second taller upright peak, and a wide slurred S wave in the lateral leads such as I and V6. The right ventricle is activated late, which is what makes that extra peak in V1. Start with V1, then confirm the slurred S laterally.",
    "wrong": [
      "Pre-excitation starts with a short PR interval and a slurred delta wave upstroke. Here the PR is not short and the delay is at the end of the QRS.",
      null,
      "First degree block lengthens the PR interval and leaves the QRS shape alone. Here the abnormality is the wide, split QRS.",
      "Left bundle branch block is mostly negative in V1 with a broad upright QRS in I and V6. This tracing has the extra late upright peak in V1 instead."
    ]
  },
  {
    "id": "ptbxl-02940",
    "image": "tracings/ecg-02940.png",
    "age": 74,
    "sex": "male",
    "label": "Left bundle branch block",
    "choices": [
      "Wolff-Parkinson-White pattern",
      "Complete right bundle branch block",
      "Left bundle branch block",
      "Ventricular paced rhythm"
    ],
    "answer": 2,
    "why": "The QRS is wide, at least 0.12 seconds, deep and mostly negative in V1, with a broad upright QRS in I and V6 and no normal septal q wave laterally. The ST segment and T wave point opposite the main QRS direction, which is expected here. Compare V1 with V6 to lock it in.",
    "wrong": [
      "Pre-excitation needs a short PR interval and a delta wave. Here the PR is not short and the whole QRS is broad.",
      "Right bundle branch block puts an extra late upright peak in V1. Here V1 is deep and mostly negative, the opposite pattern.",
      null,
      "A paced rhythm shows a sharp pacing spike right before each wide QRS. There are no spikes here, and P waves conduct normally."
    ]
  },
  {
    "id": "ptbxl-11125",
    "image": "tracings/ecg-11125.png",
    "age": 62,
    "sex": "female",
    "label": "Inferior myocardial infarction",
    "choices": [
      "Inferior myocardial infarction",
      "Anteroseptal myocardial infarction",
      "Complete left bundle branch block",
      "Complete right bundle branch block"
    ],
    "answer": 0,
    "why": "Pathological Q waves, deep or wide, in the inferior leads II, III and aVF, the territory that looks at the bottom of the heart. Compare those three leads with each other rather than trusting lead III alone, since III can show a Q wave from axis alone. A tracing like this shows infarcted territory. Timing an infarct takes the ST segment, the symptoms and old tracings, so do not date it from the Q waves alone.",
    "wrong": [
      null,
      "An anteroseptal infarct puts its Q waves and lost R waves in V1 to V3. Here the damage pattern sits in the inferior leads.",
      "Left bundle branch block widens the QRS everywhere with a deep V1 and broad lateral QRS. The QRS here is not that wide, and the finding is focal.",
      "Right bundle branch block is read from the extra late peak in V1 and a slurred lateral S wave. That pattern is not what stands out here."
    ]
  },
  {
    "id": "ptbxl-01440",
    "image": "tracings/ecg-01440.png",
    "age": 48,
    "sex": "female",
    "label": "Anteroseptal myocardial infarction",
    "choices": [
      "Complete left bundle branch block",
      "Complete right bundle branch block",
      "Inferior myocardial infarction",
      "Anteroseptal myocardial infarction"
    ],
    "answer": 3,
    "why": "Q waves or QS complexes with lost R wave progression across V1 to V3, the leads over the septum and front of the heart. Normal R waves should grow from V1 toward V4, and here they fail to. Walk the chest leads in order. As with any infarct pattern, do not date it from Q waves alone.",
    "wrong": [
      "Left bundle branch block also makes V1 deep, but it widens the QRS to at least 0.12 seconds with a broad lateral QRS. This QRS is narrower than that.",
      "Right bundle branch block gives V1 an extra late upright peak. Here V1 to V3 have lost their upright R waves instead.",
      "An inferior infarct puts its pathological Q waves in II, III and aVF. Here the lost forces are in the early chest leads.",
      null
    ]
  },
  {
    "id": "ptbxl-04206",
    "image": "tracings/ecg-04206.png",
    "age": 31,
    "sex": "male",
    "label": "Left ventricular hypertrophy",
    "choices": [
      "Right ventricular hypertrophy",
      "Left ventricular hypertrophy",
      "Normal sinus rhythm",
      "Complete left bundle branch block"
    ],
    "answer": 1,
    "why": "Very tall R waves in the left sided chest leads with deep S waves in V1 and V2. The classic voltage rule adds the S in V1 to the R in V5 or V6, and over 35 mm supports left ventricular hypertrophy. Voltage alone can overcall this in young thin people, so in real life it is a clue, not proof, and an ultrasound settles it.",
    "wrong": [
      "Right ventricular hypertrophy makes V1 tall and upright. Here V1 is deep and the tall R waves are on the left side, in V5 and V6.",
      null,
      "The rhythm itself is sinus, but the QRS voltage is far past normal limits, so calling the whole tracing normal misses the finding.",
      "Left bundle branch block widens the QRS to at least 0.12 seconds. Here the QRS is tall but not that wide."
    ]
  },
  {
    "id": "ptbxl-09795",
    "image": "tracings/ecg-09795.png",
    "age": 48,
    "sex": "male",
    "label": "Wolff-Parkinson-White pattern",
    "choices": [
      "First-degree AV block",
      "Complete right bundle branch block",
      "Wolff-Parkinson-White pattern",
      "Complete left bundle branch block"
    ],
    "answer": 2,
    "why": "A short PR interval, under 0.12 seconds, with a slurred slow start to the QRS, the delta wave, which widens the QRS. An extra electrical pathway bypasses the normal AV node delay, so part of the ventricle starts early. The delta wave shows better in some leads than others, so check I and the lateral chest leads, not just lead II.",
    "wrong": [
      "First degree block makes the PR interval long. This PR interval is short, the exact opposite problem.",
      "Right bundle branch block delays the end of the QRS and adds a late peak in V1. Here the QRS starts early, with a slurred upstroke.",
      null,
      "Left bundle branch block widens the QRS with a normal PR interval. Here the widening comes with a short PR and a delta wave."
    ]
  },
  {
    "id": "ptbxl-02664",
    "image": "tracings/ecg-02664.png",
    "age": 75,
    "sex": "female",
    "label": "Ventricular paced rhythm",
    "choices": [
      "Ventricular paced rhythm",
      "Sinus rhythm with premature ventricular complexes",
      "Wolff-Parkinson-White pattern",
      "Complete left bundle branch block"
    ],
    "answer": 0,
    "why": "A thin vertical pacing spike sits immediately before every wide QRS, and the ST segment and T wave point opposite the QRS. The pacemaker lead is stimulating the ventricle directly, so activation spreads slowly muscle to muscle instead of using the fast conduction system. The spikes are easiest to see where they stand tallest, so scan all twelve leads.",
    "wrong": [
      null,
      "Premature ventricular complexes are occasional early wide beats among normal ones. Here every beat is wide and every beat has a spike.",
      "Pre-excitation has a short PR and a delta wave, not a thin vertical spike sitting right in front of each QRS.",
      "Left bundle branch block can look similar, but it has no pacing spike before the QRS. The sharp vertical spikes here give it away."
    ]
  },
  {
    "id": "ptbxl-07045",
    "image": "tracings/ecg-07045.png",
    "age": 65,
    "sex": "male",
    "label": "Sinus rhythm with PVCs",
    "choices": [
      "Ventricular paced rhythm",
      "Sinus rhythm with premature atrial complexes",
      "Atrial fibrillation",
      "Sinus rhythm with PVCs"
    ],
    "answer": 3,
    "why": "An underlying regular sinus rhythm interrupted by early, wide, bizarre QRS complexes with no P wave in front of them and a pause afterward. Those are premature ventricular complexes. Use the full lead II rhythm strip, since a single 2.5 second lead can miss them completely.",
    "wrong": [
      "A paced rhythm has a spike before every wide QRS. There are no spikes here, and most beats are normal sinus beats.",
      "A premature atrial complex comes early but usually keeps a narrow QRS, since it still uses the normal conduction system. These early beats are wide and bizarre.",
      "Fibrillation is irregular all the way through with no consistent P waves. Here the underlying rhythm is regular sinus, interrupted by early wide beats.",
      null
    ]
  },
  {
    "id": "ptbxl-05452",
    "image": "tracings/ecg-05452.png",
    "age": 51,
    "sex": "male",
    "label": "Normal sinus rhythm",
    "choices": [
      "Sinus tachycardia",
      "Normal sinus rhythm",
      "Sinus bradycardia",
      "Atrial fibrillation"
    ],
    "answer": 1,
    "why": "Rate about 63 beats a minute, regular, with an upright P wave in lead II before every narrow QRS and a steady PR interval. That is the standard picture of normal sinus rhythm. Check the lead II rhythm strip first, then confirm nothing focal stands out in the chest leads.",
    "wrong": [
      "Sinus tachycardia needs a sinus rate over 100 beats a minute. This rate is well under that.",
      null,
      "Sinus bradycardia needs a sinus rate under 60 beats a minute. This rate is above that cutoff.",
      "Atrial fibrillation has no consistent P wave before each QRS and the R to R gaps vary with no pattern. Here the P waves are consistent and the rhythm is regular."
    ]
  },
  {
    "id": "ptbxl-04117",
    "image": "tracings/ecg-04117.png",
    "age": 39,
    "sex": "male",
    "label": "Atrial fibrillation",
    "choices": [
      "Normal sinus rhythm",
      "Sinus tachycardia",
      "Atrial fibrillation",
      "Atrial flutter"
    ],
    "answer": 2,
    "why": "The R to R gaps change from beat to beat with no repeating pattern, and there is no consistent P wave before the QRS complexes. That irregularly irregular rhythm without P waves is atrial fibrillation. The lead II rhythm strip shows it best. Do not judge this one from a single 2.5 second lead.",
    "wrong": [
      "Normal sinus rhythm needs a consistent P wave before each QRS and a regular rate. Neither is present here.",
      "Sinus tachycardia is regular with the same P wave before each QRS. This rhythm is irregularly irregular, whatever the average rate.",
      null,
      "Flutter has an organized sawtooth baseline and often a regular ventricular response. This baseline has no sawtooth and the response is irregular."
    ]
  },
  {
    "id": "ptbxl-19211",
    "image": "tracings/ecg-19211.png",
    "age": 34,
    "sex": "female",
    "label": "First-degree AV block",
    "choices": [
      "First-degree AV block",
      "Third-degree AV block",
      "Normal sinus rhythm",
      "Second-degree AV block"
    ],
    "answer": 0,
    "why": "Every P wave conducts to a QRS, but the PR interval is longer than 0.20 seconds, more than one large box, and it stays the same beat after beat. That is first degree AV block. Measure it in lead II, where the P wave is clearest, from the start of the P to the start of the QRS.",
    "wrong": [
      null,
      "Complete heart block has P waves and QRS complexes marching independently. Here each P wave still conducts with the same long PR.",
      "Everything conducts, but the PR interval runs past 0.20 seconds, which takes it out of normal.",
      "Second degree block drops QRS complexes, so some P waves have no QRS after them. Here every P wave is followed by a QRS."
    ]
  },
  {
    "id": "ptbxl-11614",
    "image": "tracings/ecg-11614.png",
    "age": 63,
    "sex": "male",
    "label": "Right bundle branch block",
    "choices": [
      "Complete left bundle branch block",
      "Wolff-Parkinson-White pattern",
      "First-degree AV block",
      "Right bundle branch block"
    ],
    "answer": 3,
    "why": "The QRS is wide, at least 0.12 seconds, with an rsR prime pattern in V1, a second taller upright peak, and a wide slurred S wave in the lateral leads such as I and V6. The right ventricle is activated late, which is what makes that extra peak in V1. Start with V1, then confirm the slurred S laterally.",
    "wrong": [
      "Left bundle branch block is mostly negative in V1 with a broad upright QRS in I and V6. This tracing has the extra late upright peak in V1 instead.",
      "Pre-excitation starts with a short PR interval and a slurred delta wave upstroke. Here the PR is not short and the delay is at the end of the QRS.",
      "First degree block lengthens the PR interval and leaves the QRS shape alone. Here the abnormality is the wide, split QRS.",
      null
    ]
  },
  {
    "id": "ptbxl-08332",
    "image": "tracings/ecg-08332.png",
    "age": 70,
    "sex": "male",
    "label": "Left bundle branch block",
    "choices": [
      "Ventricular paced rhythm",
      "Left bundle branch block",
      "Wolff-Parkinson-White pattern",
      "Complete right bundle branch block"
    ],
    "answer": 1,
    "why": "The QRS is wide, at least 0.12 seconds, deep and mostly negative in V1, with a broad upright QRS in I and V6 and no normal septal q wave laterally. The ST segment and T wave point opposite the main QRS direction, which is expected here. Compare V1 with V6 to lock it in.",
    "wrong": [
      "A paced rhythm shows a sharp pacing spike right before each wide QRS. There are no spikes here, and P waves conduct normally.",
      null,
      "Pre-excitation needs a short PR interval and a delta wave. Here the PR is not short and the whole QRS is broad.",
      "Right bundle branch block puts an extra late upright peak in V1. Here V1 is deep and mostly negative, the opposite pattern."
    ]
  },
  {
    "id": "ptbxl-10157",
    "image": "tracings/ecg-10157.png",
    "age": 79,
    "sex": "female",
    "label": "Inferior myocardial infarction",
    "choices": [
      "Complete right bundle branch block",
      "Anteroseptal myocardial infarction",
      "Inferior myocardial infarction",
      "Complete left bundle branch block"
    ],
    "answer": 2,
    "why": "Pathological Q waves, deep or wide, in the inferior leads II, III and aVF, the territory that looks at the bottom of the heart. Compare those three leads with each other rather than trusting lead III alone, since III can show a Q wave from axis alone. A tracing like this shows infarcted territory. Timing an infarct takes the ST segment, the symptoms and old tracings, so do not date it from the Q waves alone.",
    "wrong": [
      "Right bundle branch block is read from the extra late peak in V1 and a slurred lateral S wave. That pattern is not what stands out here.",
      "An anteroseptal infarct puts its Q waves and lost R waves in V1 to V3. Here the damage pattern sits in the inferior leads.",
      null,
      "Left bundle branch block widens the QRS everywhere with a deep V1 and broad lateral QRS. The QRS here is not that wide, and the finding is focal."
    ]
  },
  {
    "id": "ptbxl-06795",
    "image": "tracings/ecg-06795.png",
    "age": 50,
    "sex": "male",
    "label": "Anteroseptal myocardial infarction",
    "choices": [
      "Anteroseptal myocardial infarction",
      "Inferior myocardial infarction",
      "Complete left bundle branch block",
      "Complete right bundle branch block"
    ],
    "answer": 0,
    "why": "Q waves or QS complexes with lost R wave progression across V1 to V3, the leads over the septum and front of the heart. Normal R waves should grow from V1 toward V4, and here they fail to. Walk the chest leads in order. As with any infarct pattern, do not date it from Q waves alone.",
    "wrong": [
      null,
      "An inferior infarct puts its pathological Q waves in II, III and aVF. Here the lost forces are in the early chest leads.",
      "Left bundle branch block also makes V1 deep, but it widens the QRS to at least 0.12 seconds with a broad lateral QRS. This QRS is narrower than that.",
      "Right bundle branch block gives V1 an extra late upright peak. Here V1 to V3 have lost their upright R waves instead."
    ]
  },
  {
    "id": "ptbxl-00628",
    "image": "tracings/ecg-00628.png",
    "age": 80,
    "sex": "male",
    "label": "Sinus rhythm with PVCs",
    "choices": [
      "Atrial fibrillation",
      "Ventricular paced rhythm",
      "Sinus rhythm with premature atrial complexes",
      "Sinus rhythm with PVCs"
    ],
    "answer": 3,
    "why": "An underlying regular sinus rhythm interrupted by early, wide, bizarre QRS complexes with no P wave in front of them and a pause afterward. Those are premature ventricular complexes. Use the full lead II rhythm strip, since a single 2.5 second lead can miss them completely.",
    "wrong": [
      "Fibrillation is irregular all the way through with no consistent P waves. Here the underlying rhythm is regular sinus, interrupted by early wide beats.",
      "A paced rhythm has a spike before every wide QRS. There are no spikes here, and most beats are normal sinus beats.",
      "A premature atrial complex comes early but usually keeps a narrow QRS, since it still uses the normal conduction system. These early beats are wide and bizarre.",
      null
    ]
  }
];
