// 정리 작업: 1년 지난 문의와 30일 지난 접근 기록을 지운다. 무료 계정 cron 자리가 없어 문의 요청 뒤에 하루 한 번 돈다.
export const INQUIRY_KEEP_MS = 365 * 24 * 3600_000;
let lastRun = 0;
export async function maintain(db: D1Database, now = Date.now(), force = false) {
  if (!force && now - lastRun < 24 * 3600_000) return;
  lastRun = now;
  await db.batch([
    db.prepare(`DELETE FROM inquiries WHERE created_at < ?`).bind(now - INQUIRY_KEEP_MS),
    db.prepare(`DELETE FROM web_events WHERE at < ?`).bind(now - 30 * 24 * 3600_000),
    db.prepare(`DELETE FROM blocked_ips WHERE until IS NOT NULL AND until < ?`).bind(now),
  ]);
}
