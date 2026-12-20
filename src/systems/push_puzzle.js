/*
 * BQ2 第 2 章：通用「推物謎題」（推礦車、翹翹板撬大石共用）——純邏輯，不碰畫面。
 *
 * 謎題資料（地圖的可選欄位 pushPuzzles[]；欄位名盡量和關卡白模 level_check.py 的 puzzles type=push 對得上）：
 *   { id, flag?,                         flag＝解開後設的旗標（沒寫＝id）
 *     area:[x,y,w,h] 或 areas:{物件id:[x,y,w,h]},   物件只能在這個範圍內移動
 *     blocks:[{id,x,y}],                  可推物件起始格（礦車、墊石）
 *     targets:[[x,y]...],                 目標格（壓力板、記號）；每格都有物件壓著＝到位
 *     feedback?:[{at:[x,y],key}],         回饋格（翹翹板「遠／中」記號；pressResult 用）
 *     walls?:[[x,y]...],                  另外不能走的格子（和 canWalk 一起算）
 *     no_block?:[[x,y]...],               擋車器：主角可走、物件不能進（level_check 的 cart_block）
 *     opens?:[[x,y]...],                  解開前擋路、解開後變可走的格子（大石頭）
 *     reset?:[x,y] 或 {x,y},                       重來機關（一定在 area 外）
 *     press?:[x,y] 或 {x,y},                       有寫＝物件到位後還要在這裡按 A 才算解開（翹翹板的長木頭尾端）
 *     dialogs?:{ none, far, mid, near, stuck_hint, many_hint, done },
 *     ── v0.7 第 2 章機關（ND1、ND2）新增，都是可選 ──
 *     stuck_cells?:[[x,y]...],            卡住查表：任一個物件停在這些格子之一＝一定卡死（關卡 3 求解器算的「單獨一台就卡死」格）
 *     search?:false,                      不在遊戲裡即時搜尋卡死（只查 stuck_cells）；沒寫時由 searchable() 估狀態數自動決定
 *     min_pushes?:n, stuck_after?:n,      最短推數（規格）；推了 stuck_after 次還沒過關就提示一次（「推太多次」提示）
 *     variants?:{ 名稱:{ blocks, targets, min_pushes?, stuck_after? } }, variant?:'名稱'   降階版等；variant 有寫就用那一組物件與目標
 *     entry?:[x,y], opens_label?:'…' }    關卡 JSON 原樣帶過來（入口格、打開什麼的說明），模組不用
 *
 * 狀態 state＝{ pz, pos:{物件id:[x,y]}, done }；pz 是 create() 的結果（帶 canWalk）。所有函式都不改輸入、回傳新狀態。
 * 存檔：未解開不存（讀檔、離開地圖再回來＝物件回起始格）；解開後 serialize 存位置，永久保持。
 */
