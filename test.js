'use strict';
/* End to end test against the local file store. No live data is touched. */
const http = require('http');
const fs = require('fs');
const os = require('os');
const path = require('path');

process.env.SEEN_DATA_FILE = path.join(os.tmpdir(), 'seen-test-' + Date.now() + '.json');
delete process.env.DATABASE_URL;
delete process.env.SEEN_WHATSAPP;

const handler = require('./lib/app');
const server = http.createServer(handler);

function req(method, p, body, cookie) {
  return new Promise((resolve, reject) => {
    const data = body ? JSON.stringify(body) : null;
    const r = http.request({
      host: '127.0.0.1', port: server.address().port, path: p, method,
      headers: { 'Content-Type': 'application/json', ...(cookie ? { Cookie: cookie } : {}) },
    }, res => {
      const chunks = [];
      res.on('data', c => chunks.push(c));
      res.on('end', () => resolve({
        status: res.statusCode, headers: res.headers,
        body: Buffer.concat(chunks).toString(),
      }));
    });
    r.on('error', reject);
    if (data) r.write(data);
    r.end();
  });
}
const cookieOf = r => (r.headers['set-cookie'] || [''])[0].split(';')[0];

(async () => {
  await new Promise(r => server.listen(0, r));
  const assert = (c, m) => { if (!c) throw new Error('FAIL: ' + m); console.log('ok -', m); };
  let r;

  /* public surfaces */
  r = await req('GET', '/');
  assert(r.status === 200 && r.body.includes('Create together'), 'landing loads');
  assert(r.body.includes('2349122318512'), 'WhatsApp contact uses the new number');
  assert(!r.body.includes('2349030907173'), 'old studio number is gone');
  assert(!r.body.includes('id="theme"') && !r.body.includes('seenTheme'), 'no light/dark mode toggle, white default');
  r = await req('GET', '/signup');
  assert(r.status === 200 && r.body.includes('Get in'), 'signup page loads');
  r = await req('GET', '/login');
  assert(r.status === 200 && r.body.includes('Welcome back'), 'login page loads');
  r = await req('GET', '/dashboard');
  assert(r.status === 200 && r.body.includes('Spotlight'), 'dashboard shell loads');
  r = await req('GET', '/spotlight');
  assert(r.status === 200 && r.body.includes('Open to everyone'), 'public spotlight loads signed out');
  assert(r.body.includes('not a member of SEEN'), 'copy says site member is not SEEN member');
  assert(r.body.includes('Apply to join SEEN'), 'apply to join SEEN flow is in the page');
  r = await req('GET', '/api/posts');
  assert(JSON.parse(r.body).posts.length === 0, 'board starts empty');
  r = await req('GET', '/api/me');
  assert(JSON.parse(r.body).user === null, 'signed out by default');

  /* protected member APIs */
  r = await req('POST', '/api/posts', { title: 'X' });
  assert(r.status === 401, 'member post blocked signed out');
  r = await req('DELETE', '/api/posts/abc');
  assert(r.status === 401, 'member delete blocked signed out');

  /* signup validation */
  r = await req('POST', '/api/auth/signup', { name: 'A', email: 'bad', password: 'short', craft: 'Designer' });
  assert(r.status === 400, 'bad signup rejected');
  r = await req('POST', '/api/auth/signup', {
    name: 'Ada Maker', email: 'Ada@Example.com', password: 'correct-horse-1', craft: 'Designer', role: 'creator',
  });
  assert(r.status === 201, 'signup creates account');
  const ada = cookieOf(r);
  assert(ada.startsWith('seen_user='), 'signup sets session cookie');
  assert((r.headers['set-cookie'][0]).includes('HttpOnly'), 'session cookie is httpOnly');
  r = await req('POST', '/api/auth/signup', {
    name: 'Ada Two', email: 'ada@example.com', password: 'correct-horse-2', craft: 'Tailor',
  });
  assert(r.status === 409, 'duplicate email rejected');
  r = await req('GET', '/api/me', null, ada);
  assert(JSON.parse(r.body).user.name === 'Ada Maker', 'session resolves to the member');
  assert(JSON.parse(r.body).user.role === 'creator', 'creator role stored');
  r = await req('POST', '/api/auth/signup', {
    name: 'No Craft', email: 'nocraft@example.com', password: 'correct-horse-9', role: 'creator',
  });
  assert(r.status === 400, 'creator signup needs a craft');

  /* login errors do not leak which part failed */
  r = await req('POST', '/api/auth/login', { email: 'ada@example.com', password: 'wrong-password' });
  assert(r.status === 401 && JSON.parse(r.body).error === 'Email or password is wrong.', 'wrong password, generic error');
  r = await req('POST', '/api/auth/login', { email: 'nobody@example.com', password: 'wrong-password' });
  assert(r.status === 401 && JSON.parse(r.body).error === 'Email or password is wrong.', 'unknown email, same generic error');
  r = await req('POST', '/api/auth/login', { email: 'ada@example.com', password: 'correct-horse-1' });
  assert(r.status === 200, 'login works');

  /* member drop appears on the board */
  const png = Buffer.from('89504e470d0a1a0a0000000d49484452', 'hex').toString('base64');
  r = await req('POST', '/api/posts', {
    title: 'First drop', craft: 'Designer', caption: 'Poster test.',
    credits: 'Ada Maker, Bola', media_type: 'image', mime: 'image/png', media: png,
  }, ada);
  assert(r.status === 201, 'member drops image post');
  const postId = JSON.parse(r.body).post.id;
  r = await req('GET', '/api/posts');
  let posts = JSON.parse(r.body).posts;
  assert(posts.length === 1 && posts[0].author_name === 'Ada Maker' && !posts[0].media,
    'member post on public board with author, no media leak');
  r = await req('GET', '/api/media/' + postId);
  assert(r.status === 200 && r.headers['content-type'] === 'image/png', 'media served');
  r = await req('POST', '/api/posts', {
    title: 'Too big', media_type: 'image', mime: 'image/png',
    media: Buffer.alloc(3.6 * 1024 * 1024).toString('base64'),
  }, ada);
  assert(r.status === 400, 'file over 3.5MB rejected');

  /* anonymous post hides author and credits in public */
  r = await req('POST', '/api/posts', {
    title: 'Quiet work', media_type: 'text', credits: 'Ada Maker', anonymous: true,
  }, ada);
  assert(r.status === 201, 'anonymous drop works');
  const anonId = JSON.parse(r.body).post.id;
  r = await req('GET', '/api/posts');
  const anon = JSON.parse(r.body).posts.find(p => p.id === anonId);
  assert(anon.author_name === 'Anonymous' && anon.credits === 'Anonymous' && anon.author_id === null,
    'anonymous post hides identity publicly');
  r = await req('GET', '/api/posts', null, ada);
  const own = JSON.parse(r.body).posts.find(p => p.id === anonId);
  assert(own.mine === true, 'owner still sees it as theirs');

  /* critique */
  r = await req('POST', '/api/auth/signup', {
    name: 'Bola Critic', email: 'bola@example.com', password: 'correct-horse-3',
    role: 'viewer', interests: ['Designer', 'Photographer', 'NotACraft'],
  });
  const bola = cookieOf(r);
  assert(JSON.parse(r.body).user.role === 'viewer', 'viewer role stored');
  assert(JSON.parse(r.body).user.interests.length === 2, 'viewer interests stored, junk filtered');
  r = await req('POST', '/api/posts', { title: 'Viewer drop', media_type: 'text' }, bola);
  assert(r.status === 403, 'server blocks viewer from dropping work');
  r = await req('POST', '/api/posts/' + postId + '/save', null, bola);
  assert(r.status === 200 && JSON.parse(r.body).saved === true, 'viewer saves a post');
  r = await req('GET', '/api/saved', null, bola);
  assert(JSON.parse(r.body).posts.some(p => p.id === postId), 'saved list returns the post');
  r = await req('POST', '/api/posts/' + postId + '/save', null, bola);
  assert(JSON.parse(r.body).saved === false, 'save toggles off');
  r = await req('PATCH', '/api/me', { interests: ['Editor'] }, bola);
  assert(JSON.parse(r.body).user.interests[0] === 'Editor', 'viewer updates followed crafts');
  r = await req('POST', '/api/posts/' + postId + '/comments', { body: 'Strong type. Tighten the crop.' }, bola);
  assert(r.status === 201, 'member posts critique');
  r = await req('GET', '/api/posts/' + postId + '/comments', null, ada);
  assert(JSON.parse(r.body).comments.length === 1, 'critique is persisted and listed');
  r = await req('GET', '/api/posts/' + postId + '/comments');
  assert(r.status === 200 && JSON.parse(r.body).comments.length === 1, 'critique readable signed out');
  r = await req('POST', '/api/posts/' + postId + '/comments', { body: 'Signed out' });
  assert(r.status === 401, 'posting critique needs an account');

  /* ownership on delete */
  r = await req('DELETE', '/api/posts/' + postId, null, bola);
  assert(r.status === 404, 'cannot delete someone else post');
  r = await req('DELETE', '/api/posts/' + anonId, null, ada);
  assert(r.status === 200, 'owner deletes own post');

  /* admin stays separate, setup locks, moderation works */
  r = await req('GET', '/api/admin/status');
  assert(JSON.parse(r.body).setup === true, 'admin setup open on fresh store');
  r = await req('POST', '/api/admin/posts', { title: 'X', credits: 'Y' }, ada);
  assert(r.status === 401, 'member session is not admin');
  r = await req('POST', '/api/admin/setup', { password: 'admin-pass-123' });
  assert(r.status === 200, 'admin setup');
  const admin = cookieOf(r);
  r = await req('POST', '/api/admin/setup', { password: 'other-pass-123' });
  assert(r.status === 409, 'admin setup locks after first admin');
  r = await req('POST', '/api/admin/posts', {
    title: 'Admin spotlight', craft: 'Editor', credits: 'SEEN team',
    media_type: 'text', link_url: 'https://example.com/work', spotlight: true,
  }, admin);
  assert(r.status === 201, 'admin uploads spotlight post');
  const adminPostId = JSON.parse(r.body).post.id;
  r = await req('GET', '/api/posts');
  posts = JSON.parse(r.body).posts;
  assert(posts[0].id === adminPostId && posts[0].spotlight === true,
    'spotlight post sorts first on the board');
  r = await req('PUT', '/api/admin/posts/' + postId, {
    title: 'First drop edited', craft: 'Designer', credits: 'Ada Maker, Bola',
    caption: 'Edited by admin.', spotlight: true,
  }, admin);
  assert(r.status === 200, 'admin edits and spotlights a member post');
  r = await req('POST', '/api/admin/login', { password: 'wrong' });
  assert(r.status === 401, 'admin wrong password rejected');

  /* SEEN membership: apply, review, probation, invite codes */
  r = await req('POST', '/api/auth/signup', {
    name: 'Chidi Lens', email: 'chidi@example.com', password: 'correct-horse-4',
    role: 'creator', craft: 'Photographer',
  });
  const chidi = cookieOf(r);
  assert(JSON.parse(r.body).user.membership === 'none', 'new account is not a SEEN member');
  r = await req('PATCH', '/api/me', { membership: 'member' }, chidi);
  assert(JSON.parse(r.body).user.membership === 'none', 'client cannot self-promote to member');
  r = await req('POST', '/api/membership/apply', {
    craft: 'Photographer', links: [], location: 'Nsukka', why: 'I want to build with creatives.',
    available: true, rules: true,
  }, chidi);
  assert(r.status === 400, 'application needs a work link');
  r = await req('POST', '/api/membership/apply', {
    craft: 'Photographer', links: ['https://example.com/chidi'],
    socials: { instagram: '@chidi' }, location: 'Nsukka, UNN',
    why: 'I want to build with creatives every week.', available: true, rules: true,
  }, chidi);
  assert(r.status === 201 && JSON.parse(r.body).user.membership === 'pending', 'application lands pending');
  r = await req('POST', '/api/membership/apply', {
    craft: 'Photographer', links: ['https://example.com/chidi'], location: 'Nsukka',
    why: 'I want to build with creatives every week.', available: true, rules: true,
  }, chidi);
  assert(r.status === 409, 'no duplicate application while pending');
  r = await req('GET', '/api/me', null, chidi);
  const chidiId = JSON.parse(r.body).user.id;
  r = await req('POST', '/api/admin/applications/' + chidiId, { action: 'approve' }, chidi);
  assert(r.status === 401, 'non-admin cannot approve applications');
  r = await req('GET', '/api/admin/applications', null, admin);
  assert(JSON.parse(r.body).applications.some(x => x.id === chidiId && x.membership === 'pending'),
    'admin queue lists the application');
  r = await req('POST', '/api/admin/applications/' + chidiId, { action: 'approve' }, admin);
  assert(JSON.parse(r.body).user.membership === 'probation', 'approve puts applicant on probation');
  r = await req('POST', '/api/posts/' + postId + '/comments', { body: 'Clean light. Watch the background.' }, chidi);
  assert(JSON.parse(r.body).user.membership === 'probation', 'critique alone does not finish probation');
  assert(JSON.parse(r.body).user.membership_progress.critique === true, 'probation critique progress tracked');
  r = await req('POST', '/api/posts', { title: 'Chidi first drop', media_type: 'text' }, chidi);
  assert(JSON.parse(r.body).user.membership === 'member', 'critique plus drop promotes to full member');
  r = await req('GET', '/api/posts');
  assert(JSON.parse(r.body).posts.some(x => x.author_name === 'Chidi Lens' && x.author_membership === 'member'),
    'member badge data rides on posts');

  r = await req('POST', '/api/auth/signup', {
    name: 'Dara Cut', email: 'dara@example.com', password: 'correct-horse-5',
    role: 'viewer', interests: ['Editor'],
  });
  const dara = cookieOf(r);
  r = await req('POST', '/api/membership/apply', {
    craft: 'Editor', links: ['https://example.com/dara'], location: 'Enugu',
    why: 'I cut video and want a team.', available: true, rules: true,
  }, dara);
  assert(r.status === 201, 'viewer can apply as a creator');
  const daraId = JSON.parse(r.body).user.id;
  r = await req('POST', '/api/admin/applications/' + daraId,
    { action: 'waitlist', note: 'Strong start. Drop more work first.' }, admin);
  assert(JSON.parse(r.body).user.membership === 'waitlisted', 'admin waitlists applicant');
  r = await req('GET', '/api/me', null, dara);
  assert(JSON.parse(r.body).user.review_note.includes('Drop more work'), 'waitlist note reaches applicant');
  r = await req('POST', '/api/admin/applications/' + daraId,
    { action: 'reject', note: 'Not yet. Reapply with finished work.' }, admin);
  assert(JSON.parse(r.body).user.membership === 'rejected', 'admin rejects from waitlist');
  r = await req('POST', '/api/membership/apply', {
    craft: 'Editor', links: ['https://example.com/dara2'], location: 'Enugu',
    why: 'I cut video and want a team, weekly.', available: true, rules: true,
  }, dara);
  assert(r.status === 201 && JSON.parse(r.body).user.membership === 'pending', 'rejected applicant can reapply');
  r = await req('GET', '/api/membership/members', null, dara);
  assert(r.status === 403, 'member area blocked before approval');

  r = await req('POST', '/api/admin/invites', null, admin);
  assert(r.status === 201 && JSON.parse(r.body).code.startsWith('SEEN-'), 'admin generates invite code');
  const inviteCode = JSON.parse(r.body).code;
  r = await req('POST', '/api/auth/signup', {
    name: 'Eve Founder', email: 'eve@example.com', password: 'correct-horse-6',
    role: 'viewer', interests: ['Designer'],
  });
  const eve = cookieOf(r);
  r = await req('POST', '/api/membership/redeem', { code: inviteCode, craft: 'Designer' }, eve);
  assert(JSON.parse(r.body).user.membership === 'probation', 'invite code lands on probation');
  assert(JSON.parse(r.body).user.role === 'creator', 'invite redemption makes viewer a creator');
  r = await req('POST', '/api/membership/redeem', { code: inviteCode, craft: 'Editor' }, dara);
  assert(r.status === 400, 'invite code cannot be reused');
  r = await req('POST', '/api/admin/settings', { whatsapp_invite: 'https://example.com/nope' }, admin);
  assert(r.status === 400, 'whatsapp invite must be a group link');
  r = await req('POST', '/api/admin/settings',
    { whatsapp_invite: 'https://chat.whatsapp.com/testinvite' }, admin);
  assert(r.status === 200, 'admin sets members whatsapp invite');
  r = await req('GET', '/api/membership/members', null, eve);
  assert(JSON.parse(r.body).whatsapp_invite.includes('chat.whatsapp.com'), 'members see whatsapp invite');
  assert(JSON.parse(r.body).members.some(m => m.name === 'Chidi Lens'), 'member directory lists members');
  r = await req('GET', '/api/admin/applications', null, admin);
  assert(JSON.parse(r.body).invites.some(i => i.used === true), 'admin sees used invite codes');

  /* role switch unlocks dropping */
  r = await req('PATCH', '/api/me', { role: 'creator', craft: 'Photographer' }, bola);
  assert(JSON.parse(r.body).user.role === 'creator', 'viewer switches to creator');
  r = await req('POST', '/api/posts', { title: 'Now I can drop', media_type: 'text' }, bola);
  assert(r.status === 201, 'switched creator can drop work');
  const bolaPostId = JSON.parse(r.body).post.id;
  r = await req('DELETE', '/api/posts/' + bolaPostId, null, bola);
  assert(r.status === 200, 'switched creator deletes own post');

  /* logout and account deletion clean up */
  r = await req('POST', '/api/auth/logout', null, bola);
  assert(r.status === 200, 'logout works');
  r = await req('GET', '/api/me', null, bola);
  assert(JSON.parse(r.body).user === null, 'session gone after logout');
  r = await req('DELETE', '/api/auth/account', null, ada);
  assert(r.status === 200, 'delete account works');
  r = await req('GET', '/api/posts');
  posts = JSON.parse(r.body).posts;
  assert(!posts.some(p => p.id === postId), 'deleted account posts are removed');
  assert(posts.some(p => p.id === adminPostId), 'admin post survives member deletion');

  server.close();
  fs.unlinkSync(process.env.SEEN_DATA_FILE);
  console.log('ALL TESTS PASSED');
})().catch(e => { console.error(e); process.exit(1); });
