/*
 * 勇者大冒險II — 第 9 章內容草稿：劇本對話 367 段、說話者、委託 16 個、對話旗標，以及疊在白模地圖上的 NPC／寶箱設定與觸發區
 * 由工具產生（python tools/build_chapter_maps.py --ch 9 第二遍，讀 content/ch09/*.json；那些檔由 node tools/build_chapter_content.js --ch 9 從細規格匯入），請勿手動修改
 * 除錯專用：不在 index.html 裡。
 */
window.DIALOGS_C09_CONTENT = {
 "D_C09_ARRIVE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "火車往北開，窗外是稻田和魚塭。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "預告卡說：台灣第一座孔子廟！"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "門口寫著「全臺首學」四個字。"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "附註說，海邊的事什麼都沒看到……"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，我們就當作沒看到吧。"
  },
  {
   "who": "c09_guide_sis",
   "emotion": "開心",
   "text": "歡迎來台南！全臺首學就在這裡喔。"
  },
  {
   "who": "c09_guide_sis",
   "emotion": "平靜",
   "text": "台南的孔子廟，是台灣第一座。"
  },
  {
   "who": "hero",
   "emotion": "開心",
   "text": "答對了！下一站就是台南。"
  },
  {
   "who": "director",
   "emotion": "擔心",
   "text": "{name}，聽得到嗎？我是陳館長。"
  },
  {
   "who": "director",
   "emotion": "擔心",
   "text": "學甲慈濟宮剛剛打電話來，"
  },
  {
   "who": "director",
   "emotion": "擔心",
   "text": "交趾陶文化館的展示櫃空了一格。"
  },
  {
   "who": "director",
   "emotion": "平靜",
   "text": "志工阿姨在廟外等你們。"
  },
  {
   "who": "agu",
   "emotion": "神祕",
   "text": "咕……一定又是那孩子。"
  }
 ],
 "D_C09_M1A": [
  {
   "who": "c09_temple_vol",
   "emotion": "擔心",
   "text": "你們是博物館的小偵探？太好了！"
  },
  {
   "who": "c09_temple_vol",
   "emotion": "神祕",
   "text": "昨天有一個怪人站在廟外，"
  },
  {
   "who": "c09_temple_vol",
   "emotion": "神祕",
   "text": "他盯著廟頂那些彩色小人偶看，"
  },
  {
   "who": "c09_temple_vol",
   "emotion": "驚訝",
   "text": "看到脖子都酸了。"
  },
  {
   "who": "agu",
   "emotion": "神祕",
   "text": "咕！這是線索，阿哲記下來。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "記好了！一直看廟頂的彩色人偶！"
  },
  {
   "who": "c09_temple_vol",
   "emotion": "平靜",
   "text": "來，許大哥在文化館裡等你們。"
  }
 ],
 "D_C09_M1_HALL": [
  {
   "who": "c09_temple_staff",
   "emotion": "擔心",
   "text": "我是廟裡的工作人員，姓許。"
  },
  {
   "who": "c09_temple_staff",
   "emotion": "擔心",
   "text": "今天早上開館，這一格就空了。"
  },
  {
   "who": "c09_temple_staff",
   "emotion": "平靜",
   "text": "原本放的是葉王做的胖瘦羅漢。"
  },
  {
   "who": "c09_temple_staff",
   "emotion": "平靜",
   "text": "是用陶土和彩色的釉做的交趾陶。"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "空櫃子裡，放著一張發藍光的卡片。"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「葉王的胖瘦羅漢，我借走了。」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「一定會還。——怪盜夜光鷗」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「附註：我只是想近一點看他們的笑臉。」"
  },
  {
   "who": "classmate",
   "emotion": "生氣",
   "text": "想看就隔著玻璃看嘛！"
  },
  {
   "who": "c09_temple_staff",
   "emotion": "平靜",
   "text": "找到了，交給我放回去就好。"
  },
  {
   "who": "c09_temple_staff",
   "emotion": "平靜",
   "text": "這是很老的作品，要戴手套拿。"
  },
  {
   "who": "hero",
   "emotion": "開心",
   "text": "我們一定找回來，交給許大哥！"
  },
  {
   "who": "c09_temple_staff",
   "emotion": "平靜",
   "text": "志工阿姨在廟外，她有事想問你們。"
  }
 ],
 "D_C09_M1B": [
  {
   "who": "c09_temple_vol",
   "emotion": "開心",
   "text": "答對了！過節的習慣你們都懂。"
  },
  {
   "who": "c09_temple_vol",
   "emotion": "平靜",
   "text": "過年過節，這一帶最熱鬧了。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，那孩子這次又借了很老的東西。"
  },
  {
   "who": "c09_temple_vol",
   "emotion": "擔心",
   "text": "對了，左鎮的化石阿伯打電話來，"
  },
  {
   "who": "c09_temple_vol",
   "emotion": "擔心",
   "text": "說他的筆記被一陣熱風吹散了。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "記下來！左鎮、化石、阿伯！"
  }
 ],
 "D_C09_M2A": [
  {
   "who": "c09_fossil_uncle",
   "emotion": "擔心",
   "text": "唉呀，你們來得正好。"
  },
  {
   "who": "c09_fossil_uncle",
   "emotion": "平靜",
   "text": "我喜歡在這條河床邊找化石。"
  },
  {
   "who": "c09_fossil_uncle",
   "emotion": "平靜",
   "text": "找到了，就把地點寫進筆記。"
  },
  {
   "who": "c09_fossil_uncle",
   "emotion": "擔心",
   "text": "剛才一陣熱風，「呼——」地吹過來，"
  },
  {
   "who": "c09_fossil_uncle",
   "emotion": "擔心",
   "text": "筆記散成 5 張，飛到河床邊了。"
  },
  {
   "who": "c09_fossil_uncle",
   "emotion": "平靜",
   "text": "每一張的角落，都有寫頁碼。"
  },
  {
   "who": "hero",
   "emotion": "開心",
   "text": "阿伯，我們幫你撿回來！"
  }
 ],
 "D_C09_M2_SORT": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "5 張筆記，角落寫著 1 到 5。"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "照頁碼，一張一張排好。"
  }
 ],
 "D_C09_M2_WRONG": [
  {
   "who": "c09_fossil_uncle",
   "emotion": "平靜",
   "text": "再看看角落的頁碼，慢慢來。"
  }
 ],
 "D_C09_M2B": [
  {
   "who": "c09_fossil_uncle",
   "emotion": "開心",
   "text": "謝謝！筆記都回來了。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "阿伯，化石可以帶回家嗎？"
  },
  {
   "who": "c09_fossil_uncle",
   "emotion": "平靜",
   "text": "不行喔。化石要留在原地。"
  },
  {
   "who": "c09_fossil_uncle",
   "emotion": "平靜",
   "text": "我們拍照、記下地點就好。"
  },
  {
   "who": "c09_fossil_uncle",
   "emotion": "開心",
   "text": "留在原地，大家才都看得到。"
  },
  {
   "who": "hero",
   "emotion": "開心",
   "text": "拍照記錄，不帶回家！記住了。"
  },
  {
   "who": "c09_fossil_uncle",
   "emotion": "平靜",
   "text": "對了，公車站牌有車了，去哪都方便。"
  }
 ],
 "D_C09_M3A": [
  {
   "who": "c09_hayashi_aunt",
   "emotion": "開心",
   "text": "小朋友，你們也來看老百貨？"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "阿姨，有沒有看到奇怪的人？"
  },
  {
   "who": "c09_hayashi_aunt",
   "emotion": "神祕",
   "text": "有！他從我旁邊走過去，"
  },
  {
   "who": "c09_hayashi_aunt",
   "emotion": "驚訝",
   "text": "手上沾滿彩色的亮亮的顏料，"
  },
  {
   "who": "c09_hayashi_aunt",
   "emotion": "驚訝",
   "text": "指甲縫還有泥土。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "記好了！亮亮的顏料和泥土！"
  },
  {
   "who": "c09_hayashi_aunt",
   "emotion": "平靜",
   "text": "我在等孫子，他去樓上看展覽。"
  },
  {
   "who": "c09_hayashi_aunt",
   "emotion": "平靜",
   "text": "幫阿姨算算，他走了幾層樓？"
  }
 ],
 "D_C09_M3B": [
  {
   "who": "c09_hayashi_aunt",
   "emotion": "開心",
   "text": "先算一步，再算一步，就對了！"
  },
  {
   "who": "c09_hayashi_aunt",
   "emotion": "開心",
   "text": "寫成一條算式，更清楚呢。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "算完好渴，想喝冬瓜茶！"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，安平樹屋也要去問問。"
  }
 ],
 "D_C09_WIT3": [
  {
   "who": "c09_treehouse_guide",
   "emotion": "平靜",
   "text": "歡迎來樹屋！你們在找人？"
  },
  {
   "who": "c09_treehouse_guide",
   "emotion": "神祕",
   "text": "前天有個人在樹根旁邊轉來轉去。"
  },
  {
   "who": "c09_treehouse_guide",
   "emotion": "神祕",
   "text": "他身上掛著小刀和小刷子，"
  },
  {
   "who": "c09_treehouse_guide",
   "emotion": "驚訝",
   "text": "說要「捏」一個東西送人。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "記好了！小刀、小刷子、捏東西！"
  }
 ],
 "D_C09_TREE_IDLE": [
  {
   "who": "c09_treehouse_guide",
   "emotion": "平靜",
   "text": "樹根把老倉庫整個包起來了喔。"
  }
 ],
 "D_C09_M4A": [
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "{name}，我們一起來推理！"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "線索還沒問齊，先去問問看。"
  }
 ],
 "D_C09_M4_ASK": [
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "一直看廟頂的彩色人偶。"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "手上有亮亮的顏料，指甲有泥土。"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "掛著小刀和刷子，說要捏東西。"
  },
  {
   "who": "classmate",
   "emotion": "神祕",
   "text": "他這次扮成什麼人呢？"
  }
 ],
 "D_C09_M4_WRONG": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，泥土加上彩色的釉，再想想。"
  }
 ],
 "D_C09_M4B": [
  {
   "who": "hero",
   "emotion": "開心",
   "text": "是交趾陶匠人！"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "廟頂的彩色人偶，就是交趾陶。"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "用泥土捏、上釉，再燒出來。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "所以他手上才有泥土和釉！"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，山上的水道巡守伯伯在找人。"
  }
 ],
 "D_C09_M5L": [
  {
   "who": "c09_water_keeper",
   "emotion": "平靜",
   "text": "這裡是水道博物館，慢慢參觀喔。"
  }
 ],
 "D_C09_M5A": [
  {
   "who": "c09_water_keeper",
   "emotion": "擔心",
   "text": "你們來得正好。我是巡守志工。"
  },
  {
   "who": "c09_water_keeper",
   "emotion": "擔心",
   "text": "這兩天，地下傳來咕嘟咕嘟聲，"
  },
  {
   "who": "c09_water_keeper",
   "emotion": "擔心",
   "text": "有人把水門亂開，水位一直跳。"
  },
  {
   "who": "c09_water_keeper",
   "emotion": "平靜",
   "text": "鐵柵門我幫你們打開。"
  },
  {
   "who": "c09_water_keeper",
   "emotion": "平靜",
   "text": "門口的說明板，要先讀喔。"
  },
  {
   "who": "agu",
   "emotion": "神祕",
   "text": "咕，裡面沒有地圖，跟緊我。"
  }
 ],
 "D_C09_AD_SIGN_REAL": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【說明板】原臺南水道是國定古蹟，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "現在是水道博物館，可以參觀。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "真的淨水池裡面不開放喔。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "這條地下水路，是遊戲想像的。"
  }
 ],
 "D_C09_AD_SIGN_RULE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【水門規則】1. 水從進水渠出發，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "只往箭頭方向流；門開著才過得去。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "2. 有水流進來、出水門都關著："
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "水位是 3。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "3. 有水流進來、有開著的出水門："
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "水停在開著的門裡，最低的門洞高度。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "4. 沒有水流進來：水流光，水位是 0。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "水位不超過地面高度，就能走。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "浮板要水滿（3）才浮得起來。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "深水溝不能走。選錯了，可以再選一次。"
  }
 ],
 "D_C09_AD_SIGN_RULE_ZHE": [
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "門上的小鐵牌，寫著「門洞高」幾。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，牆上的水位尺有 0、1、2、3。"
  }
 ],
 "D_C09_AD_RESET": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "拉下紅色拉桿，水門都回到開始的樣子。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，可以一直重來，不用急。"
  }
 ],
 "D_C09_AD_A_START": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "池底淹滿了水，水位尺停在 3。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "排水門有兩道：門洞高 1、門洞高 0。"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "要走池底，水位要變成 0 才行吧？"
  }
 ],
 "D_C09_AD_A_HALF": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "水還是太深，沒有流光。"
  },
  {
   "who": "classmate",
   "emotion": "擔心",
   "text": "池底還是淹著耶。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，再讀一次說明板第 3 條。"
  }
 ],
 "D_C09_AD_A_DONE": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "水流光了，池底露出來！"
  },
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "池底有一把機關鑰匙。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "門洞越低，水就流得越低！"
  }
 ],
 "D_C09_AD_B_START": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "兩個水池：一池有台階，一池有浮板。"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "台階是 1 那麼高，浮板要水滿。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，上一池流出去的水，會到哪裡？"
  }
 ],
 "D_C09_AD_B_DONE": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "浮板浮起來了，和岸一樣高！"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "原來上一池的水，會流進下一池！"
  }
 ],
 "D_C09_AD_PHONE_SIGN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【說明板】聲音是東西振動產生的。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "對著傳聲筒說話，線會跟著振動，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "把聲音傳到另一頭。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "線要拉緊，中間不能被東西夾住，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "聲音才傳得過去。"
  }
 ],
 "D_C09_AD_PHONE_START": [
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "門上有一個聽筒，連著一條細線！"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "線通到哪裡？跟著線走走看。"
  }
 ],
 "D_C09_AD_PHONE_CLIP": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "一個大夾子，把線夾住了。"
  }
 ],
 "D_C09_AD_PHONE_REEL": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "這是捲線器。修理的方法，要到旁邊的傳聲筒選。"
  }
 ],
 "D_C09_AD_PHONE_FAIL": [
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "開門！"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，聲音好像在半路停住了。"
  }
 ],
 "D_C09_AD_PHONE_DONE": [
  {
   "who": "hero",
   "emotion": "開心",
   "text": "開門！"
  },
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "細線嗡嗡振動，階梯的鐵門打開了。"
  },
  {
   "who": "agu",
   "emotion": "開心",
   "text": "咕，聲音沿著線跑過去了！"
  }
 ],
 "D_C09_AD_ELITE": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "紅色的大閥門擋在捲線器前，轉起來了！"
  },
  {
   "who": "agu",
   "emotion": "驚訝",
   "text": "咕！是發條機關，小心水柱！"
  }
 ],
 "D_C09_AD_ELITE_WIN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "轉轉號的轉盤卡住，停下來了。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，現在可以碰到捲線器了。"
  }
 ],
 "D_C09_AD_COUNT_SIGN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【說明板】水槽裡現在有幾公升？"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "把答案轉到轉盤上。"
  }
 ],
 "D_C09_AD_COUNT_BUCKET": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "水桶上寫著：「每桶 6 公升」。"
  }
 ],
 "D_C09_AD_COUNT_MEMO": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "工人的記事本：「倒了 4 桶，」"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "「又舀走 9 公升。」"
  }
 ],
 "D_C09_AD_COUNT_DONE": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "喀啦一聲，鎖打開了。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "先算一步再算一步，跟林百貨一樣！"
  }
 ],
 "D_C09_AD_COUNT_WRONG": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "轉盤「喀」了一聲，沒有打開。"
  }
 ],
 "D_C09_AD_MBOSS": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "大大的量水錶，指針轉個不停！"
  },
  {
   "who": "classmate",
   "emotion": "擔心",
   "text": "眼睛被晃得好花……"
  }
 ],
 "D_C09_AD_MBOSS_WIN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "咕嘟號停下來了，指針停在「b：3」。"
  },
  {
   "who": "agu",
   "emotion": "神祕",
   "text": "咕，b 是哪一池？記住這個刻度。"
  }
 ],
 "D_C09_AD_C_START": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "三個水池：池底、浮板、低台階。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "終點岸上，有一道大鐵門。"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "水會往低的地方流，先關哪一個門？"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，規則都在板子上，一步一步來。"
  }
 ],
 "D_C09_AD_C_DONE": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "三個水池的水位都對了，喀啦喀啦！"
  },
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "大鐵門慢慢升起來。"
  }
 ],
 "D_C09_WATER_END": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "門後是一張小小的工作檯。"
  },
  {
   "who": "hero",
   "emotion": "驚訝",
   "text": "是發條章魚的設計圖！"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "觸手畫得好像樹根喔。"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "紙條：「今晚，樹屋外的廣場見。」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「附註：我捏陶，捏得很好。」"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，牆上有拉桿，拉開後門吧。"
  },
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "後門打開了，外面就是水道園區。"
  }
 ],
 "D_C09_M6A": [
  {
   "who": "c09_treehouse_guide",
   "emotion": "擔心",
   "text": "晚上樹屋園區已經關門了，"
  },
  {
   "who": "c09_treehouse_guide",
   "emotion": "擔心",
   "text": "可是巡夜伯伯說，廣場上有人，"
  },
  {
   "who": "c09_treehouse_guide",
   "emotion": "神祕",
   "text": "一直在那裡捏陶土。"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "我們去看看！"
  }
 ],
 "D_C09_GUARD_IDLE": [
  {
   "who": "c09_night_guard",
   "emotion": "平靜",
   "text": "園區關門了，白天再來喔。"
  }
 ],
 "D_C09_GUARD_OPEN": [
  {
   "who": "c09_night_guard",
   "emotion": "平靜",
   "text": "是小偵探啊。我陪你們開圍欄。"
  },
  {
   "who": "c09_night_guard",
   "emotion": "擔心",
   "text": "那個人說他在等客人，好奇怪。"
  }
 ],
 "D_C09_M6B": [
  {
   "who": "c09_temple_staff",
   "emotion": "驚訝",
   "text": "這是……裝羅漢的木盒？"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "我們沒有打開，交給許大哥。"
  },
  {
   "who": "c09_temple_staff",
   "emotion": "平靜",
   "text": "謝謝你們。我戴上手套。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "許大哥小心打開軟布，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "把胖瘦羅漢放回展示櫃。"
  },
  {
   "who": "c09_temple_staff",
   "emotion": "開心",
   "text": "一點都沒有傷到，太好了。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "兩個人都笑咪咪的耶。"
  },
  {
   "who": "c09_temple_staff",
   "emotion": "平靜",
   "text": "葉王把衣袖做得好薄，像在飄。"
  },
  {
   "who": "director",
   "emotion": "開心",
   "text": "{name}，辛苦了！文物守護章第 9 枚！"
  },
  {
   "who": "agu",
   "emotion": "神祕",
   "text": "咕，那孩子好像很喜歡做東西的人。"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "預告卡我來念，寫進筆記！"
  }
 ],
 "D_C09_S1A": [
  {
   "who": "c09_confucius_vol",
   "emotion": "開心",
   "text": "要一起讀書嗎？大樹下很涼喔。"
  },
  {
   "who": "c09_confucius_vol",
   "emotion": "平靜",
   "text": "這裡是全臺首學，最適合讀書了。"
  },
  {
   "who": "c09_confucius_vol",
   "emotion": "平靜",
   "text": "今天讀〈海中的熱帶雨林〉。"
  },
  {
   "who": "c09_confucius_vol",
   "emotion": "平靜",
   "text": "讀完，回答三個問題吧！"
  }
 ],
 "D_C09_S1B": [
  {
   "who": "c09_confucius_vol",
   "emotion": "開心",
   "text": "全答對！你讀得好仔細。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "海裡也有雨林，好想去看！"
  }
 ],
 "D_C09_S2A": [
  {
   "who": "c09_lantern_grandpa",
   "emotion": "開心",
   "text": "來，看阿公做燈籠。"
  },
  {
   "who": "c09_lantern_grandpa",
   "emotion": "平靜",
   "text": "元宵節，小朋友都提燈籠。"
  },
  {
   "who": "c09_lantern_grandpa",
   "emotion": "平靜",
   "text": "一年有好多節日，你們知道幾個？"
  }
 ],
 "D_C09_S2B": [
  {
   "who": "c09_lantern_grandpa",
   "emotion": "開心",
   "text": "厲害！節日的故事你都懂。"
  },
  {
   "who": "c09_lantern_grandpa",
   "emotion": "平靜",
   "text": "過節，就是一家人聚在一起。"
  }
 ],
 "D_C09_S3A": [
  {
   "who": "c09_draw_kid",
   "emotion": "開心",
   "text": "我在畫洋行的拱門，好多個！"
  },
  {
   "who": "c09_draw_kid",
   "emotion": "擔心",
   "text": "顏料不知道夠不夠，你可以幫我算嗎？"
  }
 ],
 "D_C09_S3B": [
  {
   "who": "c09_draw_kid",
   "emotion": "開心",
   "text": "夠用了！我要把拱門全畫完。"
  }
 ],
 "D_C09_S4A": [
  {
   "who": "c09_bird_vol",
   "emotion": "擔心",
   "text": "噓……小聲一點。"
  },
  {
   "who": "c09_bird_vol",
   "emotion": "平靜",
   "text": "遠遠那群白色的鳥，是黑面琵鷺。"
  },
  {
   "who": "c09_bird_vol",
   "emotion": "擔心",
   "text": "可是有一陣怪風，一直吹，"
  },
  {
   "who": "c09_bird_vol",
   "emotion": "擔心",
   "text": "把平台的鐵牌吹得嘩啦嘩啦響。"
  },
  {
   "who": "c09_bird_vol",
   "emotion": "平靜",
   "text": "可以幫我讓那 3 陣風安靜嗎？"
  }
 ],
 "D_C09_S4B": [
  {
   "who": "c09_bird_vol",
   "emotion": "開心",
   "text": "安靜多了，謝謝你們。"
  },
  {
   "who": "c09_bird_vol",
   "emotion": "平靜",
   "text": "考考你們，聲音是怎麼來的？"
  },
  {
   "who": "hero",
   "emotion": "開心",
   "text": "我來想想看！"
  }
 ],
 "D_C09_S4C": [
  {
   "who": "c09_bird_vol",
   "emotion": "開心",
   "text": "答對了！所以看鳥要小小聲。"
  },
  {
   "who": "c09_bird_vol",
   "emotion": "平靜",
   "text": "不靠近、不餵食，遠遠看就好。"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "（用氣音）琵鷺，晚安……"
  }
 ],
 "D_C09_S5A": [
  {
   "who": "c09_salt_kid",
   "emotion": "開心",
   "text": "這座白白的山，全部都是鹽喔！"
  },
  {
   "who": "c09_salt_kid",
   "emotion": "平靜",
   "text": "我在玩搬鹽袋，幫我數一數？"
  }
 ],
 "D_C09_S5B": [
  {
   "who": "c09_salt_kid",
   "emotion": "開心",
   "text": "數對了！你算得比我快。"
  }
 ],
 "D_C09_S6A": [
  {
   "who": "c09_fossil_staff",
   "emotion": "擔心",
   "text": "語音導覽機怎麼沒聲音了？"
  },
  {
   "who": "c09_fossil_staff",
   "emotion": "平靜",
   "text": "一邊修，一邊考你們聲音的事。"
  }
 ],
 "D_C09_S6B": [
  {
   "who": "c09_fossil_staff",
   "emotion": "開心",
   "text": "有聲音了！喇叭動起來了。"
  },
  {
   "who": "c09_fossil_staff",
   "emotion": "平靜",
   "text": "聲音就是這樣振動出來的。"
  }
 ],
 "D_C09_S7A": [
  {
   "who": "c09_siraya_sis",
   "emotion": "開心",
   "text": "你們好！我是西拉雅族的人。"
  },
  {
   "who": "c09_siraya_sis",
   "emotion": "平靜",
   "text": "我在這裡的小學當老師。"
  },
  {
   "who": "c09_siraya_sis",
   "emotion": "擔心",
   "text": "一陣怪風，把我做的參觀須知小卡，"
  },
  {
   "who": "c09_siraya_sis",
   "emotion": "擔心",
   "text": "吹散了 5 張在街上。"
  },
  {
   "who": "c09_siraya_sis",
   "emotion": "平靜",
   "text": "要給來部落玩的客人看的。"
  },
  {
   "who": "c09_siraya_sis",
   "emotion": "平靜",
   "text": "可以幫我撿回來嗎？"
  }
 ],
 "D_C09_S7B": [
  {
   "who": "c09_siraya_sis",
   "emotion": "開心",
   "text": "都找回來了，謝謝你們！"
  },
  {
   "who": "c09_siraya_sis",
   "emotion": "平靜",
   "text": "吉貝耍，是木棉花部落的意思。"
  },
  {
   "who": "c09_siraya_sis",
   "emotion": "平靜",
   "text": "部落裡有家族的公廨，也有大公廨。"
  },
  {
   "who": "c09_siraya_sis",
   "emotion": "平靜",
   "text": "沒有開放的公廨，請不要隨便進去。"
  },
  {
   "who": "c09_siraya_sis",
   "emotion": "平靜",
   "text": "在部落裡，也要小聲一點喔。"
  },
  {
   "who": "c09_siraya_sis",
   "emotion": "平靜",
   "text": "我們的夜祭，是很重要的祭典。"
  },
  {
   "who": "c09_siraya_sis",
   "emotion": "平靜",
   "text": "農曆九月初四的晚上開始。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，祭典的時候，在外面看就好。"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "這張小卡，我也要記進筆記。"
  }
 ],
 "D_C09_S8A": [
  {
   "who": "c09_museum_vol",
   "emotion": "開心",
   "text": "來看老照片！這是以前過年。"
  },
  {
   "who": "c09_museum_vol",
   "emotion": "平靜",
   "text": "以前和現在，過節有什麼一樣的？"
  }
 ],
 "D_C09_S8B": [
  {
   "who": "c09_museum_vol",
   "emotion": "開心",
   "text": "答對了！節日把大家連在一起。"
  }
 ],
 "D_C09_S9A": [
  {
   "who": "c09_tourist",
   "emotion": "開心",
   "text": "Hello! Is this Tainan?"
  },
  {
   "who": "hero",
   "emotion": "開心",
   "text": "Yes! 這裡是台南。"
  },
  {
   "who": "c09_tourist",
   "emotion": "平靜",
   "text": "Help me, please! 幫幫我？"
  }
 ],
 "D_C09_S9B": [
  {
   "who": "c09_tourist",
   "emotion": "開心",
   "text": "Thank you! I like Tainan!"
  }
 ],
 "D_C09_STATION_IDLE": [
  {
   "who": "c09_station_staff",
   "emotion": "平靜",
   "text": "臺南車站到了，出站小心喔。"
  }
 ],
 "D_C09_STATION_IDLE_END": [
  {
   "who": "c09_station_staff",
   "emotion": "開心",
   "text": "聽說羅漢回家了？小偵探好厲害！"
  },
  {
   "who": "c09_station_staff",
   "emotion": "平靜",
   "text": "要坐火車去下一站，也是在這裡喔。"
  }
 ],
 "D_C09_GUIDE_IDLE": [
  {
   "who": "c09_guide_sis",
   "emotion": "平靜",
   "text": "孔子廟紅紅的牆，很好認喔。"
  }
 ],
 "D_C09_GUIDE_IDLE_END": [
  {
   "who": "c09_guide_sis",
   "emotion": "開心",
   "text": "聽說羅漢回家了，真是太好了！"
  }
 ],
 "D_C09_GUILD_IDLE": [
  {
   "who": "c09_guild",
   "emotion": "平靜",
   "text": "想換職業，隨時來找我。"
  }
 ],
 "D_C09_GUILD_IDLE_END": [
  {
   "who": "c09_guild",
   "emotion": "開心",
   "text": "府城小偵探，越來越強了喔。"
  }
 ],
 "D_C09_GUILD_MASTER": [
  {
   "who": "c09_guild",
   "emotion": "開心",
   "text": "哦！{name}，你的職業到 30 級了！"
  },
  {
   "who": "c09_guild",
   "emotion": "開心",
   "text": "恭喜你，出師了！"
  },
  {
   "who": "c09_guild",
   "emotion": "平靜",
   "text": "出師，就是這個職業的基本功都學會了。"
  },
  {
   "who": "c09_guild",
   "emotion": "平靜",
   "text": "之後打怪，經驗一樣會算，還會變強。"
  },
  {
   "who": "c09_guild",
   "emotion": "平靜",
   "text": "下一階段的職業，之後才會開放。"
  },
  {
   "who": "c09_guild",
   "emotion": "開心",
   "text": "現在先繼續冒險吧！"
  },
  {
   "who": "c09_guild",
   "emotion": "平靜",
   "text": "想多學一種職業，也可以來這裡換。"
  },
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "得到稱號「初級出師」！"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "偵探筆記多了一頁「出師紀念」。"
  },
  {
   "who": "agu",
   "emotion": "開心",
   "text": "咕！{name}好厲害！"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "我要在紀念頁上畫一朵花！"
  }
 ],
 "D_C09_GUILD_MASTER_AGAIN": [
  {
   "who": "c09_guild",
   "emotion": "平靜",
   "text": "出師的感覺不錯吧？繼續加油！"
  }
 ],
 "D_C09_SNACK_IDLE": [
  {
   "who": "c09_snack",
   "emotion": "開心",
   "text": "來喔，台南的小吃，吃了有力氣！"
  }
 ],
 "D_C09_HAYASHI_IDLE": [
  {
   "who": "c09_hayashi_aunt",
   "emotion": "平靜",
   "text": "這棟老百貨，快一百年前就開幕了喔。"
  }
 ],
 "D_C09_HAYASHI_IDLE_END": [
  {
   "who": "c09_hayashi_aunt",
   "emotion": "開心",
   "text": "我孫子下來了，我們要去吃碗粿。"
  }
 ],
 "D_C09_STORY_IDLE": [
  {
   "who": "c09_confucius_vol",
   "emotion": "平靜",
   "text": "孔子廟裡要安靜，在外面讀書吧。"
  }
 ],
 "D_C09_STORY_IDLE_END": [
  {
   "who": "c09_confucius_vol",
   "emotion": "開心",
   "text": "下次讀書會，記得再來喔。"
  }
 ],
 "D_C09_LANTERN_IDLE": [
  {
   "who": "c09_lantern_grandpa",
   "emotion": "平靜",
   "text": "竹子先綁好，再糊上紙。"
  }
 ],
 "D_C09_LANTERN_IDLE_END": [
  {
   "who": "c09_lantern_grandpa",
   "emotion": "開心",
   "text": "燈籠做好了，晚上點起來亮亮的。"
  }
 ],
 "D_C09_BUS_IDLE": [
  {
   "who": "c09_bus_driver",
   "emotion": "平靜",
   "text": "去過的站牌，都可以坐車過去。"
  }
 ],
 "D_C09_BUS_IDLE_END": [
  {
   "who": "c09_bus_driver",
   "emotion": "開心",
   "text": "小偵探，要去哪一站？"
  }
 ],
 "D_C09_MOB_STUDENT": [
  {
   "who": "c09_mob_student",
   "emotion": "平靜",
   "text": "老街好多老房子，畫不完。"
  }
 ],
 "D_C09_MOB_STUDENT_END": [
  {
   "who": "c09_mob_student",
   "emotion": "開心",
   "text": "聽說昨晚樹屋那邊，有人點燈籠捏陶耶。"
  }
 ],
 "D_C09_INN_IDLE": [
  {
   "who": "c09_inn",
   "emotion": "平靜",
   "text": "累了就來休息，房間很乾淨喔。"
  }
 ],
 "D_C09_INN_IDLE_END": [
  {
   "who": "c09_inn",
   "emotion": "開心",
   "text": "今晚好好睡，明天再去下一站吧。"
  }
 ],
 "D_C09_SHOP_IDLE": [
  {
   "who": "c09_shop",
   "emotion": "開心",
   "text": "回復藥、提神糖，都在這裡。"
  }
 ],
 "D_C09_SMITH_IDLE": [
  {
   "who": "c09_smith",
   "emotion": "平靜",
   "text": "我以前做木工，裝備也做得很牢。"
  }
 ],
 "D_C09_TREE_IDLE_END": [
  {
   "who": "c09_treehouse_guide",
   "emotion": "開心",
   "text": "那個人被樹根絆倒，跑得好狼狽。"
  }
 ],
 "D_C09_DRAW_IDLE": [
  {
   "who": "c09_draw_kid",
   "emotion": "平靜",
   "text": "洋行的拱門，一個接一個。"
  }
 ],
 "D_C09_DRAW_IDLE_END": [
  {
   "who": "c09_draw_kid",
   "emotion": "開心",
   "text": "我把你們也畫進去了！"
  }
 ],
 "D_C09_MOB_JOGGER": [
  {
   "who": "c09_mob_jogger",
   "emotion": "平靜",
   "text": "運河邊散步，風好舒服。"
  }
 ],
 "D_C09_MOB_JOGGER_END": [
  {
   "who": "c09_mob_jogger",
   "emotion": "開心",
   "text": "昨晚樹屋那邊好熱鬧喔。"
  }
 ],
 "D_C09_TEMPLEVOL_IDLE": [
  {
   "who": "c09_temple_vol",
   "emotion": "擔心",
   "text": "羅漢不知道有沒有被好好照顧……"
  },
  {
   "who": "c09_temple_vol",
   "emotion": "平靜",
   "text": "左鎮的化石阿伯、林百貨的阿姨，去問問看。"
  }
 ],
 "D_C09_TEMPLEVOL_IDLE_END": [
  {
   "who": "c09_temple_vol",
   "emotion": "開心",
   "text": "羅漢回來了，謝謝小偵探！"
  }
 ],
 "D_C09_BIRD_IDLE": [
  {
   "who": "c09_bird_vol",
   "emotion": "平靜",
   "text": "繩子圍起來的地方，不要過去喔。"
  }
 ],
 "D_C09_BIRD_IDLE_END": [
  {
   "who": "c09_bird_vol",
   "emotion": "開心",
   "text": "今天琵鷺睡得很好。"
  }
 ],
 "D_C09_SALT_IDLE": [
  {
   "who": "c09_salt_kid",
   "emotion": "開心",
   "text": "鹽山好白，好像下雪喔！"
  }
 ],
 "D_C09_SALT_IDLE_END": [
  {
   "who": "c09_salt_kid",
   "emotion": "開心",
   "text": "我把鹽袋排成一座小鹽山了！"
  }
 ],
 "D_C09_MUSEUM_IDLE": [
  {
   "who": "c09_museum_vol",
   "emotion": "平靜",
   "text": "博物館旁邊的湖，很漂亮吧。"
  }
 ],
 "D_C09_MUSEUM_IDLE_END": [
  {
   "who": "c09_museum_vol",
   "emotion": "開心",
   "text": "下次進館裡，看更多台灣的故事。"
  }
 ],
 "D_C09_TOURIST_IDLE": [
  {
   "who": "c09_tourist",
   "emotion": "開心",
   "text": "Hello! Is this Tainan?"
  }
 ],
 "D_C09_TOURIST_IDLE_END": [
  {
   "who": "c09_tourist",
   "emotion": "開心",
   "text": "Thank you! Bye!"
  }
 ],
 "D_C09_FOSSIL_IDLE": [
  {
   "who": "c09_fossil_uncle",
   "emotion": "平靜",
   "text": "化石不會跑，慢慢找就好。"
  }
 ],
 "D_C09_FOSSIL_IDLE_END": [
  {
   "who": "c09_fossil_uncle",
   "emotion": "開心",
   "text": "今天又拍到一塊，記進筆記了！"
  }
 ],
 "D_C09_FSTAFF_IDLE": [
  {
   "who": "c09_fossil_staff",
   "emotion": "平靜",
   "text": "牆上一層一層的，是地層喔。"
  }
 ],
 "D_C09_FSTAFF_IDLE_END": [
  {
   "who": "c09_fossil_staff",
   "emotion": "開心",
   "text": "導覽機現在講得好清楚。"
  }
 ],
 "D_C09_KEEPER_IDLE": [
  {
   "who": "c09_water_keeper",
   "emotion": "平靜",
   "text": "這裡以前是給台南人送水的地方。"
  }
 ],
 "D_C09_KEEPER_IDLE_END": [
  {
   "who": "c09_water_keeper",
   "emotion": "開心",
   "text": "水位不跳了，地下好安靜。"
  }
 ],
 "D_C09_SIRAYA_IDLE": [
  {
   "who": "c09_siraya_sis",
   "emotion": "平靜",
   "text": "部落裡要小聲，大家住在這裡喔。"
  }
 ],
 "D_C09_SIRAYA_IDLE_END": [
  {
   "who": "c09_siraya_sis",
   "emotion": "開心",
   "text": "小卡發給客人了，大家都很小聲喔。"
  }
 ],
 "D_C09_GRANDMA_IDLE": [
  {
   "who": "c09_siraya_grandma",
   "emotion": "開心",
   "text": "小朋友，來吉貝耍玩啊？"
  },
  {
   "who": "c09_siraya_grandma",
   "emotion": "開心",
   "text": "我們的族名，被正式認定了。"
  },
  {
   "who": "c09_siraya_grandma",
   "emotion": "平靜",
   "text": "我等這一天，等了好久喔。"
  }
 ],
 "D_C09_GRANDMA_IDLE_END": [
  {
   "who": "c09_siraya_grandma",
   "emotion": "開心",
   "text": "下次再來，木棉花開的時候最漂亮。"
  }
 ],
 "D_C09_STORE_IDLE": [
  {
   "who": "c09_shop_auntie",
   "emotion": "平靜",
   "text": "要買飲料嗎？天氣好熱喔。"
  }
 ],
 "D_C09_STORE_IDLE_END": [
  {
   "who": "c09_shop_auntie",
   "emotion": "開心",
   "text": "那陣怪風不見了，曬穀場好乾淨。"
  }
 ],
 "D_C09_DAM_IDLE": [
  {
   "who": "c09_dam_uncle",
   "emotion": "平靜",
   "text": "遠遠那片水，是烏山頭水庫喔。"
  }
 ],
 "D_C09_DAM_IDLE_END": [
  {
   "who": "c09_dam_uncle",
   "emotion": "開心",
   "text": "看水庫的風景，心情很好。"
  }
 ],
 "D_C09_MOB_SCOOTER": [
  {
   "who": "c09_mob_scooter",
   "emotion": "平靜",
   "text": "便當送到林百貨，要趕快！小心車喔。"
  }
 ],
 "D_C09_MOB_SCOOTER_END": [
  {
   "who": "c09_mob_scooter",
   "emotion": "開心",
   "text": "今天的便當，多送一個給巡夜伯伯。"
  }
 ],
 "D_C09_MOB_NIGHTVOL": [
  {
   "who": "c09_mob_nightvol",
   "emotion": "平靜",
   "text": "樹根是古蹟的一部分，不要爬喔。"
  }
 ],
 "D_C09_MOB_NIGHTVOL_END": [
  {
   "who": "c09_mob_nightvol",
   "emotion": "開心",
   "text": "樹根沒有被弄壞，太好了。"
  }
 ],
 "D_C09_GUARD_IDLE_END": [
  {
   "who": "c09_night_guard",
   "emotion": "開心",
   "text": "那個捏陶的人跑掉啦，我也該巡邏了。"
  }
 ],
 "D_C09_ZHE_CONFUCIUS": [
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "紅色的牆好長！這就是全臺首學？"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，裡面要安靜，在外面看就好。"
  }
 ],
 "D_C09_ZHE_HAYASHI": [
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "好高的老百貨，好漂亮！"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "窗戶一排一排的，好整齊。"
  }
 ],
 "D_C09_ZHE_TREEHOUSE": [
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "樹根把房子抱住了！"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，樹根的形狀，像不像章魚腳？"
  }
 ],
 "D_C09_ZHE_SALT": [
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "白白的山！可以舔一口嗎？"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "不行啦，看就好。"
  }
 ],
 "D_C09_ZHE_DAM": [
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "遠遠的水庫好大，像一面鏡子。"
  }
 ],
 "D_C09_ZHE_WATER": [
  {
   "who": "classmate",
   "emotion": "擔心",
   "text": "地下好暗，好多水聲……"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "我們照說明板走，不會迷路。"
  }
 ],
 "D_C09_PRANK_1": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "寶箱裡只有一張冷笑話卡……"
  }
 ],
 "D_C09_PRANK_2": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "砰！跳出一張冷笑話卡！"
  }
 ],
 "D_C09_PRANK_3": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "寶箱裡傳出「嘻嘻」聲……是笑話卡！"
  }
 ],
 "D_C09_BOSS_1A": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "廣場上點著燈籠，有人坐在小板凳上。"
  },
  {
   "who": "c09_potter",
   "emotion": "開心",
   "text": "客人來了！我是交趾陶匠人。"
  },
  {
   "who": "c09_potter",
   "emotion": "平靜",
   "text": "我捏陶，捏得很好喔。"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "那可以捏一個給我們看嗎？"
  },
  {
   "who": "c09_potter",
   "emotion": "開心",
   "text": "沒問題！我捏一個羅漢給你們看。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "捏、捏、捏……刷上藍色的釉。"
  },
  {
   "who": "c09_potter",
   "emotion": "開心",
   "text": "完成！你們看——"
  },
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "那是一隻披著斗篷的海鷗。"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "這不是羅漢，是海鷗！"
  },
  {
   "who": "hero",
   "emotion": "開心",
   "text": "借條上畫的，就是這隻海鷗！"
  },
  {
   "who": "c09_potter",
   "emotion": "驚訝",
   "text": "啊！手、手太順了……"
  },
  {
   "who": "c09_potter",
   "emotion": "生氣",
   "text": "哼，被看穿也沒關係！來比一場！"
  }
 ],
 "D_C09_BOSS_1B": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "圍裙一甩，藍色斗篷在夜風裡飄起來。"
  },
  {
   "who": "kaito",
   "emotion": "開心",
   "text": "沒錯！我就是怪盜夜光鷗！"
  },
  {
   "who": "kaito",
   "emotion": "平靜",
   "text": "面具戴好了。這次不會掉。"
  },
  {
   "who": "kaito",
   "emotion": "開心",
   "text": "出來吧，發條榕根章魚纏纏號！"
  },
  {
   "who": "chanchan",
   "emotion": "生氣",
   "text": "（喀啦喀啦，八條樹根觸手伸出來）"
  },
  {
   "who": "agu",
   "emotion": "驚訝",
   "text": "咕！小心腳邊，別被纏住！"
  }
 ],
 "D_C09_BOSS_2_WIN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "纏纏號的觸手「喀」一聲垂下來。"
  },
  {
   "who": "kaito",
   "emotion": "擔心",
   "text": "纏纏號，停下來了……"
  },
  {
   "who": "kaito",
   "emotion": "平靜",
   "text": "羅漢在木盒裡，用軟布包好了。"
  },
  {
   "who": "kaito",
   "emotion": "神祕",
   "text": "做東西的人，都很想被記得吧。"
  },
  {
   "who": "kaito",
   "emotion": "開心",
   "text": "下一張預告卡，給你們！"
  },
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "怪盜一轉身，腳被樹根絆了一下。"
  },
  {
   "who": "kaito",
   "emotion": "驚訝",
   "text": "哇啊！……沒、沒事！我很帥！"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "一陣藍色的煙，怪盜不見了。"
  }
 ],
 "D_C09_BOSS_ESCAPE": [
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "板凳旁邊，放著一個木盒。"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "他真的有好好包起來耶。"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "我們不要打開，直接送回去。"
  },
  {
   "who": "agu",
   "emotion": "神祕",
   "text": "咕，那孩子說「想被記得」……"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "那隻海鷗陶偶，他也帶走了耶。"
  }
 ],
 "D_C09_CARD_NEXT": [
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "很久以前的棒球隊，打進冠軍賽……"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "甲子園，是日本很有名的棒球比賽。"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "第一個字是「嘉」，不是縣。"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "是城市……我們再想想。"
  },
  {
   "who": "agu",
   "emotion": "開心",
   "text": "咕，想不出來可以按「問阿咕」。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "附註說要忘記，我偏要記下來！"
  }
 ],
 "D_C09_X_PAGE_SPOT": [
  {
   "who": "narrator",
   "text": "河床邊的風，常把東西吹到這裡。"
  }
 ],
 "D_C09_X_VISIT_SPOT": [
  {
   "who": "narrator",
   "text": "街上的風，常把東西吹到這裡。"
  }
 ],
 "D_C09_X_LAST_SPOT": [
  {
   "who": "narrator",
   "text": "風一直往石頭縫裡吹。"
  }
 ],
 "D_C09_X_POOL": [
  {
   "who": "narrator",
   "text": "池子裡的水太深，"
  },
  {
   "who": "narrator",
   "text": "走不過去。"
  }
 ],
 "D_C09_X_COUNT_LOCKED": [
  {
   "who": "narrator",
   "text": "鐵門上有一個轉盤，"
  },
  {
   "who": "narrator",
   "text": "要轉到對的數字。"
  }
 ],
 "D_C09_X_DOOR_C": [
  {
   "who": "narrator",
   "text": "大鐵門關著。"
  },
  {
   "who": "narrator",
   "text": "三個水池的水位還不對。"
  }
 ],
 "D_C09_X_BACKDOOR": [
  {
   "who": "narrator",
   "text": "後門關著。"
  },
  {
   "who": "narrator",
   "text": "要先打開大鐵門。"
  }
 ],
 "D_C09_X_BACK_OPEN": [
  {
   "who": "narrator",
   "text": "後門打開了，"
  },
  {
   "who": "narrator",
   "text": "外面就是水道園區。"
  }
 ],
 "D_C09_X_SIDEDOOR": [
  {
   "who": "narrator",
   "text": "園區側門鎖著，"
  },
  {
   "who": "narrator",
   "text": "要從裡面打開。"
  }
 ],
 "D_C09_X_BRIDGE_UP": [
  {
   "who": "narrator",
   "text": "木板橋還沒放下來。"
  }
 ],
 "D_C09_X_HANDLE": [
  {
   "who": "narrator",
   "text": "這個把手和別的把手連在一起。"
  },
  {
   "who": "narrator",
   "text": "去找可以選開法的那一個。"
  }
 ],
 "D_C09_X_DOORHANDLE": [
  {
   "who": "narrator",
   "text": "大鐵門的把手。"
  },
  {
   "who": "narrator",
   "text": "水位對了，門就會開。"
  }
 ],
 "D_C09_X_BLUEPRINT": [
  {
   "who": "narrator",
   "text": "桌上是發條章魚的設計圖，"
  },
  {
   "who": "narrator",
   "text": "旁邊有一張紙條。"
  }
 ],
 "D_C09_X_REEL_BLOCK": [
  {
   "who": "narrator",
   "text": "大閥門擋在前面，"
  },
  {
   "who": "narrator",
   "text": "碰不到捲線器。"
  }
 ],
 "D_C09_X_GATE_OPEN": [
  {
   "who": "narrator",
   "text": "木柵門打開了。"
  }
 ],
 "D_C09_X_ARROW_VALVE": [
  {
   "who": "narrator",
   "text": "牆上畫著藍色箭頭，"
  },
  {
   "who": "narrator",
   "text": "指向東邊的閥門室。"
  }
 ],
 "D_C09_X_ARROW_EAST": [
  {
   "who": "narrator",
   "text": "牆上畫著藍色箭頭，"
  },
  {
   "who": "narrator",
   "text": "指向東廳。"
  }
 ],
 "D_C09_X_W_POOL": [
  {
   "who": "narrator",
   "text": "牆上寫著「教學池」，"
  },
  {
   "who": "narrator",
   "text": "旁邊有水位尺。"
  }
 ],
 "D_C09_X_W_PUMP": [
  {
   "who": "narrator",
   "text": "牆上寫著「舊抽水機房」。"
  }
 ],
 "D_C09_X_W_METER": [
  {
   "who": "narrator",
   "text": "牆上寫著「量水室」。"
  }
 ],
 "D_C09_X_W_STAIRS": [
  {
   "who": "narrator",
   "text": "牆上寫著「三池階梯廳」，"
  },
  {
   "who": "narrator",
   "text": "箭頭往上。"
  }
 ],
 "D_C09_X_P_STONE": [
  {
   "who": "narrator",
   "text": "這塊圖案石，刻的就是石頭的圖。"
  }
 ],
 "D_C09_X_P_BAMBOO": [
  {
   "who": "narrator",
   "text": "石頭上刻著一個圖案：竹子。"
  }
 ],
 "D_C09_X_P_WATER": [
  {
   "who": "narrator",
   "text": "石頭上刻著一個圖案：溪水。"
  }
 ],
 "D_C09_X_P_BIRD": [
  {
   "who": "narrator",
   "text": "石頭上刻著一個圖案：鳥。"
  }
 ],
 "D_C09_X_P_SUN": [
  {
   "who": "narrator",
   "text": "石頭上刻著一個圖案：太陽。"
  }
 ],
 "D_C09_X_P_BIRD_SUN": [
  {
   "who": "narrator",
   "text": "石頭上刻著兩個圖案："
  },
  {
   "who": "narrator",
   "text": "先是鳥，再來是太陽。"
  }
 ],
 "D_C09_X_P_SUN_BIRD": [
  {
   "who": "narrator",
   "text": "石頭上刻著兩個圖案："
  },
  {
   "who": "narrator",
   "text": "先是太陽，再來是鳥。"
  }
 ],
 "D_C09_X_P_BIRD_BAMBOO": [
  {
   "who": "narrator",
   "text": "石頭上刻著兩個圖案："
  },
  {
   "who": "narrator",
   "text": "先是鳥，再來是竹子。"
  }
 ],
 "D_C09_X_AS_RING": [
  {
   "who": "agu",
   "text": "咕，這條路一直彎，好像要繞回去了。"
  }
 ],
 "D_C09_X_CLIP_DONE": [
  {
   "who": "narrator",
   "text": "大夾子拿下來了，線拉得緊緊的。"
  }
 ],
 "D_C09_X_PHONE_DONE": [
  {
   "who": "narrator",
   "text": "傳聲筒修好了，門也打開了。"
  }
 ],
 "D_C09_HINT_M2R_1": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，5 張筆記都撿齊了。"
  }
 ],
 "D_C09_HINT_M2R_2": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，回左鎮的河床邊，找化石阿伯說話。"
  }
 ],
 "D_C09_HINT_M4C1_1": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，廟外也有人看過那個怪人。"
  }
 ],
 "D_C09_HINT_M4C1_2": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，去學甲慈濟宮外，找志工阿姨說話。"
  }
 ],
 "D_C09_HINT_M4C2_1": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，老百貨前面，也有人看過怪人。"
  }
 ],
 "D_C09_HINT_M4C2_2": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，去林百貨前，找阿姨說話。"
  }
 ],
 "D_C09_HINT_VALVE_1": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，轉轉號擋住了捲線器。"
  }
 ],
 "D_C09_HINT_VALVE_2": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，先補好體力，再往東邊的閥門室走。"
  }
 ],
 "D_C09_HINT_METER_1": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，咕嘟號擋在三池階梯廳前面。"
  }
 ],
 "D_C09_HINT_METER_2": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，先補好體力，再走過去挑戰它。"
  }
 ],
 "D_C09_HINT_CAVEEND_1": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，水位都對了，大鐵門打開了。"
  }
 ],
 "D_C09_HINT_CAVEEND_2": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，走進大鐵門，看看裡面的工作檯。"
  }
 ],
 "D_C09_HINT_BOX_1": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，怪盜說，羅漢在木盒裡。"
  }
 ],
 "D_C09_HINT_BOX_2": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，看看廣場上的小板凳旁邊。"
  }
 ],
 "D_C09_HINT_S4_1": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，潟湖邊有 3 陣怪風，吹得鐵牌嘩啦響。"
  }
 ],
 "D_C09_HINT_S4_2": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，讓 3 陣風都安靜，再回去找賞鳥志工。"
  }
 ],
 "D_C09_HINT_S7_1": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，5 張小卡被風吹到部落的街上。"
  }
 ],
 "D_C09_HINT_S7_2": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，沿著街道慢慢走，看看路邊。"
  }
 ],
 "D_C09_HINT_S7R_1": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，5 張小卡都找齊了。"
  }
 ],
 "D_C09_HINT_S7R_2": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，把小卡交給吉貝耍的姊姊。"
  }
 ],
 "D_C09_HINT_S10R_1": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，筆記的最後一頁找到了。"
  }
 ],
 "D_C09_HINT_S10R_2": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，下山回到河床邊，交給化石阿伯。"
  }
 ],
 "D_C09_HINT_SIDE_1": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，再跟請我們幫忙的人說一次話。"
  }
 ],
 "D_C09_HINT_SIDE_2": [
  {
   "who": "agu",
   "emotion": "think",
   "text": "咕，打開偵探筆記的委託頁，看看要找誰。"
  }
 ],
 "D_C09_GUIDE_IDLE_M0": [
  {
   "who": "c09_guide_sis",
   "emotion": "平靜",
   "text": "學甲慈濟宮的志工阿姨，在廟外等你們。"
  },
  {
   "who": "c09_guide_sis",
   "emotion": "平靜",
   "text": "往海邊那一帶走，看到彩色的廟頂就到了。"
  }
 ],
 "D_C09_TEMPLEVOL_GO": [
  {
   "who": "c09_temple_vol",
   "emotion": "平靜",
   "text": "許大哥在旁邊的交趾陶文化館裡。"
  },
  {
   "who": "c09_temple_vol",
   "emotion": "平靜",
   "text": "先去看看空掉的展示櫃吧。"
  }
 ],
 "D_C09_TSTAFF_IDLE_M0": [
  {
   "who": "c09_temple_staff",
   "emotion": "擔心",
   "text": "展示櫃空了一格……我正在想辦法。"
  },
  {
   "who": "c09_temple_staff",
   "emotion": "平靜",
   "text": "廟外的志工阿姨，會跟你們說怎麼回事。"
  }
 ],
 "D_C09_M1_QUIZ": [
  {
   "who": "c09_temple_vol",
   "emotion": "平靜",
   "text": "看過借條了？那阿姨考考你們。"
  },
  {
   "who": "c09_temple_vol",
   "emotion": "開心",
   "text": "大家過節都做些什麼呢？答對 2 題喔。"
  }
 ],
 "D_C09_TSTAFF_IDLE": [
  {
   "who": "c09_temple_staff",
   "emotion": "平靜",
   "text": "找到了，交給我放回去就好。"
  }
 ],
 "D_C09_TSTAFF_IDLE_END": [
  {
   "who": "c09_temple_staff",
   "emotion": "開心",
   "text": "羅漢回到櫃子裡，又笑咪咪的了。"
  }
 ],
 "D_C09_M2_NOTE_1": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "撿到一張筆記，角落寫著「1」。"
  }
 ],
 "D_C09_M2_NOTE_2": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "撿到一張筆記，角落寫著「2」。"
  }
 ],
 "D_C09_M2_NOTE_3": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "撿到一張筆記，角落寫著「3」。"
  }
 ],
 "D_C09_M2_NOTE_4": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "撿到一張筆記，角落寫著「4」。"
  }
 ],
 "D_C09_M2_NOTE_5": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "撿到一張筆記，角落寫著「5」。"
  }
 ],
 "D_C09_FOSSIL_WAIT": [
  {
   "who": "c09_fossil_uncle",
   "emotion": "擔心",
   "text": "筆記飛到河床邊了，一共 5 張。"
  },
  {
   "who": "c09_fossil_uncle",
   "emotion": "平靜",
   "text": "撿齊了，再拿來一起排好。"
  }
 ],
 "D_C09_M2_SORT_OK": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "筆記排得整整齊齊。"
  },
  {
   "who": "hero",
   "emotion": "驚訝",
   "text": "最後一張夾著一個海鷗齒輪！"
  },
  {
   "who": "agu",
   "emotion": "神祕",
   "text": "咕，熱風是那孩子的機關吹的。"
  }
 ],
 "D_C09_FOSSIL_IDLE_MID": [
  {
   "who": "c09_fossil_uncle",
   "emotion": "平靜",
   "text": "化石要留在原地，拍照記下來就好。"
  }
 ],
 "D_C09_HAYASHI_IDLE_MID": [
  {
   "who": "c09_hayashi_aunt",
   "emotion": "平靜",
   "text": "孫子還在樓上看展覽呢。"
  },
  {
   "who": "c09_hayashi_aunt",
   "emotion": "平靜",
   "text": "那個怪人，安平樹屋的解說員也看過喔。"
  }
 ],
 "D_C09_TREE_IDLE_MID": [
  {
   "who": "c09_treehouse_guide",
   "emotion": "平靜",
   "text": "那個人說要「捏」東西，好奇怪喔。"
  },
  {
   "who": "c09_treehouse_guide",
   "emotion": "平靜",
   "text": "樹根把老倉庫整個包起來了喔。"
  }
 ],
 "D_C09_ZHE_TALK_1": [
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "下一步寫在偵探筆記裡，打開看看！"
  }
 ],
 "D_C09_ZHE_TALK_2": [
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "去山上找水道巡守伯伯吧！"
  }
 ],
 "D_C09_ZHE_TALK_3": [
  {
   "who": "classmate",
   "emotion": "神祕",
   "text": "紙條說：今晚，樹屋外的廣場見！"
  }
 ],
 "D_C09_ZHE_TALK_4": [
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "預告卡的謎題，你想出來了嗎？"
  }
 ],
 "D_C09_KEEPER_WAIT": [
  {
   "who": "c09_water_keeper",
   "emotion": "平靜",
   "text": "鐵柵門開著，門口的說明板要先讀喔。"
  },
  {
   "who": "c09_water_keeper",
   "emotion": "擔心",
   "text": "累了就出來休息，不用急。"
  }
 ],
 "D_C09_AD_GATE_LOCKED": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "鐵柵門鎖著。門上寫著：水道巡守志工。"
  }
 ],
 "D_C09_TREE_WAIT6": [
  {
   "who": "c09_treehouse_guide",
   "emotion": "擔心",
   "text": "巡夜伯伯在圍欄那裡，他會陪你們。"
  }
 ],
 "D_C09_BOSS_RETRY": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "廣場上的燈籠還亮著，那個人還在。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，準備好了，再走過去。"
  }
 ],
 "D_C09_BOSS_1_RETRY": [
  {
   "who": "c09_potter",
   "emotion": "生氣",
   "text": "哼，陶土還沒乾呢！答對多一點再說！"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，再來一次。先想清楚再答。"
  }
 ],
 "D_C09_CARD_TEXT": [
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「下一站的棒球隊，很久以前，」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「曾經打進日本甲子園的冠軍賽。」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「城市名字的第一個字是『嘉』，」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「但不是縣喔。」"
  },
  {
   "who": "narrator",
   "emotion": "神祕",
   "text": "「附註：被樹根絆倒的事，請忘記。」"
  }
 ],
 "D_C09_S4_WAIT": [
  {
   "who": "c09_bird_vol",
   "emotion": "擔心",
   "text": "鐵牌還在嘩啦嘩啦響……"
  },
  {
   "who": "c09_bird_vol",
   "emotion": "平靜",
   "text": "潟湖邊還有怪風，一共要 3 陣喔。"
  }
 ],
 "D_C09_S7_CARD": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "撿到一張參觀須知小卡。"
  }
 ],
 "D_C09_S7_WAIT": [
  {
   "who": "c09_siraya_sis",
   "emotion": "擔心",
   "text": "小卡被風吹到街上了，一共 5 張。"
  }
 ],
 "D_C09_BUS_LOCKED": [
  {
   "who": "c09_bus_driver",
   "emotion": "擔心",
   "text": "左鎮那邊颳怪風，公車先停開。"
  },
  {
   "who": "c09_bus_driver",
   "emotion": "平靜",
   "text": "等風停了，站牌就能坐車了。"
  }
 ],
 "D_C09_AS_MEET": [
  {
   "who": "c09_siraya_uncle",
   "emotion": "驚訝",
   "text": "咦，小朋友，你們要上後山嗎？"
  },
  {
   "who": "c09_siraya_uncle",
   "emotion": "平靜",
   "text": "那片白白的山叫惡地，草很難長。"
  },
  {
   "who": "c09_siraya_uncle",
   "emotion": "平靜",
   "text": "路彎來彎去，走錯會繞圈圈。"
  },
  {
   "who": "c09_siraya_uncle",
   "emotion": "開心",
   "text": "我住岡仔林，是西拉雅族，我帶你們。"
  },
  {
   "who": "c09_siraya_uncle",
   "emotion": "擔心",
   "text": "記得，下雨天泥土很滑，不要進來。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "今天大晴天！我們跟大叔走吧！"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "大叔先往步道裡走了。"
  }
 ],
 "D_C09_AS_MEET2": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "往岡仔林後山的步道。大叔在裡面等。"
  }
 ],
 "D_C09_AS_STORY": [
  {
   "who": "c09_siraya_uncle",
   "emotion": "平靜",
   "text": "你看這面岩壁，是我畫的字母表。"
  },
  {
   "who": "c09_siraya_uncle",
   "emotion": "平靜",
   "text": "一個字母配一個圖，像在玩密碼。"
  },
  {
   "who": "hero",
   "emotion": "驚訝",
   "text": "大叔，你為什麼喜歡字母呀？"
  },
  {
   "who": "c09_siraya_uncle",
   "emotion": "平靜",
   "text": "因為我們西拉雅族，有字母的故事。"
  },
  {
   "who": "c09_siraya_uncle",
   "emotion": "平靜",
   "text": "這不是傳說，是真的發生過的事喔。"
  },
  {
   "who": "c09_siraya_uncle",
   "emotion": "平靜",
   "text": "大約四百年前，有人教族人認字母。"
  },
  {
   "who": "c09_siraya_uncle",
   "emotion": "開心",
   "text": "族人就用字母，寫下自己說的話。"
  },
  {
   "who": "c09_siraya_uncle",
   "emotion": "平靜",
   "text": "買田、租田的約定，一張張寫下來。"
  },
  {
   "who": "c09_siraya_uncle",
   "emotion": "平靜",
   "text": "這些老文件，後來叫做「新港文書」。"
  },
  {
   "who": "c09_siraya_uncle",
   "emotion": "平靜",
   "text": "有的老文件，現在收在博物館裡。"
  },
  {
   "who": "c09_siraya_uncle",
   "emotion": "擔心",
   "text": "後來，會說這種話的人越來越少。"
  },
  {
   "who": "c09_siraya_uncle",
   "emotion": "開心",
   "text": "可是紙還在，我們的話就沒有不見。"
  },
  {
   "who": "c09_siraya_uncle",
   "emotion": "開心",
   "text": "現在族人正一句一句把老話找回來。"
  },
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "原來字母可以拿來寫各種話！"
  },
  {
   "who": "c09_siraya_uncle",
   "emotion": "平靜",
   "text": "這張表是我做的遊戲，不是老話喔。"
  },
  {
   "who": "c09_siraya_uncle",
   "emotion": "平靜",
   "text": "岔路的木牌寫字母，對照表就會走。"
  },
  {
   "who": "c09_siraya_uncle",
   "emotion": "開心",
   "text": "我在前面的休息處等你們。"
  },
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "故事冊多了一頁〈新港文書〉。"
  }
 ],
 "D_C09_SIGN_AS_RULE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【告示】岔路的木牌上寫著字母。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "查字母表，找到那個字母的圖。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "走路口有那個圖案石頭的路。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "走錯了也沒關係，路會繞回木牌。"
  },
  {
   "who": "narrator",
   "emotion": "擔心",
   "text": "下雨天泥岩很滑，請不要進來。"
  }
 ],
 "D_C09_SIGN_AS_J1": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "木牌上寫著一個字母：O"
  }
 ],
 "D_C09_SIGN_AS_J2": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "木牌上寫著一個字母：U"
  }
 ],
 "D_C09_SIGN_AS_J3": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "木牌上寫著兩個字母：K A"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "字母下面畫著一個箭頭，從左指到右。"
  }
 ],
 "D_C09_SIGN_AS_J4": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "木牌上寫著三個字母：T I O"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "旁邊刻著：照順序踩踏石，橋就會放下。"
  }
 ],
 "D_C09_SIGN_AS_TRAIL": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "往山頂的下山步道。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "盡頭的木門，要從山頂那邊才打得開。"
  }
 ],
 "D_C09_AS_LOOP": [
  {
   "who": "agu",
   "emotion": "驚訝",
   "text": "咕？我們又回到剛才的木牌了。"
  },
  {
   "who": "classmate",
   "emotion": "平靜",
   "text": "大叔說走錯會繞圈圈，真的耶。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "再看一次木牌和字母表吧。"
  }
 ],
 "D_C09_AS_J1OK": [
  {
   "who": "agu",
   "emotion": "開心",
   "text": "咕！這條路沒有彎回去，走對了！"
  }
 ],
 "D_C09_AS_STEP_NG": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "踏石暗掉了。再看一次木牌吧。"
  }
 ],
 "D_C09_AS_STEP_ONE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "踏石亮起來了。"
  }
 ],
 "D_C09_AS_TOP": [
  {
   "who": "classmate",
   "emotion": "驚訝",
   "text": "哇，看得好遠！那條是菜寮溪嗎？"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，溪邊的屋頂是化石園區。"
  },
  {
   "who": "hero",
   "emotion": "開心",
   "text": "這片白白的山，從上面看像海浪。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "旁邊的木柵門，拉開可以直接下山。"
  }
 ],
 "D_C09_AS_GATE_LOCK": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "木柵門從另一邊扣住了，打不開。"
  },
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，要從山頂那一邊才拉得開。"
  }
 ],
 "D_C09_AS_VIEW": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "遠遠看得到菜寮溪，和溪上的一座橋。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "泥岩被雨水沖出一條一條的小溝。"
  }
 ],
 "D_C09_AS_GO": [
  {
   "who": "c09_siraya_uncle",
   "emotion": "開心",
   "text": "好！木牌看不懂，就看看石碑。"
  }
 ],
 "D_C09_AS_BACK": [
  {
   "who": "c09_siraya_uncle",
   "emotion": "平靜",
   "text": "好，跟緊我，我帶你們走回入口。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "跟著大叔走，回到了步道入口。"
  }
 ],
 "D_C09_SIGN_AS_TABLE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【字母表】A 太陽、I 竹子、O 石頭。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【字母表】U 溪水、K 鳥、T 星星。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "角落寫著：大叔做的遊戲表，不是老話。"
  }
 ],
 "D_C09_SIGN_AS_BELL": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "搖鈴樁：踩錯了，踏石會自己重來。"
  }
 ],
 "D_C09_AS_BRIDGE": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "喀啦喀啦——木板橋慢慢放下來了！"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "星星、竹子、石頭，密碼解開了！"
  },
  {
   "who": "agu",
   "emotion": "開心",
   "text": "咕！橋那邊就是山頂。"
  }
 ],
 "D_C09_AS_UNCLE": [
  {
   "who": "c09_siraya_uncle",
   "emotion": "開心",
   "text": "走得還好嗎？要不要休息一下？"
  }
 ],
 "D_C09_AS_GATE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "拉開了木柵門。這條步道通到入口。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "下次可以從入口直接走上山頂了。"
  }
 ],
 "D_C09_AS_GRANDMA": [
  {
   "who": "c09_siraya_grandma",
   "emotion": "開心",
   "text": "你去過岡仔林了？大叔講字母了吧。"
  },
  {
   "who": "c09_siraya_grandma",
   "emotion": "平靜",
   "text": "那阿嬤也講一個我們這邊的故事。"
  },
  {
   "who": "c09_siraya_grandma",
   "emotion": "平靜",
   "text": "我們有很敬重的祖靈，照顧著部落。"
  },
  {
   "who": "c09_siraya_grandma",
   "emotion": "平靜",
   "text": "每年農曆九月，部落會辦夜祭。"
  },
  {
   "who": "c09_siraya_grandma",
   "emotion": "平靜",
   "text": "那天晚上，大家會聚到大公廨。"
  },
  {
   "who": "c09_siraya_grandma",
   "emotion": "平靜",
   "text": "大家一起謝謝祖靈這一年的照顧。"
  },
  {
   "who": "c09_siraya_grandma",
   "emotion": "平靜",
   "text": "所以族人一直記得，也很敬重。"
  },
  {
   "who": "c09_siraya_grandma",
   "emotion": "平靜",
   "text": "公廨是祭拜的地方，客人在外面看就好。"
  },
  {
   "who": "hero",
   "emotion": "平靜",
   "text": "好，我會安靜，也不亂摸東西。"
  },
  {
   "who": "c09_siraya_grandma",
   "emotion": "開心",
   "text": "乖孩子。用心聽，故事就會留在心裡。"
  },
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "故事冊多了一頁〈吉貝耍的夜祭〉。"
  }
 ],
 "D_C09_S10_LOCK": [
  {
   "who": "c09_fossil_uncle",
   "emotion": "擔心",
   "text": "筆記飛到河床邊了，一共 5 張。"
  },
  {
   "who": "c09_fossil_uncle",
   "emotion": "平靜",
   "text": "後山的惡地？等筆記排好，我再跟你說。"
  }
 ],
 "D_C09_S10_START": [
  {
   "who": "c09_fossil_uncle",
   "emotion": "驚訝",
   "text": "咦？筆記排好了，可是好像少一頁。"
  },
  {
   "who": "c09_fossil_uncle",
   "emotion": "擔心",
   "text": "最後一頁，畫的是菜寮溪的化石。"
  },
  {
   "who": "c09_fossil_uncle",
   "emotion": "擔心",
   "text": "一定是被風吹進後山的惡地了。"
  },
  {
   "who": "c09_fossil_uncle",
   "emotion": "擔心",
   "text": "那裡路會繞圈圈，我一個人不敢去。"
  },
  {
   "who": "hero",
   "emotion": "開心",
   "text": "我去找！岡仔林的大叔會帶路。"
  },
  {
   "who": "c09_fossil_uncle",
   "emotion": "開心",
   "text": "謝謝！記得，下雨天不要進去喔。"
  }
 ],
 "D_C09_S10_WAIT": [
  {
   "who": "c09_fossil_uncle",
   "emotion": "擔心",
   "text": "最後一頁，應該被吹進後山的惡地了。"
  },
  {
   "who": "c09_fossil_uncle",
   "emotion": "平靜",
   "text": "岡仔林的大叔，會帶你們走。"
  }
 ],
 "D_C09_S10_FIND": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "石頭縫裡夾著一張紙！"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "上面畫著一顆小小的化石和一條溪。"
  },
  {
   "who": "agu",
   "emotion": "開心",
   "text": "咕！是阿伯筆記的最後一頁！"
  }
 ],
 "D_C09_S10_DONE": [
  {
   "who": "c09_fossil_uncle",
   "emotion": "開心",
   "text": "就是這一頁！謝謝你，{name}！"
  },
  {
   "who": "c09_fossil_uncle",
   "emotion": "平靜",
   "text": "找到化石要留在原地，拍照、畫下來。"
  },
  {
   "who": "c09_fossil_uncle",
   "emotion": "開心",
   "text": "這本筆記，現在完整了。"
  },
  {
   "who": "classmate",
   "emotion": "開心",
   "text": "偵探筆記也記好了：任務完成！"
  }
 ],
 "D_C09_DRAFT_NOTE_AI3_16_9_END": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "胖瘦羅漢回到展示櫃裡了。"
  }
 ],
 "D_C09_DRAFT_NOTE_AI4_24_6_END": [
  {
   "who": "narrator",
   "emotion": "開心",
   "text": "語音導覽機：「歡迎來到化石園區！」"
  }
 ],
 "D_C09_SIGN_BUS_A01": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "公車站牌。去過的地方，都可以坐車過去。"
  }
 ],
 "D_C09_SIGN_BUS_A02": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "公車站牌。去過的地方，都可以坐車過去。"
  }
 ],
 "D_C09_SIGN_BUS_A04": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "公車站牌。去過的地方，都可以坐車過去。"
  }
 ],
 "D_C09_SIGN_BUS_A05": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "公車站牌。去過的地方，都可以坐車過去。"
  }
 ],
 "D_C09_SIGN_BUS_A06": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "公車站牌。去過的地方，都可以坐車過去。"
  }
 ],
 "D_C09_HIDDEN_A01": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "大樹後面，有一條小小的路。"
  }
 ],
 "D_C09_HIDDEN_A02": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "樹叢後面，有一個小院子。"
  }
 ],
 "D_C09_HIDDEN_A03": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "樹叢後面，好像藏著東西。"
  }
 ],
 "D_C09_HIDDEN_A04": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "樹林的縫裡，有一條小路。"
  }
 ],
 "D_C09_HIDDEN_A05": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "樹叢後面，是一個小坡。"
  }
 ],
 "D_C09_HIDDEN_A06": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "竹叢的縫裡，可以鑽進去。"
  }
 ],
 "D_C09_HIDDEN_AD1": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "牆上的裂縫濕濕的……後面是空的！"
  }
 ],
 "D_C09_HIDDEN_AD2": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "牆上的裂縫濕濕的……後面是空的！"
  }
 ],
 "D_C09_HIDDEN_AI1": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "拖鞋架後面，夾著一張小卡。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "1720 年，這座廟被編進清朝的祭典名單，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "所以叫做「祀典」大天后宮。"
  }
 ],
 "D_C09_HIDDEN_AI2": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "倉庫門後面，夾著一張小卡。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "七股鹽場以前是臺灣最大的曬鹽場。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "2002 年，鹽場不再曬鹽了。"
  }
 ],
 "D_C09_HIDDEN_AI3": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "老照片框後面，夾著一張小卡。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "【交趾陶為什麼叫交趾陶】"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "「交趾」是古時候的地名，在中國南方到越南一帶。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "以前的日本人用這個地名，取了「交趾燒」的名字。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "從前臺灣的老師傅，不叫它「交趾陶」喔。"
  }
 ],
 "D_C09_HIDDEN_AI4": [
  {
   "who": "narrator",
   "emotion": "驚訝",
   "text": "老照片框後面，夾著一張小卡。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "原臺南水道的淨水池區，有一百八十幾階的大階梯。"
  }
 ],
 "D_C09_HINT_ARRIVE_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，陳館長說，志工阿姨在廟外等。"
  }
 ],
 "D_C09_HINT_ARRIVE_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，是學甲慈濟宮，廟頂有彩色的小人偶。"
  }
 ],
 "D_C09_HINT_ARRIVE_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，找到廟外的志工阿姨，跟她說話。"
  }
 ],
 "D_C09_HINT_M1_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，先到慈濟宮旁邊的文化館，看看空的展示櫃。"
  }
 ],
 "D_C09_HINT_M1_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，看完回廟外，找志工阿姨說話答題。"
  }
 ],
 "D_C09_HINT_M1_5": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，走進文化館，看看那個空的展示櫃。"
  }
 ],
 "D_C09_HINT_M1_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，志工阿姨想知道大家怎麼過節。"
  }
 ],
 "D_C09_HINT_M1_4": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，想想過年、元宵、端午、中秋。"
  }
 ],
 "D_C09_HINT_M1_6": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，回廟外找志工阿姨，跟她說話就能答題。"
  }
 ],
 "D_C09_HINT_M23_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，化石阿伯和林百貨的阿姨都需要幫忙。"
  }
 ],
 "D_C09_HINT_M23_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，阿伯在左鎮的河床邊，阿姨在林百貨前。"
  }
 ],
 "D_C09_HINT_M23_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，偵探筆記的委託頁，寫著要找誰。"
  }
 ],
 "D_C09_HINT_M2_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，筆記飛到左鎮的河床邊了，沿著步道找。"
  }
 ],
 "D_C09_HINT_M2_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，找地上白白的紙，按 Ⓐ 撿起來，一共 5 張。"
  }
 ],
 "D_C09_HINT_M2_5": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，地上白白的紙，走過去按 Ⓐ 撿起來。"
  }
 ],
 "D_C09_HINT_M2_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，每張的角落都有頁碼。"
  }
 ],
 "D_C09_HINT_M2_4": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，一共有 5 張，都要撿到喔。"
  }
 ],
 "D_C09_HINT_M2_6": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，撿齊了，就去跟化石阿伯說話。"
  }
 ],
 "D_C09_HINT_M3_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，去林百貨前，找阿姨說話。"
  }
 ],
 "D_C09_HINT_M3_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，把題目的數字寫下來，看先算哪一步。"
  }
 ],
 "D_C09_HINT_M3_5": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，把題目的數字寫下來，看先算哪一步。"
  }
 ],
 "D_C09_HINT_M4C3_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，安平有一座被樹根包住的老倉庫。"
  }
 ],
 "D_C09_HINT_M4C3_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，去安平樹屋的門口，找解說員說話。"
  }
 ],
 "D_C09_HINT_M4C3_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，樹屋門口的解說員，跟他說話看看。"
  }
 ],
 "D_C09_HINT_M4_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，線索到齊了，去跟阿哲一起推理。"
  }
 ],
 "D_C09_HINT_M4_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，文化館的製作步驟板，再去看一次。"
  }
 ],
 "D_C09_HINT_M4_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，文化館的製作步驟板，再去看一次。"
  }
 ],
 "D_C09_HINT_M5_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，地下水路裡，還有機關沒解開。"
  }
 ],
 "D_C09_HINT_M5_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，打開偵探筆記，看看現在要做哪一步。"
  }
 ],
 "D_C09_HINT_M5_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，伯伯站在地下水路的鐵柵門旁。"
  }
 ],
 "D_C09_HINT_WATERA_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，看看池邊的水位尺，水現在在幾？"
  }
 ],
 "D_C09_HINT_WATERA_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，說明板第 3 條：水停在開著的門裡最低的那一道。"
  }
 ],
 "D_C09_HINT_WATERB_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，看看兩池的水位尺，水現在在幾？"
  }
 ],
 "D_C09_HINT_WATERB_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，上一池流出去的水，會流進哪裡？"
  }
 ],
 "D_C09_HINT_WATERB_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，浮板要水滿，才浮得起來。"
  }
 ],
 "D_C09_HINT_PHONE_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，說明板說線要怎樣，聲音才傳得過去？"
  }
 ],
 "D_C09_HINT_PHONE_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，跟著線走一遍，看看哪裡被夾住、哪裡鬆鬆的。"
  }
 ],
 "D_C09_HINT_COUNT_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，水桶上寫一桶多少？記事本寫倒了幾桶？"
  }
 ],
 "D_C09_HINT_COUNT_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，先算倒進去多少，再減掉舀走的。"
  }
 ],
 "D_C09_HINT_WATERC_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，看看池邊的水位尺，水現在在幾？"
  }
 ],
 "D_C09_HINT_WATERC_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，說明板第 3 條：水停在最低的那道開著的門。"
  }
 ],
 "D_C09_HINT_WATERC_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，咕嘟號的指針停在「b：3」，記得嗎？"
  }
 ],
 "D_C09_HINT_M6_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，紙條說：今晚，樹屋外的廣場見。"
  }
 ],
 "D_C09_HINT_M6_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，打開偵探筆記，看看現在要做哪一步。"
  }
 ],
 "D_C09_HINT_M6_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，跟樹屋的解說員說話，問問廣場的事。"
  }
 ],
 "D_C09_HINT_M6G_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，巡夜伯伯會陪我們開圍欄。"
  }
 ],
 "D_C09_HINT_M6G_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，去樹屋園區的圍欄前找伯伯，再走進廣場。"
  }
 ],
 "D_C09_HINT_M6G_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，跟巡夜伯伯說話，再走進廣場。"
  }
 ],
 "D_C09_HINT_M6R_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，木盒要回到交趾陶文化館。"
  }
 ],
 "D_C09_HINT_M6R_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，去慈濟宮旁邊的文化館，把木盒交給許大哥。"
  }
 ],
 "D_C09_HINT_M6R_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，進文化館，跟許大哥說話。"
  }
 ],
 "D_C09_HINT_CARD_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，第一個字是「嘉」，可是不是縣喔。"
  }
 ],
 "D_C09_HINT_CARD_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，有一個地名，有縣也有市，名字一樣。"
  }
 ],
 "D_C09_HINT_CARD_3": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，打開課本的台灣地圖，找「嘉」開頭的。"
  }
 ],
 "D_C09_HINT_SIDE": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，再問問委託人要做什麼吧。"
  }
 ],
 "D_C09_HINT_AS_CODE_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，大叔說，以前族人用這些字母寫自己的話。"
  }
 ],
 "D_C09_HINT_AS_CODE_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，把木牌上的字，對照石碑上的表看看。"
  }
 ],
 "D_C09_HINT_AS_ORDER_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，這塊木牌有兩個字母，要從左邊讀喔。"
  }
 ],
 "D_C09_HINT_AS_ORDER_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，每條路口有兩塊圖案石，前後順序也要對。"
  }
 ],
 "D_C09_HINT_AS_STEP_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，三個字母，就是三塊踏石要踩的順序。"
  }
 ],
 "D_C09_HINT_AS_STEP_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，先查第一個字母是什麼圖，就先踩那一塊。"
  }
 ],
 "D_C09_HINT_S10_1": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，化石阿伯說，最後一頁被吹進後山的惡地。"
  }
 ],
 "D_C09_HINT_S10_2": [
  {
   "who": "agu",
   "emotion": "平靜",
   "text": "咕，惡地的路從化石園區這張地圖的東邊進去。"
  }
 ],
 "D_C09_CARD_CONFUCIUS": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "臺南孔子廟是臺灣第一座孔子廟。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "這裡以前也是學校，門口掛著「全臺首學」的匾額。"
  }
 ],
 "D_C09_CARD_TIANHOU": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "這座廟原本是明朝寧靖王的王府，後來改成廟。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "現在是國定古蹟。"
  }
 ],
 "D_C09_CARD_TIANHOU_NAME": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "1720 年，這座廟被編進清朝的祭典名單，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "所以叫做「祀典」大天后宮。"
  }
 ],
 "D_C09_CARD_HAYASHI": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "林百貨是 1932 年開幕的老百貨公司。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "1998 年，被列為市定古蹟。"
  }
 ],
 "D_C09_CARD_TREEHOUSE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "安平樹屋在德記洋行後面，原本是洋行的倉庫。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "大約在一百多年前蓋好。"
  }
 ],
 "D_C09_CARD_TREEHOUSE_ROOT": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "過了一百多年，榕樹的氣根爬滿了倉庫的牆。"
  }
 ],
 "D_C09_CARD_TREEHOUSE_SALT": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "日本時代，這裡曾經是鹽業公司的倉庫。"
  }
 ],
 "D_C09_CARD_NIGHT_HOURS": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "真實的安平樹屋每天 8 點半開到下午 5 點半。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "晚上園區關門，要白天再去喔。"
  }
 ],
 "D_C09_CARD_NIGHT_TAIT": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "廣場邊的白色洋樓是德記洋行，樹屋就是它後面的倉庫。"
  }
 ],
 "D_C09_CARD_NIGHT_ROOT": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "晚上看，氣根爬滿牆，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "好像一隻大章魚抱著房子——纏纏號就是照這個樣子做的。"
  }
 ],
 "D_C09_CARD_SALT": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "這裡以前是七股鹽場堆鹽的地方。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "鹽放久了，自己結成硬塊，堆得大約有六層樓高。"
  }
 ],
 "D_C09_CARD_SALT_END": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "七股鹽場以前是臺灣最大的曬鹽場。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "2002 年，鹽場不再曬鹽了。"
  }
 ],
 "D_C09_CARD_YEHWANG": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "慈濟宮保管的葉王交趾陶，2015 年被指定為國寶。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "葉王的「胭脂紅」釉色最有名。"
  }
 ],
 "D_C09_CARD_NMTH": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "台史博星期一休館。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "外面的臺灣歷史公園，每天早上 5 點開到晚上 10 點。"
  }
 ],
 "D_C09_CARD_SPOONBILL": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "黑面琵鷺是第一級保育類野生動物。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "看牠們要小聲、不靠近、不餵食。"
  }
 ],
 "D_C09_CARD_WATERWORKS": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "原臺南水道由技師濱野彌四郎設計，1922 年完成，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "以前把乾淨的水送到台南。"
  }
 ],
 "D_C09_CARD_WATER_STAIRS": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "淨水池區有淨水池、量水器室，還有一百八十幾階的大階梯。"
  }
 ],
 "D_C09_CARD_WATER_MUSEUM": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "快濾池室等老建築是國定古蹟，現在是水道博物館。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "星期三休館。"
  }
 ],
 "D_C09_CARD_WATER_REAL": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "真的淨水池裡面不開放。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "遊戲裡的地下水路，是想像放大的。"
  }
 ],
 "D_C09_CARD_FOSSIL": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "在河邊看到化石，要留在原地，拍照、記下地點。"
  }
 ],
 "D_C09_CARD_KABUA": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "「吉貝耍」是東山區東河里的老地名，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "在西拉雅族語裡是「木棉花部落」的意思。"
  }
 ],
 "D_C09_CARD_YESI": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "吉貝耍夜祭是文化部登錄的重要民俗，在農曆九月初四晚上開始，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "到半夜後結束。"
  }
 ],
 "D_C09_CARD_KONGXIE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "部落裡有家族的公廨和大公廨。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "沒有開放的公廨，請不要隨便進去；在部落裡也要小聲。"
  }
 ],
 "D_C09_CARD_SIRAYA": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "2026 年 7 月，行政院核定西拉雅族為臺灣原住民族。"
  }
 ],
 "D_C09_CARD_WUSHANTOU": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "烏山頭水庫和嘉南大圳在 1930 年完工，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "讓很多農田有水可以灌溉。"
  }
 ],
 "D_C09_CARD_SINKAN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "新港文書：大約四百年前，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "西拉雅族人學會用羅馬字母寫自己的話。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "留下來的老文件，很多是土地的約定，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "有的還在旁邊寫了漢字。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "這些文件，是找回西拉雅族語言的重要線索。"
  }
 ],
 "D_C09_CARD_BADLAND": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "泥岩下雨就變軟，晴天又變硬。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "雨水沖出一條條小溝，草木很難長，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "所以叫「惡地」。下雨天很滑，不要進去。"
  }
 ],
 "D_C09_RELIC_C09_LOHAN": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "交趾陶，是用陶土捏出人物，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "再上彩色的釉，放進窯裡燒。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "葉王是很有名的交趾陶匠師。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "他的「胭脂紅」釉色最特別，"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "衣袖做得又細又薄，好像在風裡飄。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "這兩件一胖一瘦，臉上都笑咪咪的。"
  }
 ],
 "D_C09_RELIC_C09_LOHAN_NOTE": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "「交趾陶，是用泥土捏、上釉、再燒出來的。」"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "「看衣袖，好薄，好像會飄。」"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "「附註：我只是想近一點，看看他們的笑臉。」"
  }
 ],
 "D_C09_STORY_SIRAYA_1": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "這是西拉雅族真實的歷史："
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "大約四百年前，從荷蘭來的人教西拉雅族人認字母。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "族人用這些字母，寫下自己說的話。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "買田、租田的約定，都一張張寫下來。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "這些老文件，後來叫做「新港文書」。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "會說西拉雅語的人，後來越來越少。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "可是紙還在，族人的話就沒有完全不見。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "現在，族人正一句一句把老話找回來。"
  }
 ],
 "D_C09_STORY_SIRAYA_2": [
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "西拉雅族的老人家這樣說："
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "吉貝耍的族人，很敬重祖靈。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "每年農曆九月，部落會辦夜祭。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "那天晚上，大家會聚到大公廨。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "大家一起謝謝祖靈這一年的照顧。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "族人一直記得，也很敬重。"
  },
  {
   "who": "narrator",
   "emotion": "平靜",
   "text": "公廨是祭拜的地方，客人在外面看就好。"
  }
 ]
};
window.SPEAKERS_C09_CONTENT = {
 "c09_potter": "交趾陶匠人",
 "chanchan": "纏纏號",
 "c09_temple_staff": "廟方的許大哥",
 "c09_station_staff": "車站站務員",
 "c09_guide_sis": "車站導覽姊姊",
 "c09_guild": "公會導師",
 "c09_snack": "名產攤阿伯",
 "c09_hayashi_aunt": "林百貨前的阿姨",
 "c09_confucius_vol": "說故事姊姊",
 "c09_lantern_grandpa": "做燈籠的阿公",
 "c09_bus_driver": "公車司機",
 "c09_mob_student": "放學的高中生",
 "c09_inn": "旅店老闆娘",
 "c09_shop": "道具店姊姊",
 "c09_smith": "武器防具店阿伯",
 "c09_treehouse_guide": "樹屋解說員",
 "c09_draw_kid": "小安",
 "c09_mob_jogger": "運河邊散步的姊姊",
 "c09_temple_vol": "慈濟宮的志工阿姨",
 "c09_bird_vol": "賞鳥志工",
 "c09_salt_kid": "小鹽",
 "c09_museum_vol": "台史博的志工",
 "c09_tourist": "外國旅客",
 "c09_fossil_uncle": "化石阿伯",
 "c09_fossil_staff": "展示館解說員",
 "c09_water_keeper": "水道巡守伯伯",
 "c09_siraya_sis": "西拉雅族的姊姊",
 "c09_siraya_grandma": "西拉雅族的阿嬤",
 "c09_shop_auntie": "柑仔店阿姨",
 "c09_dam_uncle": "散步的阿伯",
 "c09_night_guard": "園區巡夜伯伯",
 "c09_mob_scooter": "送便當的阿明哥",
 "c09_mob_nightvol": "夜間志工阿姨",
 "c09_siraya_uncle": "岡仔林的大叔"
};
window.QUESTS_C09_CONTENT = {
 "Q4_C09_M1": {
  "title": "交趾陶館的藍色卡片",
  "giver": "c09_temple_vol",
  "map": "A04",
  "kind": "help",
  "line": "main",
  "goal": "先去交趾陶文化館看借條，再答對志工阿姨的 2 題社會。",
  "log_next": "左鎮的化石阿伯好像遇到麻煩。林百貨、安平樹屋，也有人看過怪人。",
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
   "flag": "_dlg:D_C09_ARRIVE"
  },
  "hint": "M1",
  "help_requires": {
   "flag": "_dlg:D_C09_M1_HALL"
  },
  "help_requires_text": "先去交趾陶文化館看借條，再回來回答問題喔。",
  "hint_prefix": "D_C09_HINT_",
  "reward": {
   "exp": 36,
   "gold": 20,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C09_M1A",
  "dialog_end": "D_C09_M1B",
  "draft_spec_steps": "① 和志工阿姨說話（同時給證人 1 線索）② 進交趾陶文化館，許大哥給大家看借條 ③ 答 2 題",
  "draft_spec_completion": "答對 2 題",
  "draft_spec_items": "借條（記進偵探筆記）",
  "draft_spec_dialogs": [
   "D_C09_M1A",
   "D_C09_M1_HALL",
   "D_C09_M1B"
  ]
 },
 "Q4_C09_M2": {
  "title": "化石阿伯的筆記",
  "giver": "c09_fossil_uncle",
  "map": "A05",
  "kind": "talk",
  "line": "main",
  "goal": "找回化石阿伯的 5 張筆記，交給左鎮河床邊的阿伯。",
  "log_next": "筆記排好了！公車站牌現在可以坐公車了。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C09_M1"
  ],
  "hint": "M2",
  "return_to": {
   "npc": "c09_fossil_uncle",
   "map": "A05"
  },
  "steps": [
   {
    "id": "NOTE",
    "goal": "在左鎮的河床邊，找回 5 張化石筆記。",
    "done": {
     "all": [
      {
       "flag": "IT_C09_NOTE_1"
      },
      {
       "flag": "IT_C09_NOTE_2"
      },
      {
       "flag": "IT_C09_NOTE_3"
      },
      {
       "flag": "IT_C09_NOTE_4"
      },
      {
       "flag": "IT_C09_NOTE_5"
      }
     ]
    },
    "hint": "M2"
   },
   {
    "id": "RETURN",
    "goal": "把筆記交給化石阿伯。",
    "talk": "c09_fossil_uncle",
    "hint": "M2R"
   }
  ],
  "hint_prefix": "D_C09_HINT_",
  "reward": {
   "exp": 36,
   "gold": 20,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C09_M2A",
  "dialog_end": "D_C09_M2_SORT",
  "after": {
   "dialog": "D_C09_M2_SORT_OK",
   "then": "D_C09_M2B"
  },
  "draft_spec_steps": "① 聽阿伯說明 ② 撿回 5 張筆記 ③ 照頁碼 1–5 排好（排錯可重來）④ 阿伯道謝，教「化石留在原地拍照記錄」",
  "draft_spec_completion": "5 張排對",
  "draft_spec_items": "化石筆記 ×5（排好就消失）、筆記夾著的海鷗齒輪（物證）",
  "draft_spec_dialogs": [
   "D_C09_M2A",
   "D_C09_M2_SORT",
   "D_C09_M2_WRONG",
   "D_C09_M2B"
  ]
 },
 "Q4_C09_M3": {
  "title": "林百貨的樓梯",
  "giver": "c09_hayashi_aunt",
  "map": "A01",
  "kind": "help",
  "line": "main",
  "goal": "幫林百貨前的阿姨算一算，答對 2 題數學。",
  "log_next": "阿姨說：他手上都是亮亮的顏料。再去問問安平樹屋的解說員吧。",
  "subject": "數學",
  "units": [],
  "count": 2,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C09_M1"
  ],
  "hint": "M3",
  "hint_prefix": "D_C09_HINT_",
  "reward": {
   "exp": 48,
   "gold": 27,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C09_M3A",
  "dialog_end": "D_C09_M3B",
  "draft_spec_steps": "① 阿姨說明（同時給證人 2 線索）② 答 2 題",
  "draft_spec_completion": "答對 2 題",
  "draft_spec_items": "偵探筆記「併式小知識」頁",
  "draft_spec_dialogs": [
   "D_C09_M3A",
   "D_C09_M3B"
  ]
 },
 "Q4_C09_M4": {
  "title": "誰是交趾陶匠人？",
  "giver": "classmate",
  "map": null,
  "kind": "deduce",
  "line": "main",
  "goal": "問三位看過怪人的大人，再和阿哲一起推理。",
  "log_next": "推理完成！山上的水道巡守伯伯說，地下水路的水門被亂開。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C09_M2",
   "Q4_C09_M3"
  ],
  "hint": "M4",
  "clues": [
   "clue_potter_1",
   "clue_potter_2",
   "clue_potter_3"
  ],
  "deduce": {
   "prompt": "咕，手上有顏料和泥土的那個人，扮成了什麼人？",
   "options": [
    "交趾陶匠人",
    "油漆師傅",
    "麵包師傅",
    "園藝師傅"
   ],
   "answer": "交趾陶匠人",
   "dialog_wrong": "D_C09_M4_WRONG"
  },
  "steps": [
   {
    "id": "C1",
    "goal": "問學甲慈濟宮外的志工阿姨。",
    "done": {
     "flag": "clue_potter_1"
    },
    "hint": "M4C1"
   },
   {
    "id": "C2",
    "goal": "問林百貨前的阿姨。",
    "done": {
     "flag": "clue_potter_2"
    },
    "hint": "M4C2"
   },
   {
    "id": "C3",
    "goal": "問安平樹屋的解說員。",
    "done": {
     "flag": "clue_potter_3"
    },
    "hint": "M4C3"
   },
   {
    "id": "DEDUCE",
    "goal": "和阿哲一起推理。",
    "done": {
     "flag": "_dedok:Q4_C09_M4"
    },
    "hint": "M4"
   }
  ],
  "hint_prefix": "D_C09_HINT_",
  "reward": {
   "exp": 48,
   "gold": 27,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C09_M4A",
  "dialog_end": "D_C09_M4B",
  "draft_spec_steps": "① 問慈濟宮的志工阿姨（M1 開頭就會說）② 問林百貨前的阿姨（M3 開頭就會說）③ 問安平樹屋的解說員 ④ 和阿哲推理",
  "draft_spec_completion": "3 條線索＋選對（選錯可重選）",
  "draft_spec_items": "偵探筆記：變裝身分頁",
  "draft_spec_dialogs": [
   "D_C09_M4A",
   "D_C09_M4B",
   "D_C09_M4_WRONG"
  ]
 },
 "Q4_C09_M5": {
  "title": "原臺南水道的水門",
  "giver": "c09_water_keeper",
  "map": "A05",
  "kind": "maze",
  "line": "main",
  "goal": "進原臺南水道的地下水路，照說明板開水門，找出怪盜藏的東西。",
  "log_next": "紙條寫著：今晚，樹屋外的廣場見。到安平找樹屋解說員。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C09_M4"
  ],
  "hint": "M5",
  "maze": {
   "maps": [
    "AD1",
    "AD2"
   ],
   "done": {
    "flag": "_dlg:D_C09_WATER_END"
   }
  },
  "steps": [
   {
    "id": "A",
    "goal": "看水位尺，把第一個水池的水放掉。",
    "done": {
     "flag": "PZ_C09_A"
    },
    "hint": "WATERA"
   },
   {
    "id": "B",
    "goal": "讓後面兩個水池的水位都能走。",
    "done": {
     "flag": "PZ_C09_B"
    },
    "hint": "WATERB"
   },
   {
    "id": "ELITE",
    "goal": "停下守在捲線器前的轉轉號。",
    "done": {
     "boss": "c09_e_valve"
    },
    "hint": "VALVE"
   },
   {
    "id": "PHONE",
    "goal": "把傳聲筒的線拉好，讓聲音傳到門邊。",
    "done": {
     "flag": "PZ_C09_PHONE"
    },
    "hint": "PHONE"
   },
   {
    "id": "COUNT",
    "goal": "到第 2 層，算出水量，打開計數鎖。",
    "done": {
     "flag": "PZ_C09_COUNT"
    },
    "hint": "COUNT"
   },
   {
    "id": "METER",
    "goal": "停下守在大水池前的咕嘟號。",
    "done": {
     "boss": "c09_m_meter"
    },
    "hint": "METER"
   },
   {
    "id": "C",
    "goal": "讓最後三個水池的水位都能走。",
    "done": {
     "flag": "PZ_C09_C"
    },
    "hint": "WATERC"
   },
   {
    "id": "END",
    "goal": "走進大鐵門，看看怪盜的工作檯。",
    "done": {
     "flag": "_dlg:D_C09_WATER_END"
    },
    "hint": "CAVEEND"
   }
  ],
  "hint_prefix": "D_C09_HINT_",
  "reward": {
   "exp": 66,
   "gold": 33,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C09_M5A",
  "dialog_end": "D_C09_WATER_END",
  "dialog_locked": "D_C09_M5L",
  "draft_spec_steps": "① 伯伯打開鐵柵門 ② 讀入口的真實現況牌與水門規則牌 ③ 水門教學 ④ 雙池 ⑤ 傳聲筒門 ⑥ 停下轉轉號 ⑦ 水量計數鎖 ⑧ 停下咕嘟號（指針停在提示刻度）⑨ 三池階梯廳 ⑩ 看怪盜的工作檯 ⑪ 拉開後門（捷徑①）",
  "draft_spec_completion": "播完 D_C09_WATER_END",
  "draft_spec_items": "纏纏號藍圖（物證）、紙條",
  "draft_spec_dialogs": [
   "D_C09_M5L",
   "D_C09_M5A",
   "D_C09_WATER_END"
  ]
 },
 "Q4_C09_M6": {
  "title": "樹屋外的匠人",
  "giver": "c09_treehouse_guide",
  "map": "A02",
  "kind": "boss",
  "line": "main",
  "goal": "晚上到安平樹屋外的廣場，看看那位匠人。",
  "goal_after": "把木盒送回學甲慈濟宮的交趾陶文化館，交給許大哥。",
  "log_next": "第 9 章完成！預告卡指向下一站，偵探筆記可以重看謎題。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C09_M5"
  ],
  "hint": "M6",
  "boss": "b09_potter",
  "boss_chain": [
   "b09_chanchan"
  ],
  "boss_map": "A03",
  "return_to": {
   "npc": "c09_temple_staff",
   "map": "AI3"
  },
  "steps": [
   {
    "id": "BOSS",
    "goal": "晚上到安平樹屋外的廣場，和交趾陶匠人對決。",
    "done": {
     "boss": "b09_chanchan"
    },
    "hint": "M6G"
   },
   {
    "id": "FIND",
    "goal": "在廣場的板凳旁邊，找到木盒。",
    "done": {
     "flag": "_dlg:D_C09_BOSS_ESCAPE"
    },
    "hint": "BOX"
   },
   {
    "id": "RETURN",
    "goal": "把木盒送回交趾陶文化館，交給許大哥。",
    "talk": "c09_temple_staff",
    "hint": "M6R"
   }
  ],
  "hint_prefix": "D_C09_HINT_",
  "reward": {
   "exp": 66,
   "gold": 34,
   "item": null,
   "light": null,
   "title": "府城小偵探"
  },
  "dialog_start": "D_C09_M6A",
  "dialog_end": "D_C09_M6B",
  "after": {
   "dialog": "D_C09_CARD_TEXT",
   "then": "D_C09_CARD_NEXT"
  },
  "draft_spec_steps": "① 解說員說廣場上有人在捏陶 ② 巡夜伯伯開圍欄，進 A03（夜 v3；頭目接下 M6 後才出現）③ 對決 ④ 找到軟布木盒 ⑤ 事件傳送到 AI3，交給許大哥",
  "draft_spec_completion": "第 ⑤ 步對話播完",
  "draft_spec_items": "軟布木盒（胖瘦羅漢）、預告卡、文物守護章、稱號「府城小偵探」",
  "draft_spec_dialogs": [
   "D_C09_M6A",
   "D_C09_M6B",
   "D_C09_CARD_NEXT"
  ]
 },
 "Q4_C09_S1": {
  "title": "大樹下的讀書會",
  "giver": "c09_confucius_vol",
  "map": "A01",
  "kind": "help",
  "line": "side",
  "goal": "和孔廟外大樹下的說故事姊姊一起讀課文，答對 3 題國語。",
  "subject": "國語",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C09_M1"
  ],
  "hint_prefix": "D_C09_HINT_",
  "reward": {
   "exp": 22,
   "gold": 12,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C09_S1A",
  "dialog_end": "D_C09_S1B",
  "draft_spec_steps": "姊姊在孔廟外的大樹下帶小朋友讀課文，請你一起回答",
  "draft_spec_completion": "答對 3 題",
  "draft_spec_items": "—",
  "draft_spec_dialogs": [
   "D_C09_S1A",
   "D_C09_S1B"
  ]
 },
 "Q4_C09_S2": {
  "title": "阿公的燈籠",
  "giver": "c09_lantern_grandpa",
  "map": "A01",
  "kind": "help",
  "line": "side",
  "goal": "聽做燈籠的阿公講過節的故事，答對 3 題社會。",
  "subject": "社會",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C09_M1"
  ],
  "hint_prefix": "D_C09_HINT_",
  "reward": {
   "exp": 22,
   "gold": 12,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C09_S2A",
  "dialog_end": "D_C09_S2B",
  "draft_spec_steps": "阿公做燈籠，說起過年、元宵、端午、中秋大家怎麼過",
  "draft_spec_completion": "答對 3 題",
  "draft_spec_items": "—",
  "draft_spec_dialogs": [
   "D_C09_S2A",
   "D_C09_S2B"
  ]
 },
 "Q4_C09_S3": {
  "title": "洋行前的畫",
  "giver": "c09_draw_kid",
  "map": "A02",
  "kind": "help",
  "line": "side",
  "goal": "幫東興洋行前畫畫的小安算一算，答對 3 題數學。",
  "subject": "數學",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C09_M1"
  ],
  "hint_prefix": "D_C09_HINT_",
  "reward": {
   "exp": 22,
   "gold": 12,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C09_S3A",
  "dialog_end": "D_C09_S3B",
  "draft_spec_steps": "小安畫東興洋行的拱門，要算顏料和畫紙",
  "draft_spec_completion": "答對 3 題",
  "draft_spec_items": "—",
  "draft_spec_dialogs": [
   "D_C09_S3A",
   "D_C09_S3B"
  ]
 },
 "Q4_C09_S4": {
  "title": "小聲一點，琵鷺在休息",
  "giver": "c09_bird_vol",
  "map": "A04",
  "kind": "help",
  "line": "side",
  "goal": "讓潟湖邊的 3 陣鹹鹹潟湖風安靜下來，再答對 2 題自然。",
  "subject": "自然",
  "nodes": [
   "自然-1041"
  ],
  "units": [],
  "count": 2,
  "level_range": [
   1,
   2
  ],
  "hunt": {
   "kill": true,
   "monster": "c09_lagoonbreeze",
   "n": 3,
   "map": "A04"
  },
  "requires": [
   "Q4_C09_M1"
  ],
  "hint": "S4",
  "help_requires_dialog": "D_C09_S4_WAIT",
  "dialog_quiz": "D_C09_S4B",
  "hint_prefix": "D_C09_HINT_",
  "reward": {
   "exp": 25,
   "gold": 12,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C09_S4A",
  "dialog_end": "D_C09_S4C",
  "draft_spec_steps": "鹹鹹潟湖風把觀景平台的鐵牌吹得嘩啦嘩啦響，志工怕吵到遠處休息的黑面琵鷺 → 打完，答 2 題「聲音怎麼傳、怎樣比較小聲」",
  "draft_spec_completion": "打倒 3 隻＋答對 2 題",
  "draft_spec_items": "—",
  "draft_spec_dialogs": [
   "D_C09_S4A",
   "D_C09_S4B",
   "D_C09_S4C"
  ]
 },
 "Q4_C09_S5": {
  "title": "鹽山的鹽袋",
  "giver": "c09_salt_kid",
  "map": "A04",
  "kind": "help",
  "line": "side",
  "goal": "陪七股鹽山的小鹽算鹽袋，答對 3 題數學。",
  "subject": "數學",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C09_M1"
  ],
  "hint_prefix": "D_C09_HINT_",
  "reward": {
   "exp": 22,
   "gold": 12,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C09_S5A",
  "dialog_end": "D_C09_S5B",
  "draft_spec_steps": "小鹽在鹽山邊玩搬鹽袋的遊戲，算一算",
  "draft_spec_completion": "答對 3 題",
  "draft_spec_items": "—",
  "draft_spec_dialogs": [
   "D_C09_S5A",
   "D_C09_S5B"
  ]
 },
 "Q4_C09_S6": {
  "title": "會說話的展示櫃",
  "giver": "c09_fossil_staff",
  "map": "AI4",
  "kind": "help",
  "line": "side",
  "goal": "幫左鎮化石園區展示館的解說員修語音導覽機，答對 3 題自然。",
  "subject": "自然",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C09_M2"
  ],
  "hint_prefix": "D_C09_HINT_",
  "reward": {
   "exp": 22,
   "gold": 12,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C09_S6A",
  "dialog_end": "D_C09_S6B",
  "draft_spec_steps": "展示館的語音導覽機沒聲音了，解說員一邊修、一邊問聲音是怎麼來的",
  "draft_spec_completion": "答對 3 題",
  "draft_spec_items": "—",
  "draft_spec_dialogs": [
   "D_C09_S6A",
   "D_C09_S6B"
  ]
 },
 "Q4_C09_S8": {
  "title": "台史博的老照片",
  "giver": "c09_museum_vol",
  "map": "A04",
  "kind": "help",
  "line": "side",
  "goal": "聽台史博的志工講老照片，答對 3 題社會。",
  "subject": "社會",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C09_M1"
  ],
  "hint_prefix": "D_C09_HINT_",
  "reward": {
   "exp": 22,
   "gold": 12,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C09_S8A",
  "dialog_end": "D_C09_S8B",
  "draft_spec_steps": "志工在湖畔整理老照片：以前的人怎麼過節",
  "draft_spec_completion": "答對 3 題",
  "draft_spec_items": "—",
  "draft_spec_dialogs": [
   "D_C09_S8A",
   "D_C09_S8B"
  ]
 },
 "Q4_C09_S9": {
  "title": "背包客的問題",
  "giver": "c09_tourist",
  "map": "A04",
  "kind": "help",
  "line": "side",
  "goal": "幫台史博湖畔的外國旅客，答對 3 題英語。",
  "subject": "英語",
  "units": [],
  "count": 3,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C09_M1"
  ],
  "hint_prefix": "D_C09_HINT_",
  "reward": {
   "exp": 22,
   "gold": 12,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C09_S9A",
  "dialog_end": "D_C09_S9B",
  "draft_spec_steps": "旅客想問博物館和鹽山怎麼說",
  "draft_spec_completion": "答對 3 題",
  "draft_spec_items": "—",
  "draft_spec_dialogs": [
   "D_C09_S9A",
   "D_C09_S9B"
  ]
 },
 "Q4_C09_S7": {
  "title": "吉貝耍的參觀須知",
  "giver": "c09_siraya_sis",
  "map": "A06",
  "kind": "talk",
  "line": "side",
  "goal": "撿回 5 張參觀須知小卡，交給吉貝耍的姊姊。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C09_M1"
  ],
  "return_to": {
   "npc": "c09_siraya_sis",
   "map": "A06"
  },
  "steps": [
   {
    "id": "VISIT",
    "goal": "在吉貝耍的街上，找回 5 張參觀須知小卡。",
    "done": {
     "all": [
      {
       "flag": "IT_C09_VISIT_1"
      },
      {
       "flag": "IT_C09_VISIT_2"
      },
      {
       "flag": "IT_C09_VISIT_3"
      },
      {
       "flag": "IT_C09_VISIT_4"
      },
      {
       "flag": "IT_C09_VISIT_5"
      }
     ]
    },
    "hint": "S7"
   },
   {
    "id": "RETURN",
    "goal": "把小卡交給吉貝耍的姊姊。",
    "talk": "c09_siraya_sis",
    "hint": "S7R"
   }
  ],
  "hint_prefix": "D_C09_HINT_",
  "reward": {
   "exp": 22,
   "gold": 12,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C09_S7A",
  "dialog_end": "D_C09_S7B",
  "draft_spec_steps": "怪盜機關的風把姊姊做給客人的參觀須知小卡吹散 → 撿回 5 張 → 姊姊用說的介紹吉貝耍（木棉花部落）、公廨請不要隨便進去、夜祭的日子（白天、平日；不安排觀禮）",
  "draft_spec_completion": "5 張＋播完 D_C09_S7B",
  "draft_spec_items": "參觀須知小卡 ×5（交出就消失）",
  "draft_spec_dialogs": [
   "D_C09_S7A",
   "D_C09_S7B"
  ]
 },
 "Q4_C09_S10": {
  "title": "筆記的最後一頁",
  "giver": "c09_fossil_uncle",
  "map": "A05",
  "kind": "talk",
  "line": "side",
  "goal": "到岡仔林後山的山頂，找回筆記的最後一頁。",
  "subject": "混合",
  "units": [],
  "count": null,
  "level_range": [
   1,
   2
  ],
  "hunt": null,
  "requires": [
   "Q4_C09_M2"
  ],
  "hint": "S10",
  "return_to": {
   "npc": "c09_fossil_uncle",
   "map": "A05"
  },
  "steps": [
   {
    "id": "LAST",
    "goal": "在後山惡地的山頂，找到筆記的最後一頁。",
    "done": {
     "all": [
      {
       "flag": "IT_C09_LAST_1"
      }
     ]
    },
    "hint": "S10"
   },
   {
    "id": "RETURN",
    "goal": "把最後一頁交給化石阿伯。",
    "talk": "c09_fossil_uncle",
    "hint": "S10R"
   }
  ],
  "hint_prefix": "D_C09_HINT_",
  "reward": {
   "exp": 22,
   "gold": 12,
   "item": null,
   "light": null
  },
  "dialog_start": "D_C09_S10_START",
  "dialog_end": "D_C09_S10_DONE",
  "draft_spec_steps": "筆記少了最後一頁，被風吹到岡仔林後山 → 上山頂撿回來 → 交給化石阿伯（v5 新增，照定稿補列）",
  "draft_spec_completion": "撿到，再和阿伯說話",
  "draft_spec_items": "筆記的最後一頁（交出就消失）",
  "draft_spec_dialogs": [
   "D_C09_S10_START",
   "D_C09_S10_DONE"
  ]
 }
};
window.DIALOG_FLAGS_C09_CONTENT = {
 "D_C09_M1A": "clue_potter_1",
 "D_C09_M3A": "clue_potter_2",
 "D_C09_WIT3": "clue_potter_3",
 "D_C09_AS_STORY": "ST_SIRAYA_1",
 "D_C09_AS_GRANDMA": "ST_SIRAYA_2"
};
window.DIALOG_MENUS_C09_CONTENT = {
 "D_C09_BUS_IDLE": {
  "options": [
   {
    "text": "安平",
    "to": "A02",
    "tx": 32,
    "ty": 18,
    "when": {
     "any": [
      {
       "flag": "clue_potter_3"
      },
      {
       "active": "Q4_C09_S3"
      },
      {
       "quest": "Q4_C09_S3"
      }
     ]
    }
   },
   {
    "text": "臺南沿海",
    "to": "A04",
    "tx": 39,
    "ty": 18
   },
   {
    "text": "山上・左鎮",
    "to": "A05",
    "tx": 34,
    "ty": 18
   },
   {
    "text": "東山",
    "to": "A06",
    "tx": 30,
    "ty": 18,
    "when": {
     "any": [
      {
       "active": "Q4_C09_S7"
      },
      {
       "quest": "Q4_C09_S7"
      },
      {
       "flag": "_dlg:D_C09_ZHE_DAM"
      }
     ]
    }
   },
   {
    "text": "先不要"
   }
  ]
 },
 "D_C09_BUS_IDLE_END": {
  "options": [
   {
    "text": "安平",
    "to": "A02",
    "tx": 32,
    "ty": 18,
    "when": {
     "any": [
      {
       "flag": "clue_potter_3"
      },
      {
       "active": "Q4_C09_S3"
      },
      {
       "quest": "Q4_C09_S3"
      }
     ]
    }
   },
   {
    "text": "臺南沿海",
    "to": "A04",
    "tx": 39,
    "ty": 18
   },
   {
    "text": "山上・左鎮",
    "to": "A05",
    "tx": 34,
    "ty": 18
   },
   {
    "text": "東山",
    "to": "A06",
    "tx": 30,
    "ty": 18,
    "when": {
     "any": [
      {
       "active": "Q4_C09_S7"
      },
      {
       "quest": "Q4_C09_S7"
      },
      {
       "flag": "_dlg:D_C09_ZHE_DAM"
      }
     ]
    }
   },
   {
    "text": "先不要"
   }
  ]
 },
 "D_C09_SIGN_BUS_A01": {
  "options": [
   {
    "text": "安平",
    "to": "A02",
    "tx": 32,
    "ty": 18,
    "when": {
     "any": [
      {
       "flag": "clue_potter_3"
      },
      {
       "active": "Q4_C09_S3"
      },
      {
       "quest": "Q4_C09_S3"
      }
     ]
    }
   },
   {
    "text": "臺南沿海",
    "to": "A04",
    "tx": 39,
    "ty": 18
   },
   {
    "text": "山上・左鎮",
    "to": "A05",
    "tx": 34,
    "ty": 18
   },
   {
    "text": "東山",
    "to": "A06",
    "tx": 30,
    "ty": 18,
    "when": {
     "any": [
      {
       "active": "Q4_C09_S7"
      },
      {
       "quest": "Q4_C09_S7"
      },
      {
       "flag": "_dlg:D_C09_ZHE_DAM"
      }
     ]
    }
   },
   {
    "text": "先不要"
   }
  ]
 },
 "D_C09_SIGN_BUS_A02": {
  "options": [
   {
    "text": "府城",
    "to": "A01",
    "tx": 21,
    "ty": 15
   },
   {
    "text": "臺南沿海",
    "to": "A04",
    "tx": 39,
    "ty": 18
   },
   {
    "text": "山上・左鎮",
    "to": "A05",
    "tx": 34,
    "ty": 18
   },
   {
    "text": "東山",
    "to": "A06",
    "tx": 30,
    "ty": 18,
    "when": {
     "any": [
      {
       "active": "Q4_C09_S7"
      },
      {
       "quest": "Q4_C09_S7"
      },
      {
       "flag": "_dlg:D_C09_ZHE_DAM"
      }
     ]
    }
   },
   {
    "text": "先不要"
   }
  ]
 },
 "D_C09_SIGN_BUS_A04": {
  "options": [
   {
    "text": "府城",
    "to": "A01",
    "tx": 21,
    "ty": 15
   },
   {
    "text": "安平",
    "to": "A02",
    "tx": 32,
    "ty": 18,
    "when": {
     "any": [
      {
       "flag": "clue_potter_3"
      },
      {
       "active": "Q4_C09_S3"
      },
      {
       "quest": "Q4_C09_S3"
      }
     ]
    }
   },
   {
    "text": "山上・左鎮",
    "to": "A05",
    "tx": 34,
    "ty": 18
   },
   {
    "text": "東山",
    "to": "A06",
    "tx": 30,
    "ty": 18,
    "when": {
     "any": [
      {
       "active": "Q4_C09_S7"
      },
      {
       "quest": "Q4_C09_S7"
      },
      {
       "flag": "_dlg:D_C09_ZHE_DAM"
      }
     ]
    }
   },
   {
    "text": "先不要"
   }
  ]
 },
 "D_C09_SIGN_BUS_A05": {
  "options": [
   {
    "text": "府城",
    "to": "A01",
    "tx": 21,
    "ty": 15
   },
   {
    "text": "安平",
    "to": "A02",
    "tx": 32,
    "ty": 18,
    "when": {
     "any": [
      {
       "flag": "clue_potter_3"
      },
      {
       "active": "Q4_C09_S3"
      },
      {
       "quest": "Q4_C09_S3"
      }
     ]
    }
   },
   {
    "text": "臺南沿海",
    "to": "A04",
    "tx": 39,
    "ty": 18
   },
   {
    "text": "東山",
    "to": "A06",
    "tx": 30,
    "ty": 18,
    "when": {
     "any": [
      {
       "active": "Q4_C09_S7"
      },
      {
       "quest": "Q4_C09_S7"
      },
      {
       "flag": "_dlg:D_C09_ZHE_DAM"
      }
     ]
    }
   },
   {
    "text": "先不要"
   }
  ]
 },
 "D_C09_SIGN_BUS_A06": {
  "options": [
   {
    "text": "府城",
    "to": "A01",
    "tx": 21,
    "ty": 15
   },
   {
    "text": "安平",
    "to": "A02",
    "tx": 32,
    "ty": 18,
    "when": {
     "any": [
      {
       "flag": "clue_potter_3"
      },
      {
       "active": "Q4_C09_S3"
      },
      {
       "quest": "Q4_C09_S3"
      }
     ]
    }
   },
   {
    "text": "臺南沿海",
    "to": "A04",
    "tx": 39,
    "ty": 18
   },
   {
    "text": "山上・左鎮",
    "to": "A05",
    "tx": 34,
    "ty": 18
   },
   {
    "text": "先不要"
   }
  ]
 },
 "D_C09_AS_UNCLE": {
  "options": [
   {
    "text": "再講一次故事",
    "dialog": "D_C09_AS_STORY"
   },
   {
    "text": "我想先回去",
    "dialog": "D_C09_AS_BACK",
    "to": "AS1",
    "tx": 6,
    "ty": 39
   },
   {
    "text": "繼續走",
    "dialog": "D_C09_AS_GO"
   }
  ]
 },
 "D_C09_GRANDMA_IDLE": {
  "options": [
   {
    "text": "聽阿嬤講故事",
    "dialog": "D_C09_AS_GRANDMA",
    "when": {
     "flag": "_dlg:D_C09_AS_STORY"
    }
   },
   {
    "text": "再見"
   }
  ]
 },
 "D_C09_GRANDMA_IDLE_END": {
  "options": [
   {
    "text": "聽阿嬤講故事",
    "dialog": "D_C09_AS_GRANDMA",
    "when": {
     "flag": "_dlg:D_C09_AS_STORY"
    }
   },
   {
    "text": "再見"
   }
  ]
 }
};
window.ITEM_ON_GET_C09_CONTENT = {};
window.CH09_CONTENT_OVERLAY = {
 "npcs": {
  "A01": {
   "c09_station_staff": {
    "dialog": "D_C09_STATION_IDLE",
    "name": "車站站務員",
    "dialog_done": {
     "quest": "Q4_C09_M6",
     "dialog": "D_C09_STATION_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "quest": "Q4_C09_M6"
      },
      "dialog": "D_C09_STATION_IDLE_END"
     },
     {
      "when": {
       "not": {
        "quest": "Q4_C09_M6"
       }
      },
      "dialog": "D_C09_STATION_IDLE"
     }
    ]
   },
   "c09_guide_sis": {
    "dialog": "D_C09_GUIDE_IDLE",
    "dialog_done": {
     "quest": "Q4_C09_M6",
     "dialog": "D_C09_GUIDE_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "all": [
        {
         "flag": "_dlg:D_C09_ARRIVE"
        },
        {
         "not": {
          "active": "Q4_C09_M1"
         }
        },
        {
         "not": {
          "quest": "Q4_C09_M1"
         }
        }
       ]
      },
      "dialog": "D_C09_GUIDE_IDLE_M0"
     },
     {
      "when": {
       "quest": "Q4_C09_M6"
      },
      "dialog": "D_C09_GUIDE_IDLE_END"
     },
     {
      "when": {
       "all": [
        {
         "any": [
          {
           "active": "Q4_C09_M1"
          },
          {
           "quest": "Q4_C09_M1"
          }
         ]
        },
        {
         "not": {
          "quest": "Q4_C09_M6"
         }
        }
       ]
      },
      "dialog": "D_C09_GUIDE_IDLE"
     }
    ]
   },
   "c09_guild": {
    "dialog": "D_C09_GUILD_IDLE",
    "name": "公會導師",
    "dialog_done": {
     "quest": "Q4_C09_M6",
     "dialog": "D_C09_GUILD_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "quest": "Q4_C09_M6"
      },
      "dialog": "D_C09_GUILD_IDLE_END"
     },
     {
      "when": {
       "not": {
        "quest": "Q4_C09_M6"
       }
      },
      "dialog": "D_C09_GUILD_IDLE"
     }
    ]
   },
   "c09_snack": {
    "dialog": "D_C09_SNACK_IDLE",
    "name": "名產攤阿伯"
   },
   "c09_hayashi_aunt": {
    "dialog": "D_C09_HAYASHI_IDLE",
    "name": "林百貨前的阿姨",
    "dialog_done": {
     "quest": "Q4_C09_M6",
     "dialog": "D_C09_HAYASHI_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "quest": "Q4_C09_M6"
      },
      "dialog": "D_C09_HAYASHI_IDLE_END"
     },
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C09_M3"
        },
        {
         "not": {
          "quest": "Q4_C09_M6"
         }
        }
       ]
      },
      "dialog": "D_C09_HAYASHI_IDLE_MID"
     },
     {
      "when": {
       "not": {
        "quest": "Q4_C09_M1"
       }
      },
      "dialog": "D_C09_HAYASHI_IDLE"
     }
    ],
    "quest": "Q4_C09_M3",
    "quests": [
     "Q4_C09_M3"
    ]
   },
   "c09_confucius_vol": {
    "dialog": "D_C09_STORY_IDLE",
    "name": "說故事姊姊",
    "dialog_done": {
     "quest": "Q4_C09_M6",
     "dialog": "D_C09_STORY_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C09_M6"
        },
        {
         "quest": "Q4_C09_S1"
        }
       ]
      },
      "dialog": "D_C09_STORY_IDLE_END"
     }
    ],
    "quest": "Q4_C09_S1",
    "quests": [
     "Q4_C09_S1"
    ]
   },
   "c09_lantern_grandpa": {
    "dialog": "D_C09_LANTERN_IDLE",
    "name": "做燈籠的阿公",
    "dialog_done": {
     "quest": "Q4_C09_M6",
     "dialog": "D_C09_LANTERN_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C09_M6"
        },
        {
         "quest": "Q4_C09_S2"
        }
       ]
      },
      "dialog": "D_C09_LANTERN_IDLE_END"
     }
    ],
    "quest": "Q4_C09_S2",
    "quests": [
     "Q4_C09_S2"
    ]
   },
   "c09_bus_driver": {
    "dialog": "D_C09_BUS_IDLE",
    "name": "公車司機",
    "dialog_done": {
     "quest": "Q4_C09_M6",
     "dialog": "D_C09_BUS_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "not": {
        "quest": "Q4_C09_M2"
       }
      },
      "dialog": "D_C09_BUS_LOCKED"
     },
     {
      "when": {
       "quest": "Q4_C09_M6"
      },
      "dialog": "D_C09_BUS_IDLE_END"
     },
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C09_M2"
        },
        {
         "not": {
          "quest": "Q4_C09_M6"
         }
        }
       ]
      },
      "dialog": "D_C09_BUS_IDLE"
     }
    ]
   },
   "c09_mob_student": {
    "dialog": "D_C09_MOB_STUDENT",
    "name": "放學的高中生",
    "dialog_done": {
     "quest": "Q4_C09_M6",
     "dialog": "D_C09_MOB_STUDENT_END"
    },
    "dialog_rules": [
     {
      "when": {
       "quest": "Q4_C09_M6"
      },
      "dialog": "D_C09_MOB_STUDENT_END"
     },
     {
      "when": {
       "not": {
        "quest": "Q4_C09_M6"
       }
      },
      "dialog": "D_C09_MOB_STUDENT"
     }
    ]
   },
   "c09_mob_scooter": {
    "dialog": "D_C09_MOB_SCOOTER",
    "name": "送便當的阿明哥",
    "dialog_done": {
     "quest": "Q4_C09_M6",
     "dialog": "D_C09_MOB_SCOOTER_END"
    },
    "dialog_rules": [
     {
      "when": {
       "quest": "Q4_C09_M6"
      },
      "dialog": "D_C09_MOB_SCOOTER_END"
     },
     {
      "when": {
       "not": {
        "quest": "Q4_C09_M6"
       }
      },
      "dialog": "D_C09_MOB_SCOOTER"
     }
    ]
   }
  },
  "A02": {
   "c09_treehouse_guide": {
    "dialog": "D_C09_WIT3",
    "name": "樹屋解說員",
    "dialog_done": {
     "quest": "Q4_C09_M6",
     "dialog": "D_C09_TREE_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "active": "Q4_C09_M6"
      },
      "dialog": "D_C09_TREE_WAIT6"
     },
     {
      "when": {
       "quest": "Q4_C09_M6"
      },
      "dialog": "D_C09_TREE_IDLE_END"
     },
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C09_M1"
        },
        {
         "not": {
          "flag": "clue_potter_3"
         }
        }
       ]
      },
      "dialog": "D_C09_WIT3"
     },
     {
      "when": {
       "all": [
        {
         "flag": "clue_potter_3"
        },
        {
         "not": {
          "quest": "Q4_C09_M5"
         }
        }
       ]
      },
      "dialog": "D_C09_TREE_IDLE_MID"
     }
    ],
    "quest": "Q4_C09_M6",
    "quests": [
     "Q4_C09_M6"
    ]
   },
   "c09_draw_kid": {
    "dialog": "D_C09_DRAW_IDLE",
    "name": "小安",
    "dialog_done": {
     "quest": "Q4_C09_M6",
     "dialog": "D_C09_DRAW_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C09_M6"
        },
        {
         "quest": "Q4_C09_S3"
        }
       ]
      },
      "dialog": "D_C09_DRAW_IDLE_END"
     }
    ],
    "quest": "Q4_C09_S3",
    "quests": [
     "Q4_C09_S3"
    ]
   },
   "c09_mob_jogger": {
    "dialog": "D_C09_MOB_JOGGER",
    "name": "運河邊散步的姊姊",
    "dialog_done": {
     "quest": "Q4_C09_M6",
     "dialog": "D_C09_MOB_JOGGER_END"
    },
    "dialog_rules": [
     {
      "when": {
       "quest": "Q4_C09_M6"
      },
      "dialog": "D_C09_MOB_JOGGER_END"
     },
     {
      "when": {
       "not": {
        "quest": "Q4_C09_M6"
       }
      },
      "dialog": "D_C09_MOB_JOGGER"
     }
    ]
   },
   "c09_night_guard": {
    "dialog": "D_C09_GUARD_IDLE",
    "name": "園區巡夜伯伯",
    "dialog_done": {
     "quest": "Q4_C09_M6",
     "dialog": "D_C09_GUARD_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "active": "Q4_C09_M6"
      },
      "dialog": "D_C09_GUARD_OPEN"
     },
     {
      "when": {
       "quest": "Q4_C09_M6"
      },
      "dialog": "D_C09_GUARD_IDLE_END"
     },
     {
      "when": {
       "all": [
        {
         "not": {
          "active": "Q4_C09_M6"
         }
        },
        {
         "not": {
          "quest": "Q4_C09_M6"
         }
        }
       ]
      },
      "dialog": "D_C09_GUARD_IDLE"
     }
    ]
   }
  },
  "A03": {
   "c09_mob_nightvol": {
    "dialog": "D_C09_MOB_NIGHTVOL",
    "name": "夜間志工阿姨",
    "dialog_done": {
     "quest": "Q4_C09_M6",
     "dialog": "D_C09_MOB_NIGHTVOL_END"
    },
    "dialog_rules": [
     {
      "when": {
       "quest": "Q4_C09_M6"
      },
      "dialog": "D_C09_MOB_NIGHTVOL_END"
     },
     {
      "when": {
       "not": {
        "quest": "Q4_C09_M6"
       }
      },
      "dialog": "D_C09_MOB_NIGHTVOL"
     }
    ]
   }
  },
  "A04": {
   "c09_temple_vol": {
    "dialog": "D_C09_TEMPLEVOL_IDLE",
    "name": "慈濟宮的志工阿姨",
    "dialog_done": {
     "quest": "Q4_C09_M6",
     "dialog": "D_C09_TEMPLEVOL_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "all": [
        {
         "active": "Q4_C09_M1"
        },
        {
         "not": {
          "flag": "_dlg:D_C09_M1_HALL"
         }
        }
       ]
      },
      "dialog": "D_C09_TEMPLEVOL_GO"
     },
     {
      "when": {
       "quest": "Q4_C09_M6"
      },
      "dialog": "D_C09_TEMPLEVOL_IDLE_END"
     },
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C09_M1"
        },
        {
         "not": {
          "quest": "Q4_C09_M6"
         }
        }
       ]
      },
      "dialog": "D_C09_TEMPLEVOL_IDLE"
     }
    ],
    "quest": "Q4_C09_M1",
    "quests": [
     "Q4_C09_M1"
    ]
   },
   "c09_bird_vol": {
    "dialog": "D_C09_BIRD_IDLE",
    "name": "賞鳥志工",
    "dialog_done": {
     "quest": "Q4_C09_M6",
     "dialog": "D_C09_BIRD_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "all": [
        {
         "active": "Q4_C09_S4"
        }
       ]
      },
      "dialog": "D_C09_S4_WAIT"
     },
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C09_M6"
        },
        {
         "quest": "Q4_C09_S4"
        }
       ]
      },
      "dialog": "D_C09_BIRD_IDLE_END"
     }
    ],
    "quest": "Q4_C09_S4",
    "quests": [
     "Q4_C09_S4"
    ]
   },
   "c09_salt_kid": {
    "dialog": "D_C09_SALT_IDLE",
    "name": "小鹽",
    "dialog_done": {
     "quest": "Q4_C09_M6",
     "dialog": "D_C09_SALT_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C09_M6"
        },
        {
         "quest": "Q4_C09_S5"
        }
       ]
      },
      "dialog": "D_C09_SALT_IDLE_END"
     }
    ],
    "quest": "Q4_C09_S5",
    "quests": [
     "Q4_C09_S5"
    ]
   },
   "c09_museum_vol": {
    "dialog": "D_C09_MUSEUM_IDLE",
    "name": "台史博的志工",
    "dialog_done": {
     "quest": "Q4_C09_M6",
     "dialog": "D_C09_MUSEUM_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C09_M6"
        },
        {
         "quest": "Q4_C09_S8"
        }
       ]
      },
      "dialog": "D_C09_MUSEUM_IDLE_END"
     }
    ],
    "quest": "Q4_C09_S8",
    "quests": [
     "Q4_C09_S8"
    ]
   },
   "c09_tourist": {
    "dialog": "D_C09_TOURIST_IDLE",
    "name": "外國旅客",
    "dialog_done": {
     "quest": "Q4_C09_M6",
     "dialog": "D_C09_TOURIST_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C09_M6"
        },
        {
         "quest": "Q4_C09_S9"
        }
       ]
      },
      "dialog": "D_C09_TOURIST_IDLE_END"
     }
    ],
    "quest": "Q4_C09_S9",
    "quests": [
     "Q4_C09_S9"
    ]
   }
  },
  "A05": {
   "c09_fossil_uncle": {
    "dialog": "D_C09_FOSSIL_IDLE",
    "name": "化石阿伯",
    "dialog_done": {
     "quest": "Q4_C09_M6",
     "dialog": "D_C09_FOSSIL_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "all": [
        {
         "active": "Q4_C09_M2"
        },
        {
         "flag": "_dlg:D_C09_AS_MEET"
        }
       ]
      },
      "dialog": "D_C09_S10_LOCK"
     },
     {
      "when": {
       "all": [
        {
         "active": "Q4_C09_M2"
        }
       ]
      },
      "dialog": "D_C09_FOSSIL_WAIT"
     },
     {
      "when": {
       "all": [
        {
         "active": "Q4_C09_S10"
        }
       ]
      },
      "dialog": "D_C09_S10_WAIT"
     },
     {
      "when": {
       "quest": "Q4_C09_M6"
      },
      "dialog": "D_C09_FOSSIL_IDLE_END"
     },
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C09_M2"
        },
        {
         "not": {
          "quest": "Q4_C09_M6"
         }
        }
       ]
      },
      "dialog": "D_C09_FOSSIL_IDLE_MID"
     },
     {
      "when": {
       "not": {
        "quest": "Q4_C09_M1"
       }
      },
      "dialog": "D_C09_FOSSIL_IDLE"
     }
    ],
    "quest": "Q4_C09_M2",
    "quests": [
     "Q4_C09_M2",
     "Q4_C09_S10"
    ]
   },
   "c09_water_keeper": {
    "dialog": "D_C09_KEEPER_IDLE",
    "name": "水道巡守伯伯",
    "dialog_done": {
     "quest": "Q4_C09_M6",
     "dialog": "D_C09_KEEPER_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "active": "Q4_C09_M5"
      },
      "dialog": "D_C09_KEEPER_WAIT"
     },
     {
      "when": {
       "quest": "Q4_C09_M6"
      },
      "dialog": "D_C09_KEEPER_IDLE_END"
     },
     {
      "when": {
       "all": [
        {
         "not": {
          "quest": "Q4_C09_M4"
         }
        },
        {
         "not": {
          "flag": "_dlg:D_C09_M5L"
         }
        }
       ]
      },
      "dialog": "D_C09_M5L"
     },
     {
      "when": {
       "any": [
        {
         "all": [
          {
           "not": {
            "quest": "Q4_C09_M4"
           }
          },
          {
           "flag": "_dlg:D_C09_M5L"
          }
         ]
        },
        {
         "all": [
          {
           "quest": "Q4_C09_M5"
          },
          {
           "not": {
            "quest": "Q4_C09_M6"
           }
          }
         ]
        }
       ]
      },
      "dialog": "D_C09_KEEPER_IDLE"
     }
    ],
    "quest": "Q4_C09_M5",
    "quests": [
     "Q4_C09_M5"
    ]
   }
  },
  "A06": {
   "c09_siraya_sis": {
    "dialog": "D_C09_SIRAYA_IDLE",
    "name": "西拉雅族的姊姊",
    "dialog_done": {
     "quest": "Q4_C09_M6",
     "dialog": "D_C09_SIRAYA_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "all": [
        {
         "active": "Q4_C09_S7"
        }
       ]
      },
      "dialog": "D_C09_S7_WAIT"
     },
     {
      "when": {
       "quest": "Q4_C09_S7"
      },
      "dialog": "D_C09_SIRAYA_IDLE_END"
     }
    ],
    "quest": "Q4_C09_S7",
    "quests": [
     "Q4_C09_S7"
    ]
   },
   "c09_siraya_grandma": {
    "dialog": "D_C09_GRANDMA_IDLE",
    "name": "西拉雅族的阿嬤",
    "dialog_done": {
     "quest": "Q4_C09_M6",
     "dialog": "D_C09_GRANDMA_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "quest": "Q4_C09_M6"
      },
      "dialog": "D_C09_GRANDMA_IDLE_END"
     },
     {
      "when": {
       "not": {
        "quest": "Q4_C09_M6"
       }
      },
      "dialog": "D_C09_GRANDMA_IDLE"
     }
    ]
   },
   "c09_shop_auntie": {
    "dialog": "D_C09_STORE_IDLE",
    "dialog_done": {
     "quest": "Q4_C09_M6",
     "dialog": "D_C09_STORE_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "quest": "Q4_C09_S7"
      },
      "dialog": "D_C09_STORE_IDLE_END"
     },
     {
      "when": {
       "not": {
        "quest": "Q4_C09_S7"
       }
      },
      "dialog": "D_C09_STORE_IDLE"
     }
    ]
   },
   "c09_dam_uncle": {
    "dialog": "D_C09_DAM_IDLE",
    "name": "散步的阿伯",
    "dialog_done": {
     "quest": "Q4_C09_M6",
     "dialog": "D_C09_DAM_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "quest": "Q4_C09_M6"
      },
      "dialog": "D_C09_DAM_IDLE_END"
     },
     {
      "when": {
       "not": {
        "quest": "Q4_C09_M6"
       }
      },
      "dialog": "D_C09_DAM_IDLE"
     }
    ]
   }
  },
  "AI1": {
   "c09_inn": {
    "dialog": "D_C09_INN_IDLE",
    "name": "旅店老闆娘",
    "dialog_done": {
     "quest": "Q4_C09_M6",
     "dialog": "D_C09_INN_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "quest": "Q4_C09_M6"
      },
      "dialog": "D_C09_INN_IDLE_END"
     },
     {
      "when": {
       "not": {
        "quest": "Q4_C09_M6"
       }
      },
      "dialog": "D_C09_INN_IDLE"
     }
    ]
   }
  },
  "AI2": {
   "c09_shop": {
    "dialog": "D_C09_SHOP_IDLE"
   },
   "c09_smith": {
    "dialog": "D_C09_SMITH_IDLE"
   }
  },
  "AI3": {
   "c09_temple_staff": {
    "dialog": "D_C09_TSTAFF_IDLE",
    "name": "廟方的許大哥",
    "dialog_rules": [
     {
      "when": {
       "all": [
        {
         "active": "Q4_C09_M1"
        },
        {
         "not": {
          "flag": "_dlg:D_C09_M1_HALL"
         }
        }
       ]
      },
      "dialog": "D_C09_M1_HALL"
     },
     {
      "when": {
       "all": [
        {
         "not": {
          "active": "Q4_C09_M1"
         }
        },
        {
         "not": {
          "quest": "Q4_C09_M1"
         }
        }
       ]
      },
      "dialog": "D_C09_TSTAFF_IDLE_M0"
     },
     {
      "when": {
       "quest": "Q4_C09_M6"
      },
      "dialog": "D_C09_TSTAFF_IDLE_END"
     },
     {
      "when": {
       "all": [
        {
         "flag": "_dlg:D_C09_M1_HALL"
        },
        {
         "not": {
          "flag": "_dlg:D_C09_BOSS_ESCAPE"
         }
        },
        {
         "not": {
          "quest": "Q4_C09_M6"
         }
        }
       ]
      },
      "dialog": "D_C09_TSTAFF_IDLE"
     }
    ]
   }
  },
  "AI4": {
   "c09_fossil_staff": {
    "dialog": "D_C09_FSTAFF_IDLE",
    "name": "展示館解說員",
    "dialog_done": {
     "quest": "Q4_C09_M6",
     "dialog": "D_C09_FSTAFF_IDLE_END"
    },
    "dialog_rules": [
     {
      "when": {
       "all": [
        {
         "quest": "Q4_C09_M6"
        },
        {
         "quest": "Q4_C09_S6"
        }
       ]
      },
      "dialog": "D_C09_FSTAFF_IDLE_END"
     }
    ],
    "quest": "Q4_C09_S6",
    "quests": [
     "Q4_C09_S6"
    ]
   }
  },
  "AS1": {
   "c09_siraya_uncle": {
    "dialog": "D_C09_AS_STORY",
    "name": "岡仔林的大叔",
    "dialog_done": {
     "quest": "Q4_C09_M6",
     "dialog": "D_C09_AS_UNCLE"
    },
    "dialog_rules": [
     {
      "when": {
       "flag": "_dlg:D_C09_AS_STORY"
      },
      "dialog": "D_C09_AS_UNCLE"
     },
     {
      "when": {
       "not": {
        "flag": "_dlg:D_C09_AS_STORY"
       }
      },
      "dialog": "D_C09_AS_STORY"
     }
    ],
    "placements": [
     {
      "when": {
       "flag": "PZ_C09_AS_STEP"
      },
      "x": 47,
      "y": 14,
      "facing": "down"
     },
     {
      "when": {
       "flag": "_dlg:D_C09_AS_STORY"
      },
      "x": 29,
      "y": 21,
      "facing": "left"
     }
    ]
   }
  }
 },
 "notes": {
  "A01": {
   "21,13": {
    "dialog": "D_C09_BUS_LOCKED"
   }
  },
  "A02": {
   "31,16": {
    "dialog": "D_C09_BUS_LOCKED"
   }
  },
  "A04": {
   "38,16": {
    "dialog": "D_C09_BUS_LOCKED"
   }
  },
  "A05": {
   "33,16": {
    "dialog": "D_C09_BUS_LOCKED"
   },
   "62,23": {
    "dialog": "D_C09_AS_MEET2"
   },
   "19,28": {
    "dialog": "D_C09_M2_NOTE_1",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C09_M2"
        }
       },
       {
        "flag": "_dlg:D_C09_M2_NOTE_1"
       }
      ]
     },
     "dialog": "D_C09_DRAFT_NOTE_A05_19_28"
    }
   },
   "41,28": {
    "dialog": "D_C09_M2_NOTE_2",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C09_M2"
        }
       },
       {
        "flag": "_dlg:D_C09_M2_NOTE_2"
       }
      ]
     },
     "dialog": "D_C09_DRAFT_NOTE_A05_41_28"
    }
   },
   "8,26": {
    "dialog": "D_C09_M2_NOTE_3",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C09_M2"
        }
       },
       {
        "flag": "_dlg:D_C09_M2_NOTE_3"
       }
      ]
     },
     "dialog": "D_C09_DRAFT_NOTE_A05_8_26"
    }
   },
   "52,26": {
    "dialog": "D_C09_M2_NOTE_4",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C09_M2"
        }
       },
       {
        "flag": "_dlg:D_C09_M2_NOTE_4"
       }
      ]
     },
     "dialog": "D_C09_DRAFT_NOTE_A05_52_26"
    }
   },
   "30,26": {
    "dialog": "D_C09_M2_NOTE_5",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C09_M2"
        }
       },
       {
        "flag": "_dlg:D_C09_M2_NOTE_5"
       }
      ]
     },
     "dialog": "D_C09_DRAFT_NOTE_A05_30_26"
    }
   }
  },
  "A06": {
   "29,16": {
    "dialog": "D_C09_BUS_LOCKED"
   },
   "10,24": {
    "dialog": "D_C09_S7_CARD",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C09_S7"
        }
       },
       {
        "flag": "_dlg:D_C09_S7_CARD"
       }
      ]
     },
     "dialog": "D_C09_DRAFT_NOTE_A06_10_24"
    }
   },
   "22,28": {
    "dialog": "D_C09_S7_CARD",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C09_S7"
        }
       },
       {
        "flag": "_dlg:D_C09_S7_CARD"
       }
      ]
     },
     "dialog": "D_C09_DRAFT_NOTE_A06_22_28"
    }
   },
   "40,24": {
    "dialog": "D_C09_S7_CARD",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C09_S7"
        }
       },
       {
        "flag": "_dlg:D_C09_S7_CARD"
       }
      ]
     },
     "dialog": "D_C09_DRAFT_NOTE_A06_40_24"
    }
   },
   "52,20": {
    "dialog": "D_C09_S7_CARD",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C09_S7"
        }
       },
       {
        "flag": "_dlg:D_C09_S7_CARD"
       }
      ]
     },
     "dialog": "D_C09_DRAFT_NOTE_A06_52_20"
    }
   },
   "58,12": {
    "dialog": "D_C09_S7_CARD",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C09_S7"
        }
       },
       {
        "flag": "_dlg:D_C09_S7_CARD"
       }
      ]
     },
     "dialog": "D_C09_DRAFT_NOTE_A06_58_12"
    }
   }
  },
  "AD1": {
   "27,28": {
    "dialog": "D_C09_AD_SIGN_REAL"
   },
   "27,21": {
    "dialog": "D_C09_AD_SIGN_RULE"
   },
   "37,15": {
    "dialog": "D_C09_X_HANDLE"
   },
   "23,19": {
    "dialog": "D_C09_X_HANDLE"
   },
   "28,3": {
    "dialog": "D_C09_X_HANDLE"
   },
   "4,2": {
    "dialog": "D_C09_X_HANDLE"
   },
   "12,2": {
    "dialog": "D_C09_X_HANDLE"
   },
   "28,2": {
    "dialog": "D_C09_AD_PHONE_START"
   },
   "23,1": {
    "dialog": "D_C09_AD_PHONE_SIGN"
   },
   "18,13": {
    "dialog": "D_C09_AD_PHONE_CLIP"
   },
   "56,6": {
    "dialog": "D_C09_X_REEL_BLOCK"
   },
   "20,13": {
    "dialog": "D_C09_X_ARROW_VALVE"
   },
   "37,13": {
    "dialog": "D_C09_X_W_POOL"
   },
   "8,18": {
    "dialog": "D_C09_X_W_PUMP"
   },
   "41,18": {
    "dialog": "D_C09_X_W_METER"
   },
   "52,27": {
    "dialog": "D_C09_HIDDEN_AD1"
   }
  },
  "AD2": {
   "26,25": {
    "dialog": "D_C09_X_COUNT_LOCKED"
   },
   "18,29": {
    "dialog": "D_C09_AD_COUNT_SIGN"
   },
   "3,23": {
    "dialog": "D_C09_AD_COUNT_BUCKET"
   },
   "10,33": {
    "dialog": "D_C09_AD_COUNT_MEMO"
   },
   "6,12": {
    "dialog": "D_C09_AD_SIGN_RULE"
   },
   "39,2": {
    "dialog": "D_C09_X_HANDLE"
   },
   "9,2": {
    "dialog": "D_C09_X_HANDLE"
   },
   "17,2": {
    "dialog": "D_C09_X_HANDLE"
   },
   "19,8": {
    "dialog": "D_C09_X_HANDLE"
   },
   "27,2": {
    "dialog": "D_C09_X_HANDLE"
   },
   "41,3": {
    "dialog": "D_C09_X_DOORHANDLE"
   },
   "45,0": {
    "dialog": "D_C09_X_BLUEPRINT"
   },
   "47,7": {
    "dialog": "D_C09_X_BACKDOOR"
   },
   "37,18": {
    "dialog": "D_C09_X_ARROW_EAST"
   },
   "11,13": {
    "dialog": "D_C09_X_W_STAIRS"
   },
   "44,26": {
    "dialog": "D_C09_HIDDEN_AD2"
   }
  },
  "AS1": {
   "0,37": {
    "dialog": "D_C09_SIGN_AS_TABLE"
   },
   "10,37": {
    "dialog": "D_C09_SIGN_AS_RULE"
   },
   "4,19": {
    "dialog": "D_C09_SIGN_AS_TABLE"
   },
   "7,19": {
    "dialog": "D_C09_SIGN_AS_J1"
   },
   "30,23": {
    "dialog": "D_C09_SIGN_AS_TABLE"
   },
   "28,25": {
    "dialog": "D_C09_SIGN_AS_J2"
   },
   "23,1": {
    "dialog": "D_C09_SIGN_AS_TABLE"
   },
   "26,1": {
    "dialog": "D_C09_SIGN_AS_J3"
   },
   "47,2": {
    "dialog": "D_C09_SIGN_AS_J4"
   },
   "47,7": {
    "dialog": "D_C09_SIGN_AS_BELL"
   },
   "49,14": {
    "dialog": "D_C09_S10_FIND",
    "dialog_after": {
     "when": {
      "any": [
       {
        "not": {
         "active": "Q4_C09_S10"
        }
       },
       {
        "flag": "_dlg:D_C09_S10_FIND"
       }
      ]
     },
     "dialog": "D_C09_DRAFT_NOTE_AS1_49_14"
    }
   },
   "54,12": {
    "dialog": "D_C09_AS_VIEW"
   },
   "52,21": {
    "dialog": "D_C09_AS_GATE_LOCK"
   },
   "12,18": {
    "dialog": "D_C09_X_P_STONE"
   },
   "3,17": {
    "dialog": "D_C09_X_P_BAMBOO"
   },
   "11,17": {
    "dialog": "D_C09_X_P_BAMBOO"
   },
   "25,16": {
    "dialog": "D_C09_X_P_WATER"
   },
   "23,26": {
    "dialog": "D_C09_X_P_BIRD"
   },
   "32,26": {
    "dialog": "D_C09_X_P_BIRD"
   },
   "32,16": {
    "dialog": "D_C09_X_P_SUN"
   },
   "32,19": {
    "dialog": "D_C09_X_P_SUN"
   },
   "31,6": {
    "dialog": "D_C09_X_P_BIRD_SUN"
   },
   "21,3": {
    "dialog": "D_C09_X_P_SUN_BIRD"
   },
   "21,6": {
    "dialog": "D_C09_X_P_BIRD_BAMBOO"
   }
  }
 },
 "chests": {
  "A01": {
   "C_A01_P": {
    "joke": "JOKE_C09_1"
   }
  },
  "A04": {
   "C_A04_P": {
    "joke": "JOKE_C09_3"
   }
  },
  "A05": {
   "C_A05_P": {
    "joke": "JOKE_C09_2"
   }
  }
 },
 "pushPuzzles": {},
 "triggers": {
  "A01": [
   {
    "id": "TR_C09_ARRIVE",
    "area": [
     11,
     13,
     3,
     3
    ],
    "dialog": "D_C09_ARRIVE",
    "requires": {
     "not": {
      "flag": "_dlg:D_C09_ARRIVE"
     }
    }
   },
   {
    "id": "TR_C09_ZHE_HAYASHI",
    "area": [
     22,
     9,
     11,
     5
    ],
    "dialog": "D_C09_ZHE_HAYASHI",
    "requires": {
     "not": {
      "flag": "_dlg:D_C09_ZHE_HAYASHI"
     }
    }
   },
   {
    "id": "TR_C09_ZHE_CONFUCIUS",
    "area": [
     37,
     28,
     5,
     8
    ],
    "dialog": "D_C09_ZHE_CONFUCIUS",
    "requires": {
     "not": {
      "flag": "_dlg:D_C09_ZHE_CONFUCIUS"
     }
    }
   }
  ],
  "A02": [
   {
    "id": "TR_C09_ZHE_TREEHOUSE",
    "area": [
     8,
     11,
     8,
     6
    ],
    "dialog": "D_C09_ZHE_TREEHOUSE",
    "requires": {
     "not": {
      "flag": "_dlg:D_C09_ZHE_TREEHOUSE"
     }
    }
   }
  ],
  "A04": [
   {
    "id": "TR_C09_ZHE_SALT",
    "area": [
     8,
     30,
     14,
     4
    ],
    "dialog": "D_C09_ZHE_SALT",
    "requires": {
     "not": {
      "flag": "_dlg:D_C09_ZHE_SALT"
     }
    }
   }
  ],
  "A05": [
   {
    "id": "TR_C09_AS_MEET",
    "area": [
     61,
     24,
     2,
     2
    ],
    "dialog": "D_C09_AS_MEET",
    "requires": {
     "all": [
      {
       "all": [
        {
         "flag": "_dlg:D_C09_ARRIVE"
        },
        {
         "not": {
          "flag": "_dlg:D_C09_AS_MEET"
         }
        }
       ]
      },
      {
       "not": {
        "flag": "_dlg:D_C09_AS_MEET"
       }
      }
     ]
    }
   }
  ],
  "A06": [
   {
    "id": "TR_C09_ZHE_DAM",
    "area": [
     40,
     30,
     12,
     5
    ],
    "dialog": "D_C09_ZHE_DAM",
    "requires": {
     "all": [
      {
       "not": {
        "flag": "_dlg:D_C09_ZHE_DAM"
       }
      },
      {
       "not": {
        "flag": "_dlg:D_C09_ZHE_DAM"
       }
      }
     ]
    }
   }
  ],
  "AI3": [
   {
    "id": "TR_C09_M1_HALL",
    "area": [
     13,
     10,
     6,
     6
    ],
    "dialog": "D_C09_M1_HALL",
    "requires": {
     "all": [
      {
       "all": [
        {
         "active": "Q4_C09_M1"
        },
        {
         "not": {
          "flag": "_dlg:D_C09_M1_HALL"
         }
        }
       ]
      },
      {
       "not": {
        "flag": "_dlg:D_C09_M1_HALL"
       }
      }
     ]
    }
   }
  ],
  "A03": [
   {
    "id": "TR_C09_BOSS_ESCAPE",
    "area": [
     26,
     17,
     3,
     3
    ],
    "dialog": "D_C09_BOSS_ESCAPE",
    "requires": {
     "all": [
      {
       "boss": "b09_chanchan"
      },
      {
       "not": {
        "flag": "_dlg:D_C09_BOSS_ESCAPE"
       }
      }
     ]
    },
    "to": "AI3",
    "tx": 20,
    "ty": 11
   }
  ],
  "AD1": [
   {
    "id": "TR_C09_ZHE_WATER",
    "area": [
     28,
     31,
     4,
     3
    ],
    "dialog": "D_C09_ZHE_WATER",
    "requires": {
     "not": {
      "flag": "_dlg:D_C09_ZHE_WATER"
     }
    }
   },
   {
    "id": "TR_C09_AD_SIGN_RULE_ZHE",
    "area": [
     23,
     19,
     4,
     6
    ],
    "dialog": "D_C09_AD_SIGN_RULE_ZHE",
    "requires": {
     "all": [
      {
       "flag": "_dlg:D_C09_AD_SIGN_RULE"
      },
      {
       "not": {
        "flag": "_dlg:D_C09_AD_SIGN_RULE_ZHE"
       }
      }
     ]
    }
   },
   {
    "id": "TR_C09_AD_ELITE",
    "area": [
     50,
     8,
     6,
     5
    ],
    "dialog": "D_C09_AD_ELITE",
    "requires": {
     "all": [
      {
       "not": {
        "boss": "c09_e_valve"
       }
      },
      {
       "not": {
        "flag": "_dlg:D_C09_AD_ELITE"
       }
      }
     ]
    }
   },
   {
    "id": "TR_C09_AD_ELITE_WIN",
    "area": [
     50,
     8,
     6,
     5
    ],
    "dialog": "D_C09_AD_ELITE_WIN",
    "requires": {
     "all": [
      {
       "boss": "c09_e_valve"
      },
      {
       "not": {
        "flag": "_dlg:D_C09_AD_ELITE_WIN"
       }
      }
     ]
    }
   },
   {
    "id": "TR_C09_AD_PHONE_START",
    "area": [
     22,
     2,
     6,
     3
    ],
    "dialog": "D_C09_AD_PHONE_START",
    "requires": {
     "all": [
      {
       "not": {
        "flag": "PZ_C09_PHONE"
       }
      },
      {
       "not": {
        "flag": "_dlg:D_C09_AD_PHONE_START"
       }
      }
     ]
    }
   }
  ],
  "AD2": [
   {
    "id": "TR_C09_WATER_END",
    "area": [
     43,
     1,
     4,
     9
    ],
    "dialog": "D_C09_WATER_END",
    "requires": {
     "all": [
      {
       "flag": "PZ_C09_C"
      },
      {
       "not": {
        "flag": "_dlg:D_C09_WATER_END"
       }
      }
     ]
    }
   }
  ],
  "AS1": [
   {
    "id": "TR_C09_AS_STORY",
    "area": [
     4,
     35,
     6,
     5
    ],
    "dialog": "D_C09_AS_STORY",
    "requires": {
     "all": [
      {
       "not": {
        "flag": "_dlg:D_C09_AS_STORY"
       }
      },
      {
       "not": {
        "flag": "_dlg:D_C09_AS_STORY"
       }
      }
     ]
    }
   },
   {
    "id": "TR_C09_AS_J1OK",
    "area": [
     13,
     19,
     3,
     5
    ],
    "dialog": "D_C09_AS_J1OK",
    "requires": {
     "not": {
      "flag": "_dlg:D_C09_AS_J1OK"
     }
    }
   },
   {
    "id": "TR_C09_AS_RING_1",
    "area": [
     4,
     10,
     7,
     2
    ],
    "dialog": "D_C09_X_AS_RING",
    "requires": {
     "all": [
      {
       "not": {
        "flag": "_dlg:D_C09_X_AS_RING"
       }
      },
      {
       "not": {
        "flag": "_dlg:D_C09_X_AS_RING"
       }
      }
     ]
    }
   },
   {
    "id": "TR_C09_AS_RING_2",
    "area": [
     22,
     31,
     10,
     3
    ],
    "dialog": "D_C09_X_AS_RING",
    "requires": {
     "all": [
      {
       "not": {
        "flag": "_dlg:D_C09_X_AS_RING"
       }
      },
      {
       "not": {
        "flag": "_dlg:D_C09_X_AS_RING"
       }
      }
     ]
    }
   },
   {
    "id": "TR_C09_AS_RING_3",
    "area": [
     35,
     15,
     6,
     4
    ],
    "dialog": "D_C09_X_AS_RING",
    "requires": {
     "all": [
      {
       "not": {
        "flag": "_dlg:D_C09_X_AS_RING"
       }
      },
      {
       "not": {
        "flag": "_dlg:D_C09_X_AS_RING"
       }
      }
     ]
    }
   },
   {
    "id": "TR_C09_AS_RING_4",
    "area": [
     10,
     1,
     6,
     5
    ],
    "dialog": "D_C09_X_AS_RING",
    "requires": {
     "all": [
      {
       "not": {
        "flag": "_dlg:D_C09_X_AS_RING"
       }
      },
      {
       "not": {
        "flag": "_dlg:D_C09_X_AS_RING"
       }
      }
     ]
    }
   },
   {
    "id": "TR_C09_AS_RING_5",
    "area": [
     14,
     11,
     7,
     2
    ],
    "dialog": "D_C09_X_AS_RING",
    "requires": {
     "all": [
      {
       "not": {
        "flag": "_dlg:D_C09_X_AS_RING"
       }
      },
      {
       "not": {
        "flag": "_dlg:D_C09_X_AS_RING"
       }
      }
     ]
    }
   },
   {
    "id": "TR_C09_AS_LOOP_1",
    "area": [
     4,
     18,
     7,
     3
    ],
    "dialog": "D_C09_AS_LOOP",
    "requires": {
     "all": [
      {
       "all": [
        {
         "flag": "_dlg:D_C09_X_AS_RING"
        },
        {
         "not": {
          "flag": "_dlg:D_C09_AS_LOOP"
         }
        }
       ]
      },
      {
       "not": {
        "flag": "_dlg:D_C09_AS_LOOP"
       }
      }
     ]
    }
   },
   {
    "id": "TR_C09_AS_LOOP_2",
    "area": [
     24,
     18,
     7,
     6
    ],
    "dialog": "D_C09_AS_LOOP",
    "requires": {
     "all": [
      {
       "all": [
        {
         "flag": "_dlg:D_C09_X_AS_RING"
        },
        {
         "not": {
          "flag": "_dlg:D_C09_AS_LOOP"
         }
        }
       ]
      },
      {
       "not": {
        "flag": "_dlg:D_C09_AS_LOOP"
       }
      }
     ]
    }
   },
   {
    "id": "TR_C09_AS_LOOP_3",
    "area": [
     23,
     2,
     7,
     5
    ],
    "dialog": "D_C09_AS_LOOP",
    "requires": {
     "all": [
      {
       "all": [
        {
         "flag": "_dlg:D_C09_X_AS_RING"
        },
        {
         "not": {
          "flag": "_dlg:D_C09_AS_LOOP"
         }
        }
       ]
      },
      {
       "not": {
        "flag": "_dlg:D_C09_AS_LOOP"
       }
      }
     ]
    }
   },
   {
    "id": "TR_C09_AS_TOP",
    "area": [
     45,
     12,
     9,
     3
    ],
    "dialog": "D_C09_AS_TOP",
    "requires": {
     "not": {
      "flag": "_dlg:D_C09_AS_TOP"
     }
    }
   }
  ]
 }
};
window.DIALOGS_PLACEHOLDER_CH09 = [];
