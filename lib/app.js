'use strict';
/* SEEN server. Public landing, member accounts, dashboard posts, admin.
   Data lives in Neon Postgres when DATABASE_URL is set. A JSON file store
   is used only for local runs and tests. */
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const { page } = require('./page');

const WHATSAPP = (process.env.SEEN_WHATSAPP || '2349122318512').replace(/\D/g, '');
const MAX_FILE = 3.5 * 1024 * 1024;
const SESSION_MS = 30 * 24 * 3600 * 1000;
const CRAFTS = ['Designer', 'Tailor', 'Model', 'Artist', 'Photographer', 'Videographer', 'Editor', 'Musician', 'Beat maker', 'Stylist', 'Makeup artist', 'Hair artist', 'Writer', 'Dancer', 'Web designer', 'Marketer'];

/* ---------------- storage ---------------- */
let pool = null;
let dbReady = null;
function getPool() {
  if (!process.env.DATABASE_URL) return null;
  if (!pool) {
    const { Pool } = require('pg');
    const local = /localhost|127\.0\.0\.1/.test(process.env.DATABASE_URL);
    pool = new Pool({ connectionString: process.env.DATABASE_URL, ssl: local ? false : { rejectUnauthorized: false }, max: 3 });
  }
  return pool;
}
async function initDb() {
  const p = getPool();
  if (!p) return;
  if (!dbReady) {
    dbReady = (async () => {
      await p.query('CREATE TABLE IF NOT EXISTS seen_admin (id int PRIMARY KEY, pass_hash text NOT NULL, salt text NOT NULL)');
      await p.query('CREATE TABLE IF NOT EXISTS seen_sessions (token_hash text PRIMARY KEY, expires_at timestamptz NOT NULL)');
      await p.query("CREATE TABLE IF NOT EXISTS seen_posts (id text PRIMARY KEY, title text NOT NULL, craft text NOT NULL, credits text NOT NULL, caption text NOT NULL DEFAULT '', media_type text NOT NULL DEFAULT 'text', mime text, media bytea, link_url text, spotlight boolean NOT NULL DEFAULT false, created_at timestamptz NOT NULL DEFAULT now())");
      await p.query('ALTER TABLE seen_posts ADD COLUMN IF NOT EXISTS author_id text');
      await p.query('ALTER TABLE seen_posts ADD COLUMN IF NOT EXISTS author_name text');
      await p.query('ALTER TABLE seen_posts ADD COLUMN IF NOT EXISTS anonymous boolean NOT NULL DEFAULT false');
      await p.query('CREATE TABLE IF NOT EXISTS seen_users (id text PRIMARY KEY, name text NOT NULL, email text NOT NULL UNIQUE, pass_hash text NOT NULL, salt text NOT NULL, craft text NOT NULL, created_at timestamptz NOT NULL DEFAULT now())');
      await p.query('CREATE TABLE IF NOT EXISTS seen_user_sessions (token_hash text PRIMARY KEY, user_id text NOT NULL, expires_at timestamptz NOT NULL)');
      await p.query("ALTER TABLE seen_users ADD COLUMN IF NOT EXISTS role text NOT NULL DEFAULT 'creator'");
      await p.query("ALTER TABLE seen_users ADD COLUMN IF NOT EXISTS interests text NOT NULL DEFAULT '[]'");
      await p.query('CREATE TABLE IF NOT EXISTS seen_saves (user_id text NOT NULL, post_id text NOT NULL, created_at timestamptz NOT NULL DEFAULT now(), PRIMARY KEY (user_id, post_id))');
      await p.query('CREATE TABLE IF NOT EXISTS seen_comments (id text PRIMARY KEY, post_id text NOT NULL, author_id text NOT NULL, author_name text NOT NULL, body text NOT NULL, created_at timestamptz NOT NULL DEFAULT now())');
      await p.query("ALTER TABLE seen_users ADD COLUMN IF NOT EXISTS membership text NOT NULL DEFAULT 'none'");
      await p.query("ALTER TABLE seen_users ADD COLUMN IF NOT EXISTS review_note text NOT NULL DEFAULT ''");
      await p.query("ALTER TABLE seen_users ADD COLUMN IF NOT EXISTS application text NOT NULL DEFAULT ''");
      await p.query('ALTER TABLE seen_users ADD COLUMN IF NOT EXISTS membership_since timestamptz');
      await p.query('CREATE TABLE IF NOT EXISTS seen_invites (code_hash text PRIMARY KEY, hint text NOT NULL, used_by text, used_at timestamptz, created_at timestamptz NOT NULL DEFAULT now())');
      await p.query('CREATE TABLE IF NOT EXISTS seen_settings (key text PRIMARY KEY, value text NOT NULL DEFAULT \'\')');
    })();
  }
  await dbReady;
}

const DATA_FILE = process.env.SEEN_DATA_FILE || path.join(__dirname, '..', '.data', 'store.json');
function fileLoad() {
  try {
    const d = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    return { admin: null, sessions: {}, users: [], userSessions: {}, posts: [], comments: [], saves: [], invites: [], settings: {}, ...d };
  } catch { return { admin: null, sessions: {}, users: [], userSessions: {}, posts: [], comments: [], saves: [], invites: [], settings: {} }; }
}
function fileSave(d) {
  fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
  fs.writeFileSync(DATA_FILE, JSON.stringify(d));
}

function publicPost(row, viewerId) {
  const anon = !!row.anonymous && row.author_id !== viewerId;
  return {
    id: row.id,
    title: row.title,
    craft: row.craft,
    credits: anon ? 'Anonymous' : row.credits,
    caption: row.caption || '',
    media_type: row.media_type,
    link_url: row.link_url || null,
    spotlight: !!row.spotlight,
    anonymous: !!row.anonymous,
    author_id: anon ? null : (row.author_id || null),
    author_name: anon ? 'Anonymous' : (row.author_name || null),
    author_membership: anon ? 'none' : (row.author_membership || 'none'),
    mine: !!viewerId && row.author_id === viewerId,
    comment_count: Number(row.comment_count || 0),
    saved: !!row.saved,
    created_at: row.created_at instanceof Date ? row.created_at.getTime() : Number(row.created_at),
  };
}

