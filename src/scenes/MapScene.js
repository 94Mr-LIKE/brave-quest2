/*
 * 地圖場景：3/4 俯視地圖（勇者大冒險II：邏輯格子 48px，內部解析度 960×540；GDD 7.3 C7）
 * - 換地圖時釋放舊地圖的背景貼圖（systems/texrelease.js；textures.remove），同時只留一張地圖的大背景在記憶體
 * - 走路圖預設 8 方向（systems/dirrows.js）；主角有 8 方向走路圖時朝向直接用 8 方向，沒有時退回 Move8.facingFor（GDD 7.4 D1）
 * - 地圖有 bg（GPT 畫的整張背景圖，放 assets/maps/）就整張貼上，grid 只用來算碰撞與互動；
 *   有 fg（同尺寸透明前景，例如樹冠、屋簷）就蓋在角色上方
 * - 沒有 bg 時才退回程式產生的圖塊（開發用備援），樹冠、屋頂依「腳底 y」和角色前後排序
 * - 網址加 ?debug=1：把 grid 半透明疊在背景上（綠＝可走、紅＝擋、藍＝出口），方便校對碰撞
 * - 點擊／觸控地面用 A* 走過去；方向鍵／WASD／螢幕方向鍵也能走
 * - v1.0.6 斜走（8 方向、仍然是格子移動；規則在 systems/move8.js）：不斜穿牆角、貼牆斜推會順著滑、
 *   斜走一步的時間是直走的 √2 倍；走路圖只有四方向，斜走時面向橫向（原本面向其中一個分量方向就不轉）
 * - 看得見的怪物在 spawns 範圍遊走，碰到就進入戰鬥；戰鬥後跑走、30 秒後重生
 * - 只載入這張地圖用到的圖塊與角色圖
 * - v0.5 大地圖（邊長 3 倍）：背景可為 .webp；超過裝置最大貼圖尺寸時自動切塊；載入時顯示進度條；
 *   鏡頭外的怪物不播動畫、遊走降頻，NPC 動畫暫停，備援圖塊分區隱藏；深度只在改變時才設定（避免每格重新排序）
 */
(function () {
  'use strict';
  var J = window.JQ;
  var C = J.CONFIG;
  var T = C.TILE;          // 邏輯格子（勇者大冒險II：48px）
  var S = T / 16;          // 備援圖塊（16px）放大倍數
  var DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
  var ROWS8 = J.DirRows.ROWS8;   // 走路動畫：8 個方向都建（缺列的走路圖由 DirRows.rowFor 退到最接近的方向）
  var STEP_MS = C.STEP_MS;
  /** 主角站在這一格時腳底的 y（竹筏地圖靠木板的水格會往上移一點，見 MapInfo.raftLift） */
  function footY(map, x, y) { return (y + 1) * T - (map.raft ? J.MapInfo.raftLift(map, x, y) : 0); }
  var PUSH_ZMIN = 0.5;   // v0.8 直式推物謎題拉遠的下限（老闆 2026-12-15：三塊壓力板要完整入鏡；ND2 17 格寬要 0.526，一格約 20 CSS px、主角約 20×27）
  var CHAR_SHADOW_ALPHA = 0.4;   // v0.6.7 腳下影子透明度（主角、NPC、夥伴、阿咕、怪物）：照一代 v4.2.2 SHADOW_ALPHA（一代實測 0.25～0.3 在石板、草地上看不出來）
  var RESPAWN_MS = C.MONSTER_RESPAWN_MS;
  var FG_CELL_DEPTH = 40000;   // 上層格（'U'：從背景切出來、畫在角色上方的那一格）
  var FG_IMG_DEPTH = 50000;    // 前景大圖（maps.js 的 fg 圖）
  var LABEL_DEPTH = 45000;    // v0.9.6 站名小牌：一定在上層格之上（不然會被背景蓋掉一部分字）；在前景大圖（50000）、剪影（60000）之下

  /**
   * 第 4 章水草配對的水草盆圖（程式畫的佔位圖，正式圖還沒畫）：上面空氣、中間水、下面泥巴，
   * 只畫「長在水的哪裡」，不寫名字。look：float 整株浮在水面、根垂在水裡碰不到底；leaf 根在泥裡、圓葉平貼水面；
   * sink 整株在水裡；emerge 根在泥裡、莖和大葉子伸出水面。
   */
  /** v0.7.4 第 5 章 M2 工具與影子（佔位圖，程式畫）：shadow＝true 畫成黑色剪影。v0.7.12 起有正式圖 ui_hd1_tool_／ui_hd1_shadow_，這張只在圖沒載到時留著 */
  function drawToolPic(ctx, shape, w, h, shadow) {
    ctx.fillStyle = shadow ? '#f3ead8' : '#efe3c8'; ctx.fillRect(0, 0, w, h);
    var c = shadow ? '#222' : { hat: '#d9b25a', basket: '#a8743a', rope: '#c9a06a', clip: '#8fae5a', stool: '#8a5a32' }[shape] || '#999';
    ctx.fillStyle = c; ctx.strokeStyle = c; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath();
    if (shape === 'hat') { ctx.moveTo(w * 0.1, h * 0.65); ctx.lineTo(w * 0.5, h * 0.25); ctx.lineTo(w * 0.9, h * 0.65); ctx.closePath(); ctx.fill(); }
    else if (shape === 'basket') { ctx.fillRect(w * 0.2, h * 0.45, w * 0.6, h * 0.35); ctx.arc(w * 0.5, h * 0.45, w * 0.22, Math.PI, 0); ctx.stroke(); }
    else if (shape === 'rope') { ctx.arc(w * 0.5, h * 0.5, w * 0.28, 0, Math.PI * 2); ctx.stroke(); ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, w * 0.16, 0, Math.PI * 2); ctx.stroke(); }
    else if (shape === 'clip') { ctx.moveTo(w * 0.2, h * 0.8); ctx.lineTo(w * 0.6, h * 0.2); ctx.moveTo(w * 0.35, h * 0.85); ctx.lineTo(w * 0.75, h * 0.25); ctx.stroke(); }
    else if (shape === 'stool') { ctx.fillRect(w * 0.15, h * 0.35, w * 0.7, h * 0.12); ctx.fillRect(w * 0.2, h * 0.47, w * 0.08, h * 0.35); ctx.fillRect(w * 0.72, h * 0.47, w * 0.08, h * 0.35); ctx.fillRect(w * 0.4, h * 0.47, w * 0.06, h * 0.3); ctx.fillRect(w * 0.55, h * 0.47, w * 0.06, h * 0.3); }
    else { ctx.fillRect(w * 0.25, h * 0.25, w * 0.5, h * 0.5); }
  }
  function drawPlantPic(ctx, look, w, h) {
    var wl = h * 0.36, mud = h * 0.84;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#e8f1ff'; ctx.fillRect(0, 0, w, wl);
    ctx.fillStyle = '#5aa0d8'; ctx.fillRect(0, wl, w, mud - wl);
    ctx.fillStyle = '#7a5532'; ctx.fillRect(0, mud, w, h - mud);
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = Math.max(1, h / 48); ctx.beginPath(); ctx.moveTo(0, wl); ctx.lineTo(w, wl); ctx.stroke();
    var cx = w / 2, green = '#2f9a3a', dark = '#1d6b27';
    ctx.lineCap = 'round';
    if (look === 'float') {
      ctx.strokeStyle = '#c9b08a'; ctx.lineWidth = Math.max(1, w / 64);
      for (var i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(cx + i * w * 0.03, wl + 2); ctx.lineTo(cx + i * w * 0.05, wl + (mud - wl) * 0.55); ctx.stroke(); }
      ctx.fillStyle = green;
      [[-0.16, -0.06], [0.16, -0.06], [-0.07, -0.13], [0.07, -0.13], [0, -0.05]].forEach(function (o) { ctx.beginPath(); ctx.ellipse(cx + o[0] * w, wl + o[1] * h, w * 0.09, h * 0.08, 0, 0, Math.PI * 2); ctx.fill(); });
      ctx.fillStyle = '#b48ee8'; ctx.beginPath(); ctx.arc(cx, wl - h * 0.2, w * 0.05, 0, Math.PI * 2); ctx.fill();
    } else if (look === 'leaf') {
      ctx.strokeStyle = dark; ctx.lineWidth = Math.max(1, w / 48);
      [-0.2, 0.18].forEach(function (dx) { ctx.beginPath(); ctx.moveTo(cx + dx * w, wl); ctx.quadraticCurveTo(cx + dx * w * 0.3, (wl + mud) / 2, cx, mud + 2); ctx.stroke(); });
      ctx.fillStyle = '#6b4a2b'; ctx.beginPath(); ctx.ellipse(cx, mud + h * 0.05, w * 0.12, h * 0.04, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = green;
      [-0.2, 0.18].forEach(function (dx) { ctx.beginPath(); ctx.ellipse(cx + dx * w, wl - 1, w * 0.17, h * 0.035, 0, 0, Math.PI * 2); ctx.fill(); });
      ctx.fillStyle = '#ff9ec7'; ctx.beginPath(); ctx.arc(cx + 0.18 * w, wl - h * 0.05, w * 0.05, 0, Math.PI * 2); ctx.fill();
    } else if (look === 'sink') {
      ctx.strokeStyle = green; ctx.lineWidth = Math.max(1, w / 64);
      [-0.18, 0, 0.18].forEach(function (dx) {
        var x0 = cx + dx * w, top = wl + (mud - wl) * 0.2;
        ctx.beginPath(); ctx.moveTo(x0, mud); ctx.lineTo(x0, top); ctx.stroke();
        for (var k = 0; k < 6; k++) { var y = top + k * (mud - top) / 6; ctx.beginPath(); ctx.moveTo(x0 - w * 0.06, y - 3); ctx.lineTo(x0, y); ctx.lineTo(x0 + w * 0.06, y - 3); ctx.stroke(); }
      });
    } else if (look === 'emerge') {
      ctx.fillStyle = '#6b4a2b'; ctx.beginPath(); ctx.ellipse(cx, mud + h * 0.05, w * 0.14, h * 0.04, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = dark; ctx.lineWidth = Math.max(2, w / 32);
      ctx.beginPath(); ctx.moveTo(cx, mud + 2); ctx.lineTo(cx - w * 0.06, h * 0.12); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, mud + 2); ctx.lineTo(cx + w * 0.14, h * 0.2); ctx.stroke();
      ctx.fillStyle = green; ctx.beginPath(); ctx.ellipse(cx - w * 0.12, h * 0.1, w * 0.22, h * 0.07, -0.15, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ff7fb0'; ctx.beginPath(); ctx.ellipse(cx + w * 0.14, h * 0.15, w * 0.06, h * 0.07, 0, 0, Math.PI * 2); ctx.fill();
    }
  }
  // 整合5：機關物件、門、寶箱、光圈的正式圖鍵名（美術\物件\ 交件；48×72 物件底部中央對齊格子底部，門與寶箱 48×48）
  var OBJ_ART = ['obj_rest_lamp_bench', 'obj_lamp_base_off', 'obj_lamp_base_on', 'obj_lamp_base_empty', 'obj_lever_up', 'obj_lever_down', 'obj_crack_wall', 'obj_crack_bush',
    'fx_warp_ring_0', 'fx_warp_ring_1', 'fx_warp_ring_2', 'fx_warp_ring_3',
    // B4 整合2：隱藏區障礙（美術\物件_v2隱藏區障礙\，48×72）
    'obj_hd_bush', 'obj_hd_crates', 'obj_hd_rocks', 'obj_hd_panel', 'obj_hd_curtain', 'obj_hd_blind', 'obj_hd_cloth', 'obj_hd_screen'];
  ['code', 'iron', 'fence', 'bars'].forEach(function (g) { OBJ_ART.push('gate_' + g + '_closed', 'gate_' + g + '_open'); });
  ['normal', 'hidden', 'prank', 'puzzle'].forEach(function (c) { OBJ_ART.push('chest_' + c + '_closed', 'chest_' + c + '_open'); });
  // v0.7.2 第 2 章礦坑物件（地圖寫 obj_art: 'mine' 才載入、才用；美術 ND\物件\物件_交工程規格.md 第五節：全部預設錨點、不位移、不縮放）
  var MINE_ART = ['obj_minecart_a', 'obj_minecart_b', 'obj_mine_lever_up', 'obj_mine_lever_down', 'obj_switch3_left', 'obj_switch3_mid', 'obj_switch3_right',
    'fx_plate_glow', 'gate_mine_bars_closed', 'gate_mine_bars_open'];
  // v0.7.3 WL2 推石物件（地圖寫 obj_art: 'wl2' 才載入、才用；美術 WL2\物件\，錨點＝畫布底邊中央對格子底邊中央、不縮放）
  var WL2_ART = ['obj_wl2_stone_push_a', 'obj_wl2_stone_push_b', 'obj_wl2_boulder_2x2', 'obj_wl2_boulder_gone'];
  // v0.7.4 第 4 章節奏地板播放台「小咚鏘」（0＝靜止，1～3＝播放循環；48×72 預設錨點；有 rhythm 機關的地圖才載入）
  var DRUM_ART = ['obj_rhythm_drum_0', 'obj_rhythm_drum_1', 'obj_rhythm_drum_2', 'obj_rhythm_drum_3'];
  var WL2_STONES = ['obj_wl2_stone_push_a', 'obj_wl2_stone_push_b'];                     // 依 blocks 順序輪用
  var MINE_CARTS = ['obj_minecart_a', 'obj_minecart_b'];                                  // 依 blocks 順序輪用
  var SWITCH3_ART = ['obj_switch3_mid', 'obj_switch3_left', 'obj_switch3_mid', 'obj_switch3_right'];   // 段 0（沒拉過）用 mid；1 左、2 中、3 右
  // v0.7.6 出口光圈的像素偏移 [dx, dy]（只影響畫面，不動碰撞與出口格）：背景圖的門畫在牆那一列、門底比出口格低約 1.3 格，
  // 光圈畫在格子中央就會落在門板／玻璃上（老闆 12/20 退回天文館）。這裡把光圈移到門正下方的地面、左右對準門洞。
  // 逐個出口量的值見成品匣 v076_傳送陣檢查\逐個清單.md；出口資料也可以直接寫 exits[].ring_off（優先）。
  var EXIT_RING_OFF = {
    // v0.7.9 路面類出口（技術長 2026-12-23）：出口格緊貼路緣石，列名的格子可以往上移，最多 24px（T01、T08、K05、K06）
    T01: { '63,20': [0, -18] },   // v0.7.9 往圓山的路：下面那圈往上避開路緣石；光圈高 30px，18px 剛好和上面 (63,19) 那圈相接不重疊
    T04: { '57,38': [2, 58], '58,38': [2, 58], '18,8': [-3, 48], '19,8': [-3, 48], '20,8': [-3, 48], '7,42': [16, 0] },   // v0.7.9 (7,42) 士林站：對準電扶梯中心。士林補景 v4：天文館整棟右移 30px（門洞 x2739–2831）；故宮門洞暗部 x866–998
    T05: { '12,31': [-12, 52], '13,31': [-12, 52], '35,36': [-32, 0] },   // v0.7.9 (35,36) 龍山寺站：電扶梯在出口格左邊約 0.7 格
    T06: { '48,6': [0, 48], '49,6': [0, 48], '50,6': [0, 48], '51,6': [0, 48] },   // v0.7.16 圓山舊隧道與鐵門：出口格在門洞裡，光圈移到門前的地面
    T07: { '54,15': [12, 24], '55,15': [12, 24] },   // v0.7.9 永樂市場出口格往左搬一格到門洞下方，光圈位置和原本相同
    T08: { '55,18': [0, -6], '55,19': [0, -12], '55,20': [0, -18], '55,21': [0, -24] },   // v0.7.9 東出口四圈等距（42px），最下面一圈避開紅磚路緣
    N02: { '47,41': [0, 48], '48,41': [0, 48] },
    N03: { '14,27': [0, 48], '15,27': [0, 48] },   // v0.7.9 窯場：光圈原本在門洞裡
    N04: { '55,19': [0, 48], '56,19': [0, 48], '9,9': [0, 72], '10,9': [0, 72] },   // v0.7.9 菁桐站房門、礦坑口：移到門前／洞口前亮的地面
    N05: { '22,20': [0, 40], '23,20': [0, 40] },
    ND1: { '48,2': [0, 48], '49,2': [0, 48] },   // v0.7.17 礦坑第 1 層新圖：往第 2 層的樓梯，光圈移到樓梯下方的地面
    K04: { '55,18': [0, 10] },   // v0.7.9 避開上面的路緣
    K06: { '29,4': [0, -24] },   // v0.7.9 公車站：候車亭正前方，光圈往上避開路緣石
    K05: { '27,28': [0, -14], '28,28': [0, -14], '39,23': [12, 48], '39,24': [12, 0] },   // v0.7.7 捷徑①側洞：(39,23) 是黑洞本身，光圈移到洞口下方地面 (39,24)，和那格的光圈疊在一起；v0.7.9 再往右 12px 對準洞口中心
    K01: { '20,19': [0, 48], '21,19': [0, 48], '38,19': [0, 48], '39,19': [0, 48], '48,19': [0, 48], '49,19': [0, 48] },
    Y01: { '40,7': [0, 48], '41,7': [0, 48], '58,7': [0, 48], '59,7': [0, 48], '27,17': [0, 48], '28,17': [0, 48] },
    Y02: { '20,10': [0, 42], '21,10': [0, 42], '26,9': [0, 90], '27,9': [0, 90] },
    Y04: { '0,18': [0, 14], '0,19': [0, 8] },   // v0.7.9 上面那圈原本壓到草叢
    H05: { '7,8': [0, 48], '8,8': [0, 48] }   // v0.7.10 掃叭隧道南口：光圈原本浮在黑洞中間，移到門檻下的石板地
  };
  function exitRingOff(mapId, e) { return e.ring_off || (EXIT_RING_OFF[mapId] || {})[e.x + ',' + e.y] || [0, 0]; }
  // v0.7.16：頭上的驚嘆號、動物叫聲、閃光、煙火。以前是 9000，站在樹冠、屋簷（45000 以上）下面就看不到；放在剪影之上、夜色（65000）之下。
  var BUBBLE_DEPTH = 61000;
  var GLOW_DEPTH = 1;       // 燈光光暈：背景（0）與傳送光圈（0.5）之上、所有角色（深度＝腳底 y ≥ 32）之下
  var GHOST_DEPTH = 60000, GHOST_ALPHA = 0.35, GHOST_SLOTS = 6;   // 剪影：所有前景之上；主角以外最多同時 6 個（顧手機效能）
  var BUCKET = 8;          // 大地圖備援圖塊的分區大小（格）：鏡頭外的分區隱藏
  // v0.7 白模模式（buildBlockout）的顏色：可走＝淺色、不可走＝深色、出口＝黃、安全區＝淺藍
  var BLOCKOUT_COLORS = {
    exit: 0xffd34d, exitLocked: 0xd9603b, lockMark: 0x2a1a12, safe: 0xa8dcef,
    walk: { '.': 0xdfe6cf, ',': 0xd2e2b8, '=': 0xebe3cf, '%': 0xe6dcc0, 'B': 0xd9c3a0, 'S': 0xd8d0e0, 'c': 0xe8cfcf, 'U': 0xc9d6bd },
    block: { '#': 0x3b3d46, 'T': 0x2e4a33, '~': 0x274a6b, 'H': 0x5b4a3c, 'R': 0x6b3c34, 'D': 0x7a4a22, 'F': 0x4d3f2e, '*': 0x4a4a4a, 'K': 0x40385a }
  };

  function G() { return J.Game; }

  class MapScene extends Phaser.Scene {
    constructor() { super('Map'); }

    init(data) {
      this.mapId = data.mapId;
      this.startX = data.x; this.startY = data.y;
      this.startFacing = data.facing || 'down';
      // 5-3 D-05：打輸回起點重開（afterBattle）→ 戰後冷卻 2 秒從回到地圖可以操作那一刻才起算（和贏、逃一致）
      this.cooldownPending = data.afterBattle ? J.BattleFlow.ENCOUNTER_COOLDOWN_MS : 0;
      this.map = G().data.maps[this.mapId];
      // 場景重新開始時物件會留著上一張地圖的值：車站要先清掉（不然沒有車站的地圖會顯示上一張的「在○○站搭車」）
      this.station = null; this.stationSign = null; this.stationLabel = null; this.stationLabelInfo = null; this.stationShelter = null;
      // 上一張地圖的 hasBg、主角狀態也不要留著（create 之前讀到舊值會誤判「新地圖已經好了」）
      this.hasBg = false; this.p = null; this.raft = null;
      this.safePts = null;   // 同樣的原因：下車點安全範圍是每張地圖各自算的
      this.animals = [];
    }

    preload() {
      var A = J.Assets, g = G(), map = this.map, self = this;
      A.watch(this);
      A.queueTileset(this, map.tileset);      // 寶箱、燈、傳送光圈與備援地面用
      // 背景／前景圖：maps.js 的 bg、fg 優先；沒寫時看 art_manifest.js 有沒有 bg_<地圖>.png、fg_<地圖>.png
      var artMap = A.art().maps[this.mapId] || {};
      this.bgFile = map.noBg ? null : (map.bg || artMap.bg || null);   // noBg：試做大地圖只用格子（備援圖塊）
      this.fgFile = map.fg || artMap.fg || null;
      if (map.noFg) this.fgFile = null;   // 試做大地圖（?debug=bigpilot）不用原本小地圖的前景
      // v0.7 第 2 章 ND2 燈暗→燈亮：maps 寫 lit_when（條件）＋art_manifest 有 bg_<地圖>_lit／fg_<地圖>_lit 時，條件成立就用亮版；
      // 進圖時已成立 → 直接載亮版；還沒成立 → 進圖後在背景下載亮版，成立當下淡入（checkLit）。亮版檔不存在時照舊用原本的圖
      this.lit = J.MapInfo.litArt(map, A.art().maps[this.mapId + '_lit'], this.bgFile, this.fgFile, g.state, g.data.quests);
      if (this.lit && this.lit.on) { this.bgFile = this.lit.bg || this.bgFile; this.fgFile = this.lit.fg || this.fgFile; }
      if (this.bgFile) A.queueMapImage(this, this.bgFile);
      if (this.fgFile) A.queueMapImage(this, this.fgFile);
      // 勇者大冒險II（GDD 7.3 C7）：換地圖時釋放舊地圖的背景／前景貼圖（含切塊）；這張地圖要用的留著。
      // preload 時舊地圖的物件已經隨場景重新開始清掉了，所以可以安全地 textures.remove
      // 亮版（lit）還沒用到時不保留：換圖時照常釋放，進圖後 litPrepare 會在背景重新下載（同時只留一張地圖的貼圖）
      this.releasedTex = J.TexRelease.release(this.textures, [this.bgFile, this.fgFile]);
      if (this.releasedTex.length) { g.texReleaseLog = g.texReleaseLog || []; g.texReleaseLog.push({ map: this.mapId, removed: this.releasedTex.slice() }); }
      // v0.5：大地圖背景（1–2MB）第一次載入時顯示進度條，並記錄載入時間（debug.mapLoadLog()）
      this.loadT0 = performance.now();
      var bigFiles = [this.bgFile, this.fgFile].filter(function (f) { return f && !self.textures.exists('map:' + f); });
      // 上一次的進度條（例如載入到一半就換地圖）先關掉，避免「地圖載入中 0%」一直留在畫面上
      this.closeLoadBar();
      if (bigFiles.length) {
        var bar = this.loadBar = J.UI.progress('地圖載入中……');
        this.loadProgress = function (v) { bar.set(v); };
        this.load.on('progress', this.loadProgress);
        this.load.once('complete', function () {
          self.closeLoadBar();
          g.mapLoadLog.push({ map: self.mapId, files: bigFiles, ms: Math.round(performance.now() - self.loadT0) });
        });
      }
      // 寶箱與招牌（GPT 圖，sprites.js；沒有圖時用程式畫的暫代圖）
      if ((map.chests || []).length) { if (A.has('chest_closed')) A.queue(this, 'chest_closed'); if (A.has('chest_open')) A.queue(this, 'chest_open'); }
      // 整合5：台北章機關物件、門、寶箱、光圈的正式圖（sprites.js 有才載入；沒有時照舊用程式畫的 ui:*48 佔位）
      // B4 整合3：隱藏區障礙圖只載這張地圖用得到的（以前 8 張每張地圖都排進下載佇列，換地圖時同時請求太多）
      var hdArt = {};
      (map.hidden || []).forEach(function (hd) { hdArt[J.Puzzle.hiddenObstacle(map, hd)] = true; });
      if (map.kind) OBJ_ART.forEach(function (k) { if (A.has(k) && (k.indexOf('obj_hd_') !== 0 || hdArt[k])) A.queue(self, k); });
      // v0.7.2 礦坑物件、暗門蓋板（hidden[].covers／covers_lit）、上鎖出口擋門圖（exits[].locked_art）：資料有寫才載入
      if (map.kind) {
        var more = map.obj_art === 'mine' ? MINE_ART.slice() : map.obj_art === 'wl2' ? WL2_ART.slice() : [];
        (map.hidden || []).forEach(function (hd) { more = more.concat(hd.covers || [], hd.covers_lit || [], hd.obstacle ? [hd.obstacle] : [], hd.open_art ? [hd.open_art.sprite] : []); });   // 資料指定、不在 OBJ_ART 的障礙圖（NI1 關著的木門）也要載；v0.7.4 第 4 批：暗門打開後的補片
        (map.exits || []).forEach(function (ex) { if (ex.locked_art) more.push(ex.locked_art.sprite); if (ex.open_art) more.push(ex.open_art.sprite); });
        (map.events || []).forEach(function (ev) { if (ev.locked_art) more.push(ev.locked_art.sprite); });   // v0.7.16：還沒啟動的時光門（TD2）
        // v0.7.4 第 3、4 章物件：小咚鏘播放台 4 格、燈座換圖（puzzles[].lamp_art，例 KD1 閘門轉盤）、每格指定圖的門（gates[].art，例 YD1 滲水池）
        (map.puzzles || []).forEach(function (pz) {
          if (pz.type === 'rhythm') more = more.concat(DRUM_ART);
          // v0.7.15 第 4 章水草槽、台車的正式圖（選單大圖 ui_yd1_weed_* 開選單時才讀）
          if (pz.type === 'plant') more = more.concat(['obj_yd1_trough_v0715', 'obj_yd1_weed_shelf_v0715'], (pz.pots || []).map(function (p) { return 'obj_yd1_weed_' + p.look + '_v0715'; }));
          if (pz.type === 'cart') more = more.concat((pz.carts || []).map(function (c) { return c.art; }).filter(Boolean));
          if (pz.lamp_art) more.push(pz.lamp_art + '_off', pz.lamp_art + '_on');
          (pz.lamps || []).forEach(function (l) { if (l.art_dark) more.push(l.art_dark, l.art_lit || l.art_dark); });   // v0.7.13：每一座指定自己的圖（第 6 章踏板、鏡子）
        });
        (map.puzzles || []).forEach(function (pz) { (pz.map_art || []).forEach(function (a) { more.push(a.art); }); });   // v0.7.13：機關自己的地圖圖（月相轉盤的石盤、木門上的燈）
        (map.props || []).forEach(function (pr) { more = more.concat(pr.art); });   // v0.7.13：看條件顯示的擺設（第 6 章接駁車、月光石、光束）
        (map.notes || []).forEach(function (n) { if (n.art) more.push(n.art); });   // v0.7.10：調查點自己的圖（第 5 章撿拾工具）
        (map.gates || []).forEach(function (gt) { if (gt.art) more.push(gt.art + '_closed', gt.art + '_open'); if (gt.art_closed) more.push(gt.art_closed); if (gt.art_open) more.push(gt.art_open); });
        more.forEach(function (k) { if (A.has(k)) A.queue(self, k); });
      }
      J.MapInfo.signSpots(map).forEach(function (sg) { if (A.has('sign_' + sg.kind)) A.queue(self, 'sign_' + sg.kind); });
      this.heroKey = A.heroKey(g.state.player.gender, g.state.player.job);
      A.queue(this, this.heroKey, g.state.player.name);
      A.queue(this, 'pet_agu', '阿咕');
      if (map.raft) { A.queue(this, map.raft.art); A.queue(this, map.raft.pole); }
      if (J.Puzzle) J.Puzzle.followers(g.state, g.data.quests).forEach(function (fid) { var ni = g.npcIndex[fid]; if (ni) A.queue(self, ni.npc.sprite || 'npc_unknown', g.speaker(fid).name); });   // v0.6 跟隨夥伴（阿哲）   // 勇者大冒險II：跟著主角的是博覽會吉祥物阿咕（GDD 2.2；美術還沒交時用暫代圖）
      this.npcList().forEach(function (n) { A.queue(self, n.sprite || 'npc_unknown', g.speaker(n.id).name); });
      if (J.Cond) J.Cond.npcsMaybeOn(g.data.maps, this.mapId).forEach(function (n) { A.queue(self, n.sprite || 'npc_unknown', g.speaker(n.id).name); });   // 第 2 章地基：之後可能換站位到這張的 NPC 也先載圖
      (map.spawns || []).forEach(function (s) {
        var m = g.data.monsters[s.monster];
        if (m) A.queue(self, m.sprite, m.name);
        if (m && A.queueMapSheet) A.queueMapSheet(self, m.sprite);   // 整合2：有 map_sheet（4 方向×4 格）就多載入走路圖
      });
      // v0.9.3 會走動的動物（黃牛）：美術還沒畫時用暫代圖（四方向走路格式）
      J.MapInfo.animalSpecs(map).forEach(function (a) { A.queue(self, a.sprite, a.name); });
      // v0.9.4 車站：新站牌、候車亭（sprites.js 有才載入；沒有時用程式畫的站牌）
      if (map.station && A.has('obj_station')) A.queue(this, 'obj_station');   // v0.9.5 每個車站都畫站牌
      if (map.station && map.station.shelter && A.has('obj_bus_shelter')) A.queue(this, 'obj_bus_shelter');
      // v0.9.5 廟內的媽祖神像（MT1）：美術的 obj_mazu_statue 還沒到時用暫代圖（色塊＋字）
      if (map.statue) A.queue(this, map.statue.sprite || J.MapInfo.STATUE_SPRITE, '媽祖');
    }

    /** 地圖上的 NPC，加上「沒有站櫃 NPC 的旅店」虛擬老闆 */
    /** 關掉地圖載入進度條（載入完成、場景重新開始或結束時都會呼叫） */
    closeLoadBar() {
      if (this.loadProgress) { this.load.off('progress', this.loadProgress); this.loadProgress = null; }
      if (this.loadBar) { this.loadBar.close(); this.loadBar = null; }
    }

    npcList() {
      var map = this.map, gc = G();
      // 第 2 章地基：NPC 依條件換站位（npcs[].placements，systems/cond.js）；沒有任何 placements 時就是 map.npcs 原樣
      var list = (J.Cond && gc && gc.state && gc.data && gc.data.maps[this.mapId] === map ? J.Cond.npcsFor(gc.state, gc.data.maps, this.mapId, gc.data.quests) : (map.npcs || [])).slice();
      // 整合：npcs[].show（cond）不成立的 NPC 不放（例開場鑑定師：看過 D_C01_THEFT 就消失）
      if (J.Puzzle) { var g0 = G(); list = list.filter(function (n) { return !n.show || J.Puzzle.cond(g0.state, g0.data.quests, n.show); }); }
      if (map.inn && !map.inn.npc && !list.some(function (n) { return n.x === map.inn.x && n.y === map.inn.y; })) {
        // v0.9.3 B14 各地旅店不一樣：台詞用 maps.js 的 inn.dialog（沒有設定才用 D_INN_IDLE）
        list.push({ id: '__inn', x: map.inn.x, y: map.inn.y, sprite: J.MapInfo.innKeeperSprite(map, G().data.dialogs, window.VOICES, J.Assets.has), dialog: J.MapInfo.innDialog(map, null), virtual: true });
      }
      return list;
    }

    create() {
      var g = G(), self = this, map = this.map;
      this.closeLoadBar();   // 保險：地圖已經建好，進度條一定要關
      this.events.once('shutdown', function () { self.closeLoadBar(); });
      J.Assets.finalize(this);
      this.makeUiTextures();
      this.size = J.World.size(map);
      // 大地圖：比畫面大兩倍以上（v0.5 的 3 倍地圖）→ 啟用分區隱藏與平滑鏡頭
      this.bigMap = this.size.w * T > C.VIEW_W * 2 || this.size.h * T > C.VIEW_H * 2;
      this.areaCache = new Map();
      this.cullAt = 0;
      // 場景重新開始（換地圖）時同一個物件會被重用：上一張地圖的分塊、分區資料要清掉
      this.safePts = null;
      this.bgChunks = null; this.buckets = null; this.groundLayer = null; this.bucketKey = null; this.fgBuckets = null; this.glows = []; this.upperSet = null;
      this.tileset = g.data.tilesets[map.tileset] || g.data.tilesets.village;
      this.frames = {};
      (window.TILE_FRAMES ? window.TILE_FRAMES.names : []).forEach(function (n, i) { self.frames[n] = i; });
      this.tex = 'tiles:' + map.tileset;
      if (!this.textures.exists(this.tex)) this.makeFallbackTiles();
      this.anims_ = [];
      this.npcs = [];
      this.monsters = [];
      // v0.8 同一個 MapScene 物件換地圖時會重跑 create：上一張地圖的拉桿字、白模圖已經跟著場景銷毀，要清掉，
      // 不然 fitView → refreshSwitches 對銷毀的 Text 設字級（Phaser 內部 drawImage 讀到 null），refreshV06 也會在一般地圖上重畫白模
      this.switchObjs = null; this.blockoutGfx = null; this.blockoutSig = null; this.blockoutLocked = null;
      this.lockArts = []; this.props = [];
      this.chests = [];
      this.lamps = [];
      this.transitioning = false; this.entering = false;
      this.encounterCooldown = this.time.now + 1500;
      this.blocked = J.World.blockers(Object.assign({}, map, { npcs: (map.npcs || []).filter(function (n) { return !n.placements; }) }));   // 有 placements 的 NPC 只擋現在站的那格（下一行）
      this.npcList().forEach(function (n) { self.blocked[n.x + ',' + n.y] = true; });
      (map.lamps || []).forEach(function (l) { self.blocked[l.x + ',' + l.y] = true; });
      this.propBlocked = {}; this.syncPropBlocks();   // v0.7.17：看條件出現的大擺設（菁桐的火車頭）在場時擋路；要在放怪物之前
      if (J.Puzzle) this.v06Blockers();   // BQ2 v0.6 前端B：休息點、機關物件、隱藏區（沒打開前擋路）、不擋路的地板字
      // 第 4 章節奏地板：換圖／讀檔都從「還沒開始」重來（進度不存檔）；沒有 rhythm 機關的地圖＝null，下面節奏地板接線都不跑
      this.rhythmPzs = (map.puzzles || []).filter(function (p) { return p.type === 'rhythm'; });
      if (!this.rhythmPzs.length) { this.rhythmPzs = null; this.rhythmHudRemove(); }
      this.rhythmObjs = null; this.rhythmOn = null; this.rhythmPending = null; this.rhythmCam = null; this.rhythmCamOn = false; this.rhythmBox = null;
      if (g.rhythmResetAll) g.rhythmResetAll();
      if (g.mechResetAll) g.mechResetAll();   // 第 4 章水草、台車：一樣換圖／讀檔就從頭（只有已解開的旗標存檔）
      this.mechObjs = null;
      this.pushes = null;   // 第 2 章推物謎題（地圖有 pushPuzzles 才有；沒有＝null，下面所有推物接線都不跑）
      if (J.PushPuzzle && map.pushPuzzles) this.pushSetup();
      this.gates = []; this.notes = []; this.petMark = null;   // 第三批：柵門、告示牌、阿咕頭上的「！」

      this.hasBg = !!(this.bgFile && this.textures.exists('map:' + this.bgFile));
      // file:// 模式（雙擊 index.html）沒有打包大地圖背景：改用格子備援圖塊，並提示用網址開啟（每次開遊戲只提示一次）
      if (this.bgFile && !this.hasBg && J.Assets.FILE_MODE && !g.fileBgNoticeShown) {
        g.fileBgNoticeShown = true;
        J.UI.toast('這張地圖的背景圖很大，直接開檔案時看不到；請用網址開啟遊戲，就能看到完整的地圖畫面。', 7000);
      }
      // v0.7 快取混版：背景圖讀不到，或背景尺寸不等於「格子數×32」→ 資料（maps.js）和圖檔不是同一版，請玩家重新整理（不默默改畫備援）
      this.bgMissing = false;
      if (this.bgFile && !J.Assets.FILE_MODE) {
        var bgk = 'map:' + this.bgFile, need = [this.size.w * T, this.size.h * T];
        if (!this.hasBg) {
          // v0.9.3（老闆截圖 003805）：背景沒讀到時不要退回備援方塊。先自動再讀一次（網路一時不穩）；
          // 還是讀不到才蓋上「地圖讀不到」的畫面並請玩家重新整理（孩子不會看到方塊）
          g.bgRetry = g.bgRetry || {};
          if (!g.bgRetry[this.bgFile]) {
            g.bgRetry[this.bgFile] = 1;
            delete J.Assets.failed[bgk];
            console.warn('[地圖] 背景圖沒讀到，再讀一次：' + this.bgFile);
            this.p = null; this.transitioning = true;   // 重新開始之前 update() 不要動
            this.scene.restart({ mapId: this.mapId, x: this.startX, y: this.startY, facing: this.startFacing });
            return;
          }
          this.bgMissing = true;
          g.versionMismatch({ map: this.mapId, file: this.bgFile, reason: 'missing', grid: need });
        } else {
          var bsrc = this.textures.get(bgk).getSourceImage();
          if (Math.abs(bsrc.width - need[0]) > 2 || Math.abs(bsrc.height - need[1]) > 2) g.versionMismatch({ map: this.mapId, file: this.bgFile, reason: 'size', image: [bsrc.width, bsrc.height], grid: need });
        }
      }
      if (this.hasBg) this.buildBackground();
      else if (this.bgMissing) this.buildMissingCover();
      else if (!this.bgFile && map.blockout) this.buildBlockout();   // v0.7 第 2 章色塊可玩版：還沒有背景圖的白模地圖
      else this.buildTiles();   // 本來就沒有背景圖的地圖（例如 ?debug=bigpilot 的格子試做）、file:// 模式
      this.buildExits();
      this.buildObjects();
      this.buildCharacters();
      // v0.9.5 地標提示：一開始就站在地標範圍裡（例如存檔在廟前）不跳提示，走出去再走進來才跳
      this.landmarkNow = this.p ? J.MapInfo.landmarkAt(map, this.p.tx, this.p.ty) : null;
      this.buildMonsters();
      this.buildAnimals();
      this.buildSigns();
      this.buildLights();
      this.buildForeground();
      // B4 整合2：隱藏區障礙落在前景格（例：T04 (63,4) 樹冠）時畫在前景大圖之上、剪影之下，不然障礙被樹冠蓋住看不見
      var fgS = this.fgSet || {};
      (this.v06Objs || []).forEach(function (o) { if (o.kind === 'hidden' && fgS[o.data.x + ',' + o.data.y]) o.img.setDepth(50001 + o.data.y); });
      this.refreshHiddenSparks();   // v0.7.17：蓋板的深度剛改過，亮點跟著排
      this.applyMapLight();   // 整合4 D-11：依 maps.js light 套全圖色調
      this.litPrepare();      // v0.7 ND2 燈暗→燈亮：亮版還沒用到時先在背景下載
      if (g.DEBUG && !this.blockoutGfx) this.buildDebugOverlay();   // 白模地圖本身就是碰撞色塊，不再疊一層

      var cam = this.cameras.main;
      // 鏡頭：限制在地圖範圍內（地圖至少和畫面一樣大，邊界不會露出黑邊）；大地圖跟得柔和一點，主角在中間一小塊範圍內走動時鏡頭不動
      cam.setBounds(0, 0, this.size.w * T, this.size.h * T);
      cam.setZoom(1); this.pushCamOn = false; this.liftCamOn = false; this.liftBody(false); this.sideCamOn = false;   // v0.7.0 推物謎題拉遠（pushCamera）換地圖時回到 1 倍
      var lerp = this.bigMap ? 0.12 : 0.2;
      cam.startFollow(this.player, true, lerp, lerp);
      if (this.bigMap) cam.setDeadzone(T * 2, T * 1.5);
      cam.setRoundPixels(true);
      cam.fadeIn(250, 0, 0, 0);
      // BQ2 v0.6 UI 修正（D-20）：直放手機用直式畫布、鏡頭避開虛擬搖桿；HUD、搖桿出現或視窗改變時重算
      this.fitKey = '';
      this.fitView();
      this.time.addEvent({ delay: 400, loop: true, callback: function () { self.fitView(); } });
      var onWinResize = function () {
        if (!self.sys || !self.sys.isActive()) return;
        if (self.fullHudCard) self.hudSeeThrough(true);   // 尺寸改變時重新量完整狀態卡
        self.fitView(true);
      };
      window.addEventListener('resize', onWinResize);
      this.events.once('shutdown', function () { window.removeEventListener('resize', onWinResize); });

      this.input.on('pointerdown', function (p) { self.onPointer(p); });
      this.time.addEvent({ delay: 500, loop: true, callback: function () { self.animTick = !self.animTick; self.anims_.forEach(function (a) { a.img.setFrame(self.animTick ? a.b : a.a); }); } });
      // scene.restart() 不會清掉 this.events 上的監聽器（Phaser 只清 transition 事件），
      // 所以場景停止時要自己移除，否則每換一次地圖 onWake 就多跑一次（資安審查 F-03）
      var onWake = function (sys, data) { self.fitView(true); self.onWake(data || {}); };
      this.events.on('wake', onWake);
      // 5-3 D-06：戰鬥（場景睡著）、換圖時面板回到不透明
      var clearSee = function () { self.hudSeeThrough(true); };
      this.events.on('sleep', clearSee);
      this.events.once('shutdown', function () { self.events.off('sleep', clearSee); clearSee(); });
      this.events.once('shutdown', function () { self.events.off('wake', onWake); J.HUD.prompt(null); });
      g.onMapReady(this);
    }

    // ---------------------------------------------------------------- 圖塊
    frameOf(name) { return this.frames[name] === undefined ? 0 : this.frames[name]; }

    defAt(x, y) {
      var ch = J.World.charAt(this.map, x, y);
      var d = this.tileset[ch];
      if (!d) {
        if (!this.warned) { this.warned = {}; }
        if (!this.warned[ch]) { this.warned[ch] = 1; console.warn('[地圖] ' + this.mapId + ' 圖例沒有字元「' + ch + '」，當成地面'); }
        d = this.tileset['.'] || { tile: 'grass', walk: true };
      }
      return d;
    }

    isWater(x, y) { var d = this.defAt(x, y); return !!d.water; }

    /** 覆蓋層的排序深度：往下找到第一個可以走的格子，那一列的上緣 */
    overlayDepth(x, y) {
      var yy = y;
      while (yy + 1 < this.size.h && !this.defAt(x, yy + 1).walk) yy++;
      return (yy + 1) * T - 0.5;
    }

    buildTiles() {
      var self = this, w = this.size.w, h = this.size.h, first = this.children.list.length;
      var EDGE_GROUND = { path: 1, sand: 1, mud: 1 }, GRASS = { grass: 1, flowers: 1 };
      for (var y = 0; y < h; y++) {
        for (var x = 0; x < w; x++) {
          var d = this.defAt(x, y);
          var name = d.tile;
          if (d.near) {
            var nearCh = [[0, -1], [0, 1], [-1, 0], [1, 0]].map(function (o) { return J.World.charAt(self.map, x + o[0], y + o[1]); });
            Object.keys(d.near).forEach(function (c) { if (nearCh.indexOf(c) >= 0) name = d.near[c]; });
          }
          if (d.house) {
            var below = J.World.charAt(this.map, x, y + 1);
            var belowDef = this.tileset[below];
            var bottom = !(belowDef && belowDef.house);
            var nearDoor = J.World.charAt(this.map, x - 1, y) === 'D' || J.World.charAt(this.map, x + 1, y) === 'D';
            if (bottom && x % 2 === 1 && !nearDoor) name = 'window';
          }
          var depth = d.overlay ? this.overlayDepth(x, y) : 0;
          var img = this.add.image(x * T, y * T, this.tex, this.frameOf(name)).setOrigin(0, 0).setScale(S).setDepth(depth);
          if (d.anim) this.anims_.push({ img: img, a: this.frameOf(name), b: this.frameOf(name.replace(/_a$/, '_b')) });
          if (d.top && y > 0) {
            this.add.image(x * T, (y - 1) * T, this.tex, this.frameOf(d.top)).setOrigin(0, 0).setScale(S).setDepth((y + 1) * T - 0.5);
          }
          // 水岸線
          if (d.water) {
            [['n', 0, -1], ['s', 0, 1], ['w', -1, 0], ['e', 1, 0]].forEach(function (s) {
              var nx = x + s[1], ny = y + s[2];
              if (nx < 0 || ny < 0 || nx >= w || ny >= h) return;
              var nd = self.defAt(nx, ny);
              if (!nd.water && nd.tile !== 'bridge' && nd.tile !== 'stack') self.add.image(x * T, y * T, self.tex, self.frameOf('shore_' + s[0])).setOrigin(0, 0).setScale(S).setDepth(0.2);
            });
          }
          // 草地長進路面的邊緣
          if (EDGE_GROUND[name]) {
            [['n', 0, -1], ['s', 0, 1], ['w', -1, 0], ['e', 1, 0]].forEach(function (s) {
              var nx = x + s[1], ny = y + s[2];
              if (nx < 0 || ny < 0 || nx >= w || ny >= h) return;
              if (GRASS[self.defAt(nx, ny).tile]) self.add.image(x * T, y * T, self.tex, self.frameOf('edge_' + s[0])).setOrigin(0, 0).setScale(S).setDepth(0.1);
            });
          }
        }
      }
      if (this.bigMap) this.organizeTiles(first);
    }

    /**
     * v0.7 白模模式（第 2 章色塊可玩版；maps.js 寫 blockout:true、又沒有背景圖時）：用碰撞格直接畫色塊當背景，不用任何圖檔。
     * 可走＝淺色、不可走＝深色（依字元分幾種深色，看得出樹、牆、水）、出口＝黃色、安全區（safe）＝淺藍；每格 48px，細格線。
     * 同一列相鄰同色的格子合成一個長方形（大地圖 72×48 也只有幾百個指令）。顏色在檔頭 BLOCKOUT_COLORS
     */
    buildBlockout() {
      var w = this.size.w, h = this.size.h, map = this.map, self = this;
      var rebuilt = !!this.blockoutGfx;
      if (rebuilt) this.blockoutGfx.destroy();   // 隱藏區打開、出口解鎖後重畫（refreshV06 → blockoutRefresh）
      var g = this.add.graphics().setDepth(0);
      var safe = {};
      (map.safe || []).forEach(function (s) { safe[s.x + ',' + s.y] = true; });
      // v0.8 隱形牆：還沒發現的隱藏格其實擋路 → 畫成牆色；上鎖的出口 → 橘紅＋深色框＋鎖頭（條件滿足後變回黃色）
      var st = G().state;
      var hiddenShut = (J.Puzzle && st) ? J.Puzzle.hiddenBlocked(map, st) : {};
      var locked = [];
      this.blockoutSig = this.blockoutSignature();
      var colorAt = function (x, y) {
        var ex = J.World.exitAt(map, x, y);
        if (ex) return G().exitOpen && !G().exitOpen(ex) ? BLOCKOUT_COLORS.exitLocked : BLOCKOUT_COLORS.exit;
        if (safe[x + ',' + y]) return BLOCKOUT_COLORS.safe;
        if (hiddenShut[x + ',' + y]) return BLOCKOUT_COLORS.block['#'];
        var ch = J.World.charAt(map, x, y);
        if (self.defAt(x, y).walk) return BLOCKOUT_COLORS.walk[ch] || BLOCKOUT_COLORS.walk['.'];
        return BLOCKOUT_COLORS.block[ch] || BLOCKOUT_COLORS.block['#'];
      };
      for (var y = 0; y < h; y++) {
        var x0 = 0, c0 = colorAt(0, y);
        for (var x = 1; x <= w; x++) {
          var c = x < w ? colorAt(x, y) : -1;
          if (c === c0) continue;
          g.fillStyle(c0, 1);
          g.fillRect(x0 * T, y * T, (x - x0) * T, T);
          x0 = x; c0 = c;
        }
      }
      g.lineStyle(1, 0x000000, 0.12);
      for (var gx = 0; gx <= w; gx++) g.lineBetween(gx * T, 0, gx * T, h * T);
      for (var gy = 0; gy <= h; gy++) g.lineBetween(0, gy * T, w * T, gy * T);
      (map.exits || []).forEach(function (ex) {
        if (!(G().exitOpen && !G().exitOpen(ex))) return;
        locked.push(ex.x + ',' + ex.y);
        var px = ex.x * T, py = ex.y * T, k = BLOCKOUT_COLORS.lockMark;
        g.lineStyle(4, k, 1).strokeRect(px + 2, py + 2, T - 4, T - 4);   // 深色框
        g.lineStyle(4, k, 1).strokeCircle(px + T / 2, py + 19, 7);       // 鎖頭：上面的環
        g.fillStyle(k, 1).fillRect(px + 14, py + 20, 20, 16);            // 鎖身
        g.fillStyle(BLOCKOUT_COLORS.exitLocked, 1).fillRect(px + 22, py + 25, 4, 6);   // 鑰匙孔
      });
      this.blockoutGfx = g;
      this.blockoutLocked = locked;   // 測試用：哪些出口格畫成上鎖
      var tag = G().DEBUG && document.getElementById('debug-tag');   // ?debug=1 的說明條：換成白模的圖例（不然會留著上一張地圖的字）
      if (tag) tag.textContent = this.mapId + '（第 2 章白模：淺色＝可走、深色＝擋、黃＝出口、橘紅加鎖＝鎖著的出口、淺藍＝安全區）';
      if (!rebuilt) G().blockoutLog = (G().blockoutLog || []).concat([this.mapId]);   // 測試用：哪些地圖用白模畫
    }

    /** 白模重畫的依據：還沒打開的隱藏格＋上鎖的出口。變了才重畫 */
    blockoutSignature() {
      var map = this.map, st = G().state;
      var hb = (J.Puzzle && st) ? Object.keys(J.Puzzle.hiddenBlocked(map, st)).sort().join(';') : '';
      var lk = (map.exits || []).filter(function (ex) { return G().exitOpen && !G().exitOpen(ex); }).map(function (ex) { return ex.x + ',' + ex.y; }).join(';');
      return hb + '|' + lk;
    }
    blockoutRefresh() {
      if (this.blockoutGfx && this.blockoutSignature() !== this.blockoutSig) this.buildBlockout();
    }

    /**
     * 大地圖的備援圖塊（幾千張）：地面放進一個圖層（不參與角色的深度排序），
     * 全部圖塊依 BUCKET×BUCKET 格分區，鏡頭附近以外的區塊隱藏（cull）
     */
    organizeTiles(first) {
      var self = this, list = this.children.list.slice(first), B = BUCKET * T;
      this.groundLayer = this.add.layer().setDepth(0);
      this.buckets = {};
      list.forEach(function (o) {
        var k = Math.floor(o.x / B) + ',' + Math.floor(o.y / B);
        (self.buckets[k] || (self.buckets[k] = [])).push(o);
        if (o.depth < 1) { o.__ground = true; self.groundLayer.add(o); }
      });
      this.bucketKey = null;
      // 鏡頭外被拿出畫面清單的圖塊，換地圖時不會被 Phaser 自動清掉，要自己清
      var buckets = this.buckets;
      this.events.once('shutdown', function () {
        Object.keys(buckets).forEach(function (k) { buckets[k].forEach(function (o) { if (!o.displayList && o.scene) o.destroy(); }); });
      });
    }

    /** v0.7 燈暗→燈亮：亮版（bg_<地圖>_lit／fg_<地圖>_lit）還沒用到 → 進圖後在背景下載，下載好時條件已成立就馬上淡入 */
    litPrepare() {
      var L = this.lit, self = this;
      if (!L || L.on || !this.hasBg) return;
      var files = [L.bg, L.fg].filter(function (f) { return f && !self.textures.exists('map:' + f); });
      if (!files.length) return;
      files.forEach(function (f) { J.Assets.queueMapImage(self, f); });
      this.load.once('complete', function () { if (self.sys && self.sys.isActive()) self.checkLit(); });
      this.load.start();
    }

    /** v0.7 燈暗→燈亮：條件成立、亮版貼圖已載好 → 亮版疊在暗版正上方 0.6 秒淡入，淡完拿掉暗版。成立時回傳 true */
    checkLit() {
      var L = this.lit, g = G(), self = this;
      if (!L || L.on || !this.hasBg || !J.Cond || !J.Cond.test(g.state, this.map.lit_when, g.data.quests)) return false;
      if ((L.bg && !this.textures.exists('map:' + L.bg)) || (L.fg && !this.textures.exists('map:' + L.fg))) return false;   // 還在下載：下載完會再叫一次
      L.on = true;
      (this.v06Objs || []).forEach(function (o) { if (o.kind === 'hidden' && o.coverIdx !== undefined) self.refreshCover(o); });   // v0.7.2 暗門蓋板換亮版那組
      var W = this.size.w * T, H = this.size.h * T;
      var swap = function (oldChunks, file, depth) {
        if (!file || !oldChunks) return oldChunks;
        var fresh = self.addBigImage('map:' + file, depth + 0.5, W, H);
        fresh.forEach(function (c) { c.img.setAlpha(0); });
        self.tweens.add({ targets: fresh.map(function (c) { return c.img; }), alpha: 1, duration: 600, ease: 'Sine.inOut', onComplete: function () {
          oldChunks.forEach(function (c) { if (c.img) c.img.destroy(); });
          fresh.forEach(function (c) { c.img.setDepth(depth); });
        } });
        return fresh;
      };
      this.bgChunks = swap(this.bgChunks, L.bg, 0);
      this.fgChunks = swap(this.fgChunks, L.fg, 50000);
      if (L.bg) this.bgFile = L.bg;
      if (L.fg) this.fgFile = L.fg;
      g.litLog = (g.litLog || []).concat([this.mapId]);   // 測試用
      return true;
    }

    /** 整張背景圖（GPT 繪製）；尺寸應為 欄數×32 × 列數×32，不合時拉伸並提醒 */
    buildBackground() {
      var key = 'map:' + this.bgFile, W = this.size.w * T, H = this.size.h * T;
      var src = this.textures.get(key).getSourceImage();
      if (src.width !== W || src.height !== H) {
        console.warn('[地圖] ' + this.mapId + ' 背景圖是 ' + src.width + '×' + src.height + '，應該是 ' + W + '×' + H + '（欄數×32 × 列數×32），已自動拉伸');
      }
      this.bgChunks = this.addBigImage(key, 0, W, H);
    }

    /** 裝置的最大貼圖尺寸（gl.MAX_TEXTURE_SIZE；網址 ?maxtex=N 可在測試時調小，模擬 iPad／Chromebook） */
    maxTex() {
      var r = this.sys.renderer, m = (r && r.getMaxTextureSize && r.getMaxTextureSize()) || 4096;
      var o = G().MAX_TEX_OVERRIDE;
      return o && o < m ? o : m;
    }

    /**
     * 貼一張「整張地圖大小」的圖（背景或前景）。圖比最大貼圖尺寸大時，切成 2×2 或更多塊（每塊對齊格子）分別貼上。
     * 回傳分塊清單 [{ key, sx, sy, sw, sh, kx, ky }]：sx/sy/sw/sh＝這塊在原圖的範圍，kx/ky＝原圖 1 像素等於世界幾像素
     */
    addBigImage(key, depth, W, H) {
      var src = this.textures.get(key).getSourceImage();
      var iw = src.width, ih = src.height, kx = W / iw, ky = H / ih, max = this.maxTex();
      if (iw <= max && ih <= max) {
        var one = this.add.image(0, 0, key).setOrigin(0, 0).setScale(kx, ky).setDepth(depth);
        return [{ key: key, sx: 0, sy: 0, sw: iw, sh: ih, kx: kx, ky: ky, img: one }];
      }
      var cellW = T / kx, cellH = T / ky;                         // 一格在原圖是幾像素
      var cw = Math.max(1, Math.floor(max / cellW)) * cellW, ch = Math.max(1, Math.floor(max / cellH)) * cellH;
      var nx = Math.ceil(iw / cw), ny = Math.ceil(ih / ch), out = [];
      for (var j = 0; j < ny; j++) {
        for (var i = 0; i < nx; i++) {
          var sx = Math.round(i * cw), sy = Math.round(j * ch);
          var sw = Math.min(Math.round((i + 1) * cw), iw) - sx, sh = Math.min(Math.round((j + 1) * ch), ih) - sy;
          var k = key + '#' + i + ',' + j;
          if (!this.textures.exists(k)) {
            var c = document.createElement('canvas');
            c.width = sw; c.height = sh;
            c.getContext('2d').drawImage(src, sx, sy, sw, sh, 0, 0, sw, sh);
            this.textures.addCanvas(k, c);
          }
          var part = this.add.image(sx * kx, sy * ky, k).setOrigin(0, 0).setScale(kx, ky).setDepth(depth);
          out.push({ key: k, sx: sx, sy: sy, sw: sw, sh: sh, kx: kx, ky: ky, img: part });
        }
      }
      console.info('[地圖] ' + key + ' ' + iw + '×' + ih + ' 超過最大貼圖尺寸 ' + max + '，切成 ' + nx + '×' + ny + ' 塊');
      return out;
    }

    /** 出口的傳送光圈 */
    buildExits() {
      var self = this;
      this.exitRings = [];
      (this.map.exits || []).forEach(function (e) {
        var ro = exitRingOff(self.mapId, e);
        var img = self.add.image(e.x * T + ro[0], e.y * T + ro[1], self.tex, self.frameOf('warp_a')).setOrigin(0, 0).setScale(S).setDepth(0.5).setAlpha(0.9);
        self.anims_.push({ img: img, a: self.frameOf('warp_a'), b: self.frameOf('warp_b') });
        self.exitRings.push({ exit: e, img: img });
      });
      this.refreshExitRings();
    }

    /** v0.7.6 上鎖的出口不畫光圈（例 K01 隧道口上鎖時光圈會疊在鐵柵上）：和擋門圖同一個判斷 G.exitOpen（含測試模式全開），refreshLockArts 每次都會呼叫 */
    refreshExitRings() {
      var g = G(), gated = this.gatedExits();
      (this.exitRings || []).forEach(function (r) { r.img.setVisible((!g.exitOpen || !!g.exitOpen(r.exit)) && !gated[r.exit.x + ',' + r.exit.y]); });
    }

    /** v0.7.9 出口自己沒有條件、但被關著的柵門擋在門後（例 T06 坑道口）也算上鎖；柵門開關由 refreshGates 更新 gt.closed，再走到 refreshExitRings */
    gatedExits() {
      var self = this, closed = {}, any = false, sets = (G().data || {}).tilesets;
      (this.gates || []).forEach(function (gt) { if (gt.closed && !gt.data.solid_open) { closed[gt.data.x + ',' + gt.data.y] = any = true; } });
      if (!any || !sets || !J.Puzzle || !J.World) return {};
      var at = this.p ? { x: this.p.tx, y: this.p.ty } : { x: this.startX, y: this.startY };
      return J.Puzzle.gatedExits(this.map.exits, closed, function (x, y) { return J.World.isWalkable(sets, self.map, x, y); }, at);
    }

    /** ?debug=1：碰撞格子疊圖＋滑鼠所在格的座標與字元 */
    buildDebugOverlay() {
      var self = this, g = this.add.graphics().setDepth(60000);
      for (var y = 0; y < this.size.h; y++) {
        for (var x = 0; x < this.size.w; x++) {
          var isExit = !!J.World.exitAt(this.map, x, y), walk = this.walkable(x, y);
          g.fillStyle(isExit ? 0x3f88ff : (walk ? 0x3fd060 : 0xff3030), isExit ? 0.45 : (walk ? 0.16 : 0.38));
          g.fillRect(x * T, y * T, T, T);
          var ch = J.World.charAt(this.map, x, y);
          if (ch !== '.') this.add.text(x * T + 2, y * T + 1, ch, { fontFamily: 'monospace', fontSize: '12px', color: '#ffffff', stroke: '#000000', strokeThickness: 3 }).setDepth(60001);
        }
      }
      g.lineStyle(1, 0xffffff, 0.35);
      for (var gx = 0; gx <= this.size.w; gx++) g.lineBetween(gx * T, 0, gx * T, this.size.h * T);
      for (var gy = 0; gy <= this.size.h; gy++) g.lineBetween(0, gy * T, this.size.w * T, gy * T);
      g.lineStyle(2, 0xffd34d, 1);
      this.npcList().forEach(function (n) { g.strokeRect(n.x * T + 1, n.y * T + 1, T - 2, T - 2); });
      (this.map.chests || []).forEach(function (c) { g.strokeRect(c.x * T + 1, c.y * T + 1, T - 2, T - 2); });
      var tag = document.getElementById('debug-tag');
      if (!tag) { tag = document.createElement('div'); tag.id = 'debug-tag'; tag.className = 'win debug-tag'; document.getElementById('ui').appendChild(tag); }
      tag.textContent = this.mapId + '（開發者模式：綠＝可走、紅＝擋、藍＝出口、黃框＝NPC／寶箱）';
      this.input.on('pointermove', function (p) {
        var x = Math.floor(p.worldX / T), y = Math.floor(p.worldY / T);
        tag.textContent = self.mapId + '　x=' + x + ' y=' + y + '　字元「' + J.World.charAt(self.map, x, y) + '」' + (self.walkable(x, y) ? '可走' : '擋');
      });
    }

    /** 圖塊圖沒載入成功時（例如 file:// 沒有打包）畫最簡單的色塊，不讓遊戲當掉 */
    makeFallbackTiles() {
      var names = window.TILE_FRAMES ? window.TILE_FRAMES.names : ['grass'];
      var c = document.createElement('canvas'); c.width = names.length * T; c.height = T;
      var g = c.getContext('2d');
      names.forEach(function (n, i) {
        g.fillStyle = /water|swamp|shore/.test(n) ? '#3f88d8' : /wall|rock|roof|stack|cliff/.test(n) ? '#8a7c68' : /path|sand|bridge|floor|stairs/.test(n) ? '#d8c08a' : /tree|bush/.test(n) ? '#2f7a32' : /edge|warp|top|chest|lamp/.test(n) ? 'rgba(0,0,0,0)' : '#7cc45a';
        g.fillRect(i * T, 0, T, T);
      });
      var tex = this.textures.addCanvas(this.tex, c);
      for (var i = 0; i < names.length; i++) tex.add(i, 0, i * T, 0, T, T);
    }

    makeUiTextures() {
      var self = this;
      function bubble(key, bg, ch) {
        if (self.textures.exists(key)) return;
        var c = document.createElement('canvas'); c.width = 11; c.height = 13;
        var g = c.getContext('2d');
        g.fillStyle = '#2a1e22'; g.fillRect(1, 0, 9, 10); g.fillRect(0, 1, 11, 8); g.fillRect(4, 10, 3, 2); g.fillRect(5, 12, 1, 1);
        g.fillStyle = bg; g.fillRect(1, 1, 9, 8); g.fillRect(5, 9, 1, 2);
        g.fillStyle = '#2a1e22';
        if (ch === '!') { g.fillRect(5, 2, 1, 4); g.fillRect(5, 7, 1, 1); }
        else { g.fillRect(4, 2, 3, 1); g.fillRect(7, 3, 1, 1); g.fillRect(5, 4, 2, 1); g.fillRect(5, 5, 1, 1); g.fillRect(5, 7, 1, 1); }
        self.textures.addCanvas(key, c);
      }
      bubble('ui:bang', '#ffd34d', '!');
      if (!this.textures.exists('ui:station')) {   // 車站站牌（沒有美術圖時用）
        var sc = document.createElement('canvas'); sc.width = 20; sc.height = 40;
        var sg = sc.getContext('2d');
        sg.fillStyle = '#2a1e22'; sg.fillRect(8, 12, 4, 28); sg.fillRect(0, 0, 20, 16);
        sg.fillStyle = '#3f88d8'; sg.fillRect(1, 1, 18, 14);
        sg.fillStyle = '#ffffff'; sg.fillRect(4, 4, 12, 3); sg.fillRect(4, 9, 8, 3);
        sg.fillStyle = '#9a9aa2'; sg.fillRect(9, 16, 2, 24);
        this.textures.addCanvas('ui:station', sc);
      }
      // 地圖背景 v1（GPT 高解析背景）：柵門、告示牌改用程式畫的 48px 圖，不再把 16px 備援圖塊放大 3 倍貼在高解析背景上
      if (!this.textures.exists('ui:gate48')) {   // 關著的木柵門（顏色對齊背景的木欄杆）
        var gc = document.createElement('canvas'); gc.width = 48; gc.height = 48;
        var gg = gc.getContext('2d');
        gg.fillStyle = 'rgba(0,0,0,0.22)'; gg.fillRect(4, 40, 44, 5);                       // 影子
        gg.fillStyle = '#3e2412'; gg.fillRect(2, 8, 8, 36); gg.fillRect(38, 8, 8, 36);       // 門柱外框
        gg.fillStyle = '#7a4a24'; gg.fillRect(3, 9, 6, 34); gg.fillRect(39, 9, 6, 34);
        gg.fillStyle = '#c98a4e'; gg.fillRect(3, 9, 6, 3); gg.fillRect(39, 9, 6, 3);         // 柱頭亮面
        gg.fillStyle = '#3e2412'; gg.fillRect(9, 15, 30, 8); gg.fillRect(9, 29, 30, 8);      // 橫木
        gg.fillStyle = '#9a5f30'; gg.fillRect(9, 16, 30, 6); gg.fillRect(9, 30, 30, 6);
        gg.fillStyle = '#c98a4e'; gg.fillRect(9, 16, 30, 2); gg.fillRect(9, 30, 30, 2);
        gg.strokeStyle = '#3e2412'; gg.lineWidth = 3; gg.beginPath(); gg.moveTo(11, 35); gg.lineTo(37, 17); gg.stroke();   // 斜撐
        gg.strokeStyle = '#9a5f30'; gg.lineWidth = 1.5; gg.beginPath(); gg.moveTo(11, 35); gg.lineTo(37, 17); gg.stroke();
        this.textures.addCanvas('ui:gate48', gc);
      }
      if (!this.textures.exists('ui:note48')) {   // 木製告示牌（牌面留白，文字由對話框顯示）
        var nc = document.createElement('canvas'); nc.width = 48; nc.height = 56;
        var ng = nc.getContext('2d');
        ng.fillStyle = 'rgba(0,0,0,0.22)'; ng.fillRect(8, 50, 36, 5);
        ng.fillStyle = '#3e2412'; ng.fillRect(10, 26, 6, 26); ng.fillRect(32, 26, 6, 26);
        ng.fillStyle = '#7a4a24'; ng.fillRect(11, 27, 4, 24); ng.fillRect(33, 27, 4, 24);
        ng.fillStyle = '#3e2412'; ng.fillRect(2, 4, 44, 28);
        ng.fillStyle = '#9a5f30'; ng.fillRect(4, 6, 40, 24);
        ng.fillStyle = '#f3e6c4'; ng.fillRect(7, 9, 34, 18);
        ng.fillStyle = '#d9c79d'; ng.fillRect(10, 13, 28, 2); ng.fillRect(10, 18, 22, 2); ng.fillRect(10, 23, 25, 2);
        this.textures.addCanvas('ui:note48', nc);
      }
      bubble('ui:ready', '#7be08a', '?');
      if (!this.textures.exists('ui:spark')) {
        var c = document.createElement('canvas'); c.width = 4; c.height = 4;
        var g = c.getContext('2d'); g.fillStyle = '#ffffff'; g.fillRect(1, 0, 2, 4); g.fillRect(0, 1, 4, 2);
        this.textures.addCanvas('ui:spark', c);
      }
    }

    /**
     * BQ2 v0.6 UI 修正（D-20）：畫布大小與鏡頭（只動鏡頭、縮放、畫布尺寸）。
     *  - 直放手機（高＞寬×1.05）：畫布改成「寬 480、高＝可用高度同比例」的直式畫布，貼在 HUD 下面用掉剩下的高度
     *  - 其他：960×540（照舊）
     *  - 有虛擬搖桿時：鏡頭中心往下偏「搖桿高度的一半」、地圖下緣多留一段，主角永遠在搖桿上方
     */
    fitView(force) {
      var C = J.CONFIG, hud = document.getElementById('hud'), portrait = window.innerHeight > window.innerWidth * 1.05;
      var card = hud && !hud.hidden ? hud.querySelector('.hud-card') : null;
      var rc = card ? card.getBoundingClientRect() : null;
      // 狀態卡縮小時維持畫布和鏡頭的位置，避免鏡頭移動又讓人物碰到狀態卡。
      var cardDelta = rc && rc.height > 0 && this.fullHudCard ? this.fullHudCard.height - rc.height : 0;
      var top = 0;
      if (portrait && hud && !hud.hidden) {
        top = Math.round(hud.getBoundingClientRect().bottom + cardDelta);
        if (top > 0) document.documentElement.style.setProperty('--hud-h', top + 'px');
      }
      var v = J.BattleFlow.viewSize(window.innerWidth, window.innerHeight, top, 480, C.VIEW_W, C.VIEW_H);
      // D-22：縮放方式、置中、zoom、遊戲大小一起設（直放 FIT；轉回橫放照 zoomPlan），不會停在直放的畫布大小
      var resized = J.BattleFlow.applyView(this.scale, v, G().zoomPlan ? G().zoomPlan() : null, Phaser);
      var key0 = v.w + 'x' + v.h + '@' + top + ':' + window.innerWidth + 'x' + window.innerHeight + ':' + this.scale.scaleMode + ':' + this.scale.zoom;
      if (resized || force || key0 !== this.fitKeyView) { this.scale.refresh(); J.BattleFlow.applyView(this.scale, v, G().zoomPlan ? G().zoomPlan() : null, Phaser); this.fitKeyView = key0; }
      var cam = this.cameras.main; if (!cam) return;
      if (cam.width !== this.scale.width || cam.height !== this.scale.height) cam.setSize(this.scale.width, this.scale.height);
      var padPx = 0, pad = document.getElementById('pad'), joy = pad && !pad.hidden ? pad.querySelector('.joystick') : null;
      var cv = this.game.canvas.getBoundingClientRect();
      this.padSides = null;
      if (joy && cv.height > 0) {
        var r = joy.getBoundingClientRect(), btn = pad.querySelector('.bbtn'), rbt = btn ? btn.getBoundingClientRect() : null, k = cv.height / this.scale.height;
        // v0.7.15 liftCamera 用：搖桿右緣、B 鍵左緣（畫布像素），主角站在這兩條線中間就不會被按鍵蓋住
        if (r.height > 0) this.padSides = [(r.right - cv.left) / k, rbt && rbt.height > 0 ? (rbt.left - cv.left) / k : this.scale.width];
        if (r.height > 0) padPx = Math.max(0, Math.min(cv.bottom, window.innerHeight) - r.top + 8) / (cv.height / this.scale.height);
      }
      // HUD 疊在畫布上的高度（橫放、電腦：HUD 蓋在畫面上；直放：畫布在 HUD 下面＝0）
      var hudPx = 0;
      if (rc && rc.height > 0 && cv.height > 0) hudPx = Math.max(0, rc.bottom + cardDelta - cv.top) / (cv.height / this.scale.height);
      // 第 4 章節奏地板：手機直式的譜板放在 HUD 下面 → 一起算進上方高度（地圖往下讓，地板不被蓋住）；沒有譜板的地圖不受影響
      var rhud = this.rhythmPzs ? document.getElementById('rhythm-hud') : null;
      if (rhud) this.rhythmHudPlace();
      if (rhud && cv.height > 0) { var rr = rhud.getBoundingClientRect(); if (rr.height > 0) hudPx = Math.max(hudPx, Math.max(0, rr.bottom - cv.top) / (cv.height / this.scale.height)); }
      if (!padPx) hudPx = 0;   // 沒有搖桿（電腦）：照舊鏡頭置中
      // v0.7.2 第 4 章節奏地板（電腦）：站在小咚鏘旁邊時，上方按鈕列會壓到他頭上的名字
      //   → 只在節奏地板的地圖把「按鈕列」的高度算進上方，地圖往下讓（狀態卡、小地圖框不算：讓太多，最下面的踏板會被切掉）
      if (!padPx && this.rhythmPzs && hud && !hud.hidden && cv.height > 0) {
        ['.hud-buttons'].forEach(function (sel) {
          var e = hud.querySelector(sel), rb = e && !e.hidden ? e.getBoundingClientRect() : null;
          if (rb && rb.height > 0) hudPx = Math.max(hudPx, Math.max(0, rb.bottom - cv.top) / (cv.height / this.scale.height));
        }, this);
      }
      var key = key0 + '|' + Math.round(padPx) + '|' + Math.round(hudPx);
      if (!force && key === this.fitKey) return;
      this.fitKey = key;
      this.padPx = padPx;   // 測試用
      if (this.switchObjs) this.refreshSwitches();   // v0.8 畫布大小變了：拉桿頭上的字重算字級
      // 主角放在「HUD 下緣～搖桿上緣」的正中間：鏡頭中心＝主角＋(H/2 − 那段的中點)；地圖上下多留 HUD、搖桿的高度
      var H = this.scale.height, mid = (hudPx + H - padPx) / 2;
      this.viewMid = mid - H / 2; this.hudPxV = hudPx;   // v0.7.0 pushCamera 用
      cam.setBounds(0, -hudPx, this.size.w * T, this.size.h * T + hudPx + padPx);
      var rcam = this.rhythmCam;   // 第 4 章節奏地板示範中：鏡頭對準地板中央（rhythmDemo）
      if (!this.map.statue) cam.setFollowOffset(rcam ? rcam.dx : 0, mid - H / 2 + (rcam ? rcam.dy : 0));
    }

    /** v0.7.17：狀態卡在左、小地圖在右時（電腦、橫放），中間露出來的地方離畫面正中央幾個畫布像素；直放時狀態卡是一整條、旁邊沒有地方可讓＝0（迷宮沒有小地圖也一樣） */
    openShiftX() {
      var cv = this.game && this.game.canvas ? this.game.canvas.getBoundingClientRect() : null, cam = this.cameras.main, W = cam.width;
      if (W < cam.height) return 0;
      var rect = function (sel) { var e = document.querySelector('#hud:not([hidden]) ' + sel), r = e ? e.getBoundingClientRect() : null; return r && r.width > 0 ? r : null; };
      var card = rect('.hud-card'), mini = rect('.minimap');
      if (!cv || !(cv.width > 0) || !card) return 0;
      var k = cv.width / W, left = (card.right - cv.left) / k, right = mini ? (mini.left - cv.left) / k : W;
      return left < right ? Math.max(0, (left + Math.min(W, right)) / 2 - W / 2) : 0;
    }

    /** v0.7.17：鏡頭慢慢移到遠處的景物（notes[].look＝[x, y] 格），放在狀態卡與小地圖中間露出來的地方。回傳「移回主角」的函式；中途換了地圖就不動鏡頭 */
    lookAt(spot) {
      var self = this, cam = this.cameras.main, mapId = this.mapId;
      var move = function (aim, done) {
        var from = { x: cam.scrollX, y: cam.scrollY }, p = { t: 0 };
        if (self.lookTween) self.lookTween.stop();
        self.lookTween = self.tweens.add({ targets: p, t: 1, duration: 600, ease: 'Sine.inOut', onUpdate: function () {
          var a = aim(), y = a.y - (self.viewMid || 0);   // viewMid：手機畫面中間要避開 HUD、搖桿（fitCamera）
          cam.setScroll(from.x + (cam.clampX(a.x - cam.width / 2) - from.x) * p.t, from.y + (cam.clampY(y - cam.height / 2) - from.y) * p.t);
        }, onComplete: function () { self.lookTween = null; if (done) done(); } });
      };
      cam.stopFollow();
      var dx = this.openShiftX();
      move(function () { return { x: spot[0] * T + T / 2 - dx, y: spot[1] * T + T / 2 }; });
      return function () {
        if (self.mapId !== mapId || !self.sys || !self.sys.isActive() || !self.player || !self.player.active) return;
        move(function () { return self.player; }, function () {
          var lerp = self.bigMap ? 0.12 : 0.2;
          cam.startFollow(self.player, true, lerp, lerp); cam.setFollowOffset(0, self.viewMid || 0);
        });
      };
    }

    /** v0.9.3 背景圖讀不到（重試後）：不畫備援方塊，鏡頭前蓋一層深色畫面＋文字，等玩家按「重新整理」 */
    buildMissingCover() {
      var W = C.VIEW_W, H = C.VIEW_H;
      this.cameras.main.setBackgroundColor('#0b1236');
      var cover = this.add.rectangle(-W, -H, W * 4, H * 4, 0x0b1236, 1).setOrigin(0, 0).setScrollFactor(0).setDepth(70000);
      var txt = this.add.text(W / 2, H / 2, '地圖圖片讀不到\n請按「重新整理」', { fontFamily: 'sans-serif', fontSize: '28px', color: '#fffbe8', align: 'center' })
        .setOrigin(0.5).setScrollFactor(0).setDepth(70001);
      this.missingCover = [cover, txt];
      G().bgMissingShown = (G().bgMissingShown || 0) + 1;   // 測試用
    }

    // ---------------------------------------------------------------- 物件
    buildObjects() {
      var self = this, g = G(), st = g.state;
      var stn = this.map.station;
      this.station = stn || null;
      this.stationSign = null;
      // v0.9.5（老闆 2026-10-11 在金包里說「車站也沒有」：背景上的站牌看不出來）：每個車站都畫程式站牌，站牌上方寫站名。
      // （v0.9.3 的 drawSign:false 已經從 maps.js 拿掉；舊資料若還有 drawSign:false 仍照舊不畫）
      if (stn && stn.drawSign !== false) {
        // v0.9.4 B17：美術的新站牌（sprite obj_station，牌面空白），站名由程式寫在站牌上方的小牌子
        var art = this.hasArt('obj_station');
        var key = art ? J.Assets.texKey('obj_station') : 'ui:station';
        this.stationSign = this.add.image(stn.x * T + T / 2, stn.y * T + T, key).setOrigin(0.5, 1).setDepth((stn.y + 1) * T - 1);
        if (stn.name) {
          // v0.9.6（46 號地圖稽核：M04「神木森林站」只顯示「木森林站」，第一個字被白底框切掉）：
          // 不再用 Phaser 的 text（框的寬度和實際畫出來的字寬對不上），改成自己在畫布上量字寬、畫白底框和字，框一定比字寬
          var lab = this.stationLabelTexture(stn.name);
          this.stationLabel = this.add.image(stn.x * T + T / 2, stn.y * T + T - this.stationSign.displayHeight - 2, lab.key)
            .setOrigin(0.5, 1).setScale(1 / lab.res).setDepth(LABEL_DEPTH);
          // ↑ 真正切字的原因：M04 站名的左半邊壓到上層格（'U'，從背景切出來畫在角色上方，深度 40000），被背景蓋住。
          //   站名是要給人看的字，一律畫在上層格之上（LABEL_DEPTH）
          this.stationLabelInfo = { text: stn.name, textW: lab.textW, boxW: lab.boxW, displayW: this.stationLabel.displayWidth, depth: LABEL_DEPTH, fgDepth: FG_CELL_DEPTH };   // 測試用
        }
      }
      // v0.9.4 B17（老闆 D17「每個車站都可以有」）：背景沒有畫站房的車站旁放候車亭（maps.js station.shelter = 左上角格子，3×3 格；只擋最下面一排）
      this.stationShelter = null;
      if (stn && stn.shelter && this.hasArt('obj_bus_shelter')) {
        var sh = stn.shelter;
        this.stationShelter = this.add.image((sh.x + 1.5) * T, (sh.y + 3) * T, J.Assets.texKey('obj_bus_shelter')).setOrigin(0.5, 1).setDepth((sh.y + 3) * T - 1);
      }
      // v0.9.5（老闆：金包里慈護宮要看得到）：地標的匾額（maps.js landmarks[].plaque，程式畫的紅底金字，掛在廟門楣）
      // 位置＝美術在背景上留的空白匾額（M01 門楣、MT1 正殿後牆）；字（老闆 2026-10-11 指定「慈護宮」三個字）＝plaque.text
      this.plaques = [];
      J.MapInfo.plaqueSpots(this.map).forEach(function (pq) {
        var tex = pq.style === 'stone' ? self.stonePlaqueTexture(pq.text, pq.w * T, pq.h * T, pq.rtl) : self.plaqueTexture(pq.text, pq.w * T, pq.h * T);
        // v0.7.4：layer 'fg' 的門額刻在前景圖（50000）的石框裡 → 畫在前景圖之上、剪影（60000）之下：人走到城門後面時照樣被城門擋住、剪影照常
        var depth = pq.layer === 'fg' ? FG_IMG_DEPTH + 1 : Math.ceil(pq.y + 0.5) * T + 2;
        var img = self.add.image(pq.x * T, pq.y * T, tex).setOrigin(0.5).setDepth(depth);
        self.plaques.push({ spot: pq, img: img });
      });
      this.refreshPlaques();
      // v0.9.5 媽祖神像（MT1；在拜墊那一列面對供桌或神像按 A＝轉職）。
      // 地圖組：神座 2 格寬（statue.x 和 x+1），中心在兩格交界（MT1：像素 x=384）、神像腳底對齊 statue.y 的下緣（像素 y=192）
      // 美術圖 obj_mazu_statue（64×96）照原尺寸畫；還沒有圖時暫代圖縮成約 2.2 格高
      this.statueImg = null;
      if (this.map.statue) {
        var skey = this.map.statue.sprite || J.MapInfo.STATUE_SPRITE, sk = J.Assets.texKey(skey);
        if (this.textures.exists(sk)) {
          var si = this.add.image((this.map.statue.x + 1) * T, (this.map.statue.y + 1) * T, sk).setOrigin(0.5, 1);
          if (!this.hasArt(skey) && si.height > 0) si.setScale((T * 2.2) / si.height);
          si.setDepth((this.map.statue.y + 1) * T);
          this.statueImg = si;
        }
      }
      this.chestArt = this.hasArt('chest_closed') && this.hasArt('chest_open');
      (this.map.chests || []).forEach(function (c) {
        var open = !!st.chests[c.id];
        var img, ck = self.chestKey(c, open);
        if (ck) {
          img = self.add.image(c.x * T + T / 2, c.y * T + T, J.Assets.texKey(ck)).setOrigin(0.5, 1).setDepth((c.y + 1) * T);   // 48×48 剛好一格，不縮放
        } else if (self.chestArt) {
          img = self.add.image(c.x * T + T / 2, c.y * T + T, J.Assets.texKey(open ? 'chest_open' : 'chest_closed')).setOrigin(0.5, 1);
          img.setScale((T * 1.05) / img.height).setDepth((c.y + 1) * T);
        } else img = self.add.image(c.x * T, c.y * T + T, self.tex, self.frameOf(open ? 'chest_open' : 'chest_closed')).setOrigin(0, 1).setScale(S).setDepth((c.y + 1) * T);
        self.chests.push({ data: c, img: img });
      });
      (this.map.lamps || []).forEach(function (l) {
        var lit = !!st.lamps[l.subject];
        var img = self.add.image(l.x * T + T / 2, l.y * T + T, self.tex, self.frameOf(lit ? 'lamp_on' : 'lamp_off')).setOrigin(0.5, 1).setScale(S, S * 1.6).setDepth((l.y + 1) * T);
        self.lamps.push({ data: l, img: img });
      });
      // 勇者大冒險II 第三批：告示牌（知識卡，擋路，按 A 播台詞）、柵門（委託完成前擋路；備援圖塊畫柵欄，打開後拿掉）
      // 有 GPT 高解析背景時用程式畫的 48px 柵門、告示牌（ui:gate48、ui:note48）；備援圖塊模式維持原本的圖塊
      var hd = this.hasBg && this.textures.exists('ui:gate48');
      var mechAt = J.MapInfo.mechCells(this.map);   // 第 2 章礦坑：告示和拉桿／轉轍拉桿畫在同一格時，小看板不畫（調查與提示照舊）
      (this.map.notes || []).forEach(function (n) {
        // v0.7.10：notes[].art＝畫這張圖、不畫木牌；art_off＝[dx,dy]，底邊中央對齊格子再加偏移。撿走後在 refreshMarkers 收掉
        var own = n.art && self.hasArt(n.art), off = n.art_off || [0, 0];
        var img = own ? self.add.image(n.x * T + T / 2 + off[0], n.y * T + T + off[1], J.Assets.texKey(n.art)).setOrigin(0.5, 1).setDepth((n.y + 1) * T + off[1] - 1)
          : hd ? self.add.image(n.x * T + T / 2, n.y * T + T, 'ui:note48').setOrigin(0.5, 1).setDepth((n.y + 1) * T)
          : self.add.image(n.x * T, n.y * T + T, self.tex, self.frameOf('banner')).setOrigin(0, 1).setScale(S).setDepth((n.y + 1) * T);
        if (J.MapInfo.noteSignHidden(mechAt, n, hd)) img.setVisible(false);   // v0.7.3：同格有拉桿，或 sign:false 的地上東西（有正式背景時）
        if (own) img.setVisible(!n.flag_when);   // 有條件的圖等同一幀的 refreshMarkers 判斷
        self.notes.push({ data: n, img: img, own: own, spark: hd && n.sparkle ? self.addSparkle(n) : null });
      });
      (this.map.gates || []).forEach(function (gt) {
        var gk = self.gateKey(gt, true);
        var ady = gt.art_dy || 0;   // v0.7.10 gates[].art_dy：指定的門圖往下移幾 px（KD1 密碼門嵌進岩壁缺口）；碰撞格不動
        var img = gk ? self.add.image(gt.x * T + T / 2, gt.y * T + T + ady, J.Assets.texKey(gk)).setOrigin(0.5, 1).setDepth((gt.y + 1) * T + ady - 1) : hd ? self.add.image(gt.x * T, gt.y * T + T, 'ui:gate48').setOrigin(0, 1).setDepth((gt.y + 1) * T - 1)
          : self.add.image(gt.x * T, gt.y * T + T, self.tex, self.frameOf('fence')).setOrigin(0, 1).setScale(S).setDepth((gt.y + 1) * T - 1);
        self.gates.push({ data: gt, img: img, closed: true });
      });
      // v0.7.2 上鎖出口的擋門圖（例 N04 礦坑口）：左上角貼背景像素 (px,py)；深度＝圖的底邊（主角站在門前時畫在主角後面）；開關在 refreshGates
      this.buildLockArts();
      this.refreshGates();
      if (J.Puzzle) this.buildV06();
      if (this.pushes) this.buildPush();
      if (J.Puzzle && this.map.switches && this.map.switches.length) this.buildSwitches();   // v0.7 第 2 章多段拉桿（沒有 switches 的地圖不跑）
    }

    buildLockArts() {
      var self = this;
      this.lockArts = [];
      this.buildProps();
      this.buildPuzzleArts();
      // v0.7.4：open_art＝出口打開後才顯示的補片（例 K01 隧道口：背景畫的是關著的鐵柵，打開後疊拱內暗洞）；深度＝圖的上緣（洞在牆上，主角走在前面）
      // 同一張圖、同一位置只建一次（兩格寬的出口兩格都寫了同一張）
      var seenArt = {};
      if (this.hasBg) (this.map.exits || []).forEach(function (ex) {
        [['locked_art', false], ['open_art', true]].forEach(function (pair) {
          var la = ex[pair[0]];
          if (!la || !self.hasArt(la.sprite) || !self.map.kind) return;
          var sk = la.sprite + '@' + la.px + ',' + la.py;
          if (seenArt[sk]) return;
          seenArt[sk] = true;
          var img = self.add.image(la.px, la.py, J.Assets.texKey(la.sprite)).setOrigin(0, 0);
          img.setDepth(pair[1] ? la.py : la.py + img.height);
          self.lockArts.push({ exit: ex, img: img, whenOpen: pair[1] });
        });
      });
      // v0.7.4 第 4 批：隱藏區的 open_art（例 KD2 暗門：背景畫的是牆，打開後疊通道地面），同一套：打開後才顯示、深度＝圖的上緣（在蓋板下面）
      if (this.hasBg && this.map.kind) (this.map.hidden || []).forEach(function (hd) {
        var la = hd.open_art;
        if (!la || !self.hasArt(la.sprite)) return;
        var img = self.add.image(la.px, la.py, J.Assets.texKey(la.sprite)).setOrigin(0, 0).setDepth(la.py);
        self.lockArts.push({ hidden: hd, img: img, whenOpen: true });
      });
      // v0.7.16：事件光圈的 locked_art（TD2 時光門：背景畫的是亮著的門，六盞燈沒全亮時疊上關著的門）；和光圈同一個條件 passageOpen
      if (this.hasBg && this.map.kind) (this.map.events || []).forEach(function (ev) {
        var la = ev.locked_art;
        if (!la || !self.hasArt(la.sprite)) return;
        var img = self.add.image(la.px, la.py, J.Assets.texKey(la.sprite)).setOrigin(0, 0);
        img.setDepth(la.py + img.height);
        self.lockArts.push({ event: ev, img: img, whenOpen: false });
      });
    }

    /**
     * v0.7.13 看條件顯示的擺設 map.props[]：{x, y, art, when, off:[dx,dy], ms, add, dz}
     * art＝圖鍵，寫成陣列就每 ms 毫秒輪播；底邊中央對齊格子底邊中央再加 off；when＝Cond 條件，沒寫＝一直在；
     * see＝狀態卡、小地圖蓋到它時變半透明（hudSeeThrough，接駁車）；add＝疊亮（光束）；dz＝深度微調（預設 -2：同一格的人和物件都畫在它前面）；
     * block＝[[x0,y0,x1,y1],…] 顯示時才擋路的格子（syncPropBlocks；讀檔站在上面由 MapInfo.propCells＋relocateBlocked 移開）。沒寫 block 就只是圖，不擋路
     */
    buildProps() {
      var self = this;
      this.props = [];
      if (!this.map.kind) return;
      (this.map.props || []).forEach(function (pr) {
        var keys = [].concat(pr.art), off = pr.off || [0, 0];
        if (!keys.every(function (k) { return self.hasArt(k); })) return;
        var img = self.add.image(pr.x * T + T / 2 + off[0], pr.y * T + T + off[1], J.Assets.texKey(keys[0])).setOrigin(0.5, 1).setDepth((pr.y + 1) * T + (pr.dz === undefined ? -2 : pr.dz)).setVisible(false);
        if (pr.add) img.setBlendMode(Phaser.BlendModes.ADD);
        if (keys.length > 1) {
          var f = 0;
          self.time.addEvent({ delay: pr.ms || 250, loop: true, callback: function () { f = (f + 1) % keys.length; if (img.active && img.visible) img.setTexture(J.Assets.texKey(keys[f])); } });
        }
        self.props.push({ data: pr, img: img });
      });
    }

    /**
     * v0.7.17 擺設的擋路格 props[].block：看得到才擋，收掉就放開。只動自己加的格子，NPC、告示、寶箱本來就擋的不碰；
     * 圖沒載到＝畫面上沒有東西，也不擋（免得變成隱形牆）。
     */
    syncPropBlocks() {
      if (!J.MapInfo || !(this.map.props || []).some(function (p) { return p.block; })) return;
      var g = G(), self = this, mine = this.propBlocked || {}, want = {};
      if (this.map.kind) want = J.MapInfo.propCells(this.map, function (pr) {
        return [].concat(pr.art).every(function (k) { return self.hasArt(k); }) && (!pr.when || !!(J.Puzzle && J.Puzzle.cond(g.state, g.data.quests, pr.when)));
      });
      Object.keys(mine).forEach(function (k) { if (!want[k]) { delete self.blocked[k]; delete mine[k]; } });
      Object.keys(want).forEach(function (k) { if (!self.blocked[k]) { self.blocked[k] = true; mine[k] = true; } });
      this.propBlocked = mine;
    }

    /** v0.7.13 機關自己的地圖圖 puzzles[].map_art[]：{art, x, y, off, dz, lamp}；擺法和 props 一樣；有 lamp＝那盞燈亮了、整個機關還沒解開才顯示（解開後換成開門的圖） */
    buildPuzzleArts() {
      var self = this;
      this.puzzleArts = [];
      if (!this.map.kind) return;
      (this.map.puzzles || []).forEach(function (pz) {
        (pz.map_art || []).forEach(function (a) {
          if (!self.hasArt(a.art)) return;
          var off = a.off || [0, 0];
          var img = self.add.image(a.x * T + T / 2 + off[0], a.y * T + T + off[1], J.Assets.texKey(a.art)).setOrigin(0.5, 1).setDepth((a.y + 1) * T + (a.dz === undefined ? -2 : a.dz)).setVisible(false);
          self.puzzleArts.push({ pz: pz, data: a, img: img });
        });
      });
    }

    /** 擋門圖／補片的顯示：出口看 exitOpen、隱藏區看 hiddenOpen（refreshGates、refreshV06 都會呼叫） */
    refreshLockArts() {
      var g = G(), st = g.state;
      (this.lockArts || []).forEach(function (o) {
        var open = o.hidden ? !!J.Puzzle.hiddenOpen(st, o.hidden) : o.event ? !!(J.Puzzle && J.Puzzle.passageOpen(st, g.data.quests, o.event)) : !!g.exitOpen(o.exit);
        o.img.setVisible(o.whenOpen ? open : !open);
      });
      (this.props || []).forEach(function (o) { o.img.setVisible(!o.data.when || !!(J.Puzzle && J.Puzzle.cond(st, g.data.quests, o.data.when))); });
      if (this.map) this.syncPropBlocks();
      (this.puzzleArts || []).forEach(function (o) {
        var l = (o.pz.lamps || []).filter(function (x) { return x.order === o.data.lamp; })[0];
        o.img.setVisible(!o.data.lamp || !!(l && !J.Puzzle.solved(st, o.pz.id) && J.Puzzle.lampOn(st, o.pz, l)));
      });
      this.refreshExitRings();
    }

    // ---------------------------------------------------------------- v0.7 第 2 章：多段轉轍拉桿（規則在 systems/puzzle.js switch*；色塊佔位，不接美術）
    buildSwitches() {
      var self = this;
      this.switchObjs = this.map.switches.map(function (sw) {
        // v0.7.2 礦坑：三段各一張圖（obj_switch3_left／mid／right，預設錨點）；字的底邊＝格子上緣往上 6px，畫在拉桿圖之上（規格第五節）
        var art = self.mineKey(SWITCH3_ART[0], null);
        var box = art ? self.add.image(sw.x * T + T / 2, (sw.y + 1) * T, art).setOrigin(0.5, 1).setDepth((sw.y + 1) * T)
          : self.add.rectangle(sw.x * T + T / 2, sw.y * T + T / 2, T - 4, T - 4, 0x3a6ea5).setStrokeStyle(3, 0xffe680).setDepth((sw.y + 1) * T + 0.5);
        var txt = self.add.text(sw.x * T + T / 2, sw.y * T - (art ? 6 : 4), '', { fontFamily: 'sans-serif', fontSize: '20px', color: '#fff7c0', stroke: '#000', strokeThickness: 4 }).setOrigin(0.5, 1).setDepth(art ? (sw.y + 1) * T + 1 : GLOW_DEPTH + 1);
        return { sw: sw, box: box, txt: txt, art: !!art };
      });
      this.refreshSwitches();
    }
    /** v0.8 畫布上的字在手機上至少 px 個 CSS 像素（直式畫布縮到 0.8 倍、橫式約 0.72 倍，世界座標 20px 的字只剩 14～16px） */
    screenFont(px) {
      var cv = this.game && this.game.canvas, r = cv ? cv.getBoundingClientRect() : null, cam = this.cameras && this.cameras.main;
      var k = r && r.height > 0 && this.scale.height > 0 ? r.height / this.scale.height * (cam ? cam.zoom : 1) : 1;
      return Math.max(20, Math.ceil(px / Math.min(1, k)));
    }
    refreshSwitches() {
      var st = G().state, fs = this.screenFont(21) + 'px', self = this;
      (this.switchObjs || []).forEach(function (o) {
        if (o.txt.style.fontSize !== fs) o.txt.setFontSize(fs);
        var n = J.Puzzle.switchStage(st, o.sw);
        o.txt.setText(n ? J.Puzzle.switchName(o.sw, n) : (o.sw.label || '拉桿'));
        if (o.art) o.box.setTexture(self.mineKey(SWITCH3_ART[n] || SWITCH3_ART[0], o.box.texture.key));
        else o.box.setFillStyle(n ? 0x4f9a4a : 0x3a6ea5);
      });
    }
    /** 拉一次：段數前進、柵門重算（一次只開一條）。scene.switchLog 給測試讀 */
    switchPull(sw) {
      var g = G(), r = J.Puzzle.switchPull(g.state, g.data.quests, sw);
      this.switchLog = (this.switchLog || []).concat([{ id: sw.id, ok: r.ok, stage: r.stage }]);
      if (!r.ok) { g.say(sw.locked_dialog, [{ who: 'agu', text: '咕，拉桿卡住了，拉不動。先去別的地方看看吧。' }]); return; }
      J.Audio.play('select');
      this.refreshGates();
      if (this.areaCache) this.areaCache.clear();
      this.refreshSwitches();
      J.UI.toast('喀啦！拉桿切到「' + r.name + '」。', 2500);
      g.save();   // 段數在 state.vars；白模（draftMode）時 save 會跳過
    }

    // ---------------------------------------------------------------- BQ2 第 2 章：推物謎題（規則在 systems/push_puzzle.js；這一輪用色塊，不接美術）
    /** 讀謎題狀態（未解開＝起始；解開＝照存檔）、物件與還沒打開的格子擋路 */
    pushSetup() {
      var self = this, tiles = G().data.tilesets, map = this.map, P = J.PushPuzzle;
      // 主角可走（物件位置由模組自己算，所以物件現在站的格子當可走；其他擋路照 this.blocked：NPC、告示、柵門、寶箱……）
      var walk = function (x, y) {
        if (self.blocked[x + ',' + y]) { var t = P.thingAt(self.pushes || [], x, y); if (!t || t.kind !== 'block') return false; }
        return J.World.isWalkable(tiles, map, x, y, null);
      };
      this.pushes = P.loadMap(map, J.Puzzle ? J.Puzzle.flags(G().state) : (G().state.flags || {}), walk);
      if (!this.pushes.length) { this.pushes = null; return; }
      this.pushKeys = {};
      this.pushBlockers();
    }
    /** 重算推物謎題擋的格子（推完、重來、解開後） */
    pushBlockers() {
      var self = this, now = J.PushPuzzle.blockerKeys(this.pushes, G().testModeOn && G().testModeOn());
      Object.keys(this.pushKeys || {}).forEach(function (k) { if (!now[k]) delete self.blocked[k]; });
      Object.keys(now).forEach(function (k) { self.blocked[k] = true; });
      this.pushKeys = now;
      if (this.areaCache) this.areaCache.clear();
    }
    /** 佔位圖：目標格黃框、物件棕色方塊、還沒打開的格子灰色大石、重來機關用拉桿佔位圖、press 用綠框 */
    buildPush() {
      var self = this;
      if (!J.Puzzle) this.v06Textures();
      this.pushGfx = [];
      // v0.7.2 礦坑（obj_art: 'mine'）：礦車圖（a／b 依 blocks 順序輪用，預設錨點＝格子底邊中央）、壓力板亮光（相加混合、中心＝格子正中、不縮放；
      // 沒壓時不畫，背景已有鐵板）、礦坑拉桿。其他地圖照舊用色塊與 ui:lever_*48
      var glow = this.mineKey('fx_plate_glow', null);
      this.pushes.forEach(function (e) {
        e.targetImgs = e.pz.targets.map(function (c) {
          if (glow) { var gi = self.add.image(c[0] * T + T / 2, c[1] * T + T / 2, glow).setBlendMode(Phaser.BlendModes.ADD).setDepth(GLOW_DEPTH + 0.4).setVisible(false); gi.glowArt = true; return gi; }
          return self.add.rectangle(c[0] * T + T / 2, c[1] * T + T / 2, T - 6, T - 6).setStrokeStyle(4, 0xffd34d, 0.95).setDepth(GLOW_DEPTH + 0.4);
        });
        // v0.7.3 WL2：opens 剛好是 2×2 時用一張大石頭圖（錨點＝2×2 底邊中央、深度＝下排底邊 -2），過關後換成石圈 boulder_gone（地面圖，同錨點，在角色之下）
        var oc = J.PushPuzzle.openCells(e.pz), big = oc.length === 4 && self.wl2Key('obj_wl2_boulder_2x2', null);
        var ox = oc.map(function (c) { return c[0]; }), oy = oc.map(function (c) { return c[1]; });
        var x0 = Math.min.apply(null, ox), x1 = Math.max.apply(null, ox), y1 = Math.max.apply(null, oy), y0 = Math.min.apply(null, oy);
        if (big && x1 - x0 === 1 && y1 - y0 === 1) {
          var bi = self.add.image((x0 + 1) * T, (y1 + 1) * T, big).setOrigin(0.5, 1).setDepth((y1 + 1) * T - 2);
          bi.boulderArt = true;
          e.openImgs = [bi];
          var gone = self.wl2Key('obj_wl2_boulder_gone', null);
          if (gone) e.goneImg = self.add.image((x0 + 1) * T, (y1 + 1) * T, gone).setOrigin(0.5, 1).setDepth(GLOW_DEPTH + 0.3);
        } else e.openImgs = oc.map(function (c) {
          return self.add.rectangle(c[0] * T + T / 2, c[1] * T + T / 2, T, T, 0x6e6a64).setStrokeStyle(2, 0x3a3733).setDepth((c[1] + 1) * T - 2);
        });
        e.blockImgs = {};
        var order = (e.pz.blocks || []).map(function (b) { return b.id; });
        Object.keys(e.state.pos).forEach(function (id) {
          var p = e.state.pos[id], oi = Math.max(0, order.indexOf(id));
          var ck = self.mineKey(MINE_CARTS[oi % MINE_CARTS.length], null) || self.wl2Key(WL2_STONES[oi % WL2_STONES.length], null);   // 墊石和礦車同錨點（格子底邊中央）
          if (ck) { e.blockImgs[id] = self.add.image(p[0] * T + T / 2, (p[1] + 1) * T, ck).setOrigin(0.5, 1).setDepth((p[1] + 1) * T - 1); e.blockImgs[id].cartArt = true; return; }
          e.blockImgs[id] = self.add.rectangle(p[0] * T + T / 2, p[1] * T + T / 2, T - 8, T - 8, 0x8a5a2b).setStrokeStyle(3, 0x3b2410).setDepth((p[1] + 1) * T - 1);
        });
        if (e.pz.reset) e.resetImg = self.add.image(e.pz.reset.x * T + T / 2, e.pz.reset.y * T + T, self.mineKey('obj_mine_lever_up', 'ui:lever_up48')).setOrigin(0.5, 1).setDepth((e.pz.reset.y + 1) * T);
        if (e.pz.press) e.pressImg = self.add.rectangle(e.pz.press.x * T + T / 2, e.pz.press.y * T + T / 2, T - 6, T - 6).setStrokeStyle(4, 0x60d080, 0.95).setDepth(GLOW_DEPTH + 0.4);
      });
      this.refreshPush();
    }
    /** 依狀態重畫：物件位置、目標格亮不亮、opens 擋不擋 */
    refreshPush() {
      var self = this;
      (this.pushes || []).forEach(function (e) {
        var st = e.state;
        Object.keys(st.pos).forEach(function (id) { var p = st.pos[id], img = e.blockImgs && e.blockImgs[id]; if (img) img.setPosition(p[0] * T + T / 2, img.cartArt ? (p[1] + 1) * T : p[1] * T + T / 2).setDepth((p[1] + 1) * T - 1); });
        (e.targetImgs || []).forEach(function (img, i) {
          var c = e.pz.targets[i], on = !!J.PushPuzzle.blockAt(st, c[0], c[1]);
          if (img.glowArt) img.setVisible(on); else img.setFillStyle(0xffd34d, on ? 0.45 : 0);
        });
        var open = st.done || (G().testModeOn && G().testModeOn());
        (e.openImgs || []).forEach(function (img) { img.setVisible(!open); });
        if (e.goneImg) e.goneImg.setVisible(!!open);
        if (e.resetImg) e.resetImg.setTexture(st.done ? self.mineKey('obj_mine_lever_down', 'ui:lever_down48') : self.mineKey('obj_mine_lever_up', 'ui:lever_up48'));
      });
    }
    /** (x,y) 的推物互動對象 */
    pushAt(x, y) {
      var t = J.PushPuzzle.thingAt(this.pushes, x, y);
      if (!t) return null;
      return { kind: 'push' + t.kind, entry: t.entry, id: t.id, x: x, y: y };
    }
    /** 方向鍵往物件走＝推一格（斜走不推）。有處理（推動或推不動）回 true */
    pushStep(dir) {
      var p = this.p, r = J.PushPuzzle.tryPush(this.pushes, p.tx, p.ty, dir);
      if (!r) return false;
      p.facing = dir;   // 只有正交方向會推（tryPush 斜走回 null），直接面向推的方向
      // v0.7.0 搖桿推一次只推一格：同一次拉搖桿推過了就站著，要放開（或回到中心）再拉才推下一格；鍵盤不受影響
      var joy = G().joy;
      if (!J.PushPuzzle.joyMayPush(joy, this.pushJoySeq)) { this.player.anims.stop(); this.player.setFrame(this.idleFrame(this.heroKey, p.facing)); return true; }
      if (joy && joy.dir) this.pushJoySeq = joy.seq;
      return this.pushApply(r);
    }
    /** 互動鍵／點物件：往「主角 → 物件」的方向推（要正交相鄰） */
    pushInteract(t) {
      var P = J.PushPuzzle, p = this.p;
      if (t.kind === 'pushreset') return this.pushReset(t.entry);
      if (t.kind === 'pushpress') return this.pushPress(t.entry);
      var dx = t.x - p.tx, dy = t.y - p.ty;
      if (Math.abs(dx) + Math.abs(dy) !== 1) return false;
      var dir = dx > 0 ? 'right' : dx < 0 ? 'left' : dy > 0 ? 'down' : 'up';
      return this.pushApply(P.tryPush(this.pushes, p.tx, p.ty, dir));
    }
    pushApply(r) {
      var self = this, g = G(), e = r.entry, P = J.PushPuzzle;
      this.pushLog = (this.pushLog || []).concat([{ id: r.id, ok: r.res.ok, reason: r.res.reason || null }]);   // 測試用
      if (!r.res.ok) {
        var img = e.blockImgs && e.blockImgs[r.id];
        J.Audio.play('select');   // 「喀」：推不動（正式音效之後換）
        if (img && !img.shaking) { img.shaking = true; var x0 = img.x; this.tweens.add({ targets: img, x: x0 + 3, duration: 40, yoyo: true, repeat: 2, onComplete: function () { img.x = x0; img.shaking = false; } }); }
        this.player.anims.stop(); this.player.setFrame(this.idleFrame(this.heroKey, this.p.facing));
        return true;
      }
      e.state = r.res.state;
      this.pushBlockers();
      this.refreshPush();
      this.beginStep(r.res.from[0], r.res.from[1]);   // 主角跟著前進一格
      if (r.res.solved && !e.pz.press) { this.pushDone(e); return true; }
      // 卡死：阿咕提示去拉重來機關（同一次卡死只講一次）；scene.pushStuck 給 game.js／測試讀
      // v0.7：先查表（stuck_cells）；狀態太多的謎題（ND2）不即時搜尋。scene.pushHint＝最後一次提示訊號（測試讀）
      var info = P.stuckInfo(e.state, [r.res.from[0], r.res.from[1]]), dead = info.dead;
      this.pushStuck = dead ? e.pz.id : null;
      if (dead && !e.stuckSaid) {
        e.stuckSaid = true;
        this.pushHint = { id: e.pz.id, by: info.by, cell: info.cell || null };
        this.time.delayedCall(260, function () { g.say(e.pz.def.dialogs && e.pz.def.dialogs.stuck_hint, [{ who: 'agu', text: '咕，推不出來了？拉一下重來的機關，就會重來。' }]); });
      } else if (!dead && P.tooMany(e.state) && !e.manySaid) {
        e.manySaid = true;   // 推了 stuck_after 次還沒過關：提示一次（重來後再算）
        this.pushHint = { id: e.pz.id, by: 'many', n: e.state.n };
        this.time.delayedCall(260, function () { g.say(e.pz.def.dialogs && e.pz.def.dialogs.many_hint, [{ who: 'agu', text: '咕，推了好多次了。卡住的話，拉門口的重來拉桿，從頭再試一次。' }]); });
      }
      return true;
    }
    /** 重來機關：未解開 → 物件回起始格（淡出淡入 0.5 秒）；已解開 → 不動 */
    pushReset(e) {
      var self = this, g = G();
      if (e.state.done) { J.UI.toast('已經解開了，不用重來。', 2500); return true; }
      e.state = J.PushPuzzle.reset(e.state);
      e.stuckSaid = false; e.manySaid = false; this.pushStuck = null; this.pushHint = null;
      J.Audio.play('select');
      var imgs = Object.keys(e.blockImgs || {}).map(function (id) { return e.blockImgs[id]; });
      this.pushBlockers();
      this.tweens.add({ targets: imgs, alpha: 0, duration: 250, onComplete: function () { self.refreshPush(); self.tweens.add({ targets: imgs, alpha: 1, duration: 250 }); } });
      var said = (e.pz.def.dialogs || {}).reset;   // v0.7.11：有寫重來台詞的機關（ND1、ND2 礦車）才說；沒寫的照舊安靜
      if (said) this.time.delayedCall(260, function () { g.say(said, []); });
      return true;
    }
    /** press（翹翹板木頭尾端）：到位 → 解開；沒到位 → 播回饋台詞（none／far／mid） */
    pushPress(e) {
      var g = G(), res = J.PushPuzzle.pressResult(e.state), dl = e.pz.def.dialogs || {};
      if (e.state.done) { J.UI.toast('已經解開了。', 2500); return true; }
      if (res === 'near') { this.pushDone(e); return true; }
      var fb = { none: '壓下去了，可是什麼都沒有動。', far: '大石頭動了一點點，又掉回去了。', mid: '大石頭晃了一下！再靠近一點試試。' };
      g.say(dl[res], [{ who: 'narrator', text: fb[res] || fb.none }]);
      return true;
    }
    /** 解開：鎖住、寫旗標＋位置並存檔、opens 變可走、柵門與機關寶箱重算 */
    pushDone(e) {
      var g = G(), fl = J.Puzzle ? J.Puzzle.flags(g.state) : (g.state.flags = g.state.flags || {});
      e.state = J.PushPuzzle.complete(e.state);
      J.PushPuzzle.saveDone(fl, e);
      g.save(true);
      this.pushStuck = null;
      this.pushBlockers();
      this.refreshPush();
      if (this.gates && this.gates.length) this.refreshGates();
      if (this.v06Objs) this.refreshV06();
      J.Audio.play('warp');
      var dl = e.pz.def.dialogs || {};
      this.time.delayedCall(260, function () { g.say(dl.done, [{ who: 'narrator', text: '喀啦！路打開了。' }]); });
    }

    // ---------------------------------------------------------------- BQ2 v0.6 前端B：休息點、機關、隱藏區、時光機關、跟隨夥伴
    /** 擋路：休息點、燈座、空基座、重來拉桿、拉桿、隱藏區調查點、還沒打開的隱藏格；block:false 的地板字不擋 */
    v06Blockers() {
      var self = this, map = this.map, st = G().state, b = this.blocked;
      var on = function (o) { if (o) b[o.x + ',' + o.y] = true; };
      (map.rests || []).forEach(on);
      (map.puzzles || []).forEach(function (pz) { (pz.lamps || []).forEach(on); (pz.bases || []).forEach(on); on(pz.reset); if (pz.type === 'lever' || pz.type === 'rhythm') on(pz); });
      // 第 4 章水草槽、台車軌道起點佔格（水草架、舊工具間的水草盆不佔格，和原本的告示一樣）
      (map.puzzles || []).forEach(function (pz) { if (pz.type === 'plant') (pz.slots || []).forEach(on); if (pz.type === 'cart') { (pz.tracks || []).forEach(function (t) { on(t); on({ x: t.x + 1, y: t.y }); }); self.cartBlocks(); } });   // v0.7.15：台車停在軌道的兩格中間，起點右格也擋；停到終點的車底下也擋
      // B4 整合2：調查點只在沒打開時擋（新規則 at 在封鎖格裡，打開後一起解除；以前打開了 at 還是擋 → T04／TD2 隱藏寶箱拿不到）
      (map.hidden || []).forEach(function (hd) { if (!J.Puzzle.hiddenOpen(st, hd)) on(hd.at); });
      (map.notes || []).forEach(function (n) { if (n.block === false) delete b[n.x + ',' + n.y]; });
      this.hiddenCells = J.Puzzle.hiddenBlocked(map, st);
      Object.keys(this.hiddenCells).forEach(function (k) { b[k] = true; });
      self.v06Objs = [];
      self.hiddenSparks = [];
    }

    /** v0.7.15：台車停到終點後，車底下那兩格擋路（解開後讀檔也一樣） */
    cartBlocks() {
      var self = this;
      (this.map.puzzles || []).forEach(function (pz) {
        if (pz.type !== 'cart') return;
        (pz.carts || []).forEach(function (c) {
          var t = J.Puzzle.cartTrack(pz, self.cartOn(pz, c));
          if (t) self.blocked[t.top.x + ',' + (t.top.y + 1)] = self.blocked[(t.top.x + 1) + ',' + (t.top.y + 1)] = true;
        });
      });
    }
    /** 這台車停在哪條軌道的終點（還沒推上去：空值） */
    cartOn(pz, cart) {
      var P = J.Puzzle;
      return P.solved(G().state, pz.id) ? ((pz.tracks || []).filter(function (t) { return P.cartFits(cart, t); })[0] || {}).n : P.cartPlacedOn(G().cartRun(pz), cart.id);
    }

    /** 程式畫的佔位圖（48px）：休息點、燈座（暗／亮）、空基座、拉桿（上／下）、光圈。美術圖到了以後換成 sprites.js 的 obj_*（鍵名見前端B_變更說明.md） */
    v06Textures() {
      var self = this;
      function make(key, draw) { if (self.textures.exists(key)) return; var gr = self.make.graphics({ x: 0, y: 0, add: false }); draw(gr); gr.generateTexture(key, T, T * 1.5); gr.destroy(); }
      make('ui:rest48', function (gr) { gr.fillStyle(0x6b4a2b).fillRect(4, 52, 40, 10).fillRect(6, 62, 6, 10).fillRect(36, 62, 6, 10); gr.fillStyle(0xffd27a).fillCircle(24, 26, 12); gr.fillStyle(0x3a2a1a).fillRect(21, 36, 6, 16); });
      make('ui:lamp_off48', function (gr) { gr.fillStyle(0x5a5a66).fillRect(12, 54, 24, 16).fillRect(18, 22, 12, 34); gr.fillStyle(0x2a2a33).fillCircle(24, 18, 11); });
      make('ui:lamp_on48', function (gr) { gr.fillStyle(0x5a5a66).fillRect(12, 54, 24, 16).fillRect(18, 22, 12, 34); gr.fillStyle(0xfff0a0).fillCircle(24, 18, 13); gr.fillStyle(0xffffff).fillCircle(24, 18, 6); });
      make('ui:base48', function (gr) { gr.fillStyle(0x4a4a55).fillRect(12, 54, 24, 16); });
      make('ui:lever_up48', function (gr) { gr.fillStyle(0x444).fillRect(14, 50, 20, 20); gr.lineStyle(6, 0xb08040).lineBetween(24, 52, 14, 22); gr.fillStyle(0xd04040).fillCircle(14, 20, 6); });
      make('ui:lever_down48', function (gr) { gr.fillStyle(0x444).fillRect(14, 50, 20, 20); gr.lineStyle(6, 0xb08040).lineBetween(24, 52, 36, 34); gr.fillStyle(0x40c060).fillCircle(37, 33, 6); });
      make('ui:warp48', function (gr) { gr.lineStyle(4, 0x7be0ff, 0.9).strokeEllipse(24, 58, 44, 18); gr.lineStyle(2, 0xffffff, 0.8).strokeEllipse(24, 58, 30, 11); });
      // 第 4 章節奏地板的播放台「小咚鏘」：發條小鑼鼓（佔位圖）
      make('ui:drum48', function (gr) { gr.fillStyle(0x6b4a2b).fillRect(10, 56, 28, 14); gr.fillStyle(0xb03a2e).fillEllipse(24, 40, 30, 22); gr.fillStyle(0xf3e2c0).fillEllipse(24, 34, 26, 10); gr.fillStyle(0xd9a520).fillCircle(24, 14, 10); gr.fillStyle(0x8a6510).fillCircle(24, 14, 4); gr.lineStyle(3, 0x5a3a1a).lineBetween(24, 24, 24, 30); });
      make('ui:crack48', function (gr) { gr.lineStyle(3, 0xe8d8b0, 0.9).lineBetween(20, 30, 26, 44).lineBetween(26, 44, 22, 56).lineBetween(26, 44, 32, 52); });
    }

    buildV06() {
      var self = this, map = this.map;
      this.v06Textures();
      this.v06Objs = [];
      var add = function (o, key, extra) {
        var flat = o.art_flat && o.art_dark && self.hasArt(o.art_dark);   // v0.7.13 平放在地上的圖（踏板）：深度用格子上緣，人走過下緣時不會被蓋住腳
        var img = self.add.image(o.x * T + T / 2, o.y * T + T, key).setOrigin(0.5, 1).setDepth((flat ? o.y : o.y + 1) * T);
        var rec = Object.assign({ data: o, img: img }, extra || {});
        self.v06Objs.push(rec);
        return rec;
      };
      (map.rests || []).forEach(function (r) { add(r, self.artOr('obj_rest_lamp_bench', 'ui:rest48'), { kind: 'rest' }); });
      (map.puzzles || []).forEach(function (pz) {
        (pz.lamps || []).forEach(function (l) {
          var rec = add(l, self.lampKey(pz, false, l), { kind: 'lamp', pz: pz });
          // v0.7.4 KD1 低處的出口閘門：背景的鐵底板不在格子正中，物件圖位移 lamps[].art_off [dx,dy]（只在用正式圖時；佔位圖照舊站格子中）
          if (l.art_off && self.hasArt(self.lampArt(pz) + '_off')) rec.img.setPosition(rec.img.x + l.art_off[0], rec.img.y + l.art_off[1]);
          // 第 3 章：燈座有名字（puzzles[].lamps[].label，例 KD1「低處的出口閘門」「高處的水源閘門」，排水說明板用同樣的名字）→ 頭上放站名小牌同款的白底藍字牌；沒寫 label 的燈座照舊
          if (l.label) {
            // v0.7.10：放卡片的池子（pz.cards）四座燈座只隔 1 格，全名會疊在一起 → 牌子用短名（dir），池子的名字只在中間那一座上面放一次；放在牆頂上緣再上面的地面（牆頂在前景圖裡，會蓋住名牌）
            var pool = pz.cards ? pz.lamps.filter(function (o) { return String(o.label || '').indexOf(pz.title) === 0; }) : [];
            var lab = self.stationLabelTexture(pz.cards ? l.dir : l.label, 20);
            var lo = l.label_off || [0, 0], to = l.title_off || lo;   // v0.7.14：名牌、池名各自的位移 [dx,dy]（ED2 光斑鏡：不壓光束）；沒寫照舊
            rec.label = self.add.image(rec.img.x + lo[0], rec.img.y - rec.img.displayHeight - 2 + lo[1], lab.key).setOrigin(0.5, 1).setScale(1 / lab.res).setDepth(LABEL_DEPTH);
            if (pool.length && pool[pool.length >> 1] === l) {
              var top = self.stationLabelTexture(pz.title, 20);
              rec.title = self.add.image(rec.img.x + to[0], rec.img.y - rec.img.displayHeight - 46 + to[1], top.key).setOrigin(0.5, 1).setScale(1 / top.res).setDepth(LABEL_DEPTH);
            }
          }
        });
        (pz.bases || []).forEach(function (bs) { add(bs, self.artOr('obj_lamp_base_empty', 'ui:base48'), { kind: 'base', pz: pz }); });
        if (pz.reset) add(pz.reset, self.leverKey(false), { kind: 'reset', pz: pz });
        if (pz.type === 'lever') add(pz, self.leverKey(false), { kind: 'lever', pz: pz });
        if (pz.type === 'rhythm') {
          var rr = add(pz, self.artOr('obj_rhythm_drum_0', 'ui:drum48'), { kind: 'rhythm', pz: pz });
          var lab = self.stationLabelTexture(pz.label || '小咚鏘', 20);
          rr.label = self.add.image(rr.img.x, Math.max(30, rr.img.y - rr.img.displayHeight - 2), lab.key).setOrigin(0.5, 1).setScale(1 / lab.res).setDepth(LABEL_DEPTH);
        }
      });
      // v0.7.14：label_ground＝名牌畫在地面上，站在旁邊的人蓋住牌子，不是牌子蓋住臉（ED1 踏板、ED2 光斑鏡）；沒寫的照舊在最上層
      this.v06Objs.forEach(function (o) { if (o.kind === 'lamp' && o.data.label_ground) [o.label, o.title].forEach(function (i) { if (i) i.setDepth(o.data.y * T - 1); }); });
      if (this.rhythmPzs) this.rhythmBuild();
      if ((map.puzzles || []).some(function (p) { return p.type === 'plant' || p.type === 'cart'; })) this.mechBuild(add);
      // 可疑的地方（O-1 照 B）：坑道用裂縫牆、戶外與室內用可疑樹叢
      // B4 整合2（隱藏區障礙設計 5-2）：每一格封鎖格都畫障礙（obstacle 圖；沒圖退回裂縫圖，寧可醜不要隱形），點任一格都能調查
      var crack = J.Puzzle.mapKind(map) === 'dungeon' ? 'obj_crack_wall' : 'obj_crack_bush';
      (map.hidden || []).forEach(function (hd) {
        var cells = J.Puzzle.hiddenCells(hd);
        if (hd.at && !cells.some(function (c) { return c.x === hd.at.x && c.y === hd.at.y; })) {
          console.warn('隱藏區 ' + hd.id + ' 的調查點 (' + hd.at.x + ',' + hd.at.y + ') 不在封鎖格裡：打開後調查點會一直擋路');
          cells = cells.concat([hd.at]);
        }
        var key = self.artOr(J.Puzzle.hiddenObstacle(map, hd), self.artOr(crack, 'ui:crack48'));
        var covers = hd.covers ? self.hiddenCovers(hd) : null;   // v0.7.2 礦坑暗門：第 i 格用 covers[i]（和四周同一塊岩壁），不翻轉
        cells.forEach(function (c, i) {
          if (covers && covers[i]) { add(c, covers[i], { kind: 'hidden', hidden: hd, coverIdx: i }); return; }
          var r = add(c, key, { kind: 'hidden', hidden: hd });
          if (i % 2 === 1 && cells.length > 1) r.img.setFlipX(true);   // 並排兩格（T07 巷口）第二張水平翻轉
        });
      });
      var ringArt = this.hasArt('fx_warp_ring_0') && this.map.kind;
      var ringLoop = ringArt && [1, 2, 3].every(function (i) { return self.hasArt('fx_warp_ring_' + i); });   // v0.7.16 四格都在才播，缺格就停在第一格
      (map.events || []).forEach(function (ev) {
        if ((ev.type || 'warp') !== 'warp') return;
        var r = add(ev, ringArt ? J.Assets.texKey('fx_warp_ring_0') : 'ui:warp48', { kind: 'warp' });
        r.img.setDepth(GLOW_DEPTH + 0.5);
        if (ringLoop) {   // 光圈 4 格循環、8fps（美術說明）；沒有正式圖照舊閃爍
          var fi = 0;
          self.time.addEvent({ delay: 125, loop: true, callback: function () {
            if (!r.img.active) return;
            var next = self.reduceMotion() ? 0 : (fi + 1) % 4;   // 每次都看設定：玩到一半開「減少動態」也會馬上停
            if (next !== fi) { fi = next; r.img.setTexture(J.Assets.texKey('fx_warp_ring_' + fi)); }
          } });
        } else if (!ringArt && !self.reduceMotion()) self.tweens.add({ targets: r.img, alpha: { from: 1, to: 0.45 }, duration: 800, yoyo: true, repeat: -1 });
      });
      this.refreshV06();
    }

    /** v0.7.17 隱藏區調查格的小亮點（hidden[].sparkle_when，例：看過旁邊的線索）：條件成立、還沒打開才亮。讀完告示、打開隱藏區、進圖時都會叫。
     *  深度＝同一格蓋板的深度再多 0.05：蓋板和人物一樣用腳底排前後，所以亮點在蓋板上面、走到前面（下面那一列）的主角和阿咕照樣蓋過亮點 */
    refreshHiddenSparks() {
      var self = this, st = G().state, Q = G().data.quests, all = this.hiddenSparks = this.hiddenSparks || [];
      (this.map.hidden || []).forEach(function (hd) {
        if (!hd.sparkle_when || !hd.at) return;
        var on = !J.Puzzle.hiddenOpen(st, hd) && J.Puzzle.cond(st, Q, hd.sparkle_when), o = all.filter(function (x) { return x.hidden === hd; })[0];
        if (on && !o) all.push(o = { hidden: hd, img: self.addSparkle({ x: hd.at.x, y: hd.at.y, sparkle: true }) });
        if (!o) return;
        var cv = (self.v06Objs || []).filter(function (r) { return r.kind === 'hidden' && r.hidden === hd && r.data.x === hd.at.x && r.data.y === hd.at.y; })[0];
        o.img.setDepth((cv ? cv.img.depth : (hd.at.y + 1) * T) + 0.05);
        o.img.setVisible(on);
      });
    }

    /** 依存檔重畫：燈座亮暗、拉桿、隱藏區打開、隱藏／機關寶箱出現、光圈出現 */
    refreshV06() {
      if (this.blockoutGfx) this.blockoutRefresh();
      this.checkLit();
      if (!J.Puzzle || !this.v06Objs) return;
      var self = this, g = G(), st = g.state, map = this.map;
      this.v06Objs.forEach(function (o) {
        if (o.kind === 'lamp' && !o.fading) {
          var lit = J.Puzzle.lampOn(st, o.pz, o.data);
          o.img.setTexture(self.lampKey(o.pz, lit, o.data));
          // 正式圖的光暈已畫在圖裡（美術說明 3-4）：只有佔位圖才另外加光暈
          if (lit && !o.glow && !(o.data.art_dark && self.hasArt(o.data.art_lit || o.data.art_dark)) && (o.pz.lamp_art ? !self.hasArt(o.pz.lamp_art + '_on') : !self.hasArt('obj_lamp_base_on'))) o.glow = self.addGlow(o.img.x, o.img.y - T * 1.1, 0.9);
          if (!lit && o.glow) { self.removeGlow(o.glow); o.glow = null; }
        }
        if (o.kind === 'reset' || o.kind === 'lever') o.img.setTexture(self.leverKey(J.Puzzle.solved(st, o.pz.id)));
        if (o.kind === 'hidden' && !o.fading) o.img.setVisible(!J.Puzzle.hiddenOpen(st, o.hidden)).setAlpha(1);
        if (o.kind === 'hidden' && o.coverIdx !== undefined) self.refreshCover(o);
        if (o.kind === 'warp') o.img.setVisible(J.Puzzle.passageOpen(st, g.data.quests, o.data));
      });
      this.refreshHiddenSparks();
      if (this.mechObjs) this.mechRefresh();
      this.refreshLockArts();   // v0.7.4 第 4 批：隱藏區打開後的補片
      // 隱藏區打開後 U 格可以走
      var now = J.Puzzle.hiddenBlocked(map, st);
      Object.keys(this.hiddenCells || {}).forEach(function (k) { if (!now[k]) delete self.blocked[k]; });
      Object.keys(now).forEach(function (k) { self.blocked[k] = true; });
      this.hiddenCells = now;
      // 隱藏、機關寶箱：還沒出現時不畫、不擋路、不能互動
      (this.chests || []).forEach(function (c) {
        var vis = J.Puzzle.chestVisible(map, st, c.data);
        if (c.shown === false && vis) self.sparkle(c.img.x, c.img.y - T / 2, 0xffd34d);
        c.shown = vis;
        c.img.setVisible(vis);
        if (vis) self.blocked[c.data.x + ',' + c.data.y] = true; else delete self.blocked[c.data.x + ',' + c.data.y];
      });
      if (this.areaCache) this.areaCache.clear();
    }

    /**
     * B4 整合2：隱藏區打開的演出（最小版）：障礙左右抖 3 下（每下 80ms、±3px）再淡出 400ms，共約 0.7 秒；
     * 「減少動態效果」開著時只淡出。回傳 Promise（演出完才解除封鎖、播對話）。之後再分 shake_fade／slide／crumble／fold。
     */
    openHiddenFx(hd, reduce) {
      var self = this;
      var objs = (this.v06Objs || []).filter(function (o) { return o.kind === 'hidden' && o.hidden === hd && o.img.visible; });
      this.hiddenFxLog = (this.hiddenFxLog || []).concat([{ id: hd.id, n: objs.length, reduce: !!reduce }]);   // 測試用
      if (!objs.length) return Promise.resolve();
      return new Promise(function (done) {
        var left = objs.length;
        var fin = function (o) { o.fading = false; o.img.setVisible(false).setAlpha(1).setX(o.x0); if (--left === 0) done(); };
        objs.forEach(function (o) {
          o.fading = true; o.x0 = o.img.x;
          var fade = function () { self.tweens.add({ targets: o.img, alpha: 0, duration: 400, ease: 'Sine.in', onComplete: function () { fin(o); } }); };
          if (reduce) { fade(); return; }
          self.tweens.add({ targets: o.img, x: o.x0 + 3, duration: 40, yoyo: true, repeat: 2, ease: 'Sine.inOut',
            onRepeat: function () { o.img.x = o.x0 - 3; }, onComplete: function () { o.img.setX(o.x0); fade(); } });
        });
      });
    }

    // ---------------------------------------------------------------- 第 4 章節奏地板（puzzles[].type:'rhythm'；地圖沒有就不跑）
    // 踏板（map.pads，每塊 2×2）畫顏色＋形狀；牆上進度燈（pz.lights）；畫面上方的譜板＋進度＋字幕（DOM，字級 ≥ 20px）
    rhythmBuild() {
      var self = this;
      this.rhythmObjs = {};
      this.rhythmPzs.forEach(function (pz) {
        var pads = J.Puzzle.rhythmPads(self.map, pz).map(function (pad) {
          var gfx = self.add.graphics().setDepth(0.8);
          var rec = { pad: pad, gfx: gfx, timer: null };
          self.rhythmDrawPad(rec, 'idle');
          return rec;
        });
        var dots = null;
        if (pz.lights) {
          dots = self.add.graphics().setDepth(LABEL_DEPTH - 1);
        }
        var xs = pads.map(function (r) { return r.pad.x; }).concat([pz.x]), ys = pads.map(function (r) { return r.pad.y; }).concat([pz.y]);
        var box = [Math.min.apply(null, xs) - 3, Math.min.apply(null, ys) - 3, Math.max.apply(null, xs) + 5, Math.max.apply(null, ys) + 5];
        self.rhythmObjs[pz.id] = { pz: pz, pads: pads, dots: dots, box: box };
        self.rhythmRefresh(pz);
      });
      this.rhythmHud();
      this.time.delayedCall(0, function () { if (self.rhythmObjs) self.rhythmHud(); });   // 主角在 buildV06 之後才放好：讀檔、傳送到房間裡也馬上顯示譜板
      this.events.once('shutdown', function () { self.rhythmHudRemove(); });
    }
    rhythmDrawPad(rec, mode) {
      var COL = { '紅': 0xe5484d, '黃': 0xf2c014, '藍': 0x3b82f6, '綠': 0x22a55a };
      var g = rec.gfx, pad = rec.pad, x = pad.x * T, y = pad.y * T, c = mode === 'wrong' ? 0x8c8c8c : (COL[pad.color] || 0xffffff);
      g.clear();
      g.fillStyle(c, mode === 'idle' ? 0.5 : 0.95).fillRect(x + 3, y + 3, 2 * T - 6, 2 * T - 6);
      g.lineStyle(mode === 'on' ? 8 : 4, mode === 'on' ? 0xffffff : c, 1).strokeRect(x + 4, y + 4, 2 * T - 8, 2 * T - 8);
      var cx = x + T, cy = y + T, r = 28, ink = mode === 'idle' ? 0xffffff : 0xffffff;
      g.fillStyle(ink, mode === 'idle' ? 0.85 : 1); g.lineStyle(3, 0x222222, 0.8);
      if (pad.shape === '○') { g.lineStyle(9, ink, mode === 'idle' ? 0.9 : 1).strokeCircle(cx, cy, r - 4); }
      else if (pad.shape === '□') { g.fillRect(cx - r + 4, cy - r + 4, 2 * r - 8, 2 * r - 8).strokeRect(cx - r + 4, cy - r + 4, 2 * r - 8, 2 * r - 8); }
      else if (pad.shape === '△') { g.fillTriangle(cx, cy - r, cx - r, cy + r - 4, cx + r, cy + r - 4).strokeTriangle(cx, cy - r, cx - r, cy + r - 4, cx + r, cy + r - 4); }
      else {
        var pts = [];
        for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; pts.push({ x: cx + Math.cos(a) * rr, y: cy + Math.sin(a) * rr }); }
        g.fillPoints(pts, true).strokePoints(pts, true);
      }
      rec.mode = mode;
    }
    /** 一塊踏板亮一下（on＝顏色加亮＋白框；wrong＝閃灰色），約 0.45 秒後回到平常 */
    rhythmFlash(pz, pad, mode) {
      var o = this.rhythmObjs && this.rhythmObjs[pz.id], self = this;
      var rec = o && o.pads.filter(function (r) { return r.pad === pad || (r.pad.x === pad.x && r.pad.y === pad.y); })[0];
      if (!rec) return;
      if (rec.timer) rec.timer.remove(false);
      this.rhythmDrawPad(rec, mode);
      rec.timer = this.time.delayedCall(mode === 'wrong' ? 700 : 450, function () { rec.timer = null; if (rec.gfx.active) self.rhythmDrawPad(rec, 'idle'); });
      this.rhythmFlashLog = (this.rhythmFlashLog || []).concat([pz.id + ':' + pad.color + ':' + mode]);   // 測試用
    }
    /** 牆上進度燈＋畫面上方的譜板與進度 */
    rhythmRefresh(pz) {
      var o = this.rhythmObjs && this.rhythmObjs[pz.id];
      if (!o) return;
      var g = G(), n = (pz.seq || []).length, lit = J.Puzzle.solved(g.state, pz.id) ? n : g.rhythmRun(pz).lit;
      if (o.dots) {
        var d = o.dots, cx = pz.lights.x * T + T / 2, cy = pz.lights.y * T + T / 2, gap = 22, x0 = cx - (n - 1) * gap / 2;
        d.clear();
        d.fillStyle(0x2a2018, 0.9).fillRoundedRect(x0 - 16, cy - 14, (n - 1) * gap + 32, 28, 8);
        for (var i = 0; i < n; i++) {
          d.fillStyle(i < lit ? 0xffe066 : 0x3a3a48, 1).fillCircle(x0 + i * gap, cy, 8);
          if (i < lit) d.fillStyle(0xffffff, 1).fillCircle(x0 + i * gap, cy, 3);
        }
      }
      this.rhythmHud();
    }
    /** 主角在哪一座節奏地板的房間裡（譜板只在房間裡顯示） */
    rhythmHere() {
      var p = this.p, objs = this.rhythmObjs || {};
      if (!p) return null;
      return Object.keys(objs).map(function (k) { return objs[k]; }).filter(function (o) { var b = o.box; return p.tx >= b[0] && p.tx <= b[2] && p.ty >= b[1] && p.ty <= b[3]; })[0] || null;
    }
    rhythmHudRemove() { var el = document.getElementById('rhythm-hud'); if (el && el.parentNode) el.parentNode.removeChild(el); }
    /** v0.7.2 手機（有搖桿）：譜板放在上方按鈕列下面；右上角小地圖（迷宮裡是「迷宮裡看不到地圖」那一框）和譜板左右重疊時，再往下放到小地圖下面。電腦照 CSS 放右下角 */
    rhythmHudPlace() {
      var el = document.getElementById('rhythm-hud'), pad = document.getElementById('pad');
      if (!el) return;
      if (!pad || pad.hidden) { el.style.top = ''; return; }
      var base = (el.offsetParent || document.body).getBoundingClientRect().top, er = el.getBoundingClientRect(), y = 0;
      // 手機橫放（矮畫面）：狀態卡在左上、和譜板同一直排 → 也要放到狀態卡下面（v0.7.2 844×390 量到重疊 3px）
      ['#hud .hud-buttons', '#hud .hud-card', '#hud .minimap'].forEach(function (sel) {
        var e = document.querySelector(sel), r = e && !e.hidden ? e.getBoundingClientRect() : null;
        if (r && r.height > 0 && r.left < er.right + 4 && r.right > er.left) y = Math.max(y, r.bottom);
      });
      var top = y > 0 ? Math.round(y - base + 6) + 'px' : '';
      if (el.style.top !== top) el.style.top = top;
    }
    rhythmHud(caption) {
      var o = this.rhythmHere(), g = G();
      if (!o) { this.rhythmHudRemove(); return; }
      var pz = o.pz, n = (pz.seq || []).length, run = g.rhythmRun(pz), done = J.Puzzle.solved(g.state, pz.id);
      var lit = done ? n : run.lit, steps = J.Puzzle.rhythmSteps(this.map, pz), show = run.boardRange || null;
      var h = J.UI.h, el = document.getElementById('rhythm-hud');
      if (!el) { el = h('div.win.rhythm-hud', { id: 'rhythm-hud', 'aria-live': 'polite' }); document.getElementById('ui').appendChild(el); }
      if (caption !== undefined) run.caption = caption;
      var slots = steps.map(function (pad, i) {
        var on = done || (show && i >= show[0] && i < show[1] && i < run.board);
        var cls = 'span.rh-slot' + (on ? '.c-' + ({ '紅': 'red', '黃': 'yellow', '藍': 'blue', '綠': 'green' }[pad && pad.color] || 'red') : '');
        // 譜板用實心形狀（●★■▲，小字也看得清楚）＋聲音字；字幕照劇本用 ○☆□△
        var solid = { '○': '●', '☆': '★', '□': '■', '△': '▲' };
        if (!(on && pad)) return h(cls, { text: '？', 'aria-label': '還沒播' });
        return h(cls, { 'aria-label': J.Puzzle.rhythmCaption(pad) }, [h('span.rh-shape', { text: solid[pad.shape] || pad.shape }), h('span.rh-snd', { text: String(pad.sound || '').charAt(0) })]);
      });
      var dots = [];
      for (var i = 0; i < n; i++) dots.push(h('span.rh-dot' + (i < lit ? '.on' : '')));
      var segs = J.Puzzle.rhythmSegments(pz);
      if (segs.length > 1) segs.slice(0, -1).forEach(function (s, k) { slots.splice(s[1] + k, 0, h('span.rh-sep', { text: '／' })); });
      var locked = !done && !J.Puzzle.puzzleReady(g.state, g.data.quests, pz);
      var title = pz.title || '節奏地板';   // 狀態寫在下面的字幕（標題加字在手機上會太寬）
      while (el.firstChild) el.removeChild(el.firstChild);
      [h('div.rh-row', {}, [h('span.rh-title', { text: title })].concat(dots)), h('div.rh-row', {}, slots),
        h('div.rh-cap', { text: J.HUD.keyText(run.caption || (done ? '解開了！可以自由踩' : locked ? '卡住了：先去停下滴答號' : '到小咚鏘旁按 Ⓐ 聽題目')) })].forEach(function (c) { el.appendChild(c); });
      this.rhythmHudPlace();
    }
    rhythmCaption(text) { this.rhythmHud(text); }
    /**
     * v0.7.11 有搖桿時，四塊踏板會被譜板、搖桿、A／B 鍵蓋住（360×640、844×390）：主角在節奏地板的房間裡 → 算出畫面上沒被蓋住的那一塊，
     * 用推物謎題的 camPlan 拉遠到踏板全部放得進去。回傳 null（電腦、不在房間裡、推物謎題範圍）或 { plan, dx, dy（空位中心離畫布中心多遠，遊戲像素） }
     */
    rhythmView() {
      var o = this.rhythmPzs && this.rhythmObjs ? this.rhythmHere() : null, hud = o && document.getElementById('rhythm-hud'), pad = document.getElementById('pad');
      if (!hud || !pad || pad.hidden) return null;
      var cv = this.game.canvas.getBoundingClientRect(), k = cv.width / this.scale.width, W = this.scale.width, H = this.scale.height;
      var rect = function (sel) { var e = document.querySelector(sel), r = e && e.offsetParent !== null ? e.getBoundingClientRect() : null; return r && r.height > 0 ? r : null; };
      var L = cv.left, R = cv.right, U = cv.top, D = Math.min(cv.bottom, window.innerHeight), rh = hud.getBoundingClientRect(), joy = rect('#pad .joystick');
      var win = window.innerWidth + 'x' + window.innerHeight, old = this.rhythmBox;
      if (!joy && !(old && old.win === win)) return null;
      if (!joy) { L = old.L; R = old.R; U = old.U; D = old.D; }   // 對話中搖桿先藏起來：沿用剛才的空位，鏡頭不要晃
      else if (W < H) { U = Math.max(U, rh.bottom); D = Math.min(D, joy.top); }   // 直式：譜板下面～搖桿上面
      else {                                                                          // 橫式：譜板、搖桿右邊～A／B 鍵左邊，上面讓開狀態列和按鈕
        L = Math.max(L, rh.right, joy.right);
        [].forEach.call(document.querySelectorAll('#pad button'), function (b) { var r = b.getBoundingClientRect(); if (r.height > 0 && r.left > L) R = Math.min(R, r.left); });
        ['#hud .hud-card', '#hud .hud-buttons'].forEach(function (s) { var r = rect(s); if (r) U = Math.max(U, r.bottom); });
      }
      this.rhythmBox = { win: win, L: L, R: R, U: U, D: D };
      var cells = [[o.pz.x, o.pz.y]];
      o.pads.forEach(function (r) { cells.push([r.pad.x, r.pad.y], [r.pad.x + 1, r.pad.y + 1]); });
      var b = o.box, plan = J.PushPuzzle.camPlan([{ pz: { id: o.pz.id, areas: { room: [b[0], b[1], b[2] - b[0] + 1, b[3] - b[1] + 1] }, targets: cells }, state: { pos: {} } }],
        this.p.tx, this.p.ty, (R - L) / k, (D - U) / k, PUSH_ZMIN, T);
      return plan && { plan: plan, dx: ((L + R) / 2 - cv.left) / k - W / 2, dy: ((U + D) / 2 - cv.top) / k - H / 2 };
    }
    /** 播放示範 [a,b)：每步踏板亮＋音＋譜板亮出圖示＋字幕。回傳 Promise */
    rhythmDemo(pz, a, b) {
      var self = this, g = G(), run = g.rhythmRun(pz), steps = J.Puzzle.rhythmSteps(this.map, pz);
      var gap = g.state.settings && g.state.settings.rhythmSpeed === 'slow' ? 1200 : 700;
      run.boardRange = [a, b]; run.board = a;
      this.rhythmRefresh(pz);
      // 示範時鏡頭移到地板中央（站在播放台旁時，手機直式看不到另一邊的踏板）；播完回到原本的跟隨位置
      var cam = this.cameras.main, o = this.rhythmObjs && this.rhythmObjs[pz.id];
      var pads = o ? o.pads.map(function (r) { return r.pad; }) : [];
      if (pads.length && !this.rhythmView()) {   // v0.7.11 有搖桿時 pushCamera 已經讓踏板全部看得到，不用再移
        var cx = (Math.min.apply(null, pads.map(function (d) { return d.x; })) + Math.max.apply(null, pads.map(function (d) { return d.x; })) + 2) / 2 * T;
        var cy = (Math.min.apply(null, pads.map(function (d) { return d.y; })) + Math.max.apply(null, pads.map(function (d) { return d.y; })) + 2) / 2 * T;
        this.rhythmCam = { dx: this.player.x - cx, dy: this.player.y - cy };
        if (!this.map.statue) cam.setFollowOffset(this.rhythmCam.dx, (this.viewMid || 0) + this.rhythmCam.dy);
      }
      var restore = function () { var moved = self.rhythmCam; self.rhythmCam = null; self.drumPlay(pz, false); if (moved && cam && self.sys && self.sys.isActive() && !self.map.statue) cam.setFollowOffset(0, self.viewMid || 0); };
      this.rhythmDemoLog = (this.rhythmDemoLog || []).concat([pz.id + ':' + a + '-' + b]);   // 測試用
      this.drumPlay(pz, true);
      return new Promise(function (done) {
        var i = a;
        var next = function () {
          if (!self.sys || !self.sys.isActive()) { done(); return; }   // 場景已經換掉（換圖）：不用還原鏡頭
          if (i >= b) { self.rhythmHud('換你了！照順序踩踏板。'); restore(); done(); return; }
          var pad = steps[i];
          run.board = i + 1;
          J.Audio.play('rhythm', J.Puzzle.rhythmSound(pad));
          self.rhythmFlash(pz, pad, 'on');
          self.rhythmHud('第 ' + (i + 1) + ' 步：' + J.Puzzle.rhythmCaption(pad));
          i++;
          self.time.delayedCall(gap, next);
        };
        self.time.delayedCall(300, next);
      });
    }
    /** 全部踩對：進度燈一起閃三下、整首再播一次當獎勵音 */
    rhythmWin(pz) {
      var self = this, o = this.rhythmObjs && this.rhythmObjs[pz.id], steps = J.Puzzle.rhythmSteps(this.map, pz);
      if (!o) return Promise.resolve();
      this.rhythmHud('全部踩對了！');
      return new Promise(function (done) {
        steps.forEach(function (pad, i) { self.time.delayedCall(i * 260, function () { J.Audio.play('rhythm', J.Puzzle.rhythmSound(pad)); self.rhythmFlash(pz, pad, 'on'); }); });
        [0, 1, 2].forEach(function (k) {
          self.time.delayedCall(k * 360, function () { if (o.dots) o.dots.setAlpha(0.2); });
          self.time.delayedCall(k * 360 + 180, function () { if (o.dots) o.dots.setAlpha(1); });
        });
        self.time.delayedCall(Math.max(1100, steps.length * 260 + 300), done);
      });
    }
    /** 每走完一格：「從踏板外走進一塊踏板」才算一步；點地移動經過的踏板不算，停在上面才算 */
    rhythmArrive() {
      var p = this.p, hit = J.Puzzle.rhythmAt(this.map, p.tx, p.ty);
      var cur = hit ? hit.pz.id + '@' + hit.pad.x + ',' + hit.pad.y : null;
      if (cur !== this.rhythmOn) { this.rhythmOn = cur; this.rhythmPending = hit; }
      if (!hit) this.rhythmPending = null;
      this.rhythmHud();
      if (hit && this.rhythmPending && !p.path.length) {
        var h = this.rhythmPending;
        this.rhythmPending = null;
        G().rhythmPad(h.pz, h.pad, this);
      }
    }

    /** 點錯燈座或拉重來拉桿：亮著的燈慢慢熄掉（約 1.2 秒）回到全暗 */
    lampsFade(pz) {
      var self = this;
      (this.v06Objs || []).forEach(function (o) {
        if (o.kind !== 'lamp' || o.pz !== pz) return;
        if (o.img.texture.key !== self.lampKey(o.pz, true, o.data)) return;
        o.fading = true;
        if (o.glow) { self.removeGlow(o.glow); o.glow = null; }
        self.tweens.add({ targets: o.img, alpha: 0.35, duration: 1200, ease: 'Sine.in', onComplete: function () { o.img.setTexture(self.lampKey(o.pz, false, o.data)).setAlpha(1); o.fading = false; } });
      });
      this.lampFadeCount = (this.lampFadeCount || 0) + 1;   // 測試用
    }

    /** 某一格的 v0.6 互動對象 */
    // ---------------------------------------------------------------- 第 4 章水草配對（type:'plant'）、台車分數配對（type:'cart'）（地圖沒有就不跑）
    // 佔位圖：水草槽＝木槽＋水；水草架＝木架上放盆子；台車＝木台車＋箱數牌。正式美術到了再換。
    plantTex(look) {
      var key = 'ui:plant_' + look, art = this.artOr('obj_yd1_weed_' + look + '_v0715', null);
      if (art) return art;
      if (!this.textures.exists(key)) { var cv = document.createElement('canvas'); cv.width = 40; cv.height = 40; drawPlantPic(cv.getContext('2d'), look, 40, 40); this.textures.addCanvas(key, cv); }
      return key;
    }
    mechBuild(add) {
      var self = this;
      function make(key, draw) { if (self.textures.exists(key)) return; var gr = self.make.graphics({ x: 0, y: 0, add: false }); draw(gr); gr.generateTexture(key, T, T * 1.5); gr.destroy(); }
      make('ui:trough48', function (gr) { gr.fillStyle(0x6b4a2b).fillRect(4, 44, 40, 26); gr.fillStyle(0x5aa0d8).fillRect(8, 48, 32, 12); gr.fillStyle(0x7a5532).fillRect(8, 60, 32, 6); });
      make('ui:shelf48', function (gr) { gr.fillStyle(0x8a6238).fillRect(4, 30, 40, 5).fillRect(4, 58, 40, 5).fillRect(4, 26, 4, 44).fillRect(40, 26, 4, 44); });
      make('ui:railstart48', function (gr) { gr.fillStyle(0x6d6d78).fillRect(6, 60, 36, 8); gr.fillStyle(0xb03a2e).fillRect(10, 62, 28, 4); });
      make('ui:cart48', function (gr) { gr.fillStyle(0x7a4f2a).fillRect(4, 34, 40, 24); gr.fillStyle(0x9b6b3a).fillRect(8, 26, 32, 10); gr.fillStyle(0x333333).fillCircle(13, 62, 6).fillCircle(35, 62, 6); });
      this.mechObjs = { pots: [], carts: [] };
      (this.map.puzzles || []).forEach(function (pz) {
        if (pz.type === 'plant') {
          (pz.slots || []).forEach(function (s) {
            var r = add(s, self.artOr('obj_yd1_trough_v0715', 'ui:trough48'), { kind: 'pzslot', pz: pz });
            var lab = self.stationLabelTexture(s.tag || s.label || ('水草槽 ' + s.n), 20);
            r.label = self.add.image(r.img.x, r.img.y - r.img.displayHeight - 2, lab.key).setOrigin(0.5, 1).setScale(1 / lab.res).setDepth(LABEL_DEPTH);
          });
          (pz.sources || []).forEach(function (s) { if (s.id === 'shelf') add(s, self.artOr('obj_yd1_weed_shelf_v0715', 'ui:shelf48'), { kind: 'pzsrc', pz: pz }).img.setDepth((s.y + 1) * T - 1); else add(s, 'ui:base48', { kind: 'pzsrc', pz: pz }).img.setAlpha(0.01); });
          (pz.pots || []).forEach(function (pot) {
            var img = self.add.image(0, 0, self.plantTex(pot.look)).setOrigin(0.5, 1);
            self.mechObjs.pots.push({ pz: pz, pot: pot, img: img });
          });
        }
        if (pz.type === 'cart') {
          (pz.tracks || []).forEach(function (t) { var r = add(t, 'ui:railstart48', { kind: 'pztrack', pz: pz }); if (self.hasArt('obj_yd2_track_start_v0715')) r.img.setAlpha(0.01); });   // 踏板的正式圖是 props
          (pz.carts || []).forEach(function (c) {
            var img = self.add.image(0, 0, c.art ? self.artOr(c.art, 'ui:cart48') : 'ui:cart48').setOrigin(0.5, 1);
            var lab = self.stationLabelTexture(c.id + ' ' + J.Puzzle.fracText(c.num, c.den) + ' ' + (pz.unit || '箱'), 20);   // 短牌：三條軌道只隔 3 格，長字會疊在一起
            var tag = self.add.image(0, 0, lab.key).setOrigin(0.5, 1).setScale(1 / lab.res).setDepth(LABEL_DEPTH);
            self.mechObjs.carts.push({ pz: pz, cart: c, img: img, tag: tag });
          });
        }
      });
      this.mechRefresh();
    }
    /** 水草盆、台車放到現在的位置（記憶體裡的進度；解開後全部在槽裡／終點） */
    mechRefresh() {
      var self = this, g = G(), st = g.state, P = J.Puzzle;
      if (!this.mechObjs) return;
      var at = function (o, x, y, depth) { o.img.setPosition(x, y).setDepth(depth || y + T); };   // 畫在水草槽、水草架前面
      var slotCount = {};
      this.mechObjs.pots.forEach(function (o) {
        var pz = o.pz, done = P.solved(st, pz.id), run = g.plantRun(pz), loc = run.loc[o.pot.id];
        var slot = done ? (pz.slots || []).filter(function (s) { return s.look === o.pot.look; })[0] : (/^slot:/.test(loc) ? (pz.slots || []).filter(function (s) { return 'slot:' + s.n === loc; })[0] : null);
        o.img.setVisible(true).setScale(1);
        if (slot) { at(o, slot.x * T + T / 2, slot.y * T + 26); return; }
        if (loc === 'hand') { o.img.setVisible(false); return; }
        var src = (pz.sources || []).filter(function (s) { return s.id === loc; })[0];
        if (!src) { o.img.setVisible(false); return; }
        var i = slotCount[src.id] = (slotCount[src.id] || 0) + 1;
        // 水草架兩層、每層兩盆（木板在格子上緣下 3px、34px）；舊工具間的盆放在地上。主角站在這一格時，盆在主角後面
        if (src.id === 'shelf') { o.img.setScale(0.62); at(o, src.x * T + T / 2 + ((i - 1) % 2 - 0.5) * 28, src.y * T + (i <= 2 ? 3 : 34), (src.y + 1) * T - 0.5); }
        else at(o, src.x * T + T / 2, (src.y + 1) * T - 4, (src.y + 1) * T - 1);
      });
      this.mechObjs.carts.forEach(function (o) {
        if (o.moving) return;
        var pz = o.pz, on = self.cartOn(pz, o.cart);
        var t = on ? P.cartTrack(pz, on) : P.cartTrack(pz, o.cart.home);
        var dx = t.rail_dx || 0, p = on ? { x: (t.top.x + 1) * T + dx, y: (t.top.y + 2) * T } : { x: (t.x + 1) * T + dx, y: (t.y + 1) * T - 4 };   // 停在終點下一格：箱數牌不蓋住終點牌
        self.cartPlace(o, p.x, p.y);
      });
      this.cartBlocks();
    }
    cartPlace(o, x, y) {
      o.img.setPosition(x, y).setDepth(y + 1);
      o.tag.labelY = y - o.img.displayHeight + 6;
      o.tag.setPosition(x, o.tag.labelY);
    }
    plantRefresh() { this.mechRefresh(); }
    cartRefresh() { this.mechRefresh(); }
    /** 推台車：從停的地方到軌道起點、往上推到終點；推錯再滑回原來的地方。回傳 Promise */
    cartFx(pz, cart, track, ok) {
      var self = this, o = this.mechObjs && this.mechObjs.carts.filter(function (c) { return c.cart.id === cart.id; })[0];
      if (!o) return Promise.resolve();
      var home = { x: o.img.x, y: o.img.y }, dx = track.rail_dx || 0, start = { x: (track.x + 1) * T + dx, y: (track.y + 1) * T - 4 }, top = { x: (track.top.x + 1) * T + dx, y: (track.top.y + 2) * T + (ok ? 0 : T * 3) };
      var cam = this.cameras.main;
      o.moving = true;
      var alive = function () { return self.sys && self.sys.isActive() && o.img.active; };
      var leg = function (to, ms) {
        return new Promise(function (done) {
          if (!alive()) { done(); return; }
          var p = { x: o.img.x, y: o.img.y };
          self.tweens.add({ targets: p, x: to.x, y: to.y, duration: ms, ease: 'Sine.inOut', onUpdate: function () { if (o.img.active) self.cartPlace(o, p.x, p.y); }, onComplete: done });
        });
      };
      // 推的時候鏡頭跟著台車（站在起點看不到終點；電腦左上角狀態卡會蓋住地圖上緣，台車放在畫面中間偏下），推完回到跟著主角
      var lerp = this.bigMap ? 0.12 : 0.2, camOn = !this.map.statue && this.player;
      if (camOn) { cam.startFollow(o.img, true, lerp, lerp); cam.setFollowOffset(0, (this.viewMid || 0) + T * 2); }   // 正的偏移＝鏡頭中心在台車上方 2 格（台車在畫面中間偏下）
      J.Audio.play('select');
      return leg(start, 300).then(function () { return leg(top, 1100); }).then(function () {
        if (ok) return null;
        return new Promise(function (d) { self.time.delayedCall(300, d); }).then(function () { return leg(start, 700); }).then(function () { return leg(home, 300); });
      }).then(function () {
        o.moving = false;
        if (alive() && camOn) { cam.startFollow(self.player, true, lerp, lerp); cam.setFollowOffset(0, self.viewMid || 0); }
      });
    }
    /** 水草槽的選單：槽的長法說明＋手上每一盆的樣子（圖），選一盆放進去。回傳 Promise（盆的 id 或 null） */
    plantAsk(pz, slot, hand) {
      var h = J.UI.h;
      return new Promise(function (resolve) {
        var done = false, handle;
        var pick = function (v) { done = true; handle.close(); resolve(v); };
        var pots = hand.map(function (p) {
          var cv = document.createElement('canvas'); cv.width = 96; cv.height = 96; drawPlantPic(cv.getContext('2d'), p.look, 96, 96);
          var ak = 'ui_yd1_weed_' + p.look + '_v0715', url = J.Assets.has(ak) ? J.Assets.resolveUrl(J.Assets.info(ak).file) : null;   // v0.7.15：正式圖載到就蓋掉佔位圖（同 hangAsk）
          if (url) {
            var im = document.createElement('img');
            im.onload = function () { var c2 = cv.getContext('2d'); c2.fillStyle = '#f3ead8'; c2.fillRect(0, 0, 96, 96); c2.drawImage(im, 0, 0, 96, 96); };
            im.src = url;
          }
          cv.setAttribute('aria-hidden', 'true');
          return h('button.plant-pot', { onclick: function () { pick(p.id); }, 'aria-label': p.label }, [cv, h('span', { text: p.label })]);
        });
        var cancel = h('button.ghost', { onclick: function () { pick(null); } }, ['等一下']);
        // v0.7.3：面板下方說明用定稿 dialog_panel 的第一句（D_C04_KD_WEED_PANEL）；水草盆還是程式畫的佔位圖
        var pl = pz.dialog_panel && (G().data.dialogs || {})[pz.dialog_panel];
        var note = (pl && pl[0] && pl[0].text) || '看根和葉子，長在水的哪裡。';
        var box = h('div.win.panel.plant-panel', {}, [
          h('p.plant-title', { text: (slot.label || '水草槽') + '：要放哪一盆？' }),
          h('p.plant-text', { text: slot.text || '' }),
          h('div.plant-pots', {}, pots),
          h('p.plant-note', { text: note }),   // v0.7.3：說明後面不再加「水草盆是暫用的圖」那句（稽核／smoke_c04 C2）
          h('div.row.end', {}, [cancel])
        ]);
        handle = J.UI.open(box, { label: (slot.label || '水草槽') + '：要放哪一盆？', onClose: function () { if (!done) resolve(null); }, focus: pots[0] || cancel });
      });
    }

    /** v0.7.4 第 5 章 M2 掛工具：掛鉤的影子＋背包裡還沒掛的工具（圖是程式畫的佔位圖），選一件。回傳 Promise（工具 id 或 null） */
    hangAsk(hw, hook, bag) {
      var h = J.UI.h, title = (hw.slot || '掛鉤') + ' ' + hook.n + '：要' + (hw.verb || '掛') + '哪一' + (hw.unit || '件') + '？', plain = hw.clue !== undefined;   // v0.7.11：hw.clue 有寫＝線索是文字（價錢牌黑板），不畫影子
      return new Promise(function (resolve) {
        var done = false, handle;
        var pick = function (v) { done = true; handle.close(); resolve(v); };
        var artOf = function (id, shadow) {   // v0.7.13 hang.tools[].art／art_shadow＝這件自己的圖鍵（第 6 章漂流木）；沒寫照舊 ui_hd1_*
          var tl = (hw.tools || []).filter(function (t) { return t.id === id; })[0] || {};
          return (shadow ? tl.art_shadow : tl.art) || (shadow ? 'ui_hd1_shadow_' : 'ui_hd1_tool_') + id;
        };
        var pic = function (shape, shadow) {
          var cv = document.createElement('canvas'); cv.width = 96; cv.height = 96; drawToolPic(cv.getContext('2d'), shape, 96, 96, shadow);
          // v0.7.12：正式圖載到就蓋掉佔位圖（底色留淺色紙，黑影子才看得清楚）
          var ak = artOf(shape, shadow), url = J.Assets.has(ak) ? J.Assets.resolveUrl(J.Assets.info(ak).file) : null;
          if (url) {
            var im = document.createElement('img');
            im.onload = function () { var c2 = cv.getContext('2d'); c2.fillStyle = '#f3ead8'; c2.fillRect(0, 0, 96, 96); c2.drawImage(im, 0, 0, 96, 96); };
            im.src = url;
          }
          cv.setAttribute('aria-hidden', 'true'); return cv;
        };
        var tools = bag.map(function (t) { return h('button.plant-pot', { onclick: function () { pick(t.id); }, 'aria-label': t.name }, plain ? [h('span', { text: t.name })] : [pic(t.id, false), h('span', { text: t.name })]); });
        var cancel = h('button.ghost', { onclick: function () { pick(null); } }, ['等一下']);
        var box = h('div.win.panel.plant-panel', {}, [
          h('p.plant-title', { text: title }),
          h('div.hang-clue', {}, [   // v0.7.11：影子圖和文字排成一行，矮畫面才放得下
            plain ? null : h('div.plant-pots.hang-shadow', {}, [h('div.plant-pot', { 'aria-hidden': 'true' }, [pic(hook.tool, true), h('span', { text: '影子' })])]),
            h('p.plant-text', { text: (plain ? hw.clue : '影子：') + hook.shadow })
          ]),
          h('div.plant-pots', {}, tools),
          h('p.plant-note', { text: hw.panel_note || '' }),
          h('div.row.end', {}, [cancel])
        ]);
        handle = J.UI.open(box, { label: title, onClose: function () { if (!done) resolve(null); }, focus: tools[0] || cancel });
      });
    }

    v06At(x, y) {
      var st = G().state;
      var o = (this.v06Objs || []).filter(function (r) { return r.data.y === y && (r.data.x === x || (r.kind === 'pztrack' && r.data.x + 1 === x)); })[0];   // 台車軌道起點佔兩格
      if (!o) return null;
      if (o.kind === 'rest') return { kind: 'rest', rest: o.data };
      if (o.kind === 'lamp') return { kind: 'pzlamp', pz: o.pz, lamp: o.data };
      if (o.kind === 'reset') return { kind: 'pzreset', pz: o.pz };
      if (o.kind === 'lever') return { kind: 'pzlever', pz: o.pz };
      if (o.kind === 'rhythm') return { kind: 'pzrhythm', pz: o.pz };
      if (o.kind === 'pzslot') return { kind: 'pzslot', pz: o.pz, slot: o.data };
      if (o.kind === 'pzsrc') return { kind: 'pzsrc', pz: o.pz, src: o.data };
      if (o.kind === 'pztrack') return { kind: 'pztrack', pz: o.pz, track: o.data };
      // B4 整合3（審查 S-1）：隱藏區打開後障礙格就是一般可走格，不再攔截成「再調查」（以前點那格會播 dialog_again、走不過去）
      if (o.kind === 'hidden' && !J.Puzzle.hiddenOpen(st, o.hidden)) return { kind: 'hidden', hidden: o.hidden };
      if (o.kind === 'base' && o.data.dialog) return { kind: 'note', note: { x: o.data.x, y: o.data.y, label: '燈座的底座', dialog: o.data.dialog } };   // 01b：空燈座
      return null;
    }

    /** 迷宮休息點：這一層野怪全部重生（頭目、精英不重生） */
    respawnAll() {
      var self = this, n = 0;
      (this.monsters || []).forEach(function (mob) {
        if (mob.active || J.Puzzle.respawnMode(self.map, mob.spawn, mob.mon) === 'never') return;
        self.placeMonster(mob, false); n++;
      });
      this.respawnCount = n;   // 測試用
      return n;
    }

    /** 跟隨夥伴（阿哲）：排在阿咕後面一列，不參戰 */
    buildFollowers() {
      var self = this, g = G();
      (this.followers || []).forEach(function (f) { if (f.img) f.img.destroy(); if (f.shadow) f.shadow.destroy(); });
      this.followers = [];
      this.trail = [];
      if (this.raft && J.MapInfo.onRaft(this.map, this.p.tx, this.p.ty)) return;
      J.Puzzle.followers(g.state, g.data.quests).slice(0, 2).forEach(function (fid, i) {
        var ni = g.npcIndex[fid];
        if (!ni) return;
        var key = ni.npc.sprite || 'npc_unknown', tk = J.Assets.texKey(key);
        if (!self.textures.exists(tk)) return;
        // v0.6.7（老闆 2026-12-12「NPC 要有走路的動作」）：以前是單張 image 滑過去；改成 sprite，移動時播走路圖、停下來站姿＋呼吸（updateMotionFx）
        self.ensureWalkAnims(tk, key);
        var img = self.add.sprite(self.pet.x, self.pet.y, tk, self.npcIdleFrame(key, 'down')).setOrigin(0.5, 1);
        // 上岸重新排隊，從主角身旁出現，不沿著水上的舊路追過來。
        if (self.raft) {
          var x = self.p.tx, y = self.p.ty;
          var d = [DIRS.left, DIRS.right, DIRS.down, DIRS.up].filter(function (v) {
            return self.walkable(x + v[0], y + v[1]) && !J.MapInfo.onRaft(self.map, x + v[0], y + v[1]);
          })[i] || [0, 0];
          img.setPosition((x + d[0] + 0.5) * T, (y + d[1] + 1) * T).setDepth((y + d[1] + 1) * T - 0.2);
        }
        self.followers.push({ id: fid, img: img, key: key, lag: 14 * (i + 1), facing: 'down', still: 0, sy0: img.scaleY || 1, bp: 2600, bph: 700 * i });
      });
    }
    refreshFollowers() { if (this.pet) this.buildFollowers(); }
    /** 這一格站著的跟隨夥伴 id（只算現在有委託可以接或推理的，見 game.js G.followerQuest）；沒有回 null */
    followerAt(x, y) {
      var g = G(), hit = (this.followers || []).filter(function (f) {
        return f.img && Math.floor(f.img.x / T) === x && Math.floor((f.img.y - 1) / T) === y && g.followerQuest && g.followerQuest(f.id);
      })[0];
      return hit ? hit.id : null;
    }
    updateFollowers() {
      var pet = this.pet, tr = this.trail;
      // 竹筏地圖：阿咕整隻走上岸之後才開始記路線，不然夥伴會停在木板邊緣、看起來踩在空竹筏上
      if (this.raft) for (var c = 0; c < 4; c++) if (J.MapInfo.onRaft(this.map, Math.floor((pet.x + (c & 1 ? 20 : -20)) / T), Math.floor((pet.y - (c & 2 ? T - 4 : 1)) / T))) return;
      var last = tr[tr.length - 1];
      if (!last || Math.abs(last.x - pet.x) + Math.abs(last.y - pet.y) > 2) { tr.push({ x: pet.x, y: pet.y }); if (tr.length > 60) tr.shift(); }
      this.followers.forEach(function (f) {
        var p = tr[Math.max(0, tr.length - 1 - f.lag)] || { x: pet.x, y: pet.y };
        var dx = (p.x - f.img.x) * 0.25, dy = (p.y - f.img.y) * 0.25;
        f.img.x += dx; f.img.y += dy;
        f.img.setDepth(f.img.y - 0.2);
        f.moved = Math.abs(dx) + Math.abs(dy);   // v0.6.7：這一格移動了幾像素（updateMotionFx 用來決定播走路圖或站姿）
        if (f.moved > 0.35) { f.dx = dx; f.dy = dy; }
      });
    }

    /** 第三批：柵門開關（委託完成＝打開，那一格可以走）；委託完成後 game.js 會呼叫 */
    refreshGates() {
      var self = this, g = G();
      (this.gates || []).forEach(function (gt) {
        var closed = !g.gateOpen(gt.data);
        gt.closed = closed;
        // v0.7.4 solid_open：開了以後仍然擋路、只換圖（K06 大螃蟹機關停機後腳收起來、留在原地）
        if (closed || gt.data.solid_open) self.blocked[gt.data.x + ',' + gt.data.y] = true; else delete self.blocked[gt.data.x + ',' + gt.data.y];
        // v0.7.9 gates[].open_hide：背景已經畫好洞口或路口的地方（T06 坑道口、後山小徑），打開後不再疊一張開著的門；關著照舊畫柵門
        if (!closed && gt.data.open_hide) { gt.img.setVisible(false); return; }
        // 整合5（O-2 照 A）：有正式圖時打開的門畫成暗門洞（open 圖），沒有圖照舊整個拿掉
        var gk = self.gateKey(gt.data, closed);
        if (gk) { gt.img.setTexture(J.Assets.texKey(gk)).setVisible(true); return; }
        gt.img.setVisible(closed);
      });
      // v0.7.2 上鎖出口擋門圖：出口條件（requires）不成立時顯示，成立後拿掉（接下委託時 game.js 也會呼叫 refreshGates）
      this.refreshLockArts();
    }

    /** 原地切換測試模式：同步門圖、光圈和碰撞，不重開場景或寫入機關進度。 */
    refreshPassages() {
      this.refreshGates();
      this.refreshV06();
      if (this.pushes) { this.pushBlockers(); this.refreshPush(); }
    }

    /** 第三批（GDD 7.3 C15）：NPC 被說話時轉向主角（8 方向；走路圖每列中間那格是站姿） */
    faceNpc(npcData) {
      var n = (this.npcs || []).filter(function (o) { return o.data === npcData; })[0];
      if (n && !npcData.virtual) n.talkStill = true;   // 說話時立正不動（老闆 2026-12-14）；沒有轉向圖格的 NPC 也停
      if (!n || !this.p || npcData.virtual) return null;
      var dir = J.Move8.npcTalkFacing(npcData, this.p);
      var key = npcData.sprite || 'npc_unknown', tk = J.Assets.texKey(key);
      if (!dir || !this.textures.exists(tk) || !this.textures.get(tk).has(this.npcIdleFrame(key, dir))) return null;
      // 同一輪互動重複轉向也保留第一次的站姿圖格（缺方向圖格時用）。
      if (!n.talkRest) n.talkRest = { facing: J.Move8.npcRestFacing(npcData, true), frame: n.img.frame.name };
      n.img.setFrame(this.npcIdleFrame(key, dir));
      n.facing = dir;
      return dir;
    }

    /** 等 UI、busy、戰鬥都解除；只回復 faceNpc 標記的 NPC，不碰移動狀態。 */
    restoreNpcFacing() {
      var self = this;
      (this.npcs || []).forEach(function (n) {
        if (n.talkStill) delete n.talkStill;
        if (!n.talkRest) return;
        var rest = n.talkRest, key = n.data.sprite || 'npc_unknown';
        var tk = J.Assets.texKey(key), frame = self.npcIdleFrame(key, rest.facing);
        n.img.setFrame(self.textures.exists(tk) && self.textures.get(tk).has(frame) ? frame : rest.frame);
        n.facing = rest.facing;
        delete n.talkRest;
      });
    }

    /** 第三批：阿咕站的格子（跟在主角後面；和主角同一格時也算） */
    petTile() { return this.pet ? { x: Math.floor(this.pet.x / T), y: Math.floor((this.pet.y - 1) / T) } : null; }

    setChestOpen(id) {
      var self = this;
      this.chests.forEach(function (c) {
        if (c.data.id === id) {
          var ck = self.chestKey(c.data, true);   // 整合5：台北章四種寶箱的打開圖
          if (ck) { c.img.setTexture(J.Assets.texKey(ck)); self.sparkle(c.img.x, c.img.y - T / 2, 0xffd34d); }
          else if (self.chestArt) { c.img.setTexture(J.Assets.texKey('chest_open')); c.img.setScale((T * 1.05) / c.img.height); self.sparkle(c.img.x, c.img.y - T / 2, 0xffd34d); }
          else { c.img.setFrame(self.frameOf('chest_open')); self.sparkle(c.img.x + T / 2, c.img.y - T / 2, 0xffd34d); }
        }
      });
    }

    updateLamps() {
      var self = this, st = G().state;
      this.lamps.forEach(function (l) {
        var lit = !!st.lamps[l.data.subject];
        var was = l.img.frame.name === self.frameOf('lamp_on');
        l.img.setFrame(self.frameOf(lit ? 'lamp_on' : 'lamp_off'));
        if (lit && !was) self.sparkle(l.img.x, l.img.y - T * 1.3, 0xfff3a0);
        // 點亮的燈（maps.js lamps；四年級切片沒有）：柔和的圓形暖光
        if (lit && !l.glow) l.glow = self.addGlow(l.img.x, l.img.y - T * 1.45, 1.1);
        if (!lit && l.glow) { self.removeGlow(l.glow); l.glow = null; }
      });
    }

    /** sprites.js 有這張圖、而且真的載入成功（不是佔位圖） */
    hasArt(key) { return J.Assets.has(key) && this.textures.exists(J.Assets.texKey(key)) && !J.Assets.isPlaceholder(this, key); }
    /** 整合5：有正式圖就回傳它的材質鍵，沒有就回傳程式畫的佔位材質（ui:*48） */
    artOr(key, fallback) { return this.map && this.map.kind && this.hasArt(key) ? J.Assets.texKey(key) : fallback; }
    /** 台北章寶箱的正式圖鍵名（chest_<kind>_closed／open）；不是 v0.6 地圖或沒有圖回傳 null */
    chestKey(c, open) { var k = 'chest_' + ((c && c.kind) || 'normal') + '_' + (open ? 'open' : 'closed'); return this.map && this.map.kind && this.hasArt(k) ? k : null; }
    /** 門的正式圖鍵名：code（密碼門）、bars（鐵柵）、fence（木柵）；其他 kind 用鐵門 iron */
    /** v0.7.2 這張地圖用礦坑版物件（maps 的 obj_art: 'mine'；ND1、ND2） */
    mineArt() { return !!(this.map && this.map.kind && this.map.obj_art === 'mine'); }
    /** v0.7.2 礦坑地圖而且有這張圖 → 它的材質鍵；不然回傳 fallback（其他地圖照舊） */
    mineKey(key, fallback) { return this.mineArt() && this.hasArt(key) ? J.Assets.texKey(key) : fallback; }
    /** v0.7.3 WL2 推石物件（maps 的 obj_art: 'wl2'）：這張地圖用 wl2 版、圖也載到了才回圖鍵，否則回 fallback（照舊色塊） */
    wl2Key(key, fallback) { return this.map && this.map.kind && this.map.obj_art === 'wl2' && this.hasArt(key) ? J.Assets.texKey(key) : fallback; }
    /** 拉桿（puzzles 的 reset／lever）：礦坑用 obj_mine_lever_*，其他照舊 obj_lever_*（沒有圖用 ui:lever_*48） */
    leverKey(down) {
      return down ? this.mineKey('obj_mine_lever_down', this.artOr('obj_lever_down', 'ui:lever_down48'))
        : this.mineKey('obj_mine_lever_up', this.artOr('obj_lever_up', 'ui:lever_up48'));
    }
    /** v0.7.2 暗門蓋板材質鍵陣列（hidden[].covers；lit_when 成立後用 covers_lit）；資料沒寫或圖不齊回傳 null（照舊用障礙圖） */
    hiddenCovers(hd) {
      var self = this, list = (this.lit && this.lit.on && hd.covers_lit) || hd.covers;
      if (!list || !list.length || !this.map || !this.map.kind || !list.every(function (k) { return self.hasArt(k); })) return null;
      return list.map(function (k) { return J.Assets.texKey(k); });
    }
    refreshCover(o) { var cv = this.hiddenCovers(o.hidden); if (cv && cv[o.coverIdx] && o.img.texture.key !== cv[o.coverIdx]) o.img.setTexture(cv[o.coverIdx]); }
    /** v0.7.4 燈座圖鍵前綴：puzzles[].lamp_art（例 KD1 排水閘門 'obj_valve'）；沒寫照舊 obj_lamp_base */
    lampArt(pz) { return (pz && pz.lamp_art) || 'obj_lamp_base'; }
    lampKey(pz, lit, lamp) {
      // v0.7.13 lamps[].art_dark／art_lit＝這一座自己的暗、亮圖（第 6 章踏板每塊刻的月亮不同、鏡子轉好後朝向不同）；圖沒載到退回下面的共用圖
      var own = lamp && lamp.art_dark ? (lit ? lamp.art_lit || lamp.art_dark : lamp.art_dark) : null;
      if (own && this.hasArt(own)) return J.Assets.texKey(own);
      if (pz && pz.lamp_art) return this.artOr(pz.lamp_art + (lit ? '_on' : '_off'), lit ? 'ui:lamp_on48' : 'ui:lamp_off48');
      return lit ? this.artOr('obj_lamp_base_on', 'ui:lamp_on48') : this.artOr('obj_lamp_base_off', 'ui:lamp_off48');
    }
    /** v0.7.4 小咚鏘播放台：示範播放時 1→2→3 每格 150ms 循環，播完回 0（靜止）；沒有正式圖時不動 */
    drumPlay(pz, on) {
      var self = this, o = (this.v06Objs || []).filter(function (r) { return r.kind === 'rhythm' && r.pz === pz; })[0];
      if (!o) return;
      if (o.drumEv) { o.drumEv.remove(false); o.drumEv = null; }
      if (!DRUM_ART.every(function (k) { return self.hasArt(k); }) || !this.map.kind) return;
      var f = 0;
      if (on) o.drumEv = this.time.addEvent({ delay: 150, loop: true, callback: function () { f = f % 3 + 1; o.img.setTexture(J.Assets.texKey(DRUM_ART[f])); } });
      else o.img.setTexture(J.Assets.texKey(DRUM_ART[0]));
      this.drumLog = (this.drumLog || []).concat([pz.id + ':' + (on ? 'on' : 'off')]);   // 測試用
    }
    gateKey(gt, closed) {
      var kind = ({ code: 'code', bars: 'bars', fence: 'fence', iron: 'iron', mine: 'mine_bars', water: 'water' })[gt && gt.kind] || 'iron';
      // v0.7.4：gates[].art＝這一格指定的圖（例 YD1 滲水池整區切片 gate_water_yd1_<i>），關／開各一張；圖沒載到退回門種的圖
      // v0.7.4：art_closed／art_open＝兩態各指定一張圖（例 K06 大螃蟹 obj_c03_crab_machine_on／_off）
      if (gt && gt.art_closed) { var ak = closed ? gt.art_closed : (gt.art_open || gt.art_closed); return this.map && this.map.kind && this.hasArt(ak) ? ak : null; }
      var k = gt && gt.art && this.hasArt(gt.art + '_closed') ? gt.art + '_' + (closed ? 'closed' : 'open') : 'gate_' + kind + '_' + (closed ? 'closed' : 'open');
      return this.map && this.map.kind && this.hasArt(k) ? k : null;
    }

    // ---------------------------------------------------------------- 招牌（商店、旅店門口上方）
    buildSigns() {
      var self = this;
      this.signs = [];
      J.MapInfo.signSpots(this.map).forEach(function (sg) {
        var key = 'sign_' + sg.kind, img;
        if (self.hasArt(key) && !sg.custom) img = self.add.image(sg.x * T + T / 2, (sg.y + 1) * T, J.Assets.texKey(key)).setOrigin(0.5, 1).setScale(1.15);
        else img = self.add.image(sg.x * T + T / 2, (sg.y + 1) * T, self.textSign(sg.kind, sg.text)).setOrigin(0.5, 1);
        img.setDepth((sg.y + 1) * T + 2);
        self.signs.push({ spot: sg, img: img });
      });
    }

    /**
     * v0.9.6（47 號 B05）慈護宮正殿：站到供桌、拜墊附近時，鏡頭往上移，讓神像露在 HUD 下面（神像在地圖最上方，鏡頭跟著主角時看不到）。
     * 鏡頭上緣對準神像上方一點（不超出地圖），主角仍在畫面裡；離開供桌一帶慢慢回到正常跟隨。
     */
    shrineCamera() {
      var st = this.map.statue, cam = this.cameras.main;
      if (!st && this.map.cam_up) this.liftCamera();
      if (!st || !this.player || !cam) return;
      var want = 0;
      if (this.p && this.p.ty <= st.y + 7) {
        var viewH = cam.worldView.height || (cam.height / (cam.zoom || 1));
        var top = Math.max(0, (st.y - 4.5) * T);   // 神像腳底在 (st.y+1)*T、約 3 格高；上緣再多留一點給 HUD
        // 鏡頭上緣＝top，但主角的腳要留在畫面裡（離下緣至少 1.2 格）
        want = Math.max(0, Math.min(this.player.y - (top + viewH / 2), viewH / 2 - T * 1.2));
      }
      var cur = cam.followOffset.y;
      if (Math.abs(cur - want) > 0.5) cam.setFollowOffset(0, cur + (want - cur) * 0.15);
      else if (cur !== want) cam.setFollowOffset(0, want);
      this.shrineCamOffset = cam.followOffset.y;   // 測試用
    }

    /**
     * v0.7.15 手機橫放：狀態卡蓋住牆上的招牌、站名、展示櫃 → 主角站到附近時鏡頭往上移，讓它露在狀態卡下面。
     * 地圖資料 cam_up：[{ area: [x, y, 寬, 高]（格）, top: 要露出來的東西上緣（格，可以有小數） }]；沒寫的地圖不受影響。
     * 只在橫放、有搖桿、狀態卡疊在畫布上時才動（電腦與直放照舊）。主角的腳離畫面下緣至少 2 格，不會壓到提示按鈕；
     * 站在搖桿或 A／B 鍵那一側時，留在按鍵上方。離開範圍慢慢回到原本的跟隨位置。
     */
    liftCamera() {
      var cam = this.cameras.main, p = this.p, hud = this.hudPxV || 0, W = this.scale.width, H = this.scale.height;
      if (!cam || !p || !this.player || this.pushCamOn) return;
      var spot = hud > 0 && W > H ? this.map.cam_up.filter(function (o) {
        return p.tx >= o.area[0] && p.ty >= o.area[1] && p.tx < o.area[0] + o.area[2] && p.ty < o.area[1] + o.area[3];
      })[0] : null;
      if (!spot && !this.liftCamOn) return;
      if (spot && (cam.deadzone || !this.liftCamOn)) cam.setDeadzone();   // 大地圖的跟隨死區會讓鏡頭偏一格：先拿掉，回到原位再設回來（換地圖重建場景時死區會再出現，所以看死區本身，不只看旗標）
      if (!this.liftCamOn) this.liftBody(true);
      this.liftCamOn = true;
      var base = this.viewMid || 0, want = base, cur = cam.followOffset.y;
      if (spot) {
        var sx = this.player.x - cam.worldView.x, side = this.padSides || [0, W];
        var low = sx < side[0] + T / 2 || sx > side[1] - T / 2 ? H - (this.padPx || 0) - 4 : H - T * 2;   // 主角的腳最低可以到哪裡
        want = Math.max(base, Math.min(this.player.y - (spot.top * T - hud - 6), low) - H / 2);
      }
      var ox = this.map.cam_side ? cam.followOffset.x : 0;   // 同一張圖也寫了 cam_side：左右由 sideCamera 管，這裡不動
      if (Math.abs(cur - want) > 0.5) { cam.setFollowOffset(ox, cur + (want - cur) * 0.15); return; }
      cam.setFollowOffset(ox, want);
      if (!spot) { this.liftCamOn = false; this.liftBody(false); if (this.bigMap) cam.setDeadzone(T * 2, T * 1.5); }
    }
    /**
     * v0.7.17（第 3 章連走第 4、12 條）：站在這幾格時鏡頭往左讓，主角和旁邊的門、閘門名字放在狀態卡與小地圖中間露出來的地方，不被狀態卡蓋住。
     * 地圖資料 cam_side：[[x, y, 寬, 高]]（格）；沒寫的地圖不受影響。直放時狀態卡不擋（openShiftX＝0），不會動。離開範圍慢慢回到原本的跟隨位置。
     */
    sideCamera() {
      var cam = this.cameras.main, p = this.p;
      if (!cam || !p || !this.player || this.pushCamOn || this.lookTween) return;
      var spot = this.map.cam_side.some(function (a) { return p.tx >= a[0] && p.ty >= a[1] && p.tx < a[0] + a[2] && p.ty < a[1] + a[3]; });
      if (!spot && !this.sideCamOn) return;
      if (spot && cam.deadzone) cam.setDeadzone();   // 大地圖的跟隨死區會讓鏡頭偏兩格：先拿掉，回到原位再設回來（同 liftCamera）
      this.sideCamOn = true;
      var want = spot ? this.openShiftX() : 0, cur = cam.followOffset.x;
      if (Math.abs(cur - want) > 0.5) { cam.setFollowOffset(cur + (want - cur) * 0.15, cam.followOffset.y); return; }
      cam.setFollowOffset(want, cam.followOffset.y);
      if (!spot) { this.sideCamOn = false; if (this.bigMap) cam.setDeadzone(T * 2, T * 1.5); }
    }
    /** 鏡頭上移時主角在畫面下半：body 加 cam-up，提示訊息改放左上的狀態卡上面（style.css），不蓋住主角 */
    liftBody(on) { var b = document.body; if (b) b.classList.toggle('cam-up', on); }

    /**
     * v0.7.0（手機實測 P3）直式畫面只有 10 格寬，推物房間看不到壓力板（迷宮沒有小地圖）：
     * 主角在推物謎題範圍裡、畫布是直式 → 鏡頭慢慢拉遠並對準「全部物件＋目標格」（PushPuzzle.camPlan，下限 PUSH_ZMIN），
     * 離開範圍慢慢回到 1 倍與原本的跟隨位置。橫式、桌機（畫布 960×540）不動。
     */
    pushCamera() {
      if ((!this.pushes && !this.rhythmPzs) || !this.cameras) return;
      var cam = this.cameras.main, p = this.p;
      if (!cam || !p || !this.player || this.map.statue) return;
      var W = this.scale.width, H = this.scale.height, oy0 = this.viewMid || 0;
      var plan = W < H ? J.PushPuzzle.camPlan(this.pushes, p.tx, p.ty, W, H - (this.padPx || 0) - (this.hudPxV || 0), PUSH_ZMIN, T) : null;
      var rv = plan ? null : this.rhythmView();   // v0.7.11 節奏地板（有搖桿）：同一套拉遠，對準譜板和搖桿之間的空位
      if (rv) plan = rv.plan;
      if (!plan && !this.pushCamOn) return;
      if (plan && !this.pushCamOn) cam.setDeadzone();   // 大地圖的跟隨死區會讓鏡頭偏一格：拉遠時先拿掉
      this.pushCamOn = true;
      if (!!rv !== !!this.rhythmCamOn) { this.rhythmCamOn = !!rv; if (!rv) this.fitView(true); }   // 踏板靠近地圖邊緣：拉遠時先不限制鏡頭範圍，離開就設回來
      var z = plan ? plan.z : 1, ox = plan ? this.player.x - plan.cx : 0, oy = plan ? this.player.y - (plan.cy - oy0 / z) : oy0;
      if (rv) { if (cam.useBounds) cam.removeBounds(); ox = this.player.x - (plan.cx - rv.dx / z); oy = this.player.y - (plan.cy - rv.dy / z); }
      var fo = cam.followOffset, k = 0.15;
      if (Math.abs(cam.zoom - z) < 0.004 && Math.abs(fo.x - ox) < 0.5 && Math.abs(fo.y - oy) < 0.5) {
        cam.setZoom(z); cam.setFollowOffset(ox, oy);
        if (!plan) { this.pushCamOn = false; if (this.bigMap) cam.setDeadzone(T * 2, T * 1.5); }
      } else { cam.setZoom(cam.zoom + (z - cam.zoom) * k); cam.setFollowOffset(fo.x + (ox - fo.x) * k, fo.y + (oy - fo.y) * k); }
      this.pushCamZoom = plan ? plan.z : 1;   // 測試用：目標倍率
    }

    /**
     * v0.9.6 站名小牌：白底藍字。用同一個畫布量字寬再畫，框寬＝字寬＋左右各 5px（不會切字）。
     * 畫布用 2 倍解析度畫（res），顯示時縮回 1 倍，字比較清楚。回傳 { key, textW, boxW, res }（textW、boxW 是 1 倍的像素）
     */
    stationLabelTexture(name, px) {
      // px：字級（沒給＝原本站名小牌的 13px）。第 3 章燈座名牌用 20px（專案規定字級至少 20px），框高跟著字放大
      var fs = px || 13, res = 2, padX = px ? 7 : 5, h = px ? Math.round(fs * 1.4) : 19;
      var font = 'bold ' + fs + 'px "Microsoft JhengHei","PingFang TC","Noto Sans TC",sans-serif';
      var key = 'ui:stationlabel:' + name + (px ? ':' + fs : '');
      var m = document.createElement('canvas').getContext('2d'); m.font = font;
      var textW = Math.ceil(m.measureText(name).width), boxW = textW + padX * 2;
      if (!this.textures.exists(key)) {
        var c = document.createElement('canvas'); c.width = boxW * res; c.height = h * res;
        var g = c.getContext('2d'); g.scale(res, res);
        g.fillStyle = '#f4f4f0'; g.fillRect(0, 0, boxW, h);
        g.font = font; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#1e4a8a';
        g.fillText(name, padX, h / 2 + 1);   // 從左邊 padX 開始畫，整行都在框裡
        this.textures.addCanvas(key, c);
      }
      return { key: key, textW: textW, boxW: boxW, res: res };
    }

    /** v0.9.5 地標匾額：紅底金字、金色外框（比照店家招牌的大小，字橫寫；不畫神像、不畫香火） */
    plaqueTexture(text, boxW, boxH) {
      // boxW、boxH（像素）＝背景上空白匾額的大小：照這個大小畫（字的大小跟著高度）；沒給時依字數自動決定
      var bw = Math.round(boxW || 0), bh = Math.round(boxH || 0);
      var key = 'ui:plaque:' + text + ':' + bw + 'x' + bh;
      if (this.textures.exists(key)) return key;
      var fs = bh ? Math.max(12, Math.min(26, Math.round(bh * 0.66))) : 15;
      var font = 'bold ' + fs + 'px "Microsoft JhengHei","PingFang TC","Noto Sans TC",sans-serif';
      var m = document.createElement('canvas').getContext('2d'); m.font = font;
      var w = Math.max(bw, Math.ceil(m.measureText(text).width) + 22), h = Math.max(bh, fs + 11);
      var c = document.createElement('canvas'); c.width = w; c.height = h;
      var g = c.getContext('2d');
      g.fillStyle = '#3a1208'; g.fillRect(0, 0, w, h);                 // 深色外緣
      g.fillStyle = '#e0b040'; g.fillRect(1, 1, w - 2, h - 2);         // 金框
      g.fillStyle = '#9e1a14'; g.fillRect(4, 4, w - 8, h - 8);         // 紅底
      g.fillStyle = '#b82a20'; g.fillRect(4, 4, w - 8, 3);             // 上緣亮一點
      g.fillStyle = '#f4d27a'; g.fillRect(2, 2, 2, 2); g.fillRect(w - 4, 2, 2, 2); g.fillRect(2, h - 4, 2, 2); g.fillRect(w - 4, h - 4, 2, 2);
      g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
      // 匾額寬、字少（「慈護宮」）時一個字一個字平均排開，像真的橫匾；不然整行置中
      var chars = text.split(''), spread = bw && chars.length <= 4 && fs * chars.length * 1.5 < w;
      var gap = spread ? Math.min(fs * 1.9, (w - 16) / chars.length) : 0;
      chars.forEach(function (ch, i) {
        var cx = spread ? w / 2 + (i - (chars.length - 1) / 2) * gap : null;
        if (!spread && i > 0) return;
        var t = spread ? ch : text, x = spread ? cx : w / 2;
        g.lineWidth = 3; g.strokeStyle = '#4a0c06'; g.strokeText(t, x, h / 2 + 1);
        g.fillStyle = '#ffd95a'; g.fillText(t, x, h / 2 + 1);
      });
      this.textures.addCanvas(key, c);
      return key;
    }

    /** v0.7.4 刻在石框裡的門額字（K02「海門天險」）：背景已畫好空石框，這裡只畫字（深色刻字＋右下一道亮邊），
     *  照內框大小 1:1 畫（畫面是 960×540 的像素圖，放大縮小都會糊）；rtl＝右到左排（最右邊是第一個字） */
    stonePlaqueTexture(text, boxW, boxH, rtl) {
      var w = Math.max(8, Math.round(boxW || 0)), h = Math.max(8, Math.round(boxH || 0));
      var key = 'ui:stoneplaque:' + text + ':' + w + 'x' + h + (rtl ? ':rtl' : '');
      if (this.textures.exists(key)) return key;
      var chars = text.split('');
      if (rtl) chars.reverse();
      var cw = w / chars.length, fs = Math.max(8, Math.min(h - 2, Math.floor(cw) + 1));
      var c = document.createElement('canvas'); c.width = w; c.height = h;
      var g = c.getContext('2d');
      g.font = 'bold ' + fs + 'px "Microsoft JhengHei","PingFang TC","Noto Sans TC",sans-serif';
      g.textAlign = 'center'; g.textBaseline = 'middle';
      chars.forEach(function (ch, i) {
        var x = Math.round(cw * (i + 0.5)), y = Math.round(h / 2) + 1;
        g.fillStyle = 'rgba(255,246,228,0.75)'; g.fillText(ch, x + 1, y + 1);   // 刻痕下緣的亮邊
        g.fillStyle = '#2a170e'; g.fillText(ch, x, y);
      });
      this.textures.addCanvas(key, c);
      return key;
    }

    /** v0.7.4：有 requires 的匾額（K02 門額：委託 M6 完成才回到城門上）依條件顯示；進圖、讀檔、委託完成後 refreshMarkers 都會叫 */
    refreshPlaques() {
      var g = G();
      (this.plaques || []).forEach(function (pq) {
        if (pq.spot.requires === undefined) return;
        pq.img.setVisible(!!J.Puzzle.cond(g.state, g.data.quests, pq.spot.requires));
      });
    }

    /** v0.9.5 走進地標範圍（例如金包里慈護宮廟前）：跳出地名提示；同一個地標要走出去再進來才會再跳 */
    checkLandmark() {
      var lm = J.MapInfo.landmarkAt(this.map, this.p.tx, this.p.ty);
      if (lm === this.landmarkNow) return;
      this.landmarkNow = lm;
      if (!lm) return;
      J.HUD.mapBanner(lm.name, 'place-banner');
      var g = G(); g.landmarkLog = (g.landmarkLog || []).concat([lm.name]).slice(-20);   // 測試用
    }

    /** 沒有招牌圖時：木頭招牌＋文字 */
    textSign(kind, text) {
      var key = 'ui:signtext:' + kind + ':' + text;   // v0.9.3 各地旅店的招牌字不一樣，貼圖要分開
      if (this.textures.exists(key)) return key;
      var c = document.createElement('canvas'); c.width = 64; c.height = 34;
      var g = c.getContext('2d');
      g.fillStyle = '#2a1e22'; g.fillRect(0, 2, 64, 30);
      g.fillStyle = '#b07a4a'; g.fillRect(2, 4, 60, 26);
      g.fillStyle = '#d09a62'; g.fillRect(2, 4, 60, 4);
      g.fillStyle = '#5a3a22'; g.fillRect(14, 0, 3, 4); g.fillRect(47, 0, 3, 4);
      g.fillStyle = '#fffbe8'; g.font = 'bold 18px "Microsoft JhengHei","PingFang TC","Noto Sans TC",sans-serif';
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 32, 19);
      this.textures.addCanvas(key, c);
      return key;
    }

    // ---------------------------------------------------------------- 燈光：程式繪製的圓形暖色放射漸層（加法混合、輕微呼吸）
    /** 光暈貼圖。color：'#rrggbb'（v0.9.3 藍水晶、紫水晶、祭壇）；沒有給＝原本的暖色 */
    glowTexture(color) {
      var rgb = J.MapInfo.glowRgb(color);
      var key = rgb ? 'ui:glow:' + rgb.join(',') : 'ui:glow';
      if (this.textures.exists(key)) return key;
      var c = document.createElement('canvas'); c.width = c.height = 128;
      var g = c.getContext('2d');
      var gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
      if (rgb) {
        var mix = function (a, k) { return Math.round(a + (255 - a) * k); };   // 中心偏白、外圈是指定的顏色
        gr.addColorStop(0, 'rgba(' + mix(rgb[0], 0.5) + ',' + mix(rgb[1], 0.5) + ',' + mix(rgb[2], 0.5) + ',0.9)');
        gr.addColorStop(0.35, 'rgba(' + rgb.join(',') + ',0.45)');
        gr.addColorStop(0.7, 'rgba(' + rgb.join(',') + ',0.12)');
        gr.addColorStop(1, 'rgba(' + rgb.join(',') + ',0)');
      } else {
        gr.addColorStop(0, 'rgba(255,228,150,0.9)');
        gr.addColorStop(0.35, 'rgba(255,190,90,0.45)');
        gr.addColorStop(0.7, 'rgba(255,150,60,0.12)');
        gr.addColorStop(1, 'rgba(255,140,50,0)');
      }
      g.fillStyle = gr; g.beginPath(); g.arc(64, 64, 64, 0, Math.PI * 2); g.fill();
      this.textures.addCanvas(key, c);
      return key;
    }

    addGlow(x, y, r, color) {
      // v0.7：光暈畫在角色「下面」（地面上的一圈光）。以前畫在最上層（加法混合），洞窟裡暗色的蝙蝠走進光裡會被洗白、看起來像半透明
      var img = this.add.image(x, y, this.glowTexture(color)).setBlendMode(Phaser.BlendModes.ADD).setDepth(GLOW_DEPTH);
      img.__color = color || null;   // 測試用
      var sc = (T * 3 * (r || 1)) / 128;
      img.setScale(sc).setAlpha(0.7);
      // v0.9.6（46 號地圖稽核：M01 #4、#11，M04 #9–#15 的光暈被上層格切成方塊）：
      // 上層格（'U'）是從背景切出來、蓋在角色上面的那一格，地面的光暈（深度 1）被它蓋住就缺一塊。
      // 光暈碰到的每一格上層格，另外在上層格之上（FG_CELL_DEPTH＋1）畫一塊「只裁出那一格」的同一張光暈補回去；
      // 其他地方仍然是地面光暈（角色不會被洗白）。剪影（60000）在補片之上，剪影的判斷只看格子（fgSet），不受光暈影響。
      // 有補片的光暈只做明暗呼吸、不縮放（縮放會讓補片和格子對不齊）。
      var copies = this.glowFgPatches(img, sc);
      img.__fgCopies = copies;
      var targets = [img].concat(copies);
      img.__tw = this.tweens.add(copies.length ? { targets: targets, alpha: 0.5, duration: 1100 + Math.random() * 500, yoyo: true, repeat: -1, ease: 'Sine.inOut' }
        : { targets: img, alpha: 0.5, scale: sc * 0.93, duration: 1100 + Math.random() * 500, yoyo: true, repeat: -1, ease: 'Sine.inOut' });
      (this.glows || (this.glows = [])).push(img);
      return img;
    }

    /** 光暈和上層格重疊的地方：每一格做一塊裁好的補片（同一張光暈貼圖、同位置、同大小），畫在上層格之上。回傳補片陣列 */
    glowFgPatches(img, sc) {
      var self = this, up = this.upperSet || (this.upperSet = J.MapInfo.upperCells(this.map, G().data.tilesets).set);
      var half = 64 * sc, left = img.x - half, top = img.y - half, out = [];
      var x0 = Math.floor(left / T), x1 = Math.floor((img.x + half - 0.001) / T), y0 = Math.floor(top / T), y1 = Math.floor((img.y + half - 0.001) / T);
      for (var cy = y0; cy <= y1; cy++) for (var cx = x0; cx <= x1; cx++) {
        if (!up[cx + ',' + cy]) continue;
        // 這一格在光暈貼圖（128×128）裡的範圍
        var tx = Math.max(0, (cx * T - left) / sc), ty = Math.max(0, (cy * T - top) / sc);
        var tw = Math.min(128, ((cx + 1) * T - left) / sc) - tx, th = Math.min(128, ((cy + 1) * T - top) / sc) - ty;
        if (tw <= 0 || th <= 0) continue;
        var p = self.add.image(img.x, img.y, img.texture.key).setBlendMode(Phaser.BlendModes.ADD).setDepth(FG_CELL_DEPTH + 1)
          .setScale(sc).setAlpha(img.alpha).setCrop(tx, ty, tw, th);
        p.__cell = cx + ',' + cy;   // 測試用
        out.push(p);
      }
      return out;
    }

    /** 拿掉一個光暈（連同上層格上的補片） */
    removeGlow(g) {
      if (!g) return;
      (g.__fgCopies || []).forEach(function (p) { p.destroy(); });
      if (g.__tw) g.__tw.remove();
      this.glows = (this.glows || []).filter(function (x) { return x !== g; });
      g.destroy();
    }

    /**
     * 整合4 D-11：地圖的光（老闆裁示：一張圖一種光）。v3＝夜晚深藍、v2＝黃昏暖色、v1 不套。
     * 一張蓋滿畫面的半透明色調層（不逐格畫、跟畫面不跟鏡頭），在角色、怪物、前景之上、開場黑底之下；HUD 與對話框是網頁元素不受影響。
     * 強度：夜晚 0.55、黃昏 0.22（實測截圖後定），主角和 NPC 仍看得清楚。
     */
    applyMapLight() {
      var LIGHT = { v3: { color: 0x0a1a50, alpha: 0.55 }, v2: { color: 0xff8a30, alpha: 0.22 } };
      // 整合9：有美術背景的地圖（TD1、TD2、TI4），背景本身已經畫了暗光／暖光（美術：坑道 ×0.86、市場暖光）→ 色調層減弱，主角、燈座、寶箱才看得清楚
      // 整合10：外景背景（T07 黃昏、T08 夜晚碼頭）畫的是白天的亮度 → 外景照舊用原本的強度；只有坑道、室內（背景本身已壓暗／暖光）減弱
      if (this.hasBg && this.map.kind !== 'town' && this.map.kind !== 'field') LIGHT = { v3: { color: 0x0a1a50, alpha: 0.35 }, v2: { color: 0xff8a30, alpha: 0.10 } };
      if (this.lightLayer) { this.lightLayer.destroy(); this.lightLayer = null; }
      // B4 整合2：maps.js 標 light_baked（背景本身已畫成黃昏／夜晚，例：T07 v2）而且背景圖真的有載入 → 不蓋色調層；沒載入（格子備援）照舊蓋
      if (this.hasBg && this.map && this.map.light_baked) { this.lightInfo = { light: this.map.light, baked: true }; return null; }
      var L = LIGHT[this.map && this.map.light];
      this.lightInfo = L ? { light: this.map.light, color: L.color, alpha: L.alpha } : null;   // 測試用
      if (!L) return null;
      var W = C.VIEW_W, H = C.VIEW_H;
      this.lightLayer = this.add.rectangle(-W, -H, W * 4, H * 4, L.color, L.alpha).setOrigin(0, 0).setScrollFactor(0).setDepth(65000);   // 一般混合（半透明蓋一層，所有渲染器都一樣）
      return this.lightLayer;
    }

    buildLights() {
      var self = this;
      this.lights_ = J.MapInfo.lightSpots(this.map).map(function (l) { return self.addGlow(l.x * T + T / 2, l.y * T + T / 2, l.r, l.color); });
      this.updateLamps();
    }

    // ---------------------------------------------------------------- 前景（上層格 'U'、maps.js 的 fg 圖）與 DQ6 式剪影
    buildForeground() {
      var self = this, W = this.size.w * T, H = this.size.h * T;
      var up = J.MapInfo.upperCells(this.map, G().data.tilesets);
      // B4 整合3（QA D-44）：隱藏區封鎖格在格子裡寫 'U' 只是記號（擋路由隱藏區自己處理、障礙另外畫），不當上層格：
      // 以前會把那格背景（例：T07 巷口石板）切下來蓋在主角頭上、並讓站在南邊一格的主角一直亮剪影
      var hidSet = {};
      (this.map.hidden || []).forEach(function (hd) { (hd.cells || []).forEach(function (c) { hidSet[c[0] + ',' + c[1]] = true; }); });
      up = { cells: up.cells.filter(function (c) { return !hidSet[c.x + ',' + c.y]; }), set: {} };
      up.cells.forEach(function (c) { up.set[c.x + ',' + c.y] = true; });
      this.fgSet = {};
      Object.keys(up.set).forEach(function (k) { self.fgSet[k] = true; });
      this.upperSet = up.set;   // v0.7.5 剪影裁切用：只有「上層格」（fg 大圖另外用像素裁）
      this.ghostSig = null;     // 場景重新開始（換圖、同圖重進）時，剪影小畫布一定重畫
      // 剪影判定用的低解析遮罩（每格 8×8 取樣）：上層格整格算有蓋；fg 圖在 maskFromFg 填
      var MK = J.MapInfo.FG_MASK_K;
      this.fgMask = { w: this.size.w * MK, h: this.size.h * MK, k: MK, data: new Uint8Array(this.size.w * MK * this.size.h * MK) };
      var fm = this.fgMask;
      up.cells.forEach(function (c) { for (var yy = 0; yy < MK; yy++) for (var xx = 0; xx < MK; xx++) fm.data[(c.y * MK + yy) * fm.w + c.x * MK + xx] = 1; });
      var chunks = this.hasBg ? this.bgChunks : null;
      // v0.8：前景格依 BUCKET×BUCKET 分區，鏡頭外的分區隱藏（大地圖的上層格有好幾百格）
      this.fgBuckets = {};
      this.fgBucketKey = null;
      up.cells.forEach(function (c) {
        var img;
        if (chunks) {
          // 從背景圖（或它的分塊）切出這一格，畫在角色上方
          var k0 = chunks[0], cx = c.x * T / k0.kx, cy = c.y * T / k0.ky, cw = T / k0.kx, chh = T / k0.ky;
          var ck = chunks.filter(function (k) { return cx >= k.sx - 0.5 && cx < k.sx + k.sw - 0.5 && cy >= k.sy - 0.5 && cy < k.sy + k.sh - 0.5; })[0] || k0;
          img = self.add.image(ck.sx * ck.kx, ck.sy * ck.ky, ck.key).setOrigin(0, 0).setScale(ck.kx, ck.ky)
            .setCrop(Math.max(0, cx - ck.sx), Math.max(0, cy - ck.sy), Math.min(cw, ck.sx + ck.sw - cx), Math.min(chh, ck.sy + ck.sh - cy)).setDepth(FG_CELL_DEPTH);
        } else {
          var d = self.defAt(c.x, c.y);
          img = self.add.image(c.x * T, c.y * T, self.tex, self.frameOf(d.tile)).setOrigin(0, 0).setScale(S).setDepth(FG_CELL_DEPTH);
        }
        var bk = Math.floor(c.x / BUCKET) + ',' + Math.floor(c.y / BUCKET);
        (self.fgBuckets[bk] || (self.fgBuckets[bk] = [])).push(img);
      });
      if (this.fgFile && this.textures.exists('map:' + this.fgFile)) {
        this.fgChunks = this.addBigImage('map:' + this.fgFile, 50000, W, H);
        this.maskFromFg('map:' + this.fgFile);
      }
      this.hasFg = Object.keys(this.fgSet).length > 0;
      // 剪影：角色被前景擋住時，在最上層畫一個約 35% 透明的單色影子表示位置
      this.ghost = this.add.sprite(this.player.x, this.player.y, this.player.texture.key, this.player.frame.name).setOrigin(0.5, 1)
        .setTint(0xdfeeff).setTintMode(Phaser.TintModes.FILL).setAlpha(GHOST_ALPHA).setDepth(GHOST_DEPTH).setVisible(false);
      this.ghostSlots = [];   // v0.7.9 阿咕、夥伴、野怪、動物的剪影位（場景重新開始時精靈都重建）
    }

    /** fg 圖：哪些格子有畫東西（不透明像素夠多），角色走到那裡就顯示剪影 */
    maskFromFg(key) {
      try {
        var src = this.textures.get(key).getSourceImage();
        var W = this.size.w, H = this.size.h, c = document.createElement('canvas');
        c.width = W * 8; c.height = H * 8;   // 每格取樣 8×8
        var g = c.getContext('2d');
        g.drawImage(src, 0, 0, c.width, c.height);
        var data = g.getImageData(0, 0, c.width, c.height).data;
        var fm = this.fgMask;
        for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) {
          var n = 0;
          for (var yy = 0; yy < 8; yy++) for (var xx = 0; xx < 8; xx++) {
            if (data[((y * 8 + yy) * c.width + x * 8 + xx) * 4 + 3] > 40) { n++; if (fm) fm.data[(y * 8 + yy) * fm.w + x * 8 + xx] = 1; }
          }
          if (n >= 12) this.fgSet[x + ',' + y] = true;
        }
      } catch (e) { /* 讀不到像素就不顯示剪影 */ }
    }

    updateGhost() {
      if (!this.ghost) return;
      if (this.updateOtherGhosts) this.updateOtherGhosts();
      var pl = this.player;
      // B4 整合1：橫向只算主角身體（寬 ≤ 40，不超出自己那一欄）。原本用整個圖格寬（64−8＝56 > 格寬 48），左右各伸進鄰欄 4px，
      // 主角只是走在樹、屋簷「旁邊」也會出剪影（士林 v2 前景實測 342 格會出剪影，其中約 100 格主角身上其實沒被蓋到）
      var bw = Math.min(pl.displayWidth - 8, T - 8);
      var body = { x: pl.x - bw / 2, y: pl.y - pl.displayHeight + 4, w: bw, h: pl.displayHeight - 6 };
      // B4 整合3（QA D-44）：以「前景實際蓋到身體框的比例」為準（低解析遮罩，每格 8×8），≥ GHOST_MIN_COVER 才出剪影；
      // 以前只要身體框碰到「有前景的格子」就亮，前景殘塊或格子另一角的樹冠也會讓站在空地的主角一直是剪影
      var hit = this.hasFg && (this.fgMask ? J.MapInfo.ghostShow(this.fgMask, body, T) : J.MapInfo.rectHitsCells(body, this.fgSet, T));
      this.ghost.setVisible(!!hit);
      if (!hit) return;
      // v0.7.5：蓋住比例 ≥ GHOST_MIN_COVER（0.35）才出剪影，而且只畫在被前景蓋住的那部分（露在外面的身體照常）
      if (this.ghostPartial(pl)) return;
      // 退路（畫布用不了時）：照舊整個人的剪影
      this.ghostSig = null;
      if (this.ghost.texture.key !== pl.texture.key) this.ghost.setTexture(pl.texture.key).setOrigin(0.5, 1).setTint(0xdfeeff).setTintMode(Phaser.TintModes.FILL);
      this.ghost.setPosition(pl.x, pl.y); this.ghost.setFrame(pl.frame.name); if (this.ghost.scaleY !== pl.scaleY) this.ghost.setScale(pl.scaleX, pl.scaleY);
    }

    /** v0.7.9（老闆 2026-12-22）：會走動的東西和主角同一條剪影規則——阿咕、跟隨夥伴、野怪、動物被前景蓋住時，一樣在被蓋住的那段畫剪影。
     *  每一幀把「現在被蓋住的」依序放進剪影位（最多 GHOST_SLOTS 個，用到才建，換圖重來）；每個位子有自己的小畫布，圖格和位置沒變就不重畫。
     *  站著不動的 NPC 不出剪影：位置是地圖資料固定的，被蓋住要改地圖資料或前景圖，不是靠剪影補。 */
    updateOtherGhosts() {
      var self = this, slots = this.ghostSlots || (this.ghostSlots = []), n = 0;
      function one(spr) {
        if (n >= GHOST_SLOTS || !spr || !spr.scene || !spr.visible || !(spr.alpha > 0.05)) return;
        var dw = spr.displayWidth, dh = spr.displayHeight, bw = Math.min(dw - 8, T - 8);
        // 用「畫出來」的左右位置（阿咕會用 originX 移到主角肩後），腳底照邏輯位置（飄高不算）
        var cx = spr.x + (0.5 - spr.originX) * dw;
        if (!J.MapInfo.ghostShow(self.fgMask, { x: cx - bw / 2, y: spr.y - dh + 4, w: bw, h: dh - 6 }, T)) return;
        var s = slots[n];
        if (!s) s = slots[n] = { key: 'ghostcv' + (n + 1), ghostSig: null, ghost: self.add.sprite(spr.x, spr.y, spr.texture.key, spr.frame.name).setDepth(GHOST_DEPTH).setVisible(false) };
        if (!self.ghostPartial(spr, s)) { s.ghostSig = null; s.ghost.setVisible(false); return; }
        s.ghost.setAlpha(GHOST_ALPHA * Math.min(1, spr.alpha));
        n++;
      }
      if (this.hasFg && this.fgMask) {
        one(this.pet);
        (this.followers || []).forEach(function (f) { one(f.img); });
        (this.monsters || []).forEach(function (m) { if (m.active && m.inView !== false) one(m.sprite); });
        (this.animals || []).forEach(function (a) { if (a.inView !== false) one(a.sprite); });
      }
      for (var i = n; i < slots.length; i++) if (slots[i].ghost.visible) slots[i].ghost.setVisible(false);
    }

    /** v0.7.5：剪影只畫在「被前景蓋住」的那部分。共用一張小畫布（貼圖 key 'ghostcv'，整個遊戲只有一張，換圖沿用、不每幀新建）：
     *  主角這一格的圖 → 填剪影色 → 只留下 fg 大圖同位置有像素的地方＋上層格（沒有 fg 大圖的地圖只用上層格）。
     *  主角圖格、位置、翻轉、fg 都沒變時不重畫（站著不動不用每幀上傳貼圖）。成功回 true。
     *  v0.7.9：slot＝別的角色的剪影位 { key, ghost, ghostSig }（updateOtherGhosts）；不給就是主角（this.ghost、'ghostcv'）。 */
    ghostPartial(pl, slot) {
      try {
        var H = slot || this, CK = slot ? slot.key : 'ghostcv';
        var fr = pl.frame, dw = Math.ceil(pl.displayWidth), dh = Math.ceil(pl.displayHeight);
        var x0 = pl.x - pl.originX * pl.displayWidth, y0 = pl.y - pl.originY * pl.displayHeight;
        if (slot) { x0 = Math.round(x0); y0 = Math.round(y0); }   // 飄動、呼吸不到 1 像素的變化不重畫
        var fgKey = this.fgFile && this.textures.exists('map:' + this.fgFile) ? 'map:' + this.fgFile : null;
        var sig = [fr.texture.key, fr.name, pl.flipX ? 1 : 0, x0, y0, dw, dh, fgKey].join('|');
        if (sig === H.ghostSig && H.ghost.texture.key === CK) { H.ghost.setVisible(true); return true; }
        var cv = this.textures.exists(CK) ? this.textures.get(CK) : null;
        if (cv && (cv.width < dw || cv.height < dh)) { H.ghost.setTexture(pl.texture.key); this.textures.remove(CK); cv = null; }
        if (!cv) cv = this.textures.createCanvas(CK, Math.max(160, dw), Math.max(160, dh));
        if (!cv) return false;
        var ctx = cv.context, CW = cv.width, CH = cv.height;
        ctx.globalCompositeOperation = 'source-over';
        ctx.clearRect(0, 0, CW, CH);
        ctx.save();
        if (pl.flipX) { ctx.translate(dw, 0); ctx.scale(-1, 1); }
        ctx.drawImage(fr.source.image, fr.cutX, fr.cutY, fr.cutWidth, fr.cutHeight, 0, 0, dw, dh);
        ctx.restore();
        ctx.globalCompositeOperation = 'source-in';
        ctx.fillStyle = '#dfeeff';
        ctx.fillRect(0, 0, dw, dh);
        // 裁切範圍＝fg 大圖的像素 ∪ 上層格：先畫進另一張（不進貼圖管理的）遮罩畫布，再用 destination-in 一次裁
        var mask = this.ghostMaskCanvas || (this.ghostMaskCanvas = document.createElement('canvas'));
        if (mask.width !== CW || mask.height !== CH) { mask.width = CW; mask.height = CH; }
        var mctx = mask.getContext('2d');
        mctx.clearRect(0, 0, CW, CH);
        if (fgKey) {
          var src = this.textures.get(fgKey).getSourceImage();
          var kx = src.width / (this.size.w * T), ky = src.height / (this.size.h * T);
          mctx.drawImage(src, x0 * kx, y0 * ky, dw * kx, dh * ky, 0, 0, dw, dh);
        }
        mctx.fillStyle = '#000';
        J.MapInfo.ghostCellRects({ x: x0, y: y0, w: dw, h: dh }, this.upperSet, T).forEach(function (r) { mctx.fillRect(r.x, r.y, r.w, r.h); });
        ctx.globalCompositeOperation = 'destination-in';
        ctx.drawImage(mask, 0, 0);
        ctx.globalCompositeOperation = 'source-over';
        cv.refresh();
        H.ghostSig = sig;
        if (H.ghost.texture.key !== CK) H.ghost.setTexture(CK);
        H.ghost.clearTint().setOrigin(0, 0).setScale(1).setPosition(x0, y0).setVisible(true);
        return true;
      } catch (e) { return false; }
    }

    /** 設定開了「減少動態」，或裝置要求減少動態 */
    reduceMotion() {
      var BF = J.BattleFlow, st = G().state;
      return BF.reduceMotion(st && st.settings, BF.systemReducedMotion());
    }

    sparkle(x, y, tint) {
      var em = this.add.particles(x, y, 'ui:spark', { speed: { min: 40, max: 140 }, lifespan: 700, scale: { start: 2.4, end: 0 }, tint: tint || 0xffffff, emitting: false });
      em.setDepth(BUBBLE_DEPTH);
      em.explode(18, x, y);
      this.time.delayedCall(1200, function () { em.destroy(); });
    }

    fireworks() {
      var self = this, cam = this.cameras.main;
      var colors = [0xff8a6a, 0xffd34d, 0x7be08a, 0x6ab8ff, 0xc89aff, 0xffffff];
      var em = this.add.particles(0, 0, 'ui:spark', { speed: { min: 80, max: 240 }, lifespan: 1300, gravityY: 80, scale: { start: 2.8, end: 0 }, tint: colors, emitting: false, blendMode: 'ADD' });
      em.setDepth(BUBBLE_DEPTH);
      var n = 0;
      this.time.addEvent({ delay: 450, repeat: 16, callback: function () {
        var x = cam.worldView.x + 40 + Math.random() * (cam.worldView.width - 80);
        var y = cam.worldView.y + 20 + Math.random() * (cam.worldView.height * 0.5);
        em.explode(40, x, y);
        if (n++ % 2 === 0) J.Audio.play('firework');
      } });
      this.time.delayedCall(9000, function () { em.destroy(); });
    }

    // ---------------------------------------------------------------- 角色
    /** 某個方向站著不動的影格（每列中間那格） */
    idleFrame(spriteKey, dir) { return J.Assets.dirRow(spriteKey, dir) * 3 + 1; }
    /**
     * v0.6.7：NPC（assets/npcs）站著的影格。NPC 走路圖每列是「站、跨步、站」，中間那格是跨步（老闆 2026-12-12 截到的阿伯就是停在跨步格）；
     * 主角圖才是中間那格站姿。idleFrame 回傳數字時換成同一列的第 NPC_STAND_COL 格（見 systems/mapsheet.js）。
     */
    npcIdleFrame(spriteKey, dir) {
      var f = this.idleFrame(spriteKey, dir);
      return typeof f === 'number' && J.MapSheet && J.MapSheet.NPC_STAND_COL !== undefined ? f - 1 + J.MapSheet.NPC_STAND_COL : f;
    }

    /** 阿咕跟隨（三年級版的番薯仔跟隨）。邏輯在 JQ.PetFollow（可單元測試），這裡只負責套到精靈上。 */
    updatePet(delta) {
      var pet = this.pet;
      if (!this.petState) this.petState = J.PetFollow.create('down');
      var r = J.PetFollow.step(this.petState, {
        x: pet.x, y: pet.y, tx: this.petTarget.x, ty: this.petTarget.y,
        delta: delta, speed: J.PetFollow.speedFor(0.085 * S * G().moveSpeed(), this.petDist || 0, T)
      });
      pet.x = r.x; pet.y = r.y;
      // 老闆 2026-10-19 截圖：主角圖比一格高（80px／格子 48px），阿咕在主角正上方那格時看起來像停在主角頭上。
      // 這時只把阿咕「畫」到主角肩後面（預設右肩；改 origin，不改位置，跟隨、碰撞、深度都不受影響），離開正上方再慢慢移回來。
      var pl = this.player, behind = Math.abs(pet.x - pl.x) < T * 0.5 && pl.y - pet.y > 0 && pl.y - pet.y <= T * 1.2;
      this.petShift = this.petShift || 0;
      // v0.7.9（老闆 2026-12-22 截圖：士林 (36,18)，右邊那欄是樹，阿咕被畫到樹冠上，像站在樹頂）：
      // 先看左右哪一邊站得住再移；目前這邊還可以就不換邊（不會左右跳）；兩邊都是牆就只移一點點，不壓到牆或樹上
      var self = this, side = J.PetFollow.shoulderSide(function (dx) { return self.walkable(Math.floor(pet.x / T) + dx, Math.floor((pet.y - 1) / T)); }, behind, this.petSide);
      this.petSide = side.side;
      var want = T * side.shift, k = Math.min(1, delta / 120);
      this.petShift += (want - this.petShift) * k;
      if (Math.abs(this.petShift - want) < 0.5) this.petShift = want;
      var ox = 0.5 - this.petShift / (pet.displayWidth || T);
      // v0.6.7：阿咕是貓頭鷹（會飛）＝照一代對沒腳／會飛的做法，上下飄 1～7 像素（只改 origin，pet.y 一直是地面），影子留在地上（updateMotionFx）
      var MS = J.MapSheet, lift = MS && MS.floatLift ? MS.floatLift(this.time ? this.time.now : 0, 1400, 0, !!this.rmNow, false) : 0;
      this.petLift = lift;
      var oy = 1 + lift / Math.max(1, pet.displayHeight || T);
      if (Math.abs(pet.originX - ox) > 0.001 || pet.originY !== oy) pet.setOrigin(ox, oy);
      if (r.moving) {
        var pk = pet.texture.key + '-' + r.dir;
        if (!pet.anims.isPlaying || pet.anims.currentAnim.key !== pk) pet.anims.play(pk);
      } else if (pet.anims.isPlaying) {
        pet.anims.stop();
        pet.setFrame(this.idleFrame('pet_agu', r.dir));
      }
      // 走到障礙或 NPC 上面（例如轉角時）才慢慢變半透明，離開後慢慢恢復，不會忽明忽暗
      var ptx = Math.floor(pet.x / T), pty = Math.floor((pet.y - 1) / T);
      pet.setAlpha(J.PetFollow.fadeAlpha(this.petState, this.walkable(ptx, pty), delta));
    }

    ensureWalkAnims(texKey, spriteKey) {
      var self = this;
      if (this.anims.exists(texKey + '-down')) return;
      // v0.6.8：NPC 走路圖（跟隨的阿哲）兩隻腳輪流 0、1、0、2；主角、阿咕照舊 0、1、2、1（見 MapSheet.walkCols）
      var cols = J.MapSheet.walkCols((window.SPRITES || {})[spriteKey]);
      ROWS8.forEach(function (dir) {
        var r = J.Assets.dirRow(spriteKey, dir);
        self.anims.create({ key: texKey + '-' + dir, frames: cols.map(function (c) { return { key: texKey, frame: r * 3 + c }; }), frameRate: 8, repeat: -1 });
      });
    }

    buildCharacters() {
      var self = this, g = G();
      var sx = this.startX, sy = this.startY;
      // B4 整合3（審查 S-2）：舊存檔站在現在擋路的格子上（例：格子修正後變牆）→ 同一張地圖上最近的可站格（不是出口、不在沒打開的隱藏區裡），不要送回地圖起點
      if (sx !== undefined && !this.walkable(sx, sy)) {
        var st0 = g.state, map0 = this.map;
        var spot = J.MapInfo.nearestStandable(function (x, y) {
          return self.walkable(x, y) && !J.World.exitAt(map0, x, y) && !J.MapInfo.inClosedHidden(map0, x, y, function (h) { return J.Puzzle.hiddenOpen(st0, h); });
        }, this.size.w, this.size.h, sx, sy);
        if (spot) { this.startFixLog = { from: { x: sx, y: sy }, to: spot }; sx = spot.x; sy = spot.y; }   // 測試用
      }
      if (sx === undefined || !this.walkable(sx, sy)) {
        var s = this.map.start || { x: 1, y: 1 };
        var near = J.Pathfind.nearestWalkable(function (x, y) { return self.walkable(x, y); }, this.size.w, this.size.h, { x: s.x, y: s.y, c: s.x, r: s.y }) || { c: s.x, r: s.y };
        sx = this.walkable(s.x, s.y) ? s.x : near.c; sy = this.walkable(s.x, s.y) ? s.y : near.r;
      }
      var hk = J.Assets.texKey(this.heroKey);
      this.ensureWalkAnims(hk, this.heroKey);
      // GDD 7.4 D1：主角走路圖 8 個方向都有 → 朝向直接用 8 方向；只有四方向（沿用三年級的圖）→ 照 Move8.facingFor
      this.hero8 = J.DirRows.has8(J.Assets.rowOrder(this.heroKey));
      this.player = this.add.sprite(sx * T + T / 2, footY(this.map, sx, sy), hk, this.idleFrame(this.heroKey, this.startFacing)).setOrigin(0.5, 1);
      this.p = { tx: sx, ty: sy, facing: this.startFacing, moving: false, from: null, to: null, t: 0, path: [], pending: null, prev: { x: sx, y: sy } };
      var pk = J.Assets.texKey('pet_agu');
      this.ensureWalkAnims(pk, 'pet_agu');
      // 阿咕站在主角後面一格（那格不能走就站同一格）；朝向可能是斜的（8 方向），反方向用 Move8.DIRS 算
      var fd = J.Move8.DIRS[this.startFacing] || DIRS.down;
      var bx = sx - fd[0], by = sy - fd[1];
      if (!this.walkable(bx, by)) { bx = sx; by = sy; }
      this.pet = this.add.sprite(bx * T + T / 2, by * T + T, pk, 1).setOrigin(0.5, 1);
      this.petTarget = { x: this.pet.x, y: this.pet.y };
      // 第三批：阿咕有委託（可接、進行中、可以回報）時頭上冒「！」，面對阿咕按 A 或點阿咕就能說話
      this.petMark = this.add.image(this.pet.x + T * 0.45, this.pet.y - this.pet.displayHeight + 6, 'ui:bang').setOrigin(0.5, 1).setScale(2).setDepth(BUBBLE_DEPTH).setVisible(false);
      if (this.map.raft) this.buildRaft();
      if (J.Puzzle) this.buildFollowers();
      this.petState = null;   // 換地圖時重設跟隨狀態（場景物件會沿用），從朝下站姿重新開始
      this.petDist = 0;

      this.npcList().forEach(function (n) { self.spawnNpc(n); });
      this.refreshMarkers();
      this.syncDepths();
    }

    /**
     * 放一個 NPC 到地圖上（圖、頭上的「！」）；create 與換站位（refreshPlacements）共用。
     * v0.6.7（老闆 2026-12-12「NPC 要有走路的動作，不是浮空！這個在BQ1就講過了」）：拿掉整個人上下飄 2 像素的補間（腳會離地），
     * 改成照一代 v4.2.2 的腳底固定呼吸（只改 scaleY）＋腳下影子，都在 updateMotionFx；站姿用 npcIdleFrame（每列第 0 格）。
     */
    spawnNpc(n) {
      var self = this;
      var tk = J.Assets.texKey(n.sprite || 'npc_unknown');
      var f0 = self.npcIdleFrame(n.sprite || 'npc_unknown', n.facing || 'down');   // 8 方向圖：預設朝下站姿（NPC 圖每列第 0 格）
      var img = self.add.image(n.x * T + T / 2, n.y * T + T, tk, self.textures.get(tk).has(f0) ? f0 : (self.textures.get(tk).has(0) ? 0 : undefined)).setOrigin(0.5, 1).setDepth((n.y + 1) * T);
      var mark = self.add.image(img.x, img.y - img.displayHeight - 4, 'ui:bang').setOrigin(0.5, 1).setScale(2).setDepth(BUBBLE_DEPTH).setVisible(false);
      var t2 = self.tweens.add({ targets: mark, y: mark.y - 4, duration: 500, yoyo: true, repeat: -1 });
      var MS = J.MapSheet, bp = MS && MS.npcPeriod ? MS.npcPeriod(n.x, n.y) : 0;
      self.npcs.push({ data: n, img: img, mark: mark, tw: [t2], sy0: img.scaleY || 1, bp: bp, bph: bp ? MS.npcPhase(n.x, n.y, bp) : 0 });
    }

    /** 整合：對話播完後 show 條件不成立的 NPC 從地圖上拿掉（不重開場景） */
    refreshNpcShow() {
      var g = G();
      if (!J.Puzzle || !this.npcs) return;
      var self = this, stat = J.World.blockers(Object.assign({}, this.map, { npcs: [] }));   // 不含 NPC 的固定障礙（寶箱、告示…）
      this.npcs = this.npcs.filter(function (n) {
        if (!n.data.show || J.Puzzle.cond(g.state, g.data.quests, n.data.show)) return true;
        // 整合3（審查 S-11）：NPC 消失後把它站的那格還回來（不是地圖本來就擋的格子才刪）
        var k = n.data.x + ',' + n.data.y;
        if (self.blocked && !stat[k]) delete self.blocked[k];
        (n.tw || []).forEach(function (t) { if (t && t.stop) t.stop(); });
        if (n.img) n.img.destroy();
        if (n.mark) n.mark.destroy();
        if (n.shadow) n.shadow.destroy();
        return false;
      });
      if (J.Cond && J.Cond.anyPlacements(g.data.maps)) this.refreshPlacements();
    }

    /**
     * 第 2 章地基：旗標、變數改變後 NPC 站位（placements）重算：不該在這裡的拿掉、格子還回來；新站到這裡的放上去
     * （同一位 NPC 換格子＝拿掉舊的再放新的）。沒有任何 placements 的資料不會進來。
     */
    refreshPlacements() {
      var g = G(), self = this, map = this.map, key = function (d) { return J.Cond.placementKey([d]); };
      var want = this.npcList().filter(function (d) { return !d.virtual; }), wantKeys = want.map(key);
      var stat = J.World.blockers(Object.assign({}, map, { npcs: (map.npcs || []).filter(function (n) { return !n.placements; }) }));
      var have = [];
      this.npcs = this.npcs.filter(function (n) {
        if (n.data.virtual || wantKeys.indexOf(key(n.data)) >= 0) { have.push(key(n.data)); return true; }
        var k = n.data.x + ',' + n.data.y;
        if (self.blocked && !stat[k]) delete self.blocked[k];
        (n.tw || []).forEach(function (t) { if (t && t.stop) t.stop(); });
        if (n.img) n.img.destroy();
        if (n.mark) n.mark.destroy();
        if (n.shadow) n.shadow.destroy();
        return false;
      });
      var added = want.filter(function (d) { return have.indexOf(key(d)) < 0; });
      added.forEach(function (d) { self.blocked[d.x + ',' + d.y] = true; self.spawnNpc(d); });
      if (added.length) this.syncDepths();
      if (g.debug) g.debug.placementLog = (g.debug.placementLog || []).concat([{ map: this.mapId, npcs: this.npcs.map(function (n) { return key(n.data); }) }]);
    }

    /** 整合：地圖觸發區（triggers[]：{area:[x,y,w,h], dialog, requires}）——走進去自動播對話 */
    checkTrigger() {
      var g = G(), p = this.p;
      if (!J.Puzzle || !this.map.triggers || g.blocked()) return false;
      var tr = this.map.triggers.filter(function (t) {
        var a = t.area;
        return p.tx >= a[0] && p.tx < a[0] + a[2] && p.ty >= a[1] && p.ty < a[1] + a[3] && J.Puzzle.cond(g.state, g.data.quests, t.requires);
      })[0];
      if (!tr) return false;
      p.path = []; p.pending = null; this.player.anims.stop();
      g.runTrigger(tr, this);
      return true;
    }

    refreshMarkers() {
      var g = G();
      this.refreshPlaques();
      this.npcs.forEach(function (n) {
        var m = g.npcMarker(n.data);
        n.markOn = !!m;
        n.mark.setVisible(!!m && n.inView !== false);
        if (m) n.mark.setTexture(m === 'ready' ? 'ui:ready' : 'ui:bang');
      });
      var am = g.aguMarker ? g.aguMarker() : null;
      this.petMarkOn = !!am;
      if (this.petMark) { this.petMark.setVisible(!!am); if (am) this.petMark.setTexture(am === 'ready' ? 'ui:ready' : 'ui:bang'); }
      if (this.gates && this.gates.length) this.refreshGates();
      else if (this.props && this.props.length) this.refreshLockArts();   // v0.7.16：沒有柵門的地圖（TI1 展櫃）也要更新看條件顯示的擺設
      // 調查點的圖和亮點共用出現條件。撿走才停用調查，沒有正式圖時保留原本的木牌規則。
      var self = this;
      (this.notes || []).forEach(function (o) {
        if (!o.data.art && !o.spark) return;
        var can = self.noteReady(o.data);
        if (o.data.art) {
          o.gone = !!(o.data.flag && g.flags()[o.data.flag]);
          if (o.own || o.gone) o.img.setVisible(!!can && !o.gone);
        }
        if (o.spark) o.spark.setVisible(!!can && !J.MapInfo.sparkleSeen(o.data, g.flags()));
      });
    }

    /**
     * v0.7.10：調查點的小亮點（notes[].sparkle）。程式畫的 24×24 小材質（半格），貼在地上：深度在背景之上、所有人物之下。
     * 外圈深金色，亮的沙灘和暗的礦坑都看得到；不用相加混合，亮地上才不會糊掉。慢慢一明一暗在 updateMotionFx，減少動態時固定亮度。
     */
    addSparkle(n) {
      if (!this.textures.exists('fx:sparkle')) {
        var g = this.make.graphics({ x: 0, y: 0, add: false }), star = function (r, w) {
          var pts = [];
          for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4, k = i % 2 ? w : r; pts.push({ x: 12 + Math.cos(a) * k, y: 12 + Math.sin(a) * k }); }
          return pts;
        };
        g.fillStyle(0xffd34d, 0.5); g.fillEllipse(12, 12, 24, 16);
        g.fillStyle(0x7a4300, 0.95); g.fillPoints(star(12, 6), true);
        g.fillStyle(0xfff6c8, 1); g.fillPoints(star(10, 4), true);
        g.generateTexture('fx:sparkle', 24, 24); g.destroy();
      }
      var c = J.MapInfo.sparkleCell(n);
      return this.add.image(c.x * T + T / 2, c.y * T + T / 2 + 6, 'fx:sparkle').setDepth(GLOW_DEPTH);
    }

    walkable(x, y) {
      if (this.blocked && this.blocked[x + ',' + y]) return false;
      return J.World.isWalkable(G().data.tilesets, this.map, x, y, null);
    }

    // ---------------------------------------------------------------- 怪物
    buildMonsters() {
      var self = this, g = G(), st = g.state;
      (this.map.spawns || []).forEach(function (s, si) {
        var m = g.data.monsters[s.monster];
        if (!m) return;
        if (s.boss || m.boss) {
          if (st.bosses[s.monster]) return;
          if (s.quest && J.QuestLog.status(st, g.data.quests, s.quest) !== 'active') return;
        }
        if (J.Puzzle && !J.Puzzle.spawnAlive(st, g.data.quests, s, m, self.mapId, si)) return;   // v0.6：精英打倒後、respawn:never 打倒後不再出現
        for (var i = 0; i < (s.count || 1); i++) {
          var mob = { spawn: s, mon: m, id: s.monster, idx: si * 10 + i, si: si, active: false, sprite: null, tx: 0, ty: 0, moving: false, nextMove: 0, respawnAt: 0, boss: !!(s.boss || m.boss), fixed: !!(s.elite || s.at) };
          self.placeMonster(mob, true);
          self.monsters.push(mob);
        }
      });
    }

    /** v0.9 下車點（車站、搭車落點）周圍 5 格：一般怪物不會出現、也不會走進來 */
    safeAt(x, y) {
      if (!this.safePts) this.safePts = J.MapInfo.safePoints(this.map, this.mapId, (window.WORLD && window.WORLD.regions) || []);
      return J.MapInfo.inSafeZone(this.safePts, x, y);
    }

    areaTiles(s) {
      if (this.areaCache && this.areaCache.has(s)) return this.areaCache.get(s);
      var a = s.area || [0, 0, this.size.w, this.size.h], out = [];
      var boss = !!(s.boss || (G().data.monsters[s.monster] || {}).boss), no = s.except || [];   // v0.7.14 except：範圍內不讓怪物出現、走進去的格子（八仙洞第 2 層的隱藏通道口）
      for (var y = a[1]; y < a[1] + a[3]; y++) for (var x = a[0]; x < a[0] + a[2]; x++) if (this.walkable(x, y) && no.indexOf(x + ',' + y) < 0 && !J.World.exitAt(this.map, x, y) && (boss || !this.safeAt(x, y))) out.push({ x: x, y: y });
      if (this.areaCache) this.areaCache.set(s, out);
      return out;
    }

    placeMonster(mob, first) {
      var self = this, tiles = this.areaTiles(mob.spawn);
      if (!tiles.length) { // 範圍內沒有可走的格子（例如頭目站在 1×1 的特殊位置）
        var a = mob.spawn.area || [1, 1, 1, 1];
        tiles = [{ x: a[0], y: a[1] }];
      }
      var p = this.p;
      var far = tiles.filter(function (t) { return !p || Math.abs(t.x - p.tx) + Math.abs(t.y - p.ty) >= 4; });
      var pick = (far.length ? far : tiles)[Math.floor(Math.random() * (far.length ? far : tiles).length)];
      if (mob.boss || mob.fixed) { var a2 = J.Puzzle ? J.Puzzle.spawnSpot(mob.spawn) : { x: mob.spawn.area[0], y: mob.spawn.area[1] }; pick = { x: a2.x, y: a2.y }; }
      mob.tx = pick.x; mob.ty = pick.y;
      var tk = J.Assets.texKey(mob.mon.sprite);
      if (!mob.sprite && this.monsterSheetSprite(mob)) { /* 整合2：map_sheet 走路圖（見 monsterSheetSprite） */ }
      if (!mob.sprite) {
        mob.sprite = this.add.image(0, 0, tk).setOrigin(0.5, 1);
        // 地圖上的怪物高度：sprites.js 的 mapH 優先，否則用 config.js 的預設
        var inf = J.Assets.info(mob.mon.sprite) || {};
        var target = inf.mapH || (mob.boss ? C.MAP_BOSS_H : C.MAP_MONSTER_H);
        mob.sprite.setScale(target / Math.max(mob.sprite.height, 1));
        if (((window.SPRITES || {})[mob.mon.sprite] || {}).float === true) {
          mob.noBob = true; mob.baseScale = mob.sprite.scaleX;   // 用 mobFx 飄動，不再同時伸縮
        }
      }
      this.monsterShadow(mob);
      mob.sprite.setPosition(mob.tx * T + T / 2, mob.ty * T + T).setAlpha(first ? 1 : 0).setVisible(mob.inView !== false);
      if (!first) this.tweens.add({ targets: mob.sprite, alpha: 1, duration: 600 });
      if (!mob.bob && !mob.noBob) mob.bob = this.tweens.add({ targets: mob.sprite, scaleY: mob.sprite.scaleY * 1.08, duration: 420 + (mob.idx * 53) % 300, yoyo: true, repeat: -1 });
      mob.active = true;
      mob.path = [];
      mob.nextMove = this.time.now + 800 + Math.random() * 1500;
    }

    /**
     * 整合2：怪物有 map_sheet（sprites.js；4 方向×4 格、列序 down,left,right,up）而且貼圖載入成功 → 用走路圖。
     * 建 4 個方向的走路動畫（mwalk:<key>:<dir>），站著時停在該方向第 1 格。沒有走路圖回 false（呼叫端照舊用單張圖）。
     */
    monsterSheetSprite(mob) {
      var MS = J.MapSheet, key = mob.mon.sprite, e = (window.SPRITES || {})[key];
      var sh = MS && MS.sheetOf(e), k = J.Assets.mapSheetKey ? J.Assets.mapSheetKey(key) : null;
      if (!sh || !k || !this.textures.exists(k)) return false;
      var anims = this.anims;
      sh.rows.forEach(function (dir) {
        var ak = 'mwalk:' + key + ':' + dir;
        if (!anims.exists(ak)) anims.create({ key: ak, frames: anims.generateFrameNumbers(k, { frames: MS.framesOf(sh, dir) }), frameRate: 6, repeat: -1 });
      });
      mob.sheet = sh; mob.sheetKey = k; mob.face = 'down';
      mob.sprite = this.add.sprite(0, 0, k, MS.frameOf(sh, 'down', 0)).setOrigin(0.5, 1);
      mob.sprite.setScale(MS.displayH(e, mob.boss, C) / sh.frameH);
      mob.noBob = true;   // 走路圖本身會動，不再用補間晃；v0.6.7 站著的呼吸、沒腳的飄動改在 updateMotionFx（只改 scaleY／origin）
      mob.baseScale = mob.sprite.scaleX;
      return true;
    }

    /** 整合2：怪物朝某個方向走（有走路圖才換列、播動畫；單張圖照舊左右翻轉） */
    monsterFace(mob, dx, dy, walking) {
      if (!mob.sheet || !mob.sprite) return false;
      var MS = J.MapSheet, dir = MS.dirOf(dx, dy) || mob.face || 'down';
      mob.face = dir;
      if (walking) mob.sprite.play('mwalk:' + mob.mon.sprite + ':' + dir, true);
      else { mob.sprite.stop(); mob.sprite.setFrame(MS.frameOf(mob.sheet, dir, 0)); }
      return true;
    }

    /** 整合2：引擎統一畫影子（美術圖不含影子）：腳底一個半透明橢圓，跟著怪物移動、顯示與隱藏 */
    monsterShadow(mob) {
      if (!mob.sprite || mob.shadow) return;
      mob.shadow = this.shadowImage(mob, mob.sprite.displayWidth);
    }
    /**
     * v0.6.7：腳下影子改用一張共用的橢圓貼圖（fx:charshadow，64×16，第一次用時畫好），大小用 scale 套 MapSheet.shadowOf（寬＝顯示寬 60%、高＝寬 30%）。
     * 以前是 add.ellipse（形狀物件）：和角色圖交錯排深度時每個影子都會讓 WebGL 換管線、多一次繪製，手機上 NPC 一多就掉幀（4 倍 CPU 降速實測約少 10 幀）。
     * 以前填色 0.28 再乘物件透明度 0.28＝實際約 0.08 幾乎看不到；貼圖不透明、透明度只用物件的 CHAR_SHADOW_ALPHA。
     */
    shadowImage(hold, dispW) {
      if (!this.textures.exists('fx:charshadow')) {
        var g = this.make.graphics({ x: 0, y: 0, add: false });
        g.fillStyle(0x000000, 1); g.fillEllipse(32, 8, 64, 16);
        g.generateTexture('fx:charshadow', 64, 16); g.destroy();
      }
      var sp = J.MapSheet ? J.MapSheet.shadowOf(dispW) : { w: 30, h: 9 };
      hold.shBX = sp.w / 64; hold.shBY = sp.h / 16; hold.shK = 1;
      return this.add.image(0, 0, 'fx:charshadow').setScale(hold.shBX, hold.shBY).setAlpha(CHAR_SHADOW_ALPHA);
    }

    /** 每格更新：影子跟著怪物（位置、可見、透明度），深度放在怪物下面 */
    syncMonsterShadows() {
      this.monsters.forEach(function (m) {
        var sh = m.shadow, sp = m.sprite;
        if (!sh || !sp) return;
        var vis = sp.visible && sp.alpha > 0.05;
        if (sh.visible !== vis) sh.setVisible(vis);
        if (!vis) return;
        if (sh.x !== sp.x || sh.y !== sp.y - 2) sh.setPosition(sp.x, sp.y - 2);
        sh.setAlpha(CHAR_SHADOW_ALPHA * Math.min(1, sp.alpha));
        var k = m.shadowK || 1;   // v0.6.7：沒腳的飄高時影子略縮小（影子一直留在地上）
        if (m.shK !== k) { m.shK = k; sh.setScale(m.shBX * k, m.shBY * k); }
        if (sh.depth !== sp.depth - 0.5) sh.setDepth(sp.depth - 0.5);
      });
    }

    wanderMonsters(now) {
      var self = this;
      this.monsters.forEach(function (mob) {
        if (!mob.active) {
          if (mob.respawnAt && now >= mob.respawnAt && !mob.boss) { mob.respawnAt = 0; self.placeMonster(mob, false); }
          return;
        }
        if (mob.boss || mob.fixed || mob.moving || now < mob.nextMove) return;
        // v0.4：spawns 的 area 是遊走範圍。在範圍內隨機挑目標格，用 A* 一格一格慢慢走過去，走到後休息一下再挑下一個
        var a = mob.spawn.area || [0, 0, self.size.w, self.size.h], no = mob.spawn.except || [];
        var occ = {};
        self.monsters.forEach(function (o) { if (o !== mob && o.active) occ[o.tx + ',' + o.ty] = true; });
        var occupied = function (x, y) { return !!occ[x + ',' + y]; };
        var inArea = function (x, y) { return x >= a[0] && y >= a[1] && x < a[0] + a[2] && y < a[1] + a[3] && self.walkable(x, y) && no.indexOf(x + ',' + y) < 0 && !J.World.exitAt(self.map, x, y) && !self.safeAt(x, y); };
        if (!mob.path || !mob.path.length) {
          var goal = J.MapInfo.wanderTarget(self.areaTiles(mob.spawn), { x: mob.tx, y: mob.ty });
          mob.path = goal ? (J.Pathfind.findPath(function (x, y) { return inArea(x, y) && !occupied(x, y); }, self.size.w, self.size.h, { c: mob.tx, r: mob.ty }, { c: goal.x, r: goal.y }, 800) || []) : [];
          mob.goal = goal;
          if (!mob.path.length) { mob.nextMove = now + 700 + Math.random() * 900; return; }
        }
        var t = mob.path.shift();
        if (!inArea(t.c, t.r) || occupied(t.c, t.r)) { mob.path = []; mob.nextMove = now + 400; return; }
        mob.tx = t.c; mob.ty = t.r;
        mob.visited = (mob.visited || 0) + 1;
        if (mob.inView === false) {
          // 鏡頭外：不播補間動畫，直接移到下一格，而且走得比較慢（降頻），省下手機與平板的效能
          mob.sprite.setPosition(t.c * T + T / 2, t.r * T + T);
          mob.nextMove = now + (mob.path.length ? 900 : 2500 + Math.random() * 3000);
          return;
        }
        mob.moving = true;
        if (!self.monsterFace(mob, t.c * T + T / 2 - mob.sprite.x, t.r * T + T - mob.sprite.y, true)) {
          if (t.c * T + T / 2 < mob.sprite.x) mob.sprite.setFlipX(false); else if (t.c * T + T / 2 > mob.sprite.x) mob.sprite.setFlipX(true);
        }
        self.tweens.add({ targets: mob.sprite, x: t.c * T + T / 2, y: t.r * T + T, duration: 520, onComplete: function () {
          mob.moving = false;
          if (!mob.path.length) self.monsterFace(mob, 0, 0, false);   // 整合2：走到目標停下 → 站姿
          mob.nextMove = self.time.now + (mob.path.length ? 60 : 800 + Math.random() * 1400);   // 走到目標後停一下
        } });
      });
    }

    // ---------------------------------------------------------------- 會走動的動物（v0.9.3 B11 擎天崗的黃牛）
    /** 不能戰鬥；在範圍內的可走格慢慢隨機走動；碰到會「哞～」並走開，面對牠按 A 跳出一句話 */
    buildAnimals() {
      var self = this, g = G();
      this.animals = [];
      var taken = {};
      J.MapInfo.animalSpecs(this.map).forEach(function (spec) {
        var tiles = J.MapInfo.animalTiles(self.map, spec.area, function (x, y) { return self.walkable(x, y); });
        if (!tiles.length) { console.warn('[動物] ' + self.mapId + ' ' + spec.id + ' 的範圍裡沒有可以站的格子'); return; }
        var tk = J.Assets.texKey(spec.sprite);
        // 美術交四方向走路圖（sprites.js type: "walk"，3×4 格）後就有走路動畫；暫代圖只有一張，左右用翻轉
        var walk = self.textures.exists(tk) && self.textures.get(tk).has(11);
        if (walk) self.ensureWalkAnims(tk, spec.sprite);
        for (var i = 0; i < spec.count; i++) {
          var free = tiles.filter(function (t) { return !taken[t.x + ',' + t.y] && !(t.x === self.p.tx && t.y === self.p.ty); });
          var pick = (free.length ? free : tiles)[Math.floor(Math.random() * (free.length ? free.length : tiles.length))];
          taken[pick.x + ',' + pick.y] = true;
          var spr = self.add.sprite(pick.x * T + T / 2, pick.y * T + T, tk, walk ? self.idleFrame(spec.sprite, 'down') : undefined).setOrigin(0.5, 1);
          if (!walk) spr.setScale(C.MAP_MONSTER_H / Math.max(spr.height, 1));
          self.animals.push({ spec: spec, tiles: tiles, sprite: spr, walk: walk, tx: pick.x, ty: pick.y, facing: 'down', moving: false, path: [],
            nextMove: self.time.now + 1500 + Math.random() * 3000, idx: i });
        }
      });
      g.animalLog = this.animals.length;   // 測試用
    }

    animalAt(x, y) {
      for (var i = 0; i < (this.animals || []).length; i++) { var a = this.animals[i]; if (a.tx === x && a.ty === y) return a; }
      return null;
    }

    /** 主角碰到動物：頭上冒出「哞～」，動物馬上走開（不會擋住太久） */
    bumpAnimal(a) {
      var now = this.time.now;
      if (!a.lastBump || now - a.lastBump > 1200) {
        a.lastBump = now;
        var t = this.add.text(a.sprite.x, a.sprite.y - a.sprite.displayHeight - 4, a.spec.say, { fontFamily: 'sans-serif', fontSize: '16px', color: '#2a1e22', backgroundColor: '#fffbe8', padding: { x: 6, y: 2 } })
          .setOrigin(0.5, 1).setDepth(BUBBLE_DEPTH);
        this.tweens.add({ targets: t, y: t.y - 14, alpha: 0, delay: 700, duration: 600, onComplete: function () { t.destroy(); } });
        J.Audio.play('select');
        G().animalBumps = (G().animalBumps || 0) + 1;   // 測試用
      }
      a.flee = true;
      a.path = [];
      if (!a.moving) a.nextMove = Math.min(a.nextMove, now + 250);
    }

    wanderAnimals(now) {
      var self = this, p = this.p;
      (this.animals || []).forEach(function (a) {
        if (a.moving || now < a.nextMove) return;
        var occupied = function (x, y) {
          if (x === p.tx && y === p.ty) return true;
          if (p.moving && p.prev && x === p.prev.x && y === p.prev.y) return true;
          // v1.0.6 夜班審查：主角斜走途中，兩個角落格也算佔用（動物不能走進主角正在切過的角）
          if (p.moving && p.prev && p.prev.x !== p.tx && p.prev.y !== p.ty && ((x === p.tx && y === p.prev.y) || (x === p.prev.x && y === p.ty))) return true;
          return self.animals.some(function (o) { return o !== a && o.tx === x && o.ty === y; });
        };
        var ok = {};
        a.tiles.forEach(function (t) { ok[t.x + ',' + t.y] = true; });
        var can = function (x, y) { return !!ok[x + ',' + y] && !occupied(x, y); };
        if (!a.path.length) {
          var goal = a.flee ? J.MapInfo.awayTarget(a.tiles, { x: a.tx, y: a.ty }, { x: p.tx, y: p.ty }) : J.MapInfo.wanderTarget(a.tiles, { x: a.tx, y: a.ty });
          a.flee = false;
          a.path = goal ? (J.Pathfind.findPath(can, self.size.w, self.size.h, { c: a.tx, r: a.ty }, { c: goal.x, r: goal.y }, 600) || []) : [];
          if (!a.path.length) { a.nextMove = now + 1500 + Math.random() * 2000; return; }
        }
        var t = a.path.shift();
        if (!can(t.c, t.r)) { a.path = []; a.nextMove = now + 600; return; }
        var dir = t.c > a.tx ? 'right' : t.c < a.tx ? 'left' : t.r > a.ty ? 'down' : 'up';
        a.tx = t.c; a.ty = t.r; a.facing = dir;
        a.moving = true;
        var key = a.sprite.texture.key + '-' + dir;
        if (a.walk) { if (self.anims.exists(key) && (!a.sprite.anims.isPlaying || a.sprite.anims.currentAnim.key !== key)) a.sprite.anims.play(key); }
        else if (dir === 'left' || dir === 'right') a.sprite.setFlipX(dir === 'right');
        self.tweens.add({ targets: a.sprite, x: t.c * T + T / 2, y: t.r * T + T, duration: 650, onComplete: function () {
          a.moving = false;
          // 走路途中被主角碰到（flee）：這一格走完就馬上走開，不要先停下來吃草
          if (a.path.length || a.flee) { a.nextMove = self.time.now; return; }
          if (a.walk) { a.sprite.anims.stop(); a.sprite.setFrame(self.idleFrame(a.spec.sprite, a.facing)); }
          a.nextMove = self.time.now + 2000 + Math.random() * 3500;   // 走到了就停下來吃草一下
        } });
      });
    }

    /** 戰鬥結束：打贏時原地消散，其他結果跑走；30 秒後在範圍內重生（頭目淨化後不再出現） */
    monsterRunAway(mob, defeated) {
      if (!mob || !mob.sprite) return;
      mob.active = false;
      if (defeated) {
        // 地圖睡眠前可能還有一格沒走完，先取消遊走，確保原地消散。
        this.tweens.killTweensOf(mob.sprite);
        mob.moving = false; mob.bob = null;
        mob.sprite.setScale(mob.sprite.scaleX);
        var BF = J.BattleFlow, st = G().state;
        var reduce = BF.reduceMotion(st && st.settings, BF.systemReducedMotion());
        var fade = { targets: mob.sprite, alpha: 0, duration: reduce ? 300 : 700, onComplete: function () { mob.sprite.setVisible(false); } };
        if (!reduce) fade.y = mob.sprite.y - T / 3;
        this.tweens.add(fade);
      } else {
        var dx = mob.sprite.x >= this.player.x ? T * 2.5 : -T * 2.5;
        this.tweens.add({ targets: mob.sprite, x: mob.sprite.x + dx, y: mob.sprite.y - T / 3, alpha: 0, duration: 900, onComplete: function () { mob.sprite.setVisible(false); } });
      }
      if (mob.boss && defeated) mob.respawnAt = 0;
      else mob.respawnAt = this.time.now + RESPAWN_MS;
      // BQ2 v0.6 前端B：v0.6 地圖（有 kind）同一張圖停留時不重生，離開地圖再進來（或迷宮休息點休息）才重生；精英、頭目打倒後記進存檔
      var mode = J.Puzzle ? J.Puzzle.respawnMode(this.map, mob.spawn, mob.mon) : 'timer';
      if (mode !== 'timer') mob.respawnAt = 0;
      if (defeated && J.Puzzle) {
        var st6 = G().state;
        if (mob.spawn.elite) st6.bosses[mob.id] = true;
        if (mob.spawn.respawn === 'never') J.Puzzle.flags(st6)['_spd:' + this.mapId + ':' + mob.si] = true;
        if (mob.spawn.elite || mob.spawn.respawn === 'never') G().save(true);   // 整合3（審查 L-11）：精英、不重生的怪打倒紀錄立刻存檔（中途關分頁不會再出現一次）
        this.defeatLog = (this.defeatLog || 0) + 1;
      }
    }

    // ---------------------------------------------------------------- 移動
    onPointer(pointer) {
      // v0.9.5 放大地圖（passMove 視窗）開著時，點面板外露出來的遊戲畫面也能走（只有擋路的視窗才不理會）
      if (!this.p || J.UI.blocksMove() || this.transitioning || this.entering || G().busy) return;
      var x = Math.floor(pointer.worldX / T), y = Math.floor(pointer.worldY / T);
      // 阿咕被畫到主角肩後（updatePet 的 petShift）時，點到畫面上的阿咕就當作點阿咕所在的那一格
      if (this.petShift && this.pet && this.pet.getBounds().contains(pointer.worldX, pointer.worldY)) {
        var pt = this.petTile();
        if (pt) { x = pt.x; y = pt.y; }
      }
      if (x < 0 || y < 0 || x >= this.size.w || y >= this.size.h) return;
      var target = this.interactableAt(x, y);
      if (target) {
        if (this.isAdjacent(x, y)) { this.face(x, y); this.interact(target); return; }
        // v0.7.10：點櫃台後面的店員＝走到櫃台前的客人格（已經站在那裡就直接說話）；客人格走不到才照舊找鄰格
        var guest = target.kind === 'npc' ? this.counterGuest(target.npc) : null;
        if (guest && this.walkTo(guest.x, guest.y, null)) {
          this.p.pending = { x: x, y: y, target: target };
          if (!this.p.path.length) this.arrive();
          return;
        }
        this.walkTo(x, y, target);
        return;
      }
      this.walkTo(x, y, null);
    }

    /** 螢幕座標（clientX、clientY）→ 地圖上的點，當作點了那裡（v0.9：搖桿上的輕點） */
    tapAtClient(cx, cy) {
      var canvas = this.sys.game.canvas, r = canvas.getBoundingClientRect();
      if (cx < r.left || cy < r.top || cx > r.right || cy > r.bottom) return;
      var gx = (cx - r.left) * (this.scale.width / r.width), gy = (cy - r.top) * (this.scale.height / r.height);
      var wp = this.cameras.main.getWorldPoint(gx, gy);
      this.onPointer({ worldX: wp.x, worldY: wp.y });
    }

    /** 相鄰：正交，或 v1.0.6 斜角（兩個正交鄰格至少一個可走，不能隔著牆角） */
    isAdjacent(x, y) {
      var self = this;
      return J.Move8.adjacent(this.p.tx, this.p.ty, x, y, function (cx, cy) { return self.walkable(cx, cy); });
    }

    /** 面向 (x,y)。v1.0.6 斜角的對象：轉向橫向或縱向中較接近的那個（Move8.talkFacing） */
    face(x, y) {
      var self = this, p = this.p, dx = x - p.tx, dy = y - p.ty;
      var diag = J.Move8.talkFacing(p.tx, p.ty, x, y, p.facing, function (cx, cy) { return self.walkable(cx, cy); });
      // 主角有 8 方向走路圖：斜角的對象直接面向斜角（隔著牆角的不算，talkFacing 回 null 時照舊）
      if (diag && this.hero8) diag = J.Move8.dirOf(dx, dy);
      p.facing = diag || (Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'));
      this.player.anims.stop();
      this.player.setFrame(this.idleFrame(this.heroKey, p.facing));
    }

    /**
     * 走到 (x,y)；target 不是 null 時走到它旁邊再互動。回傳是否找得到路。
     * v1.0.6 尋路用 Pathfind 的 diag:true（可以斜走、不斜穿牆角）；目標格不能站時找 8 個鄰格（Move8.planWalk）
     */
    walkTo(x, y, target) {
      var self = this, p = this.p;
      var w = function (cx, cy) { return self.walkable(cx, cy); };
      var path = J.Move8.planWalk(w, this.size.w, this.size.h, { c: p.tx, r: p.ty }, x, y, !!target, J.Pathfind);
      if (!path) return false;
      // v0.7.6 終點照原本的規則（點門外、點牆都和以前停在同一格），只把「到終點的路」改成中途不踩別的出口格：
      // N02 淡水站前走到 716 公車站時，最短路會穿過捷運光圈 (61,9) 跳出選站選單。繞不開就照原本的路
      var end = path.length ? path[path.length - 1] : null;
      if (end && path.length > 1) {
        var wx = function (cx, cy) { return w(cx, cy) && ((cx === end.c && cy === end.r) || !J.World.exitAt(self.map, cx, cy)); };
        var alt = J.Pathfind.findPath(wx, this.size.w, this.size.h, { c: p.tx, r: p.ty }, end, undefined, { diag: true });
        if (alt && alt.length) path = alt;
      }
      p.path = path;
      p.pending = target ? { x: x, y: y, target: target } : null;
      if (!p.path.length && p.pending) this.arrive();
      return true;
    }

    /**
     * v0.9.5 點放大地圖上的一格：用 A* 走過去（地圖保持開著）。點到不能走的格子（房子、NPC、水）就走到最近的可走格。
     * 不和 NPC、寶箱互動（只是走過去）。回傳目的地格子 {x, y}；走不到或現在不能走回傳 null
     */
    walkFromMap(x, y) {
      var p = this.p;
      if (!p || this.transitioning || this.entering || G().busy || J.UI.blocksMove()) return null;
      x = Math.max(0, Math.min(this.size.w - 1, x)); y = Math.max(0, Math.min(this.size.h - 1, y));
      if (!this.walkTo(x, y, null)) return null;
      var last = p.path.length ? p.path[p.path.length - 1] : { c: p.tx, r: p.ty };
      return { x: last.c, y: last.r };
    }

    /** 能走而且沒有黃牛擋著（斜走檢查牆角時也算） */
    freeAt(x, y) { return this.walkable(x, y) && !this.animalAt(x, y); }

    /**
     * 方向鍵／搖桿走一步。v1.0.6 可以斜走（Move8.resolveStep）：
     * 不斜穿牆角；只有一邊能走就順著那邊滑；兩邊都不行就原地轉向不動
     */
    tryStep(dir) {
      var p = this.p, self = this;
      if (this.pushes && this.pushStep(dir)) return true;   // 第 2 章：往推物謎題的物件走＝推
      var r = J.Move8.resolveStep(p.tx, p.ty, dir, function (x, y) { return self.freeAt(x, y); }, p.facing);
      if (!r.dir) {
        var an = this.blockingAnimal(p.tx, p.ty, dir);
        if (an) this.bumpAnimal(an);   // v0.9.3 碰到黃牛：哞～，牠會走開
        p.facing = J.Move8.faceFor(dir, p.facing, this.hero8);
        this.player.anims.stop(); this.player.setFrame(this.idleFrame(this.heroKey, p.facing));
        return false;
      }
      this.beginStep(r.x, r.y);
      return true;
    }

    /** 往 dir 走時擋路的黃牛（目標格；斜走時也看橫向、縱向那兩格） */
    blockingAnimal(x, y, dir) {
      var d = J.Move8.DIRS[dir];
      if (!d) return null;
      var cells = [[x + d[0], y + d[1]]];
      if (d[0] && d[1]) cells.push([x + d[0], y], [x, y + d[1]]);
      for (var i = 0; i < cells.length; i++) { var an = this.animalAt(cells[i][0], cells[i][1]); if (an) return an; }
      return null;
    }

    buildRaft() {
      var self = this, m = this.map, p = this.p;
      var at = J.MapInfo.onRaft(m, p.tx, p.ty) ? { x: p.tx, y: p.ty } : J.MapInfo.raftSpot(m, p.tx, p.ty);
      this.raft = {
        body: this.add.image(0, 0, J.Assets.texKey(m.raft.art), 0).setOrigin(0.5, 0.75),
        pole: this.add.image(0, 0, J.Assets.texKey(m.raft.pole), 0).setOrigin(0.5, 0.8125),
        dock: at, row: 0,
        posts: (m.notes || []).filter(function (n) { return n.kind === 'landmark' && /木樁/.test(n.label); }).map(function (n) {
          var glow = self.add.image((n.x + 0.5) * T, n.y * T + 5, self.glowTexture('#ffe08a'))
            .setBlendMode(Phaser.BlendModes.ADD).setDepth(GLOW_DEPTH).setScale(1.5).setAlpha(0.45);
          return { x: n.x, y: n.y, glow: glow };
        })
      };
    }

    syncRaft() {
      var r = this.raft, p = this.p, pl = this.player, on = J.MapInfo.onRaft(this.map, p.tx, p.ty);
      var x = pl.x, y = pl.y, alpha = 1, col = 0, map = this.map, step = p.moving ? Math.min(1, p.t / p.stepMs) : 1;
      var nudge = function (c, empty) { return J.MapInfo.raftNudge(map, c.x, c.y, r.row === 0, empty); }, n0, n1;
      if (on) {
        var dir = J.Assets.dirRow(this.map.raft.pole, p.facing);
        r.row = dir === 1 || dir === 2 ? 0 : 1;
        if (p.moving) {
          var k = Math.min(1, p.t / p.stepMs);
          col = Math.min(2, Math.floor(k * 3));
          // 從岸上跨上筏：和主角共用這一步的進度，不用等補間動畫。
          if (!J.MapInfo.onRaft(this.map, p.prev.x, p.prev.y)) {
            var dx = r.dock.x - p.tx, dy = r.dock.y - p.ty, slide = dx * dx + dy * dy <= 9;
            var left = slide ? 1 - k : k < 0.5 ? 1 : 0;
            x = p.to.x + dx * T * left; y = (p.ty + 1 + dy * left) * T - J.MapInfo.raftLift(map, p.tx, p.ty) * k;
            if (!slide) alpha = Math.abs(2 * k - 1);
          }
        }
        r.pole.setFrame(dir * 3 + col).setPosition(pl.x, pl.y);
        n1 = nudge({ x: p.tx, y: p.ty }, false);
        n0 = !p.moving ? n1 : J.MapInfo.onRaft(map, p.prev.x, p.prev.y) ? nudge(p.prev, false) : nudge(r.dock, true);
        if (r.pole.depth !== pl.depth + 0.1) r.pole.setDepth(pl.depth + 0.1);
      } else {
        x = (r.dock.x + 0.5) * T; y = (r.dock.y + 1) * T;
        n1 = nudge(r.dock, true);
        n0 = p.moving && p.prev === r.dock ? { x: nudge(r.dock, false).x, y: n1.y } : n1;   // 剛跨上岸：筏身慢慢退離木板
      }
      r.pole.setVisible(on);
      r.body.setFrame(r.row * 3 + col).setPosition(x + n0.x + (n1.x - n0.x) * step, y + n0.y + (n1.y - n0.y) * step).setAlpha(alpha);
      var depth = (on ? pl.depth : y) - 0.6;   // 比主角腳下的影子（−0.5）低一層，影子才會落在筏面上
      if (r.body.depth !== depth) r.body.setDepth(depth);
      r.posts.forEach(function (post) {
        post.glow.setVisible(Math.max(Math.abs(p.tx - post.x), Math.abs(p.ty - post.y)) <= 2);
      });
    }

    beginStep(nx, ny) {
      var p = this.p, on = this.raft && J.MapInfo.onRaft(this.map, nx, ny);
      // 腳步聲：依腳下圖塊分草地／石板／木棧道／泥地（每兩步一聲，避免太吵）
      this.stepCount = (this.stepCount || 0) + 1;
      if (this.stepCount % 2 === 0) J.Audio.play('footstep', on ? 'water' : J.Sfx ? J.Sfx.terrainOf(this.defAt(nx, ny).tile) : 'grass');
      var dx = nx - p.tx, dy = ny - p.ty;
      var dir = J.Move8.dirOf(dx, dy);
      // v1.0.6 走路圖只有四方向：斜走面向橫向，原本就面向其中一個分量方向時不轉（不閃爍）
      p.facing = J.Move8.faceFor(dir, p.facing, this.hero8);   // GDD 7.4 D1：有 8 方向圖就直接面向斜向
      p.moving = true; p.t = 0;
      p.from = { x: p.tx * T + T / 2, y: footY(this.map, p.tx, p.ty) };
      p.to = { x: nx * T + T / 2, y: footY(this.map, nx, ny) };
      // v1.0.6 斜走一步的時間是直走的 √2 倍（速度看起來一致）
      p.stepMs = J.Move8.stepMs(STEP_MS, dir) / G().moveSpeed();
      p.stepDir = dir;
      p.prev = { x: p.tx, y: p.ty };
      p.tx = nx; p.ty = ny;
      var key = this.player.texture.key + '-' + p.facing;
      if (this.raft && on !== J.MapInfo.onRaft(this.map, p.prev.x, p.prev.y)) {
        if (!on) this.raft.dock = p.prev;
        if (J.Puzzle) this.buildFollowers();
      }
      if (on) { this.player.anims.stop(); this.player.setFrame(this.idleFrame(this.heroKey, p.facing)); }
      else if (!this.player.anims.isPlaying || this.player.anims.currentAnim.key !== key) this.player.anims.play(key);
      var self = this;
      var spot = J.MapInfo.petSpot(function (x, y) { return self.walkable(x, y); }, this.size.w, this.size.h, { x: p.prev.x, y: p.prev.y }, { x: p.tx, y: p.ty }) || p.prev;
      this.petTarget = { x: spot.x * T + T / 2, y: spot.y * T + T };
      // v1.0.6 斜走：這一步的距離可能是 √2 格，番薯仔等比例加快，一定在主角走完這一步前到達（不落後、不從半路切過牆角）
      this.petDist = Math.sqrt(Math.pow(this.petTarget.x - this.pet.x, 2) + Math.pow(this.petTarget.y - this.pet.y, 2));
    }

    arrive() {
      var p = this.p, g = G();
      g.state.location = { map: this.mapId, x: p.tx, y: p.ty };
      this.checkLandmark();
      var fw = J.Puzzle && this.map.warps ? J.Puzzle.mapWarpAt(this.map, g.state, g.data.quests, p.tx, p.ty) : null;   // v0.7 同圖傳送（渡輪）；比同格的出口優先
      if (fw && !this.transitioning) { p.path = []; p.pending = null; this.player.anims.stop(); g.ferry(fw, this); return true; }
      var ex = J.World.exitAt(this.map, p.tx, p.ty);
      if (ex) { p.path = []; p.pending = null; this.goExit(ex); return true; }
      var wv = J.Puzzle ? J.Puzzle.warpAt(this.map, g.state, g.data.quests, p.tx, p.ty) : null;   // v0.6 時光機關、回程光圈
      if (wv && !this.transitioning) { p.path = []; p.pending = null; this.player.anims.stop(); g.warp(wv, this); return true; }
      if (!this.transitioning && this.checkTrigger()) return true;   // 整合：觸發區（開場鑑定師）
      if (this.rhythmPzs) this.rhythmArrive();   // 第 4 章節奏地板：走進踏板（不擋後面的動作）
      if (!p.path.length && p.pending) {
        var pend = p.pending; p.pending = null;
        this.player.anims.stop();
        this.face(pend.x, pend.y);
        this.interact(pend.target);
        return true;
      }
      return false;
    }

    goExit(ex) {
      if (this.transitioning) return;
      var g = G();
      // 第三批：出口要先完成某個委託（例：往地熱谷要先拼好謎題碎片）→ 播台詞、退回一格
      if (!g.exitOpen(ex)) { this.bounceBack(); g.exitLocked(ex, this); return; }
      // 第三批：捷運（暫時傳送點；GDD 7.3 C8 捷運系統下一批做）→ 台詞、謎題、搭車都在 game.js（G.rideMrt），最後呼叫 leaveBy
      if (ex.mrt) { g.rideMrt(ex, this); return; }
      // v0.7.11：出口的 line 有寫選單（DIALOG_MENUS）→ 退回一格、先問再走（第 7 章霧臺公車站牌）；沒寫的出口照舊直接走
      if (ex.line && (window.DIALOG_MENUS || {})[ex.line]) { this.bounceBack(); g.say(ex.line, []); return; }
      this.leaveBy(ex);
    }

    /** 主角退回上一格（出口鎖著、捷運謎題還沒解開時） */
    bounceBack() {
      var p = this.p, b = p.prev && this.walkable(p.prev.x, p.prev.y) && !J.World.exitAt(this.map, p.prev.x, p.prev.y) ? p.prev : null;
      if (!b) return false;
      p.tx = b.x; p.ty = b.y; p.path = []; p.pending = null; p.moving = false;
      this.player.setPosition(b.x * T + T / 2, footY(this.map, b.x, b.y));
      G().state.location = { map: this.mapId, x: b.x, y: b.y };
      return true;
    }

    /** 真的離開：淡出、換地圖 */
    leaveBy(ex, sfx) {
      var self = this;
      if (this.transitioning) return;
      this.transitioning = true;
      J.Audio.play(sfx || 'warp');
      J.HUD.prompt(null);
      this.cameras.main.fadeOut(250, 0, 0, 0);
      this.cameras.main.once('camerafadeoutcomplete', function () { G().changeMap(ex.to, ex.tx, ex.ty, self.p.facing); });
    }

    // ---------------------------------------------------------------- 互動
    interactableAt(x, y) {
      var i;
      for (i = 0; i < this.npcs.length; i++) if (this.npcs[i].data.x === x && this.npcs[i].data.y === y) return { kind: 'npc', npc: this.npcs[i].data };
      for (i = 0; i < this.chests.length; i++) if (this.chests[i].data.x === x && this.chests[i].data.y === y && this.chests[i].shown !== false) return { kind: 'chest', chest: this.chests[i].data };
      var sw = J.Puzzle && this.map.switches ? J.Puzzle.switchAt(this.map, x, y) : null;   // v0.7 多段拉桿（比同格的告示優先）
      if (sw) return { kind: 'switch', sw: sw };
      var pu = this.pushes ? this.pushAt(x, y) : null;   // 第 2 章推物謎題：物件、重來機關、press
      if (pu) return pu;
      var v6 = J.Puzzle ? this.v06At(x, y) : null;   // v0.6：休息點、燈座、重來拉桿、拉桿、隱藏區調查點
      if (v6) return v6;
      for (i = 0; i < this.lamps.length; i++) if (this.lamps[i].data.x === x && this.lamps[i].data.y === y) return { kind: 'lamp', lamp: this.lamps[i].data };
      // 第三批：告示牌、關著的柵門、有委託的阿咕
      for (i = 0; i < (this.notes || []).length; i++) if (this.notes[i].data.x === x && this.notes[i].data.y === y && !this.notes[i].gone) return { kind: 'note', note: this.notes[i].data };
      for (i = 0; i < (this.gates || []).length; i++) if (this.gates[i].closed && this.gates[i].data.x === x && this.gates[i].data.y === y) return { kind: 'gate', gate: this.gates[i].data };
      // v0.7.7 工6：阿咕和跟隨的夥伴不佔格，常常剛好站在主角走進來的出口格上（NI2 從 N03 進門後阿哲站在 (11,16)）。
      // 出口／傳送格上不算成「和他們說話」：點出口就是走出口，不會變成一直和阿哲說話而出不去
      var goTile = !!J.World.exitAt(this.map, x, y) || !!(J.Puzzle && J.Puzzle.warpAt && J.Puzzle.warpAt(this.map, G().state, G().data.quests, x, y)) ||
        !!(J.Puzzle && this.map.warps && J.Puzzle.mapWarpAt(this.map, G().state, G().data.quests, x, y));
      var pt = this.petTile();
      if (!goTile && pt && pt.x === x && pt.y === y && G().aguMarker && G().aguMarker()) return { kind: 'agu' };
      var fo = this.followerAt(x, y);   // v0.7 第 2 章 M3：跟隨的夥伴（阿哲）有委託／推理時可以說話
      if (fo && !goTile) return { kind: 'follower', id: fo };
      if (this.station && this.station.x === x && this.station.y === y) return { kind: 'station', station: this.station };
      var sh = J.MapInfo.shrineAt(this.map, x, y);   // v0.9.5 媽祖神像、供桌
      if (sh) return { kind: 'shrine', spot: sh };
      var an = this.animalAt(x, y);
      if (an) return { kind: 'animal', animal: an };
      return null;
    }

    /**
     * v0.7.10（技術長 2026-12-24 決定）：旅店老闆站在櫃台後面，隔一格櫃台也能說話。只有資料標了 counter 的 NPC 才算：
     * counter＝客人站的方向（"down"＝櫃台在 NPC 下面一格、客人在下面兩格）。回傳客人格與客人要面向的方向；
     * 沒標、中間那格走得過去（不是櫃台）、或客人格不能站 → null
     */
    counterGuest(npc) {
      var d = npc && npc.counter && J.Move8.DIRS[npc.counter];
      if (!d || this.walkable(npc.x + d[0], npc.y + d[1]) || !this.walkable(npc.x + 2 * d[0], npc.y + 2 * d[1])) return null;
      return { x: npc.x + 2 * d[0], y: npc.y + 2 * d[1], cx: npc.x + d[0], cy: npc.y + d[1], facing: J.Move8.dirOf(-d[0], -d[1]) };
    }

    /**
     * 面前或旁邊可以互動的東西：站的那格（車站）→ 面前那格 → 其他正交鄰格 →
     * v1.0.6 斜角（兩個正交鄰格至少一個可走才算，不能隔著牆角說話；actionKey 會先轉向再對話）
     */
    nearbyInteractable() {
      var p = this.p, self = this;
      // v0.7.10：面向櫃台站在客人格 → 和櫃台後面的店員說話（櫃台上自己有東西可調查時，那樣東西優先）
      for (var i = 0; i < (this.npcs || []).length; i++) {
        var n = this.npcs[i].data, c = this.counterGuest(n);
        if (c && c.x === p.tx && c.y === p.ty && p.facing === c.facing && !this.interactableAt(p.tx, p.ty) && !this.interactableAt(c.cx, c.cy)) return { t: this.interactableAt(n.x, n.y), x: n.x, y: n.y };
      }
      return J.Move8.nearby(p.tx, p.ty, p.facing, function (x, y) { return self.interactableAt(x, y); }, function (x, y) { return self.walkable(x, y); });
    }

    actionKey() {
      if (!this.p || J.UI.isOpen() || this.transitioning || this.entering || this.p.moving || G().busy) return;   // 地圖背景還在載入時 p 是 null
      var n = this.nearbyInteractable();
      if (n) { this.face(n.x, n.y); this.interact(n.t); }
    }

    interact(t) {
      var g = G();
      // v0.9.6（47 號 B08）放大地圖開著時和人說話、開寶箱：先關掉地圖，對話和題目才不會疊在地圖上
      if (J.UI.isOpen() && !J.UI.blocksMove()) { J.UI.closePassMove(); g.closedMapForTalk = (g.closedMapForTalk || 0) + 1; }
      this.p.path = [];
      // v0.7.8：題目、選單、確認框等擋住移動的視窗開著時不再和人說話（以前點地走到 NPC 旁會再開一段答題：
      // K02 林大哥 M3 答題框開著又說話一次 → 兩段答題，第一段的題目框留在畫面上、第二段答完還一直出「幫忙 4/3」）
      if (J.UI.blocksMove()) { this.p.pending = null; return; }
      J.HUD.prompt(null);
      if (t.kind === 'npc') { this.faceNpc(t.npc); g.talkTo(t.npc, this); }
      else if (t.kind === 'note') g.readNote(t.note, this);
      else if (t.kind === 'gate') g.gateTalk(t.gate, this);
      else if (t.kind === 'agu') g.aguTalk(this);
      else if (t.kind === 'follower') g.followerTalk(t.id, this);
      else if (t.kind === 'chest') g.openChest(t.chest, this);
      else if (t.kind === 'rest') g.restUse(t.rest, this);
      else if (t.kind === 'pzlamp') g.lampTouch(t.pz, t.lamp, this);
      else if (t.kind === 'pzreset') g.lampReset(t.pz, this);
      else if (t.kind === 'pzlever') g.leverPull(t.pz, this);
      else if (t.kind === 'pzrhythm') g.rhythmStand(t.pz, this);
      else if (t.kind === 'pzslot') g.plantSlot(t.pz, t.slot, this);
      else if (t.kind === 'pzsrc') g.plantSource(t.pz, t.src, this);
      else if (t.kind === 'pztrack') g.cartStart(t.pz, t.track, this);
      else if (t.kind === 'hidden') g.investigate(t.hidden, this);
      else if (t.kind === 'lamp') g.inspectLamp(t.lamp, this);
      else if (t.kind === 'station') g.useStation(t.station, this);
      else if (t.kind === 'shrine') g.shrineJob(this);
      else if (t.kind === 'pushblock' || t.kind === 'pushreset' || t.kind === 'pushpress') this.pushInteract(t);
      else if (t.kind === 'switch') this.switchPull(t.sw);
      else if (t.kind === 'animal') { t.animal.nextMove = Math.max(t.animal.nextMove, this.time.now + 2500); g.animalTalk(t.animal.spec); }   // 說話時先站著不動
    }

    /** 調查點的東西出現了沒：有 flag_when（例如接了委託）就看條件；圖、亮點、互動提示共用。沒有圖也沒有亮點的木牌一直都在 */
    noteReady(n) {
      if (!n.flag_when || !(n.art || n.sparkle) || !J.Puzzle) return true;
      return J.Puzzle.cond(G().state, G().data.quests, n.flag_when);
    }

    promptText(t) {
      if (t.kind === 'pzlamp' && t.pz.ui === 'moondial' && (J.Puzzle.solved(G().state, t.pz.id) || J.Puzzle.lampOn(G().state, t.pz, t.lamp))) return '看看' + t.lamp.label;   // v0.7.13：亮了就不要再叫人點亮
      if (t.kind === 'npc') return '和' + G().speaker(t.npc.id).name + '說話';
      if (t.kind === 'animal') return '摸摸' + t.animal.spec.name;
      if (t.kind === 'chest') return G().state.chests[t.chest.id] ? '看看寶箱' : '打開寶箱';
      if (t.kind === 'station') return '在' + (t.station.name || '車站') + '搭車';
      if (t.kind === 'shrine') return '在神像前轉職';
      if (t.kind === 'note') {
        if (!this.noteReady(t.note)) return '看看這裡';   // 東西還沒出現就不要先說出名字
        var after = t.note.dialog_after;   // 選填 label：提示和說明依同一個條件切換
        if (after && after.label && J.Puzzle && J.Puzzle.cond(G().state, G().data.quests, after.when)) return '看看' + after.label;
        return '看看' + (t.note.label || '告示牌');
      }
      if (t.kind === 'gate') return '看看' + (t.gate.label || '柵門');
      if (t.kind === 'agu') return '和阿咕說話';
      if (t.kind === 'follower') return '和' + G().speaker(t.id).name + '說話';
      if (t.kind === 'rest') return '在' + (t.rest.label || '休息點') + '休息';
      if (t.kind === 'pzlamp' && t.pz.prompt) return t.pz.prompt.replace('{label}', t.lamp.label || '');   // v0.7.11：選卡機關自己的說法（資料寫 prompt）；沒寫照舊
      if (t.kind === 'pzlamp' && t.pz.cards) return '把卡片放進' + t.lamp.label;
      if (t.kind === 'pzlamp') return t.lamp.label ? '點' + t.lamp.label + '的燈座' : '點' + (t.lamp.dir || '') + '邊的燈座';
      if (t.kind === 'pzreset') return '拉重來拉桿';
      if (t.kind === 'pzlever') return '拉' + (t.pz.label || '拉桿');
      if (t.kind === 'pzrhythm') return '聽' + (t.pz.label || '小咚鏘') + '的題目';
      if (t.kind === 'pzslot') return '把水草放進' + (t.slot.label || '水草槽');
      if (t.kind === 'pzsrc') return '拿' + (t.src.label || '水草') + '的水草';
      if (t.kind === 'pztrack') return '推台車上軌道 ' + t.track.n;
      if (t.kind === 'hidden') return '調查';
      if (t.kind === 'pushblock') return '推推看';
      if (t.kind === 'pushreset') return '拉重來的機關';
      if (t.kind === 'pushpress') return '往下壓';
      if (t.kind === 'switch') return '拉' + (t.sw.label || '拉桿');
      return '看看' + t.lamp.subject + '燈';
    }

    // ---------------------------------------------------------------- 每一格畫面
    update(time, delta) {
      var g = G(), p = this.p;
      if (!p || this.transitioning) return;
      var blocked = J.UI.blocksMove() || g.busy || this.entering;   // v0.9.3 放大地圖開著時也能走（passMove 視窗不擋）
      // talkTo 的服務／答題分支不一定回傳完整 Promise；以實際恢復操作為準。
      // 場景暫停時保留標記，回到地圖的第一個可操作畫格再回復，換圖則隨 npcs 重建。
      if (!blocked && !g.blocked()) this.restoreNpcFacing();
      if (p.moving) {
        p.t += delta;
        var k = Math.min(1, p.t / (p.stepMs || STEP_MS));
        this.player.x = p.from.x + (p.to.x - p.from.x) * k;
        this.player.y = p.from.y + (p.to.y - p.from.y) * k;
        if (k >= 1) {
          p.moving = false;
          if (this.arrive()) { this.syncDepths(); return; }
        }
      }
      if (!p.moving && !blocked) {
        var dir = g.heldDir();
        if (dir) { p.path = []; p.pending = null; this.tryStep(dir); }
        else if (p.path.length) {
          var n = p.path.shift();
          // v1.0.6 路徑可以斜走：走之前再檢查一次牆角（黃牛可能剛好走到橫向或縱向那一格）
          var an2 = this.blockingAnimal(p.tx, p.ty, J.Move8.dirOf(n.c - p.tx, n.r - p.ty));
          var selfMs = this;
          if (an2) { this.bumpAnimal(an2); p.path = []; }
          else if (J.Move8.canStep(p.tx, p.ty, n.c, n.r, function (x, y) { return selfMs.freeAt(x, y); })) this.beginStep(n.c, n.r); else p.path = [];
        } else if (this.player.anims.isPlaying) { this.player.anims.stop(); this.player.setFrame(this.idleFrame(this.heroKey, p.facing)); }
      }
      // 番薯仔跟在後面（防閃爍：方向有遲滯、短暫停頓不切站姿、站姿沿用目前方向、透明度平滑變化）
      this.updatePet(delta);
      if (this.followers && this.followers.length) this.updateFollowers();
      if (this.petMark && this.petMarkOn) this.petMark.setPosition(this.pet.x + T * (this.petShift < 0 ? -0.45 : 0.45) + (this.petShift || 0), this.pet.y - this.pet.displayHeight + 6);   // 阿咕比主角矮：記號放在阿咕右上（阿咕移到左肩後時放左上），不要疊在主角身上
      this.updateGhost();

      this.shrineCamera();
      this.pushCamera();
      if (this.map && this.map.cam_side) this.sideCamera();
      if (time >= this.cullAt) { this.cullAt = time + 150; this.cull(); }
      this.wanderMonsters(time);
      if (!g.busy) this.wanderAnimals(time);
      this.syncDepths();
      this.updateMotionFx(time);   // v0.6.7：呼吸、走路圖、飄動與影子
      // 5-3 D-05：戰後冷卻在第一個沒有被視窗擋住的畫格才開始算（time 是遊戲時間，不受場景睡著影響）
      if (this.cooldownPending) { var cdw = J.BattleFlow.wakeCooldown(this.cooldownPending, blocked, time, this.encounterCooldown); this.encounterCooldown = cdw.cooldown; this.cooldownPending = cdw.pending; }
      if (!blocked && time > this.encounterCooldown) this.checkEncounter();
      if (!blocked && !p.moving && !J.UI.isOpen()) {
        var near = this.nearbyInteractable();
        var self = this;
        if (near) {
          var text = this.promptText(near.t);
          J.HUD.prompt(text, function () { self.face(near.x, near.y); self.interact(near.t); });
        }
        else J.HUD.prompt(null);
      } else if (p.moving || J.UI.isOpen()) J.HUD.prompt(null);
      // 提示剛出現或換字就量一次；鏡頭移動、縮放時沿用狀態列的檢查頻率。
      if (text !== this.lastPrompt || time >= (this.seeAt || 0)) {
        this.lastPrompt = text; this.seeAt = time + 120; this.hudSeeThrough(false);
      }
    }

    /**
     * v0.6.7（老闆 2026-12-12「NPC 要有走路的動作，不是浮空！這個在BQ1就講過了」）：照一代 v4.2.2 updateSpriteFx。
     * - NPC 站著（預設＝版本 B，老闆 2026-12-13 選定）：有走路圖的原地踏步（走路格慢速播 0、1、2、1）＋腳下影子；
     *   沒有走路圖的、或除錯開關 G.debug.npcStep＝false（版本 A）：腳底固定的呼吸（只改 scaleY）＋影子。
     * - 跟隨的夥伴（阿哲）：移動時播走路圖，停下來站姿＋呼吸＋影子。主角：走路圖照舊，站著呼吸＋影子。
     * - 阿咕：上下飄（updatePet），影子留在地上。怪物（走路圖）：有腳的站著呼吸、走路播走路圖；沒腳的（蒸氣團、吊環、礦車）走或站都飄。
     * 不改 sprite.x／y（遇怪判定、深度、擋路、存檔都不受影響）；鏡頭外（隱藏）的不算；減少動態效果時呼吸、飄動、原地踏步都停。
     */
    updateMotionFx(now) {
      var MS = J.MapSheet;
      if (!MS || !MS.breath || !this.add || !this.npcs) return;
      if (!(now < this.rmAt)) {
        this.rmAt = now + 500;
        var BF = J.BattleFlow, st = G().state;
        this.rmNow = !!(BF && BF.reduceMotion && BF.reduceMotion(st && st.settings, BF.systemReducedMotion()));
      }
      // 版本 B（原地踏步）是預設（MS.NPC_IDLE_STEP，老闆 2026-12-13 選 B）；除錯開關 G.debug.npcStep＝false 切回版本 A
      var rm = this.rmNow, dbg = G().debug, stepB = dbg && typeof dbg.npcStep === 'boolean' ? dbg.npcStep : MS.NPC_IDLE_STEP === true, i;
      for (i = 0; i < this.npcs.length; i++) this.npcFx(this.npcs[i], now, rm, stepB);
      for (i = 0; i < (this.followers || []).length; i++) this.followerFx(this.followers[i], now, rm);
      var glint = rm ? 0.9 : 0.8 + 0.2 * Math.sin(now / 480);   // v0.7.10 小亮點：約 3 秒一明一暗
      (this.notes || []).forEach(function (o) { if (o.spark && o.spark.visible) o.spark.setAlpha(glint); });
      (this.hiddenSparks || []).forEach(function (o) { if (o.img.visible) o.img.setAlpha(glint); });
      var pl = this.player, p = this.p;
      if (pl && pl.scene && p) {
        if (!this.heroFx) this.heroFx = { sy0: pl.scaleY || 1 };
        var hs = this.heroFx.sy0;
        if (!p.moving && !pl.anims.isPlaying && pl.visible) hs = this.heroFx.sy0 * (1 + MS.breath(now, 2600, MS.NPC_AMP, 0, pl.height * this.heroFx.sy0, rm));
        if (pl.scaleY !== hs) pl.setScale(pl.scaleX, hs);
        this.charShadow(this.heroFx, pl, 1, 0);
      }
      var pet = this.pet;
      if (pet && pet.scene) {
        if (!this.petFx) this.petFx = {};
        this.charShadow(this.petFx, pet, MS.shadowScale(this.petLift || 0, MS.FLOAT_TOP), (0.5 - pet.originX) * pet.displayWidth);
      }
      for (i = 0; i < (this.monsters || []).length; i++) this.mobFx(this.monsters[i], now, rm);
    }
    /** NPC：原地踏步（版本 B，預設）或站姿＋呼吸（版本 A，除錯開關 npcStep＝false／沒有走路圖）；影子 */
    npcFx(n, now, rm, stepB) {
      var MS = J.MapSheet, img = n.img;
      if (!img || !img.scene || !img.setScale) { if (n.shadow && (!img || !img.scene)) { n.shadow.destroy(); n.shadow = null; } return; }
      var sy = n.sy0 || 1, key = n.data.sprite || 'npc_unknown';   // 鏡頭外（隱藏）回到原本大小
      if (img.visible) {
        // 沒有走路圖（沒有 sprite、或圖裡沒有這一格）的 NPC 不踏步，照版本 A 呼吸
        var still = n.talkRest || n.talkStill;   // 正在跟主角說話：不踏步、不呼吸（立正）
        var f = stepB && !still && n.data.sprite ? this.npcIdleFrame(key, n.facing || n.data.facing || 'down') - MS.NPC_STAND_COL + MS.idleStepCol(now, n.bph, rm) : -1;
        if (f >= 0 && img.texture.has(f)) {
          if (img.frame.name !== f) img.setFrame(f);
          n.stepB = true;
        } else {
          if (n.stepB) { var f0 = this.npcIdleFrame(key, n.facing || n.data.facing || 'down'); if (img.texture.has(f0)) img.setFrame(f0); n.stepB = false; }
          if (!still) sy = (n.sy0 || 1) * (1 + MS.breath(now, n.bp, MS.NPC_AMP, n.bph, img.height * (n.sy0 || 1), rm));
        }
      }
      if (img.scaleY !== sy) img.setScale(img.scaleX, sy);
      this.charShadow(n, img, 1, 0);
    }
    /** 跟隨的夥伴：這一格有移動＝播該方向走路圖；連續 6 格沒動＝站姿（不會一停一走地閃）＋呼吸；影子 */
    followerFx(f, now, rm) {
      var MS = J.MapSheet, img = f.img;
      if (!img || !img.scene) return;
      var sy = f.sy0 || 1;
      if (f.moved > 0.35) {
        f.still = 0;
        var ax = Math.abs(f.dx || 0), ay = Math.abs(f.dy || 0);
        var dir = J.Move8.dirOf(ax > ay * 0.5 ? Math.sign(f.dx) : 0, ay > ax * 0.5 ? Math.sign(f.dy) : 0) || f.facing;
        f.facing = dir;
        var ak = img.texture.key + '-' + dir;
        if (this.anims.exists(ak) && (!img.anims.isPlaying || img.anims.currentAnim.key !== ak)) img.anims.play(ak);
      } else if (++f.still > 6) {
        if (img.anims.isPlaying) { img.anims.stop(); img.setFrame(this.npcIdleFrame(f.key, f.facing)); }
        if (img.visible) sy = (f.sy0 || 1) * (1 + MS.breath(now, f.bp, MS.NPC_AMP, f.bph, img.height * (f.sy0 || 1), rm));
      }
      if (img.scaleY !== sy) img.setScale(img.scaleX, sy);
      this.charShadow(f, img, 1, 0);
    }
    /** 有走路圖的怪物及指定飄動的單張圖共用動作與地面影子。其他單張圖沒有 baseScale，沿用原本的伸縮。 */
    mobFx(mob, now, rm) {
      var MS = J.MapSheet, s = mob.sprite;
      if (!s || !s.scene || !mob.baseScale) return;
      if (!mob.motion) {
        var ix = mob.idx || 0;
        mob.motion = mob.sheet ? MS.motionOf(mob.mon.sprite) : 'float'; mob.gnd = MS.grounded(mob.mon.sprite);
        mob.bP = MS.mobPeriod(ix); mob.bPh = MS.mobPhase(ix, mob.bP); mob.fP = MS.floatPeriod(ix); mob.fPh = MS.floatPhase(ix, mob.fP);
      }
      var lift = mob.lift || 0, br = 0;
      if (s.visible) {
        if (mob.motion === 'float') lift = MS.floatLift(now, mob.fP, mob.fPh, rm, mob.gnd);
        else if (mob.active && !mob.moving && !s.anims.isPlaying) br = MS.breath(now, mob.bP, MS.MOB_AMP, mob.bPh, s.height * mob.baseScale, rm);
      }
      var sy = mob.baseScale * (1 + br);
      if (s.scaleY !== sy || s.scaleX !== mob.baseScale || mob.lift !== lift) {
        mob.lift = lift;
        s.setScale(mob.baseScale, sy).setOrigin(0.5, 1 + lift / Math.max(1, s.displayHeight));   // 腳底（sprite.y）不變，只把圖往上畫
      }
      mob.shadowK = mob.motion === 'float' ? MS.shadowScale(lift, mob.gnd ? MS.GROUND_TOP : MS.FLOAT_TOP) : 1;
    }
    /** 腳下影子（和怪物同一種畫法：shadowImage，寬＝顯示寬 60%）：跟著角色的位置、顯示、透明度、銷毀；ox＝圖往旁邊畫的位移（阿咕在主角肩後） */
    charShadow(hold, spr, k, ox) {
      var sh = hold.shadow;
      if (sh && !sh.scene) sh = hold.shadow = null;
      if (!spr || !spr.scene) { if (sh) { sh.destroy(); hold.shadow = null; } return; }
      var on = spr.visible && spr.alpha > 0.05;
      if (!sh) {
        if (!on) return;
        sh = hold.shadow = this.shadowImage(hold, spr.displayWidth);
      }
      if (sh.visible !== on) sh.setVisible(on);
      if (!on) return;
      var x = spr.x + (ox || 0), y = spr.y - 2, a = CHAR_SHADOW_ALPHA * Math.min(1, spr.alpha);
      if (sh.x !== x || sh.y !== y) sh.setPosition(x, y);
      if (sh.alpha !== a) sh.setAlpha(a);
      if (hold.shK !== k) { hold.shK = k; sh.setScale(hold.shBX * k, hold.shBY * k); }
      if (sh.depth !== spr.depth - 0.5) sh.setDepth(spr.depth - 0.5);
    }

    syncDepths() {
      // Phaser 每次 setDepth 都會讓整個畫面重新排序，所以只有深度真的改變、而且在鏡頭附近的才設定
      function setD(o, d) { if (o.depth !== d) o.setDepth(d); }
      setD(this.player, this.player.y);
      if (this.raft) this.syncRaft();
      setD(this.pet, this.pet.y - 0.1);
      this.monsters.forEach(function (m) { if (m.sprite && m.inView !== false) setD(m.sprite, m.sprite.y); });
      (this.animals || []).forEach(function (a) { if (a.inView !== false) setD(a.sprite, a.sprite.y); });
      this.syncMonsterShadows();   // 整合2：引擎畫的怪物影子
    }

    /**
     * 鏡頭外的東西不更新（每 150ms 檢查一次）：
     * 怪物隱藏並暫停晃動動畫（遊走改成降頻、不播補間）、NPC 隱藏並暫停動畫、備援圖塊依分區隱藏
     */
    cull() {
      var wv = this.cameras.main.worldView, m = T * 3;
      if (!wv.width) return;
      var x0 = wv.x - m, y0 = wv.y - m, x1 = wv.x + wv.width + m, y1 = wv.y + wv.height + m * 2;   // 角色圖從腳底往上長，下方多留一點
      var inView = function (x, y) { return x >= x0 && x <= x1 && y >= y0 && y <= y1; };
      this.monsters.forEach(function (mob) {
        if (!mob.sprite) return;
        var v = inView(mob.sprite.x, mob.sprite.y);
        if (v === mob.inView) return;
        mob.inView = v;
        if (mob.active) mob.sprite.setVisible(v);
        if (mob.bob) { if (v) mob.bob.resume(); else mob.bob.pause(); }
      });
      (this.animals || []).forEach(function (a) {
        var v = inView(a.sprite.x, a.sprite.y);
        if (v === a.inView) return;
        a.inView = v;
        a.sprite.setVisible(v);
      });
      this.npcs.forEach(function (n) {
        var v = inView(n.img.x, n.img.y);
        if (v === n.inView) return;
        n.inView = v;
        n.img.setVisible(v);
        n.mark.setVisible(v && !!n.markOn);
        (n.tw || []).forEach(function (t) { if (v) t.resume(); else t.pause(); });
      });
      // v0.8：鏡頭外的燈光隱藏、暫停呼吸動畫
      (this.glows || []).forEach(function (g) {
        var r = g.displayWidth / 2, v = g.x + r >= x0 && g.x - r <= x1 && g.y + r >= y0 && g.y - r <= y1;
        if (v === g.__inView) return;
        g.__inView = v;
        g.setVisible(v);
        (g.__fgCopies || []).forEach(function (p) { p.setVisible(v); });
        if (g.__tw) { if (v) g.__tw.resume(); else g.__tw.pause(); }
      });
      if (this.fgBuckets) {
        var FB = BUCKET * T, fon = {}, fkeys = [];
        for (var fy = Math.floor(y0 / FB); fy <= Math.floor(y1 / FB); fy++) for (var fx = Math.floor(x0 / FB); fx <= Math.floor(x1 / FB); fx++) { fon[fx + ',' + fy] = true; fkeys.push(fx + ',' + fy); }
        var fkey = fkeys.join(';');
        if (fkey !== this.fgBucketKey) {
          this.fgBucketKey = fkey;
          var fb = this.fgBuckets;
          Object.keys(fb).forEach(function (k) { var v = !!fon[k]; fb[k].forEach(function (o) { if (o.visible !== v) o.setVisible(v); }); });
        }
      }
      if (this.buckets) {
        var B = BUCKET * T, on = {}, keys = [];
        for (var by = Math.floor(y0 / B); by <= Math.floor(y1 / B); by++) for (var bx = Math.floor(x0 / B); bx <= Math.floor(x1 / B); bx++) { on[bx + ',' + by] = true; keys.push(bx + ',' + by); }
        var key = keys.join(';');
        if (key !== this.bucketKey) {
          this.bucketKey = key;
          var self = this;
          Object.keys(this.buckets).forEach(function (k) {
            var v = !!on[k];
            self.buckets[k].forEach(function (o) {
              // 地面（在圖層裡）只切換顯示；樹冠、屋頂等要和角色排序的，直接拿出／放回畫面清單，排序時就不用排它們
              if (o.__ground) { if (o.visible !== v) o.setVisible(v); }
              else if (v && !o.displayList) o.addToDisplayList();
              else if (!v && o.displayList) o.removeFromDisplayList();
            });
          });
        }
      }
    }

    /** 名牌從原位算起，先排上面的，再讓下面的小牌避開移過的牌子。只移文字，不移機關或碰撞格。 */
    placeMapLabels(box, card, z) {
      var labels = [], moved = [], hit = J.BattleFlow.rectsOverlap;
      var heroes = [box(this.player), box(this.pet)];
      (this.followers || []).forEach(function (f) { heroes.push(box(f.img)); });
      function add(s, group) {
        if (!s || !s.scene || (!s.visible && !s.labelHiddenByHud)) return;
        if (s.labelY === undefined) s.labelY = s.y;
        if (s.labelDepth === undefined) s.labelDepth = s.depth;
        // 用原位的矩形重算，不必先把暫時隱藏的名牌打開。
        var rect = box({ visible: true, x: s.x, y: s.labelY, originX: s.originX, originY: s.originY,
          displayWidth: s.displayWidth, displayHeight: s.displayHeight });
        labels.push({ img: s, rect: rect, group: group });
      }
      add(this.stationLabel);
      (this.v06Objs || []).forEach(function (o) { add(o.title, o.pz); add(o.label, o.pz); });
      (this.switchObjs || []).forEach(function (o) { add(o.txt); });
      (this.signs || []).forEach(function (o) { add(o.img); });
      if (this.mechObjs) this.mechObjs.carts.forEach(function (o) { add(o.tag); });
      labels.sort(function (a, b) { return a.rect.top - b.rect.top; }).forEach(function (o) {
        var s = o.img, r = o.rect, top = r.top;
        function below(b, sameGroup) {
          if (!hit(r, b) && !(sameGroup && r.top < b.bottom + 4)) return;
          r.bottom += b.bottom + 4 - r.top;
          r.top = b.bottom + 4;
        }
        below(card);
        moved.forEach(function (prev) {
          // 池名下方的一排短牌一起讓位，保持各欄對齊。
          below(prev.rect, o.group && o.group === prev.group && s.labelY > prev.img.labelY);
        });
        var shift = r.top - top;
        var hide = shift > 0 && (shift > T * z || heroes.some(function (h) { return hit(r, h); }));
        var shifted = shift > 0 && !hide;
        var y = shifted ? s.labelY + shift / z : s.labelY;
        if (s.y !== y) s.y = y;
        if (hide || s.labelHiddenByHud) s.labelHiddenByHud = hide;
        if (s.visible === hide) s.setVisible(!hide);
        if (shifted) moved.push(o);
        // 移到牆頂時仍要看得見，回原位就還原圖層。
        var depth = shifted ? FG_IMG_DEPTH + 2 : s.labelDepth;
        if (s.depth !== depth) s.setDepth(depth);
      });
    }

    /** 用和狀態列相同的螢幕座標檢查完整踏板、燈座（含里程樁、記號磚）和名牌。 */
    placePuzzlePrompt(box, panels, heroes) {
      var el = document.getElementById('prompt');
      if (!el || el.hidden) return;
      var avoid = [], hit = J.BattleFlow.rectsOverlap, room = this.rhythmHere();
      var W = window.innerWidth, H = window.innerHeight, pad = document.getElementById('pad');
      var avoidHeroesAtStart = H > W && pad && !pad.hidden;
      if (avoidHeroesAtStart) avoid = heroes.slice();
      if (room) room.pads.forEach(function (r) {
        avoid.push(box({ visible: true, x: r.pad.x * T, y: r.pad.y * T, originX: 0, originY: 0, displayWidth: 2 * T, displayHeight: 2 * T }));
      });
      (this.v06Objs || []).forEach(function (o) {
        if (o.kind === 'lamp' || o.kind === 'rhythm') avoid.push(box(o.img), box(o.label), box(o.title));
      });
      if (!avoid.length) { el.style.translate = ''; return; }
      // offsetTop 不含上次的位移，每次都從 CSS 原位試放，避免兩個位置來回跳。
      var w = el.offsetWidth, h = el.offsetHeight, x = (W - w) / 2, y = el.offsetTop;
      function fits(left, top) {
        var r = { left: left, top: top, right: left + w, bottom: top + h };
        return left >= 0 && top >= 0 && r.right <= W && r.bottom <= H && !avoid.some(function (b) { return hit(r, b); });
      }
      if (fits(x, y)) { el.style.translate = ''; return; }
      if (!avoidHeroesAtStart) avoid = avoid.concat(heroes);
      avoid.push(panels.buttons, panels.minimap);
      document.querySelectorAll('#rhythm-hud, #pad .joystick, #pad button').forEach(function (e) {
        if (e.offsetParent !== null) avoid.push(e.getBoundingClientRect());
      });
      var top = Math.max((panels.card || {}).bottom || 0, (panels.buttons || {}).bottom || 0) + 6;
      var right = W - w - 8, mid = (H - h) / 2;
      // 優先靠邊；直式譜板和搖桿之間放不下時，比照地名提示借用狀態卡的位置。
      var spots = [[right, y], [8, y], [x, top], [right, mid], [8, mid], [right, top], [8, top]];
      if (panels.card) spots.push([panels.card.left + (panels.card.width - w) / 2, panels.card.top + (panels.card.height - h) / 2]);
      var spot = spots.find(function (p) { return fits(p[0], p[1]); });
      el.style.translate = spot ? (spot[0] - x) + 'px ' + (spot[1] - y) + 'px' : '';
    }

    /**
     * 5-3 D-06：主角（和緊跟的阿咕）在畫面上和 HUD 面板（狀態卡、上排按鈕、小地圖）重疊時，那個面板變半透明（CSS .hud-see），
     * 蓋住附近人物時也收起狀態卡中次要的欄位。離開就恢復；off＝全部恢復（戰鬥、換圖）。
     */
    hudSeeThrough(off) {
      var hud = typeof document !== 'undefined' && document.getElementById('hud');   // node 單元測試（沒有 DOM）直接跳過
      if (!hud) { this.fullHudCard = null; return; }
      var els = { card: hud.querySelector('.hud-card'), buttons: hud.querySelector('.hud-buttons'), minimap: hud.querySelector('.minimap') };
      var on = [], npcOver = false, npcOnly = false, seeObj = [], fullCard = null;
      if (!off && !hud.hidden && this.player && this.sys && this.sys.isActive()) {
        var cam = this.cameras.main, cv = this.game.canvas.getBoundingClientRect(), k = cv.width / (this.scale.width || 1), wv = cam.worldView, z = cam.zoom * k;
        var box = function (s) {
          if (!s || !s.visible) return null;
          var x = cv.left + (s.x - wv.x) * z, y = cv.top + (s.y - wv.y) * z, w = s.displayWidth * z, hh = s.displayHeight * z;
          return { left: x - w * s.originX, top: y - hh * s.originY, right: x + w * (1 - s.originX), bottom: y + hh * (1 - s.originY) };
        };
        var heroes = [box(this.player), box(this.pet)].filter(Boolean);
        // v0.7.11：有搖桿時大字幕（委託完成……）放在最上面；主角剛好站在那裡（橫放的室內圖）→ 改放到主角腳下，不蓋住主角
        var ban = document.querySelector && !(document.getElementById('pad') || { hidden: true }).hidden && document.querySelector('.big-banner'), me0 = heroes[0];
        if (ban && me0 && !ban.style.top) {
          var br = ban.getBoundingClientRect();
          if (J.BattleFlow.rectsOverlap(me0, br) && me0.bottom + 4 + br.height <= window.innerHeight) { ban.style.top = Math.round(me0.bottom + 4) + 'px'; ban.classList.add('low'); }
        }
        var panels = {};
        Object.keys(els).forEach(function (n) { var e = els[n]; panels[n] = e && e.offsetParent !== null ? e.getBoundingClientRect() : null; });
        if (this.map && z > 0) {
          this.placeMapLabels(box, panels.card, z);
          this.placePuzzlePrompt(box, panels, heroes);
        }
        // 用縮小前的寬高判斷重疊，避免藏起欄位後就立刻展開。
        var rect = panels.card;
        if (rect) {
          fullCard = this.fullHudCard || { width: rect.right - rect.left, height: rect.bottom - rect.top };
          panels.card = { left: rect.left, top: rect.top, right: rect.left + fullCard.width, bottom: rect.top + fullCard.height };
        }
        on = J.BattleFlow.panelsOverHero(heroes, panels);
        // v0.7.9：狀態卡蓋到主角旁邊（可以說話的距離）的人物也要看得到；只管狀態卡，距離和透明度在 config.js HUD_SEE_NPC
        var SN = J.CONFIG.HUD_SEE_NPC, me = this.player, far = (SN.RANGE + 0.5) * J.CONFIG.TILE;
        var who = (this.npcs || []).map(function (n) { return n.img; }).concat((this.monsters || []).filter(function (m) { return m.boss && m.active; }).map(function (m) { return m.sprite; }));   // 人物＋站定的頭目
        var near = who.filter(function (s) { return s && Math.abs(s.x - me.x) <= far && Math.abs(s.y - me.y) <= far; }).map(box).filter(Boolean);
        npcOver = J.BattleFlow.panelsOverHero(near, { card: panels.card }).length > 0;
        npcOnly = npcOver && on.indexOf('card') < 0;   // 縮小看 npcOver：主角呼吸時頭頂在卡片邊緣上下動，看 npcOnly 會一直縮小又放大
        // v0.7.11：手機上狀態卡、小地圖會蓋住遠一點的頭目、小亮點、水草槽、軌道 → OBJ_RANGE 格內被蓋到也變半透明
        var reach = (SN.OBJ_RANGE + 0.5) * J.CONFIG.TILE, hid = (SN.HIDDEN_RANGE + 0.5) * J.CONFIG.TILE;
        var things = who.slice((this.npcs || []).length)
          .concat((this.notes || []).filter(function (o) { return (o.spark && o.spark.visible) || (o.data && o.data.art); }).map(function (o) { return o.img.visible ? o.img : o.spark; }))
          .concat((this.v06Objs || []).filter(function (o) { return /^pz(slot|src|track)$/.test(o.kind); }).map(function (o) { return o.img; }))
          .concat((this.props || []).concat(this.puzzleArts || [], this.v06Objs || [], (this.gates || []).filter(function (o) { return o.closed; })).filter(function (o) { return o.data && o.data.see; }).map(function (o) { return o.img; }))   // v0.7.14：設了 see 的擺設（第 6 章接駁車、月光石）、機關附圖（轉盤）、燈座和還關著的柵門；沒顯示的由 box 略過
          .concat((this.v06Objs || []).filter(function (o) { return o.kind === 'hidden' && o.hidden && o.hidden.at && Math.abs(o.hidden.at.x * T + T / 2 - me.x) <= hid && Math.abs(o.hidden.at.y * T + T - me.y) <= hid; }).map(function (o) { return o.img; }))   // v0.7.14：走到隱藏處入口旁邊（HIDDEN_RANGE 格內）→ 蓋住的石頭、裂縫也要看得到；離遠了不讓開，免得直接洩漏位置
          .filter(function (s) { return s && Math.abs(s.x - me.x) <= reach && Math.abs(s.y - me.y) <= reach; }).map(box).filter(Boolean);
        seeObj = J.BattleFlow.panelsOverHero(things, { card: panels.card, minimap: panels.minimap }).filter(function (n) { return on.indexOf(n) < 0; });
      }
      this.fullHudCard = npcOver ? fullCard : null;
      if (els.card) {
        els.card.classList.toggle('compact', npcOver);
        els.card.style.opacity = npcOnly || seeObj.indexOf('card') >= 0 ? String(J.CONFIG.HUD_SEE_NPC.OPACITY) : '';
      }
      if (els.minimap) els.minimap.style.opacity = seeObj.indexOf('minimap') >= 0 ? String(J.CONFIG.HUD_SEE_NPC.OPACITY) : '';
      this.seeNpc = npcOnly;   // 測試用
      var BF = J.BattleFlow, st = G().state;   // 遊戲裡的「減少動態」設定（和系統設定）→ 直接切換，不淡入淡出
      hud.classList.toggle('reduce-motion', !!(st && BF.reduceMotion && BF.reduceMotion(st.settings, BF.systemReducedMotion())));
      Object.keys(els).forEach(function (n) { if (els[n]) els[n].classList.toggle('hud-see', on.indexOf(n) >= 0); });
      this.seeThrough = on;   // 測試用
    }

    /** 效能數據（測試用）：畫面上的物件數、看得見的怪物數 */
    perfInfo() {
      var shown = 0;
      this.children.list.forEach(function (o) { if (o.visible) shown++; });
      return {
        objects: this.children.list.length, visibleObjects: shown,
        monsters: this.monsters.length, monstersInView: this.monsters.filter(function (m) { return m.inView !== false && m.active; }).length,
        bigMap: this.bigMap, chunks: this.bgChunks ? this.bgChunks.length : 0, maxTex: this.maxTex(), size: [this.size.w, this.size.h]
      };
    }

    checkEncounter() {
      var px = this.player.x, py = this.player.y;
      for (var i = 0; i < this.monsters.length; i++) {
        var m = this.monsters[i];
        if (!m.active || !m.sprite) continue;
        var dx = m.sprite.x - px, dy = m.sprite.y - py;
        var near = Math.abs(dx) < T * 0.65 && Math.abs(dy) < T * 0.65;
        // v0.9.3 最終頭目：孩子選了「明天再來」之後，要先離開一下才會再問
        if (m.waitLeave) { if (Math.abs(dx) > T * 1.5 || Math.abs(dy) > T * 1.5) m.waitLeave = false; continue; }
        if (near) { this.startBattle(m); return; }
      }
    }

    startBattle(mob) {
      var self = this, g = G();
      this.p.path = []; this.p.pending = null;
      this.p.moving = false;
      this.player.setPosition(this.p.tx * T + T / 2, this.p.ty * T + T - (this.map.raft ? J.MapInfo.raftLift(this.map, this.p.tx, this.p.ty) : 0));
      // v0.7 smoke_c02：走到一半開戰時主角直接放到下一格、沒經過 arrive() → 存檔位置要跟著改（出口格不寫，讀檔不站在出口上）
      if (!J.World.exitAt(this.map, this.p.tx, this.p.ty)) g.state.location = { map: this.mapId, x: this.p.tx, y: this.p.ty };
      this.player.anims.stop();
      this.encounterCooldown = Infinity;
      // v0.9.3（老闆核准）最終頭目戰前先看今天還剩多少時間（剩 25 分鐘以上直接進場；10～25 分鐘讓孩子選；不到 10 分鐘明天再來）
      if (mob.boss && g.isFinalBoss(mob.mon, this.map) && !mob.gateOk) {
        J.HUD.prompt(null);
        g.finalBossGate().then(function (ok) {
          if (!self.sys || !self.sys.isActive()) return;
          if (ok) { mob.gateOk = true; self.startBattle(mob); mob.gateOk = false; return; }
          mob.waitLeave = true;
          self.encounterCooldown = self.time.now + 800;
        });
        return;
      }
      J.HUD.prompt(null);
      J.Audio.play('encounter');
      // v0.7.14：閃白到換成戰鬥畫面這 0.26 秒不能再走。以前按著方向鍵會多走一、兩格，打完回來就不在頭目那一格，後面的劇情接不上（E04 稻種罐）
      this.entering = true;
      this.cameras.main.flash(250, 255, 255, 255);
      this.time.delayedCall(260, function () { G().startBattle(mob, self); });
    }

    /** 小地圖用：地圖大小、背景、NPC、出口、店家、怪物、主角位置（格子座標） */
    minimapInfo() {
      var self = this, g = G();
      return {
        mapId: this.mapId, name: this.map.name, w: this.size.w, h: this.size.h,
        bg: this.hasBg ? this.textures.get('map:' + this.bgFile).getSourceImage() : null,
        walk: function (x, y) { return self.walkable(x, y); },
        player: { x: this.p.tx, y: this.p.ty },
        // v0.9.5 mark：有委託可以接（'new'）或可以回報（'ready'）→ 小地圖、放大地圖畫「！」（和頭頂的記號同一個判斷 G.npcMarker）
        npcs: this.npcs.filter(function (n) { return !n.data.virtual; }).map(function (n) { var mk = g.npcMarker(n.data); return { id: n.data.id, name: g.speaker(n.data.id).name, x: n.data.x, y: n.data.y, mark: mk ? (mk === 'ready' ? 'ready' : 'new') : null }; }),
        exits: (this.map.exits || []).map(function (e) { return { x: e.x, y: e.y, to: e.to, name: (g.data.maps[e.to] || {}).name || e.to }; }),
        shops: (this.signs || []).map(function (s) { return { kind: s.spot.kind, text: s.spot.text, x: s.spot.npcX, y: s.spot.npcY }; }),
        station: this.station ? { x: this.station.x, y: this.station.y, name: this.station.name } : null,
        places: J.MapInfo.placeLabels(this.map),   // v0.9.5 放大地圖上寫地點名稱（金包里慈護宮等）
        chests: J.Puzzle ? [] : this.chests.map(function (c) { return { x: c.data.x, y: c.data.y, open: !!g.state.chests[c.data.id] }; }),   // v0.6（v2 第五節）：小地圖不標寶箱
        monsters: this.monsters.filter(function (m) { return m.active; }).map(function (m) { return { id: m.id, x: m.tx, y: m.ty, boss: m.boss }; })
      };
    }

    /**
     * v0.9.5 媽祖的祝福（在神像前轉職）：金色光柱從上方灑在主角身上、光芒旋轉、四周冒出光點（約 1.6 秒）。
     * 不閃爍刺眼（亮度柔和、沒有快速明暗交替）。G.blessCount 測試用
     */
    blessFx() {
      var self = this, x = this.player.x, y = this.player.y - T * 0.8;
      G().blessCount = (G().blessCount || 0) + 1;
      var glow = this.add.image(x, y, this.glowTexture('#ffe08a')).setBlendMode(Phaser.BlendModes.ADD).setDepth(62000).setScale(0.2).setAlpha(0);
      this.tweens.add({ targets: glow, scale: 3.2, alpha: { from: 0.95, to: 0 }, duration: 1600, ease: 'Sine.out', onComplete: function () { glow.destroy(); } });
      // 光柱
      var beam = this.add.rectangle(x, y - T * 3, T * 1.6, T * 7, 0xfff2b0, 0.55).setBlendMode(Phaser.BlendModes.ADD).setDepth(62001).setScale(0.2, 1);
      this.tweens.add({ targets: beam, scaleX: 1, alpha: { from: 0.6, to: 0 }, duration: 1500, ease: 'Sine.inOut', onComplete: function () { beam.destroy(); } });
      // 旋轉的光芒（8 道）
      var rays = this.add.graphics({ x: x, y: y }).setDepth(62002).setBlendMode(Phaser.BlendModes.ADD);
      rays.fillStyle(0xffe9a0, 0.5);
      for (var i = 0; i < 8; i++) {
        var a = i * Math.PI / 4, a1 = a - 0.09, a2 = a + 0.09, R = T * 3;
        rays.fillTriangle(0, 0, Math.cos(a1) * R, Math.sin(a1) * R, Math.cos(a2) * R, Math.sin(a2) * R);
      }
      rays.setScale(0.3);
      this.tweens.add({ targets: rays, angle: 90, scale: 1.2, alpha: { from: 0.9, to: 0 }, duration: 1600, ease: 'Sine.out', onComplete: function () { rays.destroy(); } });
      [0, 250, 500].forEach(function (d) { self.time.delayedCall(d, function () { if (self.player) self.sparkle(self.player.x, self.player.y - T, 0xffe08a); }); });
      if (this.statueImg) this.tweens.add({ targets: this.statueImg, alpha: { from: 1, to: 0.75 }, duration: 400, yoyo: true });
    }

    /** 小地圖點 NPC：在遊戲畫面閃一下那個位置 */
    flashAt(x, y) {
      this.sparkle(x * T + T / 2, y * T + T / 2, 0x7be0ff);
      var ring = this.add.circle(x * T + T / 2, y * T + T / 2, T * 0.8).setStrokeStyle(3, 0xffd34d).setDepth(61000);
      this.tweens.add({ targets: ring, scale: 1.6, alpha: 0, duration: 450, repeat: 3, onComplete: function () { ring.destroy(); } });
    }

    onWake(data) {
      this.entering = false;
      this.cameras.main.fadeIn(250, 0, 0, 0);
      this.checkLit();   // v0.7 ND2：打倒呼呼號（戰鬥）回到地圖時燈亮
      // 5-3 D-05：場景睡著時 this.time.now 停在戰鬥開始那一刻，不能拿來起算；改記「還沒開始算的 2 秒」，update 在可以操作時才起算
      this.encounterCooldown = Infinity;
      this.cooldownPending = J.BattleFlow.ENCOUNTER_COOLDOWN_MS;
      if (data.mob) this.monsterRunAway(data.mob, data.result === 'win');
      this.refreshMarkers();
      this.updateLamps();
    }
  }

  window.JQ = window.JQ || {};
  window.JQ.MapScene = MapScene;
})();
