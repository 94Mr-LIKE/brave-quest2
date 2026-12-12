/* 勇者大冒險II 首頁人數＋轉職人數計數器（為什麼這樣寫，一行一條；審查第 1 輪 M-1 補回）
 * 1. 勇者大冒險II（GDD 7.1 A5、老闆 2026-10-19 裁示「3、4 年級分開計算」）：v0.6.6 起接四年級自己的 bq2-counter（Worker＋D1 bq2-counter-db，和三年級完全分開）。
 * 2. ENABLED=false 時，fetchCount、fetchStats、reportNew、reportExisting、reportTier、reportJobChange、reportSavedTiers 一律不送網路請求，也不讀寫旗標（create({ enabled:false }) 仍是這個行為）。
 * 3. 不可以接回三年級版的 bq-counter（兩邊要分開計算）。
 * 4. 啟用步驟（v0.6.6 已做）：填 URL → 把 ENABLED 改成 true → 在 index.html CSP 的 connect-src 只加這一個網址。發布守門 tools/release/_common.ps1 和 systems.test.js A5 都釘住這兩行（釘「開、而且只准這一個網址」）。
 * 4b. v0.6.6 只在正式網站送「+1」：POST（/new、/tier/N）只有 location.origin 是 REPORT_ORIGIN（後端 CORS 唯一允許的來源）才送；本機 127.0.0.1、區網、file://、node 測試都不送也不寫旗標，免得測試或開發把正式人數加 1（一代吃過這個虧）。讀人數 GET /count 在任何 http(s) 網頁都可以（唯讀，不會加人數）；node 裡沒有 location，不注入 fetch 就不連線。
 * 5. 端點只有 GET /count → {"count":N,"tiers":{"1":a,"2":b,"3":c}}、POST /new、POST /tier/1|2|3；不送名字、存檔或任何資料（也不帶 Cookie、來源網址）。
 * 6. 同一台裝置只送一次（旗標 bq4_counted；轉職是 bq4_tier1～3，和 bq4_counted 分開；一律 bq4_ 開頭，不碰三年級的 bq_ key）。
 * 7. v1.0.2（老闆 2026-10-13「舊玩家也要算進去」）：啟動時已經有存檔、還沒有旗標，也送一次。
 * 8. 先記旗標再送：連不上、伺服器錯誤都不重送；旗標寫不進去就不送（免得每次都 +1）。
 * 9. 讀人數 3 秒逾時；500、離線、格式不對、file:// 開啟都回傳 null（不顯示），不丟例外、不在主控台印東西（伺服器回 500 時瀏覽器自己會留一行 Failed to load resource，程式擋不掉）。
 * 10. 首頁只顯示 TIER_SHOWN 裡的轉數；三轉也照常送，只是首頁不顯示。要顯示三轉只改 TIER_SHOWN。
 * 11. fetchStats：總人數讀不到就不給 tiers（一代第二輪 S3，避免首頁只剩轉職那條）。
 * 12. saveTier 的 lv > 0 只是防呆：預設走 Save.migrate，lv 0 會被補成 1（一代第二輪 L1）。
 * 13. （職業樹 jobtree.js 的理由寫在該檔開頭：不連網、不寫 localStorage、不顯示轉職地點、圖示只用二代 64×80 八方向走路圖。）
 * create(config) 只給 node 測試用（module.exports 才有）；瀏覽器的 window.JQ.Counter 不帶 create，正式物件只由下面兩行決定（審查 S-1）。
 */
