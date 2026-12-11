'use strict';
/* Local engine tests: node test-engine.js
   Core logic plus a small document stub that really runs app.js and
   clicks through rounds, power-ups, the shop, tracings and a reload. */
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const C = require('./app.js');
let n = 0;
function ok(cond, name) { assert(cond, name); n++; console.log('ok -', name); }

/* catalogue and economy */
ok(C.SHOP_ITEMS.length === 76, '76 cosmetics');
ok(C.POWER_UPS.length === 8, '8 power-ups');
ok(new Set(C.SHOP_ITEMS.map(i => i.id)).size === 76, 'cosmetic ids unique');
ok(Object.keys(C.SLOT_LABELS).length === 10, '10 shop slots');
let s = C.defaultSave(), coins = 0, xp = 0;
for (let i = 0; i < 7; i++) { const r = C.applyAnswer(s, true, 'q' + i, '2026-12-11'); coins += r.coins; xp += r.xp; }
for (let i = 7; i < 10; i++) { const r = C.applyAnswer(s, false, 'q' + i, '2026-12-11'); coins += r.coins; xp += r.xp; }
const bonus = C.finishRoundRewards(s, 7, 10);
ok(coins === 40 && bonus.coins === 14 && s.coins === 54, 'Quick 10 at 7/10 in one streak = 54 coins');
ok(xp === 97, 'that Quick 10 = 97 experience points');
let s2 = C.defaultSave();
for (let i = 0; i < 10; i++) C.applyAnswer(s2, true, 'p' + i, '2026-12-11');
ok(C.finishRoundRewards(s2, 10, 10).coins === 24 && s2.coins === 89, 'perfect Quick 10 = 89 coins');
ok(Math.min(...C.SHOP_ITEMS.filter(i => i.price).map(i => i.price)) === 25, 'cheapest paid cosmetic 25');
ok(C.buyItem(s, 'top-navy').ok && s.equipped.top === 'top-navy' && s.coins === 29, 'one session buys and wears scrubs');
ok(C.levelInfo(100).level === 2 && C.levelInfo(249).level === 2 && C.levelInfo(250).level === 3, 'level curve');

/* power-ups */
s = C.defaultSave();
ok(C.activatePowerUp(s, 'double-xp').ok && C.applyAnswer(s, true, 'a', '2026-12-11').xp === 20, 'double points');
ok(!C.activatePowerUp(s, 'double-xp').ok === false, 'second double can arm after use');
ok(C.activatePowerUp(s, 'challenge').reason === 'multiplier', 'one multiplier at a time');
s = C.defaultSave(); C.activatePowerUp(s, 'challenge');
let r = C.applyAnswer(s, false, 'a', '2026-12-11');
ok(r.xp === 0 && r.coins === 0 && s.coins === 0, 'challenge wrong pays nothing and takes nothing owned');
s = C.defaultSave(); C.activatePowerUp(s, 'challenge');
r = C.applyAnswer(s, true, 'a', '2026-12-11');
ok(r.xp === 30 && r.coins === 15, 'challenge right = triple points + 10 bonus coins');
s = C.defaultSave();
let e = C.useElimination(s, 'fifty-fifty', 4, 2, [], () => 0);
ok(e.ok && e.removed.length === 2 && !e.removed.includes(2), '50/50 removes 2 wrong, never correct');
s = C.defaultSave();
e = C.useElimination(s, 'fifty-fifty', 4, 2, [0], () => 0);
ok(e.removed.length === 1, 'elimination always leaves a wrong choice standing');
s = C.defaultSave(); s.streak = 6; C.activatePowerUp(s, 'streak-shield');
ok(C.applyAnswer(s, false, 'a', '2026-12-11').shieldUsed && s.streak === 6, 'streak shield');
s = C.defaultSave(); C.activatePowerUp(s, 'coin-rush');
ok(C.applyAnswer(s, true, 'a', '2026-12-11').coins === 9, 'coin rush +4');
s = C.defaultSave(); C.activatePowerUp(s, 'xp-boost');
ok(C.applyAnswer(s, true, 'a', '2026-12-11').xp === 15, 'points boost +50 percent');
s = C.defaultSave(); s.spendableXP = 97; s.lifetimeXP = 97;
ok(C.exchangeXP(s, 'all').coins === 19 && s.lifetimeXP === 97, 'exchange 5 for 1, lifetime untouched');

/* data, missed, glossary, backup, character */
global.window = {};
eval(fs.readFileSync(path.join(__dirname, 'data.js'), 'utf8'));
eval(fs.readFileSync(path.join(__dirname, 'tracings.js'), 'utf8'));
eval(fs.readFileSync(path.join(__dirname, 'flashcards.js'), 'utf8'));
eval(fs.readFileSync(path.join(__dirname, 'visuals.js'), 'utf8'));
const data = C.normalizeData(global.window.QUIZ_DATA);
const realTracings = C.normalizeTracings(global.window.TRACINGS);
ok(data.chapters.length === 10 && data.questions.length === 304 && !data.placeholder &&
   !global.window.QUIZ_DATA.placeholder, 'real data loads: 10 modules, 304 questions, no placeholder flag');
ok(C.poolForMode(data, [], 'ekg').length === 94 && C.poolForMode(data, [], 'phlebotomy').length === 210, 'subject pools 94 + 210');
ok(C.poolForMode(data, [], 'module', 'cpt7').length === 30, 'module pool');
ok(C.normalizeTracings(undefined).length === 0, 'absent tracings tolerated');
s = C.defaultSave(); C.applyAnswer(s, false, data.questions[0].id, '2026-12-11');
ok(C.poolForMode(data, [], 'missed', null, s.missed).length === 1, 'retry missed pool');
C.applyAnswer(s, true, data.questions[0].id, '2026-12-11');
ok(s.missed.length === 0, 'right answer clears missed');
const idx = C.buildTermIndex(data.glossary);
ok(C.linkTerms('An electrocardiogram test', idx, C.termMatcher(idx)).includes('data-action="term"'), 'glossary links');

