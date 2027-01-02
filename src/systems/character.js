/*
 * 角色數值、背包、裝備、職業、旅店與「累倒」
 * v1.0 第一批（48 號 v2）：職業倍率、累加 1＋0.2n、保底 50%、轉職回 Lv1、每個職業分開記等級（player.jobs）、
 *   防禦會成長、裝備類別與專屬武器、武器特效（攻擊傷害 +x）、技能欄 4 格
 */
(function () {
  'use strict';
  var BASE = { hp: 30, mp: 10, atk: 6, def: 0 };        // jobs.js 的 PLAYER_BASE 沒寫時用這份
  var GROWTH = { hp: 8, mp: 2, atk: 2, def: 0.5 };      // 48 號 2.1：所有職業一樣（JOB_RULES.growth）
  var PER_LEVEL = GROWTH;                               // 舊名稱（測試、工具讀的）
  var JOB_LEVEL = 10;                                   // 見習出師等級（JOB_RULES.master_level.novice）
  var KEYS = ['hp', 'mp', 'atk', 'def'];
  function rnd(x) { return Math.floor(x + 0.5); }
  function rules(data) { return (data && data.jobRules) || {}; }
  function growth(data) { return Object.assign({}, GROWTH, rules(data).growth || {}); }
  function masterLevel(data, job) {
    var m = Object.assign({ novice: JOB_LEVEL, basic: 30 }, rules(data).master_level || {});
    return m[(job && job.tier) || 'basic'] || 30;
  }
  function jobOf(data, id) { return (data && data.jobs && data.jobs[id]) || { id: id, tier: id === 'novice' ? 'novice' : 'basic', mods: { hp: 1, mp: 1, atk: 1, def: 1 }, trait: {}, wf: [], af: [], skills: [], bonus: 1 }; }

  /** player.jobs（每個職業各自的等級、經驗值）；目前職業以 player.level／exp 為準 */
  function ensureJobs(state) {
    var p = state.player;
    if (!p.jobs || typeof p.jobs !== 'object') p.jobs = {};
    if (!p.floor || typeof p.floor !== 'object') p.floor = {};
    p.job = p.job || 'novice';
    p.jobs[p.job] = { lv: p.level, exp: p.exp };
    if (!p.jobs.novice) p.jobs.novice = { lv: 1, exp: 0 };
    return p;
  }
  /** 某個職業現在幾級（沒當過＝0） */
  function jobLevel(state, id) {
    var p = state.player;
    if (id === p.job) return p.level;
    return (p.jobs && p.jobs[id] && p.jobs[id].lv) || 0;
  }
  /** n＝已出師的職業數（不含目前職業） */
  function mastered(state, data) {
    var p = state.player, n = 0;
    Object.keys(p.jobs || {}).forEach(function (id) {
      if (id === p.job) return;
      if (jobLevel(state, id) >= masterLevel(data, jobOf(data, id))) n++;
    });
    return n;
  }
  /** 能力（不含裝備）：48 號 2.1 */
  function baseStats(state, data) {
    var p = state.player, job = jobOf(data, p.job), L = p.level, n = mastered(state, data);
    var base = Object.assign({}, BASE, (data && data.base) || {}), g = growth(data);
    var t = 1 + Number(rules(data).transfer_step === undefined ? 0.2 : rules(data).transfer_step) * n;
    var out = { n: n };
    KEYS.forEach(function (k) {
      var raw = rnd((base[k] + g[k] * (L - 1)) * (job.mods[k] === undefined ? 1 : job.mods[k]) * t);
      out[k] = Math.max(raw, Number((p.floor || {})[k]) || 0);
    });
    return out;
  }
  /** 這件裝備現在的職業能不能用（48 號 3.1：專屬武器看 jobs；其他看類別；通用大家都能用） */
  function usable(it, jobId, data) {
    if (!it) return false;
    var jobs = it.job ? (Array.isArray(it.job) ? it.job : [it.job]) : null;
    if (jobs) return jobs.indexOf(jobId) >= 0;
    var fam = it.fam || 'gen';
    if (fam === 'gen') return true;
    var job = jobOf(data, jobId), list = it.type === 'weapon' ? job.wf : job.af;
    return (list || []).indexOf(fam) >= 0;
  }
  /** 裝備類別的名字（48 號 F2；說明卡、商店用） */
  var FAM_NAME = { gen: '通用', sword: '劍', axe: '斧・錨', fist: '拳套', staff: '法杖', dagger: '短刀・弓', perform: '表演道具', whip: '鞭', heavy: '重甲', light: '輕甲', robe: '法袍', knife: '飛刀・手套' };   // knife：BQ2 D8-B 新類別（盜賊系）
  function famNames(list) { return (list || []).map(function (f) { return FAM_NAME[f] || f; }).join('、'); }
  /**
   * 這個職業「現在實際裝得上」的裝備類別（說明卡用；CTO 2026-10-12）：從 items.js 現有的武器／防具推算，
   * 只列 jobs.js 的 wf／af 裡、而且真的有一件這個職業能裝的類別（通用不列）。
   * 例：第一批的船錨斧只有船員能裝 → 劍士不顯示「斧・錨」。之後加了劍士能裝的斧，就會自動出現。
   */
  function equipFams(jobId, data, slot) {
    var job = jobOf(data, jobId), list = (slot === 'armor' ? job.af : job.wf) || [], items = (data && data.items) || {};
    return list.filter(function (fam) {
      return Object.keys(items).some(function (id) { var it = items[id]; return it && it.type === slot && (it.fam || 'gen') === fam && usable(it, jobId, data); });
    });
  }
  /** 哪些職業能用（商店、背包說明用）；通用回傳 null */
  function usableJobs(it, data) {
    if (!it) return [];
    if (it.job) return Array.isArray(it.job) ? it.job.slice() : [it.job];
    if ((it.fam || 'gen') === 'gen') return null;
    return Object.keys((data && data.jobs) || {}).filter(function (id) { return usable(it, id, data); });
  }

  /**
   * 數值。data = {items, jobs, base, jobRules}（world.js 正規化後）
   * 回傳 maxHp、maxMp、power（力量＝能力的攻擊，不含武器）、atk（物攻＝力量＋武器攻擊）、def、dmgMult（裝備特效「攻擊傷害」）、
   *   技能（learned 學會的全部、skills 技能欄裡的、skill＝第一格，舊程式用）、trait、拿手科目……
   */
  function stats(state, data) {
    var p = state.player;
    var job = jobOf(data, p.job), bs = baseStats(state, data);
    var items = (data && data.items) || {};
    var w = state.equipment.weapon && items[state.equipment.weapon];
    var a = state.equipment.armor && items[state.equipment.armor];
    function eq(field) { return (w ? w[field] || 0 : 0) + (a ? a[field] || 0 : 0); }
    var dmgMult = (1 + ((w && w.fx && w.fx.dmg) || 0)) * (1 + ((a && a.fx && a.fx.dmg) || 0));
    var learned = learnedSkills(state, data), slots = slotSkills(state, data, learned);
    // 已轉職角色（含轉回見習）用戰鬥的力量、物攻與物防；第一章初始見習保留原算法（畫面上的數字改用 shown()）。
    var combat = job.mods6 && (p.job !== 'novice' || Object.keys(p.floor6 || {}).length) ? stats6(state, data) : null;
    return {
      maxHp: bs.hp, maxMp: bs.mp + eq('mpBonus'), power: combat ? combat.six.STR : bs.atk,
      atk: combat ? combat.ATK : bs.atk + eq('atk'), def: combat ? combat.PDEF : bs.def + eq('def'),
      base: bs, n: bs.n, dmgMult: dmgMult,
      job: p.job, jobName: job.name || p.job, tier: job.tier, favored: job.fav || null, favoredMult: job.bonus || 1.5,
      trait: job.trait || {}, timeMult: (job.trait && job.trait.time) || 1,
      learned: learned, skills: slots, skill: slots[0] || null
    };
  }

  /**
   * 背包、商店畫面上的能力：力量、攻擊力、防禦力一律用戰鬥在用的算法（stats6），和戰鬥畫面同一個數字；其他和 stats() 一樣。
   * v0.7.17（四年級連走第 8 條）：以前還沒轉職的見習，背包寫防禦力 6、戰鬥寫 11。
   */
  function shown(state, data) {
    var s = stats(state, data);
    if (!jobOf(data, state.player.job).mods6) return s;
    var c = stats6(state, data);
    s.power = c.six.STR; s.atk = c.ATK; s.def = c.PDEF;
    return s;
  }

  /** 學會的技能：當過的每個職業，等級到了就學會（26 號 5.1 第 6 點：轉職後可以帶以前學會的技能）。見習的排前面，再依職業、等級 */
  function learnedSkills(state, data) {
    var p = state.player, out = [];
    var ids = Object.keys(p.jobs || {});
    if (ids.indexOf(p.job) < 0) ids.push(p.job);
    ids.sort(function (x, y) { return (x === 'novice' ? -1 : 0) - (y === 'novice' ? -1 : 0); });
    ids.forEach(function (id) {
      var lv = jobLevel(state, id);
      (jobOf(data, id).skills || []).forEach(function (s) { if (lv >= s.lv) out.push(s); });
    });
    return out;
  }
  // 技能重編 v1.1：拿掉的舊技能 id → 同職業、同等級學會的新技能（舊存檔的技能欄照樣有東西；存檔格式不變）
  var SKILL_RENAMED = { th_quick: 'th_pick', ar_pocket: 'ar_fire' };
  /** 技能欄（4 格）：玩家設定過就照設定（只留學會的）；沒設定＝最新學會的 4 個 */
  function slotSkills(state, data, learned) {
    var max = Number(rules(data).skill_slots || 4), p = state.player;
    learned = learned || learnedSkills(state, data);
    var byId = Object.create(null);
    learned.forEach(function (s) { byId[s.id] = s; });
    if (Array.isArray(p.skillSlots) && p.skillSlots.length) {
      var picked = p.skillSlots.map(function (id) { return byId[id] || (Object.prototype.hasOwnProperty.call(SKILL_RENAMED, id) ? byId[SKILL_RENAMED[id]] : null); })
        .filter(function (s, i, arr) { return s && arr.indexOf(s) === i; }).slice(0, max);
      if (picked.length) return picked;   // 設定的技能全都找不到（改版拿掉或學會等級改高）→ 用預設，技能欄不會變空
    }
    var cur = learned.filter(function (s) { return s.job === p.job; }), other = learned.filter(function (s) { return s.job !== p.job; });
    return other.concat(cur).slice(-max);   // 目前職業的技能優先放進去，不夠再放以前學的
  }
  function setSkillSlots(state, data, ids) {
    var learned = learnedSkills(state, data), ok = Object.create(null);
    learned.forEach(function (s) { ok[s.id] = 1; });
    var max = Number(rules(data).skill_slots || 4);
    state.player.skillSlots = (ids || []).filter(function (id, i, arr) { return ok[id] && arr.indexOf(id) === i; }).slice(0, max);
    return state.player.skillSlots;
  }

  /** 把 hp/mp = -1（補滿記號）或超過上限的值修正 */
  function clampVitals(state, data) {
    var s = stats(state, data), p = state.player;
    if (p.hp < 0 || p.hp > s.maxHp) p.hp = s.maxHp;
    if (p.mp < 0 || p.mp > s.maxMp) p.mp = s.maxMp;
    return s;
  }

  function restoreFull(state, data) {
    var s = stats(state, data);
    state.player.hp = s.maxHp;
    state.player.mp = s.maxMp;
    return s;
  }

  // ---- 背包
  function count(state, id) { return state.inventory[id] || 0; }
  function addItem(state, id, n) { state.inventory[id] = count(state, id) + (n || 1); }
  function removeItem(state, id, n) {
    n = n || 1;
    if (count(state, id) < n) return false;
    state.inventory[id] -= n;
    var st = state; if (st.startItems && (st.startItems[id] || 0) > (st.inventory[id] || 0)) { if (st.inventory[id] > 0) st.startItems[id] = st.inventory[id]; else delete st.startItems[id]; }   // v0.9.2 先用掉一開始給的
    if (state.inventory[id] === 0 && state.equipment.weapon !== id && state.equipment.armor !== id) delete state.inventory[id];
    return true;
  }

  /** 使用道具（藥草等）。回傳 {ok, healed} */
  function useItem(state, id, data) {
    var it = data.items[id];
    if (!it || count(state, id) < 1) return { ok: false, reason: 'none' };
    if (it.type === 'food') return { ok: false, reason: 'pet-food' };
    if (!(it.heal > 0 || it.mp > 0)) return { ok: false, reason: 'not-usable' };
    var s = stats(state, data);
    if (state.player.hp >= s.maxHp && !(it.mp > 0 && state.player.mp < s.maxMp)) return { ok: false, reason: 'full' };
    removeItem(state, id, 1);
    var before = state.player.hp;
    state.player.hp = Math.min(s.maxHp, state.player.hp + (it.heal || 0));
    state.player.mp = Math.min(s.maxMp, state.player.mp + (it.mp || 0));
    return { ok: true, healed: state.player.hp - before };
  }

  /** 裝備（武器/防具）。要背包裡有。回傳 {ok, reason} */
  function equip(state, id, data) {
    var it = data.items[id];
    if (!it || count(state, id) < 1) return { ok: false, reason: 'none' };
    var slot = it.type === 'weapon' ? 'weapon' : (it.type === 'armor' ? 'armor' : null);
    if (!slot) return { ok: false, reason: 'not-equipment' };
    if (!usable(it, state.player.job, data)) return { ok: false, reason: 'job', jobs: usableJobs(it, data) || [] };
    state.equipment[slot] = id;
    clampVitals(state, data);
    return { ok: true, slot: slot };
  }

  /**
   * 整合6 D-27（03_數值 第 1 節表、第 207 行；03b R3-1）：出門時家人給的起始裝備（練習木棒 +1、布衣 +1），開場就裝上。
   * 只在兩格都沒有裝備、而且還沒給過（旗標 _starterGear）時給；記進 startItems（一開始給的不能賣）。回傳裝上的 id 陣列
   */
  var STARTER_GEAR = ['starter_stick', 'cloth'];
  function giveStarterGear(state, data) {
    if (!state.flags || typeof state.flags !== 'object') state.flags = {};
    if (state.flags._starterGear) return [];
    state.flags._starterGear = 1;
    if (!state.equipment) state.equipment = { weapon: null, armor: null };
    if (state.equipment.weapon || state.equipment.armor) return [];
    var out = [];
    STARTER_GEAR.forEach(function (id) {
      if (!data.items[id]) return;
      if (count(state, id) < 1) { addItem(state, id, 1); if (!state.startItems || typeof state.startItems !== 'object') state.startItems = {}; state.startItems[id] = Math.max(1, state.startItems[id] || 0); }
      if (equip(state, id, data).ok) out.push(id);
    });
    return out;
  }

  function unequip(state, slot, data) {
    state.equipment[slot] = null;
    clampVitals(state, data);
  }

  // ---- 職業（48 號 2.4）
  /** 開放了沒（JOB_RULES.open_jobs；E2-B 先開 5 個＋見習） */
  function isOpen(data, jobId) {
    var open = rules(data).open_jobs;
    return jobId === 'novice' || !Array.isArray(open) || open.indexOf(jobId) >= 0;
  }
  /**
   * 能不能轉成 jobId。回傳 { ok, reason, need, back }：
   *   back＝以前當過（換回去免費、不用考、恢復原本的等級）；
   *   reason：unknown、same、closed（還沒開放）、level（見習還沒到出師等級）、trial（要先通過立志小考）
   */
  function canChangeJob(state, jobId, data) {
    var j = data.jobs[jobId], p = state.player;
    if (!j) return { ok: false, reason: 'unknown' };
    if (p.job === jobId) return { ok: false, reason: 'same' };
    if (!isOpen(data, jobId)) return { ok: false, reason: 'closed' };
    var held = jobId === 'novice' || !!(p.jobs && p.jobs[jobId]);
    if (held) return { ok: true, back: true };
    var need = masterLevel(data, jobOf(data, 'novice'));
    if (jobLevel(state, 'novice') < need) return { ok: false, reason: 'level', need: need };
    var tr = state.trial && state.trial[jobId];
    if (!(tr && tr.passedAt)) return { ok: false, reason: 'trial' };
    return { ok: true, back: false };
  }

  /** 裝備價值（48 號 3.5）：武器＝(攻擊＋魔力÷4)×特效倍率；防具＝防禦＋魔力÷4 */
  function gearValue(it) {
    if (!it) return 0;
    if (it.type === 'weapon') return ((it.atk || 0) + (it.mpBonus || 0) / 4) * (1 + ((it.fx && it.fx.dmg) || 0));
    return (it.def || 0) + (it.mpBonus || 0) / 4;
  }
  /** 轉職後：不能用的卸下（留在背包）；每一格換上背包裡能用的最好一件 */
  function autoEquip(state, data) {
    var items = data.items || {}, changed = { off: [], on: [] };
    ['weapon', 'armor'].forEach(function (slot) {
      var cur = state.equipment[slot];
      if (cur && !usable(items[cur], state.player.job, data)) { changed.off.push(cur); state.equipment[slot] = null; cur = null; }
      var best = cur, bv = cur ? gearValue(items[cur]) : 0;
      Object.keys(state.inventory || {}).forEach(function (id) {
        var it = items[id];
        if (!it || (state.inventory[id] || 0) < 1 || it.type !== slot || !usable(it, state.player.job, data)) return;
        var v = gearValue(it);
        if (v > bv) { best = id; bv = v; }
      });
      if (best && best !== state.equipment[slot]) { state.equipment[slot] = best; changed.on.push(best); }
    });
    return changed;
  }

  /**
   * 轉職（48 號 2.4）：記保底（轉職前能力不含裝備 ×floor_ratio，各項取較大值）→ 存好目前職業的等級 →
   * 新職業 Lv1、經驗值 0（以前當過就恢復原本的等級）→ 自動換裝 → 體力、魔力不補滿，只壓到新上限（v0.9.6）
   */
  function changeJob(state, jobId, data) {
    var c = canChangeJob(state, jobId, data);
    if (!c.ok) return c;
    var p = ensureJobs(state);
    var ratio = Number(rules(data).floor_ratio === undefined ? 0.5 : rules(data).floor_ratio);
    var bs = baseStats(state, data);
    // 03b R3-3：換職業、等級與裝備之前，先記下原職業的六項基礎能力。
    p.floor6 = battleV06().floorAfterTransfer(p.floor6, stats6(state, data).six);
    KEYS.forEach(function (k) { p.floor[k] = Math.max(Number(p.floor[k]) || 0, Math.floor(bs[k] * ratio)); });
    p.jobs[p.job] = { lv: p.level, exp: p.exp };
    var from = p.job;
    p.job = jobId;
    var rec = p.jobs[jobId] || { lv: 1, exp: 0 };
    p.jobs[jobId] = rec;
    p.level = rec.lv; p.exp = rec.exp;
    p.skillSlots = null;   // 技能欄回到預設（新職業的技能優先）
    var gear = autoEquip(state, data);
    var s = stats(state, data);
    if (p.hp > s.maxHp) p.hp = s.maxHp;
    if (p.mp > s.maxMp) p.mp = s.maxMp;
    if (p.hp < 0 || p.mp < 0) clampVitals(state, data);   // -1＝舊存檔的「全滿」記號
    return { ok: true, back: !!c.back, from: from, gear: gear };
  }

  // ---- 旅店、累倒
  function setInn(state, map, x, y) { state.lastInn = { map: map, x: x, y: y }; }

  function rest(state, data) { return restoreFull(state, data); }

  /** 體力 歸零：回到最近去過的旅店、體力／魔力 全滿，不扣金幣、不掉道具。回傳要去的位置 */
  function knockout(state, data, fallback) {
    var to = state.lastInn || fallback || null;
    restoreFull(state, data);
    if (to) state.location = { map: to.map, x: to.x, y: to.y };
    state.stats.battles.ko = (state.stats.battles.ko || 0) + 1;
    return to;
  }

  /**
   * 整合3（審查 S-6）：共用的「位置有效」檢查。location、lastInn 的地圖不存在、座標不是數字或不可走 → 設成 null
   * （進遊戲時 null＝start_map；累倒時 null＝退回 start_map）。walk(map, x, y)＝這格能不能走。回傳改掉的欄位名稱
   */
  function validPlace(loc, maps, walk) {
    if (!loc || typeof loc !== 'object' || typeof loc.map !== 'string') return false;
    var m = maps && Object.prototype.hasOwnProperty.call(maps, loc.map) ? maps[loc.map] : null;
    if (!m) return false;
    if (loc.x === undefined || loc.x === null) return loc.y === undefined || loc.y === null;   // 沒有座標＝用地圖的起點
    if (typeof loc.x !== 'number' || typeof loc.y !== 'number' || !isFinite(loc.x) || !isFinite(loc.y) || loc.x % 1 || loc.y % 1) return false;
    return !walk || !!walk(m, loc.x, loc.y);
  }
  function fixPlaces(state, maps, walk) {
    var fixed = [];
    ['location', 'lastInn'].forEach(function (k) { if (state[k] && !validPlace(state[k], maps, walk)) { state[k] = null; fixed.push(k); } });
    return fixed;
  }
  /** 整合3（審查 S-7）：讀到體力 0（累倒對話期間關分頁存下的）→ 先照累倒處理（補滿、回最近的旅店）；回傳有沒有處理 */
  function reviveIfDown(state, data, fallback) {
    if (state.player.hp !== 0) return false;
    knockout(state, data, fallback);
    state.stats.battles.ko = Math.max(0, (state.stats.battles.ko || 0) - 1);   // 上次已經算過一次累倒
    return true;
  }

  /** 升級時補滿 體力／魔力（給孩子正向回饋） */
  function onLevelUp(state, data) { return restoreFull(state, data); }

  /**
   * 買裝備時比較：換上這件之後物攻、防禦力、魔力上限會變多少。
   * v1.0（48 號 3.5、S11）：「更好」看裝備價值（武器＝(攻擊＋魔力÷4)×特效倍率；防具＝防禦＋魔力÷4），所以魔力、特效都算進去
   * 回傳 { slot, canEquip, reason, current, before:{atk,def,maxMp,dmgMult}, after:{...}, better }
   */
  function compareEquip(state, id, data) {
    var it = data.items[id];
    var slot = it && (it.type === 'weapon' ? 'weapon' : (it.type === 'armor' ? 'armor' : null));
    if (!slot) return { slot: null, canEquip: false, reason: 'not-equipment' };
    if (!usable(it, state.player.job, data)) return { slot: slot, canEquip: false, reason: 'job', jobs: usableJobs(it, data) || [] };
    var b = shown(state, data);
    var trial = { player: state.player, equipment: Object.assign({}, state.equipment) };
    trial.equipment[slot] = id;
    var a = shown(trial, data);
    var cur = state.equipment[slot] || null;
    var before = { atk: b.atk, def: b.def, maxMp: b.maxMp, dmgMult: b.dmgMult }, after = { atk: a.atk, def: a.def, maxMp: a.maxMp, dmgMult: a.dmgMult };
    return { slot: slot, canEquip: true, current: cur, before: before, after: after,
      better: gearValue(it) > (cur ? gearValue(data.items[cur]) : 0) };
  }

  /**
   * BQ2 v0.6（03b R3）：六項能力＋衍生值。規則在 battle_v06.js（BattleV06.stats6／derived），這裡只負責從存檔、職業、裝備取輸入。
   *   職業倍率讀 jobs.js 的 mods6；保底讀 player.floor6（六項；舊的 player.floor 是 4 項，給舊 stats 用）；
   *   裝備：武器 atk→攻擊、mp→魔攻（暫用：武器魔力加在魔攻，規格 R3「魔攻＝智＋武器魔力」）；防具 def→物防、mdef→魔防。
   * 回傳 { six, HP, MP, ATK, MATK, PDEF, MDEF, AGI, CRIT, EL, n, elem（武器屬性） }。舊的 stats() 不變（現有畫面還在用）。
   */
  function battleV06() {
    if (typeof window !== 'undefined' && window.JQ && window.JQ.BattleV06) return window.JQ.BattleV06;
    return typeof require === 'function' ? require('./battle_v06.js') : null;
  }
  function stats6(state, data) {
    var BV = battleV06(), p = state.player, job = (data && data.jobs && data.jobs[p.job]) || {}, n = mastered(state, data);
    var items = (data && data.items) || {}, eq = state.equipment || {};
    var w = eq.weapon && items[eq.weapon], a = eq.armor && items[eq.armor];
    var six = BV.stats6(p.level, job.mods6 || {}, n, p.floor6 || {});
    var d = BV.derived(six, p.level, { atk: (w && w.atk) || 0, matk: (w && (w.matk || w.mp)) || 0, pdef: (a && a.def) || 0, mdef: (a && a.mdef) || 0 });
    d.six = six; d.n = n; d.EL = BV.effectiveLevel(p.level, n); d.elem = (w && w.elem) || null;
    return d;
  }

  var Character = { stats6: stats6, FAM_NAME: FAM_NAME, famNames: famNames, equipFams: equipFams, GROWTH: GROWTH, baseStats: baseStats, ensureJobs: ensureJobs, jobLevel: jobLevel, mastered: mastered, usable: usable, usableJobs: usableJobs, isOpen: isOpen, gearValue: gearValue, autoEquip: autoEquip, learnedSkills: learnedSkills, slotSkills: slotSkills, setSkillSlots: setSkillSlots, compareEquip: compareEquip, BASE: BASE, PER_LEVEL: PER_LEVEL, JOB_LEVEL: JOB_LEVEL, stats: stats, shown: shown, clampVitals: clampVitals, restoreFull: restoreFull, count: count, addItem: addItem, removeItem: removeItem, useItem: useItem, equip: equip, giveStarterGear: giveStarterGear, STARTER_GEAR: STARTER_GEAR, unequip: unequip, canChangeJob: canChangeJob, changeJob: changeJob, setInn: setInn, rest: rest, knockout: knockout, onLevelUp: onLevelUp, validPlace: validPlace, fixPlaces: fixPlaces, reviveIfDown: reviveIfDown };
  if (typeof window !== 'undefined') { window.JQ = window.JQ || {}; window.JQ.Character = Character; }
  if (typeof module !== 'undefined') module.exports = Character;
})();
