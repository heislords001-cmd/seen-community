'use strict';
const http = require('http'); const fs = require('fs'); const os = require('os'); const path = require('path');
process.env.SEEN_DATA_FILE = path.join(os.tmpdir(), 'seen-test-' + Date.now() + '.json');
delete process.env.DATABASE_URL;
const handler = require('./lib/app');
const server = http.createServer(handler);
function req(method, p, body, cookie) { return new Promise((resolve, reject) => {
  const data = body ? JSON.stringify(body) : null;
  const r = http.request({ host: '127.0.0.1', port: server.address().port, path: p, method, headers: { 'Content-Type': 'application/json', ...(cookie ? { Cookie: cookie } : {}) } }, res => {
    const chunks = []; res.on('data', c => chunks.push(c)); res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body: Buffer.concat(chunks).toString() }));
  }); r.on('error', reject); if (data) r.write(data); r.end();
});}
(async () => {
  await new Promise(r => server.listen(0, r));
  const assert = (c, m) => { if (!c) throw new Error('FAIL: ' + m); console.log('ok -', m); };
  let r = await req('GET', '/'); assert(r.status === 200 && r.body.includes('Create together'), 'home loads');
  r = await req('GET', '/join'); assert(r.status === 200 && r.body.includes('wa.me'), 'join page with WhatsApp');
  r = await req('GET', '/api/posts'); assert(JSON.parse(r.body).posts.length === 0, 'showcase starts empty');
  r = await req('POST', '/api/admin/posts', { title: 'X', credits: 'Y' }); assert(r.status === 401, 'upload blocked signed out');
  r = await req('POST', '/api/admin/setup', { password: 'test-pass-123' }); assert(r.status === 200, 'admin setup');
  const cookie = r.headers['set-cookie'][0].split(';')[0];
  r = await req('POST', '/api/admin/setup', { password: 'other-pass-123' }); assert(r.status === 409, 'setup locks after first admin');
  const png = Buffer.from('89504e470d0a1a0a0000000d49484452', 'hex').toString('base64');
  r = await req('POST', '/api/admin/posts', { title: 'First drop', craft: 'Designer', credits: 'Ada, Bola', caption: 'Test.', media_type: 'image', mime: 'image/png', media: png, spotlight: true }, cookie);
  assert(r.status === 201, 'admin upload image'); const id = JSON.parse(r.body).post.id;
  r = await req('GET', '/api/posts'); const posts = JSON.parse(r.body).posts;
  assert(posts.length === 1 && posts[0].title === 'First drop' && !posts[0].media, 'upload appears in public showcase, no media leak in list');
  r = await req('GET', '/api/media/' + id); assert(r.status === 200 && r.headers['content-type'] === 'image/png', 'media served');
  r = await req('PUT', '/api/admin/posts/' + id, { title: 'First drop edited', craft: 'Designer', credits: 'Ada, Bola', caption: 'Edited.', spotlight: false }, cookie);
  assert(r.status === 200, 'admin edit');
  r = await req('POST', '/api/admin/login', { password: 'wrong' }); assert(r.status === 401, 'wrong password rejected');
  r = await req('DELETE', '/api/admin/posts/' + id, null, cookie); assert(r.status === 200, 'admin delete');
  r = await req('GET', '/api/posts'); assert(JSON.parse(r.body).posts.length === 0, 'showcase empty after delete');
  server.close(); fs.unlinkSync(process.env.SEEN_DATA_FILE);
  console.log('ALL TESTS PASSED');
})().catch(e => { console.error(e); process.exit(1); });