const store = {
  async getAdmin() {
    const p = getPool();
    if (!p) return fileLoad().admin;
    await initDb();
    const r = await p.query('SELECT pass_hash, salt FROM seen_admin WHERE id = 1');
    return r.rows[0] ? { hash: r.rows[0].pass_hash, salt: r.rows[0].salt } : null;
  },
  async setAdmin(hash, salt) {
    const p = getPool();
    if (!p) {
      const d = fileLoad();
      if (d.admin) return false;
      d.admin = { hash, salt }; fileSave(d); return true;
    }
    await initDb();
    const r = await p.query('INSERT INTO seen_admin (id, pass_hash, salt) VALUES (1, $1, $2) ON CONFLICT (id) DO NOTHING', [hash, salt]);
    return r.rowCount === 1;
  },
  async addAdminSession(th, exp) {
    const p = getPool();
    if (!p) { const d = fileLoad(); d.sessions[th] = exp; fileSave(d); return; }
    await initDb();
    await p.query('INSERT INTO seen_sessions VALUES ($1, $2) ON CONFLICT (token_hash) DO UPDATE SET expires_at = $2', [th, new Date(exp)]);
  },
  async hasAdminSession(th) {
    const p = getPool();
    if (!p) { const d = fileLoad(); return !!(d.sessions[th] && d.sessions[th] > Date.now()); }
    await initDb();
    const r = await p.query('SELECT 1 FROM seen_sessions WHERE token_hash = $1 AND expires_at > now()', [th]);
    return r.rowCount > 0;
  },
  async delAdminSession(th) {
    const p = getPool();
    if (!p) { const d = fileLoad(); delete d.sessions[th]; fileSave(d); return; }
    await initDb();
    await p.query('DELETE FROM seen_sessions WHERE token_hash = $1', [th]);
  },

  async createUser(user) {
    const p = getPool();
    if (!p) {
      const d = fileLoad();
      if (d.users.some(u => u.email === user.email)) return false;
      d.users.push(user); fileSave(d); return true;
    }
    await initDb();
    const r = await p.query(
      'INSERT INTO seen_users (id, name, email, pass_hash, salt, craft, role, interests) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) ON CONFLICT (email) DO NOTHING',
      [user.id, user.name, user.email, user.hash, user.salt, user.craft, user.role, JSON.stringify(user.interests || [])]);
    return r.rowCount === 1;
  },
  async userByEmail(email) {
    const p = getPool();
    if (!p) return fileLoad().users.find(u => u.email === email) || null;
    await initDb();
    const r = await p.query('SELECT id, name, email, pass_hash AS hash, salt, craft, role, interests, membership, review_note, application, membership_since FROM seen_users WHERE email = $1', [email]);
    return r.rows[0] || null;
  },
  async userById(id) {
    const p = getPool();
    if (!p) return fileLoad().users.find(u => u.id === id) || null;
    await initDb();
    const r = await p.query('SELECT id, name, email, craft, role, interests, membership, review_note, application, membership_since FROM seen_users WHERE id = $1', [id]);
    return r.rows[0] || null;
  },
  async addUserSession(th, userId, exp) {
    const p = getPool();
    if (!p) { const d = fileLoad(); d.userSessions[th] = { userId, exp }; fileSave(d); return; }
    await initDb();
    await p.query('INSERT INTO seen_user_sessions VALUES ($1, $2, $3) ON CONFLICT (token_hash) DO UPDATE SET user_id = $2, expires_at = $3', [th, userId, new Date(exp)]);
  },
  async userForSession(th) {
    const p = getPool();
    if (!p) {
      const s = fileLoad().userSessions[th];
      return s && s.exp > Date.now() ? store.userById(s.userId) : null;
    }
    await initDb();
    const r = await p.query(
      'SELECT u.id, u.name, u.email, u.craft, u.role, u.interests, u.membership, u.review_note, u.application, u.membership_since FROM seen_user_sessions s JOIN seen_users u ON u.id = s.user_id WHERE s.token_hash = $1 AND s.expires_at > now()', [th]);
    return r.rows[0] || null;
  },
  async delUserSession(th) {
    const p = getPool();
    if (!p) { const d = fileLoad(); delete d.userSessions[th]; fileSave(d); return; }
    await initDb();
    await p.query('DELETE FROM seen_user_sessions WHERE token_hash = $1', [th]);
  },
  async deleteUser(userId) {
    const p = getPool();
    if (!p) {
      const d = fileLoad();
      d.users = d.users.filter(u => u.id !== userId);
      d.posts = d.posts.filter(x => x.author_id !== userId);
      d.comments = d.comments.filter(x => x.author_id !== userId);
      d.saves = (d.saves || []).filter(x => x.user_id !== userId);
      Object.keys(d.userSessions).forEach(k => { if (d.userSessions[k].userId === userId) delete d.userSessions[k]; });
      fileSave(d); return;
    }
    await initDb();
    await p.query('DELETE FROM seen_saves WHERE user_id = $1', [userId]);
    await p.query('DELETE FROM seen_comments WHERE author_id = $1', [userId]);
    await p.query('DELETE FROM seen_posts WHERE author_id = $1', [userId]);
    await p.query('DELETE FROM seen_user_sessions WHERE user_id = $1', [userId]);
    await p.query('DELETE FROM seen_users WHERE id = $1', [userId]);
  },

  async listPosts(viewerId) {
    const p = getPool();
    if (!p) {
      const d = fileLoad();
      return d.posts
        .map(x => ({ ...x,
          author_membership: (d.users.find(u => u.id === x.author_id) || {}).membership || 'none',
          comment_count: d.comments.filter(c => c.post_id === x.id).length,
          saved: !!viewerId && (d.saves || []).some(sv => sv.user_id === viewerId && sv.post_id === x.id) }))
        .sort((a, b) => (b.spotlight - a.spotlight) || (b.created_at - a.created_at))
        .map(x => publicPost(x, viewerId));
    }
    await initDb();
    const r = await p.query(
      `SELECT p.id, p.title, p.craft, p.credits, p.caption, p.media_type, p.link_url, p.spotlight,
              p.author_id, p.author_name, p.anonymous, p.created_at,
              COALESCE((SELECT membership FROM seen_users au WHERE au.id = p.author_id), 'none') AS author_membership,
              (SELECT COUNT(*) FROM seen_comments c WHERE c.post_id = p.id) AS comment_count,
              EXISTS (SELECT 1 FROM seen_saves sv WHERE sv.post_id = p.id AND sv.user_id = $1) AS saved
       FROM seen_posts p ORDER BY p.spotlight DESC, p.created_at DESC`, [viewerId || '']);
    return r.rows.map(x => publicPost(x, viewerId));
  },
  async getPost(id) {
    const p = getPool();
    if (!p) return fileLoad().posts.find(x => x.id === id) || null;
    await initDb();
    const r = await p.query('SELECT * FROM seen_posts WHERE id = $1', [id]);
    return r.rows[0] || null;
  },
  async getMedia(id) {
    const p = getPool();
    if (!p) {
      const post = fileLoad().posts.find(x => x.id === id);
      return post && post.media ? { mime: post.mime, buf: Buffer.from(post.media, 'base64') } : null;
    }
    await initDb();
    const r = await p.query('SELECT mime, media FROM seen_posts WHERE id = $1', [id]);
    return r.rows[0] && r.rows[0].media ? { mime: r.rows[0].mime, buf: r.rows[0].media } : null;
  },
  async addPost(post) {
    const p = getPool();
    if (!p) { const d = fileLoad(); d.posts.push(post); fileSave(d); return; }
    await initDb();
    await p.query(
      `INSERT INTO seen_posts (id, title, craft, credits, caption, media_type, mime, media, link_url, spotlight, author_id, author_name, anonymous)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)`,
      [post.id, post.title, post.craft, post.credits, post.caption, post.media_type, post.mime,
       post.media ? Buffer.from(post.media, 'base64') : null, post.link_url, post.spotlight,
       post.author_id || null, post.author_name || null, !!post.anonymous]);
  },
  async updatePost(id, f) {
    const p = getPool();
    if (!p) {
      const d = fileLoad();
      const post = d.posts.find(x => x.id === id);
      if (!post) return false;
      Object.assign(post, f); fileSave(d); return true;
    }
    await initDb();
    const r = await p.query(
      'UPDATE seen_posts SET title = $2, craft = $3, credits = $4, caption = $5, link_url = $6, spotlight = $7 WHERE id = $1',
      [id, f.title, f.craft, f.credits, f.caption, f.link_url, f.spotlight]);
    return r.rowCount > 0;
  },
  async deletePost(id) {
    const p = getPool();
    if (!p) {
      const d = fileLoad();
      const n = d.posts.length;
      d.posts = d.posts.filter(x => x.id !== id);
      d.comments = d.comments.filter(x => x.post_id !== id);
      d.saves = (d.saves || []).filter(x => x.post_id !== id);
      fileSave(d);
      return d.posts.length < n;
    }
    await initDb();
    await p.query('DELETE FROM seen_saves WHERE post_id = $1', [id]);
    await p.query('DELETE FROM seen_comments WHERE post_id = $1', [id]);
    const r = await p.query('DELETE FROM seen_posts WHERE id = $1', [id]);
    return r.rowCount > 0;
  },

  async updateUser(userId, f) {
    const p = getPool();
    if (!p) {
      const d = fileLoad();
      const u = d.users.find(x => x.id === userId);
      if (!u) return null;
      Object.assign(u, f); fileSave(d); return u;
    }
    await initDb();
    const r = await p.query(
      'UPDATE seen_users SET role = $2, craft = $3, interests = $4 WHERE id = $1 RETURNING id, name, email, craft, role, interests, membership, review_note, application, membership_since',
      [userId, f.role, f.craft, JSON.stringify(f.interests || [])]);
    return r.rows[0] || null;
  },
  async toggleSave(userId, postId) {
    const p = getPool();
    if (!p) {
      const d = fileLoad();
      d.saves = d.saves || [];
      const i = d.saves.findIndex(x => x.user_id === userId && x.post_id === postId);
      if (i > -1) { d.saves.splice(i, 1); fileSave(d); return false; }
      d.saves.push({ user_id: userId, post_id: postId, created_at: Date.now() });
      fileSave(d); return true;
    }
    await initDb();
    const del = await p.query('DELETE FROM seen_saves WHERE user_id = $1 AND post_id = $2', [userId, postId]);
    if (del.rowCount > 0) return false;
    await p.query('INSERT INTO seen_saves (user_id, post_id) VALUES ($1, $2) ON CONFLICT DO NOTHING', [userId, postId]);
    return true;
  },
  async listSaved(userId) {
    const posts = await store.listPosts(userId);
    return posts.filter(x => x.saved);
  },
  async listComments(postId) {
    const p = getPool();
    if (!p) {
      return fileLoad().comments.filter(c => c.post_id === postId)
        .sort((a, b) => a.created_at - b.created_at)
        .map(c => ({ id: c.id, author_name: c.author_name, body: c.body, created_at: c.created_at }));
    }
    await initDb();
    const r = await p.query('SELECT id, author_name, body, created_at FROM seen_comments WHERE post_id = $1 ORDER BY created_at ASC', [postId]);
    return r.rows.map(c => ({ ...c, created_at: new Date(c.created_at).getTime() }));
  },
  async addComment(comment) {
    const p = getPool();
    if (!p) { const d = fileLoad(); d.comments.push(comment); fileSave(d); return; }
    await initDb();
    await p.query('INSERT INTO seen_comments (id, post_id, author_id, author_name, body) VALUES ($1,$2,$3,$4,$5)',
      [comment.id, comment.post_id, comment.author_id, comment.author_name, comment.body]);
  },

  /* membership: none, pending, waitlisted, probation, member, rejected.
     Only server code below changes it. Client payloads never set it. */
  async setMembership(userId, f) {
    const p = getPool();
    if (!p) {
      const d = fileLoad();
      const u = d.users.find(x => x.id === userId);
      if (!u) return null;
      Object.assign(u, f); fileSave(d); return u;
    }
    await initDb();
    const since = f.membership_since === undefined ? undefined
      : (f.membership_since ? new Date(f.membership_since) : null);
    const r = await p.query(
      `UPDATE seen_users SET
         membership = COALESCE($2, membership),
         review_note = COALESCE($3, review_note),
         application = COALESCE($4, application),
         membership_since = CASE WHEN $5::boolean THEN $6::timestamptz ELSE membership_since END,
         role = COALESCE($7, role),
         craft = COALESCE($8, craft)
       WHERE id = $1
       RETURNING id, name, email, craft, role, interests, membership, review_note, application, membership_since`,
      [userId, f.membership ?? null, f.review_note ?? null,
       f.application === undefined ? null : JSON.stringify(f.application),
       f.membership_since !== undefined, since, f.role ?? null, f.craft ?? null]);
    return r.rows[0] || null;
  },
  async listApplications() {
    const p = getPool();
    if (!p) {
      return fileLoad().users
        .filter(u => u.application && ['pending', 'waitlisted', 'rejected', 'probation', 'member'].includes(u.membership || 'none'))
        .sort((a, b) => ((b.application.submitted_at || 0) - (a.application.submitted_at || 0)));
    }
    await initDb();
    const r = await p.query(
      `SELECT id, name, email, craft, role, interests, membership, review_note, application, membership_since
       FROM seen_users WHERE application <> '' AND membership IN ('pending','waitlisted','rejected','probation','member')
       ORDER BY membership_since DESC NULLS LAST, created_at DESC`);
    return r.rows;
  },
  async membershipProgress(user) {
    const since = user.membership_since ? new Date(user.membership_since).getTime() : 0;
    const p = getPool();
    if (!p) {
      const d = fileLoad();
      const drop = d.posts.some(x => x.author_id === user.id && x.created_at >= since);
      const critique = d.comments.some(c => c.author_id === user.id && c.created_at >= since &&
        (d.posts.find(x => x.id === c.post_id) || {}).author_id !== user.id);
      return { drop, critique };
    }
    await initDb();
    const r = await p.query(
      `SELECT
         EXISTS (SELECT 1 FROM seen_posts WHERE author_id = $1 AND created_at >= $2) AS drop_done,
         EXISTS (SELECT 1 FROM seen_comments c JOIN seen_posts p ON p.id = c.post_id
                 WHERE c.author_id = $1 AND c.created_at >= $2 AND p.author_id IS DISTINCT FROM $1) AS critique_done`,
      [user.id, new Date(since)]);
    return { drop: !!r.rows[0].drop_done, critique: !!r.rows[0].critique_done };
  },
  async listMembers() {
    const p = getPool();
    if (!p) {
      return fileLoad().users
        .filter(u => ['probation', 'member'].includes(u.membership || 'none'))
        .map(u => ({ name: u.name, craft: u.craft, membership: u.membership }));
    }
    await initDb();
    const r = await p.query(
      "SELECT name, craft, membership FROM seen_users WHERE membership IN ('probation','member') ORDER BY name ASC");
    return r.rows;
  },
  async createInvite(codeHash, hint) {
    const p = getPool();
    if (!p) {
      const d = fileLoad();
      d.invites = d.invites || [];
      d.invites.push({ code_hash: codeHash, hint, used_by: null, used_at: null, created_at: Date.now() });
      fileSave(d); return;
    }
    await initDb();
    await p.query('INSERT INTO seen_invites (code_hash, hint) VALUES ($1, $2)', [codeHash, hint]);
  },
  async listInvites() {
    const p = getPool();
    if (!p) {
      return (fileLoad().invites || []).map(i => ({
        hint: i.hint, used: !!i.used_by, created_at: i.created_at,
      })).sort((a, b) => b.created_at - a.created_at);
    }
    await initDb();
    const r = await p.query(
      'SELECT hint, used_by IS NOT NULL AS used, created_at FROM seen_invites ORDER BY created_at DESC');
    return r.rows.map(i => ({ hint: i.hint, used: !!i.used, created_at: new Date(i.created_at).getTime() }));
  },
  async redeemInvite(codeHash, userId) {
    const p = getPool();
    if (!p) {
      const d = fileLoad();
      const inv = (d.invites || []).find(i => i.code_hash === codeHash && !i.used_by);
      if (!inv) return false;
      inv.used_by = userId; inv.used_at = Date.now(); fileSave(d); return true;
    }
    await initDb();
    const r = await p.query(
      'UPDATE seen_invites SET used_by = $2, used_at = now() WHERE code_hash = $1 AND used_by IS NULL',
      [codeHash, userId]);
    return r.rowCount === 1;
  },
  async getSetting(key) {
    const p = getPool();
    if (!p) return (fileLoad().settings || {})[key] || '';
    await initDb();
    const r = await p.query('SELECT value FROM seen_settings WHERE key = $1', [key]);
    return r.rows[0] ? r.rows[0].value : '';
  },
  async setSetting(key, value) {
    const p = getPool();
    if (!p) {
      const d = fileLoad();
      d.settings = d.settings || {};
      d.settings[key] = value; fileSave(d); return;
    }
    await initDb();
    await p.query(
      'INSERT INTO seen_settings (key, value) VALUES ($1, $2) ON CONFLICT (key) DO UPDATE SET value = $2',
      [key, value]);
  },
};

