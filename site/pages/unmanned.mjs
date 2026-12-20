import { phone } from "../layout.mjs";

export default {
  path: "/unmanned/",
  title: "무인 판매",
  description: "네오솔루션이 직접 개발한 무인 판매 솔루션: QR 식권 키오스크와 성인인증 자판기의 실제 화면.",
  body: `
<section class="page-head"><div class="wrap">
  <div class="eyebrow">직접 개발한 무인 판매 솔루션</div>
  <h1>사람 없이도 결제되고, 팔리고, 관리됩니다</h1>
  <p class="lead">판매 화면과 카드 결제 화면, 관리 프로그램까지 네오솔루션이 만들고 설치합니다.</p>
</div></section>

<section class="band alt"><div class="wrap">
  <div class="sec-head"><h2>식권 키오스크</h2><p class="lead">카드로 결제하면 QR 식권이 나옵니다. 식당 POS에서 QR을 찍으면 한 번만 쓰이도록 확인합니다.</p></div>
  <div class="phones" style="flex-wrap:wrap">
    ${phone("/img/meal-idle.webp", "식권 키오스크 대기 화면")}
    ${phone("/img/meal-qty.webp", "식권 수량 선택 화면")}
    ${phone("/img/meal-pay.webp", "카드 결제 화면")}
  </div>
</div></section>

<section class="band"><div class="wrap">
  <div class="sec-head"><h2>성인인증 자판기</h2><p class="lead">고객이 휴대폰으로 본인 인증을 마쳐야 결제 단계로 넘어갑니다. 상품이 나오지 않으면 결제는 자동으로 취소됩니다.</p></div>
  <div class="phones" style="flex-wrap:wrap">
    ${phone("/img/vend-idle.webp", "자판기 대기 화면")}
    ${phone("/img/vend-list.webp", "상품 목록 화면")}
    ${phone("/img/vend-detail.webp", "상품 상세 화면")}
    ${phone("/img/vend-pay.webp", "결제 화면")}
  </div>
  <p class="note" style="text-align:center;margin:20px auto 0">화면의 매장 이름과 상품은 예시입니다.</p>
</div></section>

<section class="band alt cta-band"><div class="wrap">
  <div><h2>매장에 맞게 화면을 꾸며 드립니다</h2><p class="lead">구내식당, 매점, 무인 매장 등 설치 장소를 알려 주세요.</p></div>
  <a class="btn pri" href="/contact/?topic=unmanned">무인 판매 문의</a>
</div></section>
`,
};
