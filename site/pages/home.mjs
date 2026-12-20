import { ICONS, phone } from "../layout.mjs";
import { POSVIEW_ART } from "../posview-art.mjs";

export default {
  path: "/",
  title: "홈",
  description: "네오솔루션은 VAN 서비스로 카드 가맹·단말기 개통부터 포스뷰(POS+CCTV), 식권 키오스크·성인인증 자판기 같은 무인 판매 장비 설치, A/S와 원격 지원까지 한 회사가 맡습니다.",
  body: `
<section class="hero"><div class="wrap">
  <div>
    <div class="eyebrow">VAN 서비스 · 매장 결제와 운영</div>
    <h1>카드 결제부터 무인 판매까지, 매장 운영을 한 회사에 맡기세요</h1>
    <p class="lead">네오솔루션은 VAN 서비스로 카드 가맹과 단말기를 개통하고, 포스뷰와 무인 판매 장비를 설치하고, 설치한 뒤에도 A/S와 원격 지원으로 매장을 돌봅니다.</p>
    <div class="acts"><a class="btn pri" href="/contact/">도입 문의</a><a class="btn sec" href="#services">하는 일 보기</a></div>
  </div>
  <div class="pic"><div class="phones">
    ${phone("/img/meal-idle.webp", "식권 키오스크 첫 화면")}
    ${phone("/img/vend-idle.webp", "성인인증 자판기 첫 화면", "lift")}
  </div></div>
</div></section>

<section class="band" id="services"><div class="wrap">
  <div class="sec-head"><h2>네오솔루션이 하는 일</h2><p class="lead">결제를 열고, 장비를 놓고, 계속 돌봅니다. 매장이 여러 업체를 따로 부를 필요가 없게 합니다.</p></div>
  <div class="grid g4">
    <a class="card" href="/van/"><div class="ico">${ICONS.card}</div><h3>VAN 서비스</h3><p>카드 가맹 개통, 단말기·POS 연동, 간편결제 추가, 정산 확인과 장애 대응까지.</p><span class="more">자세히 →</span></a>
    <a class="card" href="/posview/"><div class="ico">${ICONS.cctv}</div><h3>포스뷰</h3><p>POS 거래와 CCTV 영상을 한 화면에. 영수증 번호로 그 계산 장면을 바로 찾습니다.</p><span class="more">자세히 →</span></a>
    <a class="card" href="/unmanned/"><div class="ico">${ICONS.kiosk}</div><h3>무인 판매</h3><p>직접 개발한 식권 키오스크와 성인인증 자판기. 사람 없이도 결제와 판매가 됩니다.</p><span class="more">화면 보기 →</span></a>
    <a class="card" href="/support/"><div class="ico">${ICONS.tools}</div><h3>설치·A/S</h3><p>현장 설치와 사용 교육, 고장 접수, 원격 지원, 영수증·라벨 용지 같은 소모품.</p><span class="more">자세히 →</span></a>
  </div>
</div></section>

<section class="band alt"><div class="wrap split">
  <div>
    <div class="eyebrow">포스뷰 · 투게더 POS 연동</div>
    <h2>계산대에서 생긴 일, 영수증 번호 하나로 영상 확인</h2>
    <p class="lead" style="margin-top:14px">거스름돈 시비, 결제 취소, 반품, 매출 누락. 거래 목록에서 해당 영수증을 누르면 그 계산의 처음부터 끝까지 CCTV 영상이 바로 재생됩니다.</p>
    <ul class="check" style="margin:18px 0 24px"><li>영수증 번호·매출 구분·결제 수단으로 거래 찾기</li><li>결제 전에 취소된 등록만 골라 보기</li><li>휴대폰으로 실시간·녹화 영상 확인</li></ul>
    <a class="btn sec" href="/posview/">포스뷰 자세히</a>
  </div>
  <div>${POSVIEW_ART}</div>
</div></section>

<section class="band green"><div class="wrap">
  <div class="sec-head"><div class="eyebrow">직접 개발한 무인 판매 솔루션</div><h2>식권 키오스크와 성인인증 자판기</h2><p class="lead">판매 화면, 카드 결제 화면, 관리 프로그램까지 네오솔루션이 만들고 설치합니다.</p></div>
  <div class="phones" style="flex-wrap:wrap">
    ${phone("/img/meal-qty.webp", "식권 키오스크 수량 선택 화면")}
    ${phone("/img/meal-pay.webp", "식권 키오스크 카드 결제 화면")}
    ${phone("/img/vend-detail.webp", "성인인증 자판기 상품 상세 화면")}
    ${phone("/img/vend-pay.webp", "성인인증 자판기 결제 화면")}
  </div>
  <p style="margin:28px auto 0;text-align:center"><a class="btn sec" href="/unmanned/">화면 더 보기</a></p>
</div></section>

<section class="band"><div class="wrap">
  <div class="sec-head"><h2>도입은 네 단계로 끝납니다</h2></div>
  <ol class="steps">
    <li><b>상담</b><span>매장 업종과 필요한 결제·장비를 듣고 맞는 구성을 제안합니다.</span></li>
    <li><b>가맹·견적</b><span>VAN 가맹 서류를 대신 접수하고 장비 견적을 드립니다.</span></li>
    <li><b>설치·교육</b><span>현장에 설치하고 결제를 시험한 뒤 사용법을 알려 드립니다.</span></li>
    <li><b>A/S·원격 지원</b><span>문제가 생기면 원격으로 먼저 보고, 필요하면 방문합니다.</span></li>
  </ol>
</div></section>

<section class="band alt cta-band"><div class="wrap">
  <div><h2>매장에 맞는 구성을 알려 드릴게요</h2><p class="lead">문의를 남기시면 영업일 기준 하루 안에 연락드립니다.</p></div>
  <a class="btn pri" href="/contact/">도입 문의하기</a>
</div></section>
`,
};

