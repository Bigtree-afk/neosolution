-- 도입 문의. 문의 답변에만 쓰고 1년 뒤 지운다(src/cron.ts).
CREATE TABLE inquiries (
  id TEXT PRIMARY KEY,            -- ULID
  company TEXT NOT NULL,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  biz TEXT,
  region TEXT,
  topics TEXT NOT NULL,           -- 쉼표로 이은 관심 분야 키
  message TEXT NOT NULL,
  ip TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new', -- new | done
  mailed_at INTEGER,              -- 알림 메일 보낸 시각(Unix ms)
  created_at INTEGER NOT NULL     -- Unix ms
);
CREATE INDEX inquiries_ip ON inquiries (ip, created_at);
CREATE INDEX inquiries_created ON inquiries (created_at);

-- 사이트 자체 보호(src/lib/guard.ts)
CREATE TABLE web_events (
  id TEXT PRIMARY KEY, ip TEXT NOT NULL, kind TEXT NOT NULL, method TEXT, path TEXT, user_agent TEXT, at INTEGER NOT NULL
);
CREATE INDEX web_events_ip ON web_events (ip, kind, at);
CREATE TABLE blocked_ips (
  ip TEXT PRIMARY KEY, reason TEXT, created_at INTEGER NOT NULL, until INTEGER, hits INTEGER NOT NULL DEFAULT 0
);