/* ---------- real-content integration (Dec 11, 2026) ----------
   Exact counts on purpose: when questions are added later, update these
   numbers in the same change (see README) so a silent drop never passes. */
const EXPECTED_MODULES = { ekg1: 30, ekg2: 33, ekg3: 31, cpt1: 30, cpt2: 30,
  cpt3: 30, cpt4: 30, cpt5: 30, cpt6: 30, cpt7: 30 };
ok(data.chapters.every(c => data.questions.filter(q => q.chapter === c.id).length === EXPECTED_MODULES[c.id]) &&
   data.questions.every(q => EXPECTED_MODULES[q.chapter] &&
     q.subject === data.chapters.find(c => c.id === q.chapter).subject),
  'module counts ekg 30/33/31, phlebotomy 30 each, subjects match modules');
ok(data.chapters.map(c => c.id + ':' + c.number + ':' + c.title).join('|') ===
  'ekg1:1:Safety, Compliance and Coordinated Patient Care|ekg2:2:EKG Acquisition|' +
  'ekg3:3:EKG Analysis and Interpretation|cpt1:1:Fundamentals of Phlebotomy|' +
  'cpt2:2:Safety and Compliance|cpt3:3:Patient Preparation|cpt4:4:Routine Blood Collections|' +
  'cpt5:5:Special Collections|cpt6:6:Processing|cpt7:7:Original Skills Scenarios',
  'module ids, numbers and titles exact');
ok(realTracings.length === 35 && C.poolForMode(data, realTracings, 'tracings').length === 35,
  '35 real ECG tracings in the tracing pool');
ok(new Set(data.questions.concat(realTracings).map(q => q.id)).size === 339,
  'no id collisions across 304 questions + 35 tracings');
ok(data.questions.concat(realTracings).every(q => q.choices.length === 4 &&
     new Set(q.choices).size === 4 && q.why && Array.isArray(q.wrong) && q.wrong.length === 4 &&
     q.wrong[q.answer] === null &&
     q.wrong.every((w, i) => i === q.answer || (typeof w === 'string' && w.trim()))),
  'every item: 4 distinct choices, why, and a why-wrong for all 3 distractors');
ok(global.window.QUIZ_DATA.glossary.length === 160 && data.glossary.length === 159 &&
   data.glossary.filter(g => g.term.toLowerCase() === 'hipaa').length === 1,
  'glossary 160 merged entries de-duplicate to 159 (HIPAA once)');
ok(realTracings.every(t => {
    const f = path.join(__dirname, t.image);
    return /^tracings\/ecg-\d+\.png$/.test(t.image) && fs.existsSync(f) &&
      fs.statSync(f).size > 50000 &&
      fs.readFileSync(f).subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10]));
  }) && fs.readdirSync(path.join(__dirname, 'tracings')).filter(f => f.endsWith('.png')).length === 35,
  'all 35 tracing PNGs exist on disk, no extras, valid PNG signatures');
function lengthAudit(items) {
  const a = { n: items.length, longest: 0, uniqueLongest: 0, shortest: 0, uniqueShortest: 0,
              positions: [0, 0, 0, 0] };
  items.forEach(q => {
    const lens = q.choices.map(c => c.length), mine = lens[q.answer];
    a.positions[q.answer]++;
    if (mine === Math.max(...lens)) { a.longest++; if (lens.filter(x => x === mine).length === 1) a.uniqueLongest++; }
    if (mine === Math.min(...lens)) { a.shortest++; if (lens.filter(x => x === mine).length === 1) a.uniqueShortest++; }
  });
  return a;
}
const auditQ = lengthAudit(data.questions), auditT = lengthAudit(realTracings);
console.log('   answer-length audit, 304 questions:', JSON.stringify(auditQ));
console.log('   answer-length audit, 35 tracings: ', JSON.stringify(auditT));
ok(JSON.stringify(auditQ) === JSON.stringify({ n: 304, longest: 78, uniqueLongest: 59,
     shortest: 95, uniqueShortest: 73, positions: [75, 76, 77, 76] }),
  '304 audit: correct longest 78 (59 unique), shortest 95 (73 unique), positions 75/76/77/76');
ok(JSON.stringify(auditT) === JSON.stringify({ n: 35, longest: 9, uniqueLongest: 0,
     shortest: 11, uniqueShortest: 8, positions: [9, 8, 9, 9] }),
  'tracing audit: correct longest 9 (0 unique, all ties), shortest 11 (8 unique), positions 9/8/9/9');
/* Tappable definitions on the real content, rendered exactly as app.js does:
   pre-answer the item suppression plus per-choice dominant terms, after
   answering no suppression at all. */
const realIdx = C.buildTermIndex(data.glossary), realMatch = C.termMatcher(realIdx);
const termButtons = h => (h.match(/data-action="term"/g) || []).length;
function termStats(items, hasQuestion) {
  const st = { heldBackItems: 0, questionPre: 0, questionPost: 0, choicePre: 0,
               choicePost: 0, explanations: 0, leaks: 0 };
  items.forEach(it => {
    const sup = C.suppressedTermsForItem(it, realIdx);
    if (Object.keys(sup).length) st.heldBackItems++;
    let pre = '';
    if (hasQuestion) {
      pre += C.linkTerms(it.q, realIdx, realMatch, sup);
      st.questionPre += termButtons(C.linkTerms(it.q, realIdx, realMatch, sup));
      st.questionPost += termButtons(C.linkTerms(it.q, realIdx, realMatch));
    }
    it.choices.forEach(c => {
      const held = Object.assign({}, sup, C.dominantTerms(c, realIdx));
      pre += C.linkTerms(c, realIdx, realMatch, held);
      st.choicePre += termButtons(C.linkTerms(c, realIdx, realMatch, held));
      st.choicePost += termButtons(C.linkTerms(c, realIdx, realMatch));
    });
    st.explanations += termButtons(C.linkTerms(it.why, realIdx, realMatch));
    it.wrong.forEach(w => { if (w) st.explanations += termButtons(C.linkTerms(w, realIdx, realMatch)); });
    (pre.match(/data-term="([^"]+)"/g) || []).forEach(attr => {
      const g = realIdx[attr.slice(11, -1)];
      if (g && sup[g.id]) st.leaks++;
    });
  });
  return st;
}
const tsQ = termStats(data.questions, true), tsT = termStats(realTracings, false);
console.log('   tappable terms, 304 questions:', JSON.stringify(tsQ));
console.log('   tappable terms, 35 tracings: ', JSON.stringify(tsT));
ok(tsQ.heldBackItems === 18 && tsQ.questionPre === 183 && tsQ.questionPost === 189 &&
   tsQ.choicePre === 302 && tsQ.choicePost === 344 && tsQ.explanations === 454 && tsQ.leaks === 0,
  'real questions: terms tappable in questions/choices/explanations, 18 held back, zero answer leaks');
