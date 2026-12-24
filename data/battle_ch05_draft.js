/*
 * 勇者大冒險II — 第 5 章（花蓮縣）戰鬥草稿資料：怪物 9 隻、野怪配置 7 張圖、題目 95 題
 * 由 tools/build_chapter_battle.js 產生。來源：tools/chapters/ch05_battle.js、地圖白模與審查後題庫。
 * 請勿手動修改。怪物的圖暫借現有資產（draft_art）。
 */
window.MONSTERS_C05_DRAFT = {
 "c05_pebble": {
  "kind": "wild",
  "boss": false,
  "subject": null,
  "name": "滾滾七星石",
  "sprite": "mon_compass",
  "cat": "在地自然系",
  "elem": "土",
  "tpl": "硬殼",
  "level": 15,
  "hp": 49,
  "atk": 14,
  "pdef": 29,
  "mdef": 11,
  "agi": 19,
  "exp": 10,
  "gold": 6,
  "six": {
   "STR": 14,
   "VIT": 58,
   "AGI": 19,
   "INT": 14,
   "SPI": 22,
   "LUK": 18
  },
  "stars": [
   1,
   2
  ],
  "skill": {
   "name": "石頭滾滾",
   "rate": 0.2,
   "act": "縮成一顆圓石頭，沿著礫石灘一路滾過來",
   "kind": "phys",
   "hit": 0.1
  },
  "drops": [
   {
    "item": "c05_potion",
    "rate": 0.03
   }
  ],
  "desc": "七星潭的黑色圓礫石，長了一雙小眼睛",
  "wake": "滾滾七星石滾回礫石灘，變回一顆普通的石頭。",
  "draft_art": true,
  "draft_art_from": "mon_compass",
  "q_nodes": [
   "國語-1031",
   "數學-1050",
   "自然-1023",
   "社會-1032"
  ]
 },
 "c05_wave": {
  "kind": "wild",
  "boss": false,
  "subject": null,
  "name": "碎碎浪花",
  "sprite": "mon_steam",
  "cat": "在地自然系",
  "elem": "水",
  "tpl": "均衡",
  "level": 16,
  "hp": 45,
  "atk": 17,
  "pdef": 18,
  "mdef": 18,
  "agi": 26,
  "exp": 11,
  "gold": 6,
  "six": {
   "STR": 17,
   "VIT": 36,
   "AGI": 26,
   "INT": 17,
   "SPI": 36,
   "LUK": 19
  },
  "stars": [
   1,
   2
  ],
  "skill": {
   "name": "浪花拍拍",
   "rate": 0.2,
   "act": "捲起一道小浪往岸上一拍，濺起白白的水花",
   "kind": "magic",
   "hit": 0.3
  },
  "drops": [
   {
    "item": "c05_potion",
    "rate": 0.03
   }
  ],
  "desc": "一小團白色浪花",
  "wake": "碎碎浪花退回海裡，變成一圈泡泡。",
  "draft_art": true,
  "draft_art_from": "mon_steam",
  "q_nodes": [
   "國語-1031",
   "數學-1050",
   "自然-1023",
   "社會-1032"
  ]
 },
 "c05_mist": {
  "kind": "wild",
  "boss": false,
  "subject": null,
  "name": "飄飄山嵐",
  "sprite": "mon_strap",
  "cat": "在地自然系",
  "elem": "風",
  "tpl": "飄浮",
  "level": 17,
  "hp": 41,
  "atk": 17,
  "pdef": 12,
  "mdef": 30,
  "agi": 31,
  "exp": 12,
  "gold": 7,
  "six": {
   "STR": 17,
   "VIT": 24,
   "AGI": 31,
   "INT": 17,
   "SPI": 60,
   "LUK": 20
  },
  "stars": [
   1,
   2
  ],
  "skill": {
   "name": "霧裡看不清",
   "rate": 0.2,
   "act": "霧帶繞一大圈，把四周變得白茫茫",
   "kind": "magic",
   "hit": 0.3
  },
  "drops": [
   {
    "item": "c05_potion",
    "rate": 0.03
   }
  ],
  "desc": "一條長長的白色霧帶",
  "wake": "飄飄山嵐被風吹散，飄回山頭。",
  "draft_art": true,
  "draft_art_from": "mon_strap",
  "q_nodes": [
   "國語-1031",
   "數學-1050",
   "自然-1023",
   "社會-1032"
  ]
 },
 "c05_sparrow": {
  "kind": "wild",
  "boss": false,
  "subject": null,
  "name": "發條小麻雀",
  "sprite": "mon_clockbug",
  "cat": "發條機關",
  "elem": "金",
  "tpl": "發條機關",
  "level": 18,
  "hp": 55,
  "atk": 20,
  "pdef": 26,
  "mdef": 20,
  "agi": 25,
  "exp": 13,
  "gold": 7,
  "six": {
   "STR": 20,
   "VIT": 52,
   "AGI": 25,
   "INT": 20,
   "SPI": 40,
   "LUK": 21
  },
  "stars": [
   1,
   2
  ],
  "skill": {
   "name": "啾啾俯衝",
   "rate": 0.2,
   "act": "發條轉緊，啾一聲從上面俯衝下來",
   "kind": "phys",
   "hit": 0.1
  },
  "drops": [
   {
    "item": "c05_potion",
    "rate": 0.05
   }
  ],
  "desc": "背上有發條鑰匙的小麻雀",
  "wake": "發條小麻雀的翅膀拍不動，輕輕落到地上。",
  "draft_art": true,
  "draft_art_from": "mon_clockbug",
  "q_nodes": [
   "國語-1031",
   "數學-1050",
   "自然-1023",
   "社會-1032"
  ]
 },
 "c05_ricebug": {
  "kind": "wild",
  "boss": false,
  "subject": null,
  "name": "稻穗毛毛蟲",
  "sprite": "mon_bookworm",
  "cat": "在地自然系",
  "elem": "木",
  "tpl": "均衡",
  "level": 19,
  "hp": 52,
  "atk": 19,
  "pdef": 21,
  "mdef": 21,
  "agi": 30,
  "exp": 14,
  "gold": 7,
  "six": {
   "STR": 19,
   "VIT": 42,
   "AGI": 30,
   "INT": 19,
   "SPI": 42,
   "LUK": 22
  },
  "stars": [
   1,
   2
  ],
  "skill": {
   "name": "稻穗搖搖",
   "rate": 0.2,
   "act": "身體一節一節左右搖，稻穗沙沙響讓人分心",
   "kind": "phys",
   "hit": 0.1
  },
  "drops": [
   {
    "item": "c05_potion",
    "rate": 0.03
   }
  ],
  "desc": "身體一節一節像稻穗的毛毛蟲",
  "wake": "稻穗毛毛蟲縮成一束稻穗，躺回田埂邊。",
  "draft_art": true,
  "draft_art_from": "mon_bookworm",
  "q_nodes": [
   "國語-1031",
   "數學-1050",
   "自然-1023",
   "社會-1032"
  ]
 },
 "c05_e_survey": {
  "name": "發條測量儀瞄瞄號（精英）",
  "short_name": "瞄瞄號",
  "sprite": "mon_e_minecart",
  "kind": "elite",
  "boss": false,
  "subject": null,
  "cat": "發條機關",
  "elem": "光",
  "tpl": "發條機關",
  "escort": "c05_sparrow",
  "level": 20,
  "hp": 186,
  "atk": 28,
  "pdef": 30,
  "mdef": 23,
  "agi": 27,
  "exp": 58,
  "gold": 30,
  "six": {
   "STR": 28,
   "VIT": 60,
   "AGI": 27,
   "INT": 28,
   "SPI": 46,
   "LUK": 23
  },
  "stars": [
   2,
   2
  ],
  "skill": {
   "name": "鏡片反光",
   "rate": 0.3,
   "act": "望遠鏡筒一轉，鏡片反光一閃，讓人看不清方向",
   "kind": "magic",
   "hit": 0.4
  },
  "drops": [
   {
    "item": "c05_potion",
    "rate": 0.5
   },
   {
    "item": "c05_candy",
    "rate": 0.2
   }
  ],
  "desc": "三腳架上的發條測量望遠鏡",
  "wake": "瞄瞄號轉不動了，鏡片蓋掉下來。",
  "draft_art": true,
  "draft_art_from": "mon_e_minecart",
  "q_nodes": [
   "國語-1031",
   "數學-1050",
   "自然-1023",
   "社會-1032"
  ]
 },
 "c05_mapscroll": {
  "boss": true,
  "subject": "混合",
  "subjects": [
   "國語",
   "數學",
   "自然",
   "社會",
   "英語"
  ],
  "q_levels": [
   2,
   3
  ],
  "phases": 1,
  "last_q_level": 3,
  "drops": [],
  "name": "發條地圖捲捲號（迷宮小頭目）",
  "short_name": "捲捲號",
  "sprite": "boss_dudu",
  "kind": "mboss",
  "cat": "發條機關",
  "elem": "土",
  "phase_q": 3,
  "dialog_before": "D_C05_HD_SCROLL",
  "level": 20,
  "hp": 365,
  "atk": 27,
  "pdef": 23,
  "mdef": 23,
  "agi": 32,
  "exp": 145,
  "gold": 76,
  "six": {
   "STR": 27,
   "VIT": 46,
   "AGI": 32,
   "INT": 27,
   "SPI": 46,
   "LUK": 23
  },
  "stars": [
   2,
   3
  ],
  "skill": {
   "name": "捲起來藏路",
   "rate": 0.35,
   "act": "卷軸嘩一聲捲回去，把牆上的路線圖遮住",
   "kind": "phys",
   "hit": 0.3
  },
  "desc": "會自己捲起來的發條古地圖卷軸",
  "wake": "捲捲號的卷軸攤平，露出古地圖缺的那一塊。",
  "draft_art": true,
  "draft_art_from": "boss_dudu",
  "q_nodes": [
   "國語-1031",
   "數學-1050",
   "自然-1023",
   "社會-1032"
  ]
 },
 "b05_scarecrow": {
  "boss": true,
  "subject": "混合",
  "subjects": [
   "國語",
   "數學",
   "自然",
   "社會",
   "英語"
  ],
  "q_levels": [
   2,
   3
  ],
  "phases": 1,
  "last_q_level": 3,
  "drops": [],
  "name": "稻草人農夫（怪盜變裝）",
  "short_name": "稻草人農夫",
  "sprite": "boss_b01_appraiser",
  "kind": "tboss1",
  "cat": "怪盜",
  "elem": "木",
  "phase_q": 2,
  "next_stage": "b05_jiujiu",
  "heal_before": true,
  "dialog_before": "D_C05_BOSS_1A",
  "dialog_after": "D_C05_BOSS_1B",
  "level": 20,
  "hp": 292,
  "atk": 25,
  "pdef": 23,
  "mdef": 23,
  "agi": 32,
  "exp": 145,
  "gold": 76,
  "six": {
   "STR": 25,
   "VIT": 46,
   "AGI": 32,
   "INT": 25,
   "SPI": 46,
   "LUK": 23
  },
  "stars": [
   2,
   3
  ],
  "skill": {
   "name": "斗笠轉轉",
   "rate": 0.35,
   "act": "斗笠轉一圈，稻草手臂跟著揮一揮",
   "kind": "phys",
   "hit": 0.3
  },
  "desc": "稻草人農夫是怪盜的變裝。",
  "wake": "稻草人農夫被識破了！原來是怪盜變裝的！",
  "draft_art": true,
  "draft_art_from": "boss_b01_appraiser",
  "q_nodes": [
   "國語-1031",
   "數學-1050",
   "自然-1023",
   "社會-1032"
  ]
 },
 "b05_jiujiu": {
  "boss": true,
  "subject": "混合",
  "subjects": [
   "國語",
   "數學",
   "自然",
   "社會",
   "英語"
  ],
  "q_levels": [
   2,
   3
  ],
  "phases": 1,
  "last_q_level": 3,
  "drops": [],
  "name": "啾啾三兄弟",
  "short_name": "啾啾",
  "sprite": "boss_b01_bengbeng",
  "kind": "tboss2",
  "cat": "發條機關",
  "elem": "火",
  "stage": 2,
  "phase_q": 2,
  "stage_group": [
   "b05_jiujiu",
   "b05_jiujiu",
   "b05_jiujiu"
  ],
  "group_names": [
   "大啾",
   "二啾",
   "小啾"
  ],
  "dialog_after": "D_C05_BOSS_2_WIN",
  "level": 21,
  "hp": 126,
  "atk": 18,
  "pdef": 24,
  "mdef": 24,
  "agi": 33,
  "exp": 52,
  "gold": 27,
  "six": {
   "STR": 18,
   "VIT": 48,
   "AGI": 33,
   "INT": 18,
   "SPI": 48,
   "LUK": 24
  },
  "stars": [
   2,
   3
  ],
  "skill": {
   "name": "啾啾三重奏",
   "rate": 0.14,
   "act": "三隻一起拍翅膀，齒輪摩擦冒出小火花",
   "kind": "magic",
   "hit": 0.5
  },
  "desc": "怪盜在後面指揮的三隻發條麻雀（大啾、二啾、小啾）。",
  "wake": "啾啾三兄弟落下來了；怪盜被稻草害得打噴嚏、逃走。",
  "draft_art": true,
  "draft_art_from": "boss_b01_bengbeng",
  "q_nodes": [
   "國語-1031",
   "數學-1050",
   "自然-1023",
   "社會-1032"
  ]
 }
};
window.ITEMS_C05_DRAFT = {
 "c05_potion": {
  "name": "回復藥",
  "sprite": "item_herb",
  "price": 33,
  "kind": "consumable",
  "effect": {
   "hp": 56
  },
  "desc": "回復 56 點體力。"
 },
 "c05_candy": {
  "name": "提神糖",
  "sprite": "item_c01_candy",
  "price": 33,
  "kind": "consumable",
  "effect": {
   "mp": 15
  },
  "desc": "回復 15 點魔力。"
 },
 "c05_meibu": {
  "name": "地瓜酥",
  "sprite": "item_c01_cake",
  "price": 66,
  "kind": "consumable",
  "effect": {
   "hp": 96
  },
  "desc": "回復 96 點體力。"
 },
 "c05_halfpotion": {
  "name": "小瓶回復藥",
  "sprite": "item_c01_detox",
  "price": 18,
  "kind": "consumable",
  "effect": {
   "hp": 28
  },
  "desc": "回復 28 點體力。"
 },
 "c05_smoke": {
  "name": "煙霧彈",
  "sprite": "item_c01_smoke",
  "price": 17,
  "kind": "consumable",
  "effect": {
   "flee": true,
   "no_boss": true
  },
  "desc": "一般戰鬥一定能逃走，頭目戰不能用。"
 },
 "c05_sword": {
  "name": "稻穗短劍",
  "sprite": "item_steel_sword",
  "fam": "sword",
  "jobs": [
   "swordsman"
  ],
  "price": 590,
  "kind": "weapon",
  "atk": 11,
  "def": 0,
  "mp": 0,
  "desc": "稻穗短劍，攻擊 +11。"
 },
 "c05_axe": {
  "name": "漂流木斧",
  "sprite": "item_anchor_axe",
  "fam": "axe",
  "jobs": [
   "swordsman",
   "sailor"
  ],
  "price": 590,
  "kind": "weapon",
  "atk": 11,
  "def": 0,
  "mp": 0,
  "desc": "漂流木斧，攻擊 +11。"
 },
 "c05_gloves": {
  "name": "礫石護拳",
  "sprite": "item_gloves",
  "fam": "fist",
  "jobs": [
   "fighter"
  ],
  "price": 590,
  "kind": "weapon",
  "atk": 11,
  "def": 0,
  "mp": 0,
  "desc": "礫石護拳，攻擊 +11。"
 },
 "c05_staff": {
  "name": "松枝木杖",
  "sprite": "item_staff",
  "fam": "staff",
  "jobs": [
   "mage",
   "priest"
  ],
  "price": 590,
  "kind": "weapon",
  "atk": 9,
  "def": 0,
  "mp": 9,
  "desc": "松枝木杖，攻擊 +9、魔力 +9。"
 },
 "c05_bow": {
  "name": "竹編短弓",
  "sprite": "item_bow",
  "fam": "dagger",
  "jobs": [
   "dancer",
   "archer",
   "merchant"
  ],
  "price": 590,
  "kind": "weapon",
  "atk": 11,
  "def": 0,
  "mp": 0,
  "desc": "竹編短弓，攻擊 +11。"
 },
 "c05_clapper": {
  "name": "竹筒響板",
  "sprite": "item_clapper",
  "fam": "perform",
  "jobs": [
   "dancer",
   "bard",
   "jester"
  ],
  "price": 590,
  "kind": "weapon",
  "atk": 11,
  "def": 0,
  "mp": 0,
  "desc": "竹筒響板，攻擊 +11。"
 },
 "c05_whip": {
  "name": "稻草繩鞭",
  "sprite": "item_whip",
  "fam": "whip",
  "jobs": [
   "shepherd",
   "tamer"
  ],
  "price": 590,
  "kind": "weapon",
  "atk": 11,
  "def": 0,
  "mp": 0,
  "desc": "稻草繩鞭，攻擊 +11。"
 },
 "c05_dart": {
  "name": "礫石飛鏢",
  "sprite": "item_c01_dart_rope",
  "fam": "knife",
  "jobs": [
   "thief"
  ],
  "price": 590,
  "kind": "weapon",
  "atk": 11,
  "def": 0,
  "mp": 0,
  "desc": "礫石飛鏢，攻擊 +11。"
 },
 "c05_heavy": {
  "name": "糖廠鐵皮鎧",
  "sprite": "item_heavy_armor",
  "fam": "heavy",
  "jobs": [
   "swordsman",
   "sailor"
  ],
  "price": 470,
  "kind": "armor",
  "atk": 0,
  "def": 7,
  "mdef": 0,
  "mp": 0,
  "desc": "糖廠鐵皮鎧，物防 +7。"
 },
 "c05_light": {
  "name": "防風林背心",
  "sprite": "item_light_armor",
  "fam": "light",
  "jobs": [
   "fighter",
   "dancer",
   "archer",
   "shepherd",
   "jester",
   "tamer",
   "merchant",
   "thief"
  ],
  "price": 470,
  "kind": "armor",
  "atk": 0,
  "def": 7,
  "mdef": 0,
  "mp": 0,
  "desc": "防風林背心，物防 +7。"
 },
 "c05_robe": {
  "name": "山嵐長袍",
  "sprite": "item_robe",
  "fam": "robe",
  "jobs": [
   "mage",
   "priest",
   "bard"
  ],
  "price": 470,
  "kind": "armor",
  "atk": 0,
  "def": 6,
  "mdef": 6,
  "mp": 0,
  "desc": "山嵐長袍，物防 +6、魔防 +6。"
 },
 "c05_sickle": {
  "name": "農機扳手",
  "sprite": "item_starter_stick",
  "fam": "gen",
  "jobs": null,
  "price": 470,
  "kind": "weapon",
  "atk": 9,
  "def": 0,
  "mp": 0,
  "desc": "農機扳手，攻擊 +9。"
 },
 "c05_hat": {
  "name": "斗笠",
  "sprite": "item_c01_vest",
  "fam": "gen",
  "jobs": null,
  "price": 380,
  "kind": "armor",
  "atk": 0,
  "def": 6,
  "mdef": 0,
  "mp": 0,
  "desc": "斗笠，物防 +6。"
 },
 "c05_fine_dart": {
  "name": "黑石飛鏢（精良）",
  "sprite": "item_c01_dart_rope",
  "fam": "knife",
  "jobs": [
   "thief"
  ],
  "price": 1300,
  "kind": "weapon",
  "atk": 14,
  "def": 0,
  "mp": 0,
  "desc": "黑石飛鏢（精良），攻擊 +14。"
 },
 "c05_fine_robe": {
  "name": "霧紗長袍（精良）",
  "sprite": "item_robe",
  "fam": "robe",
  "jobs": [
   "mage",
   "priest",
   "bard"
  ],
  "price": 1030,
  "kind": "armor",
  "atk": 0,
  "def": 8,
  "mdef": 8,
  "mp": 0,
  "desc": "霧紗長袍（精良），物防 +8、魔防 +8。"
 }
};
window.ITEM_ON_GET_C05_DRAFT = {};
window.SPAWNS_C05_DRAFT = {
 "H02": [
  {
   "monster": "c05_pebble",
   "count": 2,
   "area": [
    32,
    2,
    10,
    14
   ],
   "note": "防風林和礫石岸之間的岸邊草地（北段）"
  },
  {
   "monster": "c05_wave",
   "count": 2,
   "area": [
    32,
    19,
    10,
    14
   ],
   "note": "岸邊草地（南段；只在岸上，不到水邊）"
  }
 ],
 "H03": [
  {
   "monster": "c05_mist",
   "count": 2,
   "area": [
    46,
    2,
    11,
    12
   ],
   "note": "鯉魚山東側草地（山嵐）"
  },
  {
   "monster": "c05_pebble",
   "count": 1,
   "area": [
    7,
    26,
    19,
    12
   ],
   "note": "鳳林西側田間"
  },
  {
   "monster": "c05_mist",
   "count": 1,
   "area": [
    7,
    26,
    19,
    12
   ],
   "note": "鳳林西側田間"
  }
 ],
 "H04": [
  {
   "monster": "c05_sparrow",
   "count": 2,
   "area": [
    7,
    22,
    15,
    16
   ],
   "note": "舞鶴台地田邊（S2 計數）"
  },
  {
   "monster": "c05_mist",
   "count": 1,
   "area": [
    7,
    22,
    15,
    16
   ],
   "note": "舞鶴台地"
  },
  {
   "monster": "c05_ricebug",
   "count": 1,
   "area": [
    34,
    13,
    12,
    6
   ],
   "note": "糖廠前空地與公路邊（田邊）"
  }
 ],
 "H05": [
  {
   "monster": "c05_ricebug",
   "count": 2,
   "area": [
    43,
    8,
    14,
    10
   ],
   "note": "東岸稻田"
  },
  {
   "monster": "c05_sparrow",
   "count": 1,
   "area": [
    22,
    14,
    16,
    6
   ],
   "note": "北段稻田（公路旁；v2 從碾米廠南邊空地搬來）"
  },
  {
   "monster": "b05_scarecrow",
   "count": 1,
   "area": [
    24,
    22,
    1,
    1
   ],
   "boss": true,
   "quest": "Q4_C05_M6",
   "note": "稻田中央；第一段（稻草人農夫）→ 第二段原裝＋啾啾三兄弟（b05_jiujiu ×3）；M6 完成後不再出現",
   "at": {
    "x": 24,
    "y": 22
   },
   "respawn": "never"
  }
 ],
 "H06": [
  {
   "monster": "c05_wave",
   "count": 2,
   "area": [
    34,
    8,
    12,
    11
   ],
   "note": "海岸草地北段（岸上）"
  },
  {
   "monster": "c05_sparrow",
   "count": 2,
   "area": [
    34,
    22,
    12,
    11
   ],
   "note": "海岸草地南段（S1 計數；離祭場有公路和圍欄隔開）"
  }
 ],
 "HD1": [
  {
   "monster": "c05_mist",
   "count": 2,
   "area": [
    9,
    3,
    14,
    14
   ],
   "note": "舊工具間東半＋北橫坑西段"
  },
  {
   "monster": "c05_sparrow",
   "count": 2,
   "area": [
    37,
    4,
    11,
    13
   ],
   "note": "避車大廳＋北橫坑東段"
  },
  {
   "monster": "c05_e_survey",
   "count": 1,
   "area": [
    47,
    33,
    1,
    1
   ],
   "boss": true,
   "elite": true,
   "note": "滲水池室固定位置（精英，帶 1 隻 c05_sparrow；打倒後才能放動物卡）",
   "at": {
    "x": 47,
    "y": 33
   },
   "respawn": "never",
   "group": [
    "c05_sparrow"
   ]
  }
 ],
 "HD2": [
  {
   "monster": "c05_sparrow",
   "count": 2,
   "area": [
    31,
    19,
    9,
    16
   ],
   "note": "東南避車大廳西半＋南橫坑東段"
  },
  {
   "monster": "c05_mist",
   "count": 2,
   "area": [
    8,
    19,
    9,
    16
   ],
   "note": "崩落廳東半＋南橫坑西段"
  },
  {
   "monster": "c05_mapscroll",
   "count": 1,
   "area": [
    40,
    4,
    1,
    1
   ],
   "boss": true,
   "note": "迷宮小頭目（小頭目廳；打倒後取得古地圖 B 第 3 段）",
   "at": {
    "x": 40,
    "y": 4
   },
   "respawn": "never"
  },
  {
   "monster": "c05_sparrow",
   "count": 1,
   "area": [
    7,
    1,
    8,
    11
   ],
   "note": "舊燈籠間＋北橫坑西段（v2 從東南避車大廳拆出 1 隻）"
  }
 ]
};
window.SAFE_ZONES_C05_DRAFT = {
 "H05": [
  [
   43,
   29,
   19,
   5
  ]
 ]
};
window.MAP_PATCH_C05_DRAFT = {
 "H01": {
  "chapter": 5,
  "battle_bg": "town",
  "shop": {
   "x": 26,
   "y": 8,
   "npc": "c05_snack",
   "shop_id": "c05_food_hualien"
  }
 },
 "H02": {
  "chapter": 5,
  "battle_bg": "harbor"
 },
 "H03": {
  "chapter": 5,
  "battle_bg": "forest"
 },
 "H04": {
  "chapter": 5,
  "battle_bg": "c01_yuanshan"
 },
 "H05": {
  "chapter": 5,
  "battle_bg": "c01_yuanshan"
 },
 "H06": {
  "chapter": 5,
  "battle_bg": "harbor"
 },
 "HI1": {
  "chapter": 5,
  "battle_bg": "town",
  "inn": {
   "x": 11,
   "y": 3,
   "npc": "c05_inn",
   "name": "洄瀾旅店",
   "price": 10,
   "freeIfBroke": true
  }
 },
 "HI2": {
  "chapter": 5,
  "battle_bg": "town",
  "shop": {
   "x": 7,
   "y": 5,
   "npc": "c05_shop",
   "shop_id": "c05_item_hualien"
  },
  "extra_shops": [
   {
    "x": 14,
    "y": 5,
    "npc": "c05_smith",
    "shop_id": "c05_gear_hualien"
   }
  ]
 },
 "HI3": {
  "chapter": 5,
  "battle_bg": "town"
 },
 "HI4": {
  "chapter": 5,
  "battle_bg": "town"
 },
 "HD1": {
  "chapter": 5,
  "battle_bg": "c01_tunnel"
 },
 "HD2": {
  "chapter": 5,
  "battle_bg": "c01_tunnel"
 }
};
window.SHOPS_C05_DRAFT = {
 "c05_food_hualien": {
  "name": "名產攤",
  "items": [
   "c05_meibu"
  ]
 },
 "c05_item_hualien": {
  "name": "道具店",
  "items": [
   "c05_potion",
   "c05_halfpotion",
   "c05_candy",
   "c05_smoke",
   "eraser",
   "guide"
  ],
  "item_overrides": {
   "eraser": {
    "price": 88
   },
   "guide": {
    "price": 110
   }
  }
 },
 "c05_gear_hualien": {
  "name": "武器防具店",
  "items": [
   "c05_sword",
   "c05_axe",
   "c05_gloves",
   "c05_staff",
   "c05_bow",
   "c05_clapper",
   "c05_whip",
   "c05_dart",
   "c05_heavy",
   "c05_light",
   "c05_robe",
   "c05_sickle",
   "c05_hat",
   "c05_fine_dart",
   "c05_fine_robe"
  ]
 }
};
window.JOKE_CARDS = Object.assign(window.JOKE_CARDS || {}, {
 "JOKE_C05_1": {
  "q": "稻草人為什麼一點都不怕冷？",
  "a": "因為它全身都穿「草」衣服，暖呼呼！",
  "note": "我穿起來只覺得癢。"
 },
 "JOKE_C05_2": {
  "q": "七星潭的石頭為什麼晚上都不睡覺？",
  "a": "因為它們在跟星星比誰比較「亮」！",
  "note": "我也很亮，我是夜光鷗。"
 },
 "JOKE_C05_3": {
  "q": "白米問黑米：「你怎麼那麼黑？」",
  "a": "黑米說：「我只是出門忘了擦防曬！」",
  "note": "不准笑！好啦，笑一下下可以。"
 }
});
window.CURRICULUM_C05_DRAFT = {
 "nodes": {
  "國語-1031": {
   "subject": "國語",
   "term": "上",
   "unit": 3,
   "lesson": 1,
   "seq": 1031,
   "label": "第 7 課〈松鼠先生的麵包〉",
   "codes": [],
   "teach_card": "TC_CH_1031",
   "draft": true
  },
  "數學-1050": {
   "subject": "數學",
   "term": "上",
   "unit": 5,
   "lesson": 0,
   "seq": 1050,
   "label": "第5單元 公里（5-1 認識公里／5-2 長度的換算與比較／5-3 長度的計算）",
   "codes": [],
   "teach_card": "TC_MA_1050",
   "draft": true
  },
  "自然-1023": {
   "subject": "自然",
   "term": "上",
   "unit": 2,
   "lesson": 3,
   "seq": 1023,
   "label": "2-3 水生動物＋2-4 珍惜水域環境",
   "codes": [],
   "teach_card": "TC_SC_1023",
   "draft": true
  },
  "社會-1032": {
   "subject": "社會",
   "term": "上",
   "unit": 3,
   "lesson": 2,
   "seq": 1032,
   "label": "3-2 人口變化與發展",
   "codes": [],
   "teach_card": "TC_SO_1032",
   "draft": true
  }
 },
 "route": [
  "H01"
 ],
 "maps": {
  "H01": {
   "add": [
    "國語-1031",
    "數學-1050",
    "自然-1023",
    "社會-1032"
   ]
  }
 },
 "inherit": {
  "H02": "H01",
  "H03": "H01",
  "H04": "H01",
  "H05": "H01",
  "H06": "H01",
  "HI1": "H01",
  "HI2": "H01",
  "HI3": "H01",
  "HI4": "H01",
  "HD1": "H01",
  "HD2": "H01"
 }
};
window.TEACH_CARDS_C05_DRAFT = {
 "TC_CH_1031": {
  "node": "國語-1031",
  "title": "第 7 課〈松鼠先生的麵包〉",
  "example": "國福里的麵包剛出「爐」。「爐」是火字旁，和火有關。",
  "point": "遇到長得很像的字，先看部首，再想句子的意思。",
  "status": "draft"
 },
 "TC_MA_1050": {
  "node": "數學-1050",
  "title": "第5單元 公里（5-1 認識公里／5-2 長度的換算與比較／5-3 長度的計算）",
  "example": "騎腳踏車繞鯉魚潭一圈，大約 5 公里，也就是 5000 公尺。",
  "point": "1 公里＝1000 公尺。先換成一樣的單位，再比一比、算一算。",
  "status": "draft"
 },
 "TC_SC_1023": {
  "node": "自然-1023",
  "title": "2-3 水生動物＋2-4 珍惜水域環境",
  "example": "鯉魚潭的小魚用鰓呼吸、用鰭游泳；水黽停在水面上。",
  "point": "動物的構造和牠住的地方有關。水邊保持乾淨，牠們才能好好生活。",
  "status": "draft"
 },
 "TC_SO_1032": {
  "node": "社會-1032",
  "title": "3-2 人口變化與發展",
  "example": "阿嬤小時候家裡有七個兄弟姊妹，現在很多家庭的孩子比較少。",
  "point": "孩子愈來愈少，叫做少子化。老年人占的比例愈來愈高，叫做高齡化。",
  "status": "draft"
 }
};
window.QUESTIONS_C05_DRAFT = [
 {
  "id": "CH4-1031-001",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第七課 松鼠先生的麵包",
  "node": 1031,
  "source_ref": "翰林 四上 國語 第七課〈松鼠先生的麵包〉生字「焦」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-1",
   "國語 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-sound",
  "variant_group": "CH4-sound-L07",
  "level": 1,
  "type": "choice",
  "scene": "烤箱裡的吐司烤太久，邊邊變得又黑又焦。",
  "stem": "「烤焦」的「焦」，注音是哪一個？",
  "options": [
   "ㄐㄧㄠ",
   "ㄐㄧㄠˇ",
   "ㄑㄧㄠˊ",
   "ㄐㄧㄡ"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "tone-3",
   "initial-q",
   "final-iou"
  ],
  "option_why": [
   "",
   "「焦」是第一聲，不是第三聲。",
   "ㄑㄧㄠˊ是「橋」的音。",
   "韻母是ㄧㄠ，不是ㄧㄡ。"
  ],
  "hints": [
   "第1層：「焦」下面有四個點，和火有關。",
   "第2層：「焦」和「香蕉」的「蕉」同音。",
   "第3層：把四個注音念一念，哪一個和「香蕉」的「蕉」念起來完全一樣？"
  ],
  "explanation": "「焦」念ㄐㄧㄠ，和「香蕉」的「蕉」同音；東西被火烤到變黑叫「焦」。",
  "read_aloud": "none",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1031-002",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第七課 松鼠先生的麵包",
  "node": 1031,
  "source_ref": "翰林 四上 國語 第七課〈松鼠先生的麵包〉生字「揉」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-1",
   "國語 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-sound",
  "variant_group": "CH4-sound-L07",
  "level": 1,
  "type": "choice",
  "scene": "做麵包前，要先把麵糰揉一揉。",
  "stem": "「揉麵糰」的「揉」，注音是哪一個？",
  "options": [
   "ㄖㄡˋ",
   "ㄖㄡˊ",
   "ㄌㄡˊ",
   "ㄖㄨˊ"
  ],
  "answer": 1,
  "option_tags": [
   "tone-4",
   "ok",
   "initial-l",
   "final-u"
  ],
  "option_why": [
   "ㄖㄡˋ是「肉」的音，「揉」是第二聲。",
   "",
   "聲母是ㄖ，不是ㄌ。",
   "韻母是ㄡ，不是ㄨ。"
  ],
  "hints": [
   "第1層：「揉」的右邊是「柔」。",
   "第2層：「揉」和「溫柔」的「柔」同音。",
   "第3層：用「溫柔」的「柔」念念看，再和四個注音的聲調比一比。"
  ],
  "explanation": "「揉」念ㄖㄡˊ，和「柔」同音；用手反覆搓動叫「揉」，所以是手字旁。",
  "read_aloud": "none",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1031-003",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第七課 松鼠先生的麵包",
  "node": 1031,
  "source_ref": "翰林 四上 國語 第七課〈松鼠先生的麵包〉生字「沾」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-1",
   "國語 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-sound",
  "variant_group": "CH4-sound-L07",
  "level": 2,
  "type": "choice",
  "scene": "阿咕把薯條沾了一點番茄醬。",
  "stem": "「沾醬」的「沾」，注音是哪一個？",
  "options": [
   "ㄓㄢˋ",
   "ㄗㄢ",
   "ㄓㄢ",
   "ㄕㄢ"
  ],
  "answer": 2,
  "option_tags": [
   "tone-4",
   "initial-z",
   "ok",
   "initial-sh"
  ],
  "option_why": [
   "ㄓㄢˋ是「車站」的「站」，「沾」是第一聲。",
   "聲母是ㄓ，不是ㄗ。",
   "",
   "聲母是ㄓ，不是ㄕ。"
  ],
  "hints": [
   "第1層：「沾」是三點水，和水、液體有關。",
   "第2層：聲母和「站」一樣是ㄓ。",
   "第3層：說一說「沾醬油」，「沾」的聲調和「車站」的「站」一樣嗎？"
  ],
  "explanation": "「沾」念ㄓㄢ（第一聲）；「車站」的「站」念ㄓㄢˋ（第四聲），兩個字聲調不同。",
  "read_aloud": "none",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1031-004",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第七課 松鼠先生的麵包",
  "node": 1031,
  "source_ref": "翰林 四上 國語 第七課〈松鼠先生的麵包〉生字「禁」（多音字）（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-4",
   "國語 4-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-polysemy",
  "variant_group": "CH4-sound-L07",
  "level": 3,
  "type": "choice",
  "scene": "阿哲說：「『禁』有兩個念法，一個是第一聲，一個是第四聲喔！」",
  "stem": "哪一句的「禁」念ㄐㄧㄣ（第一聲）？",
  "options": [
   "看到這幅畫，我不禁讚嘆。",
   "這條河禁止游泳。",
   "弟弟被禁足在家一天。",
   "車站裡禁止吸菸。"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "jin4",
   "jin4",
   "jin4"
  ],
  "option_why": [
   "",
   "「禁止」是不許，念ㄐㄧㄣˋ。",
   "「禁足」是不准出門，念ㄐㄧㄣˋ。",
   "「禁止」是不許，念ㄐㄧㄣˋ。"
  ],
  "hints": [
   "第1層：「禁」當「不許」的意思時，念第四聲。",
   "第2層：「不禁」是忍不住的意思。",
   "第3層：把每一句的「禁」換成「不許」念念看，換得通的就不是第一聲。"
  ],
  "explanation": "「不禁」的「禁」念ㄐㄧㄣ，意思是忍不住；「禁止」「禁足」的「禁」是不許，念ㄐㄧㄣˋ。",
  "read_aloud": "none",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1031-005",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第七課 松鼠先生的麵包",
  "node": 1031,
  "source_ref": "翰林 四上 國語 第七課〈松鼠先生的麵包〉生字「禁」（多音字）（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-4",
   "國語 4-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-polysemy",
  "variant_group": "CH4-mean-L07",
  "level": 4,
  "type": "choice",
  "scene": "阿咕在筆記上寫了「禁止」和「不禁」兩個詞。",
  "stem": "這兩個詞裡的「禁」，念法一樣嗎？",
  "options": [
   "不一樣：禁止念ㄐㄧㄣ，不禁念ㄐㄧㄣˋ",
   "一樣：兩個都念ㄐㄧㄣˋ",
   "一樣：兩個都念ㄐㄧㄣ",
   "不一樣：禁止念ㄐㄧㄣˋ，不禁念ㄐㄧㄣ"
  ],
  "answer": 3,
  "option_tags": [
   "swap",
   "same-jin4",
   "same-jin1",
   "ok"
  ],
  "option_why": [
   "念法剛好說反了。",
   "「不禁」的「禁」念ㄐㄧㄣ，兩個不一樣。",
   "「禁止」的「禁」念ㄐㄧㄣˋ，兩個不一樣。",
   ""
  ],
  "hints": [
   "第1層：「禁止」是不許的意思。",
   "第2層：「不禁」是忍不住的意思。",
   "第3層：先想兩個詞裡的「禁」各是什麼意思，意思不同，念法可能也不同。"
  ],
  "explanation": "「禁止」的「禁」是不許，念ㄐㄧㄣˋ；「不禁」的「禁」是承受得住，「不禁」就是忍不住，念ㄐㄧㄣ。",
  "read_aloud": "none",
  "uses_math": [],
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1031-006",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第七課 松鼠先生的麵包",
  "node": 1031,
  "source_ref": "翰林 四上 國語 第七課〈松鼠先生的麵包〉生字「焦」（形近、音近字）（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-4",
   "國語 Ab-Ⅱ-3"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-shape",
  "variant_group": "CH4-shape-L07",
  "level": 1,
  "type": "choice",
  "scene": "媽媽說：「烤箱的時間太長，麵包會烤＿喔！」",
  "stem": "「烤＿」的「＿」要寫哪一個字？",
  "options": [
   "焦",
   "蕉",
   "礁",
   "椒"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "same-sound-plant",
   "same-sound-rock",
   "same-sound-spice"
  ],
  "option_why": [
   "",
   "「蕉」是草字頭，指香蕉、芭蕉。",
   "「礁」是石字旁，指海裡的岩石。",
   "「椒」是木字旁，指辣椒、胡椒。"
  ],
  "hints": [
   "第1層：麵包被烤到變黑，和什麼有關？",
   "第2層：這個字和火有關。",
   "第3層：把四個字一個一個放進「烤＿」，想想哪一個的意思是「烤到變黑」。"
  ],
  "explanation": "烤到變黑要寫「焦」，下面的「灬」和火有關；「蕉」「礁」「椒」雖然同音，意思不同。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1031-007",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第七課 松鼠先生的麵包",
  "node": 1031,
  "source_ref": "翰林 四上 國語 第七課〈松鼠先生的麵包〉生字「沾」（形近、音近字）（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-4",
   "國語 Ab-Ⅱ-3"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-shape",
  "variant_group": "CH4-shape-L07",
  "level": 2,
  "type": "choice",
  "scene": "阿哲吃水餃時，喜歡＿一點醬油。",
  "stem": "阿哲要寫的「＿」是哪一個字？",
  "options": [
   "站",
   "佔",
   "沾",
   "戰"
  ],
  "answer": 2,
  "option_tags": [
   "same-part-stand",
   "same-part-occupy",
   "ok",
   "similar-sound"
  ],
  "option_why": [
   "「站」是立字旁，指站立或車站。",
   "「佔」是人字旁，指佔位子。",
   "",
   "「戰」是戰爭、作戰的戰。"
  ],
  "hints": [
   "第1層：醬油是液體。",
   "第2層：和水、液體有關的字是什麼部首？",
   "第3層：看四個字的部首，想一想哪一個部首和醬油這種液體有關。"
  ],
  "explanation": "讓東西碰到醬油要寫「沾」，三點水和液體有關；「站」「佔」「戰」意思不同。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1031-008",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第七課 松鼠先生的麵包",
  "node": 1031,
  "source_ref": "翰林 四上 國語 第七課〈松鼠先生的麵包〉生字「爐」（形近、音近字）（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-4",
   "國語 Ab-Ⅱ-3"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-shape",
  "variant_group": "CH4-shape-L07",
  "level": 2,
  "type": "choice",
  "scene": "寒冷的冬夜，大家圍在火＿旁邊取暖。",
  "stem": "「火＿」的「＿」是哪一個字？",
  "options": [
   "蘆",
   "爐",
   "驢",
   "盧"
  ],
  "answer": 1,
  "option_tags": [
   "same-sound-plant",
   "ok",
   "same-part-animal",
   "same-part"
  ],
  "option_why": [
   "「蘆」是草字頭，指蘆葦。",
   "",
   "「驢」是馬字旁，是一種動物，而且念ㄌㄩˊ。",
   "「盧」沒有火字旁，多用在姓氏。"
  ],
  "hints": [
   "第1層：可以取暖的東西會生火。",
   "第2層：部首常常會告訴我們，這個字和什麼有關。",
   "第3層：看四個字的部首，哪一個部首和「生火」的意思有關？"
  ],
  "explanation": "生火取暖的器具叫「爐」，左邊是火字旁；「蘆」是蘆葦，「驢」是動物。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1031-009",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第七課 松鼠先生的麵包",
  "node": 1031,
  "source_ref": "翰林 四上 國語 第七課〈松鼠先生的麵包〉生字「揉」（形近、音近字）（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-4",
   "國語 Ab-Ⅱ-3"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-shape",
  "variant_group": "CH4-shape-L07",
  "level": 2,
  "type": "choice",
  "scene": "阿咕用雙手把麵糰＿成一顆圓球。",
  "stem": "把麵糰「＿成」圓球，要寫哪一個字？",
  "options": [
   "柔",
   "肉",
   "揉"
  ],
  "answer": 2,
  "option_tags": [
   "same-part",
   "similar-sound",
   "ok"
  ],
  "option_why": [
   "「柔」是柔軟的柔，沒有手字旁。",
   "「肉」是吃的肉，念ㄖㄡˋ。",
   ""
  ],
  "hints": [
   "第1層：這個動作是用什麼做的？",
   "第2層：先想清楚：是在說麵糰很軟，還是在說一個動作？",
   "第3層：看三個字的部件，哪一個和這個動作有關？"
  ],
  "explanation": "用手反覆搓麵糰要寫「揉」，左邊是手字旁；「柔」是柔軟，「肉」是吃的肉。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1031-010",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第七課 松鼠先生的麵包",
  "node": 1031,
  "source_ref": "翰林 四上 國語 第七課〈松鼠先生的麵包〉生字「焦」「依」「滋」（找錯字）（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-4",
   "國語 Ab-Ⅱ-3"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-shape",
  "variant_group": "CH4-shape-L07",
  "level": 3,
  "type": "multi",
  "scene": "阿咕寫了四個句子，請阿哲幫忙檢查。",
  "stem": "哪些句子沒有錯字？（可以選不只一個）",
  "options": [
   "剛出爐的麵包好香。",
   "弟弟不小心把吐司烤蕉了。",
   "請大家依照順序排隊。",
   "這道湯的滋味很特別。"
  ],
  "answer": [
   0,
   2,
   3
  ],
  "option_tags": [
   "ok",
   "wrong-jiao",
   "ok",
   "ok"
  ],
  "option_why": [
   "",
   "「烤蕉」錯了，應該寫「烤焦」。",
   "",
   ""
  ],
  "hints": [
   "第1層：一句一句看，特別注意同音字。",
   "第2層：和火有關的字，常常有「火」或「灬」。",
   "第3層：遇到同音字，想一想它的部首和句子的意思合不合。"
  ],
  "explanation": "第二句的「烤蕉」應該寫「烤焦」；其他三句的「出爐」「依照」「滋味」都寫對了。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1031-011",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第七課 松鼠先生的麵包",
  "node": 1031,
  "source_ref": "翰林 四上 國語 第七課〈松鼠先生的麵包〉生字「爐」（部首）（教育百科生字表；句子原創，非課文）；查證：教育部《國語辭典簡編本》爐：火部，https://dict.concised.moe.edu.tw/dictView.jsp?ID=15262 （2026-12-24 查詢）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-3",
   "國語 4-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-radical",
  "variant_group": "CH4-radical-L07",
  "level": 1,
  "type": "choice",
  "scene": "阿哲在查字典，要找「爐」這個字。",
  "stem": "「爐」的部首是什麼？",
  "options": [
   "虍",
   "田",
   "皿",
   "火"
  ],
  "answer": 3,
  "option_tags": [
   "part-not-radical",
   "part-not-radical",
   "part-not-radical",
   "ok"
  ],
  "option_why": [
   "「虍」是右上的部件，不是「爐」的部首。",
   "「田」在字的中間，不是「爐」的部首。",
   "「皿」在字的下面，不是「爐」的部首。",
   ""
  ],
  "hints": [
   "第1層：「爐」是用來取暖、煮東西的器具。",
   "第2層：部首常常和字的意思有關。",
   "第3層：把「爐」拆成左右兩半，想一想哪一半和「生火」的意思有關。"
  ],
  "explanation": "「爐」是生火的器具，部首是左邊的「火」。",
  "read_aloud": "none",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1031-012",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第七課 松鼠先生的麵包",
  "node": 1031,
  "source_ref": "翰林 四上 國語 第七課〈松鼠先生的麵包〉生字「揉」「批」（部首）（教育百科生字表；句子原創，非課文）；查證：教育部《國語辭典簡編本》揉：手部，https://dict.concised.moe.edu.tw/dictView.jsp?ID=36004 ；批：手部，https://dict.concised.moe.edu.tw/dictView.jsp?ID=2938 （2026-12-24 查詢）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-3",
   "國語 4-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-radical",
  "variant_group": "CH4-radical-L07",
  "level": 2,
  "type": "choice",
  "scene": "阿咕發現「揉」和「批」兩個字長得有一點像。",
  "stem": "「揉」和「批」的部首都是什麼？",
  "options": [
   "木",
   "比",
   "手",
   "矛"
  ],
  "answer": 2,
  "option_tags": [
   "part-not-radical",
   "part-not-radical",
   "ok",
   "part-not-radical"
  ],
  "option_why": [
   "「木」在右下，不是「揉」的部首。",
   "「比」在右邊，不是「批」的部首。",
   "",
   "「矛」在右上，不是「揉」的部首。"
  ],
  "hints": [
   "第1層：兩個字的左邊一樣。",
   "第2層：左邊的部件和「打」「拍」的左邊一樣。",
   "第3層：想一想「打」「拍」都是用身體的哪個部位做的動作？"
  ],
  "explanation": "「揉」和「批」左邊都是「扌」，部首都是「手」。",
  "read_aloud": "none",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1031-013",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第七課 松鼠先生的麵包",
  "node": 1031,
  "source_ref": "翰林 四上 國語 第七課〈松鼠先生的麵包〉生字「沾」「滋」「依」「必」（部首）（教育百科生字表；句子原創，非課文）；查證：教育部《國語辭典簡編本》滋：水部，https://dict.concised.moe.edu.tw/dictView.jsp?ID=36669 ；沾：水部，https://dict.concised.moe.edu.tw/dictView.jsp?ID=29799 ；依：人部，https://dict.concised.moe.edu.tw/dictView.jsp?ID=40264 ；必：心部，https://dict.concised.moe.edu.tw/dictView.jsp?ID=1299 （2026-12-24 查詢）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-3",
   "國語 4-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-radical",
  "variant_group": "CH4-radical-L07",
  "level": 3,
  "type": "multi",
  "scene": "阿哲要找出部首是「水」的字。",
  "stem": "下面哪些字的部首是「水」？（可以選不只一個）",
  "options": [
   "必",
   "滋",
   "依",
   "沾"
  ],
  "answer": [
   1,
   3
  ],
  "option_tags": [
   "radical-xin",
   "ok",
   "radical-ren",
   "ok"
  ],
  "option_why": [
   "「必」的部首是「心」。",
   "",
   "「依」的部首是「人」。",
   ""
  ],
  "hints": [
   "第1層：部首常常和字的意思有關。",
   "第2層：部首放在左邊時，樣子可能會變，例如「手」變成「扌」。",
   "第3層：想一想：「水」放在字的左邊，會變成什麼樣子？"
  ],
  "explanation": "「沾」「滋」左邊是三點水，部首是「水」；「依」的部首是「人」，「必」的部首是「心」。",
  "read_aloud": "none",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1031-014",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第七課 松鼠先生的麵包",
  "node": 1031,
  "source_ref": "翰林 四上 國語 第七課〈松鼠先生的麵包〉語詞「不禁」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-5",
   "國語 Ab-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-meaning",
  "variant_group": "CH4-mean-L07",
  "level": 2,
  "type": "choice",
  "scene": "看到小狗追著自己的尾巴轉圈圈，大家不禁笑了出來。",
  "stem": "句子裡的「不禁」是什麼意思？",
  "options": [
   "不可以",
   "忍不住",
   "不想要",
   "不知道"
  ],
  "answer": 1,
  "option_tags": [
   "jin4-confuse",
   "ok",
   "literal",
   "literal"
  ],
  "option_why": [
   "「不可以」是禁止的意思，和「不禁」不同。",
   "",
   "大家是很想笑，不是不想。",
   "句子說的是笑出來，和知不知道無關。"
  ],
  "hints": [
   "第1層：大家是故意笑的嗎？",
   "第2層：你看到很好笑的事，會先決定「我要笑」才笑嗎？",
   "第3層：把每個選項放回句子裡念念看，哪一個最通順？"
  ],
  "explanation": "「不禁」是控制不住、忍不住的意思，例如「大家不禁笑了出來」。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1031-015",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第七課 松鼠先生的麵包",
  "node": 1031,
  "source_ref": "翰林 四上 國語 第七課〈松鼠先生的麵包〉語詞「啟事」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-5",
   "國語 Ab-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-meaning",
  "variant_group": "CH4-mean-L07",
  "level": 2,
  "type": "choice",
  "scene": "社區公布欄上貼了一張「尋狗啟事」。",
  "stem": "「啟事」是什麼？",
  "options": [
   "貼出來告訴大家的事",
   "一本講狗的故事書",
   "一種用來開門的工具",
   "寫給好朋友的信"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "sound-confuse",
   "char-confuse",
   "private-letter"
  ],
  "option_why": [
   "",
   "「啟事」不是「故事」，不是書。",
   "「啟」有打開的意思，但「啟事」不是工具。",
   "啟事是公開給大家看的，不是私人信件。"
  ],
  "hints": [
   "第1層：啟事貼在公布欄上。",
   "第2層：誰都可以看到。",
   "第3層：想一想「尋狗啟事」是寫給誰看的？"
  ],
  "explanation": "「啟事」是為了公開說明某件事，貼在公布欄或登在報上的文字，例如尋狗啟事。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1031-016",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第七課 松鼠先生的麵包",
  "node": 1031,
  "source_ref": "翰林 四上 國語 第七課〈松鼠先生的麵包〉語詞「滋味」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-5",
   "國語 Ab-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-meaning",
  "variant_group": "CH4-mean-L07",
  "level": 1,
  "type": "choice",
  "scene": "阿咕喝了一口奶奶煮的湯，說：「這碗湯的滋味真好！」",
  "stem": "「滋味」指的是什麼？",
  "options": [
   "分量",
   "顏色",
   "溫度",
   "味道"
  ],
  "answer": 3,
  "option_tags": [
   "other-sense",
   "other-sense",
   "other-sense",
   "ok"
  ],
  "option_why": [
   "分量是多少、輕重。",
   "顏色是用眼睛看的。",
   "溫度是冷熱。",
   ""
  ],
  "hints": [
   "第1層：阿咕是喝了以後才說的。",
   "第2層：想一想：阿咕說「真好」，是在稱讚湯的哪一點？",
   "第3層：把每個選項放進「這碗湯的＿＿真好」念念看，哪一個最合理？"
  ],
  "explanation": "「滋味」指食物酸、甜、苦、辣、鹹的味道，也可以比喻心裡的感覺。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1031-017",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第七課 松鼠先生的麵包",
  "node": 1031,
  "source_ref": "翰林 四上 國語 第七課〈松鼠先生的麵包〉語詞「依照」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-6",
   "國語 4-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-use",
  "variant_group": "CH4-use-L07",
  "level": 1,
  "type": "choice",
  "scene": "自然課要做實驗了。",
  "stem": "「請大家＿＿老師說的步驟做實驗。」空格裡填哪一個詞最適合？",
  "options": [
   "出爐",
   "不禁",
   "滋味",
   "依照"
  ],
  "answer": 3,
  "option_tags": [
   "wrong-word",
   "wrong-word",
   "wrong-word",
   "ok"
  ],
  "option_why": [
   "「出爐」是從烤爐拿出來。",
   "「不禁」是忍不住，放進句子不通順。",
   "「滋味」是味道，和做實驗無關。",
   ""
  ],
  "hints": [
   "第1層：做實驗時，老師說的步驟和大家要做的事有什麼關係？",
   "第2層：先想一想每個詞的意思，再放進句子裡。",
   "第3層：把每個詞放進空格念念看，哪一個最通順？"
  ],
  "explanation": "「依照」是按照的意思，「依照老師說的步驟做實驗」句子通順。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1031-018",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第七課 松鼠先生的麵包",
  "node": 1031,
  "source_ref": "翰林 四上 國語 第七課〈松鼠先生的麵包〉語詞「必要」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-6",
   "國語 4-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-use",
  "variant_group": "CH4-use-L07",
  "level": 2,
  "type": "choice",
  "scene": "氣象預報說下午會下大雨。",
  "stem": "「出門時帶雨傘是＿＿的。」空格裡填哪一個詞最適合？",
  "options": [
   "不禁",
   "必要",
   "啟事",
   "焦急"
  ],
  "answer": 1,
  "option_tags": [
   "wrong-word",
   "ok",
   "wrong-word",
   "wrong-word"
  ],
  "option_why": [
   "「不禁」是忍不住，放進句子不通順。",
   "",
   "「啟事」是公告的文字。",
   "「焦急」是很著急，和帶雨傘的理由不合。"
  ],
  "hints": [
   "第1層：下午會下大雨，雨傘很重要。",
   "第2層：如果沒帶雨傘，會怎麼樣？",
   "第3層：把每個詞放進空格念念看，哪一個最通順？"
  ],
  "explanation": "「必要」是絕對需要、不可缺少；要下雨了，帶雨傘是必要的。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1031-019",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第七課 松鼠先生的麵包",
  "node": 1031,
  "source_ref": "翰林 四上 國語 第七課〈松鼠先生的麵包〉語詞「出爐」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-6",
   "國語 4-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-use",
  "variant_group": "CH4-use-L07",
  "level": 3,
  "type": "choice",
  "scene": "阿哲想用「出爐」造句，寫了四句。",
  "stem": "哪一句的「出爐」用得正確？",
  "options": [
   "剛出爐的蛋糕還熱熱的。",
   "我每天早上出爐去上學。",
   "小鳥從樹上出爐了。",
   "他出爐把垃圾倒掉。"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "misuse-go-out",
   "misuse-fly",
   "misuse-go-out"
  ],
  "option_why": [
   "",
   "去上學是「出門」，不是「出爐」。",
   "小鳥是「飛出來」，不是「出爐」。",
   "倒垃圾是「出門」，不是「出爐」。"
  ],
  "hints": [
   "第1層：「爐」是什麼東西？",
   "第2層：「出爐」就是從烤爐裡拿出來。",
   "第3層：哪一樣東西會放進烤爐裡？"
  ],
  "explanation": "「出爐」是從烤爐裡拿出來，例如「剛出爐的蛋糕」；人出去要說「出門」。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1031-020",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第七課 松鼠先生的麵包",
  "node": 1031,
  "source_ref": "翰林 四上 國語 第七課〈松鼠先生的麵包〉生字「批」（量詞）（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-9"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-measure-word",
  "variant_group": "CH4-use-L07",
  "level": 2,
  "type": "choice",
  "scene": "書店門口貼著：「本店剛進了一＿新書。」",
  "stem": "空格裡填哪一個量詞最適合？",
  "options": [
   "隻",
   "條",
   "批",
   "片"
  ],
  "answer": 2,
  "option_tags": [
   "animal-mw",
   "long-mw",
   "ok",
   "flat-mw"
  ],
  "option_why": [
   "「隻」用在動物，例如一隻貓。",
   "「條」用在細長的東西，例如一條魚。",
   "",
   "「片」用在薄薄的東西，例如一片葉子。"
  ],
  "hints": [
   "第1層：新書不只一本，是一次來了好多本。",
   "第2層：計算成群的物品要用哪個量詞？",
   "第3層：把每個量詞放進空格念念看：「一隻書」「一條書」……哪一個說得通？"
  ],
  "explanation": "「批」可以當量詞，計算成群的人或物品，例如「一批新書」「一批貨」。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1031-021",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第七課 松鼠先生的麵包",
  "node": 1031,
  "source_ref": "翰林 四上 國語 第七課〈松鼠先生的麵包〉生字「必」（筆畫）（教育百科生字表；句子原創，非課文）；查證：教育部《國語辭典簡編本》必：心部，共 5 畫，https://dict.concised.moe.edu.tw/dictView.jsp?ID=1299 （2026-12-24 查詢）",
  "curriculum_code": [
   "國語 4-Ⅱ-1",
   "國語 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-stroke-count",
  "variant_group": "CH4-radical-L07",
  "level": 2,
  "type": "number",
  "scene": "阿咕一筆一筆寫「必要」的「必」。",
  "stem": "「必」一共有幾畫？",
  "options": [],
  "answer": 5,
  "option_tags": null,
  "option_why": null,
  "unit_label": "畫",
  "wrong_why": {
   "4": "「必」有三個點和一個彎鉤，再加一撇，共 5 畫。",
   "6": "「必」只有 5 畫，不要多數。"
  },
  "hints": [
   "第1層：「必」的部首是「心」。",
   "第2層：「心」有 4 畫。",
   "第3層：照筆順一筆一筆寫，邊寫邊數。"
  ],
  "explanation": "「必」的部首是「心」（4 畫），再加一撇，一共 5 畫。",
  "read_aloud": "none",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1031-022",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第七課 松鼠先生的麵包",
  "node": 1031,
  "source_ref": "翰林 四上 國語 第七課〈松鼠先生的麵包〉語詞「出爐」（句子排序）（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 5-Ⅱ-4",
   "國語 Ab-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-sentence",
  "variant_group": "CH4-mean-L07",
  "level": 3,
  "type": "order",
  "scene": "阿哲把一句話拆成四張詞語卡。",
  "stem": "把詞語卡排成通順的句子。",
  "options": [
   "香味",
   "剛出爐的麵包",
   "飄滿了整條街",
   "散發出的"
  ],
  "answer": [
   1,
   3,
   0,
   2
  ],
  "option_tags": null,
  "option_why": null,
  "hints": [
   "第1層：先找句子的開頭：誰？",
   "第2層：麵包散發出什麼？",
   "第3層：排好後從頭念一次，聽起來通順嗎？"
  ],
  "explanation": "通順的句子是：剛出爐的麵包散發出的香味，飄滿了整條街。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1031-023",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第七課 松鼠先生的麵包",
  "node": 1031,
  "source_ref": "翰林 四上 國語 第七課〈松鼠先生的麵包〉語詞「依照」（句子原創，非課文）",
  "curriculum_code": [
   "國語 5-Ⅱ-4",
   "國語 Ab-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-sentence",
  "variant_group": "CH4-use-L07",
  "level": 3,
  "type": "order",
  "scene": "花蓮國福里的安親班在上烘焙課，姊姊把一句話拆成四張詞語卡。",
  "stem": "把詞語卡排成通順的句子。",
  "options": [
   "揉得又軟又圓",
   "食譜的步驟",
   "阿姨依照",
   "把麵糰"
  ],
  "answer": [
   2,
   1,
   3,
   0
  ],
  "option_tags": null,
  "option_why": null,
  "hints": [
   "第1層：先找句子的開頭：是誰在做事？",
   "第2層：「依照」的後面要接什麼，意思才完整？",
   "第3層：排好後從頭念一次，聽起來通順嗎？"
  ],
  "explanation": "通順的句子是：阿姨依照食譜的步驟，把麵糰揉得又軟又圓。先說誰依照什麼，再說做了什麼。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": false,
  "reviewer": "",
  "reviewed_at": ""
 },
 {
  "id": "MA-4A-05-101",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "5 公里",
  "node": 1050,
  "source_ref": "翰林 四上 數學 第5單元〈公里〉5-1 認識公里（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-9",
  "concept": "MA4-km-sense",
  "variant_group": "MA4-05-sense",
  "level": 1,
  "type": "choice",
  "scene": "阿咕在想：量哪一種長度，要用到「公里」這麼大的單位？",
  "stem": "下面哪一段長度，最適合用「公里」來表示？",
  "options": [
   "一枝鉛筆從頭到尾的長度",
   "從學校到隔壁鄉鎮的距離",
   "從地板到教室門頂的高度",
   "一本國語課本的厚度"
  ],
  "answer": 1,
  "option_tags": [
   "use-cm",
   "ok",
   "use-m",
   "use-cm"
  ],
  "option_why": [
   "鉛筆很短，用公分表示。",
   "",
   "門的高度大約 2 公尺，用公尺表示。",
   "課本很薄，用公分或毫米表示。"
  ],
  "hints": [
   "第1層：公里是很長的長度單位。",
   "第2層：1 公里有 1000 公尺那麼長。",
   "第3層：找一段要走很久、坐車才方便的距離。"
  ],
  "explanation": "公里用來表示很長的距離，例如兩個鄉鎮之間的距離；鉛筆、課本用公分，門的高度用公尺。",
  "fictional_numbers": false,
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-05-102",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "5 公里",
  "node": 1050,
  "source_ref": "翰林 四上 數學 第5單元〈公里〉5-1 認識公里（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-9",
  "concept": "MA4-km-unit",
  "variant_group": "MA4-05-unit",
  "level": 1,
  "type": "number",
  "scene": "阿哲看到路邊的牌子寫著「1 公里」，想知道有多長。",
  "stem": "1 公里是幾公尺？",
  "options": [],
  "answer": 1000,
  "option_tags": null,
  "option_why": null,
  "unit_label": "公尺",
  "wrong_why": {
   "10": "1 公里比 10 公尺長很多。",
   "100": "1 公尺才是 100 公分；1 公里是 1000 公尺。"
  },
  "hints": [
   "第1層：公里比公尺大。",
   "第2層：公里比公尺大很多，不是只差 10 倍或 100 倍。",
   "第3層：看看課本的換算表：公里和公尺之間，差了幾個 0？"
  ],
  "explanation": "1 公里＝1000 公尺。",
  "fictional_numbers": false,
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-05-103",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "5 公里",
  "node": 1050,
  "source_ref": "翰林 四上 數學 第5單元〈公里〉5-1 認識公里（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-9",
  "concept": "MA4-km-sense",
  "variant_group": "MA4-05-sense",
  "level": 2,
  "type": "choice",
  "scene": "阿咕要從家裡走路去 1 公里外的圖書館。",
  "stem": "用一般的速度走 1 公里，大約要花多少時間？",
  "options": [
   "大約 15 秒",
   "大約 15 分鐘",
   "大約 15 小時",
   "大約 15 天"
  ],
  "answer": 1,
  "option_tags": [
   "too-short",
   "ok",
   "too-long",
   "too-long"
  ],
  "option_why": [
   "15 秒只夠走幾十步，走不到 1 公里。",
   "",
   "15 小時太久了，可以走很遠很遠。",
   "15 天太久了，可以走過整個臺灣。"
  ],
  "hints": [
   "第1層：1 公里是 1000 公尺。",
   "第2層：走操場一圈 200 公尺大約要 3 分鐘。",
   "第3層：1000 公尺大約是 5 圈操場。"
  ],
  "explanation": "一般人走路 1 公里大約要 15 分鐘左右。這是量感題，用來感覺 1 公里有多長。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-05-104",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "5 公里",
  "node": 1050,
  "source_ref": "翰林 四上 數學 第5單元〈公里〉5-1 認識公里（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-9",
  "concept": "MA4-km-unit",
  "variant_group": "MA4-05-unit",
  "level": 2,
  "type": "choice",
  "scene": "學校操場的跑道一圈是 200 公尺。（虛構數字）",
  "stem": "跑幾圈剛好是 1 公里？",
  "options": [
   "10 圈",
   "2 圈",
   "5 圈",
   "50 圈"
  ],
  "answer": 2,
  "option_tags": [
   "use-100",
   "digit-confuse",
   "ok",
   "calc-error"
  ],
  "option_why": [
   "10 圈是 2000 公尺，等於 2 公里。",
   "2 圈只有 400 公尺。",
   "",
   "50 圈是 10000 公尺，太多了。"
  ],
  "hints": [
   "第1層：先把 1 公里換成公尺。",
   "第2層：1 公里＝1000 公尺。",
   "第3層：1000 裡面有幾個 200？"
  ],
  "explanation": "1 公里＝1000 公尺，1000÷200＝5，跑 5 圈剛好是 1 公里。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-05-105",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "5 公里",
  "node": 1050,
  "source_ref": "翰林 四上 數學 第5單元〈公里〉5-1 認識公里（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-9",
  "concept": "MA4-km-sense",
  "variant_group": "MA4-05-sense",
  "level": 2,
  "type": "multi",
  "scene": "阿咕要幫四種長度選單位。",
  "stem": "下面哪些長度適合用「公里」當單位？（可以選不只一個）",
  "options": [
   "臺北到高雄的距離",
   "一棟大樓的高度",
   "馬拉松比賽跑的路程",
   "游泳池的長度"
  ],
  "answer": [
   0,
   2
  ],
  "option_tags": [
   "ok",
   "use-m",
   "ok",
   "use-m"
  ],
  "option_why": [
   "",
   "大樓的高度用公尺表示比較合適。",
   "",
   "游泳池大約幾十公尺，用公尺表示。"
  ],
  "hints": [
   "第1層：公里用在很長的距離。",
   "第2層：要坐車很久，或跑很久才到的。",
   "第3層：一個一個想：這段長度要走很久、坐車才到嗎？不用那麼遠的，就不必用公里。"
  ],
  "explanation": "臺北到高雄、馬拉松的路程都很長，適合用公里；大樓的高度、游泳池的長度用公尺。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-05-201",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "5 公里",
  "node": 1050,
  "source_ref": "翰林 四上 數學 第5單元〈公里〉5-2 長度的換算與比較（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-9",
  "concept": "MA4-km-to-m",
  "variant_group": "MA4-05-km2m",
  "level": 1,
  "type": "choice",
  "scene": "阿哲騎腳踏車騎了 3 公里。",
  "stem": "3 公里是幾公尺？",
  "options": [
   "3 公尺",
   "300 公尺",
   "30 公尺",
   "3000 公尺"
  ],
  "answer": 3,
  "option_tags": [
   "unit-only",
   "use-100",
   "use-10",
   "ok"
  ],
  "option_why": [
   "只換了單位，數字沒有乘 1000。",
   "1 公里是 1000 公尺，不是 100 公尺。",
   "1 公里是 1000 公尺，不是 10 公尺。",
   ""
  ],
  "hints": [
   "第1層：1 公里＝1000 公尺。",
   "第2層：3 公里就是 3 個 1000 公尺。",
   "第3層：3×1000。"
  ],
  "explanation": "1 公里＝1000 公尺，3 公里＝3×1000＝3000 公尺。",
  "fictional_numbers": false,
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-05-202",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "5 公里",
  "node": 1050,
  "source_ref": "翰林 四上 數學 第5單元〈公里〉5-2 長度的換算與比較（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-9",
  "concept": "MA4-km-to-m",
  "variant_group": "MA4-05-km2m",
  "level": 2,
  "type": "number",
  "scene": "從車站到海邊的路程是 4 公里 250 公尺。（虛構數字）",
  "stem": "4 公里 250 公尺是幾公尺？",
  "options": [],
  "answer": 4250,
  "option_tags": null,
  "option_why": null,
  "unit_label": "公尺",
  "wrong_why": {
   "254": "4 公里要先換成 4000 公尺，再加 250。",
   "6500": "4 公里 250 公尺的 250 公尺就是 250，不是 2500。"
  },
  "hints": [
   "第1層：先把 4 公里換成公尺。",
   "第2層：4 公里＝4000 公尺。",
   "第3層：4000＋250。"
  ],
  "explanation": "4 公里＝4000 公尺，4000＋250＝4250，所以是 4250 公尺。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-05-203",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "5 公里",
  "node": 1050,
  "source_ref": "翰林 四上 數學 第5單元〈公里〉5-2 長度的換算與比較（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-9",
  "concept": "MA4-km-to-m",
  "variant_group": "MA4-05-km2m",
  "level": 2,
  "type": "choice",
  "scene": "阿咕看地圖：家到公園是 6 公里 8 公尺。（虛構數字）",
  "stem": "6 公里 8 公尺是幾公尺？",
  "options": [
   "6080 公尺",
   "6008 公尺",
   "6800 公尺",
   "68 公尺"
  ],
  "answer": 1,
  "option_tags": [
   "place-value",
   "ok",
   "place-value",
   "concat"
  ],
  "option_why": [
   "8 公尺在個位，不是 80 公尺。",
   "",
   "8 公尺在個位，不是 800 公尺。",
   "不能把 6 和 8 直接連在一起寫。"
  ],
  "hints": [
   "第1層：6 公里＝6000 公尺。",
   "第2層：再加上 8 公尺。",
   "第3層：6 公里換成公尺以後，8 公尺要放在哪一位？空著的位要寫什麼？"
  ],
  "explanation": "6 公里＝6000 公尺，6000＋8＝6008，所以是 6008 公尺。8 公尺要放在個位。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-05-204",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "5 公里",
  "node": 1050,
  "source_ref": "翰林 四上 數學 第5單元〈公里〉5-2 長度的換算與比較（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-9",
  "concept": "MA4-m-to-km",
  "variant_group": "MA4-05-m2km",
  "level": 2,
  "type": "choice",
  "scene": "阿哲今天一共走了 2700 公尺。",
  "stem": "2700 公尺是幾公里幾公尺？",
  "options": [
   "2 公里 7 公尺",
   "27 公里",
   "2 公里 700 公尺",
   "1 公里 700 公尺"
  ],
  "answer": 2,
  "option_tags": [
   "place-value",
   "drop-zero",
   "ok",
   "calc-error"
  ],
  "option_why": [
   "700 公尺不是 7 公尺。",
   "27 公里是 27000 公尺，太長了。",
   "",
   "2700 裡有 2 個 1000，不是 1 個。"
  ],
  "hints": [
   "第1層：1000 公尺是 1 公里。",
   "第2層：2700 裡面有幾個 1000？",
   "第3層：2 個 1000，還剩多少公尺？"
  ],
  "explanation": "2700 公尺＝2000 公尺＋700 公尺＝2 公里 700 公尺。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-05-205",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "5 公里",
  "node": 1050,
  "source_ref": "翰林 四上 數學 第5單元〈公里〉5-2 長度的換算與比較（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-9",
  "concept": "MA4-m-to-km",
  "variant_group": "MA4-05-m2km",
  "level": 3,
  "type": "number",
  "scene": "5060 公尺＝5 公里＿公尺",
  "stem": "空格裡要填多少？",
  "options": [],
  "answer": 60,
  "option_tags": null,
  "option_why": null,
  "unit_label": "公尺",
  "wrong_why": {
   "6": "十位的 6 代表 60，不是 6。",
   "600": "5060 去掉 5000 後是 60，不是 600。"
  },
  "hints": [
   "第1層：5 公里是 5000 公尺。",
   "第2層：5060 減掉 5000。",
   "第3層：剩下的是幾十公尺？"
  ],
  "explanation": "5 公里＝5000 公尺，5060－5000＝60，所以 5060 公尺＝5 公里 60 公尺。",
  "fictional_numbers": false,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-05-206",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "5 公里",
  "node": 1050,
  "source_ref": "翰林 四上 數學 第5單元〈公里〉5-2 長度的換算與比較（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-9",
  "concept": "MA4-m-cm",
  "variant_group": "MA4-05-unit",
  "level": 1,
  "type": "choice",
  "scene": "阿咕量繩子時，想起公尺和公分的關係。",
  "stem": "1 公尺是幾公分？",
  "options": [
   "1 公分",
   "10 公分",
   "1000 公分",
   "100 公分"
  ],
  "answer": 3,
  "option_tags": [
   "unit-only",
   "use-10",
   "km-confuse",
   "ok"
  ],
  "option_why": [
   "只換了單位，數字沒有變。",
   "10 公分只有 1 公尺的十分之一。",
   "1000 是公里和公尺的關係。",
   ""
  ],
  "hints": [
   "第1層：直尺通常 30 公分。",
   "第2層：1 公尺比 3 把直尺還長一點。",
   "第3層：想一想 1 公尺長的尺上，一共有幾個 1 公分？"
  ],
  "explanation": "1 公尺＝100 公分；1 公里＝1000 公尺，兩個關係不要搞混。",
  "fictional_numbers": false,
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-05-207",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "5 公里",
  "node": 1050,
  "source_ref": "翰林 四上 數學 第5單元〈公里〉5-2 長度的換算與比較（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-9",
  "concept": "MA4-m-cm",
  "variant_group": "MA4-05-m2km",
  "level": 2,
  "type": "number",
  "scene": "教室走廊長 35 公尺。（虛構數字）",
  "stem": "35 公尺是幾公分？",
  "options": [],
  "answer": 3500,
  "option_tags": null,
  "option_why": null,
  "unit_label": "公分",
  "wrong_why": {
   "350": "要乘 100，不是乘 10。",
   "35000": "1 公尺是 100 公分，不是 1000 公分。"
  },
  "hints": [
   "第1層：1 公尺＝100 公分。",
   "第2層：35 公尺就是 35 個 100 公分。",
   "第3層：35×100。"
  ],
  "explanation": "1 公尺＝100 公分，35×100＝3500，所以 35 公尺是 3500 公分。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-05-208",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "5 公里",
  "node": 1050,
  "source_ref": "翰林 四上 數學 第5單元〈公里〉5-2 長度的換算與比較（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-9",
  "concept": "MA4-length-compare",
  "variant_group": "MA4-05-cmp",
  "level": 2,
  "type": "choice",
  "scene": "兩條步道：甲步道 3 公里，乙步道 2900 公尺。（虛構數字）",
  "stem": "哪一條步道比較長？",
  "options": [
   "甲步道比較長",
   "乙步道比較長",
   "一樣長"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "number-only",
   "same-confuse"
  ],
  "option_why": [
   "",
   "2900 看起來大，但 3 公里是 3000 公尺。",
   "3000 公尺和 2900 公尺不一樣長。"
  ],
  "hints": [
   "第1層：單位不一樣，要先換成同一個單位。",
   "第2層：3 公里是幾公尺？",
   "第3層：把兩條步道都寫成公尺，再比數字的大小。"
  ],
  "explanation": "3 公里＝3000 公尺，3000 比 2900 大，所以甲步道比較長。比長度要先統一單位。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-05-209",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "5 公里",
  "node": 1050,
  "source_ref": "翰林 四上 數學 第5單元〈公里〉5-2 長度的換算與比較（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-9",
  "concept": "MA4-length-compare",
  "variant_group": "MA4-05-cmp",
  "level": 3,
  "type": "order",
  "scene": "阿咕把四段路的長度寫在卡片上。",
  "stem": "把這些長度從短排到長。",
  "options": [
   "1 公里 50 公尺",
   "1500 公尺",
   "980 公尺",
   "1 公里 5 公尺"
  ],
  "answer": [
   2,
   3,
   0,
   1
  ],
  "option_tags": null,
  "option_why": null,
  "hints": [
   "第1層：先全部換成公尺。",
   "第2層：1 公里 50 公尺是 1050 公尺，1 公里 5 公尺是 1005 公尺。",
   "第3層：四張卡都換成公尺後，先找最小的數，再找下一個。"
  ],
  "explanation": "換成公尺：1050、1500、980、1005。從短到長是 980 公尺→1 公里 5 公尺→1 公里 50 公尺→1500 公尺。",
  "fictional_numbers": false,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-05-210",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "5 公里",
  "node": 1050,
  "source_ref": "翰林 四上 數學 第5單元〈公里〉5-2 長度的換算與比較（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-9",
  "concept": "MA4-length-compare",
  "variant_group": "MA4-05-cmp",
  "level": 4,
  "type": "multi",
  "scene": "阿哲說：「我要找出比 2 公里還長的路線。」",
  "stem": "下面哪些長度比 2 公里長？（可以選不只一個）",
  "options": [
   "2100 公尺",
   "1 公里 990 公尺",
   "2 公里 1 公尺",
   "1999 公尺"
  ],
  "answer": [
   0,
   2
  ],
  "option_tags": [
   "ok",
   "close-shorter",
   "ok",
   "close-shorter"
  ],
  "option_why": [
   "",
   "1 公里 990 公尺是 1990 公尺，比 2000 短。",
   "",
   "1999 公尺比 2000 公尺少 1 公尺。"
  ],
  "hints": [
   "第1層：2 公里＝2000 公尺。",
   "第2層：每個長度都換成公尺。",
   "第3層：找比 2000 大的。"
  ],
  "explanation": "2 公里＝2000 公尺。2100 公尺和 2 公里 1 公尺（2001 公尺）比 2000 長；1990、1999 公尺比較短。",
  "fictional_numbers": false,
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-05-301",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "5 公里",
  "node": 1050,
  "source_ref": "翰林 四上 數學 第5單元〈公里〉5-3 長度的計算（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-9",
  "concept": "MA4-length-add",
  "variant_group": "MA4-05-addsub",
  "level": 2,
  "type": "choice",
  "scene": "阿咕上午走了 2 公里 300 公尺，下午又走了 1 公里 500 公尺。（虛構數字）",
  "stem": "阿咕今天一共走了多遠？",
  "options": [
   "1 公里 800 公尺",
   "3 公里 200 公尺",
   "3 公里 800 公尺",
   "4 公里 800 公尺"
  ],
  "answer": 2,
  "option_tags": [
   "sub-confuse",
   "sub-confuse",
   "ok",
   "carry-error"
  ],
  "option_why": [
   "「一共」要用加的，不是減的。",
   "要用加法，300 加 500 是 800。",
   "",
   "2 加 1 是 3 公里，不是 4 公里。"
  ],
  "hints": [
   "第1層：「一共」要用加法。",
   "第2層：公里加公里，公尺加公尺。",
   "第3層：先把公里和公里加起來，再把公尺和公尺加起來，最後合在一起寫。"
  ],
  "explanation": "公里和公里相加，公尺和公尺相加：2＋1＝3 公里，300＋500＝800 公尺，一共 3 公里 800 公尺。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-05-303",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "5 公里",
  "node": 1050,
  "source_ref": "翰林 四上 數學 第5單元〈公里〉5-3 長度的計算（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-9",
  "concept": "MA4-length-sub",
  "variant_group": "MA4-05-addsub",
  "level": 2,
  "type": "choice",
  "scene": "一條自行車道長 5 公里 800 公尺，阿哲已經騎了 2 公里 300 公尺。（虛構數字）",
  "stem": "還剩多遠沒有騎？",
  "options": [
   "3 公里 50 公尺",
   "2 公里 500 公尺",
   "8 公里 100 公尺",
   "3 公里 500 公尺"
  ],
  "answer": 3,
  "option_tags": [
   "place-value",
   "calc-error",
   "add-confuse",
   "ok"
  ],
  "option_why": [
   "800 減 300 是 500，不是 50。",
   "5 減 2 是 3 公里，不是 2 公里。",
   "問「還剩」要用減法。",
   ""
  ],
  "hints": [
   "第1層：「還剩」要用減法。",
   "第2層：公里減公里，公尺減公尺。",
   "第3層：5－2，800－300。"
  ],
  "explanation": "5－2＝3 公里，800－300＝500 公尺，還剩 3 公里 500 公尺。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-05-304",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "5 公里",
  "node": 1050,
  "source_ref": "翰林 四上 數學 第5單元〈公里〉5-3 長度的計算（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-9",
  "concept": "MA4-length-sub",
  "variant_group": "MA4-05-addsub",
  "level": 3,
  "type": "number",
  "scene": "4 公里－1 公里 250 公尺",
  "stem": "答案是幾公尺？",
  "options": [],
  "answer": 2750,
  "option_tags": null,
  "option_why": null,
  "unit_label": "公尺",
  "wrong_why": {
   "2250": "4000－1250 要退位，算出來是 2750。",
   "3750": "要減掉 1 公里 250 公尺，不是只減 250 公尺。"
  },
  "hints": [
   "第1層：先把兩個長度都換成公尺。",
   "第2層：4 公里＝4000 公尺，1 公里 250 公尺＝1250 公尺。",
   "第3層：4000－1250。"
  ],
  "explanation": "4000－1250＝2750，答案是 2750 公尺，也就是 2 公里 750 公尺。",
  "fictional_numbers": false,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-05-310",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "5 公里",
  "node": 1050,
  "source_ref": "翰林 四上 數學 第5單元〈公里〉5-3 長度的計算（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-9",
  "concept": "MA4-length-sub",
  "variant_group": "MA4-05-addsub",
  "level": 3,
  "type": "number",
  "scene": "一捲緞帶長 5 公尺，阿咕剪下 1 公尺 35 公分做卡片。（虛構數字）",
  "stem": "緞帶還剩幾公分？",
  "options": [],
  "answer": 365,
  "option_tags": null,
  "option_why": null,
  "unit_label": "公分",
  "wrong_why": {
   "4": "要算公分，而且 1 公尺 35 公分也要一起減。",
   "465": "5 公尺是 500 公分，要減 135 公分，不是 35 公分。"
  },
  "hints": [
   "第1層：先把長度都換成公分。",
   "第2層：5 公尺＝500 公分，1 公尺 35 公分＝135 公分。",
   "第3層：500－135。"
  ],
  "explanation": "5 公尺＝500 公分，1 公尺 35 公分＝135 公分，500－135＝365，還剩 365 公分。",
  "fictional_numbers": false,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-05-306",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "5 公里",
  "node": 1050,
  "source_ref": "翰林 四上 數學 第5單元〈公里〉5-3 長度的計算（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-9",
  "concept": "MA4-length-word",
  "variant_group": "MA4-05-word",
  "level": 3,
  "type": "number",
  "scene": "一條海邊步道全長 3 公里，阿哲已經走了 1800 公尺。（虛構數字）",
  "stem": "還要走幾公尺才走完？",
  "options": [],
  "answer": 1200,
  "option_tags": null,
  "option_why": null,
  "unit_label": "公尺",
  "wrong_why": {
   "1800": "1800 公尺是已經走的，題目問還要走多少。",
   "4800": "問「還要走」要用減法，不是加法。"
  },
  "hints": [
   "第1層：單位不一樣，先統一成公尺。",
   "第2層：3 公里＝3000 公尺。",
   "第3層：3000－1800。"
  ],
  "explanation": "3 公里＝3000 公尺，3000－1800＝1200，還要走 1200 公尺。",
  "fictional_numbers": false,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-05-307",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "5 公里",
  "node": 1050,
  "source_ref": "翰林 四上 數學 第5單元〈公里〉5-3 長度的計算（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-9",
  "concept": "MA4-length-word",
  "variant_group": "MA4-05-word",
  "level": 4,
  "type": "number",
  "scene": "阿咕家到學校是 650 公尺。他每天上學走一趟、放學走一趟回家。（虛構數字）",
  "stem": "5 天上學、放學一共走了幾公尺？",
  "options": [],
  "answer": 6500,
  "option_tags": null,
  "option_why": null,
  "unit_label": "公尺",
  "wrong_why": {
   "1300": "1300 只是一天走的，還要乘 5 天。",
   "3250": "每天要走兩趟，上學一趟、放學一趟。"
  },
  "hints": [
   "第1層：一天走幾趟？",
   "第2層：一天走 650×2 公尺。",
   "第3層：再乘 5 天。"
  ],
  "explanation": "一天走 650×2＝1300 公尺，5 天走 1300×5＝6500 公尺，也就是 6 公里 500 公尺。",
  "fictional_numbers": false,
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-05-308",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "5 公里",
  "node": 1050,
  "source_ref": "翰林 四上 數學 第5單元〈公里〉5-3 長度的計算（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-9",
  "concept": "MA4-length-word",
  "variant_group": "MA4-05-word",
  "level": 4,
  "type": "choice",
  "scene": "跑步練習：阿哲跑了 2 公里 600 公尺，阿咕跑了 3100 公尺。（虛構數字）",
  "stem": "誰跑得比較遠？遠多少？",
  "options": [
   "阿咕，遠 500 公尺",
   "阿哲，遠 500 公尺",
   "阿咕，遠 1500 公尺",
   "阿哲，遠 2500 公尺"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "wrong-winner",
   "calc-error",
   "number-only"
  ],
  "option_why": [
   "",
   "2 公里 600 公尺是 2600 公尺，比 3100 短。",
   "3100－2600 是 500，不是 1500。",
   "2 公里 600 公尺不是 600 公尺，而且是阿咕比較遠。"
  ],
  "hints": [
   "第1層：先把 2 公里 600 公尺換成公尺。",
   "第2層：2600 和 3100 比一比。",
   "第3層：大的減小的。"
  ],
  "explanation": "2 公里 600 公尺＝2600 公尺，3100 比 2600 大，阿咕跑得比較遠，3100－2600＝500，遠 500 公尺。",
  "fictional_numbers": false,
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-05-311",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "5 公里",
  "node": 1050,
  "source_ref": "翰林 四上 數學 第5單元〈公里〉5-3 長度的計算（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-9",
  "concept": "MA4-length-add",
  "variant_group": "MA4-05-word",
  "level": 3,
  "type": "number",
  "scene": "小潭在鯉魚潭騎腳踏車，先騎了 4 公里 300 公尺，休息後又騎了 850 公尺。（虛構數字）",
  "stem": "小潭一共騎了幾公尺？",
  "options": [],
  "answer": 5150,
  "option_tags": null,
  "option_why": null,
  "unit_label": "公尺",
  "wrong_why": {
   "1150": "4 公里要換成 4000 公尺，不是只用 300 公尺來加。"
  },
  "hints": [
   "第1層：「一共」要用加法。",
   "第2層：兩段的單位不一樣，先都換成公尺。",
   "第3層：4 公里 300 公尺換成公尺以後，再和 850 公尺加起來。"
  ],
  "explanation": "4 公里 300 公尺＝4300 公尺，4300＋850＝5150，一共騎了 5150 公尺，也就是 5 公里 150 公尺。",
  "fictional_numbers": true,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": false,
  "reviewer": "",
  "reviewed_at": ""
 },
 {
  "id": "MA-4A-05-312",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "5 公里",
  "node": 1050,
  "source_ref": "翰林 四上 數學 第5單元〈公里〉5-2 長度的換算與比較（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-9",
  "concept": "MA4-length-compare",
  "variant_group": "MA4-05-cmp",
  "level": 3,
  "type": "choice",
  "scene": "光復糖廠的售票員畫了三條散步路線：甲路線 2 公里 80 公尺，乙路線 2800 公尺，丙路線 2 公里 800 公尺。（虛構數字）",
  "stem": "哪兩條路線一樣長？",
  "options": [
   "乙和丙",
   "甲和乙",
   "甲和丙",
   "三條都不一樣長"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "80-vs-800",
   "80-vs-800",
   "no-convert"
  ],
  "option_why": [
   "",
   "甲是 2080 公尺，乙是 2800 公尺，不一樣。",
   "甲的 80 公尺和丙的 800 公尺不一樣。",
   "乙和丙換成公尺後一樣長。"
  ],
  "hints": [
   "第1層：單位不一樣，先都換成公尺。",
   "第2層：2 公里是 2000 公尺，再加上後面的公尺數。",
   "第3層：注意 80 和 800 差了一個 0，換好以後再一條一條比。"
  ],
  "explanation": "甲＝2000＋80＝2080 公尺，乙＝2800 公尺，丙＝2000＋800＝2800 公尺，所以乙和丙一樣長。",
  "fictional_numbers": true,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": false,
  "reviewer": "",
  "reviewed_at": ""
 },
 {
  "id": "SC-4A-02-201",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1023,
  "source_ref": "翰林 四上 自然 二、水域環境 2-3 水生動物（同主題原創，非課文題）",
  "curriculum_code": "自然:INb-Ⅱ-7",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.101–102 INb-Ⅱ-7 說明 7-3",
  "explain_source": "課綱 INb-Ⅲ-5 說明 5-2「用鰓呼吸，為呼吸器官；用鰭運動，為運動器官」（p.99，第三學習階段說明文字，當事實來源）",
  "beyond_curriculum": false,
  "concept": "SC4-aq-breath",
  "variant_group": "SC4-aq-breath",
  "level": 1,
  "type": "choice",
  "scene": "阿咕在水族箱前，看到魚的頭兩側一開一合。",
  "stem": "魚在水中用什麼構造呼吸？",
  "options": [
   "肺",
   "鰓",
   "鰭",
   "尾巴"
  ],
  "answer": 1,
  "option_tags": [
   "lung-confuse",
   "ok",
   "move-organ",
   "move-organ"
  ],
  "option_why": [
   "魚沒有用肺在水中呼吸。",
   null,
   "鰭是用來游泳、保持平衡的。",
   "尾巴幫助魚前進，不是呼吸。"
  ],
  "hints": [
   "第1層：魚一直待在水裡。",
   "第2層：注意頭兩側一開一合的地方。",
   "第3層：想一想：魚的哪一個構造能在水裡呼吸？它就藏在一開一合的地方裡面。"
  ],
  "explanation": "魚用鰓呼吸，鰓能在水中呼吸；鰭和尾巴是用來游泳的。",
  "image_prompt": null,
  "uses": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-202",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1023,
  "source_ref": "翰林 四上 自然 二、水域環境 2-3 水生動物（同主題原創，非課文題）",
  "curriculum_code": "自然:INb-Ⅱ-7",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.101–102 INb-Ⅱ-7 說明 7-3",
  "explain_source": "課綱 INb-Ⅲ-5 說明 5-2「用鰓呼吸，為呼吸器官；用鰭運動，為運動器官」（p.99，第三學習階段說明文字，當事實來源）",
  "beyond_curriculum": false,
  "concept": "SC4-aq-move",
  "variant_group": "SC4-aq-move",
  "level": 1,
  "type": "choice",
  "scene": "小魚在水裡游來游去，還會轉彎。",
  "stem": "魚主要靠身體的什麼構造在水中游動？",
  "options": [
   "鰓",
   "鱗片",
   "鰭",
   "眼睛"
  ],
  "answer": 2,
  "option_tags": [
   "breath-organ",
   "cover",
   "ok",
   "sense-organ"
  ],
  "option_why": [
   "鰓是用來呼吸的。",
   "鱗片覆蓋身體，不是用來划水的。",
   null,
   "眼睛用來看東西。"
  ],
  "hints": [
   "第1層：游泳時會擺動的部位。",
   "第2層：魚的背上、肚子下和尾巴都有。",
   "第3層：像小扇子一樣的構造。"
  ],
  "explanation": "魚用鰭來游泳、轉彎和保持平衡，尾巴上的尾鰭也是鰭的一種。",
  "image_prompt": null,
  "uses": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-203",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1023,
  "source_ref": "翰林 四上 自然 二、水域環境 2-3 水生動物（同主題原創，非課文題）",
  "curriculum_code": "自然:INb-Ⅱ-5",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.98–99 INb-Ⅱ-5 說明 5-3",
  "explain_source": "",
  "beyond_curriculum": false,
  "concept": "SC4-aq-body",
  "variant_group": "SC4-aq-move",
  "level": 2,
  "type": "choice",
  "scene": "阿咕畫了一條魚，想把身體分成三個部分。",
  "stem": "魚的外形主要可以分成哪三個部分？",
  "options": [
   "頭、胸、腹",
   "頭、軀幹、鰭",
   "頭、軀幹、四肢",
   "根、莖、葉"
  ],
  "answer": 1,
  "option_tags": [
   "insect-confuse",
   "ok",
   "land-animal",
   "plant-confuse"
  ],
  "option_why": [
   "頭、胸、腹是昆蟲的身體分法。",
   null,
   "魚沒有四肢，牠的「肢」是鰭。",
   "根、莖、葉是植物的構造。"
  ],
  "hints": [
   "第1層：常見動物分成頭、軀幹和肢。",
   "第2層：魚沒有腳，牠用什麼划水？",
   "第3層：其他動物的「肢」是手和腳；魚沒有手腳，想一想牠身上哪個構造做的事和手腳一樣。"
  ],
  "explanation": "魚的外形主要分成頭、軀幹和鰭；昆蟲才是頭、胸、腹。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-204",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1023,
  "source_ref": "翰林 四上 自然 二、水域環境 2-3 水生動物（同主題原創，非課文題）；查證：臺中市教育局水域生態課程教材「青蛙…用肺和潮溼的皮膚呼吸」，https://hps.tc.edu.tw/ee/2019/108plans/plan10/teacher/T03.pdf （2026-12-24 查詢）",
  "curriculum_code": "自然:INb-Ⅱ-7",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "",
  "explain_source": "教育百科「兩棲類動物」（教育部辭典）：「幼體用鰓呼吸，長成以後，可生活在陸地上，用肺和皮膚呼吸」，https://pedia.cloud.edu.tw/Entry/Detail/?title=%E5%85%A9%E6%A3%B2%E9%A1%9E%E5%8B%95%E7%89%A9 （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SC4-aq-frog",
  "variant_group": "SC4-aq-adapt",
  "level": 2,
  "type": "choice",
  "scene": "池塘裡的蝌蚪慢慢長大，變成可以跳上岸的青蛙。",
  "stem": "長大的青蛙會用下面哪一種構造呼吸？",
  "options": [
   "鰓",
   "肺",
   "呼吸管",
   "鰭"
  ],
  "answer": 1,
  "option_tags": [
   "tadpole-confuse",
   "ok",
   "insect-confuse",
   "move-organ"
  ],
  "option_why": [
   "蝌蚪才用鰓呼吸，長大後改用肺。",
   null,
   "呼吸管是紅娘華等水生昆蟲的構造。",
   "鰭是魚游泳的構造，青蛙沒有。"
  ],
  "hints": [
   "第1層：青蛙長大後可以上岸。",
   "第2層：在陸地上要呼吸空氣。",
   "第3層：把四個選項分成「在水中用的」和「在空氣中用的」，青蛙長大後住在哪裡比較多？"
  ],
  "explanation": "蝌蚪生活在水中，用鰓呼吸；長成青蛙後用肺呼吸，潮溼的皮膚也能幫忙呼吸。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-206",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1023,
  "source_ref": "翰林 四上 自然 二、水域環境 2-3 水生動物（同主題原創，非課文題）",
  "curriculum_code": "自然:INb-Ⅱ-7",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "",
  "explain_source": "國立海洋生物博物館〈水田與溝渠生態環境〉紅娘華：「其腹部末端具有一長形呼吸管，可伸出水面呼吸」，https://www.nmmba.gov.tw/cp.aspx?n=175f59d3f37f17b5&s=8B45B0B9745282AD （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SC4-aq-breath",
  "variant_group": "SC4-aq-breath",
  "level": 3,
  "type": "choice",
  "scene": "紅娘華是一種水生昆蟲，身體末端有一根細長的管子。",
  "stem": "這根細長的管子有什麼用處？",
  "options": [
   "用來發出聲音",
   "在水裡划水游泳",
   "用來喝水",
   "伸出水面吸空氣"
  ],
  "answer": 3,
  "option_tags": [
   "irrelevant",
   "move-confuse",
   "irrelevant",
   "ok"
  ],
  "option_why": [
   "這根管子是呼吸用的。",
   "紅娘華用腳划水，不是用尾端的管子。",
   "這根管子是呼吸用的。",
   null
  ],
  "hints": [
   "第1層：這根管子長在身體的最後面。",
   "第2層：紅娘華常把尾端靠近水面。",
   "第3層：想一想：管子靠近水面，可以拿到水面上的什麼？"
  ],
  "explanation": "紅娘華尾端有呼吸管，可以伸出水面呼吸空氣，這是適應水中生活的構造。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-207",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1023,
  "source_ref": "翰林 四上 自然 二、水域環境 2-3 水生動物（同主題原創，非課文題）；查證：教育百科「爬蟲類動物…用肺呼吸，如蛇、龜、蜥蜴」，https://pedia.cloud.edu.tw/Entry/Detail/?title=爬蟲類動物 ；「鳥…用肺呼吸」，https://pedia.cloud.edu.tw/Entry/Detail/?title=鳥 （2026-12-24 查詢）",
  "curriculum_code": "自然:INb-Ⅱ-7",
  "curriculum_code_also": [],
  "explain_status": "secondary",
  "explain_page": "",
  "explain_source": "嘉義縣古民國小 114 學年度四年級自然課程計畫（翰林版 4 上）第九～十一週，https://course.cyc.edu.tw/upfile/course114/sub1/15922335256176337.pdf （2026-11-20 下載抽字）",
  "beyond_curriculum": false,
  "concept": "SC4-aq-breath",
  "variant_group": "SC4-aq-breath",
  "level": 2,
  "type": "multi",
  "scene": "阿咕在公園的池塘邊觀察，發現有些動物會把頭伸出水面。",
  "stem": "下面哪些動物用肺呼吸，需要到水面換氣？（可以選不只一個）",
  "options": [
   "烏龜",
   "魚",
   "鴨子",
   "蝌蚪"
  ],
  "answer": [
   0,
   2
  ],
  "option_tags": [
   "ok",
   "gill-animal",
   "ok",
   "gill-animal"
  ],
  "option_why": [
   null,
   "魚用鰓呼吸，可以一直待在水裡。",
   null,
   "蝌蚪用鰓呼吸。"
  ],
  "hints": [
   "第1層：用鰓呼吸的動物可以一直待在水中。",
   "第2層：用肺呼吸的動物要呼吸空氣。",
   "第3層：一個一個想：這種動物身上有沒有鰓？沒有鰓的，在水裡待久了會怎樣？"
  ],
  "explanation": "烏龜（爬蟲類）和鴨子（鳥類）用肺呼吸，潛水一段時間後要到水面換氣；魚和蝌蚪用鰓呼吸。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-208",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1023,
  "source_ref": "翰林 四上 自然 二、水域環境 2-3 水生動物（同主題原創，非課文題）",
  "curriculum_code": "自然:INb-Ⅱ-7",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "",
  "explain_source": "教育百科「田螺」（教育部重編國語辭典修訂本）：「軟體動物門腹足綱……腹足寬大，用來吸附他物」，https://pedia.cloud.edu.tw/Entry/Detail/?title=%E7%94%B0%E8%9E%BA （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SC4-aq-move",
  "variant_group": "SC4-aq-move",
  "level": 2,
  "type": "choice",
  "scene": "阿哲看到田螺貼在水族箱的玻璃上，慢慢的移動。",
  "stem": "田螺是用什麼方式移動？",
  "options": [
   "用腹足慢慢爬行",
   "用鰭快速游泳",
   "用翅膀飛",
   "用後腳跳"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "fish-confuse",
   "bird-confuse",
   "frog-confuse"
  ],
  "option_why": [
   null,
   "田螺沒有鰭，鰭是魚的構造。",
   "田螺沒有翅膀。",
   "田螺沒有腳可以跳，跳是青蛙的方式。"
  ],
  "hints": [
   "第1層：田螺的動作很慢。",
   "第2層：牠貼在玻璃上移動。",
   "第3層：仔細看田螺貼著玻璃的那一面，牠是用身體哪裡移動的？"
  ],
  "explanation": "田螺用身體下方的腹足貼著物體，慢慢爬行移動。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-209",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1023,
  "source_ref": "翰林 四上 自然 二、水域環境 2-3 水生動物（同主題原創，非課文題）",
  "curriculum_code": "自然:INb-Ⅱ-7",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "",
  "explain_source": "教育百科「蛙」（教育部辭典）：「前肢短小，後肢長，趾間有蹼，為游泳之用」，https://pedia.cloud.edu.tw/Entry/Detail/?title=%E8%9B%99 （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SC4-aq-move",
  "variant_group": "SC4-aq-move",
  "level": 3,
  "type": "choice",
  "scene": "阿咕仔細看青蛙的後腳，發現腳趾之間連著一層薄膜。",
  "stem": "這層薄膜叫做蹼，對青蛙有什麼幫助？",
  "options": [
   "讓牠看得更清楚",
   "幫助牠呼吸",
   "在水中划水前進",
   "讓身體保持溫暖"
  ],
  "answer": 2,
  "option_tags": [
   "irrelevant",
   "breath-confuse",
   "ok",
   "irrelevant"
  ],
  "option_why": [
   "蹼長在腳上，和眼睛無關。",
   "蹼是運動的構造，不是呼吸的構造。",
   null,
   "蹼很薄，不是用來保暖的。"
  ],
  "hints": [
   "第1層：蹼長在腳趾之間。",
   "第2層：想一想鴨子的腳。",
   "第3層：蹼讓腳掌變成大大一片，想想大片的腳掌在水裡有什麼好處。"
  ],
  "explanation": "青蛙的蹼能增加划水的面積，幫助牠在水中游泳前進。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-211",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1023,
  "source_ref": "翰林 四上 自然 二、水域環境 2-3 水生動物（同主題原創，非課文題）",
  "curriculum_code": "自然:INb-Ⅱ-7",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.101–102 INb-Ⅱ-7 說明 7-3",
  "explain_source": "",
  "beyond_curriculum": false,
  "concept": "SC4-aq-adapt",
  "variant_group": "SC4-aq-adapt",
  "level": 3,
  "type": "choice",
  "scene": "阿咕發現：魚用鰓呼吸、用鰭游泳；紅娘華用呼吸管吸空氣。",
  "stem": "這些發現說明了什麼？",
  "options": [
   "每種動物的構造都一模一樣",
   "所有動物都一定住在水裡",
   "水生動物都完全不用呼吸",
   "動物的構造和生活環境有關"
  ],
  "answer": 3,
  "option_tags": [
   "all-same",
   "overgeneral",
   "no-breath",
   "ok"
  ],
  "option_why": [
   "不同動物的呼吸、運動構造不一樣。",
   "也有很多動物住在陸地上。",
   "水生動物也要呼吸，只是方式不同。",
   null
  ],
  "hints": [
   "第1層：這些動物都生活在哪裡？",
   "第2層：鰓、鰭、呼吸管，各幫牠們做到什麼事？",
   "第3層：一個一個選項對照阿咕的發現，有沒有說錯的地方？"
  ],
  "explanation": "動物的外部形態和內部構造，和牠的生活、適應環境有關，水生動物有適合水中生活的構造。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-212",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1023,
  "source_ref": "翰林 四上 自然 二、水域環境 2-3 水生動物（同主題原創，非課文題）",
  "curriculum_code": "自然:INb-Ⅱ-7",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "",
  "explain_source": "教育百科「蝌蚪」（教育部辭典）：「成長時先生後肢，再生前肢，尾巴逐漸縮小到不留痕跡，最後變成蛙或蟾蜍」，https://pedia.cloud.edu.tw/Entry/Detail/?title=%E8%9D%8C%E8%9A%AA （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SC4-aq-frog",
  "variant_group": "SC4-aq-adapt",
  "level": 3,
  "type": "order",
  "scene": "阿哲每天到池塘記錄青蛙的成長。",
  "stem": "把青蛙的成長過程依先後排好。",
  "options": [
   "長出後腳的蝌蚪",
   "卵",
   "小青蛙",
   "剛孵出的蝌蚪"
  ],
  "answer": [
   1,
   3,
   0,
   2
  ],
  "option_tags": null,
  "option_why": null,
  "hints": [
   "第1層：青蛙是從卵開始長大的。",
   "第2層：剛孵出來的時候還沒有腳。",
   "第3層：排好後從頭念一次，檢查每一步是不是都比前一步多長出了一點東西。"
  ],
  "explanation": "青蛙的成長：卵→剛孵出的蝌蚪→長出後腳的蝌蚪→小青蛙。蝌蚪在水中用鰓呼吸，長成青蛙後用肺和皮膚呼吸。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-213",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1023,
  "source_ref": "翰林 四上 自然 二、水域環境 2-3 水生動物（同主題原創，非課文題）；查證：教育百科「爬蟲類動物…用肺呼吸，如蛇、龜、蜥蜴」，https://pedia.cloud.edu.tw/Entry/Detail/?title=爬蟲類動物 （2026-12-24 查詢）",
  "curriculum_code": "自然:INb-Ⅱ-7",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.101–102 INb-Ⅱ-7 說明 7-3",
  "explain_source": "",
  "beyond_curriculum": false,
  "concept": "SC4-aq-adapt",
  "variant_group": "SC4-aq-adapt",
  "level": 3,
  "type": "choice",
  "scene": "阿咕比較了住在陸地上的蜥蜴和住在水裡的魚。",
  "stem": "下面哪一個說法正確？",
  "options": [
   "兩種都用肺呼吸",
   "兩種都用鰓呼吸",
   "蜥蜴用肺呼吸，魚用鰓呼吸",
   "蜥蜴用鰓呼吸，魚用肺呼吸"
  ],
  "answer": 2,
  "option_tags": [
   "all-lung",
   "all-gill",
   "ok",
   "swap"
  ],
  "option_why": [
   "魚在水中用鰓呼吸。",
   "蜥蜴住在陸地上，用肺呼吸空氣。",
   null,
   "剛好說反了。"
  ],
  "hints": [
   "第1層：一種住陸地，一種住水裡。",
   "第2層：陸生動物和水生動物的呼吸構造不同。",
   "第3層：先想魚，再想蜥蜴：住在水裡和住在陸地上，呼吸的方式一樣嗎？"
  ],
  "explanation": "陸生動物和水生動物的呼吸構造不同：蜥蜴用肺呼吸空氣，魚用鰓在水中呼吸。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-214",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1023,
  "source_ref": "翰林 四上 自然 二、水域環境 2-3 水生動物（同主題原創，非課文題）",
  "curriculum_code": "自然:INb-Ⅱ-7",
  "curriculum_code_also": [],
  "explain_status": "secondary",
  "explain_page": "",
  "explain_source": "嘉義縣古民國小 114 學年度四年級自然課程計畫（翰林版 4 上）第九～十一週，https://course.cyc.edu.tw/upfile/course114/sub1/15922335256176337.pdf （2026-11-20 下載抽字）",
  "beyond_curriculum": false,
  "concept": "SC4-aq-breath",
  "variant_group": "SC4-aq-breath",
  "level": 4,
  "type": "number",
  "scene": "阿咕的觀察紀錄：烏龜 3 隻、鴨子 2 隻、魚 7 條、蝌蚪 5 隻。（虛構數字）",
  "stem": "其中用肺呼吸、要到水面換氣的動物，一共有幾隻？",
  "options": [],
  "answer": 5,
  "option_tags": null,
  "option_why": null,
  "unit_label": "隻",
  "wrong_why": {
   "12": "12 是魚和蝌蚪，牠們用鰓呼吸。",
   "17": "魚和蝌蚪用鰓呼吸，不能算進去。"
  },
  "hints": [
   "第1層：題目只問用肺呼吸、要到水面換氣的動物。",
   "第2層：先判斷每一種動物是用肺還是用鰓呼吸。",
   "第3層：把用肺呼吸的那幾種動物的數量加起來。"
  ],
  "explanation": "用肺呼吸的是烏龜和鴨子：3＋2＝5 隻；魚和蝌蚪用鰓呼吸。",
  "image_prompt": null,
  "uses": [],
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-301",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1023,
  "source_ref": "翰林 四上 自然 二、水域環境 2-4 珍惜水域環境（同主題原創，非課文題）",
  "curriculum_code": "自然:INg-Ⅱ-1",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "INg-Ⅱ-1（p.20 跨科概念表）",
  "explain_source": "課綱 INg-Ⅱ-1 說明 1-1 動物及植物等都是資源；水域提供漁獲另見 嘉義縣古民國小 114 學年度四年級自然課程計畫（翰林版 4 上）第九～十一週，https://course.cyc.edu.tw/upfile/course114/sub1/15922335256176337.pdf （2026-11-20 下載抽字）",
  "beyond_curriculum": false,
  "concept": "SC4-water-use",
  "variant_group": "SC4-water-protect",
  "level": 1,
  "type": "choice",
  "scene": "阿哲和家人到漁港，看到漁船載回很多漁獲。",
  "stem": "這說明水域環境帶給人們什麼好處？",
  "options": [
   "提供魚、蝦、貝等食物",
   "讓森林長出更多樹",
   "讓高山變得更高",
   "讓天空出現彩虹"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "irrelevant",
   "irrelevant",
   "irrelevant"
  ],
  "option_why": [
   null,
   "漁獲和森林長樹沒有關係。",
   "漁獲和高山的高度沒有關係。",
   "漁獲和彩虹沒有關係。"
  ],
  "hints": [
   "第1層：漁船載回來的是什麼？",
   "第2層：想一想：菜市場裡，哪些攤位會賣這些東西？",
   "第3層：想一想：漁船載回來的東西，人們拿來做什麼？"
  ],
  "explanation": "河川、海洋等水域環境提供魚、蝦、貝等食物，是人類依賴的自然資源。",
  "image_prompt": null,
  "uses": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-303",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1023,
  "source_ref": "翰林 四上 自然 二、水域環境 2-4 珍惜水域環境（同主題原創，非課文題）",
  "curriculum_code": "自然:INf-Ⅱ-7",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.124 INf-Ⅱ-7 說明 7-1",
  "explain_source": "",
  "beyond_curriculum": false,
  "concept": "SC4-water-pollute",
  "variant_group": "SC4-water-pollute",
  "level": 1,
  "type": "choice",
  "scene": "一間工廠把沒有處理過的廢水排進河裡。",
  "stem": "最可能造成什麼結果？",
  "options": [
   "河水變得更乾淨",
   "河裡的魚變得更多",
   "河裡的生物生病或死亡",
   "河水變得更清涼"
  ],
  "answer": 2,
  "option_tags": [
   "opposite",
   "opposite",
   "ok",
   "irrelevant"
  ],
  "option_why": [
   "廢水會讓河水變髒，不會變乾淨。",
   "汙染會讓魚變少，不會變多。",
   null,
   "廢水不會讓河水變清涼。"
  ],
  "hints": [
   "第1層：沒處理的廢水裡有髒東西。",
   "第2層：河裡的生物要喝這些水、住在這些水裡。",
   "第3層：想一想：住在髒水裡，對生物有什麼不好？"
  ],
  "explanation": "水汙染會影響水中生物生長，嚴重時會讓魚蝦生病或死亡。",
  "image_prompt": null,
  "uses": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-304",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1023,
  "source_ref": "翰林 四上 自然 二、水域環境 2-4 珍惜水域環境（同主題原創，非課文題）",
  "curriculum_code": "自然:INf-Ⅱ-7",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "",
  "explain_source": "海洋委員會海洋保育署〈前言〉：海洋廢棄物「主要是由於人類活動及塑膠製品的使用及不當處置」，「危害海洋生物生命」，https://www.oca.gov.tw/ch/home.jsp?id=128&parentpath=0%2C4%2C127 （2026-11-20 查詢）；同署〈倡導〉頁：塑膠垃圾被海龜誤食、阻塞消化道，https://www.oca.gov.tw/ch/home.jsp?id=671&parentpath=0%2C294%2C329 （搜尋摘要）",
  "beyond_curriculum": false,
  "concept": "SC4-water-pollute",
  "variant_group": "SC4-water-pollute",
  "level": 2,
  "type": "choice",
  "scene": "淨灘時，大家在沙灘上撿到很多塑膠袋和瓶蓋。",
  "stem": "這些塑膠垃圾留在海邊，可能造成什麼影響？",
  "options": [
   "對海洋生物沒有影響",
   "海水會因此變得更乾淨",
   "魚會因此長得比較快",
   "魚和海鳥可能誤吃而生病"
  ],
  "answer": 3,
  "option_tags": [
   "no-effect",
   "opposite",
   "opposite",
   "ok"
  ],
  "option_why": [
   "塑膠垃圾會傷害海洋生物。",
   "垃圾會汙染海水，不會讓海水變乾淨。",
   "誤吃塑膠會讓魚生病，不會長得快。",
   null
  ],
  "hints": [
   "第1層：塑膠袋在水裡看起來像什麼？",
   "第2層：海裡的動物分得出哪些東西是塑膠嗎？",
   "第3層：一個一個看選項，哪一個真的可能發生在海邊的動物身上？"
  ],
  "explanation": "海洋垃圾可能被魚或海鳥誤吃而生病，所以要減少使用塑膠、不亂丟垃圾。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-305",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1023,
  "source_ref": "翰林 四上 自然 二、水域環境 2-4 珍惜水域環境（同主題原創，非課文題）",
  "curriculum_code": "自然:INf-Ⅱ-5",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "",
  "explain_source": "農業部〈濫墾濫伐，當心受罰〉：未經核定私自整地會破壞水土保持涵養功能，容易導致水土流失，https://www.moa.gov.tw/ws.php?id=13063 ；農業部《整體性治山防災計畫114至117年度（第五期）》：「山區表土沖蝕顯著，溪流含砂量大」（2026-11-20 查詢，取自搜尋摘要）",
  "beyond_curriculum": false,
  "concept": "SC4-water-pollute",
  "variant_group": "SC4-water-pollute",
  "level": 3,
  "type": "choice",
  "scene": "上游山坡地的樹木被大量砍光。下了一場大雨。",
  "stem": "下游的溪流最可能出現什麼變化？",
  "options": [
   "泥沙沖進溪裡，溪水變混濁",
   "溪水變得比以前更清澈",
   "溪裡的魚一下子變多了",
   "溪水的溫度變得更冰涼"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "opposite",
   "opposite",
   "irrelevant"
  ],
  "option_why": [
   null,
   "沒有樹木抓住泥土，溪水會變混濁。",
   "泥沙會破壞魚的家，魚不會變多。",
   "樹少了，溪邊少了樹蔭，溪水反而容易變熱。"
  ],
  "hints": [
   "第1層：樹根可以抓住泥土。",
   "第2層：樹被砍光，大雨會把什麼沖走？",
   "第3層：溪水裡多了這些東西，看起來會有什麼不同？"
  ],
  "explanation": "山坡地的樹被砍光，大雨會把泥沙沖進溪裡，讓溪水混濁，也影響溪裡的生物。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-306",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1023,
  "source_ref": "翰林 四上 自然 二、水域環境 2-4 珍惜水域環境（同主題原創，非課文題）",
  "curriculum_code": "自然:INf-Ⅱ-5",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.123–124 INf-Ⅱ-5 說明 5-2",
  "explain_source": "",
  "beyond_curriculum": false,
  "concept": "SC4-water-pollute",
  "variant_group": "SC4-water-pollute",
  "level": 3,
  "type": "choice",
  "scene": "有人在河川地挖走大量砂石。",
  "stem": "這樣做對河川最可能有什麼影響？",
  "options": [
   "讓河水的味道變得比較甜",
   "讓河裡的魚長得又大又快",
   "破壞河川生態，影響魚生存",
   "對河川的生物完全沒影響"
  ],
  "answer": 2,
  "option_tags": [
   "irrelevant",
   "opposite",
   "ok",
   "no-effect"
  ],
  "option_why": [
   "挖砂石和河水的味道無關。",
   "挖砂石會破壞魚的家，魚不會長得更大。",
   null,
   "人類活動會改變河川環境。"
  ],
  "hints": [
   "第1層：很多生物住在河底的砂石之間。",
   "第2層：砂石被挖走，牠們的家呢？",
   "第3層：人類活動會影響環境。"
  ],
  "explanation": "在河川地採砂石會破壞河川的生態，影響溪流植物、魚類和住在河底的生物。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-307",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1023,
  "source_ref": "翰林 四上 自然 二、水域環境 2-4 珍惜水域環境（同主題原創，非課文題）",
  "curriculum_code": "自然:INg-Ⅱ-3",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "INg-Ⅱ-3（p.20 跨科概念表）",
  "explain_source": "",
  "beyond_curriculum": false,
  "concept": "SC4-water-protect",
  "variant_group": "SC4-water-protect",
  "level": 1,
  "type": "choice",
  "scene": "阿咕和家人到溪邊野餐，吃完準備回家。",
  "stem": "哪一個做法可以保護水域環境？",
  "options": [
   "把垃圾丟進溪裡",
   "把垃圾帶走",
   "把剩下的飲料倒進溪裡",
   "把吃剩的食物埋在溪邊"
  ],
  "answer": 1,
  "option_tags": [
   "pollute",
   "ok",
   "pollute",
   "pollute"
  ],
  "option_why": [
   "垃圾丟進溪裡會汙染溪水。",
   null,
   "飲料倒進溪裡也會汙染溪水。",
   "食物埋在溪邊會腐爛，汙染環境。"
  ],
  "hints": [
   "第1層：垃圾留在溪邊會怎樣？",
   "第2層：怎樣讓溪邊和來的時候一樣乾淨？",
   "第3層：想一想：怎樣做，溪邊和溪水才不會多出不該有的東西？"
  ],
  "explanation": "把垃圾帶走，不讓它汙染溪水，是保護水域環境最簡單的做法。",
  "image_prompt": null,
  "uses": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-308",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1023,
  "source_ref": "翰林 四上 自然 二、水域環境 2-4 珍惜水域環境（同主題原創，非課文題）",
  "curriculum_code": "自然:INg-Ⅱ-3",
  "curriculum_code_also": [],
  "explain_status": "secondary",
  "explain_page": "",
  "explain_source": "環境部〈廢食用油請交由清潔隊回收再利用〉：請不要倒入水溝、馬桶及排水管，https://enews.moenv.gov.tw/Page/3B3C62C78849F32F/5f7936b7-2721-4680-a58d-da35cc2c5d96 ；環境部〈電池棄置污染大，回收就靠你我他〉：乾電池含重金屬，會汙染水源及土壤，https://enews.moenv.gov.tw/Page/894720A1EB490390/fdf7a0a1-e327-4df5-a878-27953b10f342 （2026-11-20 查詢，取自搜尋摘要）；清潔劑適量：查不到主管機關原文（推論）",
  "beyond_curriculum": false,
  "concept": "SC4-water-protect",
  "variant_group": "SC4-water-protect",
  "level": 2,
  "type": "multi",
  "scene": "老師請大家想一想，在家裡可以怎麼減少水汙染。",
  "stem": "下面哪些做法可以減少水汙染？（可以選不只一個）",
  "options": [
   "用過的油不倒進水槽",
   "把廢電池丟進水溝",
   "洗碗時只用適量清潔劑",
   "少用塑膠袋"
  ],
  "answer": [
   0,
   2,
   3
  ],
  "option_tags": [
   "ok",
   "pollute",
   "ok",
   "ok"
  ],
  "option_why": [
   null,
   "廢電池丟進水溝會汙染水，要拿去回收。",
   null,
   null
  ],
  "hints": [
   "第1層：想一想哪些東西會流進河裡。",
   "第2層：油、清潔劑、電池都可能汙染水。",
   "第3層：一個一個想：這樣做，會不會讓髒東西流進水裡？"
  ],
  "explanation": "廢油不倒水槽、清潔劑用適量、少用塑膠袋都能減少水汙染；廢電池要拿去回收，不能丟水溝。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-309",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1023,
  "source_ref": "翰林 四上 自然 二、水域環境 2-4 珍惜水域環境（同主題原創，非課文題）",
  "curriculum_code": "自然:INg-Ⅱ-1",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "INg-Ⅱ-1（p.20 跨科概念表）",
  "explain_source": "",
  "beyond_curriculum": false,
  "concept": "SC4-water-use",
  "variant_group": "SC4-water-protect",
  "level": 3,
  "type": "choice",
  "scene": "阿哲說：「地球上的水那麼多，怎麼用都用不完！」",
  "stem": "你同意阿哲的說法嗎？",
  "options": [
   "不同意，乾淨的水有限要珍惜",
   "同意，水多到永遠用不完",
   "同意，只要節省海水就好",
   "不同意，因為水都是工廠做的"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "unlimited",
   "wrong-target",
   "wrong-reason"
  ],
  "option_why": [
   null,
   "自然資源都是有限的，要珍惜使用。",
   "我們生活主要用的是淡水，不是海水。",
   "水是自然資源，不是工廠做的。"
  ],
  "hints": [
   "第1層：我們喝的、用的是什麼水？",
   "第2層：海水可以直接拿來喝嗎？",
   "第3層：先想「用不完」說得對不對，再看每個選項的理由說不說得通。"
  ],
  "explanation": "人類生活依賴自然資源，但自然資源都是有限的，乾淨的水也要珍惜使用。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-310",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1023,
  "source_ref": "翰林 四上 自然 二、水域環境 2-4 珍惜水域環境（同主題原創，非課文題）",
  "curriculum_code": "自然:INg-Ⅱ-2",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "INg-Ⅱ-2（p.20 跨科概念表）",
  "explain_source": "",
  "beyond_curriculum": false,
  "concept": "SC4-water-protect",
  "variant_group": "SC4-water-protect",
  "level": 2,
  "type": "choice",
  "scene": "阿咕想在家裡節約用水。",
  "stem": "下面哪一個是節約用水的做法？",
  "options": [
   "水龍頭漏水不去修",
   "洗澡時讓水一直流",
   "用水管沖洗走廊的灰塵",
   "刷牙時用杯子裝水"
  ],
  "answer": 3,
  "option_tags": [
   "waste",
   "waste",
   "waste",
   "ok"
  ],
  "option_why": [
   "漏水不修，水會一直浪費。",
   "水一直流會浪費很多水。",
   "用掃把掃比用水管沖省水。",
   null
  ],
  "hints": [
   "第1層：哪一個做法用的水最少？",
   "第2層：看看每個做法裡的水，最後流到哪裡去了？",
   "第3層：想一想每個做法：水是一直流掉，還是只用需要的量？"
  ],
  "explanation": "刷牙時用杯子裝水，不讓水龍頭一直開，就能節約用水。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-312",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1023,
  "source_ref": "翰林 四上 自然 二、水域環境 2-4 珍惜水域環境（同主題原創，非課文題）",
  "curriculum_code": "自然:INf-Ⅱ-7",
  "curriculum_code_also": [
   "自然:INf-Ⅱ-5"
  ],
  "explain_status": "verified",
  "explain_page": "p.123–124 INf-Ⅱ-5、INf-Ⅱ-7 說明",
  "explain_source": "",
  "beyond_curriculum": false,
  "concept": "SC4-water-pollute",
  "variant_group": "SC4-water-pollute",
  "level": 4,
  "type": "multi",
  "scene": "阿咕整理這個單元學到的事，寫了四句話。",
  "stem": "下面哪些說法正確？（可以選不只一個）",
  "options": [
   "只有工廠會汙染水，家庭不會",
   "人類的活動可能改變水域環境",
   "水域被破壞也不會影響人類",
   "水汙染會影響水中生物生長"
  ],
  "answer": [
   1,
   3
  ],
  "option_tags": [
   "only-factory",
   "ok",
   "no-effect",
   "ok"
  ],
  "option_why": [
   "家庭的廢水、垃圾也會汙染水。",
   null,
   "人類也依賴水域提供食物和用水。",
   null
  ],
  "hints": [
   "第1層：一句一句檢查。",
   "第2層：人類的食物和用水從哪裡來？",
   "第3層：家裡排出的水最後流到哪裡？"
  ],
  "explanation": "水汙染會影響水中生物，人類活動會改變水域環境；水域被破壞也會影響人類，家庭也可能造成汙染。",
  "image_prompt": null,
  "uses": [],
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-215",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1023,
  "source_ref": "翰林 四上 自然 二、水域環境 2-3 水生動物（同主題原創，非課文題）",
  "curriculum_code": "自然:INb-Ⅱ-7",
  "curriculum_code_also": [],
  "explain_status": "secondary",
  "explain_page": "",
  "explain_source": "國立海洋生物博物館 大水黽「棲息於靜水面或溪流緩流水面上」 https://www.nmmba.gov.tw/cp.aspx?n=175f59d3f37f17b5&s=8B45B0B9745282AD （查詢 2026-12-24）",
  "beyond_curriculum": false,
  "concept": "SC4-aq-move",
  "variant_group": "SC4-aq-move",
  "level": 1,
  "type": "choice",
  "scene": "阿咕在鯉魚潭邊的小水塘，看到一種腳細細長長的小蟲，停在水面上滑來滑去。",
  "stem": "這種小蟲叫做水黽。牠主要在哪裡活動？",
  "options": [
   "在水面上滑行",
   "在水底慢慢爬",
   "在泥土裡鑽洞",
   "在樹枝上跳來跳去"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "bottom",
   "soil",
   "tree"
  ],
  "option_why": [
   null,
   "在水底爬的是田螺這類動物。",
   "水黽不在泥土裡鑽洞。",
   "題目說牠停在水面上，不是在樹上。"
  ],
  "hints": [
   "第1層：再讀一次題目裡阿咕看到的樣子。",
   "第2層：牠的腳細細長長，停在哪裡？",
   "第3層：把四個選項和阿咕看到的樣子比一比。"
  ],
  "explanation": "水黽的腳細細長長，可以停在水面上，在水面滑行；水生動物有的在水面、有的在水中游、有的在水底爬。",
  "image_prompt": null,
  "uses": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": false,
  "reviewer": "",
  "reviewed_at": ""
 },
 {
  "id": "SC-4A-02-216",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1023,
  "source_ref": "翰林 四上 自然 二、水域環境 2-3 水生動物（同主題原創，非課文題）；查證：臺中市教育局水域生態課程教材「石田螺利用腹足爬行」「蟹…以腳爬行和游泳」，https://hps.tc.edu.tw/ee/2019/108plans/plan10/teacher/T03.pdf ；參山國家風景區「拉氏清溪蟹」生活在山澗河流的石頭下，https://www.trimt-nsa.gov.tw/zh-tw/ecology/23/ （2026-12-24 查詢）",
  "curriculum_code": "自然:INb-Ⅱ-7",
  "curriculum_code_also": [],
  "explain_status": "secondary",
  "explain_page": "",
  "explain_source": "",
  "beyond_curriculum": false,
  "concept": "SC4-aq-move",
  "variant_group": "SC4-aq-move",
  "level": 3,
  "type": "number",
  "scene": "掃叭隧道的水池旁有一疊動物卡（虛構數字）：水黽 2 張、小魚 3 張、田螺 4 張、溪蟹 1 張。",
  "stem": "要放進「水底爬」池的卡，一共有幾張？",
  "options": [],
  "answer": 5,
  "option_tags": null,
  "option_why": null,
  "unit_label": "張",
  "wrong_why": {
   "4": "溪蟹也在水底爬，要一起算。",
   "7": "小魚在水中游，不放「水底爬」池。"
  },
  "hints": [
   "第1層：先想每一種動物平常怎麼移動。",
   "第2層：有的停在水面，有的在水中游，有的在水底爬。",
   "第3層：找出在水底爬的動物，再把牠們的張數加起來。"
  ],
  "explanation": "田螺和溪蟹在水底爬行：4＋1＝5 張。水黽在水面上滑行，小魚在水中游。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": false,
  "reviewer": "",
  "reviewed_at": ""
 },
 {
  "id": "SO4-1032-001",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-2 人口變化與發展",
  "node": 1032,
  "source_ref": "翰林 四上 社會 3-2 人口變化與發展（同主題原創，非課文題）；查證：農業部農業知識入口網〈兩個孩子恰恰好〉「孩子生得多，下田幫忙耕種的人手才充足」，https://kmweb.moa.gov.tw/theme_data.php?theme=agri_story&id=27 （2026-12-24 查詢）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 1b-Ⅱ-1"
  ],
  "explain_status": "secondary",
  "beyond_curriculum": false,
  "concept": "SO4-family-size",
  "variant_group": "SO4-family",
  "level": 1,
  "type": "choice",
  "scene": "阿嬤說：「我小時候家裡有七個兄弟姊妹，大家都要幫忙下田。」",
  "stem": "早期的家庭為什麼常常生很多孩子？",
  "options": [
   "務農需要很多人手",
   "政府規定一定要多生",
   "那時候沒有學校",
   "房子都蓋得很大"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "policy-confuse",
   "irrelevant",
   "irrelevant"
  ],
  "option_why": [
   "",
   "政府後來推行的家庭計畫，反而希望少生。",
   "有沒有學校不是多生孩子的原因。",
   "房子大小不是多生孩子的原因。"
  ],
  "hints": [
   "第1層：阿嬤說大家都要做什麼？",
   "第2層：以前很多人以務農為生。",
   "第3層：想一想：那時候機器很少，插秧、收割要怎麼做才來得及？"
  ],
  "explanation": "早期臺灣以務農為主，農忙時需要很多人手，加上「多子多孫多福氣」的觀念，家庭孩子比較多。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1032-002",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-2 人口變化與發展",
  "node": 1032,
  "source_ref": "翰林 四上 社會 3-2 人口變化與發展（同主題原創，非課文題）；查證：行政院珍貴史料展示「60年提出『兩個孩子恰恰好，男孩女孩一樣好』」，https://history.ey.gov.tw/greats/%E8%A1%8C%E6%94%BF%E9%99%A2%E9%A0%92%E8%A8%82%E3%80%8C%E8%87%BA%E7%81%A3%E5%9C%B0%E5%8D%80%E5%AE%B6%E5%BA%AD%E8%A8%88%E7%95%AB%E5%AF%A6%E6%96%BD%E8%BE%A6%E6%B3%95%E3%80%8D%EF%BC%8C%E4%B8%A6%E6%96%BC/ ；國家文化記憶庫〈家庭計畫口號海報〉，https://tcmb.culture.tw/zh-tw/detail?indexCode=Culture_Object&id=556315 （2026-11-20 查詢）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 1b-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-family-size",
  "variant_group": "SO4-family",
  "level": 2,
  "type": "choice",
  "scene": "老師說：「人口增加太快時，政府推行了一項計畫，提倡『兩個孩子恰恰好』。」",
  "stem": "這項計畫叫做什麼？",
  "options": [
   "長期照顧計畫",
   "家庭計畫",
   "樂齡學習計畫",
   "托育補助計畫"
  ],
  "answer": 1,
  "option_tags": [
   "aging-confuse",
   "ok",
   "aging-confuse",
   "lowbirth-confuse"
  ],
  "option_why": [
   "長期照顧是照顧老人和需要照顧的人。",
   "",
   "樂齡學習是讓長者繼續學習。",
   "托育補助是現在鼓勵生育的做法。"
  ],
  "hints": [
   "第1層：這項計畫和每個家庭生幾個孩子有關。",
   "第2層：當時希望家庭少生一點。",
   "第3層：把四個計畫的名字一個一個看，想想哪一個是在說「每家生幾個孩子」。"
  ],
  "explanation": "過去人口增加快速，政府推行家庭計畫，提倡「兩個孩子恰恰好」，家庭子女數逐漸減少。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1032-003",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-2 人口變化與發展",
  "node": 1032,
  "source_ref": "翰林 四上 社會 3-2 人口變化與發展（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 1b-Ⅱ-1"
  ],
  "explain_status": "secondary",
  "beyond_curriculum": false,
  "concept": "SO4-family-size",
  "variant_group": "SO4-family",
  "level": 3,
  "type": "order",
  "scene": "阿哲整理了臺灣家庭人口變化的三件事。",
  "stem": "把這三件事依照發生的先後排好。",
  "options": [
   "政府推行家庭計畫，提倡少生",
   "早期務農，觀念是多子多孫多福氣",
   "出生的孩子太少，政府發補助鼓勵生育"
  ],
  "answer": [
   1,
   0,
   2
  ],
  "option_tags": null,
  "option_why": null,
  "hints": [
   "第1層：先想最早的時候，大家靠什麼生活？",
   "第2層：人口增加太快時，政府希望大家怎麼做？",
   "第3層：排好後從頭念一次，檢查前一件事是不是造成後一件事的原因。"
  ],
  "explanation": "順序是：早期務農、多子多孫多福氣→人口增加快，推行家庭計畫→出生人數太少，政府鼓勵生育。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1032-004",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-2 人口變化與發展",
  "node": 1032,
  "source_ref": "翰林 四上 社會 3-2 人口變化與發展（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 1b-Ⅱ-1"
  ],
  "explain_status": "secondary",
  "beyond_curriculum": false,
  "concept": "SO4-lowbirth-cause",
  "variant_group": "SO4-lowbirth",
  "level": 1,
  "type": "choice",
  "scene": "新聞說：「生育的孩子愈來愈少，幼年人口的比例也逐漸減少。」",
  "stem": "這種現象叫做什麼？",
  "options": [
   "高齡化",
   "少子化",
   "都市化",
   "家庭計畫"
  ],
  "answer": 1,
  "option_tags": [
   "aging-confuse",
   "ok",
   "irrelevant",
   "policy-confuse"
  ],
  "option_why": [
   "高齡化是老年人口比例變高。",
   "",
   "都市化是人口往都市集中。",
   "家庭計畫是過去的政策，不是現象。"
  ],
  "hints": [
   "第1層：新聞說的是孩子變多還是變少？",
   "第2層：說的是孩子，不是老人。",
   "第3層：把四個詞的意思想一想：哪一個說老人，哪一個說城市，哪一個說孩子？"
  ],
  "explanation": "少子化是指生育率降低，造成幼年人口比例逐漸減少的現象。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1032-005",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-2 人口變化與發展",
  "node": 1032,
  "source_ref": "翰林 四上 社會 3-2 人口變化與發展（同主題原創，非課文題）；查證：行政院核定《我國少子女化對策計畫（107年－114年）》低生育率原因：晚婚及不婚、實際養育成本高、婦女難兼顧家庭與就業，https://www.sw.ntpc.gov.tw/userfiles/1102400/files/%E9%99%84%E4%BB%B62-%E6%88%91%E5%9C%8B%E5%B0%91%E5%AD%90%E5%A5%B3%E5%8C%96%E5%B0%8D%E7%AD%96%E8%A8%88%E7%95%AB107-114%E5%B9%B4%E6%A0%B8%E5%AE%9A%E6%9C%AC.pdf （2026-12-24 查詢）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 1b-Ⅱ-1"
  ],
  "explain_status": "secondary",
  "beyond_curriculum": false,
  "concept": "SO4-lowbirth-cause",
  "variant_group": "SO4-lowbirth",
  "level": 2,
  "type": "multi",
  "scene": "阿咕要在報告裡寫「現代家庭孩子比較少的原因」。",
  "stem": "下面哪些是可能的原因？（可以選不只一個）",
  "options": [
   "養育孩子的費用提高",
   "政府規定只能生一個",
   "工作和照顧孩子很難兼顧",
   "愈來愈多人晚結婚或不結婚"
  ],
  "answer": [
   0,
   2,
   3
  ],
  "option_tags": [
   "ok",
   "false-policy",
   "ok",
   "ok"
  ],
  "option_why": [
   "",
   "臺灣沒有這種規定，現在政府反而鼓勵生育。",
   "",
   ""
  ],
  "hints": [
   "第1層：想一想：現在養大一個孩子，和以前有什麼不一樣？",
   "第2層：想一想爸爸媽媽每天的生活，都在忙些什麼？",
   "第3層：一個一個想：這是現在的臺灣真的會有的事嗎？"
  ],
  "explanation": "養育費用提高、工作和照顧孩子很難兼顧、晚結婚或不結婚的人變多，都讓出生的孩子變少；臺灣沒有只能生一個的規定。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1032-006",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-2 人口變化與發展",
  "node": 1032,
  "source_ref": "翰林 四上 社會 3-2 人口變化與發展（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 2a-Ⅱ-1"
  ],
  "explain_status": "secondary",
  "beyond_curriculum": false,
  "concept": "SO4-lowbirth-effect",
  "variant_group": "SO4-lowbirth",
  "level": 2,
  "type": "choice",
  "scene": "山邊的一所小學，全校只剩下十幾位學生。",
  "stem": "這種情形最可能是少子化帶來的哪一種影響？",
  "options": [
   "老師太少，學生沒人教",
   "教室不夠，要多蓋新教室",
   "學生太少，學校可能要併校",
   "學生太多，操場擠不下"
  ],
  "answer": 2,
  "option_tags": [
   "opposite",
   "opposite",
   "ok",
   "opposite"
  ],
  "option_why": [
   "學生少，不是老師太少的問題。",
   "學生變少，教室反而用不完。",
   "",
   "學生是變少，不是變多。"
  ],
  "hints": [
   "第1層：少子化讓什麼變少？",
   "第2層：學生變少了，學校會怎樣？",
   "第3層：一個一個看選項，先刪掉和「學生變少」相反的說法。"
  ],
  "explanation": "少子化讓學生人數減少，學生太少的學校可能面臨併校或廢校。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1032-007",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-2 人口變化與發展",
  "node": 1032,
  "source_ref": "翰林 四上 社會 3-2 人口變化與發展（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 2a-Ⅱ-1"
  ],
  "explain_status": "secondary",
  "beyond_curriculum": false,
  "concept": "SO4-lowbirth-effect",
  "variant_group": "SO4-lowbirth",
  "level": 3,
  "type": "choice",
  "scene": "阿哲想：「現在出生的孩子很少，等我們長大以後，社會可能會有什麼改變？」",
  "stem": "下面哪一個是少子化長期下來可能的影響？",
  "options": [
   "每家孩子愈來愈多",
   "老年人口變少",
   "學校學生愈來愈多",
   "能工作的年輕人變少"
  ],
  "answer": 3,
  "option_tags": [
   "opposite",
   "opposite",
   "opposite",
   "ok"
  ],
  "option_why": [
   "少子化就是孩子變少。",
   "少子化會讓老年人口的比例變高。",
   "出生的孩子少，學生也會變少。",
   ""
  ],
  "hints": [
   "第1層：現在出生的孩子，以後會長成什麼人？",
   "第2層：少子化是孩子變少，不是老人變少。",
   "第3層：一個一個看選項，先刪掉和「孩子變少」相反的說法。"
  ],
  "explanation": "出生人數減少，以後能工作的勞動人口也會減少，會影響地方的發展。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1032-008",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-2 人口變化與發展",
  "node": 1032,
  "source_ref": "翰林 四上 社會 3-2 人口變化與發展（同主題原創，非課文題）；查證：行政院「0-6歲國家一起養2.0」，https://www.ey.gov.tw/Page/5A8A0CB5B41DA11E/1edab400-96b1-479d-919d-8ee14340fd26 ；勞動部育嬰（育兒）留職停薪相關新聞稿，https://www.mol.gov.tw/1607/1632/1633/90804/post （2026-11-20 查詢）",
  "curriculum_code": [
   "社會 2a-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-lowbirth-policy",
  "variant_group": "SO4-policy",
  "level": 2,
  "type": "choice",
  "scene": "阿哲的阿姨生了小寶寶以後，向公司請了一段時間的假，在家照顧小寶寶。",
  "stem": "政府讓爸爸媽媽可以請假在家照顧小寶寶，主要是為了什麼？",
  "options": [
   "讓學生可以多放幾天假",
   "讓父母能安心養育孩子",
   "讓公司可以少請員工",
   "讓颱風天大家不出門"
  ],
  "answer": 1,
  "option_tags": [
   "school-holiday",
   "ok",
   "irrelevant",
   "irrelevant"
  ],
  "option_why": [
   "這是給爸爸媽媽的假，不是學生的假。",
   "",
   "這個做法是為了照顧孩子，不是為了公司。",
   "這和颱風假無關。"
  ],
  "hints": [
   "第1層：阿姨請假是為了做什麼？",
   "第2層：照顧小寶寶需要很多時間。",
   "第3層：一個一個看選項：請假的人是誰？照顧的是誰？"
  ],
  "explanation": "政府讓父母可以請假在家照顧孩子，減輕養育的負擔，讓父母能安心養育孩子，是鼓勵生育的做法之一。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1032-009",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-2 人口變化與發展",
  "node": 1032,
  "source_ref": "翰林 四上 社會 3-2 人口變化與發展（同主題原創，非課文題）；查證：行政院「0-6歲國家一起養2.0」（托育補助、公共托嬰中心、育嬰留停），https://www.ey.gov.tw/Page/5A8A0CB5B41DA11E/1edab400-96b1-479d-919d-8ee14340fd26 ；國家文化記憶庫〈家庭計畫口號海報〉，https://tcmb.culture.tw/zh-tw/detail?indexCode=Culture_Object&id=556315 （2026-11-20 查詢）",
  "curriculum_code": [
   "社會 2a-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-lowbirth-policy",
  "variant_group": "SO4-policy",
  "level": 3,
  "type": "multi",
  "scene": "政府想讓年輕的爸爸媽媽願意生孩子，也能安心養育。",
  "stem": "下面哪些是鼓勵生育的做法？（可以選不只一個）",
  "options": [
   "提倡兩個孩子恰恰好",
   "設置托嬰中心",
   "發放托育補助",
   "讓父母請假照顧孩子"
  ],
  "answer": [
   1,
   2,
   3
  ],
  "option_tags": [
   "old-policy",
   "ok",
   "ok",
   "ok"
  ],
  "option_why": [
   "這是過去家庭計畫的口號，是希望少生。",
   "",
   "",
   ""
  ],
  "hints": [
   "第1層：鼓勵生育就是要減輕父母的負擔。",
   "第2層：想一想：照顧一個小寶寶，爸爸媽媽會遇到哪些困難？",
   "第3層：一個一個想：這個做法是讓父母更容易養孩子，還是希望大家少生？"
  ],
  "explanation": "托育補助、托嬰中心、讓父母請假照顧孩子，都能減輕父母負擔、鼓勵生育；「兩個孩子恰恰好」是過去家庭計畫的口號。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1032-010",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-2 人口變化與發展",
  "node": 1032,
  "source_ref": "翰林 四上 社會 3-2 人口變化與發展（同主題原創，非課文題）；查證：內政部統計通報 108 年第 37 週「隨著醫療水準提升、食品安全重視、生活品質提高及運動風氣盛行」，https://ws.moi.gov.tw/001/Upload/OldFile/news_file/108%E5%B9%B4%E7%AC%AC37%E9%80%B1%E5%85%A7%E6%94%BF%E7%B5%B1%E8%A8%88%E9%80%9A%E5%A0%B1_%E7%94%9F%E5%91%BD%E8%A1%A8.pdf （2026-12-24 查詢）",
  "curriculum_code": [
   "社會 1b-Ⅱ-1",
   "社會 1a-Ⅱ-3"
  ],
  "explain_status": "secondary",
  "beyond_curriculum": false,
  "concept": "SO4-aging-cause",
  "variant_group": "SO4-aging",
  "level": 1,
  "type": "choice",
  "scene": "阿咕的曾祖母今年九十歲了，身體還很健康。",
  "stem": "現代人的平均壽命比以前長，主要原因是什麼？",
  "options": [
   "現在出生的孩子變多",
   "大家都搬到大都市居住",
   "醫療進步、生活品質提高",
   "大家都不用每天上班"
  ],
  "answer": 2,
  "option_tags": [
   "opposite",
   "irrelevant",
   "ok",
   "irrelevant"
  ],
  "option_why": [
   "現在出生的孩子是變少，而且和壽命無關。",
   "住在哪裡不是壽命變長的主要原因。",
   "",
   "上不上班不是壽命變長的原因。"
  ],
  "hints": [
   "第1層：生病時去哪裡看病？",
   "第2層：想一想現在看病的方式，和很久以前有什麼不同。",
   "第3層：一個一個看選項，哪一個真的會讓人活得更久？"
  ],
  "explanation": "醫療進步、食品安全受到重視、生活品質提高，運動的風氣也變盛，所以平均壽命延長。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1032-011",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-2 人口變化與發展",
  "node": 1032,
  "source_ref": "翰林 四上 社會 3-2 人口變化與發展（同主題原創，非課文題）；查證：內政部統計通報 108 年第 37 週（醫療水準提升，平均壽命長期上升），https://ws.moi.gov.tw/001/Upload/OldFile/news_file/108%E5%B9%B4%E7%AC%AC37%E9%80%B1%E5%85%A7%E6%94%BF%E7%B5%B1%E8%A8%88%E9%80%9A%E5%A0%B1_%E7%94%9F%E5%91%BD%E8%A1%A8.pdf （2026-12-24 查詢）",
  "curriculum_code": [
   "社會 1b-Ⅱ-1",
   "社會 1a-Ⅱ-3"
  ],
  "explain_status": "secondary",
  "beyond_curriculum": false,
  "concept": "SO4-aging-cause",
  "variant_group": "SO4-aging",
  "level": 3,
  "type": "multi",
  "scene": "老師問：「為什麼老年人口占全部人口的比例愈來愈高？」",
  "stem": "下面哪些是原因？（可以選不只一個）",
  "options": [
   "平均壽命延長",
   "老人都搬到國外",
   "出生的孩子變少",
   "醫療技術進步"
  ],
  "answer": [
   0,
   2,
   3
  ],
  "option_tags": [
   "ok",
   "false-reason",
   "ok",
   "ok"
  ],
  "option_why": [
   "",
   "老人搬到國外會讓老人變少，不是變多。",
   "",
   ""
  ],
  "hints": [
   "第1層：比例是看老人占全部人口的多少。",
   "第2層：老人變多，或是別的年紀的人變少，比例都會變高。",
   "第3層：一個一個想：這件事會讓老人變多，還是讓年輕的人變少？"
  ],
  "explanation": "醫療進步讓平均壽命延長，加上少子化讓孩子變少，老年人口占的比例就愈來愈高。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1032-012",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-2 人口變化與發展",
  "node": 1032,
  "source_ref": "翰林 四上 社會 3-2 人口變化與發展（同主題原創，非課文題）；查證：國家發展委員會〈高齡化〉「於2018年超過14%成為高齡社會」，https://www.ndc.gov.tw/Content_List.aspx?n=2688C8F5935982DC ；內政部〈民國114年12月戶口統計資料分析〉65歲以上占20.06%，https://www.moi.gov.tw/News_Content.aspx?n=2&s=335870 （2026-11-20 查詢）",
  "curriculum_code": [
   "社會 1a-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-aging-def",
  "variant_group": "SO4-aging",
  "level": 2,
  "type": "number",
  "scene": "每 100 人裡，有 14 人以上是 65 歲以上的長者，就叫做「高齡社會」。臺灣在 2018 年成為高齡社會。某村有 200 人。（某村人數是虛構數字）",
  "stem": "這個村至少要有幾位 65 歲以上的長者，才算是高齡社會？",
  "options": [],
  "answer": 28,
  "option_tags": null,
  "option_why": null,
  "unit_label": "位",
  "wrong_why": {
   "14": "14 人是每 100 人裡的人數，這個村有 200 人。",
   "214": "不是把 200 和 14 加起來，要想 200 裡面有幾個 100。"
  },
  "hints": [
   "第1層：先看清楚：14 人是「每幾個人」裡面的人數？",
   "第2層：200 人裡面有幾個 100 人？",
   "第3層：每一個 100 人裡都要有 14 位長者，合起來一共要幾位？"
  ],
  "explanation": "200 人裡有 2 個 100 人，14×2＝28，至少要 28 位。每 100 人裡有 14 人，也可以寫成 14%。臺灣到 2025 年底已經超過 20%，成為超高齡社會。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1032-013",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-2 人口變化與發展",
  "node": 1032,
  "source_ref": "翰林 四上 社會 3-2 人口變化與發展（同主題原創，非課文題）；查證：立法院議題研析，依世界衛生組織定義：7% 高齡化、14% 高齡、20% 超高齡，https://www.ly.gov.tw/Pages/Detail.aspx?nodeid=6590&pid=170884 （2026-12-24 查詢）",
  "curriculum_code": [
   "社會 1a-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-aging-def",
  "variant_group": "SO4-chart",
  "level": 3,
  "type": "choice",
  "scene": "高齡社會的標準是：每 100 人裡，有 14 人以上是 65 歲以上的長者（14%）。某鎮 65 歲以上人口的比例（虛構數字）：甲年 9%、乙年 12%、丙年 15%。",
  "stem": "照高齡社會的標準，這個鎮在哪一年已經達到高齡社會？",
  "options": [
   "甲年",
   "乙年",
   "丙年",
   "三年都還沒有"
  ],
  "answer": 2,
  "option_tags": [
   "below",
   "below",
   "ok",
   "misread"
  ],
  "option_why": [
   "9% 還沒到 14%。",
   "12% 還沒到 14%。",
   "",
   "丙年 15% 已經超過 14%。"
  ],
  "hints": [
   "第1層：先找一找題目裡說的標準是多少。",
   "第2層：9%、12%、15%，就是每 100 人裡有 9 人、12 人、15 人。",
   "第3層：把每一年的數字和標準比一比，要達到標準才算。"
  ],
  "explanation": "高齡社會的標準是 65 歲以上人口占 14% 以上，只有丙年的 15% 超過 14%。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1032-014",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-2 人口變化與發展",
  "node": 1032,
  "source_ref": "翰林 四上 社會 3-2 人口變化與發展（同主題原創，非課文題）；查證：國家發展委員會〈高齡化〉，因應超高齡社會對策方案五大重點「增健康、有照顧」等，https://www.ndc.gov.tw/Content_List.aspx?n=2688C8F5935982DC （2026-11-20 查詢）",
  "curriculum_code": [
   "社會 2a-Ⅱ-1",
   "社會 Aa-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-aging-issue",
  "variant_group": "SO4-care",
  "level": 2,
  "type": "choice",
  "scene": "社區裡有一位爺爺一個人住，子女都在外地工作。",
  "stem": "在高齡社會裡，這位爺爺最需要大家關心的是什麼？",
  "options": [
   "家門口要漆什麼顏色",
   "每天看哪一臺電視節目",
   "最喜歡吃哪一種水果",
   "生活和生病時有人照顧"
  ],
  "answer": 3,
  "option_tags": [
   "irrelevant",
   "irrelevant",
   "irrelevant",
   "ok"
  ],
  "option_why": [
   "門口的顏色和照顧無關。",
   "看什麼電視不是最需要關心的事。",
   "喜歡的水果不是最需要關心的事。",
   ""
  ],
  "hints": [
   "第1層：一個人住，遇到困難時誰能幫忙？",
   "第2層：老年人的體力不像年輕時那麼好。",
   "第3層：一個一個看選項，哪一個和「一個人住、年紀大」最有關係？"
  ],
  "explanation": "獨居老人的生活起居、生病時的照護，是高齡社會要重視的課題。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1032-015",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-2 人口變化與發展",
  "node": 1032,
  "source_ref": "翰林 四上 社會 3-2 人口變化與發展（同主題原創，非課文題）；查證：國家發展委員會〈高齡化〉，因應超高齡社會對策方案五大重點「增健康、有照顧」「無障礙、增自立」，https://www.ndc.gov.tw/Content_List.aspx?n=2688C8F5935982DC （2026-11-20 查詢）",
  "curriculum_code": [
   "社會 2a-Ⅱ-1",
   "社會 Aa-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-aging-issue",
  "variant_group": "SO4-care",
  "level": 3,
  "type": "multi",
  "scene": "老師請大家想一想：老年人變多了，社會上會需要什麼？",
  "stem": "下面哪些是高齡社會會增加的需求？（可以選不只一個）",
  "options": [
   "嬰兒用品",
   "陪伴獨居老人",
   "醫療照護",
   "無障礙的設施"
  ],
  "answer": [
   1,
   2,
   3
  ],
  "option_tags": [
   "lowbirth-confuse",
   "ok",
   "ok",
   "ok"
  ],
  "option_why": [
   "嬰兒用品是給小寶寶的，少子化讓需求變少。",
   "",
   "",
   ""
  ],
  "hints": [
   "第1層：老年人的身體需要什麼？",
   "第2層：想一想：年紀大了，哪些平常的事會變得比較困難？",
   "第3層：一個一個選項問自己：這是老年人會用到的，還是別的年紀的人用到的？"
  ],
  "explanation": "老年人口增加，醫療照護、陪伴獨居老人、無障礙設施的需求都會增加。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1032-016",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-2 人口變化與發展",
  "node": 1032,
  "source_ref": "翰林 四上 社會 3-2 人口變化與發展（同主題原創，非課文題）；查證：教育部〈樂齡學習綻放多彩55+人生〉，https://depart.moe.edu.tw/ed2400/News_Content.aspx?n=15388506A60ACB81&sms=87137EA6056ADFD1&s=362CE0F41ED7A214 ；教育部樂齡學習網，https://moe.senioredu.moe.gov.tw/ （2026-11-20 查詢）",
  "curriculum_code": [
   "社會 2a-Ⅱ-2",
   "社會 Aa-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-aging-care",
  "variant_group": "SO4-care",
  "level": 1,
  "type": "choice",
  "scene": "阿咕的奶奶退休後，每週到社區的一個地方上課，學唱歌、學用手機。",
  "stem": "這種讓長者上課、交朋友的地方，教育部的名稱叫做什麼？",
  "options": [
   "社區幼兒園",
   "樂齡學習中心",
   "托嬰中心",
   "課後安親班"
  ],
  "answer": 1,
  "option_tags": [
   "child-place",
   "ok",
   "child-place",
   "student-place"
  ],
  "option_why": [
   "幼兒園是小朋友上學的地方。",
   "",
   "托嬰中心是照顧小寶寶的地方。",
   "安親班是學生下課後去的地方。"
  ],
  "hints": [
   "第1層：這是給長者上課的地方。",
   "第2層：教育部在各鄉鎮市區設立，學員以 55 歲以上為主。",
   "第3層：四個地方各是給誰去的？找出給長者上課的那一個。"
  ],
  "explanation": "教育部在全國各鄉鎮市區設立樂齡學習中心，讓長者就近學習新知、交朋友，實踐「活到老、學到老」。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1032-017",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-2 人口變化與發展",
  "node": 1032,
  "source_ref": "翰林 四上 社會 3-2 人口變化與發展（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 2a-Ⅱ-2",
   "社會 Aa-Ⅱ-2"
  ],
  "explain_status": "secondary",
  "beyond_curriculum": false,
  "concept": "SO4-aging-care",
  "variant_group": "SO4-care",
  "level": 2,
  "type": "choice",
  "scene": "退休的王伯伯身體很好，又回到職場，到一家店裡上班。",
  "stem": "王伯伯的例子告訴我們什麼？",
  "options": [
   "退休以後就不能再工作",
   "長者都不想學新東西",
   "長者也能再工作，發揮專長",
   "只有年輕人可以上班"
  ],
  "answer": 2,
  "option_tags": [
   "misread",
   "bias",
   "ok",
   "bias"
  ],
  "option_why": [
   "王伯伯退休後又去上班了。",
   "題目沒有這樣說，很多長者喜歡學新東西。",
   "",
   "王伯伯不是年輕人，也能上班。"
  ],
  "hints": [
   "第1層：王伯伯退休以後，又做了什麼事？",
   "第2層：店裡為什麼願意請王伯伯來上班？",
   "第3層：一個一個看選項，哪一個和王伯伯的例子合得起來？"
  ],
  "explanation": "王伯伯退休後又回到職場。長者身體健康、自己也願意時，可以再工作、當志工或去上課，繼續發揮專長。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": false,
  "reviewer": "",
  "reviewed_at": ""
 },
 {
  "id": "SO4-1032-018",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-2 人口變化與發展",
  "node": 1032,
  "source_ref": "翰林 四上 社會 3-2 人口變化與發展（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 2a-Ⅱ-2",
   "社會 Aa-Ⅱ-2"
  ],
  "explain_status": "secondary",
  "beyond_curriculum": false,
  "concept": "SO4-aging-care",
  "variant_group": "SO4-care",
  "level": 2,
  "type": "choice",
  "scene": "阿哲想在生活中關懷家裡的長輩。",
  "stem": "下面哪一個做法最適合？",
  "options": [
   "長輩說話時一直滑手機",
   "覺得爺爺動作慢就催他",
   "嫌奶奶說話重複就不理她",
   "常常陪爺爺奶奶聊天"
  ],
  "answer": 3,
  "option_tags": [
   "ignore",
   "impatient",
   "ignore",
   "ok"
  ],
  "option_why": [
   "長輩說話時要專心聽。",
   "長輩動作慢要耐心等，不要催。",
   "要有耐心聽長輩說話。",
   ""
  ],
  "hints": [
   "第1層：關懷就是讓長輩覺得被重視。",
   "第2層：要有耐心。",
   "第3層：一個一個看選項：長輩感受到的是被重視，還是被催、被冷落？"
  ],
  "explanation": "常常陪長輩聊天、耐心聽他們說話，就是關懷長輩的好方法。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1032-019",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-2 人口變化與發展",
  "node": 1032,
  "source_ref": "翰林 四上 社會 3-2 人口變化與發展（同主題原創，非課文題）；查證：社會領綱 Aa-Ⅱ-2「不同群體（可包括年齡……）應受到理解、尊重與保護，並避免偏見」；教育部樂齡學習網 https://moe.senioredu.moe.gov.tw/ ；勞動部《中高齡者及高齡者就業促進法》https://laws.mol.gov.tw/FLAW/FLAWDAT0201.aspx?id=FL092435 （2026-11-20 查詢）",
  "curriculum_code": [
   "社會 2a-Ⅱ-2",
   "社會 Aa-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-aging-care",
  "variant_group": "SO4-family",
  "level": 3,
  "type": "choice",
  "scene": "阿哲說：「老人家年紀大了，什麼都不會，只能被照顧。」",
  "stem": "你覺得阿哲的說法怎麼樣？",
  "options": [
   "不對，很多長者還能學習、工作",
   "對，老人家什麼都做不了了",
   "對，老人家不需要學新東西",
   "不對，老人家都不需要照顧"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "bias",
   "bias",
   "overcorrect"
  ],
  "option_why": [
   "",
   "這是對長者的偏見，很多長者很能幹。",
   "活到老學到老，長者也能學新事物。",
   "有些長者還是需要協助與照顧。"
  ],
  "hints": [
   "第1層：想一想你認識的長輩，他們每天會做哪些事？",
   "第2層：不同年齡的人都應該被理解和尊重。",
   "第3層：先判斷阿哲說得對不對，再看每個選項的理由說不說得通。"
  ],
  "explanation": "很多長者還能工作、學習或當志工；我們要理解、尊重不同年齡的人，避免偏見，也在需要時給予協助。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1032-020",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-2 人口變化與發展",
  "node": 1032,
  "source_ref": "翰林 四上 社會 3-2 人口變化與發展（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 3b-Ⅱ-2",
   "社會 1a-Ⅱ-3"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-pop-chart",
  "variant_group": "SO4-chart",
  "level": 3,
  "type": "number",
  "scene": "某鎮新生兒人數（虛構數字）：甲年 300 人、乙年 220 人、丙年 150 人。",
  "stem": "丙年比甲年少了幾人？",
  "options": [],
  "answer": 150,
  "option_tags": null,
  "option_why": null,
  "unit_label": "人",
  "wrong_why": {
   "70": "70 是丙年和乙年的差，題目問的是甲年。",
   "450": "問「少了幾人」要用減法：300－150。"
  },
  "hints": [
   "第1層：題目比的是甲年和丙年。",
   "第2層：要算差多少，用減法。",
   "第3層：用甲年的人數去減丙年的人數，自己算算看。"
  ],
  "explanation": "300－150＝150，丙年比甲年少了 150 人。新生兒逐年減少，就是少子化的現象。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1032-021",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-2 人口變化與發展",
  "node": 1032,
  "source_ref": "翰林 四上 社會 3-2 人口變化與發展（同主題原創，非課文題）；查證：內政部〈民國114年12月戶口統計資料分析〉年齡分組「0至14歲」「15至64歲」「65歲以上」，https://www.moi.gov.tw/News_Content.aspx?n=2&s=335870 （2026-11-20 查詢）",
  "curriculum_code": [
   "社會 3b-Ⅱ-2",
   "社會 1a-Ⅱ-3"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-pop-chart",
  "variant_group": "SO4-chart",
  "level": 3,
  "type": "choice",
  "scene": "某鎮人口資料（虛構數字）：0 到 14 歲的人口一年比一年少，65 歲以上的人口一年比一年多。",
  "stem": "這個鎮最可能正在發生什麼現象？",
  "options": [
   "只有孩子變多",
   "孩子和老人都變多",
   "孩子和老人都變少",
   "少子化和高齡化"
  ],
  "answer": 3,
  "option_tags": [
   "opposite",
   "misread",
   "misread",
   "ok"
  ],
  "option_why": [
   "孩子是一年比一年少。",
   "0 到 14 歲的人口是變少，不是變多。",
   "65 歲以上的人口是變多，不是變少。",
   ""
  ],
  "hints": [
   "第1層：0 到 14 歲是孩子，65 歲以上是老人。",
   "第2層：孩子變少叫什麼？",
   "第3層：老人變多叫什麼？"
  ],
  "explanation": "0 到 14 歲人口減少是少子化，65 歲以上人口增加是高齡化，這個鎮兩種現象同時發生。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1032-022",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-2 人口變化與發展",
  "node": 1032,
  "source_ref": "翰林 四上 社會 3-2 人口變化與發展（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 2a-Ⅱ-1"
  ],
  "explain_status": "secondary",
  "beyond_curriculum": false,
  "concept": "SO4-lowbirth-effect",
  "variant_group": "SO4-policy",
  "level": 4,
  "type": "choice",
  "scene": "一個漁村的年輕人大多到外地工作，留在村裡的多半是老人。（虛構情境）",
  "stem": "這個漁村最可能遇到什麼問題？",
  "options": [
   "人力不足，照顧老人需求增加",
   "學校學生太多，教室不夠",
   "年輕人太多，找不到工作",
   "新生兒太多，托嬰中心不夠"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "opposite",
   "opposite",
   "opposite"
  ],
  "option_why": [
   "",
   "年輕人離開，孩子也少，學生不會太多。",
   "年輕人是離開，不是太多。",
   "年輕人少，新生兒也會少。"
  ],
  "hints": [
   "第1層：留在村裡的大多是什麼人？",
   "第2層：年輕人離開了，工作誰來做？",
   "第3層：老人多了，需要什麼？"
  ],
  "explanation": "年輕人外移、老人留在村裡，會造成工作人力不足、老人照顧需求增加，也會讓人口繼續減少。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1032-023",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-2 人口變化與發展",
  "node": 1032,
  "source_ref": "翰林 四上 社會 3-2 人口變化與發展（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 Ca-Ⅱ-2"
  ],
  "explain_status": "secondary",
  "beyond_curriculum": false,
  "concept": "SO4-migration",
  "variant_group": "SO4-family",
  "level": 2,
  "type": "choice",
  "scene": "鳳林菸樓的伯伯說：「我爸爸小時候，全家從西部搬來花蓮種田。」",
  "stem": "以前的人從一個地方搬到另一個地方住，最常見的原因是什麼？",
  "options": [
   "到新的地方找工作、找土地生活",
   "原來住的地方太乾淨了",
   "想要每天換一間學校",
   "因為搬家不用花錢"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "nonsense",
   "nonsense",
   "wrong-fact"
  ],
  "option_why": [
   "",
   "地方乾淨不是搬家的原因。",
   "搬家不是為了每天換學校。",
   "搬家要花錢，也很辛苦。"
  ],
  "hints": [
   "第1層：伯伯的家人搬來花蓮以後做什麼？",
   "第2層：人們搬家，常常是為了讓生活過得更好。",
   "第3層：一個一個看選項，哪一個真的會讓一家人願意搬那麼遠？"
  ],
  "explanation": "人們常常為了找工作、找土地，或讓生活更好而搬家；人搬進來、搬出去，也會讓一個地方的人口改變。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": false,
  "reviewer": "",
  "reviewed_at": ""
 },
 {
  "id": "SO4-1032-024",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-2 人口變化與發展",
  "node": 1032,
  "source_ref": "翰林 四上 社會 3-2 人口變化與發展（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 3b-Ⅱ-2",
   "社會 1a-Ⅱ-3"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-pop-chart",
  "variant_group": "SO4-chart",
  "level": 4,
  "type": "number",
  "scene": "花蓮某個鄉今年的人口資料（虛構數字）：出生 30 人、死亡 50 人、搬進來 120 人、搬出去 200 人。",
  "stem": "這個鄉今年的人口一共減少了幾人？",
  "options": [],
  "answer": 100,
  "option_tags": null,
  "option_why": null,
  "unit_label": "人",
  "wrong_why": {
   "80": "80 只算了搬進搬出，出生和死亡也要算。",
   "400": "變多和變少要相減，不是全部加起來。"
  },
  "hints": [
   "第1層：出生、搬進來會讓人口變多；死亡、搬出去會讓人口變少。",
   "第2層：先算變多的一共幾人，再算變少的一共幾人。",
   "第3層：用變少的人數減去變多的人數。"
  ],
  "explanation": "變多：30＋120＝150 人；變少：50＋200＝250 人。250－150＝100，人口一共減少了 100 人。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": false,
  "reviewer": "",
  "reviewed_at": ""
 }
];
