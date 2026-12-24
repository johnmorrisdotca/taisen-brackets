// The medal table section of the demo: made-up medals (demo/data/medal-sample.js) added up by `tallyMedals` with the filter chosen, and drawn by `medalTable`. The state (sport, weight class,
// Games, sort, how many rows, size and look) is in the address, under keys that start with `m`, and nowhere else.
import { MEDAL_AWARDS, MEDAL_CATEGORIES, MEDAL_GAMES, MEDAL_SPORTS } from "./data/medal-sample.js";
import { pageLang, sample, say } from "./words.js";

const DEFAULTS = { sport: "all", cat: "all", games: "all", sort: "gold", top: "all", size: "tv", theme: "auto" };
const KEYS = Object.keys(DEFAULTS);
const PATTERN = new RegExp(`^m(${KEYS.join("|")})$`);

export function initMedals({ T, flags, lang, params, $ }) {
  const state = { ...DEFAULTS };
  const ok = {
    sport: (v) => v === "all" || MEDAL_SPORTS.includes(v), cat: (v) => v === "all" || Object.values(MEDAL_CATEGORIES).flat().includes(v), games: (v) => v === "all" || MEDAL_GAMES.includes(Number(v)),
    sort: (v) => ["gold", "total"].includes(v), top: (v) => ["all", "10", "5"].includes(v), size: (v) => Object.keys(T.BOARD_SIZES).includes(v), theme: (v) => ["auto", "light", "dark"].includes(v),
  };
  for (const key of KEYS) { const v = params.get(`m${key}`); if (v !== null && ok[key](v)) state[key] = v; }
  const address = () => KEYS.filter((k) => state[k] !== DEFAULTS[k]).map((k) => [`m${k}`, state[k]]);
  const filter = () => ({ ...(state.sport !== "all" ? { sport: state.sport } : {}), ...(state.cat !== "all" ? { category: state.cat } : {}), ...(state.games !== "all" ? { games: Number(state.games) } : {}) });
  const subtitle = () => [say(state.sport === "all" ? "judoAndWrestling" : state.sport), state.cat === "all" ? null : state.cat, state.games === "all" ? say("allGames") : say("gamesOf", { year: state.games })].filter(Boolean).join(" · ");
  const options = () => ({ size: state.size, theme: state.theme, sort: state.sort, ...(state.top === "all" ? {} : { top: Number(state.top) }), locale: lang(), flags });

  let drawnIn = null;
  function draw() {
    drawnIn = lang();
    // A weight class belongs to one sport: a choice that does not fit the sport goes back to all.
    if (state.cat !== "all" && state.sport !== "all" && !MEDAL_CATEGORIES[state.sport].includes(state.cat)) state.cat = "all";
    const tallied = T.tallyMedals(MEDAL_AWARDS, filter());
    const rows = pageLang() === "ja" ? tallied.map((row) => ({ ...row, name: row.flag ? T.countryName(row.flag, "ja") : row.name })) : tallied;
    const shown = sample(rows);
    const source = { subtitle: subtitle(), source: sample("Sample data, invented for the demo"), rows: shown };
    $("medal-stage").innerHTML = T.medalTable(source, options());
    $("medal-stage").dataset.size = state.size;
    for (const b of $("medal-controls").querySelectorAll("[data-mkey]")) b.setAttribute("aria-pressed", String(state[b.dataset.mkey] === b.dataset.value));
    for (const b of $("medal-controls").querySelectorAll("[data-cat-of]")) b.hidden = state.sport !== "all" && b.dataset.catOf !== state.sport;
    const next = new URLSearchParams(location.search);
    for (const key of [...next.keys()]) if (PATTERN.test(key)) next.delete(key);
    for (const [key, value] of address()) next.set(key, value);
    history.replaceState(null, "", `?${next}${location.hash}`);
    const f = JSON.stringify(filter());
    $("medal-code").firstChild.textContent = `import { medalTable, tallyMedals } from "@johnmorrisdotca/taisen-brackets";\n\n// awards: [{ name: "France", flag: "FR", medal: "gold", sport: "judo", category: "+100 kg", games: 2024 }, ...] (${MEDAL_AWARDS.length} medals here)\n// Hata's flags, loaded once: const loadedFlags = { FR: await flag("FR", { shape: "round" }), ... }\nconst rows = tallyMedals(awards, ${f});\nconst svg = medalTable({ subtitle: ${JSON.stringify(subtitle())}, rows }, ${JSON.stringify({ ...options(), flags: "@@(code) => loadedFlags[code]@@" }, null, 2).replace(/"@@(.*?)@@"/g, "$1")});\n`;
  }

  const seg = (label, key, values, extra = "") => `<div class="fam-row"${extra}><span class="fam-label">${label}</span><div class="fam-seg" role="group" aria-label="${label}">${values.map(([v, t, o = ""]) => `<button type="button" data-mkey="${key}" data-value="${v}"${o} aria-pressed="${state[key] === v}">${t}</button>`).join("")}</div></div>`;
  const controls = () => {
    const sizes = [["tv", say("tv")], ["tablet", say("tablet")], ["tablet-tall", say("tabletTall")], ["phone", say("phoneSize")], ["square", say("squareCard")], ["portrait", say("tallCard")]];
    $("medal-controls").innerHTML = [
      seg(say("sport"), "sport", [["all", say("both")], ...MEDAL_SPORTS.map((s) => [s, say(s)])]),
      seg(say("weightClass"), "cat", [["all", say("all")], ...MEDAL_SPORTS.flatMap((s) => MEDAL_CATEGORIES[s].map((c) => [c, `${say(s)} ${c}`, ` data-cat-of="${s}"`]))]),
      seg(say("gamesRow"), "games", [["all", say("allTime")], ...MEDAL_GAMES.map((g) => [String(g), String(g)])]),
      seg(say("rankBy"), "sort", [["gold", say("goldFirst")], ["total", say("totalMedals")]]),
      seg(say("rows"), "top", [["all", say("allThatFit")], ["10", say("top10")], ["5", say("top5")]]),
      seg(say("size"), "size", sizes),
      seg(say("look"), "theme", [["auto", say("auto")], ["light", say("light")], ["dark", say("dark")]]),
    ].join("");
  };
  controls();
  $("medal-controls").addEventListener("click", (event) => {
    const b = event.target.closest("button");
    if (!b?.dataset.mkey) return;
    state[b.dataset.mkey] = b.dataset.value;
    draw();
  });
  /** Draws again only if the language changed since the last drawing: the other controls of the page do not touch this section. */
  const refresh = () => { if (drawnIn !== lang()) draw(); };
  const rebuild = () => { controls(); draw(); };
  return { draw, refresh, rebuild, address };
}
