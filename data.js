/* Original practice questions. Stable ids: never renumber or reuse an id;
   append new questions with new ids so saved progress keeps working.
   Glossary merges both subjects; the engine de-duplicates repeated terms
   (HIPAA appears in both source lists, 160 entries become 159).
   cpt7 is original skills-style scenarios drawn from the earlier
   phlebotomy modules, not claimed National Healthcareer Association
   challenge content. */
window.QUIZ_DATA = {
  "version": 1,
  "chapters": [
    {
      "id": "ekg1",
      "number": 1,
      "title": "Safety, Compliance and Coordinated Patient Care",
      "subject": "ekg"
    },
    {
      "id": "ekg2",
      "number": 2,
      "title": "EKG Acquisition",
      "subject": "ekg"
    },
    {
      "id": "ekg3",
      "number": 3,
      "title": "EKG Analysis and Interpretation",
      "subject": "ekg"
    },
    {
      "id": "cpt1",
      "number": 1,
      "title": "Fundamentals of Phlebotomy",
      "subject": "phlebotomy"
    },
    {
      "id": "cpt2",
      "number": 2,
      "title": "Safety and Compliance",
      "subject": "phlebotomy"
    },
    {
      "id": "cpt3",
      "number": 3,
      "title": "Patient Preparation",
      "subject": "phlebotomy"
    },
    {
      "id": "cpt4",
      "number": 4,
      "title": "Routine Blood Collections",
      "subject": "phlebotomy"
    },
    {
      "id": "cpt5",
      "number": 5,
      "title": "Special Collections",
      "subject": "phlebotomy"
    },
    {
      "id": "cpt6",
      "number": 6,
      "title": "Processing",
      "subject": "phlebotomy"
    },
    {
      "id": "cpt7",
      "number": 7,
      "title": "Original Skills Scenarios",
      "subject": "phlebotomy"
    }
  ],
  "questions": [
    {
      "id": "ekg1-q01",
      "chapter": "ekg1",
      "subject": "ekg",
      "q": "Two patients in the waiting area have similar names. Before placing electrodes, what should you verify?",
      "choices": [
        "Room number and appointment time on the schedule",
        "Full name and date of birth against the order",
        "Full name and insurance plan on the visit slip",
        "Date of birth and referring clinic on the order"
      ],
      "answer": 1,
      "why": "Two patient identifiers, typically full name and date of birth, are checked against the order.",
      "wrong": [
        "Room and time can change and are not patient identifiers.",
        null,
        "Insurance plan does not uniquely identify the person.",
        "The referring clinic is shared by many patients."
      ]
    },
    {
      "id": "ekg1-q02",
      "chapter": "ekg1",
      "subject": "ekg",
      "q": "A coworker not involved in care asks in the hallway why a recognizable patient needs an EKG. What is the best response?",
      "choices": [
        "Share only the diagnosis, but omit the patient name",
        "Explain the reason quietly so visitors cannot hear",
        "Show the order briefly, then close the chart again",
        "Decline to share details not needed for their work"
      ],
      "answer": 3,
      "why": "Protected health information is shared only with people who need it for an allowed purpose.",
      "wrong": [
        "A recognizable patient's diagnosis is still protected information.",
        "Speaking quietly does not make an unnecessary disclosure allowed.",
        "Showing the order discloses the same protected information.",
        null
      ]
    },
    {
      "id": "ekg1-q03",
      "chapter": "ekg1",
      "subject": "ekg",
      "q": "An alert adult says, 'I do not want this EKG today,' after you explain it. What should you do?",
      "choices": [
        "Stop, notify the care team, and document the refusal",
        "Proceed quickly because the provider already ordered it",
        "Ask a family member to consent on the patient's behalf",
        "Record limb leads only as a reasonable compromise test"
      ],
      "answer": 0,
      "why": "A patient with decision-making capacity may refuse; the team is notified and the refusal documented.",
      "wrong": [
        null,
        "An order does not override a capable patient's refusal.",
        "Family cannot override a capable adult's decision.",
        "A partial test still requires the patient's agreement."
      ]
    },
    {
      "id": "ekg1-q04",
      "chapter": "ekg1",
      "subject": "ekg",
      "q": "Before a routine 12-lead EKG, a patient asks whether the machine will shock them. Which explanation is accurate?",
      "choices": [
        "It sends a mild current to measure the heart's response",
        "It uses sound waves, so only gel may feel cool",
        "It records electrical signals and does not deliver a shock",
        "It takes pictures with radiation kept at a low dose"
      ],
      "answer": 2,
      "why": "An EKG passively records the heart's electrical activity through skin electrodes.",
      "wrong": [
        "That describes stimulation testing, not a standard EKG.",
        "Sound waves describe ultrasound, not electrocardiography.",
        null,
        "Radiation describes x-ray imaging, not an EKG."
      ]
    },
    {
      "id": "ekg1-q05",
      "chapter": "ekg1",
      "subject": "ekg",
      "q": "You are called to do an EKG for a patient on contact precautions for MRSA. What protection do you put on to enter?",
      "choices": [
        "Fit-tested N95 and goggles",
        "Surgical mask and face shield",
        "Gown and gloves on entering",
        "Gloves only if skin is broken"
      ],
      "answer": 2,
      "why": "Contact precautions call for a gown and gloves on entry, plus hand hygiene and equipment cleaning.",
      "wrong": [
        "An N95 is the key item for airborne precautions.",
        "Mask and shield are aimed mainly at droplet or splash risk.",
        null,
        "Contact precautions require gown and gloves regardless."
      ]
    },
    {
      "id": "ekg1-q06",
      "chapter": "ekg1",
      "subject": "ekg",
      "q": "A patient with suspected tuberculosis is in airborne isolation and needs an EKG. What respiratory protection is required?",
      "choices": [
        "A fit-tested N95 or higher respirator",
        "A loose surgical mask worn over the nose",
        "A face shield without a mask underneath",
        "No respirator if the test is under five minutes"
      ],
      "answer": 0,
      "why": "Airborne precautions require a fit-tested N95 or higher respirator and an isolation room.",
      "wrong": [
        null,
        "A surgical mask does not seal against airborne particles.",
        "A shield protects the face but does not filter inhaled air.",
        "Short exposure time does not remove the requirement."
      ]
    },
    {
      "id": "ekg1-q07",
      "chapter": "ekg1",
      "subject": "ekg",
      "q": "After an EKG for a patient with Clostridioides difficile diarrhea, how should you clean your hands?",
      "choices": [
        "Use alcohol sanitizer for twenty seconds",
        "Wipe hands with a disinfectant surface wipe",
        "Rinse with water and dry them thoroughly",
        "Wash hands with soap and water"
      ],
      "answer": 3,
      "why": "C. difficile spores are not reliably killed by alcohol, so soap and water are used.",
      "wrong": [
        "Alcohol sanitizer does not reliably inactivate C. difficile spores.",
        "Surface wipes are not made for hand hygiene.",
        "Water alone does not adequately remove spores.",
        null
      ]
    },
    {
      "id": "ekg1-q08",
      "chapter": "ekg1",
      "subject": "ekg",
      "q": "As you finish, a patient asks, 'Does this tracing mean I had a heart attack?' What is within an EKG technician's scope?",
      "choices": [
        "Give your diagnosis if the ST segments look clearly elevated",
        "Say the provider will interpret it and promptly share concerns",
        "Reassure them it is normal if the machine prints no warning",
        "Recommend aspirin while they wait for the provider visit"
      ],
      "answer": 1,
      "why": "Technicians obtain quality tracings, recognize urgent patterns, and escalate; providers diagnose and treat.",
      "wrong": [
        "Diagnosing a heart attack independently is outside technician scope.",
        null,
        "Machine statements can be wrong and are not a final reading.",
        "Recommending medication is treatment, outside technician scope."
      ]
    },
    {
      "id": "ekg1-q09",
      "chapter": "ekg1",
      "subject": "ekg",
      "q": "A patient speaks little English and their teenage child offers to translate chest-pain questions. What is best?",
      "choices": [
        "Use a qualified medical interpreter service",
        "Use the child because family knows the history best",
        "Speak louder and use medical terms slowly",
        "Skip symptom questions and record the EKG silently"
      ],
      "answer": 0,
      "why": "A qualified interpreter protects accuracy and privacy for clinical communication.",
      "wrong": [
        null,
        "Children may mistranslate and should not carry this role.",
        "Volume and jargon do not solve a language barrier.",
        "Symptoms such as chest pain affect urgency and must be communicated."
      ]
    },
    {
      "id": "ekg1-q10",
      "chapter": "ekg1",
      "subject": "ekg",
      "q": "A patient scheduled for a routine EKG reports new crushing chest pain and sweating in the waiting room. What comes first?",
      "choices": [
        "Finish checking in the next two scheduled patients first",
        "Send the patient home to call their provider's office",
        "Alert clinical staff at once and stay with the patient",
        "Ask them to walk to the far EKG room unaccompanied"
      ],
      "answer": 2,
      "why": "Possible cardiopulmonary compromise needs immediate clinical assessment, not routine queuing.",
      "wrong": [
        "Delaying for check-ins puts a possibly unstable patient at risk.",
        "New crushing chest pain needs urgent in-person assessment.",
        null,
        "An unstable patient should not walk alone or exert themselves."
      ]
    },
    {
      "id": "ekg1-q11",
      "chapter": "ekg1",
      "subject": "ekg",
      "q": "The only blood pressure cuff available is clearly too small for a patient's arm. Using it would most likely do what?",
      "choices": [
        "Give a falsely low systolic reading",
        "Give a falsely high reading",
        "Affect diastolic pressure only slightly",
        "Make the pulse rate read too slow"
      ],
      "answer": 1,
      "why": "A cuff that is too small can overestimate blood pressure, so the correct size is needed.",
      "wrong": [
        "A too-large cuff is the one more likely to read low.",
        null,
        "Both systolic and diastolic values can be distorted.",
        "Cuff size does not directly slow the measured pulse."
      ]
    },
    {
      "id": "ekg1-q12",
      "chapter": "ekg1",
      "subject": "ekg",
      "q": "While taking a radial pulse you feel an irregular rhythm. How should you count it?",
      "choices": [
        "For fifteen seconds and multiply by four",
        "For ten seconds and multiply by six",
        "Until two regular beats occur in a row",
        "Count for a full sixty seconds"
      ],
      "answer": 3,
      "why": "An irregular pulse is counted for a full minute to get an accurate rate.",
      "wrong": [
        "Short counts magnify error when beats are irregular.",
        "A ten-second count is especially unreliable for irregular rhythms.",
        "Two regular beats do not represent the whole minute.",
        null
      ]
    },
    {
      "id": "ekg1-q13",
      "chapter": "ekg1",
      "subject": "ekg",
      "q": "You need a resting respiratory rate from an anxious patient. Which approach gives the most natural count?",
      "choices": [
        "Tell them to breathe normally while you stare at the chest",
        "Ask them to take slow, deep breaths for one minute",
        "Count only breaths they notice and report to you",
        "Count breaths discreetly after taking the pulse"
      ],
      "answer": 3,
      "why": "People change their breathing when they know it is being watched.",
      "wrong": [
        "Announcing and watching closely often alters the rate.",
        "Deep instructed breaths are not the resting rate.",
        "Self-reported breaths miss unnoticed normal breathing.",
        null
      ]
    },
    {
      "id": "ekg1-q14",
      "chapter": "ekg1",
      "subject": "ekg",
      "q": "A pulse oximeter reads 88% on a comfortable patient whose hands are cold and whose probe is loose. What should you do?",
      "choices": [
        "Chart 88% without rechecking because devices are objective",
        "Reposition probe, warm hand, recheck, report if low",
        "Chart 98% because the patient looks comfortable and pink",
        "Remove the probe and omit oxygen saturation from the record"
      ],
      "answer": 1,
      "why": "Poor perfusion and probe placement cause false lows, but a persistent low reading must be reported.",
      "wrong": [
        "A loose probe on a cold hand is a classic false reading.",
        null,
        "Inventing a normal value falsifies the record.",
        "Omitting the vital sign hides a possibly real problem."
      ]
    },
    {
      "id": "ekg1-q15",
      "chapter": "ekg1",
      "subject": "ekg",
      "q": "Before applying electrodes, which history question most directly prevents a skin reaction during the test?",
      "choices": [
        "Family history of high cholesterol",
        "Date of the last flu vaccination",
        "Allergy to adhesives or latex",
        "Usual caffeine intake each morning"
      ],
      "answer": 2,
      "why": "Adhesive or latex allergy changes electrode choice and skin monitoring.",
      "wrong": [
        "Cholesterol history matters clinically but not for electrode skin safety.",
        "Vaccination date does not predict an electrode reaction.",
        null,
        "Caffeine can affect rate, not adhesive skin reactions."
      ]
    },
    {
      "id": "ekg1-q16",
      "chapter": "ekg1",
      "subject": "ekg",
      "q": "A patient is uneasy about exposing their chest for precordial leads. Which response protects dignity and tracing quality?",
      "choices": [
        "Explain each step, drape well, and offer a chaperone",
        "Place chest leads over clothing to avoid any exposure",
        "Skip V1 through V6 and record limb leads only",
        "Ask a visitor to hold the gown open during testing"
      ],
      "answer": 0,
      "why": "Explanation, draping, and a chaperone offer respect privacy while allowing correct placement.",
      "wrong": [
        null,
        "Electrodes over clothing cannot make skin contact.",
        "Omitting chest leads makes an incomplete 12-lead EKG.",
        "A visitor holding the gown does not protect privacy well."
      ]
    },
    {
      "id": "ekg1-q17",
      "chapter": "ekg1",
      "subject": "ekg",
      "q": "You realize a tracing was uploaded under the wrong patient in the electronic record. What should you do?",
      "choices": [
        "Delete it quietly and say nothing if no one saw it",
        "Report and correct it through facility procedure at once",
        "Leave it, since the provider will probably notice",
        "Print it for the right patient and ignore the upload"
      ],
      "answer": 1,
      "why": "Wrong-patient records are a safety and privacy error corrected through official procedure.",
      "wrong": [
        "Quiet deletion may break audit rules and hide the error.",
        null,
        "Another clinician could act on the wrong tracing.",
        "The wrong upload remains a hazard even with a printout."
      ]
    },
    {
      "id": "ekg1-q18",
      "chapter": "ekg1",
      "subject": "ekg",
      "q": "A patient booked for an exercise stress test asks whether to stop their beta blocker that morning. What should you say?",
      "choices": [
        "Follow the ordering clinician's specific instructions",
        "Always stop it, or the heart rate will not rise",
        "Always take it, because stopping is never requested",
        "Take half the dose as a safe middle ground"
      ],
      "answer": 0,
      "why": "Medication instructions for stress testing vary by purpose and come from the ordering clinician.",
      "wrong": [
        null,
        "Technicians do not independently stop cardiac medication.",
        "Some protocols do hold rate-slowing drugs by order.",
        "Halving a dose is an unauthorized medication change."
      ]
    },
    {
      "id": "ekg1-q19",
      "chapter": "ekg1",
      "subject": "ekg",
      "q": "Which instruction helps most when a patient goes home with a Holter monitor?",
      "choices": [
        "Shower normally unless the electrodes feel loose",
        "Press the event button only at bedtime each night",
        "Remove electrodes during exercise to protect them",
        "Keep a diary of symptoms, activities, and times"
      ],
      "answer": 3,
      "why": "A timed diary lets symptoms be matched to the recorded rhythm.",
      "wrong": [
        "Most Holter setups must be kept dry unless told otherwise.",
        "Event markers are for symptoms whenever they occur.",
        "Removing electrodes during activity loses key recording time.",
        null
      ]
    },
    {
      "id": "ekg1-q20",
      "chapter": "ekg1",
      "subject": "ekg",
      "q": "A patient feels dizzy when sitting up after an EKG. What is the safest next step?",
      "choices": [
        "Walk them to the lobby quickly before they feel worse",
        "Tell them dizziness is expected and send them out",
        "Help them lie back, stay nearby, and alert clinical staff",
        "Have them stand still alone until it passes fully"
      ],
      "answer": 2,
      "why": "Dizziness is a fall risk and possible clinical symptom needing assessment.",
      "wrong": [
        "Walking a dizzy patient quickly increases fall risk.",
        "Dizziness after an EKG is not simply expected.",
        null,
        "Leaving them standing alone risks a fall."
      ]
    },
    {
      "id": "ekg2-q01",
      "chapter": "ekg2",
      "subject": "ekg",
      "q": "A normal tracing starts each beat with a uniform P wave. Which structure normally sets that pace?",
      "choices": [
        "Atrioventricular node near the septum",
        "Bundle of His below the AV node",
        "Sinoatrial node in the right atrium",
        "Purkinje fibers in the ventricular walls"
      ],
      "answer": 2,
      "why": "The sinoatrial (SA) node is the heart's normal pacemaker.",
      "wrong": [
        "The AV node delays and relays impulses rather than normally pacing.",
        "The bundle of His conducts impulses toward the ventricles.",
        null,
        "Purkinje fibers rapidly spread the impulse through ventricles."
      ]
    },
    {
      "id": "ekg2-q02",
      "chapter": "ekg2",
      "subject": "ekg",
      "q": "Why is there a brief delay between atrial and ventricular contraction?",
      "choices": [
        "The SA node pauses while the valves close tightly",
        "The bundle branches wait for blood pressure to rise",
        "The Purkinje fibers recharge after each P wave",
        "The AV node slows conduction so ventricles can fill"
      ],
      "answer": 3,
      "why": "Atrioventricular nodal delay lets atrial contraction finish filling the ventricles.",
      "wrong": [
        "The SA node initiates the beat; it does not create this delay.",
        "Bundle branches conduct quickly once the impulse reaches them.",
        "Purkinje fibers act after the delay, during ventricular activation.",
        null
      ]
    },
    {
      "id": "ekg2-q03",
      "chapter": "ekg2",
      "subject": "ekg",
      "q": "Which sequence correctly follows a normal electrical impulse through the heart?",
      "choices": [
        "SA node, atria, AV node, His bundle, bundle branches, Purkinje fibers",
        "AV node, SA node, atria, Purkinje fibers, bundle branches",
        "SA node, ventricles, AV node, atria, His bundle, Purkinje fibers",
        "Purkinje fibers, bundle branches, His bundle, AV node, atria"
      ],
      "answer": 0,
      "why": "Normal conduction runs SA node to atria, AV node, His-Purkinje system, then ventricles.",
      "wrong": [
        null,
        "This reverses the SA and AV nodes and misplaces Purkinje fibers.",
        "Ventricles are activated last, not right after the SA node.",
        "This is roughly the reverse of normal conduction."
      ]
    },
    {
      "id": "ekg2-q04",
      "chapter": "ekg2",
      "subject": "ekg",
      "q": "A patient asks which valve sits between the left atrium and left ventricle. What is it?",
      "choices": [
        "Tricuspid valve",
        "Mitral valve",
        "Pulmonary valve",
        "Aortic valve"
      ],
      "answer": 1,
      "why": "The mitral valve separates the left atrium from the left ventricle.",
      "wrong": [
        "The tricuspid valve is on the right side.",
        null,
        "The pulmonary valve leads to the pulmonary artery.",
        "The aortic valve leads from left ventricle to aorta."
      ]
    },
    {
      "id": "ekg2-q05",
      "chapter": "ekg2",
      "subject": "ekg",
      "q": "After an EKG in an isolation room, how should reusable lead wires and the machine be handled?",
      "choices": [
        "Disinfect per facility and manufacturer instructions",
        "Wipe only visible soil, since electrodes were disposable",
        "Spray liquid directly into ports to reach hidden germs",
        "Return them to service after air-drying for ten minutes"
      ],
      "answer": 0,
      "why": "Reusable equipment is cleaned and disinfected between patients by approved methods.",
      "wrong": [
        null,
        "Invisible contamination still requires disinfection.",
        "Liquid in ports can damage equipment and create hazards.",
        "Air-drying alone is not disinfection."
      ]
    },
    {
      "id": "ekg2-q06",
      "chapter": "ekg2",
      "subject": "ekg",
      "q": "You are placing V1 on an adult. Which landmark is correct?",
      "choices": [
        "Fourth intercostal space, left sternal border",
        "Fourth intercostal space, right sternal border",
        "Fifth intercostal space, midclavicular line",
        "Second intercostal space, right sternal border"
      ],
      "answer": 1,
      "why": "V1 is in the fourth intercostal space at the right sternal border.",
      "wrong": [
        "That left-sided position is V2.",
        null,
        "That is the position for V4.",
        "The second space is a common too-high placement error."
      ]
    },
    {
      "id": "ekg2-q07",
      "chapter": "ekg2",
      "subject": "ekg",
      "q": "Which placement is correct for V4 before you position V3?",
      "choices": [
        "Fourth intercostal space at the left sternal border",
        "Level of V6 in the anterior axillary line",
        "Fifth intercostal space in the midclavicular line",
        "Midway between V2 and the left shoulder"
      ],
      "answer": 2,
      "why": "V4 is fifth intercostal space, midclavicular line; V3 then goes midway between V2 and V4.",
      "wrong": [
        "That describes V2.",
        "Anterior axillary level with V4 describes V5.",
        null,
        "V3 is midway between V2 and V4, not toward the shoulder."
      ]
    },
    {
      "id": "ekg2-q08",
      "chapter": "ekg2",
      "subject": "ekg",
      "q": "A coworker follows the fifth rib space downward to place V6. What is the standard correction?",
      "choices": [
        "Place V6 level with V2 at the midaxillary line",
        "Place V6 below V4 at the anterior axillary line",
        "Place V6 midway between V4 and the sternum",
        "Place V6 level with V4 at the midaxillary line"
      ],
      "answer": 3,
      "why": "V5 and V6 stay in the horizontal plane of V4; V6 is midaxillary.",
      "wrong": [
        "V2 is higher, in the fourth intercostal space.",
        "Anterior axillary is V5, and it stays level with V4.",
        "Medial placement would not be a lateral chest lead.",
        null
      ]
    },
    {
      "id": "ekg2-q09",
      "chapter": "ekg2",
      "subject": "ekg",
      "q": "How many electrodes are placed on the body for a standard 12-lead EKG?",
      "choices": [
        "Twelve: six limb and six chest",
        "Nine: three limb and six chest",
        "Fourteen: eight limb and six chest",
        "Ten: four limb and six chest"
      ],
      "answer": 3,
      "why": "Ten electrodes produce twelve leads, or electrical views.",
      "wrong": [
        "Twelve is the number of leads, not electrodes.",
        "Four limb electrodes are used, including the right leg reference.",
        "No standard 12-lead setup uses fourteen electrodes.",
        null
      ]
    },
    {
      "id": "ekg2-q10",
      "chapter": "ekg2",
      "subject": "ekg",
      "q": "A patient has a below-knee amputation on the left. How should limb electrodes be adapted?",
      "choices": [
        "Skip the left leg electrode and record with nine electrodes",
        "Put both leg electrodes together on the right ankle",
        "Place it distally on the remaining limb, opposite side symmetrical",
        "Move the left leg electrode to the left wrist instead"
      ],
      "answer": 2,
      "why": "On a shortened limb the electrode goes distally, with the opposite electrode placed symmetrically.",
      "wrong": [
        "All limb electrodes are still needed for the leads.",
        "Stacking electrodes on one ankle distorts the limb leads.",
        null,
        "A wrist site would not represent the left leg."
      ]
    },
    {
      "id": "ekg2-q11",
      "chapter": "ekg2",
      "subject": "ekg",
      "q": "The provider orders right-sided chest leads for suspected dextrocardia. What must you be sure to do?",
      "choices": [
        "Record it as standard so the computer reads it normally",
        "Label the tracing clearly as right-sided placement",
        "Reverse only the arm electrodes and keep chest leads",
        "Use standard sites but rename V1 through V6"
      ],
      "answer": 1,
      "why": "Modified placement must be labeled so it is not interpreted as a standard tracing.",
      "wrong": [
        "Unlabeled modification invites a wrong interpretation.",
        null,
        "Arm reversal alone is not right-sided chest placement.",
        "Renaming standard sites does not record the right chest."
      ]
    },
    {
      "id": "ekg2-q12",
      "chapter": "ekg2",
      "subject": "ekg",
      "q": "A patient late in pregnancy becomes short of breath lying flat for an EKG. What should you do?",
      "choices": [
        "Raise the head of the bed, monitor, and document position",
        "Insist on flat positioning because standards allow no change",
        "Record standing without telling anyone about symptoms",
        "Cancel without informing the ordering clinical team"
      ],
      "answer": 0,
      "why": "Comfort and safety come first; nonstandard position is documented for the interpreter.",
      "wrong": [
        null,
        "A breathless patient should not be forced flat.",
        "Symptoms and position both need to be communicated.",
        "The team needs to know the test was not completed."
      ]
    },
    {
      "id": "ekg2-q13",
      "chapter": "ekg2",
      "subject": "ekg",
      "q": "Chest electrodes will not stick on a patient with lotion and dense hair at the sites. What is the best prep?",
      "choices": [
        "Shave aggressively and apply electrodes to irritated skin",
        "Clip hair if needed, clean and dry skin, then reapply",
        "Add extra gel over the lotion and press harder",
        "Move electrodes to hairless spots away from landmarks"
      ],
      "answer": 1,
      "why": "Clean, dry, clipped skin improves contact while keeping correct landmarks.",
      "wrong": [
        "Aggressive shaving can irritate skin and worsen contact.",
        null,
        "Lotion under gel still blocks good contact.",
        "Moving off landmarks changes the tracing's meaning."
      ]
    },
    {
      "id": "ekg2-q14",
      "chapter": "ekg2",
      "subject": "ekg",
      "q": "The baseline slowly drifts up and down across the page. Which artifact and fix fit best?",
      "choices": [
        "Somatic tremor; warm the patient and support the limbs",
        "AC interference; move cords away from power sources",
        "Interrupted baseline; replace a broken lead wire",
        "Wandering baseline; improve skin prep and electrode contact"
      ],
      "answer": 3,
      "why": "Wandering baseline usually comes from poor contact, lotion, or breathing movement.",
      "wrong": [
        "Somatic tremor is fuzzy muscle noise, not slow drift.",
        "AC interference is a regular fine 60-cycle fuzz.",
        "Interrupted baseline shows breaks or a flat line.",
        null
      ]
    },
    {
      "id": "ekg2-q15",
      "chapter": "ekg2",
      "subject": "ekg",
      "q": "A shivering patient produces irregular fuzzy noise over the complexes. What should you try first?",
      "choices": [
        "Increase paper speed to spread the complexes apart",
        "Switch to half gain so the noise looks smaller",
        "Warm and reassure them, support limbs, then repeat",
        "Move the machine away from the wall outlet"
      ],
      "answer": 2,
      "why": "Muscle tremor artifact improves when the patient is warm, relaxed, and supported.",
      "wrong": [
        "Paper speed changes spacing, not muscle noise.",
        "Half gain shrinks everything and hides detail.",
        null,
        "Moving from outlets targets AC interference, not shivering."
      ]
    },
    {
      "id": "ekg2-q16",
      "chapter": "ekg2",
      "subject": "ekg",
      "q": "A tracing shows uniform fine spikes at sixty cycles per second. What is the likely source?",
      "choices": [
        "Electrical interference from nearby equipment or cords",
        "Muscle tremor from a cold, anxious patient",
        "Loose chest electrode lifting with each breath",
        "Ventricular fibrillation with a palpable pulse"
      ],
      "answer": 0,
      "why": "Regular 60 Hz fuzz is alternating current interference.",
      "wrong": [
        null,
        "Muscle tremor is irregular, not uniform sixty-cycle spikes.",
        "A lifting electrode more often wanders or breaks the baseline.",
        "Ventricular fibrillation is chaotic and pulseless, not fine regular fuzz."
      ]
    },
    {
      "id": "ekg2-q17",
      "chapter": "ekg2",
      "subject": "ekg",
      "q": "Lead II goes flat with sharp breaks whenever the cable moves. What should you check first?",
      "choices": [
        "Loose connection or broken lead wire",
        "Patient's caffeine intake that morning",
        "Paper speed set at 25 mm per second",
        "Chest hair under the V4 electrode"
      ],
      "answer": 0,
      "why": "An interrupted baseline points to a loose or broken connection.",
      "wrong": [
        null,
        "Caffeine may raise rate but does not break the baseline.",
        "25 mm per second is standard speed.",
        "V4 contact would affect V4, not break lead II with cable movement."
      ]
    },
    {
      "id": "ekg2-q18",
      "chapter": "ekg2",
      "subject": "ekg",
      "q": "At standard paper speed of 25 mm per second, what time does one small box represent?",
      "choices": [
        "0.20 seconds",
        "0.10 seconds",
        "0.04 seconds",
        "1.0 seconds"
      ],
      "answer": 2,
      "why": "One small box is 1 mm, equal to 0.04 seconds at 25 mm per second.",
      "wrong": [
        "0.20 seconds is one large box.",
        "0.10 seconds is two and a half small boxes.",
        null,
        "One second is twenty-five small boxes."
      ]
    },
    {
      "id": "ekg2-q19",
      "chapter": "ekg2",
      "subject": "ekg",
      "q": "QRS complexes are so tall they overlap neighboring leads. After checking placement, what adjustment may help?",
      "choices": [
        "Use double gain and label the tracing clearly",
        "Slow paper speed to 5 mm per second",
        "Remove the right leg reference electrode",
        "Use half standard gain and label the tracing"
      ],
      "answer": 3,
      "why": "Half standard gain, 5 mm per millivolt, reduces height and must be noted.",
      "wrong": [
        "Double gain would make complexes taller still.",
        "Slowing speed crowds beats and does not reduce height.",
        "The reference electrode is needed to reduce noise.",
        null
      ]
    },
    {
      "id": "ekg2-q20",
      "chapter": "ekg2",
      "subject": "ekg",
      "q": "The calibration pulse at standard gain should show which height for 1 millivolt?",
      "choices": [
        "5 millimeters",
        "10 millimeters",
        "25 millimeters",
        "1 millimeter"
      ],
      "answer": 1,
      "why": "Standard gain is 10 mm per millivolt.",
      "wrong": [
        "5 mm per millivolt is half standard gain.",
        null,
        "25 refers to standard paper speed in mm per second.",
        "1 mm is 0.1 millivolt at standard gain."
      ]
    },
    {
      "id": "ekg2-q21",
      "chapter": "ekg2",
      "subject": "ekg",
      "q": "During a supervised exercise stress test, a patient reports growing chest pain and looks pale. What should you do?",
      "choices": [
        "Encourage them to finish the stage for a complete result",
        "Lower the treadmill quietly and say nothing unless they fall",
        "Alert the supervising clinician at once and follow stop protocol",
        "Record a resting EKG later and note pain in the chart"
      ],
      "answer": 2,
      "why": "Chest pain and pallor during stress testing need immediate clinician assessment.",
      "wrong": [
        "Pushing through warning symptoms can be dangerous.",
        "Silently changing the test hides a safety event.",
        null,
        "Waiting until later delays urgent assessment."
      ]
    },
    {
      "id": "ekg2-q22",
      "chapter": "ekg2",
      "subject": "ekg",
      "q": "A Holter patient asks what to do if an electrode falls off at home. What instruction is standard?",
      "choices": [
        "Reattach it as taught and note the time",
        "Leave it off until the monitor is returned",
        "Tape the wire to clothing near the site",
        "Remove the whole monitor and mail it back"
      ],
      "answer": 0,
      "why": "Patients are taught to restore electrodes and diary the time so gaps can be explained.",
      "wrong": [
        null,
        "Leaving it off loses recording from that channel.",
        "A wire on clothing records no skin signal.",
        "Removing the monitor ends the study early."
      ]
    },
    {
      "id": "ekg2-q23",
      "chapter": "ekg2",
      "subject": "ekg",
      "q": "On 5-lead telemetry, what does the chest electrode mainly add over limb monitoring?",
      "choices": [
        "A blood pressure reading with every heartbeat",
        "A precordial view, often V1, for rhythm and conduction",
        "Oxygen saturation from the chest wall skin",
        "A second ground that replaces the right leg"
      ],
      "answer": 1,
      "why": "The fifth electrode provides a chest lead view such as V1.",
      "wrong": [
        "Telemetry electrodes do not measure blood pressure.",
        null,
        "Oxygen saturation needs a pulse oximeter probe.",
        "It is an exploring chest electrode, not just a ground."
      ]
    },
    {
      "id": "ekg2-q24",
      "chapter": "ekg2",
      "subject": "ekg",
      "q": "You are recording an EKG on a small child who is crying and moving. Which approach is best?",
      "choices": [
        "Use adult electrodes trimmed with scissors to fit",
        "Hold the child down firmly until the tracing ends",
        "Accept heavy artifact because children always move",
        "Pediatric electrodes, caregiver nearby, wait for calm"
      ],
      "answer": 3,
      "why": "Pediatric electrodes and a calm, caregiver-supported child give a usable tracing.",
      "wrong": [
        "Trimming electrodes can damage gel and adhesive contact.",
        "Forceful restraint increases movement artifact and distress.",
        "Heavy artifact can hide the rhythm the team needs.",
        null
      ]
    },
    {
      "id": "ekg3-q01",
      "chapter": "ekg3",
      "subject": "ekg",
      "q": "A regular rhythm has four large boxes between R waves. What is the heart rate?",
      "choices": [
        "60 beats per minute",
        "100 beats per minute",
        "150 beats per minute",
        "75 beats per minute"
      ],
      "answer": 3,
      "why": "300 divided by 4 large boxes equals 75 beats per minute.",
      "wrong": [
        "60 would be five large boxes between R waves.",
        "100 would be three large boxes between R waves.",
        "150 would be two large boxes between R waves.",
        null
      ]
    },
    {
      "id": "ekg3-q02",
      "chapter": "ekg3",
      "subject": "ekg",
      "q": "An irregular rhythm shows eight QRS complexes in a six-second strip. What rate do you report?",
      "choices": [
        "About 48 beats per minute",
        "About 80 beats per minute",
        "About 120 beats per minute",
        "About 160 beats per minute"
      ],
      "answer": 1,
      "why": "The six-second method multiplies QRS count by ten: 8 times 10 is 80.",
      "wrong": [
        "48 comes from multiplying by six, the ten-second method.",
        null,
        "120 would require twelve complexes in six seconds.",
        "160 would require sixteen complexes in six seconds."
      ]
    },
    {
      "id": "ekg3-q03",
      "chapter": "ekg3",
      "subject": "ekg",
      "q": "You measure a PR interval of 0.16 seconds in an adult. How should you classify it?",
      "choices": [
        "Within the normal 0.12 to 0.20 second range",
        "Prolonged, consistent with first-degree AV block",
        "Short, suggesting an accessory pathway pattern",
        "Wide, consistent with bundle branch block"
      ],
      "answer": 0,
      "why": "Normal PR interval is 120 to 200 milliseconds.",
      "wrong": [
        null,
        "First-degree block needs a PR over 0.20 seconds.",
        "A short PR is under 0.12 seconds.",
        "Bundle branch block is judged by QRS width and shape."
      ]
    },
    {
      "id": "ekg3-q04",
      "chapter": "ekg3",
      "subject": "ekg",
      "q": "A QRS complex measures 0.09 seconds. What does that width indicate?",
      "choices": [
        "Bundle branch block by width alone",
        "A ventricular escape rhythm for sure",
        "Normal ventricular conduction time",
        "First-degree atrioventricular block"
      ],
      "answer": 2,
      "why": "Normal QRS duration is under 0.12 seconds (120 milliseconds).",
      "wrong": [
        "Bundle branch block generally has QRS of 0.12 seconds or more.",
        "Ventricular rhythms are usually wide, and width alone is not proof.",
        null,
        "First-degree block is a long PR interval, not QRS width."
      ]
    },
    {
      "id": "ekg3-q05",
      "chapter": "ekg3",
      "subject": "ekg",
      "q": "When checking the QT interval, which measurement is correct?",
      "choices": [
        "Start of P wave to start of QRS complex",
        "QRS start to T end, corrected for rate",
        "End of QRS to start of the T wave",
        "Start of T wave to the next P wave"
      ],
      "answer": 1,
      "why": "QT runs from QRS onset to T-wave end and is interpreted with rate correction.",
      "wrong": [
        "That describes the PR interval.",
        null,
        "That is mainly the ST segment.",
        "That spans diastole, not the QT interval."
      ]
    },
    {
      "id": "ekg3-q06",
      "chapter": "ekg3",
      "subject": "ekg",
      "q": "A resting athlete has a regular rhythm at 52, a P wave before each narrow QRS, and no symptoms. What is this?",
      "choices": [
        "Sinus tachycardia",
        "Junctional escape rhythm",
        "Sinus bradycardia",
        "Complete heart block"
      ],
      "answer": 2,
      "why": "Sinus rhythm under 60 beats per minute is sinus bradycardia; symptoms guide urgency.",
      "wrong": [
        "Sinus tachycardia is over 100 beats per minute.",
        "Junctional rhythm lacks normal preceding sinus P waves.",
        null,
        "Complete block shows P waves unrelated to QRS complexes."
      ]
    },
    {
      "id": "ekg3-q07",
      "chapter": "ekg3",
      "subject": "ekg",
      "q": "A febrile patient has a regular rhythm at 118 with a uniform P wave before each narrow QRS. What fits best?",
      "choices": [
        "Sinus tachycardia",
        "Atrial fibrillation",
        "Ventricular tachycardia",
        "Sinus arrhythmia"
      ],
      "answer": 0,
      "why": "Sinus rhythm over 100 beats per minute is sinus tachycardia, often a response to fever or pain.",
      "wrong": [
        null,
        "Atrial fibrillation is irregularly irregular without clear P waves.",
        "Ventricular tachycardia has wide QRS complexes.",
        "Sinus arrhythmia varies with breathing at normal rates."
      ]
    },
    {
      "id": "ekg3-q08",
      "chapter": "ekg3",
      "subject": "ekg",
      "q": "A rhythm is irregularly irregular, with no clear P waves and a wavy baseline. What should you recognize and report?",
      "choices": [
        "Atrial flutter",
        "Sinus arrhythmia",
        "First-degree AV block",
        "Atrial fibrillation"
      ],
      "answer": 3,
      "why": "No distinct P waves plus an irregularly irregular ventricular response is atrial fibrillation.",
      "wrong": [
        "Flutter shows organized sawtooth flutter waves.",
        "Sinus arrhythmia keeps a P wave before each QRS.",
        "First-degree block is regular with a long PR.",
        null
      ]
    },
    {
      "id": "ekg3-q09",
      "chapter": "ekg3",
      "subject": "ekg",
      "q": "A tracing shows sawtooth waves between narrow QRS complexes, atrial activity near 300 per minute. What is it?",
      "choices": [
        "Atrial flutter",
        "Atrial fibrillation",
        "Ventricular fibrillation",
        "Wandering pacemaker"
      ],
      "answer": 0,
      "why": "Sawtooth flutter waves around 300 per minute define atrial flutter.",
      "wrong": [
        null,
        "Fibrillation has disorganized atrial activity, not sawtooth waves.",
        "Ventricular fibrillation is chaotic without QRS complexes.",
        "Wandering pacemaker shows changing P-wave shapes."
      ]
    },
    {
      "id": "ekg3-q10",
      "chapter": "ekg3",
      "subject": "ekg",
      "q": "One early beat has an oddly shaped P wave followed by a narrow QRS, then the sinus rhythm resumes. What is it?",
      "choices": [
        "Premature ventricular contraction",
        "Ventricular escape beat",
        "Pacemaker capture beat",
        "Premature atrial contraction"
      ],
      "answer": 3,
      "why": "An early ectopic P wave with narrow QRS is a premature atrial contraction.",
      "wrong": [
        "A PVC is early and wide, without a preceding P wave.",
        "Escape beats come late after a pause, not early.",
        "A paced beat begins with a pacing spike.",
        null
      ]
    },
    {
      "id": "ekg3-q11",
      "chapter": "ekg3",
      "subject": "ekg",
      "q": "One early beat is wide and bizarre, has no P wave before it, and is followed by a pause. What is it?",
      "choices": [
        "Premature atrial contraction",
        "Premature ventricular contraction",
        "Sinus pause with escape",
        "Atrial flutter wave"
      ],
      "answer": 1,
      "why": "An early wide QRS without a preceding P wave is a premature ventricular contraction.",
      "wrong": [
        "A PAC has an early P wave and usually narrow QRS.",
        null,
        "An escape beat follows a pause rather than coming early.",
        "Flutter waves are atrial sawtooth deflections, not wide QRS beats."
      ]
    },
    {
      "id": "ekg3-q12",
      "chapter": "ekg3",
      "subject": "ekg",
      "q": "Every P wave is followed by a QRS, but the PR interval is fixed at 0.26 seconds. What pattern is this?",
      "choices": [
        "Mobitz type I block",
        "Mobitz type II block",
        "First-degree AV block",
        "Complete heart block"
      ],
      "answer": 2,
      "why": "A fixed PR over 0.20 seconds with no dropped beats is first-degree AV block.",
      "wrong": [
        "Mobitz I lengthens PR until a beat drops.",
        "Mobitz II suddenly drops beats without PR lengthening.",
        null,
        "Complete block has no consistent P-to-QRS relationship."
      ]
    },
    {
      "id": "ekg3-q13",
      "chapter": "ekg3",
      "subject": "ekg",
      "q": "The PR interval grows longer each beat until one P wave has no QRS, then the cycle repeats. What is this?",
      "choices": [
        "Mobitz type II second-degree AV block",
        "First-degree AV block with sinus rhythm",
        "Mobitz type I second-degree AV block",
        "Third-degree complete heart block"
      ],
      "answer": 2,
      "why": "Progressive PR lengthening before a dropped QRS is Mobitz I, or Wenckebach.",
      "wrong": [
        "Mobitz II drops beats suddenly with fixed PR intervals.",
        "First-degree block drops no beats.",
        null,
        "Complete block shows independent atrial and ventricular rhythms."
      ]
    },
    {
      "id": "ekg3-q14",
      "chapter": "ekg3",
      "subject": "ekg",
      "q": "PR intervals stay fixed, then a QRS suddenly drops without warning. Why does this need prompt escalation?",
      "choices": [
        "Mobitz I usually needs a pacemaker the same day",
        "Mobitz II can progress suddenly to complete block",
        "First-degree block often causes ventricular fibrillation",
        "Sinus arrhythmia can stop the ventricles entirely"
      ],
      "answer": 1,
      "why": "Sudden dropped beats with fixed PR is Mobitz II, a higher-risk infranodal block.",
      "wrong": [
        "The pattern described is not Mobitz I.",
        null,
        "First-degree block does not typically cause fibrillation.",
        "Sinus arrhythmia is a benign rate variation."
      ]
    },
    {
      "id": "ekg3-q15",
      "chapter": "ekg3",
      "subject": "ekg",
      "q": "P waves march through at 80 and wide QRS complexes occur independently at 38. What do you recognize?",
      "choices": [
        "Sinus bradycardia; routine filing is fine",
        "Atrial flutter with 2 to 1 conduction",
        "First-degree block with a long PR",
        "Complete heart block; escalate urgently"
      ],
      "answer": 3,
      "why": "Independent atrial and ventricular rhythms mean third-degree block and need urgent care.",
      "wrong": [
        "Sinus bradycardia keeps each P linked to a QRS.",
        "Flutter has sawtooth waves, not marching P waves.",
        "First-degree block still conducts every P wave.",
        null
      ]
    },
    {
      "id": "ekg3-q16",
      "chapter": "ekg3",
      "subject": "ekg",
      "q": "A patient with a pulse develops a regular wide-complex rhythm at 180 and feels faint. What should you do?",
      "choices": [
        "Call for urgent help, stay with them, and keep monitoring",
        "Finish routine paperwork, then mention it at shift change",
        "Remove electrodes so the alarm stops sounding loudly",
        "Tell them to cough hard and drive to urgent care"
      ],
      "answer": 0,
      "why": "Possible ventricular tachycardia with symptoms is an emergency for the clinical team.",
      "wrong": [
        null,
        "Delay risks deterioration to a pulseless rhythm.",
        "Silencing monitoring hides a dangerous rhythm.",
        "A faint patient with wide tachycardia must not drive or self-treat."
      ]
    },
    {
      "id": "ekg3-q17",
      "chapter": "ekg3",
      "subject": "ekg",
      "q": "The monitor shows chaotic waves with no QRS complexes, and the patient is unresponsive with no pulse. What comes first?",
      "choices": [
        "Repeat skin prep and record a cleaner 12-lead",
        "Check the chart for the patient's last EKG",
        "Ask the patient to lie still and breathe slowly",
        "Call a code, start CPR, and get the defibrillator"
      ],
      "answer": 3,
      "why": "Pulseless ventricular fibrillation needs a code, CPR, and defibrillation by the response team.",
      "wrong": [
        "A pulseless patient cannot wait for a cleaner tracing.",
        "Chart review delays CPR in cardiac arrest.",
        "An unresponsive pulseless patient cannot follow instructions.",
        null
      ]
    },
    {
      "id": "ekg3-q18",
      "chapter": "ekg3",
      "subject": "ekg",
      "q": "A monitor goes flat. The patient is unresponsive and pulseless after a quick lead check. What is the right action?",
      "choices": [
        "Call a code and start CPR at once",
        "Shock the flat line with the defibrillator",
        "Assume artifact and leave to find new cables",
        "Record a rhythm strip for the chart first"
      ],
      "answer": 0,
      "why": "True asystole is treated with a code and CPR; it is not a shockable rhythm.",
      "wrong": [
        null,
        "Asystole is not defibrillated.",
        "Leaving a pulseless patient delays CPR.",
        "Documentation never comes before resuscitation."
      ]
    },
    {
      "id": "ekg3-q19",
      "chapter": "ekg3",
      "subject": "ekg",
      "q": "A patient with chest pain has clear ST-segment elevation in several related leads. What is your role?",
      "choices": [
        "Diagnose the infarct location and order cardiac enzymes",
        "Send them to the waiting room until labs return",
        "Notify provider at once and keep them monitored",
        "Repeat the EKG in an hour to see if it persists"
      ],
      "answer": 2,
      "why": "Possible ST-elevation injury with chest pain is escalated at once; the provider diagnoses and orders treatment.",
      "wrong": [
        "Ordering tests and final diagnosis are provider roles.",
        "A possible heart attack must not wait unmonitored.",
        null,
        "Delaying an hour can cost heart muscle."
      ]
    },
    {
      "id": "ekg3-q20",
      "chapter": "ekg3",
      "subject": "ekg",
      "q": "Sharp vertical spikes appear just before wide QRS complexes in a patient with an implanted device. What are they?",
      "choices": [
        "AC interference spikes",
        "Pacemaker spikes",
        "Premature atrial beats",
        "Delta waves of preexcitation"
      ],
      "answer": 1,
      "why": "A pacing spike before a wide QRS shows ventricular pacing.",
      "wrong": [
        "AC interference is continuous fine fuzz, not single spikes before beats.",
        null,
        "Premature atrial beats have P waves and QRS complexes.",
        "Delta waves are slurred QRS upstrokes, not vertical spikes."
      ]
    },
    {
      "id": "ekg3-q21",
      "chapter": "ekg3",
      "subject": "ekg",
      "q": "A QRS of 0.14 seconds has an rsR prime pattern in V1 and wide slurred S waves laterally. What pattern fits?",
      "choices": [
        "Left bundle branch block",
        "Right bundle branch block",
        "First-degree AV block",
        "Ventricular fibrillation"
      ],
      "answer": 1,
      "why": "Wide QRS with rsR prime in V1 is classic right bundle branch block.",
      "wrong": [
        "Left bundle block has broad notched R waves laterally and deep S in V1.",
        null,
        "First-degree block affects PR, not QRS shape this way.",
        "Fibrillation has no organized QRS complexes."
      ]
    },
    {
      "id": "ekg3-q22",
      "chapter": "ekg3",
      "subject": "ekg",
      "q": "The machine prints 'normal EKG' but the patient is pale, sweaty, and reporting severe chest pressure. What should you do?",
      "choices": [
        "Reassure them the computer has ruled out heart problems",
        "File the tracing as routine because the printout is normal",
        "Escalate based on the patient, not the machine statement",
        "Delete the symptoms from your note to match the printout"
      ],
      "answer": 2,
      "why": "Automated interpretations can miss emergencies; symptoms and clinician review govern urgency.",
      "wrong": [
        "A computer statement cannot rule out a heart attack.",
        "Severe chest pressure is never routine filing.",
        null,
        "Notes must record symptoms accurately."
      ]
    },
    {
      "id": "cpt1-q01",
      "chapter": "cpt1",
      "subject": "phlebotomy",
      "q": "What is serum, compared with plasma?",
      "choices": [
        "Liquid from anticoagulated blood",
        "Liquid left after blood clots",
        "Red cells suspended in saline",
        "Whole blood without platelets"
      ],
      "answer": 1,
      "why": "Serum is the liquid portion after clotting; it lacks fibrinogen used in the clot.",
      "wrong": [
        "That liquid is plasma, because anticoagulant prevented clotting.",
        null,
        "Red cells in saline are a cell suspension, not serum.",
        "Removing only platelets would still leave other cells and plasma."
      ]
    },
    {
      "id": "cpt1-q02",
      "chapter": "cpt1",
      "subject": "phlebotomy",
      "q": "Which blood component carries oxygen using hemoglobin?",
      "choices": [
        "Platelets in circulation",
        "White blood cells",
        "Plasma proteins alone",
        "Red blood cells"
      ],
      "answer": 3,
      "why": "Red blood cells contain hemoglobin, which binds and transports oxygen.",
      "wrong": [
        "Platelets mainly help form clots.",
        "White cells defend against infection.",
        "Plasma carries many substances, but hemoglobin is inside red cells.",
        null
      ]
    },
    {
      "id": "cpt1-q03",
      "chapter": "cpt1",
      "subject": "phlebotomy",
      "q": "A phlebotomist's core effect on test quality is mainly in which phase?",
      "choices": [
        "The preanalytical phase",
        "The analytical instrument phase",
        "The postanalytical reporting phase",
        "The physician treatment phase"
      ],
      "answer": 0,
      "why": "Identification, collection, handling, and transport occur before analysis and can determine whether a result is valid.",
      "wrong": [
        null,
        "Instruments and laboratory staff perform the analysis.",
        "Reporting follows analysis, although errors there also matter.",
        "Treatment decisions belong to the clinical team."
      ]
    },
    {
      "id": "cpt1-q04",
      "chapter": "cpt1",
      "subject": "phlebotomy",
      "q": "Which vein is usually preferred first in the antecubital fossa when suitable?",
      "choices": [
        "Basilic vein near the artery",
        "Cephalic vein on the thumb side",
        "Median cubital vein",
        "Any visible wrist vein at all"
      ],
      "answer": 2,
      "why": "The median cubital vein is often large, well anchored, and farther from major nerves and arteries than the basilic.",
      "wrong": [
        "The basilic can be close to the brachial artery and nerves, so it is used with extra caution.",
        "The cephalic is a reasonable alternative but not usually first if the median cubital is suitable.",
        null,
        "Wrist veins can be smaller and near nerves and tendons."
      ]
    },
    {
      "id": "cpt1-q05",
      "chapter": "cpt1",
      "subject": "phlebotomy",
      "q": "What does a larger gauge number mean for a needle?",
      "choices": [
        "A wider needle opening overall",
        "A smaller needle diameter",
        "A longer needle in every case",
        "A stronger vacuum in the tube"
      ],
      "answer": 1,
      "why": "Gauge runs inversely: for example, 23 gauge is narrower than 21 gauge.",
      "wrong": [
        "A wider opening has a smaller gauge number.",
        null,
        "Length is stated separately from gauge.",
        "Vacuum is a property of the collection tube."
      ]
    },
    {
      "id": "cpt1-q06",
      "chapter": "cpt1",
      "subject": "phlebotomy",
      "q": "Why must expired evacuated tubes not be used?",
      "choices": [
        "Their cap color always changes to a visibly darker shade",
        "They become sterile after the date",
        "Labels will no longer stick to them",
        "Vacuum and additive performance may fail"
      ],
      "answer": 3,
      "why": "Expiration can mean lost vacuum or unreliable additive, causing underfill or invalid results.",
      "wrong": [
        "Color change is not the dependable concern.",
        "Expiration does not improve sterility.",
        "Adhesion is not the main quality risk.",
        null
      ]
    },
    {
      "id": "cpt1-q07",
      "chapter": "cpt1",
      "subject": "phlebotomy",
      "q": "Which statement best describes whole blood?",
      "choices": [
        "Cells and plasma together, unseparated",
        "Serum remaining after the clot is fully removed",
        "Plasma with all cells removed",
        "Red cells packed by centrifugation"
      ],
      "answer": 0,
      "why": "Whole blood retains its cellular and liquid components together.",
      "wrong": [
        null,
        "That is serum.",
        "That is plasma.",
        "That is packed red cells."
      ]
    },
    {
      "id": "cpt1-q08",
      "chapter": "cpt1",
      "subject": "phlebotomy",
      "q": "A test order says STAT. What should that change?",
      "choices": [
        "Skip patient identification in order to save collection time",
        "Use any available tube on the tray",
        "Collect and deliver it urgently per policy",
        "Leave it for the next routine courier"
      ],
      "answer": 2,
      "why": "STAT means urgent priority, never a shortcut around identification or correct containers.",
      "wrong": [
        "Identification is required even in emergencies.",
        "The specified container still matters.",
        null,
        "Routine delay defeats an urgent order."
      ]
    },
    {
      "id": "cpt2-q01",
      "chapter": "cpt2",
      "subject": "phlebotomy",
      "q": "After removing gloves between patients, what comes next?",
      "choices": [
        "Put on the next pair at once",
        "Perform hand hygiene",
        "Wash the used gloves for reuse",
        "Apply sanitizer over the gloves"
      ],
      "answer": 1,
      "why": "Hand hygiene follows glove removal; gloves are single use and hands can be contaminated during removal.",
      "wrong": [
        "New gloves do not replace hand hygiene.",
        null,
        "Disposable gloves must not be washed and reused.",
        "Sanitizer is for hands, not for cleaning used gloves."
      ]
    },
    {
      "id": "cpt2-q02",
      "chapter": "cpt2",
      "subject": "phlebotomy",
      "q": "When is soap and water required instead of alcohol hand rub?",
      "choices": [
        "Before every routine blood draw",
        "Only after touching a door handle",
        "Whenever gloves were worn briefly",
        "When hands are visibly soiled"
      ],
      "answer": 3,
      "why": "Visible soil needs washing; alcohol rub is otherwise commonly used when hands are not visibly soiled, per policy.",
      "wrong": [
        "Alcohol rub can be appropriate for routine decontamination.",
        "A door handle alone does not mandate washing.",
        "Brief glove use does not by itself require soap over rub.",
        null
      ]
    },
    {
      "id": "cpt2-q03",
      "chapter": "cpt2",
      "subject": "phlebotomy",
      "q": "What is the safest action with a used safety needle?",
      "choices": [
        "Activate safety and discard in sharps",
        "Recap it carefully with two hands before disposal",
        "Bend it so it fits the trash",
        "Carry it uncovered to another room"
      ],
      "answer": 0,
      "why": "Activate the engineered safety feature and place it promptly in a puncture-resistant sharps container.",
      "wrong": [
        null,
        "Two-handed recapping is a needlestick hazard.",
        "Bending contaminated needles is prohibited and unsafe.",
        "Uncovered transport risks injury to others."
      ]
    },
    {
      "id": "cpt2-q04",
      "chapter": "cpt2",
      "subject": "phlebotomy",
      "q": "A sharps container is filled past its fill line. What do you do?",
      "choices": [
        "Push contents down to make room",
        "Keep using it until the lid resists",
        "Close and replace it per policy",
        "Empty it into a red biohazard bag"
      ],
      "answer": 2,
      "why": "Overfilled containers cause injuries; close and replace through the facility process.",
      "wrong": [
        "Pushing contents risks puncture.",
        "Continued use increases needlestick risk.",
        null,
        "Sharps are not emptied into bags."
      ]
    },
    {
      "id": "cpt2-q05",
      "chapter": "cpt2",
      "subject": "phlebotomy",
      "q": "Which detail may be shared in a public waiting area under HIPAA principles?",
      "choices": [
        "A diagnosis if spoken fairly quietly in the waiting room",
        "Only the minimum necessary, discreetly",
        "Full results if family is nearby",
        "A medical record number called loudly"
      ],
      "answer": 1,
      "why": "Protected health information should be limited to the minimum necessary and discussed privately. HIPAA is the Health Insurance Portability and Accountability Act.",
      "wrong": [
        "Quiet speech does not make an unnecessary disclosure acceptable.",
        null,
        "Family presence alone is not authorization for full results.",
        "Calling identifiers loudly exposes private information."
      ]
    },
    {
      "id": "cpt2-q06",
      "chapter": "cpt2",
      "subject": "phlebotomy",
      "q": "You stick yourself with a used needle. What is the immediate sequence?",
      "choices": [
        "Finish the shift, then mention it",
        "Squeeze hard and apply bleach",
        "Wait for symptoms before reporting it to a supervisor",
        "Wash, report, and seek evaluation promptly"
      ],
      "answer": 3,
      "why": "Wash with soap and water, report at once, and get prompt medical evaluation for post-exposure decisions.",
      "wrong": [
        "Delay can miss time-sensitive prophylaxis.",
        "Bleach damages tissue and is not recommended.",
        "Symptoms are not the trigger for reporting.",
        null
      ]
    },
    {
      "id": "cpt2-q07",
      "chapter": "cpt2",
      "subject": "phlebotomy",
      "q": "A patient is on airborne precautions. Which protection is central?",
      "choices": [
        "A fit-tested respirator",
        "A loose surgical mask only",
        "Gloves without respiratory cover",
        "A gown worn over street clothes"
      ],
      "answer": 0,
      "why": "Airborne precautions call for a fit-tested respirator such as an N95 or higher, plus other indicated personal protective equipment.",
      "wrong": [
        null,
        "A loose mask may not seal against airborne particles.",
        "Gloves do not protect the airway.",
        "A gown alone does not address inhalation."
      ]
    },
    {
      "id": "cpt2-q08",
      "chapter": "cpt2",
      "subject": "phlebotomy",
      "q": "Point-of-care glucose controls are out of range. What should happen?",
      "choices": [
        "Record patient results with a note",
        "Repeat patients until values look normal",
        "Do not test patients until resolved",
        "Use expired strips to compare"
      ],
      "answer": 2,
      "why": "Failed quality control means the system is not verified; troubleshoot per manufacturer and policy first.",
      "wrong": [
        "A note does not make unverified results valid.",
        "Repeating to get a preferred value is improper.",
        null,
        "Expired strips add another unreliable variable."
      ]
    },
    {
      "id": "cpt2-q09",
      "chapter": "cpt2",
      "subject": "phlebotomy",
      "q": "Why check refrigerator temperatures on schedule?",
      "choices": [
        "To prove the centrifuge is balanced",
        "To verify stored specimens stayed in range",
        "To replace tube expiration checks",
        "To calibrate every point-of-care meter on the unit"
      ],
      "answer": 1,
      "why": "Temperature logs document storage conditions and reveal excursions that may affect specimens or reagents.",
      "wrong": [
        "Centrifuge balance is a separate check.",
        null,
        "Tube dates still need inspection.",
        "Meters need their own control procedures."
      ]
    },
    {
      "id": "cpt2-q10",
      "chapter": "cpt2",
      "subject": "phlebotomy",
      "q": "Blood spills on a work surface. What is the proper general approach?",
      "choices": [
        "Dry paper towel, then resume work",
        "Water only, wiped toward yourself",
        "Alcohol sprayed from across the room and left to evaporate",
        "Gloves, approved disinfectant, required contact time"
      ],
      "answer": 3,
      "why": "Use personal protective equipment and a facility-approved disinfectant for blood, observing its contact time and disposal rules.",
      "wrong": [
        "Dry wiping does not disinfect.",
        "Water alone is not disinfection.",
        "Distant spraying does not ensure coverage or contact time.",
        null
      ]
    },
    {
      "id": "cpt3-q01",
      "chapter": "cpt3",
      "subject": "phlebotomy",
      "q": "Which pair is an acceptable two-identifier check for an inpatient?",
      "choices": [
        "Full name and date of birth on wristband",
        "Room number and bed position listed on the assignment board",
        "Diagnosis and ordering clinician",
        "First name and room number only"
      ],
      "answer": 0,
      "why": "Use at least two patient-specific identifiers, commonly full name and date of birth or medical record number, matched to the order.",
      "wrong": [
        null,
        "Location can change and is not patient-specific.",
        "Diagnosis and clinician can be shared by many patients.",
        "Room number is not an identifier and first name alone is weak."
      ]
    },
    {
      "id": "cpt3-q02",
      "chapter": "cpt3",
      "subject": "phlebotomy",
      "q": "An alert outpatient states a different birth date than the order. What now?",
      "choices": [
        "Draw now and fix paperwork later",
        "Use the date the patient prefers",
        "Stop and resolve the discrepancy",
        "Ask another patient to confirm it"
      ],
      "answer": 2,
      "why": "Do not collect until identity and order discrepancies are resolved through policy.",
      "wrong": [
        "Collecting first creates a misidentified specimen risk.",
        "Preference does not verify the record.",
        null,
        "Other patients cannot verify this person's identity."
      ]
    },
    {
      "id": "cpt3-q03",
      "chapter": "cpt3",
      "subject": "phlebotomy",
      "q": "A patient clearly refuses a blood draw. What should you do?",
      "choices": [
        "Proceed if the order says STAT",
        "Do not draw; notify the appropriate clinician",
        "Ask family to hold the arm still",
        "Draw a smaller amount as a compromise with family present"
      ],
      "answer": 1,
      "why": "A competent patient's refusal must be respected and communicated and documented per policy.",
      "wrong": [
        "Urgency does not erase refusal.",
        null,
        "Restraining for a routine refusal is improper.",
        "A smaller draw is still the refused procedure."
      ]
    },
    {
      "id": "cpt3-q04",
      "chapter": "cpt3",
      "subject": "phlebotomy",
      "q": "For a fasting glucose, the patient drank sweetened coffee an hour ago. Best action?",
      "choices": [
        "Collect and label it fasting anyway",
        "Have the patient drink water to cancel the sugar before collection",
        "Use a gray tube to remove the sugar",
        "Check policy and notify or reschedule as directed"
      ],
      "answer": 3,
      "why": "Sweetened coffee breaks the fast; follow laboratory policy and do not misrepresent fasting status.",
      "wrong": [
        "Labeling it fasting would be false.",
        "Water does not undo absorbed sugar.",
        "Fluoride preserves glucose; it does not remove it.",
        null
      ]
    },
    {
      "id": "cpt3-q05",
      "chapter": "cpt3",
      "subject": "phlebotomy",
      "q": "What is the usual maximum tourniquet time before release is needed?",
      "choices": [
        "One minute",
        "Three full minutes",
        "Five full minutes",
        "Ten minutes if veins are small"
      ],
      "answer": 0,
      "why": "Prolonged tourniquet time, generally over one minute, can cause hemoconcentration and alter results.",
      "wrong": [
        null,
        "Three minutes is long enough to shift fluid and analytes.",
        "Five minutes risks discomfort and hemoconcentration.",
        "Small veins do not justify ten minutes."
      ]
    },
    {
      "id": "cpt3-q06",
      "chapter": "cpt3",
      "subject": "phlebotomy",
      "q": "Which site should generally be avoided for venipuncture?",
      "choices": [
        "A warm arm with a palpable vein",
        "The non-dominant arm by default",
        "An arm with an infusing IV, if alternatives exist",
        "A healthy site below a healed bruise located far away"
      ],
      "answer": 2,
      "why": "Intravenous fluid can dilute or contaminate blood; use the other arm or follow specific policy if unavoidable.",
      "wrong": [
        "Warmth and a palpable vein are favorable.",
        "Non-dominant is not a contraindication.",
        null,
        "A distant healed bruise need not rule out a healthy site."
      ]
    },
    {
      "id": "cpt3-q07",
      "chapter": "cpt3",
      "subject": "phlebotomy",
      "q": "After a mastectomy with lymph node removal, which arm is preferred?",
      "choices": [
        "The surgery side for better flow",
        "The opposite arm, unless cleared otherwise",
        "Either arm without asking anyone about the surgical history",
        "The wrist on the surgery side"
      ],
      "answer": 1,
      "why": "Avoid the affected side when possible because of lymphatic and infection concerns; follow orders and policy.",
      "wrong": [
        "Flow is not reliably better and risk is higher.",
        null,
        "History should guide site choice.",
        "Moving to the wrist does not avoid the affected limb."
      ]
    },
    {
      "id": "cpt3-q08",
      "chapter": "cpt3",
      "subject": "phlebotomy",
      "q": "Why let alcohol antiseptic dry completely before puncture?",
      "choices": [
        "Dry skin makes the vein roll less",
        "It increases tube vacuum noticeably",
        "It prevents the tourniquet from slipping",
        "Wet alcohol can sting and hemolyze blood"
      ],
      "answer": 3,
      "why": "Drying allows antisepsis and avoids introducing alcohol that can cause pain and hemolysis.",
      "wrong": [
        "Anchoring, not drying, controls rolling.",
        "Skin prep does not change tube vacuum.",
        "Tourniquet grip is unrelated.",
        null
      ]
    },
    {
      "id": "cpt3-q09",
      "chapter": "cpt3",
      "subject": "phlebotomy",
      "q": "A patient says they faint with needles. Best preparation?",
      "choices": [
        "Recline them and stay alert for symptoms",
        "Stand them up to improve blood flow before the puncture",
        "Hurry before they can sit down",
        "Tell them fainting is not possible"
      ],
      "answer": 0,
      "why": "A reclined position reduces injury risk if syncope occurs; monitor and be ready to stop.",
      "wrong": [
        null,
        "Standing increases fall risk.",
        "Rushing without positioning is unsafe.",
        "Dismissing the history ignores a real risk."
      ]
    },
    {
      "id": "cpt4-q01",
      "chapter": "cpt4",
      "subject": "phlebotomy",
      "q": "Which is the standard venous order of draw in current public CLSI summaries?",
      "choices": [
        "Citrate, cultures, EDTA, serum, gray, heparin",
        "Serum, citrate, cultures, gray, heparin, EDTA",
        "Cultures, citrate, serum, heparin, EDTA, gray",
        "EDTA, heparin, serum, citrate, cultures, gray"
      ],
      "answer": 2,
      "why": "Blood cultures, light blue citrate, red or gold serum, green heparin, lavender EDTA, then gray fluoride/oxalate. CLSI is the Clinical and Laboratory Standards Institute; follow your facility chart for product-specific variations.",
      "wrong": [
        "Cultures come before citrate, and EDTA is near the end.",
        "Serum clot activator before citrate can affect coagulation.",
        null,
        "EDTA first risks major additive carryover."
      ]
    },
    {
      "id": "cpt4-q02",
      "chapter": "cpt4",
      "subject": "phlebotomy",
      "q": "Why are blood cultures collected before other tubes?",
      "choices": [
        "To warm the vein for later tubes during the collection",
        "To protect sterility of the culture",
        "To use the strongest vacuum first",
        "To prevent serum from clotting"
      ],
      "answer": 1,
      "why": "Drawing cultures first reduces contamination from nonsterile tube stoppers and additives.",
      "wrong": [
        "Vein warming is done before puncture if needed.",
        null,
        "Vacuum strength is not the reason.",
        "Serum is supposed to clot."
      ]
    },
    {
      "id": "cpt4-q03",
      "chapter": "cpt4",
      "subject": "phlebotomy",
      "q": "A light blue tube contains which additive for coagulation tests?",
      "choices": [
        "Potassium EDTA solution",
        "Lithium heparin with gel",
        "Sodium fluoride and oxalate",
        "3.2% sodium citrate"
      ],
      "answer": 3,
      "why": "Light blue coagulation tubes commonly contain 3.2% sodium citrate and need correct fill for the blood-to-additive ratio.",
      "wrong": [
        "EDTA is lavender or pink and can invalidate coagulation tests.",
        "Heparin is green and interferes with clotting assays.",
        "Fluoride/oxalate is the gray tube.",
        null
      ]
    },
    {
      "id": "cpt4-q04",
      "chapter": "cpt4",
      "subject": "phlebotomy",
      "q": "Why must a citrate tube fill to its stated line?",
      "choices": [
        "The 9-to-1 blood ratio must hold",
        "Extra air improves clot formation",
        "The analyzer needs a full cap",
        "Citrate evaporates during transport"
      ],
      "answer": 0,
      "why": "Underfill leaves excess citrate relative to blood and can falsely prolong clotting times.",
      "wrong": [
        null,
        "Air is not a clotting aid here.",
        "The issue is ratio, not the cap.",
        "Citrate does not need topping for evaporation."
      ]
    },
    {
      "id": "cpt4-q05",
      "chapter": "cpt4",
      "subject": "phlebotomy",
      "q": "With a winged set, citrate is the only tube. What protects its fill?",
      "choices": [
        "Pull the tubing straight and tight",
        "Use a second tourniquet above it",
        "Draw a discard tube first",
        "Shake the citrate tube before filling"
      ],
      "answer": 2,
      "why": "Tubing dead-space air can underfill the first tube, so a discard tube is used before citrate when it is first.",
      "wrong": [
        "Tension can dislodge the needle.",
        "A second tourniquet does not remove tubing air.",
        null,
        "Shaking can damage cells and does not fix volume."
      ]
    },
    {
      "id": "cpt4-q06",
      "chapter": "cpt4",
      "subject": "phlebotomy",
      "q": "A gold serum separator tube generally contains what?",
      "choices": [
        "EDTA and separator gel only, without clot activator",
        "Clot activator and separator gel",
        "Citrate without any gel",
        "Fluoride to preserve glucose"
      ],
      "answer": 1,
      "why": "Gold serum separator tubes use clot activator and gel; exact products vary, so check the tube and facility chart.",
      "wrong": [
        "EDTA gel tubes are a different product.",
        null,
        "Citrate is light blue.",
        "Fluoride is in gray tubes."
      ]
    },
    {
      "id": "cpt4-q07",
      "chapter": "cpt4",
      "subject": "phlebotomy",
      "q": "Which tube is routine for a complete blood count?",
      "choices": [
        "Light blue citrate tube",
        "Gray fluoride tube",
        "Red serum tube only",
        "Lavender EDTA tube"
      ],
      "answer": 3,
      "why": "EDTA, ethylenediaminetetraacetic acid, preserves cells for a complete blood count.",
      "wrong": [
        "Citrate is for coagulation and dilutes cell counts.",
        "Fluoride/oxalate can distort cells.",
        "Serum has lost the cells to the clot.",
        null
      ]
    },
    {
      "id": "cpt4-q08",
      "chapter": "cpt4",
      "subject": "phlebotomy",
      "q": "What does sodium fluoride in a gray tube mainly do?",
      "choices": [
        "Inhibits glycolysis to preserve glucose",
        "Activates clotting within seconds of blood contact",
        "Separates serum with a gel barrier",
        "Preserves cells for a blood smear"
      ],
      "answer": 0,
      "why": "Fluoride slows glucose breakdown by cells; potassium oxalate is the usual anticoagulant partner.",
      "wrong": [
        null,
        "Clot activator belongs in serum tubes.",
        "Gel is not fluoride's role.",
        "EDTA is preferred for cell morphology."
      ]
    },
    {
      "id": "cpt4-q09",
      "chapter": "cpt4",
      "subject": "phlebotomy",
      "q": "EDTA carryover into a chemistry tube classically causes what pattern?",
      "choices": [
        "Low potassium and high calcium",
        "High glucose and high sodium",
        "High potassium and low calcium",
        "Normal minerals but low volume"
      ],
      "answer": 2,
      "why": "Potassium EDTA adds potassium and chelates calcium, one reason EDTA follows chemistry tubes.",
      "wrong": [
        "That reverses the classic pattern.",
        "EDTA carryover is not defined by high glucose and sodium.",
        null,
        "Minerals are precisely what EDTA disturbs."
      ]
    },
    {
      "id": "cpt4-q10",
      "chapter": "cpt4",
      "subject": "phlebotomy",
      "q": "At what angle is a routine venipuncture needle usually inserted, bevel up?",
      "choices": [
        "45 to 60 degrees",
        "15 to 30 degrees",
        "75 to 90 degrees",
        "Flat, at 0 degrees"
      ],
      "answer": 1,
      "why": "A shallow 15-to-30-degree angle, adjusted to vein depth, helps enter without passing through the vein.",
      "wrong": [
        "That is steep for most superficial veins.",
        null,
        "Near vertical risks going through the vein.",
        "Flat against skin will not enter properly."
      ]
    },
    {
      "id": "cpt4-q11",
      "chapter": "cpt4",
      "subject": "phlebotomy",
      "q": "When should the tourniquet be released during a successful draw?",
      "choices": [
        "Only after the needle is out",
        "After every tube is labeled",
        "Before the needle enters skin at the puncture site",
        "Once blood flow is established"
      ],
      "answer": 3,
      "why": "Release as soon as flow is established when possible, and always before needle removal, to limit hemoconcentration and hematoma.",
      "wrong": [
        "Leaving it on through removal promotes bleeding into tissue.",
        "Labeling comes too late for release.",
        "Releasing before entry loses vein distension.",
        null
      ]
    },
    {
      "id": "cpt4-q12",
      "chapter": "cpt4",
      "subject": "phlebotomy",
      "q": "How should additive tubes be mixed after filling?",
      "choices": [
        "Gentle inversions per manufacturer",
        "Vigorous shaking for ten seconds after filling it",
        "Rolling only if a clot is visible",
        "No mixing until arrival in lab"
      ],
      "answer": 0,
      "why": "Gentle end-over-end inversions distribute additive; counts vary by tube and manufacturer.",
      "wrong": [
        null,
        "Shaking can hemolyze blood.",
        "Waiting for a visible clot is too late.",
        "Additive must contact blood promptly."
      ]
    },
    {
      "id": "cpt4-q13",
      "chapter": "cpt4",
      "subject": "phlebotomy",
      "q": "In capillary collection, after blood gases if ordered, which microtube comes first?",
      "choices": [
        "Serum microtube",
        "Gray microtube always",
        "EDTA microtube",
        "Citrate microtube always"
      ],
      "answer": 2,
      "why": "Capillary order puts EDTA early to limit platelet clumping, then other additives, with serum last; follow local procedure.",
      "wrong": [
        "Serum last avoids losing platelets to clumping first.",
        "Gray does not outrank EDTA in the usual capillary order.",
        null,
        "Capillary order differs from venous order."
      ]
    },
    {
      "id": "cpt4-q14",
      "chapter": "cpt4",
      "subject": "phlebotomy",
      "q": "Why wipe away the first drop in most capillary collections?",
      "choices": [
        "It is always infected with bacteria",
        "It may contain excess tissue fluid",
        "It contains no red blood cells",
        "It would overfill the microtube"
      ],
      "answer": 1,
      "why": "The first drop can be diluted by tissue fluid and residual debris; some point-of-care devices have specific instructions.",
      "wrong": [
        "It is not always infected after proper prep.",
        null,
        "It does contain red cells.",
        "One drop is not an overfill strategy."
      ]
    },
    {
      "id": "cpt4-q15",
      "chapter": "cpt4",
      "subject": "phlebotomy",
      "q": "A swelling forms rapidly at the puncture site during a draw. First response?",
      "choices": [
        "Push the needle deeper to regain flow and finish collection",
        "Finish all tubes before reacting",
        "Apply heat while needle remains in",
        "Release tourniquet, remove needle, apply pressure"
      ],
      "answer": 3,
      "why": "A forming hematoma means blood is leaking into tissue; stop, remove the needle, and press firmly.",
      "wrong": [
        "Advancing can worsen vessel injury.",
        "Continuing enlarges the hematoma.",
        "Heat with the needle in is unsafe and may increase bleeding.",
        null
      ]
    },
    {
      "id": "cpt4-q16",
      "chapter": "cpt4",
      "subject": "phlebotomy",
      "q": "Which technique most directly promotes hemolysis?",
      "choices": [
        "Forcing blood through a needle from a syringe",
        "Letting alcohol dry completely before the skin puncture",
        "Using a vein-appropriate needle",
        "Inverting a tube gently by hand"
      ],
      "answer": 0,
      "why": "Force, turbulence, vigorous shaking, and very small needles can rupture red cells.",
      "wrong": [
        null,
        "Drying alcohol helps prevent hemolysis.",
        "Appropriate gauge reduces shear.",
        "Gentle inversion is correct mixing."
      ]
    },
    {
      "id": "cpt5-q01",
      "chapter": "cpt5",
      "subject": "phlebotomy",
      "q": "What is most important when preparing a blood culture site?",
      "choices": [
        "Palpating again after cleaning",
        "Using the same swab for bottles",
        "Strict antisepsis and letting it dry",
        "Drawing through an old IV by default"
      ],
      "answer": 2,
      "why": "Meticulous skin antisepsis, drying, and no repalpation reduce contamination; bottle tops are disinfected per policy.",
      "wrong": [
        "Repalpation recontaminates the site.",
        "Reusing a swab can transfer organisms.",
        null,
        "Old lines increase contamination concerns and need policy direction."
      ]
    },
    {
      "id": "cpt5-q02",
      "chapter": "cpt5",
      "subject": "phlebotomy",
      "q": "Why are adequate blood culture volumes and sets important?",
      "choices": [
        "Extra blood makes culture bottles clot faster during incubation",
        "Too little blood can miss bloodstream infection",
        "Volume replaces skin antisepsis",
        "Sets are only for billing records"
      ],
      "answer": 1,
      "why": "Yield rises with appropriate volume and sets from proper sites, within patient and policy limits.",
      "wrong": [
        "Culture media include anticoagulant; clotting is not the goal.",
        null,
        "Volume never replaces antisepsis.",
        "Sets have diagnostic value beyond billing."
      ]
    },
    {
      "id": "cpt5-q03",
      "chapter": "cpt5",
      "subject": "phlebotomy",
      "q": "In an oral glucose tolerance test, when does timing usually start?",
      "choices": [
        "When the appointment was booked by the scheduling office last week",
        "When the last tube is labeled",
        "The night before, at bedtime",
        "When the patient starts or finishes drink per protocol"
      ],
      "answer": 3,
      "why": "Protocols define whether timing starts at the beginning or completion of the glucose drink; record exact times and follow the laboratory procedure.",
      "wrong": [
        "Booking time has no physiologic meaning.",
        "Labeling is after the timed interval.",
        "Bedtime relates to fasting, not test intervals.",
        null
      ]
    },
    {
      "id": "cpt5-q04",
      "chapter": "cpt5",
      "subject": "phlebotomy",
      "q": "During a glucose tolerance test, which instruction is typical?",
      "choices": [
        "Remain seated, no food, report illness",
        "Walk briskly between every draw",
        "Eat a snack if the drink was sweet",
        "Smoke outside to settle nausea"
      ],
      "answer": 0,
      "why": "Activity, food, and smoking can affect results; vomiting or illness must be reported because the test may be invalid.",
      "wrong": [
        null,
        "Exercise alters glucose use.",
        "Food adds another glucose load.",
        "Smoking can affect results and is typically prohibited."
      ]
    },
    {
      "id": "cpt5-q05",
      "chapter": "cpt5",
      "subject": "phlebotomy",
      "q": "A timed drug level is ordered as a trough. When is it drawn?",
      "choices": [
        "At the expected peak after dosing",
        "Any time the courier arrives",
        "Just before the next dose",
        "Halfway through the infusion always"
      ],
      "answer": 2,
      "why": "A trough is the low point immediately before the next dose, with dose and collection times documented.",
      "wrong": [
        "That describes a peak level.",
        "Courier timing does not define a trough.",
        null,
        "Mid-infusion is not a trough."
      ]
    },
    {
      "id": "cpt5-q06",
      "chapter": "cpt5",
      "subject": "phlebotomy",
      "q": "How should a cold agglutinin specimen be handled?",
      "choices": [
        "Placed directly on wet ice",
        "Kept warm near 37 degrees Celsius",
        "Frozen before serum separation",
        "Left in a cold transport cooler"
      ],
      "answer": 1,
      "why": "Cooling lets cold-reactive antibodies bind red cells and be lost; keep warm until separation per laboratory instructions.",
      "wrong": [
        "Ice triggers the very binding to avoid.",
        null,
        "Freezing before separation ruins handling.",
        "A cold cooler can falsely lower the result."
      ]
    },
    {
      "id": "cpt5-q07",
      "chapter": "cpt5",
      "subject": "phlebotomy",
      "q": "For newborn screening dried blood spots, what makes a spot acceptable?",
      "choices": [
        "Several small drops layered after drying",
        "Blood smeared thinly with a tube",
        "A spot touching the next circle",
        "Blood saturates the circle through the paper"
      ],
      "answer": 3,
      "why": "A single adequate drop should fill and soak through; layering, smearing, or touching spots can cause rejection. Follow the state program card.",
      "wrong": [
        "Layering creates uneven concentration.",
        "Smearing damages uniform absorption.",
        "Overlapping spots contaminate areas.",
        null
      ]
    },
    {
      "id": "cpt5-q08",
      "chapter": "cpt5",
      "subject": "phlebotomy",
      "q": "Where is an infant heel puncture placed?",
      "choices": [
        "Medial or lateral plantar heel",
        "Center of the heel pad",
        "Back curve of the heel",
        "Arch of the foot"
      ],
      "answer": 0,
      "why": "The medial and lateral plantar surfaces avoid the calcaneus; depth and device must suit the infant.",
      "wrong": [
        null,
        "Center is too close to heel bone.",
        "The posterior curve risks bone and tendon injury.",
        "The arch is not the accepted site."
      ]
    },
    {
      "id": "cpt5-q09",
      "chapter": "cpt5",
      "subject": "phlebotomy",
      "q": "What does chain of custody document?",
      "choices": [
        "Only the final laboratory result",
        "The patient's insurance approval",
        "Every person who handled a legal specimen",
        "A list of tubes on the tray"
      ],
      "answer": 2,
      "why": "Chain of custody creates an unbroken, signed record of collection, seals, transfers, and receipt.",
      "wrong": [
        "Results alone do not prove specimen integrity.",
        "Insurance is separate from custody.",
        null,
        "Tray inventory is not a transfer record."
      ]
    },
    {
      "id": "cpt5-q10",
      "chapter": "cpt5",
      "subject": "phlebotomy",
      "q": "For a legal blood alcohol draw, which prep concern matters?",
      "choices": [
        "Use extra alcohol and puncture wet",
        "Use a non-alcohol antiseptic if policy requires",
        "Skip skin antisepsis entirely in order to protect the evidence",
        "Clean only after the needle is in"
      ],
      "answer": 1,
      "why": "Alcohol prep can raise contamination questions, so legal kits often specify a non-alcohol antiseptic; follow the kit and jurisdiction.",
      "wrong": [
        "Wet alcohol is the concern, not the solution.",
        null,
        "Antisepsis is still required.",
        "Cleaning after puncture does not prepare the site."
      ]
    },
    {
      "id": "cpt5-q11",
      "chapter": "cpt5",
      "subject": "phlebotomy",
      "q": "A peripheral blood smear should ideally be made from what?",
      "choices": [
        "Serum after centrifugation",
        "A clotted red tube remixed",
        "Gray tube blood left overnight",
        "Fresh EDTA blood within the allowed time"
      ],
      "answer": 3,
      "why": "Fresh anticoagulated blood preserves cell morphology best; timing limits vary by laboratory.",
      "wrong": [
        "Serum lacks the cells to examine.",
        "A clot traps and distorts cells.",
        "Fluoride and delay distort morphology.",
        null
      ]
    },
    {
      "id": "cpt6-q01",
      "chapter": "cpt6",
      "subject": "phlebotomy",
      "q": "Before centrifuging a serum tube, what must generally happen?",
      "choices": [
        "Blood must clot adequately",
        "Tube must be frozen solid",
        "Gel must be removed by hand",
        "Cap must be left off to vent"
      ],
      "answer": 0,
      "why": "Centrifuging before clotting can leave fibrin in serum; clot time depends on tube product and laboratory policy.",
      "wrong": [
        null,
        "Freezing whole blood hemolyzes cells.",
        "Gel is part of the separator system.",
        "Open tubes create aerosol and spill risks."
      ]
    },
    {
      "id": "cpt6-q02",
      "chapter": "cpt6",
      "subject": "phlebotomy",
      "q": "How should tubes be placed in a centrifuge?",
      "choices": [
        "All heavy tubes on one side",
        "Caps facing outward at random",
        "Balanced opposite each other by volume",
        "One tube alone if it is urgent"
      ],
      "answer": 2,
      "why": "Balancing prevents vibration, breakage, and instrument damage; use a balance tube when needed.",
      "wrong": [
        "One-sided loading unbalances the rotor.",
        "Orientation follows the rotor design, not chance.",
        null,
        "Urgency does not remove balance requirements."
      ]
    },
    {
      "id": "cpt6-q03",
      "chapter": "cpt6",
      "subject": "phlebotomy",
      "q": "What is an aliquot?",
      "choices": [
        "A second puncture at one site",
        "A labeled portion of a specimen",
        "The clot left in a serum tube",
        "A tube with no additive at all"
      ],
      "answer": 1,
      "why": "An aliquot is a measured portion transferred to another properly labeled container.",
      "wrong": [
        "That is a repeat puncture.",
        null,
        "A clot is not an aliquot.",
        "Additive status does not define an aliquot."
      ]
    },
    {
      "id": "cpt6-q04",
      "chapter": "cpt6",
      "subject": "phlebotomy",
      "q": "When aliquoting, which practice protects identity?",
      "choices": [
        "Label all new containers after the whole batch has been poured",
        "Pour several patients, then sort caps",
        "Use only tube color as identification",
        "Label the new container and verify against original"
      ],
      "answer": 3,
      "why": "One specimen at a time, with labels verified against the original, prevents swaps.",
      "wrong": [
        "Batch labeling afterward invites mix-ups.",
        "Sorting after pouring cannot restore identity.",
        "Color is shared by many patients.",
        null
      ]
    },
    {
      "id": "cpt6-q05",
      "chapter": "cpt6",
      "subject": "phlebotomy",
      "q": "An ammonia specimen commonly requires what handling?",
      "choices": [
        "Chilling and prompt delivery per lab",
        "Keeping warm at body temperature",
        "Leaving at room temperature overnight",
        "Protecting from light as only step"
      ],
      "answer": 0,
      "why": "Ammonia rises with delay and warmth, so laboratories commonly require ice slurry and rapid processing; check the test directory.",
      "wrong": [
        null,
        "Warmth is for cold agglutinins, not ammonia.",
        "Overnight delay invalidates it.",
        "Light protection does not stop ammonia formation."
      ]
    },
    {
      "id": "cpt6-q06",
      "chapter": "cpt6",
      "subject": "phlebotomy",
      "q": "Which analyte is the classic light-sensitive example?",
      "choices": [
        "Sodium in serum",
        "Creatinine in serum",
        "Bilirubin",
        "Hemoglobin in EDTA"
      ],
      "answer": 2,
      "why": "Light degrades bilirubin, so foil or an amber or covered container is used when required.",
      "wrong": [
        "Sodium is not notably light-sensitive.",
        "Creatinine is not the classic example.",
        null,
        "Hemoglobin in a cell count is not handled this way."
      ]
    },
    {
      "id": "cpt6-q07",
      "chapter": "cpt6",
      "subject": "phlebotomy",
      "q": "What does QNS mean on a rejection notice?",
      "choices": [
        "Quality noted as sterile",
        "Quantity not sufficient",
        "Quick needle sample",
        "Queued, not spun"
      ],
      "answer": 1,
      "why": "QNS means there was not enough specimen for the requested testing.",
      "wrong": [
        "It does not certify sterility.",
        null,
        "It is not a collection speed code.",
        "Centrifugation status is a different issue."
      ]
    },
    {
      "id": "cpt6-q08",
      "chapter": "cpt6",
      "subject": "phlebotomy",
      "q": "Which specimen should be rejected rather than relabeled by guesswork?",
      "choices": [
        "A tube labeled at the bedside",
        "A tube with two identifiers matched",
        "A sealed tube in a biohazard bag",
        "An unlabeled routine blood tube"
      ],
      "answer": 3,
      "why": "If identity cannot be proven, a routine recollectable specimen is rejected and recollected per policy.",
      "wrong": [
        "Bedside labeling is correct practice.",
        "Matched identifiers support acceptance.",
        "A biohazard bag is proper transport.",
        null
      ]
    },
    {
      "id": "cpt6-q09",
      "chapter": "cpt6",
      "subject": "phlebotomy",
      "q": "Pink-red serum after centrifugation most likely indicates what?",
      "choices": [
        "Hemolysis",
        "Icterus from bilirubin",
        "Lipemia from fat",
        "A normal serum gel"
      ],
      "answer": 0,
      "why": "Hemoglobin from ruptured red cells colors serum pink to red and can interfere with many tests.",
      "wrong": [
        null,
        "Icterus looks yellow.",
        "Lipemia looks milky.",
        "Gel does not color serum red."
      ]
    },
    {
      "id": "cpt6-q10",
      "chapter": "cpt6",
      "subject": "phlebotomy",
      "q": "Milky, turbid serum is described as what?",
      "choices": [
        "Hemolyzed",
        "Icteric",
        "Lipemic",
        "Clotted"
      ],
      "answer": 2,
      "why": "Lipemia reflects excess lipids and may interfere with optical measurements.",
      "wrong": [
        "Hemolysis is pink or red.",
        "Icterus is yellow.",
        null,
        "A clot is solid, not milky serum."
      ]
    },
    {
      "id": "cpt6-q11",
      "chapter": "cpt6",
      "subject": "phlebotomy",
      "q": "When should routine tubes be labeled?",
      "choices": [
        "At the desk before seeing patients",
        "In the patient's presence after collection",
        "In the elevator from memory",
        "After the laboratory receives them"
      ],
      "answer": 1,
      "why": "Labeling at the bedside or chairside, verified with the patient and order, prevents misidentification. Some systems print labels before, but verification still occurs with the patient.",
      "wrong": [
        "Prelabeling away from the patient risks swaps.",
        null,
        "Memory labeling is unreliable.",
        "The laboratory cannot establish identity later."
      ]
    },
    {
      "id": "cpt6-q12",
      "chapter": "cpt6",
      "subject": "phlebotomy",
      "q": "Why separate serum or plasma from cells within the laboratory time limit?",
      "choices": [
        "Cells become sterile after two hours at room temperature",
        "Gel dissolves into the serum",
        "Tube vacuum returns over time",
        "Cells keep exchanging and consuming analytes"
      ],
      "answer": 3,
      "why": "Delay can lower glucose and raise potassium and other intracellular analytes; exact limits are test-specific.",
      "wrong": [
        "Cells do not become sterile.",
        "Gel is designed as a barrier.",
        "Vacuum does not return.",
        null
      ]
    },
    {
      "id": "cpt7-q01",
      "chapter": "cpt7",
      "subject": "phlebotomy",
      "q": "No blood flows after insertion. What is a safe first check?",
      "choices": [
        "Confirm tube is fully engaged and has vacuum",
        "Probe side to side repeatedly",
        "Remove and reuse the same needle",
        "Ask the patient to pump hard for minutes"
      ],
      "answer": 0,
      "why": "Check simple equipment causes and make only small, controlled adjustments; never blindly probe. Follow attempt limits.",
      "wrong": [
        null,
        "Probing injures tissue, nerves, and vessels.",
        "A used needle is never reused.",
        "Prolonged pumping can alter analytes and does not fix placement."
      ]
    },
    {
      "id": "cpt7-q02",
      "chapter": "cpt7",
      "subject": "phlebotomy",
      "q": "Flow starts, then stops when a tube is changed. What is likely?",
      "choices": [
        "Serum clotted inside the vein",
        "Tourniquet made blood sterile",
        "Needle moved or vein collapsed",
        "Cap color blocked the needle"
      ],
      "answer": 2,
      "why": "Movement, bevel against a wall or valve, lost vacuum, or vein collapse can stop flow; stabilize and assess gently.",
      "wrong": [
        "Blood does not clot as serum inside a healthy vein during a draw.",
        "Tourniquets do not sterilize.",
        null,
        "Cap color itself cannot block a needle."
      ]
    },
    {
      "id": "cpt7-q03",
      "chapter": "cpt7",
      "subject": "phlebotomy",
      "q": "A vein rolls away from the needle. What technique helps most?",
      "choices": [
        "Insert at a steeper angle quickly",
        "Anchor skin taut below the site",
        "Skip anchoring to avoid pressure",
        "Use the largest needle available"
      ],
      "answer": 1,
      "why": "Firm anchoring below the puncture site stabilizes the vein; do not anchor above where a stick could occur.",
      "wrong": [
        "Speed and steepness can pass through the vein.",
        null,
        "No anchoring lets it roll more.",
        "A larger needle does not stabilize tissue."
      ]
    },
    {
      "id": "cpt7-q04",
      "chapter": "cpt7",
      "subject": "phlebotomy",
      "q": "The patient reports shooting electric pain down the arm. What do you do?",
      "choices": [
        "Advance slightly to pass the nerve",
        "Finish the current tube quickly",
        "Rotate the needle to find flow",
        "Stop and remove the needle at once"
      ],
      "answer": 3,
      "why": "Shooting or electric pain can signal nerve contact; stop, remove, assess, and document and notify per policy.",
      "wrong": [
        "Advancing can worsen nerve injury.",
        "Finishing prolongs possible injury.",
        "Rotating in tissue is unsafe.",
        null
      ]
    },
    {
      "id": "cpt7-q05",
      "chapter": "cpt7",
      "subject": "phlebotomy",
      "q": "Veins are hard to feel in a cold room. Which aid is appropriate?",
      "choices": [
        "Warm the arm and lower it briefly",
        "Slap the site repeatedly and hard",
        "Leave tourniquet on for five minutes",
        "Use alcohol to chill the skin more"
      ],
      "answer": 0,
      "why": "Warmth and gravity can distend veins; release and reapply the tourniquet within time limits.",
      "wrong": [
        null,
        "Hard slapping can injure tissue and affect tests.",
        "Long tourniquet time causes hemoconcentration.",
        "Chilling constricts vessels."
      ]
    },
    {
      "id": "cpt7-q06",
      "chapter": "cpt7",
      "subject": "phlebotomy",
      "q": "You have made the policy limit of unsuccessful attempts. What next?",
      "choices": [
        "Keep trying until blood appears",
        "Try an artery without authorization",
        "Hand off to another qualified collector",
        "Send an unlabeled partial tube"
      ],
      "answer": 2,
      "why": "Attempt limits protect patients; escalate or hand off and communicate what was tried.",
      "wrong": [
        "Unlimited attempts cause harm and distress.",
        "Arterial collection needs specific training and authorization.",
        null,
        "Unlabeled specimens cannot be sent."
      ]
    },
    {
      "id": "ekg1-q21",
      "chapter": "ekg1",
      "subject": "ekg",
      "q": "A calm 8-month-old infant has a resting heart rate of 140 beats per minute. How should you view that rate?",
      "choices": [
        "Normal for an infant",
        "Adult sinus tachycardia needing a code call",
        "Too slow for any child under one year old",
        "Normal only with exercise"
      ],
      "answer": 0,
      "why": "Infants normally run much faster than adults, often about 80 to 160 beats per minute, and ranges slow with age.",
      "wrong": [
        null,
        "Adult cutoffs do not apply to an infant, and nothing here suggests arrest.",
        "140 is not slow for an infant; newborn and infant ranges are high.",
        "An infant can rest at this rate without exercising."
      ]
    },
    {
      "id": "ekg1-q22",
      "chapter": "ekg1",
      "subject": "ekg",
      "q": "During manual blood pressure measurement, Korotkoff sounds first tap at 128 and disappear at 82 millimeters of mercury. What do you record?",
      "choices": [
        "82 over 128 millimeters of mercury",
        "128 over 82 millimeters of mercury",
        "128 over the muffling point, ignoring silence",
        "One averaged value only"
      ],
      "answer": 1,
      "why": "Phase 1, the first tapping, marks systolic pressure, and phase 5 disappearance marks diastolic pressure in adults.",
      "wrong": [
        "Systolic pressure is the higher first number, not the lower one.",
        null,
        "Muffling is phase 4 and is used only in special cases, not by default.",
        "A mean pressure can be calculated, but the reading is recorded as a pair."
      ]
    },
    {
      "id": "ekg1-q23",
      "chapter": "ekg1",
      "subject": "ekg",
      "q": "Using onset, provocation, quality, radiation, severity, and time (OPQRST) for chest pain, which question covers radiation?",
      "choices": [
        "When did it first begin?",
        "On a zero to ten scale, how bad is it?",
        "Does the pain travel anywhere else?",
        "Does walking or resting change the pain?"
      ],
      "answer": 2,
      "why": "Radiation asks whether pain spreads, for example to an arm, jaw, back, or shoulder.",
      "wrong": [
        "That asks onset, the start of the episode.",
        "A numeric scale measures severity, not spread.",
        null,
        "What brings it on or eases it is provocation and palliation."
      ]
    },
    {
      "id": "ekg1-q24",
      "chapter": "ekg1",
      "subject": "ekg",
      "q": "For adult cardiopulmonary resuscitation (CPR), what compression rate and depth does current American Heart Association guidance call for?",
      "choices": [
        "80 to 100 a minute, 1.5 inches",
        "At least 100 a minute, as deep as possible",
        "120 to 140 a minute, 2.5 to 3 inches deep",
        "100 to 120 a minute, 2 to 2.4 inches"
      ],
      "answer": 3,
      "why": "Current guidance is 100 to 120 compressions a minute, at least 2 inches and no more than 2.4 inches, with full recoil and short pauses.",
      "wrong": [
        "That is slower and shallower than current adult guidance.",
        "Older wording had no upper limits; current guidance caps rate and depth.",
        "Faster and deeper than recommended can reduce filling and cause injury.",
        null
      ]
    },
    {
      "id": "ekg1-q25",
      "chapter": "ekg1",
      "subject": "ekg",
      "q": "Which preparation instructions best fit an exercise stress test, unless the ordering clinician says otherwise?",
      "choices": [
        "Fast all day and skip every prescribed medicine",
        "Drink coffee to raise the rate sooner",
        "Comfortable shoes, light meal, avoid caffeine",
        "Wear dress shoes and eat a large meal just before"
      ],
      "answer": 2,
      "why": "Patients are usually told to wear walking shoes and loose clothes, avoid a heavy meal, and follow instructions on caffeine, smoking, and medicines.",
      "wrong": [
        "Medicines are changed only on clinician instructions, and all-day fasting is not routine.",
        "Caffeine can distort the response and is commonly restricted before testing.",
        null,
        "A heavy meal and poor footwear make treadmill exercise unsafe and unpleasant."
      ]
    },
    {
      "id": "ekg1-q26",
      "chapter": "ekg1",
      "subject": "ekg",
      "q": "A patient has palpitations only twice a month. Why might an event monitor fit better than a 24-hour Holter monitor?",
      "choices": [
        "It captures rare episodes longer",
        "It records every beat continuously for one day",
        "It stresses the heart by exercise",
        "It replaces a 12-lead tracing during chest pain"
      ],
      "answer": 0,
      "why": "Event monitors are worn or kept longer and capture episodes when triggered or detected, suiting infrequent symptoms.",
      "wrong": [
        null,
        "Continuous recording for a day or so describes a Holter monitor.",
        "Provoking the heart under supervision is a stress test.",
        "Urgent symptoms still need prompt clinical assessment and often a 12-lead tracing."
      ]
    },
    {
      "id": "ekg1-q27",
      "chapter": "ekg1",
      "subject": "ekg",
      "q": "A patient going home with a Holter monitor asks about showering. What is the safe general instruction?",
      "choices": [
        "Shower freely; electrodes are waterproof",
        "Remove all electrodes each night and reapply",
        "Soak the recorder if the signal looks noisy",
        "Keep it dry unless the device allows water"
      ],
      "answer": 3,
      "why": "Most recorders and electrodes must stay dry; only a device specifically cleared for water may be worn in a shower.",
      "wrong": [
        "Water commonly loosens electrodes and can damage the recorder.",
        "Removing electrodes loses recording time and the original positions.",
        "Water never fixes a noisy signal; skin contact and cables are checked.",
        null
      ]
    },
    {
      "id": "ekg2-q25",
      "chapter": "ekg2",
      "subject": "ekg",
      "q": "Which coronary artery mainly supplies the anterior wall and much of the septum of the left ventricle?",
      "choices": [
        "Right coronary artery in most people",
        "Left anterior descending artery",
        "Left circumflex artery in most people",
        "Pulmonary artery to the lungs"
      ],
      "answer": 1,
      "why": "The left anterior descending artery runs down the front of the heart and supplies the anterior wall and septum.",
      "wrong": [
        "The right coronary artery usually supplies the inferior wall and right ventricle.",
        null,
        "The circumflex mainly supplies lateral and posterior left ventricular walls.",
        "The pulmonary artery carries blood to the lungs, not to heart muscle."
      ]
    },
    {
      "id": "ekg2-q26",
      "chapter": "ekg2",
      "subject": "ekg",
      "q": "What does the Bachmann bundle do in normal conduction?",
      "choices": [
        "Delays the impulse so the ventricles can fill",
        "Activates the left atrium",
        "Spreads the impulse rapidly through ventricles",
        "Sets the resting pace itself"
      ],
      "answer": 1,
      "why": "Bachmann bundle is an interatrial pathway that helps both atria activate together.",
      "wrong": [
        "That delay is the atrioventricular node's job.",
        null,
        "Purkinje fibers do the fast ventricular spread.",
        "The sinoatrial node is the normal pacemaker."
      ]
    },
    {
      "id": "ekg2-q27",
      "chapter": "ekg2",
      "subject": "ekg",
      "q": "Chest leads are each compared with the Wilson central terminal. What is that terminal?",
      "choices": [
        "The right leg ground electrode by itself",
        "A tenth sternal electrode",
        "The average of all six chest electrodes",
        "An average of three limb electrodes"
      ],
      "answer": 3,
      "why": "Wilson's central terminal averages right arm, left arm, and left leg into a near-zero reference for the chest leads.",
      "wrong": [
        "The right leg is ground and is not the Wilson reference.",
        "No extra electrode is placed; the terminal is calculated.",
        "Chest electrodes are the exploring electrodes, not the reference.",
        null
      ]
    },
    {
      "id": "ekg2-q28",
      "chapter": "ekg2",
      "subject": "ekg",
      "q": "In Einthoven's triangle, which relationship should the limb leads satisfy?",
      "choices": [
        "Lead II equals lead I plus lead III",
        "Lead I equals lead II plus lead III always",
        "All three show identical voltage",
        "Lead III equals the chest leads combined"
      ],
      "answer": 0,
      "why": "Einthoven's law states that lead II voltage equals lead I plus lead III at any instant.",
      "wrong": [
        null,
        "That reverses the law; lead II is the sum.",
        "Each lead views a different direction, so voltages differ.",
        "Chest leads are in another plane and are not part of the triangle."
      ]
    },
    {
      "id": "ekg2-q29",
      "chapter": "ekg2",
      "subject": "ekg",
      "q": "In the American Heart Association lead-wire colors, which set is correct?",
      "choices": [
        "Right arm red, left arm yellow, left leg green",
        "Right arm black, left arm white, left leg green",
        "Right arm white, left arm black, left leg red",
        "Right arm green, left leg white"
      ],
      "answer": 2,
      "why": "American colors are right arm white, left arm black, right leg green ground, and left leg red; always confirm the printed label too.",
      "wrong": [
        "Those are international colors, not American Heart Association colors.",
        "That swaps the arms and gives the left leg the ground color.",
        null,
        "Green is the right leg ground in the American system."
      ]
    },
    {
      "id": "ekg2-q30",
      "chapter": "ekg2",
      "subject": "ekg",
      "q": "A tracing shows a negative lead I and chest R waves that shrink across V1 to V6, and arm electrodes are verified correct. What should you consider and report?",
      "choices": [
        "Normal tracing for a trained adult athlete",
        "Loose right leg ground as the only cause",
        "Half gain accidentally selected on the machine",
        "Possible dextrocardia, heart on the right"
      ],
      "answer": 3,
      "why": "With reversal excluded, that pattern suggests dextrocardia; the clinician may order clearly labeled right-sided leads.",
      "wrong": [
        "Athletic changes do not reverse lead I and chest progression this way.",
        "A ground problem causes noise, not this organized mirror pattern.",
        "Gain changes height, not direction or R-wave progression.",
        null
      ]
    },
    {
      "id": "ekg2-q31",
      "chapter": "ekg2",
      "subject": "ekg",
      "q": "A clinician orders modified chest leads beyond the standard 12-lead electrocardiogram (EKG). What is essential before recording?",
      "choices": [
        "Place them wherever the signal looks tallest",
        "Record them as a routine tracing with no note",
        "Use protocol, label clearly",
        "Skip the standard tracing entirely"
      ],
      "answer": 2,
      "why": "A modified placement is only interpretable when the clinician or facility protocol is followed exactly and the tracing is clearly labeled and documented. Landmarks are never improvised.",
      "wrong": [
        "The tallest signal is not a landmark and cannot be compared or interpreted reliably.",
        "Without a label, the reader will mistake a modified tracing for a standard one.",
        null,
        "The clinician ordered added views; dropping the standard tracing loses the comparison."
      ]
    },
    {
      "id": "ekg2-q32",
      "chapter": "ekg2",
      "subject": "ekg",
      "q": "Why are limb electrodes often moved onto the torso for a stress test?",
      "choices": [
        "To turn the test into a posterior lead study",
        "To cut motion artifact while exercising",
        "To avoid cleaning or abrading the skin at all",
        "To double the calibration pulse"
      ],
      "answer": 1,
      "why": "Torso placement and careful skin preparation reduce muscle and motion noise; the modification is documented because voltages can shift.",
      "wrong": [
        "Torso limb leads do not create posterior chest leads.",
        null,
        "Skin preparation matters even more when the patient will sweat and move.",
        "Electrode position does not change the gain setting."
      ]
    },
    {
      "id": "ekg3-q23",
      "chapter": "ekg3",
      "subject": "ekg",
      "q": "A regular rhythm has 20 small boxes between R waves. Using the 1500 method, what is the rate?",
      "choices": [
        "75 beats per minute",
        "60 beats per minute",
        "100 beats per minute",
        "150 beats per minute"
      ],
      "answer": 0,
      "why": "1500 small boxes make a minute at standard speed, and 1500 divided by 20 is 75.",
      "wrong": [
        null,
        "60 would need 25 small boxes between R waves.",
        "100 would need 15 small boxes between R waves.",
        "150 would need only 10 small boxes between R waves."
      ]
    },
    {
      "id": "ekg3-q24",
      "chapter": "ekg3",
      "subject": "ekg",
      "q": "Using the sequence 300, 150, 100, 75, 60, 50 for large boxes, a regular rhythm with R waves 3 large boxes apart is about what rate?",
      "choices": [
        "100 beats per minute",
        "75 beats per minute",
        "150 beats per minute",
        "60 beats per minute"
      ],
      "answer": 0,
      "why": "The sequence counts large boxes: 1 is 300, 2 is 150, and 3 is 100 beats per minute.",
      "wrong": [
        null,
        "75 is the value for 4 large boxes.",
        "150 is the value for 2 large boxes.",
        "60 is the value for 5 large boxes."
      ]
    },
    {
      "id": "ekg3-q25",
      "chapter": "ekg3",
      "subject": "ekg",
      "q": "A regular narrow-complex rhythm at 48 has inverted P waves just before each QRS complex in lead II. What fits best?",
      "choices": [
        "Sinus bradycardia",
        "Junctional escape rhythm",
        "Atrial flutter",
        "Ventricular escape rhythm"
      ],
      "answer": 1,
      "why": "The atrioventricular junction escapes at 40 to 60, activating atria backward, so P waves are inverted, hidden, or after the QRS complex.",
      "wrong": [
        "Sinus P waves are upright in lead II, not inverted.",
        null,
        "Flutter shows organized sawtooth waves, usually much faster atrially.",
        "Ventricular escape is wide and usually 20 to 40 a minute."
      ]
    },
    {
      "id": "ekg3-q26",
      "chapter": "ekg3",
      "subject": "ekg",
      "q": "Every second beat is an early wide premature ventricular contraction, alternating with a sinus beat. What is that pattern called?",
      "choices": [
        "Ventricular trigeminy",
        "A ventricular couplet",
        "Ventricular bigeminy pattern",
        "Sustained ventricular tachycardia"
      ],
      "answer": 2,
      "why": "Bigeminy means the premature beat follows every normal beat; trigeminy is every third beat.",
      "wrong": [
        "Trigeminy puts the premature beat every third beat.",
        "A couplet is two premature ventricular contractions in a row.",
        null,
        "That is a continuing fast ventricular run, not alternating beats."
      ]
    },
    {
      "id": "ekg3-q27",
      "chapter": "ekg3",
      "subject": "ekg",
      "q": "Two premature ventricular contractions occur back to back, then sinus rhythm resumes. What do you call and do with that finding?",
      "choices": [
        "Bigeminy; ignore it",
        "Asystole; begin compressions immediately",
        "A fusion beat; repeat at half gain only",
        "A couplet; report it with symptoms"
      ],
      "answer": 3,
      "why": "Two in a row is a couplet, three or more in a run raises concern for ventricular tachycardia, and symptoms decide urgency.",
      "wrong": [
        "Bigeminy alternates with normal beats, and findings are still reported.",
        "The patient has organized beats, so this is not asystole.",
        "A fusion beat is one blended complex, not two premature beats.",
        null
      ]
    },
    {
      "id": "ekg3-q28",
      "chapter": "ekg3",
      "subject": "ekg",
      "q": "Pacemaker spikes appear on time, but several are not followed by a QRS complex, and the patient feels dizzy. What should you recognise and do?",
      "choices": [
        "Normal pacing, since spikes alone pump blood",
        "Muscle artifact from a shivering patient",
        "Possible failure to capture; escalate now",
        "Failure to sense, with extra early spikes"
      ],
      "answer": 2,
      "why": "A spike without the expected depolarization suggests failure to capture, and symptoms make it urgent.",
      "wrong": [
        "A spike must capture muscle to produce a beat.",
        "Artifact is irregular fuzz, not timed spikes without complexes.",
        null,
        "Sensing failure fires at the wrong time; here beats are missing after spikes."
      ]
    },
    {
      "id": "ekg3-q29",
      "chapter": "ekg3",
      "subject": "ekg",
      "q": "During chest pain, several leads show ST-segment depression and inverted T waves without ST elevation. What can that pattern suggest?",
      "choices": [
        "Ischemia; prompt review",
        "A normal variant that never needs reporting",
        "Complete heart block pattern",
        "Hyperkalemia proven by the tracing alone"
      ],
      "answer": 0,
      "why": "ST depression and T-wave inversion can reflect ischemia, reduced blood flow, and need urgent clinician review with symptoms.",
      "wrong": [
        null,
        "New changes during chest pain are always reported promptly.",
        "Heart block is about P waves and QRS complexes, not ST shape.",
        "High potassium classically peaks T waves and needs laboratory confirmation."
      ]
    },
    {
      "id": "ekg3-q30",
      "chapter": "ekg3",
      "subject": "ekg",
      "q": "ST elevation is clearest in leads II, III, and aVF. Which wall and usual artery are involved?",
      "choices": [
        "Anterior wall, left anterior descending",
        "Lateral wall, circumflex",
        "Posterior wall, seen only in lead aVR",
        "Inferior wall, often right coronary"
      ],
      "answer": 3,
      "why": "II, III, and aVF view the inferior wall, most often supplied by the right coronary artery.",
      "wrong": [
        "Anterior changes show mainly in the front chest leads.",
        "Lateral leads are I, aVL, V5, and V6.",
        "Posterior injury needs posterior leads or indirect front-lead signs.",
        null
      ]
    },
    {
      "id": "cpt1-q09",
      "chapter": "cpt1",
      "subject": "phlebotomy",
      "q": "A person with type A blood has which red cell antigen and plasma antibody?",
      "choices": [
        "B antigen and anti-A",
        "A antigen, anti-B",
        "A and B antigens with neither antibody",
        "No A or B antigen, with both antibodies"
      ],
      "answer": 1,
      "why": "Type A red cells carry A antigen, and the plasma carries anti-B, the antibody to the antigen they lack.",
      "wrong": [
        "That pairing describes type B blood.",
        null,
        "Both antigens and neither antibody is type AB.",
        "Neither antigen and both antibodies is type O."
      ]
    },
    {
      "id": "cpt1-q10",
      "chapter": "cpt1",
      "subject": "phlebotomy",
      "q": "Why are group O Rh-negative red cells used when a patient's type is unknown in an emergency?",
      "choices": [
        "They contain no antibodies",
        "They lack A, B, and Rh D antigens",
        "They carry every antigen, so all patients match",
        "They can never cause any transfusion reaction"
      ],
      "answer": 1,
      "why": "O negative red cells carry none of those antigens; plasma rules differ, with AB as the universal plasma donor.",
      "wrong": [
        "Group O plasma has anti-A and anti-B; red cells are the product here.",
        null,
        "Carrying every antigen would invite reactions, not prevent them.",
        "Other antigens and risks remain, so typing still follows."
      ]
    },
    {
      "id": "cpt1-q11",
      "chapter": "cpt1",
      "subject": "phlebotomy",
      "q": "An Rh-negative patient is exposed to Rh-positive red cells. What is the main concern?",
      "choices": [
        "Instant anti-A production within minutes",
        "Losing the A and B antigens permanently",
        "Platelets stopping all clot formation",
        "Forming anti-D that harms later exposure"
      ],
      "answer": 3,
      "why": "Anti-D is not present at birth; exposure can sensitize the patient and endanger later transfusions or pregnancies.",
      "wrong": [
        "Rh exposure concerns anti-D, and sensitization takes time.",
        "ABO type does not change after Rh exposure.",
        "The concern is immune sensitization, not platelet shutdown.",
        null
      ]
    },
    {
      "id": "cpt1-q12",
      "chapter": "cpt1",
      "subject": "phlebotomy",
      "q": "Which order best follows hemostasis after a small vessel is cut?",
      "choices": [
        "Vessel narrows, platelet plug, fibrin clot",
        "Fibrinolysis, platelet plug, vessel narrows",
        "Fibrin clot, vessel narrows, platelet plug",
        "Plug, fibrinolysis, narrowing"
      ],
      "answer": 0,
      "why": "Vasoconstriction comes first, platelets plug the gap, coagulation builds fibrin, and fibrinolysis later breaks the clot down.",
      "wrong": [
        null,
        "Breaking a clot down cannot come before the clot exists.",
        "Platelets plug the gap before fibrin reinforces it.",
        "The vessel narrows at once, and fibrinolysis is the cleanup."
      ]
    },
    {
      "id": "cpt1-q13",
      "chapter": "cpt1",
      "subject": "phlebotomy",
      "q": "In coagulation, thrombin converts which soluble protein into the strands of a clot?",
      "choices": [
        "Albumin into fibrin",
        "Hemoglobin into platelet fragments",
        "Fibrinogen into fibrin",
        "Calcium into vitamin K in the liver"
      ],
      "answer": 2,
      "why": "Thrombin turns soluble fibrinogen into insoluble fibrin strands that stabilise the platelet plug.",
      "wrong": [
        "Albumin maintains fluid balance and is not clot material.",
        "Hemoglobin carries oxygen inside red cells.",
        null,
        "Calcium is a clotting cofactor, not converted to a vitamin."
      ]
    },
    {
      "id": "cpt2-q11",
      "chapter": "cpt2",
      "subject": "phlebotomy",
      "q": "Which agency's Bloodborne Pathogens Standard requires an exposure control plan and safer sharps devices?",
      "choices": [
        "Clinical Laboratory Improvement Amendments",
        "Clinical and Laboratory Standards Institute",
        "National Healthcareer Association offices",
        "Occupational Safety and Health Administration"
      ],
      "answer": 3,
      "why": "The Occupational Safety and Health Administration, or OSHA, enforces worker safety, including bloodborne pathogens and sharps.",
      "wrong": [
        "CLIA regulates laboratory testing quality, not worker exposure plans.",
        "That institute publishes consensus standards and does not enforce law.",
        "A certifying body does not write federal workplace law.",
        null
      ]
    },
    {
      "id": "cpt2-q12",
      "chapter": "cpt2",
      "subject": "phlebotomy",
      "q": "What do the Clinical Laboratory Improvement Amendments (CLIA) mainly regulate?",
      "choices": [
        "Worker sharps safety and exposure plans",
        "Patient privacy and health information",
        "Quality of testing on human specimens",
        "Manufacturer tube colors"
      ],
      "answer": 2,
      "why": "CLIA sets federal quality requirements for facilities testing human specimens, by test complexity.",
      "wrong": [
        "That is the Occupational Safety and Health Administration's territory.",
        "Privacy of health information is HIPAA territory.",
        null,
        "Manufacturers and consensus standards guide tube design."
      ]
    },
    {
      "id": "cpt2-q13",
      "chapter": "cpt2",
      "subject": "phlebotomy",
      "q": "What does running quality control material with a known expected result actually check?",
      "choices": [
        "That a patient specimen was labeled correctly",
        "That the test system is performing correctly",
        "That the centrifuge is balanced for spinning",
        "That a result is clinically critical today"
      ],
      "answer": 1,
      "why": "Known material verifies reagents, device, and technique; calibration adjusts the system, control checks it.",
      "wrong": [
        "Control material cannot verify patient identification.",
        null,
        "Balance is checked by loading tubes opposite each other.",
        "Critical limits are set by policy, not by control material."
      ]
    },
    {
      "id": "cpt2-q14",
      "chapter": "cpt2",
      "subject": "phlebotomy",
      "q": "Hand hygiene between patients breaks the chain of infection mainly at which link?",
      "choices": [
        "Mode of transmission",
        "Susceptible host",
        "Infectious agent itself",
        "Portal of entry"
      ],
      "answer": 0,
      "why": "Hands carry organisms from reservoir to host, so cleaning them interrupts transmission.",
      "wrong": [
        null,
        "Hand hygiene does not change a patient's immunity.",
        "The organism itself is unchanged; its ride is removed.",
        "Skin breaks and lines remain; fewer organisms reach them."
      ]
    },
    {
      "id": "cpt3-q10",
      "chapter": "cpt3",
      "subject": "phlebotomy",
      "q": "A vein feels hard and cordlike and does not refill when pressed. What should you do?",
      "choices": [
        "Choose another site; it may be sclerosed",
        "Use a larger needle to force entry",
        "Leave the tourniquet on for three minutes",
        "Probe repeatedly until blood appears"
      ],
      "answer": 0,
      "why": "A sclerosed or thrombosed vein is hardened and unsuitable, so another vein is assessed.",
      "wrong": [
        null,
        "Forcing a hardened vein raises injury and failure risk.",
        "Long tourniquet time causes hemoconcentration and will not soften it.",
        "Blind probing risks nerves, arteries, and hematoma."
      ]
    },
    {
      "id": "cpt3-q11",
      "chapter": "cpt3",
      "subject": "phlebotomy",
      "q": "A patient has a dialysis fistula in the left arm and veins look better there. Where do you draw?",
      "choices": [
        "Just below the fistula, with a small needle",
        "The other arm, unless the dialysis team clears it",
        "The fistula itself, since flow is strongest",
        "Either arm if the tourniquet stays loose"
      ],
      "answer": 1,
      "why": "Fistula and graft arms are protected; only the dialysis team may authorize use.",
      "wrong": [
        "Needle size does not make a protected access arm safe.",
        null,
        "Access puncture is for trained dialysis staff only.",
        "Tourniquets and sticks can damage the access either way."
      ]
    },
    {
      "id": "cpt3-q12",
      "chapter": "cpt3",
      "subject": "phlebotomy",
      "q": "A patient told they need urgent testing says, 'There is nothing wrong with me, the machine is lying,' and refuses to discuss it. Which defense mechanism fits?",
      "choices": [
        "Projection",
        "Rationalization",
        "Denial",
        "Regression"
      ],
      "answer": 2,
      "why": "Denial refuses to accept a threatening reality; the response is calm explanation and involving the care team.",
      "wrong": [
        "Projection blames others for one's own feelings or traits.",
        "Rationalization invents a logical-sounding reason, not flat refusal.",
        null,
        "Regression is returning to earlier behaviour under stress."
      ]
    },
    {
      "id": "cpt3-q13",
      "chapter": "cpt3",
      "subject": "phlebotomy",
      "q": "Which opening best uses therapeutic communication with an anxious patient before a draw?",
      "choices": [
        "You are not scared of a tiny needle, are you?",
        "Everyone says this never hurts at all",
        "Why are you making this so difficult today?",
        "Tell me what worries you most about this"
      ],
      "answer": 3,
      "why": "An open-ended invitation lets the patient name the concern so it can be addressed.",
      "wrong": [
        "A leading question shames the patient into silence.",
        "False reassurance breaks trust when it does sting.",
        "Blaming questions raise anxiety and resistance.",
        null
      ]
    },
    {
      "id": "cpt4-q17",
      "chapter": "cpt4",
      "subject": "phlebotomy",
      "q": "For common evacuated tubes, which inversion counts are typical, following the manufacturer?",
      "choices": [
        "Citrate 8 to 10, EDTA 3 to 4 gentle inversions",
        "Every additive tube shaken hard ten times",
        "Citrate 3 to 4, EDTA 8 to 10 gentle inversions",
        "No inversions if the tube filled completely"
      ],
      "answer": 2,
      "why": "Light blue citrate is typically 3 to 4, serum about 5, and heparin, EDTA, and fluoride 8 to 10, per manufacturer.",
      "wrong": [
        "That swaps the two; EDTA needs the fuller mixing.",
        "Shaking causes hemolysis; tubes are inverted gently.",
        null,
        "Fill volume does not mix additive through the blood."
      ]
    },
    {
      "id": "cpt4-q18",
      "chapter": "cpt4",
      "subject": "phlebotomy",
      "q": "Which needle choice is most standard for a routine adult vein, reserving the narrower one for small veins?",
      "choices": [
        "21 gauge routine, 23 gauge for small veins",
        "18 gauge routine, 16 gauge for small veins",
        "25 gauge for every evacuated tube draw",
        "23 gauge routine because it is the widest"
      ],
      "answer": 0,
      "why": "21 gauge suits most adult veins; 23 gauge winged sets help small or fragile veins, with more hemolysis risk if misused.",
      "wrong": [
        null,
        "Those are wide transfusion sizes, and lower numbers are wider.",
        "Very narrow needles slow flow and can hemolyze blood.",
        "Higher gauge numbers are narrower, not wider."
      ]
    },
    {
      "id": "cpt4-q19",
      "chapter": "cpt4",
      "subject": "phlebotomy",
      "q": "What is the full capillary collection order when blood gases are ordered?",
      "choices": [
        "Serum, EDTA, other additives, gases last",
        "Cultures, citrate, serum, heparin, EDTA",
        "EDTA, serum, gases, others",
        "Gases, EDTA, other additives, serum"
      ],
      "answer": 3,
      "why": "Gases go first, EDTA early before platelets clump, then other additives, and serum last.",
      "wrong": [
        "Serum last and gases first is the capillary logic.",
        "That is the venous order, not the capillary order.",
        "Gases cannot wait behind serum and EDTA.",
        null
      ]
    },
    {
      "id": "cpt4-q20",
      "chapter": "cpt4",
      "subject": "phlebotomy",
      "q": "Which instruction gives a clean-catch midstream urine specimen?",
      "choices": [
        "Collect the first drops before cleaning",
        "Clean, start in toilet, collect the middle",
        "Touch inside the cup to check it is dry",
        "Collect from a bedpan used earlier today"
      ],
      "answer": 1,
      "why": "Cleaning and discarding the first stream reduce skin contamination; the midstream portion is collected.",
      "wrong": [
        "The first stream washes out the most contaminants.",
        null,
        "Touching the inside contaminates a sterile container.",
        "A used bedpan adds old urine and organisms."
      ]
    },
    {
      "id": "cpt5-q12",
      "chapter": "cpt5",
      "subject": "phlebotomy",
      "q": "A routine urine specimen cannot be tested for several hours. What handling is standard?",
      "choices": [
        "Leave it warm so bacteria stay alive",
        "Refrigerate it and test within policy limits",
        "Freeze every routine urine specimen solid",
        "Add alcohol to preserve the specimen"
      ],
      "answer": 1,
      "why": "Urine is tested promptly, commonly within about two hours, or refrigerated; standing warm grows bacteria and breaks down cells.",
      "wrong": [
        "Warm standing overgrows bacteria and distorts results.",
        null,
        "Freezing damages cells and is not routine handling.",
        "Alcohol is not a urine preservative and ruins testing."
      ]
    },
    {
      "id": "cpt5-q13",
      "chapter": "cpt5",
      "subject": "phlebotomy",
      "q": "What makes a peripheral blood smear readable under the microscope?",
      "choices": [
        "A thick heat-dried puddle",
        "Blood spread to every edge of the slide",
        "A second drop layered over the first film",
        "A thin film with a feathered edge"
      ],
      "answer": 3,
      "why": "A spreader slide at about 30 to 45 degrees makes a monolayer ending in a feathered edge, then it air-dries.",
      "wrong": [
        "Thick areas hide cells and heat distorts them.",
        "Cells at the edges are distorted and unreadable.",
        "Layering makes uneven thickness and artifacts.",
        null
      ]
    },
    {
      "id": "cpt5-q14",
      "chapter": "cpt5",
      "subject": "phlebotomy",
      "q": "On a newborn screening card, which technique ruins a dried blood spot?",
      "choices": [
        "Layering drops or squeezing the heel hard",
        "Letting the card air-dry flat before sending",
        "Filling the circle through to the back",
        "Warming the heel before the puncture"
      ],
      "answer": 0,
      "why": "One free-flowing drop should saturate the circle; layering, squeezing, and touching the paper cause rejection.",
      "wrong": [
        null,
        "Flat air-drying away from heat is correct handling.",
        "Saturation through the paper is exactly what is wanted.",
        "Warming improves flow and is standard preparation."
      ]
    },
    {
      "id": "cpt5-q15",
      "chapter": "cpt5",
      "subject": "phlebotomy",
      "q": "Which set matches common whole blood donor criteria?",
      "choices": [
        "At least 90 pounds, donate every 14 days",
        "Any weight if hemoglobin is checked yearly",
        "At least 110 pounds, 56 days between donations",
        "At least 150 pounds, once a year only"
      ],
      "answer": 2,
      "why": "Donors are generally at least 17, at least 110 pounds, pass hemoglobin and health screening, and wait 56 days between whole blood donations.",
      "wrong": [
        "That weight is too low and the interval far too short.",
        "Weight and same-day hemoglobin both protect the donor.",
        null,
        "That excludes many eligible donors without a safety basis."
      ]
    },
    {
      "id": "cpt5-q16",
      "chapter": "cpt5",
      "subject": "phlebotomy",
      "q": "Why do pediatric collections use weight-based volume limits and microtubes?",
      "choices": [
        "Because children clot every large tube at once",
        "To make every test a capillary collection",
        "Because laboratories refuse pediatric serum",
        "To prevent iatrogenic anemia from blood loss"
      ],
      "answer": 3,
      "why": "Children have small blood volumes, so facility limits by weight and microcollection prevent anemia caused by testing itself.",
      "wrong": [
        "Clotting is about additive mixing, not tube size alone.",
        "Some tests still need venous blood, in limited volume.",
        "Laboratories test pediatric serum; volume is the issue.",
        null
      ]
    },
    {
      "id": "cpt6-q13",
      "chapter": "cpt6",
      "subject": "phlebotomy",
      "q": "A lactate or ammonia specimen is described as thermolabile. What handling does that demand?",
      "choices": [
        "Keep it warm near body temperature",
        "Leave it on the bench until the next run",
        "Chill as directed and deliver promptly",
        "Wrap it in foil and deliver tomorrow"
      ],
      "answer": 2,
      "why": "Thermolabile analytes break down or keep changing at room temperature, so chilling and speed protect them.",
      "wrong": [
        "Warmth suits cold agglutinins, not thermolabile analytes.",
        "Delay at room temperature is exactly what destroys it.",
        null,
        "Light protection does not stop temperature breakdown."
      ]
    },
    {
      "id": "cpt6-q14",
      "chapter": "cpt6",
      "subject": "phlebotomy",
      "q": "Besides bilirubin, which specimens are commonly protected from light?",
      "choices": [
        "Sodium and potassium",
        "Porphyrins, vitamins",
        "A complete blood count in EDTA",
        "Blood cultures before incubation starts"
      ],
      "answer": 1,
      "why": "Porphyrins and vitamins such as A and B6 are photosensitive and travel shielded from light.",
      "wrong": [
        "Routine electrolytes are not light-sensitive.",
        null,
        "Cell counts need timely testing, not darkness.",
        "Cultures need prompt incubation, not light shielding."
      ]
    },
    {
      "id": "cpt6-q15",
      "chapter": "cpt6",
      "subject": "phlebotomy",
      "q": "A critical value is phoned to the care team. Which step completes safe notification?",
      "choices": [
        "Receiver reads it back; document who and when",
        "Leave it on voicemail and move on",
        "Post it where the team may see it later",
        "Tell the patient and skip the care team"
      ],
      "answer": 0,
      "why": "Critical values need prompt notice to a responsible clinician, read-back, and documentation of person, date, and time.",
      "wrong": [
        null,
        "Voicemail does not confirm a clinician received it.",
        "Passive posting is too slow for a life-threatening result.",
        "The responsible clinician must be notified directly."
      ]
    },
    {
      "id": "cpt6-q16",
      "chapter": "cpt6",
      "subject": "phlebotomy",
      "q": "Scanning a tube into the laboratory information system (LIS) shows a different patient than the label. What do you do?",
      "choices": [
        "Stop and resolve it before any testing",
        "Test it, fix the name later",
        "Print a new label from the screen and cover it",
        "Pour it into a correctly labeled tube"
      ],
      "answer": 0,
      "why": "An accession or barcode mismatch is an identity problem; testing waits until it is resolved by policy.",
      "wrong": [
        null,
        "Results attached to the wrong patient can cause harm.",
        "Relabeling by assumption hides which specimen it is.",
        "Transferring it carries the same identity doubt."
      ]
    },
    {
      "id": "cpt6-q17",
      "chapter": "cpt6",
      "subject": "phlebotomy",
      "q": "A legal specimen arrives with its tamper seal broken and a gap in the chain of custody signatures. What is the right response?",
      "choices": [
        "Reseal it and sign for the missing person",
        "Document and escalate; do not quietly test it",
        "Test it if the volume looks unchanged",
        "Discard it without telling anyone at all"
      ],
      "answer": 1,
      "why": "A broken seal or missing transfer breaks legal defensibility and must be documented and escalated by policy.",
      "wrong": [
        "Signing for someone else falsifies the record.",
        null,
        "Appearance cannot prove the specimen was untouched.",
        "Legal specimens need documented disposition, not silence."
      ]
    },
    {
      "id": "cpt7-q07",
      "chapter": "cpt7",
      "subject": "phlebotomy",
      "q": "Veins are hard to feel in a patient with edema. Which approach helps most?",
      "choices": [
        "Slap the arm hard until a vein rises",
        "Use the most swollen area with a large needle",
        "Press gently to displace fluid, then palpate",
        "Keep the tourniquet on for five minutes"
      ],
      "answer": 2,
      "why": "Gentle pressure moves tissue fluid aside so a vein can be felt; edematous sites can also dilute specimens, so a better site is preferred.",
      "wrong": [
        "Slapping bruises tissue and does not clear edema.",
        "Swollen tissue hides veins and can dilute the specimen.",
        null,
        "Long tourniquet time distorts results and hurts the patient."
      ]
    },
    {
      "id": "cpt7-q08",
      "chapter": "cpt7",
      "subject": "phlebotomy",
      "q": "Blood entering the tube is bright red and pulsing. What likely happened and what do you do?",
      "choices": [
        "A perfect vein; fill extra tubes quickly",
        "Collapsed vein; probe deeper for flow",
        "Hemolysis; shake the tube to mix it",
        "Arterial puncture; stop and press firmly longer"
      ],
      "answer": 3,
      "why": "Bright red pulsing flow suggests an artery; the needle comes out, firm pressure is held longer, and it is reported and documented.",
      "wrong": [
        "Vein blood is darker and does not pulse into the tube.",
        "Collapse stops flow; it does not make it pulse.",
        "Hemolysis is cell rupture, and shaking makes it worse.",
        null
      ]
    },
    {
      "id": "ekg2-q33",
      "chapter": "ekg2",
      "subject": "ekg",
      "q": "Posterior leads V7 to V9 are ordered, and the V4 to V6 wires will be moved to record them. Which placement and labeling are correct?",
      "choices": [
        "Left, at V6 level: V7 posterior axillary, V8 midscapular, V9 paraspinal; relabel",
        "Left, at V6 level: V7 midclavicular, V8 anterior axillary, V9 sternal; relabel",
        "Left, above V6: V7 posterior axillary, V8 midscapular, V9 on the spine; keep labels",
        "Right, at V6 level: V7 posterior axillary, V8 midscapular, V9 paraspinal; relabel"
      ],
      "answer": 0,
      "why": "All three sit at the same horizontal level as V6: V7 on the left posterior axillary line, V8 at the tip and midscapular line of the left scapula, and V9 in the left paraspinal region. When the V4 to V6 wires are moved, the tracing is relabeled V7 to V9 so nobody reads it as a standard tracing.",
      "wrong": [
        null,
        "Midclavicular, anterior axillary, and sternal are front-of-chest landmarks, not the back placements ordered.",
        "The row stays at the horizontal level of V6, V9 sits beside the spine rather than on it, and moved wires must be relabeled.",
        "The landmarks are right but the side is wrong: V7 to V9 are placed on the left side of the back."
      ]
    },
    {
      "id": "ekg3-q31",
      "chapter": "ekg3",
      "subject": "ekg",
      "q": "A chest pain tracing shows ST depression in V1 to V3, and the clinician adds posterior leads. What are they looking for?",
      "choices": [
        "To check right ventricular injury; 1 millimeter of ST elevation in V7 to V9",
        "To confirm anterior wall injury; 0.5 millimeters of ST depression in V7 to V9",
        "To replace a noisy standard tracing; any ST shift at all in leads V7 to V9",
        "To look for posterior injury; 0.5 millimeters or more ST elevation, V7 to V9"
      ],
      "answer": 3,
      "why": "The standard leads view the posterior wall only indirectly, so ST depression in V1 to V3 can be the mirror image of posterior myocardial infarction. ST elevation of 0.5 millimeters or more in V7 to V9 can indicate posterior injury; the technician records a clean, clearly labeled tracing and escalates it at once.",
      "wrong": [
        "Right ventricular views come from right-sided chest leads, and the posterior threshold is lower than 1 millimeter.",
        "Front chest leads already view the anterior wall, and posterior injury shows as elevation on the back, not depression.",
        "Added back leads supplement the standard tracing; noise is fixed by skin preparation and a repeat, not new views.",
        null
      ]
    },
    {
      "id": "ekg1-q28",
      "chapter": "ekg1",
      "subject": "ekg",
      "q": "Properly repeated adult readings average 134 over 84 millimeters of mercury. Under American Heart Association categories, how is that average classified?",
      "choices": [
        "Elevated, since both numbers stay under 140/90",
        "Normal, since the systolic is only mildly raised",
        "Stage 1 hypertension, by both of the numbers",
        "Stage 2, since diastolic pressure is over 80"
      ],
      "answer": 2,
      "why": "Stage 1 is systolic 130 to 139 or diastolic 80 to 89. Diagnosis still belongs to the clinician using properly repeated readings.",
      "wrong": [
        "Elevated means systolic 120 to 129 with diastolic below 80.",
        "Normal is below 120 systolic and below 80 diastolic.",
        null,
        "Stage 2 begins at 140 systolic or 90 diastolic."
      ]
    },
    {
      "id": "ekg1-q29",
      "chapter": "ekg1",
      "subject": "ekg",
      "q": "Two clinicians count at the same time for one minute: apical rate 92, radial rate 78. What is the pulse deficit, and what should happen to it?",
      "choices": [
        "14 beats a minute; document and report it",
        "14 beats a minute; average the two rates instead",
        "170 beats a minute; document both counts together",
        "7 beats a minute; repeat only the radial count"
      ],
      "answer": 0,
      "why": "Pulse deficit is apical minus radial: 92 minus 78 equals 14. Some beats may be too weak to feel at the wrist, so both counts and the deficit are reported.",
      "wrong": [
        null,
        "Averaging hides beats that did not produce a palpable radial pulse.",
        "The counts are subtracted, not added together.",
        "Half the difference is not the pulse deficit, and the finding should not be dropped."
      ]
    },
    {
      "id": "ekg1-q30",
      "chapter": "ekg1",
      "subject": "ekg",
      "q": "A thermometer set to Celsius reads 38.5 degrees for an adult awaiting an EKG. What is that in Fahrenheit, and how should you treat it?",
      "choices": [
        "100.4 degrees; record it as a normal temperature",
        "101.3 degrees; record and report the fever",
        "102.2 degrees; repeat it only after the tracing",
        "103.1 degrees; convert it again before recording"
      ],
      "answer": 1,
      "why": "38.5 times 9/5 plus 32 equals 101.3 degrees Fahrenheit, a fever to document and report under policy.",
      "wrong": [
        "100.4 Fahrenheit is 38.0 Celsius, and that is already a fever threshold in many policies.",
        null,
        "102.2 Fahrenheit is 39.0 Celsius, and a fever is not parked until after the test.",
        "103.1 Fahrenheit is 39.5 Celsius, so the conversion is off."
      ]
    },
    {
      "id": "cpt1-q14",
      "chapter": "cpt1",
      "subject": "phlebotomy",
      "q": "After sending tubes, you realize you may have labeled one patient's specimen with another patient's label. What does ethical practice require?",
      "choices": [
        "Quietly relabel it from memory before any testing starts",
        "Wait to see whether the results look abnormal first",
        "Ask the other collector to decide whose blood it is",
        "Report it at once so the specimen is handled by policy"
      ],
      "answer": 3,
      "why": "Identity errors are disclosed immediately. The laboratory can quarantine or reject the specimen and arrange a recollect instead of reporting results on the wrong person.",
      "wrong": [
        "Memory is not identification, and quiet relabeling can put results on the wrong chart.",
        "Plausible looking results can still belong to the wrong patient.",
        "A coworker's guess cannot restore a broken identification chain.",
        null
      ]
    },
    {
      "id": "cpt1-q15",
      "chapter": "cpt1",
      "subject": "phlebotomy",
      "q": "Blood leaving the right ventricle is low in oxygen. Which route does it take next?",
      "choices": [
        "Aorta to the body, then back through the vena cava",
        "Pulmonary artery, on to the lungs for oxygen",
        "Pulmonary veins to the left atrium and ventricle",
        "Coronary arteries into the heart muscle itself"
      ],
      "answer": 1,
      "why": "The right ventricle pumps oxygen-poor blood through the pulmonary artery to the lungs. It is the exception to arteries carrying oxygen-rich blood.",
      "wrong": [
        "The aorta leaves the left ventricle with oxygen-rich blood.",
        null,
        "Pulmonary veins return oxygen-rich blood from the lungs to the left atrium.",
        "Coronary arteries branch from the aorta to feed the heart muscle."
      ]
    },
    {
      "id": "cpt1-q16",
      "chapter": "cpt1",
      "subject": "phlebotomy",
      "q": "A red blood cell has just delivered oxygen in a hand capillary. Which path returns it to the heart?",
      "choices": [
        "Arteriole, artery, aorta, then the left ventricle",
        "Venule, pulmonary vein, then the left atrium",
        "Capillary, coronary vein, then the right ventricle",
        "Venule, vein, vena cava, then the right atrium"
      ],
      "answer": 3,
      "why": "Systemic capillaries drain into venules and veins, then the vena cava delivers oxygen-poor blood to the right atrium.",
      "wrong": [
        "Arterioles and arteries carry blood toward tissues, not back from them.",
        "Pulmonary veins drain the lungs, not the hand.",
        "Coronary veins drain heart muscle, and blood enters the right atrium first.",
        null
      ]
    },
    {
      "id": "cpt1-q17",
      "chapter": "cpt1",
      "subject": "phlebotomy",
      "q": "Once an impulse reaches the ventricles, which fibers spread it rapidly so the muscle contracts in a coordinated way?",
      "choices": [
        "Purkinje fibers in the ventricular walls",
        "Bachmann bundle across the two atria",
        "Sinoatrial fibers in the right atrium",
        "Atrioventricular nodal fibers just above them"
      ],
      "answer": 0,
      "why": "Purkinje fibers are the fast final network through the ventricles, after the bundle of His and bundle branches.",
      "wrong": [
        null,
        "The Bachmann bundle helps activate the left atrium.",
        "The sinoatrial node starts the impulse; it does not distribute it in the ventricles.",
        "The atrioventricular node deliberately slows conduction before the ventricles."
      ]
    },
    {
      "id": "cpt1-q18",
      "chapter": "cpt1",
      "subject": "phlebotomy",
      "q": "Why does a vein collapse under tube vacuum more easily than an artery, and where does oxygen actually pass to tissues?",
      "choices": [
        "Veins have thicker walls; exchange happens in arterioles",
        "Veins carry higher pressure; exchange happens in venules",
        "Veins are low pressure and thin walled; exchange is in capillaries",
        "Veins have no valves at all; exchange happens in large veins"
      ],
      "answer": 2,
      "why": "Veins are low-pressure, thinner-walled vessels with valves that limit backflow. Capillaries, with walls one cell thick, are where gases and nutrients exchange.",
      "wrong": [
        "Arteries have the thicker, more elastic walls, and arterioles mainly regulate flow.",
        "Venous pressure is much lower than arterial pressure.",
        null,
        "Many limb veins do have valves, and large veins are conduits, not exchange sites."
      ]
    },
    {
      "id": "cpt1-q19",
      "chapter": "cpt1",
      "subject": "phlebotomy",
      "q": "Using a rough adult estimate of 70 milliliters of blood per kilogram, about how much blood does an 80 kilogram adult have?",
      "choices": [
        "About 3.6 liters in total",
        "About 4.4 liters in total",
        "About 7.0 liters in total",
        "About 5.6 liters in total"
      ],
      "answer": 3,
      "why": "80 kilograms times 70 milliliters equals 5,600 milliliters, or 5.6 liters. Real volume varies with sex, height, and body composition.",
      "wrong": [
        "3.6 liters would be only 45 milliliters per kilogram.",
        "4.4 liters would be 55 milliliters per kilogram.",
        "7.0 liters would require about 88 milliliters per kilogram.",
        null
      ]
    },
    {
      "id": "cpt1-q20",
      "chapter": "cpt1",
      "subject": "phlebotomy",
      "q": "A spun 10 milliliter blood sample has 4.2 milliliters of packed red cells under a thin buffy coat and plasma. What is the hematocrit?",
      "choices": [
        "58 percent, the plasma share of the sample",
        "42 percent, the red cell share of the blood",
        "4.2 percent, read straight off the tube",
        "84 percent, red cells counted twice over"
      ],
      "answer": 1,
      "why": "Hematocrit is packed red cell volume divided by total blood volume: 4.2 of 10 milliliters is 42 percent. The buffy coat holds white cells and platelets.",
      "wrong": [
        "That counts mostly the plasma above the cells, not the red cells.",
        null,
        "Milliliters must be divided by the total volume before becoming a percent.",
        "Nothing in the calculation doubles the red cell volume."
      ]
    },
    {
      "id": "cpt1-q21",
      "chapter": "cpt1",
      "subject": "phlebotomy",
      "q": "A differential in an acute bacterial infection shows a big rise in the most numerous circulating white blood cell, an early bacteria eater. Which cell is it?",
      "choices": [
        "Neutrophil, a multilobed granulocyte",
        "Basophil, the rarest granulocyte seen",
        "Eosinophil, with red staining granules",
        "Lymphocyte, maker of specific immunity"
      ],
      "answer": 0,
      "why": "Neutrophils are usually the most numerous white blood cells and arrive early to engulf bacteria.",
      "wrong": [
        null,
        "Basophils are rare and release histamine in allergic responses.",
        "Eosinophils rise more with parasites and some allergic conditions.",
        "Lymphocytes drive specific immunity, including antibody production by B cells."
      ]
    },
    {
      "id": "cpt1-q22",
      "chapter": "cpt1",
      "subject": "phlebotomy",
      "q": "A patient with a parasitic worm infection has a markedly raised white blood cell type whose granules stain red pink. Which type fits?",
      "choices": [
        "Monocyte, which becomes a tissue macrophage",
        "Neutrophil, the early bacterial responder",
        "Eosinophil, active against parasites and worms",
        "Basophil, which releases histamine fast"
      ],
      "answer": 2,
      "why": "Eosinophils help attack parasites too large to engulf and also take part in some allergic reactions.",
      "wrong": [
        "Monocytes mature into macrophages and clean up debris and microbes.",
        "Neutrophils point more toward acute bacterial infection.",
        null,
        "Basophils release histamine but are not the classic antiparasite cell."
      ]
    },
    {
      "id": "cpt1-q23",
      "chapter": "cpt1",
      "subject": "phlebotomy",
      "q": "A platelet count is low. Where do platelets come from, and what are they?",
      "choices": [
        "Fragments shed by megakaryocytes in marrow",
        "Whole cells released by the spleen on demand",
        "Red cells that have lost their hemoglobin",
        "White cells that have given up their nucleus"
      ],
      "answer": 0,
      "why": "Platelets are small, nucleus-free fragments of large bone marrow megakaryocytes. They adhere and aggregate at vessel injury.",
      "wrong": [
        null,
        "The spleen stores some platelets but does not manufacture them as whole cells.",
        "Red blood cells are a separate lineage and do not become platelets.",
        "White blood cells keep their nuclei and belong to the immune system."
      ]
    },
    {
      "id": "cpt1-q24",
      "chapter": "cpt1",
      "subject": "phlebotomy",
      "q": "A B positive patient needs red blood cells and no B positive unit is on the shelf. Which set is ABO and Rh compatible for red cells?",
      "choices": [
        "A positive, A negative, or O negative units",
        "B negative, O positive, or O negative",
        "AB positive, B negative, or O positive",
        "AB negative, A negative, or O negative"
      ],
      "answer": 1,
      "why": "A B positive patient has anti-A, so red cells must lack A antigen: B or O, positive or negative. The blood bank still types, screens, and crossmatches under policy.",
      "wrong": [
        "A units carry the A antigen that this patient's anti-A attacks.",
        null,
        "AB cells carry A antigen, so they are not compatible here.",
        "AB and A cells both carry A antigen."
      ]
    },
    {
      "id": "cpt1-q25",
      "chapter": "cpt1",
      "subject": "phlebotomy",
      "q": "A patient taking aspirin oozes longer after a draw even though clotting factors are normal. Which step of hemostasis is mainly impaired?",
      "choices": [
        "Fibrinolysis breaking the finished clot down",
        "Vasoconstriction of the injured small vessel",
        "Thrombin turning fibrinogen into fibrin",
        "Platelet plug formation at the site of injury"
      ],
      "answer": 3,
      "why": "Aspirin reduces platelet activation and aggregation, weakening the first platelet plug. Hold pressure longer and check the site before the patient leaves.",
      "wrong": [
        "Fibrinolysis is cleanup later; aspirin does not mainly speed it up.",
        "The vessel can still narrow; the drug target is the platelet.",
        "Fibrin can still form, but it has a weaker platelet plug to reinforce.",
        null
      ]
    },
    {
      "id": "cpt1-q26",
      "chapter": "cpt1",
      "subject": "phlebotomy",
      "q": "A tearful patient says the last draw was awful. Which reply is nontherapeutic?",
      "choices": [
        "Tell me what happened last time, if you want",
        "We can pause, and you can look away",
        "Do not worry, this will not hurt at all",
        "I will explain each step before I start"
      ],
      "answer": 2,
      "why": "Promising no pain is false reassurance. Open questions, choices, and honest explanation keep trust without guaranteeing an outcome.",
      "wrong": [
        "An open invitation lets the patient describe the real concern.",
        "Offering a pause and a coping choice gives the patient some control.",
        null,
        "Explaining steps in advance reduces surprise and supports consent."
      ]
    },
    {
      "id": "cpt1-q27",
      "chapter": "cpt1",
      "subject": "phlebotomy",
      "q": "An anxious patient who is angry at the long wait snaps, 'You staff are all furious with me, I can tell.' Which defense mechanism best fits?",
      "choices": [
        "Regression to earlier, childlike behavior",
        "Rationalization with a tidy sounding excuse",
        "Projection of their own anger onto staff",
        "Denial that anything is wrong at all"
      ],
      "answer": 2,
      "why": "Projection attributes your own feeling to other people. Stay calm, do not argue the label, and address the wait and the draw.",
      "wrong": [
        "Regression would be slipping into earlier behavior under stress.",
        "Rationalization invents a plausible excuse for a feeling or action.",
        null,
        "Denial refuses to accept a painful reality."
      ]
    },
    {
      "id": "cpt1-q28",
      "chapter": "cpt1",
      "subject": "phlebotomy",
      "q": "A Deaf patient who uses American Sign Language arrives for timed labs, and a relative offers to interpret. What is best?",
      "choices": [
        "Use a qualified interpreter and face the patient",
        "Shout slowly while pointing at the tube labels",
        "Let the relative interpret to save the waiting time",
        "Write only the test names and start the draw"
      ],
      "answer": 0,
      "why": "Qualified interpreters protect accuracy, privacy, and consent. Speak to the patient, not the interpreter, and confirm understanding.",
      "wrong": [
        null,
        "Shouting does not make speech accessible and can feel demeaning.",
        "Family interpreting risks errors, filtered information, and lost privacy.",
        "Test names alone do not cover consent, allergies, or questions."
      ]
    },
    {
      "id": "cpt1-q29",
      "chapter": "cpt1",
      "subject": "phlebotomy",
      "q": "A used needle punctures a collector's glove and skin. In the chain of infection, what did that puncture just provide?",
      "choices": [
        "A reservoir where the agent lives and multiplies",
        "A susceptible host with lowered immunity only",
        "An infectious agent that was not there before",
        "A portal of entry into the collector"
      ],
      "answer": 3,
      "why": "Broken skin is a portal of entry. Wash, report, and get exposure evaluation promptly under the exposure control plan.",
      "wrong": [
        "The reservoir is where the agent lives, such as infected blood.",
        "Any collector can be a host; the puncture is the doorway in.",
        "The needle carried whatever agent was present; it did not create one.",
        null
      ]
    },
    {
      "id": "cpt1-q30",
      "chapter": "cpt1",
      "subject": "phlebotomy",
      "q": "A patient with a urinary infection is newly confused, shivering, short of breath, and clammy with a fast pulse. What should the collector do?",
      "choices": [
        "Draw quietly and mention it at the end of the shift",
        "Treat it as possible sepsis and alert staff now",
        "Offer water and recheck after the next patient",
        "Assume anxiety because the infection is urinary"
      ],
      "answer": 1,
      "why": "Sepsis is the body's life threatening response to infection. Confusion, breathing trouble, clammy skin, and a fast pulse need immediate clinical escalation, not a routine draw first.",
      "wrong": [
        "Sepsis can worsen within hours, so end of shift is far too late.",
        null,
        "Water and delay do not address a possible medical emergency.",
        "Urinary infections are a common source of sepsis."
      ]
    },
    {
      "id": "cpt2-q15",
      "chapter": "cpt2",
      "subject": "phlebotomy",
      "q": "A new phlebotomist with occupational blood exposure finishes required training on day 2. What does OSHA require about hepatitis B vaccination?",
      "choices": [
        "Offer it after 90 days, once the probationary period ends",
        "Make it available at no cost within 10 working days of assignment",
        "Require the employee to buy it today before any patient contact begins",
        "Offer it only after a documented needlestick exposure occurs"
      ],
      "answer": 1,
      "why": "OSHA requires the vaccine series be made available at no cost, after training and within 10 working days of initial assignment, unless an exception applies. A worker who declines signs a declination and may accept later.",
      "wrong": [
        "There is no 90-day probationary waiting period in the standard.",
        null,
        "The employer, not the exposed employee, bears the cost.",
        "Vaccination is preventive and is not withheld until an exposure."
      ]
    },
    {
      "id": "cpt2-q16",
      "chapter": "cpt2",
      "subject": "phlebotomy",
      "q": "During the yearly review of an exposure control plan, managers pick a new safety needle without asking phlebotomists. What required element is missing?",
      "choices": [
        "A vote by patients on which needle brand feels most comfortable",
        "Approval of the device by the hospital billing department first",
        "Documented input from nonmanagerial staff who give direct care",
        "A promise that the plan will never change after this review"
      ],
      "answer": 2,
      "why": "The plan is reviewed at least annually, reflects safer-device technology, and documents input from nonmanagerial employees responsible for direct patient care who may be exposed.",
      "wrong": [
        "Patient comfort matters, but a patient vote is not the OSHA element.",
        "Billing approval does not replace frontline clinical input.",
        null,
        "The plan must change when tasks, roles, or technology change."
      ]
    },
    {
      "id": "cpt2-q17",
      "chapter": "cpt2",
      "subject": "phlebotomy",
      "q": "Which entry best fits a sharps injury log after a winged-set needlestick in the outpatient draw room?",
      "choices": [
        "Date, device type and brand, work area, and how it happened",
        "Employee home address, diagnosis, insurance, and supervisor opinion",
        "Patient full history, test results, room charge, and collector name",
        "Only the month, because details could identify the injured worker"
      ],
      "answer": 0,
      "why": "A sharps injury log records at least the date, type and brand of device, department or work area, and an explanation of how the injury occurred, while protecting confidentiality.",
      "wrong": [
        null,
        "Private medical and home details do not belong in this log.",
        "The log tracks the device and circumstances, not the patient's history.",
        "Useful prevention needs specific device and circumstance details."
      ]
    },
    {
      "id": "cpt2-q18",
      "chapter": "cpt2",
      "subject": "phlebotomy",
      "q": "A blood culture is ordered for a patient with a documented chlorhexidine allergy. How should skin preparation change?",
      "choices": [
        "Skip antisepsis, because any substitute would contaminate cultures",
        "Use chlorhexidine anyway, then wipe it off with sterile gauze",
        "Clean with water only, since culture bottles contain antiseptic",
        "Use the facility-approved alternative antiseptic and let it dry"
      ],
      "answer": 3,
      "why": "An allergy changes the product, not the need for strict antisepsis. Use an approved alternative, such as an iodine or alcohol based method under policy, and allow full contact and drying time.",
      "wrong": [
        "Skipping antisepsis invites skin flora into the culture.",
        "A known allergy is not made safe by wiping the product off.",
        "Water alone is not adequate culture site antisepsis.",
        null
      ]
    },
    {
      "id": "cpt2-q19",
      "chapter": "cpt2",
      "subject": "phlebotomy",
      "q": "A supervisor cites three rules: label specimens in the patient's presence, follow the venous order of draw, and use transmission precautions. Which source set fits best?",
      "choices": [
        "HIPAA for all three, because each rule protects patient privacy",
        "CLIA for labeling, OSHA for tube order, and CLSI for isolation",
        "Joint Commission, CLSI, and CDC guidance respectively",
        "CDC for tube order, HIPAA for isolation, and OSHA for labels"
      ],
      "answer": 2,
      "why": "Joint Commission laboratory goals require two identifiers and labeling in the patient's presence; CLSI sets collection standards such as order of draw; CDC guidance covers precautions.",
      "wrong": [
        "HIPAA governs privacy, not tube order or isolation technique.",
        "Those bodies are matched to the wrong subjects.",
        null,
        "CDC, HIPAA, and OSHA do not own those three rules that way."
      ]
    },
    {
      "id": "cpt2-q20",
      "chapter": "cpt2",
      "subject": "phlebotomy",
      "q": "A patient asks you to interpret yesterday's abnormal result and change today's ordered tests. What stays within a phlebotomist's scope?",
      "choices": [
        "Explain the collection, protect privacy, and refer questions onward",
        "Interpret the result privately, since HIPAA allows quiet discussion",
        "Remove a duplicate test yourself if the patient gives consent",
        "Promise a diagnosis after today's specimen reaches the analyzer"
      ],
      "answer": 0,
      "why": "Collecting, identifying, and explaining the procedure are in scope. Interpreting results, diagnosing, and changing orders belong to authorized clinicians; privacy still applies.",
      "wrong": [
        null,
        "Speaking quietly does not expand scope of practice.",
        "Patient consent does not authorize you to alter a clinician's order.",
        "Diagnosis is outside the phlebotomist's role."
      ]
    },
    {
      "id": "cpt2-q21",
      "chapter": "cpt2",
      "subject": "phlebotomy",
      "q": "Your facility allows two attempts per phlebotomist. A STAT draw fails twice, and the patient says, 'Just try once more.' What should you do?",
      "choices": [
        "Try a third time right away, because STAT orders override attempt limits",
        "Try a third time in the foot, since that counts as a new site",
        "Send the patient home and document the order as completed",
        "Stop, get another qualified collector, and document the handoff"
      ],
      "answer": 3,
      "why": "Attempt limits protect the patient even when a test is urgent. Escalate promptly to another qualified collector or supervisor under policy and document what happened.",
      "wrong": [
        "Urgency calls for faster escalation, not unlimited attempts.",
        "A new site is still another attempt, and foot draws need authorization.",
        "The specimen was not collected, so it cannot be charted as done.",
        null
      ]
    },
    {
      "id": "cpt2-q22",
      "chapter": "cpt2",
      "subject": "phlebotomy",
      "q": "A tube shatters while a centrifuge is spinning and you hear rattling. What is the safest immediate response?",
      "choices": [
        "Open the lid at once and pull out the remaining tubes by hand",
        "Stop it, keep the lid closed, and follow the spill procedure",
        "Speed it up briefly so glass settles to the bottom of the bowl",
        "Add disinfectant through the lid while the rotor is still moving"
      ],
      "answer": 1,
      "why": "Stop the centrifuge and keep it closed long enough for aerosols to settle under policy, then clean with required PPE and tools, never bare hands, and report the incident.",
      "wrong": [
        "Opening at once releases aerosols and risks glass injuries.",
        null,
        "Higher speed worsens aerosol and glass hazards.",
        "Liquid is never added to a moving rotor."
      ]
    },
    {
      "id": "cpt2-q23",
      "chapter": "cpt2",
      "subject": "phlebotomy",
      "q": "A CLIA-waived glucometer gets a new strip lot. Controls pass today, and the lab reviews glucose errors monthly. Which pairing is correct?",
      "choices": [
        "Controls are quality control; the monthly review is quality assurance",
        "Controls are quality assurance; the monthly review is calibration",
        "Both are calibration, because each one adjusts the meter reading",
        "Neither matters at all, because waived tests have no quality requirements"
      ],
      "answer": 0,
      "why": "Known controls check the test system now, which is quality control. Reviewing patterns and improving the whole process is quality assurance. Waived testing still follows manufacturer instructions, including controls and expiry dates.",
      "wrong": [
        null,
        "The labels are reversed, and a review does not calibrate a meter.",
        "Controls check performance; they do not by themselves adjust it.",
        "Waived means simpler regulation, not no quality steps."
      ]
    },
    {
      "id": "cpt2-q24",
      "chapter": "cpt2",
      "subject": "phlebotomy",
      "q": "After a draw, the nearest sharps container is across a crowded room and a coworker offers to recap your needle. What is safest?",
      "choices": [
        "Recap quickly with two hands so the needle is covered during the walk",
        "Carry the exposed needle high, warning people as you cross",
        "Set it on the tray and let housekeeping dispose of it later",
        "Activate the safety device and bring a container to the point of use"
      ],
      "answer": 3,
      "why": "Used sharps are not recapped by hand. Activate the engineered safety feature and dispose at the point of use in a closable, puncture resistant, leakproof, labeled container.",
      "wrong": [
        "Two-handed recapping is a classic needlestick mechanism.",
        "Carrying an exposed sharp through people invites injury.",
        "Leaving a sharp for others transfers the hazard to them.",
        null
      ]
    },
    {
      "id": "cpt2-q25",
      "chapter": "cpt2",
      "subject": "phlebotomy",
      "q": "You draw three isolation patients in a row: MRSA, VRE, then Clostridioides difficile diarrhea. What changes for the third room?",
      "choices": [
        "Switch from gown and gloves to a fit-tested respirator only",
        "Keep contact precautions and wash with soap and water after care",
        "Use airborne precautions, because C. difficile spreads by coughing",
        "Skip hand hygiene if gloves stayed intact through the whole draw"
      ],
      "answer": 1,
      "why": "MRSA, VRE, and C. difficile commonly use contact precautions with gown and gloves. Alcohol does not reliably remove C. difficile spores, so soap and water handwashing is used after care under policy.",
      "wrong": [
        "A respirator alone does not address contact and spore spread.",
        null,
        "C. difficile is mainly contact and environmental, not airborne.",
        "Gloves never replace hand hygiene."
      ]
    },
    {
      "id": "cpt2-q26",
      "chapter": "cpt2",
      "subject": "phlebotomy",
      "q": "You have a new cough and fever and are assigned a neutropenic transplant patient. What best protects this immunocompromised patient?",
      "choices": [
        "Draw quickly with gloves only, since speed lowers exposure time",
        "Wear the same gown from the last room to reduce laundry waste",
        "Tell the supervisor and be reassigned under infection policy",
        "Ask the patient to hold their breath while you collect the tubes"
      ],
      "answer": 2,
      "why": "Protective precautions vary by facility, but ill staff should not care for severely immunocompromised patients. Hand hygiene, clean equipment, and posted precautions also apply.",
      "wrong": [
        "Speed does not make a febrile worker safe for this patient.",
        "Reused PPE can carry organisms between rooms.",
        null,
        "Breath holding is unsafe and does not control the source."
      ]
    },
    {
      "id": "cpt2-q27",
      "chapter": "cpt2",
      "subject": "phlebotomy",
      "q": "An adult collapses, is unresponsive, and has no normal breathing. Help and an AED are coming. Which CPR target is current?",
      "choices": [
        "80 compressions a minute, about 1 inch deep, leaning between pushes",
        "140 compressions a minute, over 3 inches deep, with long pulse checks",
        "30 compressions total, then stop and wait quietly for the AED team",
        "100 to 120 a minute, at least 2 inches deep, with full recoil"
      ],
      "answer": 3,
      "why": "Adult compressions are 100 to 120 per minute and at least 2 inches, about 5 cm, deep while avoiding excessive depth over about 2.4 inches. Allow recoil and keep pauses under 10 seconds.",
      "wrong": [
        "That rate and depth are too slow and shallow for an adult.",
        "Too fast and too deep, with pauses that drop blood flow.",
        "Compressions continue until the AED or team is ready.",
        null
      ]
    },
    {
      "id": "cpt2-q28",
      "chapter": "cpt2",
      "subject": "phlebotomy",
      "q": "Mid-draw a patient becomes pale, sweaty, and confused with a rapid weak pulse, then starts convulsing. After removing the needle and calling for help, what fits?",
      "choices": [
        "Put a tongue blade in the mouth and hold the limbs firmly still",
        "Protect the head, clear hazards, time it, and put nothing in the mouth",
        "Give sweet juice during convulsions to treat possible low glucose",
        "Sit the patient upright again and finish labeling before reassessing them"
      ],
      "answer": 1,
      "why": "Pale, sweaty confusion with a rapid weak pulse can signal shock and needs urgent help. During a seizure, protect from injury, time it, turn on the side when safe, and never restrain or put anything in the mouth.",
      "wrong": [
        "Objects in the mouth and restraint can cause injury.",
        null,
        "Food or drink during convulsions can be aspirated.",
        "The emergency comes before routine labeling and upright posture."
      ]
    },
    {
      "id": "cpt2-q29",
      "chapter": "cpt2",
      "subject": "phlebotomy",
      "q": "Tiny red-purple spots appear below a tourniquet, and the puncture still oozes after several minutes of pressure. What should you do?",
      "choices": [
        "Call the spots a hematoma, apply heat, and redraw the same arm",
        "Remove pressure to check every few seconds until clotting is visible",
        "Keep firm pressure, notify the care team, and document the findings",
        "Massage the spots away, because petechiae mean the vein collapsed"
      ],
      "answer": 2,
      "why": "Petechiae are tiny pinpoint hemorrhages and can appear with tourniquet pressure or platelet or vessel problems. Persistent oozing needs continued pressure, prompt notification, and documentation.",
      "wrong": [
        "Petechiae are not a pooled hematoma, and heat is not the response.",
        "Repeatedly lifting pressure disrupts clot formation.",
        null,
        "Massage does not treat petechiae or a collapsed vein."
      ]
    },
    {
      "id": "cpt2-q30",
      "chapter": "cpt2",
      "subject": "phlebotomy",
      "q": "A legal specimen is sealed, but the transfer form lacks the time and the receiving person's signature. What is the correct documentation response?",
      "choices": [
        "Hold the transfer until each handoff is signed, dated, and timed",
        "Backfill the missing time from memory at the end of the shift",
        "Initial for the receiver, since the seal proves nobody opened it",
        "Discard the form and rely on the barcode scan history alone"
      ],
      "answer": 0,
      "why": "Chain of custody needs an unbroken record of who held the specimen and when. Missing links are resolved at the time under policy, never invented or signed for someone else.",
      "wrong": [
        null,
        "Backfilled times from memory weaken legal reliability.",
        "A seal does not replace the receiver's own signature.",
        "A scan history does not replace required custody documentation."
      ]
    },
    {
      "id": "cpt3-q14",
      "chapter": "cpt3",
      "subject": "phlebotomy",
      "q": "A paper requisition lists a name and 'labs' but no birth date, ordering clinician, specific tests, or collection instructions. What should happen before collection?",
      "choices": [
        "Draw extra tubes of every color so the lab can choose later",
        "Use the room number as the second identifier and proceed now",
        "Resolve the missing order fields with the ordering source first",
        "Copy the details from a similar patient seen earlier that morning"
      ],
      "answer": 2,
      "why": "A complete order identifies the patient with two identifiers, the ordering clinician, tests requested, priority or timing, and special instructions. Ambiguity is resolved before sticking the patient.",
      "wrong": [
        "Extra tubes waste blood and do not create a valid order.",
        "Room number is not a patient identifier.",
        null,
        "Another patient's details must never be copied."
      ]
    },
    {
      "id": "cpt3-q15",
      "chapter": "cpt3",
      "subject": "phlebotomy",
      "q": "At 08:00 you hold a routine draw, a timed 08:30 drug level, and a new STAT troponin. Which sequence best fits priority and timing?",
      "choices": [
        "STAT now, timed level at 08:30, routine when it fits safely",
        "Routine first because it arrived first, then STAT, then timed",
        "Timed level now so it is early, then routine, then STAT last",
        "All three at 08:30, since one trip is most efficient for staff"
      ],
      "answer": 0,
      "why": "STAT means urgent collection and delivery under policy. A timed specimen keeps its stated time, and routine work fits around both without delaying either.",
      "wrong": [
        null,
        "Arrival order does not outrank clinical urgency.",
        "Drawing a timed level 30 minutes early changes its meaning.",
        "Efficiency cannot delay a STAT or move a timed draw."
      ]
    },
    {
      "id": "cpt3-q16",
      "chapter": "cpt3",
      "subject": "phlebotomy",
      "q": "A basal-state morning specimen requires an 8 to 12 hour fast per the lab. The patient last ate at 9:00 p.m. and rested overnight. When is the earliest draw in that window?",
      "choices": [
        "1:00 a.m., four hours after the meal ended that evening",
        "5:00 a.m., eight hours after the meal, if the lab allows it",
        "9:00 p.m. the next night, a full calendar day after the last meal",
        "Any time, because basal state refers only to lying flat"
      ],
      "answer": 1,
      "why": "Eight hours after 9:00 p.m. is 5:00 a.m. Basal state is the resting, fasting morning state; exact fasting length and water or medicine rules follow the test and laboratory instructions.",
      "wrong": [
        "Four hours is short of the stated 8 to 12 hour fast.",
        null,
        "A 24 hour fast is longer than the stated window.",
        "Basal state includes fasting and rest, not posture alone."
      ]
    },
    {
      "id": "cpt3-q17",
      "chapter": "cpt3",
      "subject": "phlebotomy",
      "q": "A 15-year-old arrives alone, states their name and birth date, then says, 'I do not want this.' What is the safest course?",
      "choices": [
        "Draw anyway today, because minors cannot refuse a clinician's order",
        "Ask a waiting-room adult to consent and hold the arm still",
        "Use the stated identifiers only and skip checking the order",
        "Pause, verify consent rules and the guardian, and notify the team"
      ],
      "answer": 3,
      "why": "Identifiers are still matched to the order. Consent for minors depends on state law and facility policy, and a teenager's refusal or distress is escalated rather than forced.",
      "wrong": [
        "Minors' assent and refusal still matter clinically and ethically.",
        "A stranger cannot consent or restrain the patient.",
        "Stated identifiers must be checked against the order.",
        null
      ]
    },
    {
      "id": "cpt3-q18",
      "chapter": "cpt3",
      "subject": "phlebotomy",
      "q": "During the pre-draw interview a patient reports latex sensitivity, adhesive rash, and chlorhexidine allergy. What is the best setup?",
      "choices": [
        "Latex-free supplies, approved antiseptic, nonadhesive dressing",
        "Standard gloves and tape, but remove both as quickly as possible",
        "No gloves at all, since allergy history cancels standard precautions",
        "Chlorhexidine first, then alcohol, so the allergen is washed away"
      ],
      "answer": 0,
      "why": "Allergy screening changes supplies before contact: latex-free gloves and tourniquet, an approved antiseptic alternative, and gauze held with a nonadhesive wrap under policy.",
      "wrong": [
        null,
        "Brief exposure can still trigger a reaction.",
        "Standard precautions continue with substitute materials.",
        "Washing after exposure does not prevent the reaction."
      ]
    },
    {
      "id": "cpt3-q19",
      "chapter": "cpt3",
      "subject": "phlebotomy",
      "q": "A patient takes an anticoagulant, fainted at the last draw, and asks to sit on a high stool. Which preparation is best?",
      "choices": [
        "Use the stool, release pressure early, and walk them out at once",
        "Skip pressure after, because anticoagulants make pressure useless",
        "Tell them to stop the anticoagulant today without clinician input",
        "Recline them, plan longer pressure, and check hemostasis before leaving"
      ],
      "answer": 3,
      "why": "A fainting history calls for reclining and close observation. Anticoagulant use is noted, pressure is held longer as needed, and bleeding is checked; medicines are never stopped on your own.",
      "wrong": [
        "A high stool and early release raise fall and bleeding risk.",
        "Pressure is still the first step for puncture bleeding.",
        "Stopping prescribed anticoagulants needs clinician direction.",
        null
      ]
    },
    {
      "id": "cpt3-q20",
      "chapter": "cpt3",
      "subject": "phlebotomy",
      "q": "Before baseline labs a patient ran five miles, smoked, and drank alcohol last night. Why ask about these in the interview?",
      "choices": [
        "To decide whether the patient deserves the ordered testing today",
        "Because each one changes which tube colors the lab will accept",
        "Exercise, smoking, and alcohol can shift some analyte results",
        "Only to complete billing fields, since results are never affected"
      ],
      "answer": 2,
      "why": "Recent exercise can raise muscle enzymes and other analytes, smoking affects some blood values, and alcohol can affect glucose, lipids, and liver tests. Note or reschedule under test policy.",
      "wrong": [
        "The interview is about result quality, not deserving care.",
        "Tube choice follows the test, not these habits.",
        null,
        "These factors can genuinely change results."
      ]
    },
    {
      "id": "cpt3-q21",
      "chapter": "cpt3",
      "subject": "phlebotomy",
      "q": "Which aftercare teaching best covers common draw complications without alarming the patient?",
      "choices": [
        "Remove the bandage in one minute and lift weights to restore flow",
        "Press until bleeding stops; report spreading bruise, pain, or numbness",
        "Apply heat at once to any swelling and massage the puncture site",
        "Expect electric pain for a day and ignore it unless fever develops"
      ],
      "answer": 1,
      "why": "Firm pressure and a brief bandage limit hematoma. Increasing pain, swelling, numbness, weakness, or persistent bleeding should be reported; cold may be advised early under policy.",
      "wrong": [
        "Early bandage removal and lifting can restart bleeding.",
        null,
        "Heat and massage right away can enlarge a hematoma.",
        "Electric or persistent nerve-type pain should be reported."
      ]
    },
    {
      "id": "cpt3-q22",
      "chapter": "cpt3",
      "subject": "phlebotomy",
      "q": "An outpatient sits with the arm bent upward, unsupported, and the tourniquet at the wrist. What positioning correction is best?",
      "choices": [
        "Raise the arm overhead so gravity fills the antecubital veins",
        "Keep the wrist tourniquet and ask for repeated fist pumping",
        "Place the tourniquet over the puncture site to mark it clearly",
        "Support the arm extended downward, tourniquet 3 to 4 inches above site"
      ],
      "answer": 3,
      "why": "A supported, slightly downward extended arm helps veins fill and keeps the patient steady. The tourniquet sits 3 to 4 inches above the site and stays on under one minute.",
      "wrong": [
        "Overhead positioning drains rather than fills arm veins.",
        "A wrist tourniquet and fist pumping distort the draw.",
        "The tourniquet must not cover or contaminate the site.",
        null
      ]
    },
    {
      "id": "cpt3-q23",
      "chapter": "cpt3",
      "subject": "phlebotomy",
      "q": "You palpate a pulsing vessel medially, a bouncy refillable vein centrally, and a tendon laterally. Which choice and reason are correct?",
      "choices": [
        "The pulsing vessel, because strong flow fills tubes fastest",
        "The bouncy central vein, likely median cubital and refillable",
        "The tendon, because firm structures anchor the needle better",
        "Any of them, since palpation cannot separate veins from arteries"
      ],
      "answer": 1,
      "why": "A suitable vein feels bouncy and refills. The median cubital is usually preferred; a pulse warns of the brachial artery near the basilic vein and median nerve.",
      "wrong": [
        "A pulse means artery, not a routine venipuncture target.",
        null,
        "Tendons contain no blood to collect.",
        "Palpation is exactly how these structures are separated."
      ]
    },
    {
      "id": "cpt3-q24",
      "chapter": "cpt3",
      "subject": "phlebotomy",
      "q": "One arm has edema and a fresh hematoma; the other has a burn at the elbow but a healthy forearm vein. What is the best site decision?",
      "choices": [
        "Use the healthy forearm vein away from injured or swollen tissue",
        "Draw through the hematoma, since blood is already pooled there",
        "Use the edematous arm because fluid makes veins easier to feel",
        "Puncture the burn edge, where skin is thinner and veins show"
      ],
      "answer": 0,
      "why": "Hematoma, edema, burns, scars, and infected skin are avoided because they hurt, contaminate, or dilute the specimen. A healthy forearm or dorsal hand vein is assessed instead.",
      "wrong": [
        null,
        "Pooled hematoma blood is not a valid circulating specimen.",
        "Edema hides veins and can dilute the sample with tissue fluid.",
        "Burned skin raises pain and infection risk."
      ]
    },
    {
      "id": "cpt3-q25",
      "chapter": "cpt3",
      "subject": "phlebotomy",
      "q": "A toddler needs a small-volume test, an adult needs many large tubes, and another adult has good dorsal hand veins. Which matching fits?",
      "choices": [
        "Capillary for the large adult panel; heel stick for the toddler always",
        "Dorsal hand for every patient, because hand veins never collapse",
        "Capillary for small volume; venous for large volume; hand if suitable",
        "Ankle veins first for all three, since feet are easiest to reach"
      ],
      "answer": 2,
      "why": "Capillary collection suits small volumes and many pediatric tests, venous draws supply large panels, and dorsal hand veins are a reasonable alternative with a smaller device when suitable.",
      "wrong": [
        "Capillary volume is too small for many large tubes.",
        "Hand veins are smaller and can roll or collapse.",
        null,
        "Foot and ankle sites are last resorts needing authorization."
      ]
    },
    {
      "id": "cpt3-q26",
      "chapter": "cpt3",
      "subject": "phlebotomy",
      "q": "Arm veins cannot be felt in a patient with diabetes and poor circulation. A coworker suggests an ankle draw. What should happen first?",
      "choices": [
        "Proceed at the ankle, since diabetes makes foot veins larger",
        "Use warming or approved vein visualization and escalate for authorization",
        "Probe repeatedly in the arm until a vein is found by chance",
        "Apply the tourniquet for five minutes to force the veins up"
      ],
      "answer": 1,
      "why": "Foot and ankle draws carry higher complication risk, especially with diabetes or poor circulation, and generally need clinician authorization. Warming, positioning, and trained use of visualization or ultrasound under policy come first.",
      "wrong": [
        "Diabetes raises foot complication risk rather than making it safer.",
        null,
        "Blind probing injures tissue, nerves, and veins.",
        "Prolonged tourniquet time causes hemoconcentration and pain."
      ]
    },
    {
      "id": "cpt3-q27",
      "chapter": "cpt3",
      "subject": "phlebotomy",
      "q": "A vein rolls, another feels cordlike, and the patient says pain is becoming intolerable. Which response respects both vein quality and tolerance?",
      "choices": [
        "Chase the rolling vein with the needle already under the skin",
        "Use the cordlike vein, because hard veins tolerate vacuum better",
        "Continue silently, since stopping would waste the ordered tubes",
        "Stop, reassess, anchor a suitable vein or hand off under policy"
      ],
      "answer": 3,
      "why": "Rolling veins need firm anchoring before insertion, cordlike sclerosed or thrombosed veins are avoided, and intolerable pain is a reason to stop and reassess rather than push on.",
      "wrong": [
        "Moving a buried needle to chase a vein injures tissue.",
        "Cordlike veins are sclerosed or thrombosed and unsuitable.",
        "Patient tolerance and consent outrank tube waste.",
        null
      ]
    },
    {
      "id": "cpt3-q28",
      "chapter": "cpt3",
      "subject": "phlebotomy",
      "q": "A 24-hour urine collection starts Tuesday at 7:00 a.m. Which instruction is correct?",
      "choices": [
        "Save the 7:00 a.m. Tuesday void and discard Wednesday's final void",
        "Collect only daytime voids and estimate the overnight volume later",
        "Discard Tuesday 7:00 a.m., save every void through Wednesday 7:00 a.m.",
        "Mix a random cup with a first-morning cup to equal a full day"
      ],
      "answer": 2,
      "why": "Timed urine starts by emptying and discarding the bladder contents, then saving every void for 24 hours including the final void at the end time. Storage and preservative follow the laboratory.",
      "wrong": [
        "That reverses the discard and final-void steps.",
        "Missing voids make total excretion inaccurate.",
        null,
        "Two spot specimens do not equal a timed collection."
      ]
    },
    {
      "id": "cpt3-q29",
      "chapter": "cpt3",
      "subject": "phlebotomy",
      "q": "A first-morning urinalysis dipstick shows specific gravity, pH, protein, glucose, ketones, blood, leukocyte esterase, and nitrite. What does specific gravity add?",
      "choices": [
        "How concentrated the urine is compared with water",
        "The exact bacterial species causing a urinary infection",
        "The patient's blood type from pigments in the urine",
        "A direct measure of liver enzymes excreted overnight"
      ],
      "answer": 0,
      "why": "Specific gravity reflects urine concentration. A first-morning specimen is usually concentrated; dipstick pads screen several analytes, while culture identifies organisms.",
      "wrong": [
        null,
        "Nitrite and leukocyte esterase screen, but culture identifies species.",
        "Urinalysis does not determine blood type.",
        "Dipsticks do not directly measure liver enzymes."
      ]
    },
    {
      "id": "cpt3-q30",
      "chapter": "cpt3",
      "subject": "phlebotomy",
      "q": "Which nonblood collection set is matched correctly?",
      "choices": [
        "Stool occult blood in urine preservative; sputum after lunch; semen chilled",
        "Sputum as saliva only; semen in a condom with spermicide; stool frozen always",
        "Stool in a clean dry container; deep morning sputum; semen per lab timing",
        "All three in one sterile cup if collected within the same hour"
      ],
      "answer": 2,
      "why": "Stool avoids urine and toilet water, sputum should be a deep cough specimen rather than saliva and is often best in the morning, and semen abstinence, container, temperature, and delivery time follow the performing laboratory.",
      "wrong": [
        "Preservatives and chilling are test specific, not interchangeable.",
        "Saliva and spermicide can invalidate sputum and semen testing.",
        null,
        "Specimens are never combined in one container."
      ]
    },
    {
      "id": "cpt4-q21",
      "chapter": "cpt4",
      "subject": "phlebotomy",
      "q": "An older adult has a small hand vein that collapses under full tube vacuum. Which setup gives the most control?",
      "choices": [
        "A 21 gauge straight needle and large evacuated tubes",
        "A winged set with a syringe, pulled gently",
        "A 25 gauge needle with the plunger pulled back hard",
        "A winged set with tubing pulled tight for stability"
      ],
      "answer": 1,
      "why": "A 23 gauge winged (butterfly) set suits a small hand vein and shows flashback, while a syringe lets you ease the vacuum. Transfer with a safety transfer device and let each tube fill by its own vacuum. Evacuated holders are efficient for sturdy veins.",
      "wrong": [
        "Full vacuum from large tubes is what is collapsing this vein.",
        null,
        "A very narrow lumen plus hard pulling raises shear and hemolysis risk.",
        "Tension on the tubing can dislodge the needle from a small vein."
      ]
    },
    {
      "id": "cpt4-q22",
      "chapter": "cpt4",
      "subject": "phlebotomy",
      "q": "Orders call for trace zinc, a type and screen, human leukocyte antigen typing, and urgent serum chemistry. Which tube set fits, checking each label?",
      "choices": [
        "Light blue, lavender, yellow SPS culture, gray fluoride",
        "Royal blue, red serum, green heparin, black citrate",
        "Royal blue, pink EDTA, yellow ACD, orange rapid serum",
        "Tan EDTA, pink EDTA, light blue citrate, gold gel"
      ],
      "answer": 2,
      "why": "Royal blue tubes are certified for trace elements (the label states whether they hold EDTA, ethylenediaminetetraacetic acid, or no additive), pink EDTA is the blood bank tube, yellow acid citrate dextrose (ACD) preserves cells for typing, and an orange rapid serum tube uses thrombin and gel to clot in about 5 minutes. Colors vary by manufacturer.",
      "wrong": [
        "Citrate and fluoride do not fit, and yellow SPS is a culture tube, not ACD.",
        "Heparin and the black sedimentation tube do not replace ACD or rapid serum.",
        null,
        "Tan is aimed at lead, and citrate will not preserve cells for typing."
      ]
    },
    {
      "id": "cpt4-q23",
      "chapter": "cpt4",
      "subject": "phlebotomy",
      "q": "On your tray you find a tube past its expiry date, a needle with a broken seal, and a gel tube with gel smeared up the wall. What do you do before the draw?",
      "choices": [
        "Replace all three and note the faulty stock",
        "Use the expired tube first while its vacuum lasts",
        "Reseal the needle package and inspect the tip closely",
        "Centrifuge the gel tube empty to settle it again"
      ],
      "answer": 0,
      "why": "Expired tubes can lose vacuum and additive performance, a broken seal means sterility is not assured, and displaced gel signals mishandling. Quarantine or report faulty supplies under facility quality control policy instead of testing them on a patient.",
      "wrong": [
        null,
        "Expiry is the limit of assured vacuum and additive performance, not a suggestion.",
        "A broken seal cannot be undone by looking at the needle.",
        "Spinning an empty tube does not restore a mishandled product to specification."
      ]
    },
    {
      "id": "cpt4-q24",
      "chapter": "cpt4",
      "subject": "phlebotomy",
      "q": "The median cubital vein is not usable. Your procedure allows a blood pressure cuff at 40 mmHg for under a minute. What is the sound sequence?",
      "choices": [
        "Go straight to the basilic, clean, puncture while wet",
        "Inflate the cuff to 120 mmHg to make veins stand out",
        "Palpate again after cleaning to confirm the exact spot",
        "Try cephalic before basilic, clean, let it dry"
      ],
      "answer": 3,
      "why": "Site order is median cubital, then cephalic, then basilic, because the basilic lies near the brachial artery and median nerve. A tourniquet 3 to 4 inches above the site, or a cuff at the pressure your policy states, stays on under a minute; cleanse with 70% alcohol, let it dry, and do not repalpate.",
      "wrong": [
        "The basilic is last for safety, and wet alcohol stings and can hemolyze blood.",
        "That pressure blocks arterial flow and is far above a venipuncture cuff setting.",
        "Touching the cleaned site recontaminates it; clean again if you must feel it.",
        null
      ]
    },
    {
      "id": "cpt4-q25",
      "chapter": "cpt4",
      "subject": "phlebotomy",
      "q": "Blood flashes into the tubing, you advance farther at a steep angle, flow stops, and a swelling rises. What most likely happened?",
      "choices": [
        "The tube vacuum was too strong for the additive",
        "The tourniquet was released a few seconds too early",
        "The needle transfixed the vein's back wall",
        "The bevel is facing up instead of down in the lumen"
      ],
      "answer": 2,
      "why": "Transfixion means the bevel passed through the far wall, so the lumen no longer sits in the vein and blood leaks into tissue. Anchor skin taut below the site, enter bevel up at 15 to 30 degrees, lower the angle after entry, and advance only slightly. A bevel partly out of the vein leaks the same way.",
      "wrong": [
        "Vacuum does not explain flow stopping right after advancing, with swelling.",
        "Early release slows flow but does not push blood into the tissue.",
        null,
        "Bevel up is correct technique, not the cause of the swelling."
      ]
    },
    {
      "id": "cpt4-q26",
      "chapter": "cpt4",
      "subject": "phlebotomy",
      "q": "You collected with a syringe and must fill citrate, serum, EDTA, and gray tubes. How do you transfer the blood?",
      "choices": [
        "EDTA first so cells are preserved before they clump",
        "That same order, by transfer device and tube vacuum",
        "Gray first because glucose falls fastest in the syringe",
        "Remove each stopper and squirt blood in quickly"
      ],
      "answer": 1,
      "why": "Syringe transfer follows the venous order of draw so additive carryover stays controlled: citrate, serum, then EDTA, then fluoride. A safety transfer device lets each tube draw its own volume; never push blood through a needle or pop stoppers off.",
      "wrong": [
        "EDTA first risks potassium and chelator carryover into chemistry and citrate.",
        null,
        "Fluoride and oxalate carryover would threaten every tube filled after it.",
        "Open stoppers and forced blood invite hemolysis, spills, and wrong volumes."
      ]
    },
    {
      "id": "cpt4-q27",
      "chapter": "cpt4",
      "subject": "phlebotomy",
      "q": "A citrate tube holds 0.3 mL of citrate and should draw 2.7 mL of blood, but only 1.8 mL entered. What is the ratio and the right move?",
      "choices": [
        "9 to 1; invert it 3 to 4 times and send it",
        "6 to 1; top it up from the serum tube you drew",
        "3 to 1; shake it hard to use up the extra citrate",
        "6 to 1; recollect a correctly filled tube"
      ],
      "answer": 3,
      "why": "1.8 divided by 0.3 is 6, not the required 9 to 1 blood to citrate ratio, so excess citrate can falsely prolong clotting times. Gentle inversions, 3 to 4 for citrate, mix additive but cannot fix a short fill. Never pour tubes together.",
      "wrong": [
        "The intended 2.7 mL gives 9 to 1; 1.8 mL does not.",
        "Pouring between tubes adds clot activator and destroys the coagulation specimen.",
        "The math is 6 to 1, and shaking hemolyzes blood without removing citrate.",
        null
      ]
    },
    {
      "id": "cpt4-q28",
      "chapter": "cpt4",
      "subject": "phlebotomy",
      "q": "Mid-draw a seated patient turns pale and sweaty and says the room is spinning. What comes first?",
      "choices": [
        "Stop, remove the needle, press, recline them safely",
        "Finish the last tube quickly before they faint",
        "Sit them upright and walk them to fresh air at once",
        "Leave to find a nurse while they hold the gauze"
      ],
      "answer": 0,
      "why": "These are syncope warning signs. Release the tourniquet, remove the needle, apply pressure, lower or recline the patient so they cannot fall, call for help, and stay with them. Label what was collected in their presence once they are safe, check the site before bandaging, and document the event.",
      "wrong": [
        null,
        "Continuing risks a fall, a torn vein, and a needle injury.",
        "Standing a fainting patient invites collapse and head injury.",
        "A patient about to faint must not be left alone in a chair."
      ]
    },
    {
      "id": "cpt4-q29",
      "chapter": "cpt4",
      "subject": "phlebotomy",
      "q": "For capillary EDTA and serum microtubes on an adult with cold hands, which technique is right?",
      "choices": [
        "Use the thumb tip, where the pulse gives faster flow",
        "Warm the hand, use the ring finger pad off center",
        "Squeeze hard and scrape the microtube along the skin",
        "Fill serum first while flow is strongest, EDTA last"
      ],
      "answer": 1,
      "why": "Warm the site, puncture the fleshy pad of the middle or ring finger slightly off center and across the fingerprint, wipe away the first drop, and fill EDTA before serum without hard squeezing. Infants are punctured on the medial or lateral plantar heel instead.",
      "wrong": [
        "The thumb has a pulse and the tip tissue is thin; both are avoided.",
        null,
        "Hard squeezing adds tissue fluid and hemolysis, and scraping clots the sample.",
        "Capillary order puts EDTA early, before platelets clump at the puncture."
      ]
    },
    {
      "id": "cpt4-q30",
      "chapter": "cpt4",
      "subject": "phlebotomy",
      "q": "An infant capillary blood gas is ordered and the baby cries hard through collection. Which handling is best?",
      "choices": [
        "Skip warming so the gas stays at room temperature",
        "Leave a small air bubble to keep blood from clotting",
        "Wait an hour for the baby to settle before sending it",
        "Warmed heel, no air bubbles, note the crying, send fast"
      ],
      "answer": 3,
      "why": "Warm the heel with an infant warmer, no more than about 42 degrees Celsius for a few minutes, fill the heparinized capillary without air bubbles, cap and mix gently, and deliver at once. Crying and struggling can lower carbon dioxide, so document it with the site and time on the label.",
      "wrong": [
        "Warming arterializes the capillary bed; a cold heel gives a poorer gas.",
        "Air in the capillary changes gas values; heparin, not air, prevents clotting.",
        "Cells keep using oxygen and making carbon dioxide while the specimen sits.",
        null
      ]
    },
    {
      "id": "cpt5-q17",
      "chapter": "cpt5",
      "subject": "phlebotomy",
      "q": "A smear from blood with a very high hematocrit keeps coming out short and thick. What adjustment helps?",
      "choices": [
        "Lower the spreader angle and use a smaller drop",
        "Raise the spreader to 60 degrees and push slower",
        "Add a second drop on top to lengthen the film",
        "Warm the slide so the blood flows to the edges"
      ],
      "answer": 0,
      "why": "Thick, viscous blood needs a shallower spreader angle, toward 25 to 30 degrees instead of 45, to make a longer film with a readable feathered edge. Anemic blood is the opposite and takes a steeper angle. Air-dry and label the slide.",
      "wrong": [
        null,
        "A steeper, slower spread makes a high hematocrit film even shorter and thicker.",
        "Layering blood makes uneven thickness and cell artifacts.",
        "Heat distorts cells, and blood at the slide edges is unreadable."
      ]
    },
    {
      "id": "cpt5-q18",
      "chapter": "cpt5",
      "subject": "phlebotomy",
      "q": "Two adult blood culture sets are ordered, each bottle marked for 10 mL, drawn with a winged set. What total and bottle order are right?",
      "choices": [
        "20 mL in all; anaerobic bottle before aerobic",
        "40 mL in all, but all of it from one venipuncture",
        "40 mL in all; aerobic bottle before anaerobic",
        "80 mL in all; overfill each bottle to its shoulder"
      ],
      "answer": 2,
      "why": "Two sets of one aerobic and one anaerobic bottle at 10 mL each is 40 mL, inside the usual 40 to 60 mL for an episode. With a winged set the aerobic bottle goes first so tubing air does not enter the anaerobic bottle. Follow your bottle marks and policy.",
      "wrong": [
        "That halves the volume, and tubing air would reach the anaerobic bottle first.",
        "Sets come from separately prepared sites so contaminants can be recognized.",
        null,
        "Overfilling upsets the blood to broth ratio the system was validated for."
      ]
    },
    {
      "id": "cpt5-q19",
      "chapter": "cpt5",
      "subject": "phlebotomy",
      "q": "You are assisting a coworker with blood cultures before antibiotics. Which help protects the specimen?",
      "choices": [
        "Palpate the cleaned vein once more to guide them",
        "Wipe bottle tops with iodine and puncture them wet",
        "Draw the chemistry tubes first while bottles are readied",
        "Disinfect bottle tops, hand bottles without touching septums"
      ],
      "answer": 3,
      "why": "Scrub the skin with the approved antiseptic and let it dry, disinfect bottle septums with alcohol and let them dry, and never repalpate. An assistant stages bottles and labels without touching sterile surfaces. Collect before antibiotics when possible, without delaying urgent treatment.",
      "wrong": [
        "Repalpation after antisepsis is a classic contamination route.",
        "Iodine can damage septums, and wet antiseptic should not be carried into broth.",
        "Cultures go first, before nonsterile stoppers and additives.",
        null
      ]
    },
    {
      "id": "cpt5-q20",
      "chapter": "cpt5",
      "subject": "phlebotomy",
      "q": "A newborn is 30 hours old and due for dried blood spot screening. Which statement fits the program?",
      "choices": [
        "It must wait until one week so feeding is well established at home",
        "It screens metabolic, endocrine, and hemoglobin conditions",
        "It diagnoses every genetic condition in one card",
        "A transfusion yesterday makes the card more accurate"
      ],
      "answer": 1,
      "why": "Blood spot screening is usually collected at 24 to 48 hours and covers conditions such as phenylketonuria, congenital hypothyroidism, sickle cell disease, and cystic fibrosis, with panels set by each state. Babies screened early, transfused, or on parenteral nutrition may need repeat testing.",
      "wrong": [
        "Waiting a week delays treatment for conditions that harm in the first days.",
        null,
        "It is a screen for a state panel, and positives need diagnostic follow up.",
        "Donor blood can mask the baby's own results and often means retesting."
      ]
    },
    {
      "id": "cpt5-q21",
      "chapter": "cpt5",
      "subject": "phlebotomy",
      "q": "Your state card must dry flat at least 3 hours. Which card is acceptable to send?",
      "choices": [
        "Single drops soaked through, dried flat, untouched",
        "Circles topped up after drying to look complete",
        "A card dried quickly under a warm lamp on the bench for an hour",
        "Spots with pale rings where serum spread outward"
      ],
      "answer": 0,
      "why": "Clots, layered or smeared blood, incomplete saturation, serum rings, contaminated or damaged filter paper, and heat drying all cause rejection. One free-flowing drop per circle, soaked through to the back, air-dried flat away from heat and sunlight, is the goal.",
      "wrong": [
        null,
        "Layering dried blood changes the concentration in every punched spot.",
        "Heat can degrade analytes; cards air-dry flat for the stated time.",
        "Serum separation means squeezing or slow flow, and the spot is uneven."
      ]
    },
    {
      "id": "cpt5-q22",
      "chapter": "cpt5",
      "subject": "phlebotomy",
      "q": "A patient wants to bank their own blood before surgery and their hemoglobin is 11.4 g/dL. Which facts apply?",
      "choices": [
        "Directed donation, no order needed, extras go to general stock",
        "Refused outright because donors must reach 13.0 g/dL",
        "Autologous, physician order, unused blood is discarded",
        "Collected the morning of surgery to keep it fresh"
      ],
      "answer": 2,
      "why": "Autologous donation needs a signed physician order; the Red Cross accepts hemoglobin of at least 11.0 g/dL and weight of at least 110 pounds, with no age limit. Units not used for that patient are discarded, never given to someone else. Criteria vary by collector.",
      "wrong": [
        "Blood for yourself is autologous, and unused units cannot enter general stock.",
        "That floor is for allogeneic male donors; autologous limits are lower.",
        null,
        "Collections are scheduled ahead, often finished at least days before surgery."
      ]
    },
    {
      "id": "cpt5-q23",
      "chapter": "cpt5",
      "subject": "phlebotomy",
      "q": "Which pairing of procedure and purpose is correct?",
      "choices": [
        "Therapeutic phlebotomy for anemia; apheresis keeps everything",
        "Therapeutic phlebotomy for iron overload; apheresis keeps platelets",
        "Apheresis for iron overload; therapeutic draws return red cells",
        "Both are routine donations a phlebotomist can order alone"
      ],
      "answer": 1,
      "why": "Therapeutic phlebotomy removes ordered volumes of blood for conditions such as hemochromatosis and polycythemia vera. Apheresis separates one component, such as platelets, and returns most red cells and plasma, which is why platelet donors can return far sooner than whole blood donors.",
      "wrong": [
        "Removing blood worsens anemia, and apheresis returns most components.",
        null,
        "That swaps the two; therapeutic phlebotomy removes the red cells for good.",
        "Therapeutic removal needs a provider order with volume and limits."
      ]
    },
    {
      "id": "cpt5-q24",
      "chapter": "cpt5",
      "subject": "phlebotomy",
      "q": "A 10 kg child, blood volume estimated at 80 mL/kg, has a policy limit of 5% in 24 hours. 32 mL was already drawn today. How much room is left?",
      "choices": [
        "40 mL, because each draw gets its own limit",
        "80 mL, because 5% of 800 mL is 80 mL",
        "18 mL, because microtubes do not count toward limits",
        "8 mL, so the team must prioritize tests"
      ],
      "answer": 3,
      "why": "10 times 80 is 800 mL total blood volume, 5% is 40 mL, and 40 minus 32 leaves 8 mL. Limits near 1 to 5% in 24 hours and 10% over 8 weeks guard against iatrogenic anemia; your facility table and the child's condition govern.",
      "wrong": [
        "The limit covers the whole 24 hours, including the 32 mL already taken.",
        "5% of 800 is 40 mL, not 80.",
        "Every milliliter removed counts, whatever tube it left in.",
        null
      ]
    },
    {
      "id": "cpt5-q25",
      "chapter": "cpt5",
      "subject": "phlebotomy",
      "q": "A 75 g oral glucose tolerance test protocol times from the start of the drink. Fasting blood is drawn, the drink starts at 8:05, and finishes at 8:10. When is the 2 hour draw?",
      "choices": [
        "10:10, because timing always starts at the last sip",
        "9:05, because the fasting draw counts as hour one",
        "10:05, with drink and draw times recorded",
        "Whenever the patient feels the drink has worn off"
      ],
      "answer": 2,
      "why": "When the protocol times from the start of the glucose drink, 8:05 plus 2 hours is 10:05. Record fasting status, drink start and finish, and any vomiting or illness, because protocols differ and the laboratory procedure wins.",
      "wrong": [
        "This protocol states the start of the drink; always is the trap.",
        "The fasting specimen is time zero, before any glucose is given.",
        null,
        "Tolerance testing is timed to the clock, not to symptoms."
      ]
    },
    {
      "id": "cpt5-q26",
      "chapter": "cpt5",
      "subject": "phlebotomy",
      "q": "A 2 hour postprandial glucose is ordered. Breakfast begins at 12:10 in the cafeteria and ends at 12:40. What do you arrange?",
      "choices": [
        "Draw at 2:10, timed from the start of the meal",
        "Draw at 2:40, timed from the last bite of breakfast",
        "Draw at 1:10, since postprandial always means one hour",
        "Skip it, because glucose can only be drawn fasting"
      ],
      "answer": 0,
      "why": "Postprandial timing is generally measured from the beginning of the meal, so 12:10 plus 2 hours is 2:10. Record the meal start and follow your laboratory procedure; a meal test is not the same as a 75 g tolerance test.",
      "wrong": [
        null,
        "Timing from the end of a long meal misses the standard window.",
        "This order says 2 hour; the order and procedure set the interval.",
        "Postprandial glucose is a standard timed test after eating."
      ]
    },
    {
      "id": "cpt5-q27",
      "chapter": "cpt5",
      "subject": "phlebotomy",
      "q": "A 24 hour urine starts Tuesday at 7:00 after the first void is discarded. The patient flushes one void Wednesday at 3:00 a.m. What now?",
      "choices": [
        "Add an estimated 300 mL of water to replace the void",
        "Extend collection to Thursday to average it out",
        "Discard the final void too, so both ends match",
        "The collection is incomplete; restart it per policy"
      ],
      "answer": 3,
      "why": "A timed urine must hold every void in the window, ending with the 7:00 Wednesday void added, kept refrigerated, with start, finish, and total volume recorded. One missed void makes excretion results falsely low, so it is restarted, not estimated.",
      "wrong": [
        "Water dilutes analytes and invents volume the kidneys never made.",
        "A longer, still incomplete collection is not a 24 hour specimen.",
        "The final void belongs in the container; matching errors fixes nothing.",
        null
      ]
    },
    {
      "id": "cpt5-q28",
      "chapter": "cpt5",
      "subject": "phlebotomy",
      "q": "In a federal urine drug collection, the cup reads 86 degrees Fahrenheit within 4 minutes. What does the collector do?",
      "choices": [
        "Warm the cup in your hands until it reads 90 degrees",
        "Remark it and follow the observed recollection procedure",
        "Accept it, because room temperature urine is expected",
        "Pour it out and tell the donor to return next week"
      ],
      "answer": 1,
      "why": "Federal custody forms ask whether urine temperature, read within 4 minutes, is 90 to 100 degrees Fahrenheit. Out of range means documenting the remark and following the program procedure, usually an observed second collection, with seals initialed by the donor. Never quietly accept or discard it.",
      "wrong": [
        "Altering the specimen temperature falsifies a legal collection.",
        null,
        "Fresh urine should read near body temperature, not room temperature.",
        "The specimen and the event are documented under chain of custody rules."
      ]
    },
    {
      "id": "cpt5-q29",
      "chapter": "cpt5",
      "subject": "phlebotomy",
      "q": "Orders include sputum culture, a buccal swab, and a throat swab. Which set of instructions is right?",
      "choices": [
        "Spit saliva for sputum, swab the tongue, swab the cheeks",
        "Deep cough sputum, buccal after lunch, throat after antibiotics",
        "Deep cough sputum, inner cheek buccal, tonsils for throat",
        "Sputum at bedtime, buccal on the gums, throat on the uvula"
      ],
      "answer": 2,
      "why": "Sputum is coughed deeply from the lungs, ideally first thing in the morning, not saliva from the mouth. A buccal swab rubs the inner cheek under kit rules about eating and brushing, and a throat swab rubs both tonsillar areas and the posterior pharynx while avoiding tongue, teeth, and gums.",
      "wrong": [
        "Saliva and tongue flora are exactly what these specimens must avoid.",
        "Food and antibiotics before collection can ruin buccal and culture results.",
        null,
        "Morning sputum is richest, and gums and uvula are the wrong surfaces."
      ]
    },
    {
      "id": "cpt5-q30",
      "chapter": "cpt5",
      "subject": "phlebotomy",
      "q": "A patient takes home a stool kit and a semen analysis cup. Which instructions pair correctly?",
      "choices": [
        "Stool clear of urine and toilet water; semen in within an hour",
        "Stool scooped from toilet water; semen refrigerated overnight",
        "Stool with urine is fine; semen in a regular condom is fine",
        "Both can wait a week if the cups are sealed tightly"
      ],
      "answer": 0,
      "why": "Stool is caught in a clean dry container without urine, toilet water, or paper, following kit rules for occult blood or culture. Semen analysis usually follows 2 to 7 days of abstinence, the whole ejaculate in the lab container without lubricant, kept near body temperature and delivered within about an hour.",
      "wrong": [
        null,
        "Toilet water contaminates stool, and cold delay kills sperm motility.",
        "Urine interferes with stool tests, and condom powders harm sperm.",
        "Bacteria, blood, and sperm all change with time; kits state real limits."
      ]
    },
    {
      "id": "cpt6-q18",
      "chapter": "cpt6",
      "subject": "phlebotomy",
      "q": "A lab defines turnaround time as receipt to verified result. A tube was collected at 08:40, received at 09:12, and verified at 10:03 against a 60-minute target. What is reported?",
      "choices": [
        "83 minutes, so the target was missed by 23",
        "51 minutes, so the target was met by 9",
        "32 minutes, so the target was met by 28",
        "71 minutes, so the target was missed by 11"
      ],
      "answer": 1,
      "why": "From receipt at 09:12 to verification at 10:03 is 51 minutes. Other labs may define the start and end points differently, so use the stated policy.",
      "wrong": [
        "Eighty-three minutes starts at collection, not at the receipt time this lab uses.",
        null,
        "Thirty-two minutes is only collection to receipt, before testing and verification.",
        "The receipt-to-verified interval is 51 minutes, not 71 minutes."
      ]
    },
    {
      "id": "cpt6-q19",
      "chapter": "cpt6",
      "subject": "phlebotomy",
      "q": "Following a validated procedure, you mix 0.25 mL of a labeled serum aliquot with 0.75 mL of diluent. The diluted specimen reads 40 units. What are the dilution and corrected result?",
      "choices": [
        "1:3 dilution and a corrected result of 120",
        "1:5 dilution and a corrected result of 200",
        "1:4 dilution, corrected result of 160",
        "3:4 dilution and a corrected result of 53"
      ],
      "answer": 2,
      "why": "The total volume is 1.00 mL, so 0.25 mL in 1.00 mL is a 1:4 dilution. Multiply the reading by 4 to get 160, when the procedure allows this correction.",
      "wrong": [
        "That compares specimen with diluent only and forgets specimen in the total volume.",
        "A 1:5 dilution would need 0.25 mL brought to 1.25 mL total.",
        null,
        "Three quarters is the diluent fraction, not the specimen dilution factor."
      ]
    },
    {
      "id": "cpt6-q20",
      "chapter": "cpt6",
      "subject": "phlebotomy",
      "q": "A centrifuge tube broke. The run was stopped, the lid stayed closed for the spill wait, and decontamination is finished. What must happen next?",
      "choices": [
        "Hold affected tubes and clear it per policy",
        "Rinse every intact label and rerun the whole load at once",
        "Resume routine runs as soon as the bowl looks dry inside",
        "Relabel the intact tubes from memory and release them all"
      ],
      "answer": 0,
      "why": "The immediate spill response is not the finish. Potentially affected specimens stay held until the laboratory decides what is still valid, identity is verified rather than guessed, and the centrifuge is inspected and cleared for use under policy, with the incident documented.",
      "wrong": [
        null,
        "Rinsing can destroy labels, and a rerun does not prove a contaminated or damaged specimen is still valid.",
        "Looking dry is not clearance; the rotor and buckets still need the inspection and release policy requires.",
        "Identity is never rebuilt from memory after a spill; unverifiable tubes are recollected."
      ]
    },
    {
      "id": "cpt6-q21",
      "chapter": "cpt6",
      "subject": "phlebotomy",
      "q": "One tray holds ammonia, lactate, bilirubin, and cold agglutinin specimens. Which handling plan fits all four?",
      "choices": [
        "Warm the ammonia and lactate, ice the agglutinin, expose bilirubin",
        "Ice all four tubes together and wrap the whole tray in foil",
        "Keep all four at room temperature until the routine batch runs",
        "Ice ammonia/lactate, shield bilirubin, agglutinin at 37 C"
      ],
      "answer": 3,
      "why": "Ammonia and lactate are commonly chilled and processed promptly, bilirubin is protected from light, and a cold agglutinin specimen stays at 37 C until serum separation. The test directory controls details.",
      "wrong": [
        "That reverses the temperature needs and lets light degrade bilirubin.",
        "Cooling a cold agglutinin specimen before separation can remove the antibody being measured.",
        "Room temperature delay can change ammonia and lactate and exposes bilirubin.",
        null
      ]
    },
    {
      "id": "cpt6-q22",
      "chapter": "cpt6",
      "subject": "phlebotomy",
      "q": "You are sending a liquid plasma aliquot to a reference laboratory. Which package is built correctly?",
      "choices": [
        "Tube in a paper envelope, requisition taped over the cap",
        "Tube loose in a rigid box, absorbent pad outside the box",
        "Leakproof tube and secondary, absorbent, rigid outer",
        "Leakproof tube inside the requisition, then a padded mailer"
      ],
      "answer": 2,
      "why": "Liquid specimens use a leakproof primary container, absorbent material, a leakproof secondary container, and rigid outer packaging. Paperwork and required marks go where shipping rules and the reference lab direct.",
      "wrong": [
        "Paper and tape do not contain a leak or protect the tube from crushing.",
        "A loose tube can break, and absorbent outside the box cannot contain a leak.",
        null,
        "A requisition is not leakproof secondary packaging, and a mailer is not rigid."
      ]
    },
    {
      "id": "cpt6-q23",
      "chapter": "cpt6",
      "subject": "phlebotomy",
      "q": "During accessioning, a tube label and requisition share a name but show different birth dates. Your gloves are soiled. What should you do?",
      "choices": [
        "Hold testing, change gloves, clean hands, and resolve identity",
        "Accession the name now and correct the birth date after testing",
        "Copy the requisition birth date onto a fresh tube label at once",
        "Use the room number to decide which birth date must be correct"
      ],
      "answer": 0,
      "why": "A mismatch stops accessioning and testing until identity is resolved with the collector or care team under policy. Remove soiled gloves and perform hand hygiene before clean work.",
      "wrong": [
        null,
        "Testing first can attach a result to the wrong patient.",
        "Relabeling by assumption hides the mismatch instead of proving identity.",
        "A room number is not a patient identifier and can change."
      ]
    },
    {
      "id": "cpt6-q24",
      "chapter": "cpt6",
      "subject": "phlebotomy",
      "q": "Breakfast starts at 07:35 and ends at 07:55. An infusion ends at 11:10, its peak is ordered 30 minutes later, and the next dose is at 17:00. Which schedule is right?",
      "choices": [
        "Postprandial 09:55, peak 11:10, trough just after 17:00",
        "Postprandial 09:35, peak 11:10, trough just before 17:00 dose",
        "Postprandial 09:55, peak 11:40, trough just after 17:00",
        "Postprandial 09:35, peak 11:40, trough just before 17:00"
      ],
      "answer": 3,
      "why": "A 2-hour postprandial time is counted from the beginning of the meal, the ordered peak is 30 minutes after the infusion ends, and a trough is drawn just before the next dose. Drug timing still follows the specific order.",
      "wrong": [
        "That counts the meal from its end, skips the peak interval, and draws the trough late.",
        "The meal and trough times fit, but 11:10 is the infusion end, not 30 minutes later.",
        "The peak fits, but the meal is counted from its end and the trough is late.",
        null
      ]
    },
    {
      "id": "cpt6-q25",
      "chapter": "cpt6",
      "subject": "phlebotomy",
      "q": "An unpreserved urine culture will be delayed, blood culture bottles are ready, and a capped routine tube is approved for the pneumatic system. Which plan is best?",
      "choices": [
        "Refrigerate all three, then tube them together in one carrier",
        "Refrigerate urine, cultures room temperature promptly, tube routine",
        "Leave urine warm, refrigerate cultures, and hand carry routine",
        "Freeze the urine, tube the bottles loose, and chill the routine"
      ],
      "answer": 1,
      "why": "Delayed unpreserved urine is refrigerated or placed in preservative, blood cultures stay at room temperature and go promptly, and only validated, capped specimens in leakproof carriers use a pneumatic tube.",
      "wrong": [
        "Blood culture bottles should not be refrigerated, and unlike specimens may not travel together.",
        null,
        "Warm urine lets bacteria multiply, while cold can harm blood culture recovery.",
        "Freezing urine and sending bottles loose can ruin specimens and create a leak risk."
      ]
    },
    {
      "id": "cpt6-q26",
      "chapter": "cpt6",
      "subject": "phlebotomy",
      "q": "Which set needs chain-of-custody seals and transfer signatures because each was ordered for a legal or workplace purpose?",
      "choices": [
        "Forensic blood, workplace urine, legal neonatal meconium",
        "Routine bilirubin, fasting glucose, and a newborn blood spot",
        "Blood cultures, a lipid panel, and an inpatient urine culture",
        "A blood count, type and screen, and a timed antibiotic level"
      ],
      "answer": 0,
      "why": "The purpose and order decide custody needs. Forensic, workplace drug, and legally ordered neonatal specimens need tamper-evident seals and a documented record of every transfer.",
      "wrong": [
        null,
        "These routine clinical tests need careful identification, not legal custody by default.",
        "These are clinical specimens unless a legal order adds custody requirements.",
        "Timing and transfusion checks matter here, but they are not custody by default."
      ]
    },
    {
      "id": "cpt6-q27",
      "chapter": "cpt6",
      "subject": "phlebotomy",
      "q": "A barcode will not scan, an RFID tote reads a nearby tube, and a coworker offers their LIS password. What is the right move?",
      "choices": [
        "Accept the RFID read and finish under the coworker login",
        "Type the room number into the EMR and skip the LIS check",
        "Print a new barcode from the nearest order on the screen",
        "Use your login and verify two identifiers before work"
      ],
      "answer": 3,
      "why": "Barcodes and radio-frequency identification support, but never replace, patient identification. Use only your own credentials and resolve the unreadable label under policy.",
      "wrong": [
        "A nearby tube may be another patient's, and shared passwords destroy accountability.",
        "A room number is not an identifier, and the record still needs the right specimen.",
        "The nearest order is a guess and can mislabel the specimen.",
        null
      ]
    },
    {
      "id": "cpt6-q28",
      "chapter": "cpt6",
      "subject": "phlebotomy",
      "q": "A point-of-care meter gets a new strip lot, but the lot code on screen is old and no quality control is logged. A patient is waiting. What comes first?",
      "choices": [
        "Test the patient now and enter the new lot code afterward",
        "Match the lot, check expiry, and pass required quality control",
        "Run the patient twice and average the two meter readings",
        "Use strips from an open vial because they worked last week"
      ],
      "answer": 1,
      "why": "Follow the manufacturer instructions: correct lot coding, in-date and properly stored strips, and required quality control that passes before patient testing.",
      "wrong": [
        "A result made with the wrong lot setup cannot be fixed by paperwork later.",
        null,
        "Repeating an unchecked system can repeat the same error twice.",
        "Past performance does not prove today's strips, storage, or meter are acceptable."
      ]
    },
    {
      "id": "cpt6-q29",
      "chapter": "cpt6",
      "subject": "phlebotomy",
      "q": "You phone a critical potassium of 6.8, and the receiver reads back 5.8. What completes the notification safely?",
      "choices": [
        "Accept it because the patient name and test were correct",
        "Send a routine message and close the critical value task",
        "Correct it, get an accurate read-back, and document details",
        "Ask the receiver to initial the chart at the end of shift"
      ],
      "answer": 2,
      "why": "The value must be corrected and read back accurately. Document the result, receiver, caller, and date and time, plus any failed attempts or escalation required by policy.",
      "wrong": [
        "The wrong number can change treatment even when the patient is right.",
        "A routine message does not replace direct, confirmed critical notification.",
        null,
        "A later initial does not prove the correct value was understood in time."
      ]
    },
    {
      "id": "cpt6-q30",
      "chapter": "cpt6",
      "subject": "phlebotomy",
      "q": "A blood count tube is clotted, potassium serum is grossly hemolyzed, one test is QNS, and another arrived in the wrong tube. What is the sound response?",
      "choices": [
        "Remove the clot, dilute the short tube, and pour off the rest",
        "Spin everything longer so the analyzer can accept each tube",
        "Combine leftover specimens until every test has enough volume",
        "Reject or recollect each affected test by lab policy"
      ],
      "answer": 3,
      "why": "Clots, gross hemolysis for potassium, quantity not sufficient, and a wrong additive can each invalidate a test. Document the reason and arrange recollection; acceptable limits are test and policy specific.",
      "wrong": [
        "Removing clots, unapproved dilution, and pouring between additives create false results.",
        "Longer centrifugation cannot undo clotting, hemolysis, low volume, or wrong additive.",
        "Combining specimens can mix additives, patients, or collection times.",
        null
      ]
    },
    {
      "id": "cpt7-q09",
      "chapter": "cpt7",
      "subject": "phlebotomy",
      "q": "The tourniquet has been on for nearly a minute, the arm is cold, and no vein is palpable. What is the safest reset?",
      "choices": [
        "Keep it tight, have the patient pump the fist, and palpate for another minute",
        "Release it, warm and lower the arm, then palpate both arms before choosing",
        "Tighten it, choose the deepest basilic area, and probe gently after entry there",
        "Leave it on under a warm pack, then use the first vein that becomes visible"
      ],
      "answer": 1,
      "why": "A tourniquet is limited to about one minute. Release it, use warmth and gravity, and select by feel rather than probing or fist pumping.",
      "wrong": [
        "Prolonged stasis and fist pumping can distort results, especially potassium.",
        null,
        "The basilic area is near artery and nerve, and blind probing risks injury.",
        "Heat does not make prolonged tourniquet time safe, and visibility is not enough."
      ]
    },
    {
      "id": "cpt7-q10",
      "chapter": "cpt7",
      "subject": "phlebotomy",
      "q": "After a near-faint the needle is out and the patient, reclined, feels better in two minutes and wants to stand and drive home now. What is safest?",
      "choices": [
        "Let them stand quickly and drive home if the gauze stays dry",
        "Finish the remaining tubes with them standing at the counter",
        "Send them to the waiting room alone until the room stops moving",
        "Keep them reclined, observed, and cleared before standing"
      ],
      "answer": 3,
      "why": "Syncope symptoms can return when a patient stands too soon. Keep them reclined and observed, notify the clinician under facility policy, raise them gradually only when cleared, and document the event; driving waits for that clearance, and any redraw is a separate decision.",
      "wrong": [
        "A dry gauze says nothing about fall risk, and driving minutes after a near-faint is unsafe.",
        "Standing for more tubes invites a second, harder fall; the draw does not resume this way.",
        "Alone and upright is exactly how a recurrence becomes an injury. They stay observed.",
        null
      ]
    },
    {
      "id": "cpt7-q11",
      "chapter": "cpt7",
      "subject": "phlebotomy",
      "q": "A patient taking an anticoagulant develops a rapidly expanding swelling while a citrate tube is half full. What should you do?",
      "choices": [
        "Stop the draw, hold firm pressure with the arm straight, reassess, and report it",
        "Bend the elbow tightly over gauze, add ice, and finish the tube from that same site at once",
        "Advance the needle slightly to reenter the vein, then slow the tube filling",
        "Release the tourniquet, keep drawing into a smaller tube, and watch the area"
      ],
      "answer": 0,
      "why": "An expanding hematoma ends that attempt. Direct pressure with a straight arm, reassessment, and reporting matter more; an underfilled citrate tube also has the wrong ratio.",
      "wrong": [
        null,
        "Bending the elbow can let blood collect in tissue, and the site should not be reused.",
        "Advancing through a hematoma can enlarge the injury and gives a poor specimen.",
        "Continuing the draw can expand the hematoma, especially with anticoagulation."
      ]
    },
    {
      "id": "cpt7-q12",
      "chapter": "cpt7",
      "subject": "phlebotomy",
      "q": "After you remove the needle for electric pain, tingling into the fingers persists. What is the best next plan?",
      "choices": [
        "Try the same arm lower down once the tingling feels a little less intense",
        "Reassure the patient it always resolves, finish the labels, and discharge them today",
        "Notify the clinician, document the symptoms, avoid that arm, and arrange follow up",
        "Apply a tourniquet again to see whether pressure changes the tingling pattern"
      ],
      "answer": 2,
      "why": "Persistent tingling may indicate nerve contact or injury. It needs clinical notification, clear documentation, and follow up, not another attempt in that arm.",
      "wrong": [
        "Another stick in the affected arm could worsen symptoms and confuse assessment.",
        "Nerve symptoms do not always resolve immediately and should not be dismissed.",
        null,
        "Reapplying pressure is not a phlebotomy test for nerve injury."
      ]
    },
    {
      "id": "cpt7-q13",
      "chapter": "cpt7",
      "subject": "phlebotomy",
      "q": "Bright red blood pulses rapidly into the first tube and a swelling begins. The patient takes a blood thinner. What fits?",
      "choices": [
        "Loosen the tourniquet, redirect the needle, and continue if the flow darkens",
        "Finish all remaining tubes quickly, then use ordinary pressure for just one minute total",
        "Remove the tube, bend the arm, and send the specimen as a routine venous draw",
        "Remove the needle, hold prolonged firm pressure, assess the site, and notify the team"
      ],
      "answer": 3,
      "why": "Pulsing bright red blood suggests arterial puncture. Stop, apply prolonged firm pressure until bleeding is controlled per policy, reassess, and notify the team.",
      "wrong": [
        "Redirecting an arterial puncture can enlarge the injury.",
        "More tubes and brief pressure risk a large hematoma, especially with a blood thinner.",
        "Bending the arm is poor pressure, and the specimen must not be misrepresented.",
        null
      ]
    },
    {
      "id": "cpt7-q14",
      "chapter": "cpt7",
      "subject": "phlebotomy",
      "q": "A fresh tube has vacuum, there is no swelling, and still no blood flows after entry. What is the limited safe response?",
      "choices": [
        "Sweep the needle side to side under the skin until a clear flash of blood appears",
        "Make one small trained depth or bevel adjustment, then stop if no flow returns",
        "Push steadily deeper toward the pulse, then withdraw slowly with a large tube attached",
        "Retighten the tourniquet and ask for repeated fist pumping to force the blood flow"
      ],
      "answer": 1,
      "why": "After equipment checks, only a small adjustment within training is reasonable. If flow does not return, stop and reassess rather than probing.",
      "wrong": [
        "Side to side probing risks nerves, arteries, and hematoma.",
        null,
        "Going deeper toward a pulse is dangerous, and more vacuum does not fix placement.",
        "Fist pumping and prolonged stasis distort results and do not safely locate a vein."
      ]
    },
    {
      "id": "cpt7-q15",
      "chapter": "cpt7",
      "subject": "phlebotomy",
      "q": "A fragile hand vein gives a brief flow, then collapses under a large evacuated tube. What is the best retry plan?",
      "choices": [
        "Use a tighter tourniquet and the same large tube so vacuum overcomes the collapse",
        "Ask the patient to pump the fist hard while you squeeze above the puncture",
        "Stop, then use a smaller volume or gentle syringe draw at another suitable vein",
        "Shake the partly filled tube to mix it, then top it up from a second puncture"
      ],
      "answer": 2,
      "why": "Excess vacuum can collapse a fragile vein. A smaller volume system or gentle syringe technique at a suitable new site protects vein and specimen.",
      "wrong": [
        "More pressure and vacuum make collapse and injury more likely.",
        "Pumping and squeezing can hemolyze blood and distort potassium.",
        null,
        "Shaking causes hemolysis, and combining punctures in one tube is not acceptable practice."
      ]
    },
    {
      "id": "cpt7-q16",
      "chapter": "cpt7",
      "subject": "phlebotomy",
      "q": "Dextrose is infusing in the left arm, the right arm is in a cast, and a vein below the infusion is available. What should happen?",
      "choices": [
        "Ask the nurse to pause it per policy, draw below the site, and document the fluid",
        "Turn the pump off yourself, draw above the site, and restart it when finished",
        "Leave it running, draw above the site, and discard the first tube as a rinse",
        "Collect from the infusion tubing, then note that the cast left no other choice today"
      ],
      "answer": 0,
      "why": "The opposite arm is preferred. If the infusion arm is unavoidable, nursing manages the infusion, collection is generally below the site after the policy wait, and the fluid and site are documented.",
      "wrong": [
        null,
        "Phlebotomists do not independently adjust infusion pumps, and above the site risks contamination.",
        "Running dextrose can dilute blood and falsely raise glucose despite a discard.",
        "Tubing blood is contaminated by infusate and is outside routine phlebotomy scope."
      ]
    },
    {
      "id": "cpt7-q17",
      "chapter": "cpt7",
      "subject": "phlebotomy",
      "q": "One arm has a dialysis fistula and the other is on the side of a mastectomy with lymph node removal. Veins look easy in both. What now?",
      "choices": [
        "Use a hand vein on the fistula side because it is below the dialysis access",
        "Use the mastectomy side because surgery was years ago and the vein is large",
        "Escalate to the provider and dialysis team for an approved collection plan",
        "Choose a foot vein on your own because both arms have a reason to avoid them"
      ],
      "answer": 2,
      "why": "Neither protected arm should be chosen unilaterally. The provider, dialysis team, and facility policy decide whether an exception or another access plan is appropriate.",
      "wrong": [
        "The whole fistula arm is protected unless the dialysis team directs otherwise.",
        "Time since surgery does not by itself clear lymph node removal risk.",
        null,
        "Lower extremity collection usually needs specific approval and policy support."
      ]
    },
    {
      "id": "cpt7-q18",
      "chapter": "cpt7",
      "subject": "phlebotomy",
      "q": "A frightened 9 kilogram child has orders that would fill several adult tubes and may exceed the weight limit. What is best?",
      "choices": [
        "Fill the adult tubes because the laboratory can discard any blood it does not need later",
        "Check the limit with the laboratory, prioritize microvolumes, and use a comfort hold",
        "Skip the complete blood count on your own and collect only the largest chemistry tube",
        "Restrain the child alone for speed, then decide afterward which tubes were truly essential"
      ],
      "answer": 1,
      "why": "Children have weight based volume limits to prevent iatrogenic anemia. The laboratory helps prioritize and reduce volume, and a caregiver comfort hold is safer than force.",
      "wrong": [
        "Blood already removed cannot be returned, so extra volume is the harm.",
        null,
        "Test priority is a laboratory and clinical decision, not a silent collector choice.",
        "Solo restraint risks injury and does nothing to solve the volume limit."
      ]
    },
    {
      "id": "cpt7-q19",
      "chapter": "cpt7",
      "subject": "phlebotomy",
      "q": "An older adult has fragile rolling veins, thin skin, and latex and adhesive allergies. Which setup fits best?",
      "choices": [
        "A tight latex tourniquet, firm skin pull, large tube, and adhesive pressure dressing",
        "Alcohol soaked gauze under the tourniquet, a deep stick, and tape over the site",
        "No tourniquet or anchor at all, repeated probing, and a bandage once flow stops",
        "Latex free supplies, gentle anchor, winged set, and gauze pressure without adhesive"
      ],
      "answer": 3,
      "why": "Allergy safe supplies, gentle anchoring, a winged set with modest vacuum, and nonadhesive pressure suit fragile skin and rolling veins.",
      "wrong": [
        "Latex, adhesive, tight pressure, and large vacuum all work against this patient.",
        "Wet alcohol and a deep stick increase injury, and tape ignores the allergy.",
        "No anchor lets the vein roll, and probing is never the solution.",
        null
      ]
    },
    {
      "id": "cpt7-q20",
      "chapter": "cpt7",
      "subject": "phlebotomy",
      "q": "Blood cultures, citrate, serum, and EDTA are ordered, and antibiotics are due. Which sequence protects all of them?",
      "choices": [
        "Antisepsis and dry, cultures first before antibiotics if no urgent delay, then citrate, serum, EDTA",
        "Citrate first to protect clotting, antibiotics next, then cultures, serum, and EDTA afterward",
        "EDTA first while flow is strongest, cultures second, then serum and citrate at the end",
        "Serum first, cultures through the same holder next, then EDTA before the citrate tube"
      ],
      "answer": 0,
      "why": "Cultures need strict antisepsis, adequate volume, and collection before antibiotics when possible without delaying urgent therapy. The venous order then continues citrate, serum, heparin if ordered, EDTA, gray.",
      "wrong": [
        null,
        "A tube before cultures risks contamination, and antibiotics first can reduce culture yield.",
        "EDTA carryover can spoil later tubes, and cultures lose sterility protection.",
        "Serum first compromises culture sterility, and EDTA before citrate can distort clotting."
      ]
    },
    {
      "id": "cpt7-q21",
      "chapter": "cpt7",
      "subject": "phlebotomy",
      "q": "A patient ate breakfast before fasting tests, but a drug trough is due now before the next dose. What should you do?",
      "choices": [
        "Cancel everything until tomorrow so all of the specimens can travel together",
        "Draw everything now and mark the whole set fasting because the order says so",
        "Collect the trough on schedule, clarify the fasting tests, and document the meal",
        "Delay the trough until the fasting tests are valid, even if the dose is given first"
      ],
      "answer": 2,
      "why": "The timed trough should not be sacrificed for a fasting problem. Collect it correctly and let the laboratory or provider decide whether fasting tests are redrawn, rescheduled, or reported with the meal noted.",
      "wrong": [
        "Cancelling the trough loses a time critical level that food did not invalidate.",
        "Calling a fed specimen fasting misrepresents it and can mislead care.",
        null,
        "After the dose it is no longer a trough, however valid the fasting tests become."
      ]
    },
    {
      "id": "cpt7-q22",
      "chapter": "cpt7",
      "subject": "phlebotomy",
      "q": "Two confused roommates have similar names, and the wristband birth date does not match the order. What is the safe move?",
      "choices": [
        "Ask the roommate which bed is correct, then draw using the order labels",
        "Use the room and bed number as identifiers because the schedule is current",
        "Draw now and let the laboratory match the specimen by exact collection time later",
        "Stop until nursing or registration resolves the wristband and order mismatch"
      ],
      "answer": 3,
      "why": "Identification must be resolved before puncture with two identifiers. Room, bed, schedule, and another confused patient are not substitutes.",
      "wrong": [
        "A confused roommate cannot verify identity.",
        "Rooms and beds change and are never patient identifiers.",
        "Collection time cannot prove whose blood is in the tube.",
        null
      ]
    },
    {
      "id": "cpt7-q23",
      "chapter": "cpt7",
      "subject": "phlebotomy",
      "q": "After transport, you realize two routine patients' tube sets may have swapped labels. You think you remember which is which. What now?",
      "choices": [
        "Swap the labels back from memory and initial the correction on both sets",
        "Notify the laboratory, quarantine and recollect per policy, and report the incident",
        "Test both and assign them by whichever results look closer to prior values",
        "Relabel only the set you feel sure about and discard the other set without any report"
      ],
      "answer": 1,
      "why": "Once identity is uncertain, memory and result matching cannot restore it. The laboratory controls quarantine or rejection, specimens are recollected, and the error is reported so the process can be fixed.",
      "wrong": [
        "Memory after transport is not positive identification.",
        null,
        "Results can change, and using them to name a specimen is circular and unsafe.",
        "Confidence is not certainty, and hiding the event prevents correction."
      ]
    },
    {
      "id": "cpt7-q24",
      "chapter": "cpt7",
      "subject": "phlebotomy",
      "q": "A hemolyzed specimen gave a critical potassium and a redraw is ordered from a small vein. Which technique gives it the best chance?",
      "choices": [
        "Dry site, suitable gauge, gentle flow and transfer, gentle inversions, prompt delivery",
        "Very small needle, hard syringe pull, fist pumping, and vigorous tube shaking",
        "Wet alcohol, prolonged tourniquet, forced syringe transfer, and a delayed trip",
        "Large vacuum tube, probing for faster flow, and topping up from another stick"
      ],
      "answer": 0,
      "why": "Hemolysis releases potassium from red cells. A dry site, appropriate gauge, gentle collection and transfer, gentle mixing, and prompt handling reduce a repeat false critical value.",
      "wrong": [
        null,
        "Narrow bore shear, hard pulling, pumping, and shaking all promote hemolysis.",
        "Wet antiseptic, stasis, forced transfer, and delay all damage the specimen.",
        "Excess vacuum and probing hemolyze blood, and punctures are not combined."
      ]
    },
    {
      "id": "cpt7-q25",
      "chapter": "cpt7",
      "subject": "phlebotomy",
      "q": "A cold, crying infant needs a capillary blood gas and EDTA microtube. Which approach best protects the results?",
      "choices": [
        "Puncture the back of the heel at once and milk it hard so crying ends sooner",
        "Warm and calm if possible, use a safe heel area, wipe the first drop, avoid milking, gas first",
        "Collect EDTA first, scrape blood from the skin, and squeeze until the gas tube fills",
        "Use a fingertip, leave alcohol wet for flow, and layer drops until both tubes look full"
      ],
      "answer": 1,
      "why": "Warming improves capillary flow, the medial or lateral plantar heel avoids bone, the first drop is wiped, and milking is avoided. Blood gases come before EDTA in capillary order.",
      "wrong": [
        "The posterior heel risks bone injury, and milking adds tissue fluid and hemolysis.",
        null,
        "Gases go first, and scraping or squeezing damages the specimen.",
        "Infant fingertips and wet alcohol are unsafe, and layering is poor collection."
      ]
    },
    {
      "id": "cpt7-q26",
      "chapter": "cpt7",
      "subject": "phlebotomy",
      "q": "A contact precautions sign for Clostridioides difficile says gown, gloves, and soap and water. How do you collect?",
      "choices": [
        "Wear a respirator only, take the full tray in, and use alcohol rub on leaving",
        "Use gloves alone, set tubes on the bed, and carry them out in a pocket",
        "Gown and gloves, minimal supplies, bag the specimen, wash with soap and water",
        "Skip precautions because blood is inside closed tubes and the draw will be brief"
      ],
      "answer": 2,
      "why": "Follow the room sign and facility policy: gown and gloves, minimal supplies, safe specimen bagging, careful removal of protective equipment, and soap and water where required.",
      "wrong": [
        "A respirator does not replace contact precautions, and the sign requires washing.",
        "Gloves alone and bed or pocket transport spread contamination.",
        null,
        "Closed tubes do not protect hands, clothing, or equipment from the room."
      ]
    },
    {
      "id": "cpt7-q27",
      "chapter": "cpt7",
      "subject": "phlebotomy",
      "q": "The safety device fails and a used needle sticks your finger just after the draw. What is the right sequence?",
      "choices": [
        "Secure the patient and sharps, wash with soap and water, report, and seek urgent evaluation",
        "Squeeze the wound hard, pour bleach on it, finish the shift, and report tomorrow",
        "Recap the needle carefully, change gloves, and decide later whether it broke skin",
        "Ask the patient about infections, skip occupational health if they say they are healthy"
      ],
      "answer": 0,
      "why": "Make the scene safe, wash promptly with soap and water, and report at once for urgent occupational health evaluation because preventive treatment can be time sensitive.",
      "wrong": [
        null,
        "Squeezing and bleach are not recommended, and delay can miss treatment windows.",
        "Recapping risks another stick, and any possible exposure needs reporting.",
        "A patient's reassurance does not replace confidential exposure evaluation."
      ]
    },
    {
      "id": "cpt7-q28",
      "chapter": "cpt7",
      "subject": "phlebotomy",
      "q": "You arrive for a trough level and learn the antibiotic dose started 15 minutes ago. What should happen?",
      "choices": [
        "Draw it now and record the scheduled trough time so the result is not rejected later",
        "Wait one hour, draw it then, and label it trough because the dose is finished",
        "Discard the order quietly because a level after the dose can never be useful",
        "Pause it, notify the laboratory or provider, and document dose and actual times"
      ],
      "answer": 3,
      "why": "After the dose begins it is not a trough. The clinical team decides whether a differently timed level is wanted, with dose and collection times documented honestly.",
      "wrong": [
        "Backdating a collection is falsification and can cause a wrong dose decision.",
        "An hour after a dose is still not just before the next dose.",
        "The team may still want a timed level, and silent cancellation hides the problem.",
        null
      ]
    },
    {
      "id": "cpt7-q29",
      "chapter": "cpt7",
      "subject": "phlebotomy",
      "q": "A capable adult withdraws consent after the tourniquet is placed, while family members urge you to continue. What fits?",
      "choices": [
        "Continue because the family agrees and the tourniquet means the draw has started",
        "Remove the tourniquet, listen, notify the care team, and document the refusal",
        "Distract the patient with conversation and insert the needle before they notice",
        "Ask family to hold the arm still, then collect only the most urgent tube"
      ],
      "answer": 1,
      "why": "Consent can be withdrawn at any point. A capable adult's refusal stops the draw; explore concerns without pressure, notify the team, and document.",
      "wrong": [
        "Family agreement and a tourniquet do not override the patient.",
        null,
        "A surprise stick after refusal violates consent and trust.",
        "Holding a refusing capable adult for a routine draw is not acceptable."
      ]
    },
    {
      "id": "cpt7-q30",
      "chapter": "cpt7",
      "subject": "phlebotomy",
      "q": "A legal blood alcohol specimen is ordered and an officer is waiting to receive it. Which chain is defensible?",
      "choices": [
        "Alcohol prep, prelabelled tubes, and a verbal handoff because the officer watched",
        "Collect first, sign blank custody forms later, and seal the kit at the laboratory",
        "Verify identity, use approved nonalcohol prep, seal and sign, and document every handoff",
        "Give the officer an extra unlabeled tube as a backup in case the seal is questioned"
      ],
      "answer": 2,
      "why": "Legal collection follows the kit and policy exactly: positive identification, approved preparation, intact seals, signatures, and a documented transfer for every handler.",
      "wrong": [
        "Alcohol prep may violate the kit, and watching is not a documented handoff.",
        "Blank signatures and late sealing break custody.",
        null,
        "An unlabeled backup tube destroys identity and custody rather than protecting them."
      ]
    }
  ],
  "glossary": [
    {
      "id": "ekg",
      "term": "EKG",
      "aliases": [
        "ECG",
        "electrocardiogram"
      ],
      "full": "electrocardiogram",
      "def": "A recording of the heart's electrical activity from skin electrodes.",
      "example": "A 12-lead EKG gives twelve views."
    },
    {
      "id": "electrode",
      "term": "electrode",
      "aliases": [],
      "full": "electrode",
      "def": "A skin sensor that picks up electrical signals.",
      "example": "Ten electrodes make a 12-lead EKG."
    },
    {
      "id": "lead",
      "term": "lead",
      "aliases": [],
      "full": "lead",
      "def": "One electrical view of the heart made from electrodes.",
      "example": "Lead II often shows P waves well."
    },
    {
      "id": "precordial",
      "term": "precordial leads",
      "aliases": [
        "chest leads",
        "V1-V6"
      ],
      "full": "precordial leads V1 through V6",
      "def": "The six chest leads placed by bony landmarks.",
      "example": "V1 sits at the right sternal border."
    },
    {
      "id": "intercostal",
      "term": "intercostal space",
      "aliases": [
        "ICS"
      ],
      "full": "intercostal space",
      "def": "The gap between two ribs.",
      "example": "V4 is in the fifth intercostal space."
    },
    {
      "id": "sa-node",
      "term": "SA node",
      "aliases": [
        "sinoatrial node"
      ],
      "full": "sinoatrial node",
      "def": "The heart's normal pacemaker in the right atrium.",
      "example": "The SA node starts each normal beat."
    },
    {
      "id": "av-node",
      "term": "AV node",
      "aliases": [
        "atrioventricular node"
      ],
      "full": "atrioventricular node",
      "def": "Tissue that delays impulses between atria and ventricles.",
      "example": "The AV node lets ventricles fill."
    },
    {
      "id": "purkinje",
      "term": "Purkinje fibers",
      "aliases": [],
      "full": "Purkinje fibers",
      "def": "Fast fibers spreading impulses through the ventricles.",
      "example": "Purkinje fibers make the QRS narrow."
    },
    {
      "id": "depolarization",
      "term": "depolarization",
      "aliases": [],
      "full": "depolarization",
      "def": "Electrical activation of heart muscle cells.",
      "example": "The QRS shows ventricular depolarization."
    },
    {
      "id": "repolarization",
      "term": "repolarization",
      "aliases": [],
      "full": "repolarization",
      "def": "Electrical recovery of heart muscle cells.",
      "example": "The T wave shows ventricular repolarization."
    },
    {
      "id": "p-wave",
      "term": "P wave",
      "aliases": [],
      "full": "P wave",
      "def": "Deflection from atrial depolarization.",
      "example": "A uniform P precedes each sinus QRS."
    },
    {
      "id": "pr-interval",
      "term": "PR interval",
      "aliases": [],
      "full": "PR interval",
      "def": "Time from P-wave start to QRS start, normally 120 to 200 milliseconds.",
      "example": "A PR of 0.26 seconds is long."
    },
    {
      "id": "qrs",
      "term": "QRS complex",
      "aliases": [],
      "full": "QRS complex",
      "def": "Ventricular depolarization, normally under 120 milliseconds wide.",
      "example": "A wide QRS may mean bundle branch block."
    },
    {
      "id": "st-segment",
      "term": "ST segment",
      "aliases": [],
      "full": "ST segment",
      "def": "Section between QRS end and T-wave start.",
      "example": "ST elevation with chest pain is urgent."
    },
    {
      "id": "t-wave",
      "term": "T wave",
      "aliases": [],
      "full": "T wave",
      "def": "Deflection from ventricular repolarization.",
      "example": "The T wave follows the ST segment."
    },
    {
      "id": "qt-interval",
      "term": "QT interval",
      "aliases": [
        "QTc"
      ],
      "full": "QT interval and corrected QT",
      "def": "QRS start to T-wave end, corrected for heart rate.",
      "example": "Long QT raises arrhythmia risk."
    },
    {
      "id": "artifact",
      "term": "artifact",
      "aliases": [],
      "full": "artifact",
      "def": "Tracing distortion not caused by the heart.",
      "example": "Shivering creates muscle artifact."
    },
    {
      "id": "wandering-baseline",
      "term": "wandering baseline",
      "aliases": [],
      "full": "wandering baseline",
      "def": "Slow baseline drift, often from poor electrode contact.",
      "example": "Clean skin to fix wandering baseline."
    },
    {
      "id": "somatic-tremor",
      "term": "somatic tremor",
      "aliases": [
        "muscle artifact"
      ],
      "full": "somatic tremor",
      "def": "Fuzzy noise from muscle movement or shivering.",
      "example": "A blanket can reduce somatic tremor."
    },
    {
      "id": "ac-interference",
      "term": "AC interference",
      "aliases": [
        "60-cycle interference"
      ],
      "full": "alternating current interference",
      "def": "Regular fine fuzz from electrical equipment.",
      "example": "Move cords to reduce AC interference."
    },
    {
      "id": "gain",
      "term": "gain",
      "aliases": [],
      "full": "gain",
      "def": "Tracing height setting, standard 10 millimeters per millivolt.",
      "example": "Half gain shrinks tall complexes."
    },
    {
      "id": "paper-speed",
      "term": "paper speed",
      "aliases": [],
      "full": "paper speed",
      "def": "Recording speed, standard 25 millimeters per second.",
      "example": "One small box is 0.04 seconds."
    },
    {
      "id": "calibration",
      "term": "calibration pulse",
      "aliases": [],
      "full": "calibration pulse",
      "def": "A known signal showing gain is set correctly.",
      "example": "Standard calibration is 10 millimeters tall."
    },
    {
      "id": "holter",
      "term": "Holter monitor",
      "aliases": [],
      "full": "Holter monitor",
      "def": "A portable recorder worn for a day or longer.",
      "example": "Keep a symptom diary with a Holter."
    },
    {
      "id": "telemetry",
      "term": "telemetry",
      "aliases": [],
      "full": "telemetry",
      "def": "Continuous rhythm monitoring sent to a central station.",
      "example": "Telemetry alarms flag dangerous rhythms."
    },
    {
      "id": "stress-test",
      "term": "stress test",
      "aliases": [],
      "full": "exercise stress test",
      "def": "EKG monitoring during controlled exercise or medication stress.",
      "example": "Chest pain during stress testing is reported at once."
    },
    {
      "id": "sinus-rhythm",
      "term": "sinus rhythm",
      "aliases": [],
      "full": "sinus rhythm",
      "def": "Normal rhythm starting in the sinoatrial node.",
      "example": "Each QRS follows a uniform P wave."
    },
    {
      "id": "bradycardia",
      "term": "bradycardia",
      "aliases": [],
      "full": "bradycardia",
      "def": "Heart rate under 60 beats per minute in adults.",
      "example": "Athletes may have resting bradycardia."
    },
    {
      "id": "tachycardia",
      "term": "tachycardia",
      "aliases": [],
      "full": "tachycardia",
      "def": "Heart rate over 100 beats per minute in adults.",
      "example": "Fever can cause sinus tachycardia."
    },
    {
      "id": "afib",
      "term": "atrial fibrillation",
      "aliases": [
        "AFib",
        "AF"
      ],
      "full": "atrial fibrillation",
      "def": "Disorganized atria with an irregularly irregular pulse.",
      "example": "Atrial fibrillation has no clear P waves."
    },
    {
      "id": "aflutter",
      "term": "atrial flutter",
      "aliases": [],
      "full": "atrial flutter",
      "def": "Organized rapid atrial rhythm with sawtooth waves.",
      "example": "Flutter waves run near 300 per minute."
    },
    {
      "id": "pac",
      "term": "PAC",
      "aliases": [
        "premature atrial contraction"
      ],
      "full": "premature atrial contraction",
      "def": "An early beat starting in the atria.",
      "example": "A PAC has an early, odd P wave."
    },
    {
      "id": "pvc",
      "term": "PVC",
      "aliases": [
        "premature ventricular contraction"
      ],
      "full": "premature ventricular contraction",
      "def": "An early wide beat starting in the ventricles.",
      "example": "A PVC has no P wave before it."
    },
    {
      "id": "av-block",
      "term": "AV block",
      "aliases": [
        "heart block"
      ],
      "full": "atrioventricular block",
      "def": "Delayed or failed conduction from atria to ventricles.",
      "example": "Complete AV block needs urgent care."
    },
    {
      "id": "mobitz",
      "term": "Mobitz I and II",
      "aliases": [
        "Wenckebach"
      ],
      "full": "Mobitz type I and type II atrioventricular block",
      "def": "Second-degree block with lengthening PR, or sudden dropped beats.",
      "example": "Mobitz II can progress suddenly."
    },
    {
      "id": "vt",
      "term": "ventricular tachycardia",
      "aliases": [
        "VT"
      ],
      "full": "ventricular tachycardia",
      "def": "Fast wide-complex rhythm from the ventricles.",
      "example": "Symptomatic VT is an emergency."
    },
    {
      "id": "vf",
      "term": "ventricular fibrillation",
      "aliases": [
        "VF"
      ],
      "full": "ventricular fibrillation",
      "def": "Chaotic ventricular activity with no pulse.",
      "example": "VF needs CPR and defibrillation."
    },
    {
      "id": "asystole",
      "term": "asystole",
      "aliases": [],
      "full": "asystole",
      "def": "No ventricular electrical activity and no pulse.",
      "example": "Asystole is treated with CPR, not a shock."
    },
    {
      "id": "bbb",
      "term": "bundle branch block",
      "aliases": [
        "BBB",
        "RBBB",
        "LBBB"
      ],
      "full": "bundle branch block, right or left",
      "def": "Delayed conduction in a bundle branch, widening the QRS.",
      "example": "RBBB shows rsR prime in V1."
    },
    {
      "id": "hipaa",
      "term": "HIPAA",
      "aliases": [],
      "full": "Health Insurance Portability and Accountability Act",
      "def": "Federal rules protecting patient health information.",
      "example": "HIPAA limits who may see a tracing."
    },
    {
      "id": "phi",
      "term": "PHI",
      "aliases": [
        "protected health information"
      ],
      "full": "protected health information",
      "def": "Identifiable health information that must be safeguarded.",
      "example": "A named EKG tracing is PHI."
    },
    {
      "id": "standard-precautions",
      "term": "standard precautions",
      "aliases": [],
      "full": "standard precautions",
      "def": "Infection control used for every patient.",
      "example": "Hand hygiene is a standard precaution."
    },
    {
      "id": "cpr",
      "term": "CPR",
      "aliases": [],
      "full": "cardiopulmonary resuscitation",
      "def": "Chest compressions and rescue care for cardiac arrest.",
      "example": "Start CPR for a pulseless patient."
    },
    {
      "id": "scope",
      "term": "scope of practice",
      "aliases": [],
      "full": "scope of practice",
      "def": "Tasks a technician is trained and allowed to do.",
      "example": "Escalating, not diagnosing, is in scope."
    },
    {
      "id": "antecubital-fossa",
      "term": "antecubital fossa",
      "aliases": [],
      "full": "",
      "def": "Front of the elbow where major arm veins are often accessed.",
      "example": "The median cubital vein is in the antecubital fossa."
    },
    {
      "id": "edta",
      "term": "EDTA",
      "aliases": [
        "ethylenediaminetetraacetic acid"
      ],
      "full": "ethylenediaminetetraacetic acid",
      "def": "Anticoagulant in lavender tubes that preserves blood cells.",
      "example": "EDTA blood is used for a complete blood count."
    },
    {
      "id": "clsi",
      "term": "CLSI",
      "aliases": [],
      "full": "Clinical and Laboratory Standards Institute",
      "def": "Organization whose consensus standards guide blood collection.",
      "example": "Public CLSI summaries list the venous order of draw."
    },
    {
      "id": "hipaa",
      "term": "HIPAA",
      "aliases": [],
      "full": "Health Insurance Portability and Accountability Act",
      "def": "United States law protecting health information privacy.",
      "example": "HIPAA supports sharing only the minimum necessary."
    },
    {
      "id": "ppe",
      "term": "PPE",
      "aliases": [
        "personal protective equipment"
      ],
      "full": "personal protective equipment",
      "def": "Gloves, gowns, masks, respirators, and eye protection used against exposure.",
      "example": "Gloves are basic PPE for a blood draw."
    },
    {
      "id": "cbc",
      "term": "CBC",
      "aliases": [
        "complete blood count"
      ],
      "full": "complete blood count",
      "def": "Test counting and describing blood cells and hemoglobin.",
      "example": "A CBC usually uses lavender EDTA blood."
    },
    {
      "id": "qns",
      "term": "QNS",
      "aliases": [
        "quantity not sufficient"
      ],
      "full": "quantity not sufficient",
      "def": "Too little specimen to perform requested testing.",
      "example": "An underfilled tube may be rejected as QNS."
    },
    {
      "id": "sst",
      "term": "SST",
      "aliases": [
        "serum separator tube"
      ],
      "full": "serum separator tube",
      "def": "Serum tube with clot activator and gel barrier.",
      "example": "A gold SST is spun after clotting."
    },
    {
      "id": "iv",
      "term": "IV",
      "aliases": [
        "intravenous"
      ],
      "full": "intravenous",
      "def": "Into a vein, such as an infusion line.",
      "example": "Avoid drawing above an infusing IV when possible."
    },
    {
      "id": "stat",
      "term": "STAT",
      "aliases": [],
      "full": "immediately, from Latin statim",
      "def": "Urgent priority for collection and delivery.",
      "example": "A STAT order still requires two identifiers."
    },
    {
      "id": "hemolysis",
      "term": "hemolysis",
      "aliases": [],
      "full": "",
      "def": "Rupture of red blood cells releasing hemoglobin.",
      "example": "Vigorous shaking can cause hemolysis."
    },
    {
      "id": "hematoma",
      "term": "hematoma",
      "aliases": [],
      "full": "",
      "def": "Blood collecting in tissue, causing swelling or bruising.",
      "example": "Firm pressure helps limit a hematoma."
    },
    {
      "id": "syncope",
      "term": "syncope",
      "aliases": [],
      "full": "",
      "def": "Fainting from a temporary drop in brain blood flow.",
      "example": "Recline a patient with a history of syncope."
    },
    {
      "id": "hemoconcentration",
      "term": "hemoconcentration",
      "aliases": [],
      "full": "",
      "def": "Relative rise in cells and some analytes as fluid leaves vessels.",
      "example": "Long tourniquet time can cause hemoconcentration."
    },
    {
      "id": "serum",
      "term": "serum",
      "aliases": [],
      "full": "",
      "def": "Liquid remaining after blood clots.",
      "example": "Serum lacks fibrinogen used in the clot."
    },
    {
      "id": "plasma",
      "term": "plasma",
      "aliases": [],
      "full": "",
      "def": "Liquid portion of anticoagulated blood.",
      "example": "Citrated plasma is used for coagulation tests."
    },
    {
      "id": "anticoagulant",
      "term": "anticoagulant",
      "aliases": [],
      "full": "",
      "def": "Additive that prevents blood from clotting.",
      "example": "Heparin is an anticoagulant in green tubes."
    },
    {
      "id": "citrate",
      "term": "sodium citrate",
      "aliases": [],
      "full": "",
      "def": "Light blue tube anticoagulant for coagulation testing.",
      "example": "Sodium citrate tubes need correct fill."
    },
    {
      "id": "heparin",
      "term": "heparin",
      "aliases": [],
      "full": "",
      "def": "Anticoagulant in green tubes for many plasma tests.",
      "example": "Heparin follows serum in venous order."
    },
    {
      "id": "fluoride",
      "term": "sodium fluoride",
      "aliases": [],
      "full": "",
      "def": "Gray tube additive that inhibits glycolysis.",
      "example": "Sodium fluoride helps preserve glucose."
    },
    {
      "id": "glycolysis",
      "term": "glycolysis",
      "aliases": [],
      "full": "",
      "def": "Cellular breakdown of glucose for energy.",
      "example": "Delay lets glycolysis lower glucose."
    },
    {
      "id": "order-of-draw",
      "term": "order of draw",
      "aliases": [],
      "full": "",
      "def": "Sequence for filling tubes to limit additive carryover.",
      "example": "Cultures begin the venous order of draw."
    },
    {
      "id": "carryover",
      "term": "additive carryover",
      "aliases": [],
      "full": "",
      "def": "Transfer of tube additive into another tube.",
      "example": "EDTA carryover can raise potassium."
    },
    {
      "id": "venipuncture",
      "term": "venipuncture",
      "aliases": [],
      "full": "",
      "def": "Puncturing a vein to collect blood.",
      "example": "Venipuncture angle is usually 15 to 30 degrees."
    },
    {
      "id": "capillary",
      "term": "capillary collection",
      "aliases": [
        "dermal puncture"
      ],
      "full": "",
      "def": "Collecting blood from a fingertip or infant heel puncture.",
      "example": "Capillary collection puts EDTA early."
    },
    {
      "id": "tourniquet",
      "term": "tourniquet",
      "aliases": [],
      "full": "",
      "def": "Band that distends veins by slowing venous return.",
      "example": "Release the tourniquet within one minute."
    },
    {
      "id": "aliquot",
      "term": "aliquot",
      "aliases": [],
      "full": "",
      "def": "A labeled portion transferred from a specimen.",
      "example": "Verify an aliquot label against the original."
    },
    {
      "id": "centrifugation",
      "term": "centrifugation",
      "aliases": [],
      "full": "",
      "def": "Spinning specimens to separate components by density.",
      "example": "Balance tubes before centrifugation."
    },
    {
      "id": "lipemia",
      "term": "lipemia",
      "aliases": [],
      "full": "",
      "def": "Milky specimen appearance from excess lipids.",
      "example": "Lipemia can interfere with optical tests."
    },
    {
      "id": "icterus",
      "term": "icterus",
      "aliases": [],
      "full": "",
      "def": "Yellow specimen appearance from excess bilirubin.",
      "example": "Icterus differs from pink hemolysis."
    },
    {
      "id": "bilirubin",
      "term": "bilirubin",
      "aliases": [],
      "full": "",
      "def": "Yellow pigment from heme breakdown; light-sensitive.",
      "example": "Protect bilirubin from light when required."
    },
    {
      "id": "cold-agglutinin",
      "term": "cold agglutinin",
      "aliases": [],
      "full": "",
      "def": "Antibody that binds red cells at cooler temperatures.",
      "example": "Keep a cold agglutinin specimen warm."
    },
    {
      "id": "chain-of-custody",
      "term": "chain of custody",
      "aliases": [],
      "full": "",
      "def": "Signed record of legal specimen handling and transfers.",
      "example": "Each transfer is entered in the chain of custody."
    },
    {
      "id": "trough",
      "term": "trough level",
      "aliases": [],
      "full": "",
      "def": "Drug concentration just before the next dose.",
      "example": "Draw a trough level before dosing."
    },
    {
      "id": "preanalytical",
      "term": "preanalytical",
      "aliases": [],
      "full": "",
      "def": "Steps before testing, including identification and collection.",
      "example": "Mislabeling is a preanalytical error."
    },
    {
      "id": "quality-control",
      "term": "quality control",
      "aliases": [
        "QC"
      ],
      "full": "quality control",
      "def": "Checks using known materials to verify a test system.",
      "example": "Failed quality control stops patient testing."
    },
    {
      "id": "blood-culture",
      "term": "blood culture",
      "aliases": [],
      "full": "",
      "def": "Test incubating blood to detect microorganisms.",
      "example": "Strict antisepsis protects a blood culture."
    },
    {
      "id": "winged-set",
      "term": "winged infusion set",
      "aliases": [
        "butterfly set"
      ],
      "full": "",
      "def": "Small needle with flexible wings and tubing.",
      "example": "A winged infusion set has tubing dead space."
    },
    {
      "id": "gauge",
      "term": "gauge",
      "aliases": [],
      "full": "",
      "def": "Needle diameter scale where higher numbers are narrower.",
      "example": "23 gauge is narrower than 21 gauge."
    },
    {
      "id": "fibrinogen",
      "term": "fibrinogen",
      "aliases": [],
      "full": "",
      "def": "Plasma protein converted to fibrin during clotting.",
      "example": "Serum has little fibrinogen after clotting."
    },
    {
      "id": "korotkoff",
      "term": "Korotkoff sounds",
      "aliases": [],
      "full": "",
      "def": "Tapping sounds heard as a blood pressure cuff deflates; first tap is systolic, silence is diastolic.",
      "example": "Phase 1 Korotkoff sounds mark systolic pressure."
    },
    {
      "id": "opqrst",
      "term": "OPQRST",
      "aliases": [
        "onset provocation quality radiation severity time"
      ],
      "full": "onset, provocation, quality, radiation, severity, time",
      "def": "Six questions that describe pain: when it began, what changes it, how it feels, where it spreads, how bad, and how long.",
      "example": "OPQRST keeps a chest pain history complete."
    },
    {
      "id": "event-monitor",
      "term": "event monitor",
      "aliases": [],
      "full": "",
      "def": "A recorder kept for weeks that captures infrequent symptoms when triggered or detected.",
      "example": "Rare palpitations suit an event monitor."
    },
    {
      "id": "bachmann",
      "term": "Bachmann bundle",
      "aliases": [],
      "full": "",
      "def": "Interatrial pathway that carries the impulse to the left atrium.",
      "example": "Bachmann bundle helps the atria activate together."
    },
    {
      "id": "wilson",
      "term": "Wilson central terminal",
      "aliases": [],
      "full": "",
      "def": "Average of right arm, left arm, and left leg, used as the chest lead reference.",
      "example": "Each chest lead is compared with the Wilson central terminal."
    },
    {
      "id": "einthoven",
      "term": "Einthoven's triangle",
      "aliases": [
        "Einthoven"
      ],
      "full": "",
      "def": "Triangle formed by limb leads I, II, and III around the heart.",
      "example": "In Einthoven's triangle, lead II equals I plus III."
    },
    {
      "id": "dextrocardia",
      "term": "dextrocardia",
      "aliases": [],
      "full": "",
      "def": "Heart positioned mainly on the right side of the chest.",
      "example": "Dextrocardia may need labeled right-sided leads."
    },
    {
      "id": "junctional",
      "term": "junctional rhythm",
      "aliases": [],
      "full": "",
      "def": "Rhythm from the atrioventricular junction, often 40 to 60 with inverted or hidden P waves.",
      "example": "A junctional rhythm escapes when the sinus node slows."
    },
    {
      "id": "bigeminy",
      "term": "bigeminy",
      "aliases": [],
      "full": "",
      "def": "Pattern where a premature beat follows every normal beat.",
      "example": "Ventricular bigeminy alternates normal and premature beats."
    },
    {
      "id": "ischemia",
      "term": "ischemia",
      "aliases": [],
      "full": "",
      "def": "Reduced blood flow to tissue, in the heart often shown by ST depression or T inversion.",
      "example": "Chest pain with ischemia needs prompt review."
    },
    {
      "id": "hemostasis",
      "term": "hemostasis",
      "aliases": [],
      "full": "",
      "def": "Body process that stops bleeding: vessel narrowing, platelet plug, and fibrin clot.",
      "example": "Hemostasis seals a cut vessel."
    },
    {
      "id": "fibrinolysis",
      "term": "fibrinolysis",
      "aliases": [],
      "full": "",
      "def": "Breakdown of a fibrin clot after healing begins.",
      "example": "Fibrinolysis is the clot cleanup stage."
    },
    {
      "id": "rh-factor",
      "term": "Rh factor",
      "aliases": [
        "Rh D"
      ],
      "full": "",
      "def": "D antigen on red cells; present is Rh-positive, absent is Rh-negative.",
      "example": "The Rh factor matters in transfusion and pregnancy."
    },
    {
      "id": "osha",
      "term": "OSHA",
      "aliases": [],
      "full": "Occupational Safety and Health Administration",
      "def": "Federal agency enforcing worker safety, including bloodborne pathogens and sharps.",
      "example": "OSHA requires an exposure control plan."
    },
    {
      "id": "clia",
      "term": "CLIA",
      "aliases": [],
      "full": "Clinical Laboratory Improvement Amendments",
      "def": "Federal quality rules for facilities testing human specimens.",
      "example": "CLIA requirements vary by test complexity."
    },
    {
      "id": "chain-of-infection",
      "term": "chain of infection",
      "aliases": [],
      "full": "",
      "def": "Agent, reservoir, exit, transmission, entry, and susceptible host links.",
      "example": "Hand hygiene breaks the chain of infection."
    },
    {
      "id": "sclerosed",
      "term": "sclerosed vein",
      "aliases": [
        "sclerosed"
      ],
      "full": "",
      "def": "Hardened, cordlike vein that is unsuitable for puncture.",
      "example": "Choose another site instead of a sclerosed vein."
    },
    {
      "id": "urinalysis",
      "term": "urinalysis",
      "aliases": [],
      "full": "",
      "def": "Physical, chemical, and often microscopic examination of urine.",
      "example": "A clean-catch specimen protects urinalysis results."
    },
    {
      "id": "critical-value",
      "term": "critical value",
      "aliases": [],
      "full": "",
      "def": "Result so abnormal it may be life-threatening and needs prompt clinician notice with read-back.",
      "example": "Document who received a critical value and when."
    },
    {
      "id": "lis",
      "term": "LIS",
      "aliases": [
        "laboratory information system"
      ],
      "full": "laboratory information system",
      "def": "Software that accessions specimens, tracks barcodes, and reports results.",
      "example": "A LIS mismatch stops testing until resolved."
    },
    {
      "id": "thermolabile",
      "term": "thermolabile",
      "aliases": [],
      "full": "",
      "def": "Broken down or changed by warmth, so chilled and delivered promptly.",
      "example": "Ammonia is a thermolabile analyte."
    },
    {
      "id": "photosensitive",
      "term": "photosensitive",
      "aliases": [],
      "full": "",
      "def": "Broken down by light, so shielded during transport.",
      "example": "Bilirubin and porphyrins are photosensitive."
    },
    {
      "id": "denial",
      "term": "denial",
      "aliases": [],
      "full": "",
      "def": "Defense mechanism that refuses to accept a threatening reality.",
      "example": "Denial can delay urgent testing."
    },
    {
      "id": "accession",
      "term": "accession",
      "aliases": [],
      "full": "",
      "def": "Unique laboratory number assigned to a specimen when it is received.",
      "example": "Scan the accession barcode before testing."
    },
    {
      "id": "posterior-leads",
      "term": "posterior leads",
      "aliases": [],
      "full": "",
      "def": "Extra chest views, V7 to V9, recorded from the back to examine the heart's posterior wall.",
      "example": "A clinician may order posterior leads after the standard tracing."
    },
    {
      "id": "hypertension",
      "term": "hypertension",
      "aliases": [],
      "full": "hypertension",
      "def": "Persistently high arterial blood pressure, judged from properly repeated readings.",
      "example": "134 over 84 falls in stage 1 hypertension."
    },
    {
      "id": "pulse-deficit",
      "term": "pulse deficit",
      "aliases": [],
      "full": "pulse deficit",
      "def": "Apical rate minus radial rate counted at the same time.",
      "example": "92 apical and 78 radial give a pulse deficit of 14."
    },
    {
      "id": "hematocrit",
      "term": "hematocrit",
      "aliases": [
        "Hct"
      ],
      "full": "hematocrit",
      "def": "The percentage of blood volume made up of red blood cells.",
      "example": "4.2 milliliters of red cells in 10 is a hematocrit of 42 percent."
    },
    {
      "id": "neutrophil",
      "term": "neutrophil",
      "aliases": [
        "neutrophils"
      ],
      "full": "neutrophil",
      "def": "The most numerous white blood cell, an early responder that engulfs bacteria.",
      "example": "Neutrophils rise in many acute bacterial infections."
    },
    {
      "id": "eosinophil",
      "term": "eosinophil",
      "aliases": [
        "eosinophils"
      ],
      "full": "eosinophil",
      "def": "A white blood cell active against parasites and in some allergic reactions.",
      "example": "Eosinophils can rise sharply with parasitic worms."
    },
    {
      "id": "platelet",
      "term": "platelet",
      "aliases": [
        "platelets",
        "thrombocyte"
      ],
      "full": "platelet",
      "def": "A small marrow cell fragment that plugs injured vessels.",
      "example": "Aspirin weakens platelet plug formation."
    },
    {
      "id": "megakaryocyte",
      "term": "megakaryocyte",
      "aliases": [
        "megakaryocytes"
      ],
      "full": "megakaryocyte",
      "def": "A large bone marrow cell that sheds platelets.",
      "example": "One megakaryocyte releases many platelets."
    },
    {
      "id": "capillary-vessel",
      "term": "capillary",
      "aliases": [
        "capillaries"
      ],
      "full": "capillary",
      "def": "A one cell thick vessel where gases, nutrients, and wastes exchange.",
      "example": "Oxygen leaves blood in tissue capillaries."
    },
    {
      "id": "sepsis",
      "term": "sepsis",
      "aliases": [],
      "full": "sepsis",
      "def": "A life threatening body wide response to infection that can damage organs.",
      "example": "New confusion with an infection can signal sepsis."
    },
    {
      "id": "projection",
      "term": "projection",
      "aliases": [],
      "full": "projection",
      "def": "A defense mechanism that attributes your own feelings to other people.",
      "example": "An angry patient insisting staff are furious may be using projection."
    },
    {
      "id": "inflammation",
      "term": "inflammation",
      "aliases": [],
      "full": "inflammation",
      "def": "A tissue response to injury or infection with redness, heat, swelling, and pain.",
      "example": "A hot, swollen puncture site shows inflammation."
    },
    {
      "id": "asepsis",
      "term": "asepsis",
      "aliases": [],
      "full": "asepsis",
      "def": "Practices that reduce or eliminate microbes to prevent infection.",
      "example": "Hand hygiene and skin antisepsis are medical asepsis."
    },
    {
      "id": "exposure-control-plan",
      "term": "exposure control plan",
      "aliases": [
        "ECP"
      ],
      "full": "exposure control plan",
      "def": "An employer's written plan to eliminate or minimize worker exposure to blood and other potentially infectious materials.",
      "example": "It is reviewed at least annually with frontline input on safer devices."
    },
    {
      "id": "sharps-injury-log",
      "term": "sharps injury log",
      "aliases": [],
      "full": "sharps injury log",
      "def": "A confidential record of sharps injuries, including date, device type and brand, work area, and how the injury happened.",
      "example": "Patterns in the log can reveal an unsafe device."
    },
    {
      "id": "quality-assurance",
      "term": "quality assurance",
      "aliases": [
        "QA"
      ],
      "full": "quality assurance",
      "def": "System-wide review and improvement of a process, such as tracking hemolysis or glucose errors over time.",
      "example": "Controls check today; quality assurance studies the pattern."
    },
    {
      "id": "mrsa",
      "term": "MRSA",
      "aliases": [],
      "full": "methicillin-resistant Staphylococcus aureus",
      "def": "A staph bacterium resistant to methicillin-type antibiotics, commonly managed with contact precautions.",
      "example": "Gown and gloves are worn on entering the room."
    },
    {
      "id": "vre",
      "term": "VRE",
      "aliases": [],
      "full": "vancomycin-resistant enterococcus",
      "def": "Enterococcus bacteria resistant to vancomycin, commonly managed with contact precautions.",
      "example": "Dedicated equipment helps limit spread."
    },
    {
      "id": "c-difficile",
      "term": "C. difficile",
      "aliases": [
        "Clostridioides difficile",
        "C diff"
      ],
      "full": "Clostridioides difficile",
      "def": "A spore-forming bacterium that can cause diarrhea; soap and water handwashing follows care under policy.",
      "example": "Alcohol rub does not reliably remove its spores."
    },
    {
      "id": "petechiae",
      "term": "petechiae",
      "aliases": [],
      "full": "petechiae",
      "def": "Tiny pinpoint red or purple spots from small amounts of blood under the skin.",
      "example": "They may appear below a tourniquet."
    },
    {
      "id": "basal-state",
      "term": "basal state",
      "aliases": [],
      "full": "basal state",
      "def": "The rested, fasting state, usually in the morning, used to standardize some laboratory results.",
      "example": "A basal draw follows the laboratory's fasting instructions."
    },
    {
      "id": "requisition",
      "term": "requisition",
      "aliases": [
        "lab order"
      ],
      "full": "laboratory requisition",
      "def": "The order record naming the patient, ordering clinician, tests, timing, and special collection instructions.",
      "example": "Missing identifiers are resolved before collection."
    },
    {
      "id": "specific-gravity",
      "term": "specific gravity",
      "aliases": [],
      "full": "urine specific gravity",
      "def": "A measure of how concentrated urine is compared with water.",
      "example": "First-morning urine is usually more concentrated."
    },
    {
      "id": "neutropenic",
      "term": "neutropenic",
      "aliases": [
        "neutropenia"
      ],
      "full": "neutropenic",
      "def": "Having too few neutrophils, a key infection-fighting white blood cell, so infection risk is high.",
      "example": "Ill staff should not draw a neutropenic patient."
    },
    {
      "id": "vein-visualization",
      "term": "vein visualization",
      "aliases": [
        "transillumination"
      ],
      "full": "vein visualization",
      "def": "Approved light or ultrasound technology used by trained staff to help locate veins.",
      "example": "It supplements, and does not replace, palpation and policy."
    },
    {
      "id": "apheresis",
      "term": "apheresis",
      "aliases": [],
      "full": "apheresis",
      "def": "Separating blood, keeping one component such as platelets, and returning the rest to the donor.",
      "example": "Platelet apheresis returns most red cells."
    },
    {
      "id": "autologous",
      "term": "autologous",
      "aliases": [],
      "full": "autologous",
      "def": "Blood a patient donates ahead of time for their own use.",
      "example": "Unused autologous units are discarded."
    },
    {
      "id": "bevel",
      "term": "bevel",
      "aliases": [],
      "full": "bevel",
      "def": "The slanted opening at a needle tip.",
      "example": "Enter a vein bevel up."
    },
    {
      "id": "lumen",
      "term": "lumen",
      "aliases": [],
      "full": "lumen",
      "def": "The hollow channel inside a needle or vessel.",
      "example": "A narrow lumen raises hemolysis risk."
    },
    {
      "id": "transfixion",
      "term": "transfixion",
      "aliases": [
        "transfixed"
      ],
      "full": "transfixion",
      "def": "Passing the needle through the far wall of a vein.",
      "example": "Transfixion leaks blood into tissue."
    },
    {
      "id": "acid-citrate-dextrose",
      "term": "ACD",
      "aliases": [
        "acid citrate dextrose"
      ],
      "full": "acid citrate dextrose",
      "def": "A yellow tube additive that preserves cells for typing and cell studies.",
      "example": "ACD is not the yellow culture tube."
    },
    {
      "id": "rapid-serum-tube",
      "term": "rapid serum tube",
      "aliases": [
        "RST"
      ],
      "full": "rapid serum tube",
      "def": "An orange thrombin and gel tube that clots serum in about 5 minutes.",
      "example": "Rapid serum tubes serve urgent chemistry."
    },
    {
      "id": "postprandial",
      "term": "postprandial",
      "aliases": [],
      "full": "postprandial",
      "def": "After a meal, usually timed from when the meal began.",
      "example": "A 2 hour postprandial glucose starts at the first bite."
    },
    {
      "id": "iatrogenic-anemia",
      "term": "iatrogenic anemia",
      "aliases": [],
      "full": "iatrogenic anemia",
      "def": "Anemia caused by medical care itself, such as too much blood drawn for testing.",
      "example": "Weight based limits prevent iatrogenic anemia."
    },
    {
      "id": "buccal",
      "term": "buccal",
      "aliases": [],
      "full": "buccal",
      "def": "Relating to the inner cheek.",
      "example": "A buccal swab rubs the inner cheek."
    },
    {
      "id": "sputum",
      "term": "sputum",
      "aliases": [],
      "full": "sputum",
      "def": "Mucus coughed up from the lower airways, not saliva.",
      "example": "Morning sputum suits culture best."
    },
    {
      "id": "therapeutic-phlebotomy",
      "term": "therapeutic phlebotomy",
      "aliases": [],
      "full": "therapeutic phlebotomy",
      "def": "Ordered removal of blood to treat conditions such as iron overload.",
      "example": "Hemochromatosis is treated by therapeutic phlebotomy."
    },
    {
      "id": "trace-element",
      "term": "trace element",
      "aliases": [
        "trace elements"
      ],
      "full": "trace element",
      "def": "A mineral present in tiny amounts, such as zinc, needing contamination free tubes.",
      "example": "Royal blue tubes suit trace elements."
    },
    {
      "id": "evacuated-tube",
      "term": "evacuated tube",
      "aliases": [],
      "full": "evacuated tube",
      "def": "A sealed tube with preset vacuum that draws a stated volume of blood.",
      "example": "Expired evacuated tubes can lose vacuum."
    },
    {
      "id": "turnaround-time",
      "term": "turnaround time",
      "aliases": [
        "TAT"
      ],
      "full": "turnaround time",
      "def": "The time a lab takes between defined start and end points, such as receipt and verified result.",
      "example": "A 51-minute turnaround time meets a 60-minute target."
    },
    {
      "id": "diluent",
      "term": "diluent",
      "aliases": [],
      "full": "diluent",
      "def": "A specified liquid used to dilute a specimen or reagent.",
      "example": "The procedure adds 0.75 mL of diluent."
    },
    {
      "id": "reference-laboratory",
      "term": "reference laboratory",
      "aliases": [
        "reference lab"
      ],
      "full": "reference laboratory",
      "def": "An outside laboratory that performs tests sent from another facility.",
      "example": "The frozen aliquot goes to a reference laboratory."
    },
    {
      "id": "peak-level",
      "term": "peak level",
      "aliases": [],
      "full": "peak level",
      "def": "A drug level drawn at the ordered time when concentration is expected to be high after a dose.",
      "example": "The peak is 30 minutes after the infusion."
    },
    {
      "id": "pneumatic-tube-system",
      "term": "pneumatic tube system",
      "aliases": [
        "pneumatic system"
      ],
      "full": "pneumatic tube system",
      "def": "A pressurized carrier system that moves approved specimens through a facility.",
      "example": "Only validated specimens ride the pneumatic tube system."
    },
    {
      "id": "rfid",
      "term": "RFID",
      "aliases": [
        "radio-frequency identification"
      ],
      "full": "radio-frequency identification",
      "def": "Tags read by radio waves to track items such as specimen totes.",
      "example": "RFID tracking does not replace two identifiers."
    },
    {
      "id": "emr",
      "term": "EMR",
      "aliases": [
        "electronic medical record"
      ],
      "full": "electronic medical record",
      "def": "The digital patient chart used by a health care organization.",
      "example": "The order appears in the EMR."
    },
    {
      "id": "point-of-care-testing",
      "term": "point-of-care testing",
      "aliases": [
        "point-of-care",
        "POCT"
      ],
      "full": "point-of-care testing",
      "def": "Testing done at or near the patient instead of in a central laboratory.",
      "example": "A bedside glucose meter is point-of-care testing."
    },
    {
      "id": "vasovagal-reaction",
      "term": "vasovagal reaction",
      "aliases": [],
      "full": "vasovagal reaction",
      "def": "A fainting response with pallor, sweating, nausea, or lightheadedness when blood pressure and pulse fall.",
      "example": "A pale, sweaty patient who says the room is spinning needs the draw stopped and the chair reclined."
    },
    {
      "id": "dialysis-fistula",
      "term": "dialysis fistula",
      "aliases": [
        "fistula"
      ],
      "full": "dialysis fistula",
      "def": "A surgically created connection between an artery and vein used for dialysis access; the arm is protected from routine draws.",
      "example": "Easy veins on the fistula arm do not make it an approved site."
    },
    {
      "id": "lymphedema",
      "term": "lymphedema",
      "aliases": [],
      "full": "lymphedema",
      "def": "Swelling from lymph fluid that drains poorly, a risk after lymph node removal.",
      "example": "The arm on the side of lymph node removal is avoided unless cleared."
    },
    {
      "id": "contact-precautions",
      "term": "contact precautions",
      "aliases": [],
      "full": "contact precautions",
      "def": "Gown, gloves, and equipment controls used when infection spreads by direct or indirect contact.",
      "example": "Bring only needed supplies into a contact precautions room."
    },
    {
      "id": "antisepsis",
      "term": "antisepsis",
      "aliases": [],
      "full": "antisepsis",
      "def": "Cleaning skin with an approved agent to reduce microbes before puncture.",
      "example": "Blood culture antisepsis must be allowed to dry."
    }
  ]
};
