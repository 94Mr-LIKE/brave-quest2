/*
 * 勇者大冒險 — 職業（v1.0 第一批：48 號 v2 規格，26 號第 4、5 節）
 * 撰寫：遊戲數值設計師（48 號）；前端照 48 號 F1 寫成資料
 *
 * 能力＝max( round((基礎＋成長×(職業等級−1)) × mods × (1＋transfer_step×n)), 保底 )   ← 48 號 2.1
 *   基礎 PLAYER_BASE；成長 JOB_RULES.growth（所有職業一樣）；n＝已出師的職業數（不含目前職業；見習 Lv10、初級 Lv30 算出師）
 *   保底：每次轉職記下「轉職前能力（不含裝備）× floor_ratio」，各項取以前保底的較大值
 * 欄位：
 *   tier：novice（見習，技能職階係數 0.9）／basic（初級 1.0）
 *   mods：{hp, mp, atk, def} 職業倍率（48 號 2.2；劍士 1.20/0.60/1.40/1.10，老闆「物攻、力量調強」）
 *   fav：拿手科目（答對傷害 ×bonus）；trait：被動特性（48 號 2.5）
 *   wf／af：能用的武器／防具類別（items.js 的 fam；gen＝通用，大家都能用）
 *   skills：[{ id, lv（這個職業幾級學會）, name, eff（26 號 5.3 效果代碼）, arg, mp, desc, fx:{type, color, ms} }]   ← 26 號 5.5 第 1–50 號
 *     fx.type：slash 斬擊、strike 打擊、fire 火焰、ice 冰、thunder 雷、wind 風、water 水、light 光、heal 治療、buff 增益、debuff 減益、
 *              note 音符、star 星星、comic 搞笑、summon 召喚、coin 金幣、smoke 煙霧、arrow 箭、wave 聲波、burst 爆炸（26 號 5.4）
 * 主角走路圖 sprite key：女生 sprite_f＝'hero_'＋職業 id，男生 sprite_m＝'heroM_'＋職業 id。
 *   開放哪些職業由 JOB_RULES.open_jobs 決定（2026-10-12 7 個新職業的走路圖交件，12 個職業全開）。
 */
window.PLAYER_BASE = { hp: 30, mp: 10, atk: 6, def: 0 };

