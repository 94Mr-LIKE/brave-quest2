/*
 * 遊戲設定常數（可調參數集中在這裡）
 * 改這裡的數字不需要動其他程式；node 測試也讀這份。
 */
(function () {
  'use strict';
  var CONFIG = {
    GAME_TITLE: '勇者大冒險II',
    GAME_SUBTITLE: '怪盜與消失的文物',

    // 畫面（GDD 7.3 C7、6.1；老闆裁示高解析）：邏輯格子 48px、內部解析度 960×540（16:9；三年級版 32px、640×360 的 1.5 倍）
    TILE: 48,
    VIEW_W: 960,
    VIEW_H: 540,

    // 地圖上角色的顯示高度（sprites.js 有 mapH 時以 sprites.js 為準）；三年級版 40／64 依格子放大 1.5 倍
    MAP_MONSTER_H: 60,     // 一般怪物在地圖上的高度
    MAP_BOSS_H: 96,        // 頭目在地圖上的高度
    STEP_MS: 210,          // 走一格的時間（毫秒）；斜走 ×√2（systems/move8.js）
    HUD_SEE_NPC: { RANGE: 1, OBJ_RANGE: 7, HIDDEN_RANGE: 2, OPACITY: 0.3 },   // 左上狀態卡蓋到主角旁邊（RANGE 格內，含斜角）的人物時變半透明；OBJ_RANGE＝頭目、小亮點、水草槽、軌道（小地圖蓋到也算）；HIDDEN_RANGE＝離隱藏處入口幾格內才讓開；OPACITY＝那時的不透明度

    // 戰鬥
    BOSS_DAMAGE_MULT: 1.3,
    // 戰鬥背景：maps.js 的 battle_bg 若對得到 assets/battle/bb_<名稱>.png 就用它；否則用這張「地圖 ID → 戰鬥背景」對照表
    // bb_expo_lawn（花博草坪）v0.7.13 補上；bb_beitou、bb_thermal（GDD 6.3）美術還沒交，沒有圖時退回草地
    BATTLE_BG_BY_MAP: { T01: 'expo_lawn', T02: 'beitou', T03: 'thermal' },
    BATTLE_BG_ALIAS: {},
    // 直放戰鬥背景的地面後緣 y（以圖高 540 計，未個別量測的新圖用 245）。缺少地面資料的背景照原倍率顯示。
    BATTLE_BG_GROUND_Y: {
      c01_museum: 265, c01_yuanshan: 254, c01_pier_night: 283, c01_shilin: 250, c01_wanhua: 250,
      c01_dadaocheng_day: 245, c01_tunnel: 245, c02_jiufen_dusk: 245, c03_harbor_day: 245,
      c06_beach_night: 245, c06_coast_day: 245, c06_ricefield: 245, c06_seacave: 245, c06_taitung: 245,
      c04_coast: 165, c04_geothermal: 165, c04_logpond: 167, c04_plaza_night: 165, c04_reed_night: 165, c04_river: 165, c04_tunnel: 165,
      expo_lawn: 245
    },
    MONSTER_RESPAWN_MS: 30000,

    // 虛擬搖桿
    JOYSTICK_SIZE: 150,    // 搖桿底座直徑（px，CSS 像素）
    JOYSTICK_DEADZONE: 0.25, // 拖不到這個比例不會走
    TOUCH_BUTTON_SIZE: 76  // A/B 鍵直徑（至少 64px）
  };
  if (typeof window !== 'undefined') { window.JQ = window.JQ || {}; window.JQ.CONFIG = CONFIG; }
  if (typeof module !== 'undefined') module.exports = CONFIG;
})();
