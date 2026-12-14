import type { DrawOptions, Locale, Team, Words } from "./types.ts";

/**
 * The languages: English, French, Japanese, Spanish, German, Simplified Chinese, Traditional Chinese and Korean. A language is its words (every text a drawing and a table write),
 * the names of the rounds by their English names, and the tag that `Intl` formats numbers and dates for. Football terms (the
 * rounds of the World Cup, extra time, the shoot-out) were checked against each language's Wikipedia article on the 2022 World Cup
 * (docs/languages.md); the other leagues' round names are the generic words, and a league's own proper name (the Stanley Cup, the
 * Grey Cup, the Super Bowl) is kept in its conventional form for the language.
 */

const EN: Words = {
  tbd: "TBD", bye: "bye", walkover: "walkover", champion: "Champion", thirdPlace: "Third place", other: "Other ties",
  aet: "a.e.t.", pens: "pens", aggregate: "agg.", replay: "replay",
  aetLong: "after extra time", pensScore: "{a}–{b} on penalties", aggregateLong: "on aggregate",
  inGames: "in {n}", bestOf: "best of {n}", round: "Round {n}", roundOf: "Round of {n}",
  tieVs: "{a} v {b}", tieScore: "{a} {sa}, {b} {sb}", scoreText: "{a}–{b}", pictureWins: "{team} wins {score}", winnerIs: "Winner: {name}", championIs: "Champion: {name}", finalLine: "{round}: {tie}",
  summary: "{n} teams, {r} rounds", summaryOne: "{n} teams, 1 round", sep: ". ", end: ".", note: " ({notes})", noteJoin: ", ",
  columnRound: "Round", columnTie: "Tie", columnNote: "Note", columnDate: "Date", title: "Knockout bracket",
  roadTitle: "Road to the final", roadVs: "v", roadGroup: "Group stage", roadFt: "FT", roadAet: "AET", roadPens: "{a}–{b} pens",
  roadWon: "Won", roadLost: "Lost", roadDrew: "Drew", roadQuarterFinal: "Quarter-final", roadSemiFinal: "Semi-final",
  roadTableTeam: "Team", roadTableOpponent: "Opponent", roadTableScore: "Score", roadTableDecided: "Decided", roadTableResult: "Result",
  roadCaption: "{a} and {b}: every match on the way to the final. Scores are written with the team in the first column first.",
  roadName: "{a} and {b}: {title}", roadSummary: "Matches played before the final: {a} ({an}) and {b} ({bn}).",
  roadFinal: "The final: {a} {score} {b} ({how}).", roadChampion: "{name} won the final.", roadToPlay: "The final is still to be played.",
  vs: "vs", at: "AT", groupName: "Group {n}", colPlayed: "P", colWon: "W", colDrawn: "D", colLost: "L", colDiff: "GD", colPoints: "Pts",
  playIn: "Play-in", playInWinner: "Winner {a}/{b}", playInLoser: "Loser {a}/{b}", seedSlot: "Seed {n}", winnerOf: "Winner of {name}", loserOf: "Loser of {name}",
  judoIppon: "I", judoWazaAri: "W", judoYuko: "Y", judoIpponLong: "ippon", judoWazaAriLong: "waza-ari", judoYukoLong: "yuko",
  judoMethodIppon: "ippon", judoMethodAwasete: "waza-ari awasete ippon", judoMethodScore: "decision", judoMethodHansoku: "hansoku-make", judoMethodFusen: "fusen-gachi", judoMethodKiken: "kiken-gachi",
  judoGolden: "GS", judoGoldenLong: "golden score", judoTime: "{t}", judoShidoOf: "{name}: {n} shido", judoShidoShort: "shido {a}–{b}",
  judoRepechage: "Repechage", judoBronze: "Bronze medal contest", judoRepechageBronze: "Repechage and bronze medal contests", judoWhite: "white", judoBlue: "blue",
  judoWeightClass: "{sex} -{w} kg", judoWeightOver: "{sex} +{w} kg", judoMen: "Men", judoWomen: "Women",
  judoOsaekomi: "Osaekomi", judoShido: "Shido", judoMat: "Mat {n}", judoContest: "Contest {n}", judoCoach: "Coach: {name}", judoBoardTitle: "Judo contest scoreboard",
  judoCardTitle: "Judo contest card", judoQueueTitle: "Judo mat queue",
  rankTitle: "Ranking", rankPoints: "points", rankPointsShort: "pts", rankChampion: "C", rankChampionLong: "Champion", rankInterim: "IC", rankInterimLong: "Interim champion",
  rankNew: "NR", rankNewLong: "newly ranked", rankUp: "up {n}", rankDown: "down {n}", rankSame: "unchanged", rankRange: "{a}–{b} of {n}", rankNone: "No ranked athletes yet", rankJoin: ", ",
  rankNumberOnes: "Number ones", rankNumberOneIn: "#1 in {category}", rankEntryTitle: "Entry list", rankColRanking: "Ranking", rankUnranked: "NR",
  rankMatchTitle: "Head to head", rankMeetings: "Previous meetings", rankNoMeetings: "No previous meetings", rankMore: "+{n} more",
  medalTitle: "Medal table", medalNone: "No medals yet", medalGold: "Gold", medalSilver: "Silver", medalBronze: "Bronze", medalGoldShort: "G", medalSilverShort: "S", medalBronzeShort: "B", medalTotal: "Total", medalLine: "{g} gold, {s} silver, {b} bronze, {t} total", medalRank: "{n}",
  rbResult: "Result",
  rbBoutPresentation: "Bout presentation", rbBout: "Bout: {n}", rbOfficials: "Referee and judges", rbReferee: "Referee", rbJudge: "Judge {n}",
};

