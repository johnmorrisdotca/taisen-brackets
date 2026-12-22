/**
 * Kinds of thing among the built-in playoff formats, layouts and backgrounds: a vocabulary of tags in the eight
 * languages, the tags of each layout and background, and a search over all three. A format carries its own `tags`.
 */
import { BACKGROUND_PRESETS, type BackgroundPresetName } from "./family-backgrounds.ts";
import { LEAGUES, playoffEras, type PlayoffFormat } from "./presets.ts";
import type { LayoutName } from "./types.ts";

/**
 * The id of a tag.
 *
 * @example
 * ```ts
 * import { findPresets, type TagId } from "@johnmorrisdotca/taisen-brackets/tags";
 *
 * const tag: TagId = "two-legs";
 * console.log(findPresets("", { tag }).length > 0); // true
 * ```
 */
export type TagId =
  | "knockout" | "series" | "single-game" | "two-legs" | "replay" | "bye" | "third-place-game" | "play-in" | "wild-card" | "group-stage" | "group-table"
  | "ice-hockey" | "basketball" | "baseball" | "american-football" | "canadian-football" | "soccer"
  | "layout" | "tree" | "list"
  | "background" | "sports-surface" | "court" | "field" | "rink" | "pattern" | "gradient" | "light-effect";

type TagLanguage = "en" | "fr" | "ja" | "es" | "de" | "zh-Hans" | "zh-Hant" | "ko";
const LANGUAGES: readonly TagLanguage[] = ["en", "fr", "ja", "es", "de", "zh-Hans", "zh-Hant", "ko"];

/**
 * One tag: its names and other search words by language, the Japanese reading and the broader tag.
 *
 * @example
 * ```ts
 * import { TAGS, type Tag } from "@johnmorrisdotca/taisen-brackets/tags";
 *
 * const rink: Tag = TAGS.find((tag) => tag.id === "rink")!;
 * console.log(rink.names.ja, rink.parent); // リンク sports-surface
 * ```
 */
export interface Tag {
  /** The id a record carries. */
  id: TagId;
  /** The broader tag, which every record with this one carries too. */
  parent?: TagId;
  /** The reading of the Japanese name, in hiragana. */
  reading: string;
  /** The name in each language. */
  names: Readonly<Record<TagLanguage, string>>;
  /** Other words a search finds it by. */
  search: Readonly<Record<TagLanguage, readonly string[]>>;
}

/** Each language's words: the name first, then other words. */
type Words = readonly [en: string, fr: string, ja: string, es: string, de: string, zh: string, hant: string, ko: string];

const define = (id: TagId, reading: string, words: Words, parent?: TagId): Tag => {
  const lists = words.map((text) => text.split("|"));
  return Object.freeze({
    id,
    ...(parent ? { parent } : {}),
    reading,
    names: Object.freeze(Object.fromEntries(LANGUAGES.map((lang, i) => [lang, lists[i]![0]!])) as Record<TagLanguage, string>),
    search: Object.freeze(Object.fromEntries(LANGUAGES.map((lang, i) => [lang, Object.freeze(lists[i]!.slice(1))])) as Record<TagLanguage, readonly string[]>),
  });
};

/**
 * The vocabulary.
 *
 * @example
 * ```ts
 * import { TAGS } from "@johnmorrisdotca/taisen-brackets/tags";
 *
 * console.log(TAGS.find((tag) => tag.id === "bye")?.names.fr); // "Exempt"
 * ```
 */
