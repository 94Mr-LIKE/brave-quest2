/* 由 tools/build_art.py 自動產生（三年級版），勇者大冒險II 手動整理：
 * 第三批（2026-10-19）：四年級的 8 方向圖接上——主角 hero_novice（女，heroF_novice.png）、heroM_novice（男），每格 64×80、8 列
 *   （down, downleft, left, upleft, up, upright, right, downright；腳底對齊每格底部中央）；NPC 14 張（64×80、8 列，3 格目前都是站姿）；
 *   阿咕 pet_agu／npc_agu（npc_agu.png，每格 48×48、8 列）；怪物戰鬥圖 mon_*（256×256）、頭目 boss_dudu（448×448）——
 *   地圖上的怪物圖還沒交，先用戰鬥圖縮小（mapH：小怪 64px、頭目 120px）。
 * v0.6.5（2026-12-12）：一轉 13 職業（含盜賊 thief）男女 26 張換成四年級 8 方向走路圖（定稿_一轉_v2），每格 64×80、8 列，列序同上；
 *   沒有圖的職業由 engine/assets.js heroKey 退回見習圖。
 * v0.6.7（2026-12-12）：二轉 10 職業、三轉 4 職業男女 28 張 8 方向走路圖（定稿_二轉、定稿_三轉），格式同一轉；勇者 id 是 hero，所以檔名是 hero_hero／heroM_hero。寶箱、招牌、道具圖示沿用。
 * 美術：GPT 繪製＋程式後製。 */
