/*
 * 勇者大冒險II — 第 9 章（台南市）戰鬥草稿資料：怪物 9 隻、野怪配置 7 張圖、題目 95 題
 * 由 tools/build_chapter_battle.js 產生。來源：tools/chapters/ch09_battle.js、地圖白模與審查後題庫。
 * 請勿手動修改。怪物的圖暫借現有資產（draft_art）。
 */
window.MONSTERS_C09_DRAFT = {
 "c09_lagoonbreeze": {
  "kind": "wild",
  "boss": false,
  "subject": null,
  "name": "鹹鹹潟湖風",
  "sprite": "mon_c09_lagoonbreeze",
  "cat": "在地自然系",
  "elem": "風",
  "tpl": "飄浮",
  "level": 26,
  "hp": 60,
  "atk": 25,
  "pdef": 17,
  "mdef": 44,
  "agi": 44,
  "exp": 22,
  "gold": 10,
  "six": {
   "STR": 25,
   "VIT": 34,
   "AGI": 44,
   "INT": 25,
   "SPI": 88,
   "LUK": 29
  },
  "stars": [
   1,
   2
  ],
  "skill": {
   "name": "鹽霧撲面",
   "rate": 0.2,
   "act": "風帶一抖，捲起一陣帶鹽粒的白霧撲過來",
   "kind": "magic",
   "hit": 0.3
  },
  "drops": [
   {
    "item": "c09_potion",
    "rate": 0.03
   }
  ],
  "desc": "帶著鹽粒的潟湖海風",
  "wake": "風停了，鹽粒落回堤岸上，閃一下。",
  "draft_art": true,
  "draft_art_from": "mon_c09_lagoonbreeze",
  "q_nodes": [
   "數學-1080",
   "自然-1041",
   "社會-1051",
   "國語-1041"
  ]
 },
 "c09_airroot": {
  "kind": "wild",
  "boss": false,
  "subject": null,
  "name": "晃晃榕樹氣根",
  "sprite": "mon_c09_airroot",
  "cat": "在地自然系",
  "elem": "木",
  "tpl": "快腳",
  "level": 27,
  "hp": 58,
  "atk": 27,
  "pdef": 24,
  "mdef": 24,
  "agi": 57,
  "exp": 23,
  "gold": 11,
  "six": {
   "STR": 27,
   "VIT": 48,
   "AGI": 57,
   "INT": 27,
   "SPI": 48,
   "LUK": 29
  },
  "stars": [
   1,
   2
  ],
  "skill": {
   "name": "氣根盪鞦韆",
   "rate": 0.2,
   "act": "一束氣根往後盪高，再盪回來掃過腳邊",
   "kind": "phys",
   "hit": 0.1
  },
  "drops": [
   {
    "item": "c09_potion",
    "rate": 0.03
   }
  ],
  "desc": "在紅磚牆邊晃來晃去的氣根",
  "wake": "氣根慢慢垂下來，貼回紅磚牆，不動了。",
  "draft_art": true,
  "draft_art_from": "mon_c09_airroot",
  "q_nodes": [
   "數學-1080",
   "自然-1041",
   "社會-1051",
   "國語-1041"
  ]
 },
 "c09_saltblock": {
  "kind": "wild",
  "boss": false,
  "subject": null,
  "name": "滾滾鹽山塊",
  "sprite": "mon_c09_saltblock",
  "cat": "在地自然系",
  "elem": "土",
  "tpl": "大塊頭",
  "level": 28,
  "hp": 108,
  "atk": 32,
  "pdef": 31,
  "mdef": 25,
  "agi": 30,
  "exp": 25,
  "gold": 11,
  "six": {
   "STR": 32,
   "VIT": 62,
   "AGI": 30,
   "INT": 32,
   "SPI": 50,
   "LUK": 30
  },
  "stars": [
   1,
   3
  ],
  "skill": {
   "name": "鹽粒滾滾",
   "rate": 0.2,
   "act": "縮成一團往前滾，一路撒下亮晶晶的鹽粒",
   "kind": "phys",
   "hit": 0.1
  },
  "drops": [
   {
    "item": "c09_potion",
    "rate": 0.03
   }
  ],
  "desc": "會滾來滾去的一大塊鹽",
  "wake": "散成一小堆鹽，木耙倒在旁邊。",
  "draft_art": true,
  "draft_art_from": "mon_c09_saltblock",
  "q_nodes": [
   "數學-1080",
   "自然-1041",
   "社會-1051",
   "國語-1041"
  ]
 },
 "c09_mirage": {
  "kind": "wild",
  "boss": false,
  "subject": null,
  "name": "滑溜溜熱蜃影",
  "sprite": "mon_c09_mirage",
  "cat": "在地自然系",
  "elem": "火",
  "tpl": "均衡",
  "level": 29,
  "hp": 79,
  "atk": 29,
  "pdef": 32,
  "mdef": 32,
  "agi": 45,
  "exp": 27,
  "gold": 12,
  "six": {
   "STR": 29,
   "VIT": 64,
   "AGI": 45,
   "INT": 29,
   "SPI": 64,
   "LUK": 31
  },
  "stars": [
   1,
   3
  ],
  "skill": {
   "name": "熱浪晃眼",
   "rate": 0.2,
   "act": "地上的反光一下子變大，熱空氣扭得人看不清楚",
   "kind": "magic",
   "hit": 0.3
  },
  "drops": [
   {
    "item": "c09_potion",
    "rate": 0.03
   }
  ],
  "desc": "看起來像一攤水的熱空氣",
  "wake": "一陣涼風吹過，地上那攤「水」不見了。",
  "draft_art": true,
  "draft_art_from": "mon_c09_mirage",
  "q_nodes": [
   "數學-1080",
   "自然-1041",
   "社會-1051",
   "國語-1041"
  ]
 },
 "c09_gaugefloat": {
  "kind": "wild",
  "boss": false,
  "subject": null,
  "name": "發條水位浮標",
  "sprite": "mon_c09_gaugefloat",
  "cat": "發條機關",
  "elem": "水",
  "tpl": "硬殼",
  "level": 30,
  "hp": 93,
  "atk": 27,
  "pdef": 53,
  "mdef": 20,
  "agi": 35,
  "exp": 28,
  "gold": 12,
  "six": {
   "STR": 27,
   "VIT": 106,
   "AGI": 35,
   "INT": 27,
   "SPI": 40,
   "LUK": 32
  },
  "stars": [
   1,
   3
  ],
  "skill": {
   "name": "水位警報",
   "rate": 0.2,
   "act": "頂上小燈從綠跳到紅，嗶嗶叫著噴出一小道水",
   "kind": "phys",
   "hit": 0.1
  },
  "drops": [
   {
    "item": "c09_potion",
    "rate": 0.05
   }
  ],
  "desc": "會嗶嗶叫的發條浮標",
  "wake": "發條鬆了，小燈熄掉，掉出一顆刻度齒輪。",
  "draft_art": true,
  "draft_art_from": "mon_c09_gaugefloat",
  "q_nodes": [
   "數學-1080",
   "自然-1041",
   "社會-1051",
   "國語-1041"
  ]
 },
 "c09_e_valve": {
  "name": "發條大閥門轉轉號（精英）",
  "short_name": "轉轉號",
  "sprite": "mon_c09_valve",
  "kind": "elite",
  "boss": false,
  "subject": null,
  "cat": "發條機關",
  "elem": "金",
  "tpl": "發條機關",
  "escort": "c09_gaugefloat",
  "level": 31,
  "hp": 276,
  "atk": 42,
  "pdef": 44,
  "mdef": 34,
  "agi": 41,
  "exp": 122,
  "gold": 52,
  "six": {
   "STR": 42,
   "VIT": 88,
   "AGI": 41,
   "INT": 42,
   "SPI": 68,
   "LUK": 33
  },
  "stars": [
   2,
   2
  ],
  "skill": {
   "name": "閥門水柱",
   "rate": 0.3,
   "act": "大轉盤咕嚕嚕一轉，噴出一道水柱打在地上",
   "kind": "magic",
   "hit": 0.4
  },
  "drops": [
   {
    "item": "c09_potion",
    "rate": 0.5
   },
   {
    "item": "c09_candy",
    "rate": 0.2
   }
  ],
  "desc": "擋在走廊上的發條大閥門",
  "wake": "發條快轉完了，掉出一顆小齒輪。",
  "draft_art": true,
  "draft_art_from": "mon_c09_valve",
  "q_nodes": [
   "數學-1080",
   "自然-1041",
   "社會-1051",
   "國語-1041"
  ]
 },
 "c09_m_meter": {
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
  "name": "發條量水錶咕嘟號（迷宮小頭目）",
  "short_name": "咕嘟號",
  "sprite": "boss_c09_meter",
  "kind": "mboss",
  "cat": "發條機關",
  "elem": "光",
  "phase_q": 3,
  "dialog_before": "D_C09_AD_MBOSS",
  "dialog_after": "D_C09_AD_MBOSS_WIN",
  "level": 31,
  "hp": 545,
  "atk": 40,
  "pdef": 34,
  "mdef": 34,
  "agi": 48,
  "exp": 304,
  "gold": 130,
  "six": {
   "STR": 40,
   "VIT": 68,
   "AGI": 48,
   "INT": 40,
   "SPI": 68,
   "LUK": 33
  },
  "stars": [
   2,
   3
  ],
  "skill": {
   "name": "指針亂轉",
   "rate": 0.35,
   "act": "錶面燈一閃一閃，指針轉成一圈光，晃得人眼花",
   "kind": "magic",
   "hit": 0.5
  },
  "desc": "指針亂轉的發條大水錶",
  "wake": "發條快轉完了，指針越晃越慢。",
  "draft_art": true,
  "draft_art_from": "boss_c09_meter",
  "q_nodes": [
   "數學-1080",
   "自然-1041",
   "社會-1051",
   "國語-1041"
  ]
 },
 "b09_potter": {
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
  "name": "交趾陶匠人（怪盜變裝）",
  "short_name": "交趾陶匠人",
  "sprite": "boss_b09_potter",
  "kind": "tboss1",
  "cat": "怪盜",
  "elem": "火",
  "phase_q": 2,
  "next_stage": "b09_chanchan",
  "heal_before": true,
  "dialog_before": "D_C09_BOSS_1A",
  "dialog_after": "D_C09_BOSS_1B",
  "dialog_retry": "D_C09_BOSS_1_RETRY",
  "level": 31,
  "hp": 436,
  "atk": 38,
  "pdef": 34,
  "mdef": 34,
  "agi": 48,
  "exp": 304,
  "gold": 130,
  "six": {
   "STR": 38,
   "VIT": 68,
   "AGI": 48,
   "INT": 38,
   "SPI": 68,
   "LUK": 33
  },
  "stars": [
   2,
   3
  ],
  "skill": {
   "name": "釉彩亂刷",
   "rate": 0.35,
   "act": "刷子沾滿亮亮的釉彩，唰唰唰亂刷一通，再甩出一團軟陶土",
   "kind": "magic",
   "hit": 0.5
  },
  "desc": "假扮成匠人的怪盜",
  "wake": "匠人嚇了一跳，手上的陶土掉到地上。",
  "draft_art": true,
  "draft_art_from": "boss_b09_potter",
  "q_nodes": [
   "數學-1080",
   "自然-1041",
   "社會-1051",
   "國語-1041"
  ]
 },
 "b09_chanchan": {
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
  "name": "發條榕根章魚纏纏號",
  "short_name": "纏纏號",
  "sprite": "boss_b09_chanchan",
  "kind": "tboss2",
  "cat": "發條機關",
  "elem": "土",
  "stage": 2,
  "phase_q": 2,
  "dialog_after": "D_C09_BOSS_2_WIN",
  "level": 32,
  "hp": 558,
  "atk": 40,
  "pdef": 35,
  "mdef": 35,
  "agi": 49,
  "exp": 326,
  "gold": 136,
  "six": {
   "STR": 40,
   "VIT": 70,
   "AGI": 49,
   "INT": 40,
   "SPI": 70,
   "LUK": 34
  },
  "stars": [
   2,
   3
  ],
  "skill": {
   "name": "樹根纏纏",
   "rate": 0.35,
   "act": "八條樹根鐵管從地面竄出，把腳邊纏住",
   "kind": "phys",
   "hit": 0.3
  },
  "desc": "觸手像榕樹根的發條章魚",
  "wake": "發條快轉完了，觸手越動越慢。",
  "draft_art": true,
  "draft_art_from": "boss_b09_chanchan",
  "q_nodes": [
   "數學-1080",
   "自然-1041",
   "社會-1051",
   "國語-1041"
  ]
 }
};
window.ITEMS_C09_DRAFT = {
 "c09_potion": {
  "name": "回復藥",
  "sprite": "item_herb",
  "price": 56,
  "kind": "consumable",
  "effect": {
   "hp": 87
  },
  "desc": "回復 87 點體力。"
 },
 "c09_candy": {
  "name": "提神糖",
  "sprite": "item_c01_candy",
  "price": 56,
  "kind": "consumable",
  "effect": {
   "mp": 23
  },
  "desc": "回復 23 點魔力。"
 },
 "c09_meibu": {
  "name": "碗粿",
  "sprite": "item_c01_cake",
  "price": 113,
  "kind": "consumable",
  "effect": {
   "hp": 149
  },
  "desc": "回復 149 點體力。"
 },
 "c09_halfpotion": {
  "name": "小瓶回復藥",
  "sprite": "item_c01_detox",
  "price": 31,
  "kind": "consumable",
  "effect": {
   "hp": 43
  },
  "desc": "回復 43 點體力。"
 },
 "c09_smoke": {
  "name": "煙霧彈",
  "sprite": "item_c01_smoke",
  "price": 28,
  "kind": "consumable",
  "effect": {
   "flee": true,
   "no_boss": true
  },
  "desc": "一般戰鬥一定能逃走，頭目戰不能用。"
 },
 "c09_sword": {
  "name": "紅磚紋長劍",
  "sprite": "item_steel_sword",
  "fam": "sword",
  "jobs": [
   "swordsman"
  ],
  "price": 1190,
  "kind": "weapon",
  "atk": 18,
  "def": 0,
  "mp": 0,
  "desc": "紅磚紋長劍，攻擊 +18。"
 },
 "c09_axe": {
  "name": "曬鹽大木耙",
  "sprite": "item_anchor_axe",
  "fam": "axe",
  "jobs": [
   "swordsman",
   "sailor"
  ],
  "price": 1190,
  "kind": "weapon",
  "atk": 18,
  "def": 0,
  "mp": 0,
  "desc": "曬鹽大木耙，攻擊 +18。"
 },
 "c09_gloves": {
  "name": "榕樹皮拳套",
  "sprite": "item_gloves",
  "fam": "fist",
  "jobs": [
   "fighter"
  ],
  "price": 1190,
  "kind": "weapon",
  "atk": 18,
  "def": 0,
  "mp": 0,
  "desc": "榕樹皮拳套，攻擊 +18。"
 },
 "c09_staff": {
  "name": "木棉花木杖",
  "sprite": "item_staff",
  "fam": "staff",
  "jobs": [
   "mage",
   "priest"
  ],
  "price": 1190,
  "kind": "weapon",
  "atk": 14,
  "def": 0,
  "mp": 14,
  "desc": "木棉花木杖，攻擊 +14、魔力 +14。"
 },
 "c09_bow": {
  "name": "鳳凰木短弓",
  "sprite": "item_bow",
  "fam": "dagger",
  "jobs": [
   "dancer",
   "archer",
   "merchant"
  ],
  "price": 1190,
  "kind": "weapon",
  "atk": 18,
  "def": 0,
  "mp": 0,
  "desc": "鳳凰木短弓，攻擊 +18。"
 },
 "c09_clapper": {
  "name": "傳聲竹筒",
  "sprite": "item_clapper",
  "fam": "perform",
  "jobs": [
   "dancer",
   "bard",
   "jester"
  ],
  "price": 1190,
  "kind": "weapon",
  "atk": 18,
  "def": 0,
  "mp": 0,
  "desc": "傳聲竹筒，攻擊 +18。"
 },
 "c09_ropewhip": {
  "name": "氣根繩鞭",
  "sprite": "item_whip",
  "fam": "whip",
  "jobs": [
   "shepherd",
   "tamer"
  ],
  "price": 1190,
  "kind": "weapon",
  "atk": 18,
  "def": 0,
  "mp": 0,
  "desc": "氣根繩鞭，攻擊 +18。"
 },
 "c09_dart": {
  "name": "鹽晶飛鏢",
  "sprite": "item_c01_dart_rope",
  "fam": "knife",
  "jobs": [
   "thief"
  ],
  "price": 1190,
  "kind": "weapon",
  "atk": 18,
  "def": 0,
  "mp": 0,
  "desc": "鹽晶飛鏢，攻擊 +18。"
 },
 "c09_heavy": {
  "name": "水道鑄鐵鎧",
  "sprite": "item_heavy_armor",
  "fam": "heavy",
  "jobs": [
   "swordsman",
   "sailor"
  ],
  "price": 950,
  "kind": "armor",
  "atk": 0,
  "def": 11,
  "mdef": 0,
  "mp": 0,
  "desc": "水道鑄鐵鎧，物防 +11。"
 },
 "c09_light": {
  "name": "洋行亞麻背心",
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
  "price": 950,
  "kind": "armor",
  "atk": 0,
  "def": 11,
  "mdef": 0,
  "mp": 0,
  "desc": "洋行亞麻背心，物防 +11。"
 },
 "c09_robe": {
  "name": "運河藍長袍",
  "sprite": "item_robe",
  "fam": "robe",
  "jobs": [
   "mage",
   "priest",
   "bard"
  ],
  "price": 950,
  "kind": "armor",
  "atk": 0,
  "def": 9,
  "mdef": 9,
  "mp": 0,
  "desc": "運河藍長袍，物防 +9、魔防 +9。"
 },
 "c09_oar": {
  "name": "運河小船槳",
  "sprite": "item_starter_stick",
  "fam": "gen",
  "jobs": null,
  "price": 950,
  "kind": "weapon",
  "atk": 14,
  "def": 0,
  "mp": 0,
  "desc": "運河小船槳，攻擊 +14。"
 },
 "c09_hat": {
  "name": "府城小偵探帽",
  "sprite": "item_c01_vest",
  "fam": "gen",
  "jobs": null,
  "price": 760,
  "kind": "armor",
  "atk": 0,
  "def": 9,
  "mdef": 0,
  "mp": 0,
  "desc": "府城小偵探帽，物防 +9。"
 },
 "c09_fine_axe": {
  "name": "曬鹽大木耙・精良",
  "sprite": "item_anchor_axe",
  "fam": "axe",
  "jobs": [
   "swordsman",
   "sailor"
  ],
  "price": 2600,
  "kind": "weapon",
  "atk": 23,
  "def": 0,
  "mp": 0,
  "desc": "曬鹽大木耙・精良，攻擊 +23。"
 },
 "c09_fine_robe": {
  "name": "胭脂紅長袍",
  "sprite": "item_robe",
  "fam": "robe",
  "jobs": [
   "mage",
   "priest",
   "bard"
  ],
  "price": 2100,
  "kind": "armor",
  "atk": 0,
  "def": 12,
  "mdef": 12,
  "mp": 0,
  "desc": "胭脂紅長袍，物防 +12、魔防 +12。"
 }
};
window.ITEM_ON_GET_C09_DRAFT = {};
window.SPAWNS_C09_DRAFT = {
 "A02": [
  {
   "monster": "c09_airroot",
   "count": 2,
   "area": [
    2,
    21,
    22,
    8
   ],
   "note": "運河步道西段（榕樹氣根）"
  },
  {
   "monster": "c09_lagoonbreeze",
   "count": 1,
   "area": [
    38,
    23,
    18,
    6
   ],
   "note": "運河步道東段"
  }
 ],
 "A03": [
  {
   "monster": "b09_potter",
   "count": 1,
   "area": [
    27,
    18,
    1,
    1
   ],
   "boss": true,
   "quest": "Q4_C09_M6",
   "note": "樹屋外廣場（變裝→識破→原裝）",
   "at": {
    "x": 27,
    "y": 18
   },
   "respawn": "never"
  }
 ],
 "A04": [
  {
   "monster": "c09_lagoonbreeze",
   "count": 2,
   "area": [
    7,
    11,
    25,
    6
   ],
   "note": "潟湖岸步道（拉繩外，離平台 1 格以上；S4 打倒的對象）"
  },
  {
   "monster": "c09_saltblock",
   "count": 3,
   "area": [
    7,
    36,
    23,
    10
   ],
   "note": "鹽田（鹽山南邊）"
  }
 ],
 "A05": [
  {
   "monster": "c09_mirage",
   "count": 2,
   "area": [
    8,
    24,
    22,
    7
   ],
   "note": "河床西段（熱浪反光）"
  },
  {
   "monster": "c09_airroot",
   "count": 1,
   "area": [
    39,
    24,
    16,
    7
   ],
   "note": "河床東段"
  }
 ],
 "AD1": [
  {
   "monster": "c09_gaugefloat",
   "count": 3,
   "area": [
    2,
    19,
    18,
    10
   ],
   "note": "舊抽水機房"
  },
  {
   "monster": "c09_gaugefloat",
   "count": 2,
   "area": [
    37,
    19,
    15,
    11
   ],
   "note": "量水室"
  },
  {
   "monster": "c09_e_valve",
   "count": 1,
   "area": [
    53,
    12,
    1,
    1
   ],
   "boss": true,
   "elite": true,
   "note": "東閥門室固定位置（精英＋1 隻 c09_gaugefloat；擋在捲線器前，打倒後才調查得到捲線器）",
   "at": {
    "x": 53,
    "y": 12
   },
   "respawn": "never",
   "group": [
    "c09_gaugefloat"
   ]
  }
 ],
 "AD2": [
  {
   "monster": "c09_gaugefloat",
   "count": 2,
   "area": [
    12,
    16,
    24,
    6
   ],
   "note": "岔路大廳"
  },
  {
   "monster": "c09_m_meter",
   "count": 1,
   "area": [
    8,
    12,
    1,
    1
   ],
   "boss": true,
   "note": "往三池階梯廳的通道（單挑）",
   "at": {
    "x": 8,
    "y": 12
   },
   "respawn": "never"
  }
 ],
 "AS1": [
  {
   "monster": "c09_mirage",
   "count": 1,
   "area": [
    3,
    26,
    11,
    6
   ],
   "note": "野怪① 谷底①（E→J1）"
  },
  {
   "monster": "c09_mirage",
   "count": 1,
   "area": [
    12,
    18,
    12,
    7
   ],
   "note": "野怪② 走廊 2（J1→J2，5 格寬）"
  },
  {
   "monster": "c09_airroot",
   "count": 1,
   "area": [
    22,
    10,
    10,
    6
   ],
   "note": "野怪③ 谷底③（J2→J3）"
  },
  {
   "monster": "c09_mirage",
   "count": 1,
   "area": [
    32,
    1,
    11,
    6
   ],
   "note": "野怪④ 走廊 4（J3→J4，沿刺竹林，6 格寬）"
  }
 ]
};
window.SAFE_ZONES_C09_DRAFT = {
 "A02": [
  [
   2,
   2,
   60,
   15
  ],
  [
   0,
   17,
   64,
   4
  ]
 ],
 "A04": [
  [
   34,
   21,
   3,
   27
  ],
  [
   2,
   17,
   70,
   4
  ],
  [
   34,
   2,
   36,
   15
  ],
  [
   37,
   21,
   33,
   27
  ]
 ],
 "A05": [
  [
   2,
   2,
   60,
   15
  ],
  [
   0,
   17,
   62,
   4
  ],
  [
   2,
   21,
   60,
   3
  ]
 ],
 "AD1": [
  [
   22,
   29,
   14,
   6
  ],
  [
   23,
   13,
   14,
   16
  ],
  [
   2,
   2,
   26,
   11
  ],
  [
   28,
   10,
   20,
   3
  ],
  [
   48,
   4,
   10,
   7
  ]
 ],
 "AD2": [
  [
   19,
   28,
   11,
   6
  ],
  [
   2,
   24,
   10,
   9
  ],
  [
   12,
   29,
   7,
   3
  ],
  [
   2,
   16,
   8,
   6
  ],
  [
   7,
   1,
   41,
   7
  ],
  [
   7,
   8,
   4,
   4
  ],
  [
   7,
   13,
   4,
   3
  ],
  [
   11,
   8,
   37,
   8
  ],
  [
   22,
   22,
   4,
   7
  ]
 ],
 "AS1": [
  [
   1,
   34,
   12,
   7
  ],
  [
   3,
   17,
   9,
   8
  ],
  [
   24,
   16,
   8,
   10
  ],
  [
   22,
   1,
   9,
   9
  ],
  [
   43,
   1,
   12,
   11
  ],
  [
   45,
   12,
   10,
   9
  ],
  [
   2,
   10,
   11,
   8
  ],
  [
   22,
   26,
   10,
   8
  ],
  [
   32,
   15,
   11,
   12
  ],
  [
   10,
   1,
   12,
   5
  ],
  [
   14,
   7,
   8,
   6
  ],
  [
   51,
   20,
   3,
   18
  ],
  [
   13,
   38,
   41,
   3
  ]
 ]
};
window.MAP_PATCH_C09_DRAFT = {
 "A01": {
  "chapter": 9,
  "battle_bg": "town",
  "shop": {
   "x": 28,
   "y": 18,
   "npc": "c09_snack",
   "shop_id": "c09_food_tainan"
  }
 },
 "A02": {
  "chapter": 9,
  "battle_bg": "town"
 },
 "A03": {
  "chapter": 9,
  "battle_bg": "town"
 },
 "A04": {
  "chapter": 9,
  "battle_bg": "harbor"
 },
 "A05": {
  "chapter": 9,
  "battle_bg": "c01_yuanshan"
 },
 "A06": {
  "chapter": 9,
  "battle_bg": "c01_yuanshan"
 },
 "AI1": {
  "chapter": 9,
  "battle_bg": "town",
  "inn": {
   "x": 11,
   "y": 4,
   "npc": "c09_inn",
   "name": "府城旅店",
   "price": 17,
   "freeIfBroke": true
  }
 },
 "AI2": {
  "chapter": 9,
  "battle_bg": "town",
  "shop": {
   "x": 8,
   "y": 6,
   "npc": "c09_shop",
   "shop_id": "c09_item_tainan"
  },
  "extra_shops": [
   {
    "x": 23,
    "y": 6,
    "npc": "c09_smith",
    "shop_id": "c09_gear_tainan"
   }
  ]
 },
 "AI3": {
  "chapter": 9,
  "battle_bg": "town"
 },
 "AI4": {
  "chapter": 9,
  "battle_bg": "town"
 },
 "AD1": {
  "chapter": 9,
  "battle_bg": "c01_tunnel"
 },
 "AD2": {
  "chapter": 9,
  "battle_bg": "c01_tunnel"
 },
 "AS1": {
  "chapter": 9,
  "battle_bg": "c01_yuanshan"
 }
};
window.SHOPS_C09_DRAFT = {
 "c09_food_tainan": {
  "name": "名產攤",
  "items": [
   "c09_meibu"
  ]
 },
 "c09_item_tainan": {
  "name": "道具店",
  "items": [
   "c09_potion",
   "c09_halfpotion",
   "c09_candy",
   "c09_smoke",
   "eraser",
   "guide"
  ],
  "item_overrides": {
   "eraser": {
    "price": 149
   },
   "guide": {
    "price": 187
   }
  }
 },
 "c09_gear_tainan": {
  "name": "武器防具店",
  "items": [
   "c09_sword",
   "c09_axe",
   "c09_gloves",
   "c09_staff",
   "c09_bow",
   "c09_clapper",
   "c09_ropewhip",
   "c09_dart",
   "c09_heavy",
   "c09_light",
   "c09_robe",
   "c09_oar",
   "c09_hat",
   "c09_fine_axe",
   "c09_fine_robe"
  ]
 }
};
window.JOKE_CARDS = Object.assign(window.JOKE_CARDS || {}, {
 "JOKE_C09_1": {
  "q": "一胖一瘦兩個陶偶玩躲貓貓，為什麼一下就被找到？",
  "a": "因為他們一直笑咪咪，笑聲藏不住！",
  "note": "我也藏不住，我太帥了。"
 },
 "JOKE_C09_2": {
  "q": "化石為什麼都不愛動？",
  "a": "因為它躺下去以後，就「石」在起不來了！",
  "note": "我被樹根絆倒，也有點起不來。"
 },
 "JOKE_C09_3": {
  "q": "鹽山為什麼不參加說笑話比賽？",
  "a": "因為大家都「鹹」（嫌）它的笑話太冷！",
  "note": "不准笑！好啦，笑一下下可以。"
 }
});
window.CURRICULUM_C09_DRAFT = {
 "nodes": {
  "數學-1080": {
   "subject": "數學",
   "term": "上",
   "unit": 8,
   "lesson": 0,
   "seq": 1080,
   "label": "第8單元 兩步驟問題與併式（8-1 加與減／8-2 乘除與加減／8-3 乘與除）",
   "codes": [],
   "teach_card": "TC_MA_1080",
   "draft": true
  },
  "自然-1041": {
   "subject": "自然",
   "term": "上",
   "unit": 4,
   "lesson": 1,
   "seq": 1041,
   "label": "4-1 聲音的產生與傳播",
   "codes": [],
   "teach_card": "TC_SC_1041",
   "draft": true
  },
  "社會-1051": {
   "subject": "社會",
   "term": "上",
   "unit": 5,
   "lesson": 1,
   "seq": 1051,
   "label": "5-1 家鄉的傳統節慶",
   "codes": [],
   "teach_card": "TC_SO_1051",
   "draft": true
  },
  "國語-1041": {
   "subject": "國語",
   "term": "上",
   "unit": 4,
   "lesson": 1,
   "seq": 1041,
   "label": "第 10 課〈海中的熱帶雨林〉",
   "codes": [],
   "teach_card": "TC_CH_1041",
   "draft": true
  }
 },
 "route": [
  "A01"
 ],
 "maps": {
  "A01": {
   "add": [
    "數學-1080",
    "自然-1041",
    "社會-1051",
    "國語-1041"
   ]
  }
 },
 "inherit": {
  "A02": "A01",
  "A03": "A01",
  "A04": "A01",
  "A05": "A01",
  "A06": "A01",
  "AI1": "A01",
  "AI2": "A01",
  "AI3": "A01",
  "AI4": "A01",
  "AD1": "A01",
  "AD2": "A01",
  "AS1": "A01"
 }
};
window.TEACH_CARDS_C09_DRAFT = {
 "TC_MA_1080": {
  "node": "數學-1080",
  "title": "第8單元 兩步驟問題與併式（8-1 加與減／8-2 乘除與加減／8-3 乘與除）",
  "example": "20＋3×6：先算 3×6＝18，再算 20＋18＝38。",
  "point": "有加減也有乘除，先算乘除。有括號，就先算括號裡面。",
  "status": "draft"
 },
 "TC_SC_1041": {
  "node": "自然-1041",
  "title": "4-1 聲音的產生與傳播",
  "example": "吹直笛時，笛子裡的空氣振動，就發出聲音。",
  "point": "東西振動才會有聲音。空氣、水和桌子都可以傳聲音。",
  "status": "draft"
 },
 "TC_SO_1051": {
  "node": "社會-1051",
  "title": "5-1 家鄉的傳統節慶",
  "example": "元宵節賞花燈、端午節划龍舟、中秋節賞月吃月餅。",
  "point": "節慶大多和傳說、習俗有關。參觀別人的祭典，要遵守規定、尊重他們。",
  "status": "draft"
 },
 "TC_CH_1041": {
  "node": "國語-1041",
  "title": "第 10 課〈海中的熱帶雨林〉",
  "example": "「音樂」的樂念ㄩㄝˋ，「快樂」的樂念ㄌㄜˋ。",
  "point": "同一個字，意思不同，讀音也可能不同。看部首，就不容易寫錯字。",
  "status": "draft"
 }
};
window.QUESTIONS_C09_DRAFT = [
 {
  "id": "MA-4A-08-101",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "8 兩步驟問題與併式",
  "node": 1080,
  "source_ref": "翰林 四上 數學 第8單元〈兩步驟問題與併式〉8-1 加與減（同主題原創題，非課本題）",
  "curriculum_code": "數學:R-4-1",
  "concept": "MA4-mix-addsub",
  "variant_group": "MA4-08-addsub",
  "level": 1,
  "type": "choice",
  "scene": "阿哲先算 35＋27，再把結果減掉 18。",
  "stem": "把阿哲的兩個步驟寫成一個算式，是哪一個？",
  "options": [
   "35＋27－18",
   "35－27＋18",
   "35＋27＋18",
   "35＋18－27"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "swap-op",
   "all-add",
   "swap-num"
  ],
  "option_why": [
   "",
   "第一步是加 27，不是減 27。",
   "第二步是減 18，不是加 18。",
   "加的是 27、減的是 18，數字放反了。"
  ],
  "hints": [
   "第1層：第一步是哪兩個數相加？",
   "第2層：第二步要減掉哪個數？",
   "第3層：只有加減時由左往右算，照步驟的順序寫。"
  ],
  "explanation": "先算 35＋27＝62，再算 62－18＝44，併成一個算式是 35＋27－18。只有加減時由左往右算。",
  "fictional_numbers": false,
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-08-104",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "8 兩步驟問題與併式",
  "node": 1080,
  "source_ref": "翰林 四上 數學 第8單元〈兩步驟問題與併式〉8-1 加與減（同主題原創題，非課本題）",
  "curriculum_code": "數學:R-4-1",
  "concept": "MA4-mix-addsub",
  "variant_group": "MA4-08-addsub",
  "level": 2,
  "type": "number",
  "scene": "公車上原本有 38 人，到站時下車 15 人，又上車 9 人。",
  "stem": "現在公車上有幾人？",
  "options": [],
  "answer": 32,
  "option_tags": null,
  "option_why": null,
  "unit_label": "人",
  "wrong_why": {
   "14": "上車的 9 人要加回去，不是減掉。",
   "62": "下車的 15 人要減掉，不是加上。"
  },
  "hints": [
   "第1層：下車會讓人數變多還是變少？",
   "第2層：上車會讓人數變多還是變少？",
   "第3層：算完檢查：下車的減掉了、上車的加上了嗎？"
  ],
  "explanation": "38－15＋9＝23＋9＝32（人）。只有加減時由左往右算。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-08-105",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "8 兩步驟問題與併式",
  "node": 1080,
  "source_ref": "翰林 四上 數學 第8單元〈兩步驟問題與併式〉8-1 加與減（同主題原創題，非課本題）",
  "curriculum_code": "數學:R-4-1",
  "concept": "MA4-mix-addsub",
  "variant_group": "MA4-08-addsub",
  "level": 2,
  "type": "choice",
  "scene": "班級書櫃有 120 本書，同學借走 45 本，後來又還回 28 本。",
  "stem": "要算書櫃現在有幾本書，哪一個併式正確？",
  "options": [
   "120－45－28",
   "120－（45＋28）",
   "120－45＋28",
   "120＋45－28"
  ],
  "answer": 2,
  "option_tags": [
   "both-sub",
   "both-sub",
   "ok",
   "swap-op"
  ],
  "option_why": [
   "還回來的 28 本要加，不是減。",
   "還回來的書要加回去，不能和借走的一起減。",
   "",
   "借走的書要減掉，不是加上。"
  ],
  "hints": [
   "第1層：借走書，書會變多還是變少？",
   "第2層：還回書，書會變多還是變少？",
   "第3層：先刪掉一個：還回來的書，要加還是要減？"
  ],
  "explanation": "先減掉借走的 45 本，再加上還回的 28 本：120－45＋28＝75＋28＝103（本）。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-08-103",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "8 兩步驟問題與併式",
  "node": 1080,
  "source_ref": "翰林 四上 數學 第8單元〈兩步驟問題與併式〉8-1 加與減（同主題原創題，非課本題）",
  "curriculum_code": "數學:R-4-1",
  "concept": "MA4-mix-succ-sub",
  "variant_group": "MA4-08-succ",
  "level": 2,
  "type": "choice",
  "scene": "阿咕算 85－26－14 時，想找一個比較好算的寫法。",
  "stem": "哪一個算式的答案和 85－26－14 一樣？",
  "options": [
   "85－26＋14",
   "85＋26－14",
   "85－（26＋14）",
   "85－（26－14）"
  ],
  "answer": 2,
  "option_tags": [
   "sign-flip",
   "sign-flip",
   "ok",
   "bracket-wrong"
  ],
  "option_why": [
   "第二個數也要減掉，不能加。",
   "26 要減掉，不能加。",
   "",
   "連減兩個數，括號裡要相加，不是相減。"
  ],
  "hints": [
   "第1層：連續減掉 26 和 14，一共減掉多少？",
   "第2層：想一想：分兩次拿走，和一次全部拿走，剩下的一樣多嗎？",
   "第3層：先刪掉一個：連續減兩個數，可以改成加嗎？"
  ],
  "explanation": "連續減兩個數，等於一次減掉這兩個數的和：85－26－14＝85－（26＋14）＝85－40＝45。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-08-107",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "8 兩步驟問題與併式",
  "node": 1080,
  "source_ref": "翰林 四上 數學 第8單元〈兩步驟問題與併式〉8-1 加與減（同主題原創題，非課本題）",
  "curriculum_code": "數學:R-4-1",
  "concept": "MA4-mix-succ-sub",
  "variant_group": "MA4-08-succ",
  "level": 3,
  "type": "multi",
  "scene": "老師在黑板寫了 100－37－23，請大家找答案一樣的算式。",
  "stem": "哪些算式的答案和 100－37－23 一樣？（選出所有正確的）",
  "options": [
   "100－（37－23）",
   "100－（37＋23）",
   "100－37＋23",
   "100－23－37"
  ],
  "answer": [
   1,
   3
  ],
  "option_tags": [
   "bracket-wrong",
   "ok",
   "sign-flip",
   "ok"
  ],
  "option_why": [
   "括號裡應該是相加，不是相減。",
   "",
   "23 要減掉，不能加。",
   ""
  ],
  "hints": [
   "第1層：100 一共要減掉哪兩個數？",
   "第2層：先減哪一個數，結果會不會一樣？",
   "第3層：先算出 100－37－23，再把每個算式都算算看。"
  ],
  "explanation": "100－37－23＝40。100－（37＋23）＝40；先減 23 再減 37 也是 40。另外兩個算式都是 86。",
  "fictional_numbers": false,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-08-201",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "8 兩步驟問題與併式",
  "node": 1080,
  "source_ref": "翰林 四上 數學 第8單元〈兩步驟問題與併式〉8-2 乘除與加減（同主題原創題，非課本題）",
  "curriculum_code": "數學:R-4-1",
  "concept": "MA4-mix-order-rule",
  "variant_group": "MA4-08-order",
  "level": 1,
  "type": "choice",
  "scene": "阿哲看到算式 15＋5×4，不確定要先算哪裡。",
  "stem": "「15＋5×4」要先算哪一步？",
  "options": [
   "15＋5",
   "15＋4",
   "15×4",
   "5×4"
  ],
  "answer": 3,
  "option_tags": [
   "left-first",
   "wrong-pair",
   "wrong-pair",
   "ok"
  ],
  "option_why": [
   "有加也有乘時，不是由左往右算。",
   "算式裡沒有 15＋4 這一步。",
   "算式裡沒有 15×4 這一步。",
   ""
  ],
  "hints": [
   "第1層：這個算式有加法，也有乘法。",
   "第2層：加減和乘除在一起時，誰要先算？",
   "第3層：先刪掉一個：算式裡有 15＋4 這一步嗎？"
  ],
  "explanation": "有加減也有乘除時，先乘除後加減，所以先算 5×4＝20，再算 15＋20＝35。",
  "fictional_numbers": false,
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-08-202",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "8 兩步驟問題與併式",
  "node": 1080,
  "source_ref": "翰林 四上 數學 第8單元〈兩步驟問題與併式〉8-2 乘除與加減（同主題原創題，非課本題）",
  "curriculum_code": "數學:R-4-1",
  "concept": "MA4-mix-order-rule",
  "variant_group": "MA4-08-order",
  "level": 1,
  "type": "number",
  "scene": "阿咕要算 15＋5×4。",
  "stem": "15＋5×4＝？",
  "options": [],
  "answer": 35,
  "option_tags": null,
  "option_why": null,
  "wrong_why": {
   "80": "要先算 5×4，不是先算 15＋5。"
  },
  "hints": [
   "第1層：先找出乘法。",
   "第2層：5×4 是多少？",
   "第3層：算完檢查：你是先算乘法嗎？"
  ],
  "explanation": "先乘後加：5×4＝20，15＋20＝35。",
  "fictional_numbers": false,
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-08-208",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "8 兩步驟問題與併式",
  "node": 1080,
  "source_ref": "翰林 四上 數學 第8單元〈兩步驟問題與併式〉8-2 乘除與加減（同主題原創題，非課本題）",
  "curriculum_code": "數學:R-4-1",
  "concept": "MA4-mix-order-rule",
  "variant_group": "MA4-08-order",
  "level": 3,
  "type": "choice",
  "scene": "四個算式的數字都一樣，只是括號和符號不同。",
  "stem": "哪一個算式的答案最大？",
  "options": [
   "40＋20÷4",
   "（40＋20）÷4",
   "40－20÷4",
   "（40－20）÷4"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "bracket-first",
   "sub",
   "bracket-first"
  ],
  "option_why": [
   "",
   "先算括號 60，再除以 4 得 15。",
   "40－5＝35，比 45 小。",
   "先算括號 20，再除以 4 得 5。"
  ],
  "hints": [
   "第1層：沒有括號時，先乘除後加減。",
   "第2層：有括號時，括號裡先算。",
   "第3層：把四個算式都算出來，再比一比大小。"
  ],
  "explanation": "40＋20÷4＝40＋5＝45；（40＋20）÷4＝15；40－20÷4＝35；（40－20）÷4＝5。最大的是 45。",
  "fictional_numbers": false,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-08-203",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "8 兩步驟問題與併式",
  "node": 1080,
  "source_ref": "翰林 四上 數學 第8單元〈兩步驟問題與併式〉8-2 乘除與加減（同主題原創題，非課本題）",
  "curriculum_code": "數學:R-4-1",
  "concept": "MA4-mix-bracket",
  "variant_group": "MA4-08-bracket",
  "level": 2,
  "type": "number",
  "scene": "阿哲在 15＋5×4 加上括號，變成 （15＋5）×4。",
  "stem": "（15＋5）×4＝？",
  "options": [],
  "answer": 80,
  "option_tags": null,
  "option_why": null,
  "wrong_why": {
   "35": "有括號要先算括號裡的 15＋5。"
  },
  "hints": [
   "第1層：算式裡有括號。",
   "第2層：括號裡要先算。",
   "第3層：算完檢查：你有先算括號裡面嗎？"
  ],
  "explanation": "括號先算：15＋5＝20，20×4＝80。加了括號，答案就和 15＋5×4＝35 不一樣。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-08-207",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "8 兩步驟問題與併式",
  "node": 1080,
  "source_ref": "翰林 四上 數學 第8單元〈兩步驟問題與併式〉8-2 乘除與加減（同主題原創題，非課本題）",
  "curriculum_code": "數學:R-4-1",
  "concept": "MA4-mix-bracket",
  "variant_group": "MA4-08-bracket",
  "level": 3,
  "type": "choice",
  "scene": "阿咕有 90 元，買了一個 18 元的鉛筆盒後，把剩下的錢平分給 3 個弟弟妹妹。",
  "stem": "要算每人分到幾元，哪一個併式正確？",
  "options": [
   "（90＋18）÷3",
   "（90－18）÷3",
   "90－18÷3",
   "90÷3－18"
  ],
  "answer": 1,
  "option_tags": [
   "add-confuse",
   "ok",
   "no-bracket",
   "wrong-order"
  ],
  "option_why": [
   "買東西花掉的錢要減掉，不是加上。",
   "",
   "沒有括號會先算 18÷3，變成先平分 18 元。",
   "這是先平分 90 元，再減 18 元。"
  ],
  "hints": [
   "第1層：要平分的是哪些錢？",
   "第2層：剩下的錢要先算出來。",
   "第3層：先刪掉一個：買東西花掉的錢，要加還是要減？"
  ],
  "explanation": "先算剩下的錢 90－18＝72，再平分給 3 人 72÷3＝24（元）。要先算減法，所以加括號：（90－18）÷3。",
  "fictional_numbers": false,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-08-209",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "8 兩步驟問題與併式",
  "node": 1080,
  "source_ref": "翰林 四上 數學 第8單元〈兩步驟問題與併式〉8-2 乘除與加減（同主題原創題，非課本題）",
  "curriculum_code": "數學:R-4-1",
  "concept": "MA4-mix-bracket",
  "variant_group": "MA4-08-bracket",
  "level": 3,
  "type": "order",
  "scene": "三張算式卡：①6×8－3　②6×（8－3）　③（6＋8）×3",
  "stem": "把三張卡片依照答案由小到大排好。",
  "options": [
   "6×8－3",
   "6×（8－3）",
   "（6＋8）×3"
  ],
  "answer": [
   1,
   2,
   0
  ],
  "option_tags": null,
  "option_why": null,
  "hints": [
   "第1層：沒有括號時先乘除後加減；有括號時括號先算。",
   "第2層：先把三個答案都算出來。",
   "第3層：三個都算完，再從最小的排起。"
  ],
  "explanation": "6×8－3＝48－3＝45；6×（8－3）＝6×5＝30；（6＋8）×3＝14×3＝42。由小到大是 30、42、45。",
  "fictional_numbers": false,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-08-205",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "8 兩步驟問題與併式",
  "node": 1080,
  "source_ref": "翰林 四上 數學 第8單元〈兩步驟問題與併式〉8-2 乘除與加減（同主題原創題，非課本題）",
  "curriculum_code": "數學:R-4-1",
  "concept": "MA4-mix-mul-addsub",
  "variant_group": "MA4-08-mul",
  "level": 2,
  "type": "choice",
  "scene": "每盒鉛筆有 12 枝，阿哲買了 3 盒，他原本還有 8 枝鉛筆。",
  "stem": "要算阿哲現在一共有幾枝鉛筆，哪一個併式正確？",
  "options": [
   "12＋3×8",
   "（12＋3）×8",
   "12×3＋8",
   "12×（3＋8）"
  ],
  "answer": 2,
  "option_tags": [
   "num-swap",
   "bracket-wrong",
   "ok",
   "bracket-wrong"
  ],
  "option_why": [
   "3×8 把盒數乘上原本的 8 枝；要算 12 枝乘 3 盒。",
   "盒數和枝數不能先相加。",
   "",
   "這是把 8 也當成盒數，變成 11 盒。"
  ],
  "hints": [
   "第1層：3 盒鉛筆一共有幾枝，要用什麼算？",
   "第2層：再加上原本的鉛筆。",
   "第3層：先刪掉一個：盒數和枝數可以先相加嗎？"
  ],
  "explanation": "3 盒共 12×3＝36 枝，再加原本的 8 枝：12×3＋8＝36＋8＝44（枝）。先乘後加，所以不必加括號。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-08-206",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "8 兩步驟問題與併式",
  "node": 1080,
  "source_ref": "翰林 四上 數學 第8單元〈兩步驟問題與併式〉8-2 乘除與加減（同主題原創題，非課本題）",
  "curriculum_code": "數學:R-4-1",
  "concept": "MA4-mix-mul-addsub",
  "variant_group": "MA4-08-mul",
  "level": 2,
  "type": "number",
  "scene": "媽媽買 4 包餅乾，每包 25 元，付了 200 元。",
  "stem": "店員應該找回多少元？",
  "options": [],
  "answer": 100,
  "option_tags": null,
  "option_why": null,
  "unit_label": "元",
  "wrong_why": {
   "175": "4 包要 25×4 元，不是只付 1 包的錢。",
   "700": "先算 200－25 再乘 4 是錯的，要先算 4 包多少錢。"
  },
  "hints": [
   "第1層：先算 4 包餅乾一共多少元。",
   "第2層：找回的錢＝付的錢－花的錢。",
   "第3層：算完檢查：找回的錢加上花的錢，是不是 200 元？"
  ],
  "explanation": "200－25×4＝200－100＝100（元）。先乘後減。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-08-204",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "8 兩步驟問題與併式",
  "node": 1080,
  "source_ref": "翰林 四上 數學 第8單元〈兩步驟問題與併式〉8-2 乘除與加減（同主題原創題，非課本題）",
  "curriculum_code": "數學:R-4-1",
  "concept": "MA4-mix-div-addsub",
  "variant_group": "MA4-08-div",
  "level": 2,
  "type": "number",
  "scene": "阿咕要算 72－48÷6。",
  "stem": "72－48÷6＝？",
  "options": [],
  "answer": 64,
  "option_tags": null,
  "option_why": null,
  "wrong_why": {
   "4": "要先算 48÷6，不是先算 72－48。"
  },
  "hints": [
   "第1層：算式裡有減法，也有除法。",
   "第2層：先乘除，後加減。",
   "第3層：算完檢查：你是先算除法嗎？"
  ],
  "explanation": "先除後減：48÷6＝8，72－8＝64。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-08-210",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "8 兩步驟問題與併式",
  "node": 1080,
  "source_ref": "翰林 四上 數學 第8單元〈兩步驟問題與併式〉8-2 乘除與加減（同主題原創題，非課本題）",
  "curriculum_code": "數學:R-4-1",
  "concept": "MA4-mix-div-addsub",
  "variant_group": "MA4-08-div",
  "level": 3,
  "type": "number",
  "scene": "一箱蘋果有 48 顆，平分給 6 班。每班分到以後，拿 3 顆送給老師。",
  "stem": "每班還剩下幾顆蘋果？",
  "options": [],
  "answer": 5,
  "option_tags": null,
  "option_why": null,
  "unit_label": "顆",
  "wrong_why": {
   "11": "送給老師的 3 顆要減掉，不是加上。",
   "16": "48÷（6－3） 是錯的，要先算每班分到幾顆。"
  },
  "hints": [
   "第1層：先算每班分到幾顆。",
   "第2層：再把送給老師的減掉。",
   "第3層：算完檢查：每班分到的，有減掉送老師的嗎？"
  ],
  "explanation": "48÷6－3＝8－3＝5（顆）。先除後減，不必加括號。",
  "fictional_numbers": false,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-08-301",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "8 兩步驟問題與併式",
  "node": 1080,
  "source_ref": "翰林 四上 數學 第8單元〈兩步驟問題與併式〉8-3 乘與除（同主題原創題，非課本題）",
  "curriculum_code": "數學:R-4-1",
  "concept": "MA4-mix-muldiv",
  "variant_group": "MA4-08-muldiv-a",
  "level": 2,
  "type": "number",
  "scene": "一盒布丁有 6 個，一箱裝 4 盒，阿哲家買了 3 箱。",
  "stem": "阿哲家一共買了幾個布丁？",
  "options": [],
  "answer": 72,
  "option_tags": null,
  "option_why": null,
  "unit_label": "個",
  "wrong_why": {
   "13": "盒、箱是一組一組的，要用乘法，不是加法。",
   "24": "24 個只是一箱，還要乘 3 箱。"
  },
  "hints": [
   "第1層：一箱有幾個布丁？",
   "第2層：3 箱就是 3 個一箱的量。",
   "第3層：算完檢查：每盒幾個、幾盒、幾箱都用到了嗎？"
  ],
  "explanation": "一箱有 6×4＝24 個，3 箱有 24×3＝72 個。併式 6×4×3＝72（個）。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-08-302",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "8 兩步驟問題與併式",
  "node": 1080,
  "source_ref": "翰林 四上 數學 第8單元〈兩步驟問題與併式〉8-3 乘與除（同主題原創題，非課本題）",
  "curriculum_code": "數學:R-4-1",
  "concept": "MA4-mix-muldiv",
  "variant_group": "MA4-08-muldiv-a",
  "level": 2,
  "type": "choice",
  "scene": "禮堂每排有 8 張椅子，一區有 5 排，一共有 4 區。",
  "stem": "要算禮堂一共有幾張椅子，哪一個併式正確？",
  "options": [
   "8×5＋4",
   "8＋5×4",
   "（8＋5）×4",
   "8×5×4"
  ],
  "answer": 3,
  "option_tags": [
   "add-confuse",
   "add-confuse",
   "add-confuse",
   "ok"
  ],
  "option_why": [
   "4 區要乘 4，不是加 4。",
   "每排 8 張要乘排數，不是加。",
   "椅子數和排數不能相加。",
   ""
  ],
  "hints": [
   "第1層：一區有幾張椅子？",
   "第2層：4 區就是 4 個一區的量。",
   "第3層：先刪掉一個：4 區，要加 4 還是乘 4？"
  ],
  "explanation": "一區有 8×5＝40 張，4 區有 40×4＝160 張。併式 8×5×4＝160（張）。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-08-303",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "8 兩步驟問題與併式",
  "node": 1080,
  "source_ref": "翰林 四上 數學 第8單元〈兩步驟問題與併式〉8-3 乘與除（同主題原創題，非課本題）",
  "curriculum_code": "數學:R-4-1",
  "concept": "MA4-mix-muldiv",
  "variant_group": "MA4-08-muldiv-b",
  "level": 2,
  "type": "number",
  "scene": "阿咕要算 96÷4÷3。",
  "stem": "96÷4÷3＝？",
  "options": [],
  "answer": 8,
  "option_tags": null,
  "option_why": null,
  "wrong_why": {
   "72": "連除時兩次都要除，不能先算 4÷3 或改成乘。"
  },
  "hints": [
   "第1層：只有除法時，由左往右算。",
   "第2層：先算 96÷4。",
   "第3層：算完檢查：答案乘 3、再乘 4，是不是 96？"
  ],
  "explanation": "由左往右：96÷4＝24，24÷3＝8。",
  "fictional_numbers": false,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-08-305",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "8 兩步驟問題與併式",
  "node": 1080,
  "source_ref": "翰林 四上 數學 第8單元〈兩步驟問題與併式〉8-3 乘與除（同主題原創題，非課本題）",
  "curriculum_code": "數學:R-4-1",
  "concept": "MA4-mix-muldiv",
  "variant_group": "MA4-08-muldiv-b",
  "level": 3,
  "type": "number",
  "scene": "每盒巧克力有 24 顆，阿哲買了 3 盒，要平分給 4 個人。",
  "stem": "每人可以分到幾顆巧克力？",
  "options": [],
  "answer": 18,
  "option_tags": null,
  "option_why": null,
  "unit_label": "顆",
  "wrong_why": {
   "2": "24÷（3×4） 把盒數也拿去除，是錯的；要先算一共有幾顆。",
   "72": "72 顆是全部，還要平分給 4 人。"
  },
  "hints": [
   "第1層：先算一共有幾顆巧克力。",
   "第2層：再平分給 4 個人。",
   "第3層：算完檢查：每人分到的乘 4，是不是全部的顆數？"
  ],
  "explanation": "24×3÷4＝72÷4＝18（顆）。只有乘除時由左往右算。",
  "fictional_numbers": false,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-08-306",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "8 兩步驟問題與併式",
  "node": 1080,
  "source_ref": "翰林 四上 數學 第8單元〈兩步驟問題與併式〉8-3 乘與除（同主題原創題，非課本題）",
  "curriculum_code": "數學:R-4-1",
  "concept": "MA4-mix-muldiv",
  "variant_group": "MA4-08-muldiv-b",
  "level": 3,
  "type": "choice",
  "scene": "一包糖果有 6 顆，阿咕買了 8 包，要平分給 12 位同學。",
  "stem": "要算每位同學分到幾顆，哪一個併式正確？",
  "options": [
   "6×8÷12",
   "6×12÷8",
   "12÷6×8",
   "6＋8×12"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "num-swap",
   "num-swap",
   "add-confuse"
  ],
  "option_why": [
   "",
   "這是把 12 當成包數，數字放錯了。",
   "要平分的是糖果，不是把 12 拿去除。",
   "包數和人數不能這樣算。"
  ],
  "hints": [
   "第1層：先算一共有幾顆糖果。",
   "第2層：再把全部的糖果平分給同學。",
   "第3層：先乘再除。"
  ],
  "explanation": "一共有 6×8＝48 顆，平分給 12 人：48÷12＝4（顆）。併式 6×8÷12。",
  "fictional_numbers": false,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-08-304",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "8 兩步驟問題與併式",
  "node": 1080,
  "source_ref": "翰林 四上 數學 第8單元〈兩步驟問題與併式〉8-3 乘與除（同主題原創題，非課本題）",
  "curriculum_code": "數學:R-4-2",
  "concept": "MA4-mix-muldiv-rule",
  "variant_group": "MA4-08-mdrule",
  "level": 3,
  "type": "choice",
  "scene": "阿哲說：「48×2÷6 可以換一個寫法，答案不變。」",
  "stem": "哪一個算式的答案和 48×2÷6 一樣？",
  "options": [
   "48÷2×6",
   "48÷6×2",
   "48×6÷2",
   "48÷6÷2"
  ],
  "answer": 1,
  "option_tags": [
   "swap-wrong",
   "ok",
   "swap-wrong",
   "div-twice"
  ],
  "option_why": [
   "48÷2×6＝24×6＝144，不是 16。",
   "",
   "48×6÷2＝288÷2＝144，不是 16。",
   "48÷6÷2＝8÷2＝4，不是 16。"
  ],
  "hints": [
   "第1層：先算出 48×2÷6 是多少。",
   "第2層：再把每個算式都算算看。",
   "第3層：先刪掉一個：48÷6÷2 會比 16 大還是小？"
  ],
  "explanation": "先乘後除和先除後乘，答案一樣：48×2÷6＝96÷6＝16，48÷6×2＝8×2＝16。",
  "fictional_numbers": false,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-08-308",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "8 兩步驟問題與併式",
  "node": 1080,
  "source_ref": "翰林 四上 數學 第8單元〈兩步驟問題與併式〉8-3 乘與除（同主題原創題，非課本題）",
  "curriculum_code": "數學:R-4-2",
  "concept": "MA4-mix-muldiv-rule",
  "variant_group": "MA4-08-mdrule",
  "level": 3,
  "type": "multi",
  "scene": "老師請大家找出答案是 60 的算式。",
  "stem": "哪些算式的答案是 60？（選出所有正確的）",
  "options": [
   "5×3×4",
   "5＋3×4",
   "5×（3×4）",
   "（5＋3）×4"
  ],
  "answer": [
   0,
   2
  ],
  "option_tags": [
   "ok",
   "add-confuse",
   "ok",
   "add-confuse"
  ],
  "option_why": [
   "",
   "5＋12＝17，不是 60。",
   "",
   "8×4＝32，不是 60。"
  ],
  "hints": [
   "第1層：連乘時，先算哪兩個數，答案會不會改變？",
   "第2層：有加也有乘時，要先乘。",
   "第3層：四個算式都要算，可能不只一個是 60。"
  ],
  "explanation": "5×3×4＝15×4＝60，5×（3×4）＝5×12＝60，連乘可以先算後兩個數。5＋3×4＝17，（5＋3）×4＝32。",
  "fictional_numbers": false,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-08-501",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "8 兩步驟問題與併式",
  "node": 1080,
  "source_ref": "翰林 四上 數學 第8單元〈兩步驟問題與併式〉（同主題原創題，非課本題；第 9 章 M3 在地情境）",
  "curriculum_code": "數學:R-4-1",
  "concept": "MA4-mix-mul-addsub",
  "variant_group": "MA4-08-c09",
  "level": 2,
  "type": "number",
  "scene": "林百貨前的阿姨說：每一層樓梯有 18 階。孫子走了 2 層樓梯，又多爬 5 階到平台。（虛構數字）",
  "stem": "孫子一共爬了幾階？",
  "options": [],
  "answer": 41,
  "option_tags": null,
  "option_why": null,
  "unit_label": "階",
  "wrong_why": {
   "23": "只算了一層樓梯，孫子走了 2 層。",
   "36": "忘了加上多爬的 5 階。"
  },
  "hints": [
   "第1層：2 層樓梯一共有幾階？",
   "第2層：再加上多爬的階數。",
   "第3層：算完檢查：樓梯和平台前的階數都算了嗎？"
  ],
  "explanation": "2 層樓梯有 18×2＝36 階，再加 5 階：18×2＋5＝36＋5＝41（階）。先乘後加。",
  "fictional_numbers": true,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": false,
  "reviewer": "",
  "reviewed_at": ""
 },
 {
  "id": "MA-4A-08-502",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "8 兩步驟問題與併式",
  "node": 1080,
  "source_ref": "翰林 四上 數學 第8單元〈兩步驟問題與併式〉（同主題原創題，非課本題；第 9 章 S3 在地情境）",
  "curriculum_code": "數學:R-4-1",
  "concept": "MA4-mix-mul-addsub",
  "variant_group": "MA4-08-c09",
  "level": 2,
  "type": "number",
  "scene": "東興洋行前畫畫的小安有 3 盒顏料，每盒 12 管。畫拱門用掉了 20 管。（虛構數字）",
  "stem": "小安還剩幾管顏料？",
  "options": [],
  "answer": 16,
  "option_tags": null,
  "option_why": null,
  "unit_label": "管",
  "wrong_why": {
   "36": "這是全部的顏料，還要減掉用掉的。",
   "56": "用掉的 20 管要減掉，不是加上。"
  },
  "hints": [
   "第1層：先算 3 盒一共有幾管。",
   "第2層：再把用掉的拿走。",
   "第3層：算完檢查：剩下的加上用掉的，是不是全部？"
  ],
  "explanation": "3 盒一共 12×3＝36 管，用掉 20 管：12×3－20＝36－20＝16（管）。先乘後減。",
  "fictional_numbers": true,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": false,
  "reviewer": "",
  "reviewed_at": ""
 },
 {
  "id": "MA-4A-08-503",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "8 兩步驟問題與併式",
  "node": 1080,
  "source_ref": "翰林 四上 數學 第8單元〈兩步驟問題與併式〉（同主題原創題，非課本題；第 9 章 S5 在地情境）",
  "curriculum_code": "數學:R-4-1",
  "concept": "MA4-mix-mul-addsub",
  "variant_group": "MA4-08-c09",
  "level": 2,
  "type": "choice",
  "scene": "七股鹽山邊，小鹽把鹽袋排成 4 排，每排 7 袋，後來又搬來 5 袋。（虛構數字）",
  "stem": "要算一共有幾袋鹽，哪一個併式正確？",
  "options": [
   "7＋4×5",
   "7×4＋5",
   "7×（4＋5）",
   "（7＋4）×5"
  ],
  "answer": 1,
  "option_tags": [
   "mul-wrong",
   "ok",
   "bracket-wrong",
   "bracket-wrong"
  ],
  "option_why": [
   "4×5 是把排數乘上搬來的袋數，不對。",
   "",
   "搬來的 5 袋不是排數，不能和 4 排先相加。",
   "每排的袋數和排數不能先相加。"
  ],
  "hints": [
   "第1層：4 排、每排 7 袋，一共幾袋？",
   "第2層：再加上後來搬來的。",
   "第3層：先刪掉一個：袋數和排數可以先相加嗎？"
  ],
  "explanation": "4 排共 7×4＝28 袋，再加搬來的 5 袋：7×4＋5＝33（袋）。先乘後加，不必加括號。",
  "fictional_numbers": true,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": false,
  "reviewer": "",
  "reviewed_at": ""
 },
 {
  "id": "SC-4A-04-001",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "四、聲光世界真有趣",
  "node": 1041,
  "source_ref": "翰林 四上 自然 四、聲光世界真有趣（4-1 聲音的產生與傳播）（同主題原創，非課文題）",
  "curriculum_code": "自然:INe-Ⅱ-5",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱 INe-Ⅱ-5 及學習內容說明（國教署自然科學領綱 PDF 印刷頁 p.116）",
  "explain_source": "嘉義縣古民國小 114 學年度四年級自然課程計畫（翰林版 4 上）四、1.聲音的產生與傳播，https://course.cyc.edu.tw/upfile/course114/sub1/15922335256176337.pdf （2026-11-20 下載抽字）",
  "beyond_curriculum": false,
  "concept": "SC4-sound-around",
  "variant_group": "SC4-sound-make",
  "level": 1,
  "type": "choice",
  "scene": "下課時，阿咕閉上眼睛聽：有鳥叫聲、同學說話聲，還有掃地的沙沙聲。",
  "stem": "下面哪一個「不會」自己發出聲音？",
  "options": [
   "桌上不動的橡皮擦",
   "樹上唱歌的小鳥",
   "正在說話的同學",
   "響起來的下課鐘"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "animal-sound",
   "human-sound",
   "object-sound"
  ],
  "option_why": [
   null,
   "小鳥會用叫聲發出聲音。",
   "人說話時會發出聲音。",
   "鐘響時會發出聲音。"
  ],
  "hints": [
   "第1層：想一想：每一樣東西現在正在做什麼？",
   "第2層：會發出聲音的東西，都有東西在動。",
   "第3層：先刪掉一個：小鳥會發出聲音嗎？"
  ],
  "explanation": "生活周遭有各種聲音，人、動物和物品都可能發出聲音；但放著不動、沒有振動的橡皮擦，不會自己發出聲音。",
  "image_prompt": null,
  "uses": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-04-002",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "四、聲光世界真有趣",
  "node": 1041,
  "source_ref": "翰林 四上 自然 四、聲光世界真有趣（4-1 聲音的產生與傳播）（同主題原創，非課文題）",
  "curriculum_code": "自然:INe-Ⅱ-5",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱 INe-Ⅱ-5 及學習內容說明（國教署自然科學領綱 PDF 印刷頁 p.116）",
  "explain_source": "嘉義縣古民國小 114 學年度四年級自然課程計畫（翰林版 4 上）四、1.聲音的產生與傳播，https://course.cyc.edu.tw/upfile/course114/sub1/15922335256176337.pdf （2026-11-20 下載抽字）",
  "beyond_curriculum": false,
  "concept": "SC4-sound-vibrate",
  "variant_group": "SC4-sound-make",
  "level": 1,
  "type": "choice",
  "scene": "阿哲把手輕輕放在喉嚨上，說：「啊——」",
  "stem": "阿哲說話時，手會感覺到什麼？",
  "options": [
   "喉嚨變得冰冰的",
   "喉嚨在振動",
   "喉嚨完全不動",
   "喉嚨變得很硬"
  ],
  "answer": 1,
  "option_tags": [
   "temp-confuse",
   "ok",
   "no-vibrate",
   "irrelevant"
  ],
  "option_why": [
   "說話不會讓喉嚨變冰。",
   null,
   "發聲時喉嚨會振動，不是不動。",
   "說話不會讓喉嚨變硬。"
  ],
  "hints": [
   "第1層：發出聲音時，發聲的地方會怎麼樣？",
   "第2層：自己試試看：把手放在喉嚨上說「啊——」。",
   "第3層：先刪掉一個：說話會讓喉嚨變冰嗎？"
  ],
  "explanation": "人發出聲音時，喉嚨會振動，手放在喉嚨上就能感覺到。物體振動會產生聲音。",
  "image_prompt": null,
  "uses": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-04-003",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "四、聲光世界真有趣",
  "node": 1041,
  "source_ref": "翰林 四上 自然 四、聲光世界真有趣（4-1 聲音的產生與傳播）（同主題原創，非課文題）",
  "curriculum_code": "自然:INe-Ⅱ-5",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱 INe-Ⅱ-5 及學習內容說明（國教署自然科學領綱 PDF 印刷頁 p.116）",
  "explain_source": "嘉義縣古民國小 114 學年度四年級自然課程計畫（翰林版 4 上）四、1.聲音的產生與傳播，https://course.cyc.edu.tw/upfile/course114/sub1/15922335256176337.pdf （2026-11-20 下載抽字）",
  "beyond_curriculum": false,
  "concept": "SC4-sound-vibrate",
  "variant_group": "SC4-sound-make",
  "level": 2,
  "type": "choice",
  "scene": "老師在鼓面上撒了一些小紙片，然後用鼓棒敲鼓。",
  "stem": "敲鼓時，鼓面上的小紙片會怎麼樣？",
  "options": [
   "一直黏在鼓面上不動",
   "慢慢沉到鼓的裡面",
   "上下跳動",
   "變成更多小紙片"
  ],
  "answer": 2,
  "option_tags": [
   "no-vibrate",
   "irrelevant",
   "ok",
   "irrelevant"
  ],
  "option_why": [
   "鼓面在振動，紙片不會停著不動。",
   "紙片不會穿過鼓面。",
   null,
   "紙片不會變多。"
  ],
  "hints": [
   "第1層：敲鼓時，鼓面會怎麼樣？",
   "第2層：想一想：站在彈簧床上，床面一直動，你會怎麼樣？",
   "第3層：先刪掉一個：紙片會變多嗎？"
  ],
  "explanation": "敲鼓時鼓面振動，鼓面上的紙片會跟著跳動，可以看出「發出聲音的鼓面正在振動」。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-04-004",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "四、聲光世界真有趣",
  "node": 1041,
  "source_ref": "翰林 四上 自然 四、聲光世界真有趣（4-1 聲音的產生與傳播）（同主題原創，非課文題）",
  "curriculum_code": "自然:INe-Ⅱ-5",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱 INe-Ⅱ-5 及學習內容說明（國教署自然科學領綱 PDF 印刷頁 p.116）",
  "explain_source": "嘉義縣古民國小 114 學年度四年級自然課程計畫（翰林版 4 上）四、1.聲音的產生與傳播，https://course.cyc.edu.tw/upfile/course114/sub1/15922335256176337.pdf （2026-11-20 下載抽字）",
  "beyond_curriculum": false,
  "concept": "SC4-sound-vibrate",
  "variant_group": "SC4-sound-make2",
  "level": 2,
  "type": "multi",
  "scene": "音樂課，同學拿出不同的樂器。",
  "stem": "下面哪些做法，是讓物體振動而發出聲音？（選出所有正確的）",
  "options": [
   "把樂器收進櫃子",
   "撥動吉他的弦",
   "敲三角鐵",
   "拍打鈴鼓"
  ],
  "answer": [
   1,
   2,
   3
  ],
  "option_tags": [
   "no-vibrate",
   "ok",
   "ok",
   "ok"
  ],
  "option_why": [
   "把樂器收起來，沒有讓它振動發聲。",
   null,
   null,
   null
  ],
  "hints": [
   "第1層：發出聲音的東西都在振動。",
   "第2層：想一想：樂器收好以後，還會有聲音嗎？",
   "第3層：每個做法都想一想：東西有沒有動起來？"
  ],
  "explanation": "撥弦、敲三角鐵、拍鈴鼓，都會讓物體振動而發出聲音；把樂器收起來沒有讓它振動。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-04-005",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "四、聲光世界真有趣",
  "node": 1041,
  "source_ref": "翰林 四上 自然 四、聲光世界真有趣（4-1 聲音的產生與傳播）（同主題原創，非課文題）",
  "curriculum_code": "自然:INe-Ⅱ-5",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱 INe-Ⅱ-5 及學習內容說明（國教署自然科學領綱 PDF 印刷頁 p.116）",
  "explain_source": "嘉義縣古民國小 114 學年度四年級自然課程計畫（翰林版 4 上）四、1.聲音的產生與傳播，https://course.cyc.edu.tw/upfile/course114/sub1/15922335256176337.pdf （2026-11-20 下載抽字）",
  "beyond_curriculum": false,
  "concept": "SC4-sound-stop",
  "variant_group": "SC4-sound-make2",
  "level": 2,
  "type": "choice",
  "scene": "阿咕敲了一下三角鐵，「叮——」，然後用手握住三角鐵。",
  "stem": "握住三角鐵以後，聲音會怎麼樣？",
  "options": [
   "聲音一直響個不停",
   "聲音變成鼓聲",
   "聲音變得更大",
   "聲音停止"
  ],
  "answer": 3,
  "option_tags": [
   "no-change",
   "irrelevant",
   "opposite",
   "ok"
  ],
  "option_why": [
   "振動停止，聲音也會停止。",
   "三角鐵不會發出鼓聲。",
   "握住會讓振動停下來，聲音不會變大。",
   null
  ],
  "hints": [
   "第1層：三角鐵發出聲音時，正在做什麼？",
   "第2層：用手握住，會讓振動怎麼樣？",
   "第3層：先刪掉一個：握住三角鐵，會變成鼓聲嗎？"
  ],
  "explanation": "手握住三角鐵，振動停止，聲音也跟著停止。物體振動時發出聲音，振動停止，聲音就消失。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-04-006",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "四、聲光世界真有趣",
  "node": 1041,
  "source_ref": "翰林 四上 自然 四、聲光世界真有趣（4-1 聲音的產生與傳播）（同主題原創，非課文題）",
  "curriculum_code": "自然:INe-Ⅱ-5",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱 INe-Ⅱ-5 及學習內容說明（國教署自然科學領綱 PDF 印刷頁 p.116）",
  "explain_source": "嘉義縣古民國小 114 學年度四年級自然課程計畫（翰林版 4 上）四、1.聲音的產生與傳播，https://course.cyc.edu.tw/upfile/course114/sub1/15922335256176337.pdf （2026-11-20 下載抽字）",
  "beyond_curriculum": false,
  "concept": "SC4-sound-stop",
  "variant_group": "SC4-sound-make2",
  "level": 3,
  "type": "choice",
  "scene": "阿哲撥了一下拉緊的橡皮筋，聽到了聲音，過一會兒聲音就沒了。",
  "stem": "為什麼橡皮筋的聲音會停止？",
  "options": [
   "橡皮筋停止振動了",
   "橡皮筋變長了",
   "耳朵聽累了",
   "空氣全部跑掉了"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "irrelevant",
   "listener-confuse",
   "medium-confuse"
  ],
  "option_why": [
   null,
   "橡皮筋沒有變長。",
   "聲音停止是因為發聲的東西，不是耳朵。",
   "空氣還在，沒有跑掉。"
  ],
  "hints": [
   "第1層：聲音是怎麼產生的？",
   "第2層：看看橡皮筋：剛撥完和過一會兒，有什麼不一樣？",
   "第3層：先刪掉一個：橡皮筋撥完以後變長了嗎？"
  ],
  "explanation": "撥動橡皮筋時它會振動而發出聲音；振動慢慢變小、停止，聲音也就停止了。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-04-007",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "四、聲光世界真有趣",
  "node": 1041,
  "source_ref": "翰林 四上 自然 四、聲光世界真有趣（4-1 聲音的產生與傳播）（同主題原創，非課文題）",
  "curriculum_code": "自然:INe-Ⅱ-5",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱 INe-Ⅱ-5 及學習內容說明（國教署自然科學領綱 PDF 印刷頁 p.116）",
  "explain_source": "嘉義縣古民國小 114 學年度四年級自然課程計畫（翰林版 4 上）四、1.聲音的產生與傳播，https://course.cyc.edu.tw/upfile/course114/sub1/15922335256176337.pdf （2026-11-20 下載抽字）",
  "beyond_curriculum": false,
  "concept": "SC4-sound-volume",
  "variant_group": "SC4-sound-make",
  "level": 3,
  "type": "choice",
  "scene": "阿咕先輕輕敲鼓，再用力敲鼓，發現鼓面上的豆子跳得更高了。",
  "stem": "用力敲鼓時，和輕輕敲比起來，聲音會怎麼樣？",
  "options": [
   "完全沒有聲音",
   "聲音比較大",
   "聲音比較小",
   "聲音一樣大"
  ],
  "answer": 1,
  "option_tags": [
   "no-sound",
   "ok",
   "opposite",
   "no-change"
  ],
  "option_why": [
   "鼓面在振動，會有聲音。",
   null,
   "振動比較強，聲音不會比較小。",
   "豆子跳得不一樣高，振動強弱不同。"
  ],
  "hints": [
   "第1層：豆子跳得更高，表示鼓面振動得怎麼樣？",
   "第2層：振動的強弱，會影響聲音的大小。",
   "第3層：先刪掉一個：鼓面在振動，會完全沒有聲音嗎？"
  ],
  "explanation": "用力敲，鼓面振動比較強，豆子跳得比較高，聲音也比較大。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-04-008",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "四、聲光世界真有趣",
  "node": 1041,
  "source_ref": "翰林 四上 自然 四、聲光世界真有趣（4-1 聲音的產生與傳播）（同主題原創，非課文題）",
  "curriculum_code": "自然:INe-Ⅱ-5",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱 INe-Ⅱ-5 及學習內容說明（國教署自然科學領綱 PDF 印刷頁 p.116）",
  "explain_source": "嘉義縣古民國小 114 學年度四年級自然課程計畫（翰林版 4 上）四、1.聲音的產生與傳播，https://course.cyc.edu.tw/upfile/course114/sub1/15922335256176337.pdf （2026-11-20 下載抽字）",
  "beyond_curriculum": false,
  "concept": "SC4-sound-air",
  "variant_group": "SC4-sound-medium",
  "level": 1,
  "type": "choice",
  "scene": "阿哲站在教室門口叫：「阿咕！」坐在座位上的阿咕聽到了。",
  "stem": "阿哲的聲音主要是透過什麼傳到阿咕的耳朵？",
  "options": [
   "桌子",
   "電線",
   "空氣",
   "水"
  ],
  "answer": 2,
  "option_tags": [
   "medium-solid",
   "irrelevant",
   "ok",
   "medium-water"
  ],
  "option_why": [
   "聲音不是靠桌子傳過去的。",
   "說話不用電線傳聲。",
   null,
   "他們之間沒有水。"
  ],
  "hints": [
   "第1層：阿哲和阿咕之間隔著什麼？",
   "第2層：我們的四周都有這種東西。",
   "第3層：先刪掉一個：他們之間有水嗎？"
  ],
  "explanation": "平時說話時，聲音透過空氣傳到對方的耳朵。空氣是氣體，聲音可以在氣體中傳播。",
  "image_prompt": null,
  "uses": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-04-009",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "四、聲光世界真有趣",
  "node": 1041,
  "source_ref": "翰林 四上 自然 四、聲光世界真有趣（4-1 聲音的產生與傳播）（同主題原創，非課文題）",
  "curriculum_code": "自然:INe-Ⅱ-5",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱 INe-Ⅱ-5 及學習內容說明（國教署自然科學領綱 PDF 印刷頁 p.116）",
  "explain_source": "嘉義縣古民國小 114 學年度四年級自然課程計畫（翰林版 4 上）四、1.聲音的產生與傳播，https://course.cyc.edu.tw/upfile/course114/sub1/15922335256176337.pdf （2026-11-20 下載抽字）",
  "beyond_curriculum": false,
  "concept": "SC4-sound-water",
  "variant_group": "SC4-sound-medium",
  "level": 2,
  "type": "choice",
  "scene": "阿咕在游泳池裡把頭埋進水中，還是聽得到岸上教練的哨子聲。",
  "stem": "這個現象說明了什麼？",
  "options": [
   "哨子聲在水裡會變成光",
   "在水裡耳朵聽不到聲音",
   "聲音只能在空氣中傳播",
   "聲音也可以在水中傳播"
  ],
  "answer": 3,
  "option_tags": [
   "irrelevant",
   "opposite",
   "only-air",
   "ok"
  ],
  "option_why": [
   "聲音不會變成光。",
   "阿咕在水中還是聽到了。",
   "在水中還聽得到，表示不是只有空氣能傳聲。",
   null
  ],
  "hints": [
   "第1層：阿咕的耳朵在哪裡？",
   "第2層：哨子聲要經過什麼才能到阿咕的耳朵？",
   "第3層：先刪掉一個：阿咕在水裡有沒有聽到哨子聲？"
  ],
  "explanation": "頭在水中還聽得到哨音，表示聲音可以在水中傳播。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-04-010",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "四、聲光世界真有趣",
  "node": 1041,
  "source_ref": "翰林 四上 自然 四、聲光世界真有趣（4-1 聲音的產生與傳播）（同主題原創，非課文題）",
  "curriculum_code": "自然:INe-Ⅱ-5",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱 INe-Ⅱ-5 及學習內容說明（國教署自然科學領綱 PDF 印刷頁 p.116）",
  "explain_source": "嘉義縣古民國小 114 學年度四年級自然課程計畫（翰林版 4 上）四、1.聲音的產生與傳播，https://course.cyc.edu.tw/upfile/course114/sub1/15922335256176337.pdf （2026-11-20 下載抽字）",
  "beyond_curriculum": false,
  "concept": "SC4-sound-solid",
  "variant_group": "SC4-sound-medium",
  "level": 2,
  "type": "choice",
  "scene": "阿哲把耳朵貼在桌面上，阿咕在桌子另一頭用手指輕輕敲桌面。",
  "stem": "阿哲清楚聽到敲擊聲，說明聲音可以透過哪一種物質傳播？",
  "options": [
   "固體",
   "液體",
   "光線",
   "真空"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "medium-water",
   "irrelevant",
   "vacuum-confuse"
  ],
  "option_why": [
   null,
   "桌面上沒有水，不是液體傳聲。",
   "光線不是物質，不能傳送聲音。",
   "真空無法傳聲。"
  ],
  "hints": [
   "第1層：阿哲的耳朵貼在哪裡？",
   "第2層：那個東西有固定的形狀，摸起來硬硬的。",
   "第3層：先刪掉一個：桌面上有水嗎？"
  ],
  "explanation": "耳朵貼在桌面上，可以清楚聽到敲桌面的聲音，表示聲音可以透過桌子這樣的固體傳播。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-04-011",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "四、聲光世界真有趣",
  "node": 1041,
  "source_ref": "翰林 四上 自然 四、聲光世界真有趣（4-1 聲音的產生與傳播）（同主題原創，非課文題）",
  "curriculum_code": "自然:INe-Ⅱ-5",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱 INe-Ⅱ-5 及學習內容說明（國教署自然科學領綱 PDF 印刷頁 p.116）",
  "explain_source": "嘉義縣古民國小 114 學年度四年級自然課程計畫（翰林版 4 上）四、1.聲音的產生與傳播，https://course.cyc.edu.tw/upfile/course114/sub1/15922335256176337.pdf （2026-11-20 下載抽字）",
  "beyond_curriculum": false,
  "concept": "SC4-sound-solid",
  "variant_group": "SC4-sound-medium2",
  "level": 2,
  "type": "choice",
  "scene": "阿咕和阿哲用兩個紙杯和一條棉線，做了一組傳聲筒。",
  "stem": "傳聲筒的聲音主要是靠什麼傳到另一個紙杯？",
  "options": [
   "杯子裡的水",
   "拉直的棉線",
   "手電筒的光",
   "地上的影子"
  ],
  "answer": 1,
  "option_tags": [
   "medium-water",
   "ok",
   "irrelevant",
   "irrelevant"
  ],
  "option_why": [
   "傳聲筒裡沒有裝水。",
   null,
   "傳聲筒不是用光傳聲。",
   "影子不能傳送聲音。"
  ],
  "hints": [
   "第1層：兩個紙杯之間連著什麼？",
   "第2層：說話時，杯底會振動。",
   "第3層：先刪掉一個：傳聲筒裡有裝水嗎？"
  ],
  "explanation": "對著紙杯說話，杯底振動，振動沿著拉直的棉線傳到另一個紙杯，就聽得到聲音了。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-04-012",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "四、聲光世界真有趣",
  "node": 1041,
  "source_ref": "翰林 四上 自然 四、聲光世界真有趣（4-1 聲音的產生與傳播）（同主題原創，非課文題）",
  "curriculum_code": "自然:INe-Ⅱ-5",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱 INe-Ⅱ-5 及學習內容說明（國教署自然科學領綱 PDF 印刷頁 p.116）",
  "explain_source": "嘉義縣古民國小 114 學年度四年級自然課程計畫（翰林版 4 上）四、1.聲音的產生與傳播，https://course.cyc.edu.tw/upfile/course114/sub1/15922335256176337.pdf （2026-11-20 下載抽字）",
  "beyond_curriculum": false,
  "concept": "SC4-sound-solid",
  "variant_group": "SC4-sound-medium2",
  "level": 3,
  "type": "multi",
  "scene": "阿哲整理了「聲音可以在哪些物質中傳播」的例子。",
  "stem": "下面哪些例子，說明聲音可以透過固體傳播？（選出所有正確的）",
  "options": [
   "在泳池水中聽到岸上的哨音",
   "耳朵貼著牆，聽到隔壁的敲牆聲",
   "站在操場聽到廣播",
   "用傳聲筒的棉線聽到對方說話"
  ],
  "answer": [
   1,
   3
  ],
  "option_tags": [
   "liquid",
   "ok",
   "gas",
   "ok"
  ],
  "option_why": [
   "水是液體，這是液體傳聲。",
   null,
   "操場上是空氣傳聲，是氣體。",
   null
  ],
  "hints": [
   "第1層：先判斷每個例子裡，聲音經過什麼物質。",
   "第2層：牆、棉線、水、空氣，哪些是固體？",
   "第3層：固體有固定的形狀。"
  ],
  "explanation": "牆和棉線是固體，所以前兩個例子是固體傳聲；泳池的水是液體，操場的空氣是氣體。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-04-013",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "四、聲光世界真有趣",
  "node": 1041,
  "source_ref": "翰林 四上 自然 四、聲光世界真有趣（4-1 聲音的產生與傳播）（同主題原創，非課文題）",
  "curriculum_code": "自然:INe-Ⅱ-5",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱 INe-Ⅱ-5 及學習內容說明（國教署自然科學領綱 PDF 印刷頁 p.116）",
  "explain_source": "嘉義縣古民國小 114 學年度四年級自然課程計畫（翰林版 4 上）四、1.聲音的產生與傳播，https://course.cyc.edu.tw/upfile/course114/sub1/15922335256176337.pdf （2026-11-20 下載抽字）",
  "beyond_curriculum": false,
  "concept": "SC4-sound-solid",
  "variant_group": "SC4-sound-medium2",
  "level": 3,
  "type": "order",
  "scene": "阿咕把聲音傳播的例子，依照傳聲的物質分成三種。",
  "stem": "把例子依照「固體、液體、氣體」的順序排好。",
  "options": [
   "在水中聽到敲不鏽鋼筷的聲音",
   "在教室聽到同學說話",
   "趴在桌上聽到敲桌子的聲音"
  ],
  "answer": [
   2,
   0,
   1
  ],
  "option_tags": null,
  "option_why": null,
  "hints": [
   "第1層：先找出聲音經過的是什麼物質。",
   "第2層：桌子、水、空氣各是哪一種？",
   "第3層：排好後檢查：每個例子的傳聲物質，對上順序了嗎？"
  ],
  "explanation": "趴在桌上聽敲桌聲是固體傳聲；在水中聽到敲筷子聲是液體傳聲；在教室聽同學說話是氣體（空氣）傳聲。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-04-014",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "四、聲光世界真有趣",
  "node": 1041,
  "source_ref": "翰林 四上 自然 四、聲光世界真有趣（4-1 聲音的產生與傳播）（同主題原創，非課文題）",
  "curriculum_code": "自然:INe-Ⅱ-5",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱 INe-Ⅱ-5 及學習內容說明（國教署自然科學領綱 PDF 印刷頁 p.116）",
  "explain_source": "嘉義縣古民國小 114 學年度四年級自然課程計畫（翰林版 4 上）四、1.聲音的產生與傳播，https://course.cyc.edu.tw/upfile/course114/sub1/15922335256176337.pdf （2026-11-20 下載抽字）；科技大觀園（科技部，現國科會）〈【物理 | 聲學】我可以聽見來自宇宙的聲音嗎？聊天體音樂是否存在（二）〉（109-02-24）：「隨著真空罩裡面的空氣越來越少，真空罩裡面的鬧鈴聲也開始越來越小，抽到最後，真空罩裡的鬧鈴聲竟然消失了」https://scitechvista.nat.gov.tw/Article/C000009/detail?ID=da23c030-b1a1-4f45-970d-dc626beb9d9e （2026-11-20 開原頁）",
  "beyond_curriculum": false,
  "concept": "SC4-sound-vacuum",
  "variant_group": "SC4-sound-medium",
  "level": 3,
  "type": "choice",
  "scene": "阿哲看了一段科學影片：把響著的鬧鐘放進罩子裡，再把罩子裡的空氣慢慢抽掉。",
  "stem": "空氣愈來愈少時，聽到的鬧鐘聲音會怎麼樣？",
  "options": [
   "愈來愈大聲",
   "完全不變",
   "愈來愈小聲",
   "變成別的聲音"
  ],
  "answer": 2,
  "option_tags": [
   "opposite",
   "no-change",
   "ok",
   "irrelevant"
  ],
  "option_why": [
   "傳聲的空氣變少，聲音不會變大。",
   "空氣變少，傳到耳朵的聲音也會改變。",
   null,
   "鬧鐘的聲音不會變成別的聲音。"
  ],
  "hints": [
   "第1層：鬧鐘的聲音要經過什麼，才會傳出罩子？",
   "第2層：傳聲的物質變少了。",
   "第3層：先刪掉一個：空氣變少，聲音會變大嗎？"
  ],
  "explanation": "聲音要靠物質傳播。罩子裡的空氣愈來愈少，聽到的聲音就愈來愈小；空氣幾乎抽光時，就幾乎聽不到了。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-04-015",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "四、聲光世界真有趣",
  "node": 1041,
  "source_ref": "翰林 四上 自然 四、聲光世界真有趣（4-1 聲音的產生與傳播）（同主題原創，非課文題）",
  "curriculum_code": "自然:INe-Ⅱ-5",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱 INe-Ⅱ-5 及學習內容說明（國教署自然科學領綱 PDF 印刷頁 p.116）",
  "explain_source": "嘉義縣古民國小 114 學年度四年級自然課程計畫（翰林版 4 上）四、1.聲音的產生與傳播，https://course.cyc.edu.tw/upfile/course114/sub1/15922335256176337.pdf （2026-11-20 下載抽字）",
  "beyond_curriculum": false,
  "concept": "SC4-sound-animal",
  "variant_group": "SC4-sound-animal",
  "level": 1,
  "type": "choice",
  "scene": "傍晚的公園裡，有狗叫聲、鳥叫聲，草叢裡還有蟲鳴聲。",
  "stem": "下面哪一句說法是正確的？",
  "options": [
   "所有動物的叫聲都一樣",
   "動物發出聲音沒有任何意思",
   "只有人會發出聲音",
   "不同的動物會發出不同的聲音"
  ],
  "answer": 3,
  "option_tags": [
   "same-confuse",
   "no-meaning",
   "human-only",
   "ok"
  ],
  "option_why": [
   "狗、鳥、蟲的叫聲不一樣。",
   "動物會用聲音溝通。",
   "很多動物也會發出聲音。",
   null
  ],
  "hints": [
   "第1層：狗、鳥、蟲的叫聲聽起來一樣嗎？",
   "第2層：一句一句和公園裡聽到的聲音比一比。",
   "第3層：先刪掉一個：只有人會發出聲音嗎？"
  ],
  "explanation": "不同的動物會發出不同的聲音，並且用聲音來溝通。",
  "image_prompt": null,
  "uses": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-04-016",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "四、聲光世界真有趣",
  "node": 1041,
  "source_ref": "翰林 四上 自然 四、聲光世界真有趣（4-1 聲音的產生與傳播）（同主題原創，非課文題）",
  "curriculum_code": "自然:INe-Ⅱ-5",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱 INe-Ⅱ-5 及學習內容說明（國教署自然科學領綱 PDF 印刷頁 p.116）",
  "explain_source": "嘉義縣古民國小 114 學年度四年級自然課程計畫（翰林版 4 上）四、1.聲音的產生與傳播，https://course.cyc.edu.tw/upfile/course114/sub1/15922335256176337.pdf （2026-11-20 下載抽字）；內政部國家公園署玉山國家公園管理處《玉山鳥樂：136 種野鳥鳴聲圖鑑》：多數鳥種遇到危險會依危險程度改變叫聲的音量或節奏（搜尋摘要，2026-11-20）https://www.ysnp.gov.tw/",
  "beyond_curriculum": false,
  "concept": "SC4-sound-animal",
  "variant_group": "SC4-sound-animal",
  "level": 2,
  "type": "choice",
  "scene": "一隻鳥在樹上發現有貓靠近，大聲叫了幾聲，附近的鳥聽到後都飛走了。",
  "stem": "這隻鳥發出叫聲，最可能是想表達什麼？",
  "options": [
   "警告同伴有危險",
   "邀請貓一起玩",
   "告訴大家天亮了",
   "叫聲沒有任何意思"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "irrelevant",
   "irrelevant",
   "no-meaning"
  ],
  "option_why": [
   null,
   "鳥看到貓靠近，不是邀請牠玩。",
   "情境裡沒有提到天亮。",
   "附近的鳥聽到後飛走，表示叫聲有意思。"
  ],
  "hints": [
   "第1層：鳥看到了什麼？",
   "第2層：附近的鳥聽到叫聲後做了什麼？",
   "第3層：先刪掉一個：鳥會邀請貓一起玩嗎？"
  ],
  "explanation": "附近的鳥聽到叫聲就飛走，表示這個叫聲在提醒同伴有危險。動物會用聲音溝通，目的可能是警告、求偶或和同類聯絡。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-04-017",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "四、聲光世界真有趣",
  "node": 1041,
  "source_ref": "翰林 四上 自然 四、聲光世界真有趣（4-1 聲音的產生與傳播）（同主題原創，非課文題）",
  "curriculum_code": "自然:INe-Ⅱ-5",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱 INe-Ⅱ-5 及學習內容說明（國教署自然科學領綱 PDF 印刷頁 p.116）",
  "explain_source": "嘉義縣古民國小 114 學年度四年級自然課程計畫（翰林版 4 上）四、1.聲音的產生與傳播，https://course.cyc.edu.tw/upfile/course114/sub1/15922335256176337.pdf （2026-11-20 下載抽字）",
  "beyond_curriculum": false,
  "concept": "SC4-sound-animal",
  "variant_group": "SC4-sound-animal",
  "level": 2,
  "type": "choice",
  "scene": "阿咕家的小狗看到陌生人走近家門，一直「汪汪」大叫。",
  "stem": "小狗的叫聲，說明了動物的聲音可以用來做什麼？",
  "options": [
   "讓天氣變好",
   "表達感受和溝通",
   "讓門自己打開",
   "讓自己長得更快"
  ],
  "answer": 1,
  "option_tags": [
   "irrelevant",
   "ok",
   "irrelevant",
   "irrelevant"
  ],
  "option_why": [
   "叫聲不會改變天氣。",
   null,
   "叫聲不能讓門打開。",
   "叫聲和長得快慢沒有關係。"
  ],
  "hints": [
   "第1層：小狗看到了誰？",
   "第2層：想一想：你很害怕或很高興的時候，會發出什麼聲音？",
   "第3層：先刪掉一個：叫聲能讓門自己打開嗎？"
  ],
  "explanation": "小狗看到陌生人時大叫，是在用聲音表達牠的感受、提醒家人。動物的聲音可以作為溝通的方式。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-04-018",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "四、聲光世界真有趣",
  "node": 1041,
  "source_ref": "翰林 四上 自然 四、聲光世界真有趣（4-1 聲音的產生與傳播）（同主題原創，非課文題）",
  "curriculum_code": "自然:INe-Ⅱ-5",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱 INe-Ⅱ-5 及學習內容說明（國教署自然科學領綱 PDF 印刷頁 p.116）",
  "explain_source": "嘉義縣古民國小 114 學年度四年級自然課程計畫（翰林版 4 上）四、1.聲音的產生與傳播，https://course.cyc.edu.tw/upfile/course114/sub1/15922335256176337.pdf （2026-11-20 下載抽字）",
  "beyond_curriculum": false,
  "concept": "SC4-sound-animal",
  "variant_group": "SC4-sound-animal",
  "level": 3,
  "type": "multi",
  "scene": "阿哲在圖書館查資料，想知道動物為什麼要發出聲音。",
  "stem": "下面哪些是動物發出聲音可能的目的？（選出所有正確的）",
  "options": [
   "求偶",
   "讓身體變色",
   "警告危險",
   "和同類聯絡"
  ],
  "answer": [
   0,
   2,
   3
  ],
  "option_tags": [
   "ok",
   "irrelevant",
   "ok",
   "ok"
  ],
  "option_why": [
   null,
   "發出聲音不會讓身體變色。",
   null,
   null
  ],
  "hints": [
   "第1層：動物用聲音和誰溝通？",
   "第2層：動物發出聲音，通常是想讓別的動物知道一些事。",
   "第3層：每個都想一想：發出聲音能做到這件事嗎？"
  ],
  "explanation": "不同動物發出聲音有不同的目的，例如求偶、警告，或是和同類溝通。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-04-019",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "四、聲光世界真有趣",
  "node": 1041,
  "source_ref": "翰林 四上 自然 四、聲光世界真有趣（4-1 聲音的產生與傳播）（同主題原創，非課文題）",
  "curriculum_code": "自然:INe-Ⅱ-5",
  "curriculum_code_also": [
   "自然:po-Ⅱ-2",
   "自然:pe-Ⅱ-1"
  ],
  "explain_status": "verified",
  "explain_page": "課綱 INe-Ⅱ-5 及學習內容說明（國教署自然科學領綱 PDF 印刷頁 p.116）",
  "explain_source": "嘉義縣古民國小 114 學年度四年級自然課程計畫（翰林版 4 上）四、1.聲音的產生與傳播，https://course.cyc.edu.tw/upfile/course114/sub1/15922335256176337.pdf （2026-11-20 下載抽字）",
  "beyond_curriculum": false,
  "concept": "SC4-sound-inquiry",
  "variant_group": "SC4-sound-inquiry",
  "level": 2,
  "type": "choice",
  "scene": "阿咕在空氣中互相敲兩枝不鏽鋼筷，聽到「鏘鏘」聲。他想知道：在水中敲，還聽得到嗎？",
  "stem": "阿咕想用實驗找答案，下一步最合適的做法是什麼？",
  "options": [
   "只看筷子的顏色",
   "不做實驗，直接說聽不到",
   "把筷子放進水中敲，並仔細聽",
   "改成在空氣中敲木頭"
  ],
  "answer": 2,
  "option_tags": [
   "irrelevant",
   "no-test",
   "ok",
   "change-question"
  ],
  "option_why": [
   "顏色和能不能聽到聲音無關。",
   "沒有做實驗就下結論，不能知道真正的答案。",
   null,
   "這樣測不到「水中能不能傳聲」。"
  ],
  "hints": [
   "第1層：阿咕想知道的是哪裡的聲音？",
   "第2層：看看每個做法：做完以後，能不能知道答案？",
   "第3層：先刪掉一個：只看顏色，能知道聽不聽得到嗎？"
  ],
  "explanation": "要回答「在水中敲筷子聽得到嗎」，就要實際在水中敲筷子並記錄聽到的結果。結果是聽得到，表示聲音可以在水中傳播。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-04-020",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "四、聲光世界真有趣",
  "node": 1041,
  "source_ref": "翰林 四上 自然 四、聲光世界真有趣（4-1 聲音的產生與傳播）（同主題原創，非課文題）",
  "curriculum_code": "自然:INe-Ⅱ-5",
  "curriculum_code_also": [
   "自然:po-Ⅱ-2",
   "自然:pe-Ⅱ-1"
  ],
  "explain_status": "verified",
  "explain_page": "課綱 INe-Ⅱ-5 及學習內容說明（國教署自然科學領綱 PDF 印刷頁 p.116）",
  "explain_source": "嘉義縣古民國小 114 學年度四年級自然課程計畫（翰林版 4 上）四、1.聲音的產生與傳播，https://course.cyc.edu.tw/upfile/course114/sub1/15922335256176337.pdf （2026-11-20 下載抽字）",
  "beyond_curriculum": false,
  "concept": "SC4-sound-inquiry",
  "variant_group": "SC4-sound-inquiry",
  "level": 2,
  "type": "choice",
  "scene": "阿哲趴在桌上，聽到同學敲桌面的聲音，覺得很奇怪。",
  "stem": "根據這個觀察，阿哲最適合提出哪一個問題？",
  "options": [
   "桌子是什麼顏色？",
   "同學今天吃什麼？",
   "教室裡有幾張桌子？",
   "桌子可以傳播聲音嗎？"
  ],
  "answer": 3,
  "option_tags": [
   "irrelevant",
   "irrelevant",
   "irrelevant",
   "ok"
  ],
  "option_why": [
   "顏色和聽到聲音沒有關係。",
   "這和觀察到的現象無關。",
   "桌子的數量和聲音傳播無關。",
   null
  ],
  "hints": [
   "第1層：阿哲觀察到什麼現象？",
   "第2層：聲音是經過什麼傳到他耳朵的？",
   "第3層：先刪掉一個：桌子的顏色和聽到聲音有關嗎？"
  ],
  "explanation": "從「趴在桌上聽到敲桌聲」這個觀察，可以提出「桌子（固體）可以傳播聲音嗎？」再做實驗驗證。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-04-021",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "四、聲光世界真有趣",
  "node": 1041,
  "source_ref": "翰林 四上 自然 四、聲光世界真有趣（4-1 聲音的產生與傳播）（同主題原創，非課文題）",
  "curriculum_code": "自然:INe-Ⅱ-5",
  "curriculum_code_also": [
   "自然:po-Ⅱ-2",
   "自然:pe-Ⅱ-1"
  ],
  "explain_status": "verified",
  "explain_page": "課綱 INe-Ⅱ-5 及學習內容說明（國教署自然科學領綱 PDF 印刷頁 p.116）",
  "explain_source": "嘉義縣古民國小 114 學年度四年級自然課程計畫（翰林版 4 上）四、1.聲音的產生與傳播，https://course.cyc.edu.tw/upfile/course114/sub1/15922335256176337.pdf （2026-11-20 下載抽字）",
  "beyond_curriculum": false,
  "concept": "SC4-sound-inquiry",
  "variant_group": "SC4-sound-inquiry",
  "level": 3,
  "type": "choice",
  "scene": "阿咕做了兩組傳聲筒，棉線一樣長；甲組說話時把棉線拉直，乙組讓棉線鬆鬆的垂在地上。",
  "stem": "這個實驗只改變了哪一個條件？",
  "options": [
   "棉線有沒有拉直",
   "說話的人是誰",
   "棉線的長短",
   "紙杯的大小"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "not-changed",
   "same-length",
   "not-changed"
  ],
  "option_why": [
   null,
   "情境沒有說說話的人不同。",
   "兩組棉線一樣長，沒有改變。",
   "情境沒有說紙杯大小不同。"
  ],
  "hints": [
   "第1層：兩組有什麼地方一樣？",
   "第2層：兩組有什麼地方不一樣？",
   "第3層：先刪掉一個：兩組棉線的長短一樣嗎？"
  ],
  "explanation": "兩組棉線一樣長，只有「棉線拉直或鬆垂」不同。比較時一次只改變一個條件，才知道這個條件有沒有影響。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-04-022",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "四、聲光世界真有趣",
  "node": 1041,
  "source_ref": "翰林 四上 自然 四、聲光世界真有趣（4-1 聲音的產生與傳播）（同主題原創，非課文題）",
  "curriculum_code": "自然:INe-Ⅱ-5",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "課綱 INe-Ⅱ-5 及學習內容說明（國教署自然科學領綱 PDF 印刷頁 p.116）",
  "explain_source": "嘉義縣古民國小 114 學年度四年級自然課程計畫（翰林版 4 上）四、1.聲音的產生與傳播，https://course.cyc.edu.tw/upfile/course114/sub1/15922335256176337.pdf （2026-11-20 下載抽字）",
  "beyond_curriculum": false,
  "concept": "SC4-sound-air",
  "variant_group": "SC4-sound-medium2",
  "level": 2,
  "type": "choice",
  "scene": "校園裡的廣播響了，在操場另一頭打球的同學也聽到了。",
  "stem": "廣播的聲音主要是經過哪一種物質，傳到操場上同學的耳朵？",
  "options": [
   "液體",
   "氣體",
   "完全不需要物質",
   "固體"
  ],
  "answer": 1,
  "option_tags": [
   "liquid-confuse",
   "ok",
   "vacuum-confuse",
   "solid-confuse"
  ],
  "option_why": [
   "操場和喇叭之間沒有水。",
   null,
   "聲音一定要靠物質傳播。",
   "操場上同學沒有貼著牆或地面聽。"
  ],
  "hints": [
   "第1層：喇叭和同學之間隔著什麼？",
   "第2層：那是我們四周看不見的東西。",
   "第3層：先刪掉一個：喇叭和同學之間有水嗎？"
  ],
  "explanation": "廣播的聲音透過空氣傳到同學的耳朵；空氣是氣體，所以是氣體傳聲。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-04-023",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "四、聲光世界真有趣",
  "node": 1041,
  "source_ref": "翰林 四上 自然 四、聲光世界真有趣（4-1 聲音的產生與傳播）（同主題原創，非課文題；第 9 章 S4 在地情境）",
  "curriculum_code": "自然:INe-Ⅱ-5",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "",
  "explain_source": "國教署自然科學領域課綱 INe-Ⅱ-5 及說明「振動的強弱會影響音量的大小」（2026-12-19 抽字核對）",
  "beyond_curriculum": false,
  "concept": "SC4-sound-stop",
  "variant_group": "SC4-sound-c09",
  "level": 2,
  "type": "choice",
  "scene": "七股潟湖的觀景平台上，風把鐵牌吹得嘩啦嘩啦響，怕吵到遠處休息的黑面琵鷺。",
  "stem": "哪一個做法最能讓鐵牌安靜下來？",
  "options": [
   "把鐵牌固定好，讓它不再晃動",
   "在鐵牌旁邊大聲說話",
   "讓風吹得更大",
   "用棒子敲一敲鐵牌"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "louder",
   "more-vibrate",
   "more-vibrate"
  ],
  "option_why": [
   null,
   "大聲說話會更吵。",
   "風更大，鐵牌會晃得更厲害。",
   "敲鐵牌會讓它振動得更多。"
  ],
  "hints": [
   "第1層：鐵牌為什麼會發出聲音？",
   "第2層：會發出聲音的東西，正在做什麼？",
   "第3層：先刪掉一個：用棒子敲鐵牌，會更安靜嗎？"
  ],
  "explanation": "鐵牌被風吹得晃動、振動，才會發出聲音。把它固定好、不再振動，聲音就停了。",
  "image_prompt": "",
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": false,
  "reviewer": "",
  "reviewed_at": ""
 },
 {
  "id": "SC-4A-04-024",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "四、聲光世界真有趣",
  "node": 1041,
  "source_ref": "翰林 四上 自然 四、聲光世界真有趣（4-1 聲音的產生與傳播）（同主題原創，非課文題；第 9 章 S4 在地情境）",
  "curriculum_code": "自然:INe-Ⅱ-5",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "",
  "explain_source": "國教署自然科學領域課綱 INe-Ⅱ-5 及說明「振動的強弱會影響音量的大小」（2026-12-19 抽字核對）",
  "beyond_curriculum": false,
  "concept": "SC4-sound-volume",
  "variant_group": "SC4-sound-c09",
  "level": 2,
  "type": "choice",
  "scene": "賞鳥志工說：「看鳥要小小聲。」阿哲把手放在喉嚨上，改用很小的聲音說話。",
  "stem": "小聲說話時，聲音比較小，是因為什麼？",
  "options": [
   "空氣變少了",
   "耳朵變小了",
   "喉嚨振動比較弱",
   "喉嚨變得冰冰的"
  ],
  "answer": 2,
  "option_tags": [
   "air",
   "ear",
   "ok",
   "cold"
  ],
  "option_why": [
   "四周的空氣沒有變少。",
   "耳朵不會變小。",
   null,
   "說話不會讓喉嚨變冰。"
  ],
  "hints": [
   "第1層：說話時，喉嚨會怎麼樣？",
   "第2層：大聲說和小聲說，手摸喉嚨感覺一樣嗎？",
   "第3層：先刪掉一個：小聲說話，會讓空氣變少嗎？"
  ],
  "explanation": "小聲說話時喉嚨振動比較弱，聲音就比較小。振動的強弱會影響音量的大小。",
  "image_prompt": "",
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": false,
  "reviewer": "",
  "reviewed_at": ""
 },
 {
  "id": "SC-4A-04-025",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "四、聲光世界真有趣",
  "node": 1041,
  "source_ref": "翰林 四上 自然 四、聲光世界真有趣（4-1 聲音的產生與傳播）（同主題原創，非課文題；第 9 章 S6 在地情境）",
  "curriculum_code": "自然:INe-Ⅱ-5",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "",
  "explain_source": "國教署自然科學領域課綱 INe-Ⅱ-5 及說明「振動的強弱會影響音量的大小」（2026-12-19 抽字核對）",
  "beyond_curriculum": false,
  "concept": "SC4-sound-vibrate",
  "variant_group": "SC4-sound-c09",
  "level": 2,
  "type": "choice",
  "scene": "左鎮化石園區的解說員修好語音導覽機，把喇叭朝上放，在上面撒了幾片小紙片。",
  "stem": "導覽機開始說話時，紙片會怎麼樣？",
  "options": [
   "一直不動",
   "變成灰塵",
   "慢慢變大",
   "上下跳動"
  ],
  "answer": 3,
  "option_tags": [
   "still",
   "change",
   "grow",
   "ok"
  ],
  "option_why": [
   "喇叭在振動，紙片會跟著動。",
   "紙片不會變成灰塵。",
   "紙片不會變大。",
   null
  ],
  "hints": [
   "第1層：喇叭發出聲音時，正在做什麼？",
   "第2層：想一想敲鼓時，鼓面上的紙片。",
   "第3層：先刪掉一個：紙片會慢慢變大嗎？"
  ],
  "explanation": "喇叭發出聲音時會振動，上面的紙片就跟著跳動。物體振動會產生聲音。",
  "image_prompt": "",
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": false,
  "reviewer": "",
  "reviewed_at": ""
 },
 {
  "id": "SO4-1051-001",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第五單元 家鄉的節慶與禮俗",
  "lesson": "5-1 家鄉的傳統節慶",
  "node": 1051,
  "source_ref": "翰林 四上 社會 5-1 家鄉的傳統節慶（同主題原創，非課文題）；圓崇國小 114 學年度四年級社會課程計畫（翰林版 4 上）第五單元第 1 課，https://course.cyc.edu.tw/upfile/course114/sub1/15938915883899863.pdf （2026-11-20）",
  "curriculum_code": [
   "社會 Bc-Ⅱ-1"
  ],
  "explain_status": "secondary",
  "beyond_curriculum": false,
  "concept": "SO4-fest-origin",
  "variant_group": "SO4-fest-origin",
  "level": 1,
  "type": "choice",
  "scene": "阿哲問阿嬤：「為什麼會有這麼多傳統節日呀？」",
  "stem": "漢人的傳統節慶，大多是怎麼形成的？",
  "options": [
   "來自傳說、典故或習俗",
   "由各個學校自己訂定",
   "跟著外國電影學來",
   "每年抽籤決定日子"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "irrelevant",
   "foreign-confuse",
   "irrelevant"
  ],
  "option_why": [
   "",
   "傳統節慶不是學校訂的。",
   "傳統節慶在臺灣流傳很久，不是從電影學來的。",
   "傳統節慶有固定的日子，不是抽籤。"
  ],
  "hints": [
   "第1層：傳統節慶已經流傳很久了。",
   "第2層：想一想：過年為什麼要貼春聯、放鞭炮？大人是怎麼說的？",
   "第3層：先刪掉一個：傳統節慶是跟著電影學來的嗎？"
  ],
  "explanation": "漢人的傳統節慶，大多來自不同的傳說故事、典故或習俗，一代一代流傳下來。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1051-002",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第五單元 家鄉的節慶與禮俗",
  "lesson": "5-1 家鄉的傳統節慶",
  "node": 1051,
  "source_ref": "翰林 四上 社會 5-1 家鄉的傳統節慶（同主題原創，非課文題）；教育部《重編國語辭典修訂本》「端午節」條，萌典 https://www.moedict.tw/ （2026-11-20）",
  "curriculum_code": [
   "社會 Bc-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-fest-origin",
  "variant_group": "SO4-fest-origin",
  "level": 2,
  "type": "choice",
  "scene": "端午節快到了，老師說這個節日背後有一個古人的故事。",
  "stem": "相傳端午節吃粽子、划龍舟的習俗，是為了紀念哪一位古人？",
  "options": [
   "孔子",
   "李白",
   "屈原",
   "鄭成功"
  ],
  "answer": 2,
  "option_tags": [
   "teacher-day",
   "poet-confuse",
   "ok",
   "history-confuse"
  ],
  "option_why": [
   "孔子和教師節有關，不是端午節。",
   "李白是詩人，但和端午節的傳說無關。",
   "",
   "鄭成功和端午節的傳說無關。"
  ],
  "hints": [
   "第1層：這位古人是戰國時代楚國人。",
   "第2層：和他有關的節日在農曆五月初五。",
   "第3層：先刪掉一個：孔子和哪一個節日有關？"
  ],
  "explanation": "教育部辭典的解釋：相傳後人為了紀念戰國時楚國的屈原，在農曆五月初五有吃粽子、龍舟競渡等風俗。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1051-003",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第五單元 家鄉的節慶與禮俗",
  "lesson": "5-1 家鄉的傳統節慶",
  "node": 1051,
  "source_ref": "翰林 四上 社會 5-1 家鄉的傳統節慶（同主題原創，非課文題）；《紀念日及節日實施條例》第5條第1款第1目（114.05.28 華總一義字第11400053171號令制定公布，全國法規資料庫 https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0020095 ，沿革只有這一筆，資料整編截止 115-11-13；2026-11-20 查詢）",
  "curriculum_code": [
   "社會 Bc-Ⅱ-1",
   "社會 1a-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-fest-date",
  "variant_group": "SO4-fest-date",
  "level": 1,
  "type": "choice",
  "scene": "月曆上寫著：農曆新年快到了。",
  "stem": "春節是農曆的哪一天？",
  "options": [
   "五月五日",
   "八月十五日",
   "一月一日",
   "一月十五日"
  ],
  "answer": 2,
  "option_tags": [
   "duanwu",
   "midautumn",
   "ok",
   "lantern"
  ],
  "option_why": [
   "農曆五月五日是端午節。",
   "農曆八月十五日是中秋節。",
   "",
   "農曆一月十五日是元宵節。"
  ],
  "hints": [
   "第1層：春節是農曆新年。",
   "第2層：新年就是一年的開始。",
   "第3層：先刪掉一個：五月五日是哪一個節日？"
  ],
  "explanation": "依照《紀念日及節日實施條例》，春節是農曆一月一日，也就是農曆新年的第一天。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1051-004",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第五單元 家鄉的節慶與禮俗",
  "lesson": "5-1 家鄉的傳統節慶",
  "node": 1051,
  "source_ref": "翰林 四上 社會 5-1 家鄉的傳統節慶（同主題原創，非課文題）；《紀念日及節日實施條例》第5條第1款第4目（114.05.28 華總一義字第11400053171號令制定公布，全國法規資料庫 https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0020095 ，沿革只有這一筆，資料整編截止 115-11-13；2026-11-20 查詢）",
  "curriculum_code": [
   "社會 Bc-Ⅱ-1",
   "社會 1a-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-fest-date",
  "variant_group": "SO4-fest-date",
  "level": 2,
  "type": "number",
  "scene": "阿咕說：「端午節又叫『五月節』喔！」",
  "stem": "端午節是在農曆五月的第幾天？",
  "options": [],
  "answer": 5,
  "option_tags": null,
  "option_why": null,
  "unit_label": "日",
  "wrong_why": {
   "1": "農曆一月一日是春節。",
   "15": "農曆十五日是元宵節、中秋節的日子，端午節不是。"
  },
  "hints": [
   "第1層：端午節在農曆五月。",
   "第2層：這一天在五月的前十天裡。",
   "第3層：五月的第＿天。"
  ],
  "explanation": "依照《紀念日及節日實施條例》，端午節是農曆五月五日。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1051-005",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第五單元 家鄉的節慶與禮俗",
  "lesson": "5-1 家鄉的傳統節慶",
  "node": 1051,
  "source_ref": "翰林 四上 社會 5-1 家鄉的傳統節慶（同主題原創，非課文題）；《紀念日及節日實施條例》第5條第1款第2目（114.05.28 華總一義字第11400053171號令制定公布，全國法規資料庫 https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0020095 ，沿革只有這一筆，資料整編截止 115-11-13；2026-11-20 查詢）；教育部《重編國語辭典修訂本》「元宵節」條，萌典 https://www.moedict.tw/ （2026-11-20）",
  "curriculum_code": [
   "社會 Bc-Ⅱ-1",
   "社會 1a-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-fest-date",
  "variant_group": "SO4-fest-date",
  "level": 2,
  "type": "choice",
  "scene": "元宵節是新的一年裡，第一個月亮圓圓的晚上。",
  "stem": "元宵節是農曆的哪一天？",
  "options": [
   "八月十五日",
   "十二月最後一天",
   "一月一日",
   "一月十五日"
  ],
  "answer": 3,
  "option_tags": [
   "not-first",
   "eve",
   "newyear",
   "ok"
  ],
  "option_why": [
   "八月十五日也是月圓，但那是中秋節，不是新年第一個月圓。",
   "十二月最後一天是除夕。",
   "一月一日是春節。",
   ""
  ],
  "hints": [
   "第1層：要找新的一年裡的日子。",
   "第2層：農曆每個月十五日前後，月亮最圓。",
   "第3層：先刪掉一個：一月一日是哪一個節日？"
  ],
  "explanation": "元宵節是農曆一月十五日，是新年第一個月圓的晚上，所以叫「元宵」。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1051-006",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第五單元 家鄉的節慶與禮俗",
  "lesson": "5-1 家鄉的傳統節慶",
  "node": 1051,
  "source_ref": "翰林 四上 社會 5-1 家鄉的傳統節慶（同主題原創，非課文題）；教育部《重編國語辭典修訂本》「年夜飯」條，萌典 https://www.moedict.tw/ （2026-11-20）、教育部《重編國語辭典修訂本》「除夕」條，萌典 https://www.moedict.tw/ （2026-11-20）",
  "curriculum_code": [
   "社會 Bc-Ⅱ-1",
   "社會 2b-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-fest-newyear",
  "variant_group": "SO4-fest-newyear",
  "level": 1,
  "type": "choice",
  "scene": "除夕晚上，阿哲一家人圍著圓桌吃團圓飯。",
  "stem": "除夕夜家人團聚吃的這一餐，叫做什麼？",
  "options": [
   "年夜飯",
   "早午餐",
   "便當",
   "下午茶"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "irrelevant",
   "irrelevant",
   "irrelevant"
  ],
  "option_why": [
   "",
   "早午餐是早上和中午之間吃的。",
   "便當是平常帶著吃的飯。",
   "下午茶是下午吃的點心。"
  ],
  "hints": [
   "第1層：這一餐在除夕的晚上吃。",
   "第2層：除夕是一年的最後一天。",
   "第3層：先刪掉一個：便當是過節才吃的嗎？"
  ],
  "explanation": "除夕夜家人團聚所吃的餐宴叫做「年夜飯」。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1051-007",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第五單元 家鄉的節慶與禮俗",
  "lesson": "5-1 家鄉的傳統節慶",
  "node": 1051,
  "source_ref": "翰林 四上 社會 5-1 家鄉的傳統節慶（同主題原創，非課文題）；教育部《重編國語辭典修訂本》「春聯」條，萌典 https://www.moedict.tw/ （2026-11-20）",
  "curriculum_code": [
   "社會 Bc-Ⅱ-1",
   "社會 2b-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-fest-newyear",
  "variant_group": "SO4-fest-newyear",
  "level": 1,
  "type": "choice",
  "scene": "過年前，阿咕幫爺爺把寫著吉祥話的紅紙貼在大門兩旁。",
  "stem": "這種貼在門兩旁的紅紙，叫做什麼？",
  "options": [
   "賀卡",
   "春聯",
   "海報",
   "燈謎"
  ],
  "answer": 1,
  "option_tags": [
   "irrelevant",
   "ok",
   "irrelevant",
   "lantern"
  ],
  "option_why": [
   "賀卡是送給別人的卡片，不是貼在門旁。",
   "",
   "海報是宣傳用的，不是過年的習俗。",
   "燈謎是元宵節猜的謎語。"
  ],
  "hints": [
   "第1層：這是農曆新年的習俗。",
   "第2層：紅紙上寫的是吉祥的句子。",
   "第3層：先刪掉一個：燈謎是哪一個節日的活動？"
  ],
  "explanation": "農曆新年時，用紅紙寫上吉祥的聯語，貼在門的兩旁，叫做「春聯」。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1051-008",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第五單元 家鄉的節慶與禮俗",
  "lesson": "5-1 家鄉的傳統節慶",
  "node": 1051,
  "source_ref": "翰林 四上 社會 5-1 家鄉的傳統節慶（同主題原創，非課文題）；教育部《重編國語辭典修訂本》「壓歲錢」條，萌典 https://www.moedict.tw/ （2026-11-20）",
  "curriculum_code": [
   "社會 Bc-Ⅱ-1",
   "社會 2b-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-fest-newyear",
  "variant_group": "SO4-fest-newyear",
  "level": 2,
  "type": "choice",
  "scene": "除夕晚上，奶奶把紅包交給阿哲，說：「祝你新的一年平安長大！」",
  "stem": "除夕時長輩給小孩的這種錢，叫做什麼？",
  "options": [
   "車馬費",
   "零用錢",
   "壓歲錢",
   "獎學金"
  ],
  "answer": 2,
  "option_tags": [
   "irrelevant",
   "daily",
   "ok",
   "school"
  ],
  "option_why": [
   "車馬費是補助交通的錢。",
   "零用錢是平常給的，不一定在除夕。",
   "",
   "獎學金是成績好才發的。"
  ],
  "hints": [
   "第1層：這是除夕的習俗。",
   "第2層：錢通常裝在紅包裡。",
   "第3層：先刪掉一個：獎學金是過年才發的嗎？"
  ],
  "explanation": "依照教育部辭典，除夕時長輩給小孩的錢叫做「壓歲錢」。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1051-009",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第五單元 家鄉的節慶與禮俗",
  "lesson": "5-1 家鄉的傳統節慶",
  "node": 1051,
  "source_ref": "翰林 四上 社會 5-1 家鄉的傳統節慶（同主題原創，非課文題）；教育部《重編國語辭典修訂本》「燈謎」條，萌典 https://www.moedict.tw/ （2026-11-20）、教育部《重編國語辭典修訂本》「元宵節」條，萌典 https://www.moedict.tw/ （2026-11-20）",
  "curriculum_code": [
   "社會 Bc-Ⅱ-1",
   "社會 2b-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-fest-lantern",
  "variant_group": "SO4-fest-lantern",
  "level": 1,
  "type": "choice",
  "scene": "晚上，廣場掛滿了花燈，每盞燈下面都貼著一張謎語紙條。",
  "stem": "「猜燈謎」是哪一個節日的活動？",
  "options": [
   "端午節",
   "中秋節",
   "清明節",
   "元宵節"
  ],
  "answer": 3,
  "option_tags": [
   "duanwu",
   "midautumn",
   "qingming",
   "ok"
  ],
  "option_why": [
   "端午節是吃粽子、划龍舟。",
   "中秋節是賞月、吃月餅。",
   "清明節是掃墓祭祖。",
   ""
  ],
  "hints": [
   "第1層：這個節日晚上會掛很多燈。",
   "第2層：想一想每個節日的晚上，大家做什麼。",
   "第3層：先刪掉一個：端午節晚上會掛花燈猜謎嗎？"
  ],
  "explanation": "燈謎是元宵節時貼在花燈上讓人猜的謎語。元宵節晚上有賞燈、猜燈謎等活動。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1051-010",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第五單元 家鄉的節慶與禮俗",
  "lesson": "5-1 家鄉的傳統節慶",
  "node": 1051,
  "source_ref": "翰林 四上 社會 5-1 家鄉的傳統節慶（同主題原創，非課文題）；教育部《重編國語辭典修訂本》「小過年」條，萌典 https://www.moedict.tw/ （2026-11-20）、教育部《重編國語辭典修訂本》「元宵節」條，萌典 https://www.moedict.tw/ （2026-11-20）",
  "curriculum_code": [
   "社會 Bc-Ⅱ-1",
   "社會 2b-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-fest-lantern",
  "variant_group": "SO4-fest-lantern",
  "level": 2,
  "type": "choice",
  "scene": "阿嬤說：「過完這個節日，新年才算真正過完。所以大家也叫它『小過年』。」",
  "stem": "哪一個節日也被叫做「小過年」？",
  "options": [
   "元宵節",
   "中秋節",
   "端午節",
   "清明節"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "midautumn",
   "duanwu",
   "qingming"
  ],
  "option_why": [
   "",
   "中秋節在農曆八月，離新年很遠。",
   "端午節在農曆五月，離新年很遠。",
   "清明節在國曆四月，離新年很遠。"
  ],
  "hints": [
   "第1層：「小過年」離新年很近。",
   "第2層：想一想四個節日各在農曆幾月。",
   "第3層：先刪掉一個：中秋節在幾月？離新年近嗎？"
  ],
  "explanation": "教育部辭典：「小過年」是元宵節的別稱。元宵節在農曆一月十五日，是新年期間的最後一個大節日。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1051-011",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第五單元 家鄉的節慶與禮俗",
  "lesson": "5-1 家鄉的傳統節慶",
  "node": 1051,
  "source_ref": "翰林 四上 社會 5-1 家鄉的傳統節慶（同主題原創，非課文題）；教育部《重編國語辭典修訂本》「清明節」條，萌典 https://www.moedict.tw/ （2026-11-20）",
  "curriculum_code": [
   "社會 Bc-Ⅱ-1",
   "社會 2b-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-fest-qingming",
  "variant_group": "SO4-fest-qingming",
  "level": 1,
  "type": "choice",
  "scene": "四月初的連假，阿咕全家回到鄉下，和親戚一起整理祖先的墓。",
  "stem": "清明節時，很多人會做什麼事？",
  "options": [
   "划龍舟比賽",
   "回鄉掃墓祭祖",
   "全家一起賞月",
   "提燈籠猜謎"
  ],
  "answer": 1,
  "option_tags": [
   "duanwu",
   "ok",
   "midautumn",
   "lantern"
  ],
  "option_why": [
   "划龍舟是端午節的活動。",
   "",
   "賞月是中秋節的活動。",
   "猜燈謎是元宵節的活動。"
  ],
  "hints": [
   "第1層：阿咕全家回到鄉下做什麼？",
   "第2層：這是懷念祖先的節日。",
   "第3層：先刪掉一個：划龍舟是哪一個節日的活動？"
  ],
  "explanation": "清明節是祭祖、掃墓的節日，許多人會回到故鄉掃墓，懷念祖先。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1051-012",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第五單元 家鄉的節慶與禮俗",
  "lesson": "5-1 家鄉的傳統節慶",
  "node": 1051,
  "source_ref": "翰林 四上 社會 5-1 家鄉的傳統節慶（同主題原創，非課文題）；《紀念日及節日實施條例》第5條第1款第3目、第6條第1項第2款（114.05.28 華總一義字第11400053171號令制定公布，全國法規資料庫 https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0020095 ，沿革只有這一筆，資料整編截止 115-11-13；2026-11-20 查詢）；教育部《重編國語辭典修訂本》「清明節」條，萌典 https://www.moedict.tw/ （2026-11-20）",
  "curriculum_code": [
   "社會 Bc-Ⅱ-1",
   "社會 2b-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-fest-qingming",
  "variant_group": "SO4-fest-qingming",
  "level": 3,
  "type": "choice",
  "scene": "阿哲發現：春節、端午節、中秋節都是農曆固定的日子，清明節卻每年都在國曆四月初。",
  "stem": "清明節為什麼和其他傳統節日不一樣？",
  "options": [
   "清明節是外國傳來的",
   "清明節從來不放假",
   "清明原本是節氣的名稱",
   "清明節每年用抽籤決定"
  ],
  "answer": 2,
  "option_tags": [
   "foreign-confuse",
   "holiday-wrong",
   "ok",
   "irrelevant"
  ],
  "option_why": [
   "清明節是臺灣流傳已久的傳統節日。",
   "依法律規定，清明節放假一日。",
   "",
   "清明節的日子不是抽籤決定的。"
  ],
  "hints": [
   "第1層：清明節的日子，是看國曆還是農曆來定？",
   "第2層：想一想：月曆上還有立春、冬至，這些是什麼日子？",
   "第3層：先刪掉一個：清明節是外國傳來的嗎？"
  ],
  "explanation": "清明原本是二十四節氣的名稱，落在國曆四月四日到六日之間，所以法律規定清明節「定於清明日」，不是農曆固定的某一天。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1051-013",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第五單元 家鄉的節慶與禮俗",
  "lesson": "5-1 家鄉的傳統節慶",
  "node": 1051,
  "source_ref": "翰林 四上 社會 5-1 家鄉的傳統節慶（同主題原創，非課文題）；教育部《重編國語辭典修訂本》「龍舟」條，萌典 https://www.moedict.tw/ （2026-11-20）、教育部《重編國語辭典修訂本》「端午節」條，萌典 https://www.moedict.tw/ （2026-11-20）",
  "curriculum_code": [
   "社會 Bc-Ⅱ-1",
   "社會 2b-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-fest-duanwu",
  "variant_group": "SO4-fest-duanwu",
  "level": 1,
  "type": "choice",
  "scene": "端午節那天，河邊擠滿了加油的人，鼓聲咚咚響。",
  "stem": "端午節時，許多地方會舉辦哪一種比賽？",
  "options": [
   "賽跑比賽",
   "拔河比賽",
   "跳繩比賽",
   "龍舟比賽"
  ],
  "answer": 3,
  "option_tags": [
   "irrelevant",
   "irrelevant",
   "irrelevant",
   "ok"
  ],
  "option_why": [
   "賽跑不是端午節的傳統活動。",
   "拔河不是端午節的傳統活動。",
   "跳繩不是端午節的傳統活動。",
   ""
  ],
  "hints": [
   "第1層：比賽在河邊舉行。",
   "第2層：這個比賽和端午節的傳說有關。",
   "第3層：先刪掉一個：賽跑會用到河嗎？"
  ],
  "explanation": "端午節有龍舟競渡的風俗，許多地方會在河上舉辦龍舟比賽。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1051-014",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第五單元 家鄉的節慶與禮俗",
  "lesson": "5-1 家鄉的傳統節慶",
  "node": 1051,
  "source_ref": "翰林 四上 社會 5-1 家鄉的傳統節慶（同主題原創，非課文題）；教育部《重編國語辭典修訂本》「粽子」條，萌典 https://www.moedict.tw/ （2026-11-20）、教育部《重編國語辭典修訂本》「香包」條，萌典 https://www.moedict.tw/ （2026-11-20）、教育部《重編國語辭典修訂本》「月餅」條，萌典 https://www.moedict.tw/ （2026-11-20）、教育部《重編國語辭典修訂本》「燈謎」條，萌典 https://www.moedict.tw/ （2026-11-20）",
  "curriculum_code": [
   "社會 Bc-Ⅱ-1",
   "社會 2b-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-fest-duanwu",
  "variant_group": "SO4-fest-duanwu",
  "level": 2,
  "type": "multi",
  "scene": "阿咕要做一張「端午節」的海報。",
  "stem": "下面哪些是端午節的習俗？（選出所有正確的）",
  "options": [
   "吃月餅",
   "吃粽子",
   "佩戴香包",
   "猜燈謎"
  ],
  "answer": [
   1,
   2
  ],
  "option_tags": [
   "midautumn",
   "ok",
   "ok",
   "lantern"
  ],
  "option_why": [
   "吃月餅是中秋節的習俗。",
   "",
   "",
   "猜燈謎是元宵節的習俗。"
  ],
  "hints": [
   "第1層：端午節在農曆五月五日。",
   "第2層：端午節吃的食物用竹葉包起來。",
   "第3層：每個習俗都想一想：是哪一個節日的？"
  ],
  "explanation": "端午節有吃粽子、佩戴香包的習俗；吃月餅是中秋節，猜燈謎是元宵節。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1051-015",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第五單元 家鄉的節慶與禮俗",
  "lesson": "5-1 家鄉的傳統節慶",
  "node": 1051,
  "source_ref": "翰林 四上 社會 5-1 家鄉的傳統節慶（同主題原創，非課文題）；教育部《重編國語辭典修訂本》「中秋節」條，萌典 https://www.moedict.tw/ （2026-11-20）、教育部《重編國語辭典修訂本》「月餅」條，萌典 https://www.moedict.tw/ （2026-11-20）",
  "curriculum_code": [
   "社會 Bc-Ⅱ-1",
   "社會 2b-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-fest-midautumn",
  "variant_group": "SO4-fest-midautumn",
  "level": 1,
  "type": "choice",
  "scene": "農曆八月十五日晚上，月亮又大又圓，阿哲全家坐在院子裡。",
  "stem": "中秋節晚上，很多家庭會一起做什麼？",
  "options": [
   "吃月餅賞月",
   "划龍舟包粽子",
   "提燈籠猜謎",
   "貼春聯放鞭炮"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "duanwu",
   "lantern",
   "newyear"
  ],
  "option_why": [
   "",
   "划龍舟、包粽子是端午節的習俗。",
   "猜燈謎是元宵節的活動。",
   "貼春聯是過年的習俗。"
  ],
  "hints": [
   "第1層：月亮又大又圓。",
   "第2層：這天全家會團聚。",
   "第3層：先刪掉一個：划龍舟是哪一個節日的事？"
  ],
  "explanation": "中秋節是農曆八月十五日，民俗在這天全家團聚，吃月餅、賞月。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1051-016",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第五單元 家鄉的節慶與禮俗",
  "lesson": "5-1 家鄉的傳統節慶",
  "node": 1051,
  "source_ref": "翰林 四上 社會 5-1 家鄉的傳統節慶（同主題原創，非課文題）；教育部《重編國語辭典修訂本》「中秋節」條，萌典 https://www.moedict.tw/ （2026-11-20）",
  "curriculum_code": [
   "社會 Bc-Ⅱ-1",
   "社會 2b-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-fest-midautumn",
  "variant_group": "SO4-fest-midautumn",
  "level": 3,
  "type": "choice",
  "scene": "阿咕想知道「中秋」這兩個字是什麼意思。",
  "stem": "「中秋」這個名字是怎麼來的？",
  "options": [
   "秋天最冷的一天",
   "在秋季三個月的中間",
   "秋天剛開始的那天",
   "秋天的最後一天"
  ],
  "answer": 1,
  "option_tags": [
   "irrelevant",
   "ok",
   "start",
   "end"
  ],
  "option_why": [
   "中秋不是指最冷的一天。",
   "",
   "中秋不是秋天的開始。",
   "中秋不是秋天的結束。"
  ],
  "hints": [
   "第1層：想一想：「中」這個字，可以造哪些詞？",
   "第2層：農曆的秋季有七、八、九三個月。",
   "第3層：先刪掉一個：中秋是秋天的最後一天嗎？"
  ],
  "explanation": "教育部辭典：農曆八月十五日因為在秋季三個月的中間，所以叫做「中秋節」。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1051-017",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第五單元 家鄉的節慶與禮俗",
  "lesson": "5-1 家鄉的傳統節慶",
  "node": 1051,
  "source_ref": "翰林 四上 社會 5-1 家鄉的傳統節慶（同主題原創，非課文題）；《紀念日及節日實施條例》第5條第1款第2、4、6目（114.05.28 華總一義字第11400053171號令制定公布，全國法規資料庫 https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0020095 ，沿革只有這一筆，資料整編截止 115-11-13；2026-11-20 查詢）",
  "curriculum_code": [
   "社會 1a-Ⅱ-2",
   "社會 Bc-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-fest-order",
  "variant_group": "SO4-fest-order",
  "level": 2,
  "type": "order",
  "scene": "阿哲要把三個節日，依照農曆日期排在年曆上。",
  "stem": "依照農曆一年中的先後順序排好。",
  "options": [
   "元宵節",
   "中秋節",
   "端午節"
  ],
  "answer": [
   0,
   2,
   1
  ],
  "option_tags": null,
  "option_why": null,
  "hints": [
   "第1層：先想每個節日在農曆幾月。",
   "第2層：端午節又叫「五月節」，另外兩個節日呢？",
   "第3層：排好後檢查：月份是不是由小排到大？"
  ],
  "explanation": "元宵節農曆一月十五日、端午節農曆五月五日、中秋節農曆八月十五日，所以順序是元宵節→端午節→中秋節。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1051-018",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第五單元 家鄉的節慶與禮俗",
  "lesson": "5-1 家鄉的傳統節慶",
  "node": 1051,
  "source_ref": "翰林 四上 社會 5-1 家鄉的傳統節慶（同主題原創，非課文題）；《紀念日及節日實施條例》第5條第1款第1、2、8目（114.05.28 華總一義字第11400053171號令制定公布，全國法規資料庫 https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0020095 ，沿革只有這一筆，資料整編截止 115-11-13；2026-11-20 查詢）",
  "curriculum_code": [
   "社會 1a-Ⅱ-2",
   "社會 Bc-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-fest-order",
  "variant_group": "SO4-fest-order",
  "level": 3,
  "type": "order",
  "scene": "阿咕要把過年期間的三個日子，依照發生的先後排好。",
  "stem": "依照日期的先後順序排好。",
  "options": [
   "元宵節",
   "春節",
   "除夕"
  ],
  "answer": [
   2,
   1,
   0
  ],
  "option_tags": null,
  "option_why": null,
  "hints": [
   "第1層：除夕是一年的第一天，還是最後一天？",
   "第2層：春節是新年的第一天。",
   "第3層：排好後檢查：日期有沒有一個比一個晚？"
  ],
  "explanation": "除夕是農曆十二月的最後一天，第二天是春節（農曆一月一日），再過十四天是元宵節（一月十五日）。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1051-019",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第五單元 家鄉的節慶與禮俗",
  "lesson": "5-1 家鄉的傳統節慶",
  "node": 1051,
  "source_ref": "翰林 四上 社會 5-1 家鄉的傳統節慶（同主題原創，非課文題）；原住民族文化事業基金會「各族歲時祭儀」https://www.ipcf.org.tw/zh-TW/Festival/List ；原住民族委員會〈一百十五年度原住民族歲時祭儀放假日期〉，行政院公報第031卷第206期（2025-11-03）中文欄（法源法律網轉存 PDF https://www.rootlaw.com.tw/Attach/S-Doc/03211411030001-001.pdf ，pdftotext 抽字，2026-11-20）；圓崇國小 114 學年度四年級社會課程計畫（翰林版 4 上）第五單元第 1 課，https://course.cyc.edu.tw/upfile/course114/sub1/15938915883899863.pdf （2026-11-20）",
  "curriculum_code": [
   "社會 Bc-Ⅱ-1",
   "社會 2b-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-fest-indigenous",
  "variant_group": "SO4-fest-indigenous",
  "level": 2,
  "type": "choice",
  "scene": "暑假時，阿哲在電視上看到阿美族部落舉行祭儀，族人穿著傳統服飾跳舞。",
  "stem": "阿美族為了感謝收穫而舉行的歲時祭儀，中文通常叫做什麼？",
  "options": [
   "播種祭",
   "年祭",
   "豐年祭",
   "祖靈祭"
  ],
  "answer": 2,
  "option_tags": [
   "opposite",
   "other-tribe",
   "ok",
   "thao"
  ],
  "option_why": [
   "播種是要開始種，不是感謝收穫。",
   "原民會公告的名單上，阿美族沒有「年祭」。",
   "",
   "祖靈祭是課本介紹的邵族祭儀。"
  ],
  "hints": [
   "第1層：這個祭儀和農作物收成有關。",
   "第2層：先刪掉一個：播種是要開始種，還是收成了？",
   "第3層：祖靈祭是課本介紹哪一族的？再刪掉一個。"
  ],
  "explanation": "原住民族委員會公告的阿美族歲時祭儀中，感謝收穫的是「豐年祭（收穫祭）」。各部落的族語名稱不一樣，例如 Ilisin、Kiluma’an、Malalikid，舉行的日子也不同。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1051-020",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第五單元 家鄉的節慶與禮俗",
  "lesson": "5-1 家鄉的傳統節慶",
  "node": 1051,
  "source_ref": "翰林 四上 社會 5-1 家鄉的傳統節慶（同主題原創，非課文題）；原住民族文化事業基金會「各族歲時祭儀」https://www.ipcf.org.tw/zh-TW/Festival/List ；原住民族委員會〈一百十五年度原住民族歲時祭儀放假日期〉，行政院公報第031卷第206期（2025-11-03）中文欄（法源法律網轉存 PDF https://www.rootlaw.com.tw/Attach/S-Doc/03211411030001-001.pdf ，pdftotext 抽字，2026-11-20）；圓崇國小 114 學年度四年級社會課程計畫（翰林版 4 上）第五單元第 1 課，https://course.cyc.edu.tw/upfile/course114/sub1/15938915883899863.pdf （2026-11-20）",
  "curriculum_code": [
   "社會 Bc-Ⅱ-1",
   "社會 2b-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-fest-indigenous",
  "variant_group": "SO4-fest-indigenous",
  "level": 2,
  "type": "choice",
  "scene": "社會課除了阿美族，也介紹了邵族的歲時祭儀。",
  "stem": "在原住民族委員會公告的歲時祭儀名單上，下面哪一個是邵族的祭儀？",
  "options": [
   "感恩祭",
   "收穫祭",
   "豐年祭",
   "祖靈祭"
  ],
  "answer": 3,
  "option_tags": [
   "other-tribe",
   "other-tribe",
   "amis",
   "ok"
  ],
  "option_why": [
   "名單上，邵族沒有「感恩祭」。",
   "名單上，邵族沒有「收穫祭」。",
   "名單上，邵族沒有「豐年祭」；豐年祭是阿美族等族群的祭儀。",
   ""
  ],
  "hints": [
   "第1層：想一想：社會課介紹邵族時，說過哪一個祭典？",
   "第2層：課本說，這個祭儀也是邵族的新年。",
   "第3層：先刪掉一個：豐年祭是哪一族常見的祭儀？"
  ],
  "explanation": "原住民族委員會公告的歲時祭儀名單上，邵族有「祖靈祭（Lus’an）」，另外還有播種祭、狩獵祭。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1051-021",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第五單元 家鄉的節慶與禮俗",
  "lesson": "5-1 家鄉的傳統節慶",
  "node": 1051,
  "source_ref": "翰林 四上 社會 5-1 家鄉的傳統節慶（同主題原創，非課文題）；《紀念日及節日實施條例》第5條第1款第9目、第6條第1項第3款（114.05.28 華總一義字第11400053171號令制定公布，全國法規資料庫 https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0020095 ，沿革只有這一筆，資料整編截止 115-11-13；2026-11-20 查詢）",
  "curriculum_code": [
   "社會 Bc-Ⅱ-1",
   "社會 2b-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-fest-indigenous",
  "variant_group": "SO4-fest-indigenous",
  "level": 3,
  "type": "choice",
  "scene": "阿咕看到新聞：原住民族的族人可以依照自己族群的歲時祭儀放假。",
  "stem": "依照法律，原住民族歲時祭儀的放假日期由哪一個機關公告？",
  "options": [
   "原住民族委員會",
   "衛生福利部",
   "交通部",
   "經濟部"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "wrong-agency",
   "wrong-agency",
   "wrong-agency"
  ],
  "option_why": [
   "",
   "衛生福利部管衛生和福利，不負責公告祭儀日期。",
   "交通部管交通，不負責公告祭儀日期。",
   "經濟部管經濟，不負責公告祭儀日期。"
  ],
  "hints": [
   "第1層：要找和原住民族事務有關的機關。",
   "第2層：這個機關會先問過各族部落的意見。",
   "第3層：先刪掉一個：交通部管的是什麼事？"
  ],
  "explanation": "《紀念日及節日實施條例》規定：原住民族委員會要先看各族的習俗，也要問過部落的意見，再公告放假的日期。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1051-022",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第五單元 家鄉的節慶與禮俗",
  "lesson": "5-1 家鄉的傳統節慶",
  "node": 1051,
  "source_ref": "翰林 四上 社會 5-1 家鄉的傳統節慶（同主題原創，非課文題）；圓崇國小 114 學年度四年級社會課程計畫（翰林版 4 上）第五單元第 1 課，https://course.cyc.edu.tw/upfile/course114/sub1/15938915883899863.pdf （2026-11-20）",
  "curriculum_code": [
   "社會 2b-Ⅱ-1",
   "社會 2b-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-fest-respect",
  "variant_group": "SO4-fest-indigenous",
  "level": 2,
  "type": "choice",
  "scene": "阿哲和家人要去部落參觀祭典，出發前在討論要注意什麼。",
  "stem": "參觀別的族群的祭典時，下面哪一種做法最合適？",
  "options": [
   "拿走場地裡的物品",
   "遵守部落的規定和說明",
   "大聲批評不一樣的習俗",
   "隨意走進祭典的場地"
  ],
  "answer": 1,
  "option_tags": [
   "disrespect",
   "ok",
   "disrespect",
   "disrespect"
  ],
  "option_why": [
   "不可以拿走場地裡的物品。",
   "",
   "對不同的文化要尊重，不要批評。",
   "祭典場地要依照部落的規定進出。"
  ],
  "hints": [
   "第1層：每個族群都有自己的文化。",
   "第2層：想一想，主人希望客人怎麼做？",
   "第3層：先刪掉一個：可以拿走場地裡的物品嗎？"
  ],
  "explanation": "不同族群有不同的節慶與祭典。參觀時要遵守部落的規定、聽從說明，用尊重和欣賞的態度認識不同的文化。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1051-023",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第五單元 家鄉的節慶與禮俗",
  "lesson": "5-1 家鄉的傳統節慶",
  "node": 1051,
  "source_ref": "翰林 四上 社會 5-1 家鄉的傳統節慶（同主題原創，非課文題；第 9 章 S8 在地情境）；臺北市五常國小 114 學年四年級社會教學計畫（翰林）第五單元第 1 課 活動一「我們的新年」 https://tten.tp.edu.tw/Login/Downment?grade=4&spid=e137d288-3af4-4f85-93f2-457ae757298e&subject=Society （2026-12-19 查詢）",
  "curriculum_code": [
   "社會 Bc-Ⅱ-1",
   "社會 1a-Ⅱ-3"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-fest-newyear",
  "variant_group": "SO4-fest-newyear",
  "level": 1,
  "type": "choice",
  "scene": "台史博的志工拿出一張老照片：以前的人過年，一家人圍著桌子吃飯，門上貼著春聯。",
  "stem": "照片裡的事，哪一個現在過年也常常看得到？",
  "options": [
   "在河上划龍舟",
   "吃年夜飯、貼春聯",
   "全家吃月餅賞月",
   "回鄉掃墓祭祖"
  ],
  "answer": 1,
  "option_tags": [
   "duanwu",
   "ok",
   "midautumn",
   "qingming"
  ],
  "option_why": [
   "划龍舟是端午節的活動。",
   "",
   "吃月餅賞月是中秋節的活動。",
   "掃墓祭祖是清明節的活動。"
  ],
  "hints": [
   "第1層：照片拍的是哪一個節日？",
   "第2層：想一想你家現在怎麼過年。",
   "第3層：先刪掉一個：划龍舟是哪一個節日的事？"
  ],
  "explanation": "老照片裡過年吃年夜飯、貼春聯，現在很多家庭過年也這樣做。有些過節的習俗，從以前一直流傳到現在。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": false,
  "reviewer": "",
  "reviewed_at": ""
 },
 {
  "id": "CH4-1041-001",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元（單元名稱待查證）",
  "lesson": "第十課 海中的熱帶雨林",
  "node": 1041,
  "source_ref": "翰林 四上 國語 第十課〈海中的熱帶雨林〉生字「礁」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-1",
   "國語 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-sound",
  "variant_group": "CH4-sound-L10",
  "level": 1,
  "type": "choice",
  "scene": "潛水員在清澈的海裡，看見一大片礁石。",
  "stem": "「礁石」的「礁」，注音是哪一個？",
  "options": [
   "ㄐㄧㄠ",
   "ㄐㄧㄠˋ",
   "ㄑㄧㄠˊ",
   "ㄐㄧㄡ"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "tone-4",
   "initial-q",
   "final-iou"
  ],
  "option_why": [
   "",
   "「礁」是第一聲，不是第四聲。",
   "ㄑㄧㄠˊ是「樵」的音。",
   "韻母是ㄧㄠ，不是ㄧㄡ。"
  ],
  "hints": [
   "第1層：「礁」是石字旁，右邊是「焦」。",
   "第2層：想一想右邊的「焦」怎麼念。",
   "第3層：先刪掉一個：韻母是ㄧㄠ還是ㄧㄡ？"
  ],
  "explanation": "「礁」念ㄐㄧㄠ，和「焦」同音；海裡或河裡的岩石叫做「礁」，所以是石字旁。",
  "read_aloud": "none",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1041-002",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元（單元名稱待查證）",
  "lesson": "第十課 海中的熱帶雨林",
  "node": 1041,
  "source_ref": "翰林 四上 國語 第十課〈海中的熱帶雨林〉生字「隙」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-1",
   "國語 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-sound",
  "variant_group": "CH4-sound-L10",
  "level": 1,
  "type": "choice",
  "scene": "風從窗戶的小縫隙吹進來，涼涼的。",
  "stem": "「縫隙」的「隙」，注音是哪一個？",
  "options": [
   "ㄒㄧˊ",
   "ㄒㄧˋ",
   "ㄒㄧㄠˋ",
   "ㄐㄧˋ"
  ],
  "answer": 1,
  "option_tags": [
   "tone-2",
   "ok",
   "final-iao",
   "initial-j"
  ],
  "option_why": [
   "「隙」是第四聲，不是第二聲。",
   "",
   "韻母是ㄧ，不是ㄧㄠ。",
   "聲母是ㄒ，不是ㄐ。"
  ],
  "hints": [
   "第1層：「隙」的聲母和「西」一樣。",
   "第2層：它的聲調和「細」一樣。",
   "第3層：先刪掉一個：聲母和「西」一樣，會是ㄐ嗎？"
  ],
  "explanation": "「隙」念ㄒㄧˋ（第四聲），意思是裂縫、空隙，例如「縫隙」「孔隙」。",
  "read_aloud": "none",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1041-003",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元（單元名稱待查證）",
  "lesson": "第十課 海中的熱帶雨林",
  "node": 1041,
  "source_ref": "翰林 四上 國語 第十課〈海中的熱帶雨林〉生字「藻」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-1",
   "國語 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-sound",
  "variant_group": "CH4-sound-L10",
  "level": 2,
  "type": "choice",
  "scene": "水族館的大水箱裡，海藻隨著水流輕輕擺動。",
  "stem": "「海藻」的「藻」，注音是哪一個？",
  "options": [
   "ㄗㄠˋ",
   "ㄘㄠˇ",
   "ㄗㄠˇ",
   "ㄓㄠˇ"
  ],
  "answer": 2,
  "option_tags": [
   "tone-4",
   "initial-c",
   "ok",
   "initial-zh"
  ],
  "option_why": [
   "ㄗㄠˋ是「乾燥」的「燥」，「藻」是第三聲。",
   "ㄘㄠˇ是「草」的音，聲母不同。",
   "",
   "聲母是ㄗ，不是ㄓ。"
  ],
  "hints": [
   "第1層：「藻」的下面和「洗澡」的「澡」一樣。",
   "第2層：想一想「洗澡」的「澡」怎麼念。",
   "第3層：先刪掉一個：聲母是ㄗ還是ㄓ？"
  ],
  "explanation": "「藻」念ㄗㄠˇ，和「洗澡」的「澡」同音；水草植物的總稱叫「藻」，例如海藻、水藻。",
  "read_aloud": "none",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1041-004",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元（單元名稱待查證）",
  "lesson": "第十課 海中的熱帶雨林",
  "node": 1041,
  "source_ref": "翰林 四上 國語 第十課〈海中的熱帶雨林〉生字「繽」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-1",
   "國語 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-sound",
  "variant_group": "CH4-sound-L10",
  "level": 2,
  "type": "choice",
  "scene": "花園裡開滿了花，五彩繽紛，好漂亮。",
  "stem": "「繽紛」的「繽」，注音是哪一個？",
  "options": [
   "ㄅㄧㄥ",
   "ㄆㄧㄣ",
   "ㄅㄧㄣˋ",
   "ㄅㄧㄣ"
  ],
  "answer": 3,
  "option_tags": [
   "final-ing",
   "initial-p",
   "tone-4",
   "ok"
  ],
  "option_why": [
   "韻母是ㄧㄣ，不是ㄧㄥ。",
   "聲母是ㄅ，不是ㄆ。",
   "「繽」是第一聲，不是第四聲。",
   ""
  ],
  "hints": [
   "第1層：「繽」的右邊是「賓」。",
   "第2層：想一想「賓客」的「賓」怎麼念。",
   "第3層：先刪掉一個：聲母是ㄅ還是ㄆ？"
  ],
  "explanation": "「繽」念ㄅㄧㄣ，和「賓」同音。「繽紛」念ㄅㄧㄣ ㄈㄣ，形容又多又熱鬧的樣子。",
  "read_aloud": "none",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1041-005",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元（單元名稱待查證）",
  "lesson": "第十課 海中的熱帶雨林",
  "node": 1041,
  "source_ref": "翰林 四上 國語 第十課〈海中的熱帶雨林〉生字「縫」（多音字）（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-4",
   "國語 4-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-polysemy",
  "variant_group": "CH4-poly-L10",
  "level": 3,
  "type": "choice",
  "scene": "阿哲說：「『縫』有兩個念法，ㄈㄥˊ和ㄈㄥˋ。」",
  "stem": "哪一句的「縫」念ㄈㄥˋ（第四聲）？",
  "options": [
   "牆上有一道長長的裂縫。",
   "奶奶幫我縫好破掉的褲子。",
   "媽媽正在縫補舊衣服。",
   "姊姊用針線縫了一個小布包。"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "verb-feng2",
   "verb-feng2",
   "verb-feng2"
  ],
  "option_why": [
   "",
   "這裡是用針線縫，念ㄈㄥˊ。",
   "「縫補」念ㄈㄥˊ ㄅㄨˇ。",
   "這裡是用針線縫，念ㄈㄥˊ。"
  ],
  "hints": [
   "第1層：用針線做的動作，念第二聲。",
   "第2層：念第四聲的「縫」，是一個東西，不是動作。",
   "第3層：先刪掉一個：用針線縫褲子，念第幾聲？"
  ],
  "explanation": "「縫」當動作（用針線縫補）念ㄈㄥˊ；當名詞（空隙、裂開的地方）念ㄈㄥˋ，例如「裂縫」「縫隙」「門縫」。",
  "read_aloud": "none",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1041-006",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元（單元名稱待查證）",
  "lesson": "第十課 海中的熱帶雨林",
  "node": 1041,
  "source_ref": "翰林 四上 國語 第十課〈海中的熱帶雨林〉生字「縫」（多音字）（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-4",
   "國語 4-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-polysemy",
  "variant_group": "CH4-poly-L10",
  "level": 3,
  "type": "choice",
  "scene": "阿咕在找「縫」念ㄈㄥˊ（第二聲）的句子。",
  "stem": "哪一句的「縫」念ㄈㄥˊ（第二聲）？",
  "options": [
   "小螃蟹躲進石頭的縫隙。",
   "爸爸把鈕釦縫回襯衫上。",
   "地震後，路面出現裂縫。",
   "陽光從門縫照進來。"
  ],
  "answer": 1,
  "option_tags": [
   "noun-feng4",
   "ok",
   "noun-feng4",
   "noun-feng4"
  ],
  "option_why": [
   "「縫隙」念ㄈㄥˋ ㄒㄧˋ。",
   "",
   "「裂縫」念ㄌㄧㄝˋ ㄈㄥˋ。",
   "「門縫」是門的空隙，念ㄈㄥˋ。"
  ],
  "hints": [
   "第1層：先找出哪一句的「縫」是動作。",
   "第2層：動作的「縫」要用到針線。",
   "第3層：先刪掉一個：「門縫」是動作還是空隙？"
  ],
  "explanation": "「把鈕釦縫回去」是用針線做的動作，念ㄈㄥˊ；「門縫」「縫隙」「裂縫」都是空隙，念ㄈㄥˋ。",
  "read_aloud": "none",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1041-007",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元（單元名稱待查證）",
  "lesson": "第十課 海中的熱帶雨林",
  "node": 1041,
  "source_ref": "翰林 四上 國語 第十課〈海中的熱帶雨林〉生字「稱」（多義字）（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-4",
   "國語 4-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-polysemy",
  "variant_group": "CH4-poly-L10",
  "level": 2,
  "type": "choice",
  "scene": "市場的阿姨把一袋番薯放在秤上，說：「我來稱一稱有多重。」",
  "stem": "「稱一稱有多重」的「稱」，是什麼意思？",
  "options": [
   "說別人好話",
   "把東西拿起來",
   "量東西的輕重",
   "叫做、叫作"
  ],
  "answer": 2,
  "option_tags": [
   "praise",
   "lift",
   "ok",
   "call"
  ],
  "option_why": [
   "「稱讚」的「稱」才是說好話。",
   "稱重量不是只把東西拿起來。",
   "",
   "「大家稱他小博士」的「稱」才是叫做。"
  ],
  "hints": [
   "第1層：阿姨把番薯放在什麼上面？",
   "第2層：她想知道番薯有多重。",
   "第3層：先刪掉一個：阿姨是在說番薯的好話嗎？"
  ],
  "explanation": "「稱」有好幾個意思。這裡的「稱」是用秤量東西的輕重；「稱讚」是說好話，「稱他小博士」是叫做。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1041-008",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元（單元名稱待查證）",
  "lesson": "第十課 海中的熱帶雨林",
  "node": 1041,
  "source_ref": "翰林 四上 國語 第十課〈海中的熱帶雨林〉生字「礁」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-4",
   "國語 Ab-Ⅱ-3"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-shape",
  "variant_group": "CH4-shape-L10",
  "level": 1,
  "type": "choice",
  "scene": "退潮後，海邊露出了一塊塊黑色的岩石。",
  "stem": "「海邊的（　）石」，括號裡要填哪個字？",
  "options": [
   "焦",
   "樵",
   "蕉",
   "礁"
  ],
  "answer": 3,
  "option_tags": [
   "fire",
   "wood",
   "grass",
   "ok"
  ],
  "option_why": [
   "「焦」和火有關，例如烤焦。",
   "「樵」和木柴有關，例如樵夫。",
   "「蕉」是植物，例如香蕉。",
   ""
  ],
  "hints": [
   "第1層：要填的字和岩石有關。",
   "第2層：四個字的部首都不一樣，看部首找意思。",
   "第3層：先刪掉一個：「蕉」是植物還是岩石？"
  ],
  "explanation": "海中或河中的岩石叫「礁石」，所以用石字旁的「礁」。焦、樵、蕉的右邊或下面一樣，但意思不同。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1041-009",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元（單元名稱待查證）",
  "lesson": "第十課 海中的熱帶雨林",
  "node": 1041,
  "source_ref": "翰林 四上 國語 第十課〈海中的熱帶雨林〉語詞「面積」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-4",
   "國語 Ab-Ⅱ-3"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-shape",
  "variant_group": "CH4-shape-L10",
  "level": 2,
  "type": "choice",
  "scene": "阿哲量了教室的長和寬，想知道教室地板有多大。",
  "stem": "「教室的面（　）」，括號裡要填哪個字？",
  "options": [
   "積",
   "蹟",
   "漬",
   "績"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "foot",
   "water",
   "silk"
  ],
  "option_why": [
   "",
   "「蹟」用在「古蹟」「事蹟」。",
   "「漬」是汙痕，例如「汙漬」。",
   "「績」用在「成績」「功績」。"
  ],
  "hints": [
   "第1層：要填的字有「堆疊、聚集」的意思。",
   "第2層：四個字右邊一樣，看左邊的部首。",
   "第3層：先刪掉一個：「成績」的「績」是大小的意思嗎？"
  ],
  "explanation": "平面或物體表面的大小叫「面積」，用禾字旁的「積」。績、蹟、漬的右邊一樣，意思都不同。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1041-010",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元（單元名稱待查證）",
  "lesson": "第十課 海中的熱帶雨林",
  "node": 1041,
  "source_ref": "翰林 四上 國語 第十課〈海中的熱帶雨林〉生字「撈」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-4",
   "國語 Ab-Ⅱ-3"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-shape",
  "variant_group": "CH4-shape-L10",
  "level": 2,
  "type": "choice",
  "scene": "池塘裡漂著好多落葉，阿咕拿網子來幫忙。",
  "stem": "「用網子把落葉（　）起來」，括號裡要填哪個字？",
  "options": [
   "嘮",
   "撈",
   "澇",
   "勞"
  ],
  "answer": 1,
  "option_tags": [
   "mouth",
   "ok",
   "water",
   "power"
  ],
  "option_why": [
   "「嘮」用在「嘮叨」，是一直說話。",
   "",
   "「澇」是水災，不是動作。",
   "「勞」是辛勤做事，例如「勞動」。"
  ],
  "hints": [
   "第1層：這是一個用手做的動作。",
   "第2層：四個字裡都有「勞」，看多出來的部首找意思。",
   "第3層：先刪掉一個：「嘮叨」是用手做的事嗎？"
  ],
  "explanation": "從液體裡取出東西叫「撈」，要用手，所以是手字旁，例如「打撈」「撈魚」。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1041-011",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元（單元名稱待查證）",
  "lesson": "第十課 海中的熱帶雨林",
  "node": 1041,
  "source_ref": "翰林 四上 國語 第十課〈海中的熱帶雨林〉生字「捕」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-4",
   "國語 Ab-Ⅱ-3"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-shape",
  "variant_group": "CH4-shape-L10",
  "level": 2,
  "type": "choice",
  "scene": "夜裡，貓頭鷹睜大眼睛，在田邊找老鼠。",
  "stem": "「貓頭鷹在夜裡（　）捉老鼠」，括號裡要填哪個字？",
  "options": [
   "哺",
   "浦",
   "捕",
   "補"
  ],
  "answer": 2,
  "option_tags": [
   "mouth",
   "water",
   "ok",
   "cloth"
  ],
  "option_why": [
   "「哺」是餵食，例如「哺乳」。",
   "「浦」是水邊。",
   "",
   "「補」和衣服有關，例如「補衣服」。"
  ],
  "hints": [
   "第1層：「捉」是用手做的動作。",
   "第2層：四個字右邊一樣，看部首找意思。",
   "第3層：先刪掉一個：「補衣服」和捉老鼠有關嗎？"
  ],
  "explanation": "「捕」是捉拿的意思，手字旁，例如「捕捉」「捕撈」。補、哺、浦的右邊一樣，但部首不同。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1041-013",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元（單元名稱待查證）",
  "lesson": "第十課 海中的熱帶雨林",
  "node": 1041,
  "source_ref": "翰林 四上 國語 第十課〈海中的熱帶雨林〉生字「藻」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-3",
   "國語 4-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-radical",
  "variant_group": "CH4-radical-L10",
  "level": 1,
  "type": "choice",
  "scene": "阿哲在查字典，想找「藻」這個字。",
  "stem": "「藻」的部首是什麼？",
  "options": [
   "木",
   "口",
   "水",
   "艸"
  ],
  "answer": 3,
  "option_tags": [
   "part-wood",
   "part-mouth",
   "part-water",
   "ok"
  ],
  "option_why": [
   "「藻」下面有「木」，但不是部首。",
   "「藻」裡面有「口」，但不是部首。",
   "「藻」的下面有三點水，但不是部首。",
   ""
  ],
  "hints": [
   "第1層：藻是水裡的植物。",
   "第2層：把「藻」拆開來看，每個部分各和什麼有關？",
   "第3層：先刪掉一個：「藻」裡面的「口」是部首嗎？"
  ],
  "explanation": "「藻」的部首是「艸」（草字頭），因為藻是水草植物的總稱。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1041-014",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元（單元名稱待查證）",
  "lesson": "第十課 海中的熱帶雨林",
  "node": 1041,
  "source_ref": "翰林 四上 國語 第十課〈海中的熱帶雨林〉生字「隙」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-3",
   "國語 4-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-radical",
  "variant_group": "CH4-radical-L10",
  "level": 3,
  "type": "choice",
  "scene": "阿咕說：「『隙』的左邊是一個『⻖』，可是它是哪一個部首呢？」",
  "stem": "「隙」的部首是什麼？",
  "options": [
   "阜",
   "日",
   "邑",
   "小"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "part-sun",
   "right-side",
   "part-small"
  ],
  "option_why": [
   "",
   "「隙」裡有「日」，但不是部首。",
   "⻖在字的右邊時才是「邑」，例如「都」。",
   "「隙」右邊有「小」，但不是部首。"
  ],
  "hints": [
   "第1層：「⻖」在左邊或右邊，部首不一樣。",
   "第2層：想一想：「院」「陸」的「⻖」在哪一邊？",
   "第3層：先刪掉一個：「都」的「⻖」在右邊，和「隙」一樣嗎？"
  ],
  "explanation": "「⻖」在字的左邊是「阜」部，例如隙、陸、院；在字的右邊是「邑」部，例如都、郵。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1041-015",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元（單元名稱待查證）",
  "lesson": "第十課 海中的熱帶雨林",
  "node": 1041,
  "source_ref": "翰林 四上 國語 第十課〈海中的熱帶雨林〉生字「繽」「紛」「縫」「珊」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-3",
   "國語 4-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-radical",
  "variant_group": "CH4-radical-L10",
  "level": 2,
  "type": "multi",
  "scene": "阿哲把本課的四個生字寫在卡片上：繽、紛、縫、珊。",
  "stem": "哪些字的部首是「糸」？（選出所有正確的）",
  "options": [
   "繽",
   "珊",
   "紛",
   "縫"
  ],
  "answer": [
   0,
   2,
   3
  ],
  "option_tags": [
   "ok",
   "jade",
   "ok",
   "ok"
  ],
  "option_why": [
   "",
   "「珊」是玉字旁，部首是「玉」。",
   "",
   ""
  ],
  "hints": [
   "第1層：「糸」常常在字的左邊。",
   "第2層：和線、布有關的字，常常是「糸」部。",
   "第3層：四個字都要看，可能不只一個是。"
  ],
  "explanation": "繽、紛、縫的部首都是「糸」；「珊」的部首是「玉」，在字的左邊寫成像「王」的樣子，叫做玉字旁（斜玉旁）。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1041-016",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元（單元名稱待查證）",
  "lesson": "第十課 海中的熱帶雨林",
  "node": 1041,
  "source_ref": "翰林 四上 國語 第十課〈海中的熱帶雨林〉生字「株」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-9"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-measure-word",
  "variant_group": "CH4-word-L10",
  "level": 2,
  "type": "choice",
  "scene": "植樹節那天，全班一起在校園種樹苗。",
  "stem": "「一（　）小樹苗」，括號裡用哪個量詞最合適？",
  "options": [
   "頭",
   "株",
   "隻",
   "張"
  ],
  "answer": 1,
  "option_tags": [
   "animal",
   "ok",
   "animal",
   "flat"
  ],
  "option_why": [
   "「頭」用在大的動物，例如一頭牛。",
   "",
   "「隻」用在動物，例如一隻貓。",
   "「張」用在平平的東西，例如一張紙。"
  ],
  "hints": [
   "第1層：樹苗是植物，不是動物。",
   "第2層：要找計算花草樹木的量詞。",
   "第3層：先刪掉一個：「隻」是用在動物還是植物？"
  ],
  "explanation": "「株」可以當量詞，用來計算花草樹木，例如「一株小樹苗」「兩株玫瑰」。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1041-017",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元（單元名稱待查證）",
  "lesson": "第十課 海中的熱帶雨林",
  "node": 1041,
  "source_ref": "翰林 四上 國語 第十課〈海中的熱帶雨林〉生字「存」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-1",
   "國語 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-stroke-count",
  "variant_group": "CH4-word-L10",
  "level": 2,
  "type": "number",
  "scene": "阿咕用手指在桌上寫「存」這個字，一邊寫一邊數。",
  "stem": "「存」一共有幾畫？",
  "options": [],
  "answer": 6,
  "option_tags": null,
  "option_why": null,
  "unit_label": "畫",
  "wrong_why": {
   "5": "「子」有三畫，左上方的部分也有三畫，合起來不是 5 畫。",
   "7": "「存」左上方的部分只有 3 畫，不是 4 畫。"
  },
  "hints": [
   "第1層：先寫左上方的部分，再寫「子」。",
   "第2層：「子」有 3 畫。",
   "第3層：寫完再數一次：左上方和「子」都數到了嗎？"
  ],
  "explanation": "「存」一共 6 畫：左上方的部分（一、丿、丨）3 畫，加上「子」3 畫。",
  "read_aloud": "none",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1041-018",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元（單元名稱待查證）",
  "lesson": "第十課 海中的熱帶雨林",
  "node": 1041,
  "source_ref": "翰林 四上 國語 第十課〈海中的熱帶雨林〉語詞「繽紛」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-5",
   "國語 Ab-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-meaning",
  "variant_group": "CH4-meaning-L10",
  "level": 1,
  "type": "choice",
  "scene": "煙火在夜空中綻放，紅的、黃的、綠的，五彩繽紛。",
  "stem": "「繽紛」是什麼意思？",
  "options": [
   "安靜又冷清的樣子",
   "只有一種顏色的樣子",
   "顏色多又熱鬧的樣子",
   "黑暗又看不清的樣子"
  ],
  "answer": 2,
  "option_tags": [
   "opposite",
   "opposite",
   "ok",
   "irrelevant"
  ],
  "option_why": [
   "繽紛是很熱鬧的，不是冷清。",
   "五彩表示顏色很多，不是一種。",
   "",
   "煙火很亮，不是看不清。"
  ],
  "hints": [
   "第1層：煙火有紅的、黃的、綠的。",
   "第2層：「五彩」表示顏色怎麼樣？",
   "第3層：先刪掉一個：煙火只有一種顏色嗎？"
  ],
  "explanation": "「繽紛」是東西又多又熱鬧的樣子，常用來形容顏色很多，例如「五彩繽紛」。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1041-019",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元（單元名稱待查證）",
  "lesson": "第十課 海中的熱帶雨林",
  "node": 1041,
  "source_ref": "翰林 四上 國語 第十課〈海中的熱帶雨林〉語詞「生存」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-5",
   "國語 Ab-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-meaning",
  "variant_group": "CH4-meaning-L10",
  "level": 2,
  "type": "choice",
  "scene": "沙漠裡很少下雨，仙人掌卻還是能好好的活下來。",
  "stem": "「仙人掌能在沙漠中生存」的「生存」，是什麼意思？",
  "options": [
   "開出漂亮的花朵",
   "把東西存起來",
   "生下很多孩子",
   "活著，讓生命持續"
  ],
  "answer": 3,
  "option_tags": [
   "irrelevant",
   "part-meaning",
   "part-meaning",
   "ok"
  ],
  "option_why": [
   "開花不是生存的意思。",
   "「存錢」的「存」才是存起來。",
   "生存不是生孩子。",
   ""
  ],
  "hints": [
   "第1層：情境說仙人掌能好好的怎麼樣？",
   "第2層：想一想：仙人掌如果不能生存，會變成什麼樣子？",
   "第3層：先刪掉一個：這裡的「存」是存錢嗎？"
  ],
  "explanation": "「生存」是活著、讓生命持續的意思。這裡的「存」是存在、活著，不是存錢的存。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1041-020",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元（單元名稱待查證）",
  "lesson": "第十課 海中的熱帶雨林",
  "node": 1041,
  "source_ref": "翰林 四上 國語 第十課〈海中的熱帶雨林〉語詞「縫隙」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-5",
   "國語 Ab-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-meaning",
  "variant_group": "CH4-meaning-L10",
  "level": 2,
  "type": "choice",
  "scene": "小螃蟹一聽到腳步聲，就鑽進石頭的縫隙裡。",
  "stem": "「縫隙」是什麼意思？",
  "options": [
   "很窄的空隙",
   "又大又深的洞穴",
   "石頭上的花紋",
   "用針線縫好的地方"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "size-confuse",
   "irrelevant",
   "feng2-confuse"
  ],
  "option_why": [
   "",
   "縫隙是窄窄的，不是又大又深。",
   "花紋不是空隙。",
   "縫隙的「縫」念ㄈㄥˋ，不是針線縫。"
  ],
  "hints": [
   "第1層：小螃蟹鑽進去躲起來。",
   "第2層：想一想：石頭和石頭靠得很近，中間會留下什麼？",
   "第3層：先刪掉一個：石頭上的花紋，螃蟹鑽得進去嗎？"
  ],
  "explanation": "「縫隙」是裂開或露出來的狹長空隙。小螃蟹個子小，可以躲進石頭之間的縫隙。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1041-021",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元（單元名稱待查證）",
  "lesson": "第十課 海中的熱帶雨林",
  "node": 1041,
  "source_ref": "翰林 四上 國語 第十課〈海中的熱帶雨林〉語詞「珊瑚礁」（教育百科詞條釋義）（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-5",
   "國語 Ab-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-meaning",
  "variant_group": "CH4-meaning-L10",
  "level": 3,
  "type": "choice",
  "scene": "阿哲在海洋館的看板上讀到「珊瑚礁」這個詞。",
  "stem": "依照字典的解釋，「珊瑚礁」是怎麼形成的？",
  "options": [
   "火山噴出的石頭掉進海裡",
   "珊瑚和石灰質遺骸長期堆積",
   "漁夫把石頭丟進海裡堆成",
   "海浪把沙子堆成一座山"
  ],
  "answer": 1,
  "option_tags": [
   "volcano",
   "ok",
   "human",
   "sand"
  ],
  "option_why": [
   "珊瑚礁不是火山的石頭。",
   "",
   "珊瑚礁不是人丟石頭堆成的。",
   "珊瑚礁不是沙子堆成的。"
  ],
  "hints": [
   "第1層：想一想：珊瑚是石頭，還是動物？",
   "第2層：想一想：動物死掉以後，硬硬的部分會怎麼樣？",
   "第3層：先刪掉一個：珊瑚礁是漁夫丟石頭堆成的嗎？"
  ],
  "explanation": "字典說：珊瑚礁是由珊瑚和石灰質遺骸構成的礁石。遺骸就是生物死掉以後留下的部分。珊瑚蟲硬硬的骨骼一層層堆起來，過了很久就變成珊瑚礁。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1041-022",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元（單元名稱待查證）",
  "lesson": "第十課 海中的熱帶雨林",
  "node": 1041,
  "source_ref": "翰林 四上 國語 第十課〈海中的熱帶雨林〉語詞「汙染」「捕撈」「面積」「生存」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-6",
   "國語 4-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-use",
  "variant_group": "CH4-meaning-L10",
  "level": 2,
  "type": "choice",
  "scene": "新聞報導說，有工廠偷偷把廢水排進河裡。",
  "stem": "「工廠排出的廢水，會（　）河川。」括號裡填哪個語詞最合適？",
  "options": [
   "面積",
   "生存",
   "汙染",
   "捕撈"
  ],
  "answer": 2,
  "option_tags": [
   "wrong-word",
   "wrong-word",
   "ok",
   "wrong-word"
  ],
  "option_why": [
   "「面積」是大小，不能放在這裡。",
   "「生存」是活著，不合句意。",
   "",
   "「捕撈」是在水中捕捉，不是弄髒。"
  ],
  "hints": [
   "第1層：廢水會讓河川變得怎麼樣？",
   "第2層：把四個語詞一個一個放進句子裡，念念看。",
   "第3層：先刪掉一個：「面積」是說一個地方的大小，放進來通順嗎？"
  ],
  "explanation": "「汙染」是弄髒的意思。工廠的廢水會汙染河川，讓河裡的生物不容易生存。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1041-023",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第四單元（單元名稱待查證）",
  "lesson": "第十課 海中的熱帶雨林",
  "node": 1041,
  "source_ref": "翰林 四上 國語 第十課〈海中的熱帶雨林〉語詞「捕撈」「汙染」「繽紛」「縫隙」（教育百科生字表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-6",
   "國語 4-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-use",
  "variant_group": "CH4-poly-L10",
  "level": 2,
  "type": "choice",
  "scene": "清晨，一艘艘漁船開出港口。",
  "stem": "「漁船在海上（　）魚蝦。」括號裡填哪個語詞最合適？",
  "options": [
   "繽紛",
   "縫隙",
   "汙染",
   "捕撈"
  ],
  "answer": 3,
  "option_tags": [
   "wrong-word",
   "wrong-word",
   "wrong-word",
   "ok"
  ],
  "option_why": [
   "「繽紛」形容顏色多，不是動作。",
   "「縫隙」是空隙，不是動作。",
   "「汙染」是弄髒，不合句意。",
   ""
  ],
  "hints": [
   "第1層：漁船出海要做什麼事？",
   "第2層：把四個語詞一個一個放進句子裡，念念看。",
   "第3層：先刪掉一個：「繽紛」是一個動作嗎？"
  ],
  "explanation": "「捕撈」是在水中捕捉、打撈。漁船出海捕撈魚蝦；過度捕撈會讓海裡的魚變少。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 }
];
