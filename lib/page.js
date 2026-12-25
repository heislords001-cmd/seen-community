'use strict';
function page(whatsapp, crafts) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>SEEN. Create together. Get seen together.</title>
<meta name="description" content="Creatives drop work, get feedback, build together, get seen.">
<style>
:root{color-scheme:dark;--bg:#0a0a0a;--card:#161616;--line:#2a2a2a;--text:#f5f5f2;--muted:#a8a8a2;--red:#e10600;--pill:#f5f5f2;--pill-text:#0a0a0a}
html.light{color-scheme:light;--bg:#f7f7f4;--card:#fff;--line:#e3e3dc;--text:#111;--muted:#5c5c56;--pill:#111;--pill-text:#fff}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--text);font-family:Inter,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}button,input,select,textarea{font:inherit}
.wrap{max-width:560px;margin:0 auto;padding:0 18px 110px}
header{position:sticky;top:0;z-index:5;background:var(--bg);border-bottom:1px solid var(--line)}
.bar{max-width:560px;margin:0 auto;padding:12px 18px;display:flex;align-items:center;gap:10px}
.logo{font-weight:900;font-style:italic;font-size:26px;letter-spacing:-.04em}.eye{color:var(--red);font-style:normal}
.bar nav{margin-left:auto;display:flex;gap:8px;align-items:center}
.chip,.btn{border:1px solid var(--line);background:var(--card);color:var(--text);border-radius:999px;padding:9px 15px;font-weight:700;font-size:14px;cursor:pointer;min-height:40px;display:inline-flex;align-items:center;justify-content:center;transition:transform .15s cubic-bezier(.23,1,.32,1)}
.btn:active,.chip:active{transform:scale(.97)}
.btn.primary{background:var(--red);border-color:var(--red);color:#fff}
.btn.solid{background:var(--pill);color:var(--pill-text);border-color:var(--pill)}
.hero{padding:52px 0 30px;text-align:left}
.hero h1{font-size:clamp(64px,20vw,104px);line-height:.9;margin:0;font-weight:900;font-style:italic;letter-spacing:-.05em}
.hero p{font-size:20px;font-weight:700;margin:16px 0 6px}.hero .sub{color:var(--muted);font-weight:500;font-size:16px;margin:0 0 24px}
.row{display:flex;gap:10px;flex-wrap:wrap}
h2{font-size:15px;text-transform:uppercase;letter-spacing:.12em;color:var(--red);margin:38px 0 14px}
.steps{display:grid;gap:10px}.step{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:16px 18px;font-weight:800;font-size:18px}
.step span{display:block;color:var(--muted);font-weight:500;font-size:14px;margin-top:3px}
.crafts{display:flex;flex-wrap:wrap;gap:8px}.crafts span{border:1px solid var(--line);border-radius:999px;padding:8px 13px;font-size:14px;font-weight:600;background:var(--card)}
.post{background:var(--card);border:1px solid var(--line);border-radius:24px;overflow:hidden;margin-bottom:16px}
.post img,.post video{width:100%;display:block;aspect-ratio:4/5;object-fit:cover;background:#000}
.post audio{width:100%;display:block;padding:18px 14px 4px}
.post .body{padding:16px 18px 18px}.post h3{margin:0;font-size:21px;letter-spacing:-.02em}
.meta{color:var(--muted);font-size:14px;margin-top:5px}.cap{margin-top:9px;line-height:1.45}
.tag{display:inline-block;background:var(--red);color:#fff;border-radius:999px;padding:4px 10px;font-size:12px;font-weight:800;margin-bottom:10px;text-transform:uppercase;letter-spacing:.06em}
.empty{border:1.5px dashed var(--line);border-radius:24px;padding:38px 22px;text-align:center;color:var(--muted)}
.empty b{color:var(--text);display:block;font-size:20px;margin-bottom:6px}
.rules{display:grid;gap:8px;color:var(--muted);font-weight:600}
form{display:grid;gap:12px;margin-top:8px}label{font-weight:700;font-size:14px;display:grid;gap:7px}
input,select,textarea{background:var(--card);border:1px solid var(--line);color:var(--text);border-radius:16px;padding:14px 15px;font-size:16px;width:100%}
textarea{min-height:84px;resize:vertical}:focus-visible{outline:2px solid var(--red);outline-offset:2px}
.check{display:flex;gap:10px;align-items:center;font-weight:600}.check input{width:20px;height:20px;accent-color:var(--red)}
.note{color:var(--muted);font-size:14px}.err{color:var(--red);font-weight:700;min-height:20px}
.back{color:var(--muted);font-weight:700;display:inline-block;margin:22px 0 4px}
.big{font-size:42px;font-weight:900;font-style:italic;letter-spacing:-.04em;margin:6px 0 8px}
.admin-item{display:flex;gap:10px;align-items:center;background:var(--card);border:1px solid var(--line);border-radius:18px;padding:13px 15px;margin-bottom:10px}
.admin-item div{flex:1;min-width:0}.admin-item b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.small{padding:7px 12px;min-height:36px;font-size:13px}
footer{color:var(--muted);text-align:center;padding:34px 0 8px;font-weight:700}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}
</style></head><body>
<header><div class="bar"><a class="logo" href="/">SEEN<span class="eye">.</span></a>
<nav><button class="chip" id="theme" type="button">Light</button><a class="chip" href="/join">Join</a></nav></div></header>
<main class="wrap" id="app"></main>
<script>
var WA=${JSON.stringify(whatsapp)},CRAFTS=${JSON.stringify(crafts)};
var app=document.getElementById('app');
function esc(s){return String(s||'').replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var themeBtn=document.getElementById('theme');
function setTheme(t){document.documentElement.classList.toggle('light',t==='light');themeBtn.textContent=t==='light'?'Dark':'Light';try{localStorage.seenTheme=t}catch(e){}}
setTheme((function(){try{return localStorage.seenTheme||'dark'}catch(e){return'dark'}})());
themeBtn.onclick=function(){setTheme(document.documentElement.classList.contains('light')?'dark':'light')};
function mediaHtml(p){
  if(p.media_type==='image')return '<img src="/api/media/'+p.id+'" alt="'+esc(p.title)+'">';
  if(p.media_type==='video')return '<video src="/api/media/'+p.id+'" controls playsinline></video>';
  if(p.media_type==='audio')return '<audio src="/api/media/'+p.id+'" controls></audio>';
  return '';
}
function postHtml(p){
  return '<article class="post">'+mediaHtml(p)+'<div class="body">'
  +(p.spotlight?'<span class="tag">Spotlight</span>':'')
  +'<h3>'+esc(p.title)+'</h3><div class="meta">'+esc(p.craft)+' · '+esc(p.credits)+'</div>'
  +(p.caption?'<p class="cap">'+esc(p.caption)+'</p>':'')
  +(p.link_url?'<p><a class="btn small" href="'+esc(p.link_url)+'" target="_blank" rel="noopener">Open work</a></p>':'')
  +'</div></article>';
}
function home(){
  app.innerHTML='<section class="hero"><h1>SEEN<span class="eye">.</span></h1>'
  +'<p>Create together. Get seen together.</p><p class="sub">Drop work. Get feedback. Build together.</p>'
  +'<div class="row"><a class="btn primary" href="/join">Join SEEN</a><a class="btn" href="#showcase">See work</a></div></section>'
  +'<h2>How it works</h2><div class="steps">'
  +'<div class="step">1. Drop<span>Post what you are making.</span></div>'
  +'<div class="step">2. Critique<span>Honest feedback. No tearing down.</span></div>'
  +'<div class="step">3. Publish<span>Finished work goes out. Everyone credited.</span></div></div>'
  +'<h2>Who it is for</h2><div class="crafts">'+CRAFTS.map(function(c){return '<span>'+c+'</span>'}).join('')+'</div>'
  +'<h2 id="showcase">Showcase</h2><div id="posts"><div class="empty">Loading work...</div></div>'
  +'<h2>Rules</h2><div class="rules"><div>Credit everyone who helped.</div><div>Your work stays yours.</div><div>Shy? Post anonymous.</div><div>No spam. No stealing ideas.</div></div>'
  +'<div class="row" style="margin-top:30px"><a class="btn primary" href="/join">Join SEEN</a></div>'
  +'<footer>SEEN. Main first. Schools next.</footer>';
  fetch('/api/posts').then(function(r){return r.json()}).then(function(d){
    var el=document.getElementById('posts');if(!el)return;
    el.innerHTML=d.posts.length?d.posts.map(postHtml).join(''):'<div class="empty"><b>Nothing here yet.</b>First finished work lands here.<br><br><a class="btn primary" href="/join">Be in the first drop</a></div>';
  }).catch(function(){var el=document.getElementById('posts');if(el)el.innerHTML='<div class="empty"><b>Could not load work.</b>Refresh to try again.</div>'});
}
function craftOptions(sel){return CRAFTS.map(function(c){return '<option'+(c===sel?' selected':'')+'>'+c+'</option>'}).join('')}
function join(){
  app.innerHTML='<a class="back" href="/">← Back</a><div class="big">Join SEEN<span class="eye">.</span></div>'
  +'<p class="note">Fill this. It opens WhatsApp. Just tap send.</p>'
  +'<form id="joinForm"><label>Your name<input name="name" required autocomplete="name"></label>'
  +'<label>Your craft<select name="craft">'+craftOptions()+'</select></label>'
  +'<label>School<input name="school" placeholder="UNN, UNIZIK, other"></label>'
  +'<label>Link to your work<input name="link" inputmode="url" placeholder="Instagram, TikTok, portfolio"></label>'
  +'<label>What do you want to make?<textarea name="make" required></textarea></label>'
  +'<label class="check"><input type="checkbox" name="anon"> Keep me anonymous at first</label>'
  +'<button class="btn primary" type="submit">Send on WhatsApp</button></form>';
  document.getElementById('joinForm').onsubmit=function(e){
    e.preventDefault();var f=new FormData(e.target);
    var msg='SEEN application\\nName: '+f.get('name')+'\\nCraft: '+f.get('craft')
      +(f.get('school')?'\\nSchool: '+f.get('school'):'')
      +(f.get('link')?'\\nWork: '+f.get('link'):'')
      +'\\nI want to make: '+f.get('make')
      +(f.get('anon')?'\\nAnonymous at first: yes':'');
    window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(msg),'_blank');
  };
}
function admin(){
  app.innerHTML='<a class="back" href="/">← Back</a><div class="big">Admin<span class="eye">.</span></div><div id="adminBody"><p class="note">Loading...</p></div>';
  fetch('/api/admin/status').then(function(r){return r.json()}).then(function(s){
    var el=document.getElementById('adminBody');
    if(s.setup){
      el.innerHTML='<p class="note">First time here. Set the admin password now. This locks after.</p>'
      +'<form id="authForm"><label>Admin password<input type="password" name="password" required minlength="8" autocomplete="new-password"></label>'
      +'<div class="err" id="err"></div><button class="btn primary">Set password</button></form>';
      authSubmit('/api/admin/setup');
    }else if(!s.admin){
      el.innerHTML='<form id="authForm"><label>Admin password<input type="password" name="password" required autocomplete="current-password"></label>'
      +'<div class="err" id="err"></div><button class="btn primary">Sign in</button></form>';
      authSubmit('/api/admin/login');
    }else adminHome();
  });
}
function authSubmit(url){
  document.getElementById('authForm').onsubmit=function(e){
    e.preventDefault();var f=new FormData(e.target);
    fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({password:f.get('password')})})
    .then(function(r){return r.json().then(function(d){if(!r.ok)throw new Error(d.error||'Failed.');adminHome()})})
    .catch(function(err){document.getElementById('err').textContent=err.message});
  };
}
function adminHome(){
  var el=document.getElementById('adminBody');
  el.innerHTML='<p class="note">Upload finished work. It shows on the site at once.</p>'
  +'<form id="upForm"><label>Title<input name="title" required></label>'
  +'<label>Craft<select name="craft">'+craftOptions()+'</select></label>'
  +'<label>Credits<input name="credits" required placeholder="Names of everyone who helped"></label>'
  +'<label>Caption<textarea name="caption" placeholder="One short line."></textarea></label>'
  +'<label>Type<select name="media_type" id="mtype"><option value="image">Image</option><option value="video">Video</option><option value="audio">Audio</option><option value="text">Text or link only</option></select></label>'
  +'<label id="fileRow">File<input type="file" name="file" accept="image/*"></label>'
  +'<p class="note">Max file size 3.5MB. For big video, use a link.</p>'
  +'<label>Link (optional)<input name="link_url" inputmode="url" placeholder="https://"></label>'
  +'<label class="check"><input type="checkbox" name="spotlight"> Spotlight this</label>'
  +'<div class="err" id="err"></div><button class="btn primary" id="upBtn">Upload</button></form>'
  +'<h2>On the site</h2><div id="adminPosts">Loading...</div>'
  +'<button class="btn" id="logout" type="button">Sign out</button>';
  var mtype=document.getElementById('mtype');
  mtype.onchange=function(){
    document.getElementById('fileRow').style.display=mtype.value==='text'?'none':'grid';
    document.querySelector('input[name=file]').accept=mtype.value+'/*';
  };
  document.getElementById('logout').onclick=function(){fetch('/api/admin/logout',{method:'POST'}).then(admin)};
  document.getElementById('upForm').onsubmit=function(e){
    e.preventDefault();var f=new FormData(e.target),btn=document.getElementById('upBtn'),err=document.getElementById('err');
    err.textContent='';btn.disabled=true;btn.textContent='Uploading...';
    var payload={title:f.get('title'),craft:f.get('craft'),credits:f.get('credits'),caption:f.get('caption'),media_type:f.get('media_type'),link_url:f.get('link_url'),spotlight:!!f.get('spotlight')};
    function send(){
      fetch('/api/admin/posts',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)})
      .then(function(r){return r.json().then(function(d){if(!r.ok)throw new Error(d.error||'Upload failed.');e.target.reset();mtype.onchange();loadAdminPosts()})})
      .catch(function(x){err.textContent=x.message})
      .finally(function(){btn.disabled=false;btn.textContent='Upload'});
    }
    var file=f.get('file');
    if(payload.media_type!=='text'){
      if(!file||!file.size){err.textContent='Pick a file.';btn.disabled=false;btn.textContent='Upload';return}
      if(file.size>3.5*1024*1024){err.textContent='File too big. Max 3.5MB. Use a link for big video.';btn.disabled=false;btn.textContent='Upload';return}
      var reader=new FileReader();
      reader.onload=function(){payload.mime=file.type;payload.media=String(reader.result).split(',')[1];send()};
      reader.readAsDataURL(file);
    }else send();
  };
  loadAdminPosts();
}
function loadAdminPosts(){
  fetch('/api/posts').then(function(r){return r.json()}).then(function(d){
    var el=document.getElementById('adminPosts');if(!el)return;
    el.innerHTML=d.posts.length?d.posts.map(function(p){
      return '<div class="admin-item"><div><b>'+esc(p.title)+'</b><span class="note">'+esc(p.craft)+' · '+esc(p.credits)+(p.spotlight?' · Spotlight':'')+'</span></div>'
      +'<button class="btn small" data-edit="'+p.id+'" type="button">Edit</button>'
      +'<button class="btn small" data-spot="'+p.id+'" type="button">'+(p.spotlight?'Unspotlight':'Spotlight')+'</button>'
      +'<button class="btn small" data-del="'+p.id+'" type="button">Delete</button></div>';
    }).join(''):'<p class="note">Nothing uploaded yet.</p>';
    el.querySelectorAll('[data-del]').forEach(function(b){b.onclick=function(){
      if(!confirm('Delete this post?'))return;
      fetch('/api/admin/posts/'+b.dataset.del,{method:'DELETE'}).then(loadAdminPosts);
    }});
    el.querySelectorAll('[data-edit]').forEach(function(b){b.onclick=function(){
      var p=d.posts.find(function(x){return x.id===b.dataset.edit});
      var title=prompt('Title',p.title);if(title===null)return;
      var credits=prompt('Credits',p.credits);if(credits===null)return;
      var caption=prompt('Caption',p.caption||'');if(caption===null)return;
      p.title=title;p.credits=credits;p.caption=caption;
      fetch('/api/admin/posts/'+p.id,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(p)}).then(loadAdminPosts);
    }});
    el.querySelectorAll('[data-spot]').forEach(function(b){b.onclick=function(){
      var p=d.posts.find(function(x){return x.id===b.dataset.spot});p.spotlight=!p.spotlight;
      fetch('/api/admin/posts/'+p.id,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(p)}).then(loadAdminPosts);
    }});
  });
}
if(location.pathname==='/join')join();else if(location.pathname==='/admin')admin();else home();
</script></body></html>`;
}
module.exports = { page };
