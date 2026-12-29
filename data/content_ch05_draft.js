/*
 * 勇者大冒險II — 第 5 章內容草稿：劇本對話 303 段、說話者、委託 15 個、對話旗標，以及疊在白模地圖上的 NPC／寶箱設定與觸發區
 * 由工具產生（python tools/build_chapter_maps.py --ch 5 第二遍，讀 content/ch05/*.json；那些檔由 node tools/build_chapter_content.js --ch 5 從細規格匯入），請勿手動修改
 * 除錯專用：不在 index.html 裡。
 */
window.DIALOGS_C05_CONTENT = {
 "D_C05_ARRIVE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "火車往前跑，車窗一邊是山，一邊是海。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "預告卡說：湖的名字是會跳龍門的魚！"
  },
  {
   "who": "c05_guide_sis",
   "emotion": "開心",
   "text": "歡迎來花蓮！你們在找湖嗎？"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "會跳龍門的魚……是鯉魚吧？"
  },
  {
   "who": "c05_guide_sis",
   "emotion": "開心",
   "text": "對！花蓮有一座鯉魚潭喔。"
  },
  {
   "who": "c05_guide_sis",
   "emotion": "擔心",
   "text": "潭邊的解說員早上撿到一張藍色卡片，"
  },
  {
   "who": "c05_guide_sis",
   "emotion": "擔心",
   "text": "她正在找人幫忙呢。"
  },
  {
   "who": "agu",
   "emotion": "驚訝",
   "text": "咕！藍色卡片，一定是借條！"
  }
 ],
 "D_C05_M1A": [
  {
   "who": "c05_lake_guide",
   "emotion": "擔心",
   "text": "你們是博物館的小偵探？太好了！"
  },
  {
   "who": "c05_lake_guide",
   "emotion": "擔心",
   "text": "這張卡片夾在解說牌上，還會發光。"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「玉里樂合碾米機的木漏斗，我借走了。」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「一定會還。——怪盜夜光鷗」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「附註：這裡的鯉魚，沒有一隻跳龍門。」"
  },
  {
   "who": "c05_lake_guide",
   "emotion": "擔心",
   "text": "剛才玉里的屋主也打電話來，"
  },
  {
   "who": "c05_lake_guide",
   "emotion": "擔心",
   "text": "說老碾米機少了一個木頭零件。"
  },
  {
   "who": "classmate",
   "emotion": "生氣",
   "text": "連碾米機的零件都借！"
  },
  {
   "who": "c05_lake_guide",
   "emotion": "平靜",
   "text": "他為什麼把卡片放在潭邊呢？"
  },
  {
   "who": "c05_lake_guide",
   "emotion": "平靜",
   "text": "先幫我認識潭裡的生物，好嗎？"
  }
 ],
 "D_C05_M1B": [
  {
   "who": "c05_lake_guide",
   "emotion": "開心",
   "text": "答對了！潭裡住了好多生物。"
  },
  {
   "who": "c05_lake_guide",
   "emotion": "平靜",
   "text": "晚上還有很多青蛙一起唱歌喔。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，碾米機很大，搬不走。"
  },
  {
   "who": "agu",
   "emotion": "神祕",
   "text": "所以他只拿走一個零件。"
  },
  {
   "who": "c05_lake_guide",
   "emotion": "擔心",
   "text": "對了，鳳林菸樓的阿婆，"
  },
  {
   "who": "c05_lake_guide",
   "emotion": "擔心",
   "text": "說工具被奇怪的麻雀撞翻了。"
  },
  {
   "who": "c05_lake_guide",
   "emotion": "平靜",
   "text": "玉里、光復糖廠和七星潭，也有人看過怪人。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "記下來！鳳林、麻雀、阿婆！"
  }
 ],
 "D_C05_M2A": [
  {
   "who": "c05_hakka_grandma",
   "emotion": "擔心",
   "text": "哎呀，你們來得正好。"
  },
  {
   "who": "c05_hakka_grandma",
   "emotion": "平靜",
   "text": "這棟老菸樓，以前是烤菸葉的地方。"
  },
  {
   "who": "c05_hakka_grandma",
   "emotion": "平靜",
   "text": "我們把它整理成社區展覽室。"
  },
  {
   "who": "c05_hakka_grandma",
   "emotion": "擔心",
   "text": "今天要把種菸的工具掛回牆上，"
  },
  {
   "who": "c05_hakka_grandma",
   "emotion": "擔心",
   "text": "一群鐵皮麻雀飛進來，撞倒竹竿。"
  },
  {
   "who": "c05_hakka_grandma",
   "emotion": "擔心",
   "text": "工具掉了 5 件，有的滾到外面。"
  },
  {
   "who": "c05_hakka_grandma",
   "emotion": "平靜",
   "text": "每個掛鉤上，我都貼了編號和工具的影子。"
  },
  {
   "who": "hero",
   "emotion": "開心",
   "text": "阿婆，我們幫你找回來！"
  }
 ],
 "D_C05_M2_WALL": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "竹竿架上有 5 個掛鉤，上面貼著編號牌。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "每張編號牌上，都畫著一件工具的影子。"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "照影子的形狀，一件一件掛上去吧。"
  }
 ],
 "D_C05_M2_WRONG": [
  {
   "who": "c05_hakka_grandma",
   "emotion": "平靜",
   "text": "再看一次影子的形狀，慢慢來喔。"
  }
 ],
 "D_C05_M2B": [
  {
   "who": "c05_hakka_grandma",
   "emotion": "開心",
   "text": "掛好了！跟我小時候看到的一樣。"
  },
  {
   "who": "c05_hakka_grandma",
   "emotion": "開心",
   "text": "承蒙你！"
  },
  {
   "who": "c05_hakka_grandma",
   "emotion": "平靜",
   "text": "就是「謝謝你」的意思。"
  },
  {
   "who": "c05_hakka_grandma",
   "emotion": "神祕",
   "text": "對了，那群麻雀往玉里飛走了。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "幫完忙，肚子好餓，想吃地瓜酥！"
  }
 ],
 "D_C05_M3A": [
  {
   "who": "c05_sugar_staff",
   "emotion": "開心",
   "text": "歡迎來糖廠！要吃冰嗎？"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "請問，有沒有看到奇怪的人？"
  },
  {
   "who": "c05_sugar_staff",
   "emotion": "神祕",
   "text": "有！昨天有個人走過糖廠前面，"
  },
  {
   "who": "c05_sugar_staff",
   "emotion": "驚訝",
   "text": "麻雀都不敢靠近他耶。"
  },
  {
   "who": "agu",
   "emotion": "神祕",
   "text": "咕！這是線索，阿哲記下來。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "記好了！麻雀不敢靠近！"
  },
  {
   "who": "c05_sugar_staff",
   "emotion": "平靜",
   "text": "可以幫我一個忙嗎？騎腳踏車的客人，"
  },
  {
   "who": "c05_sugar_staff",
   "emotion": "平靜",
   "text": "常常問我幾公里，我老是算錯。"
  }
 ],
 "D_C05_M3B": [
  {
   "who": "c05_sugar_staff",
   "emotion": "開心",
   "text": "原來 1 公里就是 1000 公尺！"
  },
  {
   "who": "c05_sugar_staff",
   "emotion": "開心",
   "text": "以後客人問，我就會回答了。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "幫完忙，可以吃一支冰棒嗎？"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，玉里和七星潭也要去問問。"
  }
 ],
 "D_C05_WIT1": [
  {
   "who": "c05_yuli_farmer",
   "emotion": "平靜",
   "text": "你們在找怪人？我是看過一個。"
  },
  {
   "who": "c05_yuli_farmer",
   "emotion": "神祕",
   "text": "田中間有個人戴斗笠、身上插著稻草，"
  },
  {
   "who": "c05_yuli_farmer",
   "emotion": "神祕",
   "text": "站著一動也不動。"
  },
  {
   "who": "c05_yuli_farmer",
   "emotion": "平靜",
   "text": "我的田，本來沒有放稻草人啊。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "記好了！斗笠、稻草、不會動！"
  }
 ],
 "D_C05_WIT3": [
  {
   "who": "c05_stone_kid",
   "emotion": "開心",
   "text": "你看，這顆石頭黑黑亮亮的。"
  },
  {
   "who": "c05_stone_kid",
   "emotion": "平靜",
   "text": "我看完都會放回去喔。"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "小石，你有看過奇怪的人嗎？"
  },
  {
   "who": "c05_stone_kid",
   "emotion": "神祕",
   "text": "有！他站在防風林旁邊，"
  },
  {
   "who": "c05_stone_kid",
   "emotion": "神祕",
   "text": "他的手一直張開，像一個十字。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "記好了！手張開，像十字！"
  }
 ],
 "D_C05_M4A": [
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "{name}，我們來整理筆記吧！"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "玉里、光復、七星潭的人，都問過了嗎？"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，三條線索都有了，再找阿哲推理。"
  }
 ],
 "D_C05_M4_WRONG": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，再讀一次三條線索。"
  }
 ],
 "D_C05_M4B": [
  {
   "who": "hero",
   "emotion": "開心",
   "text": "是稻草人！他扮成稻草人農夫！"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "對耶！稻草人就是要嚇麻雀！"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，舞鶴的巡守阿伯在找我們。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "說掃叭隧道裡有啾啾聲。"
  }
 ],
 "D_C05_M5L": [
  {
   "who": "c05_tunnel_uncle",
   "emotion": "平靜",
   "text": "隧道是古蹟，柵欄先關著喔。"
  }
 ],
 "D_C05_M5A": [
  {
   "who": "c05_tunnel_uncle",
   "emotion": "擔心",
   "text": "這個紅磚拱，是很老的鐵路隧道。"
  },
  {
   "who": "c05_tunnel_uncle",
   "emotion": "擔心",
   "text": "這幾天，裡面一直傳出啾啾聲。"
  },
  {
   "who": "c05_tunnel_uncle",
   "emotion": "平靜",
   "text": "怪盜躲在最裡面的老通道。"
  },
  {
   "who": "c05_tunnel_uncle",
   "emotion": "平靜",
   "text": "我陪你們把柵欄打開，小心走。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，裡面沒有小地圖，線索都在牆上。"
  }
 ],
 "D_C05_HD_MAP_GET": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "地上掉了半張古地圖，畫著箭頭和數字。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "角落有海鷗！是怪盜掉的吧？"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，古地圖畫的是方向和距離。"
  }
 ],
 "D_C05_HD_COMPASS": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "地上畫著大羅盤，八個方位字都寫著。"
  },
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "古地圖的起點，蓋上了章。"
  }
 ],
 "D_C05_HD_BOARD": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "說明板：「羅盤上北下南、左西右東。」"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "「1 公里＝1000 公尺。」"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "「樁上的數字＝從北口走過來的距離。」"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "「走完最後一段，在樁旁邊往南看。」"
  }
 ],
 "D_C05_HD_POST": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "白色里程樁：「距北口 {meters} 公尺」"
  }
 ],
 "D_C05_HD_POST_OK": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "對了！古地圖上這一段變成紅色。"
  }
 ],
 "D_C05_HD_POST_WRONG1": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "這根樁不是古地圖的下一站。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，看看古地圖說明板，剛剛往哪個方向走？"
  }
 ],
 "D_C05_HD_POST_WRONG2": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "下一站在「{dir}」邊，再看看古地圖。"
  }
 ],
 "D_C05_HD_MAP_DONE": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "全部走對了！在這根樁旁邊往南看看。"
  }
 ],
 "D_C05_HD_DECOY_1": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "這塊磚的刻痕不完整，記號對不上。"
  }
 ],
 "D_C05_HD_DECOY_2": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "只是一塊補過的磚。"
  }
 ],
 "D_C05_HD_DOOR_HALF": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "磚上的記號只亮了一半。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "好像要先照古地圖走完。"
  }
 ],
 "D_C05_HD_MAP_A_OK": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "古地圖對準三角形加圓點，發亮了！"
  },
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "紅磚往兩邊縮進去，暗門打開了。"
  }
 ],
 "D_C05_HD_CARDS": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "架上有 4 張卡：水黽、小魚、田螺、塑膠瓶。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "卡片拿到了，背包裡可以打開看。"
  }
 ],
 "D_C05_HD_POND": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "說明板：水生動物移動的方式不一樣。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "有的停在水面上滑行，有的在水中游，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "有的在水底慢慢爬。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "不屬於水裡的東西，請放進回收桶。"
  }
 ],
 "D_C05_HD_POND_WRONG": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "這張卡好像不住在這裡，再看看說明板。"
  }
 ],
 "D_C05_HD_POND_OK": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "水退了，池底露出往下的階梯。"
  },
  {
   "who": "agu",
   "emotion": "開心",
   "text": "咕，水乾淨了，動物才住得好。"
  }
 ],
 "D_C05_HD_SURVEY": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "三腳架上的測量儀，鏡片一閃一閃！"
  },
  {
   "who": "classmate",
   "emotion": "擔心",
   "text": "它在亂量距離，還守著水池！"
  }
 ],
 "D_C05_HD_MAP_B": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "牆上釘著另一張古地圖，缺了一角。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "這張寫的是「幾公里幾公尺」。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，古地圖寫公里，樁上寫公尺喔。"
  }
 ],
 "D_C05_HD_MAP_B_MISSING": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "古地圖的下一段，被捲走了。"
  },
  {
   "who": "agu",
   "emotion": "神祕",
   "text": "咕，去找那捲會動的地圖！"
  }
 ],
 "D_C05_HD_SCROLL": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "一大捲地圖自己捲開，又捲回去！"
  },
  {
   "who": "agu",
   "emotion": "驚訝",
   "text": "咕！古地圖缺的一角在它身上！"
  }
 ],
 "D_C05_HD_SCROLL_WIN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "捲捲號捲不動了，地圖攤平在地上。"
  },
  {
   "who": "hero",
   "emotion": "開心",
   "text": "這是古地圖 B 缺的那一角！"
  }
 ],
 "D_C05_HD_MAP_B_OK": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "記號發亮，紅磚縮進去，暗門打開了！"
  }
 ],
 "D_C05_HD_EXIT": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "牌子：「拉下拉桿，南口鐵門會打開。」"
  },
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "喀啦！遠遠傳來鐵門打開的聲音。"
  },
  {
   "who": "agu",
   "emotion": "開心",
   "text": "咕！出口通了，以後走這裡比較快。"
  }
 ],
 "D_C05_TUNNEL_END": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "門後是怪盜的工作檯，滿桌麻雀零件。"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "這是藍圖……啾啾三兄弟？"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "紙條：「黃昏，稻田邊見。」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「附註：稻草好癢，我忍得很辛苦。」"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "稻田邊！就是玉里吧！"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，旁邊有一根拉桿，去看看。"
  }
 ],
 "D_C05_M6A": [
  {
   "who": "c05_yuli_farmer",
   "emotion": "擔心",
   "text": "你們看，田中間又多了一個稻草人。"
  },
  {
   "who": "c05_yuli_farmer",
   "emotion": "擔心",
   "text": "我真的沒有放過稻草人啊。"
  },
  {
   "who": "agu",
   "emotion": "神祕",
   "text": "咕，紙條說黃昏，現在剛好黃昏。"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "我們去看看。阿哲，跟緊喔。"
  }
 ],
 "D_C05_M6B": [
  {
   "who": "c05_mill_host",
   "emotion": "開心",
   "text": "木漏斗回來了！謝謝你們！"
  },
  {
   "who": "c05_heritage_staff",
   "emotion": "平靜",
   "text": "我是文化局的人，來幫忙裝回去。"
  },
  {
   "who": "c05_heritage_staff",
   "emotion": "平靜",
   "text": "這台碾米機是登錄的古物，要好好保護。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，我們在旁邊看就好，不碰機器。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "木漏斗裝回碾米機的頂上，剛剛好。"
  },
  {
   "who": "c05_mill_host",
   "emotion": "開心",
   "text": "以前大家把稻穀送來這裡碾成米。"
  },
  {
   "who": "c05_mill_host",
   "emotion": "平靜",
   "text": "我們會好好照顧它。"
  },
  {
   "who": "director",
   "emotion": "開心",
   "text": "{name}，這是第 5 枚文物守護章！"
  },
  {
   "who": "director",
   "emotion": "開心",
   "text": "都是大家的功勞！"
  }
 ],
 "D_C05_S1A": [
  {
   "who": "c05_amis_youth",
   "emotion": "開心",
   "text": "nga'ay ho！"
  },
  {
   "who": "c05_amis_youth",
   "emotion": "平靜",
   "text": "就是「你好」。我是港口部落的阿美族。"
  },
  {
   "who": "c05_amis_youth",
   "emotion": "平靜",
   "text": "平常我在海邊幫遊客導覽。"
  },
  {
   "who": "c05_amis_youth",
   "emotion": "擔心",
   "text": "這幾天，鐵皮麻雀在海邊亂飛，"
  },
  {
   "who": "c05_amis_youth",
   "emotion": "擔心",
   "text": "大家沒辦法好好準備今年的祭典。"
  },
  {
   "who": "c05_amis_youth",
   "emotion": "平靜",
   "text": "可以幫忙讓 3 隻麻雀停下來嗎？"
  }
 ],
 "D_C05_S1B": [
  {
   "who": "c05_amis_youth",
   "emotion": "開心",
   "text": "謝謝！海邊安靜下來了。"
  },
  {
   "who": "c05_amis_youth",
   "emotion": "平靜",
   "text": "傍晚有豐年祭，要不要在外面看看？"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "拍照要先問，祭場不能隨便進去。"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "那我把想問的寫在筆記上，等一下問。"
  }
 ],
 "D_C05_ILISIN_VIEW": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "大樹下，遠遠看見族人圍成一個大圈。"
  },
  {
   "who": "c05_amis_youth",
   "emotion": "平靜",
   "text": "豐年祭是收成後感謝的日子。"
  },
  {
   "who": "c05_amis_youth",
   "emotion": "平靜",
   "text": "年輕人也在這幾天學習部落的事。"
  },
  {
   "who": "c05_amis_youth",
   "emotion": "平靜",
   "text": "祭場中間，外人不能進去喔。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，族人帶路的時候，我們跟在後面就好。"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "請問，我可以把今天寫進報告嗎？"
  },
  {
   "who": "c05_amis_youth",
   "emotion": "開心",
   "text": "可以！寫你看到的，不要拍照就好。"
  }
 ],
 "D_C05_S2A": [
  {
   "who": "c05_truku_youth",
   "emotion": "開心",
   "text": "embiyax su hug？"
  },
  {
   "who": "c05_truku_youth",
   "emotion": "平靜",
   "text": "就是「你好嗎」。我住支亞干部落。"
  },
  {
   "who": "c05_truku_youth",
   "emotion": "平靜",
   "text": "我是太魯閣族，在國小教體育。"
  },
  {
   "who": "c05_truku_youth",
   "emotion": "擔心",
   "text": "田邊有鐵皮麻雀，一直飛來飛去，"
  },
  {
   "who": "c05_truku_youth",
   "emotion": "擔心",
   "text": "我們要去感恩祭，麻雀卻一直搗蛋。"
  },
  {
   "who": "c05_truku_youth",
   "emotion": "平靜",
   "text": "幫我讓 3 隻麻雀停下來，好嗎？"
  }
 ],
 "D_C05_S2B": [
  {
   "who": "c05_truku_youth",
   "emotion": "開心",
   "text": "太好了！可以出發了。"
  },
  {
   "who": "c05_truku_youth",
   "emotion": "平靜",
   "text": "感恩祭是萬榮鄉大家一起辦的。"
  },
  {
   "who": "c05_truku_youth",
   "emotion": "平靜",
   "text": "我帶你們去，坐在觀眾區看。"
  }
 ],
 "D_C05_MGAY_VIEW": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "運動場上，各村的隊伍在比賽。"
  },
  {
   "who": "c05_truku_youth",
   "emotion": "平靜",
   "text": "有摔角，還有很多傳統技藝比賽。"
  },
  {
   "who": "c05_truku_youth",
   "emotion": "平靜",
   "text": "小米收割以後，我們感謝祖先。"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "大家都好認真，好厲害！"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，我們在觀眾區安靜看就好。"
  }
 ],
 "D_C05_S3A": [
  {
   "who": "c05_kavalan_aunt",
   "emotion": "開心",
   "text": "nengi isu！"
  },
  {
   "who": "c05_kavalan_aunt",
   "emotion": "平靜",
   "text": "就是「你好」。我是新社的噶瑪蘭族。"
  },
  {
   "who": "c05_kavalan_aunt",
   "emotion": "平靜",
   "text": "我們的老家在宜蘭，後來搬到這片海邊。"
  },
  {
   "who": "c05_kavalan_aunt",
   "emotion": "平靜",
   "text": "我們用香蕉樹的纖維織布。"
  },
  {
   "who": "c05_kavalan_aunt",
   "emotion": "擔心",
   "text": "可是機關的風，把垃圾吹上海灘了。"
  },
  {
   "who": "c05_kavalan_aunt",
   "emotion": "平靜",
   "text": "幫我撿 5 件，再回答我的問題。"
  }
 ],
 "D_C05_S3B": [
  {
   "who": "c05_kavalan_aunt",
   "emotion": "開心",
   "text": "海灘乾淨了，海也會開心。"
  },
  {
   "who": "c05_kavalan_aunt",
   "emotion": "平靜",
   "text": "海裡的生物，最怕塑膠袋。"
  },
  {
   "who": "c05_kavalan_aunt",
   "emotion": "平靜",
   "text": "你們看，那邊是今年豐年祭的人。"
  }
 ],
 "D_C05_QATABAN_VIEW": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "阿姨看著遠遠的海邊，笑了。"
  },
  {
   "who": "c05_kavalan_aunt",
   "emotion": "平靜",
   "text": "豐年祭的時候，族人都回來了。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，我們在這裡遠遠看就好。"
  }
 ],
 "D_C05_S4A": [
  {
   "who": "c05_sakizaya_sis",
   "emotion": "開心",
   "text": "mahica tu！"
  },
  {
   "who": "c05_sakizaya_sis",
   "emotion": "平靜",
   "text": "就是「你好」。我是撒奇萊雅族。"
  },
  {
   "who": "c05_sakizaya_sis",
   "emotion": "平靜",
   "text": "我在國福里的安親班當老師。"
  },
  {
   "who": "c05_sakizaya_sis",
   "emotion": "平靜",
   "text": "可以幫我看看小朋友的讀書單嗎？"
  }
 ],
 "D_C05_S4B": [
  {
   "who": "c05_sakizaya_sis",
   "emotion": "開心",
   "text": "謝謝！你讀故事讀得好仔細。"
  },
  {
   "who": "c05_sakizaya_sis",
   "emotion": "平靜",
   "text": "我們每年秋天有火神祭，"
  },
  {
   "who": "c05_sakizaya_sis",
   "emotion": "平靜",
   "text": "用來紀念祖先，點火祈求平安。"
  },
  {
   "who": "c05_sakizaya_sis",
   "emotion": "平靜",
   "text": "那是很重要的日子，我們用心準備。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，謝謝姊姊說給我們聽。"
  }
 ],
 "D_C05_S5A": [
  {
   "who": "c05_beach_vol",
   "emotion": "擔心",
   "text": "地上的解說牌，被鐵皮麻雀啄花了。"
  },
  {
   "who": "c05_beach_vol",
   "emotion": "平靜",
   "text": "幫我想想，缺的字該寫什麼？"
  }
 ],
 "D_C05_S5B": [
  {
   "who": "c05_beach_vol",
   "emotion": "開心",
   "text": "補好了！大家又看得懂了。"
  },
  {
   "who": "c05_beach_vol",
   "emotion": "平靜",
   "text": "來七星潭，看海就好，不要下水喔。"
  }
 ],
 "D_C05_S6A": [
  {
   "who": "c05_pine_vol",
   "emotion": "平靜",
   "text": "這些老松樹，比我年紀還大。"
  },
  {
   "who": "c05_pine_vol",
   "emotion": "平靜",
   "text": "我在整理花蓮以前的老照片。"
  },
  {
   "who": "c05_pine_vol",
   "emotion": "平靜",
   "text": "以前和現在，住的人有什麼不一樣？"
  }
 ],
 "D_C05_S6B": [
  {
   "who": "c05_pine_vol",
   "emotion": "開心",
   "text": "對！人口會搬來，也會搬走。"
  },
  {
   "who": "c05_pine_vol",
   "emotion": "平靜",
   "text": "城市就是這樣慢慢變化的。"
  }
 ],
 "D_C05_S7A": [
  {
   "who": "c05_lake_kid",
   "emotion": "開心",
   "text": "我要騎完環潭的腳踏車道！"
  },
  {
   "who": "c05_lake_kid",
   "emotion": "擔心",
   "text": "可是我不知道騎了幾公里。"
  }
 ],
 "D_C05_S7B": [
  {
   "who": "c05_lake_kid",
   "emotion": "開心",
   "text": "原來繞一圈大約 5 公里！"
  },
  {
   "who": "c05_lake_kid",
   "emotion": "開心",
   "text": "我要再騎一圈，就是 10 公里！"
  }
 ],
 "D_C05_S8A": [
  {
   "who": "c05_hakka_uncle",
   "emotion": "平靜",
   "text": "我爸爸小時候，從西部搬來這裡。"
  },
  {
   "who": "c05_hakka_uncle",
   "emotion": "平靜",
   "text": "很多客家家庭，來東部種菸葉。"
  },
  {
   "who": "c05_hakka_uncle",
   "emotion": "平靜",
   "text": "你知道人為什麼會搬家嗎？"
  }
 ],
 "D_C05_S8B": [
  {
   "who": "c05_hakka_uncle",
   "emotion": "開心",
   "text": "說得好！為了工作，也為了生活。"
  },
  {
   "who": "c05_hakka_uncle",
   "emotion": "開心",
   "text": "食飽吂？"
  },
  {
   "who": "c05_hakka_uncle",
   "emotion": "平靜",
   "text": "就是「吃飽了沒」，也是打招呼喔。"
  }
 ],
 "D_C05_S9A": [
  {
   "who": "c05_tourist",
   "emotion": "開心",
   "text": "Hello! Is this Hualien?"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "他好像想問路，我們來幫他。"
  }
 ],
 "D_C05_S9B": [
  {
   "who": "c05_tourist",
   "emotion": "開心",
   "text": "Thank you! I like Hualien!"
  }
 ],
 "D_C05_PRANK_1": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "寶箱裡跳出一張卡片和一把稻草！"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "又是冷笑話卡！我來念！"
  }
 ],
 "D_C05_PRANK_2": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "寶箱裡滾出一顆黑亮的小石頭！"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，石頭下面壓著冷笑話卡。"
  }
 ],
 "D_C05_PRANK_3": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "寶箱一打開，噴出一陣米糠！"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "哈啾！卡片上又是冷笑話！"
  }
 ],
 "D_C05_ZHE_H02": [
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "海好藍！石頭好亮！我不要下水就好。"
  }
 ],
 "D_C05_ZHE_H03": [
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "鯉魚潭真的有鯉魚嗎？我想看！"
  }
 ],
 "D_C05_ZHE_H04": [
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "糖廠的冰棒！可以吃一支嗎？"
  }
 ],
 "D_C05_ZHE_H05": [
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "紅色的橋，配黃色的稻田，好漂亮！"
  }
 ],
 "D_C05_ZHE_H06": [
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "族人帶路，我們跟在後面，對吧？"
  }
 ],
 "D_C05_ZHE_BATTLE_START": [
  {
   "who": "classmate",
   "emotion": "擔心",
   "text": "麻雀好多隻！{name}加油！"
  }
 ],
 "D_C05_ZHE_BATTLE_END": [
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "搞定了！我全部記下來了！"
  }
 ],
 "D_C05_STATION_IDLE": [
  {
   "who": "c05_station_staff",
   "emotion": "平靜",
   "text": "去過的車站，我都能幫你們選站。"
  }
 ],
 "D_C05_STATION_IDLE_END": [
  {
   "who": "c05_station_staff",
   "emotion": "開心",
   "text": "下一站要去哪裡？想好了再來找我。"
  }
 ],
 "D_C05_GUIDE_IDLE": [
  {
   "who": "c05_guide_sis",
   "emotion": "平靜",
   "text": "鯉魚潭在壽豐，往縱谷那邊走。"
  }
 ],
 "D_C05_GUIDE_IDLE_END": [
  {
   "who": "c05_guide_sis",
   "emotion": "開心",
   "text": "木漏斗回家了？太好了！"
  }
 ],
 "D_C05_GUILD_IDLE": [
  {
   "who": "c05_guild",
   "emotion": "平靜",
   "text": "想轉職，到第 2 章的板橋找公會導師喔。"
  }
 ],
 "D_C05_GUILD_IDLE_END": [
  {
   "who": "c05_guild",
   "emotion": "開心",
   "text": "打倒稻草人的小偵探，歡迎再來！"
  }
 ],
 "D_C05_SNACK_IDLE": [
  {
   "who": "c05_snack",
   "emotion": "開心",
   "text": "來看看花蓮的名產喔！"
  }
 ],
 "D_C05_PINE_IDLE": [
  {
   "who": "c05_pine_vol",
   "emotion": "平靜",
   "text": "松園的名字，就是因為老松樹。"
  }
 ],
 "D_C05_PINE_IDLE_END": [
  {
   "who": "c05_pine_vol",
   "emotion": "開心",
   "text": "老照片整理好了，謝謝你們。"
  }
 ],
 "D_C05_SAKI_IDLE": [
  {
   "who": "c05_sakizaya_sis",
   "emotion": "平靜",
   "text": "安親班的小朋友，最愛聽故事。"
  }
 ],
 "D_C05_SAKI_IDLE_END": [
  {
   "who": "c05_sakizaya_sis",
   "emotion": "開心",
   "text": "下次來，跟小朋友一起讀故事吧。"
  }
 ],
 "D_C05_TOURIST_IDLE": [
  {
   "who": "c05_tourist",
   "emotion": "平靜",
   "text": "Hello! Hello!"
  }
 ],
 "D_C05_TOURIST_IDLE_END": [
  {
   "who": "c05_tourist",
   "emotion": "開心",
   "text": "Thank you! Bye!"
  }
 ],
 "D_C05_MOB_BIKE": [
  {
   "who": "c05_mob_bike",
   "emotion": "平靜",
   "text": "我每天騎腳踏車，騎好幾公里。"
  }
 ],
 "D_C05_MOB_BIKE_END": [
  {
   "who": "c05_mob_bike",
   "emotion": "開心",
   "text": "麻雀機關不見了，路上安靜多了。"
  }
 ],
 "D_C05_MOB_STUDENT": [
  {
   "who": "c05_mob_student",
   "emotion": "擔心",
   "text": "鐵皮麻雀把我的帽子啄歪了。"
  }
 ],
 "D_C05_MOB_STUDENT_END": [
  {
   "who": "c05_mob_student",
   "emotion": "開心",
   "text": "聽說你們抓到怪盜？好酷！"
  }
 ],
 "D_C05_INN_IDLE": [
  {
   "who": "c05_inn",
   "emotion": "平靜",
   "text": "陳館長交代過，要讓你們好好休息。"
  }
 ],
 "D_C05_INN_IDLE_END": [
  {
   "who": "c05_inn",
   "emotion": "開心",
   "text": "辛苦了！今晚睡飽一點喔。"
  }
 ],
 "D_C05_SHOP_IDLE": [
  {
   "who": "c05_shop",
   "emotion": "平靜",
   "text": "走縱谷要準備藥草，路很長喔。"
  }
 ],
 "D_C05_SMITH_IDLE": [
  {
   "who": "c05_smith",
   "emotion": "平靜",
   "text": "我以前修農機，現在幫你修裝備。"
  }
 ],
 "D_C05_STONE_IDLE_END": [
  {
   "who": "c05_stone_kid",
   "emotion": "開心",
   "text": "石頭看完放回去，海邊才會一直漂亮。"
  }
 ],
 "D_C05_BEACHVOL_IDLE": [
  {
   "who": "c05_beach_vol",
   "emotion": "平靜",
   "text": "這裡的海灣彎彎的，像月牙。"
  }
 ],
 "D_C05_BEACHVOL_IDLE_END": [
  {
   "who": "c05_beach_vol",
   "emotion": "開心",
   "text": "解說牌補好了，歡迎再來。"
  }
 ],
 "D_C05_STAR_IDLE": [
  {
   "who": "c05_star_uncle",
   "emotion": "平靜",
   "text": "晚上在這裡，可以看到好多星星。"
  }
 ],
 "D_C05_STAR_IDLE_END": [
  {
   "who": "c05_star_uncle",
   "emotion": "開心",
   "text": "今晚沒有麻雀亂飛，星星更清楚了。"
  }
 ],
 "D_C05_LAKE_IDLE": [
  {
   "who": "c05_lake_guide",
   "emotion": "擔心",
   "text": "木漏斗要早點找回來才好。"
  }
 ],
 "D_C05_LAKE_IDLE_END": [
  {
   "who": "c05_lake_guide",
   "emotion": "開心",
   "text": "晚上可以來看螢火蟲，記得不要抓喔。"
  }
 ],
 "D_C05_LAKEKID_IDLE": [
  {
   "who": "c05_lake_kid",
   "emotion": "平靜",
   "text": "我在練騎車，要騎完一整圈。"
  }
 ],
 "D_C05_LAKEKID_IDLE_END": [
  {
   "who": "c05_lake_kid",
   "emotion": "開心",
   "text": "我騎完兩圈了！10 公里！"
  }
 ],
 "D_C05_GRANDMA_IDLE": [
  {
   "who": "c05_hakka_grandma",
   "emotion": "擔心",
   "text": "工具還沒找齊，真傷腦筋。"
  }
 ],
 "D_C05_GRANDMA_IDLE_END": [
  {
   "who": "c05_hakka_grandma",
   "emotion": "開心",
   "text": "展覽室開幕了，常常回來看喔。"
  }
 ],
 "D_C05_TOBACCO_IDLE": [
  {
   "who": "c05_hakka_uncle",
   "emotion": "平靜",
   "text": "菸樓屋頂上那個小屋頂，叫太子樓。"
  }
 ],
 "D_C05_TOBACCO_IDLE_END": [
  {
   "who": "c05_hakka_uncle",
   "emotion": "開心",
   "text": "下次來，我帶你們看老照片。"
  }
 ],
 "D_C05_SUGAR_IDLE": [
  {
   "who": "c05_sugar_staff",
   "emotion": "平靜",
   "text": "糖廠旁邊有一排日式木頭宿舍喔。"
  }
 ],
 "D_C05_SUGAR_IDLE_END": [
  {
   "who": "c05_sugar_staff",
   "emotion": "開心",
   "text": "抓到怪盜啦？請你們吃冰！"
  }
 ],
 "D_C05_TRUKU_IDLE": [
  {
   "who": "c05_truku_youth",
   "emotion": "擔心",
   "text": "麻雀機關一直在田邊飛。"
  }
 ],
 "D_C05_TRUKU_IDLE_END": [
  {
   "who": "c05_truku_youth",
   "emotion": "開心",
   "text": "下課後我要練跑步，一起來嗎？"
  }
 ],
 "D_C05_TUNNEL_IDLE": [
  {
   "who": "c05_tunnel_uncle",
   "emotion": "平靜",
   "text": "這個隧道，是很久以前蓋的。"
  }
 ],
 "D_C05_TUNNEL_IDLE_END": [
  {
   "who": "c05_tunnel_uncle",
   "emotion": "開心",
   "text": "啾啾聲沒了，我可以好好巡邏了。"
  }
 ],
 "D_C05_AMIS_IDLE": [
  {
   "who": "c05_amis_youth",
   "emotion": "擔心",
   "text": "海邊的麻雀機關，讓大家好煩惱。"
  }
 ],
 "D_C05_AMIS_IDLE_END": [
  {
   "who": "c05_amis_youth",
   "emotion": "開心",
   "text": "海風好舒服，歡迎再來港口。"
  }
 ],
 "D_C05_KAVALAN_IDLE": [
  {
   "who": "c05_kavalan_aunt",
   "emotion": "擔心",
   "text": "海灘上多了好多垃圾。"
  }
 ],
 "D_C05_KAVALAN_IDLE_END": [
  {
   "who": "c05_kavalan_aunt",
   "emotion": "開心",
   "text": "新社的海，今天也很乾淨。"
  }
 ],
 "D_C05_MOB_COAST": [
  {
   "who": "c05_mob_coast",
   "emotion": "平靜",
   "text": "沿著海岸騎車，風好大喔。"
  }
 ],
 "D_C05_MOB_COAST_END": [
  {
   "who": "c05_mob_coast",
   "emotion": "開心",
   "text": "麻雀不見了，騎車順多了。"
  }
 ],
 "D_C05_FARMER_IDLE_END": [
  {
   "who": "c05_yuli_farmer",
   "emotion": "開心",
   "text": "田裡只剩真的稻子了，哈哈。"
  }
 ],
 "D_C05_HOST_IDLE": [
  {
   "who": "c05_mill_host",
   "emotion": "擔心",
   "text": "老碾米機少了木漏斗，好心疼。"
  }
 ],
 "D_C05_HOST_IDLE_END": [
  {
   "who": "c05_mill_host",
   "emotion": "開心",
   "text": "木漏斗裝好了，它又完整了。"
  }
 ],
 "D_C05_BRIDGE_IDLE": [
  {
   "who": "c05_bridge_kid",
   "emotion": "開心",
   "text": "紅色的橋上，等一下有火車經過！"
  }
 ],
 "D_C05_BRIDGE_IDLE_END": [
  {
   "who": "c05_bridge_kid",
   "emotion": "開心",
   "text": "稻子變金黃色了，橋更好看了。"
  }
 ],
 "D_C05_MOB_PAINTER": [
  {
   "who": "c05_mob_painter",
   "emotion": "擔心",
   "text": "我在畫老松樹，鐵皮麻雀一直來搗蛋。"
  }
 ],
 "D_C05_MOB_PAINTER_END": [
  {
   "who": "c05_mob_painter",
   "emotion": "開心",
   "text": "畫好了！老松樹看起來好有精神。"
  }
 ],
 "D_C05_FL_STATION": [
  {
   "who": "c05_fl_station",
   "emotion": "平靜",
   "text": "鳳林站到了。去過的車站，我都能幫你選。"
  }
 ],
 "D_C05_FL_STATION_END": [
  {
   "who": "c05_fl_station",
   "emotion": "開心",
   "text": "菸樓的展覽室開了，有空去看看喔。"
  }
 ],
 "D_C05_MOB_CYCLIST": [
  {
   "who": "c05_mob_cyclist",
   "emotion": "開心",
   "text": "繞潭一圈大約 5 公里，騎起來好舒服。"
  }
 ],
 "D_C05_MOB_CYCLIST_END": [
  {
   "who": "c05_mob_cyclist",
   "emotion": "開心",
   "text": "麻雀機關不見了，今天騎得好順！"
  }
 ],
 "D_C05_GF_STATION": [
  {
   "who": "c05_gf_station",
   "emotion": "平靜",
   "text": "光復站到了。要去哪一站，跟我說。"
  }
 ],
 "D_C05_GF_STATION_END": [
  {
   "who": "c05_gf_station",
   "emotion": "開心",
   "text": "隧道南口通了，去玉里方便多了。"
  }
 ],
 "D_C05_MOB_ICECREAM": [
  {
   "who": "c05_mob_icecream",
   "emotion": "開心",
   "text": "芋頭冰棒好好吃，你們也吃一支吧！"
  }
 ],
 "D_C05_MOB_ICECREAM_END": [
  {
   "who": "c05_mob_icecream",
   "emotion": "開心",
   "text": "怪盜被抓到了？再吃一支慶祝！"
  }
 ],
 "D_C05_YL_STATION": [
  {
   "who": "c05_yl_station",
   "emotion": "平靜",
   "text": "玉里站到了。去過的車站都能選喔。"
  }
 ],
 "D_C05_YL_STATION_END": [
  {
   "who": "c05_yl_station",
   "emotion": "開心",
   "text": "下一站在哪裡？解開預告卡就知道了。"
  }
 ],
 "D_C05_BOSS_1A": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "金黃色的稻田中間，站著一個稻草人。"
  },
  {
   "who": "c05_scarecrow",
   "emotion": "平靜",
   "text": "……（一動也不動）"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "稻草人先生，站累了吧？吃飯糰！"
  },
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "稻草人的手，慢慢伸向飯糰……"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "證人說，他一動也不動喔！"
  },
  {
   "who": "hero",
   "emotion": "開心",
   "text": "真的稻草人，才不會伸手拿飯糰！"
  },
  {
   "who": "c05_scarecrow",
   "emotion": "驚訝",
   "text": "啊！我、我只是肚子餓……"
  },
  {
   "who": "c05_scarecrow",
   "emotion": "生氣",
   "text": "哼，被看穿也沒關係！來比一場！"
  }
 ],
 "D_C05_BOSS_1B": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "斗笠一甩，藍色斗篷在晚風裡飄起來。"
  },
  {
   "who": "kaito",
   "emotion": "開心",
   "text": "沒錯！我就是怪盜夜光鷗！"
  },
  {
   "who": "kaito",
   "emotion": "生氣",
   "text": "不准笑！我可是很帥的怪盜！"
  },
  {
   "who": "kaito",
   "emotion": "開心",
   "text": "出來吧，發條麻雀啾啾三兄弟！"
  },
  {
   "who": "jiujiu",
   "emotion": "生氣",
   "text": "（啾！啾！啾！三隻一起飛起來）"
  },
  {
   "who": "agu",
   "emotion": "驚訝",
   "text": "咕！一次三隻，一隻一隻來！"
  }
 ],
 "D_C05_BOSS_2_WIN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "三隻麻雀「喀」一聲，停在田埂上。"
  },
  {
   "who": "kaito",
   "emotion": "擔心",
   "text": "大啾、二啾、小啾，都不動了……"
  },
  {
   "who": "kaito",
   "emotion": "生氣",
   "text": "哈、哈啾！這些稻草好癢！"
  },
  {
   "who": "kaito",
   "emotion": "平靜",
   "text": "木漏斗在田邊，用稻草墊包好了。"
  },
  {
   "who": "kaito",
   "emotion": "神祕",
   "text": "米的故事，還沒講完喔。"
  },
  {
   "who": "kaito",
   "emotion": "開心",
   "text": "下一張預告卡，給你們！哈啾！"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "一陣藍色的煙，怪盜不見了。"
  }
 ],
 "D_C05_BOSS_ESCAPE": [
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "稻草墊裡，包著一個木頭漏斗。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "他真的有好好包起來耶。"
  },
  {
   "who": "agu",
   "emotion": "神祕",
   "text": "咕，米的故事還沒講完……什麼意思？"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，先把木漏斗送回老碾米廠吧。"
  }
 ],
 "D_C05_CARD_NEXT": [
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "水池的池，上面的上……"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "把兩個字合起來，我們再想想。"
  },
  {
   "who": "agu",
   "emotion": "開心",
   "text": "咕，想不出來可以按「問阿咕」。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "附註說停了，一定還在打啦！"
  }
 ],
 "D_C05_LOCK_H04_TUNNEL": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "隧道口的柵欄關著。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，案子查清楚，再去問旁邊的阿伯。"
  }
 ],
 "D_C05_LOCK_H05_SOUTH": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "鐵門從裡面鎖住了，打不開。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，隧道的另一頭，進得去嗎？"
  }
 ],
 "D_C05_LOCK_HD1_DOOR": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "這扇門推不動，也沒有鑰匙孔。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，古地圖會告訴我們怎麼走嗎？"
  }
 ],
 "D_C05_LOCK_HD1_POOL": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "池子裡都是水，走不過去。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，旁邊的說明板，在講水裡的動物。"
  }
 ],
 "D_C05_LOCK_HD2_DOOR": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "這扇門也推不動，沒有鑰匙孔。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，這一層的古地圖，仔細看看吧。"
  }
 ],
 "D_C05_M2_PICK": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "撿起了{tool}！（{n}／5）"
  }
 ],
 "D_C05_M2_WALL_NOTYET": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "掛鉤還空著。工具要先全部找回來。"
  }
 ],
 "D_C05_M2_WALL_OK": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "工具牆整整齊齊，像以前一樣。"
  },
  {
   "who": "hero",
   "emotion": "驚訝",
   "text": "竹竿上卡著一個齒輪，刻著海鷗！"
  },
  {
   "who": "agu",
   "emotion": "神祕",
   "text": "咕，又是怪盜的機關零件。"
  }
 ],
 "D_C05_FARMER_IDLE": [
  {
   "who": "c05_yuli_farmer",
   "emotion": "擔心",
   "text": "田中間那個怪人，我一直很在意。"
  }
 ],
 "D_C05_STONE_IDLE": [
  {
   "who": "c05_stone_kid",
   "emotion": "平靜",
   "text": "那個手張開的人，後來就不見了。"
  }
 ],
 "D_C05_M4_NOTYET": [
  {
   "who": "classmate",
   "emotion": "擔心",
   "text": "筆記上的線索還不夠，再去問問吧。"
  }
 ],
 "D_C05_M4_DEDUCE": [
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "斗笠、稻草、一動也不動。"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "麻雀不敢靠近，手張開像十字。"
  },
  {
   "who": "agu",
   "emotion": "神祕",
   "text": "咕，田裡什麼東西會這樣呢？"
  }
 ],
 "D_C05_HD_COMPASS_NOMAP": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "還不知道要往哪裡走。先找找看古地圖吧。"
  }
 ],
 "D_C05_HD_POST_WRONG3": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "下一站在「{dir}」邊，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "樁上寫「{meters} 公尺」。"
  }
 ],
 "D_C05_HD_POND_LOCKED": [
  {
   "who": "agu",
   "emotion": "擔心",
   "text": "咕，測量儀擋在池子前面，先讓它停下來！"
  }
 ],
 "D_C05_CARD_TEXT": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「米的故事，要回到老家。」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「那個地方的名字，」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「前一個字是『水池』的池，後一個字是『上面』的上。」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「附註：我的噴嚏，已經停了。真的。」"
  }
 ],
 "D_C05_SIGN_HI3_LOCKED": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "這是屋主的家，不能隨便進去。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，民宿阿姨就站在門口喔。"
  }
 ],
 "D_C05_S3_TRASH": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "撿起一件垃圾，放進袋子。（{n}／5）"
  }
 ],
 "D_C05_S10A": [
  {
   "who": "c05_truku_youth",
   "emotion": "擔心",
   "text": "{name}，還有一件事想拜託你。"
  },
  {
   "who": "c05_truku_youth",
   "emotion": "擔心",
   "text": "有幾隻麻雀機關，叼著小米飛上山了。"
  },
  {
   "who": "c05_truku_youth",
   "emotion": "平靜",
   "text": "掉在溪上游，我們家的獵場裡。"
  },
  {
   "who": "c05_truku_youth",
   "emotion": "開心",
   "text": "我舅公在山上的工寮，我們一起去！"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，到支亞干溪上游的工寮找舅公。"
  }
 ],
 "D_C05_HT_LOCKED": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "「上游是族人的獵場，請先問過主人。」"
  }
 ],
 "D_C05_HT_STORY": [
  {
   "who": "c05_ht_elder",
   "emotion": "開心",
   "text": "embiyax su hug？小米的事我聽說了。"
  },
  {
   "who": "c05_truku_youth",
   "emotion": "平靜",
   "text": "這是太魯閣語的「你好嗎」。"
  },
  {
   "who": "c05_ht_elder",
   "emotion": "神祕",
   "text": "你們看溪床上那些大坑，像不像腳印？"
  },
  {
   "who": "c05_ht_elder",
   "emotion": "神祕",
   "text": "老人家說，很久以前有一個巨人，叫馬威。"
  },
  {
   "who": "c05_ht_elder",
   "emotion": "平靜",
   "text": "他好高好大，一步就跨過一座山。"
  },
  {
   "who": "c05_ht_elder",
   "emotion": "生氣",
   "text": "族人辛苦打到的獵物，他常常搶走。"
  },
  {
   "who": "c05_ht_elder",
   "emotion": "擔心",
   "text": "一個人打不過他，大家都很煩惱。"
  },
  {
   "who": "c05_ht_elder",
   "emotion": "平靜",
   "text": "後來，大家聚在一起想辦法。"
  },
  {
   "who": "c05_ht_elder",
   "emotion": "平靜",
   "text": "他們把大石頭燒燙，一起滾下山！"
  },
  {
   "who": "c05_ht_elder",
   "emotion": "平靜",
   "text": "巨人以為是獵物，張嘴就咬，好燙！"
  },
  {
   "who": "c05_ht_elder",
   "emotion": "驚訝",
   "text": "他燙得一路打滾，滾進了大海。"
  },
  {
   "who": "c05_ht_elder",
   "emotion": "神祕",
   "text": "他露出海面的兩隻腳，變成了兩座島。"
  },
  {
   "who": "c05_ht_elder",
   "emotion": "開心",
   "text": "就是蘭嶼和綠島。"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "巨人的腳變成島！好想去看看！"
  },
  {
   "who": "c05_ht_elder",
   "emotion": "平靜",
   "text": "一個人做不到的事，大家一起就做得到。"
  },
  {
   "who": "c05_ht_elder",
   "emotion": "平靜",
   "text": "溪床的坑把路擋住了，用石頭填起來吧。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "故事冊多了一頁：〈巨人馬威〉。"
  }
 ],
 "D_C05_SIGN_HT_PIT": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "「巨人的腳印坑，人走不過去。」"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "「把大石頭推進坑裡，就能走。」"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "「只能推，不能拉。推錯就搖鈴重來。」"
  }
 ],
 "D_C05_HT_BELL": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "叮鈴！還沒填好的石頭，回到原來的地方了。"
  }
 ],
 "D_C05_HT_PIT_DONE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "咚！石頭沉進腳印裡，變成平平的路。"
  }
 ],
 "D_C05_HT_RICE": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "地上有一束小米！撿起來。"
  }
 ],
 "D_C05_HT_ONEPLATE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "踏板亮了一半，閘門沒有動。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，另一塊也要有人踩才行。"
  }
 ],
 "D_C05_HT_HELP": [
  {
   "who": "c05_truku_youth_m",
   "emotion": "平靜",
   "text": "兩塊踏板要一起踩，閘門才會開。"
  },
  {
   "who": "c05_truku_youth_m",
   "emotion": "開心",
   "text": "要我幫忙嗎？就像故事裡一樣！"
  }
 ],
 "D_C05_HT_GATE_OPEN": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "兩塊踏板一起亮了，閘門慢慢打開！"
  },
  {
   "who": "c05_truku_youth_m",
   "emotion": "開心",
   "text": "看吧，大家一起就做得到！"
  }
 ],
 "D_C05_HT_LEAVE": [
  {
   "who": "c05_truku_youth_m",
   "emotion": "平靜",
   "text": "要先回工寮嗎？我帶你們走近路。"
  }
 ],
 "D_C05_S10B": [
  {
   "who": "c05_ht_elder",
   "emotion": "開心",
   "text": "三束小米都回來了，謝謝你們！"
  },
  {
   "who": "c05_ht_elder",
   "emotion": "開心",
   "text": "這些小米，要做成麻糬給大家吃。"
  },
  {
   "who": "c05_ht_elder",
   "emotion": "開心",
   "text": "來，先帶幾個在路上吃。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "拿到小米麻糬 ×3。"
  }
 ],
 "D_C05_HT_ELDER_IDLE": [
  {
   "who": "c05_ht_elder",
   "emotion": "開心",
   "text": "embiyax su hug？溪邊石頭滑，慢慢走。"
  }
 ],
 "D_C05_HT_ELDER_WAIT": [
  {
   "who": "c05_ht_elder",
   "emotion": "平靜",
   "text": "小米掉在上游，路上的坑要先填好。"
  }
 ],
 "D_C05_TRUKU_IDLE_S10": [
  {
   "who": "c05_truku_youth",
   "emotion": "平靜",
   "text": "南投的賽德克族，也講彩虹橋的故事喔。"
  }
 ],
 "D_C05_S11A": [
  {
   "who": "c05_amis_youth",
   "emotion": "開心",
   "text": "豐年祭過後，家裡要煮一鍋海菜湯。"
  },
  {
   "who": "c05_amis_youth",
   "emotion": "擔心",
   "text": "可是石門洞那邊，發條麻雀一直搗蛋。"
  },
  {
   "who": "c05_amis_youth",
   "emotion": "平靜",
   "text": "我阿嬤在洞口等，你們去幫她好嗎？"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，到海邊的石門洞，找大哥哥的阿嬤。"
  }
 ],
 "D_C05_HC1_LOCKED": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "「漲潮危險，請跟大人一起來。」"
  }
 ],
 "D_C05_HC1_STORY": [
  {
   "who": "c05_hc_grandma",
   "emotion": "開心",
   "text": "nga'ay ho！你們是孫子說的小幫手？"
  },
  {
   "who": "c05_hc_grandma",
   "emotion": "平靜",
   "text": "海菜長在洞的另一頭，要過三條水溝。"
  },
  {
   "who": "c05_hc_grandma",
   "emotion": "神祕",
   "text": "過水溝前，阿嬤說個阿美族的故事。"
  },
  {
   "who": "c05_hc_grandma",
   "emotion": "平靜",
   "text": "很久以前，有兩個年輕人都很勇敢。"
  },
  {
   "who": "c05_hc_grandma",
   "emotion": "平靜",
   "text": "他們都喜歡部落裡一位美麗的女孩。"
  },
  {
   "who": "c05_hc_grandma",
   "emotion": "平靜",
   "text": "頭目說：「撐竿跳過深深的溪谷吧！」"
  },
  {
   "who": "c05_hc_grandma",
   "emotion": "擔心",
   "text": "溪谷好深好寬，大家都替他們擔心。"
  },
  {
   "who": "c05_hc_grandma",
   "emotion": "神祕",
   "text": "突然，一道五彩的光照亮了山谷——"
  },
  {
   "who": "c05_hc_grandma",
   "emotion": "驚訝",
   "text": "其中一個年輕人，咻！跳過去了！"
  },
  {
   "who": "c05_hc_grandma",
   "emotion": "開心",
   "text": "女孩織了一條像彩虹一樣的布裙。"
  },
  {
   "who": "c05_hc_grandma",
   "emotion": "開心",
   "text": "從此，七彩成了他們部落的記號。"
  },
  {
   "who": "c05_hc_grandma",
   "emotion": "平靜",
   "text": "這是阿嬤畫的布樣，拿去看。"
  },
  {
   "who": "c05_hc_grandma",
   "emotion": "平靜",
   "text": "照布上的顏色，從上到下踩石頭。"
  },
  {
   "who": "c05_hc_grandma",
   "emotion": "開心",
   "text": "踩完了，就像勇士一樣撐竿跳過去！"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "拿到「阿嬤的布樣」。故事冊多了一頁。"
  }
 ],
 "D_C05_HC_SPLASH": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "撲通！腳滑進淺水裡，回到溝邊了。"
  }
 ],
 "D_C05_HC_POLE": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "抓緊竹竿，咻——跳過去了！"
  }
 ],
 "D_C05_HC_SEAWEED": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "礁石上長著海菜，摘一些放進籃子。"
  }
 ],
 "D_C05_S11B": [
  {
   "who": "c05_hc_grandma",
   "emotion": "開心",
   "text": "綠的、紫的、咖啡色的，三種都有！"
  },
  {
   "who": "c05_hc_grandma",
   "emotion": "平靜",
   "text": "我們很會在海邊、山上找吃的。"
  },
  {
   "who": "c05_hc_grandma",
   "emotion": "開心",
   "text": "煮好了，留一碗給你們喝！"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "拿到海菜湯 ×3。"
  }
 ],
 "D_C05_HC1_IDLE": [
  {
   "who": "c05_hc_grandma",
   "emotion": "開心",
   "text": "nga'ay ho！布樣送你們，當紀念。"
  }
 ],
 "D_C05_HC1_WAIT": [
  {
   "who": "c05_hc_grandma",
   "emotion": "平靜",
   "text": "布樣隨時可以打開看，慢慢踩喔。"
  }
 ],
 "D_C05_HC2_FIRST": [
  {
   "who": "c05_hc_elder",
   "emotion": "開心",
   "text": "mahica tu！有客人來了。"
  },
  {
   "who": "c05_hc_elder",
   "emotion": "平靜",
   "text": "這是撒奇萊雅語的「你好」。這裡是磯崎。"
  },
  {
   "who": "c05_hc_elder",
   "emotion": "平靜",
   "text": "我是撒奇萊雅族，你們知道嗎？"
  }
 ],
 "D_C05_S12A": [
  {
   "who": "c05_hc_elder",
   "emotion": "擔心",
   "text": "休息亭的長椅，被發條麻雀撞斷了。"
  },
  {
   "who": "c05_hc_elder",
   "emotion": "平靜",
   "text": "我要 3 塊漂流木，才修得好。"
  },
  {
   "who": "c05_hc_elder",
   "emotion": "平靜",
   "text": "灘上有兩塊，洞裡面還有一塊。"
  },
  {
   "who": "c05_hc_elder",
   "emotion": "神祕",
   "text": "洞裡的門，要認得我們的話才打得開。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，撿 3 塊漂流木，拿給磯崎的阿公。"
  }
 ],
 "D_C05_HC2_STORY": [
  {
   "who": "c05_hc_elder",
   "emotion": "平靜",
   "text": "老人家說，祖先很早就住在花蓮。"
  },
  {
   "who": "c05_hc_elder",
   "emotion": "平靜",
   "text": "住的地方在平原上，叫做達固湖灣。"
  },
  {
   "who": "c05_hc_elder",
   "emotion": "擔心",
   "text": "後來發生了一場戰爭，"
  },
  {
   "who": "c05_hc_elder",
   "emotion": "平靜",
   "text": "族人搬到各地，住進阿美族的部落裡。"
  },
  {
   "who": "c05_hc_elder",
   "emotion": "平靜",
   "text": "很長一段時間，大家把自己的話，"
  },
  {
   "who": "c05_hc_elder",
   "emotion": "平靜",
   "text": "悄悄記在心裡，在家裡說給孩子聽。"
  },
  {
   "who": "c05_hc_elder",
   "emotion": "開心",
   "text": "直到 2007 年，我們的名字終於回來了。"
  },
  {
   "who": "c05_hc_elder",
   "emotion": "開心",
   "text": "撒奇萊雅族，正式成為一族！"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "把話記在心裡那麼久，好厲害……"
  },
  {
   "who": "c05_hc_elder",
   "emotion": "平靜",
   "text": "所以洞裡的門，用我們的話當鑰匙。"
  },
  {
   "who": "c05_hc_elder",
   "emotion": "平靜",
   "text": "這 4 張字卡給你們，有圖也有字。"
  },
  {
   "who": "c05_hc_elder",
   "emotion": "平靜",
   "text": "看圖找木牌，再一個一個對字母。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "拿到「阿公的字卡」。故事冊多了一頁。"
  }
 ],
 "D_C05_HC2_WORD_LOCKED": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，木牌按不動。先去休息亭問問阿公吧。"
  }
 ],
 "D_C05_HC2_WORD_OK": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "木牌亮起來了！"
  }
 ],
 "D_C05_HC2_WORD_NG": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "喀！木牌彈回去了。這是別的字喔。"
  }
 ],
 "D_C05_HC2_DOOR": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "四塊木牌都亮了，木門慢慢打開！"
  }
 ],
 "D_C05_HC2_WOOD": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "撿起一塊乾乾的漂流木。"
  }
 ],
 "D_C05_S12B": [
  {
   "who": "c05_hc_elder",
   "emotion": "開心",
   "text": "3 塊都有了！看阿公的！"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "鋸一鋸、磨一磨，長椅修好了。"
  },
  {
   "who": "c05_hc_elder",
   "emotion": "開心",
   "text": "坐坐看！以後走累了，就來這裡休息。"
  }
 ],
 "D_C05_HC2_IDLE": [
  {
   "who": "c05_hc_elder",
   "emotion": "開心",
   "text": "長椅很穩吧？下次再來磯崎玩。"
  }
 ],
 "D_C05_HC2_BENCH": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "坐在長椅上休息，力氣都回來了。"
  }
 ],
 "D_C05_KAVALAN_STORY": [
  {
   "who": "c05_kavalan_aunt",
   "emotion": "開心",
   "text": "海灘乾淨了，阿姨說個故事謝謝你。"
  },
  {
   "who": "c05_kavalan_aunt",
   "emotion": "神祕",
   "text": "從前有個農夫，種的冬瓜長得好大。"
  },
  {
   "who": "c05_kavalan_aunt",
   "emotion": "驚訝",
   "text": "要切的時候，冬瓜裡說：「不能切！」"
  },
  {
   "who": "c05_kavalan_aunt",
   "emotion": "驚訝",
   "text": "冬瓜裂開，走出一個漂亮的女孩。"
  },
  {
   "who": "c05_kavalan_aunt",
   "emotion": "開心",
   "text": "大家叫她冬瓜美人，她很會織布。"
  },
  {
   "who": "c05_kavalan_aunt",
   "emotion": "平靜",
   "text": "農夫把織布機放在屋頂上，給她用。"
  },
  {
   "who": "c05_kavalan_aunt",
   "emotion": "平靜",
   "text": "老人家說，織布機很重要，不能亂摸。"
  },
  {
   "who": "c05_kavalan_aunt",
   "emotion": "平靜",
   "text": "不用的時候，要好好收起來。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "宜蘭的伯伯也講過祖先划船的故事！"
  },
  {
   "who": "c05_kavalan_aunt",
   "emotion": "開心",
   "text": "對啊，我們的老家就在宜蘭。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "故事冊的噶瑪蘭族格，多了第 2 頁。"
  }
 ],
 "D_C05_KAVALAN_STORY_ALT": [
  {
   "who": "c05_kavalan_aunt",
   "emotion": "開心",
   "text": "海灘乾淨了，阿姨說個故事謝謝你。"
  },
  {
   "who": "c05_kavalan_aunt",
   "emotion": "神祕",
   "text": "從前有個農夫，種的冬瓜長得好大。"
  },
  {
   "who": "c05_kavalan_aunt",
   "emotion": "驚訝",
   "text": "要切的時候，冬瓜裡說：「不能切！」"
  },
  {
   "who": "c05_kavalan_aunt",
   "emotion": "驚訝",
   "text": "冬瓜裂開，走出一個漂亮的女孩。"
  },
  {
   "who": "c05_kavalan_aunt",
   "emotion": "開心",
   "text": "大家叫她冬瓜美人，她很會織布。"
  },
  {
   "who": "c05_kavalan_aunt",
   "emotion": "平靜",
   "text": "農夫把織布機放在屋頂上，給她用。"
  },
  {
   "who": "c05_kavalan_aunt",
   "emotion": "平靜",
   "text": "老人家說，織布機很重要，不能亂摸。"
  },
  {
   "who": "c05_kavalan_aunt",
   "emotion": "平靜",
   "text": "不用的時候，要好好收起來。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，噶瑪蘭族的老家在宜蘭喔。"
  },
  {
   "who": "c05_kavalan_aunt",
   "emotion": "開心",
   "text": "對啊，我們的祖先是從宜蘭來的。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "故事冊的噶瑪蘭族格，多了第 2 頁。"
  }
 ],
 "D_C05_SAKI_IDLE_2": [
  {
   "who": "c05_sakizaya_sis",
   "emotion": "平靜",
   "text": "海邊的磯崎，也有撒奇萊雅族的部落喔。"
  }
 ],
 "D_C05_GRANDMA_IDLE_2": [
  {
   "who": "c05_hakka_grandma",
   "emotion": "開心",
   "text": "工具牆掛好了，大家都來看喔。"
  }
 ],
 "D_C05_TRUKU_IDLE_2": [
  {
   "who": "c05_truku_youth",
   "emotion": "開心",
   "text": "田邊安靜了，下課可以好好練跑步。"
  }
 ],
 "D_C05_AMIS_IDLE_2": [
  {
   "who": "c05_amis_youth",
   "emotion": "開心",
   "text": "海邊安靜了，謝謝你們！"
  }
 ],
 "D_C05_HINT_M1_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，潭邊解說員想知道潭裡住了誰。"
  }
 ],
 "D_C05_HINT_M1_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，解說員在鯉魚潭邊等我們。"
  }
 ],
 "D_C05_HINT_M1_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，想想哪些動物，一輩子都住在水裡。"
  }
 ],
 "D_C05_HINT_M2_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，阿婆說，有的工具滾到外面了。"
  }
 ],
 "D_C05_HINT_M2_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，菸樓外面和展覽室裡面，都找找。"
  }
 ],
 "D_C05_HINT_M2_5": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，地上亮亮的東西，走過去按 Ⓐ。"
  }
 ],
 "D_C05_HINT_M2_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，竹竿架上的掛鉤，你看過了嗎？"
  }
 ],
 "D_C05_HINT_M2_4": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，每個掛鉤上，都畫著工具的影子。"
  }
 ],
 "D_C05_HINT_M2_6": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，拿起一件工具，找形狀一樣的影子。"
  }
 ],
 "D_C05_HINT_M3_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，糖廠售票員老是算錯公里。"
  }
 ],
 "D_C05_HINT_M3_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，售票員在糖廠的小火車售票亭。"
  }
 ],
 "D_C05_HINT_M3_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，1 公里是幾公尺？先想這一個。"
  }
 ],
 "D_C05_HINT_M4C1_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，玉里有很大的稻田。"
  }
 ],
 "D_C05_HINT_M4C1_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，去問問玉里種稻的阿伯。"
  }
 ],
 "D_C05_HINT_M4C1_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，問他有沒有看過奇怪的人。"
  }
 ],
 "D_C05_HINT_M4C3_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，七星潭有人在撿石頭。"
  }
 ],
 "D_C05_HINT_M4C3_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，七星潭在花蓮市再過去的海邊。"
  }
 ],
 "D_C05_HINT_M4C3_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，石頭岸上的小朋友，去問問他。"
  }
 ],
 "D_C05_HINT_M4_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，斗笠、稻草、不動、嚇麻雀。"
  }
 ],
 "D_C05_HINT_M4_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，這些東西，在田裡會看到嗎？"
  }
 ],
 "D_C05_HINT_M4_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，田裡什麼東西，專門嚇麻雀？"
  }
 ],
 "D_C05_HINT_M5_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，舞鶴的巡守阿伯在等我們。"
  }
 ],
 "D_C05_HINT_M5_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，隧道口在光復糖廠再過去的台地。"
  }
 ],
 "D_C05_HINT_M5_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，找紅磚拱洞口旁邊的阿伯說話。"
  }
 ],
 "D_C05_HINT_MAPA_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，先看古地圖說明板：上北下南、左西右東。"
  }
 ],
 "D_C05_HINT_MAPA_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，樁上的數字，是從北口走過來的距離。"
  }
 ],
 "D_C05_HINT_MAPA_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，照箭頭的方向走，找數字一樣的樁。"
  }
 ],
 "D_C05_HINT_POND_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，說明板寫了三種移動方式。"
  }
 ],
 "D_C05_HINT_POND_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，動物卡片在舊工具間的架子上。"
  }
 ],
 "D_C05_HINT_POND_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，牠停在水面、在水中，還是在水底？"
  }
 ],
 "D_C05_HINT_DOOR_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，暗門的記號要和古地圖一樣。"
  }
 ],
 "D_C05_HINT_DOOR_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，暗門在最後一根樁的附近。"
  }
 ],
 "D_C05_HINT_DOOR_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，走完最後一根樁，在旁邊往南看。"
  }
 ],
 "D_C05_HINT_MAPB_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，先看古地圖說明板：上北下南、左西右東。"
  }
 ],
 "D_C05_HINT_MAPB_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，古地圖寫公里，樁上寫公尺。"
  }
 ],
 "D_C05_HINT_MAPB_5": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，1 公里是 1000 公尺，換好再找樁。"
  }
 ],
 "D_C05_HINT_MAPB_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，古地圖的下一段被捲走了。"
  }
 ],
 "D_C05_HINT_MAPB_4": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，會自己捲來捲去的地圖，在小頭目廳。"
  }
 ],
 "D_C05_HINT_MAPB_6": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，讓捲捲號停下來，撿回缺的那一角。"
  }
 ],
 "D_C05_HINT_EXIT_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，拉桿旁邊的牌子讀過了嗎？"
  }
 ],
 "D_C05_HINT_EXIT_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，拉桿在工作檯旁邊的南口室。"
  }
 ],
 "D_C05_HINT_EXIT_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，拉下去，南口的鐵門就會打開。"
  }
 ],
 "D_C05_HINT_M6_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，紙條說：黃昏，稻田邊見。"
  }
 ],
 "D_C05_HINT_M6_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，稻農阿伯在玉里的稻田。"
  }
 ],
 "D_C05_HINT_M6_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，先跟阿伯說話，再去看稻草人。"
  }
 ],
 "D_C05_HINT_M6R_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，木漏斗要回到碾米機上。"
  }
 ],
 "D_C05_HINT_M6R_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，民宿阿姨在老碾米廠等。"
  }
 ],
 "D_C05_HINT_M6R_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，進老碾米廠，找民宿阿姨說話。"
  }
 ],
 "D_C05_HINT_CARD_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，水池的池、上面的上。"
  }
 ],
 "D_C05_HINT_CARD_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，兩個字合起來，是一個種稻子的地方。"
  }
 ],
 "D_C05_HINT_CARD_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，把兩個字連起來念，就是地名喔。"
  }
 ],
 "D_C05_HINT_SIDE": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，再問問委託人要做什麼。"
  }
 ],
 "D_C05_HINT_HT_PIT_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，舅公說，大家把石頭滾進巨人的腳印裡。"
  }
 ],
 "D_C05_HINT_HT_PIT_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，大石頭就在腳印坑的旁邊。"
  }
 ],
 "D_C05_HINT_HT_PIT_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，站在石頭後面推；推不動就搖鈴重來。"
  }
 ],
 "D_C05_HINT_HT_PLATE_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，故事裡，族人是怎麼趕走巨人的？"
  }
 ],
 "D_C05_HINT_HT_PLATE_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，兩塊踏板，要一起有人踩才行。"
  }
 ],
 "D_C05_HINT_HT_PLATE_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，一個人踩不住兩塊，請哥哥幫忙。"
  }
 ],
 "D_C05_HINT_HC1_STONE_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，打開阿嬤的布樣看看，顏色怎麼排？"
  }
 ],
 "D_C05_HINT_HC1_STONE_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，從布的最上面那條顏色開始踩。"
  }
 ],
 "D_C05_HINT_HC1_STONE_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，踩錯沒關係，回到溝邊再試一次。"
  }
 ],
 "D_C05_HINT_HC2_WORD_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，阿公教的詞，每一個都有一張圖。"
  }
 ],
 "D_C05_HINT_HC2_WORD_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，先找圖，再一個字母一個字母對。"
  }
 ],
 "D_C05_HINT_HC2_WORD_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，按錯會彈回去，亮的不會熄，慢慢來。"
  }
 ],
 "D_C05_DRAFT_NOTE_H02_22_15_AFTER": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "地上的解說牌補好了，每個字都看得清楚。"
  }
 ],
 "D_C05_SIGN_HT_EXIT": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "往支亞干溪上游。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "上游是族人的獵場，先問過主人再去。"
  }
 ],
 "D_C05_DRAFT_NOTE_H05_9_10_AFTER": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "鐵門打開了，可以從這裡走進隧道。"
  }
 ],
 "D_C05_SIGN_HC1_EXIT": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "往石門洞。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "海邊的洞，要跟大人一起去。"
  }
 ],
 "D_C05_SIGN_HC2_EXIT": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "往磯崎。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "沿著海邊的公路一直走。"
  }
 ],
 "D_C05_DRAFT_NOTE_HI3_16_9_AFTER": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "木漏斗裝回去了，碾米機又完整了。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "它是要好好保護的古物，只看不要摸。"
  }
 ],
 "D_C05_CARD_HUILAN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "花蓮以前有一個名字，叫「洄瀾」。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "老人家說，溪水流進海裡會轉圈圈，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "所以叫洄瀾，後來才慢慢叫花蓮。"
  }
 ],
 "D_C05_CARD_KMPOST": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "以前的路邊，常立著小小的里程牌。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "上面寫著到下一個地方還有幾公里。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "1 公里，就是 1000 公尺。"
  }
 ],
 "D_C05_CARD_WATERWHEEL": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "水流推著水車，一圈一圈的轉。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "水車帶動輪子和皮帶，機器就動了。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "樂合的碾米機，早期就是用水車帶動。"
  }
 ],
 "D_C05_CARD_TAIZI": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "烤菸葉的時候，菸樓裡又熱又悶。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "熱氣會往上跑，所以排氣的地方"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "要做在最高的屋頂上，叫做太子樓。"
  }
 ],
 "D_C05_CARD_PINE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "松園別館建於 1942 年，以前是辦公室。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "四周有很多老松樹，所以叫「松園」。"
  }
 ],
 "D_C05_CARD_PINE_HB": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "這棟房子在 2002 年登錄為歷史建築。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "現在常常辦展覽和各種藝術活動。"
  }
 ],
 "D_C05_CARD_QINGXIU": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "慶修院是日本時代移民蓋的日式寺院。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "現在是縣定古蹟，院裡有 88 尊石佛。"
  }
 ],
 "D_C05_CARD_GUOFU": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "撒奇萊雅族每年秋天有火神祭，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "用來紀念祖先，是族人很重要的祭典。"
  }
 ],
 "D_C05_CARD_QIXING": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "七星潭的海灘彎彎的，又叫「月牙灣」。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "海水很藍，黑色的石頭亮亮的。"
  }
 ],
 "D_C05_CARD_QIXING_NAME": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "據說以前附近有一些小湖，叫七星潭。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "後來湖被填平了，名字卻留了下來。"
  }
 ],
 "D_C05_CARD_STAR": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "這裡有賞星廣場、海洋生態解說牌，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "還有防風林。看海要站在岸上喔。"
  }
 ],
 "D_C05_CARD_CLIFF": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "從七星潭可以遠遠看到清水斷崖。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "晚上還看得到新城一帶的燈火。"
  }
 ],
 "D_C05_CARD_LIYU": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "鯉魚潭在壽豐鄉的鯉魚山腳下。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "因為東邊靠著鯉魚山，所以叫鯉魚潭。"
  }
 ],
 "D_C05_CARD_LIYU_BIKE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "鯉魚潭有約 5 公里的環潭自行車道。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "騎一圈，大約要 30 分鐘。"
  }
 ],
 "D_C05_CARD_FIREFLY": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "4 到 5 月的晚上，鯉魚潭有很多螢火蟲。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "看螢火蟲不要抓，也不要用閃光燈。"
  }
 ],
 "D_C05_CARD_TOBACCO": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "菸樓是烤菸葉的房子。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "屋頂上凸出的小屋頂叫「太子樓」，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "烤菸葉的熱氣，從那裡排出去。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "鳳林是花蓮菸樓最多的地方。"
  }
 ],
 "D_C05_CARD_SUGAR": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "1921 年，日本時代在光復蓋了製糖工廠。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "現在是觀光糖廠，可以吃冰、看老宿舍。"
  }
 ],
 "D_C05_CARD_SUGAR_HOUSE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "糖廠旁有一排排檜木做的日式宿舍。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "以前是員工住的，現在保存得很好。"
  }
 ],
 "D_C05_CARD_SAOBA": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "掃叭隧道是台東線鐵路最早挖的隧道，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "用紅磚一塊一塊砌成拱形，是縣定古蹟。"
  }
 ],
 "D_C05_CARD_SAOBA_ONLY": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "東部的鐵路老隧道裡，只剩這一座"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "是紅磚拱的隧道，很少見。"
  }
 ],
 "D_C05_CARD_MGAY": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "太魯閣族的感恩祭叫 Mgay Bari。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "萬榮鄉各村一起參加，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "有摔角等傳統技藝比賽。"
  }
 ],
 "D_C05_CARD_KECHENG": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "客城橋是紅色的拱形鐵橋。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "夏天配綠色稻田，秋天配金黃稻浪。"
  }
 ],
 "D_C05_CARD_CASSIA": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "每年 6、7 月，樂合到東豐約 2 公里的路，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "開滿金黃色的阿勃勒。"
  }
 ],
 "D_C05_CARD_MILL": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "樂合的老碾米廠大約 1963 年建。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "以前用水車帶動，後來改用電。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "裡面的木造碾米機，是登錄的古物。"
  }
 ],
 "D_C05_CARD_RIVER": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "玉里被秀姑巒溪分成河東、河西。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "以前河上沒有橋，河東的農民"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "就把稻穀送到這裡的碾米廠。"
  }
 ],
 "D_C05_CARD_ILISIN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "港口部落阿美族的豐年祭叫 ilisin，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "是國家登錄的「重要民俗」，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "每年 7 月 20 到 25 日舉行。"
  }
 ],
 "D_C05_CARD_ILISIN_RULE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "祭典不是表演。遊客只能在外面觀禮，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "不能進祭場，也不能打擾。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "錄音錄影，要先得到允許。"
  }
 ],
 "D_C05_CARD_SINSHE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "新社部落在豐濱鄉，以噶瑪蘭族為主，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "在太平洋和海岸山脈中間。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "梯田收成的時候，一片金黃色。"
  }
 ],
 "D_C05_CARD_QATABAN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "噶瑪蘭族的豐年祭叫 qataban。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "原民會 115 年公告的放假日期，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "是 7 月 10 日到 8 月 31 日。"
  }
 ],
 "D_C05_CARD_SAKIZAYA": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "有很長一段時間，撒奇萊雅族人"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "住在阿美族的部落裡，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "把自己的話悄悄記在心裡，說給孩子聽。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "2007 年，政府正式承認撒奇萊雅族。"
  }
 ],
 "D_C05_TRUKU_STORY": [
  {
   "who": "c05_truku_youth",
   "emotion": "開心",
   "text": "田邊安靜了。我說個太魯閣族的故事。"
  },
  {
   "who": "c05_truku_youth",
   "emotion": "神祕",
   "text": "這是我舅公講給我聽的。"
  },
  {
   "who": "c05_truku_youth",
   "emotion": "神祕",
   "text": "老人家說，很久以前有一個巨人，叫馬威。"
  },
  {
   "who": "c05_truku_youth",
   "emotion": "平靜",
   "text": "他好高好大，一步就跨過一座山。"
  },
  {
   "who": "c05_truku_youth",
   "emotion": "生氣",
   "text": "族人辛苦打到的獵物，他常常搶走。"
  },
  {
   "who": "c05_truku_youth",
   "emotion": "擔心",
   "text": "一個人打不過他，大家都很煩惱。"
  },
  {
   "who": "c05_truku_youth",
   "emotion": "平靜",
   "text": "後來，大家聚在一起想辦法。"
  },
  {
   "who": "c05_truku_youth",
   "emotion": "平靜",
   "text": "他們把大石頭燒燙，一起滾下山！"
  },
  {
   "who": "c05_truku_youth",
   "emotion": "平靜",
   "text": "巨人以為是獵物，張嘴就咬，好燙！"
  },
  {
   "who": "c05_truku_youth",
   "emotion": "驚訝",
   "text": "他燙得一路打滾，滾進了大海。"
  },
  {
   "who": "c05_truku_youth",
   "emotion": "神祕",
   "text": "他露出海面的兩隻腳，變成了兩座島。"
  },
  {
   "who": "c05_truku_youth",
   "emotion": "開心",
   "text": "就是蘭嶼和綠島。"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "巨人的腳變成島！好想去看看！"
  },
  {
   "who": "c05_truku_youth",
   "emotion": "平靜",
   "text": "一個人做不到的事，大家一起就做得到。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "故事冊多了一頁：〈巨人馬威〉。"
  }
 ],
 "D_C05_AMIS_STORY": [
  {
   "who": "c05_amis_youth",
   "emotion": "開心",
   "text": "海邊安靜了。我說個阿美族的故事。"
  },
  {
   "who": "c05_amis_youth",
   "emotion": "平靜",
   "text": "我阿嬤最愛講這一個。"
  },
  {
   "who": "c05_amis_youth",
   "emotion": "平靜",
   "text": "很久以前，有兩個年輕人都很勇敢。"
  },
  {
   "who": "c05_amis_youth",
   "emotion": "平靜",
   "text": "他們都喜歡部落裡一位美麗的女孩。"
  },
  {
   "who": "c05_amis_youth",
   "emotion": "平靜",
   "text": "頭目說：「撐竿跳過深深的溪谷吧！」"
  },
  {
   "who": "c05_amis_youth",
   "emotion": "平靜",
   "text": "頭目，就是部落的領袖。"
  },
  {
   "who": "c05_amis_youth",
   "emotion": "擔心",
   "text": "溪谷好深好寬，大家都替他們擔心。"
  },
  {
   "who": "c05_amis_youth",
   "emotion": "神祕",
   "text": "突然，一道五彩的光照亮了山谷——"
  },
  {
   "who": "c05_amis_youth",
   "emotion": "驚訝",
   "text": "其中一個年輕人，咻！跳過去了！"
  },
  {
   "who": "c05_amis_youth",
   "emotion": "開心",
   "text": "女孩織了一條像彩虹一樣的布裙。"
  },
  {
   "who": "c05_amis_youth",
   "emotion": "開心",
   "text": "從此，七彩成了他們部落的記號。"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "像彩虹一樣的布裙，一定很漂亮！"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "故事冊多了一頁：〈七彩布裙〉。"
  }
 ],
 "D_C05_SAKI_STORY": [
  {
   "who": "c05_sakizaya_sis",
   "emotion": "開心",
   "text": "謝謝你幫忙。姊姊說個故事給你聽。"
  },
  {
   "who": "c05_sakizaya_sis",
   "emotion": "平靜",
   "text": "這是磯崎的阿公講給我聽的。"
  },
  {
   "who": "c05_sakizaya_sis",
   "emotion": "平靜",
   "text": "老人家說，祖先很早就住在花蓮。"
  },
  {
   "who": "c05_sakizaya_sis",
   "emotion": "平靜",
   "text": "住的地方在平原上，叫做達固湖灣。"
  },
  {
   "who": "c05_sakizaya_sis",
   "emotion": "平靜",
   "text": "就在今天的花蓮市。"
  },
  {
   "who": "c05_sakizaya_sis",
   "emotion": "擔心",
   "text": "後來發生了一場戰爭，"
  },
  {
   "who": "c05_sakizaya_sis",
   "emotion": "平靜",
   "text": "族人搬到各地，住進阿美族的部落裡。"
  },
  {
   "who": "c05_sakizaya_sis",
   "emotion": "平靜",
   "text": "也有人來到海邊的磯崎。"
  },
  {
   "who": "c05_sakizaya_sis",
   "emotion": "平靜",
   "text": "很長一段時間，大家把自己的話，"
  },
  {
   "who": "c05_sakizaya_sis",
   "emotion": "平靜",
   "text": "悄悄記在心裡，在家裡說給孩子聽。"
  },
  {
   "who": "c05_sakizaya_sis",
   "emotion": "開心",
   "text": "直到 2007 年，我們的名字終於回來了。"
  },
  {
   "who": "c05_sakizaya_sis",
   "emotion": "開心",
   "text": "撒奇萊雅族，正式成為一族！"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "把話記在心裡那麼久，好厲害……"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "故事冊多了一頁：〈達固湖灣的家〉。"
  }
 ]
};
window.SPEAKERS_C05_CONTENT = {
 "c05_scarecrow": "稻草人農夫",
 "jiujiu": "啾啾三兄弟",
 "c05_heritage_staff": "文化局的林姊姊",
 "c05_station_staff": "車站站務員",
 "c05_guide_sis": "車站導覽姊姊",
 "c05_guild": "公會導師",
 "c05_snack": "名產攤阿姨",
 "c05_pine_vol": "松園志工伯伯",
 "c05_sakizaya_sis": "撒奇萊雅族的姊姊",
 "c05_tourist": "外國旅客",
 "c05_mob_bike": "騎腳踏車的阿伯",
 "c05_mob_student": "放學的國中生",
 "c05_inn": "旅店阿姨",
 "c05_shop": "道具店大哥",
 "c05_smith": "武器防具店阿伯",
 "c05_stone_kid": "小石",
 "c05_beach_vol": "解說志工阿姨",
 "c05_star_uncle": "看星星的叔叔",
 "c05_lake_guide": "潭邊解說員",
 "c05_lake_kid": "小潭",
 "c05_hakka_grandma": "阿婆",
 "c05_hakka_uncle": "菸樓伯伯",
 "c05_sugar_staff": "糖廠售票員",
 "c05_truku_youth": "太魯閣族的哥哥",
 "c05_tunnel_uncle": "舞鶴巡守阿伯",
 "c05_amis_youth": "阿美族大哥哥",
 "c05_kavalan_aunt": "噶瑪蘭族阿姨",
 "c05_mob_coast": "海邊騎車的姊姊",
 "c05_yuli_farmer": "稻農阿伯",
 "c05_mill_host": "民宿阿姨",
 "c05_bridge_kid": "小橋",
 "c05_mob_painter": "寫生的姊姊",
 "c05_fl_station": "鳳林站站務員",
 "c05_mob_cyclist": "環潭騎車的大學生",
 "c05_gf_station": "光復站站務員",
 "c05_mob_icecream": "吃冰棒的媽媽",
 "c05_yl_station": "玉里站站務員"
};
window.QUESTS_C05_CONTENT = {
 "Q4_C05_M1": {
  "title": "湖邊的藍色卡片",
  "giver": "c05_lake_guide",
  "map": "H03",
  "kind": "help",
  "line": "main",
  "goal": "幫鯉魚潭的潭邊解說員回答潭裡生物的問題，答對 2 題自然。",
  "log_next": "鳳林菸樓的阿婆好像遇到麻煩。玉里、光復糖廠、七星潭，也有人看過怪人。",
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
   "flag": "_dlg:D_C05_ARRIVE"
  },
  "hint": "M1",
  "hint_prefix": "D_C05_HINT_",
  "reward": {
   "exp": 20,
   "gold": 13,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C05_M1A",
  "dialog_end": "D_C05_M1B",
  "draft_spec_steps": "① 和解說員說話 ② 看借條 ③ 答 2 題",
  "draft_spec_completion": "答對 2 題",
  "draft_spec_items": "借條（記進偵探筆記）",
  "draft_spec_dialogs": [
   "D_C05_M1A",
   "D_C05_M1B"
  ]
 },
 "Q4_C05_M2": {
  "title": "菸樓的工具牆",
  "giver": "c05_hakka_grandma",
  "map": "HI4",
  "kind": "talk",
  "line": "main",
  "goal": "找回阿婆的 5 件種菸工具，照編號牌掛回鳳林菸樓的展覽室。",
  "log_next": "工具牆掛好了！菸樓伯伯說，有空聽他講搬家的故事。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C05_M1"
  ],
  "hint": "M2",
  "return_to": {
   "npc": "c05_hakka_grandma",
   "map": "HI4"
  },
  "steps": [
   {
    "id": "TOOLS",
    "goal": "找回阿婆的 5 件種菸工具。",
    "done": {
     "all": [
      {
       "flag": "C05_TOOL_1"
      },
      {
       "flag": "C05_TOOL_2"
      },
      {
       "flag": "C05_TOOL_3"
      },
      {
       "flag": "C05_TOOL_4"
      },
      {
       "flag": "C05_TOOL_5"
      }
     ]
    },
    "hint": "M2"
   },
   {
    "id": "HANG",
    "goal": "到竹竿架，看影子把工具掛回去。",
    "done": {
     "flag": "PZ_C05_TOOLWALL"
    },
    "hint": "M2"
   },
   {
    "id": "RETURN",
    "goal": "告訴阿婆工具牆掛好了。",
    "talk": "c05_hakka_grandma",
    "hint": "M2"
   }
  ],
  "hint_prefix": "D_C05_HINT_",
  "reward": {
   "exp": 22,
   "gold": 14,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C05_M2A",
  "dialog_end": "D_C05_M2B",
  "draft_spec_steps": "① 聽阿婆說明 ② 撿回 5 件工具 ③ 調查工具牆，照編號牌掛 ④ 阿婆道謝",
  "draft_spec_completion": "5 件掛對（掛錯可重來，不扣分）",
  "draft_spec_items": "菸樓工具 ×5（掛上就消失）、竹竿上的海鷗齒輪（物證）",
  "draft_spec_dialogs": [
   "D_C05_M2A",
   "D_C05_M2_WALL",
   "D_C05_M2_WRONG",
   "D_C05_M2B"
  ]
 },
 "Q4_C05_M3": {
  "title": "糖廠的公里數",
  "giver": "c05_sugar_staff",
  "map": "H04",
  "kind": "help",
  "line": "main",
  "goal": "幫光復糖廠的售票員算公里數，答對 2 題數學。",
  "log_next": "售票員說：麻雀都不敢靠近那個人。再去問問玉里和七星潭的人吧。",
  "subject": "數學",
  "units": [],
  "count": 2,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C05_M1"
  ],
  "hint": "M3",
  "hint_prefix": "D_C05_HINT_",
  "reward": {
   "exp": 22,
   "gold": 14,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C05_M3A",
  "dialog_end": "D_C05_M3B",
  "draft_spec_steps": "① 售票員說明（同時給證人 2 線索）② 答 2 題",
  "draft_spec_completion": "答對 2 題",
  "draft_spec_items": "偵探筆記「公里小知識」頁",
  "draft_spec_dialogs": [
   "D_C05_M3A",
   "D_C05_M3B"
  ]
 },
 "Q4_C05_M4": {
  "title": "誰是稻草人農夫？",
  "giver": "classmate",
  "map": null,
  "kind": "deduce",
  "line": "main",
  "goal": "問玉里的稻農阿伯、光復糖廠的售票員、七星潭的小石，再和阿哲一起推理。",
  "log_next": "推理完成！舞鶴的巡守阿伯說，掃叭隧道裡有啾啾聲。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C05_M2",
   "Q4_C05_M3"
  ],
  "hint": "M4",
  "clues": [
   "clue_scarecrow_1",
   "clue_scarecrow_2",
   "clue_scarecrow_3"
  ],
  "deduce": {
   "prompt": "咕，田中間那個人，是誰變裝的呢？",
   "options": [
    "稻草人農夫",
    "漁夫",
    "交通警察",
    "畫家"
   ],
   "answer": "稻草人農夫",
   "dialog_wrong": "D_C05_M4_WRONG"
  },
  "steps": [
   {
    "id": "C1",
    "goal": "問玉里的稻農阿伯。",
    "done": {
     "flag": "clue_scarecrow_1"
    },
    "hint": "M4C1"
   },
   {
    "id": "C2",
    "goal": "問光復糖廠的售票員。",
    "done": {
     "flag": "clue_scarecrow_2"
    },
    "hint": "M4"
   },
   {
    "id": "C3",
    "goal": "問七星潭的小石。",
    "done": {
     "flag": "clue_scarecrow_3"
    },
    "hint": "M4C3"
   },
   {
    "id": "DEDUCE",
    "goal": "和阿哲一起推理。",
    "done": {
     "flag": "_dedok:Q4_C05_M4"
    },
    "hint": "M4"
   }
  ],
  "hint_prefix": "D_C05_HINT_",
  "reward": {
   "exp": 24,
   "gold": 16,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C05_M4A",
  "dialog_end": "D_C05_M4B",
  "draft_spec_steps": "① 問玉里的稻農阿伯 ② 問糖廠售票員（M3 開頭就會說）③ 問七星潭的小石 ④ 和阿哲推理",
  "draft_spec_completion": "3 條線索＋選對（選錯可重選）",
  "draft_spec_items": "偵探筆記：變裝身分頁",
  "draft_spec_dialogs": [
   "D_C05_M4A",
   "D_C05_M4B",
   "D_C05_M4_WRONG"
  ]
 },
 "Q4_C05_M5": {
  "title": "掃叭隧道的古地圖",
  "giver": "c05_tunnel_uncle",
  "map": "H04",
  "kind": "maze",
  "line": "main",
  "goal": "進掃叭隧道，照古地圖找里程樁，找出怪盜藏的東西。",
  "log_next": "紙條寫著：黃昏，稻田邊見。到玉里找稻農阿伯。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C05_M4"
  ],
  "hint": "M5",
  "maze": {
   "maps": [
    "HD1",
    "HD2"
   ],
   "done": {
    "flag": "_dlg:D_C05_TUNNEL_END"
   }
  },
  "steps": [
   {
    "id": "MAPA_GET",
    "goal": "在隧道入口撿起古地圖。",
    "done": {
     "flag": "C05_MAPA_GOT"
    },
    "hint": "M5"
   },
   {
    "id": "MAPA",
    "goal": "照古地圖找里程樁，打開暗門。",
    "done": {
     "flag": "PZ_C05_MAPA"
    },
    "hint": "MAPA"
   },
   {
    "id": "SURVEY",
    "goal": "停下守在水池旁的瞄瞄號。",
    "done": {
     "boss": "c05_e_survey"
    },
    "hint": "POND"
   },
   {
    "id": "FAUNA",
    "goal": "把動物卡放進對的水池。",
    "done": {
     "flag": "PZ_C05_FAUNA"
    },
    "hint": "POND"
   },
   {
    "id": "MAPB_GET",
    "goal": "拿下第 2 層牆上的古地圖。",
    "done": {
     "flag": "C05_MAPB_GOT"
    },
    "hint": "MAPB"
   },
   {
    "id": "SCROLL",
    "goal": "停下捲捲號，撿回地圖缺的那一角。",
    "done": {
     "all": [
      {
       "boss": "c05_mapscroll"
      },
      {
       "flag": "C05_MAPB_CORNER"
      }
     ]
    },
    "hint": "MAPB"
   },
   {
    "id": "MAPB",
    "goal": "照古地圖走完三段，打開暗門。",
    "done": {
     "flag": "PZ_C05_MAPB"
    },
    "hint": "MAPB"
   },
   {
    "id": "END",
    "goal": "查看怪盜的工作檯。",
    "done": {
     "flag": "_dlg:D_C05_TUNNEL_END"
    }
   }
  ],
  "hint_prefix": "D_C05_HINT_",
  "reward": {
   "exp": 27,
   "gold": 18,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C05_M5A",
  "dialog_end": "D_C05_TUNNEL_END",
  "dialog_locked": "D_C05_M5L",
  "draft_spec_steps": "① 阿伯打開北口柵欄 ② 解開古地圖 A ③ 水生動物池 ④ 停下瞄瞄號 ⑤ 停下捲捲號、拿回缺的地圖角 ⑥ 解開古地圖 B ⑦ 看怪盜的工作檯 ⑧ 拉下南口拉桿（捷徑①）",
  "draft_spec_completion": "播完 D_C05_TUNNEL_END",
  "draft_spec_items": "啾啾三兄弟藍圖（物證）、紙條",
  "draft_spec_dialogs": [
   "D_C05_M5L",
   "D_C05_M5A",
   "D_C05_TUNNEL_END"
  ]
 },
 "Q4_C05_M6": {
  "title": "稻田邊的稻草人",
  "giver": "c05_yuli_farmer",
  "map": "H05",
  "kind": "boss",
  "line": "main",
  "goal": "到樂合的稻田邊，看看那個稻草人。",
  "goal_after": "把木漏斗送回老碾米廠，交給民宿阿姨。",
  "log_next": "第 5 章完成！預告卡指向下一站，偵探筆記可以重看謎題。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C05_M5"
  ],
  "hint": "M6",
  "boss": "b05_scarecrow",
  "boss_chain": [
   "b05_jiujiu"
  ],
  "boss_map": "H05",
  "return_to": {
   "npc": "c05_mill_host",
   "map": "HI3"
  },
  "steps": [
   {
    "id": "BOSS",
    "goal": "到樂合的稻田邊，看看那個稻草人。",
    "done": {
     "boss": "b05_jiujiu"
    },
    "hint": "M6"
   },
   {
    "id": "FIND",
    "goal": "找到稻草墊裡的木漏斗。",
    "done": {
     "flag": "_dlg:D_C05_BOSS_ESCAPE"
    }
   },
   {
    "id": "RETURN",
    "goal": "把木漏斗送回老碾米廠，交給民宿阿姨。",
    "talk": "c05_mill_host",
    "hint": "M6R"
   }
  ],
  "hint_prefix": "D_C05_HINT_",
  "reward": {
   "exp": 28,
   "gold": 19,
   "item": null,
   "light": null,
   "title": "縱谷小偵探"
  },
  "dialog_start": "D_C05_M6A",
  "dialog_end": "D_C05_M6B",
  "after": {
   "dialog": "D_C05_CARD_NEXT"
  },
  "draft_spec_steps": "① 阿伯說田中間多了一個稻草人 ② 和稻草人對決（H05 黃昏 v2；頭目接下 M6 後才出現）③ 找到稻草墊裡的木漏斗 ④ 事件傳送到 HI3，交給民宿阿姨",
  "draft_spec_completion": "第 ④ 步對話播完",
  "draft_spec_items": "木漏斗、預告卡、文物守護章、稱號「縱谷小偵探」",
  "draft_spec_dialogs": [
   "D_C05_M6A",
   "D_C05_M6B",
   "D_C05_CARD_NEXT"
  ]
 },
 "Q4_C05_S1": {
  "title": "港口的海風",
  "giver": "c05_amis_youth",
  "map": "H06",
  "kind": "hunt",
  "line": "side",
  "goal": "打倒海邊的 3 隻發條小麻雀，再回去找港口的阿美族大哥哥。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": {
   "kill": true,
   "monster": "c05_sparrow",
   "n": 3,
   "map": "H06"
  },
  "requires": [],
  "requires_cond": {
   "flag": "_dlg:D_C05_ARRIVE"
  },
  "hint_prefix": "D_C05_HINT_",
  "reward": {
   "exp": 12,
   "gold": 5,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C05_S1A",
  "dialog_end": "D_C05_S1B",
  "after": {
   "dialog": "D_C05_ILISIN_VIEW"
  },
  "draft_spec_steps": "麻雀機關在部落外的海邊亂飛，大家沒辦法好好準備今年的祭典 → 打完，大哥哥邀請在會場外圍遠看（D_C05_ILISIN_VIEW）",
  "draft_spec_completion": "打倒 3 隻＋播完觀禮",
  "draft_spec_items": "—",
  "draft_spec_dialogs": [
   "D_C05_S1A",
   "D_C05_S1B",
   "D_C05_ILISIN_VIEW"
  ]
 },
 "Q4_C05_S2": {
  "title": "支亞干的小米",
  "giver": "c05_truku_youth",
  "map": "H04",
  "kind": "hunt",
  "line": "side",
  "goal": "打倒田邊的 3 隻發條小麻雀，再回去找支亞干的太魯閣族的哥哥。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": {
   "kill": true,
   "monster": "c05_sparrow",
   "n": 3,
   "map": "H04"
  },
  "requires": [],
  "requires_cond": {
   "flag": "_dlg:D_C05_ARRIVE"
  },
  "hint_prefix": "D_C05_HINT_",
  "reward": {
   "exp": 12,
   "gold": 5,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C05_S2A",
  "dialog_end": "D_C05_S2B",
  "after": {
   "dialog": "D_C05_MGAY_VIEW"
  },
  "draft_spec_steps": "麻雀機關在田邊亂飛 → 打完，哥哥帶大家到萬榮鄉的感恩祭會場觀眾區（D_C05_MGAY_VIEW）",
  "draft_spec_completion": "打倒 3 隻＋播完觀禮",
  "draft_spec_items": "—",
  "draft_spec_dialogs": [
   "D_C05_S2A",
   "D_C05_S2B",
   "D_C05_MGAY_VIEW"
  ]
 },
 "Q4_C05_S3": {
  "title": "新社的海灘",
  "giver": "c05_kavalan_aunt",
  "map": "H06",
  "kind": "help",
  "line": "side",
  "goal": "撿起新社海灘上的 5 件垃圾，再回答噶瑪蘭族阿姨的 2 題自然。",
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
   "flag": "_dlg:D_C05_ARRIVE"
  },
  "help_requires": {
   "all": [
    {
     "flag": "C05_TRASH_1"
    },
    {
     "flag": "C05_TRASH_2"
    },
    {
     "flag": "C05_TRASH_3"
    },
    {
     "flag": "C05_TRASH_4"
    },
    {
     "flag": "C05_TRASH_5"
    }
   ]
  },
  "help_requires_text": "先幫我撿 5 件海灘垃圾，再來回答問題喔。",
  "hint_prefix": "D_C05_HINT_",
  "reward": {
   "exp": 11,
   "gold": 11,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C05_S3A",
  "dialog_end": "D_C05_S3B",
  "after": {
   "dialog": "D_C05_QATABAN_VIEW"
  },
  "draft_spec_steps": "機關的風把垃圾吹上海灘 → 撿完答題 → 阿姨說今年豐年祭的人群（D_C05_QATABAN_VIEW 遠景）",
  "draft_spec_completion": "5 件＋答對 2 題",
  "draft_spec_items": "海灘垃圾 ×5（交出就消失）",
  "draft_spec_dialogs": [
   "D_C05_S3A",
   "D_C05_S3B",
   "D_C05_QATABAN_VIEW"
  ]
 },
 "Q4_C05_S4": {
  "title": "安親班的麵包故事",
  "giver": "c05_sakizaya_sis",
  "map": "H01",
  "kind": "help",
  "line": "side",
  "goal": "幫國福橋邊的撒奇萊雅族的姊姊看讀書單，答對 3 題國語。",
  "subject": "國語",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [],
  "requires_cond": {
   "flag": "_dlg:D_C05_ARRIVE"
  },
  "hint_prefix": "D_C05_HINT_",
  "reward": {
   "exp": 10,
   "gold": 7,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C05_S4A",
  "dialog_end": "D_C05_S4B",
  "draft_spec_steps": "姊姊在國福里的安親班教課，請你幫忙看讀書單；順便用說的介紹火神祭",
  "draft_spec_completion": "答對 3 題",
  "draft_spec_items": "—",
  "draft_spec_dialogs": [
   "D_C05_S4A",
   "D_C05_S4B"
  ]
 },
 "Q4_C05_S5": {
  "title": "被啄花的解說牌",
  "giver": "c05_beach_vol",
  "map": "H02",
  "kind": "help",
  "line": "side",
  "goal": "幫七星潭的解說志工阿姨補解說牌，答對 3 題自然。",
  "subject": "自然",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [],
  "requires_cond": {
   "flag": "_dlg:D_C05_ARRIVE"
  },
  "hint_prefix": "D_C05_HINT_",
  "reward": {
   "exp": 10,
   "gold": 7,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C05_S5A",
  "dialog_end": "D_C05_S5B",
  "draft_spec_steps": "發條麻雀把海洋生態解說牌啄花了，志工阿姨要補字",
  "draft_spec_completion": "答對 3 題",
  "draft_spec_items": "—",
  "draft_spec_dialogs": [
   "D_C05_S5A",
   "D_C05_S5B"
  ]
 },
 "Q4_C05_S6": {
  "title": "老松樹下的花蓮",
  "giver": "c05_pine_vol",
  "map": "H01",
  "kind": "help",
  "line": "side",
  "goal": "聽松園別館的志工伯伯講老照片，答對 3 題社會。",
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
   "flag": "_dlg:D_C05_ARRIVE"
  },
  "hint_prefix": "D_C05_HINT_",
  "reward": {
   "exp": 10,
   "gold": 7,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C05_S6A",
  "dialog_end": "D_C05_S6B",
  "draft_spec_steps": "伯伯在松園別館整理老照片：以前和現在，住在花蓮的人有什麼變化",
  "draft_spec_completion": "答對 3 題",
  "draft_spec_items": "—",
  "draft_spec_dialogs": [
   "D_C05_S6A",
   "D_C05_S6B"
  ]
 },
 "Q4_C05_S7": {
  "title": "環潭的腳踏車",
  "giver": "c05_lake_kid",
  "map": "H03",
  "kind": "help",
  "line": "side",
  "goal": "幫鯉魚潭的小潭算腳踏車騎了多遠，答對 3 題數學。",
  "subject": "數學",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [],
  "requires_cond": {
   "flag": "_dlg:D_C05_ARRIVE"
  },
  "hint_prefix": "D_C05_HINT_",
  "reward": {
   "exp": 10,
   "gold": 7,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C05_S7A",
  "dialog_end": "D_C05_S7B",
  "draft_spec_steps": "小潭想騎完環潭自行車道，算算騎了幾公里",
  "draft_spec_completion": "答對 3 題",
  "draft_spec_items": "—",
  "draft_spec_dialogs": [
   "D_C05_S7A",
   "D_C05_S7B"
  ]
 },
 "Q4_C05_S8": {
  "title": "從西部搬來的家",
  "giver": "c05_hakka_uncle",
  "map": "HI4",
  "kind": "help",
  "line": "side",
  "goal": "聽鳳林菸樓的伯伯講搬家的故事，答對 3 題社會。",
  "subject": "社會",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C05_M2"
  ],
  "hint_prefix": "D_C05_HINT_",
  "reward": {
   "exp": 10,
   "gold": 7,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C05_S8A",
  "dialog_end": "D_C05_S8B",
  "draft_spec_steps": "伯伯說很多客家家庭從西部搬來東部種菸葉",
  "draft_spec_completion": "答對 3 題",
  "draft_spec_items": "—",
  "draft_spec_dialogs": [
   "D_C05_S8A",
   "D_C05_S8B"
  ]
 },
 "Q4_C05_S9": {
  "title": "背包客的地圖",
  "giver": "c05_tourist",
  "map": "H01",
  "kind": "help",
  "line": "side",
  "goal": "幫花蓮車站前的外國旅客看地圖，答對 3 題英語。",
  "subject": "英語",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [],
  "requires_cond": {
   "flag": "_dlg:D_C05_ARRIVE"
  },
  "hint_prefix": "D_C05_HINT_",
  "reward": {
   "exp": 10,
   "gold": 7,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C05_S9A",
  "dialog_end": "D_C05_S9B",
  "draft_spec_steps": "旅客想問車站和湖怎麼說",
  "draft_spec_completion": "答對 3 題",
  "draft_spec_items": "—",
  "draft_spec_dialogs": [
   "D_C05_S9A",
   "D_C05_S9B"
  ]
 }
};
window.DIALOG_FLAGS_C05_CONTENT = {
 "D_C05_WIT1": "clue_scarecrow_1",
 "D_C05_M3A": "clue_scarecrow_2",
 "D_C05_WIT3": "clue_scarecrow_3",
 "D_C05_KAVALAN_STORY": "ST_KAVALAN_2",
 "D_C05_KAVALAN_STORY_ALT": "ST_KAVALAN_2",
 "D_C05_TRUKU_STORY": "ST_TRUKU_1",
 "D_C05_AMIS_STORY": "ST_AMIS_1",
 "D_C05_SAKI_STORY": "ST_SAKIZAYA_1",
 "D_C05_HT_STORY": "ST_TRUKU_1",
 "D_C05_HC1_STORY": "ST_AMIS_1",
 "D_C05_HC2_STORY": "ST_SAKIZAYA_1"
};
window.SPEAKER_ART_C05_CONTENT = {
 "c05_scarecrow": "boss_b05_scarecrow",
 "jiujiu": "boss_b05_jiujiu",
 "kaito": "npc_kaito"
};
window.ITEM_ON_GET_C05_CONTENT = {};
window.CH05_CONTENT_OVERLAY = {
 "npcs": {
  "H01": {
   "c05_station_staff": {
    "dialog": "D_C05_STATION_IDLE",
    "name": "車站站務員",
    "dialog_done": {
     "quest": "Q4_C05_M6",
     "dialog": "D_C05_STATION_IDLE_END"
    }
   },
   "c05_guide_sis": {
    "dialog": "D_C05_GUIDE_IDLE",
    "name": "車站導覽姊姊",
    "dialog_done": {
     "quest": "Q4_C05_M6",
     "dialog": "D_C05_GUIDE_IDLE_END"
    }
   },
   "c05_guild": {
    "dialog": "D_C05_GUILD_IDLE",
    "name": "公會導師",
    "dialog_done": {
     "quest": "Q4_C05_M6",
     "dialog": "D_C05_GUILD_IDLE_END"
    }
   },
   "c05_snack": {
    "dialog": "D_C05_SNACK_IDLE",
    "name": "名產攤阿姨"
   },
   "c05_tourist": {
    "dialog": "D_C05_TOURIST_IDLE",
    "name": "外國旅客",
    "dialog_done": {
     "quest": "Q4_C05_M6",
     "dialog": "D_C05_TOURIST_IDLE_END"
    },
    "quest": "Q4_C05_S9",
    "quests": [
     "Q4_C05_S9"
    ]
   },
   "c05_mob_bike": {
    "dialog": "D_C05_MOB_BIKE",
    "name": "騎腳踏車的阿伯",
    "dialog_done": {
     "quest": "Q4_C05_M6",
     "dialog": "D_C05_MOB_BIKE_END"
    }
   },
   "c05_mob_student": {
    "dialog": "D_C05_MOB_STUDENT",
    "name": "放學的國中生",
    "dialog_done": {
     "quest": "Q4_C05_M6",
     "dialog": "D_C05_MOB_STUDENT_END"
    }
   },
   "c05_pine_vol": {
    "dialog": "D_C05_PINE_IDLE",
    "name": "松園志工伯伯",
    "dialog_done": {
     "quest": "Q4_C05_M6",
     "dialog": "D_C05_PINE_IDLE_END"
    },
    "quest": "Q4_C05_S6",
    "quests": [
     "Q4_C05_S6"
    ]
   },
   "c05_sakizaya_sis": {
    "dialog": "D_C05_SAKI_IDLE",
    "name": "撒奇萊雅族的姊姊",
    "dialog_done": {
     "quest": "Q4_C05_M6",
     "dialog": "D_C05_SAKI_IDLE_END"
    },
    "quest": "Q4_C05_S4",
    "quests": [
     "Q4_C05_S4"
    ]
   },
   "c05_mob_painter": {
    "dialog": "D_C05_MOB_PAINTER",
    "name": "寫生的姊姊",
    "dialog_done": {
     "quest": "Q4_C05_M6",
     "dialog": "D_C05_MOB_PAINTER_END"
    }
   }
  },
  "H02": {
   "c05_stone_kid": {
    "dialog": "D_C05_WIT3",
    "name": "小石",
    "dialog_done": {
     "quest": "Q4_C05_M6",
     "dialog": "D_C05_STONE_IDLE_END"
    }
   },
   "c05_beach_vol": {
    "dialog": "D_C05_BEACHVOL_IDLE",
    "name": "解說志工阿姨",
    "dialog_done": {
     "quest": "Q4_C05_M6",
     "dialog": "D_C05_BEACHVOL_IDLE_END"
    },
    "quest": "Q4_C05_S5",
    "quests": [
     "Q4_C05_S5"
    ]
   },
   "c05_star_uncle": {
    "dialog": "D_C05_STAR_IDLE",
    "dialog_done": {
     "quest": "Q4_C05_M6",
     "dialog": "D_C05_STAR_IDLE_END"
    }
   }
  },
  "H03": {
   "c05_lake_guide": {
    "dialog": "D_C05_LAKE_IDLE",
    "name": "潭邊解說員",
    "dialog_done": {
     "quest": "Q4_C05_M6",
     "dialog": "D_C05_LAKE_IDLE_END"
    },
    "quest": "Q4_C05_M1",
    "quests": [
     "Q4_C05_M1"
    ]
   },
   "c05_lake_kid": {
    "dialog": "D_C05_LAKEKID_IDLE",
    "name": "小潭",
    "dialog_done": {
     "quest": "Q4_C05_M6",
     "dialog": "D_C05_LAKEKID_IDLE_END"
    },
    "quest": "Q4_C05_S7",
    "quests": [
     "Q4_C05_S7"
    ]
   },
   "c05_fl_station": {
    "dialog": "D_C05_FL_STATION",
    "name": "鳳林站站務員",
    "dialog_done": {
     "quest": "Q4_C05_M6",
     "dialog": "D_C05_FL_STATION_END"
    }
   },
   "c05_mob_cyclist": {
    "dialog": "D_C05_MOB_CYCLIST",
    "name": "環潭騎車的大學生",
    "dialog_done": {
     "quest": "Q4_C05_M6",
     "dialog": "D_C05_MOB_CYCLIST_END"
    }
   }
  },
  "H04": {
   "c05_sugar_staff": {
    "dialog": "D_C05_SUGAR_IDLE",
    "name": "糖廠售票員",
    "dialog_done": {
     "quest": "Q4_C05_M6",
     "dialog": "D_C05_SUGAR_IDLE_END"
    },
    "quest": "Q4_C05_M3",
    "quests": [
     "Q4_C05_M3"
    ]
   },
   "c05_truku_youth": {
    "dialog": "D_C05_TRUKU_IDLE",
    "name": "太魯閣族的哥哥",
    "dialog_done": {
     "quest": "Q4_C05_M6",
     "dialog": "D_C05_TRUKU_IDLE_END"
    },
    "quest": "Q4_C05_S2",
    "quests": [
     "Q4_C05_S2"
    ]
   },
   "c05_tunnel_uncle": {
    "dialog": "D_C05_TUNNEL_IDLE",
    "name": "舞鶴巡守阿伯",
    "dialog_done": {
     "quest": "Q4_C05_M6",
     "dialog": "D_C05_TUNNEL_IDLE_END"
    },
    "quest": "Q4_C05_M5",
    "quests": [
     "Q4_C05_M5"
    ]
   },
   "c05_gf_station": {
    "dialog": "D_C05_GF_STATION",
    "name": "光復站站務員",
    "dialog_done": {
     "quest": "Q4_C05_M6",
     "dialog": "D_C05_GF_STATION_END"
    }
   },
   "c05_mob_icecream": {
    "dialog": "D_C05_MOB_ICECREAM",
    "name": "吃冰棒的媽媽",
    "dialog_done": {
     "quest": "Q4_C05_M6",
     "dialog": "D_C05_MOB_ICECREAM_END"
    }
   }
  },
  "H05": {
   "c05_yuli_farmer": {
    "dialog": "D_C05_WIT1",
    "name": "稻農阿伯",
    "dialog_done": {
     "quest": "Q4_C05_M6",
     "dialog": "D_C05_FARMER_IDLE_END"
    },
    "quest": "Q4_C05_M6",
    "quests": [
     "Q4_C05_M6"
    ]
   },
   "c05_mill_host": {
    "dialog": "D_C05_HOST_IDLE",
    "name": "民宿阿姨",
    "dialog_done": {
     "quest": "Q4_C05_M6",
     "dialog": "D_C05_HOST_IDLE_END"
    },
    "placements": [
     {
      "when": {
       "boss": "b05_jiujiu"
      },
      "hidden": true
     }
    ]
   },
   "c05_bridge_kid": {
    "dialog": "D_C05_BRIDGE_IDLE",
    "name": "小橋",
    "dialog_done": {
     "quest": "Q4_C05_M6",
     "dialog": "D_C05_BRIDGE_IDLE_END"
    }
   },
   "c05_yl_station": {
    "dialog": "D_C05_YL_STATION",
    "name": "玉里站站務員",
    "dialog_done": {
     "quest": "Q4_C05_M6",
     "dialog": "D_C05_YL_STATION_END"
    }
   }
  },
  "H06": {
   "c05_amis_youth": {
    "dialog": "D_C05_AMIS_IDLE",
    "name": "阿美族大哥哥",
    "dialog_done": {
     "quest": "Q4_C05_M6",
     "dialog": "D_C05_AMIS_IDLE_END"
    },
    "quest": "Q4_C05_S1",
    "quests": [
     "Q4_C05_S1"
    ]
   },
   "c05_kavalan_aunt": {
    "dialog": "D_C05_KAVALAN_IDLE",
    "name": "噶瑪蘭族阿姨",
    "dialog_done": {
     "quest": "Q4_C05_M6",
     "dialog": "D_C05_KAVALAN_IDLE_END"
    },
    "quest": "Q4_C05_S3",
    "quests": [
     "Q4_C05_S3"
    ]
   },
   "c05_mob_coast": {
    "dialog": "D_C05_MOB_COAST",
    "name": "海邊騎車的姊姊",
    "dialog_done": {
     "quest": "Q4_C05_M6",
     "dialog": "D_C05_MOB_COAST_END"
    }
   }
  },
  "HI1": {
   "c05_inn": {
    "dialog": "D_C05_INN_IDLE",
    "name": "旅店阿姨",
    "dialog_done": {
     "quest": "Q4_C05_M6",
     "dialog": "D_C05_INN_IDLE_END"
    }
   }
  },
  "HI2": {
   "c05_shop": {
    "dialog": "D_C05_SHOP_IDLE"
   },
   "c05_smith": {
    "dialog": "D_C05_SMITH_IDLE",
    "name": "武器防具店阿伯"
   }
  },
  "HI3": {
   "c05_mill_host": {
    "dialog": "D_C05_HOST_IDLE",
    "name": "民宿阿姨",
    "dialog_done": {
     "quest": "Q4_C05_M6",
     "dialog": "D_C05_HOST_IDLE_END"
    },
    "placements": [
     {
      "when": {
       "not": {
        "boss": "b05_jiujiu"
       }
      },
      "hidden": true
     }
    ]
   }
  },
  "HI4": {
   "c05_hakka_grandma": {
    "dialog": "D_C05_GRANDMA_IDLE",
    "name": "阿婆",
    "dialog_done": {
     "quest": "Q4_C05_M6",
     "dialog": "D_C05_GRANDMA_IDLE_END"
    },
    "quest": "Q4_C05_M2",
    "quests": [
     "Q4_C05_M2"
    ]
   },
   "c05_hakka_uncle": {
    "dialog": "D_C05_TOBACCO_IDLE",
    "name": "菸樓伯伯",
    "dialog_done": {
     "quest": "Q4_C05_M6",
     "dialog": "D_C05_TOBACCO_IDLE_END"
    },
    "quest": "Q4_C05_S8",
    "quests": [
     "Q4_C05_S8"
    ]
   }
  }
 },
 "notes": {
  "H03": {
   "52,31": {
    "dialog": "D_C05_M2_PICK",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C05_M2"
        }
       },
       {
        "flag": "_dlg:D_C05_M2_PICK"
       }
      ]
     },
     "dialog": "D_C05_DRAFT_NOTE_H03_52_31"
    }
   },
   "38,25": {
    "dialog": "D_C05_M2_PICK",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C05_M2"
        }
       },
       {
        "flag": "_dlg:D_C05_M2_PICK"
       }
      ]
     },
     "dialog": "D_C05_DRAFT_NOTE_H03_38_25"
    }
   },
   "10,35": {
    "dialog": "D_C05_M2_PICK",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C05_M2"
        }
       },
       {
        "flag": "_dlg:D_C05_M2_PICK"
       }
      ]
     },
     "dialog": "D_C05_DRAFT_NOTE_H03_10_35"
    }
   }
  },
  "H06": {
   "47,4": {
    "dialog": "D_C05_S3_TRASH",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C05_S3"
        }
       },
       {
        "flag": "_dlg:D_C05_S3_TRASH"
       }
      ]
     },
     "dialog": "D_C05_DRAFT_NOTE_H06_47_4"
    }
   },
   "49,12": {
    "dialog": "D_C05_S3_TRASH",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C05_S3"
        }
       },
       {
        "flag": "_dlg:D_C05_S3_TRASH"
       }
      ]
     },
     "dialog": "D_C05_DRAFT_NOTE_H06_49_12"
    }
   },
   "47,19": {
    "dialog": "D_C05_S3_TRASH",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C05_S3"
        }
       },
       {
        "flag": "_dlg:D_C05_S3_TRASH"
       }
      ]
     },
     "dialog": "D_C05_DRAFT_NOTE_H06_47_19"
    }
   },
   "50,27": {
    "dialog": "D_C05_S3_TRASH",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C05_S3"
        }
       },
       {
        "flag": "_dlg:D_C05_S3_TRASH"
       }
      ]
     },
     "dialog": "D_C05_DRAFT_NOTE_H06_50_27"
    }
   },
   "48,35": {
    "dialog": "D_C05_S3_TRASH",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C05_S3"
        }
       },
       {
        "flag": "_dlg:D_C05_S3_TRASH"
       }
      ]
     },
     "dialog": "D_C05_DRAFT_NOTE_H06_48_35"
    }
   }
  },
  "HI4": {
   "4,11": {
    "dialog": "D_C05_M2_PICK",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C05_M2"
        }
       },
       {
        "flag": "_dlg:D_C05_M2_PICK"
       }
      ]
     },
     "dialog": "D_C05_DRAFT_NOTE_HI4_6_14"
    }
   },
   "14,4": {
    "dialog": "D_C05_M2_PICK",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C05_M2"
        }
       },
       {
        "flag": "_dlg:D_C05_M2_PICK"
       }
      ]
     },
     "dialog": "D_C05_DRAFT_NOTE_HI4_17_6"
    }
   },
   "9,3": {
    "dialog": "D_C05_M2_WALL",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C05_M2"
        }
       },
       {
        "flag": "_dlg:D_C05_M2_WALL"
       }
      ]
     },
     "dialog": "D_C05_DRAFT_NOTE_HI4_11_4"
    }
   }
  },
  "HD1": {
   "27,7": {
    "dialog": "D_C05_HD_BOARD"
   },
   "6,29": {
    "dialog": "D_C05_HD_DECOY_1"
   },
   "31,29": {
    "dialog": "D_C05_HD_DECOY_2"
   },
   "54,30": {
    "dialog": "D_C05_HD_POND"
   },
   "4,31": {
    "dialog": "D_C05_HD_CARDS"
   },
   "4,14": {
    "dialog": "D_C05_HD_POST"
   },
   "6,26": {
    "dialog": "D_C05_HD_POST"
   },
   "31,26": {
    "dialog": "D_C05_HD_POST"
   },
   "25,2": {
    "dialog": "D_C05_HD_MAP_GET"
   }
  },
  "HD2": {
   "4,22": {
    "dialog": "D_C05_HD_DECOY_1"
   },
   "43,22": {
    "dialog": "D_C05_HD_DECOY_2"
   },
   "19,6": {
    "dialog": "D_C05_HD_BOARD"
   },
   "44,9": {
    "dialog": "D_C05_HD_POST"
   },
   "44,21": {
    "dialog": "D_C05_HD_POST"
   },
   "18,1": {
    "dialog": "D_C05_HD_MAP_B"
   },
   "40,2": {
    "dialog": "D_C05_HD_SCROLL_WIN"
   },
   "20,31": {
    "dialog": "D_C05_TUNNEL_END"
   }
  }
 },
 "chests": {
  "H01": {
   "C_H01_P": {
    "joke": "JOKE_C05_1"
   }
  },
  "H03": {
   "C_H03_P": {
    "joke": "JOKE_C05_2"
   }
  },
  "H06": {
   "C_H06_P": {
    "joke": "JOKE_C05_3"
   }
  }
 },
 "pushPuzzles": {},
 "triggers": {
  "H01": [
   {
    "id": "TR_C05_ARRIVE",
    "area": [
     11,
     13,
     3,
     3
    ],
    "dialog": "D_C05_ARRIVE",
    "requires": {
     "not": {
      "flag": "_dlg:D_C05_ARRIVE"
     }
    }
   },
   {
    "id": "TR_C05_SAKI_STORY",
    "area": [
     18,
     43,
     5,
     3
    ],
    "dialog": "D_C05_SAKI_STORY",
    "requires": {
     "all": [
      {
       "all": [
        {
         "quest": "Q4_C05_S4"
        },
        {
         "not": {
          "flag": "ST_SAKIZAYA_1"
         }
        }
       ]
      },
      {
       "not": {
        "flag": "_dlg:D_C05_SAKI_STORY"
       }
      }
     ]
    }
   }
  ],
  "H04": [
   {
    "id": "TR_C05_TRUKU_STORY",
    "area": [
     10,
     15,
     5,
     4
    ],
    "dialog": "D_C05_TRUKU_STORY",
    "requires": {
     "all": [
      {
       "all": [
        {
         "quest": "Q4_C05_S2"
        },
        {
         "not": {
          "flag": "ST_TRUKU_1"
         }
        }
       ]
      },
      {
       "not": {
        "flag": "_dlg:D_C05_TRUKU_STORY"
       }
      }
     ]
    }
   }
  ],
  "H05": [
   {
    "id": "TR_C05_BOSS_ESCAPE",
    "area": [
     26,
     24,
     1,
     1
    ],
    "dialog": "D_C05_BOSS_ESCAPE",
    "requires": {
     "all": [
      {
       "boss": "b05_jiujiu"
      },
      {
       "not": {
        "flag": "_dlg:D_C05_BOSS_ESCAPE"
       }
      }
     ]
    },
    "to": "HI3",
    "tx": 9,
    "ty": 8
   }
  ],
  "H06": [
   {
    "id": "TR_C05_ILISIN_VIEW",
    "area": [
     6,
     33,
     1,
     1
    ],
    "dialog": "D_C05_ILISIN_VIEW",
    "requires": {
     "all": [
      {
       "quest": "Q4_C05_S1"
      },
      {
       "not": {
        "flag": "_dlg:D_C05_ILISIN_VIEW"
       }
      }
     ]
    }
   },
   {
    "id": "TR_C05_KAVALAN_STORY",
    "area": [
     12,
     9,
     5,
     4
    ],
    "dialog": "D_C05_KAVALAN_STORY",
    "requires": {
     "all": [
      {
       "all": [
        {
         "quest": "Q4_C05_S3"
        },
        {
         "flag": "ST_KAVALAN_1"
        },
        {
         "not": {
          "flag": "ST_KAVALAN_2"
         }
        }
       ]
      },
      {
       "not": {
        "flag": "_dlg:D_C05_KAVALAN_STORY"
       }
      }
     ]
    }
   },
   {
    "id": "TR_C05_KAVALAN_STORY_ALT",
    "area": [
     12,
     9,
     5,
     4
    ],
    "dialog": "D_C05_KAVALAN_STORY_ALT",
    "requires": {
     "all": [
      {
       "all": [
        {
         "quest": "Q4_C05_S3"
        },
        {
         "not": {
          "flag": "ST_KAVALAN_1"
         }
        },
        {
         "not": {
          "flag": "ST_KAVALAN_2"
         }
        }
       ]
      },
      {
       "not": {
        "flag": "_dlg:D_C05_KAVALAN_STORY_ALT"
       }
      }
     ]
    }
   },
   {
    "id": "TR_C05_AMIS_STORY",
    "area": [
     7,
     34,
     4,
     4
    ],
    "dialog": "D_C05_AMIS_STORY",
    "requires": {
     "all": [
      {
       "all": [
        {
         "quest": "Q4_C05_S1"
        },
        {
         "not": {
          "flag": "ST_AMIS_1"
         }
        }
       ]
      },
      {
       "not": {
        "flag": "_dlg:D_C05_AMIS_STORY"
       }
      }
     ]
    }
   }
  ]
 }
};
window.DIALOGS_PLACEHOLDER_CH05 = [];
