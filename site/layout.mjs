// 모든 페이지가 같이 쓰는 머리말·바닥글. 회사 정보는 여기 한 곳에서 고친다.
export const COMPANY = {
  name: "주식회사 네오솔루션",
  ceo: "정치은",
  bizNo: "308-86-03278",
  address: "경기도 남양주시 별내중앙로 26, 10층 1002호-389호",
  tel: "02-925-9282",
  email: "info@neoretail.net",
};

export const NAV = [
  ["/van/", "VAN 서비스"],
  ["/posview/", "포스뷰"],
  ["/unmanned/", "무인 판매"],
  ["/support/", "설치·A/S"],
  ["/about/", "회사소개"],
];

const LOGO = `<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="9" fill="#0f5132"/><path d="M9 23V9l14 14V9" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export function page({ path, title, description, body, script = "" }) {
  const full = path === "/" ? "네오솔루션 | VAN 서비스 · 매장 결제와 무인 판매" : `${title} | 네오솔루션`;
  const nav = NAV.map(([href, label]) => `<a href="${href}"${path.startsWith(href) ? ' aria-current="page"' : ""}>${label}</a>`).join("");
  return `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="https://www.neoretail.net${path}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="네오솔루션">
<meta property="og:title" content="${esc(full)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="https://www.neoretail.net${path}">
<meta property="og:locale" content="ko_KR">
<meta name="theme-color" content="#0f5132">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="/css/site.css?v=__V__">
</head>
<body>
<header class="top"><div class="wrap">
<a class="logo" href="/">${LOGO}<span>네오솔루션</span></a>
<button class="menu-btn" type="button" aria-label="메뉴" aria-expanded="false" aria-controls="nav">≡</button>
<nav class="nav" id="nav" aria-label="주 메뉴">${nav}</nav>
<a class="btn pri cta" href="/contact/">도입 문의</a>
</div></header>
<main>
${body}
</main>
<footer class="foot"><div class="wrap">
<div><b>네오솔루션</b><p style="margin-top:10px">VAN 서비스로 매장의 카드 결제를 열고, 포스뷰·무인 판매 장비를 설치하고, 설치한 뒤에도 A/S와 원격 지원으로 돌봅니다.</p></div>
<div><b>서비스</b><ul>${NAV.slice(0, 4).map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join("")}</ul></div>
<div><b>회사</b><ul><li><a href="/about/">회사소개</a></li><li><a href="/contact/">도입 문의</a></li><li><a href="/privacy/">개인정보처리방침</a></li></ul></div>
<div class="copy">${COMPANY.name} · 대표 ${COMPANY.ceo} · 사업자등록번호 ${COMPANY.bizNo}<br>${COMPANY.address} · 전화 <a href="tel:${COMPANY.tel.replace(/-/g, "")}">${COMPANY.tel}</a> · <a href="mailto:${COMPANY.email}">${COMPANY.email}</a><br>© ${new Date().getFullYear()} NeoSolution. All rights reserved.</div>
</div></footer>
<script src="/js/site.js?v=__V__" defer></script>${script}
</body>
</html>
`;
}

export const ICONS = {
  card: `<svg viewBox="0 0 24 24"><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19M6.5 15h4"/></svg>`,
  cctv: `<svg viewBox="0 0 24 24"><path d="M3 7l12 4-2 5L3 12z"/><path d="M15 11l4 1.5M7 13.5V19M4 19h6"/><circle cx="18.5" cy="7" r="2"/></svg>`,
  kiosk: `<svg viewBox="0 0 24 24"><rect x="6" y="2.5" width="12" height="19" rx="2"/><rect x="8.5" y="5" width="7" height="8" rx="1"/><path d="M9 16.5h6M10 19h4"/></svg>`,
  tools: `<svg viewBox="0 0 24 24"><path d="M14.5 6.5a4 4 0 0 0-5.3 5.3L3.5 17.5l3 3 5.7-5.7a4 4 0 0 0 5.3-5.3l-2.5 2.5-2.5-.5-.5-2.5z"/></svg>`,
  pos: `<svg viewBox="0 0 24 24"><rect x="3" y="3.5" width="18" height="11" rx="1.8"/><path d="M10 14.5l-1 4h6l-1-4M7 20.5h10"/></svg>`,
  shield: `<svg viewBox="0 0 24 24"><path d="M12 2.8l8 3v5.7c0 5-3.4 8.6-8 9.9-4.6-1.3-8-4.9-8-9.9V5.8z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>`,
  qr: `<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3M21 14v7h-4M14 18v3"/></svg>`,
  remote: `<svg viewBox="0 0 24 24"><rect x="2.5" y="4" width="19" height="12.5" rx="2"/><path d="M8 20.5h8M12 16.5v4M8.5 10.5l2.5 2.5 4.5-4.5"/></svg>`,
  box: `<svg viewBox="0 0 24 24"><path d="M3 7.5L12 3l9 4.5v9L12 21l-9-4.5z"/><path d="M3 7.5l9 4.5 9-4.5M12 12v9"/></svg>`,
};

export const phone = (src, alt, cls = "") => `<figure class="dev ${cls}"><img src="${src}" alt="${esc(alt)}" width="540" height="960" loading="lazy"></figure>`;
