/* 章節開放條件、跨章過場與讀檔。地圖資料等到玩家要進入時才載入。 */
(function () {
  'use strict';
  var win = typeof window !== 'undefined' ? window : {};
  var J = win.JQ = win.JQ || {};
  var POLICY = { 2: 'testmode', 3: 'testmode', 4: 'testmode' };
  var CH = { 2: {
    arrive: 'D_C02_ARRIVE', start: { map: 'NI1', x: 11, y: 18 },
    finalQuest: 'Q4_C02_M5', card: 'D_C02_CARD_NEXT', from: { quest: 'Q4_C01_M6' }, next: 3,
    soon: 'D_C02_CH3_SOON', mrtLocked: 'D_C02_MRT_LOCKED', innRest: { N01: 'D_C02_BQINN_REST' }   // 對話表有這幾句才用，沒有就照舊
  } };
  // 各章對話旗標的命名（D_C02_…、D_BOSS_C02_…）：讀檔清理對話紀錄時，第 2 章以後的一律保留，不必等那一章的資料載入
  var CH_DLG = /^_dlg:D_(?:BOSS_)?C(\d\d)_/;
  var previewKey = 'bq4_preview';

  function storage(env) { return env && 'storage' in env ? env.storage : win.localStorage; }
  function isOpen(n, env) {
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
    return J.Content.ensureChapter(n);
  }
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

  function addStation(G, map, list) {
    if ((map.chapter || 1) === 1 && isOpen(2) && J.QuestLog.status(G.state, G.data.quests, CH[2].from.quest) === 'done') {
      list.push({ name: '菁桐（平溪線）', chapter: 2 });
    }
  }
  function offer(G) {
    if (isOpen(2)) return J.UI.confirm('要出發去菁桐嗎？（第 2 章試玩版）', '好', '先不要')
      .then(function (yes) { if (yes) return G.enterChapter(2); });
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
    return G.say(ch.card, []).then(function () {
      G.flags()[key] = true;
      G.save();
      if (isOpen(ch.next) && CH[ch.next]) return;
      if (ch.soon && G.data.dialogs && G.data.dialogs[ch.soon]) return G.say(ch.soon, []);
      J.UI.toast('第 ' + ch.next + ' 章還在製作中，可以繼續在新北練習、解委託。', 6000);
    });
  }
  J.Chapters = { POLICY: POLICY, CH: CH, isOpen: isOpen, isPreview: isPreview, previewSave: previewSave, counterParse: counterParse, chapterDialogFlag: chapterDialogFlag, lock: lock,
    boot: boot, prepareWorld: prepareWorld, addStation: addStation, offer: offer, enter: enter, finish: finish };
  if (typeof module !== 'undefined') module.exports = J.Chapters;
})();