(function () {
  'use strict';
  // 勇者大冒險II（老闆 2026-10-19「3、4 年級分開計算」）：v0.6.6 起接四年級自己的 bq2-counter。
  // ENABLED=false 時所有 fetch／report 函式一律不送網路請求，也不讀寫旗標。
  // 不可以接回三年級版的 bq-counter（兩邊要分開計算）。
  // 啟用步驟：填 URL → 把 ENABLED 改成 true → 在 index.html CSP 的 connect-src 只加這一個網址。
  // 發布守門 tools/release/_common.ps1 和 systems.test.js A5 都釘住下面這兩行（各只能出現一次）。
  var ENABLED = true;
  var URL = 'https://bq2-counter.mr-bigboss-office.workers.dev';
  var REPORT_ORIGIN = 'https://94mr-like.github.io';
  var FLAG_KEY = 'bq4_counted';
  var SAVE_KEY = 'bq4_save';
  var TIMEOUT_MS = 3000;
  var TIER_RANK = { basic: 1, inter: 2, adv: 3 };
  var TIER_SHOWN = [1, 2];
  var TIER_MAX = 3;
  var TIER_NAMES = { 1: '一轉', 2: '二轉', 3: '三轉' };

  function tierFlag(rank) { return 'bq4_tier' + rank; }

  /** 職業的轉數：jobs.js 的 tier → 1／2／3；見習、查不到 → 0 */
  function tierOf(jobs, jobId) {
    var j = jobs && Object.prototype.hasOwnProperty.call(jobs, jobId) ? jobs[jobId] : null;
    return j && Object.prototype.hasOwnProperty.call(TIER_RANK, j.tier) ? TIER_RANK[j.tier] : 0;
  }

  function validCount(j) {
    var n = j == null ? null : j.count;
    return typeof n === 'number' && isFinite(n) && n >= 0 && n < 1e9 && Math.floor(n) === n ? n : null;
  }

  function label(n) { return '已有 ' + n + ' 位冒險者加入'; }

  function validTiers(j) {
    var t = j && j.tiers;
    if (!t || typeof t !== 'object' || Array.isArray(t)) return null;
    var out = {};
    for (var k = 1; k <= TIER_MAX; k++) {
      var n = validCount({ count: t[k] });
      if (n === null) return null;
      out[k] = n;
    }
    return out;
  }

  function tierParts(tiers) {
    if (!tiers || typeof tiers !== 'object' || Array.isArray(tiers)) return null;
    var out = [];
    for (var i = 0; i < TIER_SHOWN.length; i++) {
      var k = TIER_SHOWN[i], n = validCount({ count: tiers[k] });
      if (n === null || !TIER_NAMES[k]) return null;
      out.push(TIER_NAMES[k] + ' ' + n + ' 位');
    }
    return out.length ? out : null;
  }
  function tierLabel(tiers) { var p = tierParts(tiers); return p ? p.join(' · ') : null; }

  function parseSave(raw) {
    var Save = null;
    try { Save = typeof window !== 'undefined' && window.JQ && window.JQ.Save ? window.JQ.Save : (typeof require === 'function' ? require('./save.js') : null); } catch (e) { Save = null; }
    var obj = JSON.parse(raw);
    if (!Save) return obj;
    if (Save.validateState(obj)) return null;
    return Save.migrate(obj);
  }

  function saveTier(s, jobs) {
    var p = s && typeof s === 'object' ? s.player : null;
    if (!p || typeof p !== 'object' || !p.jobs || typeof p.jobs !== 'object' || Array.isArray(p.jobs)) return 0;
    var best = 0;
    Object.keys(p.jobs).forEach(function (id) {
      var r = p.jobs[id];
      if (r && typeof r.lv === 'number' && r.lv > 0) best = Math.max(best, tierOf(jobs, id));
    });
    if (typeof p.job === 'string' && typeof p.level === 'number' && p.level > 0) best = Math.max(best, tierOf(jobs, p.job));
    return best;
  }

  // 只列正式存檔；排除測試探針與升級備份。也支援遊戲的記憶體儲存。
  function saveKeys(storage) {
    var keys = [];
    try {
      if (typeof storage.key === 'function') {
        for (var i = 0; i < storage.length; i++) keys.push(storage.key(i));
      } else if (storage._m) keys = Object.keys(storage._m);
      if (!keys.length) keys.push(SAVE_KEY);
    } catch (e) { return []; }
    return keys.filter(function (k) {
      return typeof k === 'string' && (k === SAVE_KEY || k.indexOf(SAVE_KEY + ':') === 0) && !/:__probe$/.test(k);
    });
  }

  function hasSave(storage) {
    return saveKeys(storage).some(function (key) {
      try { return !!storage.getItem(key); } catch (e) { return false; }
    });
  }

  function create(config) {
    config = config || {};
    var enabled = config.enabled === true, url = config.url;
    var active = enabled && !!url;

    function canFetch(opts) {
      if (!active) return false;
      if (opts && opts.fetch) return true;
      // v0.6.6：只在 http(s) 網頁裡送；file://、node（沒有 location）都不送
      try { return typeof fetch === 'function' && typeof location !== 'undefined' && /^https?:$/.test(location.protocol); }
      catch (e) { return false; }
    }

    // v0.6.6：「+1」只從正式網站送（見開頭 4b）；測試注入 fetch 時照常走（不會連到正式網址）
    function canReport(opts) {
      if (opts && opts.fetch) return true;
      try { return typeof location !== 'undefined' && location.origin === REPORT_ORIGIN; }
      catch (e) { return false; }
    }

    function request(path, init, timeoutMs, fetchFn) {
      var f = fetchFn || (typeof fetch === 'function' ? fetch : null);
      if (!f) return Promise.resolve(null);
      var ctrl = typeof AbortController === 'function' ? new AbortController() : null, timer = null;
      var opts = Object.assign({ mode: 'cors', credentials: 'omit', cache: 'no-store', redirect: 'error', referrerPolicy: 'no-referrer' }, init || {});
      if (ctrl) opts.signal = ctrl.signal;
      return new Promise(function (resolve) {
        var done = false, finish = function (v) { if (done) return; done = true; if (timer) clearTimeout(timer); resolve(v); };
        timer = setTimeout(function () { if (ctrl) { try { ctrl.abort(); } catch (e) { /* 忽略 */ } } finish(null); }, timeoutMs || TIMEOUT_MS);
        var p;
        try { p = f(url + path, opts); } catch (e) { finish(null); return; }
        Promise.resolve(p).then(function (res) {
          if (!res || !res.ok) { finish(null); return; }
          return res.json();
        }).then(finish, function () { finish(null); });
      });
    }

    function fetchStats(opts) {
      opts = opts || {};
      if (!canFetch(opts)) return Promise.resolve({ count: null, tiers: null });
      return request('/count', { method: 'GET' }, opts.timeoutMs, opts.fetch).then(function (data) {
        var count = validCount(data);
        return { count: count, tiers: count === null ? null : validTiers(data) };
      });
    }

    function fetchCount(opts) {
      return fetchStats(opts).then(function (stats) { return stats.count; });
    }

    // 同一台裝置先記旗標再送，逾時或伺服器失敗也不重送。
    function reportOnce(storage, key, path, opts) {
      if (!active) return Promise.resolve('disabled');
      opts = opts || {};
      try {
        if (storage.getItem(key)) return Promise.resolve('already');
        if (!canFetch(opts) || !canReport(opts)) return Promise.resolve('skipped');
        storage.setItem(key, '1');
      } catch (e) { return Promise.resolve('skipped'); }
      return request(path, { method: 'POST', keepalive: true }, opts.timeoutMs, opts.fetch).then(function () { return 'sent'; });
    }

    function reportNew(storage, opts) { return reportOnce(storage, FLAG_KEY, '/new', opts); }
    function reportExisting(storage, opts) {
      if (!active) return Promise.resolve('disabled');
      try { if (storage.getItem(FLAG_KEY)) return Promise.resolve('already'); } catch (e) { return Promise.resolve('skipped'); }
      return hasSave(storage) ? reportNew(storage, opts) : Promise.resolve('nosave');
    }
    function reportTier(storage, rank, opts) {
      if (!active) return Promise.resolve('disabled');
      if (!Number.isInteger(rank) || rank < 1 || rank > TIER_MAX) return Promise.resolve('skipped');
      return reportOnce(storage, tierFlag(rank), '/tier/' + rank, opts);
    }

    function reportUpTo(storage, r, opts) {
      var ranks = [];
      for (var i = 1; i <= Math.min(r, TIER_MAX); i++) ranks.push(i);
      return Promise.all(ranks.map(function (k) { return reportTier(storage, k, opts); })).then(function (res) {
        var out = {};
        ranks.forEach(function (k, i) { out[k] = res[i]; });
        return out;
      });
    }

    function reportJobChange(storage, jobId, jobs, opts) {
      if (!active) return Promise.resolve({});
      return reportUpTo(storage, tierOf(jobs, jobId), opts);
    }
    function maxSavedTier(storage, jobs, parse) {
      if (!active) return 0;
      return saveKeys(storage).reduce(function (best, key) {
        try {
          var raw = storage.getItem(key);
          return raw ? Math.max(best, saveTier((parse || parseSave)(raw), jobs)) : best;
        } catch (e) { return best; }
      }, 0);
    }
    function reportSavedTiers(storage, jobs, opts) {
      if (!active) return Promise.resolve({});
      return reportUpTo(storage, maxSavedTier(storage, jobs, opts && opts.parse), opts);
    }

    return {
      ENABLED: enabled, URL: url, FLAG_KEY: FLAG_KEY, TIMEOUT_MS: TIMEOUT_MS,
      fetchCount: fetchCount, reportNew: reportNew, reportExisting: reportExisting, hasSave: hasSave, label: label, validCount: validCount,
      TIER_RANK: TIER_RANK, TIER_SHOWN: TIER_SHOWN, tierFlag: tierFlag, tierOf: tierOf, reportTier: reportTier,
      reportJobChange: reportJobChange, maxSavedTier: maxSavedTier, reportSavedTiers: reportSavedTiers,
      fetchStats: fetchStats, validTiers: validTiers, tierParts: tierParts, tierLabel: tierLabel
    };
  }

  var Counter = create({ enabled: ENABLED, url: URL });
  if (typeof window !== 'undefined') { window.JQ = window.JQ || {}; window.JQ.Counter = Counter; }
  if (typeof module !== 'undefined') module.exports = Object.assign({ create: create }, Counter);
})();
