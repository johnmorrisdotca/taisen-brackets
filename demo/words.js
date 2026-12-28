// The demo pages' words, English and Japanese side by side. The shared header and footer have theirs (scripts/page.ts). An element with data-words="key" is given WORDS[language][key]
// (data-words-label and data-words-title set aria-label and title); `code` becomes code and [text](address) a link. Team, athlete and club names are not translated.

export const WORDS = {
  en: {
    playground: "Playground", lookRow: "Look", sport: "Sport", example: "Example", language: "Language", bracketLanguage: "Language of the bracket", size: "Size", view: "View", style: "Style", bracketStyle: "Style of the bracket",
    layout: "Layout", look: "Look", background: "Background", custom: "Custom", preset: "Preset", colours: "Colours", colour1: "Ground, first colour", colour2: "Ground, second colour", colour3: "Glow colour", colour4: "Pattern colour",
    angle: "Angle", intensity: "Intensity", seed: "Seed", pictureRow: "Picture", image: "Image", fit: "Fit", fitCover: "Cover", fitContain: "Contain", dim: "Dim", shape: "Shape", halves: "Halves", leftToRight: "Left to right",
    trophyRow: "Trophy", trophyStyle: "Trophy style", metal: "Metal", line: "Line", colour: "Colour", show: "Show",
    scores: "Scores", seeds: "Seeds", champion: "Champion", trophy: "Trophy", third: "Third place", labels: "Round names", path: "Champion's path", links: "Links on the boxes", codes: "Codes", vs: "vs", headers: "Headers", at: "AT",
    auto: "Auto", wide: "Wide", square: "Square", card: "Card", phone: "Phone", bracket: "Bracket", roadView: "Road to the final", road: "Road", classic: "Classic", light: "Light", dark: "Dark", poster: "Poster",
    play: "Play", pause: "Pause", restart: "Play again", games: "Games", gameOf: "{k} of {n}",
    whatToShow: "What to show", tabPicture: "Picture", tabTable: "Table", tabTableTitle: "The same bracket as a table, for a screen reader, a search engine or print", tabCall: "The call", theBracket: "The bracket",
    sections: "Sections", jumpBoard: "Judo scoreboard", jumpQueue: "Mat queue", jumpRoad: "Judoka's road", jumpRankings: "Rankings", jumpMedals: "Medal table", jumpBoards: "Broadcast boards", jumpLayouts: "Layouts", jumpBackgrounds: "Backgrounds", jumpFinal: "Road to the final",
    callSummary: "The call that draws it",
    boardTitle: "Judo scoreboard",
    boardText: "The scoreboard of one judo contest, drawn by `judoScoreboard` for the state you set: the athletes with their flags and codes, the ippon, waza-ari and yuko counters, the shido cards, the clock, golden score and the osaekomi timer, on a TV, a tablet or an upright tablet, as a screen board or as table-top flip cards. Live updating is your job: draw again with the new state. The state is in the address and nowhere else. The names are invented.",
    scoreboard: "The scoreboard",
    queueTitle: "Contest card and mat queue board",
    queueText: "Two more screens for a judo event, drawn by `judoContestCard` and `judoMatQueue`: the card shown when the athletes enter (the category and round, the white athlete over the blue one, flags and codes), and the board of upcoming contests per mat, each mat with its big number and colour and the contests in order with their numbers. Choose how many mats; the first contest of a mat is the one on now. The athletes are invented.",
    theScreen: "The screen",
    judoRoadTitle: "Road to the final of a judoka",
    judoRoadText: "The panel for a broadcast or a hall screen: one athlete's block (flag, name, code, coach) and the contests they have won on the way, most recent first, each with its round, the opponent and how it was won. `judoWins` reads the wins from the bracket of the Judo example in Browse (the same made-up men's -66 kg category); choose any of its 16 athletes, a bronze medallist's repechage and bronze medal contest included. A bye is a quiet row.",
    rankingTitle: "Rankings",
    rankingText: "A ranking for any sport, drawn by `rankingList` from your own data: a title and a category, then the entries as a podium (the top three in gold, silver and bronze above a compact list), as one featured row above two columns, or as a plain list. Text first, with no photo to leave empty: rank, flag (a country's or a Canadian province's), name, club, points, and the movement since the last list, with newly ranked athletes marked NR, tied ranks, a champion row (C) and paging. `rankingNumberOnes` draws the number one of each category as a card, and `rankingEntryList` an event's entry list in the order of the draw with each athlete's ranking beside the name (NR where there is none), and `rankingMatchup` the head-to-head card of two athletes with their previous meetings and the record. The athletes and clubs are invented; the flags are only there to show a country's and a province's.",
    rankingStage: "The ranking list",
    medalTitle: "Medal table",
    medalText: "A medal table for any sport, drawn by `medalTable`: ranked gold first, as the Olympic table is, or by the total, with equal rows sharing a rank (5, 5, 7), a flag or a badge for each country or team, and the three medals and the total. `tallyMedals` adds up a list of medals, filtered to one sport, one weight class or one Games, so that one list gives the table of an event, of a sport and of all time. The medals are invented, and the former countries (the Soviet Union, West Germany, Czechoslovakia, Yugoslavia, the Unified Team) are drawn as badges with their codes, as Hata has no flags for them yet.",
    medalStage: "The medal table",
    boardsTitle: "Broadcast boards",
    boardsText: "Boards in the manner of a results graphic on a television broadcast, for a screen or to place over a picture: a title band with an icon, a sub bar, a row for each athlete with its rank, country code, a 4:3 flag, the name, a record badge (`OR`, `WR`, `NR`) and one or more columns of scores or times at the sport's own precision. `resultsBoard` returns a standalone SVG of the width you choose and a height that follows from the rows (`resultsBoardSize`, shown below). `boutBoard` draws the bout presentation: the two athletes in a red and a blue band, the referee and the judges. `broadcastMedalTable` draws the medal table with a disc for each medal. Nothing of any games, federation or broadcaster is drawn. The athletes and results are invented.",
    boardsSizeBefore: "Size of this board:", boardsSizeAfter: "(width by height).", boardsSize: "{w} by {h}", boardsStage: "The broadcast board",
    galleryTitle: "Gallery", galleryText: "Every example, in the language chosen in Browse. Tap one to open it there.",
    layoutsTitle: "Layouts", layoutsText: "The same ties drawn nine ways: the tree, rows, shields, a score-update card, tall columns, the NBA's play-in, a series card, the group tables and the postseason picture (logo tiles, the result beside each pair). Each takes the backgrounds, both looks, the four sizes and the seven languages. Tap one to open it in Browse.",
    bgsTitle: "Backgrounds", bgsText: "Twenty-five backgrounds, each drawn in code and each in a dark and a light variant, on the sport it suits: ice, hardwood, an infield, turf and a pitch among them. The text, lines and boxes take the colours that read over each. Tap one to use it in Browse; the picker there also takes your own colours and a picture of your own, which stays in your browser.",
    finalTitle: "The road to the final", finalText: "The two finalists of a tournament and the way each came, drawn by `roadToFinal` in four sizes and in the language chosen in Browse. The finalists, the matches on their way and the results are real (the men's World Cups of 2022 and 2026 and the 2024 Stanley Cup playoffs, from the demo's own data), and the nations' flags are Hata's.",
    picturesOrTables: "Pictures or tables", pictures: "Pictures", tables: "Tables",
    creditTrophies: "Trophies in the demo are the generic emblems of [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (MIT), drawn through the `emblems` option; Taisen does not depend on it.",
    creditFlags: "Flags in the demo are drawn from [Hata](https://github.com/johnmorrisdotca/hata); the source and licence of each is in its manifest, and the codes used are listed in [NOTICE.md](https://github.com/johnmorrisdotca/taisen-brackets/blob/main/NOTICE.md).",
    creditResults: "Results, read through [spxn.com](https://spxn.com): the World Cups of 1938 and 2022 from [The Fjelstul World Cup Database](https://github.com/jfjelstul/worldcup) ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/legalcode)); the World Cup of 2026 from [openfootball](https://github.com/openfootball/worldcup) (CC0); the NHL playoffs of 1984 and 2024 from the NHL; the 2024 NBA playoffs, the NBA play-in of 2024 and the CFL playoffs from English Wikipedia (CC BY-SA 4.0); the 2024 MLS Cup Playoffs from [openfootball](https://github.com/openfootball/world) (CC0) and English Wikipedia (CC BY-SA 4.0); the 2024 NFL playoffs from [nflverse](https://github.com/nflverse/nflverse-data) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)); the MLB postseason: the information used here was obtained free of charge from and is copyrighted by Retrosheet. Interested parties may contact Retrosheet at [www.retrosheet.org](https://www.retrosheet.org).",

    own: "Own", plain: "Plain", customBg: "Custom", imageBg: "Image", bgPick: "Choose an image of 6 MB or less.", bgRead: "{name}, read here and not uploaded.",
    hover: "Hover over the bracket to watch the games come in (tap it on a phone).",
    roadNote: "The road to the final, drawn from the same tournament as the bracket: the two sides of the final, the ties each played on the way, and the score between their flags.",

    ippon: "Ippon", wazaAri: "Waza-ari", yuko: "Yuko", shido: "Shido", on: "On", off: "Off", ipponToggle: "{side}: ippon on or off", fewer: "{side}: fewer {what}", more: "{side}: more {what}",
    boardStyleBoard: "Board", flipCards: "Flip cards", tv: "TV", tablet: "Tablet", tabletTall: "Tablet, upright", white: "White", blue: "Blue", clock: "Clock", time: "Time", osaekomi: "Osaekomi", osaNone: "none", osaWhite: "white holds", osaBlue: "blue holds", seconds: "Seconds",
    goldenScore: "Golden score", finished: "Contest finished", blueFirst: "Blue first", impossible: "That state cannot happen in judo: {reason}",
    screen: "Screen", matQueue: "Mat queue", contestCard: "Contest card", mats: "Mats", athlete: "Athlete", block: "Block", order: "Order", latestFirst: "Latest first", oldestFirst: "Oldest first",

    board: "Board", resultsView: "Results board", boutView: "Bout presentation", medalsView: "Medal table", exApparatus: "Gymnastics apparatus final", exAllAround: "All-around", exSwimming: "Swimming final, record badge", exAthletics: "Athletics 100 m", exSkating: "Speed skating",
    night: "Night", paper: "Paper", plainRank: "Plain", rank: "Rank", redBox: "Red box", medalBoxes: "Medal boxes", icon: "Icon", medalIcon: "Medal", stopwatch: "Stopwatch", none: "None", width: "Width", names: "Names", asGiven: "As given", capitals: "Capitals",

    rankShow: "Show", rankingList: "Ranking list", numberOnes: "Number ones", entryList: "Entry list", headToHead: "Head to head", list: "List", withChampion: "{category} (with a champion)", podium: "Podium", featured: "Featured, two columns", plainList: "Plain list",
    phoneSize: "Phone", squareCard: "Square card", tallCard: "4:5 card", movement: "Movement", arrows: "Arrows", rowColours: "Row colours", both: "Both", columns: "Columns", byStyle: "By style", one: "One", two: "Two", name: "Name",
    surnameFirst: "SURNAME Given", givenFirst: "Given SURNAME", meetings: "Meetings", sixMeetings: "Six meetings", noneYet: "None yet", asDrawn: "As drawn", byRanking: "By ranking", entries: "Entries", allThatFit: "All that fit", tenAPage: "10 a page", fiveAPage: "5 a page", page: "Page", previous: "Previous", next: "Next",

    weightClass: "Weight class", all: "All", gamesRow: "Games", allTime: "All time", rankBy: "Rank by", goldFirst: "Gold first", totalMedals: "Total medals", rows: "Rows", top10: "Top 10", top5: "Top 5",
    judo: "Judo", wrestling: "Wrestling", judoAndWrestling: "Judo and wrestling", allGames: "all Games", gamesOf: "Games of {year}",

    builderHeading: "Build a bracket, copy the code", builderLede: "Choose what you want and the bracket is drawn by the package, here, in your browser. The code under it draws the same one.",
    gettingStarted: "Getting started", looksGuide: "Layouts, looks and backgrounds", apiReference: "API reference",
    teams: "Teams", theme: "Theme", tabModule: "The call", tabHtml: "In a page", frameNote: "The embed page draws a sample knockout. For your own games, use the call.", builderCredit: "Taisen Brackets (MIT). Original drawings, with no team logos or marks.",
    bgNone: "none", sizeWide: "wide", sizeSquare: "square", sizeCard: "card", sizePhone: "phone", lookClassic: "classic", lookRoad: "road", themeAuto: "auto", themeLight: "light", themeDark: "dark", themePoster: "poster",
    layoutTree: "tree", layoutRows: "rows", layoutShields: "shields", layoutUpdate: "update", layoutColumns: "columns",
  },
  ja: {
    playground: "お試し", lookRow: "スタイル", sport: "競技", example: "例", language: "言語", bracketLanguage: "トーナメント表の言語", size: "サイズ", view: "表示するもの", style: "スタイル", bracketStyle: "トーナメント表のスタイル",
    layout: "レイアウト", look: "配色", background: "背景", custom: "カスタム", preset: "もとにする背景", colours: "色", colour1: "下地の色1", colour2: "下地の色2", colour3: "光の色", colour4: "模様の色",
    angle: "角度", intensity: "強さ", seed: "模様の番号", pictureRow: "画像", image: "画像", fit: "合わせ方", fitCover: "全面に広げる", fitContain: "全体を入れる", dim: "暗くする", shape: "形", halves: "左右から中央へ", leftToRight: "左から右へ",
    trophyRow: "トロフィー", trophyStyle: "トロフィーのスタイル", metal: "メタル", line: "線", colour: "カラー", show: "表示",
    scores: "スコア", seeds: "シード順位", champion: "優勝", trophy: "トロフィー", third: "3位決定戦", labels: "ラウンド名", path: "優勝者の勝ち上がり", links: "枠にリンク", codes: "国コード", vs: "対", headers: "見出し", at: "@ の表示",
    auto: "自動", wide: "横長", square: "正方形", card: "カード", phone: "スマホ", bracket: "トーナメント表", roadView: "決勝への道", road: "ロード", classic: "クラシック", light: "ライト", dark: "ダーク", poster: "ポスター",
    play: "再生", pause: "一時停止", restart: "最初から再生", games: "試合", gameOf: "{k} / {n}試合",
    whatToShow: "表示の切り替え", tabPicture: "図", tabTable: "表", tabTableTitle: "同じトーナメント表を表にしたものです。読み上げ、検索、印刷に使えます。", tabCall: "コード", theBracket: "トーナメント表",
    sections: "ページ内の項目", jumpBoard: "柔道スコアボード", jumpQueue: "試合順", jumpRoad: "選手の勝ち上がり", jumpRankings: "ランキング", jumpMedals: "メダル表", jumpBoards: "中継用ボード", jumpLayouts: "レイアウト", jumpBackgrounds: "背景", jumpFinal: "決勝への道",
    callSummary: "この図を描くコード",
    boardTitle: "柔道スコアボード",
    boardText: "柔道の1試合のスコアボードです。設定した状態を `judoScoreboard` が描きます。選手の国旗とコード、一本・技あり・有効の数、指導、時計、ゴールデンスコア、抑え込みの時間を、テレビ、タブレット、縦向きタブレット向けに、画面表示か卓上のめくり札の形で出せます。試合の進行に合わせるには、新しい状態でもう一度描いてください。状態はページのアドレスにだけ保存されます。選手名は架空です。",
    scoreboard: "スコアボード",
    queueTitle: "対戦カードと試合順の画面",
    queueText: "柔道の大会で使う画面がさらに2つあります。`judoContestCard` は選手の入場時に出すカード（階級とラウンド、上に白、下に青の選手、国旗とコード）を、`judoMatQueue` は試合場ごとのこれからの試合（大きな番号と色、番号順の試合）を描きます。試合場の数を選べます。各試合場の最初の試合が、今行っている試合です。選手は架空です。",
    theScreen: "画面",
    judoRoadTitle: "決勝までの勝ち上がり（柔道）",
    judoRoadText: "中継や会場の画面向けのパネルです。選手の欄（国旗、名前、コード、コーチ）と、勝った試合が新しい順に並び、ラウンド、相手、勝ち方がわかります。`judoWins` は「一覧」にある柔道の例（架空の男子66kg級）のトーナメント表から勝った試合を読み取ります。16人のどの選手も選べます。銅メダリストの敗者復活戦と銅メダル決定戦も含まれます。不戦勝の行は控えめに表示されます。",
    rankingTitle: "ランキング",
    rankingText: "どの競技にも使えるランキングです。`rankingList` がお手持ちのデータから、タイトルと区分に続けて、表彰台の形（上位3人を金・銀・銅で大きく、下は一覧）、注目の1行と2列、または普通の一覧で描きます。写真がなくても成り立つ文字中心の表示で、順位、旗（国またはカナダの州）、名前、所属、ポイント、前回からの順位の変化を示し、新規ランクインには NEW、同順位や王者の行、ページ分けにも対応します。`rankingNumberOnes` は区分ごとの1位をカードに、`rankingEntryList` は大会の出場選手を組み合わせ順に、ランキング順位（ない場合は圏外）を添えて描き、`rankingMatchup` は2人の過去の対戦と戦績をまとめたカードを描きます。選手と所属は架空で、旗は国や州を示すためだけのものです。",
    rankingStage: "ランキングの一覧",
    medalTitle: "メダル表",
    medalText: "どの競技にも使えるメダル表です。`medalTable` が、オリンピックのように金メダル順、または合計順に並べて描きます。同じ成績は同順位（5、5、7）になり、国やチームには旗かバッジが付き、金・銀・銅と合計を表示します。`tallyMedals` はメダルの一覧を競技、階級、大会で絞り込んで集計するので、1つの一覧から大会、競技、通算の表が作れます。メダルは架空です。今はない国（ソ連、西ドイツ、チェコスロバキア、ユーゴスラビア、統一チーム）は、Hata にまだ旗がないため、コード入りのバッジで表示します。",
    medalStage: "メダル表",
    boardsTitle: "中継用ボード",
    boardsText: "テレビ中継の結果表示のようなボードです。画面に出したり、映像に重ねたりできます。アイコン付きのタイトル帯、サブの帯、選手ごとの行（順位、国コード、4:3の旗、名前、記録のバッジ `OR`・`WR`・`NR`）、競技に合った桁数の得点やタイムの列があります。`resultsBoard` は、選んだ幅と、行数に合わせた高さの単体の SVG を返します（大きさは `resultsBoardSize` で、下に表示しています）。`boutBoard` は赤と青の帯に2人の選手、主審と副審を並べた試合紹介を、`broadcastMedalTable` はメダルを丸で表したメダル表を描きます。大会、競技団体、放送局のロゴなどは描きません。選手と結果は架空です。",
    boardsSizeBefore: "このボードの大きさ：", boardsSizeAfter: "（幅×高さ）", boardsSize: "{w}×{h}", boardsStage: "中継用ボード",
    galleryTitle: "例の一覧", galleryText: "すべての例を、「一覧」で選んだ言語で表示します。タップすると「一覧」で開きます。",
    layoutsTitle: "レイアウト", layoutsText: "同じ対戦を9通りに描けます。ツリー、行、盾、速報カード、縦の列、NBAのプレーイン、シリーズのカード、順位表、組み合わせ図（ロゴの枠と、組ごとの結果）です。どれも背景、2つのスタイル、4つのサイズ、7言語の表示に対応しています。タップすると「一覧」で開きます。",
    bgsTitle: "背景", bgsText: "25種類の背景は、すべてコードで描き、暗い版と明るい版があります。氷、木の床、内野、芝、ピッチなど、合う競技の上に表示しています。文字、線、枠は、背景の上で読みやすい色になります。タップすると「一覧」で使えます。そこの選択欄では、好きな色や自分の画像も使えます。画像はブラウザの外に送られません。",
    finalTitle: "決勝への道", finalText: "決勝に進んだ2チームと、それぞれの勝ち上がりを、`roadToFinal` が4つのサイズで、「一覧」で選んだ言語で描きます。チーム、途中の試合、結果は実際のもの（2022年と2026年の男子ワールドカップ、2024年のスタンレー・カップ・プレーオフ）で、国旗は Hata のものです。",
    picturesOrTables: "図か表かの切り替え", pictures: "図", tables: "表",
    creditTrophies: "デモのトロフィーは [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports)（MIT）の汎用エンブレムで、`emblems` の指定で描いています。Taisen はこれに依存していません。",
    creditFlags: "デモの旗は [Hata](https://github.com/johnmorrisdotca/hata) から描いています。旗ごとの出典とライセンスは Hata の一覧にあり、使っているコードは [NOTICE.md](https://github.com/johnmorrisdotca/taisen-brackets/blob/main/NOTICE.md) に記載しています。",
    creditResults: "試合結果は [spxn.com](https://spxn.com) を通じて読み込んでいます。1938年と2022年のワールドカップは [The Fjelstul World Cup Database](https://github.com/jfjelstul/worldcup)（[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/legalcode)）、2026年のワールドカップは [openfootball](https://github.com/openfootball/worldcup)（CC0）、1984年と2024年のNHLプレーオフはNHL、2024年のNBAプレーオフ、NBAプレーイン、CFLプレーオフは英語版ウィキペディア（CC BY-SA 4.0）、2024年のMLSカップ・プレーオフは [openfootball](https://github.com/openfootball/world)（CC0）と英語版ウィキペディア（CC BY-SA 4.0）、2024年のNFLプレーオフは [nflverse](https://github.com/nflverse/nflverse-data)（[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)）のデータです。MLBポストシーズンの情報は Retrosheet から無料で入手したもので、著作権は Retrosheet にあります。連絡先は [www.retrosheet.org](https://www.retrosheet.org) です。",

    own: "例の背景", plain: "無地", customBg: "カスタム", imageBg: "画像", bgPick: "6MB以下の画像を選んでください。", bgRead: "{name} を読み込みました。アップロードはしていません。",
    hover: "トーナメント表にポインターを重ねると、試合が順に表示されます（スマホではタップ）。",
    roadNote: "トーナメント表と同じ大会から描いた「決勝への道」です。決勝の2チームと、それぞれが戦った試合、旗の間のスコアを表示します。",

    ippon: "一本", wazaAri: "技あり", yuko: "有効", shido: "指導", on: "あり", off: "なし", ipponToggle: "{side}：一本のあり・なし", fewer: "{side}：{what}を減らす", more: "{side}：{what}を増やす",
    boardStyleBoard: "ボード", flipCards: "めくり札", tv: "テレビ", tablet: "タブレット", tabletTall: "タブレット（縦）", white: "白", blue: "青", clock: "時計", time: "時間", osaekomi: "抑え込み", osaNone: "なし", osaWhite: "白が抑え込み", osaBlue: "青が抑え込み", seconds: "秒数",
    goldenScore: "ゴールデンスコア", finished: "試合終了", blueFirst: "青を先に", impossible: "柔道ではこの状態になりません。",
    screen: "画面", matQueue: "試合順", contestCard: "対戦カード", mats: "試合場の数", athlete: "選手", block: "欄の色", order: "並び順", latestFirst: "新しい順", oldestFirst: "古い順",

    board: "ボード", resultsView: "結果ボード", boutView: "試合紹介", medalsView: "メダル表", exApparatus: "体操の種目別決勝", exAllAround: "個人総合", exSwimming: "水泳の決勝（記録バッジ付き）", exAthletics: "陸上100m", exSkating: "スピードスケート",
    night: "夜", paper: "紙", plainRank: "枠なし", rank: "順位", redBox: "赤い枠", medalBoxes: "メダル色の枠", icon: "アイコン", medalIcon: "メダル", stopwatch: "ストップウォッチ", none: "なし", width: "幅", names: "名前", asGiven: "そのまま", capitals: "大文字",

    rankShow: "表示", rankingList: "ランキング一覧", numberOnes: "区分ごとの1位", entryList: "出場選手一覧", headToHead: "直接対決", list: "一覧", withChampion: "{category}（王者あり）", podium: "表彰台", featured: "注目の1行と2列", plainList: "普通の一覧",
    phoneSize: "スマホ", squareCard: "正方形カード", tallCard: "4:5カード", movement: "順位の変化", arrows: "矢印", rowColours: "行の色", both: "両方", columns: "列の数", byStyle: "スタイルに合わせる", one: "1列", two: "2列", name: "名前の順",
    surnameFirst: "姓・名の順", givenFirst: "名・姓の順", meetings: "過去の対戦", sixMeetings: "6試合", noneYet: "まだなし", asDrawn: "組み合わせ順", byRanking: "ランキング順", entries: "1ページの人数", allThatFit: "表示できるだけ", tenAPage: "10人ずつ", fiveAPage: "5人ずつ", page: "ページ", previous: "前へ", next: "次へ",

    weightClass: "階級", all: "すべて", gamesRow: "大会", allTime: "通算", rankBy: "並び順", goldFirst: "金メダル順", totalMedals: "合計順", rows: "表示する行", top10: "上位10", top5: "上位5",
    judo: "柔道", wrestling: "レスリング", judoAndWrestling: "柔道とレスリング", allGames: "全大会", gamesOf: "{year}年大会",

    builderHeading: "トーナメント表を作ってコードをコピー", builderLede: "好きな設定を選ぶと、このブラウザの中でパッケージがトーナメント表を描きます。下のコードで同じ図が描けます。",
    gettingStarted: "はじめに", looksGuide: "レイアウト、スタイル、背景", apiReference: "APIリファレンス",
    teams: "チーム数", theme: "配色", tabModule: "コード", tabHtml: "ページに入れる", frameNote: "埋め込みページは見本の大会を描きます。自分の試合を表示するには、コードを使ってください。", builderCredit: "Taisen Brackets（MIT）。独自の図を使用し、チームのロゴやマークは使用していません。",
    bgNone: "なし", sizeWide: "横長", sizeSquare: "正方形", sizeCard: "カード", sizePhone: "スマホ", lookClassic: "クラシック", lookRoad: "ロード", themeAuto: "自動", themeLight: "ライト", themeDark: "ダーク", themePoster: "ポスター",
    layoutTree: "ツリー", layoutRows: "行", layoutShields: "盾", layoutUpdate: "速報", layoutColumns: "縦の列",
  },
};

