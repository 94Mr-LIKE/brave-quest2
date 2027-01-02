/*
 * 地圖上的輔助計算（v0.4）：上層格（前景）、招牌位置、背景音樂、怪物遊走目標、寵物站位、燈光位置；v0.9.5 地標、放大地圖點選
 * 純計算，可以在 node 測試。
 */
(function () {
  'use strict';
  var isNode = typeof module !== 'undefined' && typeof require === 'function';
  var World = isNode ? require('./world.js') : window.JQ.World;

  // ---------------------------------------------------------------- 上層格（DQ6 式前景）
  /**
   * tilesets.js 裡 upper:true 的字元（目前是 'U'）：可以走，但背景圖這一格要畫在角色上方。
   * 回傳 { cells:[{x,y}], set:{ "x,y": true } }
   */
  function upperCells(map, tilesets) {
    var set = {}, cells = [];
    var ts = tilesets[map.tileset] || {};
    (map.grid || []).forEach(function (row, y) {
      for (var x = 0; x < row.length; x++) {
        var d = ts[row.charAt(x)];
        if (d && d.upper) { set[x + ',' + y] = true; cells.push({ x: x, y: y }); }
      }
    });
    return { cells: cells, set: set };
  }

  // B4 整合3（QA D-44）：剪影改看前景遮罩實際蓋到身體框的比例。mask＝{ w, h, k（每格取樣數）, data（0／1，一維）}
  var FG_MASK_K = 8;
  // v0.7.5（技術長決定，老闆 12-20「像站在盤子上」）：0.12 → 0.35。桌子、矮櫃後面只擋到腳（約 3 成）→ 不出剪影，乾淨地被擋住；
  // 整個人走進樹冠、屋簷後面 → 出剪影，而且只畫在被擋住的那部分（MapScene.ghostPartial）
  var GHOST_MIN_COVER = 0.35;
  /** 身體框 rect（世界座標 px）被遮罩蓋到的比例 0–1（只數框內的取樣點；純函式） */
  function fgCover(mask, rect, tile) {
    if (!mask || !mask.data) return 0;
    var s = tile / (mask.k || FG_MASK_K);
    var x0 = Math.max(0, Math.floor(rect.x / s)), x1 = Math.min(mask.w, Math.ceil((rect.x + rect.w) / s));
    var y0 = Math.max(0, Math.floor(rect.y / s)), y1 = Math.min(mask.h, Math.ceil((rect.y + rect.h) / s));
    var n = 0, tot = 0;
    for (var y = y0; y < y1; y++) for (var x = x0; x < x1; x++) { tot++; if (mask.data[y * mask.w + x]) n++; }
    return tot ? n / tot : 0;
  }
  function ghostHit(mask, rect, tile, min) { return fgCover(mask, rect, tile) >= (min === undefined ? GHOST_MIN_COVER : min); }
  // v0.7.9（老闆 2026-12-22 截圖：士林 (36,18) 整顆頭被前景蓋住，身體只蓋到兩成 → 沒有剪影，看起來像斷頭）：
  // 頭那一段（身體框最上面約三成，主角圖＝24px）被蓋住一半以上，也要出剪影；只擋到腳的桌子、矮櫃照舊不出
  var GHOST_HEAD_PART = 0.32, GHOST_HEAD_COVER = 0.5;
  /** 剪影出不出的總規則（主角、阿咕、夥伴、野怪、動物都用這一條；純函式）：身體框蓋到 ≥ GHOST_MIN_COVER，或頭那一段蓋到 ≥ GHOST_HEAD_COVER */
  function ghostShow(mask, rect, tile) {
    return ghostHit(mask, rect, tile) || fgCover(mask, { x: rect.x, y: rect.y, w: rect.w, h: rect.h * GHOST_HEAD_PART }, tile) >= GHOST_HEAD_COVER;
  }
  /** v0.7.5：角色圖框 spr（世界座標 {x,y,w,h}）裡，被「上層格」set（'x,y'→true）蓋住的部分，換成圖框內的局部矩形（剪影裁切用；純函式） */
  function ghostCellRects(spr, set, tile) {
    var out = [];
    if (!set) return out;
    var cx0 = Math.floor(spr.x / tile), cx1 = Math.floor((spr.x + spr.w - 1e-6) / tile);
    var cy0 = Math.floor(spr.y / tile), cy1 = Math.floor((spr.y + spr.h - 1e-6) / tile);
    for (var cy = cy0; cy <= cy1; cy++) for (var cx = cx0; cx <= cx1; cx++) {
      if (!set[cx + ',' + cy]) continue;
      var ax = Math.max(cx * tile, spr.x), ay = Math.max(cy * tile, spr.y);
      var bx = Math.min((cx + 1) * tile, spr.x + spr.w), by = Math.min((cy + 1) * tile, spr.y + spr.h);
      if (bx > ax && by > ay) out.push({ x: ax - spr.x, y: ay - spr.y, w: bx - ax, h: by - ay });
    }
    return out;
  }

  // B4 整合3（審查 S-2）：舊存檔站在現在擋路的格子上 → 同一張地圖最近的可站格（純函式）
  /** (x,y) 在還沒打開的隱藏區 area 裡嗎？isOpen(h) 回傳那個隱藏區開了沒 */
  function inClosedHidden(map, x, y, isOpen) {
    return ((map && map.hidden) || []).some(function (h) {
      if (!h.area || (isOpen && isOpen(h))) return false;
      var a = h.area;
      return x >= a[0] && y >= a[1] && x < a[0] + a[2] && y < a[1] + a[3];
    });
  }
  /** 從 (x,y) 往外找（4 方向 BFS，穿過牆也找）第一個 ok(x,y) 的格子；找不到回 null */
  function nearestStandable(ok, w, h, x, y, maxSteps) {
    if (x < 0 || y < 0 || x >= w || y >= h) return null;
    var seen = {}, q = [[x, y]], n = 0;
    seen[x + ',' + y] = true;
    while (q.length && n++ < (maxSteps || w * h)) {
      var p = q.shift();
      if (ok(p[0], p[1])) return { x: p[0], y: p[1] };
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) {
        var nx = p[0] + d[0], ny = p[1] + d[1], k = nx + ',' + ny;
        if (nx >= 0 && ny >= 0 && nx < w && ny < h && !seen[k]) { seen[k] = true; q.push([nx, ny]); }
      });
    }
    return null;
  }
  // 是否乘筏只看腳下的字元。從陸地進圖時，四向找最近的水道，避開水流推回區。
  function onRaft(map, x, y) {
    return !!map.raft && map.raft.chars.indexOf((map.grid[y] || '')[x]) >= 0;
  }
  function raftSpot(map, x, y) {
    return nearestStandable(function (a, b) {
      return onRaft(map, a, b) && !(map.triggers || []).some(function (t) {
        var r = t.area;
        return t.sfx === 'raft_push' && a >= r[0] && a < r[0] + r[2] && b >= r[1] && b < r[1] + r[3];
      });
    }, map.grid[0].length, map.grid.length, x, y);
  }
  /** 站在竹筏上、下方那格不是水：主角、竿子和竹筏一起往上移 16px，筏身才不會壓在木板、蘆葦或石頭上（raftNudge 再補剩下的，合計和空筏停的高度一樣）。 */
  function raftLift(map, x, y) {
    return map.raft && onRaft(map, x, y) && !onRaft(map, x, y + 1) ? 16 : 0;
  }
  /**
   * v0.7.16 竹筏圖比一格大：靠岸時要往水面挪多少像素，才不會壓在木板或蘆葦上。
   * across＝筏身橫著擺（左右各多出 14px）；empty＝沒有人站在上面（可以整艘離開木板）。
   * 木台的邊柱會畫進隔壁水格約 14px，所以旁邊是陸地時比旁邊是蘆葦多挪一些。
   */
  function raftNudge(map, x, y, across, empty) {
    var row = map.grid[y] || '';
    var push = function (c) {   // 這一側要讓開多少
      if (c === '.') return across ? (empty ? 28 : 20) : (empty ? 14 : 8);
      return across ? 14 : 0;
    };
    var l = onRaft(map, x - 1, y) ? 0 : push(row[x - 1]), r = onRaft(map, x + 1, y) ? 0 : push(row[x + 1]);
    var dx = l - r;   // 兩邊都是岸（只有一格寬）就取中間
    // 下方是木板：木板的畫比格線高 8px 左右，筏身再多退 10px；載人時主角已經連筏上移 16px（raftLift），空筏自己移
    var low = onRaft(map, x, y + 1) ? 0 : (map.grid[y + 1] || '')[x] === '.' ? 26 : 16;
    return { x: dx, y: -(empty || !low ? low : low - 16) || 0 };
  }
  /** v0.7.17 看條件出現的大擺設（props[].block）現在擋住的格子 {"x,y": true}；shown(pr)＝這個擺設現在在不在場 */
  function propCells(map, shown) {
    var out = {};
    (map.props || []).forEach(function (pr) {
      if (!pr.block || !shown(pr)) return;
      pr.block.forEach(function (r) { for (var y = r[1]; y <= r[3]; y++) for (var x = r[0]; x <= r[2]; x++) out[x + ',' + y] = true; });
    });
    return out;
  }
  /** 還沒打開的隱藏區封鎖格 {"x,y": true} */
  function closedCells(m, isOpen) {
    var closed = {};
    (m.hidden || []).forEach(function (h) { if (!(isOpen && isOpen(h))) (h.cells || []).forEach(function (c) { closed[c[0] + ',' + c[1]] = true; }); });
    return closed;
  }
  /** 從地圖起點走得到的格子 {"x,y": true}（closed 當牆）；起點不能站回 null */
  function reachFromStart(m, walk, closed) {
    if (!m.start || !walk(m, m.start.x, m.start.y)) return null;
    var H = m.grid.length, W = m.grid[0].length, reach = {}, q = [[m.start.x, m.start.y]];
    reach[m.start.x + ',' + m.start.y] = true;
    while (q.length) {
      var p = q.shift();
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) {
        var nx = p[0] + d[0], ny = p[1] + d[1], k = nx + ',' + ny;
        if (nx >= 0 && ny >= 0 && nx < W && ny < H && !reach[k] && !closed[k] && walk(m, nx, ny)) { reach[k] = true; q.push([nx, ny]); }
      });
    }
    return reach;
  }
  /**
   * 存檔位置 state.location 的格子現在不能走（地圖格子修正過）→ 換到同一張地圖最近的可站格：
   * walk(map,x,y) 可走、不是出口、不在沒打開的隱藏區、不是 NPC／寶箱／告示站的格子。回傳 { from, to } 或 null（沒換）
   */
  function relocateBlocked(state, maps, walk, isOpen) {
    var loc = state && state.location, m = loc && maps[loc.map];
    if (!m || loc.x === undefined || loc.x === null || walk(m, loc.x, loc.y)) return null;
    var H = m.grid.length, W = m.grid[0].length;
    var exitAt = function (x, y) { return (m.exits || []).some(function (e) { return e.x === x && e.y === y; }); };
    // 只挑「從地圖起點走得到」的格子（沒打開的隱藏區封鎖格當牆），免得被放進木箱後面的窄巷之類關起來的地方
    var closed = closedCells(m, isOpen), reach = reachFromStart(m, walk, closed);
    // B5 整合1：game.js 傳進來的 walk 不含固定物件；不要把舊存檔搬到 NPC／寶箱／告示站的那一格（例：屋簷修正後 TI3 (17,4) 最近的是告示 (18,4)）
    var blk = World.blockers(m);
    var to = nearestStandable(function (x, y) {
      return walk(m, x, y) && !exitAt(x, y) && !closed[x + ',' + y] && !blk[x + ',' + y] && !inClosedHidden(m, x, y, isOpen) && (!reach || reach[x + ',' + y]);
    }, W, H, loc.x, loc.y);
    if (!to) return null;
    var from = { map: loc.map, x: loc.x, y: loc.y };
    loc.x = to.x; loc.y = to.y;
    return { from: from, to: { map: loc.map, x: to.x, y: to.y } };
  }

  /** 一個矩形（像素）有沒有碰到前景格。tile＝每格幾像素 */
  function rectHitsCells(rect, set, tile) {
    var x0 = Math.floor(rect.x / tile), x1 = Math.floor((rect.x + rect.w - 1) / tile);
    var y0 = Math.floor(rect.y / tile), y1 = Math.floor((rect.y + rect.h - 1) / tile);
    for (var y = y0; y <= y1; y++) for (var x = x0; x <= x1; x++) if (set[x + ',' + y]) return true;
    return false;
  }

  // ---------------------------------------------------------------- 招牌
  var SIGN_KIND = { general: 'general', item: 'item', weapon: 'weapon', armor: 'armor', inn: 'inn',
    c04_item_yilan: 'item', c04_gear_yilan: 'weapon',   // v0.7.15 第 4 章 YI3 兩家店（原本都退回「雜貨」）
    c03_item_port: 'item', c03_gear_port: 'weapon',   // v0.7.16 第 3 章 KI3 兩家店（原本都退回「雜貨」）
    c01_weapon_shilin: 'weapon', c01_item_ddc: 'item', c01_snack_wanhua: 'item' };   // v0.7.16 第 1 章三家店（T04-01、T05-11、TI4-02）；圓山紀念品店照舊是「雜貨」
  var SIGN_TEXT = { general: '雜貨', item: '道具', weapon: '武器', armor: '防具', inn: '旅店' };

  /**
   * 每間店、旅店的招牌位置：找店主人附近（2 格內）最近的門 'D'，招牌掛在門的上一格；
   * 找不到門就掛在店主人頭上一格。v0.7.15：地圖寫 sign_at: { 店主人 id: [x, y] }（可以有小數）就掛在那裡。回傳 [{kind, text, x, y, npcX, npcY}]
   */
  function signSpots(map) {
    var shops = [];
    if (map.shop) shops.push({ kind: SIGN_KIND[map.shop.shop_id] || 'general', x: map.shop.x, y: map.shop.y, npc: map.shop.npc });
    (map.extra_shops || []).forEach(function (s) { shops.push({ kind: SIGN_KIND[s.shop_id] || 'general', x: s.x, y: s.y, npc: s.npc }); });
    if (map.inn) shops.push({ kind: 'inn', x: map.inn.x, y: map.inn.y, npc: map.inn.npc, text: map.inn.sign || null });   // v0.9.3 B14 各地旅店的招牌字
    return shops.map(function (s) {
      var fix = (map.sign_at || {})[s.npc];
      if (fix) return { kind: s.kind, text: s.text || SIGN_TEXT[s.kind], custom: !!s.text, x: fix[0], y: fix[1], npcX: s.x, npcY: s.y, onDoor: false };
      var best = null, bestD = 99;
      for (var dy = -2; dy <= 2; dy++) for (var dx = -2; dx <= 2; dx++) {
        if (World.charAt(map, s.x + dx, s.y + dy) !== 'D') continue;
        var d = Math.abs(dx) * 1.5 + Math.abs(dy);   // 同一直行的門優先
        if (d < bestD) { bestD = d; best = { x: s.x + dx, y: s.y + dy }; }
      }
      var at = best || { x: s.x, y: s.y };
      return { kind: s.kind, text: s.text || SIGN_TEXT[s.kind], custom: !!s.text, x: at.x, y: Math.max(0, at.y - 1), npcX: s.x, npcY: s.y, onDoor: !!best };
    });
  }

  // ---------------------------------------------------------------- 建議等級（v0.9.3，37_現行版等級與怪物數值調整.md 第 3 節）
  /** maps.js 有 rec_level: [低, 高] 就用它；沒有時用這張表。勇者大冒險II（GDD 7.2 B2）：三年級版的表拿掉，T01 Lv1–2（GDD 1.3） */
  var REC_LEVEL = { T01: [1, 2], T02: [2, 5], T03: [5, 7] };
  function recLevel(map, mapId) {
    var r = map && Array.isArray(map.rec_level) && map.rec_level.length === 2 ? map.rec_level : REC_LEVEL[mapId || (map && map.id)];
    return r ? [Number(r[0]), Number(r[1])] : null;
  }
  /** 「Lv1–4」；沒有建議等級時 '' */
  function levelText(map, mapId) {
    var r = recLevel(map, mapId);
    return r ? 'Lv' + r[0] + (r[1] !== r[0] ? '–' + r[1] : '') : '';
  }
  /** 地圖名稱＋建議等級：「擎天草原 Lv1–4」 */
  function nameWithLevel(map, mapId) {
    var lt = levelText(map, mapId), name = (map && map.name) || mapId || '';
    return lt ? name + ' ' + lt : name;
  }

  // ---------------------------------------------------------------- 會走動的動物 NPC（v0.9.3 框架；v0.9.4 老闆選 D2-a：擎天崗的水牛）
  /**
   * maps.js 的 animals: [{ id, sprite（預設 npc_buffalo）, area: [x, y, w, h], count, name（預設「水牛」）, say（預設見 ANIMAL_SAY）}]
   * 不能戰鬥；在 area 裡「可走、不是出口、不是上層格 U」的格子上慢慢走。
   */
  var ANIMAL_SAY = '哞～（野生的水牛要保持 20 公尺喔！）';
  function animalSpecs(map) {
    return ((map && map.animals) || []).filter(function (a) { return a && Array.isArray(a.area) && a.area.length === 4; }).map(function (a, i) {
      var sprite = a.sprite || 'npc_buffalo';
      // dialog：面對動物按 A 時播的台詞（dialogs.js）；水牛預設 D_ANIMAL_BUFFALO。沒有台詞時用 say 這一句
      return { id: a.id || ('animal_' + i), sprite: sprite, area: a.area, count: Math.max(1, Math.min(6, a.count | 0 || 1)),
        name: a.name || '水牛', say: a.say || ANIMAL_SAY, dialog: a.dialog || (sprite === 'npc_buffalo' ? 'D_ANIMAL_BUFFALO' : null) };
    });
  }
  /** 動物可以站的格子。walk(x,y)：地圖可走；不含出口、上層格 U */
  function animalTiles(map, area, walk) {
    var out = [];
    for (var y = area[1]; y < area[1] + area[3]; y++) for (var x = area[0]; x < area[0] + area[2]; x++) {
      if (walk(x, y) && !World.exitAt(map, x, y) && World.charAt(map, x, y) !== 'U') out.push({ x: x, y: y });
    }
    return out;
  }
  /** 被主角碰到時要走開：挑離主角最遠的幾格之一（rng 0～1） */
  function awayTarget(tiles, from, player, rng) {
    if (!tiles.length) return null;
    var d = function (t) { return Math.abs(t.x - player.x) + Math.abs(t.y - player.y); };
    var sorted = tiles.filter(function (t) { return t.x !== from.x || t.y !== from.y; }).sort(function (a, b) { return d(b) - d(a); });
    var top = sorted.slice(0, Math.max(1, Math.ceil(sorted.length / 4)));
    return top[Math.floor((rng || Math.random)() * top.length)] || null;
  }

  // ---------------------------------------------------------------- 旅店（v0.9.3 B14 各地旅店不一樣）
  /**
   * v0.7.6 旅店重生點（睡覺、打輸回旅店）：「旅店老闆前一格」(inn.x, inn.y+1)；那格是櫃台（室內縮小後 KI1、YI1 櫃台就在老闆正前方）
   * 就隔著櫃台往下找，最多再兩格，第一格能站的就是客人那一側。都不能站才回 null（呼叫端照舊找最近能站的格子）。
   * walkable(x, y) 由呼叫端給（場景用 scene.walkable；讀檔換算用 World.isWalkable＋blockers）。
   */
  function innSpot(map, walkable) {
    var inn = map && map.inn;
    if (!inn) return null;
    for (var d = 1; d <= 3; d++) if (walkable(inn.x, inn.y + d)) return { x: inn.x, y: inn.y + d };
    return null;
  }
  /**
   * 旅店老闆說的台詞 ID：maps.js 的 inn.dialog；沒有設定時，站櫃 NPC 用自己的台詞，沒有 NPC 的旅店用 D_INN_IDLE
   */
  function innDialog(map, npc) {
    var inn = map && map.inn;
    if (inn && inn.dialog) return inn.dialog;
    if (npc && !npc.virtual && npc.dialog) return npc.dialog;
    return 'D_INN_IDLE';
  }
  /** 旅店老闆台詞的說話者（例：inn_shenmu）；找不到時 null */
  function innSpeaker(map, dialogs) {
    var lines = (dialogs || {})[innDialog(map, null)] || [];
    var who = lines.length && lines[0].who;
    return who && who !== 'narrator' && who !== 'pet' ? who : null;
  }
  /**
   * v0.9.4（老闆 2026-10-11：講台語的角色一律男性）沒有站櫃 NPC 的旅店（__inn 虛擬老闆）依老闆的性別選圖：
   *   女性（例：石屋客棧老闆娘）→ npc_innkeeper；男性 → npc_<說話者>_m（例：npc_inn_shenmu_m）→ npc_innkeeper_m → npc_innkeeper。
   * voices：window.VOICES；has(key)：sprites.js 有沒有這張圖
   */
  function innKeeperSprite(map, dialogs, voices, has) {
    return innSpeakerSprite(innSpeaker(map, dialogs), voices, has);
  }
  /** 旅店老闆說話者（inn_shenmu 等）的圖：女性用 npc_innkeeper；男性優先 npc_<說話者>_m，其次 npc_innkeeper_m（地圖上的老闆和對話框頭像共用這條規則） */
  function innSpeakerSprite(who, voices, has) {
    var v = who && voices && voices.speakers ? voices.speakers[who] : null;
    has = has || function () { return true; };
    var list = v && v.gender === 'f' ? ['npc_innkeeper'] : (who ? ['npc_' + who + '_m'] : []).concat(['npc_innkeeper_m', 'npc_innkeeper']);
    for (var i = 0; i < list.length; i++) if (has(list[i])) return list[i];
    return 'npc_innkeeper';
  }
  /**
   * 旅店老闆的稱呼：一律以 SPEAKERS 為準（例：「樹屋旅店老闆」，性別和聲音一致）；
   * 台詞的說話者不在 SPEAKERS 時才用「inn.name＋老闆」，再沒有就「旅店老闆」
   */
  function innKeeperName(map, dialogs, speakers) {
    var who = innSpeaker(map, dialogs);
    if (who && speakers && typeof speakers[who] === 'string' && speakers[who]) return speakers[who];
    var inn = map && map.inn;
    return (inn && inn.name ? inn.name : '旅店') + '老闆';
  }

  // ---------------------------------------------------------------- 燈暗→燈亮（v0.7 第 2 章 ND2）
  /**
   * 地圖寫 lit_when（條件，寫法同 Cond.test，例 { boss: 'c02_mb_blower' }），而且 art_manifest 有 <地圖>_lit 的 bg／fg
   * （檔名 bg_<地圖>_lit.webp、fg_<地圖>_lit.webp）→ 回傳 { on: 條件現在成立嗎, bg, fg }。
   * 沒寫 lit_when、沒有亮版圖、或暗版背景本身沒有（色塊／格子備援）→ null（照舊，不會壞）。
   */
  function litArt(map, art, bgFile, fgFile, state, quests) {
    if (!map || !map.lit_when || !art || !(art.bg || art.fg)) return null;
    if (art.bg && !bgFile) return null;
    var C = isNode ? require('./cond.js') : window.JQ.Cond;
    var on = !!(state && C && C.test(state, map.lit_when, quests));
    return { on: on, bg: (bgFile && art.bg) || null, fg: (fgFile && art.fg) || null };
  }

  /**
   * 拉桿類機關所在的格子 { 'x,y': true }：puzzles 的 lever、推物謎題的重來拉桿 reset、轉轍拉桿 switches。
   * MapScene 用它決定告示小看板要不要畫（同格已有拉桿圖時不畫，免得兩張圖疊在一起；告示的調查與提示照舊）。
   */
  function mechCells(map) {
    var out = {};
    if (!map) return out;
    (map.puzzles || []).forEach(function (pz) { if (pz && pz.type === 'lever' && typeof pz.x === 'number') out[pz.x + ',' + pz.y] = true; });
    (map.pushPuzzles || []).forEach(function (pp) { if (pp && Array.isArray(pp.reset)) out[pp.reset[0] + ',' + pp.reset[1]] = true; });
    (map.switches || []).forEach(function (sw) { if (sw && typeof sw.x === 'number') out[sw.x + ',' + sw.y] = true; });
    return out;
  }
  /**
   * v0.7.3（稽核 R10）：這塊告示小木牌要不要藏起來。mech＝mechCells(map)；hasBg＝有正式背景圖。
   * 和拉桿同格 → 藏；告示寫 sign:false（地上的東西：殘骸、照片、陶片…由背景畫本體）且有正式背景 → 藏。
   * 沒有背景（色塊版）時 sign:false 照舊畫木牌，不然孩子看不到那裡有東西。調查、擋路都照舊。
   */
  function noteSignHidden(mech, n, hasBg) { return !!(n && mech && mech[n.x + ',' + n.y]) || (!!hasBg && !!n && n.sign === false); }
  /**
   * v0.7.10（技術長 2026-12-24）：背景上看不到東西的調查點，地上畫一個小亮點。notes[].sparkle：true＝畫在告示那一格；
   * [dx,dy]＝告示在牆或樹上，亮點畫在旁邊走得到的那一格（站在亮點上按 Ⓐ 一樣查得到）。沒寫 → null
   */
  function sparkleCell(n) {
    if (!n || !n.sparkle) return null;
    var d = Array.isArray(n.sparkle) ? n.sparkle : [0, 0];
    return { x: n.x + d[0], y: n.y + d[1] };
  }
  /** 看過就收掉：告示有自己的 flag 就只看它（H06 五件垃圾共用一段台詞，撿一件不能連另外四件一起收）；沒有才看存檔裡有留的「播過這段對話」。兩種都沒有的一直亮著 */
  function sparkleSeen(n, flags) { return !!(n && flags && flags[n.flag || '_dlg:' + n.dialog]); }

  // ---------------------------------------------------------------- 背景音樂
  var MAP_BGM = ['village', 'field', 'forest', 'cave', 'town', 'castle', 'maze', 'festival'];   // v0.6.8 加深山迷宮 maze、v0.6.10 加祭典 festival（地圖寫 bgm: 'maze'／'festival' 才會播）
  // 第 2 章（老闆 2026-12-16 選定）：老街 c02_jingtong（NI1、N04）、礦坑 c02_mine（ND1、ND2）、野柳 c02_yeliu（N06）
  MAP_BGM.push('c02_jingtong', 'c02_mine', 'c02_yeliu');
  var TILESET_BGM = { village: 'village', field: 'field', forest: 'forest', swamp: 'field', cave: 'cave', town: 'town', castle: 'castle' };
  /** 室內地圖可以指定的曲子（其他室內圖一律 forest）：castle 莊嚴；c02_jingtong 菁桐車站站房 NI1 和外面 N04 同一首，進出不重新開始 */
  var INTERIOR_BGM = ['castle', 'c02_jingtong'];

  /** 地圖的 BGM：maps.js 的 bgm 是 MAP_BGM 裡的一首就用它，否則依圖塊組 */
  function bgmFor(map) {
    // v0.9.5 室內地圖（MT1 金包里慈護宮正殿）：用安靜的曲子（沿用現有的 forest「神祕、安靜」；maps.js 寫 castle 時用莊嚴的 castle）
    if (map && map.type === 'interior') return INTERIOR_BGM.indexOf(map.bgm) >= 0 ? map.bgm : 'forest';
    if (map && MAP_BGM.indexOf(map.bgm) >= 0) return map.bgm;
    return TILESET_BGM[map && map.tileset] || 'field';
  }

  /**
   * 戰鬥 BGM：最終頭目 final、頭目 boss、其他 battle。
   * 勇者大冒險II：最終頭目要在 monsters.js 明寫 final:true。三年級版用「五科輪流或最高等級地圖」推定，
   * 但四年級每一區的頭目都五科輪流（GDD 1.4：台北的嘟嘟號是第一隻頭目，不是最終頭目），所以不再推定。
   * 第 2 章怪盜頭目（老闆 2026-12-16 選定）：第 1 段天燈師傅 c02_kaito、第 2 段飄飄號 c02_piao（換段見 game.js bnextStage）；其他頭目照舊。
   */
  var BOSS_BGM = { b02_lanternmaster: 'c02_kaito', b02_piaopiao: 'c02_piao' };
  function battleBgm(mon, map) {
    if (!mon || !mon.boss) return 'battle';
    if (mon.final) return 'final';
    return BOSS_BGM[mon.id] || 'boss';
  }

  // ---------------------------------------------------------------- 怪物遊走、寵物站位
  /** 在遊走範圍內挑一個目標格（盡量離目前位置 2 格以上，讓怪物走遍整個範圍） */
  function wanderTarget(tiles, from, rng) {
    rng = rng || Math.random;
    if (!tiles || !tiles.length) return null;
    var far = tiles.filter(function (t) { return Math.abs(t.x - from.x) + Math.abs(t.y - from.y) >= 2; });
    var pool = far.length ? far : tiles;
    return pool[Math.floor(rng() * pool.length)];
  }

  /** 寵物要停的格子：目標格能站就站，不能（障礙、NPC）就找最近的可站格 */
  function petSpot(walkable, cols, rows, target, from) {
    if (walkable(target.x, target.y)) return { x: target.x, y: target.y };
    var best = null, bestD = Infinity;
    for (var r = 1; r <= 3 && !best; r++) {
      for (var dy = -r; dy <= r; dy++) for (var dx = -r; dx <= r; dx++) {
        var x = target.x + dx, y = target.y + dy;
        if (x < 0 || y < 0 || x >= cols || y >= rows || !walkable(x, y)) continue;
        var d = Math.abs(dx) + Math.abs(dy) + (from ? 0.01 * (Math.abs(x - from.x) + Math.abs(y - from.y)) : 0);
        if (d < bestD) { bestD = d; best = { x: x, y: y }; }
      }
    }
    return best;
  }

  // ---------------------------------------------------------------- 燈光
  /**
   * 柔和圓形暖光的位置：maps.js 的 lights:[{x,y,r?}] 優先；
   * 沒寫時，洞窟裡的部落（type 'tribe'、tileset 'cave'，例如哥布林部落）在大型擺設 'K'（篝火、燈台）上加光。
   * 燈（maps.js lamps）點亮後的光由程式另外加。
   */
  /** 光暈顏色 '#rrggbb' → [r, g, b]；格式不對或沒給 → null（用原本的暖色） */
  function glowRgb(color) {
    var m = /^#?([0-9a-f]{6})$/i.exec(String(color || ''));
    if (!m) return null;
    var n = parseInt(m[1], 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function lightSpots(map) {
    // v0.9.3：color（例：藍水晶 #a8dcff、紫水晶與祭壇 #a98bff）；沒寫 color 的維持暖色
    if (Array.isArray(map.lights)) return map.lights.map(function (l) { var o = { x: l.x, y: l.y, r: l.r || 1 }; if (glowRgb(l.color)) o.color = l.color; return o; });
    var out = [];
    if (map.type === 'tribe' && map.tileset === 'cave') {
      (map.grid || []).forEach(function (row, y) { for (var x = 0; x < row.length; x++) if (row.charAt(x) === 'K') out.push({ x: x, y: y, r: 1.2 }); });
    }
    return out;
  }

  // ---------------------------------------------------------------- 放大地圖（v0.5 試做：邊長 s 倍）
  /** 最近一格「能走、不是出口、沒被用過」的格子（由近到遠，最多找 radius 圈） */
  function snapCell(ok, x, y, radius) {
    for (var r = 0; r <= (radius || 8); r++) {
      var best = null, bestD = Infinity;
      for (var dy = -r; dy <= r; dy++) for (var dx = -r; dx <= r; dx++) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) !== r || !ok(x + dx, y + dy)) continue;
        var d = dx * dx + dy * dy;
        if (d < bestD) { bestD = d; best = { x: x + dx, y: y + dy }; }
      }
      if (best) return best;
    }
    return { x: x, y: y };
  }

  /**
   * 把小地圖的資料（出口、NPC、寶箱、燈、車站、旅店、商店、起點、怪物範圍、燈光）套到放大 s 倍的新格子上（不改原本的物件）。
   * 原本一格 → 新的 s×s 一塊；出口取那一塊落在地圖邊上的格子；其他東西放在那一塊的中心，不能站就找最近能站的格子。
   */
  function scaleMap(map, grid, s, tilesets) {
    var out = JSON.parse(JSON.stringify(map));
    out.grid = grid.slice();
    var w = grid[0].length, h = grid.length, c = Math.floor(s / 2);
    var walk = function (x, y) { return x >= 0 && y >= 0 && x < w && y < h && World.isWalkable(tilesets, out, x, y, null); };
    out.exits = [];
    (map.exits || []).forEach(function (e) {
      var cells = [];
      for (var j = 0; j < s; j++) for (var i = 0; i < s; i++) {
        var x = e.x * s + i, y = e.y * s + j;
        var edge = (e.x === 0 && x === 0) || (e.y === 0 && y === 0) || (x === w - 1 && e.x * s + s - 1 >= w - 1) || (y === h - 1 && e.y * s + s - 1 >= h - 1);
        if (edge && walk(x, y)) cells.push({ x: x, y: y });
      }
      if (!cells.length) cells.push(snapCell(walk, e.x * s + c, e.y * s + c));
      cells.forEach(function (p) { out.exits.push({ x: p.x, y: p.y, to: e.to, tx: e.tx, ty: e.ty }); });
    });
    var used = {};
    var free = function (x, y) { return walk(x, y) && !World.exitAt(out, x, y) && !used[x + ',' + y]; };
    var place = function (o) {
      if (!o || typeof o.x !== 'number') return;
      var p = snapCell(free, o.x * s + c, o.y * s + c);
      o.x = p.x; o.y = p.y; used[p.x + ',' + p.y] = true;
    };
    (out.npcs || []).forEach(place);
    (out.chests || []).forEach(place);
    (out.lamps || []).forEach(place);
    [out.station, out.start].forEach(place);
    // 旅店、商店的座標是站櫃 NPC 的位置：跟著同一個 NPC 走
    [out.inn, out.shop].concat(out.extra_shops || []).forEach(function (o) {
      if (!o || typeof o.x !== 'number') return;
      var npc = (out.npcs || []).filter(function (n) { return o.npc && n.id === o.npc; })[0];
      if (npc) { o.x = npc.x; o.y = npc.y; } else place(o);
    });
    (out.spawns || []).forEach(function (sp) { if (sp.area) sp.area = sp.area.map(function (v) { return v * s; }); });
    if (Array.isArray(out.lights)) out.lights.forEach(function (l) { l.x = l.x * s + c; l.y = l.y * s + c; });
    return out;
  }

  /** 別張地圖走進來的落點（tx,ty）換算到放大後的地圖 */
  function scalePoint(bigMap, x, y, s, tilesets) {
    var w = bigMap.grid[0].length, h = bigMap.grid.length, c = Math.floor(s / 2);
    var ok = function (xx, yy) { return xx >= 0 && yy >= 0 && xx < w && yy < h && World.isWalkable(tilesets, bigMap, xx, yy, null) && !World.exitAt(bigMap, xx, yy); };
    return snapCell(ok, x * s + c, y * s + c);
  }

  // ---------------------------------------------------------------- 存檔座標遷移（v0.5 地圖放大）
  /**
   * v0.4（含）以前的地圖尺寸 [欄, 列]。舊存檔沒有 mapDims 戳記時，視為存檔時地圖是這個大小。
   * 以後地圖再改尺寸不用改這張表：v0.5 起存檔會記下當時每張地圖的尺寸（state.mapDims）。
   */
  // 勇者大冒險II（GDD 7.2 B2）：四年級版沒有 v0.4 以前的舊存檔，表是空的（存檔一開始就記 mapDims）
  var LEGACY_DIMS = {};
  /**
   * v0.7.9 縮小過的室內圖，縮小前的尺寸。v0.7.8 以前，玩到一半才坐車進第 2 章以後的存檔不會記到那一章的地圖尺寸（mapDims 只在讀檔時記）：
   * 那種存檔停在這幾張圖裡，就當成縮小前的座標換算。v0.7.9 起換地圖時就會記（game.js changeMap），不會誤判。
   */
  var RESIZED_DIMS = { KI2: [32, 20], HI2: [32, 20], HI4: [24, 20], HI1: [24, 20], HI3: [32, 20], NI3: [32, 20] };   // HI1、HI3、HI4：v0.7.10 縮成 20×16；NI3：v0.7.10 縮成 24×19
  /** 存檔時各地圖的尺寸：存檔裡記的優先，沒記到的用上面兩張表 */
  function savedDims(state) {
    var d = state && state.mapDims;
    return Object.assign({}, RESIZED_DIMS, d && Object.keys(d).length ? d : LEGACY_DIMS);
  }

  function validDim(d) { return Array.isArray(d) && d.length === 2 && d[0] > 0 && d[1] > 0 && d[0] < 1000 && d[1] < 1000; }

  /** 目前每張地圖的尺寸 { 地圖id: [欄, 列] } */
  function currentDims(maps) {
    var out = {};
    Object.keys(maps || {}).forEach(function (id) { var s = World.size(maps[id]); out[id] = [s.w, s.h]; });
    return out;
  }

  /** 在新尺寸的地圖上找一格能站的位置：依比例換算後找最近能站的格子；找不到用 start（或 start 附近能站的格子） */
  function remapPoint(map, tilesets, x, y, oldDim, newDim, isOpen) {
    var blk = World.blockers(map);
    // v0.7.9：有給 isOpen（讀檔）時，只落在從起點走得到的格子，不會掉進還沒打開的隱藏角落
    var closed = isOpen ? closedCells(map, isOpen) : {};
    var reach = isOpen ? reachFromStart(map, function (m, xx, yy) { return World.isWalkable(tilesets, m, xx, yy); }, closed) : null;
    var ok = function (xx, yy) { return World.isWalkable(tilesets, map, xx, yy, blk) && !World.exitAt(map, xx, yy) && !closed[xx + ',' + yy] && (!reach || !!reach[xx + ',' + yy]); };
    if (typeof x === 'number' && typeof y === 'number') {
      var kx = newDim[0] / oldDim[0], ky = newDim[1] / oldDim[1];
      var nx = Math.min(newDim[0] - 1, Math.max(0, Math.floor((x + 0.5) * kx))), ny = Math.min(newDim[1] - 1, Math.max(0, Math.floor((y + 0.5) * ky)));
      var p = snapCell(ok, nx, ny, Math.max(4, Math.ceil(Math.max(kx, ky) * 3)));
      if (ok(p.x, p.y)) return { x: p.x, y: p.y, how: 'scaled' };
    }
    var st = map.start || { x: 1, y: 1 };
    var q = snapCell(ok, st.x, st.y, 20);
    return { x: q.x, y: q.y, how: 'start' };
  }

  /**
   * 讀檔時呼叫：存檔裡以格子座標記錄的位置（location、lastInn），所在地圖的尺寸和存檔時不同就換算到最近能站的格子，
   * 找不到就送到那張地圖的 start。最後把目前的地圖尺寸記進 state.mapDims（下次比較用）。
   * 寶箱、委託、頭目都用 id 記錄，不受影響。回傳換算紀錄 [{field, map, from, to, how}]。
   */
  function migrateCoords(state, maps, tilesets, isOpen) {
    var log = [], now = currentDims(maps);
    var saved = savedDims(state);
    ['location', 'lastInn'].forEach(function (field) {
      var loc = state[field];
      if (!loc || !maps[loc.map]) return;
      var oldDim = validDim(saved[loc.map]) ? saved[loc.map] : LEGACY_DIMS[loc.map], newDim = now[loc.map];
      if (!oldDim || (oldDim[0] === newDim[0] && oldDim[1] === newDim[1])) return;
      var map = maps[loc.map], to;
      // 旅店重生點：地圖有旅店就用「旅店老闆前一格」（和新遊戲一樣的規則；v0.7.6 前一格是櫃台就隔著櫃台站客人那一側，見 innSpot）
      var bl = World.blockers(map);
      var spot = field === 'lastInn' ? innSpot(map, function (x, y) { return World.isWalkable(tilesets, map, x, y, bl); }) : null;
      if (spot) to = { x: spot.x, y: spot.y, how: 'inn' };
      else to = remapPoint(map, tilesets, loc.x, loc.y, oldDim, newDim, isOpen);
      log.push({ field: field, map: loc.map, from: [loc.x, loc.y], to: [to.x, to.y], how: to.how, oldDim: oldDim, newDim: newDim });
      state[field] = { map: loc.map, x: to.x, y: to.y };
    });
    state.mapDims = Object.assign({}, state.mapDims, now);   // 還沒載入的章節，原本記的尺寸留著
    return log;
  }

  // ---------------------------------------------------------------- 下車點安全範圍（v0.9）
  var SAFE_RADIUS = 5;
  /**
   * 下車點：這張地圖的車站，以及世界地圖搭車到這張地圖的落點（world.js 的 map_entry＋tx,ty；沒寫 tx,ty 時用地圖 start）。
   * 回傳 [{x,y}]
   */
  function safePoints(map, mapId, regions) {
    var pts = [];
    if (map.station && typeof map.station.x === 'number') pts.push({ x: map.station.x, y: map.station.y });
    // 勇者大冒險II 第三批：maps.js 的 safe（暫時傳送點的落點）周圍也不出怪
    (map.safe || []).forEach(function (p) { if (p && typeof p.x === 'number' && typeof p.y === 'number') pts.push({ x: p.x, y: p.y }); });
    (regions || []).forEach(function (r) {
      var e = r && r.map_entry;
      if (!e) return;
      var id = typeof e === 'string' ? e : e.map;
      if (id !== mapId) return;
      var x = typeof e === 'string' ? r.tx : e.x, y = typeof e === 'string' ? r.ty : e.y;
      if (typeof x !== 'number' && map.start) { x = map.start.x; y = map.start.y; }
      if (typeof x === 'number' && typeof y === 'number') pts.push({ x: x, y: y });
    });
    return pts;
  }
  /** 這一格在不在下車點周圍 SAFE_RADIUS 格內（方形範圍）——怪物不會出現在這裡，也不會走進來 */
  function inSafeZone(pts, x, y, radius) {
    var r = radius === undefined ? SAFE_RADIUS : radius;
    for (var i = 0; i < pts.length; i++) if (Math.abs(pts[i].x - x) <= r && Math.abs(pts[i].y - y) <= r) return true;
    return false;
  }

  // ---------------------------------------------------------------- 地標與地點名稱（v0.9.5 老闆：金包里慈護宮要看得到）
  /**
   * maps.js 的 landmarks: [{ name, area: [x, y, w, h], plaque: { x, y } }]
   * area＝走進來時跳出地名提示的範圍（廟前廣場）；plaque＝匾額中心（格子座標，可以有小數），沒有就不畫
   */
  function landmarks(map) {
    return ((map && map.landmarks) || []).filter(function (l) { return l && l.name && Array.isArray(l.area) && l.area.length === 4; });
  }
  /** 這一格在哪個地標的提示範圍裡；不在任何地標裡回傳 null */
  function landmarkAt(map, x, y) {
    var ls = landmarks(map);
    for (var i = 0; i < ls.length; i++) {
      var a = ls[i].area;
      if (x >= a[0] && y >= a[1] && x < a[0] + a[2] && y < a[1] + a[3]) return ls[i];
    }
    return null;
  }
  /**
   * 放大地圖上要寫的地點名稱：maps.js 的 places（設施範圍）＋地標；回傳 [{ name, x, y }]（格子座標）。
   * x＝範圍中線；y＝範圍上緣往下 1.5 格（寫在建築物上方，不蓋住廣場上的人和「！」）
   */
  function placeLabels(map) {
    var out = [];
    function at(x, y, w, h) { return { x: x + w / 2, y: y + Math.min(1.5, h / 2) }; }
    ((map && map.places) || []).forEach(function (p) { if (p && p.name) { var c = at(p.x, p.y, p.w, p.h); out.push({ name: p.name, x: c.x, y: c.y }); } });
    landmarks(map).forEach(function (l) {
      if (out.some(function (o) { return o.name.indexOf(l.name) >= 0; })) return;   // 「金包里慈護宮與廟埕」已經寫了名字
      var c = at(l.area[0], l.area[1], l.area[2], l.area[3]);
      out.push({ name: l.name, x: c.x, y: c.y });
    });
    return out;
  }
  /**
   * v0.9.5 廟內的神像（MT1）：maps.js 的 statue、altar 都是 { x, y }（不可走的擺設）。面對任一個按 A 都是向神像祈求（轉職）。
   * 回傳 [{ kind: 'statue'|'altar', x, y }]
   */
  var STATUE_SPRITE = 'obj_mazu_statue', STATUE_NAME = '媽祖神像';
  function shrineSpots(map) {
    var out = [];
    ['statue', 'altar'].forEach(function (k) {
      var s = map && map[k];
      if (s && typeof s.x === 'number' && typeof s.y === 'number') out.push({ kind: k, x: s.x, y: s.y });
    });
    return out;
  }
  /** span：[x0, x1]＝同一列 x0～x1 都算（長供桌：拜墊那一列面對供桌任何一格都能轉職；地圖組 MT1.json） */
  function shrineAt(map, x, y) {
    var keys = ['statue', 'altar'];
    for (var i = 0; i < keys.length; i++) {
      var s = map && map[keys[i]];
      if (!s || typeof s.x !== 'number' || s.y !== y) continue;
      var sp = Array.isArray(s.span) && s.span.length === 2 ? s.span : [s.x, s.x];
      if (x >= sp[0] && x <= sp[1]) return { kind: keys[i], x: s.x, y: s.y };
    }
    return null;
  }
  /** 要寫字的匾額：地標的 plaque ＋ maps.js 的 plaques（MT1 正殿後牆）。回傳 [{ x, y, w, h, text }]（格子座標，x、y＝寫字中心） */
  function plaqueSpots(map) {
    var out = [];
    landmarks(map).forEach(function (l) { if (l.plaque) out.push({ x: l.plaque.x, y: l.plaque.y, w: l.plaque.w || 0, h: l.plaque.h || 0, text: l.plaque.text || l.name }); });
    ((map && map.plaques) || []).forEach(function (p) {
      if (!p || !p.text) return;
      // v0.7.4 K02 城門門額：可用背景像素寫（px、py＝中心，pw、ph＝內框大小）；style 'stone'＝刻在石框裡的字（不畫紅底金框）；
      // rtl＝右到左（舊式橫匾，最右邊是第一個字）；layer 'fg'＝畫在前景圖之上；requires＝條件（成立才顯示，例 Q4_C03_M6 完成）
      var px = typeof p.px === 'number', o = {
        x: px ? p.px / 48 : p.x, y: px ? p.py / 48 : p.y,
        w: px ? (p.pw || 0) / 48 : (p.w || 0), h: px ? (p.ph || 0) / 48 : (p.h || 0), text: p.text
      };
      ['style', 'rtl', 'layer', 'requires', 'id'].forEach(function (k) { if (p[k] !== undefined) o[k] = p[k]; });
      out.push(o);
    });
    return out;
  }

  /**
   * 點放大地圖（v0.9.5）：點的位置（相對於畫布左上角的 CSS 像素）→ 地圖格子。
   * cssW、cssH＝畫布在畫面上的大小；view＝畫布顯示的範圍（格），預設整張。點到畫布外回傳 null
   */
  function tileFromMinimap(px, py, cssW, cssH, view) {
    if (!(cssW > 0 && cssH > 0) || px < 0 || py < 0 || px >= cssW || py >= cssH) return null;
    return { x: view.x + Math.min(view.w - 1, Math.floor(px / cssW * view.w)), y: view.y + Math.min(view.h - 1, Math.floor(py / cssH * view.h)) };
  }

  var MapInfo = { propCells: propCells, noteSignHidden: noteSignHidden, sparkleCell: sparkleCell, sparkleSeen: sparkleSeen, STATUE_SPRITE: STATUE_SPRITE, STATUE_NAME: STATUE_NAME, shrineSpots: shrineSpots, shrineAt: shrineAt, plaqueSpots: plaqueSpots, landmarks: landmarks, landmarkAt: landmarkAt, placeLabels: placeLabels, tileFromMinimap: tileFromMinimap, ANIMAL_SAY: ANIMAL_SAY, animalSpecs: animalSpecs, animalTiles: animalTiles, awayTarget: awayTarget, REC_LEVEL: REC_LEVEL, recLevel: recLevel, levelText: levelText, nameWithLevel: nameWithLevel, innDialog: innDialog, innSpot: innSpot, innSpeaker: innSpeaker, innKeeperSprite: innKeeperSprite, innSpeakerSprite: innSpeakerSprite, innKeeperName: innKeeperName, SAFE_RADIUS: SAFE_RADIUS, safePoints: safePoints, inSafeZone: inSafeZone, upperCells: upperCells, rectHitsCells: rectHitsCells, FG_MASK_K: FG_MASK_K, GHOST_MIN_COVER: GHOST_MIN_COVER, fgCover: fgCover, ghostHit: ghostHit, ghostShow: ghostShow, GHOST_HEAD_PART: GHOST_HEAD_PART, GHOST_HEAD_COVER: GHOST_HEAD_COVER, ghostCellRects: ghostCellRects, inClosedHidden: inClosedHidden, nearestStandable: nearestStandable, relocateBlocked: relocateBlocked, signSpots: signSpots, SIGN_TEXT: SIGN_TEXT, litArt: litArt, mechCells: mechCells, bgmFor: bgmFor, battleBgm: battleBgm, MAP_BGM: MAP_BGM, BOSS_BGM: BOSS_BGM, INTERIOR_BGM: INTERIOR_BGM,
    onRaft: onRaft, raftSpot: raftSpot, raftNudge: raftNudge, raftLift: raftLift,
    wanderTarget: wanderTarget, petSpot: petSpot, glowRgb: glowRgb, lightSpots: lightSpots, scaleMap: scaleMap, scalePoint: scalePoint, snapCell: snapCell,
    LEGACY_DIMS: LEGACY_DIMS, savedDims: savedDims, currentDims: currentDims, remapPoint: remapPoint, migrateCoords: migrateCoords };
  if (typeof window !== 'undefined') { window.JQ = window.JQ || {}; window.JQ.MapInfo = MapInfo; }
  if (typeof module !== 'undefined') module.exports = MapInfo;
})();
