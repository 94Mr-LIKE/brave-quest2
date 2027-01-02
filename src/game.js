/*
 * 遊戲流程控制：標題 → 建角／讀檔 → 地圖、對話、委託、寶箱、戰鬥、商店、旅店、轉職、存檔、遊玩時間
 * 規則都在 src/systems/*（可在 node 測試）；這裡只負責把規則接到畫面上。
 */
(function () {
  'use strict';
  var J = window.JQ;
  var SLOT = 'main';

  var C = J.CONFIG;
  // 第 1 章的資料先於 game.js 載入。後面各章會併入同一份 MAPS，先保留原來的地圖。
  var chapterOneMaps = Object.assign({}, window.MAPS);
  var G = {
    nextSteps: { 1: window.NEXT_STEPS_C01_CONTENT || [] },
    state: null, data: null, questions: [], provider: null, phaser: null, mapScene: null, busy: false,
    held: {}, heldOrder: [], tickTimer: 0, lastSave: 0, npcIndex: {}, battleCtx: null,
    joy: { dir: null, force: 0 },
    // 開發者模式（碰撞格子疊圖，會看到寶箱位置）：只在本機開啟（localhost、127.0.0.1、file://）；正式網站帶了參數也不開
    DEBUG: /[?&]debug=1\b/.test(location.search) && (location.protocol === 'file:' || /^(localhost|127\.0\.0\.1|\[::1\]|::1)$/.test(location.hostname)),
    // 測試用：把最大貼圖尺寸調小（例如 ?maxtex=1024），檢查大背景自動切塊
    MAX_TEX_OVERRIDE: (function () { var m = /[?&]maxtex=(\d+)/.exec(location.search); return m ? Math.max(256, Number(m[1])) : 0; })(),
    mapLoadLog: []   // 地圖背景載入時間紀錄（debug.mapLoadLog()）
  };

  // ---------------------------------------------------------------- 啟動
  function counterJobs() { return Object.assign({}, window.JOBS, window.JOBS_LATER); }

  G.boot = function () {
    G.data = J.World.fromWindow(window);
    if (J.Content) J.Content.setData(G.data);   // 第 2 章地基：之後各章資料檔載入時併進 G.data（現在全部一次載入，第 1 章已就緒）
    if (J.Chapters && J.Content) J.Chapters.boot(G);
    var norm = J.Answer.normalizeQuestions(window.QUESTIONS || []);
    G.questions = norm.valid;
    if (norm.invalid.length) console.warn('[題庫] 有 ' + norm.invalid.length + ' 題格式不對，已略過：', norm.invalid.slice(0, 5));
    var warn = J.World.validate(G.data);
    if (warn.length) console.warn('[世界資料] ' + warn.length + ' 則提醒：', warn.slice(0, 10));
    Object.keys(G.data.maps).forEach(function (mid) {
      (G.data.maps[mid].npcs || []).forEach(function (n) { G.npcIndex[n.id] = { npc: n, map: mid }; });
    });
    var storage = null;
    try { storage = window.localStorage; storage.getItem('bq4_save'); } catch (e) { storage = null; }
    if (!storage) {   // 瀏覽器封鎖網站資料時：改用記憶體（關掉就沒了），提醒用存檔碼備份
      var mem = {};
      storage = { getItem: function (k) { return k in mem ? mem[k] : null; }, setItem: function (k, v) { mem[k] = String(v); }, removeItem: function (k) { delete mem[k]; }, _m: mem };
      setTimeout(function () { J.UI.toast('這台裝置無法存檔，請用存檔碼備份進度。', 6000); }, 1500);
    }
    G.provider = new J.SaveProvider.LocalSaveProvider(storage);
    // v1.0.2（老闆「舊玩家也要算進去」）：這台裝置已經有存檔、還沒送過 +1 → 啟動時送一次（非同步，不擋標題畫面；失敗不重送）
    if (J.Counter) setTimeout(function () { try { J.Counter.reportExisting(storage).then(function (r) { G.counterBoot = r; }); } catch (e) { G.counterBoot = 'skipped'; } }, 0);
    if (J.Counter && J.Counter.reportSavedTiers) setTimeout(function () {
      try { J.Counter.reportSavedTiers(storage, counterJobs(), J.Chapters ? { parse: J.Chapters.counterParse } : undefined).then(function (r) { G.tierBoot = r; }); }
      catch (e) { G.tierBoot = 'skipped'; }
    }, 0);
    // 請瀏覽器把本站資料標成「持久保存」，降低存檔被自動清除的機會（不支援或被拒絕都不影響遊戲）
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {}); } catch (e) { /* 忽略 */ }
    J.UI.init();
    J.HUD.init({
      journal: function () { if (!G.blocked()) J.Menus.journal(G); },
      quests: function () { if (!G.blocked()) { if (J.PuzzleUI) G.openNotebook(); else J.Menus.questList(G); } },   // v0.6：任務列表改成偵探筆記
      askAgu: function () { G.askAgu(); },
      bag: function () { if (!G.blocked()) J.Menus.bag(G); },
      settings: function () { if (!G.blocked()) J.Settings.open(G); },
      joystick: function (dir, force) { G.joy = J.Move8.joyNext(G.joy, dir, force); },   // v0.7.0 多記 seq（第幾次拉搖桿；推物一次一格用）
      // 在搖桿上「輕點一下」（沒有拖曳）：當作點了搖桿底下的地圖（例如搖桿蓋住的寶箱）
      mapTap: function (cx, cy) { G.lastMapTap = { x: cx, y: cy }; if (G.mapScene && !G.blocked() && !J.UI.blocksMove()) G.mapScene.tapAtClient(cx, cy); },   // v0.9.5 放大地圖開著也能點
      action: function () { if (G.mapScene && !J.UI.isOpen()) G.mapScene.actionKey(); },
      cancel: function () {
        // B 鍵：有視窗就關掉（同 Esc），沒有就打開背包選單
        if (J.UI.isOpen()) { document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); return; }
        if (!G.blocked() && G.state) J.Menus.bag(G);
      }
    });
    document.title = C.GAME_TITLE;
    G.bindKeys();
    G.showTitle();
  };

  G.blocked = function () { return G.busy || (G.battleCtx && !G.battleCtx.over); };

  G.showTitle = function () {
    J.HUD.show(false);
    // v1.0.1 首頁「已有 N 位冒險者加入」：讀到數字才顯示（3 秒逾時、500、離線都不顯示）
    var counterEl = J.UI.h('p.title-count', { hidden: true, 'aria-live': 'polite' });
    var tiersEl = J.UI.h('p.title-tiers', { hidden: true, 'aria-live': 'polite' });
    if (J.Counter) {
      var stats = J.Counter.fetchStats ? J.Counter.fetchStats() : J.Counter.fetchCount().then(function (count) { return { count: count, tiers: null }; });
      stats.then(function (st) {
        G.counterShown = st.count;
        if (st.count === null) return;
        counterEl.textContent = J.Counter.label(st.count);
        counterEl.hidden = false;
        var tsc = counterEl.closest ? counterEl.closest('.title-screen') : null;   // 待辦 #56：給 CSS 用的 has-count（取代 :has()）
        if (tsc) tsc.classList.add('has-count');
        var parts = J.Counter.tierParts && J.Counter.tierParts(st.tiers);
        if (!parts) return;
        parts.forEach(function (part, i) {
          if (i) {
            tiersEl.appendChild(J.UI.h('span', { 'aria-hidden': 'true', text: ' · ' }));
            tiersEl.appendChild(J.UI.h('span.sr-only', { text: '，' }));
          }
          tiersEl.appendChild(J.UI.h('span', { text: part }));
        });
        tiersEl.hidden = false;
      });
    }
    Promise.all([G.provider.load(SLOT), G.provider.loadError(SLOT)]).then(function (r) {
      var s = r[0], err = r[1];
      var titleHandle = J.Title.show({
        counterEl: counterEl, tiersEl: tiersEl,
        summary: s ? { name: s.player.name, level: s.player.level, job: s.player.job } : null,
        loadError: s ? '' : err, migrated: !!(s && s.migratedFrom),
        onContinue: function () { G.state = s; G.startWorld(false); },
        onNew: function (name, gender) { G.newGame(name, gender); },
        onImport: function (code) {
          return J.SaveCode.importAny(code).then(function (res) {
          if (!res.ok) return res.error;
          // 本機已經有存檔時，先確認才取代（審查 F-13）；取消就什麼都不動
          var ask = s ? J.UI.confirm('這會取代目前的存檔（等級 ' + s.player.level + '、名字 ' + s.player.name + '），確定嗎？', '確定取代', '取消')
            : err ? J.UI.confirm('這會取代這台裝置上讀不進來的存檔，確定嗎？', '確定取代', '取消') : Promise.resolve(true);
          return ask.then(function (yes) {
            if (!yes) return '已取消，原本的存檔沒有變動。';
            G.state = res.state;
            G.save(true);
            G.startWorld(false);
            return '';
          });
          });
        }
      });
      G.titleHandle = titleHandle;
      // 標題曲（還沒點畫面解鎖聲音時，music.js 會記住、解鎖後自動開始）；存檔裡關掉音樂就不播
      // 存檔裡關掉音樂：標題畫面就先關（music.js 不會下載任何音樂檔）
      if (s && s.settings && s.settings.music === false) { if (G.musicReady()) { try { window.JQ.Music.setEnabled(false); } catch (e) { /* 忽略 */ } } }
      else G.bgm('title');
      G.checkLoadLink(s);
    });
  };

  /** 把網址上的 #load=… 拿掉（避免重新整理又跳出來；也不讓存檔碼留在瀏覽紀錄的網址列） */
  G.clearLoadHash = function () {
    try { history.replaceState(null, '', location.href.split('#')[0]); } catch (e) { try { location.hash = ''; } catch (x) { /* 忽略 */ } }
  };

  /**
   * 掃 QR Code 開啟的網址：<遊戲網址>#load=<存檔碼>
   * 先驗證存檔碼；本機已有存檔時說明會取代哪一份，按「讀取」才覆蓋，取消就什麼都不動。
   */
  G.checkLoadLink = function (local) {
    var code = J.SaveCode.parseHash(location.hash);
    if (!code) return;
    G.clearLoadHash();   // 先清掉網址上的存檔碼：就算存檔碼有問題讓頁面卡住，重新整理也不會再讀一次
    J.SaveCode.importAny(code).then(function (res) {
      if (!res.ok) { G.clearLoadHash(); J.UI.toast('QR Code 存檔讀不出來：' + res.error + '（原本的存檔沒有變動）', 6000); return; }
      var p = res.state.player;
      var msg = '要讀取這個 QR Code 的存檔嗎？（名字 ' + p.name + '、等級 ' + p.level + '）' +
        (local ? '這會取代目前的存檔（等級 ' + local.player.level + '、名字 ' + local.player.name + '）。' : '');
      J.UI.confirm(msg, '讀取存檔', '取消').then(function (yes) {
        G.clearLoadHash();
        if (!yes) { J.UI.toast('已取消，原本的存檔沒有變動。'); return; }
        J.Audio.unlock();   // 按鈕是使用者手勢：順便解鎖 iPad 音效
        G.state = res.state;
        G.save(true);
        if (G.titleHandle) G.titleHandle.close(true);
        G.startWorld(false);
      });
    });
  };

  G.newGame = function (name, gender) {
    var st = J.State.createNewState(name, gender, Date.now());
    var m1 = G.data.startMap;   // 勇者大冒險II：world.js 的 start_map（T01 博覽會會場）
    var map = G.data.maps[m1];
    var start = map.start || { x: 2, y: 2 };
    st.mapDims = J.MapInfo.currentDims(G.data.maps);   // 新遊戲的座標就是目前地圖的座標
    st.location = { map: m1, x: start.x, y: start.y };
    if (map.inn) st.lastInn = { map: m1, x: map.inn.x, y: map.inn.y + 1 };
    else st.lastInn = { map: m1, x: start.x, y: start.y };
    G.state = st;
    G.startWorld(true);
    // v1.0.1 建立角色成功：這台裝置第一次才匿名送一次 +1（不含名字或任何資料；失敗不重送、不影響遊戲）
    if (J.Counter) { try { J.Counter.reportNew(window.localStorage).then(function (r) { G.counterReport = r; }); } catch (e) { G.counterReport = 'skipped'; } }
  };

  /** 整合3（審查 L-9）：捷運到站台詞——台北章新稿 D_C01_MRT_ARRIVE_<地圖>（劇本 4.2）優先，沒有再用舊的 D_MRT_ARRIVE_<地圖> */
  G.mrtArriveId = function (mapId) { var c = 'D_C01_MRT_ARRIVE_' + mapId; return G.data.dialogs && G.data.dialogs[c] ? c : 'D_MRT_ARRIVE_' + mapId; };

  /**
   * v0.7.3 A1：打輸（或讀檔時體力 0）前呼叫。旅店（lastInn）是 null 或在別章 → 換成目前這一章的起點（chapters.js homePlace），
   * 不會退回 start_map 被送回台北；這一章住過旅店就照舊回那間旅店。回傳要回去的地方（測試用）
   */
  G.koHome = function () {
    var home = J.Chapters && J.Chapters.homePlace ? J.Chapters.homePlace(G) : null;
    if (home) G.state.lastInn = home;
    return home;
  };

  /**
   * v0.7.17：輸給頭目、精英怪（轟隆號、咚咚號、咕嚕號；b.boss 是 false、b.kind 是 elite）要退到哪裡。要回去的地方（home＝koHome）就在這張圖、或只隔一張圖 → null（照舊回那裡）；
   * 再遠的（例：輸給基隆燈塔的頭目被送回隧道最底層）→ 留在這張圖：走得到的旅店、休息點裡離頭目最近的，都沒有就到最近的入口。
   * 只限第 1～3 章的地圖（chapters.js mapChapter）；第 4 章以後的頭目還沒有逐一看過，照舊回記住的旅店。
   */
  G.bossRetreat = function (home) {
    var ctx = G.battleCtx, sc = G.mapScene, maps = G.data.maps, here = sc && sc.mapId;
    if (!(ctx && ctx.b && (ctx.b.boss || ctx.b.kind === 'elite')) || !home || !sc.p || !sc.walkable || !maps[here] || home.map === here) return null;
    if (J.Chapters.mapChapter(G, here) > 3) return null;
    var open = function (e) { return !e.requires || J.Puzzle.cond(G.state, G.data.quests, e.requires); };
    if (((maps[home.map] || {}).exits || []).some(function (e) { return e.to === here && open(e); })) return null;
    var walk = function (x, y) { return sc.walkable(x, y); }, from = { c: sc.p.tx, r: sc.p.ty }, w = sc.size.w, h = sc.size.h;
    var nearest = function (spots) {
      var best = null;
      spots.forEach(function (s) {
        var to = J.Pathfind.nearestWalkable(walk, w, h, { c: s.x, r: s.y }, null), path = to && !J.World.exitAt(sc.map, to.c, to.r) && J.Pathfind.findPath(walk, w, h, from, to);
        if (path && (!best || path.length < best.n)) best = { n: path.length, map: here, x: to.c, y: to.r };
      });
      return best && { map: best.map, x: best.x, y: best.y };
    };
    var m = maps[here], doors = m.start ? [m.start] : [];
    Object.keys(maps).forEach(function (id) {
      (maps[id].exits || []).concat(maps[id].events || []).forEach(function (e) { if (e.to === here && id !== here && typeof e.tx === 'number') doors.push({ x: e.tx, y: e.ty }); });
    });
    return nearest((m.inn ? [m.inn] : []).concat(m.rests || [])) || nearest(doors);
  };

  /**
   * v0.7.11：讀檔只載入人在的那一章。背包或身上有別章的道具（id 是 c03_… 這種）→ 補那幾章的道具表，不然背包會顯示英文代碼、
   * 藥水不能用、裝備沒有數值。只收道具，那一章的地圖、委託、題目都不動。
   * 不用補回傳 null；要補回傳 Promise（載不到也會完成，照樣進遊戲；同一份存檔只試一次）
   */
  G.loadBagItems = function (st) {
    if (G._bagLoad && G._bagLoad.state === st) return G._bagLoad.promise;
    var CH = J.Chapters && J.Chapters.CH, inv = st.inventory || {}, eq = st.equipment || {}, todo = {};
    if (!CH || !J.Content || !J.Content.loadScript || !G.data.items) return null;
    Object.keys(inv).filter(function (id) { return inv[id] > 0; }).concat([eq.weapon, eq.armor]).forEach(function (id) {
      var m = /^c(\d\d)_/.exec(id || ''), n = m ? Number(m[1]) : 0;
      if (n && !G.data.items[id] && CH[n] && CH[n].scripts) todo[n] = CH[n].scripts.filter(function (s) { return /\/battle_/.test(s); })[0];
    });
    if (!Object.keys(todo).length) return null;
    var load = G._bagLoad = { state: st };
    load.promise = Promise.all(Object.keys(todo).map(function (n) {
      return J.Content.loadScript(todo[n]).then(function () { G.addChapterItems(window, n); })
        .catch(function (e) { console.warn('[背包] 第 ' + n + ' 章的道具資料載入失敗：', e); });
    })).then(function () { load.promise = null; });
    return load.promise;
  };

  G.startWorld = function (isNew, preparedState) {
    var st = G.state;
    var loading = J.Chapters && J.Content && preparedState !== st && J.Chapters.prepareWorld(G, isNew);
    if (loading) return loading;
    var bag = G.loadBagItems && G.loadBagItems(st);   // v0.7.11：背包裡有別章的道具 → 先補好名字與數值，下面算體力、魔力才會對
    if (bag) return bag.then(function () { if (G.state === st) return G.startWorld(isNew, preparedState); });
    J.Daily.ensure(st.daily, Date.now());
    // 整合3（審查 S-6、S-7）：位置、旅店的地圖不存在或不可走 → start_map（貼入被改過的存檔碼也不會全黑）；讀到體力 0 先照累倒處理
    // B4 整合3（審查 S-2）：舊存檔站的格子後來變擋路（格子修正）→ 同一張地圖最近的可站格，不要整個送回 start_map
    // （地圖尺寸改過的舊存檔交給後面的 migrateCoords 換算，這裡不動）
    var dimsNow = J.MapInfo.currentDims(G.data.maps), dimsSaved = J.MapInfo.savedDims(st);
    var lm = st.location && st.location.map, sameDims = lm && (!dimsSaved[lm] || (dimsNow[lm] && dimsSaved[lm][0] === dimsNow[lm][0] && dimsSaved[lm][1] === dimsNow[lm][1]));
    // v0.7.17：站在看條件出現的大擺設（菁桐的火車頭）底下也要移開
    var inProp = lm && G.data.maps[lm] && J.MapInfo.propCells ? J.MapInfo.propCells(G.data.maps[lm], function (pr) { return !pr.when || !!(J.Puzzle && J.Puzzle.cond(st, G.data.quests, pr.when)); }) : {};
    var reloc = sameDims && J.MapInfo.relocateBlocked(st, G.data.maps, function (m, x, y) { return !inProp[x + ',' + y] && J.World.isWalkable(G.data.tilesets, m, x, y); }, function (h) { return J.Puzzle.hiddenOpen(st, h); });
    if (reloc) { G.relocLog = reloc; console.info('[存檔] 站的格子現在不能走，移到最近的可站格：', reloc); }
    // v0.5：地圖改大小後，舊存檔的位置（location、lastInn）換算到新地圖最近能站的格子；換算不到就到那張地圖的起點
    // v0.7.9：要在下面「位置無效」之前換算——基隆 KI2 縮小後，舊座標在新地圖外面，先檢查會被清掉、整個人送回台北 T01
    var moved = J.MapInfo.migrateCoords(st, G.data.maps, G.data.tilesets, function (h) { return J.Puzzle.hiddenOpen(st, h); });
    if (moved.length) console.info('[存檔] 地圖尺寸改變，位置已換算：', moved);
    var badPlaces = J.Character.fixPlaces(st, G.data.maps, function (m, x, y) { return J.World.isWalkable(G.data.tilesets, m, x, y); });
    if (badPlaces.length) console.info('[存檔] 位置無效，改回起點：', badPlaces);
    if (st.player && st.player.hp === 0) G.koHome();   // v0.7.3 A1：讀檔時體力 0 也照打輸，回這一章的旅店或起點
    J.Character.reviveIfDown(st, G.data, { map: G.data.startMap, x: undefined, y: undefined });
    var handed = J.QuestLog ? J.QuestLog.cleanHandedIn(st) : [];   // v0.7.17：已經交還的委託道具，舊存檔還留著的清掉
    if (handed.length) console.info('[存檔] 已經交還的東西從背包拿掉：', handed);
    // 整合6 D-27：新遊戲、v0.5 舊檔搬移後兩格都沒裝備 → 裝上家人給的練習木棒、布衣（只給一次）
    if (isNew || st.migratedV05) { var gear = J.Character.giveStarterGear(st, G.data); if (gear.length) console.info('[裝備] 起始裝備：', gear); }
    J.Character.clampVitals(st, G.data);
    // 整合3（審查 M-2）：人已經在日治區（T07／T08／TI4）但 M5 沒完成的壞存檔 → 讀檔時補記完成，不讓孩子卡在過去
    var rescued = J.Puzzle.rescueRegion(st, G.data.quests, G.data.maps, st.location && st.location.map);
    if (rescued.length) console.info('[存檔] 補記完成的委託（讀檔自救）：', rescued);
    // v0.7：上次在戰鬥中關掉或重新整理 → 存檔裡還有沒結算的經驗值，現在結算（進地圖後再顯示升級）
    G.pendingLevelUp = J.Session.settlePlayerExp(st);
    // v1.0 立志小考：上次考到一半就關掉（inProgress）→ 算考過一次、沒通過（48 號第 4 節）
    G.pendingTrialQuit = J.JobTrial.recover(st);
    G.applySettings(true);
    G.save(true);
    J.HUD.show(true);
    G.refreshHud();
    setTimeout(G.onResize, 50);   // HUD 出現後量它的高度（直向時畫面貼在 HUD 下面）
    var loc = st.location && G.data.maps[st.location.map] ? st.location : { map: G.data.startMap, x: undefined, y: undefined };
    G.ensurePhaser(function () {
      var enter = function () { G.phaser.scene.start('Map', { mapId: loc.map, x: loc.x, y: loc.y }); };
      // 第 2 章地基：進地圖前確定那一章的資料在（JQ.Content；第 1 章已載入 → 當下就進，和以前一樣）
      // v0.6.5 第五段（審查 S-1）：要等哪一章只看地圖（沒寫＝第 1 章），不拿存檔的 chapter 猜；那一章沒登記或載入失敗 → 退回起點地圖並說一聲
      if (!J.Content) { enter(); return; }
      J.Content.whenChapter(J.Content.chapterOf(G.data.maps[loc.map]), enter, function (r) {
        if (typeof console !== 'undefined') console.warn('[章節] 讀檔時這一章的資料載入失敗，退回起點：', r);
        loc = { map: G.data.startMap, x: undefined, y: undefined };
        st.chapter = J.Content.chapterOf(G.data.maps[loc.map]);
        enter();
        setTimeout(function () { J.UI.toast('這個地方的資料還沒準備好，先帶你回到起點。存檔還在。', 5000); }, 800);
      });
    });
    // 整合3（審查 M-1）：v0.5 切片存檔搬進台北章（Save.migrateV05 立 _v06Opening）→ 也播開場
    // 整合6：開場還沒播完就重新整理 → 下次讀檔再播一次（_openingPending 等播完才拿掉）
    G.pendingIntro = J.Family.openingStart(st, isNew);
    G.save(true);
    if (G.tickTimer) clearInterval(G.tickTimer);
    G.tickTimer = setInterval(G.tick, 1000);
    if (J.Playtime.isOverLimit(st.playtime, st.settings, Date.now())) setTimeout(function () { J.Settings.limitScreen(G); }, 600);
  };

  G.ensurePhaser = function (cb) {
    if (G.phaser) { cb(); return; }
    var portrait = G.layoutMode();
    var z = G.zoomPlan();
    G.phaser = new Phaser.Game({
      type: Phaser.AUTO, parent: 'game', width: C.VIEW_W, height: C.VIEW_H, pixelArt: true, roundPixels: true,
      backgroundColor: '#0e1430', banner: false, audio: { noAudio: true },
      input: { keyboard: false },
      // v0.9 直向：畫面放大到滿寬、貼在 HUD 下面（以前置中，上面空了一大塊）
      scale: z.integer ? { mode: Phaser.Scale.NONE, zoom: z.zoom, autoCenter: Phaser.Scale.CENTER_BOTH }
        : { mode: Phaser.Scale.FIT, autoCenter: portrait ? Phaser.Scale.CENTER_HORIZONTALLY : Phaser.Scale.CENTER_BOTH },
      scene: []
    });
    G.phaser.scene.add('Map', J.MapScene, false);
    G.phaser.scene.add('Battle', J.BattleScene, false);
    window.addEventListener('resize', G.onResize);
    G.phaser.events.once('ready', cb);
  };

  /**
   * 放大方式：能用整數倍又不浪費太多畫面時用整數倍（像素一樣大）；
   * 否則用等比例填滿（FIT），避免在 1.8 倍這類視窗留下一大圈黑邊。
   * 5-3 D-01：門檻比較留容許誤差（1152/960 算出 f - n = 0.19999999999999996，剛好 1.2 倍不可翻成整數 1 倍）。
   * 另外回傳畫布在視窗裡的位置 left／top／width／height（置中只靠 #game 的 flex；Phaser 的 margin 由 style.css 歸 0）。
   */
  G.zoomPlan = function () {
    var W = window.innerWidth, H = window.innerHeight;
    var f = Math.min(W / C.VIEW_W, H / C.VIEW_H);
    var n = Math.floor(f + 1e-9);
    if (G.isPortrait()) { var pw = W; return { integer: false, zoom: 1, left: 0, top: null, width: pw, height: pw * C.VIEW_H / C.VIEW_W }; }   // 直向一律等比例放大到滿寬、貼在 HUD 下面
    var integer = n >= 1 && f - n < 0.2 - 1e-6, s = integer ? n : f;
    var cw = C.VIEW_W * s, ch = C.VIEW_H * s;
    return { integer: integer, zoom: Math.max(1, n), left: (W - cw) / 2, top: (H - ch) / 2, width: cw, height: ch };
  };
  G.isPortrait = function () { return window.innerHeight > window.innerWidth * 1.05; };
  /** 直向（平板直拿）：body.portrait，畫面貼在 HUD 下面；記下 HUD 高度給 CSS 用 */
  G.layoutMode = function () {
    var portrait = G.isPortrait();
    document.body.classList.toggle('portrait', portrait);
    var hud = document.getElementById('hud');
    if (hud && !hud.hidden && hud.offsetHeight) document.documentElement.style.setProperty('--hud-h', hud.offsetHeight + 'px');
    return portrait;
  };
  G.onResize = function () {
    var portrait = G.layoutMode();
    if (!G.phaser || !G.phaser.scale) return;
    var sc = G.phaser.scale, z = G.zoomPlan();
    if (sc.scaleMode === Phaser.Scale.NONE && z.integer) sc.setZoom(z.zoom);
    if (sc.scaleMode === Phaser.Scale.FIT) {
      var want = portrait ? Phaser.Scale.CENTER_HORIZONTALLY : Phaser.Scale.CENTER_BOTH;
      if (sc.autoCenter !== want) { sc.autoCenter = want; }
      sc.refresh();
    }
  };

  // ---------------------------------------------------------------- 共用
  G.stats = function () { return J.Character.stats(G.state, G.data); };
  G.refreshHud = function () { if (G.state) J.HUD.update(G.state, G.stats()); };
  /** 戰鬥進行中（還沒結束）？ */
  G.inBattle = function () { return !!(G.battleCtx && !G.battleCtx.over && !G.battleCtx.won); };   // 打贏（won）之後就可以存檔
  /**
   * 存檔。v0.9 老闆指示「非戰鬥時間才可存檔」：戰鬥中（自動存檔、答題、怪物攻擊、離開頁面…）一律不寫入，
   * 戰鬥結束（G.bend）才寫。戰鬥中途重新整理 → 回到戰鬥前的狀態（這場答題的金幣、經驗值都還沒寫入，不會重複拿）。
   */
  G.save = function (force) {
    if (G.testModeRestoring) return Promise.resolve(false);   // 還原後直到重新載入，定時／切背景／其他存檔都不可蓋掉備份
    // v0.7 第 2 章色塊可玩版（debug.loadCh02Draft）：載入白模地圖後這次開遊戲都不寫正式存檔，重新整理就回到原本的存檔
    if (G.draftMode) { G.draftSaveSkipped = (G.draftSaveSkipped || 0) + 1; return Promise.resolve(false); }
    if (!G.state) return Promise.resolve();
    if (G.inBattle()) { G.saveSkipped = (G.saveSkipped || 0) + 1; return Promise.resolve(false); }
    G.lastSave = Date.now();
    return G.provider.save(SLOT, G.state).catch(function (e) { J.UI.toast('存檔失敗：' + e.message); });
  };
  G.applySettings = function () {
    var s = G.state.settings;
    J.Audio.setEnabled(s.sound !== false);
    J.TTS.setEnabled(s.tts !== false);
    // v0.9.3：音量「小／中／大」、語速預設「稍快」、家長選的語音（數值見 state.js 的 AUDIO）
    var A = J.State.AUDIO;
    J.Voice.configure({ volume: A.voiceVolume(s), rateMult: A.voiceSpeed(s), pref: s.voiceLang || 'taigi', voiceName: s.voiceName || '',
      allowCloud: s.voiceCloud !== false, playerName: G.state.player.name || '' });   // 雲端語音念的文字會把這個名字換成「勇者」
    J.HUD.setTouchMode(s.touchControls || 'auto');
    if (G.musicReady()) {
      try { window.JQ.Music.setEnabled(s.music !== false); window.JQ.Music.setVolume(A.musicVolume(s)); } catch (e) { /* 忽略 */ }
    }
    if (G.limitHandle && !J.Playtime.isOverLimit(G.state.playtime, s, Date.now())) { G.limitHandle.close(true); G.limitHandle = null; }
  };
  G.resume = function () { };

  // ---------------------------------------------------------------- 音樂（作曲家的 music.js；還沒完成時安全略過）
  /** JQ.Music 有沒有載入（API：playBgm(id)、stopBgm(ms)、jingle(id,onEnd)、setVolume、setEnabled） */
  G.musicReady = function () { return typeof window.JQ.Music !== 'undefined' && !!window.JQ.Music && typeof window.JQ.Music.playBgm === 'function'; };
  G.musicLog = [];   // 測試用：遊戲要求播過哪些音樂
  /** v0.6.9 短曲預先下載＋解碼（Music.preload；不能用預錄、file://、沒有 AudioContext 時 preload 本身什麼都不做），第一次勝利／升級／開寶箱就播預錄版 */
  G.preloadJingles = function (ids) {
    if (!G.musicReady() || (G.state && G.state.settings.music === false) || typeof window.JQ.Music.preload !== 'function') return;
    ids.forEach(function (id) { try { window.JQ.Music.preload(id); } catch (e) { /* 音樂出錯不影響遊戲 */ } });
  };
  G.bgm = function (id) {
    G.musicLog.push('bgm:' + id);
    G.currentBgm = id;
    if (!G.musicReady() || (G.state && G.state.settings.music === false)) return;
    // v0.9.3 還沒讀存檔（標題畫面）時也用新的預設音量「中」
    if (!G.state) { try { window.JQ.Music.setVolume(J.State.AUDIO.MUSIC_VOL.mid); } catch (e) { /* 忽略 */ } }
    try { window.JQ.Music.playBgm(id); } catch (e) { /* 音樂出錯不影響遊戲 */ }
  };
  /** v0.9.5 家長設定「重看片頭動畫」：播片頭（配標題序曲），結束後換回原本地圖的音樂 */
  G.replayOpening = function () {
    if (!J.Opening || J.Opening.isPlaying() || G.blocked()) return false;
    var prev = G.currentBgm, music = G.musicReady() && !(G.state && G.state.settings.music === false);
    document.body.classList.add('opening-on');
    // 片頭蓋滿整個畫面：先讓遊戲畫面（Phaser）睡著，平板只需要畫片頭，比較順
    var slept = false;
    try { if (G.phaser && G.phaser.loop && G.phaser.loop.sleep) { G.phaser.loop.sleep(); slept = true; } } catch (e) { slept = false; }
    return J.Opening.play({ music: music, onDone: function () {
      document.body.classList.remove('opening-on');
      if (slept) { try { G.phaser.loop.wake(); } catch (e) { /* 忽略 */ } }
      G.held = {}; G.heldOrder = [];
      if (music && prev) { G.currentBgm = null; G.bgm(prev); }
    } });
  };
  G.stopBgm = function (ms) { if (G.musicReady()) { try { window.JQ.Music.stopBgm(ms || 300); } catch (e) { /* 忽略 */ } } };
  /**
   * 短曲（勝利、升級、委託完成、旅店休息、珍貴道具、點燈、累倒、開寶箱、結局）。
   * 沒有 music.js 時改播音效 fallback；onEnd 一定會被呼叫（最多等 maxMs）。
   */
  G.jingle = function (id, onEnd, fallback, maxMs) {
    G.musicLog.push('jingle:' + id);
    var called = false;
    var done = function () { if (called) return; called = true; if (onEnd) onEnd(); };
    var useMusic = G.musicReady() && !(G.state && G.state.settings.music === false) && typeof window.JQ.Music.jingle === 'function';
    if (useMusic) {
      try { window.JQ.Music.jingle(id, done); } catch (e) { useMusic = false; }
    }
    if (!useMusic) { if (fallback) J.Audio.play(fallback); setTimeout(done, Math.min(maxMs || 1500, 1500)); }
    else setTimeout(done, maxMs || 9000);   // 保險：music.js 沒呼叫 onEnd 時也會繼續
  };
  G.heroKey = function () { return J.Assets.heroKey(G.state.player.gender, G.state.player.job); };

  /** 說話的人：名字與頭像 sprite */
  /** 整合2：開場選家人稱呼（媽媽／爸爸／阿嬤／阿公；存 state.player.family）。選過就不問；只列四個稱呼，不加「等一下」（v0.7.17 試玩 11），按 Esc 關掉＝「家人」 */
  G.askFamily = function () {
    var F = J.Family;
    if (!F || !F.needAsk(G.state)) return Promise.resolve(F ? F.get(G.state) : null);
    var opts = F.OPTIONS.map(function (v, i) { return { value: v, text: v, primary: i === 0 }; });
    return J.UI.choose(J.UI.fill('出門前，是誰送{name}出門呢？', G.state.player.name), opts, { cancel: false }).then(function (v) {
      var got = F.set(G.state, v);
      G.familyLog = (G.familyLog || []).concat([got]);   // 測試用
      G.save();
      return got;
    });
  };

  G.speaker = function (who) {
    var SP = window.SPEAKERS || {};
    var name = SP[who] !== undefined ? SP[who] : null;
    var sprite = null;
    if (who === 'hero' || who === 'player') { name = G.state.player.name; sprite = G.heroKey(); }
    else if (who === 'pet' || who === 'agu') { name = name || '阿咕'; sprite = 'pet_agu'; }   // 勇者大冒險II：跟著主角的是阿咕（GDD 2.2）
    else if (who === 'narrator') { name = ''; }
    else if (/^animal:/.test(who)) { name = who.slice(7); sprite = G.animalSprite || null; }   // v0.9.3 會走動的動物（黃牛）
    // v0.9.3 B14：旅店老闆的稱呼以 SPEAKERS 為準（例：「樹屋旅店老闆」）；v0.9.4 圖依老闆性別選（MapInfo.innKeeperSprite）
    else if (who === '__inn') { name = J.MapInfo.innKeeperName(G.mapScene && G.mapScene.map, G.data.dialogs, SP); sprite = J.MapInfo.innKeeperSprite(G.mapScene && G.mapScene.map, G.data.dialogs, window.VOICES, J.Assets.has); }
    else if (/^inn_/.test(who) && !G.npcIndex[who]) { sprite = J.MapInfo.innSpeakerSprite(who, window.VOICES, J.Assets.has); }   // v0.9.4 審查：頭像和地圖上的老闆同性別
    else if (G.npcIndex[who]) { sprite = G.npcIndex[who].npc.sprite; name = name || G.npcIndex[who].npc.name || who; }
    else if (G.data.monsters[who]) { sprite = G.data.monsters[who].sprite; name = name || G.data.monsters[who].name; }
    if (!sprite) sprite = (window.SPEAKER_ART || {})[who] || null;   // v0.7.14：變裝的頭目、怪盜不在地圖上，圖鍵寫在章節資料 SPEAKER_ART；沒寫的照舊顯示名字第一個字
    if (name === null) name = who;
    if (J.Family && G.state) name = J.Family.fill(name, G.state);   // 整合2：c01_family 的 {family}
    return { name: J.UI.fill(name, G.state && G.state.player.name), sprite: sprite };
  };

  /**
   * 對話裡某一句出現時播的短曲（line＝原本的句序，0 起）。老闆 2026-12-16 選定：怪盜頭目戰後 D_BOSS_C02_PIAO_B 第 2 句
   * 「燈籠慢慢降，火車頭輕輕停回鐵軌。」出現時播第 2 章結尾短曲 c02_ending（21.5 秒）。
   */
  G.DIALOG_JINGLE = { D_BOSS_C02_PIAO_B: { line: 1, jingle: 'c02_ending' } };
  /** v0.7.16 某一句出現時就換擺設（maps.js props），不等整段播完：{ 台詞 id: 第幾句（從 0 算） }。TI1「燈再亮起來時，展櫃裡空空的。」→ 白菜換成借條 */
  G.DIALOG_PROPS_AT = { D_C01_THEFT: 4, D_C02_ND2_LOCO: 2, D_C02_M5B: 0, D_C03_M2_MACHINE: 2, D_C03_LANTERN_SHOW: 4 };   // 第 2 章：燈籠吊走火車頭那一句 ND2 換成地上的黑布；「送回板橋」那一句 N01 玻璃屋的火車頭回來。第 3 章 K06：大螃蟹「腳一隻一隻收起來」換收腳的圖；「送水燈下海」海面出現水燈
  /** v0.7.17 某一句出現時鏡頭帶到遠處的景物（MapScene.lookAt，和告示 notes[].look 同一套），整段播完移回主角：{ 台詞 id: { line: 第幾句（從 0 算）, look: [x, y] 格 } } */
  G.DIALOG_LOOK_AT = { D_C02_ND2_LOCO: { line: 0, look: [4, 16] }, D_C03_LANTERN_SHOW: { line: 4, look: [38, 33] } };
  /** 先當作這段已經播完（_dlg 旗標）更新一次擺設和柵門圖（K06 大螃蟹是柵門），旗標馬上還原；真正的旗標照舊等整段播完由 dialogDone 立 */
  G.previewProps = function (id) {
    var sc = G.mapScene, f = G.flags(), k = '_dlg:' + id;
    if (!sc || !sc.refreshLockArts || f[k]) return;
    f[k] = 1;
    try { if (sc.refreshGates) sc.refreshGates(); else sc.refreshLockArts(); } finally { delete f[k]; }
  };
  /** 這隻怪物戰後對話會用到的短曲先下載＋解碼（第一次就播預錄版，不會先聽到合成備援） */
  G.preloadCue = function (mon) { var c = mon && mon.dialog_after && G.DIALOG_JINGLE[mon.dialog_after]; if (c) G.preloadJingles([c.jingle]); };

  /** 播放 dialogs.js 的一段對話；找不到時用 fallback 句子 */
  G.say = function (id, fallback, vars) {
    var D = G.data.dialogs || {};
    var lines = (id && D[id]) || fallback || [];
    // v0.7.3：台詞裡的 {n}、{n2} 等數字由呼叫端代入（vars＝{ n: 3, n2: 4 }；例：第 4 章 D_C04_KD_WEED_PICK）
    if (vars) lines = lines.map(function (l) {
      return l && typeof l.text === 'string' ? Object.assign({}, l, { text: l.text.replace(/\{(\w+)\}/g, function (m, k) { return Object.prototype.hasOwnProperty.call(vars, k) ? String(vars[k]) : m; }) }) : l;
    });
    G.busy = true;
    var s = G.state.settings;
    var cue = id && D[id] && G.DIALOG_JINGLE[id], cued = false, propsAt = id && D[id] ? G.DIALOG_PROPS_AT[id] : undefined;
    var look = id && D[id] && G.DIALOG_LOOK_AT[id], back = null;
    var show = function (idx) {
      if (idx === propsAt) G.previewProps(id);   // 第 1 章：說到「展櫃裡空空的」那一句，地圖擺設當場換圖
      if (look && !back && idx === look.line && G.mapScene && G.mapScene.lookAt) back = G.mapScene.lookAt(look.look);   // 略過沒看到那一句就不動鏡頭
    };
    var said = J.UI.dialog(lines, {
      speaker: G.speaker, playerName: G.state.player.name, playerGender: G.state.player.gender, taigiSub: s.taigiSub,
      tts: s.tts !== false, voiceAuto: s.voiceAuto !== false, dialogId: (id && D[id]) ? id : null,
      // 第 2 章：某一句出現時播短曲（只播一次；短曲是 bgm:'pause'，地圖曲等它播完才接回；略過沒看到那一句就不播）
      onLine: cue ? function (idx) { if (!cued && idx === cue.line) { cued = true; G.jingle(cue.jingle, null, null, 25000); } show(idx); }
        : look || propsAt !== undefined ? show : null
    }).then(function () { G.busy = false; if (back) back(); if (id && D[id] && J.Puzzle) G.dialogDone(id); });
    return id && D[id] && (window.DIALOG_MENUS || {})[id] ? said.then(function () { return G.dialogMenu(id); }) : said;   // v0.7.11 台詞播完接選單
  };
  /**
   * v0.7.11 台詞播完接選單（資料 DIALOG_MENUS，和 DIALOG_FLAGS 並排；沒寫的台詞照舊）：
   *   { '台詞 id': { options: [{ text, dialog?, to?, tx?, ty?, when? }], ask? } }　選了就播 dialog；有 to 就送過去；都沒有＝什麼都不做（再見）
   *   { '台詞 id': { next: '台詞 id' } }　不問，直接接著播
   * 選項的 pick:true 給告示的 pick.ask 用（G.readNote）；出口的 line 有寫選單時，踩上去先問（MapScene.goExit）
   * when 不成立的選項不列；只剩「再見」這種就不問。問句預設用那段台詞的最後一句。
   */
  G.dialogMenu = function (id) {
    var m = (window.DIALOG_MENUS || {})[id], lines = (G.data.dialogs || {})[id] || [], last = lines[lines.length - 1];
    if (!m) return Promise.resolve();
    if (m.next) return G.say(m.next, []);
    var list = (m.options || []).filter(function (o) { return !o.when || J.Puzzle.cond(G.state, G.data.quests, o.when); });
    if (!last || !list.some(function (o) { return o.dialog || o.to || o.pick; })) return Promise.resolve();
    var ask = m.ask || ((last.who === 'narrator' ? '' : G.speaker(last.who).name + '：') + last.text);
    return J.UI.choose(ask, list.map(function (o, i) { return { value: String(i), text: o.text }; }), { cancel: false }).then(function (v) {
      var o = v === null || v === undefined ? null : list[Number(v)];
      G.menuLog = (G.menuLog || []).concat([id + ':' + (o ? o.text : '')]);   // 測試用
      if (!o) return;
      return (o.dialog ? G.say(o.dialog, []) : Promise.resolve()).then(function () {
        if (o.to && G.mapScene && G.data.maps[o.to]) { G.save(); G.mapScene.leaveBy({ to: o.to, tx: o.tx, ty: o.ty }); }
        return o;
      });
    });
  };

  /** 職業公會所在地圖的名字（jobs.js 的 JOB_RULES.change_map） */
  G.jobMapName = function () {
    var id = G.data.jobRules && G.data.jobRules.change_map;
    return (id && G.data.maps[id] && G.data.maps[id].name) || '城裡';
  };
  /** 升到轉職等級時的提示。勇者大冒險II：台北切片沒有轉職地點（JOB_RULES.places 是空的，GDD 7.2 B6）→ 說第 2 期才開放 */
  G.jobUnlockText = function () {
    if (!((G.data.jobRules || {}).places || []).length) return '你 10 級了！到第 2 章的板橋，找公會導師就能轉職。';   // 2026-12-24：板橋公會導師（N01 c02_guild，job_free）已經可以轉職
    var shrine = Object.keys(G.data.maps).filter(function (k) { return G.data.maps[k].statue; })[0];
    var shrineName = shrine ? (G.data.maps[shrine].name || '神像') : null;
    return shrineName ? '可以考立志小考了！到' + shrineName + '的神像前，或' + G.jobMapName() + '的職業公會都可以，考過就能轉職。' : '可以到' + G.jobMapName() + '的職業公會考立志小考了！';
  };
  /** 有燈（maps.js 的 lamps）的地圖名字（四年級切片沒有燈；保留給選單用） */
  G.lampMapName = function () {
    var ids = Object.keys(G.data.maps).filter(function (k) { return G.data.maps[k].lamps; });
    return ids.length ? G.data.maps[ids[0]].name : '村子';
  };

  // 勇者大冒險II（GDD 7.3 C14）：地圖有填 exp_coef 就用它，沒填照 level 的係數
  G.coef = function (mapId) { var m = G.data.maps[mapId || (G.mapScene && G.mapScene.mapId)]; return J.World.coefFor(m || null); };

  /** 答對後：升級、補滿、提示 */
  G.afterReward = function (levels) {
    G.refreshHud();
    if (levels > 0) {
      J.Character.onLevelUp(G.state, G.data);
      G.jingle('levelup', null, 'levelup');
      J.UI.banner('等級提升！現在是 ' + G.state.player.level + ' 級');
      var unlock = (G.data.jobRules && G.data.jobRules.unlock_level) || 10;
      // v1.0：只有見習冒險者升到 10 級時提示（轉職後職業等級從 1 開始，再升到 10 級不用再提示）
      if (G.state.player.job === 'novice' && G.state.player.level >= unlock && G.state.player.level - levels < unlock) J.UI.toast(G.jobUnlockText(), 5000);
      G.refreshHud();
    }
  };

  // ---------------------------------------------------------------- 地圖
  // 第 1 章四張室內圖的下緣牆色，鏡頭超出地圖時延續牆面。
  var interiorWall = { TI1: '#332e40', TI2: '#1a1938', TI3: '#833523', TI4: '#5d2914' };
  G.onMapReady = function (scene) {
    G.mapScene = scene;
    var camera = scene.cameras && scene.cameras.main;
    if (camera && camera.setBackgroundColor) camera.setBackgroundColor(interiorWall[scene.mapId] || '#0e1430');
    G.mapReadyCount = (G.mapReadyCount || 0) + 1;   // v0.9.5 慈護宮轉職：等轉職後重新開始的場景好了再放光芒
    G.preloadJingles(['chest']);   // v0.6.9 第一次開寶箱就播預錄短曲
    // v0.9.5 從別張地圖「走進來」才算進廟（轉職換走路圖時同一張地圖重新開始，不再介紹一次）
    var enteredMap = G.lastReadyMap !== scene.mapId;
    G.lastReadyMap = scene.mapId;
    G.mapChanging = 0;
    if (G.pendingChange) { var pc = G.pendingChange; G.pendingChange = null; setTimeout(function () { G.changeMap(pc[0], pc[1], pc[2], pc[3]); }, 0); }
    if (G.pendingLevelUp > 0) { var plv = G.pendingLevelUp; G.pendingLevelUp = 0; setTimeout(function () { G.afterReward(plv); }, 800); }
    var st = G.state, map = scene.map;
    st.location = { map: scene.mapId, x: scene.p.tx, y: scene.p.ty };
    var firstVisit = !st.visited[scene.mapId];   // v0.9.6 這份存檔第一次來這張地圖（慈護宮介紹只播一次）
    st.visited[scene.mapId] = true;
    J.Curriculum.visit(st, scene.mapId);   // 勇者大冒險II：記下走到路線第幾張（progress.maxRoute）
    if (map.inn) {
      var w = function (x, y) { return scene.walkable(x, y); };
      var is = J.MapInfo.innSpot(map, w);   // v0.7.6 前一格是櫃台（KI1、YI1）就隔著櫃台站客人那一側
      var spot = is ? { c: is.x, r: is.y } : J.Pathfind.nearestWalkable(w, scene.size.w, scene.size.h, { c: map.inn.x, r: map.inn.y }, null);
      if (spot) J.Character.setInn(st, scene.mapId, spot.c, spot.r);
    }
    // 只在這次傳送抵達指定地圖時改記旅店，換到別張圖就丟棄。
    var warpInn = G.pendingWarpInn;
    G.pendingWarpInn = null;
    if (warpInn && warpInn.to === scene.mapId && warpInn.state === st) {
      var inn = warpInn.inn;
      if (inn.x != null && inn.y != null && G.validDest(inn) && !J.World.blockers(G.data.maps[inn.map])[inn.x + ',' + inn.y]) {
        J.Character.setInn(st, inn.map, inn.x, inn.y);
      }
    }
    // v0.9.3 地名＋建議等級「擎天草原 Lv1–4」。v0.9.6（47 號 B06）同一張地圖重新開始（轉職換走路圖）不再跳地名，免得蓋住轉職的光芒
    if (enteredMap) J.HUD.mapBanner(J.MapInfo.nameWithLevel(map, scene.mapId));
    G.bgm(J.MapInfo.bgmFor(map));
    if (J.Minimap) J.Minimap.attach(G, scene);
    G.refreshHud();
    G.save();
    // 整合3（審查 M-2）：讀檔、進地圖時補跑迷宮委託檢查（機關解開後還沒播完對話就關分頁 → 讀檔時把該完成的 M5 補完）
    if (J.Puzzle && Object.keys(G.data.quests).some(function (id) { var q = G.data.quests[id]; return q.kind === 'maze' && J.QuestLog.canComplete(st, G.data.quests, id, G.data); })) {
      var mzScene = scene, mzMap = scene.mapId, mzReady = G.mapReadyCount;
      setTimeout(function retryMaze() {
        if (G.mapScene !== mzScene || mzScene.mapId !== mzMap || G.mapReadyCount !== mzReady || mzScene.transitioning || G.mapChanging) return;
        if (G.blocked()) setTimeout(retryMaze, 700);
        else G.checkMaze(mzScene);
      }, 700);
    }
    // v0.9.5 進廟（MT1：有神像的室內地圖）時，廟公介紹慈護宮
    // （場景物件換地圖時會重用：要確認 0.5 秒後還在同一張地圖、沒有正在換圖）
    // v0.9.6（47 號觀察 1、CTO）每份存檔只在第一次進廟時介紹；之後只有地名橫幅，要聽介紹可以面對正殿裡的廟公說話
    if (map.type === 'interior' && map.statue && enteredMap && firstVisit && !G.pendingIntro) {
      var introMap = scene.mapId;
      setTimeout(function () { if (G.mapScene === scene && scene.mapId === introMap && !scene.transitioning && !G.mapChanging && !G.blocked()) G.templeIntro(scene); }, 500);
    }
    if (G.pendingTrialQuit && G.pendingTrialQuit.length) {
      var quit = G.pendingTrialQuit; G.pendingTrialQuit = null;
      var PET = ((G.data.jobRules || {}).trial_dialogs || {}).pet || {};
      setTimeout(function () { G.say(PET.quit || 'D_TRIAL_QUIT_PET', [{ who: 'pet', text: '上次小考中途離開，也算考一次喔。明天再一起加油！' }]); }, 600);
      G.trialQuitShown = quit;   // 測試用
    }
    if (G.pendingIntro && window.WORLD && Array.isArray(window.WORLD.opening)) {
      // BQ2 v0.6 整合（劇本第 1 節步 0–1）：家門口過場（D_C01_HOME）→ 進 TI1 的到達對話（D_C01_NPM_ARRIVE）→ 去展櫃前（觸發 D_C01_THEFT）
      G.pendingIntro = false;
      var opScene = scene, opCover = null;
      // 整合4 D-16：家門口是過場、不用地圖——黑底蓋住 TI1，選稱呼＋D_C01_HOME 播完再淡入（減少動態效果時直接切換；出錯也會拿掉黑底）
      J.Family.playOpening(function () { opCover = G.openingCover(opScene); },
        function () { return new Promise(function (r) { setTimeout(r, 400); }).then(function () { return G.askFamily().then(function () { return G.sayChain(window.WORLD.opening); }); }); },   // 整合2：先選家人稱呼（步 0），再播家門口
        function () { return null; },
        function () { G.openingReveal(opScene, opCover); opCover = null; })
        .then(function () {
          J.Family.openingDone(st); G.save();   // 整合6：過場真的播完才記「看過開場」
          if (G.mapScene !== opScene) return null;
          var ids = firstVisit || !st.flags || !st.flags['_dlg:D_C01_NPM_ARRIVE'] ? (map.arrive_dialogs || []) : [];
          return G.sayChain(ids);
        }, function (e) { console.warn('[開場] 過場出錯，直接顯示地圖：', e); });
    } else if (G.pendingIntro) {
      G.pendingIntro = false;
      // 第三批（劇本委託表 Q4_TUT_1）：新遊戲 → D_INTRO（旁白）→ D_Q4_TUT_1A（阿哲帶進場）→ 去服務台找小雯姊姊
      var introQ = Object.keys(G.data.quests).map(function (k) { return G.data.quests[k]; }).filter(function (q) { return q.dialog_intro && q.map === scene.mapId && !(q.requires || []).length; })[0];
      setTimeout(function () {
        G.say('D_INTRO', [{ who: 'narrator', text: '今年，全臺家鄉博覽會要在台北舉行。' }])
          .then(function () { return introQ ? G.say(introQ.dialog_intro, []) : null; })
          .then(function () { J.UI.toast('找頭上有「！」的人說話吧！', 4000); });
      }, 400);
    } else G.arriveDialogs(scene, firstVisit);
  };

  /** 整合4 D-16：開場黑底（畫在地圖最上層、跟著畫面不跟鏡頭；對話框是 DOM，在它上面） */
  G.openingCover = function (scene) {
    if (!scene || !scene.add) return null;
    var W = C.VIEW_W, H = C.VIEW_H;
    G.openingCoverShown = (G.openingCoverShown || 0) + 1;   // 測試用
    // 過場期間也不露出地點：收起 HUD（含小地圖）、拿掉剛跳出的地名橫幅；拿掉黑底時再放回來
    J.HUD.show(false);
    Array.prototype.forEach.call(document.querySelectorAll('.map-banner'), function (n) { if (n.parentNode) n.parentNode.removeChild(n); });
    return scene.add.rectangle(-W, -H, W * 4, H * 4, 0x000000, 1).setOrigin(0, 0).setScrollFactor(0).setDepth(70000);
  };
  G.openingReveal = function (scene, cover) {
    J.HUD.show(true);
    if (!cover || !cover.scene) return;
    if (scene && scene.map) J.HUD.mapBanner(J.MapInfo.nameWithLevel(scene.map, scene.mapId));
    var pr = false; try { pr = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { pr = false; }
    var ms = J.Family.openingFadeMs(G.state && G.state.settings, pr);
    G.openingRevealMs = ms;   // 測試用
    if (!ms) { cover.destroy(); return; }
    scene.tweens.add({ targets: cover, alpha: 0, duration: ms, onComplete: function () { cover.destroy(); } });
  };

  /** 連續播好幾段對話（id 陣列） */
  G.sayChain = function (ids) {
    var p = Promise.resolve();
    (ids || []).forEach(function (id) { p = p.then(function () { return G.say(id, []); }); });
    return p;
  };

  /**
   * 第三批：到達地圖時的台詞——搭捷運到站（G.pendingArrive，例：D_MRT_ARRIVE_T02），
   * 第一次來這張地圖時 maps.js 的 arrive_dialogs（例：D_T02_ARRIVE → D_NODE_OPEN_T02）。播完檢查阿咕的委託能不能自動完成
   */
  G.arriveDialogs = function (scene, firstVisit) {
    var ids = [];
    if (G.pendingArrive) { if (G.data.dialogs[G.pendingArrive]) ids.push(G.pendingArrive); G.pendingArrive = null; }
    if (firstVisit && Array.isArray(scene.map.arrive_dialogs)) ids = ids.concat(scene.map.arrive_dialogs);
    G.lastArrive = { map: scene.mapId, ids: ids.slice() };   // 測試用
    var mapId = scene.mapId;
    setTimeout(function () {
      if (G.mapScene !== scene || scene.mapId !== mapId || G.blocked()) return;
      G.sayChain(ids).then(function () { return G.checkAguAuto(scene); });
    }, ids.length ? 450 : 0);
  };

  G.changeMap = function (to, x, y, facing) {
    if (!G.data.maps[to]) { console.warn('[地圖] 不存在：' + to); return; }
    // 第 2 章地基：那一章的資料還沒載入 → 先載（JQ.Content.ensureChapter）再換；第 1 章已載入，照舊當下換
    if (J.Content && !J.Content.ready(G.data.maps[to])) { J.Content.ensureChapter(J.Content.chapterOf(G.data.maps[to])).then(function (r) { if (r.ok) G.changeMap(to, x, y, facing); else { console.warn('[章節] 載入失敗：', r); J.UI.toast('那裡的資料還沒準備好，等一下再試試看。', 4000); } }); return; }
    J.UI.closePassMove();   // v0.9.3 開著放大地圖走到出口：換地圖前把舊地圖關掉
    G.state.location = { map: to, x: x, y: y };
    if (J.MapInfo) G.state.mapDims = Object.assign({}, G.state.mapDims, J.MapInfo.currentDims({ [to]: G.data.maps[to] }));   // v0.7.9：中途才載入的章節也記下地圖尺寸，以後地圖改大小才換算得回來
    if (J.Content) G.state.chapter = J.Content.chapterOf(G.data.maps[to]);   // 存檔 v3：目前在第幾章（v0.6.5 審查 S-1：地圖沒寫 chapter＝第 1 章，和 content.js 檔頭一致）
    G.save();
    var sc = G.mapScene;
    // 上一次換地圖還沒完成（場景重新開始、圖檔還在載入）：等它好了（onMapReady）再換，避免同一張圖被兩個載入器同時載入
    if (G.mapChanging && Date.now() - G.mapChanging < 20000) { G.pendingChange = [to, x, y, facing]; return; }
    if (sc && sc.load && sc.load.isLoading && sc.load.isLoading()) { G.pendingChange = [to, x, y, facing]; return; }
    G.mapChanging = Date.now();
    sc.scene.restart({ mapId: to, x: x, y: y, facing: facing });
  };

  // ---------------------------------------------------------------- 鍵盤與方向
  G.bindKeys = function () {
    var MAP = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', w: 'up', s: 'down', a: 'left', d: 'right', W: 'up', S: 'down', A: 'left', D: 'right' };
    window.addEventListener('keydown', function (e) {
      var tag = e.target && e.target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      // v0.9.3 放大地圖（passMove 視窗）開著時方向鍵照樣能走；其他視窗開著時不動
      if (J.UI.blocksMove()) return;
      if (MAP[e.key]) { G.setHeld(MAP[e.key], true); e.preventDefault(); }
      else if (J.UI.isOpen()) return;
      else if (G.isActionKey(e.key, tag)) {
        if (G.mapScene && G.state) { e.preventDefault(); G.mapScene.actionKey(); }
      }
    });
    window.addEventListener('keyup', function (e) { if (MAP[e.key]) G.setHeld(MAP[e.key], false); });
    window.addEventListener('blur', function () { G.held = {}; G.heldOrder = []; });
  };
  /**
   * v0.9.6（47 號 B01）哪些按鍵是「對話、調查」：Z 一律是（不管焦點停在哪個按鈕上）；
   * 空白鍵、Enter 在焦點停在按鈕上時讓給那個按鈕（用鍵盤 Tab 到按鈕的人要能按它），其他時候也是對話。
   * 用滑鼠點過的 HUD 按鈕會自動失去焦點（hud.js、dom.js），所以空白鍵、Enter 不會再重新打開背包。
   */
  G.isActionKey = function (key, tag) {
    if (key === 'z' || key === 'Z') return true;
    return (key === ' ' || key === 'Enter') && tag !== 'BUTTON';
  };
  G.setHeld = function (d, on) {
    G.held[d] = on;
    G.heldOrder = G.heldOrder.filter(function (x) { return x !== d; });
    if (on) G.heldOrder.push(d);
  };
  /**
   * 現在要往哪裡走：搖桿優先（8 方向）；鍵盤只按一個鍵＝那個方向，
   * v1.0.6 同時按住一個垂直鍵和一個水平鍵＝斜走（例如 ↑＋→、W＋D；規則在 systems/move8.js）
   */
  G.heldDir = function () {
    if (G.joy.dir) return G.joy.dir;
    return J.Move8.heldDir(G.held, G.heldOrder);
  };
  /** 移動速度倍率：搖桿推越遠走越快（0.7～1.25 倍）；鍵盤、點擊是 1 倍 */
  G.moveSpeed = function () {
    if (!G.joy.dir) return 1;
    return 0.55 + 0.7 * Math.max(0, Math.min(1, G.joy.force));
  };

  // ---------------------------------------------------------------- NPC 與委託
  function npcRole(npc, map) {
    if (npc.virtual) return { role: 'inn', info: map.inn };
    if (map.inn && map.inn.npc === npc.id) return { role: 'inn', info: map.inn };
    if (map.shop && map.shop.npc === npc.id) return { role: 'shop', info: map.shop };
    var ex = (map.extra_shops || []).filter(function (s) { return s.npc === npc.id; })[0];
    if (ex) return { role: 'shop', info: ex };
    if (npc.id === ((G.data.jobRules && G.data.jobRules.change_npc) || 'guild')) return { role: 'guild' };
    if (npc.role === 'travel' || npc.travel) return { role: 'travel' };
    if (npc.sage) return { role: 'sage' };   // 勇者大冒險II 賢者（老闆裁示第 10 條）
    if (npc.mrt || npc.mrt_stations) return { role: 'mrt' };     // 第三批：站務員（和他說話也能搭捷運；GDD 7.3 C8 的接口）
    return { role: 'quest' };
  }
  function questIds(npc) { return npc.quests && npc.quests.length ? npc.quests : (npc.quest ? [npc.quest] : []); }

  /** NPC 頭上的記號：'bang'（有新委託）、'ready'（可以回報）、null */
  G.npcMarker = function (npc) {
    if (npc.virtual) return null;
    var f = J.QuestLog.forNpc(G.state, G.data.quests, npc.id, questIds(npc));
    if (!f) return null;
    if (f.status === 'available') return 'bang';
    var q = G.data.quests[f.id];
    if (J.QuestLog.canComplete(G.state, G.data.quests, f.id, G.data)) return 'ready';
    if ((q.kind || 'help') === 'help') return 'bang';
    return null;
  };

  /**
   * v0.9.5（老闆 2026-10-11）：金包里慈護宮正殿（MT1）的媽祖神像也能轉職——和職業公會同一套流程（J.Menus.guild）、同樣的等級條件，
   * 轉職時加上祝福光芒（MapScene.blessFx）。職業公會先保留（等老闆決定）。
   */
  G.shrineJob = function (scene) {
    if (G.blocked()) return;
    G.shrineLog = (G.shrineLog || 0) + 1;   // 測試用
    G.jobPlace('temple');
  };

  /**
   * v1.0 第一批（48 號 1.5、2.4、第 4 節；35 號第十二節）：慈護宮神像（temple，廟公）、府城職業公會（guild，公會導師）規則一樣。
   * 見習還不到 10 級、也沒有以前當過的職業 → locked 台詞。其他 → 轉職清單：
   *   換回以前當過的（back）：D_JOB_BACK → 換；小考通過過的（change）：D_JOB_LV1 → 換；
   *   立志小考（trial）：今天考過沒通過 → D_TRIAL_AGAIN；剩不到 15 分鐘 → 提醒；可以考 → D_TRIAL_INTRO → 20 題 →
   *     通過：D_TRIAL_PASS → D_JOB_LV1 → 轉職（光芒、換裝、存檔；慈護宮再播 D_TEMPLE_BLESS、D_TEMPLE_JOB_DONE）；
   *     沒通過：D_TRIAL_FAIL → 結果畫面（答錯的單元）→ D_TRIAL_FAIL_PET。
   */
  G.jobPlace = function (place) {
    if (G.blocked()) return Promise.resolve();
    var st = G.state, R = G.data.jobRules || {}, TD = (R.trial_dialogs || {})[place] || {}, PET = (R.trial_dialogs || {}).pet || {};
    var need = (R.master_level && R.master_level.novice) || R.unlock_level || 10;
    var held = Object.keys(st.player.jobs || {}).some(function (j) { return j !== st.player.job; });
    G.jobPlaceLog = (G.jobPlaceLog || []).concat([place]);   // 測試用
    if (J.JobTrial.noviceLevel(st) < need && !held) {
      return G.say(TD.locked || (place === 'guild' ? 'D_GUILD_IDLE' : 'D_TEMPLE_LOCKED'), [{ who: place === 'guild' ? 'guild' : 'temple_keeper', text: '見習冒險者到 ' + need + ' 級，就能來考立志小考喔。' }]);
    }
    var intro = place === 'guild' ? G.say(R.dialog_open || 'D_GUILD_JOB', []) : Promise.resolve();
    return intro.then(function () {
      J.Menus.guild(G, { place: place, title: place === 'guild' ? '⚔️ 職業公會' : '✨ 神像前・轉職', label: place === 'guild' ? '職業公會' : '神像前轉職',
        onPick: function (jobId, kind) { G.jobPick(place, jobId, kind); } });
    });
  };

  /** 轉職清單上按了某個職業 */
  G.jobPick = function (place, jobId, kind) {
    var st = G.state, D = G.data, R = D.jobRules || {}, TD = (R.trial_dialogs || {})[place] || {}, PET = (R.trial_dialogs || {}).pet || {};
    var who = place === 'guild' ? 'guild' : 'temple_keeper', name = D.jobs[jobId].name;
    if (kind === 'back') return G.say(TD.back, [{ who: who, text: '以前當過「' + name + '」，免費換回去！' }]).then(function () { return G.doJobChange(place, jobId); });
    if (kind === 'change') return G.say(TD.lv1, [{ who: who, text: '換了職業，等級會從 1 開始，能力有保底，不用擔心。' }]).then(function () { return G.doJobChange(place, jobId); });
    var c = J.JobTrial.canStart(st, jobId, D, Date.now());
    if (!c.ok) {
      if (c.reason === 'today') return G.say(TD.again, [{ who: who, text: '今天已經考過了，明天再來喔！' }]);
      if (c.reason === 'time') return G.say(null, [{ who: 'pet', text: '今天只剩 ' + c.minutes + ' 分鐘，考不完的。明天精神飽滿再來考吧！' }]);
      return Promise.resolve();
    }
    return G.say(TD.intro, [{ who: who, text: '立志小考有 20 題，答對 16 題就通過。' }]).then(function () {
      return J.TrialUI.run(G, jobId, place);
    }).then(function (res) {
      G.lastTrial = res;   // 測試用
      if (!res) { J.UI.toast('題目還在準備中，先去冒險吧！'); return; }
      if (res.pass) {
        return G.say(TD.pass, [{ who: who, text: '恭喜你，立志小考過關了！' }])
          .then(function () { return G.say(TD.lv1, [{ who: who, text: '換了職業，等級會從 1 開始，能力有保底，不用擔心。' }]); })
          .then(function () { return G.doJobChange(place, jobId); });
      }
      return G.say(TD.fail, [{ who: who, text: '這次還沒過，沒關係。明天可以再來考。' }])
        .then(function () { return G.say(PET.fail || 'D_TRIAL_FAIL_PET', [{ who: 'pet', text: '我們去做委託、開寶箱多練習，明天再來！' }]); });
    });
  };

  /** 轉職：換職業（自動換裝）→ 換主角圖 → 光芒 → 慈護宮的祝福台詞；回傳 Promise */
  G.doJobChange = function (place, jobId) {
    var st = G.state, D = G.data, R = D.jobRules || {};
    var r = J.Character.changeJob(st, jobId, D);
    if (!r.ok) return Promise.resolve(r);
    if (J.Counter && J.Counter.reportJobChange && !G.draftMode && !(J.Chapters && J.Chapters.isPreview(G.state))) {   // 白模與試玩章節的轉職都不計數
      try { J.Counter.reportJobChange(window.localStorage, jobId, counterJobs()).then(function (x) { G.tierReport = x; }); }
      catch (e) { G.tierReport = 'skipped'; }
    }
    J.Audio.play('levelup');
    J.UI.toast('轉職成「' + D.jobs[jobId].name + '」了！' + (r.back ? '（等級 ' + st.player.level + '）' : '等級從 1 開始。'), 4000);
    if (r.gear && r.gear.on.length) setTimeout(function () { J.UI.toast('換上了' + r.gear.on.map(function (id) { return (D.items[id] || {}).name || id; }).join('、') + '！', 3500); }, 600);
    G.lastJobChange = { job: jobId, back: r.back, gear: r.gear, place: place };   // 測試用
    G.onJobChanged();
    G.save();
    return new Promise(function (resolve) {
      // 轉職會重新開始地圖場景（換主角的走路圖）：等場景好了再放光芒；先讓孩子看到光芒（約 1 秒）再說話
      G.busy = true;
      var tries = 0, ready0 = G.mapReadyCount || 0;
      (function waitScene() {
        var sc = G.mapScene;
        if (((G.mapReadyCount || 0) <= ready0 || !sc || !sc.p) && tries++ < 60) { setTimeout(waitScene, 100); return; }
        if (sc && sc.blessFx && sc.p) sc.blessFx();
        setTimeout(function () {
          G.busy = false;
          var p = place === 'temple' ? G.say(R.temple_bless || 'D_TEMPLE_BLESS', [{ who: 'narrator', text: '這是你自己努力得來的！' }])
            .then(function () { return G.say(R.temple_done || 'D_TEMPLE_JOB_DONE', [{ who: 'pet', text: '新職業也要五科一起加油喔！' }]); }) : Promise.resolve();
          p.then(function () { G.save(); resolve(r); });
        }, 1000);
      })();
    });
  };

  /**
   * v0.7 第 2 章（E08）：板橋冒險者公會的轉職導師（地圖 NPC 有 job_free；第 2 章劇本 5.4、數值 C2N3-B、共通規格第十四節）。
   *   還沒轉過職、見習不到 Lv10 → D_C02_GUILD_LOCKED；
   *   還沒轉過職、見習 Lv10 → D_C02_GUILD_MEET → _INFO →（還沒打倒天燈師傅才有：_WARN → _ADVICE，選單「現在轉職」）→ 選「轉職／先不要」→ 轉職清單（初級職業免費、不考立志小考）→
   *     轉職（光芒、換造型、存檔）→ D_C02_GUILD_DONE → D_C02_GUILD_LV12；
   *   轉過職以後再來 → D_C02_GUILD_DONE；目前職業 Lv11 以下再接 D_C02_GUILD_LV12（Lv12 起不播）。
   */
  G.hasChangedJob = function (st) {
    var p = (st || G.state).player;
    return p.job !== 'novice' || Object.keys(p.jobs || {}).some(function (j) { return j !== 'novice'; });
  };
  G.c02Guild = function (npc, scene) {
    if (G.blocked()) return Promise.resolve();
    var st = G.state, R = G.data.jobRules || {}, who = npc.id;
    var need = (R.master_level && R.master_level.novice) || R.unlock_level || 10;
    if (G.hasChangedJob(st)) { G.c02GuildLog = (G.c02GuildLog || []).concat(['done']); return G.c02GuildDone(who); }
    if (J.JobTrial.noviceLevel(st) < need) {
      G.c02GuildLog = (G.c02GuildLog || []).concat(['locked']);   // 測試用
      return G.say('D_C02_GUILD_LOCKED', [{ who: who, text: '見習到 Lv' + need + ' 再來找我吧。' }]);
    }
    G.c02GuildLog = (G.c02GuildLog || []).concat(['meet']);
    // 2026-12-15 老闆裁示：10 級就能轉、只勸不鎖。還沒打倒天燈師傅（b02_piaopiao）→ 先提醒（血量剩一半、礦坑和頭目變難）＋中性建議，
    // 選單「現在轉職／先不要」；打倒以後不再提醒。
    var early = !(st.bosses && st.bosses.b02_piaopiao);
    var p = G.say('D_C02_GUILD_MEET', [{ who: who, text: '你已經見習 Lv' + need + ' 了，可以轉職了！' }])
      .then(function () { return G.say('D_C02_GUILD_INFO', []); });
    if (early) {
      p = p.then(function () { return G.say('D_C02_GUILD_WARN', []); })
        .then(function () { return G.say('D_C02_GUILD_ADVICE', []); });
    }
    return p
      .then(function () {
        return J.UI.choose(G.speaker(who).name + '：要現在轉職嗎？', [{ value: 'yes', text: early ? '⚔️ 現在轉職' : '⚔️ 轉職', primary: true }, { value: 'no', text: '先不要' }], { cancel: false });   // v0.7.17：有「先不要」就不再多一顆「等一下」
      })
      .then(function (v) {
        if (v !== 'yes') return;
        J.Menus.guild(G, { place: 'c02_guild', free: true, title: '⚔️ 冒險者公會・轉職', label: '冒險者公會轉職',
          onPick: function (jobId, kind) { G.c02JobPick(who, jobId, kind); } });
      });
  };
  /** 第 2 章轉職清單上按了某個職業：不考立志小考（在 state.trial 記一筆 free，讓 Character.changeJob 放行）→ 轉職 → 導師台詞 */
  G.c02JobPick = function (who, jobId, kind) {
    var st = G.state;
    if (kind === 'change') {
      st.trial = st.trial || {};
      st.trial[jobId] = Object.assign({}, st.trial[jobId], { passedAt: Date.now(), free: 'c02_guild' });
    }
    return G.doJobChange('c02_guild', jobId).then(function (r) {
      if (r && r.ok) return G.c02GuildDone(who);
      return r;
    });
  };
  G.c02GuildDone = function (who) {
    var p = G.state.player;
    return G.say('D_C02_GUILD_DONE', [{ who: who || 'c02_guild', text: '新的職業，加油！慢慢練就會變強。' }]).then(function () {
      if (p.job !== 'novice' && (p.level || 1) <= 11) { G.c02GuildLog = (G.c02GuildLog || []).concat(['lv12']); return G.say('D_C02_GUILD_LV12', []); }
    });
  };

  /** v0.9.5 進廟（有神像的室內地圖）時廟公介紹：D_TEMPLE_INTRO */
  G.templeIntro = function (scene) {
    var R = G.data.jobRules || {};
    G.templeIntroLog = (G.templeIntroLog || 0) + 1;   // 測試用
    return G.say(R.temple_intro || 'D_TEMPLE_INTRO', [{ who: 'narrator', text: '這裡可以轉職。' }]);
  };

  /**
   * v0.9.6（47 號 B02）旅店、商店老闆也有委託時：可以回報就先回報；其他情形（有新委託、委託進行中）讓孩子選
   * 「住宿／買賣東西」或「委託」。回傳 'service'｜'quest'｜'ask'（純判斷，node 測試用）
   */
  G.serviceChoice = function (role, f, canComplete) { return J.QuestLog.serviceChoice(role, f, canComplete); };

  /** v0.6.5 第四段（V65-01）：旅店老闆的台詞可以寫 {price}，帶入這家旅店的價錢（maps.js inn.price），金額不寫死在台詞裡 */
  G.innLines = function (id, inn, fallback) {
    var D = G.data.dialogs || {}, lines = (id && D[id]) || fallback || [], price = Math.max(0, Number(inn && inn.price) || 0);
    return lines.map(function (l) { return l && typeof l.text === 'string' && l.text.indexOf('{price}') >= 0 ? Object.assign({}, l, { text: l.text.replace(/\{price\}/g, String(price)) }) : l; });
  };
  G.talkTo = function (npc, scene, opts) {
    if (G.blocked()) return;
    opts = opts || {};
    if (npc.job_free) { G.c02Guild(npc, scene); return; }   // v0.7 第 2 章（E08）：板橋冒險者公會的轉職導師
    if (J.Chapters && J.Chapters.backMenu && J.Chapters.backMenu(G, npc, scene)) return;   // 第 3 章起：坐火車回上一章的站務員（CH[n].backNpc）
    if (J.Puzzle && !opts.v06done && G.v06Talk(npc, scene, opts)) return;   // v0.6：多步驟「找某人說話」、推理、時光機關選單
    var map = scene.map, st = G.state, Q = G.data.quests;
    var r = npcRole(npc, map);
    var ids = questIds(npc);
    var f = ids.length ? J.QuestLog.forNpc(st, Q, npc.id, ids) : null;
    // 旅店、商店老闆如果也有委託：可以回報就先回報，不然讓孩子選（v0.9.6 B02：委託沒做完也能住宿、買東西）
    if (f && r.role !== 'quest' && !opts.service) {
      var how = opts.quest ? 'quest' : G.serviceChoice(r.role, f, f.status === 'active' && J.QuestLog.canComplete(st, Q, f.id, G.data));
      if (how === 'ask') {
        var qq = Q[f.id];
        G.lastChoice = { npc: npc.id, role: r.role, quest: f.id };   // 測試用
        J.UI.choose(G.speaker(npc.id).name + '：要做什麼呢？', [
          { value: 'service', text: r.role === 'inn' ? '🛏️ 住宿' : '🛒 買賣東西', primary: true },
          { value: 'quest', text: (f.status === 'available' ? '📜 聽委託' : '📜 委託「' + qq.title + '」') }
        ]).then(function (v) {
          if (v === 'service') G.talkTo(npc, scene, { service: true });
          else if (v === 'quest') G.talkTo(npc, scene, { quest: true });
        });
        return;
      }
      if (how === 'quest') r = { role: 'quest' };
    }
    if (opts.service) f = null;
    if (r.role === 'inn') { G.say(null, G.innLines(J.MapInfo.innDialog(map, npc), r.info, [{ who: npc.id, text: '歡迎！休息一下，體力就會全滿喔。' }])).then(function () { J.Menus.inn(G, scene.mapId, r.info, npc.id).then(function (ok) { if (ok) G.innRest().then(function () { G.say(G.innRestDialog(r.info), []); }); }); }); return; }
    if (r.role === 'shop') { G.say(npc.dialog, []).then(function () { J.Menus.shop(G, r.info.shop_id || 'general'); }); return; }
    if (r.role === 'travel') { G.say(npc.dialog, [{ who: npc.id, text: '要搭車去哪裡呢？' }]).then(function () { G.openWorldMap(); }); return; }
    if (r.role === 'guild') { G.jobPlace('guild'); return; }   // v1.0：和慈護宮同一套（立志小考）
    if (r.role === 'sage' && !(f && (f.status === 'active' || f.status === 'available'))) { G.sageTalk(npc, scene); return; }
    if (r.role === 'mrt' && !(f && (f.status === 'active' || f.status === 'available'))) { G.mrtTalk(npc, scene); return; }
    if (f && f.status === 'active') {
      var q = Q[f.id];
      if (J.QuestLog.canComplete(st, Q, f.id, G.data)) { G.completeQuest(f.id, scene); return; }
      if ((q.kind || 'help') === 'help' && J.QuestLog.helpReady && !J.QuestLog.helpReady(st, Q, f.id)) { G.runHelp(f.id, npc, scene); return; }   // v0.7.4 答題前置沒做完：不問要不要繼續
      if ((q.kind || 'help') === 'help') {
        var p = J.QuestLog.progress(st, Q, f.id, G.data);
        if (q.dialog_quiz && !p.have) { G.runHelp(f.id, npc, scene); return; }   // v0.7.11：第一次出題前有台詞（委託人說要考考你）→ 直接播，不先問要不要繼續
        J.UI.confirm('「' + q.title + '」：' + p.text + '。要繼續幫忙嗎？', '繼續幫忙', '等一下').then(function (y) { if (y) G.runHelp(f.id, npc, scene); });
        return;
      }
      G.say(G.ruleDialog(npc), [{ who: npc.id, text: q.goal || q.title }]).then(function () { J.UI.toast('進度：' + J.QuestLog.progress(st, Q, f.id, G.data).text, 3500); });
      return;
    }
    if (f && f.status === 'available' && Q[f.id].kind === 'talk' && !(Q[f.id].steps || []).length) { G.talkQuest(f.id, npc, scene); return; }   // 第三批：0 題、只對話（Q4_T01_4）
    if (f && f.status === 'available') {
      var q2 = Q[f.id];
      var how2 = J.QuestLog.startRule(st, Q, f.id);
      G.say(how2.dialog, [{ who: npc.id, text: q2.goal || q2.title }]).then(function () {
        J.QuestLog.accept(st, Q, f.id);
        J.Audio.play('select');
        J.UI.toast('接下委託：「' + q2.title + '」', 3500);
        G.save();
        scene.refreshMarkers();
        if (scene.refreshGates) scene.refreshGates();
        if (scene.refreshPlacements && J.Cond && J.Cond.anyPlacements(G.data.maps)) scene.refreshPlacements();   // v0.7.15：接下後就要離開的人當場離開（Y02 噶瑪蘭族伯伯）
        if (q2.dialog_accept_after) { G.say(q2.dialog_accept_after, []); return; }   // 整合：接下後接著播（M5 鐵柵打開 → 坑道口知識卡）
        if (how2.go && q2.kind === 'deduce') { G.deduce(f.id, npc, scene); return; }   // v0.7.17：線索早就齊了 → 接下就一起推理
        if ((q2.kind || 'help') === 'help' && !(q2.hunt && q2.hunt.kill)) G.runHelp(f.id, npc, scene);
        else if (q2.kind === 'boss') { J.UI.toast('目標：' + (q2.goal || ''), 5000); G.respawnBosses(); }
        else if (J.QuestLog.canComplete(st, Q, f.id, G.data)) G.completeQuest(f.id, scene);
      });
      return;
    }
    var locked = J.QuestLog.firstLocked(st, Q, ids);
    var lq = locked && Q[locked];
    // 整合：dialog_locked_tail＝只播這段對話的最後幾句（M1 開放前陳館長只說 NPM_ARRIVE 最後一句）
    if (lq && lq.dialog_locked && lq.dialog_locked_tail && (G.data.dialogs || {})[lq.dialog_locked]) { G.say(null, G.data.dialogs[lq.dialog_locked].slice(-lq.dialog_locked_tail)); return; }
    G.say(lq && lq.dialog_locked ? lq.dialog_locked : G.idleDialog(npc), [{ who: npc.id, text: '你好呀，' + st.player.name + '！' }]);
  };

  /** 第 6 章：npcs[].dialog_rules＝[{ when, dialog }]，由上往下第一個成立的台詞；沒寫或都不成立回 null（照原本） */
  G.ruleDialog = function (npc) {
    var list = npc && Array.isArray(npc.dialog_rules) ? npc.dialog_rules : [];
    var hit = list.filter(function (r) { return r && J.Puzzle && J.Puzzle.cond(G.state, G.data.quests, r.when) && (G.data.dialogs || {})[r.dialog]; })[0];
    return hit ? hit.dialog : null;
  };

  /** 第三批：NPC 平常的台詞；dialog_done 的委託完成後換一句（結局後的閒聊，例：D_DIRECTOR_IDLE_END） */
  G.idleDialog = function (npc) {
    var dr = G.ruleDialog(npc);
    if (dr) return dr;
    var dd = npc.dialog_done, da = npc.dialog_active;
    if (dd && dd.quest && dd.dialog && J.QuestLog.status(G.state, G.data.quests, dd.quest) === 'done') return dd.novice && !G.hasChangedJob() ? dd.novice : dd.dialog;   // novice＝還沒轉職時改說這句（公會導師）
    // 整合2：dialog_active＝那個委託進行中時換一句（例：M6 進行中布攤阿姨說 D_C01_CLOTH_CLUE）
    if (da && da.quest && da.dialog && J.QuestLog.status(G.state, G.data.quests, da.quest) === 'active') return da.dialog;
    return npc.dialog;
  };

  /** 第三批：0 題、只對話的委託（Q4_T01_4 蓋章）：開場對話 → 完成前的事（海圖預告接口、D_CHART_PREVIEW_B）→ 完成（獎勵、片尾） */
  G.talkQuest = function (id, npc, scene) {
    var st = G.state, Q = G.data.quests, q = Q[id];
    return G.say(q.dialog_start, [{ who: npc.id, text: q.goal || q.title }]).then(function () {
      J.QuestLog.accept(st, Q, id);
      G.save();
      var pc = q.pre_complete || {};
      return (pc.chart ? G.chartPreview(pc.chart) : Promise.resolve()).then(function () { return pc.dialog ? G.say(pc.dialog, []) : null; });
    }).then(function () { return G.completeQuest(id, scene); });
  };

  /**
   * 勇者大冒險II 賢者教學（老闆裁示第 10 條；第三批照劇本：北投圖書館的方爺爺）。
   * 第一次見面：D_SAGE_MEET → D_SAGE_LIBRARY。之後選一課：開場（lesson.dialogs.a）→ 教學卡 → 1 題示範 → b → 小測驗（test_n 題，
   * 每題第一次就答對才算）→ 全對＝學會（state.sage.learned；這個主題的超綱題才進出題池）＋ pass 台詞；沒全對＝retry 台詞，下次再來。
   * 能教的課＝走到最遠那張地圖已開放的節點（Curriculum.lessonsOpen；走到 T03 以後回來才能學「取概數」）。
   */
  G.sageTalk = function (npc, scene) {
    var st = G.state, F = G.flags(), name = G.speaker(npc.id).name;
    // 整合：台北章方爺爺第一次見面是 D_C01_SAGE_MEET（npcs[].dialogs_extra）；切片的 D_SAGE_MEET／D_SAGE_LIBRARY 已停用（劇本 4.2）
    var meetIds = (npc.dialogs_extra && npc.dialogs_extra.length) ? npc.dialogs_extra : ['D_SAGE_MEET', 'D_SAGE_LIBRARY'];
    var meet = F.sageMet ? Promise.resolve() : G.sayChain(meetIds).then(function () { F.sageMet = Date.now(); G.save(); });
    return meet.then(function () {
      var all = J.Curriculum.lessonsOpen(npc, st);
      if (!all.length) return G.say(G.idleDialog(npc), [{ who: npc.id, text: '你好呀，' + st.player.name + '！' }]);
      var todo = all.filter(function (l) { return !J.Curriculum.sageLearned(st, l.id); });
      var list = (todo.length ? todo : all).map(function (l, i) { return { value: l.id, text: '📜 ' + l.title + (J.Curriculum.sageLearned(st, l.id) ? '（學過了）' : ''), primary: i === 0 }; });
      var msg = todo.length ? name + '：想學哪一課？' : name + '：每一課都學會了！要再複習哪一課？';
      return J.UI.choose(msg, list).then(function (id) {
        var lesson = all.filter(function (l) { return l.id === id; })[0];
        if (!lesson) return G.say(G.idleDialog(npc), []);
        return G.sageLesson(npc, lesson, scene);
      });
    });
  };

  /** 方爺爺的一課（回傳 Promise<{ok, pass, test}>） */
  G.sageLesson = function (npc, lesson, scene) {
    var st = G.state, name = G.speaker(npc.id).name, D = lesson.dialogs || {};
    var before = J.Curriculum.sageLearned(st, lesson.id);
    G.lastSage = { lesson: lesson.id, ok: false, pass: false };   // 測試用
    return G.say(D.a || 'D_SAGE_LESSON_A', []).then(function () { return J.TeachUI.sageLesson(lesson, name); }).then(function (ok) {
      G.lastSage.ok = ok;
      if (!ok) { J.UI.toast('下次再來聽完吧！', 3000); return G.lastSage; }
      return G.say(D.b || 'D_SAGE_LESSON_B', []).then(function () { return G.sageTest(lesson, npc, scene); }).then(function (res) {
        G.lastSage.test = res;
        if (!res || !res.pass) return G.say(D.retry || 'D_SAGE_LESSON_RETRY', []).then(function () { return G.lastSage; });
        J.Curriculum.learnSage(st, lesson.id, Date.now());
        G.lastSage.pass = true;
        G.save();
        return G.say(D.pass || 'D_SAGE_LESSON_PASS', []).then(function () { if (!before) J.UI.toast('學會「' + lesson.title + '」了！冒險中會出現這種題目。', 4000); return G.lastSage; });
      });
    });
  };

  /**
   * 方爺爺的小測驗：這一課的超綱題（beyond_topic）出 test_n 題（題庫不夠就出有的），範圍＝走到最遠那張地圖。
   * 學會之前也能出（Session 的 sageTopic）；不觸發阿咕陪看。每題第一次就答對才算過；中途離開＝沒過。
   */
  G.sageTest = function (lesson, npc, scene) {
    var st = G.state, mapId = J.Curriculum.furthestMap(st), name = G.speaker(npc.id).name;
    var pool = J.Curriculum.lessonQuestions(G.questions, st, lesson.id, mapId);
    var n = Math.min(lesson.test_n || 2, pool.length), res = { pass: n > 0, asked: 0, correct: 0, need: n };
    if (!n) return Promise.resolve(res);
    var sess = J.Session.create(st, G.questions, pool[0].subject, {
      mode: 'free', expMult: G.coef(scene.mapId), mapId: mapId, allowSwitch: false, noRepeat: true,
      sageTopic: lesson.id, noCompanion: true, filter: function (x) { return x.beyond_topic === lesson.id; }
    });
    return new Promise(function (resolve) {
      (function ask(i) {
        if (i >= n) { resolve(res); return; }
        var qq = J.Session.next(sess, Date.now(), {});
        if (!qq) { if (!res.asked) res.pass = false; resolve(res); return; }
        res.asked++;
        J.Quiz.ask({
          session: sess, mode: 'help', state: st, title: name + '的小測驗', subtitle: (i + 1) + '/' + n + '・' + lesson.title, speaker: name,
          onSave: function () { G.save(); },
          onRewards: function (r) { G.refreshHud(); if (r) G.afterReward(r.levelsGained); },
          onDone: function (r) {
            if (r.left) { res.pass = false; res.left = true; resolve(res); return; }
            if (r.correct && sess.wrongCount === 0) res.correct++; else res.pass = false;
            G.save();
            ask(i + 1);
          }
        });
      })(0);
    });
  };

  // ---------------------------------------------------------------- 第三批：阿咕的委託、捷運、柵門、告示牌、集章冊與海圖的接口
  /** 存檔裡的劇情旗標（第一次搭捷運、捷運謎題解開、見過方爺爺、看過教學卡按鈕說明…） */
  G.flags = function () { var st = G.state; if (!st.flags || typeof st.flags !== 'object') st.flags = {}; return st.flags; };
  G.isDone = function (id) { return J.QuestLog.status(G.state, G.data.quests, id) === 'done'; };

  /** 阿咕的委託（giver "agu"；阿咕跟在主角身邊）：進行中 > 可接 > null */
  G.aguQuest = function () { return G.state ? J.QuestLog.forNpc(G.state, G.data.quests, 'agu', null) : null; };
  /** 阿咕頭上的記號：'bang'（可接、答題委託進行中）、'ready'（可以回報）、null */
  G.aguMarker = function () {
    if (J.Puzzle) return null;   // BQ2 v0.6 前端B（v2 第五節）：阿咕頭上不再冒「！」；阿咕只在按「問阿咕」時說話
    var f = G.aguQuest();
    if (!f) return null;
    if (f.status === 'available') return 'bang';
    if (J.QuestLog.canComplete(G.state, G.data.quests, f.id, G.data)) return 'ready';
    return (G.data.quests[f.id].kind || 'help') === 'help' ? 'bang' : null;
  };
  /** 面對阿咕按 A：可接就開始；可以回報就完成；答題委託就繼續答；收集委託就提醒目標 */
  G.aguTalk = function (scene) {
    if (G.blocked()) return Promise.resolve();
    var st = G.state, Q = G.data.quests, f = G.aguQuest();
    if (!f) return Promise.resolve();
    if (f.status === 'available') return G.aguStart(f.id, scene);
    if (J.QuestLog.canComplete(st, Q, f.id, G.data)) return G.completeQuest(f.id, scene);
    var q = Q[f.id];
    if ((q.kind || 'help') === 'help') {
      return J.UI.confirm('「' + q.title + '」：' + J.QuestLog.progress(st, Q, f.id, G.data).text + '。要繼續嗎？', '繼續', '等一下')
        .then(function (y) { if (y) G.runHelp(f.id, { id: 'agu' }, scene); });
    }
    return G.say(null, [{ who: 'agu', text: q.goal || q.title }]).then(function () { J.UI.toast('進度：' + J.QuestLog.progress(st, Q, f.id, G.data).text, 3500); });
  };
  /** 開始阿咕的委託：開場對話 → 接下 → 答題委託直接開始答；收集委託已經收齊就完成 */
  G.aguStart = function (id, scene) {
    var st = G.state, Q = G.data.quests, q = Q[id];
    return G.say(q.dialog_start, [{ who: 'agu', text: q.goal || q.title }]).then(function () {
      if (!J.QuestLog.accept(st, Q, id)) return null;
      J.Audio.play('select');
      J.UI.toast('接下委託：「' + q.title + '」', 3500);
      G.save();
      if (scene && scene.refreshMarkers) scene.refreshMarkers();
      if ((q.kind || 'help') === 'help') { J.UI.toast('中途想休息也可以：之後面對阿咕按 Ⓐ，就能繼續。', 5000); return G.runHelp(id, { id: 'agu' }, scene); }
      if (J.QuestLog.canComplete(st, Q, id, G.data)) return G.completeQuest(id, scene);
      return null;
    });
  };
  /** 阿咕的收集委託收齊了 → 自動完成（Q4_T02_3 謎題碎片拼好）。打贏、到新地圖時檢查 */
  G.checkAguAuto = function (scene) {
    var f = G.aguQuest(), Q = G.data.quests;
    if (!f || f.status !== 'active' || (Q[f.id].kind || 'help') !== 'hunt' || G.blocked()) return Promise.resolve();
    if (!J.QuestLog.canComplete(G.state, Q, f.id, G.data)) return Promise.resolve();
    return G.completeQuest(f.id, scene || G.mapScene);
  };
  /** 某個委託完成後自動開始的委託（auto：阿咕；auto_accept：直接接下，例如頭目） */
  G.startAuto = function (doneId, scene) {
    var st = G.state, Q = G.data.quests, chain = Promise.resolve();
    J.QuestLog.autoNext(st, Q, doneId).filter(function (a) { return !J.Puzzle || J.Puzzle.allowAuto(Q[a.id]); }).forEach(function (a) {
      chain = chain.then(function () {
        if (!a.silent) return G.aguStart(a.id, scene);
        if (!J.QuestLog.accept(st, Q, a.id)) return null;
        G.save();
        J.UI.toast('新的目標：' + (Q[a.id].goal || Q[a.id].title), 5000);
        if (Q[a.id].kind === 'boss') G.respawnBosses();
        if (scene && scene.refreshMarkers) scene.refreshMarkers();
        return null;
      });
    });
    return chain;
  };

  /** 出口能不能走（maps.js exits[].requires：要先完成的委託） */
  G.testModeOn = function () { return !!(J.TestMode && J.TestMode.on()); };
  G.exitOpen = function (ex) { if (G.testModeOn()) return true; return J.Puzzle ? J.Puzzle.exitOpen(G.state, G.data.quests, ex) : (!ex.requires || G.isDone(ex.requires)); };   // v0.6：requires 也接受 cond
  G.exitLocked = function (ex) { G.lastExitLocked = ex.to; return G.say(ex.locked_dialog, [{ who: 'agu', text: '還不能過去喔。' }]); };
  /** 柵門（maps.js gates）：委託完成＝打開 */
  G.gateOpen = function (gt) { if (G.testModeOn()) return true; return J.Puzzle ? J.Puzzle.gateOpen(G.state, G.data.quests, gt) : (!gt.quest || G.isDone(gt.quest)); };
  G.gateTalk = function (gt) {
    if (G.blocked()) return Promise.resolve();
    if (gt.puzzle && G.mapScene) return G.codeDoor(gt);   // v0.6 密碼門
    return G.say(gt.dialog, [{ who: 'agu', text: '柵門還關著。' }]);
  };
  /** 告示牌、知識卡（maps.js notes） */
  G.readNote = function (note) {
    if (G.blocked()) return Promise.resolve();
    J.Audio.play('select');
    if (note.hang) return G.hangWall(note);   // v0.7.4 第 5 章 M2 工具牆
    // v0.7.4：flag_when＝條件成立才撿得起來（接了委託才撿）；pick＝撿到時播的台詞（{tool}＝名字、{n}＝pick.of 裡撿到第幾件）
    if (note.flag && note.flag_when && !G.flags()[note.flag]) {
      if (!(J.Puzzle && J.Puzzle.cond(G.state, G.data.quests, note.flag_when))) note = Object.assign({}, note, { flag: null });
      else if (note.pick) {
        var take = function () {
        G.flags()[note.flag] = 1;
        if (G.mapScene && G.mapScene.refreshMarkers) G.mapScene.refreshMarkers();
        G.save();
        var got = (note.pick.of || [note.flag]).filter(function (f) { return G.flags()[f]; }).length;
        G.noteLog = (G.noteLog || []).concat([note.pick.dialog]);
        return G.say(note.pick.dialog, [{ who: 'narrator', text: '撿起了{tool}！' }], { tool: note.pick.name || note.label, n: got });
        };
        // v0.7.11：pick.ask＝先播這一段並問（DIALOG_MENUS 裡選項有 pick:true 的才算要拿）；選「先不要」不立旗標，再按會再問
        return note.pick.ask ? G.say(note.pick.ask, []).then(function (o) { if (o && o.pick) return take(); }) : take();
      }
    }
    var id = note.card || note.dialog;
    // 整合：dialog_after＝條件成立後換一段（T08 旗桿：M6 完成後 D_C01_FLAGPOLE_END）
    if (note.dialog_after && J.Puzzle && J.Puzzle.cond(G.state, G.data.quests, note.dialog_after.when)) id = note.dialog_after.dialog;
    G.noteLog = (G.noteLog || []).concat([id]);
    // v0.7 第 2 章：調查點 flag＝調查過就立旗標（烏來天燈碎片 IT_C02_SCRAP_1～3、野柳說明牌）；台北章資料沒有這個欄位
    if (note.flag && !G.flags()[note.flag]) { G.flags()[note.flag] = 1; if (G.mapScene && G.mapScene.refreshMarkers) G.mapScene.refreshMarkers(); }
    // v0.7.7 星空照片畫面：天文館 TI2「星象投影機」「天文望遠鏡模型」台詞說完後打開對應那一組（data/starphotos.js entries；不寫存檔）
    var photoSet = J.StarPhotos && J.StarPhotos.forNote(id);
    if (photoSet) return G.say(id, []).then(function () { G.photoLog = (G.photoLog || []).concat([photoSet]); return J.StarPhotos.open(photoSet, G); });
    if (Array.isArray(note.cards) && id === note.dialog) return G.say(id, [], note.vars).then(function () { return G.sayChain(note.cards); }).then(function (o) { var sc = G.mapScene; if (sc && sc.refreshHiddenSparks) sc.refreshHiddenSparks(); return o; });   // 第 6 章：告示看完接著看知識卡（可以好幾張）
    // v0.7.17：look＝看告示時鏡頭帶到遠處的景物（鶯歌石），看完回到主角
    var back = note.look && G.mapScene && G.mapScene.lookAt ? G.mapScene.lookAt(note.look) : null;
    if (back) return G.say(id, [], note.vars).then(function (o) { back(); return o; });
    return G.say(id, [], note.vars);   // v0.7.10：vars＝台詞裡的 {…}（掃叭隧道里程樁共用一句，每根樁自己的公尺數）
  };   // v0.6：card＝地標知識卡

  /**
   * v0.7.4 第 5 章 M2 掛工具選單（調查點 note.hang）：委託進行中才開；工具（hang.tools[].flag）還沒撿齊 → dialog_notyet；
   * 撿齊 → 選掛鉤（編號＋影子）→ 選工具：對了掛上（_hang:<id> 位元、hang.var 只增不減），錯了 dialog_wrong、工具留在背包；
   * 5 個都對 → 立 hang.id、播 dialog_done。關掉再開、存讀檔都不倒退
   */
  G.hangHung = function (hw) { return Number(G.flags()['_hang:' + hw.id]) || 0; };
  G.hangWall = function (note) {
    var hw = note.hang, st = G.state, Q = G.data.quests, F = G.flags(), P = J.Puzzle;
    if (F[hw.id] || !P.cond(st, Q, { active: hw.quest })) {
      var id = note.dialog;
      if (note.dialog_after && P.cond(st, Q, note.dialog_after.when)) id = note.dialog_after.dialog;
      return G.say(id, []);
    }
    var intro = hw.dialog_intro && !F['_dlg:' + hw.dialog_intro] ? G.say(hw.dialog_intro, []) : Promise.resolve();
    return intro.then(function () {
      if (!hw.tools.every(function (t) { return F[t.flag]; })) return G.say(hw.dialog_notyet, [{ who: 'narrator', text: '掛鉤還空著。工具要先全部找回來。' }]);
      return G.hangLoop(hw);
    });
  };
  G.hangLoop = function (hw) {
    var F = G.flags(), scene = G.mapScene, bit = function (k) { return 1 << (k.n - 1); };
    var toolOf = function (id) { return hw.tools.filter(function (t) { return t.id === id; })[0]; };
    var hungTools = function () { return hw.hooks.filter(function (k) { return G.hangHung(hw) & bit(k); }).map(function (k) { return k.tool; }); };
    var slot = hw.slot || '掛鉤', clue = hw.clue === undefined ? '影子' : hw.clue, verb = hw.verb || '掛', unit = hw.unit || '件';   // v0.7.11：價錢牌黑板用同一個畫面，字可以換（hw.ask／slot／clue／verb／unit）；沒寫照舊
    var opts = hw.hooks.map(function (k) {
      var on = G.hangHung(hw) & bit(k);
      return { value: k.n, text: slot + ' ' + k.n + '：' + (on ? '已' + verb + '好「' + toolOf(k.tool).name + '」' : clue + k.shadow) };
    }).concat([{ value: null, text: '等一下' }]);
    // v0.7.4 實機：選項自己帶「等一下」，不要 UI.choose 再加一顆（smoke_c05 截圖兩顆「等一下」）
    return (hw.ask ? J.UI.choose(hw.ask, opts, { cancel: false }) : J.UI.choose('竹竿架：要掛在哪一個掛鉤？', opts, { cancel: false })).then(function (n) {
      var hook = hw.hooks.filter(function (k) { return k.n === n; })[0];
      if (!hook) return 'cancel';
      if (G.hangHung(hw) & bit(hook)) { J.UI.toast(slot + ' ' + hook.n + ' 已經' + verb + '好了。', 2200); return G.hangLoop(hw); }
      var bag = hw.tools.filter(function (t) { return hungTools().indexOf(t.id) < 0; });
      var ask = scene && scene.hangAsk ? scene.hangAsk(hw, hook, bag)
        : J.UI.choose(slot + ' ' + hook.n + '：' + clue + hook.shadow + '　要' + verb + '哪一' + unit + '？', bag.map(function (t) { return { value: t.id, text: t.name }; }).concat([{ value: null, text: '等一下' }]), { cancel: false });
      return ask.then(function (tid) {
        if (!tid) return G.hangLoop(hw);
        G.hangLog = (G.hangLog || []).concat([hook.n + ':' + tid]);   // 測試用
        if (tid !== hook.tool) {
          J.Audio.play('wrong');
          return G.say(hw.dialog_wrong, [{ who: 'narrator', text: '再看一次影子的形狀。' }]).then(function () { return G.hangLoop(hw); });
        }
        F['_hang:' + hw.id] = G.hangHung(hw) | bit(hook);
        var cnt = hungTools().length;
        st0().vars = st0().vars || {};
        if (hw.var && !(Number(st0().vars[hw.var]) >= cnt)) st0().vars[hw.var] = cnt;
        J.Audio.play('select');
        if (cnt >= hw.hooks.length) {
          F[hw.id] = true;
          G.save();
          if (scene && scene.refreshMarkers) scene.refreshMarkers();
          if (scene && scene.refreshV06) scene.refreshV06();   // v0.7.10：HI4 五件掛好 → 當場換成掛滿的背景（map.lit_when，同解開機關 puzzleSolved）
          return G.say(hw.dialog_done, [{ who: 'narrator', text: '工具牆整整齊齊。' }]).then(function () { return 'solved'; });
        }
        G.save();
        J.UI.toast('「' + toolOf(tid).name + '」' + verb + '上' + slot + ' ' + hook.n + ' 了！（' + cnt + '／' + hw.hooks.length + '）', 2500);
        return G.hangLoop(hw);
      });
    });
    function st0() { return G.state; }
  };

  /**
   * 搭捷運（暫時傳送點；GDD 7.3 C8 的捷運路線圖、搭乘動畫下一批做，這裡先接台詞與謎題）：
   * 往北投：捷運路線圖謎題還沒解開 → 先解（G.mrtPuzzle）；第一次 D_MRT_FIRST → D_MRT_RIDE，之後 D_MRT；
   * 回圓山（起點地圖）：D_MRT_BACK。到站後播 D_MRT_ARRIVE_<地圖>（G.arriveDialogs）
   */
  G.rideMrt = function (ex, scene) {
    if (G.riding) return Promise.resolve(false);
    if (ex.mrt_stations && J.Puzzle) return G.mrtMenu(ex, scene);   // v0.6 捷運多站選單
    var F = G.flags(), back = ex.to === G.data.startMap;
    G.riding = true;
    var onExit = scene && scene.p && J.World.exitAt(scene.map, scene.p.tx, scene.p.ty);
    var chain = (!back && !F.mrtPuzzle && !G.testModeOn()) ? G.mrtPuzzle() : Promise.resolve(true);
    return chain.then(function (ok) {
      if (!ok) { G.riding = false; if (onExit) scene.bounceBack(); return false; }
      var ids = back ? ['D_MRT_BACK'] : (F.mrtFirst ? ['D_MRT'] : ['D_MRT_FIRST', 'D_MRT_RIDE']);
      if (!back && !F.mrtFirst) F.mrtFirst = Date.now();
      return G.sayChain(ids).then(function () {
        G.riding = false;
        G.pendingArrive = G.mrtArriveId(ex.to);
        G.mrtLog = (G.mrtLog || []).concat([ex.to]);   // 測試用
        scene.leaveBy(ex);
        return true;
      });
    }, function () { G.riding = false; return false; });
  };
  /** 和站務員說話搭車（npcs[].mrt）：謎題卡還沒解開 → D_MRT_LOCKED；可以搭 → 問要不要搭車 */
  G.mrtTalk = function (npc, scene) {
    if (npc.mrt_stations && J.Puzzle) return G.say(G.idleDialog(npc), []).then(function () { return G.mrtMenu(npc, scene); });   // v0.6
    var m = npc.mrt, lock = (scene.map.exits || []).filter(function (e) { return e.mrt && e.to === m.to; })[0];
    var ex = { x: npc.x, y: npc.y, to: m.to, tx: m.tx, ty: m.ty, mrt: true };
    return G.say(G.idleDialog(npc), []).then(function () {
      if (lock && !G.exitOpen(lock)) return G.exitLocked(lock);
      return J.UI.confirm('要搭捷運到' + (m.name || (G.data.maps[m.to] || {}).name || m.to) + '嗎？', '搭車', '等一下').then(function (y) { if (y) return G.rideMrt(ex, scene); });
    });
  };
  /**
   * 捷運路線圖謎題（Q4_T01_3 最後一步；正式的路線圖畫面 ui_mrt_map 下一批做，先用選項）：
   * 點出「旁邊畫著溫泉符號」的站（新北投）。點錯 D_MRT_PUZZLE_WRONG，可以重選；點對 D_MRT_PUZZLE_RIGHT。關掉＝之後在捷運站再解
   */
  G.mrtPuzzle = function () {
    var F = G.flags();
    var opts = [{ value: 'R14', text: '圓山' }, { value: 'R16', text: '士林' }, { value: 'R22', text: '北投' }, { value: 'R22A', text: '新北投 ♨' }];
    G.mrtPuzzleTries = G.mrtPuzzleTries || 0;
    return (function ask() {
      return J.UI.choose('捷運路線圖：圖例說「♨＝溫泉」。哪一站旁邊畫著溫泉的符號？', opts).then(function (v) {
        if (v === null || v === undefined) { J.UI.toast('謎題先留著，到捷運站時再解也可以。', 3500); return false; }
        G.mrtPuzzleTries++;
        if (v !== 'R22A') return G.say('D_MRT_PUZZLE_WRONG', []).then(ask);
        F.mrtPuzzle = Date.now();
        G.save();
        return G.say('D_MRT_PUZZLE_RIGHT', []).then(function () { return true; });
      });
    })();
  };

  // ---------------------------------------------------------------- BQ2 v0.6 前端B：台北章地圖功能（規則在 systems/puzzle.js，畫面在 ui/puzzle.js）
  /** 播完一段對話：立 _dlg 旗標與證人線索旗標（DIALOG_FLAGS、委託 clue_dialogs）；有新線索就提示偵探筆記 */
  G.dialogDone = function (id) {
    G.dialogLog = (G.dialogLog || []).concat([id]).slice(-400);   // 整合4 S-5：這次開遊戲播過的對話（只在記憶體；存檔只留被條件引用的 _dlg: 旗標）
    var add = J.Puzzle.onDialog(G.state, G.data.quests, id, window.DIALOG_FLAGS || {});
    var vch = J.Cond && window.DIALOG_VARS ? J.Cond.applyVarOps(G.state, window.DIALOG_VARS[id]) : [];   // 第 2 章地基：對話播完改數值變數（DIALOG_VARS，和 DIALOG_FLAGS 並排）
    if (vch.length && !add.length) G.save();
    if (add.length) { J.UI.toast('📒 偵探筆記記下了新的線索！', 3000); G.save(); }
    if (G.mapScene && G.mapScene.refreshMarkers && add.length) G.mapScene.refreshMarkers();
    if (G.mapScene && G.mapScene.refreshNpcShow) { G.mapScene.refreshNpcShow(); if (G.mapScene.refreshMarkers) G.mapScene.refreshMarkers(); }   // 整合：show 條件（開場鑑定師消失、陳館長可接 M1）
    return add;
  };
  /** 整合：地圖觸發區（maps.js triggers[]）——播對話（播完 dialogDone 立 _dlg 旗標，條件就不再成立） */
  G.runTrigger = function (tr, scene) {
    if (G.blocked()) return Promise.resolve();
    G.triggerLog = (G.triggerLog || []).concat([tr.id]);   // 測試用
    return G.say(tr.dialog, []).then(function () {
      G.save();
      if (scene && scene.refreshMarkers) scene.refreshMarkers();
      // 第 3 章 M6：觸發區播完把人送到別的地方（triggers[].to／tx／ty，例 K04 頭目戰後回 K02 城門前 (16,22)）
      if (tr.to && scene && scene.leaveBy && G.data.maps[tr.to]) scene.leaveBy({ to: tr.to, tx: tr.tx, ty: tr.ty }, tr.sfx);
    });
  };
  /** v0.6 說話前的特別處理；處理掉了回傳 true */
  G.v06Talk = function (npc, scene, opts) {
    var st = G.state, Q = G.data.quests, P = J.Puzzle;
    // 時光機關等選單事件（type:talk）：先讓孩子選「說話」或事件
    var evs = P.talkEvents(G.data.maps, st, Q, npc.id);
    // v0.7.15：同一位 NPC 站在兩張圖（宜蘭的噶瑪蘭族伯伯：冬山河碼頭、蘆葦水道）→ 別張圖的事件，目的地就是現在這張圖的不列
    if (scene && scene.map) evs = evs.filter(function (e) { return e.to !== scene.mapId || (scene.map.events || []).indexOf(e) >= 0; });
    // 兼派委託的站務員（菁桐）：測試時先選搭車或說話，不必接下或回報委託。
    var ride = npc.mrt_stations && questIds(npc).length && G.testModeOn();
    if ((evs.length || ride) && !opts.noEvents) {
      G.lastChoice = { npc: npc.id, events: evs.map(function (e) { return e.id; }) };   // 測試用
      var choices = [{ value: '__talk', text: '💬 說話', primary: true }];
      if (ride) choices.push({ value: '__ride', text: '🚉 搭車' });
      J.UI.choose(G.speaker(npc.id).name + '：要做什麼呢？', choices.concat(evs.map(function (e) { return { value: e.id, text: (e.menu_icon || '⏳') + ' ' + (e.menu_label || '出發') }; })))
        .then(function (v) {
          if (v === '__talk') G.talkTo(npc, scene, { noEvents: true });
          else if (v === '__ride' && ride) G.mrtMenu(npc, scene);
          else { var ev = evs.filter(function (e) { return e.id === v; })[0]; if (ev) G.warp(ev, scene); }
        });
      return true;
    }
    // 多步驟委託：「找某人說話」的步驟
    var steps = P.talkStep(st, Q, npc.id);
    // 整合：最後一步是「回 return_to 的人那裡」（M6 把翠玉白菜交給 TI1 陳館長）→ 步驟完成就直接完成委託
    var back = steps.filter(function (s) { var q = Q[s.quest]; return q && q.return_to && q.return_to.npc === npc.id && J.QuestLog.canComplete(st, Q, s.quest, G.data); })[0];
    if (back) {
      G.save();
      G.completeQuest(back.quest, scene).then(function () { if (scene && scene.refreshFollowers) scene.refreshFollowers(); });
      return true;
    }
    if (steps.length) {
      G.save();
      G.say(G.idleDialog(npc), [{ who: npc.id, text: '……' }]).then(function () { J.UI.toast('📒 偵探筆記：「' + (Q[steps[0].quest].title || '') + '」往下一步了！', 3500); scene.refreshMarkers(); });
      return true;
    }
    // 推理委託
    var f = J.QuestLog.forNpc(st, Q, npc.id, (npc.quests && npc.quests.length) ? npc.quests : (npc.quest ? [npc.quest] : []));
    if (f && f.status === 'active' && Q[f.id].kind === 'deduce' && !J.QuestLog.canComplete(st, Q, f.id, G.data)) { G.deduce(f.id, npc, scene); return true; }
    return false;
  };
  /**
   * v0.7 第 2 章 M3（劇本 2.1：「任何外景都可以和阿哲說話」）：跟隨的夥伴是推理委託的委託人時，走到他旁邊按 A（或點他）就能說話——
   * 委託可以接 → 播開場、接下；進行中 → 推理（線索不夠會說還差幾條）。只看 kind:'deduce' 的委託（台北章 M4 在阿哲跟隨以前就完成了，不受影響）。
   */
  G.followerQuest = function (fid) {
    var st = G.state, Q = G.data.quests;
    var ids = Object.keys(Q).filter(function (id) { return Q[id].giver === fid && Q[id].kind === 'deduce'; });
    if (!ids.length) return null;
    var f = J.QuestLog.forNpc(st, Q, fid, ids);
    return f && (f.status === 'available' || f.status === 'active') ? f.id : null;
  };
  G.followerTalk = function (fid, scene) {
    var qid = G.followerQuest(fid);
    G.followerTalkLog = (G.followerTalkLog || []).concat([fid + ':' + qid]);   // 測試用
    if (!qid) return;
    G.talkTo({ id: fid, quests: [qid], quest: qid, dialog: null, follower: true }, scene);
  };
  /** 推理：線索齊了從 4 個身分選 1 個；選錯可以重選，不扣分 */
  G.deduce = function (qid, npc, scene) {
    var st = G.state, Q = G.data.quests, q = Q[qid], d = q.deduce || {};
    if (!J.Puzzle.deduceReady(st, q)) {
      return G.say(d.dialog_need, [{ who: npc.id, text: '線索還不夠，再去問問看吧！（線索 ' + J.Puzzle.cluesHave(st, q) + '/' + (q.clues || []).length + '）' }]);
    }
    G.deduceTries = 0;
    // 第 3 章試玩修正：資料裡正解都寫在第一個（四年級按第一個就過）→ 顯示時打亂，和題庫同一套 J.Answer.optionOrder（deduce.keep_order:true 可不打亂）。
    // 這一次推理裡順序固定（選錯重選時按鈕不跳位）；選到的是文字（value），判定不看位置。
    var opts = (d.options || []).slice();
    if (J.Answer && J.Answer.optionOrder && opts.length > 1) opts = J.Answer.optionOrder({ options: opts, keep_order: d.keep_order }).map(function (k) { return opts[k]; });
    G.deduceOrder = opts;   // 測試用
    function ask() {
      return J.UI.choose('🔍 ' + (d.prompt || '答案是哪一個？'), opts.map(function (o) { return { value: o, text: o }; })).then(function (v) {
        if (v === null || v === undefined) { J.UI.toast('想好了再來找我一起推理！', 3000); return; }
        G.deduceTries++;
        var r = J.Puzzle.deducePick(st, Q, qid, v);
        G.save();
        if (r === 'wrong') return G.say(d.dialog_wrong, [{ who: npc.id, text: '好像不太對，再想一想。' }]).then(ask);
        if (r === 'right') return G.completeQuest(qid, scene).then(function () { if (scene && scene.refreshFollowers) scene.refreshFollowers(); });
      });
    }
    return d.dialog_think ? G.say(d.dialog_think, []).then(ask) : ask();
  };
  /** 密碼門（gates[].puzzle）：數字盤，無限次；答對開門＋獎勵 */
  /**
   * 第 3 章：機關的使用條件與開場白（資料 puzzles[].requires／dialog_locked／dialog_intro）。
   * 條件不成立 → 播 dialog_locked、回傳 Promise（呼叫端直接結束）；成立 → 這次開遊戲第一次碰才播 dialog_intro，回傳 null 或播完的 Promise
   */
  G.puzzleGate = function (pz) {
    if (J.Puzzle.puzzleReady && !J.Puzzle.puzzleReady(G.state, G.data.quests, pz)) {
      G.puzzleLockedLog = (G.puzzleLockedLog || []).concat([pz.id]);   // 測試用
      return { locked: G.say(pz.dialog_locked, [{ who: 'agu', text: '咕，這個機關被什麼卡住了，現在還動不了。' }, { who: 'agu', text: '附近好像有守著它的機關怪，先去找找看吧！' }]) };
    }
    G._pzIntro = G._pzIntro || {};
    if (!pz.dialog_intro || G._pzIntro[pz.id] || !(G.data.dialogs && G.data.dialogs[pz.dialog_intro])) return {};
    G._pzIntro[pz.id] = true;
    return { intro: G.say(pz.dialog_intro, []) };
  };
  G.codeDoor = function (gt) {
    var scene = G.mapScene, pz = J.Puzzle.puzzle(scene.map, gt.puzzle);
    if (!pz) return G.say(gt.dialog, []);
    if (J.Puzzle.solved(G.state, pz.id)) return Promise.resolve();
    var pg = G.puzzleGate(pz);
    if (pg.locked) return pg.locked;
    if (pg.intro) return pg.intro.then(function () { return G.codeDoor(gt); });
    G.busy = true;
    // 整合2：資料有 dialog_wrong（例 D_C01_TD1_CODE_WRONG）→ 輸錯時關掉數字盤播那段對話，播完再打開（保留剛才的數字）；沒有才用畫面上的「門沒有動。」
    var wrongDlg = J.Puzzle.codeWrongDialog ? J.Puzzle.codeWrongDialog(pz, G.data.dialogs) : null;
    var ask = function (initial) {
      var opts = { title: gt.title || '密碼門', digits: J.Puzzle.codeDigits(pz), labels: J.Puzzle.codeLabels(pz), segments: J.Puzzle.codeSegments ? J.Puzzle.codeSegments(pz) : null, wrongText: '門沒有動。', initial: initial, closeOnWrong: !!wrongDlg,
        tryFn: function (vals) { G.codeTries = (G.codeTries || 0) + 1; return J.Puzzle.codeTry(G.state, pz, vals); } };
      return J.PuzzleUI.codeDoor(opts).then(function (r) {
        if (r !== 'wrong') return r;
        G.codeWrongLog = (G.codeWrongLog || []).concat([wrongDlg]);   // 測試用
        G.busy = false;
        return G.say(wrongDlg, [{ who: 'narrator', text: '門沒有動。' }]).then(function () { G.busy = true; return ask(opts.lastVals); });
      });
    };
    return ask(null)
      .then(function (r) { G.busy = false; G.save(); if (r === 'ok') return G.puzzleSolved(pz, scene); });
  };
  /** 機關解開：存檔、開門、機關寶箱出現、播 dialog_done、迷宮委託檢查、獎勵事件 */
  G.puzzleSolved = function (pz, scene) {
    var rw = J.Puzzle.reward(G.state, pz);
    G.save(true);
    G.solvedLog = (G.solvedLog || []).concat([pz.id]);   // 測試用
    G.jingle('quest_clear', null, 'chest');
    if (scene) { scene.refreshGates(); if (scene.refreshV06) scene.refreshV06(); if (scene.refreshPlacements && J.Cond && J.Cond.anyPlacements(G.data.maps)) scene.refreshPlacements(); }   // 第 2 章地基：機關旗標／變數改了，NPC 站位（placements）重算（沒有 placements 的資料不跑）
    if (rw.chest) J.UI.toast('🧰 有一個寶箱出現了！', 3500);
    // 整合4 D-14：六燈全亮播 D_C01_TIME_GO（dialog_done）；同一段台詞也是 M5 的 dialog_end，委託完成時不再播第二次
    var said = J.Puzzle.solvedDialog(pz, G.data.dialogs), line = [{ who: 'narrator', text: '機關解開了！' }];
    var both = pz.dialog_done_after;   // v0.7.11 第 7 章：同一扇門要兩個機關都解開，最後解開的那一個改播「門打開」（任何順序）
    if (both && J.Puzzle.cond(G.state, G.data.quests, both.when)) said = both.dialog; else both = null;
    return (both ? G.say(said, line) : G.say(J.Puzzle.solvedDialog(pz, G.data.dialogs), line)).then(function () { G.skipEndDialog = said; return G.checkMaze(scene); }).then(function () {
      G.skipEndDialog = null;
      var ev = rw.event && ((scene.map.events || []).filter(function (e) { return e.id === rw.event; })[0]);
      if (ev) return G.warp(ev, scene);
    });
  };
  /** 迷宮委託（kind:maze）條件成立 → 完成 */
  G.checkMaze = function (scene) {
    var st = G.state, Q = G.data.quests, chain = Promise.resolve();
    Object.keys(Q).forEach(function (id) {
      if (Q[id].kind === 'maze' && J.QuestLog.canComplete(st, Q, id, G.data)) chain = chain.then(function () { return G.completeQuest(id, scene); });
    });
    return chain;
  };
  /** 點燈座：照順序；點錯全部慢慢熄掉重來 */
  G.lampTouch = function (pz, lamp, scene) {
    if (G.blocked()) return Promise.resolve();
    var pg = J.Puzzle.solved(G.state, pz.id) ? {} : G.puzzleGate(pz);
    if (pg.locked) return pg.locked;
    if (pg.intro) return pg.intro.then(function () { return G.lampTouch(pz, lamp, scene); });
    // v0.7.13 月相轉盤：資料寫 ui:'moondial' 才開轉盤；沒寫的照舊選卡
    if (pz.ui === 'moondial' && J.MoonDial && !J.Puzzle.solved(G.state, pz.id) && !J.Puzzle.lampOn(G.state, pz, lamp)) return G.moonDial(pz, lamp, scene);
    // v0.7.4 水生動物池（pz.cards）：先選要放哪張卡（已放好的不列出；「等一下」不動）
    if (pz.cards && !G._lampCard && !J.Puzzle.lampOn(G.state, pz, lamp) && !(lamp.requires && !J.Puzzle.cond(G.state, G.data.quests, lamp.requires))) {
      var left = J.Puzzle.lampCardsLeft(G.state, pz);
      if (!left.length) return Promise.resolve();
      return J.UI.choose((lamp.label || '') + '：' + (pz.card_ask || '要放哪一張卡？'), left.map(function (c) { return { value: c.id, text: c.name + '：' + c.text, img: c.art && J.Assets && J.Assets.has(c.art) ? J.Assets.resolveUrl(J.Assets.info(c.art).file) : null }; }).concat([{ value: null, text: '等一下' }]), { cancel: false }).then(function (v) {
        if (!v) return null;
        G._lampCard = v;
        return G.lampTouch(pz, lamp, scene);
      });
    }
    var r = J.Puzzle.lampPress(G.state, pz, lamp, { quests: G.data.quests, card: G._lampCard });
    G._lampCard = null;
    G.lampLog = (G.lampLog || []).concat([lamp.dir + ':' + r.result]);   // 測試用
    G.save();
    if (r.result === 'locked') return G.say(lamp.dialog_locked || pz.dialog_locked, [{ who: 'agu', text: '咕，這一段現在還走不了。' }]);
    if (r.result === 'wrong' && r.keep) {   // v0.7.4 按錯不歸零：燈不熄，照次數播提示
      J.Audio.play('wrong');
      var wl = J.Puzzle.lampWrongLine(pz, r);
      return G.say(wl.id, [{ who: 'agu', text: '咕，不是這裡。再看看提示。' }], wl.vars || undefined);
    }
    if (r.result === 'lit') { J.Audio.play('select'); scene.refreshV06(); return G.say(pz.dialog_one, [{ who: 'narrator', text: '燈座亮起來了。' }]); }
    if (r.result === 'wrong') { J.Audio.play('wrong'); scene.lampsFade(pz); var rh = (pz.dialog_reset_hints || []).filter(function (h) { return h.n === r.wrongN; })[0], rs = G.say(pz.dialog_reset, [{ who: 'agu', text: '燈全熄了。沒關係，再試一次！' }]); return rh ? rs.then(function () { return G.say(rh.dialog, []); }) : rs; }   // v0.7.11：dialog_reset_hints:[{ n, dialog }]＝第 n 次按錯時多給一句提示
    if (r.result === 'solved') { scene.refreshV06(); return G.puzzleSolved(pz, scene); }
    J.UI.toast(pz.toast_already || '這座燈已經亮著了。', 2000);   // v0.7.11：不是燈座的機關寫自己的句子
    return Promise.resolve();
  };
  /** v0.7.13 月相轉盤（第 6 章八仙洞）：畫面在 ui/moondial.js；進度、旗標、台詞和選卡同一套（Puzzle.lampPress → puzzleSolved） */
  G.moonDial = function (pz, lamp, scene) {
    var P = J.Puzzle, D = G.data.dialogs || {};
    function lines(id) { return (id && D[id]) || []; }
    G.busy = true;   // 開著時主角不能走；台詞播完 G.say 會放開，要再鎖回去
    return J.MoonDial.open({
      pz: pz, lamp: lamp, lines: lines,
      settings: G.state.settings,
      isLit: function (l) { return P.lampOn(G.state, pz, l); },
      wrongN: function (l) { return P.lampWrongN(G.state, pz, l); },
      clue: function (l) { return P.lampClue(G.state, G.data.quests, l); },
      press: function (l, cardId) {
        var r = P.lampPress(G.state, pz, l, { quests: G.data.quests, card: cardId });
        G.lampLog = (G.lampLog || []).concat([l.dir + ':' + r.result]);   // 測試用
        G.save();
        if (r.result === 'wrong') J.Audio.play('wrong');
        if (r.result === 'lit') J.Audio.play('select');
        if (r.result === 'lit' || r.result === 'solved') scene.refreshV06();
        return r;
      },
      say: function (id) { return G.say(id, [{ who: 'narrator', text: '燈座亮起來了。' }]).then(function () { G.busy = true; }); },
      voice: function (id) {
        var line = lines(id)[0], s = G.state.settings, pl = G.state.player;
        if (line && J.Voice && s.tts !== false && s.voiceAuto !== false) J.Voice.sayLine({ line: line, dialogId: id, index: 0, who: line.who, name: G.speaker(line.who).name, playerGender: pl.gender, playerName: pl.name });
      }
    }).then(function (r) {
      G.busy = false;
      return r === 'solved' ? G.puzzleSolved(pz, scene) : r;
    }, function (e) { G.busy = false; throw e; });
  };
  G.lampReset = function (pz, scene) {
    if (G.blocked()) return Promise.resolve();
    var r = J.Puzzle.lampReset(G.state, pz);
    if (r.result === 'done') { J.UI.toast('燈都亮了，不用重來。', 2500); return Promise.resolve(); }
    G.save();
    J.Audio.play('select');
    scene.lampsFade(pz);
    return G.say(pz.dialog_reset, [{ who: 'agu', text: '燈全熄了。再試一次！' }]);
  };
  /**
   * 第 4 章節奏地板（puzzles[].type:'rhythm'）。進度只放記憶體（G._rhythm），換圖、讀檔就回到「還沒開始」，不存檔、不會卡住。
   * 播放台（小咚鏘）：按 Ⓐ 重聽示範，不限次數；有分段（C）時選「第一段／第二段／整首」。重聽＝進度歸零。
   */
  G.rhythmRun = function (pz) {
    G._rhythm = G._rhythm || {};
    return G._rhythm[pz.id] || (G._rhythm[pz.id] = { lit: 0, board: 0 });
  };
  G.rhythmResetAll = function () { G._rhythm = {}; };
  G.rhythmStand = function (pz, scene) {
    if (G.blocked()) return Promise.resolve();
    var done = J.Puzzle.solved(G.state, pz.id);
    var pg = done ? {} : G.puzzleGate(pz);
    if (pg.locked) return pg.locked;
    if (pg.intro) return pg.intro.then(function () { return G.rhythmStand(pz, scene); });
    var segs = J.Puzzle.rhythmSegments(pz), n = (pz.seq || []).length;
    var pick = segs.length < 2 ? Promise.resolve([0, n]) : J.UI.choose('小咚鏘：要聽哪一段？', segs.map(function (s, i) {
      return { value: s, text: (i === 0 ? '第一段' : i === 1 ? '第二段' : '第' + (i + 1) + '段') + '（' + (s[1] - s[0]) + ' 步）' };
    }).concat([{ value: [0, n], text: '整首（' + n + ' 步）', primary: true }]));
    return pick.then(function (range) {
      if (!range) return;
      var run = G.rhythmRun(pz);
      if (!done) J.Puzzle.rhythmReplay(run);
      run.board = range[1]; run.boardRange = range;   // 譜板保留到踩對第一步或離開房間
      G.rhythmLog = (G.rhythmLog || []).concat(['play:' + pz.id + ':' + range.join('-')]);   // 測試用
      if (!scene || !scene.rhythmDemo) return;
      G.busy = true;   // 只鎖播放這幾秒
      return scene.rhythmDemo(pz, range[0], range[1]).catch(function () {}).then(function () { G.busy = false; if (scene.rhythmRefresh) scene.rhythmRefresh(pz); });
    });
  };
  /** 走進一塊踏板（「從踏板外走進來」才算一步；MapScene.rhythmArrive 判斷） */
  G.rhythmPad = function (pz, pad, scene) {
    var st = G.state, run = G.rhythmRun(pz), snd = J.Puzzle.rhythmSound(pad);
    var cap = J.Puzzle.rhythmCaption(pad);
    if (!J.Puzzle.solved(st, pz.id) && !J.Puzzle.puzzleReady(st, G.data.quests, pz)) {
      J.Audio.play('rhythm', snd);
      if (scene && scene.rhythmFlash) scene.rhythmFlash(pz, pad, 'on');
      G.rhythmLog = (G.rhythmLog || []).concat(['locked:' + pz.id]);
      if (!run.lockedTold) { run.lockedTold = true; J.UI.toast('小咚鏘被擺錘卡住，現在不會出題。先去停下滴答號吧！', 4000); }
      return Promise.resolve('locked');
    }
    var r = J.Puzzle.rhythmStep(st, scene ? scene.map : G.mapScene.map, pz, run, pad);
    G.rhythmLog = (G.rhythmLog || []).concat([pz.id + ':' + pad.color + ':' + r.result]);   // 測試用
    if (r.result === 'free') { J.Audio.play('rhythm', snd); if (scene && scene.rhythmFlash) scene.rhythmFlash(pz, pad, 'on'); return Promise.resolve('free'); }
    if (r.result === 'wrong') {   // 譜板不收（照 02 第 5.2 節：保留到踩對第一步或離開房間）
      J.Audio.play('rhythm', 'pu');
      if (scene && scene.rhythmFlash) { scene.rhythmFlash(pz, pad, 'wrong'); scene.rhythmRefresh(pz); }
      if (scene && scene.rhythmCaption) scene.rhythmCaption('噗！從第 1 步重來');
      return G.say(pz.dialog_reset, [{ who: 'agu', text: '咕，從頭再來一次。' }]).then(function () { return 'wrong'; });
    }
    J.Audio.play('rhythm', snd);
    run.board = 0; run.boardRange = null;   // 踩對第一步後譜板收起來
    if (scene && scene.rhythmFlash) { scene.rhythmFlash(pz, pad, 'on'); scene.rhythmRefresh(pz); }
    if (scene && scene.rhythmCaption) scene.rhythmCaption(cap + '　第 ' + r.lit + '／' + pz.seq.length + ' 步 ✔');
    if (r.result === 'ok') return Promise.resolve('ok');
    G.busy = true;
    var fx = scene && scene.rhythmWin ? scene.rhythmWin(pz) : Promise.resolve();
    return fx.catch(function () {}).then(function () { G.busy = false; return G.puzzleSolved(pz, scene); }).then(function () { return 'solved'; });
  };
  /**
   * 第 4 章水草配對（type:'plant'）、台車分數配對（type:'cart'）。和節奏地板一樣，進度只放記憶體（G._mech），
   * 換圖、讀檔（MapScene.create 呼叫 G.mechResetAll）就回到「還沒開始」；解開的旗標存檔，門不會關回去。
   */
  G.mechResetAll = function () { G._mech = { plant: {}, cart: {} }; };
  G.plantRun = function (pz) {
    if (!G._mech) G.mechResetAll();
    return G._mech.plant[pz.id] || (G._mech.plant[pz.id] = J.Puzzle.plantRunNew(pz));
  };
  G.cartRun = function (pz) {
    if (!G._mech) G.mechResetAll();
    return G._mech.cart[pz.id] || (G._mech.cart[pz.id] = J.Puzzle.cartRunNew(pz));
  };
  /** 水草架、舊工具間：第一次看播告示原句（同一格的告示），然後把那裡的水草全部拿起來 */
  G.plantSource = function (pz, src, scene) {
    if (G.blocked()) return Promise.resolve();
    var run = G.plantRun(pz);
    if (J.Puzzle.solved(G.state, pz.id)) { J.UI.toast('水草閘已經打開了，水草都在槽裡。', 2500); return Promise.resolve('done'); }
    run.told = run.told || {};
    var map = scene && scene.map, note = map && (map.notes || []).filter(function (n) { return n.x === src.x && n.y === src.y; })[0];
    var first = !run.told[src.id] && note && note.dialog;
    run.told[src.id] = true;
    return (first ? G.say(note.dialog, []) : Promise.resolve()).then(function () {
      var got = J.Puzzle.plantPick(pz, run, src.id);
      G.plantLog = (G.plantLog || []).concat(['pick:' + src.id + ':' + got.length]);   // 測試用
      if (scene && scene.plantRefresh) scene.plantRefresh(pz);
      if (!got.length) { J.UI.toast('這裡沒有水草了。', 2200); return 'empty'; }
      J.Audio.play('select');
      var hand = J.Puzzle.plantPotsAt(pz, run, 'hand').length;
      // v0.7.3：定稿台詞 dialog_pick（{n}＝這次拿幾盆、{n2}＝手上共幾盆）；資料沒有時用原本的提示字
      if (!pz.dialog_pick) { J.UI.toast('拿起 ' + got.length + ' 盆水草（手上有 ' + hand + ' 盆）。走到水草槽旁按 Ⓐ 放進去。', 3500); return 'picked'; }
      return G.say(pz.dialog_pick, [{ who: 'narrator', text: '拿起了 {n} 盆水草，手上一共有 {n2} 盆。' }], { n: got.length, n2: hand }).then(function () { return 'picked'; });
    });
  };
  /** 水草槽、台車做到一半離開地圖會從頭再來（進度只在記憶體）：這一輪第一次做對後，阿咕說一次 */
  function mechLeaveWarn(run) {
    if (run.warned) return Promise.resolve();
    run.warned = true;
    return G.say(null, [{ who: 'agu', text: '咕，離開的話，這裡要從頭再來喔。' }]);
  }
  /** 水草槽：選手上的一盆放進去（打倒軋軋號以前鎖住） */
  G.plantSlot = function (pz, slot, scene) {
    if (G.blocked()) return Promise.resolve();
    var st = G.state, run = G.plantRun(pz);
    if (J.Puzzle.solved(st, pz.id)) { J.UI.toast('水草閘已經打開了。', 2200); return Promise.resolve('done'); }
    var pg = G.puzzleGate(pz);
    if (pg.locked) return pg.locked.then(function () { return 'locked'; });
    if (pg.intro) return pg.intro.then(function () { return G.plantSlot(pz, slot, scene); });
    var inSlot = J.Puzzle.plantInSlot(pz, run, slot);
    var hand = J.Puzzle.plantPotsAt(pz, run, 'hand');
    if (inSlot) { J.UI.toast((slot.label || '這個槽') + '已經放好水草了。', 2500); return Promise.resolve('taken'); }
    if (!hand.length) {
      if (!pz.dialog_empty) { J.UI.toast('手上沒有水草。先去拿水草盆吧！', 3000); return Promise.resolve('empty'); }
      return G.say(pz.dialog_empty, [{ who: 'agu', text: '咕，手上沒有水草喔，先去拿水草盆吧。' }]).then(function () { return 'empty'; });
    }
    var ask = scene && scene.plantAsk ? scene.plantAsk(pz, slot, hand)
      : J.UI.choose((slot.label || '水草槽') + '：' + (slot.text || '') + '　要放哪一盆？', hand.map(function (p) { return { value: p.id, text: p.label }; }));
    return ask.then(function (potId) {
      if (!potId) return 'cancel';
      var r = J.Puzzle.plantPlace(st, pz, run, slot, potId);
      G.plantLog = (G.plantLog || []).concat([slot.n + ':' + potId + ':' + r]);   // 測試用
      if (scene && scene.plantRefresh) scene.plantRefresh(pz);
      if (r === 'wrong') { J.Audio.play('wrong'); return G.say(pz.dialog_reset, [{ who: 'narrator', text: '水草輕輕浮起來，飄回水草架上。' }]).then(function () { return 'wrong'; }); }
      if (r === 'ok') {
        J.Audio.play('select');
        var left = (pz.slots || []).filter(function (s) { return !J.Puzzle.plantInSlot(pz, run, s); }).length;
        // v0.7.3：定稿台詞 dialog_one（{n}＝還有幾個空槽）。放完最後一盆走 'solved'，只播 dialog_done，不會播「還有 0 個」
        if (!pz.dialog_one) { J.UI.toast('水草穩穩地站在槽裡了。還有 ' + left + ' 個槽是空的。', 3000); return 'ok'; }
        return G.say(pz.dialog_one, [{ who: 'narrator', text: '放對了！還有 {n} 個槽是空的。' }], { n: left }).then(function () { return mechLeaveWarn(run); }).then(function () { return 'ok'; });
      }
      if (r === 'solved') return G.puzzleSolved(pz, scene).then(function () { return 'solved'; });
      return r;
    });
  };
  /** 台車軌道起點：選一台還沒推上去的台車推上這條軌道 */
  G.cartStart = function (pz, track, scene) {
    if (G.blocked()) return Promise.resolve();
    var st = G.state, run = G.cartRun(pz), P = J.Puzzle, unit = pz.unit || '箱';
    if (P.solved(st, pz.id)) { J.UI.toast('三台台車都停好了，軌道門開著。', 2500); return Promise.resolve('done'); }
    var pg = G.puzzleGate(pz);
    if (pg.locked) return pg.locked.then(function () { return 'locked'; });
    if (pg.intro) return pg.intro.then(function () { return G.cartStart(pz, track, scene); });
    if (run.on[track.n]) { J.UI.toast('軌道 ' + track.n + ' 已經停好台車了。', 2500); return Promise.resolve('taken'); }
    var left = P.cartsLeft(pz, run);
    var msg = '軌道 ' + track.n + ' 的終點牌寫「' + P.mixedText(track.whole, track.num, track.den) + ' ' + unit + '」。要把哪一台台車推上去？';
    return J.UI.choose(msg, left.map(function (c) { return { value: c.id, text: '台車' + c.id + '：' + P.fracText(c.num, c.den) + ' ' + unit }; })).then(function (cid) {
      if (!cid) return 'cancel';
      var cart = (pz.carts || []).filter(function (c) { return c.id === cid; })[0];
      var r = P.cartPush(st, pz, run, track.n, cid);
      G.cartLog = (G.cartLog || []).concat([track.n + ':' + cid + ':' + r]);   // 測試用
      if (r !== 'ok' && r !== 'wrong' && r !== 'solved') return r;
      G.busy = true;
      var fx = scene && scene.cartFx ? scene.cartFx(pz, cart, track, r !== 'wrong') : Promise.resolve();
      return fx.catch(function () {}).then(function () {
        G.busy = false;
        if (scene && scene.cartRefresh) scene.cartRefresh(pz);
        if (r === 'wrong') { J.Audio.play('wrong'); return G.say(pz.dialog_reset, [{ who: 'narrator', text: '台車「咕嚕咕嚕」滑回起點了。' }]).then(function () { return 'wrong'; }); }
        if (r === 'ok') {
          J.Audio.play('select');
          // v0.7.3：定稿台詞 dialog_one（{n}＝還剩幾台）。推完最後一台走 'solved'，只播 dialog_done
          if (!pz.dialog_one) { J.UI.toast('台車' + cid + '停在軌道 ' + track.n + ' 的終點了！', 3000); return 'ok'; }
          return G.say(pz.dialog_one, [{ who: 'narrator', text: '台車停在終點了！還剩 {n} 台台車要推。' }], { n: P.cartsLeft(pz, run).length }).then(function () { return mechLeaveWarn(run); }).then(function () { return 'ok'; });
        }
        return G.puzzleSolved(pz, scene).then(function () { return 'solved'; });
      });
    });
  };
  /** 拉桿：拉開捷徑（雙向）並存檔 */
  G.leverPull = function (pz, scene) {
    if (G.blocked()) return Promise.resolve();
    var pg = J.Puzzle.solved(G.state, pz.id) ? {} : G.puzzleGate(pz);
    if (pg.locked) return pg.locked;
    if (!J.Puzzle.leverPull(G.state, pz)) { J.UI.toast('拉桿已經拉下來了，門開著。', 2500); return Promise.resolve(); }
    G.save(true);
    J.Audio.play('warp');
    scene.refreshGates(); scene.refreshV06();
    // v0.7.1：拉桿本身是迷宮委託的完成條件（maze.done＝這支拉桿的旗標，例：第 3 章 M5 北口拉桿、第 4 章 M5 側門拉桿）→ 拉完就跑迷宮檢查，
    // 不用等走出去換圖才完成。台北章 TD1、第 2 章 ND2 的拉桿不是任何迷宮委託的 maze.done，行為照舊
    var endsMaze = Object.keys(G.data.quests).some(function (id) { var q = G.data.quests[id]; return q.kind === 'maze' && q.maze && q.maze.done && q.maze.done.flag === pz.id; });
    // v0.7.17：拉完就完成委託、委託有自己的結束台詞（例 D_C03_TUNNEL_END「嘎——北邊的鐵柵打開了」）→ 拉桿沒寫 dialog_done 時不先播通用的「喀啦！門打開了。」
    return (endsMaze && !pz.dialog_done ? Promise.resolve() : G.say(pz.dialog_done, [{ who: 'narrator', text: '喀啦！門打開了。' }])).then(function () {
      J.UI.toast('捷徑打開了，以後可以從這裡進出。（已存檔）', 4000);
      if (endsMaze) return G.checkMaze(scene);
    });
  };
  /** 休息點：回滿體力、存檔、迷宮裡這一層野怪重生 */
  G.restUse = function (rest, scene) {
    if (G.blocked()) return Promise.resolve();
    var o = J.Puzzle.restOpts(scene.map, rest), st = G.state;
    return J.UI.confirm('在「' + (rest.label || '休息點') + '」休息嗎？' + (o.heal ? '（回滿體力' + (o.save ? '、存檔' : '') + '）' : ''), '休息', '等一下').then(function (y) {
      if (!y) return;
      if (o.heal) J.Character.restoreFull(st, G.data);
      if (o.save && scene.p) J.Character.setInn(st, scene.mapId, scene.p.tx, scene.p.ty);
      if (o.respawn) scene.respawnAll();
      G.restLog = (G.restLog || []).concat([scene.mapId]);   // 測試用
      G.refreshHud();
      G.save(true);
      J.Audio.play('heal');
      return G.say(rest.dialog || 'D_REST', [{ who: 'narrator', text: '休息了一下，體力都回來了。' + (o.save ? '（已存檔）' : '') }]);
    });
  };
  /** 調查隱藏區：U 格變可走、永遠開著；隱藏寶箱出現 */
  G.investigate = function (hd, scene) {
    if (G.blocked()) return Promise.resolve();
    var r = J.Puzzle.investigate(G.state, G.data.quests, hd);
    if (r === 'locked') return G.say(hd.dialog_before, [{ who: 'agu', text: '這裡好像怪怪的……' }]);
    if (r === 'already') { if (hd.dialog_again) return G.say(hd.dialog_again, []); J.UI.toast('後面有一條小路。', 2000); return Promise.resolve(); }   // 整合：01b 再次調查
    G.save(true);
    G.hiddenLog = (G.hiddenLog || []).concat([hd.id]);   // 測試用
    J.Audio.play('warp');
    // B4 整合2（隱藏區障礙設計 5-2-3）：先播障礙移開的演出（期間鎖操作），演出完才解除封鎖、播對話
    var BF = J.BattleFlow, reduce = !!(BF && BF.reduceMotion && BF.reduceMotion(G.state.settings, BF.systemReducedMotion()));
    G.busy = true;
    var fx = scene.openHiddenFx ? scene.openHiddenFx(hd, reduce) : Promise.resolve();
    return fx.catch(function () {}).then(function () {
      G.busy = false;
      if (scene.sys && scene.sys.isActive()) scene.refreshV06();
      return G.say(hd.dialog, [{ who: 'agu', text: '這裡藏著一條小路！' }]);
    });
  };
  /** 惡作劇寶箱（冷笑話卡）、機關寶箱：直接開，不出題 */
  G.openChestFree = function (chest, scene) {
    var st = G.state, lvl = st.player.level;
    var o = J.Chests.open(st, chest, G.data.quests, G.data);
    if (!o.ok) return;
    scene.setChestOpen(chest.id);
    G.jingle('chest', null, 'chest');
    if (J.Puzzle.chestKind(chest) === 'prank') {
      J.Puzzle.jokeGet(st, chest.joke);
      G.save();
      // 第 3 章：惡作劇寶箱有自己的開箱台詞（chests[].dialog，例 D_C03_PRANK_K01）→ 先播再給卡
      var showJoke = function () { J.UI.banner('寶箱裡是一張怪盜的冷笑話卡！'); setTimeout(function () { J.PuzzleUI.jokes(G, chest.joke); }, 600); };
      if (chest.dialog && G.data.dialogs && G.data.dialogs[chest.dialog]) G.say(chest.dialog, []).then(showJoke); else showJoke();
    } else {
      var parts = [];
      if (o.gold) parts.push('金幣 +' + o.gold);
      if (o.item) parts.push('得到「' + ((G.data.items[o.item] || {}).name || o.item) + '」');
      J.UI.banner('機關寶箱打開了！' + parts.join('、'));
      G.save();
    }
    G.refreshHud();
    o.quests.forEach(function (qr) { G.questDone(qr.id, qr, scene, st.player.level - lvl); });
  };
  /** 時光機關、回程光圈（events[]）：播對話 → 傳送 */
  /** 整合6：這個地點存在而且能站（Character.validPlace＋地圖格子可走） */
  G.validDest = function (loc) { return J.Character.validPlace(loc, G.data.maps, function (m, x, y) { return J.World.isWalkable(G.data.tilesets, m, x, y); }); };
  /** 測試模式和 opts.debug 略過進度檢查，仍驗證落點。 */
  G.warp = function (ev, scene, opts) {
    scene = scene || G.mapScene;
    if (G.warping || !scene) return Promise.resolve();
    // 整合6（審查第 2 輪）：照 requires 檢查；目的地不存在或不能站就回 start_map
    var wt = J.Puzzle.warpTarget(ev, G.state, G.data.quests, G.validDest, G.data.startMap, !!(opts && opts.debug));
    if (!wt.ok) { console.warn('[傳送] 條件不成立，不傳送：', ev && ev.id); return Promise.resolve(false); }
    if (wt.reason === 'fallback') console.warn('[傳送] 目的地無效，改回起點：', ev.id, ev.to, ev.tx, ev.ty);
    // v0.7.11：傳送事件有寫 ask（選單台詞）→ 退回一格、先問再走（第 8 章渡輪）；沒寫的照舊直接傳送
    if (ev.ask && (window.DIALOG_MENUS || {})[ev.ask]) { if (scene.bounceBack) scene.bounceBack(); return G.say(ev.ask, []); }
    G.warping = true;
    G.warpLog = (G.warpLog || []).concat([ev.id]);   // 測試用
    return G.say(ev.dialog, []).then(function () {
      G.warping = false;
      if (ev.arrive_dialog) G.pendingArrive = ev.arrive_dialog;
      G.pendingWarpInn = ev.inn && !wt.reason ? { to: wt.to.map, inn: ev.inn, state: G.state } : null;
      scene.leaveBy({ to: wt.to.map, tx: wt.to.x, ty: wt.to.y });
    });
  };
  /** 捷運多站選單（出口光圈或站務員） */
  G.mrtMenu = function (src, scene) {
    var lock = J.Puzzle.mrtLockExit(scene.map);
    var onExit = scene.p && J.World.exitAt(scene.map, scene.p.tx, scene.p.ty);
    if (lock && !G.exitOpen(lock)) { if (onExit) scene.bounceBack(); return G.exitLocked(lock); }
    var list = J.Puzzle.mrtStationsFor(G.state, G.data.quests, scene.mapId, src);   // v0.7 第 2 章：站可以帶 requires（烏來要 Q4_C02_S9 接下）；台北章的站沒有 requires，結果不變
    if (J.Chapters && J.Content) J.Chapters.addStation(G, scene.map, list);
    // 第 2 章：條件還沒到的站（requires）顯示成不能搭，選了說明為什麼（對話表有 D_C02_MRT_LOCKED 才這樣；台北章的站沒有 requires，不受影響）
    var lockedDlg = J.Chapters && J.Chapters.CH[2].mrtLocked, all = J.Puzzle.mrtStations ? J.Puzzle.mrtStations(scene.mapId, src) : list;
    if (lockedDlg && G.data.dialogs && G.data.dialogs[lockedDlg] && all.some(function (s) { return list.indexOf(s) < 0; })) {
      list = all.map(function (s) { return list.indexOf(s) >= 0 ? s : Object.assign({}, s, { locked: true }); }).concat(list.filter(function (s) { return all.indexOf(s) < 0; }));
    }
    if (onExit) scene.bounceBack();   // 先退回一格：選「先不搭」時不會一直站在光圈上
    // v0.7.17：站帶 art（例 基隆的港邊公車）→ 選項用那張車子的圖，標題也不放捷運圖示
    var pic = function (s) { return s.art && !s.locked && J.Assets && J.Assets.has(s.art) ? J.Assets.resolveUrl(J.Assets.info(s.art).file) : null; };
    return J.UI.choose((list.some(pic) ? '' : '🚇 ') + (src.station || '捷運站') + '：要搭到哪一站？', list.map(function (s, i) { if (pic(s)) return { value: String(i), text: s.name, img: pic(s) }; return { value: String(i), text: (s.locked ? '🔒 ' : '🚉 ') + s.name + (s.locked ? '（還不能搭）' : '') }; }).concat([{ value: 'no', text: '先不搭' }]), { cancel: false })   // 整合4 D-13：只留「先不搭」一個取消鍵
      .then(function (v) {
        if (v === null || v === undefined || v === 'no') return false;
        var s = list[Number(v)];
        if (!s) return false;
        if (s.locked) return G.say(lockedDlg, []).then(function () { return false; });
        if (J.Chapters && s.chapter >= 2) return G.enterChapter(s.chapter);   // 跨章的站（菁桐、基隆）：chapters.js addStation 加的
        G.mrtLog = (G.mrtLog || []).concat([s.map]);   // 測試用
        if (J.SpecialItems) J.SpecialItems.recordMrt(G.state, s);   // 整合2：回程車票回到最後搭過的捷運站
        G.pendingArrive = G.mrtArriveId(s.map);
        scene.leaveBy({ to: s.map, tx: s.tx, ty: s.ty });
        return true;
      });
  };
  /** v0.7 第 2 章：同圖傳送（maps[].warps，渡輪）：先退回一格 → 問要不要搭 → 淡出 → 到同一張圖的對岸 */
  G.ferry = function (w, scene) {
    if (G.riding) return Promise.resolve(false);
    G.riding = true;
    scene.bounceBack();   // 選「先不搭」時不會一直站在渡船頭
    return J.UI.confirm('⛴️ 要搭' + (w.name || '渡輪') + '嗎？', '搭船', '先不搭').then(function (y) {
      G.riding = false;
      if (!y) return false;
      G.ferryLog = (G.ferryLog || []).concat([{ from: w.at.slice(), to: w.to.slice() }]);   // 測試用
      scene.leaveBy({ to: scene.mapId, tx: w.to[0], ty: w.to[1] });
      return true;
    }, function () { G.riding = false; return false; });
  };
  /** 人現在在哪一章（看地圖；換圖時場景會重用，圖號和實際格子都要符合。打輸回旅店用的 mapChapter 不動） */
  G.hereChapter = function () {
    var scene = G.mapScene;
    if (!scene) return undefined;
    var ch = G.mapChapter && G.mapChapter[scene.mapId], first = chapterOneMaps[scene.mapId];
    return ch || (first && scene.map && scene.map.grid === first.grid ? 1 : undefined);
  };
  /** v0.7.14：這一章現在的「下一步」（沒有進行中的主線、而且這一章有清單才有；否則 null）。寫了 open_chapter 的，那一章進得去才算 */
  G.nextStep = function () {
    var scene = G.mapScene;
    if (!scene) return null;
    var ch = G.hereChapter();
    var steps = ((G.nextSteps && G.nextSteps[ch]) || []).filter(function (s) { return !s.open_chapter || J.Chapters.isOpen(s.open_chapter); });
    var step = J.Puzzle.nextStep(G.state, G.data.quests, steps);
    // here＝人已經在那張圖時改說的話：[{ map, when, goal, hint }]，由上往下第一個成立的
    var here = ((step && step.here) || []).filter(function (x) { return x.map === scene.mapId && J.Puzzle.cond(G.state, G.data.quests, x.when); })[0];
    return here ? Object.assign({}, step, { goal: here.goal, hint: here.hint }) : step;
  };
  /** 問阿咕：第 1 次＝第 1 層提示，再按＝第 2 層；有兩件以上在做時輪流講（J.Puzzle.hintList 的順序） */
  G.askAgu = function () {
    if (G.blocked() || !G.mapScene || J.UI.isOpen()) return Promise.resolve();
    var r = J.Puzzle.hintNext(G.state, G.data.quests, G.mapScene.map, G.nextStep(), function (id) { return J.QuestLog.canComplete(G.state, G.data.quests, id, G.data); }, G.hereChapter());
    G.hintLog = (G.hintLog || []).concat([{ group: r.group, level: r.level }]);   // 測試用
    G.save();
    var id = r.ids[0];
    if (!r.level || !G.data.dialogs[id]) return G.say(null, [{ who: 'agu', text: J.Puzzle.HINT_FALLBACK }]);
    // 答的是支線時，後面補一句主線的下一步（沒有主線在做、這一章又有「下一步」清單時才有）
    var next = r.quest && !r.nextListed && G.nextStep();
    return G.say(id, []).then(function (v) {
      return next ? G.say(null, [{ who: 'agu', text: '咕，主線的下一步也別忘了：' }, { who: 'agu', text: next.goal }]) : v;
    });
  };
  G.openNotebook = function () { if (!G.blocked()) J.PuzzleUI.notebook(G); };

  /** 集章冊（GDD 7.3 C9）的接口：完整畫面下一批做；第一次打開時阿咕說明（D_STAMPBOOK_HINT，冒險手帳的「集章冊」分頁） */
  G.openStampbook = function () { J.Menus.journal(G, { tab: 'lights' }); };
  /** 海圖過場（GDD 7.3 C10 SR_PREVIEW_KEELUNG_NANGAN）的接口：下一批做；現在只記錄並提示 */
  G.chartPreview = function (routeId) {
    G.chartLog = (G.chartLog || []).concat([routeId]);   // 測試用
    J.UI.toast('🚢 海圖預告：基隆港 → 馬祖南竿（過場動畫下一批製作）', 4000);
    return Promise.resolve(true);
  };
  /** 設定頁「再看一次預告」的接口（D_CHART_REPLAY） */
  G.replayChart = function () { return G.say('D_CHART_REPLAY', []).then(function () { return G.chartPreview('SR_PREVIEW_KEELUNG_NANGAN'); }); };
  /** 開船前檢查今天剩下的時間（GDD 1.5：剩不到 3 分鐘不開船，D_SHIP_TIME；海上地圖下一批做） */
  G.canSail = function () {
    var gate = J.Playtime.finalBossGate(G.state.playtime, G.state.settings, Date.now());
    if (typeof gate.minutes === 'number' && gate.minutes < 3) return G.say('D_SHIP_TIME', []).then(function () { return false; });
    return Promise.resolve(true);
  };
  /** 接到頭目委託後，讓頭目出現在地圖上（同一張圖時立刻出現） */
  G.respawnBosses = function () {
    var sc = G.mapScene;
    if (!sc || !sc.p) return;   // 地圖還在載入（create 之前）：建好時 buildMonsters 會自己放頭目
    (sc.map.spawns || []).forEach(function (s) {
      if (!(s.boss && s.quest)) return;
      if (sc.monsters.some(function (m) { return m.spawn === s; })) return;
      if (J.QuestLog.status(G.state, G.data.quests, s.quest) !== 'active' || G.state.bosses[s.monster]) return;
      if (s.requires && J.Puzzle && !J.Puzzle.cond(G.state, G.data.quests, s.requires)) return;   // 整合：出現條件
      var m = G.data.monsters[s.monster];
      if (!m || !sc.textures.exists(J.Assets.texKey(m.sprite))) { sc.scene.restart({ mapId: sc.mapId, x: sc.p.tx, y: sc.p.ty, facing: sc.p.facing }); return; }
      var mob = { spawn: s, mon: m, id: s.monster, idx: 99, active: false, sprite: null, tx: 0, ty: 0, moving: false, nextMove: 0, respawnAt: 0, boss: true };
      sc.placeMonster(mob, false);
      sc.monsters.push(mob);
    });
  };

  G.completeQuest = function (id, scene) {
    var st = G.state, Q = G.data.quests, q = Q[id];
    if (q && q.photo_order && !G.flags()['_photo:' + id] && J.QuestLog.canComplete(st, Q, id, G.data)) {
      return G.photoOrder(id, scene);
    }
    var lvl = st.player.level;
    var r = J.QuestLog.complete(st, Q, id, G.data);
    if (!r.ok) return Promise.resolve();
    return G.questDone(id, r, scene, st.player.level - lvl);
  };

  var photoOrderRun;
  G.photoOrder = function (id, scene) {
    if (photoOrderRun) return photoOrderRun;
    var photo = G.data.quests[id].photo_order;
    function arrange(hint) {
      var right = 0;
      return J.PuzzleUI.photoOrder(photo, function (n) { right = n; }, hint).then(function (result) {
        if (result === 'wrong') {
          return G.say(photo.dialog_wrong, []).then(function () {   // v0.7.15：說出前面排對幾張，不說答案；寫在重開的視窗裡（視窗開著時看不到短訊息）
            return arrange(right ? '前面 ' + right + ' 張排對了，再看看後面。' : '從第 1 張開始，再想一想。');
          });
        }
        if (result !== 'ok') return;
        G.flags()['_photo:' + id] = true;
        G.save();
        return G.completeQuest(id, scene);
      });
    }
    photoOrderRun = G.say(photo.dialog_ask, []).then(function () { return arrange(); }).finally(function () { photoOrderRun = null; });
    return photoOrderRun;
  };

  /** 委託完成後的共同處理：結束對話、獎勵提示、光、點燈、每日任務、結局 */
  G.questDone = function (id, r, scene, levels) {
    var st = G.state, q = G.data.quests[id];
    J.Daily.record(st.daily, 'quest').forEach(function (t) { st.player.coins += t.reward; J.UI.toast('每日小任務完成：「' + t.text + '」金幣 +' + t.reward); });
    if (Array.isArray(q.subjects) && scene && scene.map.lamps) {
      ['國語', '英語', '數學', '自然', '社會'].forEach(function (s) { st.lamps[s] = true; });
      if (scene) scene.updateLamps();
    }
    G.save();
    G.questDoneLog = (G.questDoneLog || []).concat([id]);   // 測試用
    // 第三批：dialog_end → after（Q4_T01_3 捷運路線圖謎題、Q4_T03_1 領角鴞知識卡）→ 獎勵 → 下一步 → 自動開始的委託／片尾
    var after = q.after || {};
    var endId = G.skipEndDialog && G.skipEndDialog === q.dialog_end ? null : q.dialog_end;   // 整合4 D-14：剛播過就不重播
    // v0.7.2：迷宮委託的完成條件就是「看過這段結束台詞」（第 2 章 M4＝_dlg:D_C02_ND2_LOCO）→ 已經播過，完成時不再播第二次
    if (endId && q.maze && q.maze.done && q.maze.done.flag === '_dlg:' + endId) endId = null;
    return (endId ? G.say(endId, []) : Promise.resolve()).then(function () {
      if (scene && scene.checkLit) scene.checkLit();   // v0.7.10：HI3 木漏斗送回（M6 完成、結束台詞播完）→ 當場換成漏斗裝回的背景（map.lit_when）；沒寫 lit_when 的地圖不變
      return after.mrt_puzzle && !G.flags().mrtPuzzle ? G.mrtPuzzle() : null;
    }).then(function () {
      return after.dialog ? G.say(after.dialog, []) : null;
    }).then(function () {
      if (q.follower && scene && scene.refreshFollowers) scene.refreshFollowers();   // 整合：夥伴加入（阿哲）
      return after.then ? G.say(after.then, []) : null;   // 整合：after.then（M6 → 預告卡 D_C01_CARD_NEXT）
    }).then(function () {
      var parts = [];
      if (r.reward.gold) parts.push('金幣 +' + r.reward.gold);
      if (r.reward.exp) parts.push('經驗值 +' + r.reward.exp);
      if (r.reward.item) parts.push('得到「' + ((G.data.items[r.reward.item] || {}).name || r.reward.item) + '」' + (r.reward.item_n > 1 ? ' ×' + r.reward.item_n : ''));
      if (r.reward.stamp) parts.push(/c01/.test(r.reward.stamp) ? '集章冊蓋上文物守護章' : '蓋上北投的印章');
      if (r.reward.title) parts.push('稱號「' + r.reward.title + '」');
      G.jingle('quest_clear', null, 'chest');
      J.UI.banner('委託完成：「' + q.title + '」' + (parts.length ? '\n' + parts.join('、') : ''));
      G.afterReward(levels || 0);
      if (r.reward.light) {
        G.jingle('rare_item', null, 'lamp');
        return G.say('D_LIGHT_GET', [{ who: 'pet', text: '拿回了' + r.reward.light + '之光！' }]).then(function () { J.UI.banner('拿回了「' + r.reward.light + '之光」！'); });
      }
    }).then(function () {
      var ln = J.QuestLog.logNext(st, G.data.quests, id);
      if (ln) J.UI.toast('下一步：' + ln, 6000);
      // v0.7.2：委託完成後 NPC 站位／出現條件重算（以前靠完成時播的結束台詞順便重算；M4 不重播火車頭台詞後，站務員阿伯要等換圖才站到 N04）
      if (scene && scene.refreshNpcShow) scene.refreshNpcShow();
      if (scene && scene.refreshMarkers) scene.refreshMarkers();
      if (q.dialog_ending || q.ending) return G.ending(q);
      return G.startAuto(id, scene);
    }).then(function () { return J.Chapters && J.Chapters.finish(G, id); });
  };

  G.ending = function (q) {
    G.state.ending = true;
    G.save();
    if (G.mapScene && G.mapScene.fireworks) G.mapScene.fireworks();
    G.jingle('ending', null, 'win', 20000);
    J.UI.banner('第一段冒險到這裡。謝謝你的幫忙！');
    return (q.dialog_ending ? G.say(q.dialog_ending, []) : Promise.resolve()).then(function () { J.UI.toast('冒險可以繼續：解委託、練習五科、找方爺爺學新的一課！', 6000); })
      .then(function () { return J.Chapters && J.Chapters.offer(G); });
  };

  /** 旅店住完的台詞：這家店有自己的（map.inn.dialog_rest，而且對話表裡有）就播它，沒有就播共用的 D_INN_REST */
  G.innRestDialog = function (inn) { var d = inn && inn.dialog_rest; return d && G.data.dialogs && G.data.dialogs[d] ? d : 'D_INN_REST'; };
  /** 累倒時阿咕的話：對話表有這一章專用的 D_C0<章>_FAINT（例如 D_C02_FAINT）就播它，沒有就播共用的 D_FAINT（台北章照舊） */
  G.faintDialog = function () {
    var c = G.state && G.state.chapter, d = typeof c === 'number' && c >= 1 ? 'D_C' + ('0' + c).slice(-2) + '_FAINT' : null;
    return d && G.data.dialogs && G.data.dialogs[d] ? d : 'D_FAINT';
  };
  G.enterChapter = function (n) { return J.Chapters && J.Chapters.enter(G, n); };

  /** 答題委託（help）：一題一題問，答完 count 題就完成 */
  G.runHelp = function (id, npc, scene) {
    var st = G.state, Q = G.data.quests, q = Q[id];
    // v0.7.4：答題前置還沒做完（q.help_requires，例 S3 先撿完 5 件垃圾）→ 委託人說要先做什麼，不出題
    if (J.QuestLog.helpReady && !J.QuestLog.helpReady(st, Q, id)) {
      G.helpLockedLog = (G.helpLockedLog || []).concat([id]);   // 測試用
      return G.say(q.help_requires_dialog || null, [{ who: (npc && npc.id && npc.id !== 'agu') ? npc.id : q.giver, text: q.help_requires_text || q.goal || q.title }])
        .then(function () { if (q.hunt && q.hunt.kill) J.UI.toast('進度：' + J.QuestLog.progress(st, Q, id, G.data).text, 3500); });   // v0.7.11：先打怪再出題，和打怪委託一樣顯示打倒幾隻
    }
    var lr = q.level_range || [1, 4];
    var units = q.units || [], nodes = q.nodes || [];
    // 勇者大冒險II（GDD 7.3 C1）：只出這張地圖已開放的節點（mapId → Curriculum）；委託的單元、節點（第三批 nodes）、難度範圍只當偏好
    var sess = J.Session.create(st, G.questions, J.QuestLog.helpSubject(q, 0), {
      mode: 'free', expMult: G.coef(scene.mapId), mapId: scene.mapId,
      prefer: function (x) { return (!units.length || units.indexOf(x.unit) >= 0) && (!nodes.length || nodes.indexOf(J.Curriculum.nodeOf(x)) >= 0) && x.level >= lr[0] && x.level <= lr[1]; }
    });
    function nextQ() {
      // v0.7.8：這個委託已經不是「進行中」（同一個委託開了兩段答題，另一段先答完、完成了）→ 這一段不再出題。
      // 以前會一直出「幫忙 4/3」永遠答不完（第 3 章全流程林大哥 M3 答了 86 題社會）
      if (J.QuestLog.status(st, Q, id) !== 'active') return;
      if (J.QuestLog.canComplete(st, Q, id, G.data)) { G.completeQuest(id, scene); return; }
      var prog = (st.quests[id] || {}).progress || 0;
      var subj = J.QuestLog.helpSubject(q, prog);
      var qq = J.Session.next(sess, Date.now(), { subject: subj });
      if (!qq) { J.UI.toast('「' + subj + '」的題目還在準備中。'); return; }
      J.Quiz.ask({
        session: sess, mode: 'help', state: st, title: q.title, subtitle: '幫忙 ' + (prog + 1) + '/' + J.QuestLog.helpCount(q) + '・' + G.speaker(npc.id).name,
        speaker: G.speaker(npc.id).name,   // 題目情境的說話者換成委託人（不改題庫）
        onSave: function () { G.save(); },
        onRewards: function (res) { G.refreshHud(); if (res) G.afterReward(res.levelsGained); },
        onDone: function (r) {
          if (r.left) { G.save(); J.UI.toast('先休息一下，隨時可以回來繼續幫忙！'); scene.refreshMarkers(); return; }
          if (!r.correct) return;
          J.QuestLog.recordHelp(st, Q, id);
          if (Array.isArray(q.subjects) && scene.map.lamps && scene.map.lamps.some(function (l) { return l.subject === subj; })) {
            st.lamps[subj] = true;
            scene.updateLamps();
            G.jingle('lamp_lit', null, 'lamp');
            J.UI.banner(subj + '燈亮了！');
          }
          G.save();
          nextQ();
        }
      });
    }
    // v0.7.11：q.dialog_quiz＝第 1 題出題前播一次的台詞（第 9 章 S4：打完怪回來，志工說「考考你們」）
    if (q.dialog_quiz && !((st.quests[id] || {}).progress)) return G.say(q.dialog_quiz, []).then(nextQ);
    nextQ();
  };

  // ---------------------------------------------------------------- 寶箱與燈
  G.openChest = function (chest, scene) {
    if (G.blocked()) return;
    var st = G.state;
    if (J.Chests.isOpened(st, chest.id)) { G.say('D_CHEST_DONE', [{ who: 'pet', text: '這個寶箱已經打開過了。' }]); return; }
    if (J.Puzzle && !J.Puzzle.chestNeedsQuestion(chest)) { G.openChestFree(chest, scene); return; }   // v0.6 惡作劇、機關寶箱：不出題
    var spec = J.Chests.questionSpec(chest);
    // v0.7.2 寶箱 2～4 星：有星數（chest.star，第 3 章起）的寶箱依星數換一句（Chests.lockLine）；沒有星數的照舊播 D_CHEST_LOCKED
    var locked = chest.star ? G.say(null, [{ who: 'agu', emotion: '平靜', text: J.Chests.lockLine(chest) }]) : G.say('D_CHEST_LOCKED', [{ who: 'pet', text: J.Chests.lockLine(chest) }]);
    locked.then(function () {
      // 勇者大冒險II（GDD 7.3 C1）：寶箱也只出這張地圖已開放的節點；「寶箱情境的題目」只當偏好
      var sess = J.Session.create(st, G.questions, spec.subject, { mode: 'free', expMult: G.coef(scene.mapId), mapId: scene.mapId, prefer: J.Chests.isChestQuestion });
      var q = J.Session.next(sess, Date.now(), { forceLevel: spec.level, preferType: spec.preferType, levelFirst: spec.levelFirst });
      if (!q) { J.UI.toast('題目還在準備中。'); return; }
      J.Quiz.ask({
        session: sess, mode: 'chest', state: st, title: '寶箱的數字鎖', subtitle: '答對就能打開（可以一直重試）',
        onSave: function () { G.save(); },
        onRewards: function (res) { G.refreshHud(); if (res) G.afterReward(res.levelsGained); },
        onDone: function (r) {
          if (!r.correct) { G.save(); return; }
          var lvl = st.player.level;
          var o = J.Chests.open(st, chest, G.data.quests, G.data);
          if (!o.ok) return;
          scene.setChestOpen(chest.id);
          G.jingle('chest', null, 'chest');
          var parts = [];
          if (o.gold) parts.push('金幣 +' + o.gold);
          if (o.item) parts.push('得到「' + ((G.data.items[o.item] || {}).name || o.item) + '」' + (o.n > 1 ? ' ×' + o.n : ''));
          J.UI.banner('寶箱打開了！' + (parts.length ? parts.join('、') : ''));
          G.refreshHud();
          G.save();
          o.quests.forEach(function (qr) { G.questDone(qr.id, qr, scene, st.player.level - lvl); });
        }
      });
    });
  };

  /** 車站（maps.js 的 station）：打開世界地圖 */
  G.useStation = function (station) {
    if (G.blocked()) return;
    J.Audio.play('select');
    J.UI.toast('🚉 ' + (station.name || '車站') + '：要搭車去哪裡呢？');
    G.openWorldMap();
  };

  /** v0.9.3 面對動物按 A：「哞～」跳出一句話（不能戰鬥） */
  G.animalTalk = function (spec) {
    G.animalSprite = spec.sprite;
    J.Audio.play('select');
    return G.say(spec.dialog, [{ who: 'animal:' + spec.name, text: spec.say }]);   // v0.9.4 台詞在 dialogs.js（水牛：D_ANIMAL_BUFFALO）
  };

  G.inspectLamp = function (lamp, scene) {
    var st = G.state;
    if (st.lamps[lamp.subject]) { G.say('D_LAMP_LIT', [{ who: 'pet', text: lamp.subject + '燈亮亮的，好溫暖！' }]); return; }
    var text = st.lights[lamp.subject] ? '已經拿回' + lamp.subject + '之光了！去找村長點燈吧。' : '這是' + lamp.subject + '燈。要找回「' + lamp.subject + '之光」才能點亮。';
    G.say(null, [{ who: 'pet', text: text }]);
  };

  // 勇者大冒險II（GDD 2.2、7.2 B5）：阿咕是博覽會吉祥物，不做餵食、親密度（三年級版的 G.feedPet 拿掉）

  G.onJobChanged = function () {
    J.Character.clampVitals(G.state, G.data);
    G.refreshHud();
    var sc = G.mapScene;
    if (sc) sc.scene.restart({ mapId: sc.mapId, x: sc.p.tx, y: sc.p.ty, facing: sc.p.facing });
  };

  // ---------------------------------------------------------------- 戰鬥
  /** 最終頭目：五科輪流出題、或在最高等級地圖的頭目（和最終頭目 BGM 同一個判斷） */
  G.isFinalBoss = function (mon, map) { return !!(mon && mon.boss && J.MapInfo.battleBgm(mon, map) === 'final'); };

  /**
   * v0.9.3（老闆核准）最終頭目和每日時間上限：進場前看今天還剩多少時間。
   * 剩 25 分鐘以上（或家長設定不限時）直接進場；剩 10～25 分鐘提醒可能打不完，讓孩子選；不到 10 分鐘不讓進場。
   * 最終頭目重新挑戰時從頭開始（每次進場都是新的一場）。回傳 Promise<boolean>（true＝進場）
   */
  G.finalBossGate = function () {
    var st = G.state, gate = J.Playtime.finalBossGate(st.playtime, st.settings, Date.now());
    G.lastFinalGate = gate;   // 測試用
    if (gate.action === 'go') return Promise.resolve(true);
    if (gate.action === 'ask') {
      return J.UI.confirm('今天剩 ' + gate.minutes + ' 分鐘，可能打不完，要現在挑戰還是明天再來？（沒打完的話，下次要從頭開始喔）', '現在挑戰', '明天再來')
        .then(function (yes) {
          if (!yes) return G.say(null, [{ who: 'pet', text: '好！明天精神飽滿再來挑戰！' }]).then(function () { return false; });
          return true;
        });
    }
    return G.say(null, [{ who: 'pet', text: '今天只剩 ' + gate.minutes + ' 分鐘，打不完的。明天再來挑戰吧！' }]).then(function () { return false; });
  };

  // ---------------------------------------------------------------- BQ2 v0.6 戰鬥（03b R1–R14；規則 battle_v06.js、流程 battle_flow.js）
  /** 怪物資料（帶 id）；沒有這隻回傳 null */
  G.bmon = function (id) { var m = G.data.monsters[id]; return m ? (m.id === id ? m : Object.assign({ id: id }, m)) : null; };
  /** 主角六項能力與衍生值（R3；HP、MP 的上限仍用舊 G.stats，見變更說明「已知限制」） */
  G.stats6 = function () { return J.Character.stats6(G.state, G.data); };
  /** R10 連續超時計數：只放記憶體（03b 第 2 版：不存檔，重開遊戲歸零） */
  G.timeoutWatch = null;
  G.bwatch = function () { if (!G.timeoutWatch) G.timeoutWatch = J.BattleV06.createWatch(); return G.timeoutWatch; };

  /**
   * 開戰。mob＝地圖上碰到的怪物（mob.mon、mob.spawn）；編組照 R1（spawn.group 指定、精英帶 1 隻、頭目單挑＋下一段）。
   * mob.debugGroup＝{ ids, stages }（除錯入口用）
   */
  G.startBattle = function (mob, scene) {
    var map = scene.map, mon = mob.mon, BV = J.BattleV06, BF = J.BattleFlow;
    G.preloadJingles(['victory', 'levelup']);   // v0.6.9 第一場勝利、升級就播預錄短曲
    if (mon && !mon.id && mob.id) mon = Object.assign({ id: mob.id }, mon);
    J.UI.closePassMove();
    var grp = mob.debugGroup || BF.buildGroup(mon, mob.spawn, BF.spawnTable(map.spawns, G.data.monsters), map.chapter || 1, Math.random, G.data.monsters);
    // v0.7.4：一段可以是一組（第 5 章啾啾三兄弟：stages 的那一項是陣列）；曲子、裝飾、預載看每段第一隻（lead）
    var foes = grp.ids.map(G.bmon).filter(Boolean), stages = (grp.stages || []).map(function (s) { return Array.isArray(s) ? s.map(G.bmon).filter(Boolean) : G.bmon(s); }).filter(function (s) { return Array.isArray(s) ? s.length : s; });
    var lead = function (s) { return Array.isArray(s) ? s[0] : s; };
    if (!foes.length) foes = [mon];
    // v0.7.3：頭目第一段開打前補滿體力、魔力（怪物資料 heal_before；第 3、4 章 03_數值.md 2.3「開打前補滿（劇情進場）」）。第二段接著打、不補
    if (foes[0] && foes[0].boss && foes[0].heal_before) { J.Character.restoreFull(G.state, G.data); G.refreshHud(); }
    var nameOf = function (id) { var m = G.bmon(id) || {}; return m.short_name || m.name || id; };
    var b = BV.create(foes, { stages: stages, nameOf: nameOf });
    G.battleCtx = { mob: mob, mon: foes[0], mapId: scene.mapId, over: false, b: null, b6: b, round: null };
    // 第一次遇到這種怪物 → 戰鬥開始前阿咕提醒（dialog_first）；同一場有好幾種時每種各一次
    var F = G.flags(), first = [];
    foes.forEach(function (m) { if (m.dialog_first && !F['met_' + m.id]) { first.push(m.dialog_first); F['met_' + m.id] = Date.now(); } J.Bestiary.seen(G.state, m.id); });
    var chapter = map.chapter || 1, zheFlag = '_zheBattle:' + chapter;
    var zhePrefix = 'D_C' + ('0' + chapter).slice(-2) + '_ZHE_BATTLE_';
    var zheStart = zhePrefix + 'START', zheEnd = zhePrefix + 'END', dialogs = G.data.dialogs || {};
    if (!b.boss && !foes[0].boss && foes[0].kind !== 'elite' && !(mob.spawn && (mob.spawn.boss || mob.spawn.elite)) && !F[zheFlag] &&
        dialogs[zheStart] && dialogs[zheEnd] && J.Puzzle.followers(G.state, G.data.quests).indexOf('classmate') >= 0) {
      first.push(zheStart);
      F[zheFlag] = true;
      G.battleCtx.zheBattleEnd = zheEnd;
    }
    G.battleCtx.firstDialogs = first;
    var bg = G.battleBgFor(foes[0], scene.mapId);
    var firstBgm = J.MapInfo.battleBgm(foes[0], map);
    G.bgm(firstBgm);
    // 第 2 章怪盜頭目：第 2 段的曲子（c02_piao）先下載＋解碼，換段時馬上能從 0 秒播
    G.preloadJingles(stages.map(function (m) { return J.MapInfo.battleBgm(lead(m), map); }).filter(function (id, i, a) { return id !== firstBgm && a.indexOf(id) === i; }));
    scene.scene.sleep();
    J.HUD.show(false);
    Array.prototype.forEach.call(document.querySelectorAll('.map-banner'), function (n) { n.parentNode.removeChild(n); });
    // 整合5：後面幾段的背景裝飾（第二段的怪盜本人）也先載入，換段時才畫得出來
    var decorLater = stages.map(lead).map(function (m) { return m.stage_decor || (m.kind === 'tboss2' ? 'npc_kaito_battle' : null); }).filter(Boolean);
    G.phaser.scene.start('Battle', { foes: G.bsceneFoes(b), bg: bg, preload: stages.map(lead), decor: G.bdecor(b), decorLater: decorLater });
  };
  G.bsceneFoes = function (b) { return b.foes.map(function (f) { return { slot: f.slot, mon: f.mon, label: f.label, hp: f.hp, maxHp: f.maxHp }; }); };
  /** 第二段怪盜本人（背景裝飾，不能選）：怪物資料 stage_decor 優先；怪盜第二段預設 npc_kaito_battle（沒有圖就不顯示） */
  G.bdecor = function (b) { var m = b.foes[0] && b.foes[0].mon; return (m && m.stage_decor) || (b.kind === 'tboss2' ? 'npc_kaito_battle' : null); };

  /** 戰鬥背景：怪物或 maps.js 指定的名稱有對應的 bb_ 圖就用；否則用 config.js 的地圖對照表；再不行用別名 */
  G.battleBgFor = function (mon, mapId) {
    var have = J.Assets.art().battle, map = G.data.maps[mapId] || {};
    var cands = [mon.battle_bg, map.battle_bg, C.BATTLE_BG_BY_MAP[mapId], C.BATTLE_BG_ALIAS[map.battle_bg], 'grass'];
    for (var i = 0; i < cands.length; i++) if (cands[i] && have[cands[i]]) return cands[i];
    return C.BATTLE_BG_BY_MAP[mapId] || 'grass';
  };

  G.battleSceneReady = function (bscene) {
    var ctx = G.battleCtx, st = G.state, mon = ctx.mon, b = ctx.b6;
    ctx.scene = bscene;
    ctx.b = b;
    ctx.ob = J.Battle.create(mon);   // 切片的技能效果狀態（增益、停止次數、防護、不倒祈願）沿用舊 Battle 的 fx；數值規則一律走 BattleV06
    ctx.subjects = G.battleSubjects(mon, ctx.mapId);
    ctx.sess = J.Session.create(st, G.questions, ctx.subjects[0] || mon.subject || '數學', {
      mode: 'free', noRepeat: true, expMult: 1, deferExp: true,   // 經驗值到戰鬥結束才結算（R14 沒有地圖係數）
      mapId: ctx.mapId,
      filter: function (x) { return !J.Chests.isChestQuestion(x); }
    });
    ctx.qn = 0;
    G.battleUI(ctx);
    G.btarget();
    var intro = Promise.resolve();
    (ctx.firstDialogs || []).forEach(function (id) { intro = intro.then(function () { return G.say(id, []); }); });
    if (mon.boss && mon.dialog_before) intro = intro.then(function () { return G.say(mon.dialog_before, []); });
    if (mon.boss) intro = intro.then(function () {
      ctx.examText = J.Curriculum.examText(ctx.mapId, mon.short_name || mon.name);
      return G.say(null, [{ who: 'agu', text: ctx.examText }]);
    });
    intro.then(function () {
      var names = b.foes.map(function (f) { return f.label; }).join('、');
      var cheer = J.BattleV06.bossCheerMultiplier(b, G.bmode(), st.bossLosses) > 1;
      // D3（老闆 12-12）：同一場、答題時間是「標準」時，阿咕接著提醒可以請爸媽調成「寬鬆」；同一頭目只說一次，打贏清掉
      var relax = cheer && J.BattleV06.relaxedTip(b, G.bmode(), st.bossLosses, st.flags);
      if (relax) { st.flags = st.flags || {}; st.flags[J.BattleV06.relaxedTipKey(b)] = true; ctx.relaxedTip = true; }
      var cheerLine = cheer ? J.UI.h('div', {}, [J.UI.h('div', { text: '阿咕：別急，這次我幫你多爭取一點時間！' })].concat(relax ? [J.UI.h('div.agu-relaxed', { text: '阿咕：' + J.BattleV06.AGU_RELAXED.text })] : [])) : null;
      G.bmsg((mon.boss ? '頭目「' + mon.name + '」' : names) + '出現了！' + (mon.boss ? '（不能逃跑）' : '') + (J.BattleV06.showCursor(b.foes) ? '　點敵人（或按 ← →）可以換目標。' : ''), cheerLine);
      setTimeout(G.bround, relax ? 4400 : cheer ? 2400 : 600);
    });
  };

  /** 戰鬥的 DOM 介面 */
  G.battleUI = function (ctx) {
    var h = J.UI.h;
    var top = h('div.win.battle-top');
    var status = h('div.win.status');
    var msg = h('div.win.msg', { 'aria-live': 'polite' });
    var cmds = h('div.win.cmds', { role: 'group', 'aria-label': '戰鬥指令' });
    var ui = h('div.battle-ui.bq2-battle', {}, [status, msg, cmds]);
    var wrap = h('div', {}, [top, ui]);
    ctx.ui = J.UI.open(wrap, { modal: false, escClose: false, label: '戰鬥' });
    ctx.el = { top: top, status: status, msg: msg, cmds: cmds };
    // 左右鍵換目標（只在等玩家下指令時）
    ctx.onKey = function (e) {
      if (!ctx.awaiting || document.querySelector('.win.quiz') || document.querySelector('.dialog')) return;
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      var alive = J.BattleV06.aliveFoes(ctx.b); if (alive.length < 2) return;
      var i = alive.map(function (f) { return f.slot; }).indexOf(ctx.b.target);
      i = (i + (e.key === 'ArrowRight' ? 1 : alive.length - 1)) % alive.length;
      G.bselectTarget(alive[i].slot);
      e.preventDefault();
    };
    document.addEventListener('keydown', ctx.onKey);
    G.brender();
  };

  /** 玩家選目標（點敵人、左右鍵）；點到停機的改回預設 */
  G.bselectTarget = function (slot) {
    var ctx = G.battleCtx; if (!ctx || !ctx.b || ctx.over || ctx.won) return;
    var t = J.BattleV06.selectTarget(ctx.b, slot);
    G.btarget();
    var f = ctx.b.foes.filter(function (x) { return x.slot === t; })[0];
    if (f && ctx.awaiting) G.bmsg('目標：' + f.label + '。按「攻擊」或「技能」出手！');
  };
  G.btarget = function () {
    var ctx = G.battleCtx; if (!ctx || !ctx.scene || !ctx.b) return;
    ctx.scene.setTarget(ctx.b.target, J.BattleV06.showCursor(ctx.b.foes) && (!ctx.b.boss || ctx.b.bossGroup));
  };

  G.brender = function (healed) {
    var ctx = G.battleCtx, st = G.state, s = G.stats(), s6 = G.stats6(), b = ctx.b, h = J.UI.h;
    var pct = function (a, m) { return Math.max(0, Math.min(100, Math.round(a / m * 100))); };
    ctx.el.top.innerHTML = '';
    var bs = J.BattleFlow.bossStatus(b);
    if (bs) {
      var f0 = b.foes[0];
      // 整合9（QA D-35）：名稱和段數分兩行（直放時不會斷在「第 2／段」中間）；兩行都是整塊，不折行
      ctx.el.top.appendChild(h('div.boss-phase', {}, bs.total > 1 ? [h('div.bp-name', { text: f0.mon.name, style: { whiteSpace: 'nowrap' } }), h('div.bp-stage', { text: ('　第 ' + bs.stage + ' 段／共 ' + bs.total + ' 段').trim(), style: { whiteSpace: 'nowrap' } })]
        : [h('div.bp-name', { text: f0.mon.name, style: { whiteSpace: 'nowrap' } })]));
      var hb = b.bossGroup ? { hp: b.stageInfo.hp, maxHp: b.stageInfo.max } : f0;   // v0.7.4：多隻段落顯示合計體力
      var hpPct = hb.hp > 0 ? Math.max(1, pct(hb.hp, hb.maxHp)) : 0;
      ctx.el.top.appendChild(h('span.bar.boss', { role: 'progressbar', 'aria-label': f0.mon.name + ' 的體力', 'aria-valuenow': String(hpPct), style: { width: '220px' } }, [h('i', { style: { width: hpPct + '%' } })]));
      if (!b.over && bs.held) ctx.el.top.appendChild(h('div.small.boss-need', { text: '撐住了！再答對 ' + bs.need + ' 題' + (bs.stage < bs.total ? '就能識破' : '就能打倒') }));
      ctx.el.top.hidden = false;
    } else ctx.el.top.hidden = true;
    ctx.el.status.innerHTML = '';
    var guard = J.SpecialItems ? J.SpecialItems.guardMult(st) : 1;   // v0.7.11：吃了加防禦的食物 → 顯示加成後的數字和「↑」（傷害也是用這個算）
    var heroLine = h('div', { html: '<b style="color:#ffd34d">' + J.UI.esc(st.player.name) + '</b>　等級 ' + st.player.level + '<span class="small bq2-stat">　攻擊力 ' + s6.ATK
      + '<span class="bq2-defense">' + '　防禦力 ' + (guard > 1 ? Math.round(s6.PDEF * guard) + '↑' : Math.round(s6.PDEF)) + '</span>' + '</span>' });
    var enchant = ctx.ob.fx.enchant;
    if (enchant) heroLine.appendChild(h('span.small', { text: '　附魔 ' + ELEM_ICON[enchant.elem] + enchant.elem + ' ×' + enchant.left }));
    ctx.el.status.appendChild(heroLine);
    var gain = healed > 0 ? h('b', { text: ' ＋' + healed, style: { color: '#7cfc8a', textShadow: '0 0 5px #308b45' } }) : null;
    ctx.el.status.appendChild(h('div', {}, ['體力 ', h('span.bar.hp', { role: 'progressbar', 'aria-label': '體力' }, [h('i', { style: { width: pct(st.player.hp, s.maxHp) + '%' } })]), ' ' + st.player.hp + '/' + s.maxHp, gain]));
    ctx.el.status.appendChild(h('div', {}, ['魔力 ', h('span.bar.mp', { role: 'progressbar', 'aria-label': '魔力' }, [h('i', { style: { width: pct(st.player.mp, s.maxMp) + '%' } })]), ' ' + st.player.mp + '/' + s.maxMp]));
    if (ctx.scene) b.foes.forEach(function (f) { ctx.scene.setHp(f.slot, f.hp, f.maxHp); });
  };

  G.bmsg = function (text, node) { var c = G.battleCtx; if (c && c.el) { c.el.msg.textContent = text; if (node) c.el.msg.appendChild(node); } };

  // ---------- 回合（R2；規格第 0 節）
  /** 新的一回合：比速度決定誰先，再照步驟走 */
  G.bround = function () {
    var ctx = G.battleCtx; if (!ctx || ctx.over || ctx.won || !ctx.b || ctx.b.over) return;
    var s = G.stats(), s6 = G.stats6();
    var order = J.BattleV06.turnOrder(ctx.b, s6.AGI, !!(s.trait && s.trait.first));
    ctx.round = J.BattleFlow.newRound(ctx.round, order);
    ctx.roundLog = (ctx.roundLog || []).concat([order]);   // 測試用
    if (order === 'enemy' && ctx.round.n > 0) G.bmsg('敵人比較快，先出手了！');
    G.bstep();
  };
  G.bstep = function () {
    var ctx = G.battleCtx; if (!ctx || ctx.over || ctx.won || ctx.leaving || !ctx.b || ctx.b.over) return;   // 5-3 D-05：逃跑成功後（leaving）不再進下一步
    var step = J.BattleFlow.nextStep(ctx.round);
    if (step === 'end') { G.bround(); return; }
    if (step === 'enemy') { setTimeout(G.benemyTurn, ctx.round.i === 1 ? 700 : 300); return; }
    G.bcommands(true);
  };

  /** 整合4：敵方回合時指令框顯示「敵人行動中…」（螢幕閱讀器會念）；輪到玩家時 bcommands(true) 會清掉換回指令 */
  G.bwaiting = function (text) {
    var ctx = G.battleCtx; if (!ctx || !ctx.el || !ctx.el.cmds) return;
    ctx.el.cmds.innerHTML = '';
    ctx.el.cmds.appendChild(J.UI.h('div.small.cmd-wait', { role: 'status', 'aria-live': 'polite', text: text || '敵人行動中…' }));
  };
  G.bcommands = function (on) {
    var ctx = G.battleCtx, h = J.UI.h, s = G.stats(), b = ctx.b;
    ctx.el.cmds.innerHTML = '';
    ctx.awaiting = !!on;
    if (!on) return;
    var has = s.skills && s.skills.length;
    var atk = h('button.primary', { onclick: function () { G.battack('attack'); } }, ['⚔️ 攻擊']);
    ctx.el.cmds.appendChild(atk);
    ctx.el.cmds.appendChild(h('button.skill-open', { disabled: !has, title: has ? '選一個技能，答對才會發動' : '見習冒險者 Lv4 會學到第一個技能', onclick: G.bskills }, ['✨ 技能']));
    ctx.el.cmds.appendChild(h('button', { onclick: G.bitems }, ['🎒 道具']));
    ctx.el.cmds.appendChild(h('button', { disabled: b.boss, onclick: G.bflee }, ['🏃 逃跑']));
    if (!ctx.el.msg.textContent || /出手了|防禦|擋|打中|閃開|Miss|沒打到|動不了/.test(ctx.el.msg.textContent)) {
      var tf = b.foes.filter(function (f) { return f.slot === b.target; })[0];
      G.bmsg('輪到你了！' + (tf && J.BattleV06.showCursor(b.foes) && (!b.boss || b.bossGroup) ? '目標：' + tf.label + '（點敵人可以換）' : ''));
    }
    setTimeout(function () { atk.focus(); }, 30);
  };

  /** 技能的小圖示（48 號 2.6：用特效類型的小圖示，不另外畫） */
  G.skillIcon = function (sk) { return J.SkillFx && J.SkillFx.icon ? J.SkillFx.icon(sk) : '✨'; };
  var ELEM_ICON = { 金: '🪙', 木: '🌳', 水: '💧', 火: '🔥', 土: '🪨', 風: '🌪️', 光: '☀️', 闇: '🌙' };
  G.skillLabel = function (sk) {
    return sk.name + (sk.elem ? ' ' + ELEM_ICON[sk.elem] + sk.elem : '') + (sk.target === 'all' ? '・全體' : '');
  };
  var SKILL_WHY = { mp: '魔力不夠', stun: '這場已經停過一次', armed: '已經在身上了' };

  /** 技能清單：魔力不夠變灰；答錯不扣魔力 */
  G.bskills = function () {
    var ctx = G.battleCtx, h = J.UI.h, s = G.stats(), st = G.state;
    ctx.el.cmds.innerHTML = '';
    var first = null;
    (s.skills || []).forEach(function (sk) {
      var c = J.Battle.canUseSkill(ctx.ob, sk, st.player.mp), why = c.ok ? '' : (SKILL_WHY[c.reason] || '');
      var btn = h('button.skill-btn', { disabled: !c.ok, 'data-skill': sk.id, title: (sk.desc || '') + (why ? '（' + why + '）' : ''),
        onclick: function () { G.battack('skill', sk); } },
        [h('span.skill-icon', { 'aria-hidden': 'true', text: G.skillIcon(sk) }), ' ' + G.skillLabel(sk) + '（魔力 ' + sk.mp + '）' + (why ? '・' + why : '')]);
      if (c.ok && !first) first = btn;
      ctx.el.cmds.appendChild(btn);
    });
    var back = h('button.ghost', { onclick: function () { G.bcommands(true); } }, ['返回']);
    ctx.el.cmds.appendChild(back);
    G.bmsg('選一個技能。答對才會發動，答錯不扣魔力。');
    setTimeout(function () { (first || back).focus(); }, 30);
  };

  /**
   * 勇者大冒險II（GDD 7.4 D5）這場戰鬥輪流出題的科目：
   *   頭目（或有 subjects 的怪物）：subjects（沒寫時五科）裡、這張地圖現在有題目可出的科目，輪流；
   *   一般怪物：怪物的科目是偏好——這張地圖有那一科的題目就出那一科，沒有就由 Session 換科目。
   *   BQ2（03b R9）：科目不綁怪物；沒寫 subject 的怪物照這張地圖開放的科目輪流。
   */
  G.battleSubjects = function (mon, mapId) {
    var have = J.Curriculum.subjectsFor(G.questions, G.state, mapId);
    if (mon.boss || (mon.subjects && mon.subjects.length) || !mon.subject) {
      var list = (mon.subjects && mon.subjects.length ? mon.subjects : J.Curriculum.SUBJECTS).filter(function (s) { return have.indexOf(s) >= 0; });
      return list.length ? list : have.slice();
    }
    return [mon.subject];
  };
  G.bsubject = function () {
    var ctx = G.battleCtx, mon = ctx.mon, list = ctx.subjects || (mon.subjects && mon.subjects.length ? mon.subjects : [mon.subject]);
    if (list.length && list[0]) return list[ctx.qn % list.length];
    return mon.subject || '數學';
  };
  G.bfoe = function (slot) { var b = G.battleCtx.b; return b.foes.filter(function (f) { return f.slot === slot; })[0] || null; };
  G.bmode = function () { return G.state.settings.answerTime || 'standard'; };

  /** 主角出手：答一題（星數＝目標怪物的星數範圍均勻抽一次；03b 第 2 版 R9） */
  G.battack = function (kind, sk) {
    var ctx = G.battleCtx, st = G.state, s = G.stats(), b = ctx.b, BV = J.BattleV06;
    var skill = kind === 'skill' ? (sk || s.skill) : null;
    if (skill && !J.Battle.canUseSkill(ctx.ob, skill, st.player.mp).ok) return;
    var subject = skill && skill.subject ? skill.subject : G.bsubject();
    var tgt = G.bfoe(BV.pickTarget(b.foes, b.target));
    var star = BV.rollStar(tgt ? tgt.mon : ctx.mon, Math.random);
    var q = J.Session.next(ctx.sess, Date.now(), { subject: subject, forceLevel: star });
    ctx.awaiting = false;
    if (!q) {
      // GDD 3.3 硬規則 2：範圍裡一題都沒有 → 不用答題的普通攻擊（技能不發動、不扣魔力），絕不出範圍外的題目
      if (G.DEBUG) console.error('[課程] ' + ctx.mapId + ' 沒有可出的題目（' + subject + '）：改成普通攻擊。開放的節點：', J.Curriculum.poolFor(ctx.mapId));
      ctx.qn++;
      ctx.plainAttacks = (ctx.plainAttacks || 0) + 1;   // 測試用
      G.bcommands(false);
      G.bmsg('（這裡的題目還在準備中，先用普通攻擊！）');
      var L = BV.timeLimitSec(1, 'standard', 1);
      setTimeout(function () { G.bresolve('attack', null, { subject: subject, level: 1 }, { correct: true, elapsedMs: L * 1000, limitMs: L * 1000 }); }, 500);
      return;
    }
    ctx.qn++;
    G.bcommands(false);
    var timerMs = Math.round(BV.timeLimitSec(q.level, G.bmode(), (s.timeMult || 1) * (ctx.ob.timeBuff || 1) * J.Battle.nextTimeMult(ctx.ob)) * 1000);
    J.Quiz.ask({
      session: ctx.sess, mode: 'battle', state: st, timerMs: timerMs,
      title: skill ? '技能「' + skill.name + '」' : '⚔️ 攻擊！', subtitle: '目標：' + (skill && skill.target === 'all' ? '全體敵人' : skill && skill.target === 'self' ? '自己' : (tgt ? tgt.label : ctx.mon.name)),
      onSave: function () { G.save(); },
      onRewards: function (res) { G.refreshHud(); if (res) G.afterReward(res.levelsGained); },
      onDone: function (r) { if (!r.left) J.BattleFlow.noteAnswer(G.bwatch(), r); G.bresolve(kind, skill, q, r); }
    });
  };

  /** 主角那一題答完（R5–R8、R13） */
  G.bresolve = function (kind, skill, q, r) {
    var ctx = G.battleCtx, st = G.state, s = G.stats(), s6 = G.stats6(), b = ctx.b, sc = ctx.scene, BV = J.BattleV06, BF = J.BattleFlow;
    var trait = s.trait || {};
    G.brender();
    if (!r.correct) {
      J.Session.abandon(ctx.sess);
      b.chain = BV.chainNext(b.chain, { type: r.timeout ? 'timeout' : 'miss' });   // R5：答錯、超時清掉相生紀錄
      G.bmsg(r.timeout ? '時間到！這一擊沒打出去……' : '沒打中……');
      setTimeout(G.bstep, 700);
      return;
    }
    var favored = skill && skill.subject ? true : q.subject === s.favored;
    var use = null, opt = { hits: 1, mult: 1, noCrit: false, sureCrit: false }, pre = [];
    var tgt = G.bfoe(BV.pickTarget(b.foes, b.target));
    var all = skill && skill.target === 'all' && ['hit', 'hit_weak', 'weaken'].indexOf(skill.eff) >= 0;
    if (skill) {
      st.player.mp = Math.max(0, st.player.mp - (skill.mp || 0));   // 答對才扣魔力
      use = J.Battle.useSkill(ctx.ob, skill, { maxHp: s.maxHp, timerOff: J.Battle.timerOff(G.bmode()), trait: trait });
      if (all) use.slots = BV.aliveFoes(b).map(function (f) { return f.slot; });
      else if (skill.target === 'one' && tgt) use.slots = [tgt.slot];
      ctx.lastSkill = { id: skill.id, eff: use.eff, attack: use.attack, counted: !!use.counted, heal: use.heal || 0 };   // 測試用
      ctx.skillLog = (ctx.skillLog || []).concat([skill.id]);
      var fx = ctx.ob.fx || {};
      if (use.stunned && tgt) tgt.stun = 1;                                           // 停止：打在目標身上（新引擎的 foe.stun）
      if (fx.weak > 0 && tgt) {
        (all ? BV.aliveFoes(b) : [tgt]).forEach(function (f) { f.weak = fx.weak; f.weakM = fx.weakM; });
        fx.weak = 0;
      }
      G.bmsg(G.skillIcon(skill) + ' ' + skill.name + '！');
      if (!use.attack) {
        if (use.heal) st.player.hp = Math.min(s.maxHp, st.player.hp + use.heal);
        if (b.boss) BV.heroAttack(b, 1, function () { return 0; });   // R13：回復、防護答對也算 1 題
        G.skillFx(skill, use, function () {
          G.brender(); G.refreshHud();
          G.bmsg(G.skillText(skill, use));
          setTimeout(G.bstep, 600);
        });
        return;
      }
      opt = { hits: use.hits, mult: use.mult, noCrit: use.noCrit, sureCrit: use.sureCrit };
      if (use.stunned) pre.push((tgt ? tgt.label : '') + '麻麻的，下一次不能攻擊！');
      if (use.picked) pre.push('表演抽到：' + (use.picked[0] === 'heal' ? '回復' : '大攻擊') + '！');
    }
    var buff = BF.consumeBuffs(ctx.ob.fx);
    if (buff.used.indexOf('power') >= 0) { ctx.powerUsed = (ctx.ob.fx && ctx.ob.fx.powerM) || J.Battle.OFF_SONG_POWER; pre.push('鼓舞的力量！'); }
    if (buff.used.indexOf('charge') >= 0) pre.push('蓄滿力氣的一擊！');
    if (buff.used.indexOf('up') >= 0) pre.push('力量湧上來了！');
    var enchant = !skill && ctx.ob.fx && ctx.ob.fx.enchant;   // 技能重編 N2：附魔只給普通攻擊，蓋過武器屬性
    var atkElem = skill ? skill.elem : (enchant ? enchant.elem : s6.elem);
    var elems = skill && skill.eff === 'multi' && skill.arg && skill.arg.elems;
    var prevElem = b.chain, lastElem = null, pet = 0;
    var limitSec = (r.limitMs || 0) / 1000, elapsed = (r.elapsedMs || 0) / 1000;
    var infos = [], prevMon = b.foes[0].mon, stageMons = b.stages.map(function (g) { return g[0]; });
    var res = BV.heroAttack(b, opt.hits, function (foe, i) {
      var elem = (elems && elems[i]) || atkElem;
      var hs = BF.heroStrike({ hero: s6, trait: trait, foe: foe, star: q.level || 1, elapsed: elapsed, limit: limitSec, favored: favored, favMult: s.favoredMult,
        p: opt.mult * buff.mult, magic: !!(skill && skill.kind === 'magic'), elem: elem, prevElem: prevElem, phantom: !!trait.chain, boss: b.boss,
        jobMult: (trait.power || 1) * (s.dmgMult || 1) * (b.boss && trait.bossDmg ? trait.bossDmg : 1), rand: Math.random(), sureCrit: opt.sureCrit, noCrit: opt.noCrit });
      lastElem = elem;
      if (!all) prevElem = elem;
      if (trait.petHit && Math.random() < trait.petHit) { hs.damage += Math.round(s6.ATK * 0.5); pet++; }
      infos.push({ slot: foe.slot, hs: hs });
      return hs.damage;
    }, all);
    b.chain = BV.chainNext(b.chain, { type: 'hit', elem: lastElem });
    ctx.lastAttack = { parts: res.parts, infos: infos, stage: res.stage, need: res.need, skill: skill ? skill.id : null };   // 測試用
    var anyCrit = infos.some(function (x) { return x.hs.crit; });
    var fb = infos.length ? BF.elemFeedback(infos[0].hs.elemMult) : null;
    var msg = pre.slice();
    var dealt = res.parts.reduce(function (a, p) { return a + BV.shownDamage(p); }, 0);   // v0.7.8：訊息和飄字用同一個數字（真的扣掉的血）
    var groupHit = all && res.parts.length > 1;
    msg.push((anyCrit ? '爆擊！' : '') + (groupHit ? '打中 ' + res.parts.length + ' 隻，共' : fb ? fb.text : '') + '造成 ' + dealt + ' 點傷害！');
    if (skill && skill.elem && infos.some(function (x) { return x.hs.elemMult < 1; })) msg.push('被抵抗了！可以換別的屬性或普通攻擊。');   // SK10 A
    if (pet) msg.push('阿咕也追擊了！');
    var healed = 0;
    if (use && use.drain !== undefined && res.parts.length) {
      healed = Math.max(0, Math.min(s.maxHp - st.player.hp, Math.max(1, Math.round(dealt * use.drain))));   // N1：不超過最大體力、不乘回復特性
      st.player.hp += healed;
      if (healed) msg.push('偷回 ' + healed + ' 點體力！');
    }
    if (enchant && res.parts.length && --enchant.left === 0) {
      ctx.ob.fx.enchant = null;
      msg.push(enchant.elem === '火' ? '劍上的火熄了。' : '劍上的附魔結束了。');
    }
    if (infos.length && BF.lvDiffText(infos[0].hs.lvd)) msg.push('（' + BF.lvDiffText(infos[0].hs.lvd) + '：先練功再來會更好打）');
    res.killed.forEach(function (sl) { var f = G.bfoe(sl); if (f && !(b.boss && res.nextStage)) msg.push(f.label + '被打倒了！'); });
    if (res.stage === 'held') msg.push(prevMon.name + '撐住了！再答對 ' + res.need + ' 題' + (res.nextStage || b.stage + 1 < b.stages.length ? '就能識破！' : '就能打倒！'));
    var play = function (done) {
      function show(p, i) {
        var inf = infos[i] ? infos[i].hs : {};
        sc.hitEffect(p.slot, BV.shownDamage(p), !!inf.crit, { elem: BF.elemFeedback(inf.elemMult || 1), chain: inf.chainMult > 1, lvd: BF.lvDiffText(inf.lvd), enchant: enchant && enchant.elem });
        sc.setHp(p.slot, G.bfoe(p.slot) ? G.bfoe(p.slot).hp : 0, G.bfoe(p.slot) ? G.bfoe(p.slot).maxHp : 1);
        if (p.killed && (!b.boss || b.bossGroup)) sc.downEffect(p.slot);
      }
      if (groupHit) { res.parts.forEach(show); done(); return; }
      var i = 0;
      (function next() {
        if (i >= res.parts.length) { done(); return; }
        show(res.parts[i], i);
        i++;
        setTimeout(next, res.parts.length > 1 ? 320 : 0);
      })();
    };
    var finish = function () {
      G.brender(healed); G.btarget(); G.bmsg(msg.join(' '));
      if (healed) sc.healEffect();
      var dl = BF.bossDialogs(res, prevMon, res.nextStage ? stageMons[b.stage + 1] : null);
      // v0.7.11：體力打光但答對題數還不夠（撐住了）→ 播頭目自己的台詞 dialog_retry，再繼續出題；每一段只播一次
      if (res.stage === 'held' && prevMon.dialog_retry && ctx.retrySaid !== prevMon.id) { ctx.retrySaid = prevMon.id; dl.push({ id: prevMon.dialog_retry, kind: 'retry' }); }
      var chain = Promise.resolve();
      dl.forEach(function (d) {
        chain = chain.then(function () {
          if (d.kind === 'phase') sc.phaseEffect();
          if (d.kind === 'reveal') {
            ctx.revealed = true; G.bmsg('被識破了！'); J.UI.banner('🔍 識破了！', 'rage-banner');
            // 第 2 章怪盜頭目：下一段換曲時，識破演出一開始就把第 1 段在 0.5 秒內淡出（識破對話期間不放戰鬥曲）；同一首的頭目照舊不停
            var nx = stageMons[b.stage + 1];
            if (nx && J.MapInfo.battleBgm(nx, G.mapScene && G.mapScene.map) !== G.currentBgm) { G.stopBgm(500); G.preloadCue(nx); }
          }
          return G.say(d.id, []);
        });
      });
      if (res.nextStage) {
        chain.then(function () { return G.bnextStage(); });
        return;
      }
      if (b.over) { setTimeout(G.bvictory, 700); return; }
      chain.then(function () { setTimeout(G.bstep, dl.length ? 200 : 600); });
    };
    G.brender();
    if (skill) G.skillFx(skill, use, function () { play(finish); }); else play(finish);
  };

  /** 頭目換段（R13）：主角 HP、MP 不補；敵人換成下一段；從新的一回合開始 */
  G.bnextStage = function () {
    var ctx = G.battleCtx, b = ctx.b;
    J.BattleV06.nextStage(b);
    if (ctx.ob && ctx.ob.fx) ctx.ob.fx.stunUsed = 0;   // 整合3（審查 S-2，03b R13 換段第 4 點）：停止技能的每場 1 次重算
    ctx.mon = b.foes[0].mon;
    ctx.stageLog = (ctx.stageLog || []).concat([ctx.mon.id]);   // 測試用
    // 第 2 章怪盜頭目：第 2 段是另一首（c02_piao）→ 從 0 秒播（前 3.24 秒前奏是接口）；同一首的頭目（台北章等）不重播
    var stageBgm = J.MapInfo.battleBgm(ctx.mon, G.mapScene && G.mapScene.map);
    if (stageBgm !== G.currentBgm) { G.stopBgm(300); G.bgm(stageBgm); }
    return new Promise(function (resolve) {
      ctx.scene.stageEffect(G.bsceneFoes(b), G.bdecor(b), function () {
        G.brender(); G.btarget();
        G.bmsg('第二段開始！' + ctx.mon.name + '出現了！（你的體力不會補滿，小心！）');
        ctx.round = null;
        setTimeout(G.bround, 900);
        resolve();
      });
    });
  };

  /** 技能特效（M3：JQ.SkillFx 程式畫；可跳過、減少動態效果）。沒有特效模組時直接往下 */
  G.skillFx = function (skill, use, done) {
    var sc = G.battleCtx && G.battleCtx.scene;
    if (J.SkillFx && sc && J.SkillFx.play) { J.SkillFx.play(sc, skill, use, done); return; }
    if (sc && use && (use.heal || use.eff === 'revive' || use.eff === 'guard')) sc.healEffect();
    done();
  };

  /** 不造成傷害的技能答對後的訊息 */
  G.skillText = function (skill, use) {
    var ctx = G.battleCtx, t = G.bfoe(J.BattleV06.pickTarget(ctx.b.foes, ctx.b.target)), name = t ? t.label : ctx.mon.name, a = skill.arg || {}, n = skill.name + '！';
    switch (use.eff) {
      case 'heal': return n + '體力回復了 ' + use.heal + ' 點。';
      case 'revive': return n + '這場累倒時，會馬上站起來。';
      case 'guard': return n + '接下來被打 ' + (a.t || 1) + ' 次，傷害變成一半。';
      case 'weaken': return n + (skill.target === 'all' && J.BattleV06.aliveFoes(ctx.b).length > 1 ? '全體敵人' : name) + '變沒力氣了（' + (a.t || 1) + ' 次）。';
      case 'enchant': return n + '接下來 ' + a.t + ' 次普通攻擊帶' + a.elem + '屬性。';
      case 'stun': return use.stunned ? n + name + '下一次不能攻擊！' : n + '這場已經停過一次，沒有效果。';
      case 'atk_up': return n + '接下來 ' + (a.t || 1) + ' 次攻擊變強了！';
      case 'charge': return n + '下一次攻擊會變超強！';
      case 'time_up': return use.offPower ? n + '接下來答對 ' + (a.t || 1) + ' 次，傷害變成 ' + use.offPower + ' 倍。' : n + '接下來 ' + (a.t || 1) + ' 題的時間變長了' + (a.atk ? '，也打得比較痛' : '') + '。';
      default: return n;
    }
  };

  // ---------- 敵方回合（R9–R12）：還活著的敵人一起出手，合併成一題防禦題
  G.benemyTurn = function () {
    var ctx = G.battleCtx; if (!ctx || ctx.over || ctx.won || ctx.leaving || ctx.b.over) return;
    var b = ctx.b, BV = J.BattleV06;
    G.bcommands(false);
    G.bwaiting();   // 整合4（UI 工程師回報）：敵方回合指令框不要空白
    var plan = BV.enemyPlan(b, G.bmode(), Math.random, G.state.bossLosses);
    ctx.lastPlan = plan;   // 測試用
    if (!plan.question) { G.bmsg('敵人都動不了！'); setTimeout(G.bstep, 800); return; }
    var names = plan.attackers.map(function (a) { var f = G.bfoe(a.slot); return f ? f.label + (a.skill && f.mon.skill ? '（' + f.mon.skill.name + '）' : '') : ''; }).filter(Boolean);
    G.bmsg('⚠️ ' + names.join('、') + (plan.attackers.length > 1 ? '一起' : '') + '攻過來了！答對題目來防禦——答得越快，受傷越少！');
    var q = J.Session.next(ctx.sess, Date.now(), { subject: G.bsubject(), forceLevel: plan.question.star });
    if (!q) {   // 範圍裡沒有題目：照「答對、用了一半時間」算（輕傷），不出範圍外的題目
      setTimeout(function () { G.bdefend(plan, { correct: true, elapsedMs: plan.question.limitMs * 0.6, limitMs: plan.question.limitMs }); }, 900);
      return;
    }
    ctx.qn++;
    // v0.7.6 讀秒閃避：倒數條旁顯示的機率用這回合出手者裡最難閃的那一擊（命中加成最大）
    var dodgeHit = Math.max.apply(null, plan.attackers.map(function (a) { var f = G.bfoe(a.slot); return BV.attackHit(f && f.mon, a.skill); }));
    setTimeout(function () {
      if (G.battleCtx !== ctx || ctx.over || ctx.leaving) return;   // 5-3 D-05：等出題的 0.9 秒裡已經逃開／結束 → 不可在地圖上跳出防禦題
      J.Quiz.ask({
        session: ctx.sess, mode: 'battle', state: G.state, timerMs: plan.question.limitMs,
        title: '🛡️ 防禦！', subtitle: names.join('、'), defense: true, dodgeHit: dodgeHit,
        hintText: '答得越快，越容易閃開！沒閃開也會傷得比較輕。',
        onSave: function () { G.save(); },
        onRewards: function (res) { G.refreshHud(); if (res) G.afterReward(res.levelsGained); },
        onDone: function (r) { if (!r.left) J.BattleFlow.noteAnswer(G.bwatch(), r); if (!r.correct) J.Session.abandon(ctx.sess); G.bdefend(plan, r); }
      });
    }, 900);
  };

  /** 防禦題答完 → 五種受傷程度（R11）、閃避（R12）、每隻分開算傷害 */
  G.bdefend = function (plan, r) {
    var ctx = G.battleCtx, st = G.state, s = G.stats(), s6 = G.stats6(), b = ctx.b, BV = J.BattleV06, BF = J.BattleFlow;
    var trait = s.trait || {}, fx = ctx.ob.fx || {};
    var limitSec = plan.question.sec;
    // 職業特性（切片沿用）：答錯時舞者閃避、搞笑藝人逗笑
    if (!r.correct && trait.evade && Math.random() < trait.evade) { G.bmsg('輕巧一轉，閃過了全部的攻擊！'); setTimeout(G.bstep, 900); return; }
    if (!r.correct && trait.laugh && Math.random() < trait.laugh) { G.bmsg('敵人笑到忘了攻擊！'); setTimeout(G.bstep, 900); return; }
    // 整合3（審查 S-3，技術長裁定照 03b 第 671 行「保留不改」）：答題時間關閉時，弓箭手每場可以閃過一次答錯後的攻擊
    if (!r.correct && J.Battle.dodgeOnWrong(ctx.ob, st.settings.answerTime, s.timeMult)) { G.bmsg('看準了時機，閃過了這次攻擊！'); setTimeout(G.bstep, 900); return; }
    var guardM = fx.guard > 0 ? fx.guardM : 1;
    var hurt = BV.enemyResolve(b, plan, { correct: !!r.correct, elapsed: (r.elapsedMs || 0) / 1000, limit: limitSec },
      { pdef: s6.PDEF * (J.SpecialItems ? J.SpecialItems.guardMult(st) : 1), heroAgi: s6.AGI,   // 整合2：艋舺糕餅 防禦 +20%
        taken: trait.dmgTaken, guardM: guardM, rng: Math.random, varyRng: Math.random, dodgeRng: Math.random });   // v0.7.6 讀秒閃避
    if (fx.guard > 0 && hurt.total > 0) fx.guard -= 1;
    var txt = BF.defenseText(hurt, function (sl) { var f = G.bfoe(sl); return f ? f.label : ''; });
    ctx.lastHurt = { tier: hurt.tier, total: hurt.total, hits: hurt.hits, title: txt.title };   // 測試用
    ctx.tierLog = (ctx.tierLog || []).concat([hurt.tier]);   // 測試用
    var hh = J.Battle.heroHurt(st, hurt.total);
    var revived = hh.ko ? J.Battle.tryRevive(ctx.ob, st, s.maxHp) : 0;
    ctx.scene.hurtEffect(plan.attackers.map(function (a) { return a.slot; }), hurt.dodgedAll ? 'miss' : hurt.tier);
    var dodgedSlots = hurt.hits.filter(function (x) { return x.dodged; }).map(function (x) { return x.slot; });
    if (dodgedSlots.length && ctx.scene.dodgeEffect) ctx.scene.dodgeEffect(dodgedSlots);   // v0.7.6：閃過的那幾隻頭上跳「閃開了！」
    G.brender(); G.refreshHud();
    var h = J.UI.h;
    var node = h('div.bq2-tier.' + txt.cls + (txt.lines.length >= 5 ? '.bq2-tier-group' : ''), {}, [h('b', { text: txt.icon + ' ' + txt.title }), h('span.small', { text: '（' + txt.spec + '）' }),
      h('div.small', { text: txt.lines.join('　') + (hurt.total ? '　合計受到 ' + hurt.total + ' 點傷害' : '') + (guardM < 1 && hurt.total ? '（防護擋住了一半）' : '') })]);
    G.bmsg('', node);
    if (revived) { ctx.scene.healEffect(); node.appendChild(h('div.small', { text: '不倒祈願！又站起來了（體力 ' + revived + '）！' })); }
    ctx.scene.tierBanner(txt);
    if (hh.ko && !revived) { setTimeout(G.bko, 1400); return; }
    setTimeout(G.bstep, 1500);
  };

  /** v0.7.17 戰鬥道具清單的小圖（和背包同一張）；沒有圖就回 null，只寫字 */
  function itemPic(h, it, id) {
    var html = J.Assets && J.Assets.domIcon ? J.Assets.domIcon(it.sprite || ('item_' + id), { size: 22, label: it.name, alt: '' }) : '';
    return /^<img/.test(html) ? h('span.item-ic', { html: html }) : null;
  }
  G.bitems = function () {
    var ctx = G.battleCtx, st = G.state, D = G.data, h = J.UI.h;
    var usable = Object.keys(st.inventory).filter(function (id) { var it = D.items[id]; return it && st.inventory[id] > 0 && it.type === 'consumable' && (it.heal > 0 || it.mp > 0); });
    ctx.el.cmds.innerHTML = '';
    if (!usable.length && !(J.SpecialItems && J.SpecialItems.battleList(st, window.ITEMS || {}, ctx.b).length)) { G.bmsg('沒有可以用的道具。'); }   // 整合2：只有煙霧彈時不說沒有道具
    else G.bmsg('要用哪一個道具？');   // v0.7.11：開場那句很長，看清單時換成短的，訊息框才不會變高、蓋住敵人
    var rows = J.SpecialItems ? J.SpecialItems.rows(st, D.items, window.ITEMS || {}, usable) : usable.map(function (id) { return { id: id, count: st.inventory[id] }; });   // v0.7.11：同名同效果合成一列
    rows.forEach(function (row) {
      var id = row.id, it = D.items[id];
      ctx.el.cmds.appendChild(h('button', { onclick: function () {
        var r = J.Character.useItem(st, id, D);
        if (!r.ok) { G.bmsg(r.reason === 'full' ? '體力是滿的，不用吃喔。' : '現在不能用。'); return; }
        ctx.b.chain = J.BattleV06.chainNext(ctx.b.chain, { type: 'item' });   // R5：用道具清掉相生紀錄
        ctx.scene.healEffect();
        G.brender(); G.refreshHud();
        G.bmsg('用了' + it.name + '，體力回復 ' + r.healed + ' 點！');
        G.bcommands(false);
        setTimeout(G.bstep, 800);
      } }, [it.name + ' ×' + row.count, itemPic(h, it, id), row.brief ? h('span.item-fx', { text: row.brief }) : null]));
    });
    G.bspecialItems(h);   // 整合2：煙霧彈
    ctx.el.cmds.appendChild(h('button.ghost.item-back', { onclick: function () { G.bmsg(''); G.bcommands(true); } }, ['返回']));   // v0.7.11：item-back＝這是道具清單（style.css 讓框不長高、裡面捲動，返回一直看得到）
    ctx.el.cmds.scrollTop = 0;
    var f = ctx.el.cmds.querySelector('button'); if (f) f.focus();
  };

  /** 整合2：戰鬥道具清單加上煙霧彈（一般戰鬥逃跑一定成功；頭目戰按了只提示、不消耗） */
  G.bspecialItems = function (h) {
    var ctx = G.battleCtx, st = G.state, SI = J.SpecialItems;
    if (!SI || !ctx) return;
    var list = SI.battleList(st, window.ITEMS || {}, ctx.b), okOf = {};
    list.forEach(function (r) { okOf[r.id] = r.ok; });
    SI.rows(st, G.data.items, window.ITEMS || {}, list.map(function (r) { return r.id; })).forEach(function (row) {   // v0.7.11：各章的煙霧彈效果一樣 → 一列
      var it = G.data.items[row.id] || { name: row.id };
      ctx.el.cmds.appendChild(h('button', { onclick: function () {
        var r = SI.useSmoke(st, window.ITEMS || {}, row.id, ctx.b);
        if (!r.ok) { G.bmsg(SI.REASON_TEXT[r.reason] || '現在不能用。'); return; }
        G.bcommands(false);
        G.state.stats.battles.fled = (G.state.stats.battles.fled || 0) + 1;
        G.smokeLog = (G.smokeLog || []).concat([row.id]);   // 測試用
        G.bmsg('噗！白煙冒出來，趁機逃開了！');
        G.refreshHud();
        ctx.leaving = true;
        setTimeout(function () { G.bend('fled'); }, 700);
      } }, [it.name + ' ×' + row.count + (okOf[row.id] ? '' : '（頭目戰不能用）'), itemPic(h, it, row.id)]));
    });
  };

  /** 整合2：地圖選單用特殊道具（回程車票、艋舺糕餅）。回 { ok, text } */
  G.useSpecial = function (id) {
    var SI = J.SpecialItems, st = G.state, raw = window.ITEMS || {}, scene = G.mapScene;
    if (!SI) return { ok: false, text: '現在不能用。' };
    var kind = SI.kindOf(SI.effectOf(raw, id)), inBattle = !!(G.battleCtx && !G.battleCtx.over);
    var r;
    if (kind === 'ticket') {
      r = SI.useTicket(st, raw, id, { inBattle: inBattle, map: scene && scene.map, valid: G.validDest });   // 整合6：目的地要存在、能站
      if (!r.ok) return { ok: false, text: SI.REASON_TEXT[r.reason] || '現在不能用。' };
      G.save();
      G.ticketLog = (G.ticketLog || []).concat([r.to.map]);   // 測試用
      if (scene) scene.leaveBy({ to: r.to.map, tx: r.to.tx, ty: r.to.ty });
      return { ok: true, close: true, text: '🎫 搭上捷運，回到' + (r.to.name || '捷運站') + '。' };
    }
    if (kind === 'guard') {
      r = SI.useGuard(st, raw, id, { inBattle: inBattle });
      if (!r.ok) return { ok: false, text: SI.REASON_TEXT[r.reason] || '現在不能用。' };
      G.save();
      return { ok: true, text: '🛡️ 用了' + ((G.data.items[id] || {}).name || '點心') + '，接下來 ' + r.battles + ' 場戰鬥防禦變強！' };
    }
    if (kind === 'smoke') return { ok: false, text: SI.REASON_TEXT['not-battle'] };
    return { ok: false, text: '現在不能用。' };
  };

  G.bflee = function () {
    var ctx = G.battleCtx;
    G.bcommands(false);
    var tr = G.stats().trait || {};
    ctx.b.chain = J.BattleV06.chainNext(ctx.b.chain, { type: 'flee' });
    if (J.Battle.tryFlee(ctx.b.boss, null, !!tr.fleeSure)) {   // 船員：逃跑一定成功
      G.state.stats.battles.fled = (G.state.stats.battles.fled || 0) + 1;
      G.bmsg('順利逃開了！');
      ctx.leaving = true;   // 5-3 D-05：等 0.7 秒結束的期間，已排好的敵方回合不可再出題
      setTimeout(function () { G.bend('fled'); }, 700);
    } else {
      G.bmsg('逃不掉！');
      setTimeout(G.bstep, 700);   // R17-24：逃跑失敗時敵人照 R9 出手（回合本來就有敵方步驟）
    }
  };

  /**
   * 第三批（GDD 4.4）：委託素材（monsters.js drops[].quest）只在那個委託進行中、還沒收集夠的時候掉。回傳掉落表過濾過的怪物（不改原資料）
   */
  G.questDrops = function (mon) { return J.QuestLog.questDrops(G.state, G.data.quests, mon, { map: G.battleCtx ? G.battleCtx.mapId : (G.mapScene && G.mapScene.mapId) }); };   // 整合2：帶地圖（drops[].maps）
  /** v0.7 第 2 章：拿到道具時立的旗標／變數（目前只有第 2 章草稿資料 ITEM_ON_GET_C02_DRAFT 有規則；台北章沒有規則，不受影響） */
  /** v0.7.4 第 5 章：打倒計數 hunt（S1／S2 打倒 3 隻發條小麻雀）。mons＝這場打倒的怪物，mapId＝在哪張圖打。回傳 [{id, have, need}] */
  G.huntKills = function (mons, mapId) {
    var out = [];
    if (!J.QuestLog.onMonsterDefeated) return out;
    (mons || []).forEach(function (m) { if (m) out = out.concat(J.QuestLog.onMonsterDefeated(G.state, G.data.quests, m.id, mapId)); });
    return out.filter(function (k, i) { return !out.slice(i + 1).some(function (o) { return o.id === k.id; }); });   // 同一個委託只留最後一筆
  };
  G.itemGot = function (it) { return J.QuestLog.itemGot ? J.QuestLog.itemGot(G.state, it, G.itemOnGet) : null; };

  /**
   * v0.7 第 2 章 C03／C04（只在 debug.loadCh02Draft 載入白模時呼叫）：把 battle_ch02_draft.js 併進這次開遊戲的資料。
   * 怪物、任務掉落物 → G.data；各圖 spawns、battle_bg、chapter → 白模地圖；第 2 章 4 個節點與 88 題 → 課程表與 G.questions（台北章地圖的出題池不變）
   */
  G.applyCh02Battle = function (win, maps) { return G.applyChapterBattle(win, maps, 2); };
  /** 第 n 章的道具表併進 G.data.items（進那一章時、或讀檔時背包裡有那一章的道具）。
   *  原始資料也併進 window.ITEMS：煙霧彈、3 場防禦的食物要讀原始的 effect（SpecialItems），少了這步背包沒有「使用」、戰鬥清單也沒有 */
  G.addChapterItems = function (win, n) {
    var raw = win['ITEMS_C' + ('0' + n).slice(-2) + '_DRAFT'] || {}, items = J.World.normalizeItems(raw);
    win.ITEMS = win.ITEMS || {};
    Object.keys(raw).forEach(function (id) { G.data.items[id] = items[id]; win.ITEMS[id] = raw[id]; });
  };
  /** 各章通用（第 n 章的鍵名 MONSTERS_C0n_DRAFT…）；課程表疊在「已經疊過前面幾章」的表上，先載第 2 章再載第 3 章兩章的節點都在 */
  G.applyChapterBattle = function (win, maps, n) {
    var C = 'C' + ('0' + n).slice(-2), w = function (k) { return win[k + '_' + C + '_DRAFT']; };
    if (!w('MONSTERS')) return false;
    Object.assign(G.data.monsters, J.World.normalizeMonsters(w('MONSTERS')));
    G.addChapterItems(win, n);
    G.itemOnGet = Object.assign(G.itemOnGet || {}, w('ITEM_ON_GET') || {});
    var sp = w('SPAWNS') || {}, pt = w('MAP_PATCH') || {};
    Object.keys(maps).forEach(function (mid) {
      if (pt[mid]) Object.assign(maps[mid], pt[mid]);
      if (sp[mid]) maps[mid].spawns = sp[mid].map(function (s) { return Object.assign({}, s); });
    });
    var cur = G._chCurriculum || window.CURRICULUM || {}, add = w('CURRICULUM') || {};
    if (window.TEACH_CARDS) Object.assign(window.TEACH_CARDS, w('TEACH_CARDS') || {});
    G._chCurriculum = Object.assign({}, cur, {
      nodes: Object.assign({}, cur.nodes, add.nodes), route: (cur.route || []).concat(add.route || []),
      maps: Object.assign({}, cur.maps, add.maps), inherit: Object.assign({}, cur.inherit, add.inherit)
    });
    J.Curriculum.use(G._chCurriculum);
    var have = {}; G.questions.forEach(function (q) { have[q.id] = 1; });
    G.questions = G.questions.concat(J.Answer.normalizeQuestions(w('QUESTIONS') || []).valid.filter(function (q) { return !have[q.id]; }));
    return true;
  };

  /** 職階（經驗表用；03b R14）：novice／basic／inter／adv */
  G.jobTier = function () { var j = G.data.jobs[G.state.player.job] || {}; return j.tier || 'novice'; };

  /** 勝利（R14）：經驗、金幣是每隻（頭目兩段）的合計；掉落每隻各擲一次 */
  G.bvictory = function () {
    var ctx = G.battleCtx, st = G.state, b = ctx.b;
    ctx.awaiting = false;
    ctx.scene.wakeEffect();
    var lvl = st.player.level;
    var s0 = G.stats(), trait = s0.trait || {}, vt = J.Battle.victoryTraits(ctx.ob, trait, s0.maxMp);
    var vr = J.BattleFlow.settleVictory(b, vt.goldMult, function (m) { return J.Battle.rollDrops(G.questDrops(m), null, 0, trait.drop || 1); });
    var ans = J.Session.settleBattle(ctx.sess);   // 這場完成的每日小任務金幣、舊存檔的暫存經驗值
    J.Exp.addExpV06(st.player, vr.exp, G.jobTier());
    st.player.coins += vr.gold;
    ctx.reward = { exp: vr.exp, coins: vr.gold + ans.daily, monsterGold: vr.gold, daily: ans.daily, drops: vr.drops.slice() };   // 測試用
    var drops = vr.drops;
    var stealN = (ctx.ob.fx && ctx.ob.fx.steal) || 0;
    if (trait.steal && Math.random() < trait.steal) stealN += 1;   // 盜賊 trait.steal（R15）
    for (var si = 0; si < stealN; si++) { var got = J.Battle.stealItem(vr.mons[Math.floor(Math.random() * vr.mons.length)]); if (got) drops.push(got); }
    if (vt.mp > 0) st.player.mp = Math.min(s0.maxMp, st.player.mp + vt.mp);
    var last = vr.mons[vr.mons.length - 1];
    if (vt.friend) { st.bestiary[last.id] = st.bestiary[last.id] || {}; st.bestiary[last.id].friend = true; }
    ctx.traits = vt;   // 測試用
    var misses = J.QuestLog.noteDrops(st, G.data.quests, vr.mons, drops, { map: ctx.mapId }, G.data.items);   // v0.7.17：委託還缺、這場沒掉的東西（說明＋連續 2 場沒掉、第 3 場一定掉）
    drops.forEach(function (it) { J.Character.addItem(st, it, 1); G.itemGot(it); });
    st.stats.battles.won = (st.stats.battles.won || 0) + 1;
    vr.mons.forEach(function (m) { J.Bestiary.defeated(st, m.id); });
    var kills = G.huntKills(vr.mons, ctx.mapId);   // v0.7.4：打倒計數 hunt（委託進行中才算）
    G.stopBgm(200);
    var boss = b.boss;
    G.jingle(boss && drops.length ? 'rare_item' : 'victory', null, null, 7000);
    if (boss) G.preloadCue(last);   // 第 2 章：戰後對話的結尾短曲（換段時已先下載；直接打第 2 段的除錯入口也補一次）
    var h = J.UI.h;
    var lines = [(last && last.wake) || '全部打倒了！', '經驗值 +' + ctx.reward.exp + '　金幣 +' + ctx.reward.coins];
    if (drops.length) lines.push('得到：' + drops.map(function (d) { return (G.data.items[d] || {}).name || d; }).join('、'));
    lines = lines.concat(misses);
    if (vt.mp > 0) lines.push('琴聲讓魔力回復 ' + vt.mp + ' 點');
    if (vt.friend) lines.push('拿到「' + last.name + '」的怪物朋友卡！');
    var levels = st.player.level - lvl;
    if (levels > 0) lines.push('⬆️ 等級提升！（' + lvl + ' → ' + st.player.level + '）');
    kills.forEach(function (k) { lines.push('委託「' + (G.data.quests[k.id].title || k.id) + '」：打倒 ' + k.have + '/' + k.need + (k.have >= k.need ? '，可以回去回報了！' : '')); });
    var card = h('div.bq2-victory', {}, [h('b', { text: '🏆 勝利！' })].concat(lines.map(function (t) { return h('div', { text: t }); })));
    G.bmsg('', card);
    G.refreshHud();
    var done = [];
    if (boss) vr.mons.forEach(function (m) { if (m.boss) done = done.concat(J.QuestLog.onBossDefeated(st, G.data.quests, m.id, G.data) || []); });
    st.bossLosses = J.BattleV06.recordBossResult(st.bossLosses, b, 'win');
    if (b.bossId && st.flags) delete st.flags[J.BattleV06.relaxedTipKey(b)];   // D_SYS_AGU_RELAXED：打贏清掉，再連輸才會再說
    ctx.won = true;
    G.save();
    var after = boss && last.dialog_after ? function () { return G.say(last.dialog_after, []); } : function () { return Promise.resolve(); };
    ctx.el.cmds.innerHTML = '';
    var btn = h('button.primary', { onclick: function () {
      btn.disabled = true;
      after().then(function () {
        G.bend('win');
        G.afterReward(levels);   // 升級補滿 HP／MP（Character.onLevelUp）
        var chain = Promise.resolve();
        done.forEach(function (qr) { chain = chain.then(function () { return G.questDone(qr.id, qr, G.mapScene, 0); }); });
        chain.then(function () { return G.checkAguAuto(G.mapScene); }).then(function () { return G.bossAfter(vr.mons); });
      });
    } }, ['繼續 ▶']);
    ctx.el.cmds.appendChild(btn);
    setTimeout(function () { btn.focus(); }, 30);
  };

  /**
   * 整合：頭目戰後（委託 boss_after）播對話並傳送（M6：D_C01_TIME_BACK → 回 TI1 (15,17)，再把翠玉白菜交給陳館長）。
   * 委託還在進行中（最後一步沒做）才會播；破關後重遊不再播
   */
  G.bossAfter = function (mons) {
    var st = G.state, Q = G.data.quests, ids = (mons || []).map(function (m) { return m.id; });
    var qid = Object.keys(Q).filter(function (id) {
      var q = Q[id];
      return q.boss_after && J.QuestLog.status(st, Q, id) === 'active' && ids.indexOf(J.QuestLog.bossTarget(q)) >= 0;
    })[0];
    if (!qid) return G.bossTrigger(mons);
    var ba = Q[qid].boss_after;
    G.bossAfterLog = (G.bossAfterLog || []).concat([qid]);   // 測試用
    return new Promise(function (resolve) { setTimeout(resolve, 300); }).then(function () { return G.say(ba.dialog, []); }).then(function () {
      if (Q[qid].goal_after) J.UI.toast('新的目標：' + Q[qid].goal_after, 6000);
      var w = ba.warp;
      if (w && G.mapScene) G.mapScene.leaveBy({ to: w.to, tx: w.tx, ty: w.ty });
    });
  };

  /**
   * v0.7.14：沒有 boss_after 的章（第 3、6～9 章）把頭目戰後的對話放在頭目腳下的觸發區，本來要再走一步才會播。
   * 打贏頭目回到地圖、畫面上沒有別的對話或視窗時，替主角看腳下的觸發區；播完再看一次（第 8 章 FACE → BOSS_ESCAPE 連兩段）。
   * 中途走開、換圖就不管（走路本來就會看）。
   */
  G.bossTrigger = function (mons) {
    var s = G.mapScene, p = s && s.p, left = 2000, played = 0;   // 最多等 2000 × 0.3 秒＝10 分鐘（對話慢慢看也接得上）；最多接 3 段
    if (!p || !s.checkTrigger || !(mons || []).some(function (m) { return m.boss; })) return Promise.resolve(false);
    var map = s.mapId, x = p.tx, y = p.ty;
    return new Promise(function (resolve) {
      var look = function () {
        if (left-- <= 0 || G.mapScene !== s || s.mapId !== map || s.transitioning || !s.p || s.p.tx !== x || s.p.ty !== y) return resolve(played > 0);
        if (G.blocked() || J.UI.blocksMove()) return void setTimeout(look, 300);
        if (played < 3 && s.checkTrigger()) { played++; return void setTimeout(look, 300); }
        resolve(played > 0);
      };
      setTimeout(look, 300);
    });
  };

  /** 累倒：頭目戰播「輸了再來」（目前這一段的；再挑戰從第一段重來） */
  G.bko = function () {
    var ctx = G.battleCtx, b = ctx.b, cur = ctx.mon, firstMon = b.stages[0][0];
    ctx.awaiting = false;
    G.bmsg('累倒了……');
    G.stopBgm(200);
    G.jingle('faint', null, 'hurt', 7000);
    var again = b.boss ? ((cur && cur.dialog_again) || (firstMon && firstMon.dialog_again)) : null;
    // v0.7.17：這次不回旅店，留在這張圖（bossRetreat）→ 不說「回旅店」「回休息站」
    ctx.retreat = G.bossRetreat(J.Chapters && J.Chapters.homePlace ? J.Chapters.homePlace(G) : G.state.lastInn);
    (ctx.retreat ? G.say(null, [{ who: 'agu', text: '咕，我們先退回安全的地方。' }, { who: 'agu', text: '金幣和道具都還在，準備好再來！' }]) : G.say(G.faintDialog(), [{ who: 'pet', text: '線索還沒找齊，回休息站整理偵探筆記吧！' }, { who: 'pet', text: '沒關係！金幣和道具都還在喔。' }]))
      .then(function () { return again ? G.say(again, []) : null; })
      .then(function () { G.bend('ko'); });
  };

  G.bend = function (result) {
    var ctx = G.battleCtx;
    if (!ctx || ctx.over) return;
    ctx.over = true;
    ctx.awaiting = false;
    if (ctx.onKey) document.removeEventListener('keydown', ctx.onKey);
    var late = J.Session.settleBattle(ctx.sess);
    ctx.lateDaily = late.daily;   // 測試用
    if (J.SpecialItems) J.SpecialItems.battleEnded(G.state);   // 整合2：艋舺糕餅效果扣 1 場（勝、逃、倒下都算）
    if (ctx.sess) { var byId = {}; G.questions.forEach(function (x) { byId[x.id] = x; }); J.Curriculum.recordBattle(G.state, ctx.sess.asked.map(function (id) { return byId[id]; }).filter(Boolean)); }
    if (late.levels > 0) setTimeout(function () { G.afterReward(late.levels); }, 900);
    // R10：這場有連續超時 3 次 → 戰鬥結束後提示（只提示，不自動改設定；冷卻 10 場、寬鬆／不計時不提示）
    var hint = J.BattleFlow.endHint(G.bwatch(), G.bmode());
    G.lastTimeoutHint = hint ? Date.now() : (G.lastTimeoutHint || 0);   // 測試用
    if (ctx.ui) ctx.ui.close(true);
    J.TTS.stop();
    G.phaser.scene.stop('Battle');
    J.HUD.show(true);
    G.refreshHud();
    // 整合4 S-4：先過家長確認 → 家長畫面（改成寬鬆／先不要）；沒通過或取消就照舊只播阿咕那一句
    function showHint() {
      if (hint) setTimeout(function () { J.Settings.suggestRelaxed(G).then(function (r) { if (r === false) G.say(null, [{ who: 'agu', text: J.BattleFlow.HINT_TEXT }]); }); }, 700);
    }
    if (result === 'win' && ctx.zheBattleEnd && G.mapScene) {
      // wake 可能排到下一幀才執行，等地圖真的恢復再播；家長提示接在台詞後。
      G.mapScene.events.once('wake', function () { G.say(ctx.zheBattleEnd, []).then(showHint); });
    } else showHint();
    var mob = ctx.mob && ctx.mob.sprite ? ctx.mob : null;   // 除錯入口開的戰鬥沒有地圖上的怪物
    if (result === 'ko') {
      G.state.bossLosses = J.BattleV06.recordBossResult(G.state.bossLosses, ctx.b, 'ko');
      G.koHome();   // v0.7.3 A1：旅店是 null 或在別章 → 換成這一章的起點（不會被送回台北）
      var to = J.Character.knockout(G.state, G.data, { map: G.data.startMap, x: undefined, y: undefined });
      if (to && ctx.retreat) { to = ctx.retreat; G.state.location = { map: to.map, x: to.x, y: to.y }; }   // v0.7.17：旅店太遠，留在頭目這張圖（記住的旅店不變）
      G.save();
      G.phaser.scene.wake('Map', { result: 'ko', mob: mob });
      G.refreshHud();
      if (to) G.mapScene.scene.restart({ mapId: to.map, x: to.x, y: to.y, facing: 'down', afterBattle: true });   // 5-3 D-05：冷卻從回到地圖可以操作才起算
      return;
    }
    G.save();
    G.phaser.scene.wake('Map', { result: result, mob: mob });
    if (G.mapScene) G.bgm(J.MapInfo.bgmFor(G.mapScene.map));
  };

  /** 旅店休息：畫面慢慢變暗，播旅店短曲，播完才亮回來（沒有音樂時約 1.5 秒） */
  G.innRest = function () {
    return new Promise(function (resolve) {
      G.busy = true;
      var veil = J.UI.h('div.inn-veil', { 'aria-hidden': 'true' }, [J.UI.h('div', { text: '💤 休息中……' })]);
      document.getElementById('ui').appendChild(veil);
      setTimeout(function () { veil.classList.add('on'); }, 20);
      G.stopBgm(400);
      G.jingle('inn_rest', function () {
        veil.classList.remove('on');
        setTimeout(function () {
          if (veil.parentNode) veil.parentNode.removeChild(veil);
          G.busy = false;
          if (G.mapScene) G.bgm(J.MapInfo.bgmFor(G.mapScene.map));
          resolve();
        }, 450);
      }, 'levelup', 8000);
    });
  };

  /** 拿到珍貴道具（職業武器、頭目掉落、名冊獎勵）時的短曲 */
  G.rareItem = function () { G.jingle('rare_item', null, 'chest'); };

  /**
   * v0.7：資料與圖檔不是同一版（瀏覽器快取到舊檔：背景尺寸≠格子數×32，或背景圖已經換掉讀不到）。
   * 顯示「遊戲剛更新，請重新整理」並提供重新整理按鈕；同一次開遊戲只問一次。
   */
  G.versionIssues = [];
  G.versionMismatch = function (info) {
    G.versionIssues.push(info);
    console.warn('[版本] 地圖資料和圖檔不是同一版：', info);
    if (G.versionAsked) return;
    G.versionAsked = true;
    setTimeout(function () {
      J.UI.confirm('遊戲剛更新了！請按「重新整理」，載入最新的地圖。（進度已經自動存好，不會不見。）', '重新整理', '等一下').then(function (yes) {
        if (!yes) return;
        Promise.resolve(G.state ? G.save(true) : null).then(function () { location.reload(); }, function () { location.reload(); });
      });
    }, 300);
  };

  // ---------------------------------------------------------------- 台灣世界地圖
  G.openWorldMap = function () {
    if (!G.state) return;
    J.WorldMapUI.open(G, function (region) {
      var e = J.WorldMap.entry(region, G.data.maps);
      if (!e || !G.data.maps[e.map]) { J.UI.toast('這個地區還在準備中。'); return; }
      J.Audio.play('warp');
      G.changeMap(e.map, e.x, e.y, 'down');
    });
  };

  // ---------------------------------------------------------------- 存檔碼、刪檔
  G.importCode = function (code) {
    J.SaveCode.importAny(code).then(function (r) {
    if (!r.ok) { J.UI.toast('讀取失敗：' + r.error, 4000); return; }
    J.UI.confirm('確定要用這個存檔碼（' + r.state.player.name + '・等級 ' + r.state.player.level + '）覆蓋目前的進度嗎？', '覆蓋', '取消').then(function (y) {
      if (!y) return;
      G.state = r.state;
      G.save(true).then(function () { location.reload(); });
    });
    });
  };

  G.deleteSave = function () {
    clearInterval(G.tickTimer);
    G.provider['delete'](SLOT).then(function () { G.state = null; location.reload(); });
  };

  // ---------------------------------------------------------------- 遊玩時間
  G.tick = function () {
    var st = G.state;
    if (!st) return;
    if (document.visibilityState === 'hidden') { J.Playtime.pause(st.playtime); return; }
    var now = Date.now();
    if (J.Daily.ensure(st.daily, now)) J.UI.toast('新的一天！每日小任務換新了。');
    var ev = J.Playtime.tick(st.playtime, st.settings, now);
    // 今日上限：不在冒險途中硬擋——戰鬥、對話、題目或其他視窗開著時先記著，結束後才顯示（上限本身不變）
    if ((ev.indexOf('limit') >= 0 || G.limitPending) && !G.limitHandle) {
      // 打贏後（勝利畫面、戰後對話）inBattle() 已是 false，但戰鬥還沒結束：一樣等到按「繼續」之後
      // v0.9.3：放大地圖（passMove 視窗）開著時還能走，不能拿來延後上限 → 用 blocksMove()，顯示上限前先關掉放大地圖
      // v1.0 立志小考（G.inTrial）考試中不會被每日上限打斷，考完才顯示
      if (G.inTrial || G.inBattle() || (G.battleCtx && !G.battleCtx.over) || G.busy || J.UI.blocksMove() || (G.mapScene && G.mapScene.transitioning)) { G.limitPending = true; }
      else if (J.Playtime.isOverLimit(st.playtime, st.settings, now)) { G.limitPending = false; G.save(); J.UI.closeLoadBars && J.UI.closeLoadBars(); J.UI.closePassMove(); J.Settings.limitScreen(G); return; }
      else G.limitPending = false;
    }
    if (ev.indexOf('rest') >= 0) { if (G.inTrial) G.restPending = true; else J.Settings.restReminder(); }
    else if (G.restPending && !G.inTrial) { G.restPending = false; J.Settings.restReminder(); }
    if (now - G.lastSave > 30000) G.save();
  };
  document.addEventListener('visibilitychange', function () { if (G.state) { J.Playtime.pause(G.state.playtime); if (document.visibilityState === 'hidden') G.save(); } });

  // ---------------------------------------------------------------- 測試用（自動化測試會呼叫；一般遊玩用不到）
  G.debug = {
    state: function () { return G.state; },
    mapId: function () { return G.mapScene && G.mapScene.mapId; },
    player: function () { var p = G.mapScene && G.mapScene.p; return p ? { x: p.tx, y: p.ty, moving: p.moving } : null; },
    walkTo: function (x, y) { return G.mapScene.walkTo(x, y, G.mapScene.interactableAt(x, y)); },
    exits: function () { return (G.mapScene.map.exits || []).slice(); },
    chests: function () { return (G.mapScene.map.chests || []).map(function (c) { return { id: c.id, x: c.x, y: c.y, opened: !!G.state.chests[c.id] }; }); },
    npcs: function () { return G.mapScene.npcs.map(function (n) { return { id: n.data.id, x: n.data.x, y: n.data.y }; }); },
    animals: function () { return (G.mapScene.animals || []).map(function (a) { return { id: a.spec.id, x: a.tx, y: a.ty, area: a.spec.area, moving: a.moving }; }); },
    monsters: function () { return G.mapScene.monsters.filter(function (m) { return m.active; }).map(function (m) { return { id: m.id, x: m.tx, y: m.ty }; }); },
    /** 讓最近的怪物走到主角面前（觸發和真的碰到一樣的戰鬥流程） */
    encounter: function () {
      var sc = G.mapScene, act = sc.monsters.filter(function (m) { return m.active && !m.boss; });
      if (!act.length) return false;
      var m = act[0];
      sc.tweens.killTweensOf(m.sprite);
      m.bob = null;
      m.moving = false; m.nextMove = sc.time.now + 60000;
      m.tx = sc.p.tx; m.ty = sc.p.ty;
      m.sprite.setPosition(sc.player.x, sc.player.y);
      sc.encounterCooldown = 0;
      return true;
    },
    inBattle: function () { return !!(G.battleCtx && !G.battleCtx.over && G.battleCtx.b); },
    currentQuestion: function () {
      if (G.inTrial && G.inTrial.cur) { var tq = G.inTrial.cur; return { id: tq.id, type: tq.type, answer: tq.answer, options: tq.options, subject: tq.subject, trial: true }; }   // v1.0 立志小考（選項打亂後的答案）
      var s = (G.battleCtx && !G.battleCtx.over && G.battleCtx.sess) || G._lastSess;
      return s && s.q ? { id: s.q.id, type: s.q.type, answer: s.q.answer, options: s.q.options, subject: s.q.subject } : null;
    },
    teleport: function (mapId, x, y) { G.changeMap(mapId, x, y, 'down'); },
    /** 讓頭目移到主角旁邊（頭目要在委託進行中才會出現） */
    encounterBoss: function () {
      var sc = G.mapScene, b = sc.monsters.filter(function (m) { return m.active && m.boss; })[0];
      if (!b) return false;
      sc.tweens.killTweensOf(b.sprite);
      b.sprite.setPosition(sc.player.x, sc.player.y);
      sc.encounterCooldown = 0;
      return true;
    },
    setQuest: function (id, status) { G.state.quests[id] = { status: status, progress: 0 }; G.save(); },
    setHp: function (hp) { G.state.player.hp = hp; G.refreshHud(); },
    battle: function () { var c = G.battleCtx; if (!c || !c.b) return null; var f = c.b.foes[0] || {}; return { hp: f.hp, maxHp: f.maxHp, phase: c.b.stage + 1, stage: c.b.stage, boss: c.b.boss, over: c.over,
      foes: c.b.foes.map(function (x) { return { slot: x.slot, id: x.id, label: x.label, hp: x.hp, maxHp: x.maxHp }; }), target: c.b.target, won: !!c.won,
      tiers: (c.tierLog || []).slice(), rounds: (c.roundLog || []).slice(), stages: (c.stageLog || []).slice(), revealed: !!c.revealed, lastHurt: c.lastHurt || null, lastAttack: c.lastAttack || null }; },
    /**
     * BQ2 v0.6 除錯入口（只有本機 ?debug=1 才有，G.DEBUG）：直接開一場指定編組的戰鬥。
     * ids＝['strap','strap','clockbug']；頭目兩段：['b01_appraiser']（第二段照 next_stage 自動接上）
     */
    battleV06: function (ids, stages) {
      if (!G.DEBUG || !G.mapScene || G.inBattle()) return false;
      var first = G.bmon(ids[0]); if (!first) return false;
      var st = stages || (first.boss ? J.BattleFlow.buildGroup(first, null, [], 1, Math.random, G.data.monsters).stages : []);
      G.startBattle({ mon: first, id: first.id, debugGroup: { ids: ids.slice(0, 5), stages: st } }, G.mapScene);
      return true;
    },
    timeoutWatch: function () { return Object.assign({}, G.bwatch()); },
    lastTimeoutHint: function () { return G.lastTimeoutHint || 0; },
    heroTexture: function () { return G.mapScene && G.mapScene.player.texture.key; },
    openWorldMap: function () { G.openWorldMap(); },
    /** 前景（上層格 'U'）示範：把主角所在格與上面兩格改成上層格，重新載入地圖，主角就會被前景擋住並顯示剪影 */
    fgDemo: function () {
      var sc = G.mapScene, m = sc.map, x = sc.p.tx, y = sc.p.ty;
      m.grid = m.grid.map(function (row, ry) {
        if (ry < y - 2 || ry > y) return row;
        var a = row.split('');
        for (var rx = x - 1; rx <= x + 1; rx++) if (a[rx] && sc.walkable(rx, ry) && !J.World.exitAt(m, rx, ry)) a[rx] = 'U';
        return a.join('');
      });
      sc.scene.restart({ mapId: sc.mapId, x: x, y: y, facing: 'down' });
      return true;
    },
    ghostVisible: function () { return !!(G.mapScene && G.mapScene.ghost && G.mapScene.ghost.visible); },
    seeMonsters: function (n, defeatedTimes) {
      J.Bestiary.split(G.data.monsters, G.data.maps).all.slice(0, n).forEach(function (id) { var r = J.Bestiary.rec(G.state, id); r.seen = Math.max(r.seen, 1); if (defeatedTimes) r.defeated = Math.max(r.defeated, defeatedTimes); });
      G.save();
    },
    musicLog: function () { return G.musicLog.slice(); },
    mapLoadLog: function () { return G.mapLoadLog.slice(); },
    /** 效能：目前 FPS（Phaser 量測）、畫面物件數、鏡頭附近的怪物數、背景分塊數 */
    perf: function () { var p = G.mapScene ? G.mapScene.perfInfo() : {}; p.fps = G.phaser ? Math.round(G.phaser.loop.actualFps * 10) / 10 : 0; return p; },
    // 勇者大冒險II（GDD 7.3 C7）：開發版看目前地圖貼圖用了多少記憶體（map: 開頭的背景、前景與切塊），以及換地圖時釋放了哪些
    texMem: function () {
      var tm = G.phaser && G.phaser.textures, keys = tm ? tm.getTextureKeys() : [];
      var r = J.TexRelease.mapBytes(keys, function (k) { var s = tm.get(k).getSourceImage(); return s ? { w: s.width, h: s.height } : null; });
      return { mapTextures: keys.filter(function (k) { return J.TexRelease.fileOf(k) !== null; }), mib: r.mib, released: G.texReleaseLog || [] };
    },
    camera: function () { var c = G.mapScene.cameras.main, v = c.worldView; return { x: v.x, y: v.y, w: v.width, h: v.height, mapW: G.mapScene.size.w * C.TILE, mapH: G.mapScene.size.h * C.TILE }; },
    bigPilot: function () { return G.bigPilot || null; },
    gateAsks: function () { return G.gateAsks || 0; },
    monsterTiles: function () { return G.mapScene.monsters.filter(function (m) { return m.active; }).map(function (m) { return { id: m.id, idx: m.idx, x: m.tx, y: m.ty, visited: m.visited || 0, area: m.spawn.area }; }); },
    setLevel: function (lv) { G.state.player.level = lv; J.Character.restoreFull(G.state, G.data); G.refreshHud(); },
    // 第三批（smoke 用）：委託狀態、旗標、阿咕、到達台詞、捷運紀錄、NPC 朝向
    questStatus: function (id) { return J.QuestLog.status(G.state, G.data.quests, id); },
    flags: function () { return Object.assign({}, G.flags()); },
    aguMarker: function () { return G.aguMarker(); },
    lastArrive: function () { return G.lastArrive || null; },
    mrtLog: function () { return (G.mrtLog || []).slice(); },
    questDoneLog: function () { return (G.questDoneLog || []).slice(); },
    npcFacing: function (id) { var n = G.mapScene.npcs.filter(function (o) { return o.data.id === id; })[0]; return n ? (n.facing || 'down') : null; },
    lastSage: function () { return G.lastSage || null; },
    blocked: function () { return G.blocked(); },
    /**
     * v0.7 第 2 章色塊可玩版（只有本機 ?debug=1 才有，G.DEBUG）：動態載入 data/maps_ch02_draft.js（不在 index.html 裡，正式玩家不會請求），
     * 併進地圖表與對話表，把主角傳到第 2 章起點（或指定的地圖、座標）。從這一刻起這次開遊戲都不寫正式存檔（G.draftMode）。
     * 回傳 Promise：{ ok, map, x, y } 或 { ok:false, reason }
     */
    /** 第 3 章起各章自己的試玩開關（只有本機 ?debug=1 才有）：chapterSwitch(3, true) 開、(3, false) 關；回傳開關現在開著沒有。改完重新整理才完整生效 */
    chapterSwitch: function (n, on) {
      if (!G.DEBUG || !J.Chapters) return false;
      return J.Chapters.setSwitch(n, !!on);
    },
    loadCh02Draft: function (mapId, x, y) {
      if (!G.DEBUG) return Promise.resolve({ ok: false, reason: 'not-debug' });
      if (!G.state || !G.mapScene) return Promise.resolve({ ok: false, reason: 'no-game' });
      G.registerCh02();
      var go = function () {
        var maps = window.MAPS_CH02_DRAFT, st = window.CH02_DRAFT_START || {};
        if (!maps) return { ok: false, reason: 'no-data' };
        var to = mapId || st.map, m = maps[to];
        if (!m) return { ok: false, reason: 'no-map:' + to };
        var tx = x !== undefined ? x : (mapId ? m.start.x : st.x), ty = y !== undefined ? y : (mapId ? m.start.y : st.y);
        G.draftMode = true;   // 先停用存檔，changeMap 裡的 G.save() 就不會把白模地圖寫進存檔
        J.UI.toast('第 2 章白模：這段不會存檔，重新整理就回到原本的進度。', 5000);
        G.changeMap(to, tx, ty, 'down');
        return { ok: true, map: to, x: tx, y: ty };
      };
      if (!J.Content) return Promise.resolve({ ok: false, reason: 'no-content' });
      return J.Content.ensureChapter(2).then(function (r) { return r.ok ? go() : { ok: false, reason: r.reason || 'load-failed' }; });
    }
  };

  /** 章節資料帶來的商店（{ id: { name, items, item_overrides } }）併進這次開遊戲的商店表；item_overrides 目前只用價格（只在這家店有效） */
  G.addShops = function (raw) {
    if (!raw) return;
    G.data.shops = G.data.shops || {};
    Object.keys(raw).forEach(function (id) {
      var s = raw[id] || {}, ov = s.item_overrides || {}, price = {};
      Object.keys(ov).forEach(function (it) { if (ov[it] && ov[it].price > 0) price[it] = ov[it].price; });
      G.data.shops[id] = { name: s.name || '', items: (s.items || []).slice(), prices: price };
    });
  };

  /** 正式入口與白模除錯共用同一份登記，載入時才合併資料。 */
  G.registerCh02 = function () {
    if (J.Content && !G._ch02Registered && !J.Content.isLoaded(2)) {
      // v0.7 第 2 章內容匯入：content_ch02_draft.js（劇本對話、說話者、委託、對話旗標＋疊在白模上的 NPC／告示／寶箱設定）一起載入
      // v0.7 第 2 章 C03／C04：battle_ch02_draft.js（怪物、任務掉落物、各圖野怪配置、第 2 章 4 個節點與 88 題）也一起載入
      G._ch02Registered = J.Content.register(2, { scripts: ['data/maps_ch02_draft.js', 'data/content_ch02_draft.js', 'data/battle_ch02_draft.js'], apply: function (win) {
        var maps = win.MAPS_CH02_DRAFT || {}, ov = win.CH02_CONTENT_OVERLAY || {};
        var lay = function (list, table, key) { (list || []).forEach(function (o) { var d = table && table[key(o)]; if (d) Object.assign(o, d); }); };
        G.applyCh02Battle(win, maps);
        G.itemOnGet = Object.assign(G.itemOnGet || {}, win.ITEM_ON_GET_C02_CONTENT || {});   // 內容資料的第二張「拿到道具立旗標」表（S8 帽子等）
        G.addShops(win.SHOPS_C02_DRAFT);
        Object.keys(maps).forEach(function (mid) {
          lay(maps[mid].npcs, (ov.npcs || {})[mid], function (o) { return o.id; });
          lay(maps[mid].notes, (ov.notes || {})[mid], function (o) { return o.x + ',' + o.y; });
          lay(maps[mid].chests, (ov.chests || {})[mid], function (o) { return o.id; });
          lay(maps[mid].pushPuzzles, (ov.pushPuzzles || {})[mid], function (o) { return o.id; });   // 卡住／推太多次提示換劇本台詞
          if ((ov.triggers || {})[mid]) maps[mid].triggers = (maps[mid].triggers || []).filter(function (t) { return !ov.triggers[mid].some(function (n) { return n.id === t.id; }); }).concat(ov.triggers[mid]);   // 劇本觸發區（ND2 火車頭）
          G.data.maps[mid] = maps[mid];
          (G.mapChapter = G.mapChapter || {})[mid] = 2;   // v0.7.3 A1：第 2 章的圖沒寫 chapter（Content 當第 1 章），打輸回去的地方另外記是第 2 章
          (maps[mid].npcs || []).forEach(function (n) { G.npcIndex[n.id] = { npc: n, map: mid }; });
        });
        Object.assign(G.data.dialogs, win.DIALOGS_CH02_DRAFT || {}, win.DIALOGS_C02_CONTENT || {});
        Object.assign(G.data.quests, win.QUESTS_C02_CONTENT || {});
        (G.nextSteps = G.nextSteps || {})[2] = win.NEXT_STEPS_C02_CONTENT || [];
        var pages = win.NOTEBOOK_PAGES_C02_CONTENT || [];
        window.NOTEBOOK_PAGES = (window.NOTEBOOK_PAGES || []).filter(function (p) { return !pages.some(function (np) { return np.id === p.id; }); }).concat(pages);
        var rest = (J.Chapters && J.Chapters.CH[2].innRest) || {};
        Object.keys(rest).forEach(function (mid) { var inn = maps[mid] && maps[mid].inn; if (inn && !inn.dialog_rest) inn.dialog_rest = rest[mid]; });
        window.SPEAKERS = Object.assign(window.SPEAKERS || {}, win.SPEAKERS_C02_CONTENT || {});
        window.DIALOG_FLAGS = Object.assign(window.DIALOG_FLAGS || {}, win.DIALOG_FLAGS_C02_CONTENT || {});
        window.SPEAKER_ART = Object.assign(window.SPEAKER_ART || {}, win.SPEAKER_ART_C02_CONTENT || {});   // v0.7.14：變裝的頭目、怪盜的頭像圖鍵
        // 第 2 章委託條件用到的「播過某段對話」（_dlg:）加進這次開遊戲的記錄清單（WORLD.dialog_flags 只列台北章；白模期間不存檔）
        var keep = window.WORLD && window.WORLD.dialog_flags;
        if (Array.isArray(keep) && J.Puzzle && J.Puzzle.collectDialogFlags) J.Puzzle.collectDialogFlags([maps, win.QUESTS_C02_CONTENT || {}, G.nextSteps[2], pages], []).forEach(function (f) { if (keep.indexOf(f) < 0) keep.push(f); });
      } });
    }
  };
  /**
   * 第 3 章起各章通用的登記（檔案清單在 chapters.js CH[n].scripts；只有玩家要進那一章、或讀檔人在那一章時才會呼叫）。
   * 鍵名照章號：MAPS_CH0n_DRAFT、CH0n_CONTENT_OVERLAY、DIALOGS_C0n_CONTENT、QUESTS_C0n_CONTENT…；戰鬥資料用 applyChapterBattle。
   */
  G.registerChapter = function (n, scripts) {
    G._chRegistered = G._chRegistered || {};
    if (!J.Content || G._chRegistered[n] || J.Content.isLoaded(n)) return;
    var P = ('0' + n).slice(-2), C = 'C' + P, CHK = 'CH' + P;
    G._chRegistered[n] = J.Content.register(n, { scripts: scripts, apply: function (win) {
      var maps = win['MAPS_' + CHK + '_DRAFT'] || {}, ov = win[CHK + '_CONTENT_OVERLAY'] || {}, quests = win['QUESTS_' + C + '_CONTENT'] || {};
      var lay = function (list, table, key) { (list || []).forEach(function (o) { var d = table && table[key(o)]; if (d) Object.assign(o, d); }); };
      G.applyChapterBattle(win, maps, n);
      G.itemOnGet = Object.assign(G.itemOnGet || {}, win['ITEM_ON_GET_' + C + '_CONTENT'] || {});
      G.addShops(win['SHOPS_' + C + '_DRAFT']);
      Object.keys(maps).forEach(function (mid) {
        lay(maps[mid].npcs, (ov.npcs || {})[mid], function (o) { return o.id; });
        lay(maps[mid].notes, (ov.notes || {})[mid], function (o) { return o.x + ',' + o.y; });
        lay(maps[mid].chests, (ov.chests || {})[mid], function (o) { return o.id; });
        lay(maps[mid].pushPuzzles, (ov.pushPuzzles || {})[mid], function (o) { return o.id; });
        var tr = (ov.triggers || {})[mid];
        if (tr) maps[mid].triggers = (maps[mid].triggers || []).filter(function (t) { return !tr.some(function (x) { return x.id === t.id; }); }).concat(tr);
        G.data.maps[mid] = maps[mid];
        (G.mapChapter = G.mapChapter || {})[mid] = n;   // v0.7.3 A1：這張圖屬於第 n 章（打輸回去的地方不跨章，chapters.js homePlace）
        (maps[mid].npcs || []).forEach(function (o) { G.npcIndex[o.id] = { npc: o, map: mid }; });
      });
      Object.assign(G.data.dialogs, win['DIALOGS_' + CHK + '_DRAFT'] || {}, win['DIALOGS_' + C + '_CONTENT'] || {});
      Object.assign(G.data.quests, quests);
      (G.nextSteps = G.nextSteps || {})[n] = win['NEXT_STEPS_' + C + '_CONTENT'] || [];   // v0.7.14：沒有進行中的主線時的「下一步」
      var pages = win['NOTEBOOK_PAGES_' + C + '_CONTENT'] || [];   // v0.7.15：這一章的偵探筆記接在前面章節後面
      window.NOTEBOOK_PAGES = (window.NOTEBOOK_PAGES || []).filter(function (p) { return !pages.some(function (np) { return np.id === p.id; }); }).concat(pages);
      window.SPEAKERS = Object.assign(window.SPEAKERS || {}, win['SPEAKERS_' + C + '_CONTENT'] || {});
      window.DIALOG_FLAGS = Object.assign(window.DIALOG_FLAGS || {}, win['DIALOG_FLAGS_' + C + '_CONTENT'] || {});
      window.DIALOG_MENUS = Object.assign(window.DIALOG_MENUS || {}, win['DIALOG_MENUS_' + C + '_CONTENT'] || {});
      window.SPEAKER_ART = Object.assign(window.SPEAKER_ART || {}, win['SPEAKER_ART_' + C + '_CONTENT'] || {});
      var keep = window.WORLD && window.WORLD.dialog_flags;   // 這一章委託條件用到的 _dlg:（播過某段對話）加進記錄清單
      if (Array.isArray(keep) && J.Puzzle && J.Puzzle.collectDialogFlags) J.Puzzle.collectDialogFlags([maps, quests, G.nextSteps[n], pages], []).forEach(function (f) { if (keep.indexOf(f) < 0) keep.push(f); });
    } });
  };

  // 讓 debug.currentQuestion 在委託／寶箱時也找得到題目
  var origAsk = J.Quiz.ask;
  J.Quiz.ask = function (o) { G._lastSess = o.session; return origAsk(o); };

  window.JQ = window.JQ || {};
  window.JQ.Game = G;
})();
