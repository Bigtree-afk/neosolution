// 사이트 만들기: site/pages/*.mjs → dist/<경로>/index.html, 정적 파일 복사, sitemap·robots 생성.
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { page } from "../site/layout.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "dist");
const version = readFileSync(join(root, "VERSION"), "utf8").trim();
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
for (const d of ["css", "js", "img"]) cpSync(join(root, "site", d), join(out, d), { recursive: true });
cpSync(join(root, "site", "favicon.svg"), join(out, "favicon.svg"));

const pages = [];
for (const f of readdirSync(join(root, "site", "pages")).filter((f) => f.endsWith(".mjs")).sort()) {
  const p = (await import(pathToFileURL(join(root, "site", "pages", f)))).default;
  const file = p.out ?? join(p.path.replace(/^\//, ""), "index.html");
  mkdirSync(dirname(join(out, file)), { recursive: true });
  writeFileSync(join(out, file), page(p).replaceAll("__V__", version));
  if (!p.out) pages.push(p.path);
}
const base = "https://www.neoretail.net";
writeFileSync(join(out, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${base}${p}</loc></url>`).join("\n")}\n</urlset>\n`);
writeFileSync(join(out, "robots.txt"), `User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: ${base}/sitemap.xml\n`);
console.log(`built ${pages.length} pages → dist (v${version})`);
