/*
 * 勇者大冒險II — 第 7 章（屏東縣）戰鬥草稿資料：怪物 9 隻、野怪配置 11 張圖、題目 97 題
 * 由 tools/build_chapter_battle.js 產生。來源：tools/chapters/ch07_battle.js、地圖白模與審查後題庫。
 * 請勿手動修改。怪物的圖暫借現有資產（draft_art）。
 */
window.MONSTERS_C07_DRAFT = {
 "c07_palmshade": {
  "kind": "wild",
  "boss": false,
  "subject": null,
  "name": "搖搖椰影",
  "sprite": "mon_c07_palmshade",
  "cat": "在地自然系",
  "elem": "木",
  "tpl": "均衡",
  "level": 20,
  "hp": 56,
  "atk": 21,
  "pdef": 23,
  "mdef": 23,
  "agi": 32,
  "exp": 14,
  "gold": 8,
  "six": {
   "STR": 21,
   "VIT": 46,
   "AGI": 32,
   "INT": 21,
   "SPI": 46,
   "LUK": 23
  },
  "stars": [
   1,
   2
  ],
  "skill": {
   "name": "椰葉掃掃",
   "rate": 0.2,
   "act": "椰葉影子一下子變長，從腳邊掃過去",
   "kind": "phys",
   "hit": 0.1
  },
  "drops": [
   {
    "item": "c07_potion",
    "rate": 0.03
   }
  ],
  "desc": "在草地上搖來搖去的椰子樹影",
  "wake": "影子縮回樹下，安靜地跟著樹葉搖。",
  "draft_art": true,
  "draft_art_from": "mon_c07_palmshade",
  "q_nodes": [
   "數學-1060",
   "自然-1032",
   "社會-1042",
   "英語-1040"
  ]
 },
 "c07_downslope": {
  "kind": "wild",
  "boss": false,
  "subject": null,
  "name": "呼呼落山風",
  "sprite": "mon_c07_downslope",
  "cat": "在地自然系",
  "elem": "風",
  "tpl": "快腳",
  "level": 21,
  "hp": 46,
  "atk": 21,
  "pdef": 19,
  "mdef": 19,
  "agi": 45,
  "exp": 15,
  "gold": 8,
  "six": {
   "STR": 21,
   "VIT": 38,
   "AGI": 45,
   "INT": 21,
   "SPI": 38,
   "LUK": 24
  },
  "stars": [
   1,
   2
  ],
  "skill": {
   "name": "落山強風",
   "rate": 0.2,
   "act": "身體斜斜地從高處衝下來，捲起一陣沙",
   "kind": "phys",
   "hit": 0.1
  },
  "drops": [
   {
    "item": "c07_potion",
    "rate": 0.03
   }
  ],
  "desc": "從山上往海邊衝的強風",
  "wake": "風停了，細沙落回地上。",
  "draft_art": true,
  "draft_art_from": "mon_c07_downslope",
  "q_nodes": [
   "數學-1060",
   "自然-1032",
   "社會-1042",
   "英語-1040"
  ]
 },
 "c07_tropicrain": {
  "kind": "wild",
  "boss": false,
  "subject": null,
  "name": "嘩啦熱帶雨",
  "sprite": "mon_c07_tropicrain",
  "cat": "在地自然系",
  "elem": "水",
  "tpl": "飄浮",
  "level": 22,
  "hp": 52,
  "atk": 22,
  "pdef": 15,
  "mdef": 38,
  "agi": 39,
  "exp": 17,
  "gold": 8,
  "six": {
   "STR": 22,
   "VIT": 30,
   "AGI": 39,
   "INT": 22,
   "SPI": 76,
   "LUK": 25
  },
  "stars": [
   1,
   3
  ],
  "skill": {
   "name": "午後大雷雨",
   "rate": 0.2,
   "act": "頭上的積雨雲一下子變大，嘩啦啦下一陣大雨",
   "kind": "magic",
   "hit": 0.3
  },
  "drops": [
   {
    "item": "c07_picture_card",
    "rate": 1,
    "quest": "Q4_C07_S5",
    "need": 3
   },
   {
    "item": "c07_potion",
    "rate": 0.03
   }
  ],
  "desc": "頂著積雨雲的一陣大雨",
  "wake": "雨停了，散成幾滴小水珠，出了一點太陽。",
  "draft_art": true,
  "draft_art_from": "mon_c07_tropicrain",
  "q_nodes": [
   "數學-1060",
   "自然-1032",
   "社會-1042",
   "英語-1040"
  ]
 },
 "c07_hotgust": {
  "kind": "wild",
  "boss": false,
  "subject": null,
  "name": "熱烘烘南國熱風",
  "sprite": "mon_c07_hotgust",
  "cat": "在地自然系",
  "elem": "火",
  "tpl": "大塊頭",
  "level": 23,
  "hp": 88,
  "atk": 26,
  "pdef": 26,
  "mdef": 21,
  "agi": 25,
  "exp": 18,
  "gold": 9,
  "six": {
   "STR": 26,
   "VIT": 52,
   "AGI": 25,
   "INT": 26,
   "SPI": 42,
   "LUK": 26
  },
  "stars": [
   1,
   3
  ],
  "skill": {
   "name": "熱浪一波波",
   "rate": 0.2,
   "act": "整片熱空氣抖一下，一波一波熱浪推過來",
   "kind": "magic",
   "hit": 0.3
  },
  "drops": [
   {
    "item": "c07_potion",
    "rate": 0.03
   }
  ],
  "desc": "沙灘上晃來晃去的一大片熱空氣",
  "wake": "涼下來了，變成一陣海風吹走。",
  "draft_art": true,
  "draft_art_from": "mon_c07_hotgust",
  "q_nodes": [
   "數學-1060",
   "自然-1032",
   "社會-1042",
   "英語-1040"
  ]
 },
 "c07_wirebug": {
  "kind": "wild",
  "boss": false,
  "subject": null,
  "name": "發條電線蟲",
  "sprite": "mon_c07_wirebug",
  "cat": "發條機關",
  "elem": "金",
  "tpl": "發條機關",
  "level": 24,
  "hp": 72,
  "atk": 25,
  "pdef": 34,
  "mdef": 26,
  "agi": 32,
  "exp": 19,
  "gold": 9,
  "six": {
   "STR": 25,
   "VIT": 68,
   "AGI": 32,
   "INT": 25,
   "SPI": 52,
   "LUK": 27
  },
  "stars": [
   1,
   3
  ],
  "skill": {
   "name": "插頭電光",
   "rate": 0.2,
   "act": "尾巴的插頭一甩，冒出一圈藍色小電光",
   "kind": "magic",
   "hit": 0.3
  },
  "drops": [
   {
    "item": "c07_potion",
    "rate": 0.05
   }
  ],
  "desc": "尾巴是插頭的發條小蟲",
  "wake": "發條鬆了，插頭鬆脫，掉出一顆小齒輪。",
  "draft_art": true,
  "draft_art_from": "mon_c07_wirebug",
  "q_nodes": [
   "數學-1060",
   "自然-1032",
   "社會-1042",
   "英語-1040"
  ]
 },
 "c07_e_fusebox": {
  "name": "發條配電箱滋滋號（精英）",
  "short_name": "滋滋號",
  "sprite": "mon_c07_fusebox",
  "kind": "elite",
  "boss": false,
  "subject": null,
  "cat": "發條機關",
  "elem": "光",
  "tpl": "發條機關",
  "escort": "c07_wirebug",
  "level": 25,
  "hp": 228,
  "atk": 35,
  "pdef": 36,
  "mdef": 28,
  "agi": 33,
  "exp": 81,
  "gold": 39,
  "six": {
   "STR": 35,
   "VIT": 72,
   "AGI": 33,
   "INT": 35,
   "SPI": 56,
   "LUK": 28
  },
  "stars": [
   2,
   2
  ],
  "skill": {
   "name": "燈泡亂閃",
   "rate": 0.3,
   "act": "箱門一開，一排小燈泡一起亂閃，閃得人眼花",
   "kind": "magic",
   "hit": 0.4
  },
  "drops": [
   {
    "item": "c07_potion",
    "rate": 0.5
   },
   {
    "item": "c07_candy",
    "rate": 0.2
   }
  ],
  "desc": "裝滿小燈泡的發條配電箱",
  "wake": "發條鬆了，箱門打開，露出保險絲。",
  "draft_art": true,
  "draft_art_from": "mon_c07_fusebox",
  "q_nodes": [
   "數學-1060",
   "自然-1032",
   "社會-1042",
   "英語-1040"
  ]
 },
 "c07_m_switch": {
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
  "name": "發條大開關啪啪號（迷宮小頭目）",
  "short_name": "啪啪號",
  "sprite": "boss_c07_switch",
  "kind": "mboss",
  "cat": "發條機關",
  "elem": "闇",
  "phase_q": 3,
  "dialog_before": "D_C07_MINIBOSS_A",
  "dialog_after": "D_C07_PD_SWITCH_WIN",
  "level": 25,
  "hp": 449,
  "atk": 33,
  "pdef": 28,
  "mdef": 28,
  "agi": 39,
  "exp": 203,
  "gold": 97,
  "six": {
   "STR": 33,
   "VIT": 56,
   "AGI": 39,
   "INT": 33,
   "SPI": 56,
   "LUK": 28
  },
  "stars": [
   2,
   3
  ],
  "skill": {
   "name": "啪一聲關燈",
   "rate": 0.35,
   "act": "大開關「啪」地往下扳，整間一下子全暗",
   "kind": "phys",
   "hit": 0.3
  },
  "desc": "會自己扳來扳去的發條大開關",
  "wake": "發條轉完，開關卡在「開」，牆上的電路圖亮起來。",
  "draft_art": true,
  "draft_art_from": "boss_c07_switch",
  "q_nodes": [
   "數學-1060",
   "自然-1032",
   "社會-1042",
   "英語-1040"
  ]
 },
 "b07_huabu": {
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
  "name": "客家花布俠（怪盜變裝）",
  "short_name": "客家花布俠",
  "sprite": "boss_b07_huabu",
  "kind": "tboss1",
  "cat": "怪盜",
  "elem": "金",
  "phase_q": 2,
  "next_stage": "b07_paipai",
  "heal_before": true,
  "dialog_before": "D_C07_BOSS_1A",
  "dialog_after": "D_C07_BOSS_1B",
  "dialog_retry": "D_C07_BOSS_1_RETRY",
  "level": 25,
  "hp": 359,
  "atk": 31,
  "pdef": 28,
  "mdef": 28,
  "agi": 39,
  "exp": 203,
  "gold": 97,
  "six": {
   "STR": 31,
   "VIT": 56,
   "AGI": 39,
   "INT": 31,
   "SPI": 56,
   "LUK": 28
  },
  "stars": [
   2,
   3
  ],
  "skill": {
   "name": "花布披風旋風",
   "rate": 0.35,
   "act": "花布披風一甩轉一圈，再打開鐵骨摺扇擺姿勢",
   "kind": "phys",
   "hit": 0.3
  },
  "desc": "披著大花布、自稱俠客的人",
  "wake": "花布俠一轉身，大花布披風飄了起來。",
  "draft_art": true,
  "draft_art_from": "boss_b07_huabu",
  "q_nodes": [
   "數學-1060",
   "自然-1032",
   "社會-1042",
   "英語-1040"
  ]
 },
 "b07_paipai": {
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
  "name": "發條鮪魚拍拍號",
  "short_name": "拍拍號",
  "sprite": "boss_b07_paipai",
  "kind": "tboss2",
  "cat": "發條機關",
  "elem": "水",
  "stage": 2,
  "phase_q": 2,
  "dialog_after": "D_C07_BOSS_2_WIN",
  "level": 26,
  "hp": 461,
  "atk": 33,
  "pdef": 29,
  "mdef": 29,
  "agi": 40,
  "exp": 217,
  "gold": 102,
  "six": {
   "STR": 33,
   "VIT": 58,
   "AGI": 40,
   "INT": 33,
   "SPI": 58,
   "LUK": 29
  },
  "stars": [
   2,
   3
  ],
  "skill": {
   "name": "尾巴拍擊",
   "rate": 0.35,
   "act": "鐵皮尾巴左右用力一拍，濺起一大片水花",
   "kind": "phys",
   "hit": 0.3
  },
  "desc": "鐵皮做的發條大鮪魚",
  "wake": "發條快轉完了，拍拍號的動作越來越慢。",
  "draft_art": true,
  "draft_art_from": "boss_b07_paipai",
  "q_nodes": [
   "數學-1060",
   "自然-1032",
   "社會-1042",
   "英語-1040"
  ]
 }
};
window.ITEMS_C07_DRAFT = {
 "c07_potion": {
  "name": "回復藥",
  "sprite": "item_herb",
  "price": 42,
  "kind": "consumable",
  "effect": {
   "hp": 70
  },
  "desc": "回復 70 點體力。"
 },
 "c07_picture_card": {
  "name": "圖畫卡",
  "sprite": "item_c07_picture_card",
  "kind": "material",
  "price": 0,
  "quest": true,
  "desc": "排灣族姊姊畫的天氣圖畫卡。"
 },
 "c07_candy": {
  "name": "提神糖",
  "sprite": "item_c01_candy",
  "price": 42,
  "kind": "consumable",
  "effect": {
   "mp": 19
  },
  "desc": "回復 19 點魔力。"
 },
 "c07_shrimpcake": {
  "name": "櫻花蝦煎餅",
  "sprite": "item_c01_cake",
  "price": 84,
  "kind": "consumable",
  "effect": {
   "hp": 120
  },
  "desc": "回復 120 點體力。"
 },
 "c07_halfpotion": {
  "name": "小瓶回復藥",
  "sprite": "item_c01_detox",
  "price": 23,
  "kind": "consumable",
  "effect": {
   "hp": 35
  },
  "desc": "回復 35 點體力。"
 },
 "c07_smoke": {
  "name": "煙霧彈",
  "sprite": "item_c01_smoke",
  "price": 21,
  "kind": "consumable",
  "effect": {
   "flee": true,
   "no_boss": true
  },
  "desc": "一般戰鬥一定能逃走，頭目戰不能用。"
 },
 "c07_sword": {
  "name": "城門磚紋劍",
  "sprite": "item_steel_sword",
  "fam": "sword",
  "jobs": [
   "swordsman"
  ],
  "price": 820,
  "kind": "weapon",
  "atk": 14,
  "def": 0,
  "mp": 0,
  "desc": "城門磚紋劍，攻擊 +14。"
 },
 "c07_axe": {
  "name": "製冰鐵鎚",
  "sprite": "item_anchor_axe",
  "fam": "axe",
  "jobs": [
   "swordsman",
   "sailor"
  ],
  "price": 820,
  "kind": "weapon",
  "atk": 14,
  "def": 0,
  "mp": 0,
  "desc": "製冰鐵鎚，攻擊 +14。"
 },
 "c07_gloves": {
  "name": "藍染布拳套",
  "sprite": "item_gloves",
  "fam": "fist",
  "jobs": [
   "fighter"
  ],
  "price": 820,
  "kind": "weapon",
  "atk": 14,
  "def": 0,
  "mp": 0,
  "desc": "藍染布拳套，攻擊 +14。"
 },
 "c07_staff": {
  "name": "香蕉葉木杖",
  "sprite": "item_staff",
  "fam": "staff",
  "jobs": [
   "mage",
   "priest"
  ],
  "price": 820,
  "kind": "weapon",
  "atk": 11,
  "def": 0,
  "mp": 11,
  "desc": "香蕉葉木杖，攻擊 +11、魔力 +11。"
 },
 "c07_bow": {
  "name": "竹編彈弓",
  "sprite": "item_bow",
  "fam": "dagger",
  "jobs": [
   "dancer",
   "archer",
   "merchant"
  ],
  "price": 820,
  "kind": "weapon",
  "atk": 14,
  "def": 0,
  "mp": 0,
  "desc": "竹編彈弓，攻擊 +14。"
 },
 "c07_bell": {
  "name": "拍賣手搖鈴",
  "sprite": "item_clapper",
  "fam": "perform",
  "jobs": [
   "dancer",
   "bard",
   "jester"
  ],
  "price": 820,
  "kind": "weapon",
  "atk": 14,
  "def": 0,
  "mp": 0,
  "desc": "拍賣手搖鈴，攻擊 +14。"
 },
 "c07_ropewhip": {
  "name": "漁網繩鞭",
  "sprite": "item_whip",
  "fam": "whip",
  "jobs": [
   "shepherd",
   "tamer"
  ],
  "price": 820,
  "kind": "weapon",
  "atk": 14,
  "def": 0,
  "mp": 0,
  "desc": "漁網繩鞭，攻擊 +14。"
 },
 "c07_dart": {
  "name": "蓮霧鈴飛鏢",
  "sprite": "item_c01_dart_rope",
  "fam": "knife",
  "jobs": [
   "thief"
  ],
  "price": 820,
  "kind": "weapon",
  "atk": 14,
  "def": 0,
  "mp": 0,
  "desc": "蓮霧鈴飛鏢，攻擊 +14。"
 },
 "c07_heavy": {
  "name": "漁港工作鎧",
  "sprite": "item_heavy_armor",
  "fam": "heavy",
  "jobs": [
   "swordsman",
   "sailor"
  ],
  "price": 660,
  "kind": "armor",
  "atk": 0,
  "def": 9,
  "mdef": 0,
  "mp": 0,
  "desc": "漁港工作鎧，物防 +9。"
 },
 "c07_light": {
  "name": "南國透氣背心",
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
  "price": 660,
  "kind": "armor",
  "atk": 0,
  "def": 9,
  "mdef": 0,
  "mp": 0,
  "desc": "南國透氣背心，物防 +9。"
 },
 "c07_robe": {
  "name": "藍染長袍",
  "sprite": "item_robe",
  "fam": "robe",
  "jobs": [
   "mage",
   "priest",
   "bard"
  ],
  "price": 660,
  "kind": "armor",
  "atk": 0,
  "def": 7,
  "mdef": 8,
  "mp": 0,
  "desc": "藍染長袍，物防 +7、魔防 +8。"
 },
 "c07_paddle": {
  "name": "椰子葉扇",
  "sprite": "item_starter_stick",
  "fam": "gen",
  "jobs": null,
  "price": 660,
  "kind": "weapon",
  "atk": 11,
  "def": 0,
  "mp": 0,
  "desc": "椰子葉扇，攻擊 +11。"
 },
 "c07_cap": {
  "name": "冬夏兩用帽",
  "sprite": "item_c01_vest",
  "fam": "gen",
  "jobs": null,
  "price": 530,
  "kind": "armor",
  "atk": 0,
  "def": 7,
  "mdef": 0,
  "mp": 0,
  "desc": "冬夏兩用帽，物防 +7。"
 },
 "c07_fine_gloves": {
  "name": "藍染布拳套・精良",
  "sprite": "item_gloves",
  "fam": "fist",
  "jobs": [
   "fighter"
  ],
  "price": 1800,
  "kind": "weapon",
  "atk": 18,
  "def": 0,
  "mp": 0,
  "desc": "藍染布拳套・精良，攻擊 +18。"
 },
 "c07_fine_light": {
  "name": "南國透氣背心・精良",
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
  "price": 1450,
  "kind": "armor",
  "atk": 0,
  "def": 12,
  "mdef": 0,
  "mp": 0,
  "desc": "南國透氣背心・精良，物防 +12。"
 },
 "c07_taro_dry": {
  "name": "芋頭乾",
  "sprite": "item_c01_cake",
  "price": 0,
  "kind": "consumable",
  "effect": {
   "hp": 35
  },
  "desc": "回復 35 點體力。"
 },
 "c07_cinavu": {
  "name": "吉拿富",
  "sprite": "item_c01_cake",
  "price": 0,
  "kind": "consumable",
  "effect": {
   "hp": 70
  },
  "desc": "回復 70 點體力。"
 }
};
window.ITEM_ON_GET_C07_DRAFT = {};
window.SPAWNS_C07_DRAFT = {
 "P02": [
  {
   "monster": "c07_palmshade",
   "count": 2,
   "area": [
    3,
    26,
    19,
    7
   ],
   "note": "西南草地的樹影"
  },
  {
   "monster": "c07_palmshade",
   "count": 1,
   "area": [
    34,
    26,
    19,
    10
   ],
   "note": "東南草地的樹影"
  }
 ],
 "P03": [
  {
   "monster": "b07_huabu",
   "count": 1,
   "area": [
    27,
    17,
    1,
    1
   ],
   "boss": true,
   "quest": "Q4_C07_M6",
   "note": "城門前廣場（變裝→識破→原裝）",
   "at": {
    "x": 27,
    "y": 17
   },
   "respawn": "never"
  }
 ],
 "P04": [
  {
   "monster": "c07_tropicrain",
   "count": 2,
   "area": [
    36,
    27,
    15,
    9
   ],
   "note": "蓮霧園田邊"
  },
  {
   "monster": "c07_tropicrain",
   "count": 1,
   "area": [
    36,
    3,
    6,
    13
   ],
   "note": "北側田野西段（和聖殿圍籬隔 2 格以上）"
  }
 ],
 "P05": [
  {
   "monster": "c07_downslope",
   "count": 2,
   "area": [
    26,
    37,
    16,
    8
   ],
   "note": "沙灘步道西段（落山風）"
  },
  {
   "monster": "c07_hotgust",
   "count": 2,
   "area": [
    42,
    37,
    15,
    8
   ],
   "note": "沙灘步道東段（熱風）"
  }
 ],
 "P06": [
  {
   "monster": "c07_tropicrain",
   "count": 3,
   "area": [
    7,
    23,
    26,
    7
   ],
   "note": "溪邊步道（支線 S5 的圖畫卡從這裡掉）"
  },
  {
   "monster": "c07_palmshade",
   "count": 1,
   "area": [
    46,
    17,
    9,
    7
   ],
   "note": "觀景台"
  }
 ],
 "PD1": [
  {
   "monster": "c07_wirebug",
   "count": 1,
   "area": [
    7,
    25,
    10,
    9
   ],
   "note": "西南舊機房"
  },
  {
   "monster": "c07_wirebug",
   "count": 1,
   "area": [
    40,
    2,
    7,
    9
   ],
   "note": "東北電線倉"
  },
  {
   "monster": "c07_e_fusebox",
   "count": 1,
   "area": [
    55,
    12,
    1,
    1
   ],
   "boss": true,
   "elite": true,
   "note": "東配電間固定位置（精英＋1 隻 c07_wirebug；打倒後掉保險絲）",
   "at": {
    "x": 55,
    "y": 12
   },
   "respawn": "never",
   "group": [
    "c07_wirebug"
   ]
  },
  {
   "monster": "c07_wirebug",
   "count": 2,
   "area": [
    2,
    13,
    12,
    11
   ],
   "note": "西邊倉庫（v2 新區）"
  },
  {
   "monster": "c07_wirebug",
   "count": 1,
   "area": [
    52,
    14,
    6,
    10
   ],
   "note": "東配電間南半（02：精英旁有 1 隻 wirebug）"
  }
 ],
 "PD2": [
  {
   "monster": "c07_wirebug",
   "count": 2,
   "area": [
    15,
    20,
    21,
    6
   ],
   "note": "岔路大廳"
  },
  {
   "monster": "c07_m_switch",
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
 "PL1": [
  {
   "monster": "c07_tropicrain",
   "short": "熱帶雨",
   "count": 1,
   "area": [
    13,
    33,
    15,
    7
   ],
   "note": "林道 A（S0→F1，5 格寬）"
  },
  {
   "monster": "c07_palmshade",
   "short": "棕櫚影",
   "count": 1,
   "area": [
    40,
    31,
    11,
    9
   ],
   "note": "F1 東錯路環"
  },
  {
   "monster": "c07_tropicrain",
   "short": "熱帶雨",
   "count": 1,
   "area": [
    30,
    16,
    6,
    10
   ],
   "note": "林道 B（F1→S1，6 格寬）"
  },
  {
   "monster": "c07_tropicrain",
   "short": "熱帶雨",
   "count": 1,
   "area": [
    13,
    9,
    13,
    7
   ],
   "note": "林道 C（S1→F2，5 格寬）"
  },
  {
   "monster": "c07_palmshade",
   "short": "棕櫚影",
   "count": 1,
   "area": [
    1,
    19,
    11,
    9
   ],
   "note": "F2 南錯路環"
  }
 ],
 "PL2": [
  {
   "monster": "c07_tropicrain",
   "short": "熱帶雨",
   "count": 1,
   "area": [
    37,
    13,
    6,
    15
   ],
   "note": "林道 D1（S2→F3 北上，5 格寬）"
  },
  {
   "monster": "c07_tropicrain",
   "short": "熱帶雨",
   "count": 1,
   "area": [
    27,
    7,
    16,
    6
   ],
   "note": "林道 D2（S2→F3 西行，5 格寬）"
  },
  {
   "monster": "c07_hotgust",
   "short": "熱風",
   "count": 1,
   "area": [
    14,
    17,
    11,
    9
   ],
   "note": "F3 南錯路環"
  },
  {
   "monster": "c07_hotgust",
   "short": "熱風",
   "count": 1,
   "area": [
    3,
    8,
    10,
    20
   ],
   "note": "F3→S3 林道（西口＋南下）"
  }
 ],
 "RK1": [
  {
   "monster": "c07_tropicrain",
   "short": "熱帶雨",
   "count": 1,
   "area": [
    15,
    29,
    7,
    10
   ],
   "note": "步道 A（B0→F1，5 格寬）"
  },
  {
   "monster": "c07_downslope",
   "short": "落山風",
   "count": 1,
   "area": [
    1,
    18,
    9,
    9
   ],
   "note": "F1 西錯路環"
  },
  {
   "monster": "c07_tropicrain",
   "short": "熱帶雨",
   "count": 1,
   "area": [
    13,
    6,
    9,
    9
   ],
   "note": "F1 北錯路環"
  },
  {
   "monster": "c07_tropicrain",
   "short": "熱帶雨",
   "count": 1,
   "area": [
    33,
    18,
    11,
    8
   ],
   "note": "步道 B（S1→F2，6 格寬）"
  },
  {
   "monster": "c07_downslope",
   "short": "落山風",
   "count": 1,
   "area": [
    43,
    6,
    9,
    9
   ],
   "note": "F2 北錯路環"
  },
  {
   "monster": "c07_tropicrain",
   "short": "熱帶雨",
   "count": 1,
   "area": [
    43,
    29,
    9,
    9
   ],
   "note": "F2 南錯路環"
  }
 ],
 "RK2": [
  {
   "monster": "c07_tropicrain",
   "short": "熱帶雨",
   "count": 1,
   "area": [
    19,
    20,
    7,
    9
   ],
   "note": "碎石路 C（S2→F3，7 格寬）"
  },
  {
   "monster": "c07_hotgust",
   "short": "熱風",
   "count": 1,
   "area": [
    7,
    10,
    9,
    9
   ],
   "note": "F3 西錯路環"
  },
  {
   "monster": "c07_tropicrain",
   "short": "熱帶雨",
   "count": 1,
   "area": [
    28,
    10,
    11,
    7
   ],
   "note": "碎石路 D（F3→F4，5 格寬）"
  },
  {
   "monster": "c07_hotgust",
   "short": "熱風",
   "count": 1,
   "area": [
    20,
    1,
    9,
    9
   ],
   "note": "F4 西錯路環"
  }
 ]
};
window.SAFE_ZONES_C07_DRAFT = {
 "P01": [
  [
   2,
   8,
   68,
   13
  ]
 ],
 "P02": [
  [
   22,
   3,
   31,
   15
  ]
 ],
 "P04": [
  [
   3,
   3,
   30,
   13
  ],
  [
   2,
   21,
   24,
   17
  ]
 ],
 "P05": [
  [
   44,
   24,
   26,
   13
  ],
  [
   28,
   9,
   24,
   10
  ]
 ],
 "P06": [
  [
   30,
   4,
   12,
   10
  ]
 ],
 "PL1": [
  [
   2,
   31,
   11,
   10
  ],
  [
   28,
   29,
   12,
   11
  ],
  [
   28,
   8,
   15,
   8
  ],
  [
   2,
   6,
   11,
   13
  ]
 ],
 "PL2": [
  [
   35,
   28,
   10,
   7
  ],
  [
   14,
   4,
   11,
   13
  ],
  [
   1,
   28,
   13,
   7
  ]
 ],
 "RK1": [
  [
   22,
   31,
   15,
   10
  ],
  [
   11,
   16,
   14,
   13
  ],
  [
   25,
   17,
   8,
   10
  ],
  [
   44,
   16,
   10,
   13
  ]
 ],
 "RK2": [
  [
   17,
   29,
   13,
   6
  ],
  [
   19,
   10,
   9,
   9
  ],
  [
   32,
   1,
   9,
   9
  ],
  [
   41,
   1,
   6,
   11
  ],
  [
   40,
   12,
   8,
   9
  ]
 ]
};
window.MAP_PATCH_C07_DRAFT = {
 "P01": {
  "chapter": 7,
  "battle_bg": "town",
  "shop": {
   "x": 26,
   "y": 8,
   "npc": "c07_snack",
   "shop_id": "c07_food_pingtung"
  }
 },
 "P02": {
  "chapter": 7,
  "battle_bg": "c01_yuanshan"
 },
 "P03": {
  "chapter": 7,
  "battle_bg": "c01_yuanshan"
 },
 "P04": {
  "chapter": 7,
  "battle_bg": "c01_yuanshan"
 },
 "P05": {
  "chapter": 7,
  "battle_bg": "harbor"
 },
 "P06": {
  "chapter": 7,
  "battle_bg": "c01_yuanshan"
 },
 "PI1": {
  "chapter": 7,
  "battle_bg": "town",
  "inn": {
   "x": 11,
   "y": 4,
   "npc": "c07_inn",
   "name": "屏東旅店",
   "price": 13,
   "freeIfBroke": true
  }
 },
 "PI2": {
  "chapter": 7,
  "battle_bg": "town",
  "shop": {
   "x": 8,
   "y": 6,
   "npc": "c07_shop",
   "shop_id": "c07_item_pingtung"
  },
  "extra_shops": [
   {
    "x": 23,
    "y": 6,
    "npc": "c07_smith",
    "shop_id": "c07_gear_pingtung"
   }
  ]
 },
 "PI3": {
  "chapter": 7,
  "battle_bg": "town"
 },
 "PI4": {
  "chapter": 7,
  "battle_bg": "town"
 },
 "PD1": {
  "chapter": 7,
  "battle_bg": "c01_tunnel"
 },
 "PD2": {
  "chapter": 7,
  "battle_bg": "c01_tunnel"
 },
 "PL1": {
  "chapter": 7,
  "battle_bg": "c01_yuanshan"
 },
 "PL2": {
  "chapter": 7,
  "battle_bg": "c01_yuanshan"
 },
 "RK1": {
  "chapter": 7,
  "battle_bg": "c01_yuanshan"
 },
 "RK2": {
  "chapter": 7,
  "battle_bg": "c01_yuanshan"
 }
};
window.SHOPS_C07_DRAFT = {
 "c07_food_pingtung": {
  "name": "名產攤",
  "items": [
   "c07_shrimpcake"
  ]
 },
 "c07_item_pingtung": {
  "name": "道具店",
  "items": [
   "c07_potion",
   "c07_halfpotion",
   "c07_candy",
   "c07_smoke",
   "eraser",
   "guide"
  ],
  "item_overrides": {
   "eraser": {
    "price": 112
   },
   "guide": {
    "price": 140
   }
  }
 },
 "c07_gear_pingtung": {
  "name": "武器防具店",
  "items": [
   "c07_sword",
   "c07_axe",
   "c07_gloves",
   "c07_staff",
   "c07_bow",
   "c07_bell",
   "c07_ropewhip",
   "c07_dart",
   "c07_heavy",
   "c07_light",
   "c07_robe",
   "c07_paddle",
   "c07_cap",
   "c07_fine_gloves",
   "c07_fine_light"
  ]
 }
};
window.JOKE_CARDS = Object.assign(window.JOKE_CARDS || {}, {
 "C_C07_JOKE_1": {
  "q": "一隻猴子走進城門，守門的人說什麼？",
  "a": "「歡迎光臨阿猴城！」因為牠就是阿猴啊！",
  "note": "小猴的鈸是我做的，很響吧。"
 },
 "C_C07_JOKE_2": {
  "q": "鮪魚最喜歡什麼時間？",
  "a": "「魚」樂時間！（「魚」和「娛」唸起來一樣喔。）",
  "note": "拍拍號的娛樂是拍水。"
 },
 "C_C07_JOKE_3": {
  "q": "花布為什麼一直臉紅？",
  "a": "因為它全身都是「大紅花」！",
  "note": "我的披風也是紅的，但我不害羞。"
 }
});
window.CURRICULUM_C07_DRAFT = {
 "nodes": {
  "數學-1060": {
   "subject": "數學",
   "term": "上",
   "unit": 6,
   "lesson": 0,
   "seq": 1060,
   "label": "第6單元 除法（6-1 除以一位數／6-2 除以二位數／6-3 除以三位數）",
   "codes": [],
   "teach_card": "TC_MA_1060",
   "draft": true
  },
  "自然-1032": {
   "subject": "自然",
   "term": "上",
   "unit": 3,
   "lesson": 2,
   "seq": 1032,
   "label": "3-2 溫度對物質的影響",
   "codes": [],
   "teach_card": "TC_SC_1032",
   "draft": true
  },
  "社會-1042": {
   "subject": "社會",
   "term": "上",
   "unit": 4,
   "lesson": 2,
   "seq": 1042,
   "label": "4-2 家鄉的多元服飾",
   "codes": [],
   "teach_card": "TC_SO_1042",
   "draft": true
  },
  "英語-1040": {
   "subject": "英語",
   "term": "上",
   "unit": 4,
   "lesson": 0,
   "seq": 1040,
   "label": "Unit 4 Do You Want Some Pizza?",
   "codes": [],
   "teach_card": "TC_EN_1040",
   "draft": true
  }
 },
 "route": [
  "P01"
 ],
 "maps": {
  "P01": {
   "add": [
    "數學-1060",
    "自然-1032",
    "社會-1042",
    "英語-1040"
   ]
  }
 },
 "inherit": {
  "P02": "P01",
  "P03": "P01",
  "P04": "P01",
  "P05": "P01",
  "P06": "P01",
  "PI1": "P01",
  "PI2": "P01",
  "PI3": "P01",
  "PI4": "P01",
  "PD1": "P01",
  "PD2": "P01",
  "PL1": "P01",
  "PL2": "P01",
  "RK1": "P01",
  "RK2": "P01"
 }
};
window.TEACH_CARDS_C07_DRAFT = {
 "TC_MA_1060": {
  "node": "數學-1060",
  "title": "第6單元 除法（6-1 除以一位數／6-2 除以二位數／6-3 除以三位數）",
  "example": "96 顆蓮霧平分裝成 4 箱，96÷4＝24，一箱裝 24 顆。",
  "point": "從最大的位數開始除。算完用乘法檢查：24×4 是不是 96？",
  "status": "draft"
 },
 "TC_SC_1032": {
  "node": "自然-1032",
  "title": "3-2 溫度對物質的影響",
  "example": "冰塊放在太陽下，溫度變高，就會慢慢融化成水。",
  "point": "溫度變高，冰會融化成水；溫度夠低，水會結成冰。",
  "status": "draft"
 },
 "TC_SO_1042": {
  "node": "社會-1042",
  "title": "4-2 家鄉的多元服飾",
  "example": "藍染的衣服、傳統服飾和學校制服，在不同的時候穿。",
  "point": "衣服和天氣、場合、文化有關。每個族群的服飾都值得尊重。",
  "status": "draft"
 },
 "TC_EN_1040": {
  "node": "英語-1040",
  "title": "Unit 4 Do You Want Some Pizza?",
  "example": "Do you want some pizza? Yes, I do.（你想吃披薩嗎？我想吃。）",
  "point": "問別人想不想要，用 Do you want some...?；想要就說 Yes, I do.；不想要就說 No, I don't.",
  "status": "draft"
 }
};
window.QUESTIONS_C07_DRAFT = [
 {
  "id": "MA-4A-06-101",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "6 除法",
  "node": 1060,
  "source_ref": "翰林 四上 數學 第6單元〈除法〉6-1 除以一位數（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-div-1digit",
  "variant_group": "MA4-06-d1",
  "level": 1,
  "type": "choice",
  "scene": "阿咕把 8460 顆彈珠平分給 6 個寶箱。",
  "stem": "每個寶箱分到幾顆？",
  "options": [
   "1410 顆",
   "141 顆",
   "1401 顆",
   "14100 顆"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "drop-zero",
   "zero-wrong-place",
   "extra-zero"
  ],
  "option_why": [
   "",
   "少了最後一個 0，141×6 只有 846。",
   "0 的位置放錯了，1401×6＝8406。",
   "多了一個 0，太大了。"
  ],
  "hints": [
   "第1層：從千位開始一位一位除。",
   "第2層：8÷6 商 1 餘 2，接著算 24÷6。",
   "第3層：算完用 6 乘你的答案，看看是不是 8460。"
  ],
  "explanation": "8460÷6＝1410。個位 0÷6 商 0，要在商的個位寫 0。",
  "fictional_numbers": false,
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-06-102",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "6 除法",
  "node": 1060,
  "source_ref": "翰林 四上 數學 第6單元〈除法〉6-1 除以一位數（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-div-1digit",
  "variant_group": "MA4-06-d1",
  "level": 2,
  "type": "number",
  "scene": "2345 張貼紙平分給 5 個班級。",
  "stem": "每個班級分到幾張？",
  "options": [],
  "answer": 469,
  "option_tags": null,
  "option_why": null,
  "unit_label": "張",
  "wrong_why": {
   "409": "百位除完還剩 3，要和十位的 4 合起來算 34÷5。",
   "479": "34÷5 商 6，不是 7。"
  },
  "hints": [
   "第1層：2 不夠 5 除，先看 23。",
   "第2層：23÷5 商 4 餘 3，接著把下一位放下來。",
   "第3層：每一步的餘數都要比 5 小，算完再用乘法驗算。"
  ],
  "explanation": "2345÷5＝469，驗算：5×469＝2345。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-06-103",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "6 除法",
  "node": 1060,
  "source_ref": "翰林 四上 數學 第6單元〈除法〉6-1 除以一位數（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-div-1digit",
  "variant_group": "MA4-06-d1",
  "level": 2,
  "type": "choice",
  "scene": "佳冬的蓮霧園阿姨要把 1000 顆蓮霧，每 7 顆裝成一盒。（虛構數字）",
  "stem": "1000÷7 的商和餘數是多少？",
  "options": [
   "14 餘 2",
   "142 餘 6",
   "141 餘 13",
   "143 餘 1"
  ],
  "answer": 1,
  "option_tags": [
   "drop-digit",
   "ok",
   "remainder-too-big",
   "over"
  ],
  "option_why": [
   "商少了一位，14×7 只有 98。",
   "",
   "餘數 13 比除數 7 大，還可以再除。",
   "7×143＝1001，比 1000 大。"
  ],
  "hints": [
   "第1層：1 不夠 7 除，先看 10。",
   "第2層：餘數一定要比除數小。",
   "第3層：算完用「7×商＋餘數」驗算，要等於 1000。"
  ],
  "explanation": "1000÷7＝142 餘 6，驗算：7×142＋6＝1000。",
  "fictional_numbers": true,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-06-104",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "6 除法",
  "node": 1060,
  "source_ref": "翰林 四上 數學 第6單元〈除法〉6-1 除以一位數（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-div-zero-q",
  "variant_group": "MA4-06-zero",
  "level": 2,
  "type": "choice",
  "scene": "4224 張門票平分給 4 個入口。",
  "stem": "每個入口分到幾張？",
  "options": [
   "1506 張",
   "1065 張",
   "1056 張",
   "156 張"
  ],
  "answer": 2,
  "option_tags": [
   "zero-wrong-place",
   "digit-swap",
   "ok",
   "drop-zero"
  ],
  "option_why": [
   "0 要寫在百位，不是十位。",
   "十位和個位的數字寫反了。",
   "",
   "百位 2 不夠 4 除，商的百位要寫 0。"
  ],
  "hints": [
   "第1層：先算 4÷4＝1。",
   "第2層：百位的 2 不夠 4 除，商要寫什麼？",
   "第3層：算完用 4 乘你的答案，看看是不是 4224。"
  ],
  "explanation": "4224÷4＝1056。百位 2 不夠 4 除，商的百位寫 0。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-06-105",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "6 除法",
  "node": 1060,
  "source_ref": "翰林 四上 數學 第6單元〈除法〉6-1 除以一位數（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-div-check",
  "variant_group": "MA4-06-d1",
  "level": 3,
  "type": "choice",
  "scene": "阿咕算出 3725÷8＝465 餘 5，阿哲想幫他驗算。",
  "stem": "下面哪一個算式可以用來驗算？",
  "options": [
   "8×465－5",
   "8×5＋465",
   "465÷8＋5",
   "8×465＋5"
  ],
  "answer": 3,
  "option_tags": [
   "sign-wrong",
   "mix-up",
   "wrong-op",
   "ok"
  ],
  "option_why": [
   "餘數要加回去，不是減掉。",
   "要用除數乘商，不是除數乘餘數。",
   "驗算要用乘法，不是再除一次。",
   ""
  ],
  "hints": [
   "第1層：驗算是把除法倒回去算。",
   "第2層：除數×商，再處理餘數。",
   "第3層：算出來要等於被除數 3725。"
  ],
  "explanation": "驗算除法：除數×商＋餘數＝被除數，8×465＋5＝3725。",
  "fictional_numbers": false,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-06-201",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "6 除法",
  "node": 1060,
  "source_ref": "翰林 四上 數學 第6單元〈除法〉6-2 除以二位數（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-div-2digit",
  "variant_group": "MA4-06-d2",
  "level": 1,
  "type": "choice",
  "scene": "96 枝鉛筆，每 12 枝裝一盒。",
  "stem": "可以裝成幾盒？",
  "options": [
   "8 盒",
   "9 盒",
   "7 盒",
   "12 盒"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "near",
   "near",
   "use-divisor"
  ],
  "option_why": [
   "",
   "12×9＝108，比 96 多。",
   "12×7＝84，還剩 12 枝可以再裝一盒。",
   "12 是每盒的枝數，不是盒數。"
  ],
  "hints": [
   "第1層：想一想 12 乘多少等於 96。",
   "第2層：12×10＝120，太多了，試試小一點的數。",
   "第3層：可以 12、24、36……一盒一盒加上去數。"
  ],
  "explanation": "96÷12＝8，可以裝成 8 盒。",
  "fictional_numbers": false,
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-06-202",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "6 除法",
  "node": 1060,
  "source_ref": "翰林 四上 數學 第6單元〈除法〉6-2 除以二位數（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-div-2digit",
  "variant_group": "MA4-06-d2",
  "level": 2,
  "type": "choice",
  "scene": "阿咕用 40 來想 42，試著計算 263÷42。",
  "stem": "263÷42 的商和餘數是多少？",
  "options": [
   "7 餘 11",
   "6 餘 11",
   "5 餘 53",
   "6 餘 1"
  ],
  "answer": 1,
  "option_tags": [
   "over",
   "ok",
   "remainder-too-big",
   "calc-error"
  ],
  "option_why": [
   "42×7＝294，比 263 大。",
   "",
   "餘數 53 比 42 大，商還可以再加 1。",
   "42×6＝252，263－252＝11，不是 1。"
  ],
  "hints": [
   "第1層：把 42 想成 40，260 裡大約有幾個 40？",
   "第2層：用你估的商乘 42，不能比 263 大。",
   "第3層：餘數一定要比 42 小，不然商還要再加 1。"
  ],
  "explanation": "263÷42＝6 餘 11。估商時把 42 看成 40，試商 6，42×6＝252，餘 11 比 42 小。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-06-203",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "6 除法",
  "node": 1060,
  "source_ref": "翰林 四上 數學 第6單元〈除法〉6-2 除以二位數（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-div-2digit",
  "variant_group": "MA4-06-d2",
  "level": 2,
  "type": "number",
  "scene": "768 顆糖果平分給 24 位同學。",
  "stem": "每位同學分到幾顆？",
  "options": [],
  "answer": 32,
  "option_tags": null,
  "option_why": null,
  "unit_label": "顆",
  "wrong_why": {
   "3": "76÷24 商 3 以後，還要再算個位。",
   "23": "十位商 3，不是 2。"
  },
  "hints": [
   "第1層：先看 76 裡有幾個 24。",
   "第2層：76÷24 商 3 餘 4，再算 48÷24。",
   "第3層：算完用 24 乘你的答案，看看是不是 768。"
  ],
  "explanation": "768÷24＝32，驗算：24×32＝768。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-06-204",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "6 除法",
  "node": 1060,
  "source_ref": "翰林 四上 數學 第6單元〈除法〉6-2 除以二位數（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-div-zero-q",
  "variant_group": "MA4-06-zero",
  "level": 3,
  "type": "choice",
  "scene": "阿哲在練習兩位數的除法直式。",
  "stem": "6324÷31 是多少？",
  "options": [
   "240",
   "2004",
   "204",
   "24"
  ],
  "answer": 2,
  "option_tags": [
   "zero-wrong-place",
   "extra-zero",
   "ok",
   "drop-zero"
  ],
  "option_why": [
   "0 要寫在十位，不是個位。",
   "多了一個 0，31×2004 太大。",
   "",
   "12 不夠 31 除，商的十位要寫 0。"
  ],
  "hints": [
   "第1層：先看 63 裡有幾個 31。",
   "第2層：63÷31 商 2 餘 1，接著看 12。",
   "第3層：不夠除的那一位，商要記得寫什麼？算完再驗算。"
  ],
  "explanation": "6324÷31＝204。十位 12 不夠 31 除，商的十位寫 0。",
  "fictional_numbers": false,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-06-206",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "6 除法",
  "node": 1060,
  "source_ref": "翰林 四上 數學 第6單元〈除法〉6-2 除以二位數（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-div-word",
  "variant_group": "MA4-06-word1",
  "level": 3,
  "type": "number",
  "scene": "商店有 950 張貼紙，每 25 張裝成一包。",
  "stem": "可以裝成幾包？",
  "options": [],
  "answer": 38,
  "option_tags": null,
  "option_why": null,
  "unit_label": "包",
  "wrong_why": {
   "28": "95÷25 商 3，餘 20；200÷25 商 8。",
   "925": "要用除法，不是減法。"
  },
  "hints": [
   "第1層：每 25 張一包，用除法。",
   "第2層：算 950÷25。",
   "第3層：4 個 25 是 100，可以用這個來估商。"
  ],
  "explanation": "950÷25＝38，可以裝成 38 包。",
  "fictional_numbers": false,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-06-207",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "6 除法",
  "node": 1060,
  "source_ref": "翰林 四上 數學 第6單元〈除法〉6-2 除以二位數（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-div-word",
  "variant_group": "MA4-06-word1",
  "level": 3,
  "type": "number",
  "scene": "500 位學生要坐遊覽車去校外教學，每輛車最多坐 45 人。",
  "stem": "至少要幾輛遊覽車？",
  "options": [],
  "answer": 12,
  "option_tags": null,
  "option_why": null,
  "unit_label": "輛",
  "wrong_why": {
   "5": "5 是餘數，不是車的數量。",
   "11": "還剩 5 個人沒有座位，要再多一輛車。"
  },
  "hints": [
   "第1層：先算 500÷45。",
   "第2層：算 500÷45，商和餘數各是多少？",
   "第3層：想一想：還沒坐到車的人怎麼辦？"
  ],
  "explanation": "500÷45＝11 餘 5，剩下 5 人還要 1 輛車，所以至少要 11＋1＝12 輛。",
  "fictional_numbers": false,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-06-208",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "6 除法",
  "node": 1060,
  "source_ref": "翰林 四上 數學 第6單元〈除法〉6-2 除以二位數（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-div-word",
  "variant_group": "MA4-06-word1",
  "level": 3,
  "type": "choice",
  "scene": "一條緞帶長 1000 公分，每 32 公分剪成一段。",
  "stem": "最多可以剪幾段？還剩幾公分？",
  "options": [
   "30 段，剩 40 公分",
   "31 段，剩 18 公分",
   "32 段，剩 0 公分",
   "31 段，剩 8 公分"
  ],
  "answer": 3,
  "option_tags": [
   "remainder-too-big",
   "calc-error",
   "over",
   "ok"
  ],
  "option_why": [
   "剩 40 公分還能再剪一段。",
   "32×31＝992，只剩 8 公分。",
   "32×32＝1024，緞帶不夠長。",
   ""
  ],
  "hints": [
   "第1層：用 1000÷32。",
   "第2層：把 32 想成 30 來試商。",
   "第3層：剩下的長度一定要比 32 公分短。"
  ],
  "explanation": "1000÷32＝31 餘 8，最多剪 31 段，還剩 8 公分。",
  "fictional_numbers": false,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-06-209",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "6 除法",
  "node": 1060,
  "source_ref": "翰林 四上 數學 第6單元〈除法〉6-2 除以二位數（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-div-2digit",
  "variant_group": "MA4-06-d2",
  "level": 2,
  "type": "multi",
  "scene": "阿哲在練習本上寫了四個除法算式。",
  "stem": "哪些算式的商是兩位數？（可以選不只一個）",
  "options": [
   "84÷21",
   "456÷12",
   "60÷15",
   "936÷78"
  ],
  "answer": [
   1,
   3
  ],
  "option_tags": [
   "one-digit",
   "ok",
   "one-digit",
   "ok"
  ],
  "option_why": [
   "84÷21＝4，是一位數。",
   "",
   "60÷15＝4，是一位數。",
   ""
  ],
  "hints": [
   "第1層：先看被除數是幾位數。",
   "第2層：被除數是三位數時，看前兩位夠不夠除；夠的話，商從十位開始寫。",
   "第3層：不確定的話，就把商算出來，看它是幾位數。"
  ],
  "explanation": "456÷12＝38、936÷78＝12 的商是兩位數；84÷21＝4、60÷15＝4 是一位數。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-06-301",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "6 除法",
  "node": 1060,
  "source_ref": "翰林 四上 數學 第6單元〈除法〉6-3 除以三位數（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-div-3digit",
  "variant_group": "MA4-06-d3",
  "level": 2,
  "type": "choice",
  "scene": "875 公克的麵粉，每 125 公克做一個麵包。",
  "stem": "可以做幾個麵包？",
  "options": [
   "7 個",
   "6 個",
   "8 個",
   "70 個"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "near",
   "over",
   "extra-zero"
  ],
  "option_why": [
   "",
   "125×6＝750，還剩 125 公克可以再做一個。",
   "125×8＝1000，麵粉不夠。",
   "多了一個 0。"
  ],
  "hints": [
   "第1層：用 875÷125。",
   "第2層：把 125 想成 100 來估。",
   "第3層：試試看 125 乘幾，最接近 875 又不超過？"
  ],
  "explanation": "875÷125＝7，可以做 7 個麵包。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-06-302",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "6 除法",
  "node": 1060,
  "source_ref": "翰林 四上 數學 第6單元〈除法〉6-3 除以三位數（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-div-3digit",
  "variant_group": "MA4-06-d3",
  "level": 3,
  "type": "number",
  "scene": "2460 張學習單，每 205 張綁成一疊。",
  "stem": "可以綁成幾疊？",
  "options": [],
  "answer": 12,
  "option_tags": null,
  "option_why": null,
  "unit_label": "疊",
  "wrong_why": {
   "2": "246÷205 商 1 以後，還要算個位。",
   "120": "多了一個 0。"
  },
  "hints": [
   "第1層：先看 246 裡有幾個 205。",
   "第2層：246÷205 商 1 餘 41，再算 410÷205。",
   "第3層：算完用 205 乘你的答案，看看是不是 2460。"
  ],
  "explanation": "2460÷205＝12，驗算：205×12＝2460。",
  "fictional_numbers": false,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-06-303",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "6 除法",
  "node": 1060,
  "source_ref": "翰林 四上 數學 第6單元〈除法〉6-3 除以三位數（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-div-3digit",
  "variant_group": "MA4-06-d3",
  "level": 3,
  "type": "choice",
  "scene": "1000 顆珠子，每 120 顆串成一條手鍊。",
  "stem": "1000÷120 的商和餘數是多少？",
  "options": [
   "80 餘 40",
   "8 餘 40",
   "8 餘 4",
   "7 餘 160"
  ],
  "answer": 1,
  "option_tags": [
   "extra-zero",
   "ok",
   "drop-zero",
   "remainder-too-big"
  ],
  "option_why": [
   "商多了一個 0。",
   "",
   "120×8＝960，1000－960＝40，不是 4。",
   "餘數 160 比 120 大，還能再串一條。"
  ],
  "hints": [
   "第1層：把 120 想成 100 來估，商不會超過 10。",
   "第2層：用你估的商乘 120，不能比 1000 大。",
   "第3層：餘數一定要比 120 小。"
  ],
  "explanation": "1000÷120＝8 餘 40，驗算：120×8＋40＝1000。",
  "fictional_numbers": false,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-06-304",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "6 除法",
  "node": 1060,
  "source_ref": "翰林 四上 數學 第6單元〈除法〉6-3 除以三位數（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-div-3digit",
  "variant_group": "MA4-06-d3",
  "level": 3,
  "type": "order",
  "scene": "阿咕要把四張算式卡依照商排隊。",
  "stem": "把算式依照商「由小到大」排好。",
  "options": [
   "1200÷150",
   "936÷104",
   "625÷125",
   "1001÷143"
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
   "第1層：先把每一張卡的商算出來。",
   "第2層：把除數想成整百來估，例如 104 想成 100。",
   "第3層：算出來的商用乘法驗算，再由小排到大。"
  ],
  "explanation": "625÷125＝5、1001÷143＝7、1200÷150＝8、936÷104＝9，由小到大是 5、7、8、9。",
  "fictional_numbers": false,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-06-305",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "6 除法",
  "node": 1060,
  "source_ref": "翰林 四上 數學 第6單元〈除法〉6-3 除以三位數（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-div-word",
  "variant_group": "MA4-06-word2",
  "level": 4,
  "type": "number",
  "scene": "發條工廠的機器每小時做 125 個零件。（虛構數字）",
  "stem": "要做 3000 個零件，需要幾小時？",
  "options": [],
  "answer": 24,
  "option_tags": null,
  "option_why": null,
  "unit_label": "小時",
  "wrong_why": {
   "2875": "要用除法，不是減法。",
   "375000": "要用除法，不是乘法。"
  },
  "hints": [
   "第1層：每小時做 125 個，要做 3000 個。",
   "第2層：算 3000÷125。",
   "第3層：先想 125 乘多少會等於 1000。"
  ],
  "explanation": "3000÷125＝24，需要 24 小時。",
  "fictional_numbers": true,
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-06-401",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "6 除法",
  "node": 1060,
  "source_ref": "翰林 四上 數學 第6單元〈除法〉6-4 多個0的除法問題（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-div-tail0",
  "variant_group": "MA4-06-tail0",
  "level": 2,
  "type": "choice",
  "scene": "阿咕在練習末尾有 0 的除法。",
  "stem": "4800÷60 是多少？",
  "options": [
   "800",
   "8000",
   "80",
   "8"
  ],
  "answer": 2,
  "option_tags": [
   "extra-zero",
   "extra-zero",
   "ok",
   "drop-zero"
  ],
  "option_why": [
   "多了一個 0，60×800＝48000。",
   "多了兩個 0。",
   "",
   "少了一個 0，60×8 只有 480。"
  ],
  "hints": [
   "第1層：被除數和除數都劃掉一個 0。",
   "第2層：變成 480÷6。",
   "第3層：算完用 60 乘你的答案，看看是不是 4800。"
  ],
  "explanation": "4800÷60 可以想成 480÷6＝80。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-06-402",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "6 除法",
  "node": 1060,
  "source_ref": "翰林 四上 數學 第6單元〈除法〉6-4 多個0的除法問題（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-div-tail0",
  "variant_group": "MA4-06-tail0",
  "level": 3,
  "type": "choice",
  "scene": "阿哲想用簡單的方法算 63000÷900。",
  "stem": "63000÷900 的商和下面哪一個算式一樣？",
  "options": [
   "63÷9",
   "6300÷9",
   "63000÷9",
   "630÷9"
  ],
  "answer": 3,
  "option_tags": [
   "drop-too-many",
   "drop-too-few",
   "drop-none",
   "ok"
  ],
  "option_why": [
   "劃掉太多 0 了，被除數只能劃掉兩個 0。",
   "被除數只劃掉一個 0，除數劃掉兩個。",
   "除數劃掉了 0，被除數沒有劃。",
   ""
  ],
  "hints": [
   "第1層：被除數和除數要劃掉一樣多個 0。",
   "第2層：900 末尾有兩個 0。",
   "第3層：數一數每個選項，被除數各劃掉了幾個 0？"
  ],
  "explanation": "被除數和除數同時劃掉兩個 0，63000÷900 和 630÷9 的商一樣，都是 70。",
  "fictional_numbers": false,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-06-403",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "6 除法",
  "node": 1060,
  "source_ref": "翰林 四上 數學 第6單元〈除法〉6-4 多個0的除法問題（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-div-tail0",
  "variant_group": "MA4-06-tail0",
  "level": 2,
  "type": "number",
  "scene": "東港的櫻花蝦有 7200 公克，每 80 公克裝成一小包。（虛構數字）",
  "stem": "可以裝成幾小包？",
  "options": [],
  "answer": 90,
  "option_tags": null,
  "option_why": null,
  "unit_label": "小包",
  "wrong_why": {
   "9": "劃掉的 0 要補回去：720÷8＝90。",
   "900": "被除數和除數要劃掉一樣多個 0。"
  },
  "hints": [
   "第1層：被除數和除數都劃掉一個 0。",
   "第2層：變成 720÷8。",
   "第3層：算完用 80 乘你的答案，看看是不是 7200。"
  ],
  "explanation": "7200÷80 可以想成 720÷8＝90。",
  "fictional_numbers": true,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-06-404",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "6 除法",
  "node": 1060,
  "source_ref": "翰林 四上 數學 第6單元〈除法〉6-4 多個0的除法問題（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-div-word",
  "variant_group": "MA4-06-word2",
  "level": 4,
  "type": "choice",
  "scene": "阿哲有 2400 元，買每本 300 元的書；阿咕有 1800 元，買每本 200 元的書。（虛構數字）",
  "stem": "兩人都把錢用完，誰買的書比較多？多幾本？",
  "options": [
   "阿咕，多 1 本",
   "阿哲，多 1 本",
   "一樣多",
   "阿咕，多 2 本"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "compare-money",
   "calc-error",
   "calc-error"
  ],
  "option_why": [
   "",
   "錢多不一定買得多，阿哲只能買 8 本。",
   "8 本和 9 本不一樣多。",
   "9－8＝1，只多 1 本。"
  ],
  "hints": [
   "第1層：分別算兩人能買幾本。",
   "第2層：2400÷300＝？1800÷200＝？",
   "第3層：買得比較多的人是誰？兩人的本數相減。"
  ],
  "explanation": "2400÷300＝8，1800÷200＝9，阿咕買得比較多，多 9－8＝1 本。",
  "fictional_numbers": true,
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-06-501",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "6 除法",
  "node": 1060,
  "source_ref": "翰林 四上 數學 第6單元〈除法〉6-2 除以二位數（同主題原創題，非課本題；第 7 章 S2 在地情境）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-div-2digit",
  "variant_group": "MA4-06-c07",
  "level": 1,
  "type": "choice",
  "scene": "佳冬的蓮霧園阿姨摘了 84 顆蓮霧，每 14 顆裝成一盒。（虛構數字）",
  "stem": "可以裝成幾盒？",
  "options": [
   "5 盒",
   "6 盒",
   "7 盒",
   "70 盒"
  ],
  "answer": 1,
  "option_tags": [
   "near",
   "ok",
   "near",
   "wrong-op"
  ],
  "option_why": [
   "14×5＝70，還剩 14 顆可以再裝一盒。",
   "",
   "14×7＝98，蓮霧不夠。",
   "70 是 84－14，不是盒數。"
  ],
  "hints": [
   "第1層：每 14 顆裝一盒，要用哪一種算法？",
   "第2層：想一想：14 乘多少會等於 84？",
   "第3層：可以 14、28、42……一盒一盒加上去數。"
  ],
  "explanation": "84÷14＝6，可以裝成 6 盒。驗算：14×6＝84。",
  "fictional_numbers": true,
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": false,
  "reviewer": "",
  "reviewed_at": ""
 },
 {
  "id": "MA-4A-06-502",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "6 除法",
  "node": 1060,
  "source_ref": "翰林 四上 數學 第6單元〈除法〉6-2 除以二位數（同主題原創題，非課本題；第 7 章 S8 在地情境）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-div-2digit",
  "variant_group": "MA4-06-c07",
  "level": 2,
  "type": "choice",
  "scene": "六堆的單車阿伯帶了 2400 毫升的水，要平分給一起騎車的 12 個人。（虛構數字）",
  "stem": "每個人分到幾毫升？",
  "options": [
   "20 毫升",
   "2000 毫升",
   "200 毫升",
   "120 毫升"
  ],
  "answer": 2,
  "option_tags": [
   "zero",
   "zero",
   "ok",
   "wrong-op"
  ],
  "option_why": [
   "少了一個 0，12×20 只有 240。",
   "多了一個 0，12×2000 太多了。",
   "",
   "120 是 2400÷20，除數看錯了。"
  ],
  "hints": [
   "第1層：平分給 12 個人，要用除法。",
   "第2層：先想 24 裡有幾個 12。",
   "第3層：算完用 12 乘你的答案，看看是不是 2400。"
  ],
  "explanation": "2400÷12＝200，每個人分到 200 毫升。驗算：12×200＝2400。",
  "fictional_numbers": true,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": false,
  "reviewer": "",
  "reviewed_at": ""
 },
 {
  "id": "SC-4A-03-101",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1032,
  "source_ref": "翰林 四上 自然 三、物質變變變 3-2 溫度對物質的影響（情境原創，非課本題）",
  "curriculum_code": "自然:INa-Ⅱ-5",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "3-2 溫度對物質的影響（課本頁碼未讀到）",
  "explain_source": "國教署《自然科學領域》課綱 INa-Ⅱ-5 說明 5-1、5-2（PDF p.97–98、p.119–120），https://www.k12ea.gov.tw/files/class_schema/課綱/17-自然科學/17-1/十二年國民基本教育課程綱要國民中小學暨普通型高級中等學校─自然科學領域.pdf ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SC4-heat-way",
  "variant_group": "SC4-heat-way",
  "level": 1,
  "type": "choice",
  "scene": "寒冷的早上，阿哲把雙手用力互相搓一搓。",
  "stem": "雙手為什麼會覺得暖和？",
  "options": [
   "摩擦讓溫度升高",
   "手變得比較乾淨",
   "手上的水被吹走",
   "手變得比較小"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "unrelated",
   "unrelated",
   "unrelated"
  ],
  "option_why": [
   null,
   "搓手和乾不乾淨無關。",
   "搓手不是把水吹走。",
   "手的大小不會改變。"
  ],
  "hints": [
   "第1層：手和手一直互相擦來擦去。",
   "第2層：這個動作叫做什麼？",
   "第3層：先刪掉一個和溫度沒有關係的說法。"
  ],
  "explanation": "摩擦可以生熱，所以搓手會讓手的溫度升高。",
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-102",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1032,
  "source_ref": "翰林 四上 自然 三、物質變變變 3-2 溫度對物質的影響（情境原創，非課本題）",
  "curriculum_code": "自然:INa-Ⅱ-5",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "3-2 溫度對物質的影響（課本頁碼未讀到）",
  "explain_source": "國教署《自然科學領域》課綱 INa-Ⅱ-5 說明 5-1、5-2（PDF p.97–98、p.119–120），https://www.k12ea.gov.tw/files/class_schema/課綱/17-自然科學/17-1/十二年國民基本教育課程綱要國民中小學暨普通型高級中等學校─自然科學領域.pdf ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SC4-heat-way",
  "variant_group": "SC4-heat-way",
  "level": 2,
  "type": "multi",
  "scene": "阿咕要整理「可以讓東西溫度升高」的方法。",
  "stem": "下面哪些方法可以讓物品的溫度升高？（可以選不只一個）",
  "options": [
   "放進冰箱冷藏",
   "放在太陽下照射",
   "用電鍋加熱",
   "用瓦斯爐的火加熱"
  ],
  "answer": [
   1,
   2,
   3
  ],
  "option_tags": [
   "cooling",
   "ok",
   "ok",
   "ok"
  ],
  "option_why": [
   "冰箱會讓溫度下降。",
   null,
   null,
   null
  ],
  "hints": [
   "第1層：想一想家裡怎麼把食物弄熱。",
   "第2層：想一想：家裡哪些東西用的時候會變熱？",
   "第3層：一個一個想：用了這個方法，東西會變熱還是變涼？"
  ],
  "explanation": "日照、電、火都可以讓溫度升高；冰箱冷藏會讓溫度下降。",
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-103",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1032,
  "source_ref": "翰林 四上 自然 三、物質變變變 3-2 溫度對物質的影響（情境原創，非課本題）",
  "curriculum_code": "自然:INa-Ⅱ-5",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "3-2 溫度對物質的影響（課本頁碼未讀到）",
  "explain_source": "國教署《自然科學領域》課綱 INa-Ⅱ-5 說明 5-1、5-2（PDF p.97–98、p.119–120），https://www.k12ea.gov.tw/files/class_schema/課綱/17-自然科學/17-1/十二年國民基本教育課程綱要國民中小學暨普通型高級中等學校─自然科學領域.pdf ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SC4-heat-way",
  "variant_group": "SC4-heat-way",
  "level": 2,
  "type": "choice",
  "scene": "阿哲在冬天拆開一包暖暖包，沒有插電也沒有點火，過一下就熱了。",
  "stem": "暖暖包是靠什麼讓溫度升高？",
  "options": [
   "太陽光一直照著它",
   "裡面的鐵粉生鏽會發熱",
   "裡面裝了一顆小電池",
   "裡面有很小的火"
  ],
  "answer": 1,
  "option_tags": [
   "sun",
   "ok",
   "electric",
   "fire"
  ],
  "option_why": [
   "放在口袋裡沒有陽光也會熱。",
   null,
   "暖暖包裡沒有電池。",
   "暖暖包裡沒有火。"
  ],
  "hints": [
   "第1層：題目說沒有插電、沒有點火。",
   "第2層：有些物質發生變化時也會產生熱。",
   "第3層：先刪掉題目已經說「沒有」的東西。"
  ],
  "explanation": "暖暖包裡有鐵粉。鐵粉碰到空氣會慢慢生鏽，生鏽的時候會發熱。",
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-104",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1032,
  "source_ref": "翰林 四上 自然 三、物質變變變 3-2 溫度對物質的影響（情境原創，非課本題）",
  "curriculum_code": "自然:INa-Ⅱ-5",
  "curriculum_code_also": [],
  "explain_status": "secondary",
  "explain_page": "3-2 溫度對物質的影響（課本頁碼未讀到）",
  "explain_source": "嘉義縣大鄉國小 111 學年四上自然課程計畫（翰林）第十四～十五週，https://course.cyc.edu.tw/upfile/course111/sub1/15090011163591892.pdf ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SC4-heat-choose",
  "variant_group": "SC4-heat-choose",
  "level": 2,
  "type": "choice",
  "scene": "阿咕想很快把一大鍋水煮熱。",
  "stem": "用瓦斯爐的火加熱，有什麼特點？",
  "options": [
   "完全不會讓溫度升高",
   "只能在晚上使用",
   "升溫很快，使用時要小心火",
   "升溫很慢，而且一定要有太陽"
  ],
  "answer": 2,
  "option_tags": [
   "no-heat",
   "nonsense",
   "ok",
   "sun-confuse"
  ],
  "option_why": [
   "瓦斯燃燒會讓溫度升高。",
   "瓦斯爐白天晚上都能用。",
   null,
   "要靠太陽的是日照，不是瓦斯。"
  ],
  "hints": [
   "第1層：瓦斯燃燒會產生火焰。",
   "第2層：火焰的溫度很高。",
   "第3層：先刪掉明顯不對的說法，再想用火要注意什麼。"
  ],
  "explanation": "燃燒瓦斯可以讓溫度很快升高；因為有火，使用時要注意安全。",
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-105",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1032,
  "source_ref": "翰林 四上 自然 三、物質變變變 3-2 溫度對物質的影響（情境原創，非課本題）",
  "curriculum_code": "自然:INa-Ⅱ-5",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "3-2 溫度對物質的影響（課本頁碼未讀到）",
  "explain_source": "國教署《自然科學領域》課綱 INa-Ⅱ-5 說明 5-1：「火、電、微波可以加熱食物或物品，日照可使溫度升高；摩擦可生熱升溫」，https://www.k12ea.gov.tw/files/class_schema/課綱/17-自然科學/17-1/十二年國民基本教育課程綱要國民中小學暨普通型高級中等學校─自然科學領域.pdf ，2026-11-20；嘉義縣大鄉國小 111 學年四上自然課程計畫（翰林）第十四週活動一，https://course.cyc.edu.tw/upfile/course111/sub1/15090011163591892.pdf ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SC4-heat-choose",
  "variant_group": "SC4-heat-choose",
  "level": 3,
  "type": "choice",
  "scene": "阿哲想把切好的番茄片弄乾，做成番茄乾，可是不想花電費和瓦斯費。",
  "stem": "哪一種讓溫度升高的方法最適合？",
  "options": [
   "瓦斯爐的火",
   "電烤箱",
   "兩手互相摩擦",
   "陽光照射"
  ],
  "answer": 3,
  "option_tags": [
   "costly",
   "costly",
   "too-small",
   "ok"
  ],
  "option_why": [
   "火太猛，又要用瓦斯。",
   "要用電，題目說不想花電費。",
   "搓手產生的熱太少，晒不乾。",
   null
  ],
  "hints": [
   "第1層：題目說不想花電費和瓦斯費。",
   "第2層：哪一種方法是大自然提供的？",
   "第3層：一個一個問：要不要用電？要不要用瓦斯？熱夠不夠？"
  ],
  "explanation": "陽光照射可以讓溫度升高，不用瓦斯和電，適合在戶外晒乾東西。",
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-106",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1032,
  "source_ref": "翰林 四上 自然 三、物質變變變 3-2 溫度對物質的影響（情境原創，非課本題）",
  "curriculum_code": "自然:INa-Ⅱ-5",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "3-2 溫度對物質的影響（課本頁碼未讀到）",
  "explain_source": "國教署《自然科學領域》課綱 INa-Ⅱ-5 說明 5-1、5-2（PDF p.97–98、p.119–120），https://www.k12ea.gov.tw/files/class_schema/課綱/17-自然科學/17-1/十二年國民基本教育課程綱要國民中小學暨普通型高級中等學校─自然科學領域.pdf ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SC4-thermo",
  "variant_group": "SC4-thermo",
  "level": 1,
  "type": "choice",
  "scene": "阿咕想知道一杯水有多熱。",
  "stem": "要用什麼工具來測量水的溫度？",
  "options": [
   "溫度計",
   "直尺",
   "量杯",
   "秤子"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "length-tool",
   "volume-tool",
   "weight-tool"
  ],
  "option_why": [
   null,
   "直尺是量長度的。",
   "量杯是量容量的。",
   "秤子是量重量的。"
  ],
  "hints": [
   "第1層：要量的是「冷熱的程度」。",
   "第2層：想一想：身體不舒服時，爸媽用什麼工具量你的體溫？",
   "第3層：直尺、量杯、秤子，各是用來量什麼的？"
  ],
  "explanation": "測量溫度要用溫度計；直尺量長度，量杯量容量，秤子量重量。",
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-107",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1032,
  "source_ref": "翰林 四上 自然 三、物質變變變 3-2 溫度對物質的影響（情境原創，非課本題）",
  "curriculum_code": "自然:INa-Ⅱ-5",
  "curriculum_code_also": [],
  "explain_status": "secondary",
  "explain_page": "3-2 溫度對物質的影響（課本頁碼未讀到）",
  "explain_source": "國教署《自然科學領域》課綱 INa-Ⅱ-5 說明 5-1、5-2（PDF p.97–98、p.119–120），https://www.k12ea.gov.tw/files/class_schema/課綱/17-自然科學/17-1/十二年國民基本教育課程綱要國民中小學暨普通型高級中等學校─自然科學領域.pdf ，2026-11-20（課綱只寫「常見溫度計的使用與測量方法」，讀法細節為一般教學做法）",
  "beyond_curriculum": false,
  "concept": "SC4-thermo",
  "variant_group": "SC4-thermo",
  "level": 2,
  "type": "choice",
  "scene": "阿哲把溫度計放進水裡，準備讀出溫度。",
  "stem": "讀溫度計的刻度時，眼睛應該怎麼看？",
  "options": [
   "閉起一隻眼睛斜著看",
   "和液柱頂端保持水平",
   "從液柱上方往下看",
   "從液柱下方往上看"
  ],
  "answer": 1,
  "option_tags": [
   "slant",
   "ok",
   "look-down",
   "look-up"
  ],
  "option_why": [
   "斜著看會讀錯刻度。",
   null,
   "從上往下看，讀到的數字會不準。",
   "從下往上看，讀到的數字會不準。"
  ],
  "hints": [
   "第1層：讀刻度時，視線的方向很重要。",
   "第2層：眼睛太高或太低都會讀錯。",
   "第3層：想一想：哪一種看法不會太高、也不會太低？"
  ],
  "explanation": "讀溫度計時，視線要和液柱頂端保持水平，讀到的刻度才準確。",
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-108",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1032,
  "source_ref": "翰林 四上 自然 三、物質變變變 3-2 溫度對物質的影響（情境原創，非課本題）",
  "curriculum_code": "自然:INa-Ⅱ-5",
  "curriculum_code_also": [],
  "explain_status": "secondary",
  "explain_page": "3-2 溫度對物質的影響（課本頁碼未讀到）",
  "explain_source": "國教署《自然科學領域》課綱 INa-Ⅱ-5 說明 5-1、5-2（PDF p.97–98、p.119–120），https://www.k12ea.gov.tw/files/class_schema/課綱/17-自然科學/17-1/十二年國民基本教育課程綱要國民中小學暨普通型高級中等學校─自然科學領域.pdf ，2026-11-20（讀法細節為一般教學做法）",
  "beyond_curriculum": false,
  "concept": "SC4-thermo",
  "variant_group": "SC4-thermo",
  "level": 2,
  "type": "choice",
  "scene": "阿咕剛把溫度計放進熱水，液柱還在往上升。",
  "stem": "什麼時候讀溫度比較正確？",
  "options": [
   "把溫度計拿出水面再讀",
   "用手握住玻璃泡再讀",
   "等液柱停住不動再讀",
   "液柱一動就馬上讀"
  ],
  "answer": 2,
  "option_tags": [
   "out-of-water",
   "hand-heat",
   "ok",
   "too-early"
  ],
  "option_why": [
   "拿出水面，溫度會改變。",
   "手的溫度會影響讀數。",
   null,
   "液柱還在動，讀到的不是水的溫度。"
  ],
  "hints": [
   "第1層：液柱還在變化時，數字還沒穩定。",
   "第2層：數字一直在變的時候，讀到的準不準？",
   "第3層：讀的時候，溫度計要留在哪裡？手可以碰玻璃泡嗎？"
  ],
  "explanation": "溫度計放進水裡後，要等液柱停住不動，而且留在水裡讀，讀到的才是水的溫度。",
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-109",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1032,
  "source_ref": "翰林 四上 自然 三、物質變變變 3-2 溫度對物質的影響（情境原創，非課本題）",
  "curriculum_code": "自然:INa-Ⅱ-5",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "3-2 溫度對物質的影響（課本頁碼未讀到）",
  "explain_source": "國教署《自然科學領域》課綱 INa-Ⅱ-5 說明 5-1、5-2（PDF p.97–98、p.119–120），https://www.k12ea.gov.tw/files/class_schema/課綱/17-自然科學/17-1/十二年國民基本教育課程綱要國民中小學暨普通型高級中等學校─自然科學領域.pdf ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SC4-thermo",
  "variant_group": "SC4-thermo",
  "level": 2,
  "type": "number",
  "scene": "阿咕在屏東車站量氣溫：早上 8 時是 18 度，中午 12 時是 26 度。（虛構數字）",
  "stem": "中午比早上高了幾度？",
  "options": [],
  "answer": 8,
  "option_tags": null,
  "option_why": null,
  "unit_label": "度",
  "wrong_why": {
   "4": "這是時間差了 4 小時，不是溫度差。",
   "44": "要算相差多少，用減法。"
  },
  "hints": [
   "第1層：要比較兩個溫度。",
   "第2層：高了多少，用大的減小的。",
   "第3層：「高了幾度」要用高的溫度減掉低的溫度。"
  ],
  "explanation": "26－18＝8，中午比早上高了 8 度。",
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-110",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1032,
  "source_ref": "翰林 四上 自然 三、物質變變變 3-2 溫度對物質的影響（情境原創，非課本題）",
  "curriculum_code": "自然:INa-Ⅱ-4",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "3-2 溫度對物質的影響（課本頁碼未讀到）",
  "explain_source": "國教署《自然科學領域》課綱 INa-Ⅱ-4 說明 4-1、4-2（PDF p.97–98、p.119–120），https://www.k12ea.gov.tw/files/class_schema/課綱/17-自然科學/17-1/十二年國民基本教育課程綱要國民中小學暨普通型高級中等學校─自然科學領域.pdf ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SC4-temp-state",
  "variant_group": "SC4-temp-state",
  "level": 1,
  "type": "choice",
  "scene": "阿哲把一小塊奶油放進熱鍋裡。",
  "stem": "奶油受熱以後會怎麼樣？",
  "options": [
   "變得更硬",
   "變成一塊石頭",
   "完全沒有改變",
   "慢慢融化成液體"
  ],
  "answer": 3,
  "option_tags": [
   "opposite",
   "magic",
   "no-change",
   "ok"
  ],
  "option_why": [
   "受熱會變軟，不會變硬。",
   "奶油不會變成石頭。",
   "溫度升高，奶油的形態會改變。",
   null
  ],
  "hints": [
   "第1層：鍋子很熱。",
   "第2層：溫度升高時，有些固體會變軟。",
   "第3層：想一想：熱鍋上的冰塊會變成什麼樣子？"
  ],
  "explanation": "奶油受熱以後會融化成液體，表示物質的形態會因溫度不同而改變。",
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-111",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1032,
  "source_ref": "翰林 四上 自然 三、物質變變變 3-2 溫度對物質的影響（情境原創，非課本題）",
  "curriculum_code": "自然:INa-Ⅱ-4",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "3-2 溫度對物質的影響（課本頁碼未讀到）",
  "explain_source": "國教署《自然科學領域》課綱 INa-Ⅱ-4 說明 4-1、4-2（PDF p.97–98、p.119–120），https://www.k12ea.gov.tw/files/class_schema/課綱/17-自然科學/17-1/十二年國民基本教育課程綱要國民中小學暨普通型高級中等學校─自然科學領域.pdf ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SC4-temp-state",
  "variant_group": "SC4-temp-state",
  "level": 2,
  "type": "choice",
  "scene": "阿咕把一鍋水放在爐子上一直加熱，水面冒出很多泡泡。",
  "stem": "一直加熱，鍋子裡的水會怎麼樣？",
  "options": [
   "水會越來越少",
   "水會變成冰塊",
   "水會越來越多",
   "水會變成沙子"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "cooling",
   "opposite",
   "magic"
  ],
  "option_why": [
   null,
   "冰塊要溫度很低才會出現。",
   "水會變成水蒸氣離開，所以變少。",
   "水不會變成沙子。"
  ],
  "hints": [
   "第1層：加熱會讓溫度升高。",
   "第2層：水除了液體，還有別的形態。",
   "第3層：看不見的氣體形態。"
  ],
  "explanation": "水一直加熱會變成水蒸氣跑到空氣中，所以鍋子裡的水會變少。",
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-112",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1032,
  "source_ref": "翰林 四上 自然 三、物質變變變 3-2 溫度對物質的影響（情境原創，非課本題）",
  "curriculum_code": "自然:INa-Ⅱ-4",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "3-2 溫度對物質的影響（課本頁碼未讀到）",
  "explain_source": "國教署《自然科學領域》課綱 INa-Ⅱ-4 說明 4-1、4-2（PDF p.97–98、p.119–120），https://www.k12ea.gov.tw/files/class_schema/課綱/17-自然科學/17-1/十二年國民基本教育課程綱要國民中小學暨普通型高級中等學校─自然科學領域.pdf ，2026-11-20；白煙是小水滴、水蒸氣看不見：《臺灣化學教育》https://chemed.chemistry.org.tw/?p=45006 （2026-12-24 查詢）",
  "beyond_curriculum": false,
  "concept": "SC4-temp-state",
  "variant_group": "SC4-temp-state",
  "level": 3,
  "type": "order",
  "scene": "阿哲從冷凍庫拿出一塊冰，放進鍋子裡一直加熱。",
  "stem": "依照加熱的過程，把水的形態排好順序。",
  "options": [
   "液體的水",
   "水蒸氣",
   "固體的冰"
  ],
  "answer": [
   2,
   0,
   1
  ],
  "option_tags": null,
  "option_why": null,
  "hints": [
   "第1層：一開始拿出來的是什麼？",
   "第2層：固體、液體、氣體，加熱時會先變成哪一種？",
   "第3層：想一想：水一直加熱，鍋子裡的水越來越少，水跑到哪裡去了？"
  ],
  "explanation": "冰受熱融化成水，水再一直加熱變成水蒸氣：冰→水→水蒸氣。",
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-113",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1032,
  "source_ref": "翰林 四上 自然 三、物質變變變 3-2 溫度對物質的影響（情境原創，非課本題）",
  "curriculum_code": "自然:INa-Ⅱ-4",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "3-2 溫度對物質的影響（課本頁碼未讀到）",
  "explain_source": "國教署《自然科學領域》課綱 INa-Ⅱ-4 說明 4-1、4-2（PDF p.97–98、p.119–120），https://www.k12ea.gov.tw/files/class_schema/課綱/17-自然科學/17-1/十二年國民基本教育課程綱要國民中小學暨普通型高級中等學校─自然科學領域.pdf ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SC4-temp-state",
  "variant_group": "SC4-temp-state",
  "level": 3,
  "type": "choice",
  "scene": "阿咕把砂糖放在小鍋裡用小火加熱，砂糖慢慢變成黏黏的糖漿。",
  "stem": "把糖漿倒在盤子上放涼，會怎麼樣？",
  "options": [
   "變回一粒一粒的砂糖",
   "慢慢變硬",
   "變成水蒸氣",
   "變得更稀"
  ],
  "answer": 1,
  "option_tags": [
   "exact-return",
   "ok",
   "wrong-direction",
   "opposite"
  ],
  "option_why": [
   "會變硬，但不會變回原來一粒一粒的樣子。",
   null,
   "放涼是溫度下降，不會變成氣體。",
   "溫度下降，糖漿會變硬不會變稀。"
  ],
  "hints": [
   "第1層：放涼表示溫度下降。",
   "第2層：溫度升高時糖變軟，溫度下降時呢？",
   "第3層：想一想：熱熱的麥芽糖放涼以後，摸起來怎樣？"
  ],
  "explanation": "糖受熱會變成糖漿。放涼後溫度下降，糖漿又會變硬，但不會變回一粒一粒的砂糖。",
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-114",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1032,
  "source_ref": "翰林 四上 自然 三、物質變變變 3-2 溫度對物質的影響（情境原創，非課本題）",
  "curriculum_code": "自然:INa-Ⅱ-4",
  "curriculum_code_also": [],
  "explain_status": "secondary",
  "explain_page": "3-2 溫度對物質的影響（課本頁碼未讀到）",
  "explain_source": "嘉義縣大鄉國小 111 學年四上自然課程計畫（翰林）第十四～十五週，https://course.cyc.edu.tw/upfile/course111/sub1/15090011163591892.pdf ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SC4-heat-observe",
  "variant_group": "SC4-heat-observe",
  "level": 2,
  "type": "choice",
  "scene": "阿哲把玉米粒放進鍋子加熱，過了一會兒，劈哩啪啦響個不停。",
  "stem": "加熱以後，玉米粒變成爆米花，哪一項改變最明顯？",
  "options": [
   "變成液體",
   "顏色變成黑色",
   "變得比原來大很多",
   "變得比原來小很多"
  ],
  "answer": 2,
  "option_tags": [
   "wrong-state",
   "overcook",
   "ok",
   "opposite"
  ],
  "option_why": [
   "爆米花是固體，不是液體。",
   "正常爆開是白色或淡黃色。",
   null,
   "爆開以後會變大，不會變小。"
  ],
  "hints": [
   "第1層：觀察大小、形狀、顏色。",
   "第2層：玉米粒「爆開」了。",
   "第3層：爆開以後體積怎麼變？"
  ],
  "explanation": "玉米粒加熱後爆開變成爆米花，大小、形狀、顏色都改變了，最明顯的是變大很多。",
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-115",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1032,
  "source_ref": "翰林 四上 自然 三、物質變變變 3-2 溫度對物質的影響（情境原創，非課本題）",
  "curriculum_code": "自然:INa-Ⅱ-4",
  "curriculum_code_also": [],
  "explain_status": "secondary",
  "explain_page": "3-2 溫度對物質的影響（課本頁碼未讀到）",
  "explain_source": "嘉義縣大鄉國小 111 學年四上自然課程計畫（翰林）第十四～十五週，https://course.cyc.edu.tw/upfile/course111/sub1/15090011163591892.pdf ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SC4-heat-observe",
  "variant_group": "SC4-heat-observe",
  "level": 2,
  "type": "multi",
  "scene": "阿咕要記錄東西加熱前、加熱中、加熱後的變化。",
  "stem": "觀察時，可以記錄哪些項目？（可以選不只一個）",
  "options": [
   "顏色",
   "東西的價錢",
   "大小",
   "形狀"
  ],
  "answer": [
   0,
   2,
   3
  ],
  "option_tags": [
   "ok",
   "unrelated",
   "ok",
   "ok"
  ],
  "option_why": [
   null,
   "價錢不是物質本身的變化。",
   null,
   null
  ],
  "hints": [
   "第1層：用眼睛看得到的改變。",
   "第2層：想一想爆米花變了哪些地方。",
   "第3層：一個一個想：這一項會不會因為加熱而改變？"
  ],
  "explanation": "觀察物質受熱的變化，可以記錄顏色、形態、大小、形狀，也要記下加熱的時間和方法。",
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-116",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1032,
  "source_ref": "翰林 四上 自然 三、物質變變變 3-2 溫度對物質的影響（情境原創，非課本題）",
  "curriculum_code": "自然:INa-Ⅱ-4",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "3-2 溫度對物質的影響（課本頁碼未讀到）",
  "explain_source": "國教署《自然科學領域》課綱 INd-Ⅱ-1 學習內容說明 1-1：「可由探究發現水蒸發或凝固後，可回復成水，但食物煮熟後卻不能回復原狀，例如：蝦子或蛋。」，https://www.k12ea.gov.tw/files/class_schema/課綱/17-自然科學/17-1/十二年國民基本教育課程綱要國民中小學暨普通型高級中等學校─自然科學領域.pdf ，2026-11-20；嘉義縣大鄉國小 111 學年四上自然課程計畫（翰林）第十五週「青菜受熱後就無法回復原先狀態」，https://course.cyc.edu.tw/upfile/course111/sub1/15090011163591892.pdf ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SC4-temp-return",
  "variant_group": "SC4-temp-return",
  "level": 2,
  "type": "choice",
  "scene": "阿哲把一把青菜用滾水燙熟，再放到桌上等它回到室溫。",
  "stem": "青菜回到室溫以後，會怎麼樣？",
  "options": [
   "變回生的樣子",
   "變成一棵新青菜",
   "變成液體",
   "還是熟的樣子"
  ],
  "answer": 3,
  "option_tags": [
   "return-myth",
   "magic",
   "wrong-state",
   "ok"
  ],
  "option_why": [
   "燙熟的青菜放涼也變不回生的。",
   "青菜不會重新長出來。",
   "青菜不會變成液體。",
   null
  ],
  "hints": [
   "第1層：溫度回來了，青菜的樣子呢？",
   "第2層：想一想：便當裡的青菜放涼以後，是什麼樣子？",
   "第3層：燙熟以後顏色、軟硬都變了。"
  ],
  "explanation": "青菜受熱燙熟以後，就算溫度回到室溫，也不能回復成原來生的樣子。",
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-117",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1032,
  "source_ref": "翰林 四上 自然 三、物質變變變 3-2 溫度對物質的影響（情境原創，非課本題）",
  "curriculum_code": "自然:INa-Ⅱ-4",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "3-2 溫度對物質的影響（課本頁碼未讀到）",
  "explain_source": "國教署《自然科學領域》課綱 INa-Ⅱ-4 說明 4-1（糖、巧克力、蠟塊、水等在受熱及冷卻下的形態變化）、INd-Ⅱ-1 說明 1-1（食物煮熟後不能回復原狀），https://www.k12ea.gov.tw/files/class_schema/課綱/17-自然科學/17-1/十二年國民基本教育課程綱要國民中小學暨普通型高級中等學校─自然科學領域.pdf ，2026-11-20；嘉義縣大鄉國小 111 學年四上自然課程計畫（翰林）第十五週，https://course.cyc.edu.tw/upfile/course111/sub1/15090011163591892.pdf ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SC4-temp-return",
  "variant_group": "SC4-temp-return",
  "level": 3,
  "type": "multi",
  "scene": "阿咕把幾樣東西加熱以後，再讓它們冷卻下來觀察。",
  "stem": "哪些東西冷卻以後，會從液體再變回固體？（可以選不只一個）",
  "options": [
   "融化的奶油",
   "燙熟的青菜",
   "爆開的爆米花",
   "融化的糖漿"
  ],
  "answer": [
   0,
   3
  ],
  "option_tags": [
   "ok",
   "no-return",
   "no-return",
   "ok"
  ],
  "option_why": [
   null,
   "青菜本來就是固體，燙熟後也變不回生的。",
   "爆米花本來就是固體，也變不回玉米粒。",
   null
  ],
  "hints": [
   "第1層：先想一想，加熱時哪些東西變成了液體。",
   "第2層：融化的東西冷卻後，會再變硬嗎？",
   "第3層：一個一個想：它加熱時有沒有變成液體？"
  ],
  "explanation": "奶油、糖漿受熱融化成液體，冷卻後會再變成固體；燙熟的青菜、爆開的爆米花一直是固體，它們的改變也不能回復。",
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-118",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1032,
  "source_ref": "翰林 四上 自然 三、物質變變變 3-2 溫度對物質的影響（情境原創，非課本題）",
  "curriculum_code": "自然:INa-Ⅱ-4",
  "curriculum_code_also": [],
  "explain_status": "secondary",
  "explain_page": "3-2 溫度對物質的影響（課本頁碼未讀到）",
  "explain_source": "嘉義縣大鄉國小 111 學年四上自然課程計畫（翰林）第十四～十五週，https://course.cyc.edu.tw/upfile/course111/sub1/15090011163591892.pdf ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SC4-temp-return",
  "variant_group": "SC4-temp-return",
  "level": 4,
  "type": "choice",
  "scene": "阿哲把融化的奶油放在爐子上不停加熱，奶油變成深褐色，還發出焦味。",
  "stem": "這時再把它放涼，會怎麼樣？",
  "options": [
   "會變硬，但還是深褐色",
   "會完全變回原來的奶油",
   "會變成透明的白開水",
   "會變成冰涼的冰塊"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "return-myth",
   "magic",
   "magic"
  ],
  "option_why": [
   null,
   "加熱過頭燒焦了，回不去。",
   "奶油不會變成水。",
   "奶油不會變成冰塊。"
  ],
  "hints": [
   "第1層：奶油的顏色和氣味都變了。",
   "第2層：只融化可以回復，燒焦呢？",
   "第3層：燒焦是另一種改變。"
  ],
  "explanation": "奶油只是融化時，放涼可以變回固體；一直加熱到燒焦，顏色和氣味都變了，放涼也變不回原來的奶油。",
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-119",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1032,
  "source_ref": "翰林 四上 自然 三、物質變變變 3-2 溫度對物質的影響（情境原創，非課本題）",
  "curriculum_code": "自然:INe-Ⅱ-2",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "3-2 溫度對物質的影響（課本頁碼未讀到）",
  "explain_source": "國教署《自然科學領域》課綱 INe-Ⅱ-2 說明 2-1、2-2（PDF p.97–98、p.119–120），https://www.k12ea.gov.tw/files/class_schema/課綱/17-自然科學/17-1/十二年國民基本教育課程綱要國民中小學暨普通型高級中等學校─自然科學領域.pdf ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SC4-temp-other",
  "variant_group": "SC4-temp-other",
  "level": 2,
  "type": "choice",
  "scene": "阿咕把一樣多的方糖分別放進一杯熱水和一杯冷水。",
  "stem": "哪一杯的方糖通常比較快溶解？",
  "options": [
   "兩杯都不會溶解",
   "熱水",
   "冷水",
   "一樣快"
  ],
  "answer": 1,
  "option_tags": [
   "no-dissolve",
   "ok",
   "opposite",
   "no-effect"
  ],
  "option_why": [
   "糖會溶在水裡。",
   null,
   "冷水裡的糖溶解得比較慢。",
   "溫度會影響溶解的快慢。"
  ],
  "hints": [
   "第1層：兩杯水只有溫度不同。",
   "第2層：溫度會影響物質在水中溶解的情形。",
   "第3層：先刪掉「不會溶解」，再想溫度高低有沒有影響。"
  ],
  "explanation": "溫度會影響物質在水中溶解的情形，一般來說，糖在熱水裡溶解得比在冷水裡快。",
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-120",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1032,
  "source_ref": "翰林 四上 自然 三、物質變變變 3-2 溫度對物質的影響（情境原創，非課本題）",
  "curriculum_code": "自然:INe-Ⅱ-2",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "3-2 溫度對物質的影響（課本頁碼未讀到）",
  "explain_source": "國教署《自然科學領域》課綱 INe-Ⅱ-2 說明 2-1、2-2（PDF p.97–98、p.119–120），https://www.k12ea.gov.tw/files/class_schema/課綱/17-自然科學/17-1/十二年國民基本教育課程綱要國民中小學暨普通型高級中等學校─自然科學領域.pdf ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SC4-temp-other",
  "variant_group": "SC4-temp-other",
  "level": 3,
  "type": "choice",
  "scene": "阿哲和媽媽做麵包，把兩團一樣的麵團，一團放在溫暖的廚房，一團放進冰箱。",
  "stem": "過了一個小時，哪一團通常變得比較大？",
  "options": [
   "兩團一樣大",
   "放進冰箱的麵團",
   "放在溫暖廚房的麵團",
   "兩團都會變小"
  ],
  "answer": 2,
  "option_tags": [
   "no-effect",
   "opposite",
   "ok",
   "wrong-direction"
  ],
  "option_why": [
   "溫度不同，發酵的快慢也不同。",
   "冰箱溫度低，麵團發酵得比較慢。",
   null,
   "發酵會讓麵團變大，不會變小。"
  ],
  "hints": [
   "第1層：兩團麵團只有放的地方不同。",
   "第2層：溫度會影響發酵的快慢。",
   "第3層：想一想：冰箱是讓食物變化變快，還是變慢？"
  ],
  "explanation": "溫度會影響麵團發酵的快慢。放在溫暖的地方，發酵得比較快，麵團就變得比較大。放在冰箱裡，發酵得比較慢。",
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-121",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1032,
  "source_ref": "翰林 四上 自然 三、物質變變變 3-2 溫度對物質的影響（情境原創，非課本題）",
  "curriculum_code": "自然:INe-Ⅱ-2",
  "curriculum_code_also": [
   "自然:pe-Ⅱ-1"
  ],
  "explain_status": "verified",
  "explain_page": "3-2 溫度對物質的影響（課本頁碼未讀到）",
  "explain_source": "國教署《自然科學領域》課綱 INe-Ⅱ-2 說明 2-1、2-2（PDF p.97–98、p.119–120），https://www.k12ea.gov.tw/files/class_schema/課綱/17-自然科學/17-1/十二年國民基本教育課程綱要國民中小學暨普通型高級中等學校─自然科學領域.pdf ，2026-11-20；國教署《自然科學領域》課綱 pe-Ⅱ-1（PDF p.97–98、p.119–120），https://www.k12ea.gov.tw/files/class_schema/課綱/17-自然科學/17-1/十二年國民基本教育課程綱要國民中小學暨普通型高級中等學校─自然科學領域.pdf ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SC4-fair-test",
  "variant_group": "SC4-temp-other",
  "level": 4,
  "type": "multi",
  "scene": "阿咕想做實驗：「水的溫度會不會影響糖溶解的快慢？」他準備了一杯熱水和一杯冷水。",
  "stem": "除了水溫，哪些條件要保持一樣？（可以選不只一個）",
  "options": [
   "水的多少",
   "糖的種類和多少",
   "做實驗的人穿的衣服",
   "攪拌的方式"
  ],
  "answer": [
   0,
   1,
   3
  ],
  "option_tags": [
   "ok",
   "ok",
   "change-more",
   "ok"
  ],
  "option_why": [
   null,
   null,
   "穿什麼衣服，不會影響糖溶解的快慢。",
   null
  ],
  "hints": [
   "第1層：一次只改變一個條件。",
   "第2層：這個實驗要改變的是水溫。",
   "第3層：其他會影響溶解的條件都要一樣。"
  ],
  "explanation": "要比較水溫的影響，只改變水溫，水量、糖的種類和多少、攪拌方式都要一樣，結果才公平。",
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-122",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1032,
  "source_ref": "翰林 四上 自然 三、物質變變變 3-2 溫度對物質的影響（情境原創，非課本題）",
  "curriculum_code": "自然:INa-Ⅱ-5",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "3-2 溫度對物質的影響（課本頁碼未讀到）",
  "explain_source": "國教署《自然科學領域》課綱 INa-Ⅱ-5 說明 5-1、5-2（PDF p.97–98、p.119–120），https://www.k12ea.gov.tw/files/class_schema/課綱/17-自然科學/17-1/十二年國民基本教育課程綱要國民中小學暨普通型高級中等學校─自然科學領域.pdf ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SC4-thermo",
  "variant_group": "SC4-thermo",
  "level": 3,
  "type": "number",
  "scene": "阿哲量一杯熱水，剛倒好是 70 度，放了一段時間後變成 45 度。（虛構數字）",
  "stem": "這杯水的溫度下降了幾度？",
  "options": [],
  "answer": 25,
  "option_tags": null,
  "option_why": null,
  "unit_label": "度",
  "wrong_why": {
   "35": "70－45＝25，不是 35。",
   "115": "要算下降多少，用減法。"
  },
  "hints": [
   "第1層：下降多少，用減法。",
   "第2層：用剛倒好的溫度減後來的溫度。",
   "第3層：「下降了幾度」要用原來的溫度減掉後來的溫度。"
  ],
  "explanation": "70－45＝25，溫度下降了 25 度。",
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-123",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1032,
  "source_ref": "翰林 四上 自然 三、物質變變變 3-2 溫度對物質的影響（情境原創，非課本題）",
  "curriculum_code": "自然:INa-Ⅱ-4",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "3-2 溫度對物質的影響（課本頁碼未讀到）",
  "explain_source": "國教署《自然科學領域》課綱 INa-Ⅱ-4 說明 4-1、4-2（PDF p.97–98、p.119–120），https://www.k12ea.gov.tw/files/class_schema/課綱/17-自然科學/17-1/十二年國民基本教育課程綱要國民中小學暨普通型高級中等學校─自然科學領域.pdf ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SC4-temp-state",
  "variant_group": "SC4-temp-ice",
  "level": 1,
  "type": "choice",
  "scene": "東港漁港的製冰阿伯，把水倒進很冷很冷的製冰機裡。",
  "stem": "過一段時間，水會變成什麼？",
  "options": [
   "水蒸氣",
   "熱水",
   "沙子",
   "冰塊"
  ],
  "answer": 3,
  "option_tags": [
   "opposite",
   "opposite",
   "magic",
   "ok"
  ],
  "option_why": [
   "水蒸氣要加熱才會出現。",
   "溫度變低，水不會變熱。",
   "水不會變成沙子。",
   null
  ],
  "hints": [
   "第1層：製冰機裡面的溫度很低。",
   "第2層：溫度變低時，水的形態可能會改變。",
   "第3層：先刪掉溫度變高才會出現的東西。"
  ],
  "explanation": "水遇冷、溫度降低，會凝固成冰塊。物質的形態會因溫度不同而改變。",
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": false,
  "reviewer": "",
  "reviewed_at": ""
 },
 {
  "id": "SC-4A-03-124",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1032,
  "source_ref": "翰林 四上 自然 三、物質變變變 3-2 溫度對物質的影響（情境原創，非課本題）",
  "curriculum_code": "自然:INa-Ⅱ-4",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "3-2 溫度對物質的影響（課本頁碼未讀到）",
  "explain_source": "國教署《自然科學領域》課綱 INa-Ⅱ-4 說明 4-1、4-2（PDF p.97–98、p.119–120），https://www.k12ea.gov.tw/files/class_schema/課綱/17-自然科學/17-1/十二年國民基本教育課程綱要國民中小學暨普通型高級中等學校─自然科學領域.pdf ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SC4-temp-state",
  "variant_group": "SC4-temp-ice",
  "level": 2,
  "type": "choice",
  "scene": "勝利星村的咖啡店裡，兩杯一樣的冰塊，一杯放在冷氣房的桌上，一杯放在大太陽下。",
  "stem": "哪一杯的冰塊會先變小？",
  "options": [
   "大太陽下的那一杯",
   "冷氣房裡的那一杯",
   "兩杯一樣快",
   "兩杯都不會變小"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "opposite",
   "no-change",
   "no-change"
  ],
  "option_why": [
   null,
   "冷氣房比較涼，冰融化得比較慢。",
   "兩個地方的溫度不同，融化的快慢也不同。",
   "冰在比較溫暖的地方，都會慢慢融化。"
  ],
  "hints": [
   "第1層：兩杯冰塊只有放的地方不一樣。",
   "第2層：冰塊變小，是因為冰慢慢融化成水。",
   "第3層：想一想：哪一個地方的溫度比較高？"
  ],
  "explanation": "溫度越高，冰融化得越快。大太陽下比冷氣房熱，那一杯的冰塊會先變小。",
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": false,
  "reviewer": "",
  "reviewed_at": ""
 },
 {
  "id": "SC-4A-03-125",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1032,
  "source_ref": "翰林 四上 自然 三、物質變變變 3-2 溫度對物質的影響（情境原創，非課本題）",
  "curriculum_code": "自然:INa-Ⅱ-4",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "3-2 溫度對物質的影響（課本頁碼未讀到）",
  "explain_source": "國教署《自然科學領域》課綱 INa-Ⅱ-4 說明 4-1、4-2（PDF p.97–98、p.119–120），https://www.k12ea.gov.tw/files/class_schema/課綱/17-自然科學/17-1/十二年國民基本教育課程綱要國民中小學暨普通型高級中等學校─自然科學領域.pdf ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SC4-temp-state",
  "variant_group": "SC4-temp-ice",
  "level": 2,
  "type": "choice",
  "scene": "東港魚市場的阿伯把碎冰鋪在魚身上。過了一陣子，碎冰變少了，箱子底下多了很多水。",
  "stem": "碎冰為什麼變少了？",
  "options": [
   "冰被魚吃掉了",
   "冰融化成水了",
   "冰變成了沙子",
   "冰被風吹走了"
  ],
  "answer": 1,
  "option_tags": [
   "magic",
   "ok",
   "magic",
   "no-change"
  ],
  "option_why": [
   "魚不會吃冰。",
   null,
   "冰不會變成沙子。",
   "箱子底下多出來的水，就是冰變的。"
  ],
  "hints": [
   "第1層：看看箱子底下多了什麼。",
   "第2層：冰是固體，水是液體。",
   "第3層：想一想：冰碰到比它熱的東西，會怎麼樣？"
  ],
  "explanation": "冰碰到比較溫暖的魚和空氣，溫度升高，就融化成水，所以碎冰變少、水變多。",
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": false,
  "reviewer": "",
  "reviewed_at": ""
 },
 {
  "id": "SC-4A-03-126",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1032,
  "source_ref": "翰林 四上 自然 三、物質變變變 3-2 溫度對物質的影響（情境原創，非課本題）",
  "curriculum_code": "自然:INa-Ⅱ-4",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "3-2 溫度對物質的影響（課本頁碼未讀到）",
  "explain_source": "國教署《自然科學領域》課綱 INa-Ⅱ-4 說明 4-1（糖、巧克力、蠟塊、水等在受熱及冷卻下的形態變化）、INd-Ⅱ-1 說明 1-1（食物煮熟後不能回復原狀），https://www.k12ea.gov.tw/files/class_schema/課綱/17-自然科學/17-1/十二年國民基本教育課程綱要國民中小學暨普通型高級中等學校─自然科學領域.pdf ，2026-11-20；嘉義縣大鄉國小 111 學年四上自然課程計畫（翰林）第十五週，https://course.cyc.edu.tw/upfile/course111/sub1/15090011163591892.pdf ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SC4-temp-state",
  "variant_group": "SC4-temp-ice",
  "level": 3,
  "type": "multi",
  "scene": "阿咕發現一根拉桿被一大塊冰凍住了，想讓冰快一點融化。",
  "stem": "下面哪些方法可以讓冰比較快融化？（可以選不只一個）",
  "options": [
   "把冰放進冷凍庫",
   "在冰上倒一些溫溫的水",
   "打開窗戶，讓太陽照到冰",
   "用保冷袋把冰包起來"
  ],
  "answer": [
   1,
   2
  ],
  "option_tags": [
   "opposite",
   "ok",
   "ok",
   "opposite"
  ],
  "option_why": [
   "冷凍庫很冷，冰不會融化。",
   null,
   null,
   "保冷袋讓冰保持冷冷的，融化得更慢。"
  ],
  "hints": [
   "第1層：冰要融化，需要什麼？",
   "第2層：溫度升高，冰才會融化。",
   "第3層：一個一個想：這個方法讓冰變熱，還是變冷？"
  ],
  "explanation": "溫溫的水和陽光都能讓冰的溫度升高，冰就融化得比較快；冷凍庫和保冷袋讓冰保持低溫，融化得慢。",
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": false,
  "reviewer": "",
  "reviewed_at": ""
 },
 {
  "id": "SO4-1042-001",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-2 家鄉的多元服飾",
  "node": 1042,
  "source_ref": "翰林 四上 社會 第四單元 家鄉的多元文化 4-2 家鄉的多元服飾（情境原創，非課本題）",
  "curriculum_code": [
   "社會 2b-Ⅱ-2",
   "社會 Bc-Ⅱ-1"
  ],
  "explain_status": "secondary",
  "explain_source": "臺北市五常國小 114 學年四年級社會教學計畫（翰林版）第2課家鄉的多元服飾，https://tten.tp.edu.tw/Login/Downment?grade=4&spid=e137d288-3af4-4f85-93f2-457ae757298e&subject=Society ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SO4-cloth-meaning",
  "variant_group": "SO4-cloth-meaning",
  "level": 1,
  "type": "choice",
  "scene": "阿咕問：「現在大家平常都穿現代的衣服，為什麼還有人要穿傳統服飾？」",
  "stem": "下面哪一個說法最合適？",
  "options": [
   "可以表現族群文化和認同",
   "傳統服飾一定比較便宜",
   "穿傳統服飾是為了跑得更快",
   "傳統服飾不需要清洗"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "unrelated",
   "unrelated",
   "unrelated"
  ],
  "option_why": [
   "",
   "價錢不是穿傳統服飾的原因。",
   "傳統服飾和跑步速度無關。",
   "傳統服飾也需要清洗。"
  ],
  "hints": [
   "第1層：想一想服飾除了保暖，還代表什麼。",
   "第2層：不同族群有不同的服飾特色。",
   "第3層：先刪掉和衣服本身沒有關係的說法。"
  ],
  "explanation": "傳統服飾代表傳統文化與族群特色，也表現對自己文化的認同。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1042-002",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-2 家鄉的多元服飾",
  "node": 1042,
  "source_ref": "翰林 四上 社會 第四單元 家鄉的多元文化 4-2 家鄉的多元服飾（情境原創，非課本題）",
  "curriculum_code": [
   "社會 2b-Ⅱ-2",
   "社會 Bc-Ⅱ-1"
  ],
  "explain_status": "verified",
  "explain_source": "國教院《社會領域》領綱 2b-Ⅱ-2「感受與欣賞不同文化的特色。」（PDF 第 11 頁），https://www.naer.edu.tw/upload/1/16/doc/819/十二年國民基本教育課程綱要國民中小學暨普通型高級中等校-社會領域.pdf ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SO4-cloth-meaning",
  "variant_group": "SO4-cloth-meaning",
  "level": 2,
  "type": "choice",
  "scene": "阿哲在文化館看到許多不同族群的傳統服飾，花色和樣式都不一樣。",
  "stem": "看到這些服飾，哪一種想法最恰當？",
  "options": [
   "不同的服飾應該改成一樣",
   "每個族群的服飾各有特色，值得欣賞",
   "樣式越簡單的服飾越不好看",
   "只有自己族群的服飾才算傳統服飾"
  ],
  "answer": 1,
  "option_tags": [
   "uniform",
   "ok",
   "judge",
   "self-only"
  ],
  "option_why": [
   "不同正是文化多元的表現。",
   "",
   "不能用簡單或複雜來評價好不好。",
   "每個族群都有自己的傳統服飾。"
  ],
  "hints": [
   "第1層：服飾不一樣，是因為文化不一樣。",
   "第2層：面對不同文化，要用什麼態度？",
   "第3層：如果別人說你家鄉的衣服不好看，你會有什麼感覺？"
  ],
  "explanation": "各族群的服飾各有特色，我們可以用欣賞的態度認識不同文化。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1042-003",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-2 家鄉的多元服飾",
  "node": 1042,
  "source_ref": "翰林 四上 社會 第四單元 家鄉的多元文化 4-2 家鄉的多元服飾（情境原創，非課本題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 Bc-Ⅱ-1"
  ],
  "explain_status": "secondary",
  "explain_source": "臺北市五常國小 114 學年四年級社會教學計畫（翰林版）第2課家鄉的多元服飾，https://tten.tp.edu.tw/Login/Downment?grade=4&spid=e137d288-3af4-4f85-93f2-457ae757298e&subject=Society ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SO4-cloth-occasion",
  "variant_group": "SO4-cloth-occasion",
  "level": 1,
  "type": "choice",
  "scene": "阿咕發現，平常上學很少看到有人穿傳統服飾。",
  "stem": "現在的人通常在什麼時候穿傳統服飾？",
  "options": [
   "在家裡睡覺",
   "下雨天出門",
   "節慶或重要的場合",
   "每天上體育課"
  ],
  "answer": 2,
  "option_tags": [
   "daily",
   "daily",
   "ok",
   "daily"
  ],
  "option_why": [
   "睡覺通常穿睡衣。",
   "下雨天要穿雨衣，不一定穿傳統服飾。",
   "",
   "上體育課要穿運動服。"
  ],
  "hints": [
   "第1層：傳統服飾平常比較少穿。",
   "第2層：想一想：什麼時候大家會特別打扮？",
   "第3層：想一想：你在什麼時候看過有人穿傳統服飾？"
  ],
  "explanation": "現在的人通常在節慶、婚禮等有重要意義的場合穿傳統服飾。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1042-004",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-2 家鄉的多元服飾",
  "node": 1042,
  "source_ref": "翰林 四上 社會 第四單元 家鄉的多元文化 4-2 家鄉的多元服飾（情境原創，非課本題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 Bc-Ⅱ-1"
  ],
  "explain_status": "secondary",
  "explain_source": "臺北市五常國小 114 學年四年級社會教學計畫（翰林版）第2課家鄉的多元服飾，https://tten.tp.edu.tw/Login/Downment?grade=4&spid=e137d288-3af4-4f85-93f2-457ae757298e&subject=Society ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SO4-cloth-occasion",
  "variant_group": "SO4-cloth-occasion",
  "level": 2,
  "type": "multi",
  "scene": "阿哲在整理「什麼時候會看到人穿傳統服飾」。",
  "stem": "下面哪些場合比較可能看到傳統服飾？（可以選不只一個）",
  "options": [
   "參加游泳比賽時",
   "族群的重要節日",
   "有些人拍結婚照",
   "文化活動的表演"
  ],
  "answer": [
   1,
   2,
   3
  ],
  "option_tags": [
   "sport",
   "ok",
   "ok",
   "ok"
  ],
  "option_why": [
   "游泳比賽要穿泳衣。",
   "",
   "",
   ""
  ],
  "hints": [
   "第1層：傳統服飾常出現在有特別意義的活動。",
   "第2層：這件事有沒有特別的意義？",
   "第3層：一個一個想：在這個場合穿傳統服飾，方不方便？"
  ],
  "explanation": "族群的重要節日、婚禮、文化活動都比較可能看到傳統服飾；游泳比賽要穿泳衣。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1042-005",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-2 家鄉的多元服飾",
  "node": 1042,
  "source_ref": "翰林 四上 社會 第四單元 家鄉的多元文化 4-2 家鄉的多元服飾（情境原創，非課本題）",
  "curriculum_code": [
   "社會 1b-Ⅱ-1",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "explain_source": "國教院《社會領域》領綱 Ab-Ⅱ-1「居民的生活方式與空間利用，和其居住地方的自然、人文環境相互影響。」（PDF 第 18 頁），https://www.naer.edu.tw/upload/1/16/doc/819/十二年國民基本教育課程綱要國民中小學暨普通型高級中等校-社會領域.pdf ，2026-11-20；臺北市五常國小 114 學年四年級社會教學計畫（翰林版）第2課家鄉的多元服飾，https://tten.tp.edu.tw/Login/Downment?grade=4&spid=e137d288-3af4-4f85-93f2-457ae757298e&subject=Society ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SO4-cloth-factor",
  "variant_group": "SO4-cloth-factor",
  "level": 2,
  "type": "choice",
  "scene": "阿咕想知道：為什麼臺灣各族群會發展出不一樣的服飾？",
  "stem": "下面哪一個是主要原因？",
  "options": [
   "大家都在同一家店買衣服",
   "衣服的顏色是抽籤決定的",
   "每個人身高都一樣",
   "居住環境和生活需要不同"
  ],
  "answer": 3,
  "option_tags": [
   "unrelated",
   "unrelated",
   "unrelated",
   "ok"
  ],
  "option_why": [
   "以前的服飾大多是自己做的，不是同一家店。",
   "服飾的樣式不是抽籤決定的。",
   "每個人身高不同，而且和族群服飾無關。",
   ""
  ],
  "hints": [
   "第1層：想一想以前的人住在哪裡、做什麼工作。",
   "第2層：想一想：住在高山上和住在海邊的人，每天做的事一樣嗎？",
   "第3層：先刪掉一個「明顯不是真的」的說法。"
  ],
  "explanation": "各族群因為居住的環境、氣候、能取得的材料和生活需要不同，發展出不同的服飾特色。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1042-006",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-2 家鄉的多元服飾",
  "node": 1042,
  "source_ref": "翰林 四上 社會 第四單元 家鄉的多元文化 4-2 家鄉的多元服飾（情境原創，非課本題）",
  "curriculum_code": [
   "社會 1b-Ⅱ-1",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "explain_source": "國教院《社會領域》領綱 Ab-Ⅱ-1「居民的生活方式與空間利用，和其居住地方的自然、人文環境相互影響。」（PDF 第 18 頁），https://www.naer.edu.tw/upload/1/16/doc/819/十二年國民基本教育課程綱要國民中小學暨普通型高級中等校-社會領域.pdf ，2026-11-20；臺北市五常國小 114 學年四年級社會教學計畫（翰林版）第2課家鄉的多元服飾，https://tten.tp.edu.tw/Login/Downment?grade=4&spid=e137d288-3af4-4f85-93f2-457ae757298e&subject=Society ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SO4-cloth-factor",
  "variant_group": "SO4-cloth-factor",
  "level": 3,
  "type": "multi",
  "scene": "阿哲在做「影響傳統服飾的因素」學習單。",
  "stem": "哪些因素會影響一個族群的傳統服飾？（可以選不只一個）",
  "options": [
   "當地的氣候",
   "能取得的材料",
   "手機的品牌和型號",
   "生活和工作的需要"
  ],
  "answer": [
   0,
   1,
   3
  ],
  "option_tags": [
   "ok",
   "ok",
   "modern",
   "ok"
  ],
  "option_why": [
   "",
   "",
   "傳統服飾發展時還沒有手機。",
   ""
  ],
  "hints": [
   "第1層：傳統服飾是很久以前就發展出來的。",
   "第2層：住在冷的地方和熱的地方，衣服會一樣嗎？",
   "第3層：一個一個想：很久以前就有這樣東西嗎？"
  ],
  "explanation": "氣候、材料、生活和工作的需要，都會影響傳統服飾的發展。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1042-007",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-2 家鄉的多元服飾",
  "node": 1042,
  "source_ref": "翰林 四上 社會 第四單元 家鄉的多元文化 4-2 家鄉的多元服飾（情境原創，非課本題）",
  "curriculum_code": [
   "社會 1b-Ⅱ-1",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "explain_source": "客家委員會客家文化發展中心 客家雲「藍衫」（高雄市客家文物館典藏），https://cloud.hakka.gov.tw/Details?p=60769&pid=278088 ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SO4-cloth-factor",
  "variant_group": "SO4-cloth-factor",
  "level": 3,
  "type": "choice",
  "scene": "阿咕看到一件傳統工作服，衣服下襬兩邊開了高高的叉。",
  "stem": "這樣設計最可能是為了什麼？",
  "options": [
   "方便走動和工作",
   "讓衣服比較重",
   "讓衣服比較難穿",
   "讓衣服不能洗"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "nonsense",
   "nonsense",
   "nonsense"
  ],
  "option_why": [
   "",
   "開叉不會讓衣服變重。",
   "開叉是為了方便，不是為了難穿。",
   "開叉和能不能洗無關。"
  ],
  "hints": [
   "第1層：這是一件工作服。",
   "第2層：想一想：穿這件衣服的人，平常要做哪些事？",
   "第3層：想像穿長長的窄裙去爬樓梯，會怎樣？"
  ],
  "explanation": "客家雲介紹客家藍衫時寫到，一般藍衫為了工作方便會開高叉。服飾的設計會配合生活和工作的需要。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1042-008",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-2 家鄉的多元服飾",
  "node": 1042,
  "source_ref": "翰林 四上 社會 第四單元 家鄉的多元文化 4-2 家鄉的多元服飾（情境原創，非課本題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "secondary",
  "explain_source": "臺北市五常國小 114 學年四年級社會教學計畫（翰林版）第2課家鄉的多元服飾，https://tten.tp.edu.tw/Login/Downment?grade=4&spid=e137d288-3af4-4f85-93f2-457ae757298e&subject=Society ，2026-11-20；文化部國家文化記憶庫「泰雅族的織布文化」，https://tcmb.culture.tw/zh-tw/detail?indexCode=Culture_Invisible&id=322668 ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SO4-cloth-material",
  "variant_group": "SO4-cloth-material",
  "level": 2,
  "type": "choice",
  "scene": "阿哲在博物館看到早期的織布機和一捆捆植物纖維做的線。",
  "stem": "早期還沒有工廠時，人們的衣服布料大多從哪裡來？",
  "options": [
   "全部從國外的工廠買",
   "用天然材料自己織布",
   "從網路商店訂購",
   "用塑膠瓶做成"
  ],
  "answer": 1,
  "option_tags": [
   "modern",
   "ok",
   "modern",
   "modern"
  ],
  "option_why": [
   "早期大多是自己動手做。",
   "",
   "早期還沒有網路。",
   "塑膠是後來才有的材料。"
  ],
  "hints": [
   "第1層：題目說「還沒有工廠時」。",
   "第2層：看看博物館裡的線是用什麼做的。",
   "第3層：先刪掉「以前還沒有」的東西。"
  ],
  "explanation": "早期的人利用天然的材料自己織布，再做成衣服和配件。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1042-009",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-2 家鄉的多元服飾",
  "node": 1042,
  "source_ref": "翰林 四上 社會 第四單元 家鄉的多元文化 4-2 家鄉的多元服飾（情境原創，非課本題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "explain_source": "文化部國家文化記憶庫「泰雅族的織布文化」，https://tcmb.culture.tw/zh-tw/detail?indexCode=Culture_Invisible&id=322668 ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SO4-cloth-material",
  "variant_group": "SO4-cloth-material",
  "level": 3,
  "type": "choice",
  "scene": "文化館的解說牌寫著：有些原住民族的傳統織布，會用一種植物的纖維當主要材料。",
  "stem": "下面哪一種是用來織布的植物？",
  "options": [
   "甘蔗",
   "玉米",
   "苧（ㄓㄨˋ）麻",
   "稻米"
  ],
  "answer": 2,
  "option_tags": [
   "food",
   "food",
   "ok",
   "food"
  ],
  "option_why": [
   "甘蔗主要用來製糖或食用。",
   "玉米主要是拿來吃的。",
   "",
   "稻米主要是拿來吃的。"
  ],
  "hints": [
   "第1層：要找的是可以抽出纖維、做成線的植物。",
   "第2層：它的莖皮可以剝出長長的纖維。",
   "第3層：先刪掉主要拿來吃的植物。"
  ],
  "explanation": "文化部國家文化記憶庫記載，苗栗縣泰雅族的織布傳統上以苧（ㄓㄨˋ）麻為主要材料。苧麻的纖維可以做成線來織布。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1042-010",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-2 家鄉的多元服飾",
  "node": 1042,
  "source_ref": "翰林 四上 社會 第四單元 家鄉的多元文化 4-2 家鄉的多元服飾（情境原創，非課本題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 Bc-Ⅱ-1"
  ],
  "explain_status": "verified",
  "explain_source": "客家委員會客家文化發展中心 客家雲「藍衫」（高雄市客家文物館典藏），https://cloud.hakka.gov.tw/Details?p=60769&pid=278088 ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SO4-cloth-hakka",
  "variant_group": "SO4-cloth-hakka",
  "level": 1,
  "type": "choice",
  "scene": "阿咕在六堆客家文化園區看到一件傳統的客家婦女上衣，衣服長到膝蓋，右邊開襟。",
  "stem": "這種衣服常被叫做什麼？",
  "options": [
   "西裝",
   "雨衣",
   "運動服",
   "藍衫"
  ],
  "answer": 3,
  "option_tags": [
   "western",
   "modern",
   "modern",
   "ok"
  ],
  "option_why": [
   "西裝是西式的服裝。",
   "雨衣是下雨時穿的。",
   "運動服是運動時穿的。",
   ""
  ],
  "hints": [
   "第1層：這是客家婦女的傳統服裝。",
   "第2層：四個選項裡，哪些是平常、下雨、運動時穿的？",
   "第3層：先刪掉西式的服裝。"
  ],
  "explanation": "客家婦女的傳統服裝一般稱為「長衫」「藍衫」或「大襟衫」，「藍衫」是指布料的顏色。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1042-011",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-2 家鄉的多元服飾",
  "node": 1042,
  "source_ref": "翰林 四上 社會 第四單元 家鄉的多元文化 4-2 家鄉的多元服飾（情境原創，非課本題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 Bc-Ⅱ-1"
  ],
  "explain_status": "verified",
  "explain_source": "客家委員會客家文化發展中心 客家雲「藍衫」（高雄市客家文物館典藏），https://cloud.hakka.gov.tw/Details?p=60769&pid=278088 ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SO4-cloth-hakka",
  "variant_group": "SO4-cloth-hakka",
  "level": 3,
  "type": "choice",
  "scene": "解說員說：客家婦女的傳統服裝有「長衫」「藍衫」「大襟衫」等不同的叫法。",
  "stem": "「藍衫」這個名稱，是從哪裡來的？",
  "options": [
   "布料的顏色",
   "衣服的長度",
   "開襟的方式",
   "做衣服的人名"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "long-name",
   "dajin-name",
   "nonsense"
  ],
  "option_why": [
   "",
   "依長度命名的是「長衫」。",
   "依開襟方式命名的是「大襟衫」。",
   "名稱不是用人名取的。"
  ],
  "hints": [
   "第1層：三個名稱各有來由。",
   "第2層：「長衫」看長度，「大襟衫」看開襟。",
   "第3層：「藍」是一種什麼？衣服的哪一部分是藍的？"
  ],
  "explanation": "客家雲說明：「長衫」是指衣長及膝，「藍衫」是指布料顏色，大襟衫是指開右大襟的形式。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1042-012",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-2 家鄉的多元服飾",
  "node": 1042,
  "source_ref": "翰林 四上 社會 第四單元 家鄉的多元文化 4-2 家鄉的多元服飾（情境原創，非課本題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 Bc-Ⅱ-1"
  ],
  "explain_status": "secondary",
  "explain_source": "臺北市五常國小 114 學年四年級社會教學計畫（翰林版）第2課家鄉的多元服飾，https://tten.tp.edu.tw/Login/Downment?grade=4&spid=e137d288-3af4-4f85-93f2-457ae757298e&subject=Society ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SO4-cloth-hakka",
  "variant_group": "SO4-cloth-hakka",
  "level": 2,
  "type": "choice",
  "scene": "阿哲在六堆客家文化園區讀到：早期的客家族群做衣服時，會選擇耐洗、耐穿的布料。",
  "stem": "這樣選布料，最主要是為了什麼？",
  "options": [
   "讓衣服變得很重",
   "方便勞動，可以穿得久",
   "讓衣服看起來很閃亮",
   "讓衣服穿一次就丟"
  ],
  "answer": 1,
  "option_tags": [
   "nonsense",
   "ok",
   "shiny",
   "waste"
  ],
  "option_why": [
   "耐穿不是要讓衣服變重。",
   "",
   "耐洗耐穿和閃不閃亮無關。",
   "耐穿就是要穿很久，不是穿一次。"
  ],
  "hints": [
   "第1層：「耐」是禁得起、不容易壞的意思。",
   "第2層：想一想：早期的人每天要做什麼事？",
   "第3層：先刪掉和「耐洗、耐穿」意思相反的說法。"
  ],
  "explanation": "早期的客家族群選擇耐洗、耐穿的布料做衣服，方便勞動，也可以穿得比較久。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1042-013",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-2 家鄉的多元服飾",
  "node": 1042,
  "source_ref": "翰林 四上 社會 第四單元 家鄉的多元文化 4-2 家鄉的多元服飾（情境原創，非課本題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 Cb-Ⅱ-1"
  ],
  "explain_status": "verified",
  "explain_source": "國立臺灣歷史博物館典藏網「著西裝男子獨照」2006.007.0128.0056，https://collections.nmth.gov.tw/CollectionContent.aspx?a=132&rno=2006.007.0128.0056 ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SO4-cloth-era",
  "variant_group": "SO4-cloth-era",
  "level": 3,
  "type": "choice",
  "scene": "阿咕在歷史博物館看到一張日治時期的老照片，照片裡的臺灣男子穿著外套、背心和長褲的三件式服裝。",
  "stem": "照片裡的男子最可能穿著哪一種服裝？",
  "options": [
   "泳衣",
   "雨衣",
   "西裝",
   "藍衫"
  ],
  "answer": 2,
  "option_tags": [
   "unrelated",
   "unrelated",
   "ok",
   "hakka-women"
  ],
  "option_why": [
   "拍正式照片不會穿泳衣。",
   "雨衣不是三件式的服裝。",
   "",
   "藍衫是客家婦女的傳統服裝。"
  ],
  "hints": [
   "第1層：日治時期，有新的服裝從外地傳進臺灣。",
   "第2層：外套、背心和長褲，一共三件。",
   "第3層：先刪掉游泳、下雨時才穿的衣服。"
  ],
  "explanation": "臺史博典藏說明：日治時期，受到新式教育的臺灣男性開始接受西裝，正裝大多會加上一件背心，成為三件式西裝。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1042-014",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-2 家鄉的多元服飾",
  "node": 1042,
  "source_ref": "翰林 四上 社會 第四單元 家鄉的多元文化 4-2 家鄉的多元服飾（情境原創，非課本題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 Cb-Ⅱ-1"
  ],
  "explain_status": "verified",
  "explain_source": "國立臺灣歷史博物館典藏網「著西裝男子獨照」2006.007.0128.0056（日治時期「受到新式教育的臺灣男性開始接受西裝」），https://collections.nmth.gov.tw/CollectionContent.aspx?a=132&rno=2006.007.0128.0056 ，2026-11-20；臺北市五常國小 114 學年四年級社會教學計畫（翰林版）第2課家鄉的多元服飾，https://tten.tp.edu.tw/Login/Downment?grade=4&spid=e137d288-3af4-4f85-93f2-457ae757298e&subject=Society ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SO4-cloth-era",
  "variant_group": "SO4-cloth-era",
  "level": 2,
  "type": "choice",
  "scene": "阿哲把阿公年輕時的照片和自己的照片放在一起比較。",
  "stem": "從照片可以發現什麼？",
  "options": [
   "每個時代的穿著都一模一樣",
   "以前的人都不穿衣服",
   "照片裡看不出任何穿著",
   "人們的穿著會隨著時代改變"
  ],
  "answer": 3,
  "option_tags": [
   "no-change",
   "nonsense",
   "nonsense",
   "ok"
  ],
  "option_why": [
   "不同時代的穿著常常不一樣。",
   "以前的人當然也穿衣服。",
   "照片可以看到人的穿著。",
   ""
  ],
  "hints": [
   "第1層：比較兩張不同年代的照片。",
   "第2層：看看衣服的樣式有沒有不同。",
   "第3層：先刪掉一看就不可能的說法。"
  ],
  "explanation": "比較不同年代的照片，可以發現人們的穿著會隨著時代改變。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1042-015",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-2 家鄉的多元服飾",
  "node": 1042,
  "source_ref": "翰林 四上 社會 第四單元 家鄉的多元文化 4-2 家鄉的多元服飾（情境原創，非課本題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 Af-Ⅱ-1"
  ],
  "explain_status": "verified",
  "explain_source": "內政部移民署 新住民數位資訊e網「越南傳統服飾–奧黛（Áo Dài）」，https://nit.immigration.gov.tw/Multicultural/Detail/dc8ba223-5c23-481c-8189-51605187ebb7 ，2026-11-20（頁面原文：「黛」為長的意思，簡單來說是一種長度快到腳踝的上衣，為越南傳統服飾，也是國服之一。）",
  "beyond_curriculum": false,
  "concept": "SO4-cloth-innov",
  "variant_group": "SO4-cloth-new",
  "level": 3,
  "type": "choice",
  "scene": "班上有位同學說，他的媽媽是新住民，媽媽的家鄉有一種長到接近腳踝的傳統上衣，叫做「奧黛」。",
  "stem": "「奧黛」是哪一個國家的傳統服飾？",
  "options": [
   "越南",
   "泰國",
   "印尼",
   "菲律賓"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "other-country",
   "other-country",
   "other-country"
  ],
  "option_why": [
   "",
   "奧黛不是泰國的傳統服飾。",
   "奧黛不是印尼的傳統服飾。",
   "奧黛不是菲律賓的傳統服飾。"
  ],
  "hints": [
   "第1層：奧黛是東南亞一個國家的傳統服飾。",
   "第2層：這個國家的地圖細細長長，像一個 S。",
   "第3層：問問班上的新住民同學，或查新住民的資料。"
  ],
  "explanation": "依移民署新住民數位資訊e網，奧黛（Áo Dài）是越南的傳統服飾之一，上衣長到接近腳踝。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1042-016",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-2 家鄉的多元服飾",
  "node": 1042,
  "source_ref": "翰林 四上 社會 第四單元 家鄉的多元文化 4-2 家鄉的多元服飾（情境原創，非課本題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 Af-Ⅱ-1"
  ],
  "explain_status": "secondary",
  "explain_source": "臺北市五常國小 114 學年四年級社會教學計畫（翰林版）第2課家鄉的多元服飾，https://tten.tp.edu.tw/Login/Downment?grade=4&spid=e137d288-3af4-4f85-93f2-457ae757298e&subject=Society ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SO4-cloth-innov",
  "variant_group": "SO4-cloth-new",
  "level": 2,
  "type": "choice",
  "scene": "阿咕看到一條圍巾，用了傳統染布的工藝，花色卻很新潮。",
  "stem": "這是哪一種做法？",
  "options": [
   "照抄國外的設計",
   "把傳統工藝融入現代生活用品",
   "把傳統工藝全部都丟掉",
   "只能放在博物館裡面展示"
  ],
  "answer": 1,
  "option_tags": [
   "copy",
   "ok",
   "discard",
   "museum-only"
  ],
  "option_why": [
   "題目說用的是傳統染布工藝。",
   "",
   "圍巾還保留了傳統染布工藝。",
   "圍巾是可以戴在身上的日常用品。"
  ],
  "hints": [
   "第1層：先看題目：這條圍巾是怎麼染的？花色又是怎樣？",
   "第2層：圍巾是拿來做什麼的？",
   "第3層：先刪掉「和題目說的不一樣」的說法。"
  ],
  "explanation": "把傳統工藝融入現代生活用品，是服飾文化的傳承與創新。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1042-017",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-2 家鄉的多元服飾",
  "node": 1042,
  "source_ref": "翰林 四上 社會 第四單元 家鄉的多元文化 4-2 家鄉的多元服飾（情境原創，非課本題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 Af-Ⅱ-1"
  ],
  "explain_status": "secondary",
  "explain_source": "臺北市五常國小 114 學年四年級社會教學計畫（翰林版）第2課家鄉的多元服飾，https://tten.tp.edu.tw/Login/Downment?grade=4&spid=e137d288-3af4-4f85-93f2-457ae757298e&subject=Society ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SO4-cloth-innov",
  "variant_group": "SO4-cloth-new",
  "level": 3,
  "type": "multi",
  "scene": "阿哲在做「服飾的傳承與創新」報告。",
  "stem": "下面哪些是傳承與創新的例子？（可以選不只一個）",
  "options": [
   "把舊衣服丟進垃圾桶",
   "規定大家只能穿同一款衣服",
   "新人穿上重新設計的藍衫禮服",
   "設計師把傳統織紋融入現代服裝"
  ],
  "answer": [
   2,
   3
  ],
  "option_tags": [
   "discard",
   "uniform",
   "ok",
   "ok"
  ],
  "option_why": [
   "丟掉衣服不是傳承。",
   "只能穿同一款，沒有傳承也沒有創新。",
   "",
   ""
  ],
  "hints": [
   "第1層：傳承是保留，創新是加入新的想法。",
   "第2層：要同時看得到傳統和新設計。",
   "第3層：一個一個想：裡面有沒有傳統？有沒有新的設計？"
  ],
  "explanation": "重新設計的藍衫禮服、把傳統織紋放進現代服裝，都保留了傳統又加入新設計，是傳承與創新。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1042-018",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-2 家鄉的多元服飾",
  "node": 1042,
  "source_ref": "翰林 四上 社會 第四單元 家鄉的多元文化 4-2 家鄉的多元服飾（情境原創，非課本題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 Af-Ⅱ-1"
  ],
  "explain_status": "secondary",
  "explain_source": "臺北市五常國小 114 學年四年級社會教學計畫（翰林版）第2課家鄉的多元服飾，https://tten.tp.edu.tw/Login/Downment?grade=4&spid=e137d288-3af4-4f85-93f2-457ae757298e&subject=Society ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SO4-cloth-innov",
  "variant_group": "SO4-cloth-new",
  "level": 3,
  "type": "choice",
  "scene": "阿咕問：「為什麼近年來會出現融合傳統與現代的服飾？」",
  "stem": "下面哪一個說法最合適？",
  "options": [
   "因為現代的衣服都不能穿了",
   "為了讓衣服越來越貴",
   "既能展現族群特色，又方便日常穿著",
   "因為傳統服飾已經全部都消失了"
  ],
  "answer": 2,
  "option_tags": [
   "overstate",
   "unrelated",
   "ok",
   "overstate"
  ],
  "option_why": [
   "現代的衣服還是可以穿。",
   "創新的目的不是變貴。",
   "",
   "傳統服飾還在，並沒有消失。"
  ],
  "hints": [
   "第1層：想一想：平常穿傳統服飾去上學，方不方便？",
   "第2層：如果大家都不穿了，會少了什麼？",
   "第3層：先刪掉說得太絕對、不是真的的說法。"
  ],
  "explanation": "融合傳統與現代的服飾，既能展現族群特色，又能滿足日常生活的穿衣需要。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1042-019",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-2 家鄉的多元服飾",
  "node": 1042,
  "source_ref": "翰林 四上 社會 第四單元 家鄉的多元文化 4-2 家鄉的多元服飾（情境原創，非課本題）",
  "curriculum_code": [
   "社會 2c-Ⅱ-1",
   "社會 Aa-Ⅱ-2"
  ],
  "explain_status": "verified",
  "explain_source": "國教院《社會領域》領綱 2c-Ⅱ-1「省思個人的生活習慣與在群體中的角色扮演，尊重人我差異，避免對他人產生偏見。」（PDF 第 11 頁）、Aa-Ⅱ-2「不同群體（可包括年齡、性別、族群、階層、職業、區域或身心特質等）應受到理解、尊重與保護，並避免偏見。」（PDF 第 18 頁），https://www.naer.edu.tw/upload/1/16/doc/819/十二年國民基本教育課程綱要國民中小學暨普通型高級中等校-社會領域.pdf ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SO4-cloth-respect",
  "variant_group": "SO4-cloth-respect",
  "level": 1,
  "type": "choice",
  "scene": "轉學生穿著家鄉的傳統服飾參加學校的文化日。",
  "stem": "下面哪一種做法最恰當？",
  "options": [
   "在背後偷偷取笑",
   "叫他以後不要再穿",
   "故意不跟他說話",
   "有禮貌的請他介紹"
  ],
  "answer": 3,
  "option_tags": [
   "mock",
   "forbid",
   "ignore",
   "ok"
  ],
  "option_why": [
   "取笑別人的服飾不禮貌。",
   "每個人都可以展現自己的文化。",
   "不理別人會讓人難過。",
   ""
  ],
  "hints": [
   "第1層：想一想，如果是你穿著家鄉的服飾，你希望別人怎麼做？",
   "第2層：一個一個想：這樣做，對方會開心還是難過？",
   "第3層：可以讓你更認識他的家鄉的，是哪一個？"
  ],
  "explanation": "對於和我們不同的服飾，可以用欣賞、尊重的態度，有禮貌的認識和詢問。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1042-020",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-2 家鄉的多元服飾",
  "node": 1042,
  "source_ref": "翰林 四上 社會 第四單元 家鄉的多元文化 4-2 家鄉的多元服飾（情境原創，非課本題）",
  "curriculum_code": [
   "社會 2c-Ⅱ-1",
   "社會 Aa-Ⅱ-2"
  ],
  "explain_status": "verified",
  "explain_source": "國教院《社會領域》領綱 2c-Ⅱ-1「省思個人的生活習慣與在群體中的角色扮演，尊重人我差異，避免對他人產生偏見。」（PDF 第 11 頁）、Aa-Ⅱ-2「不同群體（可包括年齡、性別、族群、階層、職業、區域或身心特質等）應受到理解、尊重與保護，並避免偏見。」（PDF 第 18 頁），https://www.naer.edu.tw/upload/1/16/doc/819/十二年國民基本教育課程綱要國民中小學暨普通型高級中等校-社會領域.pdf ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SO4-cloth-respect",
  "variant_group": "SO4-cloth-respect",
  "level": 2,
  "type": "multi",
  "scene": "阿哲和同學討論：怎麼對待穿著和我們不同的人？",
  "stem": "下面哪些做法是尊重的表現？（可以選不只一個）",
  "options": [
   "想拍照前先詢問對方",
   "給對方的服飾取難聽的綽號",
   "不隨便拉扯別人的服飾",
   "仔細聽對方介紹服飾的意義"
  ],
  "answer": [
   0,
   2,
   3
  ],
  "option_tags": [
   "ok",
   "mock",
   "ok",
   "ok"
  ],
  "option_why": [
   "",
   "取難聽的綽號是不尊重。",
   "",
   ""
  ],
  "hints": [
   "第1層：尊重就是在意對方的感受。",
   "第2層：想一想：什麼樣的做法，會讓對方覺得不舒服？",
   "第3層：一個一個想：換成是你，你希望別人這樣做嗎？"
  ],
  "explanation": "拍照前先詢問、不隨便拉扯、仔細聽對方介紹，都是尊重；取難聽的綽號會傷害別人。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1042-021",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-2 家鄉的多元服飾",
  "node": 1042,
  "source_ref": "翰林 四上 社會 第四單元 家鄉的多元文化 4-2 家鄉的多元服飾（情境原創，非課本題）",
  "curriculum_code": [
   "社會 2c-Ⅱ-1",
   "社會 Aa-Ⅱ-2"
  ],
  "explain_status": "verified",
  "explain_source": "國教院《社會領域》領綱 2c-Ⅱ-1「省思個人的生活習慣與在群體中的角色扮演，尊重人我差異，避免對他人產生偏見。」（PDF 第 11 頁）、Aa-Ⅱ-2「不同群體（可包括年齡、性別、族群、階層、職業、區域或身心特質等）應受到理解、尊重與保護，並避免偏見。」（PDF 第 18 頁），https://www.naer.edu.tw/upload/1/16/doc/819/十二年國民基本教育課程綱要國民中小學暨普通型高級中等校-社會領域.pdf ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SO4-cloth-respect",
  "variant_group": "SO4-cloth-respect",
  "level": 2,
  "type": "choice",
  "scene": "阿咕說：「我覺得某個族群的服飾很奇怪。」",
  "stem": "哪一句回應最能幫助阿咕避免偏見？",
  "options": [
   "先了解這種服飾的由來",
   "你說得對，不一樣就是奇怪",
   "不要管別人穿什麼",
   "我們把它畫得更醜"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "agree-bias",
   "ignore",
   "mock"
  ],
  "option_why": [
   "",
   "不一樣不等於奇怪，這是偏見。",
   "不理會不能幫助了解。",
   "醜化別人是不尊重。"
  ],
  "hints": [
   "第1層：想一想：聽到別人說你的衣服很奇怪，你會怎麼想？",
   "第2層：哪一句話說完，阿咕的想法可能會改變？",
   "第3層：先刪掉會讓人難過的話。"
  ],
  "explanation": "服飾不同是因為文化、環境不同。先了解再判斷，可以避免對他人產生偏見。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1042-022",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-2 家鄉的多元服飾",
  "node": 1042,
  "source_ref": "翰林 四上 社會 第四單元 家鄉的多元文化 4-2 家鄉的多元服飾（情境原創，非課本題）",
  "curriculum_code": [
   "社會 3b-Ⅱ-3"
  ],
  "explain_status": "verified",
  "explain_source": "（虛構數字，題內資料即可作答）",
  "beyond_curriculum": false,
  "concept": "SO4-cloth-info",
  "variant_group": "SO4-cloth-occasion",
  "level": 3,
  "type": "number",
  "scene": "班上調查「看過哪一種傳統服飾」，每人只選一項：看過藍衫的有 9 人，看過奧黛的有 6 人，看過原住民族傳統服飾的有 12 人。（虛構數字）",
  "stem": "參加調查的一共有幾人？",
  "options": [],
  "answer": 27,
  "option_tags": null,
  "option_why": null,
  "unit_label": "人",
  "wrong_why": {
   "15": "要把三項的人數都加起來。",
   "21": "三項都要加起來，不是只加兩項。"
  },
  "hints": [
   "第1層：每人只選一項。",
   "第2層：把三項的人數加起來。",
   "第3層：每個人都只算一次，要怎麼得到全班人數？"
  ],
  "explanation": "每人只選一項，所以總人數是 9＋6＋12＝27 人。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1042-023",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-2 家鄉的多元服飾",
  "node": 1042,
  "source_ref": "翰林 四上 社會 第四單元 家鄉的多元文化 4-2 家鄉的多元服飾（情境原創，非課本題）",
  "curriculum_code": [
   "社會 1b-Ⅱ-1",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "explain_source": "國教院《社會領域》領綱 Ab-Ⅱ-1「居民的生活方式與空間利用，和其居住地方的自然、人文環境相互影響。」（PDF 第 18 頁），https://www.naer.edu.tw/upload/1/16/doc/819/十二年國民基本教育課程綱要國民中小學暨普通型高級中等校-社會領域.pdf ，2026-11-20；臺北市五常國小 114 學年四年級社會教學計畫（翰林版）第2課家鄉的多元服飾，https://tten.tp.edu.tw/Login/Downment?grade=4&spid=e137d288-3af4-4f85-93f2-457ae757298e&subject=Society ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SO4-cloth-factor",
  "variant_group": "SO4-cloth-season",
  "level": 1,
  "type": "choice",
  "scene": "阿哲來到屏東，夏天的太陽好大，天氣又熱又悶。",
  "stem": "在很熱的夏天，穿哪一種衣服最合適？",
  "options": [
   "厚厚的毛衣",
   "輕薄、透氣的衣服",
   "整套的雨衣",
   "厚厚的棉襖"
  ],
  "answer": 1,
  "option_tags": [
   "season",
   "ok",
   "daily",
   "season"
  ],
  "option_why": [
   "毛衣是天冷時穿的，夏天穿會很熱。",
   "",
   "雨衣不透氣，穿久了會很悶熱。",
   "棉襖是冬天保暖用的。"
  ],
  "hints": [
   "第1層：天氣熱的時候，身體容易流汗。",
   "第2層：想一想：哪一種衣服會讓汗比較快乾？",
   "第3層：一個一個想：穿上它，會變熱還是變涼？"
  ],
  "explanation": "天氣會影響穿著。天氣熱時，穿輕薄、透氣的衣服比較涼快。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": false,
  "reviewer": "",
  "reviewed_at": ""
 },
 {
  "id": "SO4-1042-024",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-2 家鄉的多元服飾",
  "node": 1042,
  "source_ref": "翰林 四上 社會 第四單元 家鄉的多元文化 4-2 家鄉的多元服飾（情境原創，非課本題）",
  "curriculum_code": [
   "社會 1b-Ⅱ-1",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "secondary",
  "explain_source": "臺北市五常國小 114 學年四年級社會教學計畫（翰林版）第2課家鄉的多元服飾，https://tten.tp.edu.tw/Login/Downment?grade=4&spid=e137d288-3af4-4f85-93f2-457ae757298e&subject=Society ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SO4-cloth-occasion",
  "variant_group": "SO4-cloth-season",
  "level": 2,
  "type": "multi",
  "scene": "六堆客家文化園區的林姊姊說：「同一個人，在不同的季節、不同的場合，會穿不一樣的衣服。」",
  "stem": "下面哪些穿法是合適的？（可以選不只一個）",
  "options": [
   "寒流來時，穿厚外套出門",
   "上游泳課時，穿厚厚的棉襖",
   "參加婚禮時，穿整齊正式的衣服",
   "大熱天去海邊，穿毛衣和圍巾"
  ],
  "answer": [
   0,
   2
  ],
  "option_tags": [
   "ok",
   "sport",
   "ok",
   "season"
  ],
  "option_why": [
   "",
   "游泳要穿泳衣，棉襖會吸水變重。",
   "",
   "天氣很熱，穿毛衣和圍巾會太熱。"
  ],
  "hints": [
   "第1層：先想：這是什麼季節，或什麼場合？",
   "第2層：穿著要配合天氣，也要配合要做的事。",
   "第3層：一個一個想：這樣穿，做那件事方不方便？"
  ],
  "explanation": "穿著會配合季節和場合：天冷穿厚外套、參加婚禮穿正式的衣服；游泳穿泳衣、大熱天穿輕薄的衣服。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": false,
  "reviewer": "",
  "reviewed_at": ""
 },
 {
  "id": "SO4-1042-025",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-2 家鄉的多元服飾",
  "node": 1042,
  "source_ref": "翰林 四上 社會 第四單元 家鄉的多元文化 4-2 家鄉的多元服飾（情境原創，非課本題）",
  "curriculum_code": [
   "社會 1b-Ⅱ-1",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "explain_source": "國教院《社會領域》領綱 Ab-Ⅱ-1「居民的生活方式與空間利用，和其居住地方的自然、人文環境相互影響。」（PDF 第 18 頁），https://www.naer.edu.tw/upload/1/16/doc/819/十二年國民基本教育課程綱要國民中小學暨普通型高級中等校-社會領域.pdf ，2026-11-20；臺北市五常國小 114 學年四年級社會教學計畫（翰林版）第2課家鄉的多元服飾，https://tten.tp.edu.tw/Login/Downment?grade=4&spid=e137d288-3af4-4f85-93f2-457ae757298e&subject=Society ，2026-11-20",
  "beyond_curriculum": false,
  "concept": "SO4-cloth-factor",
  "variant_group": "SO4-cloth-season",
  "level": 4,
  "type": "multi",
  "scene": "阿哲比較兩件衣服：甲是厚厚的毛料長外套，乙是薄薄的麻布短上衣。",
  "stem": "下面哪些想法是合理的？（可以選不只一個）",
  "options": [
   "衣服的厚薄和天氣一點關係也沒有",
   "乙比較適合在屏東的夏天穿",
   "甲比較適合在寒冷的地方穿",
   "住在熱的地方的人，一定不能穿外套"
  ],
  "answer": [
   1,
   2
  ],
  "option_tags": [
   "no-link",
   "ok",
   "ok",
   "absolute"
  ],
  "option_why": [
   "天氣冷熱，會影響衣服的厚薄。",
   "",
   "",
   "「一定」說得太絕對，天涼時也會穿外套。"
  ],
  "hints": [
   "第1層：厚的衣服和薄的衣服，各適合什麼天氣？",
   "第2層：想一想：屏東的夏天，是什麼樣的天氣？",
   "第3層：每一句都問自己：真的每一次都這樣嗎？"
  ],
  "explanation": "衣服的厚薄會配合氣候：薄的麻布短上衣適合炎熱的夏天，厚的毛料外套適合寒冷的地方；但「一定不能穿外套」說得太絕對。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": false,
  "reviewer": "",
  "reviewed_at": ""
 },
 {
  "id": "EN4-1040-001",
  "grade": 4,
  "subject": "英語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "Here We Go 3 Unit 4 Do You Want Some Pizza?",
  "lesson": "Unit 4 Do You Want Some Pizza?",
  "node": 1040,
  "source_ref": "翰林 Here We Go 3 Unit 4（食物與飲料單字；情境原創，非課本對話）",
  "curriculum_code": [
   "英語 3-Ⅱ-2",
   "英語 1-Ⅱ-7",
   "英語 Ac-Ⅱ-3"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "EN4-food-word",
  "variant_group": "EN4-food-pick",
  "level": 1,
  "type": "choice",
  "scene": "勝利星村的背包客打開一盒圓圓的、上面有起司和番茄醬的烤餅。",
  "stem": "這種食物的英文是哪一個？",
  "options": [
   "pizza",
   "rice",
   "cake",
   "milk"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "food-other",
   "food-other",
   "drink"
  ],
  "option_why": [
   "",
   "rice 是米飯。",
   "cake 是蛋糕。",
   "milk 是牛奶。"
  ],
  "hints": [
   "第1層：圓圓的烤餅，切成三角形一片一片。",
   "第2層：常常要用烤箱烤。",
   "第3層：先刪掉喝的東西，再想想 rice 和 cake 是什麼。"
  ],
  "explanation": "pizza 是披薩；rice 是米飯，cake 是蛋糕，milk 是牛奶。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "en-US",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "EN4-1040-002",
  "grade": 4,
  "subject": "英語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "Here We Go 3 Unit 4 Do You Want Some Pizza?",
  "lesson": "Unit 4 Do You Want Some Pizza?",
  "node": 1040,
  "source_ref": "翰林 Here We Go 3 Unit 4（食物與飲料單字；情境原創，非課本對話）",
  "curriculum_code": [
   "英語 3-Ⅱ-2",
   "英語 1-Ⅱ-7",
   "英語 Ac-Ⅱ-3"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "EN4-food-word",
  "variant_group": "EN4-food-pick",
  "level": 1,
  "type": "choice",
  "scene": "阿哲的生日到了，桌上有一個插著蠟燭的甜點。",
  "stem": "這個甜點的英文是哪一個？",
  "options": [
   "tea",
   "cake",
   "pizza",
   "rice"
  ],
  "answer": 1,
  "option_tags": [
   "drink",
   "ok",
   "food-other",
   "food-other"
  ],
  "option_why": [
   "tea 是茶。",
   "",
   "pizza 是披薩。",
   "rice 是米飯。"
  ],
  "hints": [
   "第1層：生日時常吃的甜點。",
   "第2層：上面可以插蠟燭。",
   "第3層：先刪掉喝的東西，再想想 pizza 和 rice 是什麼。"
  ],
  "explanation": "cake 是蛋糕。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "en-US",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "EN4-1040-003",
  "grade": 4,
  "subject": "英語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "Here We Go 3 Unit 4 Do You Want Some Pizza?",
  "lesson": "Unit 4 Do You Want Some Pizza?",
  "node": 1040,
  "source_ref": "翰林 Here We Go 3 Unit 4（食物與飲料單字；情境原創，非課本對話）",
  "curriculum_code": [
   "英語 3-Ⅱ-2",
   "英語 1-Ⅱ-7",
   "英語 Ac-Ⅱ-3"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "EN4-food-word",
  "variant_group": "EN4-food-pick",
  "level": 2,
  "type": "choice",
  "scene": "阿咕說：「I want some rice.」",
  "stem": "阿咕想要什麼？",
  "options": [
   "披薩",
   "蛋糕",
   "米飯",
   "冰淇淋"
  ],
  "answer": 2,
  "option_tags": [
   "food-other",
   "food-other",
   "ok",
   "food-other"
  ],
  "option_why": [
   "披薩是 pizza。",
   "蛋糕是 cake。",
   "",
   "冰淇淋是 ice cream。"
  ],
  "hints": [
   "第1層：注意句子最後的那個字。",
   "第2層：把 rice 慢慢念出來，和學過的食物單字比一比。",
   "第3層：先想 pizza、cake、ice cream 各是什麼。"
  ],
  "explanation": "rice 是米飯；I want some rice. 是「我想要一些米飯。」",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "en-US",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "EN4-1040-004",
  "grade": 4,
  "subject": "英語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "Here We Go 3 Unit 4 Do You Want Some Pizza?",
  "lesson": "Unit 4 Do You Want Some Pizza?",
  "node": 1040,
  "source_ref": "翰林 Here We Go 3 Unit 4（食物與飲料單字；情境原創，非課本對話）",
  "curriculum_code": [
   "英語 3-Ⅱ-2",
   "英語 1-Ⅱ-7",
   "英語 Ac-Ⅱ-3"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "EN4-food-word",
  "variant_group": "EN4-food-pick",
  "level": 2,
  "type": "choice",
  "scene": "大熱天，阿哲想吃一種冰冰甜甜、放在甜筒上的點心。",
  "stem": "這種點心的英文是哪一個？",
  "options": [
   "hamburgers",
   "noodles",
   "hot dogs",
   "ice cream"
  ],
  "answer": 3,
  "option_tags": [
   "food-other",
   "food-other",
   "food-other",
   "ok"
  ],
  "option_why": [
   "hamburgers 是漢堡。",
   "noodles 是麵條。",
   "hot dogs 是熱狗。",
   ""
  ],
  "hints": [
   "第1層：冰冰的、放在甜筒上。",
   "第2層：英文是兩個字。",
   "第3層：hot dogs 也是兩個字，它是冰的還是熱的？"
  ],
  "explanation": "ice cream 是冰淇淋。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "en-US",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "EN4-1040-005",
  "grade": 4,
  "subject": "英語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "Here We Go 3 Unit 4 Do You Want Some Pizza?",
  "lesson": "Unit 4 Do You Want Some Pizza?",
  "node": 1040,
  "source_ref": "翰林 Here We Go 3 Unit 4（食物與飲料單字；情境原創，非課本對話）",
  "curriculum_code": [
   "英語 3-Ⅱ-2",
   "英語 1-Ⅱ-7",
   "英語 Ac-Ⅱ-3"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "EN4-drink-word",
  "variant_group": "EN4-drink-pick",
  "level": 1,
  "type": "choice",
  "scene": "阿咕早餐喝了一杯白色的、從乳牛來的飲料。",
  "stem": "這種飲料的英文是哪一個？",
  "options": [
   "milk",
   "water",
   "tea",
   "juice"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "drink-other",
   "drink-other",
   "drink-other"
  ],
  "option_why": [
   "",
   "water 是水。",
   "tea 是茶。",
   "juice 是果汁。"
  ],
  "hints": [
   "第1層：白色的飲料。",
   "第2層：從乳牛來的。",
   "第3層：water、tea、juice 各是什麼顏色？"
  ],
  "explanation": "milk 是牛奶；water 是水，tea 是茶，juice 是果汁。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "en-US",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "EN4-1040-006",
  "grade": 4,
  "subject": "英語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "Here We Go 3 Unit 4 Do You Want Some Pizza?",
  "lesson": "Unit 4 Do You Want Some Pizza?",
  "node": 1040,
  "source_ref": "翰林 Here We Go 3 Unit 4（食物與飲料單字；情境原創，非課本對話）",
  "curriculum_code": [
   "英語 3-Ⅱ-2",
   "英語 1-Ⅱ-7",
   "英語 Ac-Ⅱ-3"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "EN4-drink-word",
  "variant_group": "EN4-drink-pick",
  "level": 2,
  "type": "choice",
  "scene": "阿哲把柳橙壓一壓，倒出一杯飲料。",
  "stem": "這杯飲料的英文是哪一個？",
  "options": [
   "tea",
   "juice",
   "milk",
   "water"
  ],
  "answer": 1,
  "option_tags": [
   "drink-other",
   "ok",
   "drink-other",
   "drink-other"
  ],
  "option_why": [
   "tea 是茶。",
   "",
   "milk 是牛奶。",
   "water 是水。"
  ],
  "hints": [
   "第1層：是用水果做的飲料。",
   "第2層：柳橙壓出來的。",
   "第3層：先想 milk、water、tea 各是什麼。"
  ],
  "explanation": "juice 是果汁。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "en-US",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "EN4-1040-007",
  "grade": 4,
  "subject": "英語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "Here We Go 3 Unit 4 Do You Want Some Pizza?",
  "lesson": "Unit 4 Do You Want Some Pizza?",
  "node": 1040,
  "source_ref": "翰林 Here We Go 3 Unit 4（食物與飲料單字；情境原創，非課本對話）",
  "curriculum_code": [
   "英語 3-Ⅱ-2",
   "英語 1-Ⅱ-7",
   "英語 Ac-Ⅱ-3"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "EN4-drink-word",
  "variant_group": "EN4-drink-pick",
  "level": 2,
  "type": "choice",
  "scene": "東港的太陽好大，阿咕說：「I want some water.」",
  "stem": "阿咕想要什麼？",
  "options": [
   "茶",
   "果汁",
   "水",
   "牛奶"
  ],
  "answer": 2,
  "option_tags": [
   "drink-other",
   "drink-other",
   "ok",
   "drink-other"
  ],
  "option_why": [
   "茶是 tea。",
   "果汁是 juice。",
   "",
   "牛奶是 milk。"
  ],
  "hints": [
   "第1層：注意句子最後的那個字。",
   "第2層：把 water 慢慢念出來，和學過的飲料單字比一比。",
   "第3層：先想 tea、juice、milk 各是什麼。"
  ],
  "explanation": "water 是水；I want some water. 是「我想要一些水。」",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "en-US",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "EN4-1040-008",
  "grade": 4,
  "subject": "英語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "Here We Go 3 Unit 4 Do You Want Some Pizza?",
  "lesson": "Unit 4 Do You Want Some Pizza?",
  "node": 1040,
  "source_ref": "翰林 Here We Go 3 Unit 4（食物與飲料單字；情境原創，非課本對話）",
  "curriculum_code": [
   "英語 3-Ⅱ-2",
   "英語 1-Ⅱ-7",
   "英語 Ac-Ⅱ-3"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "EN4-drink-word",
  "variant_group": "EN4-drink-pick",
  "level": 3,
  "type": "multi",
  "scene": "阿哲要把單字卡分成「喝的」和「吃的」兩堆。",
  "stem": "哪些是「喝的」？（可以選不只一個）",
  "options": [
   "cake",
   "tea",
   "rice",
   "milk"
  ],
  "answer": [
   1,
   3
  ],
  "option_tags": [
   "food",
   "ok",
   "food",
   "ok"
  ],
  "option_why": [
   "cake 是蛋糕，是吃的。",
   "",
   "rice 是米飯，是吃的。",
   ""
  ],
  "hints": [
   "第1層：想一想每個字的中文意思。",
   "第2層：先說出每個字的中文。",
   "第3層：一個一個想：它要用杯子裝嗎？"
  ],
  "explanation": "tea（茶）、milk（牛奶）是喝的；cake（蛋糕）、rice（米飯）是吃的。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "en-US",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "EN4-1040-009",
  "grade": 4,
  "subject": "英語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "Here We Go 3 Unit 4 Do You Want Some Pizza?",
  "lesson": "Unit 4 Do You Want Some Pizza?",
  "node": 1040,
  "source_ref": "翰林 Here We Go 3 Unit 4（句型 Do you want some ___? Yes, I do. / No, I don't. I want some ___.；情境原創，非課本對話）",
  "curriculum_code": [
   "英語 3-Ⅱ-3",
   "英語 1-Ⅱ-10",
   "英語 B-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "EN4-want-some",
  "variant_group": "EN4-want-ask",
  "level": 2,
  "type": "choice",
  "scene": "勝利星村的背包客想問阿哲要不要吃一些披薩。",
  "stem": "背包客應該怎麼說？",
  "options": [
   "Do you like the pizza?",
   "What is this?",
   "Are you pizza?",
   "Do you want some pizza?"
  ],
  "answer": 3,
  "option_tags": [
   "like-not-want",
   "wrong-q",
   "wrong-q",
   "ok"
  ],
  "option_why": [
   "這句是問「你喜歡這個披薩嗎？」",
   "這句是問「這是什麼？」",
   "這句意思不通。",
   ""
  ],
  "hints": [
   "第1層：要問的是「想不想要」。",
   "第2層：「想要」的英文是 want。",
   "第3層：先刪掉問「這是什麼」的句子。"
  ],
  "explanation": "Do you want some pizza? 是「你想要一些披薩嗎？」；Do you like the pizza? 是問喜不喜歡。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "en-US",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "EN4-1040-010",
  "grade": 4,
  "subject": "英語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "Here We Go 3 Unit 4 Do You Want Some Pizza?",
  "lesson": "Unit 4 Do You Want Some Pizza?",
  "node": 1040,
  "source_ref": "翰林 Here We Go 3 Unit 4（句型 Do you want some ___? Yes, I do. / No, I don't. I want some ___.；情境原創，非課本對話）",
  "curriculum_code": [
   "英語 3-Ⅱ-3",
   "英語 1-Ⅱ-10",
   "英語 B-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "EN4-want-some",
  "variant_group": "EN4-want-ask",
  "level": 2,
  "type": "choice",
  "scene": "阿哲拿著一杯茶問阿咕：「Do you want some tea?」",
  "stem": "這句話是什麼意思？",
  "options": [
   "你想要一些茶嗎？",
   "這是茶嗎？",
   "你有茶嗎？",
   "你喜歡茶嗎？"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "wrong-q",
   "have-not-want",
   "like-not-want"
  ],
  "option_why": [
   "",
   "這是什麼要用 What is this?",
   "有沒有要用 have。",
   "喜歡要用 like。"
  ],
  "hints": [
   "第1層：注意 want 這個字。",
   "第2層：這句話裡沒有 like，也沒有 have。",
   "第3層：先刪掉問「這是什麼」的選項。"
  ],
  "explanation": "Do you want some tea? 是「你想要一些茶嗎？」",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "en-US",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "EN4-1040-011",
  "grade": 4,
  "subject": "英語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "Here We Go 3 Unit 4 Do You Want Some Pizza?",
  "lesson": "Unit 4 Do You Want Some Pizza?",
  "node": 1040,
  "source_ref": "翰林 Here We Go 3 Unit 4（句型 Do you want some ___? Yes, I do. / No, I don't. I want some ___.；情境原創，非課本對話）",
  "curriculum_code": [
   "英語 3-Ⅱ-3",
   "英語 1-Ⅱ-10",
   "英語 B-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "EN4-want-some",
  "variant_group": "EN4-want-ask",
  "level": 3,
  "type": "choice",
  "scene": "阿咕要問兩位朋友：「你們想要一些米飯嗎？」",
  "stem": "空格裡應該填哪一個字？ Do you want ___ rice?",
  "options": [
   "two",
   "some",
   "a",
   "an"
  ],
  "answer": 1,
  "option_tags": [
   "number",
   "ok",
   "article",
   "article"
  ],
  "option_why": [
   "two 是「兩個」，不能說 two rice。",
   "",
   "米飯不能一個一個數，不用 a。",
   "an 也是「一個」，不用在 rice 前面。"
  ],
  "hints": [
   "第1層：米飯不能一個一個數。",
   "第2層：本課句型是「想要一些……」。",
   "第3層：先刪掉表示「一個」的字。"
  ],
  "explanation": "Do you want some rice? 用 some 表示「一些」。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "en-US",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "EN4-1040-012",
  "grade": 4,
  "subject": "英語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "Here We Go 3 Unit 4 Do You Want Some Pizza?",
  "lesson": "Unit 4 Do You Want Some Pizza?",
  "node": 1040,
  "source_ref": "翰林 Here We Go 3 Unit 4（句型 Do you want some ___? Yes, I do. / No, I don't. I want some ___.；情境原創，非課本對話）",
  "curriculum_code": [
   "英語 3-Ⅱ-3",
   "英語 1-Ⅱ-10",
   "英語 B-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "EN4-want-some",
  "variant_group": "EN4-want-order",
  "level": 3,
  "type": "order",
  "scene": "阿哲把單字卡弄亂了。",
  "stem": "把單字卡排成正確的問句：「你想要一些果汁嗎？」",
  "options": [
   "want",
   "Do",
   "juice?",
   "you",
   "some"
  ],
  "answer": [
   1,
   3,
   0,
   4,
   2
  ],
  "option_tags": null,
  "option_why": null,
  "hints": [
   "第1層：問句的第一個字要大寫。",
   "第2層：中文說「你想要」，英文的 you 和 want，誰在前面？",
   "第3層：最後一張卡上有問號，要放在哪裡？"
  ],
  "explanation": "正確的句子是 Do you want some juice?",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "en-US",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "EN4-1040-013",
  "grade": 4,
  "subject": "英語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "Here We Go 3 Unit 4 Do You Want Some Pizza?",
  "lesson": "Unit 4 Do You Want Some Pizza?",
  "node": 1040,
  "source_ref": "翰林 Here We Go 3 Unit 4（句型 Do you want some ___? Yes, I do. / No, I don't. I want some ___.；情境原創，非課本對話）",
  "curriculum_code": [
   "英語 3-Ⅱ-3",
   "英語 1-Ⅱ-10",
   "英語 B-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "EN4-want-answer",
  "variant_group": "EN4-want-reply",
  "level": 1,
  "type": "choice",
  "scene": "阿咕問：「Do you want some cake?」阿哲很想吃。",
  "stem": "阿哲應該怎麼回答？",
  "options": [
   "Yes, I am.",
   "It's a cake.",
   "Yes, I do.",
   "No, I don't."
  ],
  "answer": 2,
  "option_tags": [
   "wrong-verb",
   "wrong-q",
   "ok",
   "opposite"
  ],
  "option_why": [
   "Do 開頭的問句不用 am 回答。",
   "這句是在說「這是一個蛋糕」。",
   "",
   "這是「不要」。"
  ],
  "hints": [
   "第1層：阿哲想吃，要說「要」。",
   "第2層：問句用 Do 開頭，回答也要用 do。",
   "第3層：先刪掉表示「不要」的回答。"
  ],
  "explanation": "Do you want some cake? 想要就回答 Yes, I do.，不要就回答 No, I don't.",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "en-US",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "EN4-1040-014",
  "grade": 4,
  "subject": "英語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "Here We Go 3 Unit 4 Do You Want Some Pizza?",
  "lesson": "Unit 4 Do You Want Some Pizza?",
  "node": 1040,
  "source_ref": "翰林 Here We Go 3 Unit 4（句型 Do you want some ___? Yes, I do. / No, I don't. I want some ___.；情境原創，非課本對話）",
  "curriculum_code": [
   "英語 3-Ⅱ-3",
   "英語 1-Ⅱ-10",
   "英語 B-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "EN4-want-answer",
  "variant_group": "EN4-want-reply",
  "level": 2,
  "type": "choice",
  "scene": "阿哲問：「Do you want some milk?」阿咕不想喝牛奶，想喝果汁。",
  "stem": "阿咕應該怎麼回答？",
  "options": [
   "No, I don't. I want some milk.",
   "Yes, I am. I want some juice.",
   "Yes, I do. I want some milk.",
   "No, I don't. I want some juice."
  ],
  "answer": 3,
  "option_tags": [
   "self-contradict",
   "wrong-verb",
   "opposite",
   "ok"
  ],
  "option_why": [
   "說不要牛奶，又說想要牛奶，前後矛盾。",
   "Do 開頭的問句不用 am 回答。",
   "阿咕不想喝牛奶。",
   ""
  ],
  "hints": [
   "第1層：先回答要不要牛奶。",
   "第2層：再說自己想要什麼。",
   "第3層：先刪掉前後意思打架的回答。"
  ],
  "explanation": "不要就回答 No, I don't.，再用 I want some ___. 說出想要的東西。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "en-US",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "EN4-1040-015",
  "grade": 4,
  "subject": "英語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "Here We Go 3 Unit 4 Do You Want Some Pizza?",
  "lesson": "Unit 4 Do You Want Some Pizza?",
  "node": 1040,
  "source_ref": "翰林 Here We Go 3 Unit 4（句型 Do you want some ___? Yes, I do. / No, I don't. I want some ___.；情境原創，非課本對話）",
  "curriculum_code": [
   "英語 3-Ⅱ-3",
   "英語 1-Ⅱ-10",
   "英語 B-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "EN4-want-answer",
  "variant_group": "EN4-want-reply",
  "level": 3,
  "type": "choice",
  "scene": "阿咕問阿哲和另一位同學：「Do you want some ice cream?」兩個人都想吃。",
  "stem": "他們應該怎麼回答？",
  "options": [
   "Yes, we do.",
   "Yes, I am.",
   "No, we don't.",
   "Yes, they do."
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "wrong-verb",
   "opposite",
   "wrong-person"
  ],
  "option_why": [
   "",
   "要回答「我們」，而且不用 am。",
   "兩個人都想吃，不是不要。",
   "they 是「他們」，自己回答要說 we。"
  ],
  "hints": [
   "第1層：回答的是兩個人。",
   "第2層：自己和同伴一起回答時，要說「我」、「我們」還是「他們」？",
   "第3層：先刪掉表示「不要」的回答。"
  ],
  "explanation": "兩個人一起回答「要」，說 Yes, we do.",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "en-US",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "EN4-1040-016",
  "grade": 4,
  "subject": "英語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "Here We Go 3 Unit 4 Do You Want Some Pizza?",
  "lesson": "Unit 4 Do You Want Some Pizza?",
  "node": 1040,
  "source_ref": "翰林 Here We Go 3 Unit 4（句型 Do you want some ___? Yes, I do. / No, I don't. I want some ___.；情境原創，非課本對話）",
  "curriculum_code": [
   "英語 3-Ⅱ-3",
   "英語 1-Ⅱ-10",
   "英語 B-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "EN4-want-answer",
  "variant_group": "EN4-want-reply",
  "level": 3,
  "type": "choice",
  "scene": "阿哲說：「We want some pizza.」",
  "stem": "這句話是什麼意思？",
  "options": [
   "他們想要一些披薩。",
   "我們想要一些披薩。",
   "我們喜歡披薩。",
   "我想要一些披薩。"
  ],
  "answer": 1,
  "option_tags": [
   "wrong-person",
   "ok",
   "like-not-want",
   "wrong-person"
  ],
  "option_why": [
   "「他們」是 they，不是 we。",
   "",
   "喜歡要用 like。",
   "「我」是 I，不是 we。"
  ],
  "hints": [
   "第1層：注意第一個字 We。",
   "第2層：這句話裡用的是 want，不是 like。",
   "第3層：I、we、they 各是誰？想清楚再選。"
  ],
  "explanation": "We want some pizza. 是「我們想要一些披薩。」",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "en-US",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "EN4-1040-017",
  "grade": 4,
  "subject": "英語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "Here We Go 3 Unit 4 Do You Want Some Pizza?",
  "lesson": "Unit 4 Do You Want Some Pizza?",
  "node": 1040,
  "source_ref": "翰林 Here We Go 3 Unit 4（句型 Do you want some ___? Yes, I do. / No, I don't. I want some ___.；情境原創，非課本對話）",
  "curriculum_code": [
   "英語 3-Ⅱ-3",
   "英語 1-Ⅱ-10",
   "英語 B-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "EN4-want-answer",
  "variant_group": "EN4-want-order",
  "level": 4,
  "type": "order",
  "scene": "阿咕要把一段對話排好順序。",
  "stem": "把下面三句排成合理的對話。",
  "options": [
   "No, I don't. I want some tea.",
   "Do you want some juice?",
   "OK. Here you are."
  ],
  "answer": [
   1,
   0,
   2
  ],
  "option_tags": null,
  "option_why": null,
  "hints": [
   "第1層：對話要先有問句。",
   "第2層：哪一句是回答別人的問題？",
   "第3層：Here you are. 是在做什麼的時候說？"
  ],
  "explanation": "先問 Do you want some juice?，回答 No, I don't. I want some tea.，最後說 OK. Here you are.",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 50,
  "tts_lang": "en-US",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "EN4-1040-018",
  "grade": 4,
  "subject": "英語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "Here We Go 3 Unit 4 Do You Want Some Pizza?",
  "lesson": "Unit 4 Do You Want Some Pizza?",
  "node": 1040,
  "source_ref": "翰林 Here We Go 3 Unit 4（日常用語 Which one? This / That one. Me, too.；情境原創，非課本對話）",
  "curriculum_code": [
   "英語 3-Ⅱ-3",
   "英語 Ac-Ⅱ-2",
   "英語 B-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "EN4-which-one",
  "variant_group": "EN4-which",
  "level": 2,
  "type": "choice",
  "scene": "桌上有兩塊蛋糕，阿哲問阿咕要哪一塊。",
  "stem": "阿哲應該問什麼？",
  "options": [
   "What's your name?",
   "Me, too.",
   "Which one?",
   "How are you?"
  ],
  "answer": 2,
  "option_tags": [
   "name",
   "agree",
   "ok",
   "greeting"
  ],
  "option_why": [
   "這是問「你叫什麼名字？」",
   "這是「我也是」。",
   "",
   "這是問「你好嗎？」"
  ],
  "hints": [
   "第1層：要問的是「選哪一個」。",
   "第2層：「哪一個」的英文以 Wh 開頭。",
   "第3層：先刪掉問名字和問好的句子。"
  ],
  "explanation": "Which one? 是「哪一個？」",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "en-US",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "EN4-1040-019",
  "grade": 4,
  "subject": "英語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "Here We Go 3 Unit 4 Do You Want Some Pizza?",
  "lesson": "Unit 4 Do You Want Some Pizza?",
  "node": 1040,
  "source_ref": "翰林 Here We Go 3 Unit 4（日常用語 Which one? This / That one. Me, too.；情境原創，非課本對話）",
  "curriculum_code": [
   "英語 3-Ⅱ-3",
   "英語 Ac-Ⅱ-2",
   "英語 B-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "EN4-which-one",
  "variant_group": "EN4-which",
  "level": 2,
  "type": "choice",
  "scene": "阿咕問：「Which one?」阿哲指著離自己很近的那一塊蛋糕。",
  "stem": "阿哲應該怎麼回答？",
  "options": [
   "That one.",
   "Me, too.",
   "No, I don't.",
   "This one."
  ],
  "answer": 3,
  "option_tags": [
   "far",
   "agree",
   "wrong-reply",
   "ok"
  ],
  "option_why": [
   "that 用在離自己比較遠的東西。",
   "Me, too. 是「我也是」。",
   "這是回答 Do you ___? 的句子。",
   ""
  ],
  "hints": [
   "第1層：蛋糕離阿哲很近。",
   "第2層：this 和 that，哪一個是指近的？",
   "第3層：先刪掉不是回答「哪一個」的句子。"
  ],
  "explanation": "指近的東西說 This one.，指遠的東西說 That one.",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "en-US",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "EN4-1040-020",
  "grade": 4,
  "subject": "英語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "Here We Go 3 Unit 4 Do You Want Some Pizza?",
  "lesson": "Unit 4 Do You Want Some Pizza?",
  "node": 1040,
  "source_ref": "翰林 Here We Go 3 Unit 4（日常用語 Which one? This / That one. Me, too.；情境原創，非課本對話）",
  "curriculum_code": [
   "英語 3-Ⅱ-3",
   "英語 Ac-Ⅱ-2",
   "英語 B-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "EN4-which-one",
  "variant_group": "EN4-which",
  "level": 3,
  "type": "choice",
  "scene": "阿哲說：「I want some pizza.」阿咕也想吃披薩。",
  "stem": "阿咕可以怎麼回應？",
  "options": [
   "Me, too.",
   "Which one?",
   "No, I don't.",
   "That one."
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "wrong-reply",
   "opposite",
   "wrong-reply"
  ],
  "option_why": [
   "",
   "這是問「哪一個？」",
   "阿咕也想吃，不是不要。",
   "這是回答「哪一個」的句子。"
  ],
  "hints": [
   "第1層：阿咕的想法和阿哲一樣。",
   "第2層：哪一句的意思是「和你一樣」？",
   "第3層：先刪掉問問題的句子。"
  ],
  "explanation": "Me, too. 是「我也是」，表示和對方一樣。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "en-US",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "EN4-1040-021",
  "grade": 4,
  "subject": "英語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "Here We Go 3 Unit 4 Do You Want Some Pizza?",
  "lesson": "Unit 4 Do You Want Some Pizza?",
  "node": 1040,
  "source_ref": "翰林 Here We Go 3 Unit 4（Phonics z-, s-；情境原創，非課本對話）",
  "curriculum_code": [
   "英語 5-Ⅱ-4",
   "英語 Ab-Ⅱ-4"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "EN4-phonics-zs",
  "variant_group": "EN4-phonics-spell",
  "level": 3,
  "type": "multi",
  "scene": "阿咕在念單字，要找開頭是 z 的音的字。",
  "stem": "哪些字的開頭是 z 的音？（可以選不只一個）",
  "options": [
   "sun",
   "zoo",
   "zebra",
   "six"
  ],
  "answer": [
   1,
   2
  ],
  "option_tags": [
   "s-sound",
   "ok",
   "ok",
   "s-sound"
  ],
  "option_why": [
   "sun 的開頭是 s 的音。",
   "",
   "",
   "six 的開頭是 s 的音。"
  ],
  "hints": [
   "第1層：z 和 s 的音很像。",
   "第2層：念 z 的時候喉嚨會震動。",
   "第3層：念的時候摸摸喉嚨，有震動的就是 z 的音。"
  ],
  "explanation": "zoo、zebra 的開頭是 z 的音；sun、six 的開頭是 s 的音。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "en-US",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "EN4-1040-022",
  "grade": 4,
  "subject": "英語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "Here We Go 3 Unit 4 Do You Want Some Pizza?",
  "lesson": "Unit 4 Do You Want Some Pizza?",
  "node": 1040,
  "source_ref": "翰林 Here We Go 3 Unit 4（食物與飲料單字；情境原創，非課本對話）",
  "curriculum_code": [
   "英語 3-Ⅱ-2",
   "英語 Ab-Ⅱ-4"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "EN4-spelling",
  "variant_group": "EN4-phonics-spell",
  "level": 3,
  "type": "choice",
  "scene": "阿哲想寫「蛋糕」的英文，可是少了一個字母：c _ k e",
  "stem": "空格裡應該填哪一個字母？",
  "options": [
   "o",
   "a",
   "e",
   "i"
  ],
  "answer": 1,
  "option_tags": [
   "vowel-other",
   "ok",
   "vowel-other",
   "vowel-other"
  ],
  "option_why": [
   "c-o-k-e 不是蛋糕。",
   "",
   "c-e-k-e 不是蛋糕。",
   "c-i-k-e 不是蛋糕。"
  ],
  "hints": [
   "第1層：蛋糕的英文有 4 個字母。",
   "第2層：空格是一個母音字母。",
   "第3層：念念看 cake，中間是什麼音？"
  ],
  "explanation": "蛋糕的英文是 c-a-k-e，cake。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "en-US",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 }
];
