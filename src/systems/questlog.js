/*
 * v0.2 委託鏈（07 第 6.4 節）：help（答題）/ hunt（收集掉落物）/ boss（擊敗頭目）/ chest（打開寶箱）
 * 狀態：locked（前置未完成）→ available → active → done
 */
(function () {
  'use strict';
  var isNode = typeof module !== 'undefined' && typeof require === 'function';
  var Character = isNode ? require('./character.js') : window.JQ.Character;
  var Exp = isNode ? require('./exp.js') : window.JQ.Exp;
  // BQ2 v0.6 前端B：推理（deduce）、迷宮（maze）、多步驟（steps[]）的進度在 puzzle.js
  var Puzzle = isNode ? require('./puzzle.js') : window.JQ.Puzzle;

  function rec(state, id) { return state.quests[id] || null; }

  function status(state, quests, id) {
    var r = rec(state, id);
    if (r) return r.status;
    var q = quests[id];
    if (!q) return 'locked';
    var ok = (q.requires || []).every(function (req) { var rr = rec(state, req); return rr && rr.status === 'done'; });
    var lightsOk = (q.requires_lights || []).every(function (l) { return state.lights && state.lights[l]; });
    // BQ2 v0.6 整合：requires_cond（旗標等條件，例 M1 要先看過 D_C01_THEFT、S5 要先聽過老碗阿伯的證詞）
    var condOk = !q.requires_cond || !Puzzle || !Puzzle.cond || Puzzle.cond(state, quests, q.requires_cond);
    return ok && lightsOk && condOk ? 'available' : 'locked';
  }

  function giverMatches(q, npcId) { return q.giver === npcId; }

  /** 這位 NPC 現在最該處理的委託：進行中 > 可接 > null（依資料順序） */
  function forNpc(state, quests, npcId, npcQuest) {
    var ids = Object.keys(quests).filter(function (id) { return giverMatches(quests[id], npcId); });
    if (npcQuest) {
      (Array.isArray(npcQuest) ? npcQuest : [npcQuest]).forEach(function (id) { if (quests[id] && ids.indexOf(id) < 0) ids.push(id); });
    }
    var active = ids.filter(function (id) { return status(state, quests, id) === 'active'; });
    if (active.length) return { id: active[0], status: 'active' };
    var avail = ids.filter(function (id) { return status(state, quests, id) === 'available'; });
    if (avail.length) return { id: avail[0], status: 'available' };
    return null;
  }

  function accept(state, quests, id) {
    if (status(state, quests, id) !== 'available') return false;
    state.quests[id] = { status: 'active', progress: 0 };
    return true;
  }

  function bossTarget(q) { return q.boss || q.target || q.monster || null; }
  function chestTarget(q) { return q.chest || q.target || null; }
  function huntInfo(q) { return q.hunt || null; }
  /** v0.7.4 第 5 章：hunt.kill＝true → 數「打倒幾隻」（hunt.monster，hunt.map／maps 限定地圖），不數背包 */
  function huntKill(q) { var h = huntInfo(q); return !!(h && h.kill); }
  /** v0.7.11 第 9 章 S4：help 委託也可以寫 hunt.kill＝先打倒 n 隻才出題。打倒數另外記在 kills，不佔答題的 progress */
  function killKey(q) { return (q.kind || 'help') === 'help' ? 'kills' : 'progress'; }
  function killText(q, n, data) {
    var h = huntInfo(q), mon = data && data.monsters && data.monsters[h.monster];
    return '打倒「' + (mon ? mon.short_name || mon.name : h.monster) + '」' + n + '/' + h.n;
  }

  /**
   * v0.7.4 第 5 章：打贏一場後，每隻被打倒的怪各算一次。只算「進行中」的打倒計數委託（沒接不算、完成後不算），
   * 地圖要對（hunt.map 或 hunt.maps；都沒寫＝哪裡都算），滿 n 隻就停。回傳這次有加的 [{id, have, need}]
   */
  function onMonsterDefeated(state, quests, monsterId, mapId) {
    var out = [];
    Object.keys(quests || {}).forEach(function (id) {
      var q = quests[id], h = huntInfo(q), r = rec(state, id);
      var kind = q.kind || 'help';
      if ((kind !== 'hunt' && kind !== 'help') || !huntKill(q) || h.monster !== monsterId || !r || r.status !== 'active') return;
      var maps = Array.isArray(h.maps) && h.maps.length ? h.maps : (h.map ? [h.map] : null);
      if (maps && maps.indexOf(mapId) < 0) return;
      var key = killKey(q), have = r[key] || 0;
      if (have >= h.n) return;
      r[key] = have + 1;
      out.push({ id: id, have: r[key], need: h.n });
    });
    return out;
  }
  function helpCount(q) { return Math.max(1, q.count || 3); }

  /** help 委託第 n 題（0 起算）的科目：subject=混合 時依 subjects 輪流 */
  function helpSubject(q, n) {
    if (Array.isArray(q.subjects) && q.subjects.length) return q.subjects[(n || 0) % q.subjects.length];
    return q.subject;
  }

  /** NPC 的所有委託裡，第一個「還鎖著」的（顯示 dialog_locked 用） */
  function firstLocked(state, quests, ids) {
    for (var i = 0; i < ids.length; i++) if (quests[ids[i]] && status(state, quests, ids[i]) === 'locked') return ids[i];
    return null;
  }

  /** v0.7.4 第 5 章 S3：help 委託的答題前置（q.help_requires，例：先撿完 5 件海灘垃圾；v0.7.11 加 hunt.kill＝先打倒 n 隻）；沒寫＝隨時可答 */
  function helpReady(state, quests, id) {
    var q = quests[id];
    if (q && huntKill(q) && ((rec(state, id) || {}).kills || 0) < huntInfo(q).n) return false;
    return !(q && q.help_requires && Puzzle && Puzzle.cond && !Puzzle.cond(state, quests, q.help_requires));
  }
  /** help 委託答對一題 */
  function recordHelp(state, quests, id) {
    var r = rec(state, id), q = quests[id];
    if (!r || r.status !== 'active' || !q) return { ready: false };
    if (!helpReady(state, quests, id)) return { ready: false, blocked: true };   // v0.7.4：答題前置還沒做完不算
    r.progress = Math.min(helpCount(q), (r.progress || 0) + 1);
    return { ready: r.progress >= helpCount(q), progress: r.progress, count: helpCount(q) };
  }

  /** 目前進度 {have, need, text} */
  function progress(state, quests, id, data) {
    var q = quests[id], r = rec(state, id) || { progress: 0 };
    if (!q) return { have: 0, need: 1 };
    var np = Puzzle && Puzzle.questProgress ? Puzzle.questProgress(state, quests, id) : null;
    if (np) return np;
    var kind = q.kind || 'help';
    if (kind === 'hunt' && huntKill(q)) {   // v0.7.4 第 5 章：打倒計數（進度存在委託紀錄 progress）
      var hk = huntInfo(q), kn = Math.min(hk.n, r.progress || 0);
      return { have: kn, need: hk.n, text: killText(q, kn, data) };
    }
    if (kind === 'hunt') {
      var h = huntInfo(q) || { item: '', n: 1 };
      var item = String(h.item || '').replace(/^item_/, '');
      var have = Math.min(h.n, Character.count(state, item));
      var nm = data && data.items[item] ? data.items[item].name : item;
      return { have: have, need: h.n, text: '收集「' + nm + '」' + have + '/' + h.n };
    }
    if (kind === 'boss') {
      var b = bossTarget(q);
      var bn = data && data.monsters[b] ? data.monsters[b].name : b;
      var done = !!state.bosses[b];
      return { have: done ? 1 : 0, need: 1, text: '淨化頭目「' + bn + '」' + (done ? '（完成）' : '') };
    }
    if (kind === 'talk') {   // 勇者大冒險II 第三批：0 題、只對話（Q4_T01_4 蓋章）
      var who = data && data.npcNames && data.npcNames[q.giver];
      return { have: 1, need: 1, text: '和' + (who || '委託人') + '說話' };
    }
    if (kind === 'chest') {
      var c = chestTarget(q);
      var opened = !!state.chests[c];
      return { have: opened ? 1 : 0, need: 1, text: '打開寶箱' + (opened ? '（完成）' : '') };
    }
    if (huntKill(q) && !helpReady(state, quests, id)) return { have: r.progress || 0, need: helpCount(q), text: killText(q, r.kills || 0, data) };   // v0.7.11：還沒打夠，先顯示打倒幾隻
    var subj = Array.isArray(q.subjects) && q.subjects.length ? (q.subjects.length >= 5 ? '五科輪流' : q.subjects.join('、') + '輪流') : (q.subject || '');
    return { have: r.progress || 0, need: helpCount(q), text: '幫忙答對 ' + (r.progress || 0) + '/' + helpCount(q) + ' 題（' + subj + '）' };
  }

  function canComplete(state, quests, id, data) {
    if (status(state, quests, id) !== 'active') return false;
    var p = progress(state, quests, id, data);
    return p.have >= p.need;
  }

  /**
   * 完成委託並發獎勵。回傳 {ok, reward:{exp,gold,item,light}, levels}
   * hunt 會交出收集品；light 會點亮對應的燈（五道光）
   */
  /** v0.7.17 交還東西的委託：完成時從背包整份拿掉（打怪可能多撿，不只扣 hunt.n 個）。第 1～3 章；別章的資料不一定載入，所以寫在這裡 */
  var HAND_IN = {
    Q4_C01_M2: ['strap_spring'], Q4_C01_M3: ['star_gear'], Q4_C01_S3: ['herb_leaf'],
    Q4_C02_M2: ['c02_clay', 'c02_trim_knife'], Q4_C02_S5: ['c02_old_ticket'], Q4_C02_S8: ['c02_uncle_hat', 'c02_lens_cap', 'c02_trip_map'],
    Q4_C03_M2: ['c03_stop_key'], Q4_C03_S7: ['c03_uncle_hat']
  };
  function handIn(state, id) {
    return (HAND_IN[id] || []).filter(function (it) { var had = Character.count(state, it) > 0; if (had) delete state.inventory[it]; return had; });
  }
  /** 讀檔時：已經完成的委託，舊存檔還留在背包裡的東西也清掉；還沒完成的不動。回傳清掉的道具 */
  function cleanHandedIn(state) {
    return Object.keys(HAND_IN).reduce(function (out, id) { return (rec(state, id) || {}).status === 'done' ? out.concat(handIn(state, id)) : out; }, []);
  }
  function complete(state, quests, id, data) {
    if (!canComplete(state, quests, id, data)) return { ok: false };
    var q = quests[id];
    if ((q.kind || 'help') === 'hunt' && !huntKill(q)) {
      var h = huntInfo(q);
      Character.removeItem(state, String(h.item).replace(/^item_/, ''), h.n);
    }
    handIn(state, id);
    var rw = q.reward || {};
    var levels = 0;
    // BQ2 v0.6 整合：委託經驗也照 BQ2 經驗表（和戰鬥結算一致）
    var tier = ((data && data.jobs && data.jobs[state.player.job]) || {}).tier || 'novice';
    if (rw.exp > 0) levels = Exp.addExpV06 ? Exp.addExpV06(state.player, rw.exp, tier) : Exp.addExp(state.player, rw.exp);
    if (rw.gold > 0) state.player.coins += rw.gold;
    var item = rw.item ? String(rw.item).replace(/^item_/, '') : null;
    if (item) Character.addItem(state, item, rw.item_n || 1);
    if (rw.light) {
      state.lights[rw.light] = true;
      if (state.stickers.indexOf(rw.light) < 0) state.stickers.push(rw.light);
    }
    // 勇者大冒險II 第三批：稱號（「北投小偵探」）、印章（GDD 3.4 state.stamps；集章冊下一批做）
    if (rw.title) { if (!Array.isArray(state.titles)) state.titles = []; if (state.titles.indexOf(rw.title) < 0) state.titles.push(rw.title); if (!state.player.title) state.player.title = rw.title; }
    if (rw.stamp) { if (!state.stamps || typeof state.stamps !== 'object') state.stamps = {}; if (!state.stamps[rw.stamp]) state.stamps[rw.stamp] = Date.now(); }
    state.quests[id] = { status: 'done', progress: (rec(state, id) || {}).progress || 0 };
    if (state.story.indexOf(id) < 0) state.story.push(id);
    return { ok: true, reward: { exp: rw.exp || 0, gold: rw.gold || 0, item: item, item_n: item ? (rw.item_n || 1) : 0, light: rw.light || null, title: rw.title || null, stamp: rw.stamp || null }, levels: levels };
  }

  /** 頭目被淨化：自動完成相關 boss 委託。回傳完成結果陣列 */
  function onBossDefeated(state, quests, monsterId, data) {
    state.bosses[monsterId] = true;
    return autoComplete(state, quests, data, function (q) { return (q.kind === 'boss') && bossTarget(q) === monsterId; });
  }

  function onChestOpened(state, quests, chestId, data) {
    state.chests[chestId] = true;
    return autoComplete(state, quests, data, function (q) { return q.kind === 'chest' && chestTarget(q) === chestId; });
  }

  function autoComplete(state, quests, data, match) {
    var out = [];
    Object.keys(quests).forEach(function (id) {
      if (match(quests[id]) && status(state, quests, id) === 'active') {
        var r = complete(state, quests, id, data);
        if (r.ok) { r.id = id; out.push(r); }
      }
    });
    return out;
  }

  /**
   * 勇者大冒險II 第三批：某個委託完成後，接著「自動開始」的委託（requires 都完成、還沒接）：
   * auto（阿咕的委託：播開場對話後接下）或 auto_accept（直接接下，例如頭目）。回傳 [{id, silent}]
   */
  function autoNext(state, quests, doneId) {
    var out = [];
    Object.keys(quests).forEach(function (id) {
      var q = quests[id];
      if (!(q.auto || q.auto_accept) || (q.requires || []).indexOf(doneId) < 0) return;
      if (status(state, quests, id) === 'available') out.push({ id: id, silent: !!q.auto_accept && !q.auto });
    });
    return out;
  }

  /**
   * 勇者大冒險II 第三批（GDD 4.4）：委託素材（monsters.js drops[].quest）只在那個委託進行中、還沒收集夠的時候掉
   * （strap_spring 只在 Q4_TUT_2、clue_piece 只在 Q4_T02_3）。回傳掉落表過濾過的怪物複本（不改原資料）
   */
  function questDrops(state, quests, mon, ctx) {
    var drops = openDrops(state, quests, mon, ctx).map(function (d) { return isLuck(d) && missCount(state, d) >= DROP_PITY ? Object.assign({}, d, { rate: 1 }) : d; });
    return Object.assign({}, mon, { drops: drops });
  }
  /**
   * v0.7.17 委託道具保底：同一樣東西連續 DROP_PITY 場打贏都沒掉，下一場一定掉。
   * 場數記在那個委託的紀錄 state.quests[id].miss＝{ 道具: 連續幾場沒掉 }，掉了就清掉；沒有這一欄（舊存檔）＝0 場。
   */
  var DROP_PITY = 2;
  function dropItem(d) { return String(d.item).replace(/^item_/, ''); }
  function isLuck(d) { return !!d.quest && d.rate !== undefined && Number(d.rate) < 1; }
  function missCount(state, d) { var m = (rec(state, d.quest) || {}).miss; return (m && Number(m[dropItem(d)])) || 0; }
  /** 打贏一場、把道具放進背包「之前」叫一次：更新連續沒掉的場數，回傳勝利畫面要補的說明（沒掉的才有；quests[].drop_miss 有寫就用它） */
  function noteDrops(state, quests, mons, got, ctx, items) {
    var seen = {}, lines = [];
    (mons || []).forEach(function (mon) {
      openDrops(state, quests, mon, ctx).filter(isLuck).forEach(function (d) {
        var item = dropItem(d), r = rec(state, d.quest), key = d.quest + '|' + item;
        if (seen[key]) return;
        seen[key] = true;
        var n = missCount(state, d) + 1, miss = Object.assign({}, r.miss);
        delete miss[item];
        if ((got || []).indexOf(item) < 0) {
          miss[item] = n;
          var name = ((items || {})[item] || {}).name, text = (quests[d.quest] || {}).drop_miss || (name ? '這次沒有掉' + name + '，再找一隻試試。' : '');
          if (text && lines.indexOf(text) < 0) lines.push(text);
        }
        if (Object.keys(miss).length) r.miss = miss; else delete r.miss;
      });
    });
    return lines;
  }
  /** 這隻怪物現在會掉的東西（委託道具照進行中、地圖、條件、還缺不缺過濾） */
  function openDrops(state, quests, mon, ctx) {
    return ((mon && mon.drops) || []).filter(function (d) {
      // 整合2 通用寫法（第 7 章圖畫卡等）：drops[].maps＝只在這些地圖掉（不知道在哪張圖時不掉）；drops[].cond＝Puzzle 條件成立才掉
      if (Array.isArray(d.maps) && d.maps.length && !(ctx && ctx.map && d.maps.indexOf(ctx.map) >= 0)) return false;
      if (d.cond && !(Puzzle && Puzzle.cond(state, quests, d.cond))) return false;
      if (!d.quest) return true;
      if (status(state, quests, d.quest) !== 'active') return false;
      var item = String(d.item).replace(/^item_/, '');
      if (d.need > 0 && Character.count(state, item) >= d.need) return false;   // 整合2：drops[].need（還沒收集夠才掉）
      var h = (quests[d.quest] || {}).hunt;
      return !(h && String(h.item).replace(/^item_/, '') === d.item && Character.count(state, d.item) >= h.n);
    });
  }

  /** 完成後的「下一步」：log_next_rules＝[{ when, text }] 第一個成立的，沒有就用 log_next */
  function logNext(state, quests, id) {
    var q = quests[id] || {};
    var hit = (q.log_next_rules || []).filter(function (r) { return Puzzle && Puzzle.cond(state, quests, r.when); })[0];
    return (hit && hit.text) || q.log_next || '';
  }

  /** v0.7.17 接委託的開場白：dialog_start_rules＝[{ when, dialog, go }] 第一個成立的（go＝接下後直接往下做），沒有就用 dialog_start */
  function startRule(state, quests, id) {
    var q = quests[id] || {};
    return (q.dialog_start_rules || []).filter(function (r) { return Puzzle && Puzzle.cond(state, quests, r.when); })[0] || { dialog: q.dialog_start };
  }

  /** 手帳用：進行中與已完成 */
  function journal(state, quests, data) {
    var active = [], done = [];
    Object.keys(quests).forEach(function (id) {
      var s = status(state, quests, id);
      var q = quests[id];
      var ready = s === 'active' && canComplete(state, quests, id, data);   // v0.7.17：可以回報了，目標就換成「回去交給誰」（goal_ready，和偵探筆記一樣）
      if (s === 'active') active.push({ id: id, title: q.title || id, map: q.map, kind: q.kind || 'help', goal: (ready && q.goal_ready) || q.goal || '', next: logNext(state, quests, id), objective: progress(state, quests, id, data).text, ready: ready, side: q.line ? q.line === 'side' : /SIDE|_S\d/.test(id) });
      else if (s === 'done') done.push({ id: id, title: q.title || id, map: q.map, next: logNext(state, quests, id) });
    });
    return { active: active, done: done };
  }

  /**
   * v0.9.6（47 號 B02）旅店、商店老闆也有委託時怎麼辦：可以回報就先回報（'quest'）；有新委託或委託還在進行中 → 讓孩子選（'ask'）；
   * 沒有委託 → 照常營業（'service'）；不是旅店、商店的人 → 委託（'quest'）
   */
  function serviceChoice(role, f, canCompleteNow) {
    if (!f) return 'service';
    if (role !== 'inn' && role !== 'shop') return 'quest';
    if (f.status === 'active' && canCompleteNow) return 'quest';
    return 'ask';
  }

  /**
   * v0.7 第 2 章：拿到某個道具時順便立旗標／數值變數（委託步驟條件用 flag、var 寫，例 M2 的 vars.C02_CLAY、flags.IT_C02_TRIM_KNIFE）。
   * rules＝{ 道具id: { flag:'X' } 或 { var_count:'X' }（變數＝背包裡的數量，只增不減） }。沒有規則回傳 null
   */
  function itemGot(state, itemId, rules) {
    var r = rules && rules[itemId];
    if (!r || !state) return null;
    if (r.flag) { if (!state.flags || typeof state.flags !== 'object') state.flags = {}; state.flags[r.flag] = 1; }
    if (r.var_count) {
      if (!state.vars || typeof state.vars !== 'object') state.vars = {};
      var n = Character.count(state, itemId);
      if (!(Number(state.vars[r.var_count]) >= n)) state.vars[r.var_count] = n;
    }
    return r;
  }

  var QuestLog = { HAND_IN: HAND_IN, cleanHandedIn: cleanHandedIn, startRule: startRule, helpReady: helpReady, onMonsterDefeated: onMonsterDefeated, huntKill: huntKill, itemGot: itemGot, questDrops: questDrops, noteDrops: noteDrops, autoNext: autoNext, serviceChoice: serviceChoice, status: status, forNpc: forNpc, accept: accept, recordHelp: recordHelp, progress: progress, canComplete: canComplete, complete: complete, onBossDefeated: onBossDefeated, onChestOpened: onChestOpened, journal: journal, logNext: logNext, bossTarget: bossTarget, chestTarget: chestTarget, helpCount: helpCount, helpSubject: helpSubject, firstLocked: firstLocked };
  if (typeof window !== 'undefined') { window.JQ = window.JQ || {}; window.JQ.QuestLog = QuestLog; }
  if (typeof module !== 'undefined') module.exports = QuestLog;
})();