const FR: Words = {
  tbd: "À déterminer", bye: "exempt", walkover: "forfait", champion: "Champion", thirdPlace: "Match pour la troisième place", other: "Autres rencontres",
  aet: "a.p.", pens: "t.a.b.", aggregate: "cumulé", replay: "match rejoué",
  aetLong: "après prolongation", pensScore: "{a}–{b} aux tirs au but", aggregateLong: "au cumul",
  inGames: "en {n}", bestOf: "au meilleur des {n}", round: "Tour {n}", roundOf: "Tour à {n} équipes",
  tieVs: "{a} contre {b}", tieScore: "{a} {sa}, {b} {sb}", scoreText: "{a}–{b}", pictureWins: "{team} gagne {score}", winnerIs: "Vainqueur : {name}", championIs: "Champion : {name}", finalLine: "{round} : {tie}",
  summary: "{n} équipes, {r} tours", summaryOne: "{n} équipes, 1 tour", sep: ". ", end: ".", note: " ({notes})", noteJoin: ", ",
  columnRound: "Tour", columnTie: "Rencontre", columnNote: "Note", columnDate: "Date", title: "Tableau à élimination directe",
  roadTitle: "Parcours vers la finale", roadVs: "vs", roadGroup: "Phase de groupes", roadFt: "t.r.", roadAet: "a.p.", roadPens: "{a}–{b} t.a.b.",
  roadWon: "Victoire", roadLost: "Défaite", roadDrew: "Nul", roadQuarterFinal: "Quart de finale", roadSemiFinal: "Demi-finale",
  roadTableTeam: "Équipe", roadTableOpponent: "Adversaire", roadTableScore: "Score", roadTableDecided: "Décidé en", roadTableResult: "Résultat",
  roadCaption: "{a} et {b} : tous les matchs jusqu’à la finale. Chaque score commence par celui de l’équipe de la première colonne.",
  roadName: "{a} et {b} : {title}", roadSummary: "Matchs joués avant la finale : {a} ({an}) et {b} ({bn}).",
  roadFinal: "La finale : {a} {score} {b} ({how}).", roadChampion: "{name} a remporté la finale.", roadToPlay: "La finale reste à jouer.",
  vs: "vs", at: "À", groupName: "Groupe {n}", colPlayed: "PJ", colWon: "V", colDrawn: "N", colLost: "D", colDiff: "+/-", colPoints: "Pts",
  playIn: "Play-in", playInWinner: "Gagnant {a}/{b}", playInLoser: "Perdant {a}/{b}", seedSlot: "N°\u00a0{n}", winnerOf: "Gagnant du match {name}", loserOf: "Perdant du match {name}",
  judoIppon: "I", judoWazaAri: "W", judoYuko: "Y", judoIpponLong: "ippon", judoWazaAriLong: "waza-ari", judoYukoLong: "yuko",
  judoMethodIppon: "ippon", judoMethodAwasete: "waza-ari awasete ippon", judoMethodScore: "décision", judoMethodHansoku: "hansoku-make", judoMethodFusen: "fusen-gachi", judoMethodKiken: "kiken-gachi",
  judoGolden: "GS", judoGoldenLong: "golden score", judoTime: "{t}", judoShidoOf: "{name}\u00a0: {n}\u00a0shido", judoShidoShort: "shido {a}–{b}",
  judoRepechage: "Repêchage", judoBronze: "Combat pour la médaille de bronze", judoRepechageBronze: "Repêchages et combats pour la médaille de bronze", judoWhite: "blanc", judoBlue: "bleu",
  judoWeightClass: "{sex} -{w}\u00a0kg", judoWeightOver: "{sex} +{w}\u00a0kg", judoMen: "Hommes", judoWomen: "Femmes",
  judoOsaekomi: "Osaekomi", judoShido: "Shido", judoMat: "Tapis {n}", judoContest: "Combat {n}", judoCoach: "Entraîneur\u00a0: {name}", judoBoardTitle: "Tableau d’affichage d’un combat de judo",
  judoCardTitle: "Présentation d’un combat de judo", judoQueueTitle: "Prochains combats par tapis",
  rankTitle: "Classement", rankPoints: "points", rankPointsShort: "pts", rankChampion: "C", rankChampionLong: "Champion", rankInterim: "CI", rankInterimLong: "Champion intérimaire",
  rankNew: "Nouv.", rankNewLong: "nouvelle entrée au classement", rankUp: "en hausse de {n}", rankDown: "en baisse de {n}", rankSame: "rang inchangé", rankRange: "{a}–{b} sur {n}", rankNone: "Aucun athlète classé pour l’instant", rankJoin: ", ",
  rankNumberOnes: "Les numéros un", rankNumberOneIn: "N°\u00a01 en {category}", rankEntryTitle: "Liste des engagés", rankColRanking: "Classement", rankUnranked: "NC",
  rankMatchTitle: "Face-à-face", rankMeetings: "Confrontations précédentes", rankNoMeetings: "Aucune confrontation précédente", rankMore: "+{n} de plus",
  medalTitle: "Tableau des médailles", medalNone: "Aucune médaille pour l’instant", medalGold: "Or", medalSilver: "Argent", medalBronze: "Bronze", medalGoldShort: "O", medalSilverShort: "A", medalBronzeShort: "B", medalTotal: "Total", medalLine: "{g} or, {s} argent, {b} bronze, {t} au total", medalRank: "{n}",
  rbResult: "Résultat",
  rbBoutPresentation: "Présentation du combat", rbBout: "Combat\u00a0: {n}", rbOfficials: "Arbitre et juges", rbReferee: "Arbitre", rbJudge: "Juge {n}",
};

const JA: Words = {
  tbd: "未定", bye: "シード", walkover: "不戦勝", champion: "優勝", thirdPlace: "3位決定戦", other: "その他の対戦",
  aet: "延長", pens: "PK戦", aggregate: "合計", replay: "再試合",
  aetLong: "延長戦", pensScore: "PK戦 {a}–{b}", aggregateLong: "合計スコア",
  inGames: "{n}戦", bestOf: "{n}戦{w}勝制", round: "第{n}ラウンド", roundOf: "ラウンド{n}",
  tieVs: "{a} 対 {b}", tieScore: "{a} {sa}–{sb} {b}", scoreText: "{a}–{b}", pictureWins: "{team}が{score}で勝利", winnerIs: "勝者：{name}", championIs: "優勝：{name}", finalLine: "{round}：{tie}",
  summary: "{n}チーム、{r}ラウンド", summaryOne: "{n}チーム、1ラウンド", sep: "。", end: "。", note: "（{notes}）", noteJoin: "、",
  columnRound: "ラウンド", columnTie: "対戦", columnNote: "備考", columnDate: "日付", title: "トーナメント表",
  roadTitle: "決勝への道", roadVs: "対", roadGroup: "グループステージ", roadFt: "規定時間", roadAet: "延長", roadPens: "PK戦 {a}–{b}",
  roadWon: "勝ち", roadLost: "負け", roadDrew: "引き分け", roadQuarterFinal: "準々決勝", roadSemiFinal: "準決勝",
  roadTableTeam: "チーム", roadTableOpponent: "対戦相手", roadTableScore: "スコア", roadTableDecided: "決着", roadTableResult: "結果",
  roadCaption: "{a}と{b}：決勝までの全試合。スコアは「チーム」列のチームの得点を先に書いています。",
  roadName: "{a}と{b}：{title}", roadSummary: "{a}は決勝までに{an}試合、{b}は{bn}試合を戦いました。",
  roadFinal: "決勝は{a} {score} {b}（{how}）でした。", roadChampion: "{name}が優勝しました。", roadToPlay: "決勝はまだ行われていません。",
  vs: "対", at: "@", groupName: "グループ{n}", colPlayed: "試合", colWon: "勝", colDrawn: "分", colLost: "敗", colDiff: "得失差", colPoints: "勝点",
  playIn: "プレイイン", playInWinner: "{a}/{b}の勝者", playInLoser: "{a}/{b}の敗者", seedSlot: "第{n}シード", winnerOf: "{name}の勝者", loserOf: "{name}の敗者",
  judoIppon: "一", judoWazaAri: "技", judoYuko: "有", judoIpponLong: "一本", judoWazaAriLong: "技あり", judoYukoLong: "有効",
  judoMethodIppon: "一本", judoMethodAwasete: "合わせ技一本", judoMethodScore: "優勢勝ち", judoMethodHansoku: "反則勝ち", judoMethodFusen: "不戦勝", judoMethodKiken: "棄権勝ち",
  judoGolden: "GS", judoGoldenLong: "ゴールデンスコア", judoTime: "{t}", judoShidoOf: "{name}：指導{n}", judoShidoShort: "指導{a}–{b}",
  judoRepechage: "敗者復活戦", judoBronze: "銅メダル決定戦", judoRepechageBronze: "敗者復活戦と銅メダル決定戦", judoWhite: "白", judoBlue: "青",
  judoWeightClass: "{sex}{w}kg級", judoWeightOver: "{sex}{w}kg超級", judoMen: "男子", judoWomen: "女子",
  judoOsaekomi: "抑え込み", judoShido: "指導", judoMat: "第{n}試合場", judoContest: "試合 {n}", judoCoach: "コーチ：{name}", judoBoardTitle: "柔道試合のスコアボード",
  judoCardTitle: "柔道の対戦カード", judoQueueTitle: "各試合場の次の試合",
  rankTitle: "ランキング", rankPoints: "ポイント", rankPointsShort: "pt", rankChampion: "王者", rankChampionLong: "王者", rankInterim: "暫定", rankInterimLong: "暫定王者",
  rankNew: "NEW", rankNewLong: "新規ランクイン", rankUp: "{n}ランク上昇", rankDown: "{n}ランク下降", rankSame: "変動なし", rankRange: "{n}人中{a}–{b}位", rankNone: "ランキング入りした選手はまだいません", rankJoin: "、",
  rankNumberOnes: "各階級の1位", rankNumberOneIn: "{category} 1位", rankEntryTitle: "エントリーリスト", rankColRanking: "ランキング", rankUnranked: "圏外",
  rankMatchTitle: "直接対決", rankMeetings: "過去の対戦", rankNoMeetings: "過去の対戦はありません", rankMore: "ほか{n}試合",
  medalTitle: "メダル獲得表", medalNone: "まだメダルはありません", medalGold: "金メダル", medalSilver: "銀メダル", medalBronze: "銅メダル", medalGoldShort: "金", medalSilverShort: "銀", medalBronzeShort: "銅", medalTotal: "合計", medalLine: "金{g}、銀{s}、銅{b}、合計{t}", medalRank: "{n}位",
  rbResult: "結果",
  rbBoutPresentation: "試合紹介", rbBout: "第{n}試合", rbOfficials: "審判", rbReferee: "主審", rbJudge: "副審{n}",
};

