# Languages

`locale` is `"en"` (the default), `"fr"`, `"ja"`, `"es"`, `"de"`, `"zh-Hans"`, `"zh-Hant"`, `"ko"`, or a `Locale` made with `defineLocale`. This page lists every word and every round name of every built-in language, what each was checked against, and what still needs a native reader. It is written by `scripts/make-languages-doc.ts` from the tables in `src/locales.ts`, except for the text around them; do not edit the tables by hand.

## How the words were checked

**The football terms** (the rounds of the World Cup, extra time, the shoot-out, a replay) were read on 2026-10-14 (Simplified Chinese and Korean on 2026-12-06, Traditional Chinese on 2026-12-15) in each language's Wikipedia article on the knockout stage of the World Cups of 2022, 2026 and 1938, through the MediaWiki API, one request at a time, a second or more apart, with a User-Agent that names this project. Wikipedia's text is CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/legalcode); only terms are taken, no sentence or table.

| Language | Articles read |
| --- | --- |
| French | [Coupe du monde de football de 2022](https://fr.wikipedia.org/wiki/Coupe_du_monde_de_football_de_2022), [de 2026](https://fr.wikipedia.org/wiki/Coupe_du_monde_de_football_de_2026), [de 1938](https://fr.wikipedia.org/wiki/Coupe_du_monde_de_football_de_1938) |
| Spanish | [Copa Mundial de Fútbol de 2022](https://es.wikipedia.org/wiki/Copa_Mundial_de_F%C3%BAtbol_de_2022), [de 2026](https://es.wikipedia.org/wiki/Copa_Mundial_de_F%C3%BAtbol_de_2026), [de 1938](https://es.wikipedia.org/wiki/Copa_Mundial_de_F%C3%BAtbol_de_1938) |
| German | [Fußball-Weltmeisterschaft 2022](https://de.wikipedia.org/wiki/Fu%C3%9Fball-Weltmeisterschaft_2022), [2026](https://de.wikipedia.org/wiki/Fu%C3%9Fball-Weltmeisterschaft_2026), [1938](https://de.wikipedia.org/wiki/Fu%C3%9Fball-Weltmeisterschaft_1938) |
| Japanese | [2022 FIFAワールドカップ](https://ja.wikipedia.org/wiki/2022_FIFA%E3%83%AF%E3%83%BC%E3%83%AB%E3%83%89%E3%82%AB%E3%83%83%E3%83%97), [2026](https://ja.wikipedia.org/wiki/2026_FIFA%E3%83%AF%E3%83%BC%E3%83%AB%E3%83%89%E3%82%AB%E3%83%83%E3%83%97), [1938](https://ja.wikipedia.org/wiki/1938_FIFA%E3%83%AF%E3%83%BC%E3%83%AB%E3%83%89%E3%82%AB%E3%83%83%E3%83%97) |
| Simplified Chinese | [2022年国际足联世界杯](https://zh.wikipedia.org/wiki/2022%E5%B9%B4%E5%9C%8B%E9%9A%9B%E8%B6%B3%E5%8D%94%E4%B8%96%E7%95%8C%E7%9B%83), [2026](https://zh.wikipedia.org/wiki/2026%E5%B9%B4%E5%9C%8B%E9%9A%9B%E8%B6%B3%E5%8D%94%E4%B8%96%E7%95%8C%E7%9B%83), [1938](https://zh.wikipedia.org/wiki/1938%E5%B9%B4%E5%9C%8B%E9%9A%9B%E8%B6%B3%E5%8D%94%E4%B8%96%E7%95%8C%E7%9B%83) (read in the zh-cn variant) |
| Traditional Chinese | [2022年國際足總世界盃](https://zh.wikipedia.org/zh-tw/2022%E5%B9%B4%E5%9C%8B%E9%9A%9B%E8%B6%B3%E5%8D%94%E4%B8%96%E7%95%8C%E7%9B%83), [2026](https://zh.wikipedia.org/zh-tw/2026%E5%B9%B4%E5%9C%8B%E9%9A%9B%E8%B6%B3%E5%8D%94%E4%B8%96%E7%95%8C%E7%9B%83), [1938](https://zh.wikipedia.org/zh-tw/1938%E5%B9%B4%E5%9C%8B%E9%9A%9B%E8%B6%B3%E5%8D%94%E4%B8%96%E7%95%8C%E7%9B%83) (read in the zh-tw variant) |
| Korean | [2022년 FIFA 월드컵](https://ko.wikipedia.org/wiki/2022%EB%85%84_FIFA_%EC%9B%94%EB%93%9C%EC%BB%B5), [2026](https://ko.wikipedia.org/wiki/2026%EB%85%84_FIFA_%EC%9B%94%EB%93%9C%EC%BB%B5), [1938](https://ko.wikipedia.org/wiki/1938%EB%85%84_FIFA_%EC%9B%94%EB%93%9C%EC%BB%B5) |

What each article was found to use:

| Term | French | Spanish | German | Japanese | Simplified Chinese | Traditional Chinese | Korean |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Round of 32 (2026) | seizièmes de finale | dieciseisavos de final | Sechzehntelfinale | ラウンド32 | 三十二强 | 三十二強 | 32강전 |
| Round of 16 | huitièmes de finale | octavos de final | Achtelfinale | ラウンド16 | 十六强 | 十六強 | 16강전 |
| Quarter-finals | quarts de finale | cuartos de final | Viertelfinale | 準々決勝 | 四分之一决赛 | 半準決賽 (chosen: 八強) | 8강전 |
| Semi-finals | demi-finales | semifinales | Halbfinale | 準決勝 | 半决赛 | 準決賽 (chosen: 四強) | 준결승전 (1938: 4강전) |
| Final | finale | final | Finale | 決勝 | 决赛 | 決賽 | 결승전 |
| Third place | match pour la troisième place | tercer puesto | Spiel um Platz 3 | 3位決定戦 | 三、四名决赛 | 季軍戰 | 3위 결정전 |
| Extra time | prolongation | prórroga | Verlängerung (n. V.) | 延長戦 | 加时赛 | 延長賽 | 연장전 |
| Shoot-out | tirs au but | tanda de penales | Elfmeterschießen | PK戦 | 点球大战 | PK大戰 | 승부차기 |
| Replayed match (1938) | rejoué (match rejoué) | partido de desempate | Wiederholungsspiel | 再試合 | 重赛 | 重賽 | 재경기 |
| Walkover (1938) | forfait | not found | not found | not found | not found | not found | not found |

Spanish writes the shoot-out *penales* in the Latin American form (the article's own); in Spain it is *penaltis*. A Spain-Spanish locale is one `defineLocale` away:

```js no-run
const spain = defineLocale("es-ES", { tag: "es-ES", words: { pens: "penaltis", pensScore: "{a}–{b} en los penaltis" } }, "es");
```

## Who has read what

| Language | Football terms | Everything else |
| --- | --- | --- |
| English | the source | the source |
| French | checked against French Wikipedia (above) | read by a French-language reviewer on 2026-10-14; the fixes below are made |
| Japanese | checked against Japanese Wikipedia (above) | read by a Japanese-language reviewer on 2026-10-14; the fixes below are made |
| Spanish | checked against Spanish Wikipedia (above) | **not read by a native speaker: needs one** |
| German | checked against German Wikipedia (above) | **not read by a native speaker: needs one** |
| Simplified Chinese | checked against Chinese Wikipedia (above), 2026-12-06 | **not read by a native speaker: needs one** |
| Traditional Chinese | checked against Chinese Wikipedia (above), 2026-12-15 | **not read by a native speaker: needs one** |
| Korean | checked against Korean Wikipedia (above), 2026-12-06 | **not read by a native speaker: needs one** |

**Not found in Wikipedia, and so unchecked**, in Spanish and German: the short forms (*i. E.*, *ges.*), *exento* and *Freilos* for a bye, *incomparecencia* and *kampflos* for a walkover, *global* and *im Gesamtergebnis* for an aggregate, *Turniersieger* and *Campeón* as the label under a champion (the World Cup says *Weltmeister* and *campeón del mundo*, which the generic label cannot), and the translations of the NHL, NBA, MLB, NFL and CFL round names in the next table, which are the generic words and each league's own name as the language writes it. The same goes for the French *a.p.* and *t.a.b.* (Wikipedia writes *tab*). Tell us what a native reader would write instead.

**French, the reviewer's changes:** the fallback for a round of 64 or more is *Tour à N équipes* (not *Tour de N*); *Pays de Galles* has its capital; the short notes are *cumulé* and *match rejoué*; the MLB championship series is *Série de championnat* and the NBA's *Finale de la NBA*. Left as they are, for a Quebec reader to settle: *Premier tour* and *Deuxième tour* (Quebec says *première ronde*, *deuxième ronde*), *conférence* for the NHL's rounds (Quebec media say *association*), *au meilleur des N*, and the wild card names, which keep *wild card* in English. The words are France-leaning; a Quebec locale is one `defineLocale("fr-CA", …, "fr")` away. The champion is the masculine *Champion*; for a women's tournament pass `words: { champion: "Championne" }`.

**Japanese, the reviewer's changes:** *予選ラウンド* for the preliminary round; *ワイルドカード・プレーオフ* for the NFL's first round; the MLB series without middle dots (*ワイルドカードシリーズ*, *ディビジョンシリーズ*, *リーグチャンピオンシップシリーズ*); the score is written between the teams (*アルゼンチン 3–3 フランス*). Left as they are: *シード* for a bye (it is the word a Japanese bracket uses, but it also means "seeded", which the `seeds` option shows: a native reader may prefer *免除*); *{n}戦* for "in 7"; *ラウンド16* and *ラウンド32* as Japanese Wikipedia writes them (NHK often says *決勝トーナメント1回戦* or *ベスト16*); *予選ラウンド* for both the preliminary and the qualifying rounds of the NHL (they never share a season).

**The road to the final's words** (the keys that start `road`, added in 0.4.0) were written for the chart and read by the same reviewers on 2026-10-14; the Spanish and German were not read by a native speaker and, like the rest of those two tables, need one. French, the reviewer's changes: *Parcours vers la finale*; *t.r.*, *a.p.* and *t.a.b.* (one lowercase dotted form for each idea, the last two as the file already writes them); a no-break space before each colon; and a summary that gives the number of matches after a label, so that no plural is needed (*Matchs joués avant la finale : …*). Left as they are: *vs* between the two marks (the tie's sentence says *contre*) and *Phase de groupes*, which `groupLabel` replaces for a sport that has no groups; *t.r.* (regulation time) is the weakest, since French sports media rarely abbreviate it, and a Quebec reader will say *partie*, *ronde* and *tirs de barrage* for a hockey play-off. Japanese: *規定時間* for FT, which says "regulation time" for any sport (the first version said 90 minutes), and *PK戦 {a}–{b}* as the file's own `pensScore` writes it; *PK戦* is the football word, and an ice hockey reader may prefer *シュートアウト*. The English, Spanish and German summaries are written the same way as the French (a label, then each team and its number) so that one match is never "1 matches".

**The layouts' words** (`vs`, `at`, `groupName`, the table heads `colPlayed` to `colPoints`, `playIn`, `playInWinner`, `playInLoser`, `seedSlot`, `winnerOf` and `loserOf`, added in 0.6.0) were read by the same French and Japanese reviewers on 2026-10-14; the Spanish and German were not read by a native speaker and need one. French, the reviewer's changes: *Play-in* in place of *Barrages* (which means a promotion play-off in France and *tirs de barrage* in Quebec), *Gagnant* and *Perdant* as a pair, *Gagnant du match {name}* so that no *de* meets a name that starts with a vowel, a no-break space in *N° {n}*, and the Canadian heads *PJ V N D* with *+/-* for the goal difference (France writes *J G N P*). Japanese: *試合* and *得失差* in full where *試* and *得失* alone are ambiguous, *勝点* for points (never *得点*, which is goals), and a plain ASCII *@* for "at": Japanese schedules write it as English ones do, and the full-width form looks like part of an address. *第{n}シード* shares *シード* with the word for a bye (*bye*); the number keeps them apart.

**The judo words** (the keys that start `judo`, added in 0.7.0) were read by the same French and Japanese reviewers on 2026-10-20; the Spanish and German were not read by a native speaker and need one. The scoreboard words (*Osaekomi*, *Shido*, *Mat {n}*, *Contest {n}*, the coach line and the title, added in 0.8.0) were read by the same reviewers on 2026-10-20: French keeps *Tapis* for the mat and *Combat* for the contest (judo-specific items say *combat*, generic bracket items *match*) and *Entraîneur* for the coach, and the Japanese osaekomi is *抑え込み* (the Kodokan's 抑), not 押さえ込み; the Spanish and German were not read by a native speaker. The titles of the contest card and the mat queue board (added in 0.9.0) were read by the same reviewers: French *Présentation d’un combat de judo* (not *fiche*, which is an administrative record) and *Prochains combats par tapis*; Japanese *柔道の対戦カード* and *各試合場の次の試合*; the Spanish and German were not read by a native speaker. The judo terms (*ippon*, *waza-ari*, *yuko*, *shido*, *hansoku-make*, *fusen-gachi*, *kiken-gachi*, *golden score*) are kept as the international judo vocabulary in French, Spanish and German. French, the reviewer's changes: a no-break space before the colon and before *kg*. Left as they are, for a French judo reader to settle: *décision* for a win on the technical scores (*aux points* is the alternative) and *{n} shido* with no plural. Japanese, the reviewer's changes: *合わせ技一本* for waza-ari-awasete-ippon, no space in *指導{a}–{b}*, and the weight class written the Japanese way, *男子66kg級* and *女子78kg超級* (the sign is dropped, *judoWeightOver* is for a class over a weight). Left as they are: the one-character marks *一*, *技* and *有* (from memory of Japanese scoreboards; a native judo reader should confirm them), *優勢勝ち* for a decision, *反則勝ち* for the winner by the other's hansoku-make, and *銅メダル決定戦* for the bronze medal contest (*3位決定戦* is the domestic word).

**Simplified Chinese and Korean** (added in 1.1.0) follow their Wikipedia articles for the football rounds: Chinese *三十二强*, *十六强*, *四分之一决赛*, *半决赛*, *决赛*, *三、四名决赛*, *加时赛*, *点球大战* and *重赛*; Korean *32강*, *16강*, *8강*, *준결승* and *결승* (the articles add *전*, "match", to each heading: a round's label drops it), *3위 결정전*, *연장전*, *승부차기* and *재경기*. The leagues' rounds use the names Chinese and Korean sports media give them: Chinese *斯坦利杯决赛*, *NBA总决赛*, *MLS杯*, *世界大赛*, *超级碗*, *格雷杯*, *外卡*, with *分区* for a conference of the NBA and NHL and for the NFL's divisional round, *赛区* for a division, *联合会冠军赛* for the NFL's conference championship and *分区系列赛* and *联盟冠军系列赛* for MLB's series; Korean writes the leagues' terms in Hangul as they sound (*컨퍼런스*, *디비전*, *와일드카드*, *스탠리 컵 파이널*, *NBA 파이널*, *월드 시리즈*, *슈퍼볼*, *그레이컵*). The judo terms are each language's own: Chinese *一本*, *技有*, *有效*, *指导*, *压技*, *黄金得分*, *复活赛*, *铜牌赛*; Korean *한판*, *절반*, *유효*, *지도*, *누르기*, *골든스코어*, *패자부활전*, *동메달 결정전*, *청* and *백* for the two sides, *초과급* for a class over a weight; a two-legged aggregate is *합산*. The one-letter marks on a scoreboard stay the IJF's *I*, *W*, *Y* in both. Neither language has been read by a native speaker, and these are the least sure: Chinese *犯规胜* for a win by the other's hansoku-make, *合技一本* for waza-ari awasete ippon, *压技* for osaekomi (*压制* is the other choice), *{n}号场地* for a mat and *分区* against *赛区* for the North American leagues; Korean *부전승* for a bye (Korean has one word for a bye and for a win without a game; the walkover is written *기권승*, a win by the other side's withdrawal), *매트 {n}* for a mat, *잠정 챔피언* for an interim champion and the particle-free sentences (*{team} 승리 ({score})*), written so that no Korean particle has to agree with a name it cannot see.

**Traditional Chinese** (`zh-Hant`) is written for Taiwan's readers, not converted character by character from the Simplified words: the two differ in wording as well as in script. The football terms follow the Chinese Wikipedia articles in their zh-tw variant: *三十二強*, *十六強*, *季軍戰*, *延長賽* (the score lines write *加時*), *PK大戰* and *重賽*. Wikipedia calls the quarter-finals *半準決賽* and the semi-finals *準決賽*; the rounds are labelled *八強* and *四強* instead, as Taiwan's sports media write them, in a row with *十六強* and *三十二強*. The leagues' rounds follow Taiwan's usage: *史丹利盃*, *NBA總決賽*, *MLS盃*, *世界大賽*, *超級盃*, *格雷盃*, *外卡賽*, with *聯盟* for a conference of the NBA and NHL, *分區* for a division (and for MLB's division series), *聯會* for the NFL's conferences. Other words that differ from the Simplified table: *{n}戰{w}勝制* for a best-of series, *勝方* (not *胜者*), *對戰* for a pairing, *敗* and *和* for a loss and a draw, *淨勝球* for the goal difference, *正規時間* for regulation time, *分組賽* for the group stage, *暫定冠軍* for an interim champion, *獎牌* counted with *面* (*金牌3面*), *名* (not *位*) for a rank, *紀錄*, *資訊*, *計分板*, and in judo *敗部復活賽*, *銅牌戰*, *壓制*, *主審* and *副審*. Taiwanese typography puts no space between *PK* and *大戰*, as the article does. The words have not been read by a native speaker, and these are the least sure: *八強* and *四強* against the article's forms, *聯盟* against *分區* for the North American conferences, *壓制* for osaekomi, *犯規勝*, *合技一本*, *第{n}場地* for a mat, *附加賽* for the NBA play-in and *暫定* for the interim label.

## What stays the same in every language

- **Clubs and people** keep their names. A national team's name comes from `Intl.DisplayNames` by its ISO 3166 code (`countryName`), or from `Team.names`, or from a `teamName` function; the demo writes by hand only the two states that no longer exist (Czechoslovakia, the Dutch East Indies), after the form each language's Wikipedia gives, and the home nations are in `src/locales.ts`.
- **A team's short name** (`NED`, `ARG`) is the FIFA code in every language.
- **The league's own name** (Stanley Cup, Grey Cup, Super Bowl, World Series) is as each language writes it: *Finale de la Coupe Stanley*, *Stanley-Cup-Finale*, *Coupe Grey*, *Série mondiale*, *スーパーボウル*, *Super Bowl*.
- **Numbers and dates** are written by `Intl` for the language (`voiceOf(...).number`, `.date`): *Dec 18, 2022*, *18 déc. 2022*, *2022/12/18*, *18 dic 2022*, *18.12.2022*, *2022年12月18日*, *2022. 12. 18.*
- **A title or a subtitle** (`title`, `subtitle`) is your text, not the package's: the demo gives each language's Wikipedia title of the World Cup for the World Cup examples (and the subtitle of the poster in each language), and a name that needs no translation (`NHL 2024`) for the leagues. Those strings are the demo's and were not read by a reviewer.
- **Capitals** follow the language's rules (`toLocaleUpperCase`), and Japanese, Chinese and Korean are never upper-cased.
- **Trophy emblems** (`emblems`, `trophy: "trophy:hockey-cup"`) add no word to the languages: an emblem is a picture, and its own `<title>` (English, and Japanese in its package) is left out of the drawing, whose description already names the champion in the bracket's language. The demo's new controls ("Trophy", "Metal", "Line", "Colour") are English like the rest of the playground's controls; none of them was translated or read by a reviewer, so French, Japanese, Spanish and German have nothing new to review for this feature.

## Every round name

The English name is the key (a round the table does not name keeps its English name, or, for `Round of N`, the language's `roundOf` phrase).

| English | French | Japanese | Spanish | German | Simplified Chinese | Traditional Chinese | Korean |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Round of 32 | `Seizièmes de finale` | `ラウンド32` | `Dieciseisavos de final` | `Sechzehntelfinale` | `三十二强` | `三十二強` | `32강` |
| Round of 16 | `Huitièmes de finale` | `ラウンド16` | `Octavos de final` | `Achtelfinale` | `十六强` | `十六強` | `16강` |
| Round Robin | `Tournoi à la ronde` | `総当たり戦` | `Todos contra todos` | `Jeder gegen jeden` | `循环赛` | `循環賽` | `리그전` |
| Quarter-finals | `Quarts de finale` | `準々決勝` | `Cuartos de final` | `Viertelfinale` | `四分之一决赛` | `八強` | `8강` |
| Quarterfinals | `Quarts de finale` | `準々決勝` | `Cuartos de final` | `Viertelfinale` | `四分之一决赛` | `八強` | `8강` |
| Semi-finals | `Demi-finales` | `準決勝` | `Semifinales` | `Halbfinale` | `半决赛` | `四強` | `준결승` |
| Semifinals | `Demi-finales` | `準決勝` | `Semifinales` | `Halbfinale` | `半决赛` | `四強` | `준결승` |
| Final | `Finale` | `決勝` | `Final` | `Finale` | `决赛` | `決賽` | `결승` |
| Preliminary Round | `Tour préliminaire` | `予選ラウンド` | `Ronda preliminar` | `Vorrunde` | `预赛` | `預賽` | `예선 라운드` |
| Qualifying Round | `Tour de qualification` | `予選ラウンド` | `Ronda de clasificación` | `Qualifikationsrunde` | `资格赛` | `資格賽` | `예선 라운드` |
| First Round | `Premier tour` | `1回戦` | `Primera ronda` | `Erste Runde` | `第一轮` | `第一輪` | `1라운드` |
| Second Round | `Deuxième tour` | `2回戦` | `Segunda ronda` | `Zweite Runde` | `第二轮` | `第二輪` | `2라운드` |
| Division Semifinals | `Demi-finales de division` | `ディビジョン準決勝` | `Semifinales de división` | `Division-Halbfinale` | `赛区半决赛` | `分區四強賽` | `디비전 준결승` |
| Division Finals | `Finales de division` | `ディビジョン決勝` | `Finales de división` | `Division-Finale` | `赛区决赛` | `分區決賽` | `디비전 결승` |
| Conference Quarterfinals | `Quarts de finale de conférence` | `カンファレンス準々決勝` | `Cuartos de final de conferencia` | `Conference-Viertelfinale` | `分区四分之一决赛` | `聯盟八強賽` | `컨퍼런스 8강` |
| Conference Semifinals | `Demi-finales de conférence` | `カンファレンス準決勝` | `Semifinales de conferencia` | `Conference-Halbfinale` | `分区半决赛` | `聯盟四強賽` | `컨퍼런스 준결승` |
| Conference Finals | `Finales de conférence` | `カンファレンス決勝` | `Finales de conferencia` | `Conference-Finale` | `分区决赛` | `聯盟決賽` | `컨퍼런스 결승` |
| Stanley Cup Semifinals | `Demi-finales de la Coupe Stanley` | `スタンレー・カップ準決勝` | `Semifinales de la Stanley Cup` | `Stanley-Cup-Halbfinale` | `斯坦利杯半决赛` | `史丹利盃四強賽` | `스탠리 컵 준결승` |
| Stanley Cup Final | `Finale de la Coupe Stanley` | `スタンレー・カップ・ファイナル` | `Final de la Stanley Cup` | `Stanley-Cup-Finale` | `斯坦利杯决赛` | `史丹利盃總決賽` | `스탠리 컵 파이널` |
| NBA Finals | `Finale de la NBA` | `NBAファイナル` | `Finales de la NBA` | `NBA-Finale` | `NBA总决赛` | `NBA總決賽` | `NBA 파이널` |
| Wild Card Game | `Match de wild card` | `ワイルドカードゲーム` | `Juego de comodín` | `Wild-Card-Spiel` | `外卡赛` | `外卡賽` | `와일드카드 게임` |
| Wild Card Series | `Série de wild card` | `ワイルドカードシリーズ` | `Serie de comodín` | `Wild-Card-Serie` | `外卡系列赛` | `外卡系列賽` | `와일드카드 시리즈` |
| Division Series | `Série de division` | `ディビジョンシリーズ` | `Serie divisional` | `Division Series` | `分区系列赛` | `分區系列賽` | `디비전 시리즈` |
| League Championship Series | `Série de championnat` | `リーグチャンピオンシップシリーズ` | `Serie de Campeonato de Liga` | `League Championship Series` | `联盟冠军系列赛` | `聯盟冠軍系列賽` | `리그 챔피언십 시리즈` |
| World Series | `Série mondiale` | `ワールドシリーズ` | `Serie Mundial` | `World Series` | `世界大赛` | `世界大賽` | `월드 시리즈` |
| Wild Card Round | `Tour de wild card` | `ワイルドカードラウンド` | `Ronda de comodín` | `Wild-Card-Runde` | `外卡赛` | `外卡賽` | `와일드카드 라운드` |
| Knockout Round | `Tour à élimination directe` | `ノックアウトラウンド` | `Ronda eliminatoria` | `K.-o.-Runde` | `淘汰赛` | `淘汰賽` | `녹아웃 라운드` |
| Round One | `Premier tour` | `1回戦` | `Primera ronda` | `Erste Runde` | `第一轮` | `第一輪` | `1라운드` |
| MLS Cup | `Coupe MLS` | `MLSカップ` | `Copa MLS` | `MLS Cup` | `MLS杯` | `MLS盃` | `MLS컵` |
| Wild Card | `Wild card` | `ワイルドカード・プレーオフ` | `Comodín` | `Wild-Card-Runde` | `外卡赛` | `外卡賽` | `와일드카드 라운드` |
| Divisional | `Ronde divisionnaire` | `ディビジョナル・プレーオフ` | `Ronda divisional` | `Divisional Round` | `分区赛` | `分區賽` | `디비저널 라운드` |
| Divisional Playoffs | `Ronde divisionnaire` | `ディビジョナル・プレーオフ` | `Ronda divisional` | `Divisional Round` | `分区赛` | `分區賽` | `디비저널 라운드` |
| NFL Playoff Game | `Match éliminatoire de la NFL` | `NFLプレーオフゲーム` | `Partido de desempate de la NFL` | `NFL-Entscheidungsspiel` | `NFL加赛` | `NFL加賽` | `NFL 플레이오프 경기` |
| Conference Playoffs | `Barrages de conférence` | `カンファレンス・プレーオフ` | `Desempates de conferencia` | `Conference-Entscheidungsspiele` | `联合会加赛` | `聯會加賽` | `컨퍼런스 타이브레이크 경기` |
| Conference Championship | `Finale de conférence` | `カンファレンス・チャンピオンシップ` | `Campeonato de conferencia` | `Conference Championship` | `联合会冠军赛` | `聯會冠軍賽` | `컨퍼런스 챔피언십` |
| Conference Championships | `Finales de conférence` | `カンファレンス・チャンピオンシップ` | `Campeonatos de conferencia` | `Conference Championships` | `联合会冠军赛` | `聯會冠軍賽` | `컨퍼런스 챔피언십` |
| NFL Championship | `Championnat de la NFL` | `NFLチャンピオンシップ` | `Campeonato de la NFL` | `NFL-Meisterschaft` | `NFL冠军赛` | `NFL冠軍賽` | `NFL 챔피언십` |
| Super Bowl | `Super Bowl` | `スーパーボウル` | `Super Bowl` | `Super Bowl` | `超级碗` | `超級盃` | `슈퍼볼` |
| Division Semi-Final | `Demi-finale de division` | `ディビジョン準決勝` | `Semifinal de división` | `Division-Halbfinale` | `赛区半决赛` | `分區四強賽` | `디비전 준결승` |
| Division Final | `Finale de division` | `ディビジョン決勝` | `Final de división` | `Division-Finale` | `赛区决赛` | `分區決賽` | `디비전 결승` |
| Grey Cup | `Coupe Grey` | `グレイ・カップ` | `Grey Cup` | `Grey Cup` | `格雷杯` | `格雷盃` | `그레이컵` |

## Every word

| | English | French | Japanese | Spanish | German | Simplified Chinese | Traditional Chinese | Korean |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `tbd` | `TBD` | `À déterminer` | `未定` | `Por definir` | `offen` | `待定` | `待定` | `미정` |
| `bye` | `bye` | `exempt` | `シード` | `exento` | `Freilos` | `轮空` | `輪空` | `부전승` |
| `walkover` | `walkover` | `forfait` | `不戦勝` | `incomparecencia` | `kampflos` | `不战而胜` | `不戰而勝` | `기권승` |
| `champion` | `Champion` | `Champion` | `優勝` | `Campeón` | `Turniersieger` | `冠军` | `冠軍` | `우승` |
| `thirdPlace` | `Third place` | `Match pour la troisième place` | `3位決定戦` | `Partido por el tercer puesto` | `Spiel um Platz 3` | `三、四名决赛` | `季軍戰` | `3위 결정전` |
| `other` | `Other ties` | `Autres rencontres` | `その他の対戦` | `Otros partidos` | `Weitere Begegnungen` | `其他对阵` | `其他對戰` | `기타 대진` |
| `aet` | `a.e.t.` | `a.p.` | `延長` | `prórroga` | `n. V.` | `加时` | `延長賽` | `연장` |
| `pens` | `pens` | `t.a.b.` | `PK戦` | `penales` | `i. E.` | `点球` | `PK大戰` | `승부차기` |
| `aggregate` | `agg.` | `cumulé` | `合計` | `global` | `ges.` | `总比分` | `總比分` | `합산` |
| `replay` | `replay` | `match rejoué` | `再試合` | `desempate` | `Wiederholungsspiel` | `重赛` | `重賽` | `재경기` |
| `aetLong` | `after extra time` | `après prolongation` | `延長戦` | `tras la prórroga` | `nach Verlängerung` | `加时赛后` | `延長賽後` | `연장전 끝에` |
| `pensScore` | `{a}–{b} on penalties` | `{a}–{b} aux tirs au but` | `PK戦 {a}–{b}` | `{a}–{b} en los penales` | `{a}:{b} im Elfmeterschießen` | `点球大战 {a}–{b}` | `PK大戰 {a}–{b}` | `승부차기 {a}–{b}` |
| `aggregateLong` | `on aggregate` | `au cumul` | `合計スコア` | `en el global` | `im Gesamtergebnis` | `总比分` | `總比分` | `합산 스코어` |
| `inGames` | `in {n}` | `en {n}` | `{n}戦` | `en {n}` | `in {n}` | `{n}场` | `{n}場` | `{n}경기` |
| `bestOf` | `best of {n}` | `au meilleur des {n}` | `{n}戦{w}勝制` | `al mejor de {n}` | `Best of {n}` | `{n}场{w}胜制` | `{n}戰{w}勝制` | `{n}전 {w}선승제` |
| `round` | `Round {n}` | `Tour {n}` | `第{n}ラウンド` | `Ronda {n}` | `Runde {n}` | `第{n}轮` | `第{n}輪` | `{n}라운드` |
| `roundOf` | `Round of {n}` | `Tour à {n} équipes` | `ラウンド{n}` | `Ronda de {n}` | `Runde der letzten {n}` | `{n}强` | `{n}強` | `{n}강` |
| `tieVs` | `{a} v {b}` | `{a} contre {b}` | `{a} 対 {b}` | `{a} vs. {b}` | `{a} gegen {b}` | `{a} 对 {b}` | `{a} 對 {b}` | `{a} 대 {b}` |
| `tieScore` | `{a} {sa}, {b} {sb}` | `{a} {sa}, {b} {sb}` | `{a} {sa}–{sb} {b}` | `{a} {sa}, {b} {sb}` | `{a} {sa}, {b} {sb}` | `{a} {sa}–{sb} {b}` | `{a} {sa}–{sb} {b}` | `{a} {sa}–{sb} {b}` |
| `scoreText` | `{a}–{b}` | `{a}–{b}` | `{a}–{b}` | `{a}–{b}` | `{a}:{b}` | `{a}–{b}` | `{a}–{b}` | `{a}–{b}` |
| `pictureWins` | `{team} wins {score}` | `{team} gagne {score}` | `{team}が{score}で勝利` | `{team} gana {score}` | `{team} gewinnt {score}` | `{team}以{score}获胜` | `{team}以{score}獲勝` | `{team} 승리 ({score})` |
| `winnerIs` | `Winner: {name}` | `Vainqueur␣: {name}` | `勝者：{name}` | `Ganador: {name}` | `Sieger: {name}` | `胜者：{name}` | `勝方：{name}` | `승자: {name}` |
| `championIs` | `Champion: {name}` | `Champion␣: {name}` | `優勝：{name}` | `Campeón: {name}` | `Turniersieger: {name}` | `冠军：{name}` | `冠軍：{name}` | `우승: {name}` |
| `finalLine` | `{round}: {tie}` | `{round}␣: {tie}` | `{round}：{tie}` | `{round}: {tie}` | `{round}: {tie}` | `{round}：{tie}` | `{round}：{tie}` | `{round}: {tie}` |
| `summary` | `{n} teams, {r} rounds` | `{n} équipes, {r} tours` | `{n}チーム、{r}ラウンド` | `{n} equipos, {r} rondas` | `{n} Teams, {r} Runden` | `{n}支队伍，{r}轮` | `{n}支隊伍，{r}輪` | `{n}개 팀, {r}라운드` |
| `summaryOne` | `{n} teams, 1 round` | `{n} équipes, 1 tour` | `{n}チーム、1ラウンド` | `{n} equipos, 1 ronda` | `{n} Teams, 1 Runde` | `{n}支队伍，1轮` | `{n}支隊伍，1輪` | `{n}개 팀, 1라운드` |
| `sep` | `. ` | `. ` | `。` | `. ` | `. ` | `。` | `。` | `. ` |
| `end` | `.` | `.` | `。` | `.` | `.` | `。` | `。` | `.` |
| `note` | ` ({notes})` | ` ({notes})` | `（{notes}）` | ` ({notes})` | ` ({notes})` | `（{notes}）` | `（{notes}）` | ` ({notes})` |
| `noteJoin` | `, ` | `, ` | `、` | `, ` | `, ` | `，` | `，` | `, ` |
| `columnRound` | `Round` | `Tour` | `ラウンド` | `Ronda` | `Runde` | `轮次` | `輪次` | `라운드` |
| `columnTie` | `Tie` | `Rencontre` | `対戦` | `Partido` | `Begegnung` | `对阵` | `對戰` | `대진` |
| `columnNote` | `Note` | `Note` | `備考` | `Nota` | `Hinweis` | `备注` | `備註` | `비고` |
| `columnDate` | `Date` | `Date` | `日付` | `Fecha` | `Datum` | `日期` | `日期` | `날짜` |
| `title` | `Knockout bracket` | `Tableau à élimination directe` | `トーナメント表` | `Cuadro de eliminatorias` | `Turnierbaum` | `淘汰赛对阵图` | `淘汰賽對戰表` | `토너먼트 대진표` |
| `roadTitle` | `Road to the final` | `Parcours vers la finale` | `決勝への道` | `El camino a la final` | `Der Weg ins Finale` | `决赛之路` | `決賽之路` | `결승까지의 여정` |
| `roadVs` | `v` | `vs` | `対` | `vs.` | `vs.` | `对` | `對` | `대` |
| `roadGroup` | `Group stage` | `Phase de groupes` | `グループステージ` | `Fase de grupos` | `Gruppenphase` | `小组赛` | `分組賽` | `조별 리그` |
| `roadFt` | `FT` | `t.r.` | `規定時間` | `T. reg.` | `reg. Zeit` | `常规时间` | `正規時間` | `정규 시간` |
| `roadAet` | `AET` | `a.p.` | `延長` | `Prórroga` | `n. V.` | `加时` | `延長賽` | `연장` |
| `roadPens` | `{a}–{b} pens` | `{a}–{b}␣t.a.b.` | `PK戦 {a}–{b}` | `{a}–{b} en los penales` | `{a}:{b} i. E.` | `点球 {a}–{b}` | `PK大戰 {a}–{b}` | `승부차기 {a}–{b}` |
| `roadWon` | `Won` | `Victoire` | `勝ち` | `Ganó` | `Sieg` | `胜` | `勝` | `승` |
| `roadLost` | `Lost` | `Défaite` | `負け` | `Perdió` | `Niederlage` | `负` | `敗` | `패` |
| `roadDrew` | `Drew` | `Nul` | `引き分け` | `Empató` | `Remis` | `平` | `和` | `무` |
| `roadQuarterFinal` | `Quarter-final` | `Quart de finale` | `準々決勝` | `Cuartos de final` | `Viertelfinale` | `四分之一决赛` | `八強` | `8강` |
| `roadSemiFinal` | `Semi-final` | `Demi-finale` | `準決勝` | `Semifinal` | `Halbfinale` | `半决赛` | `四強` | `준결승` |
| `roadTableTeam` | `Team` | `Équipe` | `チーム` | `Equipo` | `Team` | `队伍` | `隊伍` | `팀` |
| `roadTableOpponent` | `Opponent` | `Adversaire` | `対戦相手` | `Rival` | `Gegner` | `对手` | `對手` | `상대` |
| `roadTableScore` | `Score` | `Score` | `スコア` | `Marcador` | `Ergebnis` | `比分` | `比分` | `스코어` |
| `roadTableDecided` | `Decided` | `Décidé en` | `決着` | `Decidido en` | `Entschieden` | `决胜方式` | `勝負方式` | `승부 결정` |
| `roadTableResult` | `Result` | `Résultat` | `結果` | `Resultado` | `Ausgang` | `结果` | `結果` | `결과` |
| `roadCaption` | `{a} and {b}: every match on the way to the final. Scores are written with the team in the first column first.` | `{a} et {b}␣: tous les matchs jusqu’à la finale. Chaque score commence par celui de l’équipe de la première colonne.` | `{a}と{b}：決勝までの全試合。スコアは「チーム」列のチームの得点を先に書いています。` | `{a} y {b}: todos los partidos hasta la final. Los marcadores empiezan por el equipo de la primera columna.` | `{a} und {b}: alle Spiele auf dem Weg ins Finale. Die Ergebnisse beginnen mit dem Team der ersten Spalte.` | `{a}和{b}：进入决赛前的每一场比赛。比分先写第一列队伍的得分。` | `{a}和{b}：晉級決賽前的每一場比賽。比分先寫第一欄隊伍的得分。` | `{a}, {b}: 결승까지 치른 모든 경기. 스코어는 첫 번째 열에 있는 팀의 득점을 먼저 적었습니다.` |
| `roadName` | `{a} and {b}: {title}` | `{a} et {b}␣: {title}` | `{a}と{b}：{title}` | `{a} y {b}: {title}` | `{a} und {b}: {title}` | `{a}和{b}：{title}` | `{a}和{b}：{title}` | `{a}, {b}: {title}` |
| `roadSummary` | `Matches played before the final: {a} ({an}) and {b} ({bn}).` | `Matchs joués avant la finale␣: {a} ({an}) et {b} ({bn}).` | `{a}は決勝までに{an}試合、{b}は{bn}試合を戦いました。` | `Partidos jugados hasta la final: {a} ({an}) y {b} ({bn}).` | `Spiele bis zum Finale: {a} ({an}) und {b} ({bn}).` | `决赛前的比赛场数：{a}（{an}）和{b}（{bn}）。` | `決賽前的出賽場數：{a}（{an}）和{b}（{bn}）。` | `결승 전까지 치른 경기: {a} ({an}), {b} ({bn}).` |
| `roadFinal` | `The final: {a} {score} {b} ({how}).` | `La finale␣: {a} {score} {b} ({how}).` | `決勝は{a} {score} {b}（{how}）でした。` | `La final: {a} {score} {b} ({how}).` | `Das Finale: {a} {score} {b} ({how}).` | `决赛：{a} {score} {b}（{how}）。` | `決賽：{a} {score} {b}（{how}）。` | `결승: {a} {score} {b} ({how}).` |
| `roadChampion` | `{name} won the final.` | `{name} a remporté la finale.` | `{name}が優勝しました。` | `{name} ganó la final.` | `{name} gewann das Finale.` | `{name}赢得了决赛。` | `{name}贏得決賽。` | `결승 승자: {name}.` |
| `roadToPlay` | `The final is still to be played.` | `La finale reste à jouer.` | `決勝はまだ行われていません。` | `La final aún no se ha jugado.` | `Das Finale steht noch aus.` | `决赛尚未进行。` | `決賽尚未舉行。` | `결승은 아직 치러지지 않았습니다.` |
| `vs` | `vs` | `vs` | `対` | `vs.` | `vs.` | `对` | `對` | `vs` |
| `at` | `AT` | `À` | `@` | `EN` | `BEI` | `@` | `@` | `@` |
| `groupName` | `Group {n}` | `Groupe {n}` | `グループ{n}` | `Grupo {n}` | `Gruppe {n}` | `{n}组` | `{n}組` | `{n}조` |
| `colPlayed` | `P` | `PJ` | `試合` | `PJ` | `Sp` | `场` | `賽` | `경기` |
| `colWon` | `W` | `V` | `勝` | `G` | `S` | `胜` | `勝` | `승` |
| `colDrawn` | `D` | `N` | `分` | `E` | `U` | `平` | `和` | `무` |
| `colLost` | `L` | `D` | `敗` | `P` | `N` | `负` | `敗` | `패` |
| `colDiff` | `GD` | `+/-` | `得失差` | `DG` | `Diff.` | `净胜球` | `淨勝球` | `득실차` |
| `colPoints` | `Pts` | `Pts` | `勝点` | `Pts` | `Pkt` | `积分` | `積分` | `승점` |
| `playIn` | `Play-in` | `Play-in` | `プレイイン` | `Play-in` | `Play-in` | `附加赛` | `附加賽` | `플레이인` |
| `playInWinner` | `Winner {a}/{b}` | `Gagnant {a}/{b}` | `{a}/{b}の勝者` | `Ganador {a}/{b}` | `Sieger {a}/{b}` | `{a}/{b}胜者` | `{a}/{b}勝方` | `{a}/{b} 승자` |
| `playInLoser` | `Loser {a}/{b}` | `Perdant {a}/{b}` | `{a}/{b}の敗者` | `Perdedor {a}/{b}` | `Verlierer {a}/{b}` | `{a}/{b}负者` | `{a}/{b}敗方` | `{a}/{b} 패자` |
| `seedSlot` | `Seed {n}` | `N°␣{n}` | `第{n}シード` | `Puesto {n}` | `Platz {n}` | `{n}号种子` | `{n}號種子` | `{n}번 시드` |
| `winnerOf` | `Winner of {name}` | `Gagnant du match {name}` | `{name}の勝者` | `Ganador de {name}` | `Sieger von {name}` | `{name}胜者` | `{name}勝方` | `{name} 승자` |
| `loserOf` | `Loser of {name}` | `Perdant du match {name}` | `{name}の敗者` | `Perdedor de {name}` | `Verlierer von {name}` | `{name}负者` | `{name}敗方` | `{name} 패자` |
| `judoIppon` | `I` | `I` | `一` | `I` | `I` | `I` | `I` | `I` |
| `judoWazaAri` | `W` | `W` | `技` | `W` | `W` | `W` | `W` | `W` |
| `judoYuko` | `Y` | `Y` | `有` | `Y` | `Y` | `Y` | `Y` | `Y` |
| `judoIpponLong` | `ippon` | `ippon` | `一本` | `ippon` | `Ippon` | `一本` | `一本` | `한판` |
| `judoWazaAriLong` | `waza-ari` | `waza-ari` | `技あり` | `waza-ari` | `Waza-ari` | `技有` | `技有` | `절반` |
| `judoYukoLong` | `yuko` | `yuko` | `有効` | `yuko` | `Yuko` | `有效` | `有效` | `유효` |
| `judoMethodIppon` | `ippon` | `ippon` | `一本` | `ippon` | `Ippon` | `一本` | `一本` | `한판` |
| `judoMethodAwasete` | `waza-ari awasete ippon` | `waza-ari awasete ippon` | `合わせ技一本` | `waza-ari awasete ippon` | `Waza-ari awasete Ippon` | `合技一本` | `合技一本` | `절반 합쳐 한판` |
| `judoMethodScore` | `decision` | `décision` | `優勢勝ち` | `decisión` | `Punktsieg` | `优势胜` | `優勢勝` | `우세승` |
| `judoMethodHansoku` | `hansoku-make` | `hansoku-make` | `反則勝ち` | `hansoku-make` | `Hansoku-make` | `犯规胜` | `犯規勝` | `반칙승` |
| `judoMethodFusen` | `fusen-gachi` | `fusen-gachi` | `不戦勝` | `fusen-gachi` | `Fusen-gachi` | `不战而胜` | `不戰而勝` | `부전승` |
| `judoMethodKiken` | `kiken-gachi` | `kiken-gachi` | `棄権勝ち` | `kiken-gachi` | `Kiken-gachi` | `弃权胜` | `棄權勝` | `기권승` |
| `judoGolden` | `GS` | `GS` | `GS` | `GS` | `GS` | `GS` | `GS` | `GS` |
| `judoGoldenLong` | `golden score` | `golden score` | `ゴールデンスコア` | `golden score` | `Golden Score` | `黄金得分` | `黃金得分` | `골든스코어` |
| `judoTime` | `{t}` | `{t}` | `{t}` | `{t}` | `{t}` | `{t}` | `{t}` | `{t}` |
| `judoShidoOf` | `{name}: {n} shido` | `{name}␣: {n}␣shido` | `{name}：指導{n}` | `{name}: {n} shido` | `{name}: {n} Shido` | `{name}：指导{n}次` | `{name}：指導{n}次` | `{name}: 지도 {n}` |
| `judoShidoShort` | `shido {a}–{b}` | `shido {a}–{b}` | `指導{a}–{b}` | `shido {a}–{b}` | `Shido {a}–{b}` | `指导 {a}–{b}` | `指導 {a}–{b}` | `지도 {a}–{b}` |
| `judoRepechage` | `Repechage` | `Repêchage` | `敗者復活戦` | `Repesca` | `Hoffnungsrunde` | `复活赛` | `敗部復活賽` | `패자부활전` |
| `judoBronze` | `Bronze medal contest` | `Combat pour la médaille de bronze` | `銅メダル決定戦` | `Combate por la medalla de bronce` | `Kampf um Bronze` | `铜牌赛` | `銅牌戰` | `동메달 결정전` |
| `judoRepechageBronze` | `Repechage and bronze medal contests` | `Repêchages et combats pour la médaille de bronze` | `敗者復活戦と銅メダル決定戦` | `Repesca y combates por la medalla de bronce` | `Hoffnungsrunde und Kämpfe um Bronze` | `复活赛和铜牌赛` | `敗部復活賽與銅牌戰` | `패자부활전과 동메달 결정전` |
| `judoWhite` | `white` | `blanc` | `白` | `blanco` | `weiß` | `白方` | `白方` | `백` |
| `judoBlue` | `blue` | `bleu` | `青` | `azul` | `blau` | `蓝方` | `藍方` | `청` |
| `judoWeightClass` | `{sex} -{w} kg` | `{sex} -{w}␣kg` | `{sex}{w}kg級` | `{sex} -{w} kg` | `{sex} -{w} kg` | `{sex}{w}公斤级` | `{sex}{w}公斤級` | `{sex} {w}kg급` |
| `judoWeightOver` | `{sex} +{w} kg` | `{sex} +{w}␣kg` | `{sex}{w}kg超級` | `{sex} +{w} kg` | `{sex} +{w} kg` | `{sex}{w}公斤以上级` | `{sex}{w}公斤以上級` | `{sex} {w}kg 초과급` |
| `judoMen` | `Men` | `Hommes` | `男子` | `Hombres` | `Herren` | `男子` | `男子` | `남자` |
| `judoWomen` | `Women` | `Femmes` | `女子` | `Mujeres` | `Damen` | `女子` | `女子` | `여자` |
| `judoOsaekomi` | `Osaekomi` | `Osaekomi` | `抑え込み` | `Osaekomi` | `Osaekomi` | `压技` | `壓制` | `누르기` |
| `judoShido` | `Shido` | `Shido` | `指導` | `Shido` | `Shido` | `指导` | `指導` | `지도` |
| `judoMat` | `Mat {n}` | `Tapis {n}` | `第{n}試合場` | `Tatami {n}` | `Matte {n}` | `{n}号场地` | `第{n}場地` | `매트 {n}` |
| `judoContest` | `Contest {n}` | `Combat {n}` | `試合 {n}` | `Combate {n}` | `Kampf {n}` | `第{n}场` | `第{n}場` | `경기 {n}` |
| `judoCoach` | `Coach: {name}` | `Entraîneur␣: {name}` | `コーチ：{name}` | `Entrenador: {name}` | `Trainer: {name}` | `教练：{name}` | `教練：{name}` | `코치: {name}` |
| `judoBoardTitle` | `Judo contest scoreboard` | `Tableau d’affichage d’un combat de judo` | `柔道試合のスコアボード` | `Marcador de un combate de judo` | `Anzeigetafel eines Judokampfes` | `柔道比赛记分牌` | `柔道比賽計分板` | `유도 경기 점수판` |
| `judoCardTitle` | `Judo contest card` | `Présentation d’un combat de judo` | `柔道の対戦カード` | `Ficha de un combate de judo` | `Kampfkarte eines Judokampfes` | `柔道对阵信息` | `柔道對戰資訊` | `유도 대진 카드` |
| `judoQueueTitle` | `Judo mat queue` | `Prochains combats par tapis` | `各試合場の次の試合` | `Próximos combates por tatami` | `Nächste Kämpfe je Matte` | `各场地的下一场比赛` | `各場地的下一場比賽` | `매트별 다음 경기` |
| `rankTitle` | `Ranking` | `Classement` | `ランキング` | `Clasificación` | `Rangliste` | `排名` | `排名` | `랭킹` |
| `rankPoints` | `points` | `points` | `ポイント` | `puntos` | `Punkte` | `积分` | `積分` | `포인트` |
| `rankPointsShort` | `pts` | `pts` | `pt` | `pts` | `Pkt.` | `分` | `分` | `pt` |
| `rankChampion` | `C` | `C` | `王者` | `C` | `C` | `冠军` | `冠軍` | `챔피언` |
| `rankChampionLong` | `Champion` | `Champion` | `王者` | `Campeón` | `Champion` | `冠军` | `冠軍` | `챔피언` |
| `rankInterim` | `IC` | `CI` | `暫定` | `CI` | `IC` | `临时` | `暫定` | `잠정` |
| `rankInterimLong` | `Interim champion` | `Champion intérimaire` | `暫定王者` | `Campeón interino` | `Interimschampion` | `临时冠军` | `暫定冠軍` | `잠정 챔피언` |
| `rankNew` | `NR` | `Nouv.` | `NEW` | `NUEVO` | `NEU` | `新` | `新` | `NEW` |
| `rankNewLong` | `newly ranked` | `nouvelle entrée au classement` | `新規ランクイン` | `nuevo en la clasificación` | `neu in der Rangliste` | `新上榜` | `新上榜` | `신규 진입` |
| `rankUp` | `up {n}` | `en hausse de {n}` | `{n}ランク上昇` | `sube {n}` | `{n} Plätze höher` | `上升{n}位` | `上升{n}名` | `{n}계단 상승` |
| `rankDown` | `down {n}` | `en baisse de {n}` | `{n}ランク下降` | `baja {n}` | `{n} Plätze tiefer` | `下降{n}位` | `下降{n}名` | `{n}계단 하락` |
| `rankSame` | `unchanged` | `rang inchangé` | `変動なし` | `sin cambios` | `unverändert` | `不变` | `持平` | `변동 없음` |
| `rankRange` | `{a}–{b} of {n}` | `{a}–{b} sur {n}` | `{n}人中{a}–{b}位` | `{a}–{b} de {n}` | `{a}–{b} von {n}` | `第{a}–{b}名（共{n}人）` | `第{a}–{b}名（共{n}人）` | `{n}명 중 {a}–{b}위` |
| `rankNone` | `No ranked athletes yet` | `Aucun athlète classé pour l’instant` | `ランキング入りした選手はまだいません` | `Aún no hay deportistas clasificados` | `Noch keine platzierten Athleten` | `尚无上榜选手` | `尚無上榜選手` | `아직 랭킹에 든 선수가 없습니다` |
| `rankJoin` | `, ` | `, ` | `、` | `, ` | `, ` | `，` | `，` | `, ` |
| `rankNumberOnes` | `Number ones` | `Les numéros un` | `各階級の1位` | `Los números uno` | `Die Nummer Eins` | `各级别第一名` | `各級別第一名` | `체급별 1위` |
| `rankNumberOneIn` | `#1 in {category}` | `N°␣1 en {category}` | `{category} 1位` | `N.º 1 en {category}` | `Nr. 1 in {category}` | `{category}第一名` | `{category}第一名` | `{category} 1위` |
| `rankEntryTitle` | `Entry list` | `Liste des engagés` | `エントリーリスト` | `Lista de inscritos` | `Meldeliste` | `参赛名单` | `參賽名單` | `출전 선수 명단` |
| `rankColRanking` | `Ranking` | `Classement` | `ランキング` | `Clasificación` | `Rangliste` | `排名` | `排名` | `랭킹` |
| `rankUnranked` | `NR` | `NC` | `圏外` | `SC` | `o. R.` | `未上榜` | `未上榜` | `순위 밖` |
| `rankMatchTitle` | `Head to head` | `Face-à-face` | `直接対決` | `Cara a cara` | `Direkter Vergleich` | `交手记录` | `對戰紀錄` | `맞대결` |
| `rankMeetings` | `Previous meetings` | `Confrontations précédentes` | `過去の対戦` | `Enfrentamientos anteriores` | `Bisherige Duelle` | `以往交手` | `過往交手` | `지난 맞대결` |
| `rankNoMeetings` | `No previous meetings` | `Aucune confrontation précédente` | `過去の対戦はありません` | `Sin enfrentamientos anteriores` | `Noch keine Duelle` | `此前未曾交手` | `過往未曾交手` | `지난 맞대결 없음` |
| `rankMore` | `+{n} more` | `+{n} de plus` | `ほか{n}試合` | `+{n} más` | `+{n} weitere` | `另有{n}场` | `另有{n}場` | `외 {n}경기` |
| `medalTitle` | `Medal table` | `Tableau des médailles` | `メダル獲得表` | `Medallero` | `Medaillenspiegel` | `奖牌榜` | `獎牌榜` | `메달 순위` |
| `medalNone` | `No medals yet` | `Aucune médaille pour l’instant` | `まだメダルはありません` | `Aún no hay medallas` | `Noch keine Medaillen` | `尚无奖牌` | `尚無獎牌` | `아직 메달이 없습니다` |
| `medalGold` | `Gold` | `Or` | `金メダル` | `Oro` | `Gold` | `金牌` | `金牌` | `금메달` |
| `medalSilver` | `Silver` | `Argent` | `銀メダル` | `Plata` | `Silber` | `银牌` | `銀牌` | `은메달` |
| `medalBronze` | `Bronze` | `Bronze` | `銅メダル` | `Bronce` | `Bronze` | `铜牌` | `銅牌` | `동메달` |
| `medalGoldShort` | `G` | `O` | `金` | `O` | `G` | `金` | `金` | `금` |
| `medalSilverShort` | `S` | `A` | `銀` | `P` | `S` | `银` | `銀` | `은` |
| `medalBronzeShort` | `B` | `B` | `銅` | `B` | `B` | `铜` | `銅` | `동` |
| `medalTotal` | `Total` | `Total` | `合計` | `Total` | `Gesamt` | `总数` | `總計` | `합계` |
| `medalLine` | `{g} gold, {s} silver, {b} bronze, {t} total` | `{g} or, {s} argent, {b} bronze, {t} au total` | `金{g}、銀{s}、銅{b}、合計{t}` | `{g} oro, {s} plata, {b} bronce, {t} en total` | `{g} Gold, {s} Silber, {b} Bronze, {t} gesamt` | `金牌{g}枚、银牌{s}枚、铜牌{b}枚，共{t}枚` | `金牌{g}面、銀牌{s}面、銅牌{b}面，共{t}面` | `금 {g}, 은 {s}, 동 {b}, 합계 {t}` |
| `medalRank` | `{n}` | `{n}` | `{n}位` | `{n}` | `{n}` | `{n}` | `{n}` | `{n}위` |
| `rbResult` | `Result` | `Résultat` | `結果` | `Resultado` | `Ergebnis` | `结果` | `結果` | `결과` |
| `rbBoutPresentation` | `Bout presentation` | `Présentation du combat` | `試合紹介` | `Presentación del combate` | `Kampfvorstellung` | `比赛介绍` | `比賽介紹` | `경기 소개` |
| `rbBout` | `Bout: {n}` | `Combat␣: {n}` | `第{n}試合` | `Combate: {n}` | `Kampf: {n}` | `第{n}场` | `第{n}場` | `제{n}경기` |
| `rbOfficials` | `Referee and judges` | `Arbitre et juges` | `審判` | `Árbitro y jueces` | `Kampfrichter` | `裁判组` | `裁判組` | `심판진` |
| `rbReferee` | `Referee` | `Arbitre` | `主審` | `Árbitro` | `Mattenleiter` | `主裁判` | `主審` | `주심` |
| `rbJudge` | `Judge {n}` | `Juge {n}` | `副審{n}` | `Juez {n}` | `Punktrichter {n}` | `裁判{n}` | `副審{n}` | `부심 {n}` |

Holes in a phrase are filled in (`{n}`, `{a}`, `{b}`, `{sa}`, `{sb}`, `{w}`, `{name}`, `{round}`, `{tie}`, `{notes}`); `␣` stands for a no-break space (the French writes one before a colon).
