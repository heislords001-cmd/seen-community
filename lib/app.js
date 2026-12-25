'use strict';
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const WHATSAPP = (process.env.SEEN_WHATSAPP || '2349030907173').replace(/\D/g, '');
const MAX_FILE = 3.5 * 1024 * 1024;
const CRAFTS = ['Designer','Tailor','Model','Artist','Photographer','Videographer','Editor','Musician','Beat maker','Stylist','Makeup artist','Hair artist','Writer','Dancer','Web designer','Marketer'];

// ---------- store ----------
let pool = null, dbReady = null;
function getPool() {
  if (!process.env.DATABASE_URL) return null;
  if (!pool) { const { Pool } = require('pg'); pool = new Pool({ connectionString: process.env.DATABASE_URL, ssl: /localhost|127\.0\.0\.1/.test(process.env.DATABASE_URL) ? false : { rejectUnauthorized: false }, max: 3 }); }
  return pool;
}
async function initDb() {
  const p = getPool(); if (!p) return;
  if (!dbReady) dbReady = (async () => {
    await p.query(`CREATE TABLE IF NOT EXISTS seen_admin (id int PRIMARY KEY, pass_hash text NOT NULL, salt text NOT NULL)`);
    await p.query(`CREATE TABLE IF NOT EXISTS seen_sessions (token_hash text PRIMARY KEY, expires_at timestamptz NOT NULL)`);
    await p.query(`CREATE TABLE IF NOT EXISTS seen_posts (id text PRIMARY KEY, title text NOT NULL, craft text NOT NULL, credits text NOT NULL, caption text NOT NULL DEFAULT '', media_type text NOT NULL DEFAULT 'text', mime text, media bytea, link_url text, spotlight boolean NOT NULL DEFAULT false, created_at timestamptz NOT NULL DEFAULT now())`);
  })();
  await dbReady;
}
// file store (local dev / tests only)
const DATA_FILE = process.env.SEEN_DATA_FILE || path.join(__dirname, '..', '.data', 'store.json');
function fileLoad() { try { return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')); } catch { return { admin: null, sessions: {}, posts: [] }; } }
function fileSave(d) { fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true }); fs.writeFileSync(DATA_FILE, JSON.stringify(d)); }

