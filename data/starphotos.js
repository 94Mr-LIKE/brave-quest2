/*
 * 勇者大冒險II v0.7.7 — 星空照片畫面（V3「宇宙旅行：由近到遠」，老闆 2026-12-20 選定）資料
 *  - entries：天文館 TI2 地標台詞 id → 照片組（台詞說完後打開，見 game.js readNote、ui/starphotos.js）
 *  - sets.<組>.legs：航線的兩段；items 依「大約由近到遠」排列（畫面稿 v3 的順序；距離數字還沒逐張對官方頁，所以不寫距離）
 *  - items[]：id＝圖檔 assets/starphotos/<id>.webp；name 名稱；text 阿咕說的一句話（四年級看得懂）；leg 屬於哪一段；
 *             credit＝官方頁上的標示文字（原文，不可改）；lic 授權；page 官方頁網址文字（只顯示、不做連結，遊戲不連外）
 *  出處：成品匣 v076_星空照片畫面\照片清單與授權.md（查詢日期 2026-12-20）；太陽那張的標示照 NASA 官方資料改為 NASA/GSFC/SDO。
 *  不寫任何存檔 key。
 */
window.STAR_PHOTOS = {
 "dir": "assets/starphotos/",
 "entries": {
  "D_C01_AUTO_NOTE_TI2_14_8": "projector",
  "D_C01_AUTO_NOTE_TI2_24_6": "telescope"
 },
 "sets": {
  "projector": {
   "title": "星象投影機：銀河系裡和銀河系外",
   "other": "telescope",
   "other_hint": "想看行星？去看天文望遠鏡模型",
   "legs": [
    {
     "key": "in",
     "name": "銀河系裡"
    },
    {
     "key": "out",
     "name": "銀河系外"
    }
   ],
   "items": [
    {
     "id": "eso0932a",
     "leg": "in",
     "name": "銀河（從地球看）",
     "text": "晚上天空那條白白的光帶，就是我們住的銀河系，裡面有好多好多星星。",
     "credit": "ESO/S. Brunier",
     "lic": "CC BY 4.0",
     "page": "eso.org/public/images/eso0932a/"
    },
    {
     "id": "noao-m45",
     "leg": "in",
     "name": "昴宿星團（七姊妹）",
     "text": "一群藍藍的年輕星星住在一起，晴朗的晚上用眼睛就看得到。",
     "credit": "NOIRLab/NSF/AURA/T.A. Rector (University of Alaska Anchorage), R. Cool (University of Arizona) and WIYN",
     "lic": "CC BY 4.0",
     "page": "noirlab.edu/public/images/noao-m45/"
    },
    {
     "id": "noao0307a",
     "leg": "in",
     "name": "螺旋星雲",
     "text": "老星星把外衣吹出去，看起來像一隻大眼睛，離我們大約 650 光年。",
     "credit": "NASA, NOAO, ESA, the Hubble Helix Nebula Team, M. Meixner (STScI), and T.A. Rector (University of Alaska Anchorage/NSF NOIRLab)",
     "lic": "CC BY 4.0",
     "page": "noirlab.edu/public/images/noao0307a/"
    },
    {
     "id": "eso0202a",
     "leg": "in",
     "name": "馬頭星雲",
     "text": "黑黑的雲長得像一顆馬頭，離我們大約 1300 光年。",
     "credit": "ESO",
     "lic": "CC BY 4.0",
     "page": "eso.org/public/images/eso0202a/"
    },
    {
     "id": "heic0601a",
     "leg": "in",
     "name": "獵戶座大星雲",
     "text": "這是星星的育嬰室，這張照片裡有超過 3000 顆星星。",
     "credit": "NASA, ESA, M. Robberto (Space Telescope Science Institute/ESA) and the Hubble Space Telescope Orion Treasury Project Team",
     "lic": "CC BY 4.0",
     "page": "esahubble.org/images/heic0601a/"
    },
    {
     "id": "heic0515a",
     "leg": "in",
     "name": "蟹狀星雲",
     "text": "很久以前一顆大星星爆炸了，留下這團彩色的雲。",
     "credit": "NASA, ESA and Allison Loll/Jeff Hester (Arizona State University). Acknowledgement: Davide De Martin (ESA/Hubble)",
     "lic": "CC BY 4.0",
     "page": "esahubble.org/images/heic0515a/"
    },
    {
     "id": "heic1501a",
     "leg": "in",
     "name": "創生之柱（老鷹星雲）",
     "text": "這幾根像柱子的雲裡面，正有新的星星在出生。",
     "credit": "NASA, ESA/Hubble and the Hubble Heritage Team",
     "lic": "CC BY 4.0",
     "page": "esahubble.org/images/heic1501a/"
    },
    {
     "id": "weic2205a",
     "leg": "in",
     "name": "船底座星雲「宇宙懸崖」",
     "text": "韋伯望遠鏡拍的雲像高山懸崖，裡面有新星星正在出生。",
     "credit": "NASA, ESA, CSA, and STScI",
     "lic": "CC BY 4.0",
     "page": "esawebb.org/images/weic2205a/"
    },
    {
     "id": "noao0001a",
     "leg": "out",
     "name": "仙女座星系",
     "text": "銀河系的鄰居，一個好大的漩渦星系，旁邊還有兩個小星系。",
     "credit": "Bill Schoening, Vanessa Harvey/REU program/NOIRLab/NSF/AURA",
     "lic": "CC BY 4.0",
     "page": "noirlab.edu/public/images/noao0001a/"
    },
    {
     "id": "opo0328a",
     "leg": "out",
     "name": "草帽星系",
     "text": "從側面看過去像一頂大草帽，中間有一圈黑黑的塵埃。",
     "credit": "NASA/ESA and The Hubble Heritage Team (STScI/AURA)",
     "lic": "CC BY 4.0",
     "page": "esahubble.org/images/opo0328a/"
    },
    {
     "id": "heic0506a",
     "leg": "out",
     "name": "渦狀星系 M51",
     "text": "像旋轉樓梯一樣的漩渦星系，旁邊還拉著一個小星系。",
     "credit": "NASA, ESA, S. Beckwith (STScI), and The Hubble Heritage Team (STScI/AURA)",
     "lic": "CC BY 4.0",
     "page": "esahubble.org/images/heic0506a/"
    },
    {
     "id": "eso1907a",
     "leg": "out",
     "name": "M87 黑洞",
     "text": "人類拍到的第一張黑洞照片，中間黑黑的是黑洞的影子。",
     "credit": "EHT Collaboration",
     "lic": "CC BY 4.0",
     "page": "eso.org/public/images/eso1907a/"
    },
    {
     "id": "weic2208a",
     "leg": "out",
     "name": "史蒂芬五重奏",
     "text": "五個星系擠在一起，有幾個正在互相拉來拉去。",
     "credit": "NASA, ESA, CSA, and STScI",
     "lic": "CC BY 4.0",
     "page": "esawebb.org/images/weic2208a/"
    },
    {
     "id": "weic2211a",
     "leg": "out",
     "name": "車輪星系",
     "text": "大約 4 億年前兩個星系撞在一起，撞出像車輪的樣子。",
     "credit": "NASA, ESA, CSA, STScI",
     "lic": "CC BY 4.0",
     "page": "esawebb.org/images/weic2211a/"
    },
    {
     "id": "heic0406a",
     "leg": "out",
     "name": "哈伯超深空",
     "text": "照片裡每一個小亮點，幾乎都是一整個星系！",
     "credit": "NASA, ESA, and S. Beckwith (STScI) and the HUDF Team",
     "lic": "CC BY 4.0",
     "page": "esahubble.org/images/heic0406a/"
    }
   ]
  },
  "telescope": {
   "title": "天文望遠鏡模型：太陽系和有名的星星",
   "other": "projector",
   "other_hint": "想看星系？去看星象投影機",
   "legs": [
    {
     "key": "solar",
     "name": "太陽系"
    },
    {
     "key": "star",
     "name": "有名的星星"
    }
   ],
   "items": [
    {
     "id": "PIA15160",
     "leg": "solar",
     "name": "水星",
     "text": "離太陽最近的行星，表面坑坑洞洞，都是隕石撞出來的。",
     "credit": "NASA/Johns Hopkins University Applied Physics Laboratory/Carnegie Institution of Washington",
     "lic": "NASA 影像（美國沒有著作權，註明 NASA 為來源）",
     "page": "images.nasa.gov/details/PIA15160"
    },
    {
     "id": "PIA23791",
     "leg": "solar",
     "name": "金星",
     "text": "金星和地球差不多大，整顆被厚厚的雲包住。",
     "credit": "NASA/JPL-Caltech",
     "lic": "NASA 影像（美國沒有著作權，註明 NASA 為來源）",
     "page": "images.nasa.gov/details/PIA23791"
    },
    {
     "id": "as17-148-22727",
     "leg": "solar",
     "name": "地球「藍色彈珠」",
     "text": "1972 年太空人飛往月球時拍的地球，像一顆藍色彈珠。",
     "credit": "NASA",
     "lic": "NASA 影像（美國沒有著作權，註明 NASA 為來源）",
     "page": "images.nasa.gov/details/as17-148-22727"
    },
    {
     "id": "opo0124a",
     "leg": "solar",
     "name": "火星",
     "text": "紅紅的火星，哈伯望遠鏡趁它離地球很近時拍下來。",
     "credit": "NASA/ESA and The Hubble Heritage Team (STScI/AURA)",
     "lic": "CC BY 4.0",
     "page": "esahubble.org/images/opo0124a/"
    },
    {
     "id": "heic1914a",
     "leg": "solar",
     "name": "木星",
     "text": "太陽系最大的行星，紅色大圓點是一個超大的風暴。",
     "credit": "NASA, ESA, A. Simon (Goddard Space Flight Center), and M.H. Wong (University of California, Berkeley)",
     "lic": "CC BY 4.0",
     "page": "esahubble.org/images/heic1914a/"
    },
    {
     "id": "PIA06193",
     "leg": "solar",
     "name": "土星",
     "text": "土星有一圈好漂亮的環，這是卡西尼號拍的。",
     "credit": "NASA/JPL/Space Science Institute",
     "lic": "NASA 影像（美國沒有著作權，註明 NASA 為來源）",
     "page": "images.nasa.gov/details/PIA06193"
    },
    {
     "id": "weic2310a",
     "leg": "solar",
     "name": "天王星",
     "text": "韋伯望遠鏡拍的天王星，身邊有一圈一圈細細的環。",
     "credit": "NASA, ESA, CSA, STScI, J. DePasquale (STScI)",
     "lic": "CC BY 4.0",
     "page": "esawebb.org/images/weic2310a/"
    },
    {
     "id": "PIA01492",
     "leg": "solar",
     "name": "海王星",
     "text": "離太陽最遠的行星，藍藍的，航海家 2 號飛過去時拍的。",
     "credit": "NASA/JPL",
     "lic": "NASA 影像（美國沒有著作權，註明 NASA 為來源）",
     "page": "images.nasa.gov/details/PIA01492"
    },
    {
     "id": "PIA19857",
     "leg": "solar",
     "name": "冥王星（矮行星）",
     "text": "新視野號拍的，有一塊像愛心的白色地方。它現在叫「矮行星」。",
     "credit": "NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",
     "lic": "NASA 影像（美國沒有著作權，註明 NASA 為來源）",
     "page": "images.nasa.gov/details/PIA19857"
    },
    {
     "id": "GSFC_20171208_Archive_e001770",
     "leg": "star",
     "name": "太陽",
     "text": "離我們最近的恆星，這時它正噴出一大團熱熱的氣。",
     "credit": "NASA/GSFC/SDO",
     "lic": "NASA 影像（美國沒有著作權，註明 NASA 為來源）",
     "page": "images.nasa.gov/details/GSFC_20171208_Archive_e001770"
    },
    {
     "id": "potw1343a",
     "leg": "star",
     "name": "比鄰星",
     "text": "除了太陽以外，離我們最近的星星，大約 4 光年多。",
     "credit": "ESA/Hubble & NASA",
     "lic": "CC BY 4.0",
     "page": "esahubble.org/images/potw1343a/"
    },
    {
     "id": "heic0516a",
     "leg": "star",
     "name": "天狼星 A 和 B",
     "text": "夜空最亮的星星，旁邊小小的點是它的伙伴，離我們約 8.6 光年。",
     "credit": "NASA, ESA, H. Bond (STScI), and M. Barstow (University of Leicester)",
     "lic": "CC BY 4.0",
     "page": "esahubble.org/images/heic0516a/"
    },
    {
     "id": "eso1726a",
     "leg": "star",
     "name": "心宿二",
     "text": "天蠍座的紅色心臟，這是太陽以外看得最清楚的星星表面。",
     "credit": "ESO/K. Ohnaka",
     "lic": "CC BY 4.0",
     "page": "eso.org/public/images/eso1726a/"
    },
    {
     "id": "potw1726a",
     "leg": "star",
     "name": "參宿四",
     "text": "獵戶座的紅色大星星，寬度大約是太陽的 1400 倍。",
     "credit": "ALMA (ESO/NAOJ/NRAO)/E. O’Gorman/P. Kervella",
     "lic": "CC BY 4.0",
     "page": "eso.org/public/images/potw1726a/"
    },
    {
     "id": "potw1208a",
     "leg": "star",
     "name": "海山二",
     "text": "一顆很重的星星噴出兩團雲，以後可能會大爆炸。",
     "credit": "ESA/Hubble & NASA",
     "lic": "CC BY 4.0",
     "page": "esahubble.org/images/potw1208a/"
    }
   ]
  }
 }
};