export const LAYOUT_WORDS = {
  en: { tree: "Tree", rows: "Rows", shields: "Shields", update: "Update", columns: "Columns", playin: "Play-in", series: "Series", groups: "Groups", picture: "Picture" },
  ja: { tree: "ツリー", rows: "行", shields: "盾", update: "速報", columns: "縦の列", playin: "プレーイン", series: "シリーズ", groups: "順位表", picture: "組み合わせ図" },
};

export const SPORT_JA = { nhl: "NHL", nba: "NBA", mlb: "MLB", nfl: "NFL", cfl: "CFL", mls: "MLS", wc: "ワールドカップ", softball: "ソフトボール", judo: "柔道", made: "架空の大会" };

/** The background names, as the pictures' captions give them; the English are the presets' own ids. */
export const BACKGROUND_JA = {
  midnight: "真夜中", crimson: "深紅", royal: "ロイヤルブルー", emerald: "エメラルド", pitch: "サッカー場", ice: "氷", hardwood: "木の床", infield: "内野", turf: "人工芝", "ball-panels": "ボール柄", swirl: "渦巻き", waves: "波", glow: "光",
  floodlights: "照明塔", confetti: "紙吹雪", carbon: "カーボン", aurora: "オーロラ", sunburst: "放射状の光", chevrons: "山形模様", halftone: "網点", argyle: "アーガイル", contour: "等高線", stardust: "星くず", mesh: "色のぼかし", spotlight: "スポットライト",
};

