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
    "note": "note1hwtujde03yxavpraavct75jr0fd45zsa05rzft4ygc8ala4vmfpsvr3vgm",
    "url": "https://muse.ai/s/qi-cao-qi-yin-zhou-xcxz76xnxaxlwwxpy/sNEq0DmlqATd9jttV_SN9IunR0EFQfGRf2nH1hNcfTc"
  },
  {
    "title": "七草粥ガチャ",
    "by": "ぺぇ",
    "npub": "npub1ddhpnnj84ytuhcf6vlhtgpf6nvcpu78vny2p8e64f9fs3rkk95ashxgr8s",
    "note": "note1dt8fazzat3lmc46j9vudg5my27gey22uzj2em6pf5g37s2aszf3s5v06lr",
    "url": "https://petansayu.github.io/nanakusa-gacha/",
    "say": "通りすがりの7人で、一杯の七草粥を。ガチャで引いた具材が「なぜ七草粥にふさわしいか」をひと言プレゼンして、鍋に投入してください。カニが出ても、コーラが出ても。",
    "prompt": "7人で1回ずつガチャで具材を引いて七草粥を作る遊びを作りたいです。案を考えてください。"
  }
];