ok(tsT.choicePre === 18 && tsT.choicePost === 106 && tsT.explanations === 187 && tsT.leaks === 0,
  'real tracings: bare diagnoses held back pre-answer (18), all link after (106), zero leaks');
const indexHtml = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const appJs = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');
const tracingsReadme = fs.readFileSync(path.join(__dirname, 'tracings-README.md'), 'utf8');
ok(['Wagner et al. 2022', 'PTB-XL 1.0.3', '10.13026/kfzx-aw45', 'CC BY 4.0',
    'not reviewed by a cardiologist'].every(t => indexHtml.includes(t) && appJs.includes(t)) &&
   tracingsReadme.includes('10.13026/kfzx-aw45') && tracingsReadme.includes('Selection criteria'),
  'PTB-XL credit + disclaimer visible in footer and tracing mode, full README shipped');

/* ---------- flashcards (added Dec 11, 2026) ---------- */
const cards = C.normalizeFlashcards(global.window.FLASHCARDS, data.chapters);
const EXPECTED_CARDS = { ekg1: 18, ekg2: 22, ekg3: 21, cpt1: 14, cpt2: 13, cpt3: 12,
  cpt4: 15, cpt5: 13, cpt6: 13, cpt7: 13 };
ok(cards.length === 154 &&
   cards.filter(c => c.subject === 'ekg').length === 61 &&
   cards.filter(c => c.subject === 'phlebotomy').length === 93,
  '154 flashcards, 61 electrocardiogram + 93 phlebotomy');
ok(Object.keys(EXPECTED_CARDS).every(id =>
     C.flashcardDeck(cards, id, {}).length === EXPECTED_CARDS[id]) &&
   cards.every(c => EXPECTED_CARDS[c.chapter] && c.front && c.back &&
     c.subject === data.chapters.find(x => x.id === c.chapter).subject),
  'card modules 18/22/21 and 14/13/12/15/13/13/13, subjects match modules');
ok(new Set(cards.map(c => c.id)).size === 154 &&
   cards.every(c => /^fc-(ekg|cpt)-[a-z0-9-]+$/.test(c.id)) &&
   !cards.some(c => data.questions.concat(realTracings).some(q => q.id === c.id)),
  'flashcard ids stable, unique, and clear of question and tracing ids');
ok(C.flashcardDeck(cards, 'all', {}).length === 154 &&
   C.flashcardDeck(cards, 'ekg', {}).length === 61 &&
   C.flashcardDeck(cards, 'phlebotomy', {}).length === 93 &&
   C.flashcardDeck(cards, 'learning', {}).length === 0 &&
   C.flashcardDeck(cards, 'learning',
     { 'fc-ekg-v1': 'learning', 'fc-cpt-gray': 'learning', 'fc-ekg-v2': 'know' })
     .map(c => c.id).join(',') === 'fc-ekg-v1,fc-cpt-gray',
  'filters: all, both subjects, module, and the still-learning review deck');
const shuffled = C.shuffle(C.flashcardDeck(cards, 'ekg', {}), () => 0);
ok(shuffled.length === 61 && new Set(shuffled.map(c => c.id)).size === 61 &&
   shuffled.map(c => c.id).join() !== C.flashcardDeck(cards, 'ekg', {}).map(c => c.id).join(),
  'shuffle is a real permutation: same 61 cards, different order');
let fs1 = C.defaultSave();
C.markFlashcard(fs1, 'fc-ekg-v1', 'learning'); C.markFlashcard(fs1, 'fc-cpt-gray', 'know');
ok(JSON.stringify(C.flashcardCounts(cards, fs1.flashcards)) ===
     JSON.stringify({ total: 154, know: 1, learning: 1, unmarked: 152 }) &&
   C.decodeBackup(C.encodeBackup(fs1)).flashcards['fc-ekg-v1'] === 'learning',
  'know it / still learning counts, and marks ride in the backup code');
/* A save and a backup code written before flashcards existed. */
const oldSave = C.sanitizeSave({ version: 1, coins: 57, lifetimeXP: 240, missed: ['ekg1-q01'] });
const oldCode = Buffer.from(JSON.stringify({ marker: 'nha-ekg-phlebotomy-quiz-backup-v1',
  save: { version: 1, coins: 57, lifetimeXP: 240, totalAnswered: 19 } })).toString('base64url');
const oldRestored = C.decodeBackup(oldCode);
ok(oldSave.coins === 57 && oldSave.missed.length === 1 &&
   JSON.stringify(oldSave.flashcards) === '{}' &&
   oldRestored && oldRestored.coins === 57 && oldRestored.totalAnswered === 19 &&
   JSON.stringify(oldRestored.flashcards) === '{}' &&
   JSON.stringify(C.sanitizeSave({ flashcards: 'junk' }).flashcards) === '{}' &&
   JSON.stringify(C.sanitizeSave({ flashcards: { a: 'bogus', b: 'know' } }).flashcards) === '{"b":"know"}',
  'old saves and old backup codes without flashcard state still load intact');
