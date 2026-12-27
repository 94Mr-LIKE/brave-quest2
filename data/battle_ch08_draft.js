/*
 * 勇者大冒險II — 第 8 章（高雄市）戰鬥草稿資料：怪物 9 隻、野怪配置 9 張圖、題目 94 題
 * 由 tools/build_chapter_battle.js 產生。來源：tools/chapters/ch08_battle.js、地圖白模與審查後題庫。
 * 請勿手動修改。怪物的圖暫借現有資產（draft_art）。
 */
window.MONSTERS_C08_DRAFT = {
 "c08_windvane": {
  "kind": "wild",
  "boss": false,
  "subject": null,
  "name": "颼颼風向計",
  "sprite": "mon_c08_windvane",
  "cat": "在地自然系",
  "elem": "風",
  "tpl": "硬殼",
  "level": 23,
  "hp": 72,
  "atk": 21,
  "pdef": 42,
  "mdef": 16,
  "agi": 27,
  "exp": 18,
  "gold": 9,
  "six": {
   "STR": 21,
   "VIT": 84,
   "AGI": 27,
   "INT": 21,
   "SPI": 32,
   "LUK": 26
  },
  "stars": [
   1,
   2
  ],
  "skill": {
   "name": "颼颼港風",
   "rate": 0.2,
   "act": "風標轉成一團白影，把風一口氣甩過來",
   "kind": "phys",
   "hit": 0.1
  },
  "drops": [
   {
    "item": "c08_potion",
    "rate": 0.03
   }
  ],
  "desc": "被港風吹得一直轉的風向計",
  "wake": "風停了，風標慢慢停下，指著正北。",
  "draft_art": true,
  "draft_art_from": "mon_c08_windvane",
  "q_nodes": [
   "數學-1070",
   "自然-1033",
   "社會-1043",
   "國語-1033"
  ]
 },
 "c08_harborwave": {
  "kind": "wild",
  "boss": false,
  "subject": null,
  "name": "湧湧港浪",
  "sprite": "mon_c08_harborwave",
  "cat": "在地自然系",
  "elem": "水",
  "tpl": "均衡",
  "level": 24,
  "hp": 65,
  "atk": 24,
  "pdef": 26,
  "mdef": 26,
  "agi": 38,
  "exp": 19,
  "gold": 9,
  "six": {
   "STR": 24,
   "VIT": 52,
   "AGI": 38,
   "INT": 24,
   "SPI": 52,
   "LUK": 27
  },
  "stars": [
   1,
   2
  ],
  "skill": {
   "name": "大浪拍岸",
   "rate": 0.2,
   "act": "浪頭一下子長高，往岸上嘩一聲拍下來",
   "kind": "phys",
   "hit": 0.1
  },
  "drops": [
   {
    "item": "c08_potion",
    "rate": 0.03
   }
  ],
  "desc": "在港口邊湧來湧去的海浪",
  "wake": "退回海裡，變成一圈白泡泡。",
  "draft_art": true,
  "draft_art_from": "mon_c08_harborwave",
  "q_nodes": [
   "數學-1070",
   "自然-1033",
   "社會-1043",
   "國語-1033"
  ]
 },
 "c08_hillrain": {
  "kind": "wild",
  "boss": false,
  "subject": null,
  "name": "濛濛山雨",
  "sprite": "mon_c08_hillrain",
  "cat": "在地自然系",
  "elem": "木",
  "tpl": "飄浮",
  "level": 25,
  "hp": 59,
  "atk": 24,
  "pdef": 17,
  "mdef": 42,
  "agi": 43,
  "exp": 20,
  "gold": 10,
  "six": {
   "STR": 24,
   "VIT": 34,
   "AGI": 43,
   "INT": 24,
   "SPI": 84,
   "LUK": 28
  },
  "stars": [
   1,
   3
  ],
  "skill": {
   "name": "午後山雨",
   "rate": 0.2,
   "act": "繞著小山轉一圈，嘩啦下一陣帶著葉子香的細雨",
   "kind": "magic",
   "hit": 0.3
  },
  "drops": [
   {
    "item": "c08_rain_cup",
    "rate": 1,
    "quest": "Q4_C08_S5",
    "need": 3
   },
   {
    "item": "c08_potion",
    "rate": 0.03
   }
  ],
  "desc": "飄在小山上的一陣細雨",
  "wake": "雨停了，小山上冒出一點太陽和幾片新葉。",
  "draft_art": true,
  "draft_art_from": "mon_c08_hillrain",
  "q_nodes": [
   "數學-1070",
   "自然-1033",
   "社會-1043",
   "國語-1033"
  ]
 },
 "c08_sunhaze": {
  "kind": "wild",
  "boss": false,
  "subject": null,
  "name": "蒸蒸烈日熱氣",
  "sprite": "mon_c08_sunhaze",
  "cat": "在地自然系",
  "elem": "光",
  "tpl": "大塊頭",
  "level": 26,
  "hp": 99,
  "atk": 30,
  "pdef": 29,
  "mdef": 23,
  "agi": 28,
  "exp": 22,
  "gold": 10,
  "six": {
   "STR": 30,
   "VIT": 58,
   "AGI": 28,
   "INT": 30,
   "SPI": 46,
   "LUK": 29
  },
  "stars": [
   1,
   3
  ],
  "skill": {
   "name": "正午強光",
   "rate": 0.2,
   "act": "中間的小太陽一亮，熱氣晃得讓人睜不開眼",
   "kind": "magic",
   "hit": 0.3
  },
  "drops": [
   {
    "item": "c08_potion",
    "rate": 0.03
   }
  ],
  "desc": "中間有一顆小太陽的熱空氣",
  "wake": "一朵雲飄過來遮住，熱氣散成一陣海風。",
  "draft_art": true,
  "draft_art_from": "mon_c08_sunhaze",
  "q_nodes": [
   "數學-1070",
   "自然-1033",
   "社會-1043",
   "國語-1033"
  ]
 },
 "c08_container": {
  "kind": "wild",
  "boss": false,
  "subject": null,
  "name": "發條小貨櫃",
  "sprite": "mon_c08_container",
  "cat": "發條機關",
  "elem": "金",
  "tpl": "發條機關",
  "level": 27,
  "hp": 80,
  "atk": 28,
  "pdef": 39,
  "mdef": 30,
  "agi": 36,
  "exp": 23,
  "gold": 11,
  "six": {
   "STR": 28,
   "VIT": 78,
   "AGI": 36,
   "INT": 28,
   "SPI": 60,
   "LUK": 29
  },
  "stars": [
   1,
   3
  ],
  "skill": {
   "name": "櫃門碰碰",
   "rate": 0.2,
   "act": "櫃門開開關關衝過來，碰一聲撞上",
   "kind": "phys",
   "hit": 0.1
  },
  "drops": [
   {
    "item": "c08_potion",
    "rate": 0.05
   }
  ],
  "desc": "會自己走路的發條小貨櫃",
  "wake": "發條鬆了，櫃門卡住，掉出一顆小齒輪。",
  "draft_art": true,
  "draft_art_from": "mon_c08_container",
  "q_nodes": [
   "數學-1070",
   "自然-1033",
   "社會-1043",
   "國語-1033"
  ]
 },
 "c08_e_crane": {
  "name": "發條吊車吊吊號（精英）",
  "short_name": "吊吊號",
  "sprite": "mon_c08_crane",
  "kind": "elite",
  "boss": false,
  "subject": null,
  "cat": "發條機關",
  "elem": "土",
  "tpl": "發條機關",
  "escort": "c08_container",
  "level": 28,
  "hp": 254,
  "atk": 38,
  "pdef": 40,
  "mdef": 31,
  "agi": 37,
  "exp": 99,
  "gold": 45,
  "six": {
   "STR": 38,
   "VIT": 80,
   "AGI": 37,
   "INT": 38,
   "SPI": 62,
   "LUK": 30
  },
  "stars": [
   2,
   2
  ],
  "skill": {
   "name": "吊鉤晃晃",
   "rate": 0.3,
   "act": "吊臂一轉，圓圓的吊鉤盪過來",
   "kind": "magic",
   "hit": 0.4
  },
  "drops": [
   {
    "item": "c08_potion",
    "rate": 0.5
   },
   {
    "item": "c08_candy",
    "rate": 0.2
   }
  ],
  "desc": "愛把小貨櫃堆高的發條吊車",
  "wake": "發條快轉完了，吊臂轉得越來越慢。",
  "draft_art": true,
  "draft_art_from": "mon_c08_crane",
  "q_nodes": [
   "數學-1070",
   "自然-1033",
   "社會-1043",
   "國語-1033"
  ]
 },
 "c08_m_flipboard": {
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
  "name": "發條翻牌機記記號（迷宮小頭目）",
  "short_name": "記記號",
  "sprite": "boss_c08_flipboard",
  "kind": "mboss",
  "cat": "發條機關",
  "elem": "闇",
  "phase_q": 3,
  "dialog_before": "D_C08_GD_FLIP",
  "dialog_after": "D_C08_GD_FLIP_WIN",
  "level": 28,
  "hp": 500,
  "atk": 37,
  "pdef": 31,
  "mdef": 31,
  "agi": 43,
  "exp": 249,
  "gold": 112,
  "six": {
   "STR": 37,
   "VIT": 62,
   "AGI": 43,
   "INT": 37,
   "SPI": 62,
   "LUK": 30
  },
  "stars": [
   2,
   3
  ],
  "skill": {
   "name": "全部翻黑",
   "rate": 0.35,
   "act": "所有翻牌啪啦啪啦一起翻成黑色，四周一下子暗下來",
   "kind": "magic",
   "hit": 0.5
  },
  "desc": "會一直翻牌子的發條機器",
  "wake": "發條轉完，翻牌停在四組字。",
  "draft_art": true,
  "draft_art_from": "boss_c08_flipboard",
  "q_nodes": [
   "數學-1070",
   "自然-1033",
   "社會-1043",
   "國語-1033"
  ]
 },
 "b08_scientist": {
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
  "name": "白袍科學家（怪盜變裝）",
  "short_name": "白袍科學家",
  "sprite": "boss_b08_scientist",
  "kind": "tboss1",
  "cat": "怪盜",
  "elem": "木",
  "phase_q": 2,
  "next_stage": "b08_bonbon",
  "heal_before": true,
  "dialog_before": "D_C08_BOSS_1A",
  "dialog_after": "D_C08_BOSS_1B",
  "dialog_retry": "D_C08_BOSS_1_RETRY",
  "level": 28,
  "hp": 400,
  "atk": 34,
  "pdef": 31,
  "mdef": 31,
  "agi": 43,
  "exp": 249,
  "gold": 112,
  "six": {
   "STR": 34,
   "VIT": 62,
   "AGI": 43,
   "INT": 34,
   "SPI": 62,
   "LUK": 30
  },
  "stars": [
   2,
   3
  ],
  "skill": {
   "name": "實驗泡泡",
   "rate": 0.35,
   "act": "搖一搖試管，冒出一串彩色泡泡飄過來",
   "kind": "magic",
   "hit": 0.5
  },
  "desc": "穿白袍、口袋插滿筆的人",
  "wake": "白袍科學家嚇了一跳，抱緊了紀錄本。",
  "draft_art": true,
  "draft_art_from": "boss_b08_scientist",
  "q_nodes": [
   "數學-1070",
   "自然-1033",
   "社會-1043",
   "國語-1033"
  ]
 },
 "b08_bonbon": {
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
  "name": "發條分子球碰碰原子號",
  "short_name": "碰碰原子號",
  "sprite": "boss_b08_bonbon",
  "kind": "tboss2",
  "cat": "發條機關",
  "elem": "火",
  "stage": 2,
  "phase_q": 2,
  "dialog_after": "D_C08_BOSS_2_WIN",
  "level": 29,
  "hp": 513,
  "atk": 36,
  "pdef": 32,
  "mdef": 32,
  "agi": 45,
  "exp": 266,
  "gold": 118,
  "six": {
   "STR": 36,
   "VIT": 64,
   "AGI": 45,
   "INT": 36,
   "SPI": 64,
   "LUK": 31
  },
  "stars": [
   2,
   3
  ],
  "skill": {
   "name": "交叉相撞",
   "rate": 0.35,
   "act": "兩顆金屬球從兩邊衝過來，在中間相撞",
   "kind": "phys",
   "hit": 0.3
  },
  "desc": "兩顆金屬球撞來撞去的發條機器",
  "wake": "發條快轉完了，兩顆球越滾越慢。",
  "draft_art": true,
  "draft_art_from": "boss_b08_bonbon",
  "q_nodes": [
   "數學-1070",
   "自然-1033",
   "社會-1043",
   "國語-1033"
  ]
 }
};
window.ITEMS_C08_DRAFT = {
 "c08_potion": {
  "name": "回復藥",
  "sprite": "item_herb",
  "price": 49,
  "kind": "consumable",
  "effect": {
   "hp": 78
  },
  "desc": "回復 78 點體力。"
 },
 "c08_rain_cup": {
  "name": "雨量筒",
  "sprite": "item_c08_rain_cup",
  "kind": "material",
  "price": 0,
  "quest": true,
  "desc": "步道邊量雨水的小筒子。"
 },
 "c08_candy": {
  "name": "魔力水",
  "sprite": "item_c01_candy",
  "price": 49,
  "kind": "consumable",
  "effect": {
   "mp": 21
  },
  "desc": "回復 21 點魔力。"
 },
 "c08_meibu": {
  "name": "木瓜牛奶",
  "sprite": "item_c01_cake",
  "price": 122,
  "kind": "consumable",
  "effect": {
   "guard": 0.2,
   "battles": 3
  },
  "desc": "接下來 3 場戰鬥的防禦增加 20%。"
 },
 "c08_halfpotion": {
  "name": "小瓶回復藥",
  "sprite": "item_c01_detox",
  "price": 27,
  "kind": "consumable",
  "effect": {
   "hp": 39
  },
  "desc": "回復 39 點體力。"
 },
 "c08_smoke": {
  "name": "煙霧彈",
  "sprite": "item_c01_smoke",
  "price": 24,
  "kind": "consumable",
  "effect": {
   "flee": true,
   "no_boss": true
  },
  "desc": "一般戰鬥一定能逃走，頭目戰不能用。"
 },
 "c08_sword": {
  "name": "港都鐵錨劍",
  "sprite": "item_steel_sword",
  "fam": "sword",
  "jobs": [
   "swordsman"
  ],
  "price": 990,
  "kind": "weapon",
  "atk": 16,
  "def": 0,
  "mp": 0,
  "desc": "港都鐵錨劍，攻擊 +16。"
 },
 "c08_axe": {
  "name": "貨櫃鐵角斧",
  "sprite": "item_anchor_axe",
  "fam": "axe",
  "jobs": [
   "swordsman",
   "sailor"
  ],
  "price": 990,
  "kind": "weapon",
  "atk": 16,
  "def": 0,
  "mp": 0,
  "desc": "貨櫃鐵角斧，攻擊 +16。"
 },
 "c08_gloves": {
  "name": "倉庫帆布拳套",
  "sprite": "item_gloves",
  "fam": "fist",
  "jobs": [
   "fighter"
  ],
  "price": 990,
  "kind": "weapon",
  "atk": 16,
  "def": 0,
  "mp": 0,
  "desc": "倉庫帆布拳套，攻擊 +16。"
 },
 "c08_staff": {
  "name": "分子模型杖",
  "sprite": "item_staff",
  "fam": "staff",
  "jobs": [
   "mage",
   "priest"
  ],
  "price": 990,
  "kind": "weapon",
  "atk": 13,
  "def": 0,
  "mp": 12,
  "desc": "分子模型杖，攻擊 +13、魔力 +12。"
 },
 "c08_bow": {
  "name": "運動短弓",
  "sprite": "item_bow",
  "fam": "dagger",
  "jobs": [
   "dancer",
   "archer",
   "merchant"
  ],
  "price": 990,
  "kind": "weapon",
  "atk": 16,
  "def": 0,
  "mp": 0,
  "desc": "運動短弓，攻擊 +16。"
 },
 "c08_bell": {
  "name": "渡輪汽笛哨",
  "sprite": "item_clapper",
  "fam": "perform",
  "jobs": [
   "dancer",
   "bard",
   "jester"
  ],
  "price": 990,
  "kind": "weapon",
  "atk": 16,
  "def": 0,
  "mp": 0,
  "desc": "渡輪汽笛哨，攻擊 +16。"
 },
 "c08_ropewhip": {
  "name": "港邊纜繩鞭",
  "sprite": "item_whip",
  "fam": "whip",
  "jobs": [
   "shepherd",
   "tamer"
  ],
  "price": 990,
  "kind": "weapon",
  "atk": 16,
  "def": 0,
  "mp": 0,
  "desc": "港邊纜繩鞭，攻擊 +16。"
 },
 "c08_dart": {
  "name": "三角紙風箏鏢",
  "sprite": "item_c01_dart_rope",
  "fam": "knife",
  "jobs": [
   "thief"
  ],
  "price": 990,
  "kind": "weapon",
  "atk": 16,
  "def": 0,
  "mp": 0,
  "desc": "三角紙風箏鏢，攻擊 +16。"
 },
 "c08_heavy": {
  "name": "碼頭工作鎧",
  "sprite": "item_heavy_armor",
  "fam": "heavy",
  "jobs": [
   "swordsman",
   "sailor"
  ],
  "price": 790,
  "kind": "armor",
  "atk": 0,
  "def": 10,
  "mdef": 0,
  "mp": 0,
  "desc": "碼頭工作鎧，物防 +10。"
 },
 "c08_light": {
  "name": "西子灣防風外套",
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
  "price": 790,
  "kind": "armor",
  "atk": 0,
  "def": 10,
  "mdef": 0,
  "mp": 0,
  "desc": "西子灣防風外套，物防 +10。"
 },
 "c08_robe": {
  "name": "白袍實驗衣",
  "sprite": "item_robe",
  "fam": "robe",
  "jobs": [
   "mage",
   "priest",
   "bard"
  ],
  "price": 790,
  "kind": "armor",
  "atk": 0,
  "def": 8,
  "mdef": 8,
  "mp": 0,
  "desc": "白袍實驗衣，物防 +8、魔防 +8。"
 },
 "c08_paddle": {
  "name": "帆布團扇",
  "sprite": "item_starter_stick",
  "fam": "gen",
  "jobs": null,
  "price": 790,
  "kind": "weapon",
  "atk": 13,
  "def": 0,
  "mp": 0,
  "desc": "帆布團扇，攻擊 +13。"
 },
 "c08_cap": {
  "name": "護目鏡帽",
  "sprite": "item_c01_vest",
  "fam": "gen",
  "jobs": null,
  "price": 630,
  "kind": "armor",
  "atk": 0,
  "def": 8,
  "mdef": 0,
  "mp": 0,
  "desc": "護目鏡帽，物防 +8。"
 },
 "c08_fine_bell": {
  "name": "交叉光束汽笛哨",
  "sprite": "item_clapper",
  "fam": "perform",
  "jobs": [
   "dancer",
   "bard",
   "jester"
  ],
  "price": 2200,
  "kind": "weapon",
  "atk": 21,
  "def": 0,
  "mp": 0,
  "desc": "交叉光束汽笛哨，攻擊 +21。"
 },
 "c08_fine_heavy": {
  "name": "交叉光束工作鎧",
  "sprite": "item_heavy_armor",
  "fam": "heavy",
  "jobs": [
   "swordsman",
   "sailor"
  ],
  "price": 1740,
  "kind": "armor",
  "atk": 0,
  "def": 13,
  "mdef": 0,
  "mp": 0,
  "desc": "交叉光束工作鎧，物防 +13。"
 },
 "c08_leaf_mark": {
  "name": "紅葉書籤",
  "sprite": "item_c08_leaf_mark",
  "kind": "material",
  "price": 0,
  "quest": true,
  "desc": "小樹的阿公送的紅葉書籤。"
 }
};
window.ITEM_ON_GET_C08_DRAFT = {};
window.SPAWNS_C08_DRAFT = {
 "G02": [
  {
   "monster": "c08_windvane",
   "count": 3,
   "area": [
    31,
    7,
    32,
    7
   ],
   "note": "哈瑪星港邊空地（港風）"
  },
  {
   "monster": "c08_harborwave",
   "count": 3,
   "area": [
    7,
    39,
    27,
    7
   ],
   "note": "旗津沙灘西段"
  },
  {
   "monster": "c08_sunhaze",
   "count": 2,
   "area": [
    35,
    39,
    27,
    7
   ],
   "note": "旗津沙灘東段（正午熱氣）"
  }
 ],
 "G03": [
  {
   "monster": "c08_harborwave",
   "count": 1,
   "area": [
    2,
    13,
    16,
    8
   ],
   "note": "沙灘西段（頭目戰前後都在；頭目區域不放）"
  },
  {
   "monster": "b08_scientist",
   "count": 1,
   "area": [
    27,
    26,
    1,
    1
   ],
   "boss": true,
   "quest": "Q4_C08_M6",
   "note": "石堤廣場（變裝→識破→原裝；打完面具被海風吹掉）",
   "at": {
    "x": 27,
    "y": 26
   },
   "respawn": "never"
  }
 ],
 "G04": [
  {
   "monster": "c08_windvane",
   "count": 2,
   "area": [
    34,
    9,
    21,
    8
   ],
   "note": "公園草地"
  },
  {
   "monster": "c08_sunhaze",
   "count": 1,
   "area": [
    34,
    24,
    20,
    12
   ],
   "note": "東南空地"
  }
 ],
 "G05": [
  {
   "monster": "c08_hillrain",
   "count": 2,
   "area": [
    46,
    3,
    16,
    10
   ],
   "note": "稻田與菸田邊（午後雨）；敬字亭附近不放"
  }
 ],
 "G06": [
  {
   "monster": "c08_hillrain",
   "count": 2,
   "area": [
    28,
    17,
    10,
    14
   ],
   "note": "山路邊坡（不進部落範圍；S5 指示牌零件從這裡掉）"
  }
 ],
 "GD1": [
  {
   "monster": "c08_container",
   "count": 2,
   "area": [
    25,
    15,
    22,
    7
   ],
   "note": "岔路大廳"
  },
  {
   "monster": "c08_container",
   "count": 2,
   "area": [
    43,
    26,
    15,
    9
   ],
   "note": "貨櫃倉"
  },
  {
   "monster": "c08_e_crane",
   "count": 1,
   "area": [
    54,
    10,
    1,
    1
   ],
   "boss": true,
   "elite": true,
   "note": "吊車室固定位置（精英＋1 隻 c08_container；打倒後吊臂放下、貨櫃堆移開＝副機關 2）",
   "at": {
    "x": 54,
    "y": 10
   },
   "respawn": "never",
   "group": [
    "c08_container"
   ]
  },
  {
   "monster": "c08_container",
   "count": 1,
   "area": [
    50,
    14,
    8,
    10
   ],
   "note": "吊車室南半（精英以外的 1 隻）"
  }
 ],
 "GD2": [
  {
   "monster": "c08_container",
   "count": 2,
   "area": [
    22,
    16,
    18,
    8
   ],
   "note": "岔路大廳（排列台 B 不在怪的範圍中心，怪碰到才戰鬥）"
  },
  {
   "monster": "c08_m_flipboard",
   "count": 1,
   "area": [
    17,
    7,
    1,
    1
   ],
   "boss": true,
   "note": "小頭目廳（單挑）",
   "at": {
    "x": 17,
    "y": 7
   },
   "respawn": "never"
  }
 ],
 "GN1": [
  {
   "monster": "c08_hillrain",
   "count": 1,
   "area": [
    18,
    32,
    19,
    7
   ],
   "note": "野怪① 主幹 N0→N1（5 格寬）"
  },
  {
   "monster": "c08_hillrain",
   "count": 1,
   "area": [
    17,
    23,
    13,
    7
   ],
   "note": "野怪② 主幹 N2→P1（5 格寬）"
  },
  {
   "monster": "c08_hillrain",
   "count": 1,
   "area": [
    21,
    14,
    14,
    6
   ],
   "note": "野怪③ 主幹 N4→N5（6 格寬，北 5 排）"
  }
 ],
 "GN2": [
  {
   "monster": "c08_hillrain",
   "count": 1,
   "area": [
    15,
    29,
    14,
    7
   ],
   "note": "野怪① 前門→工寮坡道（5 格寬）"
  },
  {
   "monster": "c08_hillrain",
   "count": 1,
   "area": [
    12,
    3,
    10,
    6
   ],
   "note": "野怪② J2 之後、暗谷外到後門前（6 格寬）"
  }
 ]
};
window.SAFE_ZONES_C08_DRAFT = {
 "G01": [
  [
   2,
   8,
   68,
   13
  ]
 ],
 "G02": [
  [
   2,
   7,
   28,
   13
  ],
  [
   63,
   2,
   9,
   18
  ],
  [
   36,
   14,
   20,
   6
  ],
  [
   2,
   29,
   60,
   10
  ]
 ],
 "G03": [
  [
   2,
   23,
   20,
   13
  ],
  [
   32,
   23,
   16,
   13
  ],
  [
   22,
   28,
   10,
   8
  ],
  [
   22,
   13,
   32,
   10
  ],
  [
   27,
   36,
   2,
   3
  ],
  [
   40,
   36,
   2,
   3
  ]
 ],
 "G04": [
  [
   3,
   10,
   28,
   7
  ],
  [
   0,
   17,
   34,
   4
  ],
  [
   10,
   24,
   20,
   10
  ],
  [
   2,
   21,
   8,
   17
  ],
  [
   51,
   0,
   12,
   9
  ],
  [
   10,
   21,
   24,
   3
  ],
  [
   2,
   34,
   32,
   4
  ]
 ],
 "G05": [
  [
   2,
   3,
   44,
   14
  ],
  [
   2,
   17,
   61,
   4
  ],
  [
   2,
   21,
   60,
   10
  ],
  [
   8,
   34,
   54,
   4
  ],
  [
   30,
   31,
   2,
   3
  ]
 ],
 "G06": [
  [
   0,
   17,
   26,
   4
  ],
  [
   2,
   21,
   24,
   10
  ],
  [
   26,
   4,
   14,
   13
  ],
  [
   40,
   17,
   22,
   12
  ]
 ],
 "GD1": [
  [
   24,
   25,
   12,
   9
  ],
  [
   24,
   2,
   12,
   10
  ],
  [
   2,
   8,
   20,
   16
  ]
 ],
 "GD2": [
  [
   19,
   24,
   10,
   10
  ],
  [
   2,
   4,
   6,
   17
  ],
  [
   28,
   2,
   14,
   9
  ],
  [
   40,
   12,
   6,
   14
  ],
  [
   8,
   16,
   14,
   6
  ],
  [
   8,
   3,
   9,
   9
  ],
  [
   17,
   3,
   1,
   4
  ],
  [
   18,
   3,
   8,
   9
  ]
 ],
 "GN1": [
  [
   40,
   33,
   8,
   8
  ],
  [
   9,
   29,
   8,
   11
  ],
  [
   33,
   21,
   9,
   9
  ],
  [
   11,
   12,
   10,
   10
  ],
  [
   11,
   3,
   9,
   9
  ],
  [
   12,
   0,
   7,
   3
  ],
  [
   1,
   22,
   11,
   8
  ],
  [
   40,
   13,
   15,
   9
  ]
 ],
 "GN2": [
  [
   33,
   30,
   8,
   5
  ],
  [
   3,
   10,
   11,
   25
  ],
  [
   14,
   9,
   18,
   20
  ],
  [
   24,
   2,
   18,
   9
  ],
  [
   4,
   3,
   4,
   4
  ]
 ]
};
window.MAP_PATCH_C08_DRAFT = {
 "G01": {
  "chapter": 8,
  "battle_bg": "town",
  "shop": {
   "x": 26,
   "y": 9,
   "npc": "c08_snack",
   "shop_id": "c08_food_kaohsiung"
  }
 },
 "G02": {
  "chapter": 8,
  "battle_bg": "harbor"
 },
 "G03": {
  "chapter": 8,
  "battle_bg": "harbor"
 },
 "G04": {
  "chapter": 8,
  "battle_bg": "town"
 },
 "G05": {
  "chapter": 8,
  "battle_bg": "c01_yuanshan"
 },
 "G06": {
  "chapter": 8,
  "battle_bg": "c01_yuanshan"
 },
 "GI1": {
  "chapter": 8,
  "battle_bg": "town",
  "inn": {
   "x": 11,
   "y": 4,
   "npc": "c08_inn",
   "name": "鹽埕旅店",
   "price": 15,
   "freeIfBroke": true
  }
 },
 "GI2": {
  "chapter": 8,
  "battle_bg": "town",
  "shop": {
   "x": 8,
   "y": 6,
   "npc": "c08_shop",
   "shop_id": "c08_item_kaohsiung"
  },
  "extra_shops": [
   {
    "x": 23,
    "y": 6,
    "npc": "c08_smith",
    "shop_id": "c08_gear_kaohsiung"
   }
  ]
 },
 "GI3": {
  "chapter": 8,
  "battle_bg": "town"
 },
 "GI4": {
  "chapter": 8,
  "battle_bg": "town"
 },
 "GD1": {
  "chapter": 8,
  "battle_bg": "c01_tunnel"
 },
 "GD2": {
  "chapter": 8,
  "battle_bg": "c01_tunnel"
 },
 "GN1": {
  "chapter": 8,
  "battle_bg": "c01_yuanshan"
 },
 "GN2": {
  "chapter": 8,
  "battle_bg": "c01_yuanshan"
 }
};
window.SHOPS_C08_DRAFT = {
 "c08_food_kaohsiung": {
  "name": "名產攤",
  "items": [
   "c08_meibu"
  ]
 },
 "c08_item_kaohsiung": {
  "name": "道具店",
  "items": [
   "c08_potion",
   "c08_halfpotion",
   "c08_candy",
   "c08_smoke",
   "eraser",
   "guide"
  ],
  "item_overrides": {
   "eraser": {
    "price": 131
   },
   "guide": {
    "price": 163
   }
  }
 },
 "c08_gear_kaohsiung": {
  "name": "武器防具店",
  "items": [
   "c08_sword",
   "c08_axe",
   "c08_gloves",
   "c08_staff",
   "c08_bow",
   "c08_bell",
   "c08_ropewhip",
   "c08_dart",
   "c08_heavy",
   "c08_light",
   "c08_robe",
   "c08_paddle",
   "c08_cap",
   "c08_fine_bell",
   "c08_fine_heavy"
  ]
 }
};
window.JOKE_CARDS = Object.assign(window.JOKE_CARDS || {}, {
 "C_C08_JOKE_1": {
  "q": "原子為什麼不交朋友？",
  "a": "因為它們一見面就「碰碰」撞在一起！",
  "note": "碰碰原子號不是故意的。"
 },
 "C_C08_JOKE_2": {
  "q": "旗津的渡輪最會做什麼功課？",
  "a": "「來回」複習！每天都在兩岸來來回回。",
  "note": "我坐了三趟，因為忘記下船。"
 },
 "C_C08_JOKE_3": {
  "q": "打狗山上的小狗，聽到「打狗」會怎樣？",
  "a": "開心搖尾巴：「叫我嗎？」因為打狗是地名啦！",
  "note": "小狗玩偶是我做的，可愛吧。"
 }
});
window.CURRICULUM_C08_DRAFT = {
 "nodes": {
  "數學-1070": {
   "subject": "數學",
   "term": "上",
   "unit": 7,
   "lesson": 0,
   "seq": 1070,
   "label": "第7單元 三角形與全等（7-1 三角形的分類／7-2 畫三角形／7-3 認識全等）",
   "codes": [],
   "teach_card": "TC_MA_1070",
   "draft": true
  },
  "自然-1033": {
   "subject": "自然",
   "term": "上",
   "unit": 3,
   "lesson": 3,
   "seq": 1033,
   "label": "3-3 酸與鹼對物質的影響",
   "codes": [],
   "teach_card": "TC_SC_1033",
   "draft": true
  },
  "社會-1043": {
   "subject": "社會",
   "term": "上",
   "unit": 4,
   "lesson": 3,
   "seq": 1043,
   "label": "4-3 家鄉的多元語言與命名",
   "codes": [],
   "teach_card": "TC_SO_1043",
   "draft": true
  },
  "國語-1033": {
   "subject": "國語",
   "term": "上",
   "unit": 3,
   "lesson": 3,
   "seq": 1033,
   "label": "第 9 課〈王子折箭〉",
   "codes": [],
   "teach_card": "TC_CH_1033",
   "draft": true
  }
 },
 "route": [
  "G01"
 ],
 "maps": {
  "G01": {
   "add": [
    "數學-1070",
    "自然-1033",
    "社會-1043",
    "國語-1033"
   ]
  }
 },
 "inherit": {
  "G02": "G01",
  "G03": "G01",
  "G04": "G01",
  "G05": "G01",
  "G06": "G01",
  "GI1": "G01",
  "GI2": "G01",
  "GI3": "G01",
  "GI4": "G01",
  "GD1": "G01",
  "GD2": "G01",
  "GN1": "G01",
  "GN2": "G01"
 }
};
window.TEACH_CARDS_C08_DRAFT = {
 "TC_MA_1070": {
  "node": "數學-1070",
  "title": "第7單元 三角形與全等（7-1 三角形的分類／7-2 畫三角形／7-3 認識全等）",
  "example": "兩張三角形紙片疊在一起，邊和角都剛好對齊，就是全等。",
  "point": "轉個方向、翻個面還是全等。大小不一樣，就不是全等。",
  "status": "draft"
 },
 "TC_SC_1033": {
  "node": "自然-1033",
  "title": "3-3 酸與鹼對物質的影響",
  "example": "紫色高麗菜汁碰到檸檬汁變紅色，碰到小蘇打水變成偏藍的綠色。",
  "point": "看顏色就能分出酸性和鹼性。不知道是什麼的水，不可以用嘴巴嘗。",
  "status": "draft"
 },
 "TC_SO_1043": {
  "node": "社會-1043",
  "title": "4-3 家鄉的多元語言與命名",
  "example": "同一個地方，不同的族群會用自己的語言叫它的名字。",
  "point": "地名、路名和人名背後都有故事。每一種語言都值得尊重。",
  "status": "draft"
 },
 "TC_CH_1033": {
  "node": "國語-1033",
  "title": "第 9 課〈王子折箭〉",
  "example": "一枝箭很容易折斷，一把箭綁在一起就折不斷。",
  "point": "讀故事時，想一想它要告訴我們什麼。認字時，先看部首，再想字的意思。",
  "status": "draft"
 }
};
window.QUESTIONS_C08_DRAFT = [
 {
  "id": "MA-4A-07-101",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "7 三角形與全等",
  "node": 1070,
  "source_ref": "翰林 四上 數學 第7單元〈三角形與全等〉7-1 三角形的分類（同主題原創題，非課本題）",
  "curriculum_code": "數學:S-4-7",
  "concept": "MA4-tri-side-class",
  "variant_group": "MA4-07-side",
  "level": 1,
  "type": "choice",
  "scene": "阿咕用三根一樣長的吸管圍成三角形，三邊都是 5 公分。",
  "stem": "這個三角形是哪一種？",
  "options": [
   "三邊都一樣長的正三角形",
   "只有兩邊等長的等腰三角形",
   "三邊都不一樣長的三角形"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "isosceles-only",
   "scalene"
  ],
  "option_why": [
   "",
   "三邊都一樣長，不只兩邊一樣長。",
   "它有一樣長的邊。"
  ],
  "hints": [
   "第1層：比一比三條邊的長度。",
   "第2層：有幾條邊一樣長？",
   "第3層：先刪掉一個：這個三角形有沒有一樣長的邊？"
  ],
  "explanation": "三邊都是 5 公分，三邊一樣長，所以是正三角形。",
  "fictional_numbers": false,
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-07-102",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "7 三角形與全等",
  "node": 1070,
  "source_ref": "翰林 四上 數學 第7單元〈三角形與全等〉7-1 三角形的分類（同主題原創題，非課本題）",
  "curriculum_code": "數學:S-4-7",
  "concept": "MA4-tri-side-class",
  "variant_group": "MA4-07-side",
  "level": 2,
  "type": "choice",
  "scene": "一個三角形的三邊長分別是 6 公分、6 公分、4 公分。",
  "stem": "這個三角形是哪一種？",
  "options": [
   "三邊都一樣長的正三角形",
   "只有兩邊等長的等腰三角形",
   "三邊都不一樣長的三角形"
  ],
  "answer": 1,
  "option_tags": [
   "equilateral",
   "ok",
   "scalene"
  ],
  "option_why": [
   "4 公分和 6 公分不一樣長，不是三邊都相等。",
   "",
   "有兩邊都是 6 公分，一樣長。"
  ],
  "hints": [
   "第1層：比一比三條邊的長度。",
   "第2層：有兩條邊一樣長嗎？",
   "第3層：先刪掉一個：三邊是不是都一樣長？"
  ],
  "explanation": "有兩邊都是 6 公分，第三邊 4 公分不一樣長，所以是只有兩邊等長的等腰三角形，不是正三角形。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-07-103",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "7 三角形與全等",
  "node": 1070,
  "source_ref": "翰林 四上 數學 第7單元〈三角形與全等〉7-1 三角形的分類（同主題原創題，非課本題）",
  "curriculum_code": "數學:S-4-7",
  "concept": "MA4-tri-side-class",
  "variant_group": "MA4-07-side2",
  "level": 2,
  "type": "multi",
  "scene": "阿哲量了四個三角形的邊長，要把等腰三角形挑出來。",
  "stem": "下面哪些是等腰三角形？（可以選不只一個）",
  "options": [
   "三邊 3、4、5 公分",
   "三邊 8、5、8 公分",
   "三邊 5、6、7 公分",
   "三邊 7、7、3 公分"
  ],
  "answer": [
   1,
   3
  ],
  "option_tags": [
   "scalene",
   "ok",
   "scalene",
   "ok"
  ],
  "option_why": [
   "三邊都不一樣長。",
   "",
   "三邊都不一樣長。",
   ""
  ],
  "hints": [
   "第1層：等腰三角形有兩邊一樣長。",
   "第2層：一個一個找，有沒有兩個數字一樣？",
   "第3層：每一組都要看，可能不只一組是對的。"
  ],
  "explanation": "8、5、8 公分有兩邊是 8 公分；7、7、3 公分有兩邊是 7 公分，都是等腰三角形。另外兩個三邊都不一樣長。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-07-104",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "7 三角形與全等",
  "node": 1070,
  "source_ref": "翰林 四上 數學 第7單元〈三角形與全等〉7-1 三角形的分類（同主題原創題，非課本題）",
  "curriculum_code": "數學:S-4-7",
  "concept": "MA4-tri-side-class",
  "variant_group": "MA4-07-side2",
  "level": 2,
  "type": "choice",
  "scene": "老師在黑板上寫了四句關於三角形的話。",
  "stem": "哪一句是正確的？",
  "options": [
   "等腰三角形一定有直角",
   "等腰三角形三邊都不同",
   "正三角形的三邊一樣長",
   "正三角形只有兩邊等長"
  ],
  "answer": 2,
  "option_tags": [
   "angle-mix",
   "def-wrong",
   "ok",
   "def-wrong"
  ],
  "option_why": [
   "等腰三角形不一定有直角。",
   "等腰三角形有兩邊一樣長。",
   "",
   "正三角形三邊都一樣長。"
  ],
  "hints": [
   "第1層：想一想「正三角形」和「等腰三角形」的意思。",
   "第2層：等腰是指有兩邊一樣長。",
   "第3層：先刪掉一個：等腰三角形一定有直角嗎？"
  ],
  "explanation": "正三角形的三邊一樣長；等腰三角形有兩邊一樣長，不一定有直角。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-07-105",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "7 三角形與全等",
  "node": 1070,
  "source_ref": "翰林 四上 數學 第7單元〈三角形與全等〉7-1 三角形的分類（同主題原創題，非課本題）",
  "curriculum_code": "數學:S-4-7",
  "concept": "MA4-tri-angle-class",
  "variant_group": "MA4-07-angle",
  "level": 1,
  "type": "choice",
  "scene": "阿咕畫了一個三角形，量出其中一個角是 90 度。",
  "stem": "這個三角形是哪一種？",
  "options": [
   "直角三角形",
   "銳角三角形",
   "鈍角三角形"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "acute",
   "obtuse"
  ],
  "option_why": [
   "",
   "銳角三角形三個角都比 90 度小。",
   "鈍角三角形有一個角比 90 度大。"
  ],
  "hints": [
   "第1層：90 度的角叫做什麼角？",
   "第2層：比 90 度小的角是銳角，比 90 度大的角是鈍角。",
   "第3層：先刪掉一個：90 度比 90 度大嗎？"
  ],
  "explanation": "90 度的角是直角，有一個直角的三角形叫做直角三角形。",
  "fictional_numbers": false,
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-07-106",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "7 三角形與全等",
  "node": 1070,
  "source_ref": "翰林 四上 數學 第7單元〈三角形與全等〉7-1 三角形的分類（同主題原創題，非課本題）",
  "curriculum_code": "數學:S-4-7",
  "concept": "MA4-tri-angle-class",
  "variant_group": "MA4-07-angle",
  "level": 2,
  "type": "choice",
  "scene": "一個三角形的三個角分別是 40 度、60 度、80 度。",
  "stem": "依角來分，這是什麼三角形？",
  "options": [
   "直角三角形",
   "銳角三角形",
   "鈍角三角形"
  ],
  "answer": 1,
  "option_tags": [
   "right",
   "ok",
   "obtuse"
  ],
  "option_why": [
   "沒有 90 度的角。",
   "",
   "沒有比 90 度大的角。"
  ],
  "hints": [
   "第1層：三個角都和 90 度比一比。",
   "第2層：比 90 度小的角是銳角。",
   "第3層：先刪掉一個：三個角裡有沒有 90 度？"
  ],
  "explanation": "40 度、60 度、80 度都比 90 度小，三個角都是銳角，所以是銳角三角形。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-07-107",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "7 三角形與全等",
  "node": 1070,
  "source_ref": "翰林 四上 數學 第7單元〈三角形與全等〉7-1 三角形的分類（同主題原創題，非課本題）",
  "curriculum_code": "數學:S-4-7",
  "concept": "MA4-tri-angle-class",
  "variant_group": "MA4-07-angle",
  "level": 2,
  "type": "choice",
  "scene": "一個三角形的三個角分別是 25 度、35 度、120 度。",
  "stem": "這個三角形是哪一種？",
  "options": [
   "直角三角形",
   "銳角三角形",
   "鈍角三角形"
  ],
  "answer": 2,
  "option_tags": [
   "right",
   "acute-trap",
   "ok"
  ],
  "option_why": [
   "沒有 90 度的角。",
   "有兩個角是銳角，但 120 度不是。",
   ""
  ],
  "hints": [
   "第1層：找出最大的那個角。",
   "第2層：120 度比 90 度大還是小？",
   "第3層：先刪掉一個：三個角裡有沒有剛好 90 度的？"
  ],
  "explanation": "120 度比 90 度大，是鈍角；有一個鈍角的三角形叫做鈍角三角形。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-07-108",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "7 三角形與全等",
  "node": 1070,
  "source_ref": "翰林 四上 數學 第7單元〈三角形與全等〉7-1 三角形的分類（同主題原創題，非課本題）",
  "curriculum_code": "數學:S-4-7",
  "concept": "MA4-tri-angle-class",
  "variant_group": "MA4-07-angle",
  "level": 3,
  "type": "multi",
  "scene": "阿哲量了四個三角形的角，要把銳角三角形挑出來。",
  "stem": "下面哪些是銳角三角形？（可以選不只一個）",
  "options": [
   "三個角 70、60、50 度",
   "三個角 90、45、45 度",
   "三個角 100、40、40 度",
   "三個角 80、50、50 度"
  ],
  "answer": [
   0,
   3
  ],
  "option_tags": [
   "ok",
   "right",
   "obtuse",
   "ok"
  ],
  "option_why": [
   "",
   "有一個 90 度的直角。",
   "100 度是鈍角。",
   ""
  ],
  "hints": [
   "第1層：銳角三角形的三個角都比 90 度小。",
   "第2層：先找出每個三角形最大的角。",
   "第3層：最大的角比 90 度小才算。"
  ],
  "explanation": "70、60、50 度和 80、50、50 度，三個角都比 90 度小，是銳角三角形；有 90 度的是直角三角形，有 100 度的是鈍角三角形。",
  "fictional_numbers": false,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-07-109",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "7 三角形與全等",
  "node": 1070,
  "source_ref": "翰林 四上 數學 第7單元〈三角形與全等〉7-1 三角形的分類（同主題原創題，非課本題）",
  "curriculum_code": "數學:S-4-7",
  "concept": "MA4-tri-property",
  "variant_group": "MA4-07-prop",
  "level": 1,
  "type": "number",
  "scene": "阿咕用竹籤做了一個等腰三角形，其中一個腰長 7 公分。",
  "stem": "另一個腰長幾公分？",
  "options": [],
  "answer": 7,
  "option_tags": null,
  "option_why": null,
  "unit_label": "公分",
  "wrong_why": {
   "3": "等腰三角形的兩個腰一樣長。",
   "14": "7＋7 是兩個腰合起來，題目只問另一個腰。"
  },
  "hints": [
   "第1層：等腰三角形有兩邊一樣長。",
   "第2層：一樣長的那兩邊叫做腰。",
   "第3層：想一想題目問的是哪一條邊，它和誰一樣長？"
  ],
  "explanation": "等腰三角形一樣長的兩邊叫做腰，兩個腰一樣長，所以另一個腰也是 7 公分。",
  "fictional_numbers": false,
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-07-110",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "7 三角形與全等",
  "node": 1070,
  "source_ref": "翰林 四上 數學 第7單元〈三角形與全等〉7-1 三角形的分類（同主題原創題，非課本題）",
  "curriculum_code": "數學:S-4-7",
  "concept": "MA4-tri-property",
  "variant_group": "MA4-07-prop",
  "level": 2,
  "type": "choice",
  "scene": "阿哲用量角器量一個正三角形的三個角。",
  "stem": "他會發現什麼？",
  "options": [
   "三個角都不同",
   "有一個是鈍角",
   "有一個是直角",
   "三個角一樣大"
  ],
  "answer": 3,
  "option_tags": [
   "scalene-angle",
   "obtuse",
   "right",
   "ok"
  ],
  "option_why": [
   "正三角形的三個角一樣大。",
   "正三角形沒有鈍角。",
   "正三角形沒有直角。",
   ""
  ],
  "hints": [
   "第1層：正三角形的三邊一樣長。",
   "第2層：正三角形的三個角，有沒有哪一個特別大？",
   "第3層：先刪掉一個：正三角形有直角嗎？"
  ],
  "explanation": "正三角形三邊一樣長，三個角也一樣大。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-07-112",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "7 三角形與全等",
  "node": 1070,
  "source_ref": "翰林 四上 數學 第7單元〈三角形與全等〉7-1 三角形的分類（同主題原創題，非課本題）",
  "curriculum_code": "數學:S-4-7",
  "concept": "MA4-tri-perimeter",
  "variant_group": "MA4-07-peri",
  "level": 2,
  "type": "number",
  "scene": "阿咕要用緞帶圍一個等腰三角形，腰長 8 公分，底邊長 5 公分。",
  "stem": "這個三角形的周長是幾公分？",
  "options": [],
  "answer": 21,
  "option_tags": null,
  "option_why": null,
  "unit_label": "公分",
  "wrong_why": {
   "13": "只算了一個腰和底邊，等腰三角形有兩個腰。",
   "18": "底邊是 5 公分，不是 8 公分。"
  },
  "hints": [
   "第1層：周長是三條邊合起來的長度。",
   "第2層：等腰三角形有兩個腰。",
   "第3層：算完檢查：三條邊都加進去了嗎？"
  ],
  "explanation": "等腰三角形有兩個腰，周長是 8＋8＋5＝21（公分）。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-07-113",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "7 三角形與全等",
  "node": 1070,
  "source_ref": "翰林 四上 數學 第7單元〈三角形與全等〉7-1 三角形的分類（同主題原創題，非課本題）",
  "curriculum_code": "數學:S-4-7",
  "concept": "MA4-tri-perimeter",
  "variant_group": "MA4-07-peri",
  "level": 3,
  "type": "number",
  "scene": "阿哲用一條 27 公分長的鐵絲，剛好圍成一個正三角形，沒有剩下。",
  "stem": "這個正三角形的一邊長幾公分？",
  "options": [],
  "answer": 9,
  "option_tags": null,
  "option_why": null,
  "unit_label": "公分",
  "wrong_why": {
   "13": "正三角形有三邊，要平分成 3 份。",
   "27": "27 公分是三邊合起來的長度。"
  },
  "hints": [
   "第1層：正三角形有三邊，而且一樣長。",
   "第2層：27 公分要平分給幾條邊？",
   "第3層：算完用你的答案乘 3，看看是不是 27。"
  ],
  "explanation": "正三角形三邊一樣長，27÷3＝9，一邊長 9 公分。",
  "fictional_numbers": false,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-07-201",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "7 三角形與全等",
  "node": 1070,
  "source_ref": "翰林 四上 數學 第7單元〈三角形與全等〉7-2 畫三角形（同主題原創題，非課本題）",
  "curriculum_code": "數學:S-4-7",
  "concept": "MA4-tri-draw",
  "variant_group": "MA4-07-draw",
  "level": 2,
  "type": "choice",
  "scene": "阿咕用三角板的直角，畫出兩條互相垂直的線，長 3 公分和 4 公分，再把兩條線的另一端連起來。",
  "stem": "阿咕畫出的是哪一種三角形？",
  "options": [
   "直角三角形",
   "銳角三角形",
   "鈍角三角形"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "acute",
   "obtuse"
  ],
  "option_why": [
   "",
   "有一個角是用直角畫的，不是三個銳角。",
   "沒有比 90 度大的角。"
  ],
  "hints": [
   "第1層：三角板的直角是幾度？",
   "第2層：兩條線互相垂直，夾成什麼角？",
   "第3層：先刪掉一個：有沒有比 90 度大的角？"
  ],
  "explanation": "兩條線互相垂直，夾成 90 度的直角；有一個直角的三角形是直角三角形。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-07-202",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "7 三角形與全等",
  "node": 1070,
  "source_ref": "翰林 四上 數學 第7單元〈三角形與全等〉7-2 畫三角形（同主題原創題，非課本題）",
  "curriculum_code": "數學:S-4-7",
  "concept": "MA4-tri-draw",
  "variant_group": "MA4-07-draw",
  "level": 3,
  "type": "order",
  "scene": "阿哲要用直尺和圓規，畫一個腰長 5 公分、底邊 6 公分的等腰三角形。",
  "stem": "請把畫圖的步驟排出正確的順序。",
  "options": [
   "找出兩段弧相交的點",
   "用直尺畫一條 6 公分的底邊",
   "把交點和底邊兩端連起來",
   "圓規張開 5 公分，在底邊兩端各畫一段弧"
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
   "第1層：想一想：還沒有底邊的時候，弧要從哪裡開始畫？",
   "第2層：兩個腰都是 5 公分，圓規要張開多大？",
   "第3層：排好後從頭念一次：每一步要用的東西，前面都有了嗎？"
  ],
  "explanation": "先畫 6 公分的底邊，圓規張開 5 公分在兩端各畫弧，找出兩弧的交點，再連起來，兩個腰就都是 5 公分。",
  "fictional_numbers": false,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-07-203",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "7 三角形與全等",
  "node": 1070,
  "source_ref": "翰林 四上 數學 第7單元〈三角形與全等〉7-2 畫三角形（同主題原創題，非課本題）",
  "curriculum_code": "數學:S-4-7",
  "concept": "MA4-tri-draw",
  "variant_group": "MA4-07-draw",
  "level": 3,
  "type": "choice",
  "scene": "阿咕畫了兩條都是 5 公分長的線，兩條線夾成一個直角，再把另一端連起來。",
  "stem": "阿咕畫出的是哪一種三角形？",
  "options": [
   "鈍角三角形",
   "銳角三角形",
   "等腰直角三角形",
   "正三角形"
  ],
  "answer": 2,
  "option_tags": [
   "obtuse",
   "acute",
   "ok",
   "equilateral"
  ],
  "option_why": [
   "有直角，沒有鈍角。",
   "有一個直角，不是三個銳角。",
   "",
   "第三邊比 5 公分長，三邊不一樣長。"
  ],
  "hints": [
   "第1層：兩條一樣長的邊，表示什麼？",
   "第2層：兩條線夾成直角，表示什麼？",
   "第3層：把兩個特徵合起來說。"
  ],
  "explanation": "有兩邊都是 5 公分，是等腰三角形；這兩邊夾成直角，又是直角三角形，合起來叫做等腰直角三角形。",
  "fictional_numbers": false,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-07-301",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "7 三角形與全等",
  "node": 1070,
  "source_ref": "翰林 四上 數學 第7單元〈三角形與全等〉7-3 認識全等（同主題原創題，非課本題）",
  "curriculum_code": "數學:S-4-6",
  "concept": "MA4-cong-meaning",
  "variant_group": "MA4-07-cong",
  "level": 1,
  "type": "choice",
  "scene": "阿哲把兩張剪好的紙片疊在一起，發現邊緣完全對齊，一點也沒有多出來。",
  "stem": "這兩張紙片是什麼關係？",
  "options": [
   "形狀一樣但大小不同",
   "顏色一樣",
   "不能比較",
   "全等"
  ],
  "answer": 3,
  "option_tags": [
   "similar",
   "color",
   "unrelated",
   "ok"
  ],
  "option_why": [
   "大小不同就不能完全疊合。",
   "全等看形狀和大小，不看顏色。",
   "疊在一起就能比較。",
   ""
  ],
  "hints": [
   "第1層：兩張紙片疊起來完全一樣。",
   "第2層：沒有多出來，表示哪些地方都相同？",
   "第3層：先刪掉一個：疊在一起比，和顏色有關嗎？"
  ],
  "explanation": "形狀和大小都一樣、可以完全疊合的兩個圖形叫做全等圖形。",
  "fictional_numbers": false,
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-07-302",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "7 三角形與全等",
  "node": 1070,
  "source_ref": "翰林 四上 數學 第7單元〈三角形與全等〉7-3 認識全等（同主題原創題，非課本題）",
  "curriculum_code": "數學:S-4-6",
  "concept": "MA4-cong-meaning",
  "variant_group": "MA4-07-cong",
  "level": 2,
  "type": "choice",
  "scene": "阿咕把三角形甲描在描圖紙上，把描圖紙翻面、再轉個方向，剛好和三角形乙完全疊合。",
  "stem": "三角形甲和乙全等嗎？",
  "options": [
   "不全等，因為方向不同",
   "不全等，因為翻過面",
   "全等"
  ],
  "answer": 2,
  "option_tags": [
   "position",
   "flip",
   "ok"
  ],
  "option_why": [
   "轉個方向不會改變形狀和大小。",
   "翻面不會改變形狀和大小。",
   ""
  ],
  "hints": [
   "第1層：全等看的是形狀和大小。",
   "第2層：轉方向、翻面，形狀和大小會變嗎？",
   "第3層：先刪掉一個：轉個方向，形狀和大小會變嗎？"
  ],
  "explanation": "轉個方向或翻面，形狀和大小都不會改變。只要能完全疊合，兩個三角形就全等。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-07-305",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "7 三角形與全等",
  "node": 1070,
  "source_ref": "翰林 四上 數學 第7單元〈三角形與全等〉7-3 認識全等（同主題原創題，非課本題）",
  "curriculum_code": "數學:S-4-6",
  "concept": "MA4-cong-meaning",
  "variant_group": "MA4-07-cong",
  "level": 3,
  "type": "choice",
  "scene": "三角形甲和三角形乙是全等三角形。",
  "stem": "下面哪一句是正確的？",
  "options": [
   "對應邊一樣長",
   "對應角可以不同",
   "面積可能不一樣",
   "擺的方向一定相同"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "angle-wrong",
   "area-wrong",
   "position"
  ],
  "option_why": [
   "",
   "全等三角形的對應角相等。",
   "能完全疊合，面積一定一樣。",
   "方向可以不同，只要能疊合。"
  ],
  "hints": [
   "第1層：全等的兩個三角形可以完全疊合。",
   "第2層：疊合時，重疊在一起的邊和角叫做對應邊、對應角。",
   "第3層：先刪掉一個：能完全疊合的兩個圖形，面積會不一樣嗎？"
  ],
  "explanation": "全等三角形可以完全疊合，所以對應邊一樣長、對應角一樣大，面積也一樣；擺的方向可以不同。",
  "fictional_numbers": false,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-07-303",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "7 三角形與全等",
  "node": 1070,
  "source_ref": "翰林 四上 數學 第7單元〈三角形與全等〉7-3 認識全等（同主題原創題，非課本題）",
  "curriculum_code": "數學:S-4-6",
  "concept": "MA4-cong-corr",
  "variant_group": "MA4-07-corr",
  "level": 2,
  "type": "number",
  "scene": "三角形 ABC 和三角形 DEF 全等，A 對應 D、B 對應 E、C 對應 F。AB 長 6 公分，BC 長 8 公分，CA 長 7 公分。",
  "stem": "EF 長幾公分？",
  "options": [],
  "answer": 8,
  "option_tags": null,
  "option_why": null,
  "unit_label": "公分",
  "wrong_why": {
   "6": "6 公分是 AB，對應的是 DE。",
   "7": "7 公分是 CA，對應的是 FD。"
  },
  "hints": [
   "第1層：E 對應 B，F 對應 C。",
   "第2層：EF 的對應邊是哪一條？",
   "第3層：找到 EF 的對應邊後，回到題目看它有多長。"
  ],
  "explanation": "E 對應 B、F 對應 C，所以 EF 的對應邊是 BC。全等三角形對應邊一樣長，EF＝8 公分。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-07-304",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "7 三角形與全等",
  "node": 1070,
  "source_ref": "翰林 四上 數學 第7單元〈三角形與全等〉7-3 認識全等（同主題原創題，非課本題）",
  "curriculum_code": "數學:S-4-6",
  "concept": "MA4-cong-corr",
  "variant_group": "MA4-07-corr",
  "level": 2,
  "type": "number",
  "scene": "三角形 ABC 和三角形 DEF 全等，A 對應 D、B 對應 E、C 對應 F。角 B 是 50 度，角 C 是 70 度。",
  "stem": "角 E 是幾度？",
  "options": [],
  "answer": 50,
  "option_tags": null,
  "option_why": null,
  "unit_label": "度",
  "wrong_why": {
   "70": "70 度是角C，對應的是角F。",
   "120": "50＋70 是角B 和角C 合起來，題目只問角E。"
  },
  "hints": [
   "第1層：角E 對應哪一個角？",
   "第2層：題目寫了哪兩個點是對應的？",
   "第3層：找到角 E 的對應角後，回到題目看它幾度。"
  ],
  "explanation": "E 對應 B，所以角E 的對應角是角B。全等三角形對應角一樣大，角E＝50 度。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-07-306",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "7 三角形與全等",
  "node": 1070,
  "source_ref": "翰林 四上 數學 第7單元〈三角形與全等〉7-3 認識全等（同主題原創題，非課本題）",
  "curriculum_code": [
   "數學:S-4-6",
   "數學:S-4-7"
  ],
  "concept": "MA4-cong-cut",
  "variant_group": "MA4-07-cut",
  "level": 2,
  "type": "choice",
  "scene": "阿哲把一張長方形色紙，沿著對角線剪開，變成兩個三角形。",
  "stem": "這兩個三角形全等嗎？",
  "options": [
   "不全等，一大一小",
   "全等",
   "不一定，要看顏色"
  ],
  "answer": 1,
  "option_tags": [
   "size-wrong",
   "ok",
   "color"
  ],
  "option_why": [
   "兩個三角形一樣大，可以完全疊合。",
   "",
   "全等不看顏色。"
  ],
  "hints": [
   "第1層：長方形的對邊一樣長。",
   "第2層：把其中一個轉過來疊上另一個試試看。",
   "第3層：先刪掉一個：兩個三角形是一大一小嗎？"
  ],
  "explanation": "長方形的對邊一樣長，沿對角線剪開的兩個三角形，轉個方向就能完全疊合，所以全等。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-07-307",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "7 三角形與全等",
  "node": 1070,
  "source_ref": "翰林 四上 數學 第7單元〈三角形與全等〉7-3 認識全等（同主題原創題，非課本題）",
  "curriculum_code": [
   "數學:S-4-6",
   "數學:S-4-7"
  ],
  "concept": "MA4-cong-cut",
  "variant_group": "MA4-07-cut",
  "level": 4,
  "type": "choice",
  "scene": "一個等腰三角形，腰長 5 公分、底邊 6 公分。阿咕把兩個腰對齊折起來，再沿著折痕剪開，得到兩個全等的小三角形。",
  "stem": "每個小三角形是哪一種三角形？",
  "options": [
   "等腰三角形",
   "正三角形",
   "鈍角三角形",
   "直角三角形"
  ],
  "answer": 3,
  "option_tags": [
   "keep-isosceles",
   "equilateral",
   "obtuse",
   "ok"
  ],
  "option_why": [
   "小三角形沒有兩邊一樣長。",
   "小三角形三邊不一樣長。",
   "折痕和底邊夾成直角，沒有鈍角。",
   ""
  ],
  "hints": [
   "第1層：兩個腰對齊折，折痕會把底邊分成兩半。",
   "第2層：折痕和底邊夾成的兩個角一樣大，合起來是平角。",
   "第3層：算出折痕和底邊夾的角，再對照三角形的名稱。"
  ],
  "explanation": "對折後折痕把底邊平分成 3 公分和 3 公分，折痕和底邊夾成的兩個角一樣大，合起來是 180 度，所以各是 90 度。每個小三角形都有一個直角，是直角三角形。",
  "fictional_numbers": false,
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-07-501",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "7 三角形與全等",
  "node": 1070,
  "source_ref": "翰林 四上 數學 第7單元〈三角形與全等〉7-1 三角形的分類（同主題原創題，非課本題；第 8 章 S8 在地情境）",
  "curriculum_code": "數學:S-4-7",
  "concept": "MA4-tri-side-class",
  "variant_group": "MA4-07-c08",
  "level": 1,
  "type": "choice",
  "scene": "美濃的紙傘師傅說：傘面的每一片，兩條邊是兩根一樣長的傘骨，第三邊是比傘骨短的傘邊。",
  "stem": "傘面的一片，像哪一種三角形？",
  "options": [
   "正三角形",
   "等腰三角形",
   "鈍角三角形",
   "三邊都不一樣長的三角形"
  ],
  "answer": 1,
  "option_tags": [
   "equilateral",
   "ok",
   "obtuse",
   "scalene"
  ],
  "option_why": [
   "傘邊比傘骨短，三邊不是都一樣長。",
   "",
   "題目只說邊的長短，沒有說有鈍角。",
   "兩根傘骨一樣長，有兩邊一樣長。"
  ],
  "hints": [
   "第1層：比一比三條邊的長度。",
   "第2層：有幾條邊一樣長？",
   "第3層：先刪掉一個：三邊是不是都一樣長？"
  ],
  "explanation": "兩根傘骨一樣長，傘邊比較短，只有兩邊一樣長，所以像等腰三角形。",
  "fictional_numbers": false,
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": false,
  "reviewer": "",
  "reviewed_at": ""
 },
 {
  "id": "MA-4A-07-502",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "7 三角形與全等",
  "node": 1070,
  "source_ref": "翰林 四上 數學 第7單元〈三角形與全等〉7-1 三角形的分類（同主題原創題，非課本題；第 8 章 M3 在地情境）",
  "curriculum_code": "數學:S-4-7",
  "concept": "MA4-tri-perimeter",
  "variant_group": "MA4-07-c08",
  "level": 2,
  "type": "number",
  "scene": "駁二的街頭藝人阿凱，要用鐵管搭一個正三角形的舞台架，一邊長 150 公分。（虛構數字）",
  "stem": "三條邊一共要用幾公分的鐵管？",
  "options": [],
  "answer": 450,
  "option_tags": null,
  "option_why": null,
  "unit_label": "公分",
  "wrong_why": {
   "50": "這是把 150 平分成 3 份，題目要的是三邊合起來。",
   "300": "只算了兩條邊，正三角形有三條邊。"
  },
  "hints": [
   "第1層：正三角形有幾條邊？",
   "第2層：正三角形的三條邊，長度有什麼關係？",
   "第3層：算完檢查：三條邊都算進去了嗎？"
  ],
  "explanation": "正三角形三邊一樣長，150＋150＋150＝450（公分），也可以用 150×3＝450。",
  "fictional_numbers": true,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": false,
  "reviewer": "",
  "reviewed_at": ""
 },
 {
  "id": "SC-4A-03-201",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變（單元名稱依課程計畫，待查證）",
  "node": 1033,
  "source_ref": "翰林 四上 自然 三、物質變變變（3-3 酸與鹼對物質的影響）（同主題原創，非課文題）",
  "curriculum_code": "自然:INe-Ⅱ-4",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.115–116 INe-Ⅱ-4",
  "explain_source": "課綱 INe-Ⅱ-4 說明 4-1、4-2（p.115–116）；嘉義縣古民國小 114 學年度四年級自然課程計畫（翰林版 4 上）3-3 活動一、二與注意事項，https://course.cyc.edu.tw/upfile/course114/sub1/15922335256176337.pdf （2026-11-20 下載抽字）",
  "beyond_curriculum": false,
  "concept": "SC4-ab-sense",
  "variant_group": "SC4-ab-sense",
  "level": 1,
  "type": "choice",
  "scene": "阿咕切開一顆檸檬，聞到一股酸酸的味道。",
  "stem": "常見食物的酸鹼性，有時可以用什麼方法簡單分辨？",
  "options": [
   "氣味、觸覺、味覺",
   "重量、長度、大小",
   "聲音、重量、長短",
   "形狀、長度、重量"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "weight",
   "sound",
   "length"
  ],
  "option_why": [
   null,
   "重量、長度和酸鹼性沒有關係。",
   "食物不會發出聲音。",
   "形狀、長度和酸鹼性無關。"
  ],
  "hints": [
   "第1層：阿咕是用鼻子發現的。",
   "第2層：想一想身體有哪些感官。",
   "第3層：答案要能幫你分辨「酸不酸」。"
  ],
  "explanation": "常見食物的酸鹼性有時可以用氣味、觸覺、味覺簡單分辨，例如檸檬聞起來酸酸的。不能確定安全的東西，不可以用口嘗。",
  "image_prompt": null,
  "uses": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-202",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變（單元名稱依課程計畫，待查證）",
  "node": 1033,
  "source_ref": "翰林 四上 自然 三、物質變變變（3-3 酸與鹼對物質的影響）（同主題原創，非課文題）",
  "curriculum_code": "自然:INe-Ⅱ-4",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.115–116 INe-Ⅱ-4",
  "explain_source": "國家教育研究院愛學網〈利用指示劑及工具可檢測水溶液的酸鹼性質〉（台中市政府教育局製作）講稿，https://stv.naer.edu.tw/watch/297492 （2026-11-20 查詢）；嘉義縣古民國小 114 學年度四年級自然課程計畫（翰林版 4 上）3-3 活動一、二與注意事項，https://course.cyc.edu.tw/upfile/course114/sub1/15922335256176337.pdf （2026-11-20 下載抽字）",
  "beyond_curriculum": false,
  "concept": "SC4-ab-sense",
  "variant_group": "SC4-ab-sense",
  "level": 1,
  "type": "choice",
  "scene": "阿哲在超市看到白醋、檸檬汁和乳酸飲料，媽媽說它們都是可以吃的食物。",
  "stem": "這三樣食物的味道有什麼共同點？",
  "options": [
   "甜甜的",
   "沒有味道",
   "鹹鹹的",
   "酸酸的"
  ],
  "answer": 3,
  "option_tags": [
   "sweet",
   "none",
   "salty",
   "ok"
  ],
  "option_why": [
   "它們可能有甜味，但共同點是酸。",
   "它們都有明顯的味道。",
   "它們的共同點不是鹹味。",
   null
  ],
  "hints": [
   "第1層：想一想吃檸檬時的感覺。",
   "第2層：這三樣都屬於同一類水溶液。",
   "第3層：先刪掉一個：它們吃起來是鹹的嗎？"
  ],
  "explanation": "白醋、檸檬汁、乳酸飲料都是酸性的，吃起來有酸味。",
  "image_prompt": null,
  "uses": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-203",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變（單元名稱依課程計畫，待查證）",
  "node": 1033,
  "source_ref": "翰林 四上 自然 三、物質變變變（3-3 酸與鹼對物質的影響）（同主題原創，非課文題）",
  "curriculum_code": "自然:INe-Ⅱ-4",
  "curriculum_code_also": [],
  "explain_status": "secondary",
  "explain_page": "p.115–116 INe-Ⅱ-4",
  "explain_source": "嘉義縣古民國小 114 學年度四年級自然課程計畫（翰林版 4 上）3-3 活動一、二與注意事項，https://course.cyc.edu.tw/upfile/course114/sub1/15922335256176337.pdf （2026-11-20 下載抽字）。只有學校課程計畫，查不到機關的事實說明，審題改標 secondary（2026-11-20）。",
  "beyond_curriculum": false,
  "concept": "SC4-ab-sense",
  "variant_group": "SC4-ab-sense",
  "level": 2,
  "type": "choice",
  "scene": "阿咕發現一包食品，名稱上有「酸」這個字。",
  "stem": "從名稱上的「酸」字，最可能推測出什麼？",
  "options": [
   "它一定是鹼性的",
   "它可能很重",
   "它可能是酸性的",
   "它一定很燙"
  ],
  "answer": 2,
  "option_tags": [
   "opposite",
   "weight",
   "ok",
   "temp"
  ],
  "option_why": [
   "有「酸」字，比較可能是酸性。",
   "「酸」字和重量沒有關係。",
   null,
   "「酸」字和溫度沒有關係。"
  ],
  "hints": [
   "第1層：名稱裡的字有時會透露食物的特性。",
   "第2層：「酸」字和味道有關。",
   "第3層：先刪掉一個：名字裡的字和重量有關嗎？"
  ],
  "explanation": "課堂上可以從食物名稱的「酸」或「鹼」字，初步推測它的酸鹼性；確定的話還要再用其他方法檢驗。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-204",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變（單元名稱依課程計畫，待查證）",
  "node": 1033,
  "source_ref": "翰林 四上 自然 三、物質變變變（3-3 酸與鹼對物質的影響）（同主題原創，非課文題）",
  "curriculum_code": [
   "自然:INe-Ⅱ-4",
   "自然:pe-Ⅱ-2"
  ],
  "curriculum_code_also": [],
  "explain_status": "secondary",
  "explain_page": "p.115–116 INe-Ⅱ-4",
  "explain_source": "嘉義縣古民國小 114 學年度四年級自然課程計畫（翰林版 4 上）3-3 注意事項：「未確認安全性的食物不可用口嘗，非食物類絕對不能放入口中」，https://course.cyc.edu.tw/upfile/course114/sub1/15922335256176337.pdf （2026-11-20 下載抽字）。只有學校課程計畫，審題改標 secondary（2026-11-20）。",
  "beyond_curriculum": false,
  "concept": "SC4-ab-safety",
  "variant_group": "SC4-ab-safety",
  "level": 1,
  "type": "choice",
  "scene": "實驗桌上有一杯透明液體，杯子上沒有貼標籤。",
  "stem": "想知道它是不是酸性，哪一種做法正確？",
  "options": [
   "直接倒在手上摸",
   "湊近用力聞一聞",
   "舔一口嘗嘗看",
   "請老師確認後再檢驗"
  ],
  "answer": 3,
  "option_tags": [
   "touch",
   "smell",
   "taste",
   "ok"
  ],
  "option_why": [
   "不明液體可能傷害皮膚。",
   "不明液體的氣味可能有害。",
   "不明液體絕對不能放進嘴巴。",
   null
  ],
  "hints": [
   "第1層：這杯液體沒有標籤，不知道是什麼。",
   "第2層：不知道是什麼的液體，碰到身體可能會怎樣？",
   "第3層：先刪掉一個：不明的液體可以放進嘴巴嗎？"
  ],
  "explanation": "沒有確認安全的東西不能用口嘗，非食物更絕對不能放進嘴巴；不明液體要先請老師確認，再用安全的方法檢驗。",
  "image_prompt": null,
  "uses": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-205",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變（單元名稱依課程計畫，待查證）",
  "node": 1033,
  "source_ref": "翰林 四上 自然 三、物質變變變（3-3 酸與鹼對物質的影響）（同主題原創，非課文題）",
  "curriculum_code": [
   "自然:INe-Ⅱ-4",
   "自然:pe-Ⅱ-2"
  ],
  "curriculum_code_also": [],
  "explain_status": "secondary",
  "explain_page": "p.115–116 INe-Ⅱ-4",
  "explain_source": "沾到皮膚用大量清水沖洗：衛生福利部疾病管制署新聞稿〈盛裝稀釋漂白水的容器請詳細標示，避免誤食〉（2003-05-16）「如有接觸，請立即以大量清水沖洗」https://www.cdc.gov.tw/Bulletin/Detail/tgDLgTbEa4AESfMeLGcZyw?typeid=9 ；國家教育研究院愛學網〈利用指示劑及工具可檢測水溶液的酸鹼性質〉（台中市政府教育局製作）講稿「如果不小心沾到皮膚 要立刻以大量清水沖洗 並盡速送醫治療」https://stv.naer.edu.tw/watch/297492 （以上 2026-11-20 開原頁核對）。不嘗不明液體、依老師指示：嘉義縣古民國小 114 學年度四年級自然課程計畫 3-3 注意事項 https://course.cyc.edu.tw/upfile/course114/sub1/15922335256176337.pdf 。後兩項只有學校課程計畫，審題改標 secondary。",
  "beyond_curriculum": false,
  "concept": "SC4-ab-safety",
  "variant_group": "SC4-ab-safety",
  "level": 2,
  "type": "multi",
  "scene": "上自然課前，老師請大家說說做酸鹼實驗時要注意什麼。",
  "stem": "下面哪些做法是正確的？（可以選不只一個）",
  "options": [
   "實驗用的液體可以互相亂倒",
   "不嘗不明的液體",
   "液體沾到皮膚要用大量清水沖洗",
   "依照老師的指示操作"
  ],
  "answer": [
   1,
   2,
   3
  ],
  "option_tags": [
   "mix",
   "ok",
   "ok",
   "ok"
  ],
  "option_why": [
   "亂混液體可能產生危險。",
   null,
   null,
   null
  ],
  "hints": [
   "第1層：實驗安全最重要。",
   "第2層：每一個做法都想一想：會不會讓人受傷？",
   "第3層：實驗用的液體，可以隨便混在一起嗎？想好再一個一個選。"
  ],
  "explanation": "不嘗不明液體、依老師指示操作；液體沾到皮膚要立刻用大量清水沖洗，嚴重時要送醫。不可以把液體互相亂倒。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-206",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變（單元名稱依課程計畫，待查證）",
  "node": 1033,
  "source_ref": "翰林 四上 自然 三、物質變變變（3-3 酸與鹼對物質的影響）（同主題原創，非課文題）",
  "curriculum_code": [
   "自然:INe-Ⅱ-4",
   "自然:pe-Ⅱ-2"
  ],
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.115–116 INe-Ⅱ-4",
  "explain_source": "國家教育研究院愛學網〈利用指示劑及工具可檢測水溶液的酸鹼性質〉（台中市政府教育局製作）講稿：「強酸或強鹼的水溶液 具有強烈的腐蝕性 使用時必須非常小心 應戴上手套保護雙手 如果不小心沾到皮膚 要立刻以大量清水沖洗 並盡速送醫治療」https://stv.naer.edu.tw/watch/297492 ；衛生福利部疾病管制署新聞稿〈盛裝稀釋漂白水的容器請詳細標示，避免誤食〉（2003-05-16）：「稀釋及使用漂白水時請配戴橡皮手套，注意保護皮膚及眼睛，如有接觸，請立即以大量清水沖洗。」https://www.cdc.gov.tw/Bulletin/Detail/tgDLgTbEa4AESfMeLGcZyw?typeid=9 （以上 2026-11-20 開原頁核對）",
  "beyond_curriculum": false,
  "concept": "SC4-ab-safety",
  "variant_group": "SC4-ab-safety2",
  "level": 2,
  "type": "choice",
  "scene": "阿哲在家看到浴室清潔劑的標籤寫著「強酸，小心使用」。",
  "stem": "如果不小心沾到皮膚，第一件事應該怎麼做？",
  "options": [
   "立刻用大量清水沖洗",
   "塗上肥皂水中和",
   "等它自己乾掉",
   "用衛生紙擦一擦就好"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "mix",
   "wait",
   "wipe"
  ],
  "option_why": [
   null,
   "不要自己亂加別的東西。",
   "等待會讓皮膚受傷更嚴重。",
   "擦不乾淨，皮膚可能受傷。"
  ],
  "hints": [
   "第1層：強酸會傷害皮膚。",
   "第2層：要讓強酸越快離開皮膚越好。",
   "第3層：先刪掉一個：等它自己乾掉，皮膚會比較安全嗎？"
  ],
  "explanation": "強酸或強鹼有強烈的腐蝕性，使用時要戴手套；沾到皮膚要立刻用大量清水沖洗，並盡快就醫。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-207",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變（單元名稱依課程計畫，待查證）",
  "node": 1033,
  "source_ref": "翰林 四上 自然 三、物質變變變（3-3 酸與鹼對物質的影響）（同主題原創，非課文題）",
  "curriculum_code": [
   "自然:INe-Ⅱ-4",
   "自然:pe-Ⅱ-2"
  ],
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.115–116 INe-Ⅱ-4",
  "explain_source": "衛生福利部疾病管制署新聞稿〈盛裝稀釋漂白水的容器請詳細標示，避免誤食〉（2003-05-16）：「使用漂白水清潔居家環境時，要保持通風並且避免與其他酸性清潔劑（例如鹽酸、浴廁清潔劑）混合使用，以免產生有毒之氯氣。」https://www.cdc.gov.tw/Bulletin/Detail/tgDLgTbEa4AESfMeLGcZyw?typeid=9 ；環境部化學物質管理署 化學知識地圖〈家庭清潔用品不能亂混合〉（發布日期 111-01-02）：「氯系漂白水與鹽酸混用會產生氯氣，造成眼、鼻、肺不適」「切勿同時使用含有氯的清潔劑（或漂白劑）和酸性產品」https://topic.moenv.gov.tw/chemiknowledgemap/cp-710-12758-7c7e9-5.html （以上 2026-11-20 開原頁核對）",
  "beyond_curriculum": false,
  "concept": "SC4-ab-safety",
  "variant_group": "SC4-ab-safety2",
  "level": 3,
  "type": "choice",
  "scene": "大掃除時，阿咕想把漂白水和浴廁清潔劑倒在一起，覺得會洗得更乾淨。",
  "stem": "這樣做對不對？",
  "options": [
   "對，越混越乾淨",
   "不對，可能產生有毒氣體",
   "對，只要戴口罩就好",
   "不對，只是很浪費而已"
  ],
  "answer": 1,
  "option_tags": [
   "myth",
   "ok",
   "mask",
   "waste-only"
  ],
  "option_why": [
   "混合不會比較乾淨，還很危險。",
   null,
   "有毒氣體很危險，口罩擋不住。",
   "不只是浪費，還會產生有毒氣體。"
  ],
  "hints": [
   "第1層：清潔劑不能隨便混在一起。",
   "第2層：漂白水含氯，浴廁清潔劑常是酸性。",
   "第3層：先刪掉一個：混在一起真的會比較乾淨嗎？"
  ],
  "explanation": "漂白水（含氯）和酸性的清潔劑混在一起，會產生有毒的氯氣。清潔劑要照標示單獨使用，不可以混合。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-208",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變（單元名稱依課程計畫，待查證）",
  "node": 1033,
  "source_ref": "翰林 四上 自然 三、物質變變變（3-3 酸與鹼對物質的影響）（同主題原創，非課文題）",
  "curriculum_code": "自然:INe-Ⅱ-4",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.115–116 INe-Ⅱ-4",
  "explain_source": "國家教育研究院愛學網〈利用指示劑及工具可檢測水溶液的酸鹼性質〉（台中市政府教育局製作）講稿，https://stv.naer.edu.tw/watch/297492 （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SC4-ab-color",
  "variant_group": "SC4-ab-color",
  "level": 1,
  "type": "choice",
  "scene": "阿哲在一杯白醋裡滴進紫色高麗菜汁。",
  "stem": "白醋的顏色會變得怎樣？",
  "options": [
   "偏紅色",
   "偏紫色",
   "偏藍綠色"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "neutral",
   "base"
  ],
  "option_why": [
   null,
   "偏紫色表示中性，白醋不是中性。",
   "偏藍綠色表示鹼性，白醋是酸性。"
  ],
  "hints": [
   "第1層：白醋是酸性還是鹼性？",
   "第2層：白醋是酸性的。",
   "第3層：紫色高麗菜汁遇到酸性會偏向哪一種顏色？"
  ],
  "explanation": "白醋是酸性，滴入紫色高麗菜汁後會偏紅色。",
  "image_prompt": null,
  "uses": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-209",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變（單元名稱依課程計畫，待查證）",
  "node": 1033,
  "source_ref": "翰林 四上 自然 三、物質變變變（3-3 酸與鹼對物質的影響）（同主題原創，非課文題）",
  "curriculum_code": "自然:INe-Ⅱ-4",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.115–116 INe-Ⅱ-4",
  "explain_source": "國家教育研究院愛學網〈利用指示劑及工具可檢測水溶液的酸鹼性質〉（台中市政府教育局製作）講稿，https://stv.naer.edu.tw/watch/297492 （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SC4-ab-color",
  "variant_group": "SC4-ab-color",
  "level": 1,
  "type": "choice",
  "scene": "阿咕在一杯肥皂水裡滴進紫色高麗菜汁。",
  "stem": "肥皂水的顏色會變得怎樣？",
  "options": [
   "偏紅色",
   "偏紫色",
   "偏藍綠色"
  ],
  "answer": 2,
  "option_tags": [
   "acid",
   "neutral",
   "ok"
  ],
  "option_why": [
   "偏紅色表示酸性，肥皂水不是酸性。",
   "偏紫色表示中性，肥皂水不是中性。",
   null
  ],
  "hints": [
   "第1層：肥皂水是酸性還是鹼性？",
   "第2層：肥皂水是鹼性的。",
   "第3層：紫色高麗菜汁遇到鹼性會偏向哪一種顏色？"
  ],
  "explanation": "肥皂水是鹼性，滴入紫色高麗菜汁後會偏藍綠色。",
  "image_prompt": null,
  "uses": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-210",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變（單元名稱依課程計畫，待查證）",
  "node": 1033,
  "source_ref": "翰林 四上 自然 三、物質變變變（3-3 酸與鹼對物質的影響）（同主題原創，非課文題）",
  "curriculum_code": "自然:INe-Ⅱ-4",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.115–116 INe-Ⅱ-4",
  "explain_source": "國家教育研究院愛學網〈利用指示劑及工具可檢測水溶液的酸鹼性質〉（台中市政府教育局製作）講稿，https://stv.naer.edu.tw/watch/297492 （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SC4-ab-color",
  "variant_group": "SC4-ab-color2",
  "level": 2,
  "type": "choice",
  "scene": "阿哲把紫色高麗菜汁倒進一杯糖水，攪一攪。",
  "stem": "糖水最後會是什麼顏色？",
  "options": [
   "偏紅色",
   "偏紫色",
   "偏藍綠色"
  ],
  "answer": 1,
  "option_tags": [
   "acid",
   "ok",
   "base"
  ],
  "option_why": [
   "糖水是甜的，不是酸性。",
   null,
   "糖水不是鹼性。"
  ],
  "hints": [
   "第1層：糖水嘗起來是甜的，不是酸的。",
   "第2層：糖水是中性的。",
   "第3層：中性時，菜汁的顏色會怎樣？"
  ],
  "explanation": "糖水是中性，滴入紫色高麗菜汁後仍然偏紫色，和菜汁原本的顏色差不多。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-211",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變（單元名稱依課程計畫，待查證）",
  "node": 1033,
  "source_ref": "翰林 四上 自然 三、物質變變變（3-3 酸與鹼對物質的影響）（同主題原創，非課文題）",
  "curriculum_code": "自然:INe-Ⅱ-4",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.115–116 INe-Ⅱ-4",
  "explain_source": "國家教育研究院愛學網〈利用指示劑及工具可檢測水溶液的酸鹼性質〉（台中市政府教育局製作）講稿，https://stv.naer.edu.tw/watch/297492 （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SC4-ab-color",
  "variant_group": "SC4-ab-color2",
  "level": 3,
  "type": "choice",
  "scene": "阿咕把紫色高麗菜汁滴進一杯不知名的液體，液體變成偏藍綠色。",
  "stem": "這杯液體最可能是哪一種？",
  "options": [
   "檸檬汁",
   "汽水",
   "小蘇打水",
   "食鹽水"
  ],
  "answer": 2,
  "option_tags": [
   "acid",
   "acid",
   "ok",
   "neutral"
  ],
  "option_why": [
   "檸檬汁是酸性，會偏紅色。",
   "汽水是酸性，會偏紅色。",
   null,
   "食鹽水是中性，會偏紫色。"
  ],
  "hints": [
   "第1層：偏藍綠色表示什麼性質？",
   "第2層：偏藍綠色表示鹼性。",
   "第3層：四個選項裡，哪一個是鹼性？"
  ],
  "explanation": "紫色高麗菜汁遇鹼性會偏藍綠色。小蘇打水是鹼性；檸檬汁、汽水是酸性，食鹽水是中性。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-212",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變（單元名稱依課程計畫，待查證）",
  "node": 1033,
  "source_ref": "翰林 四上 自然 三、物質變變變（3-3 酸與鹼對物質的影響）（同主題原創，非課文題）",
  "curriculum_code": [
   "自然:INe-Ⅱ-4",
   "自然:pa-Ⅱ-1"
  ],
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.115–116 INe-Ⅱ-4",
  "explain_source": "國家教育研究院愛學網〈利用指示劑及工具可檢測水溶液的酸鹼性質〉（台中市政府教育局製作）講稿，https://stv.naer.edu.tw/watch/297492 （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SC4-ab-classify",
  "variant_group": "SC4-ab-classify",
  "level": 2,
  "type": "multi",
  "scene": "阿哲要把酸性的水溶液放進紅色籃子。",
  "stem": "下面哪些是酸性的？（可以選不只一個）",
  "options": [
   "檸檬汁",
   "肥皂水",
   "乳酸飲料",
   "食鹽水"
  ],
  "answer": [
   0,
   2
  ],
  "option_tags": [
   "ok",
   "base",
   "ok",
   "neutral"
  ],
  "option_why": [
   null,
   "肥皂水是鹼性。",
   null,
   "食鹽水是中性。"
  ],
  "hints": [
   "第1層：酸性的東西常有酸味。",
   "第2層：一杯一杯想：滴進紫色高麗菜汁會偏紅色嗎？",
   "第3層：中性和鹼性的都不能放進紅色籃子。"
  ],
  "explanation": "檸檬汁、乳酸飲料是酸性；肥皂水是鹼性，食鹽水是中性。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-213",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變（單元名稱依課程計畫，待查證）",
  "node": 1033,
  "source_ref": "翰林 四上 自然 三、物質變變變（3-3 酸與鹼對物質的影響）（同主題原創，非課文題）",
  "curriculum_code": [
   "自然:INe-Ⅱ-4",
   "自然:pa-Ⅱ-1"
  ],
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.115–116 INe-Ⅱ-4",
  "explain_source": "國家教育研究院愛學網〈利用指示劑及工具可檢測水溶液的酸鹼性質〉（台中市政府教育局製作）講稿，https://stv.naer.edu.tw/watch/297492 （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SC4-ab-classify",
  "variant_group": "SC4-ab-classify",
  "level": 2,
  "type": "choice",
  "scene": "阿咕做好一張酸鹼分類表，分成酸性、中性、鹼性三欄。",
  "stem": "「石灰水」要放進哪一欄？",
  "options": [
   "酸性",
   "中性",
   "鹼性"
  ],
  "answer": 2,
  "option_tags": [
   "acid",
   "neutral",
   "ok"
  ],
  "option_why": [
   "石灰水不是酸性。",
   "石灰水不是中性。",
   null
  ],
  "hints": [
   "第1層：可以用紫色高麗菜汁來檢驗。",
   "第2層：石灰水滴進紫色高麗菜汁，會偏藍綠色。",
   "第3層：偏藍綠色表示哪一種性質？"
  ],
  "explanation": "石灰水和肥皂水、小蘇打水一樣是鹼性，加紫色高麗菜汁會偏藍綠色。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-214",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變（單元名稱依課程計畫，待查證）",
  "node": 1033,
  "source_ref": "翰林 四上 自然 三、物質變變變（3-3 酸與鹼對物質的影響）（同主題原創，非課文題）",
  "curriculum_code": [
   "自然:INe-Ⅱ-4",
   "自然:pa-Ⅱ-1"
  ],
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.115–116 INe-Ⅱ-4",
  "explain_source": "國家教育研究院愛學網〈利用指示劑及工具可檢測水溶液的酸鹼性質〉（台中市政府教育局製作）講稿，https://stv.naer.edu.tw/watch/297492 （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SC4-ab-classify",
  "variant_group": "SC4-ab-classify2",
  "level": 2,
  "type": "choice",
  "scene": "阿哲依照酸鹼性，把四杯水溶液分組，其中三杯是同一類。",
  "stem": "哪一杯和其他三杯不同類？",
  "options": [
   "白醋",
   "汽水",
   "檸檬汁",
   "小蘇打水"
  ],
  "answer": 3,
  "option_tags": [
   "acid",
   "acid",
   "acid",
   "ok"
  ],
  "option_why": [
   "白醋是酸性，和汽水同一類。",
   "汽水是酸性，和白醋同一類。",
   "檸檬汁是酸性，和白醋同一類。",
   null
  ],
  "hints": [
   "第1層：先想一想每一杯是酸性、中性還是鹼性。",
   "第2層：有三杯是酸性。",
   "第3層：先刪掉一個：白醋是酸性還是鹼性？"
  ],
  "explanation": "白醋、汽水、檸檬汁都是酸性；小蘇打水是鹼性，和其他三杯不同類。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-215",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變（單元名稱依課程計畫，待查證）",
  "node": 1033,
  "source_ref": "翰林 四上 自然 三、物質變變變（3-3 酸與鹼對物質的影響）（同主題原創，非課文題）",
  "curriculum_code": [
   "自然:INe-Ⅱ-4",
   "自然:pa-Ⅱ-1"
  ],
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.115–116 INe-Ⅱ-4",
  "explain_source": "國家教育研究院愛學網〈利用指示劑及工具可檢測水溶液的酸鹼性質〉（台中市政府教育局製作）講稿，https://stv.naer.edu.tw/watch/297492 （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SC4-ab-classify",
  "variant_group": "SC4-ab-classify2",
  "level": 3,
  "type": "order",
  "scene": "阿咕在三杯水溶液裡滴進紫色高麗菜汁，要把結果記錄在表格上：酸性欄、中性欄、鹼性欄。",
  "stem": "請依照「酸性、中性、鹼性」的順序，排出三杯水溶液。",
  "options": [
   "食鹽水",
   "肥皂水",
   "白醋"
  ],
  "answer": [
   2,
   0,
   1
  ],
  "option_tags": null,
  "option_why": null,
  "hints": [
   "第1層：先找出酸性的那一杯。",
   "第2層：哪一杯滴進菜汁會偏紅色？",
   "第3層：排好後檢查：偏紅、偏紫、偏藍綠，有沒有照順序？"
  ],
  "explanation": "白醋是酸性（偏紅色）、食鹽水是中性（偏紫色）、肥皂水是鹼性（偏藍綠色）。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-216",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變（單元名稱依課程計畫，待查證）",
  "node": 1033,
  "source_ref": "翰林 四上 自然 三、物質變變變（3-3 酸與鹼對物質的影響）（同主題原創，非課文題）",
  "curriculum_code": "自然:INe-Ⅱ-4",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.115–116 INe-Ⅱ-4",
  "explain_source": "課綱 INe-Ⅱ-4 說明 4-2「觀察以花卉、菜葉所萃取的汁液接觸酸鹼而變色」（p.115–116）；國家教育研究院愛學網〈利用指示劑及工具可檢測水溶液的酸鹼性質〉（台中市政府教育局製作）講稿 https://stv.naer.edu.tw/watch/297492 （2026-11-20 開原頁核對）；嘉義縣古民國小 114 學年度四年級自然課程計畫（翰林版 4 上）3-3 注意事項 https://course.cyc.edu.tw/upfile/course114/sub1/15922335256176337.pdf （2026-11-20 下載抽字）",
  "beyond_curriculum": false,
  "concept": "SC4-ab-plant",
  "variant_group": "SC4-ab-plant",
  "level": 2,
  "type": "choice",
  "scene": "老師問：「如果不知道液體能不能吃、能不能聞、能不能摸，要怎麼知道它的酸鹼性？」",
  "stem": "哪一種方法最方便又安全？",
  "options": [
   "滴入菜汁看顏色",
   "用舌頭嘗一嘗",
   "用手指摸一摸",
   "湊近鼻子聞一聞"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "taste",
   "touch",
   "smell"
  ],
  "option_why": [
   null,
   "不明液體不能嘗。",
   "不明液體可能傷害皮膚。",
   "不明液體的氣味可能有害。"
  ],
  "hints": [
   "第1層：題目說不能吃、不能聞、不能摸。",
   "第2層：不能用舌頭、鼻子和手，還能用身體的哪裡觀察？",
   "第3層：先刪掉一個：不明的液體可以用舌頭嘗嗎？"
  ],
  "explanation": "不能嘗、聞、摸的時候，可以滴入紫色高麗菜汁等菜汁，用眼睛看顏色變化，最方便又安全。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-217",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變（單元名稱依課程計畫，待查證）",
  "node": 1033,
  "source_ref": "翰林 四上 自然 三、物質變變變（3-3 酸與鹼對物質的影響）（同主題原創，非課文題）",
  "curriculum_code": "自然:INe-Ⅱ-4",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.115–116 INe-Ⅱ-4",
  "explain_source": "國家教育研究院愛學網〈利用指示劑及工具可檢測水溶液的酸鹼性質〉（台中市政府教育局製作）講稿，https://stv.naer.edu.tw/watch/297492 （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SC4-ab-plant",
  "variant_group": "SC4-ab-plant",
  "level": 3,
  "type": "multi",
  "scene": "阿哲想找其他植物來代替紫色高麗菜，做酸鹼變色的實驗。",
  "stem": "下面哪些植物的汁液，也可以用來看酸鹼變色？（可以選不只一個）",
  "options": [
   "黑豆",
   "紅鳳菜葉",
   "白米飯",
   "玫瑰花瓣"
  ],
  "answer": [
   0,
   1,
   3
  ],
  "option_tags": [
   "ok",
   "ok",
   "no-color",
   "ok"
  ],
  "option_why": [
   null,
   null,
   "白米飯沒有顏色明顯的汁液，看不出顏色變化。",
   null
  ],
  "hints": [
   "第1層：要用的植物汁液要有顏色。",
   "第2層：顏色深的花瓣、菜葉、豆子常可以用。",
   "第3層：一個一個想：它的汁液有沒有明顯的顏色？"
  ],
  "explanation": "黑豆、葡萄、紅鳳菜葉、玫瑰花瓣的汁液都有顏色，也可以用來檢測酸鹼性；白米飯沒有顏色明顯的汁液，不適合用。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-218",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變（單元名稱依課程計畫，待查證）",
  "node": 1033,
  "source_ref": "翰林 四上 自然 三、物質變變變（3-3 酸與鹼對物質的影響）（同主題原創，非課文題）",
  "curriculum_code": "自然:INe-Ⅱ-4",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.115–116 INe-Ⅱ-4",
  "explain_source": "課綱 INe-Ⅱ-4 說明 4-1、4-2（p.115–116）",
  "beyond_curriculum": false,
  "concept": "SC4-ab-change",
  "variant_group": "SC4-ab-plant",
  "level": 2,
  "type": "choice",
  "scene": "阿咕看到紫色的菜汁一滴進白醋，馬上變成紅紅的顏色。",
  "stem": "這個現象說明了什麼？",
  "options": [
   "菜汁壞掉了",
   "物質接觸酸鹼會改變",
   "白醋被染成紫色",
   "顏色變化是偶然的"
  ],
  "answer": 1,
  "option_tags": [
   "spoil",
   "ok",
   "wrong-color",
   "random"
  ],
  "option_why": [
   "菜汁沒有壞，是遇到酸性變色。",
   null,
   "白醋變成偏紅色，不是紫色。",
   "每次遇到酸性都會變紅，不是偶然。"
  ],
  "hints": [
   "第1層：菜汁原本是什麼顏色？",
   "第2層：滴進酸性的白醋後變色了。",
   "第3層：先刪掉一個：每次滴進白醋都會變紅，是偶然的嗎？"
  ],
  "explanation": "花卉、菜葉的汁液接觸酸鹼會變色，說明物質會因為接觸不同的環境而改變。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-219",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變（單元名稱依課程計畫，待查證）",
  "node": 1033,
  "source_ref": "翰林 四上 自然 三、物質變變變（3-3 酸與鹼對物質的影響）（同主題原創，非課文題）",
  "curriculum_code": "自然:INe-Ⅱ-4",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.115–116 INe-Ⅱ-4",
  "explain_source": "國家教育研究院愛學網〈利用指示劑及工具可檢測水溶液的酸鹼性質〉（台中市政府教育局製作）講稿，https://stv.naer.edu.tw/watch/297492 （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SC4-ab-life",
  "variant_group": "SC4-ab-life",
  "level": 2,
  "type": "choice",
  "scene": "阿哲看到爸爸戴上手套，用酸性清潔劑刷馬桶。",
  "stem": "爸爸用酸性清潔劑，主要是為了什麼？",
  "options": [
   "把馬桶染成紅色",
   "讓水流得比較快",
   "去除馬桶的汙垢",
   "讓馬桶變香香的"
  ],
  "answer": 2,
  "option_tags": [
   "color",
   "flow",
   "ok",
   "smell"
  ],
  "option_why": [
   "清潔劑不是用來染色的。",
   "清潔劑不會讓水流變快。",
   null,
   "去除汙垢才是主要用途。"
  ],
  "hints": [
   "第1層：想一想：馬桶刷完以後，和刷以前有什麼不一樣？",
   "第2層：酸性清潔劑可以對付什麼？",
   "第3層：先刪掉一個：清潔劑是拿來染色的嗎？"
  ],
  "explanation": "生活中會利用酸性的清潔劑去除馬桶的汙垢。使用時要戴手套，也不可以和漂白水混用。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-220",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變（單元名稱依課程計畫，待查證）",
  "node": 1033,
  "source_ref": "翰林 四上 自然 三、物質變變變（3-3 酸與鹼對物質的影響）（同主題原創，非課文題）",
  "curriculum_code": "自然:INe-Ⅱ-4",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.115–116 INe-Ⅱ-4",
  "explain_source": "國家教育研究院愛學網〈利用指示劑及工具可檢測水溶液的酸鹼性質〉（台中市政府教育局製作）講稿，https://stv.naer.edu.tw/watch/297492 （2026-11-20 查詢）；嘉義縣古民國小 114 學年度四年級自然課程計畫（翰林版 4 上）3-3 活動一、二與注意事項，https://course.cyc.edu.tw/upfile/course114/sub1/15922335256176337.pdf （2026-11-20 下載抽字）",
  "beyond_curriculum": false,
  "concept": "SC4-ab-life",
  "variant_group": "SC4-ab-life",
  "level": 2,
  "type": "choice",
  "scene": "阿咕要做紫色高麗菜汁。大人已經幫忙把菜切成細絲，接下來的步驟有：用熱水浸泡或加熱、等冷卻後過濾、把菜汁倒進杯子、寫紀錄。",
  "stem": "哪一個步驟最需要請大人幫忙？",
  "options": [
   "把菜汁倒進杯子",
   "在紙上寫紀錄",
   "等冷卻後過濾",
   "用熱水浸泡或加熱"
  ],
  "answer": 3,
  "option_tags": [
   "safe",
   "safe",
   "safe",
   "ok"
  ],
  "option_why": [
   "冷卻後倒菜汁比較安全。",
   "寫紀錄不會有危險。",
   "已經冷卻了，過濾比較安全。",
   null
  ],
  "hints": [
   "第1層：想一想每個步驟可能有什麼危險。",
   "第2層：看看每個步驟，會用到什麼東西？",
   "第3層：先刪掉一個：寫紀錄會有危險嗎？"
  ],
  "explanation": "做紫色高麗菜汁要用熱水浸泡或加熱，可能燙傷，要請大人幫忙；等汁液冷卻後再過濾使用。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-221",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變（單元名稱依課程計畫，待查證）",
  "node": 1033,
  "source_ref": "翰林 四上 自然 三、物質變變變（3-3 酸與鹼對物質的影響）（同主題原創，非課文題）",
  "curriculum_code": [
   "自然:INe-Ⅱ-4",
   "自然:pe-Ⅱ-2"
  ],
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.115–116 INe-Ⅱ-4",
  "explain_source": "國家教育研究院愛學網〈利用指示劑及工具可檢測水溶液的酸鹼性質〉（台中市政府教育局製作）講稿，https://stv.naer.edu.tw/watch/297492 （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SC4-ab-fair",
  "variant_group": "SC4-ab-fair",
  "level": 3,
  "type": "choice",
  "scene": "阿哲準備了白醋、糖水、肥皂水三杯，要滴進紫色高麗菜汁比較顏色。",
  "stem": "為了比較公平，菜汁要怎麼滴？",
  "options": [
   "每杯滴一樣多",
   "白醋滴最多",
   "肥皂水不用滴",
   "隨便滴多少都好"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "unequal",
   "missing",
   "random"
  ],
  "option_why": [
   null,
   "滴的量不同，顏色深淺會不同。",
   "沒滴菜汁就看不出變化。",
   "量不同就不能公平比較。"
  ],
  "hints": [
   "第1層：要比較的是三杯水溶液的不同。",
   "第2層：想一想：賽跑要公平，起跑線要怎麼畫？",
   "第3層：先刪掉一個：沒滴菜汁，看得出顏色變化嗎？"
  ],
  "explanation": "要公平比較，三杯都要滴入等量的紫色高麗菜汁，只讓水溶液不同，才看得出顏色變化是水溶液造成的。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-222",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變（單元名稱依課程計畫，待查證）",
  "node": 1033,
  "source_ref": "翰林 四上 自然 三、物質變變變（3-3 酸與鹼對物質的影響）（同主題原創，非課文題）",
  "curriculum_code": [
   "自然:INe-Ⅱ-4",
   "自然:pe-Ⅱ-2"
  ],
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.115–116 INe-Ⅱ-4",
  "explain_source": "國家教育研究院愛學網〈利用指示劑及工具可檢測水溶液的酸鹼性質〉（台中市政府教育局製作）講稿，https://stv.naer.edu.tw/watch/297492 （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SC4-ab-fair",
  "variant_group": "SC4-ab-fair",
  "level": 3,
  "type": "choice",
  "scene": "阿咕想知道菜汁滴進液體後有沒有變色，所以另外準備一杯純水，也滴進同樣多的菜汁。",
  "stem": "準備這杯純水有什麼用？",
  "options": [
   "讓實驗多一杯比較好看",
   "當作比較顏色的標準",
   "讓菜汁變得更紅",
   "可以拿來喝"
  ],
  "answer": 1,
  "option_tags": [
   "decor",
   "ok",
   "wrong-color",
   "drink"
  ],
  "option_why": [
   "多一杯不是為了好看。",
   null,
   "純水是中性，不會讓菜汁變紅。",
   "實驗用的杯子裡的東西不能喝。"
  ],
  "hints": [
   "第1層：純水是中性的。",
   "第2層：中性時菜汁偏紫色，幾乎不變。",
   "第3層：先刪掉一個：實驗杯子裡的東西可以喝嗎？"
  ],
  "explanation": "純水是中性，滴入菜汁後仍偏紫色，可以當作比較的標準，看其他杯有沒有變紅或變藍綠。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-223",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變（單元名稱依課程計畫，待查證）",
  "node": 1033,
  "source_ref": "翰林 四上 自然 三、物質變變變（3-3 酸與鹼對物質的影響）（同主題原創，非課文題；第 8 章 S1 在地情境）",
  "curriculum_code": "自然:INe-Ⅱ-4",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.115–116 INe-Ⅱ-4",
  "explain_source": "國家教育研究院愛學網〈利用指示劑及工具可檢測水溶液的酸鹼性質〉（台中市政府教育局製作）講稿，https://stv.naer.edu.tw/watch/297492 （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SC4-ab-classify",
  "variant_group": "SC4-ab-classify",
  "level": 1,
  "type": "choice",
  "scene": "美濃的菸樓阿婆說：「醋和小蘇打水，一個是酸性，一個是鹼性。」",
  "stem": "哪一個是鹼性？",
  "options": [
   "醋",
   "小蘇打水",
   "兩個都是中性"
  ],
  "answer": 1,
  "option_tags": [
   "acid",
   "ok",
   "neutral"
  ],
  "option_why": [
   "醋是酸性，吃起來酸酸的。",
   null,
   "阿婆說一個酸性、一個鹼性，不是中性。"
  ],
  "hints": [
   "第1層：想一想醋吃起來是什麼味道。",
   "第2層：有酸味的醋，是哪一種性質？",
   "第3層：先刪掉一個：阿婆說它們是中性嗎？"
  ],
  "explanation": "醋是酸性，小蘇打水是鹼性。滴進紫色高麗菜汁，醋會偏紅色，小蘇打水會偏藍綠色。",
  "image_prompt": null,
  "uses": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": false,
  "reviewer": "",
  "reviewed_at": ""
 },
 {
  "id": "SO4-1043-001",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-3 家鄉的多元語言與命名",
  "node": 1043,
  "source_ref": "翰林 四上 社會 4-3 家鄉的多元語言與命名（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 2b-Ⅱ-2"
  ],
  "explain_status": "verified",
  "explain_source": "國家語言發展法第 3 條「本法所稱國家語言，指臺灣各固有族群使用之自然語言及臺灣手語。」（全國法規資料庫）https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=H0170143 （2026-11-20 開原頁核對）；臺北市 114 學年度四年級第一學期社會領域課程計畫（翰林）第 4 單元第三課 活動一「生活中的不同語言」 https://tten.tp.edu.tw/Login/Downment?grade=4&spid=7349b91b-c5d9-446a-9ab0-fe5586d968c7&subject=Society （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SO4-lang-diverse",
  "variant_group": "SO4-lang-diverse",
  "level": 1,
  "type": "choice",
  "scene": "阿咕在高雄的市場，聽到攤販用好幾種語言和客人聊天。",
  "stem": "這個情形說明了什麼？",
  "options": [
   "每個人都只會說國語",
   "家鄉生活中有多種語言",
   "市場規定只能說台語",
   "攤販不想和客人說話"
  ],
  "answer": 1,
  "option_tags": [
   "one-lang",
   "ok",
   "rule",
   "unrelated"
  ],
  "option_why": [
   "阿咕聽到的不只一種語言。",
   "",
   "市場沒有這種規定。",
   "攤販正在和客人聊天。"
  ],
  "hints": [
   "第1層：攤販說的語言只有一種嗎？",
   "第2層：想一想，家鄉的人來自不同族群。",
   "第3層：先刪掉一個：攤販是在和客人聊天，還是不想說話？"
  ],
  "explanation": "家鄉住著不同族群的人，生活中常常能聽到好幾種語言，這就是語言的多元。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1043-002",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-3 家鄉的多元語言與命名",
  "node": 1043,
  "source_ref": "翰林 四上 社會 4-3 家鄉的多元語言與命名（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 3b-Ⅱ-1",
   "社會 2a-Ⅱ-1"
  ],
  "explain_status": "secondary",
  "explain_source": "臺北市 114 學年度四年級第一學期社會領域課程計畫（翰林）第 4 單元第三課 活動一「生活中的不同語言」、活動二「不同的命名方式」 https://tten.tp.edu.tw/Login/Downment?grade=4&spid=7349b91b-c5d9-446a-9ab0-fe5586d968c7&subject=Society （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SO4-lang-diverse",
  "variant_group": "SO4-lang-diverse",
  "level": 2,
  "type": "multi",
  "scene": "阿哲想調查家鄉的人會說哪些語言。",
  "stem": "下面哪些是合適的調查方法？（可以選不只一個）",
  "options": [
   "憑自己的感覺隨便猜",
   "訪問家人和鄰居",
   "觀察市場裡的交談",
   "注意社區的廣播和標示"
  ],
  "answer": [
   1,
   2,
   3
  ],
  "option_tags": [
   "guess",
   "ok",
   "ok",
   "ok"
  ],
  "option_why": [
   "用猜的沒有根據，不算調查。",
   "",
   "",
   ""
  ],
  "hints": [
   "第1層：調查要有根據。",
   "第2層：想一想：要知道別人會說什麼話，去哪裡才聽得到？",
   "第3層：一個一個想：用這個方法，能找到真正的資料嗎？"
  ],
  "explanation": "訪問家人和鄰居、觀察市場裡的交談、注意社區的廣播和標示，都能找到有根據的資料；憑感覺猜沒有根據，不是調查。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1043-003",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-3 家鄉的多元語言與命名",
  "node": 1043,
  "source_ref": "翰林 四上 社會 4-3 家鄉的多元語言與命名（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 Aa-Ⅱ-2",
   "社會 1a-Ⅱ-3"
  ],
  "explain_status": "verified",
  "explain_source": "國家語言發展法第 4 條「國家語言一律平等，國民使用國家語言應不受歧視或限制。」國家語言發展法（全國法規資料庫）https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=H0170143 （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SO4-lang-law",
  "variant_group": "SO4-lang-law",
  "level": 1,
  "type": "choice",
  "scene": "老師介紹《國家語言發展法》。",
  "stem": "依照這個法律，各種國家語言之間是什麼關係？",
  "options": [
   "只能選一種",
   "一律平等",
   "國語最重要",
   "人多的優先"
  ],
  "answer": 1,
  "option_tags": [
   "only-one",
   "ok",
   "rank",
   "majority"
  ],
  "option_why": [
   "可以學、可以用多種國家語言。",
   "",
   "法律沒有把哪一種語言排第一。",
   "法律沒有說人多的語言優先。"
  ],
  "hints": [
   "第1層：法律有沒有把語言排名次？",
   "第2層：使用國家語言不應該受到歧視。",
   "第3層：先刪掉一個：法律有說人多的語言優先嗎？"
  ],
  "explanation": "《國家語言發展法》第 4 條寫著：國家語言一律平等，國民使用國家語言應不受歧視或限制。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1043-004",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-3 家鄉的多元語言與命名",
  "node": 1043,
  "source_ref": "翰林 四上 社會 4-3 家鄉的多元語言與命名（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 Aa-Ⅱ-2",
   "社會 1a-Ⅱ-3"
  ],
  "explain_status": "verified",
  "explain_source": "國家語言發展法第 3 條「本法所稱國家語言，指臺灣各固有族群使用之自然語言及臺灣手語。」https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=H0170143 ；原住民族語言發展法第 1 條「原住民族語言為國家語言……」https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0130037 ；客家基本法第 3 條「客語為國家語言之一，與各族群語言平等。」https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0140005 （以上全國法規資料庫，2026-11-20 開原頁核對）",
  "beyond_curriculum": false,
  "concept": "SO4-lang-law",
  "variant_group": "SO4-lang-law",
  "level": 3,
  "type": "multi",
  "scene": "阿咕在讀《國家語言發展法》第 3 條。",
  "stem": "下面哪些屬於國家語言？（可以選不只一個）",
  "options": [
   "臺灣手語",
   "英語",
   "客語",
   "原住民族語言"
  ],
  "answer": [
   0,
   2,
   3
  ],
  "option_tags": [
   "ok",
   "foreign",
   "ok",
   "ok"
  ],
  "option_why": [
   "",
   "英語不是臺灣固有族群的語言。",
   "",
   ""
  ],
  "hints": [
   "第1層：第 3 條說的是臺灣各固有族群的語言，還特別加上一種。",
   "第2層：一個一個想：這是不是臺灣本來就有的族群說的話？",
   "第3層：一個一個對照第 3 條的兩個部分。"
  ],
  "explanation": "國家語言是臺灣各固有族群使用的自然語言，再加上臺灣手語。客語、原住民族語言（族語）都是；英語是外國語言，不屬於國家語言。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1043-005",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-3 家鄉的多元語言與命名",
  "node": 1043,
  "source_ref": "翰林 四上 社會 4-3 家鄉的多元語言與命名（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 Aa-Ⅱ-2",
   "社會 1a-Ⅱ-3"
  ],
  "explain_status": "verified",
  "explain_source": "國家語言發展法第 9 條第 2 項「中央教育主管機關應於國民基本教育各階段，將國家語言列為部定課程。」國家語言發展法（全國法規資料庫）https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=H0170143 （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SO4-lang-law",
  "variant_group": "SO4-lang-law",
  "level": 2,
  "type": "choice",
  "scene": "阿哲每週都有一節本土語文課。",
  "stem": "依照《國家語言發展法》，學校為什麼要教國家語言？",
  "options": [
   "只有國中才可以學",
   "只是下課的遊戲",
   "法律規定列為正式課程",
   "學校規定不能說國語"
  ],
  "answer": 2,
  "option_tags": [
   "wrong-stage",
   "not-course",
   "ok",
   "ban"
  ],
  "option_why": [
   "國民基本教育各階段都要教。",
   "本土語文是正式課程。",
   "",
   "學校沒有禁止說國語。"
  ],
  "hints": [
   "第1層：這和法律第 9 條有關。",
   "第2層：國小也屬於國民基本教育。",
   "第3層：先刪掉一個：國小可以學國家語言嗎？"
  ],
  "explanation": "《國家語言發展法》第 9 條規定，國民基本教育各階段都要把國家語言列為部定課程（全國統一規定的正式課程），所以國小有本土語文課。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1043-006",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-3 家鄉的多元語言與命名",
  "node": 1043,
  "source_ref": "翰林 四上 社會 4-3 家鄉的多元語言與命名（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 Aa-Ⅱ-2",
   "社會 1a-Ⅱ-3"
  ],
  "explain_status": "verified",
  "explain_source": "國家語言發展法第 11 條「國民參與政府機關（構）行政、立法及司法程序時，得使用其選擇之國家語言。」國家語言發展法（全國法規資料庫）https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=H0170143 （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SO4-lang-law",
  "variant_group": "SO4-lang-law",
  "level": 3,
  "type": "choice",
  "scene": "阿嬤到區公所辦事，她比較習慣說台語。",
  "stem": "依照《國家語言發展法》，哪一個說法正確？",
  "options": [
   "一定要改用英語才行",
   "只能請孫子用寫的",
   "必須先考語言證照",
   "她可以選擇用台語說明"
  ],
  "answer": 3,
  "option_tags": [
   "foreign",
   "write-only",
   "license",
   "ok"
  ],
  "option_why": [
   "英語不是國家語言，也沒有這種規定。",
   "法律沒有限制只能用寫的。",
   "辦事不需要先考語言證照。",
   ""
  ],
  "hints": [
   "第1層：這和法律第 11 條有關。",
   "第2層：第 11 條說：到政府機關辦事，可以用哪些語言？",
   "第3層：先刪掉一個：英語是國家語言嗎？"
  ],
  "explanation": "《國家語言發展法》第 11 條規定，到政府機關辦事時，可以使用自己選擇的國家語言，所以阿嬤可以用台語說明。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1043-007",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-3 家鄉的多元語言與命名",
  "node": 1043,
  "source_ref": "翰林 四上 社會 4-3 家鄉的多元語言與命名（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 2b-Ⅱ-2"
  ],
  "explain_status": "verified",
  "explain_source": "教育部臺灣客語辭典「承蒙你」：表示感謝的口頭語 https://hakkadict.moe.edu.tw/search_result/?id=14752 （2026-12-25 查詢）",
  "beyond_curriculum": false,
  "concept": "SO4-lang-greet",
  "variant_group": "SO4-lang-greet",
  "level": 1,
  "type": "choice",
  "scene": "阿咕幫客家奶奶提菜，奶奶笑著說：「承蒙你。」",
  "stem": "「承蒙你」是什麼意思？",
  "options": [
   "謝謝",
   "再見",
   "對不起",
   "早安"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "bye",
   "sorry",
   "morning"
  ],
  "option_why": [
   "",
   "阿咕幫了忙，奶奶不是在道別。",
   "奶奶沒有做錯事要道歉。",
   "這不是見面打招呼的話。"
  ],
  "hints": [
   "第1層：阿咕幫奶奶做了什麼？",
   "第2層：別人幫忙以後，我們會說什麼？",
   "第3層：先刪掉一個：奶奶是在和阿咕說再見嗎？"
  ],
  "explanation": "教育部臺灣客語辭典：「承蒙你」是表示感謝的話，意思是謝謝你。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1043-008",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-3 家鄉的多元語言與命名",
  "node": 1043,
  "source_ref": "翰林 四上 社會 4-3 家鄉的多元語言與命名（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 2b-Ⅱ-2"
  ],
  "explain_status": "verified",
  "explain_source": "教育部臺灣客語辭典「恁仔細」：謝謝。向對方道謝的用語 https://hakkadict.moe.edu.tw/search_result/?id=5627 （2026-11-20 查詢）；教育部臺灣客語辭典「承蒙你」：謝謝你、感謝你 https://hakkadict.moe.edu.tw/search_result/?id=14752 （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SO4-lang-greet",
  "variant_group": "SO4-lang-greet",
  "level": 2,
  "type": "choice",
  "scene": "阿哲在一座文化園區的牆上，看到兩句話：「恁仔細」和「承蒙你」。",
  "stem": "這兩句都是哪一種語言的道謝說法？",
  "options": [
   "英語",
   "客語",
   "越南語",
   "臺灣手語"
  ],
  "answer": 1,
  "option_tags": [
   "foreign",
   "ok",
   "newimm",
   "sign"
  ],
  "option_why": [
   "英語的謝謝不是這樣寫。",
   "",
   "這兩句不是越南語。",
   "手語用手勢表達，不是這種詞句。"
  ],
  "hints": [
   "第1層：這兩句都是用漢字寫的道謝話。",
   "第2層：這兩句都收在教育部的一本語言辭典裡。",
   "第3層：先刪掉一個：手語是用手勢，還是用寫的字？"
  ],
  "explanation": "「恁仔細」和「承蒙你」都收在教育部臺灣客語辭典，意思都是謝謝，是客語的道謝說法。不同腔調的說法不一樣。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1043-009",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-3 家鄉的多元語言與命名",
  "node": 1043,
  "source_ref": "翰林 四上 社會 4-3 家鄉的多元語言與命名（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 2b-Ⅱ-2"
  ],
  "explain_status": "verified",
  "explain_source": "教育部臺灣台語常用詞辭典「多謝」to-siā（華語：謝謝）；詞彙比較表：臺南混合腔 tor-siā、高雄混合腔 to-siā、鹿港偏泉腔 to-siǎ https://sutian.moe.edu.tw/zh-hant/su/2415/ （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SO4-lang-greet",
  "variant_group": "SO4-lang-greet",
  "level": 2,
  "type": "choice",
  "scene": "阿咕幫鄰居阿伯搬椅子，阿伯用台語說：「多謝（to-siā）。」",
  "stem": "阿伯是在對阿咕表達什麼？",
  "options": [
   "問路",
   "生氣",
   "感謝",
   "道歉"
  ],
  "answer": 2,
  "option_tags": [
   "ask",
   "angry",
   "ok",
   "sorry"
  ],
  "option_why": [
   "阿伯沒有在問地方怎麼走。",
   "阿咕幫了忙，阿伯不會生氣。",
   "",
   "阿伯沒有做錯事要道歉。"
  ],
  "hints": [
   "第1層：阿咕幫阿伯做了什麼？",
   "第2層：受到幫忙以後，通常會說什麼？",
   "第3層：先刪掉一個：阿咕幫了忙，阿伯會生氣嗎？"
  ],
  "explanation": "教育部臺灣台語常用詞辭典：「多謝」（to-siā）就是華語的「謝謝」，阿伯在感謝阿咕幫忙。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1043-010",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-3 家鄉的多元語言與命名",
  "node": 1043,
  "source_ref": "翰林 四上 社會 4-3 家鄉的多元語言與命名（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-2",
   "社會 2b-Ⅱ-2"
  ],
  "explain_status": "verified",
  "explain_source": "客家基本法第 2 條第 3 款「客語：指臺灣通行之四縣、海陸、大埔、饒平、詔安等客家腔調……」、第 3 條「客語為國家語言之一，與各族群語言平等。」https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0140005 （2026-11-20 查詢）；教育部臺灣台語常用詞辭典「多謝」to-siā（華語：謝謝）；詞彙比較表：臺南混合腔 tor-siā、高雄混合腔 to-siā、鹿港偏泉腔 to-siǎ https://sutian.moe.edu.tw/zh-hant/su/2415/ （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SO4-lang-accent",
  "variant_group": "SO4-lang-accent",
  "level": 1,
  "type": "choice",
  "scene": "阿哲在客家文化館看到客語腔調的介紹。",
  "stem": "下面哪一組都是客語腔調的名稱？",
  "options": [
   "鹿港、宜蘭",
   "泰雅、布農",
   "越南、泰國",
   "四縣、海陸"
  ],
  "answer": 3,
  "option_tags": [
   "taiwanese",
   "indigenous",
   "country",
   "ok"
  ],
  "option_why": [
   "這是台語辭典裡列出的地方腔。",
   "這是原住民族的族名。",
   "這是國家名稱。",
   ""
  ],
  "hints": [
   "第1層：看看《客家基本法》第 2 條。",
   "第2層：客語腔調有五種常見的名稱。",
   "第3層：先刪掉一個：泰雅、布農是什麼的名字？"
  ],
  "explanation": "《客家基本法》第 2 條：客語指臺灣通行的四縣、海陸、大埔、饒平、詔安等客家腔調。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1043-011",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-3 家鄉的多元語言與命名",
  "node": 1043,
  "source_ref": "翰林 四上 社會 4-3 家鄉的多元語言與命名（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 2b-Ⅱ-2"
  ],
  "explain_status": "verified",
  "explain_source": "教育部臺灣台語常用詞辭典「多謝」to-siā（華語：謝謝）；詞彙比較表：臺南混合腔 tor-siā、高雄混合腔 to-siā、鹿港偏泉腔 to-siǎ https://sutian.moe.edu.tw/zh-hant/su/2415/ （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SO4-lang-accent",
  "variant_group": "SO4-lang-accent",
  "level": 4,
  "type": "choice",
  "scene": "教育部台語辭典裡，「多謝」臺南念 tor-siā，高雄念 to-siā。",
  "stem": "這個例子說明了什麼？",
  "options": [
   "各地發音有些不同",
   "臺南說的不是台語",
   "高雄的念法是錯的",
   "兩地的意思不一樣"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "not-lang",
   "wrong",
   "meaning"
  ],
  "option_why": [
   "",
   "兩地說的都是台語。",
   "辭典把兩種念法都列出來。",
   "兩地的「多謝」都是謝謝。"
  ],
  "hints": [
   "第1層：兩地說的是同一句話嗎？",
   "第2層：辭典有沒有說哪一種念法錯？",
   "第3層：先刪掉一個：兩地的「多謝」意思一樣嗎？"
  ],
  "explanation": "同一種語言在不同地方，念法可能有一點不同，這就是腔調。辭典把各地念法都列出來，沒有對錯之分。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1043-012",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-3 家鄉的多元語言與命名",
  "node": 1043,
  "source_ref": "翰林 四上 社會 4-3 家鄉的多元語言與命名（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-1",
   "社會 2c-Ⅱ-1"
  ],
  "explain_status": "verified",
  "explain_source": "客家基本法第 2 條第 3 款「客語：指臺灣通行之四縣、海陸、大埔、饒平、詔安等客家腔調……」、第 3 條「客語為國家語言之一，與各族群語言平等。」https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0140005 （2026-11-20 查詢）；教育部臺灣台語常用詞辭典「多謝」to-siā（華語：謝謝）；詞彙比較表：臺南混合腔 tor-siā、高雄混合腔 to-siā、鹿港偏泉腔 to-siǎ https://sutian.moe.edu.tw/zh-hant/su/2415/ （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SO4-lang-accent",
  "variant_group": "SO4-lang-accent",
  "level": 3,
  "type": "choice",
  "scene": "同學們在討論家鄉的語言。",
  "stem": "下面哪一句是「事實」，不是個人意見？",
  "options": [
   "學語言是最有趣的事",
   "客語有四縣、海陸等腔調",
   "本土語文課最好玩",
   "會說很多語言最厲害"
  ],
  "answer": 1,
  "option_tags": [
   "opinion",
   "ok",
   "opinion",
   "opinion"
  ],
  "option_why": [
   "「最有趣」是個人感受。",
   "",
   "「最好玩」是個人感受。",
   "「最厲害」是個人看法，不能查證。"
  ],
  "hints": [
   "第1層：事實可以查證，意見是個人感受。",
   "第2層：「最有趣」「最好玩」能查證嗎？",
   "第3層：事實是可以找到根據的話，不是誰覺得怎樣。"
  ],
  "explanation": "客語有四縣、海陸等腔調，寫在《客家基本法》裡，可以查證，是事實；其他三句都是個人的感受或看法。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1043-013",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-3 家鄉的多元語言與命名",
  "node": 1043,
  "source_ref": "翰林 四上 社會 4-3 家鄉的多元語言與命名（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 Af-Ⅱ-1",
   "社會 Aa-Ⅱ-2"
  ],
  "explain_status": "verified",
  "explain_source": "教育部國民及學前教育署 新住民子女教育資訊網「語文教材」：越南語、印尼語、泰語、緬甸語、柬埔寨語、馬來語、菲律賓語 https://mkm.k12ea.gov.tw/textbook （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SO4-lang-newimm",
  "variant_group": "SO4-lang-newimm",
  "level": 2,
  "type": "multi",
  "scene": "國教署的「新住民子女教育資訊網」有新住民語文教材。",
  "stem": "下面哪些語言有這種教材？（可以選不只一個）",
  "options": [
   "越南語",
   "印尼語",
   "法語",
   "泰語"
  ],
  "answer": [
   0,
   1,
   3
  ],
  "option_tags": [
   "ok",
   "ok",
   "not-listed",
   "ok"
  ],
  "option_why": [
   "",
   "",
   "網站列的 7 種語文沒有法語。",
   ""
  ],
  "hints": [
   "第1層：新住民很多來自東南亞國家。",
   "第2層：網站列了 7 種語文。",
   "第3層：一個一個想：這是不是很多新住民家鄉的語言？"
  ],
  "explanation": "新住民子女教育資訊網列出 7 種新住民語文教材：越南語、印尼語、泰語、緬甸語、柬埔寨語、馬來語、菲律賓語。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1043-014",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-3 家鄉的多元語言與命名",
  "node": 1043,
  "source_ref": "翰林 四上 社會 4-3 家鄉的多元語言與命名（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 Af-Ⅱ-1",
   "社會 Aa-Ⅱ-2"
  ],
  "explain_status": "secondary",
  "explain_source": "臺北市 114 學年度四年級第一學期社會領域課程計畫（翰林）第 4 單元第三課 活動一「生活中的不同語言」、活動二「不同的命名方式」 https://tten.tp.edu.tw/Login/Downment?grade=4&spid=7349b91b-c5d9-446a-9ab0-fe5586d968c7&subject=Society （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SO4-lang-newimm",
  "variant_group": "SO4-lang-newimm",
  "level": 2,
  "type": "choice",
  "scene": "小美的媽媽來自越南，常在家教她說越南語。",
  "stem": "對小美會說越南語，哪一種想法最合適？",
  "options": [
   "叫她不要再學了",
   "這樣很奇怪",
   "多會一種語言很棒",
   "在學校不應該說"
  ],
  "answer": 2,
  "option_tags": [
   "stop",
   "bias",
   "ok",
   "ban"
  ],
  "option_why": [
   "學習家人的語言是好事。",
   "這是偏見，會說多種語言很正常。",
   "",
   "沒有理由禁止她說媽媽的語言。"
  ],
  "hints": [
   "第1層：小美在跟誰學語言？",
   "第2層：會說家人的語言，有什麼好處？",
   "第3層：先刪掉一個：叫她不要再學，好不好？"
  ],
  "explanation": "會說媽媽家鄉的語言，能和家人親近、多認識一種文化。我們要尊重和欣賞不同語言的使用者。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1043-015",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-3 家鄉的多元語言與命名",
  "node": 1043,
  "source_ref": "翰林 四上 社會 4-3 家鄉的多元語言與命名（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 2c-Ⅱ-1",
   "社會 Aa-Ⅱ-2"
  ],
  "explain_status": "verified",
  "explain_source": "國家教育研究院《十二年國民基本教育課程綱要 社會領域》學習表現 2c-Ⅱ-1「省思個人的生活習慣與在群體中的角色扮演，尊重人我差異，避免對他人產生偏見。」、學習內容 Aa-Ⅱ-2「不同群體（可包括年齡、性別、族群、階層、職業、區域或身心特質等）應受到理解、尊重與保護，並避免偏見。」（條文經 ch06 審題重新下載領綱 PDF 抽字核對，2026-11-20）",
  "beyond_curriculum": false,
  "concept": "SO4-lang-respect",
  "variant_group": "SO4-lang-respect",
  "level": 2,
  "type": "choice",
  "scene": "轉學生說話有口音，有同學學他說話取笑他。",
  "stem": "哪一種做法最合適？",
  "options": [
   "跟著一起學他說話",
   "假裝沒聽到就好",
   "叫轉學生別說話",
   "提醒同學不要取笑"
  ],
  "answer": 3,
  "option_tags": [
   "join",
   "ignore",
   "silence",
   "ok"
  ],
  "option_why": [
   "跟著學會讓轉學生更難過。",
   "看到不對的事，可以好好提醒。",
   "轉學生沒有做錯事。",
   ""
  ],
  "hints": [
   "第1層：轉學生聽到被學，心裡會怎麼想？",
   "第2層：口音不同不是錯。",
   "第3層：先刪掉一個：跟著學他說話，他會開心嗎？"
  ],
  "explanation": "每個人說話的口音可能不同，不應該被取笑。提醒同學不要取笑，是尊重人我差異、避免偏見的做法。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1043-016",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-3 家鄉的多元語言與命名",
  "node": 1043,
  "source_ref": "翰林 四上 社會 4-3 家鄉的多元語言與命名（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 2c-Ⅱ-1",
   "社會 Aa-Ⅱ-2"
  ],
  "explain_status": "secondary",
  "explain_source": "臺北市 114 學年度四年級第一學期社會領域課程計畫（翰林）第 4 單元第三課 活動一「生活中的不同語言」、活動二「不同的命名方式」 https://tten.tp.edu.tw/Login/Downment?grade=4&spid=7349b91b-c5d9-446a-9ab0-fe5586d968c7&subject=Society （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SO4-lang-respect",
  "variant_group": "SO4-lang-respect",
  "level": 2,
  "type": "choice",
  "scene": "阿咕和只會說客語的阿婆聊天，聽不太懂阿婆的話。",
  "stem": "下面哪一種溝通方式最合宜？",
  "options": [
   "慢慢說並比手勢",
   "大聲叫她說國語",
   "轉頭就走開",
   "笑她說話好怪"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "force",
   "leave",
   "mock"
  ],
  "option_why": [
   "",
   "要求別人改語言不禮貌。",
   "走開會讓阿婆覺得不受尊重。",
   "取笑別人的語言不禮貌。"
  ],
  "hints": [
   "第1層：阿婆習慣說哪一種語言？",
   "第2層：聽不懂時，還有什麼方法可以溝通？",
   "第3層：先刪掉一個：轉頭走開，阿婆會有什麼感覺？"
  ],
  "explanation": "聽不懂時，可以放慢速度、配合手勢或請家人幫忙翻譯，這樣的溝通既合宜又尊重對方。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1043-017",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-3 家鄉的多元語言與命名",
  "node": 1043,
  "source_ref": "翰林 四上 社會 4-3 家鄉的多元語言與命名（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 Bc-Ⅱ-1",
   "社會 2b-Ⅱ-2"
  ],
  "explain_status": "verified",
  "explain_source": "內政部、原住民族委員會《臺灣原住民族取用傳統姓名指引》（114 年 4 月 9 日會銜發布）第二點、第四點與附表 https://www.ris.gov.tw/documents/data/2/1/a8d9bcf1-153f-4eb5-8f9f-c0dea521ead7.pdf （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SO4-name-indig",
  "variant_group": "SO4-name-indig",
  "level": 2,
  "type": "choice",
  "scene": "老師用內政部和原民會的指引，介紹原住民族的傳統姓名。",
  "stem": "「自己的名字＋父母或親屬的名字」是哪一種名制？",
  "options": [
   "個人姓名制",
   "親子聯名制",
   "家名制",
   "從名制"
  ],
  "answer": 1,
  "option_tags": [
   "clan",
   "ok",
   "house",
   "teknonym"
  ],
  "option_why": [
   "這種是在名字後加氏族名。",
   "",
   "家名制是在名字後加家屋名。",
   "從名制是依長子女的名字改稱。"
  ],
  "hints": [
   "第1層：名字後面接的是誰的名字？",
   "第2層：名字後面接的，是長輩的名字。",
   "第3層：先刪掉一個：家屋名是人的名字嗎？"
  ],
  "explanation": "指引附表：「個人名＋親名」叫做親子聯名制，泰雅族、賽德克族、太魯閣族等常見這種名制。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1043-018",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-3 家鄉的多元語言與命名",
  "node": 1043,
  "source_ref": "翰林 四上 社會 4-3 家鄉的多元語言與命名（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 Bc-Ⅱ-1",
   "社會 2b-Ⅱ-2"
  ],
  "explain_status": "verified",
  "explain_source": "內政部、原住民族委員會《臺灣原住民族取用傳統姓名指引》（114 年 4 月 9 日會銜發布）第二點、第四點與附表 https://www.ris.gov.tw/documents/data/2/1/a8d9bcf1-153f-4eb5-8f9f-c0dea521ead7.pdf （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SO4-name-indig",
  "variant_group": "SO4-name-indig",
  "level": 2,
  "type": "choice",
  "scene": "指引附表寫到排灣族、魯凱族、卑南族常見的名制。",
  "stem": "這種名制是在個人名後面加上什麼？",
  "options": [
   "稱謂",
   "學校名",
   "家屋名",
   "親名"
  ],
  "answer": 2,
  "option_tags": [
   "title",
   "unrelated",
   "ok",
   "parent"
  ],
  "option_why": [
   "雅美族的從名制是「稱謂＋長子女名」，不是在個人名後面加。",
   "傳統姓名不會加學校名。",
   "",
   "加親名的是親子聯名制。"
  ],
  "hints": [
   "第1層：名字後面加的不是人的名字。",
   "第2層：和一個人出生在哪一戶有關。",
   "第3層：先刪掉一個：傳統姓名會加學校的名字嗎？"
  ],
  "explanation": "指引附表：排灣族、魯凱族、卑南族常見的傳統姓名，是「個人名＋家屋名」。家屋名就是出生那一戶房子的名字。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1043-019",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-3 家鄉的多元語言與命名",
  "node": 1043,
  "source_ref": "翰林 四上 社會 4-3 家鄉的多元語言與命名（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 Bc-Ⅱ-1",
   "社會 2b-Ⅱ-2"
  ],
  "explain_status": "verified",
  "explain_source": "內政部、原住民族委員會《臺灣原住民族取用傳統姓名指引》（114 年 4 月 9 日會銜發布）第二點、第四點與附表 https://www.ris.gov.tw/documents/data/2/1/a8d9bcf1-153f-4eb5-8f9f-c0dea521ead7.pdf （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SO4-name-indig",
  "variant_group": "SO4-name-indig",
  "level": 3,
  "type": "order",
  "scene": "雅美族（達悟族）人的名字，長大以後可能會改變，這叫做「從名制」。",
  "stem": "照時間先後，把傳統姓名的變化排一排。",
  "options": [
   "取用最初的傳統姓名",
   "長子或長女出生",
   "結婚",
   "改成「稱謂＋長子女名」"
  ],
  "answer": [
   0,
   2,
   1,
   3
  ],
  "option_tags": null,
  "option_why": null,
  "hints": [
   "第1層：想一想：雅美族人長大以後，人生會發生哪些大事？",
   "第2層：「長子女名」要等誰出生才會有？",
   "第3層：排好後從頭念一次，看看合不合理。"
  ],
  "explanation": "指引說明：雅美族先取用最初的傳統姓名，結婚生下長子或長女以後，父母改成「稱謂＋長子女名」，例如意思是「某某的父親」。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1043-020",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-3 家鄉的多元語言與命名",
  "node": 1043,
  "source_ref": "翰林 四上 社會 4-3 家鄉的多元語言與命名（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 Bc-Ⅱ-1",
   "社會 2b-Ⅱ-2"
  ],
  "explain_status": "verified",
  "explain_source": "內政部、原住民族委員會《臺灣原住民族取用傳統姓名指引》（114 年 4 月 9 日會銜發布）第二點、第四點與附表 https://www.ris.gov.tw/documents/data/2/1/a8d9bcf1-153f-4eb5-8f9f-c0dea521ead7.pdf （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SO4-name-indig",
  "variant_group": "SO4-name-indig",
  "level": 2,
  "type": "multi",
  "scene": "指引第二點說明原住民族傳統姓名常見的命名原則。",
  "stem": "傳統姓名常和下面哪些有關？（可以選不只一個）",
  "options": [
   "卡通角色",
   "自然環境",
   "家族歷史",
   "人生階段"
  ],
  "answer": [
   1,
   2,
   3
  ],
  "option_tags": [
   "unrelated",
   "ok",
   "ok",
   "ok"
  ],
  "option_why": [
   "指引沒有提到用卡通角色取名。",
   "",
   "",
   ""
  ],
  "hints": [
   "第1層：想一想：大人幫孩子取名字，會想到哪些重要的事？",
   "第2層：一個一個想：指引會不會提到它？",
   "第3層：哪一個是現代才有的，和族人的傳統沒有關係？"
  ],
  "explanation": "指引第二點：傳統姓名常和自然環境、家族歷史、人生階段連在一起，也會表示一個人的身分和責任。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1043-021",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-3 家鄉的多元語言與命名",
  "node": 1043,
  "source_ref": "翰林 四上 社會 4-3 家鄉的多元語言與命名（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 Bc-Ⅱ-1",
   "社會 2c-Ⅱ-1"
  ],
  "explain_status": "secondary",
  "explain_source": "臺北市 114 學年度四年級第一學期社會領域課程計畫（翰林）第 4 單元第三課 活動一「生活中的不同語言」、活動二「不同的命名方式」 https://tten.tp.edu.tw/Login/Downment?grade=4&spid=7349b91b-c5d9-446a-9ab0-fe5586d968c7&subject=Society （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SO4-name-respect",
  "variant_group": "SO4-name-respect",
  "level": 1,
  "type": "choice",
  "scene": "新同學說，他的族語名字念起來比較長。",
  "stem": "大家應該怎麼做？",
  "options": [
   "幫他取好記的綽號",
   "說他的名字很奇怪",
   "只叫他的座號就好",
   "請他教大家正確念法"
  ],
  "answer": 3,
  "option_tags": [
   "nickname",
   "mock",
   "number",
   "ok"
  ],
  "option_why": [
   "隨意取綽號可能不尊重他。",
   "取笑別人的名字不禮貌。",
   "名字比座號更能代表一個人。",
   ""
  ],
  "hints": [
   "第1層：名字對一個人重要嗎？",
   "第2層：不會念的時候，可以怎麼做？",
   "第3層：先刪掉一個：說別人的名字很奇怪，有禮貌嗎？"
  ],
  "explanation": "名字代表一個人，也藏著家人的祝福和文化。不會念就請他教大家，這是尊重他人姓名的做法。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1043-022",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-3 家鄉的多元語言與命名",
  "node": 1043,
  "source_ref": "翰林 四上 社會 4-3 家鄉的多元語言與命名（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 Bc-Ⅱ-1",
   "社會 2c-Ⅱ-1"
  ],
  "explain_status": "verified",
  "explain_source": "內政部、原住民族委員會《臺灣原住民族取用傳統姓名指引》（114 年 4 月 9 日會銜發布）第二點、第四點與附表 https://www.ris.gov.tw/documents/data/2/1/a8d9bcf1-153f-4eb5-8f9f-c0dea521ead7.pdf （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SO4-name-respect",
  "variant_group": "SO4-name-respect",
  "level": 2,
  "type": "choice",
  "scene": "阿哲讀到指引第二點的開頭。",
  "stem": "指引說原住民族的傳統姓名有什麼意義？",
  "options": [
   "和族群歷史、土地有關",
   "只是隨便取的代號",
   "每一族取法都一樣",
   "名字和家人無關"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "random",
   "all-same",
   "no-family"
  ],
  "option_why": [
   "",
   "指引說傳統姓名有文化意涵。",
   "指引說各族取法都有獨特性。",
   "很多名制和父母、家族有關。"
  ],
  "hints": [
   "第1層：傳統姓名能看出一個人的身分嗎？",
   "第2層：指引說各族的取法都有獨特性。",
   "第3層：先刪掉一個：很多名制會用到父母或家族的名字嗎？"
  ],
  "explanation": "指引第二點：傳統姓名可以看出一個人的身分，也和族群的歷史、土地、信仰、家族有關。每一族的取法都不一樣。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1043-023",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-3 家鄉的多元語言與命名",
  "node": 1043,
  "source_ref": "翰林 四上 社會 4-3 家鄉的多元語言與命名（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 Bc-Ⅱ-1"
  ],
  "explain_status": "secondary",
  "explain_source": "臺北市五常國小 114 學年四年級社會教學計畫（翰林）第 4 單元第三課 活動二「不同的命名方式」：漢人命名「名字是來自長輩的期許與祝福」「依照家族輩份的排序命名」 https://tten.tp.edu.tw/Login/Downment?grade=4&spid=e137d288-3af4-4f85-93f2-457ae757298e&subject=Society （2026-12-19 查詢）",
  "beyond_curriculum": false,
  "concept": "SO4-name-han",
  "variant_group": "SO4-name-han",
  "level": 1,
  "type": "choice",
  "scene": "阿哲說：「我的名字是阿公取的。」",
  "stem": "家人幫孩子取名字時，名字裡常常放了什麼？",
  "options": [
   "隨便挑的字",
   "別人的綽號",
   "家人的祝福和期許",
   "今天的天氣"
  ],
  "answer": 2,
  "option_tags": [
   "random",
   "nickname",
   "ok",
   "unrelated"
  ],
  "option_why": [
   "取名字通常有用心，不是隨便挑。",
   "名字不是拿別人的綽號來用。",
   "",
   "大部分的名字，和天氣沒有關係。"
  ],
  "hints": [
   "第1層：家人幫你取名字時，心裡會想什麼？",
   "第2層：想一想：爸爸媽媽抱著剛出生的你，會對你說什麼話？",
   "第3層：先刪掉一個：名字是隨便挑的嗎？"
  ],
  "explanation": "很多家人幫孩子取名字時，會放進對孩子的祝福和期許；有些名字也會照家族的輩分來取。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": false,
  "reviewer": "",
  "reviewed_at": ""
 },
 {
  "id": "SO4-1043-024",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-3 家鄉的多元語言與命名",
  "node": 1043,
  "source_ref": "翰林 四上 社會 4-3 家鄉的多元語言與命名（同主題原創，非課文題；第 8 章 S6 在地情境）",
  "curriculum_code": [
   "社會 Bc-Ⅱ-1",
   "社會 2b-Ⅱ-2"
  ],
  "explain_status": "verified",
  "explain_source": "內政部、原住民族委員會《臺灣原住民族取用傳統姓名指引》（114 年 4 月 9 日）附表「原住民族傳統姓名文化慣俗參考表」拉阿魯哇族：個人姓名制姓後列型／個人名+氏族名 https://www.ris.gov.tw/documents/data/2/1/a8d9bcf1-153f-4eb5-8f9f-c0dea521ead7.pdf （2026-12-19 下載抽字核對）",
  "beyond_curriculum": false,
  "concept": "SO4-name-indig",
  "variant_group": "SO4-name-indig",
  "level": 2,
  "type": "choice",
  "scene": "桃源的拉阿魯哇族姊姊說：指引的附表寫著，拉阿魯哇族常見的傳統姓名是「個人名＋氏族名」。",
  "stem": "這種名制，在個人名後面加上什麼？",
  "options": [
   "氏族名",
   "家屋名",
   "學校名",
   "長子女的名字"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "house",
   "unrelated",
   "teknonym"
  ],
  "option_why": [
   "",
   "加家屋名的是排灣族、魯凱族、卑南族常見的名制。",
   "傳統姓名不會加學校名。",
   "用長子女名字改稱的是雅美族的從名制。"
  ],
  "hints": [
   "第1層：再讀一次姊姊說的話。",
   "第2層：「＋」後面接的是什麼？",
   "第3層：先刪掉一個：傳統姓名會加學校名嗎？"
  ],
  "explanation": "指引附表寫著：拉阿魯哇族常見的傳統姓名是「個人名＋氏族名」。氏族就是同一個祖先傳下來的大家族。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": false,
  "reviewer": "",
  "reviewed_at": ""
 },
 {
  "id": "SO4-1043-025",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-3 家鄉的多元語言與命名",
  "node": 1043,
  "source_ref": "翰林 四上 社會 4-3 家鄉的多元語言與命名（同主題原創，非課文題；第 8 章 M3 在地情境）",
  "curriculum_code": [
   "社會 3b-Ⅱ-1",
   "社會 2a-Ⅱ-1"
  ],
  "explain_status": "secondary",
  "explain_source": "國教院社會領域課綱 3b-Ⅱ-1「透過適當的管道蒐集與學習主題相關的資料，並判讀其正確性。」；臺北市五常國小 114 學年四年級社會教學計畫（翰林）「當地地名由來」「邀請熟悉家鄉歷史的長輩」 https://tten.tp.edu.tw/Login/Downment?grade=4&spid=e137d288-3af4-4f85-93f2-457ae757298e&subject=Society （2026-12-19 查詢）",
  "beyond_curriculum": false,
  "concept": "SO4-name-place",
  "variant_group": "SO4-name-place",
  "level": 2,
  "type": "choice",
  "scene": "駁二的街頭藝人阿凱想知道：附近一條老街的名字是怎麼來的。",
  "stem": "哪一種方法最能找到有根據的答案？",
  "options": [
   "看名字好不好聽來猜",
   "問路過的觀光客",
   "隨便選一個說法",
   "問熟悉地方歷史的長輩，再查公家的資料"
  ],
  "answer": 3,
  "option_tags": [
   "guess",
   "unreliable",
   "guess",
   "ok"
  ],
  "option_why": [
   "好不好聽和名字的由來沒有關係。",
   "觀光客不一定知道這裡的歷史。",
   "隨便選沒有根據。",
   ""
  ],
  "hints": [
   "第1層：調查要有根據。",
   "第2層：誰最了解這個地方以前的事？",
   "第3層：先刪掉一個：用猜的算有根據嗎？"
  ],
  "explanation": "想知道街名、地名的由來，可以訪問熟悉地方歷史的長輩，再查區公所、圖書館等公家的資料互相對照，這樣才有根據。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": false,
  "reviewer": "",
  "reviewed_at": ""
 },
 {
  "id": "CH4-1033-001",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第九課 王子折箭",
  "node": 1033,
  "source_ref": "翰林 四上 國語 第九課〈王子折箭〉生字「箭」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-1",
   "國語 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-sound",
  "variant_group": "CH4-sound-L09",
  "level": 1,
  "type": "choice",
  "scene": "阿哲在射箭場，看見選手拉開弓，把箭射向靶心。",
  "stem": "「射箭」的「箭」，注音是哪一個？",
  "options": [
   "ㄐㄧㄢˋ",
   "ㄑㄧㄢˋ",
   "ㄐㄧㄤˋ",
   "ㄐㄧㄢ"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "initial-q",
   "final-iang",
   "tone-1"
  ],
  "option_why": [
   "",
   "聲母是ㄐ，不是ㄑ。",
   "韻母是ㄧㄢ，不是ㄧㄤ。",
   "「箭」是第四聲，不是第一聲。"
  ],
  "hints": [
   "第1層：「箭」是竹字頭，下面是「前」。",
   "第2層：「箭」和「前」的韻母一樣。",
   "第3層：先刪掉一個：「箭」是第幾聲？"
  ],
  "explanation": "「箭」念ㄐㄧㄢˋ，和「見」同音；古時候箭桿常用竹子做，所以是竹字頭。",
  "read_aloud": "none",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1033-002",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第九課 王子折箭",
  "node": 1033,
  "source_ref": "翰林 四上 國語 第九課〈王子折箭〉生字「祈」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-1",
   "國語 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-sound",
  "variant_group": "CH4-sound-L09",
  "level": 1,
  "type": "choice",
  "scene": "新年時，大家在門口貼春聯，祈求一年平安。",
  "stem": "「祈求」的「祈」，注音是哪一個？",
  "options": [
   "ㄐㄧˊ",
   "ㄑㄧˊ",
   "ㄒㄧˊ",
   "ㄑㄧˇ"
  ],
  "answer": 1,
  "option_tags": [
   "initial-j",
   "ok",
   "initial-x",
   "tone-3"
  ],
  "option_why": [
   "聲母是ㄑ，不是ㄐ。",
   "",
   "聲母是ㄑ，不是ㄒ。",
   "「祈」是第二聲，不是第三聲。"
  ],
  "hints": [
   "第1層：「祈」是示字旁，右邊是「斤」。",
   "第2層：念念看「祈禱」，注意第一個字的聲母。",
   "第3層：先刪掉一個：「祈」不是第三聲。"
  ],
  "explanation": "「祈」念ㄑㄧˊ，和「旗」同音；向神明求福叫「祈」，所以是示字旁。",
  "read_aloud": "none",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1033-003",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第九課 王子折箭",
  "node": 1033,
  "source_ref": "翰林 四上 國語 第九課〈王子折箭〉生字「惱」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-1",
   "國語 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-sound",
  "variant_group": "CH4-sound-L09",
  "level": 1,
  "type": "choice",
  "scene": "作業寫不完，阿咕覺得好煩惱。",
  "stem": "「煩惱」的「惱」，注音是哪一個？",
  "options": [
   "ㄋㄠˋ",
   "ㄌㄠˇ",
   "ㄋㄠˇ",
   "ㄋㄡˇ"
  ],
  "answer": 2,
  "option_tags": [
   "tone-4",
   "initial-l",
   "ok",
   "final-ou"
  ],
  "option_why": [
   "ㄋㄠˋ是「熱鬧」的「鬧」，「惱」是第三聲。",
   "聲母是ㄋ，不是ㄌ。",
   "",
   "韻母是ㄠ，不是ㄡ。"
  ],
  "hints": [
   "第1層：「惱」是豎心旁，和心情有關。",
   "第2層：「惱」的右邊和「大腦」的「腦」一樣。",
   "第3層：先刪掉一個：聲母是ㄋ，不是ㄌ。"
  ],
  "explanation": "「惱」念ㄋㄠˇ，和「腦」同音；心裡氣恨、煩悶叫「惱」，所以是豎心旁。",
  "read_aloud": "none",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1033-004",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第九課 王子折箭",
  "node": 1033,
  "source_ref": "翰林 四上 國語 第九課〈王子折箭〉生字「懶」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-1",
   "國語 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-sound",
  "variant_group": "CH4-sound-L09b",
  "level": 2,
  "type": "choice",
  "scene": "星期天早上，阿咕賴在床上，懶得起來。",
  "stem": "「懶得起來」的「懶」，注音是哪一個？",
  "options": [
   "ㄌㄤˇ",
   "ㄋㄢˇ",
   "ㄌㄢˋ",
   "ㄌㄢˇ"
  ],
  "answer": 3,
  "option_tags": [
   "final-ang",
   "initial-n",
   "tone-4",
   "ok"
  ],
  "option_why": [
   "韻母是ㄢ，不是ㄤ。",
   "聲母是ㄌ，不是ㄋ。",
   "ㄌㄢˋ是「爛」的音，「懶」是第三聲。",
   ""
  ],
  "hints": [
   "第1層：「懶」的右邊是「賴」。",
   "第2層：聲母和「賴」一樣是ㄌ。",
   "第3層：「懶」念第三聲。"
  ],
  "explanation": "「懶」念ㄌㄢˇ；不想動、不勤快叫「懶」，所以是豎心旁。",
  "read_aloud": "none",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1033-005",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第九課 王子折箭",
  "node": 1033,
  "source_ref": "翰林 四上 國語 第九課〈王子折箭〉生字「晉」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-1",
   "國語 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-sound",
  "variant_group": "CH4-sound-L09b",
  "level": 2,
  "type": "choice",
  "scene": "故事裡，使者要晉見國王，報告好消息。",
  "stem": "「晉見」的「晉」，注音是哪一個？",
  "options": [
   "ㄐㄧㄣˋ",
   "ㄑㄧㄣˋ",
   "ㄐㄧㄥˋ",
   "ㄐㄧㄣ"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "initial-q",
   "final-ing",
   "tone-1"
  ],
  "option_why": [
   "",
   "聲母是ㄐ，不是ㄑ。",
   "韻母是ㄧㄣ，不是ㄧㄥ。",
   "「晉」是第四聲，不是第一聲。"
  ],
  "hints": [
   "第1層：「晉」的部首是「日」。",
   "第2層：「晉」的韻母和「金」一樣。",
   "第3層：先刪掉一個：聲母是ㄐ，不是ㄑ。"
  ],
  "explanation": "「晉」念ㄐㄧㄣˋ，和「進」同音，意思也有「前往、進見」；「晉見」就是拜見。",
  "read_aloud": "none",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1033-006",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第九課 王子折箭",
  "node": 1033,
  "source_ref": "翰林 四上 國語 第九課〈王子折箭〉語詞「煩惱」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-4",
   "國語 Ab-Ⅱ-3"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-shape",
  "variant_group": "CH4-shape-L09",
  "level": 1,
  "type": "choice",
  "scene": "阿哲寫日記：「今天找不到鉛筆盒，真是煩（　）。」",
  "stem": "括號裡要填哪一個字？",
  "options": [
   "瑙",
   "惱",
   "鬧",
   "腦"
  ],
  "answer": 1,
  "option_tags": [
   "same-sound-jade",
   "ok",
   "near-sound",
   "same-sound-body"
  ],
  "option_why": [
   "「瑙」是玉字旁，用在「瑪瑙」。",
   "",
   "「鬧」是吵雜的意思，音也不同。",
   "「腦」是月字旁，指頭部的器官。"
  ],
  "hints": [
   "第1層：煩悶是心裡的感覺。",
   "第2層：和心情有關的字常用豎心旁。",
   "第3層：先刪掉一個：「瑪瑙」的「瑙」是玉字旁。"
  ],
  "explanation": "「煩惱」是心裡煩悶不快活，所以用豎心旁的「惱」；「腦」是器官，「瑙」用在「瑪瑙」。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1033-007",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第九課 王子折箭",
  "node": 1033,
  "source_ref": "翰林 四上 國語 第九課〈王子折箭〉語詞「勾心鬥角」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-4",
   "國語 Ab-Ⅱ-3"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-shape",
  "variant_group": "CH4-shape-L09",
  "level": 2,
  "type": "choice",
  "scene": "老師說：「同學之間要互相幫忙，不要勾心（　）角。」",
  "stem": "括號裡要填哪一個字？",
  "options": [
   "斗",
   "豆",
   "鬥",
   "逗"
  ],
  "answer": 2,
  "option_tags": [
   "near-sound-measure",
   "same-sound-bean",
   "ok",
   "same-sound-tease"
  ],
  "option_why": [
   "「斗」念第三聲，是量米的器具。",
   "「豆」是豆子，意思不對。",
   "",
   "「逗」是逗弄、逗留的意思。"
  ],
  "hints": [
   "第1層：這個成語是說：表面和氣，心裡卻互相算計。",
   "第2層：要填的字有「相爭」的意思。",
   "第3層：先刪掉一個：「豆」是吃的豆子。"
  ],
  "explanation": "「勾心鬥角」比喻彼此明爭暗鬥、各用心機，要用「相爭」意思的「鬥」。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1033-008",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第九課 王子折箭",
  "node": 1033,
  "source_ref": "翰林 四上 國語 第九課〈王子折箭〉語詞「康復」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-4",
   "國語 Ab-Ⅱ-3"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-shape",
  "variant_group": "CH4-shape-L09",
  "level": 2,
  "type": "choice",
  "scene": "阿咕感冒好幾天，醫生說他已經康（　）了。",
  "stem": "括號裡要填哪一個字？",
  "options": [
   "複",
   "覆",
   "腹",
   "復"
  ],
  "answer": 3,
  "option_tags": [
   "same-sound-many",
   "same-sound-cover",
   "same-sound-belly",
   "ok"
  ],
  "option_why": [
   "「複」是重複、不只一層。",
   "「覆」是蓋住、翻倒。",
   "「腹」是肚子。",
   ""
  ],
  "hints": [
   "第1層：想一想：阿咕的病好了，現在身體怎麼樣？",
   "第2層：要填的字有「回到原來樣子」的意思。",
   "第3層：先刪掉一個：「腹」是肚子的意思。"
  ],
  "explanation": "「康復」是病好了、恢復健康；「復」有回到原來樣子的意思，和「恢復」的「復」相同。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1033-009",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第九課 王子折箭",
  "node": 1033,
  "source_ref": "翰林 四上 國語 第九課〈王子折箭〉生字「鬥」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-3",
   "國語 4-Ⅱ-3"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-radical",
  "variant_group": "CH4-radical-L09",
  "level": 2,
  "type": "choice",
  "scene": "阿哲查字典，想找「鬥」這個字。",
  "stem": "「鬥」這個字要查哪一個部首？",
  "options": [
   "鬥部",
   "十部",
   "門部",
   "王部"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "part",
   "look-alike",
   "part"
  ],
  "option_why": [
   "",
   "「十」不是這個字的部首。",
   "「鬥」和「門」長得像，但不是門部。",
   "字裡像「王」的部分不是部首。"
  ],
  "hints": [
   "第1層：「鬥」和「門」長得很像，要小心。",
   "第2層：把「鬥」和「門」放在一起看，裡面一樣嗎？",
   "第3層：先刪掉一個：「王」不是這個字的部首。"
  ],
  "explanation": "「鬥」本身就是部首，查「鬥部」；「鬧」也在鬥部。它和「門」長得像，但不是門部。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1033-010",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第九課 王子折箭",
  "node": 1033,
  "source_ref": "翰林 四上 國語 第九課〈王子折箭〉生字「博」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-3",
   "國語 4-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-radical",
  "variant_group": "CH4-radical-L09",
  "level": 2,
  "type": "choice",
  "scene": "阿咕在作業簿上寫「博學」兩個字。",
  "stem": "「博」這個字的部首是什麼？",
  "options": [
   "寸部",
   "十部",
   "田部",
   "月部"
  ],
  "answer": 1,
  "option_tags": [
   "part",
   "ok",
   "part",
   "part"
  ],
  "option_why": [
   "「寸」在字的右下，不是部首。",
   "",
   "中間像「田」的部分不是部首。",
   "這個字的部首不是月部。"
  ],
  "hints": [
   "第1層：想一想：查字典時，要先找部首。",
   "第2層：把「博」拆開來看，每個部分各是什麼字？",
   "第3層：先刪掉一個：「寸」在字的右下角，不是部首。"
  ],
  "explanation": "「博」的部首是左邊的「十」，查十部。「博」是廣大、眾多的意思，例如「地大物博」。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1033-011",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第九課 王子折箭",
  "node": 1033,
  "source_ref": "翰林 四上 國語 第九課〈王子折箭〉生字「盡」「欺」「晉」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-3",
   "國語 4-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-radical",
  "variant_group": "CH4-radical-L09",
  "level": 3,
  "type": "multi",
  "scene": "阿哲做了三張部首卡：「盡──皿部」「欺──其部」「晉──日部」。",
  "stem": "哪些卡片寫對了？（可以選不只一個）",
  "options": [
   "盡──皿部",
   "欺──其部",
   "晉──日部"
  ],
  "answer": [
   0,
   2
  ],
  "option_tags": [
   "ok",
   "wrong-side",
   "ok"
  ],
  "option_why": [
   "",
   "「欺」的部首是右邊的「欠」。",
   ""
  ],
  "hints": [
   "第1層：一張一張查查看。",
   "第2層：一張一張想：查字典時，這個字在哪一部？",
   "第3層：部首不一定在左邊，也可能在下面或右邊。"
  ],
  "explanation": "「盡」查皿部、「晉」查日部，都寫對了；「欺」的部首是右邊的「欠」，不是「其」。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1033-012",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第九課 王子折箭",
  "node": 1033,
  "source_ref": "翰林 四上 國語 第九課〈王子折箭〉生字「弓」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-1",
   "國語 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-stroke-count",
  "variant_group": "CH4-stroke-L09",
  "level": 1,
  "type": "number",
  "scene": "阿咕在練習寫「弓」這個字。",
  "stem": "「弓」一共有幾畫？",
  "options": [],
  "answer": 3,
  "option_tags": null,
  "option_why": null,
  "unit_label": "畫",
  "wrong_why": {
   "2": "「弓」上面是橫折和橫兩畫，下面還有豎折折鉤，一共 3 畫。",
   "4": "「弓」最後的豎折折鉤是一筆寫完，不是兩筆。"
  },
  "hints": [
   "第1層：「弓」是很簡單的字。",
   "第2層：一筆一筆慢慢寫，邊寫邊數。",
   "第3層：寫完再數一次，轉彎的筆畫有沒有多算？"
  ],
  "explanation": "「弓」一共 3 畫。弓是發射箭的器具，「弓」本身也是部首。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1033-013",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第九課 王子折箭",
  "node": 1033,
  "source_ref": "翰林 四上 國語 第九課〈王子折箭〉生字「民」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-1",
   "國語 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-stroke-count",
  "variant_group": "CH4-stroke-L09",
  "level": 2,
  "type": "number",
  "scene": "阿哲在寫「人民」的「民」。",
  "stem": "「民」一共有幾畫？",
  "options": [],
  "answer": 5,
  "option_tags": null,
  "option_why": null,
  "unit_label": "畫",
  "wrong_why": {
   "4": "少算了一筆，再一筆一筆數一次。",
   "6": "多算了一筆，再一筆一筆數一次。"
  },
  "hints": [
   "第1層：一筆一筆慢慢寫，邊寫邊數。",
   "第2層：轉彎的地方如果沒有停筆，只算一畫。",
   "第3層：寫完再數一次，確定沒有多算或少算。"
  ],
  "explanation": "「民」一共 5 畫，部首是「氏」。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1033-014",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第九課 王子折箭",
  "node": 1033,
  "source_ref": "翰林 四上 國語 第九課〈王子折箭〉語詞「博學」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-5",
   "國語 Ab-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-meaning",
  "variant_group": "CH4-meaning-L09",
  "level": 1,
  "type": "choice",
  "scene": "阿咕說：「館長好博學，什麼問題都難不倒他！」",
  "stem": "「博學」是什麼意思？",
  "options": [
   "很喜歡下棋、比賽",
   "上課很安靜、守規矩",
   "學得很廣、知道很多",
   "很會做生意、賺錢"
  ],
  "answer": 2,
  "option_tags": [
   "word-part",
   "unrelated",
   "ok",
   "unrelated"
  ],
  "option_why": [
   "這裡的「博」是廣大、眾多，和下棋、比賽無關。",
   "和上課安不安靜無關。",
   "",
   "和做生意沒有關係。"
  ],
  "hints": [
   "第1層：館長什麼問題都難不倒。",
   "第2層：想一想「博物館」裡的東西多不多？",
   "第3層：先刪掉一個：「博學」和做生意有關嗎？"
  ],
  "explanation": "「博學」是廣泛的學習、學識豐富。「博」是廣大、眾多，例如「博物館」。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1033-015",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第九課 王子折箭",
  "node": 1033,
  "source_ref": "翰林 四上 國語 第九課〈王子折箭〉語詞「懶散」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-5",
   "國語 Ab-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-meaning",
  "variant_group": "CH4-meaning-L09",
  "level": 2,
  "type": "choice",
  "scene": "放暑假後，阿哲每天睡到中午，書包也丟在角落。",
  "stem": "哪一個詞最適合形容阿哲這時候的樣子？",
  "options": [
   "善戰",
   "康復",
   "博學",
   "懶散"
  ],
  "answer": 3,
  "option_tags": [
   "other-word",
   "other-word",
   "other-word",
   "ok"
  ],
  "option_why": [
   "善戰是很會打仗。",
   "康復是病好了。",
   "博學是學識豐富。",
   ""
  ],
  "hints": [
   "第1層：睡到中午、書包亂丟，代表他怎麼了？",
   "第2層：這樣的樣子，是勤勞還是不勤勞？",
   "第3層：先刪掉一個：阿哲是生病剛好嗎？"
  ],
  "explanation": "「懶散」是懶惰散漫的樣子。睡到中午、東西亂丟，就是懶散。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1033-016",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第九課 王子折箭",
  "node": 1033,
  "source_ref": "翰林 四上 國語 第九課〈王子折箭〉語詞「勾心鬥角」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-5",
   "國語 Ab-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-meaning",
  "variant_group": "CH4-meaning-L09b",
  "level": 3,
  "type": "choice",
  "scene": "故事裡，兩位大臣表面上客氣，背地裡卻互相陷害。",
  "stem": "哪一個詞最適合形容這兩位大臣？",
  "options": [
   "勾心鬥角",
   "同心協力",
   "博學多聞",
   "康復出院"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "opposite",
   "unrelated",
   "unrelated"
  ],
  "option_why": [
   "",
   "同心協力是一起合作，意思相反。",
   "博學多聞是知道得多。",
   "康復出院是病好了。"
  ],
  "hints": [
   "第1層：他們表面客氣，背地裡在做什麼？",
   "第2層：背地裡互相陷害，是合作還是相爭？",
   "第3層：先刪掉一個：他們是病好出院了嗎？"
  ],
  "explanation": "「勾心鬥角」比喻彼此明爭暗鬥，各用心機；「同心協力」是一起合作，意思相反。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1033-017",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第九課 王子折箭",
  "node": 1033,
  "source_ref": "翰林 四上 國語 第九課〈王子折箭〉語詞「晉見」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-5",
   "國語 Ab-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-meaning",
  "variant_group": "CH4-meaning-L09b",
  "level": 2,
  "type": "choice",
  "scene": "故事裡，小村長帶著禮物，到王宮晉見國王。",
  "stem": "「晉見」是什麼意思？",
  "options": [
   "偷偷看",
   "拜見",
   "看不見",
   "再見面"
  ],
  "answer": 1,
  "option_tags": [
   "word-part",
   "ok",
   "unrelated",
   "word-part"
  ],
  "option_why": [
   "「晉見」不是偷看。",
   "",
   "和看不看得見無關。",
   "「晉」不是「再一次」的意思。"
  ],
  "hints": [
   "第1層：「晉」有前往、進去的意思。",
   "第2層：小村長是去見誰？",
   "第3層：先刪掉一個：「晉見」是偷偷看嗎？"
  ],
  "explanation": "「晉見」就是拜見，常用在去見地位比較高的人。「晉」有前往、進見的意思。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1033-018",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第九課 王子折箭",
  "node": 1033,
  "source_ref": "翰林 四上 國語 第九課〈王子折箭〉語詞「祈福」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-6",
   "國語 4-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-use",
  "variant_group": "CH4-use-L09",
  "level": 2,
  "type": "choice",
  "scene": "過年時，奶奶點了一盞燈，希望全家平安健康。",
  "stem": "這句話可以用哪一個詞來說明？奶奶在（　）。",
  "options": [
   "懶散",
   "爭吵",
   "祈福",
   "煩惱"
  ],
  "answer": 2,
  "option_tags": [
   "other-word",
   "other-word",
   "ok",
   "other-word"
  ],
  "option_why": [
   "懶散是懶惰散漫。",
   "爭吵是吵架，和希望平安無關。",
   "",
   "煩惱是心裡不快活。"
  ],
  "hints": [
   "第1層：奶奶心裡希望的是好事。",
   "第2層：奶奶點燈的時候，心裡在想什麼？",
   "第3層：先刪掉一個：奶奶是在吵架嗎？"
  ],
  "explanation": "「祈福」是祈求上天賜予福氣。奶奶希望全家平安，就是在祈福。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1033-019",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第九課 王子折箭",
  "node": 1033,
  "source_ref": "翰林 四上 國語 第九課〈王子折箭〉語詞「爭吵」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-6",
   "國語 4-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-use",
  "variant_group": "CH4-use-L09",
  "level": 2,
  "type": "choice",
  "scene": "兩兄弟為了搶遙控器，大聲（　）起來，媽媽趕快過來勸。",
  "stem": "括號裡最適合填哪一個詞？",
  "options": [
   "康復",
   "祈福",
   "晉見",
   "爭吵"
  ],
  "answer": 3,
  "option_tags": [
   "other-word",
   "other-word",
   "other-word",
   "ok"
  ],
  "option_why": [
   "康復是病好了，不合句意。",
   "祈福是求福氣，不合句意。",
   "晉見是拜見，不合句意。",
   ""
  ],
  "hints": [
   "第1層：兩兄弟在搶東西。",
   "第2層：大聲……起來，媽媽才要勸。",
   "第3層：先刪掉一個：兩兄弟是生病了嗎？"
  ],
  "explanation": "「爭吵」是爭鬥吵鬧。兩兄弟搶遙控器、大聲吵，就是爭吵。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1033-020",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第九課 王子折箭",
  "node": 1033,
  "source_ref": "翰林 四上 國語 第九課〈王子折箭〉語詞「善戰」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-4",
   "國語 4-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-polysemy",
  "variant_group": "CH4-poly-L09",
  "level": 3,
  "type": "choice",
  "scene": "故事裡的將軍非常善戰，帶兵從來沒有輸過。",
  "stem": "「善戰」的「善」是什麼意思？",
  "options": [
   "很會、擅長",
   "好心、善良",
   "交好、親善",
   "做好事"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "other-sense",
   "other-sense",
   "other-sense"
  ],
  "option_why": [
   "",
   "這是「善良」的意思，不合句意。",
   "這是「親善」的意思，不合句意。",
   "這是「行善」的意思，不合句意。"
  ],
  "hints": [
   "第1層：「善戰」是說將軍打仗的能力。",
   "第2層：從來沒有輸過，表示他怎麼樣？",
   "第3層：先刪掉一個：打仗厲害和「做好事」有關嗎？"
  ],
  "explanation": "「善戰」是善於作戰，這裡的「善」是很會、擅長的意思，和「善於」的「善」相同。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1033-021",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第九課 王子折箭",
  "node": 1033,
  "source_ref": "翰林 四上 國語 第九課〈王子折箭〉生字「盡」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-4",
   "國語 4-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-polysemy",
  "variant_group": "CH4-poly-L09",
  "level": 3,
  "type": "choice",
  "scene": "比賽前，教練說：「只要大家盡力，輸贏都沒關係。」",
  "stem": "「盡力」的「盡」是什麼意思？",
  "options": [
   "很快地",
   "全部用出來",
   "完結、結束",
   "最前面"
  ],
  "answer": 1,
  "option_tags": [
   "other-sense",
   "ok",
   "other-sense",
   "other-sense"
  ],
  "option_why": [
   "「盡」沒有「很快」的意思。",
   "",
   "這是「無窮無盡」的盡，不合句意。",
   "「盡」沒有「最前面」的意思。"
  ],
  "hints": [
   "第1層：教練希望大家怎麼比賽？",
   "第2層：教練希望大家用多少力氣？",
   "第3層：先刪掉一個：「盡力」和「很快」有關嗎？"
  ],
  "explanation": "「盡力」是竭力，把力氣全部用出來；「無窮無盡」的「盡」才是完結的意思。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1033-022",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第九課 王子折箭",
  "node": 1033,
  "source_ref": "翰林 四上 國語 第九課〈王子折箭〉生字「善」「惡」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-5",
   "國語 Ab-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-antonym",
  "variant_group": "CH4-meaning-L09b",
  "level": 2,
  "type": "choice",
  "scene": "阿咕在讀寓言，裡面有一句：「要分辨善和惡。」",
  "stem": "「善」和「惡」的意思是什麼關係？",
  "options": [
   "沒有關係",
   "意思相同",
   "意思相反",
   "一個是動作"
  ],
  "answer": 2,
  "option_tags": [
   "unrelated",
   "same",
   "ok",
   "unrelated"
  ],
  "option_why": [
   "兩個字正好是一組相對的字。",
   "善是好，惡是壞，意思不同。",
   "",
   "兩個字都不是動作。"
  ],
  "hints": [
   "第1層：「善」是好的、美好的。",
   "第2層：「惡」是壞的、不好的。",
   "第3層：先刪掉一個：好和壞的意思一樣嗎？"
  ],
  "explanation": "「善」是好、「惡」是壞，兩個字意思相反。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 }
];