const ES: Words = {
  tbd: "Por definir", bye: "exento", walkover: "incomparecencia", champion: "Campeón", thirdPlace: "Partido por el tercer puesto", other: "Otros partidos",
  aet: "prórroga", pens: "penales", aggregate: "global", replay: "desempate",
  aetLong: "tras la prórroga", pensScore: "{a}–{b} en los penales", aggregateLong: "en el global",
  inGames: "en {n}", bestOf: "al mejor de {n}", round: "Ronda {n}", roundOf: "Ronda de {n}",
  tieVs: "{a} vs. {b}", tieScore: "{a} {sa}, {b} {sb}", scoreText: "{a}–{b}", pictureWins: "{team} gana {score}", winnerIs: "Ganador: {name}", championIs: "Campeón: {name}", finalLine: "{round}: {tie}",
  summary: "{n} equipos, {r} rondas", summaryOne: "{n} equipos, 1 ronda", sep: ". ", end: ".", note: " ({notes})", noteJoin: ", ",
  columnRound: "Ronda", columnTie: "Partido", columnNote: "Nota", columnDate: "Fecha", title: "Cuadro de eliminatorias",
  roadTitle: "El camino a la final", roadVs: "vs.", roadGroup: "Fase de grupos", roadFt: "T. reg.", roadAet: "Prórroga", roadPens: "{a}–{b} en los penales",
  roadWon: "Ganó", roadLost: "Perdió", roadDrew: "Empató", roadQuarterFinal: "Cuartos de final", roadSemiFinal: "Semifinal",
  roadTableTeam: "Equipo", roadTableOpponent: "Rival", roadTableScore: "Marcador", roadTableDecided: "Decidido en", roadTableResult: "Resultado",
  roadCaption: "{a} y {b}: todos los partidos hasta la final. Los marcadores empiezan por el equipo de la primera columna.",
  roadName: "{a} y {b}: {title}", roadSummary: "Partidos jugados hasta la final: {a} ({an}) y {b} ({bn}).",
  roadFinal: "La final: {a} {score} {b} ({how}).", roadChampion: "{name} ganó la final.", roadToPlay: "La final aún no se ha jugado.",
  vs: "vs.", at: "EN", groupName: "Grupo {n}", colPlayed: "PJ", colWon: "G", colDrawn: "E", colLost: "P", colDiff: "DG", colPoints: "Pts",
  playIn: "Play-in", playInWinner: "Ganador {a}/{b}", playInLoser: "Perdedor {a}/{b}", seedSlot: "Puesto {n}", winnerOf: "Ganador de {name}", loserOf: "Perdedor de {name}",
  judoIppon: "I", judoWazaAri: "W", judoYuko: "Y", judoIpponLong: "ippon", judoWazaAriLong: "waza-ari", judoYukoLong: "yuko",
  judoMethodIppon: "ippon", judoMethodAwasete: "waza-ari awasete ippon", judoMethodScore: "decisión", judoMethodHansoku: "hansoku-make", judoMethodFusen: "fusen-gachi", judoMethodKiken: "kiken-gachi",
  judoGolden: "GS", judoGoldenLong: "golden score", judoTime: "{t}", judoShidoOf: "{name}: {n} shido", judoShidoShort: "shido {a}–{b}",
  judoRepechage: "Repesca", judoBronze: "Combate por la medalla de bronce", judoRepechageBronze: "Repesca y combates por la medalla de bronce", judoWhite: "blanco", judoBlue: "azul",
  judoWeightClass: "{sex} -{w} kg", judoWeightOver: "{sex} +{w} kg", judoMen: "Hombres", judoWomen: "Mujeres",
  judoOsaekomi: "Osaekomi", judoShido: "Shido", judoMat: "Tatami {n}", judoContest: "Combate {n}", judoCoach: "Entrenador: {name}", judoBoardTitle: "Marcador de un combate de judo",
  judoCardTitle: "Ficha de un combate de judo", judoQueueTitle: "Próximos combates por tatami",
  rankTitle: "Clasificación", rankPoints: "puntos", rankPointsShort: "pts", rankChampion: "C", rankChampionLong: "Campeón", rankInterim: "CI", rankInterimLong: "Campeón interino",
  rankNew: "NUEVO", rankNewLong: "nuevo en la clasificación", rankUp: "sube {n}", rankDown: "baja {n}", rankSame: "sin cambios", rankRange: "{a}–{b} de {n}", rankNone: "Aún no hay deportistas clasificados", rankJoin: ", ",
  rankNumberOnes: "Los números uno", rankNumberOneIn: "N.º 1 en {category}", rankEntryTitle: "Lista de inscritos", rankColRanking: "Clasificación", rankUnranked: "SC",
  rankMatchTitle: "Cara a cara", rankMeetings: "Enfrentamientos anteriores", rankNoMeetings: "Sin enfrentamientos anteriores", rankMore: "+{n} más",
  medalTitle: "Medallero", medalNone: "Aún no hay medallas", medalGold: "Oro", medalSilver: "Plata", medalBronze: "Bronce", medalGoldShort: "O", medalSilverShort: "P", medalBronzeShort: "B", medalTotal: "Total", medalLine: "{g} oro, {s} plata, {b} bronce, {t} en total", medalRank: "{n}",
  rbResult: "Resultado",
  rbBoutPresentation: "Presentación del combate", rbBout: "Combate: {n}", rbOfficials: "Árbitro y jueces", rbReferee: "Árbitro", rbJudge: "Juez {n}",
};

