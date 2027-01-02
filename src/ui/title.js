/* 標題畫面：點一下開始（解鎖 iPad 音效）→ 繼續／新的冒險（名字＋男生/女生）／存檔碼
 * 不提供 Google 登入（Google 政策不允許以兒童為對象的應用程式使用 Google 登入）；存檔走 SaveProvider（本機＋存檔碼）。 */
(function () {
  'use strict';
  // v0.6.5 第四段（V65-03）：存檔是比較新的遊戲存的（存檔版本 > 程式版本）時，給四年級看得懂、知道存檔沒壞的說法
  var NEWER_SAVE = '這個存檔是比較新的遊戲存的。請把網頁重新整理（或關掉再打開）再試一次，存檔還在。';
  var J = window.JQ;
  function h() { return J.UI.h.apply(null, arguments); }

  /**
   * o = { summary: {name, level, job}|null, loadError: '', migrated: bool,
   *       onContinue(), onNew(name, gender), onImport(code) → Promise<string|''>（錯誤訊息） }
   */
  function show(o) {
    var screen = h('div.title-screen', { role: 'main' });
    // 勇者大冒險II（GDD 7.2 B8）：標題圖用 title_bg.webp（老闆 2026-10-19 選定封面 v1；由 pack_assets.py 列進 art_manifest）；還沒有圖時用純色背景＋主角圖
    var titleArt = J.Assets.art().ui.title_bg ? J.Assets.resolveUrl(J.Assets.art().ui.title_bg) : null;
    if (titleArt) { screen.style.backgroundImage = 'url("' + titleArt + '")'; screen.classList.add('has-art'); }
    var handle = J.UI.open(screen, { modal: false, label: '標題畫面', escClose: false });
    // 標題動畫：四年級版 title_anim_g4.js（配封面 v1；三年級版 title_anim.js 不載入）；J.TitleAnim 不存在或不能播時 anim 一律 false
    var anim = !!(titleArt && J.TitleAnim && J.TitleAnim.start(screen, titleArt));
    var closeTitle = handle.close;
    handle.close = function () {
      if (anim) { anim = false; try { J.TitleAnim.stop(); } catch (e) { /* 停不下來也不影響進遊戲 */ } }
      return closeTitle.apply(handle, arguments);
    };
    /** 清掉標題畫面的內容（動畫畫布留著，放回最底層） */
    function clearScreen() {
      screen.innerHTML = '';
      if (anim) J.TitleAnim.attach(screen);
    }
    var heroes = h('div.title-heroes', { 'aria-hidden': 'true', html: J.Assets.domIcon(J.Assets.heroKey('f', 'novice'), { size: 96, label: '女' }) +
      J.Assets.domIcon('pet_agu', { size: 56, label: '咕' }) + J.Assets.domIcon(J.Assets.heroKey('m', 'novice'), { size: 96, label: '男' }) });

    function frame(children) {
      clearScreen();
      // 老闆 2026-10-19「標題也不完全」：主標＋副標「怪盜與消失的文物」都要出現；年級說明縮小放在下面
      screen.appendChild(h('h1', { 'aria-label': J.CONFIG.GAME_TITLE + '：' + J.CONFIG.GAME_SUBTITLE }, [J.CONFIG.GAME_TITLE, h('span.title-subtitle', { text: J.CONFIG.GAME_SUBTITLE })]));
      screen.appendChild(h('div.sub', { text: '國小四年級・學習冒險' }));
      // v1.0.1「已有 N 位冒險者加入」＋轉職人數（game.js 讀到數字才顯示）：直式在副標題下面的天空；橫式由 CSS 移到左上角（封面中央是女主角）
      if (o.counterEl) screen.appendChild(o.counterEl);
      if (o.tiersEl) screen.appendChild(o.tiersEl);
      // 第 3 輪 H-07：兩行再包進同一個容器（橫式由 CSS 放左上角、上下跟著排；直式照舊在副標下面置中）。上面兩行保留（既有測試釘住），h() 會把它們搬進容器
      if (o.counterEl || o.tiersEl) screen.appendChild(h('div.title-stats', {}, [o.counterEl, o.tiersEl].filter(Boolean)));
      // 待辦 #56：人數顯示中 → .title-screen 掛 has-count（CSS 不用 :has(.title-count:not([hidden]))）；之後才讀到數字時由 game.js 補掛
      if (o.counterEl && !o.counterEl.hidden) screen.classList.add('has-count');
      // 「職業樹 ›」：DOM 順序和一代一樣排在人數後面（讀屏、Tab 先讀到標題）；CSS 絕對定位在右上角，畫面位置不變（審查 S-3）
      if (J.JobTree) J.JobTree.mountButton(screen);
      screen.appendChild(heroes);
      // v0.8 電腦版瀏覽器被縮放（同網域的其他網站縮小過）：提示一次 Ctrl＋0；關掉後這次開啟不再出現；平板不提示
      var z = J.Zoom ? J.Zoom.current() : { show: false };
      if (z.show && !window.__jqZoomHintClosed) {
        var hint = h('div.win.zoom-hint', { role: 'status' }, [h('span', { text: J.Zoom.MESSAGE }),
          h('button.ghost.zoom-close', { 'aria-label': '關閉縮放提示', onclick: function () { window.__jqZoomHintClosed = true; if (hint.parentNode) hint.parentNode.removeChild(hint); } }, ['✕'])]);
        hint.dataset.ratio = String(z.ratio);
        screen.appendChild(hint);
      }
      children.forEach(function (c) { if (c) screen.appendChild(c); });
      // v0.7.2 底部小字：聯絡作者（排在內容之後、推到最下面，不會蓋住按鈕）
      screen.appendChild(h('p.title-author', {}, ['聯絡作者：', h('a.author-mail', { href: 'mailto:' + J.Feedback.EMAIL, text: J.Feedback.EMAIL })]));
    }

    function tapScreen() {
      var tap = h('button.primary.tap', { onclick: function () {
        J.Audio.unlock(); J.TTS.warmUp(); J.Audio.play('select');
        // v0.9.5 片頭動畫：第一次（還沒看過）在選單之前播，配標題序曲；看過就直接進選單（家長設定可以重看）
        if (J.Opening && J.Opening.shouldPlay()) {
          var M = window.JQ.Music, music = false;
          try { music = !!(M && M.current && M.current().want === 'title'); } catch (e) { music = false; }   // 存檔裡關掉音樂時，標題曲本來就沒有播
          if (J.Opening.play({ music: music, onDone: function () { menu(); } })) return;
        }
        menu();
      } }, ['點一下', h('wbr'), '開始']);   // 窄的直式手機才在「點一下／開始」之間換行（style.css：word-break: keep-all）
      // v0.9.6 老闆：「開始」下移到主角腳邊（男生的右邊，不擋住兩位主角和阿咕），說明文字跟著移；聯絡作者仍在最底下
      frame([h('div.title-start', {}, [tap, h('p.note', { text: '可以用滑鼠、觸控或鍵盤（方向鍵走路，兩鍵一起按就斜走；空白鍵或 Z 鍵對話）來玩。' })])]);
      setTimeout(function () { tap.focus(); }, 50);
    }

    /**
     * v1.0.6「存檔有限」提醒（systems/savetip.js）：選單出現時最多每 7 天顯示一次（bq4_save_tip_at 記時間）。
     * 放在選單按鈕下面的小框（不蓋住「繼續冒險」「新的冒險」），按「知道了」收起來；這次開啟回到選單時照樣顯示，直到收起來。
     * 從主畫面圖示開啟（standalone／fullscreen）時只提醒備份存檔碼。
     */
    var saveTipText, saveTipClosed = false;
    function saveTipBox() {
      if (saveTipText === undefined) {
        saveTipText = null;
        try { saveTipText = J.SaveTip ? J.SaveTip.take(window.localStorage, Date.now(), window) : null; } catch (e) { saveTipText = null; }
      }
      if (!saveTipText || saveTipClosed) return null;
      // 待辦 #55：很矮的橫式（667×375）框內只露出 3 行，文字還沒看完時在「知道了」下面顯示「▼ 往下滑」（CSS 只在高 ≤ 400 的橫式顯示）
      var tipText = h('span.save-tip-text', { text: saveTipText });
      var more = h('span.save-tip-more', { 'aria-hidden': 'true', hidden: true, text: '▼ 往下滑' });
      var tip = h('div.win.save-tip', { role: 'note', 'aria-label': '存檔提醒' }, [
        h('span.save-tip-icon', { 'aria-hidden': 'true', text: '💾' }),
        tipText,
        h('div.save-tip-side', {}, [
          h('button.ghost.save-tip-close', { onclick: function () { saveTipClosed = true; if (tip.parentNode) tip.parentNode.removeChild(tip); } }, ['知道了']),
          more])]);
      var updMore = function () {
        if (!tip.isConnected) { window.removeEventListener('resize', updMore); return; }
        more.hidden = !(tipText.scrollHeight - tipText.scrollTop - tipText.clientHeight > 2);
      };
      tipText.addEventListener('scroll', updMore);
      window.addEventListener('resize', updMore);
      requestAnimationFrame(updMore);
      return tip;
    }

    function menu(message) {
      var box = h('div.menu');
      if (o.summary) {
        box.appendChild(h('button.primary', { onclick: function () { handle.close(true); o.onContinue(); } },
          ['繼續冒險（' + o.summary.name + '・等級 ' + o.summary.level + '）']));
      }
      box.appendChild(h('button' + (o.summary ? '' : '.primary'), { onclick: newGame }, ['新的冒險']));
      box.appendChild(h('button', { onclick: importCode }, ['用存檔碼繼續']));
      var notes = [];
      // v1.0（夜班審查）：舊存檔升級失敗的說明本身就寫了該怎麼做，直接顯示
      if (o.loadError) notes.push(h('p.note.load-error', { role: 'alert', text: /原本的存檔還在/.test(o.loadError) ? o.loadError : /版本比遊戲新/.test(o.loadError) ? NEWER_SAVE : '原本的存檔沒辦法讀取（' + o.loadError + '）。可以用存檔碼還原，或開始新的冒險。' }));
      if (message) notes.push(h('p.note', { role: 'alert', text: message }));
      var tip = saveTipBox();
      if (tip) notes.push(tip);
      else notes.push(h('p.note', { text: '存檔只放在這台裝置。要換裝置時，請家長在「設定」產生存檔碼。' }));
      frame([box].concat(notes));
      setTimeout(function () { var b = box.querySelector('button'); if (b) b.focus(); }, 50);
    }

    function newGame() {
      var gender = 'f';
      var nameInput = h('input', { type: 'text', id: 'hero-name', maxlength: '8', autocomplete: 'off', placeholder: '例如：小海星', 'aria-describedby': 'name-note' });
      var err = h('p.small', { role: 'alert' });
      var cards = h('div.choice-cards', { role: 'radiogroup', 'aria-label': '主角' });
      function renderCards() {
        cards.innerHTML = '';
        [['f', '女生'], ['m', '男生']].forEach(function (g) {
          cards.appendChild(h('button', { role: 'radio', 'aria-checked': String(gender === g[0]), 'aria-pressed': String(gender === g[0]), onclick: function () { gender = g[0]; renderCards(); } },
            [h('span', { html: J.Assets.domIcon(J.Assets.heroKey(g[0], 'novice'), { size: 72, label: g[1], alt: '' }) }), g[1]]));
        });
      }
      renderCards();
      var form = h('form.win.panel.narrow.newgame', { onsubmit: function (e) {
        e.preventDefault();
        var raw = nameInput.value;
        var clean = J.State.cleanName(raw);
        if (!raw.trim() || clean === '小冒險者' && raw.trim() !== '小冒險者') { err.textContent = '請取一個 1 到 8 個字的冒險者名字（不用填真名）。'; nameInput.focus(); return; }
        var go = function () { handle.close(true); o.onNew(clean, gender); };
        if (o.summary) J.UI.confirm('這台裝置已經有「' + o.summary.name + '」的存檔，開始新的冒險會蓋掉它。要繼續嗎？', '蓋掉，開始新的', '不要').then(function (y) { if (y) go(); });
        // v1.0（夜班審查）：讀不進來的存檔（例如舊存檔升級失敗）一樣要先確認，不能默默蓋掉
        else if (o.loadError) J.UI.confirm('這台裝置有一份現在讀不進來的存檔。開始新的冒險會蓋掉它。建議先請家長處理。還是要開始新的嗎？', '蓋掉，開始新的', '不要').then(function (y) { if (y) go(); });
        else go();
      } }, [
        h('h2', { text: '新的冒險' }),
        h('div.field', {}, [h('label', { for: 'hero-name', text: '冒險者名字' }), nameInput,
          h('p.small', { id: 'name-note', text: '不用填真名喔！取一個冒險者名字就好（1–8 個字，不能有空白或符號 < >）。' })]),
        h('h3', { text: '選擇主角' }), cards,
        h('p.small', { text: '只會改變主角的樣子，故事和能力都一樣。' }),
        h('div.newgame-foot', {}, [err,   // 固定在視窗下緣，矮螢幕不用往下捲就看得到「出發！」
          h('div.row.end', {}, [h('button', { type: 'button', onclick: function () { menu(); } }, ['返回']), h('button.primary', { type: 'submit' }, ['出發！'])])])
      ]);
      clearScreen();
      screen.appendChild(form);
      setTimeout(function () { nameInput.focus(); }, 50);
    }

    function importCode() {
      var box = h('textarea', { 'aria-label': '存檔碼', placeholder: '把存檔碼貼在這裡（J41-、J4Z-、J4Y- 開頭）' });
      var err = h('p.small', { role: 'alert' });
      var form = h('form.win.panel.narrow', { onsubmit: function (e) {
        e.preventDefault();
        Promise.resolve(o.onImport(box.value)).then(function (msg) {
          if (msg) { err.textContent = msg; return; }
          handle.close(true);
        });
      } }, [h('h2', { text: '用存檔碼繼續' }), h('p', { text: '貼上之前在「家長設定」產生的存檔碼。存檔碼錯了不會蓋掉原本的進度。' }), box, err,
        h('div.row.end', {}, [h('button', { type: 'button', onclick: function () { menu(); } }, ['返回']), h('button.primary', { type: 'submit' }, ['讀取'])])]);
      clearScreen();
      screen.appendChild(form);
      setTimeout(function () { box.focus(); }, 50);
    }

    tapScreen();
    return handle;
  }

  window.JQ = window.JQ || {};
  window.JQ.Title = { show: show };
})();
