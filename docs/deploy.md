# 배포

- Worker `neoretail-web`, D1 `neoretail-web`(ecb46146-182d-497f-9ee8-c666ab0c1702), 같은 Cloudflare 계정.
- master 병합 시 Cloudflare Workers Builds가 `npm run build` 후 배포한다(관제·자료실과 같은 방식).
- 처음 한 번: D1 마이그레이션 적용(`npx wrangler d1 migrations apply neoretail-web --remote`), 비밀값 `MAIL_TO` 넣기.

## 문의 메일

- info@neoretail.net 은 Cloudflare Email Routing이 받아 대표 Gmail로 넘긴다(받기 전용).
- 홈페이지 문의 알림은 Worker의 `send_email` 바인딩으로 `MAIL_TO`(Email Routing에서 확인된 주소)에 보낸다. 보내는 주소는 noreply@neoretail.net.

## www.neoretail.net 전환

지금 www.neoretail.net·neoretail.net은 Pages 프로젝트 `neosolution`(옛 Hugo 사이트 + 네오포스 검토 페이지)에 붙어 있다. Pages 프로젝트는 검토 페이지용으로 남긴다(neopos-review/).
1. workers.dev 미리보기에서 확인받는다.
2. Pages `neosolution`의 사용자 지정 도메인에서 www.neoretail.net·neoretail.net을 뗀다.
3. Worker `neoretail-web`에 Custom Domain으로 둘을 붙인다(neoretail.net → www로 이동은 Redirect Rule).
4. `/neopos`·`/api/neopos/*`는 Worker가 neosolution.pages.dev로 이어 주므로 그대로 동작한다.