export const TAGS: readonly Tag[] = Object.freeze([
  define("knockout", "のっくあうとほうしき", ["Knockout|knockouts|elimination|playoffs", "Élimination directe|séries éliminatoires", "ノックアウト方式|勝ち抜き戦|かちぬきせん|プレーオフ", "Eliminación directa|playoffs", "K.-o.-System|Playoffs", "淘汰赛|季后赛", "淘汰賽|季後賽", "토너먼트|녹아웃|플레이오프"]),
  define("series", "しりーず", ["Series|best of|playoff series", "Série|au meilleur des", "シリーズ|複数試合制|ふくすうしあいせい", "Serie|al mejor de", "Serie|Best-of", "系列赛|多场制", "系列賽|多場制", "시리즈|다전제"]),
  define("single-game", "いっぱつしょうぶ", ["Single game|one-off match|single match", "Match unique|match simple", "一発勝負|一試合制|いっしあいせい", "Partido único", "Einzelspiel|ein Spiel", "单场决胜|一场定胜负", "單場決勝|一場定勝負", "단판 승부|단판"]),
  define("two-legs", "ほーむあんどあうぇー", ["Two legs|two-legged ties|two legged|home and away", "Matchs aller-retour|aller-retour", "ホーム・アンド・アウェー|2試合制|二試合合計|にしあいごうけい", "Ida y vuelta|doble partido", "Hin- und Rückspiel", "两回合|主客场", "兩回合|主客場", "홈 앤드 어웨이|2차전 합계"]),
  define("replay", "さいしあい", ["Replay|replays|replayed match", "Match rejoué", "再試合|やり直しの試合", "Partido de desempate|repetición", "Wiederholungsspiel", "重赛", "重賽", "재경기"]),
  define("bye", "ふせんしょう", ["Bye|byes|first-round bye", "Exempt|exemption|laissez-passer", "不戦勝|シード|1回戦免除|いっかいせんめんじょ", "Exento|descanso", "Freilos", "轮空", "輪空", "부전승"]),
  define("third-place-game", "さんいけっていせん", ["Third-place game|third place match|bronze match", "Match pour la troisième place|petite finale", "3位決定戦|三位決定戦", "Partido por el tercer puesto", "Spiel um Platz drei", "季军赛|三四名决赛", "季軍賽|三四名決賽", "3위 결정전|3·4위전"]),
  define("play-in", "ぷれーいん", ["Play-in|play-in tournament|play-in bracket", "Tournoi de barrage|tournoi play-in|barrages", "プレーイン|プレーイントーナメント|出場決定戦|しゅつじょうけっていせん", "Play-in|repesca", "Play-in-Turnier", "附加赛", "附加賽", "플레이인"]),
  define("wild-card", "わいるどかーど", ["Wild card|wild-card", "Équipe repêchée|wild card|quatrième as", "ワイルドカード|ワイルドカードゲーム", "Comodín", "Wildcard", "外卡", "外卡", "와일드카드"]),
  define("group-stage", "ぐるーぷすてーじ", ["Group stage|groups|round robin", "Phase de groupes|tournoi à la ronde", "グループステージ|グループリーグ|総当たり戦|そうあたりせん|リーグ戦", "Fase de grupos|todos contra todos", "Gruppenphase|Jeder gegen jeden", "小组赛|循环赛", "小組賽|循環賽", "조별 리그|라운드 로빈"]),
  define("group-table", "じゅんいひょう", ["Group table|standings|league table", "Classement du groupe|classement", "順位表|勝敗表|しょうはいひょう", "Tabla de grupo|clasificación", "Gruppentabelle|Tabelle", "积分榜|小组积分表", "積分榜|小組積分表", "순위표|조 순위"], "group-stage"),
  define("ice-hockey", "あいすほっけー", ["Ice hockey|hockey", "Hockey sur glace|hockey", "アイスホッケー|ホッケー", "Hockey sobre hielo|hockey", "Eishockey|Hockey", "冰球", "冰球|冰上曲棍球", "아이스하키|하키"]),
  define("basketball", "ばすけっとぼーる", ["Basketball", "Basket-ball|basket", "バスケットボール|バスケ", "Baloncesto|básquetbol", "Basketball", "篮球", "籃球", "농구"]),
  define("baseball", "やきゅう", ["Baseball", "Baseball|balle", "野球|ベースボール", "Béisbol", "Baseball", "棒球", "棒球", "야구"]),
  define("american-football", "あめりかんふっとぼーる", ["American football|football|gridiron", "Football américain|football", "アメリカンフットボール|アメフト", "Fútbol americano", "American Football", "美式橄榄球|美式足球", "美式橄欖球|美式足球", "미식축구"]),
  define("canadian-football", "かなでぃあんふっとぼーる", ["Canadian football|football|gridiron", "Football canadien|football", "カナディアンフットボール|カナダ式フットボール", "Fútbol canadiense", "Canadian Football", "加拿大式橄榄球|加拿大式足球", "加拿大式橄欖球|加拿大式足球", "캐나다식 풋볼"]),
  define("soccer", "さっかー", ["Soccer|football|association football", "Soccer|football", "サッカー", "Fútbol", "Fußball", "足球", "足球", "축구"]),
  define("layout", "れいあうと", ["Layout|layouts", "Mise en page|disposition", "レイアウト|配置|はいち", "Diseño|disposición", "Layout|Anordnung", "版式|布局", "版面|版面配置", "레이아웃|배치"]),
  define("tree", "とーなめんとひょう", ["Tree|bracket|bracket tree", "Arbre|tableau", "トーナメント表|勝ち上がり表|かちあがりひょう", "Cuadro|árbol", "Turnierbaum|Baum", "对阵树|对阵图", "對戰樹|賽程圖", "대진표|트리"], "layout"),
  define("list", "いちらん", ["List|one line a series", "Liste", "一覧|リスト", "Lista", "Liste", "列表", "清單|列表", "목록|리스트"], "layout"),
  define("background", "はいけい", ["Background|backgrounds|poster background", "Arrière-plan|fond", "背景|背景画像|はいけいがぞう", "Fondo", "Hintergrund", "背景", "背景", "배경"]),
  define("sports-surface", "きょうぎめん", ["Sports surface|playing surface", "Surface de jeu|terrain de sport", "競技面|競技面の背景|競技場の床", "Superficie de juego", "Spielfläche", "比赛场地|场地", "比賽場地|場地", "경기장 바닥|경기면"], "background"),
  define("court", "こーと", ["Court|basketball court|hardwood", "Parquet|terrain de basket", "コート|バスケットコート", "Cancha|pista", "Hallenboden|Parkett", "球场地板|篮球场", "球場地板|籃球場", "코트|농구 코트"], "sports-surface"),
  define("field", "ふぃーるど", ["Field|pitch|grass field", "Terrain|pelouse", "フィールド|グラウンド|芝生|しばふ", "Campo|césped", "Spielfeld|Rasen", "草坪球场|球场", "草地球場|球場", "필드|잔디 구장"], "sports-surface"),
  define("rink", "りんく", ["Rink|ice rink", "Patinoire", "リンク|スケートリンク|アイスリンク", "Pista de hielo", "Eisbahn|Eisfläche", "冰场", "冰場", "링크|빙상장"], "sports-surface"),
  define("pattern", "もよう", ["Pattern|patterned", "Motif|motifs", "模様|柄|がら|パターン", "Patrón|estampado", "Muster", "图案|花纹", "圖案|花紋", "무늬|패턴"], "background"),
  define("gradient", "ぐらでーしょん", ["Gradient|colour wash|color wash", "Dégradé", "グラデーション", "Degradado", "Farbverlauf", "渐变", "漸層", "그라데이션"], "background"),
  define("light-effect", "ひかりのえんしゅつ", ["Light effect|lights|glow", "Effet lumineux|lumières", "光の演出|光|ひかり|照明|しょうめい", "Efecto de luz|luces", "Lichteffekt|Licht", "光效|灯光", "光效|燈光", "빛 효과|조명"], "background"),
]);

