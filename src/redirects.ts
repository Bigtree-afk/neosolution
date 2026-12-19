// 이전 홈페이지(Hugo) 주소를 새 주소로 옮긴다. 인사이트·소비지수·유통정보는 더 운영하지 않아 첫 화면으로(2026-12-19 사용자 결정).
const MAP: Record<string, string> = {
  "/services/van/": "/van/",
  "/services/pricing/": "/van/",
  "/services/pos/retail/": "/support/",
  "/services/pos/restaurant/": "/support/",
  "/services/pos/food-mart/": "/support/",
  "/services/pos-retail/": "/support/",
  "/services/pos-restaurant/": "/support/",
  "/services/pos-food-mart/": "/support/",
  "/services/": "/",
  "/cases/": "/",
  "/guides/": "/",
  "/newsletter/": "/",
};
const GONE = /^\/(insights|index|distribution|tags|categories|sectors)(\/|$)/;

export function redirectFor(path: string): string | null {
  const p = path.endsWith("/") ? path : path + "/";
  if (MAP[p]) return MAP[p];
  if (GONE.test(path)) return "/";
  return null;
}
