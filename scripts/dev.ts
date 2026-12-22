// A tiny static server for the demo: ./demo at the root, ./dist at /dist. Port 7100 is this package's own (the owner's port table);
// PORT overrides it, and a worktree takes 7104 and up. `pnpm dev` builds first.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

import { renderPage } from "./page.ts";

const root = join(fileURLToPath(import.meta.url), "..", "..");
const port = Number(process.env.PORT ?? 7100);
const TYPES: Record<string, string> = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml", ".json": "application/json", ".webp": "image/webp", ".png": "image/png" };

createServer(async (request, response) => {
  const path = decodeURIComponent(new URL(request.url ?? "/", "http://localhost").pathname);
  const rel = normalize(path === "/" ? "/index.html" : path).replace(/^([/\\])+/, "");
  // The demo's trophies come from the emblems package (a dev dependency), served at /dougu-sports/ as the Pages build copies them.
  const emblems = rel.startsWith("dougu-sports/");
  // The shared assets and the documentation site are served from site/.
  const built = rel.startsWith("docs/") || ["family.css", "kazoku-parts.js", "embed-panel.js", "api.html", "llms.txt", "llms-full.txt"].includes(rel);
  const base = built ? join(root, "site") : emblems ? join(root, "node_modules", "@johnmorrisdotca", "dougu-sports", "dist") : rel.startsWith("dist/") ? root : join(root, "demo");
  const file = join(base, emblems ? rel.slice("dougu-sports/".length) : rel);
  if (!file.startsWith(root)) { response.writeHead(403).end("no"); return; }
  try {
    const body = (rel === "index.html" || rel === "builder.html" || rel === "embed.html") ? renderPage(rel) : await readFile(file);
    response.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream", "cache-control": "no-store" }).end(body);
  } catch {
    response.writeHead(404, { "content-type": "text/plain" }).end("not found");
  }
}).listen(port, "127.0.0.1", () => console.log(`Taisen demo on http://127.0.0.1:${port}/`));
