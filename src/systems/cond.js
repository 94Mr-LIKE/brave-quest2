/*
 * 第 2 章地基：條件、數值變數、NPC 依條件換站位（純邏輯，node 可測；寫法說明見 企劃/03_第2期/E_v5深山迷宮與第2章製作/工程介面_條件與變數.md）
 *
 * 條件（gates 的 open、出口／事件／觸發區／野怪的 requires、NPC 的 show、委託的 requires_cond、告示牌 dialog_after.when、
 * 偵探筆記 when、步驟 done、迷宮 done、掉落 cond…）全部走 Cond.test（Puzzle.cond 也是轉呼叫這裡）：
 *   沒寫、null、true        → 成立；false → 不成立
 *   'Q4_C01_M1'（字串）      → 這個委託已完成（舊寫法，意義不變）
 *   [c1, c2]（陣列）          → 全部成立
 *   {all:[…]} {any:[…]} {not:c}
 *   {flag:'X'}               → 旗標 X 有立（state.flags[X] 是真值）
 *   {quest:'id'}             → 委託完成；{quest:'id', status:'active'|'done'|'available'|'locked'} → 委託在這個狀態
 *   {active:'id'}            → 委託進行中（舊寫法）
 *   {boss:'monsterId'}       → 頭目打倒過
 *   {var:'X', gte:n} / lte / eq / gt / lt → 數值變數比較（沒設過的變數＝0）；只寫 {var:'X'} → 不是 0
 *   同一個物件裡寫好幾個（例 {flag:'A', var:'B', gte:2}）→ 全部都要成立
 *
 * 數值變數存在 state.vars（存檔 v3）：setVar／addVar／maxVar（只增不減，謎題進度用）／getVar。
 * NPC 換站位：npcs[] 可選欄位 placements:[{when, map, x, y, facing, hidden}]，由上往下第一個 when 成立的生效；
 *   都不成立 → 原本的位置；hidden:true → 這時候不出現；map 沒寫 → 原本那張地圖。
 */