let frontTerms = 0, backTerms = 0, cardLeaks = 0;
cards.forEach(c => {
  const sup = C.suppressedTermsForCard(c, realIdx);
  const front = C.linkTerms(c.front, realIdx, realMatch, sup);
  frontTerms += termButtons(front);
  backTerms += termButtons(C.linkTerms(c.back, realIdx, realMatch));
  (front.match(/data-term="([^"]+)"/g) || []).forEach(attr => {
    const g = realIdx[attr.slice(11, -1)];
    if (g && sup[g.id]) cardLeaks++;
  });
});
console.log('   tappable terms, 154 flashcards: front ' + frontTerms + ', back ' + backTerms);
ok(frontTerms === 12 && backTerms === 135 && cardLeaks === 0 &&
   !C.linkTerms(cards.find(c => c.id === 'fc-ekg-pr-interval').front, realIdx, realMatch,
      C.suppressedTermsForCard(cards.find(c => c.id === 'fc-ekg-pr-interval'), realIdx))
      .includes('data-action="term"') &&
   !C.linkTerms(cards.find(c => c.id === 'fc-cpt-order-of-draw').front, realIdx, realMatch,
      C.suppressedTermsForCard(cards.find(c => c.id === 'fc-cpt-order-of-draw'), realIdx))
      .includes('data-action="term"'),
  'card fronts link only safe incidental terms (12), backs link in full (135), zero leaks');
const stylesCss = fs.readFileSync(path.join(__dirname, 'styles.css'), 'utf8');
ok(indexHtml.includes('id="tab-flashcards"') && indexHtml.includes('flashcards.js') &&
   stylesCss.includes('body.reduced-motion .flashcard{animation:none}') &&
   stylesCss.includes('@media (prefers-reduced-motion:reduce)') &&
   fs.readFileSync(path.join(__dirname, 'sw.js'), 'utf8').includes('flashcards.js'),
  'flashcards tab shipped, reduced motion kills the flip, offline precache updated');

/* schematic diagrams and the visual leak rule */
const VIS = global.window.QUIZ_VISUALS;
const diagramIds = Object.keys(VIS.diagrams);
ok(diagramIds.length === 36 && Object.keys(VIS.questions).length === 240 &&
   Object.keys(VIS.flashcards).length === 119,
  '36 original diagrams on 240 questions and 119 flashcards');
ok(diagramIds.every(id => { const d = VIS.diagrams[id], L = d.svg(true), B = d.svg(false);
     return d.title && d.alt && d.blankAlt && d.caption &&
       L.startsWith('<svg viewBox="0 0 520 360"') && B.startsWith('<svg viewBox="0 0 520 360"') &&
       L.endsWith('</svg>') && B.endsWith('</svg>') && !/NaN|undefined/.test(L + B) &&
       L.includes('<text') && !B.includes('<text') && !B.includes('<title'); }),
  'every blank diagram has zero text, every labelled one is labelled, alt text present');
ok(Object.entries(VIS.questions).every(([id, a]) =>
     data.questions.some(q => q.id === id) && VIS.diagrams[a.pre] && VIS.diagrams[a.post]) &&
   Object.entries(VIS.flashcards).every(([id, a]) =>
     cards.some(c => c.id === id) && VIS.diagrams[a.pre] && VIS.diagrams[a.post]),
  'visual assignments point at real stable ids and real diagrams, pre and post fields explicit');
ok(!/#5cc8ff|#9b7ed9|#2e9e6b|#d9a441/i.test(VIS.diagrams.order.svg(false)) &&
   !/#5cc8ff|#9b7ed9|#2e9e6b|#d9a441/i.test(VIS.diagrams.additives.svg(false)),
  'blank tube diagrams carry no cap colours, so sequence and additives cannot be read off');
ok(!/#5cc8ff|#9b7ed9|#2e9e6b|#d9a441|#ff6b5e/i.test(VIS.diagrams.collectionDetails.svg(false)) &&
   !/#ff6b5e|#ffc857|#5cc8ff/i.test(VIS.diagrams.leadSystem.svg(false)) &&
   !/#c94b50|#ffc857|#5cc8ff/i.test(VIS.diagrams.abo.svg(false)) &&
   ['ekg1-q24', 'ekg2-q31', 'ekg3-q25', 'cpt1-q09', 'cpt5-q14', 'cpt6-q15']
     .every(id => VIS.questions[id]) &&
   !VIS.questions['cpt2-q11'] && !VIS.questions['cpt3-q12'],
  'coverage blanks carry no cap, lead, or antigen colors; policy questions stay text only');
ok(data.questions.find(q => q.id === 'ekg1-q24').choices[
     data.questions.find(q => q.id === 'ekg1-q24').answer].includes('100 to 120') &&
   data.questions.find(q => q.id === 'ekg1-q24').why.includes('2.4 inches'),
  'CPR uses current AHA rate and depth limits, not older open-ended values');
ok(data.questions.find(q => q.id === 'ekg2-q33').why.includes('left posterior axillary') &&
   data.questions.find(q => q.id === 'ekg2-q33').why.includes('midscapular') &&
   data.questions.find(q => q.id === 'ekg2-q33').why.includes('left paraspinal') &&
   data.questions.find(q => q.id === 'ekg2-q33').why.includes('same horizontal level as V6') &&
   data.questions.find(q => q.id === 'ekg2-q33').why.includes('relabeled V7 to V9') &&
   data.questions.find(q => q.id === 'ekg3-q31').q.includes('ST depression in V1 to V3') &&
   data.questions.find(q => q.id === 'ekg3-q31').why.includes('0.5 millimeters or more') &&
   cards.some(c => c.id === 'fc-ekg-posterior-leads') &&
   data.glossary.some(g => g.id === 'posterior-leads') &&
   VIS.questions['ekg2-q33'].pre === 'posteriorLeads' &&
   VIS.questions['ekg3-q31'].post === 'posteriorLeads' &&
   VIS.flashcards['fc-ekg-posterior-leads'].pre === 'posteriorLeads' &&
   !/#2fd4c4|#ffc857|#ff8a70|#5cc8ff|#4fe3b1|#ff6b5e/i.test(VIS.diagrams.posteriorLeads.svg(false)) &&
   VIS.diagrams.posteriorLeads.svg(true).includes('V7 axillary') &&
   VIS.diagrams.posteriorLeads.svg(true).includes('patient left'),
  'posterior leads: verified landmarks, V6 level, relabeling, indication, blank back has no dots or colors');
