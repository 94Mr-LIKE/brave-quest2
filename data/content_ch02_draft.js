/*
 * 勇者大冒險II — 第 2 章（新北市）內容草稿：劇本對話 221 段、說話者、委託 15 個、對話旗標，以及疊在白模地圖上的 NPC／告示／寶箱設定
 * 由工具產生（tools/build_ch02_draft.py，讀 content/ch02/*.json；那些檔由 node tools/build_content_import_ch02.js 從細規格匯入），請勿手動修改
 * 除錯專用：不在 index.html 裡；只有 JQ.Content 第 2 章草稿（?debug=1 的 JQ.Game.debug.loadCh02Draft()）會和白模地圖檔一起載入。
 */
window.DIALOGS_C02_CONTENT = {
 "D_C02_ARRIVE": [
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "預告卡說：小火車的終點站叫菁桐！"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "捷運、火車、再換搖搖晃晃的平溪線。"
  },
  {
   "who": "c02_jt_mrt",
   "emotion": "平靜",
   "text": "終點站，菁桐到了。請帶好隨身物品。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕！天快黑了，先找車站的人問問。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "偵探筆記，第 2 章，開始！"
  }
 ],
 "D_C02_M1A": [
  {
   "who": "c02_jt_staff",
   "emotion": "驚訝",
   "text": "你們從台北來？聽說了嗎？"
  },
  {
   "who": "c02_jt_staff",
   "emotion": "擔心",
   "text": "今天早上，板橋的蒸汽火車頭不見了！"
  },
  {
   "who": "c02_jt_staff",
   "emotion": "平靜",
   "text": "昨晚我看到一串發光的燈飛過鐵道。"
  },
  {
   "who": "c02_jt_staff",
   "emotion": "擔心",
   "text": "燈下面吊著一個黑黑的大東西。"
  },
  {
   "who": "hero",
   "emotion": "驚訝",
   "text": "那會不會就是火車頭？"
  },
  {
   "who": "c02_jt_staff",
   "emotion": "平靜",
   "text": "對了，前天有個怪人來問末班車。"
  },
  {
   "who": "c02_jt_staff",
   "emotion": "平靜",
   "text": "他背著一大疊紙和細竹圈，手上沾著墨汁。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "紙、竹圈、墨汁……我記下來了！"
  },
  {
   "who": "c02_jt_staff",
   "emotion": "平靜",
   "text": "這張車票給你們，先去板橋看看吧。"
  }
 ],
 "D_C02_M1B": [
  {
   "who": "c02_loco_guide",
   "emotion": "擔心",
   "text": "我是這裡帶導覽的列車長伯伯。"
  },
  {
   "who": "c02_loco_guide",
   "emotion": "擔心",
   "text": "玻璃屋還在，火車頭卻不見了。"
  },
  {
   "who": "hero",
   "emotion": "驚訝",
   "text": "地上有一張發藍光的卡片！"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「火車頭我借走了，一定會還。」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「我要帶它去看星星。——怪盜夜光鷗」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「附註：它好重，我的發條轉到手好痠。」"
  },
  {
   "who": "agu",
   "emotion": "生氣",
   "text": "咕！又是他！"
  },
  {
   "who": "c02_loco_guide",
   "emotion": "平靜",
   "text": "這是國內第一輛列為古物的蒸汽火車頭。"
  },
  {
   "who": "c02_loco_guide",
   "emotion": "擔心",
   "text": "{name}，拜託你們幫忙找回來。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "看星星……要去天很黑的地方吧？"
  }
 ],
 "D_C02_LOCO_IDLE": [
  {
   "who": "c02_loco_guide",
   "emotion": "擔心",
   "text": "以前小朋友來，我都講火車的故事。"
  },
  {
   "who": "c02_loco_guide",
   "emotion": "擔心",
   "text": "現在只能對著空軌道講了……"
  }
 ],
 "D_C02_LOCO_IDLE_END": [
  {
   "who": "c02_loco_guide",
   "emotion": "開心",
   "text": "嘟嘟！火車頭回家了，要來聽故事嗎？"
  }
 ],
 "D_C02_JTSTAFF_IDLE": [
  {
   "who": "c02_jt_staff",
   "emotion": "平靜",
   "text": "菁桐是平溪線的最後一站喔。"
  },
  {
   "who": "c02_jt_staff",
   "emotion": "平靜",
   "text": "要去板橋、鶯歌，跟我說一聲就好。"
  }
 ],
 "D_C02_JTSTAFF_IDLE_END": [
  {
   "who": "c02_jt_staff",
   "emotion": "開心",
   "text": "昨晚的燈籠，原來是怪盜的機關啊！"
  },
  {
   "who": "c02_jt_staff",
   "emotion": "開心",
   "text": "鐵道又安靜了。謝謝你們。"
  }
 ],
 "D_C02_M2A": [
  {
   "who": "c02_apprentice",
   "emotion": "擔心",
   "text": "嗚……我晾乾的碗，全都歪掉了。"
  },
  {
   "who": "hero",
   "emotion": "擔心",
   "text": "發生什麼事了？"
  },
  {
   "who": "c02_apprentice",
   "emotion": "擔心",
   "text": "一隻發條小天燈在窯場亂飛，撞到架子。"
  },
  {
   "who": "c02_apprentice",
   "emotion": "擔心",
   "text": "明天師傅要考我拉坯，我沒有材料了。"
  },
  {
   "who": "c02_apprentice",
   "emotion": "平靜",
   "text": "黏土被陶土指北針捲走了，要 3 塊。"
  },
  {
   "who": "c02_apprentice",
   "emotion": "平靜",
   "text": "還要老闆娘店裡的釉藥，和我的修坯刀。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "交給我們！{name}打怪，我記筆記！"
  }
 ],
 "D_C02_GLAZE": [
  {
   "who": "c02_yg_owner",
   "emotion": "開心",
   "text": "小陶要考試啦？這罐釉藥拿去。"
  },
  {
   "who": "c02_yg_owner",
   "emotion": "平靜",
   "text": "跟他說，上釉要慢慢來，不要急。"
  }
 ],
 "D_C02_M2B": [
  {
   "who": "c02_apprentice",
   "emotion": "開心",
   "text": "黏土、釉藥、修坯刀，都回來了！"
  },
  {
   "who": "c02_apprentice",
   "emotion": "驚訝",
   "text": "咦？修坯刀的木柄上，多刻了一隻海鷗。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，和借條上的海鷗一樣。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "小陶坐上拉坯機，泥土慢慢轉成一個碗。"
  },
  {
   "who": "c02_potter",
   "emotion": "平靜",
   "text": "嗯，比上次的還要正。"
  },
  {
   "who": "c02_potter",
   "emotion": "開心",
   "text": "歪過一次，才知道怎麼扶正。"
  },
  {
   "who": "c02_apprentice",
   "emotion": "開心",
   "text": "師傅！謝謝你們！碗燒好送你們！"
  }
 ],
 "D_C02_APP_IDLE": [
  {
   "who": "c02_apprentice",
   "emotion": "平靜",
   "text": "拉坯的時候，手要穩，心也要穩。"
  }
 ],
 "D_C02_APP_IDLE_END": [
  {
   "who": "c02_apprentice",
   "emotion": "開心",
   "text": "我通過考試了！下一個要學上釉。"
  }
 ],
 "D_C02_POTTER_IDLE": [
  {
   "who": "c02_potter",
   "emotion": "平靜",
   "text": "做陶急不得。泥土會告訴你答案。"
  }
 ],
 "D_C02_POTTER_IDLE_END": [
  {
   "who": "c02_potter",
   "emotion": "開心",
   "text": "那孩子這次沒放棄，這最重要。"
  }
 ],
 "D_C02_YGOWNER_IDLE": [
  {
   "who": "c02_yg_owner",
   "emotion": "平靜",
   "text": "鶯歌老街走一圈，碗盤杯子都看得到。"
  },
  {
   "who": "c02_yg_owner",
   "emotion": "擔心",
   "text": "最近有怪東西在街上轉，小心喔。"
  }
 ],
 "D_C02_YGOWNER_IDLE_END": [
  {
   "who": "c02_yg_owner",
   "emotion": "開心",
   "text": "小陶的碗，我想擺在店裡給大家看。"
  }
 ],
 "D_C02_M3A": [
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "{name}，我們來當真正的偵探吧！"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "站務員阿伯說：紙、竹圈、墨汁。"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "還要再問兩個人：淡水和九份。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕！紅毛城和昇平戲院，都有人見過他。"
  }
 ],
 "D_C02_WIT2": [
  {
   "who": "c02_fort_guide",
   "emotion": "平靜",
   "text": "歡迎來紅毛城！我是導覽志工。"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "請問您有看到奇怪的人嗎？"
  },
  {
   "who": "c02_fort_guide",
   "emotion": "平靜",
   "text": "有一個人一直問，哪裡的風最小。"
  },
  {
   "who": "c02_fort_guide",
   "emotion": "平靜",
   "text": "他說晚上要讓東西飛上天。"
  },
  {
   "who": "c02_fort_guide",
   "emotion": "平靜",
   "text": "我跟他說，天燈是靠熱空氣飛的。"
  },
  {
   "who": "c02_fort_guide",
   "emotion": "平靜",
   "text": "裡面的空氣變熱、變輕，就會飄上去。"
  },
  {
   "who": "c02_fort_guide",
   "emotion": "驚訝",
   "text": "他卻說：「才不是，是轉發條！」"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "熱空氣……我寫進筆記了！"
  }
 ],
 "D_C02_FORT_IDLE_END": [
  {
   "who": "c02_fort_guide",
   "emotion": "開心",
   "text": "下次來，我帶你們看城堡的紅牆。"
  }
 ],
 "D_C02_WIT3": [
  {
   "who": "c02_theater_aunt",
   "emotion": "平靜",
   "text": "要看戲院啊？昇平戲院是老戲院喔。"
  },
  {
   "who": "c02_theater_aunt",
   "emotion": "驚訝",
   "text": "前幾天有人在門口，寫了好大的字。"
  },
  {
   "who": "c02_theater_aunt",
   "emotion": "平靜",
   "text": "他在紙上寫『願望』兩個大字。"
  },
  {
   "who": "c02_theater_aunt",
   "emotion": "平靜",
   "text": "袖子還被煙燻黑了一點點。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "寫願望的紙……第三條線索！"
  }
 ],
 "D_C02_THEATER_IDLE_END": [
  {
   "who": "c02_theater_aunt",
   "emotion": "開心",
   "text": "那個人原來是怪盜！難怪寫字那麼醜。"
  }
 ],
 "D_C02_M3B": [
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "紙、竹圈、墨汁寫願望、要飛上天。"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "這些東西，可以做成一樣東西……"
  },
  {
   "who": "hero",
   "emotion": "開心",
   "text": "是天燈！怪盜扮成了天燈師傅！"
  },
  {
   "who": "agu",
   "emotion": "開心",
   "text": "咕咕！推理得好，每條線索都用上了。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "放天燈最有名的，就是平溪！"
  }
 ],
 "D_C02_M3_WRONG": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，再看一次筆記。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "竹圈和紙，可以做成什麼呢？"
  }
 ],
 "D_C02_M4L": [
  {
   "who": "c02_miner",
   "emotion": "平靜",
   "text": "礦坑裡很黑，不能隨便進去。"
  },
  {
   "who": "c02_miner",
   "emotion": "平靜",
   "text": "等你們把事情弄清楚，再來找我。"
  }
 ],
 "D_C02_M4A": [
  {
   "who": "c02_miner",
   "emotion": "平靜",
   "text": "囡仔，你們在找天燈師傅？"
  },
  {
   "who": "c02_miner",
   "emotion": "擔心",
   "text": "半夜有一串燈籠，抬著大黑東西進礦坑。"
  },
  {
   "who": "c02_miner",
   "emotion": "平靜",
   "text": "以前我在坑裡推礦車，推了好多年。"
  },
  {
   "who": "c02_miner",
   "emotion": "平靜",
   "text": "礦車要推到對的地方，門才會開。"
  },
  {
   "who": "c02_miner",
   "emotion": "擔心",
   "text": "坑裡很危險，大家要互相照顧喔。"
  },
  {
   "who": "classmate",
   "emotion": "擔心",
   "text": "好、好黑……阿咕，翅膀借我抓一下。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，好啦。{name}走前面，慢慢來。"
  }
 ],
 "D_C02_ND1_ENTER": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "坑道裡沒有小地圖。要記住走過的路。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "礦車只能往推的方向走，撞到牆才停。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "推錯了沒關係，拉一下拉桿就能重來。"
  }
 ],
 "D_C02_ND2_ENTER": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "呼——坑道的燈，一盞一盞被吹暗了。"
  },
  {
   "who": "classmate",
   "emotion": "擔心",
   "text": "好暗……前面好像有什麼在吹風。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，只有一條路。慢慢往前走。"
  }
 ],
 "D_C02_ND2_LIT": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "呼呼號停下來，坑道的燈又亮了。"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "燈一盞一盞亮過去，路就在那裡。"
  }
 ],
 "D_C02_ND2_HALL": [
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "三台礦車，地上有三塊黃框鐵板。"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "出口鐵門上面有三盞燈，都還沒亮。"
  }
 ],
 "D_C02_ND2_PLATES": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "喀啦！三塊壓力板都亮了。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "出口坑道的柵門，慢慢打開了。"
  }
 ],
 "D_C02_ND2_LOCO": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "出口坑道裡，蓋著一大塊黑布。"
  },
  {
   "who": "hero",
   "emotion": "驚訝",
   "text": "黑布下面……是火車頭的大輪子！"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "一串發光的燈籠飛進來，吊起火車頭。"
  },
  {
   "who": "agu",
   "emotion": "驚訝",
   "text": "咕！它們要從出口飛出去了！"
  },
  {
   "who": "classmate",
   "emotion": "擔心",
   "text": "往菁桐的鐵道飛過去了！"
  },
  {
   "who": "hero",
   "emotion": "生氣",
   "text": "快追！拉牆上的拉桿，打開鐵門！"
  }
 ],
 "D_C02_MINER_IDLE": [
  {
   "who": "c02_miner",
   "emotion": "平靜",
   "text": "平溪以前到處都是礦坑，運煤的火車很忙。"
  }
 ],
 "D_C02_MINER_IDLE_END": [
  {
   "who": "c02_miner",
   "emotion": "開心",
   "text": "多謝你！礦車推得比我年輕時還好。"
  }
 ],
 "D_C02_M5A": [
  {
   "who": "c02_jt_staff",
   "emotion": "驚訝",
   "text": "火車頭停在鐵道的盡頭了！"
  },
  {
   "who": "c02_jt_staff",
   "emotion": "擔心",
   "text": "旁邊有個人，在一盞一盞點燈籠。"
  },
  {
   "who": "hero",
   "emotion": "生氣",
   "text": "是天燈師傅！我們去！"
  }
 ],
 "D_C02_M5B": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "隔天，大吊車把火車頭送回板橋。"
  },
  {
   "who": "c02_loco_guide",
   "emotion": "開心",
   "text": "回來了！一個輪子都沒少！"
  },
  {
   "who": "c02_loco_guide",
   "emotion": "開心",
   "text": "謝謝你們。這是大家的火車頭。"
  },
  {
   "who": "hero",
   "emotion": "開心",
   "text": "伯伯，下次也講火車的故事給我們聽。"
  },
  {
   "who": "c02_loco_guide",
   "emotion": "開心",
   "text": "當然！車票剪好了，歡迎再來！"
  }
 ],
 "D_C02_POTTER_GIFT": [
  {
   "who": "c02_apprentice",
   "emotion": "開心",
   "text": "{name}！我的碗燒好了，送你們！"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "好漂亮！可以拿來裝魚丸湯嗎？"
  },
  {
   "who": "agu",
   "emotion": "開心",
   "text": "咕咕！你就只想到吃。"
  }
 ],
 "D_C02_DIRECTOR_CALL": [
  {
   "who": "director",
   "emotion": "開心",
   "text": "{name}，第 2 枚文物守護章，辛苦了！"
  },
  {
   "who": "director",
   "emotion": "平靜",
   "text": "累了就好好休息，安全最重要喔。"
  }
 ],
 "D_C02_S1A": [
  {
   "who": "c02_bq_teacher",
   "emotion": "平靜",
   "text": "我們班剛上完〈飛行夢〉這一課。"
  },
  {
   "who": "c02_bq_teacher",
   "emotion": "擔心",
   "text": "心得貼上布告欄前，幫我看看字詞好嗎？"
  }
 ],
 "D_C02_S1B": [
  {
   "who": "c02_bq_teacher",
   "emotion": "開心",
   "text": "謝謝！你先讀句子，再找字，很仔細。"
  }
 ],
 "D_C02_BQTEACHER_IDLE": [
  {
   "who": "c02_bq_teacher",
   "emotion": "平靜",
   "text": "人一直都想飛，所以發明了好多東西。"
  }
 ],
 "D_C02_BQTEACHER_IDLE_END": [
  {
   "who": "c02_bq_teacher",
   "emotion": "開心",
   "text": "聽說你們追到怪盜了？可以寫成作文喔。"
  }
 ],
 "D_C02_S2A": [
  {
   "who": "c02_shl_guide",
   "emotion": "平靜",
   "text": "十三行的人很久以前會串珠子當飾品。"
  },
  {
   "who": "c02_shl_guide",
   "emotion": "平靜",
   "text": "我要用複製品排教具，幫我算一算好嗎？"
  }
 ],
 "D_C02_S2B": [
  {
   "who": "c02_shl_guide",
   "emotion": "開心",
   "text": "算對了！一串幾顆、幾串，乘起來就好。"
  }
 ],
 "D_C02_SHL_IDLE": [
  {
   "who": "c02_shl_guide",
   "emotion": "平靜",
   "text": "這裡的展品，是從地底下挖出來的喔。"
  }
 ],
 "D_C02_SHL_IDLE_END": [
  {
   "who": "c02_shl_guide",
   "emotion": "開心",
   "text": "找回火車頭，你們也是文物的守護者了。"
  }
 ],
 "D_C02_S3A": [
  {
   "who": "c02_theater_aunt",
   "emotion": "平靜",
   "text": "我想畫九份的地圖給外地朋友。"
  },
  {
   "who": "c02_theater_aunt",
   "emotion": "擔心",
   "text": "哪裡是山、哪裡是平地，幫我想想？"
  }
 ],
 "D_C02_S3B": [
  {
   "who": "c02_theater_aunt",
   "emotion": "開心",
   "text": "原來看等高線就知道高低！謝謝你！"
  }
 ],
 "D_C02_S4A": [
  {
   "who": "c02_moon_kid",
   "emotion": "平靜",
   "text": "我每天晚上都畫月亮。"
  },
  {
   "who": "c02_moon_kid",
   "emotion": "擔心",
   "text": "可是它每天形狀都不一樣，為什麼？"
  }
 ],
 "D_C02_S4B": [
  {
   "who": "c02_moon_kid",
   "emotion": "開心",
   "text": "原來月亮會照順序變！我要繼續畫！"
  }
 ],
 "D_C02_MOONKID_IDLE": [
  {
   "who": "c02_moon_kid",
   "emotion": "平靜",
   "text": "平溪的晚上很黑，月亮看得很清楚。"
  }
 ],
 "D_C02_MOONKID_IDLE_END": [
  {
   "who": "c02_moon_kid",
   "emotion": "開心",
   "text": "今晚的月亮，我畫好了！給你看！"
  }
 ],
 "D_C02_S5A": [
  {
   "who": "c02_rail_kid",
   "emotion": "擔心",
   "text": "我收集的舊火車票，被小天燈吹走了！"
  },
  {
   "who": "c02_rail_kid",
   "emotion": "擔心",
   "text": "一共 3 張，是爺爺留給我的。"
  }
 ],
 "D_C02_S5B": [
  {
   "who": "c02_rail_kid",
   "emotion": "開心",
   "text": "3 張都在！我要好好收進本子裡。"
  }
 ],
 "D_C02_RAILKID_IDLE": [
  {
   "who": "c02_rail_kid",
   "emotion": "開心",
   "text": "我長大要當平溪線的司機！"
  }
 ],
 "D_C02_RAILKID_IDLE_END": [
  {
   "who": "c02_rail_kid",
   "emotion": "開心",
   "text": "蒸汽火車頭耶！我也想去板橋看！"
  }
 ],
 "D_C02_S6A": [
  {
   "who": "c02_ts_tourist",
   "emotion": "擔心",
   "text": "Hello! Can you help me?"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，他好像在找紅毛城。幫幫他吧！"
  }
 ],
 "D_C02_S6B": [
  {
   "who": "c02_ts_tourist",
   "emotion": "開心",
   "text": "Thank you! Bye-bye!"
  }
 ],
 "D_C02_TOURIST_IDLE": [
  {
   "who": "c02_ts_tourist",
   "emotion": "開心",
   "text": "Hello! Nice to meet you."
  }
 ],
 "D_C02_TOURIST_IDLE_END": [
  {
   "who": "c02_ts_tourist",
   "emotion": "開心",
   "text": "I like Tamsui!"
  }
 ],
 "D_C02_S7A": [
  {
   "who": "c02_yl_ranger",
   "emotion": "平靜",
   "text": "我在野柳當解說員。可以幫個忙嗎？"
  },
  {
   "who": "c02_yl_ranger",
   "emotion": "擔心",
   "text": "女王頭、仙女鞋、燭台石的說明牌，"
  },
  {
   "who": "c02_yl_ranger",
   "emotion": "擔心",
   "text": "被海風吹過，幫我看看還在不在。"
  },
  {
   "who": "c02_yl_ranger",
   "emotion": "平靜",
   "text": "記得喔，石頭只能看，不能摸、不能踩。"
  }
 ],
 "D_C02_S7B": [
  {
   "who": "c02_yl_ranger",
   "emotion": "開心",
   "text": "三塊都在！送你一張小解說員貼紙。"
  }
 ],
 "D_C02_YLRANGER_IDLE": [
  {
   "who": "c02_yl_ranger",
   "emotion": "平靜",
   "text": "這些石頭，是海水和風慢慢刻出來的。"
  }
 ],
 "D_C02_YLRANGER_IDLE_END": [
  {
   "who": "c02_yl_ranger",
   "emotion": "開心",
   "text": "女王頭今天也很漂亮。慢慢看喔。"
  }
 ],
 "D_C02_S8A": [
  {
   "who": "c02_yl_photo",
   "emotion": "擔心",
   "text": "一陣怪風，把我的東西全捲走了！"
  },
  {
   "who": "c02_yl_photo",
   "emotion": "擔心",
   "text": "帽子、相機蓋、旅遊地圖，都不見了。"
  }
 ],
 "D_C02_S8B": [
  {
   "who": "c02_yl_photo",
   "emotion": "開心",
   "text": "全都回來了！來，幫你們拍一張！"
  }
 ],
 "D_C02_YLPHOTO_IDLE": [
  {
   "who": "c02_yl_photo",
   "emotion": "平靜",
   "text": "野柳的石頭，每個角度都不一樣。"
  }
 ],
 "D_C02_YLPHOTO_IDLE_END": [
  {
   "who": "c02_yl_photo",
   "emotion": "開心",
   "text": "照片洗出來了！你們笑得好開心。"
  }
 ],
 "D_C02_JTINN_IDLE": [
  {
   "who": "c02_jt_inn",
   "emotion": "平靜",
   "text": "住一晚吧？晚上的菁桐很安靜。"
  }
 ],
 "D_C02_JTINN_IDLE_END": [
  {
   "who": "c02_jt_inn",
   "emotion": "開心",
   "text": "昨晚的燈籠沒了，大家睡得好香。"
  }
 ],
 "D_C02_BQSHOP_IDLE": [
  {
   "who": "c02_bq_shop",
   "emotion": "開心",
   "text": "歡迎光臨！要買什麼？"
  }
 ],
 "D_C02_BQSMITH_IDLE": [
  {
   "who": "c02_bq_smith",
   "emotion": "平靜",
   "text": "要冒險，裝備要選好。看看吧。"
  }
 ],
 "D_C02_BQSNACK_IDLE": [
  {
   "who": "c02_bq_snack",
   "emotion": "開心",
   "text": "新北的名產，吃了有精神喔！"
  }
 ],
 "D_C02_ATAYAL_IDLE": [
  {
   "who": "c02_atayal",
   "emotion": "開心",
   "text": "Lokah su！這是泰雅語的「你好」。"
  },
  {
   "who": "c02_atayal",
   "emotion": "平靜",
   "text": "我在烏來長大，現在在板橋上班。"
  }
 ],
 "D_C02_ATAYAL_IDLE_END": [
  {
   "who": "c02_atayal",
   "emotion": "開心",
   "text": "Lokah su！火車頭回來了，真好。"
  }
 ],
 "D_C02_BQMOB1": [
  {
   "who": "c02_bq_mob1",
   "emotion": "平靜",
   "text": "騎腳踏車經過展示館，玻璃屋空空的。"
  }
 ],
 "D_C02_BQMOB1_END": [
  {
   "who": "c02_bq_mob1",
   "emotion": "開心",
   "text": "火車頭又在玻璃屋裡了，好帥！"
  }
 ],
 "D_C02_BQMOB2": [
  {
   "who": "c02_bq_mob2",
   "emotion": "擔心",
   "text": "火車頭那麼大，怎麼會不見？"
  }
 ],
 "D_C02_BQMOB2_END": [
  {
   "who": "c02_bq_mob2",
   "emotion": "開心",
   "text": "回來就好、回來就好。"
  }
 ],
 "D_C02_FERRY_IDLE": [
  {
   "who": "c02_ferryman",
   "emotion": "平靜",
   "text": "要過河去八里嗎？坐好喔。"
  }
 ],
 "D_C02_TSMOB": [
  {
   "who": "c02_ts_mob",
   "emotion": "開心",
   "text": "淡水的阿給，我一次吃兩個！"
  }
 ],
 "D_C02_TSMOB_END": [
  {
   "who": "c02_ts_mob",
   "emotion": "開心",
   "text": "新聞說火車頭找回來了，是你們嗎？"
  }
 ],
 "D_C02_YGMOB": [
  {
   "who": "c02_yg_mob",
   "emotion": "平靜",
   "text": "我在畫老街的煙囪。很難畫耶。"
  }
 ],
 "D_C02_YGMOB_END": [
  {
   "who": "c02_yg_mob",
   "emotion": "開心",
   "text": "我把你們也畫進去了，看！"
  }
 ],
 "D_C02_USHER_IDLE": [
  {
   "who": "c02_jf_usher",
   "emotion": "平靜",
   "text": "以前這裡演戲、放電影，坐得滿滿的。"
  }
 ],
 "D_C02_USHER_IDLE_END": [
  {
   "who": "c02_jf_usher",
   "emotion": "開心",
   "text": "今天放一部老電影，留下來看吧？"
  }
 ],
 "D_C02_JFMOB": [
  {
   "who": "c02_jf_mob",
   "emotion": "開心",
   "text": "草仔粿剛蒸好，熱熱的喔！"
  }
 ],
 "D_C02_JFMOB_END": [
  {
   "who": "c02_jf_mob",
   "emotion": "開心",
   "text": "小偵探來了！草仔粿多給你一個。"
  }
 ],
 "D_C02_JTMOB": [
  {
   "who": "c02_jt_mob",
   "emotion": "平靜",
   "text": "雞捲剛炸好！晚上的燈籠好嚇人喔。"
  }
 ],
 "D_C02_JTMOB_END": [
  {
   "who": "c02_jt_mob",
   "emotion": "開心",
   "text": "怪燈籠飛走了，雞捲賣得更好了！"
  }
 ],
 "D_C02_ZHE_IDLE": [
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "偵探筆記我每天都寫喔，你可以看。"
  }
 ],
 "D_C02_ZHE_YEHLIU": [
  {
   "who": "classmate",
   "emotion": "擔心",
   "text": "女王頭的脖子好細，會不會斷掉？"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，所以只能看、不能摸。"
  }
 ],
 "D_C02_ZHE_JIUFEN": [
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "九份的樓梯好多！走完要吃肉圓！"
  }
 ],
 "D_C02_ZHE_MINE": [
  {
   "who": "classmate",
   "emotion": "擔心",
   "text": "{name}，礦車的順序，筆記上有寫嗎？"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "牆上的圖，就是提示。"
  }
 ],
 "D_C02_ZHE_BATTLE_START": [
  {
   "who": "classmate",
   "emotion": "擔心",
   "text": "我在後面幫你加油！"
  }
 ],
 "D_C02_ZHE_BATTLE_END": [
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "贏了！我寫進筆記！"
  }
 ],
 "D_C02_HINT_M1_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "站務員阿伯說，板橋的火車頭不見了。"
  }
 ],
 "D_C02_HINT_M1_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "跟站務員說要去板橋，到展示館看看。"
  }
 ],
 "D_C02_HINT_M2_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "小陶要黏土、釉藥和修坯刀。"
  }
 ],
 "D_C02_HINT_M2_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "陶土指北針在鶯歌和淡水，釉藥問老闆娘。"
  }
 ],
 "D_C02_HINT_M2K_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "發條小天燈常在平溪和九份飛。"
  }
 ],
 "D_C02_HINT_M3A_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "阿哲說，淡水有人見過他。"
  }
 ],
 "D_C02_HINT_M3A_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "紅毛城的導覽志工哥哥，就在城堡那一帶。"
  }
 ],
 "D_C02_HINT_M3B_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "阿哲說，九份也有人見過他。"
  }
 ],
 "D_C02_HINT_M3B_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "昇平戲院門口，問問那位阿姨。"
  }
 ],
 "D_C02_HINT_M3C_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "線索：紙、竹圈、墨汁、寫願望、飛上天。"
  }
 ],
 "D_C02_HINT_M3C_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "平溪最有名、會飛上天的是什麼？"
  }
 ],
 "D_C02_HINT_M4A_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "阿公說，燈籠抬著東西進了礦坑。"
  }
 ],
 "D_C02_HINT_M4A_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "礦坑口在菁桐這張地圖上，阿公在附近。"
  }
 ],
 "D_C02_HINT_PZA_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，看板說：站在礦車後面，往前走就會推。"
  }
 ],
 "D_C02_HINT_PZA_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，壓力板在礦車的東邊。你要站到哪一邊呢？"
  }
 ],
 "D_C02_HINT_PZB_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，看板說：礦車只能推，不能拉喔。"
  }
 ],
 "D_C02_HINT_PZB_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，要轉彎時，先繞到礦車的另一面再推。"
  }
 ],
 "D_C02_HINT_PZM_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，三塊黃框鐵板都要壓住。路線圖畫了三條線。"
  }
 ],
 "D_C02_HINT_PZM_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，中間那台擋住路了。推進牆角就拉門口拉桿。"
  }
 ],
 "D_C02_HINT_SW_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，筆記說要往地勢最高、坡最陡的那條。"
  }
 ],
 "D_C02_HINT_SW_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，哪一塊看板寫著「很高，坡很陡」？"
  }
 ],
 "D_C02_HINT_M5_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "火車頭停在菁桐的鐵道盡頭。"
  }
 ],
 "D_C02_HINT_M5_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "火車頭要送回板橋的展示館。"
  }
 ],
 "D_C02_HINT_SIDE_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，再問問委託人，他要找什麼。"
  }
 ],
 "D_C02_HINT_CARD_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "卡片說：常常下雨的港口，叫「雨什麼」。"
  }
 ],
 "D_C02_HINT_CARD_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "新北旁邊有一座常下雨的港口城市。"
  }
 ],
 "D_C02_BQSTATION": [
  {
   "who": "c02_bq_station",
   "emotion": "平靜",
   "text": "板橋站到了。要去哪一站呢？"
  }
 ],
 "D_C02_BQSTATION_END": [
  {
   "who": "c02_bq_station",
   "emotion": "開心",
   "text": "火車頭回來了，好多人來看。要去哪？"
  }
 ],
 "D_C02_TSSTATION": [
  {
   "who": "c02_ts_station",
   "emotion": "平靜",
   "text": "淡水站。要搭車去別的地方嗎？"
  }
 ],
 "D_C02_YGSTATION": [
  {
   "who": "c02_yg_station",
   "emotion": "平靜",
   "text": "鶯歌站喔。老街往南走一下就到。"
  }
 ],
 "D_C02_YGSTATION_END": [
  {
   "who": "c02_yg_station",
   "emotion": "開心",
   "text": "聽說小陶考過了？要搭車嗎？"
  }
 ],
 "D_C02_JFBUS": [
  {
   "who": "c02_jf_bus",
   "emotion": "平靜",
   "text": "公車下山到瑞芳，再轉火車喔。"
  }
 ],
 "D_C02_TSBUS": [
  {
   "who": "c02_ts_bus",
   "emotion": "平靜",
   "text": "這班公車開往野柳，要上車嗎？"
  }
 ],
 "D_C02_TSBUS_END": [
  {
   "who": "c02_ts_bus",
   "emotion": "開心",
   "text": "小偵探！今天也去野柳嗎？"
  }
 ],
 "D_C02_YLBUS": [
  {
   "who": "c02_yl_bus",
   "emotion": "平靜",
   "text": "回淡水的車，要上車嗎？"
  }
 ],
 "D_C02_LOCO_TOUR": [
  {
   "who": "c02_loco_guide",
   "emotion": "開心",
   "text": "嘟嘟！導覽開始，列車長伯伯帶隊。"
  },
  {
   "who": "c02_loco_guide",
   "emotion": "平靜",
   "text": "它叫 D51 型煤水蒸汽火車頭。"
  },
  {
   "who": "c02_loco_guide",
   "emotion": "平靜",
   "text": "後面那節，裝的是煤和水。"
  },
  {
   "who": "c02_loco_guide",
   "emotion": "平靜",
   "text": "以前它負責載貨，最快每小時 85 公里。"
  },
  {
   "who": "c02_loco_guide",
   "emotion": "開心",
   "text": "它是國內第一輛列為古物的蒸汽火車頭。"
  },
  {
   "who": "c02_loco_guide",
   "emotion": "平靜",
   "text": "所以只能看，不能爬上去喔。"
  }
 ],
 "D_C02_MOB_N02B": [
  {
   "who": "c02_mob_n02b",
   "emotion": "平靜",
   "text": "我每天來河邊，看太陽慢慢下山。"
  }
 ],
 "D_C02_MOB_N02B_END": [
  {
   "who": "c02_mob_n02b",
   "emotion": "開心",
   "text": "聽說你們追到怪盜？比夕陽還精彩。"
  }
 ],
 "D_C02_MOB_N02C": [
  {
   "who": "c02_mob_n02c",
   "emotion": "擔心",
   "text": "騎車時有一陣怪風，差點把我吹倒。"
  }
 ],
 "D_C02_MOB_N02C_END": [
  {
   "who": "c02_mob_n02c",
   "emotion": "開心",
   "text": "怪風少了，騎車舒服多了！"
  }
 ],
 "D_C02_MOB_N02D": [
  {
   "who": "c02_mob_n02d",
   "emotion": "平靜",
   "text": "同學們，等一下坐渡輪要排好隊。"
  }
 ],
 "D_C02_MOB_N02D_END": [
  {
   "who": "c02_mob_n02d",
   "emotion": "開心",
   "text": "你們也是小學生？好厲害的偵探！"
  }
 ],
 "D_C02_MOB_N03A": [
  {
   "who": "c02_mob_n03a",
   "emotion": "平靜",
   "text": "茶杯要拿起來摸摸看，才知道好不好。"
  }
 ],
 "D_C02_MOB_N03A_END": [
  {
   "who": "c02_mob_n03a",
   "emotion": "開心",
   "text": "我買到一個好杯子，要泡茶慶祝。"
  }
 ],
 "D_C02_MOB_N03C": [
  {
   "who": "c02_mob_n03c",
   "emotion": "擔心",
   "text": "陶盆很重，小朋友請讓一下喔。"
  }
 ],
 "D_C02_MOB_N03C_END": [
  {
   "who": "c02_mob_n03c",
   "emotion": "開心",
   "text": "怪東西不亂跑了，搬東西安心多了。"
  }
 ],
 "D_C02_MOB_N03D": [
  {
   "who": "c02_mob_n03d",
   "emotion": "擔心",
   "text": "請問廁所在哪裡？我找好久了！"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，問問車站的站務員阿姨吧。"
  }
 ],
 "D_C02_MOB_N03E": [
  {
   "who": "c02_mob_n03e",
   "emotion": "平靜",
   "text": "陶博館裡，可以看到陶瓷的歷史喔。"
  }
 ],
 "D_C02_MOB_N03E_END": [
  {
   "who": "c02_mob_n03e",
   "emotion": "開心",
   "text": "小陶的碗也想拿來展覽呢！"
  }
 ],
 "D_C02_MOB_N03F": [
  {
   "who": "c02_mob_n03f",
   "emotion": "擔心",
   "text": "我捏的小碗，一直歪來歪去……"
  }
 ],
 "D_C02_MOB_N03F_END": [
  {
   "who": "c02_mob_n03f",
   "emotion": "開心",
   "text": "歪過一次就知道怎麼扶正！我學會了！"
  }
 ],
 "D_C02_MOB_N04A": [
  {
   "who": "c02_mob_n04a",
   "emotion": "平靜",
   "text": "竹筒上可以寫願望，掛在這裡。"
  },
  {
   "who": "c02_mob_n04a",
   "emotion": "擔心",
   "text": "昨晚有好多燈籠飛過，好奇怪。"
  }
 ],
 "D_C02_MOB_N04A_END": [
  {
   "who": "c02_mob_n04a",
   "emotion": "開心",
   "text": "我的竹筒寫：希望火車頭平安回家。"
  }
 ],
 "D_C02_MOB_N04C": [
  {
   "who": "c02_mob_n04c",
   "emotion": "平靜",
   "text": "我在等平溪線的小火車經過。"
  }
 ],
 "D_C02_MOB_N04C_END": [
  {
   "who": "c02_mob_n04c",
   "emotion": "開心",
   "text": "我拍到燈籠吊火車頭了！沒人相信。"
  }
 ],
 "D_C02_MOB_N04D": [
  {
   "who": "c02_mob_n04d",
   "emotion": "平靜",
   "text": "以前的煤，就是從這種礦坑運出來的。"
  },
  {
   "who": "c02_mob_n04d",
   "emotion": "擔心",
   "text": "沒有大人帶，不要自己進礦坑喔。"
  }
 ],
 "D_C02_MOB_N04D_END": [
  {
   "who": "c02_mob_n04d",
   "emotion": "開心",
   "text": "阿公說你推礦車很厲害？下次來導覽！"
  }
 ],
 "D_C02_MOB_N05A": [
  {
   "who": "c02_mob_n05a",
   "emotion": "開心",
   "text": "老戲院前面拍照，好有味道！"
  }
 ],
 "D_C02_MOB_N05A_END": [
  {
   "who": "c02_mob_n05a",
   "emotion": "開心",
   "text": "幫我們拍一張好嗎？要笑喔！"
  }
 ],
 "D_C02_MOB_N05B": [
  {
   "who": "c02_mob_n05b",
   "emotion": "平靜",
   "text": "山城的路都是坡，東西要用背的。"
  }
 ],
 "D_C02_MOB_N05C": [
  {
   "who": "c02_mob_n05c",
   "emotion": "平靜",
   "text": "我在畫基隆山，形狀很特別。"
  }
 ],
 "D_C02_MOB_N05C_END": [
  {
   "who": "c02_mob_n05c",
   "emotion": "開心",
   "text": "我把天上的燈籠也畫進去了。"
  }
 ],
 "D_C02_MOB_N05D": [
  {
   "who": "c02_mob_n05d",
   "emotion": "平靜",
   "text": "山上常起霧、下雨，出門要帶傘。"
  }
 ],
 "D_C02_MOB_N05D_END": [
  {
   "who": "c02_mob_n05d",
   "emotion": "開心",
   "text": "今天霧散了，看得到海喔。"
  }
 ],
 "D_C02_MOB_N05E": [
  {
   "who": "c02_mob_n05e",
   "emotion": "平靜",
   "text": "從這裡看出去，就是大海。"
  }
 ],
 "D_C02_MOB_N05E_END": [
  {
   "who": "c02_mob_n05e",
   "emotion": "開心",
   "text": "聽說怪盜往海那邊飛走了？"
  }
 ],
 "D_C02_SIGN_CART_RULE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【推車規則】"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "一、站在礦車後面，往前走就會推。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "二、一次走一格，礦車只能推、不能拉。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "三、礦車壓住黃框鐵板，門就會開。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "四、推不動了？拉門口的拉桿重來。"
  }
 ],
 "D_C02_SIGN_CART_MAP": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【煤車路線圖】三條線，連到三塊鐵板。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "中間那台車在路口，最擋路。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "出口鐵門上的燈：亮幾盞＝壓住幾塊。"
  }
 ],
 "D_C02_SIGN_RESET": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【重來拉桿】拉下去，礦車回到原來的地方。"
  }
 ],
 "D_C02_SIGN_NOTE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【老礦工的筆記】煤礦在高高的山裡。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "運煤的礦車，要往地勢最高、"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "坡最陡的那一條軌道走。"
  }
 ],
 "D_C02_SIGN_PLAIN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【平原】又低又平，大片平平的地。"
  }
 ],
 "D_C02_SIGN_HILL": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【丘陵】小小的高低起伏，坡不太陡。"
  }
 ],
 "D_C02_SIGN_MOUNTAIN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【山地】很高，坡很陡。"
  }
 ],
 "D_C02_SIGN_SWITCH": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【轉轍拉桿】平原・丘陵・山地，選一條軌道。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "（選了以後，那條坑道的柵門會打開。）"
  }
 ],
 "D_C02_GUILD_LOCKED": [
  {
   "who": "c02_guild",
   "emotion": "平靜",
   "text": "這裡是冒險者公會，可以轉職喔。"
  },
  {
   "who": "c02_guild",
   "emotion": "平靜",
   "text": "見習到 Lv10 再來找我吧。"
  }
 ],
 "D_C02_GUILD_MEET": [
  {
   "who": "c02_guild",
   "emotion": "開心",
   "text": "你已經見習 Lv10 了，可以轉職了！"
  },
  {
   "who": "c02_guild",
   "emotion": "平靜",
   "text": "轉成初級職業，不用錢，免費的。"
  }
 ],
 "D_C02_GUILD_INFO": [
  {
   "who": "c02_guild",
   "emotion": "平靜",
   "text": "轉職以後，等級會回到 Lv1。"
  },
  {
   "who": "c02_guild",
   "emotion": "平靜",
   "text": "能力會留下七成，不會全部歸零。"
  },
  {
   "who": "c02_guild",
   "emotion": "擔心",
   "text": "所以剛轉完，會比現在弱一點喔。"
  }
 ],
 "D_C02_GUILD_ADVICE": [
  {
   "who": "c02_guild",
   "emotion": "平靜",
   "text": "可以先追到怪盜，再回來轉。"
  },
  {
   "who": "c02_guild",
   "emotion": "平靜",
   "text": "也可以現在轉，先在附近練一練。"
  },
  {
   "who": "c02_guild",
   "emotion": "平靜",
   "text": "兩種都可以，你自己決定就好。"
  }
 ],
 "D_C02_GUILD_DONE": [
  {
   "who": "c02_guild",
   "emotion": "開心",
   "text": "新的職業，加油！慢慢練就會變強。"
  }
 ],
 "D_C02_GUILD_LV12": [
  {
   "who": "c02_guild",
   "emotion": "平靜",
   "text": "去基隆以前，先在附近練到 Lv12 比較安心喔。"
  }
 ],
 "D_C02_AGU_GUILD": [
  {
   "who": "agu",
   "emotion": "開心",
   "text": "咕！板橋的轉職所，可以轉職了喔。"
  }
 ],
 "D_BOSS_C02_LANTERN_A": [
  {
   "who": "c02_lanternmaster",
   "emotion": "開心",
   "text": "歡迎！來寫願望吧，我幫你送上天。"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "火車頭吊在燈籠下面！天燈怎麼飛的？"
  },
  {
   "who": "c02_lanternmaster",
   "emotion": "開心",
   "text": "當然是轉發條！轉越多，飛越高！"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "不對。天燈是靠裡面的熱空氣。"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "空氣變熱、變輕，才飄上去的。"
  },
  {
   "who": "hero",
   "emotion": "生氣",
   "text": "紅毛城的志工哥哥說過。你是假的！"
  },
  {
   "who": "c02_lanternmaster",
   "emotion": "擔心",
   "text": "我、我的天燈比較特別啦！"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕！答對題目，讓他的燈籠停下來！"
  }
 ],
 "D_BOSS_C02_LANTERN_P2": [
  {
   "who": "c02_lanternmaster",
   "emotion": "生氣",
   "text": "看我的潑墨大法！滿天都是字！"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "墨水擋眼睛，先把題目看清楚！"
  }
 ],
 "D_BOSS_C02_LANTERN_P3": [
  {
   "who": "c02_lanternmaster",
   "emotion": "擔心",
   "text": "紙、紙片怎麼都黏在我臉上……"
  },
  {
   "who": "agu",
   "emotion": "開心",
   "text": "他慌了！再答對幾題！"
  }
 ],
 "D_BOSS_C02_LANTERN_AGAIN": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "天燈師傅還在鐵道盡頭。休息好再來！"
  }
 ],
 "D_BOSS_C02_REVEAL": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "咚！師傅手上的天燈掉在鐵軌上。"
  },
  {
   "who": "hero",
   "emotion": "驚訝",
   "text": "裡面沒有熱空氣，只有發條和螺旋槳！"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "螺旋槳上，刻著一隻海鷗！"
  },
  {
   "who": "hero",
   "emotion": "生氣",
   "text": "你就是怪盜夜光鷗！"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "砰！一陣藍色的煙冒出來……"
  },
  {
   "who": "kaito",
   "emotion": "開心",
   "text": "嘿嘿，又被你看出來了！"
  },
  {
   "who": "kaito",
   "emotion": "開心",
   "text": "火車頭只是借來看星星的！"
  }
 ],
 "D_BOSS_C02_PIAO_A": [
  {
   "who": "kaito",
   "emotion": "開心",
   "text": "下來吧，發條天燈飄飄號！"
  },
  {
   "who": "piaopiao",
   "emotion": "生氣",
   "text": "飄～飄飄～"
  },
  {
   "who": "agu",
   "emotion": "驚訝",
   "text": "好大的燈籠機關！只發光，沒有火。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "答對題目，讓飄飄號停下來！"
  }
 ],
 "D_BOSS_C02_PIAO_P2": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "飄飄號轉起來，燈光一閃一閃！"
  },
  {
   "who": "kaito",
   "emotion": "開心",
   "text": "它的螺旋槳是我最得意的設計！"
  }
 ],
 "D_BOSS_C02_PIAO_P3": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "飄飄號的發條，越轉越慢了。"
  },
  {
   "who": "kaito",
   "emotion": "擔心",
   "text": "等等，你先不要停，火車頭還吊著！"
  }
 ],
 "D_BOSS_C02_PIAO_AGAIN": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "飄飄號還在飛。休息好了再來！"
  }
 ],
 "D_BOSS_C02_PIAO_B": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "飄飄號停下來，掉了一片竹圈。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "燈籠慢慢降，火車頭輕輕停回鐵軌。"
  },
  {
   "who": "kaito",
   "emotion": "擔心",
   "text": "可惡……今天就到這裡！"
  },
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "飄飄號用最後的力氣，把怪盜吊起來——"
  },
  {
   "who": "kaito",
   "emotion": "驚訝",
   "text": "哇啊啊！我、我是故意飛的！"
  },
  {
   "who": "kaito",
   "emotion": "生氣",
   "text": "不、不准笑！我可是很帥的怪盜！"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "怪盜越飛越遠。一張卡片飄了下來。"
  },
  {
   "who": "agu",
   "emotion": "開心",
   "text": "火車頭沒事！輪子一個都沒少！"
  }
 ],
 "D_C02_CARD_NEXT": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「我在一座常常下雨的港口。」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「大家叫它『雨＿』，答案是兩個字，」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「第二個字就是『港』。」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「去港口邊最亮的那個地方找我。」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「附註：我真的是故意飛的。」"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "雨港……我好像在課本上看過！"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，筆記收好，想不出來就問阿咕。"
  }
 ],
 "D_C02_S9A": [
  {
   "who": "c02_atayal",
   "emotion": "擔心",
   "text": "{name}，你們是在找天燈的事嗎？"
  },
  {
   "who": "c02_atayal",
   "emotion": "平靜",
   "text": "昨天晚上，我舅舅打電話給我。"
  },
  {
   "who": "c02_atayal",
   "emotion": "驚訝",
   "text": "他說有一盞天燈，在烏來山上自己轉彎！"
  },
  {
   "who": "c02_atayal",
   "emotion": "擔心",
   "text": "轉了好幾圈，掉進我們家打獵的山裡。"
  },
  {
   "who": "c02_atayal",
   "emotion": "擔心",
   "text": "天燈掉進山裡很危險，舅舅想撿回來。"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "會自己轉彎的天燈？好可疑！"
  },
  {
   "who": "c02_atayal",
   "emotion": "平靜",
   "text": "從板橋車站搭公車，就能到烏來。"
  },
  {
   "who": "c02_atayal",
   "emotion": "開心",
   "text": "我舅舅會在山上的獵寮等你們。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，去烏來找雅婷姊姊的舅舅吧。"
  }
 ],
 "D_C02_S9_WAIT": [
  {
   "who": "c02_atayal",
   "emotion": "平靜",
   "text": "到板橋車站搭公車，就能去烏來喔。"
  }
 ],
 "D_C02_S9_END": [
  {
   "who": "c02_atayal",
   "emotion": "開心",
   "text": "舅舅打電話說，你們很守規矩！"
  },
  {
   "who": "c02_atayal",
   "emotion": "開心",
   "text": "Lokah su！下次再來烏來玩。"
  }
 ],
 "D_C02_WL_BUS": [
  {
   "who": "c02_wl_bus",
   "emotion": "平靜",
   "text": "烏來到了。聽說山上掉了一盞天燈喔。"
  },
  {
   "who": "c02_wl_bus",
   "emotion": "平靜",
   "text": "要回去的話，跟我說要到哪一站。"
  }
 ],
 "D_C02_WL_ARRIVE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "公車沿著溪谷，開進綠綠的山裡。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "路邊有一間木頭和竹子搭的小屋。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，那就是雅婷姊姊說的獵寮吧。"
  }
 ],
 "D_C02_WL_UNCLE_A": [
  {
   "who": "c02_wl_uncle",
   "emotion": "開心",
   "text": "Lokah su！你們就是雅婷說的小偵探？"
  },
  {
   "who": "c02_wl_uncle",
   "emotion": "平靜",
   "text": "天燈昨晚掉下來，夜裡上山太危險。"
  },
  {
   "who": "c02_wl_uncle",
   "emotion": "平靜",
   "text": "所以我等天亮，等你們一起去找。"
  },
  {
   "who": "c02_wl_uncle",
   "emotion": "平靜",
   "text": "這座山，是我們家的老人家打獵的地方。"
  },
  {
   "who": "c02_wl_uncle",
   "emotion": "平靜",
   "text": "我們有祖先留下來的規矩，叫 Gaga。"
  },
  {
   "who": "c02_wl_uncle",
   "emotion": "平靜",
   "text": "進別人的獵場，要先跟主人打招呼。"
  },
  {
   "who": "c02_wl_uncle",
   "emotion": "平靜",
   "text": "不能亂丟東西，也不能亂砍樹。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "那我們先打招呼：舅舅好！"
  },
  {
   "who": "c02_wl_uncle",
   "emotion": "開心",
   "text": "哈哈，好！那我說個故事給你們聽。"
  },
  {
   "who": "c02_wl_uncle",
   "emotion": "神祕",
   "text": "很久以前，森林裡的鳥要比賽。"
  },
  {
   "who": "c02_wl_uncle",
   "emotion": "平靜",
   "text": "誰能推動一塊大石頭，誰就最厲害。"
  },
  {
   "who": "c02_wl_uncle",
   "emotion": "平靜",
   "text": "大鳥一隻一隻上去，用力推、用力推。"
  },
  {
   "who": "c02_wl_uncle",
   "emotion": "擔心",
   "text": "石頭動也不動，大家都累壞了。"
  },
  {
   "who": "c02_wl_uncle",
   "emotion": "平靜",
   "text": "最後輪到一隻小小的鳥，叫做希利克。"
  },
  {
   "who": "c02_wl_uncle",
   "emotion": "平靜",
   "text": "大家都笑牠：「你那麼小，怎麼可能？」"
  },
  {
   "who": "c02_wl_uncle",
   "emotion": "神祕",
   "text": "希利克飛到石頭旁邊，輕輕一推……"
  },
  {
   "who": "c02_wl_uncle",
   "emotion": "驚訝",
   "text": "轟隆隆！大石頭滾下了山谷！"
  },
  {
   "who": "c02_wl_uncle",
   "emotion": "開心",
   "text": "從此大家都說，希利克是最聰明的鳥。"
  },
  {
   "who": "c02_wl_uncle",
   "emotion": "平靜",
   "text": "老人家上山打獵、種小米以前，都會先聽希利克叫。"
  },
  {
   "who": "c02_wl_uncle",
   "emotion": "平靜",
   "text": "聽完了，再決定要不要出門。"
  },
  {
   "who": "agu",
   "emotion": "驚訝",
   "text": "咕！小小的鳥，大大的本領！"
  },
  {
   "who": "c02_wl_uncle",
   "emotion": "平靜",
   "text": "聽鳥叫要學很多年，你們今天先不用學。"
  },
  {
   "who": "c02_wl_uncle",
   "emotion": "平靜",
   "text": "只要記住：希利克停在哪條路，就走哪條。"
  },
  {
   "who": "c02_wl_uncle",
   "emotion": "平靜",
   "text": "告示牌上畫了牠的樣子，出發前看一下。"
  },
  {
   "who": "c02_wl_uncle",
   "emotion": "擔心",
   "text": "還有，山上也掉了一些天燈的碎片。"
  },
  {
   "who": "c02_wl_uncle",
   "emotion": "平靜",
   "text": "看到的話，幫我撿回來，好不好？"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "故事冊多了一頁：〈占卜鳥希利克〉。"
  }
 ],
 "D_C02_SIGN_WL_RULE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "「跟著希利克走。」"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "圖：灰色的頭、眼睛有一圈白白的小鳥。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "「牠停在哪條路口的樹上，就走那一條。」"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "「別的鳥停的路，會被倒下的樹擋住。」"
  }
 ],
 "D_C02_SIGN_WL_LEVER": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "「想翹起大石頭？像玩翹翹板一樣。」"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "「長木頭下面，要墊一顆石頭。」"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "「墊的石頭離大石頭越近，越容易翹。」"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "「墊好以後，到木頭尾巴往下壓。」"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "「推錯了？拉旁邊的木樁就能重來。」"
  }
 ],
 "D_C02_WL_BIRD_F1": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "樹枝上停著一隻灰色的頭、眼睛有一圈白白的小鳥。"
  },
  {
   "who": "agu",
   "emotion": "開心",
   "text": "咕！跟告示上畫的一樣，是希利克！"
  }
 ],
 "D_C02_WL_BIRD_F2": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "兩條路口的樹上，各停著一隻鳥。"
  },
  {
   "who": "classmate",
   "emotion": "擔心",
   "text": "咦，這次有兩隻，要跟哪一隻？"
  }
 ],
 "D_C02_WL_BIRD_F3": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "路口一邊停著大大的粉灰色鳥，一邊停著小鳥。"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "大的看起來很厲害……可是故事說……"
  }
 ],
 "D_C02_WL_WRONG": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "一棵倒下的大樹，把路擋住了。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "樹上刻著箭頭，指回剛才的岔路。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，這條不是希利克停的路。回去吧。"
  }
 ],
 "D_C02_WL2_ARRIVE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "山路盡頭，一顆大石頭擋在山邊。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "石頭後面，好像卡著一個紙燈籠。"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "是天燈！可是石頭好大，推不動吧？"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，旁邊有告示，先看看。"
  }
 ],
 "D_C02_WL_LEVER_NONE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "木頭下面沒有墊東西，壓不動。"
  }
 ],
 "D_C02_WL_LEVER_FAR": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "用力壓……木頭好重，壓不下去。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，石頭墊得太遠了吧？"
  }
 ],
 "D_C02_WL_LEVER_MID": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "大石頭晃了一下，又落回去了！"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "差一點點！再靠近一點試試！"
  }
 ],
 "D_C02_WL_LEVER_NEAR": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "輕輕一壓，大石頭被翹了起來！"
  },
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "轟隆隆！石頭滾到旁邊的山坡上了！"
  },
  {
   "who": "agu",
   "emotion": "開心",
   "text": "咕！就像希利克，小小的力氣也做得到！"
  }
 ],
 "D_C02_WL_LANTERN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "石頭後面，卡著一盞破掉的天燈。"
  },
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "紙破掉的地方，露出好多小齒輪。"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "天燈裡面怎麼會有齒輪？"
  },
  {
   "who": "agu",
   "emotion": "神祕",
   "text": "咕，真正的天燈是靠熱空氣飛的……"
  },
  {
   "who": "agu",
   "emotion": "神祕",
   "text": "咕，有齒輪和發條，這盞是有人做的機關。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "拿到「怪天燈」。偵探筆記多了一條。"
  }
 ],
 "D_C02_WL_GATE_OPEN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "把門上的橫木拉開，木柵門打開了。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "這條下山小路，可以直接走回獵寮。"
  }
 ],
 "D_C02_WL_GATE_LOCKED": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "木柵門從另一邊鎖住了，打不開。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，從山上那一邊才拉得開吧。"
  }
 ],
 "D_C02_WL_CALL_UNCLE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "要吹口哨，請舅舅帶你們回獵寮嗎？"
  },
  {
   "who": "c02_wl_uncle",
   "emotion": "開心",
   "text": "聽到了！跟我走，這條小路比較近。"
  }
 ],
 "D_C02_S9B": [
  {
   "who": "c02_wl_uncle",
   "emotion": "驚訝",
   "text": "找到了！大石頭你們自己翹開的？"
  },
  {
   "who": "c02_wl_uncle",
   "emotion": "開心",
   "text": "跟希利克一樣，很聰明喔！"
  },
  {
   "who": "c02_wl_uncle",
   "emotion": "擔心",
   "text": "這不是普通的天燈，裡面都是齒輪。"
  },
  {
   "who": "c02_wl_uncle",
   "emotion": "平靜",
   "text": "你們拿去當證據，幫忙抓到做機關的人吧！"
  },
  {
   "who": "c02_wl_uncle",
   "emotion": "開心",
   "text": "來，辛苦了，吃竹筒飯！"
  }
 ],
 "D_C02_WL_MEAL": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "舅舅從火堆旁拿出幾根烤好的竹子。"
  },
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "切開竹子，香香的米飯冒著熱氣。"
  },
  {
   "who": "c02_wl_uncle",
   "emotion": "平靜",
   "text": "米放進竹子裡烤，飯就有竹子的香味。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "好香！比便當還好吃！"
  },
  {
   "who": "c02_wl_uncle",
   "emotion": "開心",
   "text": "多帶幾根走，路上餓了再吃。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "拿到竹筒飯 ×3。"
  }
 ],
 "D_C02_S10A": [
  {
   "who": "c02_wl_uncle",
   "emotion": "擔心",
   "text": "天燈的碎片，掉在山上好幾個地方。"
  },
  {
   "who": "c02_wl_uncle",
   "emotion": "平靜",
   "text": "紙和鐵絲留在山裡，動物可能會不小心吃下去。"
  },
  {
   "who": "c02_wl_uncle",
   "emotion": "平靜",
   "text": "找到 3 個碎片，拿回來給我好嗎？"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，走錯路的地方，也要找找看。"
  }
 ],
 "D_C02_WL_DEBRIS": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "地上有一團燒焦的紙和鐵絲。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "撿起「天燈碎片」。"
  }
 ],
 "D_C02_S10B": [
  {
   "who": "c02_wl_uncle",
   "emotion": "開心",
   "text": "3 個都撿回來了！山林乾淨多了。"
  },
  {
   "who": "c02_wl_uncle",
   "emotion": "平靜",
   "text": "你們有守 Gaga，好好照顧別人的山林。"
  },
  {
   "who": "c02_wl_uncle",
   "emotion": "開心",
   "text": "以後你們就是山林守護小隊了！"
  }
 ],
 "D_C02_WL_UNCLE_IDLE": [
  {
   "who": "c02_wl_uncle",
   "emotion": "開心",
   "text": "Lokah su！山上路滑，慢慢走。"
  }
 ],
 "D_C02_WL_UNCLE_IDLE_END": [
  {
   "who": "c02_wl_uncle",
   "emotion": "開心",
   "text": "聽說做怪天燈的壞人被抓到了？太好了！"
  }
 ],
 "D_C02_M3_LANTERN_EXTRA": [
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "還有烏來那盞怪天燈，裡面全是齒輪！"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，靠發條飛的天燈，是做出來的機關。"
  }
 ],
 "D_C02_HINT_WL_BIRD_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，舅舅說，希利克停在哪條路，就走哪條。"
  }
 ],
 "D_C02_HINT_WL_BIRD_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，找灰色的頭、眼睛有一圈白白的小鳥。"
  }
 ],
 "D_C02_HINT_WL_LEVER_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，就像翹翹板，墊的石頭放哪裡最好？"
  }
 ],
 "D_C02_HINT_WL_LEVER_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，告示說：墊的石頭離大石頭越近，越容易翹。"
  }
 ],
 "D_C02_HINT_WL_LEVER_STUCK": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，推不出來了？拉一下木樁，就會重來。"
  }
 ]
};
window.SPEAKERS_C02_CONTENT = {
 "c02_jt_staff": "站務員阿伯",
 "c02_loco_guide": "列車長伯伯",
 "c02_apprentice": "小陶",
 "c02_potter": "陶師傅",
 "c02_yg_owner": "陶瓷店老闆娘",
 "c02_fort_guide": "導覽志工哥哥",
 "c02_theater_aunt": "戲院前的阿姨",
 "c02_miner": "老礦工阿公",
 "c02_rail_kid": "小鐵",
 "c02_moon_kid": "小月",
 "c02_jt_inn": "民宿阿姨",
 "c02_bq_teacher": "王老師",
 "c02_bq_shop": "道具店老闆",
 "c02_bq_smith": "武器防具店老闆",
 "c02_bq_snack": "名產攤阿姨",
 "c02_guild": "公會導師",
 "c02_atayal": "雅婷姊姊",
 "c02_bq_mob1": "騎腳踏車的大哥",
 "c02_bq_mob2": "買菜的阿嬤",
 "c02_ts_tourist": "外國旅客",
 "c02_ferryman": "渡船船夫",
 "c02_shl_guide": "解說員姊姊",
 "c02_ts_mob": "大學生",
 "c02_yg_mob": "寫生的國中生",
 "c02_jf_usher": "放映員伯伯",
 "c02_jf_mob": "賣草仔粿的大姊",
 "c02_yl_ranger": "解說員大哥",
 "c02_yl_photo": "拍照的叔叔",
 "c02_jt_mob": "賣雞捲的阿姨",
 "c02_jt_mrt": "列車長",
 "c02_lanternmaster": "天燈師傅",
 "piaopiao": "飄飄號",
 "c02_bq_station": "站務員姊姊",
 "c02_ts_station": "站務員哥哥",
 "c02_yg_station": "站務員阿姨",
 "c02_jf_bus": "站務員大哥",
 "c02_ts_bus": "公車司機",
 "c02_yl_bus": "公車司機",
 "c02_ferryman_b": "渡船船夫",
 "c02_mob_n02b": "林爺爺",
 "c02_mob_n02c": "美玲阿姨",
 "c02_mob_n02d": "張老師",
 "c02_mob_n03a": "挑茶杯的阿伯",
 "c02_mob_n03c": "阿勇哥",
 "c02_mob_n03d": "觀光客",
 "c02_mob_n03e": "志工姊姊",
 "c02_mob_n03f": "小安",
 "c02_mob_n04a": "大姊姊",
 "c02_mob_n04c": "拍火車的叔叔",
 "c02_mob_n04d": "導覽大哥",
 "c02_mob_n05a": "拍照的情侶",
 "c02_mob_n05b": "挑竹籃的阿伯",
 "c02_mob_n05c": "大學生",
 "c02_mob_n05d": "撐傘的阿嬤",
 "c02_mob_n05e": "看海的叔叔",
 "c02_wl_uncle": "雅婷的舅舅",
 "c02_wl_bus": "公車司機"
};
window.QUESTS_C02_CONTENT = {
 "Q4_C02_M1": {
  "title": "終點站的藍色借條",
  "giver": "c02_jt_staff",
  "map": "NI1",
  "kind": "talk",
  "line": "main",
  "goal": "菁桐的站務員阿伯說，板橋的蒸汽火車頭不見了。到板橋的蒸汽機車展示館，找列車長伯伯。",
  "log_next": "借條說：火車頭借去看星星。去鶯歌看看有沒有人需要幫忙，也可以和阿哲整理線索。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [],
  "hint": "M1",
  "return_to": {
   "npc": "c02_loco_guide",
   "map": "N01"
  },
  "steps": [
   {
    "id": "B",
    "goal": "到板橋的蒸汽機車展示館，找列車長伯伯。",
    "talk": "c02_loco_guide",
    "hint": "M1"
   }
  ],
  "hint_prefix": "D_C02_HINT_",
  "reward": {
   "exp": 6,
   "gold": 4,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C02_M1A",
  "dialog_end": "D_C02_M1B",
  "draft_spec_steps": "① 聽站務員阿伯說（同時取得證人 1 線索）② 到板橋的蒸汽機車展示館，跟列車長伯伯說話、看借條"
 },
 "Q4_C02_M2": {
  "title": "歪掉的拉坯碗（在地小故事）",
  "giver": "c02_apprentice",
  "map": "NI2",
  "kind": "talk",
  "line": "main",
  "goal": "幫鶯歌窯場的小陶找回 3 塊『練好的黏土』、陶瓷店老闆娘的『釉藥』、被發條小天燈叼走的『修坯刀』。",
  "log_next": "小陶說，修坯刀上刻著海鷗。和阿哲把線索整理好吧。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C02_M1"
  ],
  "hint": "M2",
  "return_to": {
   "npc": "c02_apprentice",
   "map": "NI2"
  },
  "steps": [
   {
    "id": "CLAY",
    "goal": "找回 3 塊練好的黏土。",
    "done": {
     "var": "C02_CLAY",
     "gte": 3
    },
    "hint": "M2"
   },
   {
    "id": "GLAZE",
    "goal": "向陶瓷店老闆娘拿釉藥。",
    "done": {
     "flag": "_dlg:D_C02_GLAZE"
    },
    "hint": "M2"
   },
   {
    "id": "KNIFE",
    "goal": "找回修坯刀。",
    "done": {
     "flag": "IT_C02_TRIM_KNIFE"
    },
    "hint": "M2"
   },
   {
    "id": "BACK",
    "goal": "把東西交給小陶。",
    "talk": "c02_apprentice",
    "hint": "M2"
   }
  ],
  "hint_prefix": "D_C02_HINT_",
  "reward": {
   "exp": 10,
   "gold": 8,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C02_M2A",
  "dialog_end": "D_C02_M2B",
  "draft_spec_steps": "① 聽小陶說明 ② 找回 3 塊黏土 ③ 向陶瓷店老闆娘拿釉藥 ④ 找回修坯刀 ⑤ 交給小陶，看他重做",
  "draft_manual": [
   {
    "step": "CLAY",
    "how": "打倒黏土羅盤（c02_clay_compass）掉落：戰鬥還沒接 → 除錯立 vars.C02_CLAY=3"
   },
   {
    "step": "KNIFE",
    "how": "打倒發條小天燈（c02_lantern_bug）掉落：戰鬥還沒接 → 除錯立旗標 IT_C02_TRIM_KNIFE"
   }
  ]
 },
 "Q4_C02_M3": {
  "title": "誰是天燈師傅？",
  "giver": "classmate",
  "map": "N01",
  "kind": "deduce",
  "line": "main",
  "goal": "問菁桐的站務員阿伯、淡水紅毛城的導覽志工哥哥、九份昇平戲院前的阿姨，再和阿哲一起推理。",
  "log_next": "推理完成！到平溪菁桐，找老礦工阿公。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C02_M1"
  ],
  "hint": "M3A",
  "clues": [
   "clue_lantern_1",
   "clue_lantern_2",
   "clue_lantern_3"
  ],
  "deduce": {
   "prompt": "怪盜扮成了誰？",
   "options": [
    "天燈師傅",
    "書法老師",
    "風箏師傅",
    "魔術師"
   ],
   "answer": "天燈師傅",
   "dialog_wrong": "D_C02_M3_WRONG"
  },
  "steps": [
   {
    "id": "C1",
    "goal": "問菁桐的站務員阿伯。",
    "done": {
     "flag": "clue_lantern_1"
    },
    "hint": "M3A"
   },
   {
    "id": "C2",
    "goal": "問淡水紅毛城的導覽志工哥哥。",
    "done": {
     "flag": "clue_lantern_2"
    },
    "hint": "M3A"
   },
   {
    "id": "C3",
    "goal": "問九份昇平戲院前的阿姨。",
    "done": {
     "flag": "clue_lantern_3"
    },
    "hint": "M3A"
   },
   {
    "id": "T",
    "goal": "和阿哲一起推理。",
    "done": {
     "flag": "_dedok:Q4_C02_M3"
    },
    "hint": "M3A"
   }
  ],
  "hint_prefix": "D_C02_HINT_",
  "reward": {
   "exp": 12,
   "gold": 7,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C02_M3A",
  "dialog_end": "D_C02_M3B",
  "draft_spec_steps": "① 菁桐的站務員阿伯（M1 開頭就會說）② 淡水紅毛城的導覽志工哥哥 ③ 九份昇平戲院前的阿姨 ④ 和阿哲推理"
 },
 "Q4_C02_M4": {
  "title": "礦坑裡的礦車",
  "giver": "c02_miner",
  "map": "N04",
  "kind": "maze",
  "line": "main",
  "goal": "進新平溪煤礦坑，把礦車推上最深處的 3 塊壓力板。",
  "log_next": "火車頭被吊到菁桐的鐵道去了！跟菁桐車站的站務員阿伯說。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C02_M2",
   "Q4_C02_M3"
  ],
  "hint": "M4A",
  "maze": {
   "maps": [
    "ND1",
    "ND2"
   ],
   "done": {
    "flag": "_dlg:D_C02_ND2_LOCO"
   }
  },
  "steps": [
   {
    "id": "ND1",
    "goal": "在礦坑第 1 層學會推礦車，用轉轍拉桿選對坑道。",
    "done": {
     "any": [
      {
       "var": "sw_c02_terrain",
       "eq": 3
      },
      {
       "boss": "c02_mb_blower"
      },
      {
       "flag": "PZ_C02_MAIN"
      }
     ]
    },
    "hint": "SW"
   },
   {
    "id": "BOSS",
    "goal": "在第 2 層停下呼呼號。",
    "done": {
     "boss": "c02_mb_blower"
    },
    "hint": "M4A"
   },
   {
    "id": "MAIN",
    "goal": "把 3 台礦車推上 3 塊壓力板。",
    "done": {
     "flag": "PZ_C02_MAIN"
    },
    "hint": "PZM"
   },
   {
    "id": "LOCO",
    "goal": "走進出口坑道，看看火車頭。",
    "done": {
     "flag": "_dlg:D_C02_ND2_LOCO"
    },
    "hint": "M4A"
   }
  ],
  "hint_prefix": "D_C02_HINT_",
  "reward": {
   "exp": 14,
   "gold": 10,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C02_M4A",
  "dialog_end": "D_C02_ND2_LOCO",
  "dialog_locked": "D_C02_M4L",
  "draft_spec_steps": "① 老礦工阿公打開礦坑鐵柵 ② 第 1 層學會推礦車、用轉轍拉桿選對坑道、走到下行斜坡 ③ 第 2 層停下呼呼號 ④ 把 3 台礦車推上 3 塊壓力板（出口坑道內柵打開）⑤ 走進出口坑道 (6,17)，看到火車頭被吊走 ⑥ 拉牆上的拉桿，從出口鐵門出來",
  "draft_manual": [
   {
    "step": "BOSS",
    "how": "小頭目戰還沒接 → 除錯 state.bosses.c02_mb_blower=true"
   }
  ]
 },
 "Q4_C02_M5": {
  "title": "鐵道盡頭的天燈師傅",
  "giver": "c02_jt_staff",
  "map": "NI1",
  "kind": "boss",
  "line": "main",
  "goal": "到菁桐的鐵道盡頭，和天燈師傅對決。",
  "goal_after": "到板橋的蒸汽機車展示館，找列車長伯伯。",
  "log_next": "第 2 章完成！預告卡指向下一站，偵探筆記可以重看謎題。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C02_M4"
  ],
  "hint": "M5",
  "boss": "b02_lanternmaster",
  "boss_chain": [
   "b02_piaopiao"
  ],
  "boss_map": "N04",
  "return_to": {
   "npc": "c02_loco_guide",
   "map": "N01"
  },
  "steps": [
   {
    "id": "BOSS",
    "goal": "到菁桐的鐵道盡頭，和天燈師傅對決。",
    "done": {
     "any": [
      {
       "boss": "b02_piaopiao"
      },
      {
       "flag": "_dlg:D_BOSS_C02_PIAO_B"
      }
     ]
    },
    "hint": "M5"
   },
   {
    "id": "BACK",
    "goal": "到板橋的蒸汽機車展示館，找列車長伯伯。",
    "talk": "c02_loco_guide",
    "hint": "M5"
   }
  ],
  "hint_prefix": "D_C02_HINT_",
  "reward": {
   "exp": 14,
   "gold": 10,
   "item": null,
   "light": null,
   "title": "新北小偵探"
  },
  "dialog_start": "D_C02_M5A",
  "dialog_end": "D_C02_M5B",
  "after": {
   "dialog": "D_C02_POTTER_GIFT",
   "then": "D_C02_DIRECTOR_CALL"
  },
  "draft_after_more": [
   "D_C02_CARD_NEXT"
  ],
  "draft_spec_steps": "① 站務員阿伯說火車頭停在鐵道盡頭 ② 在鐵道盡頭和天燈師傅對決（頭目在接下 M5 後才出現；N04 整張是 v3 夜晚光）③ 到板橋的蒸汽機車展示館，看火車頭回家，跟列車長伯伯說話",
  "draft_manual": [
   {
    "step": "BOSS",
    "how": "頭目兩段還沒接 → 除錯 state.bosses.b02_lanternmaster=b02_piaopiao=true"
   }
  ]
 },
 "Q4_C02_S1": {
  "title": "飛行夢的布告欄",
  "giver": "c02_bq_teacher",
  "map": "N01",
  "kind": "help",
  "line": "side",
  "goal": "幫板橋的王老師檢查布告欄上的字，答對 3 題國語。",
  "subject": "國語",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C02_M1"
  ],
  "hint_prefix": "D_C02_HINT_",
  "reward": {
   "exp": 6,
   "gold": 3,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C02_S1A",
  "dialog_end": "D_C02_S1B",
  "draft_spec_steps": "王老師班上要貼〈飛行夢〉的心得，幫忙檢查字詞"
 },
 "Q4_C02_S2": {
  "title": "十三行的珠子",
  "giver": "c02_shl_guide",
  "map": "NI4",
  "kind": "help",
  "line": "side",
  "goal": "幫十三行博物館的解說員姊姊算珠子，答對 3 題數學。",
  "subject": "數學",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C02_M1"
  ],
  "hint_prefix": "D_C02_HINT_",
  "reward": {
   "exp": 6,
   "gold": 3,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C02_S2A",
  "dialog_end": "D_C02_S2B",
  "draft_spec_steps": "解說員姊姊要用珠子複製品排「一串幾顆、幾串」的教具"
 },
 "Q4_C02_S3": {
  "title": "山城的地形圖",
  "giver": "c02_theater_aunt",
  "map": "N05",
  "kind": "help",
  "line": "side",
  "goal": "幫九份昇平戲院前的阿姨畫地形圖，答對 3 題社會。",
  "subject": "社會",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [],
  "requires_cond": {
   "flag": "clue_lantern_3"
  },
  "hint_prefix": "D_C02_HINT_",
  "reward": {
   "exp": 6,
   "gold": 3,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C02_S3A",
  "dialog_end": "D_C02_S3B",
  "draft_spec_steps": "阿姨要畫九份的導覽地圖給外地朋友，問哪裡是山、哪裡是平地"
 },
 "Q4_C02_S4": {
  "title": "今晚的月亮",
  "giver": "c02_moon_kid",
  "map": "N04",
  "kind": "help",
  "line": "side",
  "goal": "平溪的小月想知道月亮的事，答對 3 題自然。",
  "subject": "自然",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C02_M1"
  ],
  "hint_prefix": "D_C02_HINT_",
  "reward": {
   "exp": 6,
   "gold": 3,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C02_S4A",
  "dialog_end": "D_C02_S4B",
  "draft_spec_steps": "小月每天晚上畫月亮，想知道月亮為什麼變形狀"
 },
 "Q4_C02_S5": {
  "title": "小鐵的火車票",
  "giver": "c02_rail_kid",
  "map": "N04",
  "kind": "hunt",
  "line": "side",
  "goal": "在平溪和九份打倒發條小天燈，找回 3 張『舊火車票』給菁桐的小鐵。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": {
   "item": "c02_old_ticket",
   "n": 3,
   "monster": "c02_lantern_bug",
   "map": "N04"
  },
  "requires": [
   "Q4_C02_M1"
  ],
  "hint_prefix": "D_C02_HINT_",
  "reward": {
   "exp": 2,
   "gold": 8,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C02_S5A",
  "dialog_end": "D_C02_S5B",
  "draft_spec_steps": "發條小天燈把小鐵收集的老車票吹走了",
  "draft_manual": [
   {
    "step": "*",
    "how": "舊火車票（c02_old_ticket）由打倒發條小天燈掉落，戰鬥與道具都還沒接 → 白模無法完成"
   }
  ]
 },
 "Q4_C02_S6": {
  "title": "淡水的外國旅客",
  "giver": "c02_ts_tourist",
  "map": "N02",
  "kind": "help",
  "line": "side",
  "goal": "幫淡水的外國旅客，答對 3 題英語。",
  "subject": "英語",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C02_M1"
  ],
  "hint_prefix": "D_C02_HINT_",
  "reward": {
   "exp": 6,
   "gold": 3,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C02_S6A",
  "dialog_end": "D_C02_S6B",
  "draft_spec_steps": "外國旅客想去紅毛城，幫忙聽懂、回答"
 },
 "Q4_C02_S7": {
  "title": "野柳的三塊石頭",
  "giver": "c02_yl_ranger",
  "map": "N06",
  "kind": "talk",
  "line": "side",
  "goal": "幫野柳的解說員大哥看看女王頭、仙女鞋、燭台石的說明牌。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C02_M1"
  ],
  "return_to": {
   "npc": "c02_yl_ranger",
   "map": "N06"
  },
  "steps": [
   {
    "id": "QUEEN",
    "goal": "看女王頭的說明牌。",
    "done": {
     "flag": "_note:N06:女王頭"
    }
   },
   {
    "id": "SHOE",
    "goal": "看仙女鞋的說明牌。",
    "done": {
     "flag": "_note:N06:仙女鞋"
    }
   },
   {
    "id": "CANDLE",
    "goal": "看燭台石的說明牌。",
    "done": {
     "flag": "_note:N06:燭台石"
    }
   },
   {
    "id": "BACK",
    "goal": "回去告訴野柳的解說員大哥。",
    "talk": "c02_yl_ranger"
   }
  ],
  "hint_prefix": "D_C02_HINT_",
  "reward": {
   "exp": 4,
   "gold": 3,
   "item": "herb",
   "light": null
  },
  "dialog_start": "D_C02_S7A",
  "dialog_end": "D_C02_S7B",
  "draft_spec_steps": "解說員大哥請{name}幫忙確認 3 塊說明牌都還在"
 },
 "Q4_C02_S8": {
  "title": "被吹走的東西",
  "giver": "c02_yl_photo",
  "map": "N06",
  "kind": "hunt",
  "line": "side",
  "goal": "在野柳和淡水打倒捲捲海風，找回拍照叔叔的帽子、相機蓋、旅遊地圖。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": {
   "item": "c02_uncle_hat",
   "n": 1,
   "monster": "c02_seabreeze",
   "map": "N06"
  },
  "requires": [
   "Q4_C02_M1"
  ],
  "hint_prefix": "D_C02_HINT_",
  "reward": {
   "exp": 2,
   "gold": 7,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C02_S8A",
  "dialog_end": "D_C02_S8B",
  "draft_spec_steps": "捲捲海風把拍照叔叔的東西捲走了",
  "draft_manual": [
   {
    "step": "*",
    "how": "帽子、相機蓋、旅遊地圖由打倒捲捲海風掉落，戰鬥與道具都還沒接 → 白模無法完成（引擎 hunt 只收一種道具，3 樣不同道具要另做）"
   }
  ]
 },
 "Q4_C02_S9": {
  "title": "掉進獵場的怪天燈",
  "giver": "c02_atayal",
  "map": "N01",
  "kind": "maze",
  "line": "side",
  "goal": "搭公車到烏來，找雅婷的舅舅，撿回掉進獵場的天燈。",
  "draft_goals": [
   "搭公車到烏來，找雅婷的舅舅，撿回掉進獵場的天燈。",
   "跟著希利克，走到山上的大石頭。",
   "把大石頭翹開，拿到天燈。",
   "把天燈拿回獵寮給舅舅看。"
  ],
  "log_next": "舅舅說天燈裡都是齒輪。這是怪盜的機關嗎？",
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
  "maze": {
   "maps": [
    "WL1",
    "WL2"
   ],
   "done": {
    "flag": "_dlg:D_C02_WL_LANTERN"
   }
  },
  "return_to": {
   "npc": "c02_wl_uncle",
   "map": "WL1"
  },
  "steps": [
   {
    "id": "UNCLE",
    "goal": "搭公車到烏來，找雅婷的舅舅。",
    "done": {
     "flag": "_dlg:D_C02_WL_UNCLE_A"
    },
    "hint": "WL_BIRD"
   },
   {
    "id": "BIRD",
    "goal": "跟著希利克，走到山上的大石頭。",
    "done": {
     "any": [
      {
       "flag": "_dlg:D_C02_WL2_ARRIVE"
      },
      {
       "flag": "PZ_C02_WL_LEVER"
      }
     ]
    },
    "hint": "WL_BIRD"
   },
   {
    "id": "LEVER",
    "goal": "把大石頭翹開，拿到天燈。",
    "done": {
     "flag": "_dlg:D_C02_WL_LANTERN"
    },
    "hint": "WL_LEVER"
   },
   {
    "id": "BACK",
    "goal": "把天燈拿回獵寮給舅舅看。",
    "talk": "c02_wl_uncle",
    "hint": "WL_LEVER"
   }
  ],
  "hint_prefix": "D_C02_HINT_",
  "reward": {
   "exp": 10,
   "gold": 7,
   "item": null,
   "light": null
  },
  "draft_reward_item": "c02_bamboorice ×3、c02_odd_lantern（劇情物品）",
  "dialog_start": "D_C02_S9A",
  "dialog_end": "D_C02_S9B",
  "after": {
   "dialog": "D_C02_WL_MEAL"
  },
  "draft_spec_steps": "① 在板橋聽雅婷姊姊說天燈的事 ② 搭公車到烏來，找雅婷的舅舅 ③ 跟著希利克走到山上的大石頭 ④ 用木頭和墊石翹開大石頭，拿到怪天燈 ⑤ 把怪天燈拿回獵寮給舅舅看",
  "draft_manual": [
   {
    "step": "BIRD",
    "how": "WL2 觸發區 D_C02_WL2_ARRIVE 白模沒放 → 解開翹翹板（PZ_C02_WL_LEVER）也算"
   }
  ]
 },
 "Q4_C02_S10": {
  "title": "山林守護小隊",
  "giver": "c02_wl_uncle",
  "map": "WL1",
  "kind": "talk",
  "line": "side",
  "goal": "在烏來的山路上撿 3 個天燈碎片，交給雅婷的舅舅。",
  "log_next": "山林守護小隊，任務完成！",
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
   "flag": "_dlg:D_C02_WL_UNCLE_A"
  },
  "return_to": {
   "npc": "c02_wl_uncle",
   "map": "WL1"
  },
  "steps": [
   {
    "id": "SCRAP",
    "goal": "在烏來的山路上撿 3 個天燈碎片。",
    "done": {
     "all": [
      {
       "flag": "IT_C02_SCRAP_1"
      },
      {
       "flag": "IT_C02_SCRAP_2"
      },
      {
       "flag": "IT_C02_SCRAP_3"
      }
     ]
    }
   },
   {
    "id": "BACK",
    "goal": "拿回獵寮交給舅舅。",
    "talk": "c02_wl_uncle"
   }
  ],
  "hint_prefix": "D_C02_HINT_",
  "reward": {
   "exp": 4,
   "gold": 3,
   "item": null,
   "light": null
  },
  "draft_reward_item": "知識卡 D_C02_CARD_GAGA",
  "dialog_start": "D_C02_S10A",
  "dialog_end": "D_C02_S10B",
  "dialog_locked": "D_C02_WL_UNCLE_A",
  "draft_spec_steps": "① 在獵寮聽舅舅說碎片的事 ② 在烏來的山路上撿 3 個天燈碎片 ③ 拿回獵寮交給舅舅"
 }
};
window.DIALOG_FLAGS_C02_CONTENT = {
 "D_C02_M1A": "clue_lantern_1",
 "D_C02_WIT2": "clue_lantern_2",
 "D_C02_WIT3": "clue_lantern_3",
 "D_C02_WL_UNCLE_A": "ST_ATAYAL_1"
};
window.CH02_CONTENT_OVERLAY = {
 "npcs": {
  "N01": {
   "c02_bq_station": {
    "dialog": "D_C02_BQSTATION",
    "name": "板橋站的站務員姊姊",
    "dialog_done": {
     "quest": "Q4_C02_M5",
     "dialog": "D_C02_BQSTATION_END"
    }
   },
   "c02_bq_teacher": {
    "dialog": "D_C02_BQTEACHER_IDLE",
    "name": "王老師",
    "dialog_done": {
     "quest": "Q4_C02_M5",
     "dialog": "D_C02_BQTEACHER_IDLE_END"
    },
    "quest": "Q4_C02_S1",
    "quests": [
     "Q4_C02_S1"
    ]
   },
   "c02_bq_shop": {
    "dialog": "D_C02_BQSHOP_IDLE"
   },
   "c02_bq_smith": {
    "dialog": "D_C02_BQSMITH_IDLE"
   },
   "c02_bq_snack": {
    "dialog": "D_C02_BQSNACK_IDLE"
   },
   "c02_guild": {
    "dialog": "D_C02_GUILD_LOCKED",
    "name": "公會導師（冒險者公會攤位＝轉職所，虛構）",
    "dialog_done": {
     "quest": "Q4_C02_M5",
     "dialog": "D_C02_GUILD_DONE"
    },
    "job_free": true
   },
   "c02_loco_guide": {
    "dialog": "D_C02_LOCO_IDLE",
    "name": "列車長伯伯（展示館的導覽志工，虛構）",
    "dialog_done": {
     "quest": "Q4_C02_M5",
     "dialog": "D_C02_LOCO_IDLE_END"
    }
   },
   "c02_atayal": {
    "dialog": "D_C02_ATAYAL_IDLE",
    "name": "雅婷姊姊（烏來長大的泰雅族人，在板橋上班；穿一般衣服）",
    "dialog_done": {
     "quest": "Q4_C02_S9",
     "dialog": "D_C02_S9_END"
    },
    "quest": "Q4_C02_S9",
    "quests": [
     "Q4_C02_S9"
    ],
    "placements": [
     {
      "when": {
       "not": {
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
      "hidden": true
     }
    ]
   },
   "c02_bq_mob1": {
    "dialog": "D_C02_BQMOB1",
    "dialog_done": {
     "quest": "Q4_C02_M5",
     "dialog": "D_C02_BQMOB1_END"
    }
   },
   "c02_bq_mob2": {
    "dialog": "D_C02_BQMOB2",
    "dialog_done": {
     "quest": "Q4_C02_M5",
     "dialog": "D_C02_BQMOB2_END"
    }
   }
  },
  "N02": {
   "c02_ts_station": {
    "dialog": "D_C02_TSSTATION",
    "name": "淡水站的站務員哥哥"
   },
   "c02_fort_guide": {
    "dialog": "D_C02_WIT2",
    "name": "導覽志工哥哥",
    "dialog_done": {
     "quest": "Q4_C02_M5",
     "dialog": "D_C02_FORT_IDLE_END"
    }
   },
   "c02_ts_tourist": {
    "dialog": "D_C02_TOURIST_IDLE",
    "name": "外國旅客",
    "dialog_done": {
     "quest": "Q4_C02_M5",
     "dialog": "D_C02_TOURIST_IDLE_END"
    },
    "quest": "Q4_C02_S6",
    "quests": [
     "Q4_C02_S6"
    ]
   },
   "c02_ferryman": {
    "dialog": "D_C02_FERRY_IDLE",
    "name": "渡船船夫"
   },
   "c02_ferryman_b": {
    "dialog": "D_C02_FERRY_IDLE",
    "name": "渡船船夫（八里岸站位，同一位）"
   },
   "c02_ts_bus": {
    "dialog": "D_C02_TSBUS",
    "name": "往野柳的公車司機",
    "dialog_done": {
     "quest": "Q4_C02_M5",
     "dialog": "D_C02_TSBUS_END"
    }
   },
   "c02_ts_mob": {
    "dialog": "D_C02_TSMOB",
    "name": "吃阿給的大學生",
    "dialog_done": {
     "quest": "Q4_C02_M5",
     "dialog": "D_C02_TSMOB_END"
    }
   },
   "c02_mob_n02b": {
    "dialog": "D_C02_MOB_N02B",
    "name": "看夕陽的林爺爺",
    "dialog_done": {
     "quest": "Q4_C02_M5",
     "dialog": "D_C02_MOB_N02B_END"
    }
   },
   "c02_mob_n02c": {
    "dialog": "D_C02_MOB_N02C",
    "name": "騎腳踏車的美玲阿姨",
    "dialog_done": {
     "quest": "Q4_C02_M5",
     "dialog": "D_C02_MOB_N02C_END"
    }
   },
   "c02_mob_n02d": {
    "dialog": "D_C02_MOB_N02D",
    "name": "帶校外教學的張老師",
    "dialog_done": {
     "quest": "Q4_C02_M5",
     "dialog": "D_C02_MOB_N02D_END"
    }
   }
  },
  "N03": {
   "c02_yg_station": {
    "dialog": "D_C02_YGSTATION",
    "name": "鶯歌站的站務員阿姨",
    "dialog_done": {
     "quest": "Q4_C02_M5",
     "dialog": "D_C02_YGSTATION_END"
    }
   },
   "c02_yg_owner": {
    "dialog": "D_C02_YGOWNER_IDLE",
    "dialog_done": {
     "quest": "Q4_C02_M5",
     "dialog": "D_C02_YGOWNER_IDLE_END"
    },
    "dialog_active": {
     "quest": "Q4_C02_M2",
     "dialog": "D_C02_GLAZE"
    }
   },
   "c02_mob_n03a": {
    "dialog": "D_C02_MOB_N03A",
    "name": "挑茶杯的阿伯",
    "dialog_done": {
     "quest": "Q4_C02_M5",
     "dialog": "D_C02_MOB_N03A_END"
    }
   },
   "c02_yg_mob": {
    "dialog": "D_C02_YGMOB",
    "name": "寫生的國中生",
    "dialog_done": {
     "quest": "Q4_C02_M5",
     "dialog": "D_C02_YGMOB_END"
    }
   },
   "c02_mob_n03c": {
    "dialog": "D_C02_MOB_N03C",
    "name": "搬陶盆的阿勇哥",
    "dialog_done": {
     "quest": "Q4_C02_M5",
     "dialog": "D_C02_MOB_N03C_END"
    }
   },
   "c02_mob_n03d": {
    "dialog": "D_C02_MOB_N03D",
    "name": "找廁所的觀光客"
   },
   "c02_mob_n03e": {
    "dialog": "D_C02_MOB_N03E",
    "name": "陶博館的志工姊姊",
    "dialog_done": {
     "quest": "Q4_C02_M5",
     "dialog": "D_C02_MOB_N03E_END"
    }
   },
   "c02_mob_n03f": {
    "dialog": "D_C02_MOB_N03F",
    "name": "捏陶的小安",
    "dialog_done": {
     "quest": "Q4_C02_M5",
     "dialog": "D_C02_MOB_N03F_END"
    }
   }
  },
  "N04": {
   "c02_miner": {
    "dialog": "D_C02_MINER_IDLE",
    "name": "老礦工阿公（講台語）",
    "dialog_done": {
     "quest": "Q4_C02_M5",
     "dialog": "D_C02_MINER_IDLE_END"
    },
    "quest": "Q4_C02_M4",
    "quests": [
     "Q4_C02_M4"
    ]
   },
   "c02_rail_kid": {
    "dialog": "D_C02_RAILKID_IDLE",
    "name": "小鐵",
    "dialog_done": {
     "quest": "Q4_C02_M5",
     "dialog": "D_C02_RAILKID_IDLE_END"
    },
    "quest": "Q4_C02_S5",
    "quests": [
     "Q4_C02_S5"
    ]
   },
   "c02_moon_kid": {
    "dialog": "D_C02_MOONKID_IDLE",
    "name": "小月",
    "dialog_done": {
     "quest": "Q4_C02_M5",
     "dialog": "D_C02_MOONKID_IDLE_END"
    },
    "quest": "Q4_C02_S4",
    "quests": [
     "Q4_C02_S4"
    ]
   },
   "c02_jt_inn": {
    "dialog": "D_C02_JTINN_IDLE",
    "name": "民宿阿姨（旅店）",
    "dialog_done": {
     "quest": "Q4_C02_M5",
     "dialog": "D_C02_JTINN_IDLE_END"
    }
   },
   "c02_mob_n04a": {
    "dialog": "D_C02_MOB_N04A",
    "name": "掛竹筒的大姊姊",
    "dialog_done": {
     "quest": "Q4_C02_M5",
     "dialog": "D_C02_MOB_N04A_END"
    }
   },
   "c02_jt_mob": {
    "dialog": "D_C02_JTMOB",
    "name": "賣雞捲的阿姨",
    "dialog_done": {
     "quest": "Q4_C02_M5",
     "dialog": "D_C02_JTMOB_END"
    }
   },
   "c02_mob_n04c": {
    "dialog": "D_C02_MOB_N04C",
    "name": "拍火車的叔叔",
    "dialog_done": {
     "quest": "Q4_C02_M5",
     "dialog": "D_C02_MOB_N04C_END"
    }
   },
   "c02_mob_n04d": {
    "dialog": "D_C02_MOB_N04D",
    "name": "礦場的導覽大哥",
    "dialog_done": {
     "quest": "Q4_C02_M5",
     "dialog": "D_C02_MOB_N04D_END"
    }
   }
  },
  "N05": {
   "c02_jf_bus": {
    "dialog": "D_C02_JFBUS",
    "name": "九份公車站的站務員大哥"
   },
   "c02_theater_aunt": {
    "dialog": "D_C02_WIT3",
    "name": "戲院前的阿姨",
    "dialog_done": {
     "quest": "Q4_C02_M5",
     "dialog": "D_C02_THEATER_IDLE_END"
    },
    "quest": "Q4_C02_S3",
    "quests": [
     "Q4_C02_S3"
    ]
   },
   "c02_jf_mob": {
    "dialog": "D_C02_JFMOB",
    "dialog_done": {
     "quest": "Q4_C02_M5",
     "dialog": "D_C02_JFMOB_END"
    }
   },
   "c02_mob_n05a": {
    "dialog": "D_C02_MOB_N05A",
    "name": "拍照的情侶",
    "dialog_done": {
     "quest": "Q4_C02_M5",
     "dialog": "D_C02_MOB_N05A_END"
    }
   },
   "c02_mob_n05b": {
    "dialog": "D_C02_MOB_N05B",
    "name": "挑竹籃的阿伯"
   },
   "c02_mob_n05c": {
    "dialog": "D_C02_MOB_N05C",
    "name": "寫生的大學生",
    "dialog_done": {
     "quest": "Q4_C02_M5",
     "dialog": "D_C02_MOB_N05C_END"
    }
   },
   "c02_mob_n05d": {
    "dialog": "D_C02_MOB_N05D",
    "name": "撐傘的阿嬤",
    "dialog_done": {
     "quest": "Q4_C02_M5",
     "dialog": "D_C02_MOB_N05D_END"
    }
   },
   "c02_mob_n05e": {
    "dialog": "D_C02_MOB_N05E",
    "name": "看海的叔叔",
    "dialog_done": {
     "quest": "Q4_C02_M5",
     "dialog": "D_C02_MOB_N05E_END"
    }
   }
  },
  "N06": {
   "c02_yl_ranger": {
    "dialog": "D_C02_YLRANGER_IDLE",
    "name": "解說員大哥（虛構）",
    "dialog_done": {
     "quest": "Q4_C02_M5",
     "dialog": "D_C02_YLRANGER_IDLE_END"
    },
    "quest": "Q4_C02_S7",
    "quests": [
     "Q4_C02_S7"
    ]
   },
   "c02_yl_photo": {
    "dialog": "D_C02_YLPHOTO_IDLE",
    "name": "拍照的叔叔",
    "dialog_done": {
     "quest": "Q4_C02_M5",
     "dialog": "D_C02_YLPHOTO_IDLE_END"
    },
    "quest": "Q4_C02_S8",
    "quests": [
     "Q4_C02_S8"
    ]
   },
   "c02_yl_bus": {
    "dialog": "D_C02_YLBUS",
    "name": "往淡水的公車司機"
   }
  },
  "NI1": {
   "c02_jt_staff": {
    "dialog": "D_C02_JTSTAFF_IDLE",
    "name": "站務員阿伯",
    "dialog_done": {
     "quest": "Q4_C02_M5",
     "dialog": "D_C02_JTSTAFF_IDLE_END"
    },
    "quest": "Q4_C02_M1",
    "quests": [
     "Q4_C02_M1",
     "Q4_C02_M5"
    ],
    "placements": [
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C02_M4"
        },
        {
         "not": {
          "quest": "Q4_C02_M5"
         }
        }
       ]
      },
      "map": "N04",
      "x": 55,
      "y": 20,
      "facing": "down"
     }
    ]
   }
  },
  "NI2": {
   "c02_apprentice": {
    "dialog": "D_C02_APP_IDLE",
    "name": "小陶",
    "dialog_done": {
     "quest": "Q4_C02_M5",
     "dialog": "D_C02_APP_IDLE_END"
    },
    "quest": "Q4_C02_M2",
    "quests": [
     "Q4_C02_M2"
    ]
   },
   "c02_potter": {
    "dialog": "D_C02_POTTER_IDLE",
    "dialog_done": {
     "quest": "Q4_C02_M5",
     "dialog": "D_C02_POTTER_IDLE_END"
    }
   }
  },
  "NI3": {
   "c02_jf_usher": {
    "dialog": "D_C02_USHER_IDLE",
    "name": "放映員伯伯（虛構）",
    "dialog_done": {
     "quest": "Q4_C02_M5",
     "dialog": "D_C02_USHER_IDLE_END"
    }
   }
  },
  "NI4": {
   "c02_shl_guide": {
    "dialog": "D_C02_SHL_IDLE",
    "name": "解說員姊姊",
    "dialog_done": {
     "quest": "Q4_C02_M5",
     "dialog": "D_C02_SHL_IDLE_END"
    },
    "quest": "Q4_C02_S2",
    "quests": [
     "Q4_C02_S2"
    ]
   }
  },
  "WL1": {
   "c02_wl_uncle": {
    "dialog": "D_C02_WL_UNCLE_IDLE",
    "name": "雅婷的舅舅",
    "quest": "Q4_C02_S10",
    "quests": [
     "Q4_C02_S10"
    ]
   },
   "c02_wl_bus": {
    "dialog": "D_C02_WL_BUS",
    "name": "公車司機"
   }
  }
 },
 "notes": {
  "N06": {
   "37,19": {
    "flag": "_note:N06:女王頭"
   },
   "45,19": {
    "flag": "_note:N06:仙女鞋"
   },
   "38,28": {
    "flag": "_note:N06:燭台石"
   }
  },
  "ND1": {
   "26,28": {
    "dialog": "D_C02_SIGN_CART_RULE"
   },
   "26,9": {
    "dialog": "D_C02_SIGN_NOTE"
   },
   "27,13": {
    "dialog": "D_C02_SIGN_SWITCH"
   },
   "29,29": {
    "dialog": "D_C02_SIGN_RESET"
   },
   "43,14": {
    "dialog": "D_C02_SIGN_RESET"
   }
  },
  "ND2": {
   "31,21": {
    "dialog": "D_C02_SIGN_CART_MAP"
   },
   "31,16": {
    "dialog": "D_C02_SIGN_RESET"
   }
  },
  "WL1": {
   "27,28": {
    "dialog": "D_C02_SIGN_WL_RULE"
   },
   "40,22": {
    "dialog": "D_C02_WL_WRONG"
   },
   "5,14": {
    "dialog": "D_C02_WL_WRONG"
   },
   "30,4": {
    "dialog": "D_C02_WL_WRONG"
   },
   "44,17": {
    "dialog": "D_C02_WL_DEBRIS",
    "flag": "IT_C02_SCRAP_1"
   },
   "1,6": {
    "dialog": "D_C02_WL_DEBRIS",
    "flag": "IT_C02_SCRAP_2"
   }
  },
  "WL2": {
   "19,16": {
    "dialog": "D_C02_SIGN_WL_LEVER"
   },
   "24,3": {
    "dialog": "D_C02_WL_LANTERN"
   },
   "46,29": {
    "dialog": "D_C02_WL_GATE_OPEN"
   },
   "6,6": {
    "dialog": "D_C02_WL_DEBRIS",
    "flag": "IT_C02_SCRAP_3"
   }
  }
 },
 "chests": {
  "N01": {
   "C_N01_1": {
    "reward": {
     "gold": 5,
     "item": null
    }
   },
   "C_N01_2": {
    "draft_reward": {
     "spec": "小回復（6 箱）"
    }
   },
   "C_N01_H": {
    "reward": {
     "gold": 0,
     "item": "herb"
    }
   }
  },
  "N02": {
   "C_N02_1": {
    "reward": {
     "gold": 5,
     "item": null
    }
   },
   "C_N02_2": {
    "reward": {
     "gold": 0,
     "item": "c01_smoke"
    }
   },
   "C_N02_3": {
    "reward": {
     "gold": 0,
     "item": "c01_ticket"
    }
   },
   "C_N02_H": {
    "reward": {
     "gold": 12,
     "item": null
    }
   }
  },
  "N03": {
   "C_N03_1": {
    "reward": {
     "gold": 5,
     "item": null
    }
   },
   "C_N03_2": {
    "draft_reward": {
     "spec": "小回復（6 箱）"
    }
   },
   "C_N03_3": {
    "reward": {
     "gold": 0,
     "item": "c01_smoke"
    }
   },
   "C_N03_H": {
    "reward": {
     "gold": 0,
     "item": "c01_candy"
    }
   }
  },
  "N04": {
   "C_N04_1": {
    "draft_reward": {
     "spec": "小回復（6 箱）"
    }
   },
   "C_N04_2": {
    "draft_reward": {
     "spec": "小回復（6 箱）"
    }
   },
   "C_N04_P": {
    "draft_reward": {
     "spec": "冷笑話卡①②③"
    }
   },
   "C_N04_H": {
    "draft_reward": {
     "spec": "小回復"
    }
   }
  },
  "N05": {
   "C_N05_1": {
    "reward": {
     "gold": 5,
     "item": null
    }
   },
   "C_N05_2": {
    "reward": {
     "gold": 0,
     "item": "c01_smoke"
    }
   },
   "C_N05_H": {
    "reward": {
     "gold": 0,
     "item": "herb"
    }
   }
  },
  "N06": {
   "C_N06_1": {
    "reward": {
     "gold": 5,
     "item": null
    }
   },
   "C_N06_P": {
    "draft_reward": {
     "spec": "冷笑話卡①②③"
    }
   },
   "C_N06_H": {
    "reward": {
     "gold": 0,
     "item": "c01_smoke"
    }
   }
  },
  "NI1": {
   "C_NI1_1": {
    "draft_reward": {
     "spec": "小回復（6 箱）"
    }
   }
  },
  "NI2": {
   "C_NI2_1": {
    "draft_reward": {
     "spec": "小回復（6 箱）"
    }
   }
  },
  "NI3": {
   "C_NI3_1": {
    "reward": {
     "gold": 5,
     "item": null
    }
   }
  },
  "NI4": {
   "C_NI4_1": {
    "reward": {
     "gold": 0,
     "item": "c01_ticket"
    }
   }
  },
  "ND1": {
   "C_ND1_1": {
    "reward": {
     "gold": 0,
     "item": "herb"
    }
   },
   "C_ND1_K": {
    "draft_reward": {
     "spec": "本章名產（增益型）"
    }
   },
   "C_ND1_P": {
    "draft_reward": {
     "spec": "冷笑話卡①②③"
    }
   },
   "C_ND1_H": {
    "reward": {
     "gold": 12,
     "item": null
    }
   }
  },
  "ND2": {
   "C_ND2_1": {
    "reward": {
     "gold": 5,
     "item": null
    }
   },
   "C_ND2_K": {
    "reward": {
     "gold": 26,
     "item": null
    }
   },
   "C_ND2_H": {
    "reward": {
     "gold": 0,
     "item": "c01_smoke"
    }
   }
  }
 },
 "pushPuzzles": {
  "ND1": {
   "PZ_C02_A": {
    "dialogs": {
     "many_hint": "D_C02_HINT_PZA_2"
    }
   },
   "PZ_C02_B": {
    "dialogs": {
     "many_hint": "D_C02_HINT_PZB_2"
    }
   }
  },
  "ND2": {
   "PZ_C02_MAIN": {
    "dialogs": {
     "stuck_hint": "D_C02_HINT_PZM_2",
     "many_hint": "D_C02_HINT_PZM_1"
    }
   }
  }
 },
 "triggers": {
  "ND2": [
   {
    "id": "TR_C02_ND2_LOCO",
    "area": [
     6,
     18,
     1,
     2
    ],
    "dialog": "D_C02_ND2_LOCO",
    "requires": {
     "all": [
      {
       "flag": "PZ_C02_MAIN"
      },
      {
       "not": {
        "flag": "_dlg:D_C02_ND2_LOCO"
       }
      }
     ]
    }
   }
  ]
 }
};
window.DIALOGS_PLACEHOLDER_CH02 = [
 "D_C02_DRAFT_NOTE_N01_15_33",
 "D_C02_DRAFT_NOTE_N01_24_18",
 "D_C02_DRAFT_NOTE_N01_35_9",
 "D_C02_DRAFT_NOTE_N01_46_33",
 "D_C02_DRAFT_NOTE_N01_57_33",
 "D_C02_DRAFT_NOTE_N02_23_24",
 "D_C02_DRAFT_NOTE_N02_36_24",
 "D_C02_DRAFT_NOTE_N02_39_41",
 "D_C02_DRAFT_NOTE_N02_5_12",
 "D_C02_DRAFT_NOTE_N03_12_9",
 "D_C02_DRAFT_NOTE_N03_29_37",
 "D_C02_DRAFT_NOTE_N03_2_22",
 "D_C02_DRAFT_NOTE_N03_61_20",
 "D_C02_DRAFT_NOTE_N04_12_12",
 "D_C02_DRAFT_NOTE_N04_30_27",
 "D_C02_DRAFT_NOTE_N04_50_13",
 "D_C02_DRAFT_NOTE_N04_57_22",
 "D_C02_DRAFT_NOTE_N04_66_24",
 "D_C02_DRAFT_NOTE_N05_21_20",
 "D_C02_DRAFT_NOTE_N05_28_11",
 "D_C02_DRAFT_NOTE_N05_47_8",
 "D_C02_DRAFT_NOTE_N05_55_25",
 "D_C02_DRAFT_NOTE_N06_24_31",
 "D_C02_DRAFT_NOTE_N06_37_19",
 "D_C02_DRAFT_NOTE_N06_38_28",
 "D_C02_DRAFT_NOTE_N06_45_19",
 "D_C02_DRAFT_NOTE_ND1_26_33",
 "D_C02_DRAFT_NOTE_ND1_34_35",
 "D_C02_DRAFT_NOTE_ND2_22_25",
 "D_C02_DRAFT_NOTE_ND2_33_3",
 "D_C02_DRAFT_NOTE_ND2_38_8",
 "D_C02_DRAFT_NOTE_ND2_39_28",
 "D_C02_DRAFT_NOTE_ND2_8_17",
 "D_C02_DRAFT_NOTE_NI1_10_9",
 "D_C02_DRAFT_NOTE_NI1_17_4",
 "D_C02_DRAFT_NOTE_NI1_4_6",
 "D_C02_DRAFT_NOTE_NI2_13_4",
 "D_C02_DRAFT_NOTE_NI2_6_6",
 "D_C02_DRAFT_NOTE_NI2_8_4",
 "D_C02_DRAFT_NOTE_NI3_13_10",
 "D_C02_DRAFT_NOTE_NI3_15_5",
 "D_C02_DRAFT_NOTE_NI3_26_15",
 "D_C02_DRAFT_NOTE_NI4_10_4",
 "D_C02_DRAFT_NOTE_NI4_13_8",
 "D_C02_DRAFT_NOTE_NI4_5_14",
 "D_C02_DRAFT_NOTE_WL1_21_28",
 "D_C02_DRAFT_NOTE_WL2_18_15",
 "D_C02_DRAFT_NOTE_WL2_24_14",
 "D_C02_DRAFT_NPC_c02_bq_inn",
 "D_C02_DRAFT_NPC_c02_jf_snack"
];