/** The Japanese of each example (demo/examples.js holds the English): its button, its note, and a title or subtitle for the drawing where the data has none. */
export const EXAMPLE_JA = {
  nhl2024: { label: "2024年", note: "7戦4勝制のシリーズです。左右の山にはカンファレンス名が付き、ラウンド名は playoffFormat('nhl', 2024) のものです。プレーオフの全試合を spxn.com から読み込んでいます。ロゴはないので、各チームは色の上の頭文字で表します。" },
  nhl1984: { label: "1984年（キャンベル／ウェールズ）", note: "昔の方式です。1984年の1回戦は5戦3勝制で、左右はキャンベルとウェールズの両カンファレンスでした。当時の名前と試合数は playoffFormat('nhl', 1984) にあります。" },
  nba2024: { label: "2024年", note: "2つのカンファレンス、16チームの7戦4勝制シリーズです。spxn.com（英語版ウィキペディア）から読み込んでいます。" },
  nba2024playin: { label: "2024年プレーイン", subtitle: "プレーインを含む", note: "各カンファレンスの7位から10位が、残り2枠を争いました。7位対8位の勝者が第7シード、敗者は9位対10位の勝者と第8シードをかけて戦います（敗者は点線の矢印、勝者は実線）。プレーインの各試合は stage: \"play-in\" の対戦で、feeds が勝者か敗者かを示します。プレーインは英語版ウィキペディア（CC BY-SA 4.0）から入力し、プレーオフは spxn.com から読み込んでいます。" },
  mlb2022: { label: "2022年（不戦勝あり）", note: "各リーグの上位2シードはワイルドカードシリーズが免除です。レイアウトが不戦勝を見つけ、地区シリーズの枠で、どちらが1回戦を免除されたかを「シード」と示します。ポストシーズンの全試合を spxn.com（Retrosheet）から読み込んでいます。" },
  mlb2025: { label: "2025年（組み合わせ図）", note: "ポストシーズンの組み合わせ図です。左右がワールドシリーズに向かい、各球団はシード順位付きのロゴ枠、各シリーズの結果は組の横（「DET wins 2–1」など）、ラウンドとシリーズの長さは列の下、優勝チームは中央に大きく表示します。各リーグの上位2シードはワイルドカードシリーズが免除で、対戦する組では、横に「シード」と表示します。ロゴはないので色の上の文字で表します。ロゴを Team.mark に渡すと枠いっぱいに表示します。シリーズの結果は英語版ウィキペディアから入力しています。" },
  nfl2024: { label: "2024年シーズン", note: "1試合制で、各カンファレンスの第1シードは1回戦が免除され、中央はスーパーボウルです。このシーズンのプレーオフは2025年1月と2月に行われました。spxn.com（nflverse）から読み込んでいます。" },
  cfl2024: { label: "2024年", note: "地区の準決勝と決勝で、各地区の1位は1回戦が免除され、中央はグレイカップです。spxn.com（英語版ウィキペディア）から読み込んでいます。" },
  mls2024: { label: "2024年", note: "18クラブ、各カンファレンス9クラブです。ワイルドカード戦、3戦2勝制の1回戦（同点の試合はPK戦で決着し、勝ちに数えます。各カンファレンスの7クラブはワイルドカード戦が免除です）、その後MLSカップまで1試合制です。spxn.com（openfootball と英語版ウィキペディア）から読み込んでいます。" },
  poster: { label: "2026年ポスター", note: "ポスター風の見た目です。濃紺の地に金の線、国ごとの丸い旗だけで、2026年ワールドカップの32チームを決勝まで表示し、優勝国は中央です。試合は openfootball（CC0）のデータです。上で言語を選ぶと、国名は Intl.DisplayNames から取り、一覧は持ちません。" },
  wc2022: { label: "2022年", note: "延長戦とPK戦のある1試合制で、決勝の下に3位決定戦があります。丸い国旗は @johnmorrisdotca/hata のものです。試合は Fjelstul World Cup Database のデータです。言語を変えると、ラウンド名、注記、国名が変わります。ほかの競技のクラブ名はそのままです。" },
  wc1938: { label: "1938年（再試合あり）", note: "引き分けの試合は再試合になりました（スイス対ドイツ、キューバ対ルーマニア、ブラジル対チェコスロバキア）。2試合で1つの対戦とし、再試合で決まります。オーストリアが棄権したため、スウェーデンは1回戦がありません。試合は Fjelstul World Cup Database のデータです。チェコスロバキアとオランダ領東インドは今はないので、ほかの言語の名前はデモのデータ（`Team.names`）に書いています。" },
  judo66: { label: "男子66kg級（敗者復活戦）", note: "16人の柔道の階級を、IJF方式の準々決勝からの敗者復活戦で描いています。各ブロックの準々決勝の敗者が敗者復活戦を行い、勝者はもう一方のブロックの準決勝の敗者と銅メダルを争うので、銅メダルは2つです。各枠にはIJFの記号（I 一本、W 技あり、Y 有効。技あり2つで一本）、黄と赤の指導のカード、下に決まり方（一本、優勢勝ち、反則勝ち、不戦勝、棄権勝ち）、ゴールデンスコア（GS）、試合時間を表示します。試合の上の選手が白、下が青です（枠の端の帯）。架空の大会で、選手名は作ったもの、国は旗を表示するためだけのものです。" },
  generic32: { label: "32チーム", title: "32チームのトーナメント", note: "チーム数は自由です。singleElimination() がシード順に組み、advanceWinners() が結果を次に進めます。架空の結果で、いつもシードが上のチームが勝ちます。" },
  twoLegs: { label: "2試合制", title: "2試合制のトーナメント", note: "2試合の合計で決まる対戦です。得点を足し、アウェーゴールは注記にでき、合計が同点ならPK戦で決めます。クラブは架空で、実在の名前はありません。" },
  cupGroups: { label: "グループステージ（架空）", title: "ノーザンカップ", subtitle: "グループステージ", note: "4チームずつ4グループのグループステージをカードで表示します。チームの印と名前、試合、勝、分、敗、得失点差、勝点を示し、各グループの上位2チームに印が付きます。順位は総当たりの試合（round: 0）から計算し、対戦した相手（または Team.group）でグループに分けます。クラブと結果は架空です。" },
  softballGroups: { label: "ソフトボールの予選", title: "ソフトボールカップ", subtitle: "予選リーグ", note: "ソフトボールは勝点ではなく勝敗で順位を決めます（standings: \"record\"）。4チームずつ3グループで、上位2チームが勝ち上がります。チームと結果は架空です。" },
};

