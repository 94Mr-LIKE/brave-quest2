/* 首頁職業樹（老闆「BQ2 首頁要跟 BQ1 一樣，能看到職業樹」；移植一代 v4.2.x 的 jobtree.js）
 * 不連網、不寫 localStorage（只讀 bq4_save 決定預設性別和「減少動態效果」）、不顯示轉職地點（老闆的決定 4）。
 * 圖示只用二代 64×80、8 方向的走路圖（舊格式、一代四方向圖不顯示，免得比例不一）。
 * 節點與配方線全部由 JOBS＋JOBS_LATER 產生，不寫死職業清單；出師等級讀 JOB_RULES.master_level。
 * 一轉上下順序照一代老闆核定的 BASIC_ORDER；有列到的照表、資料多出來的接在後面。
 * 橫式和一代一樣「每一轉一直行」（第 2 輪 V-1 拿掉第 1 輪的左右交錯：交錯會讓配方線穿過不相關的卡片）；
 *   列距＝舞台可用高度 ÷ 列數，卡片高＝min(44, 列距−4)、最低 24px；列距 < 28px 才改成可捲動（rowLayout）。
 * 純函式：recipeOf、layoutColumn、build、trace、descendants、infoText、nextOf、recipeStrip、iconSpec、rowLayout。
 * 測試：home_tiers_tree.test.js、home_tiers_tree_r2.test.js、smoke_home_r2.py。
 */
