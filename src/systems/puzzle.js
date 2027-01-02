/*
 * BQ2 v0.6 前端B：台北章地圖規則（純邏輯，node 可測；畫面在 ui/puzzle.js、MapScene.js、game.js）
 * 資料格式見 docs/data/README_資料格式.md 第 8 節。
 * - cond：條件（委託完成、進行中、旗標、all／any／not）
 * - 機關：點燈座（照順序；點錯全熄）、密碼門（無限次）、拉桿（一次）、隱藏區（調查後 U 格可走、永遠開著）
 * - 寶箱種類（一般／隱藏／惡作劇／機關）、柵門與出口條件、事件（時光機關）、捷運多站選單
 * - 野怪重生規則（離開地圖重生；迷宮休息點重生；頭目、精英不重生）
 * - 阿咕兩層提示、偵探筆記、推理委託、迷宮委託、多步驟委託、冷笑話卡、跟隨夥伴
 * 所有進度都存在 state.flags（存檔、讀檔後保留）；前端內部旗標以 '_' 開頭。
 */
(function () {
  'use strict';

  function flags(state) { if (!state.flags || typeof state.flags !== 'object') state.flags = {}; return state.flags; }

  // 第 2 章地基：委託狀態與條件統一在 systems/cond.js（Cond.qstatus、Cond.test）；這裡保留原本的名字轉呼叫，寫法與意義不變
  var Cond = typeof module !== 'undefined' && typeof require === 'function' ? require('./cond.js') : window.JQ.Cond;
  /** 委託狀態（和 QuestLog.status 同規則） */
  function qstatus(state, quests, id) { return Cond.qstatus(state, quests, id); }
  /** 條件：字串＝委託完成；{quest}、{active}、{flag}、{boss}（頭目打倒紀錄）、{var, gte/lte/eq}、{all}、{any}、{not}；沒寫＝成立（見 cond.js 檔頭） */
  function cond(state, quests, c) { return Cond.test(state, c, quests); }
  // 只供移動、傳送和暗門使用。不可改 cond 或 solved，委託、解謎和獎勵都要看真實進度。
  function testing() {
    var mode = typeof window !== 'undefined' && window.JQ && window.JQ.TestMode;
    return !!(mode && mode.on());
  }
  function passageOpen(state, quests, e) { return e.requires === undefined || testing() || cond(state, quests, e.requires); }

  // ---------------------------------------------------------------- 地圖種類
  function mapKind(map) {
    if (!map) return 'field';
    if (map.kind) return map.kind;
    var t = map.type;
    if (t === 'town' || t === 'village') return 'town';
    if (t === 'dungeon') return 'dungeon';
    if (t === 'interior') return 'interior';
    return 'field';
  }
  function noMinimap(map) {
    if (!map) return false;
    if (typeof map.no_minimap === 'boolean') return map.no_minimap;
    return mapKind(map) === 'dungeon' && !!map.kind;
  }
  /** 新規則（v0.6 地圖：有寫 kind）才用「離開地圖再重生」；舊資料維持 30 秒重生 */
  function v06(map) { return !!(map && map.kind); }

  // ---------------------------------------------------------------- 機關
  function puzzle(map, id) { return ((map && map.puzzles) || []).filter(function (p) { return p.id === id; })[0] || null; }
  function solved(state, id) { return !!flags(state)[id]; }

  /** 點燈座：目前亮了幾座（解開＝全部） */
  function lampsLit(state, pz) {
    if (solved(state, pz.id)) return (pz.lamps || []).length;
    if (anyOrder(pz)) { var m = lampMask(state, pz), c = 0; for (; m; m >>= 1) c += m & 1; return c; }
    return Math.max(0, Math.min((pz.lamps || []).length, Number(flags(state)['_pzp:' + pz.id]) || 0));
  }
  function lampSorted(pz) { return (pz.lamps || []).slice().sort(function (a, b) { return a.order - b.order; }); }
  /** 這座燈亮著嗎 */
  function lampOn(state, pz, lamp) {
    if (anyOrder(pz) && !solved(state, pz.id)) return !!(lampMask(state, pz) & lampBit(lamp));
    return lamp.order <= lampsLit(state, pz);
  }
  // v0.7.4 第 5 章 lamps 擴充（只在資料有寫時生效）：
  //  pz.order==='any'：順序不限，進度是位元遮罩 _pzm:<id>；pz.cards：每座燈要選對卡片（card.lamp＝燈的 order）
  //  pz.wrong==='keep'：按錯不歸零，_pzw:<id> 記這一段按錯幾次（走對一段、解開、重來時清掉）
  //  lamps[i].requires：這座燈的前置（沒過回 'locked'，不前進也不算錯）；pz.count_var：亮幾座記到 vars（只增不減）
  function anyOrder(pz) { return pz.order === 'any'; }
  function lampBit(lamp) { return 1 << (Math.max(1, lamp.order) - 1); }
  function lampMask(state, pz) { return Number(flags(state)['_pzm:' + pz.id]) || 0; }
  function lampCardsLeft(state, pz) { return (pz.cards || []).filter(function (c) { return !(lampMask(state, pz) & (1 << (c.lamp - 1))); }); }
  function lampCountVar(state, pz, n) {
    if (!pz.count_var) return;
    if (!state.vars || typeof state.vars !== 'object') state.vars = {};
    if (!(Number(state.vars[pz.count_var]) >= n)) state.vars[pz.count_var] = n;
  }
  /** v0.7.13 月相轉盤（pz.ui==='moondial'）：每盞燈分開算錯幾次 _pzw:<id>:<order>；其他機關照舊整個共用 _pzw:<id> */
  function lampWrongKey(pz, lamp) { return '_pzw:' + pz.id + (pz.ui === 'moondial' && lamp ? ':' + lamp.order : ''); }
  function lampWrongN(state, pz, lamp) { return Number(flags(state)[lampWrongKey(pz, lamp)]) || 0; }
  function lampWrongClear(F, pz) {
    delete F['_pzw:' + pz.id];
    if (pz.ui === 'moondial') (pz.lamps || []).forEach(function (l) { delete F[lampWrongKey(pz, l)]; });
  }
  function lampWrongKeep(F, pz, lit, lamp) {
    var k = lampWrongKey(pz, lamp), n = (Number(F[k]) || 0) + 1;
    F[k] = n;
    return { result: 'wrong', lit: lit, wasLit: lit, keep: true, wrongN: n };
  }
  /**
   * 點一座燈。回傳 { result: 'lit'｜'wrong'｜'solved'｜'already'｜'done', lit, wasLit }
   * 點錯：進度歸零（畫面讓已亮的燈慢慢熄掉）；全亮：解開（旗標）
   */
  function lampPress(state, pz, lamp, o) {
    var F = flags(state);
    o = o || {};
    if (solved(state, pz.id)) return { result: 'done', lit: (pz.lamps || []).length, wasLit: (pz.lamps || []).length };
    var lit = lampsLit(state, pz), n = (pz.lamps || []).length;
    if (anyOrder(pz)) {
      if (lampOn(state, pz, lamp)) return { result: 'already', lit: lit, wasLit: lit };
      if (lamp.requires && !cond(state, o.quests || {}, lamp.requires)) return { result: 'locked', lit: lit, wasLit: lit };
      if (pz.cards) {
        var card = (pz.cards || []).filter(function (c) { return c.id === o.card; })[0];
        if (!card) return { result: 'pick', lit: lit, wasLit: lit };
        if (card.lamp !== lamp.order) return pz.wrong === 'keep' ? lampWrongKeep(F, pz, lit, lamp) : { result: 'wrong', lit: lit, wasLit: lit, keep: true };
      }
      F['_pzm:' + pz.id] = lampMask(state, pz) | lampBit(lamp);
      lit++;
      lampCountVar(state, pz, lit);
      if (lit >= n) { delete F['_pzm:' + pz.id]; lampWrongClear(F, pz); F[pz.id] = true; return { result: 'solved', lit: lit, wasLit: lit - 1 }; }
      return { result: 'lit', lit: lit, wasLit: lit - 1 };
    }
    if (lamp.order <= lit) return { result: 'already', lit: lit, wasLit: lit };
    if (lamp.order !== lit + 1) {
      if (pz.wrong === 'keep') return lampWrongKeep(F, pz, lit);
      F['_pzp:' + pz.id] = 0;
      if (!pz.dialog_reset_hints) return { result: 'wrong', lit: 0, wasLit: lit };
      F['_pzn:' + pz.id] = (Number(F['_pzn:' + pz.id]) || 0) + 1;   // v0.7.11：累計踩錯幾次（走對不清，解開才清），照次數多給提示
      return { result: 'wrong', lit: 0, wasLit: lit, wrongN: F['_pzn:' + pz.id] };
    }
    if (lamp.requires && !cond(state, o.quests || {}, lamp.requires)) return { result: 'locked', lit: lit, wasLit: lit };
    lit++;
    delete F['_pzw:' + pz.id];
    lampCountVar(state, pz, lit);
    if (lit >= n) { delete F['_pzp:' + pz.id]; delete F['_pzn:' + pz.id]; F[pz.id] = true; return { result: 'solved', lit: lit, wasLit: lit - 1 }; }
    F['_pzp:' + pz.id] = lit;
    return { result: 'lit', lit: lit, wasLit: lit - 1 };
  }
  /** v0.7.4：按錯不歸零時，這次要播的台詞與代入值（dialog_wrong[]：第 1、2、3 次起；下一座燈有 hint 才往後，hint 沒有 meters 就停在第 2 句） */
  function lampWrongLine(pz, r) {
    var ids = pz.dialog_wrong || [], next = lampSorted(pz)[r.lit] || null, h = next && next.hint;
    if (!ids.length) return { id: pz.dialog_reset || null, vars: null };
    var max = !h ? 1 : (h.meters === undefined ? 2 : 3);
    var i = Math.min(r.wrongN || 1, max, ids.length) - 1;
    return { id: ids[i], vars: i > 0 && h ? { dir: h.dir, meters: h.meters } : null };
  }
  /** v0.7.13 月相轉盤：這盞燈的石刻牌台詞（clue_when 還沒成立＝太暗，只給 clue_dark，不露出內容） */
  function lampClue(state, quests, lamp) {
    var dark = !!(lamp.clue_when && !cond(state, quests || {}, lamp.clue_when));
    return { id: dark ? lamp.clue_dark : lamp.clue, dark: dark };
  }
  /** v0.7.13 月相轉盤：這盞燈第 n 次錯的提示（1＝先讀石刻牌、2＝這盞燈自己的、3 起＝並排大畫面那句） */
  function dialHint(pz, lamp, n) {
    if (!(n > 0)) return null;
    return n === 1 ? (pz.dialog_wrong || [])[1] || null : n === 2 ? lamp.hint2 || null : pz.dialog_big || null;
  }
  /** 重來拉桿：全部熄掉（解開以後不能重來） */
  function lampReset(state, pz) {
    if (solved(state, pz.id)) return { result: 'done', wasLit: (pz.lamps || []).length };
    var was = lampsLit(state, pz);
    flags(state)['_pzp:' + pz.id] = 0;
    delete flags(state)['_pzm:' + pz.id]; lampWrongClear(flags(state), pz);
    return { result: 'reset', wasLit: was };
  }

  /** 密碼門：位數、每位標籤 */
  function codeDigits(pz) { return Math.max(1, pz.digits || String(pz.answer || '').length || 3); }
  function codeLabels(pz) { var n = codeDigits(pz), l = pz.labels || []; var out = []; for (var i = 0; i < n; i++) out.push(l[i] || ''); return out; }
  /** 輸入（字串或數字陣列）對不對；對了就立旗標。回傳 true／false */
  function codeTry(state, pz, input) {
    var s = Array.isArray(input) ? input.join('') : String(input);
    var ok = s === String(pz.answer);
    if (ok) flags(state)[pz.id] = true;
    else flags(state)['_pzt:' + pz.id] = (Number(flags(state)['_pzt:' + pz.id]) || 0) + 1;
    return ok;
  }
  /** 整合2：密碼門輸錯時要播的對話 id（資料 dialog_wrong；對話不存在或沒寫 → null，畫面只顯示「門沒有動。」） */
  function codeWrongDialog(pz, dialogs) {
    var id = pz && pz.dialog_wrong;
    return id && dialogs && dialogs[id] ? id : null;
  }
  /** 第 3 章：密碼門分段（segments:[3,3,2]＝畫面分三格輸入）；沒寫或加起來不等於位數 → null（照舊一整排） */
  function codeSegments(pz) {
    var s = pz && pz.segments, n = codeDigits(pz);
    if (!Array.isArray(s) || !s.length || !s.every(function (k) { return k >= 1 && Math.floor(k) === k; })) return null;
    return s.reduce(function (a, b) { return a + b; }, 0) === n ? s.slice() : null;
  }
  /** 第 3 章：機關的使用條件（puzzles[].requires，例 {boss:'c03_e_pump'} 打倒咕嚕號才能轉閘門）；沒寫＝隨時可用 */
  function puzzleReady(state, quests, pz) { return !pz || pz.requires === undefined || cond(state, quests, pz.requires); }
  /** 數字盤 ＋／－：0–9 循環 */
  function dialStep(v, d) { return ((Number(v) || 0) + d + 10) % 10; }

  // ---------------------------------------------------------------- 第 4 章：節奏地板（puzzles[].type:'rhythm'）
  // 資料：{ id, type:'rhythm', x, y（播放台「小咚鏘」）, floor（對到 map.pads[].floor）, seq:['紅','紅','黃']（踏板顏色）,
  //        segments:[3,4]（選填，分段重聽）, lights:{x,y}（進度燈）, requires, dialog_* , reward }
  // 踏板（map.pads[]）每塊 2×2 格，左上角是 (x,y)。只看順序、不計時；踩錯從頭來，不扣血。
  // 進度不存檔（run 物件放在記憶體）：存讀檔、換圖後都從「還沒開始」重來，不會卡住。
  var RHYTHM_SOUND = { '紅': 'don', '黃': 'chan', '藍': 'ta', '綠': 'ding' };
  function rhythmPads(map, pz) {
    return ((map && map.pads) || []).filter(function (p) { return p.floor === pz.floor; });
  }
  /** (x,y) 在哪一塊踏板上（沒有＝null） */
  function rhythmPadAt(map, pz, x, y) {
    return rhythmPads(map, pz).filter(function (p) { return x >= p.x && x < p.x + 2 && y >= p.y && y < p.y + 2; })[0] || null;
  }
  /** 地圖上所有節奏地板的踏板（不管是哪一座），回傳 { pz, pad } 或 null */
  function rhythmAt(map, x, y) {
    var list = ((map && map.puzzles) || []).filter(function (p) { return p.type === 'rhythm'; });
    for (var i = 0; i < list.length; i++) { var pad = rhythmPadAt(map, list[i], x, y); if (pad) return { pz: list[i], pad: pad }; }
    return null;
  }
  /** 題目：每一步是哪一塊踏板（找不到對應顏色的踏板就是資料錯） */
  function rhythmSteps(map, pz) {
    var pads = rhythmPads(map, pz);
    return (pz.seq || []).map(function (c) { return pads.filter(function (p) { return p.color === c; })[0] || null; });
  }
  /** 分段：[[0,3],[3,7]]；沒寫 segments 或加總不對＝整首一段 */
  function rhythmSegments(pz) {
    var n = (pz.seq || []).length, s = pz.segments;
    if (!Array.isArray(s) || s.reduce(function (a, b) { return a + b; }, 0) !== n) return [[0, n]];
    var out = [], at = 0;
    s.forEach(function (k) { out.push([at, at + k]); at += k; });
    return out;
  }
  function rhythmSound(pad) { return RHYTHM_SOUND[pad && pad.color] || 'don'; }
  /** 字幕：「咚（紅○）」 */
  function rhythmCaption(pad) {
    if (!pad) return '';
    var name = String(pad.sound || '').replace(/（.*$/, '');
    return name + '（' + pad.color + pad.shape + '）';
  }
  /**
   * 踩上一塊踏板。run＝{ lit }（記憶體裡的進度）。
   * 回傳 { result: 'ok'｜'wrong'｜'solved'｜'free'（已解開，自由踩）, lit }
   */
  function rhythmStep(state, map, pz, run, pad) {
    var steps = rhythmSteps(map, pz), n = steps.length;
    if (solved(state, pz.id)) return { result: 'free', lit: n };
    var want = steps[run.lit] || null;
    if (!want || !pad || want.x !== pad.x || want.y !== pad.y) { run.lit = 0; return { result: 'wrong', lit: 0 }; }
    run.lit++;
    if (run.lit >= n) { run.lit = n; flags(state)[pz.id] = true; return { result: 'solved', lit: n }; }
    return { result: 'ok', lit: run.lit };
  }
  /** 按播放台重聽：進度歸零（從第一步重新踩） */
  function rhythmReplay(run) { run.lit = 0; return run; }

  // ---------------------------------------------------------------- 第 4 章：水草配對（puzzles[].type:'plant'，YD1 水草閘）
  // 資料：{ id, type:'plant', slots:[{x,y,n,look,label,text}]（水草槽，佔格）, pots:[{id,label,look,from}]（水草盆，from＝sources[].id）,
  //        sources:[{id,x,y,label}]（水草架、舊工具間；不佔格）, requires, dialog_reset, dialog_done, reward }
  // 盆子的 look 和槽的 look 一樣才算放對。放錯：盆子回到水草架（shelf）；不扣血、不扣錢、可以再放。
  // 進度只放記憶體（run＝{ loc:{盆:'shelf'|'shed'|'hand'|'slot:n'} }）：換圖、讀檔都回到「還沒開始」，不會卡住。
  var PLANT_HOME = 'shelf';
  function plantRunNew(pz) { var loc = {}; (pz.pots || []).forEach(function (p) { loc[p.id] = p.from; }); return { loc: loc }; }
  function plantPot(pz, id) { return (pz.pots || []).filter(function (p) { return p.id === id; })[0] || null; }
  /** 某個地方（水草架／舊工具間／手上）現在有哪些盆 */
  function plantPotsAt(pz, run, where) { return (pz.pots || []).filter(function (p) { return run.loc[p.id] === where; }); }
  /** 這個槽裡放的盆（沒有＝null） */
  function plantInSlot(pz, run, slot) { return (pz.pots || []).filter(function (p) { return run.loc[p.id] === 'slot:' + slot.n; })[0] || null; }
  /** 拿起某個地方的全部盆子，回傳拿到的盆 */
  function plantPick(pz, run, srcId) {
    var got = plantPotsAt(pz, run, srcId);
    got.forEach(function (p) { run.loc[p.id] = 'hand'; });
    return got;
  }
  /** 把手上的一盆放進槽。回傳 'ok'｜'wrong'｜'solved'｜'done'（已解開）｜'taken'（槽裡已經有）｜'nopot'（不在手上） */
  function plantPlace(state, pz, run, slot, potId) {
    if (solved(state, pz.id)) return 'done';
    if (plantInSlot(pz, run, slot)) return 'taken';
    var pot = plantPot(pz, potId);
    if (!pot || run.loc[pot.id] !== 'hand') return 'nopot';
    if (pot.look !== slot.look) { run.loc[pot.id] = PLANT_HOME; return 'wrong'; }
    run.loc[pot.id] = 'slot:' + slot.n;
    if ((pz.slots || []).every(function (s) { return plantInSlot(pz, run, s); })) { flags(state)[pz.id] = true; return 'solved'; }
    return 'ok';
  }
  /** (x,y) 是哪一個水草槽或拿水草的地方：{ pz, slot } 或 { pz, source } 或 null */
  function plantAt(map, x, y) {
    var list = ((map && map.puzzles) || []).filter(function (p) { return p.type === 'plant'; });
    for (var i = 0; i < list.length; i++) {
      var s = (list[i].slots || []).filter(function (o) { return o.x === x && o.y === y; })[0];
      if (s) return { pz: list[i], slot: s };
      var src = (list[i].sources || []).filter(function (o) { return o.x === x && o.y === y; })[0];
      if (src) return { pz: list[i], source: src };
    }
    return null;
  }

  // ---------------------------------------------------------------- 第 4 章：台車分數配對（puzzles[].type:'cart'，YD2 台車軌道廳）
  // 資料：{ id, type:'cart', tracks:[{n,x,y（起點，佔格）,top:{x,y}（終點）,whole,num,den}]（終點牌＝帶分數）,
  //        carts:[{id,num,den,home}]（台車＝假分數箱數，home＝停在第幾條軌道的起點）, unit:'箱', requires, dialog_reset, dialog_done, reward }
  // 台車的箱數和終點牌一樣（數值相等）才推得上去；推錯：台車滑回起點，可以再推。進度只放記憶體（run＝{ on:{軌道:台車} }）。
  function fracText(num, den) { return num + '/' + den; }
  /** 帶分數的寫法「1 又 3/4」（沒有分數部分就只寫整數） */
  function mixedText(whole, num, den) { return num ? whole + ' 又 ' + num + '/' + den : String(whole); }
  function cartFits(cart, track) { return cart.num * track.den === (track.whole * track.den + track.num) * cart.den; }
  function cartRunNew() { return { on: {} }; }
  function cartTrack(pz, n) { return (pz.tracks || []).filter(function (t) { return t.n === n; })[0] || null; }
  /** 這台台車停在哪條軌道的終點（沒推上去＝0） */
  function cartPlacedOn(run, cartId) { var k = Object.keys(run.on).filter(function (t) { return run.on[t] === cartId; })[0]; return k ? Number(k) : 0; }
  /** 還沒推上軌道的台車 */
  function cartsLeft(pz, run) { return (pz.carts || []).filter(function (c) { return !cartPlacedOn(run, c.id); }); }
  /** 把一台台車推上第 n 條軌道。回傳 'ok'｜'wrong'｜'solved'｜'done'｜'taken'（這條已經停好台車）｜'placed'（這台已經停好） */
  function cartPush(state, pz, run, n, cartId) {
    if (solved(state, pz.id)) return 'done';
    var track = cartTrack(pz, n), cart = (pz.carts || []).filter(function (c) { return c.id === cartId; })[0];
    if (!track || !cart) return 'wrong';
    if (run.on[n]) return 'taken';
    if (cartPlacedOn(run, cart.id)) return 'placed';
    if (!cartFits(cart, track)) return 'wrong';
    run.on[n] = cart.id;
    if ((pz.tracks || []).every(function (t) { return run.on[t.n]; })) { flags(state)[pz.id] = true; return 'solved'; }
    return 'ok';
  }
  /** (x,y) 是哪一條軌道的起點：{ pz, track } 或 null */
  function cartAt(map, x, y) {
    var list = ((map && map.puzzles) || []).filter(function (p) { return p.type === 'cart'; });
    for (var i = 0; i < list.length; i++) {
      var t = (list[i].tracks || []).filter(function (o) { return o.x === x && o.y === y; })[0];
      if (t) return { pz: list[i], track: t };
    }
    return null;
  }

  /** 拉桿：第一次拉＝立旗標。回傳 true＝這次才拉開 */
  function leverPull(state, pz) { if (solved(state, pz.id)) return false; flags(state)[pz.id] = true; return true; }

  /** 機關解開後的獎勵：要讓哪些寶箱出現、立哪些旗標、觸發哪個事件 */
  function reward(state, pz) {
    var r = pz.reward || {};
    if (r.flag) flags(state)[r.flag] = true;
    if (r.vars) Cond.applyVarOps(state, r.vars);   // 第 2 章地基：機關解開時改數值變數（{set|add|max:{變數:n}}）
    return { chest: r.chest || null, flag: r.flag || null, event: r.event || null };
  }

  // ---------------------------------------------------------------- 隱藏區
  function hiddenAt(map, x, y) { return ((map && map.hidden) || []).filter(function (h) { return h.at && h.at.x === x && h.at.y === y; })[0] || null; }
  /** B4 整合2：隱藏區的封鎖格 [{x,y}]（maps.js 的 cells 是 [x,y] 陣列） */
  function hiddenCells(h) { return ((h && h.cells) || []).map(function (c) { return { x: c[0], y: c[1] }; }); }
  /** B4 整合2（隱藏區障礙設計 5-1）：障礙圖鍵；沒寫依地圖種類 dungeon→落石、interior／town→木箱、其他→樹叢
   *  v0.7.4：interior 原本是 obj_hd_screen（屏風），但一直沒有這張圖 → MapScene 退回樹叢，室內木地板上疊樹叢。改用現成的木箱 */
  function hiddenObstacle(map, h) {
    if (h && h.obstacle) return h.obstacle;
    var k = mapKind(map);
    return k === 'dungeon' ? 'obj_hd_rocks' : (k === 'interior' || k === 'town') ? 'obj_hd_crates' : 'obj_hd_bush';
  }
  function hiddenFound(state, h) { return !!flags(state)[h.id]; }
  function hiddenOpen(state, h) { return testing() || hiddenFound(state, h); }
  /** 調查：條件成立就打開（永遠開著）。回傳 'opened'｜'already'｜'locked' */
  function investigate(state, quests, h) {
    if (hiddenOpen(state, h)) return 'already';
    if (h.requires !== undefined && !cond(state, quests, h.requires)) return 'locked';
    flags(state)[h.id] = true;
    return 'opened';
  }
  /** 還沒打開的隱藏區格子（擋路）：{ "x,y": true } */
  function hiddenBlocked(map, state) {
    var out = {};
    ((map && map.hidden) || []).forEach(function (h) {
      if (hiddenOpen(state, h)) return;
      (h.cells || []).forEach(function (c) { out[c[0] + ',' + c[1]] = true; });
    });
    return out;
  }

  // ---------------------------------------------------------------- 寶箱
  function chestKind(c) { return c && c.kind ? c.kind : 'normal'; }
  /** 寶箱現在看得到嗎（隱藏：隱藏區打開；機關：機關解開；已經打開過的一律看得到） */
  function chestVisible(map, state, c) {
    if (state.chests && state.chests[c.id]) return true;
    var k = chestKind(c);
    if (k === 'hidden') {
      var h = ((map && map.hidden) || []).filter(function (x) { return x.id === c.hidden || (x.chests || []).indexOf(c.id) >= 0; })[0];
      return h ? hiddenFound(state, h) : true;   // 測試通行不算已調查，寶箱仍看實際進度
    }
    if (k === 'puzzle') {
      var pid = c.puzzle || (((map && map.puzzles) || []).filter(function (p) { return p.reward && p.reward.chest === c.id; })[0] || {}).id;
      return pid ? solved(state, pid) : true;
    }
    return true;
  }
  /** 開寶箱要不要出題（一般、隱藏要；惡作劇、機關不要） */
  function chestNeedsQuestion(c) { var k = chestKind(c); return k === 'normal' || k === 'hidden'; }
  /** 惡作劇寶箱：拿冷笑話卡。回傳卡 id（已經有了也回傳） */
  function jokeGet(state, id) { if (id) flags(state)['joke:' + id] = flags(state)['joke:' + id] || Date.now(); return id || null; }
  function jokeList(state, cards) {
    var F = flags(state);
    return Object.keys(cards || {}).filter(function (k) { return F['joke:' + k]; }).map(function (k) { return Object.assign({ id: k }, cards[k]); });
  }

  // ---------------------------------------------------------------- 柵門、出口、休息點、事件
  function gateOpen(state, quests, gt) {
    if (gt.open !== undefined) return cond(state, quests, gt.open);
    return !gt.quest || cond(state, quests, gt.quest);
  }
  function exitOpen(state, quests, ex) { return !ex.requires || cond(state, quests, ex.requires); }
  /**
   * v0.7.9 被關著的柵門擋在門後的出口（例 T06 坑道口：出口在 (48,6)、柵門在前一格 (48,7)，出口自己沒寫 requires）。
   * 從出口往回走、不穿過關著的柵門，只到得了柵門後面一小塊（最多 GATE_POCKET 格）→ 算上鎖。
   * 其他出口格不能穿過（踩到就換圖，上鎖的會被彈回來）：T06 坑道口右邊緊鄰東側鐵門，不擋就會繞出去。
   * from＝玩家站的格子：人就在那一小塊裡（從另一張地圖走過來）時不算，不然看不到回頭路。
   * closed＝{ 'x,y': true } 現在關著的柵門；walk(x, y)＝地形可不可走。回傳 { 'x,y': true }
   */
  var GATE_POCKET = 24;
  function gatedExits(exits, closed, walk, from) {
    var out = {}, isExit = {};
    (exits || []).forEach(function (ex) { isExit[ex.x + ',' + ex.y] = true; });
    (exits || []).forEach(function (ex) {
      var k0 = ex.x + ',' + ex.y;
      if (closed[k0]) { out[k0] = true; return; }
      var seen = {}, q = [[ex.x, ex.y]], n = 1, hit = false;
      seen[k0] = true;
      while (q.length && n <= GATE_POCKET) {
        var c = q.shift();
        [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) {
          var x = c[0] + d[0], y = c[1] + d[1], k = x + ',' + y;
          if (seen[k]) return;
          if (closed[k]) { hit = true; return; }
          if (isExit[k] || !walk(x, y)) return;
          seen[k] = true; n++; q.push([x, y]);
        });
      }
      if (hit && n <= GATE_POCKET && !(from && seen[from.x + ',' + from.y])) out[k0] = true;
    });
    return out;
  }
  function restOpts(map, r) {
    return { heal: r.heal !== false, save: r.save !== false, respawn: r.respawn !== undefined ? !!r.respawn : mapKind(map) === 'dungeon' };
  }
  function restAt(map, x, y) { return ((map && map.rests) || []).filter(function (r) { return r.x === x && r.y === y; })[0] || null; }
  /** 這張圖現在出現的傳送事件（warp） */
  function warpEvents(map, state, quests) {
    return ((map && map.events) || []).filter(function (e) { return (e.type || 'warp') === 'warp' && passageOpen(state, quests, e); });
  }
  function warpAt(map, state, quests, x, y) { return warpEvents(map, state, quests).filter(function (e) { return e.x === x && e.y === y; })[0] || null; }
  /**
   * 整合3（審查 M-2）：只能靠「要求某委託完成」的傳送事件才進得去的區域（例：TD2 時光機關 → T08、T07、TI4 日治區）。
   * 回傳 [{ quest, maps:[…] }]：從傳送目的地沿一般出口走得到、又沒有一般出口通回區域外的地圖群。
   */
  /** 條件 c 成立之前，一定要先完成委託 q 嗎（看委託的 requires 鏈；any 要每一條都需要才算；{boss} 看那個頭目只在哪個委託進行中出現＝bossQ） */
  function needsQuest(c, q, quests, seen, bossQ) {
    seen = seen || {};
    if (c === undefined || c === null || c === true) return false;
    if (typeof c === 'string') {
      if (c === q) return true;
      if (seen[c]) return false;   // 只防循環：seen 是這一條路徑上的委託（每條分支各自一份）
      var path = Object.assign({}, seen); path[c] = true;
      return ((quests && quests[c] && quests[c].requires) || []).some(function (r) { return needsQuest(r, q, quests, path, bossQ); });
    }
    if (Array.isArray(c)) return c.some(function (x) { return needsQuest(x, q, quests, seen, bossQ); });
    if (typeof c !== 'object') return false;
    if (c.all) return c.all.some(function (x) { return needsQuest(x, q, quests, seen, bossQ); });
    if (c.any) return c.any.length > 0 && c.any.every(function (x) { return needsQuest(x, q, quests, seen, bossQ); });
    if (c.quest && needsQuest(c.quest, q, quests, seen, bossQ)) return true;
    if (c.active && needsQuest(c.active, q, quests, seen, bossQ)) return true;
    if (c.boss && bossQ && bossQ[c.boss] && bossQ[c.boss].length && bossQ[c.boss].every(function (bq) { return bq && needsQuest(bq, q, quests, seen, bossQ); })) return true;
    return false;
  }
  /** 條件 c 成立時「一定已經完成」的委託（不確定的不列，才不會幫存檔多記完成）：字串＝那個委託；all／陣列＝全部合起來；any＝每一種走法都要的才算；{quest} 算；{active}（只是進行中）、{flag}、{boss}、{not} 不算 */
  function doneQuests(c) {
    if (!c) return [];
    if (typeof c === 'string') return [c];
    var list = Array.isArray(c) ? c : c.all;
    if (Array.isArray(list)) return list.reduce(function (o, x) { return o.concat(doneQuests(x).filter(function (q) { return o.indexOf(q) < 0; })); }, []);
    if (Array.isArray(c.any)) return c.any.length ? c.any.map(doneQuests).reduce(function (a, b) { return a.filter(function (q) { return b.indexOf(q) >= 0; }); }) : [];
    return typeof c.quest === 'string' && (c.status || 'done') === 'done' ? [c.quest] : [];
  }
  /**
   * 封閉區域：靠傳送事件（requires＝委託）才進得去、而且「確實沒有任何回程」的地圖群。
   * 整合6（審查第 2 輪）：回程不只看出口，事件（warp、NPC 選單 talk）與觸發區（triggers 有 to）的傳送也算；
   * 但那條回程的條件如果一定要先完成「進來要的委託」，對壞存檔來說還是回不去，就不算回程。quests 沒給時，有條件的事件一律不算回程。
   */
  function lockedRegions(maps, quests) {
    var out = [], bossQ = {};
    // 頭目只在綁定的委託進行中出現（spawns[].quest）；沒綁委託的頭目＝null（隨時打得到）
    Object.keys(maps || {}).forEach(function (mid) { ((maps[mid].spawns) || []).forEach(function (sp) { [sp.monster].concat(sp.chain || []).forEach(function (mon) { (bossQ[mon] = bossQ[mon] || []).push(sp.quest || null); }); }); });   // chain：打倒後接著出場的第二段
    Object.keys(maps || {}).forEach(function (mid) {
      ((maps[mid].events) || []).forEach(function (e) {
        if ((e.type || 'warp') !== 'warp' || !e.to || !maps[e.to]) return;
        var qs = doneQuests(e.requires);   // v0.7.17：物件寫法（{quest}、{any}、巢狀 {all}）也認得
        if (!qs.length) return;
        qs.forEach(function (q) {
          var usable = function (c) { return c === undefined || c === null || (quests ? !needsQuest(c, q, quests, null, bossQ) : false); };
          var seen = {}, todo = [e.to];
          var go = function (to) { if (to && maps[to] && !seen[to]) todo.push(to); };
          while (todo.length) {
            var m = todo.pop(); if (seen[m]) continue; seen[m] = true;
            var M = maps[m] || {};
            (M.exits || []).forEach(function (x) {
              if (x.mrt_stations) x.mrt_stations.forEach(function (st) { go(st.map); });
              go(x.to);
            });
            (M.events || []).forEach(function (ev) {
              if (ev === e || !ev.to || !usable(ev.requires)) return;
              if ((ev.type || 'warp') === 'warp') go(ev.to);
              else if (ev.type === 'talk' && (M.npcs || []).some(function (n) { return n.id === ev.npc; })) go(ev.to);
            });
            (M.triggers || []).forEach(function (tr) { if (tr.to && usable(tr.requires)) go(tr.to); });
            // NPC 選單事件可以寫在別張圖，NPC 在這張圖也算
            Object.keys(maps).forEach(function (om) {
              if (om === m) return;
              ((maps[om].events) || []).forEach(function (ev) { if (ev.type === 'talk' && ev.to && usable(ev.requires) && (M.npcs || []).some(function (n) { return n.id === ev.npc; })) go(ev.to); });
            });
          }
          if (!seen[mid]) out.push({ quest: q, maps: Object.keys(seen) });   // 回不到出發地 → 封閉區域
        });
      });
    });
    return out;
  }
  /**
   * 讀檔自救：人已經在封閉區域裡，但進來要的委託沒完成（舊版本先存檔、後完成造成的壞存檔）→ 直接記成完成。
   * 回傳補完成的委託 id 陣列（不發獎勵：獎勵在委託完成時才發，這裡只修狀態）
   */
  function rescueRegion(state, quests, maps, mapId) {
    var fixed = [];
    if (testing()) return fixed;   // 回程光圈已可用，不必補完成入口委託
    lockedRegions(maps, quests).forEach(function (rg) {
      if (rg.maps.indexOf(mapId) < 0 || qstatus(state, quests, rg.quest) === 'done' || !quests[rg.quest]) return;
      state.quests = state.quests || {};
      state.quests[rg.quest] = Object.assign({}, state.quests[rg.quest] || {}, { status: 'done', rescued: true });
      fixed.push(rg.quest);
    });
    return fixed;
  }
  /** 某位 NPC 的選單事件（type:talk；條件成立的） */
  function talkEvents(maps, state, quests, npcId) {
    var out = [];
    Object.keys(maps || {}).forEach(function (mid) {
      ((maps[mid].events) || []).forEach(function (e) { if (e.type === 'talk' && e.npc === npcId && passageOpen(state, quests, e)) out.push(e); });
    });
    return out;
  }

  // ---------------------------------------------------------------- 捷運多站
  /** 捷運選單的目的地（排除本站所在地圖）；src 是出口或站務員 */
  function mrtStations(mapId, src) {
    return ((src && src.mrt_stations) || []).filter(function (s) { return s.map !== mapId; });
  }
  /** 這張圖的捷運開放條件（有 mrt_stations 的出口） */
  function mrtLockExit(map) { return ((map && map.exits) || []).filter(function (e) { return e.mrt_stations; })[0] || null; }

  // ---------------------------------------------------------------- 野怪
  function isFixed(spawn, mon) { return !!(spawn.boss || spawn.elite || (mon && mon.boss)); }
  /** 'never'（頭目、精英、respawn:never）｜'leave'（v0.6：離開地圖、迷宮休息點才重生）｜'timer'（舊地圖：30 秒） */
  function respawnMode(map, spawn, mon) {
    if (isFixed(spawn, mon) || spawn.respawn === 'never') return 'never';
    return v06(map) ? 'leave' : 'timer';
  }
  /** 這個 spawn 現在要不要放怪（頭目、精英打倒後不放；綁委託的頭目只在委託進行中；respawn:never 打倒後不放） */
  function spawnAlive(state, quests, spawn, mon, mapId, si) {
    if (spawn.requires && !cond(state, quests, spawn.requires)) return false;   // 整合：出現條件（例碼頭頭目要問完布攤阿姨）
    if (isFixed(spawn, mon)) {
      if (state.bosses && state.bosses[spawn.monster]) return false;
      if (spawn.quest && qstatus(state, quests, spawn.quest) !== 'active') return false;
      return true;
    }
    if (spawn.respawn === 'never' && flags(state)['_spd:' + mapId + ':' + si]) return false;
    return true;
  }
  /** 固定位置（at 優先，舊資料用 area 左上角） */
  function spawnSpot(spawn) { return spawn.at ? { x: spawn.at.x, y: spawn.at.y } : (spawn.area ? { x: spawn.area[0], y: spawn.area[1] } : null); }

  // ---------------------------------------------------------------- 委託：多步驟、推理、迷宮、跟隨
  function stepDone(state, quests, qid, step) {
    if (step.done !== undefined) return cond(state, quests, step.done);
    if (step.talk) return !!flags(state)['_step:' + qid + ':' + step.id];
    return false;
  }
  /** 目前這一步（第一個還沒完成的）；全部完成回 null */
  function currentStep(state, quests, qid) {
    var q = quests[qid];
    var st = (q && q.steps) || [];
    for (var i = 0; i < st.length; i++) if (!stepDone(state, quests, qid, st[i])) return Object.assign({ index: i }, st[i]);
    return null;
  }
  /** v0.7.17「找幾個東西」的數量：have_of＝{ var, n } 或 { flags: [...] }（寫在步驟或委託上）→ '（現在有 1／3）'；沒寫回 '' */
  function haveText(state, h) {
    if (!h) return '';
    var n = h.flags ? h.flags.length : h.n, F = flags(state);
    var have = h.flags ? h.flags.filter(function (f) { return F[f]; }).length : Number((state.vars || {})[h.var]) || 0;
    return '（現在有 ' + Math.min(n, have) + '／' + n + '）';
  }
  function stepsDone(state, quests, qid) { var q = quests[qid]; return !(q && q.steps && q.steps.length) || !currentStep(state, quests, qid); }
  /** 和 NPC 說話：完成「找某人說話」的步驟。回傳完成的步驟 id 陣列 */
  function talkStep(state, quests, npcId) {
    var out = [];
    Object.keys(quests || {}).forEach(function (qid) {
      if (qstatus(state, quests, qid) !== 'active') return;
      var cur = currentStep(state, quests, qid);
      if (cur && cur.talk === npcId) { flags(state)['_step:' + qid + ':' + cur.id] = true; out.push({ quest: qid, step: cur.id }); }
    });
    return out;
  }
  function cluesHave(state, q) { var F = flags(state); return (q.clues || []).filter(function (c) { return F[c]; }).length; }
  function deduceReady(state, q) { return cluesHave(state, q) >= (q.clues || []).length; }
  /** 推理選一個身分：'need'（線索不齊）｜'wrong'｜'right'（記進度，委託可完成） */
  function deducePick(state, quests, qid, choice) {
    var q = quests[qid];
    if (!deduceReady(state, q)) return 'need';
    var d = q.deduce || {};
    if (choice !== d.answer) { flags(state)['_ded:' + qid] = (Number(flags(state)['_ded:' + qid]) || 0) + 1; return 'wrong'; }
    flags(state)['_dedok:' + qid] = true;
    return 'right';
  }
  function mazeDone(state, quests, q) { return !!(q.maze && cond(state, quests, q.maze.done)); }
  /** 新委託種類的進度（QuestLog.progress 用）；不是新種類回 null */
  function questProgress(state, quests, qid) {
    var q = quests[qid];
    if (!q) return null;
    var k = q.kind;
    var base = null;
    if (k === 'deduce') {
      var n = (q.clues || []).length, have = cluesHave(state, q), ok = !!flags(state)['_dedok:' + qid];
      base = { have: ok ? 1 : 0, need: 1, text: ok ? '推理完成' : (have < n ? '線索 ' + have + '/' + n : '線索齊了，回去一起推理') };
    } else if (k === 'maze') {
      var md = mazeDone(state, quests, q);
      base = { have: md ? 1 : 0, need: 1, text: md ? '迷宮的機關解開了' : '解開迷宮的機關' };
    }
    if (q.steps && q.steps.length) {
      var cur = currentStep(state, quests, qid);
      if (cur) return { have: 0, need: 1, text: '目前：' + (cur.goal || cur.id) + (haveText(state, cur.have_of || q.have_of) || '（' + (cur.index + 1) + '/' + q.steps.length + '）'), step: cur };
      if (!base) return null;   // 步驟都完成：照原本種類（boss、help…）判斷
    }
    return base;
  }
  /** v0.6：除了寫 auto_boss 的頭目委託，一律不自動開始 */
  function allowAuto(q) { return !!(q && q.kind === 'boss' && q.auto_boss); }
  /** 跟隨夥伴（完成時 follower 的委託） */
  function followers(state, quests) {
    var out = [];
    Object.keys(quests || {}).forEach(function (id) { var f = quests[id].follower; if (f && qstatus(state, quests, id) === 'done' && out.indexOf(f) < 0) out.push(f); });
    return out;
  }

  // ---------------------------------------------------------------- 對話旗標
  /** 播完對話：立 _dlg:<id>，以及 DIALOG_FLAGS／委託 clue_dialogs 對應的旗標。回傳新立的旗標 */
  function onDialog(state, quests, id, dialogFlags) {
    if (!id) return [];
    var F = flags(state), out = [];
    var keep = dialogFlagList();   // 整合4 S-5：有清單時只記被引用的對話
    if (!keep || keep.indexOf('_dlg:' + id) >= 0) F['_dlg:' + id] = true;
    var add = function (f) { if (f && !F[f]) { F[f] = true; out.push(f); } };
    if (dialogFlags && dialogFlags[id]) [].concat(dialogFlags[id]).forEach(add);
    Object.keys(quests || {}).forEach(function (qid) { var cd = quests[qid].clue_dialogs; if (cd && cd[id]) add(cd[id]); });
    return out;
  }

  // ---------------------------------------------------------------- 阿咕兩層提示
  var HINT_FALLBACK = '咕……先跟大家說說話，再打開偵探筆記看看吧。';
  /**
   * v0.7.14 空檔期「下一步」：這一章的清單 steps（NEXT_STEPS_C0n_CONTENT）由上往下取第一個 when 成立的 { id, goal, hint, hint_prefix }。
   * 有進行中的主線、或這一章沒有清單時回 null（畫面照舊）。
   */
  function nextStep(state, quests, steps) {
    if (!steps || !steps.length) return null;
    if (Object.keys(quests || {}).some(function (id) { return !side(id) && qstatus(state, quests, id) === 'active'; })) return null;
    return steps.filter(function (s) { return cond(state, quests, s.when); })[0] || null;
  }
  /** 提示組（ready(id)＝這個委託找齊了，有寫 hint_ready 就改用那一組）：未解機關（目前地圖）→ 進行中委託的步驟 → 委託 → 支線 SIDE → 這一章的下一步（next，可不給）。回傳 { group, prefix, quest } 或 null */
  function hintGroup(state, quests, map, next, ready) { return hintList(state, quests, map, next, ready)[0] || null; }
  function questChapter(id) { var m = /^Q4_C0?(\d+)_/.exec(id); return m ? Number(m[1]) : 1; }
  /**
   * v0.7.17 問阿咕可以講的事，依序列出（hintNext 輪流講）。chapter＝人在哪一章；沒給就照舊只列第一件。
   * 機關還沒解 → 只講機關。其他：這一章的主線 → 別章的主線 → 這一章的支線 → 這一章的下一步 → 別章的支線；
   * 主線做完的步驟不會再列（看 currentStep）。這一章有支線在做時，下一步由 askAgu 接在支線提示後面講，不另外列。
   */
  function hintList(state, quests, map, next, ready, chapter) {
    var pz = ((map && map.puzzles) || []).filter(function (p) { return p.hint && !solved(state, p.id) && cond(state, quests, p.requires); })[0];
    if (pz) return [{ group: pz.hint, prefix: pz.hint_prefix || 'D_C01_HINT_', quest: null }];
    var act = Object.keys(quests || {}).filter(function (id) { return qstatus(state, quests, id) === 'active'; });
    // 主線優先（id 沒有 SIDE／_S 的），同類先講這一章的，再依資料順序
    var away = function (id) { return chapter && questChapter(id) !== chapter ? 1 : 0; };
    act.sort(function (a, b) { return side(a) - side(b) || away(a) - away(b); });
    var out = [], nextHint = next && next.hint ? { group: next.hint, prefix: next.hint_prefix, quest: null } : null;
    for (var i = 0; i < act.length; i++) {
      var q = quests[act[i]], cur = currentStep(state, quests, act[i]);
      var g = (cur && cur.hint) || (q.hint_ready && ready && ready(act[i]) ? q.hint_ready : q.hint);
      if (!g && side(act[i])) g = 'SIDE';
      if (!g) continue;
      if (nextHint && side(act[i]) && away(act[i])) { if (!out.length) out.push(nextHint); nextHint = null; }
      out.push({ group: g, prefix: q.hint_prefix || 'D_C01_HINT_', quest: act[i] });
    }
    if (nextHint && !out.length) out.push(nextHint);
    return out;
  }
  function side(id) { return /SIDE|_S\d/.test(id) ? 1 : 0; }
  var hintTurns = typeof WeakMap === 'function' ? new WeakMap() : null;   // 輪到第幾次，只記在這次開遊戲，不寫進存檔
  /**
   * 按一次「問阿咕」：回傳 { level: 1|2, ids: [對話id], group } 或 { level: 0 }（沒有提示組）。
   * v0.7.17：給了 chapter、又有兩件以上可以講 → 第 1、3、5… 次講第一件（主線），第 2、4… 次輪流講其他件；
   * 可以講的事變了（步驟往前、接了新委託）就從第一件重新開始。
   */
  function hintNext(state, quests, map, next, ready, chapter) {
    var list = hintList(state, quests, map, next, ready, chapter), g = list[0];
    if (!g) return { level: 0, ids: [], group: null };
    if (chapter && hintTurns) {
      var sign = list.map(function (x) { return x.prefix + x.group; }).join('|'), turn = hintTurns.get(state);
      if (!turn || turn.sign !== sign) hintTurns.set(state, turn = { sign: sign, n: 0 });
      if (list.length > 1 && turn.n % 2) g = list[1 + ((turn.n - 1) / 2) % (list.length - 1)];
      turn.n++;
    }
    // v0.7.11：層數分章記（鍵帶 prefix）——以前只用組名，第 1 章 M1 按過兩次，第 6 章 M1 第一次按就跳第 2 層。
    // 舊存檔的層數（'_hint:'＋組名）是第 1～5 章留下的：第 1～5 章照舊讀得到，第 6 章起不吃舊鍵
    var F = flags(state), key = '_hint:' + g.prefix + g.group, old = /^D_C0[1-5]_/.test(g.prefix) ? F['_hint:' + g.group] : 0;
    var lv = Math.min(2, (Number(F[key]) || Number(old) || 0) + 1);
    F[key] = lv;
    return { level: lv, ids: [g.prefix + g.group + '_' + lv], group: g.group, quest: g.quest, nextListed: !!next && list.some(function (x) { return !x.quest && x.group === next.hint; }) };
  }

  // ---------------------------------------------------------------- 偵探筆記
  /** 寫進筆記的頁（when 成立的） */
  function notebookPages(state, quests, pages) {
    return (pages || []).filter(function (p) { return cond(state, quests, p.when); });
  }
  /** 筆記畫面的順序：新的在上面；連在一起的「線索 1、2、3」照號碼從小排到大 */
  function notebookOrder(pages) {
    var out = [], run = [];
    (pages || []).slice().reverse().forEach(function (p) {
      if (/^線索 ?\d/.test(p.title || '')) { run.unshift(p); return; }
      out = out.concat(run, [p]); run = [];
    });
    return out.concat(run);
  }
  /** 進行中委託的目前目標（雙保險） */
  function activeGoals(state, quests) {
    var out = [];
    Object.keys(quests || {}).forEach(function (id) {
      if (qstatus(state, quests, id) !== 'active') return;
      var q = quests[id], cur = currentStep(state, quests, id);
      out.push({ id: id, title: q.title || id, goal: ((cur && cur.goal) || q.goal || '') + haveText(state, cur ? cur.have_of || q.have_of : null), side: !!side(id) });
    });
    return out.sort(function (a, b) { return (a.side ? 1 : 0) - (b.side ? 1 : 0); });
  }


  // ---------------------------------------------------------------- 整合4 S-5：對話紀錄旗標只留有人引用的（QR 存檔碼不會越來越長）
  /** 遞迴收集條件（或任何資料物件）裡的 _dlg: 旗標：字串、{flag}、all／any／not 都算；依出現順序、不重複 */
  function collectDialogFlags(obj, out) {
    out = out || [];
    (function walk(v) {
      if (typeof v === 'string') { if (v.indexOf('_dlg:') === 0 && out.indexOf(v) < 0) out.push(v); return; }
      if (Array.isArray(v)) { v.forEach(walk); return; }
      if (v && typeof v === 'object') Object.keys(v).forEach(function (k) { walk(v[k]); });
    })(obj);
    return out;
  }
  /** world.js 的 dialog_flags（build_content.js 產生）；沒有清單（舊資料、測試地圖）時回 null＝全部保留 */
  function dialogFlagList() {
    var W = typeof window !== 'undefined' ? window.WORLD : null;
    return W && Array.isArray(W.dialog_flags) ? W.dialog_flags : null;
  }
  /**
   * 整合6（審查第 2 輪）：傳送（時光機關、回程光圈、NPC 選單事件）前的檢查。
   * 條件（ev.requires）不成立 → { ok:false, reason:'locked' }（測試模式或除錯入口 debug:true 略過）；
   * 目的地圖不存在或落點不能站（valid(loc) 為 false，例如被改過的存檔碼）→ 改去 startMap 的起點（reason:'fallback'）。
   */
  function warpTarget(ev, state, quests, valid, startMap, debug) {
    if (!ev) return { ok: false, reason: 'none' };
    if (!debug && !passageOpen(state, quests, ev)) return { ok: false, reason: 'locked' };
    var loc = { map: ev.to, x: ev.tx, y: ev.ty };
    if (valid && !valid(loc)) return { ok: true, reason: 'fallback', to: { map: startMap, x: undefined, y: undefined } };
    return { ok: true, reason: null, to: loc };
  }
  /** 整合6：程式直接判斷「播過沒」的對話（game.js 到達 TI1 時看 NPM_ARRIVE）——build_content.js 與測試共用 */
  var PROGRAM_DIALOG_FLAGS = ['_dlg:D_C01_NPM_ARRIVE'];
  /** 整合6：從資料（地圖、委託、偵探筆記、怪物…）算出 WORLD.dialog_flags；build_content.js 與「清單過期」測試用同一段 */
  function dialogFlagsFrom(sources) { return collectDialogFlags(sources, PROGRAM_DIALOG_FLAGS.slice()).sort(); }
  /** 清掉清單外的 _dlg: 旗標（其他旗標不動）。回傳清掉幾個 */
  function pruneDialogFlags(fl, list) {
    list = list === undefined ? dialogFlagList() : list;
    if (!list || !fl || typeof fl !== 'object') return 0;
    var n = 0;
    Object.keys(fl).forEach(function (k) { if (k.indexOf('_dlg:') === 0 && list.indexOf(k) < 0) { delete fl[k]; n++; } });
    return n;
  }
  /** 整合4 D-10：筆記一頁的顯示文字（沒有 who 就不顯示「說的人：」，內文只一份） */
  function notebookText(p) {
    return { title: (p.kind === 'card' ? '🃏 ' : '📝 ') + (p.title || ''), speaker: p.who ? '說的人：' + p.who : '', text: p.text || '' };
  }
  /** 整合4 D-14：機關解開時要播的對話（dialog_done 有資料才播；沒有回 null，畫面用通用句） */
  function solvedDialog(pz, dialogs) { return pz && pz.dialog_done && dialogs && dialogs[pz.dialog_done] ? pz.dialog_done : null; }

  // ---------------------------------------------------------------- v0.7 第 2 章：多段轉轍拉桿、同圖傳送（渡輪）、選站條件
  /**
   * 多段拉桿（maps[].switches[]，ND1 三段轉轍拉桿）：
   *   { id, x, y, var:'數值變數名', label, stages:[{ name, cells:[[x,y]…] }], requires?:條件 }
   * 段數存在數值變數 var（0＝還沒拉過、1..n＝第幾段；存檔 v3 的 state.vars，讀檔就是原本那一段）。
   * 每拉一次：0→1→2→…→n→1 循環（「可以一直切換；一次只開一條」）。
   * 哪些格子開：柵門（gates）的 open 寫 {var, eq:段}，由 gateOpen 判斷；switchCells 只是同一份資料的查詢（測試、畫面用）。
   */
  function switchAt(map, x, y) { return ((map && map.switches) || []).filter(function (s) { return s.x === x && s.y === y; })[0] || null; }
  function switchStage(state, sw) { return Cond.getVar(state, sw.var); }
  function switchName(sw, stage) { var s = sw.stages[stage - 1]; return s ? s.name : ''; }
  /** 拉一次：條件不成立 → { ok:false, reason:'locked' }；成立 → 段數前進一格，回 { ok, stage, name } */
  function switchPull(state, quests, sw) {
    if (sw.requires !== undefined && !cond(state, quests, sw.requires)) return { ok: false, reason: 'locked', stage: switchStage(state, sw) };
    var n = sw.stages.length, next = switchStage(state, sw) % n + 1;
    Cond.setVar(state, sw.var, next);
    return { ok: true, stage: next, name: switchName(sw, next) };
  }
  /** 這一段打開的格子（'x,y' 的表）；stage 沒給＝現在那一段 */
  function switchCells(state, sw, stage) {
    var st = stage === undefined ? switchStage(state, sw) : stage, out = {};
    ((sw.stages[st - 1] || {}).cells || []).forEach(function (c) { out[c[0] + ',' + c[1]] = true; });
    return out;
  }
  /**
   * 同圖傳送（maps[].warps[]，N02 淡水↔八里渡輪）：{ at:[x,y], to:[x,y], kind:'ferry', label, requires?:條件 }
   * 踩到 at 那一格 → 問要不要搭 → 轉場 → 到同一張圖的 to。條件不成立的不算（回 null）。
   */
  function mapWarpAt(map, state, quests, x, y) {
    return ((map && map.warps) || []).filter(function (w) { return w.at && w.at[0] === x && w.at[1] === y && passageOpen(state, quests, w); })[0] || null;
  }
  /** 選站選單（有條件版）：去掉自己這一站，再去掉 requires 不成立的站（烏來要 Q4_C02_S9 接下） */
  function mrtStationsFor(state, quests, mapId, src) {
    return mrtStations(mapId, src).filter(function (s) { return passageOpen(state, quests, s); });
  }

  var Puzzle = {
    flags: flags, qstatus: qstatus, cond: cond, passageOpen: passageOpen, mapKind: mapKind, noMinimap: noMinimap, v06: v06,
    puzzle: puzzle, solved: solved, lampsLit: lampsLit, lampSorted: lampSorted, lampOn: lampOn, lampPress: lampPress, lampReset: lampReset, lampWrongLine: lampWrongLine, lampWrongN: lampWrongN, lampClue: lampClue, dialHint: dialHint, lampCardsLeft: lampCardsLeft,
    codeDigits: codeDigits, codeLabels: codeLabels, codeSegments: codeSegments, puzzleReady: puzzleReady, codeTry: codeTry, codeWrongDialog: codeWrongDialog, dialStep: dialStep, leverPull: leverPull, reward: reward,
    RHYTHM_SOUND: RHYTHM_SOUND, rhythmPads: rhythmPads, rhythmPadAt: rhythmPadAt, rhythmAt: rhythmAt, rhythmSteps: rhythmSteps, rhythmSegments: rhythmSegments,
    rhythmSound: rhythmSound, rhythmCaption: rhythmCaption, rhythmStep: rhythmStep, rhythmReplay: rhythmReplay,
    plantRunNew: plantRunNew, plantPot: plantPot, plantPotsAt: plantPotsAt, plantInSlot: plantInSlot, plantPick: plantPick, plantPlace: plantPlace, plantAt: plantAt,
    fracText: fracText, mixedText: mixedText, cartFits: cartFits, cartRunNew: cartRunNew, cartTrack: cartTrack, cartPlacedOn: cartPlacedOn, cartsLeft: cartsLeft, cartPush: cartPush, cartAt: cartAt,
    hiddenAt: hiddenAt, hiddenOpen: hiddenOpen, investigate: investigate, hiddenBlocked: hiddenBlocked, hiddenCells: hiddenCells, hiddenObstacle: hiddenObstacle,
    chestKind: chestKind, chestVisible: chestVisible, chestNeedsQuestion: chestNeedsQuestion, jokeGet: jokeGet, jokeList: jokeList,
    gateOpen: gateOpen, exitOpen: exitOpen, gatedExits: gatedExits, restOpts: restOpts, restAt: restAt, warpEvents: warpEvents, warpAt: warpAt, talkEvents: talkEvents, lockedRegions: lockedRegions, needsQuest: needsQuest, rescueRegion: rescueRegion,
    mrtStations: mrtStations, mrtLockExit: mrtLockExit, mrtStationsFor: mrtStationsFor,
    switchAt: switchAt, switchStage: switchStage, switchName: switchName, switchPull: switchPull, switchCells: switchCells, mapWarpAt: mapWarpAt,
    respawnMode: respawnMode, spawnAlive: spawnAlive, spawnSpot: spawnSpot, isFixed: isFixed,
    stepDone: stepDone, currentStep: currentStep, stepsDone: stepsDone, talkStep: talkStep, cluesHave: cluesHave, deduceReady: deduceReady, deducePick: deducePick,
    mazeDone: mazeDone, questProgress: questProgress, allowAuto: allowAuto, followers: followers, onDialog: onDialog,
    HINT_FALLBACK: HINT_FALLBACK, nextStep: nextStep, hintGroup: hintGroup, hintList: hintList, hintNext: hintNext, notebookPages: notebookPages, notebookOrder: notebookOrder, activeGoals: activeGoals,
    warpTarget: warpTarget, collectDialogFlags: collectDialogFlags, PROGRAM_DIALOG_FLAGS: PROGRAM_DIALOG_FLAGS, dialogFlagsFrom: dialogFlagsFrom, dialogFlagList: dialogFlagList, pruneDialogFlags: pruneDialogFlags, notebookText: notebookText, solvedDialog: solvedDialog
  };
  if (typeof window !== 'undefined') { window.JQ = window.JQ || {}; window.JQ.Puzzle = Puzzle; }
  if (typeof module !== 'undefined') module.exports = Puzzle;
})();
