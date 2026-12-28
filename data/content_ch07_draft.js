/*
 * 勇者大冒險II — 第 7 章內容草稿：劇本對話 365 段、說話者、委託 16 個、對話旗標，以及疊在白模地圖上的 NPC／寶箱設定與觸發區
 * 由工具產生（python tools/build_chapter_maps.py --ch 7 第二遍，讀 content/ch07/*.json；那些檔由 node tools/build_chapter_content.js --ch 7 從細規格匯入），請勿手動修改
 * 除錯專用：不在 index.html 裡。
 */
window.DIALOGS_C07_CONTENT = {
 "D_C07_ARRIVE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "火車沿著太平洋，往南、再往西開。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "鑽出山洞，窗外換成另一片海和香蕉園。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "最南的縣、老城門、愛吃香蕉的……猴子！"
  },
  {
   "who": "c07_station_staff",
   "emotion": "開心",
   "text": "歡迎來屏東！你們說的是「阿猴」吧？"
  },
  {
   "who": "c07_station_staff",
   "emotion": "平靜",
   "text": "阿猴，就是屏東以前的名字。"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "請問，最近有沒有奇怪的事？"
  },
  {
   "who": "c07_station_staff",
   "emotion": "擔心",
   "text": "六堆客家文化園區的林姊姊，"
  },
  {
   "who": "c07_station_staff",
   "emotion": "擔心",
   "text": "一早就在找博物館的小偵探。"
  },
  {
   "who": "agu",
   "emotion": "驚訝",
   "text": "咕！一定是怪盜！去六堆園區！"
  }
 ],
 "D_C07_M1A": [
  {
   "who": "c07_hall_staff",
   "emotion": "擔心",
   "text": "你們就是小偵探？請幫幫忙！"
  },
  {
   "who": "c07_hall_staff",
   "emotion": "擔心",
   "text": "這個帽盒裡，本來放著一組冬夏冠。"
  },
  {
   "who": "c07_hall_staff",
   "emotion": "平靜",
   "text": "一頂冬天戴、一頂夏天戴的官帽。"
  },
  {
   "who": "c07_hall_staff",
   "emotion": "平靜",
   "text": "主人是六堆出身的進士，江昶榮。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，進士是以前國家大考考上的人。"
  },
  {
   "who": "hero",
   "emotion": "驚訝",
   "text": "盒子空空的，只有一張藍色卡片。"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「冬夏冠，我借走了，一定會還。」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「——怪盜夜光鷗」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「附註：一次借兩頂，冬天夏天都帥。」"
  },
  {
   "who": "classmate",
   "emotion": "生氣",
   "text": "又是他！這次連帽子都借！"
  },
  {
   "who": "c07_hall_staff",
   "emotion": "平靜",
   "text": "先回答我幾個衣服的問題，好嗎？"
  },
  {
   "who": "c07_hall_staff",
   "emotion": "平靜",
   "text": "懂得衣服的意思，才知道他想做什麼。"
  }
 ],
 "D_C07_M1B": [
  {
   "who": "c07_hall_staff",
   "emotion": "開心",
   "text": "謝謝！天氣和場合不同，衣服就不同。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，所以官帽也分冬天和夏天。"
  },
  {
   "who": "c07_hall_staff",
   "emotion": "擔心",
   "text": "聽說東港拍賣場的價錢黑板也被弄亂。"
  },
  {
   "who": "c07_hall_staff",
   "emotion": "擔心",
   "text": "勝利星村的咖啡店店員，也看過怪人。"
  }
 ],
 "D_C07_HALL_IDLE": [
  {
   "who": "c07_hall_staff",
   "emotion": "擔心",
   "text": "帽盒空空的，我每天都來看一次。"
  },
  {
   "who": "c07_hall_staff",
   "emotion": "平靜",
   "text": "東港拍賣場和勝利星村，去問問看吧。"
  }
 ],
 "D_C07_HALL_IDLE_END": [
  {
   "who": "c07_hall_staff",
   "emotion": "開心",
   "text": "冬夏冠回家了，歡迎常來看它。"
  }
 ],
 "D_C07_M2A": [
  {
   "who": "c07_auctioneer",
   "emotion": "擔心",
   "text": "糟了糟了，第一天就出事……"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "大哥，發生什麼事了？"
  },
  {
   "who": "c07_auctioneer",
   "emotion": "平靜",
   "text": "我叫阿廷，今天第一天當拍賣員。"
  },
  {
   "who": "c07_auctioneer",
   "emotion": "平靜",
   "text": "要照黑板上的價錢，大聲喊價。"
  },
  {
   "who": "c07_auctioneer",
   "emotion": "擔心",
   "text": "結果一陣喀啦喀啦的怪風吹過來，"
  },
  {
   "who": "c07_auctioneer",
   "emotion": "擔心",
   "text": "5 張價錢牌全被吹走了！"
  },
  {
   "who": "agu",
   "emotion": "神祕",
   "text": "咕，喀啦喀啦的風……又是機關？"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "我們幫你找！牌子會發亮嗎？"
  },
  {
   "who": "c07_auctioneer",
   "emotion": "開心",
   "text": "地上亮亮的，應該就是了！"
  }
 ],
 "D_C07_PRICE_1": [
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "找到了！大鮪魚：12,500 元。"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "哇，一萬多！好大一條！"
  }
 ],
 "D_C07_PRICE_2": [
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "旗魚：8,060 元。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，百位是 0，念的時候要小心。"
  }
 ],
 "D_C07_PRICE_3": [
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "白鯧魚：3,900 元。"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "白鯧魚亮亮的，像銀色盤子！"
  }
 ],
 "D_C07_PRICE_4": [
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "一籃白帶魚：1,250 元。"
  }
 ],
 "D_C07_PRICE_5": [
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "一箱小卷：680 元。"
  },
  {
   "who": "hero",
   "emotion": "驚訝",
   "text": "牌子後面卡著一個齒輪，刻著海鷗！"
  },
  {
   "who": "agu",
   "emotion": "生氣",
   "text": "咕！怪風是怪盜的機關吹的！"
  }
 ],
 "D_C07_M2_ORDER": [
  {
   "who": "c07_auctioneer",
   "emotion": "開心",
   "text": "全部找回來了！謝謝你們！"
  },
  {
   "who": "c07_auctioneer",
   "emotion": "平靜",
   "text": "黑板要從最貴的排到最便宜的。"
  },
  {
   "who": "c07_auctioneer",
   "emotion": "平靜",
   "text": "你幫我排排看，好嗎？"
  }
 ],
 "D_C07_M2_WRONG": [
  {
   "who": "c07_auctioneer",
   "emotion": "平靜",
   "text": "嗯……這兩張要不要再比一次？"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，先數數看，每個數有幾位。"
  }
 ],
 "D_C07_M2_START_AUCTION": [
  {
   "who": "c07_auctioneer",
   "emotion": "開心",
   "text": "對了！最貴的在最上面！"
  },
  {
   "who": "c07_auctioneer",
   "emotion": "開心",
   "text": "大鮪魚，一萬兩千五百元起！"
  },
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "噹噹！拍賣場一下子熱鬧起來。"
  },
  {
   "who": "c07_auctioneer",
   "emotion": "開心",
   "text": "我喊出來了！第一次喊價成功！"
  },
  {
   "who": "hero",
   "emotion": "開心",
   "text": "阿廷大哥的聲音好宏亮！"
  }
 ],
 "D_C07_M2B": [
  {
   "who": "c07_auctioneer",
   "emotion": "平靜",
   "text": "對了，剛才有個人披著大花布，"
  },
  {
   "who": "c07_auctioneer",
   "emotion": "平靜",
   "text": "盯著鮪魚看了好久才走。"
  },
  {
   "who": "agu",
   "emotion": "神祕",
   "text": "咕，鮪魚……記下來。"
  },
  {
   "who": "c07_auctioneer",
   "emotion": "平靜",
   "text": "勝利星村的咖啡店，也有人看過他。"
  }
 ],
 "D_C07_TING_IDLE": [
  {
   "who": "c07_auctioneer",
   "emotion": "擔心",
   "text": "價錢牌不見了，我喊不出來……"
  }
 ],
 "D_C07_TING_IDLE_END": [
  {
   "who": "c07_auctioneer",
   "emotion": "開心",
   "text": "今天也喊得很大聲！謝謝小偵探！"
  }
 ],
 "D_C07_M3A": [
  {
   "who": "c07_cafe_clerk",
   "emotion": "平靜",
   "text": "歡迎！要不要喝杯冰紅茶？"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "請問，你有看到奇怪的人嗎？"
  },
  {
   "who": "c07_cafe_clerk",
   "emotion": "驚訝",
   "text": "有！早上來了一位好特別的客人。"
  },
  {
   "who": "c07_cafe_clerk",
   "emotion": "平靜",
   "text": "他披著大紅大花的布當披風。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "線索一號！我寫進偵探筆記！"
  },
  {
   "who": "c07_cafe_clerk",
   "emotion": "平靜",
   "text": "他點了冰紅茶，一直問冰塊怎麼變小。"
  },
  {
   "who": "c07_cafe_clerk",
   "emotion": "開心",
   "text": "你們幫我想想，冰塊為什麼變小？"
  },
  {
   "who": "c07_cafe_clerk",
   "emotion": "開心",
   "text": "菜單上的英文，也考考你們喔。"
  }
 ],
 "D_C07_M3B": [
  {
   "who": "c07_cafe_clerk",
   "emotion": "開心",
   "text": "答對了！冰塊遇熱，就融化成水。"
  },
  {
   "who": "c07_cafe_clerk",
   "emotion": "平靜",
   "text": "水放進冰箱冷凍，又會變回冰。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，溫度會讓東西改變樣子。"
  },
  {
   "who": "c07_cafe_clerk",
   "emotion": "平靜",
   "text": "六堆園區的導覽員姊姊，也看過他。"
  },
  {
   "who": "c07_cafe_clerk",
   "emotion": "平靜",
   "text": "佳冬蕭宅前的阿伯，好像也聊過天。"
  }
 ],
 "D_C07_CAFE_IDLE": [
  {
   "who": "c07_cafe_clerk",
   "emotion": "平靜",
   "text": "老房子裡開店，夏天一樣很涼。"
  }
 ],
 "D_C07_CAFE_IDLE_END": [
  {
   "who": "c07_cafe_clerk",
   "emotion": "開心",
   "text": "花布披風的客人？原來是怪盜啊！"
  }
 ],
 "D_C07_WIT2": [
  {
   "who": "c07_liudui_guide",
   "emotion": "平靜",
   "text": "歡迎來六堆園區！要聽導覽嗎？"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "請問，有沒有看到披花布的人？"
  },
  {
   "who": "c07_liudui_guide",
   "emotion": "驚訝",
   "text": "有！他在草地上轉圈圈。"
  },
  {
   "who": "c07_liudui_guide",
   "emotion": "平靜",
   "text": "布上是一朵一朵大大的牡丹花，"
  },
  {
   "who": "c07_liudui_guide",
   "emotion": "平靜",
   "text": "顏色好亮，遠遠就看得到。"
  },
  {
   "who": "c07_liudui_guide",
   "emotion": "平靜",
   "text": "那種叫台灣花布，閩南客家都用喔。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "線索二號，牡丹花！記下來！"
  }
 ],
 "D_C07_LGUIDE_IDLE_END": [
  {
   "who": "c07_liudui_guide",
   "emotion": "開心",
   "text": "冬夏冠回來了，下次來聽完整導覽！"
  }
 ],
 "D_C07_WIT3": [
  {
   "who": "c07_xiao_uncle",
   "emotion": "平靜",
   "text": "這是蕭家的老房子，很大吧？"
  },
  {
   "who": "c07_xiao_uncle",
   "emotion": "平靜",
   "text": "裡面有人住，我們在門口看就好。"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "阿伯，有沒有看到奇怪的人？"
  },
  {
   "who": "c07_xiao_uncle",
   "emotion": "驚訝",
   "text": "有一個年輕人，背著花布包袱。"
  },
  {
   "who": "c07_xiao_uncle",
   "emotion": "平靜",
   "text": "他說自己是行俠仗義的俠客！"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，行俠仗義，就是幫助有困難的人。"
  },
  {
   "who": "c07_xiao_uncle",
   "emotion": "開心",
   "text": "還擺了一個姿勢，差點跌倒。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "線索三號，俠客！記下來！"
  }
 ],
 "D_C07_XIAO_IDLE_END": [
  {
   "who": "c07_xiao_uncle",
   "emotion": "開心",
   "text": "那個俠客是怪盜？難怪姿勢那麼帥。"
  }
 ],
 "D_C07_M4A": [
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "我們來整理偵探筆記！"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "一、大紅大花的布當披風。"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "二、布上是大大的牡丹花。"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "三、說自己是行俠仗義的俠客。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，三條線索都要對得上喔。"
  }
 ],
 "D_C07_M4_WRONG": [
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "嗯……俠客那一條，好像對不上？"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，再把三條線索念一次看看。"
  }
 ],
 "D_C07_M4B": [
  {
   "who": "hero",
   "emotion": "開心",
   "text": "花布披風、牡丹花、俠客——"
  },
  {
   "who": "hero",
   "emotion": "開心",
   "text": "是「客家花布俠」！"
  },
  {
   "who": "agu",
   "emotion": "開心",
   "text": "咕咕！推理成功！"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，不過花布不是只有客家人用喔。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "那是他自己亂取的名字啦！"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "屏東公園的管理員說，防空洞有怪聲。"
  }
 ],
 "D_C07_M5L": [
  {
   "who": "c07_park_staff",
   "emotion": "平靜",
   "text": "這裡是防空洞，平常不開放喔。"
  }
 ],
 "D_C07_M5A": [
  {
   "who": "c07_park_staff",
   "emotion": "擔心",
   "text": "小偵探，你們來得正好。"
  },
  {
   "who": "c07_park_staff",
   "emotion": "擔心",
   "text": "防空洞裡一直傳出滋滋的聲音，"
  },
  {
   "who": "c07_park_staff",
   "emotion": "擔心",
   "text": "門口的燈也一下亮、一下暗。"
  },
  {
   "who": "c07_park_staff",
   "emotion": "平靜",
   "text": "防空洞是以前躲空襲的地方。"
  },
  {
   "who": "c07_park_staff",
   "emotion": "神祕",
   "text": "可是現在，裡面好像變得好大……"
  },
  {
   "who": "agu",
   "emotion": "神祕",
   "text": "咕，一定是怪盜的機關。小心走。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "我幫你拿手電筒！我不怕……一點點怕。"
  }
 ],
 "D_C07_PD_SIGN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "解說牌：這裡是以前躲空襲的地方。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "這座迷宮是遊戲想像放大的。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "真實的防空洞沒有這麼大，不能隨便進去。"
  }
 ],
 "D_C07_PD_RULE": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "說明板：讓燈亮起來的規則——"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "電從電池的「＋」出發，走過電線，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "經過每一盞燈，再回到電池的「－」。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "路上斷一格，電就停住，燈不會亮。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "配電盤前面，可以選一種接法。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "選錯了沒關係，可以再選一次。"
  }
 ],
 "D_C07_PD_RULE_SW": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "說明板：開關扳到「開」，電才能通過。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "扳到「關」，電走到這裡就停住。"
  }
 ],
 "D_C07_PD_A_NOFUSE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "配電盤寫著：缺保險絲。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "電池旁邊有一個空空的插槽。"
  },
  {
   "who": "agu",
   "emotion": "神祕",
   "text": "咕，保險絲會在哪裡呢？"
  }
 ],
 "D_C07_PD_FUSE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "滋滋號停了，箱門「喀」地打開。"
  },
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "得到「保險絲」！"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "配電盤的空插槽，剛好放得進去！"
  }
 ],
 "D_C07_PD_A_FUSE_IN": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "保險絲插好了，配電盤亮起小燈。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "我來照燈！你慢慢想。"
  }
 ],
 "D_C07_PD_A_OK": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "叮！電繞了一圈，門燈亮了。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "燈亮了！可是門還沒開耶。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，門旁邊還有一個數字轉盤。"
  }
 ],
 "D_C07_PD_B_OK": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "叮！門燈亮了，鐵門慢慢打開。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "{name}，這次有開關也難不倒你！"
  }
 ],
 "D_C07_PD_C_OK": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "叮！叮！左右兩盞門燈一起亮了。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "大鐵門「轟隆隆」地打開。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "我照燈，你接線，我們好厲害！"
  }
 ],
 "D_C07_PD_DONE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "配電盤的燈亮著，電一直在繞圈圈。"
  }
 ],
 "D_C07_PD_BULB_RULE": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "說明板：這 4 條通道的燈泡架，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "要放一樣多的燈泡。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "轉盤轉到「每條通道放幾顆」，門才會開。"
  }
 ],
 "D_C07_PD_BULB_BOX": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "木箱上的標籤寫著：燈泡 24 顆。"
  }
 ],
 "D_C07_PD_BULB_RACK": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "一個空空的燈泡架。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，這條通道也有一個。"
  }
 ],
 "D_C07_PD_BULB_DIAL": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "一個 0 到 9 的數字轉盤。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "要轉到幾呢？"
  }
 ],
 "D_C07_PD_BULB_NG": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "轉盤「喀」了一聲，門沒有動。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，再算算看，慢慢來。"
  }
 ],
 "D_C07_PD_BULB_OK_WAIT": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "轉盤「叮」一聲卡住了。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，門燈還沒亮，再看看配電盤。"
  }
 ],
 "D_C07_PD_STAIR_OPEN": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "門燈亮了，轉盤也對了，鐵門打開！"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "每條通道一樣多，好公平！"
  }
 ],
 "D_C07_PD_ICE_RULE": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "說明板：冰碰到熱，會融化成水。"
  }
 ],
 "D_C07_PD_ICE_LOCK": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "拉桿被一大塊冰凍住了，拉不動。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，冰好硬，要找熱熱的東西。"
  }
 ],
 "D_C07_PD_ICE_POT": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "桌上有一個保溫壺，摸起來溫溫的。"
  },
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "得到「溫溫的水」！"
  }
 ],
 "D_C07_PD_ICE_OK": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "溫水倒在冰上，冰慢慢變小……"
  },
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "冰融化成水，流進排水溝了！"
  },
  {
   "who": "hero",
   "emotion": "開心",
   "text": "拉桿能拉了！"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "跟咖啡店的冰塊一樣，遇熱就融化！"
  }
 ],
 "D_C07_PD_MARK_STORE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "牆上的漆字：倉庫→。地上有木箱拖過的痕跡。"
  }
 ],
 "D_C07_PD_MARK_POWER": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "牆上的漆字：配電間→。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "這邊的電線變粗了，還貼著黃色閃電。"
  }
 ],
 "D_C07_PD_MARK_STAIR": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "牆上的漆字：階梯↑。"
  }
 ],
 "D_C07_PD_MARK_OLDROOM": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "牆上的漆字：舊機房↓。"
  }
 ],
 "D_C07_PD_MARK_WIRE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "牆上的漆字：電線倉↑。"
  }
 ],
 "D_C07_PD_MARK_DRIP": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "地上有一點一點的水滴痕，摸起來溫溫的。"
  }
 ],
 "D_C07_PD_MARK_FROST": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "牆上結了一層霜，呼出來的氣變白了。"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "好冷！這邊有冰箱嗎？"
  }
 ],
 "D_C07_PD_CRACK": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "牆上有一道裂縫……推推看？"
  }
 ],
 "D_C07_PD_FROSTWALL": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "這面牆的霜花特別多……推推看？"
  }
 ],
 "D_C07_PD_SWITCH_WIN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "啪啪號卡在「開」，牆上的大電路圖亮了。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "圖上畫著一圈繞著外邊走的路線。"
  },
  {
   "who": "agu",
   "emotion": "神祕",
   "text": "咕，最後那扇大門，可以參考這張圖。"
  }
 ],
 "D_C07_PD_MAP": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "大電路圖：電沿著外邊繞一大圈。"
  }
 ],
 "D_C07_PD_MAP_DARK": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "牆上有一張暗暗的圖，看不清楚。"
  }
 ],
 "D_C07_PD_END": [
  {
   "who": "hero",
   "emotion": "驚訝",
   "text": "裡面有一張工作檯，堆滿齒輪！"
  },
  {
   "who": "agu",
   "emotion": "神祕",
   "text": "咕，這是一條鐵皮大魚的藍圖。"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "鮪魚！拍賣場那個人盯著看的！"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "還有紙條：今晚，老城門前見。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "工作檯後面有扇鐵門，可以從裡面拉開。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，拉開它，下次就不用繞路了。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，晚上公園有巡守隊叔叔，去問問。"
  }
 ],
 "D_C07_PD_BACKDOOR": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "「嘎——」鐵門打開，外面是公園的風。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "以後從公園的維修小門，就能直接進來。"
  }
 ],
 "D_C07_PSTAFF_IDLE": [
  {
   "who": "c07_park_staff",
   "emotion": "平靜",
   "text": "公園裡的老城門，要好好愛護喔。"
  }
 ],
 "D_C07_PSTAFF_IDLE_END": [
  {
   "who": "c07_park_staff",
   "emotion": "開心",
   "text": "防空洞安靜了，謝謝你們！"
  }
 ],
 "D_C07_M6A": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "天黑了，公園的路燈一盞一盞亮起來。"
  },
  {
   "who": "c07_patrol",
   "emotion": "擔心",
   "text": "小朋友，這麼晚還在公園？"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "叔叔，老城門那邊有人嗎？"
  },
  {
   "who": "c07_patrol",
   "emotion": "驚訝",
   "text": "有！一個人披著花布，在城門前轉圈。"
  },
  {
   "who": "c07_patrol",
   "emotion": "平靜",
   "text": "圍欄我移開了。記得，不要爬城門喔。"
  },
  {
   "who": "agu",
   "emotion": "開心",
   "text": "咕！出發！"
  }
 ],
 "D_C07_M6B": [
  {
   "who": "c07_hall_staff",
   "emotion": "開心",
   "text": "冬夏冠！真的回來了！"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "盒子上貼著他寫的字："
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「冬帽在上、夏帽在下，不要壓到。」"
  },
  {
   "who": "c07_hall_staff",
   "emotion": "平靜",
   "text": "他倒是放得很仔細。"
  },
  {
   "who": "c07_conservator",
   "emotion": "平靜",
   "text": "我戴上手套，把它們放回櫃子。"
  },
  {
   "who": "c07_hall_staff",
   "emotion": "開心",
   "text": "我們會好好保管，讓大家都看得到。"
  },
  {
   "who": "director",
   "emotion": "開心",
   "text": "{name}，第 7 枚文物守護章！"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "預告卡我來念，寫進筆記！"
  }
 ],
 "D_C07_PATROL_IDLE": [
  {
   "who": "c07_patrol",
   "emotion": "平靜",
   "text": "白天巡公園，晚上也巡公園。"
  }
 ],
 "D_C07_PATROL_IDLE_END": [
  {
   "who": "c07_patrol",
   "emotion": "開心",
   "text": "那個花布俠跑得好快，下次換我追！"
  }
 ],
 "D_C07_NIGHT_IDLE": [
  {
   "who": "c07_night_staff",
   "emotion": "平靜",
   "text": "城門是老古蹟，不可以爬上去喔。"
  }
 ],
 "D_C07_P03_AFTER": [
  {
   "who": "c07_night_staff",
   "emotion": "開心",
   "text": "晚上的城門很安靜，慢慢看。"
  }
 ],
 "D_C07_S1A": [
  {
   "who": "c07_dye_aunt",
   "emotion": "開心",
   "text": "來看藍染！布泡一泡，就變藍了。"
  },
  {
   "who": "c07_dye_aunt",
   "emotion": "平靜",
   "text": "以前客家人常穿深藍色的藍衫。"
  },
  {
   "who": "c07_dye_aunt",
   "emotion": "平靜",
   "text": "大紅花的台灣花布，閩客都用。"
  },
  {
   "who": "c07_dye_aunt",
   "emotion": "平靜",
   "text": "做被子、做包袱，是大家的回憶。"
  },
  {
   "who": "c07_dye_aunt",
   "emotion": "開心",
   "text": "考考你，衣服的故事你懂多少？"
  }
 ],
 "D_C07_S1B": [
  {
   "who": "c07_dye_aunt",
   "emotion": "開心",
   "text": "很棒！不同的人，穿不同的衣服。"
  },
  {
   "who": "c07_dye_aunt",
   "emotion": "平靜",
   "text": "每一種衣服，都有它的故事。"
  }
 ],
 "D_C07_DYE_IDLE": [
  {
   "who": "c07_dye_aunt",
   "emotion": "平靜",
   "text": "手染久了，指甲都變藍色囉。"
  }
 ],
 "D_C07_DYE_IDLE_END": [
  {
   "who": "c07_dye_aunt",
   "emotion": "開心",
   "text": "花布俠？下次請他來學藍染！"
  }
 ],
 "D_C07_S2A": [
  {
   "who": "c07_wax_aunt",
   "emotion": "開心",
   "text": "蓮霧熟了！紅紅的，像小鈴鐺。"
  },
  {
   "who": "c07_wax_aunt",
   "emotion": "擔心",
   "text": "可是要平分裝箱，我算得好慢。"
  },
  {
   "who": "c07_wax_aunt",
   "emotion": "平靜",
   "text": "幫我算一箱裝幾顆，剩下幾顆？"
  }
 ],
 "D_C07_S2B": [
  {
   "who": "c07_wax_aunt",
   "emotion": "開心",
   "text": "算好了！每箱一樣多，真公平。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "剩下的那幾顆……可以吃嗎？"
  },
  {
   "who": "c07_wax_aunt",
   "emotion": "開心",
   "text": "哈哈，給你們嚐一顆就好！"
  }
 ],
 "D_C07_WAX_IDLE": [
  {
   "who": "c07_wax_aunt",
   "emotion": "平靜",
   "text": "佳冬靠海，我們家種蓮霧。"
  }
 ],
 "D_C07_WAX_IDLE_END": [
  {
   "who": "c07_wax_aunt",
   "emotion": "開心",
   "text": "帽子找回來啦？吃顆蓮霧慶祝！"
  }
 ],
 "D_C07_S3A": [
  {
   "who": "c07_backpacker",
   "emotion": "開心",
   "text": "Hi! 我在大樹下野餐！"
  },
  {
   "who": "c07_backpacker",
   "emotion": "平靜",
   "text": "我想請你們吃東西，用英文問。"
  },
  {
   "who": "c07_backpacker",
   "emotion": "開心",
   "text": "Do you want some pizza?"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "要怎麼回答啊？{name}，交給你！"
  }
 ],
 "D_C07_S3B": [
  {
   "who": "c07_backpacker",
   "emotion": "開心",
   "text": "Yes, I do! 說得很好！"
  },
  {
   "who": "c07_backpacker",
   "emotion": "平靜",
   "text": "Thank you! 一起吃吧！"
  }
 ],
 "D_C07_PACKER_IDLE": [
  {
   "who": "c07_backpacker",
   "emotion": "開心",
   "text": "老房子和大樹，好漂亮！"
  }
 ],
 "D_C07_PACKER_IDLE_END": [
  {
   "who": "c07_backpacker",
   "emotion": "開心",
   "text": "See you! 下一站去哪裡？"
  }
 ],
 "D_C07_S4A": [
  {
   "who": "c07_ice_uncle",
   "emotion": "平靜",
   "text": "喀喀喀！大冰塊打成碎冰囉。"
  },
  {
   "who": "c07_ice_uncle",
   "emotion": "平靜",
   "text": "鋪在魚上，魚才會一直新鮮。"
  },
  {
   "who": "c07_ice_uncle",
   "emotion": "開心",
   "text": "小朋友，冰塊的事你知道多少？"
  }
 ],
 "D_C07_S4B": [
  {
   "who": "c07_ice_uncle",
   "emotion": "開心",
   "text": "厲害！溫度一變，東西就變樣子。"
  },
  {
   "who": "c07_ice_uncle",
   "emotion": "平靜",
   "text": "所以碎冰要一直補，不然會融化。"
  }
 ],
 "D_C07_ICE_IDLE": [
  {
   "who": "c07_ice_uncle",
   "emotion": "平靜",
   "text": "碎冰很冰，不要用手亂摸喔。"
  }
 ],
 "D_C07_ICE_IDLE_END": [
  {
   "who": "c07_ice_uncle",
   "emotion": "開心",
   "text": "鐵皮鮪魚？那種魚不用冰啦！"
  }
 ],
 "D_C07_S5A": [
  {
   "who": "c07_paiwan_sis",
   "emotion": "擔心",
   "text": "啊，我的圖畫卡……"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "姊姊，怎麼了？"
  },
  {
   "who": "c07_paiwan_sis",
   "emotion": "平靜",
   "text": "我給部落小朋友畫了天氣圖畫卡。"
  },
  {
   "who": "c07_paiwan_sis",
   "emotion": "擔心",
   "text": "一陣大雨怪衝過來，卡片被捲走了。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，是嘩啦熱帶雨。打倒它就會掉。"
  }
 ],
 "D_C07_S5B": [
  {
   "who": "c07_paiwan_sis",
   "emotion": "開心",
   "text": "三張都在！masalu！"
  },
  {
   "who": "c07_paiwan_sis",
   "emotion": "平靜",
   "text": "masalu 是排灣族語的「謝謝」。"
  },
  {
   "who": "c07_paiwan_sis",
   "emotion": "平靜",
   "text": "排灣族各地的說法，不太一樣。"
  },
  {
   "who": "hero",
   "emotion": "開心",
   "text": "masalu！我記住了。"
  }
 ],
 "D_C07_PAIWAN_IDLE": [
  {
   "who": "c07_paiwan_sis",
   "emotion": "平靜",
   "text": "這裡是來義，排灣族的家鄉之一。"
  },
  {
   "who": "c07_paiwan_sis",
   "emotion": "平靜",
   "text": "古樓部落有五年一次的五年祭。"
  },
  {
   "who": "c07_paiwan_sis",
   "emotion": "平靜",
   "text": "是很莊重的祭典，想念、感謝祖先。"
  },
  {
   "who": "c07_paiwan_sis",
   "emotion": "平靜",
   "text": "所以我用說的給你們聽就好。"
  }
 ],
 "D_C07_PAIWAN_IDLE_END": [
  {
   "who": "c07_paiwan_sis",
   "emotion": "開心",
   "text": "小朋友很喜歡圖畫卡，masalu！"
  }
 ],
 "D_C07_S6A": [
  {
   "who": "c07_mob_kid",
   "emotion": "擔心",
   "text": "老師說要寫城門日記，我卡住了。"
  },
  {
   "who": "c07_mob_kid",
   "emotion": "平靜",
   "text": "我叫小猴，跟阿猴城一樣喔。"
  },
  {
   "who": "c07_mob_kid",
   "emotion": "平靜",
   "text": "可以幫我挑對的字詞嗎？"
  }
 ],
 "D_C07_S6B": [
  {
   "who": "c07_mob_kid",
   "emotion": "開心",
   "text": "寫好了！老城門是我的好朋友。"
  }
 ],
 "D_C07_KID_IDLE": [
  {
   "who": "c07_mob_kid",
   "emotion": "平靜",
   "text": "城門上的字，我念不出來耶。"
  }
 ],
 "D_C07_KID_IDLE_END": [
  {
   "who": "c07_mob_kid",
   "emotion": "開心",
   "text": "昨晚城門前好熱鬧！我也想看！"
  }
 ],
 "D_C07_S7A": [
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "那艘好漂亮的船，可以借我看嗎？"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，王船是祭典的，誰都不能借，"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "怪盜也不行。在欄杆外看就好。"
  },
  {
   "who": "c07_boat_guide",
   "emotion": "開心",
   "text": "對！站在這裡，就看得很清楚。"
  },
  {
   "who": "c07_boat_guide",
   "emotion": "平靜",
   "text": "這是照王船的樣子做的展示模型。"
  },
  {
   "who": "c07_boat_guide",
   "emotion": "開心",
   "text": "聽完介紹，考考你們好不好？"
  }
 ],
 "D_C07_S7B": [
  {
   "who": "c07_boat_guide",
   "emotion": "開心",
   "text": "答得真好！你們很會聽。"
  },
  {
   "who": "c07_boat_guide",
   "emotion": "平靜",
   "text": "迎王三年一科，是大家一起守護的。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "不用借，看就很滿足了！"
  }
 ],
 "D_C07_BGUIDE_IDLE": [
  {
   "who": "c07_boat_guide",
   "emotion": "平靜",
   "text": "請在欄杆外看，不要摸王船喔。"
  }
 ],
 "D_C07_BGUIDE_IDLE_END": [
  {
   "who": "c07_boat_guide",
   "emotion": "開心",
   "text": "聽說怪盜也沒碰王船，算他懂事。"
  }
 ],
 "D_C07_S8A": [
  {
   "who": "c07_cyclist",
   "emotion": "開心",
   "text": "我們要騎單車，把六堆繞一圈！"
  },
  {
   "who": "c07_cyclist",
   "emotion": "擔心",
   "text": "路程要平分成幾天，水也要分。"
  },
  {
   "who": "c07_cyclist",
   "emotion": "平靜",
   "text": "小朋友，幫阿伯算一算？"
  }
 ],
 "D_C07_S8B": [
  {
   "who": "c07_cyclist",
   "emotion": "開心",
   "text": "每天一樣遠，不會太累，太好了！"
  }
 ],
 "D_C07_CYCLE_IDLE": [
  {
   "who": "c07_cyclist",
   "emotion": "平靜",
   "text": "六堆有好幾個鄉，騎車剛剛好。"
  }
 ],
 "D_C07_CYCLE_IDLE_END": [
  {
   "who": "c07_cyclist",
   "emotion": "開心",
   "text": "下次一起騎！你們騎小台的。"
  }
 ],
 "D_C07_STATION_IDLE": [
  {
   "who": "c07_station_staff",
   "emotion": "平靜",
   "text": "屏東車站出去，就是熱鬧的市區。"
  }
 ],
 "D_C07_STATION_IDLE_END": [
  {
   "who": "c07_station_staff",
   "emotion": "開心",
   "text": "要往下一站了嗎？一路順風！"
  },
  {
   "who": "c07_station_staff",
   "emotion": "平靜",
   "text": "往北的火車，也在這裡坐喔。"
  }
 ],
 "D_C07_GUILD_IDLE": [
  {
   "who": "c07_guild",
   "emotion": "平靜",
   "text": "冒險者公會屏東攤位，歡迎！"
  }
 ],
 "D_C07_GUILD_LOCKED": [
  {
   "who": "c07_guild",
   "emotion": "平靜",
   "text": "再多累積一點經驗，再來找我。"
  }
 ],
 "D_C07_GUILD_DONE": [
  {
   "who": "c07_guild",
   "emotion": "開心",
   "text": "新的職業，新的冒險！加油！"
  }
 ],
 "D_C07_GUILD_IDLE_END": [
  {
   "who": "c07_guild",
   "emotion": "開心",
   "text": "打敗拍拍號的事，公會都知道了！"
  }
 ],
 "D_C07_SNACK_IDLE": [
  {
   "who": "c07_snack",
   "emotion": "開心",
   "text": "屏東的名產，帶一點上路吧！"
  },
  {
   "who": "c07_snack",
   "emotion": "平靜",
   "text": "櫻花蝦煎餅，吃了有力氣喔。"
  }
 ],
 "D_C07_VGUIDE_IDLE": [
  {
   "who": "c07_village_guide",
   "emotion": "平靜",
   "text": "這些日式老房子，以前是軍人家庭住的。"
  },
  {
   "who": "c07_village_guide",
   "emotion": "平靜",
   "text": "現在整理好，變成大家散步的地方。"
  }
 ],
 "D_C07_VGUIDE_IDLE_END": [
  {
   "who": "c07_village_guide",
   "emotion": "開心",
   "text": "老房子也替你們高興喔。"
  }
 ],
 "D_C07_MOB_OFFICE": [
  {
   "who": "c07_mob_office",
   "emotion": "平靜",
   "text": "午休出來走走，屏東的太陽好大。"
  },
  {
   "who": "c07_mob_office",
   "emotion": "開心",
   "text": "勝利星村的樹下，最適合乘涼。"
  }
 ],
 "D_C07_MOB_OFFICE_END": [
  {
   "who": "c07_mob_office",
   "emotion": "開心",
   "text": "聽說小偵探找回帽子了？好棒！"
  }
 ],
 "D_C07_MOB_SCOOTER": [
  {
   "who": "c07_mob_scooter",
   "emotion": "平靜",
   "text": "我是阿財，騎車送貨，屏東每條路都熟。"
  },
  {
   "who": "c07_mob_scooter",
   "emotion": "擔心",
   "text": "今天有個披花布的人，差點擋到我的車。"
  }
 ],
 "D_C07_MOB_SCOOTER_END": [
  {
   "who": "c07_mob_scooter",
   "emotion": "開心",
   "text": "花布俠被你們趕跑啦？路上順多了！"
  },
  {
   "who": "c07_mob_scooter",
   "emotion": "平靜",
   "text": "過馬路要看車喔，小偵探。"
  }
 ],
 "D_C07_MOB_GRANDPA": [
  {
   "who": "c07_mob_grandpa",
   "emotion": "平靜",
   "text": "下棋要慢慢想，不要急。"
  }
 ],
 "D_C07_MOB_GRANDPA_END": [
  {
   "who": "c07_mob_grandpa",
   "emotion": "開心",
   "text": "多謝，多謝，你們真厲害。"
  }
 ],
 "D_C07_BUS_LOCKED": [
  {
   "who": "c07_bus_driver",
   "emotion": "平靜",
   "text": "往六堆、東港的客運，今天在保養。"
  },
  {
   "who": "c07_bus_driver",
   "emotion": "開心",
   "text": "往山上的霧臺線倒是可以坐喔。"
  }
 ],
 "D_C07_BUS_IDLE": [
  {
   "who": "c07_bus_driver",
   "emotion": "開心",
   "text": "要去哪裡？屏東、六堆、東港、來義！"
  },
  {
   "who": "c07_bus_driver",
   "emotion": "平靜",
   "text": "山上的霧臺線，也可以坐喔。"
  }
 ],
 "D_C07_BUS_IDLE_END": [
  {
   "who": "c07_bus_driver",
   "emotion": "開心",
   "text": "小偵探坐車，司機也開心。"
  }
 ],
 "D_C07_MOB_RUNNER": [
  {
   "who": "c07_mob_runner",
   "emotion": "平靜",
   "text": "繞著公園跑一圈，剛剛好。"
  }
 ],
 "D_C07_MOB_RUNNER_END": [
  {
   "who": "c07_mob_runner",
   "emotion": "開心",
   "text": "聽說城門前有花布俠？我錯過了！"
  }
 ],
 "D_C07_HAKKA_IDLE": [
  {
   "who": "c07_hakka_grandma",
   "emotion": "開心",
   "text": "恁早！客家話的早安喔。"
  },
  {
   "who": "c07_hakka_grandma",
   "emotion": "開心",
   "text": "食飽吂？吃飽了沒，也是問好。"
  }
 ],
 "D_C07_HAKKA_IDLE_END": [
  {
   "who": "c07_hakka_grandma",
   "emotion": "開心",
   "text": "承蒙你！謝謝你們找回帽子。"
  }
 ],
 "D_C07_LIUGEN_IDLE": [
  {
   "who": "c07_temple_uncle",
   "emotion": "平靜",
   "text": "六根庄過年後會作福、拜新丁新枝。"
  },
  {
   "who": "c07_temple_uncle",
   "emotion": "平靜",
   "text": "新丁是男孩，新枝是女孩。"
  },
  {
   "who": "c07_temple_uncle",
   "emotion": "開心",
   "text": "大家一起慶祝村裡多了新寶寶。"
  },
  {
   "who": "c07_temple_uncle",
   "emotion": "平靜",
   "text": "告示牌上有寫，你們可以看看。"
  }
 ],
 "D_C07_LIUGEN_IDLE_END": [
  {
   "who": "c07_temple_uncle",
   "emotion": "開心",
   "text": "你們也是村裡的好孩子囉。"
  }
 ],
 "D_C07_FISHER_IDLE": [
  {
   "who": "c07_fisher",
   "emotion": "平靜",
   "text": "東港的船，天還沒亮就出海。"
  }
 ],
 "D_C07_FISHER_IDLE_END": [
  {
   "who": "c07_fisher",
   "emotion": "開心",
   "text": "鐵皮鮪魚被你們停下來？厲害！"
  }
 ],
 "D_C07_MOB_FAMILY": [
  {
   "who": "c07_mob_tourist",
   "emotion": "開心",
   "text": "東港迎王，三年才一次喔。"
  },
  {
   "who": "c07_mob_tourist",
   "emotion": "平靜",
   "text": "上一次我們站在路邊看遶境，"
  },
  {
   "who": "c07_mob_tourist",
   "emotion": "平靜",
   "text": "就是神明的隊伍在街上繞一圈。"
  },
  {
   "who": "c07_mob_tourist",
   "emotion": "平靜",
   "text": "人好多、好熱鬧，鑼鼓好大聲。"
  },
  {
   "who": "c07_mob_tourist",
   "emotion": "平靜",
   "text": "今天沒有遶境，先來看牌樓。"
  }
 ],
 "D_C07_MOB_FAMILY_END": [
  {
   "who": "c07_mob_tourist",
   "emotion": "開心",
   "text": "下一次迎王，我們再一起來看！"
  }
 ],
 "D_C07_HIKER_IDLE": [
  {
   "who": "c07_hiker",
   "emotion": "平靜",
   "text": "遠遠那座高山，就是大武山。"
  }
 ],
 "D_C07_HIKER_IDLE_END": [
  {
   "who": "c07_hiker",
   "emotion": "開心",
   "text": "今天天氣好，山看得好清楚。"
  }
 ],
 "D_C07_INN_IDLE": [
  {
   "who": "c07_inn",
   "emotion": "平靜",
   "text": "陳館長交代過了，好好休息喔。"
  }
 ],
 "D_C07_INN_IDLE_END": [
  {
   "who": "c07_inn",
   "emotion": "開心",
   "text": "辛苦了！今晚睡個好覺。"
  }
 ],
 "D_C07_SHOP_IDLE": [
  {
   "who": "c07_shop",
   "emotion": "開心",
   "text": "藥草、道具，冒險用的都有！"
  }
 ],
 "D_C07_SMITH_IDLE": [
  {
   "who": "c07_smith",
   "emotion": "平靜",
   "text": "南部太陽大，裝備要選透氣的。"
  }
 ],
 "D_C07_ZHE_1": [
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "屏東好熱！我想吃一大碗剉冰！"
  }
 ],
 "D_C07_ZHE_2": [
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "官帽也要分冬天夏天，好講究喔。"
  }
 ],
 "D_C07_ZHE_3": [
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "東港的櫻花蝦，打完再去看！"
  }
 ],
 "D_C07_ZHE_4": [
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "他把帽子分上下放，好細心耶。"
  }
 ],
 "D_C07_AGU_PD": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，以前大家在這裡躲空襲，腳步輕一點。"
  }
 ],
 "D_C07_AGU_P05": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，廟和王船都是大家心裡重要的東西。"
  }
 ],
 "D_C07_CARD_NEXT": [
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "大港口、以前叫「打狗」……"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "打狗？那裡的狗很可憐嗎？"
  },
  {
   "who": "hero",
   "emotion": "開心",
   "text": "卡片說，那裡沒有人打狗啦。"
  },
  {
   "who": "agu",
   "emotion": "開心",
   "text": "咕，想不出來可以按「問阿咕」。"
  }
 ],
 "D_C07_PRANK_1": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "寶箱裡跳出一隻發條小猴，噹噹敲小鈸！"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "小猴手上抓著一張藍色卡片。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "是怪盜的冷笑話卡……我念喔。"
  }
 ],
 "D_C07_PRANK_2": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "發條小鮪魚啪地拍了一下尾巴！"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，尾巴下面壓著冷笑話卡。"
  }
 ],
 "D_C07_PRANK_3": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "寶箱冒出一串小燈泡，一閃一閃就停了。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "燈泡下面有冷笑話卡，我念我念！"
  }
 ],
 "D_C07_BOSS_1A": [
  {
   "who": "c07_huabu",
   "emotion": "開心",
   "text": "來者何人！在下客家花布俠！"
  },
  {
   "who": "c07_huabu",
   "emotion": "神祕",
   "text": "這片花布，是我向布莊借來的！"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "花布披風、牡丹花、俠客……"
  },
  {
   "who": "c07_huabu",
   "emotion": "驚訝",
   "text": "咦？你們怎麼都知道？"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，用學到的東西，一題一題來。"
  }
 ],
 "D_C07_BOSS_1B": [
  {
   "who": "c07_huabu",
   "emotion": "生氣",
   "text": "看我的花布披風，轉——！"
  },
  {
   "who": "hero",
   "emotion": "驚訝",
   "text": "等一下！那些牡丹花……"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "靠近一看，是一隻一隻小海鷗排的！"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "跟借條上的海鷗一模一樣！"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "花布一掀，藍色斗篷飄起來。"
  },
  {
   "who": "kaito",
   "emotion": "開心",
   "text": "沒錯！我就是怪盜夜光鷗！"
  },
  {
   "who": "kaito",
   "emotion": "生氣",
   "text": "不准笑！海鷗牡丹是我的設計！"
  },
  {
   "who": "kaito",
   "emotion": "開心",
   "text": "出來吧，發條鮪魚拍拍號！"
  },
  {
   "who": "paipai",
   "emotion": "生氣",
   "text": "（喀啦喀啦——啪！啪！）"
  },
  {
   "who": "agu",
   "emotion": "驚訝",
   "text": "咕！尾巴甩過來了，小心！"
  }
 ],
 "D_C07_BOSS_2_WIN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "拍拍號的尾巴拍了最後一下，停下來了。"
  },
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "花布被尾巴拍起來，「啪」地蓋住怪盜的頭！"
  },
  {
   "who": "kaito",
   "emotion": "驚訝",
   "text": "哇，好黑！看不見路了！"
  },
  {
   "who": "kaito",
   "emotion": "生氣",
   "text": "我、我是故意蒙眼的！這是特訓！"
  },
  {
   "who": "kaito",
   "emotion": "平靜",
   "text": "冬夏冠在帽盒裡，一頂都沒壓到。"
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
 "D_C07_BOSS_ESCAPE": [
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "帽盒在城門邊，蓋得好好的。"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "盒子上貼著他寫的字！"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，快送回六堆園區給林姊姊。"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "預告卡我先收著，回去再念。"
  }
 ],
 "D_C07_HINT_M1_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，去六堆園區的館裡，找林姊姊說話。"
  }
 ],
 "D_C07_HINT_M1_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，想想冬天和夏天，你自己穿什麼。"
  }
 ],
 "D_C07_HINT_M2_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，拍賣場附近，還有沒找過的角落。"
  }
 ],
 "D_C07_HINT_M2_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，找地上亮亮的地方，按 Ⓐ 撿起來。"
  }
 ],
 "D_C07_HINT_M2O_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，從最貴的，排到最便宜的。"
  }
 ],
 "D_C07_HINT_M2O_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，先數位數；位數一樣，再比最大的位。"
  }
 ],
 "D_C07_HINT_M3_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，去勝利星村的咖啡店，找店員說話。"
  }
 ],
 "D_C07_HINT_M3_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，想想冰棒拿到太陽下，會怎麼樣？"
  }
 ],
 "D_C07_HINT_M4_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，線索到齊了，去跟阿哲一起推理。"
  }
 ],
 "D_C07_HINT_M4_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，四個身分裡，哪一個三條線索都對得上？"
  }
 ],
 "D_C07_HINT_M5_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，防空洞裡，還有機關沒解開。"
  }
 ],
 "D_C07_HINT_M5_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，打開偵探筆記，看看現在要做哪一步。"
  }
 ],
 "D_C07_HINT_FUSE_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，配電盤說缺一個保險絲。"
  }
 ],
 "D_C07_HINT_FUSE_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，跟著變粗的電線去配電間，打倒那個機關。"
  }
 ],
 "D_C07_HINT_PDA_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，旁邊的說明板，再讀一次。"
  }
 ],
 "D_C07_HINT_PDA_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，電從「＋」出發，最後要回到哪裡？"
  }
 ],
 "D_C07_HINT_PDB_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，電線都接好了嗎？開關是開還是關？"
  }
 ],
 "D_C07_HINT_PDC_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，大門有兩盞燈，兩盞都要亮。"
  }
 ],
 "D_C07_HINT_PDB_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，電線斷一格，電就過不去。"
  }
 ],
 "D_C07_HINT_PDC_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，兩盞燈都要經過。牆上的大圖畫了一圈路線。"
  }
 ],
 "D_C07_HINT_PDC_DARK": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，旁邊那張暗暗的圖，怎樣才會亮？"
  }
 ],
 "D_C07_HINT_BULB_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，倉庫的箱子上，寫著有幾顆燈泡。"
  }
 ],
 "D_C07_HINT_BULB_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，24 顆平分給 4 條通道，每條幾顆？"
  }
 ],
 "D_C07_HINT_ICE_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，說明板說：冰碰到熱會融化。"
  }
 ],
 "D_C07_HINT_ICE_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，地上溫溫的水滴痕，是從哪裡來的？"
  }
 ],
 "D_C07_HINT_M6_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，紙條說：今晚，老城門前見。"
  }
 ],
 "D_C07_HINT_M6_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，圍欄移開了，走夜間步道到城門前。"
  }
 ],
 "D_C07_HINT_M6B_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，帽盒要送回它的家。"
  }
 ],
 "D_C07_HINT_M6B_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，去六堆園區的館裡，把帽盒交給林姊姊。"
  }
 ],
 "D_C07_HINT_S5_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，嘩啦熱帶雨捲走了圖畫卡，它在來義。"
  }
 ],
 "D_C07_HINT_S5_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，去溪邊步道打倒它，找齊 3 張再回去找姊姊。"
  }
 ],
 "D_C07_HINT_CARD_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，有大港口的城市，南部有哪一個？"
  }
 ],
 "D_C07_HINT_CARD_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，南部的大港口城市，第二個字是英雄的雄。"
  }
 ],
 "D_C07_X_PAGE_DONE": [
  {
   "who": "narrator",
   "text": "這裡的繪本頁，已經撿起來了。"
  }
 ],
 "D_C07_X_RKSIGN_ASK": [
  {
   "who": "narrator",
   "text": "「回老家步道」的路牌倒在地上。"
  }
 ],
 "D_C07_X_RKSIGN_DONE": [
  {
   "who": "narrator",
   "text": "路牌站好了，箭頭指著回公車站的路。"
  }
 ],
 "D_C07_X_BOARD": [
  {
   "who": "narrator",
   "text": "拍賣場的大黑板，上面有 5 個空位。"
  }
 ],
 "D_C07_X_PRINT_LEOPARD": [
  {
   "who": "narrator",
   "text": "石板上刻著腳印："
  },
  {
   "who": "narrator",
   "text": "圓圓的，四個腳趾，沒有爪印。"
  }
 ],
 "D_C07_X_PRINT_HOOF": [
  {
   "who": "narrator",
   "text": "石板上刻著腳印：中間分開，像兩片葉子。"
  }
 ],
 "D_C07_X_EAGLE": [
  {
   "who": "narrator",
   "text": "叮鈴！天上傳來老鷹的叫聲。"
  },
  {
   "who": "narrator",
   "text": "地上的影子，往右邊的路飛過去了。"
  }
 ],
 "D_C07_X_REST_AGAIN": [
  {
   "who": "narrator",
   "text": "平石上有一個趴著的形狀，"
  },
  {
   "who": "narrator",
   "text": "旁邊是雲豹的腳印。"
  }
 ],
 "D_C07_X_RAIL": [
  {
   "who": "narrator",
   "text": "觀景台的木頭欄杆。只在這裡看，不往下走。"
  }
 ],
 "D_C07_X_FEATHERS4": [
  {
   "who": "narrator",
   "text": "四根羽毛排成一排：1、2、3、4。"
  }
 ],
 "D_C07_X_RK_GATE": [
  {
   "who": "narrator",
   "text": "觀景台的小門關著，現在打不開。"
  }
 ],
 "D_C07_X_BACKDOOR_LOCKED": [
  {
   "who": "narrator",
   "text": "鐵門卡得緊緊的，現在拉不動。"
  }
 ],
 "D_C07_X_BENCH": [
  {
   "who": "narrator",
   "text": "工作檯上放著藍圖、紙條和好多齒輪。"
  }
 ],
 "D_C07_X_HIDDEN_PI3": [
  {
   "who": "narrator",
   "text": "老照片框後面，夾著一張小卡片。"
  },
  {
   "who": "narrator",
   "text": "【六堆是什麼意思】"
  },
  {
   "who": "narrator",
   "text": "三百多年前，客家人自己組隊，保衛家園。"
  },
  {
   "who": "narrator",
   "text": "分成前、後、左、右、中、先鋒六堆。"
  },
  {
   "who": "narrator",
   "text": "現在，高雄、屏東一帶的客家庄合稱六堆。"
  }
 ],
 "D_C07_X_TEACHER_GO": [
  {
   "who": "c07_school_teacher",
   "text": "好，我陪你走到入口。"
  }
 ],
 "D_C07_X_BOARD_DONE": [
  {
   "who": "narrator",
   "text": "黑板上的價錢，從最貴排到最便宜。"
  }
 ],
 "D_C07_HINT_M2R_1": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，黑板排好了，告訴阿廷吧。"
  }
 ],
 "D_C07_HINT_M2R_2": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，阿廷在東港的拍賣場。"
  }
 ],
 "D_C07_HINT_M4C1_1": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，愛聊天的店員，常看到路過的人。"
  }
 ],
 "D_C07_HINT_M4C1_2": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，去勝利星村的咖啡店，找店員說話。"
  }
 ],
 "D_C07_HINT_SWITCH_1": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，啪啪號守在大鐵門旁邊的房間。"
  }
 ],
 "D_C07_HINT_SWITCH_2": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，先補好體力，再走過去挑戰它。"
  }
 ],
 "D_C07_HINT_CAVEEND_1": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，兩盞門燈都亮了，大鐵門打開了。"
  }
 ],
 "D_C07_HINT_CAVEEND_2": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，走進大鐵門，看看後面有什麼。"
  }
 ],
 "D_C07_HINT_HATBOX_1": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，拍拍號不動了，帽盒就在附近。"
  }
 ],
 "D_C07_HINT_HATBOX_2": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，走到城門邊看看。"
  }
 ],
 "D_C07_HINT_S9R_1": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，5 塊路牌都站好了。"
  }
 ],
 "D_C07_HINT_S9R_2": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，回石板屋民宿，告訴阿伯。"
  }
 ],
 "D_C07_HINT_S10R_1": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，4 頁繪本都找齊了。"
  }
 ],
 "D_C07_HINT_S10R_2": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，回來義的廣場，交給小羽。"
  }
 ],
 "D_C07_HINT_SIDE_1": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，再跟請我們幫忙的人說一次話。"
  }
 ],
 "D_C07_HINT_SIDE_2": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，打開偵探筆記的委託頁，看看要找誰。"
  }
 ],
 "D_C07_LOCK_RK1_SHORTCUT": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "這條近路，還不能從這裡上去。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，先跟著雲豹的腳印，從山上那邊走。"
  }
 ],
 "D_C07_STATION_IDLE_M0": [
  {
   "who": "c07_station_staff",
   "emotion": "平靜",
   "text": "林姊姊在六堆園區的展館等你們。"
  },
  {
   "who": "c07_station_staff",
   "emotion": "平靜",
   "text": "跟著「往內埔・六堆」的路牌走就到了。"
  }
 ],
 "D_C07_TING_WAIT": [
  {
   "who": "c07_auctioneer",
   "emotion": "擔心",
   "text": "還沒找齊……地上亮亮的就是。"
  },
  {
   "who": "c07_auctioneer",
   "emotion": "平靜",
   "text": "撿到 5 張，再回黑板這裡找我。"
  }
 ],
 "D_C07_TING_IDLE_MID": [
  {
   "who": "c07_auctioneer",
   "emotion": "開心",
   "text": "拍賣很順利！謝謝你們。"
  },
  {
   "who": "c07_auctioneer",
   "emotion": "平靜",
   "text": "那個披花布的人，一直盯著鮪魚看。"
  }
 ],
 "D_C07_CAFE_IDLE_MID": [
  {
   "who": "c07_cafe_clerk",
   "emotion": "平靜",
   "text": "那位客人披著大紅大花的布當披風。"
  },
  {
   "who": "c07_cafe_clerk",
   "emotion": "平靜",
   "text": "六堆園區和佳冬，也有人看過他。"
  }
 ],
 "D_C07_LGUIDE_IDLE": [
  {
   "who": "c07_liudui_guide",
   "emotion": "開心",
   "text": "歡迎來六堆園區！草地很大，慢慢逛。"
  }
 ],
 "D_C07_LGUIDE_IDLE_MID": [
  {
   "who": "c07_liudui_guide",
   "emotion": "平靜",
   "text": "那塊花布上，是一朵一朵大大的牡丹花。"
  }
 ],
 "D_C07_XIAO_IDLE": [
  {
   "who": "c07_xiao_uncle",
   "emotion": "平靜",
   "text": "這是蕭家的老房子，很大吧？"
  },
  {
   "who": "c07_xiao_uncle",
   "emotion": "平靜",
   "text": "裡面有人住，我們在門口看就好。"
  }
 ],
 "D_C07_XIAO_IDLE_MID": [
  {
   "who": "c07_xiao_uncle",
   "emotion": "平靜",
   "text": "那個年輕人說，他是行俠仗義的俠客。"
  }
 ],
 "D_C07_M4_START": [
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "我們來整理偵探筆記！"
  },
  {
   "who": "classmate",
   "emotion": "擔心",
   "text": "咦，線索還沒到齊耶。"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "六堆園區的導覽員姊姊、蕭宅前的阿伯，問過了嗎？"
  }
 ],
 "D_C07_M4_WAIT": [
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "還差線索喔，筆記上有寫要問誰。"
  }
 ],
 "D_C07_PSTAFF_WAIT": [
  {
   "who": "c07_park_staff",
   "emotion": "平靜",
   "text": "裡面沒有地圖，看牆上的漆字箭頭。"
  },
  {
   "who": "c07_park_staff",
   "emotion": "平靜",
   "text": "累了，就回入口的休息點。"
  }
 ],
 "D_C07_ELITE_A": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "配電箱突然打開門，滋滋滋冒出火花！"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，是滋滋號！它的箱子裡好像有東西。"
  }
 ],
 "D_C07_PD_STAIR_LOCKED": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "鐵門關著，門上的小燈暗暗的。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，門燈和旁邊的轉盤，好像都有關係。"
  }
 ],
 "D_C07_PD_EASTDOOR_LOCKED": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "鐵門關著，門上的小燈沒有亮。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，旁邊的配電盤，接通了嗎？"
  }
 ],
 "D_C07_MINIBOSS_A": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "牆邊的大開關跳了起來：啪！啪！"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，是啪啪號！牆上的圖被它擋住了。"
  }
 ],
 "D_C07_PD_BIGDOOR_LOCKED": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "大鐵門左右各有一盞燈，都暗暗的。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，兩盞燈都要亮，門才會開。"
  }
 ],
 "D_C07_P02_SERVICE_LOCKED": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "小鐵門從裡面鎖住了，打不開。"
  }
 ],
 "D_C07_PATROL_M6WAIT": [
  {
   "who": "c07_patrol",
   "emotion": "平靜",
   "text": "城門前的步道，圍欄已經移開了。"
  },
  {
   "who": "c07_patrol",
   "emotion": "平靜",
   "text": "我在這裡等你們，小心喔。"
  }
 ],
 "D_C07_P02_FENCE_LOCKED": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "圍欄上寫著：公園整理中。"
  }
 ],
 "D_C07_BOSS_1_RETRY": [
  {
   "who": "c07_huabu",
   "emotion": "開心",
   "text": "哈哈！在下的花布，還沒被看穿！"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，多答對幾題，才看得清楚。再試一次！"
  }
 ],
 "D_C07_CARD_TEXT": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「下一座城市有大港口，」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「很久以前的名字叫『打狗』。」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「別擔心，那裡沒有人打狗。」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「附註：花布是我自己蓋上去的，帥。」"
  }
 ],
 "D_C07_S5_WAIT": [
  {
   "who": "c07_paiwan_sis",
   "emotion": "平靜",
   "text": "卡片還有幾張被捲在外面。"
  },
  {
   "who": "c07_paiwan_sis",
   "emotion": "平靜",
   "text": "大雨怪常在溪邊步道跑來跑去。"
  }
 ],
 "D_C07_BUS_WUTAI_LOCK": [
  {
   "who": "c07_bus_driver",
   "emotion": "平靜",
   "text": "霧臺線今天還沒排班喔。先到六堆園區看看吧。"
  }
 ],
 "D_C07_P05_BOARD_EVENT": [
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "照片上的船好漂亮！可以借我看嗎？"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，王船是祭典的，誰都不能借。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "王船文化館有展示的船，可以去看看。"
  }
 ],
 "D_C07_HINT_M1_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，想想冬天和夏天，你自己穿什麼。"
  }
 ],
 "D_C07_HINT_M2_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，走到亮亮的地方，按 Ⓐ 撿起來。"
  }
 ],
 "D_C07_HINT_M2O_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，一次比兩張，大的放上面。"
  }
 ],
 "D_C07_HINT_M3_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，想想冰棒拿到太陽下，會怎麼樣？"
  }
 ],
 "D_C07_HINT_M4C2_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，還不知道花布上的花長什麼樣子。"
  }
 ],
 "D_C07_HINT_M4C2_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，去六堆園區的大草地，找導覽員姊姊說話。"
  }
 ],
 "D_C07_HINT_M4C2_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，去園區的大草地，找導覽員姊姊說話。"
  }
 ],
 "D_C07_HINT_M4C3_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，還不知道他說自己是什麼人。"
  }
 ],
 "D_C07_HINT_M4C3_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，去佳冬蕭宅的門口，找阿伯說話。"
  }
 ],
 "D_C07_HINT_M4C3_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，到蕭家老房子的門口，找阿伯說話。"
  }
 ],
 "D_C07_HINT_M4_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，每個身分都拿三條線索比一比。"
  }
 ],
 "D_C07_HINT_M5_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，接下委託後，從鐵柵門進防空洞。"
  }
 ],
 "D_C07_HINT_FUSE_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，配電間裡的機關，打倒它看看。"
  }
 ],
 "D_C07_HINT_M6_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，圍欄移開後，走夜間步道到城門前。"
  }
 ],
 "D_C07_HINT_M6R_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，花布俠的花布，要答對才看得清楚。"
  }
 ],
 "D_C07_HINT_M6R_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，答錯的題目，阿咕的提示可以幫忙。"
  }
 ],
 "D_C07_HINT_S5_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，在溪邊步道打倒它，卡片就會掉。"
  }
 ],
 "D_C07_HINT_S9_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，路牌倒在回老家步道上。"
  }
 ],
 "D_C07_HINT_S9_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，看到倒下的路牌，按 Ⓐ 插回去。"
  }
 ],
 "D_C07_HINT_S9_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，看到倒下的路牌，按 Ⓐ 插回去。"
  }
 ],
 "D_C07_HINT_S10_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，繪本頁被吹進來義的山林獵徑。"
  }
 ],
 "D_C07_HINT_S10_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，跟著羽毛走，地上的紙頁按 Ⓐ 撿。"
  }
 ],
 "D_C07_HINT_S10_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，跟著羽毛走，地上的紙頁按 Ⓐ 撿。"
  }
 ],
 "D_C07_HINT_SIDE": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，對方說的話裡，就有線索喔。"
  }
 ],
 "D_C07_DRAFT_NOTE_PI3_16_9_END": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "展示櫃裡，冬夏冠回來了。"
  }
 ],
 "D_C07_HIDDEN_P01": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "老樹林後面，有一塊小小的空地！"
  }
 ],
 "D_C07_HIDDEN_P02": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "樹叢裡的小縫後面，藏著一塊空地。"
  }
 ],
 "D_C07_HIDDEN_P03": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "樹叢後面黑黑的……有東西在發亮！"
  }
 ],
 "D_C07_HIDDEN_P04": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "果園旁邊的小空地，風吹得好舒服。"
  }
 ],
 "D_C07_HIDDEN_P05": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "林投叢後面，有一小片沙地。"
  }
 ],
 "D_C07_HIDDEN_P06": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "大石頭旁邊的縫，可以鑽過去！"
  }
 ],
 "D_C07_HIDDEN_PD1": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "裂縫後面，是一間小小的房間。"
  }
 ],
 "D_C07_HIDDEN_PD2": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "霜花牆後面，藏著一間小房間。"
  }
 ],
 "D_C07_HIDDEN_PI1": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "拖鞋架後面，夾著一張小卡片。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【最南的縣】"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "台灣本島最南邊的縣，就是屏東縣。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "預告卡說的「最南的縣」，就是這裡。"
  }
 ],
 "D_C07_HIDDEN_PI2": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "倉庫門後的角落，有一張小卡片。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【櫻花蝦】"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "東港的櫻花蝦小小的，顏色像櫻花。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "日本和台灣的海裡有，東港外海抓得到很多。"
  }
 ],
 "D_C07_HIDDEN_PI3": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "老照片框後面，夾著一張小卡片。"
  }
 ],
 "D_C07_HIDDEN_PI4": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "老照片框後面，夾著一張小卡片。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【王船是誰造的】"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "1973 年王船改成木造，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "東港和小琉球的造船師傅一起參與。"
  }
 ],
 "D_C07_CARD_P01_AHAU": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【阿猴是誰？】"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "屏東以前叫「阿猴」，也寫成「阿緱」。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "屏東公園裡，還留著一座阿緱城的城門。"
  }
 ],
 "D_C07_CARD_P01_VIP": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【勝利星村】"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "一排排日式老房子，整理成散步的園區。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "這裡留下的日式軍官宿舍，是全台灣最多的。"
  }
 ],
 "D_C07_CARD_P01_SHOPS": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【老房子新用途】"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "勝利星村的老房子裡，開了書店和咖啡館。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "還有工藝店，每家開門的時間不一樣。"
  }
 ],
 "D_C07_CARD_P02_GATE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【阿猴城門】"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "阿緱城在清朝道光 16 年（1836 年）蓋好。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "現在是縣定古蹟。"
  }
 ],
 "D_C07_CARD_P02_FOURGATES": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【只剩一座門】"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "阿緱城原本有東、西、南、北四座城門。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "現在只留下東門「朝陽門」。"
  }
 ],
 "D_C07_CARD_P02_WALL": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【城牆上的小洞】"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "城門高 3.6 公尺。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "城牆上有一個個小洞，叫做槍孔。"
  }
 ],
 "D_C07_CARD_P03_NIGHT": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【晚上的城門】"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "老城門是縣定古蹟，大家一起保護。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "晚上來看，也不能爬上城牆喔。"
  }
 ],
 "D_C07_CARD_P03_TOGETHER": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【大家一起蓋的城】"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "阿緱城是官府和百姓一起蓋的城，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "叫做「官民合建」。"
  }
 ],
 "D_C07_CARD_P03_PARK": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【公園裡的城門】"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "這座城門在屏東市中華路的屏東公園裡。"
  }
 ],
 "D_C07_CARD_P04_PARK": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【六堆客家文化園區】"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "園區在屏東內埔，大約 30 公頃，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "有大草坪和展館。"
  }
 ],
 "D_C07_CARD_P04_VISIT": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【不用門票的園區】"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "六堆園區不收門票，星期二休園。"
  }
 ],
 "D_C07_CARD_P04_WANJIN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【萬金聖母聖殿】"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "正面有兩座塔的天主教堂，1870 年蓋好，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "是縣定古蹟；1984 年被封為「聖殿」。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "這裡只遠遠看，不打擾教堂的活動。"
  }
 ],
 "D_C07_CARD_P05_DONGLONG": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【東隆宮】"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "東隆宮主要祭拜溫府千歲，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "是三年一科東港迎王平安祭典的主廟。"
  }
 ],
 "D_C07_CARD_P05_YINGWANG": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【東港迎王平安祭典】"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "逢丑、辰、未、戌年舉行，三年一次，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "是登錄的重要民俗。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "最後一天送王船，在海邊把王船燒化。"
  }
 ],
 "D_C07_CARD_P05_BOAT": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【王船怎麼做？】"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "以前的王船用竹子和紙做，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "1973 年起改用木頭做成大船。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "王船是祭典的，大家只遠遠欣賞。"
  }
 ],
 "D_C07_CARD_P05_MUSEUM": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【屏東縣王船文化館】"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "王船文化館在東港鎮船頭路，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "星期一休館。"
  }
 ],
 "D_C07_CARD_P06_PAIWAN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【排灣族】"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "排灣族住在屏東和臺東，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "北邊從大武山開始，南邊到恆春半島。"
  }
 ],
 "D_C07_CARD_P06_FIVEYEAR": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【五年祭】"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "古樓部落的五年祭，五年舉行一次，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "對象是祖靈和創世神，儀式很莊重。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "是屏東縣政府公告的民俗。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "遊戲裡只用族人的話介紹，不演出祭典。"
  }
 ],
 "D_C07_CARD_P06_SLATE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【石板屋】"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "排灣族傳統的家屋，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "主要用一片片石板蓋成。"
  }
 ],
 "D_C07_CARD_P06_DAWU": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【大武山】"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "遠遠那座高山是大武山，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "排灣族分布的北邊就從這裡開始。"
  }
 ],
 "D_C07_CARD_PI4_BOAT": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【欄杆外看王船】"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "這是照王船樣子做的展示模型。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "以前的王船用竹子和紙做，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "1973 年起改用木頭做。請在欄杆外欣賞。"
  }
 ],
 "D_C07_CARD_PI4_TOOLS": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【木匠的工具】"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "王船是造船師傅一起打造的大木船。"
  }
 ],
 "D_C07_CARD_PI4_FEST": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【三年一科】"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "東港迎王平安祭典三年一科，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "保存者是東港東隆宮。"
  }
 ],
 "D_C07_CARD_PI4_HIDDEN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【王船是誰造的】"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "1973 年王船改成木造，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "東港和小琉球的造船師傅一起參與。"
  }
 ],
 "D_C07_CARD_PI1_HIDDEN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【最南的縣】"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "台灣本島最南邊的縣，就是屏東縣。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "預告卡說的「最南的縣」，就是這裡。"
  }
 ],
 "D_C07_CARD_PI2_HIDDEN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【櫻花蝦】"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "東港的櫻花蝦小小的，顏色像櫻花。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "日本和台灣的海裡有，東港外海抓得到很多。"
  }
 ],
 "D_C07_RELIC_C07": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "屏東江昶榮進士傳世冬夏冠組（冬夏冠）"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "一頂冬天戴、一頂夏天戴的官帽。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "主人是六堆出身的進士江昶榮。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "2025 年被屏東縣政府指定為一般古物。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "天氣和場合不同，戴的帽子就不同。"
  }
 ],
 "D_C07_RELIC_C07_NOTE": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "這是一組官帽：冬天一頂、夏天一頂。"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "主人是六堆出身的進士。"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "天氣不同，帽子就不同，跟我們換外套一樣。"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "附註：我沒有戴，只有看。"
  }
 ],
 "D_C07_PL_KID_LOCK": [
  {
   "who": "c07_book_kid",
   "emotion": "擔心",
   "text": "我的繪本出問題了……"
  },
  {
   "who": "c07_book_kid",
   "emotion": "平靜",
   "text": "可是你們好像在忙別的事？"
  }
 ],
 "D_C07_PL_KID": [
  {
   "who": "c07_book_kid",
   "emotion": "擔心",
   "text": "我的繪本……少了 4 頁。"
  },
  {
   "who": "c07_book_kid",
   "emotion": "擔心",
   "text": "一隻會叫的鐵海鷗，把它們吹進山裡了。"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "鐵海鷗？又是怪盜的發條機關！"
  },
  {
   "who": "c07_book_kid",
   "emotion": "擔心",
   "text": "下個禮拜要在這裡辦發表會耶。"
  },
  {
   "who": "c07_book_kid",
   "emotion": "平靜",
   "text": "畫的是〈孔雀王子〉，姊姊講給我聽的。"
  },
  {
   "who": "c07_book_kid",
   "emotion": "平靜",
   "text": "老師已經先上山找了，在獵徑那邊。"
  }
 ],
 "D_C07_PL_KID_WAIT": [
  {
   "who": "c07_book_kid",
   "emotion": "擔心",
   "text": "老師在山林獵徑，拜託你們了！"
  },
  {
   "who": "c07_book_kid",
   "emotion": "平靜",
   "text": "溪邊步道往東走，就是入口。"
  }
 ],
 "D_C07_PL_SIS_ASK": [
  {
   "who": "c07_paiwan_sis",
   "emotion": "擔心",
   "text": "部落小學的小羽，繪本被吹走了。"
  },
  {
   "who": "c07_paiwan_sis",
   "emotion": "平靜",
   "text": "可以幫她找找看嗎？她在廣場上。"
  }
 ],
 "D_C07_PL_STORY": [
  {
   "who": "c07_paiwan_sis",
   "emotion": "開心",
   "text": "小羽畫的，是我們排灣族的老故事。"
  },
  {
   "who": "c07_paiwan_sis",
   "emotion": "平靜",
   "text": "很久以前，部落頭目有一個女兒。"
  },
  {
   "who": "c07_paiwan_sis",
   "emotion": "平靜",
   "text": "天上的神看見她，變成一隻孔雀飛下來。"
  },
  {
   "who": "c07_paiwan_sis",
   "emotion": "平靜",
   "text": "孔雀的羽毛好漂亮，大家叫他孔雀王子。"
  },
  {
   "who": "c07_paiwan_sis",
   "emotion": "開心",
   "text": "孔雀王子很喜歡頭目的女兒。"
  },
  {
   "who": "c07_paiwan_sis",
   "emotion": "平靜",
   "text": "他撒下一顆一顆閃亮的琉璃珠，當作禮物。"
  },
  {
   "who": "c07_paiwan_sis",
   "emotion": "平靜",
   "text": "後來，頭目的女兒跟著孔雀王子走。"
  },
  {
   "who": "c07_paiwan_sis",
   "emotion": "開心",
   "text": "他們一起飛到彩虹的另一頭去了。"
  },
  {
   "who": "c07_paiwan_sis",
   "emotion": "神祕",
   "text": "也有老人家說，琉璃珠是太陽的眼淚。"
  },
  {
   "who": "c07_paiwan_sis",
   "emotion": "平靜",
   "text": "所以琉璃珠在我們心裡很珍貴。"
  },
  {
   "who": "hero",
   "emotion": "驚訝",
   "text": "那琉璃珠可以送人或買來戴嗎？"
  },
  {
   "who": "c07_paiwan_sis",
   "emotion": "平靜",
   "text": "我們的飾品都有自己的意思，不能隨便戴喔。"
  },
  {
   "who": "c07_paiwan_sis",
   "emotion": "開心",
   "text": "小羽把羽毛做成美勞，畫上圓圓的眼睛。"
  },
  {
   "who": "c07_paiwan_sis",
   "emotion": "平靜",
   "text": "那些羽毛也被吹進山裡了，跟著它們找吧。"
  },
  {
   "who": "agu",
   "emotion": "開心",
   "text": "咕！故事冊多了一頁！"
  }
 ],
 "D_C07_SIGN_PL_RULE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【山林獵徑】跟著羽毛走。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "每一根羽毛的眼睛，要比上一根多 1 個。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "走錯了，路會帶你回到岔路口。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "這是族人上山工作的路，請小聲走。"
  }
 ],
 "D_C07_SIGN_PL_FEATHER": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "紙做的孔雀羽毛。上面有 {n} 個眼睛。"
  }
 ],
 "D_C07_SIGN_PL_LAST": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "叮鈴！樹樁上的羽毛亮了起來。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "上一根有 {n} 個眼睛。"
  }
 ],
 "D_C07_SIGN_PL_WRONG": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "一陣風吹過，羽毛飛走了。路彎回岔路口。"
  }
 ],
 "D_C07_PL_TEACHER": [
  {
   "who": "c07_school_teacher",
   "emotion": "驚訝",
   "text": "你們是來幫小羽的？太好了！"
  },
  {
   "who": "c07_school_teacher",
   "emotion": "平靜",
   "text": "這條路是族人上山工作、打獵走的。"
  },
  {
   "who": "c07_school_teacher",
   "emotion": "擔心",
   "text": "岔路很多，我自己也繞了好幾圈。"
  },
  {
   "who": "c07_school_teacher",
   "emotion": "平靜",
   "text": "我在這裡等，累了就回來休息。"
  },
  {
   "who": "c07_school_teacher",
   "emotion": "平靜",
   "text": "想先下山，跟我說一聲就好。"
  }
 ],
 "D_C07_PL_TEACHER_MENU": [
  {
   "who": "c07_school_teacher",
   "emotion": "平靜",
   "text": "要繼續找，還是先回去？"
  }
 ],
 "D_C07_PL_PAGE": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "找到繪本的一頁！（{n}／4）"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "上面畫著孔雀王子，畫得好可愛！"
  }
 ],
 "D_C07_SIGN_PL_BACK": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【往部落】要回到獵徑入口嗎？"
  }
 ],
 "D_C07_PL_END": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "四根羽毛排成一排：1、2、3、4。"
  },
  {
   "who": "c07_school_teacher",
   "emotion": "開心",
   "text": "你一路數上來了，一次比一次多一個！"
  },
  {
   "who": "hero",
   "emotion": "開心",
   "text": "看！從這裡看得到大武山。"
  },
  {
   "who": "c07_school_teacher",
   "emotion": "平靜",
   "text": "那是我們很敬重的山，我們只在山腳看。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，發條海鷗掉了一顆齒輪在這裡。"
  },
  {
   "who": "classmate",
   "emotion": "生氣",
   "text": "怪盜又為了做機關，把東西吹得亂七八糟。"
  }
 ],
 "D_C07_PL_END_07": [
  {
   "who": "c07_school_teacher",
   "emotion": "平靜",
   "text": "頁數撿齊了就回廣場，小羽在等。"
  }
 ],
 "D_C07_PL_END_07A": [
  {
   "who": "c07_school_teacher",
   "emotion": "開心",
   "text": "頁都找到了！我們回廣場吧。"
  }
 ],
 "D_C07_PL_TEACHER_P06": [
  {
   "who": "c07_school_teacher",
   "emotion": "平靜",
   "text": "繪本頁找齊了，就交給小羽吧。"
  }
 ],
 "D_C07_PL_SHOW": [
  {
   "who": "c07_book_kid",
   "emotion": "開心",
   "text": "四頁都回來了！謝謝你們！"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "廣場上搭起小舞台，發表會開始了。"
  },
  {
   "who": "c07_book_kid",
   "emotion": "開心",
   "text": "我畫的故事是〈孔雀王子〉。"
  },
  {
   "who": "c07_book_kid",
   "emotion": "開心",
   "text": "孔雀王子撒下琉璃珠，帶她飛向彩虹。"
  },
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "台下的小朋友一起拍手。"
  },
  {
   "who": "c07_school_teacher",
   "emotion": "開心",
   "text": "小羽，你講得好清楚。"
  },
  {
   "who": "c07_paiwan_sis",
   "emotion": "開心",
   "text": "masalu！就是「謝謝」的意思。"
  },
  {
   "who": "c07_paiwan_sis",
   "emotion": "開心",
   "text": "這是我們做的祈那福，帶在路上吃。"
  },
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "拿到祈那福 ×3、知識卡「琉璃珠為什麼珍貴」。"
  }
 ],
 "D_C07_PL_AFTER": [
  {
   "who": "c07_book_kid",
   "emotion": "開心",
   "text": "下一本我要畫你們找羽毛的故事！"
  }
 ],
 "D_C07_PL_SIS_AFTER": [
  {
   "who": "c07_paiwan_sis",
   "emotion": "開心",
   "text": "祈那福是用葉子一層一層包起來的，很香喔。"
  }
 ],
 "D_C07_HINT_PL_FEATHER_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，孔雀羽毛上的圓圈，像不像眼睛？"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "告示牌說，每一根要比上一根多 1 個。"
  }
 ],
 "D_C07_HINT_PL_FEATHER_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，先看上一根有幾個眼睛，下一根多 1 個。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "看不清楚，就搖一下旁邊的鈴。"
  }
 ],
 "D_C07_CARD_GLASSBEAD": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【琉璃珠為什麼珍貴】"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "琉璃珠是排灣族很珍貴的寶物，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "和古陶壺、青銅刀一起叫做「三寶」。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "每一種珠子，都有自己的名字和故事。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "以前只有特定身分的人可以配戴。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "所以我們欣賞它，不隨便模仿，也不當玩具。"
  }
 ],
 "D_C07_STORY_PAIWAN_1": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【孔雀王子與琉璃珠】"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "排灣族的老人家這樣說："
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "很久以前，部落頭目有一個女兒。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "天上的神看見她，變成一隻孔雀飛下來。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "大家叫這位神孔雀王子。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "孔雀王子撒下閃亮的琉璃珠，當作禮物。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "後來，頭目的女兒跟著孔雀王子走。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "他們一起飛到彩虹的另一頭。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "也有老人家說，琉璃珠是太陽的眼淚。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "所以琉璃珠在排灣族心裡很珍貴。"
  }
 ],
 "D_C07_BUS_WUTAI": [
  {
   "who": "c07_bus_driver",
   "emotion": "平靜",
   "text": "霧臺線往山上開，路彎彎的，要坐穩喔。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "公車沿著山路一直往上爬。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "霧臺到了。山上涼涼的，雲就在旁邊。"
  }
 ],
 "D_C07_RK_BUSSTOP": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "霧臺公車站。要坐回屏東市嗎？"
  }
 ],
 "D_C07_RK_ASK": [
  {
   "who": "c07_rukai_uncle",
   "emotion": "開心",
   "text": "歡迎來霧臺！我是開石板屋民宿的阿伯。"
  },
  {
   "who": "c07_rukai_uncle",
   "emotion": "擔心",
   "text": "唉，我們家「回老家步道」出事了。"
  },
  {
   "who": "c07_rukai_uncle",
   "emotion": "生氣",
   "text": "一隻鐵做的山豬衝上去，撞倒 5 塊路牌。"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "鐵山豬？那一定是怪盜的發條機關！"
  },
  {
   "who": "c07_rukai_uncle",
   "emotion": "擔心",
   "text": "我去追，結果扭到腳，走不動了。"
  },
  {
   "who": "c07_rukai_uncle",
   "emotion": "平靜",
   "text": "路牌倒了，下山的人會迷路。"
  },
  {
   "who": "c07_rukai_uncle",
   "emotion": "平靜",
   "text": "你們可以幫我把路牌插回去嗎？"
  },
  {
   "who": "hero",
   "emotion": "開心",
   "text": "好！交給我們！"
  },
  {
   "who": "c07_rukai_uncle",
   "emotion": "開心",
   "text": "太好了。上山前，先聽我說個故事。"
  }
 ],
 "D_C07_RK_STORY": [
  {
   "who": "c07_rukai_uncle",
   "emotion": "平靜",
   "text": "這是我們魯凱族好茶部落的故事。"
  },
  {
   "who": "c07_rukai_uncle",
   "emotion": "平靜",
   "text": "很久以前，祖先想找一個新的地方住。"
  },
  {
   "who": "c07_rukai_uncle",
   "emotion": "平靜",
   "text": "他們帶著一隻雲豹，一起翻山越嶺。"
  },
  {
   "who": "c07_rukai_uncle",
   "emotion": "神祕",
   "text": "天上還有一隻老鷹，在前面帶路。"
  },
  {
   "who": "c07_rukai_uncle",
   "emotion": "平靜",
   "text": "走了好久好久，來到一條溪邊。"
  },
  {
   "who": "c07_rukai_uncle",
   "emotion": "平靜",
   "text": "雲豹低頭喝水，喝完就趴下來，不走了。"
  },
  {
   "who": "c07_rukai_uncle",
   "emotion": "開心",
   "text": "祖先說：「就是這裡了！」"
  },
  {
   "who": "c07_rukai_uncle",
   "emotion": "開心",
   "text": "他們在這裡蓋起石板屋，就是舊好茶。"
  },
  {
   "who": "c07_rukai_uncle",
   "emotion": "平靜",
   "text": "所以雲豹是帶我們回家的朋友。"
  },
  {
   "who": "c07_rukai_uncle",
   "emotion": "擔心",
   "text": "現在山裡很難看到雲豹了。"
  },
  {
   "who": "c07_rukai_uncle",
   "emotion": "平靜",
   "text": "步道上的石板，刻著雲豹的腳印記住牠。"
  },
  {
   "who": "c07_rukai_uncle",
   "emotion": "平靜",
   "text": "跟著雲豹的腳印，就是回老家的路。"
  },
  {
   "who": "agu",
   "emotion": "開心",
   "text": "咕！故事冊多了一頁！"
  }
 ],
 "D_C07_RK_NOTYET": [
  {
   "who": "c07_rukai_uncle",
   "emotion": "平靜",
   "text": "山上還有倒下的路牌，拜託你們了。"
  },
  {
   "who": "c07_rukai_uncle",
   "emotion": "平靜",
   "text": "跟著雲豹的腳印走，就會看到。"
  }
 ],
 "D_C07_RK_DONE": [
  {
   "who": "c07_rukai_uncle",
   "emotion": "開心",
   "text": "5 塊路牌都站起來了！謝謝你們。"
  },
  {
   "who": "c07_rukai_uncle",
   "emotion": "開心",
   "text": "這是我們家曬的芋頭乾，路上吃。"
  },
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "拿到芋頭乾 ×3、知識卡「舊好茶」。"
  },
  {
   "who": "c07_rukai_uncle",
   "emotion": "平靜",
   "text": "想看石板屋，我家門口可以看看喔。"
  }
 ],
 "D_C07_RK_UNCLE_IDLE": [
  {
   "who": "c07_rukai_uncle",
   "emotion": "開心",
   "text": "腳好多了。想再聽故事，跟我說喔。"
  }
 ],
 "D_C07_SIGN_RK_RULE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【回老家步道】跟著雲豹的腳印走。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "雲豹：圓圓的腳掌，四個腳趾，沒有爪印。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "山羌、山豬：兩瓣蹄，不要跟錯喔。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "雲豹和山裡的動物都是朋友，只看不抓。"
  }
 ],
 "D_C07_SIGN_RK_PRINT": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "石板上刻著腳印。"
  }
 ],
 "D_C07_SIGN_RK_BELL": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "叮鈴！雲豹的腳印：圓圓的、四個腳趾、沒有爪印。"
  }
 ],
 "D_C07_SIGN_RK_WRONG": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "芒草擋住了。這不是雲豹走的路，回岔路吧。"
  }
 ],
 "D_C07_SIGN_RK_SIGN": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "嘿咻！路牌插好了，箭頭指著回公車站的路。（{n}／5）"
  }
 ],
 "D_C07_SIGN_RK_SIGN_UP": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【往公車站】要回到公車站嗎？"
  }
 ],
 "D_C07_SIGN_RK_EAGLE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "這裡是碎石地，看不到腳印了。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "站在岔路口，聽老鷹叫，看地上的影子。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "影子飛向哪條路，就走那一條。"
  }
 ],
 "D_C07_RK_EAGLE_SEE": [
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "你看，地上有好大的影子飛過去！"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，是老鷹。牠在天上，不會飛下來。"
  }
 ],
 "D_C07_SIGN_RK_STONE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "大平石旁邊刻著腳印。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "石頭平平的，什麼形狀也沒有。"
  }
 ],
 "D_C07_RK_REST": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "平石上有一個趴著的形狀，旁邊是雲豹的腳印。"
  },
  {
   "who": "hero",
   "emotion": "開心",
   "text": "這裡就是雲豹趴下來的地方！"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "雲散開了，溪對面的山坡上露出一片石板屋。"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "那是……阿伯說的老部落？"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "觀景台的小門打開了，旁邊有一條下山的近路。"
  }
 ],
 "D_C07_RK_BOAR": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "一隻鐵做的山豬卡在泥巴裡，發條已經停了。"
  },
  {
   "who": "classmate",
   "emotion": "生氣",
   "text": "就是它撞倒路牌的！背上有海鷗的記號。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，發條停了，它不會再亂跑了。"
  }
 ],
 "D_C07_RK_VIEW": [
  {
   "who": "c07_rukai_uncle",
   "emotion": "開心",
   "text": "你們找到了！我從近路慢慢走上來的。"
  },
  {
   "who": "c07_rukai_uncle",
   "emotion": "平靜",
   "text": "那邊就是舊好茶，我們的老家。"
  },
  {
   "who": "c07_rukai_uncle",
   "emotion": "平靜",
   "text": "那裡是很重要的古蹟，我們在這裡看就好。"
  },
  {
   "who": "c07_rukai_uncle",
   "emotion": "平靜",
   "text": "看到山谷裡的百合花了嗎？"
  },
  {
   "who": "c07_rukai_uncle",
   "emotion": "平靜",
   "text": "我再說一個百合花的故事給你們聽。"
  }
 ],
 "D_C07_RK_LILY": [
  {
   "who": "c07_rukai_uncle",
   "emotion": "平靜",
   "text": "很久以前，頭目有一個女兒叫巴冷。"
  },
  {
   "who": "c07_rukai_uncle",
   "emotion": "平靜",
   "text": "住在山上大湖的神，來娶她。"
  },
  {
   "who": "c07_rukai_uncle",
   "emotion": "擔心",
   "text": "巴冷嫁到很遠的湖，從此住在那裡。"
  },
  {
   "who": "c07_rukai_uncle",
   "emotion": "平靜",
   "text": "族人很想念她，就用百合花記住她。"
  },
  {
   "who": "c07_rukai_uncle",
   "emotion": "平靜",
   "text": "我們的飾品都有自己的意思，不能隨便戴。"
  },
  {
   "who": "c07_rukai_uncle",
   "emotion": "平靜",
   "text": "百合花也是，只有部落認可的人才能戴。"
  },
  {
   "who": "c07_rukai_uncle",
   "emotion": "開心",
   "text": "所以在部落看到百合，只看、不摘、不戴喔。"
  },
  {
   "who": "hero",
   "emotion": "開心",
   "text": "好！我們只用眼睛看。"
  },
  {
   "who": "agu",
   "emotion": "開心",
   "text": "咕！故事冊又多了一頁！"
  }
 ],
 "D_C07_SIGN_RK_LILY": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "白白的百合花在風裡搖。只看、不摘。"
  }
 ],
 "D_C07_SIGN_RK_HOUSE1": [
  {
   "who": "c07_rukai_uncle",
   "emotion": "平靜",
   "text": "這面牆是用一片一片的石板疊起來的。"
  }
 ],
 "D_C07_SIGN_RK_HOUSE2": [
  {
   "who": "c07_rukai_uncle",
   "emotion": "平靜",
   "text": "屋頂也是石板，一片壓一片，雨就流下去。"
  }
 ],
 "D_C07_SIGN_RK_HOUSE3": [
  {
   "who": "c07_rukai_uncle",
   "emotion": "開心",
   "text": "我小時候住石板屋，夏天裡面涼涼的。"
  }
 ],
 "D_C07_HINT_RK_PRINT_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，阿伯說，祖先是跟著雲豹走的。"
  }
 ],
 "D_C07_HINT_RK_PRINT_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，看看告示牌：雲豹的腳印有沒有爪印？"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "每條路口的石板，都按 Ⓐ 看清楚。"
  }
 ],
 "D_C07_HINT_RK_EAGLE_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，阿伯說，天上還有老鷹帶路喔。"
  }
 ],
 "D_C07_HINT_RK_EAGLE_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，站在岔路口等一下，看地上的影子。"
  }
 ],
 "D_C07_HINT_RK_REST_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，雲豹在溪邊喝水，然後怎麼了？"
  }
 ],
 "D_C07_HINT_RK_REST_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，三塊平石旁邊的腳印，一塊一塊看。"
  }
 ],
 "D_C07_CARD_KUCAPUNGANE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【舊好茶】"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "舊好茶是魯凱族的老部落，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "在屏東縣霧臺鄉的深山裡，有很多石板屋。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "現在是國定古蹟。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "雲豹帶路的故事，就和這裡連在一起。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "想去之前，要先問過族人、照規矩走。"
  }
 ],
 "D_C07_STORY_RUKAI_1": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【雲豹帶路】"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "魯凱族的老人家這樣說："
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "很久以前，祖先想找一個新的地方住。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "他們帶著一隻雲豹，一起翻山越嶺。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "天上還有一隻老鷹，在前面帶路。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "走了好久，來到一條溪邊。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "雲豹喝完水，趴下來，不走了。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "祖先說：「就是這裡了！」"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "他們蓋起石板屋，就是舊好茶部落。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "所以雲豹是帶魯凱族回家的朋友。"
  }
 ],
 "D_C07_STORY_RUKAI_2": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【巴冷公主與百合花】"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "魯凱族的老人家這樣說："
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "很久以前，頭目有一個女兒叫巴冷。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "住在山上大湖的神，來娶她。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "巴冷嫁到很遠的湖，從此住在那裡。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "族人很想念她，就用百合花記住她。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "在魯凱族，百合花有特別的意思。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "只有部落認可的人，才能戴百合花。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "在部落看到百合花，只看、不摘、不戴。"
  }
 ]
};
window.SPEAKERS_C07_CONTENT = {
 "c07_huabu": "客家花布俠",
 "paipai": "拍拍號",
 "c07_conservator": "文物保存師",
 "c07_station_staff": "車站站務員",
 "c07_guild": "公會導師",
 "c07_snack": "名產攤阿姨",
 "c07_cafe_clerk": "咖啡店店員",
 "c07_backpacker": "背包客",
 "c07_village_guide": "園區解說阿姨",
 "c07_mob_office": "上班的大姊姊",
 "c07_mob_grandpa": "下棋的阿公",
 "c07_bus_driver": "客運司機",
 "c07_park_staff": "公園管理員",
 "c07_patrol": "巡守隊叔叔",
 "c07_mob_kid": "小猴",
 "c07_mob_runner": "慢跑的大姊姊",
 "c07_night_staff": "夜間巡守阿姨",
 "c07_liudui_guide": "導覽員姊姊",
 "c07_dye_aunt": "染布阿姨",
 "c07_cyclist": "單車阿伯",
 "c07_hakka_grandma": "客家阿婆",
 "c07_xiao_uncle": "蕭宅前的阿伯",
 "c07_wax_aunt": "蓮霧園阿姨",
 "c07_temple_uncle": "六根庄的阿伯",
 "c07_auctioneer": "阿廷",
 "c07_ice_uncle": "製冰的阿伯",
 "c07_fisher": "漁夫大哥",
 "c07_mob_tourist": "來看廟的爸爸",
 "c07_paiwan_sis": "排灣族姊姊",
 "c07_hiker": "登山的叔叔",
 "c07_inn": "旅店老闆娘",
 "c07_shop": "道具店阿姨",
 "c07_smith": "武器防具店大叔",
 "c07_hall_staff": "林姊姊",
 "c07_boat_guide": "王船文化館解說員",
 "c07_mob_scooter": "阿財",
 "c07_book_kid": "小羽",
 "c07_school_teacher": "小學老師",
 "c07_rukai_uncle": "霧臺阿伯"
};
window.QUESTS_C07_CONTENT = {
 "Q4_C07_M1": {
  "title": "空空的帽盒",
  "giver": "c07_hall_staff",
  "map": "PI3",
  "kind": "help",
  "line": "main",
  "goal": "幫六堆客家文化園區的林姊姊看衣服說明牆，答對 2 題社會。",
  "log_next": "東港拍賣場的新拍賣員，價錢黑板被怪風弄亂了。勝利星村的咖啡店店員，也看過奇怪的人。",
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
   "flag": "_dlg:D_C07_ARRIVE"
  },
  "hint": "M1",
  "hint_prefix": "D_C07_HINT_",
  "reward": {
   "exp": 24,
   "gold": 15,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C07_M1A",
  "dialog_end": "D_C07_M1B",
  "draft_spec_steps": "① 跟林姊姊說話 ② 看帽盒裡的借條 ③ 答 2 題",
  "draft_spec_completion": "答對 2 題",
  "draft_spec_items": "借條（記進偵探筆記）",
  "draft_spec_dialogs": [
   "D_C07_M1A",
   "D_C07_M1B"
  ]
 },
 "Q4_C07_M2": {
  "title": "亂掉的價錢黑板",
  "giver": "c07_auctioneer",
  "map": "P05",
  "kind": "talk",
  "line": "main",
  "goal": "在東港拍賣場找回阿廷的 5 張價錢牌，再照大小排好。",
  "log_next": "拍賣開始了！勝利星村的咖啡店店員在等你。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C07_M1"
  ],
  "hint": "M2",
  "return_to": {
   "npc": "c07_auctioneer",
   "map": "P05"
  },
  "steps": [
   {
    "id": "PRICE",
    "goal": "在東港拍賣場，找回 5 張價錢牌。",
    "done": {
     "all": [
      {
       "flag": "C07_PRICE_1"
      },
      {
       "flag": "C07_PRICE_2"
      },
      {
       "flag": "C07_PRICE_3"
      },
      {
       "flag": "C07_PRICE_4"
      },
      {
       "flag": "C07_PRICE_5"
      }
     ]
    },
    "hint": "M2"
   },
   {
    "id": "HANG",
    "goal": "到大黑板前，把價錢從大排到小。",
    "done": {
     "flag": "PZ_C07_PRICE"
    },
    "hint": "M2O"
   },
   {
    "id": "RETURN",
    "goal": "告訴阿廷黑板排好了。",
    "talk": "c07_auctioneer",
    "hint": "M2R"
   }
  ],
  "hint_prefix": "D_C07_HINT_",
  "reward": {
   "exp": 24,
   "gold": 15,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C07_M2A",
  "dialog_end": "D_C07_M2B",
  "draft_spec_steps": "① 聽阿廷說明 ② 撿回 5 張價錢牌 ③ 回黑板前排順序 ④ 阿廷喊價，拍賣開始",
  "draft_spec_completion": "播完 D_C07_M2_START_AUCTION",
  "draft_spec_items": "價錢牌 ×5（還給阿廷）、海鷗齒輪（物證）",
  "draft_spec_dialogs": [
   "D_C07_M2A",
   "D_C07_PRICE_1",
   "D_C07_PRICE_2",
   "D_C07_PRICE_3",
   "D_C07_PRICE_4",
   "D_C07_PRICE_5",
   "D_C07_M2_ORDER",
   "D_C07_M2_WRONG",
   "D_C07_M2_START_AUCTION",
   "D_C07_M2B"
  ]
 },
 "Q4_C07_M3": {
  "title": "冰塊為什麼變小了",
  "giver": "c07_cafe_clerk",
  "map": "P01",
  "kind": "help",
  "line": "main",
  "goal": "聽勝利星村的咖啡店店員說冰塊的事，答對 3 題。",
  "log_next": "六堆園區的導覽員姊姊、佳冬蕭宅前的阿伯，好像也看過怪人。",
  "subject": "混合",
  "subjects": [
   "自然",
   "自然",
   "英語"
  ],
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C07_M1"
  ],
  "hint": "M3",
  "hint_prefix": "D_C07_HINT_",
  "reward": {
   "exp": 32,
   "gold": 20,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C07_M3A",
  "dialog_end": "D_C07_M3B",
  "draft_spec_steps": "① 店員說明（同時取得證人 1 線索）② 答 3 題",
  "draft_spec_completion": "答對 3 題",
  "draft_spec_items": "偵探筆記「溫度小知識」頁（冰遇熱會融化、水遇冷會結冰）",
  "draft_spec_dialogs": [
   "D_C07_M3A",
   "D_C07_M3B"
  ]
 },
 "Q4_C07_M4": {
  "title": "誰是客家花布俠？",
  "giver": "classmate",
  "map": null,
  "kind": "deduce",
  "line": "main",
  "goal": "問三位看過怪人的大人，再和阿哲一起推理。",
  "log_next": "推理完成！屏東公園的管理員說，防空洞裡有滋滋的聲音。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C07_M2",
   "Q4_C07_M3"
  ],
  "hint": "M4",
  "clues": [
   "clue_hb_1",
   "clue_hb_2",
   "clue_hb_3"
  ],
  "deduce": {
   "prompt": "咕，披著大花布的那個人，扮成了什麼人呢？",
   "options": [
    "客家花布俠",
    "布店老闆",
    "舞龍隊員",
    "魔術師"
   ],
   "answer": "客家花布俠",
   "dialog_wrong": "D_C07_M4_WRONG"
  },
  "steps": [
   {
    "id": "C1",
    "goal": "問勝利星村的咖啡店店員。",
    "done": {
     "flag": "clue_hb_1"
    },
    "hint": "M4C1"
   },
   {
    "id": "C2",
    "goal": "問六堆園區的導覽員姊姊。",
    "done": {
     "flag": "clue_hb_2"
    },
    "hint": "M4C2"
   },
   {
    "id": "C3",
    "goal": "問佳冬蕭宅前的阿伯。",
    "done": {
     "flag": "clue_hb_3"
    },
    "hint": "M4C3"
   },
   {
    "id": "DEDUCE",
    "goal": "和阿哲一起推理。",
    "done": {
     "flag": "_dedok:Q4_C07_M4"
    },
    "hint": "M4"
   }
  ],
  "hint_prefix": "D_C07_HINT_",
  "reward": {
   "exp": 32,
   "gold": 20,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C07_M4A",
  "dialog_end": "D_C07_M4B",
  "draft_spec_steps": "① 問咖啡店店員（M3 開頭就會說）② 問六堆園區的導覽員姊姊 ③ 問佳冬蕭宅前的阿伯 ④ 和阿哲推理",
  "draft_spec_completion": "3 條線索＋選對「客家花布俠」（選錯可重選，不扣分）",
  "draft_spec_items": "偵探筆記：變裝身分頁",
  "draft_spec_dialogs": [
   "D_C07_M4A",
   "D_C07_M4B",
   "D_C07_M4_WRONG"
  ]
 },
 "Q4_C07_M5": {
  "title": "防空洞的電路開關",
  "giver": "c07_park_staff",
  "map": "P02",
  "kind": "maze",
  "line": "main",
  "goal": "進屏東公園的防空洞，讓最深處的門燈亮起來，找出怪盜藏的東西。",
  "log_next": "紙條寫著：今晚，老城門前見。屏東公園的巡守隊叔叔，晚上會在公園。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C07_M4"
  ],
  "hint": "M5",
  "maze": {
   "maps": [
    "PD1",
    "PD2"
   ],
   "done": {
    "flag": "_dlg:D_C07_PD_END"
   }
  },
  "steps": [
   {
    "id": "FUSE",
    "goal": "停下滋滋號，拿到保險絲。",
    "done": {
     "boss": "c07_e_fusebox"
    },
    "hint": "FUSE"
   },
   {
    "id": "A",
    "goal": "接通配電盤 A，讓門燈亮起來。",
    "done": {
     "flag": "PZ_C07_A"
    },
    "hint": "PDA"
   },
   {
    "id": "BULB",
    "goal": "算出每條通道放幾顆燈泡，選對數字。",
    "done": {
     "flag": "PZ_C07_BULB"
    },
    "hint": "BULB"
   },
   {
    "id": "B",
    "goal": "到下一層，接通配電盤 B。",
    "done": {
     "flag": "PZ_C07_B"
    },
    "hint": "PDB"
   },
   {
    "id": "ICE",
    "goal": "想辦法打開西邊凍住的鐵柵門。",
    "done": {
     "flag": "PZ_C07_ICE"
    },
    "hint": "ICE"
   },
   {
    "id": "SWITCH",
    "goal": "停下守在大門前的啪啪號。",
    "done": {
     "boss": "c07_m_switch"
    },
    "hint": "SWITCH"
   },
   {
    "id": "C",
    "goal": "接通配電盤 C，點亮大門的兩盞燈。",
    "done": {
     "flag": "PZ_C07_C"
    },
    "hint": "PDC"
   },
   {
    "id": "END",
    "goal": "走進大門，看看怪盜的工作檯。",
    "done": {
     "flag": "_dlg:D_C07_PD_END"
    },
    "hint": "CAVEEND"
   }
  ],
  "hint_prefix": "D_C07_HINT_",
  "reward": {
   "exp": 44,
   "gold": 25,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C07_M5A",
  "dialog_end": "D_C07_PD_END",
  "dialog_locked": "D_C07_M5L",
  "draft_spec_steps": "① 管理員打開鐵柵門 ② 讀規則說明牌 ③ 接通電路開關 A ④ 停下滋滋號、拿保險絲 ⑤ 解開副機關 ⑥ 接通電路開關 B ⑦ 停下啪啪號 ⑧ 接通主機關電路開關 C ⑨ 看怪盜的工作檯 ⑩ 拉開後門鐵門（捷徑①）",
  "draft_spec_completion": "播完 D_C07_PD_END",
  "draft_spec_items": "保險絲（迷宮內用完收回）、拍拍號藍圖（物證）、紙條",
  "draft_spec_dialogs": [
   "D_C07_M5L",
   "D_C07_M5A",
   "D_C07_PD_END"
  ]
 },
 "Q4_C07_M6": {
  "title": "老城門前的花布俠",
  "giver": "c07_patrol",
  "map": "P02",
  "kind": "boss",
  "line": "main",
  "goal": "到阿猴城門前，和客家花布俠對決。",
  "goal_after": "把冬夏冠送回六堆客家文化園區，交給林姊姊。",
  "log_next": "第 7 章完成！預告卡指向下一站，偵探筆記可以重看謎題。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C07_M5"
  ],
  "hint": "M6",
  "boss": "b07_huabu",
  "boss_chain": [
   "b07_paipai"
  ],
  "boss_map": "P03",
  "return_to": {
   "npc": "c07_hall_staff",
   "map": "PI3"
  },
  "steps": [
   {
    "id": "BOSS",
    "goal": "到阿猴城門前，和客家花布俠對決。",
    "done": {
     "boss": "b07_paipai"
    },
    "hint": "M6"
   },
   {
    "id": "FIND",
    "goal": "在城門邊找到帽盒。",
    "done": {
     "flag": "_dlg:D_C07_BOSS_ESCAPE"
    },
    "hint": "HATBOX"
   },
   {
    "id": "RETURN",
    "goal": "把冬夏冠送回六堆園區，交給林姊姊。",
    "talk": "c07_hall_staff",
    "hint": "M6B"
   }
  ],
  "hint_prefix": "D_C07_HINT_",
  "reward": {
   "exp": 44,
   "gold": 26,
   "item": null,
   "light": null,
   "title": "南國小偵探"
  },
  "dialog_start": "D_C07_M6A",
  "dialog_end": "D_C07_M6B",
  "after": {
   "dialog": "D_C07_CARD_TEXT",
   "then": "D_C07_CARD_NEXT"
  },
  "draft_spec_steps": "① 叔叔說「城門前有人披著花布」→「公園整理中」圍欄打開 ② 到 P03 和花布俠對決（P03 整張 v3 夜晚光）③ 找到帽盒 ④ 事件傳送到六堆園區展館，交給林姊姊",
  "draft_spec_completion": "第 ④ 步對話播完",
  "draft_spec_items": "冬夏冠（帽盒）、預告卡、文物守護章、稱號「南國小偵探」",
  "draft_spec_dialogs": [
   "D_C07_M6A",
   "D_C07_M6B",
   "D_C07_CARD_NEXT"
  ]
 },
 "Q4_C07_S1": {
  "title": "藍衫和花布",
  "giver": "c07_dye_aunt",
  "map": "P04",
  "kind": "help",
  "line": "side",
  "goal": "聽六堆園區的染布阿姨說衣服的故事，答對 3 題社會。",
  "subject": "社會",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C07_M1"
  ],
  "hint_prefix": "D_C07_HINT_",
  "reward": {
   "exp": 16,
   "gold": 10,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C07_S1A",
  "dialog_end": "D_C07_S1B",
  "draft_spec_steps": "阿姨示範藍染，說客家傳統衣服「藍衫」是深藍色；台灣花布是閩南人、客家人都用的生活花布；不同族群、不同場合穿的衣服不一樣",
  "draft_spec_completion": "答對 3 題",
  "draft_spec_items": "—",
  "draft_spec_dialogs": [
   "D_C07_S1A",
   "D_C07_S1B"
  ]
 },
 "Q4_C07_S2": {
  "title": "一箱裝幾顆蓮霧",
  "giver": "c07_wax_aunt",
  "map": "P04",
  "kind": "help",
  "line": "side",
  "goal": "幫佳冬的蓮霧園阿姨裝箱，答對 3 題數學。",
  "subject": "數學",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C07_M1"
  ],
  "hint_prefix": "D_C07_HINT_",
  "reward": {
   "exp": 16,
   "gold": 10,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C07_S2A",
  "dialog_end": "D_C07_S2B",
  "draft_spec_steps": "阿姨要把蓮霧平分裝箱，算一箱裝幾顆、剩幾顆",
  "draft_spec_completion": "答對 3 題",
  "draft_spec_items": "—",
  "draft_spec_dialogs": [
   "D_C07_S2A",
   "D_C07_S2B"
  ]
 },
 "Q4_C07_S3": {
  "title": "Do You Want Some Pizza?",
  "giver": "c07_backpacker",
  "map": "P01",
  "kind": "help",
  "line": "side",
  "goal": "陪勝利星村的背包客說英文，答對 3 題英語。",
  "subject": "英語",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C07_M1"
  ],
  "hint_prefix": "D_C07_HINT_",
  "reward": {
   "exp": 16,
   "gold": 10,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C07_S3A",
  "dialog_end": "D_C07_S3B",
  "draft_spec_steps": "背包客在勝利星村野餐，想請大家吃東西，用英文問「Do you want some...?」",
  "draft_spec_completion": "答對 3 題",
  "draft_spec_items": "—",
  "draft_spec_dialogs": [
   "D_C07_S3A",
   "D_C07_S3B"
  ]
 },
 "Q4_C07_S4": {
  "title": "碎冰的祕密",
  "giver": "c07_ice_uncle",
  "map": "P05",
  "kind": "help",
  "line": "side",
  "goal": "聽東港漁港的製冰阿伯說冰塊的事，答對 3 題自然。",
  "subject": "自然",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C07_M1"
  ],
  "hint_prefix": "D_C07_HINT_",
  "reward": {
   "exp": 16,
   "gold": 10,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C07_S4A",
  "dialog_end": "D_C07_S4B",
  "draft_spec_steps": "阿伯把大冰塊打成碎冰鋪在魚上：為什麼要冰、冰放久了變成什麼、水加熱會怎樣",
  "draft_spec_completion": "答對 3 題",
  "draft_spec_items": "—",
  "draft_spec_dialogs": [
   "D_C07_S4A",
   "D_C07_S4B"
  ]
 },
 "Q4_C07_S5": {
  "title": "被撞散的圖畫卡",
  "giver": "c07_paiwan_sis",
  "map": "P06",
  "kind": "hunt",
  "line": "side",
  "goal": "打倒嘩啦熱帶雨，找回排灣族姊姊的 3 張圖畫卡。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": {
   "item": "c07_picture_card",
   "n": 3,
   "monster": "c07_tropicrain",
   "map": "P06"
  },
  "requires": [
   "Q4_C07_M1"
  ],
  "hint": "S5",
  "hint_prefix": "D_C07_HINT_",
  "reward": {
   "exp": 22,
   "gold": 10,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C07_S5A",
  "dialog_end": "D_C07_S5B",
  "draft_spec_steps": "姊姊為部落的小朋友畫的「大武山的天氣」圖畫卡，被一陣大雨怪捲走",
  "draft_spec_completion": "交回 3 張",
  "draft_spec_items": "圖畫卡 ×3（交回）",
  "draft_spec_dialogs": [
   "D_C07_S5A",
   "D_C07_S5B"
  ]
 },
 "Q4_C07_S6": {
  "title": "城門日記",
  "giver": "c07_mob_kid",
  "map": "P02",
  "kind": "help",
  "line": "side",
  "goal": "幫屏東公園的小猴寫日記，答對 3 題國語。",
  "subject": "國語",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C07_M1"
  ],
  "hint_prefix": "D_C07_HINT_",
  "reward": {
   "exp": 16,
   "gold": 10,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C07_S6A",
  "dialog_end": "D_C07_S6B",
  "draft_spec_steps": "小猴在阿猴城門前寫日記，請{name}幫他挑對的字詞",
  "draft_spec_completion": "答對 3 題",
  "draft_spec_items": "—",
  "draft_spec_dialogs": [
   "D_C07_S6A",
   "D_C07_S6B"
  ]
 },
 "Q4_C07_S7": {
  "title": "近看王船",
  "giver": "c07_boat_guide",
  "map": "PI4",
  "kind": "help",
  "line": "side",
  "goal": "聽王船文化館的解說員介紹王船，答對 3 題社會。",
  "subject": "社會",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C07_M1"
  ],
  "hint_prefix": "D_C07_HINT_",
  "reward": {
   "exp": 16,
   "gold": 10,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C07_S7A",
  "dialog_end": "D_C07_S7B",
  "draft_spec_steps": "解說員帶大家在欄杆外看**虛構的展示模型**（PI4 是虛構化的展示空間），說王船從 1973 年起改成木造；「王船是祭典的，不能借、不能摸」",
  "draft_spec_completion": "答對 3 題",
  "draft_spec_items": "—",
  "draft_spec_dialogs": [
   "D_C07_S7A",
   "D_C07_S7B"
  ]
 },
 "Q4_C07_S8": {
  "title": "騎單車逛六堆",
  "giver": "c07_cyclist",
  "map": "P04",
  "kind": "help",
  "line": "side",
  "goal": "幫六堆的單車阿伯分路程，答對 3 題數學。",
  "subject": "數學",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C07_M1"
  ],
  "hint_prefix": "D_C07_HINT_",
  "reward": {
   "exp": 16,
   "gold": 10,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C07_S8A",
  "dialog_end": "D_C07_S8B",
  "draft_spec_steps": "阿伯和朋友騎單車，要把路程平分成幾天、把水平分給大家",
  "draft_spec_completion": "答對 3 題",
  "draft_spec_items": "—",
  "draft_spec_dialogs": [
   "D_C07_S8A",
   "D_C07_S8B"
  ]
 },
 "Q4_C07_S9": {
  "title": "插回路標",
  "giver": "c07_rukai_uncle",
  "map": "RK1",
  "kind": "talk",
  "line": "side",
  "goal": "幫霧臺的阿伯，把回老家步道的 5 塊路牌插回去。",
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
     "active": "Q4_C07_M1"
    },
    {
     "quest": "Q4_C07_M1"
    }
   ]
  },
  "hint": "S9",
  "return_to": {
   "npc": "c07_rukai_uncle",
   "map": "RK1"
  },
  "steps": [
   {
    "id": "SIGN",
    "goal": "跟著雲豹的腳印，把 5 塊路牌插回去。",
    "done": {
     "all": [
      {
       "flag": "PZ_C07_RK_SIGN1"
      },
      {
       "flag": "PZ_C07_RK_SIGN2"
      },
      {
       "flag": "PZ_C07_RK_SIGN3"
      },
      {
       "flag": "PZ_C07_RK_SIGN4"
      },
      {
       "flag": "PZ_C07_RK_SIGN5"
      }
     ]
    },
    "hint": "S9"
   },
   {
    "id": "RETURN",
    "goal": "回石板屋民宿，告訴阿伯。",
    "talk": "c07_rukai_uncle",
    "hint": "S9R"
   }
  ],
  "hint_prefix": "D_C07_HINT_",
  "reward": {
   "exp": 16,
   "gold": 10,
   "item": "c07_taro_dry",
   "light": null,
   "item_n": 3
  },
  "dialog_start": "D_C07_RK_ASK",
  "dialog_end": "D_C07_RK_DONE",
  "after": {
   "dialog": "D_C07_CARD_KUCAPUNGANE"
  },
  "draft_spec_steps": "① 坐霧臺線 ② 找阿伯 ③ 跟雲豹腳印插回 5 塊路牌 ④ 回報阿伯",
  "draft_spec_completion": "5 塊路牌都插好，再和阿伯說話",
  "draft_spec_items": "—",
  "draft_spec_dialogs": [
   "D_C07_RK_ASK",
   "D_C07_RK_DONE"
  ]
 },
 "Q4_C07_S10": {
  "title": "孔雀王子的繪本",
  "giver": "c07_book_kid",
  "map": "P06",
  "kind": "talk",
  "line": "side",
  "goal": "到山林獵徑，幫小羽找回 4 頁繪本。",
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
     "active": "Q4_C07_M1"
    },
    {
     "quest": "Q4_C07_M1"
    }
   ]
  },
  "hint": "S10",
  "return_to": {
   "npc": "c07_book_kid",
   "map": "P06"
  },
  "steps": [
   {
    "id": "PAGE",
    "goal": "到山林獵徑，跟著羽毛找回 4 頁繪本。",
    "done": {
     "all": [
      {
       "flag": "PZ_C07_PL_PAGE1"
      },
      {
       "flag": "PZ_C07_PL_PAGE2"
      },
      {
       "flag": "PZ_C07_PL_PAGE3"
      },
      {
       "flag": "PZ_C07_PL_PAGE4"
      }
     ]
    },
    "hint": "S10"
   },
   {
    "id": "RETURN",
    "goal": "回來義的廣場，把繪本交給小羽。",
    "talk": "c07_book_kid",
    "hint": "S10R"
   }
  ],
  "hint_prefix": "D_C07_HINT_",
  "reward": {
   "exp": 16,
   "gold": 10,
   "item": "c07_cinavu",
   "light": null,
   "item_n": 3
  },
  "dialog_start": "D_C07_PL_KID",
  "dialog_end": "D_C07_PL_SHOW",
  "after": {
   "dialog": "D_C07_CARD_GLASSBEAD"
  },
  "draft_spec_steps": "① 找小羽 ② 到山林獵徑找老師 ③ 跟羽毛撿 4 頁 ④ 交給小羽",
  "draft_spec_completion": "4 頁都撿到，再和小羽說話",
  "draft_spec_items": "繪本頁 ×4（交回）",
  "draft_spec_dialogs": [
   "D_C07_PL_KID",
   "D_C07_PL_SHOW"
  ]
 }
};
window.DIALOG_FLAGS_C07_CONTENT = {
 "D_C07_M3A": "clue_hb_1",
 "D_C07_WIT2": "clue_hb_2",
 "D_C07_WIT3": "clue_hb_3",
 "D_C07_PL_STORY": "ST_PAIWAN_1",
 "D_C07_RK_STORY": "ST_RUKAI_1",
 "D_C07_RK_LILY": "ST_RUKAI_2"
};
window.DIALOG_MENUS_C07_CONTENT = {
 "D_C07_PAIWAN_IDLE": {
  "options": [
   {
    "text": "孔雀王子是什麼故事？",
    "dialog": "D_C07_PL_STORY",
    "when": {
     "any": [
      {
       "active": "Q4_C07_M1"
      },
      {
       "quest": "Q4_C07_M1"
      }
     ]
    }
   },
   {
    "text": "再見"
   }
  ]
 },
 "D_C07_PAIWAN_IDLE_END": {
  "options": [
   {
    "text": "孔雀王子是什麼故事？",
    "dialog": "D_C07_PL_STORY"
   },
   {
    "text": "再見"
   }
  ]
 },
 "D_C07_PL_SIS_AFTER": {
  "options": [
   {
    "text": "再聽一次故事",
    "dialog": "D_C07_PL_STORY"
   },
   {
    "text": "再見"
   }
  ]
 },
 "D_C07_PL_TEACHER_MENU": {
  "options": [
   {
    "text": "繼續找"
   },
   {
    "text": "我想先回去",
    "dialog": "D_C07_X_TEACHER_GO",
    "to": "PL1",
    "tx": 7,
    "ty": 39
   }
  ]
 },
 "D_C07_SIGN_PL_BACK": {
  "options": [
   {
    "text": "回到入口",
    "to": "PL1",
    "tx": 7,
    "ty": 39
   },
   {
    "text": "再看看"
   }
  ]
 },
 "D_C07_SIGN_RK_SIGN_UP": {
  "options": [
   {
    "text": "回到公車站",
    "to": "RK1",
    "tx": 30,
    "ty": 40
   },
   {
    "text": "再看看"
   }
  ]
 },
 "D_C07_X_RKSIGN_ASK": {
  "options": [
   {
    "text": "插回去",
    "pick": true
   },
   {
    "text": "先不要"
   }
  ]
 },
 "D_C07_RK_BUSSTOP": {
  "options": [
   {
    "text": "坐回屏東市",
    "to": "P01",
    "tx": 21,
    "ty": 15
   },
   {
    "text": "再看看"
   }
  ]
 },
 "D_C07_RK_ASK": {
  "next": "D_C07_RK_STORY"
 },
 "D_C07_RK_UNCLE_IDLE": {
  "options": [
   {
    "text": "再聽一次故事",
    "dialog": "D_C07_RK_STORY"
   },
   {
    "text": "百合花的故事",
    "dialog": "D_C07_RK_LILY",
    "when": {
     "flag": "ST_RUKAI_2"
    }
   },
   {
    "text": "再見"
   }
  ]
 }
};
window.ITEM_ON_GET_C07_CONTENT = {};
window.CH07_CONTENT_OVERLAY = {
 "npcs": {
  "P01": {
   "c07_station_staff": {
    "dialog": "D_C07_STATION_IDLE",
    "name": "車站站務員",
    "dialog_done": {
     "quest": "Q4_C07_M6",
     "dialog": "D_C07_STATION_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "all": [
        {
         "flag": "_dlg:D_C07_ARRIVE"
        },
        {
         "not": {
          "active": "Q4_C07_M1"
         }
        },
        {
         "not": {
          "quest": "Q4_C07_M1"
         }
        }
       ]
      },
      "dialog": "D_C07_STATION_IDLE_M0"
     },
     {
      "when": {
       "quest": "Q4_C07_M6"
      },
      "dialog": "D_C07_STATION_IDLE_END"
     },
     {
      "when": {
       "all": [
        {
         "any": [
          {
           "active": "Q4_C07_M1"
          },
          {
           "quest": "Q4_C07_M1"
          }
         ]
        },
        {
         "not": {
          "quest": "Q4_C07_M6"
         }
        }
       ]
      },
      "dialog": "D_C07_STATION_IDLE"
     }
    ]
   },
   "c07_guild": {
    "dialog": "D_C07_GUILD_IDLE",
    "name": "公會導師",
    "dialog_done": {
     "quest": "Q4_C07_M6",
     "dialog": "D_C07_GUILD_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "quest": "Q4_C07_M6"
      },
      "dialog": "D_C07_GUILD_IDLE_END"
     },
     {
      "when": {
       "not": {
        "quest": "Q4_C07_M6"
       }
      },
      "dialog": "D_C07_GUILD_IDLE"
     }
    ]
   },
   "c07_snack": {
    "dialog": "D_C07_SNACK_IDLE",
    "name": "名產攤阿姨"
   },
   "c07_cafe_clerk": {
    "dialog": "D_C07_CAFE_IDLE",
    "name": "咖啡店店員",
    "dialog_done": {
     "quest": "Q4_C07_M6",
     "dialog": "D_C07_CAFE_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "not": {
        "quest": "Q4_C07_M1"
       }
      },
      "dialog": "D_C07_CAFE_IDLE"
     },
     {
      "when": {
       "quest": "Q4_C07_M6"
      },
      "dialog": "D_C07_CAFE_IDLE_END"
     },
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C07_M3"
        },
        {
         "not": {
          "quest": "Q4_C07_M6"
         }
        }
       ]
      },
      "dialog": "D_C07_CAFE_IDLE_MID"
     }
    ],
    "quest": "Q4_C07_M3",
    "quests": [
     "Q4_C07_M3"
    ]
   },
   "c07_backpacker": {
    "dialog": "D_C07_PACKER_IDLE",
    "name": "背包客",
    "dialog_done": {
     "quest": "Q4_C07_M6",
     "dialog": "D_C07_PACKER_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C07_M6"
        },
        {
         "quest": "Q4_C07_S3"
        }
       ]
      },
      "dialog": "D_C07_PACKER_IDLE_END"
     },
     {
      "when": {
       "all": [
        {
         "any": [
          {
           "not": {
            "quest": "Q4_C07_M1"
           }
          },
          {
           "quest": "Q4_C07_S3"
          }
         ]
        },
        {
         "not": {
          "quest": "Q4_C07_M6"
         }
        }
       ]
      },
      "dialog": "D_C07_PACKER_IDLE"
     }
    ],
    "quest": "Q4_C07_S3",
    "quests": [
     "Q4_C07_S3"
    ]
   },
   "c07_village_guide": {
    "dialog": "D_C07_VGUIDE_IDLE",
    "name": "園區解說阿姨",
    "dialog_done": {
     "quest": "Q4_C07_M6",
     "dialog": "D_C07_VGUIDE_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "quest": "Q4_C07_M6"
      },
      "dialog": "D_C07_VGUIDE_IDLE_END"
     },
     {
      "when": {
       "not": {
        "quest": "Q4_C07_M6"
       }
      },
      "dialog": "D_C07_VGUIDE_IDLE"
     }
    ]
   },
   "c07_mob_office": {
    "dialog": "D_C07_MOB_OFFICE",
    "name": "上班的大姊姊",
    "dialog_done": {
     "quest": "Q4_C07_M6",
     "dialog": "D_C07_MOB_OFFICE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "quest": "Q4_C07_M6"
      },
      "dialog": "D_C07_MOB_OFFICE_END"
     },
     {
      "when": {
       "not": {
        "quest": "Q4_C07_M6"
       }
      },
      "dialog": "D_C07_MOB_OFFICE"
     }
    ]
   },
   "c07_mob_grandpa": {
    "dialog": "D_C07_MOB_GRANDPA",
    "name": "下棋的阿公",
    "dialog_done": {
     "quest": "Q4_C07_M6",
     "dialog": "D_C07_MOB_GRANDPA_END"
    },
    "dialog_rules": [
     {
      "when": {
       "quest": "Q4_C07_M6"
      },
      "dialog": "D_C07_MOB_GRANDPA_END"
     },
     {
      "when": {
       "not": {
        "quest": "Q4_C07_M6"
       }
      },
      "dialog": "D_C07_MOB_GRANDPA"
     }
    ]
   },
   "c07_bus_driver": {
    "dialog": "D_C07_BUS_LOCKED",
    "name": "客運司機",
    "dialog_done": {
     "quest": "Q4_C07_M6",
     "dialog": "D_C07_BUS_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "all": [
        {
         "not": {
          "active": "Q4_C07_M1"
         }
        },
        {
         "not": {
          "quest": "Q4_C07_M1"
         }
        }
       ]
      },
      "dialog": "D_C07_BUS_WUTAI_LOCK"
     },
     {
      "when": {
       "all": [
        {
         "any": [
          {
           "active": "Q4_C07_M1"
          },
          {
           "quest": "Q4_C07_M1"
          }
         ]
        },
        {
         "not": {
          "quest": "Q4_C07_M2"
         }
        }
       ]
      },
      "dialog": "D_C07_BUS_LOCKED"
     },
     {
      "when": {
       "quest": "Q4_C07_M6"
      },
      "dialog": "D_C07_BUS_IDLE_END"
     },
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C07_M2"
        },
        {
         "not": {
          "quest": "Q4_C07_M6"
         }
        }
       ]
      },
      "dialog": "D_C07_BUS_IDLE"
     }
    ]
   },
   "c07_mob_scooter": {
    "dialog": "D_C07_MOB_SCOOTER",
    "name": "阿財",
    "dialog_done": {
     "quest": "Q4_C07_M6",
     "dialog": "D_C07_MOB_SCOOTER_END"
    },
    "dialog_rules": [
     {
      "when": {
       "quest": "Q4_C07_M6"
      },
      "dialog": "D_C07_MOB_SCOOTER_END"
     },
     {
      "when": {
       "not": {
        "quest": "Q4_C07_M6"
       }
      },
      "dialog": "D_C07_MOB_SCOOTER"
     }
    ]
   }
  },
  "P02": {
   "c07_park_staff": {
    "dialog": "D_C07_PSTAFF_IDLE",
    "name": "公園管理員",
    "dialog_done": {
     "quest": "Q4_C07_M6",
     "dialog": "D_C07_PSTAFF_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "not": {
        "quest": "Q4_C07_M4"
       }
      },
      "dialog": "D_C07_PSTAFF_IDLE"
     },
     {
      "when": {
       "active": "Q4_C07_M5"
      },
      "dialog": "D_C07_PSTAFF_WAIT"
     },
     {
      "when": {
       "quest": "Q4_C07_M5"
      },
      "dialog": "D_C07_PSTAFF_IDLE_END"
     }
    ],
    "quest": "Q4_C07_M5",
    "quests": [
     "Q4_C07_M5"
    ]
   },
   "c07_patrol": {
    "dialog": "D_C07_PATROL_IDLE",
    "name": "巡守隊叔叔",
    "dialog_done": {
     "quest": "Q4_C07_M6",
     "dialog": "D_C07_PATROL_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "not": {
        "quest": "Q4_C07_M5"
       }
      },
      "dialog": "D_C07_PATROL_IDLE"
     },
     {
      "when": {
       "active": "Q4_C07_M6"
      },
      "dialog": "D_C07_PATROL_M6WAIT"
     },
     {
      "when": {
       "quest": "Q4_C07_M6"
      },
      "dialog": "D_C07_PATROL_IDLE_END"
     }
    ],
    "quest": "Q4_C07_M6",
    "quests": [
     "Q4_C07_M6"
    ]
   },
   "c07_mob_kid": {
    "dialog": "D_C07_KID_IDLE",
    "name": "小猴",
    "dialog_done": {
     "quest": "Q4_C07_M6",
     "dialog": "D_C07_KID_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C07_M6"
        },
        {
         "quest": "Q4_C07_S6"
        }
       ]
      },
      "dialog": "D_C07_KID_IDLE_END"
     },
     {
      "when": {
       "all": [
        {
         "any": [
          {
           "not": {
            "quest": "Q4_C07_M1"
           }
          },
          {
           "quest": "Q4_C07_S6"
          }
         ]
        },
        {
         "not": {
          "quest": "Q4_C07_M6"
         }
        }
       ]
      },
      "dialog": "D_C07_KID_IDLE"
     }
    ],
    "quest": "Q4_C07_S6",
    "quests": [
     "Q4_C07_S6"
    ]
   },
   "c07_mob_runner": {
    "dialog": "D_C07_MOB_RUNNER",
    "name": "慢跑的大姊姊",
    "dialog_done": {
     "quest": "Q4_C07_M6",
     "dialog": "D_C07_MOB_RUNNER_END"
    },
    "dialog_rules": [
     {
      "when": {
       "quest": "Q4_C07_M6"
      },
      "dialog": "D_C07_MOB_RUNNER_END"
     },
     {
      "when": {
       "not": {
        "quest": "Q4_C07_M6"
       }
      },
      "dialog": "D_C07_MOB_RUNNER"
     }
    ]
   }
  },
  "P03": {
   "c07_night_staff": {
    "dialog": "D_C07_NIGHT_IDLE",
    "name": "夜間巡守阿姨",
    "dialog_done": {
     "quest": "Q4_C07_M6",
     "dialog": "D_C07_P03_AFTER"
    },
    "dialog_rules": [
     {
      "when": {
       "not": {
        "quest": "Q4_C07_M6"
       }
      },
      "dialog": "D_C07_NIGHT_IDLE"
     },
     {
      "when": {
       "quest": "Q4_C07_M6"
      },
      "dialog": "D_C07_P03_AFTER"
     }
    ]
   }
  },
  "P04": {
   "c07_liudui_guide": {
    "dialog": "D_C07_WIT2",
    "name": "導覽員姊姊",
    "dialog_done": {
     "quest": "Q4_C07_M6",
     "dialog": "D_C07_LGUIDE_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "not": {
        "quest": "Q4_C07_M1"
       }
      },
      "dialog": "D_C07_LGUIDE_IDLE"
     },
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C07_M1"
        },
        {
         "not": {
          "flag": "clue_hb_2"
         }
        }
       ]
      },
      "dialog": "D_C07_WIT2"
     },
     {
      "when": {
       "quest": "Q4_C07_M6"
      },
      "dialog": "D_C07_LGUIDE_IDLE_END"
     },
     {
      "when": {
       "all": [
        {
         "flag": "clue_hb_2"
        },
        {
         "not": {
          "quest": "Q4_C07_M6"
         }
        }
       ]
      },
      "dialog": "D_C07_LGUIDE_IDLE_MID"
     }
    ]
   },
   "c07_dye_aunt": {
    "dialog": "D_C07_DYE_IDLE",
    "name": "染布阿姨",
    "dialog_done": {
     "quest": "Q4_C07_M6",
     "dialog": "D_C07_DYE_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C07_M6"
        },
        {
         "quest": "Q4_C07_S1"
        }
       ]
      },
      "dialog": "D_C07_DYE_IDLE_END"
     },
     {
      "when": {
       "all": [
        {
         "any": [
          {
           "not": {
            "quest": "Q4_C07_M1"
           }
          },
          {
           "quest": "Q4_C07_S1"
          }
         ]
        },
        {
         "not": {
          "quest": "Q4_C07_M6"
         }
        }
       ]
      },
      "dialog": "D_C07_DYE_IDLE"
     }
    ],
    "quest": "Q4_C07_S1",
    "quests": [
     "Q4_C07_S1"
    ]
   },
   "c07_cyclist": {
    "dialog": "D_C07_CYCLE_IDLE",
    "name": "單車阿伯",
    "dialog_done": {
     "quest": "Q4_C07_M6",
     "dialog": "D_C07_CYCLE_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C07_M6"
        },
        {
         "quest": "Q4_C07_S8"
        }
       ]
      },
      "dialog": "D_C07_CYCLE_IDLE_END"
     },
     {
      "when": {
       "all": [
        {
         "any": [
          {
           "not": {
            "quest": "Q4_C07_M1"
           }
          },
          {
           "quest": "Q4_C07_S8"
          }
         ]
        },
        {
         "not": {
          "quest": "Q4_C07_M6"
         }
        }
       ]
      },
      "dialog": "D_C07_CYCLE_IDLE"
     }
    ],
    "quest": "Q4_C07_S8",
    "quests": [
     "Q4_C07_S8"
    ]
   },
   "c07_hakka_grandma": {
    "dialog": "D_C07_HAKKA_IDLE",
    "name": "客家阿婆",
    "dialog_done": {
     "quest": "Q4_C07_M6",
     "dialog": "D_C07_HAKKA_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "quest": "Q4_C07_M6"
      },
      "dialog": "D_C07_HAKKA_IDLE_END"
     },
     {
      "when": {
       "not": {
        "quest": "Q4_C07_M6"
       }
      },
      "dialog": "D_C07_HAKKA_IDLE"
     }
    ]
   },
   "c07_xiao_uncle": {
    "dialog": "D_C07_WIT3",
    "name": "蕭宅前的阿伯",
    "dialog_done": {
     "quest": "Q4_C07_M6",
     "dialog": "D_C07_XIAO_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "not": {
        "quest": "Q4_C07_M1"
       }
      },
      "dialog": "D_C07_XIAO_IDLE"
     },
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C07_M1"
        },
        {
         "not": {
          "flag": "clue_hb_3"
         }
        }
       ]
      },
      "dialog": "D_C07_WIT3"
     },
     {
      "when": {
       "quest": "Q4_C07_M6"
      },
      "dialog": "D_C07_XIAO_IDLE_END"
     },
     {
      "when": {
       "all": [
        {
         "flag": "clue_hb_3"
        },
        {
         "not": {
          "quest": "Q4_C07_M6"
         }
        }
       ]
      },
      "dialog": "D_C07_XIAO_IDLE_MID"
     }
    ]
   },
   "c07_wax_aunt": {
    "dialog": "D_C07_WAX_IDLE",
    "name": "蓮霧園阿姨",
    "dialog_done": {
     "quest": "Q4_C07_M6",
     "dialog": "D_C07_WAX_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C07_M6"
        },
        {
         "quest": "Q4_C07_S2"
        }
       ]
      },
      "dialog": "D_C07_WAX_IDLE_END"
     },
     {
      "when": {
       "all": [
        {
         "any": [
          {
           "not": {
            "quest": "Q4_C07_M1"
           }
          },
          {
           "quest": "Q4_C07_S2"
          }
         ]
        },
        {
         "not": {
          "quest": "Q4_C07_M6"
         }
        }
       ]
      },
      "dialog": "D_C07_WAX_IDLE"
     }
    ],
    "quest": "Q4_C07_S2",
    "quests": [
     "Q4_C07_S2"
    ]
   },
   "c07_temple_uncle": {
    "dialog": "D_C07_LIUGEN_IDLE",
    "name": "六根庄的阿伯",
    "dialog_done": {
     "quest": "Q4_C07_M6",
     "dialog": "D_C07_LIUGEN_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "quest": "Q4_C07_M6"
      },
      "dialog": "D_C07_LIUGEN_IDLE_END"
     },
     {
      "when": {
       "not": {
        "quest": "Q4_C07_M6"
       }
      },
      "dialog": "D_C07_LIUGEN_IDLE"
     }
    ]
   }
  },
  "P05": {
   "c07_auctioneer": {
    "dialog": "D_C07_TING_IDLE",
    "name": "阿廷",
    "dialog_done": {
     "quest": "Q4_C07_M6",
     "dialog": "D_C07_TING_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "not": {
        "quest": "Q4_C07_M1"
       }
      },
      "dialog": "D_C07_TING_IDLE"
     },
     {
      "when": {
       "all": [
        {
         "active": "Q4_C07_M2"
        },
        {
         "not": {
          "all": [
           {
            "flag": "_dlg:D_C07_PRICE_1"
           },
           {
            "flag": "_dlg:D_C07_PRICE_2"
           },
           {
            "flag": "_dlg:D_C07_PRICE_3"
           },
           {
            "flag": "_dlg:D_C07_PRICE_4"
           },
           {
            "flag": "_dlg:D_C07_PRICE_5"
           }
          ]
         }
        }
       ]
      },
      "dialog": "D_C07_TING_WAIT"
     },
     {
      "when": {
       "quest": "Q4_C07_M6"
      },
      "dialog": "D_C07_TING_IDLE_END"
     },
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C07_M2"
        },
        {
         "not": {
          "quest": "Q4_C07_M6"
         }
        }
       ]
      },
      "dialog": "D_C07_TING_IDLE_MID"
     }
    ],
    "quest": "Q4_C07_M2",
    "quests": [
     "Q4_C07_M2"
    ]
   },
   "c07_ice_uncle": {
    "dialog": "D_C07_ICE_IDLE",
    "name": "製冰的阿伯",
    "dialog_done": {
     "quest": "Q4_C07_M6",
     "dialog": "D_C07_ICE_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C07_M6"
        },
        {
         "quest": "Q4_C07_S4"
        }
       ]
      },
      "dialog": "D_C07_ICE_IDLE_END"
     },
     {
      "when": {
       "all": [
        {
         "any": [
          {
           "not": {
            "quest": "Q4_C07_M1"
           }
          },
          {
           "quest": "Q4_C07_S4"
          }
         ]
        },
        {
         "not": {
          "quest": "Q4_C07_M6"
         }
        }
       ]
      },
      "dialog": "D_C07_ICE_IDLE"
     }
    ],
    "quest": "Q4_C07_S4",
    "quests": [
     "Q4_C07_S4"
    ]
   },
   "c07_fisher": {
    "dialog": "D_C07_FISHER_IDLE",
    "dialog_done": {
     "quest": "Q4_C07_M6",
     "dialog": "D_C07_FISHER_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "quest": "Q4_C07_M6"
      },
      "dialog": "D_C07_FISHER_IDLE_END"
     },
     {
      "when": {
       "not": {
        "quest": "Q4_C07_M6"
       }
      },
      "dialog": "D_C07_FISHER_IDLE"
     }
    ]
   },
   "c07_mob_tourist": {
    "dialog": "D_C07_MOB_FAMILY",
    "name": "來看廟的一家人",
    "dialog_done": {
     "quest": "Q4_C07_M6",
     "dialog": "D_C07_MOB_FAMILY_END"
    },
    "dialog_rules": [
     {
      "when": {
       "quest": "Q4_C07_M6"
      },
      "dialog": "D_C07_MOB_FAMILY_END"
     },
     {
      "when": {
       "not": {
        "quest": "Q4_C07_M6"
       }
      },
      "dialog": "D_C07_MOB_FAMILY"
     }
    ]
   }
  },
  "P06": {
   "c07_paiwan_sis": {
    "dialog": "D_C07_PAIWAN_IDLE",
    "name": "排灣族姊姊",
    "dialog_done": {
     "quest": "Q4_C07_M6",
     "dialog": "D_C07_PAIWAN_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "all": [
        {
         "active": "Q4_C07_S5"
        }
       ]
      },
      "dialog": "D_C07_S5_WAIT"
     },
     {
      "when": {
       "all": [
        {
         "any": [
          {
           "active": "Q4_C07_M1"
          },
          {
           "quest": "Q4_C07_M1"
          }
         ]
        },
        {
         "not": {
          "active": "Q4_C07_S10"
         }
        },
        {
         "not": {
          "quest": "Q4_C07_S10"
         }
        },
        {
         "any": [
          {
           "active": "Q4_C07_S5"
          },
          {
           "quest": "Q4_C07_S5"
          },
          {
           "not": {
            "quest": "Q4_C07_M1"
           }
          }
         ]
        }
       ]
      },
      "dialog": "D_C07_PL_SIS_ASK"
     },
     {
      "when": {
       "quest": "Q4_C07_S10"
      },
      "dialog": "D_C07_PL_SIS_AFTER"
     },
     {
      "when": {
       "quest": "Q4_C07_M6"
      },
      "dialog": "D_C07_PAIWAN_IDLE_END"
     },
     {
      "when": {
       "not": {
        "quest": "Q4_C07_M6"
       }
      },
      "dialog": "D_C07_PAIWAN_IDLE"
     }
    ],
    "quest": "Q4_C07_S5",
    "quests": [
     "Q4_C07_S5"
    ]
   },
   "c07_hiker": {
    "dialog": "D_C07_HIKER_IDLE",
    "dialog_done": {
     "quest": "Q4_C07_M6",
     "dialog": "D_C07_HIKER_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "quest": "Q4_C07_M6"
      },
      "dialog": "D_C07_HIKER_IDLE_END"
     },
     {
      "when": {
       "not": {
        "quest": "Q4_C07_M6"
       }
      },
      "dialog": "D_C07_HIKER_IDLE"
     }
    ]
   },
   "c07_book_kid": {
    "dialog": "D_C07_PL_KID_LOCK",
    "name": "小羽",
    "dialog_done": {
     "quest": "Q4_C07_M6",
     "dialog": "D_C07_PL_AFTER"
    },
    "dialog_rules": [
     {
      "when": {
       "not": {
        "any": [
         {
          "active": "Q4_C07_M1"
         },
         {
          "quest": "Q4_C07_M1"
         }
        ]
       }
      },
      "dialog": "D_C07_PL_KID_LOCK"
     },
     {
      "when": {
       "quest": "Q4_C07_S10"
      },
      "dialog": "D_C07_PL_AFTER"
     },
     {
      "when": {
       "all": [
        {
         "active": "Q4_C07_S10"
        },
        {
         "not": {
          "all": [
           {
            "flag": "PZ_C07_PL_PAGE1"
           },
           {
            "flag": "PZ_C07_PL_PAGE2"
           },
           {
            "flag": "PZ_C07_PL_PAGE3"
           },
           {
            "flag": "PZ_C07_PL_PAGE4"
           }
          ]
         }
        }
       ]
      },
      "dialog": "D_C07_PL_KID_WAIT"
     }
    ],
    "quest": "Q4_C07_S10",
    "quests": [
     "Q4_C07_S10"
    ]
   },
   "c07_school_teacher": {
    "dialog": "D_C07_PL_TEACHER",
    "name": "小學老師",
    "dialog_done": {
     "quest": "Q4_C07_M6",
     "dialog": "D_C07_PL_TEACHER_MENU"
    },
    "dialog_rules": [
     {
      "when": {
       "all": [
        {
         "flag": "_dlg:D_C07_PL_END"
        },
        {
         "not": {
          "quest": "Q4_C07_S10"
         }
        }
       ]
      },
      "dialog": "D_C07_PL_TEACHER_P06"
     }
    ],
    "placements": [
     {
      "when": {
       "not": {
        "flag": "_dlg:D_C07_PL_END"
       }
      },
      "hidden": true
     }
    ]
   }
  },
  "PI1": {
   "c07_inn": {
    "dialog": "D_C07_INN_IDLE",
    "name": "旅店老闆娘",
    "dialog_done": {
     "quest": "Q4_C07_M6",
     "dialog": "D_C07_INN_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "quest": "Q4_C07_M6"
      },
      "dialog": "D_C07_INN_IDLE_END"
     },
     {
      "when": {
       "not": {
        "quest": "Q4_C07_M6"
       }
      },
      "dialog": "D_C07_INN_IDLE"
     }
    ]
   }
  },
  "PI2": {
   "c07_shop": {
    "dialog": "D_C07_SHOP_IDLE"
   },
   "c07_smith": {
    "dialog": "D_C07_SMITH_IDLE"
   }
  },
  "PI3": {
   "c07_hall_staff": {
    "dialog": "D_C07_HALL_IDLE",
    "name": "林姊姊",
    "dialog_done": {
     "quest": "Q4_C07_M6",
     "dialog": "D_C07_HALL_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "quest": "Q4_C07_M6"
      },
      "dialog": "D_C07_HALL_IDLE_END"
     },
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C07_M1"
        },
        {
         "not": {
          "quest": "Q4_C07_M6"
         }
        }
       ]
      },
      "dialog": "D_C07_HALL_IDLE"
     }
    ],
    "quest": "Q4_C07_M1",
    "quests": [
     "Q4_C07_M1"
    ]
   }
  },
  "PI4": {
   "c07_boat_guide": {
    "dialog": "D_C07_BGUIDE_IDLE",
    "name": "王船文化館解說員",
    "dialog_done": {
     "quest": "Q4_C07_M6",
     "dialog": "D_C07_BGUIDE_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C07_M6"
        },
        {
         "quest": "Q4_C07_S7"
        }
       ]
      },
      "dialog": "D_C07_BGUIDE_IDLE_END"
     },
     {
      "when": {
       "all": [
        {
         "any": [
          {
           "not": {
            "quest": "Q4_C07_M1"
           }
          },
          {
           "quest": "Q4_C07_S7"
          }
         ]
        },
        {
         "not": {
          "quest": "Q4_C07_M6"
         }
        }
       ]
      },
      "dialog": "D_C07_BGUIDE_IDLE"
     }
    ],
    "quest": "Q4_C07_S7",
    "quests": [
     "Q4_C07_S7"
    ]
   }
  },
  "PL1": {
   "c07_school_teacher": {
    "dialog": "D_C07_PL_TEACHER",
    "name": "小學老師",
    "dialog_done": {
     "quest": "Q4_C07_M6",
     "dialog": "D_C07_PL_TEACHER_MENU"
    },
    "dialog_rules": [
     {
      "when": {
       "not": {
        "flag": "_dlg:D_C07_PL_TEACHER"
       }
      },
      "dialog": "D_C07_PL_TEACHER"
     },
     {
      "when": {
       "flag": "_dlg:D_C07_PL_TEACHER"
      },
      "dialog": "D_C07_PL_TEACHER_MENU"
     }
    ]
   }
  },
  "RK1": {
   "c07_rukai_uncle": {
    "dialog": "D_C07_RK_ASK",
    "name": "霧臺阿伯",
    "dialog_done": {
     "quest": "Q4_C07_M6",
     "dialog": "D_C07_RK_UNCLE_IDLE"
    },
    "dialog_rules": [
     {
      "when": {
       "all": [
        {
         "active": "Q4_C07_S9"
        },
        {
         "not": {
          "all": [
           {
            "flag": "PZ_C07_RK_SIGN1"
           },
           {
            "flag": "PZ_C07_RK_SIGN2"
           },
           {
            "flag": "PZ_C07_RK_SIGN3"
           },
           {
            "flag": "PZ_C07_RK_SIGN4"
           },
           {
            "flag": "PZ_C07_RK_SIGN5"
           }
          ]
         }
        }
       ]
      },
      "dialog": "D_C07_RK_NOTYET"
     },
     {
      "when": {
       "all": [
        {
         "flag": "_dlg:D_C07_RK_ASK"
        },
        {
         "not": {
          "active": "Q4_C07_S9"
         }
        }
       ]
      },
      "dialog": "D_C07_RK_UNCLE_IDLE"
     }
    ],
    "quest": "Q4_C07_S9",
    "quests": [
     "Q4_C07_S9"
    ]
   }
  }
 },
 "notes": {
  "P05": {
   "46,14": {
    "dialog": "D_C07_PRICE_1",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C07_M2"
        }
       },
       {
        "flag": "_dlg:D_C07_PRICE_1"
       }
      ]
     },
     "dialog": "D_C07_DRAFT_NOTE_P05_46_14"
    }
   },
   "32,18": {
    "dialog": "D_C07_PRICE_2",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C07_M2"
        }
       },
       {
        "flag": "_dlg:D_C07_PRICE_2"
       }
      ]
     },
     "dialog": "D_C07_DRAFT_NOTE_P05_32_18"
    }
   },
   "49,10": {
    "dialog": "D_C07_PRICE_3",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C07_M2"
        }
       },
       {
        "flag": "_dlg:D_C07_PRICE_3"
       }
      ]
     },
     "dialog": "D_C07_DRAFT_NOTE_P05_49_10"
    }
   },
   "40,17": {
    "dialog": "D_C07_PRICE_4",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C07_M2"
        }
       },
       {
        "flag": "_dlg:D_C07_PRICE_4"
       }
      ]
     },
     "dialog": "D_C07_DRAFT_NOTE_P05_40_17"
    }
   },
   "29,12": {
    "dialog": "D_C07_PRICE_5",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C07_M2"
        }
       },
       {
        "flag": "_dlg:D_C07_PRICE_5"
       }
      ]
     },
     "dialog": "D_C07_DRAFT_NOTE_P05_29_12"
    }
   },
   "38,11": {
    "dialog": "D_C07_X_BOARD"
   }
  },
  "PD1": {
   "25,28": {
    "dialog": "D_C07_PD_SIGN"
   },
   "22,11": {
    "dialog": "D_C07_PD_RULE"
   },
   "34,11": {
    "dialog": "D_C07_PD_BULB_RULE"
   },
   "7,8": {
    "dialog": "D_C07_PD_BULB_BOX"
   },
   "32,25": {
    "dialog": "D_C07_PD_BULB_RACK"
   },
   "27,11": {
    "dialog": "D_C07_PD_BULB_RACK"
   },
   "18,19": {
    "dialog": "D_C07_PD_BULB_RACK"
   },
   "46,19": {
    "dialog": "D_C07_PD_BULB_RACK"
   },
   "21,14": {
    "dialog": "D_C07_PD_MARK_STORE"
   },
   "38,19": {
    "dialog": "D_C07_PD_MARK_POWER"
   },
   "33,11": {
    "dialog": "D_C07_PD_MARK_STAIR"
   },
   "16,19": {
    "dialog": "D_C07_PD_MARK_OLDROOM"
   },
   "46,14": {
    "dialog": "D_C07_PD_MARK_WIRE"
   },
   "55,25": {
    "dialog": "D_C07_PD_CRACK"
   }
  },
  "PD2": {
   "27,15": {
    "dialog": "D_C07_PD_RULE_SW"
   },
   "44,11": {
    "dialog": "D_C07_PD_ICE_POT"
   },
   "10,16": {
    "dialog": "D_C07_PD_ICE_RULE"
   },
   "12,2": {
    "dialog": "D_C07_PD_MAP_DARK"
   },
   "35,2": {
    "dialog": "D_C07_X_BENCH"
   },
   "41,11": {
    "dialog": "D_C07_X_BACKDOOR_LOCKED"
   },
   "13,21": {
    "dialog": "D_C07_PD_MARK_FROST"
   },
   "5,21": {
    "dialog": "D_C07_PD_FROSTWALL"
   },
   "33,21": {
    "dialog": "D_C07_PD_MARK_DRIP"
   }
  },
  "PL1": {
   "2,39": {
    "dialog": "D_C07_SIGN_PL_RULE"
   },
   "2,37": {
    "dialog": "D_C07_SIGN_PL_LAST"
   },
   "2,34": {
    "dialog": "D_C07_SIGN_PL_FEATHER"
   },
   "31,33": {
    "dialog": "D_C07_SIGN_PL_FEATHER"
   },
   "36,35": {
    "dialog": "D_C07_SIGN_PL_FEATHER"
   },
   "35,34": {
    "dialog": "D_C07_SIGN_PL_LAST"
   },
   "35,31": {
    "dialog": "D_C07_SIGN_PL_LAST"
   },
   "46,35": {
    "dialog": "D_C07_SIGN_PL_WRONG"
   },
   "36,29": {
    "dialog": "D_C07_X_PAGE_DONE"
   },
   "42,11": {
    "dialog": "D_C07_X_PAGE_DONE"
   },
   "9,9": {
    "dialog": "D_C07_SIGN_PL_FEATHER"
   },
   "8,15": {
    "dialog": "D_C07_SIGN_PL_FEATHER"
   },
   "5,10": {
    "dialog": "D_C07_SIGN_PL_LAST"
   },
   "5,7": {
    "dialog": "D_C07_SIGN_PL_LAST"
   },
   "6,24": {
    "dialog": "D_C07_SIGN_PL_WRONG"
   }
  },
  "PL2": {
   "44,34": {
    "dialog": "D_C07_SIGN_PL_BACK"
   },
   "23,13": {
    "dialog": "D_C07_X_PAGE_DONE"
   },
   "17,7": {
    "dialog": "D_C07_SIGN_PL_FEATHER"
   },
   "21,13": {
    "dialog": "D_C07_SIGN_PL_FEATHER"
   },
   "18,13": {
    "dialog": "D_C07_SIGN_PL_LAST"
   },
   "16,13": {
    "dialog": "D_C07_SIGN_PL_LAST"
   },
   "20,22": {
    "dialog": "D_C07_SIGN_PL_WRONG"
   },
   "13,33": {
    "dialog": "D_C07_X_PAGE_DONE"
   },
   "2,34": {
    "dialog": "D_C07_SIGN_PL_BACK"
   },
   "7,34": {
    "dialog": "D_C07_X_FEATHERS4"
   }
  },
  "RK1": {
   "37,33": {
    "dialog": "D_C07_SIGN_RK_RULE"
   },
   "37,35": {
    "dialog": "D_C07_SIGN_RK_BELL"
   },
   "24,35": {
    "dialog": "D_C07_SIGN_RK_HOUSE1"
   },
   "26,35": {
    "dialog": "D_C07_SIGN_RK_HOUSE2"
   },
   "27,34": {
    "dialog": "D_C07_SIGN_RK_HOUSE3"
   },
   "20,25": {
    "dialog": "D_C07_X_RKSIGN_DONE"
   },
   "14,20": {
    "dialog": "D_C07_X_PRINT_HOOF"
   },
   "18,19": {
    "dialog": "D_C07_X_PRINT_HOOF"
   },
   "20,20": {
    "dialog": "D_C07_X_PRINT_LEOPARD"
   },
   "15,19": {
    "dialog": "D_C07_SIGN_RK_BELL"
   },
   "5,23": {
    "dialog": "D_C07_SIGN_RK_WRONG"
   },
   "17,9": {
    "dialog": "D_C07_SIGN_RK_WRONG"
   },
   "29,18": {
    "dialog": "D_C07_X_RKSIGN_DONE"
   },
   "26,26": {
    "dialog": "D_C07_SIGN_RK_SIGN_UP"
   },
   "48,19": {
    "dialog": "D_C07_X_PRINT_HOOF"
   },
   "48,25": {
    "dialog": "D_C07_X_PRINT_HOOF"
   },
   "50,20": {
    "dialog": "D_C07_X_PRINT_LEOPARD"
   },
   "49,25": {
    "dialog": "D_C07_SIGN_RK_BELL"
   },
   "47,9": {
    "dialog": "D_C07_SIGN_RK_WRONG"
   },
   "47,34": {
    "dialog": "D_C07_SIGN_RK_WRONG"
   }
  },
  "RK2": {
   "18,33": {
    "dialog": "D_C07_SIGN_RK_SIGN_UP"
   },
   "28,33": {
    "dialog": "D_C07_SIGN_RK_EAGLE"
   },
   "18,34": {
    "dialog": "D_C07_X_RKSIGN_DONE"
   },
   "21,16": {
    "dialog": "D_C07_X_EAGLE"
   },
   "11,15": {
    "dialog": "D_C07_SIGN_RK_WRONG"
   },
   "38,3": {
    "dialog": "D_C07_X_EAGLE"
   },
   "24,6": {
    "dialog": "D_C07_SIGN_RK_WRONG"
   },
   "39,3": {
    "dialog": "D_C07_X_RKSIGN_DONE"
   },
   "43,3": {
    "dialog": "D_C07_SIGN_RK_STONE"
   },
   "44,3": {
    "dialog": "D_C07_SIGN_RK_STONE"
   },
   "43,6": {
    "dialog": "D_C07_SIGN_RK_STONE"
   },
   "44,6": {
    "dialog": "D_C07_SIGN_RK_STONE"
   },
   "43,9": {
    "dialog": "D_C07_RK_REST"
   },
   "44,9": {
    "dialog": "D_C07_RK_REST"
   },
   "46,1": {
    "dialog": "D_C07_SIGN_RK_BELL"
   },
   "40,8": {
    "dialog": "D_C07_X_RKSIGN_DONE"
   },
   "40,10": {
    "dialog": "D_C07_RK_BOAR"
   },
   "46,20": {
    "dialog": "D_C07_SIGN_RK_LILY"
   },
   "40,14": {
    "dialog": "D_C07_X_RAIL"
   }
  }
 },
 "chests": {
  "P01": {
   "C_P01_P": {
    "joke": "C_C07_JOKE_1"
   }
  },
  "P05": {
   "C_P05_P": {
    "joke": "C_C07_JOKE_2"
   }
  },
  "PD1": {
   "C_PD1_P": {
    "joke": "C_C07_JOKE_3"
   }
  }
 },
 "pushPuzzles": {},
 "triggers": {
  "P01": [
   {
    "id": "TR_C07_ARRIVE",
    "area": [
     11,
     13,
     3,
     3
    ],
    "dialog": "D_C07_ARRIVE",
    "requires": {
     "not": {
      "flag": "_dlg:D_C07_ARRIVE"
     }
    }
   }
  ],
  "P05": [
   {
    "id": "TR_C07_AGU_P05",
    "area": [
     44,
     2,
     6,
     3
    ],
    "dialog": "D_C07_AGU_P05",
    "requires": {
     "all": [
      {
       "not": {
        "flag": "_dlg:D_C07_AGU_P05"
       }
      },
      {
       "not": {
        "flag": "_dlg:D_C07_AGU_P05"
       }
      }
     ]
    }
   },
   {
    "id": "TR_C07_AGU_P05_E",
    "area": [
     68,
     20,
     3,
     4
    ],
    "dialog": "D_C07_AGU_P05",
    "requires": {
     "all": [
      {
       "not": {
        "flag": "_dlg:D_C07_AGU_P05"
       }
      },
      {
       "not": {
        "flag": "_dlg:D_C07_AGU_P05"
       }
      }
     ]
    }
   },
   {
    "id": "TR_C07_BOARD",
    "area": [
     51,
     27,
     5,
     2
    ],
    "dialog": "D_C07_P05_BOARD_EVENT",
    "requires": {
     "not": {
      "flag": "_dlg:D_C07_P05_BOARD_EVENT"
     }
    }
   }
  ],
  "PD1": [
   {
    "id": "TR_C07_AGU_PD",
    "area": [
     28,
     31,
     4,
     3
    ],
    "dialog": "D_C07_AGU_PD",
    "requires": {
     "not": {
      "flag": "_dlg:D_C07_AGU_PD"
     }
    }
   },
   {
    "id": "TR_C07_ELITE_A",
    "area": [
     50,
     9,
     8,
     7
    ],
    "dialog": "D_C07_ELITE_A",
    "requires": {
     "all": [
      {
       "not": {
        "boss": "c07_e_fusebox"
       }
      },
      {
       "not": {
        "flag": "_dlg:D_C07_ELITE_A"
       }
      }
     ]
    }
   },
   {
    "id": "TR_C07_FUSE",
    "area": [
     50,
     9,
     8,
     7
    ],
    "dialog": "D_C07_PD_FUSE",
    "requires": {
     "all": [
      {
       "boss": "c07_e_fusebox"
      },
      {
       "not": {
        "flag": "_dlg:D_C07_PD_FUSE"
       }
      }
     ]
    }
   }
  ],
  "P03": [
   {
    "id": "TR_C07_BOSS_ESCAPE",
    "area": [
     26,
     16,
     3,
     3
    ],
    "dialog": "D_C07_BOSS_ESCAPE",
    "requires": {
     "all": [
      {
       "boss": "b07_paipai"
      },
      {
       "not": {
        "flag": "_dlg:D_C07_BOSS_ESCAPE"
       }
      }
     ]
    },
    "to": "PI3",
    "tx": 15,
    "ty": 10
   }
  ],
  "PD2": [
   {
    "id": "TR_C07_PD_END",
    "area": [
     33,
     3,
     5,
     1
    ],
    "dialog": "D_C07_PD_END",
    "requires": {
     "all": [
      {
       "flag": "PZ_C07_C"
      },
      {
       "not": {
        "flag": "_dlg:D_C07_PD_END"
       }
      }
     ]
    }
   }
  ],
  "PL2": [
   {
    "id": "TR_C07_PL_END",
    "area": [
     2,
     29,
     11,
     6
    ],
    "dialog": "D_C07_PL_END",
    "requires": {
     "not": {
      "flag": "_dlg:D_C07_PL_END"
     }
    }
   },
   {
    "id": "TR_C07_PL_END_07A",
    "area": [
     2,
     29,
     11,
     6
    ],
    "dialog": "D_C07_PL_END_07A",
    "requires": {
     "all": [
      {
       "all": [
        {
         "flag": "_dlg:D_C07_PL_END"
        },
        {
         "flag": "PZ_C07_PL_PAGE1"
        },
        {
         "flag": "PZ_C07_PL_PAGE2"
        },
        {
         "flag": "PZ_C07_PL_PAGE3"
        },
        {
         "flag": "PZ_C07_PL_PAGE4"
        },
        {
         "not": {
          "flag": "_dlg:D_C07_PL_END_07"
         }
        }
       ]
      },
      {
       "not": {
        "flag": "_dlg:D_C07_PL_END_07A"
       }
      }
     ]
    }
   },
   {
    "id": "TR_C07_PL_END_07",
    "area": [
     2,
     29,
     11,
     6
    ],
    "dialog": "D_C07_PL_END_07",
    "requires": {
     "all": [
      {
       "all": [
        {
         "flag": "_dlg:D_C07_PL_END"
        },
        {
         "not": {
          "all": [
           {
            "flag": "PZ_C07_PL_PAGE1"
           },
           {
            "flag": "PZ_C07_PL_PAGE2"
           },
           {
            "flag": "PZ_C07_PL_PAGE3"
           },
           {
            "flag": "PZ_C07_PL_PAGE4"
           }
          ]
         }
        }
       ]
      },
      {
       "not": {
        "flag": "_dlg:D_C07_PL_END_07"
       }
      }
     ]
    }
   }
  ],
  "RK2": [
   {
    "id": "TR_C07_RK_EAGLE_SEE",
    "area": [
     22,
     13,
     3,
     3
    ],
    "dialog": "D_C07_RK_EAGLE_SEE",
    "requires": {
     "not": {
      "flag": "_dlg:D_C07_RK_EAGLE_SEE"
     }
    }
   },
   {
    "id": "TR_C07_RK_VIEW",
    "area": [
     40,
     14,
     7,
     7
    ],
    "dialog": "D_C07_RK_VIEW",
    "requires": {
     "all": [
      {
       "flag": "PZ_C07_RK_REST"
      },
      {
       "not": {
        "flag": "_dlg:D_C07_RK_VIEW"
       }
      }
     ]
    }
   },
   {
    "id": "TR_C07_RK_LILY",
    "area": [
     40,
     14,
     7,
     7
    ],
    "dialog": "D_C07_RK_LILY",
    "requires": {
     "all": [
      {
       "flag": "_dlg:D_C07_RK_VIEW"
      },
      {
       "not": {
        "flag": "_dlg:D_C07_RK_LILY"
       }
      }
     ]
    }
   }
  ]
 }
};
window.DIALOGS_PLACEHOLDER_CH07 = [];
