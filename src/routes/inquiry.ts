// 도입 문의 받기: 확인 → D1 저장 → 알림 메일. 이름·연락처는 문의 답변에만 쓰고 1년 뒤 지운다(cron.ts).
import { Hono } from "hono";
import type { AppEnv } from "../env";
import { sendMail } from "../lib/mail";
import { clientIp, ulid } from "../lib/util";

/** 화면(site/pages/contact.mjs TOPICS)과 같은 키 */
export const TOPICS: Record<string, string> = {
  van: "VAN 가맹·단말기", posview: "포스뷰", unmanned: "식권 키오스크·자판기", pos: "POS 설치", as: "A/S·소모품", partner: "대리점 제휴", etc: "기타",
};
export const HOURLY_LIMIT = 5;

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export const inquiryRoutes = new Hono<AppEnv>().post("/api/inquiry", async (c) => {
  const b = await c.req.json<Record<string, unknown>>().catch(() => null);
  if (!b) return c.json({ message: "잘못된 요청입니다." }, 400);
  // 사람에게는 보이지 않는 칸. 채워져 있으면 자동 프로그램이므로 받은 척만 한다.
  if (str(b.website, 200)) return c.json({ ok: true });
  const d = {
    company: str(b.company, 80), name: str(b.name, 40), phone: str(b.phone, 20), email: str(b.email, 120),
    biz: str(b.biz, 40), region: str(b.region, 40), message: str(b.message, 2000),
    topics: Array.isArray(b.topics) ? [...new Set(b.topics.filter((t): t is string => typeof t === "string" && t in TOPICS))] : [],
  };
  if (!d.company || !d.name || !d.phone || !d.message) return c.json({ message: "별표(*) 항목을 채워 주세요." }, 400);
  if (!/^[0-9+\-() ]{8,20}$/.test(d.phone)) return c.json({ message: "연락처를 숫자로 적어 주세요." }, 400);
  if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) return c.json({ message: "이메일 주소를 확인해 주세요." }, 400);
  if (!d.topics.length) return c.json({ message: "관심 분야를 하나 이상 골라 주세요." }, 400);
  if (b.agree !== true) return c.json({ message: "개인정보 수집에 동의해 주세요." }, 400);

  const now = Date.now(), ip = clientIp(c.req.raw.headers), db = c.env.DB;
  const n = (await db.prepare(`SELECT COUNT(*) AS n FROM inquiries WHERE ip = ? AND created_at > ?`).bind(ip, now - 3600_000).first<{ n: number }>())!.n;
  if (n >= HOURLY_LIMIT) return c.json({ message: "문의가 너무 많습니다. 잠시 뒤 다시 보내 주세요." }, 429);

  const id = ulid(now);
  await db.prepare(
    `INSERT INTO inquiries (id, company, name, phone, email, biz, region, topics, message, ip, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  ).bind(id, d.company, d.name, d.phone, d.email || null, d.biz || null, d.region || null, d.topics.join(","), d.message, ip, now).run();

  if (c.env.MAIL && c.env.MAIL_TO) {
    const text = [
      `상호: ${d.company}`, `담당자: ${d.name}`, `연락처: ${d.phone}`, `이메일: ${d.email || "-"}`,
      `업종: ${d.biz || "-"}`, `지역: ${d.region || "-"}`, `관심 분야: ${d.topics.map((t) => TOPICS[t]).join(", ")}`,
      "", d.message, "", `접수 번호 ${id}`,
    ].join("\n");
    const send = sendMail(c.env.MAIL, c.env.MAIL_TO, `[홈페이지 문의] ${d.company} · ${d.topics.map((t) => TOPICS[t]).join(", ")}`, text, d.email || undefined)
      .then(() => db.prepare(`UPDATE inquiries SET mailed_at = ? WHERE id = ?`).bind(Date.now(), id).run())
      .catch((e) => console.error("mail", e));
    try { c.executionCtx.waitUntil(send); } catch { await send; }
  }
  return c.json({ ok: true, id });
});
