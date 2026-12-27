/*
 * BQ2 v0.6 整合2：地圖上怪物的走路圖（sprites.js 的 map_sheet）。與畫面無關，可在 node 測試；MapScene.placeMonster 接到畫面上。
 * - map_sheet：{ file, frameW, frameH, cols:4, rows:["down","left","right","up"], shadow:false }
 *   4 方向 × 4 格，列序 down、left、right、up；小怪 80×80、頭目 128×128（美術交件規格）。
 * - 美術圖不含影子（shadow:false）→ 引擎統一畫影子（橢圓）；沒有 map_sheet 的怪維持舊做法（單張圖縮到 mapH），也畫同樣的影子。
 * - 顯示高度：sprites.js 的 mapH 優先；沒有時用 config 預設（小怪 MAP_MONSTER_H、頭目 MAP_BOSS_H）。
 */
(function () {
  'use strict';
  var ROWS4 = ['down', 'left', 'right', 'up'];

  /** sprites.js 一筆 → 正規化的 map_sheet；沒有或欄位不完整時回 null（呼叫端照舊用單張圖） */
  function sheetOf(entry) {
    var s = entry && entry.map_sheet;
    if (!s || !s.file) return null;
    var fw = s.frameW || s.fw || 0, fh = s.frameH || s.fh || 0;
    if (!(fw > 0 && fh > 0)) return null;
    var rows = Array.isArray(s.rows) && s.rows.length ? s.rows.slice() : ROWS4.slice();
    return { file: s.file, frameW: fw, frameH: fh, cols: s.cols || 4, rows: rows, shadow: !!s.shadow };
  }

  /** 移動量 → 4 方向（橫向優先；沒有移動回 null） */
  function dirOf(dx, dy) {
    if (!dx && !dy) return null;
    if (Math.abs(dx) >= Math.abs(dy)) return dx < 0 ? 'left' : 'right';
    return dy < 0 ? 'up' : 'down';
  }

  /** 方向在第幾列；圖裡沒有這個方向時退到 down（第 0 列） */
  function rowOf(sheet, dir) {
    var i = sheet.rows.indexOf(dir);
    return i >= 0 ? i : 0;
  }

  /** 該方向、第 step 步的影格編號（列 × cols ＋ 格；step 會繞回） */
  function frameOf(sheet, dir, step) {
    var c = sheet.cols, k = ((step || 0) % c + c) % c;
    return rowOf(sheet, dir) * c + k;
  }

  /** 該方向的影格清單（建動畫用） */
  function framesOf(sheet, dir) {
    var out = [];
    for (var i = 0; i < sheet.cols; i++) out.push(frameOf(sheet, dir, i));
    return out;
  }

  /** 顯示高度（像素）：mapH 優先，否則小怪／頭目預設 */
  function displayH(entry, boss, cfg) {
    if (entry && entry.mapH) return entry.mapH;
    cfg = cfg || {};
    return boss ? (cfg.MAP_BOSS_H || 96) : (cfg.MAP_MONSTER_H || 64);
  }

  /** 引擎畫的影子：寬＝顯示寬的 0.6、高＝寬的 0.3，透明度 0.28；畫在腳底（origin 0.5,1 的 y） */
  function shadowOf(dispW) {
    var w = Math.max(8, Math.round(dispW * 0.6));
    return { w: w, h: Math.max(4, Math.round(w * 0.3)), alpha: 0.28, color: 0x000000 };
  }

  // ------------------------------------------------------------------ v0.6.7 角色動作（老闆 2026-12-12「NPC 要有走路的動作，不是浮空！這個在BQ1就講過了」）
  // 照一代 v4.2.2 game/docs/src/systems/sprite_anim.js（老闆 2026-11-13「NPC 不動 就做"呼吸樣"的上下微震動，有移動的就要有踏步的動作」
  // 「野怪有腳的都要有踏步的動作，沒有腳的要有上下飄動」）：純數學，回傳數字、不配置物件（每幀呼叫）。
  // MapScene 只改 scaleY、origin（圖往上畫）與影子，不改 sprite.x／y（遇怪判定、深度、擋路、存檔都不受影響）。
  var NPC_AMP = 0.035;      // NPC 呼吸：垂直多長 3.5%（一代參數）
  var MOB_AMP = 0.08;       // 野怪站著的呼吸：×1.08（一代參數）
  var FLOAT_AMP = 3;        // 沒腳的上下飄動 ±3 像素（一代參數）
  var FLOAT_MIN = 1;        // 飄到最低點仍離地 1 像素；減少動態時停在這個高度
  var FLOAT_TOP = FLOAT_MIN + 2 * FLOAT_AMP;   // 最高 7 像素
  var GROUND_TOP = 2;       // 貼地的（礦車這類）只在 0～2 像素之間
  var SHADOW_SHRINK = 0.2;  // 飄到最高點時影子縮成 80%
  /**
   * NPC 走路圖（assets/npcs，3 欄 8 列）每列的格序是「站、跨步、站」：第 0 格雙腳著地（v0.6.7 逐張看圖確認 34 張使用中的 NPC＋阿哲＋阿咕），
   * 中間那格是跨步；v0.6.8 起第 2 格是另一隻腳的跨步（正面、背面；側面＝第 1 格）。主角圖（assets/chars）相反：中間那格才是站姿（左跨、站、右跨），所以主角照舊用 MapScene.idleFrame。
   */
  var NPC_STAND_COL = 0;
  /** 沒腳的怪（地圖圖像 key）：蒸氣團、吊環＝上下飄；礦車＝貼地微浮（一代 GROUNDED 的做法） */
  var FLOAT_SPRITES = { mon_steam: 1, mon_strap: 1, mon_e_minecart: 1 };
  var GROUNDED_SPRITES = { mon_e_minecart: 1, mon_c04_e_trolley: 1 };

  function cycle(t, period, phase) { return (((t + (phase || 0)) % period) + period) % period / period; }
  // 像素圖最近鄰縮放：高度只取整數像素，避免每幀換一列造成整列閃爍
  function quant(v, h) { return Math.round(v * h) / h; }

  /** NPC 站姿影格：方向列 row（0 起算）×3＋第 0 格 */
  function npcStandFrame(row) { return row * 3 + NPC_STAND_COL; }
  /** 怪物動作分類：'float'（沒腳，走或站都上下飄）或 'step'（有腳，走路播走路圖、站著呼吸） */
  function motionOf(spriteKey) { return FLOAT_SPRITES[spriteKey] === 1 ? 'float' : 'step'; }
  function grounded(spriteKey) { return GROUNDED_SPRITES[spriteKey] === 1; }

  /** 呼吸多長的比例（0～amp，腳底固定往上長）；最高至少 1 像素；減少動態＝0 */
  function breath(t, period, amp, phase, h, reduced) {
    if (reduced || !(period > 0) || !(h > 0)) return 0;
    var peak = Math.max(1, Math.round(amp * h));
    return quant(peak / h * (1 - Math.cos(2 * Math.PI * cycle(t, period, phase))) / 2, h);
  }
  /** NPC 呼吸週期 2.2～3.0 秒、相位依座標錯開（同一張圖的 NPC 不會一起動） */
  function npcPeriod(x, y) { return 2200 + ((x * 37 + y * 53) % 9) * 100; }
  function npcPhase(x, y, period) { return (x * 419 + y * 283) % period; }
  /** 野怪呼吸：一輪 2×(420＋idx×53 mod 300) 毫秒 */
  function mobPeriod(idx) { return 2 * (420 + (idx * 53) % 300); }
  function mobPhase(idx, period) { return (idx * 197) % period; }
  /** 飄動高度（整數像素）：一般 1～7、貼地 0～2；減少動態停在最低點 */
  function floatLift(t, period, phase, reduced, gnd) {
    var lo = gnd ? 0 : FLOAT_MIN, amp = gnd ? GROUND_TOP / 2 : FLOAT_AMP;
    if (reduced || !(period > 0)) return lo;
    return lo + amp + Math.round(amp * Math.sin(2 * Math.PI * cycle(t, period, phase)));
  }
  function floatPeriod(idx) { return 1200 + ((idx * 7) % 5) * 100; }
  function floatPhase(idx, period) { return (idx * 331) % period; }
  /** 影子縮放：離地 lift 像素時縮小，到 top（最高）縮成 80% */
  function shadowScale(lift, top) { return lift > 0 && top > 0 ? Math.round((1 - SHADOW_SHRINK * Math.min(1, lift / top)) * 100) / 100 : 1; }
  /**
   * 版本 B（老闆 2026-12-13「NPC 選B」→ 正式預設）：有走路圖的 NPC 站著時原地踏步，走路格慢速播放（每格 400 毫秒，格序 站、跨、站、跨）。
   * 回傳這一刻的欄（0～2）；減少動態＝站姿欄。
   * NPC_IDLE_STEP＝預設要不要踏步；除錯時主控台打 JQ.Game.debug.npcStep = false 切回版本 A（站姿＋呼吸），true 或刪掉這個值＝照預設。
   */
  var NPC_IDLE_STEP = true;
  // v0.6.8（老闆 2026-12-14「走路樣子必須 左右腳，此圖只有左腳往前」）：NPC 走路圖第 2 格改成另一隻腳的跨步，
  // 格序 站 0→跨步甲 1→站 0→跨步乙 2（以前 0→1→2→1 永遠同一隻腳）。
  var NPC_STEP_SEQ = [0, 1, 0, 2];
  var IDLE_STEP_MS = 400, IDLE_STEP_SEQ = NPC_STEP_SEQ;
  function idleStepCol(t, phase, reduced) {
    if (reduced) return NPC_STAND_COL;
    var p = IDLE_STEP_MS * IDLE_STEP_SEQ.length, k = ((((t + (phase || 0)) % p) + p) % p);
    return IDLE_STEP_SEQ[Math.floor(k / IDLE_STEP_MS)];
  }
  /**
   * 走路動畫每列用哪幾欄（sprites.js 的一筆）：NPC 走路圖（assets/npcs、每格 64×80，例：跟隨的阿哲）＝0、1、0、2 兩隻腳輪流；
   * 其他（主角 assets/chars 左跨、站、右跨；阿咕 48×48；沒登記的圖）照舊 0、1、2、1。
   */
  var CHAR_WALK_SEQ = [0, 1, 2, 1];
  function walkCols(e) {
    return e && /(^|\/)assets\/npcs\//.test(e.file || '') && e.frameW === 64 && e.frameH === 80 ? NPC_STEP_SEQ.slice() : CHAR_WALK_SEQ.slice();
  }

  var MapSheet = { ROWS4: ROWS4, sheetOf: sheetOf, dirOf: dirOf, rowOf: rowOf, frameOf: frameOf, framesOf: framesOf, displayH: displayH, shadowOf: shadowOf,
    NPC_AMP: NPC_AMP, MOB_AMP: MOB_AMP, FLOAT_AMP: FLOAT_AMP, FLOAT_MIN: FLOAT_MIN, FLOAT_TOP: FLOAT_TOP, GROUND_TOP: GROUND_TOP, NPC_STAND_COL: NPC_STAND_COL,
    FLOAT_SPRITES: FLOAT_SPRITES, GROUNDED_SPRITES: GROUNDED_SPRITES, IDLE_STEP_MS: IDLE_STEP_MS, NPC_IDLE_STEP: NPC_IDLE_STEP,
    npcStandFrame: npcStandFrame, motionOf: motionOf, grounded: grounded, breath: breath, npcPeriod: npcPeriod, npcPhase: npcPhase,
    mobPeriod: mobPeriod, mobPhase: mobPhase, floatLift: floatLift, floatPeriod: floatPeriod, floatPhase: floatPhase, shadowScale: shadowScale, idleStepCol: idleStepCol,
    NPC_STEP_SEQ: NPC_STEP_SEQ, walkCols: walkCols };
  if (typeof window !== 'undefined' && window) { window.JQ = window.JQ || {}; window.JQ.MapSheet = MapSheet; }
  if (typeof module !== 'undefined') module.exports = MapSheet;
})();
