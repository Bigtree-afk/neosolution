// 네오포스 기획·화면 설계 검토 페이지(/neopos.html)의 서버.
// 화면 내용과 의견은 D1(NEOPOS_DB)에 있고, 이 저장소에는 들어 있지 않다.
// 필요한 설정: D1 바인딩 NEOPOS_DB, 비밀값 NEOPOS_PASSWORD(직원 공용), NEOPOS_ADMIN(관리자·화면 올리기).

const STATUSES = ['new', 'adopted', 'hold', 'rejected', 'done'];
const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS np_kv (k TEXT PRIMARY KEY, v TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS np_boards (id TEXT PRIMARY KEY, hash TEXT NOT NULL, html TEXT NOT NULL, thumb TEXT)`,
  `CREATE TABLE IF NOT EXISTS np_comments (
     id INTEGER PRIMARY KEY AUTOINCREMENT, board TEXT NOT NULL, x REAL, y REAL,
     author TEXT NOT NULL, body TEXT NOT NULL, created TEXT NOT NULL, bhash TEXT, ver TEXT,
     parent INTEGER, status TEXT NOT NULL DEFAULT 'new', decision TEXT, decided_by TEXT, decided_at TEXT,
     okey TEXT, deleted INTEGER NOT NULL DEFAULT 0)`,
  `CREATE INDEX IF NOT EXISTS np_comments_board ON np_comments (board, deleted)`,
  `CREATE TABLE IF NOT EXISTS np_tries (ip TEXT NOT NULL, at INTEGER NOT NULL)`,
];
let ready = false;

const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers } });
const fail = (status, error, message) => json({ error, message }, status);
const enc = new TextEncoder();

async function hmac(key, text) {
  const k = await crypto.subtle.importKey('raw', enc.encode(key), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', k, enc.encode(text));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
// 길이와 내용을 드러내지 않도록 양쪽을 같은 키로 서명한 뒤 비교한다.
async function same(a, b) {
  const [x, y] = await Promise.all([hmac('cmp', String(a)), hmac('cmp', String(b))]);
  let d = 0;
  for (let i = 0; i < x.length; i++) d |= x.charCodeAt(i) ^ y.charCodeAt(i);
  return d === 0;
}
const signKey = (env) => env.NEOPOS_ADMIN + '|' + env.NEOPOS_PASSWORD;
async function makeToken(env, role) {
  const body = role + '.' + (Date.now() + 30 * 864e5);
  return body + '.' + (await hmac(signKey(env), body));
}
async function readRole(env, request) {
  const m = /(?:^|;\s*)neopos=([^;]+)/.exec(request.headers.get('cookie') || '');
  if (!m) return null;
  const [role, exp, sig] = m[1].split('.');
  if (!role || !exp || !sig || Number(exp) < Date.now()) return null;
  if (!(await same(sig, await hmac(signKey(env), role + '.' + exp)))) return null;
  return role === 'admin' ? 'admin' : 'viewer';
}
async function isUploader(env, request) {
  const h = request.headers.get('authorization') || '';
  return h.startsWith('Bearer ') && (await same(h.slice(7), env.NEOPOS_ADMIN));
}
const clean = (s, max) => String(s == null ? '' : s).replace(/\u0000/g, '').trim().slice(0, max);
const kstNow = () => new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 16).replace('T', ' ');
const pub = (r, admin) => ({
  id: r.id, board: r.board, x: r.x, y: r.y, author: r.author, body: r.body, created: r.created, bhash: r.bhash,
  parent: r.parent, status: r.status, decision: r.decision, decided_by: r.decided_by, decided_at: r.decided_at,
});

export async function onRequest({ request, env, params }) {
  const path = (params.path || []).join('/');
  const method = request.method;
  if (!env.NEOPOS_DB || !env.NEOPOS_PASSWORD || !env.NEOPOS_ADMIN) return fail(503, 'setup', '서버 설정(NEOPOS_DB, NEOPOS_PASSWORD, NEOPOS_ADMIN)이 아직 끝나지 않았습니다.');
  const db = env.NEOPOS_DB;
  if (!ready) { await db.batch(SCHEMA.map((s) => db.prepare(s))); ready = true; }
  if (method !== 'GET' && !(request.headers.get('content-type') || '').includes('application/json')) return fail(415, 'type', 'JSON으로 보내 주세요.');
  const body = method === 'GET' ? null : await request.json().catch(() => ({}));

  // ---- 화면 올리기 (파이프라인 전용, Bearer NEOPOS_ADMIN)
  if (path.startsWith('admin/')) {
    if (!(await isUploader(env, request))) return fail(401, 'auth', '올리기 권한이 없습니다.');
    if (path === 'admin/state' && method === 'GET') {
      const rows = await db.prepare('SELECT id, hash FROM np_boards').all();
      return json({ boards: Object.fromEntries(rows.results.map((r) => [r.id, r.hash])) });
    }
    if (path === 'admin/board' && method === 'PUT') {
      const id = clean(body.id, 80), hash = clean(body.hash, 80);
      if (!/^[a-z0-9-]+$/.test(id) || !hash || typeof body.html !== 'string') return fail(400, 'bad', 'id, hash, html이 필요합니다.');
      await db.prepare('INSERT INTO np_boards (id, hash, html, thumb) VALUES (?1, ?2, ?3, ?4) ON CONFLICT(id) DO UPDATE SET hash = ?2, html = ?3, thumb = ?4')
        .bind(id, hash, body.html, typeof body.thumb === 'string' ? body.thumb : null).run();
      return json({ ok: true });
    }
    if (path === 'admin/manifest' && method === 'PUT') {
      const m = body.manifest;
      if (!m || !Array.isArray(m.boards) || !m.version) return fail(400, 'bad', 'manifest가 필요합니다.');
      const have = new Set((await db.prepare('SELECT id FROM np_boards').all()).results.map((r) => r.id));
      const want = new Set(m.boards.map((b) => b.id));
      const missing = [...want].filter((id) => !have.has(id));
      if (missing.length) return fail(409, 'missing', '아직 올라오지 않은 화면: ' + missing.slice(0, 5).join(', '));
      const drop = [...have].filter((id) => !want.has(id));
      const stmts = [db.prepare('INSERT INTO np_kv (k, v) VALUES (?1, ?2) ON CONFLICT(k) DO UPDATE SET v = ?2').bind('manifest', JSON.stringify(m))];
      for (const id of drop) stmts.push(db.prepare('DELETE FROM np_boards WHERE id = ?1').bind(id));
      await db.batch(stmts); // 의견(np_comments)은 건드리지 않는다
      return json({ ok: true, boards: want.size, removed: drop.length });
    }
    return fail(404, 'none', '없는 주소입니다.');
  }

  // ---- 들어오기
  if (path === 'login' && method === 'POST') {
    const ip = request.headers.get('cf-connecting-ip') || 'x';
    const since = Date.now() - 10 * 60 * 1000;
    const n = await db.prepare('SELECT COUNT(*) AS n FROM np_tries WHERE ip = ?1 AND at > ?2').bind(ip, since).first();
    if (n && n.n >= 10) return fail(429, 'slow', '여러 번 틀렸습니다. 10분 뒤에 다시 해 주세요.');
    const pw = String(body.password || '');
    const role = (await same(pw, env.NEOPOS_ADMIN)) ? 'admin' : (await same(pw, env.NEOPOS_PASSWORD)) ? 'viewer' : null;
    if (!role) {
      await db.batch([db.prepare('INSERT INTO np_tries (ip, at) VALUES (?1, ?2)').bind(ip, Date.now()), db.prepare('DELETE FROM np_tries WHERE at < ?1').bind(since)]);
      return fail(401, 'auth', '비밀번호가 맞지 않습니다.');
    }
    return json({ role }, 200, { 'set-cookie': `neopos=${await makeToken(env, role)}; Path=/; Max-Age=${30 * 86400}; HttpOnly; Secure; SameSite=Lax` });
  }
  if (path === 'logout' && method === 'POST') return json({ ok: true }, 200, { 'set-cookie': 'neopos=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax' });

  const role = await readRole(env, request);
  if (!role) return fail(401, 'auth', '비밀번호를 넣어 주세요.');
  const admin = role === 'admin';

  if (path === 'manifest' && method === 'GET') {
    const row = await db.prepare("SELECT v FROM np_kv WHERE k = 'manifest'").first();
    const counts = await db.prepare("SELECT board, COUNT(*) AS total, SUM(CASE WHEN status = 'new' THEN 1 ELSE 0 END) AS fresh FROM np_comments WHERE deleted = 0 AND parent IS NULL GROUP BY board").all();
    return json({ role, manifest: row ? JSON.parse(row.v) : null, counts: Object.fromEntries(counts.results.map((r) => [r.board, { total: r.total, fresh: r.fresh }])) });
  }
  let m;
  if ((m = /^board\/([a-z0-9-]+)$/.exec(path)) && method === 'GET') {
    const row = await db.prepare('SELECT html FROM np_boards WHERE id = ?1').bind(m[1]).first();
    if (!row) return new Response('없는 화면입니다.', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } });
    return new Response(row.html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'private, no-cache', 'x-frame-options': 'SAMEORIGIN', 'x-robots-tag': 'noindex' } });
  }
  if ((m = /^thumb\/([a-z0-9-]+)$/.exec(path)) && method === 'GET') {
    const row = await db.prepare('SELECT thumb FROM np_boards WHERE id = ?1').bind(m[1]).first();
    if (!row || !row.thumb) return new Response('', { status: 404 });
    const bin = Uint8Array.from(atob(row.thumb), (c) => c.charCodeAt(0));
    return new Response(bin, { headers: { 'content-type': 'image/jpeg', 'cache-control': 'private, max-age=31536000, immutable' } });
  }
  if (path === 'comments' && method === 'GET') {
    const u = new URL(request.url);
    const rows = u.searchParams.has('all')
      ? await db.prepare('SELECT * FROM np_comments WHERE deleted = 0 ORDER BY id').all()
      : await db.prepare('SELECT * FROM np_comments WHERE deleted = 0 AND board = ?1 ORDER BY id').bind(clean(u.searchParams.get('board'), 80)).all();
    return json({ comments: rows.results.map((r) => pub(r, admin)) });
  }
  if (path === 'comments' && method === 'POST') {
    const text = clean(body.body, 4000), author = clean(body.author, 40), board = clean(body.board, 80);
    if (!text || !author) return fail(400, 'bad', '이름과 내용을 적어 주세요.');
    if (board && !/^[a-z0-9-]+$/.test(board)) return fail(400, 'bad', '화면 이름이 올바르지 않습니다.');
    const num = (v) => (typeof v === 'number' && v >= 0 && v <= 1 ? v : null);
    const x = num(body.x), y = num(body.y);
    let parent = null;
    if (body.parent != null) {
      const p = await db.prepare('SELECT id, board, parent FROM np_comments WHERE id = ?1 AND deleted = 0').bind(Number(body.parent)).first();
      if (!p || p.parent != null || p.board !== board) return fail(400, 'bad', '답글을 달 의견을 찾지 못했습니다.');
      parent = p.id;
    }
    const okey = crypto.randomUUID();
    const bhash = board ? ((await db.prepare('SELECT hash FROM np_boards WHERE id = ?1').bind(board).first()) || {}).hash || null : null;
    const r = await db.prepare('INSERT INTO np_comments (board, x, y, author, body, created, bhash, parent, okey) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9) RETURNING *')
      .bind(board, parent ? null : x, parent ? null : (x == null ? null : y), author, text, kstNow(), bhash, parent, okey).first();
    return json({ comment: pub(r, admin), okey });
  }
  if ((m = /^comments\/(\d+)$/.exec(path))) {
    const id = Number(m[1]);
    const row = await db.prepare('SELECT * FROM np_comments WHERE id = ?1 AND deleted = 0').bind(id).first();
    if (!row) return fail(404, 'none', '없는 의견입니다.');
    if (method === 'PATCH') {
      if (!admin) return fail(403, 'role', '채택 여부는 관리자만 정합니다.');
      const status = STATUSES.includes(body.status) ? body.status : row.status;
      const decision = body.decision === undefined ? row.decision : clean(body.decision, 2000);
      const r = await db.prepare('UPDATE np_comments SET status = ?1, decision = ?2, decided_by = ?3, decided_at = ?4 WHERE id = ?5 RETURNING *')
        .bind(status, decision, clean(body.by, 40) || '관리자', kstNow(), id).first();
      return json({ comment: pub(r, admin) });
    }
    if (method === 'DELETE') {
      if (!admin && !(body.okey && row.okey && (await same(body.okey, row.okey)))) return fail(403, 'role', '쓴 사람(같은 브라우저)이나 관리자만 지울 수 있습니다.');
      await db.prepare('UPDATE np_comments SET deleted = 1 WHERE id = ?1 OR parent = ?1').bind(id).run();
      return json({ ok: true });
    }
  }
  return fail(404, 'none', '없는 주소입니다.');
}