const DE: Words = {
  tbd: "offen", bye: "Freilos", walkover: "kampflos", champion: "Turniersieger", thirdPlace: "Spiel um Platz 3", other: "Weitere Begegnungen",
  aet: "n. V.", pens: "i. E.", aggregate: "ges.", replay: "Wiederholungsspiel",
  aetLong: "nach Verlängerung", pensScore: "{a}:{b} im Elfmeterschießen", aggregateLong: "im Gesamtergebnis",
  inGames: "in {n}", bestOf: "Best of {n}", round: "Runde {n}", roundOf: "Runde der letzten {n}",
  tieVs: "{a} gegen {b}", tieScore: "{a} {sa}, {b} {sb}", scoreText: "{a}:{b}", pictureWins: "{team} gewinnt {score}", winnerIs: "Sieger: {name}", championIs: "Turniersieger: {name}", finalLine: "{round}: {tie}",
  summary: "{n} Teams, {r} Runden", summaryOne: "{n} Teams, 1 Runde", sep: ". ", end: ".", note: " ({notes})", noteJoin: ", ",
  columnRound: "Runde", columnTie: "Begegnung", columnNote: "Hinweis", columnDate: "Datum", title: "Turnierbaum",
  roadTitle: "Der Weg ins Finale", roadVs: "vs.", roadGroup: "Gruppenphase", roadFt: "reg. Zeit", roadAet: "n. V.", roadPens: "{a}:{b} i. E.",
  roadWon: "Sieg", roadLost: "Niederlage", roadDrew: "Remis", roadQuarterFinal: "Viertelfinale", roadSemiFinal: "Halbfinale",
  roadTableTeam: "Team", roadTableOpponent: "Gegner", roadTableScore: "Ergebnis", roadTableDecided: "Entschieden", roadTableResult: "Ausgang",
  roadCaption: "{a} und {b}: alle Spiele auf dem Weg ins Finale. Die Ergebnisse beginnen mit dem Team der ersten Spalte.",
  roadName: "{a} und {b}: {title}", roadSummary: "Spiele bis zum Finale: {a} ({an}) und {b} ({bn}).",
  roadFinal: "Das Finale: {a} {score} {b} ({how}).", roadChampion: "{name} gewann das Finale.", roadToPlay: "Das Finale steht noch aus.",
  vs: "vs.", at: "BEI", groupName: "Gruppe {n}", colPlayed: "Sp", colWon: "S", colDrawn: "U", colLost: "N", colDiff: "Diff.", colPoints: "Pkt",
  playIn: "Play-in", playInWinner: "Sieger {a}/{b}", playInLoser: "Verlierer {a}/{b}", seedSlot: "Platz {n}", winnerOf: "Sieger von {name}", loserOf: "Verlierer von {name}",
  judoIppon: "I", judoWazaAri: "W", judoYuko: "Y", judoIpponLong: "Ippon", judoWazaAriLong: "Waza-ari", judoYukoLong: "Yuko",
  judoMethodIppon: "Ippon", judoMethodAwasete: "Waza-ari awasete Ippon", judoMethodScore: "Punktsieg", judoMethodHansoku: "Hansoku-make", judoMethodFusen: "Fusen-gachi", judoMethodKiken: "Kiken-gachi",
  judoGolden: "GS", judoGoldenLong: "Golden Score", judoTime: "{t}", judoShidoOf: "{name}: {n} Shido", judoShidoShort: "Shido {a}–{b}",
  judoRepechage: "Hoffnungsrunde", judoBronze: "Kampf um Bronze", judoRepechageBronze: "Hoffnungsrunde und Kämpfe um Bronze", judoWhite: "weiß", judoBlue: "blau",
  judoWeightClass: "{sex} -{w} kg", judoWeightOver: "{sex} +{w} kg", judoMen: "Herren", judoWomen: "Damen",
  judoOsaekomi: "Osaekomi", judoShido: "Shido", judoMat: "Matte {n}", judoContest: "Kampf {n}", judoCoach: "Trainer: {name}", judoBoardTitle: "Anzeigetafel eines Judokampfes",
  judoCardTitle: "Kampfkarte eines Judokampfes", judoQueueTitle: "Nächste Kämpfe je Matte",
  rankTitle: "Rangliste", rankPoints: "Punkte", rankPointsShort: "Pkt.", rankChampion: "C", rankChampionLong: "Champion", rankInterim: "IC", rankInterimLong: "Interimschampion",
  rankNew: "NEU", rankNewLong: "neu in der Rangliste", rankUp: "{n} Plätze höher", rankDown: "{n} Plätze tiefer", rankSame: "unverändert", rankRange: "{a}–{b} von {n}", rankNone: "Noch keine platzierten Athleten", rankJoin: ", ",
  rankNumberOnes: "Die Nummer Eins", rankNumberOneIn: "Nr. 1 in {category}", rankEntryTitle: "Meldeliste", rankColRanking: "Rangliste", rankUnranked: "o. R.",
  rankMatchTitle: "Direkter Vergleich", rankMeetings: "Bisherige Duelle", rankNoMeetings: "Noch keine Duelle", rankMore: "+{n} weitere",
  medalTitle: "Medaillenspiegel", medalNone: "Noch keine Medaillen", medalGold: "Gold", medalSilver: "Silber", medalBronze: "Bronze", medalGoldShort: "G", medalSilverShort: "S", medalBronzeShort: "B", medalTotal: "Gesamt", medalLine: "{g} Gold, {s} Silber, {b} Bronze, {t} gesamt", medalRank: "{n}",
  rbResult: "Ergebnis",
  rbBoutPresentation: "Kampfvorstellung", rbBout: "Kampf: {n}", rbOfficials: "Kampfrichter", rbReferee: "Mattenleiter", rbJudge: "Punktrichter {n}",
};

const ZH: Words = {
  tbd: "待定", bye: "轮空", walkover: "不战而胜", champion: "冠军", thirdPlace: "三、四名决赛", other: "其他对阵",
  aet: "加时", pens: "点球", aggregate: "总比分", replay: "重赛",
  aetLong: "加时赛后", pensScore: "点球大战 {a}–{b}", aggregateLong: "总比分",
  inGames: "{n}场", bestOf: "{n}场{w}胜制", round: "第{n}轮", roundOf: "{n}强",
  tieVs: "{a} 对 {b}", tieScore: "{a} {sa}–{sb} {b}", scoreText: "{a}–{b}", pictureWins: "{team}以{score}获胜", winnerIs: "胜者：{name}", championIs: "冠军：{name}", finalLine: "{round}：{tie}",
  summary: "{n}支队伍，{r}轮", summaryOne: "{n}支队伍，1轮", sep: "。", end: "。", note: "（{notes}）", noteJoin: "，",
  columnRound: "轮次", columnTie: "对阵", columnNote: "备注", columnDate: "日期", title: "淘汰赛对阵图",
  roadTitle: "决赛之路", roadVs: "对", roadGroup: "小组赛", roadFt: "常规时间", roadAet: "加时", roadPens: "点球 {a}–{b}",
  roadWon: "胜", roadLost: "负", roadDrew: "平", roadQuarterFinal: "四分之一决赛", roadSemiFinal: "半决赛",
  roadTableTeam: "队伍", roadTableOpponent: "对手", roadTableScore: "比分", roadTableDecided: "决胜方式", roadTableResult: "结果",
  roadCaption: "{a}和{b}：进入决赛前的每一场比赛。比分先写第一列队伍的得分。",
  roadName: "{a}和{b}：{title}", roadSummary: "决赛前的比赛场数：{a}（{an}）和{b}（{bn}）。",
  roadFinal: "决赛：{a} {score} {b}（{how}）。", roadChampion: "{name}赢得了决赛。", roadToPlay: "决赛尚未进行。",
  vs: "对", at: "@", groupName: "{n}组", colPlayed: "场", colWon: "胜", colDrawn: "平", colLost: "负", colDiff: "净胜球", colPoints: "积分",
  playIn: "附加赛", playInWinner: "{a}/{b}胜者", playInLoser: "{a}/{b}负者", seedSlot: "{n}号种子", winnerOf: "{name}胜者", loserOf: "{name}负者",
  judoIppon: "I", judoWazaAri: "W", judoYuko: "Y", judoIpponLong: "一本", judoWazaAriLong: "技有", judoYukoLong: "有效",
  judoMethodIppon: "一本", judoMethodAwasete: "合技一本", judoMethodScore: "优势胜", judoMethodHansoku: "犯规胜", judoMethodFusen: "不战而胜", judoMethodKiken: "弃权胜",
  judoGolden: "GS", judoGoldenLong: "黄金得分", judoTime: "{t}", judoShidoOf: "{name}：指导{n}次", judoShidoShort: "指导 {a}–{b}",
  judoRepechage: "复活赛", judoBronze: "铜牌赛", judoRepechageBronze: "复活赛和铜牌赛", judoWhite: "白方", judoBlue: "蓝方",
  judoWeightClass: "{sex}{w}公斤级", judoWeightOver: "{sex}{w}公斤以上级", judoMen: "男子", judoWomen: "女子",
  judoOsaekomi: "压技", judoShido: "指导", judoMat: "{n}号场地", judoContest: "第{n}场", judoCoach: "教练：{name}", judoBoardTitle: "柔道比赛记分牌",
  judoCardTitle: "柔道对阵信息", judoQueueTitle: "各场地的下一场比赛",
  rankTitle: "排名", rankPoints: "积分", rankPointsShort: "分", rankChampion: "冠军", rankChampionLong: "冠军", rankInterim: "临时", rankInterimLong: "临时冠军",
  rankNew: "新", rankNewLong: "新上榜", rankUp: "上升{n}位", rankDown: "下降{n}位", rankSame: "不变", rankRange: "第{a}–{b}名（共{n}人）", rankNone: "尚无上榜选手", rankJoin: "，",
  rankNumberOnes: "各级别第一名", rankNumberOneIn: "{category}第一名", rankEntryTitle: "参赛名单", rankColRanking: "排名", rankUnranked: "未上榜",
  rankMatchTitle: "交手记录", rankMeetings: "以往交手", rankNoMeetings: "此前未曾交手", rankMore: "另有{n}场",
  medalTitle: "奖牌榜", medalNone: "尚无奖牌", medalGold: "金牌", medalSilver: "银牌", medalBronze: "铜牌", medalGoldShort: "金", medalSilverShort: "银", medalBronzeShort: "铜", medalTotal: "总数", medalLine: "金牌{g}枚、银牌{s}枚、铜牌{b}枚，共{t}枚", medalRank: "{n}",
  rbResult: "结果",
  rbBoutPresentation: "比赛介绍", rbBout: "第{n}场", rbOfficials: "裁判组", rbReferee: "主裁判", rbJudge: "裁判{n}",
};