const store = {
  async getAdmin() { const p = getPool(); if (!p) return fileLoad().admin; await initDb(); const r = await p.query('SELECT pass_hash, salt FROM seen_admin WHERE id=1'); return r.rows[0] ? { hash: r.rows[0].pass_hash, salt: r.rows[0].salt } : null; },
  async setAdmin(hash, salt) { const p = getPool(); if (!p) { const d = fileLoad(); if (d.admin) return false; d.admin = { hash, salt }; fileSave(d); return true; } await initDb(); const r = await p.query('INSERT INTO seen_admin(id,pass_hash,salt) VALUES(1,$1,$2) ON CONFLICT(id) DO NOTHING', [hash, salt]); return r.rowCount === 1; },
  async addSession(th, exp) { const p = getPool(); if (!p) { const d = fileLoad(); d.sessions[th] = exp; fileSave(d); return; } await initDb(); await p.query('INSERT INTO seen_sessions VALUES($1,$2) ON CONFLICT(token_hash) DO UPDATE SET expires_at=$2', [th, new Date(exp)]); },
  async hasSession(th) { const p = getPool(); if (!p) { const d = fileLoad(); return !!(d.sessions[th] && d.sessions[th] > Date.now()); } await initDb(); const r = await p.query('SELECT 1 FROM seen_sessions WHERE token_hash=$1 AND expires_at>now()', [th]); return r.rowCount > 0; },
  async delSession(th) { const p = getPool(); if (!p) { const d = fileLoad(); delete d.sessions[th]; fileSave(d); return; } await initDb(); await p.query('DELETE FROM seen_sessions WHERE token_hash=$1', [th]); },
  async listPosts() { const p = getPool(); if (!p) return fileLoad().posts.map(({ media, ...rest }) => rest).sort((a,b)=>b.created_at-a.created_at);
    await initDb(); const r = await p.query('SELECT id,title,craft,credits,caption,media_type,mime,link_url,spotlight,created_at FROM seen_posts ORDER BY spotlight DESC, created_at DESC');
    return r.rows.map(x => ({ ...x, created_at: new Date(x.created_at).getTime() })); },
  async getMedia(id) { const p = getPool(); if (!p) { const post = fileLoad().posts.find(x => x.id === id); return post && post.media ? { mime: post.mime, buf: Buffer.from(post.media, 'base64') } : null; }
    await initDb(); const r = await p.query('SELECT mime, media FROM seen_posts WHERE id=$1', [id]); return r.rows[0] && r.rows[0].media ? { mime: r.rows[0].mime, buf: r.rows[0].media } : null; },
  async addPost(post) { const p = getPool(); if (!p) { const d = fileLoad(); d.posts.push(post); fileSave(d); return; } await initDb();
    await p.query('INSERT INTO seen_posts(id,title,craft,credits,caption,media_type,mime,media,link_url,spotlight) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)',
      [post.id, post.title, post.craft, post.credits, post.caption, post.media_type, post.mime, post.media ? Buffer.from(post.media, 'base64') : null, post.link_url, post.spotlight]); },
  async updatePost(id, f) { const p = getPool(); if (!p) { const d = fileLoad(); const post = d.posts.find(x => x.id === id); if (!post) return false; Object.assign(post, f); fileSave(d); return true; } await initDb();
    const r = await p.query('UPDATE seen_posts SET title=$2,craft=$3,credits=$4,caption=$5,link_url=$6,spotlight=$7 WHERE id=$1', [id, f.title, f.craft, f.credits, f.caption, f.link_url, f.spotlight]); return r.rowCount > 0; },
  async deletePost(id) { const p = getPool(); if (!p) { const d = fileLoad(); const n = d.posts.length; d.posts = d.posts.filter(x => x.id !== id); fileSave(d); return d.posts.length < n; } await initDb(); const r = await p.query('DELETE FROM seen_posts WHERE id=$1', [id]); return r.rowCount > 0; },
};

