/*
 * 勇者大冒險II — 第 2 章（新北市）戰鬥草稿資料：怪物 9 隻、野怪配置 9 張圖、題目 88 題
 * 由工具產生（tools/build_battle_ch02_draft.js），請勿手動修改。來源：第 2 章劇本、關卡、數值，數值總表 v1.2，及審查後題庫。
 * 除錯專用：不在 index.html 的 script 清單裡；只有本機 ?debug=1 載入第 2 章白模時才合併。怪物的圖借台北章現成的（draft_art）。
 */
window.MONSTERS_C02_DRAFT = {
 "c02_seabreeze": {
  "kind": "wild",
  "stars": [
   1,
   2
  ],
  "boss": false,
  "name": "捲捲海風",
  "sprite": "mon_strap",
  "level": 5,
  "hp": 14,
  "atk": 7,
  "cat": "在地自然系",
  "elem": "風",
  "tpl": "快腳",
  "agi": 14,
  "pdef": 6,
  "mdef": 6,
  "six": {
   "STR": 7,
   "VIT": 12,
   "AGI": 14,
   "INT": 7,
   "SPI": 12,
   "LUK": 9
  },
  "skill": {
   "name": "鹹鹹大旋風",
   "rate": 0.2,
   "act": "捲起帶鹽粒的旋風，吹得睜不開眼"
  },
  "exp": 5,
  "gold": 4,
  "drops": [
   {
    "item": "c02_uncle_hat",
    "rate": 0.6,
    "quest": "Q4_C02_S8",
    "need": 1,
    "maps": [
     "N06",
     "N02"
    ],
    "cond": {
     "not": {
      "flag": "IT_C02_HAT"
     }
    }
   },
   {
    "item": "c02_lens_cap",
    "rate": 0.6,
    "quest": "Q4_C02_S8",
    "need": 1,
    "maps": [
     "N06",
     "N02"
    ],
    "cond": {
     "all": [
      {
       "flag": "IT_C02_HAT"
      },
      {
       "not": {
        "flag": "IT_C02_LENS"
       }
      }
     ]
    }
   },
   {
    "item": "c02_trip_map",
    "rate": 0.6,
    "quest": "Q4_C02_S8",
    "need": 1,
    "maps": [
     "N06",
     "N02"
    ],
    "cond": {
     "all": [
      {
       "flag": "IT_C02_LENS"
      },
      {
       "not": {
        "flag": "IT_C02_MAP"
       }
      }
     ]
    }
   },
   {
    "item": "herb",
    "rate": 0.03
   }
  ],
  "desc": "淡水河口的海風捲成一團，帶著鹹鹹的鹽粒到處轉。",
  "wake": "捲捲海風散成一陣微風，飄走了。",
  "draft_art": true,
  "draft_art_from": "mon_strap",
  "q_nodes": [
   "國語-1021",
   "數學-1020",
   "自然-1013",
   "社會-1021"
  ]
 },
 "c02_clay_compass": {
  "kind": "wild",
  "stars": [
   1,
   2
  ],
  "boss": false,
  "name": "陶土指北針",
  "sprite": "mon_compass",
  "level": 6,
  "hp": 24,
  "atk": 7,
  "cat": "在地自然系",
  "elem": "土",
  "tpl": "硬殼",
  "agi": 9,
  "pdef": 13,
  "mdef": 5,
  "six": {
   "STR": 7,
   "VIT": 26,
   "AGI": 9,
   "INT": 7,
   "SPI": 10,
   "LUK": 10
  },
  "skill": {
   "name": "陶土轉轉暈",
   "rate": 0.2,
   "act": "指針狂轉，甩出一圈軟陶土"
  },
  "exp": 6,
  "gold": 4,
  "drops": [
   {
    "item": "c02_clay",
    "rate": 0.6,
    "quest": "Q4_C02_M2",
    "need": 3
   },
   {
    "item": "herb",
    "rate": 0.03
   }
  ],
  "desc": "轉轉指北針的親戚，外殼是素燒陶土，有拉坯的紋路。",
  "wake": "陶土指北針指著北方，滾走了。",
  "draft_art": true,
  "draft_art_from": "mon_compass",
  "q_nodes": [
   "國語-1021",
   "數學-1020",
   "自然-1013",
   "社會-1021"
  ]
 },
 "c02_lantern_bug": {
  "kind": "wild",
  "stars": [
   1,
   2
  ],
  "boss": false,
  "name": "發條小天燈",
  "sprite": "mon_bookworm",
  "level": 7,
  "hp": 25,
  "atk": 9,
  "cat": "發條機關",
  "elem": "光",
  "tpl": "發條機關",
  "agi": 11,
  "pdef": 12,
  "mdef": 9,
  "six": {
   "STR": 9,
   "VIT": 24,
   "AGI": 11,
   "INT": 9,
   "SPI": 18,
   "LUK": 10
  },
  "skill": {
   "name": "閃閃強光",
   "rate": 0.2,
   "act": "燈泡忽然變亮，閃得眼睛花花的"
  },
  "exp": 6,
  "gold": 4,
  "drops": [
   {
    "item": "c02_trim_knife",
    "rate": 0.6,
    "quest": "Q4_C02_M2",
    "need": 1
   },
   {
    "item": "c02_old_ticket",
    "rate": 0.6,
    "quest": "Q4_C02_S5",
    "need": 3
   },
   {
    "item": "herb",
    "rate": 0.03
   }
  ],
  "desc": "怪盜做的發條機關，裡面是燈泡、不是火，飄來飄去叼東西。",
  "wake": "發條小天燈停機了，燈泡熄掉，掉出小發條。",
  "draft_art": true,
  "draft_art_from": "mon_bookworm",
  "q_nodes": [
   "國語-1021",
   "數學-1020",
   "自然-1013",
   "社會-1021"
  ]
 },
 "c02_fog_steam": {
  "kind": "wild",
  "stars": [
   1,
   2
  ],
  "boss": false,
  "name": "山城霧團",
  "sprite": "mon_steam",
  "level": 8,
  "hp": 21,
  "atk": 10,
  "cat": "在地自然系",
  "elem": "水",
  "tpl": "飄浮",
  "agi": 17,
  "pdef": 6,
  "mdef": 15,
  "six": {
   "STR": 10,
   "VIT": 12,
   "AGI": 17,
   "INT": 10,
   "SPI": 30,
   "LUK": 11
  },
  "skill": {
   "name": "濃霧細雨",
   "rate": 0.2,
   "act": "把四周變成濃霧，飄下細細的雨"
  },
  "exp": 6,
  "gold": 4,
  "drops": [
   {
    "item": "herb",
    "rate": 0.05
   }
  ],
  "desc": "九份山城的霧聚成的怪物，是噗噗蒸氣團的親戚。",
  "wake": "山城霧團散開了，看得到遠方。",
  "draft_art": true,
  "draft_art_from": "mon_steam",
  "q_nodes": [
   "國語-1021",
   "數學-1020",
   "自然-1013",
   "社會-1021"
  ]
 },
 "c02_coal_bug": {
  "kind": "wild",
  "stars": [
   1,
   2
  ],
  "boss": false,
  "name": "發條煤灰蟲",
  "sprite": "mon_clockbug",
  "level": 9,
  "hp": 30,
  "atk": 12,
  "cat": "發條機關",
  "elem": "金",
  "tpl": "發條機關",
  "agi": 14,
  "pdef": 14,
  "mdef": 11,
  "six": {
   "STR": 12,
   "VIT": 28,
   "AGI": 14,
   "INT": 12,
   "SPI": 22,
   "LUK": 12
  },
  "skill": {
   "name": "煤灰噴噴",
   "rate": 0.2,
   "act": "噴出一小團煤灰，咳咳"
  },
  "exp": 7,
  "gold": 4,
  "drops": [
   {
    "item": "herb",
    "rate": 0.03
   }
  ],
  "desc": "發條小蟲的親戚，在礦坑裡滾了一身煤灰。",
  "wake": "發條煤灰蟲停機了，掉出小齒輪。",
  "draft_art": true,
  "draft_art_from": "mon_clockbug",
  "q_nodes": [
   "國語-1021",
   "數學-1020",
   "自然-1013",
   "社會-1021"
  ]
 },
 "c02_e_drill": {
  "name": "發條鑽岩機咚咚號",
  "short_name": "咚咚號",
  "sprite": "mon_e_minecart",
  "level": 10,
  "hp": 105,
  "atk": 16,
  "kind": "elite",
  "cat": "發條機關",
  "elem": "土",
  "tpl": "發條機關",
  "agi": 15,
  "pdef": 17,
  "mdef": 13,
  "six": {
   "STR": 16,
   "VIT": 34,
   "AGI": 15,
   "INT": 16,
   "SPI": 26,
   "LUK": 13
  },
  "stars": [
   2,
   2
  ],
  "skill": {
   "name": "咚咚連鑽",
   "rate": 0.3,
   "act": "鈍圓鑽頭咚咚咚敲地面，碎石跳起來"
  },
  "exp": 29,
  "gold": 19,
  "drops": [
   {
    "item": "herb",
    "rate": 0.5
   },
   {
    "item": "c02_meibu",
    "rate": 0.2
   }
  ],
  "boss": false,
  "escort": "c02_coal_bug",
  "desc": "礦坑裡的鑽岩機裝上了發條鑰匙，鈍圓的鑽頭咚咚咚敲個不停。",
  "wake": "咚咚號停機了，鑽頭掉了下來。",
  "draft_art": true,
  "draft_art_from": "mon_e_minecart",
  "q_nodes": [
   "國語-1021",
   "數學-1020",
   "自然-1013",
   "社會-1021"
  ]
 },
 "c02_mb_blower": {
  "name": "發條吹燈機呼呼號",
  "short_name": "呼呼號",
  "sprite": "boss_dudu",
  "level": 10,
  "hp": 205,
  "atk": 15,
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
  "cat": "發條機關",
  "elem": "闇",
  "kind": "mboss",
  "agi": 18,
  "pdef": 13,
  "mdef": 13,
  "six": {
   "STR": 15,
   "VIT": 26,
   "AGI": 18,
   "INT": 15,
   "SPI": 26,
   "LUK": 13
  },
  "stars": [
   2,
   3
  ],
  "skill": {
   "name": "一片漆黑",
   "rate": 0.35,
   "act": "風箱一壓，把坑道燈全吹暗"
  },
  "exp": 74,
  "gold": 47,
  "drops": [],
  "boss": true,
  "phases": 1,
  "phase_q": 3,
  "last_q_level": 3,
  "ref_mobs": [
   "c02_coal_bug"
  ],
  "dialog_before": "D_BOSS_C02_BLOWER_A",
  "dialog_after": "D_C02_ND2_LIT",
  "dialog_again": "D_BOSS_C02_BLOWER_AGAIN",
  "desc": "怪盜做的發條吹燈機，風箱一壓，就把坑道的燈全吹暗。",
  "wake": "呼呼號的發條轉完了，洩了氣，坑道燈重新亮起。",
  "draft_art": true,
  "draft_art_from": "boss_dudu",
  "q_nodes": [
   "國語-1021",
   "數學-1020",
   "自然-1013",
   "社會-1021"
  ]
 },
 "b02_lanternmaster": {
  "name": "天燈師傅",
  "sprite": "boss_b01_appraiser",
  "level": 10,
  "hp": 164,
  "atk": 14,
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
  "cat": "怪盜",
  "elem": "水",
  "kind": "tboss1",
  "agi": 18,
  "pdef": 13,
  "mdef": 13,
  "six": {
   "STR": 14,
   "VIT": 26,
   "AGI": 18,
   "INT": 14,
   "SPI": 26,
   "LUK": 13
  },
  "stars": [
   2,
   3
  ],
  "skill": {
   "name": "潑墨惡作劇",
   "rate": 0.35,
   "act": "毛筆一甩，墨汁和紙片滿天飛"
  },
  "exp": 74,
  "gold": 47,
  "drops": [],
  "boss": true,
  "next_stage": "b02_piaopiao",
  "phases": 1,
  "phase_q": 2,
  "dialog_before": "D_BOSS_C02_LANTERN_A",
  "dialog_after": "D_BOSS_C02_REVEAL",
  "dialog_phase": {
   "2": "D_BOSS_C02_LANTERN_P2",
   "3": "D_BOSS_C02_LANTERN_P3"
  },
  "dialog_again": "D_BOSS_C02_LANTERN_AGAIN",
  "desc": "在鐵道盡頭幫人寫願望的天燈師傅，好像在打什麼主意。",
  "wake": "師傅手上的天燈掉在鐵軌上——被識破了！",
  "draft_art": true,
  "draft_art_from": "boss_b01_appraiser",
  "q_nodes": [
   "國語-1021",
   "數學-1020",
   "自然-1013",
   "社會-1021"
  ]
 },
 "b02_piaopiao": {
  "name": "發條天燈飄飄號",
  "short_name": "飄飄號",
  "sprite": "boss_b01_bengbeng",
  "level": 11,
  "hp": 218,
  "atk": 16,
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
  "cat": "發條機關",
  "elem": "木",
  "kind": "tboss2",
  "agi": 19,
  "pdef": 14,
  "mdef": 14,
  "six": {
   "STR": 16,
   "VIT": 28,
   "AGI": 19,
   "INT": 16,
   "SPI": 28,
   "LUK": 14
  },
  "stars": [
   2,
   3
  ],
  "skill": {
   "name": "竹圈旋轉",
   "rate": 0.35,
   "act": "竹圈骨架轉起來，帶著紙燈罩繞圈撞過來（只發光、不用火）"
  },
  "exp": 79,
  "gold": 49,
  "drops": [],
  "boss": true,
  "stage": 2,
  "phases": 1,
  "phase_q": 2,
  "dialog_before": "D_BOSS_C02_PIAO_A",
  "dialog_after": "D_BOSS_C02_PIAO_B",
  "dialog_phase": {
   "2": "D_BOSS_C02_PIAO_P2",
   "3": "D_BOSS_C02_PIAO_P3"
  },
  "dialog_again": "D_BOSS_C02_PIAO_AGAIN",
  "desc": "怪盜做的發條大天燈，竹圈骨架、紙燈罩，裡面只有燈泡。",
  "wake": "飄飄號停機了；怪盜被吊著飛走了。",
  "draft_art": true,
  "draft_art_from": "boss_b01_bengbeng",
  "q_nodes": [
   "國語-1021",
   "數學-1020",
   "自然-1013",
   "社會-1021"
  ]
 }
};
window.ITEMS_C02_DRAFT = {};
window.ITEM_ON_GET_C02_DRAFT = {
 "c02_clay": {
  "var_count": "C02_CLAY"
 },
 "c02_trim_knife": {
  "flag": "IT_C02_TRIM_KNIFE"
 }
};
window.SPAWNS_C02_DRAFT = {
 "N02": [
  {
   "monster": "c02_seabreeze",
   "count": 1,
   "area": [
    1,
    36,
    7,
    10
   ],
   "note": "八里左岸草地（西）"
  },
  {
   "monster": "c02_seabreeze",
   "count": 1,
   "area": [
    8,
    39,
    10,
    6
   ],
   "note": "八里左岸草地（中）"
  },
  {
   "monster": "c02_seabreeze",
   "count": 1,
   "area": [
    18,
    39,
    10,
    6
   ],
   "note": "八里左岸草地（東）"
  },
  {
   "monster": "c02_clay_compass",
   "count": 1,
   "area": [
    28,
    36,
    6,
    10
   ],
   "note": "八里草坡"
  },
  {
   "monster": "c02_clay_compass",
   "count": 1,
   "area": [
    34,
    37,
    8,
    9
   ],
   "note": "八里草坡"
  }
 ],
 "N03": [
  {
   "monster": "c02_clay_compass",
   "count": 2,
   "area": [
    3,
    15,
    15,
    8
   ],
   "note": "鶯歌車站西邊空地"
  },
  {
   "monster": "c02_clay_compass",
   "count": 1,
   "area": [
    40,
    30,
    20,
    6
   ],
   "note": "河畔東側公園"
  }
 ],
 "N04": [
  {
   "monster": "c02_lantern_bug",
   "count": 2,
   "area": [
    36,
    27,
    20,
    8
   ],
   "note": "鐵道南邊東側草地（發條小天燈）"
  },
  {
   "monster": "c02_lantern_bug",
   "count": 1,
   "area": [
    2,
    21,
    11,
    15
   ],
   "note": "鐵道南邊東側草地（發條小天燈）"
  },
  {
   "monster": "c02_clay_compass",
   "count": 1,
   "area": [
    13,
    34,
    7,
    12
   ],
   "note": "鐵道南邊西側山坡（抵達地圖，用 Lv6 陶土指北針；離車站最遠的一角）"
  },
  {
   "monster": "c02_clay_compass",
   "count": 1,
   "area": [
    25,
    38,
    15,
    6
   ],
   "note": "鐵道南邊西側山坡（抵達地圖，用 Lv6 陶土指北針；離車站最遠的一角）"
  },
  {
   "monster": "c02_lantern_bug",
   "count": 1,
   "area": [
    18,
    16,
    8,
    9
   ],
   "note": "礦場廣場（鐵道北邊、聚落西側）；關卡 2 手修新增"
  },
  {
   "monster": "b02_lanternmaster",
   "count": 1,
   "area": [
    62,
    24,
    1,
    1
   ],
   "boss": true,
   "at": {
    "x": 62,
    "y": 24
   },
   "respawn": "never",
   "quest": "Q4_C02_M5",
   "note": "鐵道盡頭（菁桐站旁軌道末端車擋前）；接下 M5 後才出現；第一段→第二段 b02_piaopiao；M5 完成後不再出現"
  }
 ],
 "N05": [
  {
   "monster": "c02_lantern_bug",
   "count": 2,
   "area": [
    13,
    27,
    17,
    11
   ],
   "note": "山坡西側"
  },
  {
   "monster": "c02_fog_steam",
   "count": 2,
   "area": [
    30,
    28,
    14,
    10
   ],
   "note": "山坡東側（山霧）"
  }
 ],
 "N06": [
  {
   "monster": "c02_seabreeze",
   "count": 3,
   "area": [
    11,
    20,
    20,
    15
   ],
   "note": "第一區（西南）"
  },
  {
   "monster": "c02_fog_steam",
   "count": 2,
   "area": [
    29,
    20,
    16,
    12
   ],
   "note": "第一、二區之間"
  }
 ],
 "ND1": [
  {
   "monster": "c02_coal_bug",
   "count": 1,
   "area": [
    14,
    9,
    20,
    8
   ],
   "note": "轉轍大廳（休息點那一側不放）"
  },
  {
   "monster": "c02_coal_bug",
   "count": 1,
   "area": [
    40,
    31,
    8,
    8
   ],
   "note": "岔路①盡頭：廢棄採煤面"
  },
  {
   "monster": "c02_fog_steam",
   "count": 2,
   "area": [
    2,
    2,
    8,
    15
   ],
   "note": "西廳（加寬到 8 格寬，2 隻）"
  },
  {
   "monster": "c02_e_drill",
   "count": 1,
   "area": [
    4,
    8,
    1,
    1
   ],
   "boss": true,
   "at": {
    "x": 4,
    "y": 8
   },
   "respawn": "never",
   "elite": true,
   "group": [
    "c02_coal_bug"
   ],
   "note": "西廳固定位置（帶 1 隻煤灰蟲；可選）"
  }
 ],
 "ND2": [
  {
   "monster": "c02_coal_bug",
   "count": 2,
   "area": [
    34,
    14,
    11,
    14
   ],
   "note": "東側坑道"
  },
  {
   "monster": "c02_coal_bug",
   "count": 1,
   "area": [
    36,
    29,
    10,
    6
   ],
   "note": "岔路③盡頭：積水坑"
  },
  {
   "monster": "c02_mb_blower",
   "count": 1,
   "area": [
    39,
    10,
    1,
    1
   ],
   "boss": true,
   "at": {
    "x": 39,
    "y": 10
   },
   "respawn": "never",
   "quest": "Q4_C02_M4",
   "note": "迷宮小頭目呼呼號（擋在往大廳的坑道）"
  }
 ],
 "WL1": [
  {
   "monster": "c02_lantern_bug",
   "count": 1,
   "area": [
    34,
    17,
    11,
    8
   ],
   "note": "F1 錯路空地（東）北半；柵門出口 4 格、落點 5 格外"
  },
  {
   "monster": "c02_fog_steam",
   "count": 1,
   "area": [
    1,
    6,
    8,
    9
   ],
   "note": "F2 錯路空地（西）北半；寶箱 4 格外"
  },
  {
   "monster": "c02_lantern_bug",
   "count": 1,
   "area": [
    24,
    1,
    13,
    7
   ],
   "note": "F3 錯路空地（北）"
  },
  {
   "monster": "c02_fog_steam",
   "count": 1,
   "area": [
    15,
    8,
    13,
    6
   ],
   "note": "主路 F2→F3（3～5 格寬林道）"
  },
  {
   "monster": "c02_lantern_bug",
   "count": 1,
   "area": [
    33,
    7,
    13,
    7
   ],
   "note": "主路 F3→上坡口（4 格寬）"
  },
  {
   "monster": "c02_fog_steam",
   "count": 1,
   "area": [
    10,
    17,
    11,
    6
   ],
   "note": "主路 F1→F2（6 排寬林間空地）"
  }
 ],
 "WL2": [
  {
   "monster": "c02_fog_steam",
   "count": 1,
   "area": [
    1,
    11,
    14,
    18
   ],
   "note": "西邊樹林＋西邊小路（寶箱、告示 4 格外；落點 5 格外）"
  },
  {
   "monster": "c02_fog_steam",
   "count": 1,
   "area": [
    10,
    28,
    16,
    6
   ],
   "note": "下緣小路（4 格寬；落點 5 格外）"
  },
  {
   "monster": "c02_lantern_bug",
   "count": 1,
   "area": [
    30,
    19,
    16,
    6
   ],
   "note": "東南山路北段（柵門、門閂 4 格外、落點 5 格外）"
  },
  {
   "monster": "c02_lantern_bug",
   "count": 1,
   "area": [
    26,
    24,
    15,
    6
   ],
   "note": "東南山路南段"
  }
 ]
};
window.SAFE_ZONES_C02_DRAFT = {
 "N02": [
  [
   44,
   3,
   26,
   16
  ],
  [
   2,
   14,
   68,
   4
  ],
  [
   2,
   17,
   68,
   7
  ],
  [
   17,
   24,
   6,
   4
  ],
  [
   17,
   32,
   9,
   4
  ],
  [
   42,
   41,
   14,
   5
  ]
 ],
 "N03": [
  [
   2,
   3,
   18,
   12
  ],
  [
   12,
   23,
   10,
   7
  ]
 ],
 "N04": [
  [
   26,
   3,
   44,
   21
  ],
  [
   2,
   9,
   16,
   9
  ]
 ],
 "N05": [
  [
   2,
   10,
   32,
   12
  ]
 ],
 "ND1": [
  [
   22,
   30,
   12,
   10
  ],
  [
   35,
   12,
   7,
   6
  ],
  [
   48,
   2,
   2,
   4
  ]
 ],
 "WL1": [
  [
   17,
   25,
   15,
   11
  ],
  [
   22,
   20,
   5,
   5
  ],
  [
   10,
   12,
   5,
   5
  ],
  [
   28,
   9,
   5,
   5
  ]
 ],
 "WL2": [
  [
   18,
   6,
   15,
   13
  ],
  [
   22,
   1,
   6,
   5
  ]
 ]
};
window.MAP_PATCH_C02_DRAFT = {
 "N01": {
  "chapter": 2,
  "inn": {
   "x": 17,
   "y": 11,
   "npc": "c02_bq_inn",
   "name": "板橋站前旅館",
   "price": 5,
   "freeIfBroke": true
  },
  "shop": {
   "x": 36,
   "y": 19,
   "npc": "c02_bq_shop",
   "shop_id": "c02_bq_shop"
  }
 },
 "N02": {
  "chapter": 2,
  "battle_bg": "c01_shilin"
 },
 "N03": {
  "chapter": 2,
  "battle_bg": "c01_shilin"
 },
 "N04": {
  "chapter": 2,
  "battle_bg": "c01_pier_night",
  "inn": {
   "x": 44,
   "y": 15,
   "npc": "c02_jt_inn",
   "name": "菁桐民宿",
   "price": 5,
   "freeIfBroke": true
  }
 },
 "N05": {
  "chapter": 2,
  "battle_bg": "c01_shilin"
 },
 "N06": {
  "chapter": 2,
  "battle_bg": "c01_shilin"
 },
 "NI1": {
  "chapter": 2
 },
 "NI2": {
  "chapter": 2
 },
 "NI3": {
  "chapter": 2
 },
 "NI4": {
  "chapter": 2
 },
 "ND1": {
  "chapter": 2,
  "battle_bg": "c01_tunnel"
 },
 "ND2": {
  "chapter": 2,
  "battle_bg": "c01_tunnel"
 },
 "WL1": {
  "chapter": 2,
  "battle_bg": "c01_yuanshan"
 },
 "WL2": {
  "chapter": 2,
  "battle_bg": "c01_yuanshan"
 }
};
window.SHOPS_C02_DRAFT = {
 "c02_bq_shop": {
  "name": "板橋道具店",
  "items": [
   "c02_herb",
   "c02_detox",
   "c02_candy",
   "c02_smoke",
   "c02_ticket",
   "c02_headlamp",
   "eraser",
   "guide"
  ],
  "item_overrides": {
   "eraser": {
    "price": 43
   },
   "guide": {
    "price": 53
   }
  }
 }
};
window.JOKE_CARDS = Object.assign(window.JOKE_CARDS || {}, {
 "JOKE_C02_1": {
  "q": "為什麼有一盞天燈一直飛不起來？",
  "a": "因為上面寫的願望太重了！",
  "note": "我寫了 100 個願望，所以飄飄號要用螺旋槳。"
 },
 "JOKE_C02_2": {
  "q": "礦車被推了一整天，心情怎麼樣？",
  "a": "很「推」喪！（頹喪）",
  "note": "這個好笑吧？阿咕說要扣分。"
 },
 "JOKE_C02_3": {
  "q": "女王頭為什麼從來不去剪頭髮？",
  "a": "因為她的髮型已經「石」在太完美了！",
  "note": "不准笑！好啦，可以笑一點點。"
 }
});
window.CURRICULUM_C02_DRAFT = {
 "nodes": {
  "國語-1021": {
   "subject": "國語",
   "term": "上",
   "unit": 2,
   "lesson": 1,
   "seq": 1021,
   "label": "第 4 課〈飛行夢〉",
   "codes": [],
   "teach_card": "TC_CH_1021",
   "draft": true
  },
  "數學-1020": {
   "subject": "數學",
   "term": "上",
   "unit": 2,
   "lesson": 0,
   "seq": 1020,
   "label": "第2單元 乘法（2-1 乘以一、二位數／2-2 乘以三位數／2-3 乘法算式的規律）",
   "codes": [
    "N-4-2"
   ],
   "teach_card": "TC_MA_1020",
   "draft": true
  },
  "自然-1013": {
   "subject": "自然",
   "term": "上",
   "unit": 1,
   "lesson": 3,
   "seq": 1013,
   "label": "1-3 月相的變化",
   "codes": [
    "INc-Ⅱ-10"
   ],
   "teach_card": "TC_SC_1013",
   "draft": true
  },
  "社會-1021": {
   "subject": "社會",
   "term": "上",
   "unit": 2,
   "lesson": 1,
   "seq": 1021,
   "label": "2-1 高低起伏的地形",
   "codes": [
    "Ab-Ⅱ-1"
   ],
   "teach_card": "TC_SO_1021",
   "draft": true
  }
 },
 "route": [
  "N04"
 ],
 "maps": {
  "N04": {
   "add": [
    "國語-1021",
    "數學-1020",
    "自然-1013",
    "社會-1021"
   ]
  }
 },
 "inherit": {
  "N01": "N04",
  "N02": "N04",
  "N03": "N04",
  "N05": "N04",
  "N06": "N04",
  "NI1": "N04",
  "NI2": "N04",
  "NI3": "N04",
  "NI4": "N04",
  "ND1": "N04",
  "ND2": "N04",
  "WL1": "N04",
  "WL2": "N04"
 }
};
window.TEACH_CARDS_C02_DRAFT = {
 "TC_CH_1021": {
  "node": "國語-1021",
  "title": "第 4 課〈飛行夢〉",
  "example": "（暫定）例子之後由老師補上。",
  "point": "（暫定）重點之後由老師補上。",
  "status": "draft"
 },
 "TC_MA_1020": {
  "node": "數學-1020",
  "title": "第2單元 乘法（2-1 乘以一、二位數／2-2 乘以三位數／2-3 乘法算式的規律）",
  "example": "（暫定）例子之後由老師補上。",
  "point": "（暫定）重點之後由老師補上。",
  "status": "draft"
 },
 "TC_SC_1013": {
  "node": "自然-1013",
  "title": "1-3 月相的變化",
  "example": "（暫定）例子之後由老師補上。",
  "point": "（暫定）重點之後由老師補上。",
  "status": "draft"
 },
 "TC_SO_1021": {
  "node": "社會-1021",
  "title": "2-1 高低起伏的地形",
  "example": "（暫定）例子之後由老師補上。",
  "point": "（暫定）重點之後由老師補上。",
  "status": "draft"
 }
};
window.QUESTIONS_C02_DRAFT = [
 {
  "id": "CH4-1021-001",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第四課 飛行夢",
  "node": 1021,
  "source_ref": "翰林 四上 國語 第四課〈飛行夢〉生字詞（教育百科生字詞彙表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-1",
   "國語 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-sound",
  "variant_group": "CH4-sound-L04",
  "level": 1,
  "type": "choice",
  "scene": "一群鴿子在廣場上空飛來飛去。",
  "stem": "「飛翔」的「翔」，注音是哪一個？",
  "options": [
   "ㄒㄧㄤˊ",
   "ㄒㄧㄤ",
   "ㄧㄤˊ",
   "ㄒㄧㄤˇ"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "tone-1",
   "phonetic-part",
   "tone-3"
  ],
  "option_why": [
   "",
   "「翔」是第二聲，聲調要往上揚。",
   "「羊」是聲旁，但「翔」是ㄒ開頭。",
   "「翔」是第二聲，不是第三聲。"
  ],
  "hints": [
   "第1層：先想想「吉祥」的「祥」怎麼念。",
   "第2層：「翔」和「祥」念法一樣。",
   "第3層：「祥」念ㄒㄧㄤˊ，是第二聲。"
  ],
  "explanation": "「翔」念ㄒㄧㄤˊ，第二聲，和「吉祥」的「祥」同音；右邊的「羊」是聲旁，但聲母要念ㄒ。",
  "read_aloud": "none",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1021-002",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第四課 飛行夢",
  "node": 1021,
  "source_ref": "翰林 四上 國語 第四課〈飛行夢〉生字詞（教育百科生字詞彙表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-1",
   "國語 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-sound",
  "variant_group": "CH4-sound-L04",
  "level": 1,
  "type": "choice",
  "scene": "山頂上，一隻老鷹張開翅膀慢慢盤旋。",
  "stem": "「老鷹」的「鷹」，注音是哪一個？",
  "options": [
   "ㄧㄥˋ",
   "ㄧㄥ",
   "ㄧㄣ",
   "ㄧㄥˊ"
  ],
  "answer": 1,
  "option_tags": [
   "tone-4",
   "ok",
   "final-n-ng",
   "tone-2"
  ],
  "option_why": [
   "「鷹」是第一聲，不是第四聲。",
   "",
   "韻母是ㄥ，不是ㄣ。",
   "「鷹」是第一聲，聲調平平的。"
  ],
  "hints": [
   "第1層：先找韻母：是ㄣ還是ㄥ？",
   "第2層：「鷹」的韻母是ㄥ。",
   "第3層：念的時候聲音平平的，是第一聲。"
  ],
  "explanation": "「鷹」念ㄧㄥ，第一聲。韻母是後鼻音ㄥ，不是ㄣ。",
  "read_aloud": "none",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1021-003",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第四課 飛行夢",
  "node": 1021,
  "source_ref": "翰林 四上 國語 第四課〈飛行夢〉生字詞（教育百科生字詞彙表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-1",
   "國語 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-sound",
  "variant_group": "CH4-sound-L04",
  "level": 2,
  "type": "choice",
  "scene": "公園裡有一座高高的紀念碑。",
  "stem": "「紀念碑」的「碑」，注音是哪一個？",
  "options": [
   "ㄆㄞˊ",
   "ㄅㄟ",
   "ㄆㄧˊ",
   "ㄅㄟˋ"
  ],
  "answer": 1,
  "option_tags": [
   "look-alike-牌",
   "ok",
   "look-alike-啤",
   "tone-4"
  ],
  "option_why": [
   "ㄆㄞˊ是「牌」的音，偏旁不同。",
   "",
   "ㄆㄧˊ是「啤」的音，偏旁不同。",
   "「碑」是第一聲，不是第四聲。"
  ],
  "hints": [
   "第1層：「碑」的右邊是「卑」。",
   "第2層：「碑」和「卑」念法一樣。",
   "第3層：「卑」念ㄅㄟ，第一聲。"
  ],
  "explanation": "「碑」念ㄅㄟ，第一聲，和聲旁「卑」同音。「牌」「啤」右邊也有「卑」，但念法不同，要記清楚。",
  "read_aloud": "none",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1021-004",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第四課 飛行夢",
  "node": 1021,
  "source_ref": "翰林 四上 國語 第四課〈飛行夢〉生字詞（教育百科生字詞彙表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-4",
   "國語 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-shape",
  "variant_group": "CH4-shape-L04",
  "level": 1,
  "type": "choice",
  "scene": "風箏在藍天中自在的飛來飛去。",
  "stem": "「飛（　）」的空格，要填哪一個字？",
  "options": [
   "祥",
   "翔",
   "詳",
   "想"
  ],
  "answer": 1,
  "option_tags": [
   "same-sound-示",
   "ok",
   "same-sound-言",
   "near-sound"
  ],
  "option_why": [
   "「祥」是吉祥的祥，和福氣有關。",
   "",
   "「詳」是詳細的詳，和說話有關。",
   "「想」是想念的想，和心有關。"
  ],
  "hints": [
   "第1層：飛和什麼有關係？",
   "第2層：鳥飛的時候要用翅膀上的羽毛。",
   "第3層：找有「羽」的字。"
  ],
  "explanation": "「飛翔」和翅膀有關，要用羽部的「翔」。「祥」（示部）、「詳」（言部）念法一樣，但意思不同。",
  "read_aloud": "none",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1021-005",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第四課 飛行夢",
  "node": 1021,
  "source_ref": "翰林 四上 國語 第四課〈飛行夢〉生字詞（教育百科生字詞彙表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-4",
   "國語 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-shape",
  "variant_group": "CH4-shape-L04",
  "level": 2,
  "type": "choice",
  "scene": "阿咕抬頭看：「哇，好大的鳥！」",
  "stem": "「老（　）在山頂盤旋。」空格要填哪個字？",
  "options": [
   "應",
   "鷹",
   "英",
   "櫻"
  ],
  "answer": 1,
  "option_tags": [
   "look-alike-心",
   "ok",
   "same-sound",
   "same-sound-木"
  ],
  "option_why": [
   "「應」是應該的應，下面是心。",
   "",
   "「英」是英雄的英，不是鳥。",
   "「櫻」是櫻花的櫻，是木部。"
  ],
  "hints": [
   "第1層：老鷹是一種鳥。",
   "第2層：找下面有「鳥」的字。",
   "第3層：「應」下面是心，「鷹」下面是鳥。"
  ],
  "explanation": "「老鷹」是鳥，要用下面是「鳥」的「鷹」。「應」的上半部和「鷹」很像，但下面是「心」。",
  "read_aloud": "none",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1021-006",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第四課 飛行夢",
  "node": 1021,
  "source_ref": "翰林 四上 國語 第四課〈飛行夢〉生字詞（教育百科生字詞彙表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-4",
   "國語 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-char-shape",
  "variant_group": "CH4-shape-L04",
  "level": 2,
  "type": "choice",
  "scene": "阿哲握著方向盤，讓玩具車轉彎。",
  "stem": "「他用手（　）制玩具車的方向。」空格要填哪個字？",
  "options": [
   "空",
   "控",
   "腔",
   "孔"
  ],
  "answer": 1,
  "option_tags": [
   "same-part",
   "ok",
   "same-part-肉",
   "near-sound"
  ],
  "option_why": [
   "「空」是天空的空，沒有手的意思。",
   "",
   "「腔」是口腔的腔，是身體部位。",
   "「孔」是小洞，不能組成這個詞。"
  ],
  "hints": [
   "第1層：控制東西要用什麼？",
   "第2層：要用手去操作。",
   "第3層：找左邊有提手旁的字。"
  ],
  "explanation": "「控制」是用手操縱，所以用手部的「控」。「空」「腔」都有「空」這個部件，但意思不同。",
  "read_aloud": "none",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1021-007",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第四課 飛行夢",
  "node": 1021,
  "source_ref": "翰林 四上 國語 第四課〈飛行夢〉生字詞（教育百科生字詞彙表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-3",
   "國語 4-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-radical",
  "variant_group": "CH4-radical-L04",
  "level": 1,
  "type": "choice",
  "scene": "圖鑑上畫著一隻老鷹。",
  "stem": "「鷹」的部首是哪一個？",
  "options": [
   "广",
   "隹",
   "鳥",
   "心"
  ],
  "answer": 2,
  "option_tags": [
   "outer-frame",
   "bird-like",
   "ok",
   "confuse-應"
  ],
  "option_why": [
   "广在外框，但不是「鷹」的部首。",
   "隹也和鳥有關，但不是部首。",
   "",
   "心是「應」的部首，不是「鷹」。"
  ],
  "hints": [
   "第1層：老鷹是哪一類動物？",
   "第2層：部首常常和字的意思有關。",
   "第3層：看看字的最下面。"
  ],
  "explanation": "「鷹」的部首是「鳥」，因為老鷹是鳥類。部首常常表示字的意思。",
  "read_aloud": "none",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1021-008",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第四課 飛行夢",
  "node": 1021,
  "source_ref": "翰林 四上 國語 第四課〈飛行夢〉生字詞（教育百科生字詞彙表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-3",
   "國語 4-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-radical",
  "variant_group": "CH4-radical-L04",
  "level": 2,
  "type": "choice",
  "scene": "小安查字典，想找「靈光一閃」的「靈」。",
  "stem": "查「靈」這個字，要先找哪一個部首？",
  "options": [
   "口",
   "雨",
   "巫",
   "人"
  ],
  "answer": 1,
  "option_tags": [
   "middle-part",
   "ok",
   "bottom-part",
   "small-part"
  ],
  "option_why": [
   "中間的三個口只是部件。",
   "",
   "巫在最下面，但不是部首。",
   "巫裡的人只是小部件。"
  ],
  "hints": [
   "第1層：看看字的最上面。",
   "第2層：最上面的部件常常是部首。",
   "第3層：「靈」的上面和「雷」「雲」一樣。"
  ],
  "explanation": "「靈」的部首是「雨」，在字的最上面，和「雲」「雷」同一個部首。",
  "read_aloud": "none",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1021-009",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第四課 飛行夢",
  "node": 1021,
  "source_ref": "翰林 四上 國語 第四課〈飛行夢〉生字詞（教育百科生字詞彙表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-3",
   "國語 4-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-radical",
  "variant_group": "CH4-radical-L04",
  "level": 2,
  "type": "choice",
  "scene": "「紀念碑」和「研究」這兩個語詞裡，藏著同一個部首。",
  "stem": "「碑」和「研」都屬於哪一個部首？",
  "options": [
   "石",
   "卑",
   "口",
   "十"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "phonetic-part",
   "small-part",
   "small-part"
  ],
  "option_why": [
   "",
   "「卑」是聲旁，用來表示讀音。",
   "「石」裡的口只是部件。",
   "「卑」下面的十只是部件。"
  ],
  "hints": [
   "第1層：兩個字左邊長得一樣。",
   "第2層：紀念碑是用什麼做的？",
   "第3層：左邊是「石」。"
  ],
  "explanation": "「碑」和「研」左邊都是「石」，部首是石部。碑是石頭做的；「研」原本是磨碎的意思，也和石頭有關。",
  "read_aloud": "none",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1021-010",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第四課 飛行夢",
  "node": 1021,
  "source_ref": "翰林 四上 國語 第四課〈飛行夢〉生字詞（教育百科生字詞彙表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-5",
   "國語 Ab-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-meaning",
  "variant_group": "CH4-meaning-L04",
  "level": 1,
  "type": "choice",
  "scene": "下雨天，阿哲還是準時到學校。",
  "stem": "「無論颳風下雨，他都準時。」「無論」是什麼意思？",
  "options": [
   "不管",
   "沒有討論",
   "一定要",
   "因為"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "literal-split",
   "wrong-function",
   "wrong-function"
  ],
  "option_why": [
   "",
   "「論」在這裡不是討論的意思。",
   "「無論」表示都一樣，不是要求。",
   "「因為」是說原因，意思不同。"
  ],
  "hints": [
   "第1層：把「無論」換成別的詞，句子還通順嗎？",
   "第2層：颳風下雨都一樣準時。",
   "第3層：意思是「不管怎樣都……」。"
  ],
  "explanation": "「無論」是「不管」的意思，常和「都」一起用：無論颳風下雨，他都準時到校。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1021-011",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第四課 飛行夢",
  "node": 1021,
  "source_ref": "翰林 四上 國語 第四課〈飛行夢〉生字詞（教育百科生字詞彙表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-5",
   "國語 Ab-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-meaning",
  "variant_group": "CH4-meaning-L04",
  "level": 3,
  "type": "choice",
  "scene": "哥哥把紙飛機的翅膀「改良」了，飛得更遠。",
  "stem": "「改良」是什麼意思？",
  "options": [
   "改得更好",
   "弄壞了",
   "換成新的顏色",
   "丟掉不要"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "opposite",
   "partial",
   "unrelated"
  ],
  "option_why": [
   "",
   "「良」是好的意思，不是弄壞。",
   "改良是更好用，不只是換顏色。",
   "改良後還要用，不是丟掉。"
  ],
  "hints": [
   "第1層：「良」是什麼意思？",
   "第2層：「良」就是好，像「良好」。",
   "第3層：改良＝改變得更好。"
  ],
  "explanation": "「良」是好的意思。「改良」就是改變事物，讓它更好。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1021-012",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第四課 飛行夢",
  "node": 1021,
  "source_ref": "翰林 四上 國語 第四課〈飛行夢〉生字詞（教育百科生字詞彙表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-5",
   "國語 Ab-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-meaning",
  "variant_group": "CH4-meaning-L04",
  "level": 3,
  "type": "choice",
  "scene": "小安想了好久都解不開謎題，忽然「靈光一閃」。",
  "stem": "「靈光一閃」表示小安怎麼了？",
  "options": [
   "突然想到好方法",
   "看到一道閃電",
   "眼睛被光照到",
   "嚇了一大跳"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "literal",
   "literal",
   "unrelated"
  ],
  "option_why": [
   "",
   "這是比喻，不是真的有閃電。",
   "不是真的光，是心裡的想法。",
   "是想到點子，不是受到驚嚇。"
  ],
  "hints": [
   "第1層：這個詞不是真的在說光。",
   "第2層：想了很久，忽然怎麼了？",
   "第3層：腦中突然冒出想法。"
  ],
  "explanation": "「靈光一閃」是靈機一動、突然想到好點子的意思，不是真的看到光。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1021-013",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第四課 飛行夢",
  "node": 1021,
  "source_ref": "翰林 四上 國語 第四課〈飛行夢〉生字詞（教育百科生字詞彙表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-6",
   "國語 4-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-use",
  "variant_group": "CH4-use-L04",
  "level": 2,
  "type": "choice",
  "scene": "科學家在實驗室裡忙了好多年。",
  "stem": "「科學家花了好幾年（　），終於找到答案。」要填哪個語詞？",
  "options": [
   "研究",
   "紀念",
   "升空",
   "兄弟"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "wrong-word",
   "wrong-word",
   "wrong-class"
  ],
  "option_why": [
   "",
   "紀念是記住人或事，不是找答案。",
   "升空是往天上飛，句子不通。",
   "兄弟是家人，不能放在這裡。"
  ],
  "hints": [
   "第1層：要找到答案，需要做什麼？",
   "第2層：仔細探索一個問題，叫做……",
   "第3層：研究。"
  ],
  "explanation": "「研究」是仔細探索、找出道理。科學家研究很久才找到答案。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1021-014",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第四課 飛行夢",
  "node": 1021,
  "source_ref": "翰林 四上 國語 第四課〈飛行夢〉生字詞（教育百科生字詞彙表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-6",
   "國語 4-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-use",
  "variant_group": "CH4-use-L04",
  "level": 2,
  "type": "choice",
  "scene": "發射臺上的火箭冒出白煙。",
  "stem": "「火箭點火後，慢慢（　）了。」要填哪個語詞？",
  "options": [
   "升空",
   "控制",
   "目標",
   "意義"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "needs-object",
   "wrong-class",
   "wrong-class"
  ],
  "option_why": [
   "",
   "控制後面要接東西，句子不完整。",
   "「慢慢目標了」說不通，目標不是動作。",
   "意義是道理，不能這樣用。"
  ],
  "hints": [
   "第1層：火箭點火後會往哪裡去？",
   "第2層：往上飛，離地面越來越遠。",
   "第3層：上升到天空＝升空。"
  ],
  "explanation": "「升空」是上升到天空。火箭點火後慢慢升空。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1021-015",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第四課 飛行夢",
  "node": 1021,
  "source_ref": "翰林 四上 國語 第四課〈飛行夢〉生字詞（教育百科生字詞彙表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-6",
   "國語 4-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-use",
  "variant_group": "CH4-use-L04",
  "level": 3,
  "type": "choice",
  "scene": "鎮上的人想永遠記得一位發明家。",
  "stem": "「公園裡立了一座（　），提醒大家記得他。」要填哪個語詞？",
  "options": [
   "紀念碑",
   "紀錄片",
   "石頭路",
   "大目標"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "near-word",
   "wrong-measure",
   "wrong-class"
  ],
  "option_why": [
   "",
   "紀錄片是影片，不能「立」在公園。",
   "石頭路是路，不能說「一座」。",
   "目標是想做到的事，不是東西。"
  ],
  "hints": [
   "第1層：什麼東西可以「立」起來？",
   "第2層：要能讓人記得某個人。",
   "第3層：刻上文字、立起來的石頭。"
  ],
  "explanation": "「紀念碑」是為了紀念人或事而立的石碑，可以說「立了一座紀念碑」。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1021-016",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第四課 飛行夢",
  "node": 1021,
  "source_ref": "翰林 四上 國語 第四課〈飛行夢〉生字詞（教育百科生字詞彙表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-4",
   "國語 4-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-polyphone",
  "variant_group": "CH4-poly-L04",
  "level": 3,
  "type": "choice",
  "scene": "老師說：「論」這個字有兩種念法喔！",
  "stem": "「無論」的「論」，念法是哪一個？",
  "options": [
   "ㄌㄨㄣˋ",
   "ㄌㄨㄣˊ",
   "ㄌㄨㄥˋ",
   "ㄌㄨㄣ"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "other-reading",
   "final-n-ng",
   "tone-1"
  ],
  "option_why": [
   "",
   "ㄌㄨㄣˊ是《論語》的念法。",
   "韻母是ㄣ，不是ㄥ。",
   "「論」沒有第一聲的念法。"
  ],
  "hints": [
   "第1層：「論」有兩種念法，其中一種只用在一本古書的書名。",
   "第2層：「無論」和「討論」的「論」念法一樣。",
   "第3層：「無論」「討論」都念第四聲。"
  ],
  "explanation": "「論」是多音字：「無論、討論」念ㄌㄨㄣˋ；《論語》的「論」念ㄌㄨㄣˊ。",
  "read_aloud": "none",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1021-017",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第四課 飛行夢",
  "node": 1021,
  "source_ref": "翰林 四上 國語 第四課〈飛行夢〉生字詞（教育百科生字詞彙表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-4",
   "國語 4-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-polyphone",
  "variant_group": "CH4-poly-L04",
  "level": 4,
  "type": "choice",
  "scene": "阿咕念：「升空、天空、有空、空白、空位。」",
  "stem": "哪一個「空」和「升空」的「空」念法一樣？",
  "options": [
   "天空",
   "有空",
   "空白",
   "空位"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "tone-4",
   "tone-4",
   "tone-4"
  ],
  "option_why": [
   "",
   "「有空」的空念ㄎㄨㄥˋ。",
   "「空白」的空念ㄎㄨㄥˋ。",
   "「空位」的空念ㄎㄨㄥˋ。"
  ],
  "hints": [
   "第1層：「升空」的空念ㄎㄨㄥ，第一聲。",
   "第2層：「升空」的空，指的是頭頂上廣大的空間。",
   "第3層：表示「閒著、沒填滿」時念第四聲。"
  ],
  "explanation": "「升空、天空」的空念ㄎㄨㄥ；「有空、空白、空位」表示閒暇或沒填滿，念ㄎㄨㄥˋ。",
  "read_aloud": "none",
  "uses_math": [],
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1021-018",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第四課 飛行夢",
  "node": 1021,
  "source_ref": "翰林 四上 國語 第四課〈飛行夢〉生字詞（教育百科生字詞彙表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-4",
   "國語 Ab-Ⅱ-7"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-build",
  "variant_group": "CH4-build-L04",
  "level": 3,
  "type": "multi",
  "scene": "阿哲的作業簿上寫了四個語詞。",
  "stem": "哪些語詞的字寫對了？（可以選不只一個）",
  "options": [
   "控制",
   "飛祥",
   "紀念碑",
   "老應"
  ],
  "answer": [
   0,
   2
  ],
  "option_tags": [
   "ok",
   "same-sound-示",
   "ok",
   "look-alike-心"
  ],
  "option_why": [
   "",
   "飛翔要用羽部的「翔」。",
   "",
   "老鷹的「鷹」下面是鳥，不是心。"
  ],
  "hints": [
   "第1層：一個一個檢查字的偏旁。",
   "第2層：飛和羽毛有關，老鷹是鳥。",
   "第3層：「祥」「應」都寫錯了。"
  ],
  "explanation": "「控制」「紀念碑」寫對了。「飛翔」要用羽部的「翔」，「老鷹」要用鳥部的「鷹」。",
  "read_aloud": "stem_only",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1021-019",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第四課 飛行夢",
  "node": 1021,
  "source_ref": "翰林 四上 國語 第四課〈飛行夢〉生字詞（教育百科生字詞彙表；句子原創，非課文）",
  "curriculum_code": [
   "國語 4-Ⅱ-4",
   "國語 Ab-Ⅱ-7"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-word-build",
  "variant_group": "CH4-build-L04",
  "level": 4,
  "type": "multi",
  "scene": "「制」和「製」念法一樣，很容易寫錯。",
  "stem": "哪些句子的「制」或「製」用對了？（可以選不只一個）",
  "options": [
   "他控制方向盤。",
   "學校有新的制度。",
   "媽媽縫制新衣服。",
   "工廠製作零件。"
  ],
  "answer": [
   0,
   1,
   3
  ],
  "option_tags": [
   "ok",
   "ok",
   "制-for-製",
   "ok"
  ],
  "option_why": [
   "",
   "",
   "縫衣服是做東西，要用衣部「製」。",
   ""
  ],
  "hints": [
   "第1層：「製」下面有「衣」，和做東西有關。",
   "第2層：「制」和規定、管理有關。",
   "第3層：縫衣服是在做東西。"
  ],
  "explanation": "「控制、制度」和管理、規定有關，用「制」；「縫製、製作」是做出東西，用下面有衣的「製」。",
  "read_aloud": "stem_only",
  "uses_math": [],
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1021-020",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第四課 飛行夢",
  "node": 1021,
  "source_ref": "翰林 四上 國語 第四課〈飛行夢〉生字詞（教育百科生字詞彙表；句子原創，非課文）",
  "curriculum_code": [
   "國語 5-Ⅱ-4",
   "國語 Ab-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-sentence-order",
  "variant_group": "CH4-order-L04",
  "level": 2,
  "type": "order",
  "scene": "阿咕把一句話拆成四張卡片。",
  "stem": "把卡片排成通順的句子。",
  "options": [
   "研究",
   "兄弟倆",
   "飛機",
   "一起"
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
   "第1層：先找誰在做事。",
   "第2層：誰「一起」做什麼？",
   "第3層：兄弟倆→一起→研究→飛機。"
  ],
  "explanation": "通順的句子是「兄弟倆一起研究飛機」：先說誰，再說怎麼做、做什麼。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "CH4-1021-021",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第四課 飛行夢",
  "node": 1021,
  "source_ref": "翰林 四上 國語 第四課〈飛行夢〉生字詞（教育百科生字詞彙表；句子原創，非課文）",
  "curriculum_code": [
   "國語 5-Ⅱ-4",
   "國語 Ab-Ⅱ-5"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-sentence-order",
  "variant_group": "CH4-order-L04",
  "level": 3,
  "type": "order",
  "scene": "阿咕寫了一個小故事，可是順序亂掉了。",
  "stem": "把三句話依照事情發生的先後排好。",
  "options": [
   "他們決定自己做一架飛機。",
   "兄弟倆看見老鷹飛翔，好羨慕。",
   "經過多次改良，飛機終於升空。"
  ],
  "answer": [
   1,
   0,
   2
  ],
  "option_tags": null,
  "option_why": null,
  "hints": [
   "第1層：故事的開始，通常是看到或想到什麼。",
   "第2層：有了想法，接著會做什麼？",
   "第3層：「終於」常常放在最後。"
  ],
  "explanation": "先看見老鷹而羨慕，再決定做飛機，最後經過改良終於升空。「終於」表示事情的結果。（故事為原創，非課文）",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "第2章題庫審查（課綱教案設計師）",
  "reviewed_at": "2026-12-12"
 },
 {
  "id": "CH4-1021-022",
  "grade": 4,
  "subject": "國語",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元（單元名稱待查證）",
  "lesson": "第四課 飛行夢",
  "node": 1021,
  "source_ref": "翰林 四上 國語 第四課〈飛行夢〉生字詞（教育百科生字詞彙表；句子原創，非課文）",
  "curriculum_code": [
   "國語 Ab-Ⅱ-1",
   "國語 Ab-Ⅱ-10"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "CH4-stroke",
  "variant_group": "CH4-shape-L04",
  "level": 1,
  "type": "number",
  "scene": "小安練習寫「兄弟」的「兄」。",
  "stem": "「兄」這個字一共有幾畫？",
  "options": [],
  "answer": 5,
  "option_tags": null,
  "option_why": null,
  "unit_label": "畫",
  "wrong_why": {
   "4": "上面的「口」是 3 畫，下面還有 2 畫。",
   "6": "下面的「儿」只有 2 畫。"
  },
  "hints": [
   "第1層：把字分成上下兩部分。",
   "第2層：上面是「口」，有 3 畫。",
   "第3層：下面的「儿」有 2 畫。"
  ],
  "explanation": "「兄」上面是「口」3 畫，下面是「儿」2 畫，一共 5 畫。",
  "read_aloud": "stem_only",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-02-101",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "2 乘法",
  "node": 1020,
  "source_ref": "翰林 四上 數學 第2單元〈乘法〉2-1 乘以一、二位數（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-mul-4d1d",
  "variant_group": "MA4-02-4d1d",
  "level": 1,
  "type": "choice",
  "scene": "阿咕在黑板上寫了一道乘法。",
  "stem": "1234×6＝？",
  "options": [
   "7404",
   "7204",
   "6404",
   "1240"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "carry-miss-hundreds",
   "carry-miss-thousands",
   "add-not-mul"
  ],
  "option_why": [
   "",
   "十位進上來的 2 要加到百位。",
   "百位進上來的 1 要加到千位。",
   "這是 1234＋6，題目是乘法。"
  ],
  "hints": [
   "第1層：從個位開始乘：4×6＝24，寫 4 進 2。",
   "第2層：十位 3×6＝18，加進位 2 是 20。",
   "第3層：每一位都要記得加上進位。"
  ],
  "explanation": "1234×6：個位 24 寫 4 進 2；十位 18＋2＝20 寫 0 進 2；百位 12＋2＝14 寫 4 進 1；千位 6＋1＝7，答案 7404。",
  "fictional_numbers": true,
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-02-102",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "2 乘法",
  "node": 1020,
  "source_ref": "翰林 四上 數學 第2單元〈乘法〉2-1 乘以一、二位數（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-mul-4d1d",
  "variant_group": "MA4-02-4d1d",
  "level": 2,
  "type": "choice",
  "scene": "麵包店的禮盒一盒 1250 元。",
  "stem": "買 8 盒禮盒，要付多少元？",
  "options": [
   "10000 元",
   "9600 元",
   "1258 元",
   "8000 元"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "drop-tens",
   "add-not-mul",
   "only-thousands"
  ],
  "option_why": [
   "",
   "50×8＝400 也要加進去。",
   "買 8 盒要用乘法，不是加 8。",
   "1000×8 只算了千位。"
  ],
  "hints": [
   "第1層：8 盒一樣的價錢，用乘法。",
   "第2層：1250×8，可以拆成 1000×8＋250×8。",
   "第3層：250×8＝2000。"
  ],
  "explanation": "1250×8＝8000＋2000＝10000，要付 10000 元。",
  "fictional_numbers": true,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-02-103",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "2 乘法",
  "node": 1020,
  "source_ref": "翰林 四上 數學 第2單元〈乘法〉2-1 乘以一、二位數（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-mul-4d1d",
  "variant_group": "MA4-02-4d1d",
  "level": 2,
  "type": "number",
  "scene": "阿哲用直式計算。",
  "stem": "2408×4 的積是多少？",
  "options": [],
  "answer": 9632,
  "option_tags": null,
  "option_why": null,
  "wrong_why": {
   "8632": "百位 4×4＝16，要進 1 到千位。",
   "9602": "個位 8×4＝32，要進 3 到十位。"
  },
  "hints": [
   "第1層：個位 8×4＝32，寫 2 進 3。",
   "第2層：十位 0×4＝0，加進位 3。",
   "第3層：百位 16 寫 6 進 1，千位 8＋1。"
  ],
  "explanation": "2408×4：個位 32 寫 2 進 3；十位 0＋3＝3；百位 16 寫 6 進 1；千位 8＋1＝9，答案 9632。",
  "fictional_numbers": true,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-02-104",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "2 乘法",
  "node": 1020,
  "source_ref": "翰林 四上 數學 第2單元〈乘法〉2-1 乘以一、二位數（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-mul-3d2d",
  "variant_group": "MA4-02-3d2d",
  "level": 1,
  "type": "choice",
  "scene": "小安用直式算 123×32。",
  "stem": "123×32＝？",
  "options": [
   "3936",
   "615",
   "3690",
   "369"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "no-shift",
   "only-tens",
   "tens-as-ones"
  ],
  "option_why": [
   "",
   "十位的 3 代表 30，要往左移一位。",
   "只算了 123×30，還要加 123×2。",
   "只乘了 3，還漏了個位的 2。"
  ],
  "hints": [
   "第1層：先算 123×2。",
   "第2層：再算 123×30，記得往左移一位。",
   "第3層：最後把兩個部分積加起來。"
  ],
  "explanation": "123×2＝246，123×30＝3690，246＋3690＝3936。",
  "fictional_numbers": true,
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-02-105",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "2 乘法",
  "node": 1020,
  "source_ref": "翰林 四上 數學 第2單元〈乘法〉2-1 乘以一、二位數（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-mul-3d2d",
  "variant_group": "MA4-02-3d2d",
  "level": 2,
  "type": "choice",
  "scene": "學校要買彩色筆，每盒 156 元。",
  "stem": "買 24 盒，一共要付多少元？",
  "options": [
   "3744 元",
   "936 元",
   "3120 元",
   "180 元"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "no-shift",
   "only-tens",
   "add-not-mul"
  ],
  "option_why": [
   "",
   "十位的 2 代表 20，要往左移一位。",
   "只算了 156×20，還要加 156×4。",
   "這是 156＋24，題目要用乘法。"
  ],
  "hints": [
   "第1層：24 盒一樣的價錢，用乘法。",
   "第2層：156×4＝624。",
   "第3層：156×20＝3120，再相加。"
  ],
  "explanation": "156×4＝624，156×20＝3120，624＋3120＝3744，一共 3744 元。",
  "fictional_numbers": true,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-02-106",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "2 乘法",
  "node": 1020,
  "source_ref": "翰林 四上 數學 第2單元〈乘法〉2-1 乘以一、二位數（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-mul-3d2d",
  "variant_group": "MA4-02-3d2d",
  "level": 3,
  "type": "number",
  "scene": "體育館的看臺每排有 38 個座位，共有 245 排。",
  "stem": "看臺一共有幾個座位？",
  "options": [],
  "answer": 9310,
  "option_tags": null,
  "option_why": null,
  "unit_label": "個",
  "wrong_why": {
   "283": "這是 245＋38，要用乘法。",
   "2695": "38 的 3 代表 30，部分積要往左移一位。"
  },
  "hints": [
   "第1層：每排一樣多，用乘法：245×38。",
   "第2層：245×8＝1960。",
   "第3層：245×30＝7350，再相加。"
  ],
  "explanation": "245×8＝1960，245×30＝7350，1960＋7350＝9310，一共 9310 個座位。",
  "fictional_numbers": true,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-02-107",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "2 乘法",
  "node": 1020,
  "source_ref": "翰林 四上 數學 第2單元〈乘法〉2-1 乘以一、二位數（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-mul-vertical",
  "variant_group": "MA4-02-vertical",
  "level": 2,
  "type": "choice",
  "scene": "小安用直式算 245×36，第二行部分積寫了 735。",
  "stem": "第二行的 735，其實代表多少？",
  "options": [
   "7350",
   "735",
   "73500",
   "1470"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "ignore-place",
   "shift-twice",
   "first-row"
  ],
  "option_why": [
   "",
   "3 在十位代表 30，不是 3。",
   "245×300 才是 73500。",
   "1470 是 245×6，是第一行。"
  ],
  "hints": [
   "第1層：36 的 3 在哪一位？",
   "第2層：十位的 3 代表 30。",
   "第3層：第二行其實是 245×30。"
  ],
  "explanation": "36 的 3 在十位，代表 30。第二行算的是 245×30＝7350，所以直式裡的 735 要往左移一位寫，代表 7350。",
  "fictional_numbers": true,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-02-108",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "2 乘法",
  "node": 1020,
  "source_ref": "翰林 四上 數學 第2單元〈乘法〉2-1 乘以一、二位數（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-mul-zero",
  "variant_group": "MA4-02-zero",
  "level": 1,
  "type": "choice",
  "scene": "阿咕：「末尾有 0 的乘法，有快速算法喔！」",
  "stem": "用快速算法算 200×40，答案是多少？",
  "options": [
   "8000",
   "800",
   "80000",
   "240"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "drop-zero",
   "extra-zero",
   "add-not-mul"
  ],
  "option_why": [
   "",
   "200 和 40 共有 3 個 0，少補了一個。",
   "只有 3 個 0，多補了一個。",
   "這是 200＋40，題目是乘法。"
  ],
  "hints": [
   "第1層：先算 2×4＝8。",
   "第2層：數一數 200 和 40 一共有幾個 0。",
   "第3層：在 8 的後面補 3 個 0。"
  ],
  "explanation": "2×4＝8，200 和 40 一共有 3 個 0，補在 8 後面，答案是 8000。",
  "fictional_numbers": true,
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-02-109",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "2 乘法",
  "node": 1020,
  "source_ref": "翰林 四上 數學 第2單元〈乘法〉2-1 乘以一、二位數（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-mul-zero",
  "variant_group": "MA4-02-zero",
  "level": 1,
  "type": "number",
  "scene": "一包色紙有 1200 張。",
  "stem": "1200×7，積是多少？",
  "options": [],
  "answer": 8400,
  "option_tags": null,
  "option_why": null,
  "wrong_why": {
   "840": "1200 有 2 個 0，要補 2 個 0。",
   "84000": "只要補 2 個 0，不是 3 個。"
  },
  "hints": [
   "第1層：先算 12×7。",
   "第2層：12×7＝84。",
   "第3層：1200 有 2 個 0，在 84 後面補 2 個 0。"
  ],
  "explanation": "12×7＝84，再補上 1200 的 2 個 0，1200×7＝8400。",
  "fictional_numbers": true,
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-02-110",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "2 乘法",
  "node": 1020,
  "source_ref": "翰林 四上 數學 第2單元〈乘法〉2-1 乘以一、二位數（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-mul-zero",
  "variant_group": "MA4-02-zero",
  "level": 3,
  "type": "choice",
  "scene": "小安說：「250 和 60 各有 1 個 0，所以積有 2 個 0。」",
  "stem": "250×60 的積，末尾一共有幾個 0？",
  "options": [
   "3 個",
   "2 個",
   "1 個",
   "4 個"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "forget-inner-zero",
   "count-one",
   "over-count"
  ],
  "option_why": [
   "",
   "25×6＝150，本身還有一個 0。",
   "250 和 60 各有 1 個 0，至少 2 個。",
   "算出 15000，末尾只有 3 個 0。"
  ],
  "hints": [
   "第1層：先算 25×6。",
   "第2層：25×6＝150，150 末尾也有 0。",
   "第3層：150 再補 2 個 0 是多少？"
  ],
  "explanation": "25×6＝150，再補上 250 和 60 的 2 個 0，得到 15000，末尾一共有 3 個 0。只數題目的 0 會少算。",
  "fictional_numbers": true,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-02-201",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "2 乘法",
  "node": 1020,
  "source_ref": "翰林 四上 數學 第2單元〈乘法〉2-2 乘以三位數（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-mul-3d3d",
  "variant_group": "MA4-02-3d3d",
  "level": 1,
  "type": "choice",
  "scene": "阿咕用直式算三位數乘三位數。",
  "stem": "112×213 的積是多少？",
  "options": [
   "23856",
   "672",
   "22400",
   "1456"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "no-shift",
   "only-hundreds",
   "drop-hundreds"
  ],
  "option_why": [
   "",
   "部分積沒有依照位值往左移。",
   "只算了 112×200，還沒加完。",
   "213 的 2 在百位，不能漏掉。"
  ],
  "hints": [
   "第1層：分成 112×3、112×10、112×200。",
   "第2層：336、1120、22400。",
   "第3層：三個部分積加起來。"
  ],
  "explanation": "112×3＝336，112×10＝1120，112×200＝22400，336＋1120＋22400＝23856。",
  "fictional_numbers": true,
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-02-202",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "2 乘法",
  "node": 1020,
  "source_ref": "翰林 四上 數學 第2單元〈乘法〉2-2 乘以三位數（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-mul-3d3d",
  "variant_group": "MA4-02-3d3d",
  "level": 2,
  "type": "number",
  "scene": "一本故事書有 128 頁，圖書館買了 105 本。",
  "stem": "這些故事書一共有幾頁？",
  "options": [],
  "answer": 13440,
  "option_tags": null,
  "option_why": null,
  "unit_label": "頁",
  "wrong_why": {
   "768": "部分積沒有依照位值往左移。",
   "1920": "105 的 1 在百位，部分積要移兩位。"
  },
  "hints": [
   "第1層：128×105。",
   "第2層：128×5＝640。",
   "第3層：128×100＝12800，再相加。"
  ],
  "explanation": "128×5＝640，128×100＝12800，640＋12800＝13440，一共 13440 頁。",
  "fictional_numbers": true,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-02-203",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "2 乘法",
  "node": 1020,
  "source_ref": "翰林 四上 數學 第2單元〈乘法〉2-2 乘以三位數（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-mul-3d3d",
  "variant_group": "MA4-02-3d3d",
  "level": 3,
  "type": "choice",
  "scene": "乘數中間有 0，要特別小心。",
  "stem": "342×205＝？",
  "options": [
   "70110",
   "8550",
   "68400",
   "1710"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "skip-middle-zero",
   "only-hundreds",
   "only-ones"
  ],
  "option_why": [
   "",
   "205 不是 25，2 在百位。",
   "只算了 342×200，還要加 342×5。",
   "只算了 342×5，還要乘 200。"
  ],
  "hints": [
   "第1層：205＝200＋5。",
   "第2層：342×5＝1710。",
   "第3層：342×200＝68400，再相加。"
  ],
  "explanation": "342×5＝1710，342×200＝68400，1710＋68400＝70110。205 中間的 0 表示十位是 0，不能把 205 當成 25。",
  "fictional_numbers": true,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-02-204",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "2 乘法",
  "node": 1020,
  "source_ref": "翰林 四上 數學 第2單元〈乘法〉2-2 乘以三位數（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-mul-3d3d",
  "variant_group": "MA4-02-3d3d",
  "level": 3,
  "type": "number",
  "scene": "玩具工廠做了 125 箱彈珠，每箱有 144 顆。",
  "stem": "一共有幾顆彈珠？",
  "options": [],
  "answer": 18000,
  "option_tags": null,
  "option_why": null,
  "unit_label": "顆",
  "wrong_why": {
   "269": "這是 125＋144，要用乘法。",
   "1800": "125×144 的積是五位數，少了一個 0。"
  },
  "hints": [
   "第1層：144×125。",
   "第2層：144×100＝14400，144×25＝3600。",
   "第3層：14400＋3600。"
  ],
  "explanation": "144×125＝144×100＋144×25＝14400＋3600＝18000，一共 18000 顆。",
  "fictional_numbers": true,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-02-301",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "2 乘法",
  "node": 1020,
  "source_ref": "翰林 四上 數學 第2單元〈乘法〉2-3 乘法算式的規律（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-mul-pattern",
  "variant_group": "MA4-02-pattern",
  "level": 2,
  "type": "choice",
  "scene": "阿咕：「已知 36×25＝900。」",
  "stem": "那麼 36×50＝？",
  "options": [
   "1800",
   "925",
   "450",
   "900"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "add-change",
   "reverse",
   "no-change"
  ],
  "option_why": [
   "",
   "乘數變 2 倍，積也變 2 倍。",
   "乘數變大，積應該變大。",
   "乘數變了，積也會跟著變。"
  ],
  "hints": [
   "第1層：50 是 25 的幾倍？",
   "第2層：50 是 25 的 2 倍。",
   "第3層：積也要變成 2 倍。"
  ],
  "explanation": "被乘數 36 不變，乘數 25 變成 50（2 倍），積也變成 2 倍：900×2＝1800。",
  "fictional_numbers": true,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-02-302",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "2 乘法",
  "node": 1020,
  "source_ref": "翰林 四上 數學 第2單元〈乘法〉2-3 乘法算式的規律（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-mul-pattern",
  "variant_group": "MA4-02-pattern",
  "level": 3,
  "type": "number",
  "scene": "阿哲記得 125×8＝1000。",
  "stem": "那麼 125×80＝？",
  "options": [],
  "answer": 10000,
  "option_tags": null,
  "option_why": null,
  "wrong_why": {
   "1000": "乘數變成 10 倍，積也要變 10 倍。",
   "1080": "乘數變 10 倍，不是積加 80。"
  },
  "hints": [
   "第1層：80 是 8 的幾倍？",
   "第2層：80 是 8 的 10 倍。",
   "第3層：1000 的 10 倍是多少？"
  ],
  "explanation": "乘數 8 變成 80，是 10 倍；積也變成 10 倍：1000×10＝10000。",
  "fictional_numbers": true,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-02-303",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "2 乘法",
  "node": 1020,
  "source_ref": "翰林 四上 數學 第2單元〈乘法〉2-3 乘法算式的規律（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-mul-pattern",
  "variant_group": "MA4-02-pattern",
  "level": 3,
  "type": "multi",
  "scene": "阿咕：「24×50 的積，可以用別的算式算出來。」",
  "stem": "哪些算式的積和 24×50 一樣？（可以選不只一個）",
  "options": [
   "12×100",
   "48×25",
   "24×5",
   "240×5"
  ],
  "answer": [
   0,
   1,
   3
  ],
  "option_tags": [
   "ok",
   "ok",
   "drop-zero",
   "ok"
  ],
  "option_why": [
   "",
   "",
   "24×5＝120，比 24×50 少一個 0。",
   ""
  ],
  "hints": [
   "第1層：先算 24×50＝1200。",
   "第2層：一個數變 2 倍，另一個變一半，積不變。",
   "第3層：一個一個算算看。"
  ],
  "explanation": "24×50＝1200。12×100、48×25、240×5 都是 1200；24×5＝120，不一樣。",
  "fictional_numbers": true,
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-02-304",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "2 乘法",
  "node": 1020,
  "source_ref": "翰林 四上 數學 第2單元〈乘法〉2-3 乘法算式的規律（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-mul-pattern",
  "variant_group": "MA4-02-pattern",
  "level": 4,
  "type": "choice",
  "scene": "阿哲想用心算算出 47×99。",
  "stem": "下面哪一種算法可以算出 47×99？",
  "options": [
   "47×100－47",
   "47×100－1",
   "47×90＋9",
   "47×100＋47"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "subtract-one",
   "split-wrong",
   "add-instead"
  ],
  "option_why": [
   "",
   "少了 1 個 47，要減 47 不是減 1。",
   "要拆成 47×90＋47×9，不是加 9。",
   "99 比 100 少，要減掉不是加。"
  ],
  "hints": [
   "第1層：99 比 100 少多少？",
   "第2層：47×99 是 99 個 47。",
   "第3層：100 個 47 再拿掉 1 個 47。"
  ],
  "explanation": "47×99 是 99 個 47，等於 100 個 47 減掉 1 個 47：47×100－47＝4700－47＝4653。",
  "fictional_numbers": true,
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-02-305",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "2 乘法",
  "node": 1020,
  "source_ref": "翰林 四上 數學 第2單元〈乘法〉2-3 乘法算式的規律（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-mul-compare",
  "variant_group": "MA4-02-compare",
  "level": 1,
  "type": "order",
  "scene": "阿咕把三張算式卡放在桌上。",
  "stem": "把算式的積由小排到大。",
  "options": [
   "99×9",
   "101×9",
   "100×9"
  ],
  "answer": [
   0,
   2,
   1
  ],
  "option_tags": null,
  "option_why": null,
  "hints": [
   "第1層：三個算式都是乘以 9 嗎？",
   "第2層：比較 99、100、101 哪個最小。",
   "第3層：被乘數越大，積越大。"
  ],
  "explanation": "三個算式都乘 9，被乘數越大積越大：99×9＝891，100×9＝900，101×9＝909。",
  "fictional_numbers": true,
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-02-306",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "2 乘法",
  "node": 1020,
  "source_ref": "翰林 四上 數學 第2單元〈乘法〉2-3 乘法算式的規律（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-mul-compare",
  "variant_group": "MA4-02-compare",
  "level": 2,
  "type": "order",
  "scene": "阿哲寫了四道算式。",
  "stem": "把算式的積由小排到大。",
  "options": [
   "230×4",
   "23×50",
   "2300×3",
   "23×200"
  ],
  "answer": [
   0,
   1,
   3,
   2
  ],
  "option_tags": null,
  "option_why": null,
  "hints": [
   "第1層：先把每題算出來。",
   "第2層：230×4＝920，23×50＝1150。",
   "第3層：23×200＝4600，2300×3＝6900。"
  ],
  "explanation": "230×4＝920，23×50＝1150，23×200＝4600，2300×3＝6900，由小到大是 920、1150、4600、6900。",
  "fictional_numbers": true,
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-02-307",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "2 乘法",
  "node": 1020,
  "source_ref": "翰林 四上 數學 第2單元〈乘法〉2-3 乘法算式的規律（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-mul-compare",
  "variant_group": "MA4-02-compare",
  "level": 4,
  "type": "choice",
  "scene": "四張算式卡用的都是 1、2、3 這三個數字。",
  "stem": "哪一個算式的積最大？",
  "options": [
   "321×123",
   "312×132",
   "231×213",
   "213×312"
  ],
  "answer": 3,
  "option_tags": [
   "max-first-factor",
   "near-miss",
   "near-miss",
   "ok"
  ],
  "option_why": [
   "321 最大，但 123 太小，積不是最大。",
   "積是 41184，比 213×312 小。",
   "積是 49203，比 213×312 小。",
   ""
  ],
  "hints": [
   "第1層：只看一個數大不夠，要兩個一起看。",
   "第2層：先估一估：321×123 約 300×100。",
   "第3層：213×312 約 200×300，算算看哪個最大。"
  ],
  "explanation": "321×123＝39483，312×132＝41184，231×213＝49203，213×312＝66456，最大的是 213×312。",
  "fictional_numbers": true,
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "MA-4A-02-111",
  "grade": 4,
  "subject": "數學",
  "publisher": "翰林",
  "term": "四上",
  "unit": "2 乘法",
  "node": 1020,
  "source_ref": "翰林 四上 數學 第2單元〈乘法〉2-1 乘以一、二位數（同主題原創題，非課本題）",
  "curriculum_code": "數學:N-4-2",
  "concept": "MA4-mul-vertical",
  "variant_group": "MA4-02-vertical",
  "level": 4,
  "type": "number",
  "scene": "阿咕的直式被墨水弄髒了：3□4×6＝2184。",
  "stem": "□裡的數字是多少？",
  "options": [],
  "answer": 6,
  "option_tags": null,
  "option_why": null,
  "wrong_why": {
   "1": "314×6＝1884，不是 2184。",
   "8": "384×6＝2304，太大了。"
  },
  "hints": [
   "第1層：個位 4×6＝24，寫 4 進 2。",
   "第2層：十位□×6＋2 的個位要是 8。",
   "第3層：試試看□是 1 或 6。"
  ],
  "explanation": "個位 4×6＝24 進 2；十位要寫 8，所以□×6＋2 的個位是 8，□可能是 1 或 6。314×6＝1884，364×6＝2184，所以□是 6。",
  "fictional_numbers": true,
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-01-201",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "一、閃亮的天空",
  "node": 1013,
  "source_ref": "翰林 四上 自然 一、閃亮的天空（活動3 月相的變化）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INc-Ⅱ-10",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.107 學習內容說明 10-2（PDF 檔頁序第 111 頁）",
  "explain_source": "",
  "beyond_curriculum": false,
  "concept": "SC4-phase-name",
  "variant_group": "SC4-phase-name",
  "level": 1,
  "type": "choice",
  "scene": "阿咕：「今天的月亮好圓好亮喔！」",
  "stem": "月亮又大又圓的時候，這種月相叫什麼？",
  "options": [
   "滿月",
   "上弦月",
   "眉月",
   "新月"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "half",
   "crescent",
   "invisible"
  ],
  "option_why": [
   "",
   "上弦月只亮一半，像半個圓。",
   "眉月細細彎彎，像眉毛。",
   "新月時幾乎看不到月亮。"
  ],
  "hints": [
   "第1層：想一想月亮最圓的時候。",
   "第2層：亮的部分是一整個圓。",
   "第3層：整個圓都亮＝滿月。"
  ],
  "explanation": "月亮整個圓都亮的時候叫滿月（也叫望），常見於農曆十五到十七。",
  "image_prompt": null,
  "uses": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-01-202",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "一、閃亮的天空",
  "node": 1013,
  "source_ref": "翰林 四上 自然 一、閃亮的天空（活動3 月相的變化）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INc-Ⅱ-10",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.107 學習內容說明 10-2（PDF 檔頁序第 111 頁）",
  "explain_source": "",
  "beyond_curriculum": false,
  "concept": "SC4-phase-name",
  "variant_group": "SC4-phase-name",
  "level": 1,
  "type": "choice",
  "scene": "傍晚，西邊天空掛著一道細細彎彎的月亮。",
  "stem": "這種細細彎彎的月亮，叫做什麼月？",
  "options": [
   "眉月",
   "滿月",
   "下弦月",
   "盈凸月"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "full",
   "half",
   "gibbous"
  ],
  "option_why": [
   "",
   "滿月是整個圓都亮。",
   "下弦月是半個圓。",
   "盈凸月比半圓還胖。"
  ],
  "hints": [
   "第1層：它常出現在農曆初三到初五的傍晚。",
   "第2層：它的形狀像臉上、眼睛上方的那一道。",
   "第3層：像眉毛＝眉月。"
  ],
  "explanation": "細細彎彎像眉毛的月亮叫眉月，常見於農曆初三到初五。",
  "image_prompt": null,
  "uses": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-01-203",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "一、閃亮的天空",
  "node": 1013,
  "source_ref": "翰林 四上 自然 一、閃亮的天空（活動3 月相的變化）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INc-Ⅱ-10",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.107 學習內容說明 10-2（PDF 檔頁序第 111 頁）",
  "explain_source": "",
  "beyond_curriculum": false,
  "concept": "SC4-phase-name",
  "variant_group": "SC4-phase-name",
  "level": 2,
  "type": "choice",
  "scene": "農曆初八晚上，小安看到半個圓的月亮，右半邊亮。",
  "stem": "這是什麼月相？",
  "options": [
   "上弦月",
   "下弦月",
   "滿月",
   "殘月"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "left-right-swap",
   "full",
   "crescent"
  ],
  "option_why": [
   "",
   "下弦月左半邊亮，在農曆二十二前後。",
   "滿月是整個圓都亮。",
   "殘月細細彎彎，不是半圓。"
  ],
  "hints": [
   "第1層：半個圓的月相有兩種。",
   "第2層：農曆上半個月的半圓叫什麼？",
   "第3層：初七、初八，右半邊亮。"
  ],
  "explanation": "農曆初七、初八前後，月亮像半個圓、右半邊（西邊）亮，叫上弦月；左半邊亮的半圓是下弦月。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "第2章題庫審查（課綱教案設計師）",
  "reviewed_at": "2026-12-12"
 },
 {
  "id": "SC-4A-01-205",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "一、閃亮的天空",
  "node": 1013,
  "source_ref": "翰林 四上 自然 一、閃亮的天空（活動3 月相的變化）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INc-Ⅱ-10",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.107 學習內容說明 10-2（PDF 檔頁序第 111 頁）",
  "explain_source": "",
  "beyond_curriculum": false,
  "concept": "SC4-phase-lunar-date",
  "variant_group": "SC4-phase-date",
  "level": 1,
  "type": "choice",
  "scene": "阿哲想挑一個晚上看滿月。",
  "stem": "農曆哪一天前後，最容易看到滿月？",
  "options": [
   "十五",
   "初一",
   "初八",
   "二十三"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "new-moon",
   "first-quarter",
   "last-quarter"
  ],
  "option_why": [
   "",
   "初一是新月，幾乎看不到月亮。",
   "初八前後是上弦月，只亮一半。",
   "二十三前後是下弦月。"
  ],
  "hints": [
   "第1層：滿月在農曆月的中間。",
   "第2層：農曆一個月約 29 或 30 天。",
   "第3層：中間大約是十五。"
  ],
  "explanation": "滿月常見於農曆十五到十七之間；初一是新月，初八前後是上弦月，二十三前後是下弦月。",
  "image_prompt": null,
  "uses": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-01-206",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "一、閃亮的天空",
  "node": 1013,
  "source_ref": "翰林 四上 自然 一、閃亮的天空（活動3 月相的變化）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INc-Ⅱ-10",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.107 學習內容說明 10-2（PDF 檔頁序第 111 頁）",
  "explain_source": "",
  "beyond_curriculum": false,
  "concept": "SC4-phase-lunar-date",
  "variant_group": "SC4-phase-date",
  "level": 2,
  "type": "choice",
  "scene": "清晨，小安看到左半邊亮的半圓形月亮。",
  "stem": "這天最可能是農曆幾日？",
  "options": [
   "二十三",
   "初八",
   "十五",
   "初一"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "left-right-swap",
   "full",
   "new-moon"
  ],
  "option_why": [
   "",
   "初八是右半邊亮的上弦月。",
   "十五前後是又圓又亮的滿月。",
   "初一是新月，幾乎看不到。"
  ],
  "hints": [
   "第1層：左半邊亮的半圓是哪一種月相？",
   "第2層：那是下弦月。",
   "第3層：下弦月在農曆下半個月。"
  ],
  "explanation": "左半邊（東邊）亮的半圓是下弦月，常見於農曆二十二或二十三。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "第2章題庫審查（課綱教案設計師）",
  "reviewed_at": "2026-12-12"
 },
 {
  "id": "SC-4A-01-207",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "一、閃亮的天空",
  "node": 1013,
  "source_ref": "翰林 四上 自然 一、閃亮的天空（活動3 月相的變化）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INc-Ⅱ-10",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.107 學習內容說明 10-2（PDF 檔頁序第 111 頁）",
  "explain_source": "",
  "beyond_curriculum": false,
  "concept": "SC4-phase-lunar-date",
  "variant_group": "SC4-phase-date",
  "level": 3,
  "type": "choice",
  "scene": "農曆十一的晚上，阿咕抬頭看月亮。",
  "stem": "這天的月亮最可能是什麼樣子？",
  "options": [
   "比半圓還胖的盈凸月",
   "細細彎彎的眉月",
   "幾乎看不到的新月",
   "左半邊亮的下弦月"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "too-early",
   "new-moon",
   "last-quarter"
  ],
  "option_why": [
   "",
   "眉月在農曆初三到初五。",
   "新月在初一前後，幾乎看不到。",
   "下弦月在農曆二十二前後。"
  ],
  "hints": [
   "第1層：初八是上弦月，十五是滿月。",
   "第2層：十一在初八和十五中間。",
   "第3層：比半圓胖，但還沒全圓。"
  ],
  "explanation": "上弦月之後，月亮越來越圓，農曆初十到十二常見盈凸月，比半圓還胖，但還不是滿月。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-01-208",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "一、閃亮的天空",
  "node": 1013,
  "source_ref": "翰林 四上 自然 一、閃亮的天空（活動3 月相的變化）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INc-Ⅱ-10",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.107 學習內容說明 10-2（PDF 檔頁序第 111 頁）",
  "explain_source": "",
  "beyond_curriculum": false,
  "concept": "SC4-phase-order",
  "variant_group": "SC4-phase-order",
  "level": 2,
  "type": "order",
  "scene": "阿咕把農曆上半個月的月亮畫成卡片，可是弄亂了。",
  "stem": "依照先後，把月相排好。",
  "options": [
   "上弦月",
   "滿月",
   "眉月",
   "新月"
  ],
  "answer": [
   3,
   2,
   0,
   1
  ],
  "option_tags": null,
  "option_why": null,
  "hints": [
   "第1層：農曆初一幾乎看不到月亮。",
   "第2層：接著月亮慢慢變胖。",
   "第3層：新月→眉月→上弦月→滿月。"
  ],
  "explanation": "農曆上半個月，月亮亮的部分越來越多：新月（初一）→眉月（初三到初五）→上弦月（初七、初八）→滿月（十五前後）。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-01-209",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "一、閃亮的天空",
  "node": 1013,
  "source_ref": "翰林 四上 自然 一、閃亮的天空（活動3 月相的變化）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INc-Ⅱ-10",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.107 學習內容說明 10-2（PDF 檔頁序第 111 頁）",
  "explain_source": "",
  "beyond_curriculum": false,
  "concept": "SC4-phase-order",
  "variant_group": "SC4-phase-order",
  "level": 3,
  "type": "order",
  "scene": "滿月以後，阿哲每隔幾天就畫一次月亮。",
  "stem": "依照先後，把月相排好。",
  "options": [
   "殘月",
   "下弦月",
   "滿月",
   "虧凸月"
  ],
  "answer": [
   2,
   3,
   1,
   0
  ],
  "option_tags": null,
  "option_why": null,
  "hints": [
   "第1層：從最圓的月亮開始。",
   "第2層：滿月之後月亮慢慢變缺。",
   "第3層：滿月→虧凸月→下弦月→殘月。"
  ],
  "explanation": "滿月之後月亮慢慢變缺：滿月→虧凸月（二十日前後）→下弦月（二十二、二十三）→殘月（二十五前後）。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-01-211",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "一、閃亮的天空",
  "node": 1013,
  "source_ref": "翰林 四上 自然 一、閃亮的天空（活動3 月相的變化）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INc-Ⅱ-10",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.107 學習內容說明 10-2（PDF 檔頁序第 111 頁）",
  "explain_source": "",
  "beyond_curriculum": false,
  "concept": "SC4-phase-waxwane",
  "variant_group": "SC4-phase-waxwane",
  "level": 2,
  "type": "choice",
  "scene": "小安連續記錄月亮的樣子，從新月記到滿月。",
  "stem": "這段時間，月亮亮的部分會怎麼變？",
  "options": [
   "越來越多",
   "越來越少",
   "都不變",
   "忽多忽少"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "reverse",
   "no-change",
   "random"
  ],
  "option_why": [
   "",
   "滿月以後才會越來越少。",
   "月亮的形狀每天都在變。",
   "月相變化有規律，不會亂變。"
  ],
  "hints": [
   "第1層：新月幾乎看不到。",
   "第2層：滿月整個圓都亮。",
   "第3層：從看不到到全亮，是變多還是變少？"
  ],
  "explanation": "從新月到滿月，月亮亮的部分越來越多（盈）；滿月以後越來越少（虧）。月相變化有規律。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "第2章題庫審查（課綱教案設計師）",
  "reviewed_at": "2026-12-12"
 },
 {
  "id": "SC-4A-01-212",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "一、閃亮的天空",
  "node": 1013,
  "source_ref": "翰林 四上 自然 一、閃亮的天空（活動3 月相的變化）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INc-Ⅱ-10",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.107 學習內容說明 10-2（PDF 檔頁序第 111 頁）",
  "explain_source": "",
  "beyond_curriculum": false,
  "concept": "SC4-phase-waxwane",
  "variant_group": "SC4-phase-waxwane",
  "level": 3,
  "type": "multi",
  "scene": "阿咕：「農曆上半個月，會看到哪些月亮呢？」",
  "stem": "哪些月相出現在農曆的上半個月？（可以選不只一個）",
  "options": [
   "眉月",
   "上弦月",
   "下弦月",
   "殘月"
  ],
  "answer": [
   0,
   1
  ],
  "option_tags": [
   "ok",
   "ok",
   "second-half",
   "second-half"
  ],
  "option_why": [
   "",
   "",
   "下弦月在農曆二十二、二十三前後。",
   "殘月在農曆二十五前後。"
  ],
  "hints": [
   "第1層：上半個月是初一到十五。",
   "第2層：這段時間月亮越來越圓。",
   "第3層：「弦」月有上、下兩種，要分清楚。"
  ],
  "explanation": "農曆上半個月可以看到眉月（初三到初五）和上弦月（初七、初八）；下弦月和殘月在下半個月。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-01-213",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "一、閃亮的天空",
  "node": 1013,
  "source_ref": "翰林 四上 自然 一、閃亮的天空（活動3 月相的變化）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INc-Ⅱ-10",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.107 學習內容說明 10-2（PDF 檔頁序第 111 頁）",
  "explain_source": "",
  "beyond_curriculum": false,
  "concept": "SC4-phase-waxwane",
  "variant_group": "SC4-phase-waxwane",
  "level": 2,
  "type": "choice",
  "scene": "阿哲：「上弦月和下弦月都是半個圓，到底差在哪？」",
  "stem": "上弦月和下弦月最大的不同是什麼？",
  "options": [
   "亮的那一邊不一樣",
   "大小不一樣",
   "顏色不一樣",
   "一個會動一個不會動"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "size",
   "color",
   "motion"
  ],
  "option_why": [
   "",
   "兩種都是半個圓，大小差不多。",
   "顏色看起來沒有固定的不同。",
   "兩種月亮都會東升西落。"
  ],
  "hints": [
   "第1層：兩種都是半個圓。",
   "第2層：想一想亮的是右邊還是左邊。",
   "第3層：上弦月右半邊亮，下弦月左半邊亮。"
  ],
  "explanation": "上弦月和下弦月都是半圓，上弦月右半邊（西邊）亮，下弦月左半邊（東邊）亮；而且出現的農曆日期不同。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "第2章題庫審查（課綱教案設計師）",
  "reviewed_at": "2026-12-12"
 },
 {
  "id": "SC-4A-01-215",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "一、閃亮的天空",
  "node": 1013,
  "source_ref": "翰林 四上 自然 一、閃亮的天空（活動3 月相的變化）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INc-Ⅱ-10",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.107 學習內容說明 10-2（PDF 檔頁序第 111 頁）",
  "explain_source": "",
  "beyond_curriculum": false,
  "concept": "SC4-phase-cycle",
  "variant_group": "SC4-phase-cycle",
  "level": 1,
  "type": "choice",
  "scene": "阿咕：「月亮從圓變缺、再變圓，要等好久喔！」",
  "stem": "月相變化一次（例如從滿月到下一次滿月），大約要多久？",
  "options": [
   "大約一個月",
   "大約一天",
   "大約一星期",
   "大約一年"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "daily-motion",
   "too-short",
   "too-long"
  ],
  "option_why": [
   "",
   "一天內月亮是東升西落，形狀不會全變。",
   "一星期只從新月變到上弦月左右。",
   "一年會看到大約 12 次滿月。"
  ],
  "hints": [
   "第1層：農曆一個月是用月相來定的。",
   "第2層：滿月大約在每個農曆月的十五。",
   "第3層：從這個十五到下個十五。"
  ],
  "explanation": "月相變化一次平均約 29.5 天，大約一個月，所以農曆的一個月就是月相變化一次。",
  "image_prompt": null,
  "uses": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-01-216",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "一、閃亮的天空",
  "node": 1013,
  "source_ref": "翰林 四上 自然 一、閃亮的天空（活動3 月相的變化）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INc-Ⅱ-10",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.107 學習內容說明 10-2（PDF 檔頁序第 111 頁）",
  "explain_source": "",
  "beyond_curriculum": false,
  "concept": "SC4-phase-predict",
  "variant_group": "SC4-phase-predict",
  "level": 2,
  "type": "number",
  "scene": "小安在農曆初八看到上弦月。",
  "stem": "再過幾天就是農曆十五？",
  "options": [],
  "answer": 7,
  "option_tags": null,
  "option_why": null,
  "unit_label": "天",
  "wrong_why": {
   "8": "從初八到十五，是 15－8。",
   "23": "要算相差幾天，用減法。"
  },
  "hints": [
   "第1層：從初八數到十五。",
   "第2層：15－8＝？",
   "第3層：大約那時會看到滿月。"
  ],
  "explanation": "15－8＝7，再過 7 天就是農曆十五，大約可以看到滿月。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-01-217",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "一、閃亮的天空",
  "node": 1013,
  "source_ref": "翰林 四上 自然 一、閃亮的天空（活動3 月相的變化）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INc-Ⅱ-10",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.107 學習內容說明 10-2（PDF 檔頁序第 111 頁）",
  "explain_source": "",
  "beyond_curriculum": false,
  "concept": "SC4-phase-predict",
  "variant_group": "SC4-phase-predict",
  "level": 3,
  "type": "choice",
  "scene": "今天是農曆初三，阿哲看到眉月。",
  "stem": "再過大約 12 天，最可能看到什麼月相？",
  "options": [
   "滿月",
   "上弦月",
   "下弦月",
   "新月"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "too-early",
   "too-late",
   "too-late"
  ],
  "option_why": [
   "",
   "上弦月在初七、初八，太早了。",
   "下弦月在二十二前後，太晚了。",
   "新月在下個月初一前後。"
  ],
  "hints": [
   "第1層：初三再過 12 天是農曆幾日？",
   "第2層：3＋12＝15。",
   "第3層：農曆十五前後是什麼月相？"
  ],
  "explanation": "初三再過 12 天是農曆十五，十五前後常看到滿月。月相有規律，可以用農曆日期來預測。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-01-218",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "一、閃亮的天空",
  "node": 1013,
  "source_ref": "翰林 四上 自然 一、閃亮的天空（活動3 月相的變化）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INc-Ⅱ-10",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.107 學習內容說明 10-2（PDF 檔頁序第 111 頁）",
  "explain_source": "",
  "beyond_curriculum": false,
  "concept": "SC4-phase-rise",
  "variant_group": "SC4-phase-rise",
  "level": 2,
  "type": "choice",
  "scene": "中秋節晚上，阿咕想等滿月升起。",
  "stem": "滿月大約在什麼時候從東方升起？",
  "options": [
   "太陽下山的時候",
   "中午",
   "半夜",
   "清晨太陽出來時"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "first-quarter-time",
   "last-quarter-time",
   "set-time"
  ],
  "option_why": [
   "",
   "中午前後升起的是上弦月。",
   "半夜前後升起的是下弦月。",
   "滿月是在日出時從西方落下。"
  ],
  "hints": [
   "第1層：滿月整個晚上都看得到。",
   "第2層：所以它要在天黑前後就升起。",
   "第3層：太陽下山，滿月升起。"
  ],
  "explanation": "滿月大約在日落時從東方升起，到日出時在西方落下，所以整個晚上都看得到。",
  "image_prompt": null,
  "uses": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-01-219",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "一、閃亮的天空",
  "node": 1013,
  "source_ref": "翰林 四上 自然 一、閃亮的天空（活動3 月相的變化）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INc-Ⅱ-10",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.107 學習內容說明 10-2（PDF 檔頁序第 111 頁）",
  "explain_source": "",
  "beyond_curriculum": false,
  "concept": "SC4-phase-rise",
  "variant_group": "SC4-phase-rise",
  "level": 3,
  "type": "choice",
  "scene": "阿哲想知道上弦月什麼時候出來。",
  "stem": "上弦月通常什麼時候升起？",
  "options": [
   "大約中午",
   "大約傍晚",
   "大約半夜",
   "大約清晨"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "full-moon-time",
   "last-quarter-time",
   "crescent-time"
  ],
  "option_why": [
   "",
   "傍晚升起的是滿月。",
   "半夜前後升起的是下弦月。",
   "清晨日出前升起的是殘月。"
  ],
  "hints": [
   "第1層：上弦月在農曆初七、初八。",
   "第2層：它到了半夜就在西方落下。",
   "第3層：所以要比傍晚更早升起。"
  ],
  "explanation": "上弦月通常大約中午升起，到半夜在西方落下，所以傍晚到前半夜比較容易看到。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "第2章題庫審查（課綱教案設計師）",
  "reviewed_at": "2026-12-12"
 },
 {
  "id": "SC-4A-01-220",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "一、閃亮的天空",
  "node": 1013,
  "source_ref": "翰林 四上 自然 一、閃亮的天空（活動3 月相的變化）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INc-Ⅱ-10",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.107 學習內容說明 10-2（PDF 檔頁序第 111 頁）",
  "explain_source": "",
  "beyond_curriculum": false,
  "concept": "SC4-phase-rise",
  "variant_group": "SC4-phase-rise",
  "level": 4,
  "type": "choice",
  "scene": "小美晚上八點找不到月亮，清晨日出前才看到東方有細細彎彎的月亮。",
  "stem": "這天最可能是農曆幾日前後？",
  "options": [
   "二十五",
   "初三",
   "十五",
   "初八"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "crescent-evening",
   "full",
   "first-quarter"
  ],
  "option_why": [
   "",
   "初三的眉月傍晚在西方，清晨看不到。",
   "十五的滿月整晚都看得到。",
   "初八的上弦月晚上八點看得到。"
  ],
  "hints": [
   "第1層：細細彎彎的月亮有眉月和殘月。",
   "第2層：清晨才升起的是哪一種？",
   "第3層：殘月在農曆二十五前後。"
  ],
  "explanation": "殘月通常在清晨日出前升起、傍晚前落下，所以晚上看不到、清晨才看到，常見於農曆二十五前後。眉月則是傍晚在西方看得到。",
  "image_prompt": null,
  "uses": [],
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "第2章題庫審查（課綱教案設計師）",
  "reviewed_at": "2026-12-12"
 },
 {
  "id": "SC-4A-01-221",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "一、閃亮的天空",
  "node": 1013,
  "source_ref": "翰林 四上 自然 一、閃亮的天空（活動3 月相的變化）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INc-Ⅱ-10",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.107 學習內容說明 10-2（PDF 檔頁序第 111 頁）",
  "explain_source": "",
  "beyond_curriculum": false,
  "concept": "SC4-phase-festival",
  "variant_group": "SC4-phase-festival",
  "level": 1,
  "type": "choice",
  "scene": "阿咕翻著日曆，想找一個月亮又大又圓的節日。",
  "stem": "哪一個節日的晚上，最容易看到又大又圓的月亮？",
  "options": [
   "中秋節",
   "聖誕節",
   "兒童節",
   "端午節"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "solar-calendar",
   "solar-calendar",
   "lunar-not-15"
  ],
  "option_why": [
   "",
   "聖誕節用國曆，不能判斷月相。",
   "兒童節用國曆，不能判斷月相。",
   "端午節是農曆五月初五，月不圓。"
  ],
  "hints": [
   "第1層：要看農曆日期。",
   "第2層：滿月在農曆十五前後。",
   "第3層：哪個節日是農曆八月十五？"
  ],
  "explanation": "中秋節是農曆八月十五，大約是滿月。端午節是農曆五月初五；聖誕節、兒童節用國曆，和月相沒有固定關係。",
  "image_prompt": null,
  "uses": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-01-222",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "一、閃亮的天空",
  "node": 1013,
  "source_ref": "翰林 四上 自然 一、閃亮的天空（活動3 月相的變化）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INc-Ⅱ-10",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.107 學習內容說明 10-2（PDF 檔頁序第 111 頁）",
  "explain_source": "",
  "beyond_curriculum": false,
  "concept": "SC4-phase-festival",
  "variant_group": "SC4-phase-festival",
  "level": 4,
  "type": "multi",
  "scene": "阿哲：「看日曆上的節日，能不能猜出當晚的月亮？」",
  "stem": "哪些日子可以用來推測當晚的月相？（可以選不只一個）",
  "options": [
   "元宵節（農曆一月十五）",
   "中秋節（農曆八月十五）",
   "國曆 4 月 4 日",
   "國曆 12 月 25 日"
  ],
  "answer": [
   0,
   1
  ],
  "option_tags": [
   "ok",
   "ok",
   "solar-calendar",
   "solar-calendar"
  ],
  "option_why": [
   "",
   "",
   "國曆日期和月相沒有固定關係。",
   "國曆日期和月相沒有固定關係。"
  ],
  "hints": [
   "第1層：農曆是依照月相來定的。",
   "第2層：國曆不是依照月相定的。",
   "第3層：找用農曆日期的節日。"
  ],
  "explanation": "農曆的日期依照月相來定，元宵節、中秋節都是農曆十五，大約是滿月；國曆日期每年對到的月相都不一樣。",
  "image_prompt": null,
  "uses": [],
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-01-223",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "一、閃亮的天空",
  "node": 1013,
  "source_ref": "翰林 四上 自然 一、閃亮的天空（活動3 月相的變化）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INc-Ⅱ-10",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.107 學習內容說明 10-2（PDF 檔頁序第 111 頁）",
  "explain_source": "",
  "beyond_curriculum": false,
  "concept": "SC4-phase-record",
  "variant_group": "SC4-phase-record",
  "level": 1,
  "type": "choice",
  "scene": "小安要做「月相觀察紀錄表」。",
  "stem": "紀錄表上除了國曆日期，最好還要記下什麼？",
  "options": [
   "農曆日期和月亮形狀",
   "當天晚餐吃了什麼菜",
   "天上飛過幾架飛機",
   "誰陪我一起看月亮"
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
   "吃什麼和月相沒有關係。",
   "飛機和月亮的形狀沒有關係。",
   "這不是觀察月相需要的資料。"
  ],
  "hints": [
   "第1層：我們想找出月相的規律。",
   "第2層：月相和哪一種日期有關？",
   "第3層：記下農曆日期，再畫出月亮的樣子。"
  ],
  "explanation": "觀察月相要記錄國曆和農曆日期、觀察時間，並畫出月亮的形狀，才能找出月相和農曆日期的關係。",
  "image_prompt": null,
  "uses": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-01-224",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "一、閃亮的天空",
  "node": 1013,
  "source_ref": "翰林 四上 自然 一、閃亮的天空（活動3 月相的變化）（同主題延伸，非課文題）",
  "curriculum_code": "自然:INc-Ⅱ-10",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.107 學習內容說明 10-2（PDF 檔頁序第 111 頁）",
  "explain_source": "",
  "beyond_curriculum": false,
  "concept": "SC4-phase-record",
  "variant_group": "SC4-phase-record",
  "level": 3,
  "type": "choice",
  "scene": "阿哲想知道月亮的形狀怎麼變。",
  "stem": "怎麼觀察，最能看出月相變化的規律？",
  "options": [
   "連續很多天觀察並記錄",
   "只看一天就好",
   "只在下雨天觀察",
   "只聽別人說，不用記錄"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "too-few",
   "bad-weather",
   "no-record"
  ],
  "option_why": [
   "",
   "只看一天，看不出形狀怎麼變。",
   "下雨天雲很多，常看不到月亮。",
   "自己觀察並記錄才可靠。"
  ],
  "hints": [
   "第1層：月相每天都變一點點。",
   "第2層：要比較很多天的樣子。",
   "第3層：連續觀察並畫下來。"
  ],
  "explanation": "月相每天變一點點，要連續很多天在晴朗的時候觀察並記錄，才能看出月相變化的規律。",
  "image_prompt": null,
  "uses": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SC-4A-01-225",
  "grade": 4,
  "subject": "自然",
  "publisher": "翰林",
  "term": "四上",
  "unit": "一、閃亮的天空",
  "node": 1013,
  "source_ref": "翰林 四上 自然 一、閃亮的天空（活動3 月相的變化）（同主題延伸，非課文題；第2章審查新增）",
  "curriculum_code": "自然:INc-Ⅱ-10",
  "curriculum_code_also": [],
  "explain_status": "verified",
  "explain_page": "p.107 學習內容說明 10-2（PDF 檔頁序第 111 頁）",
  "explain_source": "",
  "beyond_curriculum": false,
  "concept": "SC4-phase-name",
  "variant_group": "SC4-phase-name",
  "level": 1,
  "type": "choice",
  "scene": "農曆初一晚上，阿哲找了好久，都看不到月亮。",
  "stem": "農曆初一前後，幾乎看不到的月相叫什麼？",
  "options": [
   "新月",
   "滿月",
   "眉月",
   "殘月"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "full",
   "crescent",
   "crescent"
  ],
  "option_why": [
   "",
   "滿月又大又圓，在農曆十五前後。",
   "眉月細細彎彎，在農曆初三到初五。",
   "殘月細細彎彎，在農曆二十五前後。"
  ],
  "hints": [
   "第1層：初一是農曆一個月的第一天。",
   "第2層：這時候幾乎看不到月亮。",
   "第3層：一個「新」的月開始了。"
  ],
  "explanation": "農曆初一前後幾乎看不到月亮，這種月相叫新月（也叫朔）。之後月亮慢慢變成眉月、上弦月。",
  "image_prompt": null,
  "uses": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "課綱教案設計師（第2章題庫審查，新出題）",
  "reviewed_at": "2026-12-12"
 },
 {
  "id": "SO4-1021-001",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元 家鄉的地形與氣候",
  "lesson": "2-1 高低起伏的地形",
  "node": 1021,
  "source_ref": "翰林 四上 社會 2-1 高低起伏的地形（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-2",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-landform-types",
  "variant_group": "SO4-landform-types",
  "level": 1,
  "type": "number",
  "scene": "阿咕在臺灣地形圖上，看到好多種高高低低的地形。",
  "stem": "臺灣主要的地形，一般分成幾大類？",
  "options": [],
  "answer": 5,
  "option_tags": null,
  "option_why": null,
  "unit_label": "類",
  "wrong_why": {
   "3": "還有臺地和盆地，共 5 類。",
   "4": "山地、丘陵、臺地、盆地、平原，共 5 類。"
  },
  "hints": [
   "第1層：有高的，也有低的。",
   "第2層：山地、丘陵、臺地……",
   "第3層：再加上盆地、平原。"
  ],
  "explanation": "臺灣主要地形一般分成山地、丘陵、臺地、盆地、平原五大類。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1021-002",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元 家鄉的地形與氣候",
  "lesson": "2-1 高低起伏的地形",
  "node": 1021,
  "source_ref": "翰林 四上 社會 2-1 高低起伏的地形（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-2",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-landform-types",
  "variant_group": "SO4-landform-types",
  "level": 2,
  "type": "multi",
  "scene": "阿哲在整理「臺灣五大地形」卡片。",
  "stem": "哪些是臺灣的五大地形？（可以選不只一個）",
  "options": [
   "盆地",
   "臺地",
   "沙漠",
   "高原"
  ],
  "answer": [
   0,
   1
  ],
  "option_tags": [
   "ok",
   "ok",
   "not-taiwan",
   "not-in-five"
  ],
  "option_why": [
   "",
   "",
   "臺灣沒有大片的沙漠。",
   "高原不在臺灣五大地形裡。"
  ],
  "hints": [
   "第1層：想一想，臺灣有沒有大片的沙漠？",
   "第2層：臺灣有沒有一大片又高又平、面積很廣的高原？",
   "第3層：五大地形是山地、丘陵、臺地、盆地、平原。"
  ],
  "explanation": "臺灣五大地形是山地、丘陵、臺地、盆地、平原；沙漠、高原不在其中。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1021-003",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元 家鄉的地形與氣候",
  "lesson": "2-1 高低起伏的地形",
  "node": 1021,
  "source_ref": "翰林 四上 社會 2-1 高低起伏的地形（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-2",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-landform-plain",
  "variant_group": "SO4-landform-types",
  "level": 1,
  "type": "choice",
  "scene": "一眼望去，田地又平又廣，看不到高山。",
  "stem": "地勢低、平坦又廣闊的地形是哪一種？",
  "options": [
   "平原",
   "山地",
   "丘陵",
   "盆地"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "high-steep",
   "rolling",
   "surrounded"
  ],
  "option_why": [
   "",
   "山地高低起伏大，不平坦。",
   "丘陵有高有低，不算平坦。",
   "盆地的特色是四周被山圍住。"
  ],
  "hints": [
   "第1層：想一想哪一種地形幾乎沒有起伏。",
   "第2層：這種地形又平又廣。",
   "第3層：平坦廣闊的原野＝平原。"
  ],
  "explanation": "平原是地勢低、平坦廣闊的地形。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1021-004",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元 家鄉的地形與氣候",
  "lesson": "2-1 高低起伏的地形",
  "node": 1021,
  "source_ref": "翰林 四上 社會 2-1 高低起伏的地形（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1b-Ⅱ-1",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-landform-life",
  "variant_group": "SO4-landform-life",
  "level": 2,
  "type": "choice",
  "scene": "阿咕發現，平原上有很多農田和熱鬧的城市。",
  "stem": "為什麼平原上常有很多農田和城市？",
  "options": [
   "地勢平坦，容易利用",
   "平原離山頂最近",
   "平原都不會下雨",
   "平原上沒有河流"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "wrong-fact",
   "wrong-fact",
   "wrong-fact"
  ],
  "option_why": [
   "",
   "平原地勢低，不是靠近山頂。",
   "平原也會下雨，雨水很重要。",
   "平原上常有河流流過。"
  ],
  "hints": [
   "第1層：想一想種田需要什麼樣的土地。",
   "第2層：蓋房子、開路，哪種地方比較容易？",
   "第3層：平坦的地方。"
  ],
  "explanation": "平原地勢平坦，容易耕種、開路和蓋房子，所以常有很多農田、城市和人口。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1021-005",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元 家鄉的地形與氣候",
  "lesson": "2-1 高低起伏的地形",
  "node": 1021,
  "source_ref": "翰林 四上 社會 2-1 高低起伏的地形（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-2",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-landform-basin",
  "variant_group": "SO4-landform-basin",
  "level": 1,
  "type": "choice",
  "scene": "阿哲站在山上往下看，下面是一大片低地，四周都是山。",
  "stem": "四周被山圍住、中間比較低的地形叫什麼？",
  "options": [
   "盆地",
   "臺地",
   "平原",
   "丘陵"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "flat-top-high",
   "not-surrounded",
   "rolling"
  ],
  "option_why": [
   "",
   "臺地是邊緣陡、上面平的高地。",
   "平原沒有被山圍起來。",
   "丘陵是起伏較和緩的小山。"
  ],
  "hints": [
   "第1層：四周高、中間低，像家裡的哪一種容器？",
   "第2層：洗臉時用來裝水的那種容器。",
   "第3層：像臉盆的地形＝盆地。"
  ],
  "explanation": "盆地四周被高山或高地圍繞，中間比較低，形狀像臉盆。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1021-006",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元 家鄉的地形與氣候",
  "lesson": "2-1 高低起伏的地形",
  "node": 1021,
  "source_ref": "翰林 四上 社會 2-1 高低起伏的地形（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-2",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-landform-basin",
  "variant_group": "SO4-landform-basin",
  "level": 2,
  "type": "choice",
  "scene": "新北市和臺北市的很多地方，都在「臺北盆地」裡。",
  "stem": "從「盆地」這個名字，可以知道那裡的地勢怎樣？",
  "options": [
   "四周高、中間低",
   "中間高、四周低",
   "整片都是高山",
   "邊緣是陡坡的高地"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "reverse",
   "mountain",
   "tableland"
  ],
  "option_why": [
   "",
   "中間高、四周低和盆地相反。",
   "盆地中間是低平的地方。",
   "這是臺地的特色。"
  ],
  "hints": [
   "第1層：「盆」是什麼形狀？",
   "第2層：臉盆的邊高、底低。",
   "第3層：盆地也是四周高、中間低。"
  ],
  "explanation": "盆地像臉盆，四周被山圍繞、中間比較低。臺北盆地中間低平，四周有山。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1021-007",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元 家鄉的地形與氣候",
  "lesson": "2-1 高低起伏的地形",
  "node": 1021,
  "source_ref": "翰林 四上 社會 2-1 高低起伏的地形（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-2",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-landform-basin",
  "variant_group": "SO4-landform-basin",
  "level": 3,
  "type": "choice",
  "scene": "阿咕住在盆地中間，想到盆地外面的城鎮。",
  "stem": "從盆地到外面去，常常要怎麼走？",
  "options": [
   "翻山或沿著河谷走",
   "一直走平地就到了",
   "只能搭船出海",
   "一定要坐飛機"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "ignore-mountains",
   "too-narrow",
   "too-narrow"
  ],
  "option_why": [
   "",
   "盆地四周有山，不會一直是平地。",
   "陸路也可以出去，不是只能搭船。",
   "可以走路或開車出去。"
  ],
  "hints": [
   "第1層：盆地四周有什麼？",
   "第2層：四周都是山。",
   "第3層：要出去就要翻山，或找河流切開的地方。"
  ],
  "explanation": "盆地四周被山圍住，要到外面去，常常要翻過山，或沿著河流經過的河谷出去。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1021-008",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元 家鄉的地形與氣候",
  "lesson": "2-1 高低起伏的地形",
  "node": 1021,
  "source_ref": "翰林 四上 社會 2-1 高低起伏的地形（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-2",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-landform-tableland",
  "variant_group": "SO4-landform-tableland",
  "level": 1,
  "type": "choice",
  "scene": "阿哲爬了一段陡坡，上去以後竟然是一大片平地。",
  "stem": "邊緣是陡坡、上面平坦的高地，是哪一種地形？",
  "options": [
   "臺地",
   "盆地",
   "平原",
   "山地"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "low-center",
   "low-flat",
   "rugged"
  ],
  "option_why": [
   "",
   "盆地是中間低，不是高起的平地。",
   "平原地勢低，不用爬陡坡。",
   "山地起伏大，上面不平坦。"
  ],
  "hints": [
   "第1層：上面很平，可是比旁邊高。",
   "第2層：像一張很大的桌子，桌面是平的。",
   "第3層：高起的平臺＝臺地。"
  ],
  "explanation": "臺地是邊緣為陡坡、上面廣闊平坦的高地，像一座高起的平臺。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1021-009",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元 家鄉的地形與氣候",
  "lesson": "2-1 高低起伏的地形",
  "node": 1021,
  "source_ref": "翰林 四上 社會 2-1 高低起伏的地形（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-2",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-landform-example",
  "variant_group": "SO4-landform-example",
  "level": 2,
  "type": "choice",
  "scene": "阿咕到新北市林口區玩，介紹牌寫著：這裡是一片上面平坦的紅土高地。",
  "stem": "林口區大部分位在哪一種地形上？",
  "options": [
   "臺地",
   "盆地",
   "平原",
   "山地"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "near-taipei-basin",
   "low-flat",
   "rugged"
  ],
  "option_why": [
   "",
   "臺北盆地在林口的東邊，不是林口。",
   "林口大部分比平原高。",
   "林口上面平坦，不是山連山。"
  ],
  "hints": [
   "第1層：地名就叫「林口○地」。",
   "第2層：上面平坦、比旁邊高。",
   "第3層：林口臺地。"
  ],
  "explanation": "新北市林口區大部分位在林口臺地上；這片臺地上面平坦，位在臺北盆地的西邊。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1021-010",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元 家鄉的地形與氣候",
  "lesson": "2-1 高低起伏的地形",
  "node": 1021,
  "source_ref": "翰林 四上 社會 2-1 高低起伏的地形（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-2",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-landform-tableland",
  "variant_group": "SO4-landform-tableland",
  "level": 3,
  "type": "choice",
  "scene": "阿哲從海邊的平地往臺地走。",
  "stem": "走上臺地之前，常常會先遇到什麼？",
  "options": [
   "一段陡坡",
   "一片大湖",
   "一條海岸",
   "一座火山口"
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
   "湖不是臺地的特色。",
   "海岸在海邊，不是臺地的邊緣。",
   "臺地不一定有火山口。"
  ],
  "hints": [
   "第1層：臺地比旁邊高。",
   "第2層：臺地的邊緣是什麼樣子？",
   "第3層：邊緣是陡坡。"
  ],
  "explanation": "臺地的邊緣常是陡坡，要先爬上陡坡，上面才是平坦的高地。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1021-011",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元 家鄉的地形與氣候",
  "lesson": "2-1 高低起伏的地形",
  "node": 1021,
  "source_ref": "翰林 四上 社會 2-1 高低起伏的地形（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-2",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-landform-hillmount",
  "variant_group": "SO4-landform-hillmount",
  "level": 1,
  "type": "choice",
  "scene": "臺灣中間有很多山連在一起，又高又陡。",
  "stem": "山連著山、地勢最高的地形是哪一種？",
  "options": [
   "山地",
   "丘陵",
   "臺地",
   "平原"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "lower",
   "flat-top",
   "low-flat"
  ],
  "option_why": [
   "",
   "丘陵比山地低，起伏較和緩。",
   "臺地上面是平坦的。",
   "平原地勢低又平坦。"
  ],
  "hints": [
   "第1層：想一想臺灣中間的高山。",
   "第2層：很多山嶺連在一起。",
   "第3層：多山的地方＝山地。"
  ],
  "explanation": "山地是山嶺重疊、多山的地方，是臺灣五大地形中地勢最高的。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1021-012",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元 家鄉的地形與氣候",
  "lesson": "2-1 高低起伏的地形",
  "node": 1021,
  "source_ref": "翰林 四上 社會 2-1 高低起伏的地形（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-2",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-landform-hillmount",
  "variant_group": "SO4-landform-hillmount",
  "level": 2,
  "type": "choice",
  "scene": "阿咕看到一片小山坡，有高有低，但沒有很陡。",
  "stem": "比山地低、起伏比較和緩的地形是什麼？",
  "options": [
   "丘陵",
   "山地",
   "平原",
   "盆地"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "higher",
   "flat",
   "surrounded"
  ],
  "option_why": [
   "",
   "山地比較高，起伏也比較大。",
   "平原平坦，沒有起伏。",
   "盆地是四周高、中間低。"
  ],
  "hints": [
   "第1層：有起伏，但不是高山。",
   "第2層：高度比山地低。",
   "第3層：像一個個小山坡＝丘陵。"
  ],
  "explanation": "丘陵的高度比山地低，有高有低但起伏比較和緩。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1021-013",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元 家鄉的地形與氣候",
  "lesson": "2-1 高低起伏的地形",
  "node": 1021,
  "source_ref": "翰林 四上 社會 2-1 高低起伏的地形（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-2",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-landform-example",
  "variant_group": "SO4-landform-example",
  "level": 2,
  "type": "choice",
  "scene": "阿哲：「臺灣山地裡最高的山是哪一座？」",
  "stem": "臺灣最高的山峰是哪一座？",
  "options": [
   "玉山",
   "陽明山",
   "雪山",
   "合歡山"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "lower",
   "lower",
   "lower"
  ],
  "option_why": [
   "",
   "陽明山比玉山矮很多。",
   "雪山很高，但比玉山矮。",
   "合歡山很高，但比玉山矮。"
  ],
  "hints": [
   "第1層：臺灣最高的山在中部的山地裡。",
   "第2層：陽明山在臺北附近，比較矮，可以先刪掉。",
   "第3層：名字裡有一種寶石，國家公園也用它命名。"
  ],
  "explanation": "玉山主峰是臺灣最高峰，位在玉山國家公園裡。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1021-014",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元 家鄉的地形與氣候",
  "lesson": "2-1 高低起伏的地形",
  "node": 1021,
  "source_ref": "翰林 四上 社會 2-1 高低起伏的地形（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-2",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-landform-example",
  "variant_group": "SO4-landform-example",
  "level": 2,
  "type": "choice",
  "scene": "阿咕想去看臺灣最大的一片平地。",
  "stem": "臺灣面積最大的平原是哪一個？",
  "options": [
   "嘉南平原",
   "臺北盆地",
   "林口臺地",
   "蘭陽平原"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "wrong-type",
   "wrong-type",
   "smaller"
  ],
  "option_why": [
   "",
   "臺北盆地是盆地，不是平原。",
   "林口臺地是臺地，不是平原。",
   "蘭陽平原在宜蘭，比較小。"
  ],
  "hints": [
   "第1層：先刪掉不是平原的選項。",
   "第2層：剩下兩個平原比大小。",
   "第3層：它在臺灣西南部，是重要的稻米產地。"
  ],
  "explanation": "嘉南平原是臺灣面積最大的平原，也是重要的稻米產地。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1021-015",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元 家鄉的地形與氣候",
  "lesson": "2-1 高低起伏的地形",
  "node": 1021,
  "source_ref": "翰林 四上 社會 2-1 高低起伏的地形（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-2",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-landform-compare",
  "variant_group": "SO4-landform-compare",
  "level": 3,
  "type": "order",
  "scene": "阿哲做了三張地形卡。",
  "stem": "依照一般的高度，由低排到高。",
  "options": [
   "山地",
   "平原",
   "丘陵"
  ],
  "answer": [
   1,
   2,
   0
  ],
  "option_tags": null,
  "option_why": null,
  "hints": [
   "第1層：想一想哪一種地形最平、最低。",
   "第2層：丘陵和山地，哪一個比較高？",
   "第3層：平原最低，丘陵在中間，山地最高。"
  ],
  "explanation": "一般來說，平原地勢最低，丘陵比山地低，山地最高：平原→丘陵→山地。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1021-016",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元 家鄉的地形與氣候",
  "lesson": "2-1 高低起伏的地形",
  "node": 1021,
  "source_ref": "翰林 四上 社會 2-1 高低起伏的地形（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1b-Ⅱ-1",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-landform-life",
  "variant_group": "SO4-landform-life",
  "level": 3,
  "type": "choice",
  "scene": "山坡很陡，水和土都容易流走。",
  "stem": "人們想在山坡上種田，常常會怎麼做？",
  "options": [
   "開成一層層的梯田",
   "把整座山剷平",
   "在山頂挖大湖",
   "只在山頂蓋房子"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "unrealistic",
   "unrelated",
   "unrelated"
  ],
  "option_why": [
   "",
   "剷平整座山不實際，也破壞環境。",
   "挖湖和種田的方法沒有關係。",
   "蓋房子不是種田的方法。"
  ],
  "hints": [
   "第1層：坡太陡，水會流走。",
   "第2層：把斜坡變成一階一階的平地。",
   "第3層：像樓梯一樣的田。"
  ],
  "explanation": "人們把山坡開成一層一層、像樓梯的梯田，方便耕種和保存水。這是人們配合地形的生活方式。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1021-017",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元 家鄉的地形與氣候",
  "lesson": "2-1 高低起伏的地形",
  "node": 1021,
  "source_ref": "翰林 四上 社會 2-1 高低起伏的地形（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1b-Ⅱ-1",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-landform-life",
  "variant_group": "SO4-landform-life",
  "level": 3,
  "type": "multi",
  "scene": "阿咕到山地旅行，車子開了好久。",
  "stem": "山地交通比較不方便，原因可能有哪些？（可以選不只一個）",
  "options": [
   "山路彎彎曲曲",
   "坡陡，容易有落石",
   "地勢太平坦",
   "到處都是大馬路"
  ],
  "answer": [
   0,
   1
  ],
  "option_tags": [
   "ok",
   "ok",
   "reverse",
   "reverse"
  ],
  "option_why": [
   "",
   "",
   "山地起伏大，不是太平坦。",
   "山地的大馬路比較少。"
  ],
  "hints": [
   "第1層：山地是什麼樣子？",
   "第2層：又高又陡、山連著山。",
   "第3層：路要繞來繞去，也可能有落石。"
  ],
  "explanation": "山地坡陡、起伏大，山路彎彎曲曲，還可能有落石，所以交通比平原不方便。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 35,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1021-018",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元 家鄉的地形與氣候",
  "lesson": "2-1 高低起伏的地形",
  "node": 1021,
  "source_ref": "翰林 四上 社會 2-1 高低起伏的地形（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-2",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-landform-tableland",
  "variant_group": "SO4-landform-tableland",
  "level": 2,
  "type": "choice",
  "scene": "阿哲：「我家附近地勢比旁邊高，上面很平坦，四周邊緣都是陡坡。」",
  "stem": "阿哲的家最可能在哪一種地形上？",
  "options": [
   "臺地",
   "盆地",
   "平原",
   "丘陵"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "low-center",
   "low-flat",
   "rolling"
  ],
  "option_why": [
   "",
   "盆地中間低，不是上面高平。",
   "平原地勢低，邊緣沒有陡坡。",
   "丘陵有高有低，上面不平坦。"
  ],
  "hints": [
   "第1層：抓出三個線索：比旁邊高、上面平、邊緣陡。",
   "第2層：哪一種地形同時有這三個特色？",
   "第3層：高起的平臺。"
  ],
  "explanation": "比旁邊高、上面平坦、邊緣是陡坡，三個特色合起來是臺地。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1021-019",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元 家鄉的地形與氣候",
  "lesson": "2-1 高低起伏的地形",
  "node": 1021,
  "source_ref": "翰林 四上 社會 2-1 高低起伏的地形（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-2",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-landform-compare",
  "variant_group": "SO4-landform-compare",
  "level": 4,
  "type": "multi",
  "scene": "阿咕寫了四句關於地形的話。",
  "stem": "哪些說法是正確的？（可以選不只一個）",
  "options": [
   "盆地四周比較高",
   "臺地上面比較平坦",
   "丘陵比山地高",
   "平原都在山頂上"
  ],
  "answer": [
   0,
   1
  ],
  "option_tags": [
   "ok",
   "ok",
   "reverse",
   "wrong-place"
  ],
  "option_why": [
   "",
   "",
   "丘陵比山地低。",
   "平原地勢低，不在山頂。"
  ],
  "hints": [
   "第1層：一句一句想。",
   "第2層：盆地像臉盆，臺地像平臺。",
   "第3層：丘陵和山地哪個高？"
  ],
  "explanation": "盆地四周高、中間低；臺地上面平坦。丘陵比山地低，平原地勢低，不在山頂上。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1021-020",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元 家鄉的地形與氣候",
  "lesson": "2-1 高低起伏的地形",
  "node": 1021,
  "source_ref": "翰林 四上 社會 2-1 高低起伏的地形（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1b-Ⅱ-1",
   "社會 Ab-Ⅱ-2"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-landform-life",
  "variant_group": "SO4-landform-life",
  "level": 4,
  "type": "choice",
  "scene": "政府想蓋一座大機場，需要一大片又平又寬的土地。",
  "stem": "下面哪一種地方「最不適合」蓋大機場？",
  "options": [
   "山地",
   "平原",
   "臺地上的平坦處",
   "盆地中間的平地"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "suitable",
   "suitable",
   "suitable"
  ],
  "option_why": [
   "",
   "平原又平又寬，適合蓋機場。",
   "臺地上面平坦，也可能蓋機場。",
   "盆地中間平坦，也可能蓋機場。"
  ],
  "hints": [
   "第1層：題目問的是「最不適合」。",
   "第2層：機場跑道要又平又長。",
   "第3層：哪一種地形最不平坦？"
  ],
  "explanation": "機場需要又平又寬的土地。平原、臺地上面、盆地中間都有平地；山地起伏大，最不適合。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 50,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1021-021",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元 家鄉的地形與氣候",
  "lesson": "2-1 高低起伏的地形",
  "node": 1021,
  "source_ref": "翰林 四上 社會 2-1 高低起伏的地形（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-2",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-landform-types",
  "variant_group": "SO4-landform-types",
  "level": 1,
  "type": "choice",
  "scene": "阿咕看到「臺地」兩個字，想到了一個東西。",
  "stem": "「臺地」的「臺」，讓人想到什麼樣子？",
  "options": [
   "高起的平臺",
   "深深的大碗",
   "尖尖的山頂",
   "彎彎的河流"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "basin-like",
   "mountain-like",
   "unrelated"
  ],
  "option_why": [
   "",
   "深深的大碗比較像盆地。",
   "尖尖的山頂比較像山地。",
   "河流不是地形的形狀。"
  ],
  "hints": [
   "第1層：想想「舞臺」「講臺」。",
   "第2層：臺是高起來、上面平的地方。",
   "第3層：臺地也是高起、上面平。"
  ],
  "explanation": "「臺」是高起、上面平的地方，像舞臺。臺地就是高起、上面平坦的地形。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 10,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 },
 {
  "id": "SO4-1021-022",
  "grade": 4,
  "subject": "社會",
  "publisher": "翰林",
  "term": "四上",
  "unit": "第二單元 家鄉的地形與氣候",
  "lesson": "2-1 高低起伏的地形",
  "node": 1021,
  "source_ref": "翰林 四上 社會 2-1 高低起伏的地形（同主題原創，非課文題）",
  "curriculum_code": [
   "社會 1a-Ⅱ-2",
   "社會 Ab-Ⅱ-1"
  ],
  "explain_status": "verified",
  "beyond_curriculum": false,
  "concept": "SO4-landform-compare",
  "variant_group": "SO4-landform-compare",
  "level": 2,
  "type": "choice",
  "scene": "阿哲常常把盆地和臺地搞混。",
  "stem": "盆地和臺地最大的不同是什麼？",
  "options": [
   "盆地中間低，臺地高又平",
   "盆地比較乾，臺地比較濕",
   "盆地在海邊，臺地在山上",
   "盆地比較高，臺地比較低"
  ],
  "answer": 0,
  "option_tags": [
   "ok",
   "irrelevant",
   "wrong-place",
   "reverse"
  ],
  "option_why": [
   "",
   "乾濕不是分辨這兩種地形的方法。",
   "盆地四周被山圍住，不一定在海邊。",
   "說反了，盆地中間是低的。"
  ],
  "hints": [
   "第1層：盆地像臉盆。",
   "第2層：臺地像平臺。",
   "第3層：一個中間低，一個高起來。"
  ],
  "explanation": "盆地四周高、中間低；臺地是比旁邊高、上面平坦的地形。",
  "read_aloud": "full",
  "uses_math": [],
  "exp": 20,
  "tts_lang": "zh-TW",
  "reviewed": true,
  "reviewer": "BQ2長單C題庫審題",
  "reviewed_at": "2026-11-20"
 }
];
