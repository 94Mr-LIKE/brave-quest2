/* 章節開放條件、跨章過場與讀檔。地圖資料等到玩家要進入時才載入。 */
(function () {
  'use strict';
  var win = typeof window !== 'undefined' ? window : {};
  var J = win.JQ = win.JQ || {};
  var POLICY = { 2: 'testmode', 3: 'testmode', 4: 'testmode' };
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
  } };
  // 各章對話旗標的命名（D_C02_…、D_BOSS_C02_…）：讀檔清理對話紀錄時，第 2 章以後的一律保留，不必等那一章的資料載入
  var CH_DLG = /^_dlg:D_(?:BOSS_)?C(\d\d)_/;
  var previewKey = 'bq4_preview';

  function storage(env) { return env && 'storage' in env ? env.storage : win.localStorage; }
  /**
   * 第 3 章起每章各自一個開關（本機儲存鍵＝previewKey＋「_ch」＋章號，值 'on'；例：第 3 章）：還沒公開的章，除了第 2 章那道試玩開關，還要這一章自己的開關也開著才算開放。
   * 只開第 2 章開關的裝置（線上 v0.7.0 的狀態）看不到、也不會下載第 3 章以後的檔案。這一輪沒有介面：測試直接寫儲存，或 ?debug=1 的 JQ.Game.debug.chapterSwitch(n, true/false)。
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
  function isOpen(n, env) {
    if (POLICY[n] === 'public') return true;
    if (!baseOpen(n, env)) return false;
    // 第 n 章要第 3 章到第 n 章的開關全部開著（第 4 章＝第 2 章開關＋第 3 章＋第 4 章）：中間那一章關著，後面的章也不開
    for (var k = 3; k <= n; k++) if (POLICY[k] !== 'public' && !switchOn(k, env)) return false;
    return true;
  }
  function baseOpen(n, env) {
    var policy = POLICY[n];
    if (policy === 'public') return true;
    if (policy === 'local') return /^(127\.0\.0\.1|localhost)$/.test(env && 'host' in env ? env.host : win.location && win.location.hostname);
    if (policy !== 'testmode') return false;
    var on = env && 'testmode' in env ? env.testmode : J.TestMode && J.TestMode.on();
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
      G._chWatchingMode = true;
    }
  }

  function load(G, n) {
    // 玩家也可能在進入遊戲以後才解鎖。
    if (n === 2) G.registerCh02();
    else if (n >= 3 && CH[n] && CH[n].scripts && G.registerChapter) G.registerChapter(n, CH[n].scripts);
    return J.Content.ensureChapter(n);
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

  function prepareWorld(G, isNew) {
    var st = G.state, resume = st.chapter >= 2 ? null : resumePlace(st);
    var n = resume ? resume.chapter : st.chapter;
    if (!(n >= 2)) return;
    if (!isOpen(n)) {
      if (!resume) park(G, n, '還在準備中');
      return;
    }
    if (J.Content.isLoaded(n)) {
      if (resume) {
        st.chapter = n;
        st.location = resume.location;
        st.lastInn = resume.lastInn;
        delete st.flags._chResume;
      }
      return;
    }
    if (G._chPreload && G._chPreload.state === st) return G._chPreload.promise;
    var pending = { state: st };
    G._chPreload = pending;
    pending.promise = load(G, n).then(function (r) {
      if (G._chPreload === pending) G._chPreload = null;
      if (G.state !== st) return;
      if (!r.ok) {
        park(G, n, '資料還沒準備好');
        return G.startWorld(isNew, st);   // 這一次進安全點，下次讀檔再試。
      }
      return G.startWorld(isNew);
    });
    return pending.promise;
  }

  /** 選站選單多一站：這張圖所在的章是 CH[n].station.on、第 n 章開著、入口委託完成 */
  function addStation(G, map, list) {
    Object.keys(CH).forEach(function (k) {
      var n = Number(k), s = CH[n].station;
      if (s && (map.chapter || 1) === s.on && isOpen(n) && fromDone(G, n)) list.push({ name: s.name, chapter: n });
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
    // 往下一章：和一般選站同一套條件（那一章開著、入口委託完成）。只開到這一章時不多站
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
  J.Chapters = { POLICY: POLICY, CH: CH, isOpen: isOpen, isPreview: isPreview, previewSave: previewSave, counterParse: counterParse, chapterDialogFlag: chapterDialogFlag, lock: lock,
    switchKey: switchKey, switchOn: switchOn, setSwitch: setSwitch, boot: boot, prepareWorld: prepareWorld, addStation: addStation, offer: offer, offerChapter: offerChapter, backMenu: backMenu, enter: enter, finish: finish };
  if (typeof module !== 'undefined') module.exports = J.Chapters;
})();