/* ---------------- helpers ---------------- */
function hashPass(pass, salt) { return crypto.scryptSync(pass, salt, 64).toString('hex'); }
function passMatches(pass, salt, expectedHex) {
  const given = Buffer.from(hashPass(pass, salt), 'hex');
  const expected = Buffer.from(expectedHex || '', 'hex');
  return given.length === expected.length && crypto.timingSafeEqual(given, expected);
}
function tokenHash(t) { return crypto.createHash('sha256').update(t).digest('hex'); }
function cookies(req) {
  const o = {};
  (req.headers.cookie || '').split(';').forEach(c => {
    const i = c.indexOf('=');
    if (i > 0) o[c.slice(0, i).trim()] = decodeURIComponent(c.slice(i + 1).trim());
  });
  return o;
}
function send(res, code, body, type) {
  res.statusCode = code;
  res.setHeader('Content-Type', type || 'application/json');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.end(typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body));
}
function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', c => {
      size += c.length;
      if (size > 5 * 1024 * 1024) { reject(new Error('Too big. Keep files under 3.5MB.')); req.destroy(); }
      else chunks.push(c);
    });
    req.on('end', () => {
      try { resolve(chunks.length ? JSON.parse(Buffer.concat(chunks).toString()) : {}); }
      catch { reject(new Error('Bad request.')); }
    });
    req.on('error', reject);
  });
}
const clean = (v, max) => String(v == null ? '' : v).trim().slice(0, max);

