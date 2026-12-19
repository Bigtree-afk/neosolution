import { COMPANY } from "../layout.mjs";

// 관심 분야 키는 서버(src/routes/inquiry.ts TOPICS)와 같아야 한다
export const TOPICS = [
  ["van", "VAN 가맹·단말기"],
  ["posview", "포스뷰"],
  ["unmanned", "식권 키오스크·자판기"],
  ["pos", "POS 설치"],
  ["as", "A/S·소모품"],
  ["partner", "대리점 제휴"],
  ["etc", "기타"],
];

export default {
  path: "/contact/",
  title: "도입 문의",
  description: "네오솔루션 도입 문의: VAN 가맹, 포스뷰, 식권 키오스크·자판기, POS 설치, A/S·소모품, 대리점 제휴.",
  script: `<script src="/js/contact.js?v=__V__" defer></script>`,
  body: `
<section class="page-head"><div class="wrap">
  <div class="eyebrow">도입 문의</div>
  <h1>무엇이 필요하신지 알려 주세요</h1>
  <p class="lead">영업일 기준 하루 안에 연락드립니다. 전화 <a href="tel:${COMPANY.tel.replace(/-/g, "")}">${COMPANY.tel}</a>, 이메일 <a href="mailto:${COMPANY.email}">${COMPANY.email}</a> 으로 보내셔도 됩니다.</p>
</div></section>

<section class="band" style="padding-top:0"><div class="wrap" style="max-width:820px">
<form class="inq" id="inq" novalidate>
  <div class="row2">
    <label class="f">상호(매장 이름) *<input id="company" name="company" required maxlength="80" autocomplete="organization"></label>
    <label class="f">담당자 *<input id="name" name="name" required maxlength="40" autocomplete="name"></label>
  </div>
  <div class="row2">
    <label class="f">연락처 *<input id="phone" name="phone" required maxlength="20" inputmode="tel" autocomplete="tel" placeholder="010-0000-0000"></label>
    <label class="f">이메일 <small>(선택)</small><input id="email" name="email" type="email" maxlength="120" autocomplete="email"></label>
  </div>
  <div class="row2">
    <label class="f">업종<select id="biz" name="biz"><option value="">선택</option><option>음식점·카페</option><option>마트·편의점·소매</option><option>구내식당·급식</option><option>무인 매장</option><option>VAN 대리점</option><option>기타</option></select></label>
    <label class="f">지역 <small>(선택)</small><input id="region" name="region" maxlength="40" placeholder="예: 남양주시"></label>
  </div>
  <fieldset><legend>관심 분야 *</legend><div class="chips">
    ${TOPICS.map(([k, l]) => `<label><input type="checkbox" name="topics" value="${k}" id="t-${k}">${l}</label>`).join("")}
  </div></fieldset>
  <label class="f">문의 내용 *<textarea id="message" name="message" required maxlength="2000" placeholder="매장 상황, 필요한 장비, 고장 증상 등을 적어 주세요"></textarea></label>
  <div class="hp" aria-hidden="true"><label>웹사이트<input name="website" id="website" tabindex="-1" autocomplete="off"></label></div>
  <label class="agree"><input type="checkbox" id="agree" name="agree" required><span>문의에 답하기 위해 상호, 담당자, 연락처, 이메일을 받고 1년 동안 보관한 뒤 지웁니다. 동의합니다. <a href="/privacy/">개인정보처리방침</a></span></label>
  <div id="result" role="status" aria-live="polite"></div>
  <div><button class="btn pri" type="submit" id="send">문의 보내기</button></div>
</form>
</div></section>
`,
};
