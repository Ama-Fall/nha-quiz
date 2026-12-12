'use strict';
/* Character customization and bottom-bar checks: node test-customization.js
   The three hashes below were recaptured Dec 11, 2026 after the
   requested realism redraw of the clinician (the originals pinned the
   pre-customization art), with fixed uids so they are deterministic.
   An old save, an explicit default, the old button
   values for that default, and no appearance at all must each render
   the redrawn default clinician byte for byte, through the slider,
   shape, and facial-hair changes as well. No data.js/flashcards.js/
   visuals.js counts are used, so this runs while question files are
   being edited. */
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const Q = require(path.join(__dirname, 'app.js'));
let n = 0;
const ok = (c, m) => { if (!c) { console.error('FAIL', m); process.exit(1); } n++; };
const eq = (a, b, m) => ok(JSON.stringify(a) === JSON.stringify(b),
  m + ' (' + JSON.stringify(a) + ' vs ' + JSON.stringify(b) + ')');
const sha = s => crypto.createHash('sha256').update(s).digest('hex');
const E = Q.DEFAULT_EQUIPPED, D = Q.DEFAULT_APPEARANCE;

/* ---- the default is the original clinician, exactly ---- */
const oldSave = Q.sanitizeSave({ version: 1, lifetimeXP: 1234, coins: 87,
  spendableXP: 200, streak: 4, bestStreak: 11, totalAnswered: 90,
  totalCorrect: 71, missed: ['ekg-q01'], flashcards: { 'fc-1': 'know' },
  ownedItems: ['top-navy'], equipped: { top: 'top-navy' } });
const baseline = [
  [Q.characterSVG({ ...E }, { uid: 'base1' }),
   '7ff9fb56a17cfadcc71cffc578342aac7311dd202c0deefda253527687e9f55b'],
  [Q.characterSVG({ ...E, top: 'top-geo', bottom: 'bottom-mint', coat: 'coat-lab',
      head: 'head-teal', accessory: 'kit-mentor', bag: 'bag-pack', shoes: 'shoes-pulse' },
      { uid: 'base2', appearance: { ...D } }),
   '5ef8c9dca8f2a2a6775260f295e39e22c5a79baa77183790fed458423612c480'],
  [Q.characterSVG({ ...E, top: 'top-honours', coat: 'coat-senior', head: 'head-honours',
      accessory: 'kit-clipboard', bag: 'bag-tote', background: 'bg-hall', effect: 'fx-pulse' },
      { uid: 'base3', appearance: oldSave.appearance }),
   '98498fd1d457404ec46896877d6cb1701ab43fdd2cb0fe2ef87528aa52845205']
];
baseline.forEach(([svg, hash], i) =>
  ok(sha(svg) === hash, 'default render ' + i + ' byte-identical to the realism-redraw capture'));
/* The button-days spelling of the same default migrates onto it. */
ok(sha(Q.characterSVG({ ...E }, { uid: 'base1', appearance: { skin: 'tone-7',
     hairStyle: 'short', hairColor: 'black', body: 'masculine', build: 'lean',
     height: 'average', facialHair: true } })) === baseline[0][1],
   'old lean/average/facial-hair-on save byte-identical too');
eq(oldSave.appearance, D, 'old save gets the original clinician');
eq(D, { skin: 'tone-7', hairStyle: 'short', hairColor: 'black', body: 'masculine',
  build: 2, height: 4, shape: 0, facialHair: 'short-beard' }, 'default steps');
ok(oldSave.lifetimeXP === 1234 && oldSave.coins === 87 && oldSave.spendableXP === 200 &&
   oldSave.bestStreak === 11 && oldSave.equipped.top === 'top-navy' &&
   oldSave.missed[0] === 'ekg-q01' && oldSave.flashcards['fc-1'] === 'know',
   'old save numbers, gear, and flashcard marks intact');

/* ---- options and sliders: traits only, free, never shop items ---- */
const O = Q.APPEARANCE_OPTIONS, S = Q.APPEARANCE_SLIDERS;
eq(Object.keys(O).sort(), ['body', 'facialHair', 'hairColor', 'hairStyle', 'skin'],
   'trait fields, no race or gender field');
eq(Object.keys(S).sort(), ['build', 'height', 'shape'], 'three sliders');
ok(O.skin.length === 8 && O.hairStyle.length === 7 && O.hairColor.length === 11 &&
   O.body.length === 3 && O.facialHair.length === 6, 'option counts');