window.SPRITES = {
 "hero_novice": {
  "file": "assets/chars/heroF_novice.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "hero_swordsman": {
  "file": "assets/chars/hero_swordsman.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "hero_mage": {
  "file": "assets/chars/hero_mage.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "hero_archer": {
  "file": "assets/chars/hero_archer.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "hero_bard": {
  "file": "assets/chars/hero_bard.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "hero_priest": {
  "file": "assets/chars/hero_priest.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "heroM_novice": {
  "file": "assets/chars/heroM_novice.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "heroM_swordsman": {
  "file": "assets/chars/heroM_swordsman.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "heroM_mage": {
  "file": "assets/chars/heroM_mage.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "heroM_archer": {
  "file": "assets/chars/heroM_archer.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "heroM_bard": {
  "file": "assets/chars/heroM_bard.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "heroM_priest": {
  "file": "assets/chars/heroM_priest.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "chest_closed": {
  "file": "assets/ui/chest_closed.png",
  "type": "single",
  "frameW": 45,
  "frameH": 44
 },
 "chest_open": {
  "file": "assets/ui/chest_open.png",
  "type": "single",
  "frameW": 38,
  "frameH": 44
 },
 "sign_weapon": {
  "file": "assets/ui/sign_weapon.png",
  "type": "single",
  "frameW": 39,
  "frameH": 44
 },
 "sign_armor": {
  "file": "assets/ui/sign_armor.png",
  "type": "single",
  "frameW": 39,
  "frameH": 44
 },
 "sign_item": {
  "file": "assets/ui/sign_item.png",
  "type": "single",
  "frameW": 40,
  "frameH": 44
 },
 "sign_inn": {
  "file": "assets/ui/sign_inn.png",
  "type": "single",
  "frameW": 40,
  "frameH": 44
 },
 "sign_general": {
  "file": "assets/ui/sign_general.png",
  "type": "single",
  "frameW": 40,
  "frameH": 44
 },
 "item_herb": {
  "file": "assets/items/item_herb.png",
  "type": "icon",
  "frameW": 29,
  "frameH": 32
 },
 "item_riceball": {
  "file": "assets/items/item_riceball.png",
  "type": "icon",
  "frameW": 37,
  "frameH": 32
 },
 "item_card_remove": {
  "file": "assets/items/item_card_remove.png",
  "type": "icon",
  "frameW": 26,
  "frameH": 32
 },
 "item_card_guide": {
  "file": "assets/items/item_card_guide.png",
  "type": "icon",
  "frameW": 25,
  "frameH": 32
 },
 "item_wood_sword": {
  "file": "assets/items/item_wood_sword.png",
  "type": "icon",
  "frameW": 31,
  "frameH": 32
 },
 "item_iron_sword": {
  "file": "assets/items/item_iron_sword.png",
  "type": "icon",
  "frameW": 32,
  "frameH": 32
 },
 "item_staff": {
  "file": "assets/items/item_staff.png",
  "type": "icon",
  "frameW": 30,
  "frameH": 32
 },
 "item_bow": {
  "file": "assets/items/item_bow.png",
  "type": "icon",
  "frameW": 30,
  "frameH": 32
 },
 "item_harp": {
  "file": "assets/items/item_harp.png",
  "type": "icon",
  "frameW": 31,
  "frameH": 32
 },
 "item_rod": {
  "file": "assets/items/item_rod.png",
  "type": "icon",
  "frameW": 29,
  "frameH": 32
 },
 "item_leather": {
  "file": "assets/items/item_leather.png",
  "type": "icon",
  "frameW": 31,
  "frameH": 32
 },
 "item_robe": {
  "file": "assets/items/item_robe.png",
  "type": "icon",
  "frameW": 33,
  "frameH": 32
 },
 "hero_fighter": {
  "file": "assets/chars/hero_fighter.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "heroM_fighter": {
  "file": "assets/chars/heroM_fighter.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "hero_dancer": {
  "file": "assets/chars/hero_dancer.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "heroM_dancer": {
  "file": "assets/chars/heroM_dancer.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "hero_sailor": {
  "file": "assets/chars/hero_sailor.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "heroM_sailor": {
  "file": "assets/chars/heroM_sailor.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "hero_shepherd": {
  "file": "assets/chars/hero_shepherd.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "heroM_shepherd": {
  "file": "assets/chars/heroM_shepherd.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "hero_jester": {
  "file": "assets/chars/hero_jester.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "heroM_jester": {
  "file": "assets/chars/heroM_jester.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "hero_tamer": {
  "file": "assets/chars/hero_tamer.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "heroM_tamer": {
  "file": "assets/chars/heroM_tamer.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "hero_merchant": {
  "file": "assets/chars/hero_merchant.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "heroM_merchant": {
  "file": "assets/chars/heroM_merchant.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "hero_thief": {
  "file": "assets/chars/hero_thief.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "heroM_thief": {
  "file": "assets/chars/heroM_thief.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "hero_battlemaster": {
  "file": "assets/chars/hero_battlemaster.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "heroM_battlemaster": {
  "file": "assets/chars/heroM_battlemaster.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "hero_magicknight": {
  "file": "assets/chars/hero_magicknight.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "heroM_magicknight": {
  "file": "assets/chars/heroM_magicknight.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "hero_sage": {
  "file": "assets/chars/hero_sage.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "heroM_sage": {
  "file": "assets/chars/heroM_sage.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "hero_paladin": {
  "file": "assets/chars/hero_paladin.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "heroM_paladin": {
  "file": "assets/chars/heroM_paladin.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "hero_superstar": {
  "file": "assets/chars/hero_superstar.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "heroM_superstar": {
  "file": "assets/chars/heroM_superstar.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "hero_hunter": {
  "file": "assets/chars/hero_hunter.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "heroM_hunter": {
  "file": "assets/chars/heroM_hunter.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "hero_pirate": {
  "file": "assets/chars/hero_pirate.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "heroM_pirate": {
  "file": "assets/chars/heroM_pirate.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "hero_ranger": {
  "file": "assets/chars/hero_ranger.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "heroM_ranger": {
  "file": "assets/chars/heroM_ranger.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "hero_rogue": {
  "file": "assets/chars/hero_rogue.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "heroM_rogue": {
  "file": "assets/chars/heroM_rogue.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "hero_trickster": {
  "file": "assets/chars/hero_trickster.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "heroM_trickster": {
  "file": "assets/chars/heroM_trickster.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "hero_godhand": {
  "file": "assets/chars/hero_godhand.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "heroM_godhand": {
  "file": "assets/chars/heroM_godhand.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "hero_thundersage": {
  "file": "assets/chars/hero_thundersage.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "heroM_thundersage": {
  "file": "assets/chars/heroM_thundersage.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "hero_hero": {
  "file": "assets/chars/hero_hero.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "heroM_hero": {
  "file": "assets/chars/heroM_hero.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "hero_phantom": {
  "file": "assets/chars/hero_phantom.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "heroM_phantom": {
  "file": "assets/chars/heroM_phantom.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "item_steel_sword": {
  "file": "assets/items/item_steel_sword.png",
  "type": "icon",
  "frameW": 30,
  "frameH": 32
 },
 "item_cloak": {
  "file": "assets/items/item_cloak.png",
  "type": "icon",
  "frameW": 29,
  "frameH": 32
 },
 "item_heavy_armor": {
  "file": "assets/items/item_heavy_armor.png",
  "type": "icon",
  "frameW": 33,
  "frameH": 32
 },
 "item_light_armor": {
  "file": "assets/items/item_light_armor.png",
  "type": "icon",
  "frameW": 27,
  "frameH": 32
 },
 "item_anchor_axe": {
  "file": "assets/items/item_anchor_axe.png",
  "type": "icon",
  "frameW": 28,
  "frameH": 32
 },
 "item_gloves": {
  "file": "assets/items/item_gloves.png",
  "type": "icon",
  "frameW": 31,
  "frameH": 32
 },
 "item_whip": {
  "file": "assets/items/item_whip.png",
  "type": "icon",
  "frameW": 32,
  "frameH": 32
 },
 "item_ribbon_fan": {
  "file": "assets/items/item_ribbon_fan.png",
  "type": "icon",
  "frameW": 35,
  "frameH": 32
 },
 "item_clapper": {
  "file": "assets/items/item_clapper.png",
  "type": "icon",
  "frameW": 37,
  "frameH": 32
 },
 "item_tamer_whip": {
  "file": "assets/items/item_tamer_whip.png",
  "type": "icon",
  "frameW": 38,
  "frameH": 32
 },
 "item_abacus_dagger": {
  "file": "assets/items/item_abacus_dagger.png",
  "type": "icon",
  "frameW": 31,
  "frameH": 32
 },
 "item_amulet": {
  "file": "assets/items/item_amulet.png",
  "type": "icon",
  "frameW": 32,
  "frameH": 32
 },
 "pet_agu": {
  "file": "assets/npcs/npc_agu.png",
  "type": "walk",
  "frameW": 48,
  "frameH": 48,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "npc_agu": {
  "file": "assets/npcs/npc_agu.png",
  "type": "walk",
  "frameW": 48,
  "frameH": 48,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "npc_sage": {
  "file": "assets/npcs/npc_sage_c01.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "npc_kaito": {
  "file": "assets/npcs/npc_kaito_c01.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "npc_volunteer": {
  "file": "assets/npcs/npc_volunteer.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "npc_grandpa": {
  "file": "assets/npcs/npc_grandpa_c01.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "npc_guide": {
  "file": "assets/npcs/npc_guide.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "npc_ranger": {
  "file": "assets/npcs/npc_ranger.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "npc_desk": {
  "file": "assets/npcs/npc_desk_c01.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "npc_director": {
  "file": "assets/npcs/npc_director_c01.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "npc_classmate": {
  "file": "assets/npcs/npc_classmate.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "npc_mrt_staff": {
  "file": "assets/npcs/npc_mrt_staff_c01.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "npc_shop": {
  "file": "assets/npcs/npc_shop_c01.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "npc_inn": {
  "file": "assets/npcs/npc_inn_c01.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "npc_traveler": {
  "file": "assets/npcs/npc_traveler_c01.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "npc_stall": {
  "file": "assets/npcs/npc_stall.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "mon_strap": {
  "file": "assets/monsters/mon_strap.png",
  "type": "single",
  "battle_sheet": {"file": "assets/monsters/mon_strap_battle.png", "cols": 8, "idle": 4, "attack": 8},
  "map_sheet": {"file": "assets/monsters/mon_strap_map4x4.png", "frameW": 80, "frameH": 80, "cols": 4, "rows": ["down", "left", "right", "up"], "shadow": false},
  "frameW": 256,
  "frameH": 256,
  "mapH": 64
 },
 "mon_compass": {
  "file": "assets/monsters/mon_compass.png",
  "type": "single",
  "frameW": 256,
  "frameH": 256,
  "mapH": 64,
  "battle_sheet": {
   "file": "assets/monsters/mon_compass_battle.png",
   "cols": 8,
   "idle": 4,
   "attack": 8
  },
  "map_sheet": {
   "file": "assets/monsters/mon_compass_map4x4.png",
   "frameW": 80,
   "frameH": 80,
   "cols": 4,
   "rows": [
    "down",
    "left",
    "right",
    "up"
   ],
   "shadow": false
  }
 },
 "mon_bookworm": {
  "file": "assets/monsters/mon_bookworm.png",
  "type": "single",
  "battle_sheet": {"file": "assets/monsters/mon_bookworm_battle.png", "cols": 8, "idle": 4, "attack": 8},
  "map_sheet": {"file": "assets/monsters/mon_bookworm_map4x4.png", "frameW": 80, "frameH": 80, "cols": 4, "rows": ["down", "left", "right", "up"], "shadow": false},
  "frameW": 256,
  "frameH": 256,
  "mapH": 64
 },
 "mon_sparrow": {
  "file": "assets/monsters/mon_sparrow.png",
  "type": "single",
  "frameW": 256,
  "frameH": 256,
  "mapH": 64,
  "battle_sheet": {
   "file": "assets/monsters/mon_sparrow_battle.png",
   "cols": 8,
   "idle": 4,
   "attack": 8
  },
  "map_sheet": {
   "file": "assets/monsters/mon_sparrow_map4x4.png",
   "frameW": 80,
   "frameH": 80,
   "cols": 4,
   "rows": [
    "down",
    "left",
    "right",
    "up"
   ],
   "shadow": false
  }
 },
 "mon_steam": {
  "file": "assets/monsters/mon_steam.png",
  "type": "single",
  "frameW": 256,
  "frameH": 256,
  "mapH": 64,
  "battle_sheet": {
   "file": "assets/monsters/mon_steam_battle.png",
   "cols": 8,
   "idle": 4,
   "attack": 8
  },
  "map_sheet": {
   "file": "assets/monsters/mon_steam_map4x4.png",
   "frameW": 80,
   "frameH": 80,
   "cols": 4,
   "rows": [
    "down",
    "left",
    "right",
    "up"
   ],
   "shadow": false
  }
 },
 "boss_dudu": {
  "file": "assets/monsters/boss_dudu.png",
  "type": "single",
  "battle_sheet": {"file": "assets/monsters/boss_dudu_battle.png", "cols": 8, "idle": 4, "attack": 8},
  "map_sheet": {"file": "assets/monsters/boss_dudu_map4x4.png", "frameW": 128, "frameH": 128, "cols": 4, "rows": ["down", "left", "right", "up"], "shadow": false},
  "frameW": 448,
  "frameH": 448,
  "mapH": 120
 },
 "mon_clockbug": {"file": "assets/monsters/mon_clockbug.png", "type": "single", "frameW": 256, "frameH": 256, "mapH": 64, "battle_sheet": {"file": "assets/monsters/mon_clockbug_battle.png", "cols": 8, "idle": 4, "attack": 8}, "map_sheet": {"file": "assets/monsters/mon_clockbug_map4x4.png", "frameW": 80, "frameH": 80, "cols": 4, "rows": ["down", "left", "right", "up"], "shadow": false}},
 "boss_b01_bengbeng": {
  "file": "assets/monsters/boss_b01_bengbeng.png",
  "type": "single",
  "frameW": 512,
  "frameH": 512,
  "mapH": 120,
  "battle_sheet": {
   "file": "assets/monsters/boss_b01_bengbeng_battle.png",
   "cols": 8,
   "idle": 4,
   "attack": 8
  },
  "map_sheet": {
   "file": "assets/monsters/boss_b01_bengbeng_map4x4.png",
   "frameW": 128,
   "frameH": 128,
   "cols": 4,
   "rows": [
    "down",
    "left",
    "right",
    "up"
   ],
   "shadow": false
  }
 },
 "boss_b01_appraiser": {
  "file": "assets/monsters/boss_b01_appraiser.png",
  "type": "single",
  "frameW": 448,
  "frameH": 448,
  "mapH": 80,
  "battle_sheet": {
   "file": "assets/monsters/boss_b01_appraiser_battle.png",
   "cols": 8,
   "idle": 4,
   "attack": 8
  },
  "map_sheet": {
   "file": "assets/monsters/boss_b01_appraiser_map4x4.png",
   "frameW": 64,
   "frameH": 80,
   "cols": 4,
   "rows": [
    "down",
    "left",
    "right",
    "up"
   ],
   "shadow": false
  }
 },
 // v0.7.4 第 3 批：第 2 章 9 隻怪物戰鬥圖（沒有 map_sheet：地圖上用單張待機圖縮到 mapH）
 "mon_c02_lantern_bug": {"file": "assets/monsters/mon_c02_lantern_bug.png", "type": "single", "frameW": 256, "frameH": 256, "mapH": 64, "battle_sheet": {"file": "assets/monsters/mon_c02_lantern_bug_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "mon_c02_seabreeze": {"float": true, "file": "assets/monsters/mon_c02_seabreeze.png", "type": "single", "frameW": 256, "frameH": 256, "mapH": 64, "battle_sheet": {"file": "assets/monsters/mon_c02_seabreeze_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "mon_c02_clay_compass": {"file": "assets/monsters/mon_c02_clay_compass.png", "type": "single", "frameW": 256, "frameH": 256, "mapH": 64, "battle_sheet": {"file": "assets/monsters/mon_c02_clay_compass_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "mon_c02_fog_steam": {"float": true, "file": "assets/monsters/mon_c02_fog_steam.png", "type": "single", "frameW": 256, "frameH": 256, "mapH": 64, "battle_sheet": {"file": "assets/monsters/mon_c02_fog_steam_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "mon_c02_coal_bug": {"file": "assets/monsters/mon_c02_coal_bug.png", "type": "single", "frameW": 256, "frameH": 256, "mapH": 64, "battle_sheet": {"file": "assets/monsters/mon_c02_coal_bug_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "mon_c02_e_drill": {"file": "assets/monsters/mon_c02_e_drill.png", "type": "single", "frameW": 320, "frameH": 320, "mapH": 96, "battle_sheet": {"file": "assets/monsters/mon_c02_e_drill_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "boss_c02_mb_blower": {"file": "assets/monsters/boss_c02_mb_blower.png", "type": "single", "frameW": 448, "frameH": 448, "mapH": 120, "battle_sheet": {"file": "assets/monsters/boss_c02_mb_blower_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "boss_b02_lanternmaster": {"file": "assets/monsters/boss_b02_lanternmaster.png", "type": "single", "frameW": 448, "frameH": 448, "mapH": 108, "battle_sheet": {"file": "assets/monsters/boss_b02_lanternmaster_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "boss_b02_piaopiao": {"float": true, "file": "assets/monsters/boss_b02_piaopiao.png", "type": "single", "frameW": 512, "frameH": 512, "mapH": 120, "battle_sheet": {"file": "assets/monsters/boss_b02_piaopiao_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "mon_c03_buoy": {"file": "assets/monsters/mon_c03_buoy.png", "type": "single", "frameW": 256, "frameH": 256, "mapH": 64, "battle_sheet": {"file": "assets/monsters/mon_c03_buoy_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "mon_c03_umbrella": {"file": "assets/monsters/mon_c03_umbrella.png", "type": "single", "frameW": 256, "frameH": 256, "mapH": 64, "battle_sheet": {"file": "assets/monsters/mon_c03_umbrella_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "mon_c03_e_pump": {"file": "assets/monsters/mon_c03_e_pump.png", "type": "single", "frameW": 320, "frameH": 320, "mapH": 96, "battle_sheet": {"file": "assets/monsters/mon_c03_e_pump_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "boss_c03_kala": {"file": "assets/monsters/boss_c03_kala.png", "type": "single", "frameW": 448, "frameH": 448, "mapH": 120, "battle_sheet": {"file": "assets/monsters/boss_c03_kala_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "mon_c03_mooring": {"file": "assets/monsters/mon_c03_mooring.png", "type": "single", "frameW": 256, "frameH": 256, "mapH": 64, "battle_sheet": {"file": "assets/monsters/mon_c03_mooring_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "mon_c03_seaweed": {"file": "assets/monsters/mon_c03_seaweed.png", "type": "single", "frameW": 256, "frameH": 256, "mapH": 64, "battle_sheet": {"file": "assets/monsters/mon_c03_seaweed_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "mon_c03_shadow": {"float": true, "file": "assets/monsters/mon_c03_shadow.png", "type": "single", "frameW": 256, "frameH": 256, "mapH": 64, "battle_sheet": {"file": "assets/monsters/mon_c03_shadow_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "boss_b03_keeper": {"file": "assets/monsters/boss_b03_keeper.png", "type": "single", "frameW": 448, "frameH": 448, "mapH": 112, "battle_sheet": {"file": "assets/monsters/boss_b03_keeper_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "boss_b03_shanshan": {"file": "assets/monsters/boss_b03_shanshan.png", "type": "single", "frameW": 512, "frameH": 512, "mapH": 120, "battle_sheet": {"file": "assets/monsters/boss_b03_shanshan_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "mon_c04_sawdust": {"file": "assets/monsters/mon_c04_sawdust.png", "type": "single", "frameW": 256, "frameH": 256, "mapH": 64, "battle_sheet": {"file": "assets/monsters/mon_c04_sawdust_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "mon_c04_northwind": {"float": true, "file": "assets/monsters/mon_c04_northwind.png", "type": "single", "frameW": 256, "frameH": 256, "mapH": 64, "battle_sheet": {"file": "assets/monsters/mon_c04_northwind_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "mon_c04_drizzle": {"float": true, "file": "assets/monsters/mon_c04_drizzle.png", "type": "single", "frameW": 256, "frameH": 256, "mapH": 64, "battle_sheet": {"file": "assets/monsters/mon_c04_drizzle_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "mon_c04_onsen_egg": {"file": "assets/monsters/mon_c04_onsen_egg.png", "type": "single", "frameW": 256, "frameH": 256, "mapH": 64, "battle_sheet": {"file": "assets/monsters/mon_c04_onsen_egg_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "mon_c04_lantern": {"float": true, "file": "assets/monsters/mon_c04_lantern.png", "type": "single", "frameW": 256, "frameH": 256, "mapH": 64, "battle_sheet": {"file": "assets/monsters/mon_c04_lantern_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "mon_c04_e_trolley": {"float": true, "file": "assets/monsters/mon_c04_e_trolley.png", "type": "single", "frameW": 320, "frameH": 320, "mapH": 96, "battle_sheet": {"file": "assets/monsters/mon_c04_e_trolley_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "boss_c04_tick": {"file": "assets/monsters/boss_c04_tick.png", "type": "single", "frameW": 448, "frameH": 448, "mapH": 120, "battle_sheet": {"file": "assets/monsters/boss_c04_tick_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "boss_b04_xiaosheng": {"file": "assets/monsters/boss_b04_xiaosheng.png", "type": "single", "frameW": 448, "frameH": 448, "mapH": 99, "battle_sheet": {"file": "assets/monsters/boss_b04_xiaosheng_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "boss_b04_dongqiang": {"file": "assets/monsters/boss_b04_dongqiang.png", "type": "single", "frameW": 512, "frameH": 512, "mapH": 120, "battle_sheet": {"file": "assets/monsters/boss_b04_dongqiang_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "boss_b05_scarecrow": {"file": "assets/monsters/boss_b05_scarecrow.png", "type": "single", "frameW": 448, "frameH": 448, "mapH": 97, "battle_sheet": {"file": "assets/monsters/boss_b05_scarecrow_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "boss_b05_jiujiu": {"file": "assets/monsters/boss_b05_jiujiu.png", "type": "single", "frameW": 512, "frameH": 512, "mapH": 120, "battle_sheet": {"file": "assets/monsters/boss_b05_jiujiu_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "boss_b05_jiujiu2": {"file": "assets/monsters/boss_b05_jiujiu2.png", "type": "single", "frameW": 512, "frameH": 512, "mapH": 120, "battle_sheet": {"file": "assets/monsters/boss_b05_jiujiu2_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "boss_b05_jiujiu3": {"file": "assets/monsters/boss_b05_jiujiu3.png", "type": "single", "frameW": 512, "frameH": 512, "mapH": 120, "battle_sheet": {"file": "assets/monsters/boss_b05_jiujiu3_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "boss_c05_mapscroll": {"file": "assets/monsters/boss_c05_mapscroll.png", "type": "single", "frameW": 448, "frameH": 448, "mapH": 120, "battle_sheet": {"file": "assets/monsters/boss_c05_mapscroll_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "mon_c05_e_survey": {"file": "assets/monsters/mon_c05_e_survey.png", "type": "single", "frameW": 320, "frameH": 320, "mapH": 96, "battle_sheet": {"file": "assets/monsters/mon_c05_e_survey_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "mon_c05_sparrow": {"file": "assets/monsters/mon_c05_sparrow.png", "type": "single", "frameW": 256, "frameH": 256, "mapH": 64, "battle_sheet": {"file": "assets/monsters/mon_c05_sparrow_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "mon_c05_wave": {"float": true, "file": "assets/monsters/mon_c05_wave.png", "type": "single", "frameW": 256, "frameH": 256, "mapH": 64, "battle_sheet": {"file": "assets/monsters/mon_c05_wave_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "mon_c05_mist": {"float": true, "file": "assets/monsters/mon_c05_mist.png", "type": "single", "frameW": 256, "frameH": 256, "mapH": 64, "battle_sheet": {"file": "assets/monsters/mon_c05_mist_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "mon_c05_pebble": {"file": "assets/monsters/mon_c05_pebble.png", "type": "single", "frameW": 256, "frameH": 256, "mapH": 64, "battle_sheet": {"file": "assets/monsters/mon_c05_pebble_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "mon_c05_ricebug": {"file": "assets/monsters/mon_c05_ricebug.png", "type": "single", "frameW": 256, "frameH": 256, "mapH": 64, "battle_sheet": {"file": "assets/monsters/mon_c05_ricebug_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "boss_b06_surfer": {"file": "assets/monsters/boss_b06_surfer.png", "type": "single", "frameW": 448, "frameH": 448, "mapH": 101, "battle_sheet": {"file": "assets/monsters/boss_b06_surfer_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "boss_b06_cici": {"file": "assets/monsters/boss_b06_cici.png", "type": "single", "frameW": 512, "frameH": 512, "mapH": 120, "battle_sheet": {"file": "assets/monsters/boss_b06_cici_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "boss_c06_moonclock": {"file": "assets/monsters/boss_c06_moonclock.png", "type": "single", "frameW": 448, "frameH": 448, "mapH": 120, "battle_sheet": {"file": "assets/monsters/boss_c06_moonclock_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "mon_c06_newmoon": {"file": "assets/monsters/mon_c06_newmoon.png", "type": "single", "frameW": 320, "frameH": 320, "mapH": 96, "battle_sheet": {"file": "assets/monsters/mon_c06_newmoon_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "mon_c06_moonlamp": {"file": "assets/monsters/mon_c06_moonlamp.png", "type": "single", "frameW": 256, "frameH": 256, "mapH": 64, "battle_sheet": {"file": "assets/monsters/mon_c06_moonlamp_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "mon_c06_ricewave": {"file": "assets/monsters/mon_c06_ricewave.png", "type": "single", "frameW": 256, "frameH": 256, "mapH": 64, "battle_sheet": {"file": "assets/monsters/mon_c06_ricewave_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "mon_c06_reefrock": {"file": "assets/monsters/mon_c06_reefrock.png", "type": "single", "frameW": 256, "frameH": 256, "mapH": 64, "battle_sheet": {"file": "assets/monsters/mon_c06_reefrock_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "mon_c06_heatwave": {"file": "assets/monsters/mon_c06_heatwave.png", "type": "single", "frameW": 256, "frameH": 256, "mapH": 64, "float": true, "battle_sheet": {"file": "assets/monsters/mon_c06_heatwave_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "mon_c06_windsock": {"file": "assets/monsters/mon_c06_windsock.png", "type": "single", "frameW": 256, "frameH": 256, "mapH": 64, "battle_sheet": {"file": "assets/monsters/mon_c06_windsock_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "boss_b07_huabu": {"file": "assets/monsters/boss_b07_huabu.png", "type": "single", "frameW": 448, "frameH": 448, "mapH": 84, "battle_sheet": {"file": "assets/monsters/boss_b07_huabu_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "boss_b07_paipai": {"file": "assets/monsters/boss_b07_paipai.png", "type": "single", "frameW": 512, "frameH": 512, "mapH": 120, "battle_sheet": {"file": "assets/monsters/boss_b07_paipai_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "boss_c07_switch": {"file": "assets/monsters/boss_c07_switch.png", "type": "single", "frameW": 448, "frameH": 448, "mapH": 120, "battle_sheet": {"file": "assets/monsters/boss_c07_switch_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "mon_c07_fusebox": {"file": "assets/monsters/mon_c07_fusebox.png", "type": "single", "frameW": 320, "frameH": 320, "mapH": 96, "battle_sheet": {"file": "assets/monsters/mon_c07_fusebox_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "mon_c07_wirebug": {"file": "assets/monsters/mon_c07_wirebug.png", "type": "single", "frameW": 256, "frameH": 256, "mapH": 64, "battle_sheet": {"file": "assets/monsters/mon_c07_wirebug_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "mon_c07_palmshade": {"file": "assets/monsters/mon_c07_palmshade.png", "type": "single", "frameW": 256, "frameH": 256, "mapH": 64, "battle_sheet": {"file": "assets/monsters/mon_c07_palmshade_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "mon_c07_downslope": {"file": "assets/monsters/mon_c07_downslope.png", "type": "single", "frameW": 256, "frameH": 256, "mapH": 64, "float": true, "battle_sheet": {"file": "assets/monsters/mon_c07_downslope_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "mon_c07_tropicrain": {"file": "assets/monsters/mon_c07_tropicrain.png", "type": "single", "frameW": 256, "frameH": 256, "mapH": 64, "float": true, "battle_sheet": {"file": "assets/monsters/mon_c07_tropicrain_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "mon_c07_hotgust": {"file": "assets/monsters/mon_c07_hotgust.png", "type": "single", "frameW": 256, "frameH": 256, "mapH": 64, "float": true, "battle_sheet": {"file": "assets/monsters/mon_c07_hotgust_battle.png", "cols": 8, "idle": 4, "attack": 8}},
 "mon_e_minecart": {
  "file": "assets/monsters/mon_e_minecart.png",
  "type": "single",
  "frameW": 320,
  "frameH": 320,
  "mapH": 96,
  "battle_sheet": {
   "file": "assets/monsters/mon_e_minecart_battle.png",
   "cols": 8,
   "idle": 4,
   "attack": 8
  },
  "map_sheet": {
   "file": "assets/monsters/mon_e_minecart_map4x4.png",
   "frameW": 96,
   "frameH": 96,
   "cols": 4,
   "rows": [
    "down",
    "left",
    "right",
    "up"
   ],
   "shadow": false
  }
 },
 "npc_kaito_battle": {
  "file": "assets/npcs/npc_kaito_battle_idle.png",
  "type": "single",
  "frameW": 448,
  "frameH": 448,
  "battle_sheet": {
   "file": "assets/npcs/npc_kaito_battle.png",
   "cols": 8,
   "idle": 4,
   "attack": 4
  },
  "decor_scale": 0.8
 },
 "npc_c01_appraiser": {
  "file": "assets/npcs/npc_c01_appraiser.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "pet_zhe": {
  "file": "assets/npcs/pet_zhe.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "npc_c01_cloth_aunt": {
  "file": "assets/npcs/npc_c01_cloth_aunt.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "obj_rest_lamp_bench": {
  "file": "assets/ui/obj_rest_lamp_bench.png",
  "type": "single",
  "frameW": 48,
  "frameH": 72
 },
 "obj_lamp_base_off": {
  "file": "assets/ui/obj_lamp_base_off.png",
  "type": "single",
  "frameW": 48,
  "frameH": 72
 },
 "obj_lamp_base_on": {
  "file": "assets/ui/obj_lamp_base_on.png",
  "type": "single",
  "frameW": 48,
  "frameH": 72
 },
 "obj_lamp_base_b_on": { "file": "assets/ui/obj_lamp_base_b_on.png", "type": "single", "frameW": 48, "frameH": 72 },
 "obj_lamp_base_w_on": { "file": "assets/ui/obj_lamp_base_w_on.png", "type": "single", "frameW": 48, "frameH": 72 },
 "obj_lamp_base_empty": {
  "file": "assets/ui/obj_lamp_base_empty.png",
  "type": "single",
  "frameW": 48,
  "frameH": 72
 },
 "obj_lever_up": {
  "file": "assets/ui/obj_lever_up.png",
  "type": "single",
  "frameW": 48,
  "frameH": 72
 },
 "obj_lever_down": {
  "file": "assets/ui/obj_lever_down.png",
  "type": "single",
  "frameW": 48,
  "frameH": 72
 },
 "obj_crack_wall": {
  "file": "assets/ui/obj_crack_wall.png",
  "type": "single",
  "frameW": 48,
  "frameH": 72
 },
 "obj_crack_bush": {
  "file": "assets/ui/obj_crack_bush.png",
  "type": "single",
  "frameW": 48,
  "frameH": 72
 },
 "obj_hd_bush": {
  "file": "assets/ui/obj_hd_bush.png",
  "type": "single",
  "frameW": 48,
  "frameH": 72
 },
 "obj_hd_bush_v0716b": { "file": "assets/ui/obj_hd_bush_v0716b.png", "type": "single", "frameW": 48, "frameH": 72 },
 "obj_ti1_cabbage": { "file": "assets/ui/obj_ti1_cabbage.png", "type": "single", "frameW": 188, "frameH": 89 },
 "obj_ti1_cabbage_note": { "file": "assets/ui/obj_ti1_cabbage_note.png", "type": "single", "frameW": 188, "frameH": 89 },
 "obj_hd_panel_ti1": { "file": "assets/ui/obj_hd_panel_ti1.png", "type": "single", "frameW": 48, "frameH": 72 },
 "obj_hd_honeycomb": { "file": "assets/ui/obj_hd_honeycomb.png", "type": "single", "frameW": 48, "frameH": 72 },
 "obj_k05_tuft_a": { "file": "assets/ui/obj_k05_tuft_a.png", "type": "single", "frameW": 66, "frameH": 41 },
 "obj_k05_tuft_b": { "file": "assets/ui/obj_k05_tuft_b.png", "type": "single", "frameW": 64, "frameH": 58 },
 "obj_k05_tuft_c": { "file": "assets/ui/obj_k05_tuft_c.png", "type": "single", "frameW": 54, "frameH": 65 },
 "obj_n05_cover_00": { "file": "assets/ui/obj_n05_cover_00.png", "type": "single", "frameW": 96, "frameH": 72 },
 "obj_n05_cover_01": { "file": "assets/ui/obj_n05_cover_01.png", "type": "single", "frameW": 96, "frameH": 72 },
 "obj_n05_cover_02": { "file": "assets/ui/obj_n05_cover_02.png", "type": "single", "frameW": 96, "frameH": 72 },
 "obj_n05_cover_03": { "file": "assets/ui/obj_n05_cover_03.png", "type": "single", "frameW": 96, "frameH": 72 },
 "obj_n05_cover_04": { "file": "assets/ui/obj_n05_cover_04.png", "type": "single", "frameW": 96, "frameH": 72 },
 "obj_n05_cover_05": { "file": "assets/ui/obj_n05_cover_05.png", "type": "single", "frameW": 96, "frameH": 72 },
 "obj_n05_cover_06": { "file": "assets/ui/obj_n05_cover_06.png", "type": "single", "frameW": 96, "frameH": 72 },
 "obj_n05_cover_07": { "file": "assets/ui/obj_n05_cover_07.png", "type": "single", "frameW": 96, "frameH": 72 },
 "obj_n05_cover_08": { "file": "assets/ui/obj_n05_cover_08.png", "type": "single", "frameW": 96, "frameH": 72 },
 "obj_n05_cover_09": { "file": "assets/ui/obj_n05_cover_09.png", "type": "single", "frameW": 96, "frameH": 72 },
 "obj_n05_cover_10": { "file": "assets/ui/obj_n05_cover_10.png", "type": "single", "frameW": 96, "frameH": 72 },
 "obj_stop_barrier_n02": { "file": "assets/ui/obj_stop_barrier_n02.png", "type": "single", "frameW": 48, "frameH": 72 },
 "obj_hd_cover_N03_0": { "file": "assets/ui/obj_hd_cover_N03_0.png", "type": "single", "frameW": 48, "frameH": 56 },
 "obj_hd_cover_N03_1": { "file": "assets/ui/obj_hd_cover_N03_1.png", "type": "single", "frameW": 48, "frameH": 48 },
 "obj_hd_cover_N03_2": { "file": "assets/ui/obj_hd_cover_N03_2.png", "type": "single", "frameW": 48, "frameH": 48 },
 "obj_hd_cover_N03_3": { "file": "assets/ui/obj_hd_cover_N03_3.png", "type": "single", "frameW": 48, "frameH": 48 },
 "obj_hd_cover_N03_4": { "file": "assets/ui/obj_hd_cover_N03_4.png", "type": "single", "frameW": 48, "frameH": 48 },
 "obj_hd_cover_N03_5": { "file": "assets/ui/obj_hd_cover_N03_5.png", "type": "single", "frameW": 48, "frameH": 48 },
 "obj_hd_cover_N03_6": { "file": "assets/ui/obj_hd_cover_N03_6.png", "type": "single", "frameW": 48, "frameH": 48 },
 "obj_hd_cover_N03_7": { "file": "assets/ui/obj_hd_cover_N03_7.png", "type": "single", "frameW": 48, "frameH": 48 },
 "obj_hd_cover_N03_8": { "file": "assets/ui/obj_hd_cover_N03_8.png", "type": "single", "frameW": 48, "frameH": 48 },
 "obj_hd_bush_c03_k02_00": { "file": "assets/ui/obj_hd_bush_c03_k02_00.png", "type": "single", "frameW": 144, "frameH": 82 },
 "obj_hd_bush_c03_k02_01": { "file": "assets/ui/obj_hd_bush_c03_k02_01.png", "type": "single", "frameW": 144, "frameH": 82 },
 "obj_hd_bush_c03_k02_02": { "file": "assets/ui/obj_hd_bush_c03_k02_02.png", "type": "single", "frameW": 144, "frameH": 82 },
 "obj_hd_bush_c03_k02_03": { "file": "assets/ui/obj_hd_bush_c03_k02_03.png", "type": "single", "frameW": 144, "frameH": 82 },
 "obj_hd_bush_c03_k02_04": { "file": "assets/ui/obj_hd_bush_c03_k02_04.png", "type": "single", "frameW": 144, "frameH": 82 },
 "obj_hd_bush_c03_k02_05": { "file": "assets/ui/obj_hd_bush_c03_k02_05.png", "type": "single", "frameW": 144, "frameH": 82 },
 "obj_hd_bush_c03_k02_06": { "file": "assets/ui/obj_hd_bush_c03_k02_06.png", "type": "single", "frameW": 144, "frameH": 82 },
 "obj_hd_bush_c03_k02_07": { "file": "assets/ui/obj_hd_bush_c03_k02_07.png", "type": "single", "frameW": 144, "frameH": 82 },
 "obj_hd_bush_c03_k02_08": { "file": "assets/ui/obj_hd_bush_c03_k02_08.png", "type": "single", "frameW": 144, "frameH": 82 },
 "obj_hd_bush_c03_k02_09": { "file": "assets/ui/obj_hd_bush_c03_k02_09.png", "type": "single", "frameW": 144, "frameH": 82 },
 "obj_hd_bush_c03_k02_10": { "file": "assets/ui/obj_hd_bush_c03_k02_10.png", "type": "single", "frameW": 144, "frameH": 82 },
 "obj_hd_bush_c03_k02_11": { "file": "assets/ui/obj_hd_bush_c03_k02_11.png", "type": "single", "frameW": 144, "frameH": 82 },
 "obj_hd_bush_c03_k02_12": { "file": "assets/ui/obj_hd_bush_c03_k02_12.png", "type": "single", "frameW": 144, "frameH": 82 },
 "obj_hd_bush_c03_k02_13": { "file": "assets/ui/obj_hd_bush_c03_k02_13.png", "type": "single", "frameW": 144, "frameH": 82 },
 "obj_hd_bush_c03_k02_14": { "file": "assets/ui/obj_hd_bush_c03_k02_14.png", "type": "single", "frameW": 144, "frameH": 82 },
 "obj_hd_bush_c03_k02_15": { "file": "assets/ui/obj_hd_bush_c03_k02_15.png", "type": "single", "frameW": 144, "frameH": 82 },
 "obj_hd_bush_c03_k01_00": { "file": "assets/ui/obj_hd_bush_c03_k01_00.png", "type": "single", "frameW": 144, "frameH": 62 },
 "obj_hd_bush_c03_k01_01": { "file": "assets/ui/obj_hd_bush_c03_k01_01.png", "type": "single", "frameW": 144, "frameH": 48 },
 "obj_hd_bush_c03_k01_02": { "file": "assets/ui/obj_hd_bush_c03_k01_02.png", "type": "single", "frameW": 144, "frameH": 48 },
 "obj_hd_bush_c03_k01_03": { "file": "assets/ui/obj_hd_bush_c03_k01_03.png", "type": "single", "frameW": 144, "frameH": 48 },
 "obj_hd_bush_c03_k01_04": { "file": "assets/ui/obj_hd_bush_c03_k01_04.png", "type": "single", "frameW": 144, "frameH": 48 },
 "obj_hd_bush_c03_k01_05": { "file": "assets/ui/obj_hd_bush_c03_k01_05.png", "type": "single", "frameW": 144, "frameH": 48 },
 "obj_hd_bush_c03_k01_06": { "file": "assets/ui/obj_hd_bush_c03_k01_06.png", "type": "single", "frameW": 144, "frameH": 48 },
 "obj_hd_bush_c03_k01_07": { "file": "assets/ui/obj_hd_bush_c03_k01_07.png", "type": "single", "frameW": 144, "frameH": 48 },
 "obj_hd_bush_c03_k01_08": { "file": "assets/ui/obj_hd_bush_c03_k01_08.png", "type": "single", "frameW": 144, "frameH": 48 },
 "obj_hd_bush_c03_k01_09": { "file": "assets/ui/obj_hd_bush_c03_k01_09.png", "type": "single", "frameW": 144, "frameH": 78 },
 "obj_hd_bush_c03_k01_10": { "file": "assets/ui/obj_hd_bush_c03_k01_10.png", "type": "single", "frameW": 144, "frameH": 78 },
 "obj_k04_tuft_a": { "file": "assets/ui/obj_k04_tuft_a.png", "type": "single", "frameW": 48, "frameH": 72 },
 "obj_k04_tuft_b": { "file": "assets/ui/obj_k04_tuft_b.png", "type": "single", "frameW": 48, "frameH": 72 },
 "obj_k04_tuft_c": { "file": "assets/ui/obj_k04_tuft_c.png", "type": "single", "frameW": 48, "frameH": 72 },
 "obj_hd_bush_c03_dusk_a": { "file": "assets/ui/obj_hd_bush_c03_dusk_a.png", "type": "single", "frameW": 88, "frameH": 70 },
 "obj_hd_bush_c03_dusk_e": { "file": "assets/ui/obj_hd_bush_c03_dusk_e.png", "type": "single", "frameW": 96, "frameH": 62 },
 "obj_hd_bush_c03_dusk_f": { "file": "assets/ui/obj_hd_bush_c03_dusk_f.png", "type": "single", "frameW": 88, "frameH": 70 },
 "obj_hd_bush_c03_k3": { "file": "assets/ui/obj_hd_bush_c03_k3.png", "type": "single", "frameW": 136, "frameH": 70 },
 "obj_c03_water_lantern_a": { "file": "assets/ui/obj_c03_water_lantern_a.png", "type": "single", "frameW": 92, "frameH": 76 },
 "obj_c03_water_lantern_b": { "file": "assets/ui/obj_c03_water_lantern_b.png", "type": "single", "frameW": 92, "frameH": 89 },
 "obj_c03_water_lantern_c": { "file": "assets/ui/obj_c03_water_lantern_c.png", "type": "single", "frameW": 92, "frameH": 91 },
 "obj_c03_water_lantern_d": { "file": "assets/ui/obj_c03_water_lantern_d.png", "type": "single", "frameW": 92, "frameH": 74 },
 "obj_nd2_loco_cloth": { "file": "assets/ui/obj_nd2_loco_cloth.png", "type": "single", "frameW": 288, "frameH": 132 },
 "obj_nd2_clothpile": { "file": "assets/ui/obj_nd2_clothpile.png", "type": "single", "frameW": 288, "frameH": 132 },
 "obj_n01_loco_hall": { "file": "assets/ui/obj_n01_loco_hall.png", "type": "single", "frameW": 320, "frameH": 116 },
 "obj_hd_ni3_cupboard": { "file": "assets/ui/obj_hd_ni3_cupboard.png", "type": "single", "frameW": 76, "frameH": 67 },
 "obj_hd_panel_ni4": { "file": "assets/ui/obj_hd_panel_ni4.png", "type": "single", "frameW": 48, "frameH": 72 },
 "bgpatch_TD2_timegate_off": {
  "file": "assets/ui/bgpatch_TD2_timegate_off.png",
  "type": "single",
  "frameW": 113,
  "frameH": 116
 },
 "obj_hd_curtain_ti2": { "file": "assets/ui/obj_hd_curtain_ti2.png", "type": "single", "frameW": 48, "frameH": 72 },
 "obj_hd_door_NI1": {
  "file": "assets/ui/obj_hd_door_NI1.png",
  "type": "single",
  "frameW": 48,
  "frameH": 72
 },
 "obj_hd_crates": {
  "file": "assets/ui/obj_hd_crates.png",
  "type": "single",
  "frameW": 48,
  "frameH": 72
 },
 "obj_hd_rocks_night": { "file": "assets/ui/obj_hd_rocks_night.png", "type": "single", "frameW": 48, "frameH": 72 },
 "obj_hd_rocks": {
  "file": "assets/ui/obj_hd_rocks.png",
  "type": "single",
  "frameW": 48,
  "frameH": 72
 },
 "obj_hd_panel": {
  "file": "assets/ui/obj_hd_panel.png",
  "type": "single",
  "frameW": 48,
  "frameH": 72
 },
 "obj_hd_curtain": {
  "file": "assets/ui/obj_hd_curtain.png",
  "type": "single",
  "frameW": 48,
  "frameH": 72
 },
 "obj_hd_blind": {
  "file": "assets/ui/obj_hd_blind.png",
  "type": "single",
  "frameW": 48,
  "frameH": 72
 },
 "obj_hd_cloth": {
  "file": "assets/ui/obj_hd_cloth.png",
  "type": "single",
  "frameW": 48,
  "frameH": 72
 },
 "fx_warp_ring_0": {
  "file": "assets/ui/fx_warp_ring_0.png",
  "type": "single",
  "frameW": 48,
  "frameH": 72
 },
 "fx_warp_ring_1": {
  "file": "assets/ui/fx_warp_ring_1.png",
  "type": "single",
  "frameW": 48,
  "frameH": 72
 },
 "fx_warp_ring_2": {
  "file": "assets/ui/fx_warp_ring_2.png",
  "type": "single",
  "frameW": 48,
  "frameH": 72
 },
 "fx_warp_ring_3": {
  "file": "assets/ui/fx_warp_ring_3.png",
  "type": "single",
  "frameW": 48,
  "frameH": 72
 },
 "gate_code_closed": {
  "file": "assets/ui/gate_code_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_code_open": {
  "file": "assets/ui/gate_code_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_iron_closed": {
  "file": "assets/ui/gate_iron_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_iron_open": {
  "file": "assets/ui/gate_iron_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_fence_closed": {
  "file": "assets/ui/gate_fence_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_fence_open": {
  "file": "assets/ui/gate_fence_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_bars_closed": {
  "file": "assets/ui/gate_bars_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_bars_open": {
  "file": "assets/ui/gate_bars_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "obj_minecart_a": {
  "file": "assets/ui/obj_minecart_a.png",
  "type": "single",
  "frameW": 48,
  "frameH": 72
 },
 "obj_minecart_b": {
  "file": "assets/ui/obj_minecart_b.png",
  "type": "single",
  "frameW": 48,
  "frameH": 72
 },
 "obj_mine_lever_up": {
  "file": "assets/ui/obj_mine_lever_up.png",
  "type": "single",
  "frameW": 48,
  "frameH": 72
 },
 "obj_mine_lever_down": {
  "file": "assets/ui/obj_mine_lever_down.png",
  "type": "single",
  "frameW": 48,
  "frameH": 72
 },
 "obj_switch3_left": {
  "file": "assets/ui/obj_switch3_left.png",
  "type": "single",
  "frameW": 48,
  "frameH": 72
 },
 "obj_switch3_mid": {
  "file": "assets/ui/obj_switch3_mid.png",
  "type": "single",
  "frameW": 48,
  "frameH": 72
 },
 "obj_switch3_right": {
  "file": "assets/ui/obj_switch3_right.png",
  "type": "single",
  "frameW": 48,
  "frameH": 72
 },
 "fx_plate_glow": {
  "file": "assets/ui/fx_plate_glow.png",
  "type": "single",
  "frameW": 93,
  "frameH": 50
 },
 "gate_mine_bars_closed": {
  "file": "assets/ui/gate_mine_bars_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_mine_bars_open": {
  "file": "assets/ui/gate_mine_bars_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "obj_n04_loco_lift_a": {
  "file": "assets/ui/obj_n04_loco_lift_a.png",
  "type": "single",
  "frameW": 528,
  "frameH": 288
 },
 "obj_n04_loco_lift_b": {
  "file": "assets/ui/obj_n04_loco_lift_b.png",
  "type": "single",
  "frameW": 528,
  "frameH": 288
 },
 "obj_n04_loco_rail": {
  "file": "assets/ui/obj_n04_loco_rail.png",
  "type": "single",
  "frameW": 528,
  "frameH": 288
 },
 "obj_n04_mine_gate_locked": {
  "file": "assets/ui/obj_n04_mine_gate_locked.png",
  "type": "single",
  "frameW": 160,
  "frameH": 165
 },
 "obj_wl2_stone_push_a": {
  "file": "assets/ui/obj_wl2_stone_push_a.png",
  "type": "single",
  "frameW": 48,
  "frameH": 64
 },
 "obj_wl2_stone_push_b": {
  "file": "assets/ui/obj_wl2_stone_push_b.png",
  "type": "single",
  "frameW": 48,
  "frameH": 64
 },
 "obj_wl2_boulder_2x2": {
  "file": "assets/ui/obj_wl2_boulder_2x2.png",
  "type": "single",
  "frameW": 96,
  "frameH": 112
 },
 "obj_wl2_boulder_gone": {
  "file": "assets/ui/obj_wl2_boulder_gone.png",
  "type": "single",
  "frameW": 96,
  "frameH": 48
 },
 "gate_water_kd1_0_closed": {
  "file": "assets/ui/gate_water_kd1_0_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_kd1_1_closed": {
  "file": "assets/ui/gate_water_kd1_1_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_kd1_2_closed": {
  "file": "assets/ui/gate_water_kd1_2_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_kd1_3_closed": {
  "file": "assets/ui/gate_water_kd1_3_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_kd1_4_closed": {
  "file": "assets/ui/gate_water_kd1_4_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_kd1_5_closed": {
  "file": "assets/ui/gate_water_kd1_5_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_kd1_0_open": {
  "file": "assets/ui/gate_water_kd1_0_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_kd1_1_open": {
  "file": "assets/ui/gate_water_kd1_1_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_kd1_2_open": {
  "file": "assets/ui/gate_water_kd1_2_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_kd1_3_open": {
  "file": "assets/ui/gate_water_kd1_3_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_kd1_4_open": {
  "file": "assets/ui/gate_water_kd1_4_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_kd1_5_open": {
  "file": "assets/ui/gate_water_kd1_5_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "obj_kd2_north_gate_locked": {
  "file": "assets/ui/obj_kd2_north_gate_locked.png",
  "type": "single",
  "frameW": 52,
  "frameH": 166
 },
 "obj_wl1_gate_locked": {
  "file": "assets/ui/obj_wl1_gate_locked.png",
  "type": "single",
  "frameW": 70,
  "frameH": 188
 },
 "bgpatch_KD2_open": {
  "file": "assets/ui/bgpatch_KD2_open.png",
  "type": "single",
  "frameW": 96,
  "frameH": 288
 },
 "bgpatch_TD1_open": {
  "file": "assets/ui/bgpatch_TD1_open.png",
  "type": "single",
  "frameW": 104,
  "frameH": 258
 },
 "bgpatch_TD1_gate_open": {
  "file": "assets/ui/bgpatch_TD1_gate_open.png",
  "type": "single",
  "frameW": 60,
  "frameH": 96
 },
 "bgpatch_TD2_open": {
  "file": "assets/ui/bgpatch_TD2_open.png",
  "type": "single",
  "frameW": 72,
  "frameH": 184
 },
 "obj_rhythm_drum_0": {
  "file": "assets/ui/obj_rhythm_drum_0.png",
  "type": "single",
  "frameW": 48,
  "frameH": 72
 },
 "obj_rhythm_drum_1": {
  "file": "assets/ui/obj_rhythm_drum_1.png",
  "type": "single",
  "frameW": 48,
  "frameH": 72
 },
 "obj_rhythm_drum_2": {
  "file": "assets/ui/obj_rhythm_drum_2.png",
  "type": "single",
  "frameW": 48,
  "frameH": 72
 },
 "obj_rhythm_drum_3": {
  "file": "assets/ui/obj_rhythm_drum_3.png",
  "type": "single",
  "frameW": 48,
  "frameH": 72
 },
 "obj_yd1_cover_0_v0715": {
  "file": "assets/ui/obj_yd1_cover_0_v0715.png",
  "type": "single",
  "frameW": 144,
  "frameH": 58
 },
 "obj_yd1_cover_1_v0715": {
  "file": "assets/ui/obj_yd1_cover_1_v0715.png",
  "type": "single",
  "frameW": 144,
  "frameH": 58
 },
 "obj_yd1_cover_2_v0715": {
  "file": "assets/ui/obj_yd1_cover_2_v0715.png",
  "type": "single",
  "frameW": 144,
  "frameH": 48
 },
 "obj_yd1_cover_3_v0715": {
  "file": "assets/ui/obj_yd1_cover_3_v0715.png",
  "type": "single",
  "frameW": 144,
  "frameH": 48
 },
 "obj_yd1_cover_4_v0715": {
  "file": "assets/ui/obj_yd1_cover_4_v0715.png",
  "type": "single",
  "frameW": 144,
  "frameH": 48
 },
 "obj_yd1_cover_5_v0715": {
  "file": "assets/ui/obj_yd1_cover_5_v0715.png",
  "type": "single",
  "frameW": 144,
  "frameH": 48
 },
 "obj_hd_cover_YD2_0": {
  "file": "assets/ui/obj_hd_cover_YD2_0.png",
  "type": "single",
  "frameW": 72,
  "frameH": 48
 },
 "obj_hd_cover_YD2_1": {
  "file": "assets/ui/obj_hd_cover_YD2_1.png",
  "type": "single",
  "frameW": 72,
  "frameH": 48
 },
 "obj_yd2_cart_a_v0715": {
  "file": "assets/ui/obj_yd2_cart_a_v0715.png",
  "type": "single",
  "frameW": 72,
  "frameH": 72
 },
 "obj_yd2_cart_b_v0715": {
  "file": "assets/ui/obj_yd2_cart_b_v0715.png",
  "type": "single",
  "frameW": 72,
  "frameH": 72
 },
 "obj_yd2_cart_c_v0715": {
  "file": "assets/ui/obj_yd2_cart_c_v0715.png",
  "type": "single",
  "frameW": 72,
  "frameH": 72
 },
 "obj_yd2_track_start_v0715": {
  "file": "assets/ui/obj_yd2_track_start_v0715.png",
  "type": "single",
  "frameW": 72,
  "frameH": 26
 },
 "obj_yd2_track_end_v0715": {
  "file": "assets/ui/obj_yd2_track_end_v0715.png",
  "type": "single",
  "frameW": 76,
  "frameH": 18
 },
 "obj_yd2_goal_sign_v0715": {
  "file": "assets/ui/obj_yd2_goal_sign_v0715.png",
  "type": "single",
  "frameW": 48,
  "frameH": 72
 },
 "obj_yd1_trough_v0715": {
  "file": "assets/ui/obj_yd1_trough_v0715.png",
  "type": "single",
  "frameW": 60,
  "frameH": 72
 },
 "obj_yd1_weed_float_v0715": {
  "file": "assets/ui/obj_yd1_weed_float_v0715.png",
  "type": "single",
  "frameW": 52,
  "frameH": 56
 },
 "obj_yd1_weed_leaf_v0715": {
  "file": "assets/ui/obj_yd1_weed_leaf_v0715.png",
  "type": "single",
  "frameW": 52,
  "frameH": 56
 },
 "obj_yd1_weed_sink_v0715": {
  "file": "assets/ui/obj_yd1_weed_sink_v0715.png",
  "type": "single",
  "frameW": 52,
  "frameH": 56
 },
 "obj_yd1_weed_emerge_v0715": {
  "file": "assets/ui/obj_yd1_weed_emerge_v0715.png",
  "type": "single",
  "frameW": 52,
  "frameH": 56
 },
 "obj_yd1_weed_shelf_v0715": {
  "file": "assets/ui/obj_yd1_weed_shelf_v0715.png",
  "type": "single",
  "frameW": 72,
  "frameH": 72
 },
 "ui_yd1_weed_float_v0715": {
  "file": "assets/ui/ui_yd1_weed_float_v0715.png",
  "type": "single",
  "frameW": 192,
  "frameH": 192
 },
 "ui_yd1_weed_leaf_v0715": {
  "file": "assets/ui/ui_yd1_weed_leaf_v0715.png",
  "type": "single",
  "frameW": 192,
  "frameH": 192
 },
 "ui_yd1_weed_sink_v0715": {
  "file": "assets/ui/ui_yd1_weed_sink_v0715.png",
  "type": "single",
  "frameW": 192,
  "frameH": 192
 },
 "ui_yd1_weed_emerge_v0715": {
  "file": "assets/ui/ui_yd1_weed_emerge_v0715.png",
  "type": "single",
  "frameW": 192,
  "frameH": 192
 },
 "obj_y05_costume_box_v0715": {
  "file": "assets/ui/obj_y05_costume_box_v0715.png",
  "type": "single",
  "frameW": 48,
  "frameH": 72
 },
 "obj_yd1_cover_6_v0715": {
  "file": "assets/ui/obj_yd1_cover_6_v0715.png",
  "type": "single",
  "frameW": 144,
  "frameH": 48
 },
 "gate_water_yd1b_0_closed": {
  "file": "assets/ui/gate_water_yd1b_0_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1b_0_open": {
  "file": "assets/ui/gate_water_yd1b_0_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1b_1_closed": {
  "file": "assets/ui/gate_water_yd1b_1_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1b_1_open": {
  "file": "assets/ui/gate_water_yd1b_1_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1b_2_closed": {
  "file": "assets/ui/gate_water_yd1b_2_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1b_2_open": {
  "file": "assets/ui/gate_water_yd1b_2_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1b_3_closed": {
  "file": "assets/ui/gate_water_yd1b_3_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1b_3_open": {
  "file": "assets/ui/gate_water_yd1b_3_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1b_4_closed": {
  "file": "assets/ui/gate_water_yd1b_4_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1b_4_open": {
  "file": "assets/ui/gate_water_yd1b_4_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1b_5_closed": {
  "file": "assets/ui/gate_water_yd1b_5_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1b_5_open": {
  "file": "assets/ui/gate_water_yd1b_5_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1b_6_closed": {
  "file": "assets/ui/gate_water_yd1b_6_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1b_6_open": {
  "file": "assets/ui/gate_water_yd1b_6_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1b_7_closed": {
  "file": "assets/ui/gate_water_yd1b_7_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1b_7_open": {
  "file": "assets/ui/gate_water_yd1b_7_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1b_8_closed": {
  "file": "assets/ui/gate_water_yd1b_8_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1b_8_open": {
  "file": "assets/ui/gate_water_yd1b_8_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1b_9_closed": {
  "file": "assets/ui/gate_water_yd1b_9_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1b_9_open": {
  "file": "assets/ui/gate_water_yd1b_9_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1b_10_closed": {
  "file": "assets/ui/gate_water_yd1b_10_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1b_10_open": {
  "file": "assets/ui/gate_water_yd1b_10_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1b_11_closed": {
  "file": "assets/ui/gate_water_yd1b_11_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1b_11_open": {
  "file": "assets/ui/gate_water_yd1b_11_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1b_12_closed": {
  "file": "assets/ui/gate_water_yd1b_12_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1b_12_open": {
  "file": "assets/ui/gate_water_yd1b_12_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1b_13_closed": {
  "file": "assets/ui/gate_water_yd1b_13_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1b_13_open": {
  "file": "assets/ui/gate_water_yd1b_13_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1b_14_closed": {
  "file": "assets/ui/gate_water_yd1b_14_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1b_14_open": {
  "file": "assets/ui/gate_water_yd1b_14_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1b_15_closed": {
  "file": "assets/ui/gate_water_yd1b_15_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1b_15_open": {
  "file": "assets/ui/gate_water_yd1b_15_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1b_16_closed": {
  "file": "assets/ui/gate_water_yd1b_16_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1b_16_open": {
  "file": "assets/ui/gate_water_yd1b_16_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1b_17_closed": {
  "file": "assets/ui/gate_water_yd1b_17_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1b_17_open": {
  "file": "assets/ui/gate_water_yd1b_17_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1_0_closed": {
  "file": "assets/ui/gate_water_yd1_0_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1_0_open": {
  "file": "assets/ui/gate_water_yd1_0_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1_1_closed": {
  "file": "assets/ui/gate_water_yd1_1_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1_1_open": {
  "file": "assets/ui/gate_water_yd1_1_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1_2_closed": {
  "file": "assets/ui/gate_water_yd1_2_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1_2_open": {
  "file": "assets/ui/gate_water_yd1_2_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1_3_closed": {
  "file": "assets/ui/gate_water_yd1_3_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1_3_open": {
  "file": "assets/ui/gate_water_yd1_3_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1_4_closed": {
  "file": "assets/ui/gate_water_yd1_4_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1_4_open": {
  "file": "assets/ui/gate_water_yd1_4_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1_5_closed": {
  "file": "assets/ui/gate_water_yd1_5_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1_5_open": {
  "file": "assets/ui/gate_water_yd1_5_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1_6_closed": {
  "file": "assets/ui/gate_water_yd1_6_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1_6_open": {
  "file": "assets/ui/gate_water_yd1_6_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1_7_closed": {
  "file": "assets/ui/gate_water_yd1_7_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1_7_open": {
  "file": "assets/ui/gate_water_yd1_7_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1_8_closed": {
  "file": "assets/ui/gate_water_yd1_8_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1_8_open": {
  "file": "assets/ui/gate_water_yd1_8_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1_9_closed": {
  "file": "assets/ui/gate_water_yd1_9_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1_9_open": {
  "file": "assets/ui/gate_water_yd1_9_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1_10_closed": {
  "file": "assets/ui/gate_water_yd1_10_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1_10_open": {
  "file": "assets/ui/gate_water_yd1_10_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1_11_closed": {
  "file": "assets/ui/gate_water_yd1_11_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1_11_open": {
  "file": "assets/ui/gate_water_yd1_11_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1_12_closed": {
  "file": "assets/ui/gate_water_yd1_12_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1_12_open": {
  "file": "assets/ui/gate_water_yd1_12_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1_13_closed": {
  "file": "assets/ui/gate_water_yd1_13_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1_13_open": {
  "file": "assets/ui/gate_water_yd1_13_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1_14_closed": {
  "file": "assets/ui/gate_water_yd1_14_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1_14_open": {
  "file": "assets/ui/gate_water_yd1_14_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1_15_closed": {
  "file": "assets/ui/gate_water_yd1_15_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1_15_open": {
  "file": "assets/ui/gate_water_yd1_15_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1_16_closed": {
  "file": "assets/ui/gate_water_yd1_16_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1_16_open": {
  "file": "assets/ui/gate_water_yd1_16_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1_17_closed": {
  "file": "assets/ui/gate_water_yd1_17_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_water_yd1_17_open": {
  "file": "assets/ui/gate_water_yd1_17_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "obj_valve_off": {
  "file": "assets/ui/obj_valve_off.png",
  "type": "single",
  "frameW": 48,
  "frameH": 72
 },
 "obj_valve_on": {
  "file": "assets/ui/obj_valve_on.png",
  "type": "single",
  "frameW": 48,
  "frameH": 72
 },
 "obj_k05_sidehole_locked": {
  "file": "assets/ui/obj_k05_sidehole_locked.png",
  "type": "single",
  "frameW": 60,
  "frameH": 70
 },
 "obj_k01_tunnel_gate_locked": {
  "file": "assets/ui/obj_k01_tunnel_gate_locked.png",
  "type": "single",
  "frameW": 50,
  "frameH": 74
 },
 "obj_k01_tunnel_open_patch": {
  "file": "assets/ui/obj_k01_tunnel_open_patch.png",
  "type": "single",
  "frameW": 50,
  "frameH": 74
 },
 "obj_c03_crab_machine_on": {
  "file": "assets/ui/obj_c03_crab_machine_on.png",
  "type": "single",
  "frameW": 144,
  "frameH": 108
 },
 "obj_c03_crab_machine_off": {
  "file": "assets/ui/obj_c03_crab_machine_off.png",
  "type": "single",
  "frameW": 144,
  "frameH": 108
 },
 "obj_hd_cover_KD2_0": {
  "file": "assets/ui/obj_hd_cover_KD2_0.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "obj_hd_cover_KD2_1": {
  "file": "assets/ui/obj_hd_cover_KD2_1.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "obj_hd_cover_KD2_2": {
  "file": "assets/ui/obj_hd_cover_KD2_2.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "obj_hd_cover_KD2_3": {
  "file": "assets/ui/obj_hd_cover_KD2_3.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "obj_hd_cover_KD2_4": {
  "file": "assets/ui/obj_hd_cover_KD2_4.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "obj_hd_cover_KD2_5": {
  "file": "assets/ui/obj_hd_cover_KD2_5.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "obj_hd_cover_KD2_6": {
  "file": "assets/ui/obj_hd_cover_KD2_6.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "obj_hd_cover_ND1_0": {
  "file": "assets/ui/obj_hd_cover_ND1_0_v0717_r2.png",
  "type": "single",
  "frameW": 144,
  "frameH": 144
 },
 "obj_hd_cover_ND1_1": {
  "file": "assets/ui/obj_hd_cover_ND1_1_v0717_r2.png",
  "type": "single",
  "frameW": 144,
  "frameH": 144
 },
 "obj_hd_cover_ND1_2": {
  "file": "assets/ui/obj_hd_cover_ND1_2_v0717_r2.png",
  "type": "single",
  "frameW": 144,
  "frameH": 144
 },
 "obj_hd_cover_ND2_0": {
  "file": "assets/ui/obj_hd_cover_ND2_0.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "obj_hd_cover_ND2_1": {
  "file": "assets/ui/obj_hd_cover_ND2_1.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "obj_hd_cover_ND2_2": {
  "file": "assets/ui/obj_hd_cover_ND2_2.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "obj_hd_cover_ND2_3": {
  "file": "assets/ui/obj_hd_cover_ND2_3.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "obj_hd_cover_ND2_lit_0": {
  "file": "assets/ui/obj_hd_cover_ND2_lit_0.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "obj_hd_cover_ND2_lit_1": {
  "file": "assets/ui/obj_hd_cover_ND2_lit_1.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "obj_hd_cover_ND2_lit_2": {
  "file": "assets/ui/obj_hd_cover_ND2_lit_2.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "obj_hd_cover_ND2_lit_3": {
  "file": "assets/ui/obj_hd_cover_ND2_lit_3.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "bgpatch_KD1_crack_open": {
  "file": "assets/ui/bgpatch_KD1_crack_open.png",
  "type": "single",
  "frameW": 168,
  "frameH": 168
 },
 "bgpatch_T01_hidden_open": {
  "file": "assets/ui/bgpatch_T01_hidden_open.png",
  "type": "single",
  "frameW": 76,
  "frameH": 100
 },
 "bgpatch_Y02_service_door_open": {
  "file": "assets/ui/bgpatch_Y02_service_door_open.png",
  "type": "single",
  "frameW": 129,
  "frameH": 111
 },
 "gate_t06_east_n": {
  "file": "assets/ui/gate_t06_east_n.png",
  "type": "single",
  "frameW": 64,
  "frameH": 90
 },
 "gate_t06_east_s": {
  "file": "assets/ui/gate_t06_east_s.png",
  "type": "single",
  "frameW": 64,
  "frameH": 48
 },
 "gate_t06_mouth_l": {
  "file": "assets/ui/gate_t06_mouth_l.png",
  "type": "single",
  "frameW": 56,
  "frameH": 151
 },
 "gate_t06_mouth_r": {
  "file": "assets/ui/gate_t06_mouth_r.png",
  "type": "single",
  "frameW": 56,
  "frameH": 151
 },
 "gate_td1_code_l_closed": {
  "file": "assets/ui/gate_td1_code_l_closed.png",
  "type": "single",
  "frameW": 106,
  "frameH": 104
 },
 "gate_td1_code_l_open": {
  "file": "assets/ui/gate_td1_code_l_open.png",
  "type": "single",
  "frameW": 106,
  "frameH": 104
 },
 "gate_td1_code_r_closed": {
  "file": "assets/ui/gate_td1_code_r_closed.png",
  "type": "single",
  "frameW": 78,
  "frameH": 104
 },
 "gate_td1_code_r_open": {
  "file": "assets/ui/gate_td1_code_r_open.png",
  "type": "single",
  "frameW": 78,
  "frameH": 104
 },
 "gate_y02_service_l_closed": {
  "file": "assets/ui/gate_y02_service_l_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_y02_service_r_closed": {
  "file": "assets/ui/gate_y02_service_r_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "obj_c05_basket": {
  "file": "assets/ui/obj_c05_basket.png",
  "type": "single",
  "frameW": 48,
  "frameH": 46
 },
 "obj_c05_clip": {
  "file": "assets/ui/obj_c05_clip.png",
  "type": "single",
  "frameW": 48,
  "frameH": 43
 },
 "obj_c05_hat": {
  "file": "assets/ui/obj_c05_hat.png",
  "type": "single",
  "frameW": 48,
  "frameH": 42
 },
 "obj_c05_rope": {
  "file": "assets/ui/obj_c05_rope.png",
  "type": "single",
  "frameW": 48,
  "frameH": 36
 },
 "obj_c05_stool": {
  "file": "assets/ui/obj_c05_stool.png",
  "type": "single",
  "frameW": 48,
  "frameH": 46
 },
 "obj_hd_cover_HD2_0": {
  "file": "assets/ui/obj_hd_cover_HD2_0.png",
  "type": "single",
  "frameW": 48,
  "frameH": 96
 },
 "obj_hd_cover_HD2_1": {
  "file": "assets/ui/obj_hd_cover_HD2_1.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "obj_hd_cover_HD2_2": {
  "file": "assets/ui/obj_hd_cover_HD2_2.png",
  "type": "single",
  "frameW": 48,
  "frameH": 96
 },
 "obj_hd_cover_HD2_3": {
  "file": "assets/ui/obj_hd_cover_HD2_3.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "obj_hd_cover_HD2_4": {
  "file": "assets/ui/obj_hd_cover_HD2_4.png",
  "type": "single",
  "frameW": 48,
  "frameH": 144
 },
 "obj_hd_cover_HD2_5": {
  "file": "assets/ui/obj_hd_cover_HD2_5.png",
  "type": "single",
  "frameW": 48,
  "frameH": 72
 },
 "gate_h04_tunnel_L_closed": {
  "file": "assets/ui/gate_h04_tunnel_L_closed.png",
  "type": "single",
  "frameW": 68,
  "frameH": 60
 },
 "gate_h04_tunnel_R_closed": {
  "file": "assets/ui/gate_h04_tunnel_R_closed.png",
  "type": "single",
  "frameW": 68,
  "frameH": 60
 },
 "gate_kd2_main_bottom_closed": {
  "file": "assets/ui/gate_kd2_main_bottom_closed.png",
  "type": "single",
  "frameW": 38,
  "frameH": 48
 },
 "gate_kd2_main_top_closed": {
  "file": "assets/ui/gate_kd2_main_top_closed.png",
  "type": "single",
  "frameW": 38,
  "frameH": 78
 },
 "obj_ed1_cover_0_v2_1": { "file": "assets/ui/obj_ed1_cover_0_v2_1.png", "type": "single", "frameW": 144, "frameH": 64 },
 "obj_ed1_cover_1_v2_1": { "file": "assets/ui/obj_ed1_cover_1_v2_1.png", "type": "single", "frameW": 144, "frameH": 48 },
 "obj_ed1_cover_2_v2_1": { "file": "assets/ui/obj_ed1_cover_2_v2_1.png", "type": "single", "frameW": 144, "frameH": 48 },
 "obj_ed1_cover_3_v2_1": { "file": "assets/ui/obj_ed1_cover_3_v2_1.png", "type": "single", "frameW": 144, "frameH": 48 },
 "obj_ed2_moon_dais": { "file": "assets/ui/obj_ed2_moon_dais.png", "type": "single", "frameW": 288, "frameH": 108 },
 "obj_ed2_moon_mural": { "file": "assets/ui/obj_ed2_moon_mural.png", "type": "single", "frameW": 150, "frameH": 78 },
 "obj_hd_cover_ED2_v1_1_0": { "file": "assets/ui/obj_hd_cover_ED2_v1_1_0.png", "type": "single", "frameW": 92, "frameH": 64 },
 "obj_hd_cover_ED2_v1_1_1": { "file": "assets/ui/obj_hd_cover_ED2_v1_1_1.png", "type": "single", "frameW": 92, "frameH": 48 },
 "obj_hd_cover_ED2_v1_1_2": { "file": "assets/ui/obj_hd_cover_ED2_v1_1_2.png", "type": "single", "frameW": 92, "frameH": 60 },
 "fx_beam_start_ED2_0": { "file": "assets/ui/fx_beam_start_ED2_0.png", "type": "single", "frameW": 232, "frameH": 196 },
 "fx_beam_start_ED2_1": { "file": "assets/ui/fx_beam_start_ED2_1.png", "type": "single", "frameW": 232, "frameH": 196 },
 "ui_moon_0": { "file": "assets/ui/ui_moon_0.png", "type": "single", "frameW": 64, "frameH": 64 },
 "ui_moon_0_88": { "file": "assets/ui/ui_moon_0_88.png", "type": "single", "frameW": 88, "frameH": 88 },
 "ui_moon_1": { "file": "assets/ui/ui_moon_1.png", "type": "single", "frameW": 64, "frameH": 64 },
 "ui_moon_1_88": { "file": "assets/ui/ui_moon_1_88.png", "type": "single", "frameW": 88, "frameH": 88 },
 "ui_moon_2": { "file": "assets/ui/ui_moon_2.png", "type": "single", "frameW": 64, "frameH": 64 },
 "ui_moon_2_88": { "file": "assets/ui/ui_moon_2_88.png", "type": "single", "frameW": 88, "frameH": 88 },
 "ui_moon_3": { "file": "assets/ui/ui_moon_3.png", "type": "single", "frameW": 64, "frameH": 64 },
 "ui_moon_3_88": { "file": "assets/ui/ui_moon_3_88.png", "type": "single", "frameW": 88, "frameH": 88 },
 "ui_moon_4": { "file": "assets/ui/ui_moon_4.png", "type": "single", "frameW": 64, "frameH": 64 },
 "ui_moon_4_88": { "file": "assets/ui/ui_moon_4_88.png", "type": "single", "frameW": 88, "frameH": 88 },
 "ui_moon_5": { "file": "assets/ui/ui_moon_5.png", "type": "single", "frameW": 64, "frameH": 64 },
 "ui_moon_5_88": { "file": "assets/ui/ui_moon_5_88.png", "type": "single", "frameW": 88, "frameH": 88 },
 "ui_moon_6": { "file": "assets/ui/ui_moon_6.png", "type": "single", "frameW": 64, "frameH": 64 },
 "ui_moon_6_88": { "file": "assets/ui/ui_moon_6_88.png", "type": "single", "frameW": 88, "frameH": 88 },
 "ui_moon_7": { "file": "assets/ui/ui_moon_7.png", "type": "single", "frameW": 64, "frameH": 64 },
 "ui_moon_7_88": { "file": "assets/ui/ui_moon_7_88.png", "type": "single", "frameW": 88, "frameH": 88 },
 "ui_moon_dial_320": { "file": "assets/ui/ui_moon_dial_320.png", "type": "single", "frameW": 320, "frameH": 320 },
 "ui_moon_dial_424": { "file": "assets/ui/ui_moon_dial_424.png", "type": "single", "frameW": 424, "frameH": 424 },
 "ui_moon_window_on_320": { "file": "assets/ui/ui_moon_window_on_320.png", "type": "single", "frameW": 76, "frameH": 76 },
 "ui_moon_window_on_424": { "file": "assets/ui/ui_moon_window_on_424.png", "type": "single", "frameW": 100, "frameH": 100 },
 "ui_c06_moon_wall": { "file": "assets/ui/ui_moon_wall_960x540.webp", "type": "single", "frameW": 960, "frameH": 540 },
 "obj_c06_seedjar_v0713": { "file": "assets/ui/obj_c06_seedjar_v0713.png", "type": "single", "frameW": 60, "frameH": 44 },
 "obj_c06_driftwood_1": { "file": "assets/ui/obj_c06_driftwood_1.png", "type": "single", "frameW": 60, "frameH": 37 },
 "obj_c06_driftwood_2": { "file": "assets/ui/obj_c06_driftwood_2.png", "type": "single", "frameW": 60, "frameH": 42 },
 "obj_c06_driftwood_3": { "file": "assets/ui/obj_c06_driftwood_3.png", "type": "single", "frameW": 57, "frameH": 52 },
 "obj_c06_driftwood_4": { "file": "assets/ui/obj_c06_driftwood_4.png", "type": "single", "frameW": 48, "frameH": 52 },
 "obj_c06_driftwood_5": { "file": "assets/ui/obj_c06_driftwood_5.png", "type": "single", "frameW": 60, "frameH": 45 },
 "ui_c06_gull_gear": { "file": "assets/ui/ui_c06_gull_gear.png", "type": "single", "frameW": 40, "frameH": 40 },
 "ui_c06_wood_1": { "file": "assets/ui/ui_c06_wood_1.png", "type": "single", "frameW": 64, "frameH": 64 },
 "ui_c06_wood_1_96": { "file": "assets/ui/ui_c06_wood_1_96.png", "type": "single", "frameW": 96, "frameH": 96 },
 "ui_c06_wood_2": { "file": "assets/ui/ui_c06_wood_2.png", "type": "single", "frameW": 64, "frameH": 64 },
 "ui_c06_wood_2_96": { "file": "assets/ui/ui_c06_wood_2_96.png", "type": "single", "frameW": 96, "frameH": 96 },
 "ui_c06_wood_3": { "file": "assets/ui/ui_c06_wood_3.png", "type": "single", "frameW": 64, "frameH": 64 },
 "ui_c06_wood_3_96": { "file": "assets/ui/ui_c06_wood_3_96.png", "type": "single", "frameW": 96, "frameH": 96 },
 "ui_c06_wood_4": { "file": "assets/ui/ui_c06_wood_4.png", "type": "single", "frameW": 64, "frameH": 64 },
 "ui_c06_wood_4_96": { "file": "assets/ui/ui_c06_wood_4_96.png", "type": "single", "frameW": 96, "frameH": 96 },
 "ui_c06_wood_5": { "file": "assets/ui/ui_c06_wood_5.png", "type": "single", "frameW": 64, "frameH": 64 },
 "ui_c06_wood_5_96": { "file": "assets/ui/ui_c06_wood_5_96.png", "type": "single", "frameW": 96, "frameH": 96 },
 "ui_c06_woodshadow_1": { "file": "assets/ui/ui_c06_woodshadow_1.png", "type": "single", "frameW": 64, "frameH": 64 },
 "ui_c06_woodshadow_1_96": { "file": "assets/ui/ui_c06_woodshadow_1_96.png", "type": "single", "frameW": 96, "frameH": 96 },
 "ui_c06_woodshadow_2": { "file": "assets/ui/ui_c06_woodshadow_2.png", "type": "single", "frameW": 64, "frameH": 64 },
 "ui_c06_woodshadow_2_96": { "file": "assets/ui/ui_c06_woodshadow_2_96.png", "type": "single", "frameW": 96, "frameH": 96 },
 "ui_c06_woodshadow_3": { "file": "assets/ui/ui_c06_woodshadow_3.png", "type": "single", "frameW": 64, "frameH": 64 },
 "ui_c06_woodshadow_3_96": { "file": "assets/ui/ui_c06_woodshadow_3_96.png", "type": "single", "frameW": 96, "frameH": 96 },
 "ui_c06_woodshadow_4": { "file": "assets/ui/ui_c06_woodshadow_4.png", "type": "single", "frameW": 64, "frameH": 64 },
 "ui_c06_woodshadow_4_96": { "file": "assets/ui/ui_c06_woodshadow_4_96.png", "type": "single", "frameW": 96, "frameH": 96 },
 "ui_c06_woodshadow_5": { "file": "assets/ui/ui_c06_woodshadow_5.png", "type": "single", "frameW": 64, "frameH": 64 },
 "ui_c06_woodshadow_5_96": { "file": "assets/ui/ui_c06_woodshadow_5_96.png", "type": "single", "frameW": 96, "frameH": 96 },
 "gate_e03_cave_closed": { "file": "assets/ui/gate_e03_cave_closed.png", "type": "single", "frameW": 112, "frameH": 99 },
 "gate_e03_cave_closed_L": { "file": "assets/ui/gate_e03_cave_closed_L.png", "type": "single", "frameW": 64, "frameH": 99 },
 "gate_e03_cave_closed_R": { "file": "assets/ui/gate_e03_cave_closed_R.png", "type": "single", "frameW": 64, "frameH": 99 },
 "gate_e03_cave_open": { "file": "assets/ui/gate_e03_cave_open.png", "type": "single", "frameW": 112, "frameH": 99 },
 "gate_e03_cave_open_L": { "file": "assets/ui/gate_e03_cave_open_L.png", "type": "single", "frameW": 64, "frameH": 99 },
 "gate_e03_cave_open_R": { "file": "assets/ui/gate_e03_cave_open_R.png", "type": "single", "frameW": 64, "frameH": 99 },
 "gate_e03_yongan_closed": { "file": "assets/ui/gate_e03_yongan_closed.png", "type": "single", "frameW": 104, "frameH": 94 },
 "gate_e03_yongan_closed_L": { "file": "assets/ui/gate_e03_yongan_closed_L.png", "type": "single", "frameW": 56, "frameH": 94 },
 "gate_e03_yongan_closed_R": { "file": "assets/ui/gate_e03_yongan_closed_R.png", "type": "single", "frameW": 56, "frameH": 94 },
 "gate_e03_yongan_open": { "file": "assets/ui/gate_e03_yongan_open.png", "type": "single", "frameW": 104, "frameH": 94 },
 "gate_e03_yongan_open_L": { "file": "assets/ui/gate_e03_yongan_open_L.png", "type": "single", "frameW": 56, "frameH": 94 },
 "gate_e03_yongan_open_R": { "file": "assets/ui/gate_e03_yongan_open_R.png", "type": "single", "frameW": 56, "frameH": 94 },
 "gate_lampdoor_closed_0": { "file": "assets/ui/gate_lampdoor_closed_0.png", "type": "single", "frameW": 132, "frameH": 92 },
 "gate_lampdoor_closed_0_L": { "file": "assets/ui/gate_lampdoor_closed_0_L.png", "type": "single", "frameW": 84, "frameH": 92 },
 "gate_lampdoor_closed_0_R": { "file": "assets/ui/gate_lampdoor_closed_0_R.png", "type": "single", "frameW": 84, "frameH": 92 },
 "gate_lampdoor_closed_1": { "file": "assets/ui/gate_lampdoor_closed_1.png", "type": "single", "frameW": 132, "frameH": 92 },
 "gate_lampdoor_closed_1_L": { "file": "assets/ui/gate_lampdoor_closed_1_L.png", "type": "single", "frameW": 84, "frameH": 92 },
 "gate_lampdoor_closed_1_R": { "file": "assets/ui/gate_lampdoor_closed_1_R.png", "type": "single", "frameW": 84, "frameH": 92 },
 "gate_lampdoor_closed_2": { "file": "assets/ui/gate_lampdoor_closed_2.png", "type": "single", "frameW": 132, "frameH": 92 },
 "gate_lampdoor_closed_2_L": { "file": "assets/ui/gate_lampdoor_closed_2_L.png", "type": "single", "frameW": 84, "frameH": 92 },
 "gate_lampdoor_closed_2_R": { "file": "assets/ui/gate_lampdoor_closed_2_R.png", "type": "single", "frameW": 84, "frameH": 92 },
 "gate_lampdoor_closed_3": { "file": "assets/ui/gate_lampdoor_closed_3.png", "type": "single", "frameW": 132, "frameH": 92 },
 "gate_lampdoor_closed_3_L": { "file": "assets/ui/gate_lampdoor_closed_3_L.png", "type": "single", "frameW": 84, "frameH": 92 },
 "gate_lampdoor_closed_3_R": { "file": "assets/ui/gate_lampdoor_closed_3_R.png", "type": "single", "frameW": 84, "frameH": 92 },
 "gate_lampdoor_open": { "file": "assets/ui/gate_lampdoor_open.png", "type": "single", "frameW": 132, "frameH": 92 },
 "gate_lampdoor_open_L": { "file": "assets/ui/gate_lampdoor_open_L.png", "type": "single", "frameW": 84, "frameH": 92 },
 "gate_lampdoor_open_R": { "file": "assets/ui/gate_lampdoor_open_R.png", "type": "single", "frameW": 84, "frameH": 92 },
 "gate_moondoor_closed": { "file": "assets/ui/gate_moondoor_closed.png", "type": "single", "frameW": 132, "frameH": 93 },
 "gate_moondoor_closed_L": { "file": "assets/ui/gate_moondoor_closed_L.png", "type": "single", "frameW": 84, "frameH": 93 },
 "gate_moondoor_closed_R": { "file": "assets/ui/gate_moondoor_closed_R.png", "type": "single", "frameW": 84, "frameH": 93 },
 "gate_moondoor_open": { "file": "assets/ui/gate_moondoor_open.png", "type": "single", "frameW": 132, "frameH": 93 },
 "gate_moondoor_open_L": { "file": "assets/ui/gate_moondoor_open_L.png", "type": "single", "frameW": 84, "frameH": 93 },
 "gate_moondoor_open_R": { "file": "assets/ui/gate_moondoor_open_R.png", "type": "single", "frameW": 84, "frameH": 93 },
 "gate_stonebars_closed": { "file": "assets/ui/gate_stonebars_closed.png", "type": "single", "frameW": 116, "frameH": 103 },
 "gate_stonebars_closed_L": { "file": "assets/ui/gate_stonebars_closed_L.png", "type": "single", "frameW": 68, "frameH": 103 },
 "gate_stonebars_closed_R": { "file": "assets/ui/gate_stonebars_closed_R.png", "type": "single", "frameW": 68, "frameH": 103 },
 "gate_stonebars_open": { "file": "assets/ui/gate_stonebars_open.png", "type": "single", "frameW": 116, "frameH": 103 },
 "gate_stonebars_open_L": { "file": "assets/ui/gate_stonebars_open_L.png", "type": "single", "frameW": 68, "frameH": 103 },
 "gate_stonebars_open_R": { "file": "assets/ui/gate_stonebars_open_R.png", "type": "single", "frameW": 68, "frameH": 103 },
 "obj_lampdoor_b_on": { "file": "assets/ui/obj_lampdoor_b_on.png", "type": "single", "frameW": 29, "frameH": 30 },
 "obj_lampdoor_w_on": { "file": "assets/ui/obj_lampdoor_w_on.png", "type": "single", "frameW": 29, "frameH": 32 },
 "obj_lampdoor_y_on": { "file": "assets/ui/obj_lampdoor_y_on.png", "type": "single", "frameW": 28, "frameH": 32 },
 "fx_beam_h_0": { "file": "assets/ui/fx_beam_h_0.png", "type": "single", "frameW": 48, "frameH": 48 },
 "fx_beam_h_1": { "file": "assets/ui/fx_beam_h_1.png", "type": "single", "frameW": 48, "frameH": 48 },
 "fx_beam_turn_ne_0": { "file": "assets/ui/fx_beam_turn_ne_0.png", "type": "single", "frameW": 48, "frameH": 48 },
 "fx_beam_turn_ne_1": { "file": "assets/ui/fx_beam_turn_ne_1.png", "type": "single", "frameW": 48, "frameH": 48 },
 "fx_beam_turn_nw_0": { "file": "assets/ui/fx_beam_turn_nw_0.png", "type": "single", "frameW": 48, "frameH": 48 },
 "fx_beam_turn_nw_1": { "file": "assets/ui/fx_beam_turn_nw_1.png", "type": "single", "frameW": 48, "frameH": 48 },
 "fx_beam_turn_se_0": { "file": "assets/ui/fx_beam_turn_se_0.png", "type": "single", "frameW": 48, "frameH": 48 },
 "fx_beam_turn_se_1": { "file": "assets/ui/fx_beam_turn_se_1.png", "type": "single", "frameW": 48, "frameH": 48 },
 "fx_beam_turn_sw_0": { "file": "assets/ui/fx_beam_turn_sw_0.png", "type": "single", "frameW": 48, "frameH": 48 },
 "fx_beam_turn_sw_1": { "file": "assets/ui/fx_beam_turn_sw_1.png", "type": "single", "frameW": 48, "frameH": 48 },
 "fx_beam_v_0": { "file": "assets/ui/fx_beam_v_0.png", "type": "single", "frameW": 48, "frameH": 48 },
 "fx_beam_v_1": { "file": "assets/ui/fx_beam_v_1.png", "type": "single", "frameW": 48, "frameH": 48 },
 "obj_c06_busstop_off": { "file": "assets/ui/obj_c06_busstop_off.png", "type": "single", "frameW": 48, "frameH": 96 },
 "obj_c06_busstop_on": { "file": "assets/ui/obj_c06_busstop_on.png", "type": "single", "frameW": 48, "frameH": 96 },
 "obj_c06_stepplate_first_off": { "file": "assets/ui/obj_c06_stepplate_first_off.png", "type": "single", "frameW": 56, "frameH": 48 },
 "obj_c06_stepplate_first_on": { "file": "assets/ui/obj_c06_stepplate_first_on.png", "type": "single", "frameW": 56, "frameH": 48 },
 "obj_c06_stepplate_full_off": { "file": "assets/ui/obj_c06_stepplate_full_off.png", "type": "single", "frameW": 56, "frameH": 48 },
 "obj_c06_stepplate_full_on": { "file": "assets/ui/obj_c06_stepplate_full_on.png", "type": "single", "frameW": 56, "frameH": 48 },
 "obj_c06_stepplate_last_off": { "file": "assets/ui/obj_c06_stepplate_last_off.png", "type": "single", "frameW": 56, "frameH": 48 },
 "obj_c06_stepplate_last_on": { "file": "assets/ui/obj_c06_stepplate_last_on.png", "type": "single", "frameW": 56, "frameH": 48 },
 "obj_c06_stepplate_new_off": { "file": "assets/ui/obj_c06_stepplate_new_off.png", "type": "single", "frameW": 56, "frameH": 48 },
 "obj_c06_stepplate_new_on": { "file": "assets/ui/obj_c06_stepplate_new_on.png", "type": "single", "frameW": 56, "frameH": 48 },
 "obj_e01_cover_00": { "file": "assets/ui/obj_e01_cover_00.png", "type": "single", "frameW": 96, "frameH": 72 },
 "obj_e01_cover_01": { "file": "assets/ui/obj_e01_cover_01.png", "type": "single", "frameW": 96, "frameH": 72 },
 "obj_e01_cover_02": { "file": "assets/ui/obj_e01_cover_02.png", "type": "single", "frameW": 96, "frameH": 72 },
 "obj_e01_cover_03": { "file": "assets/ui/obj_e01_cover_03.png", "type": "single", "frameW": 96, "frameH": 72 },
 "obj_e01_cover_04": { "file": "assets/ui/obj_e01_cover_04.png", "type": "single", "frameW": 96, "frameH": 72 },
 "obj_e01_cover_05": { "file": "assets/ui/obj_e01_cover_05.png", "type": "single", "frameW": 96, "frameH": 72 },
 "obj_e01_cover_06": { "file": "assets/ui/obj_e01_cover_06.png", "type": "single", "frameW": 96, "frameH": 72 },
 "obj_e01_cover_07": { "file": "assets/ui/obj_e01_cover_07.png", "type": "single", "frameW": 96, "frameH": 72 },
 "obj_e01_cover_08": { "file": "assets/ui/obj_e01_cover_08.png", "type": "single", "frameW": 96, "frameH": 72 },
 "obj_e01_cover_09": { "file": "assets/ui/obj_e01_cover_09.png", "type": "single", "frameW": 96, "frameH": 72 },
 "obj_e01_cover_10": { "file": "assets/ui/obj_e01_cover_10.png", "type": "single", "frameW": 96, "frameH": 72 },
 "obj_e01_cover_11": { "file": "assets/ui/obj_e01_cover_11.png", "type": "single", "frameW": 96, "frameH": 72 },
 "obj_e01_cover_12": { "file": "assets/ui/obj_e01_cover_12.png", "type": "single", "frameW": 96, "frameH": 72 },
 "obj_e01_cover_13": { "file": "assets/ui/obj_e01_cover_13.png", "type": "single", "frameW": 96, "frameH": 72 },
 "obj_e01_cover_14": { "file": "assets/ui/obj_e01_cover_14.png", "type": "single", "frameW": 96, "frameH": 72 },
 "obj_e01_cover_15": { "file": "assets/ui/obj_e01_cover_15.png", "type": "single", "frameW": 96, "frameH": 72 },
 "obj_e01_cover_16": { "file": "assets/ui/obj_e01_cover_16.png", "type": "single", "frameW": 96, "frameH": 72 },
 "obj_e01_cover_17": { "file": "assets/ui/obj_e01_cover_17.png", "type": "single", "frameW": 96, "frameH": 72 },
 "obj_e01_cover_18": { "file": "assets/ui/obj_e01_cover_18.png", "type": "single", "frameW": 96, "frameH": 72 },
 "obj_e01_cover_19": { "file": "assets/ui/obj_e01_cover_19.png", "type": "single", "frameW": 96, "frameH": 72 },
 "obj_e01_cover_20": { "file": "assets/ui/obj_e01_cover_20.png", "type": "single", "frameW": 96, "frameH": 72 },
 "obj_e01_cover_21": { "file": "assets/ui/obj_e01_cover_21.png", "type": "single", "frameW": 96, "frameH": 72 },
 "obj_e01_cover_22": { "file": "assets/ui/obj_e01_cover_22.png", "type": "single", "frameW": 96, "frameH": 72 },
 "obj_e01_cover_23": { "file": "assets/ui/obj_e01_cover_23.png", "type": "single", "frameW": 96, "frameH": 72 },
 "obj_e01_cover_24": { "file": "assets/ui/obj_e01_cover_24.png", "type": "single", "frameW": 96, "frameH": 72 },
 "obj_e01_cover_25": { "file": "assets/ui/obj_e01_cover_25.png", "type": "single", "frameW": 96, "frameH": 72 },
 "obj_e01_cover_26": { "file": "assets/ui/obj_e01_cover_26.png", "type": "single", "frameW": 96, "frameH": 72 },
 "obj_e01_cover_27": { "file": "assets/ui/obj_e01_cover_27.png", "type": "single", "frameW": 96, "frameH": 72 },
  "obj_e01_cover_25_v2": { "file": "assets/ui/obj_e01_cover_25_v2.png", "type": "single", "frameW": 48, "frameH": 48 },
  "obj_e01_cover_26_v2": { "file": "assets/ui/obj_e01_cover_26_v2.png", "type": "single", "frameW": 48, "frameH": 48 },
  "obj_e01_cover_27_v2": { "file": "assets/ui/obj_e01_cover_27_v2.png", "type": "single", "frameW": 48, "frameH": 48 },
  "obj_e01_leaves": { "file": "assets/ui/obj_e01_leaves.png", "type": "single", "frameW": 240, "frameH": 264 },
  "obj_e02_cover_0": { "file": "assets/ui/obj_e02_cover_0.png", "type": "single", "frameW": 136, "frameH": 58 },
  "obj_e02_cover_1": { "file": "assets/ui/obj_e02_cover_1.png", "type": "single", "frameW": 136, "frameH": 48 },
  "obj_e02_cover_2": { "file": "assets/ui/obj_e02_cover_2.png", "type": "single", "frameW": 136, "frameH": 48 },
  "obj_e02_cover_3": { "file": "assets/ui/obj_e02_cover_3.png", "type": "single", "frameW": 136, "frameH": 48 },
  "obj_e02_cover_4": { "file": "assets/ui/obj_e02_cover_4.png", "type": "single", "frameW": 136, "frameH": 48 },
  "obj_e02_cover_5": { "file": "assets/ui/obj_e02_cover_5.png", "type": "single", "frameW": 136, "frameH": 48 },
  "obj_e02_cover_6": { "file": "assets/ui/obj_e02_cover_6.png", "type": "single", "frameW": 66, "frameH": 48 },
  "obj_e02_leaves": { "file": "assets/ui/obj_e02_leaves.png", "type": "single", "frameW": 240, "frameH": 96 },
  "obj_e03_cover_0": { "file": "assets/ui/obj_e03_cover_0.png", "type": "single", "frameW": 48, "frameH": 48 },
  "obj_e03_cover_1": { "file": "assets/ui/obj_e03_cover_1.png", "type": "single", "frameW": 48, "frameH": 74 },
  "obj_e03_cover_2": { "file": "assets/ui/obj_e03_cover_2.png", "type": "single", "frameW": 48, "frameH": 74 },
  "obj_e03_cover_3": { "file": "assets/ui/obj_e03_cover_3.png", "type": "single", "frameW": 48, "frameH": 74 },
  "obj_e03_cover_4": { "file": "assets/ui/obj_e03_cover_4.png", "type": "single", "frameW": 48, "frameH": 74 },
  "obj_e03_cover_5": { "file": "assets/ui/obj_e03_cover_5.png", "type": "single", "frameW": 48, "frameH": 74 },
  "obj_e05_cover_0": { "file": "assets/ui/obj_e05_cover_0.png", "type": "single", "frameW": 136, "frameH": 62 },
  "obj_e05_cover_1": { "file": "assets/ui/obj_e05_cover_1.png", "type": "single", "frameW": 136, "frameH": 48 },
  "obj_e05_cover_2": { "file": "assets/ui/obj_e05_cover_2.png", "type": "single", "frameW": 66, "frameH": 48 },
 "obj_e01_shuttle_bus_off": { "file": "assets/ui/obj_e01_shuttle_bus_off.png", "type": "single", "frameW": 160, "frameH": 93 },
 "obj_e01_shuttle_bus_off_96": { "file": "assets/ui/obj_e01_shuttle_bus_off_96.png", "type": "single", "frameW": 96, "frameH": 56 },
 "obj_e01_shuttle_bus_on": { "file": "assets/ui/obj_e01_shuttle_bus_on.png", "type": "single", "frameW": 160, "frameH": 93 },
 "obj_e01_shuttle_bus_on_96": { "file": "assets/ui/obj_e01_shuttle_bus_on_96.png", "type": "single", "frameW": 96, "frameH": 56 },
 "obj_mirror_e": { "file": "assets/ui/obj_mirror_e.png", "type": "single", "frameW": 56, "frameH": 72 },
 "obj_mirror_n": { "file": "assets/ui/obj_mirror_n.png", "type": "single", "frameW": 56, "frameH": 72 },
 "obj_mirror_s": { "file": "assets/ui/obj_mirror_s.png", "type": "single", "frameW": 56, "frameH": 72 },
 "obj_mirror_w": { "file": "assets/ui/obj_mirror_w.png", "type": "single", "frameW": 56, "frameH": 72 },
 "obj_moonstone_off": { "file": "assets/ui/obj_moonstone_off.png", "type": "single", "frameW": 48, "frameH": 72 },
 "obj_moonstone_on": { "file": "assets/ui/obj_moonstone_on.png", "type": "single", "frameW": 48, "frameH": 72 },
 "gate_t01_path_top_closed": {
  "file": "assets/ui/gate_t01_path_top_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 90
 },
 "gate_t01_path_bottom_closed": {
  "file": "assets/ui/gate_t01_path_bottom_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_k02_park_top_closed": {
  "file": "assets/ui/gate_k02_park_top_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 92
 },
 "gate_k02_park_bottom_closed": {
  "file": "assets/ui/gate_k02_park_bottom_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_k05_tunnel_l_closed": {
  "file": "assets/ui/gate_k05_tunnel_l_closed.png",
  "type": "single",
  "frameW": 76,
  "frameH": 70
 },
 "gate_k05_tunnel_r_closed": {
  "file": "assets/ui/gate_k05_tunnel_r_closed.png",
  "type": "single",
  "frameW": 76,
  "frameH": 70
 },
 "gate_y02_arch_l_closed": {
  "file": "assets/ui/gate_y02_arch_l_closed.png",
  "type": "single",
  "frameW": 74,
  "frameH": 100
 },
 "gate_y02_arch_r_closed": {
  "file": "assets/ui/gate_y02_arch_r_closed.png",
  "type": "single",
  "frameW": 70,
  "frameH": 100
 },
 "gate_y04_tidy_l_closed": {
  "file": "assets/ui/gate_y04_tidy_l_closed.png",
  "type": "single",
  "frameW": 74,
  "frameH": 64
 },
 "gate_y04_tidy_r_closed": {
  "file": "assets/ui/gate_y04_tidy_r_closed.png",
  "type": "single",
  "frameW": 78,
  "frameH": 64
 },
 "gate_yd1_wind_l0_closed": {
  "file": "assets/ui/gate_yd1_wind_l0_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 33
 },
 "gate_yd1_wind_r0_closed": {
  "file": "assets/ui/gate_yd1_wind_r0_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 110
 },
 "gate_yd1_wind_l1_closed": {
  "file": "assets/ui/gate_yd1_wind_l1_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_yd1_wind_r1_closed": {
  "file": "assets/ui/gate_yd1_wind_r1_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_yd1_wind_l2_closed": {
  "file": "assets/ui/gate_yd1_wind_l2_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_yd1_wind_r2_closed": {
  "file": "assets/ui/gate_yd1_wind_r2_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_yd1_wind_l3_closed": {
  "file": "assets/ui/gate_yd1_wind_l3_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_yd1_wind_r3_closed": {
  "file": "assets/ui/gate_yd1_wind_r3_closed.png",
  "type": "single",
  "frameW": 96,
  "frameH": 48
 },
 "gate_yd2_service_top_closed": {
  "file": "assets/ui/gate_yd2_service_top_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 84
 },
 "gate_yd2_service_bottom_closed": {
  "file": "assets/ui/gate_yd2_service_bottom_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_yd2_roomb_l0_closed": {
  "file": "assets/ui/gate_yd2_roomb_l0_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 67
 },
 "gate_yd2_roomb_r0_closed": {
  "file": "assets/ui/gate_yd2_roomb_r0_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 90
 },
 "gate_yd2_roomb_l1_closed": {
  "file": "assets/ui/gate_yd2_roomb_l1_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_yd2_roomb_r1_closed": {
  "file": "assets/ui/gate_yd2_roomb_r1_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_yd2_track_l0_closed": {
  "file": "assets/ui/gate_yd2_track_l0_closed.png",
  "type": "single",
  "frameW": 58,
  "frameH": 64
 },
 "gate_yd2_track_r0_closed": {
  "file": "assets/ui/gate_yd2_track_r0_closed.png",
  "type": "single",
  "frameW": 50,
  "frameH": 64
 },
 "gate_yd2_track_l1_closed": {
  "file": "assets/ui/gate_yd2_track_l1_closed.png",
  "type": "single",
  "frameW": 58,
  "frameH": 48
 },
 "gate_yd2_track_r1_closed": {
  "file": "assets/ui/gate_yd2_track_r1_closed.png",
  "type": "single",
  "frameW": 50,
  "frameH": 48
 },
 "gate_yd2_mainc_l0_closed": {
  "file": "assets/ui/gate_yd2_mainc_l0_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 77
 },
 "gate_yd2_mainc_r0_closed": {
  "file": "assets/ui/gate_yd2_mainc_r0_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 104
 },
 "gate_yd2_mainc_l1_closed": {
  "file": "assets/ui/gate_yd2_mainc_l1_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_yd2_mainc_r1_closed": {
  "file": "assets/ui/gate_yd2_mainc_r1_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_hd2_secret_l0_closed": {
  "file": "assets/ui/gate_hd2_secret_l0_closed.png",
  "type": "single",
  "frameW": 62,
  "frameH": 46
 },
 "gate_hd2_secret_r0_closed": {
  "file": "assets/ui/gate_hd2_secret_r0_closed.png",
  "type": "single",
  "frameW": 58,
  "frameH": 46
 },
 "gate_hd2_secret_l1_closed": {
  "file": "assets/ui/gate_hd2_secret_l1_closed.png",
  "type": "single",
  "frameW": 60,
  "frameH": 48
 },
 "gate_hd2_secret_r1_closed": {
  "file": "assets/ui/gate_hd2_secret_r1_closed.png",
  "type": "single",
  "frameW": 56,
  "frameH": 48
 },
 "gate_hd2_secret_l2_closed": {
  "file": "assets/ui/gate_hd2_secret_l2_closed.png",
  "type": "single",
  "frameW": 62,
  "frameH": 48
 },
 "gate_hd2_secret_r2_closed": {
  "file": "assets/ui/gate_hd2_secret_r2_closed.png",
  "type": "single",
  "frameW": 58,
  "frameH": 48
 },
 "gate_nd1_front_l_closed": {
  "file": "assets/ui/gate_nd1_front_l_closed.png",
  "type": "single",
  "frameW": 52,
  "frameH": 66
 },
 "gate_nd1_front_r_closed": {
  "file": "assets/ui/gate_nd1_front_r_closed.png",
  "type": "single",
  "frameW": 52,
  "frameH": 66
 },
 "gate_nd1_side_top_closed": {
  "file": "assets/ui/gate_nd1_side_top_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 86
 },
 "gate_nd1_side_bottom_closed": {
  "file": "assets/ui/gate_nd1_side_bottom_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "gate_nd2_bars_bottom_closed": {
  "file": "assets/ui/gate_nd2_bars_bottom_closed.png",
  "type": "single",
  "frameW": 38,
  "frameH": 48
 },
 "gate_nd2_bars_top_closed": {
  "file": "assets/ui/gate_nd2_bars_top_closed.png",
  "type": "single",
  "frameW": 38,
  "frameH": 74
 },
 "obj_y03_bush_58_35": {
  "file": "assets/ui/obj_y03_bush_58_35.png",
  "type": "single",
  "frameW": 86,
  "frameH": 64
 },
 "obj_y03_bush_58_36": {
  "file": "assets/ui/obj_y03_bush_58_36.png",
  "type": "single",
  "frameW": 80,
  "frameH": 66
 },
 "obj_td1_lock": {
  "file": "assets/ui/obj_td1_lock.png",
  "type": "single",
  "frameW": 34,
  "frameH": 30
 },
 "obj_h06_trash_bag": {
  "file": "assets/ui/obj_h06_trash_bag.png",
  "type": "single",
  "frameW": 40,
  "frameH": 34
 },
 "obj_h06_trash_bottle": {
  "file": "assets/ui/obj_h06_trash_bottle.png",
  "type": "single",
  "frameW": 40,
  "frameH": 30
 },
 "obj_h06_trash_can": {
  "file": "assets/ui/obj_h06_trash_can.png",
  "type": "single",
  "frameW": 40,
  "frameH": 32
 },
 "obj_h06_trash_lunchbox": {
  "file": "assets/ui/obj_h06_trash_lunchbox.png",
  "type": "single",
  "frameW": 40,
  "frameH": 35
 },
 "obj_h06_trash_net": {
  "file": "assets/ui/obj_h06_trash_net.png",
  "type": "single",
  "frameW": 40,
  "frameH": 32
 },
 "obj_hd1_card_rack": {
  "file": "assets/ui/obj_hd1_card_rack.png",
  "type": "single",
  "frameW": 66,
  "frameH": 25
 },
 "obj_hd1_map_half": {
  "file": "assets/ui/obj_hd1_map_half.png",
  "type": "single",
  "frameW": 38,
  "frameH": 44
 },
 "obj_wl_lantern_1": {
  "file": "assets/ui/obj_wl_lantern_1.png",
  "type": "single",
  "frameW": 42,
  "frameH": 37
 },
 "obj_wl_lantern_2": {
  "file": "assets/ui/obj_wl_lantern_2.png",
  "type": "single",
  "frameW": 42,
  "frameH": 32
 },
 "obj_wl_lantern_3": {
  "file": "assets/ui/obj_wl_lantern_3.png",
  "type": "single",
  "frameW": 42,
  "frameH": 37
 },
 "obj_y03_photo_family": {
  "file": "assets/ui/obj_y03_photo_family.png",
  "type": "single",
  "frameW": 46,
  "frameH": 38
 },
 "obj_y03_photo_forest": {
  "file": "assets/ui/obj_y03_photo_forest.png",
  "type": "single",
  "frameW": 46,
  "frameH": 38
 },
 "obj_y03_photo_pond": {
  "file": "assets/ui/obj_y03_photo_pond.png",
  "type": "single",
  "frameW": 46,
  "frameH": 38
 },
 "obj_y03_photo_station": {
  "file": "assets/ui/obj_y03_photo_station.png",
  "type": "single",
  "frameW": 46,
  "frameH": 38
 },
 "obj_y03_photo_train": {
  "file": "assets/ui/obj_y03_photo_train.png",
  "type": "single",
  "frameW": 46,
  "frameH": 38
 },
 "obj_c04_robe": {
  "file": "assets/ui/obj_c04_robe.png",
  "type": "single",
  "frameW": 156,
  "frameH": 66
 },
 "obj_yd2_blueprint": {
  "file": "assets/ui/obj_yd2_blueprint.png",
  "type": "single",
  "frameW": 60,
  "frameH": 45
 },
 "obj_yk1_raft": {
  "file": "assets/ui/obj_yk1_raft.png",
  "type": "sheet",
  "cols": 3,
  "frameW": 96,
  "frameH": 96,
  "rows": ["horizontal", "vertical"]
 },
 "obj_yk1_raft_pole": {
  "file": "assets/ui/obj_yk1_raft_pole.png",
  "type": "sheet",
  "cols": 3,
  "frameW": 96,
  "frameH": 128,
  "rows": ["down", "left", "right", "up"]
 },
 "obj_yk1_shard_1": {
  "file": "assets/ui/obj_yk1_shard_1.png",
  "type": "single",
  "frameW": 32,
  "frameH": 27
 },
 "obj_yk1_shard_2": {
  "file": "assets/ui/obj_yk1_shard_2.png",
  "type": "single",
  "frameW": 31,
  "frameH": 28
 },
 "obj_yk1_shard_3": {
  "file": "assets/ui/obj_yk1_shard_3.png",
  "type": "single",
  "frameW": 30,
  "frameH": 28
 },
 "obj_yk1_shard_4": {
  "file": "assets/ui/obj_yk1_shard_4.png",
  "type": "single",
  "frameW": 32,
  "frameH": 25
 },
 "ui_hd1_card_bottle": {
  "file": "assets/ui/ui_hd1_card_bottle.png",
  "type": "single",
  "frameW": 144,
  "frameH": 144
 },
 "ui_hd1_card_fish": {
  "file": "assets/ui/ui_hd1_card_fish.png",
  "type": "single",
  "frameW": 144,
  "frameH": 144
 },
 "ui_hd1_card_snail": {
  "file": "assets/ui/ui_hd1_card_snail.png",
  "type": "single",
  "frameW": 144,
  "frameH": 144
 },
 "ui_hd1_card_strider": {
  "file": "assets/ui/ui_hd1_card_strider.png",
  "type": "single",
  "frameW": 144,
  "frameH": 144
 },
 "ui_hd1_shadow_basket": {
  "file": "assets/ui/ui_hd1_shadow_basket.png",
  "type": "single",
  "frameW": 96,
  "frameH": 96
 },
 "ui_hd1_shadow_clip": {
  "file": "assets/ui/ui_hd1_shadow_clip.png",
  "type": "single",
  "frameW": 96,
  "frameH": 96
 },
 "ui_hd1_shadow_hat": {
  "file": "assets/ui/ui_hd1_shadow_hat.png",
  "type": "single",
  "frameW": 96,
  "frameH": 96
 },
 "ui_hd1_shadow_rope": {
  "file": "assets/ui/ui_hd1_shadow_rope.png",
  "type": "single",
  "frameW": 96,
  "frameH": 96
 },
 "ui_hd1_shadow_stool": {
  "file": "assets/ui/ui_hd1_shadow_stool.png",
  "type": "single",
  "frameW": 96,
  "frameH": 96
 },
 "ui_hd1_tool_basket": {
  "file": "assets/ui/ui_hd1_tool_basket.png",
  "type": "single",
  "frameW": 96,
  "frameH": 96
 },
 "ui_hd1_tool_clip": {
  "file": "assets/ui/ui_hd1_tool_clip.png",
  "type": "single",
  "frameW": 96,
  "frameH": 96
 },
 "ui_hd1_tool_hat": {
  "file": "assets/ui/ui_hd1_tool_hat.png",
  "type": "single",
  "frameW": 96,
  "frameH": 96
 },
 "ui_hd1_tool_rope": {
  "file": "assets/ui/ui_hd1_tool_rope.png",
  "type": "single",
  "frameW": 96,
  "frameH": 96
 },
 "ui_hd1_tool_stool": {
  "file": "assets/ui/ui_hd1_tool_stool.png",
  "type": "single",
  "frameW": 96,
  "frameH": 96
 },
 "obj_hd_cover_HD1_0": {
  "file": "assets/ui/obj_hd_cover_HD1_0.png",
  "type": "single",
  "frameW": 48,
  "frameH": 72
 },
 "obj_hd_cover_HD1_1": {
  "file": "assets/ui/obj_hd_cover_HD1_1.png",
  "type": "single",
  "frameW": 48,
  "frameH": 72
 },
 "obj_hd_cover_HD1_2": {
  "file": "assets/ui/obj_hd_cover_HD1_2.png",
  "type": "single",
  "frameW": 48,
  "frameH": 72
 },
 "obj_kd1_crack_46_31": {
  "file": "assets/ui/obj_kd1_crack_46_31.png",
  "type": "single",
  "frameW": 64,
  "frameH": 48
 },
 "obj_kd1_crack_47_31": {
  "file": "assets/ui/obj_kd1_crack_47_31.png",
  "type": "single",
  "frameW": 76,
  "frameH": 48
 },
 "obj_kd1_crack_47_32": {
  "file": "assets/ui/obj_kd1_crack_47_32.png",
  "type": "single",
  "frameW": 76,
  "frameH": 48
 },
 "obj_kd1_crack_47_33": {
  "file": "assets/ui/obj_kd1_crack_47_33.png",
  "type": "single",
  "frameW": 76,
  "frameH": 48
 },
 "gate_h05_mouth_l_closed": {
  "file": "assets/ui/gate_h05_mouth_l_closed.png",
  "type": "single",
  "frameW": 68,
  "frameH": 143
 },
 "gate_h05_mouth_r_closed": {
  "file": "assets/ui/gate_h05_mouth_r_closed.png",
  "type": "single",
  "frameW": 68,
  "frameH": 143
 },
 "gate_hd1_bars_l_top": {
  "file": "assets/ui/gate_hd1_bars_l_top.png",
  "type": "single",
  "frameW": 60,
  "frameH": 55
 },
 "gate_hd1_bars_l_low": {
  "file": "assets/ui/gate_hd1_bars_l_low.png",
  "type": "single",
  "frameW": 60,
  "frameH": 48
 },
 "gate_hd1_bars_r_top": {
  "file": "assets/ui/gate_hd1_bars_r_top.png",
  "type": "single",
  "frameW": 60,
  "frameH": 55
 },
 "gate_hd1_bars_r_low": {
  "file": "assets/ui/gate_hd1_bars_r_low.png",
  "type": "single",
  "frameW": 60,
  "frameH": 48
 },
 "gate_kd1_code_l_closed": {
  "file": "assets/ui/gate_kd1_code_l_closed.png",
  "type": "single",
  "frameW": 120,
  "frameH": 70
 },
 "gate_kd1_code_r_closed": {
  "file": "assets/ui/gate_kd1_code_r_closed.png",
  "type": "single",
  "frameW": 92,
  "frameH": 70
 },
 "chest_normal_closed": {
  "file": "assets/ui/chest_normal_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "chest_normal_open": {
  "file": "assets/ui/chest_normal_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "chest_hidden_closed": {
  "file": "assets/ui/chest_hidden_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "chest_hidden_open": {
  "file": "assets/ui/chest_hidden_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "chest_prank_closed": {
  "file": "assets/ui/chest_prank_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "chest_prank_open": {
  "file": "assets/ui/chest_prank_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "chest_puzzle_closed": {
  "file": "assets/ui/chest_puzzle_closed.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "chest_puzzle_open": {
  "file": "assets/ui/chest_puzzle_open.png",
  "type": "single",
  "frameW": 48,
  "frameH": 48
 },
 "item_c01_almond": {
  "file": "assets/items/item_c01_almond.png",
  "type": "icon",
  "frameW": 28,
  "frameH": 32
 },
 "item_c01_bamboo": {
  "file": "assets/items/item_c01_bamboo.png",
  "type": "icon",
  "frameW": 28,
  "frameH": 32
 },
 "item_c01_baton": {
  "file": "assets/items/item_c01_baton.png",
  "type": "icon",
  "frameW": 29,
  "frameH": 32
 },
 "item_c01_bittertea": {
  "file": "assets/items/item_c01_bittertea.png",
  "type": "icon",
  "frameW": 25,
  "frameH": 32
 },
 "item_c04_potion": {
  "file": "assets/items/item_c04_potion.png",
  "type": "icon",
  "frameW": 28,
  "frameH": 32
 },
 "item_c04_guide_card": {
  "file": "assets/items/item_c04_guide_card.png",
  "type": "icon",
  "frameW": 26,
  "frameH": 32
 },
 "item_c04_candy": {
  "file": "assets/items/item_c04_candy.png",
  "type": "icon",
  "frameW": 38,
  "frameH": 32
 },
 "item_c04_meibu": {
  "file": "assets/items/item_c04_meibu.png",
  "type": "icon",
  "frameW": 36,
  "frameH": 32
 },
 "item_c04_halfpotion": {
  "file": "assets/items/item_c04_halfpotion.png",
  "type": "icon",
  "frameW": 24,
  "frameH": 32
 },
 "item_c04_smoke": {
  "file": "assets/items/item_c04_smoke.png",
  "type": "icon",
  "frameW": 31,
  "frameH": 32
 },
 "item_c04_sword": {
  "file": "assets/items/item_c04_sword.png",
  "type": "icon",
  "frameW": 33,
  "frameH": 32
 },
 "item_c04_axe": {
  "file": "assets/items/item_c04_axe.png",
  "type": "icon",
  "frameW": 29,
  "frameH": 32
 },
 "item_c04_gloves": {
  "file": "assets/items/item_c04_gloves.png",
  "type": "icon",
  "frameW": 27,
  "frameH": 32
 },
 "item_c04_staff": {
  "file": "assets/items/item_c04_staff.png",
  "type": "icon",
  "frameW": 28,
  "frameH": 32
 },
 "item_c04_bow": {
  "file": "assets/items/item_c04_bow.png",
  "type": "icon",
  "frameW": 31,
  "frameH": 32
 },
 "item_c04_clapper": {
  "file": "assets/items/item_c04_clapper.png",
  "type": "icon",
  "frameW": 31,
  "frameH": 32
 },
 "item_c04_strawwhip": {
  "file": "assets/items/item_c04_strawwhip.png",
  "type": "icon",
  "frameW": 34,
  "frameH": 32
 },
 "item_c04_dart": {
  "file": "assets/items/item_c04_dart.png",
  "type": "icon",
  "frameW": 31,
  "frameH": 32
 },
 "item_c04_heavy": {
  "file": "assets/items/item_c04_heavy.png",
  "type": "icon",
  "frameW": 31,
  "frameH": 32
 },
 "item_c04_light": {
  "file": "assets/items/item_c04_light.png",
  "type": "icon",
  "frameW": 25,
  "frameH": 32
 },
 "item_c04_robe": {
  "file": "assets/items/item_c04_robe.png",
  "type": "icon",
  "frameW": 29,
  "frameH": 32
 },
 "item_c04_pump": {
  "file": "assets/items/item_c04_pump.png",
  "type": "icon",
  "frameW": 29,
  "frameH": 32
 },
 "item_c04_hat": {
  "file": "assets/items/item_c04_hat.png",
  "type": "icon",
  "frameW": 31,
  "frameH": 32
 },
 "item_c04_fine_staff": {
  "file": "assets/items/item_c04_fine_staff.png",
  "type": "icon",
  "frameW": 29,
  "frameH": 32
 },
 "item_c04_fine_heavy": {
  "file": "assets/items/item_c04_fine_heavy.png",
  "type": "icon",
  "frameW": 32,
  "frameH": 32
 },
 "item_c01_cake": {
  "file": "assets/items/item_c01_cake.png",
  "type": "icon",
  "frameW": 34,
  "frameH": 32
 },
 "item_c01_candy": {
  "file": "assets/items/item_c01_candy.png",
  "type": "icon",
  "frameW": 36,
  "frameH": 32
 },
 "item_c01_cap": {
  "file": "assets/items/item_c01_cap.png",
  "type": "icon",
  "frameW": 38,
  "frameH": 32
 },
 "item_c01_dart_rope": {
  "file": "assets/items/item_c01_dart_rope.png",
  "type": "icon",
  "frameW": 28,
  "frameH": 32
 },
 "item_c01_detox": {
  "file": "assets/items/item_c01_detox.png",
  "type": "icon",
  "frameW": 28,
  "frameH": 32
 },
 "item_c01_herbtea": {
  "file": "assets/items/item_c01_herbtea.png",
  "type": "icon",
  "frameW": 25,
  "frameH": 32
 },
 "item_c01_lens_rod": {
  "file": "assets/items/item_c01_lens_rod.png",
  "type": "icon",
  "frameW": 29,
  "frameH": 32
 },
 "item_c01_letter_knife": {
  "file": "assets/items/item_c01_letter_knife.png",
  "type": "icon",
  "frameW": 29,
  "frameH": 32
 },
 "item_c01_longan": {
  "file": "assets/items/item_c01_longan.png",
  "type": "icon",
  "frameW": 33,
  "frameH": 32
 },
 "item_c01_noodle": {
  "file": "assets/items/item_c01_noodle.png",
  "type": "icon",
  "frameW": 29,
  "frameH": 32
 },
 "item_c01_raincape": {
  "file": "assets/items/item_c01_raincape.png",
  "type": "icon",
  "frameW": 28,
  "frameH": 32
 },
 "item_c01_shoes": {
  "file": "assets/items/item_c01_shoes.png",
  "type": "icon",
  "frameW": 38,
  "frameH": 32
 },
 "item_c01_smoke": {
  "file": "assets/items/item_c01_smoke.png",
  "type": "icon",
  "frameW": 35,
  "frameH": 32
 },
 "item_c01_ticket": {
  "file": "assets/items/item_c01_ticket.png",
  "type": "icon",
  "frameW": 38,
  "frameH": 32
 },
 "item_c01_vest": {
  "file": "assets/items/item_c01_vest.png",
  "type": "icon",
  "frameW": 29,
  "frameH": 32
 },
 "item_cloth": {
  "file": "assets/items/item_cloth.png",
  "type": "icon",
  "frameW": 33,
  "frameH": 32
 },
 "item_herb_leaf": {
  "file": "assets/items/item_herb_leaf.png",
  "type": "icon",
  "frameW": 32,
  "frameH": 32
 },
 "item_starter_stick": {
  "file": "assets/items/item_starter_stick.png",
  "type": "icon",
  "frameW": 29,
  "frameH": 32
 },
 "item_star_gear": {
  "file": "assets/items/item_star_gear.png",
  "type": "icon",
  "frameW": 32,
  "frameH": 32
 },
 "npc_c01_boatman": {
  "file": "assets/npcs/npc_c01_boatman.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "npc_c01_bpl_uncle": {
  "file": "assets/npcs/npc_c01_bpl_uncle.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "npc_c01_npm_volunteer": {
  "file": "assets/npcs/npc_c01_npm_volunteer.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "npc_c01_patrol": {
  "file": "assets/npcs/npc_c01_patrol.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "npc_c01_tam_guide": {
  "file": "assets/npcs/npc_c01_tam_guide.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "npc_c01_guild": {
  "file": "assets/npcs/npc_c01_guild.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "npc_c01_leader": {
  "file": "assets/npcs/npc_c01_leader.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "npc_c01_porter": {
  "file": "assets/npcs/npc_c01_porter.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "npc_c01_teacher": {
  "file": "assets/npcs/npc_c01_teacher.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "npc_c01_ddc_inn": {
  "file": "assets/npcs/npc_c01_ddc_inn.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "npc_c01_grocer": {
  "file": "assets/npcs/npc_c01_grocer.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "npc_c01_herb_aunt": {
  "file": "assets/npcs/npc_c01_herb_aunt.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "npc_c01_old_kid": {
  "file": "assets/npcs/npc_c01_old_kid.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "npc_c01_smith": {
  "file": "assets/npcs/npc_c01_smith.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "npc_c01_snack": {
  "file": "assets/npcs/npc_c01_snack.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "npc_c01_star_kid": {
  "file": "assets/npcs/npc_c01_star_kid.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": [
   "down",
   "downleft",
   "left",
   "upleft",
   "up",
   "upright",
   "right",
   "downright"
  ]
 },
 "npc_c01_runner": {
  "file": "assets/npcs/npc_c01_runner.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"]
 },
 "npc_c01_mob_t04a": {
  "file": "assets/npcs/npc_c01_mob_t04a.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"]
 },
 "npc_c01_mob_t04b": {
  "file": "assets/npcs/npc_c01_mob_t04b.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"]
 },
 "npc_c01_mob_t04c": {
  "file": "assets/npcs/npc_c01_mob_t04c.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"]
 },
 "npc_c01_mob_t04d": {
  "file": "assets/npcs/npc_c01_mob_t04d.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"]
 },
 "npc_c01_mob_t05a": {
  "file": "assets/npcs/npc_c01_mob_t05a.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"]
 },
 "npc_c01_mob_t05b": {
  "file": "assets/npcs/npc_c01_mob_t05b.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"]
 },
 // v0.7.6 第 1 章 NPC 對圖補畫 3 位（美術 第1章_NPC對圖，192×640、3 欄×8 列、每格 64×80）：送貨大哥、吳老師、糕餅小販
 "npc_c01_mob_t05c": {
  "file": "assets/npcs/npc_c01_mob_t05c.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"]
 },
 "npc_c01_mob_t05d": {
  "file": "assets/npcs/npc_c01_mob_t05d.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"]
 },
 "npc_c01_mob_t07c": {
  "file": "assets/npcs/npc_c01_mob_t07c.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"]
 },
 // v0.7.6 第 1 章 NPC 對圖第 2 批 6 位：撿茶阿姨、茶行掌櫃、布車大哥、學徒阿文、阿春、撿茶姊姊（T08）
 "npc_c01_mob_t07a": {
  "file": "assets/npcs/npc_c01_mob_t07a.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"]
 },
 "npc_c01_mob_t07b": {
  "file": "assets/npcs/npc_c01_mob_t07b.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"]
 },
 "npc_c01_mob_t07d": {
  "file": "assets/npcs/npc_c01_mob_t07d.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"]
 },
 "npc_c01_mob_t07e": {
  "file": "assets/npcs/npc_c01_mob_t07e.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"]
 },
 "npc_c01_mob_t07f": {
  "file": "assets/npcs/npc_c01_mob_t07f.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"]
 },
 "npc_c01_mob_t08a": {
  "file": "assets/npcs/npc_c01_mob_t08a.png",
  "type": "walk",
  "frameW": 64,
  "frameH": 80,
  "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"]
 },
 // v0.7.3 第 2 章 NPC 第 1 批（美術 第2章_正式美術\NPC\第1批，192×640、3 欄×8 列、每格 64×80，和台北章 NPC 同格式）
 "npc_c02_bq_teacher": { "file": "assets/npcs/npc_c02_bq_teacher.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c02_jt_inn": { "file": "assets/npcs/npc_c02_jt_inn.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c02_jt_staff": { "file": "assets/npcs/npc_c02_jt_staff.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c02_miner": { "file": "assets/npcs/npc_c02_miner.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c02_mob_n04a": { "file": "assets/npcs/npc_c02_mob_n04a.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c02_mob_n04d": { "file": "assets/npcs/npc_c02_mob_n04d.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c02_moon_kid": { "file": "assets/npcs/npc_c02_moon_kid.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c02_rail_kid": { "file": "assets/npcs/npc_c02_rail_kid.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 // v0.7.3 第 2 章 NPC 第 2 批 16 位（美術 第2章_正式美術\NPC\第2批\v2，技術長 2026-12-19 驗收；格式同第 1 批）
 "npc_c02_bq_inn": { "file": "assets/npcs/npc_c02_bq_inn.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c02_bq_mob1": { "file": "assets/npcs/npc_c02_bq_mob1.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c02_bq_mob2": { "file": "assets/npcs/npc_c02_bq_mob2.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c02_bq_shop": { "file": "assets/npcs/npc_c02_bq_shop.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c02_bq_smith": { "file": "assets/npcs/npc_c02_bq_smith.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c02_bq_snack": { "file": "assets/npcs/npc_c02_bq_snack.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c02_bq_station": { "file": "assets/npcs/npc_c02_bq_station.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c02_ferryman": { "file": "assets/npcs/npc_c02_ferryman.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c02_fort_guide": { "file": "assets/npcs/npc_c02_fort_guide.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c02_guild": { "file": "assets/npcs/npc_c02_guild.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c02_loco_guide": { "file": "assets/npcs/npc_c02_loco_guide.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c02_mob_n03f": { "file": "assets/npcs/npc_c02_mob_n03f.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c02_ts_mob": { "file": "assets/npcs/npc_c02_ts_mob.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c02_ts_tourist": { "file": "assets/npcs/npc_c02_ts_tourist.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c02_yg_mob": { "file": "assets/npcs/npc_c02_yg_mob.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c02_yg_owner": { "file": "assets/npcs/npc_c02_yg_owner.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c02_theater_aunt": { "file": "assets/npcs/npc_c02_theater_aunt.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c02_apprentice": { "file": "assets/npcs/npc_c02_apprentice.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c02_potter": { "file": "assets/npcs/npc_c02_potter.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c02_shl_guide": { "file": "assets/npcs/npc_c02_shl_guide.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c02_yl_ranger": { "file": "assets/npcs/npc_c02_yl_ranger.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c02_yl_photo": { "file": "assets/npcs/npc_c02_yl_photo.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c02_jf_usher": { "file": "assets/npcs/npc_c02_jf_usher.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c02_ts_bus": { "file": "assets/npcs/npc_c02_ts_bus.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c02_ts_station": { "file": "assets/npcs/npc_c02_ts_station.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c02_yg_station": { "file": "assets/npcs/npc_c02_yg_station.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c02_jf_bus": { "file": "assets/npcs/npc_c02_jf_bus.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c02_jt_mob": { "file": "assets/npcs/npc_c02_jt_mob.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c02_mob_n04c": { "file": "assets/npcs/npc_c02_mob_n04c.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c02_mob_n02d": { "file": "assets/npcs/npc_c02_mob_n02d.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c02_yl_bus": { "file": "assets/npcs/npc_c02_ts_bus.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c02_wl_bus": { "file": "assets/npcs/npc_c02_ts_bus.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c02_mob_n02b": { "file": "assets/npcs/npc_c02_mob_n02b.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c02_mob_n02c": { "file": "assets/npcs/npc_c02_mob_n02c.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c02_mob_n03a": { "file": "assets/npcs/npc_c02_mob_n03a.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c02_mob_n03c": { "file": "assets/npcs/npc_c02_mob_n03c.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c02_mob_n03d": { "file": "assets/npcs/npc_c02_mob_n03d.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c02_mob_n03e": { "file": "assets/npcs/npc_c02_mob_n03e.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c02_jf_mob": { "file": "assets/npcs/npc_c02_jf_mob.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c02_mob_n05a": { "file": "assets/npcs/npc_c02_mob_n05a.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c02_mob_n05b": { "file": "assets/npcs/npc_c02_mob_n05b.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c02_mob_n05c": { "file": "assets/npcs/npc_c02_mob_n05c.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c02_mob_n05d": { "file": "assets/npcs/npc_c02_mob_n05d.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c02_mob_n05e": { "file": "assets/npcs/npc_c02_mob_n05e.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c02_atayal": { "file": "assets/npcs/npc_c02_atayal.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c02_wl_uncle": { "file": "assets/npcs/npc_c02_wl_uncle.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c02_ferryman_b": { "file": "assets/npcs/npc_c02_ferryman.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c02_jf_snack": { "file": "assets/npcs/npc_c02_jf_snack.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c03_guide_sis": { "file": "assets/npcs/npc_c03_guide_sis.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c03_lantern_uncle": { "file": "assets/npcs/npc_c03_lantern_uncle.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c03_port_kid": { "file": "assets/npcs/npc_c03_port_kid.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c03_lantern_uncle_in": { "file": "assets/npcs/npc_c03_lantern_uncle.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c03_guild": { "file": "assets/npcs/npc_c03_guild.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c03_inn": { "file": "assets/npcs/npc_c03_inn.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c03_shop": { "file": "assets/npcs/npc_c03_shop.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c03_smith": { "file": "assets/npcs/npc_c03_smith.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c03_ranger": { "file": "assets/npcs/npc_c03_ranger.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c03_light_vol": { "file": "assets/npcs/npc_c03_light_vol.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c03_tunnel_uncle": { "file": "assets/npcs/npc_c03_tunnel_uncle.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c03_angler": { "file": "assets/npcs/npc_c03_angler.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c03_apprentice": { "file": "assets/npcs/npc_c03_apprentice.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c03_old_teacher": { "file": "assets/npcs/npc_c03_old_teacher.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c03_hiker": { "file": "assets/npcs/npc_c03_hiker.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c03_student": { "file": "assets/npcs/npc_c03_student.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c03_fisher_kid": { "file": "assets/npcs/npc_c03_fisher_kid.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c03_kite_kid": { "file": "assets/npcs/npc_c03_kite_kid.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c03_cave_aunt": { "file": "assets/npcs/npc_c03_cave_aunt.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c03_jogger": { "file": "assets/npcs/npc_c03_jogger.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c03_mob_crowd1": { "file": "assets/npcs/npc_c03_mob_crowd1.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c03_mob_crowd2": { "file": "assets/npcs/npc_c03_mob_crowd2.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c03_mob_staff": { "file": "assets/npcs/npc_c03_mob_staff.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c03_station_staff": { "file": "assets/npcs/npc_c03_station_staff.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c03_ferry_staff": { "file": "assets/npcs/npc_c03_ferry_staff.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c03_clan_aunt": { "file": "assets/npcs/npc_c03_clan_aunt.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c03_tourist": { "file": "assets/npcs/npc_c03_tourist.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c03_umbrella_grandma": { "file": "assets/npcs/npc_c03_umbrella_grandma.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c03_snack": { "file": "assets/npcs/npc_c03_snack.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c03_shop2": { "file": "assets/npcs/npc_c03_shop2.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c03_photo_sis": { "file": "assets/npcs/npc_c03_photo_sis.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c03_park_uncle": { "file": "assets/npcs/npc_c03_park_uncle.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c03_mob_bus": { "file": "assets/npcs/npc_c03_mob_bus.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c04_inn": { "file": "assets/npcs/npc_c04_inn.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c04_tunnel_staff": { "file": "assets/npcs/npc_c04_tunnel_staff.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c04_hist_staff": { "file": "assets/npcs/npc_c04_hist_staff.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c04_log_grandpa": { "file": "assets/npcs/npc_c04_log_grandpa.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c04_arts_staff": { "file": "assets/npcs/npc_c04_arts_staff.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c04_river_uncle": { "file": "assets/npcs/npc_c04_river_uncle.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c04_egg_aunt": { "file": "assets/npcs/npc_c04_egg_aunt.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c04_boat_sis": { "file": "assets/npcs/npc_c04_boat_sis.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c04_night_staff": { "file": "assets/npcs/npc_c04_night_staff.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c04_station_staff": { "file": "assets/npcs/npc_c04_station_staff.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c04_tc_station": { "file": "assets/npcs/npc_c04_tc_station.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c04_guide_sis": { "file": "assets/npcs/npc_c04_guide_sis.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c04_guild": { "file": "assets/npcs/npc_c04_guild.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c04_snack": { "file": "assets/npcs/npc_c04_snack.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c04_shop": { "file": "assets/npcs/npc_c04_shop.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c04_smith": { "file": "assets/npcs/npc_c04_smith.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c04_hist_vol": { "file": "assets/npcs/npc_c04_hist_vol.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c04_kavalan_elder": { "file": "assets/npcs/npc_c04_kavalan_elder.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c04_kavalan_elder_d": { "file": "assets/npcs/npc_c04_kavalan_elder.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c04_lym_staff": { "file": "assets/npcs/npc_c04_lym_staff.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c04_cyclist": { "file": "assets/npcs/npc_c04_cyclist.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c04_beach_kid": { "file": "assets/npcs/npc_c04_beach_kid.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c04_pond_kid": { "file": "assets/npcs/npc_c04_pond_kid.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c04_egg_kid": { "file": "assets/npcs/npc_c04_egg_kid.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c04_atayal_youth": { "file": "assets/npcs/npc_c04_atayal_youth.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c04_memorial_vol": { "file": "assets/npcs/npc_c04_memorial_vol.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c04_mob_student": { "file": "assets/npcs/npc_c04_mob_student.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c04_mob_cyclist": { "file": "assets/npcs/npc_c04_mob_cyclist.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c04_craft_uncle": { "file": "assets/npcs/npc_c04_craft_uncle.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c04_forest_guide": { "file": "assets/npcs/npc_c04_forest_guide.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c04_hot_staff": { "file": "assets/npcs/npc_c04_hot_staff.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c04_mob_scooter": { "file": "assets/npcs/npc_c04_mob_scooter.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c04_mob_grandma": { "file": "assets/npcs/npc_c04_mob_grandma.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c04_mob_painter": { "file": "assets/npcs/npc_c04_mob_painter.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c04_mob_vendor": { "file": "assets/npcs/npc_c04_mob_vendor.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c04_mob_photographer": { "file": "assets/npcs/npc_c04_mob_photographer.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
 "npc_c04_mob_tourist": { "file": "assets/npcs/npc_c04_mob_tourist.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c05_amis_youth": { "file": "assets/npcs/npc_c05_amis_youth.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c05_beach_vol": { "file": "assets/npcs/npc_c05_beach_vol.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c05_bridge_kid": { "file": "assets/npcs/npc_c05_bridge_kid.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c05_fl_station": { "file": "assets/npcs/npc_c05_fl_station.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c05_gf_station": { "file": "assets/npcs/npc_c05_gf_station.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c05_guide_sis": { "file": "assets/npcs/npc_c05_guide_sis.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c05_guild": { "file": "assets/npcs/npc_c05_guild.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c05_hakka_grandma": { "file": "assets/npcs/npc_c05_hakka_grandma.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c05_hakka_uncle": { "file": "assets/npcs/npc_c05_hakka_uncle.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c05_inn": { "file": "assets/npcs/npc_c05_inn.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c05_kavalan_aunt": { "file": "assets/npcs/npc_c05_kavalan_aunt.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c05_lake_guide": { "file": "assets/npcs/npc_c05_lake_guide.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c05_lake_kid": { "file": "assets/npcs/npc_c05_lake_kid.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c05_mill_host": { "file": "assets/npcs/npc_c05_mill_host.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c05_mob_bike": { "file": "assets/npcs/npc_c05_mob_bike.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c05_mob_coast": { "file": "assets/npcs/npc_c05_mob_coast.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c05_mob_cyclist": { "file": "assets/npcs/npc_c05_mob_cyclist.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c05_mob_icecream": { "file": "assets/npcs/npc_c05_mob_icecream.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c05_mob_painter": { "file": "assets/npcs/npc_c05_mob_painter.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c05_mob_student": { "file": "assets/npcs/npc_c05_mob_student.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c05_pine_vol": { "file": "assets/npcs/npc_c05_pine_vol.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c05_sakizaya_sis": { "file": "assets/npcs/npc_c05_sakizaya_sis.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c05_shop": { "file": "assets/npcs/npc_c05_shop.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c05_smith": { "file": "assets/npcs/npc_c05_smith.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c05_snack": { "file": "assets/npcs/npc_c05_snack.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c05_star_uncle": { "file": "assets/npcs/npc_c05_star_uncle.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c05_station_staff": { "file": "assets/npcs/npc_c05_station_staff.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c05_stone_kid": { "file": "assets/npcs/npc_c05_stone_kid.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c05_sugar_staff": { "file": "assets/npcs/npc_c05_sugar_staff.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c05_tourist": { "file": "assets/npcs/npc_c05_tourist.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c05_truku_youth": { "file": "assets/npcs/npc_c05_truku_youth.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c05_tunnel_uncle": { "file": "assets/npcs/npc_c05_tunnel_uncle.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c05_yl_station": { "file": "assets/npcs/npc_c05_yl_station.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c05_yuli_farmer": { "file": "assets/npcs/npc_c05_yuli_farmer.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c06_station_vol": { "file": "assets/npcs/npc_c06_station_vol.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c06_artist": { "file": "assets/npcs/npc_c06_artist.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c06_snack": { "file": "assets/npcs/npc_c06_snack.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c06_mob_grandma": { "file": "assets/npcs/npc_c06_mob_grandma.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c06_mob_kid": { "file": "assets/npcs/npc_c06_mob_kid.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c06_mob_musician": { "file": "assets/npcs/npc_c06_mob_musician.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c06_mob_cyclist": { "file": "assets/npcs/npc_c06_mob_cyclist.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c06_puyuma_aunt": { "file": "assets/npcs/npc_c06_puyuma_aunt.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c06_puyuma_sis": { "file": "assets/npcs/npc_c06_puyuma_sis.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c06_ferry_staff": { "file": "assets/npcs/npc_c06_ferry_staff.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c06_farmer": { "file": "assets/npcs/npc_c06_farmer.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c06_fisher": { "file": "assets/npcs/npc_c06_fisher.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c06_sxt_guide": { "file": "assets/npcs/npc_c06_sxt_guide.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c06_cave_staff": { "file": "assets/npcs/npc_c06_cave_staff.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c06_beach_kid": { "file": "assets/npcs/npc_c06_beach_kid.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c06_mob_hiker": { "file": "assets/npcs/npc_c06_mob_hiker.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c06_night_patrol": { "file": "assets/npcs/npc_c06_night_patrol.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c06_tao_uncle": { "file": "assets/npcs/npc_c06_tao_uncle.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c06_tao_kid": { "file": "assets/npcs/npc_c06_tao_kid.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c06_lanyu_sis": { "file": "assets/npcs/npc_c06_lanyu_sis.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c06_museum_vol": { "file": "assets/npcs/npc_c06_museum_vol.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c06_inn": { "file": "assets/npcs/npc_c06_inn.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c06_smith": { "file": "assets/npcs/npc_c06_smith.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c06_airport_ly": { "file": "assets/npcs/npc_c06_airport_ly.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c06_guild": { "file": "assets/npcs/npc_c06_guild.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c06_station_staff": { "file": "assets/npcs/npc_c06_station_staff.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c06_shop": { "file": "assets/npcs/npc_c06_shop.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c06_paddy_sis": { "file": "assets/npcs/npc_c06_paddy_sis.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c06_mill_uncle": { "file": "assets/npcs/npc_c06_mill_uncle.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c06_bike_aunt": { "file": "assets/npcs/npc_c06_bike_aunt.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c06_hakka_kid": { "file": "assets/npcs/npc_c06_hakka_kid.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c06_bunun_bro": { "file": "assets/npcs/npc_c06_bunun_bro.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c06_bunun_kid": { "file": "assets/npcs/npc_c06_bunun_kid.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c07_hall_staff": { "file": "assets/npcs/npc_c07_hall_staff.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c07_auctioneer": { "file": "assets/npcs/npc_c07_auctioneer.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c07_cafe_clerk": { "file": "assets/npcs/npc_c07_cafe_clerk.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c07_liudui_guide": { "file": "assets/npcs/npc_c07_liudui_guide.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c07_xiao_uncle": { "file": "assets/npcs/npc_c07_xiao_uncle.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c07_park_staff": { "file": "assets/npcs/npc_c07_park_staff.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c07_patrol": { "file": "assets/npcs/npc_c07_patrol.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c07_station_staff": { "file": "assets/npcs/npc_c07_station_staff.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c07_bus_driver": { "file": "assets/npcs/npc_c07_bus_driver.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c07_night_staff": { "file": "assets/npcs/npc_c07_night_staff.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c07_guild": { "file": "assets/npcs/npc_c07_guild.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c07_inn": { "file": "assets/npcs/npc_c07_inn.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c07_backpacker": { "file": "assets/npcs/npc_c07_backpacker.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c07_mob_kid": { "file": "assets/npcs/npc_c07_mob_kid.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c07_dye_aunt": { "file": "assets/npcs/npc_c07_dye_aunt.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c07_cyclist": { "file": "assets/npcs/npc_c07_cyclist.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c07_wax_aunt": { "file": "assets/npcs/npc_c07_wax_aunt.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c07_ice_uncle": { "file": "assets/npcs/npc_c07_ice_uncle.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c07_paiwan_sis": { "file": "assets/npcs/npc_c07_paiwan_sis.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c07_book_kid": { "file": "assets/npcs/npc_c07_book_kid.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c07_school_teacher": { "file": "assets/npcs/npc_c07_school_teacher.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c07_boat_guide": { "file": "assets/npcs/npc_c07_boat_guide.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c07_rukai_uncle": { "file": "assets/npcs/npc_c07_rukai_uncle.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c07_shop": { "file": "assets/npcs/npc_c07_shop.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c07_smith": { "file": "assets/npcs/npc_c07_smith.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c07_snack": { "file": "assets/npcs/npc_c07_snack.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c07_village_guide": { "file": "assets/npcs/npc_c07_village_guide.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c07_hakka_grandma": { "file": "assets/npcs/npc_c07_hakka_grandma.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c07_temple_uncle": { "file": "assets/npcs/npc_c07_temple_uncle.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c07_mob_scooter": { "file": "assets/npcs/npc_c07_mob_scooter.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c07_mob_tourist": { "file": "assets/npcs/npc_c07_mob_tourist.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c07_fisher": { "file": "assets/npcs/npc_c07_fisher.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c07_hiker": { "file": "assets/npcs/npc_c07_hiker.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c07_mob_office": { "file": "assets/npcs/npc_c07_mob_office.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c07_mob_grandpa": { "file": "assets/npcs/npc_c07_mob_grandpa.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] },
"npc_c07_mob_runner": { "file": "assets/npcs/npc_c07_mob_runner.png", "type": "walk", "frameW": 64, "frameH": 80, "rows": ["down", "downleft", "left", "upleft", "up", "upright", "right", "downright"] }
 // B4 整合3：NPC 第二批（美術\NPC_v2比例統一）——npc_grandpa／npc_sage／npc_traveler 和切片舊檔同名，file 改指 <鍵>_c01.png
 // B4 整合1：NPC 比例統一重畫（美術\NPC_v2比例統一）——npc_desk／npc_mrt_staff／npc_shop／npc_inn 和切片舊檔同名，file 改指 <鍵>_c01.png（比照館長），切片舊檔不覆蓋
 // BQ2 v0.6 整合：台北章怪物美術（美術\怪物\ M1、M2 交件）。battle_sheet＝戰鬥 2 列（待機 4、攻擊 8，格寬＝圖寬÷8）；
 // map_sheet＝地圖 4×4（列序 down、left、right、up，不含影子）——引擎還沒讀 map_sheet，地圖暫用 file 單張（見整合1_變更說明）
};
// ── BQ2 v0.6 台北章：要新畫的圖鍵名（由 tools/build_content.js 產生；圖還沒畫前地圖用 fallback）──
window.SPRITES_C01_TODO = {};
// ── 台北章鍵名結束 ──