ok(indexHtml.includes('visuals.js') &&
   fs.readFileSync(path.join(__dirname, 'sw.js'), 'utf8').includes('visuals.js') &&
   stylesCss.includes('.diagram-grid') && stylesCss.includes('.quiz-visual-art svg{width:100%'),
  'visuals shipped, precached offline, diagrams scale to phone width');

s.coins = 123; s.equipped.top = 'top-teal';
ok(C.decodeBackup(C.encodeBackup(s)).coins === 123, 'backup round trip');
ok(C.decodeBackup('not a code') === null, 'bad backup rejected');
ok(C.SAVE_KEY === 'nha-ekg-phlebotomy-quiz-save-v1', 'new save key');
const svg = C.characterSVG(Object.assign({}, C.DEFAULT_EQUIPPED,
  { coat: 'coat-lab', head: 'head-pulse', accessory: 'kit-mentor', background: 'bg-monitor', bag: 'bag-geo' }), { uid: 't' });
ok(svg.startsWith('<svg') && svg.length > 5000, 'detailed layered character renders');
C.SHOP_ITEMS.forEach(i => {
  const eq = Object.assign({}, C.DEFAULT_EQUIPPED); eq[i.slot] = i.id;
  assert(C.characterSVG(eq, { uid: 'x' + i.id.replace(/-/g, '') }).includes('</svg>'), i.id);
});
ok(true, 'every cosmetic renders on the character');

