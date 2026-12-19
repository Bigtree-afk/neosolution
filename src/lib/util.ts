const CROCKFORD = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";

/** ULID (밀리초 타임스탬프 + 80비트 난수). */
export function ulid(now = Date.now()): string {
  let ts = "";
  let t = now;
  for (let i = 0; i < 10; i++) {
    ts = CROCKFORD[t % 32] + ts;
    t = Math.floor(t / 32);
  }
  const rnd = crypto.getRandomValues(new Uint8Array(16));
  let r = "";
  for (let i = 0; i < 16; i++) r += CROCKFORD[rnd[i] % 32];
  return ts + r;
}

export const clientIp = (h: Headers) => h.get("CF-Connecting-IP") ?? "unknown";

/** 클라이언트 테스트에는 executionCtx가 없다 */
export async function later(ctx: { waitUntil(p: Promise<unknown>): void } | undefined, p: Promise<unknown>) {
  try { if (ctx) return ctx.waitUntil(p); } catch { /* 없음 */ }
  await p;
}
