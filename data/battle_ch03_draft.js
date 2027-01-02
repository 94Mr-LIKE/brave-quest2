/*
 * 勇者大冒險II — 第 3 章（基隆市）戰鬥草稿資料：怪物 9 隻、野怪配置 7 張圖、題目 88 題
 * 由 tools/build_chapter_battle.js 產生。來源：tools/chapters/ch03_battle.js、地圖白模與審查後題庫。
 * 請勿手動修改。怪物的圖暫借現有資產（draft_art）。
 */
window.MONSTERS_C03_DRAFT = {
 "c03_mooring": {
  "kind": "wild",
  "boss": false,
  "name": "晃晃繫船繩",
  "sprite": "mon_c03_mooring",
  "cat": "在地自然系",
  "elem": "風",
  "tpl": "快腳",
  "level": 9,
  "hp": 22,
  "atk": 11,
  "pdef": 9,
  "mdef": 9,
  "agi": 22,
  "exp": 7,
  "gold": 4,
  "six": {
   "STR": 11,
   "VIT": 18,
   "AGI": 22,
   "INT": 11,
   "SPI": 18,
   "LUK": 12
  },
  "stars": [
   1,
   1
  ],
  "skill": {
   "name": "甩繩圈",
   "rate": 0.2,
   "act": "繩圈甩一大圈捲起海風",
   "kind": "phys",
   "hit": 0.1
  },
  "drops": [
   {
    "item": "c03_uncle_hat",
    "rate": 1,
    "quest": "Q4_C03_S7",
    "need": 1
   },
   {
    "item": "c03_potion",
    "rate": 0.03
   }
  ],
  "desc": "港邊繫船的粗麻繩圈，被海風吹得甩來甩去。",
  "wake": "晃晃繫船繩鬆開，捲回繫船柱上。",
  "q_nodes": [
   "國語-1022",
   "數學-1030",
   "自然-1021",
   "社會-1022"
  ]
 },
 "c03_buoy": {
  "kind": "wild",
  "boss": false,
  "name": "發條浮標",
  "sprite": "mon_c03_buoy",
  "cat": "發條機關",
  "elem": "光",
  "tpl": "硬殼",
  "level": 12,
  "hp": 40,
  "atk": 12,
  "pdef": 22,
  "mdef": 8,
  "agi": 15,
  "exp": 8,
  "gold": 5,
  "six": {
   "STR": 12,
   "VIT": 44,
   "AGI": 15,
   "INT": 12,
   "SPI": 16,
   "LUK": 15
  },
  "stars": [
   1,
   2
  ],
  "skill": {
   "name": "閃光信號",
   "rate": 0.2,
   "act": "頂上小燈連閃三下，讓人眼花",
   "kind": "magic",
   "hit": 0.3
  },
  "drops": [
   {
    "item": "c03_stop_key",
    "rate": 1,
    "quest": "Q4_C03_M2",
    "need": 4
   },
   {
    "item": "c03_potion",
    "rate": 0.03
   }
  ],
  "desc": "怪盜做的紅白浮標，頂上有一盞小燈，底下有三隻發條腳。",
  "wake": "發條浮標轉不動了，咕咚一聲躺平了。",
  "dialog_first": "D_MON_FIRST_C03_BUOY",
  "q_nodes": [
   "國語-1022",
   "數學-1030",
   "自然-1021",
   "社會-1022"
  ]
 },
 "c03_seaweed": {
  "kind": "wild",
  "boss": false,
  "name": "捲捲海帶蟲",
  "sprite": "mon_c03_seaweed",
  "cat": "在地自然系",
  "elem": "木",
  "tpl": "均衡",
  "level": 11,
  "hp": 34,
  "atk": 13,
  "pdef": 14,
  "mdef": 14,
  "agi": 19,
  "exp": 8,
  "gold": 5,
  "six": {
   "STR": 13,
   "VIT": 28,
   "AGI": 19,
   "INT": 13,
   "SPI": 28,
   "LUK": 14
  },
  "stars": [
   1,
   2
  ],
  "skill": {
   "name": "海帶纏纏",
   "rate": 0.2,
   "act": "甩出長長的海帶把腳纏住",
   "kind": "phys",
   "hit": 0.1
  },
  "drops": [
   {
    "item": "c03_potion",
    "rate": 0.03
   }
  ],
  "desc": "書籤毛毛蟲的親戚，披著墨綠色的海帶。",
  "wake": "捲捲海帶蟲縮成一團，滾回海邊。",
  "q_nodes": [
   "國語-1022",
   "數學-1030",
   "自然-1021",
   "社會-1022"
  ]
 },
 "c03_umbrella": {
  "kind": "wild",
  "boss": false,
  "name": "翻翻雨傘",
  "sprite": "mon_c03_umbrella",
  "cat": "在地自然系",
  "elem": "水",
  "tpl": "均衡",
  "level": 10,
  "hp": 32,
  "atk": 12,
  "pdef": 13,
  "mdef": 13,
  "agi": 18,
  "exp": 7,
  "gold": 5,
  "six": {
   "STR": 12,
   "VIT": 26,
   "AGI": 18,
   "INT": 12,
   "SPI": 26,
   "LUK": 13
  },
  "stars": [
   1,
   2
  ],
  "skill": {
   "name": "雨滴連發",
   "rate": 0.2,
   "act": "傘骨一抖，雨滴嘩啦啦噴出來",
   "kind": "magic",
   "hit": 0.3
  },
  "drops": [
   {
    "item": "c03_potion",
    "rate": 0.03
   }
  ],
  "desc": "被風吹翻的透明雨傘，用傘骨跳來跳去，還滴著水。",
  "wake": "翻翻雨傘翻回來，收好立在牆邊。",
  "dialog_first": "D_MON_FIRST_C03_UMBRELLA",
  "q_nodes": [
   "國語-1022",
   "數學-1030",
   "自然-1021",
   "社會-1022"
  ]
 },
 "c03_shadow": {
  "kind": "wild",
  "boss": false,
  "name": "躲躲影子",
  "sprite": "mon_c03_shadow",
  "cat": "在地自然系",
  "elem": "闇",
  "tpl": "飄浮",
  "level": 13,
  "hp": 31,
  "atk": 13,
  "pdef": 9,
  "mdef": 23,
  "agi": 24,
  "exp": 9,
  "gold": 5,
  "six": {
   "STR": 13,
   "VIT": 18,
   "AGI": 24,
   "INT": 13,
   "SPI": 46,
   "LUK": 16
  },
  "stars": [
   1,
   2
  ],
  "skill": {
   "name": "影子罩頂",
   "rate": 0.2,
   "act": "影子突然變大罩下來，眼前一暗",
   "kind": "magic",
   "hit": 0.3
  },
  "drops": [
   {
    "item": "c03_potion",
    "rate": 0.05
   }
  ],
  "desc": "隧道裡一團會飄的軟影子，眼睛是兩個小亮點。",
  "wake": "躲躲影子變小，躲回石頭後面。",
  "q_nodes": [
   "國語-1022",
   "數學-1030",
   "自然-1021",
   "社會-1022"
  ]
 },
 "c03_e_pump": {
  "name": "發條抽水機咕嚕號（精英）",
  "short_name": "咕嚕號",
  "sprite": "mon_c03_e_pump",
  "kind": "elite",
  "boss": false,
  "cat": "發條機關",
  "elem": "水",
  "tpl": "發條機關",
  "escort": "c03_shadow",
  "level": 14,
  "hp": 136,
  "atk": 21,
  "pdef": 22,
  "mdef": 17,
  "agi": 20,
  "exp": 39,
  "gold": 23,
  "six": {
   "STR": 21,
   "VIT": 44,
   "AGI": 20,
   "INT": 21,
   "SPI": 34,
   "LUK": 17
  },
  "stars": [
   2,
   2
  ],
  "skill": {
   "name": "大水柱",
   "rate": 0.3,
   "act": "把隧道積水吸起來，噴出一道大水柱",
   "kind": "magic",
   "hit": 0.4
  },
  "drops": [
   {
    "item": "c03_potion",
    "rate": 0.5
   },
   {
    "item": "c03_meibu",
    "rate": 0.2
   }
  ],
  "desc": "長著兩根水管手臂的圓肚子抽水機，咕嚕咕嚕地吸隧道的積水。",
  "wake": "咕嚕號不再咕嚕叫，水管垂下來。",
  "q_nodes": [
   "國語-1022",
   "數學-1030",
   "自然-1021",
   "社會-1022"
  ]
 },
 "c03_kala": {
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
  "name": "發條密碼鎖喀啦號（迷宮小頭目）",
  "short_name": "喀啦號",
  "sprite": "boss_c03_kala",
  "kind": "mboss",
  "cat": "發條機關",
  "elem": "火",
  "phase_q": 3,
  "last_q_level": 3,
  "ref_mobs": [
   "c03_shadow"
  ],
  "level": 14,
  "hp": 269,
  "atk": 20,
  "pdef": 17,
  "mdef": 17,
  "agi": 23,
  "exp": 96,
  "gold": 57,
  "six": {
   "STR": 20,
   "VIT": 34,
   "AGI": 23,
   "INT": 20,
   "SPI": 34,
   "LUK": 17
  },
  "stars": [
   2,
   3
  ],
  "skill": {
   "name": "火花轉盤",
   "rate": 0.35,
   "act": "轉盤轉太快，齒輪冒出一串火花（不燒東西）",
   "kind": "magic",
   "hit": 0.5
  },
  "drops": [],
  "dialog_before": "D_C03_KD_KALA",
  "dialog_after": "D_C03_KD_KALA_DOWN",
  "desc": "大圓鎖頭裝著角度轉盤，轉得太快就會冒出火花。",
  "wake": "喀啦號的發條轉完，轉盤停在正確角度。",
  "q_nodes": [
   "國語-1022",
   "數學-1030",
   "自然-1021",
   "社會-1022"
  ]
 },
 "b03_keeper": {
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
  "name": "燈塔看守人（怪盜變裝）",
  "short_name": "燈塔看守人",
  "sprite": "boss_b03_keeper",
  "kind": "tboss1",
  "cat": "怪盜",
  "elem": "土",
  "phase_q": 2,
  "next_stage": "b03_shanshan",
  "heal_before": true,
  "level": 14,
  "hp": 215,
  "atk": 19,
  "pdef": 17,
  "mdef": 17,
  "agi": 23,
  "exp": 96,
  "gold": 57,
  "six": {
   "STR": 19,
   "VIT": 34,
   "AGI": 23,
   "INT": 19,
   "SPI": 34,
   "LUK": 17
  },
  "stars": [
   2,
   3
  ],
  "skill": {
   "name": "強光照照",
   "rate": 0.35,
   "act": "大手電筒照過來，讓人睜不開眼",
   "kind": "magic",
   "hit": 0.5
  },
  "drops": [],
  "dialog_after": "D_C03_BOSS_1A",
  "desc": "穿著深藍色制服、拿著大手電筒的看守人，好像有些古怪。",
  "wake": "燈塔看守人被識破了！",
  "q_nodes": [
   "國語-1022",
   "數學-1030",
   "自然-1021",
   "社會-1022"
  ]
 },
 "b03_shanshan": {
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
  "name": "發條燈塔蟹閃閃號",
  "short_name": "閃閃號",
  "sprite": "boss_b03_shanshan",
  "kind": "tboss2",
  "cat": "發條機關",
  "elem": "金",
  "stage": 2,
  "phase_q": 2,
  "level": 15,
  "hp": 282,
  "atk": 20,
  "pdef": 18,
  "mdef": 18,
  "agi": 25,
  "exp": 103,
  "gold": 59,
  "six": {
   "STR": 20,
   "VIT": 36,
   "AGI": 25,
   "INT": 20,
   "SPI": 36,
   "LUK": 18
  },
  "stars": [
   2,
   3
  ],
  "skill": {
   "name": "燈塔強光",
   "rate": 0.35,
   "act": "背上的小燈塔轉一圈，強光掃過來",
   "kind": "magic",
   "hit": 0.5
  },
  "drops": [],
  "dialog_before": "D_C03_BOSS_1B",
  "dialog_after": "D_C03_BOSS_2_WIN",
  "desc": "背上裝了小燈塔的發條蟹，怪盜在旁邊指揮。",
  "wake": "閃閃號的大鉗子垂下來。怪盜被光照得撞到欄杆，轉身逃走。",
  "q_nodes": [
   "國語-1022",
   "數學-1030",
   "自然-1021",
   "社會-1022"
  ]
 }
};
window.ITEMS_C03_DRAFT = {
 "c03_uncle_hat": {
  "name": "阿伯的帽子",
  "sprite": "item_c01_cap",
  "kind": "material",
  "price": 0,
  "quest": true,
  "desc": "被海風吹走，纏在碼頭的繫船繩上。"
 },
 "c03_potion": {
  "name": "回復藥",
  "sprite": "item_herb",
  "price": 19,
  "kind": "consumable",
  "effect": {
   "hp": 39
  },
  "desc": "回復 39 點體力。"
 },
 "c03_stop_key": {
  "name": "螃蟹鑰匙",
  "sprite": "item_star_gear",
  "kind": "material",
  "price": 0,
  "quest": true,
  "desc": "插進大螃蟹機關，讓機關停下來。"
 },
 "c03_meibu": {
  "name": "營養三明治",
  "sprite": "item_riceball",
  "price": 38,
  "kind": "consumable",
  "effect": {
   "hp": 67
  },
  "desc": "基隆港的名產，吃了回復 67 點體力。"
 },
 "c03_meibu2": {
  "name": "泡泡冰",
  "sprite": "item_c01_cake",
  "price": 48,
  "kind": "consumable",
  "effect": {
   "guard": 0.2,
   "battles": 3
  },
  "desc": "吃了之後，接下來 3 場戰鬥的防禦增加 20%。"
 },
 "c03_halfpotion": {
  "name": "小瓶回復藥",
  "sprite": "item_c01_detox",
  "price": 10,
  "kind": "consumable",
  "effect": {
   "hp": 20
  },
  "desc": "回復 20 點體力。"
 },
 "c03_candy": {
  "name": "提神糖",
  "sprite": "item_c01_candy",
  "price": 19,
  "kind": "consumable",
  "effect": {
   "mp": 11
  },
  "desc": "回復 11 點魔力。"
 },
 "c03_smoke": {
  "name": "煙霧彈",
  "sprite": "item_c01_smoke",
  "price": 10,
  "kind": "consumable",
  "effect": {
   "flee": true,
   "no_boss": true
  },
  "desc": "一般戰鬥一定能逃走，頭目戰不能用。"
 },
 "c03_sword": {
  "name": "港灣短劍",
  "sprite": "item_steel_sword",
  "fam": "sword",
  "jobs": [
   "swordsman"
  ],
  "price": 310,
  "kind": "weapon",
  "atk": 8,
  "def": 0,
  "mp": 0,
  "desc": "港灣短劍，攻擊力 +8。"
 },
 "c03_anchor": {
  "name": "小船錨",
  "sprite": "item_anchor_axe",
  "fam": "axe",
  "jobs": [
   "swordsman",
   "sailor"
  ],
  "price": 310,
  "kind": "weapon",
  "atk": 8,
  "def": 0,
  "mp": 0,
  "desc": "小船錨，攻擊力 +8。"
 },
 "c03_gloves": {
  "name": "纜繩護腕拳套",
  "sprite": "item_gloves",
  "fam": "fist",
  "jobs": [
   "fighter"
  ],
  "price": 310,
  "kind": "weapon",
  "atk": 8,
  "def": 0,
  "mp": 0,
  "desc": "纜繩護腕拳套，攻擊力 +8。"
 },
 "c03_staff": {
  "name": "燈芯木杖",
  "sprite": "item_staff",
  "fam": "staff",
  "jobs": [
   "mage",
   "priest"
  ],
  "price": 310,
  "kind": "weapon",
  "atk": 6,
  "def": 0,
  "mp": 6,
  "desc": "燈芯木杖，攻擊力 +6、魔力 +6。"
 },
 "c03_bow": {
  "name": "竹製短弓",
  "sprite": "item_bow",
  "fam": "dagger",
  "jobs": [
   "dancer",
   "archer",
   "merchant"
  ],
  "price": 310,
  "kind": "weapon",
  "atk": 8,
  "def": 0,
  "mp": 0,
  "desc": "竹製短弓，攻擊力 +8。"
 },
 "c03_tambourine": {
  "name": "雨港鈴鼓",
  "sprite": "item_clapper",
  "fam": "perform",
  "jobs": [
   "dancer",
   "bard",
   "jester"
  ],
  "price": 310,
  "kind": "weapon",
  "atk": 8,
  "def": 0,
  "mp": 0,
  "desc": "雨港鈴鼓，攻擊力 +8。"
 },
 "c03_ropewhip": {
  "name": "繫船繩鞭",
  "sprite": "item_whip",
  "fam": "whip",
  "jobs": [
   "shepherd",
   "tamer"
  ],
  "price": 310,
  "kind": "weapon",
  "atk": 8,
  "def": 0,
  "mp": 0,
  "desc": "繫船繩鞭，攻擊力 +8。"
 },
 "c03_gulldart": {
  "name": "浪花飛鏢",
  "sprite": "item_c01_dart_rope",
  "fam": "knife",
  "jobs": [
   "thief"
  ],
  "price": 310,
  "kind": "weapon",
  "atk": 8,
  "def": 0,
  "mp": 0,
  "desc": "浪花飛鏢，攻擊力 +8。"
 },
 "c03_heavy": {
  "name": "碼頭防水鎧",
  "sprite": "item_heavy_armor",
  "fam": "heavy",
  "jobs": [
   "swordsman",
   "sailor"
  ],
  "price": 250,
  "kind": "armor",
  "atk": 0,
  "def": 5,
  "mdef": 0,
  "mp": 0,
  "desc": "碼頭防水鎧，防禦力 +5。"
 },
 "c03_light": {
  "name": "防風夾克",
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
  "price": 250,
  "kind": "armor",
  "atk": 0,
  "def": 5,
  "mdef": 0,
  "mp": 0,
  "desc": "防風夾克，防禦力 +5。"
 },
 "c03_robe": {
  "name": "霧色長袍",
  "sprite": "item_robe",
  "fam": "robe",
  "jobs": [
   "mage",
   "priest",
   "bard"
  ],
  "price": 250,
  "kind": "armor",
  "atk": 0,
  "def": 4,
  "mdef": 4,
  "mp": 0,
  "desc": "霧色長袍，防禦力 +4、魔防 +4。"
 },
 "c03_oar": {
  "name": "小船槳",
  "sprite": "item_starter_stick",
  "fam": "gen",
  "jobs": null,
  "price": 250,
  "kind": "weapon",
  "atk": 6,
  "def": 0,
  "mp": 0,
  "desc": "小船槳，攻擊力 +6。"
 },
 "c03_canvas_vest": {
  "name": "救生背心",
  "sprite": "item_c01_vest",
  "fam": "gen",
  "jobs": null,
  "price": 200,
  "kind": "armor",
  "atk": 0,
  "def": 4,
  "mdef": 0,
  "mp": 0,
  "desc": "救生背心，防禦力 +4。"
 },
 "c03_fine_sword": {
  "name": "燈塔銀劍（精良）",
  "sprite": "item_iron_sword",
  "fam": "sword",
  "jobs": [
   "swordsman"
  ],
  "price": 680,
  "kind": "weapon",
  "atk": 10,
  "def": 0,
  "mp": 0,
  "desc": "燈塔銀劍（精良），攻擊力 +10。"
 },
 "c03_fine_light": {
  "name": "防浪雨衣（精良）",
  "sprite": "item_c01_raincape",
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
  "price": 550,
  "kind": "armor",
  "atk": 0,
  "def": 7,
  "mdef": 0,
  "mp": 0,
  "desc": "防浪雨衣（精良），防禦力 +7。"
 }
};
window.ITEM_ON_GET_C03_DRAFT = {};
window.SPAWNS_C03_DRAFT = {
 "K01": [
  {
   "monster": "c03_mooring",
   "count": 2,
   "area": [
    2,
    7,
    13,
    10
   ],
   "note": "西側碼頭空地（繫船繩被海風吹活了）"
  }
 ],
 "K02": [
  {
   "monster": "c03_mooring",
   "count": 1,
   "area": [
    18,
    11,
    8,
    8
   ],
   "note": "營舍遺址"
  },
  {
   "monster": "c03_umbrella",
   "count": 2,
   "area": [
    16,
    28,
    14,
    9
   ],
   "note": "城牆下林間空地"
  }
 ],
 "K03": [
  {
   "monster": "c03_umbrella",
   "count": 1,
   "area": [
    8,
    20,
    11,
    7
   ],
   "note": "西側林間空地北半"
  },
  {
   "monster": "c03_buoy",
   "count": 1,
   "area": [
    3,
    27,
    16,
    8
   ],
   "note": "西側林間空地南半（M2 停機鑰匙；本輪新增）"
  },
  {
   "monster": "c03_seaweed",
   "count": 2,
   "area": [
    38,
    20,
    18,
    14
   ],
   "note": "東側林間空地"
  },
  {
   "monster": "c03_buoy",
   "count": 2,
   "area": [
    38,
    10,
    18,
    7
   ],
   "note": "海邊礁岩區（M2 停機鑰匙；本輪 +1 隻；K03 合計 3 隻）"
  }
 ],
 "K04": [
  {
   "monster": "c03_buoy",
   "count": 2,
   "area": [
    9,
    22,
    14,
    12
   ],
   "note": "西南草坡"
  },
  {
   "monster": "c03_buoy",
   "count": 2,
   "area": [
    26,
    22,
    16,
    12
   ],
   "note": "南側草坡"
  },
  {
   "monster": "b03_keeper",
   "count": 1,
   "area": [
    15,
    11,
    1,
    1
   ],
   "boss": true,
   "quest": "Q4_C03_M6",
   "note": "燈塔前；第一段→第二段 b03_shanshan；M6 完成後不再出現",
   "at": {
    "x": 15,
    "y": 11
   },
   "respawn": "never"
  }
 ],
 "K05": [
  {
   "monster": "c03_seaweed",
   "count": 2,
   "area": [
    3,
    11,
    23,
    9
   ],
   "note": "西側林間空地"
  },
  {
   "monster": "c03_shadow",
   "count": 2,
   "area": [
    38,
    4,
    14,
    12
   ],
   "note": "獅球嶺步道",
   "except": [
    "48,13",
    "48,14",
    "50,14",
    "51,14",
    "48,15",
    "49,15",
    "50,15",
    "51,15"
   ]
  }
 ],
 "KD1": [
  {
   "monster": "c03_shadow",
   "count": 3,
   "area": [
    2,
    18,
    17,
    13
   ],
   "note": "西廳"
  },
  {
   "monster": "c03_shadow",
   "count": 1,
   "area": [
    40,
    23,
    10,
    8
   ],
   "note": "東廳"
  },
  {
   "monster": "c03_shadow",
   "count": 1,
   "area": [
    20,
    14,
    17,
    17
   ],
   "note": "中央岔路廳"
  },
  {
   "monster": "c03_e_pump",
   "count": 1,
   "area": [
    48,
    22,
    1,
    1
   ],
   "boss": true,
   "elite": true,
   "note": "東廳排水閘門旁固定位置（帶 1 隻 c03_shadow）；打倒後才能轉閘門",
   "at": {
    "x": 48,
    "y": 22
   },
   "respawn": "never",
   "group": [
    "c03_shadow"
   ]
  }
 ],
 "KD2": [
  {
   "monster": "c03_shadow",
   "count": 2,
   "area": [
    6,
    13,
    16,
    11
   ],
   "note": "水槽大廳西半"
  },
  {
   "monster": "c03_shadow",
   "count": 1,
   "area": [
    26,
    13,
    12,
    11
   ],
   "note": "水槽大廳東半"
  },
  {
   "monster": "c03_kala",
   "count": 1,
   "area": [
    23,
    25,
    1,
    1
   ],
   "boss": true,
   "quest": "Q4_C03_M5",
   "note": "迷宮小頭目喀啦號（休息點之後、水槽大廳前）",
   "at": {
    "x": 23,
    "y": 25
   },
   "respawn": "never"
  }
 ]
};
window.SAFE_ZONES_C03_DRAFT = {
 "K01": [
  [
   0,
   20,
   72,
   28
  ],
  [
   18,
   0,
   54,
   20
  ]
 ],
 "K03": [
  [
   22,
   16,
   14,
   4
  ]
 ],
 "K05": [
  [
   18,
   20,
   21,
   8
  ]
 ]
};
window.MAP_PATCH_C03_DRAFT = {
 "K01": {
  "chapter": 3,
  "battle_bg": "c03_harbor_day",
  "shop": {
   "x": 29,
   "y": 21,
   "npc": "c03_snack",
   "shop_id": "c03_food_port"
  },
  "extra_shops": [
   {
    "x": 36,
    "y": 24,
    "npc": "c03_shop2",
    "shop_id": "c03_shop2"
   }
  ]
 },
 "K02": {
  "chapter": 3,
  "battle_bg": "castle"
 },
 "K03": {
  "chapter": 3,
  "battle_bg": "c06_coast_day"
 },
 "K04": {
  "chapter": 3,
  "battle_bg": "c01_pier_night"
 },
 "K05": {
  "chapter": 3,
  "battle_bg": "forest"
 },
 "K06": {
  "chapter": 3,
  "battle_bg": "c01_pier_night"
 },
 "KI1": {
  "chapter": 3,
  "battle_bg": "town",
  "inn": {
   "x": 9,
   "y": 4,
   "npc": "c03_inn",
   "name": "港邊旅店",
   "price": 6,
   "freeIfBroke": true
  }
 },
 "KI2": {
  "chapter": 3,
  "battle_bg": "town"
 },
 "KI3": {
  "chapter": 3,
  "battle_bg": "town",
  "shop": {
   "x": 8,
   "y": 4,
   "npc": "c03_shop",
   "shop_id": "c03_item_port"
  },
  "extra_shops": [
   {
    "x": 19,
    "y": 4,
    "npc": "c03_smith",
    "shop_id": "c03_gear_port"
   }
  ]
 },
 "KD1": {
  "chapter": 3,
  "battle_bg": "c01_tunnel"
 },
 "KD2": {
  "chapter": 3,
  "battle_bg": "c01_tunnel"
 }
};
window.SHOPS_C03_DRAFT = {
 "c03_food_port": {
  "name": "港邊名產攤",
  "items": [
   "c03_meibu"
  ]
 },
 "c03_shop2": {
  "name": "港邊名產店",
  "items": [
   "c03_meibu2"
  ]
 },
 "c03_item_port": {
  "name": "港邊道具店",
  "items": [
   "c03_potion",
   "c03_halfpotion",
   "c03_candy",
   "c03_smoke",
   "eraser",
   "guide"
  ],
  "item_overrides": {
   "eraser": {
    "price": 51
   },
   "guide": {
    "price": 63
   }
  }
 },
 "c03_gear_port": {
  "name": "港邊武器防具店",
  "items": [
   "c03_sword",
   "c03_anchor",
   "c03_gloves",
   "c03_staff",
   "c03_bow",
   "c03_tambourine",
   "c03_ropewhip",
   "c03_gulldart",
   "c03_heavy",
   "c03_light",
   "c03_robe",
   "c03_oar",
   "c03_canvas_vest",
   "c03_fine_sword",
   "c03_fine_light"
  ]
 }
};
window.JOKE_CARDS = Object.assign(window.JOKE_CARDS || {}, {
 "JOKE_C03_1": {
  "q": "基隆的雨傘，為什麼走路都抬頭挺胸？",
  "a": "因為它天天被人「撐」腰！",
  "note": "我的斗篷也可以當雨傘，只是會漏水。"
 },
 "JOKE_C03_2": {
  "q": "燈塔為什麼一點都不怕黑？",
  "a": "因為天一黑，它就「亮」出勇氣！",
  "note": "閃閃號也不怕黑，只怕沒電。"
 },
 "JOKE_C03_3": {
  "q": "哪一種「台」最愛看船？",
  "a": "砲台——它整天都在「看港」！",
  "note": "不准笑！好啦，笑一下下可以。"
 }
});
window.CURRICULUM_C03_DRAFT = {
 "nodes": {
  "國語-1022": {
   "subject": "國語",
   "term": "上",
   "unit": 2,
   "lesson": 2,
   "seq": 1022,
   "label": "第 5 課〈月光下〉",
   "codes": [],
   "teach_card": "TC_CH_1022",
   "draft": true
  },
  "數學-1030": {
   "subject": "數學",
   "term": "上",
   "unit": 3,
   "lesson": 0,
   "seq": 1030,
   "label": "第3單元 角度（3-1 認識量角器／3-2 測量與畫角／3-3 旋轉角）",
   "codes": [],
   "teach_card": "TC_MA_1030",
   "draft": true
  },
  "自然-1021": {
   "subject": "自然",
   "term": "上",
   "unit": 2,
   "lesson": 1,
   "seq": 1021,
   "label": "2-1 認識水域環境",
   "codes": [],
   "teach_card": "TC_SC_1021",
   "draft": true
  },
  "社會-1022": {
   "subject": "社會",
   "term": "上",
   "unit": 2,
   "lesson": 2,
   "seq": 1022,
   "label": "2-2 千變萬化的氣候",
   "codes": [],
   "teach_card": "TC_SO_1022",
   "draft": true
  }
 },
 "route": [
  "K01"
 ],
 "maps": {
  "K01": {
   "add": [
    "國語-1022",
    "數學-1030",
    "自然-1021",
    "社會-1022"
   ]
  }
 },
 "inherit": {
  "K02": "K01",
  "K03": "K01",
  "K04": "K01",
  "K05": "K01",
  "K06": "K01",
  "KI1": "K01",
  "KI2": "K01",
  "KI3": "K01",
  "KD1": "K01",
  "KD2": "K01"
 }
};
window.TEACH_CARDS_C03_DRAFT = {
 "TC_CH_1022": {
  "node": "國語-1022",
  "title": "第 5 課〈月光下〉",
  "example": "月光照在海面上，海面像撒了一把銀粉。",
  "point": "讀寫景的句子時，可以找出作者看見了什麼、怎麼形容。",
  "status": "draft"
 },
 "TC_MA_1030": {
  "node": "數學-1030",
  "title": "第3單元 角度（3-1 認識量角器／3-2 測量與畫角／3-3 旋轉角）",
  "example": "把量角器的中心對準角的頂點，一邊對準 0 度，再看另一邊指到幾度。",
  "point": "從對齊的 0 度開始讀。角的大小和兩邊畫多長無關。",
  "status": "draft"
 },
 "TC_SC_1021": {
  "node": "自然-1021",
  "title": "2-1 認識水域環境",
  "example": "河口是河水和海水相遇的地方。",
  "point": "可以觀察水的流動和鹹淡，說出不同水域的特色。",
  "status": "draft"
 },
 "TC_SO_1022": {
  "node": "社會-1022",
  "title": "2-2 千變萬化的氣候",
  "example": "今天下雨，是今天的天氣。把很多年的下雨情形整理起來，可以看出氣候的特色。",
  "point": "天氣是短時間的狀況，氣候要看一段長時間的變化。",
  "status": "draft"
 }
};
window.QUESTIONS_C03_DRAFT = [
 {
  "id": "CH4-1022-001",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第五課 月光下",
  "node": 1022,
  "source_ref": "翰林 四上 國語 第五課〈月光下〉生字「皎」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-1",
   "國語 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-sound",
  "variant_group": "CH4-sound-L05",
  "level": 1,
  "type": "choice",
  "scene": "中秋節晚上，月色皎潔，把院子照得亮亮的。",
  "stem": "「皎潔」的「皎」，注音是哪一個？",
  "options": [
   "ㄒㄧㄠˋ",
   "ㄐㄧㄠ",
   "ㄐㄧㄠˋ",
   "ㄐㄧㄠˇ"
  ],
  "answer": 3,
  "option_tags": [
   "phonetic-xiao",
   "tone-1",
   "tone-4-jiao",
   "ok"
  ],
  "option_why": [
   "ㄒㄧㄠˋ是「學校」的「校」。",
   "「皎」是第三聲，不是第一聲。",
   "ㄐㄧㄠˋ是「比較」的「較」。",
   ""
  ],
  "hints": [
   "第1層：「皎」的右邊是「交」。",
   "第2層：「皎」和「餃子」的「餃」同音。",
   "第3層：念念看「餃子」，「餃」的聲調是往下再往上嗎？"
  ],
  "explanation": "「皎」念ㄐㄧㄠˇ，和「餃」同音；「皎潔」是明亮潔白的意思。",
  "read_aloud": "none",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1022-002",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第五課 月光下",
  "node": 1022,
  "source_ref": "翰林 四上 國語 第五課〈月光下〉生字「凝」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-1",
   "國語 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-sound",
  "variant_group": "CH4-sound-L05",
  "level": 2,
  "type": "choice",
  "scene": "冬天的早上，窗戶上的水氣凝結成小水珠。",
  "stem": "「凝結」的「凝」，注音是哪一個？",
  "options": [
   "ㄧˊ",
   "ㄌㄧㄥˊ",
   "ㄋㄧㄥˇ",
   "ㄋㄧㄥˊ"
  ],
  "answer": 3,
  "option_tags": [
   "phonetic-component",
   "initial-l",
   "tone-3",
   "ok"
  ],
  "option_why": [
   "ㄧˊ是右邊「疑」的音，「凝」不這樣念。",
   "聲母是ㄋ，不是ㄌ。",
   "「凝」是第二聲，不是第三聲。",
   ""
  ],
  "hints": [
   "第1層：「凝」不念右邊「疑」的音。",
   "第2層：「凝」和「寧靜」的「寧」念法很像。",
   "第3層：念念看「寧」，再比一比選項的聲母和聲調。"
  ],
  "explanation": "「凝」念ㄋㄧㄥˊ，不念右邊「疑」（ㄧˊ）的音。",
  "read_aloud": "none",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1022-003",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第五課 月光下",
  "node": 1022,
  "source_ref": "翰林 四上 國語 第五課〈月光下〉生字「妝」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-1",
   "國語 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-sound",
  "variant_group": "CH4-sound-L05",
  "level": 1,
  "type": "choice",
  "scene": "表演開始前，姊姊在後臺化妝。",
  "stem": "「化妝」的「妝」，注音是哪一個？",
  "options": [
   "ㄓㄨㄤˋ",
   "ㄔㄨㄤˊ",
   "ㄗㄤ",
   "ㄓㄨㄤ"
  ],
  "answer": 3,
  "option_tags": [
   "tone-4",
   "phonetic-chuang",
   "initial-z",
   "ok"
  ],
  "option_why": [
   "ㄓㄨㄤˋ是「強壯」的「壯」。",
   "ㄔㄨㄤˊ是「床」的音。",
   "聲母是ㄓ，而且要有ㄨ。",
   ""
  ],
  "hints": [
   "第1層：「妝」和「服裝」的「裝」同音。",
   "第2層：念念看「服裝」。",
   "第3層：小心！「強壯」的「壯」聲調不一樣。"
  ],
  "explanation": "「妝」念ㄓㄨㄤ，和「裝」同音；女字旁表示和打扮有關。",
  "read_aloud": "none",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1022-004",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第五課 月光下",
  "node": 1022,
  "source_ref": "翰林 四上 國語 第五課〈月光下〉生字「曾」（多音字）（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-4",
   "國語 4-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-polysemy",
  "variant_group": "CH4-sound-L05",
  "level": 4,
  "type": "choice",
  "scene": "阿哲說：「『曾』這個字有兩個念法，意思也不一樣喔！」",
  "stem": "哪一句的「曾」念ㄗㄥ？",
  "options": [
   "我曾經到基隆看過海。",
   "我們曾在海邊看月亮。",
   "他從來不曾說謊。",
   "曾祖父今年九十歲了。"
  ],
  "answer": 3,
  "option_tags": [
   "already-ceng",
   "already-ceng",
   "already-ceng",
   "ok"
  ],
  "option_why": [
   "「曾經」是已經的意思，念ㄘㄥˊ。",
   "這裡的「曾」是已經，念ㄘㄥˊ。",
   "「不曾」是沒有過，念ㄘㄥˊ。",
   ""
  ],
  "hints": [
   "第1層：「曾」表示「已經、有過」時，念ㄘㄥˊ。",
   "第2層：「曾」表示隔兩代的親人時，念ㄗㄥ。",
   "第3層：哪一句說的是家人？"
  ],
  "explanation": "「曾」表示已經、有過時念ㄘㄥˊ，例如「曾經」「不曾」；表示隔兩代的親人時念ㄗㄥ，例如「曾祖父」「曾孫」。",
  "read_aloud": "none",
  "uses_math": [],
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1022-005",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第五課 月光下",
  "node": 1022,
  "source_ref": "翰林 四上 國語 第五課〈月光下〉生字「妝」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-4",
   "國語 Ab-Ⅱ-3"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-shape",
  "variant_group": "CH4-shape-L05",
  "level": 1,
  "type": "choice",
  "scene": "校慶表演前，姊姊坐在鏡子前打扮。",
  "stem": "「姊姊表演前要化（　）。」括號裡要填哪個字？",
  "options": [
   "妝",
   "狀",
   "莊",
   "壯"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "shape-similar",
   "shape-similar",
   "shape-similar"
  ],
  "option_why": [
   "",
   "「狀」是形狀、狀況，和打扮無關。",
   "「莊」是村莊、莊重，和打扮無關。",
   "「壯」是強壯，和打扮無關。"
  ],
  "hints": [
   "第1層：姊姊坐在鏡子前，想讓自己的臉更好看。",
   "第2層：四個字念起來很像，要看哪一個的意思對。",
   "第3層：「形＿」「村＿」「強＿」各填哪個字？先刪掉它們。"
  ],
  "explanation": "「化妝」的「妝」有「女」，表示打扮。「狀」「壯」的左邊和「妝」一樣，右邊不同；「莊」的上面是草字頭。它們的意思都和打扮無關。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1022-006",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第五課 月光下",
  "node": 1022,
  "source_ref": "翰林 四上 國語 第五課〈月光下〉生字「瑤」、語詞「瑤臺」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-4",
   "國語 Ab-Ⅱ-3"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-shape",
  "variant_group": "CH4-shape-L05",
  "level": 2,
  "type": "choice",
  "scene": "故事裡說，天上有一座用美玉裝飾的高臺。",
  "stem": "「（　）臺」是用美玉裝飾的高臺，括號裡要填哪個字？",
  "options": [
   "搖",
   "瑤",
   "遙",
   "謠"
  ],
  "answer": 1,
  "option_tags": [
   "shape-hand",
   "ok",
   "shape-walk",
   "shape-speech"
  ],
  "option_why": [
   "「搖」是手部，是搖動的意思。",
   "",
   "「遙」是走路的辵部，是很遠的意思。",
   "「謠」是言部，是歌謠的意思。"
  ],
  "hints": [
   "第1層：題目說和美玉有關。",
   "第2層：玉字當偏旁時寫成「王」的樣子。",
   "第3層：想一想「珍珠」這兩個字，左邊是什麼？"
  ],
  "explanation": "「瑤」左邊是玉字旁，意思是美玉，所以「瑤臺」是用美玉裝飾的高臺。搖（手）、遙（辵）、謠（言）的偏旁不同，意思也不同。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1022-007",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第五課 月光下",
  "node": 1022,
  "source_ref": "翰林 四上 國語 第五課〈月光下〉生字「循」「尋」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-4",
   "國語 Ab-Ⅱ-3"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-shape",
  "variant_group": "CH4-shape-L05",
  "level": 2,
  "type": "choice",
  "scene": "自然課做實驗，老師把步驟寫在黑板上。",
  "stem": "「大家依（　）步驟，一步一步做實驗。」括號要填哪個字？",
  "options": [
   "尋",
   "循",
   "巡",
   "旬"
  ],
  "answer": 1,
  "option_tags": [
   "homophone-xun",
   "ok",
   "homophone-xun",
   "homophone-xun"
  ],
  "option_why": [
   "「尋」是找，「尋找」才用這個字。",
   "",
   "「巡」是到處察看，像「巡邏」。",
   "「旬」是十天，像「上旬」。"
  ],
  "hints": [
   "第1層：這裡的意思是「照著、按照」。",
   "第2層：「依○」就是依照。",
   "第3層：「＿找」「＿邏」「上＿」各填哪個字？先刪掉它們。"
  ],
  "explanation": "「依循」是照著做的意思，用彳部的「循」。四個字都念ㄒㄩㄣˊ，要看意思選字：尋找、巡邏、上旬。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1022-008",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第五課 月光下",
  "node": 1022,
  "source_ref": "翰林 四上 國語 第五課〈月光下〉生字「皎」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-4",
   "國語 Ab-Ⅱ-3"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-shape",
  "variant_group": "CH4-shape-L05",
  "level": 3,
  "type": "choice",
  "scene": "阿咕寫日記：「今晚月色（　）潔，好像一面大鏡子。」",
  "stem": "括號裡要填哪個字？",
  "options": [
   "較",
   "校",
   "皎",
   "絞"
  ],
  "answer": 2,
  "option_tags": [
   "shape-car",
   "shape-wood",
   "ok",
   "shape-silk"
  ],
  "option_why": [
   "「較」是比較，車字旁。",
   "「校」是學校，木字旁。",
   "",
   "「絞」是扭緊，糸字旁。"
  ],
  "hints": [
   "第1層：這個字要表示「明亮、潔白」。",
   "第2層：四個字的右邊都是「交」，要看左邊。",
   "第3層：哪一個字的左邊，和明亮、潔白有關？"
  ],
  "explanation": "「皎潔」形容月光明亮潔白，所以用白字旁的「皎」。較、校、絞右邊都是「交」，要看左邊的部首分辨。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1022-009",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第五課 月光下",
  "node": 1022,
  "source_ref": "翰林 四上 國語 第五課〈月光下〉生字「掛」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-3",
   "國語 4-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-radical",
  "variant_group": "CH4-radical-L05",
  "level": 1,
  "type": "choice",
  "scene": "牆上掛著一幅月亮的畫。",
  "stem": "「掛」的部首是哪一個？",
  "options": [
   "手部",
   "卜部",
   "土部",
   "口部"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "right-part",
   "inner-part",
   "unrelated"
  ],
  "option_why": [
   "",
   "「卜」只是右邊的一部分，不是部首。",
   "「土」在右邊的「卦」裡，不是部首。",
   "「掛」裡面沒有「口」。"
  ],
  "hints": [
   "第1層：掛東西要用什麼做？",
   "第2層：部首常常在字的左邊。",
   "第3層：「打」「拍」「拿」都和「掛」同一個部首。"
  ],
  "explanation": "「掛」的部首是手部（扌），因為掛東西要用手。右邊的「卦」是表音的部分。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1022-010",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第五課 月光下",
  "node": 1022,
  "source_ref": "翰林 四上 國語 第五課〈月光下〉生字「凝」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-3",
   "國語 4-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-radical",
  "variant_group": "CH4-radical-L05",
  "level": 2,
  "type": "choice",
  "scene": "水放進冷凍庫，慢慢凝固成冰塊。",
  "stem": "「凝」的部首是哪一個？",
  "options": [
   "冫部",
   "疋部",
   "匕部",
   "矢部"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "in-phonetic",
   "in-phonetic",
   "in-phonetic"
  ],
  "option_why": [
   "",
   "「疋」在右邊「疑」的裡面，不是部首。",
   "「匕」在右邊「疑」的裡面，不是部首。",
   "「矢」在右邊「疑」的裡面，不是部首。"
  ],
  "hints": [
   "第1層：「凝」的意思和變冷、結冰有關。",
   "第2層：部首常常在字的左邊。",
   "第3層：「冰」「冷」「凍」都和「凝」同一個部首。"
  ],
  "explanation": "「凝」的部首是冫部，冫和冰、冷有關；「凝」是液體變成固體，或氣體變成液體，例如「凝固」「凝結」。右邊的「疑」是表音的部分。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1022-011",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第五課 月光下",
  "node": 1022,
  "source_ref": "翰林 四上 國語 第五課〈月光下〉生字「徘」「徊」「循」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-3",
   "國語 4-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-radical",
  "variant_group": "CH4-radical-L05",
  "level": 3,
  "type": "multi",
  "scene": "阿咕發現好幾個字左邊都有「雙人旁」。",
  "stem": "下面哪些字的部首是「彳」？（可以選不只一個）",
  "options": [
   "排",
   "徘",
   "循",
   "行"
  ],
  "answer": [
   1,
   2
  ],
  "option_tags": [
   "hand-radical",
   "ok",
   "ok",
   "self-radical"
  ],
  "option_why": [
   "「排」左邊是提手旁，部首是手。",
   "",
   "",
   "「行」本身就是部首，屬於行部。"
  ],
  "hints": [
   "第1層：彳叫做「雙人旁」。",
   "第2層：一個字一個字看左邊：是「彳」還是「扌」？",
   "第3層：小心！有一個字看起來有「彳」，其實它自己就是部首。"
  ],
  "explanation": "「徘」「循」的部首都是彳（雙人旁）；「排」是手部，「行」自己就是行部。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1022-012",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第五課 月光下",
  "node": 1022,
  "source_ref": "翰林 四上 國語 第五課〈月光下〉語詞「凝視」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-5",
   "國語 Ab-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-meaning",
  "variant_group": "CH4-meaning-L05",
  "level": 1,
  "type": "choice",
  "scene": "小貓凝視著窗外的鳥，一動也不動。",
  "stem": "「凝視」是什麼意思？",
  "options": [
   "很快的瞄一眼",
   "目不轉睛的看著",
   "閉上眼睛想事情",
   "回頭看後面"
  ],
  "answer": 1,
  "option_tags": [
   "opposite",
   "ok",
   "unrelated",
   "unrelated"
  ],
  "option_why": [
   "瞄一眼很快，凝視是看很久。",
   "",
   "凝視要張開眼睛看。",
   "凝視是盯著看，不是回頭。"
  ],
  "hints": [
   "第1層：小貓一動也不動。",
   "第2層：「凝」有集中、不動的意思。",
   "第3層：「視」是看。"
  ],
  "explanation": "「凝視」是目不轉睛的看著，眼光集中在一個地方很久。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1022-013",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第五課 月光下",
  "node": 1022,
  "source_ref": "翰林 四上 國語 第五課〈月光下〉語詞「徘徊」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-5",
   "國語 Ab-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-meaning",
  "variant_group": "CH4-meaning-L05",
  "level": 2,
  "type": "choice",
  "scene": "小狗在門口徘徊，一直等主人回家。",
  "stem": "「徘徊」是什麼意思？",
  "options": [
   "快速跑走",
   "安靜坐著",
   "來回走動",
   "大聲叫人"
  ],
  "answer": 2,
  "option_tags": [
   "opposite",
   "no-move",
   "ok",
   "unrelated"
  ],
  "option_why": [
   "徘徊是走來走去不離開，不是跑走。",
   "徘徊要走動，不是坐著。",
   "",
   "徘徊說的是走動，不是叫聲。"
  ],
  "hints": [
   "第1層：兩個字都是雙人旁，和走路有關。",
   "第2層：小狗一直在等主人，沒有離開。",
   "第3層：沒有離開，又和走路有關，牠在做什麼？"
  ],
  "explanation": "「徘徊」是在一個地方來回走動、不離開，也可以形容心裡猶豫不決。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1022-014",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第五課 月光下",
  "node": 1022,
  "source_ref": "翰林 四上 國語 第五課〈月光下〉語詞「瑤臺」、生字「案」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-5",
   "國語 Ab-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-meaning",
  "variant_group": "CH4-meaning-L05",
  "level": 3,
  "type": "choice",
  "scene": "阿咕讀到「瑤臺」兩個字，跑去查字典。",
  "stem": "「瑤臺」最可能是指什麼？",
  "options": [
   "放書的桌子",
   "華美的玉石高臺",
   "看星星的望遠鏡",
   "月亮上的小白兔"
  ],
  "answer": 1,
  "option_tags": [
   "confuse-an",
   "ok",
   "unrelated",
   "unrelated"
  ],
  "option_why": [
   "放書的桌子叫「書案」。",
   "",
   "「瑤」是美玉，不是望遠鏡。",
   "「臺」是高臺，不是動物。"
  ],
  "hints": [
   "第1層：「瑤」的部首是什麼？",
   "第2層：玉字旁的字常和美玉有關。",
   "第3層：「臺」像「舞臺」「講臺」的臺，是平平的還是高高的？"
  ],
  "explanation": "「瑤」是美玉，「臺」是高臺，「瑤臺」就是用玉石裝飾的華美高臺。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1022-015",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第五課 月光下",
  "node": 1022,
  "source_ref": "翰林 四上 國語 第五課〈月光下〉語詞「思考」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-6",
   "國語 4-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-use",
  "variant_group": "CH4-use-L05",
  "level": 2,
  "type": "choice",
  "scene": "考卷上有一題很難的題目。",
  "stem": "「遇到難題，要先仔細（　），不要急著亂猜。」要填哪個詞？",
  "options": [
   "思考",
   "凝視",
   "徘徊",
   "尋找"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "near-meaning",
   "unrelated",
   "near-meaning"
  ],
  "option_why": [
   "",
   "凝視是盯著看，解題要動腦想。",
   "徘徊是走來走去，不適合。",
   "尋找是找東西，這裡要動腦想。"
  ],
  "hints": [
   "第1層：解難題要用頭腦。",
   "第2層：把四個語詞放進句子裡讀一讀。",
   "第3層：凝視、徘徊、尋找都要用眼睛或腳，哪一個要用頭腦？"
  ],
  "explanation": "「思考」是用頭腦想、考慮。遇到難題要先仔細思考。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1022-016",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第五課 月光下",
  "node": 1022,
  "source_ref": "翰林 四上 國語 第五課〈月光下〉語詞「皎潔」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-6",
   "國語 4-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-use",
  "variant_group": "CH4-use-L05",
  "level": 3,
  "type": "multi",
  "scene": "阿咕要寫一句話形容中秋節的月亮。",
  "stem": "下面哪些詞語可以用來形容月亮的樣子？（可以選不只一個）",
  "options": [
   "徘徊",
   "皎潔",
   "思考",
   "明亮"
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
   "徘徊是人或動物走來走去。",
   "",
   "思考是用頭腦想，月亮不會。",
   ""
  ],
  "hints": [
   "第1層：要找描寫樣子的詞。",
   "第2層：把詞語放進「＿的月亮」念念看。",
   "第3層：哪些詞語是在說動作，不是樣子？"
  ],
  "explanation": "「皎潔」「明亮」可以形容月亮又白又亮；「徘徊」「思考」是動作，不是形容月亮樣子的詞。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1022-017",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第五課 月光下",
  "node": 1022,
  "source_ref": "翰林 四上 國語 第五課〈月光下〉語詞「徘徊」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-6",
   "國語 4-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-use",
  "variant_group": "CH4-use-L05",
  "level": 4,
  "type": "choice",
  "scene": "阿哲用「徘徊」造了四個句子，只有一句用對了。",
  "stem": "哪一句的「徘徊」用得正確？",
  "options": [
   "他徘徊的把一大碗飯吃光。",
   "小貓在門外徘徊，好像想進來。",
   "我把書徘徊在書架上。",
   "火車徘徊的開進車站。"
  ],
  "answer": 1,
  "option_tags": [
   "wrong-usage",
   "ok",
   "wrong-usage",
   "wrong-usage"
  ],
  "option_why": [
   "吃飯不是來回走動，不能用徘徊。",
   "",
   "放書是動作「放」，不能用徘徊。",
   "火車進站不是來回走動，不適合。"
  ],
  "hints": [
   "第1層：「徘徊」是在一個地方來回走動。",
   "第2層：誰會在一個地方走來走去？",
   "第3層：把每一句的「徘徊」換成「走來走去」念念看。"
  ],
  "explanation": "「徘徊」是在一個地方來回走動、不離開。小貓想進門，在門外走來走去，用「徘徊」最恰當。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1022-018",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第五課 月光下",
  "node": 1022,
  "source_ref": "翰林 四上 國語 第五課〈月光下〉語詞「科學家」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-7",
   "國語 4-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-build",
  "variant_group": "CH4-build-L05",
  "level": 3,
  "type": "choice",
  "scene": "阿咕說：「研究科學很有成就的人叫『科學家』。」",
  "stem": "哪一個詞語裡的「家」，和「科學家」的「家」意思一樣？",
  "options": [
   "回家",
   "家人",
   "畫家",
   "家門"
  ],
  "answer": 2,
  "option_tags": [
   "home-sense",
   "family-sense",
   "ok",
   "home-sense"
  ],
  "option_why": [
   "「回家」的家是住的地方。",
   "「家人」的家是一家人。",
   "",
   "「家門」的家是住的房子。"
  ],
  "hints": [
   "第1層：「科學家」是指一種人。",
   "第2層：這種人專門做某一件事。",
   "第3層：哪個詞也是指專門做某件事的人？"
  ],
  "explanation": "「科學家」「畫家」的「家」，都是指專門做某種事情、很有成就的人；回家、家人、家門的「家」是指家庭或住的地方。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1022-019",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第五課 月光下",
  "node": 1022,
  "source_ref": "翰林 四上 國語 第五課〈月光下〉生字「輪」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-9"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-measure-word",
  "variant_group": "CH4-build-L05",
  "level": 1,
  "type": "choice",
  "scene": "中秋節晚上，大家抬頭看天空。",
  "stem": "「天上掛著一（　）明月。」括號裡填哪個字最恰當？",
  "options": [
   "條",
   "張",
   "輪",
   "隻"
  ],
  "answer": 2,
  "option_tags": [
   "measure-long",
   "measure-flat",
   "ok",
   "measure-animal"
  ],
  "option_why": [
   "「條」用在長長的東西，像一條河。",
   "「張」用在平平的東西，像一張紙。",
   "",
   "「隻」用在動物，像一隻貓。"
  ],
  "hints": [
   "第1層：滿月的形狀像什麼？",
   "第2層：圓圓的，像腳踏車的哪個部分？",
   "第3層：條、張、隻各用在什麼東西上？刪掉不合的。"
  ],
  "explanation": "圓圓的月亮像車輪，可以說「一輪明月」。條、張、隻各用在長的東西、平的東西和動物。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1022-020",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第五課 月光下",
  "node": 1022,
  "source_ref": "翰林 四上 國語 第五課〈月光下〉生字「凝」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-1",
   "國語 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-stroke-count",
  "variant_group": "CH4-radical-L05",
  "level": 3,
  "type": "number",
  "scene": "阿咕練習寫生字「凝」，一筆一筆數。",
  "stem": "「凝」這個字一共有幾畫？",
  "options": [],
  "answer": 16,
  "option_tags": null,
  "option_why": null,
  "unit_label": "畫",
  "wrong_why": {
   "14": "14 畫是右邊「疑」的筆畫，還要加左邊冫的 2 畫。",
   "15": "再數一次，冫是 2 畫，疑是 14 畫。"
  },
  "hints": [
   "第1層：把「凝」分成左邊和右邊。",
   "第2層：左邊「冫」是 2 畫。",
   "第3層：右邊「疑」是 14 畫，合起來是幾畫？"
  ],
  "explanation": "「凝」＝左邊「冫」2 畫＋右邊「疑」14 畫，一共 16 畫。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1022-021",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第五課 月光下",
  "node": 1022,
  "source_ref": "翰林 四上 國語 第五課〈月光下〉語詞「凝視」「皎潔」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 5-Ⅱ-4",
   "國語 Ac-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-sentence",
  "variant_group": "CH4-use-L05",
  "level": 3,
  "type": "order",
  "scene": "阿咕把一句話剪成四段，要排回去。",
  "stem": "把句子排成通順的一句話。",
  "options": [
   "皎潔的月亮。",
   "中秋節晚上，",
   "全家人坐在院子裡，",
   "一起凝視著"
  ],
  "answer": [
   1,
   2,
   3,
   0
  ],
  "option_tags": null,
  "option_why": null,
  "hints": [
   "第1層：先說什麼時候。",
   "第2層：再說誰在哪裡。",
   "第3層：最後說做什麼、看什麼，句號放最後。"
  ],
  "explanation": "通順的句子是：「中秋節晚上，全家人坐在院子裡，一起凝視著皎潔的月亮。」順序是時間→人和地點→動作→看的東西。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1022-022",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第五課 月光下",
  "node": 1022,
  "source_ref": "翰林 四上 國語 第五課〈月光下〉生字「皎」「徘」「徊」「循」「尋」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-4",
   "國語 Ab-Ⅱ-3"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-shape",
  "variant_group": "CH4-shape-L05",
  "level": 4,
  "type": "multi",
  "scene": "阿咕檢查同學的作文，要找出沒有錯字的句子。",
  "stem": "下面哪些句子沒有錯字？（可以選不只一個）",
  "options": [
   "大家依尋步驟做實驗。",
   "月光皎潔，照亮了小路。",
   "弟弟到處循找他的球。",
   "他在路口徘徊了好久。"
  ],
  "answer": [
   1,
   3
  ],
  "option_tags": [
   "xun-swap",
   "ok",
   "xun-swap",
   "ok"
  ],
  "option_why": [
   "「依循」的循要用彳部，不是尋。",
   "",
   "「尋找」的尋是找，不是循。",
   ""
  ],
  "hints": [
   "第1層：一句一句看，特別注意念ㄒㄩㄣˊ的字。",
   "第2層：「循」是照著做，「尋」是找。",
   "第3層：依照要用循，找要用尋。"
  ],
  "explanation": "「月光皎潔」和「徘徊了好久」這兩句沒有錯字。「依尋步驟」要改成「依循」，「到處循找」要改成「尋找」：照著做用「循」，找東西用「尋」。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-03-101",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "3 角度",
  "node": 1030,
  "source_ref": "翰林 四上 數學 第3單元〈角度〉3-1 認識量角器（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-10",
  "concept": "MA4-angle-protractor-part",
  "variant_group": "MA4-03-read-zero",
  "level": 1,
  "type": "choice",
  "scene": "阿咕拿出量角器：「量角之前，要先把量角器放對位置。」",
  "stem": "量角時，量角器的哪一個地方要對準角的頂點？",
  "options": [
   "量角器左下角的邊",
   "量角器最外圈的刻度",
   "量角器的中心點",
   "刻著 90 的地方"
  ],
  "answer": 2,
  "option_tags": [
   "edge-corner",
   "outer-scale",
   "ok",
   "mark-90"
  ],
  "option_why": [
   "量角器的邊角不是中心，量出來會不準。",
   "刻度是用來讀度數的，不是對準頂點。",
   "",
   "90 的刻度在上面，頂點要對中心點。"
  ],
  "hints": [
   "第1層：拿出量角器看一看，它有哪些記號？",
   "第2層：角的兩條邊，是從哪裡張開的？",
   "第3層：量角器上的刻度，都是繞著哪裡排的？"
  ],
  "explanation": "量角時，量角器的中心點對準角的頂點，0 度線對準角的一邊，再看另一邊經過哪個刻度。",
  "fictional_numbers": false,
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-03-102",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "3 角度",
  "node": 1030,
  "source_ref": "翰林 四上 數學 第3單元〈角度〉3-1 認識量角器（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-10",
  "concept": "MA4-angle-protractor-read",
  "variant_group": "MA4-03-read-zero",
  "level": 1,
  "type": "choice",
  "scene": "量角器的中心點對準頂點，角的一邊對準內圈的 0。",
  "stem": "角的另一邊經過內圈 40、外圈 140，這個角是幾度？",
  "options": [
   "180 度",
   "140 度",
   "50 度",
   "40 度"
  ],
  "answer": 3,
  "option_tags": [
   "straight-confuse",
   "wrong-scale",
   "complement-confuse",
   "ok"
  ],
  "option_why": [
   "180 度是平角，這個角小很多。",
   "一邊對內圈 0，要讀內圈，不是外圈。",
   "50 度是 90 減 40，題目沒有這樣問。",
   ""
  ],
  "hints": [
   "第1層：先看角的一邊對準的是哪一圈的 0。",
   "第2層：從哪一圈的 0 開始，就讀哪一圈。",
   "第3層：這個角比直角大還是小？用它檢查一下。"
  ],
  "explanation": "一邊對準內圈的 0，就讀內圈的刻度，另一邊經過內圈 40，所以這個角是 40 度。",
  "fictional_numbers": false,
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-03-103",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "3 角度",
  "node": 1030,
  "source_ref": "翰林 四上 數學 第3單元〈角度〉3-1 認識量角器（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-10",
  "concept": "MA4-angle-protractor-read",
  "variant_group": "MA4-03-read-zero",
  "level": 2,
  "type": "choice",
  "scene": "量角器的中心點對準頂點，角的一邊對準外圈的 0。",
  "stem": "角的另一邊經過外圈 115、內圈 65，這個角是幾度？",
  "options": [
   "65 度",
   "180 度",
   "115 度",
   "25 度"
  ],
  "answer": 2,
  "option_tags": [
   "wrong-scale",
   "straight-confuse",
   "ok",
   "minus-90"
  ],
  "option_why": [
   "一邊對外圈 0，要讀外圈，不是內圈。",
   "180 度是平角，題目的角沒有那麼大。",
   "",
   "115 減 90 是 25，題目沒有要減。"
  ],
  "hints": [
   "第1層：角的一邊對準哪一圈的 0？",
   "第2層：從哪一圈的 0 開始，就讀哪一圈。",
   "第3層：這個角比直角大還是小？"
  ],
  "explanation": "一邊對準外圈的 0，就讀外圈，另一邊經過外圈 115，所以是 115 度；它比直角大，答案合理。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-03-104",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "3 角度",
  "node": 1030,
  "source_ref": "翰林 四上 數學 第3單元〈角度〉3-1 認識量角器（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-10",
  "concept": "MA4-angle-protractor-read",
  "variant_group": "MA4-03-read-nonzero",
  "level": 2,
  "type": "number",
  "scene": "阿咕量角時，角的一邊對準內圈 30，另一邊對準內圈 100。",
  "stem": "這個角是幾度？",
  "options": [],
  "answer": 70,
  "option_tags": null,
  "option_why": null,
  "unit_label": "度",
  "wrong_why": {
   "100": "一邊不是從 0 開始，要用 100 減 30。",
   "130": "要算兩邊相差幾度，是減法不是加法。"
  },
  "hints": [
   "第1層：角的一邊沒有對準 0。",
   "第2層：要算從 30 到 100 差了多少度。",
   "第3層：100 減 30 等於多少？"
  ],
  "explanation": "兩邊都讀內圈：100－30＝70，這個角是 70 度。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-03-105",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "3 角度",
  "node": 1030,
  "source_ref": "翰林 四上 數學 第3單元〈角度〉3-1 認識量角器（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-10",
  "concept": "MA4-angle-protractor-read",
  "variant_group": "MA4-03-read-nonzero",
  "level": 3,
  "type": "choice",
  "scene": "阿哲量一個比直角小的角，說：「這個角是 130 度！」原來他讀錯了圈。",
  "stem": "這個角的一邊在 0 度線上，另一邊經過 130 和 50 的刻度。正確是幾度？",
  "options": [
   "130 度",
   "180 度",
   "40 度",
   "50 度"
  ],
  "answer": 3,
  "option_tags": [
   "wrong-scale",
   "straight-confuse",
   "minus-90",
   "ok"
  ],
  "option_why": [
   "130 度比直角大，和「比直角小」不合。",
   "180 度是平角，不是這個角。",
   "40 度是 130 減 90，不是讀刻度。",
   ""
  ],
  "hints": [
   "第1層：比直角小的角，度數要小於 90。",
   "第2層：同一條線上的兩個刻度，內外圈加起來是 180。",
   "第3層：130 和 50 哪一個小於 90？"
  ],
  "explanation": "角比直角小，度數一定小於 90 度，所以應該讀 50 度。量角後先想一想角比直角大還是小，就能檢查有沒有讀錯圈。",
  "fictional_numbers": false,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-03-201",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "3 角度",
  "node": 1030,
  "source_ref": "翰林 四上 數學 第3單元〈角度〉3-2 測量與畫角（同主題原創題，非課本題）",
  "curriculum_code": [
   "數學:N-4-10",
   "數學:S-4-2"
  ],
  "concept": "MA4-angle-type",
  "variant_group": "MA4-03-type-degree",
  "level": 1,
  "type": "number",
  "scene": "角的兩邊張開，變成一條直線，阿咕說：「這叫平角！」",
  "stem": "一個平角是幾度？",
  "options": [],
  "answer": 180,
  "option_tags": null,
  "option_why": null,
  "unit_label": "度",
  "wrong_why": {
   "90": "90 度是直角，平角是 2 個直角。",
   "360": "360 度是周角，轉一整圈才是。"
  },
  "hints": [
   "第1層：平角的兩邊排成一直線。",
   "第2層：一個直角是 90 度。",
   "第3層：平角等於幾個直角？"
  ],
  "explanation": "平角的兩邊成一直線，等於 2 個直角，90＋90＝180，所以平角是 180 度。",
  "fictional_numbers": false,
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-03-202",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "3 角度",
  "node": 1030,
  "source_ref": "翰林 四上 數學 第3單元〈角度〉3-2 測量與畫角（同主題原創題，非課本題）",
  "curriculum_code": [
   "數學:N-4-10",
   "數學:S-4-2"
  ],
  "concept": "MA4-angle-type",
  "variant_group": "MA4-03-type-degree",
  "level": 1,
  "type": "choice",
  "scene": "阿咕量出屋頂尖尖的角是 35 度。",
  "stem": "35 度的角是哪一種角？",
  "options": [
   "鈍角",
   "直角",
   "銳角",
   "平角"
  ],
  "answer": 2,
  "option_tags": [
   "obtuse-confuse",
   "right-confuse",
   "ok",
   "straight-confuse"
  ],
  "option_why": [
   "鈍角比直角大，35 度比直角小。",
   "直角剛好是 90 度，35 度比較小。",
   "",
   "平角是 180 度，35 度小很多。"
  ],
  "hints": [
   "第1層：先和直角 90 度比一比。",
   "第2層：比直角小的角叫什麼角？",
   "第3層：35 比 90 小。"
  ],
  "explanation": "比直角（90 度）小的角是銳角，35 度小於 90 度，所以是銳角。",
  "fictional_numbers": false,
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-03-203",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "3 角度",
  "node": 1030,
  "source_ref": "翰林 四上 數學 第3單元〈角度〉3-2 測量與畫角（同主題原創題，非課本題）",
  "curriculum_code": [
   "數學:N-4-10",
   "數學:S-4-2"
  ],
  "concept": "MA4-angle-type",
  "variant_group": "MA4-03-type-multi",
  "level": 2,
  "type": "multi",
  "scene": "阿咕在紙上畫了四個角，要找出鈍角。",
  "stem": "下面哪些角是鈍角？（可以選不只一個）",
  "options": [
   "80 度",
   "95 度",
   "180 度",
   "150 度"
  ],
  "answer": [
   1,
   3
  ],
  "option_tags": [
   "acute-confuse",
   "ok",
   "straight-confuse",
   "ok"
  ],
  "option_why": [
   "80 度比直角小，是銳角。",
   "",
   "180 度是平角，不算鈍角。",
   ""
  ],
  "hints": [
   "第1層：鈍角比直角大。",
   "第2層：鈍角也比平角小。",
   "第3層：找出大於 90、小於 180 的角。"
  ],
  "explanation": "鈍角比直角大、比平角小，也就是大於 90 度、小於 180 度，所以 95 度和 150 度是鈍角。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-03-204",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "3 角度",
  "node": 1030,
  "source_ref": "翰林 四上 數學 第3單元〈角度〉3-2 測量與畫角（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-10",
  "concept": "MA4-angle-compare",
  "variant_group": "MA4-03-type-multi",
  "level": 2,
  "type": "choice",
  "scene": "甲角的兩邊畫得很長，張開 40 度；乙角的兩邊很短，張開 60 度。",
  "stem": "甲角和乙角，哪一個角比較大？",
  "options": [
   "甲角比較大",
   "乙角比較大",
   "一樣大"
  ],
  "answer": 1,
  "option_tags": [
   "side-length",
   "ok",
   "same-confuse"
  ],
  "option_why": [
   "角的大小看張開多少，不看邊多長。",
   "",
   "40 度和 60 度不一樣，不會一樣大。"
  ],
  "hints": [
   "第1層：角的大小和邊的長短有沒有關係？",
   "第2層：要比兩邊張開的程度。",
   "第3層：40 度和 60 度哪個大？"
  ],
  "explanation": "角的大小只看兩邊張開多少，和邊畫得多長沒有關係。60 度比 40 度大，所以乙角比較大。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-03-205",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "3 角度",
  "node": 1030,
  "source_ref": "翰林 四上 數學 第3單元〈角度〉3-2 測量與畫角（同主題原創題，非課本題）",
  "curriculum_code": [
   "數學:N-4-10",
   "數學:S-4-2"
  ],
  "concept": "MA4-angle-type",
  "variant_group": "MA4-03-type-multi",
  "level": 3,
  "type": "order",
  "scene": "阿咕把幾個角的名稱和度數寫在卡片上。",
  "stem": "把這些角從小排到大。",
  "options": [
   "直角",
   "平角",
   "120 度",
   "45 度"
  ],
  "answer": [
   3,
   0,
   2,
   1
  ],
  "option_tags": null,
  "option_why": null,
  "hints": [
   "第1層：先把名稱換成度數。",
   "第2層：直角是幾度？平角是幾度？",
   "第3層：換好度數以後，從最小的開始排。"
  ],
  "explanation": "直角是 90 度，平角是 180 度。由小到大：45 度、直角（90 度）、120 度、平角（180 度）。",
  "fictional_numbers": false,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-03-206",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "3 角度",
  "node": 1030,
  "source_ref": "翰林 四上 數學 第3單元〈角度〉3-2 測量與畫角（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-10",
  "concept": "MA4-angle-draw",
  "variant_group": "MA4-03-type-multi",
  "level": 2,
  "type": "order",
  "scene": "阿哲要用量角器畫一個 70 度的角。",
  "stem": "把畫角的步驟依先後排好。",
  "options": [
   "在 70 度的刻度旁點一個點",
   "畫一條直線當作一邊，標出頂點",
   "把頂點和剛才的點連起來",
   "量角器中心點對準頂點，0 度線對準這條邊"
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
   "第1層：畫角之前，紙上要先有什麼？",
   "第2層：量角器要對準什麼，才能找到 70 度？",
   "第3層：連線要等兩個點都有了才能畫。"
  ],
  "explanation": "畫角的順序：先畫一邊並標出頂點 → 量角器中心點對頂點、0 度線對這條邊 → 在 70 度刻度點一個點 → 把頂點和點連起來。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-03-208",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "3 角度",
  "node": 1030,
  "source_ref": "翰林 四上 數學 第3單元〈角度〉3-2 測量與畫角（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-10",
  "concept": "MA4-angle-protractor-read",
  "variant_group": "MA4-03-read-nonzero",
  "level": 4,
  "type": "choice",
  "scene": "阿咕量角時忘了把一邊對準 0：一邊對著外圈 20，另一邊對著外圈 145。",
  "stem": "這個角是幾度？",
  "options": [
   "55 度",
   "165 度",
   "145 度",
   "125 度"
  ],
  "answer": 3,
  "option_tags": [
   "wrong-scale",
   "add-confuse",
   "ignore-start",
   "ok"
  ],
  "option_why": [
   "兩邊都讀外圈，不要換到內圈。",
   "要算相差多少，145 減 20，不是相加。",
   "一邊不是從 0 開始，要減掉 20。",
   ""
  ],
  "hints": [
   "第1層：兩邊都讀外圈。",
   "第2層：從 20 到 145 差多少度？",
   "第3層：145 減 20。"
  ],
  "explanation": "兩邊都讀外圈：145－20＝125，這個角是 125 度。它比直角大、比平角小，是鈍角，答案合理。",
  "fictional_numbers": false,
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-03-301",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "3 角度",
  "node": 1030,
  "source_ref": "翰林 四上 數學 第3單元〈角度〉3-3 旋轉角（同主題原創題，非課本題）",
  "curriculum_code": "數學:S-4-2",
  "concept": "MA4-angle-rotate-turn",
  "variant_group": "MA4-03-turn",
  "level": 1,
  "type": "choice",
  "scene": "阿咕站在原地，轉身變成面對後面，剛好轉了半圈。",
  "stem": "轉半圈是轉了幾度？",
  "options": [
   "90 度",
   "180 度",
   "360 度",
   "270 度"
  ],
  "answer": 1,
  "option_tags": [
   "quarter-confuse",
   "ok",
   "full-confuse",
   "three-quarter"
  ],
  "option_why": [
   "90 度是轉四分之一圈。",
   "",
   "360 度是轉一整圈。",
   "270 度是轉四分之三圈。"
  ],
  "hints": [
   "第1層：轉一整圈是 360 度。",
   "第2層：半圈是一整圈的一半。",
   "第3層：360 的一半是多少？"
  ],
  "explanation": "轉一整圈是 360 度（周角），半圈是一半，就是 180 度（平角）。",
  "fictional_numbers": false,
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-03-303",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "3 角度",
  "node": 1030,
  "source_ref": "翰林 四上 數學 第3單元〈角度〉3-3 旋轉角（同主題原創題，非課本題）",
  "curriculum_code": "數學:S-4-2",
  "concept": "MA4-angle-rotate-clock",
  "variant_group": "MA4-03-clock",
  "level": 2,
  "type": "choice",
  "scene": "鐘面上的分針從 12 開始，順時針轉到 3。",
  "stem": "分針轉了幾度？",
  "options": [
   "30 度",
   "90 度",
   "180 度",
   "3 度"
  ],
  "answer": 1,
  "option_tags": [
   "one-step",
   "ok",
   "half-confuse",
   "number-as-degree"
  ],
  "option_why": [
   "30 度只是從 12 轉到 1。",
   "",
   "180 度要轉到 6，是半圈。",
   "鐘面上的數字 3 不是 3 度。"
  ],
  "hints": [
   "第1層：分針從 12 轉到 6 是半圈。",
   "第2層：從 12 轉到 3 是四分之一圈。",
   "第3層：四分之一圈和直角一樣大。"
  ],
  "explanation": "分針從 12 順時針轉到 3，轉了四分之一圈，是一個直角，90 度。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-03-304",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "3 角度",
  "node": 1030,
  "source_ref": "翰林 四上 數學 第3單元〈角度〉3-3 旋轉角（同主題原創題，非課本題）",
  "curriculum_code": "數學:S-4-2",
  "concept": "MA4-angle-rotate-clock",
  "variant_group": "MA4-03-clock",
  "level": 2,
  "type": "choice",
  "scene": "阿咕把鐘面上的指針從 12，逆時針撥到 9。",
  "stem": "指針轉了幾度？",
  "options": [
   "90 度",
   "270 度",
   "180 度",
   "9 度"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "direction-confuse",
   "half-confuse",
   "number-as-degree"
  ],
  "option_why": [
   "",
   "270 度是順時針從 12 轉到 9。",
   "180 度要轉到 6。",
   "鐘面上的數字 9 不是 9 度。"
  ],
  "hints": [
   "第1層：逆時針是和時鐘指針相反的方向。",
   "第2層：從 12 往回走到 9，經過幾個四分之一圈？",
   "第3層：只經過四分之一圈。"
  ],
  "explanation": "逆時針從 12 轉到 9，只轉了四分之一圈，是 90 度；如果是順時針從 12 轉到 9，才是 270 度。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-03-305",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "3 角度",
  "node": 1030,
  "source_ref": "翰林 四上 數學 第3單元〈角度〉3-3 旋轉角（同主題原創題，非課本題）",
  "curriculum_code": "數學:S-4-2",
  "concept": "MA4-angle-rotate-clock",
  "variant_group": "MA4-03-clock",
  "level": 3,
  "type": "number",
  "scene": "指針從 12 開始，順時針轉到 9 停下來。",
  "stem": "指針轉了幾度？",
  "options": [],
  "answer": 270,
  "option_tags": null,
  "option_why": null,
  "unit_label": "度",
  "wrong_why": {
   "9": "鐘面上的數字 9 不是 9 度。",
   "90": "90 度是逆時針轉到 9，題目是順時針。"
  },
  "hints": [
   "第1層：順時針從 12 走：3、6、9。",
   "第2層：每走到下一個 3、6、9 就是 90 度。",
   "第3層：經過了 3 個四分之一圈。"
  ],
  "explanation": "順時針從 12 到 9 經過 3 個四分之一圈：90＋90＋90＝270，轉了 270 度。",
  "fictional_numbers": false,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-03-307",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "3 角度",
  "node": 1030,
  "source_ref": "翰林 四上 數學 第3單元〈角度〉3-3 旋轉角（同主題原創題，非課本題）",
  "curriculum_code": "數學:S-4-2",
  "concept": "MA4-angle-rotate-turn",
  "variant_group": "MA4-03-turn",
  "level": 4,
  "type": "number",
  "scene": "遊樂場的旋轉木馬先順時針轉了 90 度，接著再順時針轉了 180 度。",
  "stem": "還要再順時針轉幾度，才剛好轉滿一圈？",
  "options": [],
  "answer": 90,
  "option_tags": null,
  "option_why": null,
  "unit_label": "度",
  "wrong_why": {
   "180": "轉一圈是 360 度，要用 360 減 270。",
   "270": "270 度是已經轉的，題目問還要轉多少。"
  },
  "hints": [
   "第1層：先算已經轉了幾度。",
   "第2層：轉滿一圈是 360 度。",
   "第3層：360 減掉已經轉的度數。"
  ],
  "explanation": "已經轉了 90＋180＝270 度，一圈是 360 度，360－270＝90，還要再轉 90 度。",
  "fictional_numbers": false,
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-03-401",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "3 角度",
  "node": 1030,
  "source_ref": "翰林 四上 數學 第3單元〈角度〉3-4 角度的計算（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-10",
  "concept": "MA4-angle-add",
  "variant_group": "MA4-03-sub-straight",
  "level": 2,
  "type": "choice",
  "scene": "阿咕把一個 35 度的角和一個 50 度的角拼在一起，頂點重疊、中間不留空隙。",
  "stem": "拼成的大角是幾度？",
  "options": [
   "85 度",
   "15 度",
   "95 度",
   "75 度"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "sub-confuse",
   "carry-error",
   "calc-error"
  ],
  "option_why": [
   "",
   "兩個角合在一起要用加的。",
   "35 加 50 是 85，不是 95。",
   "35 加 50 是 85，不是 75。"
  ],
  "hints": [
   "第1層：兩個角合起來，度數要加起來。",
   "第2層：35＋50。",
   "第3層：答案應該比直角小一點。"
  ],
  "explanation": "角的合成用加法：35＋50＝85，大角是 85 度。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-03-402",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "3 角度",
  "node": 1030,
  "source_ref": "翰林 四上 數學 第3單元〈角度〉3-4 角度的計算（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-10",
  "concept": "MA4-angle-sub",
  "variant_group": "MA4-03-sub-straight",
  "level": 2,
  "type": "number",
  "scene": "一條直線上畫了一條斜線，把平角分成兩個角，其中一個是 130 度。",
  "stem": "另一個角是幾度？",
  "options": [],
  "answer": 50,
  "option_tags": null,
  "option_why": null,
  "unit_label": "度",
  "wrong_why": {
   "40": "平角是 180 度，不是 170 度，180 減 130 是 50。",
   "230": "兩個角合起來是平角 180 度，要用減的。"
  },
  "hints": [
   "第1層：兩個角合起來是一個平角。",
   "第2層：平角是 180 度。",
   "第3層：180 減 130。"
  ],
  "explanation": "兩個角合起來是平角 180 度，180－130＝50，另一個角是 50 度。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-03-403",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "3 角度",
  "node": 1030,
  "source_ref": "翰林 四上 數學 第3單元〈角度〉3-4 角度的計算（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-10",
  "concept": "MA4-angle-sub",
  "variant_group": "MA4-03-sub-full",
  "level": 3,
  "type": "choice",
  "scene": "阿咕在一點畫了兩條線，把一整圈分成兩個角，大的角是 250 度。",
  "stem": "小的角是幾度？",
  "options": [
   "110 度",
   "70 度",
   "250 度",
   "290 度"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "use-180",
   "same-confuse",
   "calc-error"
  ],
  "option_why": [
   "",
   "一整圈是 360 度，不是 180 度。",
   "250 度是大的角，題目問小的角。",
   "360 減 250 是 110，不是 290。"
  ],
  "hints": [
   "第1層：兩個角合起來是一整圈。",
   "第2層：一整圈是周角，360 度。",
   "第3層：360 減 250。"
  ],
  "explanation": "兩個角合起來是周角 360 度，360－250＝110，小的角是 110 度。",
  "fictional_numbers": false,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-03-405",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "3 角度",
  "node": 1030,
  "source_ref": "翰林 四上 數學 第3單元〈角度〉3-4 角度的計算（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-10",
  "concept": "MA4-angle-sub",
  "variant_group": "MA4-03-sub-straight",
  "level": 4,
  "type": "choice",
  "scene": "三個角拼在一起，剛好拼成一個平角。其中兩個角是 40 度和 75 度。",
  "stem": "第三個角是幾度？",
  "options": [
   "65 度",
   "115 度",
   "245 度",
   "35 度"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "stop-at-sum",
   "use-360",
   "one-step-only"
  ],
  "option_why": [
   "",
   "115 是兩個角的和，還要用 180 去減。",
   "平角是 180 度，不是 360 度。",
   "要減掉兩個角，不是只用 75 減 40。"
  ],
  "hints": [
   "第1層：三個角合起來是平角 180 度。",
   "第2層：先算兩個已知角加起來是多少。",
   "第3層：180 減 115。"
  ],
  "explanation": "40＋75＝115，平角是 180 度，180－115＝65，第三個角是 65 度。",
  "fictional_numbers": false,
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-03-406",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "3 角度",
  "node": 1030,
  "source_ref": "翰林 四上 數學 第3單元〈角度〉3-4 角度的計算（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-10",
  "concept": "MA4-angle-sub",
  "variant_group": "MA4-03-sub-full",
  "level": 4,
  "type": "number",
  "scene": "圓形披薩從中心切成 4 片，每一片在中心的角都一樣大。",
  "stem": "每一片在中心的角是幾度？",
  "options": [],
  "answer": 90,
  "option_tags": null,
  "option_why": null,
  "unit_label": "度",
  "wrong_why": {
   "45": "圍著中心一整圈是 360 度，360÷4＝90。",
   "180": "180 度是切成 2 片的時候。"
  },
  "hints": [
   "第1層：4 片合起來圍成中心一整圈。",
   "第2層：一整圈是 360 度。",
   "第3層：360 平分成 4 份。"
  ],
  "explanation": "4 片在中心的角合起來是一整圈 360 度，360÷4＝90，每片是 90 度，剛好是直角。",
  "fictional_numbers": false,
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-001",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1021,
  "source_ref": "翰林 四上 自然 二、水域環境（活動1 認識水域環境）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INc-Ⅱ-8",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.106 學習內容說明 8-1、8-2",
  "explain_source": "",
  "beyond_curriculum": false,
  "concept": "SC4-water-types",
  "variant_group": "SC4-water-types",
  "level": 1,
  "type": "choice",
  "scene": "阿咕要去基隆找「水域環境」，先在地圖上圈出地點。",
  "stem": "下面哪一個是水域環境？",
  "options": [
   "森林",
   "灌叢",
   "草地",
   "池塘"
  ],
  "answer": 3,
  "option_tags": [
   "land-env",
   "land-env",
   "land-env",
   "ok"
  ],
  "option_why": [
   "森林是陸地上的環境，是陸域。",
   "灌叢長在陸地上，是陸域環境。",
   "草地是陸地上的環境，是陸域。",
   null
  ],
  "hints": [
   "第1層：水域環境一定有什麼？",
   "第2層：找一找哪個地方有很多水。",
   "第3層：一個一個看：哪些地方是乾乾的土地？"
  ],
  "explanation": "池塘有水，是水域環境；森林、草地、灌叢都在陸地上，是陸域環境。",
  "image_prompt": null,
  "uses": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-002",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1021,
  "source_ref": "翰林 四上 自然 二、水域環境（活動1 認識水域環境）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INc-Ⅱ-8",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.106 學習內容說明 8-1、8-2",
  "explain_source": "",
  "beyond_curriculum": false,
  "concept": "SC4-water-types",
  "variant_group": "SC4-water-types",
  "level": 2,
  "type": "multi",
  "scene": "阿咕列出幾個地方，想知道哪些算水域環境。",
  "stem": "下面哪些是水域環境？（可以選不只一個）",
  "options": [
   "溪流",
   "湖泊",
   "草地",
   "水田"
  ],
  "answer": [
   0,
   1,
   3
  ],
  "option_tags": [
   "ok",
   "ok",
   "land-env",
   "ok"
  ],
  "option_why": [
   null,
   null,
   "草地在陸地上，是陸域環境。",
   null
  ],
  "hints": [
   "第1層：有水、有水生生物生活的地方，就是水域環境。",
   "第2層：種稻子的時候，田裡看得到水嗎？",
   "第3層：哪一個地方平常沒有積水？"
  ],
  "explanation": "溪流、湖泊、水田都是水域環境，裡面有水生生物生存；草地是陸域環境。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-003",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1021,
  "source_ref": "翰林 四上 自然 二、水域環境（活動1 認識水域環境）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INc-Ⅱ-8",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.106 學習內容說明 8-1、8-2",
  "explain_source": "",
  "beyond_curriculum": false,
  "concept": "SC4-water-types",
  "variant_group": "SC4-water-types",
  "level": 1,
  "type": "choice",
  "scene": "鄉下的田裡放滿了水，種著一排排的稻子。",
  "stem": "這種種稻子、田裡有水的地方，是哪一種水域環境？",
  "options": [
   "水田",
   "潮間帶",
   "湖泊",
   "溪流"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "sea-confuse",
   "size-confuse",
   "flow-confuse"
  ],
  "option_why": [
   null,
   "潮間帶在海邊，不是種稻子的田。",
   "湖泊是很大的天然水域，不是稻田。",
   "溪流是流動的河水，不是稻田。"
  ],
  "hints": [
   "第1層：田裡有水、種稻子。",
   "第2層：潮間帶在哪裡？湖泊和溪流又是什麼樣子？",
   "第3層：哪一個是人整理出來種東西的地方？"
  ],
  "explanation": "種稻子、田裡放水的地方叫水田，也是一種水域環境，裡面可以找到水生生物。",
  "image_prompt": null,
  "uses": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-004",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1021,
  "source_ref": "翰林 四上 自然 二、水域環境（活動1 認識水域環境）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INc-Ⅱ-8",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.106 學習內容說明 8-1、8-2",
  "explain_source": "潮間帶定義：交通部觀光署北海岸及觀音山國家風景區管理處〈認識潮間帶生物〉https://www.northguan-nsa.gov.tw/user/article.aspx?Lang=1&SNo=04006079 （2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SC4-intertidal",
  "variant_group": "SC4-intertidal",
  "level": 2,
  "type": "choice",
  "scene": "基隆的海邊有一片岩石，有時候在水裡，有時候露出來。",
  "stem": "漲潮時被海水淹沒、退潮時露出來的海岸，叫做什麼？",
  "options": [
   "水田",
   "池塘",
   "潮間帶",
   "湖泊"
  ],
  "answer": 2,
  "option_tags": [
   "farm-confuse",
   "pond-confuse",
   "ok",
   "lake-confuse"
  ],
  "option_why": [
   "水田是種稻子的田。",
   "池塘的水不會漲潮、退潮。",
   null,
   "湖泊在陸地上，不會漲潮、退潮。"
  ],
  "hints": [
   "第1層：題目說到「漲潮」和「退潮」。",
   "第2層：這是海邊的地方。",
   "第3層：哪些選項不在海邊？先刪掉它們。"
  ],
  "explanation": "潮間帶是高潮線和低潮線之間的海岸：漲潮時被海水淹沒，退潮時露出水面。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-005",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1021,
  "source_ref": "翰林 四上 自然 二、水域環境（活動1 認識水域環境）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INc-Ⅱ-8",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "",
  "explain_source": "潮間帶定義：交通部觀光署北海岸及觀音山國家風景區管理處〈認識潮間帶生物〉https://www.northguan-nsa.gov.tw/user/article.aspx?Lang=1&SNo=04006079 （「漲潮期間被海水覆蓋、退潮時露出於空氣」）；觀察時間：中央研究院臺灣魚類資料庫〈潮間帶的保育及利用〉https://fishdb.sinica.edu.tw/course/179 （「留意潮汐表，儘可能挑在低潮之前的1-2個鐘頭前進行」）。兩頁都在 2026-11-20 查詢",
  "beyond_curriculum": false,
  "concept": "SC4-intertidal",
  "variant_group": "SC4-intertidal",
  "level": 3,
  "type": "choice",
  "scene": "阿咕和家人計畫去基隆的潮間帶看海邊的生物。",
  "stem": "去潮間帶觀察，選什麼時候去比較適合？",
  "options": [
   "退潮的時候",
   "漲潮的時候",
   "颱風來的時候",
   "大雨的晚上"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "high-tide",
   "danger-weather",
   "danger-weather"
  ],
  "option_why": [
   null,
   "漲潮時潮間帶被海水淹沒，很危險。",
   "颱風時海浪很大，不能去海邊。",
   "晚上又下大雨，看不清楚又危險。"
  ],
  "hints": [
   "第1層：潮間帶什麼時候會露出來？",
   "第2層：漲潮時，潮間帶被海水蓋住。",
   "第3層：要能走進去看生物，海水要多還是少？"
  ],
  "explanation": "退潮時潮間帶露出水面，才能安全的觀察；漲潮時會被海水淹沒。出發前要和大人一起查好潮汐時間。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-006",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1021,
  "source_ref": "翰林 四上 自然 二、水域環境（活動1 認識水域環境）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INc-Ⅱ-8",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "",
  "explain_source": "自然科學領綱附錄（議題融入）海洋教育「海 E1 喜歡親水活動，重視水域安全。」（國教署 PDF 第 82 頁）；衛生福利部〈防溺訣竅四要一不 夏日消暑不擔心〉https://www.mohw.gov.tw/cp-4630-54896-1.html （「戲水時也要結伴同行，不要單獨下水遊玩」，109-07-21 發布）；2026-11-20 查詢",
  "beyond_curriculum": false,
  "concept": "SC4-water-safety",
  "variant_group": "SC4-water-safety",
  "level": 1,
  "type": "choice",
  "scene": "班上要去學校附近的溪邊觀察。",
  "stem": "到水邊觀察時，哪一個做法是對的？",
  "options": [
   "自己一個人先跑去",
   "站在溼滑的石頭邊",
   "看到水很清就下水",
   "跟著老師，不脫隊"
  ],
  "answer": 3,
  "option_tags": [
   "alone",
   "slippery",
   "enter-water",
   "ok"
  ],
  "option_why": [
   "一個人去水邊很危險，要有大人陪。",
   "溼滑的石頭容易滑倒落水。",
   "不可以任意下水，水可能很深很急。",
   null
  ],
  "hints": [
   "第1層：水邊可能有什麼危險？",
   "第2層：溼滑的石頭和很深的水都很危險。",
   "第3層：誰可以在旁邊保護你？"
  ],
  "explanation": "到水邊觀察要遵守師長指導、不單獨行動、不脫隊，也不能任意下水。",
  "image_prompt": null,
  "uses": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-007",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1021,
  "source_ref": "翰林 四上 自然 二、水域環境（活動1 認識水域環境）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INc-Ⅱ-8",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "",
  "explain_source": "自然科學領綱附錄（議題融入）海洋教育「海 E1 喜歡親水活動，重視水域安全。」（國教署 PDF 第 82 頁）；衛生福利部〈防溺訣竅四要一不 夏日消暑不擔心〉https://www.mohw.gov.tw/cp-4630-54896-1.html （「戲水時也要結伴同行，不要單獨下水遊玩」）；2026-11-20 查詢",
  "beyond_curriculum": false,
  "concept": "SC4-water-safety",
  "variant_group": "SC4-water-safety",
  "level": 2,
  "type": "multi",
  "scene": "老師在出發前說明水域觀察的安全守則。",
  "stem": "下面哪些是安全的做法？（可以選不只一個）",
  "options": [
   "一個人到溪邊探險",
   "不任意下水",
   "在溼滑的石頭上奔跑",
   "跟緊隊伍，不落單"
  ],
  "answer": [
   1,
   3
  ],
  "option_tags": [
   "alone",
   "ok",
   "slippery",
   "ok"
  ],
  "option_why": [
   "一個人去溪邊，發生危險沒人幫忙。",
   null,
   "溼滑的石頭上奔跑容易跌倒落水。",
   null
  ],
  "hints": [
   "第1層：想一想哪些行為會讓自己受傷。",
   "第2層：水邊的石頭常常是溼滑的。",
   "第3層：如果跌倒了，旁邊有沒有人可以幫忙？"
  ],
  "explanation": "不任意下水、跟緊隊伍是安全做法；一個人去溪邊、在溼滑石頭上奔跑都很危險。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-008",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1021,
  "source_ref": "翰林 四上 自然 二、水域環境（活動1 認識水域環境）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INc-Ⅱ-8",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.106 學習內容說明 8-1、8-2",
  "explain_source": "",
  "beyond_curriculum": false,
  "concept": "SC4-water-diff-life",
  "variant_group": "SC4-water-diff-life",
  "level": 1,
  "type": "choice",
  "scene": "阿咕去過溪流、池塘和海邊，看到的生物都不太一樣。",
  "stem": "下面哪一個說法正確？",
  "options": [
   "所有水域的生物都一樣",
   "水域裡都沒有生物",
   "不同水域的生物不同",
   "只有海洋才有生物"
  ],
  "answer": 2,
  "option_tags": [
   "all-same",
   "no-life",
   "ok",
   "sea-only"
  ],
  "option_why": [
   "不同水域的環境不同，生物也不同。",
   "水域裡住著很多水生生物。",
   null,
   "溪流、池塘、水田也有生物。"
  ],
  "hints": [
   "第1層：阿咕在不同的地方看到的生物一樣嗎？",
   "第2層：溪流、池塘也有生物嗎？",
   "第3層：一句一句檢查，用阿咕看到的事刪掉錯的。"
  ],
  "explanation": "不同的水域環境，例如溪流、湖泊、池塘、潮間帶、水田，有不同的水生生物生存。",
  "image_prompt": null,
  "uses": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-009",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1021,
  "source_ref": "翰林 四上 自然 二、水域環境（活動1 認識水域環境）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INc-Ⅱ-8",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.106 學習內容說明 8-1、8-2",
  "explain_source": "",
  "beyond_curriculum": false,
  "concept": "SC4-land-water",
  "variant_group": "SC4-land-water",
  "level": 3,
  "type": "choice",
  "scene": "阿咕比較了學校旁邊的森林和池塘，發現住在裡面的生物不一樣。",
  "stem": "這個發現說明了什麼？",
  "options": [
   "不同的環境有不同的生物生存",
   "森林裡的生物比較聰明",
   "池塘的生物都是從森林搬來的",
   "生物住在哪裡都一樣"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "irrelevant",
   "wrong-reason",
   "all-same"
  ],
  "option_why": [
   null,
   "比較的是環境，不是生物聰不聰明。",
   "池塘生物本來就住在水裡。",
   "森林和池塘的生物明明不一樣。"
  ],
  "hints": [
   "第1層：森林是陸域，池塘是水域。",
   "第2層：兩個環境一樣嗎？",
   "第3層：阿咕比的是環境和生物，哪一句符合他看到的？"
  ],
  "explanation": "森林是陸域環境，池塘是水域環境。比較後會發現：不同的環境有不同的生物生存。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-010",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1021,
  "source_ref": "翰林 四上 自然 二、水域環境（活動1 認識水域環境）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INc-Ⅱ-8",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.106 學習內容說明 8-1、8-2",
  "explain_source": "",
  "beyond_curriculum": false,
  "concept": "SC4-water-estuary",
  "variant_group": "SC4-water-estuary",
  "level": 3,
  "type": "choice",
  "scene": "阿咕走到河川流進大海的地方，解說牌寫著：「這裡的水有一點鹹。」",
  "stem": "河水和海水在這裡相遇、混在一起，這裡叫做什麼？",
  "options": [
   "水田",
   "河口",
   "池塘",
   "山上的溪流"
  ],
  "answer": 1,
  "option_tags": [
   "rice-field",
   "ok",
   "pond",
   "mountain-stream"
  ],
  "option_why": [
   "水田是種稻子的地方，不在海邊。",
   null,
   "池塘的水不會和海水混在一起。",
   "山上的溪流離海很遠，水不鹹。"
  ],
  "hints": [
   "第1層：這個地方在河的最後面、海的旁邊。",
   "第2層：河水是淡的，海水是鹹的，混在一起會有一點鹹。",
   "第3層：哪些選項離海很遠？先刪掉。"
  ],
  "explanation": "河口是河川流進海洋的地方，河水和海水在這裡相遇、混在一起，所以水有一點鹹。河口也是一種水域環境。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-011",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1021,
  "source_ref": "翰林 四上 自然 二、水域環境（活動1 認識水域環境）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INc-Ⅱ-7",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.106 學習內容說明 7-1、7-2",
  "explain_source": "",
  "beyond_curriculum": false,
  "concept": "SC4-water-tool",
  "variant_group": "SC4-water-tool",
  "level": 2,
  "type": "choice",
  "scene": "溪流對岸的石頭上停著一隻鳥，離得很遠。",
  "stem": "想看清楚遠處的鳥，用哪一種工具最適合？",
  "options": [
   "放大鏡",
   "量筒",
   "溫度計",
   "望遠鏡"
  ],
  "answer": 3,
  "option_tags": [
   "near-tool",
   "wrong-tool",
   "wrong-tool",
   "ok"
  ],
  "option_why": [
   "放大鏡用來看近處的小東西。",
   "量筒是量液體多少的。",
   "溫度計是量冷熱的。",
   null
  ],
  "hints": [
   "第1層：鳥離得很遠。",
   "第2層：要把遠的東西看得更清楚。",
   "第3層：哪個工具可以看遠方？"
  ],
  "explanation": "望遠鏡可以看清楚遠處的東西，例如溪流對岸的鳥；放大鏡適合看近處的小東西。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-012",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1021,
  "source_ref": "翰林 四上 自然 二、水域環境（活動1 認識水域環境）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INc-Ⅱ-7",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.106 學習內容說明 7-1、7-2",
  "explain_source": "",
  "beyond_curriculum": false,
  "concept": "SC4-water-tool",
  "variant_group": "SC4-water-tool",
  "level": 2,
  "type": "choice",
  "scene": "阿咕撈起一片水草，葉子上好像有很小的東西。",
  "stem": "想看清楚葉子上很小的東西，用哪一種工具最適合？",
  "options": [
   "放大鏡",
   "望遠鏡",
   "指北針",
   "直尺"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "far-tool",
   "wrong-tool",
   "wrong-tool"
  ],
  "option_why": [
   null,
   "望遠鏡是看遠方的，不適合看近處小東西。",
   "指北針是找方向的。",
   "直尺是量長度的，看不清小東西。"
  ],
  "hints": [
   "第1層：東西很小，而且就在眼前。",
   "第2層：望遠鏡是看遠方的。",
   "第3層：指北針和直尺是用來做什麼的？"
  ],
  "explanation": "放大鏡可以把近處的小東西放大來看，例如葉子上的小生物或葉脈。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-013",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1021,
  "source_ref": "翰林 四上 自然 二、水域環境（活動1 認識水域環境）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INc-Ⅱ-8",
  "curriculum_code_also": [
   "自然:pe-Ⅱ-2"
  ],
  "explain_status": "secondary",
  "explain_page": "",
  "explain_source": "自然科學領綱學習表現 pe-Ⅱ-2「能正確安全操作適合學習階段的物品、器材儀器、科技設備及資源，並能觀察和記錄。」（國教署 PDF 第 17 頁，2026-11-20 查詢）；紀錄表要寫哪些欄位屬於推論",
  "beyond_curriculum": false,
  "concept": "SC4-water-record",
  "variant_group": "SC4-water-record",
  "level": 2,
  "type": "multi",
  "scene": "阿咕要做一張「水域觀察紀錄表」。",
  "stem": "紀錄表上應該寫哪些內容？（可以選不只一個）",
  "options": [
   "當天午餐吃什麼",
   "觀察的日期和時間",
   "觀察的地點",
   "看到哪些生物"
  ],
  "answer": [
   1,
   2,
   3
  ],
  "option_tags": [
   "irrelevant",
   "ok",
   "ok",
   "ok"
  ],
  "option_why": [
   "午餐和水域觀察沒有關係。",
   null,
   null,
   null
  ],
  "hints": [
   "第1層：過幾個月再看這張表，你會想知道什麼？",
   "第2層：不同季節看到的生物，可能一樣嗎？",
   "第3層：哪一項和水域觀察沒有關係？"
  ],
  "explanation": "觀察紀錄要寫日期時間、地點和看到的生物，之後才能比較不同水域；午餐內容和觀察無關。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-014",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1021,
  "source_ref": "翰林 四上 自然 二、水域環境（活動1 認識水域環境）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INc-Ⅱ-8",
  "curriculum_code_also": [
   "自然:pa-Ⅱ-1"
  ],
  "explain_status": "verified",
  "explain_page": "",
  "explain_source": "自然科學領綱學習表現 pa-Ⅱ-1「能運用簡單分類、製作圖表等方法，整理已有的資訊或數據。」（國教署 PDF 第 17 頁，2026-11-20 查詢）；題目數字是虛構的，不是實際調查",
  "beyond_curriculum": false,
  "concept": "SC4-water-record",
  "variant_group": "SC4-water-record",
  "level": 3,
  "type": "number",
  "scene": "阿咕的池塘紀錄表：魚 3 種、水草 4 種、昆蟲 2 種。（虛構數字）",
  "stem": "阿咕在池塘一共記到幾種生物？",
  "options": [],
  "answer": 9,
  "option_tags": null,
  "option_why": null,
  "unit_label": "種",
  "wrong_why": {
   "4": "4 種只是水草，題目問全部。",
   "7": "魚、水草、昆蟲三類都要加：3＋4＋2。"
  },
  "hints": [
   "第1層：紀錄表上有三類生物。",
   "第2層：每一類各記到幾種？",
   "第3層：3＋4＋2。"
  ],
  "explanation": "3＋4＋2＝9，阿咕在池塘一共記到 9 種生物。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-015",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1021,
  "source_ref": "翰林 四上 自然 二、水域環境（活動1 認識水域環境）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INc-Ⅱ-8",
  "curriculum_code_also": [
   "自然:pa-Ⅱ-1"
  ],
  "explain_status": "verified",
  "explain_page": "",
  "explain_source": "自然科學領綱學習表現 pa-Ⅱ-1「能運用簡單分類、製作圖表等方法，整理已有的資訊或數據。」（國教署 PDF 第 17 頁，2026-11-20 查詢）；題目數字是虛構的，不是實際調查",
  "beyond_curriculum": false,
  "concept": "SC4-water-record",
  "variant_group": "SC4-water-record",
  "level": 4,
  "type": "number",
  "scene": "阿咕在溪流記到 7 種水生生物，在池塘記到 12 種。（虛構數字）",
  "stem": "池塘比溪流多記到幾種？",
  "options": [],
  "answer": 5,
  "option_tags": null,
  "option_why": null,
  "unit_label": "種",
  "wrong_why": {
   "12": "12 是池塘的種數，還要減掉溪流的 7 種。",
   "19": "問「多幾種」要用減法，不是加法。"
  },
  "hints": [
   "第1層：題目問「多幾種」。",
   "第2層：要比較兩個數字差多少。",
   "第3層：12－7。"
  ],
  "explanation": "12－7＝5，池塘比溪流多記到 5 種。不同水域記到的生物不同，這就是比較紀錄的用處。",
  "image_prompt": null,
  "uses": [],
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-016",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1021,
  "source_ref": "翰林 四上 自然 二、水域環境（活動1 認識水域環境）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INc-Ⅱ-8",
  "curriculum_code_also": [],
  "explain_status": "secondary",
  "explain_page": "",
  "explain_source": "依景興國小 109 學年度課程計畫活動「臺灣從高山到沿海的各種水域」（搜尋摘要，2026-11-20）；水由高處往低處流為一般常識",
  "beyond_curriculum": false,
  "concept": "SC4-water-mountain-sea",
  "variant_group": "SC4-land-water",
  "level": 3,
  "type": "order",
  "scene": "一滴雨水落在高山上，跟著水流一路往海的方向走。",
  "stem": "把這滴水經過的水域，依照先後排好。",
  "options": [
   "海洋",
   "山上的溪流",
   "河口",
   "平地的河川"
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
   "第1層：水會從高的地方往低的地方流。",
   "第2層：雨滴最先落在哪裡？最後要去哪裡？",
   "第3層：「河口」是河的開頭，還是河和海相接的地方？"
  ],
  "explanation": "水從高處往低處流：山上的溪流 → 平地的河川 → 河口 → 海洋。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-017",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1021,
  "source_ref": "翰林 四上 自然 二、水域環境（活動1 認識水域環境）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INc-Ⅱ-8",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.106 學習內容說明 8-1、8-2",
  "explain_source": "",
  "beyond_curriculum": false,
  "concept": "SC4-water-types",
  "variant_group": "SC4-water-types",
  "level": 1,
  "type": "choice",
  "scene": "阿哲問：「什麼是水域環境啊？」",
  "stem": "哪一個說法最正確？",
  "options": [
   "只有大海才算",
   "溪流、池塘都算",
   "沒有水的地方",
   "家裡的水龍頭"
  ],
  "answer": 1,
  "option_tags": [
   "sea-only",
   "ok",
   "opposite",
   "not-env"
  ],
  "option_why": [
   "溪流、池塘、水田也是水域環境。",
   null,
   "沒有水的地方不是水域環境。",
   "水龍頭是用水的設備，不是環境。"
  ],
  "hints": [
   "第1層：「水域」就是有水的區域。",
   "第2層：除了海，還有哪些地方有水？",
   "第3層：水龍頭是一種環境嗎？"
  ],
  "explanation": "水域環境就是有水的環境，例如溪流、湖泊、池塘、潮間帶、水田和海洋。",
  "image_prompt": null,
  "uses": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-018",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1021,
  "source_ref": "翰林 四上 自然 二、水域環境（活動1 認識水域環境）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INc-Ⅱ-8",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.106 學習內容說明 8-1、8-2",
  "explain_source": "",
  "beyond_curriculum": false,
  "concept": "SC4-water-diff-life",
  "variant_group": "SC4-water-diff-life",
  "level": 4,
  "type": "multi",
  "scene": "阿咕整理這次水域觀察學到的事，寫了四句話。",
  "stem": "下面哪些說法正確？（可以選不只一個）",
  "options": [
   "溪流、池塘、潮間帶都是水域環境",
   "陸地和水裡的生物完全一樣",
   "水田裡也可以找到水生生物",
   "只有很大的水域才有生物"
  ],
  "answer": [
   0,
   2
  ],
  "option_tags": [
   "ok",
   "all-same",
   "ok",
   "size-only"
  ],
  "option_why": [
   null,
   "陸域和水域環境不同，生物也不同。",
   null,
   "小小的水田、池塘也有生物。"
  ],
  "hints": [
   "第1層：一句一句檢查。",
   "第2層：水田有水，裡面會不會有小生物？",
   "第3層：說「完全」「只有」的句子，要特別小心想一想。"
  ],
  "explanation": "溪流、池塘、潮間帶、水田都是水域環境，都有水生生物；陸域和水域的生物不同，小水域也有生物。",
  "image_prompt": null,
  "uses": [],
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-019",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1021,
  "source_ref": "翰林 四上 自然 二、水域環境（活動1 認識水域環境）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INc-Ⅱ-8",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.106 學習內容說明 8-1、8-2",
  "explain_source": "",
  "beyond_curriculum": false,
  "concept": "SC4-land-water",
  "variant_group": "SC4-land-water",
  "level": 1,
  "type": "choice",
  "scene": "阿咕要在水域環境裡找生物。",
  "stem": "下面哪一種生物，通常生活在水域環境中？",
  "options": [
   "松鼠",
   "魚",
   "麻雀",
   "蝴蝶"
  ],
  "answer": 1,
  "option_tags": [
   "land-animal",
   "ok",
   "land-animal",
   "land-animal"
  ],
  "option_why": [
   "松鼠住在樹上，是陸域的動物。",
   null,
   "麻雀在陸地和天空活動。",
   "蝴蝶在花叢間飛，生活在陸域。"
  ],
  "hints": [
   "第1層：哪一種動物離開水就活不久？",
   "第2層：松鼠、麻雀常在哪裡出現？",
   "第3層：想一想腳、翅膀和鰭，各適合在哪裡活動？"
  ],
  "explanation": "魚生活在水中，是水生動物；松鼠、麻雀、蝴蝶主要生活在陸域環境。",
  "image_prompt": null,
  "uses": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-020",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1021,
  "source_ref": "翰林 四上 自然 二、水域環境（活動1 認識水域環境）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INc-Ⅱ-8",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "",
  "explain_source": "交通部觀光署北海岸及觀音山國家風景區管理處〈認識潮間帶生物〉https://www.northguan-nsa.gov.tw/user/article.aspx?Lang=1&SNo=04006079 ：潮間帶的定義，以及寄居蟹、亞洲側花海葵、史氏酋婦蟹、短槳蟹等生物（2026-11-20 查詢）",
  "beyond_curriculum": false,
  "concept": "SC4-intertidal",
  "variant_group": "SC4-intertidal",
  "level": 3,
  "type": "choice",
  "scene": "阿咕想觀察螃蟹、寄居蟹和海葵。",
  "stem": "他應該去哪一種水域環境找？",
  "options": [
   "高山的溪流",
   "潮間帶",
   "水田",
   "學校的池塘"
  ],
  "answer": 1,
  "option_tags": [
   "fresh-water",
   "ok",
   "fresh-water",
   "fresh-water"
  ],
  "option_why": [
   "海葵生活在海裡，不在高山溪流。",
   null,
   "水田是淡水，找不到海葵。",
   "學校池塘是淡水，沒有海葵。"
  ],
  "hints": [
   "第1層：海葵住在哪裡？",
   "第2層：海葵和寄居蟹都和海有關。",
   "第3層：哪些選項的水是淡水？先刪掉。"
  ],
  "explanation": "海葵、寄居蟹和許多螃蟹生活在海邊，退潮時可以在潮間帶看到牠們。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-021",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1021,
  "source_ref": "翰林 四上 自然 二、水域環境（活動1 認識水域環境）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INc-Ⅱ-8",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "",
  "explain_source": "衛生福利部〈防溺訣竅四要一不 夏日消暑不擔心〉https://www.mohw.gov.tw/cp-4630-54896-1.html （「溪河水流突然變混濁，應趕快上岸並離開相關水域，以免受困於暴漲的溪水而發生危險」）；自然科學領綱附錄海洋教育「海 E1 重視水域安全」（PDF 第 82 頁）；2026-11-20 查詢",
  "beyond_curriculum": false,
  "concept": "SC4-water-safety",
  "variant_group": "SC4-water-safety",
  "level": 4,
  "type": "choice",
  "scene": "颱風剛走，溪水變得又急又混濁。阿哲說：「我想現在去溪邊看魚！」",
  "stem": "你會給阿哲什麼建議？",
  "options": [
   "穿雨鞋就可以去",
   "站遠一點就沒關係",
   "等溪水平穩再說",
   "帶手電筒晚上去"
  ],
  "answer": 2,
  "option_tags": [
   "false-safe",
   "false-safe",
   "ok",
   "more-danger"
  ],
  "option_why": [
   "溪水又急又混濁，穿雨鞋也很危險。",
   "水位可能突然上漲，站遠也危險。",
   null,
   "晚上看不清楚，更危險。"
  ],
  "hints": [
   "第1層：颱風後的溪水有什麼危險？",
   "第2層：水又急又濁，看不清楚深淺。",
   "第3層：哪一個做法真的避開了危險？"
  ],
  "explanation": "颱風或大雨後溪水湍急、混濁，水位也可能上漲，不要靠近；等溪水平穩，再和大人一起去觀察。",
  "image_prompt": null,
  "uses": [],
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-02-022",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "二、水域環境（單元名稱各學年不一，待查證）",
  "node": 1021,
  "source_ref": "翰林 四上 自然 二、水域環境（活動1 認識水域環境）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INc-Ⅱ-8",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "",
  "explain_source": "自然科學領綱附錄（議題融入）環境教育「環 E2 覺知生物生命的美與價值，關懷動、植物的生命。」（國教署 PDF 第 80 頁）；中央研究院臺灣魚類資料庫〈潮間帶的保育及利用〉https://fishdb.sinica.edu.tw/course/179 （「觀察時注意不要傷害海洋生物，觀察完後放回去」）；2026-11-20 查詢",
  "beyond_curriculum": false,
  "concept": "SC4-water-observe-way",
  "variant_group": "SC4-water-tool",
  "level": 2,
  "type": "choice",
  "scene": "阿咕在池塘邊看到小魚和水草，好想帶回家。",
  "stem": "觀察水域生物時，哪一種做法最好？",
  "options": [
   "把小魚撈回家",
   "看一看、拍照記錄",
   "丟石頭趕魚",
   "拔水草帶走"
  ],
  "answer": 1,
  "option_tags": [
   "take-away",
   "ok",
   "disturb",
   "take-away"
  ],
  "option_why": [
   "把魚撈走會破壞池塘的生物。",
   null,
   "丟石頭會嚇到、傷害生物。",
   "拔走水草會破壞魚的家。"
  ],
  "hints": [
   "第1層：觀察的目的是了解，不是帶走。",
   "第2層：哪些做法會傷害生物或牠們的家？",
   "第3層：怎麼把看到的東西「帶回家」，又不用帶走生物？"
  ],
  "explanation": "觀察時用眼睛看、拍照記錄，不帶走也不打擾生物，讓水域環境保持原來的樣子。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1022-001",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元 家鄉的地形與氣候",
  "lesson": "2-2 千變萬化的氣候",
  "node": 1022,
  "source_ref": "翰林 四上 社會 2-2 千變萬化的氣候（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-2",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-climate-def",
  "variant_group": "SO4-climate-def",
  "level": 1,
  "type": "choice",
  "scene": "氣象主播說：「今天下午基隆會下大雨。」",
  "stem": "主播說的是「天氣」還是「氣候」？",
  "options": [
   "天氣",
   "氣候",
   "地形"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "def-swap",
   "unrelated"
  ],
  "option_why": [
   "",
   "只說今天一個下午，是短時間的天氣。",
   "地形是地表高低起伏，和下雨無關。"
  ],
  "hints": [
   "第1層：主播說的是多久的時間？",
   "第2層：氣候是看一天，還是看很多年？",
   "第3層：「一個下午」和「很多年」，主播說的是哪一種？"
  ],
  "explanation": "天氣是短時間的大氣狀況，例如今天下午下雨；氣候是長時間的天氣狀況。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1022-002",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元 家鄉的地形與氣候",
  "lesson": "2-2 千變萬化的氣候",
  "node": 1022,
  "source_ref": "翰林 四上 社會 2-2 千變萬化的氣候（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-2",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-climate-def",
  "variant_group": "SO4-climate-def",
  "level": 2,
  "type": "choice",
  "scene": "阿咕在筆記上寫了四句話。",
  "stem": "哪一句說的是「氣候」？",
  "options": [
   "今天早上出大太陽",
   "明天下午可能打雷",
   "臺灣夏天大多溼熱",
   "現在外面風很大"
  ],
  "answer": 2,
  "option_tags": [
   "weather",
   "weather",
   "ok",
   "weather"
  ],
  "option_why": [
   "只說今天早上，是天氣。",
   "只說明天下午，是天氣。",
   "",
   "只說現在，是天氣。"
  ],
  "hints": [
   "第1層：氣候要看很長一段時間。",
   "第2層：找一句說「每年都這樣」的。",
   "第3層：看看每一句的時間：是一天，還是很多年？"
  ],
  "explanation": "「臺灣夏天大多溼熱」說的是長時間的天氣特色，屬於氣候；其他三句只說某一天或某個時候，是天氣。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1022-003",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元 家鄉的地形與氣候",
  "lesson": "2-2 千變萬化的氣候",
  "node": 1022,
  "source_ref": "翰林 四上 社會 2-2 千變萬化的氣候（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-climate-saying",
  "variant_group": "SO4-climate-saying",
  "level": 1,
  "type": "choice",
  "scene": "五、六月的基隆，連續好幾個星期都下著綿綿細雨。",
  "stem": "每年五、六月，臺灣常有好幾週的陰雨天氣，叫做什麼？",
  "options": [
   "秋老虎",
   "梅雨",
   "颱風",
   "寒流"
  ],
  "answer": 1,
  "option_tags": [
   "saying-swap",
   "ok",
   "typhoon-confuse",
   "cold-confuse"
  ],
  "option_why": [
   "秋老虎是秋天還很熱。",
   "",
   "颱風風雨很強，大多在七到九月。",
   "寒流是冬天很冷的空氣。"
  ],
  "hints": [
   "第1層：有一種酸酸的水果，這時候正好成熟。",
   "第2層：秋老虎、寒流是熱或冷，不是下雨。",
   "第3層：颱風大多在幾月？"
  ],
  "explanation": "每年五、六月臺灣常有連續數週的陰雨天氣，這時梅子成熟，所以叫梅雨。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1022-004",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元 家鄉的地形與氣候",
  "lesson": "2-2 千變萬化的氣候",
  "node": 1022,
  "source_ref": "翰林 四上 社會 2-2 千變萬化的氣候（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "secondary",
  "beyond_curriculum": false,
  "concept": "SO4-climate-saying",
  "variant_group": "SO4-climate-saying",
  "level": 2,
  "type": "choice",
  "scene": "已經是秋天了，阿哲卻熱得滿頭大汗：「怎麼還這麼熱！」",
  "stem": "秋天到了天氣還是很炎熱，人們常叫它什麼？",
  "options": [
   "春雨",
   "梅雨",
   "寒流",
   "秋老虎"
  ],
  "answer": 3,
  "option_tags": [
   "season-swap",
   "season-swap",
   "opposite",
   "ok"
  ],
  "option_why": [
   "春雨是春天下的雨。",
   "梅雨是五、六月的陰雨。",
   "寒流會讓天氣變冷，不是變熱。",
   ""
  ],
  "hints": [
   "第1層：題目說的是秋天。",
   "第2層：天氣熱得像猛獸一樣兇。",
   "第3層：梅雨、春雨是在說雨；剩下的兩個，哪一個是熱？"
  ],
  "explanation": "秋天到了，天氣仍然炎熱，人們把這種熱比喻成老虎，叫做「秋老虎」。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1022-005",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元 家鄉的地形與氣候",
  "lesson": "2-2 千變萬化的氣候",
  "node": 1022,
  "source_ref": "翰林 四上 社會 2-2 千變萬化的氣候（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 2a-Ⅱ-1",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-typhoon",
  "variant_group": "SO4-typhoon",
  "level": 1,
  "type": "choice",
  "scene": "阿咕翻開中央氣象署的資料，想知道颱風什麼時候最常來。",
  "stem": "侵襲臺灣的颱風，最常在每年的哪幾個月？",
  "options": [
   "一到三月",
   "七到九月",
   "十一到十二月",
   "四月"
  ],
  "answer": 1,
  "option_tags": [
   "winter",
   "ok",
   "late-year",
   "spring"
  ],
  "option_why": [
   "一到三月是冬天到春天，很少有颱風。",
   "",
   "十一、十二月的颱風很少。",
   "四月的颱風非常少。"
  ],
  "hints": [
   "第1層：颱風季在夏天到初秋。",
   "第2層：一到三月是冬天，十一、十二月也很冷。",
   "第3層：夏天到初秋是幾月到幾月？"
  ],
  "explanation": "依中央氣象署統計，侵臺颱風以 8 月最多，其次是 7 月和 9 月，所以 7 到 9 月是臺灣的颱風季。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1022-006",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元 家鄉的地形與氣候",
  "lesson": "2-2 千變萬化的氣候",
  "node": 1022,
  "source_ref": "翰林 四上 社會 2-2 千變萬化的氣候（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 2a-Ⅱ-1",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-typhoon",
  "variant_group": "SO4-typhoon",
  "level": 2,
  "type": "multi",
  "scene": "氣象署發布颱風警報，阿咕家要做準備。",
  "stem": "颱風來之前，哪些是正確的準備？（可以選不只一個）",
  "options": [
   "把陽臺的花盆搬進屋內",
   "準備手電筒和飲用水",
   "到海邊看大浪",
   "注意氣象署發布的消息"
  ],
  "answer": [
   0,
   1,
   3
  ],
  "option_tags": [
   "ok",
   "ok",
   "danger",
   "ok"
  ],
  "option_why": [
   "",
   "",
   "颱風時海浪很大，去海邊非常危險。",
   ""
  ],
  "hints": [
   "第1層：颱風會帶來強風和大雨。",
   "第2層：強風可能吹落東西，也可能停電。",
   "第3層：哪一個做法會讓自己有危險？"
  ],
  "explanation": "颱風前要收好會被吹落的東西、準備手電筒和水、注意氣象署的消息；颱風時不可以去海邊看浪。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1022-007",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元 家鄉的地形與氣候",
  "lesson": "2-2 千變萬化的氣候",
  "node": 1022,
  "source_ref": "翰林 四上 社會 2-2 千變萬化的氣候（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 3b-Ⅱ-2",
   "社會 1b-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-climate-chart",
  "variant_group": "SO4-typhoon-chart",
  "level": 3,
  "type": "number",
  "scene": "中央氣象署統計 1911–2025 年侵臺颱風：7 月 99 個，8 月 109 個，9 月 93 個。",
  "stem": "8 月的侵臺颱風比 7 月多幾個？",
  "options": [],
  "answer": 10,
  "option_tags": null,
  "option_why": null,
  "unit_label": "個",
  "wrong_why": {
   "16": "這是 8 月和 9 月的差，題目問 7 月。",
   "208": "問「多幾個」要用減法：109－99。"
  },
  "hints": [
   "第1層：找出 8 月和 7 月的數字。",
   "第2層：8 月 109 個，7 月 99 個。",
   "第3層：109－99。"
  ],
  "explanation": "109－99＝10，8 月的侵臺颱風比 7 月多 10 個。資料來源：中央氣象署《颱風百問》。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1022-008",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元 家鄉的地形與氣候",
  "lesson": "2-2 千變萬化的氣候",
  "node": 1022,
  "source_ref": "翰林 四上 社會 2-2 千變萬化的氣候（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 1b-Ⅱ-1",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-climate-ns",
  "variant_group": "SO4-climate-ns",
  "level": 2,
  "type": "choice",
  "scene": "阿咕比較冬天的臺灣北部和南部。",
  "stem": "冬天時，臺灣北部和南部比，哪一個說法正確？",
  "options": [
   "南部雨量比較多，氣溫比較低",
   "北部雨量比較少，氣溫比較高",
   "北部雨量比較多，氣溫比較低",
   "南北部完全一樣"
  ],
  "answer": 2,
  "option_tags": [
   "ns-swap",
   "ns-swap",
   "ok",
   "all-same"
  ],
  "option_why": [
   "說反了，冬天南部雨比較少、比較暖。",
   "說反了，冬天北部比較多雨、比較冷。",
   "",
   "冬天南北部的雨量、氣溫都不同。"
  ],
  "hints": [
   "第1層：基隆冬天常常下雨。",
   "第2層：南部冬天陽光比較多。",
   "第3層：先想雨量，再想氣溫，兩個都要對。"
  ],
  "explanation": "冬天時，臺灣北部雨量比南部多、氣溫比較低；南部雨量比較少、氣溫比較高。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1022-009",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元 家鄉的地形與氣候",
  "lesson": "2-2 千變萬化的氣候",
  "node": 1022,
  "source_ref": "翰林 四上 社會 2-2 千變萬化的氣候（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 2a-Ⅱ-1",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-typhoon",
  "variant_group": "SO4-typhoon",
  "level": 3,
  "type": "choice",
  "scene": "阿哲說：「颱風只會帶來災害。」阿咕翻開氣象署的《颱風百問》。",
  "stem": "颱風除了可能帶來災害，對臺灣還可能有什麼好處？",
  "options": [
   "讓天氣變得很乾燥",
   "帶來雨水，減少缺水",
   "讓海浪變得很小",
   "讓颱風季變得更長"
  ],
  "answer": 1,
  "option_tags": [
   "opposite",
   "ok",
   "opposite",
   "unrelated"
  ],
  "option_why": [
   "颱風帶來大量雨水，不會變乾燥。",
   "",
   "颱風會讓海浪變大。",
   "這不是好處。"
  ],
  "hints": [
   "第1層：颱風來的時候，天上會下什麼？",
   "第2層：水庫的水太少時，大家會遇到什麼困難？",
   "第3層：颱風過後，水庫裡的水會有什麼變化？"
  ],
  "explanation": "梅雨季雨下得少時容易乾旱，這時颱風帶來適量的雨水，可以減少缺水、對農作物有幫助。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1022-010",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元 家鄉的地形與氣候",
  "lesson": "2-2 千變萬化的氣候",
  "node": 1022,
  "source_ref": "翰林 四上 社會 2-2 千變萬化的氣候（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 3b-Ⅱ-2",
   "社會 1b-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-climate-chart",
  "variant_group": "SO4-typhoon-chart",
  "level": 3,
  "type": "number",
  "scene": "一月平均雨量（中央氣象署 1991–2020 年資料，取整十）：基隆約 330 毫米，高雄約 20 毫米。",
  "stem": "基隆一月的平均雨量，大約比高雄多幾毫米？",
  "options": [],
  "answer": 310,
  "option_tags": null,
  "option_why": null,
  "unit_label": "毫米",
  "wrong_why": {
   "330": "330 是基隆的雨量，還要減掉高雄的 20。",
   "350": "問「多幾毫米」要用減法：330－20。"
  },
  "hints": [
   "第1層：找出基隆和高雄的雨量。",
   "第2層：要算兩個數字相差多少。",
   "第3層：330－20。"
  ],
  "explanation": "330－20＝310，基隆一月平均雨量大約比高雄多 310 毫米，可以看出冬天北部比南部多雨。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1022-011",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元 家鄉的地形與氣候",
  "lesson": "2-2 千變萬化的氣候",
  "node": 1022,
  "source_ref": "翰林 四上 社會 2-2 千變萬化的氣候（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 1b-Ⅱ-1",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-climate-terrain",
  "variant_group": "SO4-climate-terrain",
  "level": 1,
  "type": "choice",
  "scene": "夏天，阿咕從平地坐車到山上，覺得愈來愈涼。",
  "stem": "山地和平地比，山地的氣溫通常怎麼樣？",
  "options": [
   "比較低",
   "比較高",
   "完全一樣"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "opposite",
   "all-same"
  ],
  "option_why": [
   "",
   "說反了，愈往山上通常愈涼。",
   "阿咕感覺到山上比較涼，不一樣。"
  ],
  "hints": [
   "第1層：阿咕覺得山上怎麼樣？",
   "第2層：從平地到山上，外套會穿上還是脫掉？",
   "第3層：「涼」表示溫度高還是低？"
  ],
  "explanation": "山地的氣溫通常比平地低，所以夏天很多人到山上避暑。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1022-012",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元 家鄉的地形與氣候",
  "lesson": "2-2 千變萬化的氣候",
  "node": 1022,
  "source_ref": "翰林 四上 社會 2-2 千變萬化的氣候（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 1b-Ⅱ-1",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-climate-terrain",
  "variant_group": "SO4-climate-terrain",
  "level": 2,
  "type": "multi",
  "scene": "夏天好熱，阿咕家想找消暑的好方法。",
  "stem": "下面哪些是夏天消暑的方法？（可以選不只一個）",
  "options": [
   "中午在大太陽下跑步",
   "到山上避暑",
   "在大人陪同下到海邊玩水",
   "穿厚厚的外套"
  ],
  "answer": [
   1,
   2
  ],
  "option_tags": [
   "hotter",
   "ok",
   "ok",
   "hotter"
  ],
  "option_why": [
   "中午大太陽下跑步會更熱，容易中暑。",
   "",
   "",
   "穿厚外套會更熱。"
  ],
  "hints": [
   "第1層：消暑就是讓身體涼快一點。",
   "第2層：山上和平地，哪裡比較涼？",
   "第3層：哪些做法會讓人更熱？"
  ],
  "explanation": "山上氣溫比較低，可以避暑；在大人陪同下到海邊玩水也能消暑。大太陽下跑步、穿厚外套只會更熱。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1022-013",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元 家鄉的地形與氣候",
  "lesson": "2-2 千變萬化的氣候",
  "node": 1022,
  "source_ref": "翰林 四上 社會 2-2 千變萬化的氣候（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 1b-Ⅱ-1",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-climate-terrain",
  "variant_group": "SO4-climate-terrain",
  "level": 3,
  "type": "choice",
  "scene": "阿咕比較山地和平地的氣候資料。",
  "stem": "山地和平地比，哪一個說法正確？",
  "options": [
   "山地和平地完全一樣",
   "山地雨量較少，氣溫較高",
   "山地雨量較少，氣溫較低",
   "山地雨量較多，氣溫較低"
  ],
  "answer": 3,
  "option_tags": [
   "all-same",
   "both-swap",
   "rain-swap",
   "ok"
  ],
  "option_why": [
   "地形不同，氣候也不同。",
   "兩個都說反了。",
   "氣溫對了，但山地雨量比較多。",
   ""
  ],
  "hints": [
   "第1層：先想氣溫：山上涼還是熱？",
   "第2層：再想雨量：山上常常起霧、下雨嗎？",
   "第3層：氣溫和雨量兩個都要對。"
  ],
  "explanation": "地形會影響氣候：山地的雨量比較多、氣溫比較低；平地的氣溫比較高。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1022-014",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元 家鄉的地形與氣候",
  "lesson": "2-2 千變萬化的氣候",
  "node": 1022,
  "source_ref": "翰林 四上 社會 2-2 千變萬化的氣候（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1b-Ⅱ-1",
   "社會 Ab-Ⅱ-1",
   "社會 Ab-Ⅱ-2"
  ],
  "explain_status": "secondary",
  "beyond_curriculum": false,
  "concept": "SO4-climate-life",
  "variant_group": "SO4-climate-life",
  "level": 2,
  "type": "choice",
  "scene": "新竹每年十月到隔年二月，常吹來自北方的乾冷強風。",
  "stem": "新竹人利用這種乾冷的風，做出哪一種有名的食物？",
  "options": [
   "烏魚子",
   "芒果乾",
   "米粉",
   "鳳梨酥"
  ],
  "answer": 2,
  "option_tags": [
   "place-swap",
   "place-swap",
   "ok",
   "place-swap"
  ],
  "option_why": [
   "烏魚子不是靠新竹的乾冷風做的。",
   "芒果是臺南等南部溫暖地區的特產。",
   "",
   "鳳梨酥不是靠吹風晒乾做的。"
  ],
  "hints": [
   "第1層：乾冷的風適合把東西晒乾、吹乾。",
   "第2層：這種食物是細細長長的。",
   "第3層：新竹的特產是什麼？"
  ],
  "explanation": "新竹秋冬吹乾冷的北風，適合晒米粉，所以新竹以米粉聞名，這是氣候影響生活的例子。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1022-015",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元 家鄉的地形與氣候",
  "lesson": "2-2 千變萬化的氣候",
  "node": 1022,
  "source_ref": "翰林 四上 社會 2-2 千變萬化的氣候（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1b-Ⅱ-1",
   "社會 Ab-Ⅱ-1",
   "社會 Ab-Ⅱ-2"
  ],
  "explain_status": "secondary",
  "beyond_curriculum": false,
  "concept": "SO4-climate-life",
  "variant_group": "SO4-climate-life",
  "level": 1,
  "type": "choice",
  "scene": "臺南的氣候溫暖，夏天到處都是黃澄澄的水果。",
  "stem": "臺南溫暖的氣候，適合種出哪一種有名的水果？",
  "options": [
   "芒果",
   "蘋果",
   "水蜜桃"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "cool-fruit",
   "cool-fruit"
  ],
  "option_why": [
   "",
   "蘋果適合涼爽的地方，臺灣多種在高山。",
   "水蜜桃適合涼爽的高山，不是臺南平地。"
  ],
  "hints": [
   "第1層：題目說臺南很溫暖。",
   "第2層：這種水果夏天盛產，黃黃的。",
   "第3層：喜歡溫暖氣候的水果。"
  ],
  "explanation": "臺南氣候溫暖，盛產芒果；蘋果、水蜜桃喜歡涼爽的氣候，臺灣多種在高山上。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1022-016",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元 家鄉的地形與氣候",
  "lesson": "2-2 千變萬化的氣候",
  "node": 1022,
  "source_ref": "翰林 四上 社會 2-2 千變萬化的氣候（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1b-Ⅱ-1",
   "社會 Ab-Ⅱ-1",
   "社會 Ab-Ⅱ-2"
  ],
  "explain_status": "secondary",
  "beyond_curriculum": false,
  "concept": "SO4-climate-life",
  "variant_group": "SO4-climate-life",
  "level": 3,
  "type": "choice",
  "scene": "很多遊客一年四季都到屏東的墾丁玩。",
  "stem": "墾丁成為度假勝地，和它的哪一種氣候特色最有關係？",
  "options": [
   "颱風一年到頭都會來",
   "冬天很冷，常下雪",
   "整年都在下梅雨",
   "一年四季陽光普照"
  ],
  "answer": 3,
  "option_tags": [
   "typhoon-misuse",
   "wrong-climate",
   "saying-misuse",
   "ok"
  ],
  "option_why": [
   "颱風大多在七到九月，不是整年。",
   "墾丁在臺灣南部，冬天很溫暖不下雪。",
   "梅雨只在五、六月，不是整年。",
   ""
  ],
  "hints": [
   "第1層：墾丁在臺灣最南邊。",
   "第2層：遊客喜歡去海邊玩。",
   "第3層：去海邊玩需要什麼樣的天氣？"
  ],
  "explanation": "墾丁在臺灣南部，四季陽光普照，很適合海邊活動，所以成為度假勝地。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1022-017",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元 家鄉的地形與氣候",
  "lesson": "2-2 千變萬化的氣候",
  "node": 1022,
  "source_ref": "翰林 四上 社會 2-2 千變萬化的氣候（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 3b-Ⅱ-1",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-climate-data",
  "variant_group": "SO4-climate-data",
  "level": 2,
  "type": "choice",
  "scene": "阿咕想知道基隆過去 30 年的平均雨量。",
  "stem": "要查這種長時間的氣候資料，哪裡最適合？",
  "options": [
   "同學的猜測",
   "中央氣象署的統計",
   "漫畫書裡的故事",
   "今天的天氣預報"
  ],
  "answer": 1,
  "option_tags": [
   "unreliable",
   "ok",
   "unreliable",
   "short-term"
  ],
  "option_why": [
   "猜測沒有根據，不能當資料。",
   "",
   "漫畫書裡的故事不是氣象資料。",
   "天氣預報只說今天，不是 30 年。"
  ],
  "hints": [
   "第1層：要可靠、有長期紀錄的資料。",
   "第2層：哪個單位專門觀測天氣？",
   "第3層：今天的預報，查得到三十年前的資料嗎？"
  ],
  "explanation": "中央氣象署把氣象觀測站的資料長時間統計，可以查到家鄉的平均雨量、氣溫等氣候資料。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1022-018",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元 家鄉的地形與氣候",
  "lesson": "2-2 千變萬化的氣候",
  "node": 1022,
  "source_ref": "翰林 四上 社會 2-2 千變萬化的氣候（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 3b-Ⅱ-1",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "secondary",
  "beyond_curriculum": false,
  "concept": "SO4-climate-data",
  "variant_group": "SO4-climate-data",
  "level": 3,
  "type": "choice",
  "scene": "以前沒有氣象署，先民也想知道什麼時候該播種、什麼時候有魚。",
  "stem": "先民把氣候特徵、農耕經驗和魚群出現的時期，記在哪裡？",
  "options": [
   "電子地圖",
   "氣象觀測站",
   "農民曆",
   "學校課表"
  ],
  "answer": 2,
  "option_tags": [
   "modern-tool",
   "modern-tool",
   "ok",
   "unrelated"
  ],
  "option_why": [
   "電子地圖是現代查路線的工具。",
   "氣象觀測站是現在測量天氣的地方。",
   "",
   "課表記的是上課時間。"
  ],
  "hints": [
   "第1層：這是過去的人用的。",
   "第2層：裡面有很多和農耕有關的資訊。",
   "第3層：氣象觀測站、電子地圖是以前就有的嗎？"
  ],
  "explanation": "過去先民把氣候特徵、農耕經驗與魚群出現時期記在農民曆，作為生活參考；現在則多用氣象觀測站的數據。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1022-019",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元 家鄉的地形與氣候",
  "lesson": "2-2 千變萬化的氣候",
  "node": 1022,
  "source_ref": "翰林 四上 社會 2-2 千變萬化的氣候（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 3b-Ⅱ-1",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-climate-data",
  "variant_group": "SO4-climate-data",
  "level": 1,
  "type": "choice",
  "scene": "學校旁邊有一個白色的百葉箱和雨量筒。",
  "stem": "專門測量氣溫、雨量等天氣數據的地方叫什麼？",
  "options": [
   "圖書館",
   "消防局",
   "郵局",
   "氣象觀測站"
  ],
  "answer": 3,
  "option_tags": [
   "unrelated",
   "unrelated",
   "unrelated",
   "ok"
  ],
  "option_why": [
   "圖書館是借書、看書的地方。",
   "消防局是救火、救護的地方。",
   "郵局是寄信、寄包裹的地方。",
   ""
  ],
  "hints": [
   "第1層：題目說的是「測量天氣」。",
   "第2層：這個地方會把天氣數據長時間記錄下來。",
   "第3層：想一想每個地方做什麼，哪一個會量氣溫？"
  ],
  "explanation": "氣象觀測站會測量氣溫、雨量等天氣數據，長時間累積後就能了解一個地方的氣候。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1022-020",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元 家鄉的地形與氣候",
  "lesson": "2-2 千變萬化的氣候",
  "node": 1022,
  "source_ref": "翰林 四上 社會 2-2 千變萬化的氣候（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-climate-saying",
  "variant_group": "SO4-climate-saying",
  "level": 4,
  "type": "order",
  "scene": "阿咕要做一張「臺灣一年的氣候小月曆」，從春天排到冬天。",
  "stem": "把下面三件事，依照一年中發生的先後排好。",
  "options": [
   "颱風最多的時候",
   "梅雨綿綿的時候",
   "新竹開始吹乾冷北風、晒米粉的時候"
  ],
  "answer": [
   1,
   0,
   2
  ],
  "option_tags": null,
  "option_why": null,
  "hints": [
   "第1層：先想一想三件事各在幾月。",
   "第2層：梅雨和颱風，哪一個比較早？",
   "第3層：新竹晒米粉要吹乾冷的北風，是秋冬還是夏天？"
  ],
  "explanation": "梅雨在五、六月，颱風最多在八月，新竹從十月開始吹乾冷的北風、晒米粉。所以順序是：梅雨→颱風最多→新竹晒米粉。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1022-021",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元 家鄉的地形與氣候",
  "lesson": "2-2 千變萬化的氣候",
  "node": 1022,
  "source_ref": "翰林 四上 社會 2-2 千變萬化的氣候（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 3b-Ⅱ-2",
   "社會 1b-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-climate-chart",
  "variant_group": "SO4-typhoon-chart",
  "level": 4,
  "type": "multi",
  "scene": "氣象署統計 1911–2025 年侵臺颱風：6 月 25 個、7 月 99 個、8 月 109 個、9 月 93 個、10 月 33 個。",
  "stem": "根據這些資料，哪些說法正確？（可以選不只一個）",
  "options": [
   "10 月比 6 月少",
   "8 月的侵臺颱風最多",
   "颱風只會在 8 月來",
   "7 到 9 月比較多，是颱風季"
  ],
  "answer": [
   1,
   3
  ],
  "option_tags": [
   "misread",
   "ok",
   "overgeneralize",
   "ok"
  ],
  "option_why": [
   "10 月 33 個，比 6 月 25 個多。",
   "",
   "6、7、9、10 月也有颱風。",
   ""
  ],
  "hints": [
   "第1層：先找出最大的數字。",
   "第2層：把 7、8、9 月和 6、10 月比一比，差很多嗎？",
   "第3層：比一比 33 和 25。"
  ],
  "explanation": "8 月 109 個最多；7 到 9 月都很多，所以是颱風季；10 月 33 個比 6 月 25 個多；其他月份也有颱風。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1022-022",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元 家鄉的地形與氣候",
  "lesson": "2-2 千變萬化的氣候",
  "node": 1022,
  "source_ref": "翰林 四上 社會 2-2 千變萬化的氣候（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-3",
   "社會 1b-Ⅱ-1",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-climate-ns",
  "variant_group": "SO4-climate-ns",
  "level": 4,
  "type": "choice",
  "scene": "阿咕冬天住在基隆，幾乎天天下雨；寒假到屏東找表哥，卻是大晴天。",
  "stem": "這個經驗最能說明哪一件事？",
  "options": [
   "冬天北部比南部多雨",
   "基隆的人喜歡下雨",
   "屏東的天空沒有雲",
   "這只是運氣好"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "irrelevant",
   "overgeneralize",
   "chance"
  ],
  "option_why": [
   "",
   "下不下雨和人喜不喜歡沒有關係。",
   "屏東也會有雲、會下雨。",
   "多年資料都顯示冬天北部比南部多雨。"
  ],
  "hints": [
   "第1層：基隆在北部，屏東在南部。",
   "第2層：季節是冬天。",
   "第3層：想想冬天南北部的氣候差異。"
  ],
  "explanation": "冬天時臺灣北部雨量比南部多、氣溫比較低，所以基隆常下雨、屏東常是晴天。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 }
];
