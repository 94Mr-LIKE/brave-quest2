/*
 * 勇者大冒險II — 第 4 章（宜蘭縣）戰鬥草稿資料：怪物 9 隻、野怪配置 8 張圖、題目 88 題
 * 由 tools/build_chapter_battle.js 產生。來源：tools/chapters/ch04_battle.js、地圖白模與審查後題庫。
 * 請勿手動修改。怪物的圖暫借現有資產（draft_art）。
 */
window.MONSTERS_C04_DRAFT = {
 "c04_sawdust": {
  "kind": "wild",
  "boss": false,
  "subject": null,
  "name": "發條木屑蟲",
  "sprite": "mon_c04_sawdust",
  "cat": "發條機關",
  "elem": "金",
  "tpl": "發條機關",
  "level": 12,
  "hp": 39,
  "atk": 14,
  "pdef": 18,
  "mdef": 14,
  "agi": 17,
  "exp": 8,
  "gold": 5,
  "six": {
   "STR": 14,
   "VIT": 36,
   "AGI": 17,
   "INT": 14,
   "SPI": 28,
   "LUK": 15
  },
  "stars": [
   1,
   2
  ],
  "skill": {
   "name": "木屑噴噴",
   "rate": 0.2,
   "act": "背上的小鋸齒轉一圈，木屑像雪花噴出來",
   "kind": "phys",
   "hit": 0.1
  },
  "drops": [
   {
    "item": "c04_potion",
    "rate": 0.03
   }
  ],
  "desc": "發條小蟲改成檜木色、背上沾木屑、頭上一片鈍的小鋸齒",
  "wake": "發條木屑蟲的發條鬆了，趴在地上不動了。",
  "q_nodes": [
   "國語-1023",
   "數學-1040",
   "自然-1022",
   "社會-1031"
  ]
 },
 "c04_northwind": {
  "kind": "wild",
  "boss": false,
  "subject": null,
  "name": "蘭陽東北風",
  "sprite": "mon_c04_northwind",
  "cat": "在地自然系",
  "elem": "風",
  "tpl": "快腳",
  "level": 13,
  "hp": 30,
  "atk": 14,
  "pdef": 12,
  "mdef": 12,
  "agi": 30,
  "exp": 9,
  "gold": 5,
  "six": {
   "STR": 14,
   "VIT": 24,
   "AGI": 30,
   "INT": 14,
   "SPI": 24,
   "LUK": 16
  },
  "stars": [
   1,
   2
  ],
  "skill": {
   "name": "冷風颼颼",
   "rate": 0.2,
   "act": "捲起一陣夾著雨絲的冷風",
   "kind": "magic",
   "hit": 0.3
  },
  "drops": [
   {
    "item": "c04_potion",
    "rate": 0.03
   }
  ],
  "desc": "捲捲海風改成灰藍色、帶著冬天細雨絲",
  "wake": "蘭陽東北風停了，散成一陣微風飄走了。",
  "q_nodes": [
   "國語-1023",
   "數學-1040",
   "自然-1022",
   "社會-1031"
  ]
 },
 "c04_drizzle": {
  "kind": "wild",
  "boss": false,
  "subject": null,
  "name": "綿綿雨滴",
  "sprite": "mon_c04_drizzle",
  "cat": "在地自然系",
  "elem": "水",
  "tpl": "飄浮",
  "level": 14,
  "hp": 35,
  "atk": 14,
  "pdef": 10,
  "mdef": 26,
  "agi": 25,
  "exp": 10,
  "gold": 6,
  "six": {
   "STR": 14,
   "VIT": 20,
   "AGI": 25,
   "INT": 14,
   "SPI": 52,
   "LUK": 17
  },
  "stars": [
   1,
   2
  ],
  "skill": {
   "name": "毛毛雨下不停",
   "rate": 0.2,
   "act": "頭上的小烏雲變大，雨一直下",
   "kind": "magic",
   "hit": 0.3
  },
  "drops": [
   {
    "item": "c04_guide_card",
    "rate": 1,
    "quest": "Q4_C04_S7",
    "need": 3,
    "maps": [
     "Y06"
    ]
   },
   {
    "item": "c04_potion",
    "rate": 0.03
   }
  ],
  "desc": "一顆大水滴，頭上頂一小片烏雲，一直下毛毛雨",
  "wake": "綿綿雨滴頭上的烏雲散開，水滴縮小滲進土裡。",
  "q_nodes": [
   "國語-1023",
   "數學-1040",
   "自然-1022",
   "社會-1031"
  ]
 },
 "c04_onsen_egg": {
  "kind": "wild",
  "boss": false,
  "subject": null,
  "name": "跳跳溫泉蛋",
  "sprite": "mon_c04_onsen_egg",
  "cat": "在地自然系",
  "elem": "火",
  "tpl": "大塊頭",
  "level": 15,
  "hp": 60,
  "atk": 18,
  "pdef": 18,
  "mdef": 14,
  "agi": 18,
  "exp": 10,
  "gold": 6,
  "six": {
   "STR": 18,
   "VIT": 36,
   "AGI": 18,
   "INT": 18,
   "SPI": 28,
   "LUK": 18
  },
  "stars": [
   1,
   2
  ],
  "skill": {
   "name": "熱氣噗噗",
   "rate": 0.2,
   "act": "蛋殼裂一條小縫，噴出一團白白的熱氣",
   "kind": "magic",
   "hit": 0.3
  },
  "drops": [
   {
    "item": "c04_guide_card",
    "rate": 1,
    "quest": "Q4_C04_S7",
    "need": 3,
    "maps": [
     "Y06"
    ]
   },
   {
    "item": "c04_potion",
    "rate": 0.03
   }
  ],
  "desc": "裝在竹籃網袋裡的溫泉蛋，冒白煙一跳一跳",
  "wake": "跳跳溫泉蛋冷下來，滾回竹籃裡。",
  "q_nodes": [
   "國語-1023",
   "數學-1040",
   "自然-1022",
   "社會-1031"
  ]
 },
 "c04_lantern": {
  "kind": "wild",
  "boss": false,
  "subject": null,
  "name": "發條小燈籠",
  "sprite": "mon_c04_lantern",
  "cat": "發條機關",
  "elem": "光",
  "tpl": "發條機關",
  "level": 16,
  "hp": 50,
  "atk": 18,
  "pdef": 23,
  "mdef": 18,
  "agi": 22,
  "exp": 11,
  "gold": 6,
  "six": {
   "STR": 18,
   "VIT": 46,
   "AGI": 22,
   "INT": 18,
   "SPI": 36,
   "LUK": 19
  },
  "stars": [
   1,
   2
  ],
  "skill": {
   "name": "燈籠晃晃",
   "rate": 0.2,
   "act": "燈籠前後晃，光一明一暗讓人看不清",
   "kind": "magic",
   "hit": 0.3
  },
  "drops": [
   {
    "item": "c04_potion",
    "rate": 0.05
   }
  ],
  "desc": "小天燈改成紅色圓燈籠＋發條鑰匙，裡面是小燈泡",
  "wake": "發條小燈籠的燈泡熄掉，安靜地掛回隧道牆上。",
  "q_nodes": [
   "國語-1023",
   "數學-1040",
   "自然-1022",
   "社會-1031"
  ]
 },
 "c04_e_trolley": {
  "name": "發條台車軋軋號（精英）",
  "short_name": "軋軋號",
  "sprite": "mon_c04_e_trolley",
  "kind": "elite",
  "boss": false,
  "subject": null,
  "cat": "發條機關",
  "elem": "土",
  "tpl": "發條機關",
  "escort": "c04_lantern",
  "level": 17,
  "hp": 160,
  "atk": 24,
  "pdef": 26,
  "mdef": 20,
  "agi": 24,
  "exp": 47,
  "gold": 26,
  "six": {
   "STR": 24,
   "VIT": 52,
   "AGI": 24,
   "INT": 24,
   "SPI": 40,
   "LUK": 20
  },
  "stars": [
   2,
   2
  ],
  "skill": {
   "name": "全速衝刺",
   "rate": 0.3,
   "act": "台車往後退三格，再軋軋軋衝過來",
   "kind": "phys",
   "hit": 0.2
  },
  "drops": [
   {
    "item": "c04_potion",
    "rate": 0.5
   },
   {
    "item": "c04_candy",
    "rate": 0.2
   }
  ],
  "desc": "舊鐵道手壓台車裝上發條和兩個大輪子",
  "wake": "軋軋號喀噠喀噠慢下來，輪子掉下一顆螺絲。",
  "q_nodes": [
   "國語-1023",
   "數學-1040",
   "自然-1022",
   "社會-1031"
  ]
 },
 "c04_tick": {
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
  "name": "發條節拍器滴答號（迷宮小頭目）",
  "short_name": "滴答號",
  "sprite": "boss_c04_tick",
  "kind": "mboss",
  "cat": "發條機關",
  "elem": "闇",
  "phase_q": 3,
  "ref_mobs": [
   "c04_lantern"
  ],
  "dialog_after": "D_C04_TICK_WIN",
  "level": 17,
  "hp": 314,
  "atk": 24,
  "pdef": 20,
  "mdef": 20,
  "agi": 28,
  "exp": 118,
  "gold": 65,
  "six": {
   "STR": 24,
   "VIT": 40,
   "AGI": 28,
   "INT": 24,
   "SPI": 40,
   "LUK": 20
  },
  "stars": [
   2,
   3
  ],
  "skill": {
   "name": "熄燈拍子",
   "rate": 0.35,
   "act": "擺錘一擺，旁邊的燈籠一盞一盞暗下來",
   "kind": "magic",
   "hit": 0.5
  },
  "desc": "三角形大節拍器，擺錘每擺一下就把一盞燈籠撥暗",
  "wake": "滴答號的擺錘停下，燈籠亮起，節奏地板 C 的拍子出現了。",
  "q_nodes": [
   "國語-1023",
   "數學-1040",
   "自然-1022",
   "社會-1031"
  ]
 },
 "b04_xiaosheng": {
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
  "name": "歌仔戲小生（怪盜變裝）",
  "short_name": "歌仔戲小生",
  "sprite": "boss_b04_xiaosheng",
  "kind": "tboss1",
  "cat": "怪盜",
  "elem": "金",
  "phase_q": 2,
  "next_stage": "b04_dongqiang",
  "heal_before": true,
  "dialog_before": "D_C04_BOSS_1A",
  "dialog_after": "D_C04_BOSS_1B",
  "level": 17,
  "hp": 251,
  "atk": 22,
  "pdef": 20,
  "mdef": 20,
  "agi": 28,
  "exp": 118,
  "gold": 65,
  "six": {
   "STR": 22,
   "VIT": 40,
   "AGI": 28,
   "INT": 22,
   "SPI": 40,
   "LUK": 20
  },
  "stars": [
   2,
   3
  ],
  "skill": {
   "name": "水袖一甩",
   "rate": 0.35,
   "act": "長長的水袖甩出去，像一陣風",
   "kind": "phys",
   "hit": 0.3
  },
  "desc": "歌仔戲小生是怪盜的變裝。",
  "wake": "歌仔戲小生的水袖被咚鏘號捲進去，露出斗篷藍邊。",
  "q_nodes": [
   "國語-1023",
   "數學-1040",
   "自然-1022",
   "社會-1031"
  ]
 },
 "b04_dongqiang": {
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
  "name": "發條鑼鼓咚鏘號",
  "short_name": "咚鏘號",
  "sprite": "boss_b04_dongqiang",
  "kind": "tboss2",
  "cat": "發條機關",
  "elem": "水",
  "stage": 2,
  "phase_q": 2,
  "dialog_after": "D_C04_BOSS_2_WIN",
  "level": 18,
  "hp": 327,
  "atk": 24,
  "pdef": 20,
  "mdef": 20,
  "agi": 29,
  "exp": 126,
  "gold": 69,
  "six": {
   "STR": 24,
   "VIT": 40,
   "AGI": 29,
   "INT": 24,
   "SPI": 40,
   "LUK": 21
  },
  "stars": [
   2,
   3
  ],
  "skill": {
   "name": "咚鏘大合奏",
   "rate": 0.35,
   "act": "鑼和鼓一起敲，聲音震得地板跳起來",
   "kind": "magic",
   "hit": 0.5
  },
  "desc": "怪盜在旁指揮的發條鑼鼓。",
  "wake": "咚鏘號敲不動了，鼓棒掉下來；怪盜被自己的機關絆倒後逃走。",
  "q_nodes": [
   "國語-1023",
   "數學-1040",
   "自然-1022",
   "社會-1031"
  ]
 }
};
window.ITEMS_C04_DRAFT = {
 "c04_potion": {
  "name": "回復藥",
  "sprite": "item_c04_potion",
  "price": 22,
  "kind": "consumable",
  "effect": {
   "hp": 48
  },
  "desc": "回復 48 點體力。"
 },
 "c04_guide_card": {
  "name": "解說卡",
  "sprite": "item_c04_guide_card",
  "kind": "material",
  "price": 0,
  "quest": true,
  "desc": "被風吹走的解說卡。"
 },
 "c04_candy": {
  "name": "提神糖",
  "sprite": "item_c04_candy",
  "price": 22,
  "kind": "consumable",
  "effect": {
   "mp": 13
  },
  "desc": "回復 13 點魔力。"
 },
 "c04_meibu": {
  "name": "鴨賞",
  "sprite": "item_c04_meibu",
  "price": 55,
  "kind": "consumable",
  "effect": {
   "guard": 0.2,
   "battles": 3
  },
  "desc": "接下來 3 場戰鬥的防禦增加 20%。"
 },
 "c04_halfpotion": {
  "name": "小瓶回復藥",
  "sprite": "item_c04_halfpotion",
  "price": 12,
  "kind": "consumable",
  "effect": {
   "hp": 24
  },
  "desc": "回復 24 點體力。"
 },
 "c04_smoke": {
  "name": "煙霧彈",
  "sprite": "item_c04_smoke",
  "price": 11,
  "kind": "consumable",
  "effect": {
   "flee": true,
   "no_boss": true
  },
  "desc": "一般戰鬥一定能逃走，頭目戰不能用。"
 },
 "c04_sword": {
  "name": "檜木劍",
  "sprite": "item_c04_sword",
  "fam": "sword",
  "jobs": [
   "swordsman"
  ],
  "price": 380,
  "kind": "weapon",
  "atk": 10,
  "def": 0,
  "mp": 0,
  "desc": "檜木劍，攻擊 +10。"
 },
 "c04_axe": {
  "name": "卸木平台鉤",
  "sprite": "item_c04_axe",
  "fam": "axe",
  "jobs": [
   "swordsman",
   "sailor"
  ],
  "price": 380,
  "kind": "weapon",
  "atk": 10,
  "def": 0,
  "mp": 0,
  "desc": "卸木平台鉤，攻擊 +10。"
 },
 "c04_gloves": {
  "name": "竹編拳套",
  "sprite": "item_c04_gloves",
  "fam": "fist",
  "jobs": [
   "fighter"
  ],
  "price": 380,
  "kind": "weapon",
  "atk": 10,
  "def": 0,
  "mp": 0,
  "desc": "竹編拳套，攻擊 +10。"
 },
 "c04_staff": {
  "name": "蘭陽木杖",
  "sprite": "item_c04_staff",
  "fam": "staff",
  "jobs": [
   "mage",
   "priest"
  ],
  "price": 380,
  "kind": "weapon",
  "atk": 8,
  "def": 0,
  "mp": 7,
  "desc": "蘭陽木杖，攻擊 +8、魔力 +7。"
 },
 "c04_bow": {
  "name": "冬山河竹弓",
  "sprite": "item_c04_bow",
  "fam": "dagger",
  "jobs": [
   "dancer",
   "archer",
   "merchant"
  ],
  "price": 380,
  "kind": "weapon",
  "atk": 10,
  "def": 0,
  "mp": 0,
  "desc": "冬山河竹弓，攻擊 +10。"
 },
 "c04_clapper": {
  "name": "竹節響板",
  "sprite": "item_c04_clapper",
  "fam": "perform",
  "jobs": [
   "dancer",
   "bard",
   "jester"
  ],
  "price": 380,
  "kind": "weapon",
  "atk": 10,
  "def": 0,
  "mp": 0,
  "desc": "竹節響板，攻擊 +10。"
 },
 "c04_strawwhip": {
  "name": "稻草繩鞭",
  "sprite": "item_c04_strawwhip",
  "fam": "whip",
  "jobs": [
   "shepherd",
   "tamer"
  ],
  "price": 380,
  "kind": "weapon",
  "atk": 10,
  "def": 0,
  "mp": 0,
  "desc": "稻草繩鞭，攻擊 +10。"
 },
 "c04_dart": {
  "name": "節拍飛鏢",
  "sprite": "item_c04_dart",
  "fam": "knife",
  "jobs": [
   "thief"
  ],
  "price": 380,
  "kind": "weapon",
  "atk": 10,
  "def": 0,
  "mp": 0,
  "desc": "節拍飛鏢，攻擊 +10。"
 },
 "c04_heavy": {
  "name": "運材工作鎧",
  "sprite": "item_c04_heavy",
  "fam": "heavy",
  "jobs": [
   "swordsman",
   "sailor"
  ],
  "price": 300,
  "kind": "armor",
  "atk": 0,
  "def": 6,
  "mdef": 0,
  "mp": 0,
  "desc": "運材工作鎧，防禦 +6。"
 },
 "c04_light": {
  "name": "雨衣背心",
  "sprite": "item_c04_light",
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
  "price": 300,
  "kind": "armor",
  "atk": 0,
  "def": 6,
  "mdef": 0,
  "mp": 0,
  "desc": "雨衣背心，防禦 +6。"
 },
 "c04_robe": {
  "name": "雨霧長袍",
  "sprite": "item_c04_robe",
  "fam": "robe",
  "jobs": [
   "mage",
   "priest",
   "bard"
  ],
  "price": 300,
  "kind": "armor",
  "atk": 0,
  "def": 5,
  "mdef": 5,
  "mp": 0,
  "desc": "雨霧長袍，防禦 +5、魔防 +5。"
 },
 "c04_pump": {
  "name": "腳踏車打氣筒",
  "sprite": "item_c04_pump",
  "fam": "gen",
  "jobs": null,
  "price": 300,
  "kind": "weapon",
  "atk": 8,
  "def": 0,
  "mp": 0,
  "desc": "腳踏車打氣筒，攻擊 +8。"
 },
 "c04_hat": {
  "name": "腳踏車鍊條護腕",
  "sprite": "item_c04_hat",
  "fam": "gen",
  "jobs": null,
  "price": 240,
  "kind": "armor",
  "atk": 0,
  "def": 5,
  "mdef": 0,
  "mp": 0,
  "desc": "腳踏車鍊條護腕，防禦 +5。"
 },
 "c04_fine_staff": {
  "name": "太平山檜木杖（精良）",
  "sprite": "item_c04_fine_staff",
  "fam": "staff",
  "jobs": [
   "mage",
   "priest"
  ],
  "price": 840,
  "kind": "weapon",
  "atk": 10,
  "def": 0,
  "mp": 9,
  "desc": "太平山檜木杖（精良），攻擊 +10、魔力 +9。"
 },
 "c04_fine_heavy": {
  "name": "森林鐵道重鎧（精良）",
  "sprite": "item_c04_fine_heavy",
  "fam": "heavy",
  "jobs": [
   "swordsman",
   "sailor"
  ],
  "price": 660,
  "kind": "armor",
  "atk": 0,
  "def": 8,
  "mdef": 0,
  "mp": 0,
  "desc": "森林鐵道重鎧（精良），防禦 +8。"
 }
};
window.ITEM_ON_GET_C04_DRAFT = {};
window.SPAWNS_C04_DRAFT = {
 "Y02": [
  {
   "monster": "c04_northwind",
   "count": 2,
   "area": [
    14,
    17,
    16,
    8
   ],
   "note": "隧道口前廣場（從隧道吹出來的東北風）"
  },
  {
   "monster": "c04_drizzle",
   "count": 2,
   "area": [
    3,
    11,
    11,
    14
   ],
   "note": "西側草地"
  }
 ],
 "Y03": [
  {
   "monster": "c04_sawdust",
   "count": 2,
   "area": [
    2,
    2,
    22,
    11
   ],
   "note": "西側草地（發條木屑蟲）"
  },
  {
   "monster": "c04_sawdust",
   "count": 1,
   "area": [
    39,
    20,
    17,
    14
   ],
   "note": "東側草地"
  },
  {
   "monster": "c04_northwind",
   "count": 2,
   "area": [
    39,
    20,
    17,
    14
   ],
   "note": "東側草地"
  }
 ],
 "Y04": [
  {
   "monster": "c04_northwind",
   "count": 2,
   "area": [
    8,
    15,
    13,
    11
   ],
   "note": "親水公園草地"
  },
  {
   "monster": "c04_drizzle",
   "count": 2,
   "area": [
    36,
    13,
    11,
    11
   ],
   "note": "園區中央空地"
  }
 ],
 "Y05": [
  {
   "monster": "c04_northwind",
   "count": 1,
   "area": [
    2,
    28,
    12,
    9
   ],
   "note": "西南草地"
  },
  {
   "monster": "c04_drizzle",
   "count": 1,
   "area": [
    42,
    28,
    7,
    9
   ],
   "note": "東南草地"
  },
  {
   "monster": "b04_xiaosheng",
   "count": 1,
   "area": [
    27,
    18,
    1,
    1
   ],
   "boss": true,
   "quest": "Q4_C04_M6",
   "note": "廣場中央；第一段（歌仔戲小生變裝）→ 第二段原裝＋咚鏘號；M6 完成後不再出現",
   "at": {
    "x": 27,
    "y": 18
   },
   "respawn": "never"
  }
 ],
 "Y06": [
  {
   "monster": "c04_onsen_egg",
   "count": 2,
   "area": [
    7,
    25,
    14,
    11
   ],
   "note": "西南林間空地"
  },
  {
   "monster": "c04_onsen_egg",
   "count": 1,
   "area": [
    30,
    25,
    15,
    11
   ],
   "note": "東南林間空地"
  },
  {
   "monster": "c04_drizzle",
   "count": 1,
   "area": [
    30,
    25,
    15,
    11
   ],
   "note": "東南林間空地"
  }
 ],
 "YD1": [
  {
   "monster": "c04_lantern",
   "count": 3,
   "area": [
    3,
    16,
    25,
    13
   ],
   "note": "舊工具間"
  },
  {
   "monster": "c04_lantern",
   "count": 2,
   "area": [
    26,
    2,
    11,
    17
   ],
   "note": "北避車大廳"
  },
  {
   "monster": "c04_e_trolley",
   "count": 1,
   "area": [
    45,
    10,
    1,
    1
   ],
   "boss": true,
   "elite": true,
   "note": "滲水池室固定位置（精英；打倒後才能放水草）",
   "at": {
    "x": 45,
    "y": 10
   },
   "respawn": "never",
   "group": [
    "c04_lantern"
   ]
  }
 ],
 "YD2": [
  {
   "monster": "c04_lantern",
   "count": 2,
   "area": [
    4,
    25,
    14,
    9
   ],
   "note": "台車軌道廳"
  },
  {
   "monster": "c04_lantern",
   "count": 3,
   "area": [
    31,
    14,
    15,
    16
   ],
   "note": "東側避車大廳"
  },
  {
   "monster": "c04_tick",
   "count": 1,
   "area": [
    8,
    3,
    1,
    1
   ],
   "boss": true,
   "note": "迷宮小頭目（小頭目廳；軌道門後、主機關 C 前）",
   "at": {
    "x": 8,
    "y": 3
   },
   "respawn": "never"
  }
 ],
 "YK1": [
  {
   "monster": "c04_drizzle",
   "count": 1,
   "area": [
    20,
    18,
    14,
    8
   ],
   "except": [
    "28,18",
    "29,18",
    "30,18",
    "31,18",
    "28,19",
    "29,19",
    "30,19",
    "31,19",
    "32,19",
    "27,25",
    "28,25"
   ],
   "note": "J1→J2 寬水面"
  },
  {
   "monster": "c04_drizzle",
   "count": 1,
   "area": [
    10,
    12,
    18,
    6
   ],
   "except": [
    "27,13",
    "27,14",
    "10,15",
    "27,15",
    "10,16",
    "10,17"
   ],
   "note": "J2→J3 寬水面"
  },
  {
   "monster": "c04_northwind",
   "count": 1,
   "area": [
    4,
    2,
    16,
    10
   ],
   "except": [
    "16,2",
    "17,2",
    "18,2",
    "19,2",
    "18,3",
    "19,3",
    "13,5",
    "14,5",
    "15,5",
    "16,5",
    "17,5",
    "15,6",
    "16,6",
    "17,6",
    "18,6",
    "19,6",
    "9,7",
    "10,7",
    "11,7",
    "12,7",
    "13,7",
    "14,7",
    "15,7",
    "16,7",
    "17,7",
    "18,7",
    "19,7",
    "9,8",
    "10,8",
    "11,8",
    "12,8",
    "13,8",
    "14,8",
    "15,8",
    "16,8",
    "17,8",
    "18,8",
    "19,8",
    "9,9",
    "10,9",
    "11,9",
    "17,9",
    "18,9",
    "19,9"
   ],
   "note": "J3→J4 寬水面"
  }
 ]
};
window.SAFE_ZONES_C04_DRAFT = {
 "Y01": [
  [
   0,
   0,
   72,
   48
  ]
 ],
 "Y02": [
  [
   14,
   11,
   18,
   6
  ]
 ],
 "Y04": [
  [
   48,
   19,
   14,
   15
  ]
 ],
 "Y05": [
  [
   0,
   8,
   56,
   3
  ],
  [
   8,
   11,
   17,
   17
  ],
  [
   31,
   11,
   23,
   17
  ]
 ]
};
window.MAP_PATCH_C04_DRAFT = {
 "Y01": {
  "chapter": 4,
  "battle_bg": "c01_wanhua",
  "shop": {
   "x": 26,
   "y": 8,
   "npc": "c04_snack",
   "shop_id": "c04_food_yilan"
  }
 },
 "Y02": {
  "chapter": 4,
  "battle_bg": "c04_coast"
 },
 "Y03": {
  "chapter": 4,
  "battle_bg": "c04_logpond"
 },
 "Y04": {
  "chapter": 4,
  "battle_bg": "c04_river"
 },
 "Y05": {
  "chapter": 4,
  "battle_bg": "c04_plaza_night"
 },
 "Y06": {
  "chapter": 4,
  "battle_bg": "c04_geothermal"
 },
 "YI1": {
  "chapter": 4,
  "battle_bg": "town",
  "inn": {
   "x": 9,
   "y": 3,
   "npc": "c04_inn",
   "name": "蘭陽旅店",
   "price": 7,
   "freeIfBroke": true
  }
 },
 "YI2": {
  "chapter": 4,
  "battle_bg": "c01_museum"
 },
 "YI3": {
  "chapter": 4,
  "battle_bg": "town",
  "shop": {
   "x": 8,
   "y": 4,
   "npc": "c04_shop",
   "shop_id": "c04_item_yilan"
  },
  "extra_shops": [
   {
    "x": 19,
    "y": 4,
    "npc": "c04_smith",
    "shop_id": "c04_gear_yilan"
   }
  ]
 },
 "YD1": {
  "chapter": 4,
  "battle_bg": "c04_tunnel"
 },
 "YD2": {
  "chapter": 4,
  "battle_bg": "c04_tunnel"
 },
 "YK1": {
  "chapter": 4,
  "battle_bg": "c04_reed_night"
 }
};
window.SHOPS_C04_DRAFT = {
 "c04_food_yilan": {
  "name": "名產攤",
  "items": [
   "c04_meibu"
  ]
 },
 "c04_item_yilan": {
  "name": "道具店",
  "items": [
   "c04_potion",
   "c04_halfpotion",
   "c04_candy",
   "c04_smoke",
   "eraser",
   "guide"
  ],
  "item_overrides": {
   "eraser": {
    "price": 59
   },
   "guide": {
    "price": 73
   }
  }
 },
 "c04_gear_yilan": {
  "name": "武器防具店",
  "items": [
   "c04_sword",
   "c04_axe",
   "c04_gloves",
   "c04_staff",
   "c04_bow",
   "c04_clapper",
   "c04_strawwhip",
   "c04_dart",
   "c04_heavy",
   "c04_light",
   "c04_robe",
   "c04_pump",
   "c04_hat",
   "c04_fine_staff",
   "c04_fine_heavy"
  ]
 }
};
window.JOKE_CARDS = Object.assign(window.JOKE_CARDS || {}, {
 "JOKE_C04_1": {
  "q": "蛋為什麼最喜歡去清水地熱？",
  "a": "因為泡完湯，心情就變得很「蛋」定！",
  "note": "我煮的蛋，殼總是剝不乾淨。"
 },
 "JOKE_C04_2": {
  "q": "小生的袖子為什麼那麼長？",
  "a": "因為他每次揮手，都想跟最後一排的觀眾打招呼！",
  "note": "不准笑！袖子長很帥！"
 },
 "JOKE_C04_3": {
  "q": "什麼笑話跟舊草嶺隧道一樣？",
  "a": "很長很長，講完要兩千多公尺！",
  "note": "這個笑話我騎腳踏車講了 20 分鐘。"
 }
});
window.CURRICULUM_C04_DRAFT = {
 "nodes": {
  "國語-1023": {
   "subject": "國語",
   "term": "上",
   "unit": 2,
   "lesson": 3,
   "seq": 1023,
   "label": "第 6 課〈又遠又近的月亮〉",
   "codes": [],
   "teach_card": "TC_CH_1023",
   "draft": true
  },
  "數學-1040": {
   "subject": "數學",
   "term": "上",
   "unit": 4,
   "lesson": 0,
   "seq": 1040,
   "label": "第4單元 假分數與帶分數（4-1 認識真分數、假分數與帶分數／4-2 假分數與帶分數互換／4-3 分數的大小比較）",
   "codes": [],
   "teach_card": "TC_MA_1040",
   "draft": true
  },
  "自然-1022": {
   "subject": "自然",
   "term": "上",
   "unit": 2,
   "lesson": 2,
   "seq": 1022,
   "label": "2-2 水生植物",
   "codes": [],
   "teach_card": "TC_SC_1022",
   "draft": true
  },
  "社會-1031": {
   "subject": "社會",
   "term": "上",
   "unit": 3,
   "lesson": 1,
   "seq": 1031,
   "label": "3-1 家鄉的人口組成",
   "codes": [],
   "teach_card": "TC_SO_1031",
   "draft": true
  }
 },
 "route": [
  "Y01"
 ],
 "maps": {
  "Y01": {
   "add": [
    "國語-1023",
    "數學-1040",
    "自然-1022",
    "社會-1031"
   ]
  }
 },
 "inherit": {
  "Y02": "Y01",
  "Y03": "Y01",
  "Y04": "Y01",
  "Y05": "Y01",
  "Y06": "Y01",
  "YI1": "Y01",
  "YI2": "Y01",
  "YI3": "Y01",
  "YD1": "Y01",
  "YD2": "Y01",
  "YK1": "Y01"
 }
};
window.TEACH_CARDS_C04_DRAFT = {
 "TC_CH_1023": {
  "node": "國語-1023",
  "title": "第 6 課〈又遠又近的月亮〉",
  "example": "在羅東的林場「推」木頭、「拉」繩子，兩個字都是提手旁，都要用手。",
  "point": "看到不認識的字，先看部首，猜猜它和什麼有關。再讀整句話，想想意思。",
  "status": "draft"
 },
 "TC_MA_1040": {
  "node": "數學-1040",
  "title": "第4單元 假分數與帶分數（4-1 認識真分數、假分數與帶分數／4-2 假分數與帶分數互換／4-3 分數的大小比較）",
  "example": "每個蛋糕切成 6 塊，17 塊就是 17/6 個。17÷6＝2 餘 5，也就是 2又5/6 個。",
  "point": "分子和分母一樣大，或比分母大，就是假分數。換成帶分數，用分子除以分母。",
  "status": "draft"
 },
 "TC_SC_1022": {
  "node": "自然-1022",
  "title": "2-2 水生植物",
  "example": "在羅東的水池邊看水草，先看葉子在水面上、貼著水面，還是泡在水裡。",
  "point": "水生植物的樣子，能幫它在水裡生活。有的莖葉很軟，有的身體裡藏著空氣。",
  "status": "draft"
 },
 "TC_SO_1031": {
  "node": "社會-1031",
  "title": "3-1 家鄉的人口組成",
  "example": "宜蘭市很熱鬧，住的人多；清水地熱在山裡，住的人比較少。",
  "point": "地勢平坦、交通方便、工作多的地方，通常人口比較多。人口可以分成幼年、青壯年和老年。",
  "status": "draft"
 }
};
window.QUESTIONS_C04_DRAFT = [
 {
  "id": "CH4-1023-001",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第六課 又遠又近的月亮",
  "node": 1023,
  "source_ref": "翰林 四上 國語 第六課〈又遠又近的月亮〉生字「坑」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-1",
   "國語 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-sound",
  "variant_group": "CH4-sound-L06",
  "level": 1,
  "type": "choice",
  "scene": "月亮表面有很多大大小小的坑洞。",
  "stem": "「坑洞」的「坑」，注音是哪一個？",
  "options": [
   "ㄎㄥ",
   "ㄎㄥˋ",
   "ㄎㄢˇ",
   "ㄎㄤˋ"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "tone-4",
   "phonetic-kan",
   "phonetic-kang"
  ],
  "option_why": [
   "",
   "「坑」是第一聲，不是第四聲。",
   "ㄎㄢˇ是「砍樹」的「砍」。",
   "ㄎㄤˋ是「抵抗」的「抗」。"
  ],
  "hints": [
   "第1層：「坑」不念右邊「亢」的音。",
   "第2層：它的韻母是ㄥ。",
   "第3層：讀讀看「挖一個坑」，「坑」的聲音是平平的、往上揚，還是往下降？"
  ],
  "explanation": "「坑」念ㄎㄥ，是地面凹下去的地方，例如「坑洞」「坑道」。它不念右邊「亢」的音。",
  "read_aloud": "none",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1023-002",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第六課 又遠又近的月亮",
  "node": 1023,
  "source_ref": "翰林 四上 國語 第六課〈又遠又近的月亮〉生字「距」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-1",
   "國語 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-sound",
  "variant_group": "CH4-sound-L06",
  "level": 1,
  "type": "choice",
  "scene": "阿咕量一量教室門口到樓梯的距離。",
  "stem": "「距離」的「距」，注音是哪一個？",
  "options": [
   "ㄐㄩˇ",
   "ㄐㄩˋ",
   "ㄐㄩ",
   "ㄑㄩˋ"
  ],
  "answer": 1,
  "option_tags": [
   "phonetic-ju3",
   "ok",
   "tone-1",
   "initial-q"
  ],
  "option_why": [
   "ㄐㄩˇ是「規矩」的「矩」。",
   "",
   "ㄐㄩ是「居住」的「居」。",
   "ㄑㄩˋ是「去」的音，聲母不對。"
  ],
  "hints": [
   "第1層：「距」右邊是「巨」。",
   "第2層：「距」和「巨大」的「巨」同音。",
   "第3層：小心！「規矩」的「矩」右邊也有「巨」，可是聲調不一樣。"
  ],
  "explanation": "「距」念ㄐㄩˋ，和「巨」同音；足字旁的「距」常用在「距離」，表示相隔多遠。",
  "read_aloud": "none",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1023-003",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第六課 又遠又近的月亮",
  "node": 1023,
  "source_ref": "翰林 四上 國語 第六課〈又遠又近的月亮〉生字「餅」、語詞「月餅」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-1",
   "國語 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-sound",
  "variant_group": "CH4-sound-L06",
  "level": 2,
  "type": "choice",
  "scene": "中秋節到了，阿嬤切了一塊月餅給阿咕。",
  "stem": "「月餅」的「餅」，注音是哪一個？",
  "options": [
   "ㄆㄧㄣ",
   "ㄅㄧㄥˋ",
   "ㄅㄧㄥˇ",
   "ㄅㄧㄣˇ"
  ],
  "answer": 2,
  "option_tags": [
   "phonetic-pin",
   "tone-4",
   "ok",
   "final-n"
  ],
  "option_why": [
   "ㄆㄧㄣ是「拼圖」的「拼」。",
   "ㄅㄧㄥˋ是「合併」的「併」。",
   "",
   "韻母是ㄥ，不是ㄣ。"
  ],
  "hints": [
   "第1層：「餅」右邊的部件和「拼」「併」一樣。",
   "第2層：韻母要念ㄥ，不是ㄣ。",
   "第3層：「餅」和「併」的聲母一樣，聲調卻不一樣。讀讀看「餅乾」。"
  ],
  "explanation": "「餅」念ㄅㄧㄥˇ。要注意韻母是ㄥ不是ㄣ，也不要念成「拼」或「併」的音。",
  "read_aloud": "none",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1023-004",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第六課 又遠又近的月亮",
  "node": 1023,
  "source_ref": "翰林 四上 國語 第六課〈又遠又近的月亮〉生字「館」、語詞「圖書館」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-4",
   "國語 Ab-Ⅱ-3"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-shape",
  "variant_group": "CH4-shape-L06",
  "level": 1,
  "type": "choice",
  "scene": "放學後，阿咕想去借幾本講月亮的書。",
  "stem": "「他到圖書＿借書。」空格要填哪一個字？",
  "options": [
   "管",
   "官",
   "關",
   "館"
  ],
  "answer": 3,
  "option_tags": [
   "shape-bamboo",
   "shape-part",
   "homophone-guan",
   "ok"
  ],
  "option_why": [
   "「管」是竹部，是水管、管理的管。",
   "「官」是做官的官，不是地方。",
   "「關」是關門的關，不是場所。",
   ""
  ],
  "hints": [
   "第1層：這是讓大家看書、借書的地方。",
   "第2層：這個字的部首和「飯」「餅」一樣。",
   "第3層：管、官、關各是什麼意思？放進「圖書＿」說得通嗎？"
  ],
  "explanation": "「圖書館」的「館」是食部，表示供人活動的房舍、場所，例如博物館、美術館。管、官、關的意思都不同。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1023-005",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第六課 又遠又近的月亮",
  "node": 1023,
  "source_ref": "翰林 四上 國語 第六課〈又遠又近的月亮〉生字「隕」、語詞「隕石」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-4",
   "國語 Ab-Ⅱ-3"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-shape",
  "variant_group": "CH4-shape-L06",
  "level": 2,
  "type": "choice",
  "scene": "博物館裡展示一塊從太空掉到地球上的石頭。",
  "stem": "「＿石」是從太空掉落的石塊，空格要填哪個字？",
  "options": [
   "隕",
   "圓",
   "員",
   "損"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "shape-enclosure",
   "shape-part",
   "shape-hand"
  ],
  "option_why": [
   "",
   "「圓」是圓形的圓。",
   "「員」是人員的員。",
   "「損」是手部，是損壞的損。"
  ],
  "hints": [
   "第1層：這個字有「掉下來、墜落」的意思。",
   "第2層：四個字右邊或裡面都有「員」，要看另一半。",
   "第3層：從高處掉下來和山坡、高低有關，看看哪個字有表示「山丘」的部首。"
  ],
  "explanation": "「隕」是阜部，有墜落的意思，「隕石」就是從太空墜落到地球、月球等星球表面的石塊。損、圓、員的意思都不同。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1023-006",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第六課 又遠又近的月亮",
  "node": 1023,
  "source_ref": "翰林 四上 國語 第六課〈又遠又近的月亮〉生字「撞」「狀」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-4",
   "國語 Ab-Ⅱ-3"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-shape",
  "variant_group": "CH4-shape-L06",
  "level": 2,
  "type": "choice",
  "scene": "阿哲在走廊上踢球，阿咕趕快提醒他。",
  "stem": "「小心！不要讓球＿到窗戶。」空格要填哪個字？",
  "options": [
   "壯",
   "撞",
   "童",
   "狀"
  ],
  "answer": 1,
  "option_tags": [
   "homophone-zhuang",
   "ok",
   "shape-part",
   "homophone-zhuang"
  ],
  "option_why": [
   "「壯」是強壯的壯。",
   "",
   "「童」是兒童的童。",
   "「狀」是形狀的狀。"
  ],
  "hints": [
   "第1層：這裡是「用力碰上去」的意思。",
   "第2層：有三個選項念起來一樣，要看意思選字。",
   "第3層：放進句子讀讀看：「球形狀到窗戶」「球強壯到窗戶」說得通嗎？"
  ],
  "explanation": "「撞」是手部，意思是用力碰上去，例如「撞到」「撞擊」。狀（形狀）、壯（強壯）和撞同音，要看意思選字。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1023-007",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第六課 又遠又近的月亮",
  "node": 1023,
  "source_ref": "翰林 四上 國語 第六課〈又遠又近的月亮〉生字「距」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-4",
   "國語 Ab-Ⅱ-3"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-shape",
  "variant_group": "CH4-shape-L06",
  "level": 2,
  "type": "choice",
  "scene": "阿咕和阿哲比一比，誰家離學校比較遠。",
  "stem": "「我家和學校的＿離大約一公里。」空格填哪個字？",
  "options": [
   "拒",
   "巨",
   "距",
   "矩"
  ],
  "answer": 2,
  "option_tags": [
   "shape-hand",
   "shape-part",
   "ok",
   "shape-arrow"
  ],
  "option_why": [
   "「拒」是手部，是拒絕的拒。",
   "「巨」是巨大的巨。",
   "",
   "「矩」是規矩的矩。"
  ],
  "hints": [
   "第1層：這裡說的是兩個地方隔多遠。",
   "第2層：要用腳走才知道遠近，和腳有關。",
   "第3層：拒絕、巨大、規矩，這些詞和「隔多遠」有關係嗎？"
  ],
  "explanation": "「距離」的「距」是足部，表示相隔的遠近。拒（拒絕）、巨（巨大）、矩（規矩）右邊都有「巨」，要看左邊分辨。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1023-008",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第六課 又遠又近的月亮",
  "node": 1023,
  "source_ref": "翰林 四上 國語 第六課〈又遠又近的月亮〉生字「館」「隕」「撞」「坑」「狀」「射」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-4",
   "國語 Ab-Ⅱ-3"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-shape",
  "variant_group": "CH4-shape-L06",
  "level": 4,
  "type": "multi",
  "scene": "阿咕幫同學檢查作文，要找出沒有錯字的句子。",
  "stem": "下面哪些句子沒有錯字？（可以選不只一個）",
  "options": [
   "月亮的形壯每天不同。",
   "圖書館裡很安靜。",
   "太陽光照設在月亮上。",
   "隕石撞擊地面，留下坑洞。"
  ],
  "answer": [
   1,
   3
  ],
  "option_tags": [
   "zhuang-swap",
   "ok",
   "she-swap",
   "ok"
  ],
  "option_why": [
   "「形狀」的狀是犬部，不是強壯的壯。",
   "",
   "「照射」的射是寸部，不是設計的設。",
   ""
  ],
  "hints": [
   "第1層：一句一句看，特別注意念起來一樣的字。",
   "第2層：「形ㄓㄨㄤˋ」說的是樣子。",
   "第3層：「照ㄕㄜˋ」說的是光線投過去。"
  ],
  "explanation": "第一、二句正確。第三句應寫「形狀」，第四句應寫「照射」。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1023-009",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第六課 又遠又近的月亮",
  "node": 1023,
  "source_ref": "翰林 四上 國語 第六課〈又遠又近的月亮〉生字「館」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-3",
   "國語 4-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-radical",
  "variant_group": "CH4-radical-L06",
  "level": 1,
  "type": "choice",
  "scene": "阿咕在字典裡查「館」這個字。",
  "stem": "「館」的部首是哪一個？",
  "options": [
   "宀部",
   "人部",
   "竹部",
   "食部"
  ],
  "answer": 3,
  "option_tags": [
   "in-phonetic",
   "unrelated",
   "shape-confuse",
   "ok"
  ],
  "option_why": [
   "「宀」在右邊「官」的上面，不是部首。",
   "「館」裡面沒有人字旁。",
   "竹部是「管」的部首。",
   ""
  ],
  "hints": [
   "第1層：先看字的左邊。",
   "第2層：左邊的部件和「飯」「餅」的左邊一樣。",
   "第3層：右邊的「官」是幫忙表示讀音的，部首要看另一半。"
  ],
  "explanation": "「館」的部首是食部（飠），右邊的「官」是表音的部分。「管」才是竹部。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1023-010",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第六課 又遠又近的月亮",
  "node": 1023,
  "source_ref": "翰林 四上 國語 第六課〈又遠又近的月亮〉生字「距」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-3",
   "國語 4-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-radical",
  "variant_group": "CH4-radical-L06",
  "level": 2,
  "type": "choice",
  "scene": "阿哲在字典裡查「距」這個字。",
  "stem": "「距」的部首是哪一個？",
  "options": [
   "足部",
   "工部",
   "口部",
   "走部"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "in-phonetic",
   "in-part",
   "shape-confuse"
  ],
  "option_why": [
   "",
   "「工」在右邊「巨」裡面，不是部首。",
   "「口」只是左邊足字的一部分。",
   "走部是「起」「趕」的部首。"
  ],
  "hints": [
   "第1層：先看字的左邊。",
   "第2層：左邊的部件和「跑」「跳」一樣。",
   "第3層：右邊的「巨」是幫忙表示讀音的，部首要看另一半。"
  ],
  "explanation": "「距」的部首是足部，和「跑」「跳」「踢」一樣；右邊的「巨」是表音的部分。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1023-011",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第六課 又遠又近的月亮",
  "node": 1023,
  "source_ref": "翰林 四上 國語 第六課〈又遠又近的月亮〉生字「隕」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-3",
   "國語 4-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-radical",
  "variant_group": "CH4-radical-L06",
  "level": 3,
  "type": "choice",
  "scene": "阿咕發現「隕」和「郵」都有「阝」，可是一個在左、一個在右。",
  "stem": "「隕」左邊的「阝」，屬於哪一個部首？",
  "options": [
   "貝部",
   "阜部",
   "邑部",
   "口部"
  ],
  "answer": 1,
  "option_tags": [
   "in-phonetic",
   "ok",
   "right-fu",
   "in-phonetic"
  ],
  "option_why": [
   "「貝」在右邊「員」的下面，不是部首。",
   "",
   "邑部是寫在右邊的阝，像「郵」「都」。",
   "「口」在右邊「員」的上面，不是部首。"
  ],
  "hints": [
   "第1層：「阝」寫在左邊和寫在右邊，部首不一樣。",
   "第2層：寫在右邊的阝是邑部。",
   "第3層：寫在左邊的阝和山丘、高低有關。"
  ],
  "explanation": "寫在左邊的「阝」是阜部，和山丘、高低有關，例如「隕」「陸」「階」；寫在右邊的「阝」是邑部，例如「郵」「都」。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1023-012",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第六課 又遠又近的月亮",
  "node": 1023,
  "source_ref": "翰林 四上 國語 第六課〈又遠又近的月亮〉生字「館」「餅」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-3",
   "國語 4-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-radical",
  "variant_group": "CH4-radical-L06",
  "level": 2,
  "type": "multi",
  "scene": "阿咕把左邊有「飠」的字圈起來。",
  "stem": "下面哪些字的部首是「食」？（可以選不只一個）",
  "options": [
   "官",
   "館",
   "餅",
   "拼"
  ],
  "answer": [
   1,
   2
  ],
  "option_tags": [
   "in-phonetic",
   "ok",
   "ok",
   "hand-radical"
  ],
  "option_why": [
   "「官」的部首是宀，沒有食字旁。",
   "",
   "",
   "「拼」左邊是提手旁，部首是手。"
  ],
  "hints": [
   "第1層：食部的字，左邊常寫成「飠」。",
   "第2層：注意「官」「拼」的左邊。",
   "第3層：找左邊是「飠」的字。"
  ],
  "explanation": "「館」「餅」左邊是「飠」，部首都是食；「官」是宀部，「拼」是手部。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1023-013",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第六課 又遠又近的月亮",
  "node": 1023,
  "source_ref": "翰林 四上 國語 第六課〈又遠又近的月亮〉語詞「隕石」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-5",
   "國語 Ab-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-meaning",
  "variant_group": "CH4-meaning-L06",
  "level": 1,
  "type": "choice",
  "scene": "新聞說，科學家在沙漠裡找到一塊隕石。",
  "stem": "「隕石」是什麼？",
  "options": [
   "工人用來蓋房子的磚",
   "火山噴出來的岩漿",
   "從太空掉到星球上的石頭",
   "河水沖刷成的圓石頭"
  ],
  "answer": 2,
  "option_tags": [
   "brick",
   "lava",
   "ok",
   "river-stone"
  ],
  "option_why": [
   "磚是人做的，不是隕石。",
   "岩漿是火山噴出的，不是太空來的。",
   "",
   "河裡的圓石頭不是從太空來的。"
  ],
  "hints": [
   "第1層：「隕」有墜落、掉下來的意思。",
   "第2層：它是從很高很遠的地方掉下來的。",
   "第3層：磚、岩漿、河邊的圓石頭，在地球上就找得到；哪一個不是？"
  ],
  "explanation": "「隕石」是由太空墜落到地球、月球或其他星球表面的石塊或鐵塊。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1023-014",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第六課 又遠又近的月亮",
  "node": 1023,
  "source_ref": "翰林 四上 國語 第六課〈又遠又近的月亮〉語詞「平均」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-5",
   "國語 Ab-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-meaning",
  "variant_group": "CH4-meaning-L06",
  "level": 2,
  "type": "choice",
  "scene": "老師把二十枝彩色筆平均分給四組。",
  "stem": "這裡的「平均」是什麼意思？",
  "options": [
   "全部給同一組",
   "分得愈多愈好",
   "想給多少就給多少",
   "每一組分到的一樣多"
  ],
  "answer": 3,
  "option_tags": [
   "opposite",
   "unrelated",
   "random",
   "ok"
  ],
  "option_why": [
   "全部給一組，其他組都沒有，不平均。",
   "平均不是愈多愈好，而是一樣多。",
   "隨便分會有多有少，不是平均。",
   ""
  ],
  "hints": [
   "第1層：「均」有相等、沒有多少差別的意思。",
   "第2層：四組要分得公平。",
   "第3層：每組拿到的數量要怎麼樣？"
  ],
  "explanation": "「平均」是分量一致、沒有多少的差別。二十枝筆平均分給四組，每組都分到一樣多。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1023-015",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第六課 又遠又近的月亮",
  "node": 1023,
  "source_ref": "翰林 四上 國語 第六課〈又遠又近的月亮〉語詞「距離」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-5",
   "國語 Ab-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-meaning",
  "variant_group": "CH4-meaning-L06",
  "level": 2,
  "type": "choice",
  "scene": "阿咕問：「月亮和地球的距離有多遠？」",
  "stem": "「距離」是什麼意思？",
  "options": [
   "兩個地方相隔的遠近",
   "東西有多重多輕",
   "走路走得多快",
   "天氣有多冷多熱"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "weight",
   "speed",
   "temperature"
  ],
  "option_why": [
   "",
   "重量是輕重，不是遠近。",
   "走多快是速度，不是遠近。",
   "冷熱是溫度，不是遠近。"
  ],
  "hints": [
   "第1層：題目問月亮和地球「有多遠」。",
   "第2層：「距」和相隔多遠有關。",
   "第3層：「有多遠」問的是重量、速度、溫度，還是別的？"
  ],
  "explanation": "「距離」是時間或空間相隔的長度，例如月亮和地球平均相距大約 38 萬公里。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1023-016",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第六課 又遠又近的月亮",
  "node": 1023,
  "source_ref": "翰林 四上 國語 第六課〈又遠又近的月亮〉語詞「揭開」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-4",
   "國語 4-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-polysemy",
  "variant_group": "CH4-meaning-L06",
  "level": 4,
  "type": "choice",
  "scene": "阿咕說：「『揭開』可以是用手打開，也可以是讓事情的真相露出來。」",
  "stem": "哪一句的「揭開」，是「讓真相顯露出來」的意思？",
  "options": [
   "姊姊揭開鍋蓋看湯滾了沒。",
   "科學家揭開了月球坑洞的祕密。",
   "弟弟揭開被子跳下床。",
   "媽媽揭開蒸籠，香味飄出來。"
  ],
  "answer": 1,
  "option_tags": [
   "open-sense",
   "ok",
   "open-sense",
   "open-sense"
  ],
  "option_why": [
   "掀開鍋蓋是用手打開東西。",
   "",
   "掀開被子是用手打開東西。",
   "掀開蒸籠是用手打開東西。"
  ],
  "hints": [
   "第1層：先找出哪幾句是用手把東西打開。",
   "第2層：剩下的那一句，打開的不是看得到的東西。",
   "第3層：哪一句揭開以後，看到的不是東西，而是一件以前不知道的事？"
  ],
  "explanation": "「揭開」有兩個意思：一是掀開、打開，例如揭開鍋蓋；二是讓事實顯露出來，例如揭開祕密。只有「科學家揭開了月球坑洞的祕密」是第二個意思。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1023-017",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第六課 又遠又近的月亮",
  "node": 1023,
  "source_ref": "翰林 四上 國語 第六課〈又遠又近的月亮〉語詞「照射」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-6",
   "國語 4-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-use",
  "variant_group": "CH4-use-L06",
  "level": 2,
  "type": "choice",
  "scene": "阿咕在想：月亮自己不會發光，為什麼看起來亮亮的？",
  "stem": "「太陽光＿月亮，月亮才看起來亮亮的。」要填哪個詞？",
  "options": [
   "揭開",
   "平均",
   "照射",
   "撞擊"
  ],
  "answer": 2,
  "option_tags": [
   "wrong-action",
   "wrong-word",
   "ok",
   "wrong-action"
  ],
  "option_why": [
   "揭開是掀開或顯露，不適合。",
   "平均是一樣多，不是動作。",
   "",
   "撞擊是用力碰撞，光不會撞月亮。"
  ],
  "hints": [
   "第1層：說的是光線的動作。",
   "第2層：光線從太陽投到月亮上。",
   "第3層：哪個詞是「照耀投射」的意思？"
  ],
  "explanation": "「照射」是照耀投射。月亮本身不發光，是太陽光照射在月亮上，我們才看得見亮亮的月亮。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1023-018",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第六課 又遠又近的月亮",
  "node": 1023,
  "source_ref": "翰林 四上 國語 第六課〈又遠又近的月亮〉語詞「撞擊」「坑洞」「距離」「照射」「形狀」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-6",
   "國語 4-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-use",
  "variant_group": "CH4-use-L06",
  "level": 3,
  "type": "multi",
  "scene": "阿咕用新學的詞語造了四個句子。",
  "stem": "下面哪些句子的詞語用得正確？（可以選不只一個）",
  "options": [
   "隕石撞擊月球表面，留下坑洞。",
   "他把書照射在書架上。",
   "兩棵樹的距離大約三公尺。",
   "小狗的形狀非常開心。"
  ],
  "answer": [
   0,
   2
  ],
  "option_tags": [
   "ok",
   "wrong-usage",
   "ok",
   "wrong-usage"
  ],
  "option_why": [
   "",
   "放書要用「放」，照射是光的動作。",
   "",
   "形狀是外表樣子，不能形容心情。"
  ],
  "hints": [
   "第1層：一句一句想詞語的意思。",
   "第2層：照射說的是光線，形狀說的是外表樣子。",
   "第3層：心情開心不能用「形狀」。"
  ],
  "explanation": "第一、二句正確。「照射」是光線投射，不能用在放書；「形狀」是外貌、樣子，不能用來說心情。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1023-019",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第六課 又遠又近的月亮",
  "node": 1023,
  "source_ref": "翰林 四上 國語 第六課〈又遠又近的月亮〉語詞「圖書館」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-7",
   "國語 4-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-build",
  "variant_group": "CH4-use-L06",
  "level": 4,
  "type": "choice",
  "scene": "阿咕說：「圖書館是讓大家去看書、參加活動的公共場所。」",
  "stem": "哪個詞語的「館」，和「圖書館」的「館」意思一樣？",
  "options": [
   "旅館",
   "餐館",
   "茶館",
   "博物館"
  ],
  "answer": 3,
  "option_tags": [
   "lodging-sense",
   "food-sense",
   "food-sense",
   "ok"
  ],
  "option_why": [
   "旅館的館是讓客人住宿的地方。",
   "餐館的館是讓客人吃東西的店。",
   "茶館的館是讓客人喝茶的店。",
   ""
  ],
  "hints": [
   "第1層：「館」有好幾個意思。",
   "第2層：圖書館是讓大家進行文化活動的公共場所。",
   "第3層：哪一個也是去參觀、學習的公共場所？"
  ],
  "explanation": "依《重編國語辭典》，「館」可以指住宿的地方（旅館）、飲食的店（餐館、茶館），也可以指進行文化活動的公共場所（圖書館、博物館、美術館）。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1023-020",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第六課 又遠又近的月亮",
  "node": 1023,
  "source_ref": "翰林 四上 國語 第六課〈又遠又近的月亮〉語詞「公里」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-9"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-measure-word",
  "variant_group": "CH4-build-L06",
  "level": 2,
  "type": "choice",
  "scene": "阿咕查到：月亮和地球的平均距離，大約是 38 萬＿。",
  "stem": "空格要填哪一個單位？",
  "options": [
   "公里",
   "公分",
   "公斤",
   "公升"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "too-small",
   "weight-unit",
   "volume-unit"
  ],
  "option_why": [
   "",
   "公分太小了，量很遠的距離不用公分。",
   "公斤是重量的單位。",
   "公升是容量的單位。"
  ],
  "hints": [
   "第1層：要量的是距離，很遠很遠。",
   "第2層：量長度的單位有好幾種。",
   "第3層：量很長的路程用哪個單位？"
  ],
  "explanation": "「公里」是長度單位，一公里等於 1000 公尺，用來量很遠的距離。月亮和地球的平均距離大約是 38 萬公里。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1023-021",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第六課 又遠又近的月亮",
  "node": 1023,
  "source_ref": "翰林 四上 國語 第六課〈又遠又近的月亮〉生字「坑」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-1",
   "國語 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-stroke-count",
  "variant_group": "CH4-radical-L06",
  "level": 2,
  "type": "number",
  "scene": "阿咕在格子簿上寫生字「坑」，邊寫邊數筆畫。",
  "stem": "「坑」這個字一共有幾畫？",
  "options": [],
  "answer": 7,
  "option_tags": null,
  "option_why": null,
  "unit_label": "畫",
  "wrong_why": {
   "6": "再數一次：左邊「土」3 畫，右邊「亢」4 畫。",
   "8": "「亢」只有 4 畫，合起來是 7 畫。"
  },
  "hints": [
   "第1層：把「坑」分成左邊和右邊。",
   "第2層：左邊「土」是 3 畫。",
   "第3層：右邊「亢」上面是「亠」，下面是「几」，各數一數再加起來。"
  ],
  "explanation": "「坑」＝左邊「土」3 畫＋右邊「亢」4 畫，一共 7 畫。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1023-022",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第六課 又遠又近的月亮",
  "node": 1023,
  "source_ref": "翰林 四上 國語 第六課〈又遠又近的月亮〉語詞「隕石」「撞擊」「坑洞」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 5-Ⅱ-4",
   "國語 Ab-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-sentence",
  "variant_group": "CH4-build-L06",
  "level": 3,
  "type": "order",
  "scene": "阿咕把一句講月球坑洞的話剪成四段，要排回去。",
  "stem": "把句子排成通順的一句話。",
  "options": [
   "留下了大大小小的坑洞。",
   "很久很久以前，",
   "撞擊月球的表面，",
   "許多隕石從太空飛來，"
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
   "第2層：再說是什麼東西、從哪裡來。",
   "第3層：最後一段要用句號，前面幾段都用逗號。"
  ],
  "explanation": "通順的句子是：「很久很久以前，許多隕石從太空飛來，撞擊月球的表面，留下了大大小小的坑洞。」時間→誰→做什麼→結果。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-04-101",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "4 假分數與帶分數",
  "node": 1040,
  "source_ref": "翰林 四上 數學 第4單元〈假分數與帶分數〉4-1 認識真分數、假分數與帶分數（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-5",
  "concept": "MA4-frac-proper-improper",
  "variant_group": "MA4-04-name",
  "level": 1,
  "type": "choice",
  "scene": "阿咕把四張分數卡排在桌上。",
  "stem": "下面哪一個是假分數？",
  "options": [
   "7/4",
   "2/9",
   "1/6",
   "3/5"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "proper",
   "proper",
   "proper"
  ],
  "option_why": [
   "",
   "分子 2 比分母 9 小，是真分數。",
   "分子 1 比分母 6 小，是真分數。",
   "分子 3 比分母 5 小，是真分數。"
  ],
  "hints": [
   "第1層：比一比分子和分母誰大。",
   "第2層：分子比分母小的是真分數。",
   "第3層：分子大於或等於分母的是假分數。"
  ],
  "explanation": "分子大於或等於分母的分數叫做假分數。7/4（四分之七）的分子 7 比分母 4 大，所以是假分數。",
  "fictional_numbers": false,
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-04-102",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "4 假分數與帶分數",
  "node": 1040,
  "source_ref": "翰林 四上 數學 第4單元〈假分數與帶分數〉4-1 認識真分數、假分數與帶分數（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-5",
  "concept": "MA4-frac-proper-improper",
  "variant_group": "MA4-04-name",
  "level": 2,
  "type": "multi",
  "scene": "阿哲要把真分數卡收進藍色盒子。",
  "stem": "下面哪些是真分數？（可以選不只一個）",
  "options": [
   "2/3",
   "6/6",
   "5/8",
   "9/7"
  ],
  "answer": [
   0,
   2
  ],
  "option_tags": [
   "ok",
   "equal-improper",
   "ok",
   "improper"
  ],
  "option_why": [
   "",
   "分子等於分母，是假分數，等於 1。",
   "",
   "分子 9 比分母 7 大，是假分數。"
  ],
  "hints": [
   "第1層：真分數的分子比分母小。",
   "第2層：分子等於分母時，不算真分數。",
   "第3層：一張一張比分子和分母。"
  ],
  "explanation": "分子比分母小的分數是真分數，所以 2/3 和 5/8 是真分數；6/6 分子等於分母、9/7 分子比分母大，都是假分數。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-04-103",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "4 假分數與帶分數",
  "node": 1040,
  "source_ref": "翰林 四上 數學 第4單元〈假分數與帶分數〉4-1 認識真分數、假分數與帶分數（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-5",
  "concept": "MA4-frac-unit-count",
  "variant_group": "MA4-04-unit",
  "level": 2,
  "type": "number",
  "scene": "兩條一樣的蛋糕捲，每條都平分成 4 片，每一片是 1/4 條。阿咕拿了 7 片。",
  "stem": "7/4 條是幾個 1/4 條？",
  "options": [],
  "answer": 7,
  "option_tags": null,
  "option_why": null,
  "unit_label": "個",
  "wrong_why": {
   "3": "7/4 比 1 多 3/4，但題目問的是一共幾個 1/4。",
   "4": "4 是分母，表示平分成 4 片；分子 7 才是有幾個 1/4。"
  },
  "hints": [
   "第1層：分母 4 表示把 1 條平分成 4 份。",
   "第2層：分子表示有幾個這樣的一份。",
   "第3層：一片一片數：1/4、2/4、3/4……數到 7/4 時，一共數了幾片？"
  ],
  "explanation": "7/4 的分子是 7，表示 7 個 1/4。所以 7/4 條就是 7 個 1/4 條。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-04-104",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "4 假分數與帶分數",
  "node": 1040,
  "source_ref": "翰林 四上 數學 第4單元〈假分數與帶分數〉4-1 認識真分數、假分數與帶分數（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-5",
  "concept": "MA4-frac-unit-count",
  "variant_group": "MA4-04-unit",
  "level": 1,
  "type": "choice",
  "scene": "一個披薩平分成 5 片，阿哲一家人把 5 片全部吃完。",
  "stem": "5/5 個披薩和 1 個披薩比，哪一個比較多？",
  "options": [
   "5/5 個比較多",
   "1 個比較多",
   "一樣多"
  ],
  "answer": 2,
  "option_tags": [
   "big-number",
   "whole-bigger",
   "ok"
  ],
  "option_why": [
   "5/5 看起來數字大，其實就是 1 個。",
   "5 片全部合起來剛好是 1 個。",
   ""
  ],
  "hints": [
   "第1層：平分成 5 片，吃了幾片？",
   "第2層：5 片都吃完，就是吃了一整個。",
   "第3層：分子和分母一樣時，這個分數等於多少？"
  ],
  "explanation": "5/5 表示 5 個 1/5，剛好是一整個，所以 5/5＝1，兩個一樣多。",
  "fictional_numbers": false,
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-04-105",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "4 假分數與帶分數",
  "node": 1040,
  "source_ref": "翰林 四上 數學 第4單元〈假分數與帶分數〉4-1 認識真分數、假分數與帶分數（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-5",
  "concept": "MA4-frac-mixed-meaning",
  "variant_group": "MA4-04-mixed",
  "level": 2,
  "type": "choice",
  "scene": "一個披薩平分成 4 片。阿哲吃了 1 整個披薩，又吃了另一個披薩的 3 片。",
  "stem": "阿哲一共吃了多少個披薩？",
  "options": [
   "4/3 個",
   "1又3/4 個",
   "3/4 個",
   "1又1/4 個"
  ],
  "answer": 1,
  "option_tags": [
   "swap-num-den",
   "ok",
   "forget-whole",
   "count-wrong"
  ],
  "option_why": [
   "分子分母寫反了，平分 4 片，分母是 4。",
   "",
   "忘了加上 1 整個披薩。",
   "吃了 3 片是 3/4，不是 1/4。"
  ],
  "hints": [
   "第1層：先算整個的：吃了 1 整個。",
   "第2層：另外 3 片是幾分之幾個？",
   "第3層：帶分數先寫整數的部分，再寫不到 1 個的那一部分。"
  ],
  "explanation": "1 整個加上 3/4 個，合起來是 1又3/4 個（一又四分之三個）。像這樣由整數和真分數合起來的數，叫做帶分數。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-04-106",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "4 假分數與帶分數",
  "node": 1040,
  "source_ref": "翰林 四上 數學 第4單元〈假分數與帶分數〉4-1 認識真分數、假分數與帶分數（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-5",
  "concept": "MA4-frac-mixed-meaning",
  "variant_group": "MA4-04-mixed",
  "level": 1,
  "type": "choice",
  "scene": "黑板上寫著一個帶分數：2又3/5。",
  "stem": "這個帶分數要怎麼讀？",
  "options": [
   "五分之二又三",
   "三又五分之二",
   "二又五分之三",
   "二又三分之五"
  ],
  "answer": 2,
  "option_tags": [
   "order-wrong",
   "swap-whole",
   "ok",
   "swap-num-den"
  ],
  "option_why": [
   "先讀整數，再讀分數。",
   "整數是 2，不是 3。",
   "",
   "分母是 5，要讀「五分之三」，不是「三分之五」。"
  ],
  "hints": [
   "第1層：帶分數先讀整數部分。",
   "第2層：整數後面加「又」。",
   "第3層：分數要先讀分母，再讀分子。"
  ],
  "explanation": "帶分數先讀整數，再說「又」，最後讀分數；分數先讀分母再讀分子。2又3/5 讀作「二又五分之三」。",
  "fictional_numbers": false,
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-04-107",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "4 假分數與帶分數",
  "node": 1040,
  "source_ref": "翰林 四上 數學 第4單元〈假分數與帶分數〉4-1 認識真分數、假分數與帶分數（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-5",
  "concept": "MA4-frac-mixed-meaning",
  "variant_group": "MA4-04-name",
  "level": 2,
  "type": "choice",
  "scene": "阿咕要把帶分數卡挑出來，放進黃色盒子。",
  "stem": "下面哪一個是帶分數？",
  "options": [
   "4/9",
   "6/6",
   "8/3",
   "3又1/2"
  ],
  "answer": 3,
  "option_tags": [
   "proper",
   "equal-improper",
   "improper",
   "ok"
  ],
  "option_why": [
   "4/9 是真分數。",
   "6/6 是假分數，等於 1。",
   "8/3 是假分數，沒有整數部分。",
   ""
  ],
  "hints": [
   "第1層：帶分數是由整數和分數合起來的。",
   "第2層：找寫出整數部分的那一張。",
   "第3層：8/3 比 1 大，可是沒有寫出整數部分，還不是帶分數。"
  ],
  "explanation": "帶分數由一個整數和一個真分數合起來，例如 3又1/2（三又二分之一）。8/3、6/6 是假分數，4/9 是真分數。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-04-201",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "4 假分數與帶分數",
  "node": 1040,
  "source_ref": "翰林 四上 數學 第4單元〈假分數與帶分數〉4-2 假分數與帶分數互換（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-5",
  "concept": "MA4-frac-to-mixed",
  "variant_group": "MA4-04-to-mixed",
  "level": 1,
  "type": "choice",
  "scene": "阿咕有 9 片 1/4 個的鬆餅，想拼成整個的鬆餅。",
  "stem": "9/4 換成帶分數是哪一個？",
  "options": [
   "2又1/4",
   "9又1/4",
   "2又3/4",
   "1又1/4"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "copy-numerator",
   "remainder-wrong",
   "whole-wrong"
  ],
  "option_why": [
   "",
   "9 是分子，要先看 9 裡面有幾個 4。",
   "9 片拼 2 個用掉 8 片，只剩 1 片。",
   "4 片拼 1 個，9 片可以拼 2 個。"
  ],
  "hints": [
   "第1層：每 4 片可以拼成 1 個。",
   "第2層：9 片可以拼成幾個整個？還剩幾片？",
   "第3層：9÷4＝2 餘 1。"
  ],
  "explanation": "每 4 個 1/4 合成 1，9÷4＝2 餘 1，所以 9/4＝2又1/4（二又四分之一）。",
  "fictional_numbers": false,
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-04-202",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "4 假分數與帶分數",
  "node": 1040,
  "source_ref": "翰林 四上 數學 第4單元〈假分數與帶分數〉4-2 假分數與帶分數互換（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-5",
  "concept": "MA4-frac-to-mixed",
  "variant_group": "MA4-04-to-mixed",
  "level": 2,
  "type": "choice",
  "scene": "一條緞帶長 17/5 公尺。",
  "stem": "17/5 換成帶分數是哪一個？",
  "options": [
   "4又2/5",
   "3又2/5",
   "2又3/5",
   "3又1/5"
  ],
  "answer": 1,
  "option_tags": [
   "quotient-wrong",
   "ok",
   "swap-quotient",
   "remainder-wrong"
  ],
  "option_why": [
   "4 個 5 是 20，比 17 多了。",
   "",
   "商和餘數放反了：17÷5 商 3 餘 2。",
   "17 減掉 15 剩 2，不是 1。"
  ],
  "hints": [
   "第1層：每 5 個 1/5 合成 1。",
   "第2層：17 裡面有幾個 5？",
   "第3層：17÷5＝3 餘 2。"
  ],
  "explanation": "17÷5＝3 餘 2：3 是整數部分，餘數 2 是分子，分母不變，所以 17/5＝3又2/5。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-04-203",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "4 假分數與帶分數",
  "node": 1040,
  "source_ref": "翰林 四上 數學 第4單元〈假分數與帶分數〉4-2 假分數與帶分數互換（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-5",
  "concept": "MA4-frac-to-mixed",
  "variant_group": "MA4-04-to-mixed",
  "level": 4,
  "type": "choice",
  "scene": "一段一段的緞帶，每段長 1/5 公尺。阿咕把 14 段接起來。",
  "stem": "接起來一共多長？用帶分數表示。",
  "options": [
   "2又1/5 公尺",
   "3又4/5 公尺",
   "2又4/5 公尺",
   "4又2/5 公尺"
  ],
  "answer": 2,
  "option_tags": [
   "remainder-wrong",
   "quotient-wrong",
   "ok",
   "swap-quotient"
  ],
  "option_why": [
   "14 減掉 10 剩 4，不是 1。",
   "3 個 5 是 15，比 14 多了。",
   "",
   "商和餘數放反了：14÷5 商 2 餘 4。"
  ],
  "hints": [
   "第1層：14 段就是 14 個 1/5 公尺。",
   "第2層：先寫成假分數 14/5。",
   "第3層：14÷5＝2 餘 4。"
  ],
  "explanation": "14 個 1/5 是 14/5，14÷5＝2 餘 4，所以是 2又4/5 公尺。",
  "fictional_numbers": false,
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-04-204",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "4 假分數與帶分數",
  "node": 1040,
  "source_ref": "翰林 四上 數學 第4單元〈假分數與帶分數〉4-2 假分數與帶分數互換（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-5",
  "concept": "MA4-frac-to-improper",
  "variant_group": "MA4-04-to-improper",
  "level": 2,
  "type": "choice",
  "scene": "阿哲喝了 2又3/4 瓶果汁。",
  "stem": "2又3/4 換成假分數是哪一個？",
  "options": [
   "9/4",
   "23/4",
   "5/4",
   "11/4"
  ],
  "answer": 3,
  "option_tags": [
   "add-wrong",
   "digit-join",
   "add-whole",
   "ok"
  ],
  "option_why": [
   "2 個 1 是 8 個 1/4，8＋3＝11，不是 9。",
   "不能把 2 和 3 直接接成 23。",
   "2＋3＝5 是錯的，2 要先換成 8 個 1/4。",
   ""
  ],
  "hints": [
   "第1層：1 是 4 個 1/4。",
   "第2層：2 是幾個 1/4？",
   "第3層：2×4＋3。"
  ],
  "explanation": "2 是 8 個 1/4，再加 3 個 1/4，一共 11 個 1/4，所以 2又3/4＝11/4。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-04-205",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "4 假分數與帶分數",
  "node": 1040,
  "source_ref": "翰林 四上 數學 第4單元〈假分數與帶分數〉4-2 假分數與帶分數互換（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-5",
  "concept": "MA4-frac-to-improper",
  "variant_group": "MA4-04-to-improper",
  "level": 3,
  "type": "number",
  "scene": "阿咕把帶分數 3又2/7 換成假分數，分母還是 7。",
  "stem": "換成的假分數，分子是多少？",
  "options": [],
  "answer": 23,
  "option_tags": null,
  "option_why": null,
  "wrong_why": {
   "12": "不能只把 3、2、7 加起來，要先算 3 個 1 是幾個 1/7。",
   "13": "3 個 1 是 21 個 1/7，不是 7 個 1/7。"
  },
  "hints": [
   "第1層：1 是 7 個 1/7。",
   "第2層：3 是幾個 1/7？",
   "第3層：3×7＋2。"
  ],
  "explanation": "3 是 21 個 1/7，再加 2 個 1/7，一共 23 個 1/7，所以 3又2/7＝23/7，分子是 23。",
  "fictional_numbers": false,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-04-206",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "4 假分數與帶分數",
  "node": 1040,
  "source_ref": "翰林 四上 數學 第4單元〈假分數與帶分數〉4-2 假分數與帶分數互換（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-5",
  "concept": "MA4-frac-whole",
  "variant_group": "MA4-04-whole",
  "level": 1,
  "type": "choice",
  "scene": "每盒鳳梨酥都平分成 4 格，阿咕拿到 8 格，就是 8/4 盒。",
  "stem": "8/4 盒等於幾盒？",
  "options": [
   "2 盒",
   "4 盒",
   "8 盒",
   "12 盒"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "denominator",
   "numerator",
   "add"
  ],
  "option_why": [
   "",
   "4 是分母，表示每盒有 4 格。",
   "8 是格數，不是盒數。",
   "8＋4＝12 是錯的，要看 8 裡有幾個 4。"
  ],
  "hints": [
   "第1層：每 4 格是 1 盒。",
   "第2層：8 格裡面有幾個 4 格？",
   "第3層：8÷4。"
  ],
  "explanation": "每 4 個 1/4 合成 1，8÷4＝2，所以 8/4＝2，是 2 盒。",
  "fictional_numbers": false,
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-04-207",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "4 假分數與帶分數",
  "node": 1040,
  "source_ref": "翰林 四上 數學 第4單元〈假分數與帶分數〉4-2 假分數與帶分數互換（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-5",
  "concept": "MA4-frac-whole",
  "variant_group": "MA4-04-whole",
  "level": 3,
  "type": "multi",
  "scene": "阿哲說：「有些假分數其實就是整數喔！」",
  "stem": "下面哪些分數等於 3？（可以選不只一個）",
  "options": [
   "3/9",
   "9/3",
   "8/3",
   "12/4"
  ],
  "answer": [
   1,
   3
  ],
  "option_tags": [
   "swap-num-den",
   "ok",
   "not-exact",
   "ok"
  ],
  "option_why": [
   "3/9 比 1 還小，分子分母放反了。",
   "",
   "8/3＝2又2/3，不是 3。",
   ""
  ],
  "hints": [
   "第1層：分子剛好是分母的幾倍，就等於多少。",
   "第2層：9 是 3 的幾倍？12 是 4 的幾倍？",
   "第3層：等於 3 的分數，分子是分母的 3 倍。"
  ],
  "explanation": "9/3＝3、12/4＝3，分子都是分母的 3 倍；3/9 比 1 小，8/3＝2又2/3。",
  "fictional_numbers": false,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-04-301",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "4 假分數與帶分數",
  "node": 1040,
  "source_ref": "翰林 四上 數學 第4單元〈假分數與帶分數〉4-3 分數的大小比較（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-5",
  "concept": "MA4-frac-compare-same",
  "variant_group": "MA4-04-compare",
  "level": 1,
  "type": "choice",
  "scene": "阿咕喝了 5/8 瓶水，阿哲喝了 3/8 瓶水。",
  "stem": "5/8 和 3/8，哪一個比較大？",
  "options": [
   "5/8 比較大",
   "3/8 比較大",
   "一樣大"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "reverse",
   "same-den"
  ],
  "option_why": [
   "",
   "分母一樣時，分子大的分數比較大。",
   "分母一樣，但分子不一樣，大小不同。"
  ],
  "hints": [
   "第1層：兩個分數的分母一樣嗎？",
   "第2層：分母一樣，就比分子。",
   "第3層：5 個 1/8 和 3 個 1/8 比。"
  ],
  "explanation": "分母相同的分數，分子愈大，分數就愈大。5/8 是 5 個 1/8，比 3 個 1/8 多，所以 5/8 比較大。",
  "fictional_numbers": false,
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-04-302",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "4 假分數與帶分數",
  "node": 1040,
  "source_ref": "翰林 四上 數學 第4單元〈假分數與帶分數〉4-3 分數的大小比較（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-5",
  "concept": "MA4-frac-compare-same",
  "variant_group": "MA4-04-compare",
  "level": 2,
  "type": "order",
  "scene": "阿咕把四張分母都是 9 的分數卡排一排。",
  "stem": "把這些分數從小排到大。",
  "options": [
   "7/9",
   "2/9",
   "11/9",
   "9/9"
  ],
  "answer": [
   1,
   0,
   3,
   2
  ],
  "option_tags": null,
  "option_why": null,
  "hints": [
   "第1層：分母都一樣，只要比分子。",
   "第2層：分子愈小，分數就愈小。",
   "第3層：9/9 剛好等於 1，11/9 比 1 大。"
  ],
  "explanation": "分母都是 9，比分子：2＜7＜9＜11，所以由小到大是 2/9、7/9、9/9、11/9。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-04-303",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "4 假分數與帶分數",
  "node": 1040,
  "source_ref": "翰林 四上 數學 第4單元〈假分數與帶分數〉4-3 分數的大小比較（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-5",
  "concept": "MA4-frac-compare-convert",
  "variant_group": "MA4-04-compare-mix",
  "level": 3,
  "type": "choice",
  "scene": "阿哲說：「2又1/3 有整數 2，一定比 8/3 大！」",
  "stem": "2又1/3 和 8/3，哪一個比較大？",
  "options": [
   "2又1/3 比較大",
   "8/3 比較大",
   "一樣大"
  ],
  "answer": 1,
  "option_tags": [
   "whole-trap",
   "ok",
   "same-confuse"
  ],
  "option_why": [
   "換成假分數 2又1/3＝7/3，比 8/3 小。",
   "",
   "7/3 和 8/3 不一樣大。"
  ],
  "hints": [
   "第1層：先把兩個分數換成一樣的寫法。",
   "第2層：2又1/3 換成假分數是幾分之幾？",
   "第3層：2 是 6 個 1/3，再加 1 個 1/3。"
  ],
  "explanation": "2又1/3＝7/3，7/3 比 8/3 小，所以 8/3 比較大。比較時要先換成同一種寫法。",
  "fictional_numbers": false,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-04-304",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "4 假分數與帶分數",
  "node": 1040,
  "source_ref": "翰林 四上 數學 第4單元〈假分數與帶分數〉4-3 分數的大小比較（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-5",
  "concept": "MA4-frac-compare-convert",
  "variant_group": "MA4-04-compare-mix",
  "level": 3,
  "type": "choice",
  "scene": "寶箱上寫著：「選出比 2 大的分數，箱子才會打開。」",
  "stem": "下面哪一個分數比 2 大？",
  "options": [
   "11/6",
   "13/6",
   "12/6",
   "1又5/6"
  ],
  "answer": 1,
  "option_tags": [
   "less-than-2",
   "ok",
   "equal-2",
   "less-than-2"
  ],
  "option_why": [
   "11/6＝1又5/6，比 2 小。",
   "",
   "12/6 剛好等於 2，沒有比 2 大。",
   "1又5/6 比 2 小。"
  ],
  "hints": [
   "第1層：2 等於幾個 1/6？",
   "第2層：2＝12/6。",
   "第3層：1又5/6 也換成幾個 1/6，再和 12/6 比一比。"
  ],
  "explanation": "2＝12/6。13/6 比 12/6 大，所以比 2 大；11/6 和 1又5/6 一樣，比 2 小；12/6 剛好等於 2。",
  "fictional_numbers": false,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-04-305",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "4 假分數與帶分數",
  "node": 1040,
  "source_ref": "翰林 四上 數學 第4單元〈假分數與帶分數〉4-3 分數的大小比較（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-5",
  "concept": "MA4-frac-compare-convert",
  "variant_group": "MA4-04-compare-mix",
  "level": 4,
  "type": "choice",
  "scene": "操場跑道每一圈都一樣長。阿咕跑了 9/4 圈，阿哲跑了 1又3/4 圈。",
  "stem": "誰跑得比較多？",
  "options": [
   "阿咕",
   "阿哲",
   "兩人一樣多"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "whole-trap",
   "same-confuse"
  ],
  "option_why": [
   "",
   "1又3/4＝7/4，比 9/4 少。",
   "9/4 和 7/4 不一樣。"
  ],
  "hints": [
   "第1層：把兩個人的圈數換成一樣的寫法。",
   "第2層：1又3/4 是幾個 1/4？",
   "第3層：1又3/4＝7/4，再和 9/4 比。"
  ],
  "explanation": "1又3/4＝7/4，9/4 比 7/4 大，所以阿咕跑得比較多。也可以把 9/4 換成 2又1/4，2又1/4 比 1又3/4 大。",
  "fictional_numbers": false,
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-04-401",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "4 假分數與帶分數",
  "node": 1040,
  "source_ref": "翰林 四上 數學 第4單元〈假分數與帶分數〉4-4 認識分數數線（同主題原創題，非課本題）",
  "curriculum_code": [
   "數學:N-4-8",
   "數學:N-4-5"
  ],
  "concept": "MA4-frac-numberline",
  "variant_group": "MA4-04-line",
  "level": 2,
  "type": "choice",
  "scene": "數線上 0 到 1 之間平均分成 5 格。阿咕從 0 往右走了 3 格。",
  "stem": "阿咕停在哪一個分數的位置？",
  "options": [
   "1/5",
   "2/5",
   "3/5",
   "5/3"
  ],
  "answer": 2,
  "option_tags": [
   "one-step",
   "count-wrong",
   "ok",
   "swap-num-den"
  ],
  "option_why": [
   "1/5 只走了 1 格。",
   "2/5 只走了 2 格。",
   "",
   "分子分母放反了，每格是 1/5。"
  ],
  "hints": [
   "第1層：0 到 1 平分成 5 格，每格是幾分之幾？",
   "第2層：每一格是 1/5。",
   "第3層：走了 3 格，就是 3 個 1/5。"
  ],
  "explanation": "0 到 1 平分成 5 格，每格是 1/5，走 3 格就是 3 個 1/5，也就是 3/5。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-04-402",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "4 假分數與帶分數",
  "node": 1040,
  "source_ref": "翰林 四上 數學 第4單元〈假分數與帶分數〉4-4 認識分數數線（同主題原創題，非課本題）",
  "curriculum_code": [
   "數學:N-4-8",
   "數學:N-4-5"
  ],
  "concept": "MA4-frac-numberline",
  "variant_group": "MA4-04-line",
  "level": 3,
  "type": "choice",
  "scene": "數線上每 1 個單位都平均分成 4 格。阿哲從 0 往右走了 7 格，走過了 1。",
  "stem": "阿哲停在哪一個分數的位置？",
  "options": [
   "4/7",
   "3/4",
   "7/8",
   "7/4"
  ],
  "answer": 3,
  "option_tags": [
   "swap-num-den",
   "forget-whole",
   "den-wrong",
   "ok"
  ],
  "option_why": [
   "分子分母放反了，每格是 1/4。",
   "3/4 還沒走到 1，阿哲已經走過 1 了。",
   "每格是 1/4，分母是 4，不是 8。",
   ""
  ],
  "hints": [
   "第1層：每一格是 1/4。",
   "第2層：走了 7 格，就是 7 個 1/4。",
   "第3層：走過 1 以後，分數會比 1 大。"
  ],
  "explanation": "每格是 1/4，走 7 格是 7/4，也就是 1又3/4，在 1 和 2 之間。",
  "fictional_numbers": false,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-04-403",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "4 假分數與帶分數",
  "node": 1040,
  "source_ref": "翰林 四上 數學 第4單元〈假分數與帶分數〉4-4 認識分數數線（同主題原創題，非課本題）",
  "curriculum_code": [
   "數學:N-4-8",
   "數學:N-4-5"
  ],
  "concept": "MA4-frac-numberline",
  "variant_group": "MA4-04-line",
  "level": 3,
  "type": "number",
  "scene": "數線上每 1 個單位都平均分成 3 格。阿咕想從 0 往右走到 2。",
  "stem": "阿咕要走幾格？",
  "options": [],
  "answer": 6,
  "option_tags": null,
  "option_why": null,
  "unit_label": "格",
  "wrong_why": {
   "2": "2 是要走到的數，每 1 個單位有 3 格。",
   "3": "3 格只走到 1，要走到 2。"
  },
  "hints": [
   "第1層：從 0 走到 1 要幾格？",
   "第2層：從 1 走到 2 又要幾格？",
   "第3層：走到 2，就是走了 2 次「從 0 走到 1」那麼多格。"
  ],
  "explanation": "每 1 個單位有 3 格，走到 2 要走 2 個單位，2×3＝6 格；也就是 2＝6/3。",
  "fictional_numbers": false,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-101",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1022,
  "source_ref": "翰林 四上 自然 二、水域環境（活動2 水生植物）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INb-Ⅱ-7",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱附錄四 p.102 INb-Ⅱ-7 學習內容說明 7-2",
  "explain_source": "農業部 農業知識入口網〈水生植物之介紹與發展展望〉（劉啟祥，101-08-08）https://kmweb.moa.gov.tw/knowledgebase.php?id=236859 （2026-11-20 查詢）：挺水植物生長於水較淺處、挺出水面、根固著土壤，如水稻；沉水植物生長於水位較深處、完全沉浸水中、根固著土壤，如金魚藻；浮葉植物葉片浮出水面，如菱角；漂浮植物是唯一根沒有固著在土中的水生植物，如浮萍、布袋蓮；農業部生物多樣性研究所 問答〈請問水草的定義?〉https://www.tbri.gov.tw/view.php?id=122&print=Y&subtheme=&theme=qa （2026-11-20）：沉水性如粉綠狐尾藻、水蘊草、苦草；挺水性如野慈菇、水稻、蘆葦、筊白筍、荷花、水芋、香蒲",
  "beyond_curriculum": false,
  "concept": "SC4-aqplant-emergent",
  "variant_group": "SC4-aqplant-type",
  "level": 1,
  "type": "choice",
  "scene": "宜蘭的池塘裡長著荷花，葉子和花都長得比水面還高，根長在水底的泥土裡。",
  "stem": "荷花屬於哪一類水生植物？",
  "options": [
   "挺水性植物",
   "浮葉性植物",
   "沉水性植物",
   "漂浮性植物"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "leaf-flat",
   "under-water",
   "no-root-soil"
  ],
  "option_why": [
   null,
   "浮葉性的葉子平貼在水面，荷花的葉子高出水面。",
   "沉水性整株在水面下。",
   "漂浮性的根沒有長在泥土裡。"
  ],
  "hints": [
   "第1層：荷花的葉子在水面上方還是水面下？",
   "第2層：葉子和花都高高的伸出水面。",
   "第3層：四類的名字裡，哪一個字有「直直的伸出來」的意思？"
  ],
  "explanation": "荷花的根長在水底的泥土裡，葉子和花挺出水面，是挺水性植物；香蒲、水稻也是挺水性植物。",
  "image_prompt": null,
  "uses": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-102",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1022,
  "source_ref": "翰林 四上 自然 二、水域環境（活動2 水生植物）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INb-Ⅱ-7",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱附錄四 p.102 INb-Ⅱ-7 學習內容說明 7-2",
  "explain_source": "農業部生物多樣性研究所 問答〈請問水草的定義?〉https://www.tbri.gov.tw/view.php?id=122&print=Y&subtheme=&theme=qa （2026-11-20）：沉水性如粉綠狐尾藻、水蘊草、苦草；挺水性如野慈菇、水稻、蘆葦、筊白筍、荷花、水芋、香蒲",
  "beyond_curriculum": false,
  "concept": "SC4-aqplant-submerged",
  "variant_group": "SC4-aqplant-type",
  "level": 1,
  "type": "choice",
  "scene": "阿咕在水族箱裡看到水蘊草，整株都泡在水面下，根長在底下的泥沙裡。",
  "stem": "水蘊草屬於哪一類水生植物？",
  "options": [
   "浮葉性植物",
   "沉水性植物",
   "漂浮性植物",
   "挺水性植物"
  ],
  "answer": 1,
  "option_tags": [
   "leaf-flat",
   "ok",
   "no-root-soil",
   "above-water"
  ],
  "option_why": [
   "浮葉性的葉子平貼在水面。",
   null,
   "漂浮性的根不長在泥土裡。",
   "挺水性的葉子會伸出水面。"
  ],
  "hints": [
   "第1層：水蘊草有沒有露出水面？",
   "第2層：它整株都在水面下。",
   "第3層：整株在水面下的是哪一類？"
  ],
  "explanation": "水蘊草整株生長在水中、根長在水底，是沉水性植物；苦草、金魚藻也是沉水性植物。",
  "image_prompt": null,
  "uses": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-103",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1022,
  "source_ref": "翰林 四上 自然 二、水域環境（活動2 水生植物）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INb-Ⅱ-7",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱附錄四 p.102 INb-Ⅱ-7 學習內容說明 7-2",
  "explain_source": "農業部 農業知識入口網〈水生植物之介紹與發展展望〉（劉啟祥，101-08-08）https://kmweb.moa.gov.tw/knowledgebase.php?id=236859 （2026-11-20 查詢）：挺水植物生長於水較淺處、挺出水面、根固著土壤，如水稻；沉水植物生長於水位較深處、完全沉浸水中、根固著土壤，如金魚藻；浮葉植物葉片浮出水面，如菱角；漂浮植物是唯一根沒有固著在土中的水生植物，如浮萍、布袋蓮",
  "beyond_curriculum": false,
  "concept": "SC4-aqplant-floating",
  "variant_group": "SC4-aqplant-type",
  "level": 1,
  "type": "choice",
  "scene": "池塘水面上有一大片浮萍，根垂在水裡，沒有連到水底的泥土。",
  "stem": "浮萍屬於哪一類水生植物？",
  "options": [
   "浮葉性植物",
   "沉水性植物",
   "漂浮性植物",
   "挺水性植物"
  ],
  "answer": 2,
  "option_tags": [
   "root-in-soil",
   "under-water",
   "ok",
   "above-water"
  ],
  "option_why": [
   "浮葉性的根固定在水底泥土裡。",
   "沉水性整株在水面下。",
   null,
   "挺水性的根長在泥土裡，葉子伸出水面。"
  ],
  "hints": [
   "第1層：浮萍的根有沒有長在泥土裡？",
   "第2層：根沒有固定，整株在水面上。",
   "第3層：會隨著水移動的是哪一類？"
  ],
  "explanation": "浮萍的根沒有固定在泥土裡，整株浮在水面上，是漂浮性植物；布袋蓮也是漂浮性植物。",
  "image_prompt": null,
  "uses": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-104",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1022,
  "source_ref": "翰林 四上 自然 二、水域環境（活動2 水生植物）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INb-Ⅱ-7",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱附錄四 p.102 INb-Ⅱ-7 學習內容說明 7-2",
  "explain_source": "農業部 農業知識入口網 水生植物主題館〈浮葉植物〉https://kmweb.moa.gov.tw/subject/subject.php?id=16863 （2026-11-20）：葉片漂浮在水面上，但根部或地下莖固著在水底土壤中，不會隨水流飄移；睡蓮、台灣萍蓬草、莕菜",
  "beyond_curriculum": false,
  "concept": "SC4-aqplant-floatleaf",
  "variant_group": "SC4-aqplant-type",
  "level": 2,
  "type": "choice",
  "scene": "睡蓮圓圓的葉子平貼在水面上，長長的葉柄連到水底，根長在泥土裡。",
  "stem": "睡蓮屬於哪一類水生植物？",
  "options": [
   "沉水性植物",
   "漂浮性植物",
   "挺水性植物",
   "浮葉性植物"
  ],
  "answer": 3,
  "option_tags": [
   "under-water",
   "no-root-soil",
   "above-water",
   "ok"
  ],
  "option_why": [
   "沉水性整株在水面下。",
   "睡蓮的根長在泥土裡，不是漂浮性。",
   "挺水性的葉子會高高伸出水面。",
   null
  ],
  "hints": [
   "第1層：睡蓮的葉子在哪裡？",
   "第2層：葉子平平的貼在水面上。",
   "第3層：根固定在水底，葉子在水面上。"
  ],
  "explanation": "睡蓮的根長在水底泥土裡，葉子平貼在水面上，是浮葉性植物；臺灣萍蓬草、莕菜也是浮葉性植物。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-105",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1022,
  "source_ref": "翰林 四上 自然 二、水域環境（活動2 水生植物）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INb-Ⅱ-7",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱附錄四 p.102 INb-Ⅱ-7 學習內容說明 7-2",
  "explain_source": "農業部 農業知識入口網〈水生植物之介紹與發展展望〉（劉啟祥，101-08-08）https://kmweb.moa.gov.tw/knowledgebase.php?id=236859 （2026-11-20 查詢）：挺水植物生長於水較淺處、挺出水面、根固著土壤，如水稻；沉水植物生長於水位較深處、完全沉浸水中、根固著土壤，如金魚藻；浮葉植物葉片浮出水面，如菱角；漂浮植物是唯一根沒有固著在土中的水生植物，如浮萍、布袋蓮；農業部生物多樣性研究所 問答〈請問水草的定義?〉https://www.tbri.gov.tw/view.php?id=122&print=Y&subtheme=&theme=qa （2026-11-20）：沉水性如粉綠狐尾藻、水蘊草、苦草；挺水性如野慈菇、水稻、蘆葦、筊白筍、荷花、水芋、香蒲",
  "beyond_curriculum": false,
  "concept": "SC4-aqplant-emergent",
  "variant_group": "SC4-aqplant-pick",
  "level": 2,
  "type": "multi",
  "scene": "阿咕要在生態池的淺水邊，種下挺水性植物。",
  "stem": "下面哪些是挺水性植物？（可以選不只一個）",
  "options": [
   "布袋蓮",
   "香蒲",
   "水蘊草",
   "水稻"
  ],
  "answer": [
   1,
   3
  ],
  "option_tags": [
   "floating",
   "ok",
   "submerged",
   "ok"
  ],
  "option_why": [
   "布袋蓮浮在水面上，是漂浮性植物。",
   null,
   "水蘊草整株在水中，是沉水性植物。",
   null
  ],
  "hints": [
   "第1層：挺水性植物會伸出水面。",
   "第2層：稻田裡的稻子，葉子伸出水面。",
   "第3層：一個一個想：這種植物的葉子，有沒有高高的伸出水面？"
  ],
  "explanation": "香蒲和水稻的根長在泥土裡，莖葉伸出水面，是挺水性植物；布袋蓮是漂浮性，水蘊草是沉水性。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-106",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1022,
  "source_ref": "翰林 四上 自然 二、水域環境（活動2 水生植物）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INb-Ⅱ-7",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱附錄四 p.102 INb-Ⅱ-7 學習內容說明 7-2",
  "explain_source": "農業部 農業知識入口網〈水生植物之介紹與發展展望〉（劉啟祥，101-08-08）https://kmweb.moa.gov.tw/knowledgebase.php?id=236859 （2026-11-20 查詢）：挺水植物生長於水較淺處、挺出水面、根固著土壤，如水稻；沉水植物生長於水位較深處、完全沉浸水中、根固著土壤，如金魚藻；浮葉植物葉片浮出水面，如菱角；漂浮植物是唯一根沒有固著在土中的水生植物，如浮萍、布袋蓮；農業部 農業知識入口網 水生植物主題館〈浮葉植物〉https://kmweb.moa.gov.tw/subject/subject.php?id=16863 （2026-11-20）：葉片漂浮在水面上，但根部或地下莖固著在水底土壤中，不會隨水流飄移；睡蓮、台灣萍蓬草、莕菜",
  "beyond_curriculum": false,
  "concept": "SC4-aqplant-floating",
  "variant_group": "SC4-aqplant-pick",
  "level": 2,
  "type": "choice",
  "scene": "阿哲說：「我要找一種根沒有抓住水底泥土的水生植物。」",
  "stem": "下面哪一種植物的根，沒有固定在水底的泥土裡？",
  "options": [
   "布袋蓮",
   "睡蓮",
   "荷花",
   "水蘊草"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "floatleaf",
   "emergent",
   "submerged"
  ],
  "option_why": [
   null,
   "睡蓮的根固定在水底泥土裡。",
   "荷花的根長在水底泥土裡。",
   "水蘊草的根長在水底泥沙裡。"
  ],
  "hints": [
   "第1層：四類水生植物中，只有一類的根沒有固定。",
   "第2層：那一類整株浮在水面上，會隨水漂動。",
   "第3層：找漂浮性植物。"
  ],
  "explanation": "漂浮性植物是唯一根沒有固定在土中的水生植物，例如布袋蓮、浮萍；睡蓮、荷花、水蘊草的根都長在水底。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-107",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1022,
  "source_ref": "翰林 四上 自然 二、水域環境（活動2 水生植物）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INb-Ⅱ-7",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱附錄四 p.102 INb-Ⅱ-7 學習內容說明 7-2",
  "explain_source": "農業部 農業知識入口網〈水生植物之介紹與發展展望〉（劉啟祥，101-08-08）https://kmweb.moa.gov.tw/knowledgebase.php?id=236859 （2026-11-20 查詢）：挺水植物生長於水較淺處、挺出水面、根固著土壤，如水稻；沉水植物生長於水位較深處、完全沉浸水中、根固著土壤，如金魚藻；浮葉植物葉片浮出水面，如菱角；漂浮植物是唯一根沒有固著在土中的水生植物，如浮萍、布袋蓮；農業部 農業知識入口網 水生植物主題館〈浮葉植物〉https://kmweb.moa.gov.tw/subject/subject.php?id=16863 （2026-11-20）：葉片漂浮在水面上，但根部或地下莖固著在水底土壤中，不會隨水流飄移；睡蓮、台灣萍蓬草、莕菜",
  "beyond_curriculum": false,
  "concept": "SC4-aqplant-classify",
  "variant_group": "SC4-aqplant-classify",
  "level": 3,
  "type": "choice",
  "scene": "睡蓮和布袋蓮的葉子都在水面上，阿咕想分辨它們屬於哪一類。",
  "stem": "浮葉性植物和漂浮性植物，最大的不同在哪裡？",
  "options": [
   "葉子是不是圓形",
   "根有沒有固定在泥裡",
   "葉子是不是綠色",
   "會不會開出花朵"
  ],
  "answer": 1,
  "option_tags": [
   "irrelevant",
   "ok",
   "irrelevant",
   "irrelevant"
  ],
  "option_why": [
   "葉子形狀不是分類的依據。",
   null,
   "兩類植物的葉子大多是綠色，不能分辨。",
   "兩類植物都可能開花。"
  ],
  "hints": [
   "第1層：兩類植物的葉子都在水面上。",
   "第2層：那就要看水面下的部分。",
   "第3層：用手輕輕拉一拉，哪一種會整株被拉走，哪一種拉不動？"
  ],
  "explanation": "浮葉性植物的根或地下莖固定在水底土壤中，不會隨水流漂移；漂浮性植物的根沒有固定，整株會隨水漂動。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-108",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1022,
  "source_ref": "翰林 四上 自然 二、水域環境（活動2 水生植物）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INb-Ⅱ-7",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱附錄四 p.102 INb-Ⅱ-7 學習內容說明 7-2",
  "explain_source": "農業部 農業知識入口網 水生植物主題館〈浮葉植物〉https://kmweb.moa.gov.tw/subject/subject.php?id=16863 （2026-11-20）：葉片漂浮在水面上，但根部或地下莖固著在水底土壤中，不會隨水流飄移；睡蓮、台灣萍蓬草、莕菜；農業部 農業知識入口網〈水生植物之介紹與發展展望〉（劉啟祥，101-08-08）https://kmweb.moa.gov.tw/knowledgebase.php?id=236859 （2026-11-20 查詢）：挺水植物生長於水較淺處、挺出水面、根固著土壤，如水稻；沉水植物生長於水位較深處、完全沉浸水中、根固著土壤，如金魚藻；浮葉植物葉片浮出水面，如菱角；漂浮植物是唯一根沒有固著在土中的水生植物，如浮萍、布袋蓮",
  "beyond_curriculum": false,
  "concept": "SC4-aqplant-floatleaf",
  "variant_group": "SC4-aqplant-pick",
  "level": 2,
  "type": "multi",
  "scene": "阿咕要把浮葉性植物的卡片挑出來。",
  "stem": "下面哪些是浮葉性植物？（可以選不只一個）",
  "options": [
   "香蒲",
   "浮萍",
   "睡蓮",
   "臺灣萍蓬草"
  ],
  "answer": [
   2,
   3
  ],
  "option_tags": [
   "emergent",
   "floating",
   "ok",
   "ok"
  ],
  "option_why": [
   "香蒲伸出水面，是挺水性植物。",
   "浮萍的根沒有固定，是漂浮性植物。",
   null,
   null
  ],
  "hints": [
   "第1層：浮葉性植物的葉子平貼在水面。",
   "第2層：它們的根長在水底泥土裡。",
   "第3層：浮萍的根沒有固定。"
  ],
  "explanation": "睡蓮、臺灣萍蓬草的根長在水底，葉子平貼水面，是浮葉性植物；浮萍是漂浮性，香蒲是挺水性。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-109",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1022,
  "source_ref": "翰林 四上 自然 二、水域環境（活動2 水生植物）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INb-Ⅱ-7",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱附錄四 p.102 INb-Ⅱ-7 學習內容說明 7-2",
  "explain_source": "農業部生物多樣性研究所 問答〈請問水草的定義?〉https://www.tbri.gov.tw/view.php?id=122&print=Y&subtheme=&theme=qa （2026-11-20）：沉水性如粉綠狐尾藻、水蘊草、苦草；挺水性如野慈菇、水稻、蘆葦、筊白筍、荷花、水芋、香蒲；農業部 農業知識入口網〈水生植物之介紹與發展展望〉（劉啟祥，101-08-08）https://kmweb.moa.gov.tw/knowledgebase.php?id=236859 （2026-11-20 查詢）：挺水植物生長於水較淺處、挺出水面、根固著土壤，如水稻；沉水植物生長於水位較深處、完全沉浸水中、根固著土壤，如金魚藻；浮葉植物葉片浮出水面，如菱角；漂浮植物是唯一根沒有固著在土中的水生植物，如浮萍、布袋蓮",
  "beyond_curriculum": false,
  "concept": "SC4-aqplant-submerged",
  "variant_group": "SC4-aqplant-pick",
  "level": 2,
  "type": "choice",
  "scene": "阿咕在溝渠裡看到苦草，旁邊還有金魚藻。",
  "stem": "苦草和金魚藻都屬於哪一類水生植物？",
  "options": [
   "浮葉性植物",
   "漂浮性植物",
   "沉水性植物",
   "挺水性植物"
  ],
  "answer": 2,
  "option_tags": [
   "leaf-flat",
   "no-root-soil",
   "ok",
   "above-water"
  ],
  "option_why": [
   "浮葉性的葉子平貼水面，苦草沒有。",
   "苦草的根長在水底，不是漂浮性。",
   null,
   "挺水性的莖葉伸出水面，苦草沒有。"
  ],
  "hints": [
   "第1層：這兩種植物都長在水面下。",
   "第2層：它們沒有伸出水面，葉子也沒有浮在水面上。",
   "第3層：整株都在水中的是哪一類？"
  ],
  "explanation": "苦草、金魚藻和水蘊草一樣，整株生長在水中，是沉水性植物。苦草的根長在水底；金魚藻沒有根，有的用莖的分枝抓住水底泥土，有的在水裡漂著。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-110",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1022,
  "source_ref": "翰林 四上 自然 二、水域環境（活動2 水生植物）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INb-Ⅱ-7",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱附錄四 p.102 INb-Ⅱ-7 學習內容說明 7-2",
  "explain_source": "農業部 農業知識入口網〈水生植物之介紹與發展展望〉（劉啟祥，101-08-08）https://kmweb.moa.gov.tw/knowledgebase.php?id=236859 （2026-11-20 查詢）：挺水植物生長於水較淺處、挺出水面、根固著土壤，如水稻；沉水植物生長於水位較深處、完全沉浸水中、根固著土壤，如金魚藻；浮葉植物葉片浮出水面，如菱角；漂浮植物是唯一根沒有固著在土中的水生植物，如浮萍、布袋蓮",
  "beyond_curriculum": false,
  "concept": "SC4-aqplant-emergent",
  "variant_group": "SC4-aqplant-classify",
  "level": 3,
  "type": "choice",
  "scene": "學校要做生態池。池邊的水很淺，只到腳踝。",
  "stem": "池邊淺水的地方，最適合種哪一類水生植物？",
  "options": [
   "沉水性植物",
   "浮葉性植物",
   "漂浮性植物",
   "挺水性植物"
  ],
  "answer": 3,
  "option_tags": [
   "deep-water",
   "deeper-water",
   "any-depth",
   "ok"
  ],
  "option_why": [
   "沉水性植物通常長在水比較深的地方。",
   "浮葉性需要稍深的水，葉柄才能把葉子撐到水面。",
   "漂浮性會隨水漂動，池邊淺水通常種挺水性。",
   null
  ],
  "hints": [
   "第1層：水很淺時，植物很容易露出水面。",
   "第2層：哪一類植物會伸出水面？",
   "第3層：沉水性要水把整株蓋住，浮葉性要長長的葉柄，水只到腳踝夠嗎？"
  ],
  "explanation": "挺水性植物通常生長在水較淺的地方，根長在泥土裡，莖葉伸出水面，所以適合種在池邊淺水處。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-111",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1022,
  "source_ref": "翰林 四上 自然 二、水域環境（活動2 水生植物）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INb-Ⅱ-7",
  "curriculum_code_also": [],
  "explain_status": "secondary",
  "explain_page": "課綱附錄四 p.102 INb-Ⅱ-7 學習內容說明 7-2",
  "explain_source": "大鄉國小 111 學年度四上自然課程計畫（翰林版）第七、九週 2.水生植物（PDF p.3–5，2026-11-20 抽字）：挺水性通常生長在水位較淺處、浮葉性大多生長在水稍微深處、沉水性大多生長在水深處；農業部 農業知識入口網〈水生植物之介紹與發展展望〉（劉啟祥，101-08-08）https://kmweb.moa.gov.tw/knowledgebase.php?id=236859 （2026-11-20 查詢）：挺水植物生長於水較淺處、挺出水面、根固著土壤，如水稻；沉水植物生長於水位較深處、完全沉浸水中、根固著土壤，如金魚藻；浮葉植物葉片浮出水面，如菱角；漂浮植物是唯一根沒有固著在土中的水生植物，如浮萍、布袋蓮",
  "beyond_curriculum": false,
  "concept": "SC4-aqplant-classify",
  "variant_group": "SC4-aqplant-classify",
  "level": 3,
  "type": "order",
  "scene": "阿咕從池塘岸邊的淺水，慢慢往中央的深水看過去。",
  "stem": "通常會依序看到哪幾類水生植物？由淺到深排好。",
  "options": [
   "沉水性植物",
   "挺水性植物",
   "浮葉性植物"
  ],
  "answer": [
   1,
   2,
   0
  ],
  "option_tags": null,
  "option_why": null,
  "hints": [
   "第1層：最淺的地方，植物會伸出水面。",
   "第2層：稍深一點，葉子平貼在水面。",
   "第3層：最深的地方，植物整株都在水裡。"
  ],
  "explanation": "通常岸邊淺水是挺水性植物，稍深處是浮葉性植物，水深處是沉水性植物。（漂浮性植物浮在水面，不太受水深限制。）",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-112",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1022,
  "source_ref": "翰林 四上 自然 二、水域環境（活動2 水生植物）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INb-Ⅱ-7",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱附錄四 p.102 INb-Ⅱ-7 學習內容說明 7-2",
  "explain_source": "農業部 農業知識入口網 植物圖鑑〈布袋蓮〉https://kmweb.moa.gov.tw/theme_data.php?theme=plant_illustration&id=23 （2026-11-20）：浮於水面者則葉柄常膨大如氣囊狀；大鄉國小 111 學年度四上自然課程計畫（翰林版）第七、九週 2.水生植物（PDF p.3–5，2026-11-20 抽字）：布袋蓮葉柄有明顯氣室",
  "beyond_curriculum": false,
  "concept": "SC4-aqplant-air",
  "variant_group": "SC4-aqplant-air",
  "level": 2,
  "type": "choice",
  "scene": "阿咕摸一摸布袋蓮，發現它的葉柄鼓鼓的、輕輕的。",
  "stem": "鼓鼓的葉柄裡面有什麼，可以幫布袋蓮浮在水面？",
  "options": [
   "許多空氣",
   "很多泥土",
   "許多種子",
   "很多小蟲"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "heavy",
   "irrelevant",
   "irrelevant"
  ],
  "option_why": [
   null,
   "泥土很重，會讓植物沉下去。",
   "種子不會長在葉柄裡。",
   "葉柄裡面不是住著小蟲。"
  ],
  "hints": [
   "第1層：游泳圈為什麼能浮在水上？",
   "第2層：葉柄摸起來輕輕的。",
   "第3層：裡面有很多小空間，裝著看不見的東西。"
  ],
  "explanation": "布袋蓮浮在水面時，葉柄常膨大像氣囊，裡面有許多儲存空氣的空間，就像游泳圈一樣，幫助它浮在水面。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-113",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1022,
  "source_ref": "翰林 四上 自然 二、水域環境（活動2 水生植物）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INb-Ⅱ-7",
  "curriculum_code_also": [],
  "explain_status": "secondary",
  "explain_page": "課綱附錄四 p.102 INb-Ⅱ-7 學習內容說明 7-2",
  "explain_source": "大鄉國小 111 學年度四上自然課程計畫（翰林版）第七、九週 2.水生植物（PDF p.3–5，2026-11-20 抽字）：兩者壓入水中後皆能自動浮上水面",
  "beyond_curriculum": false,
  "concept": "SC4-aqplant-experiment",
  "variant_group": "SC4-aqplant-exp",
  "level": 2,
  "type": "choice",
  "scene": "老師讓大家把布袋蓮輕輕壓進水裡，再把手放開。",
  "stem": "放手以後，布袋蓮會怎麼樣？",
  "options": [
   "在水裡開出花",
   "自己浮上水面",
   "一直沉在水底",
   "馬上溶化不見"
  ],
  "answer": 1,
  "option_tags": [
   "impossible",
   "ok",
   "opposite",
   "impossible"
  ],
  "option_why": [
   "壓進水裡不會讓它馬上開花。",
   null,
   "布袋蓮裡面有空氣，不會一直沉在水底。",
   "植物不會在水裡溶化。"
  ],
  "hints": [
   "第1層：布袋蓮本來就浮在水面上。",
   "第2層：它的葉柄裡有空氣。",
   "第3層：有空氣的東西壓進水裡，放手後會怎樣？"
  ],
  "explanation": "布袋蓮的葉柄裡有儲存空氣的構造，壓進水裡放手後，會自己浮上水面。布袋蓮是長得很快的外來種，實驗後要當垃圾丟掉，不可以倒進水溝或池塘。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-114",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1022,
  "source_ref": "翰林 四上 自然 二、水域環境（活動2 水生植物）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INb-Ⅱ-7",
  "curriculum_code_also": [],
  "explain_status": "secondary",
  "explain_page": "課綱附錄四 p.102 INb-Ⅱ-7 學習內容說明 7-2",
  "explain_source": "大鄉國小 111 學年度四上自然課程計畫（翰林版）第七、九週 2.水生植物（PDF p.3–5，2026-11-20 抽字）：在水中擠壓葉柄，觀察是否有氣泡產生",
  "beyond_curriculum": false,
  "concept": "SC4-aqplant-experiment",
  "variant_group": "SC4-aqplant-exp",
  "level": 3,
  "type": "choice",
  "scene": "老師在水盆裡，用手擠壓剪開的布袋蓮葉柄。",
  "stem": "大家最可能看到什麼現象？",
  "options": [
   "掉出很多種子",
   "水變成紅色",
   "冒出小氣泡",
   "流出白色汁液"
  ],
  "answer": 2,
  "option_tags": [
   "irrelevant",
   "irrelevant",
   "ok",
   "irrelevant"
  ],
  "option_why": [
   "葉柄裡沒有種子。",
   "葉柄裡沒有紅色的東西。",
   null,
   "布袋蓮葉柄裡主要是空氣，不是白色汁液。"
  ],
  "hints": [
   "第1層：葉柄裡面藏著什麼？",
   "第2層：那個東西在水裡會往上跑。",
   "第3層：空氣在水裡看起來像什麼？"
  ],
  "explanation": "葉柄裡儲存著空氣，在水中擠壓時，空氣跑出來就變成一顆顆小氣泡，可以證明葉柄裡有空氣。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-115",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1022,
  "source_ref": "翰林 四上 自然 二、水域環境（活動2 水生植物）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INb-Ⅱ-7",
  "curriculum_code_also": [],
  "explain_status": "secondary",
  "explain_page": "課綱附錄四 p.102 INb-Ⅱ-7 學習內容說明 7-2",
  "explain_source": "大鄉國小 111 學年度四上自然課程計畫（翰林版）第七、九週 2.水生植物（PDF p.3–5，2026-11-20 抽字）：用眼觀察、用手觸摸葉柄→剪開葉柄觀察構造→在水中擠壓葉柄→觀察是否有氣泡",
  "beyond_curriculum": false,
  "concept": "SC4-aqplant-experiment",
  "variant_group": "SC4-aqplant-exp",
  "level": 4,
  "type": "order",
  "scene": "阿咕要在老師指導下，探究布袋蓮的葉柄裡有沒有空氣。",
  "stem": "把下面的步驟依先後排好。",
  "options": [
   "剪開葉柄，看看裡面",
   "用手摸一摸葉柄",
   "把剪開的葉柄放進水中擠壓",
   "觀察有沒有氣泡冒出來"
  ],
  "answer": [
   1,
   0,
   2,
   3
  ],
  "option_tags": null,
  "option_why": null,
  "hints": [
   "第1層：先從外面觀察。",
   "第2層：再看看裡面的構造。",
   "第3層：要先有剪開的葉柄，才能放進水裡擠壓。"
  ],
  "explanation": "先用手摸葉柄（從外面觀察），再剪開看內部，接著放進水中擠壓，最後觀察有沒有氣泡。用剪刀要在老師指導下進行。",
  "image_prompt": null,
  "uses": [],
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-116",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1022,
  "source_ref": "翰林 四上 自然 二、水域環境（活動2 水生植物）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INb-Ⅱ-7",
  "curriculum_code_also": [],
  "explain_status": "secondary",
  "explain_page": "課綱附錄四 p.102 INb-Ⅱ-7 學習內容說明 7-2",
  "explain_source": "大鄉國小 111 學年度四上自然課程計畫（翰林版）第七、九週 2.水生植物（PDF p.3–5，2026-11-20 抽字）：蓮藕的剖面有許多空洞；許多水生植物具有通氣組織，例如蓮藕的空腔、蓮葉葉柄的中空管道，幫助呼吸或漂浮",
  "beyond_curriculum": false,
  "concept": "SC4-aqplant-air",
  "variant_group": "SC4-aqplant-air",
  "level": 3,
  "type": "choice",
  "scene": "阿嬤切開蓮藕，阿咕看到裡面有好多孔洞。",
  "stem": "蓮藕裡的孔洞，對蓮有什麼幫助？",
  "options": [
   "裝水給魚喝",
   "讓蓮藕更好吃",
   "讓蟲子住進去",
   "儲存和運送空氣"
  ],
  "answer": 3,
  "option_tags": [
   "irrelevant",
   "human-view",
   "irrelevant",
   "ok"
  ],
  "option_why": [
   "孔洞不是為了給魚喝水。",
   "好不好吃不是植物生活的需要。",
   "孔洞不是給蟲住的。",
   null
  ],
  "hints": [
   "第1層：蓮藕長在水底的爛泥裡。",
   "第2層：泥裡的部分也需要空氣。",
   "第3層：孔洞像管子一樣，可以讓什麼通過？"
  ],
  "explanation": "蓮藕長在水底泥中，裡面的孔洞是通氣的構造，可以儲存和運送空氣，幫助蓮在水中生活。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-117",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1022,
  "source_ref": "翰林 四上 自然 二、水域環境（活動2 水生植物）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INb-Ⅱ-7",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱附錄四 p.102 INb-Ⅱ-7 學習內容說明 7-2",
  "explain_source": "農業部農業知識入口網 水生植物主題館〈沉水葉與挺水葉〉（林文華，維護單位：農業部花蓮區農業改良場）https://kmweb.moa.gov.tw/subject/subject.php?id=16867 （2026-11-20）：沉水葉通常變成羽狀或細長形，而且質地較為柔軟，可因應水流順勢擺動，以免葉片受力破損；大鄉國小 111 學年度四上自然課程計畫（翰林版）：水蘊草的身體會隨著水流擺動",
  "beyond_curriculum": false,
  "concept": "SC4-aqplant-soft",
  "variant_group": "SC4-aqplant-adapt",
  "level": 2,
  "type": "choice",
  "scene": "溪水流過，水裡的水蘊草輕輕的晃來晃去。",
  "stem": "水蘊草的莖和葉很柔軟，水流來時會怎樣？",
  "options": [
   "隨著水流擺動",
   "變得又硬又直",
   "馬上斷成兩半",
   "整株跳出水面"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "opposite",
   "wrong-result",
   "impossible"
  ],
  "option_why": [
   null,
   "柔軟的莖葉不會變硬。",
   "柔軟的莖葉會彎，不容易斷。",
   "植物不會跳出水面。"
  ],
  "hints": [
   "第1層：柔軟的東西遇到水流會怎樣？",
   "第2層：像頭髮在水裡飄的樣子。",
   "第3層：風吹過來時，柔軟的柳樹枝條會怎麼樣？"
  ],
  "explanation": "沉水性植物的莖和葉大多很柔軟，能隨著水流擺動，不容易被水流折斷，這是適應水中生活的特徵。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-118",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1022,
  "source_ref": "翰林 四上 自然 二、水域環境（活動2 水生植物）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INb-Ⅱ-7",
  "curriculum_code_also": [],
  "explain_status": "secondary",
  "explain_page": "課綱附錄四 p.102 INb-Ⅱ-7 學習內容說明 7-2",
  "explain_source": "大鄉國小 111 學年度四上自然課程計畫（翰林版）第七、九週 2.水生植物（PDF p.3–5，2026-11-20 抽字）：睡蓮的葉柄維持彈性，讓葉片能夠平貼水面；浮葉性的葉柄會隨著水的深度而變化",
  "beyond_curriculum": false,
  "concept": "SC4-aqplant-floatleaf",
  "variant_group": "SC4-aqplant-adapt",
  "level": 3,
  "type": "choice",
  "scene": "連續下了幾天雨，池塘的水位慢慢升高了一些。",
  "stem": "睡蓮的葉柄柔軟又有彈性，這時它的葉子最可能怎樣？",
  "options": [
   "整株隨水漂走",
   "仍然平貼水面",
   "全部沉進水底",
   "根浮出水面"
  ],
  "answer": 1,
  "option_tags": [
   "floating-confuse",
   "ok",
   "opposite",
   "impossible"
  ],
  "option_why": [
   "睡蓮的根固定著，不會漂走。",
   null,
   "葉子會浮在水面，不會沉到水底。",
   "睡蓮的根固定在水底泥土裡。"
  ],
  "hints": [
   "第1層：睡蓮的葉柄長長的、軟軟的。",
   "第2層：睡蓮的根固定在水底，葉子浮在水面。",
   "第3層：葉子要曬到太陽，會留在哪裡？"
  ],
  "explanation": "睡蓮的根固定在水底，葉柄長又柔軟，葉子浮在水面上；水位慢慢升高一些時，葉子仍然平貼水面，也不會漂走。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-119",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1022,
  "source_ref": "翰林 四上 自然 二、水域環境（活動2 水生植物）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INb-Ⅱ-7",
  "curriculum_code_also": [],
  "explain_status": "secondary",
  "explain_page": "課綱附錄四 p.102 INb-Ⅱ-7 學習內容說明 7-2",
  "explain_source": "大鄉國小 111 學年度四上自然課程計畫（翰林版）第七、九週 2.水生植物（PDF p.3–5，2026-11-20 抽字）：大萍能漂浮在水面，葉片內也有微小氣泡；農業部 農業知識入口網〈水生植物之介紹與發展展望〉（劉啟祥，101-08-08）https://kmweb.moa.gov.tw/knowledgebase.php?id=236859 （2026-11-20 查詢）：挺水植物生長於水較淺處、挺出水面、根固著土壤，如水稻；沉水植物生長於水位較深處、完全沉浸水中、根固著土壤，如金魚藻；浮葉植物葉片浮出水面，如菱角；漂浮植物是唯一根沒有固著在土中的水生植物，如浮萍、布袋蓮",
  "beyond_curriculum": false,
  "concept": "SC4-aqplant-floating",
  "variant_group": "SC4-aqplant-pick",
  "level": 4,
  "type": "choice",
  "scene": "阿咕在宜蘭的水塘看到一種植物：整株浮在水面，撈起來發現根垂在水中，沒有連著泥土。",
  "stem": "這種植物最可能是哪一種？",
  "options": [
   "香蒲",
   "苦草",
   "大萍",
   "睡蓮"
  ],
  "answer": 2,
  "option_tags": [
   "emergent",
   "submerged",
   "ok",
   "floatleaf"
  ],
  "option_why": [
   "香蒲的根長在泥土裡，莖葉伸出水面。",
   "苦草整株長在水面下。",
   null,
   "睡蓮的根固定在水底泥土裡。"
  ],
  "hints": [
   "第1層：先判斷它是哪一類水生植物。",
   "第2層：根沒有連著泥土、整株浮在水面，是漂浮性。",
   "第3層：四個選項中，哪一種是漂浮性植物？"
  ],
  "explanation": "整株浮在水面、根沒有固定在泥土裡，是漂浮性植物，大萍就是一種；睡蓮是浮葉性，香蒲是挺水性，苦草是沉水性。大萍是長得很快的外來種，不可以放進池塘或河川。",
  "image_prompt": null,
  "uses": [],
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-120",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1022,
  "source_ref": "翰林 四上 自然 二、水域環境（活動2 水生植物）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INb-Ⅱ-7",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱附錄四 p.102 INb-Ⅱ-7 學習內容說明 7-2",
  "explain_source": "農業部 農業知識入口網〈水生植物之介紹與發展展望〉（劉啟祥，101-08-08）https://kmweb.moa.gov.tw/knowledgebase.php?id=236859 （2026-11-20 查詢）：挺水植物生長於水較淺處、挺出水面、根固著土壤，如水稻；沉水植物生長於水位較深處、完全沉浸水中、根固著土壤，如金魚藻；浮葉植物葉片浮出水面，如菱角；漂浮植物是唯一根沒有固著在土中的水生植物，如浮萍、布袋蓮",
  "beyond_curriculum": false,
  "concept": "SC4-aqplant-classify",
  "variant_group": "SC4-aqplant-classify",
  "level": 4,
  "type": "multi",
  "scene": "阿咕整理水生植物的筆記，寫了四句話。",
  "stem": "下面哪些說法正確？（可以選不只一個）",
  "options": [
   "挺水性植物通常長在很深的水中",
   "漂浮性植物的根沒有固定在泥土裡",
   "沉水性植物整株都在水面下",
   "浮葉性植物的葉子都沉在水底"
  ],
  "answer": [
   1,
   2
  ],
  "option_tags": [
   "depth-swap",
   "ok",
   "ok",
   "floatleaf-wrong"
  ],
  "option_why": [
   "挺水性植物通常長在水較淺的地方。",
   null,
   null,
   "浮葉性植物的葉子浮在水面上。"
  ],
  "hints": [
   "第1層：一句一句對照四類植物的特徵。",
   "第2層：挺水性植物會伸出水面，水太深就伸不出來。",
   "第3層：浮葉性，名字就說了葉子在哪裡。"
  ],
  "explanation": "漂浮性植物的根沒有固定，沉水性植物整株在水中；挺水性植物通常長在淺水處，浮葉性植物的葉子浮在水面。",
  "image_prompt": null,
  "uses": [],
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-121",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1022,
  "source_ref": "翰林 四上 自然 二、水域環境（活動2 水生植物）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INb-Ⅱ-7",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱附錄四 p.102 INb-Ⅱ-7 學習內容說明 7-2",
  "explain_source": "農業部 農業知識入口網〈水生植物之介紹與發展展望〉（劉啟祥，101-08-08）https://kmweb.moa.gov.tw/knowledgebase.php?id=236859 （2026-11-20 查詢）：挺水植物生長於水較淺處、挺出水面、根固著土壤，如水稻；沉水植物生長於水位較深處、完全沉浸水中、根固著土壤，如金魚藻；浮葉植物葉片浮出水面，如菱角；漂浮植物是唯一根沒有固著在土中的水生植物，如浮萍、布袋蓮",
  "beyond_curriculum": false,
  "concept": "SC4-aqplant-vs-land",
  "variant_group": "SC4-aqplant-pick",
  "level": 1,
  "type": "choice",
  "scene": "阿咕要在宜蘭找水生植物，拍照記錄。",
  "stem": "下面哪一種是水生植物？",
  "options": [
   "向日葵",
   "仙人掌",
   "玉米",
   "布袋蓮"
  ],
  "answer": 3,
  "option_tags": [
   "land-plant",
   "land-plant",
   "land-plant",
   "ok"
  ],
  "option_why": [
   "向日葵長在陸地的土裡。",
   "仙人掌長在乾燥的陸地上。",
   "玉米種在陸地的田裡。",
   null
  ],
  "hints": [
   "第1層：水生植物生活在水中或水邊。",
   "第2層：哪一種常常浮在池塘水面上？",
   "第3層：它的葉柄鼓鼓的。"
  ],
  "explanation": "布袋蓮浮在水面生活，是水生植物；向日葵、仙人掌、玉米都生長在陸地上。布袋蓮是長得很快的外來種，會蓋滿水面，不可以隨便放進河川、池塘。",
  "image_prompt": null,
  "uses": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-122",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1022,
  "source_ref": "翰林 四上 自然 二、水域環境（活動2 水生植物）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INb-Ⅱ-7",
  "curriculum_code_also": [],
  "explain_status": "secondary",
  "explain_page": "課綱附錄四 p.102 INb-Ⅱ-7 學習內容說明 7-2",
  "explain_source": "大鄉國小 111 學年度四上自然課程計畫（翰林版）第七、九週 2.水生植物（PDF p.3–5，2026-11-20 抽字）：氣囊、氣室、氣管等內部構造皆為通氣組織，能夠儲存或運送空氣；課綱 7-2 各類水生植物各有其適應環境的特徵",
  "beyond_curriculum": false,
  "concept": "SC4-aqplant-vs-land",
  "variant_group": "SC4-aqplant-air",
  "level": 3,
  "type": "choice",
  "scene": "阿咕比較水生植物和陸地上的植物，想知道水生植物怎麼在水裡生活。",
  "stem": "許多水生植物身體裡有什麼構造，幫助它們在水中生活？",
  "options": [
   "能存空氣的空腔",
   "很多尖尖的刺",
   "厚厚硬硬的樹皮",
   "會發光的葉子"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "land-feature",
   "land-feature",
   "impossible"
  ],
  "option_why": [
   null,
   "尖刺是有些陸生植物保護自己的構造。",
   "厚樹皮是樹木的特徵，和水中生活無關。",
   "植物的葉子不會發光。"
  ],
  "hints": [
   "第1層：想想布袋蓮的葉柄和蓮藕。",
   "第2層：它們切開後都看得到很多小洞。",
   "第3層：那些小洞裡裝著什麼？"
  ],
  "explanation": "許多水生植物有能儲存或運送空氣的空腔，叫做通氣組織，例如布袋蓮的葉柄、蓮藕的孔洞，幫助它們呼吸或漂浮。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1031-001",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-1 家鄉的人口組成",
  "node": 1031,
  "source_ref": "翰林 四上 社會 3-1 家鄉的人口組成（同主題原創，非課文題）；復興國小 114 學年度四年級社會課程計畫（翰林版）第三單元第1課（2026-11-20 抽字）",
  "curriculum_code": [
   "社會 1b-Ⅱ-1",
   "社會 Ca-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-pop-dist-factor",
  "variant_group": "SO4-pop-dist",
  "level": 1,
  "type": "choice",
  "scene": "阿咕看著家鄉的人口分布圖，發現有的地方人很多，有的地方人很少。",
  "stem": "下面哪一種地方，通常人口比較多？",
  "options": [
   "平坦的平原",
   "陡峭的高山",
   "缺水的荒地",
   "偏遠的深山"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "terrain-hard",
   "no-water",
   "remote"
  ],
  "option_why": [
   "",
   "高山陡峭，不方便居住和耕種。",
   "沒有水很難生活。",
   "深山交通不方便，人口比較少。"
  ],
  "hints": [
   "第1層：人們喜歡住在哪種地形？",
   "第2層：蓋房子、種田都需要平坦的土地。",
   "第3層：在哪一種地方蓋房子、開路、種田最省力？"
  ],
  "explanation": "地勢低又平坦的平原，方便蓋房子、耕種和交通，通常人口比較多；高山、缺水或偏遠的地方人口比較少。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1031-002",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-1 家鄉的人口組成",
  "node": 1031,
  "source_ref": "翰林 四上 社會 3-1 家鄉的人口組成（同主題原創，非課文題）；復興國小 114 學年度四年級社會課程計畫（翰林版）第三單元第1課（2026-11-20 抽字）",
  "curriculum_code": [
   "社會 1b-Ⅱ-1",
   "社會 Ca-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-pop-dist-factor",
  "variant_group": "SO4-pop-dist",
  "level": 2,
  "type": "multi",
  "scene": "阿哲說：「我長大要搬去一個方便生活的地方。」",
  "stem": "下面哪些條件，會吸引人們搬去居住？（可以選不只一個）",
  "options": [
   "工作機會多",
   "常常缺水",
   "交通方便",
   "看醫生、買東西方便"
  ],
  "answer": [
   0,
   2,
   3
  ],
  "option_tags": [
   "ok",
   "push-factor",
   "ok",
   "ok"
  ],
  "option_why": [
   "",
   "缺水會讓生活不方便，人們反而會搬走。",
   "",
   ""
  ],
  "hints": [
   "第1層：想想大人選擇住的地方時會考慮什麼。",
   "第2層：上班、上學、看病都要方便。",
   "第3層：一個一個想：住在那裡，生活會變方便還是不方便？"
  ],
  "explanation": "工作機會多、交通方便、生活機能好（看醫生、購物方便）會吸引人口移入；常常缺水則會讓人搬走。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1031-003",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-1 家鄉的人口組成",
  "node": 1031,
  "source_ref": "翰林 四上 社會 3-1 家鄉的人口組成（同主題原創，非課文題）；宜蘭縣政府民政處〈115年宜蘭縣總人口數統計表〉（115年10月底：全縣 447,613 人，宜蘭市 93,899 人、羅東鎮 68,038 人、大同鄉 6,044 人、南澳鄉 6,226 人）https://civil.e-land.gov.tw/cp.aspx?n=8908 ；宜蘭縣政府〈宜蘭縣行政區簡介〉（宜蘭市「全為沖積平原」、壯圍鄉「全境概屬……河川沖積平原」、羅東鎮「位於宜蘭平原南側」、人口密度全縣最大）https://www.e-land.gov.tw/cp.aspx?n=14747 （2026-11-20 查詢）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 Ca-Ⅱ-2",
   "社會 Bb-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-pop-dist-yilan",
  "variant_group": "SO4-pop-yilan",
  "level": 1,
  "type": "choice",
  "scene": "阿咕和阿哲來到宜蘭縣，看到西邊和南邊是高山，中間是一大片平原。",
  "stem": "宜蘭縣的人口，大多住在哪裡？",
  "options": [
   "山頂的森林",
   "高山山區裡",
   "蘭陽平原上",
   "外海的小島"
  ],
  "answer": 2,
  "option_tags": [
   "terrain-hard",
   "terrain-hard",
   "ok",
   "remote"
  ],
  "option_why": [
   "山頂森林不方便居住。",
   "高山地勢陡，住的人比較少。",
   "",
   "外海小島交通不便，住的人很少。"
  ],
  "hints": [
   "第1層：人口多的地方，地形通常怎麼樣？",
   "第2層：平坦的地方方便居住。",
   "第3層：山頂、高山、外海小島，蓋房子和交通方便嗎？"
  ],
  "explanation": "宜蘭縣的人口大多集中在地勢平坦的蘭陽平原上，例如宜蘭市、羅東鎮；山區的鄉人口比較少。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1031-004",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-1 家鄉的人口組成",
  "node": 1031,
  "source_ref": "翰林 四上 社會 3-1 家鄉的人口組成（同主題原創，非課文題）；宜蘭縣政府〈宜蘭縣行政區簡介〉（南澳鄉「全境為山、海所包」，有東澳溪、大南澳溪、和平溪三個流域；羅東鎮人口僅次於宜蘭市，人口密度全縣最大）https://www.e-land.gov.tw/cp.aspx?n=14747 ；宜蘭縣政府民政處〈115年宜蘭縣總人口數統計表〉（115年10月底南澳鄉 6,226 人、羅東鎮 68,038 人）https://civil.e-land.gov.tw/cp.aspx?n=8908 （2026-11-20 查詢）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 Ca-Ⅱ-2",
   "社會 Bb-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-pop-dist-yilan",
  "variant_group": "SO4-pop-yilan",
  "level": 2,
  "type": "choice",
  "scene": "阿咕查資料：宜蘭縣南澳鄉的人口，比羅東鎮少很多。",
  "stem": "最主要的原因是什麼？",
  "options": [
   "那裡沒有河流",
   "那裡從不下雨",
   "山多、平地少",
   "那裡全是沙漠"
  ],
  "answer": 2,
  "option_tags": [
   "false-fact",
   "false-fact",
   "ok",
   "false-fact"
  ],
  "option_why": [
   "南澳鄉有東澳溪、和平溪等溪流。",
   "宜蘭的雨量很多，不是不下雨。",
   "",
   "宜蘭沒有沙漠。"
  ],
  "hints": [
   "第1層：想一想南澳鄉的地形。",
   "第2層：南澳鄉在宜蘭縣的最南邊，靠近中央山脈。",
   "第3層：靠近中央山脈的地方，蓋房子、種田容易嗎？"
  ],
  "explanation": "南澳鄉境內山多、平地少，交通比較不方便，所以人口比平原上的羅東鎮少很多。羅東鎮是宜蘭縣人口密度最大的鄉鎮。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1031-005",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-1 家鄉的人口組成",
  "node": 1031,
  "source_ref": "翰林 四上 社會 3-1 家鄉的人口組成（同主題原創，非課文題）；復興國小 114 學年度四年級社會課程計畫（翰林版）第三單元第1課（2026-11-20 抽字）",
  "curriculum_code": [
   "社會 1b-Ⅱ-1",
   "社會 Ca-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-pop-dist-factor",
  "variant_group": "SO4-pop-dist",
  "level": 2,
  "type": "choice",
  "scene": "阿咕看人口分布圖，發現人多半住在河流附近的平地。",
  "stem": "最可能的原因是什麼？",
  "options": [
   "河邊常常下雪",
   "河邊沒有道路",
   "河邊不會長草",
   "取水方便又平坦"
  ],
  "answer": 3,
  "option_tags": [
   "false-fact",
   "opposite",
   "irrelevant",
   "ok"
  ],
  "option_why": [
   "臺灣平地很少下雪，和住哪裡無關。",
   "沒有道路反而不方便，不會吸引人。",
   "長不長草和人口多少沒有關係。",
   ""
  ],
  "hints": [
   "第1層：生活每天都要用什麼？",
   "第2層：煮飯、洗衣、種田都要用水。",
   "第3層：河流附近的平地有什麼好處？"
  ],
  "explanation": "水源充足、地勢平坦的地方，方便取水、耕種和蓋房子，所以河流附近的平地常常人口比較多。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1031-006",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-1 家鄉的人口組成",
  "node": 1031,
  "source_ref": "翰林 四上 社會 3-1 家鄉的人口組成（同主題原創，非課文題）；復興國小 114 學年度四年級社會課程計畫（翰林版）第三單元第1課（2026-11-20 抽字）",
  "curriculum_code": [
   "社會 1a-Ⅱ-2",
   "社會 Ca-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-pop-change",
  "variant_group": "SO4-pop-change",
  "level": 1,
  "type": "choice",
  "scene": "戶政事務所公布了這個月家鄉的人口變化。",
  "stem": "下面哪一種情形，會讓家鄉的人口增加？",
  "options": [
   "很多嬰兒出生",
   "很多人搬走",
   "很多人過世",
   "學校放暑假"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "decrease",
   "decrease",
   "irrelevant"
  ],
  "option_why": [
   "",
   "搬走是移出，人口會減少。",
   "死亡會讓人口減少。",
   "放暑假不會改變人口數。"
  ],
  "hints": [
   "第1層：人口數會因為哪些事變多？",
   "第2層：家裡多了一個小寶寶。",
   "第3層：出生會讓人口怎麼變？"
  ],
  "explanation": "出生和移入會讓人口增加；死亡和移出會讓人口減少。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1031-007",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-1 家鄉的人口組成",
  "node": 1031,
  "source_ref": "翰林 四上 社會 3-1 家鄉的人口組成（同主題原創，非課文題）；復興國小 114 學年度四年級社會課程計畫（翰林版）第三單元第1課（2026-11-20 抽字）",
  "curriculum_code": [
   "社會 1a-Ⅱ-2",
   "社會 Ca-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-pop-change",
  "variant_group": "SO4-pop-change",
  "level": 2,
  "type": "multi",
  "scene": "阿哲要把「會讓人口減少」的卡片挑出來。",
  "stem": "下面哪些會讓一個地方的人口減少？（可以選不只一個）",
  "options": [
   "出生",
   "死亡",
   "移入",
   "移出"
  ],
  "answer": [
   1,
   3
  ],
  "option_tags": [
   "increase",
   "ok",
   "increase",
   "ok"
  ],
  "option_why": [
   "出生會讓人口增加。",
   "",
   "從別的地方搬進來，人口會增加。",
   ""
  ],
  "hints": [
   "第1層：有兩件事讓人口變多，兩件事讓人口變少。",
   "第2層：搬出去、搬進來，哪一個會變少？",
   "第3層：出生的相反是什麼？"
  ],
  "explanation": "死亡和移出會讓人口減少；出生和移入會讓人口增加。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1031-008",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-1 家鄉的人口組成",
  "node": 1031,
  "source_ref": "翰林 四上 社會 3-1 家鄉的人口組成（同主題原創，非課文題）（數字虛構）",
  "curriculum_code": [
   "社會 1a-Ⅱ-2",
   "社會 Ca-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-pop-change",
  "variant_group": "SO4-pop-change",
  "level": 3,
  "type": "number",
  "scene": "星光村去年：出生 30 人、移入 50 人、死亡 40 人、移出 20 人。（虛構數字）",
  "stem": "星光村去年的人口，一共增加了多少人？",
  "options": [],
  "answer": 20,
  "option_tags": null,
  "option_why": null,
  "unit_label": "人",
  "wrong_why": {
   "80": "80 是出生加移入，還要減掉死亡和移出。",
   "140": "死亡和移出會讓人口減少，要用減的。"
  },
  "hints": [
   "第1層：先算讓人口增加的：出生＋移入。",
   "第2層：再算讓人口減少的：死亡＋移出。",
   "第3層：（30＋50）－（40＋20）。"
  ],
  "explanation": "增加：30＋50＝80 人；減少：40＋20＝60 人；80－60＝20，星光村去年人口增加了 20 人。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1031-009",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-1 家鄉的人口組成",
  "node": 1031,
  "source_ref": "翰林 四上 社會 3-1 家鄉的人口組成（同主題原創，非課文題）；復興國小 114 學年度四年級社會課程計畫（翰林版）第三單元第1課（2026-11-20 抽字）",
  "curriculum_code": [
   "社會 1b-Ⅱ-1",
   "社會 Ca-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-pop-change-reason",
  "variant_group": "SO4-pop-reason",
  "level": 2,
  "type": "choice",
  "scene": "一個小鎮蓋了新工廠，又開了一座新的火車站。",
  "stem": "這個小鎮的人口最可能怎麼變化？",
  "options": [
   "增加",
   "減少",
   "完全不變"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "opposite",
   "no-change"
  ],
  "option_why": [
   "",
   "有工作又交通方便，會吸引人搬來。",
   "工作機會和交通都變好了，人口會受影響。"
  ],
  "hints": [
   "第1層：新工廠會帶來什麼？",
   "第2層：工作機會多、交通又方便。",
   "第3層：這樣的地方會吸引人搬來還是搬走？"
  ],
  "explanation": "新工廠帶來工作機會，新車站讓交通更方便，會吸引人移入，小鎮的人口最可能增加。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1031-010",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-1 家鄉的人口組成",
  "node": 1031,
  "source_ref": "翰林 四上 社會 3-1 家鄉的人口組成（同主題原創，非課文題）；復興國小 114 學年度四年級社會課程計畫（翰林版）第三單元第1課（2026-11-20 抽字）",
  "curriculum_code": [
   "社會 1b-Ⅱ-1",
   "社會 Ca-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-pop-change-reason",
  "variant_group": "SO4-pop-reason",
  "level": 3,
  "type": "choice",
  "scene": "山上的月光村交通不方便、工作機會少，很多年輕人搬到都市工作。（虛構村名）",
  "stem": "月光村的人口最可能怎麼變化？",
  "options": [
   "增加",
   "減少",
   "完全不變"
  ],
  "answer": 1,
  "option_tags": [
   "opposite",
   "ok",
   "no-change"
  ],
  "option_why": [
   "很多人搬走，人口不會增加。",
   "",
   "年輕人搬走，人口數會改變。"
  ],
  "hints": [
   "第1層：很多年輕人做了什麼事？",
   "第2層：搬到都市是移入還是移出？",
   "第3層：移出會讓人口怎麼變？"
  ],
  "explanation": "交通不便、工作機會少，年輕人移出到都市，月光村的人口就會減少。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1031-011",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-1 家鄉的人口組成",
  "node": 1031,
  "source_ref": "翰林 四上 社會 3-1 家鄉的人口組成（同主題原創，非課文題）；內政部〈人口發展趨勢〉（資料來源：內政部戶政司）：幼年人口（0歲至14歲）、青壯年人口（15歲至64歲）、老年人口（65歲以上）https://ws.moi.gov.tw/Download.ashx?u=LzAwMS9VcGxvYWQvNDAwL3JlbGZpbGUvMC8xMjg5MC85Mzg0NjZiYy1kYTY2LTQ5YjAtODk0MS1iOWFlZDE1NDVhYWUucGRm&n=MS7kurrlj6PnmbzlsZXotqjli6IucGRm&icon=.pdf （2026-11-20 下載核對）",
  "curriculum_code": [
   "社會 1a-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-pop-age-group",
  "variant_group": "SO4-pop-age",
  "level": 1,
  "type": "choice",
  "scene": "阿咕的爺爺今年 70 歲。",
  "stem": "依照政府的分法，65 歲以上的人屬於哪一種人口？",
  "options": [
   "幼年人口",
   "青壯年人口",
   "老年人口"
  ],
  "answer": 2,
  "option_tags": [
   "young",
   "working-age",
   "ok"
  ],
  "option_why": [
   "幼年人口是 0 到 14 歲。",
   "青壯年人口是 15 到 64 歲。",
   ""
  ],
  "hints": [
   "第1層：人口依年齡分成三組。",
   "第2層：年紀最大的那一組。",
   "第3層：「幼」「壯」「老」三個字，哪一個說的是年紀大？"
  ],
  "explanation": "依內政部的人口統計：0–14 歲是幼年人口，15–64 歲是青壯年人口，65 歲以上是老年人口。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1031-012",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-1 家鄉的人口組成",
  "node": 1031,
  "source_ref": "翰林 四上 社會 3-1 家鄉的人口組成（同主題原創，非課文題）；內政部〈人口發展趨勢〉（資料來源：內政部戶政司）：幼年人口（0歲至14歲）、青壯年人口（15歲至64歲）、老年人口（65歲以上）https://ws.moi.gov.tw/Download.ashx?u=LzAwMS9VcGxvYWQvNDAwL3JlbGZpbGUvMC8xMjg5MC85Mzg0NjZiYy1kYTY2LTQ5YjAtODk0MS1iOWFlZDE1NDVhYWUucGRm&n=MS7kurrlj6PnmbzlsZXotqjli6IucGRm&icon=.pdf （2026-11-20 下載核對）",
  "curriculum_code": [
   "社會 1a-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-pop-age-group",
  "variant_group": "SO4-pop-age",
  "level": 2,
  "type": "choice",
  "scene": "阿哲今年 10 歲，讀國小四年級。",
  "stem": "阿哲屬於哪一種年齡的人口？",
  "options": [
   "幼年人口",
   "青壯年人口",
   "老年人口"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "working-age",
   "old"
  ],
  "option_why": [
   "",
   "青壯年人口是 15 到 64 歲。",
   "老年人口是 65 歲以上。"
  ],
  "hints": [
   "第1層：先想 10 歲在哪一個年齡範圍。",
   "第2層：0 到 14 歲是一組。",
   "第3層：年紀最小的那一組叫什麼？"
  ],
  "explanation": "0–14 歲是幼年人口，阿哲 10 歲，屬於幼年人口。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1031-013",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-1 家鄉的人口組成",
  "node": 1031,
  "source_ref": "翰林 四上 社會 3-1 家鄉的人口組成（同主題原創，非課文題）；內政部〈人口發展趨勢〉（資料來源：內政部戶政司）：幼年人口（0歲至14歲）、青壯年人口（15歲至64歲）、老年人口（65歲以上）https://ws.moi.gov.tw/Download.ashx?u=LzAwMS9VcGxvYWQvNDAwL3JlbGZpbGUvMC8xMjg5MC85Mzg0NjZiYy1kYTY2LTQ5YjAtODk0MS1iOWFlZDE1NDVhYWUucGRm&n=MS7kurrlj6PnmbzlsZXotqjli6IucGRm&icon=.pdf （2026-11-20 下載核對）",
  "curriculum_code": [
   "社會 1a-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-pop-age-group",
  "variant_group": "SO4-pop-age",
  "level": 2,
  "type": "order",
  "scene": "阿咕要把三種年齡的人口，依照年紀由小到大排好。",
  "stem": "把下面三種人口，依年紀由小到大排列。",
  "options": [
   "老年人口",
   "幼年人口",
   "青壯年人口"
  ],
  "answer": [
   1,
   2,
   0
  ],
  "option_tags": null,
  "option_why": null,
  "hints": [
   "第1層：想一想「幼」「壯」「老」三個字的意思。",
   "第2層：讀國小的你，屬於年紀最小的那一組。",
   "第3層：0–14 歲、15–64 歲、65 歲以上。"
  ],
  "explanation": "由小到大：幼年人口（0–14 歲）→青壯年人口（15–64 歲）→老年人口（65 歲以上）。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1031-014",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-1 家鄉的人口組成",
  "node": 1031,
  "source_ref": "翰林 四上 社會 3-1 家鄉的人口組成（同主題原創，非課文題）；復興國小 114 學年度四年級社會課程計畫（翰林版）第三單元第1課（2026-11-20 抽字）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 Bb-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-pop-age-diff",
  "variant_group": "SO4-pop-agediff",
  "level": 3,
  "type": "choice",
  "scene": "甲地幼年人口多、老年人口少；乙地幼年人口少、老年人口多。（虛構地名）",
  "stem": "哪一個地方比較需要增加照顧長輩的服務？",
  "options": [
   "甲地",
   "乙地",
   "兩地一樣"
  ],
  "answer": 1,
  "option_tags": [
   "opposite",
   "ok",
   "same"
  ],
  "option_why": [
   "甲地老年人口少，比較需要的是學校和托兒服務。",
   "",
   "兩地的年齡組成不同，需要的服務也不同。"
  ],
  "hints": [
   "第1層：照顧長輩的服務是給誰用的？",
   "第2層：哪個地方的長輩比較多？",
   "第3層：日照中心、送餐到家這些服務，哪一地比較用得到？"
  ],
  "explanation": "乙地老年人口多，比較需要醫療、照顧長輩的服務；甲地幼年人口多，比較需要學校和托兒服務。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1031-015",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-1 家鄉的人口組成",
  "node": 1031,
  "source_ref": "翰林 四上 社會 3-1 家鄉的人口組成（同主題原創，非課文題）；復興國小 114 學年度四年級社會課程計畫（翰林版）第三單元第1課（2026-11-20 抽字）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 Bb-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-pop-age-diff",
  "variant_group": "SO4-pop-agediff",
  "level": 3,
  "type": "choice",
  "scene": "一個城市工作機會多，吸引很多年輕人來工作、成家。",
  "stem": "這個城市最可能出現什麼情形？",
  "options": [
   "沒有人想住那裡",
   "青壯年人口變多",
   "老年人口變最多",
   "全部人口變少"
  ],
  "answer": 1,
  "option_tags": [
   "opposite",
   "ok",
   "wrong-group",
   "opposite"
  ],
  "option_why": [
   "工作機會多，很多人想搬來。",
   "",
   "搬來的多是年輕人，不是長輩。",
   "很多人搬來，人口會增加。"
  ],
  "hints": [
   "第1層：搬來的人是什麼年紀？",
   "第2層：來工作、成家的多是哪個年齡層？",
   "第3層：15 到 64 歲的人。"
  ],
  "explanation": "工作機會多會吸引年輕人移入工作、成家，青壯年人口變多，地方也比較熱鬧、繁榮。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1031-016",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-1 家鄉的人口組成",
  "node": 1031,
  "source_ref": "翰林 四上 社會 3-1 家鄉的人口組成（同主題原創，非課文題）；復興國小 114 學年度四年級社會課程計畫（翰林版）第三單元第1課；內政部〈人口發展趨勢〉（108年底資料，資料來源：內政部戶政司）：「幼年人口比率持續下滑，老年人口比率持續攀升」https://ws.moi.gov.tw/Download.ashx?u=LzAwMS9VcGxvYWQvNDAwL3JlbGZpbGUvMC8xMjg5MC85Mzg0NjZiYy1kYTY2LTQ5YjAtODk0MS1iOWFlZDE1NDVhYWUucGRm&n=MS7kurrlj6PnmbzlsZXotqjli6IucGRm&icon=.pdf ；內政部統計處《內政統計通報》106年第10週〈我國老年人口數首次超過幼年人口數〉https://ws.moi.gov.tw/001/Upload/OldFile/news_file/week10610_1.pdf （2026-11-20 下載核對）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 2a-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-pop-aging",
  "variant_group": "SO4-pop-agediff",
  "level": 2,
  "type": "choice",
  "scene": "阿咕看到一張圖表，畫的是臺灣這些年各年齡人口的變化。",
  "stem": "近年來，臺灣的人口年齡有什麼變化？",
  "options": [
   "老年人口愈來愈少",
   "各年齡都沒變化",
   "老年人口愈來愈多",
   "幼年人口愈來愈多"
  ],
  "answer": 2,
  "option_tags": [
   "opposite",
   "no-change",
   "ok",
   "opposite"
  ],
  "option_why": [
   "醫療進步、人們更長壽，老年人口在增加。",
   "各年齡人口都有變化。",
   "",
   "出生人數變少，幼年人口在減少。"
  ],
  "hints": [
   "第1層：現在的人比以前更長壽嗎？",
   "第2層：出生的嬰兒比以前多還是少？",
   "第3層：哪一組人口一直在增加？"
  ],
  "explanation": "近年來臺灣 65 歲以上的老年人口逐年增加，15 歲以下的幼年人口逐年減少。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1031-017",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-1 家鄉的人口組成",
  "node": 1031,
  "source_ref": "翰林 四上 社會 3-1 家鄉的人口組成（同主題原創，非課文題）；復興國小 114 學年度四年級社會課程計畫（翰林版）第三單元第1課（2026-11-20 抽字）（課程目標：關懷高齡人口）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 2a-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-pop-aging",
  "variant_group": "SO4-pop-agediff",
  "level": 2,
  "type": "choice",
  "scene": "社區裡的長輩愈來愈多，阿咕想為他們做點事。",
  "stem": "下面哪一個做法，是關懷長輩的表現？",
  "options": [
   "嫌長輩走路太慢",
   "搶長輩的座位",
   "不理長輩問路",
   "陪長輩聊天散步"
  ],
  "answer": 3,
  "option_tags": [
   "disrespect",
   "disrespect",
   "disrespect",
   "ok"
  ],
  "option_why": [
   "嫌棄長輩會讓他們難過。",
   "應該讓座給長輩，不是搶座位。",
   "長輩問路時應該親切回答。",
   ""
  ],
  "hints": [
   "第1層：關懷就是關心、照顧。",
   "第2層：哪一個做法會讓長輩開心？",
   "第3層：想像你是長輩，別人怎麼做，你會覺得溫暖？"
  ],
  "explanation": "陪長輩聊天、散步是關懷長輩的表現；嫌棄、搶座位、不理會長輩都不禮貌。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1031-018",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-1 家鄉的人口組成",
  "node": 1031,
  "source_ref": "翰林 四上 社會 3-1 家鄉的人口組成（同主題原創，非課文題）（數字虛構）",
  "curriculum_code": [
   "社會 3b-Ⅱ-2",
   "社會 3b-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-pop-data",
  "variant_group": "SO4-pop-data",
  "level": 2,
  "type": "choice",
  "scene": "彩虹鎮人口表（虛構數字）：幼年人口 200 人、青壯年人口 600 人、老年人口 300 人。",
  "stem": "彩虹鎮哪一種年齡的人口最多？",
  "options": [
   "幼年人口",
   "青壯年人口",
   "老年人口"
  ],
  "answer": 1,
  "option_tags": [
   "misread",
   "ok",
   "misread"
  ],
  "option_why": [
   "幼年人口 200 人，是最少的。",
   "",
   "老年人口 300 人，比青壯年人口少。"
  ],
  "hints": [
   "第1層：找出三個數字。",
   "第2層：200、600、300 哪一個最大？",
   "第3層：600 人是哪一種人口？"
  ],
  "explanation": "200＜300＜600，青壯年人口 600 人最多。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1031-019",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-1 家鄉的人口組成",
  "node": 1031,
  "source_ref": "翰林 四上 社會 3-1 家鄉的人口組成（同主題原創，非課文題）（數字虛構）",
  "curriculum_code": [
   "社會 3b-Ⅱ-2",
   "社會 3b-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-pop-data",
  "variant_group": "SO4-pop-data",
  "level": 3,
  "type": "number",
  "scene": "彩虹鎮人口表（虛構數字）：幼年人口 200 人、青壯年人口 600 人、老年人口 300 人。",
  "stem": "彩虹鎮的老年人口比幼年人口多多少人？",
  "options": [],
  "answer": 100,
  "option_tags": null,
  "option_why": null,
  "unit_label": "人",
  "wrong_why": {
   "300": "300 是老年人口，還要減掉幼年人口 200。",
   "500": "問「多多少」要用減法：300－200。"
  },
  "hints": [
   "第1層：找出老年人口和幼年人口的數字。",
   "第2層：老年 300 人，幼年 200 人。",
   "第3層：問「多多少」，要用大的數減小的數。"
  ],
  "explanation": "300－200＝100，彩虹鎮的老年人口比幼年人口多 100 人。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1031-020",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-1 家鄉的人口組成",
  "node": 1031,
  "source_ref": "翰林 四上 社會 3-1 家鄉的人口組成（同主題原創，非課文題）（數字虛構）",
  "curriculum_code": [
   "社會 3b-Ⅱ-2",
   "社會 3b-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-pop-data",
  "variant_group": "SO4-pop-data",
  "level": 4,
  "type": "multi",
  "scene": "星光村兩次調查（虛構數字）：第一次幼年 300 人、老年 150 人；十年後幼年 200 人、老年 250 人。",
  "stem": "根據這些資料，哪些說法正確？（可以選不只一個）",
  "options": [
   "幼年人口一直沒變",
   "十年後幼年人口變少了",
   "十年後老年人口變多了",
   "十年後老年比幼年多"
  ],
  "answer": [
   1,
   2,
   3
  ],
  "option_tags": [
   "misread",
   "ok",
   "ok",
   "ok"
  ],
  "option_why": [
   "幼年人口從 300 人變成 200 人，有變少。",
   "",
   "",
   ""
  ],
  "hints": [
   "第1層：先比幼年人口：300 和 200。",
   "第2層：再比老年人口：150 和 250。",
   "第3層：十年後，250 和 200 哪個大？"
  ],
  "explanation": "幼年人口 300→200 變少；老年人口 150→250 變多；十年後老年 250 人比幼年 200 人多。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1031-021",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-1 家鄉的人口組成",
  "node": 1031,
  "source_ref": "翰林 四上 社會 3-1 家鄉的人口組成（同主題原創，非課文題）；社會 3b-Ⅱ-1 透過適當的管道蒐集資料並判讀其正確性",
  "curriculum_code": [
   "社會 3b-Ⅱ-2",
   "社會 3b-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-pop-data",
  "variant_group": "SO4-pop-data",
  "level": 2,
  "type": "choice",
  "scene": "阿哲想知道家鄉現在有多少人口。",
  "stem": "下面哪一種資料最可靠？",
  "options": [
   "政府的人口統計",
   "同學隨便猜的",
   "漫畫書上寫的",
   "路邊的廣告單"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "unreliable",
   "unreliable",
   "unreliable"
  ],
  "option_why": [
   "",
   "猜測沒有根據，不能當作資料。",
   "漫畫書不是人口統計資料。",
   "廣告單不是可靠的資料來源。"
  ],
  "hints": [
   "第1層：要找有根據、會定期更新的資料。",
   "第2層：誰負責登記出生、死亡和搬家？",
   "第3層：誰會把每個人的出生、搬家都登記下來？"
  ],
  "explanation": "戶政事務所等政府單位會登記出生、死亡、遷入和遷出，公布的人口統計資料最可靠。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1031-022",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第三單元 家鄉的人口與生活",
  "lesson": "3-1 家鄉的人口組成",
  "node": 1031,
  "source_ref": "翰林 四上 社會 3-1 家鄉的人口組成（同主題原創，非課文題）；社會 1a-Ⅱ-1 辨別社會生活中的事實與意見",
  "curriculum_code": [
   "社會 1a-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-pop-fact-opinion",
  "variant_group": "SO4-pop-data",
  "level": 4,
  "type": "choice",
  "scene": "阿咕在作業上寫了四句和家鄉人口有關的話。（虛構數字）",
  "stem": "下面哪一句是「意見」，不是事實？",
  "options": [
   "這個鄉的老年人口有 300 人。",
   "這個鄉有一座火車站。",
   "這個鄉去年有 30 個嬰兒出生。",
   "我覺得住在都市比鄉下好。"
  ],
  "answer": 3,
  "option_tags": [
   "fact",
   "fact",
   "fact",
   "ok"
  ],
  "option_why": [
   "人口數可以查證，是事實。",
   "有沒有火車站可以查證，是事實。",
   "出生人數可以查證，是事實。",
   ""
  ],
  "hints": [
   "第1層：事實是可以查證的事。",
   "第2層：意見是個人的想法或感覺。",
   "第3層：哪一句換成別人來說，答案可能會不一樣？"
  ],
  "explanation": "「我覺得住在都市比鄉下好」是個人的想法，屬於意見；其他三句都可以查資料證明對不對，是事實。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 }
];
