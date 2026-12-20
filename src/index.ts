import { Hono } from "hono";
import { maintain } from "./cron";
import type { AppEnv, Env } from "./env";
import { guard } from "./lib/guard";
import { redirectFor } from "./redirects";
import { inquiryRoutes } from "./routes/inquiry";

/** 네오포스 기획 검토 페이지는 이전 Pages 프로젝트에 그대로 두고 이어 준다 */
const isLegacy = (p: string) => p === "/neopos" || p.startsWith("/neopos/") || p.startsWith("/api/neopos/");

export const app = new Hono<AppEnv>()
  // 맨주소(neoretail.net)는 www로 보낸다
  .use("*", async (c, next) => {
    const url = new URL(c.req.url);
    if (url.hostname === "neoretail.net") {
      url.hostname = "www.neoretail.net";
      return c.redirect(url.toString(), 301);
    }
    await next();
  })
  .use("*", guard)
  .use("*", async (c, next) => {
    await next();
    if (isLegacy(new URL(c.req.url).pathname)) return;
    c.res = new Response(c.res.body, c.res);
    c.res.headers.set("X-Content-Type-Options", "nosniff");
    c.res.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    c.res.headers.set("X-Frame-Options", "DENY");
    c.res.headers.set("Strict-Transport-Security", "max-age=31536000");
  })
  .get("/health", (c) => c.json({ ok: true }))
  .use("/api/inquiry", async (c, next) => {
    await next();
    const p = maintain(c.env.DB).catch((e) => console.error("maintain", e));
    try { c.executionCtx.waitUntil(p); } catch { await p; }
  })
  .route("/", inquiryRoutes)
  .all("*", async (c) => {
    const url = new URL(c.req.url);
    // 예전에 알려 준 주소 /neopos.html은 /neopos로 옮긴다
    if (url.pathname === "/neopos.html") return c.redirect("/neopos" + url.search, 301);
    if (isLegacy(url.pathname) && c.env.LEGACY_ORIGIN) {
      const target = new URL(url.pathname + url.search, c.env.LEGACY_ORIGIN);
      return fetch(new Request(target, c.req.raw));
    }
    if (url.pathname.startsWith("/api/")) return c.json({ message: "not found" }, 404);
    const to = redirectFor(url.pathname);
    if (to) return c.redirect(to, 301);
    return c.env.ASSETS ? c.env.ASSETS.fetch(c.req.raw) : c.text("Not Found", 404);
  });

export default { fetch: app.fetch } satisfies ExportedHandler<Env>;
