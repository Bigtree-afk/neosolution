// 사이트 자체 보호(관제·자료실과 같은 규칙). 인터넷에 열린 주소라 자동 스캐너가 늘 두드린다.
// - 취약점 경로 찾기(/.env, /wp-admin, *.php …)는 바로 404로 끊고 기록한다. 10분에 3번이면 그 주소를 24시간 막는다.
// - 막힌 주소는 403.
import type { Context, Next } from "hono";
import type { AppEnv } from "../env";
import { clientIp, ulid } from "./util";

export const PROBE_LIMIT = 3;
export const WINDOW_MS = 10 * 60_000;
export const BLOCK_MS = 24 * 3600_000;

const PROBE_RE = new RegExp(
  [
    String.raw`^/\.(env|git|svn|hg|aws|ssh|DS_Store|htaccess|htpasswd|vscode|idea)`, String.raw`/\.env(\.|$)`,
    String.raw`\.(php\d?|asp|aspx|jsp|cgi|pl|bak|old|sql|swp)$`, String.raw`^/(wp-|wordpress|xmlrpc)`, String.raw`^/(phpmyadmin|pma|myadmin|mysql)`,
    String.raw`^/(cgi-bin|actuator|server-status|server-info|solr|jenkins|manager/html|console|boaform|HNAP1|owa|ecp|autodiscover)`,
    String.raw`^/(vendor/phpunit|telescope|_ignition|debug|druid|nacos|geoserver|hudson)`, String.raw`^/(config|backup|db|database|dump)\.(json|yml|yaml|zip|tar|gz)$`,
    String.raw`\.\./`, String.raw`%2e%2e`,
  ].join("|"),
  "i",
);
export const isProbePath = (path: string) => PROBE_RE.test(path);

const cache = new Map<string, { blocked: boolean; until: number }>();
export const clearGuardCache = () => cache.clear();

async function isBlocked(db: D1Database, ip: string, now: number) {
  const hit = cache.get(ip);
  if (hit && hit.until > now) return hit.blocked;
  const row = await db.prepare(`SELECT 1 FROM blocked_ips WHERE ip = ? AND (until IS NULL OR until > ?)`).bind(ip, now).first();
  cache.set(ip, { blocked: !!row, until: now + 60_000 });
  if (cache.size > 5000) cache.clear();
  return !!row;
}

const record = (c: Context<AppEnv>, kind: string, now: number) =>
  c.env.DB.prepare(`INSERT INTO web_events (id, ip, kind, method, path, user_agent, at) VALUES (?, ?, ?, ?, ?, ?, ?)`)
    .bind(ulid(now), clientIp(c.req.raw.headers), kind, c.req.method, new URL(c.req.url).pathname.slice(0, 300),
      (c.req.header("User-Agent") ?? "").slice(0, 200), now);

async function probe(c: Context<AppEnv>, now: number) {
  const db = c.env.DB, ip = clientIp(c.req.raw.headers);
  await record(c, "probe", now).run();
  const n = (await db.prepare(`SELECT COUNT(*) AS n FROM web_events WHERE ip = ? AND kind = 'probe' AND at > ?`).bind(ip, now - WINDOW_MS).first<{ n: number }>())!.n;
  if (n < PROBE_LIMIT) return;
  await db.prepare(
    `INSERT INTO blocked_ips (ip, reason, created_at, until) VALUES (?, ?, ?, ?)
     ON CONFLICT (ip) DO UPDATE SET until = MAX(COALESCE(until, 0), excluded.until), reason = excluded.reason`,
  ).bind(ip, `취약점 경로 찾기 ${n}회 / 10분`, now, now + BLOCK_MS).run();
  cache.set(ip, { blocked: true, until: now + 60_000 });
}

const ctxOf = (c: Context<AppEnv>) => { try { return c.executionCtx; } catch { return undefined; } };

export async function guard(c: Context<AppEnv>, next: Next) {
  const now = Date.now();
  if (await isBlocked(c.env.DB, clientIp(c.req.raw.headers), now)) {
    const p = record(c, "blocked", now).run().catch(() => {});
    try { ctxOf(c)?.waitUntil(p); } catch { await p; }
    return c.text("Forbidden", 403);
  }
  if (isProbePath(new URL(c.req.url).pathname)) {
    const p = probe(c, now).catch((e) => console.error("guard", e));
    const ctx = ctxOf(c);
    if (ctx) ctx.waitUntil(p); else await p;
    return c.text("Not Found", 404);
  }
  await next();
}
