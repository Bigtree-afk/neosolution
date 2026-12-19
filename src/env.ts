export interface Env {
  DB: D1Database;
  /** 사이트 파일(dist) */
  ASSETS?: Fetcher;
  /** 문의 알림 메일(Email Routing send_email). 받는 주소는 Email Routing에서 확인된 주소만 된다. */
  MAIL?: SendEmail;
  /** 문의 알림을 받을 주소(비밀값). Email Routing 확인 주소여야 한다. 없으면 메일 없이 D1에만 저장. */
  MAIL_TO?: string;
  /** 네오포스 검토 페이지(/neopos, /api/neopos/*)가 있는 이전 Pages 주소 */
  LEGACY_ORIGIN?: string;
}
export type AppEnv = { Bindings: Env };