(function () {
  'use strict';

  function isObj(v) { return !!v && typeof v === 'object' && !Array.isArray(v); }
  function flags(state) { if (!isObj(state.flags)) state.flags = {}; return state.flags; }

  /** 委託狀態（和 QuestLog.status 同規則）：存檔有紀錄就照紀錄；沒有時 requires 都完成（＋requires_cond）＝available，否則 locked */
  function qstatus(state, quests, id) {
    var r = state.quests && state.quests[id];
    if (r) return r.status;
    var q = quests && quests[id];
    if (!q) return 'locked';
    var ok = (q.requires || []).every(function (req) { var rr = state.quests && state.quests[req]; return rr && rr.status === 'done'; });
    if (ok && q.requires_cond) ok = test(state, q.requires_cond, quests);   // 整合：requires_cond
    return ok ? 'available' : 'locked';
  }

  // ---------------------------------------------------------------- 數值變數
  function vars(state) { if (!isObj(state.vars)) state.vars = {}; return state.vars; }
  function num(v) { return typeof v === 'number' && isFinite(v) ? v : 0; }
  /** 變數的值（沒設過＝0） */
  function getVar(state, name) { return num(state && isObj(state.vars) ? state.vars[name] : 0); }
  /** 設成 n（不是有限數字時不動，回傳 false） */
  function setVar(state, name, n) {
    if (!name || typeof n !== 'number' || !isFinite(n)) return false;
    vars(state)[name] = n; return true;
  }
  /** 加 n（可以是負數）；回傳新的值 */
  function addVar(state, name, n) { setVar(state, name, getVar(state, name) + num(n)); return getVar(state, name); }
  /** 只增不減：n 比現在大才更新（謎題進度：重複點已經亮的燈不會倒退）；回傳新的值 */
  function maxVar(state, name, n) { if (num(n) > getVar(state, name)) setVar(state, name, num(n)); return getVar(state, name); }
  /**
   * 資料寫的變數操作（機關 reward.vars、對話 DIALOG_VARS）：{ set:{X:n}, add:{X:n}, max:{X:n} }，或陣列 [{op:'add', var:'X', n:1}…]
   * 回傳改到的變數名
   */
  function applyVarOps(state, ops) {
    var out = [];
    if (!ops) return out;
    var one = function (op, name, n) {
      var before = getVar(state, name);
      if (op === 'set') setVar(state, name, n); else if (op === 'add') addVar(state, name, n); else if (op === 'max') maxVar(state, name, n); else return;
      if (getVar(state, name) !== before) out.push(name);
    };
    if (Array.isArray(ops)) ops.forEach(function (o) { if (isObj(o)) one(o.op, o['var'], o.n); });
    else if (isObj(ops)) ['set', 'add', 'max'].forEach(function (op) { if (isObj(ops[op])) Object.keys(ops[op]).forEach(function (k) { one(op, k, ops[op][k]); }); });
    return out;
  }

  // ---------------------------------------------------------------- 條件
  var CMP = { gte: function (a, b) { return a >= b; }, lte: function (a, b) { return a <= b; }, eq: function (a, b) { return a === b; }, gt: function (a, b) { return a > b; }, lt: function (a, b) { return a < b; } };
  /** 條件成立嗎（寫法見檔頭）；quests＝委託資料（字串條件只看存檔紀錄，status 是 available／locked 時才用得到） */
  // v0.6.5 第五段（審查 S-3）：格式不對、太深（循環參照）、不認得的鍵 → 一律「不成立」，除錯模式印一次警告；不丟例外
  var MAX_DEPTH = 16;
  var KNOWN = { all: 1, any: 1, not: 1, quest: 1, status: 1, active: 1, flag: 1, boss: 1, 'var': 1, gte: 1, lte: 1, eq: 1, gt: 1, lt: 1, note: 1, _note: 1 };
  var warned = {};
  // 寫法不對時丟一個記號，最外層接住 → 整個條件不成立（放在 not 裡面也不會被反過來變成「成立」）
  function BadCond(why) { this.why = why; }
  function bad(why) { throw new BadCond(why); }
  function test(state, c, quests) {
    try { return test1(state, c, quests, 0); }
    catch (e) {
      var why = e instanceof BadCond ? e.why : '算的時候出錯（' + ((e && e.message) || e) + '）';
      var dbg = typeof window !== 'undefined' && window.JQ && window.JQ.Game && window.JQ.Game.DEBUG;
      if (dbg && !warned[why] && typeof console !== 'undefined') { warned[why] = 1; console.warn('[條件] 寫法不對，當成不成立：' + why, c); }
      return false;
    }
  }
  function test1(state, c, quests, d) {
    if (d > MAX_DEPTH) return bad('巢狀超過 ' + MAX_DEPTH + ' 層', c);
    if (c === undefined || c === null || c === true) return true;
    if (c === false) return false;
    if (typeof c === 'string') return qstatus(state, quests, c) === 'done';
    if (Array.isArray(c)) return c.every(function (x) { return test1(state, x, quests, d + 1); });
    if (typeof c !== 'object') return false;
    var keys = Object.keys(c);
    for (var i = 0; i < keys.length; i++) if (!KNOWN[keys[i]]) return bad('不認得的鍵 ' + keys[i], c);
    if (c.all !== undefined) return Array.isArray(c.all) ? c.all.every(function (x) { return test1(state, x, quests, d + 1); }) : bad('all 要是陣列', c);
    if (c.any !== undefined) return Array.isArray(c.any) ? c.any.some(function (x) { return test1(state, x, quests, d + 1); }) : bad('any 要是陣列', c);
    if (c.not !== undefined) return !test1(state, c.not, quests, d + 1);
    var ok = true;
    if (c.quest) ok = ok && qstatus(state, quests, c.quest) === (c.status || 'done');
    if (c.active) ok = ok && qstatus(state, quests, c.active) === 'active';
    if (c.flag) ok = ok && !!flags(state)[c.flag];
    if (c.boss) ok = ok && !!(state.bosses && state.bosses[c.boss]);   // 整合3（審查 M-3）：看已存進檔的頭目打倒紀錄
    if (c['var']) {
      var v = getVar(state, c['var']), any = false;
      // 比較的值一定要是有限數字（字串 '1'、NaN、Infinity 都算寫錯 → 不成立）；變數值也要是有限數字
      for (var j = 0; j < keys.length; j++) { var k = keys[j]; if (!CMP[k]) continue; any = true;
        if (typeof c[k] !== 'number' || !isFinite(c[k])) return bad(k + ' 要是數字', c);
        if (typeof v !== 'number' || !isFinite(v)) return false;
        ok = ok && CMP[k](v, c[k]); }
      if (!any) ok = ok && v !== 0;
    }
    return ok;
  }

  // ---------------------------------------------------------------- NPC 換站位
  /**
   * NPC 這時候站哪裡：沒有 placements 或都不成立 → null（照原本的 map／x／y）；
   * 成立的那一筆 → { map, x, y, facing, hidden }（map 沒寫＝homeMap；x／y／facing 沒寫＝原本的）
   */
  function placement(state, npc, homeMap, quests) {
    var list = npc && Array.isArray(npc.placements) ? npc.placements : null;
    if (!list) return null;
    for (var i = 0; i < list.length; i++) {
      var p = list[i];
      if (!isObj(p) || !test(state, p.when, quests)) continue;
      return { map: p.map || homeMap, x: typeof p.x === 'number' ? p.x : npc.x, y: typeof p.y === 'number' ? p.y : npc.y,
        facing: p.facing || npc.facing, hidden: !!p.hidden, index: i };
    }
    return null;
  }
  /** 套用站位後的 NPC 資料（沒換位置的回傳原物件；換了的回傳複本，x／y／facing 改掉，_home 記原本的地圖） */
  function placed(npc, pl, homeMap) {
    if (!pl) return npc;
    var o = Object.assign({}, npc, { x: pl.x, y: pl.y });
    if (pl.facing) o.facing = pl.facing;
    if (pl.map !== homeMap) o._home = homeMap;
    return o;
  }
  /**
   * 這張地圖現在有哪些 NPC（順序：本地圖的 NPC 照原順序，再來是從別張地圖搬來的）：
   * 本地圖 NPC 的站位成立且 hidden 或搬到別張 → 不在這裡；別張地圖 NPC 的站位搬到這張 → 在這裡。
   * 沒有任何 NPC 寫 placements 時，回傳的就是 map.npcs 的同一批物件（行為和以前一樣）。
   */
  function npcsFor(state, maps, mapId, quests) {
    var map = maps && maps[mapId], out = [];
    ((map && map.npcs) || []).forEach(function (n) {
      var pl = placement(state, n, mapId, quests);
      if (pl && (pl.hidden || pl.map !== mapId)) return;
      out.push(placed(n, pl, mapId));
    });
    Object.keys(maps || {}).forEach(function (mid) {
      if (mid === mapId) return;
      (maps[mid].npcs || []).forEach(function (n) {
        if (!n.placements) return;
        var pl = placement(state, n, mid, quests);
        if (pl && !pl.hidden && pl.map === mapId) out.push(placed(n, pl, mid));
      });
    });
    return out;
  }
  /** NPC 現在在哪張地圖、哪一格（不出現＝null）——給小地圖、委託標記、讀檔自救等用 */
  function npcWhere(state, maps, npcId, quests) {
    var ids = Object.keys(maps || {});
    for (var i = 0; i < ids.length; i++) {
      var n = (maps[ids[i]].npcs || []).filter(function (x) { return x.id === npcId; })[0];
      if (!n) continue;
      var pl = placement(state, n, ids[i], quests);
      if (!pl) return { map: ids[i], x: n.x, y: n.y };
      return pl.hidden ? null : { map: pl.map, x: pl.x, y: pl.y };
    }
    return null;
  }
  /**
   * 站位一筆一筆的「簽名」：旗標改變後和地圖上現在的比，有變才需要重放 NPC（MapScene.refreshNpcShow 用）
   */
  function placementKey(list) {
    return (list || []).map(function (n) { return (n.id || '') + '@' + n.x + ',' + n.y + ',' + (n.facing || ''); }).join('|');
  }
  /** 有沒有任何 NPC 寫 placements（沒有的話地圖完全照舊，不必比） */
  function anyPlacements(maps) {
    return Object.keys(maps || {}).some(function (mid) { return (maps[mid].npcs || []).some(function (n) { return Array.isArray(n.placements); }); });
  }

  /** 寫了 placements、而且可能出現在這張地圖的 NPC（本來就在這張，或某一筆站位搬到這張）——進地圖時先載它們的圖 */
  function npcsMaybeOn(maps, mapId) {
    var out = [];
    Object.keys(maps || {}).forEach(function (mid) {
      (maps[mid].npcs || []).forEach(function (n) {
        if (!Array.isArray(n.placements)) return;
        if (mid === mapId || n.placements.some(function (p) { return isObj(p) && p.map === mapId; })) out.push(n);
      });
    });
    return out;
  }

  var Cond = {
    test: test, qstatus: qstatus, flags: flags,
    getVar: getVar, setVar: setVar, addVar: addVar, maxVar: maxVar, applyVarOps: applyVarOps,
    placement: placement, placed: placed, npcsFor: npcsFor, npcWhere: npcWhere, placementKey: placementKey, anyPlacements: anyPlacements, npcsMaybeOn: npcsMaybeOn
  };
  if (typeof window !== 'undefined') { window.JQ = window.JQ || {}; window.JQ.Cond = Cond; }
  if (typeof module !== 'undefined') module.exports = Cond;
})();
