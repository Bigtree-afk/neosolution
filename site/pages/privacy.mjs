import { COMPANY } from "../layout.mjs";

export default {
  path: "/privacy/",
  title: "개인정보처리방침",
  description: "네오솔루션 홈페이지 개인정보처리방침",
  body: `
<section class="page-head"><div class="wrap"><h1>개인정보처리방침</h1><p class="lead">${COMPANY.name}(이하 "회사")는 홈페이지 문의에 답하는 데 필요한 정보만 받습니다.</p></div></section>
<section class="band" style="padding-top:0"><div class="wrap prose" style="max-width:820px">
<h2>1. 받는 정보와 목적</h2>
<p>도입 문의 양식에서 상호, 담당자 이름, 연락처, 이메일(선택), 업종, 지역(선택), 문의 내용을 받습니다. 문의에 답하고 상담·견적·A/S를 진행하는 데에만 씁니다. 부정 이용을 막기 위해 접속 IP 주소를 함께 기록합니다.</p>
<h2>2. 보관 기간</h2>
<p>문의를 받은 날부터 1년 동안 보관한 뒤 지웁니다. 계약으로 이어진 경우에는 관련 법령이 정한 기간 동안 보관합니다.</p>
<h2>3. 제3자 제공</h2>
<p>받은 정보를 다른 회사에 제공하지 않습니다. 법령에 따른 요청이 있는 경우는 예외입니다.</p>
<h2>4. 처리 위탁</h2>
<p>홈페이지와 문의 저장은 Cloudflare, Inc.의 클라우드 서비스를 이용합니다. 문의 알림은 회사 이메일로 전달됩니다.</p>
<h2>5. 정보 주체의 권리</h2>
<p>보낸 문의의 확인, 수정, 삭제를 요청할 수 있습니다. 아래 연락처로 알려 주시면 바로 처리합니다.</p>
<h2>6. 개인정보 보호 책임자</h2>
<p>대표 ${COMPANY.ceo} · <a href="mailto:${COMPANY.email}">${COMPANY.email}</a></p>
<h2>7. 시행일</h2>
<p>이 방침은 2026년 12월 시행합니다.</p>
</div></section>
`,
};
