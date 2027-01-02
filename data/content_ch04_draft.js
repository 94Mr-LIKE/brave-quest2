/*
 * 勇者大冒險II — 第 4 章內容草稿：劇本對話 241 段、說話者、委託 15 個、對話旗標，以及疊在白模地圖上的 NPC／寶箱設定與觸發區
 * 由工具產生（python tools/build_chapter_maps.py --ch 4 第二遍，讀 content/ch04/*.json；那些檔由 node tools/build_chapter_content.js --ch 4 從細規格匯入），請勿手動修改
 * 除錯專用：不在 index.html 裡。
 */
window.DIALOGS_C04_CONTENT = {
 "D_C04_ARRIVE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "火車鑽進一條好長好長的山洞。"
  },
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "出了山洞，海上有一座像烏龜的島！"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "預告卡說的島！那對面就是……"
  },
  {
   "who": "c04_guide_sis",
   "emotion": "開心",
   "text": "歡迎來宜蘭！這片就是蘭陽平原喔。"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "請問，最近有沒有奇怪的事？"
  },
  {
   "who": "c04_guide_sis",
   "emotion": "擔心",
   "text": "縣史館的李姊姊，一早就在找人幫忙。"
  },
  {
   "who": "c04_guide_sis",
   "emotion": "擔心",
   "text": "聽說展示櫃裡的衣服不見了。"
  },
  {
   "who": "agu",
   "emotion": "驚訝",
   "text": "咕！一定是怪盜！去縣史館！"
  }
 ],
 "D_C04_M1A": [
  {
   "who": "c04_hist_staff",
   "emotion": "擔心",
   "text": "你們是博物館的小偵探？請幫幫忙！"
  },
  {
   "who": "c04_hist_staff",
   "emotion": "擔心",
   "text": "這個櫃子裡，本來放著一件萬民衣。"
  },
  {
   "who": "c04_hist_staff",
   "emotion": "平靜",
   "text": "它屬於李望洋的後代，是李家的。"
  },
  {
   "who": "c04_hist_staff",
   "emotion": "平靜",
   "text": "李家寄放在這裡，請我們代為保管。"
  },
  {
   "who": "hero",
   "emotion": "驚訝",
   "text": "櫃子裡空空的，只有一張藍色卡片。"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「萬民衣，我借走了，一定會還。」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「——怪盜夜光鷗」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「附註：衣服上好多名字，我數不完。」"
  },
  {
   "who": "classmate",
   "emotion": "生氣",
   "text": "又是他！這次連衣服都借！"
  },
  {
   "who": "c04_hist_staff",
   "emotion": "平靜",
   "text": "先幫我看這張宜蘭老地圖，好嗎？"
  },
  {
   "who": "c04_hist_staff",
   "emotion": "平靜",
   "text": "我想知道，他可能往哪些地方去了。"
  }
 ],
 "D_C04_M1B": [
  {
   "who": "c04_hist_staff",
   "emotion": "開心",
   "text": "謝謝！地圖上的地方，你都看懂了。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，萬民衣上，是很多人的名字和心意。"
  },
  {
   "who": "c04_hist_staff",
   "emotion": "平靜",
   "text": "對，以前大家感謝離開的好官，"
  },
  {
   "who": "c04_hist_staff",
   "emotion": "平靜",
   "text": "就一起出錢做衣服，把名字寫上去。"
  },
  {
   "who": "c04_hist_staff",
   "emotion": "擔心",
   "text": "聽說羅東林場的林阿公，也被怪風吹亂東西。"
  },
  {
   "who": "c04_hist_staff",
   "emotion": "擔心",
   "text": "傳藝園區的小美姊姊，也聽到怪鑼鼓聲。"
  }
 ],
 "D_C04_M2A": [
  {
   "who": "c04_log_grandpa",
   "emotion": "擔心",
   "text": "哎呀，我的照片簿……"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "阿公，發生什麼事了？"
  },
  {
   "who": "c04_log_grandpa",
   "emotion": "平靜",
   "text": "我年輕時，在太平山的林場工作。"
  },
  {
   "who": "c04_log_grandpa",
   "emotion": "平靜",
   "text": "今天想把老照片講給小朋友聽。"
  },
  {
   "who": "c04_log_grandpa",
   "emotion": "擔心",
   "text": "結果一陣喀啦喀啦的怪風吹過來，"
  },
  {
   "who": "c04_log_grandpa",
   "emotion": "擔心",
   "text": "5 張照片全被吹散在園區裡了。"
  },
  {
   "who": "agu",
   "emotion": "神祕",
   "text": "咕，喀啦喀啦的風……是機關嗎？"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "我們幫你找！照片會發亮嗎？"
  },
  {
   "who": "c04_log_grandpa",
   "emotion": "開心",
   "text": "哈哈，地上亮亮的，大概就是了。"
  }
 ],
 "D_C04_PHOTO_1": [
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "找到了！一片高高的大樹林。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，這是山上的檜木吧？"
  }
 ],
 "D_C04_PHOTO_2": [
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "小火車載著好多木頭！"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "火車上的木頭比火車還大！"
  }
 ],
 "D_C04_PHOTO_3": [
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "一個大池子，水面上浮著木頭。"
  },
  {
   "who": "agu",
   "emotion": "神祕",
   "text": "咕，跟旁邊的大池子好像。"
  }
 ],
 "D_C04_PHOTO_4": [
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "一個木頭做的小車站。"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "就是那邊那個車站嘛！"
  }
 ],
 "D_C04_PHOTO_5": [
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "一家人站在木頭房子前面笑。"
  },
  {
   "who": "hero",
   "emotion": "驚訝",
   "text": "照片後面卡著一個齒輪，刻著海鷗！"
  },
  {
   "who": "agu",
   "emotion": "生氣",
   "text": "咕！怪風是怪盜的機關吹的！"
  }
 ],
 "D_C04_M2_ORDER": [
  {
   "who": "c04_log_grandpa",
   "emotion": "開心",
   "text": "全部找回來了！謝謝你們。"
  },
  {
   "who": "c04_log_grandpa",
   "emotion": "平靜",
   "text": "可是順序亂掉了，阿公老了記不清。"
  },
  {
   "who": "c04_log_grandpa",
   "emotion": "平靜",
   "text": "木頭是從山上，一路來到羅東的。"
  },
  {
   "who": "c04_log_grandpa",
   "emotion": "平靜",
   "text": "你照木頭走的路，幫我排排看？"
  }
 ],
 "D_C04_M2_WRONG": [
  {
   "who": "c04_log_grandpa",
   "emotion": "平靜",
   "text": "嗯……木頭先到這裡嗎？再想想。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，木頭要先坐火車，才會到車站喔。"
  }
 ],
 "D_C04_M2_STORY": [
  {
   "who": "c04_log_grandpa",
   "emotion": "開心",
   "text": "對了！第一張，是山上的檜木林。"
  },
  {
   "who": "c04_log_grandpa",
   "emotion": "平靜",
   "text": "砍下來的木頭，用小火車載下山。"
  },
  {
   "who": "c04_log_grandpa",
   "emotion": "平靜",
   "text": "火車開到竹林車站，就是那一間。"
  },
  {
   "who": "c04_log_grandpa",
   "emotion": "平靜",
   "text": "木頭從卸木平台，像溜滑梯滾進池子。"
  },
  {
   "who": "c04_log_grandpa",
   "emotion": "平靜",
   "text": "泡在貯木池裡，木頭才不會裂開。"
  },
  {
   "who": "c04_log_grandpa",
   "emotion": "開心",
   "text": "最後一張，是我們一家人。"
  },
  {
   "who": "c04_log_grandpa",
   "emotion": "平靜",
   "text": "現在山上不砍樹了，這裡變成園區。"
  },
  {
   "who": "hero",
   "emotion": "開心",
   "text": "照片裡的地方，現在都還看得到！"
  }
 ],
 "D_C04_M2B": [
  {
   "who": "c04_log_grandpa",
   "emotion": "開心",
   "text": "有空再來，阿公講更多給你聽。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "偵探筆記寫好了：齒輪上有海鷗！"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，傳藝園區的小美姊姊還在等我們。"
  }
 ],
 "D_C04_M3A": [
  {
   "who": "c04_arts_staff",
   "emotion": "擔心",
   "text": "這兩天晚上，河邊都有怪鑼鼓聲。"
  },
  {
   "who": "c04_arts_staff",
   "emotion": "平靜",
   "text": "咚、咚、鏘！可是拍子亂七八糟。"
  },
  {
   "who": "c04_arts_staff",
   "emotion": "神祕",
   "text": "對了，我前天看到一個怪人。"
  },
  {
   "who": "c04_arts_staff",
   "emotion": "平靜",
   "text": "他臉畫得白白的，眉毛畫得長長的，"
  },
  {
   "who": "c04_arts_staff",
   "emotion": "平靜",
   "text": "走路一步一步，好像在台上一樣。"
  },
  {
   "who": "agu",
   "emotion": "神祕",
   "text": "咕！這是線索，阿哲記下來。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "記好了！白臉、長眉毛、台步！"
  },
  {
   "who": "c04_arts_staff",
   "emotion": "開心",
   "text": "我先教你們數鑼鼓的拍子吧。"
  },
  {
   "who": "c04_arts_staff",
   "emotion": "平靜",
   "text": "一小節有 4 拍，敲 4 下剛好一小節。"
  }
 ],
 "D_C04_M3B": [
  {
   "who": "c04_arts_staff",
   "emotion": "開心",
   "text": "答得好！敲 7 拍，就是 7/4 小節。"
  },
  {
   "who": "c04_arts_staff",
   "emotion": "平靜",
   "text": "也可以說是 1 又 3/4 小節。"
  },
  {
   "who": "hero",
   "emotion": "開心",
   "text": "原來拍子也可以用分數算！"
  },
  {
   "who": "c04_arts_staff",
   "emotion": "平靜",
   "text": "記住：鑼鼓要跟著拍子，不能亂敲。"
  },
  {
   "who": "c04_arts_staff",
   "emotion": "擔心",
   "text": "冬山河邊的阿伯說他也看過怪人。"
  },
  {
   "who": "c04_arts_staff",
   "emotion": "擔心",
   "text": "清水地熱煮蛋的阿姨，好像也是。"
  }
 ],
 "D_C04_WIT2": [
  {
   "who": "c04_river_uncle",
   "emotion": "平靜",
   "text": "怪人喔？有啦，昨天在橋邊。"
  },
  {
   "who": "c04_river_uncle",
   "emotion": "驚訝",
   "text": "他說話都拉長音，像在唱歌！"
  },
  {
   "who": "c04_river_uncle",
   "emotion": "平靜",
   "text": "「今～天～天～氣～真～好～」這樣。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "記下來：說話像唱歌！"
  }
 ],
 "D_C04_WIT3": [
  {
   "who": "c04_egg_aunt",
   "emotion": "平靜",
   "text": "你們也來煮蛋嗎？小心燙喔。"
  },
  {
   "who": "c04_egg_aunt",
   "emotion": "驚訝",
   "text": "早上有個人穿繡花長袍來煮蛋。"
  },
  {
   "who": "c04_egg_aunt",
   "emotion": "平靜",
   "text": "袖子長到拖地，蛋都拿不好。"
  },
  {
   "who": "c04_egg_aunt",
   "emotion": "開心",
   "text": "最後還是我幫他撈起來的。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "記下來：繡花長袍、長長的袖子！"
  }
 ],
 "D_C04_RIVER_IDLE_END": [
  {
   "who": "c04_river_uncle",
   "emotion": "開心",
   "text": "晚上那個唱歌的人，沒有再來了。"
  }
 ],
 "D_C04_EGG_IDLE_END": [
  {
   "who": "c04_egg_aunt",
   "emotion": "開心",
   "text": "蛋煮好了，要不要吃一顆？"
  }
 ],
 "D_C04_M4A": [
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "筆記給你看！我們來推理吧！"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "小美姊姊說，怪人的臉白白的、眉毛長長的。"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "還有兩個人也看過他，我們去問問看。"
  },
  {
   "who": "agu",
   "emotion": "神祕",
   "text": "咕，這是哪一種人的打扮呢？"
  }
 ],
 "D_C04_M4_WRONG": [
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "嗯……這個人會唱著說話嗎？"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，再看一次三條線索吧。"
  }
 ],
 "D_C04_M4B": [
  {
   "who": "hero",
   "emotion": "開心",
   "text": "臉譜妝、唱著說話、長長的水袖——"
  },
  {
   "who": "hero",
   "emotion": "開心",
   "text": "怪盜這次扮的是「歌仔戲小生」！"
  },
  {
   "who": "agu",
   "emotion": "開心",
   "text": "咕咕！推理成功！"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，歌仔戲是台灣的戲，要尊重喔。"
  },
  {
   "who": "classmate",
   "emotion": "擔心",
   "text": "石城隧道口的阿姨說，隧道有咚鏘聲。"
  }
 ],
 "D_C04_M5L": [
  {
   "who": "c04_tunnel_staff",
   "emotion": "平靜",
   "text": "隧道今天暫停開放，柵欄先關著。"
  }
 ],
 "D_C04_M5A": [
  {
   "who": "c04_tunnel_staff",
   "emotion": "擔心",
   "text": "隧道裡一直傳出咚、鏘的聲音。"
  },
  {
   "who": "c04_tunnel_staff",
   "emotion": "擔心",
   "text": "地上還多了會發光的怪地板。"
  },
  {
   "who": "c04_tunnel_staff",
   "emotion": "平靜",
   "text": "這條隧道很長，以前是火車走的。"
  },
  {
   "who": "c04_tunnel_staff",
   "emotion": "平靜",
   "text": "現在是腳踏車和走路的人走的。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，裡面沒有小地圖，要記路喔。"
  },
  {
   "who": "c04_tunnel_staff",
   "emotion": "平靜",
   "text": "柵欄打開了。累了可以先出來休息。"
  }
 ],
 "D_C04_KD_A": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "牆邊有一台小小的發條鑼鼓「小咚鏘」。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "說明板：按 Ⓐ 聽題目，照順序踩踏板。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "紅○是咚，黃☆是鏘，藍□是嗒，綠△是叮。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "同一塊踩兩次，要先走出來再踩回去。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "慢慢踩也沒關係，聽幾次都可以。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，我先示範：聽完一次，再開始踩。"
  }
 ],
 "D_C04_KD_A_OK": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "3 顆進度燈一起閃！發條柵欄升起來了。"
  }
 ],
 "D_C04_KD_RETRY": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "「噗」！進度燈全部熄了。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，從頭再來一次。"
  }
 ],
 "D_C04_KD_WEED": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "說明板：水生植物有四種長法。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "① 整株漂在水面（漂浮）。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "② 根在水底、葉子平貼水面（浮葉）。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "③ 整株沉在水裡（沉水）。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "④ 莖和葉伸出水面（挺水）。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "把每盆水草放進一樣長法的水草槽，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "水就會被吸走。"
  }
 ],
 "D_C04_KD_WEED_WRONG": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "水草輕輕浮起來，飄回水草架上。"
  }
 ],
 "D_C04_KD_WEED_OK": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "水草把滲水吸乾了，池底露出階梯！"
  }
 ],
 "D_C04_YD1_SIGN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "解說牌：舊草嶺隧道全長 2,167 公尺。"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "兩千多公尺！難怪走不完。"
  }
 ],
 "D_C04_KD_SECRET1": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "青苔後面，好像有涼涼的風吹出來。"
  },
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "牆輕輕一推，就打開了！"
  }
 ],
 "D_C04_KD_SECRET2": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "牆上有一道裂縫，敲起來空空的。"
  },
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "牆輕輕一推，就打開了！"
  }
 ],
 "D_C04_KD_B": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "這座地板的題目變長了，一共 5 步。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "播放時，木板上會一格一格亮出圖案。"
  }
 ],
 "D_C04_KD_B_OK": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "5 顆燈全亮！西邊的門打開了。"
  }
 ],
 "D_C04_KD_TRACK": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "說明板：4 個四分之一箱，合起來就是 1 整箱。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "把台車推到箱數一樣的終點。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "台車甲 7/4 箱，乙 9/4 箱，丙 11/4 箱。"
  },
  {
   "who": "classmate",
   "emotion": "擔心",
   "text": "終點牌寫的是幾又幾分之幾耶……"
  }
 ],
 "D_C04_KD_TRACK_WRONG": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "台車「咕嚕咕嚕」滑回起點了。"
  }
 ],
 "D_C04_KD_TRACK_OK": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "三台台車都到了！軌道門打開了。"
  },
  {
   "who": "hero",
   "emotion": "開心",
   "text": "7/4 箱就是 1 又 3/4 箱！"
  }
 ],
 "D_C04_TICK_WIN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "滴答號的擺錘停下來，不再滴答響了。"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "燈籠一盞一盞亮回來，小咚鏘可以播了。"
  }
 ],
 "D_C04_KD_C_LOCKED": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "擺錘一直晃，小咚鏘播不出聲音。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，先讓滴答號停下來吧。"
  }
 ],
 "D_C04_KD_C": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "最後的大地板：一共 7 步，分成兩段。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "播放台有「第一段」「第二段」「整首」。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "要從第一段第一步，一路踩到最後一步。"
  }
 ],
 "D_C04_KD_C_OK": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "7 顆燈全亮！主門慢慢打開了。"
  }
 ],
 "D_C04_HINT_KDA_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，先到小咚鏘旁邊按 Ⓐ 聽一次。"
  }
 ],
 "D_C04_HINT_KDA_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，同一個顏色踩兩次，中間先走出來。"
  }
 ],
 "D_C04_HINT_KDB_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，忘了就再聽，聽幾次都可以。"
  }
 ],
 "D_C04_HINT_KDB_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，木板上亮過的圖案，照順序踩。"
  }
 ],
 "D_C04_HINT_KDC_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，先只聽第一段，踩熟了再聽第二段。"
  }
 ],
 "D_C04_HINT_KDC_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，第二段只用兩種顏色，換來換去。"
  }
 ],
 "D_C04_HINT_WEED_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，舊工具間在大隧道的左下方。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，那裡還有一盆水草喔。"
  }
 ],
 "D_C04_HINT_WEED_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，看根有沒有碰到水底、葉子在水上還是水下。"
  }
 ],
 "D_C04_HINT_TRACK_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，7 個四分之一，先湊出 1 整箱，還剩幾個？"
  }
 ],
 "D_C04_HINT_TRACK_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，8 個四分之一是 2 整箱。"
  }
 ],
 "D_C04_TUNNEL_END": [
  {
   "who": "hero",
   "emotion": "驚訝",
   "text": "這是怪盜留下來的！"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "地上有一張大藍圖：鑼和鼓組成的機器人。"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "紙條：「今晚，戲棚外見。」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「附註：衣服我有折好，沒有皺。」"
  },
  {
   "who": "classmate",
   "emotion": "擔心",
   "text": "戲棚外？是傳藝園區那邊嗎？"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，旁邊有一根拉桿，拉下來看看。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "側坑鐵門打開了，可以直接回石城。"
  }
 ],
 "D_C04_TSTAFF_IDLE": [
  {
   "who": "c04_tunnel_staff",
   "emotion": "平靜",
   "text": "隧道的另一頭，就是新北的福隆喔。"
  }
 ],
 "D_C04_TSTAFF_IDLE_END": [
  {
   "who": "c04_tunnel_staff",
   "emotion": "開心",
   "text": "怪地板不見了，隧道又安靜了。"
  },
  {
   "who": "c04_tunnel_staff",
   "emotion": "平靜",
   "text": "騎車進去要慢慢騎，注意前後喔。"
  }
 ],
 "D_C04_M6A": [
  {
   "who": "c04_boat_sis",
   "emotion": "擔心",
   "text": "你們在找「戲棚外」？"
  },
  {
   "who": "c04_boat_sis",
   "emotion": "平靜",
   "text": "傳藝園區靠河的地方，有一片廣場。"
  },
  {
   "who": "c04_boat_sis",
   "emotion": "擔心",
   "text": "這幾天晚上，那裡都有咚鏘聲。"
  },
  {
   "who": "c04_boat_sis",
   "emotion": "平靜",
   "text": "整理中的圍欄，我幫你們打開。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，我們不上真的戲台，在廣場等他。"
  }
 ],
 "D_C04_M6B": [
  {
   "who": "c04_hist_staff",
   "emotion": "開心",
   "text": "萬民衣回來了！謝謝你們！"
  },
  {
   "who": "c04_restorer",
   "emotion": "平靜",
   "text": "衣服很老了，由我來放回櫃子。"
  },
  {
   "who": "c04_restorer",
   "emotion": "平靜",
   "text": "要戴手套，輕輕的、平平的放。"
  },
  {
   "who": "c04_hist_staff",
   "emotion": "平靜",
   "text": "我們會好好替李家保管它。"
  },
  {
   "who": "c04_hist_staff",
   "emotion": "開心",
   "text": "衣服上的名字，一個都沒有少。"
  },
  {
   "who": "director",
   "emotion": "開心",
   "text": "{name}，第 4 枚文物守護章到囉！"
  },
  {
   "who": "director",
   "emotion": "平靜",
   "text": "下一站也要注意安全，拜託了。"
  }
 ],
 "D_C04_ZHE_1": [
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "宜蘭的山洞好長，耳朵都嗡嗡的！"
  }
 ],
 "D_C04_ZHE_EGG": [
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "我第一次自己煮溫泉蛋耶！"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "太好玩了，我都忘記怕野怪了！"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，蛋要放在網袋裡，手不要伸進去。"
  }
 ],
 "D_C04_ZHE_TUNNEL": [
  {
   "who": "classmate",
   "emotion": "擔心",
   "text": "我不打怪，我幫你數拍子！"
  }
 ],
 "D_C04_ZHE_BATTLE_START": [
  {
   "who": "classmate",
   "emotion": "擔心",
   "text": "加油！我在後面幫你看！"
  }
 ],
 "D_C04_ZHE_BATTLE_END": [
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "打贏了！你好穩喔！"
  }
 ],
 "D_C04_STATION_IDLE": [
  {
   "who": "c04_station_staff",
   "emotion": "平靜",
   "text": "要回基隆，在這裡坐火車喔。"
  }
 ],
 "D_C04_STATION_IDLE_END": [
  {
   "who": "c04_station_staff",
   "emotion": "開心",
   "text": "要去頭城嗎？區間車可以直接到。"
  }
 ],
 "D_C04_STATION_SHORTCUT": [
  {
   "who": "c04_station_staff",
   "emotion": "開心",
   "text": "隧道的事解決了？區間車開放囉。"
  },
  {
   "who": "c04_station_staff",
   "emotion": "平靜",
   "text": "以後宜蘭和頭城之間可以坐車來回。"
  }
 ],
 "D_C04_GUIDE_IDLE": [
  {
   "who": "c04_guide_sis",
   "emotion": "平靜",
   "text": "設治紀念館前面，有一棵百年老樟樹。"
  }
 ],
 "D_C04_GUIDE_IDLE_END": [
  {
   "who": "c04_guide_sis",
   "emotion": "開心",
   "text": "萬民衣回來了！大家都在說呢。"
  }
 ],
 "D_C04_GUILD_IDLE": [
  {
   "who": "c04_guild",
   "emotion": "開心",
   "text": "這裡是冒險者公會的宜蘭攤位。"
  },
  {
   "who": "c04_guild",
   "emotion": "平靜",
   "text": "想轉職，要到第 2 章的板橋找公會導師。"
  },
  {
   "who": "c04_guild",
   "emotion": "平靜",
   "text": "先追怪盜再轉，也可以。"
  }
 ],
 "D_C04_GUILD_LOCKED": [
  {
   "who": "c04_guild",
   "emotion": "平靜",
   "text": "條件還沒到，再多練習一下吧。"
  }
 ],
 "D_C04_GUILD_DONE": [
  {
   "who": "c04_guild",
   "emotion": "開心",
   "text": "轉職完成！新的職業要多練習喔。"
  }
 ],
 "D_C04_GUILD_IDLE_END": [
  {
   "who": "c04_guild",
   "emotion": "開心",
   "text": "聽說你抓到怪盜的尾巴了？厲害！"
  }
 ],
 "D_C04_SNACK_IDLE": [
  {
   "who": "c04_snack",
   "emotion": "開心",
   "text": "來喔！用甘蔗煙燻的鴨賞，宜蘭名產喔！"
  },
  {
   "who": "c04_snack",
   "emotion": "開心",
   "text": "吃了身體有力，打怪比較不怕痛！"
  }
 ],
 "D_C04_MEMO_IDLE": [
  {
   "who": "c04_memorial_vol",
   "emotion": "平靜",
   "text": "這棟房子，以前是宜蘭的長官住的家。"
  },
  {
   "who": "c04_memorial_vol",
   "emotion": "平靜",
   "text": "因為大家想留住那棵老樟樹，"
  },
  {
   "who": "c04_memorial_vol",
   "emotion": "開心",
   "text": "房子也一起留下來，變成紀念館。"
  }
 ],
 "D_C04_MEMO_IDLE_END": [
  {
   "who": "c04_memorial_vol",
   "emotion": "開心",
   "text": "老樟樹今天也很有精神喔。"
  }
 ],
 "D_C04_MOB_SCOOTER": [
  {
   "who": "c04_mob_scooter",
   "emotion": "平靜",
   "text": "騎車要戴安全帽，走路要看車喔。"
  }
 ],
 "D_C04_MOB_SCOOTER_END": [
  {
   "who": "c04_mob_scooter",
   "emotion": "開心",
   "text": "怪盜被趕跑了？晚上可以安心囉。"
  }
 ],
 "D_C04_MOB_GRANDMA": [
  {
   "who": "c04_mob_grandma",
   "emotion": "平靜",
   "text": "宜蘭常常下雨，出門要帶傘喔。"
  }
 ],
 "D_C04_MOB_GRANDMA_END": [
  {
   "who": "c04_mob_grandma",
   "emotion": "開心",
   "text": "多謝你！",
   "taigi": "To-siā lí!"
  },
  {
   "who": "c04_mob_grandma",
   "emotion": "開心",
   "text": "（謝謝你！）阿嬤聽說你把衣服找回來了。"
  }
 ],
 "D_C04_LAN_IDLE": [
  {
   "who": "c04_mob_student",
   "emotion": "擔心",
   "text": "今天我生日，可是蛋糕好難分喔。"
  }
 ],
 "D_C04_LAN_IDLE_END": [
  {
   "who": "c04_mob_student",
   "emotion": "開心",
   "text": "下次我生日，你也來嘛！"
  }
 ],
 "D_C04_BACKPACK_IDLE": [
  {
   "who": "c04_mob_cyclist",
   "emotion": "開心",
   "text": "Hello! I am riding around Taiwan."
  }
 ],
 "D_C04_BACKPACK_IDLE_END": [
  {
   "who": "c04_mob_cyclist",
   "emotion": "開心",
   "text": "Thank you! I like Yilan!"
  }
 ],
 "D_C04_MOB_PAINTER": [
  {
   "who": "c04_mob_painter",
   "emotion": "平靜",
   "text": "我在畫老樟樹，葉子好難畫。"
  }
 ],
 "D_C04_MOB_PAINTER_END": [
  {
   "who": "c04_mob_painter",
   "emotion": "開心",
   "text": "畫好了！我把你們也畫進去了。"
  }
 ],
 "D_C04_MOB_VENDOR": [
  {
   "who": "c04_mob_vendor",
   "emotion": "開心",
   "text": "水果新鮮喔！你們是來宜蘭玩的嗎？"
  },
  {
   "who": "c04_mob_vendor",
   "emotion": "平靜",
   "text": "聽說縣史館出事了，大家都在說呢。"
  }
 ],
 "D_C04_LYM_IDLE": [
  {
   "who": "c04_lym_staff",
   "emotion": "平靜",
   "text": "你看，博物館像一座斜斜的山。"
  },
  {
   "who": "c04_lym_staff",
   "emotion": "平靜",
   "text": "旁邊的告示牌，在講頭城搶孤。"
  },
  {
   "who": "c04_lym_staff",
   "emotion": "平靜",
   "text": "我小時候看過一次，大家爬得好高。"
  },
  {
   "who": "c04_lym_staff",
   "emotion": "平靜",
   "text": "很危險，所以不是每年都會辦。"
  }
 ],
 "D_C04_LYM_IDLE_END": [
  {
   "who": "c04_lym_staff",
   "emotion": "開心",
   "text": "下次來，進博物館裡面看看吧。"
  }
 ],
 "D_C04_TCST_IDLE": [
  {
   "who": "c04_tc_station",
   "emotion": "平靜",
   "text": "這裡是頭城車站，要回宜蘭嗎？"
  }
 ],
 "D_C04_TCST_IDLE_END": [
  {
   "who": "c04_tc_station",
   "emotion": "開心",
   "text": "區間車開放了，回宜蘭市很快喔。"
  }
 ],
 "D_C04_AN_IDLE": [
  {
   "who": "c04_beach_kid",
   "emotion": "平靜",
   "text": "那座島，看起來好遠又好近。"
  }
 ],
 "D_C04_AN_IDLE_END": [
  {
   "who": "c04_beach_kid",
   "emotion": "開心",
   "text": "日記寫好了，老師一定會稱讚。"
  }
 ],
 "D_C04_RIDER_IDLE": [
  {
   "who": "c04_cyclist",
   "emotion": "平靜",
   "text": "我剛從隧道騎過來，好涼喔。"
  },
  {
   "who": "c04_cyclist",
   "emotion": "擔心",
   "text": "可是裡面有咚鏘聲，我不敢停。"
  }
 ],
 "D_C04_RIDER_IDLE_END": [
  {
   "who": "c04_cyclist",
   "emotion": "開心",
   "text": "隧道安靜了，再騎一趟！"
  }
 ],
 "D_C04_GRANDPA_IDLE": [
  {
   "who": "c04_log_grandpa",
   "emotion": "平靜",
   "text": "以前，木頭就泡在這個池子裡。"
  }
 ],
 "D_C04_GRANDPA_IDLE_END": [
  {
   "who": "c04_log_grandpa",
   "emotion": "開心",
   "text": "照片簿我放好了，不會再飛走了。"
  }
 ],
 "D_C04_FGUIDE_IDLE": [
  {
   "who": "c04_forest_guide",
   "emotion": "平靜",
   "text": "竹林車站的票口木門，有個祕密喔。"
  },
  {
   "who": "c04_forest_guide",
   "emotion": "平靜",
   "text": "以前用它看小朋友買全票還是半票。"
  }
 ],
 "D_C04_FGUIDE_IDLE_END": [
  {
   "who": "c04_forest_guide",
   "emotion": "開心",
   "text": "你比票口木門高了嗎？去量量看！"
  }
 ],
 "D_C04_POND_IDLE": [
  {
   "who": "c04_pond_kid",
   "emotion": "平靜",
   "text": "這個池子裡，有好多種水草喔。"
  }
 ],
 "D_C04_POND_IDLE_END": [
  {
   "who": "c04_pond_kid",
   "emotion": "開心",
   "text": "我現在認得浮在水面上的那種了！"
  }
 ],
 "D_C04_MOB_PHOTO": [
  {
   "who": "c04_mob_photographer",
   "emotion": "平靜",
   "text": "噓，我在拍鳥，小聲一點喔。"
  },
  {
   "who": "c04_mob_photographer",
   "emotion": "平靜",
   "text": "藍色長尾巴的是臺灣藍鵲，不要嚇牠。"
  }
 ],
 "D_C04_MOB_PHOTO_END": [
  {
   "who": "c04_mob_photographer",
   "emotion": "開心",
   "text": "拍到了！機關不吵，鳥都回來了。"
  }
 ],
 "D_C04_ARTS_IDLE": [
  {
   "who": "c04_arts_staff",
   "emotion": "平靜",
   "text": "文昌街這邊，有很多老手藝喔。"
  }
 ],
 "D_C04_ARTS_IDLE_END": [
  {
   "who": "c04_arts_staff",
   "emotion": "開心",
   "text": "鑼鼓聲又照著拍子了，真好聽。"
  }
 ],
 "D_C04_BOAT_IDLE": [
  {
   "who": "c04_boat_sis",
   "emotion": "平靜",
   "text": "划船要穿救生衣，聽工作人員的話。"
  }
 ],
 "D_C04_BOAT_IDLE_END": [
  {
   "who": "c04_boat_sis",
   "emotion": "開心",
   "text": "廣場安靜了，晚上的河好漂亮。"
  }
 ],
 "D_C04_CRAFT_IDLE": [
  {
   "who": "c04_craft_uncle",
   "emotion": "平靜",
   "text": "這條是魯班街，我在這裡做木工。"
  }
 ],
 "D_C04_CRAFT_IDLE_END": [
  {
   "who": "c04_craft_uncle",
   "emotion": "開心",
   "text": "怪盜的機關也是木頭做的？手真巧。"
  }
 ],
 "D_C04_MOB_FAMILY": [
  {
   "who": "c04_mob_tourist",
   "emotion": "平靜",
   "text": "龍坡階梯上的拼貼畫，是小朋友做的喔。"
  }
 ],
 "D_C04_MOB_FAMILY_END": [
  {
   "who": "c04_mob_tourist",
   "emotion": "開心",
   "text": "我們明天要去騎腳踏車！"
  }
 ],
 "D_C04_NIGHT_IDLE": [
  {
   "who": "c04_night_staff",
   "emotion": "擔心",
   "text": "廣場那邊有鑼鼓聲，要小心喔。"
  },
  {
   "who": "c04_night_staff",
   "emotion": "平靜",
   "text": "劇場和祠堂不要進去，在廣場就好。"
  }
 ],
 "D_C04_Y05_AFTER": [
  {
   "who": "c04_night_staff",
   "emotion": "開心",
   "text": "晚上的冬山河，又安安靜靜了。"
  }
 ],
 "D_C04_ATAYAL_IDLE": [
  {
   "who": "c04_atayal_youth",
   "emotion": "開心",
   "text": "lokah su!"
  },
  {
   "who": "c04_atayal_youth",
   "emotion": "平靜",
   "text": "這是泰雅族語的問候，你好的意思。"
  },
  {
   "who": "c04_atayal_youth",
   "emotion": "平靜",
   "text": "我是大同鄉的泰雅族人，在這裡導覽。"
  },
  {
   "who": "hero",
   "emotion": "開心",
   "text": "lokah su!"
  }
 ],
 "D_C04_ATAYAL_IDLE_END": [
  {
   "who": "c04_atayal_youth",
   "emotion": "開心",
   "text": "lokah su! 解說卡又可以用了。"
  },
  {
   "who": "c04_atayal_youth",
   "emotion": "平靜",
   "text": "我們族裡有人會做口簧琴，很好聽。"
  }
 ],
 "D_C04_HOT_IDLE": [
  {
   "who": "c04_hot_staff",
   "emotion": "平靜",
   "text": "河床的熱水池很燙，要在欄杆外看。"
  },
  {
   "who": "c04_hot_staff",
   "emotion": "平靜",
   "text": "煮蛋請在煮食池，用網袋裝好。"
  }
 ],
 "D_C04_WEN_IDLE": [
  {
   "who": "c04_egg_kid",
   "emotion": "擔心",
   "text": "沙漏一下就漏完，我數不清幾次。"
  }
 ],
 "D_C04_WEN_IDLE_END": [
  {
   "who": "c04_egg_kid",
   "emotion": "開心",
   "text": "蛋煮好了！分你一顆。"
  }
 ],
 "D_C04_INN_IDLE": [
  {
   "who": "c04_inn",
   "emotion": "平靜",
   "text": "陳館長打過電話了，好好休息喔。"
  },
  {
   "who": "c04_inn",
   "emotion": "平靜",
   "text": "天氣好的時候，窗外好像看得到龜山島。"
  }
 ],
 "D_C04_INN_IDLE_END": [
  {
   "who": "c04_inn",
   "emotion": "開心",
   "text": "辛苦了！今晚可以睡個好覺。"
  }
 ],
 "D_C04_HIST_IDLE": [
  {
   "who": "c04_hist_staff",
   "emotion": "擔心",
   "text": "萬民衣很怕光，也怕被弄皺……"
  }
 ],
 "D_C04_HIST_IDLE_END": [
  {
   "who": "c04_hist_staff",
   "emotion": "開心",
   "text": "萬民衣在櫃子裡，好好的喔。"
  }
 ],
 "D_C04_HVOL_IDLE": [
  {
   "who": "c04_hist_vol",
   "emotion": "平靜",
   "text": "宜蘭以前叫「噶瑪蘭」，你知道嗎？"
  },
  {
   "who": "c04_hist_vol",
   "emotion": "平靜",
   "text": "玻璃櫃裡的小卡片有寫，去看看吧。"
  }
 ],
 "D_C04_HVOL_IDLE_END": [
  {
   "who": "c04_hist_vol",
   "emotion": "開心",
   "text": "後來有噶瑪蘭族人搬到花蓮、台東海邊。"
  }
 ],
 "D_C04_SHOP_IDLE": [
  {
   "who": "c04_shop",
   "emotion": "開心",
   "text": "藥草、點心都有，出門前帶一點！"
  }
 ],
 "D_C04_SMITH_IDLE": [
  {
   "who": "c04_smith",
   "emotion": "平靜",
   "text": "我以前修腳踏車，現在也修裝備。"
  }
 ],
 "D_C04_S1A": [
  {
   "who": "c04_memorial_vol",
   "emotion": "平靜",
   "text": "這是很久以前，宜蘭街上的照片。"
  },
  {
   "who": "c04_memorial_vol",
   "emotion": "平靜",
   "text": "這張是今天的。你看，哪裡不一樣？"
  },
  {
   "who": "c04_memorial_vol",
   "emotion": "平靜",
   "text": "家鄉住了哪些人，我們一起來看。"
  }
 ],
 "D_C04_S1B": [
  {
   "who": "c04_memorial_vol",
   "emotion": "開心",
   "text": "答得真好！家鄉的人越來越多樣了。"
  }
 ],
 "D_C04_S2A": [
  {
   "who": "c04_mob_student",
   "emotion": "擔心",
   "text": "每個蛋糕切成 4 塊，我拿了 9 塊。"
  },
  {
   "who": "c04_mob_student",
   "emotion": "擔心",
   "text": "這樣是幾個又幾分之幾個蛋糕？"
  }
 ],
 "D_C04_S2B": [
  {
   "who": "c04_mob_student",
   "emotion": "開心",
   "text": "是 2 又 1/4 個！謝謝你！"
  }
 ],
 "D_C04_S3A": [
  {
   "who": "c04_mob_cyclist",
   "emotion": "開心",
   "text": "Hi! What's your name?"
  },
  {
   "who": "classmate",
   "emotion": "擔心",
   "text": "他在問名字！要怎麼回答？"
  }
 ],
 "D_C04_S3B": [
  {
   "who": "c04_mob_cyclist",
   "emotion": "開心",
   "text": "Nice to meet you! Bye!"
  }
 ],
 "D_C04_S4A": [
  {
   "who": "c04_lym_staff",
   "emotion": "平靜",
   "text": "博物館的樣子，學的是海邊的單面山。"
  },
  {
   "who": "c04_lym_staff",
   "emotion": "平靜",
   "text": "最高的地方，朝著龜山島喔。"
  },
  {
   "who": "c04_lym_staff",
   "emotion": "開心",
   "text": "我出幾題考考你們！"
  }
 ],
 "D_C04_S4B": [
  {
   "who": "c04_lym_staff",
   "emotion": "開心",
   "text": "全對！外牆的石頭，是照音樂排的喔。"
  }
 ],
 "D_C04_S5A": [
  {
   "who": "c04_beach_kid",
   "emotion": "平靜",
   "text": "龜山島好遠，可是每天都看得到。"
  },
  {
   "who": "c04_beach_kid",
   "emotion": "擔心",
   "text": "日記要怎麼寫？幫我挑字好嗎？"
  }
 ],
 "D_C04_S5B": [
  {
   "who": "c04_beach_kid",
   "emotion": "開心",
   "text": "就寫「又遠又近的島」！好棒！"
  }
 ],
 "D_C04_S6A": [
  {
   "who": "c04_pond_kid",
   "emotion": "平靜",
   "text": "有的水草葉子浮著，有的泡在水裡。"
  },
  {
   "who": "c04_pond_kid",
   "emotion": "擔心",
   "text": "它們叫什麼？你可以教我嗎？"
  }
 ],
 "D_C04_S6B": [
  {
   "who": "c04_pond_kid",
   "emotion": "開心",
   "text": "原來水草也分好多種！謝謝！"
  }
 ],
 "D_C04_S7A": [
  {
   "who": "c04_atayal_youth",
   "emotion": "擔心",
   "text": "我做的解說卡，被跳跳溫泉蛋撞飛了。"
  },
  {
   "who": "c04_atayal_youth",
   "emotion": "平靜",
   "text": "一共 3 張，寫著地熱的小知識。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，是一跳一跳、冒白煙的蛋吧。"
  }
 ],
 "D_C04_S7B": [
  {
   "who": "c04_atayal_youth",
   "emotion": "開心",
   "text": "3 張都回來了！謝謝你。"
  },
  {
   "who": "c04_atayal_youth",
   "emotion": "開心",
   "text": "lokah su! 下次再來玩。"
  },
  {
   "who": "c04_atayal_youth",
   "emotion": "平靜",
   "text": "lokah su 是泰雅族語的問候，你好的意思。"
  }
 ],
 "D_C04_S8A": [
  {
   "who": "c04_egg_kid",
   "emotion": "平靜",
   "text": "這個沙漏，漏一次是半分鐘。"
  },
  {
   "who": "c04_egg_kid",
   "emotion": "擔心",
   "text": "我翻了 5 次，一共幾分鐘呢？"
  }
 ],
 "D_C04_S8B": [
  {
   "who": "c04_egg_kid",
   "emotion": "開心",
   "text": "是 2 又 1/2 分鐘！算得好快！"
  }
 ],
 "D_C04_PRANK_Y01": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "「噗！」寶箱裡跳出一張藍色卡片！"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "是怪盜的冷笑話卡！我念給你聽。"
  }
 ],
 "D_C04_PRANK_Y03": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "「咚鏘！」寶箱裡跳出一張藍色卡片！"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，又是冷笑話……"
  }
 ],
 "D_C04_PRANK_Y04": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "「嘩啦！」寶箱裡跳出一張藍色卡片！"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "怪盜又來了！這張我來念！"
  }
 ],
 "D_C04_BOSS_1A": [
  {
   "who": "c04_xiaosheng",
   "emotion": "開心",
   "text": "來～者～何～人～？"
  },
  {
   "who": "c04_xiaosheng",
   "emotion": "神祕",
   "text": "本小生～今晚～在此～練功～！"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "白臉、長眉毛、說話像唱歌……"
  },
  {
   "who": "c04_xiaosheng",
   "emotion": "開心",
   "text": "小朋友，跟著鑼鼓踩步，敢不敢？"
  },
  {
   "who": "dongqiang",
   "emotion": "生氣",
   "text": "（咚、咚、鏘！咚、咚、鏘！）"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，跟著拍子，一步一步來。"
  }
 ],
 "D_C04_BOSS_1B": [
  {
   "who": "hero",
   "emotion": "開心",
   "text": "咚、咚、鏘！我照拍子踩了！"
  },
  {
   "who": "c04_xiaosheng",
   "emotion": "驚訝",
   "text": "哼，我也會！咚、鏘、咚……咦？"
  },
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "長長的水袖，被咚鏘號的鼓棒捲住了！"
  },
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "「嘶——」袖子扯開，露出藍色的斗篷邊。"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "是怪盜的藍斗篷！"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "長袍一甩，藍色斗篷在夜風裡飄起來。"
  },
  {
   "who": "kaito",
   "emotion": "開心",
   "text": "沒錯！我就是怪盜夜光鷗！"
  },
  {
   "who": "kaito",
   "emotion": "生氣",
   "text": "不准笑！是咚鏘號先亂敲的！"
  },
  {
   "who": "kaito",
   "emotion": "開心",
   "text": "上吧，發條鑼鼓咚鏘號！"
  },
  {
   "who": "dongqiang",
   "emotion": "生氣",
   "text": "（咚咚咚鏘——！）"
  },
  {
   "who": "agu",
   "emotion": "驚訝",
   "text": "咕！好大聲，小心耳朵！"
  }
 ],
 "D_C04_BOSS_2_WIN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "咚鏘號敲出最後一聲「鏘——」，就安靜下來了。"
  },
  {
   "who": "kaito",
   "emotion": "驚訝",
   "text": "哇！耳朵嗡嗡嗡……頭好暈……"
  },
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "怪盜轉了三圈，一屁股坐在地上。"
  },
  {
   "who": "kaito",
   "emotion": "生氣",
   "text": "我是故意坐下來的！是休息！"
  },
  {
   "who": "kaito",
   "emotion": "平靜",
   "text": "萬民衣在木盒裡，折得好好的。"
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
 "D_C04_BOSS_ESCAPE": [
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "木盒裡，萬民衣折得平平的。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "衣服上真的有好多名字耶。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，我們不要摸，直接送回縣史館。"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "預告卡我來念，寫進筆記！"
  }
 ],
 "D_C04_CARD_NEXT": [
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "會跳龍門的魚……是什麼魚？"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "湖的名字就是那種魚，我們再想想。"
  },
  {
   "who": "agu",
   "emotion": "開心",
   "text": "咕，想不出來可以按「問阿咕」。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "附註說還聽得到，一定很吵啦！"
  }
 ],
 "D_C04_LOCK_Y02_TUNNEL": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "隧道口的柵欄關著。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，案子查清楚，再問旁邊的管理阿姨。"
  }
 ],
 "D_C04_LOCK_Y02_SERVICE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "小鐵門鎖著，從外面打不開。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，也許隧道裡面，有辦法打開。"
  }
 ],
 "D_C04_LOCK_Y04_FENCE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "圍欄關著，裡面還在整理。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，案子查完，再去找划船區的姊姊。"
  }
 ],
 "D_C04_LOCK_YD1_FENCE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "發條柵欄關著，抬不起來。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，有人在咚咚鏘鏘，去聽聽看吧。"
  }
 ],
 "D_C04_LOCK_YD1_POOL": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "池子裡都是水，走不過去。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，池子旁邊有說明板，先讀讀看吧。"
  }
 ],
 "D_C04_LOCK_YD2_SIDE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "小鐵門鎖著，推不開。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，怪盜好像在房間裡留了東西。"
  }
 ],
 "D_C04_LOCK_YD2_WEST": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "門關得緊緊的，推不開。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，小咚鏘又在打拍子，去聽聽看吧。"
  }
 ],
 "D_C04_LOCK_YD2_TRACK": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "軌道前面的門，還關著。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，台車旁邊有說明板，先讀讀看吧。"
  }
 ],
 "D_C04_LOCK_YD2_MAIN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "主門關得緊緊的，推不開。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，要聽清楚拍子，太吵可不行喔。"
  }
 ],
 "D_C04_LOCK_YD2_LEVER": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，地上那張大藍圖，先看看吧。"
  }
 ],
 "D_C04_HID_YI1_STORE": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，裡面放著布和籃子，後面沒有路。"
  }
 ],
 "D_C04_HINT_M1_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，李姊姊想知道，怪盜可能去了哪裡。"
  }
 ],
 "D_C04_HINT_M1_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，先看地圖角落的圖例，再找地名。"
  }
 ],
 "D_C04_HINT_M2_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，地上亮亮的地方，就是照片喔。"
  }
 ],
 "D_C04_HINT_M2_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，照片散在大池子和車站那一帶。"
  }
 ],
 "D_C04_HINT_M2O_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，木頭是從山上，一路來到羅東的。"
  }
 ],
 "D_C04_HINT_M2O_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，木頭坐火車下山，先到哪裡下車？"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，下車以後，木頭又被放到哪裡呢？"
  }
 ],
 "D_C04_HINT_M3_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，小美姊姊說，一小節有 4 拍。"
  }
 ],
 "D_C04_HINT_M3_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，7 拍比 4 拍多幾拍？"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，多出來的拍子，還不滿一小節喔。"
  }
 ],
 "D_C04_HINT_M4_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，白白的臉、說話像唱歌、長長的袖子。"
  }
 ],
 "D_C04_HINT_M4_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，哪一種戲的演員，會這樣打扮呢？"
  }
 ],
 "D_C04_HINT_M4C2_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，冬山河邊散步的人很多，去問問看。"
  }
 ],
 "D_C04_HINT_M4C2_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，冬山河就在傳藝園區旁邊。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，從羅東往東走，就會到。"
  }
 ],
 "D_C04_HINT_M4C3_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，有人在煮蛋的地方看過他。"
  }
 ],
 "D_C04_HINT_M4C3_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，清水地熱在羅東西邊的山裡。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，煮蛋的阿姨就在煮蛋的地方。"
  }
 ],
 "D_C04_HINT_M5_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，石城隧道口的管理阿姨在等我們。"
  }
 ],
 "D_C04_HINT_M5_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，石城在頭城那一帶的海邊。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，從宜蘭市往北走，就到頭城。"
  }
 ],
 "D_C04_HINT_M6_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，鑼鼓聲從河邊的廣場傳過來了。"
  }
 ],
 "D_C04_HINT_M6_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，河岸廣場在傳藝園區的南邊。"
  }
 ],
 "D_C04_HINT_M6R_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，萬民衣要送回原本寄放的地方。"
  }
 ],
 "D_C04_HINT_M6R_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，李姊姊在宜蘭縣史館等我們。"
  }
 ],
 "D_C04_HINT_CARD_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，會跳龍門的魚，是哪一種魚呢？"
  }
 ],
 "D_C04_HINT_CARD_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，過年的圖畫裡，常有紅色的大魚往上跳。"
  }
 ],
 "D_C04_HINT_SIDE": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，再問問委託人要找什麼。"
  }
 ],
 "D_C04_KD_WEED_PICK": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "拿起了 {n} 盆水草，手上一共有 {n2} 盆。"
  },
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "走到水草槽旁邊按 Ⓐ，把水草放進去。"
  }
 ],
 "D_C04_KD_WEED_RIGHT": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "放對了！水草穩穩的站在槽裡。"
  },
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "還有 {n} 個槽是空的。"
  }
 ],
 "D_C04_KD_TRACK_RIGHT": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "喀啦喀啦……台車穩穩的停在終點了！"
  },
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "還剩 {n} 台台車要推。"
  }
 ],
 "D_C04_KD_WEED_EMPTY": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，手上沒有水草喔，先去拿水草盆吧。"
  }
 ],
 "D_C04_KD_WEED_LOCKED": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "水草槽喀喀喀的晃個不停，水草放不進去。"
  },
  {
   "who": "agu",
   "emotion": "擔心",
   "text": "咕，是守在水閘旁的機關怪軋軋號！先打倒它吧。"
  }
 ],
 "D_C04_KD_WEED_PANEL": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "看根和葉子，長在水的哪裡。"
  }
 ],
 "D_C04_DRAFT_NPC_c04_kavalan_elder": [
  {
   "who": "c04_kavalan_elder",
   "emotion": "開心",
   "text": "nengi isu！這是噶瑪蘭語的「你好」。"
  },
  {
   "who": "c04_kavalan_elder",
   "emotion": "平靜",
   "text": "我在博物館當志工老師，教小朋友老故事。"
  }
 ],
 "D_C04_DRAFT_NPC_c04_kavalan_elder_d": [
  {
   "who": "c04_kavalan_elder_d",
   "emotion": "開心",
   "text": "nengi isu！這是噶瑪蘭語的「你好」。"
  },
  {
   "who": "c04_kavalan_elder_d",
   "emotion": "平靜",
   "text": "碼頭邊的繩子，我幫你們扶好了。要去蘆葦水道，跟我說一聲就好。"
  },
  {
   "who": "c04_kavalan_elder_d",
   "emotion": "平靜",
   "text": "在水道裡迷路，就朝碼頭的黃燈回來。"
  }
 ],
 "D_C04_MOB_VENDOR_END": [
  {
   "who": "c04_mob_vendor",
   "emotion": "開心",
   "text": "萬民衣找回來了？來，請你吃一片水果！"
  }
 ],
 "D_C04_DRAFT_NOTE_Y02_28_10_AFTER": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "小鐵門打開了，可以從這裡進隧道。"
  }
 ],
 "D_C04_YK_STORY": [
  {
   "who": "c04_kavalan_elder_d",
   "emotion": "神祕",
   "text": "抬頭看，星星好多吧？我說個故事。"
  },
  {
   "who": "c04_kavalan_elder_d",
   "emotion": "平靜",
   "text": "很久很久以前，我們的祖先住在南方的島。"
  },
  {
   "who": "c04_kavalan_elder_d",
   "emotion": "平靜",
   "text": "有一天，他們坐上船，往北邊出發。"
  },
  {
   "who": "c04_kavalan_elder_d",
   "emotion": "平靜",
   "text": "他們經過一個叫 Sanasai 的地方，"
  },
  {
   "who": "c04_kavalan_elder_d",
   "emotion": "平靜",
   "text": "又划了好久好久，看到一片大平原。"
  },
  {
   "who": "c04_kavalan_elder_d",
   "emotion": "開心",
   "text": "就是這裡，蘭陽平原。祖先就住下來了。"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "在大海上，怎麼知道要往哪裡划？"
  },
  {
   "who": "c04_kavalan_elder_d",
   "emotion": "平靜",
   "text": "老人家說，晚上就看星星。"
  },
  {
   "who": "c04_kavalan_elder_d",
   "emotion": "平靜",
   "text": "今天，我們也用星星找路。"
  },
  {
   "who": "c04_kavalan_elder_d",
   "emotion": "平靜",
   "text": "每個水道口都有觀星台，先抬頭看。"
  },
  {
   "who": "c04_kavalan_elder_d",
   "emotion": "平靜",
   "text": "最亮的三顆星排成什麼形狀，記住。"
  },
  {
   "who": "c04_kavalan_elder_d",
   "emotion": "平靜",
   "text": "再找刻著一樣形狀的木樁，划進去。"
  },
  {
   "who": "c04_kavalan_elder_d",
   "emotion": "平靜",
   "text": "划錯也不怕，水流會把你推回來。"
  },
  {
   "who": "c04_kavalan_elder_d",
   "emotion": "平靜",
   "text": "想回來，就往碼頭這盞燈划。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "故事冊多了一頁：〈從 Sanasai 來〉。"
  }
 ],
 "D_C04_HINT_TICK_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，軌道門後面有滴答聲，小心走。"
  }
 ],
 "D_C04_HINT_TICK_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，先把體力補滿，再去找滴答號。"
  }
 ],
 "D_C04_HINT_BENCH_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，往小咚鏘的右邊走，看看地上。"
  }
 ],
 "D_C04_HINT_BENCH_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，看完藍圖，再去拉旁邊的拉桿。"
  }
 ],
 "D_C04_HINT_SIDE_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，再問問委託人要找什麼。"
  }
 ],
 "D_C04_HINT_SIDE_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，打開筆記，看看委託寫了什麼。"
  }
 ],
 "D_C04_HINT_NEXT_START_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，縣史館的李姊姊好像很著急。"
  }
 ],
 "D_C04_HINT_NEXT_START_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，宜蘭縣史館就在宜蘭市裡。"
  }
 ],
 "D_C04_HINT_NEXT_M23_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，林阿公和小美姊姊都遇到怪事了。"
  }
 ],
 "D_C04_HINT_NEXT_M23_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，兩邊都要去，先去哪邊都可以。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，從宜蘭市往南走，就到羅東。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，從羅東往東走，就到傳藝園區。"
  }
 ],
 "D_C04_HINT_NEXT_M2_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，林阿公的東西被怪風吹亂了。"
  }
 ],
 "D_C04_HINT_NEXT_M2_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，林阿公在羅東林業文化園區。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，從宜蘭市往南走，就到羅東。"
  }
 ],
 "D_C04_HINT_NEXT_M3_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，小美姊姊那邊，也有怪事。"
  }
 ],
 "D_C04_HINT_NEXT_M3_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，小美姊姊在傳藝園區。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，從羅東往東走，就到傳藝園區。"
  }
 ],
 "D_C04_HINT_NEXT_M4_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，阿哲好像有話想說。"
  }
 ],
 "D_C04_HINT_NEXT_M4_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，阿哲就跟在你後面，轉身找他。"
  }
 ],
 "D_C04_HINT_NEXT_M5_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，隧道那邊，有咚鏘咚鏘的聲音。"
  }
 ],
 "D_C04_HINT_NEXT_M5_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，去頭城的石城隧道口找管理阿姨。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，從宜蘭市往北走，就到頭城。"
  }
 ],
 "D_C04_HINT_NEXT_M6_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，紙條寫著：今晚，戲棚外見。"
  }
 ],
 "D_C04_HINT_NEXT_M6_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，冬山河划船區的大姊姊很熟河邊。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，從羅東往東走，就到冬山河。"
  }
 ],
 "D_C04_FAINT": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "差一點點！休息一下，再試一次。"
  },
  {
   "who": "agu",
   "emotion": "開心",
   "text": "金幣和道具都還在，休息好再出發！"
  }
 ],
 "D_C04_HINT_M6F_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，萬民衣還在廣場，往南邊找找看。"
  }
 ],
 "D_C04_HINT_M6F_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，圓環下面有一個木盒，走過去看看。"
  }
 ],
 "D_C04_HID_YI2_FRAME": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "小角落的牆上，掛著一個舊相框。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "照片放太久，已經看不清楚了。"
  }
 ],
 "D_C04_HID_YI3_STORE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "門後面，堆著木箱和一個木桶。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，這裡只放東西，後面沒有路。"
  }
 ],
 "D_C04_S9A": [
  {
   "who": "c04_kavalan_elder",
   "emotion": "擔心",
   "text": "唉，我上課要用的陶罐，被叼走了。"
  },
  {
   "who": "c04_kavalan_elder",
   "emotion": "平靜",
   "text": "那是淇武蘭挖出來的陶罐，做的複製品。"
  },
  {
   "who": "c04_kavalan_elder",
   "emotion": "平靜",
   "text": "淇武蘭，是噶瑪蘭族以前住的村子。"
  },
  {
   "who": "c04_kavalan_elder",
   "emotion": "擔心",
   "text": "一隻發條水鳥把它叼走，摔成 4 片……"
  },
  {
   "who": "c04_kavalan_elder",
   "emotion": "擔心",
   "text": "全掉進冬山河下游的水道裡了。"
  },
  {
   "who": "c04_kavalan_elder",
   "emotion": "平靜",
   "text": "那裡是我們老人家以前捕魚的地方。"
  },
  {
   "who": "c04_kavalan_elder",
   "emotion": "開心",
   "text": "我帶你們去！傍晚在冬山河碼頭見。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，傍晚到冬山河的碼頭找伯伯吧。"
  }
 ],
 "D_C04_S9_WAIT": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "（伯伯已經先去冬山河的碼頭了。）"
  }
 ],
 "D_C04_HISTVOL_S9": [
  {
   "who": "c04_hist_vol",
   "emotion": "平靜",
   "text": "噶瑪蘭族的伯伯也在找你們？"
  },
  {
   "who": "c04_hist_vol",
   "emotion": "開心",
   "text": "他最會講噶瑪蘭族的故事了。"
  }
 ],
 "D_C04_YK_DOCK": [
  {
   "who": "c04_kavalan_elder_d",
   "emotion": "開心",
   "text": "nengi isu！你們來了。"
  },
  {
   "who": "c04_kavalan_elder_d",
   "emotion": "平靜",
   "text": "這是噶瑪蘭語的「你好」。"
  },
  {
   "who": "c04_kavalan_elder_d",
   "emotion": "平靜",
   "text": "天快黑了，星星出來，就能出發。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "竹筏慢慢划進高高的蘆葦叢裡。"
  }
 ],
 "D_C04_YK_WRONG": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "水道越來越窄，蘆葦擋住了。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "水流輕輕把竹筏推了回去。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，木樁的形狀，和天上的不一樣吧？"
  }
 ],
 "D_C04_YK_WRONG_SHORT": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "水流把竹筏推回水道口了。"
  }
 ],
 "D_C04_YK_SHARD": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "木板上有一塊陶片！撿起來。"
  }
 ],
 "D_C04_YK_SHARD_GRASS": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "草叢旁有一塊陶片！撿起來。"
  }
 ],
 "D_C04_YK_ISLAND": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "水道盡頭，是一座長滿草的小島。"
  },
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "最後一塊陶片，就在草叢旁邊。"
  }
 ],
 "D_C04_YK_ISLAND_ALL": [
  {
   "who": "agu",
   "emotion": "開心",
   "text": "咕！四片都找到了，回碼頭吧。"
  }
 ],
 "D_C04_S9B": [
  {
   "who": "c04_kavalan_elder_d",
   "emotion": "開心",
   "text": "四片都找回來了！我們來拼拼看。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "四片陶片拼在一起，變回一個陶罐。"
  },
  {
   "who": "c04_kavalan_elder_d",
   "emotion": "平靜",
   "text": "很久以前，淇武蘭的人就用這種罐子。"
  },
  {
   "who": "c04_kavalan_elder_d",
   "emotion": "平靜",
   "text": "挖出來的東西，告訴我們祖先怎麼生活。"
  },
  {
   "who": "c04_kavalan_elder_d",
   "emotion": "開心",
   "text": "你們像祖先一樣，看星星找到路了。"
  },
  {
   "who": "c04_kavalan_elder_d",
   "emotion": "開心",
   "text": "明天博物館前有「噶瑪蘭回家日」，來玩！"
  }
 ],
 "D_C04_YK_LEAVE": [
  {
   "who": "c04_kavalan_elder_d",
   "emotion": "平靜",
   "text": "要先回去嗎？我划你們回碼頭邊。"
  }
 ],
 "D_C04_KAVALAN_DAY": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "隔天，伯伯在蘭陽博物館前等你。"
  },
  {
   "who": "c04_kavalan_elder",
   "emotion": "開心",
   "text": "歡迎來到「噶瑪蘭回家日」！"
  },
  {
   "who": "c04_kavalan_elder",
   "emotion": "平靜",
   "text": "很多族人後來搬到花蓮、臺東的海邊。"
  },
  {
   "who": "c04_kavalan_elder",
   "emotion": "開心",
   "text": "這一天，族人會回到宜蘭，一起說說老故事。"
  },
  {
   "who": "c04_kavalan_elder",
   "emotion": "平靜",
   "text": "來，跟我說一次：nengi isu！"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "nengi isu！"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，花蓮的海邊，下一章也許會遇到。"
  }
 ],
 "D_C04_KAVALAN_IDLE": [
  {
   "who": "c04_kavalan_elder",
   "emotion": "開心",
   "text": "nengi isu！陶罐拼好了，上課就能用。"
  }
 ],
 "D_C04_ATAYAL_STONE": [
  {
   "who": "c04_atayal_youth",
   "emotion": "平靜",
   "text": "我們這一群的老人家說，祖先是從大石頭"
  },
  {
   "who": "c04_atayal_youth",
   "emotion": "平靜",
   "text": "裂開的地方走出來的，在南投的山上。"
  },
  {
   "who": "c04_atayal_youth",
   "emotion": "開心",
   "text": "新竹那邊的泰雅族，說的山不一樣喔。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "偵探筆記記下：泰雅族也有大石頭的故事。"
  }
 ],
 "D_C04_HINT_YK_STAR_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，伯伯說，祖先是看著星星划船來的。"
  }
 ],
 "D_C04_HINT_YK_STAR_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，先到觀星台看天上的形狀，再找一樣的木樁。"
  }
 ],
 "D_C04_CARD_QIWULAN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "淇武蘭在宜蘭礁溪，是噶瑪蘭族以前住過的村子。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "那裡挖出很多陶罐、珠子和生活用品，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "讓我們知道很久以前的人怎麼生活。"
  }
 ],
 "D_C04_YK_DECK_1": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "抬頭看……最亮的三顆星，連成一個形狀。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "看清楚了，是一條直線。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "這裡只有兩個水道口，找一樣形狀的木樁吧。"
  }
 ],
 "D_C04_YK_DECK_2": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "抬頭看……最亮的三顆星，連成一個形狀。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "看清楚了，是一個三角形。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "找刻著一樣形狀的木樁吧。"
  }
 ],
 "D_C04_YK_DECK_3": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "抬頭看……最亮的三顆星，連成一個形狀。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "看清楚了，是一個勾勾。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "找刻著一樣形狀的木樁吧。"
  }
 ],
 "D_C04_YK_DECK_4": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "抬頭看……最亮的三顆星，連成一個形狀。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "看清楚了，是一條直線。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "再划一段，就快到老社的小島了。"
  }
 ],
 "D_C04_YK_DOCK_AGAIN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "伯伯的竹筏停在碼頭邊。要再去蘆葦水道嗎？"
  }
 ]
};
window.SPEAKERS_C04_CONTENT = {
 "c04_xiaosheng": "歌仔戲小生",
 "dongqiang": "咚鏘號",
 "c04_restorer": "文物保存師",
 "c04_station_staff": "車站站務員",
 "c04_guide_sis": "車站導覽姊姊",
 "c04_guild": "公會導師",
 "c04_snack": "名產攤阿伯",
 "c04_memorial_vol": "志工阿嬤",
 "c04_mob_scooter": "騎機車的大叔",
 "c04_mob_grandma": "買菜的阿嬤",
 "c04_mob_student": "小蘭",
 "c04_mob_cyclist": "環島背包客",
 "c04_mob_painter": "畫畫的大學生",
 "c04_mob_vendor": "水果攤阿姨",
 "c04_tunnel_staff": "管理阿姨",
 "c04_lym_staff": "博物館志工大哥",
 "c04_tc_station": "頭城車站站務員",
 "c04_beach_kid": "阿岸",
 "c04_cyclist": "騎車大哥",
 "c04_log_grandpa": "林阿公",
 "c04_forest_guide": "園區解說員",
 "c04_pond_kid": "小池",
 "c04_mob_photographer": "拍鳥的叔叔",
 "c04_arts_staff": "小美姊姊",
 "c04_river_uncle": "冬山河的阿伯",
 "c04_boat_sis": "划船區大姊姊",
 "c04_craft_uncle": "木工阿伯",
 "c04_mob_tourist": "來玩的阿姨",
 "c04_night_staff": "夜間巡場叔叔",
 "c04_egg_aunt": "煮蛋的阿姨",
 "c04_atayal_youth": "導覽哥哥",
 "c04_hot_staff": "遊憩區服務員",
 "c04_egg_kid": "小溫",
 "c04_inn": "旅店阿姨",
 "c04_hist_staff": "李姊姊",
 "c04_hist_vol": "縣史館志工伯伯",
 "c04_shop": "道具店大哥",
 "c04_smith": "武器防具店阿姨"
};
window.QUESTS_C04_CONTENT = {
 "Q4_C04_M1": {
  "title": "空空的展示櫃",
  "giver": "c04_hist_staff",
  "map": "YI2",
  "kind": "help",
  "line": "main",
  "goal": "幫宜蘭縣史館的李姊姊看老地圖，答對 2 題社會。",
  "log_next": "羅東林業文化園區的林阿公，好像也被怪風吹亂了東西。傳藝園區的小美姊姊也聽到奇怪的鑼鼓聲。",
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
   "flag": "_dlg:D_C04_ARRIVE"
  },
  "hint": "M1",
  "hint_prefix": "D_C04_HINT_",
  "reward": {
   "exp": 12,
   "gold": 8,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C04_M1A",
  "dialog_end": "D_C04_M1B",
  "draft_spec_steps": "① 跟李姊姊說話 ② 看展示櫃裡的借條 ③ 答 2 題",
  "draft_spec_completion": "答對 2 題",
  "draft_spec_items": "借條（記進偵探筆記）",
  "draft_spec_dialogs": [
   "D_C04_M1A",
   "D_C04_M1B"
  ]
 },
 "Q4_C04_M2": {
  "title": "阿公的五張老照片",
  "giver": "c04_log_grandpa",
  "map": "Y03",
  "kind": "talk",
  "line": "main",
  "goal": "在羅東林業文化園區找回林阿公的 5 張老照片，再照順序排好。",
  "log_next": "照片的故事聽完了！傳藝園區的小美姊姊在等你。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C04_M1"
  ],
  "hint": "M2",
  "return_to": {
   "npc": "c04_log_grandpa",
   "map": "Y03"
  },
  "draft_photo_order": [
   1,
   2,
   4,
   3,
   5
  ],
  "photo_order": {
   "answer": [
    1,
    2,
    4,
    3,
    5
   ],
   "dialog_ask": "D_C04_M2_ORDER",
   "dialog_wrong": "D_C04_M2_WRONG",
   "cards": [
    {
     "n": 1,
     "name": "山上的檜木",
     "art": "obj_y03_photo_forest"
    },
    {
     "n": 2,
     "name": "運材火車",
     "art": "obj_y03_photo_train"
    },
    {
     "n": 3,
     "name": "貯木池放木頭",
     "art": "obj_y03_photo_pond"
    },
    {
     "n": 4,
     "name": "竹林車站",
     "art": "obj_y03_photo_station"
    },
    {
     "n": 5,
     "name": "宿舍前的全家福",
     "art": "obj_y03_photo_family"
    }
   ]
  },
  "steps": [
   {
    "id": "PHOTOS",
    "goal": "在羅東林業文化園區找回林阿公的 5 張老照片。",
    "done": {
     "all": [
      {
       "flag": "_dlg:D_C04_PHOTO_1"
      },
      {
       "flag": "_dlg:D_C04_PHOTO_2"
      },
      {
       "flag": "_dlg:D_C04_PHOTO_3"
      },
      {
       "flag": "_dlg:D_C04_PHOTO_4"
      },
      {
       "flag": "_dlg:D_C04_PHOTO_5"
      }
     ]
    },
    "hint": "M2"
   },
   {
    "id": "ORDER",
    "goal": "回到林阿公身邊，把照片照順序排好，聽阿公講故事。",
    "talk": "c04_log_grandpa",
    "hint": "M2O"
   }
  ],
  "hint_prefix": "D_C04_HINT_",
  "reward": {
   "exp": 12,
   "gold": 8,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C04_M2A",
  "dialog_end": "D_C04_M2_STORY",
  "after": {
   "dialog": "D_C04_M2B"
  },
  "draft_spec_steps": "① 聽阿公說明 ② 撿回 5 張照片 ③ 回阿公身邊排順序 ④ 聽阿公照順序講故事",
  "draft_spec_completion": "播完 D_C04_M2_STORY",
  "draft_spec_items": "5 張老照片（還給阿公）、照片簿裡夾著的海鷗齒輪（物證）",
  "draft_spec_dialogs": [
   "D_C04_M2A",
   "D_C04_PHOTO_1",
   "D_C04_PHOTO_2",
   "D_C04_PHOTO_3",
   "D_C04_PHOTO_4",
   "D_C04_PHOTO_5",
   "D_C04_M2_ORDER",
   "D_C04_M2_WRONG",
   "D_C04_M2_STORY",
   "D_C04_M2B"
  ]
 },
 "Q4_C04_M3": {
  "title": "鑼鼓的拍子",
  "giver": "c04_arts_staff",
  "map": "Y04",
  "kind": "help",
  "line": "main",
  "goal": "聽傳藝園區的小美姊姊說鑼鼓的拍子，答對 3 題。",
  "log_next": "冬山河邊的阿伯、清水地熱煮蛋的阿姨，好像也看過怪人。",
  "subject": "混合",
  "subjects": [
   "國語",
   "數學",
   "數學"
  ],
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C04_M1"
  ],
  "hint": "M3",
  "hint_prefix": "D_C04_HINT_",
  "reward": {
   "exp": 14,
   "gold": 9,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C04_M3A",
  "dialog_end": "D_C04_M3B",
  "draft_spec_steps": "① 小美姊姊說明鑼鼓的拍子（同時取得證人 1 線索）② 答 3 題",
  "draft_spec_completion": "答對 3 題",
  "draft_spec_items": "偵探筆記「拍子小知識」頁（**迷宮節奏地板、台車軌道門、頭目第一段都用得到**）",
  "draft_spec_dialogs": [
   "D_C04_M3A",
   "D_C04_M3B"
  ]
 },
 "Q4_C04_M4": {
  "title": "白臉怪人是誰？",
  "giver": "classmate",
  "map": null,
  "kind": "deduce",
  "line": "main",
  "goal": "問傳藝園區的小美姊姊、冬山河邊的阿伯、清水地熱煮蛋的阿姨，再和阿哲一起推理。",
  "log_next": "推理完成！石城隧道口的管理阿姨說，隧道裡有咚鏘咚鏘的聲音。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C04_M2",
   "Q4_C04_M3"
  ],
  "hint": "M4",
  "clues": [
   "clue_xs_1",
   "clue_xs_2",
   "clue_xs_3"
  ],
  "deduce": {
   "prompt": "咕，這是哪一種人的打扮呢？",
   "options": [
    "歌仔戲小生",
    "魔術師",
    "廚師",
    "太極拳老師"
   ],
   "answer": "歌仔戲小生",
   "dialog_wrong": "D_C04_M4_WRONG"
  },
  "steps": [
   {
    "id": "C1",
    "goal": "問傳藝園區的小美姊姊。",
    "done": {
     "flag": "clue_xs_1"
    },
    "hint": "M4"
   },
   {
    "id": "C2",
    "goal": "問冬山河邊的阿伯。",
    "done": {
     "flag": "clue_xs_2"
    },
    "hint": "M4C2"
   },
   {
    "id": "C3",
    "goal": "問清水地熱煮蛋的阿姨。",
    "done": {
     "flag": "clue_xs_3"
    },
    "hint": "M4C3"
   },
   {
    "id": "DEDUCE",
    "goal": "和阿哲一起推理。",
    "done": {
     "flag": "_dedok:Q4_C04_M4"
    },
    "hint": "M4"
   }
  ],
  "hint_prefix": "D_C04_HINT_",
  "reward": {
   "exp": 14,
   "gold": 9,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C04_M4A",
  "dialog_end": "D_C04_M4B",
  "draft_spec_steps": "① 問小美姊姊（M3 開頭就會說）② 問冬山河邊的阿伯 ③ 問清水地熱煮蛋的阿姨 ④ 和阿哲推理",
  "draft_spec_completion": "3 條線索＋選對「歌仔戲小生」（選錯可重選，不扣分）",
  "draft_spec_items": "偵探筆記：變裝身分頁",
  "draft_spec_dialogs": [
   "D_C04_M4A",
   "D_C04_M4B",
   "D_C04_M4_WRONG"
  ]
 },
 "Q4_C04_M5": {
  "title": "舊草嶺隧道的節奏地板",
  "giver": "c04_tunnel_staff",
  "map": "Y02",
  "kind": "maze",
  "line": "main",
  "goal": "進舊草嶺隧道，打開最深處的大門，找出怪盜藏的東西。",
  "log_next": "紙條寫著：今晚，戲棚外見。冬山河划船區的大姊姊，也許知道是哪裡。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C04_M4"
  ],
  "hint": "M5",
  "maze": {
   "maps": [
    "YD1",
    "YD2"
   ],
   "done": {
    "flag": "PZ_C04_SIDE_LEVER"
   }
  },
  "steps": [
   {
    "id": "RHYTHM_A",
    "goal": "解開節奏地板 A。",
    "done": {
     "flag": "PZ_C04_RA"
    },
    "hint": "KDA"
   },
   {
    "id": "TROLLEY",
    "goal": "停下守在水草閘旁的軋軋號。",
    "done": {
     "boss": "c04_e_trolley"
    },
    "hint": "WEED"
   },
   {
    "id": "PLANT",
    "goal": "放對水草，打開水草閘。",
    "done": {
     "flag": "PZ_C04_PLANT"
    },
    "hint": "WEED"
   },
   {
    "id": "RHYTHM_B",
    "goal": "解開節奏地板 B。",
    "done": {
     "flag": "PZ_C04_RB"
    },
    "hint": "KDB"
   },
   {
    "id": "TRACK",
    "goal": "把三台台車推上對的軌道。",
    "done": {
     "flag": "PZ_C04_FRAC"
    },
    "hint": "TRACK"
   },
   {
    "id": "TICK",
    "goal": "停下滴答號。",
    "done": {
     "boss": "c04_tick"
    },
    "hint": "TICK"
   },
   {
    "id": "RHYTHM_C",
    "goal": "解開主機關節奏地板 C。",
    "done": {
     "flag": "PZ_C04_C"
    },
    "hint": "KDC"
   },
   {
    "id": "WORKBENCH",
    "goal": "查看怪盜的藍圖，拉下側坑拉桿。",
    "done": {
     "all": [
      {
       "flag": "_note:YD2:WORKBENCH"
      },
      {
       "flag": "PZ_C04_SIDE_LEVER"
      }
     ]
    },
    "hint": "BENCH"
   }
  ],
  "hint_prefix": "D_C04_HINT_",
  "reward": {
   "exp": 19,
   "gold": 12,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C04_M5A",
  "dialog_end": "D_C04_TUNNEL_END",
  "dialog_locked": "D_C04_M5L",
  "draft_spec_steps": "① 阿姨打開隧道口柵欄 ② 解開節奏地板 A ③ 放對水草閘 ④ 停下軋軋號 ⑤ 解開節奏地板 B ⑥ 把三台台車推上對的軌道 ⑦ 停下滴答號 ⑧ 解開主機關節奏地板 C ⑨ 看怪盜的工作檯 ⑩ 拉下側坑拉桿（捷徑①）",
  "draft_spec_completion": "播完 D_C04_TUNNEL_END",
  "draft_spec_items": "咚鏘號藍圖（物證）、紙條",
  "draft_spec_dialogs": [
   "D_C04_M5L",
   "D_C04_M5A",
   "D_C04_TUNNEL_END"
  ]
 },
 "Q4_C04_M6": {
  "title": "河岸廣場的小生",
  "giver": "c04_boat_sis",
  "map": "Y04",
  "kind": "boss",
  "line": "main",
  "goal": "到傳藝園區的河岸廣場，和歌仔戲小生對決。",
  "goal_after": "把萬民衣送回宜蘭縣史館，交給李姊姊。",
  "log_next": "第 4 章完成！預告卡指向下一站，偵探筆記可以重看謎題。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C04_M5"
  ],
  "hint": "M6",
  "boss": "b04_xiaosheng",
  "boss_chain": [
   "b04_dongqiang"
  ],
  "boss_map": "Y05",
  "return_to": {
   "npc": "c04_hist_staff",
   "map": "YI2"
  },
  "steps": [
   {
    "id": "BOSS",
    "goal": "到傳藝園區的河岸廣場，和歌仔戲小生對決。",
    "done": {
     "boss": "b04_dongqiang"
    },
    "hint": "M6"
   },
   {
    "id": "FIND",
    "goal": "在廣場的圓環旁邊，找裝萬民衣的木盒。",
    "done": {
     "flag": "_dlg:D_C04_BOSS_ESCAPE"
    },
    "hint": "M6F"
   },
   {
    "id": "RETURN",
    "goal": "把萬民衣送回宜蘭縣史館，交給李姊姊。",
    "talk": "c04_hist_staff",
    "hint": "M6R"
   }
  ],
  "hint_prefix": "D_C04_HINT_",
  "reward": {
   "exp": 19,
   "gold": 12,
   "item": null,
   "light": null,
   "title": "蘭陽小偵探"
  },
  "dialog_start": "D_C04_M6A",
  "dialog_end": "D_C04_M6B",
  "after": {
   "dialog": "D_C04_CARD_NEXT"
  },
  "draft_spec_steps": "① 大姊姊說「晚上傳藝園區的河岸廣場有鑼鼓聲」→「整理中」圍欄打開 ② 到 Y05 和小生對決（Y05 整張 v3 夜晚光）③ 找到木盒裡的萬民衣 ④ 事件傳送到縣史館，交給李姊姊",
  "draft_spec_completion": "第 ④ 步對話播完",
  "draft_spec_items": "萬民衣、預告卡、文物守護章、稱號「蘭陽小偵探」",
  "draft_spec_dialogs": [
   "D_C04_M6A",
   "D_C04_M6B",
   "D_C04_CARD_NEXT"
  ]
 },
 "Q4_C04_S1": {
  "title": "老樟樹下的老照片",
  "giver": "c04_memorial_vol",
  "map": "Y01",
  "kind": "help",
  "line": "side",
  "goal": "幫設治紀念館的志工阿嬤看照片，答對 3 題社會。",
  "subject": "社會",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C04_M1"
  ],
  "hint_prefix": "D_C04_HINT_",
  "reward": {
   "exp": 7,
   "gold": 6,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C04_S1A",
  "dialog_end": "D_C04_S1B",
  "draft_spec_steps": "阿嬤拿出紀念館的老照片和今天的照片比：家鄉住了哪些年紀的人、從哪裡搬來的人",
  "draft_spec_completion": "答對 3 題",
  "draft_spec_items": "—",
  "draft_spec_dialogs": [
   "D_C04_S1A",
   "D_C04_S1B"
  ]
 },
 "Q4_C04_S2": {
  "title": "切蛋糕的小蘭",
  "giver": "c04_mob_student",
  "map": "Y01",
  "kind": "help",
  "line": "side",
  "goal": "幫宜蘭市的小蘭分蛋糕，答對 3 題數學。",
  "subject": "數學",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C04_M1"
  ],
  "hint_prefix": "D_C04_HINT_",
  "reward": {
   "exp": 7,
   "gold": 6,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C04_S2A",
  "dialog_end": "D_C04_S2B",
  "draft_spec_steps": "小蘭的生日派對，蛋糕切成一塊一塊，算一共幾個又幾分之幾",
  "draft_spec_completion": "答對 3 題",
  "draft_spec_items": "—",
  "draft_spec_dialogs": [
   "D_C04_S2A",
   "D_C04_S2B"
  ]
 },
 "Q4_C04_S3": {
  "title": "環島的背包客",
  "giver": "c04_mob_cyclist",
  "map": "Y01",
  "kind": "help",
  "line": "side",
  "goal": "幫宜蘭市的環島背包客說英文，答對 3 題英語。",
  "subject": "英語",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C04_M1"
  ],
  "hint_prefix": "D_C04_HINT_",
  "reward": {
   "exp": 7,
   "gold": 6,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C04_S3A",
  "dialog_end": "D_C04_S3B",
  "draft_spec_steps": "騎腳踏車環島的外國旅客想跟{name}打招呼、問名字",
  "draft_spec_completion": "答對 3 題",
  "draft_spec_items": "—",
  "draft_spec_dialogs": [
   "D_C04_S3A",
   "D_C04_S3B"
  ]
 },
 "Q4_C04_S4": {
  "title": "像山一樣的博物館",
  "giver": "c04_lym_staff",
  "map": "Y02",
  "kind": "help",
  "line": "side",
  "goal": "聽蘭陽博物館的志工大哥介紹，答對 3 題社會。",
  "subject": "社會",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C04_M1"
  ],
  "hint_prefix": "D_C04_HINT_",
  "reward": {
   "exp": 7,
   "gold": 6,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C04_S4A",
  "dialog_end": "D_C04_S4B",
  "draft_spec_steps": "大哥介紹蘭陽博物館為什麼長得像斜斜的山、為什麼蓋在烏石港",
  "draft_spec_completion": "答對 3 題",
  "draft_spec_items": "—",
  "draft_spec_dialogs": [
   "D_C04_S4A",
   "D_C04_S4B"
  ]
 },
 "Q4_C04_S5": {
  "title": "又遠又近的島",
  "giver": "c04_beach_kid",
  "map": "Y02",
  "kind": "help",
  "line": "side",
  "goal": "幫烏石港的阿岸寫日記，答對 3 題國語。",
  "subject": "國語",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C04_M1"
  ],
  "hint_prefix": "D_C04_HINT_",
  "reward": {
   "exp": 7,
   "gold": 6,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C04_S5A",
  "dialog_end": "D_C04_S5B",
  "draft_spec_steps": "阿岸看著海上的龜山島，說它「看起來又遠又近」，請{name}幫他寫日記挑字",
  "draft_spec_completion": "答對 3 題",
  "draft_spec_items": "—",
  "draft_spec_dialogs": [
   "D_C04_S5A",
   "D_C04_S5B"
  ]
 },
 "Q4_C04_S6": {
  "title": "水生植物池的水草",
  "giver": "c04_pond_kid",
  "map": "Y03",
  "kind": "help",
  "line": "side",
  "goal": "幫羅東林業文化園區的小池認識水草，答對 3 題自然。",
  "subject": "自然",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C04_M1"
  ],
  "hint_prefix": "D_C04_HINT_",
  "reward": {
   "exp": 7,
   "gold": 6,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C04_S6A",
  "dialog_end": "D_C04_S6B",
  "draft_spec_steps": "園區的水生植物池裡，有的葉子浮在水面、有的整株泡在水裡",
  "draft_spec_completion": "答對 3 題",
  "draft_spec_items": "—",
  "draft_spec_dialogs": [
   "D_C04_S6A",
   "D_C04_S6B"
  ]
 },
 "Q4_C04_S7": {
  "title": "被撞飛的解說卡",
  "giver": "c04_atayal_youth",
  "map": "Y06",
  "kind": "hunt",
  "line": "side",
  "goal": "打倒跳跳溫泉蛋，找回清水地熱導覽哥哥的 3 張解說卡。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": {
   "item": "c04_guide_card",
   "n": 3,
   "monster": "c04_onsen_egg",
   "extra_monsters": [
    "c04_drizzle"
   ],
   "map": "Y06"
  },
  "requires": [
   "Q4_C04_M1"
  ],
  "goal_ready": "解說卡找齊了！回去找導覽哥哥。",
  "hint_prefix": "D_C04_HINT_",
  "reward": {
   "exp": 11,
   "gold": 5,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C04_S7A",
  "dialog_end": "D_C04_S7B",
  "draft_spec_steps": "導覽哥哥做的清水地熱解說卡，被跳跳溫泉蛋撞飛、黏走了",
  "draft_spec_completion": "交回 3 張",
  "draft_spec_items": "解說卡 ×3（交回）",
  "draft_spec_dialogs": [
   "D_C04_S7A",
   "D_C04_S7B"
  ]
 },
 "Q4_C04_S8": {
  "title": "煮蛋的時間",
  "giver": "c04_egg_kid",
  "map": "Y06",
  "kind": "help",
  "line": "side",
  "goal": "幫清水地熱的小溫算時間，答對 3 題數學。",
  "subject": "數學",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C04_M1"
  ],
  "hint_prefix": "D_C04_HINT_",
  "reward": {
   "exp": 7,
   "gold": 6,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C04_S8A",
  "dialog_end": "D_C04_S8B",
  "draft_spec_steps": "小溫用沙漏計時煮玉米和蛋，沙漏一次是半分鐘，算一共幾又幾分之幾分鐘",
  "draft_spec_completion": "答對 3 題",
  "draft_spec_items": "—",
  "draft_spec_dialogs": [
   "D_C04_S8A",
   "D_C04_S8B"
  ]
 },
 "Q4_C04_S9": {
  "title": "淇武蘭的陶片",
  "giver": "c04_kavalan_elder",
  "map": "Y02",
  "kind": "talk",
  "line": "side",
  "goal": "到頭城蘭陽博物館前，找噶瑪蘭族伯伯。",
  "draft_goals": [
   "到頭城蘭陽博物館前，找噶瑪蘭族伯伯。",
   "傍晚到冬山河的碼頭，找噶瑪蘭族伯伯。",
   "跟著星星划竹筏，找回 4 片陶片。",
   "回碼頭，把陶片交給伯伯。"
  ],
  "log_next": "明天博物館前有噶瑪蘭回家日。",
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
     "active": "Q4_C04_M1"
    },
    {
     "quest": "Q4_C04_M1"
    }
   ]
  },
  "return_to": {
   "npc": "c04_kavalan_elder_d",
   "map": "YK1"
  },
  "steps": [
   {
    "id": "DOCK",
    "goal": "傍晚到冬山河的碼頭，找噶瑪蘭族伯伯。",
    "done": {
     "flag": "_dlg:D_C04_YK_DOCK"
    }
   },
   {
    "id": "SHARDS",
    "goal": "跟著星星划竹筏，找回 4 片陶片。",
    "done": {
     "all": [
      {
       "flag": "IT_C04_SHARD_1"
      },
      {
       "flag": "IT_C04_SHARD_2"
      },
      {
       "flag": "IT_C04_SHARD_3"
      },
      {
       "flag": "IT_C04_SHARD_4"
      }
     ]
    },
    "hint": "YK_STAR"
   },
   {
    "id": "RETURN",
    "goal": "回碼頭，把陶片交給伯伯。",
    "talk": "c04_kavalan_elder_d"
   }
  ],
  "hint_prefix": "D_C04_HINT_",
  "reward": {
   "exp": 12,
   "gold": 9,
   "item": "c04_potion",
   "light": null,
   "item_n": 2
  },
  "dialog_start": "D_C04_S9A",
  "dialog_end": "D_C04_S9B",
  "after": {
   "dialog": "D_C04_CARD_QIWULAN"
  },
  "draft_spec_steps": "① 在頭城蘭陽博物館前聽伯伯說陶罐的事 ② 傍晚到冬山河的碼頭找伯伯 ③ 跟著星星划竹筏，找回 4 片陶片 ④ 回碼頭，把陶片交給伯伯",
  "draft_spec_completion": "交付：持有 c04_shard ×4 和碼頭的伯伯說話",
  "draft_spec_items": "c04_shard 陶片 ×4（交出就消失）",
  "draft_spec_dialogs": [
   "D_C04_S9A",
   "D_C04_YK_DOCK",
   "D_C04_YK_STORY",
   "D_C04_S9B",
   "D_C04_KAVALAN_DAY"
  ]
 }
};
window.DIALOG_FLAGS_C04_CONTENT = {
 "D_C04_M3A": "clue_xs_1",
 "D_C04_WIT2": "clue_xs_2",
 "D_C04_WIT3": "clue_xs_3",
 "D_C04_YK_STORY": "ST_KAVALAN_1",
 "D_C04_ATAYAL_STONE": "ST_ATAYAL_2A"
};
window.DIALOG_MENUS_C04_CONTENT = {
 "D_C04_YK_DECK_1": {
  "options": [
   {
    "text": "留在這裡"
   },
   {
    "text": "划回碼頭",
    "to": "YK1",
    "tx": 24,
    "ty": 33
   }
  ]
 },
 "D_C04_YK_DECK_2": {
  "options": [
   {
    "text": "留在這裡"
   },
   {
    "text": "划回碼頭",
    "to": "YK1",
    "tx": 24,
    "ty": 33
   }
  ]
 },
 "D_C04_YK_DECK_3": {
  "options": [
   {
    "text": "留在這裡"
   },
   {
    "text": "划回碼頭",
    "to": "YK1",
    "tx": 24,
    "ty": 33
   }
  ]
 },
 "D_C04_YK_DECK_4": {
  "options": [
   {
    "text": "留在這裡"
   },
   {
    "text": "划回碼頭",
    "to": "YK1",
    "tx": 24,
    "ty": 33
   }
  ]
 },
 "D_C04_YK_LEAVE": {
  "options": [
   {
    "text": "回冬山河",
    "to": "Y04",
    "tx": 18,
    "ty": 9
   },
   {
    "text": "再聽一次故事",
    "dialog": "D_C04_YK_STORY"
   },
   {
    "text": "先不回去"
   }
  ]
 },
 "D_C04_YK_DOCK_AGAIN": {
  "options": [
   {
    "text": "去蘆葦水道",
    "to": "YK1",
    "tx": 24,
    "ty": 33
   },
   {
    "text": "先不去"
   }
  ]
 }
};
window.SPEAKER_ART_C04_CONTENT = {
 "c04_xiaosheng": "boss_b04_xiaosheng",
 "dongqiang": "boss_b04_dongqiang",
 "kaito": "npc_kaito"
};
window.NEXT_STEPS_C04_CONTENT = [
 {
  "id": "NEXT_START",
  "when": {
   "not": {
    "quest": "Q4_C04_M1"
   }
  },
  "goal": "去宜蘭縣史館，找李姊姊說話。",
  "hint": "NEXT_START",
  "hint_prefix": "D_C04_HINT_"
 },
 {
  "id": "NEXT_M23",
  "when": {
   "all": [
    {
     "quest": "Q4_C04_M1"
    },
    {
     "not": {
      "quest": "Q4_C04_M2"
     }
    },
    {
     "not": {
      "quest": "Q4_C04_M3"
     }
    }
   ]
  },
  "goal": "去羅東找林阿公，或去傳藝園區找小美姊姊。",
  "hint": "NEXT_M23",
  "hint_prefix": "D_C04_HINT_"
 },
 {
  "id": "NEXT_M2",
  "when": {
   "all": [
    {
     "quest": "Q4_C04_M3"
    },
    {
     "not": {
      "quest": "Q4_C04_M2"
     }
    }
   ]
  },
  "goal": "去羅東林業文化園區，找林阿公說話。",
  "hint": "NEXT_M2",
  "hint_prefix": "D_C04_HINT_"
 },
 {
  "id": "NEXT_M3",
  "when": {
   "all": [
    {
     "quest": "Q4_C04_M2"
    },
    {
     "not": {
      "quest": "Q4_C04_M3"
     }
    }
   ]
  },
  "goal": "去傳藝園區，找小美姊姊說話。",
  "hint": "NEXT_M3",
  "hint_prefix": "D_C04_HINT_"
 },
 {
  "id": "NEXT_M4",
  "when": {
   "all": [
    {
     "quest": "Q4_C04_M2"
    },
    {
     "quest": "Q4_C04_M3"
    },
    {
     "not": {
      "quest": "Q4_C04_M4"
     }
    }
   ]
  },
  "goal": "和跟在後面的阿哲說話，一起找線索。",
  "hint": "NEXT_M4",
  "hint_prefix": "D_C04_HINT_"
 },
 {
  "id": "NEXT_M5",
  "when": {
   "all": [
    {
     "quest": "Q4_C04_M4"
    },
    {
     "not": {
      "quest": "Q4_C04_M5"
     }
    }
   ]
  },
  "goal": "去頭城的石城隧道口，找管理阿姨。",
  "hint": "NEXT_M5",
  "hint_prefix": "D_C04_HINT_"
 },
 {
  "id": "NEXT_M6",
  "when": {
   "all": [
    {
     "quest": "Q4_C04_M5"
    },
    {
     "not": {
      "quest": "Q4_C04_M6"
     }
    }
   ]
  },
  "goal": "去冬山河划船區，找大姊姊說話。",
  "hint": "NEXT_M6",
  "hint_prefix": "D_C04_HINT_"
 },
 {
  "id": "CARD",
  "when": {
   "all": [
    {
     "quest": "Q4_C04_M6"
    },
    {
     "not": {
      "flag": "_chIn5"
     }
    }
   ]
  },
  "goal": "第 4 章完成了！想想預告卡的謎題，猜猜下一站。",
  "hint": "CARD",
  "hint_prefix": "D_C04_HINT_"
 }
];
window.NOTEBOOK_PAGES_C04_CONTENT = [
 {
  "id": "NB_C04_ARRIVE",
  "title": "抵達",
  "when": {
   "flag": "_dlg:D_C04_ARRIVE"
  },
  "text": "預告卡：長山洞、像烏龜的島、島對面的平原。車站導覽姊姊說：這裡就是蘭陽平原。"
 },
 {
  "id": "NB_C04_CASE",
  "title": "案件",
  "when": {
   "any": [
    {
     "active": "Q4_C04_M1"
    },
    {
     "quest": "Q4_C04_M1"
    }
   ]
  },
  "text": "宜蘭縣史館的萬民衣被借走了。萬民衣是李家寄放、請縣史館代為保管的。借條署名：怪盜夜光鷗。"
 },
 {
  "id": "NB_C04_REQUEST",
  "title": "委託",
  "when": {
   "any": [
    {
     "active": "Q4_C04_M2"
    },
    {
     "quest": "Q4_C04_M2"
    }
   ]
  },
  "who": "羅東林業文化園區的林阿公",
  "text": "5 張老照片被喀啦喀啦的怪風吹散了。"
 },
 {
  "id": "NB_C04_EVIDENCE",
  "title": "物證",
  "when": {
   "all": [
    {
     "flag": "_dlg:D_C04_PHOTO_1"
    },
    {
     "flag": "_dlg:D_C04_PHOTO_2"
    },
    {
     "flag": "_dlg:D_C04_PHOTO_3"
    },
    {
     "flag": "_dlg:D_C04_PHOTO_4"
    },
    {
     "flag": "_dlg:D_C04_PHOTO_5"
    }
   ]
  },
  "text": "照片後面卡著齒輪，刻著和借條一樣的海鷗。"
 },
 {
  "id": "NB_C04_FOREST",
  "title": "林場故事",
  "when": {
   "quest": "Q4_C04_M2"
  },
  "text": "山上的檜木 → 運材火車 → 竹林車站 → 貯木池 → 宿舍前的一家人。"
 },
 {
  "id": "NB_C04_CLUE1",
  "title": "線索 1",
  "when": {
   "flag": "clue_xs_1"
  },
  "who": "傳藝園區的小美姊姊",
  "text": "他臉畫得白白的、眉毛長長的，走路一步一步像在台上。"
 },
 {
  "id": "NB_C04_BEAT",
  "title": "拍子小知識",
  "when": {
   "quest": "Q4_C04_M3"
  },
  "text": "一小節 4 拍。敲 7 拍＝7/4 小節＝1 又 3/4 小節。鑼鼓要跟著拍子。"
 },
 {
  "id": "NB_C04_CLUE2",
  "title": "線索 2",
  "when": {
   "flag": "clue_xs_2"
  },
  "who": "冬山河的阿伯",
  "text": "他說話都拉長音，像在唱歌。"
 },
 {
  "id": "NB_C04_CLUE3",
  "title": "線索 3",
  "when": {
   "flag": "clue_xs_3"
  },
  "who": "清水地熱煮蛋的阿姨",
  "text": "他穿繡花長袍，袖子長到拖地，拿蛋都拿不好。"
 },
 {
  "id": "NB_C04_DEDUCE",
  "title": "推理",
  "when": {
   "quest": "Q4_C04_M4"
  },
  "text": "臉譜妝＋唱著說話＋長長的水袖 → 怪盜這次扮成『歌仔戲小生』。"
 },
 {
  "id": "NB_C04_NEXT",
  "title": "下一步",
  "when": {
   "quest": "Q4_C04_M4"
  },
  "text": "石城隧道口的管理阿姨說，舊草嶺隧道裡有咚鏘咚鏘的聲音。"
 },
 {
  "id": "NB_C04_TUNNEL",
  "title": "隧道",
  "when": {
   "any": [
    {
     "active": "Q4_C04_M5"
    },
    {
     "quest": "Q4_C04_M5"
    }
   ]
  },
  "text": "隧道裡沒有小地圖。地板照聽到的拍子踩；水草回自己的槽；台車推到一樣多的終點牌。"
 },
 {
  "id": "NB_C04_NOTE",
  "title": "紙條",
  "when": {
   "quest": "Q4_C04_M5"
  },
  "text": "藍圖旁的紙條：今晚，戲棚外見。附註：衣服我有折好，沒有皺。"
 },
 {
  "id": "NB_C04_REVEAL",
  "title": "識破",
  "when": {
   "boss": "b04_dongqiang"
  },
  "text": "小生自己亂踩拍子，水袖被咚鏘號捲進去，露出藍斗篷——他就是怪盜夜光鷗。"
 },
 {
  "id": "NB_C04_CARD",
  "title": "預告卡",
  "kind": "card",
  "when": {
   "quest": "Q4_C04_M6"
  },
  "text": "我沿著海岸繼續走。\n下一站有一座湖，\n湖的名字，是一種會「跳龍門」的魚。\n附註：咚鏘號的聲音，我現在還聽得到。\n下一站：答案的地方。"
 }
];
window.ITEM_ON_GET_C04_CONTENT = {};
window.CH04_CONTENT_OVERLAY = {
 "npcs": {
  "Y01": {
   "c04_station_staff": {
    "dialog": "D_C04_STATION_IDLE",
    "name": "車站站務員",
    "dialog_done": {
     "quest": "Q4_C04_M6",
     "dialog": "D_C04_STATION_IDLE_END"
    }
   },
   "c04_guide_sis": {
    "dialog": "D_C04_GUIDE_IDLE",
    "name": "車站導覽姊姊",
    "dialog_done": {
     "quest": "Q4_C04_M6",
     "dialog": "D_C04_GUIDE_IDLE_END"
    }
   },
   "c04_guild": {
    "dialog": "D_C04_GUILD_IDLE",
    "name": "公會導師",
    "dialog_done": {
     "quest": "Q4_C04_M6",
     "dialog": "D_C04_GUILD_IDLE_END"
    }
   },
   "c04_snack": {
    "dialog": "D_C04_SNACK_IDLE",
    "name": "名產攤阿伯"
   },
   "c04_mob_scooter": {
    "dialog": "D_C04_MOB_SCOOTER",
    "name": "騎機車的大叔",
    "dialog_done": {
     "quest": "Q4_C04_M6",
     "dialog": "D_C04_MOB_SCOOTER_END"
    }
   },
   "c04_mob_grandma": {
    "dialog": "D_C04_MOB_GRANDMA",
    "name": "買菜的阿嬤",
    "dialog_done": {
     "quest": "Q4_C04_M6",
     "dialog": "D_C04_MOB_GRANDMA_END"
    }
   },
   "c04_mob_student": {
    "dialog": "D_C04_LAN_IDLE",
    "name": "小蘭",
    "dialog_done": {
     "quest": "Q4_C04_M6",
     "dialog": "D_C04_LAN_IDLE_END"
    },
    "quest": "Q4_C04_S2",
    "quests": [
     "Q4_C04_S2"
    ]
   },
   "c04_mob_cyclist": {
    "dialog": "D_C04_BACKPACK_IDLE",
    "name": "環島背包客",
    "dialog_done": {
     "quest": "Q4_C04_M6",
     "dialog": "D_C04_BACKPACK_IDLE_END"
    },
    "quest": "Q4_C04_S3",
    "quests": [
     "Q4_C04_S3"
    ]
   },
   "c04_memorial_vol": {
    "dialog": "D_C04_MEMO_IDLE",
    "name": "志工阿嬤",
    "dialog_done": {
     "quest": "Q4_C04_M6",
     "dialog": "D_C04_MEMO_IDLE_END"
    },
    "quest": "Q4_C04_S1",
    "quests": [
     "Q4_C04_S1"
    ]
   },
   "c04_mob_painter": {
    "dialog": "D_C04_MOB_PAINTER",
    "name": "畫畫的大學生",
    "dialog_done": {
     "quest": "Q4_C04_M6",
     "dialog": "D_C04_MOB_PAINTER_END"
    }
   },
   "c04_mob_vendor": {
    "dialog": "D_C04_MOB_VENDOR",
    "dialog_done": {
     "quest": "Q4_C04_M6",
     "dialog": "D_C04_MOB_VENDOR_END"
    }
   }
  },
  "Y02": {
   "c04_tunnel_staff": {
    "dialog": "D_C04_TSTAFF_IDLE",
    "name": "隧道口的管理阿姨",
    "dialog_done": {
     "quest": "Q4_C04_M6",
     "dialog": "D_C04_TSTAFF_IDLE_END"
    },
    "quest": "Q4_C04_M5",
    "quests": [
     "Q4_C04_M5"
    ]
   },
   "c04_lym_staff": {
    "dialog": "D_C04_LYM_IDLE",
    "name": "博物館志工大哥",
    "dialog_done": {
     "quest": "Q4_C04_M6",
     "dialog": "D_C04_LYM_IDLE_END"
    },
    "quest": "Q4_C04_S4",
    "quests": [
     "Q4_C04_S4"
    ]
   },
   "c04_tc_station": {
    "dialog": "D_C04_TCST_IDLE",
    "name": "頭城車站站務員",
    "dialog_done": {
     "quest": "Q4_C04_M6",
     "dialog": "D_C04_TCST_IDLE_END"
    }
   },
   "c04_beach_kid": {
    "dialog": "D_C04_AN_IDLE",
    "name": "阿岸",
    "dialog_done": {
     "quest": "Q4_C04_M6",
     "dialog": "D_C04_AN_IDLE_END"
    },
    "quest": "Q4_C04_S5",
    "quests": [
     "Q4_C04_S5"
    ]
   },
   "c04_cyclist": {
    "dialog": "D_C04_RIDER_IDLE",
    "name": "騎車大哥",
    "dialog_done": {
     "quest": "Q4_C04_M6",
     "dialog": "D_C04_RIDER_IDLE_END"
    }
   },
   "c04_kavalan_elder": {
    "dialog_done": {
     "quest": "Q4_C04_S9",
     "dialog": "D_C04_KAVALAN_IDLE"
    },
    "quest": "Q4_C04_S9",
    "quests": [
     "Q4_C04_S9"
    ],
    "placements": [
     {
      "when": {
       "any": [
        {
         "active": "Q4_C04_S9"
        },
        {
         "not": {
          "any": [
           {
            "active": "Q4_C04_M1"
           },
           {
            "quest": "Q4_C04_M1"
           }
          ]
         }
        }
       ]
      },
      "hidden": true
     }
    ]
   }
  },
  "Y03": {
   "c04_log_grandpa": {
    "dialog": "D_C04_GRANDPA_IDLE",
    "name": "林阿公",
    "dialog_done": {
     "quest": "Q4_C04_M6",
     "dialog": "D_C04_GRANDPA_IDLE_END"
    },
    "quest": "Q4_C04_M2",
    "quests": [
     "Q4_C04_M2"
    ]
   },
   "c04_forest_guide": {
    "dialog": "D_C04_FGUIDE_IDLE",
    "dialog_done": {
     "quest": "Q4_C04_M6",
     "dialog": "D_C04_FGUIDE_IDLE_END"
    }
   },
   "c04_pond_kid": {
    "dialog": "D_C04_POND_IDLE",
    "name": "小池",
    "dialog_done": {
     "quest": "Q4_C04_M6",
     "dialog": "D_C04_POND_IDLE_END"
    },
    "quest": "Q4_C04_S6",
    "quests": [
     "Q4_C04_S6"
    ]
   },
   "c04_mob_photographer": {
    "dialog": "D_C04_MOB_PHOTO",
    "name": "拍鳥的叔叔",
    "dialog_done": {
     "quest": "Q4_C04_M6",
     "dialog": "D_C04_MOB_PHOTO_END"
    }
   }
  },
  "Y04": {
   "c04_arts_staff": {
    "dialog": "D_C04_ARTS_IDLE",
    "name": "小美姊姊",
    "dialog_done": {
     "quest": "Q4_C04_M6",
     "dialog": "D_C04_ARTS_IDLE_END"
    },
    "quest": "Q4_C04_M3",
    "quests": [
     "Q4_C04_M3"
    ]
   },
   "c04_river_uncle": {
    "dialog": "D_C04_WIT2",
    "name": "冬山河的阿伯",
    "dialog_done": {
     "quest": "Q4_C04_M6",
     "dialog": "D_C04_RIVER_IDLE_END"
    }
   },
   "c04_boat_sis": {
    "dialog": "D_C04_BOAT_IDLE",
    "name": "划船區大姊姊",
    "dialog_done": {
     "quest": "Q4_C04_M6",
     "dialog": "D_C04_BOAT_IDLE_END"
    },
    "quest": "Q4_C04_M6",
    "quests": [
     "Q4_C04_M6"
    ]
   },
   "c04_craft_uncle": {
    "dialog": "D_C04_CRAFT_IDLE",
    "name": "魯班街的木工阿伯",
    "dialog_done": {
     "quest": "Q4_C04_M6",
     "dialog": "D_C04_CRAFT_IDLE_END"
    }
   },
   "c04_mob_tourist": {
    "dialog": "D_C04_MOB_FAMILY",
    "name": "來玩的阿姨",
    "dialog_done": {
     "quest": "Q4_C04_M6",
     "dialog": "D_C04_MOB_FAMILY_END"
    }
   },
   "c04_kavalan_elder_d": {
    "placements": [
     {
      "when": {
       "not": {
        "active": "Q4_C04_S9"
       }
      },
      "hidden": true
     }
    ]
   }
  },
  "Y05": {
   "c04_night_staff": {
    "dialog": "D_C04_NIGHT_IDLE",
    "name": "夜間巡場叔叔",
    "dialog_done": {
     "quest": "Q4_C04_M6",
     "dialog": "D_C04_Y05_AFTER"
    }
   }
  },
  "Y06": {
   "c04_egg_aunt": {
    "dialog": "D_C04_WIT3",
    "name": "煮蛋的阿姨",
    "dialog_done": {
     "quest": "Q4_C04_M6",
     "dialog": "D_C04_EGG_IDLE_END"
    }
   },
   "c04_atayal_youth": {
    "dialog": "D_C04_ATAYAL_IDLE",
    "name": "導覽哥哥",
    "dialog_done": {
     "quest": "Q4_C04_M6",
     "dialog": "D_C04_ATAYAL_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C04_S7"
        },
        {
         "not": {
          "flag": "_dlg:D_C04_ATAYAL_STONE"
         }
        }
       ]
      },
      "dialog": "D_C04_ATAYAL_STONE"
     }
    ],
    "quest": "Q4_C04_S7",
    "quests": [
     "Q4_C04_S7"
    ]
   },
   "c04_hot_staff": {
    "dialog": "D_C04_HOT_IDLE",
    "name": "遊憩區服務員"
   },
   "c04_egg_kid": {
    "dialog": "D_C04_WEN_IDLE",
    "name": "小溫",
    "dialog_done": {
     "quest": "Q4_C04_M6",
     "dialog": "D_C04_WEN_IDLE_END"
    },
    "quest": "Q4_C04_S8",
    "quests": [
     "Q4_C04_S8"
    ]
   }
  },
  "YI1": {
   "c04_inn": {
    "dialog": "D_C04_INN_IDLE",
    "name": "旅店阿姨",
    "dialog_done": {
     "quest": "Q4_C04_M6",
     "dialog": "D_C04_INN_IDLE_END"
    }
   }
  },
  "YI2": {
   "c04_hist_staff": {
    "dialog": "D_C04_HIST_IDLE",
    "name": "李姊姊",
    "dialog_done": {
     "quest": "Q4_C04_M6",
     "dialog": "D_C04_HIST_IDLE_END"
    },
    "quest": "Q4_C04_M1",
    "quests": [
     "Q4_C04_M1"
    ]
   },
   "c04_hist_vol": {
    "dialog": "D_C04_HVOL_IDLE",
    "name": "縣史館志工伯伯",
    "dialog_done": {
     "quest": "Q4_C04_M6",
     "dialog": "D_C04_HVOL_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "all": [
        {
         "active": "Q4_C04_S9"
        },
        {
         "not": {
          "flag": "_dlg:D_C04_HISTVOL_S9"
         }
        }
       ]
      },
      "dialog": "D_C04_HISTVOL_S9"
     }
    ]
   }
  },
  "YI3": {
   "c04_shop": {
    "dialog": "D_C04_SHOP_IDLE"
   },
   "c04_smith": {
    "dialog": "D_C04_SMITH_IDLE",
    "name": "武器防具店阿姨"
   }
  },
  "YK1": {
   "c04_kavalan_elder_d": {
    "dialog": "D_C04_YK_LEAVE",
    "name": "噶瑪蘭族伯伯",
    "placements": [
     {
      "when": {
       "not": {
        "active": "Q4_C04_S9"
       }
      },
      "hidden": true
     }
    ]
   }
  }
 },
 "notes": {
  "Y03": {
   "11,14": {
    "dialog": "D_C04_PHOTO_1",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C04_M2"
        }
       },
       {
        "flag": "_dlg:D_C04_PHOTO_1"
       }
      ]
     },
     "dialog": "D_C04_DRAFT_NOTE_Y03_11_14"
    }
   },
   "25,5": {
    "dialog": "D_C04_PHOTO_2",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C04_M2"
        }
       },
       {
        "flag": "_dlg:D_C04_PHOTO_2"
       }
      ]
     },
     "dialog": "D_C04_DRAFT_NOTE_Y03_25_5"
    }
   },
   "23,12": {
    "dialog": "D_C04_PHOTO_3",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C04_M2"
        }
       },
       {
        "flag": "_dlg:D_C04_PHOTO_3"
       }
      ]
     },
     "dialog": "D_C04_DRAFT_NOTE_Y03_23_12"
    }
   },
   "48,14": {
    "dialog": "D_C04_PHOTO_4",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C04_M2"
        }
       },
       {
        "flag": "_dlg:D_C04_PHOTO_4"
       }
      ]
     },
     "dialog": "D_C04_DRAFT_NOTE_Y03_48_14"
    }
   },
   "30,30": {
    "dialog": "D_C04_PHOTO_5",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C04_M2"
        }
       },
       {
        "flag": "_dlg:D_C04_PHOTO_5"
       }
      ]
     },
     "dialog": "D_C04_DRAFT_NOTE_Y03_30_30"
    }
   }
  },
  "YD1": {
   "43,3": {
    "dialog": "D_C04_KD_WEED"
   },
   "26,30": {
    "dialog": "D_C04_YD1_SIGN"
   }
  },
  "YD2": {
   "2,21": {
    "dialog": "D_C04_KD_TRACK"
   }
  },
  "YK1": {
   "20,29": {
    "dialog": "D_C04_YK_DECK_1"
   },
   "31,18": {
    "dialog": "D_C04_YK_DECK_2"
   },
   "4,18": {
    "dialog": "D_C04_YK_DECK_3"
   },
   "23,9": {
    "dialog": "D_C04_YK_DECK_4"
   }
  }
 },
 "chests": {},
 "pushPuzzles": {},
 "triggers": {
  "Y01": [
   {
    "id": "TR_C04_ARRIVE",
    "area": [
     11,
     13,
     3,
     3
    ],
    "dialog": "D_C04_ARRIVE",
    "requires": {
     "not": {
      "flag": "_dlg:D_C04_ARRIVE"
     }
    }
   },
   {
    "id": "TR_C04_STATION_SHORTCUT",
    "area": [
     11,
     13,
     3,
     3
    ],
    "dialog": "D_C04_STATION_SHORTCUT",
    "requires": {
     "all": [
      {
       "quest": "Q4_C04_M5"
      },
      {
       "not": {
        "flag": "_dlg:D_C04_STATION_SHORTCUT"
       }
      }
     ]
    }
   }
  ],
  "YD1": [
   {
    "id": "TR_C04_ZHE_1",
    "area": [
     27,
     31,
     6,
     2
    ],
    "dialog": "D_C04_ZHE_1",
    "requires": {
     "all": [
      {
       "active": "Q4_C04_M5"
      },
      {
       "not": {
        "flag": "_dlg:D_C04_ZHE_1"
       }
      }
     ]
    }
   },
   {
    "id": "TR_C04_ZHE_TUNNEL",
    "area": [
     11,
     11,
     4,
     2
    ],
    "dialog": "D_C04_ZHE_TUNNEL",
    "requires": {
     "all": [
      {
       "all": [
        {
         "active": "Q4_C04_M5"
        },
        {
         "not": {
          "flag": "PZ_C04_RA"
         }
        }
       ]
      },
      {
       "not": {
        "flag": "_dlg:D_C04_ZHE_TUNNEL"
       }
      }
     ]
    }
   }
  ],
  "Y05": [
   {
    "id": "TR_C04_BOSS_ESCAPE",
    "area": [
     27,
     20,
     1,
     1
    ],
    "dialog": "D_C04_BOSS_ESCAPE",
    "requires": {
     "all": [
      {
       "boss": "b04_dongqiang"
      },
      {
       "not": {
        "flag": "_dlg:D_C04_BOSS_ESCAPE"
       }
      }
     ]
    },
    "to": "YI2",
    "tx": 15,
    "ty": 10
   },
   {
    "id": "TR_C04_BOSS_ESCAPE_NEAR",
    "area": [
     26,
     19,
     3,
     3
    ],
    "dialog": "D_C04_BOSS_ESCAPE",
    "requires": {
     "all": [
      {
       "boss": "b04_dongqiang"
      },
      {
       "not": {
        "flag": "_dlg:D_C04_BOSS_ESCAPE"
       }
      }
     ]
    },
    "to": "YI2",
    "tx": 15,
    "ty": 10
   }
  ],
  "Y06": [
   {
    "id": "TR_C04_ZHE_EGG",
    "area": [
     29,
     14,
     9,
     6
    ],
    "dialog": "D_C04_ZHE_EGG",
    "requires": {
     "all": [
      {
       "flag": "clue_xs_3"
      },
      {
       "not": {
        "flag": "_dlg:D_C04_ZHE_EGG"
       }
      }
     ]
    }
   }
  ],
  "YK1": [
   {
    "id": "TR_C04_YK_STORY",
    "area": [
     23,
     32,
     3,
     3
    ],
    "dialog": "D_C04_YK_STORY",
    "requires": {
     "not": {
      "flag": "_dlg:D_C04_YK_STORY"
     }
    }
   },
   {
    "id": "TR_C04_YK_WRONG_J1E",
    "area": [
     34,
     27,
     2,
     2
    ],
    "dialog": "D_C04_YK_WRONG",
    "requires": {
     "not": {
      "flag": "_dlg:D_C04_YK_WRONG"
     }
    },
    "to": "YK1",
    "tx": 27,
    "ty": 27,
    "sfx": "raft_push"
   },
   {
    "id": "TR_C04_YK_BACK_J1E",
    "area": [
     34,
     27,
     2,
     2
    ],
    "dialog": "D_C04_YK_WRONG_SHORT",
    "requires": {
     "flag": "_dlg:D_C04_YK_WRONG"
    },
    "to": "YK1",
    "tx": 27,
    "ty": 27,
    "sfx": "raft_push"
   },
   {
    "id": "TR_C04_YK_WRONG_J2N",
    "area": [
     29,
     8,
     2,
     2
    ],
    "dialog": "D_C04_YK_WRONG",
    "requires": {
     "not": {
      "flag": "_dlg:D_C04_YK_WRONG"
     }
    },
    "to": "YK1",
    "tx": 29,
    "ty": 13,
    "sfx": "raft_push"
   },
   {
    "id": "TR_C04_YK_BACK_J2N",
    "area": [
     29,
     8,
     2,
     2
    ],
    "dialog": "D_C04_YK_WRONG_SHORT",
    "requires": {
     "flag": "_dlg:D_C04_YK_WRONG"
    },
    "to": "YK1",
    "tx": 29,
    "ty": 13,
    "sfx": "raft_push"
   },
   {
    "id": "TR_C04_YK_WRONG_J2E",
    "area": [
     39,
     14,
     1,
     2
    ],
    "dialog": "D_C04_YK_WRONG",
    "requires": {
     "not": {
      "flag": "_dlg:D_C04_YK_WRONG"
     }
    },
    "to": "YK1",
    "tx": 32,
    "ty": 14,
    "sfx": "raft_push"
   },
   {
    "id": "TR_C04_YK_BACK_J2E",
    "area": [
     39,
     14,
     1,
     2
    ],
    "dialog": "D_C04_YK_WRONG_SHORT",
    "requires": {
     "flag": "_dlg:D_C04_YK_WRONG"
    },
    "to": "YK1",
    "tx": 32,
    "ty": 14,
    "sfx": "raft_push"
   },
   {
    "id": "TR_C04_YK_WRONG_J3S",
    "area": [
     8,
     23,
     2,
     2
    ],
    "dialog": "D_C04_YK_WRONG",
    "requires": {
     "not": {
      "flag": "_dlg:D_C04_YK_WRONG"
     }
    },
    "to": "YK1",
    "tx": 8,
    "ty": 17,
    "sfx": "raft_push"
   },
   {
    "id": "TR_C04_YK_BACK_J3S",
    "area": [
     8,
     23,
     2,
     2
    ],
    "dialog": "D_C04_YK_WRONG_SHORT",
    "requires": {
     "flag": "_dlg:D_C04_YK_WRONG"
    },
    "to": "YK1",
    "tx": 8,
    "ty": 17,
    "sfx": "raft_push"
   },
   {
    "id": "TR_C04_YK_WRONG_J4W",
    "area": [
     9,
     7,
     3,
     3
    ],
    "dialog": "D_C04_YK_WRONG",
    "requires": {
     "not": {
      "flag": "_dlg:D_C04_YK_WRONG"
     }
    },
    "to": "YK1",
    "tx": 15,
    "ty": 7,
    "sfx": "raft_push"
   },
   {
    "id": "TR_C04_YK_BACK_J4W",
    "area": [
     9,
     7,
     3,
     3
    ],
    "dialog": "D_C04_YK_WRONG_SHORT",
    "requires": {
     "flag": "_dlg:D_C04_YK_WRONG"
    },
    "to": "YK1",
    "tx": 15,
    "ty": 7,
    "sfx": "raft_push"
   },
   {
    "id": "TR_C04_YK_WRONG_J4E",
    "area": [
     28,
     4,
     2,
     2
    ],
    "dialog": "D_C04_YK_WRONG",
    "requires": {
     "not": {
      "flag": "_dlg:D_C04_YK_WRONG"
     }
    },
    "to": "YK1",
    "tx": 23,
    "ty": 5,
    "sfx": "raft_push"
   },
   {
    "id": "TR_C04_YK_BACK_J4E",
    "area": [
     28,
     4,
     2,
     2
    ],
    "dialog": "D_C04_YK_WRONG_SHORT",
    "requires": {
     "flag": "_dlg:D_C04_YK_WRONG"
    },
    "to": "YK1",
    "tx": 23,
    "ty": 5,
    "sfx": "raft_push"
   },
   {
    "id": "TR_C04_YK_ISLAND",
    "area": [
     16,
     1,
     12,
     2
    ],
    "dialog": "D_C04_YK_ISLAND",
    "requires": {
     "all": [
      {
       "all": [
        {
         "active": "Q4_C04_S9"
        },
        {
         "not": {
          "flag": "IT_C04_SHARD_4"
         }
        }
       ]
      },
      {
       "not": {
        "flag": "_dlg:D_C04_YK_ISLAND"
       }
      }
     ]
    }
   },
   {
    "id": "TR_C04_YK_ISLAND_ALL",
    "area": [
     0,
     0,
     48,
     36
    ],
    "dialog": "D_C04_YK_ISLAND_ALL",
    "requires": {
     "all": [
      {
       "all": [
        {
         "active": "Q4_C04_S9"
        },
        {
         "flag": "IT_C04_SHARD_1"
        },
        {
         "flag": "IT_C04_SHARD_2"
        },
        {
         "flag": "IT_C04_SHARD_3"
        },
        {
         "flag": "IT_C04_SHARD_4"
        }
       ]
      },
      {
       "not": {
        "flag": "_dlg:D_C04_YK_ISLAND_ALL"
       }
      }
     ]
    }
   }
  ],
  "Y02": [
   {
    "id": "TR_C04_KAVALAN_DAY",
    "area": [
     28,
     31,
     19,
     5
    ],
    "dialog": "D_C04_KAVALAN_DAY",
    "requires": {
     "all": [
      {
       "quest": "Q4_C04_S9"
      },
      {
       "not": {
        "flag": "_dlg:D_C04_KAVALAN_DAY"
       }
      }
     ]
    }
   }
  ]
 }
};
window.DIALOGS_PLACEHOLDER_CH04 = [
 "D_C04_DRAFT_NPC_c04_kavalan_elder",
 "D_C04_DRAFT_NPC_c04_kavalan_elder_d"
];
