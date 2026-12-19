import { ICONS } from "../layout.mjs";

export default {
  path: "/support/",
  title: "설치·A/S",
  description: "네오솔루션의 설치와 A/S: 현장 설치·사용 교육, 고장 접수와 원격 지원, 영수증·라벨 용지 등 소모품, 설치한 장비 점검.",
  body: `
<section class="page-head"><div class="wrap">
  <div class="eyebrow">설치·A/S</div>
  <h1>설치한 뒤에도 계속 돌봅니다</h1>
  <p class="lead">현장 설치와 사용 교육, 고장 접수, 원격 지원, 소모품까지 한 곳에서 맡습니다.</p>
</div></section>

<section class="band alt"><div class="wrap">
  <ol class="steps">
    <li><b>현장 확인</b><span>설치 위치, 전원·인터넷, 쓰시는 POS를 확인합니다.</span></li>
    <li><b>설치·연동</b><span>장비를 설치하고 카드 결제와 POS를 연결합니다.</span></li>
    <li><b>사용 교육</b><span>점주님과 직원분께 사용법과 문제 생겼을 때 할 일을 알려 드립니다.</span></li>
    <li><b>A/S</b><span>원격으로 먼저 보고, 필요하면 방문해 고치거나 바꿉니다.</span></li>
  </ol>
</div></section>

<section class="band"><div class="wrap">
  <div class="grid g2">
    <div class="card"><div class="ico">${ICONS.tools}</div><h3>고장 접수</h3><p>결제가 안 되거나 장비가 멈추면 문의 양식이나 이메일로 알려 주세요. 매장 이름과 증상을 적어 주시면 더 빨리 봅니다.</p><a class="more" href="/contact/?topic=as">A/S 접수 →</a></div>
    <div class="card"><div class="ico">${ICONS.remote}</div><h3>원격 지원</h3><p>상담원이 알려 드리는 번호를 넣으면 바로 연결됩니다. 매장에서 허용해야만 연결되고, 연결과 종료는 점주님께 알려 드립니다.</p></div>
    <div class="card"><div class="ico">${ICONS.box}</div><h3>소모품</h3><p>영수증 용지, 식권 라벨 용지 등 쓰시는 장비에 맞는 소모품을 보내 드립니다.</p><a class="more" href="/contact/?topic=as">소모품 주문 →</a></div>
    <div class="card"><div class="ico">${ICONS.shield}</div><h3>장비 점검</h3><p>설치한 장비가 켜져 있는지, 보안 업데이트와 백신이 정상인지 점검하고, 이상이 있으면 먼저 연락드립니다.</p></div>
  </div>
</div></section>

<section class="band green cta-band"><div class="wrap">
  <div><h2>지금 문제가 있으신가요?</h2><p class="lead">매장 이름, 장비 종류, 증상을 남겨 주세요.</p></div>
  <a class="btn pri" href="/contact/?topic=as">A/S 접수하기</a>
</div></section>
`,
};