/**
 * The tags of each layout, parents included.
 *
 * @example
 * ```ts
 * import { LAYOUT_TAGS } from "@johnmorrisdotca/taisen-brackets/tags";
 *
 * console.log(LAYOUT_TAGS.groups); // ["group-stage", "group-table", "layout"]
 * ```
 */
export const LAYOUT_TAGS: Readonly<Record<LayoutName, readonly TagId[]>> = Object.freeze({
  tree: ["layout", "tree"],
  rows: ["layout", "tree"],
  shields: ["layout", "tree"],
  update: ["layout", "tree"],
  columns: ["layout", "tree"],
  playin: ["layout", "play-in"],
  series: ["layout", "list", "series"],
  groups: ["group-stage", "group-table", "layout"],
  picture: ["layout", "tree"],
});

const surface = (kind: TagId, sport: TagId): readonly TagId[] => ["background", kind, sport, "sports-surface"].sort() as TagId[];
const GRADIENT: readonly TagId[] = ["background", "gradient"];
const PATTERN: readonly TagId[] = ["background", "pattern"];
const LIGHT: readonly TagId[] = ["background", "light-effect"];

/**
 * The tags of each background, parents included.
 *
 * @example
 * ```ts
 * import { BACKGROUND_TAGS } from "@johnmorrisdotca/taisen-brackets/tags";
 *
 * console.log(BACKGROUND_TAGS.ice); // ["background", "ice-hockey", "rink", "sports-surface"]
 * ```
 */
export const BACKGROUND_TAGS: Readonly<Record<BackgroundPresetName, readonly TagId[]>> = Object.freeze({
  midnight: GRADIENT, crimson: GRADIENT, royal: GRADIENT, emerald: GRADIENT, mesh: GRADIENT,
  pitch: surface("field", "soccer"),
  ice: surface("rink", "ice-hockey"),
  hardwood: surface("court", "basketball"),
  infield: surface("field", "baseball"),
  turf: surface("field", "american-football"),
  "ball-panels": ["background", "pattern", "soccer"],
  swirl: PATTERN, waves: PATTERN, confetti: PATTERN, carbon: PATTERN, sunburst: PATTERN, chevrons: PATTERN, halftone: PATTERN, argyle: PATTERN, contour: PATTERN,
  glow: LIGHT, floodlights: LIGHT, aurora: LIGHT, stardust: LIGHT, spotlight: LIGHT,
});

