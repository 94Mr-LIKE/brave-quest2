/*
 * 勇者大冒險II — 第 2 章（新北市）色塊可玩版地圖：14 張（N01、N02、N03、N04、N05、N06、NI1、NI2、NI3、NI4、ND1、ND2、WL1、WL2）
 * 由工具產生（tools/build_ch02_draft.py），請勿手動修改：改來源 json 再重跑 python tools/build_ch02_draft.py
 * 來源：企劃/03_第2期/D_第2到9章細規格/ch02_新北市/圖/ch02_maps_draft.json（SHA1 cae10e263604db77593d946f99db86f529353820）、WL1.json（定案原檔 SHA1 a633ef5950b8dc33768b170fec4e4729ef152e18）、WL2.json（定案原檔 SHA1 c18969521924834a1968a6d17beea0f82eeaa9bd）
 * 除錯專用：不在 index.html 的 script 清單裡；只有本機 ?debug=1 的 JQ.Game.debug.loadCh02Draft() 會載入。白模地圖不寫正式存檔。
 */
window.CH02_DRAFT_START = {"map": "NI1", "x": 11, "y": 18};
window.MAPS_CH02_DRAFT = {
 "N01": {
  "name": "板橋（車站・林本源園邸）",
  "type": "town",
  "kind": "town",
  "level": 3,
  "bgm": "town",
  "battle_bg": "grass",
  "tileset": "field",
  "light": "v1",
  "view": "正面街屋立面",
  "real_ref": "林本源園邸（國定古蹟，1985 年評定；新北市板橋區西門街 9 號）https://www.linfamily.ntpc.gov.tw/ ；板橋車站（臺鐵、高鐵、捷運板南線共構）；板橋 435 藝文特區（新北市文化局）（查詢 2026-11-20；見 地標查證表）",
  "blockout": true,
  "draft": true,
  "grid": [
   "TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT",
   "TTTTTTTTTTTTTTT**********TTTTTTTTTTTTTTT**********TTTTTTTTTTTTTT",
   "TTRRRRRRRRRRRRRRRRR*RRRRRRRRRRRRRRRRRRRRRRRR*RRRRRRRRRRRRRRRRRTT",
   "TTRRRRRRRRRRRRRRRRR*RRRRRRRRRRRRRRRRRRRRRRRR*RRRRRRRRRRRRRRRRRTT",
   "TTHHHHHHHHHHHHHHHHH*RRRRRRRRRRRRRRRRRRRRRRRR*HHHHHHHHHHHHHHHHHTT",
   "TTHHHHHHHHHHHHHHHHH*HHHHHHHHHHHHHHHHHHHHHHHH*HHHHHHHHHHHHHHHHHTT",
   "TTHHHHHHHHHHHHHHHHH*HHHHHHHHHHHHHHHHHHHHHHHH*HHHHHHHHHHHHHHHHHTT",
   "TTHHHHHHHHHHHHHHHHH*HHHHHHHHHHHHHHHHHHHHHHHH*HHHHHHHHHHHHHHHHHTT",
   "TTRRRRRRRRRRRRRR....HHHHHHHHHHDHHDHHHHHHHHHH....RRRRRRRRRRRRRRTT",
   "TTRRRRRRRRRRRRRR================================RRRRRRRRRRRRRRTT",
   "TTRRRRRRRRRRRRRR==K=====K==============K=====K==RRRRRRRRRRRRRRTT",
   "TTRRRRRRRRRRRRRR================================RRRRRRRRRRRRRRTT",
   "TTRRRRRRRRRRRRRR================================RRRRRRRRRRRRRRTT",
   "TT============================================================TT",
   "TT============================================================TT",
   "TTT......................RRRRR==.RRRRRRRRRRRRRRRRRRRRRRRRRRRRRTT",
   "TTTFFFFFFFFFFFFFFFFFFFFFFRRRRR==.RRRRRRRRRRRRRRRRRRRRRRRRRRRRRTT",
   "TT.U,,,,,,,,,,RRRRRRRR,,FRRRRR==.HHHHHHHHHHHHHHHHHHHHHHHHHHHHHTT",
   "TTTF,,,,,,,,,,RRRRRRRR,,FRRRRR==.HHHHHHHHHHHHHHHHHHHHHHHHHHHHHTT",
   "TTTF,,~~~~~,,,HHHHHHHH,,========.HHHcHHHHHHHcHHHHHHcHHHHHHcHHHTT",
   "TTTF,,~~~~~,,,HHHDDHHH,,======================================TT",
   "TTTF,,,,,,,,,,,,,,,,,,,,FRRRRR================================TT",
   "TTTF,,,,K,,,,,,,,,,,,,,,FRRRRR==RRRRRRRRRRRRRRRRRRRRRRRRRRRRRRTT",
   "TTTF,,,,,,,,,,,,,,,,,,,,FRRRRR==RRRRRRRRRRRRRRRRRRRRRRRRRRRRRRTT",
   "TTTFFFFFFFFFFFFFFFFFFFFFFRRRRR==RRRRRRRRRRRRRRRRRRRRRRRRRRRRRRTT",
   "TTT......................RRRRR==RRRRRRRRRRRRRRRRRRRRRRRRRRRRRRTT",
   "TT============================================================TT",
   "TT============================================================TT",
   "TTRRRRRRRRRRRRRRRRRRRRRRRRRRR.==..RRRRRRRRRRRRRRRR..RRRRRRRRR..T",
   "TTRRRRRRRRRRRRRRRRRRRRRRRRRRR.==..RRRRRRRRRRRRRRRR..RRRRRRRRR..T",
   "TTHHHHHHHHHHHHHHHHHHHHHHHHHHH.==..RRRRRRRRRRRRRRRR..HHHHHHHHH..T",
   "TTHHHHHHHHHHHHHHHHHHHHHHHHHHH.==..HHHHHHHHHHHHHHHH..HHHHHHHHH..T",
   "TTHHHHHHHHHHHHHHHHHHHHHHHHHHH.==..HHHHHHHHHHHHHHHH..HHHHHHHHH..T",
   "TTHHHDHHHHHDHHH.HHHDHHHHHDHHH.==..HHHHHHHcDHHHHHHH..HHHHDHHHH..T",
   "TT,,,,,,,,,,,,,,,,,,,,,,,,,,,.==.,,,,,,,,,,,,,,,,,,,,,,,,,,,,.TT",
   "TT,,T,,,,T,,,,T,,,,T,,,,T,,,,.==.,,,,,,,,,,,,,,,,,,,,,,,,,T,,.TT",
   "TT,,,,,,,,,,,,,,,,,,,,,,,,,,,.==.,,,T,,KK,,,T,,,,,,,,,,,,,,,,.TT",
   "TT,,,,KKK,,,KK,,KK,,KKKK,,,,,KKKK,,,,,KKKK,,KKKKKK,,,KKK,,,,,.TT",
   "TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT",
   "TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT"
  ],
  "start": {
   "x": 31,
   "y": 11
  },
  "places": [
   {
    "name": "板橋車站",
    "x": 20,
    "y": 2,
    "w": 24,
    "h": 7
   },
   {
    "name": "林本源園邸",
    "x": 3,
    "y": 16,
    "w": 22,
    "h": 9
   },
   {
    "name": "商店街",
    "x": 33,
    "y": 15,
    "w": 29,
    "h": 5
   },
   {
    "name": "435 藝文特區",
    "x": 33,
    "y": 28,
    "w": 28,
    "h": 10
   },
   {
    "name": "府中街屋",
    "x": 2,
    "y": 28,
    "w": 27,
    "h": 6
   },
   {
    "name": "蒸汽機車展示館",
    "x": 52,
    "y": 28,
    "w": 9,
    "h": 6
   }
  ],
  "exits": [
   {
    "x": 30,
    "y": 9,
    "label": "板橋車站（站務員選站：菁桐、鶯歌、淡水、九份；接下烏來委託後加烏來）",
    "to": "NI1",
    "tx": 11,
    "ty": 18,
    "mrt": true,
    "station": "板橋站",
    "mrt_stations": [
     {
      "map": "NI1",
      "name": "菁桐",
      "tx": 11,
      "ty": 18,
      "also": [
       "N04"
      ]
     },
     {
      "map": "N03",
      "name": "鶯歌",
      "tx": 8,
      "ty": 9
     },
     {
      "map": "N02",
      "name": "淡水",
      "tx": 60,
      "ty": 11
     },
     {
      "map": "N05",
      "name": "九份",
      "tx": 3,
      "ty": 13
     },
     {
      "map": "WL1",
      "name": "烏來",
      "tx": 24,
      "ty": 34,
      "draft_requires": "Q4_C02_S9 接下",
      "requires": {
       "any": [
        {
         "quest": "Q4_C02_S9",
         "status": "active"
        },
        {
         "quest": "Q4_C02_S9"
        }
       ]
      }
     }
    ]
   },
   {
    "x": 33,
    "y": 9,
    "label": "板橋車站（同上）",
    "to": "NI1",
    "tx": 11,
    "ty": 18,
    "mrt": true,
    "station": "板橋站",
    "mrt_stations": [
     {
      "map": "NI1",
      "name": "菁桐",
      "tx": 11,
      "ty": 18,
      "also": [
       "N04"
      ]
     },
     {
      "map": "N03",
      "name": "鶯歌",
      "tx": 8,
      "ty": 9
     },
     {
      "map": "N02",
      "name": "淡水",
      "tx": 60,
      "ty": 11
     },
     {
      "map": "N05",
      "name": "九份",
      "tx": 3,
      "ty": 13
     },
     {
      "map": "WL1",
      "name": "烏來",
      "tx": 24,
      "ty": 34,
      "draft_requires": "Q4_C02_S9 接下",
      "requires": {
       "any": [
        {
         "quest": "Q4_C02_S9",
         "status": "active"
        },
        {
         "quest": "Q4_C02_S9"
        }
       ]
      }
     }
    ]
   }
  ],
  "npcs": [
   {
    "id": "c02_bq_station",
    "x": 27,
    "y": 10,
    "sprite": "npc_c02_bq_station",
    "name": "板橋車站站務員（選站）",
    "dialog": "D_C02_DRAFT_NPC_c02_bq_station",
    "quest": null,
    "quests": [],
    "station": "板橋站",
    "mrt_stations": [
     {
      "map": "NI1",
      "name": "菁桐",
      "tx": 11,
      "ty": 18,
      "also": [
       "N04"
      ]
     },
     {
      "map": "N03",
      "name": "鶯歌",
      "tx": 8,
      "ty": 9
     },
     {
      "map": "N02",
      "name": "淡水",
      "tx": 60,
      "ty": 11
     },
     {
      "map": "N05",
      "name": "九份",
      "tx": 3,
      "ty": 13
     },
     {
      "map": "WL1",
      "name": "烏來",
      "tx": 24,
      "ty": 34,
      "draft_requires": "Q4_C02_S9 接下",
      "requires": {
       "any": [
        {
         "quest": "Q4_C02_S9",
         "status": "active"
        },
        {
         "quest": "Q4_C02_S9"
        }
       ]
      }
     }
    ]
   },
   {
    "id": "c02_bq_teacher",
    "x": 21,
    "y": 12,
    "sprite": "npc_c02_bq_teacher",
    "name": "王老師（S1）",
    "dialog": "D_C02_DRAFT_NPC_c02_bq_teacher",
    "quest": null,
    "quests": []
   },
   {
    "id": "c02_bq_shop",
    "x": 36,
    "y": 19,
    "sprite": "npc_c02_bq_shop",
    "name": "道具店老闆",
    "dialog": "D_C02_DRAFT_NPC_c02_bq_shop",
    "quest": null,
    "quests": []
   },
   {
    "id": "c02_bq_smith",
    "x": 44,
    "y": 19,
    "sprite": "npc_c02_bq_smith",
    "name": "武器防具店老闆",
    "dialog": "D_C02_DRAFT_NPC_c02_bq_smith",
    "quest": null,
    "quests": []
   },
   {
    "id": "c02_bq_snack",
    "x": 51,
    "y": 19,
    "sprite": "npc_c02_bq_snack",
    "name": "名產攤阿姨",
    "dialog": "D_C02_DRAFT_NPC_c02_bq_snack",
    "quest": null,
    "quests": []
   },
   {
    "id": "c02_guild",
    "x": 58,
    "y": 19,
    "sprite": "npc_c02_guild",
    "name": "公會導師（冒險者公會攤位＝轉職所，不設在廟內）",
    "dialog": "D_C02_DRAFT_NPC_c02_guild",
    "quest": null,
    "quests": []
   },
   {
    "id": "c02_loco_guide",
    "x": 54,
    "y": 34,
    "sprite": "npc_c02_loco_guide",
    "name": "列車長伯伯（蒸汽機車展示館；M1 ②、M5 ③）",
    "dialog": "D_C02_DRAFT_NPC_c02_loco_guide",
    "quest": null,
    "quests": []
   },
   {
    "id": "c02_atayal",
    "x": 41,
    "y": 33,
    "sprite": "npc_c02_atayal",
    "name": "雅婷姊姊（選用，待決）",
    "dialog": "D_C02_DRAFT_NPC_c02_atayal",
    "quest": null,
    "quests": []
   },
   {
    "id": "c02_bq_inn",
    "x": 17,
    "y": 11,
    "sprite": "npc_c02_bq_inn",
    "name": "站前旅館櫃台（旅店；第 2 輪新增，名字待劇情）",
    "dialog": "D_C02_DRAFT_NPC_c02_bq_inn",
    "quest": null,
    "quests": []
   },
   {
    "id": "c02_bq_mob1",
    "x": 10,
    "y": 25,
    "sprite": "npc_c02_bq_mob1",
    "name": "騎腳踏車的大哥",
    "dialog": "D_C02_DRAFT_NPC_c02_bq_mob1",
    "quest": null,
    "quests": []
   },
   {
    "id": "c02_bq_mob2",
    "x": 20,
    "y": 34,
    "sprite": "npc_c02_bq_mob2",
    "name": "買菜的阿嬤",
    "dialog": "D_C02_DRAFT_NPC_c02_bq_mob2",
    "quest": null,
    "quests": []
   }
  ],
  "chests": [
   {
    "id": "C_N01_1",
    "x": 3,
    "y": 34,
    "kind": "normal",
    "subject": "國語",
    "level": 2,
    "reward": {
     "gold": 5,
     "item": null
    },
    "node": "國語-1021"
   },
   {
    "id": "C_N01_2",
    "x": 61,
    "y": 37,
    "kind": "normal",
    "subject": "英語",
    "level": 2,
    "reward": {
     "gold": 0,
     "item": "c02_detox"
    }
   },
   {
    "id": "C_N01_H",
    "x": 2,
    "y": 17,
    "kind": "hidden",
    "subject": "社會",
    "level": 2,
    "reward": {
     "gold": 0,
     "item": "herb"
    },
    "node": "社會-1021"
   }
  ],
  "notes": [
   {
    "x": 35,
    "y": 9,
    "label": "板橋車站",
    "kind": "landmark",
    "dialog": "D_C02_DRAFT_NOTE_N01_35_9"
   },
   {
    "x": 24,
    "y": 18,
    "label": "林本源園邸",
    "kind": "landmark",
    "dialog": "D_C02_DRAFT_NOTE_N01_24_18",
    "draft_label": "林本源園邸（只看外觀）"
   },
   {
    "x": 46,
    "y": 33,
    "label": "板橋 435 藝文特區",
    "kind": "landmark",
    "dialog": "D_C02_DRAFT_NOTE_N01_46_33"
   },
   {
    "x": 57,
    "y": 33,
    "label": "蒸汽機車展示館",
    "kind": "landmark",
    "dialog": "D_C02_DRAFT_NOTE_N01_57_33",
    "draft_label": "蒸汽機車展示館（新北市藝文中心；D51 原本的位置，空軌道）"
   },
   {
    "x": 15,
    "y": 33,
    "label": "府中商圈的老街屋",
    "kind": "investigate",
    "dialog": "D_C02_DRAFT_NOTE_N01_15_33"
   }
  ],
  "props": [
   {
    "x": 56,
    "y": 33,
    "off": [
     6,
     -16
    ],
    "art": "obj_n01_loco_hall",
    "when": {
     "quest": "Q4_C02_M5"
    }
   }
  ],
  "hidden": [
   {
    "id": "HD_C02_N01_1",
    "name": "園邸西北角假山後",
    "at": {
     "x": 3,
     "y": 17
    },
    "cells": [
     [
      3,
      17
     ]
    ],
    "area": [
     2,
     17,
     1,
     1
    ],
    "trigger": "在園邸裡調查西牆邊的假山石 (4,18)；牆上 U 格 (3,17) 可鑽到牆外樹叢",
    "chests": [
     "C_N01_H"
    ]
   }
  ],
  "safe": [
   {
    "x": 31,
    "y": 11
   }
  ],
  "spawns": []
 },
 "N02": {
  "name": "淡水・八里（紅毛城・十三行）",
  "type": "town",
  "kind": "town",
  "level": 3,
  "bgm": "town",
  "battle_bg": "grass",
  "tileset": "field",
  "light": "v1",
  "view": "正面街屋立面",
  "real_ref": "紅毛城（1628 年西班牙人建聖多明哥城，1644 年荷蘭人重建；新北市立淡水古蹟博物館管理）https://newtaipei.travel/zh-tw/attractions/detail/109672 ；新北市立十三行博物館（八里區博物館路 200 號）https://www.sshm.ntpc.gov.tw/ ；淡水—八里渡輪（來源待覆核）（查詢 2026-11-20）",
  "blockout": true,
  "draft": true,
  "grid": [
   "TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT",
   "TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT",
   "TT**TTTTTTTTTTTTTTT.....RRRRRRRRRRRRRRRRRRRRRRRRRRRRRTTTTTTTTTTTTTTTTTTT",
   "TTTFFFFFFFFFFFFFFFF.....RRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRTTTT",
   "TTTFKK.RRRRRRRR.KKF.KKK.RRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRTTTT",
   "TTTF...RRRRRRRR...F.....RRRRRRRRRRRRRRRRRRRRRRRRRRRRRHHHHHHHHHHHHHHHTTTT",
   "TTTF...RRRRRRRR...F.....RRRRRRRRRRRRRRRRRRRRRRRRRRRRRHHHHHHHHHHHHHHHTTTT",
   "TTTFTTTHHHHHHHH...======RRRRRRRRRRRRRRRRRRRRRRRRRRRRRHHHHHHHHHHHHHHHTTTT",
   "TTTFTTTHHHHHHHH...======RRRRRRRRRRRRRRRRRRRRRRRRRRRTTTHHHHHHDHHHHHHHTTTT",
   "TTTFTTTHHHDDHHH...F..==.RRRRRRRRRRRRRRRRRRRRRRRRRRRTTT================TT",
   "TTTF.............TFTT==.HHHHHHHHHHHHHHHHHHHHHHHHHHHTTT========KKKK====TT",
   "TT.F.............TFTT==.HHHHHHHHHHHHHHHHHHHHHHHHHHHTT.========KKKK====TT",
   "TT.UFFFFFFFFFFFFFFF..==.HHHHHHHHHHHHHHHHHHHHHHHHHHHTT.================TT",
   "TTT....TTTTTTTT......==.HHHHHHHHHHHHHHHHHHHHHHHHHHH...KKKK===TT===TT==TT",
   "TTT.....T.....T......==.HHHDHHHHHDHHHHHHcHHHHHHDHHH...KKKKK===T====T==TT",
   "TT====================================================================TT",
   "TT====================================================================TT",
   "TTRRRRRRRR==RRRRRRR====RRRRRRRR==RRRRRRR..RRRRRRRR==RRRRRRR..RRRRRRRRRTT",
   "TTRRRRRRRR==RRRRRRR====RRRRRRRR==RRRRRRR..RRRRRRRR==RRRRRRR..RRRRRRRRRTT",
   "TTHHHHHHHH==HHHHHHH====HHHHHHHH==HHHHHHH..HHHHHHHH==HHHHHHH..HHHHHHHHHTT",
   "TTHHHHHHHH==HHHHHHH====HHHHHHHH==HHHHHHH..HHHHHHHH==HHHHHHH..HHHHHHHHHTT",
   "TTHHHDHHHH==HHHDHHH====HHHDHHHH==HHHDHHH..HHHDHHHH==HHHDHHH..HHHHDHHHHTT",
   "TT====================================================================TT",
   "TT====================================================================TT",
   "TT,,,,,,,,,,,,,,,,BBBB,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,K,,,,,TT",
   "TT,,,,,,,,,,,,,,,,BBBB,,,,,,,,,,,,,,,,,,,,,,,,KK,,KKK,,,,,KK,,KKK,,,,,TT",
   "TT~~~~~~~~~~~~~~~~BBBB~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~TT",
   "TT~~~~~~~~~~~~~~~~BBBB~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~TT",
   "TT~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~TT",
   "TT~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~TT",
   "TT~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~TT",
   "TT~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~TT",
   "TT~~~~~~~~~~~~~~~~BBBB~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~TT",
   "TT~~~~~~~~~~~~~~~~BBBB~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~TT",
   "TT====================================================================TT",
   "TT====================================================================TT",
   "TTTTTTTT===KKKKKKK===KKK...KKKK...TTT.==RRRRRRRRRRRRRRRR..TT.=========TT",
   "TTT========KKKKKKK==KKKK..KKKKK...TTT.==RRRRRRRRRRRRRRRR...T.=K=K=K=K=TT",
   "TTT=K=K=K=KKKKKKKK==KKKK...KKKK....T..==RRRRRRRRRRRRRRRRK....=K=K=K=K=TT",
   "TTT=K=K=K===============..............==HHHHHHHHHHHHHHHH.....=========TT",
   "TTT========KK==KK=======TTT...........==HHHHHHHHHHHHHHHH..KK.=========TT",
   "TTT=======..............TTT...KK.KKKKK==HHHHHHH==HHHHHHH.....=K=K=K===TT",
   "TTT=K=K=K=.......TTT.....T..TTT..KKKKK==================...TTTK=K=K===TT",
   "TTT=K=K=K=.TTT....TKK.......TTT....TTT==================...TTTTTTTT...TT",
   "TTT=======.TTTKKK....TTTKKK..T......T......................TT..........T",
   "TTT=======............TTTTTTTTTT.TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT.T",
   "TT.......................................TTTTTTTTTTTTTTTTTTTTTTTTTTT*TTT",
   "TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT"
  ],
  "start": {
   "x": 60,
   "y": 11
  },
  "places": [
   {
    "name": "紅毛城",
    "x": 3,
    "y": 3,
    "w": 16,
    "h": 10
   },
   {
    "name": "老街",
    "x": 2,
    "y": 15,
    "w": 68,
    "h": 2
   },
   {
    "name": "捷運淡水站",
    "x": 54,
    "y": 3,
    "w": 14,
    "h": 12
   },
   {
    "name": "淡水河",
    "x": 2,
    "y": 26,
    "w": 68,
    "h": 8
   },
   {
    "name": "十三行博物館",
    "x": 40,
    "y": 37,
    "w": 16,
    "h": 6
   }
  ],
  "exits": [
   {
    "x": 59,
    "y": 9,
    "label": "捷運淡水站（站務員選站）",
    "to": "N01",
    "tx": 31,
    "ty": 11,
    "mrt": true,
    "station": "淡水站",
    "mrt_stations": [
     {
      "map": "N01",
      "name": "板橋",
      "tx": 31,
      "ty": 11,
      "draft_requires": "Q4_C02_M1 接下",
      "requires": {
       "any": [
        {
         "quest": "Q4_C02_M1",
         "status": "active"
        },
        {
         "quest": "Q4_C02_M1"
        }
       ]
      }
     },
     {
      "map": "NI1",
      "name": "菁桐",
      "tx": 11,
      "ty": 18,
      "also": [
       "N04"
      ]
     },
     {
      "map": "N03",
      "name": "鶯歌",
      "tx": 8,
      "ty": 9
     },
     {
      "map": "N05",
      "name": "九份",
      "tx": 3,
      "ty": 13
     },
     {
      "map": "WL1",
      "name": "烏來",
      "tx": 24,
      "ty": 34,
      "draft_requires": "Q4_C02_S9 接下",
      "requires": {
       "any": [
        {
         "quest": "Q4_C02_S9",
         "status": "active"
        },
        {
         "quest": "Q4_C02_S9"
        }
       ]
      }
     }
    ]
   },
   {
    "x": 61,
    "y": 9,
    "label": "捷運淡水站（同上）",
    "to": "N01",
    "tx": 31,
    "ty": 11,
    "mrt": true,
    "station": "淡水站",
    "mrt_stations": [
     {
      "map": "N01",
      "name": "板橋",
      "tx": 31,
      "ty": 11,
      "draft_requires": "Q4_C02_M1 接下",
      "requires": {
       "any": [
        {
         "quest": "Q4_C02_M1",
         "status": "active"
        },
        {
         "quest": "Q4_C02_M1"
        }
       ]
      }
     },
     {
      "map": "NI1",
      "name": "菁桐",
      "tx": 11,
      "ty": 18,
      "also": [
       "N04"
      ]
     },
     {
      "map": "N03",
      "name": "鶯歌",
      "tx": 8,
      "ty": 9
     },
     {
      "map": "N05",
      "name": "九份",
      "tx": 3,
      "ty": 13
     },
     {
      "map": "WL1",
      "name": "烏來",
      "tx": 24,
      "ty": 34,
      "draft_requires": "Q4_C02_S9 接下",
      "requires": {
       "any": [
        {
         "quest": "Q4_C02_S9",
         "status": "active"
        },
        {
         "quest": "Q4_C02_S9"
        }
       ]
      }
     }
    ]
   },
   {
    "x": 20,
    "y": 27,
    "label": "渡輪（淡水→八里，和船伕說話）",
    "to": "N02",
    "tx": 20,
    "ty": 34,
    "teleport": true
   },
   {
    "x": 20,
    "y": 32,
    "label": "渡輪（八里→淡水）",
    "to": "N02",
    "tx": 20,
    "ty": 25,
    "teleport": true
   },
   {
    "x": 47,
    "y": 41,
    "label": "十三行博物館",
    "to": "NI4",
    "tx": 15,
    "ty": 18,
    "teleport": true
   },
   {
    "x": 48,
    "y": 41,
    "label": "十三行博物館",
    "to": "NI4",
    "tx": 16,
    "ty": 18,
    "teleport": true
   },
   {
    "x": 68,
    "y": 11,
    "label": "716 公車站（往野柳）",
    "to": "N06",
    "tx": 4,
    "ty": 36,
    "teleport": true,
    "draft_requires": "Q4_C02_M1 接下",
    "requires": {
     "any": [
      {
       "quest": "Q4_C02_M1",
       "status": "active"
      },
      {
       "quest": "Q4_C02_M1"
      }
     ]
    },
    "locked_dialog": "D_C02_LOCK_N02_716",
    "locked_art": {
     "sprite": "obj_stop_barrier_n02",
     "px": 3264,
     "py": 504
    }
   }
  ],
  "npcs": [
   {
    "id": "c02_ts_station",
    "x": 56,
    "y": 11,
    "sprite": "npc_c02_ts_station",
    "name": "捷運淡水站站務員",
    "dialog": "D_C02_DRAFT_NPC_c02_ts_station",
    "quest": null,
    "quests": [],
    "station": "淡水站",
    "mrt_stations": [
     {
      "map": "NI1",
      "name": "菁桐",
      "tx": 11,
      "ty": 18,
      "also": [
       "N04"
      ]
     },
     {
      "map": "N01",
      "name": "板橋",
      "tx": 31,
      "ty": 11,
      "draft_requires": "Q4_C02_M1 接下",
      "requires": {
       "any": [
        {
         "quest": "Q4_C02_M1",
         "status": "active"
        },
        {
         "quest": "Q4_C02_M1"
        }
       ]
      }
     },
     {
      "map": "N03",
      "name": "鶯歌",
      "tx": 8,
      "ty": 9
     },
     {
      "map": "N05",
      "name": "九份",
      "tx": 3,
      "ty": 13
     },
     {
      "map": "WL1",
      "name": "烏來",
      "tx": 24,
      "ty": 34,
      "draft_requires": "Q4_C02_S9 接下",
      "requires": {
       "any": [
        {
         "quest": "Q4_C02_S9",
         "status": "active"
        },
        {
         "quest": "Q4_C02_S9"
        }
       ]
      }
     }
    ]
   },
   {
    "id": "c02_fort_guide",
    "x": 19,
    "y": 6,
    "sprite": "npc_c02_fort_guide",
    "name": "導覽志工哥哥（證人 2）",
    "dialog": "D_C02_DRAFT_NPC_c02_fort_guide",
    "quest": null,
    "quests": []
   },
   {
    "id": "c02_ts_tourist",
    "x": 40,
    "y": 14,
    "sprite": "npc_c02_ts_tourist",
    "name": "外國旅客（S6）",
    "dialog": "D_C02_DRAFT_NPC_c02_ts_tourist",
    "quest": null,
    "quests": []
   },
   {
    "id": "c02_ferryman",
    "x": 17,
    "y": 24,
    "sprite": "npc_c02_ferryman",
    "name": "渡船船夫（淡水岸）",
    "dialog": "D_C02_DRAFT_NPC_c02_ferryman",
    "quest": null,
    "quests": []
   },
   {
    "id": "c02_ferryman_b",
    "x": 18,
    "y": 33,
    "sprite": "npc_c02_ferryman_b",
    "name": "渡船船夫（八里岸；同一位船夫的另一個站位，沿用同一張圖）",
    "dialog": "D_C02_DRAFT_NPC_c02_ferryman_b",
    "quest": null,
    "quests": []
   },
   {
    "id": "c02_ts_bus",
    "x": 66,
    "y": 10,
    "sprite": "npc_c02_ts_bus",
    "name": "716 公車站牌旁的司機",
    "dialog": "D_C02_DRAFT_NPC_c02_ts_bus",
    "quest": null,
    "quests": []
   },
   {
    "id": "c02_ts_mob",
    "x": 28,
    "y": 15,
    "sprite": "npc_c02_ts_mob",
    "name": "大學生（劇情第 2 版）",
    "dialog": "D_C02_DRAFT_NPC_c02_ts_mob",
    "quest": null,
    "quests": []
   },
   {
    "id": "c02_mob_n02b",
    "x": 44,
    "y": 24,
    "sprite": "npc_c02_mob_n02b",
    "name": "路人：河邊看夕陽的爺爺（待劇情）",
    "dialog": "D_C02_DRAFT_NPC_c02_mob_n02b",
    "quest": null,
    "quests": []
   },
   {
    "id": "c02_mob_n02c",
    "x": 55,
    "y": 43,
    "sprite": "npc_c02_mob_n02c",
    "name": "路人：騎腳踏車的阿姨（待劇情）",
    "dialog": "D_C02_DRAFT_NPC_c02_mob_n02c",
    "quest": null,
    "quests": []
   },
   {
    "id": "c02_mob_n02d",
    "x": 57,
    "y": 41,
    "sprite": "npc_c02_mob_n02d",
    "name": "路人：校外教學的老師（待劇情）",
    "dialog": "D_C02_DRAFT_NPC_c02_mob_n02d",
    "quest": null,
    "quests": []
   }
  ],
  "chests": [
   {
    "id": "C_N02_1",
    "x": 69,
    "y": 23,
    "kind": "normal",
    "subject": "數學",
    "level": 2,
    "reward": {
     "gold": 5,
     "item": null
    },
    "node": "數學-1020"
   },
   {
    "id": "C_N02_2",
    "x": 2,
    "y": 24,
    "kind": "normal",
    "subject": "自然",
    "level": 2,
    "reward": {
     "gold": 0,
     "item": "c02_smoke"
    }
   },
   {
    "id": "C_N02_3",
    "x": 68,
    "y": 44,
    "kind": "normal",
    "subject": "社會",
    "level": 3,
    "reward": {
     "gold": 0,
     "item": "c02_ticket"
    }
   },
   {
    "id": "C_N02_H",
    "x": 2,
    "y": 11,
    "kind": "hidden",
    "subject": "英語",
    "level": 2,
    "reward": {
     "gold": 12,
     "item": null
    }
   }
  ],
  "notes": [
   {
    "x": 5,
    "y": 12,
    "label": "淡水紅毛城",
    "kind": "landmark",
    "dialog": "D_C02_DRAFT_NOTE_N02_5_12"
   },
   {
    "x": 23,
    "y": 24,
    "label": "淡水渡船頭",
    "kind": "landmark",
    "dialog": "D_C02_DRAFT_NOTE_N02_23_24"
   },
   {
    "x": 36,
    "y": 24,
    "label": "淡水河與觀音山",
    "kind": "landmark",
    "dialog": "D_C02_DRAFT_NOTE_N02_36_24",
    "draft_label": "淡水河與觀音山（遠景）"
   },
   {
    "x": 39,
    "y": 41,
    "label": "新北市立十三行博物館",
    "kind": "landmark",
    "dialog": "D_C02_DRAFT_NOTE_N02_39_41"
   }
  ],
  "hidden": [
   {
    "id": "HD_C02_N02_1",
    "name": "紅毛城西側樹叢後",
    "at": {
     "x": 3,
     "y": 12
    },
    "cells": [
     [
      3,
      12
     ]
    ],
    "area": [
     2,
     11,
     1,
     2
    ],
    "trigger": "調查紅毛城矮牆西南角 (3,13) 外的樹叢；U 格 (3,12)",
    "chests": [
     "C_N02_H"
    ]
   }
  ],
  "safe": [
   {
    "x": 60,
    "y": 11
   }
  ],
  "spawns": [],
  "warps": [
   {
    "at": [
     20,
     27
    ],
    "to": [
     20,
     34
    ],
    "kind": "ferry",
    "label": "渡輪（淡水→八里，和船伕說話）",
    "name": "往八里的渡輪"
   },
   {
    "at": [
     20,
     32
    ],
    "to": [
     20,
     25
    ],
    "kind": "ferry",
    "label": "渡輪（八里→淡水）",
    "name": "往淡水的渡輪"
   }
  ]
 },
 "N03": {
  "name": "鶯歌（陶瓷老街）",
  "type": "town",
  "kind": "town",
  "level": 3,
  "bgm": "town",
  "battle_bg": "grass",
  "tileset": "field",
  "light": "v1",
  "view": "正面街屋立面",
  "real_ref": "新北市立鶯歌陶瓷博物館（2000 年 11 月 26 日開館；鶯歌區文化路 200 號）https://www.ceramics.ntpc.gov.tw/ ；尖山埔路陶瓷老街；鶯歌石（來源待覆核）（查詢 2026-11-20）",
  "blockout": true,
  "draft": true,
  "grid": [
   "TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT",
   "TTTT...........TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT",
   "TT...............=KKKKKKKKKKKK=====KKTTT##########******######TT",
   "T..RRRRRRRRRRRR..=KKKKKKKKKKKK=====KKTTT##########******######TT",
   "T..RRRRRRRRRRRR..=KKKKKKKKK========KKTTT######################TT",
   "T..HHHHHHHHHHHH..=======================######################TT",
   "T..HHHHHHHHHHHH..=======================RRRRRRRRRRRRRRRRRRRRRRTT",
   "T..HHHHHDHHHHHH...RRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRTT",
   "TT.==============.RRRRRRRRK.KKRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRTT",
   "TT.==============.RRRRRRRRK..KRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRTT",
   "TT.==============.RRRRRRRRK..KRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRTT",
   "TT===============.RRRRRRRRRRURRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRTT",
   "TTKKKK=======TT==.RRRRRRRRRRURRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRTT",
   "TT===========TT==.RRRRRRRRRRURRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRTT",
   "TT========KKK====.RRRRRRRRRRURRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRTT",
   "TTKKKKKK==KKK====.HHHHHHHHHHUHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHTT",
   "TTKKKKKK==KKK====.HHHHHHHHHHUHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHTT",
   "TTKKKKKK=========.HHHHHHHHHHUHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHTT",
   "TTKKKKKKTT===TT==.HHHHHHHHHHUHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHTT",
   "TTKKKKKKTT===TT==.HHHDHHHHHHUHHHHHHDHHHHHHHDHHHHHHDHHHHHHHDHHHTT",
   "TT============================================================TT",
   "TT============================================================TT",
   "TT============================================================TT",
   "TTRRRRRRRRRRRRRRRRR==RRRRRRRRR==RRRRRRRR..RRRRRRRR==RRRRRRRRRRTT",
   "TTRRRRRRRRRRRRRRRRR==RRRRRRRRR==RRRRRRRR..RRRRRRRR==RRRRRRRRRRTT",
   "TTHHHHHHHHHHHHHHHHH==HHHHHHHHH==HHHHHHHH..HHHHHHHH==HHHHHHHHHHTT",
   "TTHHHHHHHHHHHHHHHHH==HHHHHHHHH==HHHHHHHH..HHHHHHHH==HHHHHHHHHHTT",
   "TTHHHDHHHHHHHH==HHH==HHHDHHHHH==HHHDHHHH..HHHDHHHH==HHHHDHHHHHTT",
   "TT============================================================TT",
   "TT============================================================TT",
   "TT======================K===..RRRRRRRRRRRRRRRRRRRR.=KKKKKKKKKKTT",
   "TT,,,,,===,,,,,,KKK===KKKKTT..RRRRRRRRRRRRRRRRRRRR.=KKKKKKKKKKTT",
   "TT,,,KK==KKKKK,,KKK===KKKKTT..HHHHHHHHHHHHHHHHHHHH.==========KTT",
   "TT,,,KK==KKKKK,,KKK===KKKKTT..HHHHHHHHHHHHHHHHHHHH.==========KTT",
   "TT==========================..HHHHHHHHHHHHHHHHHHHH.=====KKKKKKTT",
   "TT==========================..HHHHHHHHHDDHHHHHHHHH.=KKKKKKKKKKTT",
   "TT,,,KK===TT,,TKKKK===KKKKK,..====================.=KKKKKKKKKKTT",
   "TT,,,KK===TT,,TTKKKKKKKKKKK,K.====================KKKKKKKKKKKKTT",
   "TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT",
   "TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT"
  ],
  "start": {
   "x": 8,
   "y": 9
  },
  "places": [
   {
    "name": "鶯歌車站",
    "x": 3,
    "y": 3,
    "w": 14,
    "h": 8
   },
   {
    "name": "陶瓷老街",
    "x": 2,
    "y": 20,
    "w": 60,
    "h": 3
   },
   {
    "name": "窯場",
    "x": 11,
    "y": 23,
    "w": 8,
    "h": 5
   },
   {
    "name": "陶瓷博物館",
    "x": 30,
    "y": 30,
    "w": 20,
    "h": 8
   },
   {
    "name": "陶藝公園",
    "x": 2,
    "y": 30,
    "w": 26,
    "h": 8
   }
  ],
  "exits": [
   {
    "x": 7,
    "y": 8,
    "label": "鶯歌車站（站務員選站）",
    "to": "N01",
    "tx": 31,
    "ty": 11,
    "mrt": true,
    "station": "鶯歌站",
    "mrt_stations": [
     {
      "map": "N01",
      "name": "板橋",
      "tx": 31,
      "ty": 11,
      "draft_requires": "Q4_C02_M1 接下",
      "requires": {
       "any": [
        {
         "quest": "Q4_C02_M1",
         "status": "active"
        },
        {
         "quest": "Q4_C02_M1"
        }
       ]
      }
     },
     {
      "map": "NI1",
      "name": "菁桐",
      "tx": 11,
      "ty": 18,
      "also": [
       "N04"
      ]
     },
     {
      "map": "N02",
      "name": "淡水",
      "tx": 60,
      "ty": 11
     },
     {
      "map": "N05",
      "name": "九份",
      "tx": 3,
      "ty": 13
     },
     {
      "map": "WL1",
      "name": "烏來",
      "tx": 24,
      "ty": 34,
      "draft_requires": "Q4_C02_S9 接下",
      "requires": {
       "any": [
        {
         "quest": "Q4_C02_S9",
         "status": "active"
        },
        {
         "quest": "Q4_C02_S9"
        }
       ]
      }
     }
    ]
   },
   {
    "x": 9,
    "y": 8,
    "label": "鶯歌車站（同上）",
    "to": "N01",
    "tx": 31,
    "ty": 11,
    "mrt": true,
    "station": "鶯歌站",
    "mrt_stations": [
     {
      "map": "N01",
      "name": "板橋",
      "tx": 31,
      "ty": 11,
      "draft_requires": "Q4_C02_M1 接下",
      "requires": {
       "any": [
        {
         "quest": "Q4_C02_M1",
         "status": "active"
        },
        {
         "quest": "Q4_C02_M1"
        }
       ]
      }
     },
     {
      "map": "NI1",
      "name": "菁桐",
      "tx": 11,
      "ty": 18,
      "also": [
       "N04"
      ]
     },
     {
      "map": "N02",
      "name": "淡水",
      "tx": 60,
      "ty": 11
     },
     {
      "map": "N05",
      "name": "九份",
      "tx": 3,
      "ty": 13
     },
     {
      "map": "WL1",
      "name": "烏來",
      "tx": 24,
      "ty": 34,
      "draft_requires": "Q4_C02_S9 接下",
      "requires": {
       "any": [
        {
         "quest": "Q4_C02_S9",
         "status": "active"
        },
        {
         "quest": "Q4_C02_S9"
        }
       ]
      }
     }
    ]
   },
   {
    "x": 14,
    "y": 27,
    "label": "窯場（學徒工作室）",
    "to": "NI2",
    "tx": 11,
    "ty": 15,
    "teleport": true
   },
   {
    "x": 15,
    "y": 27,
    "label": "窯場",
    "to": "NI2",
    "tx": 12,
    "ty": 15,
    "teleport": true
   }
  ],
  "npcs": [
   {
    "id": "c02_yg_station",
    "x": 11,
    "y": 9,
    "sprite": "npc_c02_yg_station",
    "name": "鶯歌車站站務員",
    "dialog": "D_C02_DRAFT_NPC_c02_yg_station",
    "quest": null,
    "quests": [],
    "station": "鶯歌站",
    "mrt_stations": [
     {
      "map": "NI1",
      "name": "菁桐",
      "tx": 11,
      "ty": 18,
      "also": [
       "N04"
      ]
     },
     {
      "map": "N01",
      "name": "板橋",
      "tx": 31,
      "ty": 11,
      "draft_requires": "Q4_C02_M1 接下",
      "requires": {
       "any": [
        {
         "quest": "Q4_C02_M1",
         "status": "active"
        },
        {
         "quest": "Q4_C02_M1"
        }
       ]
      }
     },
     {
      "map": "N02",
      "name": "淡水",
      "tx": 60,
      "ty": 11
     },
     {
      "map": "N05",
      "name": "九份",
      "tx": 3,
      "ty": 13
     },
     {
      "map": "WL1",
      "name": "烏來",
      "tx": 24,
      "ty": 34,
      "draft_requires": "Q4_C02_S9 接下",
      "requires": {
       "any": [
        {
         "quest": "Q4_C02_S9",
         "status": "active"
        },
        {
         "quest": "Q4_C02_S9"
        }
       ]
      }
     }
    ]
   },
   {
    "id": "c02_yg_owner",
    "x": 36,
    "y": 20,
    "sprite": "npc_c02_yg_owner",
    "name": "陶瓷店老闆娘",
    "dialog": "D_C02_DRAFT_NPC_c02_yg_owner",
    "quest": null,
    "quests": []
   },
   {
    "id": "c02_mob_n03a",
    "x": 22,
    "y": 20,
    "sprite": "npc_c02_mob_n03a",
    "name": "路人：挑茶杯的阿伯（待劇情）",
    "dialog": "D_C02_DRAFT_NPC_c02_mob_n03a",
    "quest": null,
    "quests": []
   },
   {
    "id": "c02_yg_mob",
    "x": 46,
    "y": 20,
    "sprite": "npc_c02_yg_mob",
    "name": "寫生的國中生（劇情第 2 版）",
    "dialog": "D_C02_DRAFT_NPC_c02_yg_mob",
    "quest": null,
    "quests": []
   },
   {
    "id": "c02_mob_n03c",
    "x": 57,
    "y": 20,
    "sprite": "npc_c02_mob_n03c",
    "name": "路人：搬陶盆的工人（待劇情）",
    "dialog": "D_C02_DRAFT_NPC_c02_mob_n03c",
    "quest": null,
    "quests": []
   },
   {
    "id": "c02_mob_n03d",
    "x": 9,
    "y": 28,
    "sprite": "npc_c02_mob_n03d",
    "name": "路人：找廁所的觀光客（待劇情）",
    "dialog": "D_C02_DRAFT_NPC_c02_mob_n03d",
    "quest": null,
    "quests": []
   },
   {
    "id": "c02_mob_n03e",
    "x": 40,
    "y": 37,
    "sprite": "npc_c02_mob_n03e",
    "name": "路人：陶博館志工（待劇情）",
    "dialog": "D_C02_DRAFT_NPC_c02_mob_n03e",
    "quest": null,
    "quests": []
   },
   {
    "id": "c02_mob_n03f",
    "x": 26,
    "y": 28,
    "sprite": "npc_c02_mob_n03f",
    "name": "路人：捏陶的小朋友（待劇情）",
    "dialog": "D_C02_DRAFT_NPC_c02_mob_n03f",
    "quest": null,
    "quests": []
   }
  ],
  "chests": [
   {
    "id": "C_N03_1",
    "x": 2,
    "y": 37,
    "kind": "normal",
    "subject": "數學",
    "level": 2,
    "reward": {
     "gold": 5,
     "item": null
    },
    "node": "數學-1020"
   },
   {
    "id": "C_N03_2",
    "x": 3,
    "y": 31,
    "kind": "normal",
    "subject": "國語",
    "level": 2,
    "reward": {
     "gold": 0,
     "item": "c02_detox"
    },
    "node": "國語-1021"
   },
   {
    "id": "C_N03_3",
    "x": 27,
    "y": 37,
    "kind": "normal",
    "subject": "自然",
    "level": 3,
    "reward": {
     "gold": 0,
     "item": "c02_smoke"
    }
   },
   {
    "id": "C_N03_H",
    "x": 27,
    "y": 8,
    "kind": "hidden",
    "subject": "社會",
    "level": 3,
    "reward": {
     "gold": 0,
     "item": "c02_candy"
    }
   }
  ],
  "notes": [
   {
    "x": 29,
    "y": 37,
    "label": "新北市立鶯歌陶瓷博物館",
    "kind": "landmark",
    "dialog": "D_C02_DRAFT_NOTE_N03_29_37"
   },
   {
    "x": 2,
    "y": 22,
    "label": "尖山埔路陶瓷老街",
    "kind": "landmark",
    "dialog": "D_C02_DRAFT_NOTE_N03_2_22"
   },
   {
    "x": 61,
    "y": 20,
    "label": "鶯歌石",
    "kind": "landmark",
    "dialog": "D_C02_DRAFT_NOTE_N03_61_20",
    "look": [
     53,
     3
    ],
    "draft_label": "鶯歌石（遠景：從老街東端往北看）"
   },
   {
    "x": 12,
    "y": 9,
    "label": "鶯歌車站",
    "kind": "investigate",
    "dialog": "D_C02_DRAFT_NOTE_N03_12_9"
   }
  ],
  "hidden": [
   {
    "id": "HD_C02_N03_1",
    "name": "屋後的晾坯小院",
    "at": {
     "x": 28,
     "y": 19
    },
    "cells": [
     [
      28,
      11
     ],
     [
      28,
      12
     ],
     [
      28,
      13
     ],
     [
      28,
      14
     ],
     [
      28,
      15
     ],
     [
      28,
      16
     ],
     [
      28,
      17
     ],
     [
      28,
      18
     ],
     [
      28,
      19
     ]
    ],
    "area": [
     26,
     8,
     4,
     3
    ],
    "trigger": "調查北排兩間店之間的窄縫 (28,19)（從老街 (28,20) 往北；U 格 x28, y11–19）",
    "chests": [
     "C_N03_H"
    ],
    "covers": [
     "obj_hd_cover_N03_0",
     "obj_hd_cover_N03_1",
     "obj_hd_cover_N03_2",
     "obj_hd_cover_N03_3",
     "obj_hd_cover_N03_4",
     "obj_hd_cover_N03_5",
     "obj_hd_cover_N03_6",
     "obj_hd_cover_N03_7",
     "obj_hd_cover_N03_8"
    ]
   }
  ],
  "safe": [
   {
    "x": 8,
    "y": 9
   }
  ],
  "spawns": []
 },
 "N04": {
  "name": "平溪・菁桐（菁桐車站・礦坑口）",
  "type": "field",
  "kind": "field",
  "level": 3,
  "bgm": "c02_jingtong",
  "battle_bg": "grass",
  "tileset": "field",
  "light": "v3",
  "view": "俯視",
  "real_ref": "菁桐車站（平溪線終點站；直轄市定古蹟；木造站房）（來源待覆核，見地標查證表）；石底大斜坑（菁桐車站上方，1937 年開鑿）、選洗煤場（車站對面）；平溪天燈（來源待覆核）（查詢 2026-11-20）",
  "blockout": true,
  "draft": true,
  "grid": [
   "TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT",
   "TTTTTTTTTTTTTTTTTTTTT.............TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT",
   "TT#################**...................TTTTTTTTTTTTTTTTTTTTTTTTTTTTT**T",
   "TT##################RRRRRRRRRRRRRR......RRRRRRRHRRRRRRHRRRRRRRHRRRRRRRTT",
   "TT##################RRRRRRRRRRRRRR......RRRRRRRHRRRRRRHRRRRRRRHRRRRRRRTT",
   "TT##################RRRRRRRRRRRRRRUHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHTT",
   "TT##################RRRRRRRRRRRRRRUHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHTT",
   "TT##################HHHHHHHHHHHHHHUHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHTT",
   "TT##################HHHHHHDHHHHHHHUHHHHHHHHDHHHHHHDHHHHHHHDHHHHHHHDHHHTT",
   "TT#######==#########..............====================================TT",
   "TT#######==#########..............====================================TT",
   "TT#####.====....==##.........###....==..RRRRRRRR..............=RRRRRRRTT",
   "TT#####.====....==...........###....==..RRRRRRRR==............=RRRRRRRTT",
   "TT#####.====....==...........###....==..HHHHHHHH==KKKKKKKKKKK.=HHHHHHHTT",
   "TT#####.====....==..####.....###....==..HHHHHHHH==KKKKKKKKKKK.=HHHHHHHTT",
   "TT......====....==..####............==..HHHHcHHH==RRRRRRRRRRRR=HHHDHHHTT",
   "TT......====....==..................==..........==RRRRRRRRRRRR=.......TT",
   "TT......====....==.............###..==........##==HHHHHHHHHHHH=.......TT",
   "TT..##..====....==....##.......###..==..##....##==HHHHHHHHHHHH=...##..TT",
   "TT..##..====.##.==....##.......###..==..##......==HHHHH==HHHHH=...##..TT",
   "TT......====.##.==..................==..........================......TT",
   "TT....#.====....==..#.............#.==.........#================......TT",
   "TT==================================================================..TT",
   "TT==================================================================..TT",
   "TT..........#.==........................==............................TT",
   "TT............==........................==......................KK....TT",
   "TTFFFFFFFFFFFF==FFFFFFFFFFFFFFFFFFFFFFFF==FFFFFFFFFFFFFFFFFFFFFFKK....TT",
   "TT............==........................==......................KK....TT",
   "TT............==........................==............................TT",
   "TT.........#..==............#...........==........#...................TT",
   "TT====================================================================TT",
   "TT====================================================================TT",
   "TT.......T..................T.....T......T..............T.T........T...T",
   "TT..........T.T..T....TT..T....TTT............T.........T...........T..T",
   "TT....T.........T......*T........T...................T.....T.T......T..T",
   "TT....T...........T....T.......T...........T...TT..T....T.TT.......T*TTT",
   "TT.T...........T..................T......T........T*T................*TT",
   "TT.....TT...T....T......TT.......T..T.......T...............TTT*T....TTT",
   "TT.....TT........T.................T.............T...T....T....TT..T.*TT",
   "TTT....................T.................T......TT..........T...*T...TTT",
   "TT.........TTT......T...T......T......T.........T...............T*...*TT",
   "TT...T...T..T.......T..........T...............T.....T..........TT...TTT",
   "TT........................T............T..T...T..T.......T............TT",
   "TT......TT..........T.......T.....T................T.......T..........TT",
   "T...................T....................T....TTT....T......T...T.....TT",
   "T.............T...............T.....T................*TT.............TTT",
   "TTT...TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT...TTTTTTTTTTTTTTTTTTTTTTT",
   "TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT"
  ],
  "start": {
   "x": 55,
   "y": 20
  },
  "light_baked": true,
  "places": [
   {
    "name": "礦坑口",
    "x": 2,
    "y": 2,
    "w": 18,
    "h": 11
   },
   {
    "name": "選洗煤場",
    "x": 20,
    "y": 3,
    "w": 14,
    "h": 6
   },
   {
    "name": "平溪線鐵道",
    "x": 2,
    "y": 26,
    "w": 64,
    "h": 1
   },
   {
    "name": "菁桐車站",
    "x": 48,
    "y": 15,
    "w": 16,
    "h": 7
   },
   {
    "name": "菁桐老街",
    "x": 40,
    "y": 3,
    "w": 30,
    "h": 11
   }
  ],
  "exits": [
   {
    "x": 55,
    "y": 19,
    "label": "菁桐車站站房",
    "to": "NI1",
    "tx": 11,
    "ty": 18,
    "teleport": true
   },
   {
    "x": 56,
    "y": 19,
    "label": "菁桐車站站房",
    "to": "NI1",
    "tx": 12,
    "ty": 18,
    "teleport": true
   },
   {
    "x": 9,
    "y": 9,
    "label": "礦坑口（石底煤礦坑）",
    "to": "ND1",
    "tx": 27,
    "ty": 39,
    "teleport": true,
    "requires": {
     "any": [
      {
       "quest": "Q4_C02_M4",
       "status": "active"
      },
      {
       "quest": "Q4_C02_M4"
      }
     ]
    },
    "locked_dialog": "D_C02_LOCK_N04_MINE",
    "locked_art": {
     "sprite": "obj_n04_mine_gate_locked",
     "px": 403,
     "py": 355
    }
   },
   {
    "x": 10,
    "y": 9,
    "label": "礦坑口",
    "to": "ND1",
    "tx": 28,
    "ty": 39,
    "teleport": true,
    "requires": {
     "any": [
      {
       "quest": "Q4_C02_M4",
       "status": "active"
      },
      {
       "quest": "Q4_C02_M4"
      }
     ]
    },
    "locked_dialog": "D_C02_LOCK_N04_MINE"
   },
   {
    "x": 16,
    "y": 11,
    "label": "出口鐵門（捷徑，從迷宮裡拉開後雙向）",
    "to": "ND2",
    "tx": 1,
    "ty": 18,
    "teleport": true,
    "draft_requires": "ND2_exit_lever",
    "requires": {
     "flag": "ND2_exit_lever"
    },
    "locked_dialog": "D_C02_LOCK_N04_SHORTCUT"
   },
   {
    "x": 17,
    "y": 11,
    "label": "出口鐵門（捷徑）",
    "to": "ND2",
    "tx": 1,
    "ty": 19,
    "teleport": true,
    "draft_requires": "ND2_exit_lever",
    "requires": {
     "flag": "ND2_exit_lever"
    },
    "locked_dialog": "D_C02_LOCK_N04_SHORTCUT"
   },
   {
    "x": 59,
    "y": 20,
    "label": "菁桐車站月台（選站：板橋、鶯歌、淡水、九份、烏來）",
    "to": "N01",
    "tx": 31,
    "ty": 11,
    "mrt": true,
    "station": "菁桐站",
    "mrt_stations": [
     {
      "map": "N01",
      "name": "板橋",
      "tx": 31,
      "ty": 11,
      "draft_requires": "Q4_C02_M1 接下",
      "requires": {
       "any": [
        {
         "quest": "Q4_C02_M1",
         "status": "active"
        },
        {
         "quest": "Q4_C02_M1"
        }
       ]
      }
     },
     {
      "map": "N03",
      "name": "鶯歌",
      "tx": 8,
      "ty": 9
     },
     {
      "map": "N02",
      "name": "淡水",
      "tx": 60,
      "ty": 11
     },
     {
      "map": "N05",
      "name": "九份",
      "tx": 3,
      "ty": 13
     },
     {
      "map": "WL1",
      "name": "烏來",
      "tx": 24,
      "ty": 34,
      "draft_requires": "Q4_C02_S9 接下",
      "requires": {
       "any": [
        {
         "quest": "Q4_C02_S9",
         "status": "active"
        },
        {
         "quest": "Q4_C02_S9"
        }
       ]
      }
     }
    ]
   },
   {
    "x": 60,
    "y": 20,
    "label": "菁桐車站月台（選站：板橋、鶯歌、淡水、九份、烏來）",
    "to": "N01",
    "tx": 31,
    "ty": 11,
    "mrt": true,
    "station": "菁桐站",
    "mrt_stations": [
     {
      "map": "N01",
      "name": "板橋",
      "tx": 31,
      "ty": 11,
      "draft_requires": "Q4_C02_M1 接下",
      "requires": {
       "any": [
        {
         "quest": "Q4_C02_M1",
         "status": "active"
        },
        {
         "quest": "Q4_C02_M1"
        }
       ]
      }
     },
     {
      "map": "N03",
      "name": "鶯歌",
      "tx": 8,
      "ty": 9
     },
     {
      "map": "N02",
      "name": "淡水",
      "tx": 60,
      "ty": 11
     },
     {
      "map": "N05",
      "name": "九份",
      "tx": 3,
      "ty": 13
     },
     {
      "map": "WL1",
      "name": "烏來",
      "tx": 24,
      "ty": 34,
      "draft_requires": "Q4_C02_S9 接下",
      "requires": {
       "any": [
        {
         "quest": "Q4_C02_S9",
         "status": "active"
        },
        {
         "quest": "Q4_C02_S9"
        }
       ]
      }
     }
    ]
   }
  ],
  "npcs": [
   {
    "id": "c02_miner",
    "x": 13,
    "y": 16,
    "sprite": "npc_c02_miner",
    "name": "老礦工阿公（M4）",
    "dialog": "D_C02_DRAFT_NPC_c02_miner",
    "quest": null,
    "quests": []
   },
   {
    "id": "c02_rail_kid",
    "x": 45,
    "y": 21,
    "sprite": "npc_c02_rail_kid",
    "name": "小鐵（S5）",
    "dialog": "D_C02_DRAFT_NPC_c02_rail_kid",
    "quest": null,
    "quests": []
   },
   {
    "id": "c02_moon_kid",
    "x": 30,
    "y": 21,
    "sprite": "npc_c02_moon_kid",
    "name": "小月（S4；月相）",
    "dialog": "D_C02_DRAFT_NPC_c02_moon_kid",
    "quest": null,
    "quests": []
   },
   {
    "id": "c02_jt_inn",
    "x": 44,
    "y": 15,
    "sprite": "npc_c02_jt_inn",
    "name": "民宿阿姨（旅店，門在 (44,13)）",
    "dialog": "D_C02_DRAFT_NPC_c02_jt_inn",
    "quest": null,
    "quests": []
   },
   {
    "id": "c02_mob_n04a",
    "x": 59,
    "y": 11,
    "sprite": "npc_c02_mob_n04a",
    "name": "路人：掛竹筒的大姊姊（待劇情）",
    "dialog": "D_C02_DRAFT_NPC_c02_mob_n04a",
    "quest": null,
    "quests": []
   },
   {
    "id": "c02_jt_mob",
    "x": 52,
    "y": 9,
    "sprite": "npc_c02_jt_mob",
    "name": "賣雞捲的阿姨（劇情第 2 版）",
    "dialog": "D_C02_DRAFT_NPC_c02_jt_mob",
    "quest": null,
    "quests": []
   },
   {
    "id": "c02_mob_n04c",
    "x": 24,
    "y": 30,
    "sprite": "npc_c02_mob_n04c",
    "name": "路人：鐵道攝影的叔叔（待劇情）",
    "dialog": "D_C02_DRAFT_NPC_c02_mob_n04c",
    "quest": null,
    "quests": []
   },
   {
    "id": "c02_mob_n04d",
    "x": 21,
    "y": 10,
    "sprite": "npc_c02_mob_n04d",
    "name": "路人：礦場導覽員（待劇情）",
    "dialog": "D_C02_DRAFT_NPC_c02_mob_n04d",
    "quest": null,
    "quests": []
   }
  ],
  "chests": [
   {
    "id": "C_N04_1",
    "x": 68,
    "y": 32,
    "kind": "normal",
    "subject": "自然",
    "level": 3,
    "reward": {
     "gold": 0,
     "item": "c02_detox"
    },
    "node": "自然-1013"
   },
   {
    "id": "C_N04_2",
    "x": 3,
    "y": 44,
    "kind": "normal",
    "subject": "數學",
    "level": 3,
    "reward": {
     "gold": 0,
     "item": "c02_detox"
    },
    "node": "數學-1020"
   },
   {
    "id": "C_N04_P",
    "x": 69,
    "y": 9,
    "kind": "prank",
    "subject": null,
    "level": null,
    "reward": {
     "gold": 0,
     "item": null
    },
    "joke": "JOKE_C02_1"
   },
   {
    "id": "C_N04_H",
    "x": 37,
    "y": 3,
    "kind": "hidden",
    "subject": "國語",
    "level": 3,
    "reward": {
     "gold": 0,
     "item": "c02_detox"
    },
    "node": "國語-1021"
   }
  ],
  "draft_bosses": [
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
    "quest": "Q4_C02_M5",
    "note": "鐵道盡頭（菁桐站旁軌道末端車擋前）；接下 M5 後才出現；第一段→第二段 b02_piaopiao；M5 完成後不再出現",
    "arena": [
     56,
     24,
     14,
     6
    ]
   }
  ],
  "notes": [
   {
    "x": 57,
    "y": 22,
    "label": "菁桐車站",
    "kind": "landmark",
    "dialog": "D_C02_DRAFT_NOTE_N04_57_22",
    "draft_label": "菁桐車站（平溪線終點）"
   },
   {
    "x": 30,
    "y": 27,
    "label": "平溪線鐵道",
    "kind": "landmark",
    "dialog": "D_C02_DRAFT_NOTE_N04_30_27"
   },
   {
    "x": 50,
    "y": 13,
    "label": "許願竹筒與天燈",
    "kind": "landmark",
    "dialog": "D_C02_DRAFT_NOTE_N04_50_13",
    "sign": false
   },
   {
    "x": 12,
    "y": 12,
    "label": "石底煤礦",
    "kind": "landmark",
    "dialog": "D_C02_DRAFT_NOTE_N04_12_12",
    "draft_label": "石底煤礦（礦坑口）"
   },
   {
    "x": 66,
    "y": 24,
    "label": "鐵道終點車擋",
    "kind": "investigate",
    "dialog": "D_C02_DRAFT_NOTE_N04_66_24"
   }
  ],
  "props": [
   {
    "x": 51,
    "y": 26,
    "off": [
     0,
     12
    ],
    "art": [
     "obj_n04_loco_lift_a",
     "obj_n04_loco_lift_b"
    ],
    "ms": 700,
    "when": {
     "all": [
      {
       "flag": "_dlg:D_C02_ND2_LOCO"
      },
      {
       "not": {
        "boss": "b02_piaopiao"
       }
      }
     ]
    },
    "block": [
     [
      46,
      23,
      56,
      25
     ]
    ]
   },
   {
    "x": 51,
    "y": 26,
    "off": [
     0,
     12
    ],
    "art": "obj_n04_loco_rail",
    "when": {
     "all": [
      {
       "boss": "b02_piaopiao"
      },
      {
       "not": {
        "quest": "Q4_C02_M5"
       }
      }
     ]
    },
    "block": [
     [
      46,
      24,
      56,
      25
     ]
    ]
   }
  ],
  "hidden": [
   {
    "id": "HD_C02_N04_1",
    "name": "洗煤場後的小空地",
    "at": {
     "x": 34,
     "y": 8
    },
    "cells": [
     [
      34,
      5
     ],
     [
      34,
      6
     ],
     [
      34,
      7
     ],
     [
      34,
      8
     ]
    ],
    "area": [
     35,
     3,
     4,
     3
    ],
    "trigger": "調查洗煤場東牆邊堆的舊礦車輪 (34,9)；U 格 x34, y5–8",
    "chests": [
     "C_N04_H"
    ]
   }
  ],
  "safe": [
   {
    "x": 55,
    "y": 20
   }
  ],
  "spawns": []
 },
 "N05": {
  "name": "九份（昇平戲院）",
  "type": "town",
  "kind": "town",
  "level": 3,
  "bgm": "town",
  "battle_bg": "grass",
  "tileset": "field",
  "light": "v1",
  "view": "正面街屋立面",
  "real_ref": "昇平戲院（1934 年現址重建、2011 年新北市接管修復；黃金博物館）https://www.culture.ntpc.gov.tw/files/file_pool/1/0H310609687112545740/103%E5%B9%B4%E6%98%87%E5%B9%B3%E6%88%B2%E9%99%A2%E7%AF%80%E7%9B%AE%E8%A1%A8.pdf （大綱 v3 來源）；輕便路；基隆山（查詢 2026-11-20）",
  "blockout": true,
  "draft": true,
  "grid": [
   "TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT",
   "TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT",
   "TTRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRR##############TT",
   "TTRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRR##############TT",
   "TTRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRR..#############TT",
   "TTRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRR..#############TT",
   "TTRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRR..#############TT",
   "TTHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH..#############TT",
   "TTHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH...KKKKKKKKKKKKTT",
   "TTHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH........KKK....TT",
   "TTHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH...............TT",
   "TTHHHDHHHHHHDHHHHHHDHHHHHHHDHHHHHHDHHHHHHHDHHHH...KKK.....KKKKTT",
   "TT============================================================TT",
   "TT============================================================TT",
   "TT............................................................TT",
   "TTRRRRRRRRRRRRU.RRRRRRRRRRRRRR==RRRRRRRR==RRRRRRRR..RRRRRRRRRRTT",
   "TTRRRRRRRRRRRRUURRRRRRRRRRRRRR==RRRRRRRR==RRRRRRRR..RRRRRRRRRRTT",
   "TTHHHHHHHHHHHHUURRRRRRRRRRRRRR==HHHHHHHH==HHHHHHHH..HHHHHHHHHHTT",
   "TTHHHHHHHHHHHHUUHHHHHHHHHHHHHH==HHHHHHHH==HHHHHHHH..HHHHHHHHHHTT",
   "TTHHHHHHHHHHHHUUHHHHHHHHHHHHHH==HHHHHHHH==HHHHHHHH..HHHHHHHHHHTT",
   "TTHHDHHHHHHDHHUUHHHHHH==HHHHHH==HHHDHHHH==HHHDHHHH..HHHHDHHHHHTT",
   "TT============================================================.T",
   "TT============================================================.T",
   "TT............................................................KT",
   "TTTHHHHH..HHHHHH...HHHHHHH..HHHHHT,,,,,,,,..FFFFFFFFFFFFFFFFFFTT",
   "TTTHHHHH..HHHHHH..HHHHHHHH..HHHHHTHHHHHHH,..FKK,,,,,,,,,,,,KKFTT",
   "TTTHHHHH..HHHHHH..HHHHHHHH..HHHHHTHHHHHHH,..F,,,,,,,,,,,,,,,,FTT",
   "TTTHHHHH..HHHHHH..HHHHHHHH..HHHHHTHHHHHHH,..=,,,,,KK,,,,K,,,,FTT",
   "TTTHHHHH..HHHHHH..HHHHHHHH..,,,,,,,,T,,,,,..=,,,,,KKK,,KKK,,,FTT",
   "TT..........................................F,,,,,,,,,,,,,,,KFTT",
   "TT..........................................FKKKK,,,,,,,,,KKKFTT",
   "TT######..################..#############,..FFFFFFFFFFFFFFFFFFTT",
   "TTTHHHHH..,HHHHHHHHHHHHHH,..,,TFFHHH,,FFF,..TTTTTTTTTTTTTTTTTTTT",
   "TTTHHHHH..,HHHHHHHHHHHHHH,..,,TFFHHH,,FFF,..TTTTTTTTTTTTTTTTTTTT",
   "TTTHHHHH..,HHHHHHHHHHHHHH,..,,#FFHHH,,FFF,..TTTTTTTTTTTTTTTTTTTT",
   "TTTHHHHH..,T,,HH,,,,HHHHH,..,FFFF,,,,,,,,,..TTTTTTTTTTTTTTTTTTTT",
   "TT........,,,,,,,,,,,,,,,,..,FFFF,,,,,,,,,..,,,,TTTTTTTTTTTTTTTT",
   "TT........,,,,,,,,,,,,,,,,..,,,,,,,,,,,,,,..,,,,TTTTTTTTTTTTTTTT",
   "TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT",
   "TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT"
  ],
  "start": {
   "x": 3,
   "y": 13
  },
  "light_baked": true,
  "places": [
   {
    "name": "輕便路",
    "x": 2,
    "y": 12,
    "w": 60,
    "h": 2
   },
   {
    "name": "昇平戲院",
    "x": 16,
    "y": 15,
    "w": 14,
    "h": 6
   },
   {
    "name": "海景觀景台",
    "x": 44,
    "y": 24,
    "w": 18,
    "h": 8
   },
   {
    "name": "山坡草地",
    "x": 2,
    "y": 24,
    "w": 40,
    "h": 14
   },
   {
    "name": "基隆山",
    "x": 48,
    "y": 2,
    "w": 14,
    "h": 6
   }
  ],
  "exits": [
   {
    "x": 2,
    "y": 12,
    "label": "九份公車站（往瑞芳車站；選站）",
    "to": "N01",
    "tx": 31,
    "ty": 11,
    "mrt": true,
    "station": "九份站",
    "mrt_stations": [
     {
      "map": "N01",
      "name": "板橋",
      "tx": 31,
      "ty": 11,
      "draft_requires": "Q4_C02_M1 接下",
      "requires": {
       "any": [
        {
         "quest": "Q4_C02_M1",
         "status": "active"
        },
        {
         "quest": "Q4_C02_M1"
        }
       ]
      }
     },
     {
      "map": "NI1",
      "name": "菁桐",
      "tx": 11,
      "ty": 18,
      "also": [
       "N04"
      ]
     },
     {
      "map": "N03",
      "name": "鶯歌",
      "tx": 8,
      "ty": 9
     },
     {
      "map": "N02",
      "name": "淡水",
      "tx": 60,
      "ty": 11
     },
     {
      "map": "WL1",
      "name": "烏來",
      "tx": 24,
      "ty": 34,
      "draft_requires": "Q4_C02_S9 接下",
      "requires": {
       "any": [
        {
         "quest": "Q4_C02_S9",
         "status": "active"
        },
        {
         "quest": "Q4_C02_S9"
        }
       ]
      }
     }
    ]
   },
   {
    "x": 2,
    "y": 13,
    "label": "九份公車站（同上）",
    "to": "N01",
    "tx": 31,
    "ty": 11,
    "mrt": true,
    "station": "九份站",
    "mrt_stations": [
     {
      "map": "N01",
      "name": "板橋",
      "tx": 31,
      "ty": 11,
      "draft_requires": "Q4_C02_M1 接下",
      "requires": {
       "any": [
        {
         "quest": "Q4_C02_M1",
         "status": "active"
        },
        {
         "quest": "Q4_C02_M1"
        }
       ]
      }
     },
     {
      "map": "NI1",
      "name": "菁桐",
      "tx": 11,
      "ty": 18,
      "also": [
       "N04"
      ]
     },
     {
      "map": "N03",
      "name": "鶯歌",
      "tx": 8,
      "ty": 9
     },
     {
      "map": "N02",
      "name": "淡水",
      "tx": 60,
      "ty": 11
     },
     {
      "map": "WL1",
      "name": "烏來",
      "tx": 24,
      "ty": 34,
      "draft_requires": "Q4_C02_S9 接下",
      "requires": {
       "any": [
        {
         "quest": "Q4_C02_S9",
         "status": "active"
        },
        {
         "quest": "Q4_C02_S9"
        }
       ]
      }
     }
    ]
   },
   {
    "x": 22,
    "y": 20,
    "label": "昇平戲院",
    "to": "NI3",
    "tx": 11,
    "ty": 17,
    "teleport": true
   },
   {
    "x": 23,
    "y": 20,
    "label": "昇平戲院",
    "to": "NI3",
    "tx": 12,
    "ty": 17,
    "teleport": true
   }
  ],
  "npcs": [
   {
    "id": "c02_jf_bus",
    "x": 9,
    "y": 13,
    "sprite": "npc_c02_jf_bus",
    "name": "公車站牌旁的站務員（選站）",
    "dialog": "D_C02_DRAFT_NPC_c02_jf_bus",
    "quest": null,
    "quests": [],
    "station": "九份站",
    "mrt_stations": [
     {
      "map": "NI1",
      "name": "菁桐",
      "tx": 11,
      "ty": 18,
      "also": [
       "N04"
      ]
     },
     {
      "map": "N01",
      "name": "板橋",
      "tx": 31,
      "ty": 11,
      "draft_requires": "Q4_C02_M1 接下",
      "requires": {
       "any": [
        {
         "quest": "Q4_C02_M1",
         "status": "active"
        },
        {
         "quest": "Q4_C02_M1"
        }
       ]
      }
     },
     {
      "map": "N03",
      "name": "鶯歌",
      "tx": 8,
      "ty": 9
     },
     {
      "map": "N02",
      "name": "淡水",
      "tx": 60,
      "ty": 11
     },
     {
      "map": "WL1",
      "name": "烏來",
      "tx": 24,
      "ty": 34,
      "draft_requires": "Q4_C02_S9 接下",
      "requires": {
       "any": [
        {
         "quest": "Q4_C02_S9",
         "status": "active"
        },
        {
         "quest": "Q4_C02_S9"
        }
       ]
      }
     }
    ]
   },
   {
    "id": "c02_theater_aunt",
    "x": 26,
    "y": 22,
    "sprite": "npc_c02_theater_aunt",
    "name": "戲院前的阿姨（證人 3，S3）",
    "dialog": "D_C02_DRAFT_NPC_c02_theater_aunt",
    "quest": null,
    "quests": []
   },
   {
    "id": "c02_jf_snack",
    "x": 44,
    "y": 12,
    "sprite": "npc_c02_jf_snack",
    "name": "九份名產攤（和 N01 名產攤同品項同價，數值 9.4）",
    "dialog": "D_C02_DRAFT_NPC_c02_jf_snack",
    "quest": null,
    "quests": []
   },
   {
    "id": "c02_jf_mob",
    "x": 36,
    "y": 12,
    "sprite": "npc_c02_jf_mob",
    "name": "賣草仔粿的大姊",
    "dialog": "D_C02_DRAFT_NPC_c02_jf_mob",
    "quest": null,
    "quests": []
   },
   {
    "id": "c02_mob_n05a",
    "x": 14,
    "y": 12,
    "sprite": "npc_c02_mob_n05a",
    "name": "路人：拍照的大姊姊（待劇情）",
    "dialog": "D_C02_DRAFT_NPC_c02_mob_n05a",
    "quest": null,
    "quests": []
   },
   {
    "id": "c02_mob_n05b",
    "x": 46,
    "y": 12,
    "sprite": "npc_c02_mob_n05b",
    "name": "路人：挑竹籃的阿伯（待劇情）",
    "dialog": "D_C02_DRAFT_NPC_c02_mob_n05b",
    "quest": null,
    "quests": []
   },
   {
    "id": "c02_mob_n05c",
    "x": 52,
    "y": 21,
    "sprite": "npc_c02_mob_n05c",
    "name": "路人：寫生的大學生（待劇情）",
    "dialog": "D_C02_DRAFT_NPC_c02_mob_n05c",
    "quest": null,
    "quests": []
   },
   {
    "id": "c02_mob_n05d",
    "x": 34,
    "y": 22,
    "sprite": "npc_c02_mob_n05d",
    "name": "路人：撐傘的阿嬤（待劇情）",
    "dialog": "D_C02_DRAFT_NPC_c02_mob_n05d",
    "quest": null,
    "quests": []
   },
   {
    "id": "c02_mob_n05e",
    "x": 48,
    "y": 26,
    "sprite": "npc_c02_mob_n05e",
    "name": "路人：看海的叔叔（觀景台，待劇情）",
    "dialog": "D_C02_DRAFT_NPC_c02_mob_n05e",
    "quest": null,
    "quests": []
   }
  ],
  "chests": [
   {
    "id": "C_N05_1",
    "x": 2,
    "y": 37,
    "kind": "normal",
    "subject": "社會",
    "level": 3,
    "reward": {
     "gold": 5,
     "item": null
    },
    "node": "社會-1021"
   },
   {
    "id": "C_N05_2",
    "x": 60,
    "y": 22,
    "kind": "normal",
    "subject": "英語",
    "level": 3,
    "reward": {
     "gold": 0,
     "item": "c02_smoke"
    }
   },
   {
    "id": "C_N05_H",
    "x": 14,
    "y": 20,
    "kind": "hidden",
    "subject": "自然",
    "level": 3,
    "reward": {
     "gold": 0,
     "item": "herb"
    },
    "node": "自然-1013"
   }
  ],
  "notes": [
   {
    "x": 21,
    "y": 20,
    "label": "昇平戲院",
    "kind": "landmark",
    "dialog": "D_C02_DRAFT_NOTE_N05_21_20"
   },
   {
    "x": 28,
    "y": 11,
    "label": "輕便路",
    "kind": "landmark",
    "dialog": "D_C02_DRAFT_NOTE_N05_28_11"
   },
   {
    "x": 47,
    "y": 8,
    "label": "基隆山",
    "kind": "landmark",
    "dialog": "D_C02_DRAFT_NOTE_N05_47_8",
    "draft_label": "基隆山（遠景）"
   },
   {
    "x": 55,
    "y": 25,
    "label": "海景觀景台",
    "kind": "investigate",
    "dialog": "D_C02_DRAFT_NOTE_N05_55_25"
   }
  ],
  "hidden": [
   {
    "id": "HD_C02_N05_1",
    "name": "戲院西側防火巷",
    "at": {
     "x": 15,
     "y": 20
    },
    "cells": [
     [
      14,
      15
     ],
     [
      14,
      16
     ],
     [
      15,
      16
     ],
     [
      14,
      17
     ],
     [
      15,
      17
     ],
     [
      14,
      18
     ],
     [
      15,
      18
     ],
     [
      14,
      19
     ],
     [
      15,
      19
     ],
     [
      14,
      20
     ],
     [
      15,
      20
     ]
    ],
    "area": [
     14,
     19,
     2,
     1
    ],
    "trigger": "調查戲院西牆的舊海報 (15,21)；U 格 x15, y16–19、(14,20)",
    "chests": [
     "C_N05_H"
    ],
    "covers": [
     "obj_n05_cover_00",
     "obj_n05_cover_01",
     "obj_n05_cover_02",
     "obj_n05_cover_03",
     "obj_n05_cover_04",
     "obj_n05_cover_05",
     "obj_n05_cover_06",
     "obj_n05_cover_07",
     "obj_n05_cover_08",
     "obj_n05_cover_09",
     "obj_n05_cover_10"
    ]
   }
  ],
  "safe": [
   {
    "x": 3,
    "y": 13
   }
  ],
  "spawns": []
 },
 "N06": {
  "name": "野柳地質公園",
  "type": "field",
  "kind": "field",
  "level": 3,
  "bgm": "c02_yeliu",
  "battle_bg": "grass",
  "tileset": "field",
  "light": "v1",
  "view": "俯視",
  "real_ref": "野柳地質公園（新北市萬里區）：女王頭屬蕈狀岩、燭台石三階段形成 https://newtaipei.travel/zh-tw/column/458 ；仙女鞋（北觀處、野柳地質公園官網，摘要，來源待覆核）（查詢 2026-11-20）",
  "blockout": true,
  "draft": true,
  "grid": [
   "~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
   "~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
   "~~~~~~~~~~~~~~~~~~~~~~~#######~~~~~~~~~~~~~~BB%%.####~~~",
   "~~~~~~~~~~~~~~~~~~~~#############~~~~~~~~~~~BB%%.#####~~",
   "~~~~~~~~~~~~~~~~############################BB########~~",
   "~~~~~~~~~~~~~~~#############################BB########~~",
   "~~~~~~~~~~~~~~##############################BB####%%%%~~",
   "~~~~~~~~~~~~~~..############################BB##%%%%%%~~",
   "~~~~~~~~~~~~~~%%%%%***%%%%%**%%%%%%%%%***%%%BB%%%%%%%%~~",
   "~~~~~~~~~~~~~~%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%BB%%%%**%%~~",
   "~~~~~~~~~~~~~~~%%**%%%~~~~%%%%%%%%%%**%%%~~%BB%%%%%%~~~~",
   "~~~~~~~~~~~~~~~%%%%%%%%%%%%%%%%%%%%%%%%%%%%%BB%%%%%%~~~~",
   "~~~~~~~~~~~~~~~%BBBBBBBBBBBBBBBBBBBBBBBBBBBBBB%%%%~~~~~~",
   "~~~~~~~~~~~~~~~%BBBBBBBBBBBBBBBBBBBBBBBBBBBBBB%%~~~~~~~~",
   "~~~~~~~~~~~~~~%%%%%%%%%%%%BB%%%%%%%%FFFFFF%%%%%%~~~~~~~~",
   "~~~~~~~~~~%%%#%%%**%%%%%%%BB%%%%~~%%F****F%%%~~~~~~~~~~~",
   "~~~~~~~~~~%%%#%%%**%%%%%%%BB%%%%~~%%F****F%%%~~~~~~~~~~~",
   "~~~~~~~~~~%%%#%%%%%%%**%%%BB%%%*%%%%F****F%%%~~~~~~~~~~~",
   "~~~~~~~~~~##U%%%%%%%%**%%%BB%%**%%%%FFFFFF%%%**~~~~~~~~~",
   "~~~~~~~~~~~~%%~~~~~%%%%%%%BB%%**%%%%%%%%%%%%%%~~~~~~~~~~",
   "~~~~~~~~~~~%%%~~~~~%%%%%%%BB%%%%%%%%%%%%%%%%%%~~~~~~~~~~",
   "~~~~~~~~~~~%%%%%%%%%%%%%%%BB%%%%%%%%%%%%%***%%~~~~~~~~~~",
   "~~~~~~~~~~%%%%%%%%%%%%%%%%BB%%%%%%%%%%%%%***%%~~~~~~~~~~",
   "~~~~~~~~~%%%%%%%******%%%%BB%%**%%****%%%%*%%%%~~~~~~~~~",
   "~~~~~~~~~%%%**%%******%%%%BB%%*********%%%%%%%%~~~~~~~~~",
   "~~~~~~~~~%%%**%%*****%%%%%BB%%%%%%%%%%%%%%%%~~~~~~~~~~~~",
   "~~~~~~~~~%%%%%%%%%%%%%%%%%BB%%%%%%%%%%%**%%%~~~~~~~~~~~~",
   "~~~~~~~~~~%%%%%%%%%%%%**%%BB~~~%%%**%%%***%%%%%~~~~~~~~~",
   "#TTTTTTTTT%%%%%%%**%%%**%%BB~~~~%%**%%%%%%%%%%%~~~~~~~~~",
   "#TTTTTTTTT%%%%%%%**%%%%%%%BB%~~~%%%%%%%%%%***%%~~~~~~~~~",
   "#TTTTTTTTT%%**%%%%~~~~%%%%BB%%%%%%%%%%%%%%***%%~~~~~~~~~",
   "#TRRRRRRRR%%%%%%%%%~~~%%%%BB%%%%%%%~~%%%%%%%%~~~~~~~~~~~",
   "#TRRRRRRRRH%%%%***%%%%%%%%BB%%%%%%~~~%%%%%%%%~~~~~~~~~~~",
   "#TRRRRRRRRHHHH============BB%%%%%~~~~%%%%%%~~~~~~~~~~~~~",
   "#THHHHHDHHHHHH============BB%%%%%~~~~~~~~~~~~~~~~~~~~~~~",
   "#T............==============%%~~~~~~~~~~~~~~~~~~~~~~~~~~",
   "#T...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
   "#T.........TTTT....~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
   "#T.......TTTTTTTTT~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
   "####################~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~"
  ],
  "start": {
   "x": 4,
   "y": 36
  },
  "places": [
   {
    "name": "遊客中心",
    "x": 2,
    "y": 31,
    "w": 12,
    "h": 4
   },
   {
    "name": "第一區（蕈狀岩、燭台石）",
    "x": 14,
    "y": 18,
    "w": 30,
    "h": 14
   },
   {
    "name": "第二區（女王頭、仙女鞋）",
    "x": 34,
    "y": 13,
    "w": 15,
    "h": 8
   },
   {
    "name": "單面山",
    "x": 14,
    "y": 4,
    "w": 40,
    "h": 4
   }
  ],
  "exits": [
   {
    "x": 3,
    "y": 37,
    "label": "716 公車站（往淡水）",
    "to": "N02",
    "tx": 69,
    "ty": 11,
    "teleport": true
   },
   {
    "x": 4,
    "y": 37,
    "label": "716 公車站（同上）",
    "to": "N02",
    "tx": 69,
    "ty": 11,
    "teleport": true
   }
  ],
  "npcs": [
   {
    "id": "c02_yl_ranger",
    "x": 29,
    "y": 15,
    "sprite": "npc_c02_yl_ranger",
    "name": "解說員大哥（S7）",
    "dialog": "D_C02_DRAFT_NPC_c02_yl_ranger",
    "quest": null,
    "quests": []
   },
   {
    "id": "c02_yl_photo",
    "x": 34,
    "y": 11,
    "sprite": "npc_c02_yl_photo",
    "name": "拍照的叔叔（S8）",
    "dialog": "D_C02_DRAFT_NPC_c02_yl_photo",
    "quest": null,
    "quests": []
   },
   {
    "id": "c02_yl_bus",
    "x": 6,
    "y": 37,
    "sprite": "npc_c02_yl_bus",
    "name": "716 公車司機",
    "dialog": "D_C02_DRAFT_NPC_c02_yl_bus",
    "quest": null,
    "quests": []
   }
  ],
  "chests": [
   {
    "id": "C_N06_1",
    "x": 46,
    "y": 3,
    "kind": "normal",
    "subject": "社會",
    "level": 3,
    "reward": {
     "gold": 5,
     "item": null
    },
    "node": "社會-1021"
   },
   {
    "id": "C_N06_P",
    "x": 15,
    "y": 9,
    "kind": "prank",
    "subject": null,
    "level": null,
    "reward": {
     "gold": 0,
     "item": null
    },
    "joke": "JOKE_C02_3"
   },
   {
    "id": "C_N06_H",
    "x": 11,
    "y": 15,
    "kind": "hidden",
    "subject": "數學",
    "level": 3,
    "reward": {
     "gold": 0,
     "item": "c02_smoke"
    },
    "node": "數學-1020"
   }
  ],
  "notes": [
   {
    "x": 37,
    "y": 19,
    "label": "女王頭",
    "kind": "landmark",
    "dialog": "D_C02_DRAFT_NOTE_N06_37_19",
    "draft_label": "女王頭（只能看）"
   },
   {
    "x": 45,
    "y": 19,
    "label": "仙女鞋",
    "kind": "landmark",
    "dialog": "D_C02_DRAFT_NOTE_N06_45_19"
   },
   {
    "x": 38,
    "y": 28,
    "label": "燭台石",
    "kind": "landmark",
    "dialog": "D_C02_DRAFT_NOTE_N06_38_28"
   },
   {
    "x": 24,
    "y": 31,
    "label": "海蝕平台說明牌",
    "kind": "investigate",
    "dialog": "D_C02_DRAFT_NOTE_N06_24_31"
   }
  ],
  "hidden": [
   {
    "id": "HD_C02_N06_1",
    "name": "小海蝕洞",
    "at": {
     "x": 12,
     "y": 18
    },
    "cells": [
     [
      12,
      18
     ]
    ],
    "area": [
     10,
     15,
     3,
     3
    ],
    "trigger": "調查平台西緣的岩縫 (12,20)；U 格 (12,18)",
    "chests": [
     "C_N06_H"
    ],
    "obstacle": "obj_hd_honeycomb"
   }
  ],
  "safe": [
   {
    "x": 4,
    "y": 36
   }
  ],
  "spawns": []
 },
 "NI1": {
  "name": "菁桐車站站房",
  "type": "interior",
  "kind": "interior",
  "level": 3,
  "bgm": "c02_jingtong",
  "battle_bg": "grass",
  "tileset": "field",
  "light": "v3",
  "view": "正面",
  "real_ref": "菁桐車站（平溪線終點站；木造站房；直轄市定古蹟）（來源待覆核，見地標查證表）",
  "blockout": true,
  "draft": true,
  "grid": [
   "########################",
   "########################",
   "########################",
   "#KKKKKKKKKKKKccKKKKKKKK#",
   "#KKKKKKKKKcccccccccKKKK#",
   "#KKKKKKKKKccccccccccccc#",
   "#KKKccccccccKKccccccccc#",
   "#KKKccccccccKKccKKKKKKK#",
   "#KKKKKKKKKccKKccKKKKKKK#",
   "#KKKKKKKKKccccccccccccc#",
   "#cccccccccccccccccccccc#",
   "#ccccccccccccKKKKKKKKKK#",
   "#KccKKKKKKcccKKKKKKKKKK#",
   "#KccKKKKKKccccKKKKKcccc#",
   "#cccccccccccccccccKKcKK#",
   "#cccccccccccccccccKKUKK#",
   "#ccKKKKKKKKccKcccccccKK#",
   "#ccKKKKKKKK==KcccccccKK#",
   "###########==###########",
   "###########==###########"
  ],
  "start": {
   "x": 11,
   "y": 18
  },
  "light_baked": true,
  "places": [
   {
    "name": "售票口",
    "x": 4,
    "y": 3,
    "w": 6,
    "h": 3
   }
  ],
  "exits": [
   {
    "x": 11,
    "y": 19,
    "to": "N04",
    "tx": 55,
    "ty": 20
   },
   {
    "x": 12,
    "y": 19,
    "to": "N04",
    "tx": 56,
    "ty": 20
   }
  ],
  "npcs": [
   {
    "id": "c02_jt_staff",
    "x": 7,
    "y": 6,
    "sprite": "npc_c02_jt_staff",
    "name": "站務員阿伯（證人 1；M1、M5 委託人）",
    "dialog": "D_C02_DRAFT_NPC_c02_jt_staff",
    "quest": null,
    "quests": [],
    "station": "菁桐站",
    "mrt_stations": [
     {
      "map": "N01",
      "name": "板橋",
      "tx": 31,
      "ty": 11,
      "draft_requires": "Q4_C02_M1 接下",
      "requires": {
       "any": [
        {
         "quest": "Q4_C02_M1",
         "status": "active"
        },
        {
         "quest": "Q4_C02_M1"
        }
       ]
      }
     },
     {
      "map": "N03",
      "name": "鶯歌",
      "tx": 8,
      "ty": 9
     },
     {
      "map": "N02",
      "name": "淡水",
      "tx": 60,
      "ty": 11
     },
     {
      "map": "N05",
      "name": "九份",
      "tx": 3,
      "ty": 13
     },
     {
      "map": "WL1",
      "name": "烏來",
      "tx": 24,
      "ty": 34,
      "draft_requires": "Q4_C02_S9 接下",
      "requires": {
       "any": [
        {
         "quest": "Q4_C02_S9",
         "status": "active"
        },
        {
         "quest": "Q4_C02_S9"
        }
       ]
      }
     }
    ]
   }
  ],
  "chests": [
   {
    "id": "C_NI1_1",
    "x": 2,
    "y": 15,
    "kind": "normal",
    "subject": "國語",
    "level": 2,
    "reward": {
     "gold": 0,
     "item": "c02_detox"
    },
    "node": "國語-1021"
   }
  ],
  "notes": [
   {
    "x": 5,
    "y": 5,
    "label": "售票口",
    "kind": "landmark",
    "dialog": "D_C02_DRAFT_NOTE_NI1_4_6",
    "sign": false
   },
   {
    "x": 17,
    "y": 4,
    "label": "老時刻表",
    "kind": "landmark",
    "dialog": "D_C02_DRAFT_NOTE_NI1_17_4",
    "sign": false,
    "block": false
   },
   {
    "x": 8,
    "y": 9,
    "label": "木造候車椅",
    "kind": "landmark",
    "dialog": "D_C02_DRAFT_NOTE_NI1_10_9",
    "sign": false
   }
  ],
  "hidden": [
   {
    "id": "HD_C02_NI1_1",
    "name": "售票房後的小儲物間",
    "at": {
     "x": 20,
     "y": 15
    },
    "cells": [
     [
      20,
      15
     ]
    ],
    "area": [
     19,
     13,
     4,
     1
    ],
    "trigger": "調查 (20,16) 前面的小木門縫",
    "chests": [],
    "obstacle": "obj_hd_door_NI1",
    "content": "隱藏知識卡：菁桐站名由來",
    "dialog": "D_C02_CARD_HID_JINGTONG_NAME",
    "card": "D_C02_CARD_HID_JINGTONG_NAME",
    "dialog_again": "D_C02_CARD_HID_JINGTONG_NAME"
   }
  ],
  "safe": [],
  "spawns": []
 },
 "NI2": {
  "name": "鶯歌窯場（學徒工作室）",
  "type": "interior",
  "kind": "interior",
  "level": 3,
  "bgm": "town",
  "battle_bg": "grass",
  "tileset": "field",
  "light": "v1",
  "view": "正面",
  "real_ref": "虛構工作室（靈感：鶯歌陶瓷產業）",
  "blockout": true,
  "draft": true,
  "grid": [
   "########################",
   "########################",
   "##############**########",
   "#*#######cccccKccKccKKK#",
   "#*##K..#ccccccKccKccKKK#",
   "#cccccccccccccKccKccKKK#",
   "#cccKKcccccccccccccKKKK#",
   "#cccKKcccccccccccccKKKK#",
   "#cccccccKKKKKKKKccccccc#",
   "#KccccccKKKKKKKKccccccc#",
   "#Kccccccccccccccccc#####",
   "#ccKKKKccccccccKKKccUcc#",
   "#cccccccccccccccccc#####",
   "#cccccccccccccccccccccc#",
   "#cccKKKKKc====KKKKKcccc#",
   "##########====##########",
   "##########====##########"
  ],
  "start": {
   "x": 11,
   "y": 15
  },
  "draft_name": "鶯歌窯場（學徒工作室，虛構）",
  "places": [
   {
    "name": "拉坯機",
    "x": 4,
    "y": 6,
    "w": 2,
    "h": 2
   }
  ],
  "exits": [
   {
    "x": 10,
    "y": 16,
    "to": "N03",
    "tx": 14,
    "ty": 28
   },
   {
    "x": 11,
    "y": 16,
    "to": "N03",
    "tx": 14,
    "ty": 28
   },
   {
    "x": 12,
    "y": 16,
    "to": "N03",
    "tx": 15,
    "ty": 28
   },
   {
    "x": 13,
    "y": 16,
    "to": "N03",
    "tx": 15,
    "ty": 28
   }
  ],
  "npcs": [
   {
    "id": "c02_apprentice",
    "x": 7,
    "y": 8,
    "sprite": "npc_c02_apprentice",
    "name": "小陶（M2）",
    "dialog": "D_C02_DRAFT_NPC_c02_apprentice",
    "quest": null,
    "quests": []
   },
   {
    "id": "c02_potter",
    "x": 16,
    "y": 8,
    "sprite": "npc_c02_potter",
    "name": "陶師傅",
    "dialog": "D_C02_DRAFT_NPC_c02_potter",
    "quest": null,
    "quests": []
   }
  ],
  "chests": [
   {
    "id": "C_NI2_1",
    "x": 2,
    "y": 13,
    "kind": "normal",
    "subject": "數學",
    "level": 2,
    "reward": {
     "gold": 0,
     "item": "c02_detox"
    },
    "node": "數學-1020"
   }
  ],
  "notes": [
   {
    "x": 6,
    "y": 6,
    "label": "拉坯機",
    "kind": "landmark",
    "dialog": "D_C02_DRAFT_NOTE_NI2_6_6",
    "sign": false,
    "block": false
   },
   {
    "x": 13,
    "y": 4,
    "label": "晾坯架",
    "kind": "landmark",
    "dialog": "D_C02_DRAFT_NOTE_NI2_13_4",
    "sign": false,
    "block": false
   },
   {
    "x": 8,
    "y": 4,
    "label": "柴窯口",
    "kind": "landmark",
    "dialog": "D_C02_DRAFT_NOTE_NI2_8_4",
    "sign": false,
    "draft_label": "柴窯口（不點火）"
   }
  ],
  "hidden": [
   {
    "id": "HD_C02_NI2_1",
    "name": "柴堆後的小倉庫",
    "at": {
     "x": 20,
     "y": 11
    },
    "cells": [
     [
      20,
      11
     ]
    ],
    "area": [
     21,
     11,
     2,
     1
    ],
    "trigger": "調查 (19,11) 的柴堆",
    "chests": [],
    "obstacle": "obj_hd_crates",
    "content": "隱藏知識卡：拉坯是什麼",
    "dialog": "D_C02_CARD_HID_THROWING",
    "card": "D_C02_CARD_HID_THROWING",
    "dialog_again": "D_C02_CARD_HID_THROWING"
   }
  ],
  "safe": [],
  "spawns": []
 },
 "NI3": {
  "name": "昇平戲院",
  "type": "interior",
  "kind": "interior",
  "level": 3,
  "bgm": "town",
  "battle_bg": "grass",
  "tileset": "field",
  "light": "v1",
  "view": "正面",
  "real_ref": "昇平戲院（黃金博物館；1934 年現址重建）來源同 N05",
  "blockout": true,
  "draft": true,
  "grid": [
   "########################",
   "########################",
   "########################",
   "#ccUccKKKKKKKKKKKKKKKKK#",
   "#KKKccKKKKKKKKKKKKKKKKK#",
   "#KKKccccccccccccccccccc#",
   "#cccccccccccccccccccccc#",
   "#cccKKKKKKccccKKKKKKccc#",
   "#cccccccccccccccccccccc#",
   "#cccccccccccccccccccccc#",
   "#ccKKKKKKKccccKKKKccccc#",
   "#cccccccccccccccccKKKKK#",
   "#ccccccccccccccccccKKKK#",
   "#KKccKKKKKcccccccccKKKK#",
   "#KKcccccccccccKKKccKKKK#",
   "#KKcccccccccccKKKccKKKK#",
   "###########==###########",
   "###########==###########",
   "###########==###########"
  ],
  "start": {
   "x": 11,
   "y": 17
  },
  "light_baked": true,
  "places": [
   {
    "name": "銀幕",
    "x": 6,
    "y": 3,
    "w": 12,
    "h": 2
   }
  ],
  "exits": [
   {
    "x": 11,
    "y": 18,
    "to": "N05",
    "tx": 22,
    "ty": 21
   },
   {
    "x": 12,
    "y": 18,
    "to": "N05",
    "tx": 23,
    "ty": 21
   }
  ],
  "npcs": [
   {
    "id": "c02_jf_usher",
    "x": 18,
    "y": 12,
    "sprite": "npc_c02_jf_usher",
    "name": "放映員伯伯",
    "dialog": "D_C02_DRAFT_NPC_c02_jf_usher",
    "quest": null,
    "quests": []
   }
  ],
  "chests": [
   {
    "id": "C_NI3_1",
    "x": 22,
    "y": 5,
    "kind": "normal",
    "subject": "社會",
    "level": 3,
    "reward": {
     "gold": 5,
     "item": null
    },
    "node": "社會-1021"
   }
  ],
  "notes": [
   {
    "x": 11,
    "y": 4,
    "label": "銀幕",
    "kind": "landmark",
    "dialog": "D_C02_DRAFT_NOTE_NI3_15_5",
    "sign": false
   },
   {
    "x": 9,
    "y": 10,
    "label": "木長椅",
    "kind": "landmark",
    "dialog": "D_C02_DRAFT_NOTE_NI3_13_10",
    "sign": false
   },
   {
    "x": 20,
    "y": 11,
    "label": "放映室窗口",
    "kind": "landmark",
    "dialog": "D_C02_DRAFT_NOTE_NI3_26_15",
    "sign": false
   }
  ],
  "hidden": [
   {
    "id": "HD_C02_NI3_1",
    "name": "海報牆後的小隔間",
    "at": {
     "x": 3,
     "y": 3
    },
    "cells": [
     [
      3,
      3
     ]
    ],
    "area": [
     1,
     3,
     2,
     1
    ],
    "trigger": "調查 (4,3) 旁、海報板後面的舊櫃子",
    "chests": [],
    "obstacle": "obj_hd_ni3_cupboard",
    "content": "隱藏知識卡：戲院的老放映機",
    "dialog": "D_C02_CARD_HID_PROJECTOR",
    "card": "D_C02_CARD_HID_PROJECTOR",
    "dialog_again": "D_C02_CARD_HID_PROJECTOR"
   }
  ],
  "safe": [],
  "spawns": []
 },
 "NI4": {
  "name": "十三行博物館展廳",
  "type": "interior",
  "kind": "interior",
  "level": 3,
  "bgm": "town",
  "battle_bg": "grass",
  "tileset": "field",
  "light": "v1",
  "view": "正面",
  "real_ref": "新北市立十三行博物館 人面陶罐（十三行遺址 1800–500 年前；墓葬出土；高 22.9 公分）https://www.sshm.ntpc.gov.tw/xmdoc/cont?xsmsid=0G246502735024421953&sid=0G246507230461349934 （已開頁核對，2026-11-20）。展廳配置虛構",
  "blockout": true,
  "draft": true,
  "grid": [
   "################################",
   "################################",
   "################################",
   "#KKKKKKKKKKKKKKKKKKKKKKKKKKKKKK#",
   "#KccccccccccccccccccccccccccccK#",
   "#KccccccccccccccccccccccccccccK#",
   "#KccccccccccccKKKKccccKKKcccccK#",
   "#KcccKKKccccccKKKKccccKKKcccccK#",
   "#KKKKKKKKcccccKKKKccccccccccccK#",
   "#KKKKKKKKKKcccccccccccccccccccK#",
   "#KKF,,,,FKKcccccccccccccKKKcccK#",
   "#KKF,,,,FKKccccccccKKKccKKKcccK#",
   "#KKF,,,,FccKKccccccKKKccccccccK#",
   "#KKFFFccFccKKccccccccccccccc####",
   "#cccccccccccccccccccccccccccUcc#",
   "#cccccccccccccccccccKKKKcccc####",
   "#KKKcccKKKccccccccccKKKKccccKKK#",
   "#KKKKKKKKKcccK====KKKKKKKKccKKK#",
   "###############==###############",
   "###############==###############"
  ],
  "start": {
   "x": 15,
   "y": 18
  },
  "draft_name": "十三行博物館展廳（虛構化）",
  "places": [
   {
    "name": "人面陶罐展櫃",
    "x": 14,
    "y": 6,
    "w": 4,
    "h": 2
   }
  ],
  "exits": [
   {
    "x": 15,
    "y": 19,
    "to": "N02",
    "tx": 47,
    "ty": 42
   },
   {
    "x": 16,
    "y": 19,
    "to": "N02",
    "tx": 48,
    "ty": 42
   }
  ],
  "npcs": [
   {
    "id": "c02_shl_guide",
    "x": 20,
    "y": 8,
    "sprite": "npc_c02_shl_guide",
    "name": "解說員姊姊（S2）",
    "dialog": "D_C02_DRAFT_NPC_c02_shl_guide",
    "quest": null,
    "quests": []
   }
  ],
  "chests": [
   {
    "id": "C_NI4_1",
    "x": 29,
    "y": 6,
    "kind": "normal",
    "subject": "英語",
    "level": 2,
    "reward": {
     "gold": 0,
     "item": "c02_ticket"
    }
   }
  ],
  "notes": [
   {
    "x": 13,
    "y": 8,
    "label": "人面陶罐展櫃",
    "kind": "landmark",
    "dialog": "D_C02_DRAFT_NOTE_NI4_13_8",
    "sign": false,
    "draft_label": "人面陶罐展櫃（看板）"
   },
   {
    "x": 10,
    "y": 4,
    "label": "陶片壁櫃",
    "kind": "landmark",
    "dialog": "D_C02_DRAFT_NOTE_NI4_10_4",
    "sign": false
   },
   {
    "x": 5,
    "y": 14,
    "label": "考古探坑模型",
    "kind": "landmark",
    "dialog": "D_C02_DRAFT_NOTE_NI4_5_14",
    "sign": false
   }
  ],
  "hidden": [
   {
    "id": "HD_C02_NI4_1",
    "name": "展板後的小角落",
    "at": {
     "x": 28,
     "y": 14
    },
    "cells": [
     [
      28,
      14
     ]
    ],
    "area": [
     29,
     14,
     2,
     1
    ],
    "trigger": "調查 (27,14) 展板邊緣",
    "chests": [],
    "obstacle": "obj_hd_panel_ni4",
    "content": "隱藏知識卡：十三行人會煉鐵",
    "dialog": "D_C02_CARD_HID_IRON",
    "card": "D_C02_CARD_HID_IRON",
    "dialog_again": "D_C02_CARD_HID_IRON"
   }
  ],
  "safe": [],
  "spawns": []
 },
 "ND1": {
  "name": "石底煤礦坑 第 1 層",
  "type": "dungeon",
  "kind": "dungeon",
  "level": 3,
  "bgm": "c02_mine",
  "battle_bg": "grass",
  "tileset": "field",
  "light": "v3",
  "view": "俯視",
  "real_ref": "虛構坑道（靈感：菁桐的石底煤礦與運煤台車；真的石底大斜坑沒有開放，不照抄）",
  "blockout": true,
  "draft": true,
  "grid": [
   "########################################################",
   "########################################################",
   "##........#####........#########################SS######",
   "##........#####.......##########################..######",
   "##........########..############################..######",
   "##........########..############################..######",
   "##........########..##########################.......###",
   "##........########..##########################........##",
   "##........########..########################..........##",
   "##........######......####....####..########..........##",
   "##........####........##........##..########..........##",
   "##........####..........................####.........###",
   "##...................................................###",
   "##....................................................##",
   "##........####..........................####..........##",
   "##........####........###.......###......###..........##",
   "##........####......#####.......###......###..........##",
   "####......#################..#########*#######........##",
   "####...####################..#################......####",
   "##.....####################..#####################..####",
   "##.....####################..###########################",
   "#......###############..........########################",
   "#......#############................####################",
   "###*################................####################",
   "####################................####################",
   "####################................####################",
   "######################............######################",
   "########################..........######################",
   "###########################..###########################",
   "###########################..###########################",
   "###########################..###########################",
   "###########################..###########..##....########",
   "###########################..###########........########",
   "###########################..###########........########",
   "########################......##########........########",
   "##############.#######............######........########",
   "##############.....###..........................########",
   "##############.....UUU..........................########",
   "##############....#######.........######...##...########",
   "#########################.......########################",
   "###########################..###########################",
   "###########################..###########################"
  ],
  "start": {
   "x": 27,
   "y": 39
  },
  "light_baked": true,
  "obj_art": "mine",
  "no_minimap": true,
  "places": [
   {
    "name": "入口大廳",
    "x": 22,
    "y": 34,
    "w": 12,
    "h": 6
   },
   {
    "name": "教學室 A",
    "x": 20,
    "y": 21,
    "w": 16,
    "h": 7
   },
   {
    "name": "轉轍大廳",
    "x": 14,
    "y": 9,
    "w": 26,
    "h": 8
   },
   {
    "name": "西廳",
    "x": 2,
    "y": 5,
    "w": 6,
    "h": 18
   },
   {
    "name": "丘陵死巷",
    "x": 15,
    "y": 2,
    "w": 8,
    "h": 2
   },
   {
    "name": "教學室 B",
    "x": 44,
    "y": 6,
    "w": 10,
    "h": 14
   },
   {
    "name": "廢棄採煤面（岔路①）",
    "x": 40,
    "y": 31,
    "w": 8,
    "h": 8
   }
  ],
  "exits": [
   {
    "x": 27,
    "y": 41,
    "label": "礦坑口",
    "to": "N04",
    "tx": 9,
    "ty": 12
   },
   {
    "x": 28,
    "y": 41,
    "label": "礦坑口",
    "to": "N04",
    "tx": 10,
    "ty": 12
   },
   {
    "x": 48,
    "y": 2,
    "label": "往第 2 層的斜坡",
    "to": "ND2",
    "tx": 39,
    "ty": 3,
    "teleport": true
   },
   {
    "x": 49,
    "y": 2,
    "label": "往第 2 層的斜坡",
    "to": "ND2",
    "tx": 40,
    "ty": 3,
    "teleport": true
   }
  ],
  "npcs": [],
  "chests": [
   {
    "id": "C_ND1_1",
    "x": 3,
    "y": 21,
    "kind": "normal",
    "subject": "自然",
    "level": 3,
    "reward": {
     "gold": 0,
     "item": "herb"
    },
    "node": "自然-1013"
   },
   {
    "id": "C_ND1_K",
    "x": 53,
    "y": 7,
    "kind": "puzzle",
    "subject": null,
    "level": 3,
    "reward": {
     "gold": 0,
     "item": "c02_meibu"
    }
   },
   {
    "id": "C_ND1_P",
    "x": 22,
    "y": 2,
    "kind": "prank",
    "subject": null,
    "level": null,
    "reward": {
     "gold": 0,
     "item": null
    },
    "joke": "JOKE_C02_2"
   },
   {
    "id": "C_ND1_H",
    "x": 14,
    "y": 35,
    "kind": "hidden",
    "subject": "社會",
    "level": 3,
    "reward": {
     "gold": 12,
     "item": null
    },
    "node": "社會-1021"
   }
  ],
  "draft_bosses": [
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
    "elite": true,
    "note": "西廳固定位置（帶 1 隻煤灰蟲；可選）",
    "arena": [
     2,
     2,
     8,
     15
    ]
   }
  ],
  "notes": [
   {
    "x": 26,
    "y": 28,
    "label": "推車規則看板",
    "kind": "investigate",
    "dialog": "D_C02_DRAFT_NOTE_ND1_26_28",
    "draft_label": "推車規則看板（教學室 A 入口左側牆上）"
   },
   {
    "x": 26,
    "y": 9,
    "label": "老礦工的筆記",
    "kind": "investigate",
    "dialog": "D_C02_DRAFT_NOTE_ND1_26_9",
    "sign": false,
    "draft_label": "老礦工的筆記（地形看板）"
   },
   {
    "x": 27,
    "y": 13,
    "label": "轉轍拉桿",
    "kind": "investigate",
    "dialog": "D_C02_DRAFT_NOTE_ND1_27_13",
    "draft_label": "轉轍拉桿（平原／丘陵／山地）"
   },
   {
    "x": 29,
    "y": 29,
    "label": "重來拉桿",
    "kind": "investigate",
    "dialog": "D_C02_DRAFT_NOTE_ND1_29_29",
    "draft_label": "重來拉桿 A（入口右側牆上）"
   },
   {
    "x": 43,
    "y": 14,
    "label": "重來拉桿",
    "kind": "investigate",
    "dialog": "D_C02_DRAFT_NOTE_ND1_43_14",
    "draft_label": "重來拉桿 B（坑道口牆上）"
   },
   {
    "x": 26,
    "y": 33,
    "label": "掛綠色礦燈的坑道口",
    "kind": "investigate",
    "dialog": "D_C02_DRAFT_NOTE_ND1_26_33",
    "sign": false,
    "draft_label": "環境記號：往北坑道口掛綠色礦燈＋白色粉筆箭頭（主線）"
   },
   {
    "x": 34,
    "y": 35,
    "label": "掛紅色礦燈的坑道口",
    "kind": "investigate",
    "dialog": "D_C02_DRAFT_NOTE_ND1_34_35",
    "sign": false,
    "draft_label": "環境記號：往東坑道口掛紅色礦燈、地上鏽紅色舊鐵軌（死路）"
   }
  ],
  "hidden": [
   {
    "id": "HD_C02_ND1_1",
    "name": "塌方後的小室",
    "at": {
     "x": 21,
     "y": 37
    },
    "cells": [
     [
      19,
      37
     ],
     [
      20,
      37
     ],
     [
      21,
      37
     ]
    ],
    "area": [
     14,
     35,
     5,
     4
    ],
    "trigger": "調查入口大廳西牆的裂縫 (22,37)；U 格 x19–21, y37",
    "chests": [
     "C_ND1_H"
    ],
    "covers": [
     "obj_hd_cover_ND1_0",
     "obj_hd_cover_ND1_1",
     "obj_hd_cover_ND1_2"
    ]
   }
  ],
  "puzzles": [
   {
    "id": "PZ_C02_A",
    "hint": "PZA",
    "hint_prefix": "D_C02_HINT_",
    "requires": {
     "all": [
      {
       "active": "Q4_C02_M4"
      }
     ]
    }
   },
   {
    "id": "SW_C02_TERRAIN",
    "hint": "SW",
    "hint_prefix": "D_C02_HINT_",
    "requires": {
     "all": [
      {
       "active": "Q4_C02_M4"
      },
      {
       "flag": "PZ_C02_A"
      },
      {
       "not": {
        "var": "sw_c02_terrain",
        "eq": 3
       }
      },
      {
       "not": {
        "flag": "PZ_C02_B"
       }
      }
     ]
    }
   },
   {
    "id": "PZ_C02_B",
    "hint": "PZB",
    "hint_prefix": "D_C02_HINT_",
    "requires": {
     "all": [
      {
       "active": "Q4_C02_M4"
      },
      {
       "var": "sw_c02_terrain",
       "eq": 3
      }
     ]
    }
   }
  ],
  "safe": [],
  "rests": [
   {
    "x": 32,
    "y": 36,
    "label": "入口休息點"
   },
   {
    "x": 38,
    "y": 15,
    "label": "轉轍大廳休息點"
   }
  ],
  "spawns": [],
  "pushPuzzles": [
   {
    "id": "PZ_C02_A",
    "flag": "PZ_C02_A",
    "area": [
     20,
     21,
     16,
     7
    ],
    "blocks": [
     {
      "id": "cart_A1",
      "x": 23,
      "y": 24
     }
    ],
    "targets": [
     [
      32,
      24
     ]
    ],
    "feedback": [],
    "no_block": [
     [
      27,
      27
     ],
     [
      28,
      27
     ],
     [
      27,
      21
     ],
     [
      28,
      21
     ],
     [
      44,
      12
     ],
     [
      44,
      13
     ],
     [
      48,
      6
     ],
     [
      49,
      6
     ]
    ],
    "opens": [],
    "reset": [
     29,
     29
    ],
    "press": null,
    "dialogs": {},
    "entry": [
     27,
     27
    ],
    "opens_label": "教學室 A 北門",
    "stuck_after": 18,
    "min_pushes": 9
   },
   {
    "id": "PZ_C02_B",
    "flag": "PZ_C02_B",
    "area": [
     44,
     6,
     10,
     14
    ],
    "blocks": [
     {
      "id": "cart_B1",
      "x": 47,
      "y": 15
     }
    ],
    "targets": [
     [
      51,
      9
     ]
    ],
    "feedback": [],
    "no_block": [
     [
      27,
      27
     ],
     [
      28,
      27
     ],
     [
      27,
      21
     ],
     [
      28,
      21
     ],
     [
      44,
      12
     ],
     [
      44,
      13
     ],
     [
      48,
      6
     ],
     [
      49,
      6
     ]
    ],
    "opens": [],
    "reset": [
     43,
     14
    ],
    "press": null,
    "dialogs": {},
    "entry": [
     44,
     12
    ],
    "opens_label": "教學室 B 北門",
    "stuck_after": 20,
    "min_pushes": 10
   }
  ],
  "switches": [
   {
    "id": "SW_C02_TERRAIN",
    "x": 27,
    "y": 13,
    "var": "sw_c02_terrain",
    "label": "轉轍拉桿",
    "stages": [
     {
      "name": "平原",
      "key": "SW_C02_PLAIN",
      "cells": [
       [
        13,
        12
       ],
       [
        13,
        13
       ]
      ]
     },
     {
      "name": "丘陵",
      "key": "SW_C02_HILL",
      "cells": [
       [
        18,
        8
       ],
       [
        19,
        8
       ]
      ]
     },
     {
      "name": "山地",
      "key": "SW_C02_MOUNTAIN",
      "cells": [
       [
        40,
        12
       ],
       [
        40,
        13
       ]
      ]
     }
    ],
    "requires": {
     "flag": "PZ_C02_A"
    }
   }
  ],
  "gates": [
   {
    "x": 27,
    "y": 20,
    "label": "教學室 A 北門",
    "open": {
     "flag": "PZ_C02_A"
    },
    "draft_quest": "PZ_C02_A",
    "kind": "mine",
    "open_hide": true,
    "art_closed": "gate_nd1_front_l_closed",
    "dialog": "D_C02_GATE_ND1_CART",
    "draft_label": "教學室 A 北門（壓力板亮＝開）"
   },
   {
    "x": 28,
    "y": 20,
    "label": "教學室 A 北門",
    "open": {
     "flag": "PZ_C02_A"
    },
    "draft_quest": "PZ_C02_A",
    "kind": "mine",
    "open_hide": true,
    "art_closed": "gate_nd1_front_r_closed",
    "dialog": "D_C02_GATE_ND1_CART"
   },
   {
    "x": 18,
    "y": 8,
    "label": "丘陵坑道柵",
    "open": {
     "var": "sw_c02_terrain",
     "eq": 2
    },
    "draft_quest": "SW_C02_HILL",
    "kind": "mine",
    "open_hide": true,
    "art_closed": "gate_nd1_front_l_closed",
    "dialog": "D_C02_GATE_ND1_SWITCH",
    "draft_label": "丘陵坑道柵（轉轍拉桿在「丘陵」時開）"
   },
   {
    "x": 19,
    "y": 8,
    "label": "丘陵坑道柵",
    "open": {
     "var": "sw_c02_terrain",
     "eq": 2
    },
    "draft_quest": "SW_C02_HILL",
    "kind": "mine",
    "open_hide": true,
    "art_closed": "gate_nd1_front_r_closed",
    "dialog": "D_C02_GATE_ND1_SWITCH"
   },
   {
    "x": 13,
    "y": 12,
    "label": "平原坑道柵",
    "open": {
     "var": "sw_c02_terrain",
     "eq": 1
    },
    "draft_quest": "SW_C02_PLAIN",
    "kind": "mine",
    "open_hide": true,
    "art_closed": "gate_nd1_side_top_closed",
    "dialog": "D_C02_GATE_ND1_SWITCH",
    "draft_label": "平原坑道柵（拉桿在「平原」時開）"
   },
   {
    "x": 13,
    "y": 13,
    "label": "平原坑道柵",
    "open": {
     "var": "sw_c02_terrain",
     "eq": 1
    },
    "draft_quest": "SW_C02_PLAIN",
    "kind": "mine",
    "open_hide": true,
    "art_closed": "gate_nd1_side_bottom_closed",
    "dialog": "D_C02_GATE_ND1_SWITCH"
   },
   {
    "x": 40,
    "y": 12,
    "label": "山地坑道柵",
    "open": {
     "var": "sw_c02_terrain",
     "eq": 3
    },
    "draft_quest": "SW_C02_MOUNTAIN",
    "kind": "mine",
    "open_hide": true,
    "art_closed": "gate_nd1_side_top_closed",
    "dialog": "D_C02_GATE_ND1_SWITCH",
    "draft_label": "山地坑道柵（拉桿在「山地」時開；正解）"
   },
   {
    "x": 40,
    "y": 13,
    "label": "山地坑道柵",
    "open": {
     "var": "sw_c02_terrain",
     "eq": 3
    },
    "draft_quest": "SW_C02_MOUNTAIN",
    "kind": "mine",
    "open_hide": true,
    "art_closed": "gate_nd1_side_bottom_closed",
    "dialog": "D_C02_GATE_ND1_SWITCH"
   },
   {
    "x": 48,
    "y": 5,
    "label": "教學室 B 北門",
    "open": {
     "flag": "PZ_C02_B"
    },
    "draft_quest": "PZ_C02_B",
    "kind": "mine",
    "open_hide": true,
    "art_closed": "gate_nd1_front_l_closed",
    "dialog": "D_C02_GATE_ND1_CART",
    "draft_label": "教學室 B 北門（壓力板亮＝開）"
   },
   {
    "x": 49,
    "y": 5,
    "label": "教學室 B 北門",
    "open": {
     "flag": "PZ_C02_B"
    },
    "draft_quest": "PZ_C02_B",
    "kind": "mine",
    "open_hide": true,
    "art_closed": "gate_nd1_front_r_closed",
    "dialog": "D_C02_GATE_ND1_CART"
   }
  ]
 },
 "ND2": {
  "name": "石底煤礦坑 第 2 層（最深處）",
  "type": "dungeon",
  "kind": "dungeon",
  "level": 3,
  "bgm": "c02_mine",
  "battle_bg": "grass",
  "tileset": "field",
  "light": "v3",
  "view": "俯視",
  "real_ref": "虛構",
  "blockout": true,
  "draft": true,
  "grid": [
   "################################################",
   "###################*############################",
   "#################.......##########..K..SS.KKKK##",
   "#################.......##########........KKKK##",
   "##################..K..............K..........##",
   "##################..K..............K..........##",
   "##################......##########.............#",
   "##################...KKK##########.......KKK...#",
   "#######################################..###*###",
   "#######################################..#######",
   "#######################################..#######",
   "#######################################..#######",
   "#######################################..#######",
   "###########*###########################..#######",
   "#########.....K...K...K...K...K...K.......K..###",
   "#########....................................###",
   "###########.........................K........###",
   "###########.......##................K.....KKK###",
   "..................##.....................KKKK###",
   "................................KKK......K...###",
   "##########......................KKK......K...###",
   "##########..............##...................###",
   "##########...........................K....KKK###",
   "##########...........................K....KKK###",
   "##########....K.........K........KKK.........###",
   "#####################U#########..............###",
   "#####################U#########KK............###",
   "#####################U#########KK............###",
   "#####################U##################..######",
   "##################KK....KK##########..........##",
   "##################........##########..........##",
   "##################........##########..........##",
   "####################################..........##",
   "####################################KK........##",
   "################################################",
   "################################################"
  ],
  "start": {
   "x": 39,
   "y": 3
  },
  "light_baked": true,
  "lit_when": {
   "boss": "c02_mb_blower"
  },
  "obj_art": "mine",
  "no_minimap": true,
  "places": [
   {
    "name": "斜坡落點",
    "x": 34,
    "y": 2,
    "w": 12,
    "h": 6
   },
   {
    "name": "推礦車大廳",
    "x": 10,
    "y": 14,
    "w": 21,
    "h": 11
   },
   {
    "name": "東側坑道",
    "x": 31,
    "y": 14,
    "w": 14,
    "h": 14
   },
   {
    "name": "暗門小室",
    "x": 18,
    "y": 29,
    "w": 8,
    "h": 4
   },
   {
    "name": "舊工具間（岔路②）",
    "x": 18,
    "y": 2,
    "w": 6,
    "h": 6
   },
   {
    "name": "積水坑（岔路③）",
    "x": 36,
    "y": 29,
    "w": 10,
    "h": 6
   }
  ],
  "exits": [
   {
    "x": 39,
    "y": 2,
    "label": "回第 1 層（斜坡）",
    "to": "ND1",
    "tx": 48,
    "ty": 3,
    "teleport": true
   },
   {
    "x": 40,
    "y": 2,
    "label": "回第 1 層（斜坡）",
    "to": "ND1",
    "tx": 49,
    "ty": 3,
    "teleport": true
   },
   {
    "x": 0,
    "y": 18,
    "label": "出口鐵門（捷徑）",
    "to": "N04",
    "tx": 16,
    "ty": 12,
    "draft_requires": "ND2_exit_lever",
    "requires": {
     "flag": "ND2_exit_lever"
    },
    "locked_dialog": "D_C02_LOCK_ND2_EXIT"
   },
   {
    "x": 0,
    "y": 19,
    "label": "出口鐵門（捷徑）",
    "to": "N04",
    "tx": 17,
    "ty": 12,
    "draft_requires": "ND2_exit_lever",
    "requires": {
     "flag": "ND2_exit_lever"
    },
    "locked_dialog": "D_C02_LOCK_ND2_EXIT"
   }
  ],
  "npcs": [],
  "chests": [
   {
    "id": "C_ND2_1",
    "x": 19,
    "y": 3,
    "kind": "normal",
    "subject": "數學",
    "level": 3,
    "reward": {
     "gold": 5,
     "item": null
    },
    "node": "數學-1020"
   },
   {
    "id": "C_ND2_K",
    "x": 11,
    "y": 15,
    "kind": "puzzle",
    "subject": null,
    "level": 3,
    "reward": {
     "gold": 26,
     "item": null
    }
   },
   {
    "id": "C_ND2_H",
    "x": 25,
    "y": 31,
    "kind": "hidden",
    "subject": "英語",
    "level": 3,
    "reward": {
     "gold": 0,
     "item": "c02_smoke"
    }
   }
  ],
  "draft_bosses": [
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
    "quest": "Q4_C02_M4",
    "note": "迷宮小頭目呼呼號（擋在往大廳的坑道）",
    "arena": [
     39,
     8,
     2,
     6
    ]
   }
  ],
  "notes": [
   {
    "x": 31,
    "y": 21,
    "label": "推車規則看板＋煤車路線圖",
    "kind": "investigate",
    "dialog": "D_C02_DRAFT_NOTE_ND2_31_21"
   },
   {
    "x": 31,
    "y": 16,
    "label": "重來拉桿",
    "kind": "investigate",
    "dialog": "D_C02_DRAFT_NOTE_ND2_31_16",
    "draft_label": "重來拉桿（三台礦車回原位）"
   },
   {
    "x": 8,
    "y": 17,
    "label": "出口鐵門拉桿",
    "kind": "investigate",
    "dialog": "D_C02_DRAFT_NOTE_ND2_8_17",
    "draft_label": "出口鐵門拉桿（捷徑）"
   },
   {
    "x": 22,
    "y": 25,
    "label": "有煤灰手印的淺色牆",
    "kind": "investigate",
    "dialog": "D_C02_DRAFT_NOTE_ND2_22_25",
    "sign": false,
    "cards": [
     "D_C02_ND2_CRACK_HINT"
    ],
    "draft_label": "有煤灰手印的淺色牆（暗門）"
   },
   {
    "x": 38,
    "y": 8,
    "label": "地上有黃色軌道的坑道",
    "kind": "investigate",
    "dialog": "D_C02_DRAFT_NOTE_ND2_38_8",
    "sign": false,
    "draft_label": "環境記號：往南坑道地上是黃色礦車軌、牆上刻三道刻痕（主線，往大廳）"
   },
   {
    "x": 33,
    "y": 3,
    "label": "地上有藍色軌道的坑道",
    "kind": "investigate",
    "dialog": "D_C02_DRAFT_NOTE_ND2_33_3",
    "sign": false,
    "draft_label": "環境記號：往西坑道地上是藍色礦車軌、牆上刻一個圓圈（工具間）"
   },
   {
    "x": 39,
    "y": 28,
    "label": "滴水的小坑道口",
    "kind": "investigate",
    "dialog": "D_C02_DRAFT_NOTE_ND2_39_28",
    "draft_label": "環境記號：往南小坑道口滴水、掛藍色礦燈（積水坑，死路）"
   }
  ],
  "props": [
   {
    "x": 4,
    "y": 17,
    "off": [
     -15,
     3
    ],
    "art": "obj_nd2_loco_cloth",
    "when": {
     "not": {
      "flag": "_dlg:D_C02_ND2_LOCO"
     }
    },
    "see": true
   },
   {
    "x": 4,
    "y": 17,
    "off": [
     -15,
     3
    ],
    "art": "obj_nd2_clothpile",
    "when": {
     "flag": "_dlg:D_C02_ND2_LOCO"
    },
    "see": true
   }
  ],
  "hidden": [
   {
    "id": "HD_C02_ND2_1",
    "name": "暗門後的小室",
    "at": {
     "x": 21,
     "y": 25
    },
    "cells": [
     [
      21,
      25
     ],
     [
      21,
      26
     ],
     [
      21,
      27
     ],
     [
      21,
      28
     ]
    ],
    "area": [
     18,
     29,
     8,
     4
    ],
    "trigger": "調查大廳南牆有煤灰手印的淺色牆 (22,25)，旁邊 (21,25) 的牆縫可以鑽；U 通道 x21, y25–28",
    "chests": [
     "C_ND2_H"
    ],
    "covers": [
     "obj_hd_cover_ND2_0",
     "obj_hd_cover_ND2_1",
     "obj_hd_cover_ND2_2",
     "obj_hd_cover_ND2_3"
    ],
    "covers_lit": [
     "obj_hd_cover_ND2_lit_0",
     "obj_hd_cover_ND2_lit_1",
     "obj_hd_cover_ND2_lit_2",
     "obj_hd_cover_ND2_lit_3"
    ],
    "sparkle_when": {
     "flag": "_dlg:D_C02_DRAFT_NOTE_ND2_22_25"
    }
   }
  ],
  "puzzles": [
   {
    "id": "ND2_exit_lever",
    "type": "lever",
    "x": 8,
    "y": 17,
    "label": "出口鐵門拉桿",
    "dialog_done": "D_C02_DRAFT_NOTE_ND2_8_17"
   }
  ],
  "safe": [],
  "rests": [
   {
    "x": 44,
    "y": 6,
    "label": "休息點"
   }
  ],
  "spawns": [],
  "pushPuzzles": [
   {
    "id": "PZ_C02_MAIN",
    "flag": "PZ_C02_MAIN",
    "area": [
     10,
     14,
     21,
     11
    ],
    "blocks": [
     {
      "id": "cart_M1",
      "x": 14,
      "y": 16
     },
     {
      "id": "cart_M2",
      "x": 22,
      "y": 20
     },
     {
      "id": "cart_M3",
      "x": 27,
      "y": 22
     }
    ],
    "targets": [
     [
      12,
      22
     ],
     [
      22,
      15
     ],
     [
      28,
      16
     ]
    ],
    "feedback": [],
    "no_block": [
     [
      30,
      18
     ],
     [
      30,
      19
     ],
     [
      10,
      18
     ],
     [
      10,
      19
     ]
    ],
    "opens": [],
    "reset": [
     31,
     16
    ],
    "press": null,
    "dialogs": {},
    "entry": [
     30,
     18
    ],
    "opens_label": "出口鐵門內柵＋機關寶箱＋文物線索",
    "stuck_cells": [
     [
      10,
      14
     ],
     [
      11,
      14
     ],
     [
      12,
      14
     ],
     [
      13,
      14
     ],
     [
      14,
      14
     ],
     [
      15,
      14
     ],
     [
      16,
      14
     ],
     [
      17,
      14
     ],
     [
      18,
      14
     ],
     [
      19,
      14
     ],
     [
      20,
      14
     ],
     [
      21,
      14
     ],
     [
      22,
      14
     ],
     [
      23,
      14
     ],
     [
      24,
      14
     ],
     [
      25,
      14
     ],
     [
      26,
      14
     ],
     [
      27,
      14
     ],
     [
      28,
      14
     ],
     [
      29,
      14
     ],
     [
      30,
      14
     ],
     [
      10,
      24
     ],
     [
      11,
      24
     ],
     [
      12,
      24
     ],
     [
      13,
      24
     ],
     [
      14,
      24
     ],
     [
      15,
      24
     ],
     [
      16,
      24
     ],
     [
      17,
      24
     ],
     [
      18,
      24
     ],
     [
      19,
      24
     ],
     [
      20,
      24
     ],
     [
      21,
      24
     ],
     [
      22,
      24
     ],
     [
      23,
      24
     ],
     [
      24,
      24
     ],
     [
      25,
      24
     ],
     [
      26,
      24
     ],
     [
      27,
      24
     ],
     [
      28,
      24
     ],
     [
      29,
      24
     ],
     [
      30,
      24
     ],
     [
      10,
      15
     ],
     [
      10,
      16
     ],
     [
      10,
      17
     ],
     [
      10,
      20
     ],
     [
      10,
      21
     ],
     [
      10,
      22
     ],
     [
      10,
      23
     ]
    ],
    "stuck_after": 40,
    "min_pushes": 20,
    "search": false,
    "variants": {
     "easy": {
      "blocks": [
       {
        "id": "cart_M2",
        "x": 22,
        "y": 20
       },
       {
        "id": "cart_M3",
        "x": 27,
        "y": 22
       }
      ],
      "targets": [
       [
        22,
        15
       ],
       [
        28,
        16
       ]
      ],
      "min_pushes": 12,
      "stuck_after": 24
     }
    }
   }
  ],
  "gates": [
   {
    "x": 9,
    "y": 18,
    "label": "出口鐵門內柵",
    "open": {
     "flag": "PZ_C02_MAIN"
    },
    "draft_quest": "PZ_C02_MAIN",
    "kind": "mine",
    "open_hide": true,
    "art_closed": "gate_nd2_bars_top_closed",
    "dialog": "D_C02_GATE_ND2_INNER",
    "draft_label": "出口鐵門內柵（三板全亮後可拉拉桿打開）"
   },
   {
    "x": 9,
    "y": 19,
    "label": "出口鐵門內柵",
    "open": {
     "flag": "PZ_C02_MAIN"
    },
    "draft_quest": "PZ_C02_MAIN",
    "kind": "mine",
    "open_hide": true,
    "art_closed": "gate_nd2_bars_bottom_closed",
    "dialog": "D_C02_GATE_ND2_INNER"
   }
  ]
 },
 "WL1": {
  "name": "烏來獵徑・獵寮與岔路",
  "type": "dungeon",
  "kind": "dungeon",
  "level": 3,
  "bgm": "maze",
  "battle_bg": "grass",
  "tileset": "field",
  "light": "v1",
  "view": "俯視",
  "real_ref": "烏來區（新北市）山林與溪谷；獵徑虛構；往哈盆方向只當方向，不畫保留區",
  "blockout": true,
  "draft": true,
  "grid": [
   "TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT==TTT",
   "TTTTTTTTTTTTTTTTTTTTTTTT.............TTTTT====TT",
   "TTTTTTTTTTTTTTTTTTTTTTTT.............TTTTT====TT",
   "TTTTTTTTTTTTTTTTTTTTTTTT.............TTTTT====TT",
   "TTTTTTTTTTTTTTTTTTTTTTTT....*****....TTTTT====TT",
   "TTTTTTTTTTTTTTTTTTTTTTTT.............TTTTT====TT",
   "T........TTTTTTTTTTTTTTT.............TTTTT====TT",
   "T........TTTTTTTTTTTTTTT.............TTTTT====TT",
   "T........TTTTTTTTTTTTTTTTTTTT==TTTTTTTTTTT====TT",
   "T........TT=================.....TTTTTTTTT====TT",
   "T........TT=================.....=============TT",
   "T...**...TT=================.....=============TT",
   "T...**...T......============.....=============TT",
   "T...**...=......============.....=========TTTTTT",
   "T...**...=......TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT",
   "T...**...T......TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT",
   "T........T......TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT",
   "T........T===========TTTTTTTTTTTTT...........TTT",
   "T........T===========TTTTTTTTTTTTT...........TTT",
   "T........T===========.......TTTTTT...........TTT",
   "T........T===========.......TTTTTT...........TTT",
   "TTTTTTTTTT===========.......======....***....TTT",
   "TTTTTTTTTT===========.......======....***....TTT",
   "TTTTTTTTTTTTTTTTTTTTT.......TTTTTT....***....TTT",
   "TTTTTTTTTTTTTTTTTTTTT.......TTTTTT...........TTT",
   "TTTTTTTTTTTTTTTTTTTTTTT====TTTTTTT...........TTT",
   "TTTTTTTTTTTTTTTTT..RRRRR........TT...........TTT",
   "TTTTTTTTTTTTTTTTT..RRRRR........TT...........TTT",
   "TTTTTTTTTTTTTTTTT..HHHHH........TTTTTTTTTTTTTTTT",
   "TTTTTTTTTTTTTTTTT...............TTTTTTTTTTTTTTTT",
   "TTTTTTTTTTTTTTTTT...............================",
   "TTTTTTTTTTTTTTTTT...............================",
   "TTTTTTTTTTTTTTTTT...............TTTTTTTTTTTTTTTT",
   "TTTTTTTTTTTTTTTTT...............TTTTTTTTTTTTTTTT",
   "TTTTTTTTTTTTTTTTT...............TTTTTTTTTTTTTTTT",
   "TTTTTTTTTTTTTTTTTTTTTTTT==TTTTTTTTTTTTTTTTTTTTTT"
  ],
  "start": {
   "x": 24,
   "y": 34
  },
  "no_minimap": true,
  "places": [
   {
    "name": "獵寮（安全區）",
    "x": 17,
    "y": 26,
    "w": 15,
    "h": 10
   },
   {
    "name": "F1 岔路",
    "x": 21,
    "y": 19,
    "w": 7,
    "h": 6
   },
   {
    "name": "F2 岔路",
    "x": 10,
    "y": 12,
    "w": 6,
    "h": 5
   },
   {
    "name": "F3 岔路",
    "x": 28,
    "y": 9,
    "w": 5,
    "h": 5
   },
   {
    "name": "F1 錯路空地",
    "x": 34,
    "y": 17,
    "w": 11,
    "h": 11
   },
   {
    "name": "F2 錯路空地",
    "x": 1,
    "y": 6,
    "w": 8,
    "h": 15
   },
   {
    "name": "F3 錯路空地",
    "x": 24,
    "y": 1,
    "w": 13,
    "h": 7
   },
   {
    "name": "上坡路",
    "x": 42,
    "y": 1,
    "w": 4,
    "h": 12
   },
   {
    "name": "下山小路",
    "x": 32,
    "y": 30,
    "w": 16,
    "h": 2
   }
  ],
  "exits": [
   {
    "x": 24,
    "y": 35,
    "label": "公車站（和司機說話選站）",
    "to": "N01",
    "tx": 31,
    "ty": 11,
    "mrt": true,
    "station": "烏來站",
    "mrt_stations": [
     {
      "map": "N01",
      "name": "板橋",
      "tx": 31,
      "ty": 11,
      "draft_requires": "Q4_C02_M1 接下",
      "requires": {
       "any": [
        {
         "quest": "Q4_C02_M1",
         "status": "active"
        },
        {
         "quest": "Q4_C02_M1"
        }
       ]
      }
     },
     {
      "map": "NI1",
      "name": "菁桐",
      "tx": 11,
      "ty": 18,
      "also": [
       "N04"
      ]
     },
     {
      "map": "N03",
      "name": "鶯歌",
      "tx": 8,
      "ty": 9
     },
     {
      "map": "N02",
      "name": "淡水",
      "tx": 60,
      "ty": 11
     },
     {
      "map": "N05",
      "name": "九份",
      "tx": 3,
      "ty": 13
     }
    ]
   },
   {
    "x": 25,
    "y": 35,
    "label": "公車站",
    "to": "N01",
    "tx": 31,
    "ty": 11,
    "mrt": true,
    "station": "烏來站",
    "mrt_stations": [
     {
      "map": "N01",
      "name": "板橋",
      "tx": 31,
      "ty": 11,
      "draft_requires": "Q4_C02_M1 接下",
      "requires": {
       "any": [
        {
         "quest": "Q4_C02_M1",
         "status": "active"
        },
        {
         "quest": "Q4_C02_M1"
        }
       ]
      }
     },
     {
      "map": "NI1",
      "name": "菁桐",
      "tx": 11,
      "ty": 18,
      "also": [
       "N04"
      ]
     },
     {
      "map": "N03",
      "name": "鶯歌",
      "tx": 8,
      "ty": 9
     },
     {
      "map": "N02",
      "name": "淡水",
      "tx": 60,
      "ty": 11
     },
     {
      "map": "N05",
      "name": "九份",
      "tx": 3,
      "ty": 13
     }
    ]
   },
   {
    "x": 43,
    "y": 0,
    "label": "上坡口",
    "to": "WL2",
    "tx": 3,
    "ty": 34
   },
   {
    "x": 44,
    "y": 0,
    "label": "上坡口",
    "to": "WL2",
    "tx": 4,
    "ty": 34
   },
   {
    "x": 47,
    "y": 30,
    "label": "下山小路柵門（捷徑）",
    "to": "WL2",
    "tx": 46,
    "ty": 30,
    "draft_requires": {
     "flag": "GT_C02_WL_SHORTCUT"
    },
    "requires": {
     "flag": "GT_C02_WL_SHORTCUT"
    },
    "locked_dialog": "D_C02_WL_GATE_LOCKED",
    "locked_art": {
     "sprite": "obj_wl1_gate_locked",
     "px": 2236,
     "py": 1362
    }
   },
   {
    "x": 47,
    "y": 31,
    "label": "下山小路柵門（捷徑）",
    "to": "WL2",
    "tx": 46,
    "ty": 31,
    "draft_requires": {
     "flag": "GT_C02_WL_SHORTCUT"
    },
    "requires": {
     "flag": "GT_C02_WL_SHORTCUT"
    },
    "locked_dialog": "D_C02_WL_GATE_LOCKED",
    "locked_art": {
     "sprite": "obj_wl1_gate_locked",
     "px": 2236,
     "py": 1362
    }
   }
  ],
  "npcs": [
   {
    "id": "c02_wl_uncle",
    "x": 22,
    "y": 30,
    "sprite": "npc_c02_wl_uncle",
    "name": "c02_wl_uncle",
    "dialog": "D_C02_DRAFT_NPC_c02_wl_uncle",
    "quest": null,
    "quests": []
   },
   {
    "id": "c02_wl_bus",
    "x": 27,
    "y": 34,
    "sprite": "npc_c02_wl_bus",
    "name": "c02_wl_bus",
    "dialog": "D_C02_DRAFT_NPC_c02_wl_bus",
    "quest": null,
    "quests": [],
    "station": "烏來站",
    "mrt_stations": [
     {
      "map": "NI1",
      "name": "菁桐",
      "tx": 11,
      "ty": 18,
      "also": [
       "N04"
      ]
     },
     {
      "map": "N01",
      "name": "板橋",
      "tx": 31,
      "ty": 11,
      "draft_requires": "Q4_C02_M1 接下",
      "requires": {
       "any": [
        {
         "quest": "Q4_C02_M1",
         "status": "active"
        },
        {
         "quest": "Q4_C02_M1"
        }
       ]
      }
     },
     {
      "map": "N03",
      "name": "鶯歌",
      "tx": 8,
      "ty": 9
     },
     {
      "map": "N02",
      "name": "淡水",
      "tx": 60,
      "ty": 11
     },
     {
      "map": "N05",
      "name": "九份",
      "tx": 3,
      "ty": 13
     }
    ]
   }
  ],
  "chests": [
   {
    "id": "C_WL1_1",
    "x": 1,
    "y": 20,
    "kind": "normal",
    "subject": "社會",
    "level": 2,
    "reward": {
     "gold": 0,
     "item": "c02_detox"
    },
    "node": "社會-1021"
   }
  ],
  "notes": [
   {
    "x": 27,
    "y": 28,
    "label": "規則告示",
    "kind": "investigate",
    "dialog": "D_C02_DRAFT_NOTE_WL1_27_28",
    "draft_label": "規則告示「跟著希利克走」（畫希利克）"
   },
   {
    "x": 24,
    "y": 28,
    "label": "獵寮",
    "kind": "landmark",
    "dialog": "D_C02_DRAFT_NOTE_WL1_21_28",
    "draft_label": "獵寮（地標，門口）"
   },
   {
    "x": 40,
    "y": 22,
    "label": "倒樹上的箭頭",
    "kind": "investigate",
    "dialog": "D_C02_DRAFT_NOTE_WL1_40_22",
    "sign": false,
    "draft_label": "F1 錯路：倒樹上的回程箭頭"
   },
   {
    "x": 5,
    "y": 14,
    "label": "倒樹上的箭頭",
    "kind": "investigate",
    "dialog": "D_C02_DRAFT_NOTE_WL1_5_14",
    "sign": false,
    "draft_label": "F2 錯路：倒樹上的回程箭頭"
   },
   {
    "x": 30,
    "y": 4,
    "label": "倒樹上的箭頭",
    "kind": "investigate",
    "dialog": "D_C02_DRAFT_NOTE_WL1_30_4",
    "sign": false,
    "draft_label": "F3 錯路：倒樹上的回程箭頭"
   },
   {
    "x": 44,
    "y": 17,
    "label": "天燈殘骸",
    "kind": "investigate",
    "dialog": "D_C02_DRAFT_NOTE_WL1_44_17",
    "sign": false,
    "art": "obj_wl_lantern_1",
    "art_off": [
     0,
     -4
    ],
    "block": false,
    "draft_label": "天燈殘骸 1（S10）"
   },
   {
    "x": 1,
    "y": 6,
    "label": "天燈殘骸",
    "kind": "investigate",
    "dialog": "D_C02_DRAFT_NOTE_WL1_1_6",
    "sign": false,
    "art": "obj_wl_lantern_2",
    "art_off": [
     0,
     -4
    ],
    "block": false,
    "draft_label": "天燈殘骸 2（S10）"
   }
  ],
  "safe": [],
  "rests": [
   {
    "x": 26,
    "y": 31,
    "label": "獵寮的長椅"
   }
  ],
  "spawns": []
 },
 "WL2": {
  "name": "烏來獵徑・大石頭",
  "type": "dungeon",
  "kind": "dungeon",
  "level": 3,
  "bgm": "maze",
  "battle_bg": "grass",
  "tileset": "field",
  "light": "v1",
  "view": "俯視",
  "real_ref": "烏來區山林；獵徑、翹翹板空地虛構",
  "blockout": true,
  "draft": true,
  "grid": [
   "TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT",
   "TTTTTTTTTTTTTTTTTTTTTT......TTTTTTTTTTTTTTTTTTTT",
   "TTTTTTTTTTTTTTTTTTTTTT......TTTTTTTTTTTTTTTTTTTT",
   "T.....TT.......TTTTTTT......TTTTTTTTTTTTTTTTTTTT",
   "T.....TT.......TTTTTTT......TTTTTTTTTTTTTTTTTTTT",
   "T.....TT.......TTTTTTT......TTTTTTTTTTTTTTTTTTTT",
   "T.....TT.......TTT#######..######TTTTTTTTTTTTTTT",
   "T*U***.........TTT#######..######TTTTTTTTTTTTTTT",
   "T..............TTT*.....K........TTTTTTTTTTTTTTT",
   "T..............TTT*.....K........TTTTTTTTTTTTTTT",
   "T..............TTT*.....K........TTTTTTTTTTTTTTT",
   "T..............TTT*.....K........TTTTTTTTTTTTTTT",
   "T.....TT.......TTT*.....K........TTTTTTTTTTTTTTT",
   "T.....TT.......TTT*.....K........TTTTTTTTTTTTTTT",
   "T.............TTTT*.....K........TTTTTTTTTTTTTTT",
   "T.........TT..TTTT...............TTTTTTTTTTTTTTT",
   "T.........TT...===...............TTTTTTTTTTTTTTT",
   "T..............===...............TTTTTTTTTTTTTTT",
   "T..............===...............TTTTTTTTTTTTTTT",
   "T..............TTTTTTTTTTT====TTTTTTTTTTTTTTTTTT",
   "T.............TTTTTTTTTTTT====TTTTTTTTTTTTTTTTTT",
   "T=====TTTTTTTTTTTTTTTTTTTT.....................T",
   "T=====TTTTTTTTTTTTTTTTTTTT.....................T",
   "T=====TTTTTTTTTTTTTTTTTTTT.....................T",
   "T=====TTTTTTTTTTTTTTTTTTTT.......TT............T",
   "T=====TTTTTTTTTTTTTTTTTTTT.......TT............T",
   "T=====TTTTTTTTTTTTTTTTTTTT....................FT",
   "T=====TTTTTTTTTTTTTTTTTTTT.............TT.....FT",
   "T.......TTTTTTTTTTTTTTTTTT.............TT.....FT",
   "T.......TTTTTTTTTTTTTTTTTT....................FT",
   "T.......==================.....................=",
   "T.......==================.....................=",
   "T.......==================....................FT",
   "T.......==================....................FT",
   "TTT..TT.TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT",
   "TTT==TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT"
  ],
  "start": {
   "x": 3,
   "y": 34
  },
  "obj_art": "wl2",
  "no_minimap": true,
  "places": [
   {
    "name": "落點",
    "x": 1,
    "y": 28,
    "w": 7,
    "h": 7
   },
   {
    "name": "西邊樹林",
    "x": 1,
    "y": 3,
    "w": 14,
    "h": 18
   },
   {
    "name": "翹翹板空地（安全區）",
    "x": 18,
    "y": 8,
    "w": 15,
    "h": 11
   },
   {
    "name": "山邊小平台（安全區）",
    "x": 22,
    "y": 1,
    "w": 6,
    "h": 5
   },
   {
    "name": "東南山路",
    "x": 26,
    "y": 21,
    "w": 21,
    "h": 13
   },
   {
    "name": "下緣小路",
    "x": 8,
    "y": 30,
    "w": 18,
    "h": 4
   }
  ],
  "exits": [
   {
    "x": 3,
    "y": 35,
    "label": "下坡口（回獵寮方向）",
    "to": "WL1",
    "tx": 43,
    "ty": 1
   },
   {
    "x": 4,
    "y": 35,
    "label": "下坡口",
    "to": "WL1",
    "tx": 44,
    "ty": 1
   },
   {
    "x": 47,
    "y": 30,
    "label": "下山小路柵門（捷徑）",
    "to": "WL1",
    "tx": 46,
    "ty": 30,
    "draft_requires": {
     "flag": "GT_C02_WL_SHORTCUT"
    },
    "requires": {
     "flag": "GT_C02_WL_SHORTCUT"
    },
    "locked_dialog": "D_C02_LOCK_WL2_GATE"
   },
   {
    "x": 47,
    "y": 31,
    "label": "下山小路柵門（捷徑）",
    "to": "WL1",
    "tx": 46,
    "ty": 31,
    "draft_requires": {
     "flag": "GT_C02_WL_SHORTCUT"
    },
    "requires": {
     "flag": "GT_C02_WL_SHORTCUT"
    },
    "locked_dialog": "D_C02_LOCK_WL2_GATE"
   }
  ],
  "npcs": [],
  "chests": [
   {
    "id": "C_WL2_H",
    "x": 1,
    "y": 6,
    "kind": "hidden",
    "subject": "自然",
    "level": 3,
    "reward": {
     "gold": 12,
     "item": null
    },
    "node": "自然-1013"
   },
   {
    "id": "C_WL2_K",
    "x": 27,
    "y": 1,
    "kind": "puzzle",
    "subject": null,
    "level": 3,
    "reward": {
     "gold": 0,
     "item": "c02_meibu"
    },
    "puzzle": "PZ_C02_WL_LEVER"
   }
  ],
  "notes": [
   {
    "x": 19,
    "y": 16,
    "label": "翹翹板告示",
    "kind": "investigate",
    "dialog": "D_C02_DRAFT_NOTE_WL2_19_16"
   },
   {
    "x": 24,
    "y": 14,
    "label": "長木頭的尾端",
    "kind": "investigate",
    "dialog": "D_C02_DRAFT_NOTE_WL2_24_14",
    "sign": false,
    "draft_label": "長木頭尾端（按 A＝往下壓）"
   },
   {
    "x": 18,
    "y": 15,
    "label": "重來木樁",
    "kind": "investigate",
    "dialog": "D_C02_DRAFT_NOTE_WL2_18_15"
   },
   {
    "x": 24,
    "y": 3,
    "label": "怪天燈",
    "kind": "investigate",
    "dialog": "D_C02_DRAFT_NOTE_WL2_24_3",
    "draft_label": "怪天燈（大石頭移開後）"
   },
   {
    "x": 46,
    "y": 29,
    "label": "下山小路門閂",
    "kind": "investigate",
    "dialog": "D_C02_DRAFT_NOTE_WL2_46_29",
    "sign": false
   },
   {
    "x": 6,
    "y": 6,
    "label": "天燈殘骸",
    "kind": "investigate",
    "dialog": "D_C02_DRAFT_NOTE_WL2_6_6",
    "sign": false,
    "art": "obj_wl_lantern_3",
    "art_off": [
     0,
     12
    ],
    "draft_label": "天燈殘骸 3（S10）"
   }
  ],
  "hidden": [
   {
    "id": "HD_C02_WL2_1",
    "name": "倒木後面",
    "at": {
     "x": 2,
     "y": 7
    },
    "cells": [
     [
      2,
      7
     ]
    ],
    "area": [
     1,
     3,
     5,
     4
    ],
    "trigger": "調查倒木 (2,7)",
    "chests": [
     "C_WL2_H"
    ]
   }
  ],
  "safe": [],
  "rests": [
   {
    "x": 14,
    "y": 19,
    "label": "山路旁的長椅"
   }
  ],
  "spawns": [],
  "pushPuzzles": [
   {
    "id": "PZ_C02_WL_LEVER",
    "flag": "PZ_C02_WL_LEVER",
    "area": [
     19,
     8,
     5,
     7
    ],
    "blocks": [
     {
      "id": "stone_wl",
      "x": 21,
      "y": 13
     }
    ],
    "targets": [
     [
      23,
      9
     ]
    ],
    "feedback": [
     {
      "at": [
       23,
       11
      ],
      "key": "mid"
     },
     {
      "at": [
       23,
       13
      ],
      "key": "far"
     }
    ],
    "no_block": [],
    "opens": [
     [
      25,
      6
     ],
     [
      26,
      6
     ],
     [
      25,
      7
     ],
     [
      26,
      7
     ]
    ],
    "reset": [
     18,
     15
    ],
    "press": [
     24,
     14
    ],
    "dialogs": {
     "none": "D_C02_WL_LEVER_NONE",
     "far": "D_C02_WL_LEVER_FAR",
     "mid": "D_C02_WL_LEVER_MID",
     "near": "D_C02_WL_LEVER_NEAR",
     "stuck_hint": "D_C02_HINT_WL_LEVER_STUCK"
    },
    "opens_label": "大石頭 rock_wl 滾走＋寶箱 C_WL2_K＋門閂可開"
   }
  ]
 }
};
window.DIALOGS_CH02_DRAFT = {
 "D_C02_DRAFT_NPC_c02_bq_station": [
  {
   "who": "c02_bq_station",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_bq_teacher": [
  {
   "who": "c02_bq_teacher",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_bq_shop": [
  {
   "who": "c02_bq_shop",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_bq_smith": [
  {
   "who": "c02_bq_smith",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_bq_snack": [
  {
   "who": "c02_bq_snack",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_guild": [
  {
   "who": "c02_guild",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_loco_guide": [
  {
   "who": "c02_loco_guide",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_atayal": [
  {
   "who": "c02_atayal",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_bq_inn": [
  {
   "who": "c02_bq_inn",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_bq_mob1": [
  {
   "who": "c02_bq_mob1",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_bq_mob2": [
  {
   "who": "c02_bq_mob2",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NOTE_N01_35_9": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）板橋車站"
  }
 ],
 "D_C02_DRAFT_NOTE_N01_24_18": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）林本源園邸"
  }
 ],
 "D_C02_DRAFT_NOTE_N01_46_33": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）板橋 435 藝文特區"
  }
 ],
 "D_C02_DRAFT_NOTE_N01_57_33": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）蒸汽機車展示館"
  }
 ],
 "D_C02_DRAFT_NOTE_N01_15_33": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）府中商圈的老街屋"
  }
 ],
 "D_C02_DRAFT_NPC_c02_ts_station": [
  {
   "who": "c02_ts_station",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_fort_guide": [
  {
   "who": "c02_fort_guide",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_ts_tourist": [
  {
   "who": "c02_ts_tourist",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_ferryman": [
  {
   "who": "c02_ferryman",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_ferryman_b": [
  {
   "who": "c02_ferryman_b",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_ts_bus": [
  {
   "who": "c02_ts_bus",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_ts_mob": [
  {
   "who": "c02_ts_mob",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_mob_n02b": [
  {
   "who": "c02_mob_n02b",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_mob_n02c": [
  {
   "who": "c02_mob_n02c",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_mob_n02d": [
  {
   "who": "c02_mob_n02d",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NOTE_N02_5_12": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）淡水紅毛城"
  }
 ],
 "D_C02_DRAFT_NOTE_N02_23_24": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）淡水渡船頭"
  }
 ],
 "D_C02_DRAFT_NOTE_N02_36_24": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）淡水河與觀音山"
  }
 ],
 "D_C02_DRAFT_NOTE_N02_39_41": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）新北市立十三行博物館"
  }
 ],
 "D_C02_LOCK_N02_716": [
  {
   "who": "agu",
   "text": "（第 2 章白模）716 公車站（往野柳）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_yg_station": [
  {
   "who": "c02_yg_station",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_yg_owner": [
  {
   "who": "c02_yg_owner",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_mob_n03a": [
  {
   "who": "c02_mob_n03a",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_yg_mob": [
  {
   "who": "c02_yg_mob",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_mob_n03c": [
  {
   "who": "c02_mob_n03c",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_mob_n03d": [
  {
   "who": "c02_mob_n03d",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_mob_n03e": [
  {
   "who": "c02_mob_n03e",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_mob_n03f": [
  {
   "who": "c02_mob_n03f",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NOTE_N03_29_37": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）新北市立鶯歌陶瓷博物館"
  }
 ],
 "D_C02_DRAFT_NOTE_N03_2_22": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）尖山埔路陶瓷老街"
  }
 ],
 "D_C02_DRAFT_NOTE_N03_61_20": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）鶯歌石"
  }
 ],
 "D_C02_DRAFT_NOTE_N03_12_9": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）鶯歌車站"
  }
 ],
 "D_C02_DRAFT_NPC_c02_miner": [
  {
   "who": "c02_miner",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_rail_kid": [
  {
   "who": "c02_rail_kid",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_moon_kid": [
  {
   "who": "c02_moon_kid",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_jt_inn": [
  {
   "who": "c02_jt_inn",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_mob_n04a": [
  {
   "who": "c02_mob_n04a",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_jt_mob": [
  {
   "who": "c02_jt_mob",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_mob_n04c": [
  {
   "who": "c02_mob_n04c",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_mob_n04d": [
  {
   "who": "c02_mob_n04d",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NOTE_N04_57_22": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）菁桐車站"
  }
 ],
 "D_C02_DRAFT_NOTE_N04_30_27": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）平溪線鐵道"
  }
 ],
 "D_C02_DRAFT_NOTE_N04_50_13": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）許願竹筒與天燈"
  }
 ],
 "D_C02_DRAFT_NOTE_N04_12_12": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）石底煤礦"
  }
 ],
 "D_C02_DRAFT_NOTE_N04_66_24": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）鐵道終點車擋"
  }
 ],
 "D_C02_LOCK_N04_MINE": [
  {
   "who": "agu",
   "text": "（第 2 章白模）礦坑口（石底煤礦坑）"
  }
 ],
 "D_C02_LOCK_N04_SHORTCUT": [
  {
   "who": "agu",
   "text": "（第 2 章白模）出口鐵門（捷徑，從迷宮裡拉開後雙向）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_jf_bus": [
  {
   "who": "c02_jf_bus",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_theater_aunt": [
  {
   "who": "c02_theater_aunt",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_jf_snack": [
  {
   "who": "c02_jf_snack",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_jf_mob": [
  {
   "who": "c02_jf_mob",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_mob_n05a": [
  {
   "who": "c02_mob_n05a",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_mob_n05b": [
  {
   "who": "c02_mob_n05b",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_mob_n05c": [
  {
   "who": "c02_mob_n05c",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_mob_n05d": [
  {
   "who": "c02_mob_n05d",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_mob_n05e": [
  {
   "who": "c02_mob_n05e",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NOTE_N05_21_20": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）昇平戲院"
  }
 ],
 "D_C02_DRAFT_NOTE_N05_28_11": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）輕便路"
  }
 ],
 "D_C02_DRAFT_NOTE_N05_47_8": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）基隆山"
  }
 ],
 "D_C02_DRAFT_NOTE_N05_55_25": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）海景觀景台"
  }
 ],
 "D_C02_DRAFT_NPC_c02_yl_ranger": [
  {
   "who": "c02_yl_ranger",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_yl_photo": [
  {
   "who": "c02_yl_photo",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_yl_bus": [
  {
   "who": "c02_yl_bus",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NOTE_N06_37_19": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）女王頭"
  }
 ],
 "D_C02_DRAFT_NOTE_N06_45_19": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）仙女鞋"
  }
 ],
 "D_C02_DRAFT_NOTE_N06_38_28": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）燭台石"
  }
 ],
 "D_C02_DRAFT_NOTE_N06_24_31": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）海蝕平台說明牌"
  }
 ],
 "D_C02_DRAFT_NPC_c02_jt_staff": [
  {
   "who": "c02_jt_staff",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NOTE_NI1_4_6": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）售票口"
  }
 ],
 "D_C02_DRAFT_NOTE_NI1_17_4": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）老時刻表"
  }
 ],
 "D_C02_DRAFT_NOTE_NI1_10_9": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）木造候車椅"
  }
 ],
 "D_C02_CARD_HID_JINGTONG_NAME": [
  {
   "who": "agu",
   "text": "（第 2 章白模）隱藏知識卡：菁桐站名由來"
  }
 ],
 "D_C02_DRAFT_NPC_c02_apprentice": [
  {
   "who": "c02_apprentice",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_potter": [
  {
   "who": "c02_potter",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NOTE_NI2_6_6": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）拉坯機"
  }
 ],
 "D_C02_DRAFT_NOTE_NI2_13_4": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）晾坯架"
  }
 ],
 "D_C02_DRAFT_NOTE_NI2_8_4": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）柴窯口"
  }
 ],
 "D_C02_CARD_HID_THROWING": [
  {
   "who": "agu",
   "text": "（第 2 章白模）隱藏知識卡：拉坯是什麼"
  }
 ],
 "D_C02_DRAFT_NPC_c02_jf_usher": [
  {
   "who": "c02_jf_usher",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NOTE_NI3_15_5": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）銀幕"
  }
 ],
 "D_C02_DRAFT_NOTE_NI3_13_10": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）木長椅"
  }
 ],
 "D_C02_DRAFT_NOTE_NI3_26_15": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）放映室窗口"
  }
 ],
 "D_C02_CARD_HID_PROJECTOR": [
  {
   "who": "agu",
   "text": "（第 2 章白模）隱藏知識卡：戲院的老放映機"
  }
 ],
 "D_C02_DRAFT_NPC_c02_shl_guide": [
  {
   "who": "c02_shl_guide",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NOTE_NI4_13_8": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）人面陶罐展櫃"
  }
 ],
 "D_C02_DRAFT_NOTE_NI4_10_4": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）陶片壁櫃"
  }
 ],
 "D_C02_DRAFT_NOTE_NI4_5_14": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）考古探坑模型"
  }
 ],
 "D_C02_CARD_HID_IRON": [
  {
   "who": "agu",
   "text": "（第 2 章白模）隱藏知識卡：十三行人會煉鐵"
  }
 ],
 "D_C02_DRAFT_NOTE_ND1_26_28": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）推車規則看板"
  }
 ],
 "D_C02_DRAFT_NOTE_ND1_26_9": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）老礦工的筆記"
  }
 ],
 "D_C02_DRAFT_NOTE_ND1_27_13": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）轉轍拉桿"
  }
 ],
 "D_C02_DRAFT_NOTE_ND1_29_29": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）重來拉桿"
  }
 ],
 "D_C02_DRAFT_NOTE_ND1_43_14": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）重來拉桿"
  }
 ],
 "D_C02_DRAFT_NOTE_ND1_26_33": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）掛綠色礦燈的坑道口"
  }
 ],
 "D_C02_DRAFT_NOTE_ND1_34_35": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）掛紅色礦燈的坑道口"
  }
 ],
 "D_C02_GATE_ND1_CART": [
  {
   "who": "agu",
   "text": "（第 2 章白模）教學室 A 北門"
  }
 ],
 "D_C02_GATE_ND1_SWITCH": [
  {
   "who": "agu",
   "text": "（第 2 章白模）丘陵坑道柵"
  }
 ],
 "D_C02_DRAFT_NOTE_ND2_31_21": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）推車規則看板＋煤車路線圖"
  }
 ],
 "D_C02_DRAFT_NOTE_ND2_31_16": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）重來拉桿"
  }
 ],
 "D_C02_DRAFT_NOTE_ND2_8_17": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）出口鐵門拉桿"
  }
 ],
 "D_C02_DRAFT_NOTE_ND2_22_25": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）有煤灰手印的淺色牆"
  }
 ],
 "D_C02_DRAFT_NOTE_ND2_38_8": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）地上有黃色軌道的坑道"
  }
 ],
 "D_C02_DRAFT_NOTE_ND2_33_3": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）地上有藍色軌道的坑道"
  }
 ],
 "D_C02_DRAFT_NOTE_ND2_39_28": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）滴水的小坑道口"
  }
 ],
 "D_C02_LOCK_ND2_EXIT": [
  {
   "who": "agu",
   "text": "（第 2 章白模）出口鐵門（捷徑）"
  }
 ],
 "D_C02_GATE_ND2_INNER": [
  {
   "who": "agu",
   "text": "（第 2 章白模）出口鐵門內柵"
  }
 ],
 "D_C02_DRAFT_NPC_c02_wl_uncle": [
  {
   "who": "c02_wl_uncle",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NPC_c02_wl_bus": [
  {
   "who": "c02_wl_bus",
   "text": "（第 2 章白模）"
  }
 ],
 "D_C02_DRAFT_NOTE_WL1_27_28": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）規則告示"
  }
 ],
 "D_C02_DRAFT_NOTE_WL1_21_28": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）獵寮"
  }
 ],
 "D_C02_DRAFT_NOTE_WL1_40_22": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）倒樹上的箭頭"
  }
 ],
 "D_C02_DRAFT_NOTE_WL1_5_14": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）倒樹上的箭頭"
  }
 ],
 "D_C02_DRAFT_NOTE_WL1_30_4": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）倒樹上的箭頭"
  }
 ],
 "D_C02_DRAFT_NOTE_WL1_44_17": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）天燈殘骸"
  }
 ],
 "D_C02_DRAFT_NOTE_WL1_1_6": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）天燈殘骸"
  }
 ],
 "D_C02_WL_GATE_LOCKED": [
  {
   "who": "agu",
   "text": "（第 2 章白模）下山小路柵門（捷徑）"
  }
 ],
 "D_C02_DRAFT_NOTE_WL2_19_16": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）翹翹板告示"
  }
 ],
 "D_C02_DRAFT_NOTE_WL2_24_14": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）長木頭的尾端"
  }
 ],
 "D_C02_DRAFT_NOTE_WL2_18_15": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）重來木樁"
  }
 ],
 "D_C02_DRAFT_NOTE_WL2_24_3": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）怪天燈"
  }
 ],
 "D_C02_DRAFT_NOTE_WL2_46_29": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）下山小路門閂"
  }
 ],
 "D_C02_DRAFT_NOTE_WL2_6_6": [
  {
   "who": "narrator",
   "text": "（第 2 章白模）天燈殘骸"
  }
 ],
 "D_C02_LOCK_WL2_GATE": [
  {
   "who": "agu",
   "text": "（第 2 章白模）下山小路柵門（捷徑）"
  }
 ]
};
