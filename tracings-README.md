# ECG tracings: source, attribution and selection notes

## Attribution (keep this on the site)

ECG tracings are rendered from the PTB-XL dataset, used under the Creative Commons Attribution 4.0 International license (CC BY 4.0, https://creativecommons.org/licenses/by/4.0/).

> Wagner, P., Strodthoff, N., Bousseljot, R., Samek, W., & Schaeffter, T. (2022). PTB-XL, a large publicly available electrocardiography dataset (version 1.0.3). PhysioNet. RRID:SCR_007345. https://doi.org/10.13026/kfzx-aw45

Dataset page: https://physionet.org/content/ptb-xl/1.0.3/ . Changes made: 35 records were selected, their 500 Hz waveforms were plotted as 12-lead PNG images, and original quiz choices and explanations were written for this site. No waveform values were altered and no filtering was applied.

Suggested short site credit: "Real ECGs from PTB-XL (Wagner et al., PhysioNet, DOI 10.13026/kfzx-aw45), CC BY 4.0. Tracings rendered for this quiz; explanations are original."

## Disclaimer

For study only, not for diagnosis or patient care. Record labels come from the PTB-XL annotations described below. The explanations state standard ECG criteria in original words and point to the leads to inspect; they were not reviewed by a cardiologist for this site, and a single 10 second tracing does not establish a clinical diagnosis, infarct timing, or treatment. This quiz is not NHA material and is not continuing education credit.

## Rendering

- Source: PTB-XL 1.0.3 `records500` WFDB files (500 Hz, 10 seconds, 12 leads), parsed from each record header (lead names and gain read per record, 1000 units per mV).
- Layout: standard 3 by 4, columns I/II/III, aVR/aVL/aVF, V1/V2/V3, V4/V5/V6, each column the next sequential 2.5 seconds, plus a full 10 second lead II rhythm strip. This matters for ectopy and irregular rhythms: use the rhythm strip.
- Scale, also printed on every image: 25 mm/s, 10 mm/mV, 1 small box = 1 mm (0.04 s by 0.1 mV). Pink grid at 1 mm and 5 mm.
- The baseline of each lead panel may be offset vertically so the whole segment fits the panel, as ECG machines do; the scale is never changed. A programmatic check confirmed no plotted segment, rhythm strips included, falls outside its panel.
- Images are 2047 by 1661 px PNGs, so they can be zoomed on a phone. File names carry only the record number, not the diagnosis.

## Selection criteria

From `ptbxl_database.csv` (21,799 records), a record had to meet all of these:

1. `validated_by_human` is True, adult age recorded (18 to 90), and `baseline_drift`, `static_noise`, `burst_noise` and `electrodes_problems` all empty.
2. An exact, narrow SCP code set with one dominant diagnosis, for example `{CRBBB: 100, SR}`, `{PACE: 100}`, `{LVH: 100, VCLVH, SR}` or `{IMI: 100, SR}` (one inferior MI also carries the supporting QWAVE form code). Records with a second diagnosis, ischemic ST/T codes, fascicular blocks, atrial enlargement and similar extras were excluded. No pacemaker flag except in the paced group, and no extra beats except in the PVC group.
3. Diagnostic likelihood 100 where PTB-XL gives one. PTB-XL sets likelihood to 0 when it is unknown, which is usual for rhythm statements, so sinus tachycardia, sinus bradycardia and one atrial fibrillation record could not be screened that way. Those were instead required to be human validated, have the exact code set, and pass a measurement from the signal itself: rate from detected beats (tachycardia 103 and 109/min, bradycardia 43 and 48/min) and R-R variability (atrial fibrillation coefficient of variation 0.22 to 0.32, versus about 0.01 to 0.05 for the regular rhythms). The PVC records carry `PVC: 100` with `NORM: 50`, which is how this dataset codes an otherwise unremarkable tracing with ectopy; the ectopic beats were confirmed on the rhythm strip.
4. Visual screening of candidate strips and rendered 12-leads. Metadata-clean records were still rejected when the 500 Hz signal showed mains or muscle noise, a tiny lead II, or an unclear pattern (for example a WPW candidate with heavy V2 noise, and an LVH candidate whose report said an old anteroseptal infarct could not be excluded).

Complete (third-degree) heart block was deliberately left out. PTB-XL has 16 such records; all human-validated clean ones carry another major diagnosis such as infarction or bundle branch block, and the only single-label one is not human validated and its report text does not support the code. Atrial flutter is limited to the one clean, regular, single-label record that survived screening, and it is the hardest tracing in the set.

Sex: PTB-XL codes 0 and 1; 0 is 52 percent of the file, matching the dataset paper's 52 percent male, so 0 is shown as male and 1 as female.

Quiz writing checks: four choices per tracing, answer positions 9/8/9/9 across the four slots, correct answer is the longest choice in 9 of 35 (several of those tied), and every distractor has a why-it-does-not-fit note. Distractors were chosen so a second true statement is not offered, for example rate labels are not offered against slow conduction tracings. Infarct explanations do not date the infarct from Q waves alone, and the LVH explanation says voltage is a clue, not proof.

Caveats worth knowing: record 628 has very frequent PVCs in a bigeminal pattern; record 4117 is atrial fibrillation with a fast response and one aberrantly conducted looking beat in the chest leads; the flutter record 12986 has an unusual QRS axis, so its choices are rhythm choices only.

## Records used (35)

| PTB-XL ecg_id | Quiz label | Age/sex | SCP codes in PTB-XL | Measured rate/min |
|---|---|---|---|---|
| 791 | Normal sinus rhythm | 32/female | `{'NORM': 100.0, 'SR': 0.0}` | 80.0 |
| 3487 | Sinus tachycardia | 50/male | `{'NORM': 80.0, 'STACH': 0.0}` | 109.1 |
| 19261 | Sinus bradycardia | 55/female | `{'NORM': 100.0, 'SBRAD': 0.0}` | 43.2 |
| 12056 | Atrial fibrillation | 70/male | `{'NORM': 100.0, 'AFIB': 0.0}` | 80.0 |
| 12986 | Atrial flutter | 60/male | `{'AFLT': 100.0}` | 150.0 |
| 4387 | First-degree AV block | 48/male | `{'1AVB': 100.0, 'SR': 0.0}` | 53.8 |
| 1024 | Right bundle branch block | 23/female | `{'CRBBB': 100.0, 'SR': 0.0}` | 73.2 |
| 17546 | Left bundle branch block | 67/female | `{'CLBBB': 100.0, 'SR': 0.0}` | 56.1 |
| 532 | Inferior myocardial infarction | 73/female | `{'IMI': 100.0, 'SR': 0.0}` | 78.4 |
| 12605 | Anteroseptal myocardial infarction | 72/female | `{'ASMI': 100.0, 'SR': 0.0}` | 72.3 |
| 3425 | Left ventricular hypertrophy | 57/male | `{'LVH': 100.0, 'VCLVH': 0.0, 'SR': 0.0}` | 61.9 |
| 11889 | Wolff-Parkinson-White pattern | 55/male | `{'WPW': 100.0, 'SR': 0.0}` | 59.4 |
| 8967 | Ventricular paced rhythm | 70/female | `{'PACE': 100.0}` | 70.6 |
| 17300 | Sinus rhythm with PVCs | 73/female | `{'NORM': 50.0, 'PVC': 100.0, 'SR': 0.0}` | 69.8 |
| 3197 | Normal sinus rhythm | 38/male | `{'NORM': 100.0, 'SR': 0.0}` | 70.6 |
| 15908 | Sinus tachycardia | 69/female | `{'NORM': 100.0, 'STACH': 0.0}` | 103.4 |
| 4474 | Sinus bradycardia | 60/male | `{'NORM': 80.0, 'SBRAD': 0.0}` | 47.6 |
| 15834 | Atrial fibrillation | 82/female | `{'AFIB': 100.0}` | 70.2 |
| 6727 | First-degree AV block | 28/female | `{'1AVB': 100.0, 'SR': 0.0}` | 64.9 |
| 5451 | Right bundle branch block | 69/female | `{'CRBBB': 100.0, 'SR': 0.0}` | 71.4 |
| 2940 | Left bundle branch block | 74/male | `{'CLBBB': 100.0, 'SR': 0.0}` | 64.5 |
| 11125 | Inferior myocardial infarction | 62/female | `{'IMI': 100.0, 'QWAVE': 0.0, 'SR': 0.0}` | 88.2 |
| 1440 | Anteroseptal myocardial infarction | 48/female | `{'ASMI': 100.0, 'SR': 0.0}` | 65.2 |
| 4206 | Left ventricular hypertrophy | 31/male | `{'LVH': 100.0, 'VCLVH': 0.0, 'SR': 0.0}` | 71.4 |
| 9795 | Wolff-Parkinson-White pattern | 48/male | `{'WPW': 100.0, 'SR': 0.0}` | 50.8 |
| 2664 | Ventricular paced rhythm | 75/female | `{'PACE': 100.0}` | 80.0 |
| 7045 | Sinus rhythm with PVCs | 65/male | `{'NORM': 50.0, 'PVC': 100.0, 'SR': 0.0}` | 63.8 |
| 5452 | Normal sinus rhythm | 51/male | `{'NORM': 100.0, 'SR': 0.0}` | 63.2 |
| 4117 | Atrial fibrillation | 39/male | `{'AFIB': 100.0}` | 139.5 |
| 19211 | First-degree AV block | 34/female | `{'1AVB': 100.0, 'SR': 0.0}` | 83.3 |
| 11614 | Right bundle branch block | 63/male | `{'CRBBB': 100.0, 'SR': 0.0}` | 65.2 |
| 8332 | Left bundle branch block | 70/male | `{'CLBBB': 100.0, 'SR': 0.0}` | 63.5 |
| 10157 | Inferior myocardial infarction | 79/female | `{'IMI': 100.0, 'SR': 0.0}` | 83.3 |
| 6795 | Anteroseptal myocardial infarction | 50/male | `{'ASMI': 100.0, 'SR': 0.0}` | 58.3 |
| 628 | Sinus rhythm with PVCs | 80/male | `{'NORM': 50.0, 'PVC': 100.0, 'SR': 0.0}` | 63.8 |

Measured rate is 60 divided by the median detected R-R interval, so for atrial fibrillation and frequent PVCs it is a median, not a steady rate.

Counts: Normal sinus rhythm 3, Sinus tachycardia 2, Sinus bradycardia 2, Atrial fibrillation 3, Atrial flutter 1, First-degree AV block 3, Right bundle branch block 3, Left bundle branch block 3, Inferior myocardial infarction 3, Anteroseptal myocardial infarction 3, Left ventricular hypertrophy 2, Wolff-Parkinson-White pattern 2, Ventricular paced rhythm 2, Sinus rhythm with PVCs 3.
