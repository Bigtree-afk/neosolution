// 문의 알림 메일(Email Routing의 send_email). 한글 제목·본문은 UTF-8 base64로 싼다.
import { EmailMessage } from "cloudflare:email";

const b64 = (s: string) => {
  const bytes = new TextEncoder().encode(s);
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin);
};

export function buildMime(from: string, to: string, subject: string, text: string, replyTo?: string, id = crypto.randomUUID()) {
  const body = b64(text).replace(/.{76}/g, "$&\r\n");
  return [
    `From: =?UTF-8?B?${b64("네오솔루션 홈페이지")}?= <${from}>`,
    `To: ${to}`,
    ...(replyTo ? [`Reply-To: ${replyTo}`] : []),
    `Subject: =?UTF-8?B?${b64(subject)}?=`,
    `Message-ID: <${id}@neoretail.net>`,
    `Date: ${new Date().toUTCString()}`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=UTF-8",
    "Content-Transfer-Encoding: base64",
    "",
    body,
  ].join("\r\n");
}

export async function sendMail(binding: SendEmail, to: string, subject: string, text: string, replyTo?: string) {
  const from = "noreply@neoretail.net";
  await binding.send(new EmailMessage(from, to, buildMime(from, to, subject, text, replyTo)));
}