const ZHT: Words = {
  tbd: "待定", bye: "輪空", walkover: "不戰而勝", champion: "冠軍", thirdPlace: "季軍戰", other: "其他對戰",
  aet: "延長賽", pens: "PK大戰", aggregate: "總比分", replay: "重賽",
  aetLong: "延長賽後", pensScore: "PK大戰 {a}–{b}", aggregateLong: "總比分",
  inGames: "{n}場", bestOf: "{n}戰{w}勝制", round: "第{n}輪", roundOf: "{n}強",
  tieVs: "{a} 對 {b}", tieScore: "{a} {sa}–{sb} {b}", scoreText: "{a}–{b}", pictureWins: "{team}以{score}獲勝", winnerIs: "勝方：{name}", championIs: "冠軍：{name}", finalLine: "{round}：{tie}",
  summary: "{n}支隊伍，{r}輪", summaryOne: "{n}支隊伍，1輪", sep: "。", end: "。", note: "（{notes}）", noteJoin: "，",
  columnRound: "輪次", columnTie: "對戰", columnNote: "備註", columnDate: "日期", title: "淘汰賽對戰表",
  roadTitle: "決賽之路", roadVs: "對", roadGroup: "分組賽", roadFt: "正規時間", roadAet: "延長賽", roadPens: "PK大戰 {a}–{b}",
  roadWon: "勝", roadLost: "敗", roadDrew: "和", roadQuarterFinal: "八強", roadSemiFinal: "四強",
  roadTableTeam: "隊伍", roadTableOpponent: "對手", roadTableScore: "比分", roadTableDecided: "勝負方式", roadTableResult: "結果",
  roadCaption: "{a}和{b}：晉級決賽前的每一場比賽。比分先寫第一欄隊伍的得分。",
  roadName: "{a}和{b}：{title}", roadSummary: "決賽前的出賽場數：{a}（{an}）和{b}（{bn}）。",
  roadFinal: "決賽：{a} {score} {b}（{how}）。", roadChampion: "{name}贏得決賽。", roadToPlay: "決賽尚未舉行。",
  vs: "對", at: "@", groupName: "{n}組", colPlayed: "賽", colWon: "勝", colDrawn: "和", colLost: "敗", colDiff: "淨勝球", colPoints: "積分",
  playIn: "附加賽", playInWinner: "{a}/{b}勝方", playInLoser: "{a}/{b}敗方", seedSlot: "{n}號種子", winnerOf: "{name}勝方", loserOf: "{name}敗方",
  judoIppon: "I", judoWazaAri: "W", judoYuko: "Y", judoIpponLong: "一本", judoWazaAriLong: "技有", judoYukoLong: "有效",
  judoMethodIppon: "一本", judoMethodAwasete: "合技一本", judoMethodScore: "優勢勝", judoMethodHansoku: "犯規勝", judoMethodFusen: "不戰而勝", judoMethodKiken: "棄權勝",
  judoGolden: "GS", judoGoldenLong: "黃金得分", judoTime: "{t}", judoShidoOf: "{name}：指導{n}次", judoShidoShort: "指導 {a}–{b}",
  judoRepechage: "敗部復活賽", judoBronze: "銅牌戰", judoRepechageBronze: "敗部復活賽與銅牌戰", judoWhite: "白方", judoBlue: "藍方",
  judoWeightClass: "{sex}{w}公斤級", judoWeightOver: "{sex}{w}公斤以上級", judoMen: "男子", judoWomen: "女子",
  judoOsaekomi: "壓制", judoShido: "指導", judoMat: "第{n}場地", judoContest: "第{n}場", judoCoach: "教練：{name}", judoBoardTitle: "柔道比賽計分板",
  judoCardTitle: "柔道對戰資訊", judoQueueTitle: "各場地的下一場比賽",
  rankTitle: "排名", rankPoints: "積分", rankPointsShort: "分", rankChampion: "冠軍", rankChampionLong: "冠軍", rankInterim: "暫定", rankInterimLong: "暫定冠軍",
  rankNew: "新", rankNewLong: "新上榜", rankUp: "上升{n}名", rankDown: "下降{n}名", rankSame: "持平", rankRange: "第{a}–{b}名（共{n}人）", rankNone: "尚無上榜選手", rankJoin: "，",
  rankNumberOnes: "各級別第一名", rankNumberOneIn: "{category}第一名", rankEntryTitle: "參賽名單", rankColRanking: "排名", rankUnranked: "未上榜",
  rankMatchTitle: "對戰紀錄", rankMeetings: "過往交手", rankNoMeetings: "過往未曾交手", rankMore: "另有{n}場",
  medalTitle: "獎牌榜", medalNone: "尚無獎牌", medalGold: "金牌", medalSilver: "銀牌", medalBronze: "銅牌", medalGoldShort: "金", medalSilverShort: "銀", medalBronzeShort: "銅", medalTotal: "總計", medalLine: "金牌{g}面、銀牌{s}面、銅牌{b}面，共{t}面", medalRank: "{n}",
  rbResult: "結果",
  rbBoutPresentation: "比賽介紹", rbBout: "第{n}場", rbOfficials: "裁判組", rbReferee: "主審", rbJudge: "副審{n}",
};