['short', 'fade', 'curly', 'long', 'braids', 'bald', 'hijab'].forEach(id =>
  ok(O.hairStyle.some(o => o.id === id), 'hair style ' + id));
eq(O.facialHair.map(o => o.id),
   ['none', 'stubble', 'mustache', 'goatee', 'short-beard', 'full-beard'],
   'six facial-hair picks');
Object.entries(S).forEach(([field, cfg]) => {
  ok(cfg.min === 0 && cfg.max === 8 && cfg.labels.length === 9,
     field + ' is a nine-step slider with words for every step');
  ok(cfg.labels.every(l => typeof l === 'string' && l.length > 2), field + ' labels');
  ok(D[field] >= cfg.min && D[field] <= cfg.max, field + ' default in range');
});
ok(Q.appearanceSliderText('build', 2) === 'Lean, 3 of 9' &&
   Q.appearanceSliderText('height', 8) === 'Tallest, 9 of 9' &&
   Q.appearanceSliderText('shape', 0) === 'Standard, 1 of 9', 'slider value words');
[...Object.values(O).flat(), ...Object.keys(S).map(id => ({ id }))].forEach(o => {
  ok(!Q.ITEM_BY_ID[o.id], o.id + ' is not a priced shop item');
  ok(o.price === undefined, o.id + ' has no price');
});
ok(Q.SHOP_ITEMS.length === 76 &&
   Q.SHOP_ITEMS.reduce((a, i) => a + i.price, 0) === 9395, 'shop and economy untouched');