/**
 * One thing a search found: a playoff format of one era, a layout or a background, with its tags.
 *
 * @example
 * ```ts
 * import { findPresets, type PresetHit } from "@johnmorrisdotca/taisen-brackets/tags";
 *
 * const [hit]: PresetHit[] = findPresets("ice");
 * console.log(hit?.kind, hit?.tags.length);
 * ```
 */
export type PresetHit = { tags: readonly TagId[] } & (
  | { kind: "format"; format: PlayoffFormat }
  | { kind: "layout"; layout: LayoutName }
  | { kind: "background"; background: BackgroundPresetName }
);

/**
 * What `findPresets` may be asked.
 *
 * @example
 * ```ts
 * import { findPresets, type FindPresetsOptions } from "@johnmorrisdotca/taisen-brackets/tags";
 *
 * const options: FindPresetsOptions = { kind: "background", tag: "rink" };
 * console.log(findPresets("", options).length); // 1
 * ```
 */
export interface FindPresetsOptions {
  /** Only formats, only layouts or only backgrounds. */
  kind?: PresetHit["kind"];
  /** Keep what has any of these tags. With blank text, everything that has one. */
  tag?: TagId | readonly TagId[];
}

// Case, width, Latin accents, katakana and punctuation do not matter. Kana voicing marks are kept.
const fold = (text: string): string =>
  text.normalize("NFKC").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").normalize("NFC")
    .replace(/[ァ-ヶ]/g, (kana) => String.fromCharCode(kana.charCodeAt(0) - 0x60))
    .replace(/[^\p{L}\p{N}]+/gu, " ").trim();

const terms = new Map<string, Set<TagId>>();
for (const tag of TAGS) {
  for (const word of [tag.id, tag.reading, ...LANGUAGES.flatMap((lang) => [tag.names[lang], ...tag.search[lang]])]) {
    const key = fold(word);
    terms.set(key, (terms.get(key) ?? new Set()).add(tag.id));
  }
}

const records = (): { hit: PresetHit; text: string; id: string }[] => [
  ...LEAGUES.flatMap((league) => playoffEras(league).map((format) => ({
    hit: { kind: "format" as const, format, tags: format.tags },
    id: league,
    text: [league, format.label, format.note ?? "", ...format.rounds.map((round) => round.name)].join(" "),
  }))),
  ...(Object.keys(LAYOUT_TAGS) as LayoutName[]).map((layout) => ({ hit: { kind: "layout" as const, layout, tags: LAYOUT_TAGS[layout] }, id: layout, text: layout })),
  ...BACKGROUND_PRESETS.map((background) => ({ hit: { kind: "background" as const, background, tags: BACKGROUND_TAGS[background] }, id: background, text: background })),
];

/**
 * Find built-in formats, layouts and backgrounds by their words or by kind. A tag's name or search word in any of the
 * eight languages finds what carries the tag; several words must all be found. Exact ids come first, then formats by
 * league and era, layouts and backgrounds.
 *
 * @param text - A league, a round, a layout or background name, or a kind of thing. Blank text browses with `tag`.
 * @param options - Which kind of thing, and which tags.
 * @returns What was found; an empty list for blank text with no tag, or for words nothing has.
 * @example
 * ```ts
 * import { findPresets } from "@johnmorrisdotca/taisen-brackets/tags";
 *
 * console.log(findPresets("two-legged ties").every((hit) => hit.kind === "format")); // true
 * console.log(findPresets("競技面の背景").length); // 5
 * ```
 */
export function findPresets(text: string, options: FindPresetsOptions = {}): PresetHit[] {
  const wanted = fold(text);
  const tags = typeof options.tag === "string" ? [options.tag] : options.tag;
  if (wanted === "" && (text.trim() !== "" || tags === undefined)) return [];
  // The longest run of words that names a tag is one thing to match; any other word is looked for in the text.
  const words = wanted === "" ? [] : wanted.split(" ");
  const parts: string[] = [];
  for (let at = 0; at < words.length;) {
    let end = words.length;
    while (end > at + 1 && !terms.has(words.slice(at, end).join(" "))) end -= 1;
    parts.push(words.slice(at, end).join(" "));
    at = end;
  }
  const found = records().filter(({ hit, text: own }) => {
    if (options.kind !== undefined && hit.kind !== options.kind) return false;
    if (tags !== undefined && !tags.some((id) => hit.tags.includes(id))) return false;
    const folded = ` ${fold(own)}`;
    return parts.every((part) => folded.includes(` ${part}`) || hit.tags.some((id) => terms.get(part)?.has(id)));
  });
  return found.sort((a, b) => Number(fold(b.id) === wanted) - Number(fold(a.id) === wanted)).map(({ hit }) => hit);
}