const KO: Words = {
  tbd: "미정", bye: "부전승", walkover: "기권승", champion: "우승", thirdPlace: "3위 결정전", other: "기타 대진",
  aet: "연장", pens: "승부차기", aggregate: "합산", replay: "재경기",
  aetLong: "연장전 끝에", pensScore: "승부차기 {a}–{b}", aggregateLong: "합산 스코어",
  inGames: "{n}경기", bestOf: "{n}전 {w}선승제", round: "{n}라운드", roundOf: "{n}강",
  tieVs: "{a} 대 {b}", tieScore: "{a} {sa}–{sb} {b}", scoreText: "{a}–{b}", pictureWins: "{team} 승리 ({score})", winnerIs: "승자: {name}", championIs: "우승: {name}", finalLine: "{round}: {tie}",
  summary: "{n}개 팀, {r}라운드", summaryOne: "{n}개 팀, 1라운드", sep: ". ", end: ".", note: " ({notes})", noteJoin: ", ",
  columnRound: "라운드", columnTie: "대진", columnNote: "비고", columnDate: "날짜", title: "토너먼트 대진표",
  roadTitle: "결승까지의 여정", roadVs: "대", roadGroup: "조별 리그", roadFt: "정규 시간", roadAet: "연장", roadPens: "승부차기 {a}–{b}",
  roadWon: "승", roadLost: "패", roadDrew: "무", roadQuarterFinal: "8강", roadSemiFinal: "준결승",
  roadTableTeam: "팀", roadTableOpponent: "상대", roadTableScore: "스코어", roadTableDecided: "승부 결정", roadTableResult: "결과",
  roadCaption: "{a}, {b}: 결승까지 치른 모든 경기. 스코어는 첫 번째 열에 있는 팀의 득점을 먼저 적었습니다.",
  roadName: "{a}, {b}: {title}", roadSummary: "결승 전까지 치른 경기: {a} ({an}), {b} ({bn}).",
  roadFinal: "결승: {a} {score} {b} ({how}).", roadChampion: "결승 승자: {name}.", roadToPlay: "결승은 아직 치러지지 않았습니다.",
  vs: "vs", at: "@", groupName: "{n}조", colPlayed: "경기", colWon: "승", colDrawn: "무", colLost: "패", colDiff: "득실차", colPoints: "승점",
  playIn: "플레이인", playInWinner: "{a}/{b} 승자", playInLoser: "{a}/{b} 패자", seedSlot: "{n}번 시드", winnerOf: "{name} 승자", loserOf: "{name} 패자",
  judoIppon: "I", judoWazaAri: "W", judoYuko: "Y", judoIpponLong: "한판", judoWazaAriLong: "절반", judoYukoLong: "유효",
  judoMethodIppon: "한판", judoMethodAwasete: "절반 합쳐 한판", judoMethodScore: "우세승", judoMethodHansoku: "반칙승", judoMethodFusen: "부전승", judoMethodKiken: "기권승",
  judoGolden: "GS", judoGoldenLong: "골든스코어", judoTime: "{t}", judoShidoOf: "{name}: 지도 {n}", judoShidoShort: "지도 {a}–{b}",
  judoRepechage: "패자부활전", judoBronze: "동메달 결정전", judoRepechageBronze: "패자부활전과 동메달 결정전", judoWhite: "백", judoBlue: "청",
  judoWeightClass: "{sex} {w}kg급", judoWeightOver: "{sex} {w}kg 초과급", judoMen: "남자", judoWomen: "여자",
  judoOsaekomi: "누르기", judoShido: "지도", judoMat: "매트 {n}", judoContest: "경기 {n}", judoCoach: "코치: {name}", judoBoardTitle: "유도 경기 점수판",
  judoCardTitle: "유도 대진 카드", judoQueueTitle: "매트별 다음 경기",
  rankTitle: "랭킹", rankPoints: "포인트", rankPointsShort: "pt", rankChampion: "챔피언", rankChampionLong: "챔피언", rankInterim: "잠정", rankInterimLong: "잠정 챔피언",
  rankNew: "NEW", rankNewLong: "신규 진입", rankUp: "{n}계단 상승", rankDown: "{n}계단 하락", rankSame: "변동 없음", rankRange: "{n}명 중 {a}–{b}위", rankNone: "아직 랭킹에 든 선수가 없습니다", rankJoin: ", ",
  rankNumberOnes: "체급별 1위", rankNumberOneIn: "{category} 1위", rankEntryTitle: "출전 선수 명단", rankColRanking: "랭킹", rankUnranked: "순위 밖",
  rankMatchTitle: "맞대결", rankMeetings: "지난 맞대결", rankNoMeetings: "지난 맞대결 없음", rankMore: "외 {n}경기",
  medalTitle: "메달 순위", medalNone: "아직 메달이 없습니다", medalGold: "금메달", medalSilver: "은메달", medalBronze: "동메달", medalGoldShort: "금", medalSilverShort: "은", medalBronzeShort: "동", medalTotal: "합계", medalLine: "금 {g}, 은 {s}, 동 {b}, 합계 {t}", medalRank: "{n}위",
  rbResult: "결과",
  rbBoutPresentation: "경기 소개", rbBout: "제{n}경기", rbOfficials: "심판진", rbReferee: "주심", rbJudge: "부심 {n}",
};

/**
 * The round names, English name first. The football rounds are the terms of each language's Wikipedia article on the World Cup;
 * the leagues' rounds are the generic words (first round, semi-finals), and the league's own name is kept as the language writes it.
 */
