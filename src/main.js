/* 啟動：file:// 時先載入打包的圖檔，再開始遊戲 */
(function () {
  'use strict';
  /**
   * v0.7.12 直放手機的「轉成橫的」小橫條：只在地圖上可以自由走動、而且有觸控搖桿時出現。
   * 位置用畫面上實際的元素算：從搖桿、A／B 鍵上方往上找，不蓋介面、主角和阿咕；找不到空位就先不顯示，有空位再出現。
   * 主角、鏡頭停穩 0.4 秒才出現或換位置；走動中位置固定，快碰到主角、阿咕、互動提示就先收起（第 10 段：不跳位、不閃）。
   * 看得到的時間滿 8 秒或轉成橫的 → 這一頁不再出現；按「知道了」才記住。
   */
  function initRotateHint() {
    var hint = document.getElementById('rotate-hint'), key = 'bq4_rotate_hint_seen';
    var TICK = 50, STILL_MS = 400, SHOW_MS = 8000, GAP = 8, PROMPT_ROOM = 64;   // PROMPT_ROOM：替「Ⓐ 說話」互動提示留的高度，它出現時橫條不用跳開
    var NEAR_NEW = 20, NEAR_MOVE = 12;   // 離主角、阿咕多遠：找新位置時留寬一點（阿咕會上下飄）；走動中還沒碰到就先收
    var shown = false, shownMs = 0, spot = null, timer = 0, stillMs = 0, last = null;
    try { if (window.localStorage.getItem(key) === '1') return; } catch (e) { /* 網站資料被封鎖時也可以關掉提示 */ }
    function hide() { if (!hint.hidden) hint.hidden = true; }
    function close() {
      hide();
      window.clearInterval(timer);
      window.removeEventListener('resize', update);
    }
    /** 地圖場景、可以自由走動：標題、取名、開場、對話、面板、戰鬥、換地圖都不算 */
    function walking() {
      var J = window.JQ, G = J.Game, s = G && G.mapScene, hud = document.getElementById('hud');
      return !!(s && s.p && !s.transitioning && s.sys && s.sys.isActive() && !G.mapChanging && !G.blocked() &&
        !J.UI.isOpen() && !(J.Opening && J.Opening.isPlaying()) && hud && !hud.hidden);
    }
    function hits(a, b) { return a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom; }
    /** 畫面上看得到的介面（狀態框、上排按鈕、小地圖、互動提示、搖桿、A／B 鍵、提示訊息、字幕、譜板）的位置 */
    function uiRects() {
      var skip = { hud: 1, pad: 1, toasts: 1, layer: 1, 'sr-live': 1, 'rotate-hint': 1 };
      return Array.prototype.filter.call(document.querySelectorAll('#hud > *, #pad > *, #toasts > *, #ui > *'), function (e) { return !skip[e.id]; })
        .map(function (e) { return e.getBoundingClientRect(); })
        .filter(function (r) { return r.width > 0 && r.height > 0; });
    }
    /** 地圖上的人物（主角、阿咕）在畫面上的位置；沒有或看不見 → null */
    function spriteRect(p) {
      var s = window.JQ.Game.mapScene, cam = s.cameras && s.cameras.main;
      if (!p || !cam || p.visible === false) return null;
      var cv = s.game.canvas.getBoundingClientRect(), k = cam.zoom * cv.width / (s.scale.width || 1);
      var x = cv.left + (p.x - cam.worldView.x) * k, y = cv.top + (p.y - cam.worldView.y) * k, w = p.displayWidth * k, h = p.displayHeight * k;
      return { left: x - w * p.originX, top: y - h * p.originY, right: x + w * (1 - p.originX), bottom: y + h * (1 - p.originY) };
    }
    /** 每次檢查先看主角、鏡頭停穩多久；換場、對話、面板也要重新算。阿咕上下飄、主角呼吸不算在動 */
    function watchStill() {
      if (window.innerHeight <= window.innerWidth || !walking()) { stillMs = 0; last = null; return; }
      var s = window.JQ.Game.mapScene, cam = s.cameras.main, p = s.player, v = cam.worldView, now = [p.x, p.y, v.x, v.y, cam.zoom * 100];
      var moving = s.p.moving || (s.p.path && s.p.path.length) || !last || now.some(function (n, i) { return Math.abs(n - last[i]) > 0.1; });
      if (moving) { last = now; stillMs = 0; } else stillMs += TICK;
    }
    /** fresh＝現在是收起來的，要重新出現 */
    function findSpot(w, h, fresh) {
      var ui = uiRects(), x = Math.round((window.innerWidth - w) / 2), y, top = window.innerHeight, m = GAP / 2, still = stillMs >= STILL_MS;
      // 每次都算主角和阿咕現在的位置（第 9 段）：走到橫條下面時，橫條要自己讓開
      var s = window.JQ.Game.mapScene, who = [spriteRect(s.player), spriteRect(s.pet)].filter(Boolean);
      function free(y0, near) {
        var r = { left: x - m, top: y0 - m, right: x + w + m, bottom: y0 + h + m };
        var wide = { left: r.left - near, top: r.top - near, right: r.right + near, bottom: r.bottom + near };
        return !ui.some(function (a) { return hits(r, a); }) && !who.some(function (a) { return hits(wide, a); });
      }
      if (x < GAP) return null;
      if (spot && free(spot.y, fresh ? NEAR_NEW : still ? 0 : NEAR_MOVE)) return { x: x, y: spot.y };   // 原位還可以就不動，才不會跳來跳去
      if (!still) return null;   // 還在走動：不換位置，先收起來
      Array.prototype.forEach.call(document.querySelectorAll('#pad > *'), function (e) {
        var b = e.getBoundingClientRect();
        if (b.height > 0) top = Math.min(top, b.top);
      });
      var low = Math.floor(top - GAP - h);
      for (y = low - PROMPT_ROOM; y >= GAP; y -= GAP) if (free(y, NEAR_NEW)) return { x: x, y: y };
      return free(low, NEAR_NEW) ? { x: x, y: low } : null;   // 小手機主角站在畫面中間：上面放不下 → 貼著搖桿上方（互動提示出現時先讓開）
    }
    function update() {
      if (window.innerHeight <= window.innerWidth) { if (shown) close(); return; }
      var pad = document.getElementById('pad');
      if (!pad || pad.hidden || !walking()) { hide(); return; }
      var fresh = hint.hidden;
      if (fresh && stillMs < STILL_MS) return;   // 換場、走動、鏡頭還在移動時不要冒出來
      if (fresh) { hint.style.visibility = 'hidden'; hint.hidden = false; }   // 先量大小；同一瞬間就放好或收回，不會閃
      var box = hint.getBoundingClientRect(), at = findSpot(box.width, box.height, fresh);
      if (!at) { hide(); return; }
      hint.style.left = at.x + 'px';
      hint.style.top = at.y + 'px';
      hint.style.visibility = '';
      spot = at;
      shown = true;
    }
    function tick() {
      watchStill();
      update();
      if (!hint.hidden && (shownMs += TICK) > SHOW_MS) close();
    }
    hint.querySelector('button').addEventListener('click', function () {
      try { window.localStorage.setItem(key, '1'); } catch (e) { /* 這一頁仍會關掉 */ }
      close();
    });
    window.addEventListener('resize', update);
    timer = window.setInterval(tick, TICK);
  }
  /** 待辦 #37：同一台裝置開了兩個分頁，兩邊會互相蓋掉存檔 → 別的分頁存檔時在這一頁提醒（只提醒，不重新載入、不改存檔；一分鐘最多一次）。這一頁在背景時，等玩家切回來再說 */
  function initOtherTabHint() {
    var pending = false, last = 0;
    function tell() {
      if (!pending || document.hidden) return;
      pending = false;
      if (last && Date.now() - last < 60000) return;
      last = Date.now();
      window.JQ.UI.toast('這個遊戲在別的分頁也開著，請只留一個。', 6000);
    }
    window.addEventListener('storage', function (e) {
      if (e.key !== window.JQ.Save.SAVE_KEY || !e.newValue || !window.JQ.Game.state) return;
      pending = true;
      tell();
    });
    window.addEventListener('visibilitychange', tell);
  }
  function start() {
    initRotateHint();
    window.JQ.Assets.preparePack().then(function () {
      try { window.JQ.Game.boot(); if (window.JQ.TestMode) window.JQ.TestMode.badge(document); initOtherTabHint(); }
      catch (e) {
        console.error(e);
        var p = document.createElement('p');
        p.style.cssText = 'color:#fff;padding:24px;font-size:22px';
        p.textContent = '遊戲啟動失敗，請重新整理頁面。（' + e.message + '）';
        document.body.appendChild(p);
      }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
