'use strict';
/* NHA Study Guide: electrocardiogram (EKG) and phlebotomy refresher.
   Plain JavaScript, no dependencies. Data-driven from window.QUIZ_DATA
   (data.js) and, only when present and non-empty, window.TRACINGS
   (tracings.js). Progress is keyed by stable question identifiers, so
   replacing or growing the data never wipes a save on this device.

   Data contract:
     window.QUIZ_DATA = { version:1,
       chapters:[{id,number,title,subject}],
       questions:[{id,chapter,subject:"ekg"|"phlebotomy",q,choices:[4],
                   answer:index,why,wrong:[4, null at answer]}],
       glossary:[{id,term,aliases,full,def,example}] }
     window.TRACINGS = [{id,image,age,sex,label,choices:[4],answer,why,
                         wrong:[4, null at answer]}]  (optional)

   Engine patterns (levels, streaks, shop, power-ups, backup codes,
   tappable terminology, why-wrong teaching) follow the proven design of
   Amadou's earlier quiz sites, rebuilt here with an original clinical
   identity, economy, character, and catalogue. */
(function (root) {

  var SAVE_KEY = 'nha-ekg-phlebotomy-quiz-save-v1';
  var BACKUP_MARKER = 'nha-ekg-phlebotomy-quiz-backup-v1';
  var XP_CORRECT = 10, XP_WRONG = 2, COINS_PER_CORRECT = 5;
  var EXCHANGE_XP = 5;              /* 5 spendable experience points = 1 coin */
  var CHALLENGE_BONUS_COINS = 10;
  var COIN_RUSH_COINS = 4, COIN_RUSH_CORRECT = 5;   /* 20 coins at most */
  var XP_BOOST_QUESTIONS = 5;
  var HISTORY_LIMIT = 60;

  /* ================= levels, streaks, dates ================= */
  function int(v, fallback) {
    var n = Math.floor(Number(v));
    return isFinite(n) && n > 0 ? n : (fallback || 0);
  }
  function streakBonus(streak) {
    if (streak >= 10) return 10;
    if (streak >= 5) return 5;
    if (streak >= 3) return 3;
    return 0;
  }
  function streakMilestoneCoins(streak) {
    if (streak === 5) return 5;
    if (streak >= 10 && streak % 10 === 0) return 10;
    return 0;
  }
  /* Level n to n+1 takes 100 + (n-1)*50 lifetime experience points.
     Lifetime points never decrease, so spending can never lower a level. */
  function xpForNextLevel(level) { return 100 + (level - 1) * 50; }
  function levelInfo(lifetimeXP) {
    var xp = int(lifetimeXP), level = 1, floor = 0;
    while (xp >= floor + xpForNextLevel(level)) { floor += xpForNextLevel(level); level++; }
    var need = xpForNextLevel(level);
    return { level: level, intoLevel: xp - floor, needForNext: need,
             remaining: floor + need - xp, fraction: need ? (xp - floor) / need : 0 };
  }
  function localDateStr(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' +
           String(d.getDate()).padStart(2, '0');
  }
  function previousDateStr(dateStr) {
    var p = String(dateStr).split('-').map(Number);
    return localDateStr(new Date(p[0], p[1] - 1, p[2] - 1));
  }
  function updateDailyStreak(save, today) {
    today = today || localDateStr();
    if (save.lastPlayDate === today) return save;
    save.dailyStreak = save.lastPlayDate === previousDateStr(today) ? save.dailyStreak + 1 : 1;
    save.lastPlayDate = today;
    return save;
  }
  function effectiveDailyStreak(save, today) {
    today = today || localDateStr();
    return (save.lastPlayDate === today || save.lastPlayDate === previousDateStr(today))
      ? save.dailyStreak : 0;
  }

  /* ================= shop catalogue =================
     Cosmetics only, fixed prices, no real money and no random boxes.
     Modest clinical clothing and kit. Row shape:
     [id, name, price, rarity, main colour, second colour, art]
     Economy, from a streak of 0 with no boosts: a correct answer pays
     5 coins; finishing a round of 5 or more pays 10 + 2 per full 5
     questions; a perfect round of 5 or more adds 10. So a Quick 10 at
     7 of 10 pays at least 35 + 14 = 49 coins (more with streak
     milestones), and a perfect Quick 10 pays 50 + 5 + 10 + 14 + 10 =
     89 coins. Paid cosmetics start at 25 coins and power-ups at 12, so
     one normal session always affords something meaningful. Spendable
     experience points can also be exchanged at 5 for 1 coin. */
  var SLOT_LABELS = {
    top: 'Scrubs tops', bottom: 'Scrubs bottoms', coat: 'Coats and layers',
    head: 'Caps and headwear', accessory: 'Clinical kit', shoes: 'Shoes',
    bag: 'Bags', background: 'Backgrounds', effect: 'Answer effects',
    theme: 'Themes'
  };
  var CATALOGUE = {
    top: [
      ['top-teal','Teal scrubs top',0,'Common','#0e7c86','#4fe3b1','plain'],
      ['top-navy','Clinical navy scrubs top',25,'Common','#1d4e89','#7cc7ff','plain'],
      ['top-coral','Coral scrubs top',35,'Common','#d95d4e','#ffd3c2','plain'],
      ['top-mint','Mint scrubs top',40,'Common','#1f9d7a','#d8fff0','trim'],
      ['top-plum','Plum scrubs top',65,'Uncommon','#5b3a8e','#c9a7ff','trim'],
      ['top-pulse','Pulse line scrubs top',85,'Uncommon','#0b3b4c','#4fe3b1','pulse'],
      ['top-geo','Geometric clinic scrubs top',130,'Rare','#14505c','#ffc857','geo'],
      ['top-dawn','Sunrise shift scrubs top',170,'Rare','#b84a5e','#ffc857','dawn'],
      ['top-monitor','Monitor room scrubs top',250,'Epic','#10243f','#39e6c3','monitor'],
      ['top-honours','Clinical honours scrubs top',380,'Legendary','#0d5c63','#ffc857','honours']
    ],
    bottom: [
      ['bottom-teal','Teal scrubs trousers',0,'Common','#0b6570','#4fe3b1','plain'],
      ['bottom-navy','Clinical navy trousers',25,'Common','#183f70','#7cc7ff','plain'],
      ['bottom-charcoal','Charcoal drawstring trousers',35,'Common','#333d4d','#9fb3c8','plain'],
      ['bottom-mint','Mint cargo scrubs trousers',45,'Common','#17856a','#d8fff0','cargo'],
      ['bottom-plum','Plum cargo scrubs trousers',70,'Uncommon','#4a2f76','#c9a7ff','cargo'],
      ['bottom-piped','Coral piped trousers',110,'Rare','#123c4d','#ff7a66','piped'],
      ['bottom-geo','Geometric clinic trousers',180,'Rare','#0f4350','#ffc857','geo'],
      ['bottom-honours','Clinical honours trousers',270,'Epic','#0a4a52','#ffc857','honours']
    ],
    coat: [
      ['coat-none','No coat or layer',0,'Common','#000000','#000000','none'],
      ['coat-lab','White lab coat',60,'Uncommon','#eef4f2','#0e7c86','lab'],
      ['coat-vest','Teal fleece vest',80,'Uncommon','#0d4f5c','#4fe3b1','vest'],
      ['coat-jacket','Navy warm up jacket',130,'Rare','#1b3f6e','#ff7a66','jacket'],
      ['coat-coral','Coral trimmed lab coat',190,'Rare','#f4efe8','#d95d4e','lab'],
      ['coat-senior','Senior clinician coat',300,'Epic','#e8f1ef','#b8860b','senior']
    ],
    head: [
      ['head-none','No headwear',0,'Common','#000000','#000000','none'],
      ['head-teal','Teal scrub cap',25,'Common','#0e7c86','#4fe3b1','cap'],
      ['head-coral','Coral scrub cap',35,'Common','#d95d4e','#ffd3c2','cap'],
      ['head-band','Mint headband',45,'Common','#1f9d7a','#ffffff','band'],
      ['head-geo','Geometric scrub cap',90,'Uncommon','#14505c','#ffc857','geocap'],
      ['head-amber','Amber shift cap',140,'Rare','#c47b12','#fff0c2','cap'],
      ['head-pulse','Pulse line scrub cap',220,'Epic','#10243f','#39e6c3','pulsecap'],
      ['head-honours','Clinical honours cap',340,'Legendary','#0d5c63','#ffc857','honourscap']
    ],
    accessory: [
      ['kit-badge','Name badge',0,'Common','#eef4f2','#0e7c86','badge'],
      ['kit-steth','Teal stethoscope',40,'Common','#0e7c86','#c7d3d8','steth'],
      ['kit-coral','Coral stethoscope',70,'Uncommon','#d95d4e','#e8e2da','steth'],
      ['kit-pens','Badge, pen and penlight',90,'Uncommon','#ffc857','#0e7c86','pens'],
      ['kit-mint','Mint stethoscope and badge',140,'Rare','#1f9d7a','#eef4f2','both'],
      ['kit-clipboard','Rounds clipboard kit',180,'Rare','#8a5a33','#eef4f2','clipboard'],
      ['kit-premium','Cardiology stethoscope',260,'Epic','#10243f','#39e6c3','both'],
      ['kit-mentor','Mentor clinical kit',380,'Legendary','#0d5c63','#ffc857','mentor']
    ],
    shoes: [
      ['shoes-white','White clinical shoes',0,'Common','#e8efec','#0e7c86','plain'],
      ['shoes-mint','Mint shift shoes',30,'Common','#1f9d7a','#ffffff','plain'],
      ['shoes-coral','Coral shift shoes',40,'Common','#d95d4e','#ffffff','plain'],
      ['shoes-navy','Navy cushioned shoes',65,'Uncommon','#1d4e89','#7cc7ff','cushion'],
      ['shoes-amber','Amber cushioned shoes',95,'Uncommon','#c47b12','#fff0c2','cushion'],
      ['shoes-geo','Geometric shift shoes',150,'Rare','#14505c','#ffc857','geo'],
      ['shoes-pulse','Pulse line shoes',230,'Epic','#10243f','#39e6c3','pulse'],
      ['shoes-honours','Clinical honours shoes',340,'Legendary','#0d5c63','#ffc857','honours']
    ],
    bag: [
      ['bag-none','No bag',0,'Common','#000000','#000000','none'],
      ['bag-tote','Canvas study tote',35,'Common','#d9c7a7','#0e7c86','tote'],
      ['bag-pack','Teal backpack',60,'Uncommon','#0d5c63','#4fe3b1','pack'],
      ['bag-satchel','Clinical satchel',95,'Uncommon','#6b4a2f','#d9c7a7','satchel'],
      ['bag-coral','Coral backpack',150,'Rare','#b84a3e','#ffd3c2','pack'],
      ['bag-geo','Geometric study backpack',210,'Epic','#14505c','#ffc857','geopack'],
      ['bag-mentor','Mentor rounds bag',320,'Legendary','#123c4d','#ffc857','satchel']
    ],
    background: [
      ['bg-clinic','Bright clinic room',0,'Common','#0d4250','#4fe3b1','clinic'],
      ['bg-lab','Laboratory bench',45,'Common','#123a5c','#7cc7ff','lab'],
      ['bg-monitor','Monitor wall',75,'Uncommon','#0a2438','#39e6c3','monitor'],
      ['bg-library','Medical library',110,'Rare','#3a2c4f','#ffc857','library'],
      ['bg-garden','Hospital garden',150,'Rare','#0d4a3a','#7de8a8','garden'],
      ['bg-dawn','Dawn shift skyline',200,'Epic','#4a2c50','#ff9a66','dawn'],
      ['bg-night','Night shift city',280,'Epic','#0a1c33','#7cc7ff','night'],
      ['bg-hall','Pulse hall',400,'Legendary','#07333d','#39e6c3','hall']
    ],
    effect: [
      ['fx-spark','Mint sparks',0,'Common','#4fe3b1','#7cc7ff','spark'],
      ['fx-teal','Teal rings',30,'Common','#2fd4c4','#4fe3b1','rings'],
      ['fx-coral','Coral burst',50,'Uncommon','#ff7a66','#ffc857','burst'],
      ['fx-amber','Amber confetti',85,'Uncommon','#ffc857','#ff7a66','confetti'],
      ['fx-geo','Geometric confetti',140,'Rare','#4fe3b1','#ffc857','geo'],
      ['fx-pulse','Pulse wave',210,'Epic','#39e6c3','#ff7a66','pulse'],
      ['fx-stars','Honours stars',320,'Legendary','#ffc857','#4fe3b1','stars']
    ],
    theme: [
      ['theme-teal','Deep teal clinic',0,'Common','#2fd4c4','#ff7a66','teal'],
      ['theme-mint','Mint ward',60,'Uncommon','#4fe3b1','#ffc857','mint'],
      ['theme-coral','Coral rounds',90,'Uncommon','#ff8a70','#4fe3b1','coral'],
      ['theme-amber','Amber laboratory',130,'Rare','#ffc857','#2fd4c4','amber'],
      ['theme-plum','Plum night shift',190,'Rare','#c9a7ff','#4fe3b1','plum'],
      ['theme-ocean','Ocean monitor room',280,'Epic','#5cc8ff','#ff9a66','ocean']
    ]
  };
  var SHOP_ITEMS = [], ITEM_BY_ID = {}, DEFAULT_EQUIPPED = {};
  Object.keys(CATALOGUE).forEach(function (slot) {
    CATALOGUE[slot].forEach(function (r, i) {
      var item = { slot: slot, id: r[0], name: r[1], price: r[2], rarity: r[3],
                   c1: r[4], c2: r[5], art: r[6] };
      SHOP_ITEMS.push(item); ITEM_BY_ID[item.id] = item;
      if (i === 0) DEFAULT_EQUIPPED[slot] = item.id;
    });
  });
  function freeItemIds() {
    return SHOP_ITEMS.filter(function (i) { return i.price === 0; }).map(function (i) { return i.id; });
  }
  function exchangeXP(save, amount) {
    var balance = int(save.spendableXP);
    var want = amount === 'all' ? balance : Math.floor(Number(amount));
    if (!isFinite(want) || want <= 0) return { ok: false, reason: 'amount', xp: 0, coins: 0 };
    if (want > balance) return { ok: false, reason: 'xp', need: want - balance, xp: 0, coins: 0 };
    var blocks = Math.floor(want / EXCHANGE_XP);
    if (blocks <= 0) return { ok: false, reason: 'xp', need: EXCHANGE_XP - balance, xp: 0, coins: 0 };
    save.spendableXP = balance - blocks * EXCHANGE_XP;
    save.coins = int(save.coins) + blocks;
    return { ok: true, xp: blocks * EXCHANGE_XP, coins: blocks };
  }
  function buyItem(save, id) {
    var item = ITEM_BY_ID[id];
    if (!item) return { ok: false, reason: 'unknown' };
    if (save.ownedItems.indexOf(id) >= 0) return { ok: false, reason: 'owned', item: item };
    if (int(save.coins) < item.price)
      return { ok: false, reason: 'coins', need: item.price - int(save.coins), item: item };
    save.coins = int(save.coins) - item.price;
    save.ownedItems.push(id);
    save.equipped[item.slot] = id;
    return { ok: true, item: item };
  }
  function toggleEquip(save, id) {
    var item = ITEM_BY_ID[id];
    if (!item || save.ownedItems.indexOf(id) < 0) return { ok: false, reason: 'unowned' };
    if (save.equipped[item.slot] === id && DEFAULT_EQUIPPED[item.slot] !== id) {
      save.equipped[item.slot] = DEFAULT_EQUIPPED[item.slot];
      return { ok: true, equipped: false, item: item };
    }
    save.equipped[item.slot] = id;
    return { ok: true, equipped: true, item: item };
  }

  /* ================= power-ups =================
     Deterministic study helpers. No timer, no opponent, nothing staked:
     the challenge never takes coins or points you already own, a wrong
     answer simply pays nothing for that question and uses the item up.
     One experience point multiplier at a time; one choice-removing
     helper per question; Second Chance catches a wrong attempt before
     Streak Shield ever matters. */
  var POWER_UPS = [
    { id: 'double-xp', name: 'Double experience points', price: 15, icon: '×2',
      short: 'Double points, next question',
      desc: 'Doubles the experience points from your next answered question, right or wrong.',
      earned: 'Reach a streak of 15.' },
    { id: 'challenge', name: 'Clinical Challenge', price: 20, icon: '×3',
      short: 'Triple points plus 10 coins if right',
      desc: 'Next question: right pays triple experience points plus 10 bonus coins. Wrong pays no points and no coins for that question and uses the challenge up. In-game points only. You never stake or lose anything you already own.',
      earned: 'Finish a round of 20 or more at 80 percent or better.' },
    { id: 'fifty-fifty', name: 'Narrow It Down', price: 20, icon: '50/50',
      short: 'Removes 2 wrong choices',
      desc: 'Removes exactly two wrong choices from this question. It can never remove the correct one.',
      earned: 'Reach a streak of 30, and every 10 after that.' },
    { id: 'hint', name: 'Hint: Clear One', price: 12, icon: '?',
      short: 'Removes 1 wrong choice',
      desc: 'A small hint that removes one wrong choice from this question.',
      earned: 'Reach a streak of 5.' },
    { id: 'streak-shield', name: 'Streak Shield', price: 18, icon: '◈',
      short: 'One wrong keeps your streak',
      desc: 'Stays ready until a final wrong answer would end a streak, then keeps that streak instead.',
      earned: 'Reach a streak of 10.' },
    { id: 'second-chance', name: 'Second Chance', price: 25, icon: '↺',
      short: 'Retry one wrong attempt',
      desc: 'Stays ready until a wrong attempt. That attempt is not recorded, the choice is crossed out, and you answer the same question again.',
      earned: 'Reach a streak of 20.' },
    { id: 'coin-rush', name: 'Coin Rush', price: 24, icon: '●',
      short: 'Plus 4 coins, next 5 correct',
      desc: 'Adds 4 extra coins to each of your next 5 correct answers, 20 coins at most. The shop price is above that maximum on purpose, so it cannot be bought and farmed for a profit. Best earned.',
      earned: 'Finish a perfect round of 10 or more.' },
    { id: 'xp-boost', name: 'Experience Points Boost', price: 30, icon: '+50%',
      short: 'Plus 50 percent points, next 5 questions',
      desc: 'Adds 50 percent experience points, rounded up, to your next 5 answered questions.',
      earned: 'Finish a perfect round of 20 or more.' }
  ];
  var POWER_UP_BY_ID = {};
  POWER_UPS.forEach(function (u) { POWER_UP_BY_ID[u.id] = u; });
  var STARTER_POWER_UPS = { 'double-xp': 2, 'challenge': 1, 'fifty-fifty': 1, 'hint': 2,
                            'streak-shield': 1, 'second-chance': 1, 'coin-rush': 1, 'xp-boost': 1 };
  function defaultActive() {
    return { doubleXP: false, challenge: false, streakShield: false,
             secondChance: false, coinRushLeft: 0, xpBoostLeft: 0 };
  }
  function sanitizePowerUps(raw, present) {
    var out = {};
    POWER_UPS.forEach(function (u) {
      out[u.id] = present ? Math.min(999, int(raw && typeof raw === 'object' ? raw[u.id] : 0))
                          : STARTER_POWER_UPS[u.id];
    });
    return out;
  }
  function sanitizeActive(raw) {
    var out = defaultActive();
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
    ['doubleXP', 'challenge', 'streakShield', 'secondChance'].forEach(function (k) { out[k] = raw[k] === true; });
    out.coinRushLeft = Math.min(COIN_RUSH_CORRECT, int(raw.coinRushLeft));
    out.xpBoostLeft = Math.min(XP_BOOST_QUESTIONS, int(raw.xpBoostLeft));
    return out;
  }
  function ensurePowerUps(save) {
    save.powerUps = sanitizePowerUps(save.powerUps, 'powerUps' in save);
    save.activeEffects = sanitizeActive(save.activeEffects);
    if (typeof save.coins !== 'number' || !isFinite(save.coins)) save.coins = 0;
    return save;
  }
  function grantPowerUp(save, id) {
    if (!POWER_UP_BY_ID[id]) return null;
    ensurePowerUps(save);
    save.powerUps[id] = Math.min(999, save.powerUps[id] + 1);
    return id;
  }
  function buyPowerUp(save, id) {
    var item = POWER_UP_BY_ID[id];
    if (!item) return { ok: false, reason: 'unknown' };
    ensurePowerUps(save);
    if (int(save.coins) < item.price)
      return { ok: false, reason: 'coins', need: item.price - int(save.coins), item: item };
    save.coins = int(save.coins) - item.price;
    save.powerUps[id] = Math.min(999, save.powerUps[id] + 1);
    return { ok: true, item: item, count: save.powerUps[id] };
  }
  function multiplierArmed(a) { return !!(a.doubleXP || a.challenge || a.xpBoostLeft > 0); }
  /* Arm a lasting power-up. Choice-removing helpers go through
     useElimination instead, because they act on one question. */
  function activatePowerUp(save, id) {
    ensurePowerUps(save);
    var a = save.activeEffects;
    if (!POWER_UP_BY_ID[id] || id === 'hint' || id === 'fifty-fifty') return { ok: false, reason: 'unknown' };
    if (save.powerUps[id] <= 0) return { ok: false, reason: 'none' };
    if ((id === 'double-xp' && a.doubleXP) || (id === 'challenge' && a.challenge) ||
        (id === 'streak-shield' && a.streakShield) || (id === 'second-chance' && a.secondChance) ||
        (id === 'coin-rush' && a.coinRushLeft > 0) || (id === 'xp-boost' && a.xpBoostLeft > 0))
      return { ok: false, reason: 'armed' };
    if (['double-xp', 'challenge', 'xp-boost'].indexOf(id) >= 0 && multiplierArmed(a))
      return { ok: false, reason: 'multiplier' };
    save.powerUps[id]--;
    if (id === 'double-xp') a.doubleXP = true;
    if (id === 'challenge') a.challenge = true;
    if (id === 'streak-shield') a.streakShield = true;
    if (id === 'second-chance') a.secondChance = true;
    if (id === 'coin-rush') a.coinRushLeft = COIN_RUSH_CORRECT;
    if (id === 'xp-boost') a.xpBoostLeft = XP_BOOST_QUESTIONS;
    return { ok: true };
  }
  function shuffle(list, rng) {
    var out = list.slice(), r = rng || Math.random;
    for (var i = out.length - 1; i > 0; i--) {
      var j = Math.floor(r() * (i + 1)), t = out[i]; out[i] = out[j]; out[j] = t;
    }
    return out;
  }
  /* Remove wrong displayed choices. Never the correct one, never one
     already removed or crossed out. Returns the newly removed indexes. */
  function useElimination(save, id, total, correctIndex, already, rng) {
    ensurePowerUps(save);
    if (id !== 'hint' && id !== 'fifty-fifty') return { ok: false, reason: 'unknown', removed: [] };
    if (save.powerUps[id] <= 0) return { ok: false, reason: 'none', removed: [] };
    var blocked = already || [];
    var pool = [];
    for (var i = 0; i < total; i++) if (i !== correctIndex && blocked.indexOf(i) < 0) pool.push(i);
    /* Always leave at least one wrong choice standing, even after a
       Second Chance has already crossed one out. */
    var want = Math.min(id === 'fifty-fifty' ? 2 : 1, pool.length - 1);
    if (want <= 0) return { ok: false, reason: 'nothing', removed: [] };
    save.powerUps[id]--;
    return { ok: true, removed: shuffle(pool, rng).slice(0, Math.min(want, pool.length)) };
  }
  function finishRoundRewards(save, score, total) {
    ensurePowerUps(save);
    var coins = 0, earned = [];
    if (total >= 5) {
      coins += 10 + Math.floor(total / 5) * 2;
      if (score === total) coins += 10;
    }
    if (total >= 10 && score === total) earned.push(grantPowerUp(save, 'coin-rush'));
    if (total >= 20 && score === total) earned.push(grantPowerUp(save, 'xp-boost'));
    if (total >= 20 && total && score / total >= 0.8) earned.push(grantPowerUp(save, 'challenge'));
    save.coins = int(save.coins) + coins;
    return { coins: coins, earned: earned.filter(Boolean) };
  }


  /* ================= character appearance =================
     Free for everyone, never a shop item and never priced in coins:
     traits a person picks for themselves (skin tone, hair, body, build,
     height, facial hair), with no race or gender button and no trait
     locked to any other, except that facial hair is hidden under a
     hijab. Pattern follows the NASM quiz site, adapted to this
     clinician. The defaults are the clinician exactly as first drawn,
     so a save or backup from before customization existed renders the
     identical figure, byte for byte (test-customization.js pins this
     against renders captured before the feature was added). */
  var SKIN_TONES = [
    { id:'tone-1', name:'Skin tone 1', base:'#f3d7c3', shade:'#dfb79e', hi:'#fdf0e4', lip:'#8c5044' },
    { id:'tone-2', name:'Skin tone 2', base:'#e9c2a3', shade:'#d2a37f', hi:'#f8e2cc', lip:'#7d463a' },
    { id:'tone-3', name:'Skin tone 3', base:'#d9a87e', shade:'#bf8a5e', hi:'#eecaa6', lip:'#713c30' },
    { id:'tone-4', name:'Skin tone 4', base:'#c08457', shade:'#a36b42', hi:'#d9ab7e', lip:'#633229' },
    { id:'tone-5', name:'Skin tone 5', base:'#a06a42', shade:'#835433', hi:'#bc8b5e', lip:'#552a20' },
    { id:'tone-6', name:'Skin tone 6', base:'#7f5436', shade:'#674228', hi:'#9d7350', lip:'#47241a' },
    /* Tone 7 is the original clinician, every hex as first drawn. */
    { id:'tone-7', name:'Skin tone 7', base:'#6e432b', shade:'#57331f', hi:'#8a5a3c', lip:'#3c2317' },
    { id:'tone-8', name:'Skin tone 8', base:'#50321f', shade:'#3d2514', hi:'#6c4830', lip:'#2b160f' }
  ];
  /* One colour list serves hair and hijab, so a hijab can be navy or
     cream and hair can be violet, without a second picker. Black is
     the original clinician's hair, brows, and facial hair exactly. */
  var HAIR_COLORS = [
    { id:'black', name:'Black', main:'#17120f', hi:'#332920', line:'#2b2119', brow:'#17120f', beard:'#17120f' },
    { id:'dark-brown', name:'Dark brown', main:'#2e1c11', hi:'#4a2f1c', line:'#3d2716', brow:'#24150c', beard:'#24150c' },
    { id:'brown', name:'Brown', main:'#5a3a20', hi:'#7d5732', line:'#6d4828', brow:'#3a2412', beard:'#3a2412' },
    { id:'auburn', name:'Auburn', main:'#7a3320', hi:'#a0512f', line:'#8f4227', brow:'#4c2013', beard:'#4c2013' },
    { id:'blond', name:'Blond', main:'#c9a35c', hi:'#e6c87e', line:'#b08c46', brow:'#6e5526', beard:'#8a6c34' },
    { id:'grey', name:'Grey', main:'#8d94a3', hi:'#b9c0cd', line:'#737b8c', brow:'#565d6c', beard:'#6b7282' },
    { id:'cream', name:'Cream', main:'#e8ddc9', hi:'#f7f0e0', line:'#cbbc9e', brow:'#6e6250', beard:'#b3a284' },
    { id:'navy', name:'Navy', main:'#1d2c5c', hi:'#2f4486', line:'#263a75', brow:'#141f40', beard:'#141f40' },
    { id:'violet', name:'Violet', main:'#5d42ad', hi:'#7d62c9', line:'#4c3494', brow:'#2c1d5c', beard:'#2c1d5c' },
    { id:'teal', name:'Teal', main:'#14707e', hi:'#1f97a6', line:'#11606d', brow:'#0c4049', beard:'#0c4049' },
    { id:'coral', name:'Coral', main:'#c95a45', hi:'#e8826c', line:'#b04a37', brow:'#6e2d20', beard:'#6e2d20' }
  ];
  var APPEARANCE_OPTIONS = {
    skin: SKIN_TONES,
    hairStyle: [
      { id:'short', name:'Short' }, { id:'fade', name:'Fade' },
      { id:'curly', name:'Curly' }, { id:'long', name:'Long' },
      { id:'braids', name:'Braids' }, { id:'bald', name:'Bald' },
      { id:'hijab', name:'Hijab' }
    ],
    hairColor: HAIR_COLORS,
    body: [
      { id:'masculine', name:'Masculine' }, { id:'neutral', name:'Neutral' },
      { id:'feminine', name:'Feminine' }
    ],
    facialHair: [
      { id:'none', name:'None' }, { id:'stubble', name:'Stubble' },
      { id:'mustache', name:'Mustache' }, { id:'goatee', name:'Goatee' },
      { id:'short-beard', name:'Short beard' }, { id:'full-beard', name:'Full beard' }
    ]
  };
  /* Size and shape are nine-step sliders, not three buttons, so size
     can be added a step at a time over a wider range than the old
     lean/athletic/fuller and shorter/average/taller picks. Build
     starts two steps in because the clinician as first drawn is lean,
     with two slimmer steps below and six bigger ones above. Shape
     emphasis starts at the standard body and only adds: 0 is the body
     as picked, 8 is its most pronounced shoulders, waist, and hips,
     kept inside modest, professional scrubs. */
  var APPEARANCE_SLIDERS = {
    build: { name:'Build', low:'Slimmer', high:'Fuller', min:0, max:8, labels:[
      'Slimmest','Slim','Lean','Athletic lean','Athletic','Strong',
      'Fuller','Broad and fuller','Fullest'] },
    height: { name:'Height', low:'Shorter', high:'Taller', min:0, max:8, labels:[
      'Shortest','Shorter','Short','Slightly short','Average',
      'Slightly tall','Tall','Taller','Tallest'] },
    shape: { name:'Shape emphasis', low:'Standard', high:'Pronounced', min:0, max:8, labels:[
      'Standard','Emphasis 1','Emphasis 2','Emphasis 3','Emphasis 4',
      'Emphasis 5','Emphasis 6','Emphasis 7','Pronounced'] }
  };
  var DEFAULT_APPEARANCE = {
    skin: 'tone-7', hairStyle: 'short', hairColor: 'black',
    body: 'masculine', build: 2, height: 4, shape: 0, facialHair: 'short-beard'
  };
  function appearanceSliderText(field, value) {
    var cfg = APPEARANCE_SLIDERS[field];
    return cfg.labels[value] + ', ' + (value - cfg.min + 1) + ' of ' +
      (cfg.max - cfg.min + 1);
  }
  /* Field by field, so one damaged or unknown value falls back on its
     own and the rest of a person's choices survive. A save with no
     appearance at all gets the original clinician. */
  function sanitizeAppearance(raw) {
    var out = Object.assign({}, DEFAULT_APPEARANCE);
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
    Object.keys(APPEARANCE_OPTIONS).forEach(function (field) {
      var known = APPEARANCE_OPTIONS[field].some(function (o) { return o.id === raw[field]; });
      if (known) out[field] = raw[field];
    });
    /* Sliders: a number (or a plain numeric string) is rounded and
       kept inside its range. The old three-button names land on the
       step nearest what they used to draw, so a save or backup from
       the button days keeps about the body it had, with new steps
       either side of it: lean was the drawing itself, athletic and
       fuller are profile keyframes below, shorter dropped the head
       34 pixels (step 2 drops it 30) and taller raised it 8 (step 7
       raises it 7). Facial hair was on or off; on was the short beard
       exactly as first drawn, off is none. */
    var legacy = { build: { lean:2, athletic:4, fuller:6 },
                   height: { shorter:2, average:4, taller:7 } };
    Object.keys(APPEARANCE_SLIDERS).forEach(function (field) {
      var cfg = APPEARANCE_SLIDERS[field], v = raw[field];
      if (legacy[field] && typeof v === 'string' && v in legacy[field]) v = legacy[field][v];
      else if (typeof v === 'string' && /^-?\d+$/.test(v)) v = Number(v);
      if (typeof v === 'number' && isFinite(v))
        out[field] = Math.max(cfg.min, Math.min(cfg.max, Math.round(v)));
    });
    if (typeof raw.facialHair === 'boolean')
      out.facialHair = raw.facialHair ? 'short-beard' : 'none';
    return out;
  }
  function appearanceOption(field, id) {
    var list = APPEARANCE_OPTIONS[field] || [];
    return list.filter(function (o) { return o.id === id; })[0] ||
      list.filter(function (o) { return o.id === DEFAULT_APPEARANCE[field]; })[0];
  }

  /* ================= save shape ================= */
  function defaultSave() {
    return {
      version: 1, lifetimeXP: 0, spendableXP: 0, coins: 0,
      streak: 0, bestStreak: 0, dailyStreak: 0, lastPlayDate: '',
      totalAnswered: 0, totalCorrect: 0, missed: [], perQuestion: {},
      history: [], ownedItems: freeItemIds(),
      equipped: Object.assign({}, DEFAULT_EQUIPPED),
      appearance: Object.assign({}, DEFAULT_APPEARANCE),   /* free traits, see above */
      powerUps: sanitizePowerUps(null, false), activeEffects: defaultActive(),
      reducedMotion: false, flashcards: {}
    };
  }
  function sanitizeSave(raw) {
    var save = defaultSave();
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return save;
    ['lifetimeXP','spendableXP','coins','streak','bestStreak','dailyStreak',
     'totalAnswered','totalCorrect'].forEach(function (k) { save[k] = int(raw[k]); });
    save.lastPlayDate = /^\d{4}-\d{2}-\d{2}$/.test(raw.lastPlayDate || '') ? raw.lastPlayDate : '';
    save.missed = Array.isArray(raw.missed)
      ? Array.from(new Set(raw.missed.filter(function (x) { return typeof x === 'string' && x; }))) : [];
    if (raw.perQuestion && typeof raw.perQuestion === 'object' && !Array.isArray(raw.perQuestion)) {
      Object.keys(raw.perQuestion).forEach(function (id) {
        var p = raw.perQuestion[id] || {};
        save.perQuestion[id] = { right: int(p.right), wrong: int(p.wrong) };
      });
    }
    save.history = Array.isArray(raw.history) ? raw.history.filter(function (h) {
      return h && typeof h === 'object';
    }).slice(0, HISTORY_LIMIT).map(function (h) {
      return { mode: String(h.mode || 'Quiz'), score: int(h.score), total: int(h.total),
               xp: int(h.xp), coins: int(h.coins), date: String(h.date || '') };
    }) : [];
    var owned = Array.isArray(raw.ownedItems) ? raw.ownedItems.filter(function (id) { return ITEM_BY_ID[id]; }) : [];
    save.ownedItems = Array.from(new Set(freeItemIds().concat(owned)));
    Object.keys(DEFAULT_EQUIPPED).forEach(function (slot) {
      var id = raw.equipped && raw.equipped[slot];
      save.equipped[slot] = (ITEM_BY_ID[id] && ITEM_BY_ID[id].slot === slot &&
        save.ownedItems.indexOf(id) >= 0) ? id : DEFAULT_EQUIPPED[slot];
    });
    /* Missing in older saves and backup codes: the original clinician. */
    save.appearance = sanitizeAppearance(raw.appearance);
    save.powerUps = sanitizePowerUps(raw.powerUps, 'powerUps' in raw);
    save.activeEffects = sanitizeActive(raw.activeEffects);
    save.reducedMotion = raw.reducedMotion === true;
    /* Flashcards added Dec 11, 2026. Older saves and backup codes have no
       flashcards field at all, so anything missing or malformed simply
       loads as no marks; marks are kept by stable card id only. */
    save.flashcards = {};
    if (raw.flashcards && typeof raw.flashcards === 'object' && !Array.isArray(raw.flashcards)) {
      Object.keys(raw.flashcards).forEach(function (id) {
        if (id && (raw.flashcards[id] === 'know' || raw.flashcards[id] === 'learning'))
          save.flashcards[id] = raw.flashcards[id];
      });
    }
    return save;
  }
  /* Record one final answer. Second Chance is settled by the screen
     before this runs, so a caught attempt never reaches the save. */
  function applyAnswer(save, correct, questionId, today) {
    ensurePowerUps(save);
    updateDailyStreak(save, today || localDateStr());
    var a = save.activeEffects, shieldUsed = false, earned = [];
    var before = levelInfo(save.lifetimeXP).level;
    if (correct) {
      save.streak += 1;
      save.bestStreak = Math.max(save.bestStreak, save.streak);
      save.totalCorrect += 1;
      save.missed = save.missed.filter(function (id) { return id !== questionId; });
    } else {
      if (a.streakShield && save.streak > 0) { a.streakShield = false; shieldUsed = true; }
      else save.streak = 0;
      if (questionId && save.missed.indexOf(questionId) < 0) save.missed.push(questionId);
    }
    save.totalAnswered += 1;
    if (questionId) {
      var p = save.perQuestion[questionId] || { right: 0, wrong: 0 };
      if (correct) p.right++; else p.wrong++;
      save.perQuestion[questionId] = p;
    }
    var xp = correct ? XP_CORRECT + streakBonus(save.streak) : XP_WRONG;
    var coins = correct ? COINS_PER_CORRECT + streakMilestoneCoins(save.streak) : 0;
    var challenge = a.challenge;
    if (challenge) {
      a.challenge = false;
      if (correct) { xp *= 3; coins += CHALLENGE_BONUS_COINS; } else { xp = 0; coins = 0; }
    } else if (a.doubleXP) { a.doubleXP = false; xp *= 2; }
    else if (a.xpBoostLeft > 0) { a.xpBoostLeft--; xp = Math.ceil(xp * 1.5); }
    if (correct && a.coinRushLeft > 0 && !(challenge && !correct)) {
      a.coinRushLeft--; coins += COIN_RUSH_COINS;
    }
    save.lifetimeXP = int(save.lifetimeXP) + xp;
    save.spendableXP = int(save.spendableXP) + xp;
    save.coins = int(save.coins) + coins;
    if (correct) {
      var s = save.streak;
      if (s === 5) earned.push(grantPowerUp(save, 'hint'));
      if (s === 10) earned.push(grantPowerUp(save, 'streak-shield'));
      if (s === 15) earned.push(grantPowerUp(save, 'double-xp'));
      if (s === 20) earned.push(grantPowerUp(save, 'second-chance'));
      if (s >= 30 && s % 10 === 0) earned.push(grantPowerUp(save, 'fifty-fifty'));
    }
    var after = levelInfo(save.lifetimeXP).level;
    return { xp: xp, coins: coins, shieldUsed: shieldUsed, challenge: challenge,
             earned: earned.filter(Boolean), levelUp: after > before ? after : 0 };
  }
  function recordHistory(save, mode, score, total, xp, coins, today) {
    save.history.unshift({ mode: String(mode), score: int(score), total: int(total),
      xp: int(xp), coins: int(coins), date: today || localDateStr() });
    save.history = save.history.slice(0, HISTORY_LIMIT);
    return save;
  }
  function encodeBackup(save) {
    var text = JSON.stringify({ marker: BACKUP_MARKER, save: sanitizeSave(save) });
    var bytes = new TextEncoder().encode(text), bin = '';
    bytes.forEach(function (b) { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function decodeBackup(code) {
    try {
      var s = String(code || '').trim().replace(/-/g, '+').replace(/_/g, '/');
      while (s.length % 4) s += '=';
      var bin = atob(s), bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      var parsed = JSON.parse(new TextDecoder().decode(bytes));
      if (!parsed || parsed.marker !== BACKUP_MARKER) return null;
      return sanitizeSave(parsed.save);
    } catch (e) { return null; }
  }

  /* ================= data ================= */
  function subjectOf(q, chapters) {
    if (q.subject === 'ekg' || q.subject === 'phlebotomy') return q.subject;
    var c = (chapters || []).filter(function (x) { return x.id === q.chapter; })[0];
    if (c && (c.subject === 'ekg' || c.subject === 'phlebotomy')) return c.subject;
    return /^ekg/i.test(String(q.chapter || '')) ? 'ekg' : 'phlebotomy';
  }
  function validItem(q) {
    return q && q.id && Array.isArray(q.choices) && q.choices.length >= 2 &&
      Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.choices.length;
  }
  function normalizeData(raw) {
    var source = raw && typeof raw === 'object' ? raw : {};
    var chapters = (Array.isArray(source.chapters) ? source.chapters : []).filter(function (c) {
      return c && c.id;
    }).map(function (c) {
      return { id: String(c.id), number: c.number, title: String(c.title || c.id),
               subject: (c.subject === 'ekg' || c.subject === 'phlebotomy') ? c.subject
                        : (/^ekg/i.test(String(c.id)) ? 'ekg' : 'phlebotomy') };
    });
    var seen = {};
    var questions = (Array.isArray(source.questions) ? source.questions : []).filter(validItem)
      .filter(function (q) { if (seen[q.id]) return false; seen[q.id] = 1; return true; })
      .map(function (q) {
        return { id: String(q.id), chapter: String(q.chapter || ''), subject: subjectOf(q, chapters),
                 q: String(q.q || ''), choices: q.choices.map(String), answer: q.answer,
                 why: String(q.why || ''), wrong: Array.isArray(q.wrong) ? q.wrong : [] };
      });
    var seenTerms = {};
    var glossary = (Array.isArray(source.glossary) ? source.glossary : []).filter(function (g) {
      if (!g || !g.term || !g.def) return false;
      var k = String(g.term).toLowerCase().replace(/\s+/g, ' ').trim();
      if (seenTerms[k]) return false;   /* merged subject files can repeat a term */
      seenTerms[k] = 1; return true;
    }).map(function (g) {
      return { id: String(g.id || g.term), term: String(g.term),
               aliases: Array.isArray(g.aliases) ? g.aliases.map(String) : [],
               full: String(g.full || ''), def: String(g.def), example: String(g.example || '') };
    });
    return { version: source.version || 1, placeholder: source.placeholder === true,
             chapters: chapters, questions: questions, glossary: glossary };
  }
  function normalizeTracings(raw) {
    if (!Array.isArray(raw)) return [];
    var seen = {};
    return raw.filter(function (t) { return validItem(t) && t.image; })
      .filter(function (t) { if (seen[t.id]) return false; seen[t.id] = 1; return true; })
      .map(function (t) {
        return { id: String(t.id), image: String(t.image), age: t.age, sex: String(t.sex || ''),
                 label: String(t.label || ''), choices: t.choices.map(String), answer: t.answer,
                 why: String(t.why || ''), wrong: Array.isArray(t.wrong) ? t.wrong : [] };
      });
  }
  function poolForMode(data, tracings, mode, chapterId, missedIds) {
    var qs = data.questions;
    if (mode === 'ekg') return qs.filter(function (q) { return q.subject === 'ekg'; });
    if (mode === 'phlebotomy') return qs.filter(function (q) { return q.subject === 'phlebotomy'; });
    if (mode === 'module') return qs.filter(function (q) { return q.chapter === chapterId; });
    if (mode === 'tracings') return (tracings || []).slice();
    if (mode === 'missed') {
      var byId = {};
      qs.concat(tracings || []).forEach(function (q) { byId[q.id] = q; });
      return (missedIds || []).map(function (id) { return byId[id]; }).filter(Boolean);
    }
    return qs.slice();   /* mixed and quick */
  }
  function wrongReasonFor(item, originalIndex) {
    var r = item && Array.isArray(item.wrong) ? item.wrong[originalIndex] : null;
    return typeof r === 'string' && r.trim() ? r.trim() : '';
  }

  /* ================= tappable terminology ================= */
  function escapeHtml(text) {
    return String(text == null ? '' : text).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function escapeRegExp(text) { return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function termKey(text) { return String(text || '').toLowerCase().replace(/\s+/g, ' ').trim(); }
  function buildTermIndex(glossary) {
    var index = {};
    (glossary || []).forEach(function (g) {
      [g.term].concat(g.aliases || []).forEach(function (name) {
        var k = termKey(name);
        if (k.length >= 3 && !index[k]) index[k] = g;
      });
    });
    return index;
  }
  function termMatcher(index) {
    var keys = Object.keys(index).sort(function (a, b) { return b.length - a.length; });
    if (!keys.length) return null;
    return new RegExp('(?<![A-Za-z0-9])(' + keys.map(escapeRegExp).join('|') + ')(?![A-Za-z0-9])', 'gi');
  }
  /* Answer-leak rule (pre-answer only; after answering everything links).
     A glossary entry is held back for the whole question when its term or
     an alias is at least half of the normalized correct choice (so a
     choice that is essentially the term, and that term in the question,
     cannot be tapped for the answer), or when the question itself asks
     what that term means or how it is defined. Suppression is by entry,
     so aliases go with it: a correct "Quantity not sufficient" also
     holds back "QNS" in the question. Separately, in any one choice a
     term that is at least half of that choice is not linked there, right
     or wrong, so an unlinked correct choice never stands out against
     linked distractors (tracing diagnoses especially). Ordinary
     terminology inside a longer question or choice stays tappable. */
  function entryKey(g) { return String(g.id || g.term); }
  function normalizeTermText(text) {
    return String(text == null ? '' : text).toLowerCase()
      .replace(/[^a-z0-9]+/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function uniqueEntries(index) {
    var seen = {}, out = [];
    Object.keys(index || {}).forEach(function (k) {
      if (!seen[entryKey(index[k])]) { seen[entryKey(index[k])] = 1; out.push(index[k]); }
    });
    return out;
  }
  function entryNames(g) {
    return [g.term].concat(g.aliases || []).map(normalizeTermText)
      .filter(function (n) { return n.replace(/ /g, '').length >= 2; });
  }
  function dominantTerms(text, index) {
    var norm = normalizeTermText(text), total = norm.replace(/ /g, '').length, out = {};
    if (!total) return out;
    uniqueEntries(index).forEach(function (g) {
      if (entryNames(g).some(function (n) {
        return (' ' + norm + ' ').indexOf(' ' + n + ' ') >= 0 &&
               n.replace(/ /g, '').length / total >= 0.5;
      })) out[entryKey(g)] = 1;
    });
    return out;
  }
  function asksDefinitionOf(sentence, name) {
    var n = escapeRegExp(name), art = '(?:a |an |the )?';
    return [
      new RegExp('\\bwhat does\\b.*\\b' + n + '\\b.*\\bmean\\b'),
      new RegExp('\\bwhat is ' + art + n + '(?:$| compared\\b)'),
      new RegExp('\\bwhat is\\b.*\\bcompared (?:with|to) ' + art + n + '$'),
      new RegExp('\\b(?:define|definition of|meaning of|meant by) ' + art + n + '\\b'),
      new RegExp('\\b' + n + ' is (?:best )?defined\\b'),
      new RegExp('\\bbest (?:defines|describes) ' + art + n + '$'),
      new RegExp('\\bterm ' + n + ' (?:means|refers)\\b')
    ].some(function (r) { return r.test(sentence); });
  }
  function suppressedTermsForItem(item, index) {
    var out = item && item.choices ? dominantTerms(item.choices[item.answer], index) : {};
    var sentences = String((item && item.q) || '').split(/[?.!]+/).map(normalizeTermText)
      .filter(Boolean);
    uniqueEntries(index).forEach(function (g) {
      if (sentences.some(function (sentence) {
        return entryNames(g).some(function (n) { return asksDefinitionOf(sentence, n); });
      })) out[entryKey(g)] = 1;
    });
    return out;
  }

  /* ================= flashcards ================= */
  function normalizeFlashcards(raw, chapters) {
    if (!Array.isArray(raw)) return [];
    var seen = {};
    return raw.filter(function (c) { return c && c.id && c.front && c.back; })
      .filter(function (c) { if (seen[c.id]) return false; seen[c.id] = 1; return true; })
      .map(function (c) {
        return { id: String(c.id), subject: subjectOf(c, chapters),
                 chapter: String(c.chapter || ''), front: String(c.front), back: String(c.back) };
      });
  }
  /* filter: 'all', 'ekg', 'phlebotomy', 'learning' (the still-learning
     review deck), or a module id such as 'ekg2' or 'cpt4'. */
  function flashcardDeck(cards, filter, marks) {
    var m = marks || {};
    return (cards || []).filter(function (c) {
      if (!filter || filter === 'all') return true;
      if (filter === 'learning') return m[c.id] === 'learning';
      if (filter === 'ekg' || filter === 'phlebotomy') return c.subject === filter;
      return c.chapter === filter;
    });
  }
  function markFlashcard(save, id, mark) {
    if (!save.flashcards || typeof save.flashcards !== 'object') save.flashcards = {};
    if (id && (mark === 'know' || mark === 'learning')) save.flashcards[id] = mark;
    return save.flashcards[id];
  }
  function flashcardCounts(cards, marks) {
    var m = marks || {}, out = { total: (cards || []).length, know: 0, learning: 0, unmarked: 0 };
    (cards || []).forEach(function (c) {
      if (m[c.id] === 'know') out.know++;
      else if (m[c.id] === 'learning') out.learning++;
      else out.unmarked++;
    });
    return out;
  }
  /* Flashcard answer-leak rule (front only; the back links in full).
     A glossary entry is held back on the front when its term or an alias
     appears on the back, when the front asks what that term means, or
     when its own definition shares even one distinctive word or
     numbers with the back, so tapping a front term can never hand over
     the answer (the PR interval definition, for example, states the
     normal range the card asks for). Incidental terminology whose
     definition says nothing about the back stays tappable. */
  var FLASH_STOP = { with: 1, from: 1, that: 1, this: 1, into: 1, than: 1, then: 1,
    when: 1, what: 1, used: 1, using: 1, normally: 1, blood: 1, patient: 1 };
  function distinctiveTokens(text) {
    var out = {};
    normalizeTermText(text).split(' ').forEach(function (w) {
      if ((w.length >= 4 && !FLASH_STOP[w]) || /^\d+$/.test(w)) out[w] = 1;
    });
    return out;
  }
  function suppressedTermsForCard(card, index) {
    var out = {}, back = ' ' + normalizeTermText(card && card.back) + ' ';
    var backTokens = distinctiveTokens(card && card.back);
    var sentences = String((card && card.front) || '').split(/[?.!]+/).map(normalizeTermText).filter(Boolean);
    uniqueEntries(index).forEach(function (g) {
      var names = entryNames(g);
      var shared = Object.keys(distinctiveTokens(g.def)).filter(function (w) { return backTokens[w]; });
      if (names.some(function (n) { return back.indexOf(' ' + n + ' ') >= 0; }) ||
          sentences.some(function (sentence) {
            return names.some(function (n) { return asksDefinitionOf(sentence, n); });
          }) || shared.length >= 1)
        out[entryKey(g)] = 1;
    });
    return out;
  }
  function linkTerms(text, index, matcher, suppressed) {
    var plain = String(text == null ? '' : text);
    if (!matcher) return escapeHtml(plain);
    matcher.lastIndex = 0;
    var out = '', last = 0, m, used = {};
    while ((m = matcher.exec(plain)) !== null) {
      var key = termKey(m[1]), g = index[key];
      /* First mention per entry only, so text stays readable; a held-back
         entry (see the answer-leak rule above) is left as plain text. */
      if (!g || used[entryKey(g)] || (suppressed && suppressed[entryKey(g)])) continue;
      used[entryKey(g)] = 1;
      out += escapeHtml(plain.slice(last, m.index));
      out += '<button type="button" class="term" data-action="term" data-term="' +
             escapeHtml(key) + '" aria-label="Definition of ' + escapeHtml(m[1]) + '">' +
             escapeHtml(m[1]) + '</button>';
      last = m.index + m[1].length;
    }
    return out + escapeHtml(plain.slice(last));
  }

  /* ================= character art =================
     One tall, human-proportioned clinician drawn as layered vector art:
     background, answer-effect aura, bag, scrubs trousers with drawstring
     and pockets, shoes, arms, V-neck scrubs top with seams and pockets,
     optional coat or layer, head and hair, cap, then clinical kit.
     Every shop item changes real drawn detail, not only a colour name. */
  function pulsePath(x, y, w, h) {
    var s = w / 100;
    return 'M' + x + ' ' + y + 'h' + 22*s + 'l' + 6*s + ' ' + (-h*.25) + 'l' + 6*s + ' ' + (h*.25) +
      'h' + 8*s + 'l' + 5*s + ' ' + (h*.18) + 'l' + 7*s + ' ' + (-h) + 'l' + 6*s + ' ' + (h*.82) +
      'h' + 9*s + 'l' + 7*s + ' ' + (-h*.3) + 'l' + 7*s + ' ' + (h*.3) + 'h' + 17*s;
  }
  function geoPattern(c, x, y, w, h, step) {
    var out = '', r, col;
    for (r = 0; r * step < h; r++) for (col = 0; col * step < w; col++) {
      var cx = x + col * step + (r % 2 ? step / 2 : 0), cy = y + r * step, d = step * .3;
      out += '<path d="M' + cx + ' ' + (cy-d) + 'l' + d + ' ' + d + 'l' + (-d) + ' ' + d + 'l' + (-d) + ' ' + (-d) +
             'z" fill="none" stroke="' + c + '" stroke-width="1.6" opacity=".55"/>';
    }
    return out;
  }
  /* Modeled light for the clinician (Dec 11 realism pass): colours are
     mixed toward shade or light so every shop colour keeps its identity
     while gaining a lit crown and shaded edges, and soft ellipses fade
     to nothing the way real shadow does. Gradients, not blur filters,
     so every renderer shows the same thing. */
  function mixHex(a, b, t) {
    function n(h, i) { return parseInt(String(h).replace('#', '').slice(i, i + 2), 16) || 0; }
    var out = '#', i, v;
    for (i = 0; i < 6; i += 2) {
      v = Math.round(n(a, i) + (n(b, i) - n(a, i)) * t);
      out += (v < 16 ? '0' : '') + v.toString(16);
    }
    return out;
  }
  function clothGrad(id, c) {
    return '<linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0" stop-color="' + mixHex(c, '#060d12', .48) + '"/>' +
      '<stop offset=".18" stop-color="' + mixHex(c, '#ffffff', .16) + '"/>' +
      '<stop offset=".38" stop-color="' + c + '"/>' +
      '<stop offset=".72" stop-color="' + mixHex(c, '#060d12', .18) + '"/>' +
      '<stop offset="1" stop-color="' + mixHex(c, '#060d12', .55) + '"/></linearGradient>';
  }
  function softC(u, x, y, rx, ry, kind, op, rot) {
    return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry +
      '" fill="url(#' + kind + u + ')" opacity="' + (op == null ? 1 : op) + '"' +
      (rot ? ' transform="rotate(' + rot + ' ' + x + ' ' + y + ')"' : '') + '/>';
  }
  function bgSVG(item, u) {
    var c1 = item.c1, c2 = item.c2, kind = item.art, extra = '', i;
    var base = '<defs><linearGradient id="bg' + u + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="#06202b"/></linearGradient></defs>' +
      '<rect width="320" height="480" fill="url(#bg' + u + ')"/>' +
      '<ellipse cx="160" cy="452" rx="118" ry="17" fill="#000" opacity=".28"/>';
    if (kind === 'clinic') {
      extra = '<rect x="22" y="42" width="92" height="128" rx="10" fill="#bfe9e4" opacity=".9"/>' +
        '<path d="M68 42v128M22 106h92" stroke="#0d4250" stroke-width="6"/>' +
        '<rect x="22" y="42" width="92" height="128" fill="#9fc4c8" opacity=".55"/>' +
        '<path d="M22 170V132h24v38M52 170V118h28v52M86 170V138h28v32" fill="#5d7d84" opacity=".8"/>' +
        '<g stroke="#dfe9e4" stroke-width="3" opacity=".75"><path d="M22 56h92M22 70h92M22 84h92M22 98h92"/></g>' +
        '<path d="M30 170L74 42h18L48 170z" fill="#ffffff" opacity=".16"/>' +
        '<rect x="218" y="52" width="78" height="58" rx="8" fill="#072a38"/><path d="' + pulsePath(226,86,62,30) + '" fill="none" stroke="' + c2 + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<rect x="226" y="132" width="70" height="104" rx="7" fill="#d8e6e2"/><path d="M238 156h46M238 184h46M238 212h46" stroke="#7fa3a8" stroke-width="5" stroke-linecap="round"/>' +
        '<rect x="12" y="330" width="112" height="18" rx="9" fill="#e8f1ef"/><rect x="18" y="310" width="42" height="24" rx="10" fill="#fff"/>' +
        '<path d="M28 348v58M108 348v58" stroke="#9fc2c4" stroke-width="7"/><circle cx="28" cy="414" r="8" fill="#9fc2c4"/><circle cx="108" cy="414" r="8" fill="#9fc2c4"/>' +
        '<circle cx="272" cy="286" r="24" fill="#e8f1ef"/><path d="M272 272v28M258 286h28" stroke="#0e7c86" stroke-width="8" stroke-linecap="round"/>';
    } else if (kind === 'lab') {
      for (i = 0; i < 3; i++) {
        var y = 66 + i * 74;
        extra += '<rect x="16" y="' + (y+42) + '" width="288" height="8" rx="4" fill="#7cc7ff" opacity=".65"/>';
        for (var j = 0; j < 9; j++) {
          if (j > 3 && j < 6) continue;
          var x = 28 + j * 32, cols = ['#ff7a66','#ffc857','#4fe3b1','#7cc7ff','#c9a7ff'];
          extra += '<rect x="' + x + '" y="' + y + '" width="13" height="42" rx="6" fill="#dceef2" opacity=".9"/>' +
            '<rect x="' + (x+2) + '" y="' + (y+18+((j+i)%3)*5) + '" width="9" height="' + (22-((j+i)%3)*5) + '" rx="4" fill="' + cols[(j+i)%5] + '"/>' +
            '<rect x="' + (x-1) + '" y="' + (y-6) + '" width="15" height="9" rx="3" fill="' + cols[(j+i+2)%5] + '"/>';
        }
      }
      extra += '<rect x="8" y="360" width="304" height="18" rx="6" fill="#d8e6e2"/><rect x="24" y="378" width="70" height="66" fill="#0d3348"/><rect x="226" y="378" width="70" height="66" fill="#0d3348"/>';
    } else if (kind === 'monitor' || kind === 'hall') {
      for (i = 0; i < 6; i++) {
        var mx = 14 + (i % 3) * 104, my = 38 + Math.floor(i / 3) * 104;
        if (i === 1 || i === 4) continue;
        extra += '<rect x="' + mx + '" y="' + my + '" width="92" height="76" rx="10" fill="#051a26" stroke="#1d5a6b" stroke-width="3"/>' +
          '<path d="' + pulsePath(mx+8, my+40, 76, 42) + '" fill="none" stroke="' + (i % 2 ? '#ff9a66' : c2) + '" stroke-width="3" stroke-linejoin="round"/>' +
          '<circle cx="' + (mx+80) + '" cy="' + (my+12) + '" r="4" fill="#4fe3b1"/>';
      }
      if (kind === 'hall') extra += '<path d="M28 480V190a132 132 0 0 1 264 0v290" fill="none" stroke="' + c2 + '" stroke-width="5" opacity=".55"/>' +
        '<path d="M52 480V205a108 108 0 0 1 216 0v275" fill="none" stroke="#ffc857" stroke-width="3" opacity=".6"/>' +
        '<path d="' + pulsePath(18,330,284,64) + '" fill="none" stroke="' + c2 + '" stroke-width="4" opacity=".7" stroke-linejoin="round"/>';
    } else if (kind === 'library') {
      for (i = 0; i < 4; i++) {
        var sy = 48 + i * 92;
        extra += '<rect x="10" y="' + (sy+68) + '" width="300" height="9" fill="#6b4a2f"/>';
        for (var b = 0; b < 14; b++) {
          if (b > 5 && b < 9) continue;
          var bx = 18 + b * 21, bc = ['#0e7c86','#d95d4e','#c47b12','#1d4e89','#1f9d7a','#5b3a8e'][(b+i)%6];
          extra += '<rect x="' + bx + '" y="' + (sy+((b*7+i*3)%12)) + '" width="15" height="' + (68-((b*7+i*3)%12)) + '" rx="2" fill="' + bc + '"/>' +
            '<path d="M' + (bx+3) + ' ' + (sy+14) + 'h9" stroke="#f4e8c8" stroke-width="2.5"/>';
        }
      }
    } else if (kind === 'garden') {
      extra = '<circle cx="262" cy="66" r="30" fill="#ffc857"/><circle cx="262" cy="66" r="44" fill="#ffc857" opacity=".18"/>' +
        '<path d="M0 360q70-42 150-12t170-8v140H0z" fill="#0a3d2e"/>';
      for (i = 0; i < 12; i++) {
        var px = 16 + i * 27, ph = 54 + (i * 37) % 70;
        if (i > 4 && i < 8) continue;
        extra += '<path d="M' + px + ' 470q' + (i%2?14:-14) + ' ' + (-ph/2) + ' 0 ' + (-ph) + '" fill="none" stroke="#2fae7c" stroke-width="5" stroke-linecap="round"/>' +
          '<ellipse cx="' + (px-10) + '" cy="' + (470-ph+16) + '" rx="15" ry="7" fill="#4fe3b1" transform="rotate(-32 ' + (px-10) + ' ' + (470-ph+16) + ')"/>' +
          '<ellipse cx="' + (px+11) + '" cy="' + (470-ph+34) + '" rx="15" ry="7" fill="#17856a" transform="rotate(28 ' + (px+11) + ' ' + (470-ph+34) + ')"/>' +
          (i % 3 === 0 ? '<circle cx="' + px + '" cy="' + (462-ph) + '" r="7" fill="#ff9a66"/><circle cx="' + px + '" cy="' + (462-ph) + '" r="3" fill="#ffc857"/>' : '');
      }
    } else if (kind === 'dawn' || kind === 'night') {
      extra = kind === 'dawn'
        ? '<circle cx="160" cy="238" r="58" fill="#ffb066"/><circle cx="160" cy="238" r="84" fill="#ff9a66" opacity=".2"/>'
        : '<circle cx="264" cy="62" r="24" fill="#e8f1ef"/><circle cx="254" cy="55" r="21" fill="#0a1c33"/>';
      if (kind === 'night') for (i = 0; i < 34; i++)
        extra += '<circle cx="' + ((i*47)%310+5) + '" cy="' + ((i*31)%190+12) + '" r="' + (1+(i%3)*.7) + '" fill="#d8ecff" opacity=".8"/>';
      for (i = 0; i < 8; i++) {
        var wx = i * 42 - 6, wh = 120 + (i * 53) % 130;
        extra += '<rect x="' + wx + '" y="' + (480-wh) + '" width="40" height="' + wh + '" fill="#071a2c"/>';
        for (var wy = 480-wh+16; wy < 462; wy += 24)
          for (var wj = 0; wj < 3; wj++)
            if ((i + wj + wy) % 3) extra += '<rect x="' + (wx+6+wj*12) + '" y="' + wy + '" width="7" height="10" rx="1.5" fill="' + (kind==='dawn'?'#ffd9a0':'#ffc857') + '" opacity=".9"/>';
      }
    }
    /* one light over every room: bright upper left, floor in shade,
       so backdrops sit behind the person instead of reading as stickers */
    return base + extra +
      '<defs><linearGradient id="room' + u + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#ffe9d2" stop-opacity=".14"/>' +
      '<stop offset=".45" stop-color="#06202b" stop-opacity="0"/>' +
      '<stop offset="1" stop-color="#04141c" stop-opacity=".46"/></linearGradient></defs>' +
      '<rect width="320" height="480" fill="url(#room' + u + ')"/>' +
      '<rect y="438" width="320" height="42" fill="#04141c" opacity=".3"/>' +
      '<ellipse cx="160" cy="458" rx="104" ry="14" fill="#000" opacity=".3"/>';
  }
  function effectSVG(item) {
    var out = '', i, x, y;
    if (item.art === 'pulse')
      return '<path d="' + pulsePath(20,250,280,86) + '" fill="none" stroke="' + item.c1 + '" stroke-width="5" opacity=".75" stroke-linejoin="round" stroke-linecap="round"/>';
    if (item.art === 'rings') {
      for (i = 0; i < 4; i++) out += '<ellipse cx="160" cy="252" rx="' + (82+i*22) + '" ry="' + (150+i*24) + '" fill="none" stroke="' + (i%2?item.c2:item.c1) + '" stroke-width="3" opacity="' + (.65-i*.13) + '"/>';
      return out;
    }
    for (i = 0; i < 26; i++) {
      var ang = i / 26 * Math.PI * 2;
      x = 160 + Math.cos(ang) * (104 + (i % 3) * 20); y = 250 + Math.sin(ang) * (178 + (i % 4) * 16);
      var c = i % 2 ? item.c2 : item.c1;
      if (item.art === 'stars')
        out += '<path d="M' + x + ' ' + (y-9) + 'l2.6 6 6.4.6-4.8 4.2 1.5 6.2-5.7-3.4-5.7 3.4 1.5-6.2-4.8-4.2 6.4-.6z" fill="' + c + '"/>';
      else if (item.art === 'confetti' || item.art === 'geo')
        out += '<rect x="' + (x-5) + '" y="' + (y-3) + '" width="10" height="6" rx="2" fill="' + c + '" transform="rotate(' + (i*37%160-80) + ' ' + x + ' ' + y + ')"/>';
      else if (item.art === 'burst')
        out += '<path d="M' + x + ' ' + y + 'l' + (Math.cos(ang)*16) + ' ' + (Math.sin(ang)*16) + '" stroke="' + c + '" stroke-width="4" stroke-linecap="round"/>';
      else
        out += '<path d="M' + x + ' ' + (y-8) + 'q2 6 8 8q-6 2-8 8q-2-6-8-8q6-2 8-8z" fill="' + c + '"/>';
    }
    return out;
  }
  function topDetail(item, u) {
    if (item.art === 'pulse' || item.art === 'monitor')
      return '<path d="' + pulsePath(112,196,96,34) + '" fill="none" stroke="' + item.c2 + '" stroke-width="3.4" stroke-linejoin="round"/>' +
             (item.art === 'monitor' ? '<rect x="108" y="166" width="104" height="52" rx="9" fill="none" stroke="' + item.c2 + '" stroke-width="2" opacity=".65"/>' : '');
    if (item.art === 'geo') return '<clipPath id="tc' + u + '"><path d="M104 118q56-18 112 0l10 132q-66 14-132 0z"/></clipPath><g clip-path="url(#tc' + u + ')">' + geoPattern(item.c2, 96, 126, 140, 130, 24) + '</g>';
    if (item.art === 'dawn')
      return '<circle cx="160" cy="202" r="25" fill="' + item.c2 + '"/><path d="M104 228q28-18 56 0t56 0v22q-56 12-112 0z" fill="#123c4d" opacity=".75"/>';
    if (item.art === 'honours')
      return geoPattern(item.c2, 112, 150, 100, 92, 26) +
        '<path d="M160 158l5 11 12 1.4-9 8 2.6 11.8L160 184l-10.6 6.2L152 178.4l-9-8 12-1.4z" fill="' + item.c2 + '"/>';
    if (item.art === 'trim')
      return '<path d="M100 238q60 13 120 0" fill="none" stroke="' + item.c2 + '" stroke-width="5"/>';
    return '';
  }
  /* ---------- body, build, and height: one warp for every layer ----------
     Clothes fit every body because nothing is redrawn per body. The
     figure is built once, exactly as it always was, then the same
     coordinate warp is applied to the body and to every garment, shoe,
     cap, and piece of clinical kit worn on it, clip paths and rotate()
     centres included, so a seam, a print, a badge, or a stethoscope
     cannot drift away from the body under it. Backgrounds and answer
     effects are never warped. Bags take the same height shift but only
     part of the width change: a tote is carried beside the body, not
     worn on it, and the full width of a fuller body would push its far
     edge (drawn at x=308) out of the 320-wide portrait.

     Width is a scale about the centre line that varies smoothly with
     height on the figure: shoulders, chest, waist, scrub hem, hips,
     thighs, knees, cuffs. That is what lets a feminine body have
     narrower shoulders and wider hips in the same scrubs, and the hem
     drapes over the hips because its landmark widens with them. The
     body profiles are plainer to read than the first three buttons
     were, and the shape slider adds emphasis on top, but the scrubs
     stay scrubs: this is shoulder, waist, and hip proportion and the
     drape over it, nothing tightened or sexualised. Height moves
     landmarks instead of squashing the person: the head and the shoes
     keep their size and the torso and legs take the change. Shorter
     keeps the feet planted on the same shadow. Taller cannot raise
     the head far, because a scrub cap already sits near the top of
     the portrait and clipping a cap someone bought would be worse
     than a modest gain, so it also uses the spare portrait below the
     soles, down to the edge of that same shadow. Even so, taller
     gains less than shorter loses. The default body, build, height,
     and shape skip the warp entirely,
     which is half of why an old save renders byte for byte as before.
     The warp is symmetric about x=160, so the mirrored arms and legs
     need no special case. */
  var SHAPE_Y = [0, 106, 122, 160, 205, 238, 268, 325, 385, 430, 480];
  /* Shoulders 122, chest 160, waist 205, scrub hem 238, hips 268,
     thighs 325. Masculine is the clinician as drawn, broad in the
     shoulder already; feminine narrows the shoulders and waist and
     widens the hips enough to read at a glance in loose scrubs, and
     neutral sits between. Emphasis is added in proportion to the
     shape slider, so 0 changes nothing and every step is a small,
     even move toward the pronounced end. */
  var BODY_WIDTH = {
    masculine: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    neutral:   [1, 1, .94, .96, .945, .985, 1.035, 1.03, 1.015, 1.01, 1.01],
    feminine:  [1, 1, .865, .925, .885, .99, 1.11, 1.085, 1.035, 1.015, 1.01]
  };
  var SHAPE_EMPHASIS = {
    masculine: [0, 0, .10, .08, -.035, -.015, -.02, .025, .01, .005, 0],
    neutral:   [0, 0, -.04, -.025, -.05, .02, .05, .035, .01, .005, 0],
    feminine:  [0, 0, -.055, -.025, -.065, .035, .07, .05, .015, .005, 0]
  };
  /* Build keyframes, with the odd steps halfway between: slimmest,
     the lean drawing itself, athletic (shoulders and chest first),
     fuller, and a fullest step wider than the old fuller button.
     Interpolating profiles rather than one size number is what keeps
     the middle steps athletic instead of merely bigger. */
  var BUILD_KEYFRAMES = {
    0: [1, .99, .91, .905, .89, .90, .91, .915, .94, .96, .97],
    2: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    4: [1, 1.01, 1.10, 1.075, 1.03, 1.015, 1.03, 1.075, 1.03, 1.04, 1.02],
    6: [1, 1.02, 1.09, 1.13, 1.17, 1.16, 1.15, 1.13, 1.08, 1.06, 1.04],
    8: [1, 1.03, 1.12, 1.17, 1.22, 1.205, 1.19, 1.16, 1.11, 1.09, 1.06]
  };
  function buildWidth(step) {
    var lo = Math.floor(step / 2) * 2, hi = Math.min(8, lo + 2), t = (step - lo) / 2;
    return SHAPE_Y.map(function (_, i) {
      return BUILD_KEYFRAMES[lo][i] + (BUILD_KEYFRAMES[hi][i] - BUILD_KEYFRAMES[lo][i]) * t;
    });
  }
  /* Only the stacked extremes meet these: the fullest build on the
     widest hips would otherwise carry a clipboard, a coat
     sleeve, and a hand toward the portrait edge and turn proportion
     into caricature. No single slider reaches a cap on its own. */
  var WIDTH_CAP = [1, 1.04, 1.22, 1.26, 1.26, 1.26, 1.30, 1.27, 1.20, 1.14, 1.10];
  /* Downward shift of the head, in portrait pixels, by height step:
     60 pixels shorter to 9 taller at the head, plus up to 12 more
     below the soles when taller (see heightShiftAt). The old buttons
     spanned 34 down to 8 up with the feet fixed. */
  var HEIGHT_SHIFTS = [60, 45, 30, 15, 0, -2.5, -5, -7, -9];
  function shapeFor(raw) {
    var appearance = sanitizeAppearance(raw);
    if (appearance.body === 'masculine' && appearance.build === 2 &&
        appearance.height === 4 && appearance.shape === 0) return null;   // as drawn
    var body = BODY_WIDTH[appearance.body], emphasis = SHAPE_EMPHASIS[appearance.body];
    var build = buildWidth(appearance.build), t = appearance.shape / 8;
    return {
      width: SHAPE_Y.map(function (_, i) {
        return Math.min(WIDTH_CAP[i], (body[i] + emphasis[i] * t) * build[i]);
      }),
      shift: HEIGHT_SHIFTS[appearance.height]
    };
  }
  function bagShapeFor(shape) {
    if (!shape) return null;
    /* A fifth of the width change, and never past 1.055: the tote is
       drawn to x=308, so even the widest hips keep it in frame. */
    return { width: shape.width.map(function (w) {
               return Math.max(.94, Math.min(1.055, 1 + (w - 1) * .22));
             }),
             shift: shape.shift };
  }
  function widthAt(shape, y) {
    if (y <= SHAPE_Y[0]) return shape.width[0];
    for (var i = 1; i < SHAPE_Y.length; i++) {
      if (y <= SHAPE_Y[i]) {
        var t = (y - SHAPE_Y[i - 1]) / (SHAPE_Y[i] - SHAPE_Y[i - 1]);
        t = t * t * (3 - 2 * t);   // smoothstep: no kink at a landmark
        return shape.width[i - 1] + (shape.width[i] - shape.width[i - 1]) * t;
      }
    }
    return shape.width[shape.width.length - 1];
  }
  /* Head rigid above the chin (106), shoes rigid from the scrub cuffs
     (424), the torso takes 30% of the change and the legs the rest.
     Shorter (a downward shift) ends at 0, feet on the shadow. Taller
     ends up to 12 pixels lower: the soles are drawn at 456 and the
     shadow reaches 469, so the tallest clinician stands at 468, in
     the portrait and still on the shadow, with a scrub cap at y=1. */
  function heightShiftAt(shift, y) {
    if (!shift || y <= 106) return shift || 0;
    var ground = shift < 0 ? Math.min(12, -shift * 4 / 3) : 0;
    if (y >= 424) return ground;
    if (y <= 250) return shift * (1 - .3 * (y - 106) / 144);
    return shift * .7 + (ground - shift * .7) * (y - 250) / 174;
  }
  function warpPoint(shape, x, y) {
    return [160 + (x - 160) * widthAt(shape, y), y + heightShiftAt(shape.shift, y)];
  }
  function warpNum(n) { return Math.round(n * 100) / 100; }
  /* Every path command the art uses, plus the rest of the standard set
     so a future garment cannot silently break: absolute and relative,
     implicit repeats, H and V (which become L, because a vertical seam
     leans correctly when the width changes under it), arcs, and close.
     Straight runs are subdivided at the body landmarks first: the
     scrubs are drawn with a vertex at the shoulder and the next at
     the hem, so without this the waist and hip widths would never
     touch the outline they exist to shape, and a close (Z) is often
     the whole other side of a garment. Curves keep their control
     points, which is enough for the short hems and shoulders here. */
  function warpPath(d, shape) {
    var tokens = d.match(/[A-Za-z]|-?\d*\.?\d+(?:e-?\d+)?/g) || [];
    var sizes = { M:2, L:2, T:2, H:1, V:1, C:6, S:4, Q:4, A:7, Z:0 };
    var out = '', i = 0, cmd = '', cur = [0, 0], start = [0, 0];
    function pt(x, y, rel, from) {
      var ax = rel ? from[0] + x : x, ay = rel ? from[1] + y : y;
      var w = warpPoint(shape, ax, ay);
      return { abs: [ax, ay], text: warpNum(w[0]) + ' ' + warpNum(w[1]) };
    }
    var stops = [];
    SHAPE_Y.forEach(function (y, k) {
      stops.push(y);
      if (k + 1 < SHAPE_Y.length) stops.push((y + SHAPE_Y[k + 1]) / 2);
    });
    /* Warped points along the straight run from one drawn point to
       another, the far end included only when asked. */
    function linePts(from, to, end) {
      var lo = Math.min(from[1], to[1]), hi = Math.max(from[1], to[1]);
      var ys = stops.filter(function (y) { return y > lo && y < hi; });
      if (to[1] < from[1]) ys.reverse();
      var pts = ys.map(function (y) {
        var t = (y - from[1]) / (to[1] - from[1]);
        return pt(from[0] + (to[0] - from[0]) * t, y, false, from).text;
      });
      if (end) pts.push(pt(to[0], to[1], false, from).text);
      return pts;
    }
    while (i < tokens.length) {
      if (/[A-Za-z]/.test(tokens[i])) { cmd = tokens[i++]; }
      else if (!cmd || cmd.toUpperCase() === 'Z') break;
      else if (cmd === 'M') cmd = 'L';
      else if (cmd === 'm') cmd = 'l';
      var upper = cmd.toUpperCase(), rel = cmd !== upper, n = sizes[upper];
      if (n === undefined) break;   // unknown command: stop rather than garble
      if (upper === 'Z') {
        var back = linePts(cur, start, false);
        out += (back.length ? 'L' + back.join(' ') + ' ' : '') + 'Z';
        cur = start.slice(); continue;
      }
      var a = tokens.slice(i, i + n).map(Number); i += n;
      if (a.length < n || a.some(function (v) { return !isFinite(v); })) break;
      var from = cur.slice(), p, j;
      if (upper === 'H' || upper === 'V') {
        p = upper === 'H' ? pt(a[0], rel ? 0 : cur[1], rel, from)
                          : pt(rel ? 0 : cur[0], a[0], rel, from);
        out += 'L' + linePts(from, p.abs, true).join(' '); cur = p.abs;
      } else if (upper === 'L') {
        p = pt(a[0], a[1], rel, from);
        out += 'L' + linePts(from, p.abs, true).join(' '); cur = p.abs;
      } else if (upper === 'A') {
        p = pt(a[5], a[6], rel, from);
        out += 'A' + warpNum(a[0] * widthAt(shape, p.abs[1])) + ' ' + a[1] + ' ' +
          a[2] + ' ' + a[3] + ' ' + a[4] + ' ' + p.text;
        cur = p.abs;
      } else {
        out += upper;
        for (j = 0; j < n; j += 2) {
          p = pt(a[j], a[j + 1], rel, from);
          out += (j ? ' ' : '') + p.text;
          cur = p.abs;
        }
        if (upper === 'M') start = cur.slice();
      }
      out += ' ';
    }
    return out.trim();
  }
  function warpSVG(svg, shape) {
    if (!shape || !svg) return svg;
    /* A rotated clipboard or pen turns about its own centre, so the
       centre moves with the body too. */
    svg = svg.replace(/rotate\((-?[\d.]+) (-?[\d.]+) (-?[\d.]+)\)/g,
      function (_, angle, x, y) {
        var w = warpPoint(shape, Number(x), Number(y));
        return 'rotate(' + angle + ' ' + warpNum(w[0]) + ' ' + warpNum(w[1]) + ')';
      });
    return svg.replace(/<(path|circle|ellipse|rect|line|polygon)([^>]*)>/g,
      function (whole, tag, attrs) {
        function get(name, fallback) {
          var m = attrs.match(new RegExp(' ' + name + '="(-?[\\d.]+)"'));
          return m ? Number(m[1]) : fallback;
        }
        function set(name, value) {
          var re = new RegExp(' ' + name + '="-?[\\d.]+"');
          attrs = re.test(attrs) ? attrs.replace(re, ' ' + name + '="' + warpNum(value) + '"')
                                 : attrs + ' ' + name + '="' + warpNum(value) + '"';
        }
        if (tag === 'path') {
          attrs = attrs.replace(/ d="([^"]*)"/, function (_, d) {
            return ' d="' + warpPath(d, shape) + '"';
          });
        } else if (tag === 'circle' || tag === 'ellipse') {
          var cx = get('cx', 0), cy = get('cy', 0), w = warpPoint(shape, cx, cy);
          set('cx', w[0]); set('cy', w[1]);
          if (tag === 'circle') set('r', get('r', 0) * (1 + widthAt(shape, cy)) / 2);
          else set('rx', get('rx', 0) * widthAt(shape, cy));
        } else if (tag === 'rect') {
          var x = get('x', 0), y = get('y', 0);
          var a = warpPoint(shape, x, y);
          var b = warpPoint(shape, x + get('width', 0), y + get('height', 0));
          set('x', Math.min(a[0], b[0])); set('y', Math.min(a[1], b[1]));
          set('width', Math.abs(b[0] - a[0])); set('height', Math.abs(b[1] - a[1]));
        } else if (tag === 'line') {
          [['x1', 'y1'], ['x2', 'y2']].forEach(function (pair) {
            var q = warpPoint(shape, get(pair[0], 0), get(pair[1], 0));
            set(pair[0], q[0]); set(pair[1], q[1]);
          });
        } else if (tag === 'polygon') {
          attrs = attrs.replace(/ points="([^"]*)"/, function (_, points) {
            var nums = points.match(/-?\d*\.?\d+/g) || [], done = [];
            for (var j = 0; j + 1 < nums.length; j += 2) {
              var q = warpPoint(shape, Number(nums[j]), Number(nums[j + 1]));
              done.push(warpNum(q[0]) + ',' + warpNum(q[1]));
            }
            return ' points="' + done.join(' ') + '"';
          });
        }
        return '<' + tag + attrs + '>';
      });
  }

  /* Hair and hijab, in two layers: what falls behind the face and over
     the shoulders, then what frames the face. The face itself never
     changes with body or hair: no makeup, no different features, just
     the same person with the traits they picked. Long hair and braids
     are side panels with the centre left open, so the V-neck, badge,
     and stethoscope stay visible instead of a solid slab over the
     scrubs. A hijab does cover the neck and shoulders, because that
     is what it is, and a scrub cap or headband still sits over it.
     Coordinates fit this clinician's head: face x 124 to 196, chin
     at y 106, shoulders from y 118. */
  function hairBackSVG(style, c) {
    if (style === 'long') {
      var panel = function (m) {   // m mirrors x about 160
        var x = function (v) { return m ? 320 - v : v; };
        return '<path d="M' + x(160) + ' 16 C' + x(132) + ' 16 ' + x(120) + ' 38 ' + x(122) + ' 76 ' +
          'C' + x(124) + ' 118 ' + x(118) + ' 158 ' + x(110) + ' 198 C' + x(120) + ' 207 ' + x(134) + ' 208 ' + x(140) + ' 200 ' +
          'C' + x(136) + ' 158 ' + x(137) + ' 112 ' + x(141) + ' 76 C' + x(144) + ' 48 ' + x(150) + ' 28 ' + x(160) + ' 16 Z" fill="' + c.main + '"/>' +
          '<g fill="none" stroke="' + c.line + '" stroke-width="2.4" opacity=".85" stroke-linecap="round">' +
          '<path d="M' + x(129) + ' 60 C' + x(128) + ' 108 ' + x(125) + ' 154 ' + x(118) + ' 196"/>' +
          '<path d="M' + x(137) + ' 52 C' + x(135) + ' 102 ' + x(133) + ' 152 ' + x(129) + ' 200"/></g>' +
          '<path d="M' + x(124) + ' 46 C' + x(123) + ' 94 ' + x(120) + ' 146 ' + x(114) + ' 190" fill="none" stroke="' + c.hi + '" stroke-width="3.2" opacity=".7" stroke-linecap="round"/>';
      };
      return panel(false) + panel(true);
    }
    if (style === 'braids') {
      var s = '';
      /* Three braids a side: a thick strand, then the woven segments
         as a dashed lighter pass over the same path. */
      [[132,112,182],[139,126,196],[146,139,188],[188,208,182],[181,194,196],[174,181,188]]
      .forEach(function (b) {
        var d = 'M' + b[0] + ' 54 C' + b[0] + ' 98 ' + b[1] + ' 134 ' + b[1] + ' ' + b[2];
        s += '<path d="' + d + '" fill="none" stroke="' + c.main + '" stroke-width="10" stroke-linecap="round"/>' +
             '<path d="' + d + '" fill="none" stroke="' + c.hi + '" stroke-width="10" stroke-linecap="butt" stroke-dasharray="3 9" opacity=".5"/>' +
             '<path d="' + d + '" fill="none" stroke="' + c.line + '" stroke-width="2.2" stroke-dasharray="2 10" opacity=".8"/>';
      });
      return s;
    }
    if (style === 'hijab') {
      return '<path d="M160 13 C130 13 119 40 121 78 C122 108 116 140 106 164 ' +
          'C122 186 140 194 160 196 C180 194 198 186 214 164 C204 140 198 108 199 78 ' +
          'C201 40 190 13 160 13 Z" fill="' + c.main + '"/>' +
        '<path d="M160 13 C137 13 126 32 125 68 C124 108 119 140 111 162 C120 176 132 184 143 189 ' +
          'C132 138 130 62 144 20 C149 15 154 13 160 13 Z" fill="' + c.hi + '" opacity=".55"/>' +
        '<path d="M199 78 C198 108 204 140 214 164 C205 180 191 190 177 194 ' +
          'C188 142 190 68 181 22 C193 31 200 51 199 78 Z" fill="' + c.line + '" opacity=".6"/>' +
        '<g fill="none" stroke="' + c.line + '" stroke-width="2.4" opacity=".75" stroke-linecap="round">' +
        '<path d="M134 124 C132 148 134 170 141 186"/><path d="M186 124 C188 148 186 170 179 186"/>' +
        '<path d="M160 132 C160 154 160 174 160 192"/></g>';
    }
    return '';
  }
  function hairFrontSVG(style, c, skinTone) {
    if (style === 'bald')
      return '<path d="M140 40 C146 29 155 24 164 24 C154 28 146 34 142 44 Z" fill="' + skinTone.hi + '" opacity=".8"/>';
    if (style === 'fade') {
      return '<path d="M126 72 C125 58 127 48 132 41 L139 46 C134 54 133 62 133 72 Z" fill="' + c.main + '" opacity=".42"/>' +
        '<path d="M194 72 C195 58 193 48 188 41 L181 46 C186 54 187 62 187 72 Z" fill="' + c.main + '" opacity=".42"/>' +
        '<path d="M127 54 C125 31 140 18 160 18 C180 18 195 31 193 54 ' +
          'C189 43 177 38 160 38 C143 38 131 43 127 54 Z" fill="' + c.main + '"/>' +
        '<path d="M134 36 C141 26 150 22 159 22 C148 26 140 31 135 40 Z" fill="' + c.hi + '" opacity=".9"/>' +
        '<g stroke="' + c.line + '" stroke-width="1.5" opacity=".8" fill="none">' +
        '<path d="M143 29 C150 25 160 24 170 25"/><path d="M139 36 C149 30 164 29 176 32"/></g>';
    }
    if (style === 'curly') {
      var s = '';
      [[128,64,10],[130,48,12],[138,33,13],[152,24,14],[168,24,14],[182,33,13],
       [190,48,12],[192,64,10],[144,40,12],[160,35,13],[176,40,12]].forEach(function (q) {
        s += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + q[2] + '" fill="' + c.main + '"/>';
      });
      s += '<g fill="none" stroke="' + c.hi + '" stroke-width="2.4" opacity=".85" stroke-linecap="round">';
      [[138,33],[152,24],[168,24],[182,33],[144,40],[176,40],[130,48],[190,48]].forEach(function (q) {
        s += '<path d="M' + (q[0] - 6) + ' ' + (q[1] + 2) + ' C' + (q[0] - 6) + ' ' + (q[1] - 5) + ' ' + (q[0] + 5) + ' ' + (q[1] - 6) + ' ' + (q[0] + 6) + ' ' + (q[1] + 1) + '"/>';
      });
      return s + '</g>';
    }
    if (style === 'long') {
      return '<path d="M124 70 C121 36 136 18 160 18 C184 18 199 36 196 70 ' +
          'C193 50 183 38 164 34 L160 47 L156 34 C137 38 127 50 124 70 Z" fill="' + c.main + '"/>' +
        '<g fill="none" stroke="' + c.hi + '" stroke-width="2.6" opacity=".8" stroke-linecap="round">' +
        '<path d="M156 31 C144 33 135 43 131 58"/><path d="M164 31 C176 33 185 43 189 58"/></g>';
    }
    if (style === 'braids') {
      return '<path d="M124 68 C122 36 136 19 160 19 C184 19 198 36 196 68 ' +
          'C192 50 180 41 160 41 C140 41 128 50 124 68 Z" fill="' + c.main + '"/>' +
        '<g fill="none" stroke="' + c.line + '" stroke-width="2.6" opacity=".9">' +
        '<path d="M160 20 V41"/><path d="M145 22 C143 29 142 35 142 43"/>' +
        '<path d="M175 22 C177 29 178 35 178 43"/><path d="M132 31 C131 38 131 46 132 54"/>' +
        '<path d="M188 31 C189 38 189 46 188 54"/></g>' +
        '<g fill="none" stroke="' + c.hi + '" stroke-width="2.2" opacity=".7">' +
        '<path d="M152 21 C151 28 151 34 151 41"/><path d="M168 21 C169 28 169 34 169 41"/></g>';
    }
    if (style === 'hijab') {
      /* The wrap framing the face: brow band, side bands, and the fold
         under the chin, over the drape drawn behind. */
      return '<path d="M123 68 C121 34 136 17 160 17 C184 17 199 34 197 68 ' +
          'C193 44 181 32 160 32 C139 32 127 44 123 68 Z" fill="' + c.main + '"/>' +
        '<path d="M123 62 C121 86 126 104 138 114 L146 107 C137 96 133 79 134 48 Z" fill="' + c.main + '"/>' +
        '<path d="M197 62 C199 86 194 104 182 114 L174 107 C183 96 187 79 186 48 Z" fill="' + c.main + '"/>' +
        '<path d="M136 102 C144 116 176 116 184 102 C186 124 175 136 160 136 C145 136 134 124 136 102 Z" fill="' + c.main + '"/>' +
        '<g fill="none" stroke="' + c.line + '" stroke-width="2.4" opacity=".8" stroke-linecap="round">' +
        '<path d="M127 60 C132 41 143 31 160 31 C177 31 188 41 193 60"/>' +
        '<path d="M140 112 C148 124 172 124 180 112"/></g>' +
        '<path d="M130 38 C137 25 147 19 156 19 C145 23 137 31 133 45 Z" fill="' + c.hi + '" opacity=".7"/>';
    }
    /* short hair, as first drawn */
    return '<path d="M124 52q-4-36 36-38q40 2 36 38q-4-18-16-22q-20-7-40 0q-12 4-16 22z" fill="' + c.main + '"/>' +
      '<g fill="none" stroke="' + c.hi + '" stroke-width="1.6" stroke-linecap="round" opacity=".55">' +
      '<path d="M134 34q8-12 24-14M140 42q8-13 26-15M152 30q14-6 28 0M132 46q4-10 12-16"/></g>' +
      '<g fill="none" stroke="' + c.line + '" stroke-width="1.4" stroke-linecap="round" opacity=".7">' +
      '<path d="M128 50q2-16 12-26M192 50q-2-16-12-26M146 32q6-8 16-10"/></g>';
  }

  /* Facial hair, six ways, in the picked hair colour. The short beard
     is the original clinician's, path and opacity exactly as first
     drawn, which is the other half of the byte-identical default.
     Coordinates fit the same face: mouth near y 94 to 99, chin at
     y 106, so a mustache sits above the mouth and a full beard frames
     the jaw and ends over the neck, above the scrub V. Hidden under a
     hijab by the caller, with the pick kept in the save. */
  function facialHairSVG(style, c) {
    var mustache = function (opacity) {
      return '<path d="M160 89 C153 85 143 86 139 91 C144 95 153 95 160 92 ' +
        'C167 95 176 95 181 91 C177 86 167 85 160 89 Z" fill="' + c.beard +
        '" opacity="' + opacity + '"/>';
    };
    if (style === 'stubble')
      return '<path d="M131 84 C129 102 140 115 160 116 C180 115 191 102 189 84 ' +
          'C186 94 180 100 172 102 C165 104 155 104 148 102 C140 100 134 94 131 84 Z" fill="' +
          c.beard + '" opacity=".30"/>' + mustache('.38') +
        '<g fill="none" stroke="' + c.beard + '" stroke-width="2" stroke-linecap="round" ' +
        'stroke-dasharray="1 6" opacity=".55"><path d="M138 104 C146 111 174 111 182 104"/>' +
        '<path d="M134 94 C137 104 143 110 150 113"/><path d="M186 94 C183 104 177 110 170 113"/></g>';
    if (style === 'mustache') return mustache('.95');
    if (style === 'goatee')
      return mustache('.95') +
        '<path d="M147 99 C147 112 152 119 160 120 C168 119 173 112 173 99 ' +
        'C167 103 153 103 147 99 Z" fill="' + c.beard + '" opacity=".95"/>' +
        '<path d="M156 97h8l-2 7h-4z" fill="' + c.beard + '" opacity=".95"/>' +
        '<g fill="none" stroke="' + c.hi + '" stroke-width="1.8" opacity=".7" stroke-linecap="round">' +
        '<path d="M154 106 C154 111 155 115 157 118"/><path d="M166 106 C166 111 165 115 163 118"/></g>';
    if (style === 'full-beard')
      return '<path d="M130 68 C126 96 136 121 160 128 C184 121 194 96 190 68 ' +
          'C188 82 183 92 175 97 C168 101 152 101 145 97 C137 92 132 82 130 68 Z" fill="' +
          c.beard + '" opacity=".97"/>' + mustache('.97') +
        '<g fill="none" stroke="' + c.hi + '" stroke-width="2.2" opacity=".65" stroke-linecap="round">' +
        '<path d="M140 92 C139 104 143 115 150 121"/><path d="M180 92 C181 104 177 115 170 121"/>' +
        '<path d="M160 108 C160 114 160 120 160 125"/><path d="M150 106 C150 112 152 118 155 123"/>' +
        '<path d="M170 106 C170 112 168 118 165 123"/></g>';
    if (style === 'short-beard')
      return '<path d="M131 82q-1 22 9 31q8 7 20 7t20-7q10-9 9-31q-3 12-11 17q-7 4-18 4t-18-4q-8-5-11-17z" fill="' + c.beard + '" opacity=".88"/>' +
        mustache('.9') +
        '<g fill="none" stroke="' + c.hi + '" stroke-width="1.5" stroke-linecap="round" opacity=".55">' +
        '<path d="M140 100q2 8 8 13M180 100q-2 8-8 13M160 108v9"/></g>';
    return '';   // none
  }

  function characterSVG(equipped, opts) {
    opts = opts || {};
    var u = String(opts.uid || Math.random().toString(36).slice(2, 8)).replace(/[^A-Za-z0-9]/g, '');
    function it(slot) { return ITEM_BY_ID[equipped[slot]] || ITEM_BY_ID[DEFAULT_EQUIPPED[slot]]; }
    var top = it('top'), bot = it('bottom'), coat = it('coat'), head = it('head'),
        kit = it('accessory'), shoes = it('shoes'), bag = it('bag');
    /* No appearance, or a damaged one, is the original clinician. */
    var appearance = sanitizeAppearance(opts.appearance);
    var shape = shapeFor(appearance);
    var tone = appearanceOption('skin', appearance.skin);
    var hairC = appearanceOption('hairColor', appearance.hairColor);
    var skin = tone.base, skinD = tone.shade;
    var backdrop = bgSVG(it('background'), u) + effectSVG(it('effect'));
    var artDefs = '<defs>' +
      '<radialGradient id="shade' + u + '"><stop offset="0" stop-color="#140c08" stop-opacity=".62"/>' +
      '<stop offset=".55" stop-color="#140c08" stop-opacity=".32"/>' +
      '<stop offset="1" stop-color="#140c08" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="hi' + u + '"><stop offset="0" stop-color="#ffe9d2" stop-opacity=".72"/>' +
      '<stop offset=".55" stop-color="#ffe9d2" stop-opacity=".3"/>' +
      '<stop offset="1" stop-color="#ffe9d2" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="glare' + u + '"><stop offset="0" stop-color="#eaf6f8" stop-opacity=".85"/>' +
      '<stop offset="1" stop-color="#eaf6f8" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="skin' + u + '" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0" stop-color="' + skinD + '"/>' +
      '<stop offset=".22" stop-color="' + tone.hi + '"/>' +
      '<stop offset=".48" stop-color="' + skin + '"/>' +
      '<stop offset="1" stop-color="' + mixHex(skinD, '#140c08', .3) + '"/></linearGradient>' +
      clothGrad('top' + u, top.c1) + clothGrad('bot' + u, bot.c1) +
      clothGrad('coat' + u, coat.c1) + clothGrad('hair' + u, hairC.main) + '</defs>';
    var s = '', bagBack = '', bagFront = '';

    /* bag behind the body */
    if (bag.art === 'pack' || bag.art === 'geopack')
      bagBack += '<rect x="206" y="128" width="58" height="118" rx="24" fill="' + bag.c1 + '"/>' +
        '<rect x="216" y="176" width="38" height="48" rx="12" fill="#000" opacity=".18"/>' +
        '<path d="M216 176h38" stroke="' + bag.c2 + '" stroke-width="4"/>' +
        (bag.art === 'geopack' ? geoPattern(bag.c2, 214, 140, 48, 96, 20) : '') +
        '<rect x="228" y="112" width="20" height="24" rx="10" fill="none" stroke="' + bag.c1 + '" stroke-width="7"/>';
    if (bag.art === 'tote' || bag.art === 'satchel')
      bagBack += '<path d="M232 252l8 92q1 12 14 12h34q13 0 14-12l6-92z" fill="' + bag.c1 + '"/>' +
        '<path d="M232 252h76l-4 30h-68z" fill="#000" opacity=".16"/>' +
        '<rect x="256" y="274" width="22" height="14" rx="4" fill="' + bag.c2 + '"/>' +
        '<path d="M244 252q-8-70 24-118" fill="none" stroke="' + bag.c1 + '" stroke-width="8"/>';

    /* scrubs trousers: waistband, drawstring, pockets, seams, cuffs */
    s += '<path d="M104 238h112q4 44 2 92q-2 56-6 106q-1 8-9 8h-30q-8 0-9-8q-2-58-4-128q-2 70-4 128q-1 8-9 8h-30q-8 0-9-8q-4-50-6-106q-2-48 2-92z" fill="url(#bot' + u + ')"/>' +
      softC(u, 128, 300, 17, 62, 'hi', .3, 3) + softC(u, 192, 300, 16, 62, 'hi', .2, -3) +
      softC(u, 160, 340, 13, 86, 'shade', .8) + softC(u, 128, 250, 46, 14, 'shade', .55) +
      softC(u, 126, 388, 18, 10, 'shade', .5) + softC(u, 194, 388, 18, 10, 'shade', .55) +
      '<g fill="none" stroke="#060d12" stroke-width="1.6" stroke-linecap="round" opacity=".38">' +
      '<path d="M116 282q-2 60 2 122M142 300q2 56 0 112M178 300q-2 56 0 112M204 282q2 60-2 122"/>' +
      '<path d="M112 402q16 6 34 2M174 404q18 4 34-2M118 272q14 10 30 12M202 272q-14 10-30 12"/></g>' +
      '<path d="M160 238v70M102 258h116" stroke="#000" stroke-width="3" opacity=".22"/>' +
      '<path d="M150 248q10 8 20 0M156 252l-5 24M165 252l6 22" fill="none" stroke="' + bot.c2 + '" stroke-width="3.4" stroke-linecap="round"/>' +
      '<circle cx="151" cy="279" r="3.4" fill="' + bot.c2 + '"/><circle cx="171" cy="277" r="3.4" fill="' + bot.c2 + '"/>' +
      '<path d="M106 262q20 4 24 22l-4 26q-14 2-24-4zM214 262q-20 4-24 22l4 26q14 2 24-4z" fill="#000" opacity=".14"/>' +
      '<path d="M106 262q20 4 24 22M214 262q-20 4-24 22" fill="none" stroke="#000" stroke-width="3" opacity=".28"/>' +
      '<path d="M96 424h52M172 424h52" stroke="#000" stroke-width="4" opacity=".2"/>';
    if (bot.art === 'cargo' || bot.art === 'honours')
      s += '<rect x="98" y="326" width="38" height="48" rx="7" fill="#000" opacity=".16"/><rect x="184" y="326" width="38" height="48" rx="7" fill="#000" opacity=".16"/>' +
        '<path d="M98 342h38M184 342h38" stroke="' + bot.c2 + '" stroke-width="3.4"/>' +
        '<circle cx="117" cy="350" r="3.4" fill="' + bot.c2 + '"/><circle cx="203" cy="350" r="3.4" fill="' + bot.c2 + '"/>';
    if (bot.art === 'piped' || bot.art === 'honours')
      s += '<path d="M100 252l-4 178M220 252l4 178" stroke="' + bot.c2 + '" stroke-width="5"/>';
    if (bot.art === 'geo') s += geoPattern(bot.c2, 108, 280, 108, 140, 26);

    /* shoes */
    [0, 1].forEach(function (side) {
      var x = side ? 168 : 96, dir = side ? 1 : -1;
      s += '<ellipse cx="' + (x+29) + '" cy="460" rx="32" ry="6" fill="url(#shade' + u + ')"/>' +
        '<path d="M' + (x+11) + ' 454q-2-11 5-17q6-6 15-6q10 0 16 6q7 6 6 17z" fill="' + shoes.c1 + '"/>' +
        '<path d="M' + (x+11) + ' 454q-2-11 5-17q6-6 15-6q10 0 16 6q7 6 6 17z" fill="#060d12" opacity=".14"/>' +
        softC(u, x + 24, 440, 11, 7, 'hi', .45, -18) + softC(u, x + 48, 448, 8, 10, 'shade', .6) +
        '<path d="M' + (x+17) + ' 433q13-5 26 1l-2 6q-11-5-22-1z" fill="#060d12" opacity=".42"/>' +
        '<g fill="none" stroke="' + shoes.c2 + '" stroke-width="2.6" stroke-linecap="round">' +
        '<path d="M' + (x+21) + ' 440l18 2M' + (x+20) + ' 445l20 2M' + (x+20) + ' 450l20 1"/></g>' +
        '<path d="M' + (x+8) + ' 454h48q2 6-4 7h-40q-6-1-4-7z" fill="#dfe6e2"/>' +
        '<path d="M' + (x+8) + ' 458h48" stroke="#8fa3a8" stroke-width="2"/>';
      if (shoes.art === 'cushion' || shoes.art === 'honours')
        s += '<path d="M' + (x+12) + ' 452h40" stroke="' + shoes.c2 + '" stroke-width="5" stroke-linecap="round" stroke-dasharray="7 6"/>';
      if (shoes.art === 'pulse')
        s += '<path d="' + pulsePath(x+14, 448, 36, 10) + '" fill="none" stroke="' + shoes.c2 + '" stroke-width="2.6"/>';
    });

    /* arms: scrub sleeves at the shoulder, forearms, hands.
       Absolute mirrored points, so both sides match exactly. */
    [0, 1].forEach(function (side) {
      var m = side ? 1 : -1;
      function X(o) { return 160 + m * o; }
      function poly(points, fill) {
        return '<path d="M' + points.map(function (q) { return X(q[0]) + ' ' + q[1]; }).join('L') +
               'Z" fill="' + fill + '" stroke="' + fill + '" stroke-width="10" stroke-linejoin="round"/>';
      }
      var longSleeve = coat.art === 'lab' || coat.art === 'senior' || coat.art === 'jacket';
      /* forearm tapering to the wrist, a hand with fingers and thumb,
         then the sleeve over the deltoid and upper arm. Absolute
         mirrored points throughout, so both sides match exactly. */
      function P(pts) { return pts.map(function (q, i) {
        return (i ? 'L' : 'M') + X(q[0]) + ' ' + q[1]; }).join(' ') + 'Z'; }
      s += '<path d="' + P([[47,186],[62,181,'C'],[72,181],[78,184],[80,218,'C'],[82,248],[80,272],
          [76,282],[66,284,'C'],[60,284],[57,278],[53,252,'C'],[49,224],[47,204]]) +
        '" fill="url(#skin' + u + ')"/>' +
        softC(u, X(66), 222, 9, 40, 'hi', .42, m * 5) + softC(u, X(52), 232, 7, 42, 'shade', .6, m * 4) +
        '<path d="' + P([[60,276],[58,292,'C'],[58,306],[61,316],[66,320,'C'],[70,322],[73,320],
          [76,322],[82,320,'C'],[86,316],[86,306],[85,292,'C'],[84,284],[82,278],[72,274,'C'],[66,273],[60,276]]) +
        '" fill="url(#skin' + u + ')"/>' +
        '<path d="' + P([[60,286],[52,290,'C'],[50,298],[52,306],[58,310,'C'],[62,304],[63,296]]) +
        '" fill="' + skin + '"/>' +
        '<g fill="none" stroke="' + skinD + '" stroke-width="1.7" stroke-linecap="round" opacity=".85">' +
        '<path d="M' + X(68) + ' 302L' + X(68) + ' 317M' + X(75) + ' 303L' + X(75) + ' 318M' +
        X(82) + ' 300L' + X(82) + ' 314M' + X(61) + ' 289C' + X(68) + ' 293 ' + X(78) + ' 293 ' + X(84) + ' 289"/></g>' +
        '<path d="' + P([[36,112],[52,108,'C'],[64,110],[72,118],[80,136,'C'],[84,160],[84,188],
          [68,196,'C'],[56,199],[46,198],[41,172,'C'],[37,148],[35,130]]) +
        '" fill="url(#' + (longSleeve ? 'coat' : 'top') + u + ')"/>' +
        softC(u, X(64), 134, 14, 30, 'hi', .34, m * 10) + softC(u, X(42), 158, 9, 38, 'shade', .68, m * 5) +
        '<g fill="none" stroke="#060d12" stroke-width="1.6" stroke-linecap="round" opacity=".4">' +
        '<path d="M' + X(50) + ' 128C' + X(55) + ' 152 ' + X(55) + ' 172 ' + X(52) + ' 192M' +
        X(72) + ' 136C' + X(76) + ' 158 ' + X(76) + ' 176 ' + X(74) + ' 190"/></g>' +
        '<path d="M' + X(44) + ' 195C' + X(58) + ' 199 ' + X(72) + ' 196 ' + X(84) + ' 188" fill="none" stroke="#000" stroke-width="3.4" opacity=".3"/>';
      if (longSleeve)
        s += '<path d="' + P([[44,188],[60,182,'C'],[74,181],[83,184],[86,218,'C'],[88,248],[86,272],
            [74,278,'C'],[66,280],[59,278],[53,252,'C'],[48,222],[44,204]]) +
             '" fill="url(#coat' + u + ')"/>' +
             softC(u, X(68), 226, 10, 42, 'hi', .3, m * 5) + softC(u, X(52), 234, 7, 42, 'shade', .62, m * 4) +
             '<g fill="none" stroke="#060d12" stroke-width="1.6" stroke-linecap="round" opacity=".38">' +
             '<path d="M' + X(58) + ' 200C' + X(62) + ' 230 ' + X(65) + ' 254 ' + X(67) + ' 272M' +
             X(78) + ' 206C' + X(81) + ' 232 ' + X(82) + ' 252 ' + X(81) + ' 268"/></g>' +
             '<path d="M' + X(58) + ' 273C' + X(68) + ' 278 ' + X(78) + ' 276 ' + X(87) + ' 270" fill="none" stroke="' + coat.c2 + '" stroke-width="4"/>';
    });

    /* scrubs top: shoulders, V-neck band, seams, chest and patch pockets */
    s += '<path d="M104 118q56-18 112 0l10 132q-66 14-132 0z" fill="url(#top' + u + ')"/>' +
      softC(u, 138, 158, 38, 44, 'hi', .34, -8) + softC(u, 160, 122, 42, 13, 'shade', .55) +
      softC(u, 102, 186, 14, 62, 'shade', .72) + softC(u, 220, 186, 14, 62, 'shade', .8) +
      softC(u, 160, 246, 58, 13, 'shade', .6) +
      '<g fill="none" stroke="#060d12" stroke-width="1.7" stroke-linecap="round" opacity=".36">' +
      '<path d="M118 150q-4 42 2 92M140 176q-2 34 2 68M182 176q2 34-2 68M204 150q4 42-2 92"/>' +
      '<path d="M110 132q12 12 14 30M212 132q-12 12-14 30M126 228q34 8 70 0"/></g>' +
      '<path d="M104 118q10 66 4 132M216 118q-10 66-4 132" fill="none" stroke="#000" stroke-width="3" opacity=".18"/>' +
      '<path d="M132 108l28 38 28-38q-28-10-56 0z" fill="url(#skin' + u + ')"/>' + softC(u, 160, 112, 22, 10, 'shade', .6) +
      '<path d="M128 106l32 44 32-44" fill="none" stroke="' + top.c2 + '" stroke-width="7" stroke-linejoin="round"/>' +
      '<path d="M128 106l32 44 32-44" fill="none" stroke="#000" stroke-width="2" opacity=".22" stroke-linejoin="round"/>' +
      topDetail(top, u) +
      '<rect x="112" y="206" width="36" height="38" rx="6" fill="#000" opacity=".15"/>' +
      '<rect x="176" y="206" width="36" height="38" rx="6" fill="#000" opacity=".15"/>' +
      '<path d="M112 206h36M176 206h36" stroke="#000" stroke-width="3" opacity=".3"/>' +
      '<path d="M118 244v-32M206 244v-32" stroke="#fff" stroke-width="1.8" opacity=".35" stroke-dasharray="4 4"/>';

    /* coat or layer, worn open over the scrubs */
    if (coat.art === 'lab' || coat.art === 'senior') {
      s += '<path d="M132 104l-34 12-8 196q26 10 52 6l6-150-22-38z" fill="url(#coat' + u + ')"/>' +
        '<path d="M188 104l34 12 8 196q-26 10-52 6l-6-150 22-38z" fill="url(#coat' + u + ')"/>' +
        '<path d="M132 104l-6 26 22 38-14-58zM188 104l6 26-22 38 14-58z" fill="#d5dedb"/>' +
        '<path d="M126 130l22 38M194 130l-22 38" fill="none" stroke="' + coat.c2 + '" stroke-width="3.4"/>' +
        '<rect x="98" y="252" width="38" height="44" rx="6" fill="#000" opacity=".08"/>' +
        '<rect x="186" y="252" width="38" height="44" rx="6" fill="#000" opacity=".08"/>' +
        '<path d="M98 252h38M186 252h38" stroke="#9db3ae" stroke-width="3.4"/>' +
        '<circle cx="150" cy="210" r="4" fill="' + coat.c2 + '"/><circle cx="150" cy="244" r="4" fill="' + coat.c2 + '"/><circle cx="150" cy="278" r="4" fill="' + coat.c2 + '"/>';
      if (coat.art === 'senior')
        s += '<path d="M104 150h24M192 150h24" stroke="' + coat.c2 + '" stroke-width="5"/>' +
             '<circle cx="206" cy="176" r="10" fill="' + coat.c2 + '"/><path d="M206 170v12M200 176h12" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>';
    } else if (coat.art === 'vest' || coat.art === 'jacket') {
      s += '<path d="M130 106l-32 12-6 140q28 10 54 4l4-104-24-34z" fill="url(#coat' + u + ')"/>' +
        '<path d="M190 106l32 12 6 140q-28 10-54 4l-4-104 24-34z" fill="url(#coat' + u + ')"/>' +
        '<path d="M150 158l-4 104M170 158l4 104" stroke="' + coat.c2 + '" stroke-width="4" stroke-dasharray="6 5"/>' +
        '<rect x="128" y="176" width="7" height="16" rx="3" fill="' + coat.c2 + '"/>' +
        '<path d="M104 226l30-10M216 226l-30-10" stroke="#000" stroke-width="4" opacity=".25"/>' +
        '<path d="M126 104q34-14 68 0l-8 18q-26-10-52 0z" fill="url(#coat' + u + ')"/>';
    }

    /* hair behind the face, then neck, head, hair, face. A hijab
       covers the neck and ears; every other style keeps them. */
    s += hairBackSVG(appearance.hairStyle, hairC) +
      (appearance.hairStyle === 'hijab' ? '' :
      '<rect x="146" y="82" width="28" height="34" rx="10" fill="url(#skin' + u + ')"/>' + softC(u, 160, 92, 17, 12, 'shade', .85) +
      '<path d="M146 92q14 10 28 0v14q-14 8-28 0z" fill="' + skinD + '" opacity=".55"/>' +
      '<ellipse cx="124" cy="66" rx="7" ry="11" fill="' + skin + '"/><ellipse cx="196" cy="66" rx="7" ry="11" fill="' + skin + '"/>') +
      '<path d="M126 44q0-24 34-24t34 24q2 34-10 50q-10 12-24 12t-24-12q-12-16-10-50z" fill="url(#skin' + u + ')"/>' +
      /* a face in tone: forehead and cheek planes, sockets, almond
         eyes with irises, tapered brows, a nose with a bridge, tip
         and nostrils, and lips rather than a smile line */
      softC(u, 152, 40, 24, 16, 'hi', .55) + softC(u, 130, 70, 10, 30, 'shade', .5) +
      softC(u, 192, 72, 9, 30, 'shade', .62) + softC(u, 160, 104, 20, 9, 'shade', .45) +
      softC(u, 140, 80, 13, 9, 'hi', .42, -14) + softC(u, 181, 80, 13, 9, 'hi', .3, 14) +
      softC(u, 144, 66, 11, 6, 'shade', .62) + softC(u, 176, 66, 11, 6, 'shade', .62) +
      hairFrontSVG(appearance.hairStyle, hairC, tone) +
      '<path d="M134 59q9-6 20-3q-9 4-20 6zM186 59q-9-6-20-3q9 4 20 6z" fill="' + hairC.brow + '"/>' +
      '<path d="M136 68q8-6 16 0q-8 5-16 0zM168 68q8-6 16 0q-8 5-16 0z" fill="#e9e0d4"/>' +
      '<circle cx="144" cy="67.6" r="3.6" fill="#3a2415"/><circle cx="176" cy="67.6" r="3.6" fill="#3a2415"/>' +
      '<circle cx="144" cy="67.6" r="1.8" fill="#120a06"/><circle cx="176" cy="67.6" r="1.8" fill="#120a06"/>' +
      '<circle cx="145.4" cy="66.2" r="1" fill="#fff" opacity=".9"/><circle cx="177.4" cy="66.2" r="1" fill="#fff" opacity=".9"/>' +
      '<g fill="none" stroke="#1c110a" stroke-width="2.2" stroke-linecap="round">' +
      '<path d="M135.5 68q8.5-7 17 0M167.5 68q8.5-7 17 0"/></g>' +
      '<g fill="none" stroke="' + skinD + '" stroke-width="1.4" stroke-linecap="round" opacity=".75">' +
      '<path d="M137 71.5q7 4 14 0M169 71.5q7 4 14 0M136 62q8-3 16 0M168 62q8-3 16 0"/></g>' +
      '<path d="M160 66q-2 10-3 16" fill="none" stroke="#ffe9d2" stroke-width="2.6" stroke-linecap="round" opacity=".2"/>' +
      softC(u, 160, 85, 9, 5, 'shade', .68) + softC(u, 158, 80, 6, 5, 'hi', .5) +
      '<ellipse cx="154.5" cy="85.5" rx="2.2" ry="1.5" fill="#241209" opacity=".85"/>' +
      '<ellipse cx="165.5" cy="85.5" rx="2.2" ry="1.5" fill="#241209" opacity=".85"/>' +
      '<path d="M151 82q-3 4 1 7M169 82q3 4-1 7" fill="none" stroke="' + skinD + '" stroke-width="1.8" stroke-linecap="round"/>' +
      '<path d="M147 94.5q6-4 10-1.5q2 1.2 3 1.2q1 0 3-1.2q4-2.5 10 1.5q-5 7-13 7q-8 0-13-7z" fill="' + tone.lip + '"/>' +
      '<path d="M148 94.8q12 3.4 24 0" fill="none" stroke="#241209" stroke-width="1.8" stroke-linecap="round" opacity=".8"/>' +
      softC(u, 160, 99, 8, 3, 'hi', .45) +
      (appearance.hairStyle !== 'hijab'
        ? facialHairSVG(appearance.facialHair, hairC) : '');

    /* caps and headwear */
    if (head.art === 'band')
      s += '<path d="M124 50q36-20 72 0l-2 15q-34-16-68 0z" fill="' + head.c1 + '"/>' +
           '<path d="M126 56q34-17 68 0" fill="none" stroke="' + head.c2 + '" stroke-width="3.4"/>';
    else if (head.art !== 'none') {
      s += '<path d="M120 54q-2-42 40-44q42 2 40 44q-40-14-80 0z" fill="' + head.c1 + '"/>' +
        '<path d="M120 54q40-14 80 0l-2 12q-38-12-76 0z" fill="#000" opacity=".2"/>' +
        '<path d="M196 48q18 4 14 24M198 42q16-2 20 12" fill="none" stroke="' + head.c1 + '" stroke-width="6" stroke-linecap="round"/>' +
        '<path d="M160 12v34M132 18q6 14 4 30M188 18q-6 14-4 30" fill="none" stroke="#000" stroke-width="2.4" opacity=".2"/>';
      if (head.art === 'geocap' || head.art === 'honourscap') s += geoPattern(head.c2, 132, 22, 58, 26, 18);
      if (head.art === 'pulsecap') s += '<path d="' + pulsePath(128,36,64,20) + '" fill="none" stroke="' + head.c2 + '" stroke-width="3"/>';
      if (head.art === 'honourscap') s += '<circle cx="160" cy="34" r="9" fill="' + head.c2 + '"/><path d="M160 29v10M155 34h10" stroke="#07333d" stroke-width="3" stroke-linecap="round"/>';
    }

    /* clinical kit: badge, pens, stethoscope, clipboard */
    function badge(x, y) {
      return '<rect x="' + (x+12) + '" y="' + (y-14) + '" width="8" height="16" rx="3" fill="#9fc2c4"/>' +
        '<rect x="' + x + '" y="' + y + '" width="34" height="46" rx="6" fill="#eef4f2"/>' +
        '<rect x="' + x + '" y="' + y + '" width="34" height="11" rx="5" fill="#0e7c86"/>' +
        '<circle cx="' + (x+17) + '" cy="' + (y+22) + '" r="7" fill="' + skin + '"/>' +
        '<path d="M' + (x+7) + ' ' + (y+36) + 'h20M' + (x+10) + ' ' + (y+42) + 'h14" stroke="#7fa3a8" stroke-width="3" stroke-linecap="round"/>';
    }
    function stethoscope(c, metal) {
      return '<path d="M140 110q-10 52 8 80q8 13 22 14" fill="none" stroke="' + c + '" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M180 110q8 40-2 68q-4 12-14 20" fill="none" stroke="' + c + '" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M166 204q14 8 24 2" fill="none" stroke="' + c + '" stroke-width="6" stroke-linecap="round"/>' +
        '<path d="M140 110l-6 22M180 110l6 22" stroke="' + metal + '" stroke-width="5" stroke-linecap="round"/>' +
        '<circle cx="133" cy="136" r="5" fill="' + metal + '"/><circle cx="187" cy="136" r="5" fill="' + metal + '"/>' +
        '<circle cx="202" cy="206" r="17" fill="' + metal + '"/><circle cx="202" cy="206" r="12" fill="#31424e"/>' +
        '<circle cx="202" cy="206" r="6" fill="' + c + '"/>';
    }
    if (kit.art === 'badge') s += badge(188, 158);
    if (kit.art === 'steth') s += stethoscope(kit.c1, kit.c2);
    if (kit.art === 'both' || kit.art === 'mentor') s += stethoscope(kit.c1, '#c7d3d8') + badge(102, 164);
    if (kit.art === 'pens' || kit.art === 'mentor')
      s += (kit.art === 'pens' ? badge(188, 158) : '') +
        '<rect x="118" y="182" width="6" height="34" rx="3" fill="#1d4e89" transform="rotate(-7 121 199)"/>' +
        '<rect x="130" y="180" width="6" height="36" rx="3" fill="' + kit.c1 + '" transform="rotate(5 133 198)"/>' +
        '<rect x="141" y="184" width="7" height="30" rx="3.5" fill="#eef4f2"/>' +
        '<circle cx="144.5" cy="182" r="4.4" fill="#ffc857"/>';
    if (kit.art === 'clipboard' || kit.art === 'mentor')
      s += '<g transform="rotate(-7 76 286)"><rect x="42" y="228" width="68" height="112" rx="8" fill="' + (kit.art==='clipboard'?kit.c1:'#123c4d') + '"/>' +
        '<rect x="50" y="240" width="52" height="92" rx="4" fill="#eef4f2"/>' +
        '<rect x="64" y="222" width="24" height="16" rx="6" fill="#9fc2c4"/>' +
        '<path d="M57 258h38M57 274h38M57 290h26" stroke="#7fa3a8" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="' + pulsePath(55,318,42,20) + '" fill="none" stroke="#0e7c86" stroke-width="3"/></g>';
    s += softC(u, 160, 132, 52, 14, 'shade', .32);
    if (bag.art === 'pack' || bag.art === 'geopack')
      bagFront += '<path d="M204 118q22 42 10 104" fill="none" stroke="' + bag.c1 + '" stroke-width="13"/>' +
           '<path d="M204 118q22 42 10 104" fill="none" stroke="' + bag.c2 + '" stroke-width="3.4" stroke-dasharray="8 7"/>';

    return '<svg viewBox="' + (opts.viewBox || '0 0 320 480') + '" role="img" aria-label="' +
      escapeHtml(opts.label || 'Your clinician in scrubs') + '" xmlns="http://www.w3.org/2000/svg">' +
      artDefs + backdrop + warpSVG(bagBack, bagShapeFor(shape)) + warpSVG(s, shape) +
      warpSVG(bagFront, bagShapeFor(shape)) + '</svg>';
  }

  var CORE = {
    SAVE_KEY: SAVE_KEY, SHOP_ITEMS: SHOP_ITEMS, ITEM_BY_ID: ITEM_BY_ID, POWER_UPS: POWER_UPS,
    SLOT_LABELS: SLOT_LABELS, DEFAULT_EQUIPPED: DEFAULT_EQUIPPED,
    levelInfo: levelInfo, streakBonus: streakBonus, streakMilestoneCoins: streakMilestoneCoins,
    defaultSave: defaultSave, sanitizeSave: sanitizeSave, applyAnswer: applyAnswer,
    finishRoundRewards: finishRoundRewards, recordHistory: recordHistory,
    buyItem: buyItem, toggleEquip: toggleEquip, buyPowerUp: buyPowerUp,
    activatePowerUp: activatePowerUp, useElimination: useElimination, exchangeXP: exchangeXP,
    encodeBackup: encodeBackup, decodeBackup: decodeBackup,
    normalizeData: normalizeData, normalizeTracings: normalizeTracings, poolForMode: poolForMode,
    wrongReasonFor: wrongReasonFor, buildTermIndex: buildTermIndex, termMatcher: termMatcher,
    linkTerms: linkTerms, dominantTerms: dominantTerms,
    suppressedTermsForItem: suppressedTermsForItem,
    normalizeFlashcards: normalizeFlashcards, flashcardDeck: flashcardDeck,
    markFlashcard: markFlashcard, flashcardCounts: flashcardCounts,
    suppressedTermsForCard: suppressedTermsForCard,
    escapeHtml: escapeHtml, characterSVG: characterSVG,
    APPEARANCE_OPTIONS: APPEARANCE_OPTIONS, DEFAULT_APPEARANCE: DEFAULT_APPEARANCE,
    sanitizeAppearance: sanitizeAppearance, shapeFor: shapeFor, bagShapeFor: bagShapeFor,
    widthAt: widthAt, heightShiftAt: heightShiftAt, warpSVG: warpSVG, warpPoint: warpPoint,
    HEIGHT_SHIFTS: HEIGHT_SHIFTS, APPEARANCE_SLIDERS: APPEARANCE_SLIDERS,
    appearanceSliderText: appearanceSliderText, facialHairSVG: facialHairSVG,
    BACKUP_MARKER: BACKUP_MARKER,
    effectiveDailyStreak: effectiveDailyStreak, shuffle: shuffle
  };
  root.QuizCore = CORE;
  if (typeof module !== 'undefined' && module.exports) module.exports = CORE;
  if (typeof document === 'undefined') return;

  /* ================= browser screen ================= */
  var DATA = normalizeData(root.QUIZ_DATA);
  var TRACINGS = normalizeTracings(root.TRACINGS);
  var FLASHCARDS = normalizeFlashcards(root.FLASHCARDS, DATA.chapters);
  var VISUALS = root.QUIZ_VISUALS || { diagrams: {}, questions: {}, flashcards: {} };
  var TRACING_IDS = {};
  TRACINGS.forEach(function (t) { TRACING_IDS[t.id] = 1; });
  var TERM_INDEX = buildTermIndex(DATA.glossary);
  var MATCHER = termMatcher(TERM_INDEX);
  var app = document.getElementById('app');
  var screen = 'home', quiz = null, shopSlot = 'top', lastRound = null, glossaryQuery = '';
  var flash = { filter: 'all', order: null, index: 0, flipped: false };

  function loadSave() {
    try { return sanitizeSave(JSON.parse(localStorage.getItem(SAVE_KEY) || 'null')); }
    catch (e) { return defaultSave(); }
  }
  var save = loadSave();
  function persist() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) { /* private mode: play on */ }
  }
  function terms(text, suppressed) { return linkTerms(text, TERM_INDEX, MATCHER, suppressed); }
  function mergeSuppressed(a, b) {
    var out = {};
    [a, b].forEach(function (set) {
      Object.keys(set || {}).forEach(function (k) { out[k] = 1; });
    });
    return out;
  }
  function esc(text) { return escapeHtml(text); }
  function subjectLabel(s) { return s === 'ekg' ? 'Electrocardiogram (EKG)' : 'Phlebotomy'; }
  function chapterById(id) { return DATA.chapters.filter(function (c) { return c.id === id; })[0]; }
  function reducedMotion() {
    return save.reducedMotion || (root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  function toast(text) {
    var el = document.getElementById('toast');
    el.textContent = text; el.hidden = false;
    clearTimeout(toast.t);
    toast.t = setTimeout(function () { el.hidden = true; }, 3200);
  }
  function applyTheme() {
    var theme = ITEM_BY_ID[save.equipped.theme] || ITEM_BY_ID[DEFAULT_EQUIPPED.theme];
    document.documentElement.style.setProperty('--accent', theme.c1);
    document.documentElement.style.setProperty('--accent-2', theme.c2);
    document.body.classList.toggle('reduced-motion', reducedMotion());
  }
  function renderHeader() {
    var li = levelInfo(save.lifetimeXP);
    document.getElementById('stats').innerHTML =
      '<span class="stat stat-level"><span class="stat-label">Level</span>' + li.level + '</span>' +
      '<span class="stat stat-xp" title="Lifetime experience points"><span class="stat-label">Experience points</span>' + save.lifetimeXP + '</span>' +
      '<span class="stat stat-coins"><span class="stat-label">Coins</span>' + save.coins + '</span>' +
      '<span class="stat stat-streak"><span class="stat-label">Streak</span>' + save.streak + '</span>' +
      '<span class="stat stat-days"><span class="stat-label">Days</span>' + effectiveDailyStreak(save) + '</span>';
    document.getElementById('level-fill').style.width = Math.round(li.fraction * 100) + '%';
    ['home','study','flashcards','shop','profile'].forEach(function (name) {
      var tab = document.getElementById('tab-' + name);
      var on = screen === name || (name === 'home' && (screen === 'quiz' || screen === 'results'));
      tab.classList.toggle('active', on);
      if (on) tab.setAttribute('aria-current', 'page'); else tab.removeAttribute('aria-current');
    });
  }

  function modeCard(mode, title, desc, count, accent, chapterId) {
    return '<button type="button" class="mode-card" style="--card-accent:' + accent + '" data-action="start" data-mode="' +
      mode + '"' + (chapterId ? ' data-chapter="' + esc(chapterId) + '"' : '') + (count ? '' : ' disabled') + '>' +
      '<span class="mode-title">' + esc(title) + '</span><span class="mode-desc">' + esc(desc) + '</span>' +
      '<span class="mode-count">' + (count ? count + (count === 1 ? ' question' : ' questions') : 'Nothing here yet') + '</span></button>';
  }
  function renderHome() {
    var li = levelInfo(save.lifetimeXP);
    var ekg = poolForMode(DATA, TRACINGS, 'ekg').length;
    var phleb = poolForMode(DATA, TRACINGS, 'phlebotomy').length;
    var missed = poolForMode(DATA, TRACINGS, 'missed', null, save.missed).length;
    var html = '';
    if (DATA.placeholder)
      html += '<p class="notice"><strong>Placeholder questions.</strong> The real question file has not been dropped in yet, so these are only here to test the site.</p>';
    html += '<section class="hero"><div class="hero-copy">' +
      '<p class="eyebrow">Clinical skills refresher</p>' +
      '<h1>' + terms('Electrocardiogram and phlebotomy, one shift at a time.') + '</h1>' +
      '<p class="muted">Original practice questions for job readiness, with tappable terminology in questions, choices, and explanations, plus experience points (XP), levels, streaks, coins, and a shop for your clinician. Progress saves on this device. Tapping a highlighted term shows its definition and never picks an answer.</p>' +
      '<div class="button-row"><button type="button" class="btn btn-ghost" data-action="nav" data-screen="study">Study the definitions</button></div>' +
      '<div class="level-card"><div><strong>Level ' + li.level + '</strong><span class="muted"> · ' + li.intoLevel + ' of ' + li.needForNext +
      ' experience points to the next level</span></div><div class="bar"><span style="width:' + Math.round(li.fraction*100) + '%"></span></div>' +
      '<p class="small muted">' + save.totalAnswered + ' answered · ' +
      (save.totalAnswered ? Math.round(save.totalCorrect / save.totalAnswered * 100) : 0) +
      ' percent correct · best streak ' + save.bestStreak + ' · ' + save.coins + ' coins</p></div></div>' +
      '<div class="hero-art">' + characterSVG(save.equipped, { uid: 'hero', appearance: save.appearance }) + '</div></section>';

    html += '<section class="section"><h2>Choose a round</h2><div class="mode-grid">' +
      modeCard('quick', 'Quick 10', 'Ten mixed questions. The normal daily session.', Math.min(10, DATA.questions.length), '#ffc857') +
      modeCard('ekg', 'Electrocardiogram (EKG)', 'Safety, acquisition, analysis and interpretation.', ekg, '#2fd4c4') +
      modeCard('phlebotomy', 'Phlebotomy', 'Fundamentals through processing and skills challenges.', phleb, '#ff7a66') +
      modeCard('mixed', 'Mixed', 'Every question, both subjects, shuffled.', DATA.questions.length, '#4fe3b1') +
      modeCard('missed', 'Retry Missed', 'Only questions you have missed. Get one right and it leaves the list.', missed, '#ff9a66') +
      (TRACINGS.length
        ? modeCard('tracings', 'Real ECG Tracings', 'Real electrocardiogram recordings you can zoom and read yourself.', TRACINGS.length, '#5cc8ff')
        : '') +
      '</div></section>';

    ['ekg','phlebotomy'].forEach(function (subject) {
      var chapters = DATA.chapters.filter(function (c) { return c.subject === subject; });
      if (!chapters.length) return;
      html += '<section class="section"><h2>' + terms(subjectLabel(subject)) + ' modules</h2><div class="module-grid">';
      chapters.forEach(function (c, i) {
        var qs = poolForMode(DATA, TRACINGS, 'module', c.id);
        var right = 0, seen = 0;
        qs.forEach(function (q) {
          var p = save.perQuestion[q.id];
          if (p && (p.right || p.wrong)) { seen++; if (p.right) right++; }
        });
        html += '<button type="button" class="module-card" style="--card-accent:' +
          (subject === 'ekg' ? ['#2fd4c4','#5cc8ff','#4fe3b1'][i % 3] : ['#ff7a66','#ffc857','#ff9a66','#c9a7ff'][i % 4]) +
          '" data-action="start" data-mode="module" data-chapter="' + esc(c.id) + '"' + (qs.length ? '' : ' disabled') + '>' +
          '<span class="module-kicker">Module ' + esc(c.number == null ? i + 1 : c.number) + '</span>' +
          '<span class="module-title">' + esc(c.title) + '</span>' +
          (c.id === 'cpt7' ? '<span class="mode-count">Original scenarios from the earlier phlebotomy modules, not National Healthcareer Association challenge content</span>' : '') +
          '<span class="mode-count">' + qs.length + ' questions' +
          (seen ? ' · ' + right + ' of ' + seen + ' seen answered right at least once' : '') + '</span>' +
          '<span class="bar small-bar"><span style="width:' + (qs.length ? Math.round(right / qs.length * 100) : 0) + '%"></span></span></button>';
      });
      html += '</div></section>';
    });
    if (!DATA.questions.length)
      html += '<p class="notice">No questions loaded. Check that data.js sits beside this page and sets window.QUIZ_DATA.</p>';
    return html;
  }

  function startQuiz(mode, chapterId) {
    var pool = poolForMode(DATA, TRACINGS, mode, chapterId, save.missed);
    if (!pool.length) { toast('Nothing to play in that round yet.'); return; }
    pool = shuffle(pool);
    if (mode === 'quick') pool = pool.slice(0, 10);
    var chapter = chapterById(chapterId);
    var labels = { quick: 'Quick 10', ekg: 'Electrocardiogram (EKG)', phlebotomy: 'Phlebotomy',
                   mixed: 'Mixed', missed: 'Retry Missed', tracings: 'Real ECG Tracings',
                   module: chapter ? chapter.title : 'Module practice' };
    quiz = {
      mode: mode, label: labels[mode] || 'Quiz', chapterId: chapterId || '',
      items: pool.map(function (item) {
        return { item: item, tracing: !!TRACING_IDS[item.id],
                 order: shuffle(item.choices.map(function (_, i) { return i; })) };
      }),
      index: 0, score: 0, answered: false, chosen: -1, result: null,
      removed: [], crossed: [], eliminationUsed: false, message: '',
      xpEarned: 0, coinsEarned: 0, earned: [], finished: false,
      zoom: { scale: 1, x: 0, y: 0 }
    };
    screen = 'quiz';
    render();
  }
  function current() { return quiz.items[quiz.index]; }
  function correctDisplay(entry) { return entry.order.indexOf(entry.item.answer); }

  function powerUpBar() {
    var a = save.activeEffects;
    var armed = { 'double-xp': a.doubleXP, 'challenge': a.challenge, 'streak-shield': a.streakShield,
                  'second-chance': a.secondChance, 'coin-rush': a.coinRushLeft > 0, 'xp-boost': a.xpBoostLeft > 0 };
    var html = '<div class="power-bar" aria-label="Power-ups"><p class="power-label">Power-ups</p><div class="power-chips">';
    POWER_UPS.forEach(function (u) {
      var count = save.powerUps[u.id];
      var elimination = u.id === 'hint' || u.id === 'fifty-fifty';
      var disabled = quiz.answered || (!armed[u.id] && count <= 0) ||
                     (elimination && quiz.eliminationUsed) || !!armed[u.id];
      var note = armed[u.id] ? (u.id === 'coin-rush' ? a.coinRushLeft + ' left'
                              : u.id === 'xp-boost' ? a.xpBoostLeft + ' left' : 'Ready') : '×' + count;
      html += '<button type="button" class="power-chip' + (armed[u.id] ? ' armed' : '') +
        '" data-action="power" data-id="' + u.id + '" title="' + esc(u.desc) + '" aria-label="' +
        esc(u.name + '. ' + u.desc + ' You have ' + count + '.') + '"' + (disabled ? ' disabled' : '') + '>' +
        '<span class="power-icon" aria-hidden="true">' + esc(u.icon) + '</span>' +
        '<span class="power-name">' + esc(u.name) + '</span><span class="power-note">' + esc(note) + '</span></button>';
    });
    return html + '</div></div>';
  }

  /* Original schematic diagrams (visuals.js). Leak rule: before answering
     (or on a flashcard front) only the blank version is rendered. Blank
     versions contain no text at all and drop answer-bearing details such
     as electrode dots, cap colours in sequence, arrows, and numbers; the
     labelled version replaces it only after answering or flipping. */
  function visualFigure(diagramId, labeled, note) {
    var d = VISUALS.diagrams && VISUALS.diagrams[diagramId];
    if (!d || typeof d.svg !== 'function') return '';
    var alt = labeled ? d.alt : d.blankAlt;
    return '<figure class="quiz-visual' + (labeled ? ' labelled' : ' blank') + '">' +
      '<div class="quiz-visual-art" role="img" aria-label="' + esc(alt) + '">' + d.svg(!!labeled) + '</div>' +
      '<figcaption>' + (labeled
        ? '<strong>' + terms(d.title) + '.</strong> ' + terms(d.caption)
        : esc(note || 'Schematic diagram, labels hidden. The labelled version appears after you answer.')) +
      '</figcaption></figure>';
  }
  function assignedVisual(map, id, labeled, note) {
    var a = map && map[id];
    if (!a) return '';
    return visualFigure(labeled ? a.post : a.pre, labeled, note);
  }
  function tracingBlock(item, suppressed) {
    var who = [];
    if (item.age != null && item.age !== '') who.push('Age ' + item.age);
    if (item.sex) who.push(String(item.sex));
    return '<div class="tracing-meta"><span>' + esc(who.join(' · ') || 'Real recording') + '</span>' +
      '<span>' + terms('Paper speed 25 millimeters per second · gain 10 millimeters per millivolt', suppressed) + '</span></div>' +
      '<div class="tracing-frame" id="tracing-frame">' +
      '<img id="tracing-img" src="' + esc(item.image) + '" alt="Real electrocardiogram tracing. Use the zoom buttons, drag to pan, or pinch to zoom." draggable="false"></div>' +
      '<div class="zoom-row" aria-label="Tracing zoom controls">' +
      '<button type="button" class="btn btn-ghost" data-action="zoom-out" aria-label="Zoom out">−</button>' +
      '<span class="zoom-level" id="zoom-level">' + Math.round(quiz.zoom.scale * 100) + ' percent</span>' +
      '<button type="button" class="btn btn-ghost" data-action="zoom-in" aria-label="Zoom in">+</button>' +
      '<button type="button" class="btn btn-ghost" data-action="zoom-reset">Reset view</button></div>' +
      '<p class="small muted">Drag to pan. Pinch, or use the buttons, to zoom. Double tap the tracing to zoom in or back out.</p>' +
      '<p class="small muted tracing-credit">' + terms('Real ECGs from PTB-XL 1.0.3 (Wagner et al. 2022, PhysioNet, DOI 10.13026/kfzx-aw45), CC BY 4.0. Tracings rendered for this study guide; explanations are original, state standard criteria, and were not reviewed by a cardiologist for this site. Study only, never a diagnosis.', suppressed) + '</p>';
  }
  function answerTeaching(entry) {
    var item = entry.item, chosenOriginal = entry.order[quiz.chosen];
    var correct = chosenOriginal === item.answer;
    var html = '<div class="teaching ' + (correct ? 'good' : 'bad') + '" aria-live="polite">' +
      '<h3>' + (correct ? 'Correct' : 'Not quite') + '</h3>';
    if (entry.tracing && item.label)
      html += '<p><strong>Recorded label:</strong> ' + terms(item.label) + '</p>';
    if (!correct) {
      var reason = wrongReasonFor(item, chosenOriginal);
      html += '<p><strong>Why your answer is wrong:</strong> ' +
        (reason ? terms(reason) : 'It does not match the standard criteria for this question.') + '</p>';
    }
    html += '<p><strong>Why the correct answer is right:</strong> ' + terms(item.why) + '</p>';
    var others = entry.order.filter(function (orig) {
      return orig !== item.answer && orig !== chosenOriginal && wrongReasonFor(item, orig);
    });
    if (others.length) {
      html += '<details class="others"><summary>Why the other choices are wrong</summary><ul>';
      others.forEach(function (orig) {
        html += '<li><strong>' + terms(item.choices[orig]) + ':</strong> ' + terms(wrongReasonFor(item, orig)) + '</li>';
      });
      html += '</ul></details>';
    }
    var r = quiz.result || {};
    html += '<p class="reward-line">+' + (r.xp || 0) + ' experience points · +' + (r.coins || 0) + ' coins' +
      (r.shieldUsed ? ' · Streak Shield kept your streak' : '') +
      (r.levelUp ? ' · Level ' + r.levelUp + ' reached' : '') +
      ((r.earned || []).length ? ' · Earned: ' + r.earned.map(function (id) { return POWER_UP_BY_ID[id].name; }).join(', ') : '') +
      '</p></div>';
    return html;
  }
  function renderQuiz() {
    var entry = current(), item = entry.item;
    var chapter = chapterById(item.chapter);
    var kicker = entry.tracing ? 'Real ECG Tracings'
      : subjectLabel(item.subject) + (chapter ? ' · ' + chapter.title : '');
    /* Held back until answering, then null so question, choices and
       explanations all link in full. */
    var suppressed = quiz.answered ? null : suppressedTermsForItem(item, TERM_INDEX);
    var html = '<section class="quiz-head"><button type="button" class="btn btn-ghost" data-action="quit">Leave round</button>' +
      '<p class="muted">' + esc(quiz.label) + ' · question ' + (quiz.index + 1) + ' of ' + quiz.items.length +
      ' · score ' + quiz.score + '</p></section>' +
      '<div class="bar quiz-bar"><span style="width:' + Math.round(quiz.index / quiz.items.length * 100) + '%"></span></div>' +
      '<article class="card question-card"><p class="eyebrow">' + terms(kicker, suppressed) + '</p>';
    if (entry.tracing) {
      html += '<h2 class="question">' +
        terms('What is the best interpretation of this electrocardiogram?', suppressed) +
        '</h2>' + tracingBlock(item, suppressed);
    } else {
      html += '<h2 class="question">' + terms(item.q, suppressed) + '</h2>' +
        assignedVisual(VISUALS.questions, item.id, quiz.answered);
    }
    if (quiz.message) html += '<p class="notice" aria-live="polite">' + esc(quiz.message) + '</p>';
    html += '<div class="choices">';
    entry.order.forEach(function (orig, display) {
      var removed = quiz.removed.indexOf(display) >= 0;
      var crossed = quiz.crossed.indexOf(display) >= 0;
      var cls = 'choice', mark = '';
      if (quiz.answered && orig === item.answer) { cls += ' correct'; mark = 'Correct answer'; }
      else if (quiz.answered && display === quiz.chosen) { cls += ' wrong'; mark = 'Your answer'; }
      if (removed) cls += ' removed';
      if (crossed) cls += ' crossed';
      var off = quiz.answered || removed || crossed;
      if (off) cls += ' locked';
      /* The letter is the real answer button and the row around it is
         tappable, so a highlighted term inside the choice can be its own
         button instead of a button nested in a button. Term buttons carry
         their own data-action, so tapping one never picks an answer, and
         they stay live after answering and on removed choices. Pre-answer
         a term that is at least half of this choice is held back here too,
         right or wrong (see the answer-leak rule in the core). */
      var held = quiz.answered ? null
        : mergeSuppressed(suppressed, dominantTerms(item.choices[orig], TERM_INDEX));
      html += '<div class="' + cls + '" data-choice="' + display + '">' +
        '<button type="button" class="choice-letter" data-action="answer" data-index="' + display + '"' +
        (off ? ' disabled' : '') + ' aria-label="Choose ' + 'ABCD'[display] + ': ' +
        esc(item.choices[orig]) + '">' + 'ABCD'[display] + '</button>' +
        '<span class="choice-text">' + terms(item.choices[orig], held) + '</span>' +
        (mark ? '<span class="choice-mark">' + mark + '</span>' : '') +
        (removed ? '<span class="choice-mark">Removed</span>' : '') +
        (crossed && !quiz.answered ? '<span class="choice-mark">Crossed out</span>' : '') + '</div>';
    });
    html += '</div>';
    if (quiz.answered) {
      html += answerTeaching(entry) +
        '<button type="button" class="btn btn-primary btn-wide" data-action="next">' +
        (quiz.index + 1 >= quiz.items.length ? 'See results' : 'Next question') + '</button>';
    } else {
      html += powerUpBar();
    }
    return html + '</article>';
  }
  function answerChoice(display) {
    if (!quiz || quiz.answered) return;
    var entry = current();
    if (quiz.removed.indexOf(display) >= 0 || quiz.crossed.indexOf(display) >= 0) return;
    var correct = display === correctDisplay(entry);
    if (!correct && save.activeEffects.secondChance) {
      save.activeEffects.secondChance = false;
      quiz.crossed.push(display);
      quiz.message = 'Second Chance caught that attempt. It was not recorded. Answer the same question again.';
      persist(); render(); return;
    }
    quiz.answered = true; quiz.chosen = display; quiz.message = '';
    if (correct) quiz.score++;
    quiz.result = applyAnswer(save, correct, entry.item.id);
    quiz.xpEarned += quiz.result.xp;
    quiz.coinsEarned += quiz.result.coins;
    quiz.earned = quiz.earned.concat(quiz.result.earned);
    persist(); render();
    if (correct) celebrate();
  }
  function nextQuestion() {
    if (quiz.index + 1 < quiz.items.length) {
      quiz.index++; quiz.answered = false; quiz.chosen = -1; quiz.result = null;
      quiz.removed = []; quiz.crossed = []; quiz.eliminationUsed = false; quiz.message = '';
      quiz.zoom = { scale: 1, x: 0, y: 0 };
      render(); root.scrollTo(0, 0); return;
    }
    if (!quiz.finished) {
      quiz.finished = true;
      var bonus = finishRoundRewards(save, quiz.score, quiz.items.length);
      quiz.coinsEarned += bonus.coins;
      quiz.earned = quiz.earned.concat(bonus.earned);
      recordHistory(save, quiz.label, quiz.score, quiz.items.length, quiz.xpEarned, quiz.coinsEarned);
      lastRound = { mode: quiz.mode, label: quiz.label, chapterId: quiz.chapterId,
                    score: quiz.score, total: quiz.items.length, xp: quiz.xpEarned,
                    coins: quiz.coinsEarned, earned: quiz.earned };
      persist();
    }
    screen = 'results'; render(); root.scrollTo(0, 0);
  }
  function renderResults() {
    var r = lastRound || { label: 'Quiz', score: 0, total: 0, xp: 0, coins: 0, earned: [] };
    var pct = r.total ? Math.round(r.score / r.total * 100) : 0;
    return '<section class="hero"><div class="hero-copy"><p class="eyebrow">Round finished</p>' +
      '<h1>' + r.score + ' of ' + r.total + ' · ' + pct + ' percent</h1>' +
      '<p class="muted">' + terms(r.label) + '. You earned ' + r.xp + ' experience points and ' + r.coins +
      ' coins, finishing bonus included. You now have ' + save.coins + ' coins.</p>' +
      (r.earned.length ? '<p><strong>Power-ups earned:</strong> ' +
        r.earned.map(function (id) { return POWER_UP_BY_ID[id] ? POWER_UP_BY_ID[id].name : id; }).join(', ') + '</p>' : '') +
      '<div class="button-row">' +
      '<button type="button" class="btn btn-primary" data-action="again">Play this round again</button>' +
      '<button type="button" class="btn btn-ghost" data-action="nav" data-screen="shop">Open the shop</button>' +
      '<button type="button" class="btn btn-ghost" data-action="nav" data-screen="home">All rounds</button></div></div>' +
      '<div class="hero-art">' + characterSVG(save.equipped, { uid: 'results', appearance: save.appearance }) + '</div></section>';
  }

  /* Free customization, next to the clinician it changes. Traits a
     person picks for themselves, every combination allowed, nothing
     priced and nothing locked behind a level. Swatches carry their
     name for a screen reader and a tick when picked, so the choice is
     never colour alone. No animation is added here, so reduced-motion
     settings have nothing extra to still. */
  function appearancePicker() {
    var a = save.appearance;
    function button(field, value, picked, inner, extra) {
      return '<button type="button" class="' + (extra && extra.swatch ? 'swatch' : 'appearance-chip') +
        (picked ? ' selected' : '') + '" data-action="appearance" data-field="' + field +
        '" data-value="' + value + '" aria-pressed="' + (picked ? 'true' : 'false') + '"' +
        (extra && extra.label ? ' aria-label="' + esc(extra.label) + '" title="' + esc(extra.label) + '"' : '') +
        (extra && extra.swatch ? ' style="--swatch:' + extra.swatch + '"' : '') +
        (extra && extra.disabled ? ' disabled' : '') + '>' + inner + '</button>';
    }
    function group(title, controls, note) {
      return '<fieldset class="appearance-group"><legend>' + title + '</legend>' +
        '<div class="appearance-row">' + controls + '</div>' +
        (note ? '<p class="small muted">' + note + '</p>' : '') + '</fieldset>';
    }
    function chips(field) {
      return APPEARANCE_OPTIONS[field].map(function (o) {
        return button(field, o.id, a[field] === o.id, esc(o.name));
      }).join('');
    }
    function swatches(field, colour) {
      return APPEARANCE_OPTIONS[field].map(function (o) {
        var picked = a[field] === o.id;
        return button(field, o.id, picked,
          picked ? '<span aria-hidden="true">&#10003;</span>' : '',
          { swatch: colour(o), label: o.name });
      }).join('');
    }
    /* A real range input, so a keyboard, a screen reader, and a thumb
       all drive it the same way, flanked by 44px step buttons for
       adding one step at a time. The value is words, never a bare
       number, in the output and in aria-valuetext. Dragging redraws
       the clinician in place (see the input handler); no animation is
       added, so reduced motion has nothing to still. */
    function slider(field, note) {
      var cfg = APPEARANCE_SLIDERS[field], v = a[field];
      function step(delta, sign, word) {
        var done = delta < 0 ? v <= cfg.min : v >= cfg.max;
        return '<button type="button" class="appearance-step" data-action="appearance-step" ' +
          'data-field="' + field + '" data-delta="' + delta + '" aria-label="' + cfg.name +
          ': one step ' + word + '"' + (done ? ' disabled' : '') +
          '><span aria-hidden="true">' + sign + '</span></button>';
      }
      return '<div class="appearance-group appearance-slider">' +
        '<div class="appearance-slider-head"><label for="appearance-' + field + '">' +
        cfg.name + '</label><output id="appearance-' + field + '-value" ' +
        'for="appearance-' + field + '">' + esc(appearanceSliderText(field, v)) + '</output></div>' +
        '<div class="appearance-slider-row">' +
        step(-1, '&minus;', field === 'shape' ? 'less pronounced' : cfg.low.toLowerCase()) +
        '<input type="range" id="appearance-' + field + '" data-appearance-slider="' + field +
        '" min="' + cfg.min + '" max="' + cfg.max + '" step="1" value="' + v +
        '" aria-valuetext="' + esc(appearanceSliderText(field, v)) + '">' +
        step(1, '+', field === 'shape' ? 'more pronounced' : cfg.high.toLowerCase()) + '</div>' +
        '<div class="appearance-slider-ends" aria-hidden="true"><span>' + cfg.low +
        '</span><span>' + cfg.high + '</span></div>' +
        (note ? '<p class="small muted">' + note + '</p>' : '') + '</div>';
    }
    var hijab = a.hairStyle === 'hijab';
    return '<section class="card appearance-card" aria-label="Your clinician"><h2>Your clinician</h2>' +
      '<p class="small muted">Free, always: no coins, no level, and every combination ' +
      'is yours to pick. It is saved on this device and rides in your backup code, and ' +
      'everything in the shop fits the body you pick.</p>' +
      group('Skin tone', swatches('skin', function (o) { return o.base; })) +
      group('Hair', chips('hairStyle')) +
      group('Hair or hijab colour', swatches('hairColor', function (o) { return o.main; })) +
      group('Body', chips('body')) +
      slider('shape', 'Shoulders, waist, and hips for the body you picked, ' +
        'from standard to pronounced. The scrubs stay loose and professional.') +
      slider('build') +
      slider('height') +
      group('Facial hair',
        APPEARANCE_OPTIONS.facialHair.map(function (o) {
          return button('facialHair', o.id, a.facialHair === o.id, esc(o.name),
            { disabled: hijab });
        }).join(''),
        hijab ? 'Hidden under a hijab. Your pick is kept and comes back with any other hair.' : '') +
      '<div class="button-row"><button type="button" class="btn btn-ghost" ' +
      'data-action="appearance-reset">Reset to the original clinician</button></div></section>';
  }

  var PREVIEW_BOX = { head: '66 0 188 190', top: '48 64 224 220', coat: '42 64 236 280',
                      accessory: '38 70 244 260', bottom: '56 204 208 276', shoes: '36 356 248 124',
                      bag: '36 70 262 300' };
  /* A shorter or taller clinician moves inside the portrait, so a crop
     follows the part it is selling instead of framing where the average
     clinician's cap used to be. Whole portraits (no box) never move. */
  function previewBox(item) {
    var view = PREVIEW_BOX[item.slot];
    var shift = HEIGHT_SHIFTS[save.appearance.height] || 0;
    if (!view || !shift) return view;
    var box = view.split(' ').map(Number);
    box[1] += heightShiftAt(shift, box[1] + box[3] / 2);
    box[1] = Math.max(0, Math.min(480 - box[3], Math.round(box[1])));
    return box.join(' ');
  }
  function itemPreview(item) {
    if (item.slot === 'theme')
      return '<div class="theme-preview" style="--p1:' + item.c1 + ';--p2:' + item.c2 + '" aria-hidden="true">' +
             '<span></span><span></span><span></span></div>';
    var equipped = Object.assign({}, save.equipped);
    equipped[item.slot] = item.id;
    return characterSVG(equipped, { uid: 'p' + item.id.replace(/-/g, ''), viewBox: previewBox(item),
                                     label: 'Preview of ' + item.name + ' on your clinician',
                                     appearance: save.appearance });
  }
  function renderShop() {
    var html = '<section class="shop-top"><div class="shop-art">' + characterSVG(save.equipped, { uid: 'shop', appearance: save.appearance }) + '</div>' +
      '<div><p class="eyebrow">Shop</p><h1>Dress your clinician.</h1>' +
      '<p class="muted">' + SHOP_ITEMS.length + ' cosmetics and ' + POWER_UPS.length +
      ' power-ups, every one at a fixed coin price. No real money, no random boxes. A correct answer pays 5 coins, finishing a round pays more, and spendable experience points exchange at 5 for 1 coin. Your level runs on lifetime points, so spending never lowers it.</p>' +
      '<p><strong>' + save.coins + ' coins</strong> · ' + save.spendableXP + ' spendable experience points</p>' +
      '<div class="button-row"><button type="button" class="btn btn-ghost" data-action="exchange" data-amount="50">Exchange 50 experience points for 10 coins</button>' +
      '<button type="button" class="btn btn-ghost" data-action="exchange" data-amount="all">Exchange all</button></div></div></section>';
    html += appearancePicker();
    html += '<div class="slot-tabs" role="tablist" aria-label="Shop sections">';
    Object.keys(SLOT_LABELS).concat(['powerups']).forEach(function (slot) {
      html += '<button type="button" role="tab" aria-selected="' + (shopSlot === slot) +
        '" class="slot-tab' + (shopSlot === slot ? ' active' : '') + '" data-action="slot" data-slot="' + slot + '">' +
        esc(slot === 'powerups' ? 'Power-ups' : SLOT_LABELS[slot]) + '</button>';
    });
    html += '</div>';
    if (shopSlot === 'powerups') {
      html += '<div class="shop-grid">';
      POWER_UPS.forEach(function (u) {
        html += '<article class="shop-card"><div class="power-big" aria-hidden="true">' + esc(u.icon) + '</div>' +
          '<p class="rarity">You have ' + save.powerUps[u.id] + '</p><h3>' + esc(u.name) + '</h3>' +
          '<p class="small muted">' + terms(u.desc) + '</p><p class="small muted"><strong>Earn it:</strong> ' + terms(u.earned) + '</p>' +
          '<button type="button" class="btn ' + (save.coins >= u.price ? 'btn-primary' : 'btn-ghost') +
          '" data-action="buy-power" data-id="' + u.id + '"' + (save.coins >= u.price ? '' : ' disabled') + '>' +
          (save.coins >= u.price ? 'Buy for ' + u.price + ' coins' : u.price + ' coins · need ' + (u.price - save.coins) + ' more') +
          '</button></article>';
      });
      return html + '</div>';
    }
    html += '<div class="shop-grid">';
    SHOP_ITEMS.filter(function (i) { return i.slot === shopSlot; }).forEach(function (item) {
      var owned = save.ownedItems.indexOf(item.id) >= 0;
      var on = save.equipped[item.slot] === item.id;
      html += '<article class="shop-card rarity-' + item.rarity.toLowerCase() + '">' +
        '<div class="shop-preview">' + itemPreview(item) + '</div>' +
        '<p class="rarity">' + esc(item.rarity) + (item.price ? ' · ' + item.price + ' coins' : ' · Free') + '</p>' +
        '<h3>' + terms(item.name) + '</h3>';
      if (owned)
        html += '<button type="button" class="btn ' + (on ? 'btn-ghost' : 'btn-primary') +
          '" data-action="equip" data-id="' + item.id + '">' + (on ? 'Wearing it now' : 'Wear it') + '</button>';
      else
        html += '<button type="button" class="btn ' + (save.coins >= item.price ? 'btn-primary' : 'btn-ghost') +
          '" data-action="buy" data-id="' + item.id + '"' + (save.coins >= item.price ? '' : ' disabled') + '>' +
          (save.coins >= item.price ? 'Buy for ' + item.price + ' coins' : 'Need ' + (item.price - save.coins) + ' more coins') + '</button>';
      html += '</article>';
    });
    return html + '</div>';
  }

  function glossaryMatches(g, query) {
    if (!query) return true;
    return [g.term, g.full, g.def, g.example].concat(g.aliases).join(' ')
      .toLowerCase().indexOf(query) >= 0;
  }
  function glossaryList() {
    var query = glossaryQuery.trim().toLowerCase();
    var list = DATA.glossary.slice().sort(function (a, b) {
      return a.term.toLowerCase() < b.term.toLowerCase() ? -1 : 1;
    }).filter(function (g) { return glossaryMatches(g, query); });
    if (!list.length)
      return '<p class="muted">No definitions match that search yet.</p>';
    return '<div class="glossary-grid">' + list.map(function (g) {
      var self = {}; self[entryKey(g)] = 1;   /* its own definition is already here */
      return '<article class="glossary-card"><h3>' + esc(g.term) + '</h3>' +
        (g.full ? '<p class="term-full">' + esc(g.full) + '</p>' : '') +
        (g.aliases.length ? '<p class="small muted">Also: ' + esc(g.aliases.join(', ')) + '</p>' : '') +
        '<p>' + terms(g.def, self) + '</p>' +
        (g.example ? '<p class="small muted"><strong>Example:</strong> ' + terms(g.example, self) + '</p>' : '') +
        '</article>';
    }).join('') + '</div>';
  }
  function renderStudy() {
    var diagrams = Object.keys(VISUALS.diagrams || {});
    var gallery = diagrams.length
      ? '<section class="section diagram-section"><h2>Diagrams</h2>' +
        '<p class="muted">' + diagrams.length + ' original schematics. In a quiz the labels stay hidden until you answer; ' +
        'here every diagram is labelled. Schematics teach the pattern; the real electrocardiograms in tracing mode are the PTB-XL recordings.</p>' +
        '<div class="diagram-grid">' + diagrams.map(function (id) { return visualFigure(id, true); }).join('') + '</div></section>'
      : '';
    return '<p class="eyebrow">Study</p><h1>Definitions and diagrams</h1>' + gallery +
      '<p class="muted">' + DATA.glossary.length + ' clinical terms. The same definitions open ' +
      'on the spot when you tap a highlighted term in a question, a choice, or an explanation. ' +
      'Before you answer, a term that would give the answer away is left plain, then it links ' +
      'like everything else.</p>' +
      '<label for="glossary-search"><strong>Search definitions</strong></label>' +
      '<input type="search" id="glossary-search" class="glossary-search" value="' +
      esc(glossaryQuery) + '" placeholder="Try hemolysis, tourniquet, or PR interval" autocomplete="off">' +
      '<div id="glossary-list">' + glossaryList() + '</div>';
  }


  /* ================= flashcards screen ================= */
  function currentDeck() {
    var deck = flashcardDeck(FLASHCARDS, flash.filter, save.flashcards);
    if (flash.order) {
      var pos = {};
      flash.order.forEach(function (id, i) { pos[id] = i; });
      deck = deck.slice().sort(function (a, b) {
        return (pos[a.id] == null ? 1e9 : pos[a.id]) - (pos[b.id] == null ? 1e9 : pos[b.id]);
      });
    }
    if (flash.index >= deck.length) flash.index = Math.max(0, deck.length - 1);
    if (flash.index < 0) flash.index = 0;
    return deck;
  }
  function flashChip(filter, label) {
    return '<button type="button" class="flash-chip' + (flash.filter === filter ? ' active' : '') +
      '" data-action="flash-filter" data-filter="' + esc(filter) + '"' +
      (flash.filter === filter ? ' aria-pressed="true"' : ' aria-pressed="false"') + '>' + esc(label) + '</button>';
  }
  function renderFlashcards() {
    var counts = flashcardCounts(FLASHCARDS, save.flashcards);
    var deck = currentDeck(), card = deck[flash.index];
    var html = '<p class="eyebrow">Flashcards</p><h1>Cards for the core facts</h1>' +
      '<p class="muted">' + counts.total + ' cards: ' + counts.know + ' known, ' +
      counts.learning + ' still learning, ' + counts.unmarked + ' not marked yet. ' +
      'Tap the card to flip it. A highlighted term opens its definition on the spot and never flips the card, ' +
      'and a term that would give the back away stays plain until you flip.</p>' +
      '<div class="flash-filters" aria-label="Flashcard decks">' +
      flashChip('all', 'All cards') + flashChip('ekg', 'Electrocardiogram') +
      flashChip('phlebotomy', 'Phlebotomy') +
      flashChip('learning', 'Still learning (' + counts.learning + ')') + '</div>' +
      '<div class="flash-filters" aria-label="Flashcards by module">' +
      DATA.chapters.map(function (c) {
        return flashChip(c.id, (c.subject === 'ekg' ? 'Electrocardiogram ' : 'Phlebotomy ') + c.number + ': ' + c.title);
      }).join('') + '</div>';
    if (!card)
      return html + '<section class="card flash-empty"><h2>' +
        (flash.filter === 'learning' ? 'Nothing marked still learning' : 'No cards in this deck') +
        '</h2><p class="muted">Mark a card Still learning and it will wait for you in this review deck.</p></section>';
    var chapter = chapterById(card.chapter), mark = save.flashcards[card.id];
    var suppressed = flash.flipped ? null : suppressedTermsForCard(card, TERM_INDEX);
    html += '<p class="muted flash-position">Card ' + (flash.index + 1) + ' of ' + deck.length +
      ' · ' + esc(subjectLabel(card.subject)) + (chapter ? ' · ' + esc(chapter.title) : '') +
      (mark ? ' · ' + (mark === 'know' ? 'Marked: know it' : 'Marked: still learning') : '') + '</p>' +
      /* A div, not a button, so tappable term buttons can live inside it.
         Only one side is ever in the page, so the back cannot leak. */
      '<div class="flashcard' + (flash.flipped ? ' flipped' : '') + '" data-flashcard="1">' +
      '<p class="eyebrow">' + (flash.flipped ? 'Back' : 'Front') + '</p>' +
      '<p class="flash-text">' + terms(flash.flipped ? card.back : card.front, suppressed) + '</p>' +
      assignedVisual(VISUALS.flashcards, card.id, flash.flipped,
        'Schematic diagram, labels hidden. Flip the card for the labelled version.') +
      '<p class="small muted">' + (flash.flipped ? 'Tap the card to see the front again.' : 'Tap the card to flip it.') + '</p></div>' +
      '<div class="button-row flash-controls">' +
      '<button type="button" class="btn btn-ghost" data-action="flash-prev">Previous</button>' +
      '<button type="button" class="btn btn-primary" data-action="flash-flip">' +
        (flash.flipped ? 'Show front' : 'Flip card') + '</button>' +
      '<button type="button" class="btn btn-ghost" data-action="flash-next">Next</button>' +
      '<button type="button" class="btn btn-ghost" data-action="flash-shuffle">Shuffle deck</button></div>' +
      '<div class="button-row flash-marks">' +
      '<button type="button" class="btn btn-ghost" data-action="flash-mark" data-mark="learning">Still learning</button>' +
      '<button type="button" class="btn btn-ghost" data-action="flash-mark" data-mark="know">Know it</button></div>' +
      '<p class="small muted">Keyboard: left and right arrows move, space flips, L marks still learning, K marks know it. Marks save on this device and ride along in your backup code.</p>';
    return html;
  }
  function flashMove(step) {
    var deck = currentDeck();
    if (!deck.length) return;
    flash.index = (flash.index + step + deck.length) % deck.length;
    flash.flipped = false; render();
  }
  function flashMark(mark) {
    var card = currentDeck()[flash.index];
    if (!card) return;
    markFlashcard(save, card.id, mark);
    persist(); render();
  }

  function renderProfile() {
    var li = levelInfo(save.lifetimeXP);
    var html = '<p class="eyebrow">Progress</p><h1>Your clinical record</h1>' +
      '<div class="stats-grid">' +
      [['Level', li.level], ['Lifetime experience points', save.lifetimeXP],
       ['Spendable experience points', save.spendableXP], ['Coins', save.coins],
       ['Answered', save.totalAnswered],
       ['Correct', save.totalAnswered ? Math.round(save.totalCorrect / save.totalAnswered * 100) + ' percent' : '0 percent'],
       ['Current streak', save.streak], ['Best streak', save.bestStreak],
       ['Day streak', effectiveDailyStreak(save)],
       ['Missed waiting', poolForMode(DATA, TRACINGS, 'missed', null, save.missed).length]
      ].map(function (r) {
        return '<div class="stat-card"><span>' + esc(r[0]) + '</span><strong>' + esc(r[1]) + '</strong></div>';
      }).join('') + '</div>';
    html += '<section class="section"><h2>Module accuracy</h2><div class="card">';
    DATA.chapters.forEach(function (c) {
      var right = 0, wrong = 0;
      poolForMode(DATA, TRACINGS, 'module', c.id).forEach(function (q) {
        var p = save.perQuestion[q.id] || {}; right += p.right || 0; wrong += p.wrong || 0;
      });
      var total = right + wrong;
      html += '<div class="accuracy-row"><div><strong>' + terms(c.title) + '</strong><span class="muted small"> · ' +
        terms(subjectLabel(c.subject)) + '</span></div><span>' +
        (total ? Math.round(right / total * 100) + ' percent of ' + total + ' answers' : 'Not started') + '</span>' +
        '<span class="bar small-bar"><span style="width:' + (total ? Math.round(right / total * 100) : 0) + '%"></span></span></div>';
    });
    html += '</div></section><section class="section"><h2>Recent rounds</h2><div class="card">' +
      (save.history.length ? '<ul class="history">' + save.history.slice(0, 15).map(function (h) {
        return '<li><strong>' + terms(h.mode) + '</strong><span>' + h.score + ' of ' + h.total + ' · +' + h.xp +
          ' experience points · +' + h.coins + ' coins · ' + esc(h.date) + '</span></li>';
      }).join('') + '</ul>' : '<p class="muted">No rounds finished yet. A Quick 10 is a good first shift.</p>') +
      '</div></section>';
    html += '<section class="section"><h2>Settings and backup</h2><div class="card">' +
      '<label class="check-row"><input type="checkbox" id="reduced-motion"' + (save.reducedMotion ? ' checked' : '') +
      '> Reduce motion and celebration effects</label>' +
      '<p class="muted">Progress saves in this browser on this device only. Copy a backup code before clearing site data or moving devices, then paste it here to restore.</p>' +
      '<label for="backup-out"><strong>Your backup code</strong></label>' +
      '<textarea id="backup-out" readonly rows="4">' + esc(encodeBackup(save)) + '</textarea>' +
      '<div class="button-row"><button type="button" class="btn btn-ghost" data-action="copy-backup">Copy backup code</button></div>' +
      '<label for="backup-in"><strong>Restore a backup code</strong></label>' +
      '<textarea id="backup-in" rows="4" placeholder="Paste a backup code from this quiz"></textarea>' +
      '<div class="button-row"><button type="button" class="btn btn-primary" data-action="import-backup">Restore backup</button>' +
      '<button type="button" class="btn btn-danger" data-action="reset">Erase progress on this device</button></div>' +
      '</div></section>';
    return html;
  }

  function celebrate() {
    if (reducedMotion()) return;
    var fx = ITEM_BY_ID[save.equipped.effect] || ITEM_BY_ID[DEFAULT_EQUIPPED.effect];
    var layer = document.createElement('div');
    layer.className = 'celebration'; layer.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < 34; i++) {
      var p = document.createElement('span');
      p.className = 'particle fx-' + fx.art;
      p.style.background = i % 2 ? fx.c2 : fx.c1;
      p.style.left = (8 + Math.random() * 84) + 'vw';
      p.style.animationDelay = (Math.random() * .18) + 's';
      p.style.setProperty('--drift', (Math.random() * 140 - 70) + 'px');
      p.style.setProperty('--spin', (Math.random() * 540 - 270) + 'deg');
      layer.appendChild(p);
    }
    document.body.appendChild(layer);
    setTimeout(function () { layer.remove(); }, 1600);
  }

  /* Tracing zoom: buttons, drag to pan, two-finger pinch, double tap. */
  function applyZoom() {
    var img = document.getElementById('tracing-img');
    if (!img || !quiz) return;
    quiz.zoom.scale = Math.max(1, Math.min(5, quiz.zoom.scale));
    if (quiz.zoom.scale === 1) { quiz.zoom.x = 0; quiz.zoom.y = 0; }
    img.style.transform = 'translate(' + quiz.zoom.x + 'px,' + quiz.zoom.y + 'px) scale(' + quiz.zoom.scale + ')';
    var label = document.getElementById('zoom-level');
    if (label) label.textContent = Math.round(quiz.zoom.scale * 100) + ' percent';
  }
  function wireTracing() {
    var frame = document.getElementById('tracing-frame');
    if (!frame) return;
    applyZoom();
    var pointers = new Map(), lastPinch = 0, lastTap = 0;
    frame.addEventListener('pointerdown', function (e) {
      frame.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      var now = Date.now();
      if (pointers.size === 1 && now - lastTap < 320) {
        quiz.zoom.scale = quiz.zoom.scale > 1 ? 1 : 2.4; applyZoom(); lastTap = 0;
      } else lastTap = now;
    });
    frame.addEventListener('pointermove', function (e) {
      if (!pointers.has(e.pointerId)) return;
      var before = pointers.get(e.pointerId);
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      var pts = Array.from(pointers.values());
      if (pts.length === 2) {
        var d = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        if (lastPinch) quiz.zoom.scale *= d / lastPinch;
        lastPinch = d;
      } else if (quiz.zoom.scale > 1) {
        quiz.zoom.x += e.clientX - before.x;
        quiz.zoom.y += e.clientY - before.y;
      }
      applyZoom();
    });
    ['pointerup','pointercancel'].forEach(function (name) {
      frame.addEventListener(name, function (e) { pointers.delete(e.pointerId); lastPinch = 0; });
    });
  }

  function render() {
    applyTheme();
    app.innerHTML = screen === 'study' ? renderStudy()
      : screen === 'flashcards' ? renderFlashcards()
      : screen === 'shop' ? renderShop()
      : screen === 'profile' ? renderProfile()
      : screen === 'quiz' && quiz ? renderQuiz()
      : screen === 'results' ? renderResults() : renderHome();
    renderHeader();
    wireTracing();
    var search = document.getElementById('glossary-search');
    if (search) search.addEventListener('input', function () {
      glossaryQuery = search.value;
      document.getElementById('glossary-list').innerHTML = glossaryList();
    });
    var rm = document.getElementById('reduced-motion');
    if (rm) rm.addEventListener('change', function () {
      save.reducedMotion = rm.checked; persist(); applyTheme();
      toast(rm.checked ? 'Motion reduced.' : 'Motion back on.');
    });
  }
  function go(next) { screen = next; render(); root.scrollTo(0, 0); }

  function openTerm(key) {
    var g = TERM_INDEX[key];
    if (!g) return;
    document.getElementById('term-title').textContent = g.term;
    var full = document.getElementById('term-full');
    full.textContent = g.full || ''; full.hidden = !g.full;
    var self = {}; self[entryKey(g)] = 1;
    document.getElementById('term-def').innerHTML = terms(g.def, self);
    document.getElementById('term-example').innerHTML = terms(g.example || '', self);
    document.getElementById('term-example-wrap').hidden = !g.example;
    document.getElementById('term-panel').hidden = false;
    document.getElementById('term-scrim').hidden = false;
    document.getElementById('term-close').focus();
  }
  function closeTerm() {
    document.getElementById('term-panel').hidden = true;
    document.getElementById('term-scrim').hidden = true;
  }

  document.addEventListener('click', function (e) {
    if (e.target.id === 'term-scrim') { closeTerm(); return; }
    var el = e.target.closest ? e.target.closest('[data-action]') : null;
    if (!el) {
      /* The whole choice row is tappable, except the term and letter
         buttons inside it, which carry their own data-action and are
         handled below, so tapping a term never selects that choice.
         answerChoice itself ignores answered, removed and crossed rows. */
      var row = e.target.closest ? e.target.closest('.choice[data-choice]') : null;
      if (row && screen === 'quiz') answerChoice(Number(row.dataset.choice));
      /* Same pattern for flashcards: term buttons carry data-action and
         are handled below, so tapping a term never flips the card. */
      else if (screen === 'flashcards' && e.target.closest && e.target.closest('.flashcard')) {
        flash.flipped = !flash.flipped; render();
      }
      return;
    }
    if (el.disabled) return;
    var action = el.dataset.action, id = el.dataset.id, result;
    if (action === 'nav') go(el.dataset.screen);
    else if (action === 'start') startQuiz(el.dataset.mode, el.dataset.chapter);
    else if (action === 'again' && lastRound) startQuiz(lastRound.mode, lastRound.chapterId);
    else if (action === 'quit') { quiz = null; go('home'); }
    else if (action === 'answer') answerChoice(Number(el.dataset.index));
    else if (action === 'next') nextQuestion();
    else if (action === 'term') openTerm(el.dataset.term);
    else if (action === 'close-term') closeTerm();
    else if (action === 'slot') { shopSlot = el.dataset.slot; render(); }
    else if (action === 'flash-filter') {
      flash = { filter: el.dataset.filter || 'all', order: null, index: 0, flipped: false }; render();
    }
    else if (action === 'flash-flip') { flash.flipped = !flash.flipped; render(); }
    else if (action === 'flash-next') flashMove(1);
    else if (action === 'flash-prev') flashMove(-1);
    else if (action === 'flash-shuffle') {
      flash.order = shuffle(flashcardDeck(FLASHCARDS, flash.filter, save.flashcards))
        .map(function (c) { return c.id; });
      flash.index = 0; flash.flipped = false; render();
    }
    else if (action === 'flash-mark') flashMark(el.dataset.mark);
    else if (action === 'zoom-in') { quiz.zoom.scale *= 1.4; applyZoom(); }
    else if (action === 'zoom-out') { quiz.zoom.scale /= 1.4; applyZoom(); }
    else if (action === 'zoom-reset') { quiz.zoom = { scale: 1, x: 0, y: 0 }; applyZoom(); }
    else if (action === 'power') {
      if (id === 'hint' || id === 'fifty-fifty') {
        var entry = current();
        result = useElimination(save, id, entry.order.length, correctDisplay(entry),
                                quiz.removed.concat(quiz.crossed));
        if (result.ok) { quiz.removed = quiz.removed.concat(result.removed); quiz.eliminationUsed = true; }
        else toast('That helper cannot be used here.');
      } else {
        result = activatePowerUp(save, id);
        if (!result.ok)
          toast(result.reason === 'multiplier'
            ? 'One experience point multiplier at a time. Finish the one already ready first.'
            : 'That power-up is not available right now.');
        else toast(POWER_UP_BY_ID[id].name + ' is ready.');
      }
      persist(); render();
    }
    else if (action === 'appearance' || action === 'appearance-reset' ||
             action === 'appearance-step') {
      /* Free traits: set one field, keep every other choice (or reset
         them all), and put focus back on the same control after the
         re-render. The sanitizer is the only gate, so a stray value
         changes nothing. */
      var field = el.dataset.field, value = el.dataset.value;
      if (action === 'appearance-reset') save.appearance = Object.assign({}, DEFAULT_APPEARANCE);
      else {
        var candidate = Object.assign({}, save.appearance);
        candidate[field] = action === 'appearance-step'
          ? save.appearance[field] + Number(el.dataset.delta) : value;
        save.appearance = sanitizeAppearance(candidate);
      }
      persist(); render();
      var again = action === 'appearance-reset'
        ? app.querySelector('[data-action="appearance-reset"]')
        : action === 'appearance-step'
          ? app.querySelector('[data-action="appearance-step"][data-field="' + field +
              '"][data-delta="' + el.dataset.delta + '"]')
          : app.querySelector('[data-action="appearance"][data-field="' + field +
              '"][data-value="' + value + '"]');
      /* A step button that just reached its end is disabled, so focus
         lands on its slider instead of being lost. */
      if (again && again.disabled) again = document.getElementById('appearance-' + field);
      if (again && !again.disabled) again.focus();
    }
    else if (action === 'buy') {
      result = buyItem(save, id);
      toast(result.ok ? result.item.name + ' bought and worn.' : 'Not enough coins yet.');
      persist(); render();
    }
    else if (action === 'equip') { toggleEquip(save, id); persist(); render(); }
    else if (action === 'buy-power') {
      result = buyPowerUp(save, id);
      toast(result.ok ? result.item.name + ' added. You have ' + result.count + '.' : 'Not enough coins yet.');
      persist(); render();
    }
    else if (action === 'exchange') {
      result = exchangeXP(save, el.dataset.amount === 'all' ? 'all' : Number(el.dataset.amount));
      toast(result.ok ? 'Exchanged ' + result.xp + ' experience points for ' + result.coins + ' coins.'
                      : 'Not enough spendable experience points for that exchange.');
      persist(); render();
    }
    else if (action === 'copy-backup') {
      var box = document.getElementById('backup-out');
      box.select();
      if (navigator.clipboard) navigator.clipboard.writeText(box.value).then(
        function () { toast('Backup code copied.'); }, function () { toast('Code selected. Copy it now.'); });
      else toast('Code selected. Copy it now.');
    }
    else if (action === 'import-backup') {
      var restored = decodeBackup(document.getElementById('backup-in').value);
      if (!restored) { toast('That is not a backup code from this quiz. Nothing changed.'); return; }
      save = restored; quiz = null; persist(); go('profile'); toast('Backup restored.');
    }
    else if (action === 'reset') {
      if (!root.confirm('Erase all progress for this quiz on this device? A backup code can restore it later.')) return;
      save = defaultSave(); quiz = null; lastRound = null; persist(); go('home');
    }
  });
  /* Sliders, live: while one is dragged or arrowed, only the clinician,
     its value words, and its step buttons are redrawn in place, because
     a full render would replace the input under the thumb and end the
     drag. On release (change) the whole shop renders, so every item
     preview catches up, and focus returns to the same slider. */
  function sliderField(e) {
    return e.target && e.target.dataset ? e.target.dataset.appearanceSlider : '';
  }
  document.addEventListener('input', function (e) {
    var field = sliderField(e);
    if (!field || !APPEARANCE_SLIDERS[field]) return;
    var candidate = Object.assign({}, save.appearance);
    candidate[field] = Number(e.target.value);
    save.appearance = sanitizeAppearance(candidate);
    persist();
    var cfg = APPEARANCE_SLIDERS[field], v = save.appearance[field];
    var words = appearanceSliderText(field, v);
    e.target.setAttribute('aria-valuetext', words);
    var out = document.getElementById('appearance-' + field + '-value');
    if (out) out.textContent = words;
    app.querySelectorAll('[data-action="appearance-step"][data-field="' + field + '"]')
      .forEach(function (b) {
        b.disabled = Number(b.dataset.delta) < 0 ? v <= cfg.min : v >= cfg.max;
      });
    var art = app.querySelector('.shop-art');
    if (art) art.innerHTML = characterSVG(save.equipped,
      { uid: 'shop', appearance: save.appearance });
  });
  document.addEventListener('change', function (e) {
    var field = sliderField(e);
    if (!field || !APPEARANCE_SLIDERS[field]) return;
    render();
    var again = document.getElementById('appearance-' + field);
    if (again) again.focus();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeTerm(); return; }
    if (screen !== 'flashcards') return;
    var tag = e.target && e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.key === 'ArrowRight') flashMove(1);
    else if (e.key === 'ArrowLeft') flashMove(-1);
    else if ((e.key === ' ' || e.key === 'Spacebar') && tag !== 'BUTTON') {
      if (e.preventDefault) e.preventDefault();
      flash.flipped = !flash.flipped; render();
    }
    else if (e.key === 'k' || e.key === 'K') flashMark('know');
    else if (e.key === 'l' || e.key === 'L') flashMark('learning');
  });

  render();
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol))
    navigator.serviceWorker.register('sw.js').catch(function () { /* offline copy is a bonus */ });
})(typeof window !== 'undefined' ? window : globalThis);
