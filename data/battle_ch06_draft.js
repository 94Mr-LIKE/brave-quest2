/*
 * 勇者大冒險II — 第 6 章（台東縣）戰鬥草稿資料：怪物 9 隻、野怪配置 6 張圖、題目 88 題
 * 由 tools/build_chapter_battle.js 產生。來源：tools/chapters/ch06_battle.js、地圖白模與審查後題庫。
 * 請勿手動修改。怪物的圖暫借現有資產（draft_art）。
 */
window.MONSTERS_C06_DRAFT = {
 "c06_ricewave": {
  "kind": "wild",
  "boss": false,
  "subject": null,
  "name": "沙沙稻浪",
  "sprite": "mon_c06_ricewave",
  "cat": "在地自然系",
  "elem": "木",
  "tpl": "均衡",
  "level": 17,
  "hp": 48,
  "atk": 18,
  "pdef": 20,
  "mdef": 20,
  "agi": 28,
  "exp": 12,
  "gold": 7,
  "six": {
   "STR": 18,
   "VIT": 40,
   "AGI": 28,
   "INT": 18,
   "SPI": 40,
   "LUK": 20
  },
  "stars": [
   1,
   2
  ],
  "skill": {
   "name": "稻浪翻翻",
   "rate": 0.2,
   "act": "整片稻穗一起往前倒，像綠色的浪撲過來",
   "kind": "phys",
   "hit": 0.1
  },
  "drops": [
   {
    "item": "c06_potion",
    "rate": 0.03
   }
  ],
  "desc": "一小片會自己搖來搖去的稻穗",
  "wake": "沙沙稻浪的稻穗站直，安靜地回到田裡。",
  "draft_art": true,
  "draft_art_from": "mon_c06_ricewave",
  "q_nodes": [
   "國語-1032",
   "自然-1031",
   "社會-1041",
   "英語-1030"
  ]
 },
 "c06_windsock": {
  "kind": "wild",
  "boss": false,
  "subject": null,
  "name": "鼓鼓風向袋",
  "sprite": "mon_c06_windsock",
  "cat": "在地自然系",
  "elem": "風",
  "tpl": "快腳",
  "level": 18,
  "hp": 40,
  "atk": 19,
  "pdef": 16,
  "mdef": 16,
  "agi": 39,
  "exp": 13,
  "gold": 7,
  "six": {
   "STR": 19,
   "VIT": 32,
   "AGI": 39,
   "INT": 19,
   "SPI": 32,
   "LUK": 21
  },
  "stars": [
   1,
   2
  ],
  "skill": {
   "name": "海風灌灌",
   "rate": 0.2,
   "act": "整個袋子被風灌滿，呼一聲把風吐出來",
   "kind": "magic",
   "hit": 0.3
  },
  "drops": [
   {
    "item": "c06_potion",
    "rate": 0.03
   }
  ],
  "desc": "被海風吹得鼓鼓的風向袋",
  "wake": "風停了，鼓鼓風向袋垂下來，掛回桿子上。",
  "draft_art": true,
  "draft_art_from": "mon_c06_windsock",
  "q_nodes": [
   "國語-1032",
   "自然-1031",
   "社會-1041",
   "英語-1030"
  ]
 },
 "c06_heatwave": {
  "kind": "wild",
  "boss": false,
  "subject": null,
  "name": "熱烘烘焚風團",
  "sprite": "mon_c06_heatwave",
  "cat": "在地自然系",
  "elem": "火",
  "tpl": "飄浮",
  "level": 19,
  "hp": 44,
  "atk": 18,
  "pdef": 13,
  "mdef": 32,
  "agi": 33,
  "exp": 14,
  "gold": 7,
  "six": {
   "STR": 18,
   "VIT": 26,
   "AGI": 33,
   "INT": 18,
   "SPI": 64,
   "LUK": 22
  },
  "stars": [
   1,
   3
  ],
  "skill": {
   "name": "乾熱風",
   "rate": 0.2,
   "act": "頭上的小太陽一亮，吹出一陣又乾又熱的風",
   "kind": "magic",
   "hit": 0.3
  },
  "drops": [
   {
    "item": "c06_potion",
    "rate": 0.03
   }
  ],
  "desc": "頭上頂著小太陽的一團熱風",
  "wake": "熱烘烘焚風團涼下來，散成一陣微風。",
  "draft_art": true,
  "draft_art_from": "mon_c06_heatwave",
  "q_nodes": [
   "國語-1032",
   "自然-1031",
   "社會-1041",
   "英語-1030"
  ]
 },
 "c06_reefrock": {
  "kind": "wild",
  "boss": false,
  "subject": null,
  "name": "滾滾礁岩",
  "sprite": "mon_c06_reefrock",
  "cat": "在地自然系",
  "elem": "土",
  "tpl": "大塊頭",
  "level": 20,
  "hp": 78,
  "atk": 24,
  "pdef": 23,
  "mdef": 18,
  "agi": 22,
  "exp": 14,
  "gold": 8,
  "six": {
   "STR": 24,
   "VIT": 46,
   "AGI": 22,
   "INT": 24,
   "SPI": 36,
   "LUK": 23
  },
  "stars": [
   1,
   3
  ],
  "skill": {
   "name": "滾滾撞",
   "rate": 0.2,
   "act": "縮成一團滾過來，頂上的海草甩一圈",
   "kind": "phys",
   "hit": 0.1
  },
  "drops": [
   {
    "item": "c06_float",
    "rate": 1,
    "quest": "Q4_C06_S6",
    "need": 3
   },
   {
    "item": "c06_potion",
    "rate": 0.03
   }
  ],
  "desc": "頂著海草的圓圓礁岩",
  "wake": "滾滾礁岩停下來，變回岸邊一顆普通的石頭。",
  "draft_art": true,
  "draft_art_from": "mon_c06_reefrock",
  "q_nodes": [
   "國語-1032",
   "自然-1031",
   "社會-1041",
   "英語-1030"
  ]
 },
 "c06_moonlamp": {
  "kind": "wild",
  "boss": false,
  "subject": null,
  "name": "發條月亮燈",
  "sprite": "mon_c06_moonlamp",
  "cat": "發條機關",
  "elem": "光",
  "tpl": "硬殼",
  "level": 21,
  "hp": 67,
  "atk": 19,
  "pdef": 38,
  "mdef": 14,
  "agi": 25,
  "exp": 15,
  "gold": 8,
  "six": {
   "STR": 19,
   "VIT": 76,
   "AGI": 25,
   "INT": 19,
   "SPI": 28,
   "LUK": 24
  },
  "stars": [
   1,
   3
  ],
  "skill": {
   "name": "滿月閃光",
   "rate": 0.2,
   "act": "月亮燈轉到滿月，一下子亮得讓人睜不開眼",
   "kind": "magic",
   "hit": 0.3
  },
  "drops": [
   {
    "item": "c06_potion",
    "rate": 0.05
   }
  ],
  "desc": "會變換月亮形狀的發條燈",
  "wake": "發條月亮燈的發條鬆了，燈泡熄掉，掉出一顆小齒輪。",
  "draft_art": true,
  "draft_art_from": "mon_c06_moonlamp",
  "q_nodes": [
   "國語-1032",
   "自然-1031",
   "社會-1041",
   "英語-1030"
  ]
 },
 "c06_e_newmoon": {
  "name": "發條新月罩遮遮號（精英）",
  "short_name": "遮遮號",
  "sprite": "mon_c06_newmoon",
  "kind": "elite",
  "boss": false,
  "subject": null,
  "cat": "發條機關",
  "elem": "闇",
  "tpl": "發條機關",
  "escort": "c06_moonlamp",
  "level": 22,
  "hp": 201,
  "atk": 30,
  "pdef": 33,
  "mdef": 25,
  "agi": 30,
  "exp": 66,
  "gold": 33,
  "six": {
   "STR": 30,
   "VIT": 66,
   "AGI": 30,
   "INT": 30,
   "SPI": 50,
   "LUK": 25
  },
  "stars": [
   2,
   2
  ],
  "skill": {
   "name": "新月罩頂",
   "rate": 0.3,
   "act": "大黑蓋子罩下來，四周一下子全暗",
   "kind": "magic",
   "hit": 0.4
  },
  "drops": [
   {
    "item": "c06_potion",
    "rate": 0.5
   },
   {
    "item": "c06_candy",
    "rate": 0.2
   }
  ],
  "desc": "蓋住月亮燈的發條大黑蓋",
  "wake": "遮遮號的蓋子掀開，月亮燈重新亮起來。",
  "draft_art": true,
  "draft_art_from": "mon_c06_newmoon",
  "q_nodes": [
   "國語-1032",
   "自然-1031",
   "社會-1041",
   "英語-1030"
  ]
 },
 "c06_m_moonclock": {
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
  "name": "發條月相鐘圓缺號（迷宮小頭目）",
  "short_name": "圓缺號",
  "sprite": "boss_c06_moonclock",
  "kind": "mboss",
  "cat": "發條機關",
  "elem": "金",
  "phase_q": 3,
  "dialog_before": "D_C06_MINIBOSS_A",
  "dialog_after": "D_C06_KD_CLOCKFACE",
  "level": 22,
  "hp": 397,
  "atk": 30,
  "pdef": 25,
  "mdef": 25,
  "agi": 35,
  "exp": 166,
  "gold": 84,
  "six": {
   "STR": 30,
   "VIT": 50,
   "AGI": 35,
   "INT": 30,
   "SPI": 50,
   "LUK": 25
  },
  "stars": [
   2,
   3
  ],
  "skill": {
   "name": "月相亂轉",
   "rate": 0.35,
   "act": "鐘面上的月相一直亂轉，轉得人頭昏",
   "kind": "phys",
   "hit": 0.3
  },
  "desc": "鐘面上畫著月相的發條大鐘",
  "wake": "圓缺號的發條轉完，指針停在正確的月相。",
  "draft_art": true,
  "draft_art_from": "boss_c06_moonclock",
  "q_nodes": [
   "國語-1032",
   "自然-1031",
   "社會-1041",
   "英語-1030"
  ]
 },
 "b06_surfer": {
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
  "name": "衝浪手（怪盜變裝）",
  "short_name": "衝浪手",
  "sprite": "boss_b06_surfer",
  "kind": "tboss1",
  "cat": "怪盜",
  "elem": "水",
  "phase_q": 2,
  "next_stage": "b06_cici",
  "heal_before": true,
  "dialog_before": "D_C06_BOSS_1A",
  "dialog_after": "D_C06_BOSS_1B",
  "dialog_retry": "D_C06_BOSS_1_RETRY",
  "level": 22,
  "hp": 318,
  "atk": 28,
  "pdef": 25,
  "mdef": 25,
  "agi": 35,
  "exp": 166,
  "gold": 84,
  "six": {
   "STR": 28,
   "VIT": 50,
   "AGI": 35,
   "INT": 28,
   "SPI": 50,
   "LUK": 25
  },
  "stars": [
   2,
   3
  ],
  "skill": {
   "name": "甩板濺水花",
   "rate": 0.35,
   "act": "衝浪板一甩，濺起一大片水花",
   "kind": "phys",
   "hit": 0.3
  },
  "desc": "抱著長板子、愛看浪的衝浪手",
  "wake": "衝浪手被識破了！原來是怪盜變裝的！",
  "draft_art": true,
  "draft_art_from": "boss_b06_surfer",
  "q_nodes": [
   "國語-1032",
   "自然-1031",
   "社會-1041",
   "英語-1030"
  ]
 },
 "b06_cici": {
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
  "name": "發條旗魚刺刺號",
  "short_name": "刺刺號",
  "sprite": "boss_b06_cici",
  "kind": "tboss2",
  "cat": "發條機關",
  "elem": "木",
  "stage": 2,
  "phase_q": 2,
  "dialog_after": "D_C06_BOSS_2_WIN",
  "level": 23,
  "hp": 410,
  "atk": 30,
  "pdef": 26,
  "mdef": 26,
  "agi": 36,
  "exp": 177,
  "gold": 88,
  "six": {
   "STR": 30,
   "VIT": 52,
   "AGI": 36,
   "INT": 30,
   "SPI": 52,
   "LUK": 26
  },
  "stars": [
   2,
   3
  ],
  "skill": {
   "name": "尖嘴衝刺",
   "rate": 0.35,
   "act": "往後退一大步，木頭尖嘴對準衝過來",
   "kind": "phys",
   "hit": 0.3
  },
  "desc": "用木頭做的發條大旗魚",
  "wake": "刺刺號的發條鬆了，趴在海灘上不動了。",
  "draft_art": true,
  "draft_art_from": "boss_b06_cici",
  "q_nodes": [
   "國語-1032",
   "自然-1031",
   "社會-1041",
   "英語-1030"
  ]
 }
};
window.ITEMS_C06_DRAFT = {
 "c06_potion": {
  "name": "回復藥",
  "sprite": "item_herb",
  "price": 36,
  "kind": "consumable",
  "effect": {
   "hp": 62
  },
  "desc": "回復 62 點體力。"
 },
 "c06_float": {
  "name": "浮球",
  "sprite": "item_c06_float",
  "kind": "material",
  "price": 0,
  "quest": true,
  "desc": "漁夫阿伯被撞走的浮球。"
 },
 "c06_candy": {
  "name": "魔力水",
  "sprite": "item_c01_candy",
  "price": 36,
  "kind": "consumable",
  "effect": {
   "mp": 17
  },
  "desc": "回復 17 點魔力。"
 },
 "c06_meibu": {
  "name": "稻香飯糰",
  "sprite": "item_c01_cake",
  "price": 91,
  "kind": "consumable",
  "effect": {
   "guard": 0.2,
   "battles": 3
  },
  "desc": "接下來 3 場戰鬥的防禦增加 20%。"
 },
 "c06_halfpotion": {
  "name": "小瓶回復藥",
  "sprite": "item_c01_detox",
  "price": 20,
  "kind": "consumable",
  "effect": {
   "hp": 31
  },
  "desc": "回復 31 點體力。"
 },
 "c06_smoke": {
  "name": "煙霧彈",
  "sprite": "item_c01_smoke",
  "price": 18,
  "kind": "consumable",
  "effect": {
   "flee": true,
   "no_boss": true
  },
  "desc": "一般戰鬥一定能逃走，頭目戰不能用。"
 },
 "c06_sword": {
  "name": "漂流木劍",
  "sprite": "item_steel_sword",
  "fam": "sword",
  "jobs": [
   "swordsman"
  ],
  "price": 680,
  "kind": "weapon",
  "atk": 13,
  "def": 0,
  "mp": 0,
  "desc": "漂流木劍，攻擊 +13。"
 },
 "c06_axe": {
  "name": "修船小斧",
  "sprite": "item_anchor_axe",
  "fam": "axe",
  "jobs": [
   "swordsman",
   "sailor"
  ],
  "price": 680,
  "kind": "weapon",
  "atk": 13,
  "def": 0,
  "mp": 0,
  "desc": "修船小斧，攻擊 +13。"
 },
 "c06_gloves": {
  "name": "防寒布拳套",
  "sprite": "item_gloves",
  "fam": "fist",
  "jobs": [
   "fighter"
  ],
  "price": 680,
  "kind": "weapon",
  "atk": 13,
  "def": 0,
  "mp": 0,
  "desc": "防寒布拳套，攻擊 +13。"
 },
 "c06_staff": {
  "name": "稻穗木杖",
  "sprite": "item_staff",
  "fam": "staff",
  "jobs": [
   "mage",
   "priest"
  ],
  "price": 680,
  "kind": "weapon",
  "atk": 10,
  "def": 0,
  "mp": 10,
  "desc": "稻穗木杖，攻擊 +10、魔力 +10。"
 },
 "c06_bow": {
  "name": "浮球彈弓",
  "sprite": "item_bow",
  "fam": "dagger",
  "jobs": [
   "dancer",
   "archer",
   "merchant"
  ],
  "price": 680,
  "kind": "weapon",
  "atk": 13,
  "def": 0,
  "mp": 0,
  "desc": "浮球彈弓，攻擊 +13。"
 },
 "c06_bell": {
  "name": "牛鈴響板",
  "sprite": "item_clapper",
  "fam": "perform",
  "jobs": [
   "dancer",
   "bard",
   "jester"
  ],
  "price": 680,
  "kind": "weapon",
  "atk": 13,
  "def": 0,
  "mp": 0,
  "desc": "牛鈴響板，攻擊 +13。"
 },
 "c06_ropewhip": {
  "name": "稻草繩鞭",
  "sprite": "item_whip",
  "fam": "whip",
  "jobs": [
   "shepherd",
   "tamer"
  ],
  "price": 680,
  "kind": "weapon",
  "atk": 13,
  "def": 0,
  "mp": 0,
  "desc": "稻草繩鞭，攻擊 +13。"
 },
 "c06_dart": {
  "name": "浪花飛鏢",
  "sprite": "item_c01_dart_rope",
  "fam": "knife",
  "jobs": [
   "thief"
  ],
  "price": 680,
  "kind": "weapon",
  "atk": 13,
  "def": 0,
  "mp": 0,
  "desc": "浪花飛鏢，攻擊 +13。"
 },
 "c06_heavy": {
  "name": "修船工作鎧",
  "sprite": "item_heavy_armor",
  "fam": "heavy",
  "jobs": [
   "swordsman",
   "sailor"
  ],
  "price": 540,
  "kind": "armor",
  "atk": 0,
  "def": 8,
  "mdef": 0,
  "mp": 0,
  "desc": "修船工作鎧，物防 +8。"
 },
 "c06_light": {
  "name": "東海岸防風外套",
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
  "price": 540,
  "kind": "armor",
  "atk": 0,
  "def": 8,
  "mdef": 0,
  "mp": 0,
  "desc": "東海岸防風外套，物防 +8。"
 },
 "c06_robe": {
  "name": "晨霧長袍",
  "sprite": "item_robe",
  "fam": "robe",
  "jobs": [
   "mage",
   "priest",
   "bard"
  ],
  "price": 540,
  "kind": "armor",
  "atk": 0,
  "def": 6,
  "mdef": 7,
  "mp": 0,
  "desc": "晨霧長袍，物防 +6、魔防 +7。"
 },
 "c06_paddle": {
  "name": "衝浪板槳",
  "sprite": "item_starter_stick",
  "fam": "gen",
  "jobs": null,
  "price": 540,
  "kind": "weapon",
  "atk": 10,
  "def": 0,
  "mp": 0,
  "desc": "衝浪板槳，攻擊 +10。"
 },
 "c06_cap": {
  "name": "遮陽帽",
  "sprite": "item_c01_vest",
  "fam": "gen",
  "jobs": null,
  "price": 430,
  "kind": "armor",
  "atk": 0,
  "def": 6,
  "mdef": 0,
  "mp": 0,
  "desc": "遮陽帽，物防 +6。"
 },
 "c06_fine_bow": {
  "name": "浮球彈弓（精良）",
  "sprite": "item_bow",
  "fam": "dagger",
  "jobs": [
   "dancer",
   "archer",
   "merchant"
  ],
  "price": 1500,
  "kind": "weapon",
  "atk": 17,
  "def": 0,
  "mp": 0,
  "desc": "浮球彈弓（精良），攻擊 +17。"
 },
 "c06_fine_robe": {
  "name": "月光長袍（精良）",
  "sprite": "item_robe",
  "fam": "robe",
  "jobs": [
   "mage",
   "priest",
   "bard"
  ],
  "price": 1190,
  "kind": "armor",
  "atk": 0,
  "def": 8,
  "mdef": 9,
  "mp": 0,
  "desc": "月光長袍（精良），物防 +8、魔防 +9。"
 }
};
window.ITEM_ON_GET_C06_DRAFT = {};
window.SPAWNS_C06_DRAFT = {
 "E02": [
  {
   "monster": "c06_ricewave",
   "count": 2,
   "area": [
    9,
    3,
    18,
    8
   ],
   "note": "西北油菜花田"
  },
  {
   "monster": "c06_heatwave",
   "count": 2,
   "area": [
    57,
    15,
    13,
    11
   ],
   "note": "東邊稻田"
  },
  {
   "monster": "c06_ricewave",
   "count": 1,
   "area": [
    4,
    37,
    14,
    8
   ],
   "note": "西南稻田西半"
  },
  {
   "monster": "c06_heatwave",
   "count": 1,
   "area": [
    18,
    37,
    10,
    8
   ],
   "note": "西南稻田東半"
  }
 ],
 "E03": [
  {
   "monster": "c06_windsock",
   "count": 2,
   "area": [
    10,
    16,
    18,
    7
   ],
   "note": "八仙洞前海階草地"
  },
  {
   "monster": "c06_reefrock",
   "count": 2,
   "area": [
    4,
    24,
    31,
    10
   ],
   "note": "海岸林"
  },
  {
   "monster": "c06_heatwave",
   "count": 1,
   "area": [
    9,
    37,
    13,
    8
   ],
   "note": "西南林地西半"
  }
 ],
 "E04": [
  {
   "monster": "b06_surfer",
   "count": 1,
   "area": [
    24,
    16,
    1,
    1
   ],
   "boss": true,
   "quest": "Q4_C06_M6",
   "note": "怪盜頭目兩段（變裝→原裝＋刺刺號）",
   "at": {
    "x": 24,
    "y": 16
   },
   "respawn": "never"
  }
 ],
 "E05": [
  {
   "monster": "c06_windsock",
   "count": 2,
   "area": [
    15,
    12,
    25,
    8
   ],
   "note": "北側草坡"
  },
  {
   "monster": "c06_reefrock",
   "count": 2,
   "area": [
    22,
    22,
    23,
    7
   ],
   "note": "南側草坡"
  }
 ],
 "ED1": [
  {
   "monster": "c06_moonlamp",
   "count": 2,
   "area": [
    7,
    27,
    9,
    14
   ],
   "note": "西廳"
  },
  {
   "monster": "c06_reefrock",
   "count": 2,
   "area": [
    43,
    2,
    7,
    18
   ],
   "note": "東上廳"
  },
  {
   "monster": "c06_moonlamp",
   "count": 1,
   "area": [
    3,
    8,
    6,
    10
   ],
   "note": "西上廳"
  },
  {
   "monster": "c06_e_newmoon",
   "count": 1,
   "area": [
    48,
    32,
    1,
    1
   ],
   "boss": true,
   "note": "精英（固定 1 隻＋1 隻 c06_moonlamp；守東廳潮池旁的寶箱，可不打）",
   "at": {
    "x": 48,
    "y": 32
   },
   "respawn": "never",
   "group": [
    "c06_moonlamp"
   ]
  }
 ],
 "ED2": [
  {
   "monster": "c06_moonlamp",
   "count": 2,
   "area": [
    36,
    12,
    10,
    13
   ],
   "note": "東翼"
  },
  {
   "monster": "c06_moonlamp",
   "count": 1,
   "area": [
    36,
    26,
    9,
    8
   ],
   "note": "東南支洞（v2 從南廳搬來）"
  },
  {
   "monster": "c06_m_moonclock",
   "count": 1,
   "area": [
    24,
    12,
    1,
    1
   ],
   "boss": true,
   "note": "迷宮小頭目（前廳，打倒才能進轉盤室）",
   "at": {
    "x": 24,
    "y": 12
   },
   "respawn": "never"
  }
 ]
};
window.SAFE_ZONES_C06_DRAFT = {};
window.MAP_PATCH_C06_DRAFT = {
 "E01": {
  "chapter": 6,
  "battle_bg": "town",
  "shop": {
   "x": 17,
   "y": 19,
   "npc": "c06_snack",
   "shop_id": "c06_food_tt"
  }
 },
 "E02": {
  "chapter": 6,
  "battle_bg": "c01_yuanshan"
 },
 "E03": {
  "chapter": 6,
  "battle_bg": "harbor"
 },
 "E04": {
  "chapter": 6,
  "battle_bg": "harbor"
 },
 "E05": {
  "chapter": 6,
  "battle_bg": "harbor"
 },
 "EI1": {
  "chapter": 6,
  "battle_bg": "town",
  "inn": {
   "x": 6,
   "y": 3,
   "npc": "c06_inn",
   "name": "鐵花路旅店",
   "price": 11,
   "freeIfBroke": true
  }
 },
 "EI2": {
  "chapter": 6,
  "battle_bg": "town",
  "shop": {
   "x": 7,
   "y": 3,
   "npc": "c06_shop",
   "shop_id": "c06_item_tt"
  },
  "extra_shops": [
   {
    "x": 23,
    "y": 3,
    "npc": "c06_smith",
    "shop_id": "c06_gear_tt"
   }
  ]
 },
 "EI3": {
  "chapter": 6,
  "battle_bg": "town"
 },
 "EI4": {
  "chapter": 6,
  "battle_bg": "town"
 },
 "ED1": {
  "chapter": 6,
  "battle_bg": "c01_tunnel"
 },
 "ED2": {
  "chapter": 6,
  "battle_bg": "c01_tunnel"
 }
};
window.SHOPS_C06_DRAFT = {
 "c06_food_tt": {
  "name": "名產攤",
  "items": [
   "c06_meibu"
  ]
 },
 "c06_item_tt": {
  "name": "道具店",
  "items": [
   "c06_potion",
   "c06_halfpotion",
   "c06_candy",
   "c06_smoke",
   "eraser",
   "guide"
  ],
  "item_overrides": {
   "eraser": {
    "price": 96
   },
   "guide": {
    "price": 120
   }
  }
 },
 "c06_gear_tt": {
  "name": "武器防具店",
  "items": [
   "c06_sword",
   "c06_axe",
   "c06_gloves",
   "c06_staff",
   "c06_bow",
   "c06_bell",
   "c06_ropewhip",
   "c06_dart",
   "c06_heavy",
   "c06_light",
   "c06_robe",
   "c06_paddle",
   "c06_cap",
   "c06_fine_bow",
   "c06_fine_robe"
  ]
 }
};
window.JOKE_CARDS = Object.assign(window.JOKE_CARDS || {}, {
 "JOKE_C06_1": {
  "q": "海浪為什麼一直揮手？",
  "a": "因為它看到衝浪手，想說「浪」你久等了！（「浪」和「讓」唸起來很像喔。）",
  "note": "我只是想跟浪打招呼。"
 },
 "JOKE_C06_2": {
  "q": "種子長大的夢想是什麼？",
  "a": "有一天能「稻」處去旅行！（「稻」和「到」唸起來一樣喔。）",
  "note": "我也想到處去，所以才當怪盜。"
 },
 "JOKE_C06_3": {
  "q": "月亮為什麼一下胖、一下瘦？",
  "a": "因為它每個月都在減肥，又每個月都失敗！其實月亮沒變，是照亮的部分看起來不一樣。",
  "note": "我覺得滿月最帥。"
 }
});
window.CURRICULUM_C06_DRAFT = {
 "nodes": {
  "國語-1032": {
   "subject": "國語",
   "term": "上",
   "unit": 3,
   "lesson": 2,
   "seq": 1032,
   "label": "第 8 課〈平凡的大俠〉",
   "codes": [],
   "teach_card": "TC_CH_1032",
   "draft": true
  },
  "自然-1031": {
   "subject": "自然",
   "term": "上",
   "unit": 3,
   "lesson": 1,
   "seq": 1031,
   "label": "3-1 影響物質變化的因素",
   "codes": [],
   "teach_card": "TC_SC_1031",
   "draft": true
  },
  "社會-1041": {
   "subject": "社會",
   "term": "上",
   "unit": 4,
   "lesson": 1,
   "seq": 1041,
   "label": "4-1 家鄉的多元飲食文化",
   "codes": [],
   "teach_card": "TC_SO_1041",
   "draft": true
  },
  "英語-1030": {
   "subject": "英語",
   "term": "上",
   "unit": 3,
   "lesson": 0,
   "seq": 1030,
   "label": "Unit 3 What Are These?",
   "codes": [],
   "teach_card": "TC_EN_1030",
   "draft": true
  }
 },
 "route": [
  "E02"
 ],
 "maps": {
  "E02": {
   "add": [
    "國語-1032",
    "自然-1031",
    "社會-1041",
    "英語-1030"
   ]
  }
 },
 "inherit": {
  "E01": "E02",
  "E03": "E02",
  "E04": "E02",
  "E05": "E02",
  "EI1": "E02",
  "EI2": "E02",
  "EI3": "E02",
  "EI4": "E02",
  "ED1": "E02",
  "ED2": "E02"
 }
};
window.TEACH_CARDS_C06_DRAFT = {
 "TC_CH_1032": {
  "node": "國語-1032",
  "title": "第 8 課〈平凡的大俠〉",
  "example": "教室突然停電，大家「不知所措」，就是慌得不知道該怎麼辦。",
  "point": "遇到不熟的詞，先看前後的句子，想想那時候發生了什麼事。",
  "status": "draft"
 },
 "TC_SC_1031": {
  "node": "自然-1031",
  "title": "3-1 影響物質變化的因素",
  "example": "冰塊放在桌上會融化成水。海邊的岩石被海浪拍久了，會慢慢改變形狀。",
  "point": "溫度、水和風都會讓物質改變。有的變得快，有的要很久才看得出來。",
  "status": "draft"
 },
 "TC_SO_1041": {
  "node": "社會-1041",
  "title": "4-1 家鄉的多元飲食文化",
  "example": "池上有很多稻田，常看得到用米做的食物。海邊的人家，餐桌上常常有魚。",
  "point": "每個地方的環境和族群不同，吃的東西也不一樣。不同的飲食都值得尊重。",
  "status": "draft"
 },
 "TC_EN_1030": {
  "node": "英語-1030",
  "title": "Unit 3 What Are These?",
  "example": "What are these? They are oranges.（這些是什麼？是柳橙。）",
  "point": "問很多個東西，近的用 these，遠的用 those。回答用 They are，東西的字尾常常加 s。",
  "status": "draft"
 }
};
window.QUESTIONS_C06_DRAFT = [
 {
  "id": "CH4-1032-001",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第八課 平凡的大俠",
  "node": 1032,
  "source_ref": "翰林 四上 國語 第八課〈平凡的大俠〉生字「措」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-1",
   "國語 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-sound",
  "variant_group": "CH4-sound-L08",
  "level": 1,
  "type": "choice",
  "scene": "突然停電，教室一片漆黑，大家都不知所措。",
  "stem": "「不知所措」的「措」，注音是哪一個？",
  "options": [
   "ㄘㄨㄛˋ",
   "ㄘㄨㄛˇ",
   "ㄐㄧㄝˋ",
   "ㄒㄧ"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "tone-3",
   "shape-jie",
   "shape-xi"
  ],
  "option_why": [
   "",
   "「措」是第四聲，不是第三聲。",
   "ㄐㄧㄝˋ是「借」的音，左邊不同。",
   "ㄒㄧ是「珍惜」的「惜」，不是「措」。"
  ],
  "hints": [
   "第1層：「措」的右邊是「昔」。",
   "第2層：「措」和「錯誤」的「錯」同音。",
   "第3層：把「錯誤」念出來，聽聽「錯」是第幾聲。"
  ],
  "explanation": "「措」念ㄘㄨㄛˋ，和「錯」同音。借（ㄐㄧㄝˋ）、惜（ㄒㄧ）右邊也是「昔」，但讀音不同。",
  "read_aloud": "none",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1032-002",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第八課 平凡的大俠",
  "node": 1032,
  "source_ref": "翰林 四上 國語 第八課〈平凡的大俠〉生字「撐」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-1",
   "國語 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-sound",
  "variant_group": "CH4-sound-L08",
  "level": 2,
  "type": "choice",
  "scene": "外面下起大雨，阿哲趕快撐開雨傘。",
  "stem": "「撐開雨傘」的「撐」，注音是哪一個？",
  "options": [
   "ㄔㄥˊ",
   "ㄘㄥ",
   "ㄓㄤˇ",
   "ㄔㄥ"
  ],
  "answer": 3,
  "option_tags": [
   "tone-2",
   "initial-c",
   "phonetic-component",
   "ok"
  ],
  "option_why": [
   "「撐」是第一聲，ㄔㄥˊ是「成功」的「成」。",
   "聲母是ㄔ，不是ㄘ。",
   "ㄓㄤˇ是右邊「掌」的音。",
   ""
  ],
  "hints": [
   "第1層：「撐」不念右邊「掌」的音。",
   "第2層：聲母和「吃」一樣是ㄔ。",
   "第3層：把「撐傘」念出來，聽聽「撐」是第幾聲。"
  ],
  "explanation": "「撐」念ㄔㄥ，第一聲；不念右邊「掌」（ㄓㄤˇ）的音。",
  "read_aloud": "none",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1032-003",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第八課 平凡的大俠",
  "node": 1032,
  "source_ref": "翰林 四上 國語 第八課〈平凡的大俠〉生字「溼」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-1",
   "國語 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-sound",
  "variant_group": "CH4-sound-L08",
  "level": 1,
  "type": "choice",
  "scene": "阿咕忘了帶傘，全身都淋溼了。",
  "stem": "「淋溼」的「溼」，注音是哪一個？",
  "options": [
   "ㄕˇ",
   "ㄒㄧ",
   "ㄕ",
   "ㄙ"
  ],
  "answer": 2,
  "option_tags": [
   "tone-3",
   "initial-x",
   "ok",
   "initial-s"
  ],
  "option_why": [
   "「溼」是第一聲，不是第三聲。",
   "聲母是ㄕ，不是ㄒ。",
   "",
   "聲母是捲舌的ㄕ，不是ㄙ。"
  ],
  "hints": [
   "第1層：「溼」是捲舌音。",
   "第2層：「溼」和「老師」的「師」同音。",
   "第3層：把「老師」念出來，聽聽「師」是第幾聲。"
  ],
  "explanation": "「溼」念ㄕ，和「師」同音，是捲舌音、第一聲；意思是含有水分。",
  "read_aloud": "none",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1032-004",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第八課 平凡的大俠",
  "node": 1032,
  "source_ref": "翰林 四上 國語 第八課〈平凡的大俠〉語詞「不知所措」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-4",
   "國語 Ab-Ⅱ-3"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-shape",
  "variant_group": "CH4-shape-L08",
  "level": 2,
  "type": "choice",
  "scene": "弟弟第一次上臺，緊張得手腳發抖。",
  "stem": "「弟弟緊張得不知所（　）。」括號裡要填哪個字？",
  "options": [
   "錯",
   "惜",
   "借",
   "措"
  ],
  "answer": 3,
  "option_tags": [
   "homophone-cuo",
   "shape-similar",
   "shape-similar",
   "ok"
  ],
  "option_why": [
   "「錯」是錯誤，這個成語不用金字旁。",
   "「惜」是珍惜，和慌張無關。",
   "「借」是向人借東西，和慌張無關。",
   ""
  ],
  "hints": [
   "第1層：這個成語的意思是不知道怎麼辦。",
   "第2層：這個字和「安排、處理」有關。",
   "第3層：想一想：安排、處理事情，是用身體的哪個部位？"
  ],
  "explanation": "「不知所措」的「措」是提手旁，有安排、處理的意思；不知所措就是慌張得不知道怎麼辦。常見錯字是寫成「錯」。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1032-005",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第八課 平凡的大俠",
  "node": 1032,
  "source_ref": "翰林 四上 國語 第八課〈平凡的大俠〉生字「柱」、語詞「柱子」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-4",
   "國語 Ab-Ⅱ-3"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-shape",
  "variant_group": "CH4-shape-L08",
  "level": 1,
  "type": "choice",
  "scene": "老街的房子前面有一排長廊。",
  "stem": "「長廊下有一排粗粗的（　）子。」括號裡要填哪個字？",
  "options": [
   "住",
   "注",
   "柱",
   "蛀"
  ],
  "answer": 2,
  "option_tags": [
   "shape-person",
   "shape-water",
   "ok",
   "shape-bug"
  ],
  "option_why": [
   "「住」是人字旁，是居住的意思。",
   "「注」是水字旁，像注意、注入。",
   "",
   "「蛀」是虫字旁，是蟲咬壞東西。"
  ],
  "hints": [
   "第1層：這種東西可以撐住屋頂。",
   "第2層：四個字的右邊都是「主」，要看左邊。",
   "第3層：想一想：老房子裡的這種東西，常用什麼材料做？"
  ],
  "explanation": "「柱子」是用來撐住屋頂的直立長條，以前多用木頭做，所以「柱」是木字旁。住、注、蛀右邊都是「主」，要看偏旁分辨。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1032-006",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第八課 平凡的大俠",
  "node": 1032,
  "source_ref": "翰林 四上 國語 第八課〈平凡的大俠〉生字「撐」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-4",
   "國語 Ab-Ⅱ-3"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-shape",
  "variant_group": "CH4-shape-L08",
  "level": 2,
  "type": "choice",
  "scene": "太陽好大，媽媽帶著一把陽傘出門。",
  "stem": "「媽媽（　）著陽傘走在路上。」括號裡要填哪個字？",
  "options": [
   "掌",
   "堂",
   "稱",
   "撐"
  ],
  "answer": 3,
  "option_tags": [
   "phonetic-part",
   "shape-similar",
   "homophone-cheng",
   "ok"
  ],
  "option_why": [
   "「掌」是手掌，不是拿傘的動作。",
   "「堂」是禮堂、教堂，土字底。",
   "「稱」是稱重量，禾字旁。",
   ""
  ],
  "hints": [
   "第1層：拿著傘、把傘張開是一種動作。",
   "第2層：四個字長得很像，先看清楚哪裡不一樣。",
   "第3層：想一想：把傘張開、拿好，是身體哪個部位在做？"
  ],
  "explanation": "「撐傘」是把傘張開拿著，用提手旁的「撐」。「掌」是「撐」的右邊，自己是手掌的意思。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1032-007",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第八課 平凡的大俠",
  "node": 1032,
  "source_ref": "翰林 四上 國語 第八課〈平凡的大俠〉生字「俠」、語詞「大俠」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-4",
   "國語 Ab-Ⅱ-3"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-shape",
  "variant_group": "CH4-shape-L08",
  "level": 3,
  "type": "choice",
  "scene": "故事裡的主角武功高強，常常幫助有困難的人。",
  "stem": "「大家都叫他大（　）。」括號裡要填哪個字？",
  "options": [
   "峽",
   "狹",
   "俠",
   "夾"
  ],
  "answer": 2,
  "option_tags": [
   "shape-mountain",
   "shape-dog",
   "ok",
   "phonetic-part"
  ],
  "option_why": [
   "「峽」是山字旁，指兩山之間的水道。",
   "「狹」是犬字旁，是窄小的意思。",
   "",
   "「夾」是夾住，不是指人。"
  ],
  "hints": [
   "第1層：故事裡的主角很厲害，又愛幫助別人，大家會怎麼稱呼他？",
   "第2層：四個字的右邊都是「夾」，要看左邊的偏旁。",
   "第3層：四個字的偏旁各和什麼有關？哪一個合得起來？"
  ],
  "explanation": "「大俠」是武藝高強、見義勇為的人，「俠」是人字旁。峽（山）、狹（犬）右邊都是「夾」，要看偏旁分辨。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1032-008",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第八課 平凡的大俠",
  "node": 1032,
  "source_ref": "翰林 四上 國語 第八課〈平凡的大俠〉生字「愣」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-3",
   "國語 4-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-radical",
  "variant_group": "CH4-radical-L08",
  "level": 2,
  "type": "choice",
  "scene": "聽到這個好消息，阿哲愣了一下，才開心的跳起來。",
  "stem": "「愣」的部首是哪一個？",
  "options": [
   "心部",
   "方部",
   "网部",
   "口部"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "in-phonetic",
   "in-phonetic",
   "unrelated"
  ],
  "option_why": [
   "",
   "「方」只是右下的部件，不是部首。",
   "右上的「罒」是部件，不是部首。",
   "「愣」裡面沒有口部。"
  ],
  "hints": [
   "第1層：「愣」是發呆、失神的意思。",
   "第2層：部首常常會告訴我們，這個字和什麼有關。",
   "第3層：想一想：「愣」左邊的偏旁，單獨寫成一個字時是什麼樣子？"
  ],
  "explanation": "「愣」的部首是心部（左邊寫成「忄」），意思是發呆、失神，和心情有關。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1032-009",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第八課 平凡的大俠",
  "node": 1032,
  "source_ref": "翰林 四上 國語 第八課〈平凡的大俠〉生字「脫」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-3",
   "國語 4-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-radical",
  "variant_group": "CH4-radical-L08",
  "level": 3,
  "type": "choice",
  "scene": "進教室前，大家先把鞋子脫下來。",
  "stem": "「脫」的部首是哪一個？",
  "options": [
   "月部",
   "口部",
   "儿部",
   "肉部"
  ],
  "answer": 3,
  "option_tags": [
   "moon-trap",
   "in-phonetic",
   "in-phonetic",
   "ok"
  ],
  "option_why": [
   "左邊長得像「月」，其實是「肉」的變形。",
   "「口」在右邊「兌」裡面，不是部首。",
   "「儿」在右邊「兌」的下面，不是部首。",
   ""
  ],
  "hints": [
   "第1層：左邊看起來像「月」。",
   "第2層：有些偏旁長得像「月」，其實是別的字變來的。",
   "第3層：脫衣服、脫鞋和身體有關，和身體有關的字常在哪一部？"
  ],
  "explanation": "「脫」的部首是肉部。肉字在左邊時寫成「月」的樣子，像「腳」「臉」「肚」也是肉部。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1032-010",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第八課 平凡的大俠",
  "node": 1032,
  "source_ref": "翰林 四上 國語 第八課〈平凡的大俠〉生字「柱」「概」「根」「措」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-3",
   "國語 4-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-radical",
  "variant_group": "CH4-radical-L08",
  "level": 3,
  "type": "multi",
  "scene": "阿咕把這一課的生字按照部首分類。",
  "stem": "下面哪些字的部首是「木」？（可以選不只一個）",
  "options": [
   "柱",
   "措",
   "概",
   "根"
  ],
  "answer": [
   0,
   2,
   3
  ],
  "option_tags": [
   "ok",
   "hand-radical",
   "ok",
   "ok"
  ],
  "option_why": [
   "",
   "「措」左邊是提手旁，部首是手。",
   "",
   ""
  ],
  "hints": [
   "第1層：看每個字的左邊。",
   "第2層：木字當偏旁時，最後一筆變成點。",
   "第3層：一個一個看左邊，想想它是哪一個偏旁。"
  ],
  "explanation": "「柱」「概」「根」的部首都是木部；「措」的部首是手部（扌）。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1032-011",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第八課 平凡的大俠",
  "node": 1032,
  "source_ref": "翰林 四上 國語 第八課〈平凡的大俠〉語詞「頓時」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-5",
   "國語 Ab-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-meaning",
  "variant_group": "CH4-meaning-L08",
  "level": 1,
  "type": "choice",
  "scene": "太陽一出來，原本陰暗的操場頓時亮了起來。",
  "stem": "「頓時」是什麼意思？",
  "options": [
   "很久以後",
   "立刻、馬上",
   "每天早上",
   "從前"
  ],
  "answer": 1,
  "option_tags": [
   "opposite",
   "ok",
   "unrelated",
   "unrelated"
  ],
  "option_why": [
   "頓時是一下子，不是很久以後。",
   "",
   "頓時不是說每天固定的時間。",
   "頓時不是說過去很久的時候。"
  ],
  "hints": [
   "第1層：太陽出來，操場什麼時候變亮？",
   "第2層：想一想：「太陽出來」和「操場變亮」，這兩件事隔了多久？",
   "第3層：把每個選項放回句子裡讀讀看，哪一個最通順？"
  ],
  "explanation": "「頓時」是立刻、馬上的意思；太陽一出來，操場一下子就亮了。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1032-012",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第八課 平凡的大俠",
  "node": 1032,
  "source_ref": "翰林 四上 國語 第八課〈平凡的大俠〉語詞「不知所措」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-5",
   "國語 Ab-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-meaning",
  "variant_group": "CH4-meaning-L08",
  "level": 2,
  "type": "choice",
  "scene": "小貓突然跑進教室，大家都不知所措。",
  "stem": "「不知所措」是什麼意思？",
  "options": [
   "很高興的樣子",
   "慌張得不知道怎麼辦",
   "很有把握、很冷靜",
   "知道答案"
  ],
  "answer": 1,
  "option_tags": [
   "unrelated",
   "ok",
   "opposite",
   "opposite"
  ],
  "option_why": [
   "不知所措是慌張，不是高興。",
   "",
   "很冷靜剛好和不知所措相反。",
   "不知所措是不知道該怎麼做。"
  ],
  "hints": [
   "第1層：大家突然遇到沒想到的事。",
   "第2層：想像你也在教室裡，那時候你會有什麼表情和動作？",
   "第3層：想一想：突然遇到沒想到的事，人常常會怎麼樣？"
  ],
  "explanation": "「不知所措」是驚慌得不知道怎麼辦才好。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1032-013",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第八課 平凡的大俠",
  "node": 1032,
  "source_ref": "翰林 四上 國語 第八課〈平凡的大俠〉語詞「脫口而出」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-5",
   "國語 Ab-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-meaning",
  "variant_group": "CH4-meaning-L08",
  "level": 3,
  "type": "choice",
  "scene": "老師問問題，阿哲沒想清楚就脫口而出，結果答錯了。",
  "stem": "「脫口而出」是什麼意思？",
  "options": [
   "說話前先把嘴巴張大",
   "想了很久才慢慢說出來",
   "沒有多想，隨口就說出來",
   "小聲的說悄悄話給人聽"
  ],
  "answer": 2,
  "option_tags": [
   "literal",
   "opposite",
   "ok",
   "unrelated"
  ],
  "option_why": [
   "不是在說嘴巴的大小。",
   "想了很久剛好相反。",
   "",
   "和說話大小聲沒有關係。"
  ],
  "hints": [
   "第1層：阿哲有沒有先想清楚？",
   "第2層：「脫口而出」說的是說話的快慢，還是聲音的大小？",
   "第3層：把每個選項放回句子，想想阿哲為什麼會答錯。"
  ],
  "explanation": "「脫口而出」是不加思索、隨口說出來。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1032-014",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第八課 平凡的大俠",
  "node": 1032,
  "source_ref": "翰林 四上 國語 第八課〈平凡的大俠〉語詞「大概」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-6",
   "國語 4-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-use",
  "variant_group": "CH4-use-L08",
  "level": 2,
  "type": "choice",
  "scene": "天空的烏雲愈來愈多。",
  "stem": "「烏雲好多，等一下（　）會下雨。」要填哪個詞？",
  "options": [
   "大概",
   "頓時",
   "停止",
   "帥氣"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "time-confuse",
   "action-word",
   "describe-word"
  ],
  "option_why": [
   "",
   "頓時是立刻，說的是已經發生的變化。",
   "停止是不繼續，句子不通順。",
   "帥氣是形容人好看，不適合。"
  ],
  "hints": [
   "第1層：還沒下雨，只是猜猜看。",
   "第2層：說話的人現在能確定一定會下雨嗎？",
   "第3層：把四個詞放進句子讀讀看，哪一個最通順？"
  ],
  "explanation": "「大概」可以表示很有可能。烏雲很多，等一下大概會下雨。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1032-015",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第八課 平凡的大俠",
  "node": 1032,
  "source_ref": "翰林 四上 國語 第八課〈平凡的大俠〉語詞「帥氣」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-6",
   "國語 4-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-use",
  "variant_group": "CH4-use-L08",
  "level": 3,
  "type": "multi",
  "scene": "阿咕要寫一句話形容表演的哥哥。",
  "stem": "下面哪些詞語可以用來形容人的樣子？（可以選不只一個）",
  "options": [
   "停止",
   "帥氣",
   "折疊",
   "可愛"
  ],
  "answer": [
   1,
   3
  ],
  "option_tags": [
   "action-word",
   "ok",
   "action-word",
   "ok"
  ],
  "option_why": [
   "停止是不繼續，是動作。",
   "",
   "折疊是把東西疊起來，是動作。",
   ""
  ],
  "hints": [
   "第1層：要找描寫樣子的詞。",
   "第2層：形容樣子的詞，可以放在「他看起來很……」後面。",
   "第3層：一個一個放進去讀讀看，通不通順？"
  ],
  "explanation": "「帥氣」「可愛」可以形容人的樣子；「停止」「折疊」是動作。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1032-016",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第八課 平凡的大俠",
  "node": 1032,
  "source_ref": "翰林 四上 國語 第八課〈平凡的大俠〉語詞「頓時」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-6",
   "國語 4-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-use",
  "variant_group": "CH4-use-L08",
  "level": 4,
  "type": "choice",
  "scene": "阿哲用「頓時」造了四個句子，只有一句用對了。",
  "stem": "哪一句的「頓時」用得正確？",
  "options": [
   "我頓時每天早上都去游泳。",
   "燈一打開，房間頓時亮了起來。",
   "他把書頓時放在桌子上面。",
   "我們明年暑假頓時要去旅行。"
  ],
  "answer": 1,
  "option_tags": [
   "wrong-usage",
   "ok",
   "wrong-usage",
   "wrong-usage"
  ],
  "option_why": [
   "每天都做的事不能說頓時。",
   "",
   "放書沒有一下子出現的變化，不能用頓時。",
   "明年還沒發生，不能說頓時。"
  ],
  "hints": [
   "第1層：「頓時」是一下子就發生。",
   "第2層：前面發生一件事，後面立刻有變化。",
   "第3層：看每一句：是不是先發生一件事，後面馬上跟著變化？"
  ],
  "explanation": "「頓時」是立刻、一下子。燈一打開，房間馬上變亮，用「頓時」最恰當。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1032-017",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第八課 平凡的大俠",
  "node": 1032,
  "source_ref": "翰林 四上 國語 第八課〈平凡的大俠〉語詞「不知所措」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-7",
   "國語 4-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-build",
  "variant_group": "CH4-build-L08",
  "level": 3,
  "type": "choice",
  "scene": "阿咕說：「我想找一個和『不知所措』意思差不多的詞。」",
  "stem": "哪一個詞語的意思和「不知所措」最接近？",
  "options": [
   "手足無措",
   "不慌不忙",
   "胸有成竹",
   "心滿意足"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "opposite",
   "opposite",
   "unrelated"
  ],
  "option_why": [
   "",
   "不慌不忙是很鎮定，意思相反。",
   "胸有成竹是很有把握，意思相反。",
   "心滿意足是很滿足，不是慌張。"
  ],
  "hints": [
   "第1層：「不知所措」是慌張的樣子。",
   "第2層：找一個也表示慌亂的詞。",
   "第3層：一個一個想：這個詞是慌張的意思，還是鎮定、滿足的意思？"
  ],
  "explanation": "「手足無措」是手腳不知道放哪裡，形容舉止慌亂，和「不知所措」意思接近。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1032-018",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第八課 平凡的大俠",
  "node": 1032,
  "source_ref": "翰林 四上 國語 第八課〈平凡的大俠〉生字「根」、語詞「柱子」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-9"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-measure-word",
  "variant_group": "CH4-build-L08",
  "level": 1,
  "type": "choice",
  "scene": "公園的廣場很寬，旁邊立著柱子。",
  "stem": "「廣場旁立著一（　）石柱子。」括號裡填哪個字最恰當？",
  "options": [
   "根",
   "張",
   "片",
   "本"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "measure-flat",
   "measure-thin",
   "measure-book"
  ],
  "option_why": [
   "",
   "「張」用在平平的東西，像一張紙。",
   "「片」用在薄薄的東西，像一片葉子。",
   "「本」用在書本。"
  ],
  "hints": [
   "第1層：柱子的形狀是長長的。",
   "第2層：長條形的東西可以用什麼量詞？",
   "第3層：想一想：筷子、棍子這類東西，數的時候會怎麼說？"
  ],
  "explanation": "長條形的東西可以用「根」，例如一根柱子、一根筷子。張、片、本各用在平的、薄的東西和書。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1032-019",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第八課 平凡的大俠",
  "node": 1032,
  "source_ref": "翰林 四上 國語 第八課〈平凡的大俠〉生字「撐」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-1",
   "國語 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-stroke-count",
  "variant_group": "CH4-radical-L08",
  "level": 3,
  "type": "number",
  "scene": "下雨天，阿咕用手指在桌上描「撐」字，數數看寫了幾筆。",
  "stem": "「撐」這個字一共有幾畫？",
  "options": [],
  "answer": 15,
  "option_tags": null,
  "option_why": null,
  "unit_label": "畫",
  "wrong_why": {
   "12": "12 畫是右邊「掌」的筆畫，還要加左邊扌的 3 畫。",
   "14": "再數一次，扌是 3 畫，掌是 12 畫。"
  },
  "hints": [
   "第1層：把「撐」分成左邊和右邊。",
   "第2層：左邊「扌」是 3 畫。",
   "第3層：把「掌」分成「尚」和「手」各數幾畫，再加上左邊。"
  ],
  "explanation": "「撐」＝左邊「扌」3 畫＋右邊「掌」12 畫，一共 15 畫。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1032-020",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第八課 平凡的大俠",
  "node": 1032,
  "source_ref": "翰林 四上 國語 第八課〈平凡的大俠〉語詞「頓時」「鞋子」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 5-Ⅱ-4",
   "國語 Ab-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-sentence",
  "variant_group": "CH4-use-L08",
  "level": 3,
  "type": "order",
  "scene": "阿咕把一句講阿哲踩到水坑的話剪成四段，要排回去。",
  "stem": "把句子排成通順的一句話。",
  "options": [
   "鞋子頓時溼透了。",
   "放學的時候，",
   "他一腳踩進水坑，",
   "阿哲沒有看路，"
  ],
  "answer": [
   1,
   3,
   2,
   0
  ],
  "option_tags": null,
  "option_why": null,
  "hints": [
   "第1層：先說什麼時候。",
   "第2層：想一想：哪一段是原因，哪一段是結果？",
   "第3層：排好後從頭念一次，聽起來通順嗎？"
  ],
  "explanation": "通順的句子是：「放學的時候，阿哲沒有看路，他一腳踩進水坑，鞋子頓時溼透了。」時間→人物→事情→結果。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1032-021",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第八課 平凡的大俠",
  "node": 1032,
  "source_ref": "翰林 四上 國語 第八課〈平凡的大俠〉生字「止」、語詞「停止」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-4",
   "國語 4-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-polysemy",
  "variant_group": "CH4-build-L08",
  "level": 4,
  "type": "choice",
  "scene": "下課鐘響了，大家停止寫字，放下鉛筆。",
  "stem": "哪一個詞語裡的「止」，和「停止」的「止」意思一樣？",
  "options": [
   "禁止進入",
   "止步不前",
   "舉止大方",
   "不止一次"
  ],
  "answer": 1,
  "option_tags": [
   "sense-forbid",
   "ok",
   "sense-behavior",
   "sense-only"
  ],
  "option_why": [
   "「禁止」的止是不准、阻擋。",
   "",
   "「舉止」的止是人的動作和樣子。",
   "「不止一次」的止是只，意思是超過一次。"
  ],
  "hints": [
   "第1層：「停止」的「止」是什麼意思？",
   "第2層：是停住、不動。",
   "第3層：把每個詞的「止」換成「停住」，讀讀看意思通不通。"
  ],
  "explanation": "「停止」「止步不前」的「止」都是停住、不動。「禁止進入」的止是不准；「舉止大方」的止是人的動作和樣子；「不止一次」的止是只，意思是超過一次。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1032-022",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元（單元名稱待查證）",
  "lesson": "第八課 平凡的大俠",
  "node": 1032,
  "source_ref": "翰林 四上 國語 第八課〈平凡的大俠〉生字「措」「撐」「概」「柱」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-4",
   "國語 Ab-Ⅱ-3"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-shape",
  "variant_group": "CH4-shape-L08",
  "level": 4,
  "type": "multi",
  "scene": "阿咕幫忙檢查雨天日記，要找出沒有錯字的句子。",
  "stem": "下面哪些句子沒有錯字？（可以選不只一個）",
  "options": [
   "這件事我大慨懂了。",
   "他慌得不知所措。",
   "雨很大，我撐著傘回家。",
   "門口有兩根木住子。"
  ],
  "answer": [
   1,
   2
  ],
  "option_tags": [
   "gai-swap",
   "ok",
   "ok",
   "zhu-swap"
  ],
  "option_why": [
   "「大概」的概是木字旁，不是慨。",
   "",
   "",
   "「柱子」的柱是木字旁，不是住。"
  ],
  "hints": [
   "第1層：一句一句看，注意右邊相同的字。",
   "第2層：「概」和「慨」，「柱」和「住」很像。",
   "第3層：一句一句找：有沒有字的偏旁和意思對不上？"
  ],
  "explanation": "「他慌得不知所措。」「雨很大，我撐著傘回家。」沒有錯字。「大慨」應寫「大概」，「木住子」應寫「木柱子」：概、柱都是木字旁。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-001",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1031,
  "source_ref": "翰林 四上 自然 三、物質變變變（3-1 影響物質變化的因素）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INd-Ⅱ-1",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱 INd-Ⅱ-1（國教署自然科學領綱 PDF 第 21 頁）",
  "explain_source": "嘉義縣大鄉國小 111 學年四上自然課程計畫 3-1 活動一、二 https://course.cyc.edu.tw/upfile/course111/sub1/15090011163591892.pdf ；南投縣春陽國小 112 學年 https://cwps.ntct.edu.tw/var/file/163/1163/img/4630/894966574.pdf （2026-11-20 下載抽字）",
  "beyond_curriculum": false,
  "concept": "SC4-change-example",
  "variant_group": "SC4-change-example",
  "level": 1,
  "type": "choice",
  "scene": "阿咕把冰塊放在桌上，過了一會兒，桌上只剩一攤水。",
  "stem": "冰塊發生了什麼變化？",
  "options": [
   "冰塊變成石頭",
   "冰塊變得更硬",
   "冰塊融化成水",
   "冰塊一點都沒變"
  ],
  "answer": 2,
  "option_tags": [
   "magic",
   "opposite",
   "ok",
   "no-change"
  ],
  "option_why": [
   "冰塊不會變成石頭。",
   "冰塊沒有變硬，而是變成水了。",
   null,
   "桌上只剩水，表示冰塊變了。"
  ],
  "hints": [
   "第1層：桌上原本有什麼？",
   "第2層：後來變成什麼？",
   "第3層：想一想：冰是固體還是液體？桌上那一攤又是什麼？"
  ],
  "explanation": "冰塊在室溫下會融化成水，這是一種物質的變化。",
  "image_prompt": null,
  "uses": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-002",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1031,
  "source_ref": "翰林 四上 自然 三、物質變變變（3-1 影響物質變化的因素）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INd-Ⅱ-1",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱 INd-Ⅱ-1（國教署自然科學領綱 PDF 第 21 頁）",
  "explain_source": "國教署自然科學領綱 INd-Ⅱ-1 學習內容說明 1-1（PDF 印刷頁第 108 頁）；嘉義縣大鄉國小 111 學年四上自然課程計畫 3-1 活動二列舉「冰塊融化、麵團膨脹、豆漿結塊、鐵窗生鏽」與「食物腐壞」https://course.cyc.edu.tw/upfile/course111/sub1/15090011163591892.pdf （2026-11-20 下載抽字核對）",
  "beyond_curriculum": false,
  "concept": "SC4-change-example",
  "variant_group": "SC4-change-example",
  "level": 2,
  "type": "multi",
  "scene": "阿咕在家裡和學校找「物質變化」的例子。",
  "stem": "下面哪些是物質發生變化的例子？（可以選不只一個）",
  "options": [
   "鉛筆放在桌上不動",
   "鐵窗生鏽",
   "麵包放久了發霉",
   "冰塊融化"
  ],
  "answer": [
   1,
   2,
   3
  ],
  "option_tags": [
   "no-change",
   "ok",
   "ok",
   "ok"
  ],
  "option_why": [
   "鉛筆只是放著，沒有發生變化。",
   null,
   null,
   null
  ],
  "hints": [
   "第1層：物質變化就是物質變得和原來不一樣。",
   "第2層：看看它過一段時間以後，和原來一不一樣。",
   "第3層：一個一個想：它的樣子、顏色或狀態有沒有改變？"
  ],
  "explanation": "鐵窗生鏽、麵包發霉、冰塊融化，物質都變得和原來不一樣；鉛筆只是放著，沒有變化。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-003",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1031,
  "source_ref": "翰林 四上 自然 三、物質變變變（3-1 影響物質變化的因素）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INd-Ⅱ-1",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱 INd-Ⅱ-1（國教署自然科學領綱 PDF 第 21 頁）",
  "explain_source": "嘉義縣大鄉國小 111 學年四上自然課程計畫 3-1 活動一、二 https://course.cyc.edu.tw/upfile/course111/sub1/15090011163591892.pdf ；南投縣春陽國小 112 學年 https://cwps.ntct.edu.tw/var/file/163/1163/img/4630/894966574.pdf （2026-11-20 下載抽字）",
  "beyond_curriculum": false,
  "concept": "SC4-change-interact",
  "variant_group": "SC4-change-interact",
  "level": 2,
  "type": "choice",
  "scene": "三仙台海邊的大岩石，每天都被海浪拍打。",
  "stem": "經過很多很多年以後，岩石最可能怎麼樣？",
  "options": [
   "會自己愈長愈大",
   "一點都不會改變",
   "會慢慢變成一棵樹",
   "慢慢被磨小、改變形狀"
  ],
  "answer": 3,
  "option_tags": [
   "grow-trap",
   "no-change",
   "magic",
   "ok"
  ],
  "option_why": [
   "岩石不是生物，不會自己長大。",
   "海浪一直拍打，岩石會慢慢改變。",
   "岩石不會變成植物。",
   null
  ],
  "hints": [
   "第1層：海水和岩石都是物質。",
   "第2層：物質會互相影響。",
   "第3層：想一想：用砂紙一直磨一塊木頭，木頭會變成什麼樣子？"
  ],
  "explanation": "海浪長時間拍打，會讓岩石慢慢被磨小、改變形狀。物質會互相影響，有些變化要很長的時間。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-004",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1031,
  "source_ref": "翰林 四上 自然 三、物質變變變（3-1 影響物質變化的因素）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INd-Ⅱ-1",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱 INd-Ⅱ-1（國教署自然科學領綱 PDF 第 21 頁）",
  "explain_source": "嘉義縣大鄉國小 111 學年四上自然課程計畫 3-1 活動一、二 https://course.cyc.edu.tw/upfile/course111/sub1/15090011163591892.pdf ；南投縣春陽國小 112 學年 https://cwps.ntct.edu.tw/var/file/163/1163/img/4630/894966574.pdf （2026-11-20 下載抽字）",
  "beyond_curriculum": false,
  "concept": "SC4-change-interact",
  "variant_group": "SC4-change-interact",
  "level": 3,
  "type": "choice",
  "scene": "老師說：「沙灘上的沙子，長時間被風吹，會有什麼變化？」",
  "stem": "哪一個說法最合理？",
  "options": [
   "沙灘永遠不會改變",
   "沙子全部變成冰塊",
   "沙灘的樣子慢慢改變",
   "沙子慢慢變成海水"
  ],
  "answer": 2,
  "option_tags": [
   "no-change",
   "magic",
   "ok",
   "magic"
  ],
  "option_why": [
   "風可以把細沙吹走、堆起來。",
   "風吹不會讓沙子變成冰塊。",
   null,
   "沙子不會變成海水。"
  ],
  "hints": [
   "第1層：風是流動的空氣。",
   "第2層：空氣也是物質，可以推動沙子。",
   "第3層：你有沒有看過風把沙子吹起來？沙子被吹到哪裡去了？"
  ],
  "explanation": "風可以把沙子吹走或堆起來，長時間下來沙灘的樣子會改變，這表示物質會互相影響。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-005",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1031,
  "source_ref": "翰林 四上 自然 三、物質變變變（3-1 影響物質變化的因素）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INd-Ⅱ-1",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱 INd-Ⅱ-1（國教署自然科學領綱 PDF 第 21 頁）",
  "explain_source": "嘉義縣大鄉國小 111 學年四上自然課程計畫 3-1 活動一、二 https://course.cyc.edu.tw/upfile/course111/sub1/15090011163591892.pdf ；南投縣春陽國小 112 學年 https://cwps.ntct.edu.tw/var/file/163/1163/img/4630/894966574.pdf （2026-11-20 下載抽字）",
  "beyond_curriculum": false,
  "concept": "SC4-change-speed",
  "variant_group": "SC4-change-speed",
  "level": 1,
  "type": "choice",
  "scene": "阿咕比較兩件事：點火燒紙，和小樹長成大樹。",
  "stem": "哪一個變化比較快？",
  "options": [
   "小樹長成大樹",
   "兩個都不會變",
   "兩個一樣快",
   "紙被火燒掉"
  ],
  "answer": 3,
  "option_tags": [
   "slow",
   "no-change",
   "same-speed",
   "ok"
  ],
  "option_why": [
   "小樹長成大樹要好幾年，很慢。",
   "兩件事都會發生變化。",
   "燒紙幾秒鐘就完成，樹要長好幾年。",
   null
  ],
  "hints": [
   "第1層：燒紙要多久？",
   "第2層：樹長大要多久？",
   "第3層：把兩件事各要花的時間寫下來，再比一比。"
  ],
  "explanation": "紙被火燒掉很快就發生；小樹長成大樹要好幾年。物質或自然現象的改變有快有慢。",
  "image_prompt": null,
  "uses": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-006",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1031,
  "source_ref": "翰林 四上 自然 三、物質變變變（3-1 影響物質變化的因素）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INd-Ⅱ-1",
  "curriculum_code_also": [],
  "explain_status": "secondary",
  "explain_page": "課綱 INd-Ⅱ-1（國教署自然科學領綱 PDF 第 21 頁）",
  "explain_source": "依一般生活經驗排序（推論）；課綱 INd-Ⅱ-1 只寫改變有快有慢",
  "beyond_curriculum": false,
  "concept": "SC4-change-speed",
  "variant_group": "SC4-change-speed",
  "level": 2,
  "type": "order",
  "scene": "阿咕要把三種變化，從「最快」排到「最慢」。",
  "stem": "由快到慢排一排。",
  "options": [
   "冰塊在陽光下融化",
   "火柴點燃",
   "小朋友長成大人"
  ],
  "answer": [
   1,
   0,
   2
  ],
  "option_tags": null,
  "option_why": null,
  "hints": [
   "第1層：哪一個一下子就完成？",
   "第2層：想一想：每件事要花幾秒、幾分鐘，還是好幾年？",
   "第3層：時間最短的放第一個，時間最長的放最後一個。"
  ],
  "explanation": "火柴一劃就點燃，最快；冰塊在陽光下融化要一段時間；小朋友長成大人要好多年，最慢。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-007",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1031,
  "source_ref": "翰林 四上 自然 三、物質變變變（3-1 影響物質變化的因素）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INd-Ⅱ-1",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱 INd-Ⅱ-1（國教署自然科學領綱 PDF 第 21 頁）",
  "explain_source": "嘉義縣大鄉國小 111 學年四上自然課程計畫 3-1 活動一、二 https://course.cyc.edu.tw/upfile/course111/sub1/15090011163591892.pdf ；南投縣春陽國小 112 學年 https://cwps.ntct.edu.tw/var/file/163/1163/img/4630/894966574.pdf （2026-11-20 下載抽字）",
  "beyond_curriculum": false,
  "concept": "SC4-change-speed",
  "variant_group": "SC4-change-speed",
  "level": 3,
  "type": "choice",
  "scene": "阿咕列出：鐵窗生鏽、人長高、岩石被磨小。",
  "stem": "這三種變化有什麼共同點？",
  "options": [
   "都在幾秒鐘內完成",
   "都是用火造成的",
   "都可以馬上變回原來的樣子",
   "都需要比較長的時間才看得出來"
  ],
  "answer": 3,
  "option_tags": [
   "fast",
   "fire-only",
   "reversible-trap",
   "ok"
  ],
  "option_why": [
   "這三種變化都很慢，不是幾秒鐘。",
   "這三種都和火沒有關係。",
   "生鏽、長高、磨小都不能變回原樣。",
   null
  ],
  "hints": [
   "第1層：鐵窗要多久才會生鏽？",
   "第2層：人長高要多久？",
   "第3層：這三種變化，你在一天之內看得出來嗎？"
  ],
  "explanation": "鐵窗生鏽、人長高、岩石被磨小，都要經過比較長的時間才看得出變化，是比較慢的改變。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-008",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1031,
  "source_ref": "翰林 四上 自然 三、物質變變變（3-1 影響物質變化的因素）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INd-Ⅱ-1",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱 INd-Ⅱ-1（國教署自然科學領綱 PDF 第 21 頁）",
  "explain_source": "嘉義縣大鄉國小 111 學年四上自然課程計畫 3-1 活動一、二 https://course.cyc.edu.tw/upfile/course111/sub1/15090011163591892.pdf ；南投縣春陽國小 112 學年 https://cwps.ntct.edu.tw/var/file/163/1163/img/4630/894966574.pdf （2026-11-20 下載抽字）",
  "beyond_curriculum": false,
  "concept": "SC4-change-reversible",
  "variant_group": "SC4-change-reversible",
  "level": 2,
  "type": "choice",
  "scene": "阿咕把冰塊融化的水倒進製冰盒，再放回冷凍庫。",
  "stem": "過一段時間後，會怎麼樣？",
  "options": [
   "水變成麵包",
   "水變成鐵鏽",
   "水又變回冰塊",
   "水消失不見"
  ],
  "answer": 2,
  "option_tags": [
   "unrelated",
   "unrelated",
   "ok",
   "disappear"
  ],
  "option_why": [
   "水不會變成麵包。",
   "水不會變成鐵鏽。",
   null,
   "放進冷凍庫的水會結冰，不會消失。"
  ],
  "hints": [
   "第1層：冷凍庫的溫度很低。",
   "第2層：水遇到很冷的溫度會怎麼樣？",
   "第3層：想一想：冷凍庫裡的冰塊，是用什麼做出來的？"
  ],
  "explanation": "水放進冷凍庫會再結成冰。冰變成水、水變成冰，這種變化可以回復。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-009",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1031,
  "source_ref": "翰林 四上 自然 三、物質變變變（3-1 影響物質變化的因素）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INd-Ⅱ-1",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱 INd-Ⅱ-1（國教署自然科學領綱 PDF 第 21 頁）",
  "explain_source": "嘉義縣大鄉國小 111 學年四上自然課程計畫 3-1 活動一、二 https://course.cyc.edu.tw/upfile/course111/sub1/15090011163591892.pdf ；南投縣春陽國小 112 學年 https://cwps.ntct.edu.tw/var/file/163/1163/img/4630/894966574.pdf （2026-11-20 下載抽字）",
  "beyond_curriculum": false,
  "concept": "SC4-change-reversible",
  "variant_group": "SC4-change-reversible",
  "level": 2,
  "type": "choice",
  "scene": "阿咕想找「不能變回原來樣子」的變化。",
  "stem": "哪一個變化不能回復？",
  "options": [
   "冰塊融化成水",
   "巧克力融化後再放涼變硬",
   "紙張燒成灰",
   "水放進冷凍庫結冰"
  ],
  "answer": 2,
  "option_tags": [
   "reversible",
   "reversible",
   "ok",
   "reversible"
  ],
  "option_why": [
   "融化的水再冷凍，又會變回冰。",
   "巧克力放涼又變硬，可以回復。",
   null,
   "冰融化又變回水，可以回復。"
  ],
  "hints": [
   "第1層：想一想，變化後還能變回來嗎？",
   "第2層：冰和水可以互相變來變去。",
   "第3層：一個一個想：把它加熱或放進冷凍庫，能不能變回原來的樣子？"
  ],
  "explanation": "紙張燒成灰就不能再變回紙，是不能回復的變化；冰、水、巧克力融化或凝固都可以回復。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-010",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1031,
  "source_ref": "翰林 四上 自然 三、物質變變變（3-1 影響物質變化的因素）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INd-Ⅱ-1",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱 INd-Ⅱ-1（國教署自然科學領綱 PDF 第 21 頁）",
  "explain_source": "國教署自然科學領綱 INd-Ⅱ-1 學習內容說明 1-1：「可由探究發現水蒸發或凝固後，可回復成水，但食物煮熟後卻不能回復原狀，例如：蝦子或蛋。」（PDF 印刷頁第 108 頁）；INa-Ⅱ-4「物質的形態會因溫度的不同而改變。」（PDF 第 19 頁）；大鄉國小 111 學年計畫：巧克力受熱後可以回復，青菜不能（2026-11-20 下載抽字）",
  "beyond_curriculum": false,
  "concept": "SC4-change-reversible",
  "variant_group": "SC4-change-reversible",
  "level": 3,
  "type": "multi",
  "scene": "阿咕整理了四種變化。",
  "stem": "下面哪些變化不能回復？（可以選不只一個）",
  "options": [
   "冰棒融化",
   "滴下的蠟油冷卻變硬",
   "雞蛋煮熟",
   "木頭燒成炭"
  ],
  "answer": [
   2,
   3
  ],
  "option_tags": [
   "reversible",
   "reversible",
   "ok",
   "ok"
  ],
  "option_why": [
   "融化的冰棒再冷凍，又會變硬。",
   "蠟油冷了會變硬，再加熱又會變軟。",
   null,
   null
  ],
  "hints": [
   "第1層：變化之後，能不能再變回原來的樣子？",
   "第2層：有些變化，只要把溫度改回來就能變回原樣。",
   "第3層：一個一個想：有沒有辦法讓它變回原來的樣子？"
  ],
  "explanation": "雞蛋煮熟、木頭燒成炭都不能回復；冰棒融化、蠟油冷卻變硬，改變溫度就能變回來。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-011",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1031,
  "source_ref": "翰林 四上 自然 三、物質變變變（3-1 影響物質變化的因素）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INd-Ⅱ-1",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱 INd-Ⅱ-1（國教署自然科學領綱 PDF 第 21 頁）",
  "explain_source": "嘉義縣大鄉國小 111 學年四上自然課程計畫 3-1 活動一、二 https://course.cyc.edu.tw/upfile/course111/sub1/15090011163591892.pdf ；南投縣春陽國小 112 學年 https://cwps.ntct.edu.tw/var/file/163/1163/img/4630/894966574.pdf （2026-11-20 下載抽字）",
  "beyond_curriculum": false,
  "concept": "SC4-change-factor",
  "variant_group": "SC4-change-factor",
  "level": 1,
  "type": "choice",
  "scene": "夏天，阿咕把冰棒拿到太陽下，冰棒很快就開始滴水。",
  "stem": "讓冰棒融化的主要因素是什麼？",
  "options": [
   "旁邊有人說話",
   "聲音太大",
   "冰棒的顏色",
   "溫度升高"
  ],
  "answer": 3,
  "option_tags": [
   "unrelated",
   "unrelated",
   "unrelated",
   "ok"
  ],
  "option_why": [
   "說話不會讓冰棒融化。",
   "聲音不會讓冰棒融化。",
   "冰棒的顏色不是融化的主要原因。",
   null
  ],
  "hints": [
   "第1層：冰棒從冰箱拿到太陽下，身邊有什麼不一樣了？",
   "第2層：想一想：冰棒放在冰箱裡，為什麼不會滴水？",
   "第3層：冰棒放在太陽下和放在冰箱裡，最大的不同是什麼？"
  ],
  "explanation": "冰棒在太陽下溫度升高，所以很快融化。溫度是影響物質變化的因素之一。",
  "image_prompt": null,
  "uses": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-012",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1031,
  "source_ref": "翰林 四上 自然 三、物質變變變（3-1 影響物質變化的因素）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INd-Ⅱ-1",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱 INd-Ⅱ-1（國教署自然科學領綱 PDF 第 21 頁）",
  "explain_source": "國教署自然科學領綱 INe-Ⅲ-2「物質的形態與性質可因燃燒、生鏽、發酵、酸鹼作用等而改變或形成新物質，這些改變有些會和溫度、水、空氣、光等有關。」（PDF 第 23 頁，2026-11-20 下載抽字；屬第三學習階段，本題只用到「生鏽和水有關」）；嘉義縣大鄉國小 111 學年四上自然課程計畫 3-1 活動二以「鐵窗生鏽」為影響因素的例子 https://course.cyc.edu.tw/upfile/course111/sub1/15090011163591892.pdf；沿海高鹽分使金屬容易腐蝕：交通部新聞稿 https://www.motc.gov.tw/ch/app/data/view?module=news&id=14&serno=05392c47-20e5-4d5e-93fb-10e6bfc6b20f （2026-12-24 查詢）",
  "beyond_curriculum": false,
  "concept": "SC4-change-factor",
  "variant_group": "SC4-change-factor",
  "level": 2,
  "type": "choice",
  "scene": "臺東海邊的鐵欄杆，比放在乾燥室內的鐵架更容易生鏽。",
  "stem": "海邊的鐵欄杆容易生鏽，和下面哪一個因素最有關係？",
  "options": [
   "海邊的空氣潮溼又帶鹽分",
   "海邊的人比較多",
   "海邊的鐵欄杆比較高",
   "海邊的天空比較藍"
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
   "人多不是鐵生鏽的原因。",
   "欄杆高低和生鏽關係不大。",
   "天空的顏色不會讓鐵生鏽。"
  ],
  "hints": [
   "第1層：想一想：鐵做的東西，放在什麼樣的地方比較容易生鏽？",
   "第2層：在海邊吹風，皮膚和頭髮摸起來有什麼感覺？",
   "第3層：想一想：海邊的空氣和乾燥的室內，哪裡不一樣？"
  ],
  "explanation": "鐵接觸到水和空氣就會慢慢生鏽。海邊空氣潮溼，海風還帶著鹽分，鐵欄杆更容易生鏽。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-013",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1031,
  "source_ref": "翰林 四上 自然 三、物質變變變（3-1 影響物質變化的因素）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INd-Ⅱ-1",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱 INd-Ⅱ-1（國教署自然科學領綱 PDF 第 21 頁）",
  "explain_source": "衛生福利部食品藥物管理署 食藥好文網〈冷凍≠萬年不壞！掌握低溫宅配食品保存與解凍技巧，安心享用送入口！〉（發布日期 2025-09-09）：「低於7°C：微生物繁殖速度明顯下降，冷藏儲存有助延緩腐敗。」https://www.fda.gov.tw/TC/siteListContent.aspx?sid=13694&id=51248 （2026-11-20 查詢）；國教署自然科學領綱 INe-Ⅱ-2「溫度會影響……物質燃燒、生鏽、發酵等現象」（PDF 第 23 頁）",
  "beyond_curriculum": false,
  "concept": "SC4-change-factor",
  "variant_group": "SC4-change-factor",
  "level": 2,
  "type": "choice",
  "scene": "媽媽把吃不完的飯菜放進冰箱。",
  "stem": "這樣做的主要原因是什麼？",
  "options": [
   "冰箱會讓飯菜變得更熱",
   "低溫讓食物比較慢腐壞",
   "冰箱裡的燈比較亮",
   "冰箱會讓飯菜變多"
  ],
  "answer": 1,
  "option_tags": [
   "opposite",
   "ok",
   "unrelated",
   "magic"
  ],
  "option_why": [
   "冰箱是讓食物變冷，不是變熱。",
   null,
   "放冰箱和亮不亮沒有關係。",
   "放冰箱不會讓飯菜變多。"
  ],
  "hints": [
   "第1層：先想一想：飯菜放在桌上太久，會變成什麼樣子？",
   "第2層：冰箱裡面和廚房桌上，有什麼不一樣？",
   "第3層：夏天的飯菜放在桌上，和放在冰箱裡，哪一個比較快壞掉？"
  ],
  "explanation": "溫度會影響食物腐壞的快慢。冰箱溫度低，可以讓食物比較慢腐壞。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-014",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1031,
  "source_ref": "翰林 四上 自然 三、物質變變變（3-1 影響物質變化的因素）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INd-Ⅱ-1",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱 INd-Ⅱ-1（國教署自然科學領綱 PDF 第 21 頁）",
  "explain_source": "國教署自然科學領綱 INe-Ⅲ-2（生鏽和溫度、水、空氣等有關，PDF 第 23 頁）、INa-Ⅱ-4（形態因溫度改變，PDF 第 19 頁）；食藥署〈冷凍≠萬年不壞！〉（2025-09-09）：「冷凍確實能延緩微生物生長，降低食品腐敗速度」https://www.fda.gov.tw/TC/siteListContent.aspx?sid=13694&id=51248 （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SC4-change-factor",
  "variant_group": "SC4-change-factor",
  "level": 3,
  "type": "multi",
  "scene": "阿咕要找出「哪些因素會影響物質變化」。",
  "stem": "下面哪些配對是合理的？（可以選不只一個）",
  "options": [
   "冰塊融化——溫度升高",
   "麵包發霉——放在冷凍庫",
   "紙張燃燒——泡在水裡",
   "鐵窗生鏽——接觸水和空氣"
  ],
  "answer": [
   0,
   3
  ],
  "option_tags": [
   "ok",
   "opposite",
   "opposite",
   "ok"
  ],
  "option_why": [
   null,
   "冷凍庫溫度低，麵包反而不容易發霉。",
   "泡在水裡的紙很難燒起來。",
   null
  ],
  "hints": [
   "第1層：一組一組想想看合不合理。",
   "第2層：一組一組想：這個條件真的會讓它發生這種變化嗎？",
   "第3層：想不出來時，回想生活中有沒有看過這樣的事。"
  ],
  "explanation": "溫度升高會讓冰塊融化；鐵接觸水和空氣會生鏽。冷凍會讓麵包不容易發霉，泡水的紙也很難燃燒。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-015",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1031,
  "source_ref": "翰林 四上 自然 三、物質變變變（3-1 影響物質變化的因素）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INd-Ⅱ-1",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱 INd-Ⅱ-1（國教署自然科學領綱 PDF 第 21 頁）",
  "explain_source": "國教署自然科學領綱 INe-Ⅲ-2「……生鏽……這些改變有些會和溫度、水、空氣、光等有關。」（PDF 第 23 頁，2026-11-20 下載抽字；屬第三學習階段，本題只用到「生鏽和水有關」）；大鄉國小 111 學年計畫 3-1 活動二「鐵窗生鏽」https://course.cyc.edu.tw/upfile/course111/sub1/15090011163591892.pdf",
  "beyond_curriculum": false,
  "concept": "SC4-change-factor",
  "variant_group": "SC4-change-factor",
  "level": 3,
  "type": "choice",
  "scene": "阿哲的腳踏車放在戶外淋雨，鏈條生鏽了；放在屋裡的那一臺沒有生鏽。",
  "stem": "想讓腳踏車不容易生鏽，哪一個做法最好？",
  "options": [
   "放在戶外天天淋雨",
   "停在屋簷下並擦乾",
   "每天在鏈條上潑水",
   "用溼毛巾一直包著"
  ],
  "answer": 1,
  "option_tags": [
   "more-water",
   "ok",
   "more-water",
   "more-water"
  ],
  "option_why": [
   "淋雨會讓鐵更容易生鏽。",
   null,
   "潑水讓鏈條更溼，更容易生鏽。",
   "溼毛巾會讓鐵一直接觸水。"
  ],
  "hints": [
   "第1層：兩臺腳踏車哪裡不一樣？",
   "第2層：一臺淋雨，一臺沒有。",
   "第3層：一個一個看選項：鏈條最後是溼的還是乾的？"
  ],
  "explanation": "鐵接觸水和空氣容易生鏽。腳踏車停在屋簷下，淋溼了就擦乾，可以減少生鏽。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-016",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1031,
  "source_ref": "翰林 四上 自然 三、物質變變變（3-1 影響物質變化的因素）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INd-Ⅱ-1",
  "curriculum_code_also": [
   "自然:pe-Ⅱ-1"
  ],
  "explain_status": "secondary",
  "explain_page": "課綱 pe-Ⅱ-1（PDF 第 16 頁）",
  "explain_source": "一次只改變一個因素的比較方法：依課綱 pe-Ⅱ-1「能了解一個因素改變可能造成的影響」推論；課程計畫把它放在 3-2",
  "beyond_curriculum": false,
  "concept": "SC4-change-fair-test",
  "variant_group": "SC4-change-fair",
  "level": 3,
  "type": "choice",
  "scene": "阿咕想知道「溫度」會不會影響冰塊融化的快慢，準備了兩個一樣大的冰塊。",
  "stem": "其他條件都一樣時，兩個冰塊應該怎麼放？",
  "options": [
   "一個放溫水裡，一個放冷水裡",
   "一個放盤子，一個握在手上",
   "一個大一個小，放同一個地方",
   "兩個都放進冷凍庫裡"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "two-factors",
   "wrong-factor",
   "no-difference"
  ],
  "option_why": [
   null,
   "握在手上會碰到手，不只溫度不同。",
   "大小不一樣，比的就不是溫度了。",
   "兩個都一樣冷，看不出溫度的影響。"
  ],
  "hints": [
   "第1層：要比較的是溫度。",
   "第2層：只有溫度不一樣，其他都要相同。",
   "第3層：哪個選項只改變溫度？"
  ],
  "explanation": "要知道溫度的影響，只改變溫度一個條件：兩杯水一樣多，一杯溫、一杯冷，冰塊大小也相同，比較才公平。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-017",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1031,
  "source_ref": "翰林 四上 自然 三、物質變變變（3-1 影響物質變化的因素）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INd-Ⅱ-1",
  "curriculum_code_also": [
   "自然:pe-Ⅱ-1"
  ],
  "explain_status": "secondary",
  "explain_page": "課綱 pe-Ⅱ-1（PDF 第 16 頁）",
  "explain_source": "一次只改變一個因素的比較方法：依課綱 pe-Ⅱ-1「能了解一個因素改變可能造成的影響」推論；課程計畫把它放在 3-2",
  "beyond_curriculum": false,
  "concept": "SC4-change-fair-test",
  "variant_group": "SC4-change-fair",
  "level": 4,
  "type": "choice",
  "scene": "阿哲把一根鐵釘放在溼紙巾上，另一根放在乾紙巾上，兩根放在同一個盤子裡。",
  "stem": "阿哲想知道的是哪一個因素對生鏽的影響？",
  "options": [
   "溫度",
   "水",
   "光線",
   "鐵釘的長短"
  ],
  "answer": 1,
  "option_tags": [
   "not-changed",
   "ok",
   "not-changed",
   "not-changed"
  ],
  "option_why": [
   "兩根鐵釘放在一起，溫度一樣。",
   null,
   "題目沒有改變光線。",
   "兩根鐵釘一樣，長短沒有改變。"
  ],
  "hints": [
   "第1層：兩根鐵釘哪裡不一樣？",
   "第2層：一根溼溼的，一根乾乾的。",
   "第3層：改變的就是要研究的因素。"
  ],
  "explanation": "阿哲只改變了「有沒有水」，其他條件都相同，所以他研究的是水對鐵釘生鏽的影響。",
  "image_prompt": null,
  "uses": [],
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-018",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1031,
  "source_ref": "翰林 四上 自然 三、物質變變變（3-1 影響物質變化的因素）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INd-Ⅱ-2",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱 INd-Ⅱ-2（國教署自然科學領綱 PDF 第 21 頁）",
  "explain_source": "嘉義縣大鄉國小 111 學年四上自然課程計畫 3-1 活動一、二 https://course.cyc.edu.tw/upfile/course111/sub1/15090011163591892.pdf ；南投縣春陽國小 112 學年 https://cwps.ntct.edu.tw/var/file/163/1163/img/4630/894966574.pdf （2026-11-20 下載抽字）",
  "beyond_curriculum": false,
  "concept": "SC4-change-measure",
  "variant_group": "SC4-change-fair",
  "level": 2,
  "type": "choice",
  "scene": "阿咕想知道冰塊放在桌上多久會完全融化。",
  "stem": "他應該用什麼工具來記錄時間？",
  "options": [
   "計時器",
   "直尺",
   "放大鏡",
   "指北針"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "wrong-tool",
   "wrong-tool",
   "wrong-tool"
  ],
  "option_why": [
   null,
   "直尺是量長度的。",
   "放大鏡是看小東西的。",
   "指北針是找方向的。"
  ],
  "hints": [
   "第1層：要量的是什麼？",
   "第2層：是「多久」。",
   "第3層：量時間要用什麼工具？"
  ],
  "explanation": "物質的改變情形可以用工具測量。要知道冰塊多久融化，可以用計時器記錄時間。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-019",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1031,
  "source_ref": "翰林 四上 自然 三、物質變變變（3-1 影響物質變化的因素）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INd-Ⅱ-2",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱 INd-Ⅱ-2（國教署自然科學領綱 PDF 第 21 頁）",
  "explain_source": "讀紀錄、計算（題中數字為虛構，非實際實驗）",
  "beyond_curriculum": false,
  "concept": "SC4-change-measure",
  "variant_group": "SC4-change-speed",
  "level": 3,
  "type": "number",
  "scene": "阿咕記錄：太陽下的冰塊 15 分鐘融化完，冷氣房裡的冰塊 40 分鐘融化完。（虛構數字）",
  "stem": "冷氣房裡的冰塊比太陽下的多花了幾分鐘？",
  "options": [],
  "answer": 25,
  "option_tags": null,
  "option_why": null,
  "unit_label": "分鐘",
  "wrong_why": {
   "40": "40 是冷氣房的時間，還要減掉 15。",
   "55": "問「多花幾分鐘」要用減法，不是加法。"
  },
  "hints": [
   "第1層：題目問「多花幾分鐘」。",
   "第2層：要比較兩個時間差多少。",
   "第3層：「多花幾分鐘」要用比較長的時間，減掉比較短的時間。"
  ],
  "explanation": "40－15＝25，冷氣房裡的冰塊多花了 25 分鐘。溫度比較低，冰塊融化得比較慢。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-020",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1031,
  "source_ref": "翰林 四上 自然 三、物質變變變（3-1 影響物質變化的因素）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INd-Ⅱ-1",
  "curriculum_code_also": [
   "自然:an-Ⅱ-1"
  ],
  "explain_status": "verified",
  "explain_page": "課綱 an-Ⅱ-1（PDF 第 18 頁）",
  "explain_source": "嘉義縣大鄉國小 111 學年四上自然課程計畫 3-1 活動一、二 https://course.cyc.edu.tw/upfile/course111/sub1/15090011163591892.pdf ；南投縣春陽國小 112 學年 https://cwps.ntct.edu.tw/var/file/163/1163/img/4630/894966574.pdf （2026-11-20 下載抽字）",
  "beyond_curriculum": false,
  "concept": "SC4-change-question",
  "variant_group": "SC4-change-example",
  "level": 2,
  "type": "choice",
  "scene": "阿咕發現同樣的冰塊，放在太陽下比放在樹蔭下融化得快。",
  "stem": "他可以提出哪一個問題來探究？",
  "options": [
   "冰塊是哪一家工廠做的？",
   "溫度會影響融化快慢嗎？",
   "冰塊吃起來甜不甜呢？",
   "樹蔭下面有幾隻螞蟻？"
  ],
  "answer": 1,
  "option_tags": [
   "off-topic",
   "ok",
   "off-topic",
   "off-topic"
  ],
  "option_why": [
   "這和融化快慢沒有關係。",
   null,
   "甜不甜不是這次觀察的重點。",
   "螞蟻和冰塊融化快慢無關。"
  ],
  "hints": [
   "第1層：阿咕發現了什麼不一樣？",
   "第2層：太陽下和樹蔭下，哪裡不同？",
   "第3層：好問題要能用實驗找答案，而且和阿咕看到的不同有關。"
  ],
  "explanation": "科學探究從問題開始。阿咕看到太陽下融化得快，可以問「溫度會不會影響冰塊融化的快慢？」再做實驗找答案。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-021",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1031,
  "source_ref": "翰林 四上 自然 三、物質變變變（3-1 影響物質變化的因素）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INd-Ⅱ-1",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱 INd-Ⅱ-1（國教署自然科學領綱 PDF 第 21 頁）",
  "explain_source": "嘉義縣大鄉國小 111 學年四上自然課程計畫 3-1 活動一、二 https://course.cyc.edu.tw/upfile/course111/sub1/15090011163591892.pdf ；南投縣春陽國小 112 學年 https://cwps.ntct.edu.tw/var/file/163/1163/img/4630/894966574.pdf （2026-11-20 下載抽字）",
  "beyond_curriculum": false,
  "concept": "SC4-change-example",
  "variant_group": "SC4-change-example",
  "level": 1,
  "type": "choice",
  "scene": "阿哲拿一張白紙，把它撕成好幾片。",
  "stem": "撕開的紙片還是不是紙？",
  "options": [
   "還是紙，形狀變了",
   "變成了一塊木頭",
   "全部變成了水",
   "紙就消失不見了"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "magic",
   "magic",
   "disappear"
  ],
  "option_why": [
   null,
   "撕紙不會讓紙變回木頭。",
   "撕紙不會讓紙變成水。",
   "紙片還在，只是變小片。"
  ],
  "hints": [
   "第1層：看看撕下來的是什麼。",
   "第2層：紙片摸起來還是紙嗎？",
   "第3層：想一想：撕成小片和燒成灰，哪裡不一樣？"
  ],
  "explanation": "把紙撕開，紙片還是紙，只是形狀和大小改變了；這和燒成灰不一樣。",
  "image_prompt": null,
  "uses": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-03-022",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "三、物質變變變",
  "node": 1031,
  "source_ref": "翰林 四上 自然 三、物質變變變（3-1 影響物質變化的因素）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INd-Ⅱ-1",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱 INd-Ⅱ-1（國教署自然科學領綱 PDF 第 21 頁）",
  "explain_source": "嘉義縣大鄉國小 111 學年四上自然課程計畫 3-1 活動一、二 https://course.cyc.edu.tw/upfile/course111/sub1/15090011163591892.pdf ；南投縣春陽國小 112 學年 https://cwps.ntct.edu.tw/var/file/163/1163/img/4630/894966574.pdf （2026-11-20 下載抽字）",
  "beyond_curriculum": false,
  "concept": "SC4-change-reversible",
  "variant_group": "SC4-change-reversible",
  "level": 4,
  "type": "multi",
  "scene": "阿咕整理這次學到的事，寫了四句話。",
  "stem": "下面哪些說法正確？（可以選不只一個）",
  "options": [
   "所有變化都可以變回原樣",
   "物質的變化有快有慢",
   "有些變化可以回復，有些不能",
   "物質放著永遠不會改變"
  ],
  "answer": [
   1,
   2
  ],
  "option_tags": [
   "all-reversible",
   "ok",
   "ok",
   "no-change"
  ],
  "option_why": [
   "紙燒成灰、蛋煮熟就不能變回原樣。",
   null,
   null,
   "鐵會生鏽、食物會腐壞，物質會改變。"
  ],
  "hints": [
   "第1層：一句一句檢查。",
   "第2層：想想燒紙和融冰的差別。",
   "第3層：鐵放久了會怎麼樣？"
  ],
  "explanation": "物質受到外在因素影響可能會改變，改變有快有慢，有些可以回復，有些則不能。",
  "image_prompt": null,
  "uses": [],
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1041-001",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-1 家鄉的多元飲食文化",
  "node": 1041,
  "source_ref": "翰林 四上 社會 4-1 家鄉的多元飲食文化（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 Bc-Ⅱ-1",
   "社會 Aa-Ⅱ-2"
  ],
  "explain_status": "verified",
  "explain_source": "教育部臺灣客語辭典「粄條」：用在來米磨成漿，蒸製成薄片後，切成條狀的食品 https://hakkadict.moe.edu.tw/search_result/?id=2384 （2026-11-20 查詢）；內政部移民署 新住民全球新聞網〈越南河粉 Phở 的家鄉味〉：臺灣賣的河粉為配合臺灣客人口味，湯頭較香、配料較多 https://news.immigration.gov.tw/Column/Detail/84ABB673-3409-4B20-9537-C0D10E544BDB?lang=TW （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SO4-food-diverse",
  "variant_group": "SO4-food-diverse",
  "level": 1,
  "type": "choice",
  "scene": "阿咕到臺東的市場逛，發現各攤賣的料理都不一樣。",
  "stem": "關於飲食文化，哪一句話正確？",
  "options": [
   "全世界的人都吃一樣的東西",
   "飲食習慣永遠不會改變",
   "只有自己家鄉的菜才好吃",
   "不同地區、族群的飲食各有特色"
  ],
  "answer": 3,
  "option_tags": [
   "all-same",
   "no-change",
   "bias",
   "ok"
  ],
  "option_why": [
   "各地的飲食習慣並不相同。",
   "飲食會因文化交流而改變。",
   "這是偏見，各地料理都有特色。",
   ""
  ],
  "hints": [
   "第1層：阿咕看到的料理一樣嗎？",
   "第2層：想一想你去過的地方，那裡賣的東西和你家附近一樣嗎？",
   "第3層：想一想：住在山上和住在海邊的人，常吃的東西會一樣嗎？"
  ],
  "explanation": "不同地區、族群有不同的飲食習慣，各有特色；飲食也會因為文化交流而改變。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1041-002",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-1 家鄉的多元飲食文化",
  "node": 1041,
  "source_ref": "翰林 四上 社會 4-1 家鄉的多元飲食文化（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1b-Ⅱ-1",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "explain_source": "國家教育研究院 十二年國教課綱社會領域 Ab-Ⅱ-1「居民的生活方式與空間利用，和其居住地方的自然、人文環境相互影響。」（PDF 第 18 頁）https://www.naer.edu.tw/upload/1/16/doc/819/十二年國民基本教育課程綱要國民中小學暨普通型高級中等校-社會領域.pdf （條文依出題說明第四節逐字引用，2026-11-20）",
  "beyond_curriculum": false,
  "concept": "SO4-food-env",
  "variant_group": "SO4-food-env",
  "level": 2,
  "type": "multi",
  "scene": "阿哲問：「為什麼各地的人愛吃的東西不一樣？」",
  "stem": "下面哪些可能是原因？（可以選不只一個）",
  "options": [
   "衣服的顏色",
   "當地的氣候",
   "當地生產的作物",
   "當地的生活習慣"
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
   "衣服的顏色和吃什麼沒有關係。",
   "",
   "",
   ""
  ],
  "hints": [
   "第1層：想一想，食材從哪裡來？",
   "第2層：同一道菜，為什麼有的地方常吃，有的地方很少吃？",
   "第3層：一個一個問自己：這件事會不會讓當地人種的、買的、吃的不一樣？"
  ],
  "explanation": "飲食特色和當地的氣候、生產的作物和生活習慣有關；衣服的顏色和飲食無關。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1041-003",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-1 家鄉的多元飲食文化",
  "node": 1041,
  "source_ref": "翰林 四上 社會 4-1 家鄉的多元飲食文化（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1b-Ⅱ-1",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "explain_source": "教育部臺灣客語辭典「粄條」：用在來米磨成漿，蒸製成薄片後，切成條狀的食品 https://hakkadict.moe.edu.tw/search_result/?id=2384 （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SO4-food-env",
  "variant_group": "SO4-food-env",
  "level": 1,
  "type": "choice",
  "scene": "池上有一大片稻田。臺灣種了很多稻米，所以有許多用米做的食物。",
  "stem": "下面哪一種食物是用米做的？",
  "options": [
   "水餃皮",
   "饅頭",
   "麵包",
   "粄條"
  ],
  "answer": 3,
  "option_tags": [
   "flour",
   "flour",
   "flour",
   "ok"
  ],
  "option_why": [
   "水餃皮是用麵粉做的。",
   "饅頭是用麵粉做的。",
   "麵包是用麵粉做的。",
   ""
  ],
  "hints": [
   "第1層：四種食物，各是用什麼粉或什麼漿做的？",
   "第2層：米磨碎加水會變成米漿；小麥磨碎是麵粉。",
   "第3層：想一想：哪一種是用米漿蒸出來的？"
  ],
  "explanation": "粄條是把在來米磨成米漿，蒸成薄片再切成條；饅頭、麵包、水餃皮都是用麵粉做的。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1041-004",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-1 家鄉的多元飲食文化",
  "node": 1041,
  "source_ref": "翰林 四上 社會 4-1 家鄉的多元飲食文化（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1b-Ⅱ-1",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "explain_source": "國家教育研究院 社會領綱 Ab-Ⅱ-1「居民的生活方式與空間利用，和其居住地方的自然、人文環境相互影響。」（PDF 第 18 頁，2026-11-20）",
  "beyond_curriculum": false,
  "concept": "SO4-food-env",
  "variant_group": "SO4-food-env",
  "level": 2,
  "type": "choice",
  "scene": "阿咕住在臺東海邊的漁港旁，家裡的餐桌上常常有魚。",
  "stem": "這和下面哪一個原因最有關係？",
  "options": [
   "住家附近容易取得海產",
   "魚是唯一的食物",
   "海邊不能種任何東西",
   "大家都不喜歡吃菜"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "overgeneral",
   "overgeneral",
   "unrelated"
  ],
  "option_why": [
   "",
   "海邊的人也吃米飯、蔬菜等食物。",
   "海邊也有農田，不是什麼都不能種。",
   "這和喜不喜歡吃菜無關。"
  ],
  "hints": [
   "第1層：漁港是什麼地方？",
   "第2層：漁船會帶回什麼？",
   "第3層：想一想：阿咕家如果搬到山上，餐桌上的菜會一樣嗎？"
  ],
  "explanation": "住在漁港附近容易取得新鮮海產，所以常吃魚。居住地方的自然環境會影響飲食。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1041-005",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-1 家鄉的多元飲食文化",
  "node": 1041,
  "source_ref": "翰林 四上 社會 4-1 家鄉的多元飲食文化（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 Bc-Ⅱ-1"
  ],
  "explain_status": "secondary",
  "explain_source": "教育部臺灣客語辭典「粄條」：用在來米磨成漿，蒸製成薄片後，切成條狀的食品；例句「去到新埔、美濃這些客家莊，沒有吃上幾碗粄條怎麼行？」https://hakkadict.moe.edu.tw/search_result/?id=2384 （2026-11-20 查詢）；竹筒飯：《重編國語辭典修訂本》「一種米食。將米置於竹筒內蒸熟」；「和原住民族有關」只有課本整理（民間部落格〈家鄉的多元飲食文化〉「原住民族的竹筒飯」https://acerksy.pixnet.net/blog/post/222254143 ），原引用的文化部國家文化記憶庫頁面 2026-11-20 已經打不開（404）；內政部移民署 新住民全球新聞網〈越南河粉 Phở 的家鄉味〉（2025-11-29）https://news.immigration.gov.tw/Column/Detail/84ABB673-3409-4B20-9537-C0D10E544BDB?lang=TW （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SO4-food-rice",
  "variant_group": "SO4-food-rice",
  "level": 3,
  "type": "multi",
  "scene": "阿咕整理「同樣是米，做法不一樣」的筆記。",
  "stem": "下面哪些說法正確？（可以選不只一個）",
  "options": [
   "粄條是客家莊常見的米食",
   "麵包是用米磨成米漿蒸出來的",
   "竹筒飯是和原住民族有關的米食",
   "河粉是新住民帶來的越南家鄉味之一"
  ],
  "answer": [
   0,
   2,
   3
  ],
  "option_tags": [
   "ok",
   "flour",
   "ok",
   "ok"
  ],
  "option_why": [
   "",
   "麵包是用麵粉烤出來的，不是米漿蒸的。",
   "",
   ""
  ],
  "hints": [
   "第1層：一句一句想想看是不是米做的。",
   "第2層：米做的食物，常常是蒸、煮，或先磨成米漿。",
   "第3層：一句一句想：這種食物的主要材料真的是米嗎？做法對嗎？"
  ],
  "explanation": "粄條、竹筒飯、河粉都是米做的料理，分別和客家、原住民族、越南新住民的飲食有關；麵包是用麵粉做的。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1041-006",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-1 家鄉的多元飲食文化",
  "node": 1041,
  "source_ref": "翰林 四上 社會 4-1 家鄉的多元飲食文化（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 Bc-Ⅱ-1"
  ],
  "explain_status": "verified",
  "explain_source": "教育部臺灣客語辭典「粄條」：用在來米磨成漿，蒸製成薄片後，切成條狀 https://hakkadict.moe.edu.tw/search_result/?id=2384 ；《重編國語辭典修訂本》「竹筒飯」：一種米食，將米置於竹筒內蒸熟（萌典 https://www.moedict.tw/ ）；客語辭典「粄條」的國語對應詞列「粄條、粿條、河粉」；內政部移民署〈越南河粉 Phở 的家鄉味〉https://news.immigration.gov.tw/Column/Detail/84ABB673-3409-4B20-9537-C0D10E544BDB?lang=TW （以上 2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SO4-food-rice",
  "variant_group": "SO4-food-rice",
  "level": 2,
  "type": "choice",
  "scene": "阿哲吃過粄條、竹筒飯和越南河粉。",
  "stem": "這三種食物有什麼共同點？",
  "options": [
   "都是用麵粉做的",
   "做法完全一樣",
   "都是冰涼的甜點",
   "主要材料都是米"
  ],
  "answer": 3,
  "option_tags": [
   "flour",
   "same-way",
   "unrelated",
   "ok"
  ],
  "option_why": [
   "這三種都是米做的，不是麵粉。",
   "有的蒸成薄片，有的裝進竹筒煮熟。",
   "它們都不是甜點。",
   ""
  ],
  "hints": [
   "第1層：想想它們是用什麼做成的。",
   "第2層：先不管做法和味道，想想它們一開始是什麼東西。",
   "第3層：把三種食物的材料寫下來，看看哪一樣三種都有。"
  ],
  "explanation": "粄條、竹筒飯、河粉的主要材料都是米，但各族群做法和風味不同，這就是飲食文化的多元。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1041-007",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-1 家鄉的多元飲食文化",
  "node": 1041,
  "source_ref": "翰林 四上 社會 4-1 家鄉的多元飲食文化（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 Bc-Ⅱ-1"
  ],
  "explain_status": "verified",
  "explain_source": "教育部臺灣客語辭典「粄條」：用在來米磨成漿，蒸製成薄片後，切成條狀的食品 https://hakkadict.moe.edu.tw/search_result/?id=2384 （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SO4-food-rice",
  "variant_group": "SO4-food-rice",
  "level": 3,
  "type": "order",
  "scene": "阿咕到客家莊參觀做粄條。",
  "stem": "把做粄條的步驟依照先後排好。",
  "options": [
   "切成一條一條",
   "把米磨成米漿",
   "蒸成一大張薄片"
  ],
  "answer": [
   1,
   2,
   0
  ],
  "option_tags": null,
  "option_why": null,
  "hints": [
   "第1層：先要把米變成什麼？",
   "第2層：水水的米漿，要怎樣才會變成一整張？",
   "第3層：想像自己在廚房一步一步做，哪一步一定要等前一步做完？"
  ],
  "explanation": "依教育部臺灣客語辭典：粄條是把在來米磨成米漿，蒸成薄片後，再切成條狀。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1041-008",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-1 家鄉的多元飲食文化",
  "node": 1041,
  "source_ref": "翰林 四上 社會 4-1 家鄉的多元飲食文化（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 Bc-Ⅱ-1",
   "社會 Aa-Ⅱ-2"
  ],
  "explain_status": "verified",
  "explain_source": "教育部臺灣客語辭典「桔醬」：用金桔製成，為客家人特有的沾醬之一 https://hakkadict.moe.edu.tw/search_result/?id=141 （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SO4-food-diverse",
  "variant_group": "SO4-food-diverse",
  "level": 2,
  "type": "choice",
  "scene": "客家餐廳的桌上有一小碟黃黃的沾醬，吃起來酸酸的。",
  "stem": "這種客家沾醬，主要是用哪一種水果做的？",
  "options": [
   "西瓜",
   "香蕉",
   "金橘",
   "葡萄"
  ],
  "answer": 2,
  "option_tags": [
   "fruit-other",
   "fruit-other",
   "ok",
   "fruit-other"
  ],
  "option_why": [
   "西瓜不酸，也不是做這種醬的材料。",
   "香蕉不酸，不是做這種醬的材料。",
   "",
   "葡萄常做果汁，不是這種沾醬。"
  ],
  "hints": [
   "第1層：這種醬吃起來酸酸的。",
   "第2層：這種水果小小圓圓、黃黃的。",
   "第3層：這種水果小小一顆，吃起來和檸檬一樣酸。"
  ],
  "explanation": "桔醬是用金橘（也常寫成「金桔」）做成的沾醬，是客家人特有的沾醬之一，吃起來酸酸的。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1041-009",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-1 家鄉的多元飲食文化",
  "node": 1041,
  "source_ref": "翰林 四上 社會 4-1 家鄉的多元飲食文化（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1b-Ⅱ-1",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "secondary",
  "explain_source": "課本範圍依民間部落格〈家鄉的多元飲食文化〉（標 115 版）整理：米漢堡、披薩加臺灣食材、韓國泡菜、尊重的態度 https://acerksy.pixnet.net/blog/post/222254143 （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SO4-food-preserve",
  "variant_group": "SO4-food-preserve",
  "level": 2,
  "type": "choice",
  "scene": "冬天以前，有些地方的人會把大白菜用鹽醃成泡菜。",
  "stem": "把蔬菜醃起來，最主要的好處是什麼？",
  "options": [
   "讓蔬菜長得更大更高",
   "讓食物可以保存比較久",
   "讓蔬菜變回小小種子",
   "讓蔬菜變成甜甜水果"
  ],
  "answer": 1,
  "option_tags": [
   "unrelated",
   "ok",
   "magic",
   "magic"
  ],
  "option_why": [
   "醃過的菜不會再長大。",
   "",
   "醃菜不會變回種子。",
   "醃過還是蔬菜，不會變水果。"
  ],
  "hints": [
   "第1層：冬天比較難種出新鮮蔬菜。",
   "第2層：蔬菜用鹽醃過以後，和新鮮的有什麼不一樣？",
   "第3層：想一想：冬天以前醃好的菜，是要留到什麼時候吃？"
  ],
  "explanation": "用鹽醃漬可以讓食物保存比較久，冬天也有菜可以吃，這和當地的氣候有關。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1041-010",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-1 家鄉的多元飲食文化",
  "node": 1041,
  "source_ref": "翰林 四上 社會 4-1 家鄉的多元飲食文化（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1b-Ⅱ-1",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "secondary",
  "explain_source": "課本範圍依民間部落格〈家鄉的多元飲食文化〉（標 115 版）整理：米漢堡、披薩加臺灣食材、韓國泡菜、尊重的態度 https://acerksy.pixnet.net/blog/post/222254143 （2026-11-20 查詢）；一般生活常識（推論），沒有附官方原文",
  "beyond_curriculum": false,
  "concept": "SO4-food-preserve",
  "variant_group": "SO4-food-preserve",
  "level": 3,
  "type": "multi",
  "scene": "阿咕在廚房找「醃漬食品」。",
  "stem": "下面哪些是醃漬食品？（可以選不只一個）",
  "options": [
   "剛切好的西瓜",
   "泡菜",
   "剛煮好的白飯",
   "醃蘿蔔"
  ],
  "answer": [
   1,
   3
  ],
  "option_tags": [
   "fresh",
   "ok",
   "fresh",
   "ok"
  ],
  "option_why": [
   "剛切好的西瓜是新鮮水果。",
   "",
   "剛煮好的白飯沒有醃過。",
   ""
  ],
  "hints": [
   "第1層：醃漬是用鹽或醬把食物醃起來。",
   "第2層：想一想，哪些是用鹽處理過、可以放很久的？",
   "第3層：一個一個想：它有沒有先用鹽或醬醃過？"
  ],
  "explanation": "泡菜、醃蘿蔔是用鹽醃漬保存的食物；剛切好的西瓜、剛煮好的白飯不是醃漬食品。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1041-011",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-1 家鄉的多元飲食文化",
  "node": 1041,
  "source_ref": "翰林 四上 社會 4-1 家鄉的多元飲食文化（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 2c-Ⅱ-1",
   "社會 Aa-Ⅱ-2"
  ],
  "explain_status": "verified",
  "explain_source": "國家教育研究院 社會領綱 2c-Ⅱ-1「省思個人的生活習慣與在群體中的角色扮演，尊重人我差異，避免對他人產生偏見。」（PDF 第 11 頁）；Aa-Ⅱ-2「不同群體（可包括年齡、性別、族群、階層、職業、區域或身心特質等）應受到理解、尊重與保護，並避免偏見。」（PDF 第 18 頁）（2026-11-20）",
  "beyond_curriculum": false,
  "concept": "SO4-food-respect",
  "variant_group": "SO4-food-respect",
  "level": 1,
  "type": "choice",
  "scene": "同學帶了家鄉的特別料理來分享，阿哲從來沒吃過。",
  "stem": "阿哲怎麼做比較好？",
  "options": [
   "大聲說好奇怪",
   "先嘗一點，說謝謝",
   "把料理推開",
   "叫大家都不要吃"
  ],
  "answer": 1,
  "option_tags": [
   "bias",
   "ok",
   "rude",
   "bias"
  ],
  "option_why": [
   "這樣會讓同學難過，不尊重。",
   "",
   "推開別人的料理很不禮貌。",
   "這是對別人飲食的偏見。"
  ],
  "hints": [
   "第1層：同學是好意分享。",
   "第2層：想一想：如果是你帶家鄉的料理來，你希望同學怎麼做？",
   "第3層：一個一個看選項，同學看到會有什麼感覺？"
  ],
  "explanation": "遇到不熟悉的料理，可以先嘗一點，並謝謝對方分享，這是尊重不同飲食文化的態度。如果有不能吃的東西，有禮貌的說明並道謝也很好。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1041-012",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-1 家鄉的多元飲食文化",
  "node": 1041,
  "source_ref": "翰林 四上 社會 4-1 家鄉的多元飲食文化（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 2c-Ⅱ-1",
   "社會 Aa-Ⅱ-2"
  ],
  "explain_status": "verified",
  "explain_source": "國家教育研究院 社會領綱 2c-Ⅱ-1「……尊重人我差異，避免對他人產生偏見。」（PDF 第 11 頁）；Aa-Ⅱ-2「不同群體……應受到理解、尊重與保護，並避免偏見。」（PDF 第 18 頁）（2026-11-20）",
  "beyond_curriculum": false,
  "concept": "SO4-food-respect",
  "variant_group": "SO4-food-respect",
  "level": 2,
  "type": "choice",
  "scene": "阿咕嘗了一口很辣的料理，覺得自己吃不習慣。",
  "stem": "阿咕怎麼說最恰當？",
  "options": [
   "「這是我吃過最難吃的菜！」",
   "「這種菜好奇怪，我才不吃。」",
   "「謝謝，這個口味我還不太習慣。」",
   "「你們家的菜每一道都很怪。」"
  ],
  "answer": 2,
  "option_tags": [
   "rude",
   "bias",
   "ok",
   "bias"
  ],
  "option_why": [
   "直接說難吃會讓人難過。",
   "說很奇怪是在批評別人的飲食。",
   "",
   "這是對別人的偏見。"
  ],
  "hints": [
   "第1層：不喜歡也可以有禮貌的說。",
   "第2層：說的是自己的感覺，不是批評料理。",
   "第3層：說之前想一想：對方聽到這句話，會不會難過？"
  ],
  "explanation": "不喜歡某種口味時，可以委婉的說「不太習慣」，不批評別人的料理，這就是尊重。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1041-013",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-1 家鄉的多元飲食文化",
  "node": 1041,
  "source_ref": "翰林 四上 社會 4-1 家鄉的多元飲食文化（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 2c-Ⅱ-1",
   "社會 Aa-Ⅱ-2"
  ],
  "explain_status": "verified",
  "explain_source": "國家教育研究院 社會領綱 2c-Ⅱ-1「……尊重人我差異，避免對他人產生偏見。」（PDF 第 11 頁）；Aa-Ⅱ-2「不同群體……應受到理解、尊重與保護，並避免偏見。」（PDF 第 18 頁）（2026-11-20）",
  "beyond_curriculum": false,
  "concept": "SO4-food-respect",
  "variant_group": "SO4-food-respect",
  "level": 3,
  "type": "multi",
  "scene": "班上舉辦「家鄉美食分享會」。",
  "stem": "下面哪些做法表示尊重不同的飲食文化？（可以選不只一個）",
  "options": [
   "仔細聽同學介紹料理的由來",
   "笑別人的料理很奇怪",
   "不喜歡的口味，有禮貌的說不習慣",
   "只肯吃自己家的菜，還批評別人"
  ],
  "answer": [
   0,
   2
  ],
  "option_tags": [
   "ok",
   "bias",
   "ok",
   "bias"
  ],
  "option_why": [
   "",
   "嘲笑別人的料理是不尊重。",
   "",
   "批評別人的飲食是偏見。"
  ],
  "hints": [
   "第1層：想一想：什麼樣的做法，會讓分享的人覺得開心？",
   "第2層：如果你是介紹料理的人，你希望大家怎麼做？",
   "第3層：哪些做法會讓同學難過？"
  ],
  "explanation": "仔細聽同學介紹、不喜歡也有禮貌的表達，都是尊重；嘲笑或批評別人的料理是偏見。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1041-014",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-1 家鄉的多元飲食文化",
  "node": 1041,
  "source_ref": "翰林 四上 社會 4-1 家鄉的多元飲食文化（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 2c-Ⅱ-1",
   "社會 Aa-Ⅱ-2"
  ],
  "explain_status": "verified",
  "explain_source": "國家教育研究院 社會領綱 2c-Ⅱ-1「……尊重人我差異，避免對他人產生偏見。」（PDF 第 11 頁）；Aa-Ⅱ-2「不同群體……應受到理解、尊重與保護，並避免偏見。」（PDF 第 18 頁）（2026-11-20）",
  "beyond_curriculum": false,
  "concept": "SO4-food-respect",
  "variant_group": "SO4-food-respect",
  "level": 2,
  "type": "choice",
  "scene": "新同學帶來媽媽做的家鄉點心，有人小聲說：「那是什麼？看起來好怪。」",
  "stem": "如果你在旁邊，哪一種做法最好？",
  "options": [
   "跟著大家一起哈哈笑",
   "假裝沒聽到就走開",
   "問新同學點心的名字和吃法",
   "叫新同學以後都不要再帶"
  ],
  "answer": 2,
  "option_tags": [
   "bias",
   "avoid",
   "ok",
   "bias"
  ],
  "option_why": [
   "一起笑會讓新同學難過。",
   "走開沒有幫助大家了解。",
   "",
   "這樣是不尊重新同學的文化。"
  ],
  "hints": [
   "第1層：有人不了解這種點心。",
   "第2層：了解以後，就不會覺得奇怪。",
   "第3層：可以怎麼幫大家多認識它？"
  ],
  "explanation": "不了解才會覺得奇怪。主動問點心的名字和吃法，可以幫大家認識不同的飲食文化，也是尊重。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1041-015",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-1 家鄉的多元飲食文化",
  "node": 1041,
  "source_ref": "翰林 四上 社會 4-1 家鄉的多元飲食文化（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 Af-Ⅱ-1"
  ],
  "explain_status": "secondary",
  "explain_source": "課本範圍依民間部落格〈家鄉的多元飲食文化〉（標 115 版）整理：米漢堡、披薩加臺灣食材、韓國泡菜、尊重的態度 https://acerksy.pixnet.net/blog/post/222254143 （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SO4-food-fusion",
  "variant_group": "SO4-food-fusion",
  "level": 1,
  "type": "choice",
  "scene": "阿咕吃到一種「米漢堡」：外型像漢堡，但用米飯代替麵包。",
  "stem": "米漢堡的出現，最能說明哪一件事？",
  "options": [
   "不同飲食文化會互相融合",
   "漢堡是臺灣最早的食物",
   "米飯不能拿來做成點心",
   "外國料理都不能被改變"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "wrong-fact",
   "opposite",
   "no-change"
  ],
  "option_why": [
   "",
   "漢堡是從西方傳來的食物。",
   "米漢堡就是用米飯做的。",
   "米漢堡就是改變後的例子。"
  ],
  "hints": [
   "第1層：漢堡是從哪裡傳來的？",
   "第2層：米飯是很多東方人的主食。",
   "第3層：想一想：漢堡原本用什麼夾肉？米漢堡把它換成了什麼？"
  ],
  "explanation": "西方的漢堡傳到以米飯為主食的地方，有人改用米飯代替麵包，做出米漢堡，這是飲食文化的融合與創新。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1041-016",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-1 家鄉的多元飲食文化",
  "node": 1041,
  "source_ref": "翰林 四上 社會 4-1 家鄉的多元飲食文化（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 Af-Ⅱ-1"
  ],
  "explain_status": "secondary",
  "explain_source": "課本範圍依民間部落格〈家鄉的多元飲食文化〉（標 115 版）整理：米漢堡、披薩加臺灣食材、韓國泡菜、尊重的態度 https://acerksy.pixnet.net/blog/post/222254143 （2026-11-20 查詢）；夏威夷披薩起源：加拿大廣播公司 CBC https://www.cbc.ca/1.4155044 （2026-12-24 查詢）；題中口味為虛構",
  "beyond_curriculum": false,
  "concept": "SO4-food-fusion",
  "variant_group": "SO4-food-fusion",
  "level": 2,
  "type": "choice",
  "scene": "阿哲家附近的披薩店，推出加了蘿蔔乾和九層塔的新口味。（店家是虛構的）",
  "stem": "店家這樣做，最可能的原因是什麼？",
  "options": [
   "讓披薩更適合臺灣人的口味",
   "因為披薩本來就是臺灣料理",
   "政府規定披薩一定要加九層塔",
   "這些食材比較不好吃"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "wrong-fact",
   "wrong-fact",
   "unrelated"
  ],
  "option_why": [
   "",
   "披薩是從國外傳進臺灣的。",
   "沒有這種規定，是店家自己的創意。",
   "店家加食材是想讓披薩更受歡迎。"
  ],
  "hints": [
   "第1層：披薩是從國外傳來的。",
   "第2層：店家希望更多人喜歡吃。",
   "第3層：店家想讓誰來買？那些人平常習慣吃什麼？"
  ],
  "explanation": "披薩是從國外傳來的料理。店家加上臺灣常吃的食材，做出適合當地人口味的新披薩，這是飲食文化的融合與創新。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1041-017",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-1 家鄉的多元飲食文化",
  "node": 1041,
  "source_ref": "翰林 四上 社會 4-1 家鄉的多元飲食文化（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 Af-Ⅱ-1",
   "社會 Aa-Ⅱ-2"
  ],
  "explain_status": "verified",
  "explain_source": "內政部移民署 新住民全球新聞網〈越南河粉 Phở 的家鄉味〉：臺灣賣的河粉為配合臺灣客人口味，湯頭較香、配料較多 https://news.immigration.gov.tw/Column/Detail/84ABB673-3409-4B20-9537-C0D10E544BDB?lang=TW （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SO4-food-newres",
  "variant_group": "SO4-food-newres",
  "level": 3,
  "type": "choice",
  "scene": "在臺灣開河粉店的越南新住民說：「臺灣客人喜歡比較香濃的湯和多一點配料。」",
  "stem": "所以，臺灣賣的河粉常常會怎麼樣？",
  "options": [
   "完全不能改變做法",
   "配合臺灣人的口味調整",
   "改用麵包來做",
   "不再加任何配料"
  ],
  "answer": 1,
  "option_tags": [
   "no-change",
   "ok",
   "unrelated",
   "opposite"
  ],
  "option_why": [
   "店家會依客人喜好做調整。",
   "",
   "河粉是米做的，不會改用麵包。",
   "客人喜歡多一點配料。"
  ],
  "hints": [
   "第1層：店家想讓客人喜歡。",
   "第2層：臺灣客人喜歡什麼樣的湯？",
   "第3層：如果你是老闆，客人說喜歡香濃的湯，你會怎麼做？"
  ],
  "explanation": "依移民署報導，臺灣賣的河粉常配合臺灣客人的口味，湯頭比較香、配料比較多。料理會因文化交流而調整。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1041-018",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-1 家鄉的多元飲食文化",
  "node": 1041,
  "source_ref": "翰林 四上 社會 4-1 家鄉的多元飲食文化（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 Af-Ⅱ-1"
  ],
  "explain_status": "secondary",
  "explain_source": "課本範圍依民間部落格〈家鄉的多元飲食文化〉（標 115 版）整理：米漢堡、披薩加臺灣食材、韓國泡菜、尊重的態度 https://acerksy.pixnet.net/blog/post/222254143 （2026-11-20 查詢）；內政部移民署 新住民全球新聞網〈越南河粉 Phở 的家鄉味〉：臺灣賣的河粉為配合臺灣客人口味，湯頭較香、配料較多 https://news.immigration.gov.tw/Column/Detail/84ABB673-3409-4B20-9537-C0D10E544BDB?lang=TW （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SO4-food-fusion",
  "variant_group": "SO4-food-fusion",
  "level": 3,
  "type": "multi",
  "scene": "阿哲在找「不同文化接觸後改變的料理」。",
  "stem": "下面哪些是例子？（可以選不只一個）",
  "options": [
   "用米飯代替麵包的米漢堡",
   "加了臺灣食材的披薩",
   "剛從樹上摘下的芭樂",
   "配合臺灣口味調整的河粉"
  ],
  "answer": [
   0,
   1,
   3
  ],
  "option_tags": [
   "ok",
   "ok",
   "not-dish",
   "ok"
  ],
  "option_why": [
   "",
   "",
   "芭樂是新鮮水果，沒有經過文化融合。",
   ""
  ],
  "hints": [
   "第1層：要找「從外地傳來，又改變過」的料理。",
   "第2層：先問：它原本是哪裡的料理？再問：現在的做法和原本一樣嗎？",
   "第3層：一個一個想：它有沒有因為碰到別的文化而改變做法？"
  ],
  "explanation": "米漢堡、加臺灣食材的披薩、調整口味的河粉，都是不同文化接觸後產生改變的料理。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1041-019",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-1 家鄉的多元飲食文化",
  "node": 1041,
  "source_ref": "翰林 四上 社會 4-1 家鄉的多元飲食文化（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 Af-Ⅱ-1",
   "社會 Aa-Ⅱ-2"
  ],
  "explain_status": "verified",
  "explain_source": "內政部移民署 新住民全球新聞網〈越南河粉 Phở 的家鄉味〉：臺灣賣的河粉為配合臺灣客人口味，湯頭較香、配料較多 https://news.immigration.gov.tw/Column/Detail/84ABB673-3409-4B20-9537-C0D10E544BDB?lang=TW （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SO4-food-newres",
  "variant_group": "SO4-food-newres",
  "level": 2,
  "type": "choice",
  "scene": "阿咕家附近開了越南小吃店，老闆是從越南來臺灣生活的新住民。",
  "stem": "新住民把家鄉料理帶到臺灣，對臺灣的飲食有什麼影響？",
  "options": [
   "讓臺灣的飲食更多元",
   "讓臺灣人都不吃米飯",
   "讓臺灣的料理全部消失",
   "對飲食沒有任何影響"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "overgeneral",
   "overgeneral",
   "no-change"
  ],
  "option_why": [
   "",
   "臺灣人還是常吃米飯。",
   "臺灣原本的料理還在。",
   "大家多了新的選擇，有影響。"
  ],
  "hints": [
   "第1層：街上是不是多了新的料理？",
   "第2層：以前街上沒有這種店，現在有了，大家吃東西時有什麼不同？",
   "第3層：一個一個看選項，哪一個和你在街上看到的情形一樣？"
  ],
  "explanation": "新住民帶來家鄉料理，讓臺灣的飲食有更多選擇，變得更多元。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1041-020",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-1 家鄉的多元飲食文化",
  "node": 1041,
  "source_ref": "翰林 四上 社會 4-1 家鄉的多元飲食文化（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 3b-Ⅱ-1",
   "社會 3b-Ⅱ-3"
  ],
  "explain_status": "secondary",
  "explain_source": "一般生活常識（推論），沒有附官方原文；課綱 3b-Ⅱ-1 透過適當的管道蒐集資料並判讀其正確性",
  "beyond_curriculum": false,
  "concept": "SO4-food-info",
  "variant_group": "SO4-food-info",
  "level": 2,
  "type": "choice",
  "scene": "阿哲想認識新住民同學家鄉的料理。",
  "stem": "下面哪一個方法最適當？",
  "options": [
   "自己隨便猜一猜",
   "請同學和家人介紹",
   "只聽沒吃過的人說",
   "看名字就說難吃"
  ],
  "answer": 1,
  "option_tags": [
   "guess",
   "ok",
   "unreliable",
   "bias"
  ],
  "option_why": [
   "隨便猜可能會猜錯。",
   "",
   "沒吃過的人說的不一定正確。",
   "沒認識就批評是偏見。"
  ],
  "hints": [
   "第1層：誰最了解這道料理？",
   "第2層：沒吃過的人說的話不一定對。",
   "第3層：想一想：用哪一個方法找到的資料，最可能是正確的？"
  ],
  "explanation": "最了解料理的是同學和家人，請他們介紹最適當；也可以再查政府機關網站等可靠資料。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1041-021",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-1 家鄉的多元飲食文化",
  "node": 1041,
  "source_ref": "翰林 四上 社會 4-1 家鄉的多元飲食文化（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 3b-Ⅱ-1",
   "社會 3b-Ⅱ-3"
  ],
  "explain_status": "verified",
  "explain_source": "讀調查表、計算（題中數字為虛構）：18－11＝7（verify_ch06_review.py 重算）；國家教育研究院 社會領綱 3b-Ⅱ-3「整理資料，製作成簡易的圖表，並加以說明。」（PDF 第 12 頁，2026-11-20）",
  "beyond_curriculum": false,
  "concept": "SO4-food-info",
  "variant_group": "SO4-food-info",
  "level": 3,
  "type": "number",
  "scene": "班上調查「吃過哪種米食」：吃過粄條 18 人、吃過河粉 11 人。（虛構數字）",
  "stem": "吃過粄條的人比吃過河粉的多幾人？",
  "options": [],
  "answer": 7,
  "option_tags": null,
  "option_why": null,
  "unit_label": "人",
  "wrong_why": {
   "18": "18 是吃過粄條的人數，還要減掉 11。",
   "29": "問「多幾人」要用減法，不是加法。"
  },
  "hints": [
   "第1層：題目問「多幾人」。",
   "第2層：要比較兩個數字差多少。",
   "第3層：「多幾人」要用比較多的人數，減掉比較少的人數。"
  ],
  "explanation": "18－11＝7，吃過粄條的人比吃過河粉的多 7 人。把調查整理成表，就能比較。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1041-022",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元 家鄉的多元文化",
  "lesson": "4-1 家鄉的多元飲食文化",
  "node": 1041,
  "source_ref": "翰林 四上 社會 4-1 家鄉的多元飲食文化（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 Af-Ⅱ-1"
  ],
  "explain_status": "secondary",
  "explain_source": "課本範圍依民間部落格〈家鄉的多元飲食文化〉（標 115 版）整理：米漢堡、披薩加臺灣食材、韓國泡菜、尊重的態度 https://acerksy.pixnet.net/blog/post/222254143 （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SO4-food-fusion",
  "variant_group": "SO4-food-fusion",
  "level": 4,
  "type": "order",
  "scene": "阿咕想說明米漢堡是怎麼出現的。",
  "stem": "把下面三件事依照先後排好。",
  "options": [
   "有人想到用米飯代替麵包",
   "做出外型像漢堡的米漢堡",
   "漢堡傳到以米飯為主食的地方"
  ],
  "answer": [
   2,
   0,
   1
  ],
  "option_tags": null,
  "option_why": null,
  "hints": [
   "第1層：米漢堡出現以前，一定要先有什麼？",
   "第2層：有了漢堡，人們才可能想到什麼新點子？",
   "第3層：想一想：「想到點子」和「做出來」，哪一個要先發生？"
  ],
  "explanation": "漢堡傳到以米飯為主食的地方→有人想到用米飯代替麵包→做出米漢堡。不同文化接觸，可能產生創新。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "EN4-1030-001",
  "grade": 4,
  "subject": "英語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "Here We Go 3 Unit 3 What Are These?",
  "lesson": "Unit 3 What Are These?",
  "node": 1030,
  "source_ref": "翰林 Here We Go 3 Unit 3（食物與水果單字；情境原創，非課本對話）",
  "curriculum_code": [
   "英語 3-Ⅱ-2",
   "英語 1-Ⅱ-7",
   "英語 Ac-Ⅱ-3"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "EN4-food-word",
  "variant_group": "EN4-fruit-pick",
  "level": 1,
  "type": "choice",
  "scene": "阿咕手上拿著一串黃色、彎彎的水果。",
  "stem": "這種水果的英文是哪一個？",
  "options": [
   "oranges",
   "apples",
   "bananas",
   "watermelons"
  ],
  "answer": 2,
  "option_tags": [
   "fruit-other",
   "fruit-other",
   "ok",
   "fruit-other"
  ],
  "option_why": [
   "oranges 是柳橙，橘色圓圓的。",
   "apples 是蘋果，紅紅圓圓的。",
   "",
   "watermelons 是西瓜，又大又圓。"
  ],
  "hints": [
   "第1層：黃色、彎彎的水果是香蕉。",
   "第2層：想一想，香蕉的英文怎麼念？",
   "第3層：apples 是蘋果，先刪掉它，再念念看剩下的字。"
  ],
  "explanation": "bananas 是香蕉（複數）；apples 是蘋果，oranges 是柳橙，watermelons 是西瓜。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "en-US",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "EN4-1030-002",
  "grade": 4,
  "subject": "英語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "Here We Go 3 Unit 3 What Are These?",
  "lesson": "Unit 3 What Are These?",
  "node": 1030,
  "source_ref": "翰林 Here We Go 3 Unit 3（食物與水果單字；情境原創，非課本對話）",
  "curriculum_code": [
   "英語 3-Ⅱ-2",
   "英語 1-Ⅱ-7",
   "英語 Ac-Ⅱ-3"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "EN4-food-word",
  "variant_group": "EN4-fruit-pick",
  "level": 1,
  "type": "choice",
  "scene": "夏天到了，阿公搬來好幾顆又大又圓、外皮有綠色條紋的水果。",
  "stem": "這種水果的英文是哪一個？",
  "options": [
   "apples",
   "oranges",
   "bananas",
   "watermelons"
  ],
  "answer": 3,
  "option_tags": [
   "fruit-other",
   "fruit-other",
   "fruit-other",
   "ok"
  ],
  "option_why": [
   "apples 是蘋果，比較小。",
   "oranges 是柳橙，橘色的。",
   "bananas 是香蕉，黃色彎彎的。",
   ""
  ],
  "hints": [
   "第1層：又大又圓、綠色條紋，裡面紅紅的。",
   "第2層：這是西瓜。",
   "第3層：oranges 是柳橙，先刪掉它，再想剩下的字。"
  ],
  "explanation": "watermelons 是西瓜（複數）。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "en-US",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "EN4-1030-003",
  "grade": 4,
  "subject": "英語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "Here We Go 3 Unit 3 What Are These?",
  "lesson": "Unit 3 What Are These?",
  "node": 1030,
  "source_ref": "翰林 Here We Go 3 Unit 3（食物與水果單字；情境原創，非課本對話）",
  "curriculum_code": [
   "英語 3-Ⅱ-2",
   "英語 1-Ⅱ-7",
   "英語 Ac-Ⅱ-3"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "EN4-food-word",
  "variant_group": "EN4-fruit-pick",
  "level": 2,
  "type": "choice",
  "scene": "阿咕說：「我要找 oranges。」",
  "stem": "oranges 是什麼水果？",
  "options": [
   "蘋果",
   "香蕉",
   "柳橙",
   "西瓜"
  ],
  "answer": 2,
  "option_tags": [
   "fruit-other",
   "fruit-other",
   "ok",
   "fruit-other"
  ],
  "option_why": [
   "蘋果是 apples。",
   "香蕉是 bananas。",
   "",
   "西瓜是 watermelons。"
  ],
  "hints": [
   "第1層：oranges 的字尾有 s，表示不只一個。",
   "第2層：把 oranges 慢慢念出來，和學過的水果單字比一比。",
   "第3層：蘋果是 apples，先刪掉它，再想想剩下的字。"
  ],
  "explanation": "oranges 是柳橙（複數）；orange 也可以當顏色「橘色」。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "en-US",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "EN4-1030-004",
  "grade": 4,
  "subject": "英語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "Here We Go 3 Unit 3 What Are These?",
  "lesson": "Unit 3 What Are These?",
  "node": 1030,
  "source_ref": "翰林 Here We Go 3 Unit 3（食物與水果單字；情境原創，非課本對話）",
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
  "scene": "阿哲幫大家點了好幾份速食：圓圓的麵包，中間夾著肉片和蔬菜。",
  "stem": "這種食物的英文是哪一個？",
  "options": [
   "hot dogs",
   "bananas",
   "apples",
   "hamburgers"
  ],
  "answer": 3,
  "option_tags": [
   "food-other",
   "fruit-not-food",
   "fruit-not-food",
   "ok"
  ],
  "option_why": [
   "hot dogs 是熱狗，長長的。",
   "bananas 是香蕉，是水果。",
   "apples 是蘋果，是水果。",
   ""
  ],
  "hints": [
   "第1層：圓圓的麵包夾著肉片。",
   "第2層：這是漢堡。",
   "第3層：apples、bananas 是水果，先刪掉它們。"
  ],
  "explanation": "hamburgers 是漢堡（複數）；hot dogs 是熱狗。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "en-US",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "EN4-1030-005",
  "grade": 4,
  "subject": "英語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "Here We Go 3 Unit 3 What Are These?",
  "lesson": "Unit 3 What Are These?",
  "node": 1030,
  "source_ref": "翰林 Here We Go 3 Unit 3（食物與水果單字；情境原創，非課本對話）",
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
  "scene": "野餐籃裡有幾份三角形、兩片吐司夾著蛋和火腿的食物。",
  "stem": "這種食物的英文是哪一個？",
  "options": [
   "hamburgers",
   "hot dogs",
   "sandwiches",
   "oranges"
  ],
  "answer": 2,
  "option_tags": [
   "food-other",
   "food-other",
   "ok",
   "fruit-not-food"
  ],
  "option_why": [
   "hamburgers 是漢堡，用圓麵包。",
   "hot dogs 是熱狗，長長的。",
   "",
   "oranges 是柳橙，是水果。"
  ],
  "hints": [
   "第1層：兩片吐司夾著餡料。",
   "第2層：這是三明治。",
   "第3層：hamburgers 用的是圓麵包，先刪掉它。"
  ],
  "explanation": "sandwiches 是三明治（複數）。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "en-US",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "EN4-1030-006",
  "grade": 4,
  "subject": "英語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "Here We Go 3 Unit 3 What Are These?",
  "lesson": "Unit 3 What Are These?",
  "node": 1030,
  "source_ref": "翰林 Here We Go 3 Unit 3（食物與水果單字；情境原創，非課本對話）",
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
  "scene": "阿咕說：「我最愛 hot dogs！」",
  "stem": "hot dogs 是什麼食物？",
  "options": [
   "三明治",
   "熱的狗",
   "漢堡",
   "熱狗"
  ],
  "answer": 3,
  "option_tags": [
   "food-other",
   "literal",
   "food-other",
   "ok"
  ],
  "option_why": [
   "三明治是 sandwiches。",
   "hot dogs 是食物，不是真的狗。",
   "漢堡是 hamburgers。",
   ""
  ],
  "hints": [
   "第1層：這是一種食物。",
   "第2層：不要一個字一個字翻。",
   "第3層：hot dogs 是一種食物，不是動物，先刪掉一個。"
  ],
  "explanation": "hot dogs 是熱狗（複數），是一種長麵包夾香腸的食物，不是真的狗。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "en-US",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "EN4-1030-007",
  "grade": 4,
  "subject": "英語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "Here We Go 3 Unit 3 What Are These?",
  "lesson": "Unit 3 What Are These?",
  "node": 1030,
  "source_ref": "翰林 Here We Go 3 Unit 3（食物與水果單字；情境原創，非課本對話）",
  "curriculum_code": [
   "英語 3-Ⅱ-2",
   "英語 Ac-Ⅱ-3"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "EN4-plural",
  "variant_group": "EN4-spell",
  "level": 3,
  "type": "choice",
  "scene": "阿哲寫英文：「一個三明治」是 a sandwich。",
  "stem": "「很多三明治」要怎麼寫？",
  "options": [
   "sandwichs",
   "sandwiches",
   "sandwich",
   "a sandwiches"
  ],
  "answer": 1,
  "option_tags": [
   "plural-s",
   "ok",
   "singular",
   "a-plural"
  ],
  "option_why": [
   "字尾是 ch，複數要加 es。",
   "",
   "這是一個三明治，不是很多。",
   "很多個的前面不能加 a。"
  ],
  "hints": [
   "第1層：很多個要用複數。",
   "第2層：字尾是 ch 的字，複數不是只加 s。",
   "第3層：很多個的前面不能放 a，先刪掉一個。"
  ],
  "explanation": "sandwich 的字尾是 ch，複數要加 es：sandwiches。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "en-US",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "EN4-1030-008",
  "grade": 4,
  "subject": "英語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "Here We Go 3 Unit 3 What Are These?",
  "lesson": "Unit 3 What Are These?",
  "node": 1030,
  "source_ref": "翰林 Here We Go 3 Unit 3（句型 What are these / those? They're ___.；情境原創，非課本對話）",
  "curriculum_code": [
   "英語 3-Ⅱ-3",
   "英語 1-Ⅱ-10",
   "英語 B-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "EN4-these-those",
  "variant_group": "EN4-these-those",
  "level": 2,
  "type": "choice",
  "scene": "阿咕手上捧著幾顆蘋果，想問阿哲這些是什麼。",
  "stem": "東西在自己手上（近的），要怎麼問？",
  "options": [
   "Who are they?",
   "What are those?",
   "What's that?",
   "What are these?"
  ],
  "answer": 3,
  "option_tags": [
   "who",
   "far",
   "far-single",
   "ok"
  ],
  "option_why": [
   "Who 是問人，不是問東西。",
   "those 是指遠的東西。",
   "that 是遠的一個東西。",
   ""
  ],
  "hints": [
   "第1層：東西就在手上，很近。",
   "第2層：很多個、近的，要用哪個字？",
   "第3層：Who 是問人，先刪掉；再看哪個字是「近的、很多個」。"
  ],
  "explanation": "近的很多個東西用 these，例如 What are these? 遠的用 those。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "en-US",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "EN4-1030-009",
  "grade": 4,
  "subject": "英語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "Here We Go 3 Unit 3 What Are These?",
  "lesson": "Unit 3 What Are These?",
  "node": 1030,
  "source_ref": "翰林 Here We Go 3 Unit 3（句型 What are these / those? They're ___.；情境原創，非課本對話）",
  "curriculum_code": [
   "英語 3-Ⅱ-3",
   "英語 1-Ⅱ-10",
   "英語 B-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "EN4-these-those",
  "variant_group": "EN4-these-those",
  "level": 2,
  "type": "choice",
  "scene": "阿哲指著遠遠樹上的好幾顆水果。",
  "stem": "東西在遠的地方，要怎麼問？",
  "options": [
   "What are these?",
   "What are those?",
   "What's this?",
   "Do you like apples?"
  ],
  "answer": 1,
  "option_tags": [
   "near",
   "ok",
   "near-single",
   "like"
  ],
  "option_why": [
   "these 是指近的東西。",
   "",
   "this 是近的一個東西。",
   "這是問喜不喜歡，不是問是什麼。"
  ],
  "hints": [
   "第1層：水果在遠遠的樹上。",
   "第2層：很多個、遠的，要用哪個字？",
   "第3層：先刪掉問喜不喜歡的句子，再找「遠的、很多個」。"
  ],
  "explanation": "遠的很多個東西用 those：What are those?",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "en-US",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "EN4-1030-010",
  "grade": 4,
  "subject": "英語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "Here We Go 3 Unit 3 What Are These?",
  "lesson": "Unit 3 What Are These?",
  "node": 1030,
  "source_ref": "翰林 Here We Go 3 Unit 3（this / these、that / those；情境原創，非課本對話）",
  "curriculum_code": [
   "英語 3-Ⅱ-3",
   "英語 1-Ⅱ-10",
   "英語 B-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "EN4-these-those",
  "variant_group": "EN4-these-those",
  "level": 3,
  "type": "multi",
  "scene": "阿咕在整理「一個」和「很多個」的說法。",
  "stem": "下面哪些配對是對的？（可以選不只一個）",
  "options": [
   "this→these",
   "this→those",
   "that→these",
   "that→those"
  ],
  "answer": [
   0,
   3
  ],
  "option_tags": [
   "ok",
   "near-far-swap",
   "near-far-swap",
   "ok"
  ],
  "option_why": [
   "",
   "this 是近的，複數是 these。",
   "that 是遠的，複數是 those。",
   ""
  ],
  "hints": [
   "第1層：this 是近的一個。",
   "第2層：that 是遠的一個。",
   "第3層：近的配近的，遠的配遠的。"
  ],
  "explanation": "this（近的一個）→these（近的很多個）；that（遠的一個）→those（遠的很多個）。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "en-US",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "EN4-1030-011",
  "grade": 4,
  "subject": "英語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "Here We Go 3 Unit 3 What Are These?",
  "lesson": "Unit 3 What Are These?",
  "node": 1030,
  "source_ref": "翰林 Here We Go 3 Unit 3（句型 What are these / those? They're ___.；情境原創，非課本對話）",
  "curriculum_code": [
   "英語 3-Ⅱ-3",
   "英語 1-Ⅱ-10",
   "英語 B-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "EN4-they-are",
  "variant_group": "EN4-they-are",
  "level": 1,
  "type": "choice",
  "scene": "阿哲拿起好幾根香蕉問：What are these?",
  "stem": "阿咕要怎麼回答？",
  "options": [
   "They're bananas.",
   "They're apples.",
   "It's a banana.",
   "Yes, I do."
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "wrong-fruit",
   "singular",
   "wrong-pattern"
  ],
  "option_why": [
   "",
   "手上是香蕉，不是蘋果。",
   "很多根要用 They're 和複數。",
   "Yes, I do. 是回答喜不喜歡。"
  ],
  "hints": [
   "第1層：手上有好幾根。",
   "第2層：很多個要用 They're。",
   "第3層：先刪掉回答喜不喜歡的句子，再看手上拿什麼。"
  ],
  "explanation": "問 What are these? 要用 They're＋複數回答：They're bananas.",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "en-US",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "EN4-1030-012",
  "grade": 4,
  "subject": "英語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "Here We Go 3 Unit 3 What Are These?",
  "lesson": "Unit 3 What Are These?",
  "node": 1030,
  "source_ref": "翰林 Here We Go 3 Unit 3（句型 What are these / those? They're ___.；情境原創，非課本對話）",
  "curriculum_code": [
   "英語 3-Ⅱ-3",
   "英語 1-Ⅱ-10",
   "英語 B-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "EN4-they-are",
  "variant_group": "EN4-they-are",
  "level": 2,
  "type": "choice",
  "scene": "阿咕指著遠處問：What are those? 那裡有好幾個熱狗。",
  "stem": "哪一個回答正確？",
  "options": [
   "They're hot dogs.",
   "It's a hot dog.",
   "They're hamburgers.",
   "No, I don't."
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "singular",
   "wrong-food",
   "wrong-pattern"
  ],
  "option_why": [
   "",
   "好幾個要用 They're 和複數。",
   "那裡是熱狗，不是漢堡。",
   "No, I don't. 是回答喜不喜歡。"
  ],
  "hints": [
   "第1層：好幾個熱狗。",
   "第2層：回答要用 They're。",
   "第3層：先刪掉回答喜不喜歡的句子，再看遠處是什麼。"
  ],
  "explanation": "What are those? 的回答是 They're＋複數：They're hot dogs.",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "en-US",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "EN4-1030-013",
  "grade": 4,
  "subject": "英語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "Here We Go 3 Unit 3 What Are These?",
  "lesson": "Unit 3 What Are These?",
  "node": 1030,
  "source_ref": "翰林 Here We Go 3 Unit 3（句型 What are these / those? They're ___.；情境原創，非課本對話）",
  "curriculum_code": [
   "英語 3-Ⅱ-3",
   "英語 1-Ⅱ-10",
   "英語 B-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "EN4-they-are",
  "variant_group": "EN4-they-are",
  "level": 3,
  "type": "choice",
  "scene": "阿哲說：They're oranges.",
  "stem": "They're 是哪兩個字合起來的？",
  "options": [
   "They is",
   "They are",
   "There are",
   "They am"
  ],
  "answer": 1,
  "option_tags": [
   "be-is",
   "ok",
   "there",
   "be-am"
  ],
  "option_why": [
   "They 後面要用 are，不是 is。",
   "",
   "There 是「那裡」，不是 They。",
   "am 只和 I 一起用。"
  ],
  "hints": [
   "第1層：They 是「他們、它們」。",
   "第2層：They 後面要接哪個 be 動詞？",
   "第3層：am 只和 I 一起用，先刪掉它，再想 They 接什麼。"
  ],
  "explanation": "They're＝They are，意思是「它們是」。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "en-US",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "EN4-1030-014",
  "grade": 4,
  "subject": "英語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "Here We Go 3 Unit 3 What Are These?",
  "lesson": "Unit 3 What Are These?",
  "node": 1030,
  "source_ref": "翰林 Here We Go 3 Unit 3（句型 Do you like ___? Yes, I do. / No, I don't.；情境原創，非課本對話）",
  "curriculum_code": [
   "英語 3-Ⅱ-3",
   "英語 1-Ⅱ-10",
   "英語 B-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "EN4-do-you-like",
  "variant_group": "EN4-like",
  "level": 1,
  "type": "choice",
  "scene": "阿咕最喜歡吃蘋果。阿哲問：Do you like apples?",
  "stem": "阿咕要怎麼回答？",
  "options": [
   "Yes, I do.",
   "No, I don't.",
   "Yes, I am.",
   "They're apples."
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "opposite",
   "wrong-be",
   "wrong-pattern"
  ],
  "option_why": [
   "",
   "阿咕喜歡蘋果，不能說 No。",
   "問句用 Do，回答也要用 do。",
   "這是回答 What are these?"
  ],
  "hints": [
   "第1層：阿咕喜歡蘋果嗎？",
   "第2層：喜歡就說 Yes。",
   "第3層：看問句的第一個字，回答要用同一個字。"
  ],
  "explanation": "被問 Do you like apples? 喜歡就回答 Yes, I do. 不喜歡就回答 No, I don't.",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "en-US",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "EN4-1030-015",
  "grade": 4,
  "subject": "英語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "Here We Go 3 Unit 3 What Are These?",
  "lesson": "Unit 3 What Are These?",
  "node": 1030,
  "source_ref": "翰林 Here We Go 3 Unit 3（句型 Do you like ___? Yes, I do. / No, I don't.；情境原創，非課本對話）",
  "curriculum_code": [
   "英語 3-Ⅱ-3",
   "英語 1-Ⅱ-10",
   "英語 B-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "EN4-do-you-like",
  "variant_group": "EN4-like",
  "level": 2,
  "type": "choice",
  "scene": "阿哲不喜歡西瓜，比較喜歡香蕉。阿咕問：Do you like watermelons?",
  "stem": "阿哲要怎麼回答？",
  "options": [
   "Yes, I do. I like watermelons.",
   "No, I don't. I like bananas.",
   "Yes, I am. I like bananas.",
   "No, I'm not. I like apples."
  ],
  "answer": 1,
  "option_tags": [
   "opposite",
   "ok",
   "wrong-be",
   "wrong-be"
  ],
  "option_why": [
   "阿哲不喜歡西瓜，不能說 Yes。",
   "",
   "問句用 Do，不能用 am 回答。",
   "問句用 Do，不能用 I'm not 回答。"
  ],
  "hints": [
   "第1層：阿哲喜歡西瓜嗎？",
   "第2層：不喜歡要說 No。",
   "第3層：後面可以再說自己喜歡什麼。"
  ],
  "explanation": "不喜歡要回答 No, I don't. 還可以接著說 I like bananas.（我喜歡香蕉。）",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "en-US",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "EN4-1030-016",
  "grade": 4,
  "subject": "英語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "Here We Go 3 Unit 3 What Are These?",
  "lesson": "Unit 3 What Are These?",
  "node": 1030,
  "source_ref": "翰林 Here We Go 3 Unit 3（句型 Do you like ___? Yes, I do. / No, I don't.；情境原創，非課本對話）",
  "curriculum_code": [
   "英語 3-Ⅱ-3",
   "英語 1-Ⅱ-10",
   "英語 B-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "EN4-do-you-like",
  "variant_group": "EN4-like",
  "level": 2,
  "type": "choice",
  "scene": "阿咕想知道阿哲喜不喜歡三明治。",
  "stem": "阿咕要怎麼問？",
  "options": [
   "Are these sandwiches?",
   "Do you like sandwiches?",
   "Are you sandwiches?",
   "Is he hungry?"
  ],
  "answer": 1,
  "option_tags": [
   "what",
   "ok",
   "wrong-be",
   "wrong-topic"
  ],
  "option_why": [
   "這是問「這些是三明治嗎」。",
   "",
   "這樣是問「你是三明治嗎」，不對。",
   "這是問他餓不餓。"
  ],
  "hints": [
   "第1層：要問「喜不喜歡」。",
   "第2層：「喜歡」的英文是 like。",
   "第3層：先刪掉問「你是不是」和「他餓不餓」的句子。"
  ],
  "explanation": "問別人喜不喜歡某種食物：Do you like sandwiches?",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "en-US",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "EN4-1030-017",
  "grade": 4,
  "subject": "英語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "Here We Go 3 Unit 3 What Are These?",
  "lesson": "Unit 3 What Are These?",
  "node": 1030,
  "source_ref": "翰林 Here We Go 3 Unit 3（句型 Do you like ___? Yes, I do. / No, I don't.；情境原創，非課本對話）",
  "curriculum_code": [
   "英語 3-Ⅱ-3",
   "英語 1-Ⅱ-10",
   "英語 B-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "EN4-do-you-like",
  "variant_group": "EN4-like2",
  "level": 3,
  "type": "order",
  "scene": "阿哲想問阿咕喜不喜歡柳橙，把字卡打散了。",
  "stem": "把字卡排成正確的問句。",
  "options": [
   "like",
   "Do",
   "oranges?",
   "you"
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
   "第1層：問句的第一個字要大寫。",
   "第2層：想一想課本裡問別人喜不喜歡，是用哪個字開頭？",
   "第3層：有問號的字卡要放在句子的哪裡？"
  ],
  "explanation": "正確的問句是：Do you like oranges?",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "en-US",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "EN4-1030-018",
  "grade": 4,
  "subject": "英語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "Here We Go 3 Unit 3 What Are These?",
  "lesson": "Unit 3 What Are These?",
  "node": 1030,
  "source_ref": "翰林 Here We Go 3 Unit 3（句型 Do you like ___? Yes, I do. / No, I don't.；情境原創，非課本對話）",
  "curriculum_code": [
   "英語 3-Ⅱ-3",
   "英語 1-Ⅱ-10",
   "英語 B-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "EN4-do-you-like",
  "variant_group": "EN4-like2",
  "level": 3,
  "type": "order",
  "scene": "阿咕問：Do you like apples? 阿哲不喜歡蘋果，比較喜歡香蕉。",
  "stem": "把字卡排成阿哲的回答。",
  "options": [
   "I like",
   "No, I don't.",
   "bananas."
  ],
  "answer": [
   1,
   0,
   2
  ],
  "option_tags": null,
  "option_why": null,
  "hints": [
   "第1層：先回答喜不喜歡。",
   "第2層：阿哲喜歡蘋果嗎？要先回答這一題。",
   "第3層：回答完喜不喜歡，還可以再說什麼？"
  ],
  "explanation": "阿哲的回答是：No, I don't. I like bananas.",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "en-US",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "EN4-1030-019",
  "grade": 4,
  "subject": "英語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "Here We Go 3 Unit 3 What Are These?",
  "lesson": "Unit 3 What Are These?",
  "node": 1030,
  "source_ref": "翰林 Here We Go 3 Unit 3（Phonics v-, f-；情境原創，非課本對話）",
  "curriculum_code": [
   "英語 5-Ⅱ-4",
   "英語 Ab-Ⅱ-4"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "EN4-phonics-vf",
  "variant_group": "EN4-phonics",
  "level": 2,
  "type": "choice",
  "scene": "阿咕在練習字首 f 的發音。",
  "stem": "下面哪一個字是 f 開頭？",
  "options": [
   "fish",
   "very",
   "violin",
   "visit"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "v-confuse",
   "v-confuse",
   "v-confuse"
  ],
  "option_why": [
   "",
   "very 是 v 開頭。",
   "violin 是 v 開頭。",
   "visit 是 v 開頭。"
  ],
  "hints": [
   "第1層：看每個字的第一個字母。",
   "第2層：v 和 f 長得不一樣。",
   "第3層：找第一個字母是 f 的字。"
  ],
  "explanation": "fish（魚）是 f 開頭；very、violin、visit 都是 v 開頭。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "en-US",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "EN4-1030-020",
  "grade": 4,
  "subject": "英語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "Here We Go 3 Unit 3 What Are These?",
  "lesson": "Unit 3 What Are These?",
  "node": 1030,
  "source_ref": "翰林 Here We Go 3 Unit 3（Phonics v-, f-；情境原創，非課本對話）",
  "curriculum_code": [
   "英語 5-Ⅱ-4",
   "英語 Ab-Ⅱ-4"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "EN4-phonics-vf",
  "variant_group": "EN4-phonics",
  "level": 3,
  "type": "multi",
  "scene": "阿哲把字首是 v 的字圈起來。",
  "stem": "下面哪些字是 v 開頭？（可以選不只一個）",
  "options": [
   "vegetable",
   "fan",
   "violin",
   "five"
  ],
  "answer": [
   0,
   2
  ],
  "option_tags": [
   "ok",
   "f-confuse",
   "ok",
   "f-inside"
  ],
  "option_why": [
   "",
   "fan 是 f 開頭。",
   "",
   "five 是 f 開頭，v 在中間。"
  ],
  "hints": [
   "第1層：只看第一個字母。",
   "第2層：five 裡面有 v，但不是開頭。",
   "第3層：找第一個字母是 v 的字。"
  ],
  "explanation": "vegetable（蔬菜）、violin（小提琴）是 v 開頭；fan、five 是 f 開頭。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "en-US",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "EN4-1030-021",
  "grade": 4,
  "subject": "英語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "Here We Go 3 Unit 3 What Are These?",
  "lesson": "Unit 3 What Are These?",
  "node": 1030,
  "source_ref": "翰林 Here We Go 3 Unit 3（食物與水果單字；情境原創，非課本對話）",
  "curriculum_code": [
   "英語 3-Ⅱ-2",
   "英語 Ab-Ⅱ-4"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "EN4-spelling",
  "variant_group": "EN4-spell",
  "level": 3,
  "type": "choice",
  "scene": "阿咕想寫「蘋果（很多顆）」的英文。",
  "stem": "哪一個拼法正確？",
  "options": [
   "appels",
   "aples",
   "apples",
   "appeles"
  ],
  "answer": 2,
  "option_tags": [
   "swap",
   "missing-p",
   "ok",
   "extra-e"
  ],
  "option_why": [
   "le 和 el 的順序寫反了。",
   "少了一個 p。",
   "",
   "多了一個 e。"
  ],
  "hints": [
   "第1層：這個字有兩個相同的字母連在一起。",
   "第2層：a 後面是兩個 p。",
   "第3層：a 後面有兩個一樣的字母，先刪掉只有一個的。"
  ],
  "explanation": "蘋果的複數是 apples：a-p-p-l-e-s。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "en-US",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "EN4-1030-022",
  "grade": 4,
  "subject": "英語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "Here We Go 3 Unit 3 What Are These?",
  "lesson": "Unit 3 What Are These?",
  "node": 1030,
  "source_ref": "翰林 Here We Go 3 Unit 3（食物與水果單字；情境原創，非課本對話）",
  "curriculum_code": [
   "英語 3-Ⅱ-2",
   "英語 Ab-Ⅱ-4"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "EN4-spelling",
  "variant_group": "EN4-spell",
  "level": 4,
  "type": "choice",
  "scene": "阿哲想寫「香蕉（很多根）」的英文。",
  "stem": "哪一個拼法正確？",
  "options": [
   "bananas",
   "bananes",
   "banannas",
   "bananaes"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "wrong-vowel",
   "extra-n",
   "wrong-plural"
  ],
  "option_why": [
   "",
   "最後的母音是 a，不是 e。",
   "n 不會連著寫兩個。",
   "banana 的複數只加 s。"
  ],
  "hints": [
   "第1層：這個字的母音都是同一個字母。",
   "第2層：b 後面是 a、n 輪流出現。",
   "第3層：banana 變很多根時只加一個字母，先刪掉加了兩個字母的。"
  ],
  "explanation": "香蕉的複數是 bananas：b-a-n-a-n-a-s，複數只加 s。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 50,
  "tts_lang": "en-US",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 }
];