/** The invented words inside the sample pictures (results, rankings, medals and the road cards). */
export const SAMPLE_JA = {
  "Soviet Union": "ソ連", "West Germany": "西ドイツ", Czechoslovakia: "チェコスロバキア", Yugoslavia: "ユーゴスラビア", "Unified Team": "統一チーム", "1992 only": "1992年のみ",
  "Apparatus final women": "女子種目別決勝", Vault: "跳馬", "Vault 1": "1回目", "Vault 2": "2回目", Score: "得点", "Individual all-around women": "女子個人総合", "Men's 100m butterfly": "男子100mバタフライ", "Results · Final": "結果・決勝",
  "Men's 100m": "男子100m", "Final · Wind +0.3": "決勝・風速+0.3", React: "反応", Time: "タイム", "Women's 1000m": "女子1000m", Final: "決勝", "Women's 57-60 kg": "女子57-60kg級", Preliminaries: "予選", "Day 16": "16日目", Games: "大会",
  "Sample data, invented for the demo": "デモ用の架空データ", Invitational: "招待大会", "Provincial Championships, Final": "州選手権・決勝", "Fall Open": "秋季オープン", "Spring Classic": "春季大会", "Winter Cup": "冬季カップ", "Provincial Qualifier": "州予選",
  "Summer Games trial": "夏季大会の予選", "Semi-final": "準決勝", "Quarter-final": "準々決勝", Pool: "予選リーグ", "Round of 16": "ラウンド16",
  "ippon · 2:11": "一本・2:11", "waza-ari · golden score": "技あり・ゴールデンスコア", "yuko · 4:00": "有効・4:00", "ippon · 0:58": "一本・0:58", "ippon · 3:02": "一本・3:02", "no contest": "無効試合", "U18 · Men -60 kg": "U18・男子60kg級",
  "Results: Fjelstul World Cup Database, CC BY-SA 4.0": "試合結果：Fjelstul World Cup Database（CC BY-SA 4.0）", "Results: openfootball, CC0": "試合結果：openfootball（CC0）", "Results: the NHL, via spxn.com": "試合結果：NHL（spxn.com経由）",
};