// ---------- helpers ----------
function hashPass(pass, salt) { return crypto.scryptSync(pass, salt, 64).toString('hex'); }
function tokenHash(t) { return crypto.createHash('sha256').update(t).digest('hex'); }
function cookies(req) { const o = {}; (req.headers.cookie || '').split(';').forEach(c => { const i = c.indexOf('='); if (i > 0) o[c.slice(0, i).trim()] = decodeURIComponent(c.slice(i + 1).trim()); }); return o; }
async function isAdmin(req) { const t = cookies(req).seen_admin; return t ? store.hasSession(tokenHash(t)) : false; }
function send(res, code, body, type) { res.statusCode = code; res.setHeader('Content-Type', type || 'application/json'); res.setHeader('X-Content-Type-Options', 'nosniff'); res.end(typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body)); }
function readBody(req) { return new Promise((resolve, reject) => { let size = 0; const chunks = []; req.on('data', c => { size += c.length; if (size > 5 * 1024 * 1024) { reject(new Error('Too big. Keep files under 3.5MB.')); req.destroy(); } else chunks.push(c); }); req.on('end', () => { try { resolve(chunks.length ? JSON.parse(Buffer.concat(chunks).toString()) : {}); } catch { reject(new Error('Bad request.')); } }); req.on('error', reject); }); }
const clean = (v, max) => String(v || '').trim().slice(0, max);
function validatePost(b, withMedia) {
  const f = { title: clean(b.title, 90), craft: CRAFTS.includes(b.craft) ? b.craft : 'Designer', credits: clean(b.credits, 140), caption: clean(b.caption, 240), link_url: clean(b.link_url, 500) || null, spotlight: !!b.spotlight };
  if (!f.title || !f.credits) throw new Error('Title and credits are needed.');
  if (f.link_url && !/^https?:\/\//i.test(f.link_url)) throw new Error('Link must start with http.');
  if (withMedia) {
    f.media_type = ['image','video','audio','text'].includes(b.media_type) ? b.media_type : 'text';
    f.mime = clean(b.mime, 80) || null; f.media = b.media || null;
    if (f.media_type !== 'text') {
      if (!f.media || !f.mime || !f.mime.startsWith(f.media_type + '/')) throw new Error('Pick a file that matches the type.');
      if (Buffer.from(f.media, 'base64').length > MAX_FILE) throw new Error('File too big. Max 3.5MB.');
    } else { f.media = null; f.mime = null; }
  }
  return f;
}
async function startSession(res) {
  const t = crypto.randomBytes(32).toString('hex');
  await store.addSession(tokenHash(t), Date.now() + 30 * 24 * 3600 * 1000);
  res.setHeader('Set-Cookie', `seen_admin=${t}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${30*24*3600}${process.env.NODE_ENV === 'production' || process.env.VERCEL ? '; Secure' : ''}`);
}

// ---------- page ----------
const { page } = require('./page');

// ---------- handler ----------
async function handler(req, res) {
  const url = new URL(req.url, 'http://x');
  const p = url.pathname;
  try {
    if (p === '/' || p === '/join' || p === '/admin') return send(res, 200, page(WHATSAPP, CRAFTS), 'text/html; charset=utf-8');
    if (p === '/api/posts' && req.method === 'GET') return send(res, 200, { posts: await store.listPosts() });
    if (p.startsWith('/api/media/') && req.method === 'GET') {
      const m = await store.getMedia(decodeURIComponent(p.slice(11)));
      if (!m) return send(res, 404, { error: 'Not found.' });
      res.setHeader('Cache-Control', 'public, max-age=86400, immutable');
      return send(res, 200, m.buf, m.mime || 'application/octet-stream');
    }
    if (p === '/api/admin/status' && req.method === 'GET') return send(res, 200, { setup: !(await store.getAdmin()), admin: await isAdmin(req), db: !!process.env.DATABASE_URL });
    if (p === '/api/admin/setup' && req.method === 'POST') {
      const b = await readBody(req); const pass = String(b.password || '');
      if (pass.length < 8) return send(res, 400, { error: 'Use 8 characters or more.' });
      const salt = crypto.randomBytes(16).toString('hex');
      if (!(await store.setAdmin(hashPass(pass, salt), salt))) return send(res, 409, { error: 'Admin already set. Sign in.' });
      await startSession(res); return send(res, 200, { ok: true });
    }
    if (p === '/api/admin/login' && req.method === 'POST') {
      const b = await readBody(req); const admin = await store.getAdmin();
      if (!admin) return send(res, 400, { error: 'Set up admin first.' });
      const given = Buffer.from(hashPass(String(b.password || ''), admin.salt));
      if (!crypto.timingSafeEqual(given, Buffer.from(admin.hash))) return send(res, 401, { error: 'Wrong password.' });
      await startSession(res); return send(res, 200, { ok: true });
    }
    if (p === '/api/admin/logout' && req.method === 'POST') {
      const t = cookies(req).seen_admin; if (t) await store.delSession(tokenHash(t));
      res.setHeader('Set-Cookie', 'seen_admin=; Path=/; HttpOnly; Max-Age=0');
      return send(res, 200, { ok: true });
    }
    if (p === '/api/admin/posts' && req.method === 'POST') {
      if (!(await isAdmin(req))) return send(res, 401, { error: 'Admin only.' });
      const f = validatePost(await readBody(req), true);
      const post = { id: crypto.randomUUID(), created_at: Date.now(), ...f };
      await store.addPost(post);
      const { media, ...pub } = post; return send(res, 201, { post: pub });
    }
    const mPost = p.match(/^\/api\/admin\/posts\/([\w-]+)$/);
    if (mPost && (req.method === 'PUT' || req.method === 'DELETE')) {
      if (!(await isAdmin(req))) return send(res, 401, { error: 'Admin only.' });
      const ok = req.method === 'DELETE' ? await store.deletePost(mPost[1]) : await store.updatePost(mPost[1], validatePost(await readBody(req), false));
      return send(res, ok ? 200 : 404, ok ? { ok: true } : { error: 'Not found.' });
    }
    return send(res, 404, { error: 'Not found.' });
  } catch (e) { return send(res, 400, { error: e.message || 'Something failed.' }); }
}
module.exports = handler;
