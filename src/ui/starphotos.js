/*
 * 勇者大冒險II v0.7.7 — 星空照片畫面（V3「宇宙旅行：由近到遠」，老闆 2026-12-20 選定）
 *  天文館 TI2 的「星象投影機」「天文望遠鏡模型」地標：台詞說完後打開（game.js readNote → StarPhotos.forNote）。
 *  畫面：上方航線（兩段＋「越來越遠 →」）、左邊大圖＋正下方標示文字、右邊「第 N 站／共 M 站」＋名稱＋阿咕泡泡、
 *        「◀ 回上一站」「下一站 ▶」「✕ 關閉」；最後一站之後是「旅行結束！照片來源」頁（名稱＋標示原文＋授權＋官方頁網址文字）。
 *  操作：按鈕；鍵盤 →／Z／空白鍵／Enter＝下一站（A 鍵），←＝回上一站，Esc＝關閉（B 鍵，dom.js 共用）；手機左右滑。
 *  照片只在打開時載入當下這一站和下一站（不進開場預載、不進 packed_assets）。不寫任何存檔 key、不連外。
 *  資料：data/starphotos.js（window.STAR_PHOTOS）。
 */
(function () {
  'use strict';
  var J = window.JQ = window.JQ || {};

  function data() { return window.STAR_PHOTOS || null; }
  /** 台詞 id → 照片組（'projector'／'telescope'）；不是入口回傳 null */
  function forNote(dialogId) { var d = data(); return (d && d.entries && d.entries[dialogId]) || null; }
  function setOf(key) { var d = data(); return (d && d.sets && d.sets[key]) || null; }
  function photoUrl(id) {
    var d = data(), url = ((d && d.dir) || 'assets/starphotos/') + id + '.webp';
    return J.Assets && J.Assets.versioned ? J.Assets.versioned(url) : url;
  }
  /** 這一段從第幾站開始（航線分段標籤用） */
  function legStarts(set) {
    return (set.legs || []).map(function (lg) {
      var at = -1;
      set.items.some(function (it, k) { if (it.leg === lg.key) { at = k; return true; } return false; });
      return { key: lg.key, name: lg.name, at: at };
    });
  }
  function legName(set, key) { var n = ''; (set.legs || []).forEach(function (lg) { if (lg.key === key) n = lg.name; }); return n; }
  /** 換站：回傳新的位置（-1 不動）；最後一站再按下一站＝來源頁（index === items.length） */
  function step(i, n, dir) { var j = i + dir; return j < 0 || j > n ? i : j; }
  function reduceMotion(G) {
    var BF = J.BattleFlow, st = G && G.state;
    try { return !!(BF && BF.reduceMotion && BF.reduceMotion(st && st.settings, BF.systemReducedMotion())); } catch (e) { return false; }
  }

  var current = null;   // 開著時 { setKey, i, handle }（測試、除錯用）

  /** 打開一組照片；回傳 Promise（關掉時 resolve） */
  function open(setKey, G) {
    var set = setOf(setKey);
    if (!set || !set.items || !set.items.length || !J.UI) return Promise.resolve();
    var h = J.UI.h, n = set.items.length, rm = reduceMotion(G);
    return new Promise(function (resolve) {
      var i = 0, handle;
      // 航線
      var dots = set.items.map(function (it, k) {
        return h('span.sp-dot', { style: { left: (n > 1 ? k / (n - 1) * 100 : 50) + '%' }, 'aria-hidden': 'true' });
      });
      var labs = legStarts(set).map(function (lg) {
        return h('span.sp-leg', { style: { left: (n > 1 ? lg.at / (n - 1) * 100 : 0) + '%' }, text: (lg.at > 0 ? '▶ ' : '') + lg.name });
      });
      var route = h('div.sp-route', { 'aria-hidden': 'true' }, [
        h('div.sp-labs', {}, labs.concat([h('span.sp-far', { text: '越來越遠 →' })])),
        h('div.sp-track', {}, [h('span.sp-line')].concat(dots))
      ]);
      var closeBtn = h('button.sp-close.primary', { onclick: function () { handle.close(); }, 'aria-label': '關閉照片' }, ['✕ 關閉']);
      // 照片
      var img = h('img.sp-img', { alt: '', decoding: 'async', draggable: 'false' });
      var frame = h('div.sp-frame', {}, [img]);
      var credit = h('div.sp-credit');
      // 右邊
      var stop = h('div.sp-stop');
      var name = h('h2.sp-name');
      var agu = h('span.sp-agu', { 'aria-hidden': 'true' });
      // innerHTML 安全：domIcon 的 key 是固定字串 'npc_agu'，網址來自 sprites.js、文字經 Assets.esc 跳脫（和 dom.js 對話頭像同一個做法）
      agu.innerHTML = J.Assets && J.Assets.domIcon ? J.Assets.domIcon('npc_agu', { size: 72, label: '咕', alt: '阿咕' }) : '';
      var bubble = h('div.sp-bubble', { 'aria-live': 'polite' });
      var prevBtn = h('button.sp-prev', { onclick: function () { go(-1); } }, ['◀ 回上一站']);
      var nextBtn = h('button.sp-next.primary', { onclick: function () { go(1); } }, ['下一站 ▶']);
      var side = h('div.sp-side', {}, [
        h('div.sp-head', {}, [stop, name]),
        h('div.sp-talk', {}, [agu, bubble]),
        h('div.sp-row', {}, [prevBtn, nextBtn])
      ]);
      var main = h('div.sp-main', {}, [h('div.sp-photo', {}, [frame, credit]), side]);
      // 來源頁
      var list = h('ol.sp-list', { tabindex: '0', 'aria-label': '照片來源清單' }, set.items.map(function (it) {
        return h('li', {}, [
          h('b', { text: it.name }),
          h('div', { text: '標示：' + it.credit }),
          h('div', { text: '授權：' + it.lic }),
          h('div.sp-page', { text: '官方頁：' + it.page })
        ]);
      }));
      var backBtn = h('button', { onclick: function () { go(-1); } }, ['◀ 回最後一站']);
      var againBtn = h('button.primary', { onclick: function () { show(0); } }, ['再旅行一次']);
      var end = h('div.sp-end', { hidden: true }, [
        h('h2', { text: '旅行結束！照片來源' }),
        h('p.sp-hint', { text: set.other_hint ? '咕！' + set.other_hint + '。' : '' }),
        list,
        h('div.sp-row', {}, [backBtn, againBtn])
      ]);
      var box = h('div.win.starphotos' + (rm ? '.sp-rm' : ''), { 'data-set': setKey }, [
        h('div.sp-top', {}, [h('div.sp-title', { text: set.title || '' }), route, closeBtn]), main, end
      ]);

      function load(k) { if (k >= 0 && k < n) { var pre = new Image(); pre.decoding = 'async'; pre.src = photoUrl(set.items[k].id); } }
      function show(k) {
        i = k;
        if (current) current.i = i;
        dots.forEach(function (d, j) { d.className = 'sp-dot' + (j < i ? ' done' : j === i ? ' now' : ''); });
        if (i >= n) {   // 來源頁
          main.hidden = true; end.hidden = false; list.scrollTop = 0;
          J.UI.announce('旅行結束！照片來源');
          setTimeout(function () { if (document.body.contains(againBtn)) againBtn.focus(); }, 0);
          return;
        }
        main.hidden = false; end.hidden = true;
        var it = set.items[i];
        img.src = photoUrl(it.id); img.alt = it.name;
        load(i + 1);   // 只先載下一站
        stop.textContent = '第 ' + (i + 1) + ' 站／共 ' + n + ' 站・' + legName(set, it.leg);
        name.textContent = it.name;
        bubble.textContent = '咕！' + it.text;
        credit.textContent = '照片：' + it.credit;
        credit.title = '照片：' + it.credit;
        prevBtn.disabled = i === 0;
        nextBtn.textContent = i === n - 1 ? '旅行結束 ▶' : '下一站 ▶';
        if (!rm) { frame.classList.remove('sp-in'); void frame.offsetWidth; frame.classList.add('sp-in'); }
        if (document.activeElement === prevBtn && prevBtn.disabled) nextBtn.focus();
      }
      function go(dir) {
        var j = step(i, n, dir);
        if (j === i) return;
        if (J.Audio && J.Audio.play) J.Audio.play('select');
        var wasEnd = i >= n;
        show(j);
        if (wasEnd && document.body.contains(nextBtn)) nextBtn.focus();
      }
      function onTop() { var layer = document.getElementById('layer'); return !!(layer && layer.lastElementChild && layer.lastElementChild.contains(box)); }
      function onKey(e) {
        if (!onTop()) return;
        var tag = e.target && e.target.tagName;
        if (e.key === 'ArrowRight' || e.key === 'z' || e.key === 'Z') { e.preventDefault(); if (i < n) go(1); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
        else if ((e.key === ' ' || e.key === 'Enter') && tag !== 'BUTTON') { e.preventDefault(); if (i < n) go(1); }
      }
      // 手機左右滑（上下滑留給來源頁捲動）
      var sx = null, sy = 0;
      main.addEventListener('pointerdown', function (e) { sx = e.clientX; sy = e.clientY; });
      main.addEventListener('pointerup', function (e) {
        if (sx === null) return;
        var dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
        if (Math.abs(dx) >= 50 && Math.abs(dx) > Math.abs(dy) * 1.3) go(dx < 0 ? 1 : -1);
      });
      main.addEventListener('pointercancel', function () { sx = null; });

      document.addEventListener('keydown', onKey);
      handle = J.UI.open(box, {
        label: set.title || '星空照片', focus: nextBtn,
        onClose: function () { cleanup(); resolve(); }
      });
      current = { setKey: setKey, i: 0, handle: handle, box: box };
      var cleanup = function () { document.removeEventListener('keydown', onKey); current = null; };
      // 用 handle.close(true)（不呼叫 onClose）關掉時也要清
      var close0 = handle.close;
      handle.close = function (silent) { close0(silent); if (silent) { cleanup(); resolve(); } };
      show(0);
    });
  }

  J.StarPhotos = { open: open, forNote: forNote, setOf: setOf, photoUrl: photoUrl, legStarts: legStarts, step: step,
    isOpen: function () { return !!current; }, current: function () { return current; } };
  if (typeof module !== 'undefined' && module.exports) module.exports = J.StarPhotos;
})();