/** The language of the page: the header's choice. */
export const pageLang = () => (document.documentElement.lang === "ja" ? "ja" : "en");

/** The words for `key` in the page's language, with each {name} filled from `values`. */
export const say = (key, values = {}) => (WORDS[pageLang()][key] ?? key).replace(/\{(\w+)\}/g, (all, name) => values[name] ?? all);

/** Sample data with its invented words in the page's language; names of people and clubs are left as they are. */
export const sample = (data) => (pageLang() === "ja" ? JSON.parse(JSON.stringify(data), (_key, value) => (typeof value === "string" ? (SAMPLE_JA[value] ?? value) : value)) : data);

function rich(element, text) {
  const nodes = [];
  let at = 0;
  for (const match of text.matchAll(/`([^`]+)`|\[([^\]]+)\]\(([^)]+)\)/g)) {
    nodes.push(text.slice(at, match.index));
    const node = document.createElement(match[1] ? "code" : "a");
    node.textContent = match[1] ?? match[2];
    if (match[3]) node.href = match[3];
    nodes.push(node);
    at = match.index + match[0].length;
  }
  element.replaceChildren(...nodes, text.slice(at));
}

/** Put the page's words on every element that asks for them. */
export function fillWords() {
  for (const element of document.querySelectorAll("[data-words]")) rich(element, say(element.dataset.words));
  for (const element of document.querySelectorAll("[data-words-label]")) element.setAttribute("aria-label", say(element.dataset.wordsLabel));
  for (const element of document.querySelectorAll("[data-words-title]")) element.setAttribute("title", say(element.dataset.wordsTitle));
}
