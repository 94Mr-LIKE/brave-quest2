/*
 * 第 2 章地基：章節資料載入介面 JQ.Content（技術藍圖「分階段落地」M1 ①）
 *
 * 現在：所有資料（maps.js、quests.js、dialogs.js…）照舊由 index.html 一次載入，第 1 章一開始就算「已載入」，
 *   ensureChapter(1) 回傳已完成的 Promise；whenChapter(1, fn) 當下就呼叫 fn（換地圖的時間點和以前完全一樣）。
 * 之後：各章資料檔登記到這裡，第一次進那一章的地圖時才載入：
 *   JQ.Content.register(2, { scripts: ['data/ch02/maps.js', 'data/ch02/dialogs.js'], apply: function (win, data) { … 併進 data.maps、data.dialogs … } });
 *   地圖資料寫 chapter: 2（沒寫＝第 1 章）。game.js 的 startWorld／changeMap 進地圖前都先問 Content.ready(地圖)。
 * 不連外網：scripts 只能是本機相對路徑（以 data/ 開頭、.js 結尾），網址加同一個版本章 ?v=。
 */
(function () {
  'use strict';

  var loaded = { 1: true };   // 第 1 章：index.html 已經全部載入
  var pending = {};           // 章 → 載入中的 Promise
  var registry = {};          // 章 → { scripts:[…], apply:function(win, data) }
  var loader = null;          // 載入一個 script 的函式（瀏覽器用 <script>；測試可換掉）
  var dataRef = null;         // G.data（apply 時交給登記的人併資料）

  function chapterNum(n) { n = Number(n); return n >= 1 && Math.floor(n) === n ? n : 1; }
  /** 地圖屬於第幾章（map.chapter；沒寫＝fallback，再沒有＝1） */
  function chapterOf(map, fallback) {
    if (map && typeof map.chapter === 'number' && map.chapter >= 1) return Math.floor(map.chapter);
    return chapterNum(fallback === undefined ? 1 : fallback);
  }
  function isLoaded(n) { return !!loaded[chapterNum(n)]; }
  /** 這張地圖的資料都在了嗎（現在第 1 章的地圖一定是 true） */
  function ready(map) { return isLoaded(chapterOf(map)); }
  function safeSrc(src) { return typeof src === 'string' && /^data\/[\w\-./]+\.js$/.test(src) && src.indexOf('..') < 0; }

  /** 登記第 n 章的資料檔（n ≥ 2；第 1 章已經載入，不用登記） */
  function register(n, spec) {
    n = chapterNum(n);
    if (n === 1 || !spec) return false;
    var scripts = (spec.scripts || []).filter(safeSrc);
    if (scripts.length !== (spec.scripts || []).length) return false;   // 有不合格的路徑（外部網址、..）整筆不收
    registry[n] = { scripts: scripts, apply: typeof spec.apply === 'function' ? spec.apply : null };
    return true;
  }

  function browserLoader(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src + (window.JQ_VERSION ? '?v=' + window.JQ_VERSION : '');
      s.onload = function () { resolve(); };
      s.onerror = function () { reject(new Error('load-failed:' + src)); };
      document.head.appendChild(s);
    });
  }

  /** 只載入一個資料檔（不算載入那一章；讀檔時補背包裡別章的道具用）。路徑規則和 register 一樣，失敗會 reject */
  function loadScript(src) {
    var load = loader || (typeof document !== 'undefined' ? browserLoader : null);
    if (!safeSrc(src) || !load) return Promise.reject(new Error('no-loader'));
    return Promise.resolve().then(function () { return load(src); });
  }

  /**
   * 確定第 n 章的資料已載入。回傳 Promise：{ ok:true, chapter } 或 { ok:false, chapter, reason }（不會 reject）
   * 第 1 章（和已經載過的章）立即完成；同一章同時呼叫好幾次共用同一個載入。
   */
  function ensureChapter(n) {
    n = chapterNum(n);
    if (loaded[n]) return Promise.resolve({ ok: true, chapter: n });
    if (pending[n]) return pending[n];
    var spec = registry[n];
    if (!spec) return Promise.resolve({ ok: false, chapter: n, reason: 'not-registered' });
    var load = loader || (typeof document !== 'undefined' ? browserLoader : null);
    if (!load) return Promise.resolve({ ok: false, chapter: n, reason: 'no-loader' });
    // v0.6.5 第五段（審查 S-2）：載入失敗、併資料（apply）丟例外都回 { ok:false }，不 reject；pending 清掉，下次可以重試
    var stage = 'load';
    pending[n] = spec.scripts.reduce(function (p, src) { return p.then(function () { return load(src); }); }, Promise.resolve())
      .then(function () {
        stage = 'apply';
        if (spec.apply) spec.apply(typeof window !== 'undefined' ? window : {}, dataRef);
        loaded[n] = true; delete pending[n];
        return { ok: true, chapter: n };
      })
      .catch(function (e) {
        delete pending[n];
        return { ok: false, chapter: n, reason: stage === 'apply' ? 'apply-failed' : ((e && e.message) || 'load-failed') };
      });
    return pending[n];
  }

  /**
   * 已載入就「當下」呼叫 fn（和以前同步換地圖一模一樣）；還沒載入就等 ensureChapter 完成再呼叫 fn（失敗呼叫 onFail）
   * 回傳 true＝當下已經呼叫了
   */
  function whenChapter(n, fn, onFail) {
    if (isLoaded(n)) { fn(); return true; }
    ensureChapter(n).then(function (r) { if (r.ok) fn(); else if (onFail) onFail(r); });
    return false;
  }

  var Content = {
    ensureChapter: ensureChapter, loadScript: loadScript, whenChapter: whenChapter, register: register, isLoaded: isLoaded, ready: ready, chapterOf: chapterOf,
    /** game.js boot：交 G.data 給登記的 apply 用 */
    setData: function (d) { dataRef = d; },
    /** 測試用：換掉載入 script 的方法、重設狀態 */
    _setLoader: function (fn) { loader = fn; },
    _reset: function () { loaded = { 1: true }; pending = {}; registry = {}; loader = null; dataRef = null; }
  };
  if (typeof window !== 'undefined') { window.JQ = window.JQ || {}; window.JQ.Content = Content; }
  if (typeof module !== 'undefined') module.exports = Content;
})();
