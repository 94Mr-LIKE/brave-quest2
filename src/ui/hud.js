/* 抬頭資訊（名字、等級、經驗值、體力、魔力、金幣、按鈕）、靠近提示、觸控虛擬搖桿與 A／B 鍵 */
(function () {
  'use strict';
  var J = window.JQ;
  var hudEl, promptEl, padEl, refs = {};

  function bar(cls, label) {
    var fill = document.createElement('i');
    var b = J.UI.h('span.bar.' + cls, { role: 'progressbar', 'aria-label': label, 'aria-valuemin': '0', 'aria-valuemax': '100' }, [fill]);
    return { el: b, fill: fill };
  }

  function init(handlers) {
    var h = J.UI.h;
    hudEl = document.getElementById('hud');
    promptEl = document.getElementById('prompt');
    padEl = document.getElementById('pad');
    refs.name = h('span.name');
    refs.level = h('span');
    refs.exp = bar('exp', '經驗值');
    refs.hp = bar('hp', '體力');
    refs.hpText = h('span');
    refs.mp = bar('mp', '魔力');
    refs.mpText = h('span');
    refs.coins = h('span');
    var card = h('div.win.hud-card', { 'aria-label': '冒險者狀態' }, [
      refs.name, refs.level, h('span', {}, ['經驗值 ', refs.exp.el]),
      h('span', {}, ['體力 ', refs.hp.el, ' ', refs.hpText]), h('span', {}, ['魔力 ', refs.mp.el, ' ', refs.mpText]), refs.coins
    ]);
    refs.questCount = h('span.badge', { 'aria-hidden': 'true' });
    // BQ2 v0.6 前端B（v2 第五節）：任務列表改成「偵探筆記」；加「問阿咕」（第 1 次第 1 層提示、再按第 2 層）
    refs.questBtn = h('button.hud-notebook', { onclick: handlers.quests, 'aria-label': '筆記（偵探筆記）' }, ['📒 筆記', refs.questCount]);
    refs.aguBtn = h('button.hud-agu', { onclick: handlers.askAgu || function () {}, 'aria-label': '問阿咕（提示）' }, ['🦉 問阿咕']);
    var btns = h('div.hud-buttons', {}, [
      refs.questBtn, refs.aguBtn,
      h('button', { onclick: handlers.journal, 'aria-label': '冒險手帳' }, ['📔 手帳']),
      h('button', { onclick: handlers.bag, 'aria-label': '背包與裝備' }, ['🎒 背包']),
      h('button', { onclick: handlers.settings, 'aria-label': '家長設定' }, ['⚙️ 設定'])
    ]);
    hudEl.innerHTML = '';
    hudEl.appendChild(card);
    hudEl.appendChild(btns);

    // 觸控：左下虛擬搖桿（拖曳方向與力度控制移動，放開就停；v1.0.6 8 個方向，可以斜走）、右下 A 鍵（對話／調查）與 B 鍵（取消／選單）
    var C = J.CONFIG;
    padEl.innerHTML = '';
    var knob = h('div.knob');
    var joy = h('div.joystick', { role: 'application', 'aria-label': '移動搖桿：按住往想走的方向拖，也可以斜著走', style: { width: C.JOYSTICK_SIZE + 'px', height: C.JOYSTICK_SIZE + 'px' } }, [knob]);
    var active = null;
    var joyDir = null;   // v1.0.6 目前搖桿的方向（8 方向；遲滯用）：放開、重新按下時清掉
    function moveKnob(e) {
      var r = joy.getBoundingClientRect();
      var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      var dx = e.clientX - cx, dy = e.clientY - cy;
      var rad = r.width / 2;
      var dist = Math.sqrt(dx * dx + dy * dy);
      var force = Math.min(1, dist / rad);
      var k = dist > rad ? rad / dist : 1;
      knob.style.transform = 'translate(' + (dx * k) + 'px,' + (dy * k) + 'px)';
      // v1.0.6 斜走：8 個 45° 扇區，目前方向的扇區邊界放寬約 8°（手指抖動時不會在兩個方向間跳）；力度照舊控制速度
      var dir = J.Move8.joyDir(dx, dy, force, C.JOYSTICK_DEADZONE, joyDir);
      joyDir = dir;
      handlers.joystick(dir, force);
    }
    var holdUntil = 0;   // 外圈輕點：保持方向一小段時間讓主角走一步（期間忽略 lostpointercapture 的放開）
    function release(e) {
      if (holdUntil > Date.now()) return;
      if (active === null || (e && e.pointerId !== active)) return;
      active = null;
      joyDir = null;
      knob.style.transform = '';
      handlers.joystick(null, 0);
    }
    // v0.9：按下後先等一下（拖超過 10px 或按住 150ms 才算在用搖桿）；很快放開＝「輕點」→ 當作點了搖桿底下的地圖
    var start = null, engaged = false, armT = 0, lastE = null;
    var pressSeq = 0;   // 每次按下 +1：外圈輕點的放開計時器只放開「自己那一次」按壓（快速連點、滑鼠同一個 pointerId 都不會誤放開新的按壓）
    joy.addEventListener('pointerdown', function (e) {
      holdUntil = 0; pressSeq++; joyDir = null;
      e.preventDefault(); active = e.pointerId; try { joy.setPointerCapture(e.pointerId); } catch (x) { /* 忽略 */ }
      start = { x: e.clientX, y: e.clientY, t: Date.now() }; engaged = false; lastE = e;
      clearTimeout(armT);
      armT = setTimeout(function () { if (active !== null && !engaged) { engaged = true; moveKnob(lastE); } }, 150);
    });
    joy.addEventListener('pointermove', function (e) {
      if (active !== e.pointerId) return;
      e.preventDefault(); lastE = e;
      if (!engaged && start && Math.abs(e.clientX - start.x) + Math.abs(e.clientY - start.y) > 10) engaged = true;
      if (engaged) moveKnob(e);
    });
    joy.addEventListener('pointerup', function (e) {
      if (active === e.pointerId && !engaged && start && Date.now() - start.t < 300) {
        clearTimeout(armT);
        var s0 = start, r0 = joy.getBoundingClientRect();
        var dx = s0.x - (r0.left + r0.width / 2), dy = s0.y - (r0.top + r0.height / 2);
        if (Math.sqrt(dx * dx + dy * dy) <= r0.width / 2 * 0.25 && handlers.mapTap) {
          // 點在搖桿中心附近：當作點了搖桿底下的地圖（例如被搖桿蓋住的寶箱）
          release(e);
          handlers.mapTap(s0.x, s0.y);
        } else {
          // 點在外圈：照搖桿的方向走一步
          moveKnob({ clientX: s0.x, clientY: s0.y });
          holdUntil = Date.now() + 140;
          var mySeq = pressSeq;
          setTimeout(function () {
            if (pressSeq !== mySeq) return;   // 這 150ms 內又按下了：新的按壓自己管，不動它
            holdUntil = 0;
            if (active === e.pointerId) release(e);
          }, 150);
        }
        return;
      }
      clearTimeout(armT);
      release(e);
    });
    joy.addEventListener('pointercancel', release);
    joy.addEventListener('lostpointercapture', release);
    var size = C.TOUCH_BUTTON_SIZE + 'px';
    var abtn = h('button.abtn.primary', { onclick: handlers.action, 'aria-label': 'A 鍵：對話、調查', style: { width: size, height: size } }, ['A']);
    var bbtn = h('button.bbtn', { onclick: handlers.cancel, 'aria-label': 'B 鍵：取消、打開選單', style: { width: size, height: size } }, ['B']);
    padEl.appendChild(joy);
    padEl.appendChild(bbtn);
    padEl.appendChild(abtn);
    // 遊戲區域不要觸發瀏覽器的雙擊縮放、下拉重新整理
    ['dblclick', 'gesturestart'].forEach(function (ev) {
      document.getElementById('game').addEventListener(ev, function (e) { e.preventDefault(); }, { passive: false });
      padEl.addEventListener(ev, function (e) { e.preventDefault(); }, { passive: false });
    });
    setTouchMode('auto');
  }

  /** 待辦 #56：搖桿顯示時 body 掛 pad-on，樣式不用 :has(#pad…)（舊 Safari 不支援） */
  function syncPadClass() {
    var cl = document.body && document.body.classList;
    if (cl) cl[padEl.hidden ? 'remove' : 'add']('pad-on');
  }

  /** 'auto'（觸控裝置自動顯示）／'on'／'off' */
  function setTouchMode(mode) {
    var coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    padEl.dataset.touch = (mode === 'on' || (mode !== 'off' && coarse)) ? '1' : '';
    if (!hudEl.hidden) padEl.hidden = !padEl.dataset.touch;
    syncPadClass();
  }

  /** 現在有沒有顯示觸控搖桿與 A／B 鍵（沿用 setTouchMode 的判斷：設定「自動」＝觸控裝置） */
  function touchOn() { return !!(padEl && padEl.dataset.touch); }
  /**
   * v0.7.5 給玩家看的「按 Ⓐ／Ⓑ」：有觸控 A／B 鍵時照舊；用鍵盤玩時換成實際的鍵（Ⓐ＝空白鍵，Ⓑ＝Esc 鍵）。
   * 鍵盤的 A 鍵是往左走（bindKeys），不改它的功能。
   */
  function keyText(s) {
    if (s == null || touchOn()) return s;
    return String(s).replace(/\s*Ⓐ\s*/g, '空白鍵').replace(/\s*Ⓑ\s*/g, ' Esc 鍵 ');
  }

  function show(on) {
    hudEl.hidden = !on;
    padEl.hidden = !(on && padEl.dataset.touch);
    syncPadClass();
    if (!on) promptEl.hidden = true;
  }

  function setBar(b, cur, max) {
    var p = max > 0 ? Math.max(0, Math.min(1, cur / max)) : 0;
    b.fill.style.width = (p * 100).toFixed(0) + '%';
    b.el.setAttribute('aria-valuenow', String(Math.round(p * 100)));
  }

  /** s = Character.stats */
  function update(state, s) {
    if (!hudEl || hudEl.hidden && !refs.name) return;
    var p = state.player;
    refs.name.textContent = p.name + (p.title ? '〔' + p.title + '〕' : '');
    var n = (J.Game && J.Game.data) ? J.QuestLog.journal(state, J.Game.data.quests, J.Game.data).active.length : 0;
    refs.questCount.textContent = n ? String(n) : '';
    refs.questCount.hidden = !n;
    refs.questBtn.setAttribute('aria-label', '筆記（偵探筆記，進行中的委託 ' + n + ' 個）');   // L-8：和畫面上的字「筆記」一致
    refs.level.textContent = '等級 ' + p.level + '・' + (s.jobName || '');
    // BQ2 v0.6 整合：經驗條改用 BQ2 經驗表（和戰鬥結算 addExpV06 一致；職階讀 jobs.js tier）
    var jobT = ((J.Game && J.Game.data && J.Game.data.jobs) || window.JOBS || {})[p.job] || {};
    var need = J.Exp.expToNextV06 ? J.Exp.expToNextV06(p.level, jobT.tier || 'novice') : J.Exp.expToNext(p.level);
    setBar(refs.exp, p.exp, need);
    refs.exp.el.title = p.exp + ' / ' + need;
    setBar(refs.hp, p.hp, s.maxHp);
    refs.hpText.textContent = p.hp + '/' + s.maxHp;
    setBar(refs.mp, p.mp, s.maxMp);
    refs.mpText.textContent = p.mp + '/' + s.maxMp;
    refs.coins.textContent = '🪙 金幣 ' + p.coins;
  }

  /** 靠近可以互動的東西時顯示提示按鈕；text = null 隱藏 */
  function prompt(text, onClick) {
    if (!text) { promptEl.hidden = true; promptEl.innerHTML = ''; return; }
    var touch = touchOn();
    var key = text + (touch ? '|t' : '|k');
    if (promptEl.dataset.text === key && !promptEl.hidden) return;
    promptEl.dataset.text = key;
    promptEl.innerHTML = '';
    // v0.7.5（老闆：「這個按 A 也沒用，是空白鍵」）：有觸控 A 鍵時寫 Ⓐ；用鍵盤時寫實際的鍵「空白鍵」（Enter、Z 也可以）。按鈕本身用滑鼠／手指點也會觸發
    promptEl.appendChild(J.UI.h('button.primary', { onclick: onClick }, touch ? ['Ⓐ ' + text] : [J.UI.h('span.keycap', { text: '空白鍵' }), ' ' + keyText(text)]));
    promptEl.hidden = false;
  }

  /** 地名提示（換地圖時的地圖名稱；v0.9.5 也用在地標，cls＝'place-banner'） */
  function mapBanner(name, cls) {
    var n = J.UI.h('div.win.map-banner' + (cls ? '.' + cls : ''), { text: name, 'aria-hidden': 'true' });
    // v0.8 有觸控搖桿（手機、平板）：字幕蓋在狀態列那一框上面（同位置同大小），不壓地圖、主角、小地圖；電腦照舊
    var pad = document.getElementById('pad'), card = document.querySelector('#hud:not([hidden]) .hud-card');
    var cr = pad && !pad.hidden && card ? card.getBoundingClientRect() : null;
    if (cr && cr.width > 40 && cr.height > 20) {
      n.classList.add('on-card');
      n.style.left = Math.round(cr.left) + 'px'; n.style.top = Math.round(cr.top) + 'px';
      n.style.width = Math.round(cr.width) + 'px'; n.style.minHeight = Math.round(cr.height) + 'px';
    }
    document.getElementById('ui').appendChild(n);
    setTimeout(function () { if (n.parentNode) n.parentNode.removeChild(n); }, 2700);
    J.UI.announce('來到了' + name);
  }

  window.JQ = window.JQ || {};
  window.JQ.HUD = { init: init, show: show, setTouchMode: setTouchMode, update: update, prompt: prompt, mapBanner: mapBanner, touchOn: touchOn, keyText: keyText };
})();
