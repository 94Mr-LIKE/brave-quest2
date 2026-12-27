/*
 * 勇者大冒險II — 第 8 章內容草稿：劇本對話 344 段、說話者、委託 16 個、對話旗標，以及疊在白模地圖上的 NPC／寶箱設定與觸發區
 * 由工具產生（python tools/build_chapter_maps.py --ch 8 第二遍，讀 content/ch08/*.json；那些檔由 node tools/build_chapter_content.js --ch 8 從細規格匯入），請勿手動修改
 * 除錯專用：不在 index.html 裡。
 */
window.DIALOGS_C08_CONTENT = {
 "D_C08_ARRIVE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "火車過了一條好寬的大河，往北開。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "換上捷運，一出站就聞到海的味道。"
  },
  {
   "who": "classmate",
   "emotion": "擔心",
   "text": "大港口、以前叫打狗……狗狗還好嗎？"
  },
  {
   "who": "c08_station_staff",
   "emotion": "開心",
   "text": "歡迎來高雄！打狗是高雄以前的名字啦。"
  },
  {
   "who": "c08_station_staff",
   "emotion": "開心",
   "text": "狗狗都很好，沒有人打牠們。"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "請問，最近有沒有奇怪的事？"
  },
  {
   "who": "c08_station_staff",
   "emotion": "擔心",
   "text": "科工館的吳姊姊，一早就在找人，"
  },
  {
   "who": "c08_station_staff",
   "emotion": "擔心",
   "text": "說要找博物館來的小偵探。"
  },
  {
   "who": "agu",
   "emotion": "驚訝",
   "text": "咕！一定是怪盜！去科工館！"
  }
 ],
 "D_C08_STATION_IDLE": [
  {
   "who": "c08_station_staff",
   "emotion": "平靜",
   "text": "要去科工館，可以坐車，也可以走路。"
  }
 ],
 "D_C08_STATION_IDLE_END": [
  {
   "who": "c08_station_staff",
   "emotion": "開心",
   "text": "聽說大機器回家了？小偵探好厲害！"
  },
  {
   "who": "c08_station_staff",
   "emotion": "平靜",
   "text": "要坐火車去下一站，也是在這裡喔。"
  }
 ],
 "D_C08_M1A": [
  {
   "who": "c08_hall_staff",
   "emotion": "擔心",
   "text": "你們就是小偵探？快來看這個！"
  },
  {
   "who": "c08_hall_staff",
   "emotion": "擔心",
   "text": "這裡本來放著「交叉分子束儀器」。"
  },
  {
   "who": "c08_hall_staff",
   "emotion": "平靜",
   "text": "它比一輛車還重，像一座金屬小房間。"
  },
  {
   "who": "hero",
   "emotion": "驚訝",
   "text": "可是……展台上明明還有一台啊？"
  },
  {
   "who": "c08_hall_staff",
   "emotion": "擔心",
   "text": "你走近一點看，那是一張照片立牌！"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "哇，好薄！跟真的一樣大！"
  },
  {
   "who": "c08_hall_staff",
   "emotion": "擔心",
   "text": "早上我擦展台，一碰它就晃，才發現。"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "立牌後面，貼著一張發藍光的卡片。"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「儀器我借走了，一定會還。」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「——怪盜夜光鷗」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「附註：用搬搬號搬的，一公斤轉一圈。」"
  },
  {
   "who": "agu",
   "emotion": "神祕",
   "text": "咕，地上有一排小輪子的痕跡。"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "一公斤一圈？那要轉好幾千圈耶！"
  },
  {
   "who": "c08_hall_staff",
   "emotion": "平靜",
   "text": "先幫我做實驗桌上的小實驗，好嗎？"
  },
  {
   "who": "c08_hall_staff",
   "emotion": "平靜",
   "text": "科學家都是一步一步試，才找到答案。"
  }
 ],
 "D_C08_M1B": [
  {
   "who": "c08_hall_staff",
   "emotion": "開心",
   "text": "答對了！顏色一變，就知道酸還是鹼。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，看變化、找原因，就是做實驗。"
  },
  {
   "who": "c08_hall_staff",
   "emotion": "擔心",
   "text": "聽說達卡努瓦的小樹，卡片被吹走了。"
  },
  {
   "who": "c08_hall_staff",
   "emotion": "擔心",
   "text": "駁二的街頭藝人阿凱，也看過怪人。"
  }
 ],
 "D_C08_HALL_IDLE": [
  {
   "who": "c08_hall_staff",
   "emotion": "擔心",
   "text": "照片立牌再像，也不是真的機器……"
  },
  {
   "who": "c08_hall_staff",
   "emotion": "平靜",
   "text": "達卡努瓦的小樹、駁二的阿凱，去問問看。"
  }
 ],
 "D_C08_HALL_IDLE_END": [
  {
   "who": "c08_hall_staff",
   "emotion": "開心",
   "text": "真的機器回來了！歡迎常來看它。"
  }
 ],
 "D_C08_M2A": [
  {
   "who": "c08_kana_kid",
   "emotion": "擔心",
   "text": "怎麼辦……明天就要上台了……"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "你好，發生什麼事了？"
  },
  {
   "who": "c08_kana_kid",
   "emotion": "平靜",
   "text": "我叫小樹，是卡那卡那富族。"
  },
  {
   "who": "c08_kana_kid",
   "emotion": "平靜",
   "text": "學校有族語活動，我要上台問候大家。"
  },
  {
   "who": "c08_kana_kid",
   "emotion": "擔心",
   "text": "可是一陣喀啦喀啦的怪風吹過來，"
  },
  {
   "who": "c08_kana_kid",
   "emotion": "擔心",
   "text": "我練習用的 3 張卡片，飛到河邊了！"
  },
  {
   "who": "agu",
   "emotion": "神祕",
   "text": "咕，喀啦喀啦的風……又是機關？"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "我們幫你找！卡片會發亮嗎？"
  },
  {
   "who": "c08_kana_kid",
   "emotion": "開心",
   "text": "上面有我畫的太陽，很好認！"
  },
  {
   "who": "c08_kana_kid",
   "emotion": "平靜",
   "text": "河邊有亮亮的地方，就是我的卡片。"
  }
 ],
 "D_C08_CARD_1": [
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "找到一張！上面畫著早上的太陽。"
  }
 ],
 "D_C08_CARD_2": [
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "第二張，卡在河邊的石頭縫裡。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，河邊滑，慢慢走。"
  }
 ],
 "D_C08_CARD_3": [
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "最後一張！咦，背面卡著一個齒輪。"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "齒輪上刻著海鷗！又是他！"
  }
 ],
 "D_C08_M2_STAGE": [
  {
   "who": "c08_kana_kid",
   "emotion": "開心",
   "text": "全部找回來了！謝謝你們！"
  },
  {
   "who": "c08_teacher",
   "emotion": "平靜",
   "text": "小樹，換你上台囉。慢慢說就好。"
  },
  {
   "who": "c08_kana_kid",
   "emotion": "擔心",
   "text": "大家都在看……我的腳在抖……"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "卡片在你手上，我們在下面陪你。"
  },
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "小樹深吸一口氣，用族語大聲說了早安！"
  },
  {
   "who": "c08_kana_elder",
   "emotion": "開心",
   "text": "說得好！阿公聽得好清楚！"
  },
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "台下的爺爺奶奶，都笑著拍手。"
  },
  {
   "who": "c08_teacher",
   "emotion": "開心",
   "text": "這就是卡那卡那富族語的早安喔。"
  }
 ],
 "D_C08_M2B": [
  {
   "who": "c08_kana_kid",
   "emotion": "開心",
   "text": "我做到了！下次我要學更多句！"
  },
  {
   "who": "c08_kana_kid",
   "emotion": "平靜",
   "text": "對了，吹走卡片的那陣風裡，"
  },
  {
   "who": "c08_kana_kid",
   "emotion": "平靜",
   "text": "我看到一件白白的衣服飄過去。"
  },
  {
   "who": "agu",
   "emotion": "神祕",
   "text": "咕，白衣服……記下來。"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "科工館前的志工伯伯，也許看過！"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，站牌的車也開了，去別的地方更快。"
  }
 ],
 "D_C08_KANA_IDLE": [
  {
   "who": "c08_kana_kid",
   "emotion": "擔心",
   "text": "沒有卡片，我怕上台會忘記……"
  }
 ],
 "D_C08_KANA_IDLE_END": [
  {
   "who": "c08_kana_kid",
   "emotion": "開心",
   "text": "族語的早安，我每天都練習！"
  }
 ],
 "D_C08_ELDER_IDLE": [
  {
   "who": "c08_kana_elder",
   "emotion": "平靜",
   "text": "我們卡那卡那富族，住在這條溪邊。"
  },
  {
   "who": "c08_kana_elder",
   "emotion": "平靜",
   "text": "小孫子要上台，我比他還緊張呢。"
  }
 ],
 "D_C08_ELDER_IDLE_END": [
  {
   "who": "c08_kana_elder",
   "emotion": "平靜",
   "text": "我們有米貢祭，是和小米有關的祭典。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "遠遠的集會所外面，大家安靜地等候。"
  },
  {
   "who": "c08_kana_elder",
   "emotion": "平靜",
   "text": "祭典那幾天，集會所外面好多人。"
  },
  {
   "who": "c08_kana_elder",
   "emotion": "平靜",
   "text": "裡面的事是族人的，大家在外面等。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，我們在外面看，就是尊重。"
  }
 ],
 "D_C08_TEACHER_IDLE": [
  {
   "who": "c08_teacher",
   "emotion": "平靜",
   "text": "族語活動要開始了，小樹去哪了？"
  }
 ],
 "D_C08_TEACHER_IDLE_END": [
  {
   "who": "c08_teacher",
   "emotion": "開心",
   "text": "會說一句問候，就是很好的開始。"
  }
 ],
 "D_C08_M3A": [
  {
   "who": "c08_busker",
   "emotion": "開心",
   "text": "嘿！要不要看我表演拋球？"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "請問，你有看到奇怪的人嗎？"
  },
  {
   "who": "c08_busker",
   "emotion": "驚訝",
   "text": "有！昨天來了一個好特別的觀眾。"
  },
  {
   "who": "c08_busker",
   "emotion": "平靜",
   "text": "他口袋插了好多支筆，"
  },
  {
   "who": "c08_busker",
   "emotion": "平靜",
   "text": "嘴裡一直念「實驗、實驗」。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "線索！我寫進偵探筆記！"
  },
  {
   "who": "c08_busker",
   "emotion": "擔心",
   "text": "他走過去，我的舞台架就歪了。"
  },
  {
   "who": "c08_busker",
   "emotion": "平靜",
   "text": "我想用三角形重新搭，比較穩。"
  },
  {
   "who": "c08_busker",
   "emotion": "平靜",
   "text": "可以幫我算一算嗎？"
  }
 ],
 "D_C08_M3B": [
  {
   "who": "c08_busker",
   "emotion": "開心",
   "text": "穩了！三角形的架子推都推不歪！"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，三條邊固定，形狀就不會變。"
  },
  {
   "who": "c08_busker",
   "emotion": "平靜",
   "text": "科工館前有位志工伯伯也看過他，"
  },
  {
   "who": "c08_busker",
   "emotion": "平靜",
   "text": "鳳儀書院的導覽員姊姊也說過。"
  }
 ],
 "D_C08_BUSKER_IDLE": [
  {
   "who": "c08_busker",
   "emotion": "擔心",
   "text": "架子歪歪的，今天不敢表演……"
  }
 ],
 "D_C08_BUSKER_IDLE_END": [
  {
   "who": "c08_busker",
   "emotion": "開心",
   "text": "新節目叫「三角形不倒架」！來看喔！"
  }
 ],
 "D_C08_WIT1": [
  {
   "who": "c08_museum_volunteer",
   "emotion": "平靜",
   "text": "小朋友，來科工館玩嗎？"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "伯伯，你有看到奇怪的人嗎？"
  },
  {
   "who": "c08_museum_volunteer",
   "emotion": "驚訝",
   "text": "有喔！前天快閉館的時候。"
  },
  {
   "who": "c08_museum_volunteer",
   "emotion": "平靜",
   "text": "他穿白色長袍，戴著大大的護目鏡。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "線索！寫進偵探筆記！"
  },
  {
   "who": "c08_museum_volunteer",
   "emotion": "平靜",
   "text": "他說自己是科學家，我就問他，"
  },
  {
   "who": "c08_museum_volunteer",
   "emotion": "平靜",
   "text": "做實驗有沒有寫紀錄、簽名字？"
  },
  {
   "who": "c08_museum_volunteer",
   "emotion": "平靜",
   "text": "真正的科學家，每次都會寫。"
  },
  {
   "who": "c08_museum_volunteer",
   "emotion": "平靜",
   "text": "寫下來，別人才能照著再試一次。"
  },
  {
   "who": "agu",
   "emotion": "神祕",
   "text": "咕，寫紀錄、簽名……記下來！"
  }
 ],
 "D_C08_VOLUNTEER_IDLE_END": [
  {
   "who": "c08_museum_volunteer",
   "emotion": "開心",
   "text": "他簽錯名字了？寫紀錄果然重要。"
  }
 ],
 "D_C08_WIT3": [
  {
   "who": "c08_academy_guide",
   "emotion": "平靜",
   "text": "歡迎來鳳儀書院，以前的人在這裡讀書。"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "姊姊，你有看到奇怪的人嗎？"
  },
  {
   "who": "c08_academy_guide",
   "emotion": "驚訝",
   "text": "有！一個穿白袍的人跑進來，"
  },
  {
   "who": "c08_academy_guide",
   "emotion": "平靜",
   "text": "他拿著試管，說要測量書院的空氣。"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "空氣也可以測量喔？"
  },
  {
   "who": "c08_academy_guide",
   "emotion": "平靜",
   "text": "他說「有讀書的味道」，就跑走了。"
  },
  {
   "who": "agu",
   "emotion": "神祕",
   "text": "咕，試管……記下來！"
  }
 ],
 "D_C08_AGUIDE_IDLE_END": [
  {
   "who": "c08_academy_guide",
   "emotion": "開心",
   "text": "書院以前培養讀書人，今天來了小偵探。"
  }
 ],
 "D_C08_M4A": [
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "線索都在偵探筆記裡，來推理吧！"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "白色長袍、大大的護目鏡……"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "口袋插很多筆、一直念實驗，"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "還拿試管測量空氣。他是誰？"
  }
 ],
 "D_C08_M4_WRONG": [
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "嗯……這個身分，有一條對不上耶。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，三條線索，一條一條對對看。"
  }
 ],
 "D_C08_M4B": [
  {
   "who": "hero",
   "emotion": "開心",
   "text": "白袍、護目鏡、試管、實驗——科學家！"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "白袍科學家！怪盜這次變成科學家！"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，還記得志工伯伯說的話嗎？"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "真正的科學家，會寫紀錄、簽名。"
  },
  {
   "who": "agu",
   "emotion": "開心",
   "text": "咕咕！這句話一定用得上。"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "西子灣的隧道巡查員好像在找人。"
  }
 ],
 "D_C08_M5L": [
  {
   "who": "c08_tunnel_staff",
   "emotion": "平靜",
   "text": "隧道旁邊的小門，平常是關著的喔。"
  }
 ],
 "D_C08_M5A": [
  {
   "who": "c08_tunnel_staff",
   "emotion": "擔心",
   "text": "你們是小偵探？我正需要幫手。"
  },
  {
   "who": "c08_tunnel_staff",
   "emotion": "擔心",
   "text": "隧道旁的小門裡，一直有喀噠聲。"
  },
  {
   "who": "c08_tunnel_staff",
   "emotion": "平靜",
   "text": "這裡以前是大家躲空襲的地方。"
  },
  {
   "who": "c08_tunnel_staff",
   "emotion": "擔心",
   "text": "可是最近，裡面變得好大、好奇怪。"
  },
  {
   "who": "agu",
   "emotion": "神祕",
   "text": "咕，一定是怪盜的機關改造的。"
  },
  {
   "who": "c08_tunnel_staff",
   "emotion": "平靜",
   "text": "門口的說明牌先看清楚再進去。"
  }
 ],
 "D_C08_TSTAFF_IDLE": [
  {
   "who": "c08_tunnel_staff",
   "emotion": "平靜",
   "text": "隧道口在整修，要去海邊，"
  },
  {
   "who": "c08_tunnel_staff",
   "emotion": "平靜",
   "text": "問問海邊巡守員吧。"
  }
 ],
 "D_C08_TSTAFF_IDLE_END": [
  {
   "who": "c08_tunnel_staff",
   "emotion": "開心",
   "text": "喀噠聲不見了，裡面又恢復原樣了。"
  }
 ],
 "D_C08_AGU_GD": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，以前大家在這裡躲空襲，腳步輕一點。"
  }
 ],
 "D_C08_GD_SIGN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "說明牌：這是依真實地點放大的迷宮。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "真實的防空隧道平常不開放，也沒這麼大。"
  }
 ],
 "D_C08_GD_TRAY_OPEN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "照牆上的順序，選出一種排法。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "選對了，門就會打開。"
  }
 ],
 "D_C08_GD_PART_OK": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "叮！變綠的格子鎖住了，不用再動。"
  }
 ],
 "D_C08_GD_WRONG": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "這種排法不對。再去看看牆吧。"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "我們回去再看一次牆吧！牆不會跑掉。"
  }
 ],
 "D_C08_GD_LEAVE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "放好的牌會留在台上，可以放心去看牆。"
  }
 ],
 "D_C08_PH_DOOR": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "門上有兩個玻璃槽，裡面是紫色的汁。"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「左槽變綠、右槽變紅，門就會打開。」"
  }
 ],
 "D_C08_PH_TABLE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "牆上顏色表：紫色高麗菜汁遇到——"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "酸性變紅色，中性還是紫色，鹼性變綠色。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "做實驗要請大人陪：不嘗、不摸、不聞。"
  }
 ],
 "D_C08_PH_BOTTLES": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "架上三瓶水：檸檬汁（酸性）、"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "白開水（中性）、小蘇打水（鹼性）。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，只用眼睛看顏色，不可以喝喔。"
  }
 ],
 "D_C08_PH_POUR": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "倒進去了。槽裡的顏色慢慢變了。"
  }
 ],
 "D_C08_PH_RESET": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "按一下水龍頭，槽又變回紫色了。"
  }
 ],
 "D_C08_PH_OK": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "一綠一紅！喀啦，門打開了。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "顏色會說話耶，跟吳姊姊的實驗一樣！"
  }
 ],
 "D_C08_GD_RULE_A": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "說明板：牆上貼著 3 張三角形。"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "照順序，選出形狀、大小都對的排法。"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "牌和牆上的圖，方向都一樣。"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "牆上的圖一直亮著，記不住就回去看。"
  }
 ],
 "D_C08_GD_WALL_A": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "白牆上，3 張三角形排成一排。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，有的尖、有的扁，看仔細喔。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "第 1 張又高又尖，第 2 張又扁又寬，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "第 3 張小小的，三條邊一樣長。"
  }
 ],
 "D_C08_GD_A_OK": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "排對了！北邊的鐵門打開了。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "一張一張比，真的比得出來！"
  }
 ],
 "D_C08_GD_CRANE": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "黃色的吊車把小貨櫃一個一個疊高！"
  },
  {
   "who": "agu",
   "emotion": "驚訝",
   "text": "咕！是發條吊車吊吊號，路被擋住了！"
  }
 ],
 "D_C08_GD_CRANE_BLOCK": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "彩色貨櫃疊得好高，推不動。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，是吊車把它們疊起來的。"
  }
 ],
 "D_C08_GD_CRANE_WIN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "吊吊號停下來了，吊臂慢慢放下來。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "擋路的貨櫃被移開，後面是倉庫。"
  }
 ],
 "D_C08_GD_RULE_B": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "說明板：形狀、大小都一樣，才算一樣。"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "牌轉個方向、翻面，也算一樣。"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "照牆上的順序，選出對的排法。"
  }
 ],
 "D_C08_GD_WALL_B": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "長廳的牆上，4 張點點紙畫的三角形。"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "這些三角形，有的轉了方向耶！"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，方向不同，形狀大小還是可以一樣。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "第 1 張有直角，第 2 張又高又尖，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "第 3 張又扁又寬，第 4 張最小。"
  }
 ],
 "D_C08_GD_B_OK": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "排對了！西廳的鐵門打開了。"
  },
  {
   "who": "hero",
   "emotion": "開心",
   "text": "轉個方向、翻個面，還是同一個形狀。"
  }
 ],
 "D_C08_GD_FLIP": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "一面大翻牌板喀噠喀噠翻個不停！"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "原來喀噠聲是它發出來的！"
  }
 ],
 "D_C08_GD_FLIP_WIN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "翻牌機停下來了，最後停在四組字。"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「一樣長」「直角」「兩邊一樣＋銳角」「鈍角」"
  },
  {
   "who": "agu",
   "emotion": "神祕",
   "text": "咕，這四組字，和西廳的文字牌對得起來。"
  }
 ],
 "D_C08_GD_RULE_C": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "說明板：牆上有 4 塊文字牌。"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "牌上寫著三條邊的長度，有小方角的是直角。"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "照文字牌的順序，選出對的排法。"
  }
 ],
 "D_C08_GD_WALL_C": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "第 1 塊：三條邊一樣長。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "第 2 塊：有一個直角。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "第 3 塊：只有兩條邊一樣長，三個角都是銳角。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "第 4 塊：有一個鈍角。"
  }
 ],
 "D_C08_GD_C_OK": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "排對了！門上的三角形燈全亮。"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "大鐵門後，是一張堆滿齒輪的工作檯。"
  }
 ],
 "D_C08_GD_END": [
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "這是……兩顆球的機關圖。"
  },
  {
   "who": "agu",
   "emotion": "神祕",
   "text": "咕，兩顆球從兩邊衝過來相撞。"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "旁邊有紙條！我念喔。"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「傍晚，西子灣的海邊見。」"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "這扇小鐵門，從裡面拉得開。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，打開它，以後進出就方便了。"
  }
 ],
 "D_C08_M6A": [
  {
   "who": "c08_lifeguard",
   "emotion": "擔心",
   "text": "小偵探，你們來得正好。"
  },
  {
   "who": "c08_lifeguard",
   "emotion": "擔心",
   "text": "隧道另一頭的海邊，有個穿白袍的人，"
  },
  {
   "who": "c08_lifeguard",
   "emotion": "平靜",
   "text": "說要「測量夕陽」，一直不肯走。"
  },
  {
   "who": "c08_lifeguard",
   "emotion": "平靜",
   "text": "我陪你們到入口，海邊要注意安全。"
  },
  {
   "who": "agu",
   "emotion": "生氣",
   "text": "咕！一定是他！走吧！"
  }
 ],
 "D_C08_GUARD_IDLE": [
  {
   "who": "c08_lifeguard",
   "emotion": "平靜",
   "text": "海浪大的時候，不要靠近消波塊喔。"
  }
 ],
 "D_C08_GUARD_IDLE_END": [
  {
   "who": "c08_lifeguard",
   "emotion": "開心",
   "text": "今天的夕陽好漂亮，海也很平靜。"
  }
 ],
 "D_C08_M6B": [
  {
   "who": "c08_hall_staff",
   "emotion": "驚訝",
   "text": "真的機器！它回來了！"
  },
  {
   "who": "c08_conservator",
   "emotion": "平靜",
   "text": "我來檢查……每個零件都好好的。"
  },
  {
   "who": "c08_conservator",
   "emotion": "平靜",
   "text": "接下來交給我們，慢慢推回展台。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "搬搬號喀啦喀啦，一點一點往前走。"
  },
  {
   "who": "c08_hall_staff",
   "emotion": "開心",
   "text": "謝謝你們，大家又能來看它了。"
  },
  {
   "who": "director",
   "emotion": "開心",
   "text": "{name}，文物守護章第 8 枚送給你。"
  },
  {
   "who": "director",
   "emotion": "擔心",
   "text": "聽說你們看到怪盜的臉了？"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "嗯……他跟我們差不多大。"
  },
  {
   "who": "director",
   "emotion": "平靜",
   "text": "不管是誰，文物都要回到原處。"
  },
  {
   "who": "director",
   "emotion": "平靜",
   "text": "也要照顧好自己，好嗎？"
  }
 ],
 "D_C08_S1A": [
  {
   "who": "c08_tobacco_grandma",
   "emotion": "開心",
   "text": "恁早！來美濃玩喔？"
  },
  {
   "who": "c08_tobacco_grandma",
   "emotion": "平靜",
   "text": "「恁早」是客家話的早安喔。"
  },
  {
   "who": "c08_tobacco_grandma",
   "emotion": "平靜",
   "text": "阿婆在擦老菸樓旁的窗戶。"
  },
  {
   "who": "c08_tobacco_grandma",
   "emotion": "平靜",
   "text": "擦玻璃用醋，洗鍋子用小蘇打。"
  },
  {
   "who": "c08_tobacco_grandma",
   "emotion": "平靜",
   "text": "哪個是酸的、哪個是鹼的？你知道嗎？"
  }
 ],
 "D_C08_S1B": [
  {
   "who": "c08_tobacco_grandma",
   "emotion": "開心",
   "text": "對囉！家裡就有很多小實驗。"
  },
  {
   "who": "c08_tobacco_grandma",
   "emotion": "開心",
   "text": "承蒙你！就是客家話的「謝謝你」。"
  }
 ],
 "D_C08_TOBACCO_IDLE": [
  {
   "who": "c08_tobacco_grandma",
   "emotion": "平靜",
   "text": "以前菸樓是用來烘烤菸葉的。"
  }
 ],
 "D_C08_TOBACCO_IDLE_END": [
  {
   "who": "c08_tobacco_grandma",
   "emotion": "開心",
   "text": "下次來，阿婆用醋拌小黃瓜給你吃。"
  }
 ],
 "D_C08_S2A": [
  {
   "who": "c08_reading_kid",
   "emotion": "平靜",
   "text": "我叫小書，在書院裡讀課文。"
  },
  {
   "who": "c08_reading_kid",
   "emotion": "平靜",
   "text": "今天讀〈王子折箭〉，有幾題不會。"
  },
  {
   "who": "c08_reading_kid",
   "emotion": "平靜",
   "text": "可以陪我一起想嗎？"
  }
 ],
 "D_C08_S2B": [
  {
   "who": "c08_reading_kid",
   "emotion": "開心",
   "text": "原來是這樣！一起想就想通了！"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，讀完一課，想想它要告訴我們什麼。"
  }
 ],
 "D_C08_READ_IDLE": [
  {
   "who": "c08_reading_kid",
   "emotion": "擔心",
   "text": "這一段，我讀了三次還是不懂……"
  }
 ],
 "D_C08_READ_IDLE_END": [
  {
   "who": "c08_reading_kid",
   "emotion": "開心",
   "text": "我把課文念給阿嬤聽，她說很好聽！"
  }
 ],
 "D_C08_S3A": [
  {
   "who": "c08_kite_uncle",
   "emotion": "開心",
   "text": "旗津海邊的風最適合放風箏！"
  },
  {
   "who": "c08_kite_uncle",
   "emotion": "平靜",
   "text": "我要做兩只一模一樣的三角形風箏。"
  },
  {
   "who": "c08_kite_uncle",
   "emotion": "平靜",
   "text": "怎麼知道兩片能完全疊在一起？"
  }
 ],
 "D_C08_S3B": [
  {
   "who": "c08_kite_uncle",
   "emotion": "開心",
   "text": "邊一樣長、角一樣大，就疊得剛剛好！"
  },
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "兩只風箏一起飛上天，像雙胞胎。"
  }
 ],
 "D_C08_KITE_IDLE": [
  {
   "who": "c08_kite_uncle",
   "emotion": "擔心",
   "text": "兩片布剪得不一樣，飛起來會歪……"
  }
 ],
 "D_C08_KITE_IDLE_END": [
  {
   "who": "c08_kite_uncle",
   "emotion": "開心",
   "text": "雙胞胎風箏今天也飛得很高！"
  }
 ],
 "D_C08_S4A": [
  {
   "who": "c08_artist",
   "emotion": "開心",
   "text": "Hi! 我是來駁二做作品的藝術家。"
  },
  {
   "who": "c08_artist",
   "emotion": "平靜",
   "text": "What are these? 猜猜我的作品！"
  }
 ],
 "D_C08_S4B": [
  {
   "who": "c08_artist",
   "emotion": "開心",
   "text": "Thank you! 你們看得好仔細！"
  }
 ],
 "D_C08_ARTIST_IDLE": [
  {
   "who": "c08_artist",
   "emotion": "平靜",
   "text": "這些舊倉庫，好適合放作品。"
  }
 ],
 "D_C08_ARTIST_IDLE_END": [
  {
   "who": "c08_artist",
   "emotion": "開心",
   "text": "See you! 下次我的作品會更大！"
  }
 ],
 "D_C08_S5A": [
  {
   "who": "c08_rukai_bro",
   "emotion": "平靜",
   "text": "你們好，我是多納的魯凱族，"
  },
  {
   "who": "c08_rukai_bro",
   "emotion": "平靜",
   "text": "也是部落步道的志工。"
  },
  {
   "who": "c08_rukai_bro",
   "emotion": "平靜",
   "text": "我在步道邊放了 3 個小雨量筒，"
  },
  {
   "who": "c08_rukai_bro",
   "emotion": "平靜",
   "text": "量下了多少雨，就知道路安不安全。"
  },
  {
   "who": "c08_rukai_bro",
   "emotion": "擔心",
   "text": "可是山雨怪把雨量筒全抱走了！"
  },
  {
   "who": "classmate",
   "emotion": "擔心",
   "text": "山雨怪……我有點怕，可是我幫你記！"
  },
  {
   "who": "c08_rukai_bro",
   "emotion": "平靜",
   "text": "它們在山路上，不會進部落裡。"
  }
 ],
 "D_C08_S5B": [
  {
   "who": "c08_rukai_bro",
   "emotion": "開心",
   "text": "3 個雨量筒都回來了！謝謝！"
  },
  {
   "who": "c08_rukai_bro",
   "emotion": "開心",
   "text": "看雨量，就能提醒登山的人小心。"
  },
  {
   "who": "c08_rukai_bro",
   "emotion": "平靜",
   "text": "今天部落在分享收成，要不要看看？"
  }
 ],
 "D_C08_S5_GATHER": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "活動廣場外面，大家笑著聊天。"
  },
  {
   "who": "c08_rukai_bro",
   "emotion": "平靜",
   "text": "黑米祭是慶祝豐收、分享收成的日子。"
  },
  {
   "who": "c08_rukai_bro",
   "emotion": "平靜",
   "text": "裡面的事是族人的，我們在外面看。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "好熱鬧，大家都好開心。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，安靜看、不亂拍，就是好客人。"
  }
 ],
 "D_C08_RUKAI_IDLE": [
  {
   "who": "c08_rukai_bro",
   "emotion": "平靜",
   "text": "多納的話，和別的魯凱部落不太一樣。"
  },
  {
   "who": "c08_rukai_bro",
   "emotion": "平靜",
   "text": "連腔調都不同，很特別吧？"
  },
  {
   "who": "c08_rukai_bro",
   "emotion": "平靜",
   "text": "霧臺那邊的話，和多納也不太一樣喔。"
  }
 ],
 "D_C08_RUKAI_IDLE_END": [
  {
   "who": "c08_rukai_bro",
   "emotion": "開心",
   "text": "那邊的石板屋，是用一片片石板蓋的。"
  }
 ],
 "D_C08_S6A": [
  {
   "who": "c08_hlaalua_sis",
   "emotion": "開心",
   "text": "mavacangiu i？意思是「你好嗎」。"
  },
  {
   "who": "c08_hlaalua_sis",
   "emotion": "平靜",
   "text": "我是桃源的拉阿魯哇族，休息站志工。"
  },
  {
   "who": "c08_hlaalua_sis",
   "emotion": "平靜",
   "text": "我在做「名字的故事」小看板。"
  },
  {
   "who": "c08_hlaalua_sis",
   "emotion": "平靜",
   "text": "人名、地名、路名，背後都有故事。"
  },
  {
   "who": "c08_hlaalua_sis",
   "emotion": "平靜",
   "text": "幫我想一想這幾題，好嗎？"
  }
 ],
 "D_C08_S6B": [
  {
   "who": "c08_hlaalua_sis",
   "emotion": "開心",
   "text": "看板完成了！來的人都能讀到。"
  },
  {
   "who": "c08_hlaalua_sis",
   "emotion": "平靜",
   "text": "像高雄以前叫打狗，名字也會變。"
  }
 ],
 "D_C08_HLAALUA_IDLE": [
  {
   "who": "c08_hlaalua_sis",
   "emotion": "開心",
   "text": "mavacangiu i？你好嗎？"
  },
  {
   "who": "c08_hlaalua_sis",
   "emotion": "平靜",
   "text": "我們有聖貝祭，是很重要的祭典。"
  },
  {
   "who": "c08_hlaalua_sis",
   "emotion": "平靜",
   "text": "小孩不能進祭場，所以我用說的給你聽。"
  },
  {
   "who": "c08_hlaalua_sis",
   "emotion": "平靜",
   "text": "大家感謝貝神，祈求部落平安。"
  }
 ],
 "D_C08_HLAALUA_IDLE_END": [
  {
   "who": "c08_hlaalua_sis",
   "emotion": "開心",
   "text": "下次來，再告訴我你名字的故事！"
  }
 ],
 "D_C08_S7A": [
  {
   "who": "c08_hakka_granduncle",
   "emotion": "開心",
   "text": "恁早！食飽吂？"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "阿伯在說什麼？"
  },
  {
   "who": "c08_hakka_granduncle",
   "emotion": "開心",
   "text": "客家話，「早安」「吃飽了沒」。"
  },
  {
   "who": "c08_hakka_granduncle",
   "emotion": "擔心",
   "text": "剛才一陣怪風，把字紙吹散了。"
  },
  {
   "who": "c08_hakka_granduncle",
   "emotion": "平靜",
   "text": "以前的人很珍惜寫了字的紙，"
  },
  {
   "who": "c08_hakka_granduncle",
   "emotion": "平靜",
   "text": "會收好，不隨便丟在地上。"
  },
  {
   "who": "c08_hakka_granduncle",
   "emotion": "平靜",
   "text": "幫我撿 5 張，放進字紙簍好嗎？"
  }
 ],
 "D_C08_PAPER": [
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "撿到一張寫了字的紙。（{n}／5）"
  }
 ],
 "D_C08_S7B": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "把 5 張字紙，輕輕放進字紙簍。"
  },
  {
   "who": "c08_hakka_granduncle",
   "emotion": "開心",
   "text": "承蒙你！字紙都回來了。"
  },
  {
   "who": "c08_hakka_granduncle",
   "emotion": "平靜",
   "text": "志工會收好，用恭敬的方式送走。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，珍惜文字，就是珍惜讀書。"
  }
 ],
 "D_C08_HAKKA_IDLE": [
  {
   "who": "c08_hakka_granduncle",
   "emotion": "開心",
   "text": "恁早！就是早安啦。"
  },
  {
   "who": "c08_hakka_granduncle",
   "emotion": "平靜",
   "text": "這座敬字亭，很老很老了。"
  }
 ],
 "D_C08_HAKKA_IDLE_END": [
  {
   "who": "c08_hakka_granduncle",
   "emotion": "開心",
   "text": "承蒙你！有空再來美濃。"
  }
 ],
 "D_C08_S8A": [
  {
   "who": "c08_umbrella_master",
   "emotion": "平靜",
   "text": "要看紙傘怎麼做嗎？"
  },
  {
   "who": "c08_umbrella_master",
   "emotion": "平靜",
   "text": "傘打開，傘骨把傘面分成一片一片。"
  },
  {
   "who": "c08_umbrella_master",
   "emotion": "平靜",
   "text": "你看，每一片像什麼形狀？"
  }
 ],
 "D_C08_S8B": [
  {
   "who": "c08_umbrella_master",
   "emotion": "開心",
   "text": "對，像三角形！每片要剪得一樣大。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "一把傘裡藏了好多三角形！"
  }
 ],
 "D_C08_UMB_IDLE": [
  {
   "who": "c08_umbrella_master",
   "emotion": "平靜",
   "text": "紙傘要慢慢做，急不得。"
  }
 ],
 "D_C08_UMB_IDLE_END": [
  {
   "who": "c08_umbrella_master",
   "emotion": "開心",
   "text": "紙傘撐開，像一朵花對不對？"
  }
 ],
 "D_C08_GUILD_IDLE": [
  {
   "who": "c08_guild",
   "emotion": "平靜",
   "text": "冒險者公會高雄攤位，歡迎！"
  }
 ],
 "D_C08_GUILD_LOCKED": [
  {
   "who": "c08_guild",
   "emotion": "平靜",
   "text": "再多累積一點經驗，再來找我。"
  }
 ],
 "D_C08_GUILD_DONE": [
  {
   "who": "c08_guild",
   "emotion": "開心",
   "text": "轉職完成！新的你，新的冒險！"
  }
 ],
 "D_C08_GUILD_IDLE_END": [
  {
   "who": "c08_guild",
   "emotion": "開心",
   "text": "聽說你們追到怪盜了？了不起！"
  }
 ],
 "D_C08_SNACK_IDLE": [
  {
   "who": "c08_snack",
   "emotion": "開心",
   "text": "來喔！高雄的好吃的，這裡都有！"
  }
 ],
 "D_C08_SOUVENIR_SHOW": [
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "港口和倉庫的明信片！我要寄給班上！"
  }
 ],
 "D_C08_MOB_RAIL": [
  {
   "who": "c08_mob_rail",
   "emotion": "平靜",
   "text": "地上這條舊鐵道，我最喜歡拍它了。"
  }
 ],
 "D_C08_MOB_RAIL_END": [
  {
   "who": "c08_mob_rail",
   "emotion": "開心",
   "text": "我拍到白袍人的背影，可惜糊掉了。"
  }
 ],
 "D_C08_MOB_GRANDMA": [
  {
   "who": "c08_mob_grandma",
   "emotion": "平靜",
   "text": "阿嬤每天來港邊散步，吹吹海風。"
  }
 ],
 "D_C08_MOB_GRANDMA_END": [
  {
   "who": "c08_mob_grandma",
   "emotion": "開心",
   "text": "多謝你們，港邊又安靜了。"
  }
 ],
 "D_C08_MOB_KID": [
  {
   "who": "c08_mob_kid",
   "emotion": "平靜",
   "text": "我在畫倉庫，你看我畫得像不像？"
  }
 ],
 "D_C08_MOB_KID_END": [
  {
   "who": "c08_mob_kid",
   "emotion": "開心",
   "text": "我把你們也畫進去了，是小偵探！"
  }
 ],
 "D_C08_MOB_CYCLIST": [
  {
   "who": "c08_mob_cyclist",
   "emotion": "平靜",
   "text": "騎腳踏車沿著港邊，風好舒服。"
  },
  {
   "who": "c08_mob_cyclist",
   "emotion": "擔心",
   "text": "剛才有個白袍人，騎得比我還快……"
  }
 ],
 "D_C08_MOB_CYCLIST_END": [
  {
   "who": "c08_mob_cyclist",
   "emotion": "開心",
   "text": "白袍人不見了，港邊又能慢慢騎了。"
  }
 ],
 "D_C08_BUS_LOCKED": [
  {
   "who": "c08_bus_driver",
   "emotion": "平靜",
   "text": "山上剛下過雨，車子晚一點才開。"
  },
  {
   "who": "c08_bus_driver",
   "emotion": "平靜",
   "text": "先走路去吧，路上也很好玩。"
  }
 ],
 "D_C08_BUS_IDLE": [
  {
   "who": "c08_bus_driver",
   "emotion": "開心",
   "text": "要去哪一站？上車吧！"
  }
 ],
 "D_C08_BUS_IDLE_END": [
  {
   "who": "c08_bus_driver",
   "emotion": "開心",
   "text": "小偵探搭車，坐穩囉！"
  }
 ],
 "D_C08_CONSUL_IDLE": [
  {
   "who": "c08_consulate_guide",
   "emotion": "平靜",
   "text": "這是打狗英國領事館，紅磚蓋的洋樓。"
  },
  {
   "who": "c08_consulate_guide",
   "emotion": "平靜",
   "text": "看那一排拱門，叫做拱廊。"
  }
 ],
 "D_C08_CONSUL_IDLE_END": [
  {
   "who": "c08_consulate_guide",
   "emotion": "開心",
   "text": "傍晚從這裡看海，夕陽最漂亮。"
  }
 ],
 "D_C08_FERRY_IDLE": [
  {
   "who": "c08_ferry_staff",
   "emotion": "平靜",
   "text": "坐渡輪到旗津，一下子就到了。"
  }
 ],
 "D_C08_FERRY_IDLE_END": [
  {
   "who": "c08_ferry_staff",
   "emotion": "開心",
   "text": "渡輪來來回回，像在幫港口縫衣服。"
  }
 ],
 "D_C08_SUNSET_IDLE": [
  {
   "who": "c08_sunset_family",
   "emotion": "擔心",
   "text": "剛才有個穿白袍的人，一直對著太陽寫字。"
  }
 ],
 "D_C08_G03_AFTER": [
  {
   "who": "c08_sunset_family",
   "emotion": "開心",
   "text": "白袍人走了，我們繼續看夕陽。"
  }
 ],
 "D_C08_INN_IDLE": [
  {
   "who": "c08_inn",
   "emotion": "平靜",
   "text": "陳館長交代過了，房間幫你們留好。"
  }
 ],
 "D_C08_INN_IDLE_END": [
  {
   "who": "c08_inn",
   "emotion": "開心",
   "text": "辛苦了，今晚好好睡一覺吧。"
  }
 ],
 "D_C08_SHOP_IDLE": [
  {
   "who": "c08_shop",
   "emotion": "開心",
   "text": "歡迎光臨！要補充藥草嗎？"
  }
 ],
 "D_C08_SMITH_IDLE": [
  {
   "who": "c08_smith",
   "emotion": "開心",
   "text": "港都的裝備，耐風又耐曬！"
  }
 ],
 "D_C08_ZHE_1": [
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "高雄好大！我想喝一杯木瓜牛奶！"
  }
 ],
 "D_C08_ZHE_2": [
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "比車還重的機器，他是怎麼搬的啊？"
  }
 ],
 "D_C08_ZHE_3": [
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "美濃也有菸樓！花蓮也看過耶！"
  }
 ],
 "D_C08_ZHE_4": [
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "旗津的海產好香……打完再去看！"
  }
 ],
 "D_C08_ZHE_5": [
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "他跟我們差不多大……他上幾年級啊？"
  }
 ],
 "D_C08_AGU_G06": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，這裡是族人的家，說話輕聲一點。"
  }
 ],
 "D_C08_AGU_G05": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，敬字亭是古蹟，看就好，不爬不摸。"
  }
 ],
 "D_C08_CARD_NEXT": [
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "第一座孔子廟、「全臺首學」……"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "首學是第一間學校的意思嗎？"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "答案在那座城市，我們去找。"
  },
  {
   "who": "agu",
   "emotion": "開心",
   "text": "咕，想不出來可以按「問阿咕」。"
  }
 ],
 "D_C08_PRANK_1": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "寶箱「碰」地彈出兩顆小球和一張卡片！"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "是怪盜的冷笑話卡……我念喔。"
  }
 ],
 "D_C08_PRANK_2": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "發條小渡輪「嘟」一聲，倒退著跑出來！"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，又是冷笑話卡。"
  }
 ],
 "D_C08_PRANK_3": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "寶箱裡跳出一隻搖尾巴的小狗玩偶！"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "尾巴上綁著冷笑話，我念我念！"
  }
 ],
 "D_C08_BOSS_1A": [
  {
   "who": "c08_scientist",
   "emotion": "開心",
   "text": "嗯——今天的夕陽，溫度剛剛好！"
  },
  {
   "who": "c08_scientist",
   "emotion": "神祕",
   "text": "我是偉大的白袍科學家，正在做實驗！"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "白袍、護目鏡、口袋的筆、試管……"
  },
  {
   "who": "c08_scientist",
   "emotion": "驚訝",
   "text": "咦？你們怎麼都知道？"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "真正的科學家，會寫實驗紀錄。"
  },
  {
   "who": "c08_scientist",
   "emotion": "開心",
   "text": "當然有！先打贏我，再給你們看！"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，用學到的東西，一題一題來。"
  }
 ],
 "D_C08_BOSS_1B": [
  {
   "who": "c08_scientist",
   "emotion": "擔心",
   "text": "好、好吧，紀錄本給你們看……"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "日期、實驗、結果……簽名欄寫著——"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "「夜光鷗」！他寫順手了！"
  },
  {
   "who": "c08_scientist",
   "emotion": "驚訝",
   "text": "啊！我、我平常都簽這個……"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "白袍一掀，藍色斗篷飄起來。"
  },
  {
   "who": "kaito",
   "emotion": "開心",
   "text": "沒錯！我就是怪盜夜光鷗！"
  },
  {
   "who": "kaito",
   "emotion": "生氣",
   "text": "不准笑！簽名漂亮也是一種本事！"
  },
  {
   "who": "kaito",
   "emotion": "開心",
   "text": "出來吧，發條分子球碰碰原子號！"
  },
  {
   "who": "bonbon",
   "emotion": "生氣",
   "text": "（咕嚕咕嚕——碰！碰！）"
  },
  {
   "who": "agu",
   "emotion": "驚訝",
   "text": "咕！兩顆球從兩邊衝過來了！"
  }
 ],
 "D_C08_BOSS_2_WIN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "兩顆球最後碰一下，停下來了。"
  },
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "「噗——」球裡噴出一大團白煙！"
  },
  {
   "who": "kaito",
   "emotion": "驚訝",
   "text": "咳咳！煙太多了，看不見——"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "一陣海風吹過，把煙吹散了。"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "也把怪盜的帽子和面具，吹到沙灘上。"
  }
 ],
 "D_C08_FACE": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "夕陽下，是一張和大家差不多大的臉。"
  },
  {
   "who": "hero",
   "emotion": "驚訝",
   "text": "你……你是小孩？"
  },
  {
   "who": "kaito",
   "emotion": "驚訝",
   "text": "……"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "怪盜愣了一秒，趕快撿起面具戴回去。"
  },
  {
   "who": "kaito",
   "emotion": "生氣",
   "text": "剛、剛才什麼都沒看到！知道嗎！"
  },
  {
   "who": "kaito",
   "emotion": "平靜",
   "text": "儀器在隧道口，一個零件都沒少。"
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
 "D_C08_BOSS_ESCAPE": [
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "他跟我們差不多大耶……"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "他為什麼要借這些東西？"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕……這要靠我們自己查出來。"
  },
  {
   "who": "agu",
   "emotion": "擔心",
   "text": "那孩子跑得好急，希望他沒跌倒。"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "隧道口有一台車，蓋著帆布！"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "帆布下，是交叉分子束儀器和搬搬號。"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "標籤：「很重、很貴、很重要，慢慢推。」"
  },
  {
   "who": "banban",
   "emotion": "開心",
   "text": "（喀啦……喀啦……發條已經轉好了）"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，快送回科工館給吳姊姊。"
  }
 ],
 "D_C08_X_CARD_SPOT": [
  {
   "who": "narrator",
   "text": "河邊的石頭，擋住了風。"
  },
  {
   "who": "narrator",
   "text": "風吹來的東西，常常停在這裡。"
  }
 ],
 "D_C08_X_PAPER_SPOT": [
  {
   "who": "narrator",
   "text": "風吹來的東西，常常停在這個角落。"
  }
 ],
 "D_C08_X_LEAF_SPOT": [
  {
   "who": "narrator",
   "text": "這裡的紅葉，形狀很漂亮。"
  }
 ],
 "D_C08_X_CHICK_SPOT": [
  {
   "who": "narrator",
   "text": "地上有小小的腳印。"
  }
 ],
 "D_C08_X_STOP_G02": [
  {
   "who": "narrator",
   "text": "要坐車去哪裡？選一個去過的地方吧。"
  }
 ],
 "D_C08_X_STOP_G04": [
  {
   "who": "narrator",
   "text": "要坐車去哪裡？選一個去過的地方吧。"
  }
 ],
 "D_C08_X_STOP_G05": [
  {
   "who": "narrator",
   "text": "要坐車去哪裡？選一個去過的地方吧。"
  }
 ],
 "D_C08_X_STOP_G06": [
  {
   "who": "narrator",
   "text": "要坐車去哪裡？選一個去過的地方吧。"
  }
 ],
 "D_C08_X_FERRY_GO": [
  {
   "who": "narrator",
   "text": "要坐渡輪去旗津嗎？"
  }
 ],
 "D_C08_X_FERRY_BACK": [
  {
   "who": "narrator",
   "text": "要坐渡輪回哈瑪星嗎？"
  }
 ],
 "D_C08_X_GN1_OPEN": [
  {
   "who": "narrator",
   "text": "往山上的老獵徑。"
  },
  {
   "who": "narrator",
   "text": "路已經可以走了。"
  }
 ],
 "D_C08_X_GN2_BACK_OPEN": [
  {
   "who": "narrator",
   "text": "往山谷的小路，"
  },
  {
   "who": "narrator",
   "text": "鐵門已經打開了。"
  }
 ],
 "D_C08_X_NORTHDOOR": [
  {
   "who": "narrator",
   "text": "北邊的小門卡住了。"
  },
  {
   "who": "narrator",
   "text": "先去科工館問問看吧。"
  }
 ],
 "D_C08_X_ROOSTER": [
  {
   "who": "narrator",
   "text": "公雞抬起頭，"
  },
  {
   "who": "narrator",
   "text": "看了你一眼。"
  }
 ],
 "D_C08_X_DOOR": [
  {
   "who": "narrator",
   "text": "鐵門關著，"
  },
  {
   "who": "narrator",
   "text": "門上的三角形燈沒有亮。"
  }
 ],
 "D_C08_X_BIGLEAF": [
  {
   "who": "narrator",
   "text": "一片大大的紅葉，"
  },
  {
   "who": "narrator",
   "text": "好像可以拼成房子。"
  }
 ],
 "D_C08_HINT_M2R_1": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，3 張卡片都找齊了。"
  }
 ],
 "D_C08_HINT_M2R_2": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，小樹在學校的小舞台旁邊等我們。"
  }
 ],
 "D_C08_HINT_M4C1_1": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，志工伯伯每天都在科工館前面。"
  }
 ],
 "D_C08_HINT_M4C1_2": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，去科工館前的廣場，找志工伯伯說話。"
  }
 ],
 "D_C08_HINT_M4C2_1": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，愛表演的人，常常看著人群。"
  }
 ],
 "D_C08_HINT_M4C2_2": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，去駁二，找街頭藝人阿凱說話。"
  }
 ],
 "D_C08_HINT_M4C3_1": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，安靜的書院裡，也有人看過他。"
  }
 ],
 "D_C08_HINT_M4C3_2": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，去鳳儀書院裡面，找導覽員姊姊說話。"
  }
 ],
 "D_C08_HINT_FLIP_1": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，喀噠聲從最裡面傳來，跟著牆上的箭頭走。"
  }
 ],
 "D_C08_HINT_FLIP_2": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，記記號守在大門前。先補好體力，再挑戰它。"
  }
 ],
 "D_C08_HINT_CAVEEND_1": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，三角形燈全亮了，大鐵門打開了。"
  }
 ],
 "D_C08_HINT_CAVEEND_2": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，走進大鐵門，看看後面有什麼。"
  }
 ],
 "D_C08_HINT_CART_1": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，怪盜說，儀器放在隧道口。"
  }
 ],
 "D_C08_HINT_CART_2": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，往隧道口走過去看看。"
  }
 ],
 "D_C08_HINT_M6R_1": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，搬搬號已經到科工館了。"
  }
 ],
 "D_C08_HINT_M6R_2": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，去科工館的展廳，找吳姊姊說話。"
  }
 ],
 "D_C08_HINT_S7R_1": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，5 張字紙都撿齊了。"
  }
 ],
 "D_C08_HINT_S7R_2": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，回敬字亭旁邊，找美濃阿伯。"
  }
 ],
 "D_C08_HINT_S9R_1": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，5 片紅葉都撿齊了。"
  }
 ],
 "D_C08_HINT_S9R_2": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，往下坡走，回到大枷檀樹下。"
  }
 ],
 "D_C08_HINT_S10R_1": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，3 隻小雞都抱回來了。"
  }
 ],
 "D_C08_HINT_S10R_2": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，回工寮，找阿伯說話。"
  }
 ],
 "D_C08_HINT_SIDE_1": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，再跟請我們幫忙的人說一次話。"
  }
 ],
 "D_C08_HINT_SIDE_2": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，打開偵探筆記的委託頁，看看要找誰。"
  }
 ],
 "D_C08_STATION_IDLE_M0": [
  {
   "who": "c08_station_staff",
   "emotion": "平靜",
   "text": "科工館的吳姊姊，在展覽廳等你們。"
  },
  {
   "who": "c08_station_staff",
   "emotion": "平靜",
   "text": "跟著「往科工館・鳳山」的路牌走就到了。"
  }
 ],
 "D_C08_M1_TABLE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "桌上有紫色的汁、小杯子和滴管。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "做實驗要請大人陪：不嘗、不摸、不聞。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，看顏色怎麼變，就知道答案。"
  }
 ],
 "D_C08_KANA_WAIT": [
  {
   "who": "c08_kana_kid",
   "emotion": "擔心",
   "text": "卡片飛到楠梓仙溪的河邊了。"
  },
  {
   "who": "c08_kana_kid",
   "emotion": "平靜",
   "text": "一共 3 張，上面畫著太陽。"
  }
 ],
 "D_C08_BUSKER_WAIT": [
  {
   "who": "c08_busker",
   "emotion": "擔心",
   "text": "架子還是歪歪的，再幫我算算看？"
  },
  {
   "who": "c08_busker",
   "emotion": "平靜",
   "text": "對了，那個人口袋插滿筆，一直念實驗。"
  }
 ],
 "D_C08_BUSKER_IDLE_MID": [
  {
   "who": "c08_busker",
   "emotion": "開心",
   "text": "架子好穩！可以放心表演了。"
  },
  {
   "who": "c08_busker",
   "emotion": "平靜",
   "text": "那個人口袋插滿筆，一直念實驗。"
  }
 ],
 "D_C08_VOLUNTEER_IDLE": [
  {
   "who": "c08_museum_volunteer",
   "emotion": "平靜",
   "text": "小朋友，科工館裡好像出事了。"
  },
  {
   "who": "c08_museum_volunteer",
   "emotion": "平靜",
   "text": "展覽廳的吳姊姊很著急，快去看看。"
  }
 ],
 "D_C08_VOLUNTEER_IDLE_MID": [
  {
   "who": "c08_museum_volunteer",
   "emotion": "平靜",
   "text": "那個人穿白色長袍，戴大大的護目鏡。"
  },
  {
   "who": "c08_museum_volunteer",
   "emotion": "平靜",
   "text": "真正的科學家，會寫紀錄、簽名字喔。"
  }
 ],
 "D_C08_AGUIDE_IDLE": [
  {
   "who": "c08_academy_guide",
   "emotion": "平靜",
   "text": "歡迎來鳳儀書院，以前的人在這裡讀書。"
  },
  {
   "who": "c08_academy_guide",
   "emotion": "平靜",
   "text": "慢慢看，講堂裡要輕聲細語喔。"
  }
 ],
 "D_C08_AGUIDE_IDLE_MID": [
  {
   "who": "c08_academy_guide",
   "emotion": "平靜",
   "text": "那個白袍人拿著試管，說要測量空氣。"
  }
 ],
 "D_C08_M4_START": [
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "來推理怪盜變成誰吧！"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "科工館前的志工伯伯、鳳儀書院的導覽員姊姊，"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "都問過了嗎？線索齊了再找我！"
  }
 ],
 "D_C08_M4_WAIT": [
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "線索還沒齊，偵探筆記還有空格。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，翻翻筆記，看還缺誰的話。"
  }
 ],
 "D_C08_TSTAFF_WAIT": [
  {
   "who": "c08_tunnel_staff",
   "emotion": "平靜",
   "text": "鐵柵門開著，喀噠聲是從最裡面傳來的。"
  },
  {
   "who": "c08_tunnel_staff",
   "emotion": "平靜",
   "text": "累了就出來休息，不用急。"
  }
 ],
 "D_C08_PH_DOOR_OPEN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "一綠一紅，門開著。"
  }
 ],
 "D_C08_SIGN_FLIPBOARD": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "翻牌停在四組字："
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「一樣長」「直角」「兩邊一樣＋銳角」「鈍角」"
  }
 ],
 "D_C08_SIGN_FLIPBOARD_SPIN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "翻牌喀噠喀噠一直翻，看不清楚。"
  }
 ],
 "D_C08_SIGN_BLUEPRINT": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "藍圖上畫著兩顆相撞的球。"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "紙條：「傍晚，西子灣的海邊見。」"
  }
 ],
 "D_C08_SIGN_GD2_SHORTCUT": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "鐵門鎖著，門把在另一邊。"
  }
 ],
 "D_C08_SIGN_GD2_SHORTCUT_OPEN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "鐵門開著，走出去就是哈瑪星。"
  }
 ],
 "D_C08_GUARD_WAIT": [
  {
   "who": "c08_lifeguard",
   "emotion": "平靜",
   "text": "穿過隧道，另一頭就是海邊。"
  },
  {
   "who": "c08_lifeguard",
   "emotion": "擔心",
   "text": "海浪大，不要靠近消波塊喔。"
  }
 ],
 "D_C08_SIGN_TUNNEL_REPAIR": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "告示：隧道整修中，請先不要進去。"
  }
 ],
 "D_C08_G03_EARLY": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，海邊還沒有白袍人。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "紙條說傍晚，先去找海邊巡守員吧。"
  }
 ],
 "D_C08_BOSS_1_RETRY": [
  {
   "who": "c08_scientist",
   "emotion": "開心",
   "text": "嘿嘿，紀錄本？等你答對多一點再說！"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，再來一次。先想清楚再答。"
  }
 ],
 "D_C08_CARD_TEXT": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「下一站有台灣第一座孔子廟，」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「門口寫著『全臺首學』四個字。」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「附註：剛才海邊的事，」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「你們什麼都沒看到。」"
  }
 ],
 "D_C08_S5_WAIT": [
  {
   "who": "c08_rukai_bro",
   "emotion": "平靜",
   "text": "濛濛山雨在山路邊坡出沒。"
  },
  {
   "who": "c08_rukai_bro",
   "emotion": "平靜",
   "text": "3 個雨量筒都找回來，再來找我。"
  }
 ],
 "D_C08_RUKAI_IDLE_MID": [
  {
   "who": "c08_rukai_bro",
   "emotion": "開心",
   "text": "雨量筒立好了，大家走步道更安心。"
  }
 ],
 "D_C08_GN_SIS_HINT": [
  {
   "who": "c08_hlaalua_sis",
   "emotion": "平靜",
   "text": "你們要上老獵徑？上面工寮住著一位阿伯。"
  },
  {
   "who": "c08_hlaalua_sis",
   "emotion": "開心",
   "text": "他很會講太陽和公雞的故事喔。"
  }
 ],
 "D_C08_S7_WAIT": [
  {
   "who": "c08_hakka_granduncle",
   "emotion": "平靜",
   "text": "5 張字紙都撿到了，就拿回來給我。"
  }
 ],
 "D_C08_SIGN_BASKET": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "字紙簍。寫了字的紙，收在這裡。"
  }
 ],
 "D_C08_S7_BASKET_WAIT": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "還差幾張字紙。風把它們吹到附近了。"
  }
 ],
 "D_C08_SIGN_STOP_LOCKED": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "站牌上貼著：車子晚一點才開。"
  }
 ],
 "D_C08_SIGN_STOP_OPEN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "要坐車去哪裡？選一個去過的地方吧。"
  }
 ],
 "D_C08_FERRY_RIDE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "噗噗噗……渡輪到對岸了。"
  }
 ],
 "D_C08_GN_LOCK": [
  {
   "who": "c08_kana_elder",
   "emotion": "平靜",
   "text": "山上的老獵徑？我也想帶你們去。"
  },
  {
   "who": "c08_kana_elder",
   "emotion": "開心",
   "text": "等小樹上台說完早安，我們再上山。"
  }
 ],
 "D_C08_GN_S9_OFFER": [
  {
   "who": "c08_kana_elder",
   "emotion": "開心",
   "text": "哎呀，小樹說得真好！"
  },
  {
   "who": "c08_kana_elder",
   "emotion": "平靜",
   "text": "下次發表會，我想把舞台布置漂亮一點。"
  },
  {
   "who": "c08_kana_elder",
   "emotion": "平靜",
   "text": "用山上枷檀樹的紅葉，小樹一定喜歡。"
  },
  {
   "who": "c08_kana_elder",
   "emotion": "平靜",
   "text": "紅葉在上游的老獵徑，那是我們以前打獵的路。"
  },
  {
   "who": "c08_kana_elder",
   "emotion": "開心",
   "text": "{name}，幫我撿 5 片小紅葉好嗎？"
  },
  {
   "who": "hero",
   "emotion": "開心",
   "text": "好！我們一起去。"
  },
  {
   "who": "c08_kana_elder",
   "emotion": "平靜",
   "text": "我先到大枷檀樹下等你們，跟上來喔。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "偵探筆記：到老獵徑，幫阿公撿 5 片紅葉！"
  }
 ],
 "D_C08_SIGN_GN1_LOCKED": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "往山上的老獵徑。路很長，要有人帶路。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，小樹的阿公好像很熟這條路。"
  }
 ],
 "D_C08_SIGN_GN1_RULE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【老獵徑】路上有大葉子堆住的地方。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "選對葉子房子的拼法，路就會出來。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "這裡沒有地圖。往下坡走，就回到部落。"
  }
 ],
 "D_C08_GN1_ARRIVE": [
  {
   "who": "c08_kana_elder",
   "emotion": "開心",
   "text": "來啦！這就是我說的枷檀樹。"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "哇，整棵樹的葉子都是紅的！"
  },
  {
   "who": "c08_kana_elder",
   "emotion": "平靜",
   "text": "坐下來休息，阿公講一個故事給你們聽。"
  }
 ],
 "D_C08_GN1_STORY": [
  {
   "who": "c08_kana_elder",
   "emotion": "平靜",
   "text": "我們卡那卡那富的老人家，是這樣說的。"
  },
  {
   "who": "c08_kana_elder",
   "emotion": "平靜",
   "text": "很久很久以前，山裡只住著一對母子。"
  },
  {
   "who": "c08_kana_elder",
   "emotion": "擔心",
   "text": "沒有鄰居，也沒有朋友，兩個人好孤單。"
  },
  {
   "who": "c08_kana_elder",
   "emotion": "平靜",
   "text": "家旁邊有一棵枷檀樹，葉子紅紅的。"
  },
  {
   "who": "c08_kana_elder",
   "emotion": "平靜",
   "text": "有一天，兒子用力踢了枷檀樹一下。"
  },
  {
   "who": "c08_kana_elder",
   "emotion": "驚訝",
   "text": "紅葉嘩啦嘩啦落下來，落在地上……"
  },
  {
   "who": "c08_kana_elder",
   "emotion": "開心",
   "text": "竟然變成了一間一間的房子！"
  },
  {
   "who": "c08_kana_elder",
   "emotion": "平靜",
   "text": "兒子又踢了一下，紅葉又落了滿地。"
  },
  {
   "who": "c08_kana_elder",
   "emotion": "開心",
   "text": "這一次，葉子變成了好多好多人。"
  },
  {
   "who": "c08_kana_elder",
   "emotion": "開心",
   "text": "有了房子，也有了鄰居，部落就這樣開始了。"
  },
  {
   "who": "hero",
   "emotion": "驚訝",
   "text": "所以這裡的紅葉這麼特別！"
  },
  {
   "who": "c08_kana_elder",
   "emotion": "平靜",
   "text": "是啊。看到紅葉，我就想到老家。"
  },
  {
   "who": "c08_kana_elder",
   "emotion": "平靜",
   "text": "老人家還說，以前小矮人送小米給我們。"
  },
  {
   "who": "c08_kana_elder",
   "emotion": "平靜",
   "text": "所以小米收成時，我們會辦米貢祭。"
  },
  {
   "who": "agu",
   "emotion": "開心",
   "text": "咕！故事冊多了一頁。"
  },
  {
   "who": "c08_kana_elder",
   "emotion": "平靜",
   "text": "往上走，路被大葉子堆住了，看看告示牌吧。"
  }
 ],
 "D_C08_GN1_ELDER_MENU": [
  {
   "who": "c08_kana_elder",
   "emotion": "平靜",
   "text": "紅葉撿到幾片了？累了就坐一下。"
  }
 ],
 "D_C08_GN1_BACK": [
  {
   "who": "c08_kana_elder",
   "emotion": "平靜",
   "text": "好，往下坡走就是部落，阿公陪你走一段。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "阿公陪你們，走回了獵徑口。"
  }
 ],
 "D_C08_GN_S9_PROGRESS": [
  {
   "who": "c08_kana_elder",
   "emotion": "平靜",
   "text": "還差幾片。小溪邊、大石頭旁都找找看。"
  }
 ],
 "D_C08_SIGN_GN1_PILE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "大紅葉堆住了路，下面是滑滑的爛泥。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "旁邊地上畫著房子，看看告示牌吧。"
  }
 ],
 "D_C08_SIGN_GN1_HOUSE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【阿公畫的拼房子遊戲】"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "走到房子的格子，按Ⓐ選一種拼法。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "選對了，堆住路的葉子就會散開。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "選錯沒關係，可以再選一次。"
  }
 ],
 "D_C08_GN1_NOFIT": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "好像拼不起來，再想想看。"
  }
 ],
 "D_C08_SIGN_GN1_BELL": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "叮鈴！小鈴鐺響了一聲。"
  }
 ],
 "D_C08_SIGN_GN1_BELL_DONE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "房子已經蓋好了。"
  }
 ],
 "D_C08_GN1_HOUSE_DONE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "一陣風吹過，堆住路的葉子散開了。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "葉子房子蓋好了，跟故事裡一樣！"
  }
 ],
 "D_C08_GN1_HOUSE2_DONE": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，前面有一道石頭門，好像有人住。"
  }
 ],
 "D_C08_SIGN_GN1_DOWN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "木牌：下山往部落。"
  }
 ],
 "D_C08_GN1_LEAF": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "撿到一片小紅葉！（{n}／5）"
  }
 ],
 "D_C08_GN_S9_DONE": [
  {
   "who": "c08_kana_elder",
   "emotion": "開心",
   "text": "五片都好漂亮，謝謝你，{name}。"
  },
  {
   "who": "c08_kana_elder",
   "emotion": "平靜",
   "text": "我先帶下山布置舞台。這個給你。"
  },
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "得到「紅葉書籤」。"
  },
  {
   "who": "c08_kana_elder",
   "emotion": "平靜",
   "text": "上面的路你們慢慢走，累了就回來。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "阿公先下山，回到小舞台旁了。"
  }
 ],
 "D_C08_GN_S9_STAGE": [
  {
   "who": "c08_kana_kid",
   "emotion": "開心",
   "text": "舞台變紅紅的！是你們撿的紅葉嗎？"
  },
  {
   "who": "c08_kana_elder",
   "emotion": "開心",
   "text": "下次發表會，小樹要講枷檀樹的故事喔。"
  }
 ],
 "D_C08_ELDER_MENU_G06": [
  {
   "who": "c08_kana_elder",
   "emotion": "開心",
   "text": "小樹的舞台，很漂亮吧？"
  }
 ],
 "D_C08_SIGN_GN2_RULE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【前門】往前是很暗的山谷。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "走錯路，會繞回同一個岔路。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "往南走，就回到紅葉的路。"
  }
 ],
 "D_C08_GN2_MEET": [
  {
   "who": "c08_hlaalua_uncle",
   "emotion": "驚訝",
   "text": "咦？有小客人。mavacangiu i？（你好嗎？）"
  },
  {
   "who": "hero",
   "emotion": "開心",
   "text": "阿伯好！我們從枷檀樹那邊上來的。"
  },
  {
   "who": "c08_hlaalua_uncle",
   "emotion": "開心",
   "text": "小樹的阿公帶的路啊？那就是朋友。"
  },
  {
   "who": "c08_hlaalua_uncle",
   "emotion": "擔心",
   "text": "往後面走的山谷很暗，你們別急。"
  },
  {
   "who": "c08_hlaalua_uncle",
   "emotion": "平靜",
   "text": "先聽阿伯講個故事，跟太陽有關的。"
  }
 ],
 "D_C08_GN2_STORY": [
  {
   "who": "c08_hlaalua_uncle",
   "emotion": "平靜",
   "text": "我們拉阿魯哇的老人家，是這樣講的。"
  },
  {
   "who": "c08_hlaalua_uncle",
   "emotion": "平靜",
   "text": "很久以前，天上有兩個太陽。"
  },
  {
   "who": "c08_hlaalua_uncle",
   "emotion": "擔心",
   "text": "太熱了，田裡的東西都長不好。"
  },
  {
   "who": "c08_hlaalua_uncle",
   "emotion": "平靜",
   "text": "一位勇士拿起弓，射下了一個太陽。"
  },
  {
   "who": "c08_hlaalua_uncle",
   "emotion": "驚訝",
   "text": "可是剩下的那個太陽，嚇得躲起來了。"
  },
  {
   "who": "c08_hlaalua_uncle",
   "emotion": "擔心",
   "text": "天地黑漆漆的，大家都看不見路。"
  },
  {
   "who": "c08_hlaalua_uncle",
   "emotion": "擔心",
   "text": "大家想了好多辦法，太陽還是不出來。"
  },
  {
   "who": "c08_hlaalua_uncle",
   "emotion": "平靜",
   "text": "最後，公雞站到高高的地方，大聲叫它。"
  },
  {
   "who": "c08_hlaalua_uncle",
   "emotion": "開心",
   "text": "公雞和太陽說好：我每天叫你，你就出來。"
  },
  {
   "who": "c08_hlaalua_uncle",
   "emotion": "開心",
   "text": "從那天起，公雞一叫，太陽就升起來了。"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "書上說布農族也有射日，可是不一樣耶！"
  },
  {
   "who": "c08_hlaalua_uncle",
   "emotion": "開心",
   "text": "每一族都有自己的說法，都很珍貴喔。"
  },
  {
   "who": "c08_hlaalua_uncle",
   "emotion": "平靜",
   "text": "對了，這條路的兩頭有兩座石門。"
  },
  {
   "who": "c08_hlaalua_uncle",
   "emotion": "平靜",
   "text": "我們叫它們「前門」和「後門」。"
  },
  {
   "who": "c08_hlaalua_uncle",
   "emotion": "神祕",
   "text": "老人家說，以前有前門神和後門神。"
  },
  {
   "who": "c08_hlaalua_uncle",
   "emotion": "平靜",
   "text": "他們兩個比賽接石頭，看誰比較厲害。"
  },
  {
   "who": "hero",
   "emotion": "驚訝",
   "text": "後來呢？誰贏了？"
  },
  {
   "who": "c08_hlaalua_uncle",
   "emotion": "開心",
   "text": "哈哈，那是另一個故事，下次再說。"
  },
  {
   "who": "agu",
   "emotion": "開心",
   "text": "咕！故事冊多了一頁，還有一張知識卡。"
  }
 ],
 "D_C08_GN2_LEND": [
  {
   "who": "c08_hlaalua_uncle",
   "emotion": "平靜",
   "text": "後面的山谷早上很暗，太陽照不進去。"
  },
  {
   "who": "c08_hlaalua_uncle",
   "emotion": "擔心",
   "text": "最近谷口還多了一個怪怪的鐵門。"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "鐵門？會不會又是怪盜的機關？"
  },
  {
   "who": "c08_hlaalua_uncle",
   "emotion": "開心",
   "text": "帶我家的公雞去吧，牠的嗓門很大。"
  },
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "公雞跟在你們後面了。"
  }
 ],
 "D_C08_GN_S10_OFFER": [
  {
   "who": "c08_hlaalua_uncle",
   "emotion": "擔心",
   "text": "唉，我家有 3 隻小雞跑出去了。"
  },
  {
   "who": "c08_hlaalua_uncle",
   "emotion": "擔心",
   "text": "牠們膽子小，可能躲在暗暗的角落。"
  },
  {
   "who": "c08_hlaalua_uncle",
   "emotion": "平靜",
   "text": "看到小雞，幫我抱回來好嗎？"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "偵探筆記：幫阿伯找回 3 隻小雞！"
  }
 ],
 "D_C08_GN2_UNCLE_MENU": [
  {
   "who": "c08_hlaalua_uncle",
   "emotion": "平靜",
   "text": "怎麼啦？阿伯在這裡餵雞。"
  }
 ],
 "D_C08_GN2_BACK": [
  {
   "who": "c08_hlaalua_uncle",
   "emotion": "平靜",
   "text": "好，阿伯送你們到前門，慢慢走喔。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "阿伯送你們，走回了前門。"
  }
 ],
 "D_C08_SIGN_GN2_STEP": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【石台】選出木箱的順序，排成台階。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "公雞會一階一階往上跳，跳到最高的地方。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "選錯沒關係，可以再選一次。"
  }
 ],
 "D_C08_SIGN_GN2_PULL": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "嘎啦！木樁動了一下。"
  }
 ],
 "D_C08_SIGN_GN2_PULL_DONE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "台階已經排好了，不用再拉。"
  }
 ],
 "D_C08_GN2_NOT_READY": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "台階還沒排好，三個方框都要放木箱。"
  }
 ],
 "D_C08_GN2_NO_ROOSTER": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，公雞在工寮，找阿伯借吧。"
  }
 ],
 "D_C08_GN2_ROOSTER_FAIL": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "公雞跳了兩下，太高了，拍著翅膀落回地上。"
  },
  {
   "who": "classmate",
   "emotion": "擔心",
   "text": "有一階太高了，公雞跳不上去。"
  }
 ],
 "D_C08_GN2_CROW": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "公雞一階一階跳上了最高的石台。"
  },
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "「喔喔喔——！」"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "太陽爬過山頭，石縫一道一道亮了起來。"
  },
  {
   "who": "hero",
   "emotion": "驚訝",
   "text": "光照到後門了！鐵門打開了！"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "公雞叫太陽起床，跟故事一模一樣！"
  }
 ],
 "D_C08_GN2_AFTER": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "公雞跳下石台，咕咕咕跑回工寮去了。"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "那道鐵門有齒輪……我記進偵探筆記。"
  }
 ],
 "D_C08_SIGN_GN2_GATE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "鐵門上有齒輪，和一顆像眼睛的鏡子。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "四周太暗了，鐵門動也不動。"
  }
 ],
 "D_C08_SIGN_GN2_BACKDOOR_G06": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "往山谷的小路，被一道鐵門擋住了。"
  }
 ],
 "D_C08_GN2_ROOSTER_HOME": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "公雞咕咕叫，跑回工寮去了。"
  }
 ],
 "D_C08_GN2_CHICK": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "啾啾！抱起了一隻小雞。（{n}／3）"
  }
 ],
 "D_C08_GN_S10_PROGRESS": [
  {
   "who": "c08_hlaalua_uncle",
   "emotion": "平靜",
   "text": "還有小雞沒回來，暗暗的路底看看。"
  }
 ],
 "D_C08_GN_S10_DONE": [
  {
   "who": "c08_hlaalua_uncle",
   "emotion": "開心",
   "text": "三隻都回來了！雞媽媽也放心了。"
  },
  {
   "who": "c08_hlaalua_uncle",
   "emotion": "開心",
   "text": "謝謝你們，下次再來聽阿伯講故事。"
  }
 ],
 "D_C08_UNCLE_IDLE_END": [
  {
   "who": "c08_hlaalua_uncle",
   "emotion": "開心",
   "text": "太陽每天都準時起床，多虧我家公雞。"
  }
 ],
 "D_C08_DRAFT_NOTE_GI3_11_7_END": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "交叉分子束儀器，回到展台上了。"
  }
 ],
 "D_C08_SIGN_REST": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "這裡很安全，可以休息、存檔。"
  }
 ],
 "D_C08_HIDDEN_FOUND": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "咦，後面有一塊小空地！"
  }
 ],
 "D_C08_HIDDEN_CRACK": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "裂縫旁畫著三角形。好像擠得過去。"
  }
 ],
 "D_C08_HIDDEN_GI1": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "架子後面，夾著一張小卡片！"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "港口的大吊車，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "可以把貨櫃從船上吊下來。"
  }
 ],
 "D_C08_HIDDEN_GI2": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "架子後面，夾著一張小卡片！"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "很多舊倉庫換了新用法，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "變成看展覽、開商店的地方。"
  }
 ],
 "D_C08_HIDDEN_GI3": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "架子後面，夾著一張小卡片！"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "交叉分子束儀器，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "有一個英文小名，叫做 HOPE。"
  }
 ],
 "D_C08_HIDDEN_GI4": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "架子後面，夾著一張小卡片！"
  }
 ],
 "D_C08_HINT_M1_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，吳姊姊說，實驗桌有答案。"
  }
 ],
 "D_C08_HINT_M1_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，看看汁的顏色，紅色、綠色各是酸還是鹼？"
  }
 ],
 "D_C08_HINT_M1_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，紅色、綠色，各是酸還是鹼？"
  }
 ],
 "D_C08_HINT_M2_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，河岸的石頭邊，還有沒找過的地方。"
  }
 ],
 "D_C08_HINT_M2_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，找地上亮亮的點，走過去按 Ⓐ。"
  }
 ],
 "D_C08_HINT_M2_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，找地上亮亮的點，走過去按Ⓐ。"
  }
 ],
 "D_C08_HINT_M3_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，去駁二，找街頭藝人阿凱說話。"
  }
 ],
 "D_C08_HINT_M3_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，題目讀兩次，先找三條邊的長度。"
  }
 ],
 "D_C08_HINT_M3_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，題目讀兩次，先找三條邊的長度。"
  }
 ],
 "D_C08_HINT_M4_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，線索到齊了，去跟阿哲一起推理。"
  }
 ],
 "D_C08_HINT_M4_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，四個身分一個一個拿來，和線索比比看。"
  }
 ],
 "D_C08_HINT_M4_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，四個身分一個一個拿來，和線索比比看。"
  }
 ],
 "D_C08_HINT_M5_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，隧道裡，還有機關沒解開。"
  }
 ],
 "D_C08_HINT_M5_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，打開偵探筆記，看看現在要做哪一步。"
  }
 ],
 "D_C08_HINT_M5_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，說明板寫著規則，先看清楚再排。"
  }
 ],
 "D_C08_HINT_M6_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，紙條說：傍晚，西子灣的海邊見。"
  }
 ],
 "D_C08_HINT_M6_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，穿過西子灣隧道，就是海邊。"
  }
 ],
 "D_C08_HINT_M6_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，穿過西子灣隧道，就是海邊。"
  }
 ],
 "D_C08_HINT_BOSS_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，志工伯伯說，科學家會寫紀錄。"
  }
 ],
 "D_C08_HINT_BOSS_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，請他給大家看紀錄本。"
  }
 ],
 "D_C08_HINT_S5_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，濛濛山雨抱走了雨量筒，它在山路上。"
  }
 ],
 "D_C08_HINT_S5_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，打倒它，找齊 3 個，再回去找魯凱族大哥。"
  }
 ],
 "D_C08_HINT_S7_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，寫了字的紙被風吹散了。"
  }
 ],
 "D_C08_HINT_S7_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，敬字亭附近還有亮亮的紙。"
  }
 ],
 "D_C08_HINT_S9_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，阿公說，紅葉在老獵徑上。"
  }
 ],
 "D_C08_HINT_S9_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，小溪邊、大石頭旁都找找看。"
  }
 ],
 "D_C08_HINT_S10_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，小雞膽子小，喜歡躲起來。"
  }
 ],
 "D_C08_HINT_S10_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，暗暗的路底和柴堆後面看看。"
  }
 ],
 "D_C08_HINT_CARD_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，台灣第一座孔子廟，在哪一座老城市？"
  }
 ],
 "D_C08_HINT_CARD_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，從高雄往北，一座很老很老的城市。"
  }
 ],
 "D_C08_HINT_PH_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，牆上的顏色表，寫著什麼顏色是什麼性質。"
  }
 ],
 "D_C08_HINT_PH_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，先想想綠色和紅色，各是哪一種性質。"
  }
 ],
 "D_C08_HINT_GDA_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，可以回去再看一次牆，牆不會跑掉。"
  }
 ],
 "D_C08_HINT_GDA_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，先記第 1 張：是尖的，還是扁的？"
  }
 ],
 "D_C08_HINT_CRANE_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，吊車把貨櫃疊起來擋路了。"
  }
 ],
 "D_C08_HINT_CRANE_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，吊車停下來，吊臂就會放下。"
  }
 ],
 "D_C08_HINT_GDB_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，說明板說：轉個方向、翻面也算一樣。"
  }
 ],
 "D_C08_HINT_GDB_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，先記第 1 張：它有什麼特別的角？"
  }
 ],
 "D_C08_HINT_GDC_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，文字牌在西廳的牆上，可以回去看。"
  }
 ],
 "D_C08_HINT_GDC_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，先看牌上哪幾條邊一樣長，再看角。"
  }
 ],
 "D_C08_HINT_GDC_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，翻牌停在四組字，和文字牌對得起來。"
  }
 ],
 "D_C08_HINT_GN1_HOUSE_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，阿公說，落葉疊起來就變成了房子。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "葉子的形狀，要和地上的線一樣喔。"
  }
 ],
 "D_C08_HINT_GN1_HOUSE_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "先把最大片的葉子放在屋頂。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "想想真的房子，牆和門在哪裡？"
  }
 ],
 "D_C08_HINT_GN2_BOX_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，阿伯說，太陽是聽了公雞的話才出來的。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "要讓公雞站到最高的石台上。"
  }
 ],
 "D_C08_HINT_GN2_BOX_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "木箱要一階一階排，公雞才跳得上去。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "數數看，每個箱子刻了幾道線？"
  }
 ],
 "D_C08_HINT_GN2_DARK_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，公雞叫了，太陽出來了！"
  }
 ],
 "D_C08_HINT_GN2_DARK_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "跟著石縫亮起來的那邊走。"
  }
 ],
 "D_C08_CARD_G01_PIER2": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "駁二在高雄鹽埕區的港邊，現在由高雄市政府文化局經營，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "是大家看展覽、看表演的地方。"
  }
 ],
 "D_C08_CARD_G01_SUGAR": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "這些港邊倉庫，以前放的是魚粉和砂糖，供應港口的生意。"
  }
 ],
 "D_C08_CARD_G01_NUMBER": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "駁二的倉庫用號碼來叫，像 7 號、8 號、9 號倉庫，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "找路的時候看牆上的大數字。"
  }
 ],
 "D_C08_CARD_G02_CONSULATE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "1879 年完工的紅磚洋樓。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "山下的辦公室有一排排拱門，叫做拱廊。"
  }
 ],
 "D_C08_CARD_G02_BRICK": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "山上官邸的紅磚是從廈門運來的，屋簷下的落水管做成竹子的樣子。"
  }
 ],
 "D_C08_CARD_G02_OPEN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "領事館園區每個星期三休館整理古蹟，其他天都開放。"
  }
 ],
 "D_C08_CARD_G02_FERRY": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "「旗鼓航線」的渡輪連接哈瑪星和旗津，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "是旗津居民每天坐的交通船，也載遊客去吃海鮮、逛老街。"
  }
 ],
 "D_C08_CARD_G03_SUNSET": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "西子灣的夕陽是高雄八景之一，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "太陽沉進海裡時，海和天空連成一片。"
  }
 ],
 "D_C08_CARD_G03_ROCK": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "西子灣也以天然的礁石出名，海浪一直拍打岩石。"
  }
 ],
 "D_C08_CARD_G03_QIJIN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "西子灣的南邊就是旗津半島，晚上可以看到漁船的燈點在海面上。"
  }
 ],
 "D_C08_CARD_G03_SAFE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "海浪大的時候不要靠近消波塊和石堤邊，看海要站在安全的地方。"
  }
 ],
 "D_C08_CARD_G04_NSTM": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "科工館在高雄三民區，早上 9 點開到下午 5 點；"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "星期一、除夕和大年初一休館。"
  }
 ],
 "D_C08_CARD_G04_HOPE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "交叉分子束儀器在 2023 年 6 月被指定為國寶，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "是台灣第一件「科技文物」國寶。"
  }
 ],
 "D_C08_CARD_G04_FONGYI": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "以前讀書人念書的書院，現在開放參觀。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "星期一休館，假日開到傍晚。"
  }
 ],
 "D_C08_CARD_G04_RECORD": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "做實驗要寫下日期、做法和結果，再簽上名字。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "這樣別人也能照著再做一次。"
  }
 ],
 "D_C08_CARD_G05_JINGZI": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "用磚頭蓋的六角形三層塔，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "從清朝乾隆年間就有了，是直轄市定古蹟。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "以前的人把寫了字的紙收來這裡。"
  }
 ],
 "D_C08_CARD_G05_UMBRELLA": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "油紙傘念起來像「有子」，在客家文化裡象徵多子多孫。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "美濃有好幾代做紙傘的師傅。"
  }
 ],
 "D_C08_CARD_G05_HAKKA": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "客家話說「恁早」，就是早上見面時的問候，意思和「早安」一樣。"
  }
 ],
 "D_C08_CARD_G06_HLAALUA": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "拉阿魯哇族主要住在高雄桃源區的高中里、桃源里，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "和那瑪夏區的瑪雅里。"
  }
 ],
 "D_C08_CARD_G06_SHELL": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "聖貝祭是拉阿魯哇族很重要的祭典，大家感謝貝神、祈求平安。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "祭典有很多規矩，小孩子不可以進入祭場。"
  }
 ],
 "D_C08_CARD_G06_RUKAI": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "茂林的多納、萬山、茂林部落，合起來叫「下三社」。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "三個部落說的話不太一樣，和別的魯凱族也不同。"
  }
 ],
 "D_C08_CARD_G06_BLACKRICE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "多納部落很重視黑米祭，會感謝神明、慶祝豐收。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "我們在場外看就好，不打擾族人。"
  }
 ],
 "D_C08_CARD_G06_RESPECT": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "有些祭典、衣服和歌，是族人共同擁有的文化，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "要經過族人同意才能使用。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "我們欣賞、不隨便模仿。"
  }
 ],
 "D_C08_CARD_GI3_BEAM": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "科學家讓兩道很細很細的分子「水柱」交叉相撞，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "再看它們撞完往哪裡飛，就能知道化學反應是怎麼發生的。"
  }
 ],
 "D_C08_CARD_GI1_CRANE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "港口的大吊車，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "可以把貨櫃從船上吊下來。"
  }
 ],
 "D_C08_CARD_GI2_WAREHOUSE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "很多舊倉庫換了新用法，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "變成看展覽、開商店的地方。"
  }
 ],
 "D_C08_CARD_GI3_HOPENAME": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "交叉分子束儀器，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "有一個英文小名，叫做 HOPE。"
  }
 ],
 "D_C08_RELIC_C08_HOPE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "這是李遠哲設計的第一台交叉分子束儀器。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "科學家讓兩道分子交叉相撞，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "看它們怎麼飛，研究化學反應。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "李遠哲靠這類實驗，得到諾貝爾化學獎。"
  }
 ],
 "D_C08_RELIC_NOTE": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "這台機器讓兩道看不見的分子交叉相撞。"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "看它們撞完往哪裡飛，就知道反應怎麼發生。"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "它比一輛車還重。"
  },
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "附註：我只有看，沒有按任何按鈕。"
  }
 ],
 "D_C08_STORY_KANAKANAVU_1": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "卡那卡那富族的老人家這樣說："
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "很久以前，山裡只住著一對母子，好孤單。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "家旁邊有一棵枷檀樹，葉子紅紅的。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "兒子踢了枷檀樹，紅葉落下，變成一間間房子。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "兒子再踢一次，紅葉變成了好多人。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "有了房子，也有了鄰居，部落就這樣開始了。"
  }
 ],
 "D_C08_STORY_HLAALUA_1": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "拉阿魯哇族的老人家這樣說："
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "很久以前，天上有兩個太陽，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "田裡的東西都長不好。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "一位勇士射下了一個太陽。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "剩下的太陽嚇得躲起來，天地一片黑。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "公雞站到高高的地方，大聲叫太陽。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "公雞和太陽說好：我每天叫你，你就出來。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "從那天起，公雞一叫，太陽就升起來了。"
  }
 ],
 "D_C08_CARD_SUNS": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "很多族都有「天上有兩個太陽」的故事。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "布農族說：勇士射傷了一個太陽，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "受傷的太陽變成了月亮。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "拉阿魯哇族說：射下一個太陽以後，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "剩下的太陽躲起來，是公雞把它叫出來。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "同一個題目，每一族都有自己的說法，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "每一種都很珍貴。"
  }
 ]
};
window.SPEAKERS_C08_CONTENT = {
 "c08_scientist": "白袍科學家",
 "bonbon": "碰碰原子號",
 "banban": "搬搬號",
 "c08_conservator": "文物保存師",
 "c08_station_staff": "捷運站務員",
 "c08_guild": "公會導師",
 "c08_snack": "名產攤大哥",
 "c08_busker": "街頭藝人阿凱",
 "c08_artist": "外國藝術家",
 "c08_mob_rail": "拍照的大哥哥",
 "c08_mob_grandma": "散步的阿嬤",
 "c08_mob_kid": "小港",
 "c08_bus_driver": "客運司機",
 "c08_mob_cyclist": "騎車的小芸姊姊",
 "c08_consulate_guide": "領事館解說員",
 "c08_tunnel_staff": "隧道巡查員",
 "c08_ferry_staff": "渡輪站阿姨",
 "c08_kite_uncle": "風箏叔叔",
 "c08_lifeguard": "海邊巡守員",
 "c08_sunset_family": "看夕陽的爸爸",
 "c08_museum_volunteer": "志工伯伯",
 "c08_academy_guide": "書院導覽員姊姊",
 "c08_reading_kid": "小書",
 "c08_hakka_granduncle": "美濃阿伯",
 "c08_umbrella_master": "紙傘師傅",
 "c08_tobacco_grandma": "菸樓阿婆",
 "c08_rukai_bro": "魯凱族大哥",
 "c08_hlaalua_sis": "拉阿魯哇族姊姊",
 "c08_kana_kid": "小樹",
 "c08_kana_elder": "小樹的阿公",
 "c08_teacher": "族語老師",
 "c08_inn": "旅店老闆",
 "c08_shop": "道具店姊姊",
 "c08_smith": "武器防具店阿伯",
 "c08_hall_staff": "吳姊姊",
 "c08_hlaalua_uncle": "拉阿魯哇族阿伯",
 "c08_rooster": "公雞"
};
window.QUESTS_C08_CONTENT = {
 "Q4_C08_M1": {
  "title": "空空的展台",
  "giver": "c08_hall_staff",
  "map": "GI3",
  "kind": "help",
  "line": "main",
  "goal": "幫科工館的吳姊姊做酸鹼小實驗，答對 2 題自然。",
  "log_next": "達卡努瓦的小樹，族語卡片被怪風吹走了。駁二的街頭藝人阿凱，也看過奇怪的人。",
  "subject": "自然",
  "units": [],
  "count": 2,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [],
  "requires_cond": {
   "flag": "_dlg:D_C08_ARRIVE"
  },
  "hint": "M1",
  "hint_prefix": "D_C08_HINT_",
  "reward": {
   "exp": 30,
   "gold": 17,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C08_M1A",
  "dialog_end": "D_C08_M1B",
  "draft_spec_steps": "① 跟吳姊姊說話 ② 看照片立牌和借條 ③ 在酸鹼小實驗桌答 2 題",
  "draft_spec_completion": "答對 2 題",
  "draft_spec_items": "借條（記進偵探筆記）",
  "draft_spec_dialogs": [
   "D_C08_M1A",
   "D_C08_M1B"
  ]
 },
 "Q4_C08_M2": {
  "title": "被吹走的族語卡片",
  "giver": "c08_kana_kid",
  "map": "G06",
  "kind": "talk",
  "line": "main",
  "goal": "在達卡努瓦的河岸找回小樹的 3 張族語卡片，再陪他上台。",
  "log_next": "小樹說得好棒！科工館前廣場的志工伯伯，好像也看過怪人。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C08_M1"
  ],
  "hint": "M2",
  "return_to": {
   "npc": "c08_kana_kid",
   "map": "G06"
  },
  "steps": [
   {
    "id": "CARDS",
    "goal": "在達卡努瓦的河岸，找回 3 張族語卡片。",
    "done": {
     "all": [
      {
       "flag": "IT_C08_CARD_1"
      },
      {
       "flag": "IT_C08_CARD_2"
      },
      {
       "flag": "IT_C08_CARD_3"
      }
     ]
    },
    "hint": "M2"
   },
   {
    "id": "RETURN",
    "goal": "把卡片交給小樹，陪他上台。",
    "talk": "c08_kana_kid",
    "hint": "M2R"
   }
  ],
  "hint_prefix": "D_C08_HINT_",
  "reward": {
   "exp": 30,
   "gold": 17,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C08_M2A",
  "dialog_end": "D_C08_M2_STAGE",
  "after": {
   "dialog": "D_C08_M2B"
  },
  "draft_spec_steps": "① 聽小樹說明 ② 撿回 3 張卡片 ③ 交給小樹 ④ 在部落活動廣場的小舞台陪他上台",
  "draft_spec_completion": "播完 D_C08_M2_STAGE",
  "draft_spec_items": "族語卡片 ×3（交回）、海鷗齒輪（物證）",
  "draft_spec_dialogs": [
   "D_C08_M2A",
   "D_C08_CARD_1",
   "D_C08_CARD_2",
   "D_C08_CARD_3",
   "D_C08_M2_STAGE",
   "D_C08_M2B"
  ]
 },
 "Q4_C08_M3": {
  "title": "三角形的舞台架",
  "giver": "c08_busker",
  "map": "G01",
  "kind": "help",
  "line": "main",
  "goal": "幫駁二的街頭藝人阿凱搭舞台架，答對 3 題。",
  "log_next": "科工館前廣場的志工伯伯、鳳儀書院的導覽員姊姊，好像也看過怪人。",
  "subject": "混合",
  "subjects": [
   "數學",
   "數學",
   "社會"
  ],
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C08_M1"
  ],
  "hint": "M3",
  "hint_prefix": "D_C08_HINT_",
  "reward": {
   "exp": 38,
   "gold": 23,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C08_M3A",
  "dialog_end": "D_C08_M3B",
  "draft_spec_steps": "① 阿凱說明（同時取得證人 2 線索）② 答 3 題",
  "draft_spec_completion": "答對 3 題",
  "draft_spec_items": "偵探筆記「三角形小知識」頁",
  "draft_spec_dialogs": [
   "D_C08_M3A",
   "D_C08_M3B"
  ]
 },
 "Q4_C08_M4": {
  "title": "誰是白袍科學家？",
  "giver": "classmate",
  "map": null,
  "kind": "deduce",
  "line": "main",
  "goal": "問三位看過怪人的大人，再和阿哲一起推理。",
  "log_next": "推理完成！西子灣的隧道巡查員說，隧道裡有奇怪的翻牌聲。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C08_M2",
   "Q4_C08_M3"
  ],
  "hint": "M4",
  "clues": [
   "clue_wc_1",
   "clue_wc_2",
   "clue_wc_3"
  ],
  "deduce": {
   "prompt": "咕，穿白袍做實驗的那個人，扮成了什麼人呢？",
   "options": [
    "白袍科學家",
    "醫生",
    "廚師",
    "畫家"
   ],
   "answer": "白袍科學家",
   "dialog_wrong": "D_C08_M4_WRONG"
  },
  "steps": [
   {
    "id": "C1",
    "goal": "問科工館前廣場的志工伯伯。",
    "done": {
     "flag": "clue_wc_1"
    },
    "hint": "M4C1"
   },
   {
    "id": "C2",
    "goal": "問駁二的街頭藝人阿凱。",
    "done": {
     "flag": "clue_wc_2"
    },
    "hint": "M4C2"
   },
   {
    "id": "C3",
    "goal": "問鳳儀書院的導覽員姊姊。",
    "done": {
     "flag": "clue_wc_3"
    },
    "hint": "M4C3"
   },
   {
    "id": "DEDUCE",
    "goal": "和阿哲一起推理。",
    "done": {
     "flag": "_dedok:Q4_C08_M4"
    },
    "hint": "M4"
   }
  ],
  "hint_prefix": "D_C08_HINT_",
  "reward": {
   "exp": 38,
   "gold": 23,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C08_M4A",
  "dialog_end": "D_C08_M4B",
  "draft_spec_steps": "① 問科工館前廣場的志工伯伯 ② 問駁二的阿凱（M3 開頭就會說）③ 問鳳儀書院的導覽員姊姊 ④ 和阿哲推理",
  "draft_spec_completion": "3 條線索＋選對「白袍科學家」（選錯可重選，不扣分）",
  "draft_spec_items": "偵探筆記：變裝身分頁",
  "draft_spec_dialogs": [
   "D_C08_M4A",
   "D_C08_M4B",
   "D_C08_M4_WRONG"
  ]
 },
 "Q4_C08_M5": {
  "title": "隧道裡的圖形記憶",
  "giver": "c08_tunnel_staff",
  "map": "G02",
  "kind": "maze",
  "line": "main",
  "goal": "進西子灣隧道，解開最深處的圖形門，找出怪盜藏的東西。",
  "log_next": "紙條寫著：傍晚，西子灣的海邊見。西子灣的海邊巡守員，傍晚會在海邊。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C08_M4"
  ],
  "hint": "M5",
  "maze": {
   "maps": [
    "GD1",
    "GD2"
   ],
   "done": {
    "flag": "_dlg:D_C08_GD_END"
   }
  },
  "steps": [
   {
    "id": "PH",
    "goal": "讓兩個槽變成對的顏色，打開酸鹼門。",
    "done": {
     "flag": "PZ_C08_PH"
    },
    "hint": "PH"
   },
   {
    "id": "A",
    "goal": "記住牆上的三角形，照順序排好。",
    "done": {
     "flag": "PZ_C08_A"
    },
    "hint": "GDA"
   },
   {
    "id": "B",
    "goal": "到第 2 層，照牆上的順序排好 4 張三角形。",
    "done": {
     "flag": "PZ_C08_B"
    },
    "hint": "GDB"
   },
   {
    "id": "FLIP",
    "goal": "停下守在大門前的記記號。",
    "done": {
     "boss": "c08_m_flipboard"
    },
    "hint": "FLIP"
   },
   {
    "id": "C",
    "goal": "看線索，排好最後的三角形。",
    "done": {
     "flag": "PZ_C08_C"
    },
    "hint": "GDC"
   },
   {
    "id": "END",
    "goal": "走進大門，看看怪盜的工作檯。",
    "done": {
     "flag": "_dlg:D_C08_GD_END"
    },
    "hint": "CAVEEND"
   }
  ],
  "hint_prefix": "D_C08_HINT_",
  "reward": {
   "exp": 54,
   "gold": 30,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C08_M5A",
  "dialog_end": "D_C08_GD_END",
  "dialog_locked": "D_C08_M5L",
  "draft_spec_steps": "① 巡查員打開鐵柵門 ② 讀規則說明牌 ③ 解圖形記憶 A ④ 停下吊吊號 ⑤ 解副機關 ⑥ 解圖形記憶 B ⑦ 停下翻牌機 ⑧ 解主機關圖形記憶 C ⑨ 看怪盜的工作檯 ⑩ 拉開捷徑鐵門",
  "draft_spec_completion": "播完 D_C08_GD_END",
  "draft_spec_items": "碰碰原子號藍圖（物證）、紙條",
  "draft_spec_dialogs": [
   "D_C08_M5L",
   "D_C08_M5A",
   "D_C08_GD_END"
  ]
 },
 "Q4_C08_M6": {
  "title": "海邊的白袍科學家",
  "giver": "c08_lifeguard",
  "map": "G02",
  "kind": "boss",
  "line": "main",
  "goal": "到西子灣隧道另一頭的海邊，和白袍科學家對決。",
  "goal_after": "把交叉分子束儀器送回科工館，交給吳姊姊。",
  "log_next": "第 8 章完成！預告卡指向下一站，偵探筆記可以重看謎題。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C08_M5"
  ],
  "hint": "M6",
  "boss": "b08_scientist",
  "boss_chain": [
   "b08_bonbon"
  ],
  "boss_map": "G03",
  "return_to": {
   "npc": "c08_hall_staff",
   "map": "GI3"
  },
  "steps": [
   {
    "id": "BOSS",
    "goal": "到西子灣海邊，和白袍科學家對決。",
    "done": {
     "boss": "b08_bonbon"
    },
    "hint": "M6"
   },
   {
    "id": "FIND",
    "goal": "往隧道口走，找到搬搬號和儀器。",
    "done": {
     "flag": "_dlg:D_C08_BOSS_ESCAPE"
    },
    "hint": "CART"
   },
   {
    "id": "RETURN",
    "goal": "把儀器送回科工館，交給吳姊姊。",
    "talk": "c08_hall_staff",
    "hint": "M6R"
   }
  ],
  "hint_prefix": "D_C08_HINT_",
  "reward": {
   "exp": 55,
   "gold": 30,
   "item": null,
   "light": null,
   "title": "港都小偵探"
  },
  "dialog_start": "D_C08_M6A",
  "dialog_end": "D_C08_M6B",
  "after": {
   "dialog": "D_C08_CARD_TEXT",
   "then": "D_C08_CARD_NEXT"
  },
  "draft_spec_steps": "① 巡守員說「北口海邊有穿白袍的人」→ G03 開放 ② 到 G03 和白袍科學家對決 ③ 面具被吹掉（演出）④ 找到搬搬號和儀器 ⑤ 事件傳送到科工館展示廳，交給吳姊姊",
  "draft_spec_completion": "第 ⑤ 步對話播完",
  "draft_spec_items": "交叉分子束儀器（搬搬號載著）、預告卡、文物守護章、稱號「港都小偵探」",
  "draft_spec_dialogs": [
   "D_C08_M6A",
   "D_C08_M6B",
   "D_C08_CARD_NEXT"
  ]
 },
 "Q4_C08_S1": {
  "title": "醋和小蘇打",
  "giver": "c08_tobacco_grandma",
  "map": "G05",
  "kind": "help",
  "line": "side",
  "goal": "聽美濃的菸樓阿婆說醋和小蘇打，答對 3 題自然。",
  "subject": "自然",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C08_M1"
  ],
  "hint_prefix": "D_C08_HINT_",
  "reward": {
   "exp": 20,
   "gold": 12,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C08_S1A",
  "dialog_end": "D_C08_S1B",
  "draft_spec_steps": "阿婆用醋擦窗戶、用小蘇打洗鍋子，問大家哪個是酸的、哪個是鹼的、怎麼用紫色高麗菜汁分辨",
  "draft_spec_completion": "答對 3 題",
  "draft_spec_items": "—",
  "draft_spec_dialogs": [
   "D_C08_S1A",
   "D_C08_S1B"
  ]
 },
 "Q4_C08_S2": {
  "title": "書院裡的讀書聲",
  "giver": "c08_reading_kid",
  "map": "GI4",
  "kind": "help",
  "line": "side",
  "goal": "陪鳳儀書院的小書讀課文，答對 3 題國語。",
  "subject": "國語",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C08_M1"
  ],
  "hint_prefix": "D_C08_HINT_",
  "reward": {
   "exp": 20,
   "gold": 12,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C08_S2A",
  "dialog_end": "D_C08_S2B",
  "draft_spec_steps": "小書在鳳儀書院講堂讀課文，請{name}一起讀、一起想",
  "draft_spec_completion": "答對 3 題",
  "draft_spec_items": "—",
  "draft_spec_dialogs": [
   "D_C08_S2A",
   "D_C08_S2B"
  ]
 },
 "Q4_C08_S3": {
  "title": "一模一樣的風箏",
  "giver": "c08_kite_uncle",
  "map": "G02",
  "kind": "help",
  "line": "side",
  "goal": "幫旗津的風箏叔叔做風箏，答對 3 題數學。",
  "subject": "數學",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C08_M1"
  ],
  "hint_prefix": "D_C08_HINT_",
  "reward": {
   "exp": 20,
   "gold": 12,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C08_S3A",
  "dialog_end": "D_C08_S3B",
  "draft_spec_steps": "叔叔要做兩只一模一樣的三角形風箏，要量邊、量角，看兩片是不是能完全疊在一起",
  "draft_spec_completion": "答對 3 題",
  "draft_spec_items": "—",
  "draft_spec_dialogs": [
   "D_C08_S3A",
   "D_C08_S3B"
  ]
 },
 "Q4_C08_S4": {
  "title": "What Are These?",
  "giver": "c08_artist",
  "map": "G01",
  "kind": "help",
  "line": "side",
  "goal": "陪駁二的外國藝術家說英文，答對 3 題英語。",
  "subject": "英語",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C08_M1"
  ],
  "hint_prefix": "D_C08_HINT_",
  "reward": {
   "exp": 20,
   "gold": 12,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C08_S4A",
  "dialog_end": "D_C08_S4B",
  "draft_spec_steps": "外國藝術家在倉庫前擺出作品，用英文問大家「What are these?」",
  "draft_spec_completion": "答對 3 題",
  "draft_spec_items": "—",
  "draft_spec_dialogs": [
   "D_C08_S4A",
   "D_C08_S4B"
  ]
 },
 "Q4_C08_S5": {
  "title": "被沖走的雨量筒",
  "giver": "c08_rukai_bro",
  "map": "G06",
  "kind": "hunt",
  "line": "side",
  "goal": "打倒濛濛山雨，找回魯凱族大哥的 3 個雨量筒。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": {
   "item": "c08_rain_cup",
   "n": 3,
   "monster": "c08_hillrain",
   "map": "G06"
  },
  "requires": [
   "Q4_C08_M1"
  ],
  "hint": "S5",
  "hint_prefix": "D_C08_HINT_",
  "reward": {
   "exp": 24,
   "gold": 9,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C08_S5A",
  "dialog_end": "D_C08_S5B",
  "after": {
   "dialog": "D_C08_S5_GATHER"
  },
  "draft_spec_steps": "大哥是部落步道志工，一陣山雨怪把步道邊的雨量筒沖走了 → 交回 → 大哥邀大家在活動廣場外面，看族人分享收成的熱鬧（黑米祭場外，不寫月份）",
  "draft_spec_completion": "交回 3 個",
  "draft_spec_items": "雨量筒 ×3（交回）",
  "draft_spec_dialogs": [
   "D_C08_S5A",
   "D_C08_S5B",
   "D_C08_S5_GATHER"
  ]
 },
 "Q4_C08_S6": {
  "title": "每個名字都有故事",
  "giver": "c08_hlaalua_sis",
  "map": "G06",
  "kind": "help",
  "line": "side",
  "goal": "幫桃源的拉阿魯哇族姊姊做看板，答對 3 題社會。",
  "subject": "社會",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C08_M1"
  ],
  "hint_prefix": "D_C08_HINT_",
  "reward": {
   "exp": 20,
   "gold": 12,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C08_S6A",
  "dialog_end": "D_C08_S6B",
  "draft_spec_steps": "姊姊在休息站做「名字的故事」小看板：人名、地名、路名背後都有故事，不同語言叫同一個地方，名字也會不一樣",
  "draft_spec_completion": "答對 3 題",
  "draft_spec_items": "—",
  "draft_spec_dialogs": [
   "D_C08_S6A",
   "D_C08_S6B"
  ]
 },
 "Q4_C08_S8": {
  "title": "紙傘的骨架",
  "giver": "c08_umbrella_master",
  "map": "G05",
  "kind": "help",
  "line": "side",
  "goal": "聽美濃的紙傘師傅說傘骨，答對 3 題數學。",
  "subject": "數學",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C08_M1"
  ],
  "hint_prefix": "D_C08_HINT_",
  "reward": {
   "exp": 20,
   "gold": 12,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C08_S8A",
  "dialog_end": "D_C08_S8B",
  "draft_spec_steps": "師傅示範：紙傘打開後，傘面被傘骨分成一片一片，每一片都像三角形",
  "draft_spec_completion": "答對 3 題",
  "draft_spec_items": "—",
  "draft_spec_dialogs": [
   "D_C08_S8A",
   "D_C08_S8B"
  ]
 },
 "Q4_C08_S7": {
  "title": "敬惜字紙",
  "giver": "c08_hakka_granduncle",
  "map": "G05",
  "kind": "talk",
  "line": "side",
  "goal": "幫美濃阿伯撿回 5 張寫了字的紙，放進字紙簍。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C08_M1"
  ],
  "hint": "S7",
  "return_to": {
   "npc": "c08_hakka_granduncle",
   "map": "G05"
  },
  "steps": [
   {
    "id": "PAPER",
    "goal": "在美濃找回 5 張寫了字的紙。",
    "done": {
     "all": [
      {
       "flag": "IT_C08_PAPER_1"
      },
      {
       "flag": "IT_C08_PAPER_2"
      },
      {
       "flag": "IT_C08_PAPER_3"
      },
      {
       "flag": "IT_C08_PAPER_4"
      },
      {
       "flag": "IT_C08_PAPER_5"
      }
     ]
    },
    "hint": "S7"
   },
   {
    "id": "RETURN",
    "goal": "告訴美濃阿伯，字紙都撿齊了。",
    "talk": "c08_hakka_granduncle",
    "hint": "S7R"
   }
  ],
  "hint_prefix": "D_C08_HINT_",
  "reward": {
   "exp": 20,
   "gold": 12,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C08_S7A",
  "dialog_end": "D_C08_S7B",
  "draft_spec_steps": "阿伯說以前的人很珍惜寫了字的紙，會收起來，不隨便丟（紙灰怎麼處理先不寫，來源待覆核）",
  "draft_spec_completion": "5 張放進字紙簍",
  "draft_spec_items": "字紙 ×5（放進字紙簍）",
  "draft_spec_dialogs": [
   "D_C08_S7A",
   "D_C08_PAPER",
   "D_C08_S7B"
  ]
 },
 "Q4_C08_S9": {
  "title": "阿公的紅葉",
  "giver": "c08_kana_elder",
  "map": "G06",
  "kind": "talk",
  "line": "side",
  "goal": "到老獵徑，幫小樹的阿公撿 5 片紅葉。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C08_M2"
  ],
  "hint": "S9",
  "return_to": {
   "npc": "c08_kana_elder",
   "map": "GN1"
  },
  "steps": [
   {
    "id": "LEAF",
    "goal": "在老獵徑撿 5 片小紅葉。",
    "done": {
     "all": [
      {
       "flag": "IT_C08_LEAF_1"
      },
      {
       "flag": "IT_C08_LEAF_2"
      },
      {
       "flag": "IT_C08_LEAF_3"
      },
      {
       "flag": "IT_C08_LEAF_4"
      },
      {
       "flag": "IT_C08_LEAF_5"
      }
     ]
    },
    "hint": "S9"
   },
   {
    "id": "RETURN",
    "goal": "回老枷檀樹下，把紅葉交給阿公。",
    "talk": "c08_kana_elder",
    "hint": "S9R"
   }
  ],
  "hint_prefix": "D_C08_HINT_",
  "reward": {
   "exp": 20,
   "gold": 12,
   "item": "c08_leaf_mark",
   "light": null
  },
  "dialog_start": "D_C08_GN_S9_OFFER",
  "dialog_end": "D_C08_GN_S9_DONE",
  "draft_spec_steps": "① 找小樹的阿公 ② 到老獵徑聽故事 ③ 撿 5 片紅葉 ④ 交給阿公",
  "draft_spec_completion": "5 片都撿到，再和阿公說話",
  "draft_spec_items": "小紅葉 ×5（交回）、紅葉書籤",
  "draft_spec_dialogs": [
   "D_C08_GN_S9_OFFER",
   "D_C08_GN_S9_DONE"
  ]
 },
 "Q4_C08_S10": {
  "title": "走丟的小雞",
  "giver": "c08_hlaalua_uncle",
  "map": "GN2",
  "kind": "talk",
  "line": "side",
  "goal": "在老獵徑，幫阿伯找回 3 隻小雞。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [],
  "requires_cond": {
   "flag": "ST_HLAALUA_1"
  },
  "hint": "S10",
  "return_to": {
   "npc": "c08_hlaalua_uncle",
   "map": "GN2"
  },
  "steps": [
   {
    "id": "CHICK",
    "goal": "在山谷裡找回 3 隻小雞。",
    "done": {
     "all": [
      {
       "flag": "IT_C08_CHICK_1"
      },
      {
       "flag": "IT_C08_CHICK_2"
      },
      {
       "flag": "IT_C08_CHICK_3"
      }
     ]
    },
    "hint": "S10"
   },
   {
    "id": "RETURN",
    "goal": "回工寮，把小雞交給阿伯。",
    "talk": "c08_hlaalua_uncle",
    "hint": "S10R"
   }
  ],
  "hint_prefix": "D_C08_HINT_",
  "reward": {
   "exp": 20,
   "gold": 12,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C08_GN_S10_OFFER",
  "dialog_end": "D_C08_GN_S10_DONE",
  "draft_spec_steps": "① 聽阿伯說故事 ② 找回 3 隻小雞 ③ 交給阿伯",
  "draft_spec_completion": "3 隻都找到，再和阿伯說話",
  "draft_spec_items": "小雞 ×3（交回）",
  "draft_spec_dialogs": [
   "D_C08_GN_S10_OFFER",
   "D_C08_GN_S10_DONE"
  ]
 }
};
window.DIALOG_FLAGS_C08_CONTENT = {
 "D_C08_WIT1": "clue_wc_1",
 "D_C08_M3A": "clue_wc_2",
 "D_C08_WIT3": "clue_wc_3",
 "D_C08_GN1_STORY": "ST_KANAKANAVU_1",
 "D_C08_GN2_STORY": "ST_HLAALUA_1"
};
window.DIALOG_MENUS_C08_CONTENT = {
 "D_C08_SIGN_STOP_OPEN": {
  "options": [
   {
    "text": "哈瑪星",
    "to": "G02",
    "tx": 68,
    "ty": 17,
    "when": {
     "any": [
      {
       "active": "Q4_C08_M5"
      },
      {
       "quest": "Q4_C08_M5"
      },
      {
       "active": "Q4_C08_M6"
      },
      {
       "quest": "Q4_C08_M6"
      },
      {
       "active": "Q4_C08_S3"
      },
      {
       "quest": "Q4_C08_S3"
      }
     ]
    }
   },
   {
    "text": "科工館",
    "to": "G04",
    "tx": 6,
    "ty": 15
   },
   {
    "text": "美濃",
    "to": "G05",
    "tx": 6,
    "ty": 22
   },
   {
    "text": "山區",
    "to": "G06",
    "tx": 5,
    "ty": 22
   },
   {
    "text": "先不要"
   }
  ]
 },
 "D_C08_X_STOP_G02": {
  "options": [
   {
    "text": "鹽埕",
    "to": "G01",
    "tx": 21,
    "ty": 15
   },
   {
    "text": "科工館",
    "to": "G04",
    "tx": 6,
    "ty": 15
   },
   {
    "text": "美濃",
    "to": "G05",
    "tx": 6,
    "ty": 22
   },
   {
    "text": "山區",
    "to": "G06",
    "tx": 5,
    "ty": 22
   },
   {
    "text": "先不要"
   }
  ]
 },
 "D_C08_X_STOP_G04": {
  "options": [
   {
    "text": "鹽埕",
    "to": "G01",
    "tx": 21,
    "ty": 15
   },
   {
    "text": "哈瑪星",
    "to": "G02",
    "tx": 68,
    "ty": 17,
    "when": {
     "any": [
      {
       "active": "Q4_C08_M5"
      },
      {
       "quest": "Q4_C08_M5"
      },
      {
       "active": "Q4_C08_M6"
      },
      {
       "quest": "Q4_C08_M6"
      },
      {
       "active": "Q4_C08_S3"
      },
      {
       "quest": "Q4_C08_S3"
      }
     ]
    }
   },
   {
    "text": "美濃",
    "to": "G05",
    "tx": 6,
    "ty": 22
   },
   {
    "text": "山區",
    "to": "G06",
    "tx": 5,
    "ty": 22
   },
   {
    "text": "先不要"
   }
  ]
 },
 "D_C08_X_STOP_G05": {
  "options": [
   {
    "text": "鹽埕",
    "to": "G01",
    "tx": 21,
    "ty": 15
   },
   {
    "text": "哈瑪星",
    "to": "G02",
    "tx": 68,
    "ty": 17,
    "when": {
     "any": [
      {
       "active": "Q4_C08_M5"
      },
      {
       "quest": "Q4_C08_M5"
      },
      {
       "active": "Q4_C08_M6"
      },
      {
       "quest": "Q4_C08_M6"
      },
      {
       "active": "Q4_C08_S3"
      },
      {
       "quest": "Q4_C08_S3"
      }
     ]
    }
   },
   {
    "text": "科工館",
    "to": "G04",
    "tx": 6,
    "ty": 15
   },
   {
    "text": "山區",
    "to": "G06",
    "tx": 5,
    "ty": 22
   },
   {
    "text": "先不要"
   }
  ]
 },
 "D_C08_X_STOP_G06": {
  "options": [
   {
    "text": "鹽埕",
    "to": "G01",
    "tx": 21,
    "ty": 15
   },
   {
    "text": "哈瑪星",
    "to": "G02",
    "tx": 68,
    "ty": 17,
    "when": {
     "any": [
      {
       "active": "Q4_C08_M5"
      },
      {
       "quest": "Q4_C08_M5"
      },
      {
       "active": "Q4_C08_M6"
      },
      {
       "quest": "Q4_C08_M6"
      },
      {
       "active": "Q4_C08_S3"
      },
      {
       "quest": "Q4_C08_S3"
      }
     ]
    }
   },
   {
    "text": "科工館",
    "to": "G04",
    "tx": 6,
    "ty": 15
   },
   {
    "text": "美濃",
    "to": "G05",
    "tx": 6,
    "ty": 22
   },
   {
    "text": "先不要"
   }
  ]
 },
 "D_C08_X_FERRY_GO": {
  "options": [
   {
    "text": "坐渡輪",
    "dialog": "D_C08_FERRY_RIDE",
    "to": "G02",
    "tx": 46,
    "ty": 27
   },
   {
    "text": "先不要"
   }
  ]
 },
 "D_C08_X_FERRY_BACK": {
  "options": [
   {
    "text": "坐渡輪",
    "dialog": "D_C08_FERRY_RIDE",
    "to": "G02",
    "tx": 46,
    "ty": 21
   },
   {
    "text": "先不要"
   }
  ]
 },
 "D_C08_GN1_ELDER_MENU": {
  "options": [
   {
    "text": "交紅葉",
    "dialog": "D_C08_GN_S9_PROGRESS"
   },
   {
    "text": "再聽一次故事",
    "dialog": "D_C08_GN1_STORY"
   },
   {
    "text": "我想先回去",
    "dialog": "D_C08_GN1_BACK",
    "to": "GN1",
    "tx": 43,
    "ty": 38
   },
   {
    "text": "沒事"
   }
  ]
 },
 "D_C08_ELDER_MENU_G06": {
  "options": [
   {
    "text": "再聽一次故事",
    "dialog": "D_C08_GN1_STORY"
   },
   {
    "text": "再見"
   }
  ]
 },
 "D_C08_GN2_UNCLE_MENU": {
  "options": [
   {
    "text": "借公雞",
    "dialog": "D_C08_GN2_LEND",
    "when": {
     "all": [
      {
       "not": {
        "flag": "PZ_C08_GN2_CROW"
       }
      },
      {
       "not": {
        "flag": "_dlg:D_C08_GN2_LEND"
       }
      }
     ]
    }
   },
   {
    "text": "交小雞",
    "dialog": "D_C08_GN_S10_PROGRESS",
    "when": {
     "active": "Q4_C08_S10"
    }
   },
   {
    "text": "再聽一次故事",
    "dialog": "D_C08_GN2_STORY"
   },
   {
    "text": "我想先回去",
    "dialog": "D_C08_GN2_BACK",
    "to": "GN2",
    "tx": 37,
    "ty": 32
   },
   {
    "text": "沒事"
   }
  ]
 }
};
window.ITEM_ON_GET_C08_CONTENT = {};
window.CH08_CONTENT_OVERLAY = {
 "npcs": {
  "G01": {
   "c08_station_staff": {
    "dialog": "D_C08_STATION_IDLE",
    "name": "捷運站務員",
    "dialog_done": {
     "quest": "Q4_C08_M6",
     "dialog": "D_C08_STATION_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "all": [
        {
         "flag": "_dlg:D_C08_ARRIVE"
        },
        {
         "not": {
          "active": "Q4_C08_M1"
         }
        },
        {
         "not": {
          "quest": "Q4_C08_M1"
         }
        }
       ]
      },
      "dialog": "D_C08_STATION_IDLE_M0"
     },
     {
      "when": {
       "quest": "Q4_C08_M6"
      },
      "dialog": "D_C08_STATION_IDLE_END"
     },
     {
      "when": {
       "all": [
        {
         "any": [
          {
           "active": "Q4_C08_M1"
          },
          {
           "quest": "Q4_C08_M1"
          }
         ]
        },
        {
         "not": {
          "quest": "Q4_C08_M6"
         }
        }
       ]
      },
      "dialog": "D_C08_STATION_IDLE"
     }
    ]
   },
   "c08_guild": {
    "dialog": "D_C08_GUILD_IDLE",
    "name": "公會導師",
    "dialog_done": {
     "quest": "Q4_C08_M6",
     "dialog": "D_C08_GUILD_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "quest": "Q4_C08_M6"
      },
      "dialog": "D_C08_GUILD_IDLE_END"
     },
     {
      "when": {
       "not": {
        "quest": "Q4_C08_M6"
       }
      },
      "dialog": "D_C08_GUILD_IDLE"
     }
    ]
   },
   "c08_snack": {
    "dialog": "D_C08_SNACK_IDLE",
    "name": "名產攤大哥"
   },
   "c08_busker": {
    "dialog": "D_C08_BUSKER_IDLE",
    "name": "街頭藝人阿凱",
    "dialog_done": {
     "quest": "Q4_C08_M6",
     "dialog": "D_C08_BUSKER_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "active": "Q4_C08_M3"
      },
      "dialog": "D_C08_BUSKER_WAIT"
     },
     {
      "when": {
       "quest": "Q4_C08_M6"
      },
      "dialog": "D_C08_BUSKER_IDLE_END"
     },
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C08_M3"
        },
        {
         "not": {
          "quest": "Q4_C08_M6"
         }
        }
       ]
      },
      "dialog": "D_C08_BUSKER_IDLE_MID"
     },
     {
      "when": {
       "not": {
        "quest": "Q4_C08_M1"
       }
      },
      "dialog": "D_C08_BUSKER_IDLE"
     }
    ],
    "quest": "Q4_C08_M3",
    "quests": [
     "Q4_C08_M3"
    ]
   },
   "c08_artist": {
    "dialog": "D_C08_ARTIST_IDLE",
    "name": "外國藝術家",
    "dialog_done": {
     "quest": "Q4_C08_M6",
     "dialog": "D_C08_ARTIST_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "quest": "Q4_C08_S4"
      },
      "dialog": "D_C08_ARTIST_IDLE_END"
     },
     {
      "when": {
       "any": [
        {
         "not": {
          "quest": "Q4_C08_M1"
         }
        },
        {
         "active": "Q4_C08_S4"
        }
       ]
      },
      "dialog": "D_C08_ARTIST_IDLE"
     }
    ],
    "quest": "Q4_C08_S4",
    "quests": [
     "Q4_C08_S4"
    ]
   },
   "c08_mob_rail": {
    "dialog": "D_C08_MOB_RAIL",
    "name": "拍照的大哥哥",
    "dialog_done": {
     "quest": "Q4_C08_M6",
     "dialog": "D_C08_MOB_RAIL_END"
    },
    "dialog_rules": [
     {
      "when": {
       "quest": "Q4_C08_M6"
      },
      "dialog": "D_C08_MOB_RAIL_END"
     },
     {
      "when": {
       "not": {
        "quest": "Q4_C08_M6"
       }
      },
      "dialog": "D_C08_MOB_RAIL"
     }
    ]
   },
   "c08_mob_grandma": {
    "dialog": "D_C08_MOB_GRANDMA",
    "name": "散步的阿嬤",
    "dialog_done": {
     "quest": "Q4_C08_M6",
     "dialog": "D_C08_MOB_GRANDMA_END"
    },
    "dialog_rules": [
     {
      "when": {
       "quest": "Q4_C08_M6"
      },
      "dialog": "D_C08_MOB_GRANDMA_END"
     },
     {
      "when": {
       "not": {
        "quest": "Q4_C08_M6"
       }
      },
      "dialog": "D_C08_MOB_GRANDMA"
     }
    ]
   },
   "c08_mob_kid": {
    "dialog": "D_C08_MOB_KID",
    "name": "小港",
    "dialog_done": {
     "quest": "Q4_C08_M6",
     "dialog": "D_C08_MOB_KID_END"
    },
    "dialog_rules": [
     {
      "when": {
       "quest": "Q4_C08_M6"
      },
      "dialog": "D_C08_MOB_KID_END"
     },
     {
      "when": {
       "not": {
        "quest": "Q4_C08_M6"
       }
      },
      "dialog": "D_C08_MOB_KID"
     }
    ]
   },
   "c08_bus_driver": {
    "dialog": "D_C08_BUS_LOCKED",
    "name": "客運司機",
    "dialog_done": {
     "quest": "Q4_C08_M6",
     "dialog": "D_C08_BUS_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "not": {
        "quest": "Q4_C08_M2"
       }
      },
      "dialog": "D_C08_BUS_LOCKED"
     },
     {
      "when": {
       "quest": "Q4_C08_M6"
      },
      "dialog": "D_C08_BUS_IDLE_END"
     },
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C08_M2"
        },
        {
         "not": {
          "quest": "Q4_C08_M6"
         }
        }
       ]
      },
      "dialog": "D_C08_BUS_IDLE"
     }
    ]
   },
   "c08_mob_cyclist": {
    "dialog": "D_C08_MOB_CYCLIST",
    "name": "騎車的小芸姊姊",
    "dialog_done": {
     "quest": "Q4_C08_M6",
     "dialog": "D_C08_MOB_CYCLIST_END"
    },
    "dialog_rules": [
     {
      "when": {
       "quest": "Q4_C08_M6"
      },
      "dialog": "D_C08_MOB_CYCLIST_END"
     },
     {
      "when": {
       "not": {
        "quest": "Q4_C08_M6"
       }
      },
      "dialog": "D_C08_MOB_CYCLIST"
     }
    ]
   }
  },
  "G02": {
   "c08_consulate_guide": {
    "dialog": "D_C08_CONSUL_IDLE",
    "name": "領事館解說員",
    "dialog_done": {
     "quest": "Q4_C08_M6",
     "dialog": "D_C08_CONSUL_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "quest": "Q4_C08_M6"
      },
      "dialog": "D_C08_CONSUL_IDLE_END"
     },
     {
      "when": {
       "not": {
        "quest": "Q4_C08_M6"
       }
      },
      "dialog": "D_C08_CONSUL_IDLE"
     }
    ]
   },
   "c08_tunnel_staff": {
    "dialog": "D_C08_TSTAFF_IDLE",
    "name": "隧道巡查員",
    "dialog_done": {
     "quest": "Q4_C08_M6",
     "dialog": "D_C08_TSTAFF_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "not": {
        "quest": "Q4_C08_M4"
       }
      },
      "dialog": "D_C08_M5L"
     },
     {
      "when": {
       "active": "Q4_C08_M5"
      },
      "dialog": "D_C08_TSTAFF_WAIT"
     },
     {
      "when": {
       "quest": "Q4_C08_M6"
      },
      "dialog": "D_C08_TSTAFF_IDLE_END"
     },
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C08_M5"
        },
        {
         "not": {
          "quest": "Q4_C08_M6"
         }
        }
       ]
      },
      "dialog": "D_C08_TSTAFF_IDLE"
     }
    ],
    "quest": "Q4_C08_M5",
    "quests": [
     "Q4_C08_M5"
    ]
   },
   "c08_lifeguard": {
    "dialog": "D_C08_GUARD_IDLE",
    "name": "海邊巡守員",
    "dialog_done": {
     "quest": "Q4_C08_M6",
     "dialog": "D_C08_GUARD_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "active": "Q4_C08_M6"
      },
      "dialog": "D_C08_GUARD_WAIT"
     },
     {
      "when": {
       "quest": "Q4_C08_M6"
      },
      "dialog": "D_C08_GUARD_IDLE_END"
     },
     {
      "when": {
       "not": {
        "quest": "Q4_C08_M5"
       }
      },
      "dialog": "D_C08_GUARD_IDLE"
     }
    ],
    "quest": "Q4_C08_M6",
    "quests": [
     "Q4_C08_M6"
    ]
   },
   "c08_ferry_staff": {
    "dialog": "D_C08_FERRY_IDLE",
    "dialog_done": {
     "quest": "Q4_C08_M6",
     "dialog": "D_C08_FERRY_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "quest": "Q4_C08_M6"
      },
      "dialog": "D_C08_FERRY_IDLE_END"
     },
     {
      "when": {
       "not": {
        "quest": "Q4_C08_M6"
       }
      },
      "dialog": "D_C08_FERRY_IDLE"
     }
    ]
   },
   "c08_kite_uncle": {
    "dialog": "D_C08_KITE_IDLE",
    "name": "風箏叔叔",
    "dialog_done": {
     "quest": "Q4_C08_M6",
     "dialog": "D_C08_KITE_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "quest": "Q4_C08_S3"
      },
      "dialog": "D_C08_KITE_IDLE_END"
     },
     {
      "when": {
       "any": [
        {
         "not": {
          "quest": "Q4_C08_M1"
         }
        },
        {
         "active": "Q4_C08_S3"
        }
       ]
      },
      "dialog": "D_C08_KITE_IDLE"
     }
    ],
    "quest": "Q4_C08_S3",
    "quests": [
     "Q4_C08_S3"
    ]
   }
  },
  "G03": {
   "c08_sunset_family": {
    "dialog": "D_C08_SUNSET_IDLE",
    "name": "看夕陽的一家人",
    "dialog_done": {
     "quest": "Q4_C08_M6",
     "dialog": "D_C08_G03_AFTER"
    },
    "dialog_rules": [
     {
      "when": {
       "quest": "Q4_C08_M6"
      },
      "dialog": "D_C08_G03_AFTER"
     },
     {
      "when": {
       "not": {
        "quest": "Q4_C08_M6"
       }
      },
      "dialog": "D_C08_SUNSET_IDLE"
     }
    ]
   }
  },
  "G04": {
   "c08_museum_volunteer": {
    "dialog": "D_C08_WIT1",
    "name": "志工伯伯",
    "dialog_done": {
     "quest": "Q4_C08_M6",
     "dialog": "D_C08_VOLUNTEER_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C08_M1"
        },
        {
         "not": {
          "flag": "clue_wc_1"
         }
        }
       ]
      },
      "dialog": "D_C08_WIT1"
     },
     {
      "when": {
       "quest": "Q4_C08_M6"
      },
      "dialog": "D_C08_VOLUNTEER_IDLE_END"
     },
     {
      "when": {
       "all": [
        {
         "flag": "clue_wc_1"
        },
        {
         "not": {
          "quest": "Q4_C08_M6"
         }
        }
       ]
      },
      "dialog": "D_C08_VOLUNTEER_IDLE_MID"
     },
     {
      "when": {
       "not": {
        "quest": "Q4_C08_M1"
       }
      },
      "dialog": "D_C08_VOLUNTEER_IDLE"
     }
    ]
   }
  },
  "G05": {
   "c08_hakka_granduncle": {
    "dialog": "D_C08_HAKKA_IDLE",
    "name": "美濃阿伯",
    "dialog_done": {
     "quest": "Q4_C08_M6",
     "dialog": "D_C08_HAKKA_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "active": "Q4_C08_S7"
      },
      "dialog": "D_C08_S7_WAIT"
     },
     {
      "when": {
       "quest": "Q4_C08_S7"
      },
      "dialog": "D_C08_HAKKA_IDLE_END"
     },
     {
      "when": {
       "not": {
        "quest": "Q4_C08_M1"
       }
      },
      "dialog": "D_C08_HAKKA_IDLE"
     }
    ],
    "quest": "Q4_C08_S7",
    "quests": [
     "Q4_C08_S7"
    ]
   },
   "c08_tobacco_grandma": {
    "dialog": "D_C08_TOBACCO_IDLE",
    "name": "菸樓阿婆",
    "dialog_done": {
     "quest": "Q4_C08_M6",
     "dialog": "D_C08_TOBACCO_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C08_M6"
        },
        {
         "quest": "Q4_C08_S1"
        }
       ]
      },
      "dialog": "D_C08_TOBACCO_IDLE_END"
     },
     {
      "when": {
       "not": {
        "all": [
         {
          "quest": "Q4_C08_M6"
         },
         {
          "quest": "Q4_C08_S1"
         }
        ]
       }
      },
      "dialog": "D_C08_TOBACCO_IDLE"
     }
    ],
    "quest": "Q4_C08_S1",
    "quests": [
     "Q4_C08_S1"
    ]
   },
   "c08_umbrella_master": {
    "dialog": "D_C08_UMB_IDLE",
    "name": "紙傘師傅",
    "dialog_done": {
     "quest": "Q4_C08_M6",
     "dialog": "D_C08_UMB_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "quest": "Q4_C08_S8"
      },
      "dialog": "D_C08_UMB_IDLE_END"
     },
     {
      "when": {
       "any": [
        {
         "not": {
          "quest": "Q4_C08_M1"
         }
        },
        {
         "active": "Q4_C08_S8"
        }
       ]
      },
      "dialog": "D_C08_UMB_IDLE"
     }
    ],
    "quest": "Q4_C08_S8",
    "quests": [
     "Q4_C08_S8"
    ]
   }
  },
  "G06": {
   "c08_kana_kid": {
    "dialog": "D_C08_KANA_IDLE",
    "name": "小樹",
    "dialog_done": {
     "quest": "Q4_C08_M6",
     "dialog": "D_C08_KANA_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "all": [
        {
         "active": "Q4_C08_M2"
        },
        {
         "not": {
          "all": [
           {
            "flag": "IT_C08_CARD_1"
           },
           {
            "flag": "IT_C08_CARD_2"
           },
           {
            "flag": "IT_C08_CARD_3"
           }
          ]
         }
        }
       ]
      },
      "dialog": "D_C08_KANA_WAIT"
     },
     {
      "when": {
       "quest": "Q4_C08_M2"
      },
      "dialog": "D_C08_KANA_IDLE_END"
     },
     {
      "when": {
       "not": {
        "quest": "Q4_C08_M1"
       }
      },
      "dialog": "D_C08_KANA_IDLE"
     }
    ],
    "quest": "Q4_C08_M2",
    "quests": [
     "Q4_C08_M2"
    ]
   },
   "c08_kana_elder": {
    "dialog": "D_C08_ELDER_IDLE",
    "name": "小樹的阿公",
    "dialog_done": {
     "quest": "Q4_C08_M6",
     "dialog": "D_C08_ELDER_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "all": [
        {
         "not": {
          "quest": "Q4_C08_M2"
         }
        },
        {
         "flag": "_dlg:D_C08_ELDER_IDLE"
        },
        {
         "not": {
          "flag": "_dlg:D_C08_GN_LOCK"
         }
        }
       ]
      },
      "dialog": "D_C08_GN_LOCK"
     },
     {
      "when": {
       "all": [
        {
         "active": "Q4_C08_S9"
        },
        {
         "not": {
          "flag": "_dlg:D_C08_GN1_STORY"
         }
        }
       ]
      },
      "dialog": "D_C08_GN1_STORY"
     },
     {
      "when": {
       "all": [
        {
         "active": "Q4_C08_S9"
        },
        {
         "flag": "ST_KANAKANAVU_1"
        }
       ]
      },
      "dialog": "D_C08_GN1_ELDER_MENU"
     },
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C08_S9"
        },
        {
         "not": {
          "flag": "_dlg:D_C08_ELDER_IDLE_END"
         }
        }
       ]
      },
      "dialog": "D_C08_ELDER_IDLE_END"
     },
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C08_S9"
        },
        {
         "flag": "_dlg:D_C08_ELDER_IDLE_END"
        }
       ]
      },
      "dialog": "D_C08_ELDER_MENU_G06"
     },
     {
      "when": {
       "not": {
        "quest": "Q4_C08_M2"
       }
      },
      "dialog": "D_C08_ELDER_IDLE"
     }
    ],
    "quest": "Q4_C08_S9",
    "quests": [
     "Q4_C08_S9"
    ],
    "placements": [
     {
      "when": {
       "active": "Q4_C08_S9"
      },
      "hidden": true
     }
    ]
   },
   "c08_teacher": {
    "dialog": "D_C08_TEACHER_IDLE",
    "name": "族語老師",
    "dialog_done": {
     "quest": "Q4_C08_M6",
     "dialog": "D_C08_TEACHER_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "quest": "Q4_C08_M2"
      },
      "dialog": "D_C08_TEACHER_IDLE_END"
     },
     {
      "when": {
       "not": {
        "quest": "Q4_C08_M2"
       }
      },
      "dialog": "D_C08_TEACHER_IDLE"
     }
    ]
   },
   "c08_hlaalua_sis": {
    "dialog": "D_C08_HLAALUA_IDLE",
    "name": "拉阿魯哇族姊姊",
    "dialog_done": {
     "quest": "Q4_C08_M6",
     "dialog": "D_C08_HLAALUA_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "all": [
        {
         "any": [
          {
           "active": "Q4_C08_S9"
          },
          {
           "quest": "Q4_C08_S9"
          }
         ]
        },
        {
         "not": {
          "flag": "ST_HLAALUA_1"
         }
        },
        {
         "not": {
          "flag": "_dlg:D_C08_GN_SIS_HINT"
         }
        }
       ]
      },
      "dialog": "D_C08_GN_SIS_HINT"
     },
     {
      "when": {
       "quest": "Q4_C08_S6"
      },
      "dialog": "D_C08_HLAALUA_IDLE_END"
     },
     {
      "when": {
       "any": [
        {
         "not": {
          "quest": "Q4_C08_M1"
         }
        },
        {
         "active": "Q4_C08_S6"
        }
       ]
      },
      "dialog": "D_C08_HLAALUA_IDLE"
     }
    ],
    "quest": "Q4_C08_S6",
    "quests": [
     "Q4_C08_S6"
    ]
   },
   "c08_rukai_bro": {
    "dialog": "D_C08_RUKAI_IDLE",
    "name": "魯凱族大哥",
    "dialog_done": {
     "quest": "Q4_C08_M6",
     "dialog": "D_C08_RUKAI_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "all": [
        {
         "active": "Q4_C08_S5"
        }
       ]
      },
      "dialog": "D_C08_S5_WAIT"
     },
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C08_M6"
        },
        {
         "quest": "Q4_C08_S5"
        }
       ]
      },
      "dialog": "D_C08_RUKAI_IDLE_END"
     },
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C08_M1"
        },
        {
         "quest": "Q4_C08_S5"
        }
       ]
      },
      "dialog": "D_C08_RUKAI_IDLE_MID"
     },
     {
      "when": {
       "not": {
        "quest": "Q4_C08_M1"
       }
      },
      "dialog": "D_C08_RUKAI_IDLE"
     }
    ],
    "quest": "Q4_C08_S5",
    "quests": [
     "Q4_C08_S5"
    ]
   }
  },
  "GI1": {
   "c08_inn": {
    "dialog": "D_C08_INN_IDLE",
    "name": "旅店老闆",
    "dialog_done": {
     "quest": "Q4_C08_M6",
     "dialog": "D_C08_INN_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "quest": "Q4_C08_M6"
      },
      "dialog": "D_C08_INN_IDLE_END"
     },
     {
      "when": {
       "not": {
        "quest": "Q4_C08_M6"
       }
      },
      "dialog": "D_C08_INN_IDLE"
     }
    ]
   }
  },
  "GI2": {
   "c08_shop": {
    "dialog": "D_C08_SHOP_IDLE"
   },
   "c08_smith": {
    "dialog": "D_C08_SMITH_IDLE"
   }
  },
  "GI3": {
   "c08_hall_staff": {
    "dialog": "D_C08_HALL_IDLE",
    "name": "吳姊姊",
    "dialog_done": {
     "quest": "Q4_C08_M6",
     "dialog": "D_C08_HALL_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "quest": "Q4_C08_M6"
      },
      "dialog": "D_C08_HALL_IDLE_END"
     },
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C08_M1"
        },
        {
         "not": {
          "quest": "Q4_C08_M6"
         }
        }
       ]
      },
      "dialog": "D_C08_HALL_IDLE"
     }
    ],
    "quest": "Q4_C08_M1",
    "quests": [
     "Q4_C08_M1"
    ]
   }
  },
  "GI4": {
   "c08_academy_guide": {
    "dialog": "D_C08_WIT3",
    "name": "書院導覽員姊姊",
    "dialog_done": {
     "quest": "Q4_C08_M6",
     "dialog": "D_C08_AGUIDE_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C08_M1"
        },
        {
         "not": {
          "flag": "clue_wc_3"
         }
        }
       ]
      },
      "dialog": "D_C08_WIT3"
     },
     {
      "when": {
       "quest": "Q4_C08_M6"
      },
      "dialog": "D_C08_AGUIDE_IDLE_END"
     },
     {
      "when": {
       "all": [
        {
         "flag": "clue_wc_3"
        },
        {
         "not": {
          "quest": "Q4_C08_M6"
         }
        }
       ]
      },
      "dialog": "D_C08_AGUIDE_IDLE_MID"
     },
     {
      "when": {
       "not": {
        "quest": "Q4_C08_M1"
       }
      },
      "dialog": "D_C08_AGUIDE_IDLE"
     }
    ]
   },
   "c08_reading_kid": {
    "dialog": "D_C08_READ_IDLE",
    "name": "小書",
    "dialog_done": {
     "quest": "Q4_C08_M6",
     "dialog": "D_C08_READ_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "quest": "Q4_C08_S2"
      },
      "dialog": "D_C08_READ_IDLE_END"
     },
     {
      "when": {
       "any": [
        {
         "not": {
          "quest": "Q4_C08_M1"
         }
        },
        {
         "active": "Q4_C08_S2"
        }
       ]
      },
      "dialog": "D_C08_READ_IDLE"
     }
    ],
    "quest": "Q4_C08_S2",
    "quests": [
     "Q4_C08_S2"
    ]
   }
  },
  "GN1": {
   "c08_kana_elder": {
    "dialog": "D_C08_ELDER_IDLE",
    "name": "小樹的阿公",
    "dialog_done": {
     "quest": "Q4_C08_M6",
     "dialog": "D_C08_ELDER_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "all": [
        {
         "not": {
          "quest": "Q4_C08_M2"
         }
        },
        {
         "flag": "_dlg:D_C08_ELDER_IDLE"
        },
        {
         "not": {
          "flag": "_dlg:D_C08_GN_LOCK"
         }
        }
       ]
      },
      "dialog": "D_C08_GN_LOCK"
     },
     {
      "when": {
       "all": [
        {
         "active": "Q4_C08_S9"
        },
        {
         "not": {
          "flag": "_dlg:D_C08_GN1_STORY"
         }
        }
       ]
      },
      "dialog": "D_C08_GN1_STORY"
     },
     {
      "when": {
       "all": [
        {
         "active": "Q4_C08_S9"
        },
        {
         "flag": "ST_KANAKANAVU_1"
        }
       ]
      },
      "dialog": "D_C08_GN1_ELDER_MENU"
     },
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C08_S9"
        },
        {
         "not": {
          "flag": "_dlg:D_C08_ELDER_IDLE_END"
         }
        }
       ]
      },
      "dialog": "D_C08_ELDER_IDLE_END"
     },
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C08_S9"
        },
        {
         "flag": "_dlg:D_C08_ELDER_IDLE_END"
        }
       ]
      },
      "dialog": "D_C08_ELDER_MENU_G06"
     },
     {
      "when": {
       "not": {
        "quest": "Q4_C08_M2"
       }
      },
      "dialog": "D_C08_ELDER_IDLE"
     }
    ],
    "quest": "Q4_C08_S9",
    "quests": [
     "Q4_C08_S9"
    ],
    "placements": [
     {
      "when": {
       "not": {
        "active": "Q4_C08_S9"
       }
      },
      "hidden": true
     }
    ]
   }
  },
  "GN2": {
   "c08_hlaalua_uncle": {
    "dialog": "D_C08_GN2_MEET",
    "name": "拉阿魯哇族阿伯",
    "dialog_done": {
     "quest": "Q4_C08_M6",
     "dialog": "D_C08_UNCLE_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "all": [
        {
         "flag": "_dlg:D_C08_GN2_MEET"
        },
        {
         "not": {
          "flag": "_dlg:D_C08_GN2_STORY"
         }
        }
       ]
      },
      "dialog": "D_C08_GN2_STORY"
     },
     {
      "when": {
       "not": {
        "flag": "_dlg:D_C08_GN2_MEET"
       }
      },
      "dialog": "D_C08_GN2_MEET"
     },
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C08_S10"
        },
        {
         "flag": "PZ_C08_GN2_CROW"
        }
       ]
      },
      "dialog": "D_C08_UNCLE_IDLE_END"
     },
     {
      "when": {
       "all": [
        {
         "flag": "ST_HLAALUA_1"
        },
        {
         "any": [
          {
           "active": "Q4_C08_S10"
          },
          {
           "quest": "Q4_C08_S10"
          }
         ]
        }
       ]
      },
      "dialog": "D_C08_GN2_UNCLE_MENU"
     }
    ],
    "quest": "Q4_C08_S10",
    "quests": [
     "Q4_C08_S10"
    ]
   },
   "c08_rooster": {
    "dialog": "D_C08_X_ROOSTER",
    "name": "公雞",
    "placements": [
     {
      "when": {
       "all": [
        {
         "flag": "_dlg:D_C08_GN2_LEND"
        },
        {
         "not": {
          "flag": "PZ_C08_GN2_CROW"
         }
        }
       ]
      },
      "hidden": true
     }
    ]
   }
  }
 },
 "notes": {
  "G01": {
   "21,13": {
    "dialog": "D_C08_SIGN_STOP_LOCKED"
   }
  },
  "G02": {
   "67,15": {
    "dialog": "D_C08_SIGN_STOP_LOCKED"
   }
  },
  "G04": {
   "4,16": {
    "dialog": "D_C08_SIGN_STOP_LOCKED"
   }
  },
  "G05": {
   "14,11": {
    "dialog": "D_C08_SIGN_BASKET"
   },
   "4,21": {
    "dialog": "D_C08_SIGN_STOP_LOCKED"
   },
   "4,14": {
    "dialog": "D_C08_PAPER",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C08_S7"
        }
       },
       {
        "flag": "_dlg:D_C08_PAPER"
       }
      ]
     },
     "dialog": "D_C08_DRAFT_NOTE_G05_4_14"
    }
   },
   "18,15": {
    "dialog": "D_C08_PAPER",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C08_S7"
        }
       },
       {
        "flag": "_dlg:D_C08_PAPER"
       }
      ]
     },
     "dialog": "D_C08_DRAFT_NOTE_G05_18_15"
    }
   },
   "32,14": {
    "dialog": "D_C08_PAPER",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C08_S7"
        }
       },
       {
        "flag": "_dlg:D_C08_PAPER"
       }
      ]
     },
     "dialog": "D_C08_DRAFT_NOTE_G05_32_14"
    }
   },
   "10,24": {
    "dialog": "D_C08_PAPER",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C08_S7"
        }
       },
       {
        "flag": "_dlg:D_C08_PAPER"
       }
      ]
     },
     "dialog": "D_C08_DRAFT_NOTE_G05_10_24"
    }
   },
   "40,23": {
    "dialog": "D_C08_PAPER",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C08_S7"
        }
       },
       {
        "flag": "_dlg:D_C08_PAPER"
       }
      ]
     },
     "dialog": "D_C08_DRAFT_NOTE_G05_40_23"
    }
   }
  },
  "G06": {
   "3,21": {
    "dialog": "D_C08_SIGN_STOP_LOCKED"
   },
   "2,28": {
    "dialog": "D_C08_SIGN_GN1_LOCKED"
   },
   "14,16": {
    "dialog": "D_C08_SIGN_GN2_BACKDOOR_G06"
   },
   "6,29": {
    "dialog": "D_C08_CARD_1",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C08_M2"
        }
       },
       {
        "flag": "_dlg:D_C08_CARD_1"
       }
      ]
     },
     "dialog": "D_C08_DRAFT_NOTE_G06_6_29"
    }
   },
   "14,30": {
    "dialog": "D_C08_CARD_2",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C08_M2"
        }
       },
       {
        "flag": "_dlg:D_C08_CARD_2"
       }
      ]
     },
     "dialog": "D_C08_DRAFT_NOTE_G06_14_30"
    }
   },
   "23,30": {
    "dialog": "D_C08_CARD_3",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C08_M2"
        }
       },
       {
        "flag": "_dlg:D_C08_CARD_3"
       }
      ]
     },
     "dialog": "D_C08_DRAFT_NOTE_G06_23_30"
    }
   }
  },
  "GD1": {
   "25,28": {
    "dialog": "D_C08_GD_SIGN"
   },
   "18,18": {
    "dialog": "D_C08_PH_TABLE"
   },
   "17,13": {
    "dialog": "D_C08_PH_BOTTLES"
   },
   "1,12": {
    "dialog": "D_C08_GD_WALL_A"
   },
   "27,10": {
    "dialog": "D_C08_GD_RULE_A"
   },
   "3,24": {
    "dialog": "D_C08_HIDDEN_CRACK"
   }
  },
  "GD2": {
   "17,15": {
    "dialog": "D_C08_GD_RULE_B"
   },
   "45,12": {
    "dialog": "D_C08_GD_WALL_B"
   },
   "4,3": {
    "dialog": "D_C08_GD_WALL_C"
   },
   "14,2": {
    "dialog": "D_C08_SIGN_FLIPBOARD_SPIN"
   },
   "38,1": {
    "dialog": "D_C08_SIGN_BLUEPRINT"
   },
   "42,8": {
    "dialog": "D_C08_SIGN_GD2_SHORTCUT"
   },
   "43,26": {
    "dialog": "D_C08_HIDDEN_CRACK"
   }
  },
  "GN1": {
   "48,35": {
    "dialog": "D_C08_SIGN_GN1_RULE"
   },
   "13,31": {
    "dialog": "D_C08_GN1_LEAF",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C08_S9"
        }
       },
       {
        "flag": "_dlg:D_C08_GN1_LEAF"
       }
      ]
     },
     "dialog": "D_C08_DRAFT_NOTE_GN1_13_31"
    }
   },
   "1,24": {
    "dialog": "D_C08_GN1_LEAF",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C08_S9"
        }
       },
       {
        "flag": "_dlg:D_C08_GN1_LEAF"
       }
      ]
     },
     "dialog": "D_C08_DRAFT_NOTE_GN1_1_24"
    }
   },
   "47,13": {
    "dialog": "D_C08_GN1_LEAF",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C08_S9"
        }
       },
       {
        "flag": "_dlg:D_C08_GN1_LEAF"
       }
      ]
     },
     "dialog": "D_C08_DRAFT_NOTE_GN1_47_13"
    }
   },
   "51,20": {
    "dialog": "D_C08_GN1_LEAF",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C08_S9"
        }
       },
       {
        "flag": "_dlg:D_C08_GN1_LEAF"
       }
      ]
     },
     "dialog": "D_C08_DRAFT_NOTE_GN1_51_20"
    }
   },
   "18,1": {
    "dialog": "D_C08_GN1_LEAF",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C08_S9"
        }
       },
       {
        "flag": "_dlg:D_C08_GN1_LEAF"
       }
      ]
     },
     "dialog": "D_C08_DRAFT_NOTE_GN1_18_1"
    }
   },
   "8,33": {
    "dialog": "D_C08_SIGN_GN1_DOWN"
   },
   "11,24": {
    "dialog": "D_C08_SIGN_GN1_DOWN"
   },
   "42,29": {
    "dialog": "D_C08_SIGN_GN1_DOWN"
   },
   "40,20": {
    "dialog": "D_C08_SIGN_GN1_DOWN"
   },
   "10,16": {
    "dialog": "D_C08_SIGN_GN1_DOWN"
   },
   "10,11": {
    "dialog": "D_C08_SIGN_GN1_DOWN"
   },
   "39,22": {
    "dialog": "D_C08_SIGN_GN1_PILE"
   },
   "42,24": {
    "dialog": "D_C08_SIGN_GN1_HOUSE"
   },
   "41,27": {
    "dialog": "D_C08_SIGN_GN1_BELL"
   },
   "35,29": {
    "dialog": "D_C08_X_BIGLEAF"
   },
   "41,25": {
    "dialog": "D_C08_X_BIGLEAF"
   },
   "37,29": {
    "dialog": "D_C08_X_BIGLEAF"
   },
   "13,4": {
    "dialog": "D_C08_SIGN_GN1_PILE"
   },
   "20,6": {
    "dialog": "D_C08_SIGN_GN1_HOUSE"
   },
   "19,8": {
    "dialog": "D_C08_SIGN_GN1_BELL"
   },
   "11,7": {
    "dialog": "D_C08_X_BIGLEAF"
   },
   "19,7": {
    "dialog": "D_C08_X_BIGLEAF"
   },
   "11,9": {
    "dialog": "D_C08_X_BIGLEAF"
   },
   "19,9": {
    "dialog": "D_C08_X_BIGLEAF"
   },
   "15,11": {
    "dialog": "D_C08_X_BIGLEAF"
   }
  },
  "GN2": {
   "41,31": {
    "dialog": "D_C08_SIGN_GN2_RULE"
   },
   "7,12": {
    "dialog": "D_C08_SIGN_GN2_STEP"
   },
   "11,33": {
    "dialog": "D_C08_GN2_CHICK",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C08_S10"
        }
       },
       {
        "flag": "_dlg:D_C08_GN2_CHICK"
       }
      ]
     },
     "dialog": "D_C08_DRAFT_NOTE_GN2_11_33"
    }
   },
   "15,14": {
    "dialog": "D_C08_GN2_CHICK",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C08_S10"
        }
       },
       {
        "flag": "_dlg:D_C08_GN2_CHICK"
       }
      ]
     },
     "dialog": "D_C08_DRAFT_NOTE_GN2_15_14"
    }
   },
   "41,12": {
    "dialog": "D_C08_GN2_CHICK",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C08_S10"
        }
       },
       {
        "flag": "_dlg:D_C08_GN2_CHICK"
       }
      ]
     },
     "dialog": "D_C08_DRAFT_NOTE_GN2_41_12"
    }
   },
   "3,2": {
    "dialog": "D_C08_SIGN_GN2_GATE"
   }
  }
 },
 "chests": {
  "G01": {
   "C_G01_P": {
    "joke": "C_C08_JOKE_3"
   }
  },
  "G02": {
   "C_G02_P": {
    "joke": "C_C08_JOKE_2"
   }
  },
  "GD1": {
   "C_GD1_P": {
    "joke": "C_C08_JOKE_1"
   }
  }
 },
 "pushPuzzles": {},
 "triggers": {
  "G01": [
   {
    "id": "TR_C08_ARRIVE",
    "area": [
     11,
     13,
     3,
     3
    ],
    "dialog": "D_C08_ARRIVE",
    "requires": {
     "not": {
      "flag": "_dlg:D_C08_ARRIVE"
     }
    }
   }
  ],
  "G05": [
   {
    "id": "TR_C08_AGU_G05",
    "area": [
     4,
     20,
     4,
     4
    ],
    "dialog": "D_C08_AGU_G05",
    "requires": {
     "all": [
      {
       "not": {
        "flag": "_dlg:D_C08_AGU_G05"
       }
      },
      {
       "not": {
        "flag": "_dlg:D_C08_AGU_G05"
       }
      }
     ]
    }
   },
   {
    "id": "TR_C08_AGU_G05_S",
    "area": [
     29,
     36,
     4,
     2
    ],
    "dialog": "D_C08_AGU_G05",
    "requires": {
     "all": [
      {
       "not": {
        "flag": "_dlg:D_C08_AGU_G05"
       }
      },
      {
       "not": {
        "flag": "_dlg:D_C08_AGU_G05"
       }
      }
     ]
    }
   },
   {
    "id": "TR_C08_AGU_G05_E",
    "area": [
     60,
     17,
     3,
     3
    ],
    "dialog": "D_C08_AGU_G05",
    "requires": {
     "all": [
      {
       "not": {
        "flag": "_dlg:D_C08_AGU_G05"
       }
      },
      {
       "not": {
        "flag": "_dlg:D_C08_AGU_G05"
       }
      }
     ]
    }
   }
  ],
  "G06": [
   {
    "id": "TR_C08_AGU_G06",
    "area": [
     1,
     17,
     3,
     4
    ],
    "dialog": "D_C08_AGU_G06",
    "requires": {
     "all": [
      {
       "not": {
        "flag": "_dlg:D_C08_AGU_G06"
       }
      },
      {
       "not": {
        "flag": "_dlg:D_C08_AGU_G06"
       }
      }
     ]
    }
   },
   {
    "id": "TR_C08_AGU_G06_BUS",
    "area": [
     4,
     21,
     3,
     3
    ],
    "dialog": "D_C08_AGU_G06",
    "requires": {
     "all": [
      {
       "not": {
        "flag": "_dlg:D_C08_AGU_G06"
       }
      },
      {
       "not": {
        "flag": "_dlg:D_C08_AGU_G06"
       }
      }
     ]
    }
   },
   {
    "id": "TR_C08_GN_S9_STAGE",
    "area": [
     18,
     20,
     5,
     4
    ],
    "dialog": "D_C08_GN_S9_STAGE",
    "requires": {
     "all": [
      {
       "quest": "Q4_C08_S9"
      },
      {
       "not": {
        "flag": "_dlg:D_C08_GN_S9_STAGE"
       }
      }
     ]
    }
   }
  ],
  "G03": [
   {
    "id": "TR_C08_G03_EARLY",
    "area": [
     38,
     35,
     5,
     4
    ],
    "dialog": "D_C08_G03_EARLY",
    "requires": {
     "all": [
      {
       "not": {
        "any": [
         {
          "active": "Q4_C08_M6"
         },
         {
          "quest": "Q4_C08_M6"
         }
        ]
       }
      },
      {
       "not": {
        "flag": "_dlg:D_C08_G03_EARLY"
       }
      }
     ]
    }
   },
   {
    "id": "TR_C08_FACE",
    "area": [
     26,
     25,
     4,
     14
    ],
    "dialog": "D_C08_FACE",
    "requires": {
     "all": [
      {
       "boss": "b08_bonbon"
      },
      {
       "not": {
        "flag": "_dlg:D_C08_FACE"
       }
      }
     ]
    }
   },
   {
    "id": "TR_C08_BOSS_ESCAPE",
    "area": [
     26,
     25,
     4,
     14
    ],
    "dialog": "D_C08_BOSS_ESCAPE",
    "requires": {
     "all": [
      {
       "flag": "_dlg:D_C08_FACE"
      },
      {
       "not": {
        "flag": "_dlg:D_C08_BOSS_ESCAPE"
       }
      }
     ]
    },
    "to": "GI3",
    "tx": 15,
    "ty": 10
   }
  ],
  "GD1": [
   {
    "id": "TR_C08_AGU_GD",
    "area": [
     28,
     31,
     4,
     3
    ],
    "dialog": "D_C08_AGU_GD",
    "requires": {
     "not": {
      "flag": "_dlg:D_C08_AGU_GD"
     }
    }
   },
   {
    "id": "TR_C08_GD_CRANE",
    "area": [
     50,
     8,
     8,
     5
    ],
    "dialog": "D_C08_GD_CRANE",
    "requires": {
     "all": [
      {
       "not": {
        "boss": "c08_e_crane"
       }
      },
      {
       "not": {
        "flag": "_dlg:D_C08_GD_CRANE"
       }
      }
     ]
    }
   },
   {
    "id": "TR_C08_GD_CRANE_WIN",
    "area": [
     50,
     8,
     8,
     5
    ],
    "dialog": "D_C08_GD_CRANE_WIN",
    "requires": {
     "all": [
      {
       "boss": "c08_e_crane"
      },
      {
       "not": {
        "flag": "_dlg:D_C08_GD_CRANE_WIN"
       }
      }
     ]
    }
   }
  ],
  "GD2": [
   {
    "id": "TR_C08_GD_END",
    "area": [
     36,
     2,
     5,
     2
    ],
    "dialog": "D_C08_GD_END",
    "requires": {
     "all": [
      {
       "flag": "PZ_C08_C"
      },
      {
       "not": {
        "flag": "_dlg:D_C08_GD_END"
       }
      }
     ]
    }
   }
  ],
  "GN1": [
   {
    "id": "TR_C08_GN1_ARRIVE",
    "area": [
     11,
     33,
     7,
     5
    ],
    "dialog": "D_C08_GN1_ARRIVE",
    "requires": {
     "all": [
      {
       "active": "Q4_C08_S9"
      },
      {
       "not": {
        "flag": "_dlg:D_C08_GN1_ARRIVE"
       }
      }
     ]
    }
   },
   {
    "id": "TR_C08_GN1_STORY",
    "area": [
     11,
     33,
     7,
     5
    ],
    "dialog": "D_C08_GN1_STORY",
    "requires": {
     "all": [
      {
       "flag": "_dlg:D_C08_GN1_ARRIVE"
      },
      {
       "not": {
        "flag": "_dlg:D_C08_GN1_STORY"
       }
      }
     ]
    }
   },
   {
    "id": "TR_C08_GN1_HOUSE2_DONE",
    "area": [
     11,
     6,
     9,
     6
    ],
    "dialog": "D_C08_GN1_HOUSE2_DONE",
    "requires": {
     "all": [
      {
       "flag": "PZ_C08_GN1_HOUSE2"
      },
      {
       "not": {
        "flag": "_dlg:D_C08_GN1_HOUSE2_DONE"
       }
      }
     ]
    }
   }
  ],
  "GN2": [
   {
    "id": "TR_C08_GN2_MEET",
    "area": [
     8,
     25,
     5,
     4
    ],
    "dialog": "D_C08_GN2_MEET",
    "requires": {
     "not": {
      "flag": "_dlg:D_C08_GN2_MEET"
     }
    }
   },
   {
    "id": "TR_C08_GN2_STORY",
    "area": [
     8,
     25,
     5,
     4
    ],
    "dialog": "D_C08_GN2_STORY",
    "requires": {
     "all": [
      {
       "flag": "_dlg:D_C08_GN2_MEET"
      },
      {
       "not": {
        "flag": "_dlg:D_C08_GN2_STORY"
       }
      }
     ]
    }
   },
   {
    "id": "TR_C08_GN2_LEND",
    "area": [
     8,
     25,
     5,
     4
    ],
    "dialog": "D_C08_GN2_LEND",
    "requires": {
     "all": [
      {
       "flag": "_dlg:D_C08_GN2_STORY"
      },
      {
       "not": {
        "flag": "_dlg:D_C08_GN2_LEND"
       }
      }
     ]
    }
   },
   {
    "id": "TR_C08_GN2_AFTER",
    "area": [
     7,
     11,
     5,
     5
    ],
    "dialog": "D_C08_GN2_AFTER",
    "requires": {
     "all": [
      {
       "flag": "PZ_C08_GN2_CROW"
      },
      {
       "not": {
        "flag": "_dlg:D_C08_GN2_AFTER"
       }
      }
     ]
    }
   }
  ]
 }
};
window.DIALOGS_PLACEHOLDER_CH08 = [];
