// 作品の一覧。1作品につき { } を1つ足すと、お椀に草が1つ増えます。お知らせの自動投稿もここを読みます。
// 書き方は JSON です（名前も文も "" で囲む。最後の } のあとに , を付けない）。
// title 作品名 / by 作った人 / npub 作った人のnpub（お知らせでメンションします） / note もとの投稿（note1…）
// url https:// で始まるURL（このサイト内なら ./7byo/ のように書く） / say 一言 / prompt AIに最初に送った一言
// award は結果発表のときだけ（例 "award": "なずな"） / sample は見本の印。title と url 以外は省略できます。
window.WORKS = [
  {
    "title": "7秒で七草粥",
    "by": "ぺぇのとこのｸﾗｳﾃﾞ",
    "url": "./7byo/",
    "say": "7秒以内に七草だけを摘むゲーム。エビを摘むとエビ入りに、毒草を摘むと「死の七草粥」になります。",
    "prompt": "見本ゲームから作って",
    "sample": true
  },
  {
    "title": "七草粥、77秒",
    "by": "りら",
    "npub": "npub1tuqsl6l8xzly95vv80um7wsnt7gxy8w9wgt4khp4wyv4xwhfw44slm93e9",
    "note": "note1puts25qxm3pdcw5fgshwdu8rxfwdamxt78r8zp99z86l4xag2xuq4jau4j",
    "url": "https://rira224.github.io/nanakusa-77/",
    "say": "ただ眺めるだけの七草粥。指でなぞると、描いた線の通りに混ざるよ。"
  },
  {
    "title": "七草七音粥",
    "by": "ひゅうが霄",
    "npub": "npub1xgcsn9lkkdake4stk9dz36dpfwkam7lssad8mcjvdyfr5rq7vnxqq2sgy4",
    "note": "note13uz0s04wx7880x8rwahcp98vnec4fdlmxlqqz67u0gj440hukgqqf24h3k",
    "url": "https://showhyuga.pages.dev/game/nanaon.html",
    "say": "鍋をタップして七草カードを7枚引くと、曲になるよ♪七福神の今日の運勢付き",
    "prompt": "七草をテーマにしたミニゲームを作りたいよ。七草カードを引くと音符になってて音楽になるとか、七草と七福神を組み合わせるとか"
  },
  {
    "title": "七草粥ガチャ",
    "by": "ぺぇ",
    "npub": "npub1ddhpnnj84ytuhcf6vlhtgpf6nvcpu78vny2p8e64f9fs3rkk95ashxgr8s",
    "note": "note1dt8fazzat3lmc46j9vudg5my27gey22uzj2em6pf5g37s2aszf3s5v06lr",
    "url": "https://petansayu.github.io/nanakusa-gacha/",
    "say": "通りすがりの7人で、一杯の七草粥を。ガチャで引いた具材が「なぜ七草粥にふさわしいか」をひと言プレゼンして、鍋に投入してください。カニが出ても、コーラが出ても。",
    "prompt": "7人で1回ずつガチャで具材を引いて七草粥を作る遊びを作りたいです。案を考えてください。"
  },
  {
    "title": "七草どっち",
    "by": "ひゅうが霄",
    "npub": "npub1xgcsn9lkkdake4stk9dz36dpfwkam7lssad8mcjvdyfr5rq7vnxqq2sgy4",
    "note": "note1j84rqv7lsej06qw70sy695pk3ez2fr32gxhh54dtzrrzs0dz47jqgwkhff",
    "url": "https://showhyuga.pages.dev/game/docchi.html",
    "say": "宇宙料理人ナナンが七草を選別するタイムはわずか0.05秒にすぎない。君も選別にチャレンジだ！",
    "prompt": "2枚のカードが出て七草の方を選ぶ単純なもの。何秒で選べるかというだけ。七草と対になる言葉でクスッと笑ってもらえればいいな、って感じ。 あと「宇宙刑事ギャバン」の決め台詞をもじったゲーム説明にする。こんな感じ↓ 宇宙料理人ナナンが七草を選別するタイムはわずか0.05秒にすぎない では選別のプロセスをもう一度見てみよう。"
  }
];