const ROUNDS: Record<string, readonly [fr: string, ja: string, es: string, de: string, zh: string, zht: string, ko: string]> = {
  "Round of 32": ["Seizièmes de finale", "ラウンド32", "Dieciseisavos de final", "Sechzehntelfinale", "三十二强", "三十二強", "32강"],
  "Round of 16": ["Huitièmes de finale", "ラウンド16", "Octavos de final", "Achtelfinale", "十六强", "十六強", "16강"],
  "Round Robin": ["Tournoi à la ronde", "総当たり戦", "Todos contra todos", "Jeder gegen jeden", "循环赛", "循環賽", "리그전"],
  "Quarter-finals": ["Quarts de finale", "準々決勝", "Cuartos de final", "Viertelfinale", "四分之一决赛", "八強", "8강"],
  "Quarterfinals": ["Quarts de finale", "準々決勝", "Cuartos de final", "Viertelfinale", "四分之一决赛", "八強", "8강"],
  "Semi-finals": ["Demi-finales", "準決勝", "Semifinales", "Halbfinale", "半决赛", "四強", "준결승"],
  "Semifinals": ["Demi-finales", "準決勝", "Semifinales", "Halbfinale", "半决赛", "四強", "준결승"],
  "Final": ["Finale", "決勝", "Final", "Finale", "决赛", "決賽", "결승"],
  "Preliminary Round": ["Tour préliminaire", "予選ラウンド", "Ronda preliminar", "Vorrunde", "预赛", "預賽", "예선 라운드"],
  "Qualifying Round": ["Tour de qualification", "予選ラウンド", "Ronda de clasificación", "Qualifikationsrunde", "资格赛", "資格賽", "예선 라운드"],
  "First Round": ["Premier tour", "1回戦", "Primera ronda", "Erste Runde", "第一轮", "第一輪", "1라운드"],
  "Second Round": ["Deuxième tour", "2回戦", "Segunda ronda", "Zweite Runde", "第二轮", "第二輪", "2라운드"],
  "Division Semifinals": ["Demi-finales de division", "ディビジョン準決勝", "Semifinales de división", "Division-Halbfinale", "赛区半决赛", "分區四強賽", "디비전 준결승"],
  "Division Finals": ["Finales de division", "ディビジョン決勝", "Finales de división", "Division-Finale", "赛区决赛", "分區決賽", "디비전 결승"],
  "Conference Quarterfinals": ["Quarts de finale de conférence", "カンファレンス準々決勝", "Cuartos de final de conferencia", "Conference-Viertelfinale", "分区四分之一决赛", "聯盟八強賽", "컨퍼런스 8강"],
  "Conference Semifinals": ["Demi-finales de conférence", "カンファレンス準決勝", "Semifinales de conferencia", "Conference-Halbfinale", "分区半决赛", "聯盟四強賽", "컨퍼런스 준결승"],
  "Conference Finals": ["Finales de conférence", "カンファレンス決勝", "Finales de conferencia", "Conference-Finale", "分区决赛", "聯盟決賽", "컨퍼런스 결승"],
  "Stanley Cup Semifinals": ["Demi-finales de la Coupe Stanley", "スタンレー・カップ準決勝", "Semifinales de la Stanley Cup", "Stanley-Cup-Halbfinale", "斯坦利杯半决赛", "史丹利盃四強賽", "스탠리 컵 준결승"],
  "Stanley Cup Final": ["Finale de la Coupe Stanley", "スタンレー・カップ・ファイナル", "Final de la Stanley Cup", "Stanley-Cup-Finale", "斯坦利杯决赛", "史丹利盃總決賽", "스탠리 컵 파이널"],
  "NBA Finals": ["Finale de la NBA", "NBAファイナル", "Finales de la NBA", "NBA-Finale", "NBA总决赛", "NBA總決賽", "NBA 파이널"],
  "Wild Card Game": ["Match de wild card", "ワイルドカードゲーム", "Juego de comodín", "Wild-Card-Spiel", "外卡赛", "外卡賽", "와일드카드 게임"],
  "Wild Card Series": ["Série de wild card", "ワイルドカードシリーズ", "Serie de comodín", "Wild-Card-Serie", "外卡系列赛", "外卡系列賽", "와일드카드 시리즈"],
  "Division Series": ["Série de division", "ディビジョンシリーズ", "Serie divisional", "Division Series", "分区系列赛", "分區系列賽", "디비전 시리즈"],
  "League Championship Series": ["Série de championnat", "リーグチャンピオンシップシリーズ", "Serie de Campeonato de Liga", "League Championship Series", "联盟冠军系列赛", "聯盟冠軍系列賽", "리그 챔피언십 시리즈"],
  "World Series": ["Série mondiale", "ワールドシリーズ", "Serie Mundial", "World Series", "世界大赛", "世界大賽", "월드 시리즈"],
  "Wild Card Round": ["Tour de wild card", "ワイルドカードラウンド", "Ronda de comodín", "Wild-Card-Runde", "外卡赛", "外卡賽", "와일드카드 라운드"],
  "Knockout Round": ["Tour à élimination directe", "ノックアウトラウンド", "Ronda eliminatoria", "K.-o.-Runde", "淘汰赛", "淘汰賽", "녹아웃 라운드"],
  "Round One": ["Premier tour", "1回戦", "Primera ronda", "Erste Runde", "第一轮", "第一輪", "1라운드"],
  "MLS Cup": ["Coupe MLS", "MLSカップ", "Copa MLS", "MLS Cup", "MLS杯", "MLS盃", "MLS컵"],
  "Wild Card": ["Wild card", "ワイルドカード・プレーオフ", "Comodín", "Wild-Card-Runde", "外卡赛", "外卡賽", "와일드카드 라운드"],
  "Divisional": ["Ronde divisionnaire", "ディビジョナル・プレーオフ", "Ronda divisional", "Divisional Round", "分区赛", "分區賽", "디비저널 라운드"],
  "Divisional Playoffs": ["Ronde divisionnaire", "ディビジョナル・プレーオフ", "Ronda divisional", "Divisional Round", "分区赛", "分區賽", "디비저널 라운드"],
  "NFL Playoff Game": ["Match éliminatoire de la NFL", "NFLプレーオフゲーム", "Partido de desempate de la NFL", "NFL-Entscheidungsspiel", "NFL加赛", "NFL加賽", "NFL 플레이오프 경기"],
  "Conference Playoffs": ["Barrages de conférence", "カンファレンス・プレーオフ", "Desempates de conferencia", "Conference-Entscheidungsspiele", "联合会加赛", "聯會加賽", "컨퍼런스 타이브레이크 경기"],
  "Conference Championship": ["Finale de conférence", "カンファレンス・チャンピオンシップ", "Campeonato de conferencia", "Conference Championship", "联合会冠军赛", "聯會冠軍賽", "컨퍼런스 챔피언십"],
  "Conference Championships": ["Finales de conférence", "カンファレンス・チャンピオンシップ", "Campeonatos de conferencia", "Conference Championships", "联合会冠军赛", "聯會冠軍賽", "컨퍼런스 챔피언십"],
  "NFL Championship": ["Championnat de la NFL", "NFLチャンピオンシップ", "Campeonato de la NFL", "NFL-Meisterschaft", "NFL冠军赛", "NFL冠軍賽", "NFL 챔피언십"],
  "Super Bowl": ["Super Bowl", "スーパーボウル", "Super Bowl", "Super Bowl", "超级碗", "超級盃", "슈퍼볼"],
  "Division Semi-Final": ["Demi-finale de division", "ディビジョン準決勝", "Semifinal de división", "Division-Halbfinale", "赛区半决赛", "分區四強賽", "디비전 준결승"],
  "Division Final": ["Finale de division", "ディビジョン決勝", "Final de división", "Division-Finale", "赛区决赛", "分區決賽", "디비전 결승"],
  "Grey Cup": ["Coupe Grey", "グレイ・カップ", "Grey Cup", "Grey Cup", "格雷杯", "格雷盃", "그레이컵"],
};

const rounds = (index: 0 | 1 | 2 | 3 | 4 | 5 | 6): Record<string, string> => Object.fromEntries(Object.entries(ROUNDS).map(([en, names]) => [en, names[index]]));

/**
 * The built-in languages, by code.
 *
 * @example
 * ```ts
 * import { LOCALES } from "@johnmorrisdotca/taisen-brackets";
 *
 * console.log(Object.keys(LOCALES), LOCALES.ja.tag);
 * ```
 */
export const LOCALES: Readonly<Record<"en" | "fr" | "ja" | "es" | "de" | "zh-Hans" | "zh-Hant" | "ko", Locale>> = Object.freeze({
  en: { code: "en", tag: "en", words: EN, rounds: {} },
  fr: { code: "fr", tag: "fr", words: FR, rounds: rounds(0) },
  ja: { code: "ja", tag: "ja", words: JA, rounds: rounds(1) },
  es: { code: "es", tag: "es", words: ES, rounds: rounds(2) },
  de: { code: "de", tag: "de", words: DE, rounds: rounds(3) },
  "zh-Hans": { code: "zh-Hans", tag: "zh-Hans", words: ZH, rounds: rounds(4) },
  "zh-Hant": { code: "zh-Hant", tag: "zh-Hant", words: ZHT, rounds: rounds(5) },
  ko: { code: "ko", tag: "ko", words: KO, rounds: rounds(6) },
});

/**
 * The codes of the built-in languages, English first.
 *
 * @example
 * ```ts
 * import { LOCALE_CODES } from "@johnmorrisdotca/taisen-brackets";
 *
 * console.log(LOCALE_CODES);
 * ```
 */
export const LOCALE_CODES: readonly string[] = Object.freeze(["en", "fr", "ja", "es", "de", "zh-Hans", "zh-Hant", "ko"]);

/**
 * The English words, as they were before there were languages.
 *
 * @example
 * ```ts
 * import { WORDS } from "@johnmorrisdotca/taisen-brackets";
 *
 * console.log(WORDS.champion, WORDS.tbd);
 * ```
 */
export const WORDS: Readonly<Words> = LOCALES.en.words;