(function () {
  function S(id, lv, name, eff, arg, mp, desc, type, color, ms, kind, elem, target) {
    return { id: id, lv: lv, name: name, eff: eff, arg: arg, mp: mp, desc: desc, fx: { type: type, color: color, ms: ms }, kind: kind, elem: elem, target: target };
  }
  function J(id, o) { o.sprite_f = 'hero_' + id; o.sprite_m = 'heroM_' + id; return o; }

  window.JOBS = {
    novice: J('novice', {
      name: "見習冒險者", tier: "novice", mods: { hp: 1.00, mp: 1.00, atk: 1.00, def: 1.00 }, fav: null, bonus: 1.0, trait: {},
      wf: [], af: [],
      skills: [
        S('nov_cheer', 4, "加油打氣", "heal", { r: 0.25 }, 2, "答對一題，回復一些體力。", "heal", "#7CFC8A", 800, "heal", null, "self"),
        S('nov_strike', 8, "用力一擊", "hit", { p: 1.4 }, 2, "答對一題，用力打一下。", "slash", "#FFFFFF", 500, "phys", null, "one")
      ],
      desc: "剛出發的冒險者。什麼都學一點。見習 10 級、通過立志小考，就能轉職。"
    }),
    swordsman: J('swordsman', {
      name: "劍士", tier: "basic", mods: { hp: 1.20, mp: 0.60, atk: 1.40, def: 1.10 }, fav: "數學", bonus: 1.5,
      trait: { power: 1.15, dmgTaken: 0.9 }, wf: ["sword", "axe"], af: ["heavy"],
      skills: [
        S('sw_wind', 7, "破風斬", "hit", { p: 1.5 }, 3, "劍快得像風，砍一下。", "slash", "#CFE8FF", 500, "phys", "風", "one"),
        S('sw_wall', 14, "鐵壁架式", "guard", { m: 0.5, t: 3 }, 5, "接下來被打 3 次，傷害減半。", "buff", "#C0C8D0", 750, "support", null, "self"),
        S('sw_twin', 21, "雙刃旋風", "hit", { p: 0.8 }, 8, "轉一圈，砍到每一隻怪物。", "slash", "#E0F0FF", 500, "phys", "風", "all"),
        S('sw_quake', 28, "大地裂斬", "hit", { p: 3 }, 14, "用盡全力劈下，地面裂開。", "slash", "#C8913A", 500, "phys", "土", "one"),
        S('sw_steel', 30, "鋼鐵一閃", "hit", { p: 2.2 }, 9, "劍光一閃，接土招更痛。", "slash", "#E8E8F0", 500, "phys", "金", "one")
      ],
      desc: "力量最大的職業：所有攻擊傷害 ×1.15，被怪物打到的傷害少一成。拿手科目是數學。"
    }),
    fighter: J('fighter', {
      name: "武鬥家", tier: "basic", mods: { hp: 1.15, mp: 0.60, atk: 1.25, def: 0.90 }, fav: "英語", bonus: 1.5,
      trait: { critFrac: 0.4 }, wf: ["fist"], af: ["light"],
      skills: [
        S('fi_combo', 7, "連環拳", "multi", { n: 2, p: 0.8 }, 3, "左一拳右一拳，連打兩下。", "strike", "#FFA040", 550, "phys", "火", "one"),
        S('fi_breath', 14, "深呼吸", "charge", { m: 2.2 }, 4, "吸一口氣，下一擊變超強。", "buff", "#FFD34D", 750, "support", null, "self"),
        S('fi_kick', 21, "旋風腿", "hit", { p: 0.8 }, 8, "轉身一掃，踢到每一隻。", "wind", "#9EF0C0", 700, "phys", "風", "all"),
        S('fi_hundred', 28, "百烈拳", "multi", { n: 5, p: 0.65 }, 15, "拳頭快到看不見，打五下。", "strike", "#FF8030", 550, "phys", "火", "one"),
        S('fi_finish', 30, "必殺正拳", "crit", { p: 1.8 }, 10, "一定爆擊，接火招更痛。", "strike", "#C8913A", 550, "phys", "土", "one")
      ],
      desc: "答得快就容易會心一擊（會心的時間比別人長）。拿手科目是英語。"
    }),
    mage: J('mage', {
      name: "魔法師", tier: "basic", mods: { hp: 0.90, mp: 1.60, atk: 0.80, def: 0.90 }, fav: "自然", bonus: 1.5,
      trait: { skillPow: 1.15 }, wf: ["staff"], af: ["robe"],
      skills: [
        S('mg_fire', 7, "小火球", "hit", { p: 1.6 }, 3, "丟出一顆小火球。", "fire", "#FF6A2A", 650, "magic", "火", "one"),
        S('mg_ice', 14, "冰晶箭", "hit_weak", { p: 1.9, m: 0.8, t: 2 }, 6, "冰箭打中，怪物變沒力。", "ice", "#8FD8FF", 700, "magic", "水", "one"),
        S('mg_meteor', 21, "流星雨", "hit", { p: 0.8 }, 9, "小流星落下，打中每一隻。", "light", "#FFB0F0", 800, "magic", "光", "all"),
        S('mg_bolt', 28, "落雷術", "hit_stun", { p: 2.8, t: 1 }, 13, "雷打下來，怪物麻得不能動。", "thunder", "#FFF06A", 700, "magic", "木", "one"),
        S('mg_rock', 30, "岩石砲", "hit", { p: 2.4 }, 10, "變出大石頭，接火球更痛。", "strike", "#B08050", 550, "magic", "土", "one")
      ],
      desc: "魔力最高，攻擊技能威力 ×1.15。拿手科目是自然。"
    }),
    priest: J('priest', {
      name: "祭司", tier: "basic", mods: { hp: 1.00, mp: 1.30, atk: 0.90, def: 1.00 }, fav: "社會", bonus: 1.5,
      trait: { healPow: 1.2 }, wf: ["staff"], af: ["robe"],
      skills: [
        S('pr_light', 7, "療癒之光", "heal", { r: 0.3 }, 3, "回復三成體力。", "heal", "#7CFC8A", 800, "heal", null, "self"),
        S('pr_barrier', 14, "守護結界", "guard", { m: 0.5, t: 3 }, 5, "張開光罩，被打 3 次都減半。", "buff", "#BFEFFF", 750, "support", null, "self"),
        S('pr_great', 21, "大療癒", "heal", { r: 0.7 }, 8, "回復七成體力。", "heal", "#A8FFB8", 800, "heal", null, "self"),
        S('pr_vow', 28, "不倒祈願", "revive", { r: 0.5 }, 12, "這場累倒時，會馬上站起來。", "light", "#FFFBE0", 800, "support", null, "self"),
        S('pr_holy', 30, "聖光之輪", "hit", { p: 0.8 }, 8, "光圈擴散，照到每一隻。", "light", "#FFF6C0", 800, "magic", "光", "all")
      ],
      desc: "會回復的守護型：回復技能效果 ×1.2。拿手科目是社會。"
    }),
    dancer: J('dancer', {
      name: "舞者", tier: "basic", mods: { hp: 0.90, mp: 1.10, atk: 1.00, def: 0.90 }, fav: "數學", bonus: 1.5,
      trait: { evade: 0.10 }, wf: ["dagger", "perform"], af: ["light"],
      skills: [
        S('da_tap', 7, "旋轉踢踏", "hit", { p: 1.5 }, 3, "跳著舞踢一下。", "strike", "#FF8FC8", 550, "phys", "風", "one"),
        S('da_charm', 14, "迷惑舞步", "stun", { t: 1 }, 5, "怪物看傻了，下次忘了攻擊。", "debuff", "#D9A0FF", 750, "support", null, "one"),
        S('da_ribbon', 21, "彩帶旋風", "hit", { p: 0.8 }, 8, "彩帶轉成旋風，捲到每一隻。", "wind", "#FF70B0", 700, "phys", "風", "all"),
        S('da_vigor', 28, "元氣之舞", "heal", { r: 0.45 }, 7, "跳一支舞，回復體力。", "heal", "#FFC0E0", 800, "heal", null, "self"),
        S('da_finale', 30, "閃亮終曲", "multi", { n: 3, p: 0.8 }, 10, "轉三圈，閃亮踢三下。", "star", "#FFE0F8", 900, "phys", "光", "one")
      ],
      desc: "答錯時有一成機會閃過怪物的攻擊。拿手科目是數學。"
    }),
    archer: J('archer', {
      name: "弓箭手", tier: "basic", mods: { hp: 0.95, mp: 0.90, atk: 1.00, def: 0.90 }, fav: "英語", bonus: 1.5,
      trait: { time: 1.2, drop: 1.5 }, wf: ["dagger"], af: ["light"],
      skills: [
        S('ar_quick', 7, "快手連射", "multi", { n: 2, p: 0.8 }, 3, "手好快，連射兩箭。", "arrow", "#E8E8E8", 500, "phys", "木", "one"),
        S('ar_fire', 14, "火焰箭", "hit", { p: 1.7 }, 4, "箭頭著火，接木招更痛。", "fire", "#FF7A3A", 650, "phys", "火", "one"),
        S('ar_rain', 21, "箭雨", "hit", { p: 0.8 }, 8, "一大片箭，射到每一隻。", "arrow", "#C8E6A0", 500, "phys", "木", "all"),
        S('ar_night', 28, "暗夜突襲", "crit", { p: 2.6 }, 14, "從影子裡出手，一定爆擊。", "slash", "#6A5ACD", 500, "phys", "闇", "one"),
        S('ar_shadow', 30, "影子步", "time_up", { m: 1.5, t: 3 }, 5, "腳步變輕，3 題時間變長。", "smoke", "#8A8AA0", 700, "support", null, "self")
      ],
      desc: "動作快，答題時間條多兩成（家長把答題時間關掉時，改成每場戰鬥可以閃過一次答錯後的攻擊）；打倒怪物時比較容易掉東西。拿手科目是英語。"
    }),
    bard: J('bard', {
      name: "吟遊詩人", tier: "basic", mods: { hp: 0.90, mp: 1.30, atk: 0.90, def: 0.90 }, fav: "國語", bonus: 1.5,
      trait: { mpRegen: 0.05 }, wf: ["perform"], af: ["robe"],
      skills: [
        S('bd_song', 7, "鼓舞之歌", "time_up", { m: 1.5, t: 1, atk: 1.2 }, 3, "下一題時間變長，也打得比較痛。", "note", "#FFE066", 900, "support", null, "self"),
        S('bd_chorus', 14, "音波合唱", "hit", { p: 0.8 }, 6, "歌聲變音波，傳到每一隻。", "wave", "#FFE8A0", 900, "magic", "風", "all"),
        S('bd_echo', 21, "回聲詩篇", "heal", { r: 0.45 }, 7, "念一首詩，回復四成多體力。", "heal", "#9FF0D0", 800, "heal", null, "self"),
        S('bd_epic', 28, "英雄敘事詩", "atk_up", { m: 1.6, t: 3 }, 12, "唱出英雄故事，3 次攻擊變強。", "note", "#FFD34D", 900, "support", null, "self"),
        S('bd_lullaby', 30, "安眠曲", "stun", { t: 1 }, 5, "唱首搖籃曲，怪物打瞌睡。", "note", "#B0C4FF", 900, "support", null, "one")
      ],
      desc: "會幫自己加油的輔助型：打倒怪物後回復一點魔力。拿手科目是國語。"
    }),
    sailor: J('sailor', {
      name: "船員", tier: "basic", mods: { hp: 1.20, mp: 0.60, atk: 1.10, def: 1.10 }, fav: "社會", bonus: 1.5,
      trait: { fleeSure: true }, wf: ["axe"], af: ["heavy"],
      skills: [
        S('sa_anchor', 7, "船錨重擊", "hit", { p: 1.6 }, 3, "甩出船錨砸下去。", "strike", "#4A6FA5", 550, "phys", "金", "one"),
        S('sa_splash', 14, "浪花潑潑", "hit_weak", { p: 0.6, m: 0.8, t: 2 }, 6, "潑一大片浪花，每隻都變弱。", "water", "#3FA9F5", 800, "phys", "水", "all"),
        S('sa_charge', 21, "拔錨衝鋒", "hit", { p: 2.4 }, 9, "像船一樣衝過去。", "strike", "#2F80ED", 550, "phys", "金", "one"),
        S('sa_wave', 28, "大浪來襲", "hit", { p: 1 }, 15, "招來大浪，捲到每一隻。", "water", "#1E6FD9", 800, "phys", "水", "all"),
        S('sa_net', 30, "大漁網", "hit", { p: 2.4 }, 10, "甩出漁網，接水招更痛。", "wave", "#8BC28B", 900, "phys", "木", "one")
      ],
      desc: "逃跑一定成功（頭目戰還是不能逃）。拿手科目是社會。"
    }),
    shepherd: J('shepherd', {
      name: "牧羊人", tier: "basic", mods: { hp: 1.00, mp: 1.00, atk: 1.00, def: 1.00 }, fav: "自然", bonus: 1.5,
      trait: { petHit: 0.15 }, wf: ["whip"], af: ["light"],
      skills: [
        S('sh_dog', 7, "牧羊犬出動", "pet", { p: 1.8 }, 3, "牧羊犬衝出來幫忙咬一口。", "summon", "#F5DEB3", 900, "phys", "土", "one"),
        S('sh_pillow', 14, "綿羊抱枕", "guard", { m: 0.5, t: 3 }, 5, "抱著軟綿綿的羊，被打不痛。", "buff", "#FFFFFF", 750, "support", null, "self"),
        S('sh_parade', 21, "羊群大遊行", "hit", { p: 0.8 }, 8, "羊群跑過去，撞到每一隻。", "summon", "#FFF8E7", 900, "phys", "土", "all"),
        S('sh_tea', 28, "青草茶", "heal", { r: 0.5 }, 7, "喝一口青草茶，回復體力。", "heal", "#8BD17C", 800, "heal", null, "self"),
        S('sh_bigdog', 30, "大狗狗衝鋒", "pet", { p: 2.6 }, 10, "大狗狗衝撞，接土招更痛。", "summon", "#E8C890", 900, "phys", "金", "one")
      ],
      desc: "答對時，阿咕有時會追加一擊。拿手科目是自然。"
    }),
    jester: J('jester', {
      name: "搞笑藝人", tier: "basic", mods: { hp: 1.00, mp: 1.00, atk: 0.90, def: 0.90 }, fav: "國語", bonus: 1.5,
      trait: { laugh: 0.08 }, wf: ["perform"], af: ["light"],
      skills: [
        S('je_joke', 7, "冷笑話", "stun", { t: 1 }, 3, "講個冷笑話，怪物凍住了。", "comic", "#FFE45C", 1000, "support", null, "one"),
        S('je_banana', 14, "香蕉皮", "hit", { p: 1.8 }, 5, "怪物踩到香蕉皮滑一跤。", "comic", "#FFD23F", 1000, "phys", "木", "one"),
        S('je_popper', 21, "拉炮大合奏", "hit", { p: 0.8 }, 8, "拉炮砰砰響，嚇到每一隻。", "burst", "#FF9AD8", 900, "phys", "火", "all"),
        S('je_stage', 28, "爆笑大舞台", "random", { table: [["hit", 2.4], ["hit", 3.2], ["hit", 4], ["heal", 0.6]] }, 14, "表演開始！會發生什麼呢？", "comic", "#FF6FD8", 1000, "phys", null, "one"),
        S('je_laugh', 30, "笑聲回春", "heal", { r: 0.5 }, 8, "哈哈大笑，體力回來了。", "heal", "#FFB347", 800, "heal", null, "self")
      ],
      desc: "答錯時，怪物有時會笑到忘了攻擊。拿手科目是國語。"
    }),
    tamer: J('tamer', {
      name: "魔物大師", tier: "basic", mods: { hp: 1.00, mp: 1.10, atk: 0.95, def: 0.95 }, fav: "自然", bonus: 1.5,
      trait: { friendCard: 0.05 }, wf: ["whip"], af: ["light"],
      skills: [
        S('ta_friend', 7, "朋友來幫忙", "pet", { p: 1.6 }, 3, "怪物朋友跑出來幫你打。", "summon", "#9BE564", 900, "phys", "木", "one"),
        S('ta_command', 14, "馴獸口令", "weaken", { m: 0.7, t: 3 }, 5, "喊一聲口令，怪物變乖了。", "debuff", "#C6A15B", 750, "support", null, "one"),
        S('ta_wild', 21, "野性呼喚", "hit", { p: 0.8 }, 8, "朋友們一起衝，撞每一隻。", "summon", "#6BBF59", 900, "phys", "木", "all"),
        S('ta_roar', 28, "百獸齊鳴", "hit", { p: 3 }, 14, "所有朋友一起大叫。", "wave", "#E0C060", 900, "phys", "風", "one"),
        S('ta_bird', 30, "火焰鳥朋友", "pet", { p: 2.4 }, 10, "火焰鳥飛來，接木招更痛。", "summon", "#FF8A50", 900, "phys", "火", "one")
      ],
      desc: "打倒怪物時，有時會收到「怪物朋友卡」。拿手科目是自然。"
    }),
    merchant: J('merchant', {
      name: "商人", tier: "basic", mods: { hp: 1.00, mp: 0.80, atk: 0.95, def: 1.00 }, fav: "數學", bonus: 1.5,
      trait: { gold: 1.25 }, wf: ["dagger"], af: ["light"],
      skills: [
        S('me_bead', 7, "算盤彈珠", "hit", { p: 1.5 }, 3, "彈出算盤珠子。", "strike", "#C68E4E", 550, "phys", "金", "one"),
        S('me_boom', 14, "生意興隆", "hit_gold", { p: 1, g: 1.3 }, 4, "打一下，這場金幣變多。", "coin", "#FFD700", 750, "phys", null, "one"),
        S('me_rain', 21, "金幣雨", "hit", { p: 0.8 }, 8, "金幣嘩啦啦，砸到每一隻。", "coin", "#FFC800", 750, "phys", "金", "all"),
        S('me_safe', 28, "大鐵櫃", "hit", { p: 3 }, 14, "搬出大鐵櫃，咚一聲砸下。", "strike", "#8A8A8A", 550, "phys", "土", "one"),
        S('me_haggle', 30, "討價還價", "weaken", { m: 0.7, t: 2 }, 8, "跟每隻怪殺價，都變沒力。", "debuff", "#E8B04A", 750, "support", null, "all")
      ],
      desc: "戰鬥拿到的金幣 ×1.25。拿手科目是數學。"
    }),
    // BQ2 v0.6（03b R15）：盜賊。v0.6.5（2026-12-12）走路圖交件（定稿_一轉_v2），加進 open_jobs（數值設計師建議開放；台北章仍沒有轉職地點）。
    // mods（舊 4 項）是給現有畫面的換算【推論】：hp←體、mp←智、atk←力、def←體；新引擎讀 mods6。
    thief: J('thief', {
      name: "盜賊", tier: "basic", mods: { hp: 0.90, mp: 0.85, atk: 1.00, def: 0.90 }, fav: "社會", bonus: 1.5,
      trait: { first: true, steal: 0.08 }, wf: ["knife"], af: ["light"],
      skills: [
        S('th_pick', 7, "神奇口袋", "steal", { p: 1.5 }, 3, "打一下，順手拿怪物的東西。", "coin", "#FFD34D", 750, "phys", "金", "one"),
        S('th_sneak', 14, "元氣小偷", "hit_drain", { p: 1.8, r: 0.5 }, 5, "打一下，把力氣偷來補自己。", "smoke", "#9080C0", 700, "phys", "闇", "one"),
        S('th_fan', 21, "飛刀滿天", "hit", { p: 0.8 }, 8, "飛刀散開，射中每一隻。", "slash", "#C0E0FF", 500, "phys", "金", "all"),
        S('th_star', 28, "流星飛刀雨", "hit", { p: 3 }, 14, "一大把飛刀像流星落下。", "star", "#E0E8FF", 900, "phys", "金", "one"),
        S('th_shadow', 30, "影子雙刀", "multi", { n: 2, p: 1.2 }, 10, "影子一起出手，接金招更痛。", "smoke", "#8080A0", 700, "phys", "水", "one")
      ],
      desc: "動作最快：每回合一定先出手；答對打中時，有時會順手拿到怪物身上的東西。拿手科目是社會。"
    })
  };

  // BQ2 v0.6（03b R3、R16）：六項能力倍率 mods6（力 STR／體 VIT／速 AGI／智 INT／精神 SPI／幸運 LUK）。框架第 7 節。
  var M6 = {
    novice: [1.00, 1.00, 1.00, 1.00, 1.00, 1.00], swordsman: [1.40, 1.15, 0.90, 0.60, 0.85, 0.90], fighter: [1.25, 1.00, 1.20, 0.60, 0.75, 1.00],
    mage: [0.80, 0.90, 0.95, 1.60, 1.25, 0.95], priest: [0.90, 1.00, 0.90, 1.30, 1.35, 1.00], dancer: [1.00, 0.90, 1.25, 1.10, 1.00, 1.05],
    archer: [1.00, 0.95, 1.20, 0.90, 0.90, 1.10], bard: [0.90, 0.90, 1.05, 1.30, 1.10, 1.05], sailor: [1.10, 1.15, 0.95, 0.60, 0.85, 1.00],
    shepherd: [1.00, 1.00, 1.00, 1.00, 1.00, 1.00], jester: [0.90, 0.95, 1.00, 1.00, 0.95, 1.25], tamer: [0.95, 1.00, 1.00, 1.10, 1.00, 1.05],
    merchant: [0.95, 1.00, 0.95, 0.80, 0.90, 1.30], thief: [1.00, 1.00, 1.30, 0.85, 0.85, 1.25]
  };
  function six(a) { return { STR: a[0], VIT: a[1], AGI: a[2], INT: a[3], SPI: a[4], LUK: a[5] }; }
  Object.keys(M6).forEach(function (id) { window.JOBS[id].mods6 = six(M6[id]); });

  /*
   * 中級、高級職業（03b R16；框架第 7 節）：資料先放，台北章轉不到（中級第 11 章、高級破關後開放，D10-B）。
   * 放在 JOBS_LATER，不放進 JOBS：還沒有走路圖，放進 JOBS 會出現在職業選單與驗證裡。技能表（技能重編 v1.1）已經寫在這裡，開放轉職時再搬進 JOBS。
   * 欄位：recipe 配方（要出師哪些職業）、favs 拿手科目（多科；fav＝第一科，給舊程式）、mods6、trait（新特性代碼見 README_資料格式.md）
   */
  function L(id, name, tier, recipe, m, favs, trait, desc, skills) {
    return J(id, { name: name, tier: tier, recipe: recipe, mods6: six(m), fav: favs[0], favs: favs, bonus: 1.5, trait: trait, wf: [], af: [], skills: skills, desc: desc });
  }
  var ALL5 = ["社會", "自然", "國語", "數學", "英語"];
  window.JOBS_LATER = {
    battlemaster: L('battlemaster', "戰鬥大師", "inter", ["swordsman", "fighter"], [1.40, 1.35, 1.10, 0.75, 1.00, 1.00], ["數學", "英語"], { critMult: 1.7 }, "爆擊傷害 ×1.7。", [
      S('bm_cross', 5, "十字斬", "multi", { n: 2, p: 0.85 }, 4, "劍和拳交叉，打兩下。", "slash", "#F0F0F0", 500, "phys", "金", "one"),
      S('bm_focus', 12, "鬥氣集中", "charge", { m: 2.4 }, 5, "集中力氣，下一擊超強。", "buff", "#FFB040", 750, "support", null, "self"),
      S('bm_whirl', 20, "迴旋大斬", "hit", { p: 0.85 }, 10, "大轉一圈，打到每一隻。", "slash", "#D0F0FF", 500, "phys", "風", "all"),
      S('bm_break', 30, "破岩拳", "crit", { p: 1.8 }, 12, "一定爆擊，石頭也打破。", "strike", "#C8913A", 550, "phys", "土", "one"),
      S('bm_final', 40, "霸王連斬", "multi", { n: 4, p: 0.85 }, 18, "連砍四下，接土招更痛。", "slash", "#FFFFFF", 500, "phys", "金", "one")
    ]),
    magicknight: L('magicknight', "魔法戰士", "inter", ["swordsman", "mage"], [1.10, 1.25, 0.95, 1.20, 1.20, 0.95], ["數學", "自然"], { skillPow: 1.1, dmgTaken: 0.9 }, "技能 +10%，被打少一成。", [
      S('mk_flame', 5, "火焰劍", "enchant", { elem: "火", t: 3 }, 4, "劍冒火，3 次普攻帶火。", "fire", "#FF6A2A", 650, "support", "火", "self"),
      S('mk_frost', 12, "冰霜劍", "hit_weak", { p: 1.5, m: 0.8, t: 2 }, 6, "冰劍一砍，怪物變沒力。", "ice", "#8FD8FF", 700, "phys", "水", "one"),
      S('mk_wave', 20, "魔力衝擊波", "hit", { p: 0.85 }, 10, "劍揮出光波，打每一隻。", "light", "#E0D0FF", 800, "magic", "光", "all"),
      S('mk_shield', 30, "魔法盾", "guard", { m: 0.4, t: 3 }, 8, "魔法盾擋住六成傷害。", "buff", "#B0A0FF", 750, "support", null, "self"),
      S('mk_thunder', 40, "雷光劍", "hit_stun", { p: 3, t: 1 }, 18, "劍帶雷光，怪物麻得不能動。", "thunder", "#FFF06A", 700, "phys", "木", "one")
    ]),
    sage: L('sage', "賢者", "inter", ["priest", "mage"], [0.85, 1.10, 0.95, 1.60, 1.45, 1.00], ["社會", "自然"], { skillPow: 1.15, healPow: 1.15 }, "回復與攻擊技能 +15%。", [
      S('sg_breeze', 5, "治癒之風", "heal", { r: 0.4 }, 5, "溫柔的風，回復四成體力。", "heal", "#A8FFD0", 800, "heal", null, "self"),
      S('sg_arrow', 12, "光之矢", "hit", { p: 1.7 }, 5, "射出一道光做的箭。", "light", "#FFFBE0", 800, "magic", "光", "one"),
      S('sg_vine', 20, "藤蔓之網", "hit_weak", { p: 0.7, m: 0.8, t: 2 }, 10, "藤蔓纏住每隻，都變弱。", "wind", "#6BBF59", 700, "magic", "木", "all"),
      S('sg_wall', 30, "智慧結界", "guard", { m: 0.4, t: 3 }, 9, "大結界擋住六成傷害。", "buff", "#BFEFFF", 750, "support", null, "self"),
      S('sg_nova', 40, "火焰流星", "hit", { p: 1.1 }, 20, "火流星落下，接木招更痛。", "fire", "#FF8A3A", 650, "magic", "火", "all")
    ]),
    paladin: L('paladin', "聖騎士", "inter", ["priest", "fighter"], [1.15, 1.10, 1.10, 1.10, 1.20, 1.05], ["社會", "英語"], { dmgTaken: 0.8 }, "被打少兩成。", [
      S('pa_fist', 5, "聖光拳", "hit", { p: 1.5 }, 4, "拳頭發光，打一下。", "strike", "#FFF6C0", 550, "phys", "光", "one"),
      S('pa_shield', 12, "聖盾", "guard", { m: 0.5, t: 3 }, 6, "舉起聖盾，傷害減半。", "buff", "#FFFBE0", 750, "support", null, "self"),
      S('pa_heal', 20, "聖光治療", "heal", { r: 0.5 }, 7, "光照下來，回復一半體力。", "heal", "#A8FFB8", 800, "heal", null, "self"),
      S('pa_cross', 30, "光之十字", "hit", { p: 0.9 }, 12, "光十字展開，照每一隻。", "light", "#FFF0A0", 800, "phys", "光", "all"),
      S('pa_grand', 40, "聖光大十字", "hit", { p: 3.2 }, 18, "巨大光十字，重重一擊。", "light", "#FFFFFF", 800, "phys", "光", "one")
    ]),
    superstar: L('superstar', "超級巨星", "inter", ["dancer", "bard", "jester"], [1.00, 1.00, 1.15, 1.20, 1.05, 1.15], ["國語", "數學"], { evade: 0.15, mpRegen: 0.05 }, "答錯 15% 閃避；勝利回 5% 魔力。", [
      S('ss_spot', 5, "聚光燈", "stun", { t: 1 }, 4, "燈光一照，怪物看呆了。", "light", "#FFF6A0", 800, "support", null, "one"),
      S('ss_encore', 12, "安可之歌", "atk_up", { m: 1.5, t: 3 }, 6, "觀眾喊安可，3 次攻擊變強。", "note", "#FFD34D", 900, "support", null, "self"),
      S('ss_show', 20, "炫彩舞台", "hit", { p: 0.85 }, 10, "彩色燈光掃過每一隻。", "star", "#FF9AD8", 900, "magic", "光", "all"),
      S('ss_fans', 30, "粉絲應援", "heal", { r: 0.55 }, 8, "粉絲加油，回復很多體力。", "heal", "#FFC0E0", 800, "heal", null, "self"),
      S('ss_concert', 40, "超級演唱會", "random", { table: [["hit", 3], ["hit", 3.6], ["hit", 4.2], ["heal", 0.7]] }, 18, "演唱會開始！會發生什麼？", "comic", "#FF6FD8", 1000, "magic", null, "one")
    ]),
    hunter: L('hunter', "魔物獵人", "inter", ["shepherd", "archer"], [1.15, 1.25, 1.15, 1.05, 1.10, 1.10], ["自然", "英語"], { bossDmg: 1.3 }, "打頭目傷害 +30%。", [
      S('hu_trap', 5, "黏黏陷阱", "hit_weak", { p: 1.3, m: 0.8, t: 2 }, 4, "踩到黏黏陷阱，怪物變慢。", "debuff", "#C8A060", 750, "phys", "土", "one"),
      S('hu_aim', 12, "瞄準弱點", "charge", { m: 2.4 }, 5, "瞄準好，下一擊超強。", "buff", "#FFD34D", 750, "support", null, "self"),
      S('hu_hounds', 20, "獵犬圍攻", "hit", { p: 0.85 }, 10, "獵犬們衝出，撞每一隻。", "summon", "#B0D080", 900, "phys", "木", "all"),
      S('hu_pierce', 30, "破甲箭", "crit", { p: 1.8 }, 12, "一定爆擊，盔甲也射穿。", "arrow", "#E8E8F0", 500, "phys", "金", "one"),
      S('hu_big', 40, "巨獸剋星", "hit", { p: 3.4 }, 18, "專打大傢伙，接金招更痛。", "water", "#3FA9F5", 800, "phys", "水", "one")
    ]),
    pirate: L('pirate', "海盜", "inter", ["thief", "sailor"], [1.20, 1.35, 1.20, 0.95, 1.05, 1.20], ["社會", "英語"], { gold: 1.15, fleeSure: true, dmgTaken: 0.9 }, "金幣 ×1.15、逃跑一定成功、被打少一成。", [
      S('pi_hook', 5, "鉤爪", "steal", { p: 1.3 }, 4, "鉤爪一勾，拿走東西。", "coin", "#FFD34D", 750, "phys", "金", "one"),
      S('pi_flag', 12, "海盜旗", "weaken", { m: 0.7, t: 2 }, 6, "揮旗大喊，每隻都變弱。", "debuff", "#404040", 750, "support", null, "all"),
      S('pi_cannon', 20, "砲彈連發", "hit", { p: 0.85 }, 10, "砲彈砰砰，打每一隻。", "burst", "#FF9040", 900, "phys", "火", "all"),
      S('pi_loot', 30, "寶藏大搜刮", "hit_drain", { p: 2, r: 0.4 }, 12, "搜刮力氣，補到自己身上。", "coin", "#C0A040", 750, "phys", "闇", "one"),
      S('pi_tsunami', 40, "大海嘯", "hit", { p: 1.1 }, 20, "大浪捲來，接金招更痛。", "water", "#1E6FD9", 800, "phys", "水", "all")
    ]),
    ranger: L('ranger', "遊俠", "inter", ["archer", "tamer", "merchant"], [1.10, 1.20, 1.10, 1.00, 1.05, 1.20], ["數學", "自然"], { time: 1.2, drop: 1.5, gold: 1.1 }, "時間條 ×1.2、掉寶 ×1.5、金幣 ×1.1。", [
      S('ra_twin', 5, "連珠箭", "multi", { n: 2, p: 0.85 }, 4, "咻咻，連射兩箭。", "arrow", "#C8E6A0", 500, "phys", "木", "one"),
      S('ra_tail', 12, "順風步", "time_up", { m: 1.5, t: 3 }, 5, "順著風，3 題時間變長。", "wind", "#CFE8FF", 700, "support", null, "self"),
      S('ra_volley', 20, "萬箭齊發", "hit", { p: 0.85 }, 10, "好多箭，射中每一隻。", "arrow", "#A0C878", 500, "phys", "木", "all"),
      S('ra_lucky', 30, "招財箭", "hit_gold", { p: 1.8, g: 1.5 }, 10, "射中後，這場金幣變多。", "coin", "#FFD700", 750, "phys", "金", "one"),
      S('ra_phoenix', 40, "火鳥箭", "hit", { p: 3.3 }, 18, "箭變火鳥，接木招更痛。", "fire", "#FF6A2A", 650, "phys", "火", "one")
    ]),
    rogue: L('rogue', "俠盜", "inter", ["thief", "fighter"], [1.20, 1.05, 1.35, 0.80, 0.85, 1.20], ["社會", "英語"], { first: true, critFrac: 0.4, steal: 0.10 }, "一定先出手；爆擊區間前 2/5；偷取 10%。", [
      S('ro_dash', 5, "閃電飛踢", "multi", { n: 2, p: 0.85 }, 4, "快如閃電，踢兩下。", "strike", "#9EF0C0", 550, "phys", "風", "one"),
      S('ro_sneak', 12, "偷天換日", "hit_drain", { p: 1.5, r: 0.5 }, 5, "打一下，偷力氣補自己。", "smoke", "#9080C0", 700, "phys", "闇", "one"),
      S('ro_blade', 20, "飛刀迴旋", "hit", { p: 0.85 }, 10, "飛刀轉一圈，打每一隻。", "slash", "#C0E0FF", 500, "phys", "金", "all"),
      S('ro_master', 30, "妙手空空", "steal", { p: 2 }, 10, "重重一擊，順便拿東西。", "coin", "#FFD34D", 750, "phys", "金", "one"),
      S('ro_shadow', 40, "影分身連擊", "multi", { n: 4, p: 0.9 }, 18, "分身一起打，接金招更痛。", "smoke", "#8080A0", 700, "phys", "水", "one")
    ]),
    trickster: L('trickster', "奇術師", "inter", ["thief", "mage", "jester"], [0.95, 1.00, 1.15, 1.25, 1.10, 1.25], ["社會", "自然"], { skillPow: 1.1, mirage: 0.10 }, "技能 +10%；答錯時 10% 用障眼法讓這回合敵人攻擊全部 Miss。", [
      S('tr_card', 5, "飛天撲克", "hit", { p: 1.6 }, 4, "撲克牌咻咻飛出去。", "star", "#FFFFFF", 900, "magic", "風", "one"),
      S('tr_hat', 12, "帽子戲法", "random", { table: [["hit", 2], ["hit", 2.8], ["heal", 0.4]] }, 6, "從帽子變出驚喜！", "comic", "#D9A0FF", 1000, "magic", null, "one"),
      S('tr_dove', 20, "鴿子大遊行", "hit", { p: 0.85 }, 10, "鴿子飛出，撞每一隻。", "summon", "#F0F0F0", 900, "magic", "木", "all"),
      S('tr_mirror', 30, "鏡子迷宮", "guard", { m: 0.4, t: 3 }, 9, "鏡子擋住六成傷害。", "buff", "#C0E8FF", 750, "support", null, "self"),
      S('tr_fire', 40, "火焰魔術秀", "hit", { p: 1.1 }, 20, "火焰魔術，接木招更痛。", "fire", "#FF8A3A", 650, "magic", "火", "all")
    ]),
    godhand: L('godhand', "神之手", "adv", ["battlemaster", "paladin"], [1.47, 1.42, 1.16, 1.16, 1.26, 1.10], ["數學", "英語", "社會"], { critMult: 1.7, dmgTaken: 0.8 }, "爆擊 ×1.7、被打少兩成。", [
      S('gh_fist', 5, "神速拳", "multi", { n: 3, p: 0.7 }, 5, "快到看不見，打三下。", "strike", "#FFE0A0", 550, "phys", "金", "one"),
      S('gh_aura', 15, "不動鬥氣", "guard", { m: 0.4, t: 3 }, 8, "鬥氣護身，擋六成傷害。", "buff", "#FFB040", 750, "support", null, "self"),
      S('gh_quake', 30, "天崩地裂", "hit", { p: 1 }, 14, "一拳打地，震到每一隻。", "strike", "#C8913A", 550, "phys", "土", "all"),
      S('gh_god', 45, "神之一擊", "crit", { p: 2.2 }, 16, "一定爆擊，接土招更痛。", "burst", "#FFFFFF", 900, "phys", "金", "one"),
      S('gh_hundred', 55, "神拳百連", "multi", { n: 6, p: 0.75 }, 24, "發光的拳頭連打六下。", "strike", "#FFF6C0", 550, "phys", "光", "one")
    ]),
    thundersage: L('thundersage', "天地雷鳴士", "adv", ["sage", "superstar"], [1.05, 1.16, 1.21, 1.68, 1.52, 1.21], ["社會", "自然", "國語", "數學"], { skillPow: 1.2, mpRegen: 0.08 }, "技能 +20%、勝利回 8% 魔力。", [
      S('ts_bolt', 5, "雷鳴", "hit_stun", { p: 1.8, t: 1 }, 6, "雷聲一響，怪物麻麻的。", "thunder", "#FFF06A", 700, "magic", "木", "one"),
      S('ts_rain', 15, "甘霖", "heal", { r: 0.6 }, 8, "下一場好雨，回復六成。", "heal", "#8FD8FF", 800, "heal", null, "self"),
      S('ts_storm', 30, "雷雲風暴", "hit", { p: 1 }, 14, "雷雲罩住，每隻都打到。", "thunder", "#E0E070", 700, "magic", "木", "all"),
      S('ts_sun', 45, "天火", "hit", { p: 1.2 }, 18, "天上降火，接木招更痛。", "fire", "#FF6A2A", 650, "magic", "火", "all"),
      S('ts_heaven', 55, "天地雷鳴", "hit", { p: 1.5 }, 26, "天地一起響，光打每一隻。", "thunder", "#FFFFFF", 700, "magic", "光", "all")
    ]),
    hero: L('hero', "勇者", "adv", ["battlemaster", "sage", "ranger", "superstar"], [1.47, 1.42, 1.42, 1.68, 1.52, 1.31], ALL5, { dmgTaken: 0.85 }, "五科都是拿手科目 ×1.5、被打少 15%。", [
      S('he_brave', 5, "勇氣之劍", "hit", { p: 1.8 }, 5, "鼓起勇氣，揮劍一擊。", "slash", "#FFF6C0", 500, "phys", "光", "one"),
      S('he_pray', 15, "勇者的祈禱", "heal", { r: 0.6 }, 8, "祈禱一下，回復六成體力。", "heal", "#A8FFB8", 800, "heal", null, "self"),
      S('he_five', 30, "五行連斬", "multi", { n: 5, p: 0.8, elems: ["木", "火", "土", "金", "水"] }, 16, "木火土金水，越打越痛。", "slash", "#FFE080", 500, "phys", null, "one"),
      S('he_star', 45, "勇者之星", "hit", { p: 1.2 }, 18, "星光落下，打每一隻。", "star", "#FFFBE0", 900, "phys", "光", "all"),
      S('he_final', 55, "光之聖劍", "hit", { p: 4 }, 26, "光之劍，最強的一擊。", "light", "#FFFFFF", 800, "phys", "光", "one")
    ]),
    phantom: L('phantom', "幻影盜", "adv", ["rogue", "trickster", "pirate"], [1.47, 1.42, 1.42, 1.31, 1.16, 1.31], ["社會", "英語", "自然"], { first: true, steal: 0.15, evade: 0.15, chain: 0.40 }, "一定先出手；偷取 15%；答錯 15% 閃避；五行相生連攻 +40%。", [
      S('ph_knives', 5, "幻影飛刀", "multi", { n: 3, p: 0.75, elems: ["金", "水", "木"] }, 5, "三把飛刀接著打，越來越痛。", "slash", "#C0E0FF", 500, "phys", null, "one"),
      S('ph_steal', 15, "幻影神偷", "steal", { p: 2 }, 8, "一眨眼，東西就到手。", "coin", "#FFD34D", 750, "phys", "闇", "one"),
      S('ph_mist', 30, "幻影迷霧", "guard", { m: 0.4, t: 3 }, 10, "躲進迷霧，擋六成傷害。", "smoke", "#A0A0C0", 700, "support", null, "self"),
      S('ph_cycle', 45, "五行幻影陣", "multi", { n: 5, p: 0.85, elems: ["木", "火", "土", "金", "水"] }, 18, "五個分身，五行接力打。", "smoke", "#E0D0FF", 700, "phys", null, "one"),
      S('ph_moon', 55, "月夜大怪盜", "hit", { p: 1.4 }, 26, "月光下，打中每一隻。", "star", "#B0A0E0", 900, "phys", "闇", "all")
    ])
  };
  // 03b 第 2 版 R16「可用裝備類別」定案：一代已有的照一代 wf／af；新職業用配方職業的聯集（暫用建議）
  var GEAR = {
    battlemaster: [['sword', 'axe', 'fist'], ['heavy', 'light']], magicknight: [['sword', 'axe', 'staff'], ['heavy', 'robe']],
    sage: [['staff'], ['robe']], paladin: [['staff', 'fist'], ['robe', 'light']], superstar: [['dagger', 'perform'], ['light', 'robe']],
    hunter: [['whip', 'dagger'], ['light']], pirate: [['dagger', 'axe', 'knife'], ['light', 'heavy']], ranger: [['dagger', 'whip'], ['light']],
    rogue: [['knife', 'fist'], ['light']], trickster: [['knife', 'staff', 'perform'], ['light', 'robe']],
    godhand: [['sword', 'axe', 'fist', 'staff'], ['heavy', 'light', 'robe']], thundersage: [['staff', 'dagger', 'perform'], ['robe', 'light']],
    hero: [['sword', 'axe', 'fist', 'staff', 'dagger', 'whip', 'perform'], ['heavy', 'light', 'robe']],
    phantom: [['knife', 'fist', 'staff', 'perform', 'dagger', 'axe'], ['light', 'robe', 'heavy']]
  };
  Object.keys(GEAR).forEach(function (id) { window.JOBS_LATER[id].wf = GEAR[id][0]; window.JOBS_LATER[id].af = GEAR[id][1]; });
})();