(function () {
  'use strict';
  var TIERS = ['novice', 'basic', 'inter', 'adv'];
  var DirRows = typeof module !== 'undefined' && module.exports ? require('../systems/dirrows.js') : window.JQ.DirRows;
  var TIER_LABEL = { novice: '見習', basic: '一轉', inter: '二轉', adv: '三轉' };
  // 一轉由上往下的順序：一代老闆核定（附圖 E）；資料裡沒列到的（例如二代的盜賊）接在後面
  var BASIC_ORDER = ['fighter', 'swordsman', 'mage', 'priest', 'dancer', 'bard', 'jester', 'shepherd', 'archer', 'sailor', 'tamer', 'merchant'];
  // 二轉、三轉的最小間距（單位＝一轉的一格）
  var GAP = { inter: 1.2, adv: 1.5 };
  // 橫式列距與卡片高（px）：卡片最高 44、最低 24、上下留 4；列距 < 28 改捲動（每列 48）；卡片 < 30 字級 14
  var ROW = { max: 44, min: 24, gap: 4, minPitch: 28, scrollPitch: 48, smallBelow: 30 };
  var HINT = '點一個職業，看看要先練哪些職業。';
  var SAVE_KEY = 'bq4_save';
  var SVGNS = 'http' + '://www.w3.org/2000/svg';   // SVG 的命名空間（只是名字，不會連網）

  function recipeOf(job) { return job && Array.isArray(job.recipe) ? job.recipe : []; }
  function masterLevel(rules, tier) {
    var lv = rules && rules.master_level && rules.master_level[tier];
    return Number.isInteger(lv) && lv > 0 ? lv : null;
  }
  function idsOfTier(jobs, tier) { return Object.keys(jobs || {}).filter(function (id) { return jobs[id] && jobs[id].tier === tier; }); }
  function round6(v) { return Math.round(v * 1e6) / 1e6; }

  /**
   * 一欄的位置：items [{id, y（想放的高度）}]、opts {gap, min, max} → 依高度排序後的 [{id, y}]
   * 1) 依高度排序（一樣高照輸入順序）；2) 重疊的併成一組，整組放在「各自想放的高度」的平均（相鄰剛好差 gap）；
   * 3) 由上往下保證 ≥ min、和上一個至少差 gap，再由下往上保證 ≤ max。
   */
  function layoutColumn(items, opts) {
    var gap = opts.gap, min = opts.min, max = opts.max;
    var list = items.map(function (o, i) { return { id: o.id, y: o.y, i: i }; }).sort(function (a, b) { return a.y - b.y || a.i - b.i; });
    var blocks = [];   // { n 個數, sum Σ(想放的高度 − 組內序號×gap) }
    list.forEach(function (o) {
      blocks.push({ n: 1, sum: o.y });
      while (blocks.length > 1) {
        var cur = blocks[blocks.length - 1], prev = blocks[blocks.length - 2];
        if (prev.sum / prev.n + prev.n * gap <= cur.sum / cur.n + 1e-9) break;
        blocks.pop();
        prev.sum += cur.sum - prev.n * gap * cur.n;
        prev.n += cur.n;
      }
    });
    var ys = [];
    blocks.forEach(function (b) { for (var k = 0; k < b.n; k++) ys.push(b.sum / b.n + k * gap); });
    for (var i = 0; i < ys.length; i++) ys[i] = Math.max(ys[i], i ? ys[i - 1] + gap : min);
    for (var j = ys.length - 1; j >= 0; j--) ys[j] = Math.max(min, Math.min(ys[j], j < ys.length - 1 ? ys[j + 1] - gap : max));
    return list.map(function (o, k) { return { id: o.id, y: round6(ys[k]) }; });
  }

  /** 整棵樹：columns（每欄由上往下的 id）、nodes [{id, name, tier, y}]、edges 配方連線 [{from, to, lv}]、fan 見習→一轉、rows 列數 */
  function build(jobs, rules) {
    jobs = jobs || {};
    var basic = idsOfTier(jobs, 'basic');
    var ordered = BASIC_ORDER.filter(function (id) { return basic.indexOf(id) >= 0; });
    var cols = { novice: idsOfTier(jobs, 'novice'), basic: ordered.concat(basic.filter(function (id) { return BASIC_ORDER.indexOf(id) < 0; })), inter: [], adv: [] };
    var y = {}, rows = Math.max(1, cols.basic.length), max = rows - 1;
    cols.basic.forEach(function (id, i) { y[id] = i; });
    var mid = cols.basic.length ? cols.basic.reduce(function (s, id) { return s + y[id]; }, 0) / cols.basic.length : max / 2;
    cols.novice.forEach(function (id) { y[id] = round6(mid); });
    ['inter', 'adv'].forEach(function (tier) {
      var items = idsOfTier(jobs, tier).map(function (id) {
        var src = recipeOf(jobs[id]).filter(function (r) { return y[r] !== undefined; });
        return { id: id, y: src.length ? src.reduce(function (s, r) { return s + y[r]; }, 0) / src.length : max / 2 };
      });
      layoutColumn(items, { gap: GAP[tier], min: 0, max: max }).forEach(function (o) { cols[tier].push(o.id); y[o.id] = o.y; });
    });
    var nodes = [], edges = [], fan = [];
    TIERS.forEach(function (tier) { cols[tier].forEach(function (id) { nodes.push({ id: id, name: jobs[id].name || id, tier: tier, y: y[id] }); }); });
    ['inter', 'adv'].forEach(function (tier) {
      cols[tier].forEach(function (id) {
        recipeOf(jobs[id]).forEach(function (r) { if (y[r] !== undefined) edges.push({ from: r, to: id, lv: masterLevel(rules, jobs[r].tier) }); });
      });
    });
    cols.novice.forEach(function (n) { cols.basic.forEach(function (id) { fan.push({ from: n, to: id }); }); });
    return { columns: cols, nodes: nodes, edges: edges, fan: fan, rows: rows };
  }

  /**
   * 橫式排版（第 2 輪 V-1，和一代一樣每一轉一直行）：avail＝舞台可用高度（px，扣掉欄名）、rows＝列數（一轉個數）
   * → { scroll（列距 < 28px，連 24px 卡片都排不下 → 改成可捲動的 48px 列）, pitch 列距, card 卡片高, small（卡片 < 30px → 字級 14px） }
   * 卡片高＝min(44, 列距 − 4)、最低 24px（WCAG 2.2 的 2.5.8 最低目標 24×24）。
   */
  function rowLayout(avail, rows) {
    rows = Math.max(1, rows || 1);
    var pitch = (Number(avail) > 0 ? Number(avail) : 0) / rows;
    if (pitch < ROW.minPitch) return { scroll: true, pitch: ROW.scrollPitch, card: ROW.max, small: false };
    var card = Math.max(ROW.min, Math.min(ROW.max, pitch - ROW.gap));
    return { scroll: false, pitch: round6(pitch), card: round6(card), small: card < ROW.smallBelow };
  }

  /**
   * 同一職階照職業樹欄位由上往下的順序（一轉＝BASIC_ORDER，二轉、三轉＝build 排出來的欄位順序；第 2 輪 S-1／待辦 #53），
   * 讓底部說明「往前追：…」和手機配方列與畫面欄位一致。欄位裡沒有的接在後面照資料順序。
   */
  var rankCache = { jobs: null, rank: null };
  function sorter(jobs) {
    if (rankCache.jobs !== jobs) {
      var rank = {}, cols = build(jobs, null).columns;
      TIERS.forEach(function (tier) { (cols[tier] || []).forEach(function (id, i) { rank[id] = i; }); });
      rankCache = { jobs: jobs, rank: rank };
    }
    var keys = Object.keys(jobs), r = rankCache.rank, BIG = 1e6;
    function pos(k) { return r[k] !== undefined ? r[k] : BIG + keys.indexOf(k); }
    return function (a, b) { return TIERS.indexOf(jobs[a].tier) - TIERS.indexOf(jobs[b].tier) || pos(a) - pos(b); };
  }

  /** 往前追：recipe（直接配方）、all（一路往前追到一轉的所有職業，不含見習）、basic（其中的一轉，照一轉順序） */
  function trace(jobs, id) {
    var recipe = recipeOf(jobs[id]).filter(function (r) { return jobs[r]; });
    var seen = {}, stack = recipe.slice();
    while (stack.length) {
      var k = stack.pop();
      if (seen[k] || k === id) continue;
      seen[k] = true;
      recipeOf(jobs[k]).forEach(function (r) { if (jobs[r]) stack.push(r); });
    }
    var all = Object.keys(seen).filter(function (k) { return jobs[k].tier !== 'novice'; }).sort(sorter(jobs));
    return { recipe: recipe, all: all, basic: all.filter(function (k) { return jobs[k].tier === 'basic'; }) };
  }

  /** 會用到它的後續職業（直接或間接） */
  function descendants(jobs, id) {
    if (!id) return [];
    return Object.keys(jobs).filter(function (k) { return k !== id && recipeOf(jobs[k]).length && trace(jobs, k).all.indexOf(id) >= 0; }).sort(sorter(jobs));
  }

  function nameOf(jobs, id) { return (jobs[id] && jobs[id].name) || id; }

  /** 說明列：例「神之手　配方：戰鬥大師 Lv50＋聖騎士 Lv50（往前追：武鬥家、劍士、祭司）」 */
  function infoText(jobs, rules, id) {
    if (!id || !jobs[id]) return HINT;
    var job = jobs[id], name = nameOf(jobs, id), lv = masterLevel(rules, 'novice');
    var tr = trace(jobs, id);
    if (tr.recipe.length) {
      var s = name + '　配方：' + tr.recipe.slice().sort(sorter(jobs)).map(function (src) {
        var level = masterLevel(rules, jobs[src].tier);
        return nameOf(jobs, src) + (level ? ' Lv' + level : '');
      }).join('＋');
      var direct = tr.recipe.slice().sort().join(',');
      if (tr.basic.length && tr.basic.slice().sort().join(',') !== direct) s += '（往前追：' + tr.basic.map(function (k) { return nameOf(jobs, k); }).join('、') + '）';
      return s;
    }
    var novice = idsOfTier(jobs, 'novice')[0];
    if (job.tier === 'basic' && novice) return lv ? name + '　條件：' + nameOf(jobs, novice) + ' Lv' + lv + ' 出師' : name;
    if (job.tier === 'novice') return lv ? name + '　Lv' + lv + ' 出師，就能選' + TIER_LABEL.basic + '職業' : name;
    return name;
  }

  /** 直接用到它的下一階職業（配方裡有它的），照職階、一轉順序排 */
  function nextOf(jobs, id) {
    if (!id) return [];
    return Object.keys(jobs).filter(function (k) { return recipeOf(jobs[k]).indexOf(id) >= 0; }).sort(sorter(jobs));
  }

  /**
   * v4.2.8 直式配方列（手機直式欄距太窄、看不出連線）：{ src [{id, lv}]（由哪些職業轉來）, dst（選的）, next [id]（可以再轉成）, anyBasic（見習：任選一轉） }
   * 一轉的來源是見習（等級讀 JOB_RULES.master_level.novice，缺值 → lv null）；全部從 jobs.js 算，不寫死
   */
  function recipeStrip(jobs, rules, id) {
    if (!id || !jobs || !jobs[id]) return null;
    var job = jobs[id], src = recipeOf(job).filter(function (r) { return jobs[r]; }).sort(sorter(jobs)).map(function (r) { return { id: r, lv: masterLevel(rules, jobs[r].tier) }; });
    var novice = idsOfTier(jobs, 'novice')[0];
    if (!src.length && job.tier === 'basic' && novice) src = [{ id: novice, lv: masterLevel(rules, 'novice') }];
    return { src: src, dst: id, next: nextOf(jobs, id), anyBasic: job.tier === 'novice' };
  }

  /** 直接檢查 sprites.js 的原始條目，避免素材工具自動回退到見習或其他性別。 */
  function iconSpec(inf) {
    if (!inf || !inf.file || (inf.type && inf.type !== 'walk') || inf.frameW !== 64 || inf.frameH !== 80) return null;
    var rows = inf.rows === 8 ? DirRows.ROWS8 : inf.rows;
    if (!Array.isArray(rows) || rows.length !== 8 || !DirRows.has8(rows)) return null;
    var cols = inf.cols === undefined ? 3 : inf.cols;
    if (!Number.isInteger(cols) || cols < 1) return null;
    return { file: inf.file, fw: inf.frameW, fh: inf.frameH, cols: cols, rows: rows.length, col: Math.floor(cols / 2), row: rows.indexOf('down') };
  }

  /** 只讀這台裝置的存檔（bq4_save）；讀不到、壞掉 → null */
  function readSave(storage) {
    try {
      var raw = storage && storage.getItem(SAVE_KEY);
      var s = raw ? JSON.parse(raw) : null;
      return s && typeof s === 'object' ? s : null;
    } catch (e) { return null; }
  }
  /** 預設性別：跟存檔，沒有存檔用女 */
  function defaultGender(storage) { var s = readSave(storage); return s && s.player && s.player.gender === 'm' ? 'm' : 'f'; }
  /** 存檔裡的設定（「減少動態效果」用）；沒有 → null */
  function savedSettings(storage) { var s = readSave(storage); return s && s.settings && typeof s.settings === 'object' ? s.settings : null; }

  // ---------------------------------------------------------------- 畫面（瀏覽器）
  function J() { return window.JQ; }
  function h() { return J().UI.h.apply(null, arguments); }
  function setVars(node, o) { Object.keys(o).forEach(function (k) { node.style.setProperty(k, String(o[k])); }); }
  function storage() { try { return window.localStorage; } catch (e) { return null; } }

  /** 首頁右上角的「職業樹 ›」按鈕（title.js 的 frame() 每次重畫首頁時呼叫） */
  function mountButton(root) {
    if (!root || !window.JOBS) return null;
    var btn = h('button.jt-open', { type: 'button', 'aria-haspopup': 'dialog', 'aria-label': '打開職業樹', onclick: function () { open(btn); } }, ['職業樹 ›']);
    root.appendChild(btn);
    if (root.classList) root.classList.add('has-jt-open');   // 待辦 #56：CSS 不用 :has(.jt-open)
    return btn;
  }

  /** 打開職業樹面板；returnTo＝關掉後焦點回去的按鈕 */
  function open(returnTo) {
    var jobs = Object.assign({}, window.JOBS, window.JOBS_LATER), rules = window.JOB_RULES || {}, A = J().Assets;
    var tree = build(jobs, rules), st = storage();
    var gender = defaultGender(st), selected = null;
    var mm = typeof window.matchMedia === 'function' ? window.matchMedia.bind(window) : null;
    var flow = J().BattleFlow;
    var reduce = !!(flow && flow.reduceMotion && flow.reduceMotion(savedSettings(st), flow.systemReducedMotion()));
    var mlv = masterLevel(rules, 'novice');

    var gBtns = [['f', '女'], ['m', '男']].map(function (g) {
      return h('button.jt-g', { type: 'button', 'aria-pressed': String(gender === g[0]), 'aria-label': g[1] + '生圖示', onclick: function () { setGender(g[0]); } }, [g[1]]);
    });
    var closeBtn = h('button.jt-close', { type: 'button', 'aria-label': '關閉職業樹', onclick: function () { handle.close(); } }, ['✕']);
    var head = h('div.jt-head', {}, [h('div.jt-gender', { role: 'group', 'aria-label': '角色圖示' }, gBtns), h('h2.jt-title', { id: 'jt-title', text: '職業樹' }), closeBtn]);
    var labels = h('div.jt-cols', { 'aria-hidden': 'true' }, TIERS.map(function (t, i) { var n = h('span.jt-col', { text: TIER_LABEL[t] }); setVars(n, { '--col': i }); return n; }));
    var stage = h('div.jt-stage');
    setVars(stage, { '--rows': tree.rows });
    var svg = document.createElementNS(SVGNS, 'svg');
    svg.setAttribute('class', 'jt-lines'); svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('focusable', 'false');
    stage.appendChild(svg);

    var cards = {};
    tree.nodes.forEach(function (n) {
      var spr = h('span.jt-spr');
      var label = n.tier === 'novice' ? [h('span.jt-full', { text: n.name }), h('span.jt-short', { text: TIER_LABEL.novice })] : [h('span.jt-name', { text: n.name })];
      var btn = h('button.jt-card.jt-' + n.tier, { type: 'button', 'aria-pressed': 'false', 'aria-label': n.name + '（' + TIER_LABEL[n.tier] + '）', 'data-job': n.id,
        onclick: function () { select(selected === n.id ? null : n.id); } }, [h('span.jt-ico', { 'aria-hidden': 'true' }, [spr])].concat(label));
      setVars(btn, { '--col': TIERS.indexOf(n.tier), '--y': n.y });
      cards[n.id] = { btn: btn, spr: spr, name: n.name };
      stage.appendChild(btn);
      if (n.tier === 'novice' && mlv) {
        var note = h('span.jt-note', { text: 'Lv' + mlv + ' 出師' });
        setVars(note, { '--col': 0, '--y': n.y });
        stage.appendChild(note);
      }
    });
    var body = h('div.jt-body', {}, [labels, stage]);
    var more = h('div.jt-more', { 'aria-hidden': 'true', text: '▼ 往下滑看更多' });
    var info = h('p.jt-info', { role: 'status', 'aria-live': 'polite', text: HINT });
    // v4.2.8：直式配方列（圖示＋名稱：「戰鬥大師＋聖騎士 → 神之手」「可以再轉成 → …」）；只在手機直式顯示（CSS），讀屏照舊讀 .jt-info
    var strip = h('div.jt-recipe', { 'aria-hidden': 'true' });
    strip.hidden = true;
    var panel = h('div.win.panel.jobtree' + (reduce ? '.rm' : ''), {}, [head, h('div.jt-bodywrap', {}, [body, more]), strip, info]);

    var handle = J().UI.open(panel, { label: '職業樹', focus: closeBtn, onClose: function () {
      cleanup();
      if (returnTo && document.body.contains(returnTo)) { try { returnTo.focus(); } catch (e) { /* 忽略 */ } }
    } });
    panel.setAttribute('aria-labelledby', 'jt-title');
    panel.removeAttribute('aria-label');

    // 點遮罩關閉（按下和放開都在遮罩上才算，從面板裡拖到外面不會關）；點面板裡的空白處取消選取
    var wrap = panel.parentNode, downOnWrap = false;
    function onDown(e) { downOnWrap = e.target === wrap; }
    function onWrapClick(e) { if (e.target === wrap && downOnWrap) handle.close(); downOnWrap = false; }
    if (wrap && wrap !== panel) { wrap.addEventListener('pointerdown', onDown); wrap.addEventListener('click', onWrapClick); }
    panel.addEventListener('click', function (e) { if (selected && !(e.target.closest && e.target.closest('button'))) select(null); });

    function setGender(g) {
      gender = g;
      gBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', String((i ? 'm' : 'f') === g)); });
      Object.keys(cards).forEach(function (id) {
        var c = cards[id], key = (g === 'm' ? 'heroM_' : 'hero_') + id;
        var spec = iconSpec((window.SPRITES || {})[key]);
        var url = spec && !(A.failed && A.failed[key]) ? A.resolveUrl(spec.file) : null;
        c.spr.parentNode.hidden = !url;
        c.spr.style.backgroundImage = url ? 'url("' + String(url).replace(/["\\\n\r]/g, encodeURIComponent) + '")' : '';
        if (spec) setVars(c.spr, { '--fw': spec.fw, '--fh': spec.fh, '--cols': spec.cols, '--srows': spec.rows, '--c': spec.col, '--r': spec.row });
      });
      renderStrip();
    }

    // v4.2.8 直式配方列：圖示用卡片上同一個圖（複製節點，性別切換時重畫）
    function chip(id, kind, lv) {
      var c = cards[id], kids = [];
      if (c && !c.spr.parentNode.hidden) kids.push(c.spr.parentNode.cloneNode(true));
      kids.push(h('span.jt-cname', { text: c ? c.name : nameOf(jobs, id) }));
      if (lv) kids.push(h('span.jt-clv', { text: 'Lv' + lv }));
      return h('span.jt-chip.jt-chip-' + kind, {}, kids);
    }
    function op(t) { return h('span.jt-op', { text: t }); }
    function renderStrip() {
      while (strip.firstChild) strip.removeChild(strip.firstChild);
      var r = recipeStrip(jobs, rules, selected);
      strip.hidden = !r;
      if (!r) return;
      var row1 = h('div.jt-rrow');
      r.src.forEach(function (s, i) { if (i) row1.appendChild(op('＋')); row1.appendChild(chip(s.id, 'src', s.lv)); });
      if (r.src.length) row1.appendChild(op('→'));
      row1.appendChild(chip(r.dst, 'sel'));
      if (r.anyBasic) { row1.appendChild(op('→')); row1.appendChild(h('span.jt-rtxt', { text: (mlv ? 'Lv' + mlv + ' 出師後，' : '') + '任選一個' + TIER_LABEL.basic + '職業' })); }
      strip.appendChild(row1);
      if (r.next.length) strip.appendChild(h('div.jt-rrow', {}, [h('span.jt-rtxt', { text: '可以再轉成' }), op('→')].concat(r.next.map(function (n) { return chip(n, 'next'); }))));
      else if (!r.anyBasic) strip.appendChild(h('div.jt-rrow', {}, [h('span.jt-rtxt', { text: '這是最高階的職業' })]));
    }

    var paths = [];
    function select(id) {
      selected = id;
      var lit = {}, next = {}, nx1 = {};
      if (id) { lit[id] = true; trace(jobs, id).all.forEach(function (k) { lit[k] = true; }); descendants(jobs, id).forEach(function (k) { next[k] = true; }); nextOf(jobs, id).forEach(function (k) { nx1[k] = true; }); }
      Object.keys(cards).forEach(function (k) {
        var b = cards[k].btn;
        b.classList.toggle('is-on', !!lit[k]);
        b.classList.toggle('is-sel', k === id);
        b.classList.toggle('is-next', !!next[k]);
        b.classList.toggle('is-nx1', !!nx1[k]);   // v4.2.8：直接可以再轉成的（直式配色用）
        b.setAttribute('aria-pressed', String(k === id));
      });
      paths.forEach(function (p) {
        var on = !!(p.recipe && lit[p.from] && lit[p.to]);
        var nx = !!(p.recipe && p.from === id && nx1[p.to]);   // v4.2.8：選的 → 下一階（青色）
        p.el.classList.toggle('is-on', on);
        p.el.classList.toggle('is-nx', nx);
        if (on || nx) svg.appendChild(p.el);   // 亮的線畫在最上面
      });
      panel.classList.toggle('has-sel', !!id);
      info.textContent = infoText(jobs, rules, id);
      renderStrip();
    }

    function portrait() { return !!(mm && mm('(orientation: portrait)').matches); }
    function draw() {
      if (!document.body.contains(stage)) { cleanup(); return; }
      // 用可見區扣掉欄名計算（捲動模式的舞台會變高，不能拿舞台本身判斷是否放得下）；直式另有自己的 CSS 排版
      var tall = portrait(), lay = tall ? null : rowLayout(body.clientHeight - labels.offsetHeight, tree.rows);
      panel.classList.toggle('jt-scroll', !!(lay && lay.scroll));
      panel.classList.toggle('jt-small', !!(lay && lay.small));
      if (lay && !lay.scroll) stage.style.setProperty('--ch', lay.card + 'px'); else stage.style.removeProperty('--ch');
      var sr = stage.getBoundingClientRect(), W = stage.clientWidth, H = stage.clientHeight;
      svg.setAttribute('width', String(W)); svg.setAttribute('height', String(H));
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      paths = [];
      var box = {};
      Object.keys(cards).forEach(function (k) {
        var r = cards[k].btn.getBoundingClientRect();
        box[k] = { l: r.left - sr.left, r: r.right - sr.left, m: r.top - sr.top + r.height / 2 };
      });
      function add(d, e, recipe) {
        var p = document.createElementNS(SVGNS, 'path');
        p.setAttribute('d', d);
        svg.appendChild(p);
        paths.push({ el: p, from: e.from, to: e.to, recipe: recipe });
      }
      function curve(a, b) {
        var mx = (a.r + b.l) / 2, lead = Math.min(4, (b.l - a.r) / 2);
        // 先水平離開卡片，再在欄間轉彎，窄直式的粗線也不擦到同欄其他卡片。
        return 'M' + a.r + ' ' + a.m + 'H' + (a.r + lead) + 'C' + mx + ' ' + a.m + ' ' + mx + ' ' + b.m + ' ' + (b.l - lead) + ' ' + b.m + 'H' + b.l;
      }
      tree.fan.forEach(function (e) {
        var a = box[e.from], b = box[e.to];
        if (!a || !b) return;
        // 直式：主幹＋分枝直線（捲動時不會糾成一束）；橫式：扇形曲線
        if (tall) { var tx = (a.r + b.l) / 2; add('M' + a.r + ' ' + a.m + 'H' + tx + 'V' + b.m + 'H' + b.l, e, false); }
        else add(curve(a, b), e, false);
      });
      tree.edges.forEach(function (e) { if (box[e.from] && box[e.to]) add(curve(box[e.from], box[e.to]), e, true); });
      select(selected);
      updateMore();
      // 待辦 #57：給 smoke 等條件用（取代固定毫秒等待）：drawn＝畫過幾次、pending＝還有沒有排定的重算
      panel.dataset.drawn = String((Number(panel.dataset.drawn) || 0) + 1);
      panel.dataset.pending = '0';
    }

    // 重算節流：最多每 100 毫秒一次（最後一次一定會算）
    var timer = null, last = 0, ro = null, raf = window.requestAnimationFrame || function (f) { return setTimeout(f, 16); };
    function schedule() {
      if (timer) return;
      panel.dataset.pending = '1';
      timer = setTimeout(function () { timer = null; last = Date.now(); raf(draw); }, Math.max(0, 100 - (Date.now() - last)));
    }
    function updateMore() { more.hidden = body.scrollHeight - body.clientHeight - body.scrollTop <= 8; }
    body.addEventListener('scroll', updateMore, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('orientationchange', schedule);
    if (typeof window.ResizeObserver === 'function') { ro = new window.ResizeObserver(schedule); ro.observe(body); ro.observe(stage); }
    var cleaned = false;
    function cleanup() {
      if (cleaned) return;
      cleaned = true;
      window.removeEventListener('resize', schedule);
      window.removeEventListener('orientationchange', schedule);
      if (ro) ro.disconnect();
      if (timer) { clearTimeout(timer); timer = null; }
    }

    setGender(gender);
    raf(draw);
    return handle;
  }

  var JobTree = { TIERS: TIERS, TIER_LABEL: TIER_LABEL, GAP: GAP, HINT: HINT, BASIC_ORDER: BASIC_ORDER, ROW: ROW, rowLayout: rowLayout,
    recipeOf: recipeOf, nextOf: nextOf, recipeStrip: recipeStrip, build: build, layoutColumn: layoutColumn, trace: trace, descendants: descendants, infoText: infoText, iconSpec: iconSpec,
    defaultGender: defaultGender, savedSettings: savedSettings, mountButton: mountButton, open: open };
  if (typeof window !== 'undefined' && window) { window.JQ = window.JQ || {}; window.JQ.JobTree = JobTree; }
  if (typeof module !== 'undefined') module.exports = JobTree;
})();
