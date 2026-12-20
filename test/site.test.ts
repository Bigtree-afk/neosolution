import { env } from "cloudflare:workers";
import { beforeEach, describe, expect, it } from "vitest";
import { maintain } from "../src/cron";
import { app } from "../src/index";
import { clearGuardCache } from "../src/lib/guard";
import { buildMime } from "../src/lib/mail";
import { redirectFor } from "../src/redirects";
import { HOURLY_LIMIT } from "../src/routes/inquiry";

const good = { company: "네오분식", name: "홍길동", phone: "010-1234-5678", email: "a@b.kr", topics: ["van", "posview"], message: "단말기 문의", agree: true };
const post = (body: unknown, ip = "1.1.1.1") =>
  app.request("/api/inquiry", { method: "POST", headers: { "Content-Type": "application/json", "CF-Connecting-IP": ip }, body: JSON.stringify(body) }, env);

beforeEach(async () => {
  clearGuardCache();
  await env.DB.batch([env.DB.prepare("DELETE FROM inquiries"), env.DB.prepare("DELETE FROM web_events"), env.DB.prepare("DELETE FROM blocked_ips")]);
});

describe("도입 문의", () => {
  it("저장한다", async () => {
    const r = await post(good);
    expect(r.status).toBe(200);
    const row = await env.DB.prepare("SELECT * FROM inquiries").first<Record<string, unknown>>();
    expect(row).toMatchObject({ company: "네오분식", topics: "van,posview", ip: "1.1.1.1", status: "new" });
  });
  it("필수 항목·동의·관심 분야가 없으면 받지 않는다", async () => {
    expect((await post({ ...good, company: "" })).status).toBe(400);
    expect((await post({ ...good, agree: false })).status).toBe(400);
    expect((await post({ ...good, topics: ["nope"] })).status).toBe(400);
    expect((await post({ ...good, phone: "전화주세요" })).status).toBe(400);
    expect((await post({ ...good, email: "x" })).status).toBe(400);
  });
  it("숨은 칸이 채워지면 받은 척만 한다", async () => {
    expect((await post({ ...good, website: "spam" })).status).toBe(200);
    expect((await env.DB.prepare("SELECT COUNT(*) n FROM inquiries").first<{ n: number }>())!.n).toBe(0);
  });
  it("한 주소에서 한 시간에 너무 많이 보내면 막는다", async () => {
    for (let i = 0; i < HOURLY_LIMIT; i++) expect((await post(good, "2.2.2.2")).status).toBe(200);
    expect((await post(good, "2.2.2.2")).status).toBe(429);
    expect((await post(good, "3.3.3.3")).status).toBe(200);
  });
  it("1년 지난 문의는 지운다", async () => {
    await post(good);
    await env.DB.prepare("UPDATE inquiries SET created_at = ?").bind(Date.now() - 366 * 24 * 3600_000).run();
    await maintain(env.DB, Date.now(), true);
    expect((await env.DB.prepare("SELECT COUNT(*) n FROM inquiries").first<{ n: number }>())!.n).toBe(0);
  });
});

describe("알림 메일", () => {
  it("한글 제목·본문을 UTF-8 base64로 싼다", () => {
    const m = buildMime("noreply@neoretail.net", "to@example.com", "[홈페이지 문의] 네오분식", "본문", "a@b.kr");
    expect(m).toContain("Subject: =?UTF-8?B?");
    expect(m).toContain("Reply-To: a@b.kr");
    const body = m.split("\r\n\r\n")[1].replace(/\r\n/g, "");
    expect(new TextDecoder().decode(Uint8Array.from(atob(body), (ch) => ch.charCodeAt(0)))).toBe("본문");
  });
});

describe("주소", () => {
  it("이전 주소를 옮긴다", async () => {
    expect(redirectFor("/services/van/")).toBe("/van/");
    expect(redirectFor("/insights/weekly/weekly-trend-2026-w14/")).toBe("/");
    expect(redirectFor("/index/neo-consumption")).toBe("/");
    expect(redirectFor("/van/")).toBeNull();
    const r = await app.request("/services/van/", {}, env);
    expect(r.status).toBe(301);
    expect(r.headers.get("Location")).toBe("/van/");
  });
  it("취약점 경로 찾기를 세 번 하면 막는다", async () => {
    const h = { headers: { "CF-Connecting-IP": "9.9.9.9" } };
    for (const p of ["/.env", "/wp-login.php", "/.git/config"]) expect((await app.request(p, h, env)).status).toBe(404);
    expect((await app.request("/", h, env)).status).toBe(403);
  });
  it("예전 검토 페이지 주소 /neopos.html은 /neopos로 옮긴다", async () => {
    const r = await app.request("/neopos.html", {}, env);
    expect(r.status).toBe(301);
    expect(r.headers.get("Location")).toBe("/neopos");
  });
  it("없는 API는 404", async () => {
    expect((await app.request("/api/nothing", {}, env)).status).toBe(404);
  });
});

describe("apex domain", () => {
  it("redirects neoretail.net to www", async () => {
    const res = await app.request("https://neoretail.net/van/?a=1", {}, env);
    expect(res.status).toBe(301);
    expect(res.headers.get("location")).toBe("https://www.neoretail.net/van/?a=1");
  });
});
