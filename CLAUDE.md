# neosolution — 네오솔루션 회사 홈페이지 (www.neoretail.net)

2026-12-19 사용자 요청으로 예전 Hugo 사이트·인사이트 자동 발행(소비지수·유통정보·SNS 게시)을 지우고 새로 만들었다. 예전 내용은 git 이력에 있다.

주식회사 네오솔루션 회사 홈페이지. **VAN 서비스**(사용자: "총판"보다 "VAN 서비스"로 표현, 2026-12-19)로 하는 일(카드 가맹·단말기 개통, 대리점 지원), **포스뷰**(투게더 POS 연동 POS+CCTV),
**무인 판매**(직접 개발한 식권 키오스크·성인인증 자판기, 화면 이미지 위주), **설치·A/S**를 소개하고 도입 문의를 받는다.

사용자(동호)와는 **한국어**로 대화한다. 코드·커밋 메시지·식별자는 영어, 화면 문구와 주석은 한국어 가능.

## 1. 규칙

1. **본부(내부) 시스템은 홈페이지에 아예 쓰지 않는다**: 내부 업무·VAN 정산 시스템의 이름·주소·화면·수치를 넣지 않는다. 자료실(aiflyer)도 노출하지 않는다(2026-12-19 사용자).
2. 인사이트·소비지수·유통정보는 운영하지 않는다. 옛 주소는 `src/redirects.ts`로 옮긴다.
3. 사실이 아닌 수치·후기·인증을 쓰지 않는다. 화면 이미지의 매장 이름·상품은 예시로 표시한다.
4. **비밀값 커밋 금지**: `MAIL_TO`(문의 알림 받을 주소), `.dev.vars`는 커밋하지 않는다.
5. 문의 개인정보는 답변에만 쓰고 1년 뒤 지운다(`src/cron.ts`). 로그에 남기지 않는다.
6. 모든 요청은 `src/lib/guard.ts`를 먼저 지난다(취약점 경로 3회/10분 → 24시간 차단).
7. 시각은 Unix ms(UTC) INTEGER, ID는 ULID(TEXT).

## 2. 구성

| 구성 | 내용 |
| --- | --- |
| `site/` | 정적 페이지 원본. `pages/*.mjs`(본문) + `layout.mjs`(머리말·바닥글·회사 정보) → `scripts/build.mjs`가 `dist/`로 만든다 |
| `src/` | Cloudflare Worker(Hono): 사이트 파일 서빙, `/api/inquiry`(D1 저장 + Email Routing 알림), 옛 주소 이동, `/neopos`·`/api/neopos/*`는 이전 Pages(neosolution)로 이어 줌 |
| D1 `neoretail-web` | `inquiries`, `web_events`, `blocked_ips` |
| `neopos-review/` | 네오포스 검토 페이지(/neopos). Pages 프로젝트 neosolution에 따로 배포(`.github/workflows/deploy_neopos.yml`) |

디자인은 관제 사이트 C안과 같다: 웜톤 바탕 #f7f6f2 + 딥그린 #0f5132, Pretendard.

## 3. 작업 방식

- 기능 단위 브랜치 → PR → master. CI(test, typecheck)가 통과해야 병합. 버전은 루트 `VERSION`(css·js 캐시 무효화에도 씀).
- 테스트: `npm test`(빌드 + vitest). 미리보기: `npm run dev`.
- 배포: `docs/deploy.md`.
