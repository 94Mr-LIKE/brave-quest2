/* 章節開放條件、跨章過場與讀檔。地圖資料等到玩家要進入時才載入。 */
(function () {
  'use strict';
  var win = typeof window !== 'undefined' ? window : {};
  var J = win.JQ = win.JQ || {};
  var POLICY = { 2: 'testmode', 3: 'testmode', 4: 'testmode', 5: 'testmode', 6: 'testmode', 7: 'testmode', 8: 'testmode', 9: 'testmode' };
  var CH = { 2: {
    arrive: 'D_C02_ARRIVE', start: { map: 'NI1', x: 11, y: 18 },
    // 到站過場（老闆 2026-12-16 選定）：第一次到站的對話就播老街曲 c02_jingtong（從 0 秒），落在 NI1 時是同一首，接著播不重來
    arriveBgm: 'c02_jingtong',
    finalQuest: 'Q4_C02_M5', card: 'D_C02_CARD_NEXT', from: { quest: 'Q4_C01_M6' }, next: 3,
    soon: 'D_C02_CH3_SOON', mrtLocked: 'D_C02_MRT_LOCKED', innRest: { N01: 'D_C02_BQINN_REST' },   // 對話表有這幾句才用，沒有就照舊
    station: { name: '菁桐（平溪線）', on: 1 }, ask: '要出發去菁桐嗎？（第 2 章試玩版）', stay: '新北'
  }, 3: {
    // 第 3 章基隆（色塊版）：資料檔等玩家要進去時才由 game.js registerChapter 登記、JQ.Content 載入（一般玩家不會請求）
    scripts: ['data/maps_ch03_draft.js', 'data/content_ch03_draft.js', 'data/battle_ch03_draft.js'],
    arrive: 'D_C03_ARRIVE', start: { map: 'K01', x: 12, y: 33 },
    finalQuest: 'Q4_C03_M6', card: null, from: { quest: 'Q4_C02_M5' }, next: 4,   // 預告卡 D_C03_CARD_NEXT 由 M6 的 after 播，這裡不重播
    // 怎麼進來：第 2 章 M5 打完後問一次要不要出發；之後第 2 章各車站（站務員、車站出口）的選站多一站「基隆」
    station: { name: '基隆（第 3 章）', on: 2 }, ask: '要搭火車去基隆嗎？（第 3 章試玩版）', stay: '基隆',
    // 怎麼回去：K01 基隆車站站務員（劇本 NPC 表：坐火車回第 2 章）
    backNpc: 'c03_station_staff', back: [{ name: '菁桐（回第 2 章）', chapter: 2 }, { name: '台北（回第 1 章）', chapter: 1 }]
  }, 4: {
    // 第 4 章宜蘭（色塊版）：和第 3 章同一套（第 2 章試玩開關＋第 3 章開關＋第 4 章開關都開才開放；進去才下載）
    scripts: ['data/maps_ch04_draft.js', 'data/content_ch04_draft.js', 'data/battle_ch04_draft.js'],
    arrive: 'D_C04_ARRIVE', start: { map: 'Y01', x: 12, y: 14 },
    finalQuest: 'Q4_C04_M6', card: null, from: { quest: 'Q4_C03_M6' }, next: 5,   // 預告卡 D_C04_CARD_NEXT 由 M6 的 after 播，這裡不重播
    // 怎麼進來：第 3 章 M6 打完後問一次要不要出發；之後在基隆車站站務員（第 3 章的回程選單）多一站「宜蘭」
    station: { name: '宜蘭（第 4 章）', on: 3 }, ask: '要搭火車去宜蘭嗎？（第 4 章試玩版）', stay: '宜蘭',
    // 怎麼回去：Y01 宜蘭車站站務員（劇本：要回基隆，在這裡坐火車）；他原本的「坐區間車到頭城」選項併進同一個選單
    backNpc: 'c04_station_staff', back: [{ name: '基隆（回第 3 章）', chapter: 3 }, { name: '菁桐（回第 2 章）', chapter: 2 }, { name: '台北（回第 1 章）', chapter: 1 }]
  }, 5: {
    // 第 5 章花蓮（色塊版）：和第 3、4 章同一套（第 2 章試玩開關＋第 3、4、5 章開關都開才開放；進去才下載）
    scripts: ['data/maps_ch05_draft.js', 'data/content_ch05_draft.js', 'data/battle_ch05_draft.js'],
    arrive: 'D_C05_ARRIVE', start: { map: 'H01', x: 12, y: 14 },
    finalQuest: 'Q4_C05_M6', card: null, from: { quest: 'Q4_C04_M6' }, next: 6,   // 預告卡 D_C05_CARD_NEXT 由 M6 的 after 播，這裡不重播
    // 怎麼進來：第 4 章 M6 打完後問一次要不要出發；之後在宜蘭車站站務員（第 4 章的回程選單）多一站「花蓮」
    station: { name: '花蓮（第 5 章）', on: 4 }, ask: '要搭火車去花蓮嗎？（第 5 章試玩版）', stay: '花蓮',
    // 怎麼回去：H01 花蓮車站站務員
    backNpc: 'c05_station_staff', back: [{ name: '宜蘭（回第 4 章）', chapter: 4 }, { name: '基隆（回第 3 章）', chapter: 3 }, { name: '菁桐（回第 2 章）', chapter: 2 }, { name: '台北（回第 1 章）', chapter: 1 }]
  }, 6: {
    // 第 6 章台東（色塊版）：和第 3～5 章同一套，只在測試模式開放；進去才下載
    scripts: ['data/maps_ch06_draft.js', 'data/content_ch06_draft.js', 'data/battle_ch06_draft.js'],
    arrive: 'D_C06_ARRIVE', start: { map: 'E02', x: 60, y: 10 },
    finalQuest: 'Q4_C06_M6', card: null, from: { quest: 'Q4_C05_M6' }, next: 7,   // 預告卡 D_C06_CARD_NEXT 由 M6 的 after 播，這裡不重播
    // 怎麼進來：第 5 章 M6 打完後問一次要不要出發；之後在花蓮車站站務員（第 5 章的回程選單）多一站「池上」
    station: { name: '池上（第 6 章）', on: 5 }, ask: '要搭火車去台東的池上嗎？（第 6 章試玩版）', stay: '台東',
    // 怎麼回去：E02 池上車站站務員
    backNpc: 'c06_station_staff', back: [{ name: '花蓮（回第 5 章）', chapter: 5 }, { name: '宜蘭（回第 4 章）', chapter: 4 }, { name: '基隆（回第 3 章）', chapter: 3 }, { name: '菁桐（回第 2 章）', chapter: 2 }, { name: '台北（回第 1 章）', chapter: 1 }]
  }, 7: {
    // 第 7 章屏東（色塊版）：和第 3～6 章同一套，只在測試模式開放；進去才下載
    scripts: ['data/maps_ch07_draft.js', 'data/content_ch07_draft.js', 'data/battle_ch07_draft.js'],
    arrive: 'D_C07_ARRIVE', start: { map: 'P01', x: 12, y: 14 },
    finalQuest: 'Q4_C07_M6', card: null, from: { quest: 'Q4_C06_M6' }, next: 8,   // 預告卡由 M6 的 after 播，這裡不重播
    // 怎麼進來：第 6 章 M6 打完後問一次要不要搭南迴線；之後在池上車站站務員（第 6 章的回程選單）多一站「屏東」
    station: { name: '屏東（第 7 章）', on: 6 }, ask: '要搭火車去屏東嗎？（第 7 章試玩版）', stay: '屏東',
    // 怎麼回去：P01 屏東車站站務員
    backNpc: 'c07_station_staff', back: [{ name: '池上（回第 6 章）', chapter: 6 }, { name: '花蓮（回第 5 章）', chapter: 5 }, { name: '宜蘭（回第 4 章）', chapter: 4 }, { name: '基隆（回第 3 章）', chapter: 3 }, { name: '菁桐（回第 2 章）', chapter: 2 }, { name: '台北（回第 1 章）', chapter: 1 }]
  }, 8: {
    // 第 8 章高雄（色塊版）：和第 3～7 章同一套，只在測試模式開放；進去才下載
    scripts: ['data/maps_ch08_draft.js', 'data/content_ch08_draft.js', 'data/battle_ch08_draft.js'],
    arrive: 'D_C08_ARRIVE', start: { map: 'G01', x: 12, y: 14 },
    finalQuest: 'Q4_C08_M6', card: null, from: { quest: 'Q4_C07_M6' }, next: 9,   // 預告卡由 M6 的 after 播，這裡不重播
    // 怎麼進來：第 7 章 M6 打完後問一次要不要搭火車；之後在屏東車站站務員（第 7 章的回程選單）多一站「高雄」
    station: { name: '高雄（第 8 章）', on: 7 }, ask: '要搭火車去高雄嗎？（第 8 章試玩版）', stay: '高雄',
    // 怎麼回去：G01 高雄車站站務員
    backNpc: 'c08_station_staff', back: [{ name: '屏東（回第 7 章）', chapter: 7 }, { name: '池上（回第 6 章）', chapter: 6 }, { name: '花蓮（回第 5 章）', chapter: 5 }, { name: '宜蘭（回第 4 章）', chapter: 4 }, { name: '基隆（回第 3 章）', chapter: 3 }, { name: '菁桐（回第 2 章）', chapter: 2 }, { name: '台北（回第 1 章）', chapter: 1 }]
  }, 9: {
    // 第 9 章台南（色塊版）：和第 3～8 章同一套，只在測試模式開放；進去才下載。這一期最後一章，第 10 章還沒做
    scripts: ['data/maps_ch09_draft.js', 'data/content_ch09_draft.js', 'data/battle_ch09_draft.js'],
    arrive: 'D_C09_ARRIVE', start: { map: 'A01', x: 12, y: 14 },
    finalQuest: 'Q4_C09_M6', card: null, from: { quest: 'Q4_C08_M6' }, next: 10,   // 預告卡由 M6 的 after 播，這裡不重播
    // 怎麼進來：第 8 章 M6 打完後問一次要不要搭火車；之後在高雄車站站務員（第 8 章的回程選單）多一站「台南」
    station: { name: '台南（第 9 章）', on: 8 }, ask: '要搭火車去台南嗎？（第 9 章試玩版）', stay: '台南',
    // 怎麼回去：A01 臺南車站站務員
    backNpc: 'c09_station_staff', back: [{ name: '高雄（回第 8 章）', chapter: 8 }, { name: '屏東（回第 7 章）', chapter: 7 }, { name: '池上（回第 6 章）', chapter: 6 }, { name: '花蓮（回第 5 章）', chapter: 5 }, { name: '宜蘭（回第 4 章）', chapter: 4 }, { name: '基隆（回第 3 章）', chapter: 3 }, { name: '菁桐（回第 2 章）', chapter: 2 }, { name: '台北（回第 1 章）', chapter: 1 }]
  } };
  // 各章對話旗標的命名（D_C02_…、D_BOSS_C02_…）：讀檔清理對話紀錄時，第 2 章以後的一律保留，不必等那一章的資料載入
  var CH_DLG = /^_dlg:D_(?:BOSS_)?C(\d\d)_/;
  var previewKey = 'bq4_preview';

  function storage(env) { return env && 'storage' in env ? env.storage : win.localStorage; }
  /**
   * 一般模式沿用原有試玩開關。第 3 章起每章各一個（previewKey＋「_ch」＋章號，值 'on'）。
   * 測試模式由 isOpen 直接放行。switchOn 仍只讀實際設定，供舊存檔和 debug.chapterSwitch 使用。
   */
  function switchKey(n) { return n >= 3 ? previewKey + '_ch' + n : null; }
  function switchOn(n, env) {
    var k = switchKey(n);
    if (!k) return true;
    try { return storage(env).getItem(k) === 'on'; } catch (e) { return false; }   // 裝置封鎖儲存：這一章維持關著
  }
  function setSwitch(n, on, env) {
    var k = switchKey(n);
    if (!k) return false;
    try { if (on) storage(env).setItem(k, 'on'); else storage(env).removeItem(k); } catch (e) { return false; }
    return switchOn(n, env);
  }
  /**
   * 舊版「試玩第 n 章」開關（第 3 章起），供 trialStart 和除錯使用。
   * 開第 n 章時第 3 章到第 n 章一起開；關第 n 章時第 n 章以後一起關。不動第 2 章那道開關（previewKey）。回傳各章現在開著沒有。
   */
  function setPreview(n, on, env) {
    var max = 3;
    Object.keys(POLICY).forEach(function (k) { if (switchKey(Number(k))) max = Math.max(max, Number(k)); });
    for (var k = 3; k <= max; k++) {
      if (POLICY[k] === 'public') continue;
      if (on && k <= n) setSwitch(k, true, env);
      if (!on && k >= n) setSwitch(k, false, env);
    }
    var res = {};
    for (k = 3; k <= max; k++) res[k] = switchOn(k, env);
    return res;
  }
  /** 測試模式關掉：第 3 章起的開關全部關掉（回到和一般玩家一樣）；第 2 章那道開關（previewKey）照舊不動（線上 v0.7.0 的行為） */
  function previewOff(env) { return setPreview(3, false, env); }

  /**
   * 「從第 3 章開頭開始試玩」的存檔：第 2 章打完（M5 回報過）、人在菁桐 NI1、第 2 章末轉職。
   * 數值照《第3章_數值稽核》開頭「一般孩子主線」：見習 Lv12 → 轉職初級 Lv1（劍士）、鐵道大扳手 +5、列車長外套 +4、498 金、大藥草 2 個。
   * base＝目前的存檔（留名字、性別、家長設定）；data＝G.data（第 2 章資料要已載入，委託才找得到）。回傳新的存檔物件（不動 base）。
   */
  var TRIAL_START = { 3: { novice: 12, totalExp: 2600, job: 'swordsman', coins: 498, weapon: 'c02_wrench', armor: 'c02_coat', items: { c02_herb: 2 },
    bosses: ['dudu', 'b01_appraiser', 'b01_bengbeng', 'c02_mb_blower', 'b02_lanternmaster', 'b02_piaopiao'] } };
  function trialState(n, base, data, now) {
    var P = TRIAL_START[n], S = J.State, Ch = J.Character;
    if (!P || !S || !Ch || !data || !data.quests || !data.maps) return null;
    var p0 = (base && base.player) || {};
    var st = S.createNewState(p0.name || '勇者', p0.gender, now);
    if (base && base.settings && typeof base.settings === 'object') st.settings = JSON.parse(JSON.stringify(base.settings));
    var prev = CH[n].from.quest, ch = Number(/^Q4_C(\d\d)_/.exec(prev)[1]);
    // 前面各章的委託全部完成（和真的玩到那裡一樣記進 story、稱號、印章；經驗金幣不另外加，數值照上面那組）
    Object.keys(data.quests).sort().forEach(function (id) {
      var m = /^Q4_C(\d\d)_/.exec(id);
      if (!m || Number(m[1]) > ch) return;
      var rw = data.quests[id].reward || {};
      st.quests[id] = { status: 'done', progress: 0 };
      if (st.story.indexOf(id) < 0) st.story.push(id);
      if (rw.title && st.titles.indexOf(rw.title) < 0) { st.titles.push(rw.title); if (!st.player.title) st.player.title = rw.title; }
      if (rw.stamp && !st.stamps[rw.stamp]) st.stamps[rw.stamp] = now || 0;
    });
    if (!st.quests[prev]) return null;   // 上一章的資料沒載入：不做半套的存檔
    P.bosses.forEach(function (id) { st.bosses[id] = true; st.bestiary[id] = { seen: 1, defeated: 1 }; });
    Object.keys(data.maps).forEach(function (id) { if ((data.maps[id].chapter || 1) <= ch) st.visited[id] = true; });
    var pl = st.player;
    pl.level = P.novice; pl.exp = 0; pl.totalExp = P.totalExp; pl.coins = P.coins;
    pl.jobs = { novice: { lv: P.novice, exp: 0 } };
    st.inventory = Object.assign({}, P.items);
    st.inventory[P.weapon] = 1; st.inventory[P.armor] = 1;
    st.equipment = { weapon: P.weapon, armor: P.armor };
    st.trial[P.job] = { lastFailDate: '', tries: 1, lastQ: [], inProgress: null, passedAt: now || 1 };
    var r = Ch.changeJob(st, P.job, data);
    if (!r || !r.ok) return null;
    st.equipment = { weapon: P.weapon, armor: P.armor };   // 大家都能用的那兩件，轉職後照樣穿著
    pl.hp = -1; pl.mp = -1;
    Ch.clampVitals(st, data);   // -1＝補滿
    var start = CH[ch].start;
    st.chapter = ch;
    st.location = { map: start.map, x: start.x, y: start.y };
    st.lastInn = { map: start.map, x: start.x, y: start.y };
    st.mapDims = J.MapInfo ? J.MapInfo.currentDims(data.maps) : {};
    st.flags['_chIn' + ch] = true;
    st.flags['_chEnd' + ch] = true;
    return st;
  }
  /**
   * 設定 → 測試模式「從第 n 章開頭開始試玩」：開好開關 → 載入上一章資料 → 換成 trialState 的存檔並存檔 → 進世界（上一章終點）→ 坐火車進第 n 章（和第 2 章結尾按「好」同一條路）。
   * 呼叫前要先問過玩家（會蓋掉存檔）。回傳 Promise<boolean>
   */
  function trialStart(G, n) {
    if (!TRIAL_START[n] || !(J.TestMode && J.TestMode.on())) return Promise.resolve(false);
    setPreview(n, true);
    var prev = n - 1;
    return (prev >= 2 ? load(G, prev) : Promise.resolve({ ok: true })).then(function (r) {
      if (!(r && r.ok)) return false;
      var st = trialState(n, G.state, G.data, Date.now());
      if (!st) return false;
      G.state = st;
      G.save(true);
      var ready0 = G.mapReadyCount || 0;
      G.startWorld(false);
      return new Promise(function (resolve) {
        var tries = 0;
        (function wait() {
          var sc = G.mapScene;
          if (!((G.mapReadyCount || 0) > ready0 && sc && sc.mapId === st.location.map && !G.mapChanging)) {
            if (tries++ < 300) { setTimeout(wait, 100); return; }
            resolve(false); return;
          }
          setTimeout(function () { resolve(G.enterChapter(n)); }, 300);
        })();
      });
    });
  }
  function testing(env) { return env && 'testmode' in env ? env.testmode : J.TestMode && J.TestMode.on(); }
  function isOpen(n, env) {
    if (POLICY[n] === 'public') return true;
    var on = POLICY[n] === 'testmode' && testing(env);
    if (!baseOpen(n, env, on)) return false;
    // 保留原本第 2 章的裝置記錄。測試時略過後續開關，不寫入各章的試玩設定。
    if (on) return true;
    // 第 n 章要第 3 章到第 n 章的開關全部開著（第 4 章＝第 2 章開關＋第 3 章＋第 4 章）：中間那一章關著，後面的章也不開
    for (var k = 3; k <= n; k++) if (POLICY[k] !== 'public' && !switchOn(k, env)) return false;
    return true;
  }
  function baseOpen(n, env, on) {
    var policy = POLICY[n];
    if (policy === 'public') return true;
    if (policy === 'local') return /^(127\.0\.0\.1|localhost)$/.test(env && 'host' in env ? env.host : win.location && win.location.hostname);
    if (policy !== 'testmode') return false;
    try {
      if (on) storage(env).setItem(previewKey, 'on');
      else return storage(env).getItem(previewKey) === 'on';
    } catch (e) { /* 裝置封鎖儲存時，這次仍可用目前的測試模式進入。 */ }
    return !!on;
  }
  function lock(env) {
    try { storage(env).removeItem(previewKey); } catch (e) { /* 裝置可能封鎖儲存。 */ }
    Object.keys(POLICY).forEach(function (k) { if (switchKey(Number(k))) setSwitch(Number(k), false, env); });
  }
  function isPreview(state) { return !!state && state.chapter >= 2 && POLICY[state.chapter] !== 'public'; }
  /** 計數器補報用：這份存檔進過還沒公開的章節（人在那裡、進過、或被送回台北等著接回）就算試玩存檔 */
  function previewSave(s) {
    if (!s || typeof s !== 'object') return false;
    if (isPreview(s)) return true;
    var fl = s.flags || {}, back = resumePlace(s);
    if (back && POLICY[back.chapter] !== 'public') return true;
    return Object.keys(fl).some(function (k) { var m = /^_chIn(\d+)$/.exec(k); return !!m && !!fl[k] && POLICY[m[1]] !== 'public'; });
  }
  /** 給 Counter.reportSavedTiers 的 parse：和計數器原本的讀法一樣（檢查＋升級），試玩存檔回 null＝不補報 */
  function counterParse(raw) {
    var obj = JSON.parse(raw), Save = J.Save;
    if (Save) { if (Save.validateState(obj)) return null; obj = Save.migrate(obj); }
    return previewSave(obj) ? null : obj;
  }

  function chapterDialogFlag(k) { var m = CH_DLG.exec(k); return !!m && Number(m[1]) >= 2; }
  function boot(G) {
    // 標題讀存檔時就會清理對話紀錄（Puzzle.pruneDialogFlags），那時章節資料還沒載入：存檔裡第 2 章以後的對話旗標先補進清單，才不會被清掉
    var P = J.Puzzle;
    if (P && P.pruneDialogFlags && !P._chKeep) {
      var prune = P.pruneDialogFlags;
      P.pruneDialogFlags = function (fl, list) {
        var keep = list === undefined && P.dialogFlagList ? P.dialogFlagList() : null;   // 只動遊戲本身的清單（WORLD.dialog_flags）
        if (keep && fl && typeof fl === 'object') Object.keys(fl).forEach(function (k) { if (chapterDialogFlag(k) && keep.indexOf(k) < 0) keep.push(k); });
        return prune.apply(this, arguments);
      };
      P._chKeep = true;
    }
    if (isOpen(2)) G.registerCh02();
    // 也涵蓋在設定裡開啟後立刻關閉、還沒走到任何章節入口的玩家。
    var mode = J.TestMode;
    if (mode && mode.enable && !G._chWatchingMode) {
      var enable = mode.enable;
      mode.enable = function () {
        return enable.apply(this, arguments).then(function (ok) {
          if (ok) isOpen(2);
          return ok;
        });
      };
      // 測試模式關掉（「關掉，回到開啟前的存檔」或「關掉，保留現在的位置」）→ 第 3 章起的試玩開關一起關
      if (mode.disable) {
        var disable = mode.disable;
        mode.disable = function () { var r = disable.apply(this, arguments); previewOff(); return r; };
      }
      G._chWatchingMode = true;
    }
  }

  function load(G, n) {
    // 玩家也可能在進入遊戲以後才解鎖。
    if (n === 2) G.registerCh02();
    else if (n >= 3 && CH[n] && CH[n].scripts && G.registerChapter) G.registerChapter(n, CH[n].scripts);
    return J.Content.ensureChapter(n);
  }
  /**
   * v0.7.5 測試模式「前往地圖」清單：把開著、還沒載入的章節全部載入（只在測試模式開著時呼叫，一般玩家不會下載）。
   * 都已載入（或測試模式關著）回傳 null；否則回傳 Promise<[{ok,chapter}]>，一章一章照順序載。
   */
  function loadForTest(G) {
    if (!testing() || !J.Content) return null;
    var todo = Object.keys(CH).map(Number).filter(function (n) { return isOpen(n) && !J.Content.isLoaded(n); });
    if (!todo.length) return null;
    return todo.reduce(function (p, n) {
      return p.then(function (acc) { return load(G, n).then(function (r) { acc.push(r); return acc; }); });
    }, Promise.resolve([]));
  }
  /** 第 n 章的入口條件：上一章指定的委託完成了 */
  function fromDone(G, n) { var f = CH[n] && CH[n].from; return !!f && J.QuestLog.status(G.state, G.data.quests, f.quest) === 'done'; }
  function resumePlace(st) {
    if (!st.flags || typeof st.flags._chResume !== 'string') return null;
    try {
      var place = JSON.parse(st.flags._chResume);
      if (place && Number.isInteger(place.chapter) && place.chapter >= 2) return place;
    } catch (e) { /* 忽略無法讀取的返回位置，仍可在台北遊玩。 */ }
    return null;
  }
  function park(G, n, message) {
    var st = G.state;
    if (st.chapter >= 2) {
      G.flags()._chResume = JSON.stringify({ chapter: st.chapter, location: st.location, lastInn: st.lastInn });
      var start = G.data.maps.TI1.start;
      st.chapter = 1;
      st.location = { map: 'TI1', x: start.x, y: start.y };
      st.lastInn = { map: 'TI1', x: start.x, y: start.y };
    }
    J.UI.toast('第 ' + n + ' 章' + message + '，先回台北。', 5000);
  }

  /**
   * v0.7.17：這份存檔玩過、但資料還沒載入的其他章（第 2 章起，由小到大）。玩過＝進過那一章，或有那一章的委託紀錄。
   * 只載入人在的那一章的話，重新整理後前面章節的筆記、手帳和沒做完的支線會不見。
   */
  function playedBefore(G, n) {
    var st = G.state, flags = st.flags || {}, ids = Object.keys(st.quests || {});
    return Object.keys(CH).map(Number).filter(function (k) {
      if (!(k >= 2) || k === n || !isOpen(k) || J.Content.isLoaded(k)) return false;
      var head = 'Q4_C' + ('0' + k).slice(-2) + '_';
      return !!flags['_chIn' + k] || ids.some(function (id) { return id.indexOf(head) === 0; });
    }).sort(function (a, b) { return a - b; });
  }
  function prepareWorld(G, isNew) {
    var st = G.state, resume = st.chapter >= 2 ? null : resumePlace(st);
    var n = resume ? resume.chapter : st.chapter;
    if (n >= 2 && !isOpen(n)) {
      if (!resume) park(G, n, '還在準備中');
      n = 0;
    }
    if (!(n >= 2)) n = 0;
    if (G._chPreload && G._chPreload.state === st && G._chPreload.n === n) return G._chPreload.promise;
    var old = G._chOldTried === st ? [] : playedBefore(G, n);   // 同一份存檔只試一次，載不到也照樣進遊戲
    if (!old.length && (!n || J.Content.isLoaded(n))) {
      if (n && resume) {
        st.chapter = n;
        st.location = resume.location;
        st.lastInn = resume.lastInn;
        delete st.flags._chResume;
      }
      return;
    }
    var pending = { state: st, n: n };
    G._chPreload = pending;
    G._chOldTried = st;
    // 由小到大一章一章載（課程表是一章疊一章）；只有人在的那一章載不到才要先回台北
    var todo = old.concat(n && !J.Content.isLoaded(n) ? [n] : []).sort(function (a, b) { return a - b; });
    pending.promise = todo.reduce(function (p, k) {
      return p.then(function (ok) {
        return load(G, k).then(function (r) {
          if (!r.ok && k !== n) console.warn('[章節] 第 ' + k + ' 章的資料載入失敗，這一次看不到那一章的筆記和委託：', r);
          return ok && (r.ok || k !== n);
        });
      });
    }, Promise.resolve(true)).then(function (ok) {
      if (G._chPreload !== pending) return;   // 中途換了存檔、或章節開關變了：由後面那一次負責
      G._chPreload = null;
      if (G.state !== st) return;
      if (!ok) {
        park(G, n, '資料還沒準備好');
        return G.startWorld(isNew, st);   // 這一次進安全點，下次讀檔再試。
      }
      return G.startWorld(isNew);
    });
    return pending.promise;
  }

  /** 選站選單多一站：測試模式可以直接搭車，不替玩家完成入口委託。 */
  function addStation(G, map, list) {
    Object.keys(CH).forEach(function (k) {
      var n = Number(k), s = CH[n].station;
      if (s && (map.chapter || 1) === s.on && isOpen(n) && (testing() || fromDone(G, n))) list.push({ name: s.name, chapter: n });
    });
    return list;
  }
  function offerChapter(G, n) {
    if (!isOpen(n)) return;
    // 第 3 章試玩修正：「委託完成」大字幕還在畫面上時先收掉，確認框才出來（以前兩個疊在一起）
    if (J.UI.clearBanners) J.UI.clearBanners();
    return J.UI.confirm(CH[n].ask, '好', '先不要')
      .then(function (yes) {
        if (yes) return G.enterChapter(n);
        if (n >= 3) J.UI.toast('想出發的時候，到車站找站務員，選「' + CH[n].station.name + '」就可以了。', 6000);
      });
  }
  function offer(G) { return offerChapter(G, 2); }
  /**
   * 回上一章的站務員（CH[目前這章].backNpc）：說完平常的話 → 選要回哪一章。處理掉了回傳 Promise，不是回傳 null。
   * 回第 2 章走 enter（接回上次的位置或起點）；回台北到 TI1 起點（和 park 的安全點相同）。
   */
  function backMenu(G, npc, scene) {
    var ch = CH[G.state && G.state.chapter];
    if (!ch || !ch.backNpc || ch.backNpc !== npc.id) return null;
    var list = (ch.back || []).filter(function (b) { return b.chapter === 1 || isOpen(b.chapter); });
    // 往下一章和一般選站共用通行條件。
    addStation(G, { chapter: G.state.chapter }, list);
    // 這位站務員原本的章內選項（例：宜蘭站務員 M5 後「坐區間車到頭城」，地圖 events type:talk）一起列出，不會被回程選單蓋掉
    var P = J.Puzzle, evs = P && P.talkEvents && G.data ? P.talkEvents(G.data.maps, G.state, G.data.quests, npc.id) : [];
    (evs || []).forEach(function (e) { list.push({ name: e.menu_label || '出發', event: e }); });
    G.backMenuLog = (G.backMenuLog || []).concat([npc.id]);   // 測試用
    return G.say(G.idleDialog ? G.idleDialog(npc) : npc.dialog, []).then(function () {
      return J.UI.choose('🚉 要坐火車到哪裡？', list.map(function (b, i) { return { value: String(i), text: (b.event ? '⏳ ' : '🚉 ') + b.name }; }).concat([{ value: 'no', text: '先不搭' }]), { cancel: false });
    }).then(function (v) {
      var b = list[Number(v)];
      if (v === null || v === undefined || v === 'no' || !b) return false;
      if (b.event) { G.warp(b.event, scene); return true; }
      if (b.chapter >= 2) return G.enterChapter(b.chapter);
      var start = G.data.maps.TI1.start;
      G.changeMap('TI1', start.x, start.y, 'down');
      return true;
    });
  }
  /** 這張圖屬於第幾章：第 2 章起登記時記在 G.mapChapter（第 2 章的圖沒寫 chapter），其次看地圖的 chapter，沒寫＝第 1 章；圖不在＝0 */
  function mapChapter(G, id) {
    var maps = G.data && G.data.maps, m = maps && id && Object.prototype.hasOwnProperty.call(maps, id) ? maps[id] : null;
    if (!m) return 0;
    if (G.mapChapter && G.mapChapter[id]) return G.mapChapter[id];
    return J.Content && J.Content.chapterOf ? J.Content.chapterOf(m) : (m.chapter >= 1 ? Math.floor(m.chapter) : 1);
  }
  /** 第 n 章的起點（第 1 章＝start_map 的起點）；那張圖不在 → null */
  function startOf(G, n) {
    var s = n >= 2 ? CH[n] && CH[n].start : { map: G.data && G.data.startMap, x: undefined, y: undefined };
    return s && mapChapter(G, s.map) ? { map: s.map, x: s.x, y: s.y } : null;
  }
  /**
   * v0.7.3 A1：打輸要回去的地方，不跨章。人現在所在那一章住過旅店（lastInn 在同一章）→ 那間旅店；
   * lastInn 是 null（換章讀檔時 fixPlaces 清掉）或在別章 → 這一章的起點。不知道人在哪 → null（照舊）
   */
  function homePlace(G) {
    var st = G.state, loc = st && st.location, here = loc ? mapChapter(G, loc.map) : 0;
    if (!here) return null;
    var inn = st.lastInn;
    if (inn && mapChapter(G, inn.map) === here) return inn;
    return startOf(G, here);
  }
  function enter(G, n) {
    var ch = CH[n];
    if (!ch || !isOpen(n)) return Promise.resolve(false);
    if (G._chEntering) return G._chEntering;
    var cover, wasBusy = G.busy;
    G.busy = true;
    G._chEntering = load(G, n).then(function (r) {
      if (!r.ok) { J.UI.toast('那裡的資料還沒準備好，等一下再試試看。', 4000); return false; }
      if (!isOpen(n)) return false;
      var flags = G.flags(), key = '_chIn' + n;
      cover = G.openingCover(G.mapScene);
      if (!flags[key] && ch.arriveBgm) G.bgm(ch.arriveBgm);
      return (flags[key] ? Promise.resolve() : G.say(ch.arrive, [])).then(function () {
        flags[key] = true;
        var resume = resumePlace(G.state), dest = ch.start;
        if (resume && resume.chapter === n) {
          if (G.validDest(resume.location)) dest = resume.location;
          G.state.lastInn = resume.lastInn;
          delete flags._chResume;
        }
        // v0.7.3 A1：還沒住過這一章的旅店（lastInn 是 null 或在別章）→ 打輸回去的地方先記成這一章的起點，不會被送回台北
        var inn = G.state.lastInn;
        if (!inn || mapChapter(G, inn.map) !== n) G.state.lastInn = { map: ch.start.map, x: ch.start.x, y: ch.start.y };
        G.changeMap(dest.map, dest.x, dest.y, 'down');
        return true;
      });
    }).finally(function () {
      if (cover) { cover.destroy(); J.HUD.show(true); }
      G.busy = wasBusy;
      G._chEntering = null;
    });
    return G._chEntering;
  }
  function finish(G, id) {
    var n = G.state.chapter, ch = CH[n], key = '_chEnd' + n;
    if (!ch || ch.finalQuest !== id || G.draftMode || G.flags()[key]) return;
    return (ch.card ? G.say(ch.card, []) : Promise.resolve()).then(function () {
      G.flags()[key] = true;
      G.save();
      // 下一章登記了、開著、入口委託也完成 → 問要不要出發（選「先不要」也能之後從車站去）
      if (CH[ch.next] && isOpen(ch.next) && fromDone(G, ch.next)) return offerChapter(G, ch.next);
      if (ch.soon && G.data.dialogs && G.data.dialogs[ch.soon]) return G.say(ch.soon, []);
      J.UI.toast('第 ' + ch.next + ' 章還在製作中，可以繼續在' + (ch.stay || '這裡') + '練習、解委託。', 6000);
    });
  }
  J.Chapters = { POLICY: POLICY, CH: CH, homePlace: homePlace, mapChapter: mapChapter,isOpen: isOpen, isPreview: isPreview, previewSave: previewSave, counterParse: counterParse, chapterDialogFlag: chapterDialogFlag, lock: lock,
    switchKey: switchKey, switchOn: switchOn, setSwitch: setSwitch, setPreview: setPreview, previewOff: previewOff, TRIAL_START: TRIAL_START, trialState: trialState, trialStart: trialStart, boot: boot, prepareWorld: prepareWorld, loadForTest: loadForTest, addStation: addStation, offer: offer, offerChapter: offerChapter, backMenu: backMenu, enter: enter, finish: finish };
  if (typeof module !== 'undefined') module.exports = J.Chapters;
})();
