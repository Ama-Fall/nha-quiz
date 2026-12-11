/* Original practice questions. Stable ids: never renumber or reuse an id;
   append new questions with new ids so saved progress keeps working.
   Glossary merges both subjects; the engine de-duplicates repeated terms
   (HIPAA appears in both source lists, 109 entries become 108). */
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
      "title": "Skills Challenges",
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
    }
  ]
};
