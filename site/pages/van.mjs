import { ICONS } from "../layout.mjs";

export default {
  path: "/van/",
  title: "VAN 서비스",
  description: "네오솔루션의 VAN 서비스: 카드 가맹 개통과 서류 대행, 단말기·POS 연동, 간편결제 추가, 정산 확인과 장애 대응을 맡고, VAN 대리점의 개통·실적·수수료 정산을 지원합니다.",
  body: `
<section class="page-head"><div class="wrap">
  <div class="eyebrow">VAN 서비스</div>
  <h1>카드 결제를 여는 일부터 매달 정산 확인까지</h1>
  <p class="lead">가맹점에는 카드 가맹과 단말기를 개통해 드리고, 함께 일하는 VAN 대리점에는 개통 처리와 실적·수수료 정산을 지원합니다.</p>
</div></section>

<section class="band alt"><div class="wrap">
  <div class="sec-head"><h2>가맹점이 받는 서비스</h2></div>
  <div class="grid g3">
    <div class="card"><div class="ico">${ICONS.card}</div><h3>가맹 개통·서류 대행</h3><p>새로 문을 열거나 VAN을 바꿀 때 필요한 서류를 안내하고 대신 접수합니다.</p></div>
    <div class="card"><div class="ico">${ICONS.pos}</div><h3>단말기·POS 연동</h3><p>카드 단말기를 설치하고 쓰시는 POS·키오스크와 연결해 첫 결제까지 확인합니다.</p></div>
    <div class="card"><div class="ico">${ICONS.qr}</div><h3>간편결제 추가</h3><p>삼성페이·애플페이, 카카오페이·네이버페이 같은 QR 간편결제를 함께 받도록 설정합니다.</p></div>
    <div class="card"><div class="ico">${ICONS.box}</div><h3>매출·정산 확인 지원</h3><p>카드 매출과 입금 내역이 맞지 않을 때 승인 내역을 함께 확인해 드립니다.</p></div>
    <div class="card"><div class="ico">${ICONS.tools}</div><h3>결제 장애 대응</h3><p>결제가 안 될 때 원격으로 먼저 점검하고, 단말기 고장이면 교체합니다.</p></div>
    <div class="card"><div class="ico">${ICONS.shield}</div><h3>카드 정보 보호</h3><p>우리가 만든 장비는 카드번호를 저장하지 않습니다. 결제 모듈이 돌려준 가려진 번호만 남깁니다.</p></div>
  </div>
</div></section>

<section class="band"><div class="wrap split">
  <div>
    <div class="eyebrow">대리점 파트너</div>
    <h2>VAN 대리점과 함께 일합니다</h2>
    <p class="lead" style="margin-top:14px">대리점이 영업에 집중할 수 있게 개통 이후의 일을 맡습니다.</p>
  </div>
  <ul class="check">
    <li>가맹 개통·변경·해지 서류 처리</li>
    <li>가맹점별 월 승인 실적 집계와 공유</li>
    <li>VAN 수수료 정산과 지급 내역 안내</li>
    <li>여러 VAN사 조건 비교와 개통 안내</li>
    <li>설치·A/S가 필요한 매장의 현장 지원</li>
  </ul>
</div></section>

<section class="band green"><div class="wrap">
  <div class="sec-head"><h2>개통 순서</h2></div>
  <ol class="steps">
    <li><b>상담</b><span>업종, 예상 거래량, 쓰시는 POS를 확인합니다.</span></li>
    <li><b>서류 접수</b><span>필요한 서류를 안내하고 VAN사에 대신 접수합니다.</span></li>
    <li><b>설치·개통</b><span>단말기를 설치하고 POS와 연결합니다.</span></li>
    <li><b>첫 결제 확인</b><span>실제 결제와 취소가 되는지 함께 확인합니다.</span></li>
  </ol>
  <p style="margin-top:28px">수수료는 업종과 거래 규모에 따라 달라집니다. 상담 때 조건을 비교해 안내해 드립니다.</p>
  <a class="btn pri" href="/contact/?topic=van">VAN 가맹 문의</a>
</div></section>
`,
};
