/*
 * 勇者大冒險II v0.7.13 — 月相轉盤畫面（第 6 章八仙洞 ED2，機關 PZ_C06_MOON；資料寫 ui:'moondial' 才會開）
 *  規格：企劃/03_第2期/第6章_月相轉盤/月相轉盤_實作規格.md
 *  8 個月相圍一圈，拖石盤、按 ◀ ▶、鍵盤左右鍵轉一格；「放月光」（空白鍵、Enter、Z）才算作答；「離開」（Esc、B）隨時可退。
 *  月亮只改 left／top，絕對不旋轉（轉了上弦月會看起來像下弦月）；石盤底圖也不轉。
 *  進度、對錯、台詞都由 game.js 的 G.moonDial 提供（host），這裡不碰存檔、不寫答案。
 *  三種排法：desk（960×540，424 石盤，整張等比縮放）、land（手機橫放，320 石盤，字不縮）、port（手機直放，320 石盤，也能玩）。
 */
(function () {
  'use strict';
  var J = (typeof window !== 'undefined' ? window : globalThis).JQ = (typeof window !== 'undefined' ? window : globalThis).JQ || {};

  // 8 格中心（從石盤圖左上角算；第 0 格＝月光窗，順時針）
  var SLOTS = {
    424: [[214, 71], [314, 112], [354, 209], [314, 306], [214, 349], [114, 306], [72, 209], [114, 112]],
    320: [[162, 54], [237, 85], [267, 158], [237, 231], [162, 263], [86, 231], [54, 158], [86, 85]]
  };
  var MOON = { 424: 88, 320: 64 }, RING = { 424: 100, 320: 76 };
  var START = 4;          // 一開始滿月在月光窗下（不是任何一盞燈的答案）
  var BIG_AFTER = 900;    // 第 3 次錯：先看到「燈沒有亮」，再打開並排大畫面（毫秒）
  // 壁畫 3×3 的位置（欄、列）與通往下一個月相的箭頭
  var MURAL = [[2, 1, '▶'], [3, 1, '▼'], [3, 2, '▼'], [3, 3, '◀'], [2, 3, '◀'], [1, 3, '▲'], [1, 2, '▲'], [1, 1, '▶']];

  function mod8(n) { return ((n % 8) + 8) % 8; }

  /** 石盤中心（8 格的平均，拖動和算弧線用） */
  function center(size) {
    var s = SLOTS[size];
    return [(s[2][0] + s[6][0]) / 2, (s[0][1] + s[4][1]) / 2];
  }
  /** 月相 phase 在石盤轉到 pos（可以有小數）時的中心點 [x, y]；沿著圓弧走 */
  function moonPos(size, phase, pos) {
    var s = SLOTS[size], c = center(size), v = mod8(phase - pos), a = Math.floor(v), f = v - a;
    var p = s[a % 8], q = s[(a + 1) % 8];
    if (!f) return [p[0], p[1]];
    var rp = Math.hypot(p[0] - c[0], p[1] - c[1]), rq = Math.hypot(q[0] - c[0], q[1] - c[1]);
    var tp = Math.atan2(p[1] - c[1], p[0] - c[0]), d = Math.atan2(q[1] - c[1], q[0] - c[0]) - tp;
    while (d < 0) d += Math.PI * 2;
    var r = rp + (rq - rp) * f, t = tp + d * f;
    return [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)];
  }

  /**
   * 排法：可用寬高 → { mode, dial, k, w, h, box:{ 名稱:[left, top, w, h] }, big:{…} }（座標是舞台座標，畫面＝舞台×k）
   * k 只有 desk 可以小於 1（最小 0.95）；手機排法寬度不到 640 的極小螢幕才會縮。
   */
  function layout(w, h) {
    var kd = Math.min(w / 960, h / 540), g = 8, k, W, H;
    if (w >= h && kd >= 0.95) {
      return {
        mode: 'desk', narrow: false, dial: 424, k: kd, w: 960, h: 540,
        box: {
          left: [16, 14, 350, 512], dial: [388, 58, 424, 424],
          prev: [388, 462, 64, 64], next: [748, 462, 64, 64],
          leave: [838, 14, 108, 64], reset: [838, 88, 108, 64], fire: [838, 426, 108, 100], ng: [820, 220, 132, 150]
        },
        big: { slab: [18, 18, 326, 300], say: [18, 330, 326, 100], back: [18, 442, 326, 80], mural: [362, 18, 580, 504], moon: 64 }
      };
    }
    if (w >= h) {
      k = w < 640 ? w / 640 : Math.max(1, Math.min(w / 844, h / 390)); W = w / k; H = h / k;
      var narrow = W < 800, rw = narrow ? 112 : 180, dx = W - g - rw - g - 320, rx = W - g - rw, half = (rw - g) / 2, lw = narrow ? 210 : 300, sh = narrow ? 102 : 90;
      return {
        mode: 'land', narrow: narrow, dial: 320, k: k, w: W, h: H,
        box: {
          left: [g, g, dx - g * 2, H - g * 2], dial: [dx, Math.max(0, Math.min(52, (H - 320) / 1.35)), 320, 320],
          leave: [rx, g, half, 64], reset: [rx + half + g, g, half, 64],
          ng: [rx, 78, rw, H - 78 - 170],
          prev: [rx, H - g - 80 - g - 64, half, 64], next: [rx + half + g, H - g - 80 - g - 64, half, 64], fire: [rx, H - g - 80, rw, 80]
        },
        big: { slab: [g, g, lw, H - g * 4 - 64 - sh], say: [g, H - g * 2 - 64 - sh, lw, sh], back: [g, H - g - 64, lw, 64], mural: [g * 2 + lw, g, W - g * 3 - lw, H - g * 2], moon: narrow ? 48 : 64 }
      };
    }
    k = Math.max(1, Math.min(w / 360, h / 640)); W = w / k; H = Math.max(640, h / k);
    var ox = (W - 320) / 2;
    return {
      mode: 'port', narrow: false, dial: 320, k: k, w: W, h: H,
      box: {
        chips: [g, g, W - 200, 56], reset: [W - 184, g, 84, 56], leave: [W - 92, g, 84, 56],
        clue: [g, 70, W - g * 2, 126], dial: [ox, 198, 320, 320], ng: [ox + 90, 198 + 98, 142, 120],
        prev: [g, 520, 80, 54], fire: [g + 88, 520, W - g * 2 - 176, 54], next: [W - g - 80, 520, 80, 54],
        agu: [g, 580, W - g * 2, H - 580 - 4]
      },
      big: { slab: [g, g, W - g * 2, 128], say: [g, 140, W - g * 2, 64], mural: [g, 210, W - g * 2, H - 210 - 72], back: [g, H - 64, W - g * 2, 56], moon: 48 }
    };
  }

  /** 石刻牌的字：去掉「黃燈石刻牌：」和每句的引號，一句一行 */
  function clueText(lines) {
    return (lines || []).filter(function (l) { return l && l.who !== 'agu'; }).map(function (l) {
      return String(l.text || '').replace(/^[^「]{0,6}石刻牌：/, '').replace(/[「」]/g, '');
    });
  }

  /**
   * 不碰畫面的規則：位置、換燈、作答。host 要有 pz、lamp、isLit(lamp)、press(lamp, cardId)
   */
  function controller(host) {
    var pz = host.pz, lamps = (pz.lamps || []).slice().sort(function (a, b) { return a.order - b.order; });
    var c = {
      pos: START, lamp: host.lamp || lamps[0], lamps: lamps, over: false,
      idx: function () { return mod8(c.pos); },
      card: function () { return pz.cards[c.idx()]; },
      turn: function (d) { if (!c.over) c.pos += d; return c.idx(); },
      reset: function () { c.pos += ((START - c.idx() + 12) % 8) - 4; return c.idx(); },   // 走近的那一邊回去
      litN: function () { return lamps.filter(function (l) { return host.isLit(l); }).length; },
      /** 下一盞還沒亮的（從現在這盞往後找，繞一圈） */
      nextLamp: function () {
        var i = lamps.indexOf(c.lamp);
        for (var n = 1; n <= lamps.length; n++) { var l = lamps[(i + n) % lamps.length]; if (!host.isLit(l)) return l; }
        return null;
      },
      fire: function () {
        if (c.over) return null;
        var r = host.press(c.lamp, c.card().id);
        if (r.result === 'solved' || r.result === 'done') c.over = true;
        else if (r.result === 'lit' || r.result === 'already') c.lamp = c.nextLamp() || c.lamp;
        return r;
      }
    };
    return c;
  }

  /** 鍵盤 → 動作；B 是離開（Esc 由 dom.js 共用處理） */
  function keyAct(key) {
    if (key === 'ArrowLeft') return 'prev';
    if (key === 'ArrowRight') return 'next';
    if (key === 'Enter' || key === ' ' || key === 'z' || key === 'Z') return 'fire';
    if (key === 'b' || key === 'B') return 'leave';
    return null;
  }

  function reduceMotion(settings) {
    var BF = J.BattleFlow;
    try { return !!(BF && BF.reduceMotion && BF.reduceMotion(settings, BF.systemReducedMotion())); } catch (e) { return false; }
  }
  function art(key) { return J.Assets && J.Assets.has(key) ? J.Assets.resolveUrl(J.Assets.info(key).file) : ''; }
  /**
   * 石牆背景（960×540）鋪滿 w×h 時的 [寬, 高, 左, 上]：等比放大到蓋滿；圖裡的月光在 x=600，對準石盤中心，對不到就停在圖的邊（不露底色）。
   * 直的方向從上面貼起，月光才會在石盤上方。
   */
  var WALL = { key: 'ui_c06_moon_wall', w: 960, h: 540, light: 600 };
  function wallBox(lay, w, h) {
    var s = Math.max(w / WALL.w, h / WALL.h), W = Math.ceil(WALL.w * s), H = Math.ceil(WALL.h * s);
    var cx = Math.max(0, (w - lay.w * lay.k) / 2) + (lay.box.dial[0] + center(lay.dial)[0]) * lay.k;
    return [W, H, Math.round(Math.min(0, Math.max(w - W, cx - WALL.light * s))), 0];
  }
  /** 只換背景圖；圖沒登記或下載失敗，style.css 的深藍底色會留著 */
  function paintWall(node, lay, w, h) {
    var url = art(WALL.key), b = wallBox(lay, w, h);
    Object.assign(node.style, { backgroundImage: url ? 'url("' + url + '")' : '', backgroundRepeat: 'no-repeat', backgroundSize: b[0] + 'px ' + b[1] + 'px', backgroundPosition: b[2] + 'px ' + b[3] + 'px' });
  }
  function put(node, b) { Object.assign(node.style, { left: b[0] + 'px', top: b[1] + 'px', width: b[2] + 'px', height: b[3] + 'px' }); }
  function onTop(node) { var ly = document.getElementById('layer'); return !!(ly && ly.lastElementChild && ly.lastElementChild.contains(node)); }

  var current = null;   // 開著時 { ctl, layout(), … }（測試、除錯用）

  /** 打開轉盤；回傳 Promise：'solved'（三盞全亮）或 'leave' */
  function open(host) {
    var h = J.UI.h, pz = host.pz, cards = pz.cards, ctl = controller(host), rm = reduceMotion(host.settings);
    return new Promise(function (resolve) {
      var handle, lay = null, shown = START, raf = 0, locked = false, done = false, drag = null, ngTimer = 0, bigTimer = 0, bigHandle = null, bigBox = null;

      // ---- 石盤
      var face = h('img.md-face', { alt: '', draggable: 'false' });
      var ring = h('img.md-ring', { alt: '', draggable: 'false' });
      var moons = cards.map(function () { return h('img.md-moon', { alt: '', draggable: 'false' }); });
      var phase = h('b');
      var hub = h('div.md-hub', { role: 'status', 'aria-live': 'polite', 'aria-atomic': 'true' }, [h('span', { text: '月光照著' }), phase]);
      var dial = h('div.md-dial', {}, [face, ring].concat(moons, [hub]));
      // ---- 按鈕
      var prev = h('button.md-prev', { 'aria-label': '往回轉一格', onclick: function (e) { act('prev', e); } }, ['◀']);
      var next = h('button.md-next', { 'aria-label': '往前轉一格', onclick: function (e) { act('next', e); } }, ['▶']);
      var fire = h('button.md-fire', { onclick: function () { act('fire'); } }, ['放月光']);
      var leave = h('button.md-leave', { onclick: function () { act('leave'); } }, ['離開']);
      var reset = h('button.md-reset', { 'aria-label': '重來，石盤轉回一開始的位置', onclick: function (e) { act('reset', e); } }, ['重來']);
      // ---- 左邊：三盞燈、石刻牌、阿咕
      var chipImg = {}, chipBox = {};
      var chips = h('div.md-chips', {}, ctl.lamps.map(function (l) {
        var a = (pz.map_art || []).filter(function (x) { return x.lamp === l.order; })[0];
        chipImg[l.order] = h('img', { alt: '', src: a ? art(a.art) : '', draggable: 'false' });
        return (chipBox[l.order] = h('div.md-chip', { role: 'img' }, [chipImg[l.order], h('span', { text: l.label })]));
      }));
      var clueHead = h('h3'), clueBody = h('div.md-cluebody');
      var clue = h('div.md-slab.md-clue', {}, [clueHead, clueBody]);
      function aguFace() {
        var s = h('span.md-aguface', { 'aria-hidden': 'true' });
        // innerHTML 安全：key 是固定字串，domIcon 會跳脫文字（和 starphotos.js 同一個做法）
        s.innerHTML = J.Assets && J.Assets.domIcon ? J.Assets.domIcon('npc_agu', { size: 48, label: '咕', alt: '阿咕' }) : '';
        return s;
      }
      var say = h('div.md-say', { 'aria-live': 'polite' });
      var bigBtn = h('button.md-bigbtn', { onclick: function () { openBig(); } }, ['放大看線索']);
      var agu = h('div.md-agu', {}, [aguFace(), h('div.md-aguside', {}, [say, bigBtn])]);
      var left = h('div.md-left');
      var ng = h('div.md-ng', { role: 'status', 'aria-live': 'polite', hidden: true });
      var stage = h('div.md-stage', {}, [left, dial, prev, next, fire, reset, leave, ng]);
      var root = h('div.md-root', {}, [stage]);

      // ---- 畫
      function paintMoons() {
        if (!lay) return;
        var half = MOON[lay.dial] / 2;
        moons.forEach(function (m, i) {
          var p = moonPos(lay.dial, i, shown);
          m.style.left = Math.round((p[0] - half) * 10) / 10 + 'px'; m.style.top = Math.round((p[1] - half) * 10) / 10 + 'px';
        });
      }
      function paintName(i) {
        var t = cards[i].name;
        if (phase.textContent !== t) phase.textContent = t;
        moons.forEach(function (m, k) { m.classList.toggle('on', k === i); });
      }
      function spin() {   // 慢慢滑到 ctl.pos；減少動態＝直接到
        paintName(ctl.idx());
        if (raf) { cancelAnimationFrame(raf); raf = 0; }
        if (rm || typeof requestAnimationFrame !== 'function') { shown = ctl.pos; paintMoons(); return; }
        var from = shown, to = ctl.pos, t0 = null, ms = Math.min(420, 170 + 60 * Math.abs(to - from));
        (function frame(t) {
          if (done) return;
          if (t0 === null && t !== undefined) t0 = t;
          var f = t === undefined ? 0 : Math.min(1, (t - t0) / ms);
          shown = f >= 1 ? to : from + (to - from) * (1 - (1 - f) * (1 - f));
          paintMoons();
          raf = f >= 1 ? 0 : requestAnimationFrame(frame);
        })();
      }
      function clueLines(l) { return clueText(host.lines(host.clue(l).id)); }
      function paintLamp() {
        ctl.lamps.forEach(function (l) {
          var on = !!host.isLit(l), now = l === ctl.lamp;
          chipBox[l.order].classList.toggle('lit', on); chipBox[l.order].classList.toggle('now', now);
          chipBox[l.order].setAttribute('aria-label', l.label + (on ? '，亮了' : now ? '，正在轉這一盞' : '，還沒亮'));
        });
        clueHead.textContent = ctl.lamp.label + '石刻牌';
        while (clueBody.firstChild) clueBody.removeChild(clueBody.firstChild);
        clueLines(ctl.lamp).forEach(function (t) { clueBody.appendChild(h('div', { text: t })); });
        paintHint();
      }
      /** 這盞燈現在該給的提示台詞 id（太暗時不可以先露出內容，改說「要有光照過來」） */
      function hintId() {
        var n = host.wrongN(ctl.lamp), c = host.clue(ctl.lamp), id = J.Puzzle.dialHint(pz, ctl.lamp, n);
        return c.dark && n === 2 ? c.id : id;
      }
      function aguLine(id) {
        var ls = host.lines(id).filter(function (l) { return l.who === 'agu'; });
        return ls.length ? ls[0].text : '';
      }
      function paintHint() {
        var n = host.wrongN(ctl.lamp), port = lay && lay.mode === 'port', dark = host.clue(ctl.lamp).dark;
        bigBtn.hidden = n < 3;
        agu.classList.toggle('has-big', n >= 3);
        say.textContent = n ? aguLine(hintId())
          : dark ? aguLine(host.clue(ctl.lamp).id)
            : port ? '咕，拖石盤來轉。手機轉成橫的，會看得更清楚。'
              : lay && lay.narrow ? '咕，拖石盤來轉。轉好了，按「放月光」。'
              : '咕，用手指拖石盤，或按 ◀ ▶ 轉。轉好了，按「放月光」。';
      }
      function relayout() {
        if (done) return;
        var w = root.clientWidth, hh = root.clientHeight;
        if (!w || !hh) return;
        lay = layout(w, hh);
        mark(root); if (bigBox) mark(bigBox);
        fit(stage, w, hh); paintWall(root, lay, w, hh);
        if (lay.mode === 'port') { stage.appendChild(chips); stage.appendChild(clue); stage.appendChild(agu); put(chips, lay.box.chips); put(clue, lay.box.clue); put(agu, lay.box.agu); }
        else [chips, clue, agu].forEach(function (n) { n.removeAttribute('style'); left.appendChild(n); });
        left.hidden = lay.mode === 'port';
        var parts = { left: left, dial: dial, prev: prev, next: next, fire: fire, leave: leave, reset: reset, ng: ng };
        Object.keys(parts).forEach(function (k) { if (lay.box[k]) put(parts[k], lay.box[k]); });
        var big = lay.dial === 424, sz = MOON[lay.dial], rg = RING[lay.dial], s0 = SLOTS[lay.dial][0], c = center(lay.dial);
        face.src = art('ui_moon_dial_' + lay.dial);
        ring.src = art('ui_moon_window_on_' + lay.dial);
        put(face, [0, 0, lay.dial, lay.dial]); put(ring, [s0[0] - rg / 2, s0[1] - rg / 2, rg, rg]);
        moons.forEach(function (m, i) { m.src = art('ui_moon_' + i + (big ? '_88' : '')); m.style.width = m.style.height = sz + 'px'; });
        put(hub, [c[0] - (big ? 90 : 70), c[1] - 40, big ? 180 : 140, 80]);
        paintMoons(); paintHint(); layoutBig();
      }
      function mark(node) {
        ['desk', 'land', 'port'].forEach(function (m) { node.classList.toggle('md-' + m, m === lay.mode); });
        node.classList.toggle('md-narrow', !!lay.narrow);
      }
      function fit(st, w, hh) {   // 舞台置中、等比放大；直放太矮時可以往下捲
        Object.assign(st.style, { width: lay.w + 'px', height: lay.h + 'px', left: Math.max(0, (w - lay.w * lay.k) / 2) + 'px', top: Math.max(0, (hh - lay.h * lay.k) / 2) + 'px', transform: Math.abs(lay.k - 1) < 0.001 ? 'none' : 'scale(' + lay.k + ')' });
      }

      // ---- 並排大畫面：左邊石刻牌、右邊壁畫（不標答案）
      var bigParts = null;
      function openBig() {
        if (bigHandle || done) return;
        var body = h('div.md-cluebody', {}, clueLines(ctl.lamp).map(function (t) { return h('div', { text: t }); }));
        var slab = h('div.md-slab', {}, [h('h3', { text: ctl.lamp.label + '石刻牌' }), body]);
        var talk = h('div.md-agu', {}, [aguFace(), h('div.md-aguside', {}, [h('div.md-say', { text: aguLine(pz.dialog_big) })])]);
        var back = h('button.md-back', { onclick: function () { bigHandle.close(); } }, ['看好了，回去試試']);
        var mural = h('div.md-mural', { role: 'img', 'aria-label': '壁畫：' + cards.map(function (c) { return c.name + '，' + c.date; }).join('；') }, cards.map(function (c, i) {
          var m = MURAL[i];
          return h('div.md-cell', { style: { gridColumn: String(m[0]), gridRow: String(m[1]) } }, [
            h('img', { alt: '', src: art('ui_moon_' + i), draggable: 'false' }), h('b', { text: c.name }), h('span', { text: c.date }),
            h('i.md-arrow' + (m[2] === '▶' ? '.to-r' : m[2] === '◀' ? '.to-l' : m[2] === '▼' ? '.to-d' : '.to-u'), { 'aria-hidden': 'true', text: m[2] })
          ]);
        }).concat([h('div.md-cell.md-mid', { style: { gridColumn: '2', gridRow: '2' } }, [h('b', { text: '月相輪' }), h('span', { text: '順著箭頭看' })])]));
        var st = h('div.md-stage', {}, [slab, talk, mural, back]);
        bigBox = h('div.md-root.md-big', {}, [st]);
        bigParts = { stage: st, slab: slab, say: talk, back: back, mural: mural };
        layoutBig();
        bigHandle = J.UI.open(bigBox, { label: '放大看線索', focus: back, onClose: closedBig });
        var c0 = bigHandle.close; bigHandle.close = function (silent) { c0(silent); if (silent) closedBig(); };
      }
      function closedBig() { bigHandle = bigBox = bigParts = null; if (!done) setTimeout(function () { if (!done && !bigHandle && onTop(root)) fire.focus(); }, 40); }
      function layoutBig() {
        if (!bigParts || !lay) return;
        mark(bigBox);
        fit(bigParts.stage, root.clientWidth, root.clientHeight);
        ['slab', 'say', 'back', 'mural'].forEach(function (k) { put(bigParts[k], lay.big[k]); });
        bigParts.mural.style.setProperty('--moon', lay.big.moon + 'px');
      }

      // ---- 動作
      function act(what, ev) {
        if (done) return;
        if (what === 'leave') { finish('leave'); return; }
        if (locked || drag) return;
        if (what === 'prev' || what === 'next') { ctl.turn(what === 'next' ? 1 : -1); hideNg(); spin(); }
        else if (what === 'reset') { ctl.reset(); hideNg(); spin(); }
        else if (what === 'fire') { doFire(); return; }
        if (ev && ev.detail > 0) fire.focus();   // 滑鼠、手指點完把焦點放回「放月光」，再按 Enter 就是作答
      }
      function hideNg() { clearTimeout(ngTimer); ng.hidden = true; }
      function doFire() {
        hideNg();
        locked = true;
        var r = ctl.fire();
        if (!r) { locked = false; return; }
        if (r.result === 'solved' || r.result === 'done') { finish('solved'); return; }
        if (r.result === 'lit') {
          paintLamp();
          host.say(pz.dialog_one).then(function () { locked = false; if (!done) fire.focus(); });
          return;
        }
        if (r.result === 'wrong') {
          var l0 = host.lines((pz.dialog_wrong || [])[0])[0];
          ng.textContent = l0 ? l0.text : '燈沒有亮。';
          ng.hidden = false;
          ngTimer = setTimeout(hideNg, 3500);
          if (!rm) { dial.classList.remove('md-shake'); void dial.offsetWidth; dial.classList.add('md-shake'); }
          paintHint();
          var id = hintId();
          if (id && host.voice) host.voice(id);
          if (r.wrongN === 3) { bigTimer = setTimeout(function () { locked = false; openBig(); }, BIG_AFTER); return; }
        }
        setTimeout(function () { locked = false; }, 350);
      }
      function finish(v) {
        if (done) return;
        done = true;
        clearTimeout(ngTimer); clearTimeout(bigTimer);
        if (raf) cancelAnimationFrame(raf);
        document.removeEventListener('keydown', onKey);
        document.removeEventListener('keyup', onKeyUp);
        window.removeEventListener('resize', relayout);
        if (bigHandle) bigHandle.close(true);
        rawClose(true);
        current = null;
        resolve(v);
      }

      // ---- 拖石盤
      function angle(e) {
        var r = dial.getBoundingClientRect(), c = center(lay.dial), k = r.width / lay.dial;
        return Math.atan2(e.clientY - r.top - c[1] * k, e.clientX - r.left - c[0] * k);
      }
      dial.addEventListener('pointerdown', function (e) {
        if (locked || drag || done || !lay || (e.button || 0) !== 0) return;
        e.preventDefault();
        if (raf) { cancelAnimationFrame(raf); raf = 0; }
        shown = ctl.pos;
        drag = { id: e.pointerId, last: angle(e), sum: 0 };
        try { dial.setPointerCapture(e.pointerId); } catch (x) { /* 忽略 */ }
        dial.classList.add('md-drag');
      });
      dial.addEventListener('pointermove', function (e) {
        if (!drag || e.pointerId !== drag.id) return;
        var a = angle(e), d = a - drag.last;
        while (d > Math.PI) d -= Math.PI * 2;
        while (d < -Math.PI) d += Math.PI * 2;
        drag.last = a; drag.sum += d / (Math.PI / 4);
        shown = ctl.pos - (rm ? Math.round(drag.sum) : drag.sum);
        hideNg(); paintMoons(); paintName(mod8(Math.round(ctl.pos - drag.sum)));
      });
      function drop(e) {
        if (!drag || e.pointerId !== drag.id) return;
        var n = Math.round(ctl.pos - drag.sum) - ctl.pos;
        drag = null; dial.classList.remove('md-drag');
        ctl.turn(n); spin(); fire.focus();
      }
      dial.addEventListener('pointerup', drop);
      dial.addEventListener('pointercancel', drop);

      // ---- 鍵盤
      function onKey(e) {
        if (done) return;
        var a = keyAct(e.key);
        if (!a) return;
        if (bigBox && onTop(bigBox)) { if (a === 'leave') { e.preventDefault(); bigHandle.close(); } return; }
        if (!onTop(root)) return;
        var f = document.activeElement;
        if (a === 'fire' && (e.key === 'Enter' || e.key === ' ') && f && f !== fire && f.tagName === 'BUTTON' && root.contains(f)) return;   // 用 Tab 選到別的按鈕：讓那顆按鈕自己動作
        e.preventDefault();
        if (e.repeat && a !== 'prev' && a !== 'next') return;
        act(a);
      }
      function onKeyUp(e) { if (e.key === ' ' && onTop(root) && document.activeElement === fire) e.preventDefault(); }   // 空白鍵已經在按下時作答，放開不要再點一次

      handle = J.UI.open(root, { label: pz.title || '月相轉盤', focus: fire, onClose: function () { finish('leave'); } });
      var rawClose = handle.close;
      handle.close = function (silent) { if (silent) finish('leave'); else rawClose(); };   // closeAll（換地圖等）也要收乾淨
      document.addEventListener('keydown', onKey);
      document.addEventListener('keyup', onKeyUp);
      window.addEventListener('resize', relayout);
      relayout(); paintLamp(); paintName(ctl.idx());
      current = { ctl: ctl, act: act, root: root, moons: moons, layout: function () { return lay; }, state: function () { return { locked: locked, big: !!bigHandle, shown: shown }; } };
    });
  }

  var api = { SLOTS: SLOTS, START: START, center: center, moonPos: moonPos, layout: layout, wallBox: wallBox, clueText: clueText, controller: controller, keyAct: keyAct, open: open, current: function () { return current; } };
  J.MoonDial = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})();
