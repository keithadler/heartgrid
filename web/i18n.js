/**
 * i18n.js - the words on the page, in English and Japanese.
 *
 * Two kinds of text:
 *   - Fixed text in the HTML.  An element marked data-i18n="key" has its contents swapped for the
 *     translation (data-i18n-aria="key" does the same for its aria-label).  The English is simply what
 *     the HTML already says, so those keys appear only in the Japanese table.
 *   - Text built while playing.  game.js and worksheet.html call I18N.t('key', { values }) and the
 *     {placeholders} are filled in.  Those keys appear in both tables.
 *
 * The language is picked from ?lang=ja / ?lang=en in the address, else the last choice made with the
 * language button, else the browser's own language.  To add a language, add a table and a LABEL.
 */
(() => {
  const STR = {
    en: {
      'title': 'Room {n}: {name}',
      'about': 'The shortest-length claims were checked with the Lean 4 proof assistant against the rules in ' +
        '<code>HeartGrid/Rules.lean</code> (this room: <code>L{n}_solves</code>, <code>L{n}_min</code>). ' +
        'This page runs a separate JavaScript copy of those rules, kept in step by tests. ',
      'about.kernel': 'This room’s search was checked by the Lean kernel.',
      'about.native': 'This room’s search ran as compiled code, which also trusts the Lean compiler.',
      'ratio.idle': 'Moves : shortest',
      'ratio.playing': 'Moves so far : shortest',
      'ratio.won': 'Shortest : yours',
      'proof': 'Shortest possible: <b>{opt}</b> moves.<br>Straight-line distance bound: <b>{bound}</b>. ' +
        'Walls, blocks and ghosts account for the other <b>{extra}</b>.',
      'result.guess': 'Your guess: <b>{guess}</b> · ',
      'result': 'Distance bound: <b>{bound}</b> · Your moves: <b>{moves}</b> · Shortest: <b>{opt}</b>',
      'result.off': '<br>Guess was off by <b>{diff}</b> from your moves.',
      'pause': 'Pause', 'play': 'Play',
      'note.locked': 'The shortest solution unlocks after you clear this room or try it twice.',
      'grid.0': 'Grid (G)', 'grid.1': 'Grid: cells (G)', 'grid.2': 'Grid: lines (G)',
      'aria.board': 'Room {n}. You are on cell {cell}. {hearts} hearts left. ',
      'aria.shut': 'The door is shut.', 'aria.open': 'The door is open.',
      'log.arrows': 'Show as arrows', 'log.points': 'Show as points',
      'tally.waits': 'waits',
      'chart.legend': 'Pink dots: shortest possible. Green rings: your best.',
      'chart.empty': 'Reveal or clear a room to plot its shortest length.',
      'chart.line': ' Line: moves ≈ {slope} × room + {icpt} (about {slope} more moves per room).',
      'fit.show': 'Show line of best fit', 'fit.hide': 'Hide line of best fit',
      'msg.locked': 'The door is sealed – collect every heart first.',
      'msg.splash': 'The block fills the water.',
      'msg.heart': 'Heart collected, {n} left.',
      'msg.open': 'The door opens!',
      'msg.caught': 'Caught! Press Z to undo or R to restart.',
      'msg.caughtShort': 'Caught!',
      'msg.perfect': 'Perfect run – {moves} moves, the shortest possible!',
      'msg.cleared': 'Cleared in {moves} moves (shortest possible: {opt}).',
      'msg.finished': 'You have crossed every room!',
      'msg.guess': 'Guess locked in: {v} moves.',
      'msg.replay': 'Replaying the shortest solution…',
      'banner.caught': 'Caught!', 'banner.caughtSub': 'Z to undo · R to restart',
      'banner.done': 'Every room cleared!', 'banner.doneSub': 'Nicely done',
      // worksheet.html
      'ws.q': '<div><label>Hero starts at (x, y)</label><span></span></div>' +
        '<div><label>Hearts (list each point)</label><span></span></div>' +
        '<div><label>Fewest moves you found</label><span></span></div>',
      'ws.key': 'Key – start {start} · hearts {hearts} · door {door} · shortest solution {opt} moves',
      'ws.arch': 'in the arch wall',
    },
    ja: {
      // ---- fixed text in index.html ----
      'sub': 'ハートをぜんぶ集めて、エメラルドを押して、とびらを開けよう。そして次の部屋へ。',
      'intro.what': 'これは何?',
      'intro.p1': 'HeartGrid は、座標グリッドの上で遊ぶパズルゲームです。ハートをぜんぶ集め、エメラルドのブロックを押し' +
        '(水に落とすと橋になります)、おばけをよけて、とびらから出ましょう。部屋は全部で12。先へ進むほど、必要な手数が増えていきます。' +
        'どの部屋も、いちばん少ない手数がコンピューターで計算され、検証されています。何手かかるか予想して、最短に挑戦し、' +
        'どれだけ近づけたか確かめてみましょう。',
      'intro.source': 'GitHub のソースコード',
      'intro.proofs': 'Lean 4 による証明',
      'intro.sheet': '印刷用グリッド',
      'mit': 'MIT ライセンス',
      'aria.cv': 'ゲーム盤',
      'moves': '手数',
      'hearts': '残りのハート',
      'best': '自己ベスト',
      'pos': '今いるマス (x, y)',
      'net': 'スタートからの移動',
      'ptr': 'ポインターのあるマス',
      'guess.q': '何手でクリアできると思う?',
      'guess.lock': '決定',
      'reveal': '最短手数を見る',
      'btn.wait': '待つ (Space)',
      'btn.undo': '1手戻す (Z)',
      'btn.restart': 'やり直す (R)',
      'btn.solution': '最短の解き方を見る',
      'btn.step': '1手進める',
      'btn.next': '次の部屋 ▶',
      'pad.undo': '1手戻す', 'pad.up': '上', 'pad.wait': '待つ', 'pad.left': '左', 'pad.down': '下', 'pad.right': '右',
      'log.title': '移動の記録',
      'aria.map': '部屋のマップ',
      'more': 'もっと見る',
      'th.room': '部屋', 'th.shortest': '最短', 'th.diff': '前との差', 'th.yours': 'あなた',
      'aria.chart': 'これまでに明らかになった各部屋の最短手数',
      'sheet.link': '(x, y) 座標つきの印刷用グリッド',
      'keys': '矢印キー / WASD で移動 · Space 待つ · Z 1手戻す · R やり直す · G グリッド<br>' +
        '水色の丸いおばけは決まった道を見回ります。紫のツノのあるおばけは、同じ行や列にさえぎるものがないと追いかけてきます。',
      // ---- text built by game.js ----
      'title': '部屋 {n}: {name}',
      'about': '最短手数は、証明支援系 Lean 4 を使い、<code>HeartGrid/Rules.lean</code> のルールに照らして検証されています' +
        '(この部屋: <code>L{n}_solves</code>、<code>L{n}_min</code>)。' +
        'このページでは、同じルールを JavaScript で別に書いたものが動いていて、テストで一致を確かめています。',
      'about.kernel': 'この部屋の探索は Lean のカーネルが検証しました。',
      'about.native': 'この部屋の探索はコンパイルしたコードで実行したため、Lean のコンパイラも信頼しています。',
      'ratio.idle': '手数 : 最短',
      'ratio.playing': 'ここまでの手数 : 最短',
      'ratio.won': '最短 : あなた',
      'proof': '最短は <b>{opt}</b> 手です。<br>直線距離による下限: <b>{bound}</b>。' +
        '残りの <b>{extra}</b> 手は、壁やブロック、おばけによるものです。',
      'result.guess': 'あなたの予想: <b>{guess}</b> · ',
      'result': '距離の下限: <b>{bound}</b> · あなたの手数: <b>{moves}</b> · 最短: <b>{opt}</b>',
      'result.off': '<br>予想と実際の手数の差は <b>{diff}</b> でした。',
      'pause': '一時停止', 'play': '再生',
      'note.locked': '最短の解き方は、この部屋をクリアするか、2回挑戦すると見られます。',
      'grid.0': 'グリッド (G)', 'grid.1': 'グリッド: マス (G)', 'grid.2': 'グリッド: 線 (G)',
      'aria.board': '部屋 {n}。今いるマスは {cell}。ハートは残り {hearts} 個。',
      'aria.shut': 'とびらは閉まっています。', 'aria.open': 'とびらは開いています。',
      'log.arrows': '矢印で表示', 'log.points': '座標で表示',
      'tally.waits': '待ち',
      'chart.legend': 'ピンクの点: 最短手数。緑の輪: 自己ベスト。',
      'chart.empty': '部屋の最短手数を見るかクリアすると、ここに点が打たれます。',
      'chart.line': ' 直線: 手数 ≈ {slope} × 部屋 + {icpt}(1部屋ごとに約 {slope} 手ずつ増えます)。',
      'fit.show': '近似直線を表示', 'fit.hide': '近似直線を隠す',
      'msg.locked': 'とびらは閉ざされています。先にハートをぜんぶ集めましょう。',
      'msg.splash': 'ブロックが水を埋めました。',
      'msg.heart': 'ハートを取りました。残り {n} 個。',
      'msg.open': 'とびらが開いた!',
      'msg.caught': 'つかまった! Z で1手戻すか、R でやり直そう。',
      'msg.caughtShort': 'つかまった!',
      'msg.perfect': 'パーフェクト! {moves} 手、これが最短です!',
      'msg.cleared': '{moves} 手でクリア(最短は {opt} 手)。',
      'msg.finished': 'すべての部屋を通り抜けました!',
      'msg.guess': '予想を決定: {v} 手。',
      'msg.replay': '最短の解き方を再生中…',
      'banner.caught': 'つかまった!', 'banner.caughtSub': 'Z で1手戻す · R でやり直す',
      'banner.done': 'ぜんぶの部屋をクリア!', 'banner.doneSub': 'おみごと!',
      // ---- room names (levels.js keeps the English ones; it is generated, so the translations live here) ----
      'room.1': '入り口', 'room.2': 'はじめてのエメラルド', 'room.3': '橋をかけよう', 'room.4': '見張り番',
      'room.5': 'お堀の道', 'room.6': 'ふたりの見回り', 'room.7': '闇の中の目', 'room.8': '飛び石',
      'room.9': '試練の道', 'room.10': '遠回り', 'room.11': '狩人の間', 'room.12': '最後のとびら',
      // ---- worksheet.html ----
      'ws.title': 'HeartGrid – 印刷用グリッド',
      'ws.h1': 'HeartGrid – 座標つきグリッド',
      'ws.sub': '下の四角はどれも、(x, y) で表されるマスです。原点 (0, 0) は左下のかど。x は右へ、y は上へ大きくなります。<br>' +
        '♥ ハート · ■ エメラルドのブロック · ≈ 水 · ▲ 主人公 · ◆ 見回るおばけ · ◇ 追いかけるおばけ · ▯ とびら',
      'ws.print': '印刷',
      'ws.toggle': '答えを表示 / 隠す',
      'ws.blank': '白紙のグリッド: 自分で点を打ってみよう',
      'ws.blankSub': 'A(2, 3)、B(7, 1)、C(10, 6) を打って、名前を書きましょう。次に3つの点を結び、行と列にそってマスを数えて、それぞれの辺の長さを求めましょう。',
      'ws.q': '<div><label>主人公のスタート位置 (x, y)</label><span></span></div>' +
        '<div><label>ハート(すべての点を書く)</label><span></span></div>' +
        '<div><label>見つけたいちばん少ない手数</label><span></span></div>',
      'ws.key': '答え – スタート {start} · ハート {hearts} · とびら {door} · 最短 {opt} 手',
      'ws.arch': 'アーチの壁の中',
    },
  };
  // What the language button says: it offers the OTHER language, written in that language.
  const LABEL = { en: 'English', ja: '日本語' };
  const KEY = 'heartgridLang';

  function pick() {
    const q = /[?&]lang=([a-z]+)/.exec(location.search);
    if (q && STR[q[1]]) return q[1];
    try { const saved = localStorage.getItem(KEY); if (STR[saved]) return saved; } catch (e) { /* storage blocked: fall through */ }
    return /^ja\b/i.test(navigator.language || '') ? 'ja' : 'en';
  }

  // The English that the HTML shipped with, remembered so that switching back restores it.
  const originalHtml = new WeakMap(), originalAria = new WeakMap(), originalTitle = document.title;

  const I18N = window.I18N = {
    lang: pick(),
    onChange: null,                       // game.js sets this to redraw its own text after a switch

    /** The text for `key` in the current language, with {name} placeholders filled from `vars`. */
    t(key, vars) {
      const table = STR[I18N.lang];
      const s = key in table ? table[key] : key in STR.en ? STR.en[key] : key;
      return vars ? s.replace(/\{(\w+)\}/g, (m, name) => name in vars ? vars[name] : m) : s;
    },

    /** A room's name: translated if this language has one, otherwise the English name from levels.js. */
    roomName(lv) { return STR[I18N.lang]['room.' + lv.n] || lv.name; },

    /** Swap every marked element in the page over to the current language. */
    apply() {
      const table = STR[I18N.lang];
      document.documentElement.lang = I18N.lang;
      document.title = table[document.body.dataset.i18nTitle] || originalTitle;      // <body data-i18n-title="key">
      document.querySelectorAll('[data-i18n]').forEach(el => {
        if (!originalHtml.has(el)) originalHtml.set(el, el.innerHTML);
        const key = el.dataset.i18n;
        el.innerHTML = key in table ? table[key] : originalHtml.get(el);
      });
      document.querySelectorAll('[data-i18n-aria]').forEach(el => {
        if (!originalAria.has(el)) originalAria.set(el, el.getAttribute('aria-label'));
        const key = el.dataset.i18nAria;
        el.setAttribute('aria-label', key in table ? table[key] : originalAria.get(el));
      });
      // The language button(s): show the other language's name, and say which language that text is in.
      document.querySelectorAll('[data-lang-switch]').forEach(b => {
        const other = I18N.lang === 'ja' ? 'en' : 'ja';
        b.textContent = LABEL[other]; b.lang = other;
        b.onclick = () => I18N.set(other);
      });
    },

    /** Change language, remember the choice, and redraw. */
    set(lang) {
      if (!STR[lang] || lang === I18N.lang) return;
      I18N.lang = lang;
      try { localStorage.setItem(KEY, lang); } catch (e) { /* private mode: just not remembered */ }
      I18N.apply();
      if (I18N.onChange) I18N.onChange();
    },
  };
})();