O.skin.forEach(t => ['base', 'shade', 'hi', 'lip']
  .forEach(k => ok(/^#[0-9a-f]{6}$/.test(t[k]), t.id + ' proper shading ' + k)));

/* ---- sanitize, migration, clamping: field by field ---- */
eq(Q.sanitizeAppearance(null), D, 'missing appearance');
eq(Q.sanitizeAppearance('x'), D, 'damaged appearance');
const partial = Q.sanitizeAppearance({ skin: 'tone-2', hairStyle: 'mohawk-9000',
  height: 'taller', facialHair: 'yes', body: 'feminine', future: 1 });
ok(partial.skin === 'tone-2' && partial.height === 7 && partial.body === 'feminine',
   'known choices survive a damaged sibling');
ok(partial.hairStyle === D.hairStyle && partial.facialHair === 'short-beard' &&
   !('future' in partial), 'unknown values fall back alone');
[['lean', 2], ['athletic', 4], ['fuller', 6]].forEach(([old, step]) =>
  ok(Q.sanitizeAppearance({ build: old }).build === step, 'build ' + old + ' -> ' + step));
[['shorter', 2], ['average', 4], ['taller', 7]].forEach(([old, step]) =>
  ok(Q.sanitizeAppearance({ height: old }).height === step, 'height ' + old + ' -> ' + step));
ok(Q.sanitizeAppearance({ facialHair: true }).facialHair === 'short-beard' &&
   Q.sanitizeAppearance({ facialHair: false }).facialHair === 'none' &&
   Q.sanitizeAppearance({ build: 'fuller' }).shape === 0,
   'facial hair on/off and missing shape migrate');
const clamped = Q.sanitizeAppearance({ build: 99, height: -3, shape: 4.6 });
ok(clamped.build === 8 && clamped.height === 0 && clamped.shape === 5,
   'slider numbers rounded and kept in range');
ok(Q.sanitizeAppearance({ build: '5', height: NaN, shape: 'x' }).build === 5 &&
   Q.sanitizeAppearance({ height: NaN }).height === 4, 'numeric string in, damage out');

/* ---- backup codes: new, button-days, and pre-customization ---- */
const custom = { skin: 'tone-8', hairStyle: 'hijab', hairColor: 'violet',
  body: 'feminine', build: 7, height: 1, shape: 6, facialHair: 'goatee' };
const round = Q.decodeBackup(Q.encodeBackup({ ...Q.defaultSave(),
  lifetimeXP: 500, coins: 33, appearance: custom }));
eq(round.appearance, custom, 'sliders, shape, and kept facial-hair pick ride in the backup');
ok(round.lifetimeXP === 500 && round.coins === 33, 'backup numbers intact');
const code = save => Buffer.from(JSON.stringify({ marker: Q.BACKUP_MARKER, save }),
  'utf8').toString('base64');
const buttonDays = Q.decodeBackup(code({ version: 1, lifetimeXP: 640, coins: 9,
  appearance: { skin: 'tone-3', hairStyle: 'braids', hairColor: 'brown',
    body: 'feminine', build: 'fuller', height: 'shorter', facialHair: false } }));
eq(buttonDays.appearance, { skin: 'tone-3', hairStyle: 'braids', hairColor: 'brown',
  body: 'feminine', build: 6, height: 2, shape: 0, facialHair: 'none' },
  'button-days backup lands on the nearest steps');
ok(buttonDays.lifetimeXP === 640 && buttonDays.coins === 9, 'button-days numbers intact');
const restored = Q.decodeBackup(code({ version: 1, lifetimeXP: 777, coins: 12,
  spendableXP: 90, totalAnswered: 40, totalCorrect: 30, missed: ['phleb-q03'] }));
eq(restored.appearance, D, 'pre-customization backup lands on the original clinician');
ok(restored.lifetimeXP === 777 && restored.coins === 12 &&
   restored.missed[0] === 'phleb-q03', 'pre-customization backup numbers intact');

/* ---- the warp, measured ---- */
ok(Q.shapeFor(D) === null && Q.bagShapeFor(null) === null, 'default shape skips the warp entirely');
const fem = Q.shapeFor({ ...D, body: 'feminine' });
const femP = Q.shapeFor({ ...D, body: 'feminine', shape: 8 });
const neu = Q.shapeFor({ ...D, body: 'neutral' });
const mascP = Q.shapeFor({ ...D, shape: 8 });
ok(Q.widthAt(fem, 122) <= 0.87 && Q.widthAt(fem, 205) <= 0.89 && Q.widthAt(fem, 268) >= 1.10,
   'feminine reads at a glance: narrower shoulders and waist, wider hips');
ok(Q.widthAt(fem, 268) / Q.widthAt(fem, 205) > 1.24,
   'plainer hip-to-waist proportion than the old buttons (1.18), scrubs still loose');
ok(Q.widthAt(femP, 122) < Q.widthAt(fem, 122) - 0.04 &&
   Q.widthAt(femP, 205) < Q.widthAt(fem, 205) - 0.05 &&
   Q.widthAt(femP, 268) > Q.widthAt(fem, 268) + 0.06,
   'pronounced feminine: shoulders and waist in, hips out');
ok(Q.widthAt(mascP, 122) >= 1.09 && Q.widthAt(mascP, 160) >= 1.07 &&
   Q.widthAt(mascP, 205) < 1 && Q.widthAt(mascP, 268) < 1,
   'pronounced masculine: shoulders and chest out, waist and hips tapered');
ok(Q.widthAt(neu, 122) > Q.widthAt(fem, 122) && Q.widthAt(neu, 122) < 1 &&
   Q.widthAt(neu, 268) > 1 && Q.widthAt(neu, 268) < Q.widthAt(fem, 268), 'neutral between');
ok(Q.widthAt(fem, 238) > Q.widthAt(fem, 205) + 0.08,
   'a scrub hem drapes toward those hips, no shelf');
ok(Q.widthAt(femP, 60) === 1, 'the head is never widened or narrowed');
/* Every build step adds waist size, over a wider range than the old
   1.00 to 1.14; the middle is athletic, not merely bigger. */
const builds = [...Array(9)].map((_, b) => Q.shapeFor({ ...D, build: b, height: 0 }));
for (let b = 1; b <= 8; b++)
  ok(Q.widthAt(builds[b], 205) > Q.widthAt(builds[b - 1], 205) + 0.01,
     'build step ' + b + ' visibly bigger at the waist');
ok(Q.widthAt(builds[0], 205) <= 0.90 && Q.widthAt(builds[8], 205) >= 1.21,
   'build range wider both ways than lean-to-fuller');
ok(Q.widthAt(builds[4], 122) > Q.widthAt(builds[4], 205) + 0.05, 'athletic shoulders');
for (let v = 1; v <= 8; v++) {
  const a = Q.shapeFor({ ...D, body: 'feminine', shape: v - 1 });
  const b = Q.shapeFor({ ...D, body: 'feminine', shape: v });
  ok(Q.widthAt(b, 268) > Q.widthAt(a, 268) && Q.widthAt(b, 205) < Q.widthAt(a, 205),
     'shape step ' + v + ' moves hips and waist');
}
/* Height: nine steps, each one a real change in standing height
   (cap top to sole), head and shoes rigid, nothing folded. */
eq(Q.HEIGHT_SHIFTS, [60, 45, 30, 15, 0, -2.5, -5, -7, -9], 'height steps');
let lastSpan = -Infinity;
Q.HEIGHT_SHIFTS.forEach((shift, step) => {
  ok(Q.heightShiftAt(shift, 0) === shift && Q.heightShiftAt(shift, 106) === shift,
     'head rigid at height ' + step);
  ok(Q.heightShiftAt(shift, 424) === Q.heightShiftAt(shift, 456), 'shoes rigid at ' + step);
  if (shift >= 0) ok(Q.heightShiftAt(shift, 456) === 0, 'feet planted at ' + step);
  const span = (456 + Q.heightShiftAt(shift, 456)) - (10 + shift);
  ok(span > lastSpan + 4, 'height step ' + step + ' adds standing height: ' + span);
  lastSpan = span;
  let last = -Infinity;
  for (let y = 0; y <= 480; y += 5) {
    const moved = y + Q.heightShiftAt(shift, y);
    ok(moved > last, 'height mapping never folds at y=' + y);
    last = moved;
  }
});
ok(lastSpan - ((456) - (10 + 60)) >= 80, 'height span 81px, against 42 for the old buttons');
/* Tallest, the highest and lowest art there is: scrub cap and curly
   hair at y=10, hijab at 13, soles at 456 on a shadow reaching 469. */
[10, 10, 13].forEach(y => ok(y + Q.heightShiftAt(-9, y) >= 1,
   'tallest keeps head art in the portrait at y=' + y));
ok(456 + Q.heightShiftAt(-9, 456) === 468, 'tallest soles at 468, still on the shadow');
/* The outlines themselves are shaped, not just their vertices: the
   scrub top is drawn shoulder-to-hem in one straight run, so the
   warp subdivides it and the waist point really is inside the hem. */
const scrub = 'M104 118q56-18 112 0l10 132q-66 14-132 0z';
const warpedScrub = Q.warpSVG('<path d="' + scrub + '"/>', femP);
const pairs = [];
(warpedScrub.match(/-?\d*\.?\d+/g) || []).map(Number)
  .forEach((v, i, all) => { if (i % 2 === 0) pairs.push([v, all[i + 1]]); });
const atY = y => Math.max(...pairs.filter(p => Math.abs(p[1] - y) < 0.01).map(p => p[0]));
ok(pairs.some(p => p[1] === 205) && pairs.some(p => p[1] === 238),
   'garment outline subdivided at waist and hem landmarks');
ok(atY(238) - atY(205) > 12, 'pronounced waist drawn well inside the draped hem');
/* Every body x build x height x shape end: the widest worn and
   carried art, stroke and rotation allowance included, stays in the
   320x480 portrait. Clipboard 42,228 (+8 for its tilt), sleeve and
   hand 244, coat 230, cap ties 218, shoes 226/452, hijab 214,
   braids 208; bags take the damped width (tote 308, backpack 264). */
let boundCombos = 0;
for (const b of O.body) for (let build = 0; build <= 8; build++)
  for (let height = 0; height <= 8; height++) for (const shape of [0, 8]) {
    const sh = Q.shapeFor({ ...D, body: b.id, build, height, shape });
    const label = [b.id, build, height, shape].join('/');
    boundCombos++;
    if (!sh) continue;
    [[42, 228, 8, 2], [42, 340, 2, 6], [76, 272, 6, 4], [244, 272, 6, 4],
     [244, 298, 2, 18], [230, 312, 2, 4], [218, 54, 4, 4], [160, 10, 2, 0],
     [226, 452, 4, 4], [94, 452, 4, 4], [214, 164, 2, 2], [208, 182, 5, 5],
     [210, 198, 2, 2], [110, 198, 2, 2]].forEach(([x, y, px, py]) => {
      const w = Q.warpPoint(sh, x, y);
      ok(w[0] - px >= 0 && w[0] + px <= 320 && w[1] - py >= 0 && w[1] + py <= 480,
         label + ' worn art in portrait ' + x + ',' + y + ' -> ' + w.map(v => v.toFixed(1)));
    });
    [[308, 252], [308, 356], [264, 128], [264, 246], [232, 252]].forEach(([x, y]) => {
      const w = Q.warpPoint(Q.bagShapeFor(sh), x, y);
      ok(w[0] >= 0 && w[0] <= 317 && w[1] >= 0 && w[1] <= 480,
         label + ' bag in portrait ' + x + ',' + y + ' -> ' + w[0].toFixed(1));
    });
  }
ok(boundCombos === 486, 'bounds measured on every body/build/height/shape-end');
/* And the clipboard as actually rendered, tilt and all, at the
   extremes: extract its rect and rotate centre and turn the corners. */
[{ body: 'feminine', build: 8, height: 8, shape: 8 },
 { body: 'masculine', build: 8, height: 0, shape: 8 },
 { body: 'feminine', build: 0, height: 0, shape: 8 },
 { body: 'neutral', build: 8, height: 8, shape: 8 }].forEach((a, i) => {
  const svg = Q.characterSVG({ ...E, accessory: 'kit-mentor', bag: 'bag-tote',
    coat: 'coat-lab', head: 'head-teal' }, { uid: 'x' + i, appearance: { ...D, ...a } });
  const m = svg.match(/<g transform="rotate\(-7 ([\d.]+) ([\d.]+)\)"><rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"/);
  ok(m, 'clipboard found at extreme ' + i);
  const [cx, cy, x, y, w, h] = m.slice(1).map(Number), r = -7 * Math.PI / 180;
  [[x, y], [x + w, y], [x, y + h], [x + w, y + h]].forEach(([px, py]) => {
    const rx = cx + (px - cx) * Math.cos(r) - (py - cy) * Math.sin(r);
    const ry = cy + (px - cx) * Math.sin(r) + (py - cy) * Math.cos(r);
    ok(rx >= 0 && rx <= 320 && ry >= 0 && ry <= 480,
       'rendered clipboard corner in portrait, extreme ' + i + ': ' + rx.toFixed(1) + ',' + ry.toFixed(1));
  });
});
/* Symmetry, clips, rotates, tricky paths: as before, on new bodies. */
const sym = Q.warpSVG('<path d="M100 268 L220 268"/>', fem);
const nums = sym.match(/-?\d*\.?\d+/g).map(Number);
ok(Math.abs((nums[0] + nums[2]) - 320) < 0.02, 'warp symmetric about the centre line');
const clipped = Q.warpSVG('<clipPath id="a"><path d="' + scrub + '"/></clipPath>' +
  '<path d="' + scrub + '"/>', Q.shapeFor({ ...D, body: 'feminine', build: 8, height: 0, shape: 8 }));
const ds = [...clipped.matchAll(/ d="([^"]*)"/g)].map(m => m[1]);
ok(ds[0] === ds[1] && ds[0] !== scrub, 'clip and garment warped identically');
const rot = Q.warpSVG('<g transform="rotate(-7 76 286)"><rect x="42" y="228" width="68" height="112"/></g>',
  Q.shapeFor({ ...D, build: 8, height: 0 }));
ok(!rot.includes('rotate(-7 76 286)') && /rotate\(-7 [\d.]+ [\d.]+\)/.test(rot),
   'rotate centre moves with the body');
const tricky = Q.warpSVG('<path d="M132 186 H148 l5-12 8 24 5-12 h22 v10 ' +
  'A8 8 0 0 1 200 200 Q210 220 200 240 T180 260 Z"/>' +
  '<rect x="120" y="230" width="80" height="18"/><circle cx="160" cy="194" r="15"/>' +
  '<ellipse cx="124" cy="66" rx="7" ry="11"/>', femP);
ok(!/NaN|undefined|Infinity/.test(tricky) && tricky.includes('Z'), 'tricky path warps cleanly');
ok(Q.warpSVG('<path d="' + scrub + '"/>', null) === '<path d="' + scrub + '"/>',
   'no shape, no touch');

/* ---- renders: combinations, every step, every item at the extremes ---- */
function valid(svg, label) {
  ok(svg.startsWith('<svg') && svg.endsWith('</svg>'), label + ' svg shape');
  ok(!/NaN|undefined|Infinity|\[object/.test(svg), label + ' no broken numbers');
  const ids = [...svg.matchAll(/ id="([^"]*)"/g)].map(m => m[1]);
  ok(new Set(ids).size === ids.length, label + ' unique ids');
  [...svg.matchAll(/ d="([^"]*)"/g)].forEach(m => {
    ok(/^[MLHVCSTQAZmlhvcstqaze0-9 .,-]+$/.test(m[1]) && m[1].trim(), label + ' path data');
    (m[1].match(/-?\d*\.?\d+/g) || []).map(Number).forEach(v =>
      ok(v > -200 && v < 560, label + ' coordinate in range: ' + v));
  });
}
let combos = 0;
for (const body of O.body) for (const build of [0, 2, 4, 6, 8])
  for (const height of [0, 4, 8]) for (const hair of O.hairStyle) {
    valid(Q.characterSVG({ ...E, coat: 'coat-lab', bag: 'bag-tote', accessory: 'kit-mentor' },
      { uid: 'c' + combos, appearance: { ...D, body: body.id, build, height,
          shape: (combos % 3) * 4, hairStyle: hair.id } }),
      [body.id, build, height, hair.id].join('/'));
    combos++;
  }
ok(combos === 315, 'every body x build x height x hair combination rendered');
let steps = 0;
for (const body of O.body) for (const field of ['build', 'height', 'shape'])
  for (let v = 0; v <= 8; v++) {
    valid(Q.characterSVG({ ...E, coat: 'coat-senior', bag: 'bag-pack', head: 'head-teal' },
      { uid: 'v' + (steps++), appearance: { ...D, body: body.id, [field]: v } }),
      body.id + ' ' + field + ' ' + v);
  }
ok(steps === 81, 'every slider step on every body rendered');
O.skin.forEach(t => {
  const svg = Q.characterSVG({ ...E }, { uid: 's' + t.id.replace('-', ''), appearance: { ...D, skin: t.id } });
  ok(svg.includes(t.base) && svg.includes(t.shade) && svg.includes(t.lip),
     t.id + ' base, shading, and lips all used');
});
O.hairColor.forEach((c, i) =>
  ok(Q.characterSVG({ ...E }, { uid: 'h' + i, appearance: { ...D, hairColor: c.id, hairStyle: 'long' } })
    .includes(c.main), 'hair colour ' + c.id));
/* Six facial-hair picks, six different faces; under a hijab every one
   is hidden and the render is the same, while the pick stays saved. */
const faces = O.facialHair.map(o =>
  Q.characterSVG({ ...E }, { uid: 'f', appearance: { ...D, facialHair: o.id } }));
ok(new Set(faces.map(sha)).size === 6, 'six facial-hair styles draw six faces');
ok(!faces[0].includes('opacity=".88"') && faces[4].includes('opacity=".88"'),
   'none is clean, short beard is the original path');
O.facialHair.forEach(o => {
  ok(Q.characterSVG({ ...E }, { uid: 'f', appearance: { ...D, hairStyle: 'hijab',
       facialHair: o.id } }) ===
     Q.characterSVG({ ...E }, { uid: 'f', appearance: { ...D, hairStyle: 'hijab',
       facialHair: 'none' } }), o.id + ' hidden under a hijab');
  ok(Q.sanitizeAppearance({ hairStyle: 'hijab', facialHair: o.id }).facialHair === o.id,
     o.id + ' pick retained under a hijab');
});
/* Every one of the 76 items on both extreme bodies, plus every worn
   slot on every body at the fullest, most pronounced, shortest. */
const EXTREMES = [
  { body: 'feminine', build: 8, height: 8, shape: 8, hairStyle: 'braids' },
  { body: 'masculine', build: 0, height: 0, shape: 8, hairStyle: 'curly' }];
let itemRenders = 0;
Q.SHOP_ITEMS.forEach(item => EXTREMES.forEach((a, k) => {
  valid(Q.characterSVG({ ...E, [item.slot]: item.id },
    { uid: 'i' + (itemRenders++), appearance: { ...D, ...a,
        hairStyle: item.slot === 'head' && k === 0 ? 'hijab' : a.hairStyle } }),
    item.id + ' on extreme ' + k);
}));
ok(itemRenders === 152, 'all 76 items on both extreme bodies');
let worn = 0;
Q.SHOP_ITEMS.filter(i => ['top', 'bottom', 'coat', 'head', 'accessory', 'shoes', 'bag'].includes(i.slot))
  .forEach(item => O.body.forEach(b => {
    valid(Q.characterSVG({ ...E, [item.slot]: item.id },
      { uid: 'w' + (worn++), appearance: { ...D, body: b.id, build: 8, height: 0, shape: 8,
          hairStyle: item.slot === 'head' ? 'hijab' : 'braids' } }),
      item.id + '/' + b.id);
  }));

/* ---- wiring: picker, sliders, bottom bar ---- */
const app = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');
const css = fs.readFileSync(path.join(__dirname, 'styles.css'), 'utf8');
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const calls = [...app.matchAll(/characterSVG\((?:save\.equipped|equipped),\s*\{[^}]*\}/g)];
ok(calls.length === 5 && calls.every(m => m[0].includes('appearance: save.appearance')),
   'home, results, shop, previews, and live slider drag all show the picked clinician: ' + calls.length);
ok(app.includes('appearancePicker()') && app.includes("action === 'appearance'") &&
   app.includes('appearance-reset') && app.includes('aria-pressed') &&
   app.includes('<fieldset class="appearance-group">'),
   'accessible picker in the shop, with handler and reset');
['<input type="range"', 'data-appearance-slider', 'aria-valuetext',
 '<label for="appearance-', '<output id="appearance-', 'appearance-step',
 "addEventListener('input'", "addEventListener('change'", "querySelector('.shop-art')",
 "slider('shape'", "slider('build')", "slider('height')",
 'one step ', 'Hidden under a hijab. Your pick is kept'].forEach(t =>
  ok(app.includes(t), 'slider wiring: ' + t));
ok(app.includes('heightShiftAt(shift, box[1] + box[3] / 2)'),
   'preview crops follow a shorter or taller clinician');
ok(css.includes('.swatch.selected') && css.includes('min-height:44px') &&
   css.includes('prefers-reduced-motion') && css.includes('input[type="range"]') &&
   css.includes('height:44px') && css.includes('.appearance-step{width:44px;height:44px') &&
   css.includes('grid-template-columns:44px minmax(0,1fr) 44px'),
   'swatch, 44px slider and step targets, phone grid, reduced motion');
ok(fs.readFileSync(path.join(__dirname, 'sw.js'), 'utf8').includes('nha-clinical-quiz-v7'),
   'service worker cache bumped');

/* Bottom action bar, the Healthcare Core Facts pattern in this site's
   deep teal: five items, Flashcards among them, active state with
   aria-current, safe area, and room reserved so it covers nothing. */
const nav = html.match(/<nav class="tab-bar" aria-label="Main">([\s\S]*?)<\/nav>/);
ok(nav, 'bottom bar is a labelled nav');
const tabs = [...nav[1].matchAll(
  /<button type="button" data-action="nav" data-screen="([^"]+)" id="tab-([^"]+)">[\s\S]*?<span>([^<]+)<\/span>/g)]
  .map(m => [m[1], m[2], m[3]]);
eq(tabs, [['home', 'home', 'Practice'], ['study', 'study', 'Study'],
  ['flashcards', 'flashcards', 'Flashcards'], ['shop', 'shop', 'Shop'],
  ['profile', 'profile', 'Progress']],
  'five bar items in order, Flashcards included, ids matching screens');
ok((nav[1].match(/aria-hidden="true"/g) || []).length === 5,
   'bar icons decorative, visible words are the labels');
ok(app.includes("['home','study','flashcards','shop','profile']") &&
   app.includes("name === 'home' && (screen === 'quiz' || screen === 'results')") &&
   app.includes("tab.classList.toggle('active', on)") &&
   app.includes("setAttribute('aria-current', 'page')") &&
   app.includes("removeAttribute('aria-current')"),
   'every screen lights its tab, quiz and results count as Practice, aria-current set');
tabs.forEach(([screen]) =>
  ok(screen === 'home' || app.includes("screen === '" + screen + "'"),
     screen + ' is a real screen the bar can reach'));
['.tab-bar{position:fixed', 'bottom:0', 'env(safe-area-inset-bottom)',
 'padding-bottom:calc(82px + env(safe-area-inset-bottom))',
 'scroll-padding-bottom:calc(92px + env(safe-area-inset-bottom))',
 '.tab-bar button.active{', 'flex:1 1 0;min-width:0', 'white-space:nowrap',
 'min-height:56px', '@media (max-width:400px)'].forEach(t =>
  ok(css.includes(t), 'bottom bar style: ' + t));
ok(!/plum|#1c0f26|24,11,36|197,163,220/.test(css),
   'deep teal kept, no Healthcare plum copied');

console.log(n + ' checks passed · 315 body/build/height/hair combinations · ' +
  '81 slider steps · 486 bound combinations · 152 item/extreme renders · ' +
  worn + ' worn item/body renders · 5-item bottom bar · ' +
  'default byte-identical to the realism-redraw capture');
