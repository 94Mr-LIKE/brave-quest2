/*
 * 勇者大冒險II — 第 3 章內容草稿：劇本對話 213 段、說話者、委託 14 個、對話旗標，以及疊在白模地圖上的 NPC／寶箱設定與觸發區
 * 由工具產生（python tools/build_chapter_maps.py --ch 3 第二遍，讀 content/ch03/*.json；那些檔由 node tools/build_chapter_content.js --ch 3 從細規格匯入），請勿手動修改
 * 除錯專用：不在 index.html 裡。
 */
window.DIALOGS_C03_CONTENT = {
 "D_C03_ARRIVE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "火車到了基隆。天空飄著細細的雨。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "預告卡說：雨港，港口邊最亮的地方！"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，最亮的地方……要問問在地人。"
  },
  {
   "who": "c03_guide_sis",
   "emotion": "開心",
   "text": "歡迎來基隆！你們在找什麼呢？"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "請問，港口邊最亮的地方是哪裡？"
  },
  {
   "who": "c03_guide_sis",
   "emotion": "平靜",
   "text": "中元祭時，主普壇開燈最亮。"
  },
  {
   "who": "c03_guide_sis",
   "emotion": "平靜",
   "text": "晚上的話，就是照著海的燈塔囉。"
  },
  {
   "who": "c03_guide_sis",
   "emotion": "擔心",
   "text": "對了，二沙灣砲台早上出事了。"
  },
  {
   "who": "c03_guide_sis",
   "emotion": "擔心",
   "text": "巡守員林大哥急得到處問人呢。"
  },
  {
   "who": "agu",
   "emotion": "驚訝",
   "text": "咕！說不定是怪盜！去找林大哥！"
  }
 ],
 "D_C03_M1A": [
  {
   "who": "c03_ranger",
   "emotion": "擔心",
   "text": "你們是博物館的小偵探？太好了！"
  },
  {
   "who": "c03_ranger",
   "emotion": "擔心",
   "text": "城門上「海門天險」四個字不見了！"
  },
  {
   "who": "hero",
   "emotion": "驚訝",
   "text": "城門上面空空的，只有一張藍色卡片。"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「海門天險門額，我借走了，一定會還。」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「——怪盜夜光鷗」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「附註：四個字好重，螃蟹搬得好累。」"
  },
  {
   "who": "classmate",
   "emotion": "生氣",
   "text": "又是他！連城門上的字都借！"
  },
  {
   "who": "c03_ranger",
   "emotion": "平靜",
   "text": "查案子，要懂天氣、地形和地圖。"
  },
  {
   "who": "c03_ranger",
   "emotion": "平靜",
   "text": "先答 2 題社會，讓我看看你們的本事！"
  }
 ],
 "D_C03_M1B": [
  {
   "who": "c03_ranger",
   "emotion": "開心",
   "text": "答得好！我也查到，他是從步道進來的。"
  },
  {
   "who": "c03_ranger",
   "emotion": "平靜",
   "text": "門額是城門的一部分，是古蹟喔。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，古蹟不能敲、不能刻、不能拿。"
  },
  {
   "who": "c03_ranger",
   "emotion": "擔心",
   "text": "聽說港邊做水燈頭的阿福伯，"
  },
  {
   "who": "c03_ranger",
   "emotion": "擔心",
   "text": "也遇到奇怪的螃蟹機關。"
  },
  {
   "who": "c03_ranger",
   "emotion": "平靜",
   "text": "等一下也回來找我，我教你們燈塔的事。"
  }
 ],
 "D_C03_M2A": [
  {
   "who": "c03_lantern_uncle",
   "emotion": "擔心",
   "text": "唉，今晚要放水燈，這下慘了。"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "阿福伯，發生什麼事了？"
  },
  {
   "who": "c03_lantern_uncle",
   "emotion": "擔心",
   "text": "一隻大螃蟹機關，卡在往海邊的路上。"
  },
  {
   "who": "c03_lantern_uncle",
   "emotion": "擔心",
   "text": "水燈頭的車子，過不去啊。"
  },
  {
   "who": "c03_lantern_uncle",
   "emotion": "平靜",
   "text": "機關身上有 4 個鑰匙孔。"
  },
  {
   "who": "c03_lantern_uncle",
   "emotion": "平靜",
   "text": "鑰匙被發條浮標頂走了，漂到海邊。"
  },
  {
   "who": "c03_lantern_uncle",
   "emotion": "神祕",
   "text": "對了，我昨天看到一個怪人喔。"
  },
  {
   "who": "c03_lantern_uncle",
   "emotion": "平靜",
   "text": "他拿望遠鏡看海，看好久好久。"
  },
  {
   "who": "c03_lantern_uncle",
   "emotion": "平靜",
   "text": "說在數有幾艘船回來。"
  },
  {
   "who": "agu",
   "emotion": "神祕",
   "text": "咕！這是線索，阿哲記下來。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "記好了！望遠鏡、數船！"
  }
 ],
 "D_C03_M2_MACHINE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "大螃蟹機關擋在路中間，喀啦喀啦響。"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "一、二、三、四，鑰匙全部插進去！"
  },
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "螃蟹的腳一隻一隻收起來，不動了。"
  },
  {
   "who": "hero",
   "emotion": "驚訝",
   "text": "螃蟹背上的齒輪，刻著一隻海鷗！"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，水燈頭是大家做的，我們不要碰。"
  },
  {
   "who": "c03_lantern_uncle",
   "emotion": "開心",
   "text": "路通了！大家，推車囉！"
  }
 ],
 "D_C03_LANTERN_SHOW": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "鑼鼓聲裡，一座座水燈頭來到海邊。"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "水燈頭好像一棟一棟小房子！"
  },
  {
   "who": "agu",
   "emotion": "開心",
   "text": "咕，每一座都是大家一起做的。"
  },
  {
   "who": "c03_mob_staff",
   "emotion": "平靜",
   "text": "小朋友站觀看區看，比較安全喔。"
  },
  {
   "who": "c03_lantern_uncle",
   "emotion": "平靜",
   "text": "天黑以後，大人們照傳統送水燈下海。"
  },
  {
   "who": "c03_lantern_uncle",
   "emotion": "開心",
   "text": "點亮以後，讓它隨著潮水漂出去。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "天黑了。遠遠的海上，亮起點點火光。"
  },
  {
   "who": "hero",
   "emotion": "開心",
   "text": "好多人一起來看，好熱鬧。"
  },
  {
   "who": "c03_lantern_uncle",
   "emotion": "開心",
   "text": "多謝你！",
   "taigi": "To-siā lí!"
  }
 ],
 "D_C03_M2B": [
  {
   "who": "c03_lantern_uncle",
   "emotion": "開心",
   "text": "今年的水燈，也順利出發了。"
  },
  {
   "who": "c03_lantern_uncle",
   "emotion": "平靜",
   "text": "有空來工作坊坐，我教你看竹骨。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "放完水燈，肚子好餓，想吃營養三明治！"
  }
 ],
 "D_C03_K06_CROWD": [
  {
   "who": "c03_mob_crowd1",
   "emotion": "開心",
   "text": "我每年都來看，看了五十年囉。"
  }
 ],
 "D_C03_MOB_CROWD2": [
  {
   "who": "c03_mob_crowd2",
   "emotion": "開心",
   "text": "我是基隆人，特地回來看水燈！"
  }
 ],
 "D_C03_MOB_STAFF": [
  {
   "who": "c03_mob_staff",
   "emotion": "平靜",
   "text": "請在柵欄外面看，不要靠近海邊喔。"
  }
 ],
 "D_C03_K06_AFTER": [
  {
   "who": "c03_mob_crowd1",
   "emotion": "平靜",
   "text": "放水燈結束了，海邊安靜下來了。"
  }
 ],
 "D_C03_MOB_CROWD2_END": [
  {
   "who": "c03_mob_crowd2",
   "emotion": "開心",
   "text": "照片拍好了，明年再回來！"
  }
 ],
 "D_C03_MOB_STAFF_END": [
  {
   "who": "c03_mob_staff",
   "emotion": "平靜",
   "text": "活動結束了，大家慢慢走喔。"
  }
 ],
 "D_C03_STATION_IDLE": [
  {
   "who": "c03_station_staff",
   "emotion": "平靜",
   "text": "要回平溪線那邊，在這裡坐火車。"
  }
 ],
 "D_C03_STATION_IDLE_END": [
  {
   "who": "c03_station_staff",
   "emotion": "開心",
   "text": "要去下一站了嗎？車票拿好喔。"
  }
 ],
 "D_C03_MOB_BUS": [
  {
   "who": "c03_mob_bus",
   "emotion": "平靜",
   "text": "這班公車開到望海巷的海邊喔。"
  }
 ],
 "D_C03_MOB_BUS_END": [
  {
   "who": "c03_mob_bus",
   "emotion": "開心",
   "text": "放水燈那天，車上擠滿了人呢。"
  }
 ],
 "D_C03_GUILD_IDLE": [
  {
   "who": "c03_guild",
   "emotion": "開心",
   "text": "這裡是冒險者公會的基隆攤位。"
  },
  {
   "who": "c03_guild",
   "emotion": "平靜",
   "text": "見習到 Lv10，就能轉成初級職業。"
  },
  {
   "who": "c03_guild",
   "emotion": "平靜",
   "text": "想轉職，要到第 2 章的板橋找公會導師。"
  },
  {
   "who": "c03_guild",
   "emotion": "平靜",
   "text": "轉職不用錢，轉完會回到 Lv1。"
  },
  {
   "who": "c03_guild",
   "emotion": "平靜",
   "text": "能力會留下大部分：10 分留 7 分。"
  },
  {
   "who": "c03_guild",
   "emotion": "平靜",
   "text": "先追怪盜再轉也可以，你自己決定。"
  }
 ],
 "D_C03_GUILD_IDLE_END": [
  {
   "who": "c03_guild",
   "emotion": "開心",
   "text": "聽說你們找回門額了，了不起！"
  },
  {
   "who": "c03_guild",
   "emotion": "平靜",
   "text": "想轉職，到第 2 章的板橋找公會導師喔。"
  }
 ],
 "D_C03_GUILD_LOCKED": [
  {
   "who": "c03_guild",
   "emotion": "平靜",
   "text": "見習到 Lv10 再來，我等你喔。"
  }
 ],
 "D_C03_GUILD_DONE": [
  {
   "who": "c03_guild",
   "emotion": "開心",
   "text": "恭喜！從 Lv1 重新出發吧。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，碼頭那邊的繩子怪最好練。"
  }
 ],
 "D_C03_PRANK_K01": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "砰！跳出一個發條彈簧小丑！"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "嚇我一跳……裡面還有一張笑話卡！"
  }
 ],
 "D_C03_PRANK_K03": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "噗咻！噴出一陣水霧！"
  },
  {
   "who": "agu",
   "emotion": "生氣",
   "text": "咕！我的羽毛濕掉了啦！"
  }
 ],
 "D_C03_PRANK_K05": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "一隻發條青蛙跳了兩下，停住了。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "青蛙嘴裡咬著一張笑話卡耶！"
  }
 ],
 "D_C03_CARD_KI1_RAIN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "（知識卡）秋冬吹東北季風，基隆常下雨。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "（知識卡）所以大家叫它「雨港」。"
  }
 ],
 "D_C03_CARD_KI2_LANTERN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "（知識卡）水燈頭是各姓宗親會準備的。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "（知識卡）遊行完送到海邊，隨潮水漂流。"
  }
 ],
 "D_C03_CARD_KI3_PORT": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "（知識卡）船進港時，左邊燈杆是綠色，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "（知識卡）右邊是紅色，從中間開進去。"
  }
 ],
 "D_C03_M3A": [
  {
   "who": "c03_ranger",
   "emotion": "平靜",
   "text": "說到燈塔，我想起一件怪事。"
  },
  {
   "who": "c03_ranger",
   "emotion": "神祕",
   "text": "前天傍晚，有人穿深藍色制服，"
  },
  {
   "who": "c03_ranger",
   "emotion": "神祕",
   "text": "拿著好大的手電筒，一直問幾點天黑。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "記下來：深藍制服、大手電筒！"
  },
  {
   "who": "c03_ranger",
   "emotion": "平靜",
   "text": "好，現在上燈塔課。你們知道嗎？"
  },
  {
   "who": "c03_ranger",
   "emotion": "平靜",
   "text": "每座燈塔的燈，閃的方式都不一樣。"
  },
  {
   "who": "c03_ranger",
   "emotion": "平靜",
   "text": "船看閃法，就知道是哪一座燈塔。"
  },
  {
   "who": "c03_ranger",
   "emotion": "平靜",
   "text": "就能知道自己的船在哪裡。"
  },
  {
   "who": "c03_ranger",
   "emotion": "平靜",
   "text": "有燈塔的指引，船仔才會當平安入港。",
   "taigi": "Ū ting-thah ê tsí-ín, tsûn-á tsiah ē-tàng pîng-an ji̍p káng."
  },
  {
   "who": "c03_ranger",
   "emotion": "開心",
   "text": "出海還要懂天氣和水。來，考你們 3 題！"
  }
 ],
 "D_C03_M3B": [
  {
   "who": "c03_ranger",
   "emotion": "開心",
   "text": "全對！你們可以當小船長了。"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "基隆燈塔是一短、一長，對不對？"
  },
  {
   "who": "c03_ranger",
   "emotion": "開心",
   "text": "對！很像摩斯密碼的「A」。"
  },
  {
   "who": "agu",
   "emotion": "神祕",
   "text": "咕，這個要記住，說不定用得到。"
  },
  {
   "who": "c03_ranger",
   "emotion": "平靜",
   "text": "要去燈塔，我開巡邏車繞港載你們。"
  },
  {
   "who": "c03_ranger",
   "emotion": "平靜",
   "text": "仙洞巖那裡釣魚的人多，去問問。"
  }
 ],
 "D_C03_WIT3": [
  {
   "who": "c03_angler",
   "emotion": "平靜",
   "text": "噓——小聲一點，魚會跑掉。"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "阿伯，您有看到奇怪的人嗎？"
  },
  {
   "who": "c03_angler",
   "emotion": "神祕",
   "text": "有啊。他的燈一閃一閃的，"
  },
  {
   "who": "c03_angler",
   "emotion": "神祕",
   "text": "好像在跟海上的船打招呼。"
  },
  {
   "who": "c03_angler",
   "emotion": "平靜",
   "text": "可是閃得亂七八糟，一點都不整齊。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "記好了！燈一閃一閃、跟船打招呼！"
  }
 ],
 "D_C03_M4A": [
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "{name}，我們來整理偵探筆記！"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "林大哥、阿福伯說的，我都記好了。"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "還要再問一個人，在仙洞巖釣魚。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，問完再一起推理。"
  }
 ],
 "D_C03_M4_ASK": [
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "深藍制服、大手電筒、問幾點天黑。"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "拿望遠鏡數船、燈一閃一閃。"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "天黑才上班，看著海和船……"
  },
  {
   "who": "agu",
   "emotion": "神祕",
   "text": "咕，他扮成什麼人呢？"
  }
 ],
 "D_C03_M4_WRONG": [
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "嗯……這樣「天黑才上班」說不通耶。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，再看一次筆記，慢慢想。"
  }
 ],
 "D_C03_M4B": [
  {
   "who": "hero",
   "emotion": "開心",
   "text": "是燈塔看守人！天黑要顧燈、看船。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "我也這樣想！先寫進筆記！"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，可是門額藏在哪裡呢？"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "獅球嶺有巡守隊，去問問阿伯吧！"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "從基隆港往下走，南邊就是獅球嶺。"
  }
 ],
 "D_C03_M5L": [
  {
   "who": "c03_tunnel_uncle",
   "emotion": "平靜",
   "text": "隧道？裡面很暗，不能隨便進去。"
  },
  {
   "who": "c03_tunnel_uncle",
   "emotion": "平靜",
   "text": "先把你們的案子弄清楚，再來找我。"
  }
 ],
 "D_C03_M5A": [
  {
   "who": "c03_tunnel_uncle",
   "emotion": "擔心",
   "text": "隧道口的鐵柵，昨晚被撬開了。"
  },
  {
   "who": "c03_tunnel_uncle",
   "emotion": "擔心",
   "text": "裡面一直傳出喀啦喀啦的聲音。"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "是燈塔看守人……不，是怪盜吧！"
  },
  {
   "who": "c03_tunnel_uncle",
   "emotion": "平靜",
   "text": "我陪你們到門口。裡面要自己小心。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，隧道裡沒有小地圖，要記路。"
  },
  {
   "who": "c03_tunnel_uncle",
   "emotion": "平靜",
   "text": "累了就回入口休息，可以重來。"
  }
 ],
 "D_C03_KD_ENTER": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，天花板有蝙蝠在睡覺，小聲一點。"
  },
  {
   "who": "classmate",
   "emotion": "擔心",
   "text": "好暗……我抓著阿咕的翅膀喔。"
  }
 ],
 "D_C03_KD_PUMP": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "咕嚕咕嚕！抽水機機關把積水吸過來！"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，叫我嗎？不是啦，是它在響！"
  }
 ],
 "D_C03_KD_PUMP_DOWN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "咕嚕號安靜下來了，排水閘門可以拉了。"
  }
 ],
 "D_C03_KD_DOOR_A": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "門上有一個三位數的轉盤鎖。"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "說明板：「三塊號誌牌的角加起來。」"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "{name}，筆記我來念，你來算！"
  }
 ],
 "D_C03_KD_SIGN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "舊號誌牌上畫著一個角和一把量角器。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，一條邊對準 0，看另一條邊。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "我把這個角度抄進筆記了！"
  }
 ],
 "D_C03_KD_DOOR_A_OK": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "喀！門 A 打開了，有一條往下的坡道。"
  },
  {
   "who": "hero",
   "emotion": "開心",
   "text": "角度量對了，門就開了！"
  }
 ],
 "D_C03_KD_DOOR_A_NG": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "轉盤咔噠一聲，轉回原位。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，沒關係，再去看一次號誌牌。"
  }
 ],
 "D_C03_KD_DOOR_B": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "門上有四個轉盤，旁邊有說明板。"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「照雨水流的順序，轉出水槽的號碼。」"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "水槽的說明，我念給你聽！"
  }
 ],
 "D_C03_KD_DOOR_B_OK": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "嘩啦！水流進門裡，門 B 升起來了。"
  }
 ],
 "D_C03_KD_DOOR_B_NG": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "水槽的水退回去了，可以再試一次。"
  }
 ],
 "D_C03_KD_KALA": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "一個大鎖頭機關擋在門前，冒著火花！"
  },
  {
   "who": "agu",
   "emotion": "驚訝",
   "text": "咕！是發條密碼鎖喀啦號！"
  }
 ],
 "D_C03_KD_KALA_DOWN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "喀啦號的發條鬆了，掉下一顆小齒輪。"
  }
 ],
 "D_C03_KD_DOOR_C": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "大圓轉盤上畫著四種水，沒有字。"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "要照雨水流的順序，算轉了幾度。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "水槽和角度，兩個一起用！"
  }
 ],
 "D_C03_KD_DRAIN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "說明板：「水會往低的地方流。」"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，先開哪一個閘門好呢？"
  }
 ],
 "D_C03_KD_DRAIN_OK": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "嘩啦啦……上面的積水也流走，路通了！"
  }
 ],
 "D_C03_KD_DRAIN_NG": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "水又漲回來，轉盤自己轉回原位。"
  }
 ],
 "D_C03_TUNNEL_END": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "嘎——北邊的鐵柵打開了，外面有光。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "門後是一張工作檯，放滿螃蟹零件。"
  },
  {
   "who": "hero",
   "emotion": "驚訝",
   "text": "這張藍圖，畫著背著燈塔的螃蟹！"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "這裡有紙條：「今晚，燈塔下見。」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「附註：門額太重，我先放燈塔那邊。」"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "這條路回港邊好快！是捷徑耶！"
  }
 ],
 "D_C03_M6A": [
  {
   "who": "c03_light_vol",
   "emotion": "平靜",
   "text": "晚安。燈塔今天也準時亮了喔。"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "請問，這裡有一位燈塔看守人嗎？"
  },
  {
   "who": "c03_light_vol",
   "emotion": "平靜",
   "text": "真正的看守人，在燈塔裡值班呀。"
  },
  {
   "who": "c03_light_vol",
   "emotion": "擔心",
   "text": "可是外面那位穿制服的，我沒見過。"
  },
  {
   "who": "agu",
   "emotion": "神祕",
   "text": "咕……就是他！"
  }
 ],
 "D_C03_M6B": [
  {
   "who": "c03_ranger",
   "emotion": "驚訝",
   "text": "門額回來了！一點都沒有壞！"
  },
  {
   "who": "c03_restorer",
   "emotion": "平靜",
   "text": "交給我們，我們小心放回城門上。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，我們在旁邊看就好。"
  },
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "「海門天險」四個字，回到了城門上。"
  },
  {
   "who": "c03_ranger",
   "emotion": "開心",
   "text": "謝謝你們！港口的門又守住了。"
  },
  {
   "who": "director",
   "emotion": "開心",
   "text": "（通訊）辛苦了！第 3 枚文物守護章！"
  },
  {
   "who": "director",
   "emotion": "平靜",
   "text": "（通訊）預告卡寫了什麼？念給我聽。"
  }
 ],
 "D_C03_GUIDE_IDLE": [
  {
   "who": "c03_guide_sis",
   "emotion": "平靜",
   "text": "基隆港的船，進進出出好忙喔。"
  },
  {
   "who": "c03_guide_sis",
   "emotion": "平靜",
   "text": "地標的牌子按 Ⓐ，可以看介紹。"
  }
 ],
 "D_C03_GUIDE_IDLE_END": [
  {
   "who": "c03_guide_sis",
   "emotion": "開心",
   "text": "門額找回來了？你們好厲害！"
  }
 ],
 "D_C03_LANTERN_IDLE": [
  {
   "who": "c03_lantern_uncle",
   "emotion": "擔心",
   "text": "水燈頭要準時到海邊才行。"
  }
 ],
 "D_C03_LANTERN_IDLE_END": [
  {
   "who": "c03_lantern_uncle",
   "emotion": "開心",
   "text": "竹骨要先紮好，紙才糊得漂亮。"
  },
  {
   "who": "c03_lantern_uncle",
   "emotion": "平靜",
   "text": "明年再來看水燈喔。"
  }
 ],
 "D_C03_APPR_IDLE": [
  {
   "who": "c03_apprentice",
   "emotion": "平靜",
   "text": "我在跟阿福伯學做水燈頭。"
  },
  {
   "who": "c03_apprentice",
   "emotion": "擔心",
   "text": "字寫錯一筆，就要重貼一張紙。"
  }
 ],
 "D_C03_APPR_IDLE_END": [
  {
   "who": "c03_apprentice",
   "emotion": "開心",
   "text": "我以後也想當做燈的師傅！"
  }
 ],
 "D_C03_CLAN_IDLE": [
  {
   "who": "c03_clan_aunt",
   "emotion": "開心",
   "text": "今年輪到我們宗親會辦，好忙喔。"
  },
  {
   "who": "c03_clan_aunt",
   "emotion": "平靜",
   "text": "主普壇是大家看的，不能爬上去喔。"
  }
 ],
 "D_C03_CLAN_IDLE_END": [
  {
   "who": "c03_clan_aunt",
   "emotion": "開心",
   "text": "明年換別的宗親會，大家輪流。"
  },
  {
   "who": "c03_clan_aunt",
   "emotion": "開心",
   "text": "慶讚中元，大家平平安安！"
  }
 ],
 "D_C03_INN_IDLE": [
  {
   "who": "c03_inn",
   "emotion": "平靜",
   "text": "淋濕了吧？先休息一下。"
  },
  {
   "who": "c03_inn",
   "emotion": "平靜",
   "text": "陳館長有打電話，叫我照顧你們。"
  }
 ],
 "D_C03_INN_IDLE_END": [
  {
   "who": "c03_inn",
   "emotion": "開心",
   "text": "下一站要去哪裡？路上小心喔。"
  }
 ],
 "D_C03_SHOP_IDLE": [
  {
   "who": "c03_shop",
   "emotion": "平靜",
   "text": "基隆常下雨，藥水和雨衣都要帶。"
  }
 ],
 "D_C03_SMITH_IDLE": [
  {
   "who": "c03_smith",
   "emotion": "平靜",
   "text": "我以前修漁船，現在改修裝備。"
  }
 ],
 "D_C03_SNACK_IDLE": [
  {
   "who": "c03_snack",
   "emotion": "開心",
   "text": "營養三明治、天婦羅，要不要？"
  }
 ],
 "D_C03_SHOP2_IDLE": [
  {
   "who": "c03_shop2",
   "emotion": "開心",
   "text": "帶點名產回去給家人吧！"
  }
 ],
 "D_C03_UMB_IDLE": [
  {
   "who": "c03_umbrella_grandma",
   "emotion": "平靜",
   "text": "欲落雨矣，出門愛紮雨傘。",
   "taigi": "Beh lo̍h-hōo--ah, tshut-mn̂g ài tsah hōo-suànn."
  },
  {
   "who": "c03_umbrella_grandma",
   "emotion": "平靜",
   "text": "（快下雨了，出門要帶雨傘。）"
  }
 ],
 "D_C03_UMB_IDLE_END": [
  {
   "who": "c03_umbrella_grandma",
   "emotion": "開心",
   "text": "雨停了，港口的天空好亮喔。"
  }
 ],
 "D_C03_PORTKID_IDLE": [
  {
   "who": "c03_port_kid",
   "emotion": "開心",
   "text": "我爸爸在港口工作，每天看大船！"
  }
 ],
 "D_C03_PORTKID_IDLE_END": [
  {
   "who": "c03_port_kid",
   "emotion": "開心",
   "text": "我跟外國人說 Hello，他笑了！"
  }
 ],
 "D_C03_PARK_IDLE": [
  {
   "who": "c03_park_uncle",
   "emotion": "擔心",
   "text": "我的帽子被繩子怪甩走了啦。"
  }
 ],
 "D_C03_PARK_IDLE_END": [
  {
   "who": "c03_park_uncle",
   "emotion": "開心",
   "text": "每天走公園的階梯，腳很有力！"
  }
 ],
 "D_C03_PHOTO_IDLE": [
  {
   "who": "c03_photo_sis",
   "emotion": "開心",
   "text": "我專程來拍中元祭的燈！"
  },
  {
   "who": "c03_photo_sis",
   "emotion": "平靜",
   "text": "拍照也要讓開路，不能擋到別人。"
  }
 ],
 "D_C03_PHOTO_IDLE_END": [
  {
   "who": "c03_photo_sis",
   "emotion": "開心",
   "text": "放水燈的照片，拍得好漂亮！"
  }
 ],
 "D_C03_FERRY_IDLE": [
  {
   "who": "c03_ferry_staff",
   "emotion": "平靜",
   "text": "從這裡坐船，可以去很遠的島喔。"
  }
 ],
 "D_C03_TOURIST_IDLE": [
  {
   "who": "c03_tourist",
   "emotion": "開心",
   "text": "Hello! Is this Keelung?"
  },
  {
   "who": "hero",
   "emotion": "開心",
   "text": "Yes! 這裡是基隆！"
  }
 ],
 "D_C03_TOURIST_IDLE_END": [
  {
   "who": "c03_tourist",
   "emotion": "開心",
   "text": "Thank you! I like Keelung!"
  }
 ],
 "D_C03_RANGER_IDLE": [
  {
   "who": "c03_ranger",
   "emotion": "擔心",
   "text": "城門上空空的，看了好難過。"
  }
 ],
 "D_C03_RANGER_IDLE_END": [
  {
   "who": "c03_ranger",
   "emotion": "開心",
   "text": "四個字回來了，城門又有精神了。"
  }
 ],
 "D_C03_HIKER_IDLE": [
  {
   "who": "c03_hiker",
   "emotion": "平靜",
   "text": "砲座是圓的，可以轉來轉去。"
  }
 ],
 "D_C03_HIKER_IDLE_END": [
  {
   "who": "c03_hiker",
   "emotion": "開心",
   "text": "從這裡看港口，船好小喔。"
  }
 ],
 "D_C03_STUDENT_IDLE": [
  {
   "who": "c03_student",
   "emotion": "擔心",
   "text": "學習單要畫城門，可是字不見了。"
  }
 ],
 "D_C03_STUDENT_IDLE_END": [
  {
   "who": "c03_student",
   "emotion": "開心",
   "text": "字回來了！我可以畫完了！"
  }
 ],
 "D_C03_ANGLER_IDLE_END": [
  {
   "who": "c03_angler",
   "emotion": "開心",
   "text": "今天的海很平靜，魚也乖。"
  }
 ],
 "D_C03_CAVE_IDLE": [
  {
   "who": "c03_cave_aunt",
   "emotion": "平靜",
   "text": "這個山洞，是海水慢慢挖出來的喔。"
  }
 ],
 "D_C03_CAVE_IDLE_END": [
  {
   "who": "c03_cave_aunt",
   "emotion": "平靜",
   "text": "洞裡要小聲，大家都在參觀。"
  }
 ],
 "D_C03_FKID_IDLE": [
  {
   "who": "c03_fisher_kid",
   "emotion": "驚訝",
   "text": "剛剛有一把雨傘自己跳走了！"
  }
 ],
 "D_C03_FKID_IDLE_END": [
  {
   "who": "c03_fisher_kid",
   "emotion": "開心",
   "text": "我釣到一條小魚，又放回去了。"
  }
 ],
 "D_C03_LVOL_IDLE": [
  {
   "who": "c03_light_vol",
   "emotion": "平靜",
   "text": "這座燈塔是白色磚造的圓塔喔。"
  }
 ],
 "D_C03_LVOL_IDLE_END": [
  {
   "who": "c03_light_vol",
   "emotion": "開心",
   "text": "你們看，燈塔又在一短一長地閃。"
  }
 ],
 "D_C03_KITE_IDLE": [
  {
   "who": "c03_kite_kid",
   "emotion": "開心",
   "text": "這裡風好大，風箏飛好高！"
  }
 ],
 "D_C03_KITE_IDLE_END": [
  {
   "who": "c03_kite_kid",
   "emotion": "驚訝",
   "text": "昨晚燈塔下面好吵，發生什麼事？"
  }
 ],
 "D_C03_TUNNEL_IDLE": [
  {
   "who": "c03_tunnel_uncle",
   "emotion": "平靜",
   "text": "這條隧道很老了，以前走火車喔。"
  }
 ],
 "D_C03_TUNNEL_IDLE_END": [
  {
   "who": "c03_tunnel_uncle",
   "emotion": "開心",
   "text": "喀啦聲不見了，晚上睡得好囉。"
  }
 ],
 "D_C03_OLDT_IDLE": [
  {
   "who": "c03_old_teacher",
   "emotion": "平靜",
   "text": "要聽老故事，等隧道安靜再來。"
  }
 ],
 "D_C03_OLDT_IDLE_END": [
  {
   "who": "c03_old_teacher",
   "emotion": "開心",
   "text": "山擋在前面，人就想辦法挖過去。"
  }
 ],
 "D_C03_JOG_IDLE": [
  {
   "who": "c03_jogger",
   "emotion": "平靜",
   "text": "獅球嶺的步道，跑起來很過癮。"
  }
 ],
 "D_C03_S1A": [
  {
   "who": "c03_umbrella_grandma",
   "emotion": "平靜",
   "text": "大家都說基隆是「雨港」。"
  },
  {
   "who": "c03_umbrella_grandma",
   "emotion": "平靜",
   "text": "阿嬤考你天氣和家鄉的事，答 3 題吧！"
  }
 ],
 "D_C03_S1B": [
  {
   "who": "c03_umbrella_grandma",
   "emotion": "開心",
   "text": "答得好！下雨天也歡迎來找阿嬤喔。"
  }
 ],
 "D_C03_S2A": [
  {
   "who": "c03_port_kid",
   "emotion": "擔心",
   "text": "郵輪上有外國人，我不敢說話。"
  },
  {
   "who": "c03_port_kid",
   "emotion": "平靜",
   "text": "你可以陪我練習英文嗎？"
  }
 ],
 "D_C03_S2B": [
  {
   "who": "c03_port_kid",
   "emotion": "開心",
   "text": "我會說了！我去打招呼囉！"
  }
 ],
 "D_C03_S3A": [
  {
   "who": "c03_clan_aunt",
   "emotion": "平靜",
   "text": "步道要掛「慶讚中元」的燈串。"
  },
  {
   "who": "c03_clan_aunt",
   "emotion": "擔心",
   "text": "要算數，又要看角度，我頭好暈。"
  }
 ],
 "D_C03_S3B": [
  {
   "who": "c03_clan_aunt",
   "emotion": "開心",
   "text": "算對了！燈掛起來好漂亮。"
  }
 ],
 "D_C03_S4A": [
  {
   "who": "c03_hiker",
   "emotion": "平靜",
   "text": "我帶了量角器，想量砲座的角度。"
  },
  {
   "who": "c03_hiker",
   "emotion": "平靜",
   "text": "角度和計算都要會，陪我練 3 題吧！"
  }
 ],
 "D_C03_S4B": [
  {
   "who": "c03_hiker",
   "emotion": "開心",
   "text": "都答對了！這樣量砲座就不怕算錯。"
  }
 ],
 "D_C03_S5A": [
  {
   "who": "c03_angler",
   "emotion": "平靜",
   "text": "海、河、湖，水都不一樣喔。"
  },
  {
   "who": "c03_angler",
   "emotion": "平靜",
   "text": "釣魚要看水、看天空。考你 3 題自然！"
  }
 ],
 "D_C03_S5B": [
  {
   "who": "c03_angler",
   "emotion": "開心",
   "text": "不錯喔！水和天空，你都看得懂。"
  }
 ],
 "D_C03_S6A": [
  {
   "who": "c03_apprentice",
   "emotion": "擔心",
   "text": "燈上要寫字，我怕寫錯。"
  },
  {
   "who": "c03_apprentice",
   "emotion": "平靜",
   "text": "你幫我挑挑看，哪個字才對？"
  }
 ],
 "D_C03_S6B": [
  {
   "who": "c03_apprentice",
   "emotion": "開心",
   "text": "都對了！阿福伯一定會誇我。"
  }
 ],
 "D_C03_S7A": [
  {
   "who": "c03_park_uncle",
   "emotion": "擔心",
   "text": "繩子怪把我的帽子甩走了。"
  },
  {
   "who": "c03_park_uncle",
   "emotion": "平靜",
   "text": "牠們常在港邊和砲台那邊晃。"
  }
 ],
 "D_C03_S7B": [
  {
   "who": "c03_park_uncle",
   "emotion": "開心",
   "text": "我的帽子！謝謝你，小朋友。"
  }
 ],
 "D_C03_S8A": [
  {
   "who": "c03_old_teacher",
   "emotion": "平靜",
   "text": "很久以前，火車要穿過這座山。"
  },
  {
   "who": "c03_old_teacher",
   "emotion": "平靜",
   "text": "天氣、地形和地圖，我都要考考你們！"
  }
 ],
 "D_C03_S8B": [
  {
   "who": "c03_old_teacher",
   "emotion": "開心",
   "text": "答得好！你是認真的小偵探。"
  }
 ],
 "D_C03_ZHE_IDLE": [
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "基隆的雨，下一下又停了耶。"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "筆記可以重看，忘了就打開喔。"
  }
 ],
 "D_C03_ZHE_IDLE_END": [
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "門額回家了，我們也要出發了！"
  }
 ],
 "D_C03_ZHE_BATTLE_START": [
  {
   "who": "classmate",
   "emotion": "擔心",
   "text": "{name}加油！我在後面幫你看！"
  }
 ],
 "D_C03_ZHE_BATTLE_END": [
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "打贏了！掉的東西我來撿！"
  }
 ],
 "D_C03_ZHE_LIGHTHOUSE": [
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "燈塔一短一長地閃，好像在說話！"
  },
  {
   "who": "agu",
   "emotion": "開心",
   "text": "咕，它在跟船說：這裡是基隆。"
  }
 ],
 "D_MON_FIRST_C03_UMBRELLA": [
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "雨傘自己在跳！是被風吹翻的嗎？"
  }
 ],
 "D_MON_FIRST_C03_BUOY": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，那個浮標底下有發條腳！"
  }
 ],
 "D_C03_HINT_M1_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，林大哥要考小偵探 2 題社會。"
  }
 ],
 "D_C03_HINT_M1_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，看清楚題目問什麼，再慢慢選。"
  }
 ],
 "D_C03_HINT_M2_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，鑰匙被發條浮標頂走了。"
  }
 ],
 "D_C03_HINT_M2_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，發條浮標在海邊和燈塔一帶。"
  }
 ],
 "D_C03_HINT_M2_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，港邊有公車到放水燈的海邊。"
  }
 ],
 "D_C03_HINT_M3_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，林大哥說，每座燈塔閃法不同。"
  }
 ],
 "D_C03_HINT_M3_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，把題目念一次，再慢慢選答案。"
  }
 ],
 "D_C03_HINT_M4C3_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，林大哥說仙洞巖釣魚的人多。"
  }
 ],
 "D_C03_HINT_M4C3_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，仙洞巖從港邊走得到。"
  }
 ],
 "D_C03_HINT_M4_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，制服、大燈、看海、數船。"
  }
 ],
 "D_C03_HINT_M4_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，什麼工作天黑才開始忙？"
  }
 ],
 "D_C03_HINT_M5_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，獅球嶺的巡守隊阿伯在等。"
  }
 ],
 "D_C03_HINT_M5_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，獅球嶺在車站後面那一帶。"
  }
 ],
 "D_C03_HINT_KDA_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，三塊號誌牌你都看過了嗎？"
  }
 ],
 "D_C03_HINT_KDA_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，量角器上的數字，從 0 那邊開始看。"
  }
 ],
 "D_C03_HINT_KDB_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，每座水槽前面都有一段話。"
  }
 ],
 "D_C03_HINT_KDB_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，水在山裡的時候，流得快還是慢？"
  }
 ],
 "D_C03_HINT_KDC_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，轉盤上的圖，水槽大廳看過喔。"
  }
 ],
 "D_C03_HINT_KDC_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，12 點轉到 3 點是直角，轉到 9 點呢？"
  }
 ],
 "D_C03_HINT_M6_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，紙條說：今晚，燈塔下見。"
  }
 ],
 "D_C03_HINT_DRAIN_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，讀讀閘門旁邊的排水說明板。"
  }
 ],
 "D_C03_HINT_DRAIN_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，水要先有地方流走才會退。"
  }
 ],
 "D_C03_HINT_M6_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，燈塔在仙洞巖再過去的海邊。"
  }
 ],
 "D_C03_HINT_M6R_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，門額要送回原本的城門。"
  }
 ],
 "D_C03_HINT_M6R_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，林大哥在二沙灣砲台等我們。"
  }
 ],
 "D_C03_HINT_CARD_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，很長的山洞、像烏龜的島。"
  }
 ],
 "D_C03_HINT_CARD_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，那座島對面有一片大平原。"
  }
 ],
 "D_C03_HINT_SIDE": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，再問問委託人要找什麼。"
  }
 ],
 "D_C03_BOSS_1A": [
  {
   "who": "c03_keeper",
   "emotion": "開心",
   "text": "晚安，小朋友。我是燈塔看守人。"
  },
  {
   "who": "c03_keeper",
   "emotion": "神祕",
   "text": "天黑了，我要去照顧燈塔囉。"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "請問，燈塔的燈為什麼要照固定方式閃？"
  },
  {
   "who": "c03_keeper",
   "emotion": "開心",
   "text": "那還用說？因為比較好看呀！"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "不對。每座燈塔閃法不一樣，"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "船才認得出是哪一座，知道自己在哪。"
  },
  {
   "who": "hero",
   "emotion": "開心",
   "text": "基隆燈塔是一短、一長！"
  },
  {
   "who": "c03_keeper",
   "emotion": "驚訝",
   "text": "什、什麼？一短一長？"
  },
  {
   "who": "agu",
   "emotion": "生氣",
   "text": "咕！真正的看守人才不會不知道！"
  },
  {
   "who": "c03_keeper",
   "emotion": "生氣",
   "text": "哼，被看穿了也沒關係！"
  }
 ],
 "D_C03_BOSS_1B": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "制服一甩，藍色斗篷在夜風裡飄起來。"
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
   "text": "出來吧，發條燈塔蟹閃閃號！"
  },
  {
   "who": "shanshan",
   "emotion": "生氣",
   "text": "（喀喀喀！背上的小燈塔亮起來了）"
  },
  {
   "who": "agu",
   "emotion": "驚訝",
   "text": "咕！強光要來了，小心眼睛！"
  }
 ],
 "D_C03_BOSS_2_WIN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "閃閃號的燈「啪」地一亮，然後就不動了。"
  },
  {
   "who": "kaito",
   "emotion": "驚訝",
   "text": "哇！好亮！我、我看不見了！"
  },
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "怪盜一轉身，「咚」地撞到欄杆。"
  },
  {
   "who": "kaito",
   "emotion": "生氣",
   "text": "哎喲……我是故意撞的！是測試！"
  },
  {
   "who": "kaito",
   "emotion": "平靜",
   "text": "門額在旁邊，包好了，一點都沒壞。"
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
 "D_C03_BOSS_ESCAPE": [
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "藍色的布裡，包著「海門天險」四個字。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "他真的有好好包起來耶。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，門額要送回砲台的城門。"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "預告卡我來念，寫進筆記！"
  }
 ],
 "D_C03_CARD_NEXT": [
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "很長的山洞，海上有像烏龜的島……"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "島對面的平原……我們再想想。"
  },
  {
   "who": "agu",
   "emotion": "開心",
   "text": "咕，想不出來可以按「問阿咕」。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "附註說不痛，一定很痛啦！"
  }
 ],
 "D_C03_CARD_GATE_EMPTY": [
  {
   "who": "narrator",
   "text": "這是石頭城門。門上原本有「海門天險」四個字。"
  },
  {
   "who": "narrator",
   "text": "真的古蹟不能敲、不能刻、不能拿。"
  }
 ],
 "D_C03_K02_PLAQUE_BACK": [
  {
   "who": "narrator",
   "text": "城門上的四個字回來了：「海門天險」。"
  },
  {
   "who": "narrator",
   "text": "這是中國式的石頭城門，門的上方刻著「海門天險」四個字。"
  },
  {
   "who": "narrator",
   "text": "真的古蹟不能敲、不能刻、不能拿。"
  }
 ],
 "D_C03_K06_CRAB_GATE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "大螃蟹機關擋在路中間，喀啦喀啦響。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "機關身上有 4 個鑰匙孔。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，鑰匙在發條浮標身上。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，仙洞巖和燈塔那邊有發條浮標。"
  }
 ],
 "D_C03_K05_SIDEHOLE_LOCKED": [
  {
   "who": "narrator",
   "text": "鐵柵鎖著，現在還過不去。"
  }
 ],
 "D_C03_LOCK_K01_BUS": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "往海邊的公車，現在還不能坐。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，先幫林大哥，再去找港邊的阿福伯。"
  }
 ],
 "D_C03_LOCK_K02_CAR": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "停車處的柵門關著，過不去。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，林大哥會開巡邏車，去問問他吧。"
  }
 ],
 "D_C03_LOCK_K05_TUNNEL": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "隧道口的鐵柵關著。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，案子查清楚，再去問旁邊的阿伯。"
  }
 ],
 "D_C03_LOCK_KD1_WATER": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "通道積滿了水，走不過去。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，附近的說明板，寫著水往哪裡流。"
  }
 ],
 "D_C03_LOCK_KD2_NORTH": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "北口的鐵柵鎖著，出不去。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，這裡是裡面，附近找找看吧。"
  }
 ],
 "D_C03_HINT_NEXT_YILAN_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，基隆的案子完成了，下一站是宜蘭。"
  }
 ],
 "D_C03_HINT_NEXT_YILAN_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，去基隆港的車站，找站務員說話。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，選「宜蘭」，就能坐火車出發了。"
  }
 ],
 "D_C03_HINT_M2M_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，4 把鑰匙都找到了！"
  }
 ],
 "D_C03_HINT_M2M_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，港邊有公車到放水燈的海邊。"
  }
 ],
 "D_C03_HINT_M2S_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，大螃蟹停下來了，路通了。"
  }
 ],
 "D_C03_HINT_M2S_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，去放水燈的海邊，找觀看區的阿福伯。"
  }
 ],
 "D_C03_HINT_PUMP_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，有一個機關一直把水吸過來。"
  }
 ],
 "D_C03_HINT_PUMP_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，先打倒閘門旁邊的咕嚕號。"
  }
 ],
 "D_C03_HINT_KALA_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，喀啦號擋在門前，要先打倒它。"
  }
 ],
 "D_C03_HINT_KALA_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，先到休息點休息，再去找喀啦號。"
  }
 ],
 "D_C03_HINT_LEVER_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，主門 C 打開了，進去看看吧。"
  }
 ],
 "D_C03_HINT_LEVER_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，找找北口的拉桿，拉下去鐵柵就開了。"
  }
 ],
 "D_C03_HINT_M6F_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，門額包在藍色的布裡。"
  }
 ],
 "D_C03_HINT_M6F_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，就在燈塔旁邊，走過去找找看。"
  }
 ],
 "D_C03_HINT_NEXT_M1_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，二沙灣砲台早上出事了。"
  }
 ],
 "D_C03_HINT_NEXT_M1_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，林大哥在二沙灣砲台，去找他說話。"
  }
 ],
 "D_C03_HINT_NEXT_M23_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，港邊的阿福伯遇到怪機關了。"
  }
 ],
 "D_C03_HINT_NEXT_M23_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，林大哥也在等我們，要教燈塔的事。"
  }
 ],
 "D_C03_HINT_NEXT_M2_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，港邊的阿福伯遇到怪機關了。"
  }
 ],
 "D_C03_HINT_NEXT_M2_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，阿福伯在港邊做水燈頭，去找他。"
  }
 ],
 "D_C03_HINT_NEXT_M3_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，林大哥說要教我們燈塔的事。"
  }
 ],
 "D_C03_HINT_NEXT_M3_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，林大哥在二沙灣砲台等我們。"
  }
 ],
 "D_C03_HINT_NEXT_M4_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，線索越來越多了，該整理一下。"
  }
 ],
 "D_C03_HINT_NEXT_M4_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，和跟在後面的阿哲說話。"
  }
 ],
 "D_C03_HINT_S1_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，雨傘阿嬤在港邊，想聊天氣。"
  }
 ],
 "D_C03_HINT_S1_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，先看題目在問天氣，還是問地圖。"
  }
 ],
 "D_C03_HINT_S2_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，小海在港邊，想練習英文。"
  }
 ],
 "D_C03_HINT_S2_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，先把英文念出來，再選答案。"
  }
 ],
 "D_C03_HINT_S3_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，志工阿姨在中正公園排燈串。"
  }
 ],
 "D_C03_HINT_S3_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，慢慢算，可以拿紙筆寫下來。"
  }
 ],
 "D_C03_HINT_S4_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，健行大哥在二沙灣砲台。"
  }
 ],
 "D_C03_HINT_S4_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，看角度就對準 0，算數就寫下來。"
  }
 ],
 "D_C03_HINT_S5_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，釣魚阿伯在仙洞巖，要考你自然。"
  }
 ],
 "D_C03_HINT_S5_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，想想你在水邊、在天空看過什麼。"
  }
 ],
 "D_C03_HINT_S6_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，小玲在水燈頭工作坊裡。"
  }
 ],
 "D_C03_HINT_S6_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，把字放回句子裡，再念一次看看。"
  }
 ],
 "D_C03_HINT_S7_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，帽子在晃晃繫船繩身上。"
  }
 ],
 "D_C03_HINT_S7_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，港邊和砲台那邊都有晃晃繫船繩。"
  }
 ],
 "D_C03_HINT_S7R_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，帽子找到了！"
  }
 ],
 "D_C03_HINT_S7R_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，晨運阿伯在基隆港等我們，拿去給他。"
  }
 ],
 "D_C03_HINT_S8_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，陳老師在獅球嶺，要考我們幾題。"
  }
 ],
 "D_C03_HINT_S8_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，看不懂題目，就再慢慢讀一次。"
  }
 ],
 "D_C03_KD_DRAIN_ONE": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "出口閘門轉開了。"
  }
 ],
 "D_C03_LANTERN_KEYS4": [
  {
   "who": "c03_lantern_uncle",
   "emotion": "開心",
   "text": "4 把鑰匙都找到了！太好了！"
  },
  {
   "who": "c03_lantern_uncle",
   "emotion": "開心",
   "text": "快坐公車去望海巷，讓大螃蟹停下來。"
  }
 ],
 "D_C03_M4A_READY": [
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "{name}，我們來整理偵探筆記！"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "林大哥、阿福伯說的，我都記好了。"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "仙洞巖的釣魚阿伯，你也問過了！"
  },
  {
   "who": "agu",
   "emotion": "開心",
   "text": "咕！三條線索都齊了，馬上來推理！"
  }
 ],
 "D_C03_KD_DOOR_C_LOCKED": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "門旁的大圓盤鎖住了，指針轉不動。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，是發條鎖頭鎖住的，先去找那個機關怪！"
  }
 ],
 "D_C03_KD_DOOR_C_NG": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "指針咔噠咔噠，轉回 12 點。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，沒關係，想想雨水下一站流到哪裡。"
  }
 ],
 "D_C03_KD_DOOR_C_OK": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "喀嚓！指針停在海浪，主門 C 慢慢打開了。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "{name}，水槽和角度，我們都算對了！"
  }
 ]
};
window.SPEAKERS_C03_CONTENT = {
 "c03_keeper": "燈塔看守人",
 "shanshan": "閃閃號",
 "c03_lantern_uncle": "阿福伯",
 "c03_apprentice": "小玲",
 "c03_clan_aunt": "志工阿姨",
 "c03_inn": "旅店老闆娘",
 "c03_shop": "道具店阿姨",
 "c03_smith": "武器防具店老闆",
 "c03_snack": "名產攤大哥",
 "c03_umbrella_grandma": "雨傘阿嬤",
 "c03_port_kid": "小海",
 "c03_park_uncle": "晨運阿伯",
 "c03_photo_sis": "拍照姊姊",
 "c03_ranger": "林大哥",
 "c03_hiker": "健行大哥",
 "c03_student": "小安",
 "c03_angler": "釣魚阿伯",
 "c03_cave_aunt": "散步阿姨",
 "c03_fisher_kid": "阿杰",
 "c03_light_vol": "燈塔解說志工",
 "c03_kite_kid": "小風",
 "c03_tunnel_uncle": "巡守隊阿伯",
 "c03_old_teacher": "陳老師",
 "c03_jogger": "慢跑大哥",
 "c03_shop2": "名產店姊姊",
 "c03_ferry_staff": "港務站務員",
 "c03_tourist": "外國旅客",
 "c03_guide_sis": "港邊導覽姊姊",
 "c03_mob_crowd1": "看水燈的阿嬤",
 "c03_mob_crowd2": "回鄉的大學生",
 "c03_mob_staff": "觀看區志工",
 "c03_station_staff": "車站站務員",
 "c03_mob_bus": "公車司機",
 "c03_guild": "公會導師",
 "c03_restorer": "修復師傅",
 "c03_lantern_uncle_in": "阿福伯"
};
window.QUESTS_C03_CONTENT = {
 "Q4_C03_M1": {
  "title": "不見的門額",
  "giver": "c03_ranger",
  "map": "K02",
  "kind": "help",
  "line": "main",
  "goal": "答對二沙灣砲台林大哥的 2 題社會。",
  "log_next": "港邊做水燈頭的阿福伯好像遇到怪機關。林大哥說，還有燈塔的事要教你。",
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
   "flag": "_dlg:D_C03_ARRIVE"
  },
  "hint": "M1",
  "hint_prefix": "D_C03_HINT_",
  "reward": {
   "exp": 10,
   "gold": 7,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C03_M1A",
  "dialog_end": "D_C03_M1B",
  "draft_spec_steps": "① 跟林大哥說話 ② 看城門上的借條 ③ 答 2 題",
  "draft_spec_dialogs": [
   "D_C03_M1A",
   "D_C03_M1B"
  ]
 },
 "Q4_C03_M2": {
  "title": "卡住的水燈",
  "giver": "c03_lantern_uncle",
  "map": "K01",
  "kind": "talk",
  "line": "main",
  "goal": "打倒發條浮標，收集 4 把『螃蟹鑰匙』，再到放水燈的海邊讓大螃蟹機關停下來。",
  "log_next": "水燈頭順利到海邊了！阿福伯說，可以回工作坊找他。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C03_M1"
  ],
  "hint": "M2",
  "return_to": {
   "npc": "c03_lantern_uncle",
   "map": "K06"
  },
  "steps": [
   {
    "id": "KEYS",
    "goal": "打倒海邊和燈塔一帶的發條浮標，收集 4 把螃蟹鑰匙。",
    "done": {
     "any": [
      {
       "var": "C03_STOP_KEY",
       "gte": 4
      },
      {
       "flag": "_dlg:D_C03_M2_MACHINE"
      }
     ]
    },
    "hint": "M2",
    "have_of": {
     "var": "C03_STOP_KEY",
     "n": 4
    }
   },
   {
    "id": "MACHINE",
    "goal": "搭港邊公車到放水燈的海邊，讓大螃蟹機關停下來。",
    "done": {
     "flag": "_dlg:D_C03_M2_MACHINE"
    },
    "hint": "M2M"
   },
   {
    "id": "SHOW",
    "goal": "在觀看區和阿福伯一起看水燈頭。",
    "talk": "c03_lantern_uncle",
    "hint": "M2S"
   }
  ],
  "hint_prefix": "D_C03_HINT_",
  "reward": {
   "exp": 10,
   "gold": 7,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C03_M2A",
  "dialog_end": "D_C03_LANTERN_SHOW",
  "after": {
   "dialog": "D_C03_M2B"
  },
  "draft_spec_steps": "① 聽阿福伯說明（同時取得證人 2 線索）② 打倒發條浮標收 4 把鑰匙 ③ 搭港邊公車到放水燈的海邊 ④ 調查大螃蟹機關，插鑰匙 ⑤ 在觀看區看水燈頭排好",
  "draft_spec_dialogs": [
   "D_C03_M2A",
   "D_C03_M2_MACHINE",
   "D_C03_LANTERN_SHOW",
   "D_C03_M2B"
  ]
 },
 "Q4_C03_M3": {
  "title": "燈塔的閃光",
  "giver": "c03_ranger",
  "map": "K02",
  "kind": "help",
  "line": "main",
  "goal": "聽二沙灣砲台的林大哥說燈塔的事，答對 3 題。",
  "log_next": "林大哥說，可以坐他的巡邏車去燈塔。去仙洞巖問問釣魚的人吧。",
  "subject": "混合",
  "subjects": [
   "社會",
   "社會",
   "自然"
  ],
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C03_M1"
  ],
  "hint": "M3",
  "hint_prefix": "D_C03_HINT_",
  "reward": {
   "exp": 12,
   "gold": 8,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C03_M3A",
  "dialog_end": "D_C03_M3B",
  "draft_spec_steps": "① 林大哥說明燈塔（同時取得證人 1 線索）② 答 3 題",
  "draft_spec_dialogs": [
   "D_C03_M3A",
   "D_C03_M3B"
  ]
 },
 "Q4_C03_M4": {
  "title": "誰是燈塔看守人？",
  "giver": "classmate",
  "map": "K01",
  "kind": "deduce",
  "line": "main",
  "goal": "問二沙灣砲台的林大哥、港邊的阿福伯、仙洞巖的釣魚阿伯，再和阿哲一起推理。",
  "log_next": "推理完成！從基隆港往南走到獅球嶺，問問巡守隊阿伯。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C03_M2",
   "Q4_C03_M3"
  ],
  "hint": "M4",
  "clues": [
   "clue_keeper_1",
   "clue_keeper_2",
   "clue_keeper_3"
  ],
  "deduce": {
   "prompt": "他扮成什麼人呢？",
   "options": [
    "燈塔看守人",
    "船長",
    "警察",
    "攝影師"
   ],
   "answer": "燈塔看守人",
   "dialog_wrong": "D_C03_M4_WRONG",
   "dialog_think": "D_C03_M4_ASK"
  },
  "dialog_start_rules": [
   {
    "when": {
     "all": [
      {
       "flag": "clue_keeper_1"
      },
      {
       "flag": "clue_keeper_2"
      },
      {
       "flag": "clue_keeper_3"
      }
     ]
    },
    "dialog": "D_C03_M4A_READY",
    "go": true
   }
  ],
  "steps": [
   {
    "id": "C1",
    "goal": "問二沙灣砲台的林大哥。",
    "done": {
     "flag": "clue_keeper_1"
    },
    "hint": "M4"
   },
   {
    "id": "C2",
    "goal": "問港邊的阿福伯。",
    "done": {
     "flag": "clue_keeper_2"
    },
    "hint": "M4"
   },
   {
    "id": "C3",
    "goal": "問仙洞巖的釣魚阿伯。",
    "done": {
     "flag": "clue_keeper_3"
    },
    "hint": "M4C3"
   },
   {
    "id": "T",
    "goal": "和阿哲一起推理。",
    "done": {
     "flag": "_dedok:Q4_C03_M4"
    },
    "hint": "M4"
   }
  ],
  "hint_prefix": "D_C03_HINT_",
  "reward": {
   "exp": 12,
   "gold": 8,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C03_M4A",
  "dialog_end": "D_C03_M4B",
  "draft_spec_steps": "① 問林大哥（M3 開頭就會說）② 問阿福伯（M2 開頭就會說）③ 問仙洞巖的釣魚阿伯 ④ 和阿哲推理",
  "draft_spec_dialogs": [
   "D_C03_M4A",
   "D_C03_M4B",
   "D_C03_M4_WRONG"
  ]
 },
 "Q4_C03_M5": {
  "title": "劉銘傳隧道的密碼門",
  "giver": "c03_tunnel_uncle",
  "map": "K05",
  "kind": "maze",
  "line": "main",
  "goal": "進劉銘傳隧道，打開最深處的大門，找出怪盜藏的東西。",
  "log_next": "紙條寫著：今晚，燈塔下見。到基隆燈塔找解說志工。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C03_M4"
  ],
  "hint": "M5",
  "maze": {
   "maps": [
    "KD1",
    "KD2"
   ],
   "done": {
    "flag": "PZ_C03_NORTH_LEVER"
   }
  },
  "steps": [
   {
    "id": "PUMP",
    "goal": "打倒守在閘門旁的咕嚕號。",
    "done": {
     "any": [
      {
       "boss": "c03_e_pump"
      },
      {
       "flag": "PZ_C03_DRAIN"
      },
      {
       "flag": "PZ_C03_A"
      },
      {
       "boss": "c03_kala"
      },
      {
       "flag": "PZ_C03_B"
      },
      {
       "flag": "PZ_C03_C"
      },
      {
       "flag": "PZ_C03_NORTH_LEVER"
      }
     ]
    },
    "hint": "PUMP"
   },
   {
    "id": "DRAIN",
    "goal": "照順序打開排水閘門。",
    "done": {
     "any": [
      {
       "flag": "PZ_C03_DRAIN"
      },
      {
       "flag": "PZ_C03_A"
      },
      {
       "boss": "c03_kala"
      },
      {
       "flag": "PZ_C03_B"
      },
      {
       "flag": "PZ_C03_C"
      },
      {
       "flag": "PZ_C03_NORTH_LEVER"
      }
     ]
    },
    "hint": "DRAIN"
   },
   {
    "id": "DOOR_A",
    "goal": "解開密碼門 A。",
    "done": {
     "any": [
      {
       "flag": "PZ_C03_A"
      },
      {
       "boss": "c03_kala"
      },
      {
       "flag": "PZ_C03_B"
      },
      {
       "flag": "PZ_C03_C"
      },
      {
       "flag": "PZ_C03_NORTH_LEVER"
      }
     ]
    },
    "hint": "KDA"
   },
   {
    "id": "KALA",
    "goal": "停下喀啦號。",
    "done": {
     "any": [
      {
       "boss": "c03_kala"
      },
      {
       "flag": "PZ_C03_B"
      },
      {
       "flag": "PZ_C03_C"
      },
      {
       "flag": "PZ_C03_NORTH_LEVER"
      }
     ]
    },
    "hint": "KALA"
   },
   {
    "id": "DOOR_B",
    "goal": "解開密碼門 B。",
    "done": {
     "any": [
      {
       "flag": "PZ_C03_B"
      },
      {
       "flag": "PZ_C03_C"
      },
      {
       "flag": "PZ_C03_NORTH_LEVER"
      }
     ]
    },
    "hint": "KDB"
   },
   {
    "id": "DOOR_C",
    "goal": "打開主門 C。",
    "done": {
     "any": [
      {
       "flag": "PZ_C03_C"
      },
      {
       "flag": "PZ_C03_NORTH_LEVER"
      }
     ]
    },
    "hint": "KDC"
   },
   {
    "id": "LEVER",
    "goal": "看怪盜的工作檯，拉開北口鐵柵。",
    "done": {
     "flag": "PZ_C03_NORTH_LEVER"
    },
    "hint": "LEVER"
   }
  ],
  "hint_prefix": "D_C03_HINT_",
  "reward": {
   "exp": 15,
   "gold": 10,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C03_M5A",
  "dialog_end": "D_C03_TUNNEL_END",
  "dialog_locked": "D_C03_M5L",
  "draft_spec_steps": "① 阿伯打開隧道口鐵柵 ② 打倒咕嚕號、照順序開排水閘門 ③ 解開密碼門 A ④ 停下喀啦號 ⑤ 解開密碼門 B ⑥ 打開主門 C ⑦ 看怪盜的工作檯 ⑧ 拉開北口鐵柵（捷徑①）",
  "draft_spec_dialogs": [
   "D_C03_M5L",
   "D_C03_M5A",
   "D_C03_TUNNEL_END"
  ]
 },
 "Q4_C03_M6": {
  "title": "燈塔下的看守人",
  "giver": "c03_light_vol",
  "map": "K04",
  "kind": "boss",
  "line": "main",
  "goal": "到燈塔下，和穿制服的看守人對決。",
  "goal_after": "把門額送回二沙灣砲台，交給林大哥。",
  "log_next": "第 3 章完成！預告卡指向下一站，偵探筆記可以重看謎題。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C03_M5"
  ],
  "hint": "M6",
  "boss": "b03_keeper",
  "boss_chain": [
   "b03_shanshan"
  ],
  "boss_map": "K04",
  "return_to": {
   "npc": "c03_ranger",
   "map": "K02"
  },
  "steps": [
   {
    "id": "BOSS",
    "goal": "到燈塔下，和穿制服的看守人對決。",
    "done": {
     "any": [
      {
       "boss": "b03_shanshan"
      },
      {
       "flag": "_dlg:D_C03_BOSS_ESCAPE"
      }
     ]
    },
    "hint": "M6"
   },
   {
    "id": "FIND",
    "goal": "在燈塔旁找到包著藍布的門額。",
    "done": {
     "flag": "_dlg:D_C03_BOSS_ESCAPE"
    },
    "hint": "M6F"
   },
   {
    "id": "BACK",
    "goal": "把門額送回二沙灣砲台，交給林大哥。",
    "talk": "c03_ranger",
    "hint": "M6R"
   }
  ],
  "hint_prefix": "D_C03_HINT_",
  "reward": {
   "exp": 15,
   "gold": 10,
   "item": null,
   "light": null,
   "title": "雨港小偵探"
  },
  "dialog_start": "D_C03_M6A",
  "dialog_end": "D_C03_M6B",
  "after": {
   "dialog": "D_C03_CARD_NEXT"
  },
  "draft_spec_steps": "① 志工說「真正的看守人在燈塔裡值班」② 和看守人對決（K04 整張 v3 夜晚光；頭目在接下 M6 後才出現）③ 找到包著藍布的門額 ④ 到二沙灣砲台交給林大哥",
  "draft_spec_dialogs": [
   "D_C03_M6A",
   "D_C03_M6B",
   "D_C03_CARD_NEXT"
  ]
 },
 "Q4_C03_S1": {
  "title": "雨港的雨傘",
  "giver": "c03_umbrella_grandma",
  "map": "K01",
  "kind": "help",
  "line": "side",
  "goal": "幫港邊的雨傘阿嬤回答天氣的問題，答對 3 題社會。",
  "subject": "社會",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C03_M1"
  ],
  "hint": "S1",
  "hint_prefix": "D_C03_HINT_",
  "reward": {
   "exp": 6,
   "gold": 5,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C03_S1A",
  "dialog_end": "D_C03_S1B",
  "draft_spec_steps": "阿嬤問：基隆為什麼常常下雨？冬天的風從哪裡來？",
  "draft_spec_dialogs": [
   "D_C03_S1A",
   "D_C03_S1B"
  ]
 },
 "Q4_C03_S2": {
  "title": "船上的英文",
  "giver": "c03_port_kid",
  "map": "K01",
  "kind": "help",
  "line": "side",
  "goal": "幫港邊的小海練習英文，答對 3 題英語。",
  "subject": "英語",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C03_M1"
  ],
  "hint": "S2",
  "hint_prefix": "D_C03_HINT_",
  "reward": {
   "exp": 6,
   "gold": 5,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C03_S2A",
  "dialog_end": "D_C03_S2B",
  "draft_spec_steps": "小海想跟郵輪上的外國旅客打招呼",
  "draft_spec_dialogs": [
   "D_C03_S2A",
   "D_C03_S2B"
  ]
 },
 "Q4_C03_S3": {
  "title": "慶讚中元的花燈",
  "giver": "c03_clan_aunt",
  "map": "K01",
  "kind": "help",
  "line": "side",
  "goal": "幫中正公園的志工阿姨算燈串，答對 3 題數學。",
  "subject": "數學",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C03_M2"
  ],
  "hint": "S3",
  "hint_prefix": "D_C03_HINT_",
  "reward": {
   "exp": 6,
   "gold": 5,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C03_S3A",
  "dialog_end": "D_C03_S3B",
  "draft_spec_steps": "志工阿姨要排「慶讚中元」的燈串，算每排幾盞",
  "draft_spec_dialogs": [
   "D_C03_S3A",
   "D_C03_S3B"
  ]
 },
 "Q4_C03_S4": {
  "title": "砲台的角度",
  "giver": "c03_hiker",
  "map": "K02",
  "kind": "help",
  "line": "side",
  "goal": "陪砲台的健行大哥練數學，答對 3 題。",
  "subject": "數學",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C03_M1"
  ],
  "hint": "S4",
  "hint_prefix": "D_C03_HINT_",
  "reward": {
   "exp": 6,
   "gold": 5,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C03_S4A",
  "dialog_end": "D_C03_S4B",
  "draft_spec_steps": "大哥用量角器量砲座轉的角度",
  "draft_spec_dialogs": [
   "D_C03_S4A",
   "D_C03_S4B"
  ]
 },
 "Q4_C03_S5": {
  "title": "釣魚阿伯的海",
  "giver": "c03_angler",
  "map": "K03",
  "kind": "help",
  "line": "side",
  "goal": "答對仙洞巖釣魚阿伯的 3 題自然。",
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
   "flag": "clue_keeper_3"
  },
  "hint": "S5",
  "hint_prefix": "D_C03_HINT_",
  "reward": {
   "exp": 6,
   "gold": 5,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C03_S5A",
  "dialog_end": "D_C03_S5B",
  "draft_spec_steps": "阿伯問：海水和河水哪裡不一樣？潮水會怎樣？",
  "draft_spec_dialogs": [
   "D_C03_S5A",
   "D_C03_S5B"
  ]
 },
 "Q4_C03_S6": {
  "title": "水燈頭上的字",
  "giver": "c03_apprentice",
  "map": "KI2",
  "kind": "help",
  "line": "side",
  "goal": "幫水燈頭工作坊的小玲挑字，答對 3 題國語。",
  "subject": "國語",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C03_M2"
  ],
  "hint": "S6",
  "hint_prefix": "D_C03_HINT_",
  "reward": {
   "exp": 6,
   "gold": 5,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C03_S6A",
  "dialog_end": "D_C03_S6B",
  "draft_spec_steps": "小玲在燈上寫字，請你幫忙挑對的字",
  "draft_spec_dialogs": [
   "D_C03_S6A",
   "D_C03_S6B"
  ]
 },
 "Q4_C03_S7": {
  "title": "晨運阿伯的帽子",
  "giver": "c03_park_uncle",
  "map": "K01",
  "kind": "hunt",
  "line": "side",
  "goal": "打倒晃晃繫船繩，找回晨運阿伯的帽子。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": {
   "item": "c03_uncle_hat",
   "n": 1,
   "monster": "c03_mooring",
   "map": "K01"
  },
  "requires": [
   "Q4_C03_M1"
  ],
  "hint": "S7",
  "goal_ready": "帽子找到了！回基隆港，拿給晨運阿伯。",
  "hint_ready": "S7R",
  "hint_prefix": "D_C03_HINT_",
  "reward": {
   "exp": 7,
   "gold": 6,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C03_S7A",
  "dialog_end": "D_C03_S7B",
  "draft_spec_steps": "晃晃繫船繩把阿伯的帽子甩走了",
  "draft_spec_dialogs": [
   "D_C03_S7A",
   "D_C03_S7B"
  ]
 },
 "Q4_C03_S8": {
  "title": "隧道的老故事",
  "giver": "c03_old_teacher",
  "map": "K05",
  "kind": "help",
  "line": "side",
  "goal": "聽獅球嶺的陳老師講老故事，答對 3 題社會。",
  "subject": "社會",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C03_M5"
  ],
  "hint": "S8",
  "hint_prefix": "D_C03_HINT_",
  "reward": {
   "exp": 6,
   "gold": 5,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C03_S8A",
  "dialog_end": "D_C03_S8B",
  "draft_spec_steps": "陳老師講火車以前怎麼過山",
  "draft_spec_dialogs": [
   "D_C03_S8A",
   "D_C03_S8B"
  ]
 }
};
window.DIALOG_FLAGS_C03_CONTENT = {
 "D_C03_M3A": "clue_keeper_1",
 "D_C03_M2A": "clue_keeper_2",
 "D_C03_WIT3": "clue_keeper_3"
};
window.SPEAKER_ART_C03_CONTENT = {
 "c03_keeper": "boss_b03_keeper",
 "shanshan": "boss_b03_shanshan",
 "kaito": "npc_kaito"
};
window.NEXT_STEPS_C03_CONTENT = [
 {
  "id": "NEXT_M1",
  "when": {
   "not": {
    "quest": "Q4_C03_M1"
   }
  },
  "goal": "去二沙灣砲台，找林大哥說話。",
  "hint": "NEXT_M1",
  "hint_prefix": "D_C03_HINT_"
 },
 {
  "id": "NEXT_M23",
  "when": {
   "all": [
    {
     "quest": "Q4_C03_M1"
    },
    {
     "not": {
      "quest": "Q4_C03_M2"
     }
    },
    {
     "not": {
      "quest": "Q4_C03_M3"
     }
    }
   ]
  },
  "goal": "去港邊找阿福伯，或去二沙灣砲台找林大哥。",
  "hint": "NEXT_M23",
  "hint_prefix": "D_C03_HINT_"
 },
 {
  "id": "NEXT_M2",
  "when": {
   "all": [
    {
     "quest": "Q4_C03_M3"
    },
    {
     "not": {
      "quest": "Q4_C03_M2"
     }
    }
   ]
  },
  "goal": "去港邊，找做水燈頭的阿福伯。",
  "hint": "NEXT_M2",
  "hint_prefix": "D_C03_HINT_"
 },
 {
  "id": "NEXT_M3",
  "when": {
   "all": [
    {
     "quest": "Q4_C03_M2"
    },
    {
     "not": {
      "quest": "Q4_C03_M3"
     }
    }
   ]
  },
  "goal": "去二沙灣砲台，再找林大哥說話。",
  "hint": "NEXT_M3",
  "hint_prefix": "D_C03_HINT_"
 },
 {
  "id": "NEXT_M4",
  "when": {
   "all": [
    {
     "quest": "Q4_C03_M2"
    },
    {
     "quest": "Q4_C03_M3"
    },
    {
     "not": {
      "quest": "Q4_C03_M4"
     }
    }
   ]
  },
  "goal": "和跟在後面的阿哲說話，一起整理線索。",
  "hint": "NEXT_M4",
  "hint_prefix": "D_C03_HINT_"
 },
 {
  "id": "NEXT_M5",
  "when": {
   "all": [
    {
     "quest": "Q4_C03_M4"
    },
    {
     "not": {
      "quest": "Q4_C03_M5"
     }
    }
   ]
  },
  "goal": "從基隆港往南走到獅球嶺，找巡守隊阿伯。",
  "hint": "M5",
  "hint_prefix": "D_C03_HINT_"
 },
 {
  "id": "NEXT_M6",
  "when": {
   "all": [
    {
     "quest": "Q4_C03_M5"
    },
    {
     "not": {
      "quest": "Q4_C03_M6"
     }
    }
   ]
  },
  "goal": "去基隆燈塔，找解說志工。",
  "hint": "M6",
  "hint_prefix": "D_C03_HINT_"
 },
 {
  "id": "NEXT_YILAN",
  "when": {
   "all": [
    {
     "quest": "Q4_C03_M6"
    },
    {
     "not": {
      "flag": "_chIn4"
     }
    }
   ]
  },
  "goal": "第 3 章完成了！猜出預告卡的下一站，再到基隆港的車站找站務員。",
  "hint": "CARD",
  "hint_prefix": "D_C03_HINT_",
  "open_chapter": 4
 },
 {
  "id": "CARD",
  "when": {
   "all": [
    {
     "quest": "Q4_C03_M6"
    },
    {
     "not": {
      "flag": "_chIn4"
     }
    }
   ]
  },
  "goal": "第 3 章完成了！想想預告卡的謎題，猜猜下一站。",
  "hint": "CARD",
  "hint_prefix": "D_C03_HINT_"
 }
];
window.NOTEBOOK_PAGES_C03_CONTENT = [
 {
  "id": "NB_C03_ARRIVE",
  "title": "抵達",
  "when": {
   "flag": "_dlg:D_C03_ARRIVE"
  },
  "text": "預告卡：雨港，港口邊最亮的地方。導覽姊姊說：主普壇開燈時最亮，晚上是燈塔。"
 },
 {
  "id": "NB_C03_CASE",
  "title": "案件",
  "when": {
   "any": [
    {
     "active": "Q4_C03_M1"
    },
    {
     "quest": "Q4_C03_M1"
    }
   ]
  },
  "text": "二沙灣砲台城門上的「海門天險」門額被借走了。借條署名：怪盜夜光鷗。"
 },
 {
  "id": "NB_C03_REQUEST",
  "title": "委託",
  "when": {
   "any": [
    {
     "active": "Q4_C03_M2"
    },
    {
     "quest": "Q4_C03_M2"
    }
   ]
  },
  "who": "港邊的阿福伯",
  "text": "大螃蟹機關擋住水燈頭的車，4 把螃蟹鑰匙被發條浮標頂走了。發條浮標在海邊和燈塔一帶。"
 },
 {
  "id": "NB_C03_CLUE2",
  "title": "線索 2",
  "when": {
   "flag": "clue_keeper_2"
  },
  "who": "港邊的阿福伯",
  "text": "他拿望遠鏡看海很久，說在數有幾艘船回來。"
 },
 {
  "id": "NB_C03_EVIDENCE",
  "title": "物證",
  "when": {
   "flag": "_dlg:D_C03_M2_MACHINE"
  },
  "text": "大螃蟹機關的齒輪，刻著和借條一樣的海鷗。"
 },
 {
  "id": "NB_C03_CLUE1",
  "title": "線索 1",
  "when": {
   "flag": "clue_keeper_1"
  },
  "who": "二沙灣砲台的林大哥",
  "text": "他穿深藍色制服，拿好大的手電筒，一直問幾點天黑。"
 },
 {
  "id": "NB_C03_LIGHT",
  "title": "燈塔小知識",
  "when": {
   "quest": "Q4_C03_M3"
  },
  "text": "每座燈塔閃法不同，船看閃法就知道是哪一座、知道自己在哪裡。基隆燈塔是一短、一長。"
 },
 {
  "id": "NB_C03_CLUE3",
  "title": "線索 3",
  "when": {
   "flag": "clue_keeper_3"
  },
  "who": "仙洞巖的釣魚阿伯",
  "text": "他的燈一閃一閃，好像跟船打招呼，可是閃得亂七八糟。"
 },
 {
  "id": "NB_C03_DEDUCE",
  "title": "推理",
  "when": {
   "quest": "Q4_C03_M4"
  },
  "text": "制服＋大燈＋看海看船＋天黑上班 → 怪盜這次扮成「燈塔看守人」。"
 },
 {
  "id": "NB_C03_NEXT",
  "title": "下一步",
  "when": {
   "all": [
    {
     "quest": "Q4_C03_M4"
    },
    {
     "not": {
      "active": "Q4_C03_M5"
     }
    },
    {
     "not": {
      "quest": "Q4_C03_M5"
     }
    }
   ]
  },
  "text": "獅球嶺有巡守隊阿伯，去問問他最近有沒有怪事。從基隆港往南走就到。"
 },
 {
  "id": "NB_C03_TUNNEL",
  "title": "隧道",
  "when": {
   "any": [
    {
     "active": "Q4_C03_M5"
    },
    {
     "quest": "Q4_C03_M5"
    }
   ]
  },
  "text": "隧道裡沒有小地圖。有角度的門、有水槽的門，最後一道門兩種都要用。"
 },
 {
  "id": "NB_C03_DOOR_C",
  "title": "主門 C 的說明板",
  "when": {
   "flag": "_dlg:D_C03_DRAFT_NOTE_KD2_14_2"
  },
  "text": "12 點是急流，3 點是螃蟹泥灘，6 點是海浪，9 點是寬河。指針從 12 點出發，照時鐘的方向轉；照雨水流的順序，記下每次轉了幾度。"
 },
 {
  "id": "NB_C03_NOTE",
  "title": "紙條",
  "when": {
   "quest": "Q4_C03_M5"
  },
  "text": "工作檯的紙條：今晚，燈塔下見。附註：門額太重，我先放燈塔那邊。"
 },
 {
  "id": "NB_C03_REVEAL",
  "title": "識破",
  "when": {
   "boss": "b03_shanshan"
  },
  "text": "看守人說燈塔閃法是「因為比較好看」——真正的看守人不會這樣說。他就是怪盜夜光鷗。"
 },
 {
  "id": "NB_C03_CARD",
  "title": "預告卡",
  "kind": "card",
  "when": {
   "quest": "Q4_C03_M6"
  },
  "text": "穿過一條很長很長的山洞，\n就看得到海上有一座像烏龜的島。\n我在島對面的那片平原等你。\n附註：撞到欄杆的地方，一點都不痛。\n下一站：答案的地方。"
 }
];
window.ITEM_ON_GET_C03_CONTENT = {
 "c03_stop_key": {
  "var_count": "C03_STOP_KEY"
 }
};
window.CH03_CONTENT_OVERLAY = {
 "npcs": {
  "K01": {
   "c03_station_staff": {
    "dialog": "D_C03_STATION_IDLE",
    "name": "車站站務員",
    "dialog_done": {
     "quest": "Q4_C03_M6",
     "dialog": "D_C03_STATION_IDLE_END"
    }
   },
   "c03_guide_sis": {
    "dialog": "D_C03_GUIDE_IDLE",
    "dialog_done": {
     "quest": "Q4_C03_M6",
     "dialog": "D_C03_GUIDE_IDLE_END"
    }
   },
   "c03_ferry_staff": {
    "dialog": "D_C03_FERRY_IDLE"
   },
   "c03_tourist": {
    "dialog": "D_C03_TOURIST_IDLE",
    "dialog_done": {
     "quest": "Q4_C03_M6",
     "dialog": "D_C03_TOURIST_IDLE_END"
    }
   },
   "c03_port_kid": {
    "dialog": "D_C03_PORTKID_IDLE",
    "dialog_done": {
     "quest": "Q4_C03_M6",
     "dialog": "D_C03_PORTKID_IDLE_END"
    },
    "quest": "Q4_C03_S2",
    "quests": [
     "Q4_C03_S2"
    ]
   },
   "c03_umbrella_grandma": {
    "dialog": "D_C03_UMB_IDLE",
    "name": "雨傘阿嬤",
    "dialog_done": {
     "quest": "Q4_C03_M6",
     "dialog": "D_C03_UMB_IDLE_END"
    },
    "quest": "Q4_C03_S1",
    "quests": [
     "Q4_C03_S1"
    ]
   },
   "c03_snack": {
    "dialog": "D_C03_SNACK_IDLE",
    "name": "名產攤大哥"
   },
   "c03_lantern_uncle": {
    "dialog": "D_C03_LANTERN_IDLE",
    "name": "阿福伯",
    "dialog_done": {
     "quest": "Q4_C03_M6",
     "dialog": "D_C03_LANTERN_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "all": [
        {
         "active": "Q4_C03_M2"
        },
        {
         "var": "C03_STOP_KEY",
         "gte": 4
        }
       ]
      },
      "dialog": "D_C03_LANTERN_KEYS4"
     }
    ],
    "quest": "Q4_C03_M2",
    "quests": [
     "Q4_C03_M2"
    ],
    "placements": [
     {
      "when": {
       "any": [
        {
         "quest": "Q4_C03_M2"
        },
        {
         "flag": "_dlg:D_C03_M2_MACHINE"
        }
       ]
      },
      "hidden": true
     }
    ]
   },
   "c03_shop2": {
    "dialog": "D_C03_SHOP2_IDLE",
    "name": "名產店姊姊"
   },
   "c03_photo_sis": {
    "dialog": "D_C03_PHOTO_IDLE",
    "dialog_done": {
     "quest": "Q4_C03_M6",
     "dialog": "D_C03_PHOTO_IDLE_END"
    }
   },
   "c03_park_uncle": {
    "dialog": "D_C03_PARK_IDLE",
    "dialog_done": {
     "quest": "Q4_C03_M6",
     "dialog": "D_C03_PARK_IDLE_END"
    },
    "quest": "Q4_C03_S7",
    "quests": [
     "Q4_C03_S7"
    ]
   },
   "c03_clan_aunt": {
    "dialog": "D_C03_CLAN_IDLE",
    "name": "志工阿姨",
    "dialog_done": {
     "quest": "Q4_C03_M6",
     "dialog": "D_C03_CLAN_IDLE_END"
    },
    "quest": "Q4_C03_S3",
    "quests": [
     "Q4_C03_S3"
    ]
   },
   "c03_mob_bus": {
    "dialog": "D_C03_MOB_BUS",
    "name": "公車司機",
    "dialog_done": {
     "quest": "Q4_C03_M6",
     "dialog": "D_C03_MOB_BUS_END"
    }
   },
   "c03_guild": {
    "dialog": "D_C03_GUILD_IDLE",
    "name": "公會導師",
    "dialog_done": {
     "quest": "Q4_C03_M6",
     "dialog": "D_C03_GUILD_IDLE_END"
    }
   }
  },
  "K02": {
   "c03_ranger": {
    "dialog": "D_C03_RANGER_IDLE",
    "name": "林大哥",
    "dialog_done": {
     "quest": "Q4_C03_M6",
     "dialog": "D_C03_RANGER_IDLE_END"
    },
    "quest": "Q4_C03_M1",
    "quests": [
     "Q4_C03_M1",
     "Q4_C03_M3"
    ]
   },
   "c03_hiker": {
    "dialog": "D_C03_HIKER_IDLE",
    "dialog_done": {
     "quest": "Q4_C03_M6",
     "dialog": "D_C03_HIKER_IDLE_END"
    },
    "quest": "Q4_C03_S4",
    "quests": [
     "Q4_C03_S4"
    ]
   },
   "c03_student": {
    "dialog": "D_C03_STUDENT_IDLE",
    "dialog_done": {
     "quest": "Q4_C03_M6",
     "dialog": "D_C03_STUDENT_IDLE_END"
    }
   }
  },
  "K03": {
   "c03_angler": {
    "dialog": "D_C03_WIT3",
    "name": "釣魚阿伯",
    "dialog_done": {
     "quest": "Q4_C03_M6",
     "dialog": "D_C03_ANGLER_IDLE_END"
    },
    "quest": "Q4_C03_S5",
    "quests": [
     "Q4_C03_S5"
    ]
   },
   "c03_fisher_kid": {
    "dialog": "D_C03_FKID_IDLE",
    "dialog_done": {
     "quest": "Q4_C03_M6",
     "dialog": "D_C03_FKID_IDLE_END"
    }
   },
   "c03_cave_aunt": {
    "dialog": "D_C03_CAVE_IDLE",
    "dialog_done": {
     "quest": "Q4_C03_M6",
     "dialog": "D_C03_CAVE_IDLE_END"
    }
   }
  },
  "K04": {
   "c03_light_vol": {
    "dialog": "D_C03_LVOL_IDLE",
    "name": "燈塔解說志工",
    "dialog_done": {
     "quest": "Q4_C03_M6",
     "dialog": "D_C03_LVOL_IDLE_END"
    },
    "quest": "Q4_C03_M6",
    "quests": [
     "Q4_C03_M6"
    ]
   },
   "c03_kite_kid": {
    "dialog": "D_C03_KITE_IDLE",
    "dialog_done": {
     "quest": "Q4_C03_M6",
     "dialog": "D_C03_KITE_IDLE_END"
    }
   }
  },
  "K05": {
   "c03_tunnel_uncle": {
    "dialog": "D_C03_TUNNEL_IDLE",
    "name": "巡守隊阿伯",
    "dialog_done": {
     "quest": "Q4_C03_M6",
     "dialog": "D_C03_TUNNEL_IDLE_END"
    },
    "quest": "Q4_C03_M5",
    "quests": [
     "Q4_C03_M5"
    ]
   },
   "c03_old_teacher": {
    "dialog": "D_C03_OLDT_IDLE",
    "name": "陳老師",
    "dialog_done": {
     "quest": "Q4_C03_M6",
     "dialog": "D_C03_OLDT_IDLE_END"
    },
    "quest": "Q4_C03_S8",
    "quests": [
     "Q4_C03_S8"
    ]
   },
   "c03_jogger": {
    "dialog": "D_C03_JOG_IDLE"
   }
  },
  "K06": {
   "c03_lantern_uncle": {
    "dialog": "D_C03_LANTERN_IDLE",
    "name": "阿福伯",
    "dialog_done": {
     "quest": "Q4_C03_M6",
     "dialog": "D_C03_LANTERN_IDLE_END"
    },
    "quest": "Q4_C03_M2",
    "quests": [
     "Q4_C03_M2"
    ],
    "placements": [
     {
      "when": {
       "not": {
        "active": "Q4_C03_M2"
       }
      },
      "hidden": true
     }
    ]
   },
   "c03_mob_crowd1": {
    "dialog": "D_C03_K06_CROWD",
    "name": "看水燈的阿嬤",
    "dialog_done": {
     "quest": "Q4_C03_M2",
     "dialog": "D_C03_K06_AFTER"
    }
   },
   "c03_mob_crowd2": {
    "dialog": "D_C03_MOB_CROWD2",
    "name": "回鄉的大學生",
    "dialog_done": {
     "quest": "Q4_C03_M2",
     "dialog": "D_C03_MOB_CROWD2_END"
    }
   },
   "c03_mob_staff": {
    "dialog": "D_C03_MOB_STAFF",
    "name": "觀看區志工",
    "dialog_done": {
     "quest": "Q4_C03_M2",
     "dialog": "D_C03_MOB_STAFF_END"
    }
   }
  },
  "KI1": {
   "c03_inn": {
    "dialog": "D_C03_INN_IDLE",
    "name": "旅店老闆娘",
    "dialog_done": {
     "quest": "Q4_C03_M6",
     "dialog": "D_C03_INN_IDLE_END"
    }
   }
  },
  "KI2": {
   "c03_apprentice": {
    "dialog": "D_C03_APPR_IDLE",
    "name": "小玲",
    "dialog_done": {
     "quest": "Q4_C03_M6",
     "dialog": "D_C03_APPR_IDLE_END"
    },
    "quest": "Q4_C03_S6",
    "quests": [
     "Q4_C03_S6"
    ]
   },
   "c03_lantern_uncle_in": {
    "dialog": "D_C03_LANTERN_IDLE",
    "name": "阿福伯",
    "dialog_done": {
     "quest": "Q4_C03_M6",
     "dialog": "D_C03_LANTERN_IDLE_END"
    },
    "placements": [
     {
      "when": {
       "not": {
        "quest": "Q4_C03_M2"
       }
      },
      "hidden": true
     }
    ]
   }
  },
  "KI3": {
   "c03_shop": {
    "dialog": "D_C03_SHOP_IDLE"
   },
   "c03_smith": {
    "dialog": "D_C03_SMITH_IDLE"
   }
  }
 },
 "notes": {},
 "chests": {},
 "pushPuzzles": {},
 "triggers": {
  "K01": [
   {
    "id": "TR_C03_ARRIVE",
    "area": [
     11,
     32,
     3,
     3
    ],
    "dialog": "D_C03_ARRIVE",
    "requires": {
     "not": {
      "flag": "_dlg:D_C03_ARRIVE"
     }
    }
   }
  ],
  "K06": [
   {
    "id": "TR_C03_M2_MACHINE",
    "area": [
     47,
     23,
     5,
     5
    ],
    "dialog": "D_C03_M2_MACHINE",
    "requires": {
     "all": [
      {
       "all": [
        {
         "active": "Q4_C03_M2"
        },
        {
         "var": "C03_STOP_KEY",
         "gte": 4
        }
       ]
      },
      {
       "not": {
        "flag": "_dlg:D_C03_M2_MACHINE"
       }
      }
     ]
    }
   }
  ],
  "K04": [
   {
    "id": "TR_C03_BOSS_ESCAPE",
    "area": [
     13,
     10,
     5,
     4
    ],
    "dialog": "D_C03_BOSS_ESCAPE",
    "requires": {
     "all": [
      {
       "boss": "b03_shanshan"
      },
      {
       "not": {
        "flag": "_dlg:D_C03_BOSS_ESCAPE"
       }
      }
     ]
    },
    "to": "K02",
    "tx": 16,
    "ty": 22
   }
  ],
  "KD1": [
   {
    "id": "TR_C03_KD_ENTER",
    "area": [
     26,
     38,
     4,
     2
    ],
    "dialog": "D_C03_KD_ENTER",
    "requires": {
     "not": {
      "flag": "_dlg:D_C03_KD_ENTER"
     }
    }
   }
  ]
 }
};
window.DIALOGS_PLACEHOLDER_CH03 = [];
