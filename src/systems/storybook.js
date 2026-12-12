/*
 * 故事冊（v0.7，故事大綱 v5）：在各章深山聽族人講故事，每聽完一則就記一頁；17 族各一格，可以重讀，集滿給稱號「說故事的人」
 * 資料：data/stories.js（window.STORIES = { tribes:[{code,name,county,hint,pages}], pages:[{id,tribe,tribeName,n,chapter,place,teller,title,lines,alt?}] }）
 * 存檔：只用現有的 state.flags（00_共通規格 F-13）——聽完講故事的對話組設 flags.ST_<族>_<n> = 1，就開 STORY_<族>_<n> 那一頁；
 *       舊存檔沒有這些旗標 → 全部當成沒解鎖。稱號放進現有的 state.titles。不另開存檔欄位。
 * 一族的格子只要有一頁開了就亮；17 族都亮＝集滿。
 */
(function () {
  'use strict';
  var TITLE = '說故事的人';
  // 卑南族原本是 ST_PUYUMA_0 一個旗標開兩頁；劇情 2026-12-12 定案改成 ST_PUYUMA_1／_2 各開一頁（00_共通規格與定案.md 定案紀錄），不再用別名
  var ALIAS = {};

  function book(data) {
    if (data && data.pages) return data;
    if (typeof window !== 'undefined' && window.STORIES) return window.STORIES;
    return { tribes: [], pages: [] };
  }
  /** STORY_ATAYAL_1 → ST_ATAYAL_1 */
  function flagOf(storyId) { return 'ST_' + String(storyId).replace(/^STORY_/, ''); }
  function page(storyId, data) {
    var P = book(data).pages;
    for (var i = 0; i < P.length; i++) if (P[i].id === storyId) return P[i];
    return null;
  }
  function isUnlocked(state, storyId) {
    var F = (state && state.flags) || {};
    if (F[flagOf(storyId)]) return true;
    return Object.keys(ALIAS).some(function (k) { return F[k] && ALIAS[k].indexOf(storyId) >= 0; });
  }
  /** 已解鎖的頁 id（照故事冊順序） */
  function unlockedIds(state, data) {
    return book(data).pages.filter(function (p) { return isUnlocked(state, p.id); }).map(function (p) { return p.id; });
  }
  /** 17 格的狀態：{ code, name, county, hint, pages:[id], unlocked:[id], open } */
  function tribes(state, data) {
    return book(data).tribes.map(function (t) {
      var un = t.pages.filter(function (id) { return isUnlocked(state, id); });
      return { code: t.code, name: t.name, county: t.county, hint: t.hint, pages: t.pages.slice(), unlocked: un, open: un.length > 0 };
    });
  }
  function counts(state, data) {
    var T = tribes(state, data), b = book(data);
    return {
      tribes: T.length, tribesOpen: T.filter(function (t) { return t.open; }).length,
      pages: b.pages.length, pagesOpen: unlockedIds(state, data).length
    };
  }
  /** 集滿＝每一族至少開一頁（資料是空的不算集滿） */
  function isComplete(state, data) {
    var c = counts(state, data);
    return c.tribes > 0 && c.tribesOpen === c.tribes;
  }
  /** 集滿就把稱號放進 state.titles（重複呼叫只加一次）；回傳這次有沒有新加 */
  function grantTitle(state, data) {
    if (!isComplete(state, data)) return false;
    var T = state.titles || (state.titles = []);
    if (T.indexOf(TITLE) >= 0) return false;
    T.push(TITLE);
    return true;
  }
  /**
   * 解鎖一頁（聽完講故事的對話組時呼叫）：設 flags.ST_<族>_<n> = 1；重複呼叫不出錯
   * 回傳 { ok, id, isNew, newTribe, complete, title }；不認得的 id 回 { ok:false, reason:'unknown' }
   */
  function unlock(state, storyId, data) {
    var p = page(storyId, data);
    if (!p || !state) return { ok: false, reason: 'unknown', id: storyId };
    var F = state.flags || (state.flags = {});
    var was = isUnlocked(state, storyId);
    var tribeWasOpen = tribes(state, data).some(function (t) { return t.code === p.tribe && t.open; });
    if (!F[flagOf(storyId)]) F[flagOf(storyId)] = 1;
    var title = grantTitle(state, data);
    return { ok: true, id: storyId, isNew: !was, newTribe: !tribeWasOpen, complete: isComplete(state, data), title: title };
  }

  var Storybook = { TITLE: TITLE, ALIAS: ALIAS, flagOf: flagOf, page: page, isUnlocked: isUnlocked, unlockedIds: unlockedIds,
    tribes: tribes, counts: counts, isComplete: isComplete, grantTitle: grantTitle, unlock: unlock };
  if (typeof window !== 'undefined') { window.JQ = window.JQ || {}; window.JQ.Storybook = Storybook; }
  if (typeof module !== 'undefined') module.exports = Storybook;
})();
