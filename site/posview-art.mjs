// 포스뷰 그림: 왼쪽 POS 거래 목록, 오른쪽 그 거래의 CCTV 화면. 실제 영상 대신 그린 그림.
export const POSVIEW_ART = `<svg viewBox="0 0 560 380" role="img" aria-label="POS 거래 목록에서 영수증을 고르면 오른쪽에 계산대 CCTV 영상이 재생되는 그림" style="width:100%;height:auto">
<rect x="0" y="0" width="560" height="380" rx="18" fill="#1b1f1d"/>
<rect x="14" y="14" width="532" height="352" rx="10" fill="#f3f1eb"/>
<rect x="14" y="14" width="532" height="34" rx="10" fill="#0f5132"/><rect x="14" y="36" width="532" height="12" fill="#0f5132"/>
<text x="30" y="37" font-size="14" font-weight="700" fill="#fff" font-family="Pretendard,sans-serif">매출 영상 조회</text>
<g font-family="Pretendard,sans-serif" font-size="12" fill="#3f3f46">
<rect x="26" y="60" width="210" height="294" rx="8" fill="#fff" stroke="#e7e4dc"/>
<text x="38" y="82" font-weight="700" fill="#0b2e1f">영수증 · 시각 · 금액</text>
<g>
<rect x="32" y="92" width="198" height="30" rx="6" fill="#fff"/><text x="40" y="111">0641  22:06:15  20,000</text>
<rect x="32" y="124" width="198" height="30" rx="6" fill="#e7f3ec" stroke="#0f5132"/><text x="40" y="143" font-weight="700" fill="#0f5132">0642  22:06:46   6,000</text>
<rect x="32" y="156" width="198" height="30" rx="6" fill="#fff"/><text x="40" y="175">0649  22:20:35  31,000</text>
<rect x="32" y="188" width="198" height="30" rx="6" fill="#fff"/><text x="40" y="207">0652  22:31:16  13,000</text>
<rect x="32" y="220" width="198" height="30" rx="6" fill="#fff"/><text x="40" y="239">0653  22:32:16  21,000</text>
</g>
<rect x="38" y="270" width="86" height="30" rx="6" fill="#0f5132"/><text x="54" y="290" fill="#fff" font-weight="700">매출 조회</text>
<rect x="132" y="270" width="86" height="30" rx="6" fill="#fff" stroke="#d6d2c6"/><text x="148" y="290">취소 조회</text>
<text x="38" y="330" fill="#6b6b72">반품 · 현금 · 카드 · 상품권</text>
</g>
<rect x="248" y="60" width="286" height="210" rx="8" fill="#26302b"/>
<rect x="248" y="200" width="286" height="70" fill="#3a4540"/>
<rect x="300" y="170" width="150" height="40" rx="4" fill="#5b6a62"/>
<rect x="318" y="120" width="50" height="40" rx="4" fill="#1b1f1d"/><rect x="323" y="125" width="40" height="28" fill="#7fb59a"/>
<circle cx="470" cy="120" r="20" fill="#c9b8a3"/><path d="M440 200c4-38 56-38 60 0z" fill="#8a6f5a"/>
<circle cx="285" cy="128" r="16" fill="#d8c6b0"/><path d="M258 200c3-34 52-34 54 0z" fill="#4f6b5e"/>
<rect x="420" y="168" width="38" height="16" rx="3" fill="#e9e3d6"/>
<text x="258" y="80" font-size="12" fill="#e7f3ec" font-family="ui-monospace,monospace">CAM 01  22:06:44</text>
<circle cx="520" cy="76" r="5" fill="#e5484d"/>
<rect x="248" y="282" width="286" height="72" rx="8" fill="#fff" stroke="#e7e4dc"/>
<g font-family="Pretendard,sans-serif" font-size="12" fill="#3f3f46">
<text x="262" y="304" font-weight="700" fill="#0b2e1f">영수증 0642 · 카드 6,000원</text>
<rect x="262" y="318" width="258" height="8" rx="4" fill="#e7e4dc"/><rect x="262" y="318" width="120" height="8" rx="4" fill="#0f5132"/>
<text x="262" y="344">계산 시작부터 끝까지 재생 중</text>
</g>
</svg>`;
