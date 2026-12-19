// 도입 문의 보내기. 주소의 ?topic= 은 관심 분야를 미리 체크한다.
{
  const f = document.getElementById("inq"), out = document.getElementById("result"), send = document.getElementById("send");
  const t = new URLSearchParams(location.search).get("topic");
  if (t) { const c = document.getElementById("t-" + t); if (c) c.checked = true; }
  const show = (ok, text) => { out.className = "msg " + (ok ? "ok" : "err"); out.textContent = text; };
  f.addEventListener("submit", async (e) => {
    e.preventDefault();
    const v = (id) => document.getElementById(id).value.trim();
    const topics = [...f.querySelectorAll("input[name=topics]:checked")].map((x) => x.value);
    if (!v("company") || !v("name") || !v("phone") || !v("message")) return show(false, "별표(*) 항목을 채워 주세요.");
    if (!topics.length) return show(false, "관심 분야를 하나 이상 골라 주세요.");
    if (!document.getElementById("agree").checked) return show(false, "개인정보 수집에 동의해 주세요.");
    send.disabled = true; send.textContent = "보내는 중…";
    try {
      const r = await fetch("/api/inquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({
        company: v("company"), name: v("name"), phone: v("phone"), email: v("email"), biz: v("biz"), region: v("region"),
        topics, message: v("message"), website: v("website"), agree: true }) });
      const j = await r.json().catch(() => ({}));
      if (r.ok) { f.reset(); show(true, "문의를 받았습니다. 영업일 기준 하루 안에 연락드리겠습니다."); }
      else show(false, j.message || "보내지 못했습니다. 잠시 뒤 다시 해 보시거나 info@neoretail.net 으로 메일 주세요.");
    } catch { show(false, "인터넷 연결을 확인해 주세요. info@neoretail.net 으로 메일 주셔도 됩니다."); }
    send.disabled = false; send.textContent = "문의 보내기";
  });
}
