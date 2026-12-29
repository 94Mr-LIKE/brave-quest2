/*
 * 勇者大冒險II — 第 6 章內容草稿：劇本對話 287 段、說話者、委託 14 個、對話旗標，以及疊在白模地圖上的 NPC／寶箱設定與觸發區
 * 由工具產生（python tools/build_chapter_maps.py --ch 6 第二遍，讀 content/ch06/*.json；那些檔由 node tools/build_chapter_content.js --ch 6 從細規格匯入），請勿手動修改
 * 除錯專用：不在 index.html 裡。
 */
window.DIALOGS_C06_CONTENT = {
 "D_C06_ARRIVE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "火車停了，窗外是一大片田，遠處是高高的山。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "水池的池，上面的上——池上！"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，預告卡說：米的故事要回老家。"
  },
  {
   "who": "c06_paddy_sis",
   "emotion": "擔心",
   "text": "你們是小偵探？來得剛好！"
  },
  {
   "who": "c06_paddy_sis",
   "emotion": "擔心",
   "text": "黃阿公的穀倉，一早就出事了。"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "我們馬上去看看！"
  }
 ],
 "D_C06_M1A": [
  {
   "who": "c06_farmer",
   "emotion": "擔心",
   "text": "唉，我的稻種罐不見了……"
  },
  {
   "who": "c06_farmer",
   "emotion": "平靜",
   "text": "那是我阿公傳下來的稻種。"
  },
  {
   "who": "c06_farmer",
   "emotion": "平靜",
   "text": "每年留一點，再種下一年的田。"
  },
  {
   "who": "hero",
   "emotion": "驚訝",
   "text": "架子上只剩一張藍色的卡片！"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「台東米原種種子，我借走了，一定會還。」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「——怪盜夜光鷗」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「附註：碾米機之後，當然是種子。」"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "上次是碾米機的木漏斗，這次是種子……"
  },
  {
   "who": "classmate",
   "emotion": "擔心",
   "text": "他到底在做什麼啊？"
  },
  {
   "who": "c06_farmer",
   "emotion": "平靜",
   "text": "先陪阿公動動腦，答幾題家鄉的問題吧。"
  }
 ],
 "D_C06_M1B": [
  {
   "who": "c06_farmer",
   "emotion": "開心",
   "text": "答得真好！家鄉的事，你懂好多。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，稻種是一年一年留下來的寶貝。"
  },
  {
   "who": "c06_farmer",
   "emotion": "擔心",
   "text": "那個罐子怕溼，希望他小心放。"
  },
  {
   "who": "c06_farmer",
   "emotion": "擔心",
   "text": "聽說臺東舊站的森哥，作品被浪沖走了。"
  },
  {
   "who": "c06_farmer",
   "emotion": "擔心",
   "text": "鹿野的碾米廠阿伯，也說看到怪人。"
  }
 ],
 "D_C06_FARMER_IDLE": [
  {
   "who": "c06_farmer",
   "emotion": "擔心",
   "text": "空架子看久了，心裡也空空的。"
  },
  {
   "who": "c06_farmer",
   "emotion": "平靜",
   "text": "你們慢慢找，路上要吃飽喔。"
  }
 ],
 "D_C06_FARMER_IDLE_END": [
  {
   "who": "c06_farmer",
   "emotion": "開心",
   "text": "明年春天，用這罐種子插秧！"
  },
  {
   "who": "c06_farmer",
   "emotion": "開心",
   "text": "稻子長大了，再回來看喔。"
  }
 ],
 "D_C06_M2A": [
  {
   "who": "c06_artist",
   "emotion": "擔心",
   "text": "我的展台……空了一大半。"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "森哥，發生什麼事了？"
  },
  {
   "who": "c06_artist",
   "emotion": "平靜",
   "text": "我用海邊撿的漂流木做作品。"
  },
  {
   "who": "c06_artist",
   "emotion": "平靜",
   "text": "昨天搬去海邊拍照，準備辦小展覽。"
  },
  {
   "who": "c06_artist",
   "emotion": "擔心",
   "text": "一個大浪，加上喀啦喀啦的怪東西，"
  },
  {
   "who": "c06_artist",
   "emotion": "擔心",
   "text": "5 件作品都被沖到三仙台的海灘去了。"
  },
  {
   "who": "agu",
   "emotion": "神祕",
   "text": "咕，喀啦喀啦……又是機關？"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "交給我們！木頭會浮，一定找得到！"
  }
 ],
 "D_C06_WOOD_1": [
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "找到了！一條木頭刻的魚。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "魚游回海邊了，哈哈。"
  }
 ],
 "D_C06_WOOD_2": [
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "這件像一隻張開翅膀的鳥。"
  },
  {
   "who": "agu",
   "emotion": "神祕",
   "text": "咕，是海鷗……巧合嗎？"
  }
 ],
 "D_C06_WOOD_3": [
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "一艘小小的木頭船。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，輕輕拿，不要撞到。"
  }
 ],
 "D_C06_WOOD_4": [
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "彎彎的，像一片月亮。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "這個我想帶回家！……開玩笑的。"
  }
 ],
 "D_C06_WOOD_5": [
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "這件像一道捲起來的浪。"
  },
  {
   "who": "hero",
   "emotion": "驚訝",
   "text": "木頭縫裡卡著一個齒輪，刻著海鷗！"
  },
  {
   "who": "agu",
   "emotion": "生氣",
   "text": "咕！把作品沖走的，是怪盜的機關！"
  }
 ],
 "D_C06_M2_PLACE": [
  {
   "who": "c06_artist",
   "emotion": "開心",
   "text": "全部回來了！謝謝你們。"
  },
  {
   "who": "c06_artist",
   "emotion": "平靜",
   "text": "展台上有畫影子，照形狀放回去吧。"
  }
 ],
 "D_C06_M2_WRONG": [
  {
   "who": "c06_artist",
   "emotion": "平靜",
   "text": "嗯，這個影子好像對不上喔。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，再看一次影子，想想它最特別的地方。"
  }
 ],
 "D_C06_M2_STORY": [
  {
   "who": "c06_artist",
   "emotion": "開心",
   "text": "對了！小展覽可以開了。"
  },
  {
   "who": "c06_artist",
   "emotion": "平靜",
   "text": "你知道嗎？這些木頭，不一定是台東長的。"
  },
  {
   "who": "c06_artist",
   "emotion": "平靜",
   "text": "它們從很遠很遠的地方漂過來。"
  },
  {
   "who": "c06_artist",
   "emotion": "平靜",
   "text": "可能是山裡，也可能是別的島。"
  },
  {
   "who": "c06_artist",
   "emotion": "開心",
   "text": "每一塊，都帶著一段旅行的故事。"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "從很遠的地方來……"
  },
  {
   "who": "agu",
   "emotion": "神祕",
   "text": "咕，怪盜是不是也從很遠的地方來？"
  }
 ],
 "D_C06_M2B": [
  {
   "who": "c06_artist",
   "emotion": "開心",
   "text": "謝謝你們！展覽開幕，一定要來看。"
  },
  {
   "who": "c06_artist",
   "emotion": "平靜",
   "text": "池上的稻農姊姊說看過奇怪的人。"
  },
  {
   "who": "c06_artist",
   "emotion": "平靜",
   "text": "三仙台的解說員，好像也遇過。"
  }
 ],
 "D_C06_ARTIST_IDLE": [
  {
   "who": "c06_artist",
   "emotion": "擔心",
   "text": "展台空空的，觀眾要來了啦。"
  }
 ],
 "D_C06_ARTIST_IDLE_END": [
  {
   "who": "c06_artist",
   "emotion": "開心",
   "text": "來看展覽的人好多！"
  },
  {
   "who": "c06_artist",
   "emotion": "開心",
   "text": "下次看到好看的漂流木，記得告訴我。"
  }
 ],
 "D_C06_WIT1": [
  {
   "who": "c06_paddy_sis",
   "emotion": "平靜",
   "text": "怪人？昨天傍晚，田邊走過一個人。"
  },
  {
   "who": "c06_paddy_sis",
   "emotion": "平靜",
   "text": "他皮膚曬得很黑，頭髮溼溼的，"
  },
  {
   "who": "c06_paddy_sis",
   "emotion": "驚訝",
   "text": "還抱著一塊長長的板子！"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "長長的板子，我記下來了！"
  }
 ],
 "D_C06_PADDY_IDLE_END": [
  {
   "who": "c06_paddy_sis",
   "emotion": "開心",
   "text": "阿公的種子回來了，太好了！"
  },
  {
   "who": "c06_paddy_sis",
   "emotion": "平靜",
   "text": "稻子要水、要太陽，也要人照顧。"
  }
 ],
 "D_C06_WIT2": [
  {
   "who": "c06_sxt_guide",
   "emotion": "平靜",
   "text": "有個人一直來問我問題。"
  },
  {
   "who": "c06_sxt_guide",
   "emotion": "驚訝",
   "text": "「今天浪多高？風從哪邊吹？」"
  },
  {
   "who": "c06_sxt_guide",
   "emotion": "平靜",
   "text": "問了好幾次，眼睛一直看著海。"
  },
  {
   "who": "c06_sxt_guide",
   "emotion": "平靜",
   "text": "對了，八拱橋在整修，現在不能過喔。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "問浪、問風……記下來！"
  }
 ],
 "D_C06_SXT_IDLE_END": [
  {
   "who": "c06_sxt_guide",
   "emotion": "開心",
   "text": "那個一直問浪的人，沒再來了。"
  },
  {
   "who": "c06_sxt_guide",
   "emotion": "平靜",
   "text": "八拱橋修好以後，再來走走吧。"
  }
 ],
 "D_C06_M3A": [
  {
   "who": "c06_mill_uncle",
   "emotion": "開心",
   "text": "食飽吂？小朋友，來看水車！"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，這是客家話的問候，像「你好」。"
  },
  {
   "who": "c06_mill_uncle",
   "emotion": "平靜",
   "text": "以前溪水推動水車，帶動機器碾米。"
  },
  {
   "who": "c06_mill_uncle",
   "emotion": "平靜",
   "text": "現在水車休息了，留下來給大家看。"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "阿伯，你有看到奇怪的人嗎？"
  },
  {
   "who": "c06_mill_uncle",
   "emotion": "驚訝",
   "text": "有！他穿緊緊的黑色衣服，"
  },
  {
   "who": "c06_mill_uncle",
   "emotion": "驚訝",
   "text": "連手臂都包住，大熱天耶！"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "黑色緊身衣，記下來了！"
  },
  {
   "who": "c06_mill_uncle",
   "emotion": "平靜",
   "text": "來，阿伯考考你們 3 題，動動腦！"
  }
 ],
 "D_C06_M3B": [
  {
   "who": "c06_mill_uncle",
   "emotion": "開心",
   "text": "答得好！米泡水、加熱，也會變成飯喔。"
  },
  {
   "who": "c06_mill_uncle",
   "emotion": "平靜",
   "text": "稻穀也要先曬乾，才好保存。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，種子也是，溼了就容易壞。"
  },
  {
   "who": "c06_mill_uncle",
   "emotion": "平靜",
   "text": "稻農姊姊、三仙台的解說員也許看過他。"
  }
 ],
 "D_C06_MILL_IDLE": [
  {
   "who": "c06_mill_uncle",
   "emotion": "開心",
   "text": "食飽吂？這台老水車，以前天天轉喔。"
  }
 ],
 "D_C06_MILL_IDLE_END": [
  {
   "who": "c06_mill_uncle",
   "emotion": "開心",
   "text": "恁早！種子回家啦？好啊！"
  },
  {
   "who": "c06_mill_uncle",
   "emotion": "平靜",
   "text": "明年的新米，煮好給你們嚐。"
  }
 ],
 "D_C06_M4A": [
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "{name}，我們來整理線索！"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "要問稻農姊姊、三仙台解說員、碾米廠阿伯。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，三條線索都到齊，再來推理。"
  }
 ],
 "D_C06_M4_ASK": [
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "長板子、問浪和風、黑色緊身衣……"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "衝浪手、潛水員、救生員、船長，是哪一個？"
  }
 ],
 "D_C06_M4_WRONG": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，想想那塊長長的板子。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "再選一次，沒關係！"
  }
 ],
 "D_C06_M4B": [
  {
   "who": "hero",
   "emotion": "開心",
   "text": "抱板子、看浪、穿防寒衣——是衝浪手！"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "黑色緊身衣，原來是防寒衣！"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，防寒衣是下水時保暖的衣服。"
  },
  {
   "who": "agu",
   "emotion": "開心",
   "text": "咕咕！推理成功！"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "聽說八仙洞裡，跑出會發光的月亮燈耶。"
  }
 ],
 "D_C06_M5L": [
  {
   "who": "c06_cave_staff",
   "emotion": "平靜",
   "text": "這裡很久以前就有人住，很重要喔。"
  },
  {
   "who": "c06_cave_staff",
   "emotion": "平靜",
   "text": "最近洞裡怪怪的，先別進去。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，先查清楚怪人的事，再找解說員幫忙。"
  }
 ],
 "D_C06_M5A": [
  {
   "who": "c06_cave_staff",
   "emotion": "擔心",
   "text": "你們是來查怪事的小偵探？"
  },
  {
   "who": "c06_cave_staff",
   "emotion": "擔心",
   "text": "最近洞裡跑出好多發條月亮燈，一閃一閃的。"
  },
  {
   "who": "c06_cave_staff",
   "emotion": "平靜",
   "text": "這裡是國家保護的古老地方。"
  },
  {
   "who": "c06_cave_staff",
   "emotion": "平靜",
   "text": "不能挖、不能刻、不能亂碰石壁。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，這裡是很久很久以前的人住過的地方。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "腳步輕一點，我們只找怪盜的機關。"
  },
  {
   "who": "c06_cave_staff",
   "emotion": "平靜",
   "text": "柵門幫你們打開，小心腳下。"
  }
 ],
 "D_C06_KD_CARVE_1": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "刻痕牌：新月（初一），幾乎看不見。"
  }
 ],
 "D_C06_KD_CARVE_2": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "刻痕牌：上弦月（初七、初八），右半邊亮。"
  }
 ],
 "D_C06_KD_CARVE_3": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "刻痕牌：滿月（十五前後），整個圓都亮。"
  }
 ],
 "D_C06_KD_CARVE_4": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "刻痕牌：下弦月（二十二、二十三），左半邊亮。"
  }
 ],
 "D_C06_KD_STEP": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「月亮從看不見開始，右邊先亮，慢慢變圓；」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「圓了以後，右邊先暗，最後又看不見。」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「照月亮變化的順序踩踏板。」"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "地上有 4 塊石板，各刻一個月亮。"
  }
 ],
 "D_C06_KD_STEP_NG": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "咚——4 塊石板一起暗了，可以從頭再踩。"
  }
 ],
 "D_C06_KD_STEP_OK": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "4 塊石板都亮了！月亮刻痕門打開了。"
  }
 ],
 "D_C06_KD_MIRROR": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "告示：鏡子按 Ⓐ，選光要轉向哪一邊。"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「光從洞頂斜斜的照進來。」"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "西邊的洞好暗，牆上的字看不清楚。"
  }
 ],
 "D_C06_KD_MIRROR_OK": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "月光石亮了！暗暗的西邊看得見了。"
  }
 ],
 "D_C06_KD_MURAL": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "牆上畫著一圈 8 個月亮，寫著名稱和日子。"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「農曆上半個月，右邊先亮、越來越圓。」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「十五前後最圓；之後右邊先暗、越來越瘦。」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「月亮的樣子大約每 29 到 30 天重複一次。」"
  }
 ],
 "D_C06_KD_LAMP_Y": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "黃燈石刻牌：「我第一次來，」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「是農曆初七、初八的晚上。」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「轉到那天晚上的月亮。」"
  }
 ],
 "D_C06_KD_LAMP_B": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "藍燈石刻牌：「從滿月開始，月亮一天天變瘦，」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「大約一個星期以後，是哪一個月相？」"
  }
 ],
 "D_C06_KD_LAMP_W": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "白燈石刻牌：「那天晚上，」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「整個晚上都看不到月亮。」"
  }
 ],
 "D_C06_KD_DIAL": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "大石盤外圈有 8 格，每格刻著一個月亮。"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "木門上有黃、藍、白 3 盞燈。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，第 2 章學過的月相，用得上了。"
  }
 ],
 "D_C06_KD_DIAL_NG": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "咚——月光窗閃了一下，燈沒有亮。"
  }
 ],
 "D_C06_KD_DIAL_LAMP": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "叮！木門上又亮了一盞燈。"
  }
 ],
 "D_C06_KD_DIAL_OK": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "三盞燈都亮了，木門慢慢打開！"
  }
 ],
 "D_C06_HINT_STEP_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，先找看不見的那一個。"
  }
 ],
 "D_C06_HINT_STEP_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，右半邊亮的，是在變圓之前還是之後？"
  }
 ],
 "D_C06_HINT_MIRROR_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，看黃色的光走到哪，鏡子會讓它轉彎。"
  }
 ],
 "D_C06_HINT_MIRROR_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，先讓光跑到另一面鏡子那裡。"
  }
 ],
 "D_C06_HINT_DIAL_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，先讀這一道燈的石刻牌，再去看壁畫。"
  }
 ],
 "D_C06_HINT_DIAL_Y2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，壁畫上，初七、初八是哪一個月亮？"
  }
 ],
 "D_C06_HINT_DIAL_B2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，滿月在十五前後，過一星期是幾號？"
  }
 ],
 "D_C06_HINT_DIAL_W2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，壁畫上，哪一個月亮全部暗暗的？"
  }
 ],
 "D_C06_CAVE_END": [
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "這裡是怪盜的工作檯！"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "一張圖，畫著一條很尖的旗魚機器。"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "紙條：「今晚，三仙台的海灘見。」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「附註：種子我放進防潮罐了，很安全。」"
  },
  {
   "who": "agu",
   "emotion": "神祕",
   "text": "咕，他很在意種子會不會溼掉呢。"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "那邊有一道木柵，可以推開出去。"
  }
 ],
 "D_C06_CAVE_IDLE": [
  {
   "who": "c06_cave_staff",
   "emotion": "平靜",
   "text": "洞裡沒有地圖，跟著有扶手的木棧道走。"
  },
  {
   "who": "c06_cave_staff",
   "emotion": "平靜",
   "text": "看洞之前，可以先去遊客中心看展示。"
  }
 ],
 "D_C06_CAVE_IDLE_END": [
  {
   "who": "c06_cave_staff",
   "emotion": "開心",
   "text": "月亮燈不見了，洞裡又安靜了。"
  },
  {
   "who": "c06_cave_staff",
   "emotion": "平靜",
   "text": "謝謝你們沒有碰壞任何東西。"
  }
 ],
 "D_C06_M6A": [
  {
   "who": "c06_fisher",
   "emotion": "擔心",
   "text": "小朋友，昨晚海灘喀啦喀啦響。"
  },
  {
   "who": "c06_fisher",
   "emotion": "擔心",
   "text": "像有什麼大魚，又像機器。"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "紙條說，今晚在三仙台的海灘見。"
  },
  {
   "who": "c06_fisher",
   "emotion": "平靜",
   "text": "晚上海邊要跟巡守隊阿姨走喔。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "太陽下山了，海面一片深藍。"
  }
 ],
 "D_C06_PATROL_IDLE": [
  {
   "who": "c06_night_patrol",
   "emotion": "平靜",
   "text": "晚上只能待在海灘上，不要下水。"
  },
  {
   "who": "c06_night_patrol",
   "emotion": "平靜",
   "text": "八拱橋在整修，圍欄不要跨過去。"
  }
 ],
 "D_C06_E04_AFTER": [
  {
   "who": "c06_night_patrol",
   "emotion": "開心",
   "text": "那條機器旗魚停下來了，好險。"
  },
  {
   "who": "c06_night_patrol",
   "emotion": "平靜",
   "text": "看看星星就好，早點回去睡。"
  }
 ],
 "D_C06_M6B": [
  {
   "who": "hero",
   "emotion": "開心",
   "text": "黃阿公，稻種罐找回來了！"
  },
  {
   "who": "c06_farmer",
   "emotion": "驚訝",
   "text": "罐子上……貼了一張標籤？"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "標籤寫著：「怕溼，請小心。」"
  },
  {
   "who": "c06_farmer",
   "emotion": "開心",
   "text": "哈哈，那個怪盜倒是很懂種子。"
  },
  {
   "who": "c06_farmer",
   "emotion": "平靜",
   "text": "種子乾乾的，一顆都沒有壞。"
  },
  {
   "who": "director",
   "emotion": "開心",
   "text": "{name}，第 6 枚文物守護章，辛苦了！"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "預告卡我來念，寫進筆記！"
  }
 ],
 "D_C06_S1A": [
  {
   "who": "c06_mob_grandma",
   "emotion": "開心",
   "text": "來來來，阿嬤的早餐店很多米喔！"
  },
  {
   "who": "c06_mob_grandma",
   "emotion": "平靜",
   "text": "客人從好多地方來，愛吃的都不一樣。"
  },
  {
   "who": "c06_mob_grandma",
   "emotion": "平靜",
   "text": "幫阿嬤動動腦，答 3 題好不好？"
  }
 ],
 "D_C06_S1B": [
  {
   "who": "c06_mob_grandma",
   "emotion": "開心",
   "text": "多謝！你懂得比阿嬤還多。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "聽得我好餓，可以買一個飯糰嗎？"
  }
 ],
 "D_C06_GRANDMA_IDLE": [
  {
   "who": "c06_mob_grandma",
   "emotion": "平靜",
   "text": "早上要吃飽，才有力氣找東西。"
  }
 ],
 "D_C06_GRANDMA_IDLE_END": [
  {
   "who": "c06_mob_grandma",
   "emotion": "開心",
   "text": "多謝你們，池上的種子回來了！"
  }
 ],
 "D_C06_S2A": [
  {
   "who": "c06_mob_kid",
   "emotion": "開心",
   "text": "我最愛火車了！看我的車票收集！"
  },
  {
   "who": "c06_mob_kid",
   "emotion": "平靜",
   "text": "可是火車跑了幾公里，我算不出來。"
  }
 ],
 "D_C06_S2B": [
  {
   "who": "c06_mob_kid",
   "emotion": "開心",
   "text": "原來 1 公里是 1000 公尺！"
  },
  {
   "who": "c06_mob_kid",
   "emotion": "開心",
   "text": "光華號修好了，我要再看一次！"
  }
 ],
 "D_C06_HE_IDLE": [
  {
   "who": "c06_mob_kid",
   "emotion": "開心",
   "text": "舊站的鐵軌，會繞一個 U 字形喔。"
  }
 ],
 "D_C06_HE_IDLE_END": [
  {
   "who": "c06_mob_kid",
   "emotion": "開心",
   "text": "下次我要坐火車去找你們！"
  }
 ],
 "D_C06_S3A": [
  {
   "who": "c06_tao_kid",
   "emotion": "開心",
   "text": "akokay！你們從台灣本島來的？"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，akokay 是達悟族的問候語。"
  },
  {
   "who": "c06_tao_kid",
   "emotion": "開心",
   "text": "我在學英文，陪我練習好不好？"
  },
  {
   "who": "c06_tao_kid",
   "emotion": "平靜",
   "text": "What are these?"
  }
 ],
 "D_C06_S3B": [
  {
   "who": "c06_tao_kid",
   "emotion": "開心",
   "text": "Thank you! 你們好厲害！"
  },
  {
   "who": "c06_tao_kid",
   "emotion": "開心",
   "text": "下次我考你們，那塊岩石叫什麼。"
  }
 ],
 "D_C06_YU_IDLE": [
  {
   "who": "c06_tao_kid",
   "emotion": "開心",
   "text": "那塊圓圓的大石頭，是饅頭岩！"
  }
 ],
 "D_C06_YU_IDLE_END": [
  {
   "who": "c06_tao_kid",
   "emotion": "開心",
   "text": "akokay！英文我又背了新的喔。"
  }
 ],
 "D_C06_S4A": [
  {
   "who": "c06_hakka_kid",
   "emotion": "平靜",
   "text": "阿公說，稻穀要曬乾才能放。"
  },
  {
   "who": "c06_hakka_kid",
   "emotion": "平靜",
   "text": "我放一盤在太陽下，一盤在陰影下。"
  },
  {
   "who": "c06_hakka_kid",
   "emotion": "開心",
   "text": "你猜哪一盤先乾？先幫我答 3 題！"
  }
 ],
 "D_C06_S4B": [
  {
   "who": "c06_hakka_kid",
   "emotion": "開心",
   "text": "原來溫度高、有風，乾得比較快！"
  },
  {
   "who": "c06_hakka_kid",
   "emotion": "開心",
   "text": "我要寫進自然作業！"
  }
 ],
 "D_C06_FENG_IDLE": [
  {
   "who": "c06_hakka_kid",
   "emotion": "平靜",
   "text": "阿公的水車，以前是靠溪水轉的喔。"
  }
 ],
 "D_C06_FENG_IDLE_END": [
  {
   "who": "c06_hakka_kid",
   "emotion": "開心",
   "text": "我的稻穀全部曬乾了！"
  }
 ],
 "D_C06_S5A": [
  {
   "who": "c06_beach_kid",
   "emotion": "擔心",
   "text": "我想當大俠，可是我什麼都不會。"
  },
  {
   "who": "c06_beach_kid",
   "emotion": "平靜",
   "text": "我每天只會撿海灘上的垃圾。"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "我們一起讀〈平凡的大俠〉吧。"
  }
 ],
 "D_C06_S5B": [
  {
   "who": "c06_beach_kid",
   "emotion": "開心",
   "text": "原來幫大家做事，也很了不起！"
  },
  {
   "who": "c06_beach_kid",
   "emotion": "開心",
   "text": "那我是「海灘大俠」！"
  }
 ],
 "D_C06_HAI_IDLE": [
  {
   "who": "c06_beach_kid",
   "emotion": "平靜",
   "text": "海浪打上來的塑膠袋，我都撿起來。"
  }
 ],
 "D_C06_HAI_IDLE_END": [
  {
   "who": "c06_beach_kid",
   "emotion": "開心",
   "text": "海灘大俠今天也上工了！"
  }
 ],
 "D_C06_S6A": [
  {
   "who": "c06_fisher",
   "emotion": "擔心",
   "text": "我掛在碼頭的浮球，被石頭撞走了。"
  },
  {
   "who": "c06_fisher",
   "emotion": "平靜",
   "text": "那些會滾的礁岩，把浮球卡在縫裡。"
  },
  {
   "who": "c06_fisher",
   "emotion": "平靜",
   "text": "幫阿伯找回 3 個，好嗎？"
  }
 ],
 "D_C06_S6B": [
  {
   "who": "c06_fisher",
   "emotion": "開心",
   "text": "多謝！浮球一個都沒破。"
  },
  {
   "who": "c06_fisher",
   "emotion": "平靜",
   "text": "浮球讓漁網浮在海面，很重要的。"
  }
 ],
 "D_C06_FISHER_IDLE": [
  {
   "who": "c06_fisher",
   "emotion": "平靜",
   "text": "成功漁港的船，天還沒亮就出海了。"
  },
  {
   "who": "c06_fisher",
   "emotion": "平靜",
   "text": "可是最近海邊有機器旗魚亂跑。"
  }
 ],
 "D_C06_FISHER_IDLE_END": [
  {
   "who": "c06_fisher",
   "emotion": "開心",
   "text": "機器旗魚停了，海邊又安靜了。"
  }
 ],
 "D_C06_S7A": [
  {
   "who": "c06_bike_aunt",
   "emotion": "開心",
   "text": "要租腳踏車嗎？這條路很好騎！"
  },
  {
   "who": "c06_bike_aunt",
   "emotion": "平靜",
   "text": "客人騎了幾公里，幫我算一算。"
  }
 ],
 "D_C06_S7B": [
  {
   "who": "c06_bike_aunt",
   "emotion": "開心",
   "text": "算得好！以後客人問路程，我都會了。"
  }
 ],
 "D_C06_BIKE_IDLE": [
  {
   "who": "c06_bike_aunt",
   "emotion": "平靜",
   "text": "這條路兩旁沒有電線桿，很漂亮吧。"
  }
 ],
 "D_C06_BIKE_IDLE_END": [
  {
   "who": "c06_bike_aunt",
   "emotion": "開心",
   "text": "稻子綠了又黃，再來騎一次喔。"
  }
 ],
 "D_C06_S8A": [
  {
   "who": "c06_bunun_kid",
   "emotion": "開心",
   "text": "mihumisang！幫我排觀眾的椅子！"
  },
  {
   "who": "c06_bunun_kid",
   "emotion": "平靜",
   "text": "一排要放幾張，要排幾排呢？"
  }
 ],
 "D_C06_S8B": [
  {
   "who": "c06_bunun_kid",
   "emotion": "開心",
   "text": "排好了！來看的人都有位子坐。"
  }
 ],
 "D_C06_BU_IDLE": [
  {
   "who": "c06_bunun_kid",
   "emotion": "開心",
   "text": "我阿公家在霧鹿，山上好涼。"
  }
 ],
 "D_C06_BU_IDLE_END": [
  {
   "who": "c06_bunun_kid",
   "emotion": "開心",
   "text": "mihumisang！下次見！"
  }
 ],
 "D_C06_PUYUMA_IDLE": [
  {
   "who": "c06_puyuma_aunt",
   "emotion": "開心",
   "text": "'inavayan！歡迎來知本。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，這是知本卑南族的問候語。"
  },
  {
   "who": "c06_puyuma_aunt",
   "emotion": "平靜",
   "text": "今天部落的青年要回來了。"
  },
  {
   "who": "c06_puyuma_aunt",
   "emotion": "平靜",
   "text": "要不要在路邊，一起迎接他們？"
  }
 ],
 "D_C06_PUYUMA_WATCH": [
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "拍照要先問，我們站在線外就好。"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "想問的我先寫在筆記上，等一下問。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "青年們走回部落，婦女們迎了上去。"
  },
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "一頂一頂花環，戴在青年的頭上。"
  },
  {
   "who": "c06_puyuma_aunt",
   "emotion": "平靜",
   "text": "年祭是我們一年裡最盛大的祭典。"
  },
  {
   "who": "c06_puyuma_aunt",
   "emotion": "平靜",
   "text": "花環是我們親手編的，送給重要的人。"
  },
  {
   "who": "c06_puyuma_aunt",
   "emotion": "平靜",
   "text": "有些儀式不對外，我們在這裡看就好。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，謝謝阿姨讓我們在旁邊看。"
  }
 ],
 "D_C06_PUYUMA_IDLE_END": [
  {
   "who": "c06_puyuma_aunt",
   "emotion": "開心",
   "text": "'inavayan！種子找到了？真好。"
  }
 ],
 "D_C06_GARLAND_IDLE": [
  {
   "who": "c06_puyuma_sis",
   "emotion": "平靜",
   "text": "我在編花環，要一朵一朵慢慢來。"
  },
  {
   "who": "c06_puyuma_sis",
   "emotion": "平靜",
   "text": "以前阿嬤教我的，現在我教妹妹。"
  }
 ],
 "D_C06_GARLAND_IDLE_END": [
  {
   "who": "c06_puyuma_sis",
   "emotion": "開心",
   "text": "妹妹今天自己編好一個了！"
  }
 ],
 "D_C06_BUNUN_IDLE": [
  {
   "who": "c06_bunun_bro",
   "emotion": "開心",
   "text": "mihumisang！我的家鄉在霧鹿。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，這是布農族的問候語。"
  },
  {
   "who": "c06_bunun_bro",
   "emotion": "平靜",
   "text": "今天海端鄉好幾個村的族人聚在這裡。"
  },
  {
   "who": "c06_bunun_bro",
   "emotion": "平靜",
   "text": "要不要在線外，一起看看熱鬧？"
  }
 ],
 "D_C06_BUNUN_WATCH": [
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "我們站在線外，不隨便拍照。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "文化館前好熱鬧，好幾個村的族人來了。"
  },
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "大家互相打招呼，小孩在旁邊跑來跑去。"
  },
  {
   "who": "c06_bunun_bro",
   "emotion": "開心",
   "text": "今天大家都回來，像一家人團聚。"
  },
  {
   "who": "c06_bunun_bro",
   "emotion": "平靜",
   "text": "裡面的儀式不對外，我們在這裡就好。"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "大家聚在一起，好像過年喔。"
  }
 ],
 "D_C06_BUNUN_IDLE_END": [
  {
   "who": "c06_bunun_bro",
   "emotion": "開心",
   "text": "mihumisang！路上平安！"
  }
 ],
 "D_C06_FLIGHT_LOCKED": [
  {
   "who": "c06_ferry_staff",
   "emotion": "平靜",
   "text": "往蘭嶼的小飛機，要先在這裡報到。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，先去池上看看出了什麼事吧。"
  }
 ],
 "D_C06_FLIGHT_IDLE": [
  {
   "who": "c06_ferry_staff",
   "emotion": "開心",
   "text": "要去蘭嶼嗎？小飛機準備好了。"
  },
  {
   "who": "c06_ferry_staff",
   "emotion": "平靜",
   "text": "冬天風大，記得帶外套。"
  }
 ],
 "D_C06_FLIGHT_IDLE_END": [
  {
   "who": "c06_ferry_staff",
   "emotion": "開心",
   "text": "蘭嶼的星空，冬天也很漂亮喔。"
  }
 ],
 "D_C06_LYAIR_IDLE": [
  {
   "who": "c06_airport_ly",
   "emotion": "平靜",
   "text": "回臺東市的小飛機，在這裡報到。"
  },
  {
   "who": "c06_airport_ly",
   "emotion": "平靜",
   "text": "冬天風大，要聽廣播的通知喔。"
  }
 ],
 "D_C06_LYAIR_IDLE_END": [
  {
   "who": "c06_airport_ly",
   "emotion": "開心",
   "text": "小偵探又來了？蘭嶼歡迎你們！"
  }
 ],
 "D_C06_TAO_IDLE": [
  {
   "who": "c06_tao_uncle",
   "emotion": "開心",
   "text": "akokay！冬天來蘭嶼的人比較少喔。"
  },
  {
   "who": "c06_tao_uncle",
   "emotion": "平靜",
   "text": "現在是飛魚還沒來的季節。"
  },
  {
   "who": "c06_tao_uncle",
   "emotion": "平靜",
   "text": "大家修大船、做手工，準備明年。"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "海邊那些船，好漂亮！"
  },
  {
   "who": "c06_tao_uncle",
   "emotion": "平靜",
   "text": "遠遠看就好，船是很重要的。"
  },
  {
   "who": "c06_tao_uncle",
   "emotion": "平靜",
   "text": "灘頭不要走下去，也不要摸船。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，我們記住了，謝謝阿伯提醒。"
  }
 ],
 "D_C06_TAO_IDLE_END": [
  {
   "who": "c06_tao_uncle",
   "emotion": "開心",
   "text": "akokay！坐在涼台吹吹風吧。"
  }
 ],
 "D_C06_LANYU_SIS_IDLE": [
  {
   "who": "c06_lanyu_sis",
   "emotion": "平靜",
   "text": "歡迎！來蘭嶼有幾件事要記得。"
  },
  {
   "who": "c06_lanyu_sis",
   "emotion": "平靜",
   "text": "拍人、拍房子之前，要先問。"
  },
  {
   "who": "c06_lanyu_sis",
   "emotion": "平靜",
   "text": "沒有主人帶，不要走進別人家。"
  }
 ],
 "D_C06_LANYU_SIS_IDLE_END": [
  {
   "who": "c06_lanyu_sis",
   "emotion": "開心",
   "text": "你們很有禮貌，阿伯們都誇獎喔。"
  }
 ],
 "D_C06_STATION_IDLE": [
  {
   "who": "c06_station_vol",
   "emotion": "平靜",
   "text": "這裡以前是臺東的火車站喔。"
  },
  {
   "who": "c06_station_vol",
   "emotion": "平靜",
   "text": "U 字形的鐵軌叫迴車道，讓火車掉頭。"
  }
 ],
 "D_C06_STATION_IDLE_END": [
  {
   "who": "c06_station_vol",
   "emotion": "開心",
   "text": "要回池上嗎？接駁車可以載你們。"
  }
 ],
 "D_C06_PSTATION_IDLE": [
  {
   "who": "c06_station_staff",
   "emotion": "平靜",
   "text": "往花蓮的火車，在這裡坐喔。"
  },
  {
   "who": "c06_station_staff",
   "emotion": "平靜",
   "text": "黃阿公的穀倉，就在稻田那邊。"
  }
 ],
 "D_C06_PSTATION_IDLE_END": [
  {
   "who": "c06_station_staff",
   "emotion": "開心",
   "text": "要往下一站了嗎？一路順風！"
  },
  {
   "who": "c06_station_staff",
   "emotion": "平靜",
   "text": "往南的火車，也在這裡坐喔。"
  }
 ],
 "D_C06_GUILD_IDLE": [
  {
   "who": "c06_guild",
   "emotion": "平靜",
   "text": "冒險者公會台東攤位，歡迎！"
  }
 ],
 "D_C06_GUILD_LOCKED": [
  {
   "who": "c06_guild",
   "emotion": "平靜",
   "text": "等你再強一點，再來找我吧。"
  }
 ],
 "D_C06_GUILD_DONE": [
  {
   "who": "c06_guild",
   "emotion": "開心",
   "text": "新的職業，很適合你！"
  }
 ],
 "D_C06_GUILD_IDLE_END": [
  {
   "who": "c06_guild",
   "emotion": "開心",
   "text": "台東這一仗打得漂亮！"
  }
 ],
 "D_C06_SNACK_IDLE": [
  {
   "who": "c06_snack",
   "emotion": "開心",
   "text": "台東的好東西，來看看喔！"
  },
  {
   "who": "c06_snack",
   "emotion": "平靜",
   "text": "稻香飯糰，吃飽了腳步變輕快！"
  }
 ],
 "D_C06_MOB_MUSIC": [
  {
   "who": "c06_mob_musician",
   "emotion": "平靜",
   "text": "這條路晚上很熱鬧，常有人唱歌。"
  }
 ],
 "D_C06_MOB_MUSIC_END": [
  {
   "who": "c06_mob_musician",
   "emotion": "開心",
   "text": "為小偵探彈一首開心的歌！"
  }
 ],
 "D_C06_MOB_CYCLIST": [
  {
   "who": "c06_mob_cyclist",
   "emotion": "平靜",
   "text": "我從花蓮一路騎下來，好累喔。"
  }
 ],
 "D_C06_MOB_CYCLIST_END": [
  {
   "who": "c06_mob_cyclist",
   "emotion": "開心",
   "text": "休息夠了，下一站往海邊騎！"
  }
 ],
 "D_C06_MOB_HIKER": [
  {
   "who": "c06_mob_hiker",
   "emotion": "平靜",
   "text": "步道上有猴子，不要餵牠們喔。"
  },
  {
   "who": "c06_mob_hiker",
   "emotion": "平靜",
   "text": "食物收進包包，牠們就比較不會靠近。"
  }
 ],
 "D_C06_MOB_HIKER_END": [
  {
   "who": "c06_mob_hiker",
   "emotion": "開心",
   "text": "從上面看海，好像整片海都是藍的。"
  }
 ],
 "D_C06_MUSEUM_IDLE": [
  {
   "who": "c06_museum_vol",
   "emotion": "平靜",
   "text": "這間特展廳，介紹海邊洞穴和月亮。"
  },
  {
   "who": "c06_museum_vol",
   "emotion": "平靜",
   "text": "牆上這些圖，是月亮一個月的變化。"
  },
  {
   "who": "c06_museum_vol",
   "emotion": "平靜",
   "text": "從看不見，慢慢變圓，再慢慢變細。"
  }
 ],
 "D_C06_MUSEUM_IDLE_END": [
  {
   "who": "c06_museum_vol",
   "emotion": "開心",
   "text": "聽說你們在八仙洞用上了月亮的知識？"
  }
 ],
 "D_C06_INN_IDLE": [
  {
   "who": "c06_inn",
   "emotion": "平靜",
   "text": "陳館長打過電話，叫我照顧你們。"
  },
  {
   "who": "c06_inn",
   "emotion": "平靜",
   "text": "累了就來休息，吃飽睡飽！"
  }
 ],
 "D_C06_INN_IDLE_END": [
  {
   "who": "c06_inn",
   "emotion": "開心",
   "text": "今晚好好睡，明天又要出發了吧？"
  }
 ],
 "D_C06_SHOP_IDLE": [
  {
   "who": "c06_shop",
   "emotion": "平靜",
   "text": "要買藥草還是點心？慢慢挑。"
  }
 ],
 "D_C06_SMITH_IDLE": [
  {
   "who": "c06_smith",
   "emotion": "平靜",
   "text": "我以前修漁船，現在修裝備！"
  }
 ],
 "D_C06_ZHE_1": [
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "池上的稻田好大，我想吃飯糰！"
  }
 ],
 "D_C06_ZHE_2": [
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "碾米機加種子……他在做什麼啊？"
  }
 ],
 "D_C06_ZHE_3": [
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "八仙洞的月亮燈……我有點怕，又有點想看！"
  }
 ],
 "D_C06_ZHE_4": [
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "他把種子包好，好像很怕弄壞耶。"
  }
 ],
 "D_C06_CARD_NEXT": [
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "最南的縣、老城門、愛吃香蕉的動物……"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "城的舊名字裡，藏著一種動物。"
  },
  {
   "who": "agu",
   "emotion": "開心",
   "text": "咕，想不出來可以按「問阿咕」。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "附註說他衣服還沒乾，哈哈！"
  }
 ],
 "D_C06_PRANK_1": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "寶箱「噗」地噴出一團海沙！"
  },
  {
   "who": "agu",
   "emotion": "驚訝",
   "text": "哈、哈啾！咕……沙子跑進羽毛了。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "沙子裡有怪盜的冷笑話卡，我念喔。"
  }
 ],
 "D_C06_PRANK_2": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "一隻發條小螃蟹跳出來，繞了一圈！"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "螃蟹停住，背上夾著一張卡片。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，又是冷笑話卡。"
  }
 ],
 "D_C06_PRANK_3": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "「嘟嘟——」一台發條小火車繞了一圈！"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "車廂裡有冷笑話卡，我念我念！"
  }
 ],
 "D_C06_BOSS_1A": [
  {
   "who": "c06_surfer",
   "emotion": "開心",
   "text": "嘿！今晚的浪，剛剛好！"
  },
  {
   "who": "c06_surfer",
   "emotion": "神祕",
   "text": "小朋友，來看本大師衝浪嗎？"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "長板子、問浪和風、黑色緊身衣……"
  },
  {
   "who": "c06_surfer",
   "emotion": "驚訝",
   "text": "咦？你們怎麼知道我的事？"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，用學到的東西，一題一題來。"
  }
 ],
 "D_C06_BOSS_1B": [
  {
   "who": "hero",
   "emotion": "開心",
   "text": "證人說的，全部對上了！"
  },
  {
   "who": "c06_surfer",
   "emotion": "生氣",
   "text": "哼！我真的會衝浪，表演給你看！"
  },
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "他一站上板子——「撲通！」跌進淺水。"
  },
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "板子翻過來，底下全是發條齒輪！"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "那不是衝浪板，是機器！"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "黑色防寒衣一扯，藍色斗篷飄起來。"
  },
  {
   "who": "kaito",
   "emotion": "開心",
   "text": "沒錯！我就是怪盜夜光鷗！"
  },
  {
   "who": "kaito",
   "emotion": "生氣",
   "text": "不准笑！是板子自己翻過來的！"
  },
  {
   "who": "kaito",
   "emotion": "開心",
   "text": "出來吧，發條旗魚刺刺號！"
  },
  {
   "who": "cici",
   "emotion": "生氣",
   "text": "（喀啦喀啦——咻！）"
  },
  {
   "who": "agu",
   "emotion": "驚訝",
   "text": "咕！尖嘴衝過來了，小心！"
  }
 ],
 "D_C06_BOSS_2_WIN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "刺刺號噗噗兩聲，趴在海灘上，發條鬆了，不動了。"
  },
  {
   "who": "kaito",
   "emotion": "驚訝",
   "text": "哇啊——！"
  },
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "一道小浪打來，怪盜被潑得一身溼。"
  },
  {
   "who": "kaito",
   "emotion": "生氣",
   "text": "我、我是故意洗澡的！很涼！"
  },
  {
   "who": "kaito",
   "emotion": "平靜",
   "text": "種子在防潮罐裡，一顆都沒溼。"
  },
  {
   "who": "kaito",
   "emotion": "開心",
   "text": "下一張預告卡，給你們！再見！"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "一陣藍色的煙，怪盜不見了。"
  }
 ],
 "D_C06_BOSS_ESCAPE": [
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "防潮罐乾乾的，蓋子也蓋得好好的。"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "罐子上貼著他寫的字！"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，快送回池上給黃阿公。"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "預告卡我先收著，回去再念。"
  }
 ],
 "D_C06_HINT_DIAL_2": [
  {
   "who": "agu",
   "text": "咕，石刻牌上的話，和壁畫放在一起看看。"
  }
 ],
 "D_C06_X_STAND_DONE": [
  {
   "who": "narrator",
   "text": "展台上排好了 5 件漂流木作品。"
  }
 ],
 "D_C06_HINT_M2R_1": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，展台都排好了，告訴森哥吧。"
  }
 ],
 "D_C06_HINT_M2R_2": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，森哥在臺東舊站的展台旁邊。"
  }
 ],
 "D_C06_HINT_CLOCK_1": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，有隻發條怪擋在轉盤室前面。"
  }
 ],
 "D_C06_HINT_CLOCK_2": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，先補好體力，再走過去挑戰它。"
  }
 ],
 "D_C06_HINT_CAVEEND_1": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，三盞燈都亮了，木門打開了。"
  }
 ],
 "D_C06_HINT_CAVEEND_2": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，轉盤室最裡面的木門，走進去看看。"
  }
 ],
 "D_C06_HINT_JAR_1": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，刺刺號不動了，罐子就在附近。"
  }
 ],
 "D_C06_HINT_JAR_2": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，走到刺刺號停下來的地方看看。"
  }
 ],
 "D_C06_HINT_SIDE_1": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，再跟請我們幫忙的人說一次話。"
  }
 ],
 "D_C06_HINT_SIDE_2": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，打開偵探筆記的委託頁，看看要找誰。"
  }
 ],
 "D_C06_ARTIST_WAIT": [
  {
   "who": "c06_artist",
   "emotion": "擔心",
   "text": "作品被沖到三仙台的海灘，拜託了！"
  },
  {
   "who": "c06_artist",
   "emotion": "平靜",
   "text": "5 件都找到，再拿回來給我。"
  }
 ],
 "D_C06_ARTIST_IDLE_MID": [
  {
   "who": "c06_artist",
   "emotion": "開心",
   "text": "來看展覽的人越來越多了！"
  },
  {
   "who": "c06_artist",
   "emotion": "平靜",
   "text": "怪人的事，問問稻農姊姊和解說員吧。"
  }
 ],
 "D_C06_PADDY_IDLE": [
  {
   "who": "c06_paddy_sis",
   "emotion": "擔心",
   "text": "黃阿公的穀倉，就在稻田旁邊。"
  },
  {
   "who": "c06_paddy_sis",
   "emotion": "平靜",
   "text": "門口有曬穀場的那一間，快去看看！"
  }
 ],
 "D_C06_SXT_IDLE": [
  {
   "who": "c06_sxt_guide",
   "emotion": "平靜",
   "text": "三仙台是看日出的好地方喔。"
  },
  {
   "who": "c06_sxt_guide",
   "emotion": "平靜",
   "text": "八拱橋在整修，現在不能過喔。"
  }
 ],
 "D_C06_MILL_IDLE_MID": [
  {
   "who": "c06_mill_uncle",
   "emotion": "平靜",
   "text": "那個穿黑衣服的人，你們找到了嗎？"
  },
  {
   "who": "c06_mill_uncle",
   "emotion": "平靜",
   "text": "稻農姊姊、三仙台的解說員也許看過他。"
  }
 ],
 "D_C06_M4_WAIT": [
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "線索還沒到齊，再去問問看吧！"
  }
 ],
 "D_C06_KD_STEP_ONE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "石板亮起來了。"
  }
 ],
 "D_C06_KD_STEP_DOOR": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "木門上刻著 4 個月亮，推不開。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，門旁邊的石板，好像和門有關係。"
  }
 ],
 "D_C06_ELITE_A": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "潮池旁有個黑黑圓圓的機關，擋住寶箱。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，是遮遮號！不打也可以往前走。"
  }
 ],
 "D_C06_KD_MIRROR_ONE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "鏡子轉到對的方向了。"
  }
 ],
 "D_C06_MINIBOSS_A": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "一個像時鐘的機關擋住路，指針亂轉。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，是圓缺號！打倒它才能往前走。"
  }
 ],
 "D_C06_KD_CLOCKFACE": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "圓缺號停下來，掉出一塊鐘面碎片。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，轉盤那邊，也許用得上。"
  }
 ],
 "D_C06_KD_LAMP_B_DARK": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "太暗了，石刻牌上的字看不清楚。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，要是有光照過來就好了。"
  }
 ],
 "D_C06_KD_DIAL_DOOR": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "木門上有 3 盞燈，還沒有全亮。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，門前的大石盤，好像能轉。"
  }
 ],
 "D_C06_YONGAN_LOCKED": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "木柵從裡面拴住了，推不開。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，從裡面拴住，就要從裡面打開。"
  }
 ],
 "D_C06_FISHER_M6WAIT": [
  {
   "who": "c06_fisher",
   "emotion": "平靜",
   "text": "海灘入口有巡守隊的繩子，從那裡進去。"
  },
  {
   "who": "c06_fisher",
   "emotion": "平靜",
   "text": "要跟巡守隊阿姨一起喔。"
  }
 ],
 "D_C06_E04_LOCKED": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "海灘入口拉著繩子，牌子寫著："
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "「晚上請和巡守隊一起進入。」"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，旁邊的漁夫阿伯，也許知道怎麼進去。"
  }
 ],
 "D_C06_BOSS_1_RETRY": [
  {
   "who": "c06_surfer",
   "emotion": "開心",
   "text": "哈！說不出來吧？再來比一場！"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，別急，把題目一題一題答對。"
  }
 ],
 "D_C06_CARD_TEXT": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「往台灣最南的縣走。」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「那裡有一座老城門，」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「城的舊名字裡，藏著一種愛吃香蕉的動物。」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「附註：我的衣服到現在還沒乾。」"
  }
 ],
 "D_C06_ZHE_5": [
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "下一站在哪裡？再看一次預告卡吧！"
  }
 ],
 "D_C06_S6_WAIT": [
  {
   "who": "c06_fisher",
   "emotion": "平靜",
   "text": "海岸林裡有會滾的礁岩，浮球在它們身上。"
  },
  {
   "who": "c06_fisher",
   "emotion": "平靜",
   "text": "還差幾個，慢慢找，不要急。"
  }
 ],
 "D_C06_PUYUMA_LATER": [
  {
   "who": "c06_puyuma_aunt",
   "emotion": "平靜",
   "text": "好，想看的時候再來找我。"
  }
 ],
 "D_C06_BUNUN_LATER": [
  {
   "who": "c06_bunun_bro",
   "emotion": "平靜",
   "text": "好，想看的時候再來找我。"
  }
 ],
 "D_C06_STATION_IDLE_M3": [
  {
   "who": "c06_station_vol",
   "emotion": "開心",
   "text": "去池上的接駁車開了，要坐嗎？"
  },
  {
   "who": "c06_station_vol",
   "emotion": "平靜",
   "text": "坐一下就到池上車站，回來也可以。"
  }
 ],
 "D_C06_SHORTCUT2_LOCKED": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "站牌上寫著：「接駁車準備中。」"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，去水車米廠幫阿伯，也許車就開了。"
  }
 ],
 "D_C06_HINT_M1_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，去池上的穀倉，找黃阿公說話。"
  }
 ],
 "D_C06_HINT_M1_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，題目不用急，先看清楚在問什麼。"
  }
 ],
 "D_C06_HINT_M1_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，想想早餐和點心，哪些是米做的？"
  }
 ],
 "D_C06_HINT_M2_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，作品被沖到三仙台的海灘那一帶。"
  }
 ],
 "D_C06_HINT_M2_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，找地上亮亮的地方，走過去按 Ⓐ 撿起來。"
  }
 ],
 "D_C06_HINT_M2_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，地上亮亮的地方，走過去按 Ⓐ 撿起來。"
  }
 ],
 "D_C06_HINT_M2P_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，作品撿齊了，回臺東舊站的展台。"
  }
 ],
 "D_C06_HINT_M2P_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，比一比展台上的影子，先找有翅膀的。"
  }
 ],
 "D_C06_HINT_M2P_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，比一比展台上的影子，先找有翅膀的。"
  }
 ],
 "D_C06_HINT_M3_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，去鹿野的水車米廠，找碾米廠阿伯。"
  }
 ],
 "D_C06_HINT_M3_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，再和碾米廠阿伯說話，他會出題考你。"
  }
 ],
 "D_C06_HINT_M3_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，想想家裡煮飯時，米要先做什麼？"
  }
 ],
 "D_C06_HINT_M4C1_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，種田的人，常看到路過的人。"
  }
 ],
 "D_C06_HINT_M4C1_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，去池上的稻田邊，找稻農姊姊說話。"
  }
 ],
 "D_C06_HINT_M4C1_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，找稻農姊姊，問她有沒有看到怪人。"
  }
 ],
 "D_C06_HINT_M4C2_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，有人一直在問海的事。"
  }
 ],
 "D_C06_HINT_M4C2_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，去三仙台，找解說員說話。"
  }
 ],
 "D_C06_HINT_M4C2_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，到三仙台找解說員，問問怪人的事。"
  }
 ],
 "D_C06_HINT_M4C3_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，水車米廠那邊，也有人看過他。"
  }
 ],
 "D_C06_HINT_M4C3_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，去鹿野的水車米廠，找碾米廠阿伯說話。"
  }
 ],
 "D_C06_HINT_M4C3_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，和碾米廠阿伯說話，聽他說怪人。"
  }
 ],
 "D_C06_HINT_M4_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，線索到齊了，去跟阿哲一起推理。"
  }
 ],
 "D_C06_HINT_M4_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，四個人裡，誰要用長板子，又要看浪？"
  }
 ],
 "D_C06_HINT_M4_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，四個人裡，誰要用長板子，又要看浪？"
  }
 ],
 "D_C06_HINT_M5_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，八仙洞裡，還有機關沒解開。"
  }
 ],
 "D_C06_HINT_M5_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，打開偵探筆記，看看現在要做哪一步。"
  }
 ],
 "D_C06_HINT_M5_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，和洞口的解說員說話，請他開門。"
  }
 ],
 "D_C06_HINT_M6_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，紙條說：今晚，三仙台的海灘見。"
  }
 ],
 "D_C06_HINT_M6_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，從三仙台拉繩子的入口，走進海灘。"
  }
 ],
 "D_C06_HINT_M6_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，聽完阿伯說的，從拉繩子的入口進海灘。"
  }
 ],
 "D_C06_HINT_M6R_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，稻種罐要送回原來的地方。"
  }
 ],
 "D_C06_HINT_M6R_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，去池上的穀倉，把罐子交給黃阿公。"
  }
 ],
 "D_C06_HINT_M6R_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，走進穀倉，和黃阿公說話。"
  }
 ],
 "D_C06_HINT_CARD_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，愛吃香蕉的動物，是哪一種？"
  }
 ],
 "D_C06_HINT_CARD_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，有一個地方，以前的名字叫「阿○」。"
  }
 ],
 "D_C06_HINT_S6_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，浮球卡在礁岩身上。海岸林和蘭嶼都有。"
  }
 ],
 "D_C06_HINT_S6_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，打倒滾滾礁岩，找齊 3 個，再去找漁夫阿伯。"
  }
 ],
 "D_C06_HINT_S6_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，礁岩不見了，就走出去再進來看看。"
  }
 ],
 "D_C06_HINT_SIDE": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，再問問委託人要找什麼。"
  }
 ],
 "D_C06_DRAFT_NOTE_E01_5_27_AFTER": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "站牌：「接駁車，往池上車站。」"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "車子開了！走到車前的光圈，就能上車。"
  }
 ],
 "D_C06_DRAFT_NOTE_E02_58_7_AFTER": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "站牌：「接駁車，往臺東市。」"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "車子開了！走到車前的光圈，就能上車。"
  }
 ],
 "D_C06_DRAFT_NOTE_EI3_12_4_AFTER": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "稻種罐回來了，穩穩地放在木架正中間。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "明年春天，這些稻種又可以種下去了。"
  }
 ],
 "D_C06_HIDDEN_E01": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "樹叢後面，好像有一條小路……"
  }
 ],
 "D_C06_HIDDEN_E02": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "竹林裡有風吹過來，裡面好像有空地。"
  }
 ],
 "D_C06_HIDDEN_E03": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "礁石縫後面，傳來小小的浪聲。"
  }
 ],
 "D_C06_HIDDEN_E04": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "步道下面的石縫，好像能鑽進去。"
  }
 ],
 "D_C06_HIDDEN_E05": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "岩縫裡長滿了草，後面有一點亮光。"
  }
 ],
 "D_C06_HIDDEN_ED1": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "岩縫透進一點光，上面好像有小洞。"
  }
 ],
 "D_C06_HIDDEN_ED2": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "牆縫裡有風吹出來，涼涼的。"
  }
 ],
 "D_C06_CARD_OLDSTATION": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "這裡以前是臺東火車站，後來停用了。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "現在留著老鐵道、光華號車廂，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "還有讓火車掉頭的迴車道。"
  }
 ],
 "D_C06_CARD_KUANGHUA": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "光華號是以前跑臺東和花蓮的火車。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "車廂修好以後，2026 年回到舊站。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "能不能進去，要看現場的公告。"
  }
 ],
 "D_C06_CARD_NMP": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "國立臺灣史前文化博物館，本館在臺東市。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "它也管理卑南遺址公園。"
  }
 ],
 "D_C06_CARD_PUYUMA": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "卑南族以臺東平原為家，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "知本是主要的部落之一。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "卑南族的祭典裡，年祭的規模最大，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "大約在每年 12 月。"
  }
 ],
 "D_C06_CARD_GARLAND": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "卑南族人在祭典時會編花環，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "送給族人，也會替會場裡的來賓戴上。"
  }
 ],
 "D_C06_CARD_PUYUMA_HI": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "知本的卑南族人見面說「'inavayan」。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "南王的卑南族人說「inabayan」。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "不同部落，說法不太一樣喔。"
  }
 ],
 "D_C06_CARD_BROWN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "伯朗大道正式的名字是錦新三號道路。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "路兩旁沒有電線桿和房子，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "只看得到田和遠遠的山。"
  }
 ],
 "D_C06_CARD_MILL": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "鹿野瑞源有一座老水車米廠。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "以前引溪水推動水車，帶動機器碾米。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "後來大家改用電碾米，這裡就停業了。"
  }
 ],
 "D_C06_CARD_HAKKA": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "池上、關山、鹿野住著很多客家人。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "客家話是這裡常用的語言之一。"
  }
 ],
 "D_C06_CARD_TT30": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "臺東區農業改良場花了 8 年，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "培育出稻米新品種「臺東 30 號」，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "2002 年正式命名。"
  }
 ],
 "D_C06_CARD_JIAHE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "「臺東 30 號」的商品名叫「嘉禾」，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "意思是長得很好的水稻。"
  }
 ],
 "D_C06_CARD_BUNUN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "臺東縣海端鄉是布農族的家鄉之一。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "布農族最有代表性的祭典是射耳祭，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "大約在每年 4、5 月。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "「祈禱小米豐收歌」也很有名。"
  }
 ],
 "D_C06_CARD_SANXIAN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "傳說呂洞賓、李鐵拐、何仙姑來過島上，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "所以叫三仙台。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "它原本和陸地連在一起，被海浪沖斷，變成小島。"
  }
 ],
 "D_C06_CARD_PISILIANG": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "以前阿美族叫這裡 PiSiLiAng，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "意思是「養羊的地方」。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "族人把羊放在島上，潮水讓羊不亂跑。"
  }
 ],
 "D_C06_CARD_BRIDGE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "八拱橋將近 400 公尺長，1987 年完工。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "現在正在整修，預計 2027 年底完工，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "這段時間不能走上去。"
  }
 ],
 "D_C06_CARD_BAOBAO": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "附近部落的孩子組了鼓樂隊，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "把漁業用的浮球切一半，做成鼓。"
  }
 ],
 "D_C06_CARD_BAXIAN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "八仙洞在長濱鄉面海的峭壁上。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "這裡發現很多很古老的東西，叫「長濱文化」，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "是目前知道臺灣最古老的史前文化遺址。"
  }
 ],
 "D_C06_CARD_SEACAVE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "陸地一點一點升高，海浪沖刷岩壁，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "就形成一個個海蝕洞。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "越低的洞，年紀越輕。"
  }
 ],
 "D_C06_CARD_MONKEY": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "步道上可能遇到猴子。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "食物收好、不要餵牠們，安靜走過去就好。"
  }
 ],
 "D_C06_CARD_PEBBLE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "三仙台北邊是一片礫石海灘。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "礫石就是被海水磨圓的小石頭。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "浪打上來時，石頭會發出很大的聲音。"
  }
 ],
 "D_C06_CARD_LIGHT": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "島上的燈杆是東海岸最早的燈台，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "1915 年蓋好，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "現在用太陽能，沒有人看守。"
  }
 ],
 "D_C06_CARD_SUNRISE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "三仙台是迎接臺灣第一道陽光的地方之一。"
  }
 ],
 "D_C06_CARD_NIGHT_SAFE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "晚上到海邊要和大人一起，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "不要下水，也不要跨過圍欄。"
  }
 ],
 "D_C06_CARD_MANTOU": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "饅頭岩在蘭嶼西邊，是蘭嶼的地標。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "不管坐飛機還是坐船，第一眼就看得到。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "它是火山留下來的岩石。"
  }
 ],
 "D_C06_CARD_ELEPHANT": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "蘭嶼海邊有很多奇特的岩石，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "像鱷魚岩、坦克岩、雙獅岩，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "還有長得像大象鼻子的象鼻岩。"
  }
 ],
 "D_C06_CARD_HONGTOU": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "蘭嶼以前叫「紅頭嶼」。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "後來島上盛產蘭花，就改名叫蘭嶼。"
  }
 ],
 "D_C06_CARD_AMYAN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "達悟族把一年分成三個季節。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "冬天是飛魚快來的季節，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "大家會為飛魚季做準備。"
  }
 ],
 "D_C06_CARD_FLYINGFISH_FEST": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "飛魚季在春天，飛魚祭有很多儀式。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "這段時間，去灘頭以前要先問部落的人，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "也不要摸拼板舟。"
  }
 ],
 "D_C06_CARD_MANNERS": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "拍照前先問；沒有主人帶，不進別人家；"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "不摸、不坐拼板舟。"
  }
 ],
 "D_C06_CARD_NOWINE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "達悟族的傳統裡，沒有釀酒的習慣。"
  }
 ],
 "D_C06_CARD_EI4_MOON": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "月亮一個月裡，會從新月變上弦月、滿月，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "再變下弦月，最後回到新月。"
  }
 ],
 "D_C06_CARD_EI4_HALL": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "這間特展廳是遊戲裡想像的展示空間，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "不是史前館真的展廳。"
  }
 ],
 "RELIC_C06": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "台東米原種種子（遊戲虛構的文物）"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "池上的黃阿公家，每年留下最好的稻穀，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "裝進罐子裡，當作下一年的種子。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "這罐種子從阿公的阿公那一代傳下來，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "一年接一年，種出一片又一片稻田。"
  }
 ],
 "RELIC_C06_GULL": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "「這罐種子，是一年一年留下來的。」"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "「種下去，就會變成下一片稻田。」"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "「它怕溼，請放在乾乾的地方。」"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "「附註：我數過了，一顆都沒少。」"
  }
 ],
 "D_C06_M4_CALL": [
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "等一下！我的筆記本都快寫滿了。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "過來找我說話，我們一起整理線索！"
  }
 ],
 "D_C06_ED1_ARRIVE": [
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "洞裡好安靜，我們腳步放輕。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，往裡面走，先找石刻牌來讀。"
  }
 ],
 "D_C06_LOCK_ED2_BARS": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "前面的石柵放下來了，推不開。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，旁邊那個大發條鐘，好像在看守石柵。"
  }
 ],
 "D_C06_E04_ARRIVE": [
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "哇，晚上的海灘！大家靠近一點走。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，紙條說的地方，就是這裡。"
  }
 ],
 "D_C06_HINT_CAVEIN_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，柵門打開了，走進八仙洞看看。"
  }
 ],
 "D_C06_HINT_CAVEIN_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，進了洞口，先找石刻牌來讀。"
  }
 ],
 "D_C06_HINT_M6B_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，晚上的海灘上，有人抱著長板子。"
  }
 ],
 "D_C06_HINT_M6B_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，從海灘入口往右上走，沙灘中間找找看。"
  }
 ],
 "D_C06_HINT_NEXT_START_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，稻農姊姊說，穀倉一早就出事了。"
  }
 ],
 "D_C06_HINT_NEXT_START_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，從車站往左下走，門口有曬穀場的就是穀倉。"
  }
 ],
 "D_C06_HINT_NEXT_M23_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，黃阿公說，有兩個人也遇到怪事。"
  }
 ],
 "D_C06_HINT_NEXT_M23_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，水車米廠在池上的右下邊，舊站在臺東市。"
  }
 ],
 "D_C06_HINT_NEXT_M2_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，還有一個人的作品，被浪沖走了。"
  }
 ],
 "D_C06_HINT_NEXT_M2_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，往南走到臺東市，左下邊就是臺東舊站。"
  }
 ],
 "D_C06_HINT_NEXT_M3_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，鹿野有位阿伯，也說看到怪人。"
  }
 ],
 "D_C06_HINT_NEXT_M3_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，在池上那張地圖的右下邊，有一間水車米廠。"
  }
 ],
 "D_C06_HINT_NEXT_M4_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，阿哲的筆記本寫得滿滿的，他好像有話說。"
  }
 ],
 "D_C06_HINT_NEXT_M4_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，走到阿哲旁邊，按 Ⓐ 和他說話。"
  }
 ],
 "D_C06_HINT_NEXT_M5_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，阿哲剛才說到一個洞，就在海邊。"
  }
 ],
 "D_C06_HINT_NEXT_M5_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，從臺東市往東走到東海岸，八仙洞在左上邊。"
  }
 ],
 "D_C06_HINT_NEXT_M6_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，要去晚上的海灘，先問問常在海邊的人。"
  }
 ],
 "D_C06_HINT_NEXT_M6_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，成功漁港在東海岸的右下邊，找漁夫阿伯。"
  }
 ]
};
window.SPEAKERS_C06_CONTENT = {
 "c06_surfer": "衝浪手",
 "cici": "刺刺號",
 "c06_station_vol": "舊站志工阿姨",
 "c06_artist": "森哥",
 "c06_guild": "公會導師",
 "c06_snack": "名產攤阿姨",
 "c06_mob_grandma": "早餐店阿嬤",
 "c06_mob_kid": "小禾",
 "c06_mob_musician": "彈吉他的大哥",
 "c06_mob_cyclist": "騎車的姊姊",
 "c06_puyuma_aunt": "卑南族阿姨",
 "c06_puyuma_sis": "編花環的姊姊",
 "c06_farmer": "黃阿公",
 "c06_paddy_sis": "稻農姊姊",
 "c06_bike_aunt": "租車阿姨",
 "c06_mill_uncle": "碾米廠阿伯",
 "c06_hakka_kid": "阿豐",
 "c06_bunun_bro": "布農族大哥",
 "c06_bunun_kid": "阿布",
 "c06_sxt_guide": "三仙台解說員",
 "c06_fisher": "漁夫阿伯",
 "c06_beach_kid": "小海",
 "c06_cave_staff": "八仙洞解說員",
 "c06_mob_hiker": "健行的叔叔",
 "c06_night_patrol": "巡守隊阿姨",
 "c06_tao_uncle": "達悟族阿伯",
 "c06_tao_kid": "阿嶼",
 "c06_lanyu_sis": "民宿姊姊",
 "c06_museum_vol": "史前館志工伯伯",
 "c06_inn": "旅店姊姊",
 "c06_shop": "道具店阿伯",
 "c06_smith": "武器防具店姊姊",
 "c06_ferry_staff": "接駁站櫃台姊姊",
 "c06_station_staff": "池上車站站務員",
 "c06_airport_ly": "蘭嶼機場櫃台阿姨"
};
window.QUESTS_C06_CONTENT = {
 "Q4_C06_M1": {
  "title": "空空的稻種罐架",
  "giver": "c06_farmer",
  "map": "EI3",
  "kind": "help",
  "line": "main",
  "goal": "幫池上的黃阿公，答對 2 題家鄉的問題。",
  "log_next": "臺東舊站的森哥、鹿野水車米廠的碾米廠阿伯，好像也遇到怪事。",
  "subject": "社會",
  "units": [],
  "count": 2,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [],
  "requires_cond": {
   "flag": "_dlg:D_C06_ARRIVE"
  },
  "hint": "M1",
  "hint_prefix": "D_C06_HINT_",
  "reward": {
   "exp": 20,
   "gold": 13,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C06_M1A",
  "dialog_end": "D_C06_M1B",
  "draft_spec_steps": "① 和黃阿公說話 ② 看架上的借條 ③ 答 2 題",
  "draft_spec_completion": "答對 2 題",
  "draft_spec_items": "借條（記進偵探筆記）",
  "draft_spec_dialogs": [
   "D_C06_M1A",
   "D_C06_M1B"
  ]
 },
 "Q4_C06_M2": {
  "title": "漂流木的小展覽",
  "giver": "c06_artist",
  "map": "E01",
  "kind": "talk",
  "line": "main",
  "goal": "到三仙台的海灘找回森哥的 5 件漂流木作品，再放回展台。",
  "log_next": "小展覽開成了！池上的稻農姊姊、三仙台的解說員，好像也看過怪人。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C06_M1"
  ],
  "hint": "M2",
  "return_to": {
   "npc": "c06_artist",
   "map": "E01"
  },
  "steps": [
   {
    "id": "WOOD",
    "goal": "到三仙台的海灘，找回 5 件漂流木作品。",
    "done": {
     "all": [
      {
       "flag": "C06_WOOD_1"
      },
      {
       "flag": "C06_WOOD_2"
      },
      {
       "flag": "C06_WOOD_3"
      },
      {
       "flag": "C06_WOOD_4"
      },
      {
       "flag": "C06_WOOD_5"
      }
     ]
    },
    "hint": "M2"
   },
   {
    "id": "HANG",
    "goal": "回臺東舊站，看影子把作品放回展台。",
    "done": {
     "flag": "PZ_C06_WOODSHOW"
    },
    "hint": "M2P"
   },
   {
    "id": "RETURN",
    "goal": "告訴森哥展台排好了。",
    "talk": "c06_artist",
    "hint": "M2R"
   }
  ],
  "hint_prefix": "D_C06_HINT_",
  "reward": {
   "exp": 20,
   "gold": 13,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C06_M2A",
  "dialog_end": "D_C06_M2B",
  "draft_spec_steps": "① 聽森哥說明 ② 到三仙台海灘撿回 5 件 ③ 回森哥身邊放回展台 ④ 聽森哥講木頭的旅行",
  "draft_spec_completion": "播完 D_C06_M2_STORY",
  "draft_spec_items": "漂流木作品 ×5（交回）、第 5 件裡卡著的海鷗齒輪（物證）",
  "draft_spec_dialogs": [
   "D_C06_M2A",
   "D_C06_WOOD_1",
   "D_C06_WOOD_2",
   "D_C06_WOOD_3",
   "D_C06_WOOD_4",
   "D_C06_WOOD_5",
   "D_C06_M2_PLACE",
   "D_C06_M2_WRONG",
   "D_C06_M2_STORY",
   "D_C06_M2B"
  ]
 },
 "Q4_C06_M3": {
  "title": "水車米廠的米",
  "giver": "c06_mill_uncle",
  "map": "E02",
  "kind": "help",
  "line": "main",
  "goal": "聽鹿野水車米廠的碾米廠阿伯說米的故事，答對 3 題。",
  "log_next": "池上的稻農姊姊、三仙台的解說員，也許也看過那個人。",
  "subject": "混合",
  "subjects": [
   "自然",
   "自然",
   "國語"
  ],
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C06_M1"
  ],
  "hint": "M3",
  "hint_prefix": "D_C06_HINT_",
  "reward": {
   "exp": 26,
   "gold": 16,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C06_M3A",
  "dialog_end": "D_C06_M3B",
  "draft_spec_steps": "① 阿伯介紹水車怎麼碾米（同時取得證人 3 線索）② 答 3 題",
  "draft_spec_completion": "答對 3 題",
  "draft_spec_items": "偵探筆記「米變成飯」頁",
  "draft_spec_dialogs": [
   "D_C06_M3A",
   "D_C06_M3B"
  ]
 },
 "Q4_C06_M4": {
  "title": "三位證人的線索",
  "giver": "classmate",
  "map": null,
  "kind": "deduce",
  "line": "main",
  "goal": "問三位看過怪人的大人，再和阿哲一起推理。",
  "log_next": "推理完成！去東海岸的八仙洞，找洞口的解說員。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C06_M2",
   "Q4_C06_M3"
  ],
  "hint": "M4",
  "clues": [
   "clue_sf_1",
   "clue_sf_2",
   "clue_sf_3"
  ],
  "deduce": {
   "prompt": "咕，抱著長板子的那個人，扮成了什麼人呢？",
   "options": [
    "衝浪手",
    "潛水員",
    "救生員",
    "船長"
   ],
   "answer": "衝浪手",
   "dialog_wrong": "D_C06_M4_WRONG"
  },
  "steps": [
   {
    "id": "C1",
    "goal": "問池上的稻農姊姊。",
    "done": {
     "flag": "clue_sf_1"
    },
    "hint": "M4C1"
   },
   {
    "id": "C2",
    "goal": "問三仙台的解說員。",
    "done": {
     "flag": "clue_sf_2"
    },
    "hint": "M4C2"
   },
   {
    "id": "C3",
    "goal": "問鹿野的碾米廠阿伯。",
    "done": {
     "flag": "clue_sf_3"
    },
    "hint": "M4C3"
   },
   {
    "id": "DEDUCE",
    "goal": "和阿哲一起推理。",
    "done": {
     "flag": "_dedok:Q4_C06_M4"
    },
    "hint": "M4"
   }
  ],
  "hint_prefix": "D_C06_HINT_",
  "reward": {
   "exp": 26,
   "gold": 16,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C06_M4A",
  "dialog_end": "D_C06_M4B",
  "draft_spec_steps": "① 問池上的稻農姊姊 ② 問三仙台的解說員 ③ 問碾米廠阿伯（M3 開頭就會說）④ 和阿哲推理",
  "draft_spec_completion": "3 條線索＋選對「衝浪手」（選錯可重選，不扣分）",
  "draft_spec_items": "偵探筆記：變裝身分頁",
  "draft_spec_dialogs": [
   "D_C06_M4A",
   "D_C06_M4B",
   "D_C06_M4_WRONG"
  ]
 },
 "Q4_C06_M5": {
  "title": "八仙洞的月相轉盤",
  "giver": "c06_cave_staff",
  "map": "E03",
  "kind": "maze",
  "line": "main",
  "goal": "進八仙洞，轉開最深處的月相轉盤，找出怪盜藏的東西。",
  "log_next": "紙條寫著：今晚，三仙台的海灘見。成功漁港的漁夫阿伯，也許聽過什麼。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C06_M4"
  ],
  "hint": "M5",
  "maze": {
   "maps": [
    "ED1",
    "ED2"
   ],
   "done": {
    "flag": "_dlg:D_C06_CAVE_END"
   }
  },
  "steps": [
   {
    "id": "ENTER",
    "goal": "走進八仙洞，找踏板旁的石刻牌。",
    "done": {
     "any": [
      {
       "flag": "_dlg:D_C06_ED1_ARRIVE"
      },
      {
       "flag": "PZ_C06_STEP"
      }
     ]
    },
    "hint": "CAVEIN"
   },
   {
    "id": "STEP",
    "goal": "照月亮變化的順序，踩亮 4 塊踏板。",
    "done": {
     "flag": "PZ_C06_STEP"
    },
    "hint": "STEP"
   },
   {
    "id": "MIRROR",
    "goal": "替鏡子選方向，讓光照到月光石。",
    "done": {
     "flag": "PZ_C06_MIRROR"
    },
    "hint": "MIRROR"
   },
   {
    "id": "CLOCK",
    "goal": "停下守在轉盤室前的圓缺號。",
    "done": {
     "boss": "c06_m_moonclock"
    },
    "hint": "CLOCK"
   },
   {
    "id": "MOON",
    "goal": "轉動月相轉盤，點亮 3 盞燈。",
    "done": {
     "flag": "PZ_C06_MOON"
    },
    "hint": "DIAL"
   },
   {
    "id": "END",
    "goal": "走進木門，看看怪盜的工作檯。",
    "done": {
     "flag": "_dlg:D_C06_CAVE_END"
    },
    "hint": "CAVEEND"
   }
  ],
  "hint_prefix": "D_C06_HINT_",
  "reward": {
   "exp": 36,
   "gold": 21,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C06_M5A",
  "dialog_end": "D_C06_CAVE_END",
  "dialog_locked": "D_C06_M5L",
  "draft_spec_steps": "① 解說員打開洞口木柵門 ② 讀踏板廳石刻牌（4 塊刻痕牌可加強）③ 照月相順序踩月序踏板（副機關①）④ 停下遮遮號 ⑤ 轉鏡子照亮月光石（副機關②）、讀藍燈石刻牌 ⑥ 停下圓缺號 ⑦ 月相轉盤依序點亮黃、藍、白 3 盞燈（主機關）⑧ 看怪盜的工作檯 ⑨ 推開永安洞出口木柵（捷徑①）",
  "draft_spec_completion": "播完 D_C06_CAVE_END",
  "draft_spec_items": "刺刺號藍圖（物證）、紙條",
  "draft_spec_dialogs": [
   "D_C06_M5L",
   "D_C06_M5A",
   "D_C06_CAVE_END"
  ]
 },
 "Q4_C06_M6": {
  "title": "三仙台海灘的衝浪手",
  "giver": "c06_fisher",
  "map": "E03",
  "kind": "boss",
  "line": "main",
  "goal": "到三仙台的海灘，和衝浪手對決。",
  "goal_after": "把稻種罐送回池上，交給黃阿公。",
  "log_next": "第 6 章完成！預告卡的謎題，藏著下一站的名字。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C06_M5"
  ],
  "hint": "M6",
  "boss": "b06_surfer",
  "boss_chain": [
   "b06_cici"
  ],
  "boss_map": "E04",
  "return_to": {
   "npc": "c06_farmer",
   "map": "EI3"
  },
  "steps": [
   {
    "id": "ENTER",
    "goal": "從漁夫阿伯旁邊拉繩子的入口，走進晚上的海灘。",
    "done": {
     "any": [
      {
       "flag": "_dlg:D_C06_E04_ARRIVE"
      },
      {
       "boss": "b06_cici"
      }
     ]
    },
    "hint": "M6"
   },
   {
    "id": "BOSS",
    "goal": "在晚上的海灘，找出抱長板子的衝浪手。",
    "done": {
     "boss": "b06_cici"
    },
    "hint": "M6B"
   },
   {
    "id": "FIND",
    "goal": "走到刺刺號停下來的地方，找裝稻種的罐子。",
    "done": {
     "flag": "_dlg:D_C06_BOSS_ESCAPE"
    },
    "hint": "JAR"
   },
   {
    "id": "RETURN",
    "goal": "把稻種罐送回穀倉，交給黃阿公。",
    "talk": "c06_farmer",
    "hint": "M6R"
   }
  ],
  "hint_prefix": "D_C06_HINT_",
  "reward": {
   "exp": 36,
   "gold": 21,
   "item": null,
   "light": null,
   "title": "東海岸小偵探"
  },
  "dialog_start": "D_C06_M6A",
  "dialog_end": "D_C06_M6B",
  "after": {
   "dialog": "D_C06_CARD_TEXT",
   "then": "D_C06_CARD_NEXT"
  },
  "draft_spec_steps": "① 阿伯說晚上海灘有喀啦聲 → 入夜（過場）② 到 E04 和衝浪手對決（E04 整張 v3）③ 找到防潮罐 ④ 事件傳送到穀倉，交還黃阿公",
  "draft_spec_completion": "第 ④ 步對話播完",
  "draft_spec_items": "稻種罐、預告卡、文物守護章、稱號「東海岸小偵探」（第 5 章已用「縱谷小偵探」，避免重複）",
  "draft_spec_dialogs": [
   "D_C06_M6A",
   "D_C06_M6B",
   "D_C06_CARD_NEXT"
  ]
 },
 "Q4_C06_S1": {
  "title": "早餐桌上的米",
  "giver": "c06_mob_grandma",
  "map": "E01",
  "kind": "help",
  "line": "side",
  "goal": "幫臺東市的早餐店阿嬤，答對 3 題社會。",
  "subject": "社會",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C06_M1"
  ],
  "hint_prefix": "D_C06_HINT_",
  "reward": {
   "exp": 13,
   "gold": 9,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C06_S1A",
  "dialog_end": "D_C06_S1B",
  "draft_spec_steps": "阿嬤店裡有米漿、飯糰，也有客人從很多地方帶來的米食，請{name}幫忙分一分",
  "draft_spec_completion": "答對 3 題",
  "draft_spec_items": "—",
  "draft_spec_dialogs": [
   "D_C06_S1A",
   "D_C06_S1B"
  ]
 },
 "Q4_C06_S2": {
  "title": "火車跑了幾公里",
  "giver": "c06_mob_kid",
  "map": "E01",
  "kind": "help",
  "line": "side",
  "goal": "幫臺東市的小禾算火車的路程，答對 3 題數學。",
  "subject": "數學",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C06_M1"
  ],
  "hint_prefix": "D_C06_HINT_",
  "reward": {
   "exp": 13,
   "gold": 9,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C06_S2A",
  "dialog_end": "D_C06_S2B",
  "draft_spec_steps": "小禾愛火車，用車票上的里程算火車跑了幾公里幾公尺（題目數字由題庫出，**不寫真實里程**）",
  "draft_spec_completion": "答對 3 題",
  "draft_spec_items": "—",
  "draft_spec_dialogs": [
   "D_C06_S2A",
   "D_C06_S2B"
  ]
 },
 "Q4_C06_S3": {
  "title": "這些是什麼？",
  "giver": "c06_tao_kid",
  "map": "E05",
  "kind": "help",
  "line": "side",
  "goal": "陪蘭嶼的阿嶼說英文，答對 3 題英語。",
  "subject": "英語",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C06_M1"
  ],
  "hint_prefix": "D_C06_HINT_",
  "reward": {
   "exp": 13,
   "gold": 9,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C06_S3A",
  "dialog_end": "D_C06_S3B",
  "draft_spec_steps": "阿嶼在學英文，指著路邊的東西問「What are these?」",
  "draft_spec_completion": "答對 3 題",
  "draft_spec_items": "—",
  "draft_spec_dialogs": [
   "D_C06_S3A",
   "D_C06_S3B"
  ]
 },
 "Q4_C06_S4": {
  "title": "曬穀場的小實驗",
  "giver": "c06_hakka_kid",
  "map": "E02",
  "kind": "help",
  "line": "side",
  "goal": "幫鹿野的阿豐做曬穀小實驗，答對 3 題自然。",
  "subject": "自然",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C06_M1"
  ],
  "hint_prefix": "D_C06_HINT_",
  "reward": {
   "exp": 13,
   "gold": 9,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C06_S4A",
  "dialog_end": "D_C06_S4B",
  "draft_spec_steps": "阿豐把濕稻穀放在太陽下和陰影下，想知道哪邊乾得快",
  "draft_spec_completion": "答對 3 題",
  "draft_spec_items": "—",
  "draft_spec_dialogs": [
   "D_C06_S4A",
   "D_C06_S4B"
  ]
 },
 "Q4_C06_S5": {
  "title": "平凡的小大俠",
  "giver": "c06_beach_kid",
  "map": "E03",
  "kind": "help",
  "line": "side",
  "goal": "陪三仙台的小海讀課文，答對 3 題國語。",
  "subject": "國語",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C06_M1"
  ],
  "hint_prefix": "D_C06_HINT_",
  "reward": {
   "exp": 13,
   "gold": 9,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C06_S5A",
  "dialog_end": "D_C06_S5B",
  "draft_spec_steps": "小海想當大俠，可是他只會撿海灘垃圾；請{name}陪他讀課文",
  "draft_spec_completion": "答對 3 題",
  "draft_spec_items": "—",
  "draft_spec_dialogs": [
   "D_C06_S5A",
   "D_C06_S5B"
  ]
 },
 "Q4_C06_S6": {
  "title": "被撞走的浮球",
  "giver": "c06_fisher",
  "map": "E03",
  "kind": "hunt",
  "line": "side",
  "goal": "打倒滾滾礁岩，找回漁夫阿伯的 3 個浮球。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": {
   "item": "c06_float",
   "n": 3,
   "monster": "c06_reefrock",
   "map": "E03"
  },
  "requires": [
   "Q4_C06_M1"
  ],
  "hint": "S6",
  "hint_prefix": "D_C06_HINT_",
  "reward": {
   "exp": 18,
   "gold": 10,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C06_S6A",
  "dialog_end": "D_C06_S6B",
  "draft_spec_steps": "阿伯掛在碼頭邊的浮球被滾滾礁岩撞走、卡進石頭縫",
  "draft_spec_completion": "交回 3 個",
  "draft_spec_items": "浮球 ×3（交回）",
  "draft_spec_dialogs": [
   "D_C06_S6A",
   "D_C06_S6B"
  ]
 },
 "Q4_C06_S7": {
  "title": "伯朗大道騎一趟",
  "giver": "c06_bike_aunt",
  "map": "E02",
  "kind": "help",
  "line": "side",
  "goal": "幫池上的租車阿姨算路程，答對 3 題數學。",
  "subject": "數學",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C06_M1"
  ],
  "hint_prefix": "D_C06_HINT_",
  "reward": {
   "exp": 13,
   "gold": 9,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C06_S7A",
  "dialog_end": "D_C06_S7B",
  "draft_spec_steps": "阿姨的租車行要算客人騎了幾公里（題目數字由題庫出）",
  "draft_spec_completion": "答對 3 題",
  "draft_spec_items": "—",
  "draft_spec_dialogs": [
   "D_C06_S7A",
   "D_C06_S7B"
  ]
 },
 "Q4_C06_S8": {
  "title": "文化館前的椅子",
  "giver": "c06_bunun_kid",
  "map": "E02",
  "kind": "help",
  "line": "side",
  "goal": "幫海端的阿布排椅子，答對 3 題數學。",
  "subject": "數學",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C06_M1"
  ],
  "hint_prefix": "D_C06_HINT_",
  "reward": {
   "exp": 13,
   "gold": 9,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C06_S8A",
  "dialog_end": "D_C06_S8B",
  "draft_spec_steps": "阿布幫忙排文化館前廣場的觀眾椅子，一排幾張、排幾排",
  "draft_spec_completion": "答對 3 題",
  "draft_spec_items": "—",
  "draft_spec_dialogs": [
   "D_C06_S8A",
   "D_C06_S8B"
  ]
 }
};
window.DIALOG_FLAGS_C06_CONTENT = {
 "D_C06_WIT1": "clue_sf_1",
 "D_C06_WIT2": "clue_sf_2",
 "D_C06_M3A": "clue_sf_3"
};
window.DIALOG_MENUS_C06_CONTENT = {
 "D_C06_PUYUMA_IDLE": {
  "options": [
   {
    "text": "好",
    "dialog": "D_C06_PUYUMA_WATCH"
   },
   {
    "text": "下次",
    "dialog": "D_C06_PUYUMA_LATER"
   }
  ]
 },
 "D_C06_BUNUN_IDLE": {
  "options": [
   {
    "text": "好",
    "dialog": "D_C06_BUNUN_WATCH"
   },
   {
    "text": "下次",
    "dialog": "D_C06_BUNUN_LATER"
   }
  ]
 }
};
window.SPEAKER_ART_C06_CONTENT = {
 "c06_surfer": "boss_b06_surfer",
 "cici": "boss_b06_cici",
 "kaito": "npc_kaito"
};
window.NEXT_STEPS_C06_CONTENT = [
 {
  "id": "NEXT_START",
  "when": {
   "not": {
    "quest": "Q4_C06_M1"
   }
  },
  "goal": "去池上的穀倉，看看黃阿公出了什麼事。",
  "hint": "NEXT_START",
  "hint_prefix": "D_C06_HINT_"
 },
 {
  "id": "NEXT_M23",
  "when": {
   "all": [
    {
     "quest": "Q4_C06_M1"
    },
    {
     "not": {
      "quest": "Q4_C06_M2"
     }
    },
    {
     "not": {
      "quest": "Q4_C06_M3"
     }
    }
   ]
  },
  "goal": "去臺東舊站找森哥，或去水車米廠找碾米廠阿伯。",
  "hint": "NEXT_M23",
  "hint_prefix": "D_C06_HINT_"
 },
 {
  "id": "NEXT_M2",
  "when": {
   "all": [
    {
     "quest": "Q4_C06_M3"
    },
    {
     "not": {
      "quest": "Q4_C06_M2"
     }
    }
   ]
  },
  "goal": "去臺東市的臺東舊站，找森哥說話。",
  "hint": "NEXT_M2",
  "hint_prefix": "D_C06_HINT_"
 },
 {
  "id": "NEXT_M3",
  "when": {
   "all": [
    {
     "quest": "Q4_C06_M2"
    },
    {
     "not": {
      "quest": "Q4_C06_M3"
     }
    }
   ]
  },
  "goal": "去鹿野的水車米廠，找碾米廠阿伯說話。",
  "hint": "NEXT_M3",
  "hint_prefix": "D_C06_HINT_"
 },
 {
  "id": "NEXT_M4",
  "when": {
   "all": [
    {
     "quest": "Q4_C06_M2"
    },
    {
     "quest": "Q4_C06_M3"
    },
    {
     "not": {
      "quest": "Q4_C06_M4"
     }
    }
   ]
  },
  "goal": "和跟在後面的阿哲說話，一起整理線索。",
  "hint": "NEXT_M4",
  "hint_prefix": "D_C06_HINT_"
 },
 {
  "id": "NEXT_M5",
  "when": {
   "all": [
    {
     "quest": "Q4_C06_M4"
    },
    {
     "not": {
      "quest": "Q4_C06_M5"
     }
    }
   ]
  },
  "goal": "去東海岸的八仙洞，找洞口的解說員。",
  "hint": "NEXT_M5",
  "hint_prefix": "D_C06_HINT_"
 },
 {
  "id": "NEXT_M6",
  "when": {
   "all": [
    {
     "quest": "Q4_C06_M5"
    },
    {
     "not": {
      "quest": "Q4_C06_M6"
     }
    }
   ]
  },
  "goal": "去成功漁港，找漁夫阿伯打聽海灘的事。",
  "hint": "NEXT_M6",
  "hint_prefix": "D_C06_HINT_"
 },
 {
  "id": "CARD",
  "when": {
   "all": [
    {
     "quest": "Q4_C06_M6"
    },
    {
     "not": {
      "flag": "_chIn7"
     }
    }
   ]
  },
  "goal": "第 6 章完成了！想想預告卡的謎題，猜猜下一站。",
  "hint": "CARD",
  "hint_prefix": "D_C06_HINT_"
 }
];
window.ITEM_ON_GET_C06_CONTENT = {};
window.CH06_CONTENT_OVERLAY = {
 "npcs": {
  "E01": {
   "c06_station_vol": {
    "dialog": "D_C06_STATION_IDLE",
    "name": "舊站志工阿姨",
    "dialog_done": {
     "quest": "Q4_C06_M6",
     "dialog": "D_C06_STATION_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "not": {
        "quest": "Q4_C06_M3"
       }
      },
      "dialog": "D_C06_STATION_IDLE"
     },
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C06_M3"
        },
        {
         "not": {
          "quest": "Q4_C06_M6"
         }
        }
       ]
      },
      "dialog": "D_C06_STATION_IDLE_M3"
     },
     {
      "when": {
       "quest": "Q4_C06_M6"
      },
      "dialog": "D_C06_STATION_IDLE_END"
     }
    ]
   },
   "c06_artist": {
    "dialog": "D_C06_ARTIST_IDLE",
    "name": "森哥",
    "dialog_done": {
     "quest": "Q4_C06_M6",
     "dialog": "D_C06_ARTIST_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "not": {
        "quest": "Q4_C06_M1"
       }
      },
      "dialog": "D_C06_ARTIST_IDLE"
     },
     {
      "when": {
       "all": [
        {
         "active": "Q4_C06_M2"
        },
        {
         "not": {
          "all": [
           {
            "flag": "_dlg:D_C06_WOOD_1"
           },
           {
            "flag": "_dlg:D_C06_WOOD_2"
           },
           {
            "flag": "_dlg:D_C06_WOOD_3"
           },
           {
            "flag": "_dlg:D_C06_WOOD_4"
           },
           {
            "flag": "_dlg:D_C06_WOOD_5"
           }
          ]
         }
        }
       ]
      },
      "dialog": "D_C06_ARTIST_WAIT"
     },
     {
      "when": {
       "all": [
        {
         "active": "Q4_C06_M2"
        },
        {
         "flag": "_dlg:D_C06_WOOD_1"
        },
        {
         "flag": "_dlg:D_C06_WOOD_2"
        },
        {
         "flag": "_dlg:D_C06_WOOD_3"
        },
        {
         "flag": "_dlg:D_C06_WOOD_4"
        },
        {
         "flag": "_dlg:D_C06_WOOD_5"
        }
       ]
      },
      "dialog": "D_C06_M2_PLACE"
     },
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C06_M2"
        },
        {
         "not": {
          "quest": "Q4_C06_M6"
         }
        }
       ]
      },
      "dialog": "D_C06_ARTIST_IDLE_MID"
     },
     {
      "when": {
       "quest": "Q4_C06_M6"
      },
      "dialog": "D_C06_ARTIST_IDLE_END"
     }
    ],
    "quest": "Q4_C06_M2",
    "quests": [
     "Q4_C06_M2"
    ]
   },
   "c06_guild": {
    "dialog": "D_C06_GUILD_IDLE",
    "name": "公會導師",
    "dialog_done": {
     "quest": "Q4_C06_M6",
     "dialog": "D_C06_GUILD_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "not": {
        "quest": "Q4_C06_M6"
       }
      },
      "dialog": "D_C06_GUILD_IDLE"
     },
     {
      "when": {
       "quest": "Q4_C06_M6"
      },
      "dialog": "D_C06_GUILD_IDLE_END"
     }
    ]
   },
   "c06_snack": {
    "dialog": "D_C06_SNACK_IDLE",
    "name": "名產攤阿姨"
   },
   "c06_mob_grandma": {
    "dialog": "D_C06_GRANDMA_IDLE",
    "name": "早餐店阿嬤",
    "dialog_done": {
     "quest": "Q4_C06_M6",
     "dialog": "D_C06_GRANDMA_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "any": [
        {
         "not": {
          "quest": "Q4_C06_M1"
         }
        },
        {
         "all": [
          {
           "quest": "Q4_C06_S1"
          },
          {
           "not": {
            "quest": "Q4_C06_M6"
           }
          }
         ]
        }
       ]
      },
      "dialog": "D_C06_GRANDMA_IDLE"
     },
     {
      "when": {
       "quest": "Q4_C06_M6"
      },
      "dialog": "D_C06_GRANDMA_IDLE_END"
     }
    ],
    "quest": "Q4_C06_S1",
    "quests": [
     "Q4_C06_S1"
    ]
   },
   "c06_mob_kid": {
    "dialog": "D_C06_HE_IDLE",
    "name": "小禾",
    "dialog_done": {
     "quest": "Q4_C06_M6",
     "dialog": "D_C06_HE_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "any": [
        {
         "not": {
          "quest": "Q4_C06_M1"
         }
        },
        {
         "all": [
          {
           "quest": "Q4_C06_S2"
          },
          {
           "not": {
            "quest": "Q4_C06_M6"
           }
          }
         ]
        }
       ]
      },
      "dialog": "D_C06_HE_IDLE"
     },
     {
      "when": {
       "quest": "Q4_C06_M6"
      },
      "dialog": "D_C06_HE_IDLE_END"
     }
    ],
    "quest": "Q4_C06_S2",
    "quests": [
     "Q4_C06_S2"
    ]
   },
   "c06_mob_musician": {
    "dialog": "D_C06_MOB_MUSIC",
    "name": "彈吉他的大哥",
    "dialog_done": {
     "quest": "Q4_C06_M6",
     "dialog": "D_C06_MOB_MUSIC_END"
    },
    "dialog_rules": [
     {
      "when": {
       "not": {
        "quest": "Q4_C06_M6"
       }
      },
      "dialog": "D_C06_MOB_MUSIC"
     },
     {
      "when": {
       "quest": "Q4_C06_M6"
      },
      "dialog": "D_C06_MOB_MUSIC_END"
     }
    ]
   },
   "c06_mob_cyclist": {
    "dialog": "D_C06_MOB_CYCLIST",
    "dialog_done": {
     "quest": "Q4_C06_M6",
     "dialog": "D_C06_MOB_CYCLIST_END"
    },
    "dialog_rules": [
     {
      "when": {
       "not": {
        "quest": "Q4_C06_M6"
       }
      },
      "dialog": "D_C06_MOB_CYCLIST"
     },
     {
      "when": {
       "quest": "Q4_C06_M6"
      },
      "dialog": "D_C06_MOB_CYCLIST_END"
     }
    ]
   },
   "c06_puyuma_aunt": {
    "dialog": "D_C06_PUYUMA_IDLE",
    "name": "卑南族阿姨",
    "dialog_done": {
     "quest": "Q4_C06_M6",
     "dialog": "D_C06_PUYUMA_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "not": {
        "quest": "Q4_C06_M6"
       }
      },
      "dialog": "D_C06_PUYUMA_IDLE"
     },
     {
      "when": {
       "quest": "Q4_C06_M6"
      },
      "dialog": "D_C06_PUYUMA_IDLE_END"
     }
    ]
   },
   "c06_puyuma_sis": {
    "dialog": "D_C06_GARLAND_IDLE",
    "name": "編花環的姊姊",
    "dialog_done": {
     "quest": "Q4_C06_M6",
     "dialog": "D_C06_GARLAND_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "not": {
        "quest": "Q4_C06_M6"
       }
      },
      "dialog": "D_C06_GARLAND_IDLE"
     },
     {
      "when": {
       "quest": "Q4_C06_M6"
      },
      "dialog": "D_C06_GARLAND_IDLE_END"
     }
    ]
   },
   "c06_ferry_staff": {
    "dialog": "D_C06_FLIGHT_IDLE",
    "name": "接駁站櫃台姊姊",
    "dialog_done": {
     "quest": "Q4_C06_M6",
     "dialog": "D_C06_FLIGHT_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "not": {
        "quest": "Q4_C06_M1"
       }
      },
      "dialog": "D_C06_FLIGHT_LOCKED"
     },
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C06_M1"
        },
        {
         "not": {
          "quest": "Q4_C06_M6"
         }
        }
       ]
      },
      "dialog": "D_C06_FLIGHT_IDLE"
     },
     {
      "when": {
       "quest": "Q4_C06_M6"
      },
      "dialog": "D_C06_FLIGHT_IDLE_END"
     }
    ]
   }
  },
  "E02": {
   "c06_station_staff": {
    "dialog": "D_C06_PSTATION_IDLE",
    "name": "池上車站站務員",
    "dialog_done": {
     "quest": "Q4_C06_M6",
     "dialog": "D_C06_PSTATION_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "not": {
        "quest": "Q4_C06_M6"
       }
      },
      "dialog": "D_C06_PSTATION_IDLE"
     },
     {
      "when": {
       "quest": "Q4_C06_M6"
      },
      "dialog": "D_C06_PSTATION_IDLE_END"
     }
    ]
   },
   "c06_paddy_sis": {
    "dialog": "D_C06_WIT1",
    "name": "稻農姊姊",
    "dialog_done": {
     "quest": "Q4_C06_M6",
     "dialog": "D_C06_PADDY_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "not": {
        "quest": "Q4_C06_M1"
       }
      },
      "dialog": "D_C06_PADDY_IDLE"
     },
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C06_M1"
        },
        {
         "not": {
          "quest": "Q4_C06_M6"
         }
        }
       ]
      },
      "dialog": "D_C06_WIT1"
     },
     {
      "when": {
       "quest": "Q4_C06_M6"
      },
      "dialog": "D_C06_PADDY_IDLE_END"
     }
    ]
   },
   "c06_bike_aunt": {
    "dialog": "D_C06_BIKE_IDLE",
    "name": "租車阿姨",
    "dialog_done": {
     "quest": "Q4_C06_M6",
     "dialog": "D_C06_BIKE_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "any": [
        {
         "not": {
          "quest": "Q4_C06_M1"
         }
        },
        {
         "all": [
          {
           "quest": "Q4_C06_S7"
          },
          {
           "not": {
            "quest": "Q4_C06_M6"
           }
          }
         ]
        }
       ]
      },
      "dialog": "D_C06_BIKE_IDLE"
     },
     {
      "when": {
       "quest": "Q4_C06_M6"
      },
      "dialog": "D_C06_BIKE_IDLE_END"
     }
    ],
    "quest": "Q4_C06_S7",
    "quests": [
     "Q4_C06_S7"
    ]
   },
   "c06_mill_uncle": {
    "dialog": "D_C06_MILL_IDLE",
    "name": "碾米廠阿伯",
    "dialog_done": {
     "quest": "Q4_C06_M6",
     "dialog": "D_C06_MILL_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "not": {
        "quest": "Q4_C06_M1"
       }
      },
      "dialog": "D_C06_MILL_IDLE"
     },
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C06_M3"
        },
        {
         "not": {
          "quest": "Q4_C06_M6"
         }
        }
       ]
      },
      "dialog": "D_C06_MILL_IDLE_MID"
     },
     {
      "when": {
       "quest": "Q4_C06_M6"
      },
      "dialog": "D_C06_MILL_IDLE_END"
     }
    ],
    "quest": "Q4_C06_M3",
    "quests": [
     "Q4_C06_M3"
    ]
   },
   "c06_hakka_kid": {
    "dialog": "D_C06_FENG_IDLE",
    "name": "阿豐",
    "dialog_done": {
     "quest": "Q4_C06_M6",
     "dialog": "D_C06_FENG_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "any": [
        {
         "not": {
          "quest": "Q4_C06_M1"
         }
        },
        {
         "all": [
          {
           "quest": "Q4_C06_S4"
          },
          {
           "not": {
            "quest": "Q4_C06_M6"
           }
          }
         ]
        }
       ]
      },
      "dialog": "D_C06_FENG_IDLE"
     },
     {
      "when": {
       "quest": "Q4_C06_M6"
      },
      "dialog": "D_C06_FENG_IDLE_END"
     }
    ],
    "quest": "Q4_C06_S4",
    "quests": [
     "Q4_C06_S4"
    ]
   },
   "c06_bunun_bro": {
    "dialog": "D_C06_BUNUN_IDLE",
    "name": "布農族大哥",
    "dialog_done": {
     "quest": "Q4_C06_M6",
     "dialog": "D_C06_BUNUN_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "not": {
        "quest": "Q4_C06_M6"
       }
      },
      "dialog": "D_C06_BUNUN_IDLE"
     },
     {
      "when": {
       "quest": "Q4_C06_M6"
      },
      "dialog": "D_C06_BUNUN_IDLE_END"
     }
    ]
   },
   "c06_bunun_kid": {
    "dialog": "D_C06_BU_IDLE",
    "name": "阿布",
    "dialog_done": {
     "quest": "Q4_C06_M6",
     "dialog": "D_C06_BU_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "any": [
        {
         "not": {
          "quest": "Q4_C06_M1"
         }
        },
        {
         "all": [
          {
           "quest": "Q4_C06_S8"
          },
          {
           "not": {
            "quest": "Q4_C06_M6"
           }
          }
         ]
        }
       ]
      },
      "dialog": "D_C06_BU_IDLE"
     },
     {
      "when": {
       "quest": "Q4_C06_M6"
      },
      "dialog": "D_C06_BU_IDLE_END"
     }
    ],
    "quest": "Q4_C06_S8",
    "quests": [
     "Q4_C06_S8"
    ]
   }
  },
  "E03": {
   "c06_sxt_guide": {
    "dialog": "D_C06_WIT2",
    "name": "三仙台解說員",
    "dialog_done": {
     "quest": "Q4_C06_M6",
     "dialog": "D_C06_SXT_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "not": {
        "quest": "Q4_C06_M1"
       }
      },
      "dialog": "D_C06_SXT_IDLE"
     },
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C06_M1"
        },
        {
         "not": {
          "quest": "Q4_C06_M6"
         }
        }
       ]
      },
      "dialog": "D_C06_WIT2"
     },
     {
      "when": {
       "quest": "Q4_C06_M6"
      },
      "dialog": "D_C06_SXT_IDLE_END"
     }
    ]
   },
   "c06_fisher": {
    "dialog": "D_C06_FISHER_IDLE",
    "name": "漁夫阿伯",
    "dialog_done": {
     "quest": "Q4_C06_M6",
     "dialog": "D_C06_FISHER_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "all": [
        {
         "active": "Q4_C06_M6"
        },
        {
         "not": {
          "flag": "_dlg:D_C06_BOSS_ESCAPE"
         }
        }
       ]
      },
      "dialog": "D_C06_FISHER_M6WAIT"
     },
     {
      "when": {
       "any": [
        {
         "not": {
          "quest": "Q4_C06_M1"
         }
        },
        {
         "all": [
          {
           "quest": "Q4_C06_S6"
          },
          {
           "not": {
            "quest": "Q4_C06_M5"
           }
          }
         ]
        }
       ]
      },
      "dialog": "D_C06_FISHER_IDLE"
     },
     {
      "when": {
       "all": [
        {
         "active": "Q4_C06_S6"
        }
       ]
      },
      "dialog": "D_C06_S6_WAIT"
     },
     {
      "when": {
       "quest": "Q4_C06_M6"
      },
      "dialog": "D_C06_FISHER_IDLE_END"
     }
    ],
    "quest": "Q4_C06_M6",
    "quests": [
     "Q4_C06_M6",
     "Q4_C06_S6"
    ]
   },
   "c06_beach_kid": {
    "dialog": "D_C06_HAI_IDLE",
    "name": "小海",
    "dialog_done": {
     "quest": "Q4_C06_M6",
     "dialog": "D_C06_HAI_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "any": [
        {
         "not": {
          "quest": "Q4_C06_M1"
         }
        },
        {
         "all": [
          {
           "quest": "Q4_C06_S5"
          },
          {
           "not": {
            "quest": "Q4_C06_M6"
           }
          }
         ]
        }
       ]
      },
      "dialog": "D_C06_HAI_IDLE"
     },
     {
      "when": {
       "quest": "Q4_C06_M6"
      },
      "dialog": "D_C06_HAI_IDLE_END"
     }
    ],
    "quest": "Q4_C06_S5",
    "quests": [
     "Q4_C06_S5"
    ]
   },
   "c06_cave_staff": {
    "dialog": "D_C06_CAVE_IDLE",
    "name": "八仙洞解說員",
    "dialog_done": {
     "quest": "Q4_C06_M6",
     "dialog": "D_C06_CAVE_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "any": [
        {
         "active": "Q4_C06_M5"
        },
        {
         "all": [
          {
           "quest": "Q4_C06_M5"
          },
          {
           "not": {
            "quest": "Q4_C06_M6"
           }
          }
         ]
        }
       ]
      },
      "dialog": "D_C06_CAVE_IDLE"
     },
     {
      "when": {
       "quest": "Q4_C06_M6"
      },
      "dialog": "D_C06_CAVE_IDLE_END"
     }
    ],
    "quest": "Q4_C06_M5",
    "quests": [
     "Q4_C06_M5"
    ]
   },
   "c06_mob_hiker": {
    "dialog": "D_C06_MOB_HIKER",
    "name": "健行的叔叔",
    "dialog_done": {
     "quest": "Q4_C06_M6",
     "dialog": "D_C06_MOB_HIKER_END"
    },
    "dialog_rules": [
     {
      "when": {
       "not": {
        "quest": "Q4_C06_M6"
       }
      },
      "dialog": "D_C06_MOB_HIKER"
     },
     {
      "when": {
       "quest": "Q4_C06_M6"
      },
      "dialog": "D_C06_MOB_HIKER_END"
     }
    ]
   }
  },
  "E04": {
   "c06_night_patrol": {
    "dialog": "D_C06_PATROL_IDLE",
    "dialog_done": {
     "quest": "Q4_C06_M6",
     "dialog": "D_C06_E04_AFTER"
    },
    "dialog_rules": [
     {
      "when": {
       "not": {
        "flag": "_dlg:D_C06_BOSS_2_WIN"
       }
      },
      "dialog": "D_C06_PATROL_IDLE"
     },
     {
      "when": {
       "flag": "_dlg:D_C06_BOSS_2_WIN"
      },
      "dialog": "D_C06_E04_AFTER"
     }
    ]
   }
  },
  "E05": {
   "c06_tao_uncle": {
    "dialog": "D_C06_TAO_IDLE",
    "name": "達悟族阿伯",
    "dialog_done": {
     "quest": "Q4_C06_M6",
     "dialog": "D_C06_TAO_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "not": {
        "quest": "Q4_C06_M6"
       }
      },
      "dialog": "D_C06_TAO_IDLE"
     },
     {
      "when": {
       "quest": "Q4_C06_M6"
      },
      "dialog": "D_C06_TAO_IDLE_END"
     }
    ]
   },
   "c06_tao_kid": {
    "dialog": "D_C06_YU_IDLE",
    "name": "阿嶼",
    "dialog_done": {
     "quest": "Q4_C06_M6",
     "dialog": "D_C06_YU_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C06_S3"
        },
        {
         "not": {
          "quest": "Q4_C06_M6"
         }
        }
       ]
      },
      "dialog": "D_C06_YU_IDLE"
     },
     {
      "when": {
       "quest": "Q4_C06_M6"
      },
      "dialog": "D_C06_YU_IDLE_END"
     }
    ],
    "quest": "Q4_C06_S3",
    "quests": [
     "Q4_C06_S3"
    ]
   },
   "c06_lanyu_sis": {
    "dialog": "D_C06_LANYU_SIS_IDLE",
    "name": "民宿姊姊",
    "dialog_done": {
     "quest": "Q4_C06_M6",
     "dialog": "D_C06_LANYU_SIS_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "not": {
        "quest": "Q4_C06_M6"
       }
      },
      "dialog": "D_C06_LANYU_SIS_IDLE"
     },
     {
      "when": {
       "quest": "Q4_C06_M6"
      },
      "dialog": "D_C06_LANYU_SIS_IDLE_END"
     }
    ]
   },
   "c06_airport_ly": {
    "dialog": "D_C06_LYAIR_IDLE",
    "name": "蘭嶼機場櫃台阿姨",
    "dialog_done": {
     "quest": "Q4_C06_M6",
     "dialog": "D_C06_LYAIR_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "not": {
        "quest": "Q4_C06_M6"
       }
      },
      "dialog": "D_C06_LYAIR_IDLE"
     },
     {
      "when": {
       "quest": "Q4_C06_M6"
      },
      "dialog": "D_C06_LYAIR_IDLE_END"
     }
    ]
   }
  },
  "EI1": {
   "c06_inn": {
    "dialog": "D_C06_INN_IDLE",
    "name": "旅店姊姊",
    "dialog_done": {
     "quest": "Q4_C06_M6",
     "dialog": "D_C06_INN_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "not": {
        "quest": "Q4_C06_M6"
       }
      },
      "dialog": "D_C06_INN_IDLE"
     },
     {
      "when": {
       "quest": "Q4_C06_M6"
      },
      "dialog": "D_C06_INN_IDLE_END"
     }
    ]
   }
  },
  "EI2": {
   "c06_shop": {
    "dialog": "D_C06_SHOP_IDLE",
    "name": "道具店阿伯"
   },
   "c06_smith": {
    "dialog": "D_C06_SMITH_IDLE",
    "name": "武器防具店姊姊"
   }
  },
  "EI3": {
   "c06_farmer": {
    "dialog": "D_C06_FARMER_IDLE",
    "name": "黃阿公",
    "dialog_done": {
     "quest": "Q4_C06_M6",
     "dialog": "D_C06_FARMER_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C06_M1"
        },
        {
         "not": {
          "quest": "Q4_C06_M6"
         }
        }
       ]
      },
      "dialog": "D_C06_FARMER_IDLE"
     },
     {
      "when": {
       "quest": "Q4_C06_M6"
      },
      "dialog": "D_C06_FARMER_IDLE_END"
     }
    ],
    "quest": "Q4_C06_M1",
    "quests": [
     "Q4_C06_M1"
    ]
   }
  },
  "EI4": {
   "c06_museum_vol": {
    "dialog": "D_C06_MUSEUM_IDLE",
    "dialog_done": {
     "quest": "Q4_C06_M6",
     "dialog": "D_C06_MUSEUM_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "not": {
        "quest": "Q4_C06_M6"
       }
      },
      "dialog": "D_C06_MUSEUM_IDLE"
     },
     {
      "when": {
       "quest": "Q4_C06_M6"
      },
      "dialog": "D_C06_MUSEUM_IDLE_END"
     }
    ]
   }
  }
 },
 "notes": {
  "E03": {
   "47,24": {
    "dialog": "D_C06_WOOD_1",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C06_M2"
        }
       },
       {
        "flag": "_dlg:D_C06_WOOD_1"
       }
      ]
     },
     "dialog": "D_C06_DRAFT_NOTE_E03_47_24"
    }
   },
   "54,20": {
    "dialog": "D_C06_WOOD_2",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C06_M2"
        }
       },
       {
        "flag": "_dlg:D_C06_WOOD_2"
       }
      ]
     },
     "dialog": "D_C06_DRAFT_NOTE_E03_54_20"
    }
   },
   "51,27": {
    "dialog": "D_C06_WOOD_3",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C06_M2"
        }
       },
       {
        "flag": "_dlg:D_C06_WOOD_3"
       }
      ]
     },
     "dialog": "D_C06_DRAFT_NOTE_E03_51_27"
    }
   },
   "56,27": {
    "dialog": "D_C06_WOOD_4",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C06_M2"
        }
       },
       {
        "flag": "_dlg:D_C06_WOOD_4"
       }
      ]
     },
     "dialog": "D_C06_DRAFT_NOTE_E03_56_27"
    }
   },
   "50,31": {
    "dialog": "D_C06_WOOD_5",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C06_M2"
        }
       },
       {
        "flag": "_dlg:D_C06_WOOD_5"
       }
      ]
     },
     "dialog": "D_C06_DRAFT_NOTE_E03_50_31"
    }
   }
  },
  "ED1": {
   "26,24": {
    "dialog": "D_C06_KD_STEP"
   },
   "1,26": {
    "dialog": "D_C06_KD_CARVE_1"
   },
   "53,27": {
    "dialog": "D_C06_KD_CARVE_2"
   },
   "13,9": {
    "dialog": "D_C06_KD_CARVE_3"
   },
   "55,3": {
    "dialog": "D_C06_KD_CARVE_4"
   }
  },
  "ED2": {
   "29,27": {
    "dialog": "D_C06_KD_LAMP_Y"
   },
   "16,16": {
    "dialog": "D_C06_KD_MURAL"
   },
   "6,5": {
    "dialog": "D_C06_KD_LAMP_B_DARK"
   },
   "46,7": {
    "dialog": "D_C06_KD_LAMP_W"
   },
   "2,18": {
    "dialog": "D_C06_KD_MIRROR"
   }
  }
 },
 "chests": {
  "E01": {
   "C_E01_P": {
    "joke": "JOKE_C06_3"
   }
  },
  "E03": {
   "C_E03_P": {
    "joke": "JOKE_C06_1"
   }
  },
  "ED1": {
   "C_ED1_P": {
    "joke": "JOKE_C06_2"
   }
  }
 },
 "pushPuzzles": {},
 "triggers": {
  "ED2": [
   {
    "id": "TR_C06_CAVE_END",
    "area": [
     23,
     1,
     2,
     1
    ],
    "dialog": "D_C06_CAVE_END",
    "requires": {
     "all": [
      {
       "flag": "PZ_C06_MOON"
      },
      {
       "not": {
        "flag": "_dlg:D_C06_CAVE_END"
       }
      }
     ]
    }
   },
   {
    "id": "TR_C06_BARS",
    "area": [
     18,
     13,
     12,
     1
    ],
    "dialog": "D_C06_LOCK_ED2_BARS",
    "requires": {
     "all": [
      {
       "not": {
        "boss": "c06_m_moonclock"
       }
      },
      {
       "not": {
        "flag": "_dlg:D_C06_LOCK_ED2_BARS"
       }
      }
     ]
    }
   }
  ],
  "ED1": [
   {
    "id": "TR_C06_ARRIVE",
    "area": [
     22,
     37,
     12,
     1
    ],
    "dialog": "D_C06_ED1_ARRIVE",
    "requires": {
     "all": [
      {
       "not": {
        "flag": "PZ_C06_STEP"
       }
      },
      {
       "not": {
        "flag": "_dlg:D_C06_ED1_ARRIVE"
       }
      }
     ]
    }
   }
  ],
  "E04": [
   {
    "id": "TR_C06_BOSS_ESCAPE",
    "area": [
     23,
     15,
     3,
     3
    ],
    "dialog": "D_C06_BOSS_ESCAPE",
    "requires": {
     "all": [
      {
       "boss": "b06_cici"
      },
      {
       "not": {
        "flag": "_dlg:D_C06_BOSS_ESCAPE"
       }
      }
     ]
    },
    "to": "EI3",
    "tx": 11,
    "ty": 6
   },
   {
    "id": "TR_C06_ARRIVE",
    "area": [
     9,
     32,
     2,
     4
    ],
    "dialog": "D_C06_E04_ARRIVE",
    "requires": {
     "all": [
      {
       "all": [
        {
         "active": "Q4_C06_M6"
        },
        {
         "not": {
          "boss": "b06_cici"
         }
        }
       ]
      },
      {
       "not": {
        "flag": "_dlg:D_C06_E04_ARRIVE"
       }
      }
     ]
    }
   }
  ],
  "E01": [
   {
    "id": "TR_C06_PUYUMA_ASK",
    "area": [
     25,
     42,
     3,
     1
    ],
    "dialog": "D_C06_PUYUMA_IDLE",
    "requires": {
     "not": {
      "flag": "_dlg:D_C06_PUYUMA_IDLE"
     }
    }
   },
   {
    "id": "TR_C06_M4_CALL",
    "area": [
     0,
     0,
     72,
     48
    ],
    "dialog": "D_C06_M4_CALL",
    "requires": {
     "all": [
      {
       "all": [
        {
         "quest": "Q4_C06_M2"
        },
        {
         "quest": "Q4_C06_M3"
        },
        {
         "not": {
          "quest": "Q4_C06_M4"
         }
        },
        {
         "not": {
          "active": "Q4_C06_M4"
         }
        }
       ]
      },
      {
       "not": {
        "flag": "_dlg:D_C06_M4_CALL"
       }
      }
     ]
    }
   }
  ],
  "E02": [
   {
    "id": "TR_C06_ARRIVE",
    "area": [
     59,
     8,
     3,
     3
    ],
    "dialog": "D_C06_ARRIVE",
    "requires": {
     "not": {
      "flag": "_dlg:D_C06_ARRIVE"
     }
    }
   },
   {
    "id": "TR_C06_BUNUN_ASK",
    "area": [
     7,
     31,
     3,
     1
    ],
    "dialog": "D_C06_BUNUN_IDLE",
    "requires": {
     "not": {
      "flag": "_dlg:D_C06_BUNUN_IDLE"
     }
    }
   },
   {
    "id": "TR_C06_M4_CALL",
    "area": [
     0,
     0,
     72,
     48
    ],
    "dialog": "D_C06_M4_CALL",
    "requires": {
     "all": [
      {
       "all": [
        {
         "quest": "Q4_C06_M2"
        },
        {
         "quest": "Q4_C06_M3"
        },
        {
         "not": {
          "quest": "Q4_C06_M4"
         }
        },
        {
         "not": {
          "active": "Q4_C06_M4"
         }
        }
       ]
      },
      {
       "not": {
        "flag": "_dlg:D_C06_M4_CALL"
       }
      }
     ]
    }
   }
  ],
  "EI4": [
   {
    "id": "TR_C06_EI4_HALL",
    "area": [
     11,
     13,
     4,
     1
    ],
    "dialog": "D_C06_CARD_EI4_HALL",
    "requires": {
     "not": {
      "flag": "_dlg:D_C06_CARD_EI4_HALL"
     }
    }
   }
  ]
 }
};
window.DIALOGS_PLACEHOLDER_CH06 = [];