/**
 * A language of your own: what you give, on top of the base language's (English unless `base` says another) for what you leave out.
 * `tag` is what `Intl` formats numbers and dates with (default `code`).
 *
 * @param code - A short code for the language, the one you pass as `locale`.
 * @param parts - The language tag, and the words and round names to replace.
 * @param base - The language to start from. Default `en`.
 * @returns The language, to pass as `locale`.
 * @example
 * ```ts
 * import { defineLocale, drawBracket, type Matchup } from "@johnmorrisdotca/taisen-brackets";
 *
 * const pirate = defineLocale("pirate", { words: { champion: "Admiral" } });
 * const ties: Matchup[] = [{ sides: ["Aurora", "Harbour"], score: [2, 1] }, { sides: ["Cascade", "Delta"], score: [0, 1] }, { sides: ["Aurora", "Delta"], score: [3, 1] }];
console.log(pirate.code, pirate.words.champion, drawBracket(ties, { locale: pirate }).startsWith("<svg"));
 * ```
 */
export function defineLocale(code: string, parts: { tag?: string; words?: Partial<Words>; rounds?: Readonly<Record<string, string>> }, base: keyof typeof LOCALES = "en"): Locale {
  const from = LOCALES[base];
  return { code, tag: parts.tag ?? code, words: { ...from.words, ...parts.words }, rounds: { ...from.rounds, ...parts.rounds } };
}

/**
 * The language an option names: a code of a built-in one, or a `Locale`.
 *
 * @param option - A code such as `ja`, a `Locale`, or `undefined`.
 * @returns The language; English when the option is empty. A tag such as `zh-CN` or `zh-SG` gives Simplified Chinese, and `zh-TW`, `zh-HK`, `zh-MO` or any tag with `Hant` gives Traditional Chinese; a code that is not built in throws.
 * @example
 * ```ts
 * import { localeOf } from "@johnmorrisdotca/taisen-brackets";
 *
 * console.log(localeOf("ja").tag, localeOf(undefined).tag);
 * ```
 */
export function localeOf(option: string | Locale | undefined): Locale {
  if (option === undefined) return LOCALES.en;
  if (typeof option !== "string") return option;
  const hit = (LOCALES as Record<string, Locale | undefined>)[option] ?? (LOCALES as Record<string, Locale | undefined>)[option.split("-")[0]] ?? (/^zh($|-)/i.test(option) ? (/^zh-(tw|hk|mo)($|-)|-hant($|-)/i.test(option) ? LOCALES["zh-Hant"] : LOCALES["zh-Hans"]) : undefined);
  if (!hit) throw new Error(`taisen-brackets: no language ${JSON.stringify(option)}; the built-in ones are ${LOCALE_CODES.join(", ")} (defineLocale makes another)`);
  return hit;
}

/**
 * A language ready to write with: the words with any replacements, and the formats.
 *
 * @example
 * ```ts
 * import { voiceOf, type Voice } from "@johnmorrisdotca/taisen-brackets";
 *
 * const voice: Voice = voiceOf({ locale: "fr" });
 * console.log(voice.upper("finale"));
 * ```
 */
export interface Voice {
  locale: Locale;
  words: Words;
  /** A number in the language's own digits and separators. */
  number(n: number): string;
  /** A date as the language writes it ("Dec 18, 2022", "2022/12/18"), or `null` when `iso` does not start with a date. */
  date(iso: string): string | null;
  /** Capitals, by the language's own rules (not for Japanese, Chinese or Korean). */
  upper(text: string): string;
  /** A round's name in the language. */
  round(name: string): string;
  /** A team's name in the language. */
  team(team: Team): string;
}

/**
 * Builds the voice of a drawing from its `locale`, `words` and `teamName` options.
 *
 * @param options - The options of a drawing that name its language.
 * @returns The voice.
 * @example
 * ```ts
 * import { voiceOf } from "@johnmorrisdotca/taisen-brackets";
 *
 * const voice = voiceOf({ locale: "ja" });
 * console.log(voice.words.champion, voice.number(1234));
 * ```
 */
export function voiceOf(options: Pick<DrawOptions, "locale" | "words" | "teamName">): Voice {
  const locale = localeOf(options.locale);
  const words = options.words ? { ...locale.words, ...options.words } : locale.words;
  const numbers = new Intl.NumberFormat(locale.tag);
  const dates = new Intl.DateTimeFormat(locale.tag, { dateStyle: "medium", timeZone: "UTC" });
  return {
    locale,
    words,
    number: (n) => numbers.format(n),
    date: (iso) => {
      const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
      return m ? dates.format(new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])))) : null;
    },
    upper: (text) => (["ja", "zh-Hans", "zh-Hant", "ko"].includes(locale.code) ? text : text.toLocaleUpperCase(locale.tag)),
    round: (name) => {
      const hit = locale.rounds[name];
      if (hit !== undefined) return hit;
      const of = /^Round of (\d+)$/.exec(name);
      return of ? fill(words.roundOf, { n: of[1] }) : name;
    },
    team: (team) => options.teamName?.(team, locale) ?? team.names?.[locale.code] ?? team.name,
  };
}

/** Fills `{n}`-style holes in a phrase. */
export function fill(phrase: string, values: Record<string, string | number>): string {
  return phrase.replace(/\{(\w+)\}/g, (hole, key: string) => (key in values ? String(values[key]) : hole));
}

const SUBDIVISIONS: Readonly<Record<string, Readonly<Record<string, string>>>> = {
  "GB-ENG": { en: "England", fr: "Angleterre", ja: "イングランド", es: "Inglaterra", de: "England", "zh-Hans": "英格兰", "zh-Hant": "英格蘭", ko: "잉글랜드" },
  "GB-SCT": { en: "Scotland", fr: "Écosse", ja: "スコットランド", es: "Escocia", de: "Schottland", "zh-Hans": "苏格兰", "zh-Hant": "蘇格蘭", ko: "스코틀랜드" },
  "GB-WLS": { en: "Wales", fr: "Pays de Galles", ja: "ウェールズ", es: "Gales", de: "Wales", "zh-Hans": "威尔士", "zh-Hant": "威爾斯", ko: "웨일스" },
  "GB-NIR": { en: "Northern Ireland", fr: "Irlande du Nord", ja: "北アイルランド", es: "Irlanda del Norte", de: "Nordirland", "zh-Hans": "北爱尔兰", "zh-Hant": "北愛爾蘭", ko: "북아일랜드" },
};

/**
 * The name of a country in a language, from its ISO 3166 code, through `Intl.DisplayNames`: no list to write ("DE" is
 * Germany, Allemagne, ドイツ, Alemania, Deutschland). The home nations (`GB-ENG`, `GB-SCT`, `GB-WLS`, `GB-NIR`) are not regions
 * to `Intl`, so they have names here. A code `Intl` does not know gives `undefined`.
 *
 * @param code - The country's ISO 3166 code: `CA`, `JP`.
 * @param locale - The language, as for `locale`. Default English.
 * @returns The name, or `undefined` when the code is not a country the runtime knows.
 * @example
 * ```ts
 * import { countryName } from "@johnmorrisdotca/taisen-brackets";
 *
 * console.log(countryName("JP", "en"), countryName("JP", "ja"));
 * ```
 */
export function countryName(code: string, locale: string | Locale = "en"): string | undefined {
  const l = localeOf(locale);
  const sub = SUBDIVISIONS[code.toUpperCase()];
  if (sub) return sub[l.code] ?? sub.en;
  try {
    const names = new Intl.DisplayNames([l.tag], { type: "region" });
    const name = names.of(code.toUpperCase());
    return name && name !== code.toUpperCase() ? name : undefined;
  } catch {
    return undefined;
  }
}