/* Basic per-instance auth rate limit: 12 tries per IP and route per 15 min. */
const attempts = new Map();
function rateLimited(req, route) {
  const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'local').split(',')[0].trim();
  const key = route + ':' + ip;
  const now = Date.now();
  const list = (attempts.get(key) || []).filter(t => now - t < 15 * 60 * 1000);
  list.push(now);
  attempts.set(key, list);
  if (attempts.size > 5000) attempts.clear();
  return list.length > 12;
}

function validatePost(b, opts) {
  const f = {
    title: clean(b.title, 90),
    craft: CRAFTS.includes(b.craft) ? b.craft : (opts.defaultCraft || 'Designer'),
    credits: clean(b.credits, 140) || opts.defaultCredits || '',
    caption: clean(b.caption, 240),
    link_url: clean(b.link_url, 500) || null,
    spotlight: opts.allowSpotlight ? !!b.spotlight : false,
    anonymous: !!b.anonymous,
  };
  if (!f.title) throw new Error('Give it a title.');
  if (!f.credits) throw new Error('Add a credit line.');
  if (f.link_url && !/^https?:\/\//i.test(f.link_url)) throw new Error('Link must start with http.');
  if (opts.withMedia) {
    f.media_type = ['image', 'video', 'audio', 'text'].includes(b.media_type) ? b.media_type : 'text';
    f.mime = clean(b.mime, 80) || null;
    f.media = b.media || null;
    if (f.media_type !== 'text') {
      if (!f.media || !f.mime || !f.mime.startsWith(f.media_type + '/')) throw new Error('Pick a file that matches the type.');
      if (Buffer.from(f.media, 'base64').length > MAX_FILE) throw new Error('File too big. Max 3.5MB.');
    } else { f.media = null; f.mime = null; }
  }
  return f;
}

function setCookie(res, name, value, maxAgeSeconds) {
  const secure = process.env.NODE_ENV === 'production' || process.env.VERCEL ? '; Secure' : '';
  res.setHeader('Set-Cookie', name + '=' + value + '; Path=/; HttpOnly; SameSite=Lax; Max-Age=' + maxAgeSeconds + secure);
}
async function startAdminSession(res) {
  const t = crypto.randomBytes(32).toString('hex');
  await store.addAdminSession(tokenHash(t), Date.now() + SESSION_MS);
  setCookie(res, 'seen_admin', t, SESSION_MS / 1000);
}
async function startUserSession(res, userId) {
  const t = crypto.randomBytes(32).toString('hex');
  await store.addUserSession(tokenHash(t), userId, Date.now() + SESSION_MS);
  setCookie(res, 'seen_user', t, SESSION_MS / 1000);
}
async function currentUser(req) {
  const t = cookies(req).seen_user;
  return t ? store.userForSession(tokenHash(t)) : null;
}
async function isAdmin(req) {
  const t = cookies(req).seen_admin;
  return t ? store.hasAdminSession(tokenHash(t)) : false;
}
function parseInterests(v) {
  if (Array.isArray(v)) return v.filter(c => CRAFTS.includes(c));
  try { return parseInterests(JSON.parse(v || '[]')); } catch { return []; }
}
const MEMBERSHIPS = ['none', 'pending', 'waitlisted', 'probation', 'member', 'rejected'];
function parseApplication(v) {
  if (!v) return null;
  if (typeof v === 'object') return v;
  try { return JSON.parse(v); } catch { return null; }
}
const publicUser = (u, progress) => ({
  id: u.id, name: u.name, email: u.email, craft: u.craft,
  role: u.role === 'viewer' ? 'viewer' : 'creator',
  interests: parseInterests(u.interests),
  membership: MEMBERSHIPS.includes(u.membership) ? u.membership : 'none',
  review_note: u.review_note || '',
  application: parseApplication(u.application),
  membership_progress: progress || null,
});
async function refreshedUser(user) {
  if (!user) return null;
  let u = user;
  let progress = null;
  if (u.membership === 'probation') {
    progress = await store.membershipProgress(u);
    if (progress.drop && progress.critique) {
      u = await store.setMembership(u.id, { membership: 'member' }) || u;
    }
  }
  return { user: u, progress };
}

/* ---------------- handler ---------------- */
const PAGE_ROUTES = ['/', '/join', '/signup', '/login', '/dashboard', '/spotlight', '/admin'];

async function handler(req, res) {
  const url = new URL(req.url, 'http://x');
  const p = url.pathname;
  try {
    if (PAGE_ROUTES.includes(p) && req.method === 'GET') {
      return send(res, 200, page(WHATSAPP, CRAFTS), 'text/html; charset=utf-8');
    }

    /* public showcase */
    if (p === '/api/posts' && req.method === 'GET') {
      const user = await currentUser(req);
      return send(res, 200, { posts: await store.listPosts(user && user.id) });
    }
    if (p.startsWith('/api/media/') && req.method === 'GET') {
      const m = await store.getMedia(decodeURIComponent(p.slice('/api/media/'.length)));
      if (!m) return send(res, 404, { error: 'Not found.' });
      res.setHeader('Cache-Control', 'public, max-age=86400, immutable');
      return send(res, 200, m.buf, m.mime || 'application/octet-stream');
    }

    /* member auth */
    if (p === '/api/me' && req.method === 'GET') {
      const user = await currentUser(req);
      if (!user) return send(res, 200, { user: null });
      const r = await refreshedUser(user);
      return send(res, 200, { user: publicUser(r.user, r.progress) });
    }
    if (p === '/api/me' && req.method === 'PATCH') {
      const user = await currentUser(req);
      if (!user) return send(res, 401, { error: 'Log in first.' });
      const b = await readBody(req);
      const me = publicUser(user);
      const role = b.role === 'creator' || b.role === 'viewer' ? b.role : me.role;
      const craft = CRAFTS.includes(b.craft) ? b.craft : me.craft;
      const interests = b.interests === undefined ? me.interests : parseInterests(b.interests);
      if (role === 'creator' && !craft) return send(res, 400, { error: 'Pick your craft.' });
      const updated = await store.updateUser(user.id, { role, craft, interests });
      return send(res, 200, { user: publicUser(updated) });
    }
    if (p === '/api/saved' && req.method === 'GET') {
      const user = await currentUser(req);
      if (!user) return send(res, 401, { error: 'Log in first.' });
      return send(res, 200, { posts: await store.listSaved(user.id) });
    }
    if (p === '/api/auth/signup' && req.method === 'POST') {
      if (rateLimited(req, 'signup')) return send(res, 429, { error: 'Too many tries. Wait a bit, then try again.' });
      const b = await readBody(req);
      const name = clean(b.name, 60);
      const email = clean(b.email, 120).toLowerCase();
      const password = String(b.password || '');
      const role = b.role === 'creator' ? 'creator' : 'viewer';
      const craft = CRAFTS.includes(b.craft) ? b.craft : '';
      const interests = parseInterests(b.interests);
      if (name.length < 2) return send(res, 400, { error: 'Add your name.' });
      if (role === 'creator' && !craft) return send(res, 400, { error: 'Pick your craft.' });
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return send(res, 400, { error: 'That email does not look right.' });
      if (password.length < 8) return send(res, 400, { error: 'Password needs 8 characters or more.' });
      const salt = crypto.randomBytes(16).toString('hex');
      const user = { id: crypto.randomUUID(), name, email, craft: craft || interests[0] || 'Designer', role, interests, salt, hash: hashPass(password, salt) };
      if (!(await store.createUser(user))) {
        return send(res, 409, { error: 'That email already has an account. Log in instead.' });
      }
      await startUserSession(res, user.id);
      return send(res, 201, { user: publicUser(user) });
    }
    if (p === '/api/auth/login' && req.method === 'POST') {
      if (rateLimited(req, 'login')) return send(res, 429, { error: 'Too many tries. Wait a bit, then try again.' });
      const b = await readBody(req);
      const email = clean(b.email, 120).toLowerCase();
      const user = await store.userByEmail(email);
      if (!user || !passMatches(String(b.password || ''), user.salt, user.hash)) {
        return send(res, 401, { error: 'Email or password is wrong.' });
      }
      await startUserSession(res, user.id);
      return send(res, 200, { user: publicUser(user) });
    }
    if (p === '/api/auth/logout' && req.method === 'POST') {
      const t = cookies(req).seen_user;
      if (t) await store.delUserSession(tokenHash(t));
      setCookie(res, 'seen_user', '', 0);
      return send(res, 200, { ok: true });
    }
    if (p === '/api/auth/account' && req.method === 'DELETE') {
      const user = await currentUser(req);
      if (!user) return send(res, 401, { error: 'Log in first.' });
      await store.deleteUser(user.id);
      setCookie(res, 'seen_user', '', 0);
      return send(res, 200, { ok: true });
    }

    /* SEEN membership: apply, invite code, member area */
    if (p === '/api/membership/apply' && req.method === 'POST') {
      const user = await currentUser(req);
      if (!user) return send(res, 401, { error: 'Log in first.' });
      const status = publicUser(user).membership;
      if (status === 'pending') return send(res, 409, { error: 'Your application is already pending review.' });
      if (status === 'waitlisted') return send(res, 409, { error: 'You are on the waitlist. We will review again.' });
      if (status === 'probation' || status === 'member') return send(res, 409, { error: 'You are already in SEEN.' });
      const b = await readBody(req);
      const craft = CRAFTS.includes(b.craft) ? b.craft : '';
      if (!craft) return send(res, 400, { error: 'Pick your craft.' });
      const links = (Array.isArray(b.links) ? b.links : [])
        .map(v => clean(v, 500)).filter(Boolean).slice(0, 3);
      if (!links.length) return send(res, 400, { error: 'Add at least one link to your work.' });
      if (links.some(v => !/^https?:\/\//i.test(v))) return send(res, 400, { error: 'Work links must start with http.' });
      const socials = {
        instagram: clean(b.socials && b.socials.instagram, 80),
        tiktok: clean(b.socials && b.socials.tiktok, 80),
        x: clean(b.socials && b.socials.x, 80),
      };
      const location = clean(b.location, 120);
      const why = clean(b.why, 600);
      if (!location) return send(res, 400, { error: 'Add your location or school.' });
      if (why.length < 10) return send(res, 400, { error: 'Tell us why you want to join, in a line or two.' });
      if (!b.available) return send(res, 400, { error: 'SEEN runs weekly. Confirm you can show up.' });
      if (!b.rules) return send(res, 400, { error: 'Agree to the rules first.' });
      const application = {
        craft, links, socials, location, why,
        available: true, submitted_at: Date.now(),
      };
      const updated = await store.setMembership(user.id, {
        membership: 'pending', review_note: '', application, craft,
      });
      return send(res, 201, { user: publicUser(updated) });
    }
    if (p === '/api/membership/redeem' && req.method === 'POST') {
      const user = await currentUser(req);
      if (!user) return send(res, 401, { error: 'Log in first.' });
      const status = publicUser(user).membership;
      if (status === 'probation' || status === 'member') return send(res, 409, { error: 'You are already in SEEN.' });
      const b = await readBody(req);
      const code = clean(b.code, 40).toUpperCase().replace(/\s+/g, '');
      if (!code) return send(res, 400, { error: 'Enter your invite code.' });
      const craft = CRAFTS.includes(b.craft) ? b.craft : user.craft;
      const ok = await store.redeemInvite(tokenHash(code), user.id);
      if (!ok) return send(res, 400, { error: 'That code is not valid, or it was already used.' });
      const updated = await store.setMembership(user.id, {
        membership: 'probation', review_note: '', membership_since: Date.now(),
        role: 'creator', craft,
      });
      const r = await refreshedUser(updated);
      return send(res, 200, { user: publicUser(r.user, r.progress) });
    }
    if (p === '/api/membership/members' && req.method === 'GET') {
      const user = await currentUser(req);
      if (!user) return send(res, 401, { error: 'Log in first.' });
      const r = await refreshedUser(user);
      const status = publicUser(r.user).membership;
      if (status !== 'probation' && status !== 'member') {
        return send(res, 403, { error: 'Members only.' });
      }
      return send(res, 200, {
        members: await store.listMembers(),
        whatsapp_invite: await store.getSetting('whatsapp_invite'),
      });
    }

    /* member posts */
    if (p === '/api/posts' && req.method === 'POST') {
      const user = await currentUser(req);
      if (!user) return send(res, 401, { error: 'Log in first.' });
      if (publicUser(user).role !== 'creator') {
        return send(res, 403, { error: 'Viewers cannot drop work. Switch to Creator in Profile first.' });
      }
      const f = validatePost(await readBody(req), {
        withMedia: true, allowSpotlight: false,
        defaultCraft: user.craft, defaultCredits: user.name,
      });
      const post = {
        id: crypto.randomUUID(), created_at: Date.now(), ...f,
        author_id: user.id, author_name: user.name,
      };
      await store.addPost(post);
      const r = await refreshedUser(user);
      return send(res, 201, {
        post: publicPost({ ...post, comment_count: 0, author_membership: publicUser(r.user).membership }, user.id),
        user: publicUser(r.user, r.progress),
      });
    }
    const mSave = p.match(/^\/api\/posts\/([\w-]+)\/save$/);
    if (mSave && req.method === 'POST') {
      const user = await currentUser(req);
      if (!user) return send(res, 401, { error: 'Log in first.' });
      const post = await store.getPost(mSave[1]);
      if (!post) return send(res, 404, { error: 'Not found.' });
      const saved = await store.toggleSave(user.id, post.id);
      return send(res, 200, { saved });
    }
    const mMemberPost = p.match(/^\/api\/posts\/([\w-]+)$/);
    if (mMemberPost && req.method === 'DELETE') {
      const user = await currentUser(req);
      if (!user) return send(res, 401, { error: 'Log in first.' });
      const post = await store.getPost(mMemberPost[1]);
      if (!post || post.author_id !== user.id) return send(res, 404, { error: 'Not found.' });
      await store.deletePost(post.id);
      return send(res, 200, { ok: true });
    }
    const mComments = p.match(/^\/api\/posts\/([\w-]+)\/comments$/);
    if (mComments && req.method === 'GET') {
      return send(res, 200, { comments: await store.listComments(mComments[1]) });
    }
    if (mComments && req.method === 'POST') {
      const user = await currentUser(req);
      if (!user) return send(res, 401, { error: 'Log in first.' });
      const post = await store.getPost(mComments[1]);
      if (!post) return send(res, 404, { error: 'Not found.' });
      const body = clean((await readBody(req)).body, 500);
      if (!body) return send(res, 400, { error: 'Write something first.' });
      const comment = {
        id: crypto.randomUUID(), post_id: post.id, author_id: user.id,
        author_name: user.name, body, created_at: Date.now(),
      };
      await store.addComment(comment);
      const r = await refreshedUser(user);
      return send(res, 201, {
        comment: { id: comment.id, author_name: comment.author_name, body, created_at: comment.created_at },
        user: publicUser(r.user, r.progress),
      });
    }

    /* admin, separate from members */
    if (p === '/api/admin/status' && req.method === 'GET') {
      return send(res, 200, { setup: !(await store.getAdmin()), admin: await isAdmin(req), db: !!process.env.DATABASE_URL });
    }
    if (p === '/api/admin/setup' && req.method === 'POST') {
      if (rateLimited(req, 'admin-setup')) return send(res, 429, { error: 'Too many tries. Wait a bit, then try again.' });
      const pass = String((await readBody(req)).password || '');
      if (pass.length < 8) return send(res, 400, { error: 'Use 8 characters or more.' });
      const salt = crypto.randomBytes(16).toString('hex');
      if (!(await store.setAdmin(hashPass(pass, salt), salt))) {
        return send(res, 409, { error: 'Admin already set. Sign in.' });
      }
      await startAdminSession(res);
      return send(res, 200, { ok: true });
    }
    if (p === '/api/admin/login' && req.method === 'POST') {
      if (rateLimited(req, 'admin-login')) return send(res, 429, { error: 'Too many tries. Wait a bit, then try again.' });
      const b = await readBody(req);
      const admin = await store.getAdmin();
      if (!admin) return send(res, 400, { error: 'Set up admin first.' });
      if (!passMatches(String(b.password || ''), admin.salt, admin.hash)) {
        return send(res, 401, { error: 'Wrong password.' });
      }
      await startAdminSession(res);
      return send(res, 200, { ok: true });
    }
    if (p === '/api/admin/logout' && req.method === 'POST') {
      const t = cookies(req).seen_admin;
      if (t) await store.delAdminSession(tokenHash(t));
      setCookie(res, 'seen_admin', '', 0);
      return send(res, 200, { ok: true });
    }
    if (p === '/api/admin/applications' && req.method === 'GET') {
      if (!(await isAdmin(req))) return send(res, 401, { error: 'Admin only.' });
      const rows = await store.listApplications();
      const order = { pending: 0, waitlisted: 1, rejected: 2, probation: 3, member: 4 };
      const applications = rows.map(u => ({
        id: u.id, name: u.name, email: u.email, craft: u.craft, role: u.role,
        membership: publicUser(u).membership, review_note: u.review_note || '',
        application: parseApplication(u.application),
      })).sort((a, b) => (order[a.membership] - order[b.membership]) ||
        ((b.application && b.application.submitted_at || 0) - (a.application && a.application.submitted_at || 0)));
      return send(res, 200, {
        applications,
        invites: await store.listInvites(),
        whatsapp_invite: await store.getSetting('whatsapp_invite'),
      });
    }
    const mReview = p.match(/^\/api\/admin\/applications\/([\w-]+)$/);
    if (mReview && req.method === 'POST') {
      if (!(await isAdmin(req))) return send(res, 401, { error: 'Admin only.' });
      const target = await store.userById(mReview[1]);
      if (!target) return send(res, 404, { error: 'Not found.' });
      const b = await readBody(req);
      const action = clean(b.action, 20);
      const note = clean(b.note, 300);
      const status = publicUser(target).membership;
      if (!['pending', 'waitlisted'].includes(status)) {
        return send(res, 409, { error: 'This application is not awaiting review.' });
      }
      let updated;
      if (action === 'approve') {
        const app = parseApplication(target.application);
        updated = await store.setMembership(target.id, {
          membership: 'probation', review_note: note, membership_since: Date.now(),
          role: 'creator', craft: (app && app.craft) || target.craft,
        });
      } else if (action === 'waitlist' || action === 'reject') {
        updated = await store.setMembership(target.id, {
          membership: action === 'waitlist' ? 'waitlisted' : 'rejected',
          review_note: note,
        });
      } else {
        return send(res, 400, { error: 'Pick approve, waitlist or reject.' });
      }
      return send(res, 200, { user: publicUser(updated) });
    }
    if (p === '/api/admin/invites' && req.method === 'POST') {
      if (!(await isAdmin(req))) return send(res, 401, { error: 'Admin only.' });
      const alphabet = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
      const part = () => Array.from(crypto.randomBytes(4))
        .map(n => alphabet[n % alphabet.length]).join('');
      const code = 'SEEN-' + part() + '-' + part();
      await store.createInvite(tokenHash(code), code.slice(-4));
      return send(res, 201, { code, invites: await store.listInvites() });
    }
    if (p === '/api/admin/settings' && req.method === 'POST') {
      if (!(await isAdmin(req))) return send(res, 401, { error: 'Admin only.' });
      const b = await readBody(req);
      const link = clean(b.whatsapp_invite, 300);
      if (link && !/^https:\/\/chat\.whatsapp\.com\//i.test(link)) {
        return send(res, 400, { error: 'Use a WhatsApp group invite link, or leave it empty.' });
      }
      await store.setSetting('whatsapp_invite', link);
      return send(res, 200, { ok: true, whatsapp_invite: link });
    }
    if (p === '/api/admin/posts' && req.method === 'POST') {
      if (!(await isAdmin(req))) return send(res, 401, { error: 'Admin only.' });
      const f = validatePost(await readBody(req), { withMedia: true, allowSpotlight: true });
      const post = { id: crypto.randomUUID(), created_at: Date.now(), ...f, author_id: null, author_name: null };
      await store.addPost(post);
      return send(res, 201, { post: publicPost({ ...post, comment_count: 0 }, null) });
    }
    const mAdminPost = p.match(/^\/api\/admin\/posts\/([\w-]+)$/);
    if (mAdminPost && (req.method === 'PUT' || req.method === 'DELETE')) {
      if (!(await isAdmin(req))) return send(res, 401, { error: 'Admin only.' });
      let ok;
      if (req.method === 'DELETE') {
        ok = await store.deletePost(mAdminPost[1]);
      } else {
        const f = validatePost(await readBody(req), { allowSpotlight: true });
        const existing = await store.getPost(mAdminPost[1]);
        /* Anonymous member credits are masked in lists. Never overwrite the
           real credit line with the mask during a spotlight toggle. */
        if (existing && existing.anonymous && f.credits === 'Anonymous') f.credits = existing.credits;
        ok = await store.updatePost(mAdminPost[1], f);
      }
      return send(res, ok ? 200 : 404, ok ? { ok: true } : { error: 'Not found.' });
    }

    return send(res, 404, { error: 'Not found.' });
  } catch (e) {
    return send(res, 400, { error: e.message || 'Something failed.' });
  }
}

module.exports = handler;