/* ---------- document stub: real clicks through app.js ---------- */
function makeSite(storage, tracings, customData) {
  const els = {};
  function el(id) {
    if (!els[id]) els[id] = { id, innerHTML: '', textContent: '', value: '', hidden: false, style: { setProperty() {} },
      dataset: {}, classList: { toggle() {}, add() {} }, setAttribute() {}, removeAttribute() {},
      listeners: {}, addEventListener(name, fn) { this.listeners[name] = fn; },
      focus() {}, select() {}, appendChild() {}, remove() {} };
    return els[id];
  }
  let clickHandler = null, keyHandler = null;
  const ctx = {
    console, setTimeout, clearTimeout, TextEncoder, TextDecoder, btoa, atob, Map, Set, Date, Math, JSON,
    localStorage: { getItem: k => storage[k] || null, setItem: (k, v) => { storage[k] = v; } },
    navigator: {}, location: { protocol: 'file:' },
    document: {
      getElementById: id => (['reduced-motion','tracing-frame','tracing-img','zoom-level','glossary-search','glossary-list'].includes(id))
        ? (els.app.innerHTML.includes('id="' + id + '"') ? el(id) : null) : el(id),
      documentElement: { style: { setProperty() {} } },
      body: { classList: { toggle() {} }, appendChild() {} },
      createElement: () => el('made' + Math.random()),
      addEventListener: (name, fn) => { if (name === 'click') clickHandler = fn; if (name === 'keydown') keyHandler = fn; }
    },
    matchMedia: () => ({ matches: false }), scrollTo() {}, confirm: () => true
  };
  ctx.window = ctx; ctx.globalThis = ctx;
  vm.createContext(ctx);
  if (customData) ctx.QUIZ_DATA = customData;
  else vm.runInContext(fs.readFileSync(path.join(__dirname, 'data.js'), 'utf8'), ctx);
  if (tracings === undefined && !customData)
    vm.runInContext(fs.readFileSync(path.join(__dirname, 'tracings.js'), 'utf8'), ctx);
  else if (tracings) ctx.TRACINGS = tracings;
  if (!customData) { vm.runInContext(fs.readFileSync(path.join(__dirname, 'flashcards.js'), 'utf8'), ctx);
    vm.runInContext(fs.readFileSync(path.join(__dirname, 'visuals.js'), 'utf8'), ctx); }
  vm.runInContext(fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8'), ctx);
  /* click(dataset, rowIndex): a real button, optionally sitting inside a
     choice row, so closest() finds the button for [data-action] and the
     row for .choice. rowClick(i): the plain part of a choice row. */
  function click(dataset, rowIndex) {
    const target = { id: '', dataset, disabled: false,
      closest: sel => sel.includes('data-action') ? target
        : (rowIndex == null ? null : { dataset: { choice: String(rowIndex) } }) };
    clickHandler({ target });
  }
  function rowClick(i) {
    const target = { id: '', dataset: {}, disabled: false,
      closest: sel => sel.includes('data-action') ? null : { dataset: { choice: String(i) } } };
    clickHandler({ target });
  }
  function cardClick() {
    const target = { id: '', dataset: {}, disabled: false,
      closest: sel => sel.includes('.flashcard') ? { dataset: {} } : null };
    clickHandler({ target });
  }
  function key(k) { keyHandler({ key: k, target: { tagName: 'BODY' }, preventDefault() {} }); }
  return { els, click, rowClick, cardClick, key, html: () => els.app.innerHTML };
}
function choiceIndex(html, wanted) {
  const parts = html.split('data-action="answer" data-index="').slice(1);
  for (const p of parts) if (p.includes(wanted) && p.indexOf(wanted) < 400) return Number(p[0]);
  throw new Error('choice not found: ' + wanted);
}

/* The round shuffles questions and choices, so find the correct displayed
   choice by matching the rendered aria labels back to the real data. */
function realCorrectIndex(html) {
  const unesc = t => t.replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  const shown = [...html.matchAll(/aria-label="Choose [A-D]: ([^"]*)"/g)].map(m => unesc(m[1]));
  const q = data.questions.find(x => shown.length === 4 && shown.every(c => x.choices.includes(c)));
  if (!q) throw new Error('rendered choices do not match any real question: ' + shown.join(' | '));
  return shown.indexOf(q.choices[q.answer]);
}
let storage = {};
let site = makeSite(storage);
ok(site.html().includes('Quick 10') && site.html().includes('Retry Missed') &&
   site.html().includes('Original Skills Scenarios') &&
   site.html().includes('not National Healthcareer Association challenge content') && site.html().includes('Real ECG Tracings') &&
   !site.html().includes('Placeholder questions'),
   'home modes with real data, tracing mode present, no placeholder notice');
site.click({ action: 'start', mode: 'quick' });
ok(!site.html().includes('Why your answer is wrong') && !site.html().includes('other choices are wrong'),
   'no teaching leaked before answering');
site.click({ action: 'power', id: 'second-chance' });
let correct = realCorrectIndex(site.html());
site.click({ action: 'answer', index: String((correct + 1) % 4) });
ok(site.html().includes('Second Chance caught') &&
   JSON.parse(storage[C.SAVE_KEY]).totalAnswered === 0, 'second chance catches, records nothing');
site.click({ action: 'answer', index: String(correct) });
ok(site.html().includes('Correct') && site.html().includes('Why the other choices are wrong'),
   'correct answer plus expandable others');
site.click({ action: 'next' });
correct = realCorrectIndex(site.html());
site.click({ action: 'answer', index: String((correct + 1) % 4) });
ok(site.html().includes('Why your answer is wrong') &&
   site.html().includes('Why the correct answer is right') &&
   !site.html().includes('It does not match the standard criteria for this question.'),
   'specific why-wrong for the picked real answer, not the fallback');
for (let i = 0; i < 8; i++) {
  site.click({ action: 'next' });
  site.click({ action: 'answer', index: String(realCorrectIndex(site.html())) });
}
site.click({ action: 'next' });
ok(site.html().includes('9 of 10') && site.html().includes('finishing bonus'), 'results after Quick 10');
let saved = JSON.parse(storage[C.SAVE_KEY]);
ok(saved.history.length === 1 && saved.missed.length === 1 && saved.coins > 25, 'history, missed and coins saved');
site.click({ action: 'nav', screen: 'shop' });
ok(site.html().includes('76 cosmetics and 8 power-ups'), 'shop renders');
site.click({ action: 'buy', id: 'top-navy' });
ok(JSON.parse(storage[C.SAVE_KEY]).equipped.top === 'top-navy', 'shop purchase worn and saved');
site.click({ action: 'slot', slot: 'powerups' });
ok(site.html().includes('Clinical Challenge') && site.html().includes('Coin Rush'), 'power-up shop');
site.click({ action: 'nav', screen: 'profile' });
ok(site.html().includes('backup code') && site.html().includes('Module accuracy'), 'progress and backup');
const before = storage[C.SAVE_KEY];
site = makeSite(storage);
ok(storage[C.SAVE_KEY] === before && site.els.stats.innerHTML.includes(String(JSON.parse(before).lifetimeXP)),
   'reload persistence');


/* real Study tab and a real tracing round, zoom included */
site.click({ action: 'nav', screen: 'study' });
ok(site.html().includes('159 clinical terms') &&
   (site.html().match(/class="glossary-card"/g) || []).length === 159 &&
   site.html().includes('data-action="term"'),
  'Study tab lists all 159 definitions with tappable terminology inside them');
site.click({ action: 'nav', screen: 'home' });
site.click({ action: 'start', mode: 'tracings' });
ok(/tracings\/ecg-\d+\.png/.test(site.html()) && site.html().includes('Wagner et al. 2022') &&
   site.html().includes('10.13026/kfzx-aw45') && site.html().includes('not reviewed by a cardiologist') &&
   !site.html().includes('Recorded label'),
  'real tracing round: image, full credit, disclaimer, label hidden pre-answer');
site.click({ action: 'zoom-in' });
ok(site.els['zoom-level'].textContent === '140 percent' &&
   /scale\(1\.4\)/.test(site.els['tracing-img'].style.transform), 'zoom in to 140 percent');
for (let i = 0; i < 8; i++) site.click({ action: 'zoom-in' });
ok(site.els['zoom-level'].textContent === '500 percent', 'zoom capped at 500 percent');
site.click({ action: 'zoom-out' });
ok(site.els['zoom-level'].textContent === '357 percent', 'zoom out steps back down');
site.click({ action: 'zoom-reset' });
ok(site.els['zoom-level'].textContent === '100 percent' &&
   site.els['tracing-img'].style.transform.includes('translate(0px,0px) scale(1)'),
  'zoom reset restores 100 percent and clears pan');
site.click({ action: 'answer', index: '0' });
ok(site.html().includes('Recorded label') && site.html().includes('Why the correct answer is right'),
  'real tracing reveals recorded label and teaching after answering');

/* tracings fixture */
storage = {};
site = makeSite(storage, [{ id: 'tr1', image: 'tracings/example.png', age: 61, sex: 'Female',
  label: 'SECRET LABEL XYZ', choices: ['Choice one', 'Choice two', 'Choice three', 'Choice four'],
  answer: 1, why: 'Standard criteria explanation.', wrong: ['Reason one.', null, 'Reason three.', 'Reason four.'] }]);
ok(site.html().includes('Real ECG Tracings'), 'tracing mode appears when present');
site.click({ action: 'start', mode: 'tracings' });
ok(site.html().includes('tracings/example.png') && site.html().includes('25 millimeters per second') &&
   site.html().includes('10 millimeters per millivolt') && site.html().includes('Age 61') &&
   site.html().includes('PTB-XL') && site.html().includes('CC BY 4.0') &&
   site.html().includes('not reviewed by a cardiologist') && site.html().includes('zoom-in'),
   'tracing image, speed, gain, age, credit, disclaimer, zoom');
ok(!site.html().includes('SECRET LABEL XYZ'), 'tracing label hidden before answering');
site.click({ action: 'answer', index: String(choiceIndex(site.html(), 'Choice one')) });
ok(site.html().includes('SECRET LABEL XYZ') && site.html().includes('Reason one.'),
   'tracing label and why-wrong after answering');

/* ---------- tappable definitions everywhere (Dec 11, 2026 rule) ---------- */
const G = [
  { id: 'hemolysis', term: 'hemolysis', aliases: [], full: '', def: 'Red cells breaking open and spilling their contents.', example: 'Pink serum can follow it.' },
  { id: 'tourniquet', term: 'tourniquet', aliases: [], full: '', def: 'A band that slows venous return so a vein stands out.', example: '' },
  { id: 'serum', term: 'serum', aliases: [], full: '', def: 'The liquid left after blood clots.', example: '' },
  { id: 'qns', term: 'QNS', aliases: ['quantity not sufficient'], full: '', def: 'Not enough sample to run the test.', example: '' },
  { id: 'aliquot', term: 'aliquot', aliases: [], full: '', def: 'A measured part of a sample moved to another tube.', example: '' },
  { id: 'afib', term: 'atrial fibrillation', aliases: [], full: '', def: 'A chaotic atrial rhythm.', example: '' },
  { id: 'aflutter', term: 'atrial flutter', aliases: [], full: '', def: 'A fast organized atrial rhythm.', example: '' }
];
const gidx = C.buildTermIndex(G), gmatch = C.termMatcher(gidx);
ok(C.suppressedTermsForItem({ q: 'What does QNS mean on a notice?',
  choices: ['Quantity not sufficient', 'A repeat draw'], answer: 0 }, gidx).qns,
  'correct choice that is the term holds back its alias too');
ok(C.suppressedTermsForItem({ q: 'What is an aliquot?',
  choices: ['A measured part moved to another tube', 'A needle'], answer: 0 }, gidx).aliquot,
  'question asking for a definition holds that term back');
ok(!C.suppressedTermsForItem({ q: 'What is the usual maximum tourniquet time before release?',
  choices: ['Release it within one minute of starting', 'Leave it on'], answer: 0 }, gidx).tourniquet,
  'ordinary terminology in a longer question stays tappable');
ok(C.dominantTerms('Atrial flutter', gidx).aflutter &&
   !C.dominantTerms('Release the tourniquet and redraw the sample carefully', gidx).tourniquet,
  'a term that is most of a choice is dominant, one inside a sentence is not');
ok(!C.linkTerms('Hemolysis', gidx, gmatch, { hemolysis: 1 }).includes('data-action="term"') &&
   C.linkTerms('Hemolysis', gidx, gmatch).includes('data-term="hemolysis"'),
  'suppressed term is plain text, unsuppressed links');

storage = {};
site = makeSite(storage, null, { version: 1,
  chapters: [{ id: 'cpt1', number: 1, title: 'Fundamentals', subject: 'phlebotomy' }],
  questions: [{ id: 'fix1', chapter: 'cpt1', subject: 'phlebotomy',
    q: 'A tourniquet was left on too long and the sample shows hemolysis. Which finding is named?',
    choices: ['Hemolysis',
              'Release the tourniquet and redraw the sample carefully',
              'Atrial flutter',
              'Keep the serum at room temperature and test it later today'],
    answer: 0,
    why: 'Hemolysis means red cells broke open, and a long tourniquet time can help cause it.',
    wrong: [null,
            'That is a fix, not the finding; the serum is already affected.',
            'Atrial flutter is a heart rhythm, not a sample finding.',
            'Serum left sitting does not name what happened to the cells.'] }],
  glossary: G });
site.click({ action: 'start', mode: 'quick' });
let choicesHtml = site.html().split('<div class="choices">')[1];
ok(choicesHtml.includes('data-term="tourniquet"') && choicesHtml.includes('data-term="serum"'),
  'choice terms render as term buttons before answering');
ok(!site.html().includes('data-term="hemolysis"'),
  'answer term held back in question and choices before answering');
ok(!choicesHtml.includes('data-term="atrial flutter"'),
  'a distractor that is just a term is held back too, so the correct choice does not stand out');
ok(/<div class="choice" data-choice="\d"><button type="button" class="choice-letter" data-action="answer"/.test(site.html()) &&
   !/<button(?:(?!<\/button>).)*<button/s.test(choicesHtml) &&
   site.html().includes('aria-label="Choose '),
  'choice row is a div, letter is the answer button, no nested buttons, aria label kept');
const fixCorrect = choiceIndex(site.html(), 'Hemolysis');
site.click({ action: 'term', term: 'tourniquet' }, fixCorrect);
ok(site.els['term-panel'].hidden === false &&
   site.els['term-title'].textContent === 'tourniquet' &&
   !storage[C.SAVE_KEY] && !site.html().includes('Why the correct answer is right'),
  'tapping a term inside a choice opens the definition and picks no answer');
site.click({ action: 'close-term' });
site.rowClick(choiceIndex(site.html(), 'Release the tourniquet'));
choicesHtml = site.html().split('<div class="choices">')[1].split('<div class="teaching')[0];
ok(JSON.parse(storage[C.SAVE_KEY]).totalAnswered === 1, 'tapping the plain choice row answers');
ok(choicesHtml.includes('data-term="hemolysis"') && choicesHtml.includes('data-term="atrial flutter"') &&
   choicesHtml.includes('disabled aria-label="Choose '),
  'after answering every choice term links while the letter buttons lock');
const teaching = site.html().split('<div class="teaching')[1];
ok(teaching.includes('data-term="hemolysis"') && teaching.includes('data-term="serum"') &&
   teaching.includes('data-term="atrial flutter"') && teaching.includes('Why your answer is wrong') &&
   teaching.includes('Why the other choices are wrong'),
  'why, why-wrong and expandable others all carry tappable terms');
site.click({ action: 'nav', screen: 'study' });
ok(site.html().includes('Definitions') && site.html().includes('id="glossary-search"') &&
   site.html().includes('Red cells breaking open') && site.html().includes('data-term="serum"'),
  'study section lists searchable definitions with tappable terminology inside them');
site.els['glossary-search'].value = 'tourniquet';
site.els['glossary-search'].listeners.input();
ok(site.els['glossary-list'].innerHTML.includes('venous return') &&
   !site.els['glossary-list'].innerHTML.includes('Red cells breaking open'),
  'definition search filters the list without a re-render');

/* ---------- flashcards, clicked through for real ---------- */
storage = {};
site = makeSite(storage);
site.click({ action: 'nav', screen: 'flashcards' });
ok(site.html().includes('154 cards: 0 known, 0 still learning, 154 not marked yet') &&
   site.html().includes('Card 1 of 154') && site.html().includes('two patient identifiers') &&
   !site.html().includes('Full name and date of birth'),
  'flashcards open on a front only, the back is not in the page at all');
site.click({ action: 'flash-filter', filter: 'learning' });
ok(site.html().includes('Nothing marked still learning'), 'empty still-learning deck says so');
site.click({ action: 'flash-filter', filter: 'ekg2' });
ok(site.html().includes('Card 1 of 22') && site.html().includes('data-term="electrode"') &&
   !site.html().includes('Fourth intercostal space at the right'),
  'module filter deck, safe incidental term tappable on the front');
site.click({ action: 'term', term: 'electrode' });
ok(site.els['term-panel'].hidden === false && site.els['term-title'].textContent === 'electrode' &&
   site.html().includes('>Front<') && !site.html().includes('Fourth intercostal space at the right'),
  'tapping a front term opens the definition, does not flip, does not leak');
site.click({ action: 'close-term' });
site.cardClick();
ok(site.html().includes('>Back<') && site.html().includes('Fourth') &&
   site.html().includes('data-term="intercostal space"'),
  'tapping the plain card flips it, back terminology tappable');
site.click({ action: 'flash-mark', mark: 'learning' });
ok(JSON.parse(storage[C.SAVE_KEY]).flashcards['fc-ekg-v1'] === 'learning' &&
   site.html().includes('1 still learning') && site.html().includes('Marked: still learning'),
  'still learning saved by stable id with live counts');
site.click({ action: 'flash-next' });
ok(site.html().includes('Card 2 of 22') && site.html().includes('>Front<'), 'next card, front up');
site.key('k');
ok(JSON.parse(storage[C.SAVE_KEY]).flashcards['fc-ekg-v2'] === 'know', 'keyboard K marks know it');
site.key('ArrowLeft');
ok(site.html().includes('Card 1 of 22'), 'keyboard left arrow goes back');
site.key(' ');
ok(site.html().includes('>Back<'), 'keyboard space flips');
site.key('ArrowRight'); site.key('ArrowRight');
ok(site.html().includes('Card 3 of 22'), 'keyboard right arrow moves on');
site.click({ action: 'flash-prev' });
ok(site.html().includes('Card 2 of 22'), 'previous button');
site.click({ action: 'flash-filter', filter: 'learning' });
ok(site.html().includes('Card 1 of 1') && site.html().includes('chest'),
  'still-learning review deck holds exactly the marked card');
const flashBefore = storage[C.SAVE_KEY];
site = makeSite(storage);
site.click({ action: 'nav', screen: 'flashcards' });
ok(storage[C.SAVE_KEY] === flashBefore &&
   site.html().includes('154 cards: 1 known, 1 still learning, 152 not marked yet'),
  'flashcard marks survive a reload');
site.click({ action: 'flash-shuffle' });
ok(site.html().includes('Card 1 of 154') && site.html().includes('>Front<'),
  'shuffle keeps the whole deck, front up');
site.click({ action: 'flash-filter', filter: 'phlebotomy' });
ok(site.html().includes('Card 1 of 93') && site.html().includes('Serum or plasma'),
  'phlebotomy deck filter');


site.click({ action: 'nav', screen: 'study' });
ok((site.html().match(/quiz-visual labelled/g) || []).length === 36 &&
   site.html().includes('Diagrams') && site.html().includes('role="img"'),
  'Study gallery renders all 36 labelled diagrams with alt text');
site.click({ action: 'nav', screen: 'flashcards' });
site.click({ action: 'flash-filter', filter: 'ekg2' });
ok(site.html().includes('quiz-visual blank') && !site.html().includes('V1/V2: 4th ICS') &&
   site.html().includes('labels hidden'),
  'flashcard front shows the blank diagram only');
site.cardClick();
ok(site.html().includes('quiz-visual labelled') && site.html().includes('V1/V2: 4th ICS'),
  'flashcard back swaps in the labelled diagram');


site = makeSite({});
site.click({ action: 'start', mode: 'module', chapter: 'ekg3' });
let visualSeen = false;
for (let i = 0; i < 22 && !visualSeen; i++) {
  if (site.html().includes('quiz-visual blank')) {
    ok(!site.html().includes('quiz-visual labelled'), 'quiz question renders blank diagram before answering');
    site.click({ action: 'answer', index: String(realCorrectIndex(site.html())) });
    ok(site.html().includes('quiz-visual labelled'), 'answering swaps in the labelled diagram');
    visualSeen = true;
  } else {
    site.click({ action: 'answer', index: String(realCorrectIndex(site.html())) });
    site.click({ action: 'next' });
  }
}
ok(visualSeen, 'a diagram question was reached in the module round');


console.log('\n' + n + ' checks passed');
