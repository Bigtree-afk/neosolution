import { ICONS } from "../layout.mjs";
import { POSVIEW_ART } from "../posview-art.mjs";

export default {
  path: "/posview/",
  title: "포스뷰 · POS + CCTV 영상",
  description: "포스뷰는 POS 거래 내역과 CCTV 영상을 한 화면에서 보는 솔루션입니다. 투게더 POS와 연동해 영수증 번호로 그 계산 장면을 바로 재생합니다.",
  body: `
<section class="page-head"><div class="wrap split">
  <div>
    <div class="eyebrow">포스뷰 · 투게더 POS 연동</div>
    <h1>POS 거래와 CCTV 영상을 한 화면에서</h1>
    <p class="lead">영수증 번호를 넣거나 거래 목록에서 한 건을 누르면, 그 계산의 처음부터 끝까지 영상이 바로 재생됩니다. 녹화기를 뒤져 시간을 맞출 필요가 없습니다.</p>
    <div class="acts" style="display:flex;gap:10px;flex-wrap:wrap;margin-top:24px"><a class="btn pri" href="/contact/?topic=posview">포스뷰 설치 문의</a></div>
  </div>
  <div>${POSVIEW_ART}</div>
</div></section>

<section class="band alt"><div class="wrap">
  <div class="sec-head"><h2>찾는 방법은 세 가지입니다</h2></div>
  <div class="grid g3">
    <div class="card"><h3>영수증으로 찾기</h3><p>영수증 번호를 넣고 조회하면 그 거래가 나오고, 누르면 해당 계산 영상이 재생됩니다.</p><ul class="check" style="margin-top:8px"><li>구매자와 분쟁이 생겼을 때</li><li>거스름돈을 줬는지 확인할 때</li><li>구매 내역을 다시 확인해 달라고 할 때</li></ul></div>
    <div class="card"><h3>조건으로 찾기</h3><p>정상·반품 같은 매출 구분, 현금·카드·상품권 같은 결제 수단으로 거래를 골라 봅니다.</p><ul class="check" style="margin-top:8px"><li>마감 금액이 맞지 않을 때</li><li>반품 사유를 확인할 때</li><li>포인트가 지나치게 쌓였을 때</li></ul></div>
    <div class="card"><h3>결제 전 취소 찾기</h3><p>결제가 끝나기 전에 지운 등록·주문만 따로 모아 봅니다. 마감 금액만으로는 보이지 않는 문제를 찾습니다.</p><ul class="check" style="margin-top:8px"><li>매출이 갑자기 줄었을 때</li><li>재고가 비는데 이유를 모를 때</li></ul></div>
  </div>
</div></section>

<section class="band"><div class="wrap split rev">
  <div>
    <h2>구성</h2>
    <p class="lead" style="margin-top:12px">계산대 카메라와 POS 화면을 같은 녹화기에 담고, 시간을 맞춰 거래와 영상을 이어 줍니다.</p>
  </div>
  <table class="tbl">
    <tr><th>녹화기</th><td>HD 녹화기(4·8·16채널). POS와 시간을 맞추고, 요청한 거래의 영상을 꺼내 줍니다.</td></tr>
    <tr><th>POS 화면 연결</th><td>POS 화면을 HD로 녹화기에 보내는 변환기. 계산 장면과 POS 화면을 나란히 봅니다.</td></tr>
    <tr><th>카메라</th><td>계산대·매장·외곽용 돔·적외선 카메라. 기존 동축 배선을 그대로 써서 HD로 바꿀 수 있습니다.</td></tr>
    <tr><th>조회 프로그램</th><td>거래 검색·정렬, 거래별 영상 재생. 카메라와 POS가 여러 대여도 관련 채널만 골라 재생합니다.</td></tr>
    <tr><th>휴대폰</th><td>밖에서도 실시간 영상과 녹화 영상을 봅니다.</td></tr>
  </table>
</div></section>

<section class="band green"><div class="wrap">
  <div class="sec-head"><h2>이런 매장에 맞습니다</h2></div>
  <div class="grid g3">
    <div><h3>계산대가 여럿인 마트</h3><p>직원이 여럿이어도 어느 계산대, 어느 거래인지 바로 찾습니다.</p></div>
    <div><h3>현금 거래가 많은 매장</h3><p>거스름돈·현금 마감 차이를 영상으로 확인합니다.</p></div>
    <div><h3>주인이 자리를 비우는 매장</h3><p>휴대폰으로 실시간 영상을 보고, 문제가 생긴 거래만 골라 봅니다.</p></div>
  </div>
  <p class="note" style="color:#b7d7c4;margin-top:28px">포스뷰는 ㈜에이치엘아이티의 POS-VIEW 솔루션입니다. 네오솔루션은 투게더 POS 매장을 기준으로 설치·연동합니다. 견적은 카메라 수와 채널에 따라 달라집니다.</p>
</div></section>
`,
};
