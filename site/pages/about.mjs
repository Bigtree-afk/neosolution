import { COMPANY } from "../layout.mjs";

export default {
  path: "/about/",
  title: "회사소개",
  description: "주식회사 네오솔루션 회사소개: VAN 서비스, 포스뷰·무인 판매 장비 설치, A/S와 원격 지원.",
  body: `
<section class="page-head"><div class="wrap">
  <div class="eyebrow">회사소개</div>
  <h1>매장의 결제와 운영을 돕는 회사</h1>
  <p class="lead">네오솔루션은 VAN 서비스로 시작해, 매장에 필요한 결제 장비와 무인 판매 솔루션을 직접 만들고 설치하는 회사로 일하고 있습니다.</p>
</div></section>

<section class="band alt"><div class="wrap">
  <div class="grid g3">
    <div class="card"><h3>결제를 엽니다</h3><p>VAN 서비스로 카드 가맹과 단말기를 개통하고, 대리점의 개통·정산을 지원합니다.</p></div>
    <div class="card"><h3>직접 만듭니다</h3><p>식권 키오스크, 성인인증 자판기 같은 무인 판매 솔루션을 직접 개발합니다.</p></div>
    <div class="card"><h3>끝까지 돌봅니다</h3><p>설치와 교육, A/S, 원격 지원, 소모품까지 설치한 뒤의 일도 맡습니다.</p></div>
  </div>
</div></section>

<section class="band"><div class="wrap split">
  <div><h2>회사 정보</h2></div>
  <table class="tbl">
    <tr><th>상호</th><td>${COMPANY.name}</td></tr>
    <tr><th>대표</th><td>${COMPANY.ceo}</td></tr>
    <tr><th>사업자등록번호</th><td>${COMPANY.bizNo}</td></tr>
    <tr><th>주소</th><td>${COMPANY.address}</td></tr>
    <tr><th>전화</th><td><a href="tel:${COMPANY.tel.replace(/-/g, "")}">${COMPANY.tel}</a></td></tr>
    <tr><th>문의</th><td><a href="mailto:${COMPANY.email}">${COMPANY.email}</a> · <a href="/contact/">문의 양식</a></td></tr>
  </table>
</div></section>
`,
};