window.JOB_RULES = {
  // 勇者大冒險II（GDD 1.2、7.2 B6）：台北切片沒有轉職地點（見習 Lv10 才能轉職，台北打完約 Lv7–8）。
  // 三年級版的慈護宮神像、府城職業公會、廟公台詞都拿掉；轉職地點、立志小考台詞第 2 期再設（places 填好、change_map 指到新地圖）。
  trial_dialogs: {},
  open_jobs: ["novice", "swordsman", "fighter", "mage", "priest", "dancer", "archer", "bard", "sailor", "shepherd", "jester", "tamer", "merchant", "thief"],
  places: [],
  growth: { hp: 8, mp: 2, atk: 2, def: 0.5 },   // 48 號 2.1：所有職業一樣（GDD 4.1 沿用）
  floor_ratio: 0.5, transfer_step: 0.2,
  master_level: { novice: 10, basic: 30, inter: 50, adv: 60 },   // 出師等級；見習出師才能考 1 轉（BQ2 v0.6 R16：加中級 50；高級 60 照一代）
  tier_mult: { novice: 0.9, basic: 1.0, inter: 1.25, adv: 1.5 },  // 26 號 5.2：技能職階係數（中級、高級照一代）
  skill_slots: 4,
  // 立志小考只出四年級題目（GDD 7.2 B11；之後改成從 Curriculum 取已開放節點）
  trial: { pass: 16, per_subject: { 1: 2, 2: 2 }, time_ratio: 0.75, term: null, min_minutes_left: 15 },   // 勇者大冒險II：出題範圍由 Curriculum（走到最遠那張地圖已開放的節點）決定，不再寫死學期（GDD 7.2 B11）
  change_map: null, change_npc: null, unlock_level: 10, change_cost: 0,
  dialog_locked: null, dialog_open: null
};