/*
 * 寶箱：要答對一題（優先數學 number 題）才打得開。答錯可以一直重試（不扣任何東西）。
 * 打開後永久記錄在存檔（state.chests），地圖上換成打開的圖塊。
 */
(function () {
  'use strict';
  var isNode = typeof module !== 'undefined' && typeof require === 'function';
  var Character = isNode ? require('./character.js') : window.JQ.Character;
  var QuestLog = isNode ? require('./questlog.js') : window.JQ.QuestLog;

  function isOpened(state, chestId) { return !!state.chests[chestId]; }

  /** 出題設定：科目、難度、優先題型 */
  // v0.7.2：有分級星數（chest.star，轉檔照 chest_grades 寫入，第 3 章起）的寶箱加 levelFirst＝先照星數再優先數字題；
  // 沒有 star 的寶箱（第 1、2 章）照原本順序（先數字題）。老闆若同意第 1、2 章也套，把下面的條件改成對所有寶箱都加 levelFirst
  function questionSpec(chest) {
    var spec = { subject: chest.subject || '數學', level: chest.level || 1, preferType: 'number' };
    if (chest.star) spec.levelFirst = true;
    return spec;
  }

  /**
   * v0.7.2 開箱前阿咕說的話（規格 C_寶箱2到4星分級規格.md 第 3 節）：有星數（chest.star，第 3 章起轉檔寫入）的寶箱依星數換一句，
   * 讓孩子開箱前就看得出難度；沒有 star 的舊寶箱（第 1、2 章）維持原句
   */
  var LOCK_LINES = {
    2: '★★ 寶箱上有數字鎖！答對就能打開。',
    3: '★★★ 這個鎖比較難，裡面的寶物比較好喔！',
    4: '★★★★ 超難的鎖！寶物最好，答錯也沒關係。'
  };
  function lockLine(chest) { return (chest && LOCK_LINES[chest.star]) || '寶箱上有數字鎖！答對就能打開。'; }

  /** 答對後呼叫：發獎勵、記錄、推進 chest 委託。回傳 {ok, gold, item, n, quests} */
  function open(state, chest, quests, data) {
    if (isOpened(state, chest.id)) return { ok: false, reason: 'opened' };
    var rw = chest.reward || {};
    var gold = rw.gold || 0;
    state.player.coins += gold;
    var item = rw.item ? String(rw.item).replace(/^item_/, '') : null;
    if (item) Character.addItem(state, item, rw.n || 1);
    var done = QuestLog.onChestOpened(state, quests || {}, chest.id, data);
    return { ok: true, gold: gold, item: item, n: item ? (rw.n || 1) : 0, quests: done };
  }

  /** 題目情境跟寶箱有關（scene/stem 含「寶箱」或 id 含 CHEST）：留給寶箱用，戰鬥不出 */
  function isChestQuestion(q) {
    if (!q) return false;
    return /寶箱/.test(q.scene || '') || /寶箱/.test(q.stem || '') || /CHEST/i.test(q.id || '');
  }

  var Chests = { isOpened: isOpened, questionSpec: questionSpec, lockLine: lockLine, open: open, isChestQuestion: isChestQuestion };
  if (typeof window !== 'undefined') { window.JQ = window.JQ || {}; window.JQ.Chests = Chests; }
  if (typeof module !== 'undefined') module.exports = Chests;
})();