(function () {
  'use strict';

  var DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
  var D4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  var LIMIT = 200000;   // 狀態搜尋上限（和 level_check 一樣）；超過就回「不知道」

  function key(x, y) { return x + ',' + y; }
  function cellSet(list) { var s = {}; (list || []).forEach(function (c) { s[key(c[0], c[1])] = true; }); return s; }
  /** [x,y] 或 {x,y} → {x,y}；沒有 → null */
  function pt(c) { if (!c) return null; return Array.isArray(c) ? { x: c[0], y: c[1] } : { x: c.x, y: c.y }; }
  function inRect(r, x, y) { return x >= r[0] && x < r[0] + r[2] && y >= r[1] && y < r[1] + r[3]; }

  /** 由資料建立謎題。canWalk(x,y)：主角能不能站這格（地形、NPC、告示……；不用管可推物件，模組自己算） */
  function create(def, canWalk) {
    if (!def || !def.id) throw new Error('push_puzzle：謎題要有 id');
    def = withVariant(def, def.variant);
    var blocks = (def.blocks || []).map(function (b) { return { id: b.id, x: b.x, y: b.y }; });
    if (!blocks.length) throw new Error('push_puzzle ' + def.id + '：沒有可推物件');
    var areas = {};
    blocks.forEach(function (b) {
      var r = def.areas ? def.areas[b.id] : def.area;
      if (!r) throw new Error('push_puzzle ' + def.id + '：物件 ' + b.id + ' 沒有 area');
      areas[b.id] = r;
    });
    var walls = cellSet(def.walls), noBlock = cellSet(def.no_block), opens = cellSet(def.opens);
    var base = typeof canWalk === 'function' ? canWalk : function () { return true; };
    return {
      id: def.id, flag: def.flag || def.id, def: def, blocks: blocks, areas: areas,
      targets: (def.targets || []).map(function (t) { return [t[0], t[1]]; }),
      feedback: (def.feedback || []).slice(), reset: pt(def.reset), press: pt(def.press),
      noBlock: noBlock, opens: opens,
      stuckCells: cellSet(def.stuck_cells), hasStuckCells: !!(def.stuck_cells && def.stuck_cells.length),
      stuckAfter: typeof def.stuck_after === 'number' && def.stuck_after > 0 ? def.stuck_after : 0,
      /** 靜態可走（不含物件）：地形＋walls＋還沒打開的 opens */
      canWalk: function (x, y) { var k = key(x, y); return !walls[k] && !opens[k] && !!base(x, y); },
      cache: null, tooBig: false
    };
  }

  /** 降階版等：def.variants[name] 的 blocks／targets（與 min_pushes、stuck_after）蓋掉原本的；name 沒寫或找不到 → 原樣 */
  function withVariant(def, name) {
    var v = name && def.variants && def.variants[name];
    if (!v) return def;
    var out = {};
    Object.keys(def).forEach(function (k) { out[k] = def[k]; });
    ['blocks', 'targets', 'min_pushes', 'stuck_after'].forEach(function (k) { if (v[k] !== undefined) out[k] = v[k]; });
    out.variant = name;
    return out;
  }

  /**
   * 遊戲裡可不可以即時搜尋卡死（v0.7 第 2 章 ND2 保護）：
   * def.search===false → 不搜；否則估「可推物件能站的格數 n 取 物件數 k 的組合數」，超過 LIMIT 就不搜（只查 stuck_cells）。
   * ND2：大廳約 200 格、3 台 → 約 130 萬組 > 20 萬 → 不搜；ND1 教學室 1 台、WL2 1 顆 → 搜（狀態少）。
   */
  function searchable(pz) {
    if (pz.def.search === false) return false;
    var cells = {}, k = pz.blocks.length;
    pz.blocks.forEach(function (b) {
      var r = pz.areas[b.id];
      for (var y = r[1]; y < r[1] + r[3]; y++) for (var x = r[0]; x < r[0] + r[2]; x++) if (!pz.noBlock[key(x, y)] && pz.canWalk(x, y)) cells[key(x, y)] = true;
    });
    var n = Object.keys(cells).length, est = 1;
    for (var i = 0; i < k; i++) est = est * (n - i) / (i + 1);
    return est <= LIMIT;
  }

  function initial(pz) {
    var pos = {};
    pz.blocks.forEach(function (b) { pos[b.id] = [b.x, b.y]; });
    return { pz: pz, pos: pos, done: false };
  }
  function clonePos(pos) { var o = {}; Object.keys(pos).forEach(function (k) { o[k] = [pos[k][0], pos[k][1]]; }); return o; }

  function blockAt(state, x, y) {
    var ids = Object.keys(state.pos);
    for (var i = 0; i < ids.length; i++) { var p = state.pos[ids[i]]; if (p[0] === x && p[1] === y) return ids[i]; }
    return null;
  }

  /** 物件能不能進 (x,y)（不看主角）：在自己的 area、不是擋車器、主角可走的地形、沒有別的物件 */
  function enterReason(pz, pos, id, x, y, walk) {
    if (!inRect(pz.areas[id], x, y)) return 'area';
    if (pz.noBlock[key(x, y)]) return 'no_block';
    if (!walk(x, y)) return 'wall';
    for (var o in pos) if (o !== id && pos[o][0] === x && pos[o][1] === y) return 'block';
    return null;
  }

  /**
   * 推一格：dir＝'up'|'down'|'left'|'right'（或 [dx,dy]）。主角站在物件的反方向那格（呼叫端負責）。
   * 成功 → { ok:true, state:新狀態, from:[x,y]（主角下一步站這格）, to:[x,y], solved }
   * 失敗 → { ok:false, reason:'done'|'no_block_id'|'dir'|'area'|'no_block'|'wall'|'block', state:原狀態 }
   */
  function push(state, blockId, dir, canWalk) {
    var pz = state.pz;
    if (state.done) return { ok: false, reason: 'done', state: state };
    var p = state.pos[blockId];
    if (!p) return { ok: false, reason: 'no_block_id', state: state };
    var d = Array.isArray(dir) ? dir : DIRS[dir];
    if (!d || Math.abs(d[0]) + Math.abs(d[1]) !== 1) return { ok: false, reason: 'dir', state: state };
    var tx = p[0] + d[0], ty = p[1] + d[1];
    var why = enterReason(pz, state.pos, blockId, tx, ty, canWalk || pz.canWalk);
    if (why) return { ok: false, reason: why, state: state };
    var pos = clonePos(state.pos);
    pos[blockId] = [tx, ty];
    var ns = { pz: pz, pos: pos, done: false, n: (state.n || 0) + 1 };   // n＝重來後推了幾次（「推太多次」提示用）
    return { ok: true, state: ns, from: [p[0], p[1]], to: [tx, ty], solved: isSolved(ns) };
  }

  /** 物件都到位（每個目標格都有物件）。有 press 的謎題還要按 A 才算 done */
  function isSolved(state) {
    if (state.done) return true;
    var t = state.pz.targets;
    if (!t.length) return false;
    return t.every(function (c) { return blockAt(state, c[0], c[1]) !== null; });
  }
  /** 鎖住：解開（物件不能再推、也不再重設） */
  function complete(state) { return { pz: state.pz, pos: clonePos(state.pos), done: true }; }
  /** 按 press（翹翹板木頭尾端）：到位 → 'near'（呼叫端 complete）；否則看回饋格（far／mid）；都沒有 → 'none' */
  function pressResult(state) {
    if (isSolved(state)) return 'near';
    var fb = state.pz.feedback.filter(function (f) { return blockAt(state, f.at[0], f.at[1]) !== null; })[0];
    return fb ? fb.key : 'none';
  }

  /** 重來機關：未解開 → 回起始；已解開 → 不動（回原狀態） */
  function reset(state) { return state.done ? state : initial(state.pz); }

  /** 存檔：未解開回 null（不存）；已解開存 { done:true, pos } */
  function serialize(state) {
    if (!state.done) return null;
    return { done: true, pos: clonePos(state.pos) };
  }
  /** 讀檔：saved 是 serialize 的結果、JSON 字串、或 true（只知道旗標成立）→ 解開狀態；其他 → 起始狀態 */
  function deserialize(pz, saved) {
    if (typeof saved === 'string') { try { saved = JSON.parse(saved); } catch (e) { saved = null; } }
    if (saved === true) saved = { done: true };
    if (!saved || !saved.done) return initial(pz);
    var st = initial(pz), ids = pz.blocks.map(function (b) { return b.id; });
    if (saved.pos) ids.forEach(function (id) { var p = saved.pos[id]; if (p && p.length === 2) st.pos[id] = [p[0], p[1]]; });
    else ids.forEach(function (id, i) { if (pz.targets[i]) st.pos[id] = [pz.targets[i][0], pz.targets[i][1]]; });   // 只有旗標：物件放在目標格
    st.done = true;
    return st;
  }

  // ---------------------------------------------------------------- 狀態搜尋（求解、卡死判斷）
  /** 主角從 start 走得到的格子（不穿過物件）。回傳 { set, canon } */
  function region(pos, start, walk) {
    var occ = {};
    for (var id in pos) occ[key(pos[id][0], pos[id][1])] = true;
    var seen = {}, q = [], canon = null;
    var sk = key(start[0], start[1]);
    if (walk(start[0], start[1]) && !occ[sk]) { seen[sk] = true; q.push(start); }
    for (var i = 0; i < q.length; i++) {
      var c = q[i];
      if (canon === null || c[1] < canon[1] || (c[1] === canon[1] && c[0] < canon[0])) canon = c;
      for (var j = 0; j < 4; j++) {
        var nx = c[0] + D4[j][0], ny = c[1] + D4[j][1], nk = key(nx, ny);
        if (!seen[nk] && !occ[nk] && walk(nx, ny)) { seen[nk] = true; q.push([nx, ny]); }
      }
    }
    return { set: seen, canon: canon ? key(canon[0], canon[1]) : 'none' };
  }
  function stateKey(pz, pos, canon) {
    return pz.blocks.map(function (b) { return pos[b.id][0] + ',' + pos[b.id][1]; }).join(';') + '|' + canon;
  }

  /**
   * 從 state（主角在 player）出發，用「推的次數」做 BFS 走完全部可到狀態。
   * 回傳 { states:可到狀態數, dead:卡死狀態數, deadPos:卡死時物件位置, min:最少推數或 null, moves:[{id,dir,from,to}], keys, complete:沒超過上限, goodKeys }
   */
  function explore(state, player, canWalk) {
    var pz = state.pz, walk = canWalk || pz.canWalk;
    var r0 = region(state.pos, player, walk);
    var k0 = stateKey(pz, state.pos, r0.canon);
    var nodes = {}; nodes[k0] = { pos: state.pos, reg: r0.set, dist: 0, par: null };
    var q = [k0], trans = {}, goals = [];
    var names = { '1,0': 'right', '-1,0': 'left', '0,1': 'down', '0,-1': 'up' };
    for (var i = 0; i < q.length && i < LIMIT; i++) {
      var k = q[i], nd = nodes[k], tmp = { pz: pz, pos: nd.pos, done: false };
      if (isSolved(tmp)) { goals.push(k); }
      for (var bi = 0; bi < pz.blocks.length; bi++) {
        var id = pz.blocks[bi].id, p = nd.pos[id];
        for (var j = 0; j < 4; j++) {
          var dx = D4[j][0], dy = D4[j][1];
          if (!nd.reg[key(p[0] - dx, p[1] - dy)]) continue;   // 主角走不到物件後面
          var tx = p[0] + dx, ty = p[1] + dy;
          if (enterReason(pz, nd.pos, id, tx, ty, walk)) continue;
          var pos = clonePos(nd.pos); pos[id] = [tx, ty];
          var r = region(pos, p, walk), nk = stateKey(pz, pos, r.canon);
          (trans[nk] = trans[nk] || []).push(k);
          if (!nodes[nk]) {
            nodes[nk] = { pos: pos, reg: r.set, dist: nd.dist + 1, par: { k: k, id: id, dir: names[dx + ',' + dy], from: [p[0], p[1]], to: [tx, ty] } };
            q.push(nk);
          }
        }
      }
    }
    var full = q.length < LIMIT;
    var good = {}, gq = goals.slice();
    goals.forEach(function (g) { good[g] = true; });
    for (var gi = 0; gi < gq.length; gi++) (trans[gq[gi]] || []).forEach(function (pk) { if (!good[pk]) { good[pk] = true; gq.push(pk); } });
    var keys = Object.keys(nodes), dead = keys.filter(function (kk) { return !good[kk]; });
    var deadPos = {};
    dead.forEach(function (kk) { pz.blocks.forEach(function (b) { var pp = nodes[kk].pos[b.id]; deadPos[key(pp[0], pp[1])] = true; }); });
    var min = null, moves = [];
    if (goals.length) {
      var best = goals.reduce(function (a, b) { return nodes[a].dist <= nodes[b].dist ? a : b; });
      min = nodes[best].dist;
      for (var c = best; nodes[c].par; c = nodes[c].par.k) { var pr = nodes[c].par; moves.unshift({ id: pr.id, dir: pr.dir, from: pr.from, to: pr.to }); }
    }
    return { states: keys.length, dead: dead.length, deadPos: Object.keys(deadPos).sort(), min: min, moves: moves, complete: full, keyOf: k0, good: good, nodes: nodes };
  }

  /** 最少推數的解：{ min, moves } ；解不開 → { min:null, moves:[] }。player＝主角現在的格子 */
  function solve(state, canWalk, player) {
    if (isSolved(state)) return { min: 0, moves: [] };
    var r = explore(state, player || defaultPlayer(state), canWalk);
    return { min: r.min, moves: r.moves };
  }

  /**
   * 卡死：從這個狀態（主角在 player）再怎麼推都到不了目標。已解開不算卡死。
   * 搜不完（超過上限）回 false（寧可不提示也不要亂提示）。
   */
  function isDead(state, canWalk, player) {
    if (isSolved(state)) return false;
    var r = explore(state, player || defaultPlayer(state), canWalk);
    return r.complete && r.min === null;
  }

  /** 沒給主角位置時：第一顆物件旁邊第一個主角站得到的格子（只給測試、工具用；遊戲裡一定傳主角位置） */
  function defaultPlayer(state) {
    var pz = state.pz, ids = Object.keys(state.pos), walk = pz.canWalk;
    for (var i = 0; i < ids.length; i++) {
      var p = state.pos[ids[i]];
      for (var j = 0; j < 4; j++) { var x = p[0] + D4[j][0], y = p[1] + D4[j][1]; if (walk(x, y) && blockAt(state, x, y) === null) return [x, y]; }
    }
    return [state.pz.blocks[0].x, state.pz.blocks[0].y];
  }

  /**
   * 遊戲用：卡死判斷做快取（同一個謎題、同一個起始狀態只搜一次；之後查表）。
   * 推完呼叫 stuck(state, player)；查不到（例：起始狀態不同）就現場算。
   */
  function stuck(state, player) { return stuckInfo(state, player).dead; }

  /** 任一個物件停在 stuck_cells 的格子 → 那一格 [x,y]；沒有 → null（查表，不搜尋） */
  function stuckCellHit(state) {
    var pz = state.pz;
    if (!pz.hasStuckCells) return null;
    for (var id in state.pos) { var p = state.pos[id]; if (pz.stuckCells[key(p[0], p[1])]) return [p[0], p[1]]; }
    return null;
  }

  /**
   * 卡死判斷（給遊戲的提示訊號）：{ dead, by:'cell'|'search'|null, cell?, searched }
   * 1. 先查表（stuck_cells）：命中就是卡死，不搜尋。
   * 2. searchable(pz) 才搜：第一次從起始狀態搜一次存快取，之後查快取；搜不完（超過上限）就標 tooBig，之後只查表。
   * searched＝這一次有沒有跑搜尋（測試用：ND2 一定是 false）。
   */
  function stuckInfo(state, player) {
    var pz = state.pz;
    if (isSolved(state)) return { dead: false, by: null, searched: false };
    var hit = stuckCellHit(state);
    if (hit) return { dead: true, by: 'cell', cell: hit, searched: false };
    if (pz.tooBig || !searchable(pz)) { pz.tooBig = true; return { dead: false, by: null, searched: false }; }
    if (!pz.cache) {
      pz.cache = explore(initial(pz), player, pz.canWalk);
      if (!pz.cache.complete) { pz.cache = null; pz.tooBig = true; return { dead: false, by: null, searched: true }; }
    }
    var r = region(state.pos, player, pz.canWalk), k = stateKey(pz, state.pos, r.canon);
    if (pz.cache.nodes[k]) return { dead: !pz.cache.good[k], by: pz.cache.good[k] ? null : 'search', searched: true };
    var d = isDead(state, null, player);
    return { dead: d, by: d ? 'search' : null, searched: true };
  }

  /** 「推太多次」：有 stuck_after、還沒過關、重來後推的次數 ≥ stuck_after */
  function tooMany(state) { return !!(state.pz.stuckAfter && !isSolved(state) && (state.n || 0) >= state.pz.stuckAfter); }

  /** 解開後要變可走的格子 [[x,y]] */
  function openCells(pz) { return Object.keys(pz.opens).map(function (k) { var a = k.split(','); return [+a[0], +a[1]]; }); }

  /**
   * 關卡白模格式（ch02_maps_draft.json、WL2.json：頂層 carts、plates、cart_block、boulders，puzzles[type=push|push_lever]）
   * → 本模組的 pushPuzzles 定義。對不上的欄位（pits、independent）回報在 unsupported。
   */
  function fromLevel(map, p) {
    var carts = {}, plates = {};
    (map.carts || []).forEach(function (c) { carts[c.id] = c; });
    (map.plates || []).forEach(function (pl) { plates[pl.id] = pl; });
    var opens = [];
    (map.boulders || []).forEach(function (b) { if (b.cleared_by === (p.flag || p.id)) opens = opens.concat(b.cells); });
    var fb = (p.feedback_plates || []).map(function (id, i) { var pl = plates[id]; return { at: [pl.x, pl.y], key: /mid/.test(id) ? 'mid' : /far/.test(id) ? 'far' : 'fb' + i }; });
    (p.feedback || []).forEach(function (c, i) { fb.push({ at: [c[0], c[1]], key: 'fb' + i }); });
    var def = {
      id: p.id, flag: p.flag || p.id, area: p.area, areas: p.areas,
      blocks: (p.carts || []).map(function (id) { return { id: id, x: carts[id].x, y: carts[id].y }; }),
      targets: (p.plates || []).map(function (id) { return [plates[id].x, plates[id].y]; }),
      feedback: fb, no_block: (map.cart_block || []).slice(), opens: opens,
      reset: p.reset || null,
      press: p.press || null,
      dialogs: p.dialogs || {}
    };
    if (!def.area) delete def.area;
    if (!def.areas) delete def.areas;
    // v0.7 第 2 章（ND1、ND2）：入口格、打開什麼的說明原樣帶；卡住查表、推太多次、降階版（關卡格式 carts／plates → blocks／targets）
    if (p.entry) def.entry = p.entry;
    if (typeof p.opens === 'string') def.opens_label = p.opens;
    ['stuck_cells', 'stuck_after', 'min_pushes', 'search', 'variant'].forEach(function (f) { if (p[f] !== undefined) def[f] = p[f]; });
    if (p.variants) {
      def.variants = {};
      Object.keys(p.variants).forEach(function (name) {
        var v = p.variants[name], o = {};
        if (v.carts) o.blocks = v.carts.map(function (id) { return { id: id, x: carts[id].x, y: carts[id].y }; });
        if (v.plates) o.targets = v.plates.map(function (id) { return [plates[id].x, plates[id].y]; });
        ['min_pushes', 'stuck_after'].forEach(function (f) { if (v[f] !== undefined) o[f] = v[f]; });
        def.variants[name] = o;
      });
    }
    var unsupported = ['pits', 'independent', 'flags_before', 'player_start'].filter(function (f) { return p[f] !== undefined; });
    return { def: def, unsupported: unsupported };
  }

  // ---------------------------------------------------------------- 地圖接線用（MapScene 只呼叫這幾個）
  function saveKey(pz) { return '_push:' + pz.id; }
  /** 地圖沒有 pushPuzzles → []（MapScene 什麼都不做）。有 → [{ pz, state }]，已解開的照存檔還原 */
  function loadMap(map, flags, canWalk) {
    if (!map || !Array.isArray(map.pushPuzzles) || !map.pushPuzzles.length) return [];
    flags = flags || {};
    return map.pushPuzzles.map(function (def) {
      var pz = create(def, canWalk);
      var saved = flags[saveKey(pz)] || (flags[pz.flag] ? true : null);
      return { pz: pz, state: deserialize(pz, saved) };
    });
  }
  /** 擋路的格子（'x,y'）：物件、還沒打開的 opens、重來機關、press */
  function blockerKeys(entries, openPassages) {
    var out = {};
    entries.forEach(function (e) {
      Object.keys(e.state.pos).forEach(function (id) { var p = e.state.pos[id]; out[key(p[0], p[1])] = true; });
      if (!openPassages && !e.state.done) Object.keys(e.pz.opens).forEach(function (k) { out[k] = true; });
      if (e.pz.reset) out[key(e.pz.reset.x, e.pz.reset.y)] = true;
      if (e.pz.press) out[key(e.pz.press.x, e.pz.press.y)] = true;
    });
    return out;
  }
  /** (x,y) 上的東西：{ kind:'block'|'reset'|'press', entry, id? } 或 null */
  function thingAt(entries, x, y) {
    for (var i = 0; i < entries.length; i++) {
      var e = entries[i], id = blockAt(e.state, x, y);
      if (id) return { kind: 'block', entry: e, id: id };
      if (e.pz.reset && e.pz.reset.x === x && e.pz.reset.y === y) return { kind: 'reset', entry: e };
      if (e.pz.press && e.pz.press.x === x && e.pz.press.y === y) return { kind: 'press', entry: e };
    }
    return null;
  }
  /**
   * 主角在 (px,py) 往 dir 走：前面是物件就推。前面不是物件（或斜走）→ null（走原本的流程）。
   * 是物件 → { entry, id, res }（res＝push 的結果；ok 時呼叫端把 entry.state 換成 res.state、主角走進 res.from）
   */
  function tryPush(entries, px, py, dir) {
    var d = DIRS[dir];
    if (!d) return null;   // 斜走、跑步方向不推
    var t = thingAt(entries, px + d[0], py + d[1]);
    if (!t || t.kind !== 'block') return null;
    return { entry: t.entry, id: t.id, res: push(t.entry.state, t.id, dir) };
  }
  /**
   * v0.7.0 搖桿推一次只推一格（手機實測：搖桿按住 0.12 秒就推 2 格）。
   * 鍵盤、搖桿都走同一條「按住方向就每一步再走一次」的路（MapScene.update → tryStep → pushStep），
   * 鍵盤一按就放、搖桿是拉著不放，所以搖桿每次都連推。joy＝G.joy（Move8.joyNext 產生，seq＝第幾次拉搖桿），
   * pushedSeq＝上一次用搖桿推的那一次 seq。不是搖桿（鍵盤、點礦車、A 鍵）→ 一律可以推（行為不變）。
   */
  function joyMayPush(joy, pushedSeq) {
    if (!joy || !joy.dir) return true;
    return joy.seq !== pushedSeq;
  }
  /**
   * v0.7.0 手機直式看不到壓力板：主角在推物謎題範圍（物件 area 往外 1 格）裡 → 鏡頭要拉遠到看得到全部物件與目標格。
   * vw、vh＝畫面可用的寬高（畫布像素，扣掉 HUD／搖桿）、zmin＝拉遠的下限、T＝一格像素。
   * 回傳 null（不在範圍）或 { id, z（≤1，不小於 zmin）, cx, cy（鏡頭中心，世界像素；主角一定留在畫面內）}
   */
  function camPlan(entries, px, py, vw, vh, zmin, T) {
    for (var i = 0; i < (entries || []).length; i++) {
      var e = entries[i], inside = false;
      Object.keys(e.pz.areas).forEach(function (id) { var r = e.pz.areas[id]; if (px >= r[0] - 1 && px <= r[0] + r[2] && py >= r[1] - 1 && py <= r[1] + r[3]) inside = true; });
      if (!inside) continue;
      var xs = [px], ys = [py];
      Object.keys(e.state.pos).forEach(function (id) { xs.push(e.state.pos[id][0]); ys.push(e.state.pos[id][1]); });
      e.pz.targets.forEach(function (c) { xs.push(c[0]); ys.push(c[1]); });
      var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
      var z = Math.max(zmin, Math.min(1, vw / ((x1 - x0 + 2) * T), vh / ((y1 - y0 + 2) * T)));   // 上下左右各留半格
      var hw = Math.max(0, vw / z / 2 - T), hh = Math.max(0, vh / z / 2 - T), mx = px * T + T / 2, my = py * T + T / 2;
      return { id: e.pz.id, z: z, cx: Math.max(mx - hw, Math.min(mx + hw, (x0 + x1 + 1) / 2 * T)), cy: Math.max(my - hh, Math.min(my + hh, (y0 + y1 + 1) / 2 * T)) };
    }
    return null;
  }
  /** 解開：寫旗標＋位置（存檔只寫進 flags，key 是 _push:謎題id） */
  function saveDone(flags, entry) {
    flags[entry.pz.flag] = true;
    flags[saveKey(entry.pz)] = JSON.stringify(serialize(entry.state));
  }

  var PushPuzzle = {
    loadMap: loadMap, blockerKeys: blockerKeys, thingAt: thingAt, tryPush: tryPush, joyMayPush: joyMayPush, camPlan: camPlan, saveDone: saveDone, saveKey: saveKey,
    DIRS: DIRS, create: create, initial: initial, blockAt: blockAt, push: push, isSolved: isSolved, complete: complete, pressResult: pressResult,
    reset: reset, serialize: serialize, deserialize: deserialize, region: region, explore: explore, solve: solve, isDead: isDead, stuck: stuck,
    openCells: openCells, fromLevel: fromLevel,
    stuckInfo: stuckInfo, stuckCellHit: stuckCellHit, tooMany: tooMany, searchable: searchable, withVariant: withVariant, LIMIT: LIMIT
  };
  if (typeof window !== 'undefined') { window.JQ = window.JQ || {}; window.JQ.PushPuzzle = PushPuzzle; }
  if (typeof module !== 'undefined') module.exports = PushPuzzle;
})();
