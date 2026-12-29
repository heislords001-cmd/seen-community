'use strict';
/* SEEN front end. One page shell, client routes:
   / landing, /signup, /login, /dashboard, /admin. /join sends to /signup.
   Art direction: campus noticeboard poster. Paper, ink, red marker. */
function page(whatsapp, crafts) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>SEEN. Create together. Get seen together.</title>
<meta name="description" content="Creatives drop work, get honest feedback, build together and get seen.">
<meta name="theme-color" media="(prefers-color-scheme: light)" content="#f4f1ea">
<meta name="theme-color" media="(prefers-color-scheme: dark)" content="#101010">
<style>
:root{
  color-scheme:light;
  --paper:#f4f1ea; --sheet:#fffdf7; --soft:#e9e3d5;
  --ink:#121210; --muted:#55524a; --red:#c90400; --red-ink:#ffffff;
  --hero-bg:#0d0d0c; --hero-ink:#f7f4ec; --hero-muted:#c9c4b6;
  --line:#121210; --ease:cubic-bezier(.23,1,.32,1);
}
html.dark{
  color-scheme:dark;
  --paper:#101010; --sheet:#1b1b19; --soft:#232320;
  --ink:#f4f1ea; --muted:#bab4a5; --red:#ff2b1f;
  --hero-bg:#f4f1ea; --hero-ink:#0d0d0c; --hero-muted:#4c4941;
  --line:#f4f1ea;
}
*{box-sizing:border-box}
html{-webkit-tap-highlight-color:transparent;-webkit-text-size-adjust:100%;scroll-behavior:smooth}
body{margin:0;background:var(--paper);color:var(--ink);
  font-family:Archivo,Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
  -webkit-font-smoothing:antialiased;line-height:1.45}
a{color:inherit}
button,input,select,textarea{font:inherit;color:inherit}
button,a,[role="tab"]{touch-action:manipulation}
button,[role="tab"],.btn{user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
:focus-visible{outline:3px solid var(--red);outline-offset:2px}
::selection{background:var(--red);color:#fff}
.skip{position:absolute;left:12px;top:-60px;z-index:60;background:var(--ink);color:var(--paper);
  padding:12px 16px;font-weight:800;border-radius:3px;transition:transform 160ms var(--ease)}
.skip:focus{top:12px}
.wrap{max-width:1180px;margin:0 auto;padding:0 20px}
.eye{color:var(--red)}

/* header */
header{position:sticky;top:0;z-index:40;background:var(--paper);border-bottom:2px solid var(--line);
  padding-top:env(safe-area-inset-top,0px)}
.bar{max-width:1180px;margin:0 auto;padding:10px 20px;display:flex;align-items:center;gap:8px;min-height:60px}
.logo{font-weight:900;font-style:italic;font-size:30px;letter-spacing:-.05em;text-decoration:none;line-height:1;padding:6px 2px}
.bar nav{margin-left:auto;display:flex;align-items:center;gap:6px;flex-wrap:wrap;justify-content:flex-end}
.navlink{font-weight:800;font-size:15px;text-decoration:none;padding:11px 10px;min-height:44px;display:inline-flex;align-items:center;border-radius:3px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;
  padding:12px 22px;border:2px solid var(--ink);border-radius:3px;background:transparent;color:var(--ink);
  font-weight:900;font-size:16px;text-decoration:none;cursor:pointer;
  transition:transform 140ms var(--ease),background-color 140ms ease,color 140ms ease}
.btn:active{transform:scale(.97)}
.btn.red{background:var(--red);border-color:var(--red);color:var(--red-ink)}
.btn.ink{background:var(--ink);color:var(--paper)}
.btn.small{min-height:44px;padding:9px 16px;font-size:14px}
.btn[disabled]{opacity:.55;cursor:wait}
.themebtn{min-height:44px;padding:9px 12px;border:2px solid var(--line);border-radius:3px;background:transparent;
  font-weight:800;font-size:14px;cursor:pointer;transition:transform 140ms var(--ease)}
.themebtn:active{transform:scale(.97)}
@media(max-width:640px){
  .bar{padding:8px 14px;gap:4px;min-height:58px;flex-wrap:nowrap}
  .logo{font-size:23px}
  .bar nav{flex-wrap:nowrap;gap:2px}
  .navlink{padding:11px 5px;font-size:13.5px;white-space:nowrap}
  .btn.small{padding:9px 13px;white-space:nowrap}
  .themebtn{padding:9px 10px;font-size:13px;white-space:nowrap}
}
@media(hover:hover) and (pointer:fine){
  .btn:hover{transform:translateY(-2px)}
  .navlink:hover{color:var(--red)}
  .themebtn:hover{background:var(--soft)}
}

/* hero poster */
.hero{background:var(--hero-bg);color:var(--hero-ink);overflow:hidden;position:relative;
  display:flex;flex-direction:column;min-height:calc(100svh - 60px)}
.hero::before{content:"";position:absolute;right:-130px;top:13%;width:min(62vw,430px);aspect-ratio:1;
  border:30px solid var(--red);border-radius:50%;opacity:.92;pointer-events:none}
.hero::after{content:"";position:absolute;right:calc(min(62vw,430px)/2 - 130px - 34px);top:calc(13% + min(62vw,430px)/2 - 34px);
  width:68px;height:68px;border-radius:50%;background:var(--hero-ink);pointer-events:none}
.hero-in{max-width:1180px;width:100%;margin:0 auto;padding:30px 20px 0;flex:1;position:relative;z-index:1;
  display:flex;flex-direction:column;justify-content:flex-end}
.hero-top{display:flex;justify-content:space-between;gap:16px;font-weight:800;font-size:15px;
  color:var(--hero-muted);margin-bottom:auto;padding-bottom:40px}
.hero-top .stamp{color:var(--red);border:2px solid var(--red);padding:5px 10px;transform:rotate(3deg);
  text-transform:uppercase;letter-spacing:.08em;font-size:12px;white-space:nowrap}
.hero h1{margin:0;font-size:clamp(104px,29vw,320px);line-height:.8;font-weight:900;font-style:italic;letter-spacing:-.06em}
.hero .tag{font-size:clamp(27px,6.4vw,52px);font-weight:900;letter-spacing:-.03em;line-height:1.05;margin:22px 0 10px;max-width:14ch;text-wrap:balance}
.hero .sub{color:var(--hero-muted);font-size:17px;font-weight:600;margin:0 0 28px;max-width:42ch}
.hero-cta{display:flex;gap:10px;flex-wrap:wrap;align-items:center;padding-bottom:44px}
.hero .btn{border-color:var(--hero-ink);color:var(--hero-ink)}
.hero .btn.red{border-color:var(--red);color:#fff}
.hero .seework{font-weight:900;padding:12px 6px;min-height:48px;display:inline-flex;align-items:center;
  text-underline-offset:5px;text-decoration-thickness:3px;text-decoration-color:var(--red)}
.ticker{background:var(--red);color:#fff;transform:rotate(-1.1deg) scale(1.03);overflow:hidden;
  margin:0 -10px -14px;padding:10px 0;position:relative;z-index:2}
.ticker-track{display:flex;gap:0;width:max-content;animation:tick 30s linear infinite;
  font-weight:900;font-style:italic;font-size:19px;letter-spacing:-.01em;white-space:nowrap}
.ticker-track span{padding-right:14px}
@keyframes tick{to{transform:translateX(-50%)}}
.rise{animation:rise 260ms var(--ease) both}
.rise.d1{animation-delay:40ms}.rise.d2{animation-delay:80ms}.rise.d3{animation-delay:120ms}.rise.d4{animation-delay:160ms}
@keyframes rise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}

/* sections */
section.block{padding-top:64px;padding-bottom:8px}
h2.big{font-size:clamp(42px,9vw,76px);font-weight:900;font-style:italic;letter-spacing:-.045em;
  line-height:.95;margin:0 0 28px;text-wrap:balance}
.lede{font-size:18px;font-weight:600;color:var(--muted);max-width:46ch;margin:-14px 0 30px}
.loop{border-top:2px solid var(--line)}
.loop-row{display:grid;gap:2px;padding:26px 0;border-bottom:2px solid var(--line)}
.loop-row .verb{font-size:clamp(44px,11vw,92px);font-weight:900;font-style:italic;letter-spacing:-.05em;line-height:.9}
.loop-row .verb em{font-style:italic;color:var(--red)}
.loop-row p{margin:0;font-size:18px;font-weight:650;color:var(--muted);max-width:34ch}
@media(min-width:860px){
  .loop-row{grid-template-columns:1.2fr .8fr;align-items:end}
  .loop-row:nth-child(2){margin-left:14%}
  .loop-row:nth-child(3){margin-left:28%}
}
.wall{font-weight:900;font-style:italic;letter-spacing:-.03em;line-height:1.22;
  font-size:clamp(26px,6.6vw,54px);max-width:20ch}
.wall .dot{color:var(--red);font-style:normal;font-size:.45em;vertical-align:.5em;padding:0 .18em}
.wall .dim{color:var(--muted)}

/* showcase board */
.board{background:var(--soft);border:2px solid var(--line);padding:22px 16px 8px;margin-bottom:10px;
  background-image:radial-gradient(var(--muted) 1.1px,transparent 1.2px);background-size:22px 22px}
.posts{display:grid;gap:26px}
@media(min-width:760px){.posts{grid-template-columns:1fr 1fr}}
@media(min-width:1100px){.posts.three{grid-template-columns:1fr 1fr 1fr}}
.post{background:var(--sheet);color:var(--ink);border:2px solid var(--line);position:relative;
  box-shadow:6px 6px 0 rgba(0,0,0,.85);margin-bottom:18px;min-width:0}
html.dark .post{box-shadow:6px 6px 0 rgba(0,0,0,.9)}
.post:nth-child(odd){transform:rotate(-.55deg)}
.post:nth-child(even){transform:rotate(.45deg)}
.post::before{content:"";position:absolute;top:-13px;left:50%;width:96px;height:24px;z-index:3;
  transform:translateX(-50%) rotate(-2deg);background:rgba(217,4,0,.82)}
.post img,.post video{width:100%;display:block;aspect-ratio:4/5;max-height:58svh;object-fit:cover;background:#000}
.post audio{width:100%;display:block;padding:26px 14px 6px}
.post .body{padding:18px 18px 20px;min-width:0}
.post h3{margin:0;font-size:24px;font-weight:900;letter-spacing:-.025em;line-height:1.12;overflow-wrap:anywhere}
.meta{color:var(--muted);font-weight:700;font-size:14px;margin-top:7px;overflow-wrap:anywhere}
.cap{margin:10px 0 0;line-height:1.5;overflow-wrap:anywhere}
.stamp-tag{display:inline-block;color:var(--red);border:2px solid var(--red);font-weight:900;
  text-transform:uppercase;letter-spacing:.08em;font-size:12px;padding:4px 9px;transform:rotate(-2.5deg);margin-bottom:12px}
.post .actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:16px}
.empty{border:2.5px dashed var(--line);padding:44px 22px;text-align:left;background:var(--sheet);margin-bottom:18px}
.empty b{display:block;font-size:clamp(28px,7vw,42px);font-weight:900;font-style:italic;letter-spacing:-.03em;line-height:1.05;margin-bottom:10px}
.empty p{color:var(--muted);font-weight:600;margin:0 0 20px;max-width:40ch}
.skel{border:2px solid var(--line);background:var(--sheet);padding:20px;margin-bottom:18px;font-weight:800;color:var(--muted)}

/* rules + final cta */
.rules{background:var(--hero-bg);color:var(--hero-ink);margin-top:72px;padding:56px 0}
.rules h2{color:var(--hero-ink)}
.rule{font-size:clamp(27px,6.8vw,54px);font-weight:900;font-style:italic;letter-spacing:-.035em;
  line-height:1.12;padding:14px 0;border-top:1px solid var(--hero-muted)}
.rule .slash{color:var(--red);font-style:normal;padding-right:10px}
.finalcta{display:block;background:var(--red);color:#fff;text-decoration:none;padding:52px 0 46px;overflow:hidden}
.finalcta .huge{display:block;font-size:clamp(58px,15vw,150px);font-weight:900;font-style:italic;
  letter-spacing:-.055em;line-height:.88;transition:transform 200ms var(--ease)}
.finalcta .small-line{display:block;margin-top:16px;font-weight:800;font-size:17px}
@media(hover:hover) and (pointer:fine){.finalcta:hover .huge{transform:translateX(10px)}}
.finalcta:active .huge{transform:scale(.985)}
footer{background:#0d0d0c;color:#f7f4ec;padding:38px 0 calc(34px + env(safe-area-inset-bottom,0px))}
footer .flogo{font-size:42px;font-weight:900;font-style:italic;letter-spacing:-.05em}
footer p{color:#c9c4b6;font-weight:650;margin:8px 0 20px}
footer nav{display:flex;gap:18px;flex-wrap:wrap}
footer a{font-weight:800;min-height:44px;display:inline-flex;align-items:center;text-underline-offset:4px}

/* forms, auth, sheets */
.page-head{background:var(--hero-bg);color:var(--hero-ink);padding:44px 0 40px}
.page-head h1{margin:0;font-size:clamp(54px,14vw,110px);font-weight:900;font-style:italic;letter-spacing:-.055em;line-height:.9}
.page-head p{color:var(--hero-muted);font-weight:650;font-size:17px;margin:14px 0 0;max-width:44ch}
.sheet{background:var(--sheet);border:2px solid var(--line);box-shadow:6px 6px 0 rgba(0,0,0,.85);
  padding:24px 20px;margin:28px 0 70px;max-width:560px}
form{display:grid;gap:18px}
label{font-weight:850;font-size:15px;display:grid;gap:8px;min-width:0}
input,select,textarea{background:transparent;border:0;border-bottom:2.5px solid var(--line);border-radius:0;
  padding:11px 2px;font-size:16px;width:100%;min-height:48px}
textarea{border:2.5px solid var(--line);padding:12px;min-height:96px;resize:vertical;background:var(--paper)}
select{border:2.5px solid var(--line);padding:11px 12px;background:var(--paper)}
input[type="file"]{border:2.5px dashed var(--line);padding:16px 12px;background:var(--paper)}
input:focus,select:focus,textarea:focus{outline:none;border-color:var(--red);box-shadow:0 3px 0 var(--red)}
textarea:focus,select:focus,input[type="file"]:focus{box-shadow:3px 3px 0 var(--red)}
::placeholder{color:var(--muted);opacity:.85}
.check{display:flex;gap:12px;align-items:center;font-weight:750;min-height:48px;cursor:pointer}
.check input{width:24px;height:24px;min-height:24px;accent-color:var(--red);flex:none}
.note{color:var(--muted);font-weight:600;font-size:15px}
.err{color:var(--red);font-weight:850;min-height:22px}
.err:empty{min-height:0}
.switch-line{margin-top:22px;font-weight:700;color:var(--muted)}
.switch-line a{color:var(--ink);font-weight:900;text-underline-offset:4px;text-decoration-color:var(--red);text-decoration-thickness:3px}
.seg{display:flex;flex-wrap:wrap;gap:8px;border:0;padding:0;margin:0}
.seg legend{font-weight:850;font-size:15px;margin-bottom:8px}
.seg label{display:inline-flex}
.seg input{position:absolute;opacity:0;width:1px;height:1px;min-height:1px}
.seg span{display:inline-flex;align-items:center;min-height:48px;padding:11px 18px;border:2px solid var(--line);
  border-radius:999px;font-weight:850;cursor:pointer;transition:transform 140ms var(--ease),background-color 140ms ease,color 140ms ease}
.seg span:active{transform:scale(.97)}
.seg input:checked + span{background:var(--ink);color:var(--paper)}
.seg input:focus-visible + span{outline:3px solid var(--red);outline-offset:2px}

/* dashboard */
.dash{padding-bottom:118px}
.dash-head{padding:38px 0 6px;display:flex;align-items:end;justify-content:space-between;gap:16px;flex-wrap:wrap}
.dash-head h1{margin:0;font-size:clamp(46px,12vw,84px);font-weight:900;font-style:italic;letter-spacing:-.05em;line-height:.92}
.dash-head p{color:var(--muted);font-weight:650;margin:10px 0 0}
.tabbar{position:fixed;left:0;right:0;bottom:0;z-index:45;background:var(--paper);border-top:2.5px solid var(--line);
  display:grid;grid-template-columns:repeat(4,1fr);padding-bottom:env(safe-area-inset-bottom,0px)}
.tabbar button{background:none;border:0;cursor:pointer;min-height:64px;padding:9px 4px 7px;
  font-weight:900;font-size:13px;color:var(--muted);display:grid;justify-items:center;gap:3px;position:relative;
  transition:transform 140ms var(--ease),color 140ms ease}
.tabbar button:active{transform:scale(.97)}
.tabbar button svg{width:23px;height:23px}
.tabbar button[aria-selected="true"]{color:var(--ink)}
.tabbar button[aria-selected="true"]::before{content:"";position:absolute;top:-2.5px;left:22%;right:22%;height:5px;background:var(--red)}
@media(min-width:860px){
  .dash{padding-bottom:70px}
  .tabbar{position:sticky;top:62px;bottom:auto;border:2.5px solid var(--line);margin:24px 0 6px;
    grid-template-columns:repeat(4,max-content);justify-content:start;padding:0}
  .tabbar button{min-height:56px;padding:12px 26px;font-size:15px;display:flex;align-items:center;gap:9px}
  .tabbar button[aria-selected="true"]::before{top:auto;bottom:-2.5px;left:14px;right:14px}
}
.panel{padding-top:26px}
.panel h2{font-size:clamp(30px,7.5vw,46px);font-weight:900;font-style:italic;letter-spacing:-.04em;margin:34px 0 18px}
.panel h2:first-child{margin-top:4px}
.rows{display:grid;gap:14px}
.row-item{border:2px solid var(--line);background:var(--sheet);padding:16px;display:flex;gap:14px;align-items:flex-start;flex-wrap:wrap}
.row-item .grow{flex:1 1 200px;min-width:0}
.row-item b{display:block;font-size:19px;font-weight:900;overflow-wrap:anywhere}
.row-item .meta{margin-top:3px}
.row-actions{display:flex;gap:8px;flex-wrap:wrap}
.profile-name{font-size:clamp(42px,11vw,72px);font-weight:900;font-style:italic;letter-spacing:-.045em;line-height:.95;overflow-wrap:anywhere}
.danger{color:var(--red);border-color:var(--red)}
.comments{border-top:2px solid var(--line);margin-top:16px;padding-top:14px;display:grid;gap:12px}
.comment{min-width:0}
.comment b{font-weight:900}
.comment p{margin:2px 0 0;overflow-wrap:anywhere}
.comment-form{display:flex;gap:8px;align-items:end}
.comment-form label{flex:1}
.toast{position:fixed;left:50%;bottom:calc(84px + env(safe-area-inset-bottom,0px));transform:translate(-50%,16px);
  z-index:55;background:var(--ink);color:var(--paper);font-weight:850;padding:14px 20px;border-radius:3px;
  opacity:0;pointer-events:none;transition:opacity 200ms var(--ease),transform 200ms var(--ease);max-width:92vw;text-align:center}
.toast.show{opacity:1;transform:translate(-50%,0)}
@media(min-width:860px){.toast{bottom:28px}}
.backlink{display:inline-flex;align-items:center;min-height:44px;font-weight:900;text-underline-offset:4px}
.rolepick{display:grid;grid-template-columns:1fr 1fr;gap:12px;border:0;padding:0;margin:0}
.rolepick legend{font-weight:850;font-size:15px;margin-bottom:10px}
.rolepick label{display:block}
.rolepick input{position:absolute;opacity:0;width:1px;height:1px;min-height:1px}
.rolecard{display:block;border:2.5px solid var(--line);padding:20px 16px;min-height:132px;cursor:pointer;
  background:var(--paper);transition:transform 140ms var(--ease),background-color 140ms ease,color 140ms ease}
.rolecard:active{transform:scale(.97)}
.rolecard b{display:block;font-size:28px;font-weight:900;font-style:italic;letter-spacing:-.03em;margin-bottom:6px}
.rolecard span{color:var(--muted);font-weight:650;font-size:15px}
.rolepick input:checked + .rolecard{background:var(--ink);color:var(--paper);box-shadow:5px 5px 0 var(--red)}
.rolepick input:checked + .rolecard span{color:var(--paper)}
.rolepick input:focus-visible + .rolecard{outline:3px solid var(--red);outline-offset:2px}
.craftpick{display:flex;flex-wrap:wrap;gap:8px}
.craftpick button{min-height:48px;padding:11px 18px;border:2px solid var(--line);border-radius:999px;
  background:transparent;font-weight:850;cursor:pointer;transition:transform 140ms var(--ease),background-color 140ms ease,color 140ms ease}
.craftpick button:active{transform:scale(.97)}
.craftpick button[aria-pressed="true"]{background:var(--ink);color:var(--paper)}
.filterrow{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 22px}
.member-note{font-weight:750;color:var(--hero-muted);margin:0 0 18px;font-size:15px}
.sheet .member-note{color:var(--muted)}
@media(prefers-reduced-motion:reduce){
  html{scroll-behavior:auto}
  .ticker-track,.rise{animation:none}
  .btn,.themebtn,.tabbar button,.finalcta .huge,.toast,.seg span,.rolecard,.craftpick button{transition:none}
  .post:nth-child(odd),.post:nth-child(even){transform:none}
}
</style>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header>
  <div class="bar">
    <a class="logo" href="/" translate="no">SEEN<span class="eye">.</span></a>
    <nav aria-label="Main">
      <a class="navlink" href="/spotlight">Spotlight</a>
      <span id="authNav">
        <a class="navlink" href="/login">Log in</a>
        <a class="btn red small" href="/signup">Sign up</a>
      </span>
      <button class="themebtn" id="theme" type="button">Dark</button>
    </nav>
  </div>
</header>
<main id="main"></main>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
<script>
var WA = ${JSON.stringify(whatsapp)};
var CRAFTS = ${JSON.stringify(crafts)};
var app = document.getElementById('main');
var ME = null;

function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){
  return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function $(sel,root){return (root||document).querySelector(sel);}
function $all(sel,root){return Array.prototype.slice.call((root||document).querySelectorAll(sel));}
function api(path,opts){
  opts = opts || {};
  opts.headers = Object.assign({'Content-Type':'application/json'}, opts.headers||{});
  return fetch(path,opts).then(function(r){
    return r.json().catch(function(){return {};}).then(function(d){
      if(!r.ok) throw new Error(d.error || 'Something failed. Try again.');
      return d;
    });
  });
}
var toastTimer = null;
function toast(msg){
  var el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){el.classList.remove('show');}, 2600);
}

/* theme */
var themeBtn = document.getElementById('theme');
function setTheme(t){
  document.documentElement.classList.toggle('dark', t === 'dark');
  themeBtn.textContent = t === 'dark' ? 'Light' : 'Dark';
  themeBtn.setAttribute('aria-label', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  try{ localStorage.seenTheme = t; }catch(e){}
}
setTheme((function(){
  try{
    if(localStorage.seenTheme) return localStorage.seenTheme;
  }catch(e){}
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
})());
themeBtn.addEventListener('click', function(){
  setTheme(document.documentElement.classList.contains('dark') ? 'light' : 'dark');
});

/* header auth state */
function paintAuthNav(){
  var el = document.getElementById('authNav');
  if(ME){
    el.innerHTML = '<a class="navlink" href="/dashboard">Dashboard</a>'
      + '<button class="themebtn" id="navLogout" type="button">Log out</button>';
    document.getElementById('navLogout').addEventListener('click', logout);
  }
}
function logout(){
  api('/api/auth/logout',{method:'POST'}).then(function(){
    ME = null;
    location.href = '/';
  }).catch(function(){ location.href = '/'; });
}
function loadMe(){
  return api('/api/me').then(function(d){ ME = d.user; paintAuthNav(); return ME; })
    .catch(function(){ ME = null; return null; });
}

function craftOptions(sel){
  return CRAFTS.map(function(c){
    return '<option' + (c === sel ? ' selected' : '') + '>' + esc(c) + '</option>';
  }).join('');
}
function mediaHtml(p){
  if(p.media_type === 'image'){
    return '<img src="/api/media/' + p.id + '" alt="' + esc(p.title) + '" width="800" height="1000" loading="lazy">';
  }
  if(p.media_type === 'video'){
    return '<video src="/api/media/' + p.id + '" controls playsinline preload="metadata" aria-label="' + esc(p.title) + '"></video>';
  }
  if(p.media_type === 'audio'){
    return '<audio src="/api/media/' + p.id + '" controls preload="metadata" aria-label="' + esc(p.title) + '"></audio>';
  }
  return '';
}
function byline(p){
  var who = p.author_name || p.credits;
  var bits = [p.craft];
  if(who) bits.push('by ' + who);
  if(p.credits && p.author_name && p.credits !== p.author_name) bits.push('Credits: ' + p.credits);
  return bits.join(' · ');
}
function postHtml(p, opts){
  opts = opts || {};
  var html = '<article class="post">' + mediaHtml(p) + '<div class="body">'
    + (p.spotlight ? '<span class="stamp-tag">Spotlight</span>' : '')
    + '<h3>' + esc(p.title) + '</h3>'
    + '<div class="meta">' + esc(byline(p)) + '</div>'
    + (p.caption ? '<p class="cap">' + esc(p.caption) + '</p>' : '')
    + '<div class="actions">';
  if(p.link_url){
    html += '<a class="btn small" href="' + esc(p.link_url) + '" target="_blank" rel="noopener">Open work</a>';
  }
  if(opts.critique){
    html += '<button class="btn small" type="button" data-critique="' + p.id + '" aria-expanded="false">'
      + 'Critique (' + (p.comment_count || 0) + ')</button>';
  }
  if(opts.save){
    html += '<button class="btn small" type="button" data-save="' + p.id + '" aria-pressed="'
      + (p.saved ? 'true' : 'false') + '">' + (p.saved ? 'Saved' : 'Save') + '</button>';
  }
  html += '</div>';
  if(opts.critique){
    html += '<div class="comments" id="comments-' + p.id + '" hidden></div>';
  }
  return html + '</div></article>';
}
function wireCritique(root){
  $all('[data-critique]', root).forEach(function(btn){
    btn.addEventListener('click', function(){
      var id = btn.getAttribute('data-critique');
      var box = document.getElementById('comments-' + id);
      var open = box.hidden;
      box.hidden = !open;
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if(open && !box.dataset.loaded) loadComments(id, box, btn);
    });
  });
}
function wireSave(root){
  $all('[data-save]', root).forEach(function(btn){
    btn.addEventListener('click', function(){
      if(!ME){ location.href = '/signup'; return; }
      api('/api/posts/' + btn.getAttribute('data-save') + '/save', { method:'POST' })
        .then(function(d){
          btn.textContent = d.saved ? 'Saved' : 'Save';
          btn.setAttribute('aria-pressed', d.saved ? 'true' : 'false');
          toast(d.saved ? 'Saved.' : 'Removed from Saved.');
        })
        .catch(function(x){ toast(x.message); });
    });
  });
}
function loadComments(id, box, btn){
  box.innerHTML = '<p class="note">Loading critique…</p>';
  api('/api/posts/' + id + '/comments').then(function(d){
    box.dataset.loaded = '1';
    var list = d.comments.length
      ? d.comments.map(function(c){
          return '<div class="comment"><b>' + esc(c.author_name) + '</b><p>' + esc(c.body) + '</p></div>';
        }).join('')
      : '<p class="note">No critique yet. Say the useful thing.</p>';
    box.innerHTML = list + (ME
      ? '<form class="comment-form" data-comment-form="' + id + '">'
        + '<label>Your critique<input name="body" required maxlength="500" autocomplete="off" placeholder="What works? What needs work?"></label>'
        + '<button class="btn ink small" type="submit">Post</button></form>'
        + '<div class="err" aria-live="polite"></div>'
      : '<p class="note"><a href="/signup"><b>Create an account</b></a> to critique or save work.</p>');
    if(!ME) return;
    var form = $('[data-comment-form]', box);
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var input = form.elements.body;
      var err = $('.err', box);
      api('/api/posts/' + id + '/comments', {
        method:'POST', body: JSON.stringify({body: input.value})
      }).then(function(){
        box.dataset.loaded = '';
        loadComments(id, box, btn);
        toast('Critique posted.');
      }).catch(function(x){ err.textContent = x.message; });
    });
  }).catch(function(x){
    box.innerHTML = '<p class="err">' + esc(x.message) + '</p>';
  });
}

/* ---------------- landing ---------------- */
function tickerHtml(){
  var items = CRAFTS.map(function(c){ return '<span>' + esc(c) + ' ●</span>'; }).join('');
  return '<div class="ticker" aria-hidden="true"><div class="ticker-track">'
    + items + items + '</div></div>';
}
function wallHtml(){
  return CRAFTS.map(function(c, i){
    var cls = i % 3 === 2 ? ' class="dim"' : '';
    return '<span' + cls + '>' + esc(c) + '</span>'
      + (i < CRAFTS.length - 1 ? '<span class="dot" aria-hidden="true">●</span>' : '');
  }).join(' ');
}
function home(){
  document.title = 'SEEN. Create together. Get seen together.';
  app.innerHTML =
    '<section class="hero"><div class="hero-in">'
    + '<div class="hero-top rise"><span>A community for creatives</span><span class="stamp">Main first</span></div>'
    + '<h1 class="rise d1" translate="no">SEEN<span class="eye">.</span></h1>'
    + '<p class="tag rise d2">Create together. Get seen together.</p>'
    + '<p class="sub rise d3">Drop your work. Get honest critique. Build with people who get it.</p>'
    + '<p class="member-note rise d4">An account makes you a member of this site. It does not make you a member of SEEN.</p>'
    + '<div class="hero-cta rise d4">'
    +   '<a class="btn red" href="/signup">Sign up</a>'
    +   '<a class="btn" href="/login">Log in</a>'
    +   '<a class="seework" href="/spotlight">See Spotlight</a>'
    + '</div>'
    + '</div>' + tickerHtml() + '</section>'

    + '<section class="block wrap" aria-labelledby="loop-h">'
    + '<h2 class="big" id="loop-h">How it runs<span class="eye">.</span></h2>'
    + '<div class="loop">'
    +   '<div class="loop-row"><span class="verb">Drop<em>.</em></span><p>Post what you are making. Finished or in progress.</p></div>'
    +   '<div class="loop-row"><span class="verb">Critique<em>.</em></span><p>Honest feedback. Specific, kind, useful. No tearing down.</p></div>'
    +   '<div class="loop-row"><span class="verb">Publish<em>.</em></span><p>Finished work goes out. Everyone who helped gets credited.</p></div>'
    + '</div></section>'

    + '<section class="block wrap" aria-labelledby="who-h">'
    + '<h2 class="big" id="who-h">Who it is for<span class="eye">.</span></h2>'
    + '<p class="wall">' + wallHtml() + '</p>'
    + '<p class="lede" style="margin-top:26px">If you make things, there is a seat here. Shy? Post anonymous.</p>'
    + '</section>'

    + '<section class="block wrap" id="work" aria-labelledby="work-h" style="scroll-margin-top:80px">'
    + '<h2 class="big" id="work-h">The board<span class="eye">.</span></h2>'
    + '<div class="board"><div id="posts"><div class="skel">Loading work…</div></div></div>'
    + '</section>'

    + '<section class="rules" aria-labelledby="rules-h"><div class="wrap">'
    + '<h2 class="big" id="rules-h">The rules<span class="eye">.</span></h2>'
    + '<div class="rule"><span class="slash">/</span>Credit everyone who helped.</div>'
    + '<div class="rule"><span class="slash">/</span>Your work stays yours.</div>'
    + '<div class="rule"><span class="slash">/</span>Shy? Post anonymous.</div>'
    + '<div class="rule"><span class="slash">/</span>No spam. No stealing ideas.</div>'
    + '</div></section>'

    + '<a class="finalcta" href="/signup"><span class="wrap" style="display:block">'
    + '<span class="huge">Create account ↗</span>'
    + '<span class="small-line">Site membership is not SEEN membership. For SEEN enquiries, WhatsApp us.</span>'
    + '</span></a>'

    + '<footer><div class="wrap">'
    + '<div class="flogo" translate="no">SEEN<span class="eye">.</span></div>'
    + '<p>Main first. Schools next.</p>'
    + '<nav aria-label="Footer">'
    + '<a href="/signup">Sign up</a><a href="/login">Log in</a>'
    + '<a href="https://wa.me/' + WA + '?text=' + encodeURIComponent('Hello SEEN, I need help.') + '" target="_blank" rel="noopener">SEEN enquiries on WhatsApp</a>'
    + '<a href="/admin">Admin</a>'
    + '</nav></div></footer>';

  api('/api/posts').then(function(d){
    var el = document.getElementById('posts');
    if(!el) return;
    if(!d.posts.length){
      el.innerHTML = '<div class="empty"><b>The board is empty.</b>'
        + '<p>First finished work lands here. It could be yours.</p>'
        + '<a class="btn red" href="/signup">Be in the first drop</a></div>';
      return;
    }
    el.innerHTML = '<div class="posts three">' + d.posts.map(function(p){ return postHtml(p); }).join('') + '</div>';
  }).catch(function(){
    var el = document.getElementById('posts');
    if(el) el.innerHTML = '<div class="empty"><b>Could not load work.</b><p>Refresh to try again.</p></div>';
  });
}

/* ---------------- auth pages ---------------- */
function authPage(mode){
  var signup = mode === 'signup';
  document.title = (signup ? 'Sign up' : 'Log in') + ' · SEEN.';
  app.innerHTML =
    '<section class="page-head"><div class="wrap">'
    + '<h1>' + (signup ? 'Get in<span class="eye">.</span>' : 'Welcome back<span class="eye">.</span>') + '</h1>'
    + '<p>' + (signup
        ? 'This makes you a member of this site, not a member of SEEN.'
        : 'Your board is waiting.') + '</p>'
    + '</div></section>'
    + '<div class="wrap"><div class="sheet">'
    + '<form id="authForm" novalidate>'
    + (signup
      ? '<fieldset class="rolepick"><legend>I am here as a</legend>'
        + '<label><input type="radio" name="role" value="viewer" checked>'
        + '<span class="rolecard"><b>Viewer</b><span>Watch Spotlight. Save work. Give critique.</span></span></label>'
        + '<label><input type="radio" name="role" value="creator">'
        + '<span class="rolecard"><b>Creator</b><span>Drop your work. Get critique. Get seen.</span></span></label>'
        + '</fieldset>'
        + '<label>Your name<input name="name" required autocomplete="name" maxlength="60" placeholder="Your name"></label>'
        + '<div id="creatorCraft" hidden><label>Your craft<select name="craft">' + craftOptions() + '</select></label></div>'
        + '<div id="viewerCrafts"><p class="note" style="margin:0 0 10px"><b>Crafts you follow</b> (optional)</p>'
        + '<div class="craftpick" id="interestPick">'
        + CRAFTS.map(function(c){
            return '<button type="button" data-interest="' + esc(c) + '" aria-pressed="false">' + esc(c) + '</button>';
          }).join('')
        + '</div></div>'
      : '')
    + '<label>Email<input name="email" type="email" required autocomplete="email" inputmode="email" spellcheck="false" placeholder="you@example.com"></label>'
    + '<label>Password<input name="password" type="password" required minlength="8" autocomplete="'
    + (signup ? 'new-password' : 'current-password') + '" placeholder="8 characters or more"></label>'
    + '<div class="err" id="authErr" aria-live="polite"></div>'
    + '<button class="btn red" type="submit" id="authBtn" style="width:100%">'
    + (signup ? 'Create account' : 'Log in') + '</button>'
    + '</form>'
    + '<p class="switch-line">' + (signup
        ? 'Already have an account? <a href="/login">Log in</a>'
        : 'New here? <a href="/signup">Sign up</a>') + '</p>'
    + '<p class="switch-line">SEEN enquiries? <a href="https://wa.me/' + WA + '?text='
    + encodeURIComponent('Hello SEEN, I have an enquiry.')
    + '" target="_blank" rel="noopener">WhatsApp us</a></p>'
    + '</div></div>';

  var interests = [];
  if(signup){
    var form0 = document.getElementById('authForm');
    function syncRole(){
      var creator = form0.elements.role.value === 'creator';
      document.getElementById('creatorCraft').hidden = !creator;
      document.getElementById('viewerCrafts').hidden = creator;
    }
    $all('input[name="role"]', form0).forEach(function(r){
      r.addEventListener('change', syncRole);
    });
    syncRole();
    $all('[data-interest]').forEach(function(btn){
      btn.addEventListener('click', function(){
        var c = btn.getAttribute('data-interest');
        var on = btn.getAttribute('aria-pressed') === 'true';
        btn.setAttribute('aria-pressed', on ? 'false' : 'true');
        interests = on ? interests.filter(function(x){ return x !== c; }) : interests.concat(c);
      });
    });
  }

  document.getElementById('authForm').addEventListener('submit', function(e){
    e.preventDefault();
    var f = new FormData(e.target);
    var btn = document.getElementById('authBtn');
    var err = document.getElementById('authErr');
    err.textContent = '';
    btn.disabled = true;
    btn.textContent = signup ? 'Creating…' : 'Logging in…';
    var payload = { email: f.get('email'), password: f.get('password') };
    if(signup){
      payload.name = f.get('name');
      payload.role = f.get('role');
      payload.craft = f.get('craft');
      payload.interests = interests;
    }
    api(signup ? '/api/auth/signup' : '/api/auth/login', {
      method: 'POST', body: JSON.stringify(payload)
    }).then(function(){
      var next = new URLSearchParams(location.search).get('next');
      location.href = (next === '/dashboard') ? next : '/dashboard';
    }).catch(function(x){
      err.textContent = x.message;
      btn.disabled = false;
      btn.textContent = signup ? 'Create account' : 'Log in';
    });
  });
}

/* ---------------- dashboard ---------------- */
var TAB_ICONS = {
  spotlight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.5 4.5l2 2M17.5 17.5l2 2M19.5 4.5l-2 2M6.5 17.5l-2 2"/></svg>',
  drop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  work: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><rect x="3" y="4" width="18" height="16"/><path d="M3 9h18"/></svg>',
  saved: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z"/></svg>',
  crafts: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="7" cy="7" r="3.5"/><circle cx="17" cy="7" r="3.5"/><circle cx="12" cy="17" r="3.5"/></svg>',
  profile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>'
};
function dashboard(){
  document.title = 'Dashboard · SEEN.';
  if(!ME){
    location.replace('/login?next=/dashboard');
    return;
  }
  var isCreator = ME.role === 'creator';
  var tabs = isCreator
    ? [['spotlight', 'Spotlight'], ['drop', 'Drop'], ['work', 'My Work'], ['profile', 'Profile']]
    : [['spotlight', 'Spotlight'], ['saved', 'Saved'], ['crafts', 'Crafts'], ['profile', 'Profile']];
  app.innerHTML =
    '<div class="wrap dash">'
    + '<div class="dash-head"><div>'
    + '<h1 id="dashTitle">Spotlight<span class="eye">.</span></h1>'
    + '<p id="dashSub">Current work first. Then everything.</p>'
    + '</div></div>'
    + '<div class="tabbar" role="tablist" aria-label="Dashboard">'
    + tabs.map(function(t, i){
        return '<button type="button" role="tab" id="tab-' + t[0] + '" data-tab="' + t[0] + '"'
          + ' aria-selected="' + (i === 0 ? 'true' : 'false') + '" aria-controls="panel-' + t[0] + '"'
          + ' tabindex="' + (i === 0 ? '0' : '-1') + '">'
          + TAB_ICONS[t[0]] + '<span>' + t[1] + '</span></button>';
      }).join('')
    + '</div>'
    + tabs.map(function(t, i){
        return '<section class="panel" role="tabpanel" id="panel-' + t[0] + '"'
          + ' aria-labelledby="tab-' + t[0] + '"' + (i === 0 ? '' : ' hidden') + '></section>';
      }).join('')
    + '</div>';

  var titles = {
    spotlight: ['Spotlight', 'Current work first. Then everything.'],
    drop: ['Drop work', 'Post it. The board updates at once.'],
    work: ['My Work', 'Everything you have dropped.'],
    saved: ['Saved', 'Work you kept.'],
    crafts: ['Crafts', 'Pick what you follow. Your Spotlight follows it.'],
    profile: ['Profile', 'Your site account. Not SEEN membership.']
  };
  var loaded = {};
  function show(name, focusTab){
    tabs.forEach(function(t){
      var on = t[0] === name;
      var tab = document.getElementById('tab-' + t[0]);
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
      tab.tabIndex = on ? 0 : -1;
      document.getElementById('panel-' + t[0]).hidden = !on;
    });
    document.getElementById('dashTitle').innerHTML = titles[name][0] + '<span class="eye">.</span>';
    document.getElementById('dashSub').textContent = titles[name][1];
    if(focusTab) document.getElementById('tab-' + name).focus();
    if(!loaded[name]){
      loaded[name] = true;
      if(name === 'spotlight') renderSpotlight();
      if(name === 'drop') renderDrop();
      if(name === 'work') renderMyWork();
      if(name === 'saved') renderSaved();
      if(name === 'crafts') renderCrafts();
      if(name === 'profile') renderProfile();
    }
    window.scrollTo(0, 0);
  }
  $all('[data-tab]').forEach(function(tab, i){
    tab.addEventListener('click', function(){ show(tab.getAttribute('data-tab')); });
    tab.addEventListener('keydown', function(e){
      var next = null;
      if(e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length][0];
      if(e.key === 'ArrowLeft') next = tabs[(i + tabs.length - 1) % tabs.length][0];
      if(next){ e.preventDefault(); show(next, true); }
    });
  });
  window.__seenShowTab = function(name){
    loaded.spotlight = false;
    loaded.work = false;
    loaded.saved = false;
    show(name);
  };
  show('spotlight');
}

function renderSpotlight(){
  var el = document.getElementById('panel-spotlight');
  el.innerHTML = '<div class="skel">Loading work…</div>';
  api('/api/posts').then(function(d){
    var following = ME && ME.role === 'viewer' && ME.interests && ME.interests.length;
    if(following && !el.dataset.showAll){
      d = { posts: d.posts.filter(function(p){ return ME.interests.indexOf(p.craft) > -1; }) };
    }
    var filterHtml = following
      ? '<div class="filterrow">'
        + '<button class="btn small' + (el.dataset.showAll ? '' : ' ink') + '" type="button" id="filterFollowing">Your crafts</button>'
        + '<button class="btn small' + (el.dataset.showAll ? ' ink' : '') + '" type="button" id="filterAll">All work</button>'
        + '</div>'
      : '';
    function wireFilter(){
      var a = document.getElementById('filterAll');
      var f = document.getElementById('filterFollowing');
      if(a) a.addEventListener('click', function(){ el.dataset.showAll = '1'; renderSpotlight(); });
      if(f) f.addEventListener('click', function(){ delete el.dataset.showAll; renderSpotlight(); });
    }
    if(!d.posts.length){
      el.innerHTML = filterHtml + '<div class="empty"><b>Nothing here yet.</b>'
        + '<p>' + (following && !el.dataset.showAll
            ? 'No work from your crafts yet. Try All work.'
            : 'Nothing dropped yet.') + '</p>'
        + (ME.role === 'creator'
            ? '<button class="btn red" type="button" id="emptyDrop">Drop work</button>' : '')
        + '</div>';
      wireFilter();
      var ed = document.getElementById('emptyDrop');
      if(ed) ed.addEventListener('click', function(){ window.__seenShowTab('drop'); });
      return;
    }
    var spot = d.posts.filter(function(p){ return p.spotlight; });
    var html = filterHtml;
    if(spot.length){
      html += '<h2>In the spotlight<span class="eye">.</span></h2>'
        + '<div class="posts">' + spot.map(function(p){ return postHtml(p, {critique:true, save:true}); }).join('') + '</div>';
    }
    html += '<h2>All work<span class="eye">.</span></h2>'
      + '<div class="posts">' + d.posts.map(function(p){ return postHtml(p, {critique:true, save:true}); }).join('') + '</div>';
    el.innerHTML = html;
    wireFilter();
    wireCritique(el);
    wireSave(el);
  }).catch(function(x){
    el.innerHTML = '<div class="empty"><b>Could not load work.</b><p>' + esc(x.message) + '</p></div>';
  });
}

function dropFormHtml(prefix, withSpotlight){
  return '<form id="' + prefix + 'Form">'
    + '<label>Title<input name="title" required maxlength="90" placeholder="Name the work"></label>'
    + '<label>Craft<select name="craft">' + craftOptions(ME ? ME.craft : '') + '</select></label>'
    + '<label>Description<textarea name="caption" maxlength="240" placeholder="One short line about it…"></textarea></label>'
    + '<fieldset class="seg"><legend>Type</legend>'
    + ['image','video','audio','text'].map(function(t, i){
        var label = {image:'Image', video:'Video', audio:'Audio', text:'Link or text'}[t];
        return '<label><input type="radio" name="media_type" value="' + t + '"'
          + (i === 0 ? ' checked' : '') + '><span>' + label + '</span></label>';
      }).join('')
    + '</fieldset>'
    + '<label id="' + prefix + 'FileRow">File<input type="file" name="file" accept="image/*"></label>'
    + '<p class="note">Max file size 3.5MB. Big video? Use a link instead.</p>'
    + '<label>Link (optional)<input name="link_url" type="url" inputmode="url" spellcheck="false" placeholder="https://…"></label>'
    + '<label>Credit line<input name="credits" maxlength="140" placeholder="Everyone who helped"></label>'
    + (withSpotlight
      ? '<label class="check"><input type="checkbox" name="spotlight"> Spotlight this</label>'
      : '<label class="check"><input type="checkbox" name="anonymous"> Post anonymous</label>')
    + '<div class="err" id="' + prefix + 'Err" aria-live="polite"></div>'
    + '<button class="btn red" type="submit" id="' + prefix + 'Btn" style="width:100%">'
    + (withSpotlight ? 'Upload to the board' : 'Drop it') + '</button>'
    + '</form>';
}
function wireDropForm(prefix, endpoint, onDone){
  var form = document.getElementById(prefix + 'Form');
  var fileRow = document.getElementById(prefix + 'FileRow');
  function syncType(){
    var type = form.elements.media_type.value;
    fileRow.style.display = type === 'text' ? 'none' : 'grid';
    form.elements.file.accept = type + '/*';
  }
  $all('input[name="media_type"]', form).forEach(function(r){
    r.addEventListener('change', syncType);
  });
  syncType();
  form.addEventListener('submit', function(e){
    e.preventDefault();
    var f = new FormData(form);
    var btn = document.getElementById(prefix + 'Btn');
    var err = document.getElementById(prefix + 'Err');
    err.textContent = '';
    var payload = {
      title: f.get('title'), craft: f.get('craft'), caption: f.get('caption'),
      media_type: f.get('media_type'), link_url: f.get('link_url'),
      credits: f.get('credits'),
      spotlight: !!f.get('spotlight'), anonymous: !!f.get('anonymous')
    };
    function send(){
      api(endpoint, { method:'POST', body: JSON.stringify(payload) })
        .then(function(){ form.reset(); syncType(); onDone(); })
        .catch(function(x){ err.textContent = x.message; })
        .then(function(){
          btn.disabled = false;
          btn.textContent = endpoint.indexOf('admin') > -1 ? 'Upload to the board' : 'Drop it';
        });
    }
    btn.disabled = true;
    btn.textContent = 'Posting…';
    if(payload.media_type !== 'text'){
      var file = f.get('file');
      if(!file || !file.size){
        err.textContent = 'Pick a file, or choose Link or text.';
        btn.disabled = false; btn.textContent = 'Drop it'; return;
      }
      if(file.size > 3.5 * 1024 * 1024){
        err.textContent = 'File too big. Max 3.5MB. Use a link for big video.';
        btn.disabled = false; btn.textContent = 'Drop it'; return;
      }
      var reader = new FileReader();
      reader.onload = function(){
        payload.mime = file.type;
        payload.media = String(reader.result).split(',')[1];
        send();
      };
      reader.onerror = function(){
        err.textContent = 'Could not read that file.';
        btn.disabled = false; btn.textContent = 'Drop it';
      };
      reader.readAsDataURL(file);
    } else {
      send();
    }
  });
}
function renderSaved(){
  var el = document.getElementById('panel-saved');
  el.innerHTML = '<div class="skel">Loading saved work…</div>';
  api('/api/saved').then(function(d){
    if(!d.posts.length){
      el.innerHTML = '<div class="empty"><b>Nothing saved yet.</b>'
        + '<p>Tap Save on any post in Spotlight. It lands here.</p>'
        + '<button class="btn red" type="button" id="savedGo">Open Spotlight</button></div>';
      document.getElementById('savedGo').addEventListener('click', function(){
        window.__seenShowTab('spotlight');
      });
      return;
    }
    el.innerHTML = '<div class="posts">' + d.posts.map(function(p){
      return postHtml(p, {critique:true, save:true});
    }).join('') + '</div>';
    wireCritique(el);
    wireSave(el);
  }).catch(function(x){
    el.innerHTML = '<div class="empty"><b>Could not load.</b><p>' + esc(x.message) + '</p></div>';
  });
}
function renderCrafts(){
  var el = document.getElementById('panel-crafts');
  el.innerHTML = '<p class="lede">Tap to follow. Your Spotlight shows these crafts first.</p>'
    + '<div class="craftpick">'
    + CRAFTS.map(function(c){
        var on = ME.interests && ME.interests.indexOf(c) > -1;
        return '<button type="button" data-follow="' + esc(c) + '" aria-pressed="'
          + (on ? 'true' : 'false') + '">' + esc(c) + '</button>';
      }).join('')
    + '</div>';
  $all('[data-follow]', el).forEach(function(btn){
    btn.addEventListener('click', function(){
      var c = btn.getAttribute('data-follow');
      var on = btn.getAttribute('aria-pressed') === 'true';
      var next = on
        ? ME.interests.filter(function(x){ return x !== c; })
        : (ME.interests || []).concat(c);
      btn.setAttribute('aria-pressed', on ? 'false' : 'true');
      api('/api/me', { method:'PATCH', body: JSON.stringify({ interests: next }) })
        .then(function(d){
          ME = d.user;
          toast(on ? 'Unfollowed ' + c + '.' : 'Following ' + c + '.');
        })
        .catch(function(x){
          btn.setAttribute('aria-pressed', on ? 'true' : 'false');
          toast(x.message);
        });
    });
  });
}
function renderDrop(){
  var el = document.getElementById('panel-drop');
  el.innerHTML = '<div class="sheet" style="margin-top:6px">' + dropFormHtml('drop', false) + '</div>';
  wireDropForm('drop', '/api/posts', function(){
    toast('Dropped. It is on the board.');
    window.__seenShowTab('spotlight');
  });
}

function confirmButton(btn, label, action){
  if(btn.dataset.armed){
    action();
    return;
  }
  btn.dataset.armed = '1';
  btn.textContent = label;
  setTimeout(function(){
    if(document.body.contains(btn)){
      delete btn.dataset.armed;
      btn.textContent = btn.dataset.label;
    }
  }, 3500);
}
function renderMyWork(){
  var el = document.getElementById('panel-work');
  el.innerHTML = '<div class="skel">Loading your work…</div>';
  api('/api/posts').then(function(d){
    var mine = d.posts.filter(function(p){ return p.mine; });
    if(!mine.length){
      el.innerHTML = '<div class="empty"><b>Nothing yet.</b>'
        + '<p>Your drops will live here.</p>'
        + '<button class="btn red" type="button" id="workDrop">Drop work</button></div>';
      document.getElementById('workDrop').addEventListener('click', function(){
        window.__seenShowTab('drop');
      });
      return;
    }
    el.innerHTML = '<div class="rows">' + mine.map(function(p){
      return '<div class="row-item"><div class="grow"><b>' + esc(p.title) + '</b>'
        + '<div class="meta">' + esc(p.craft)
        + (p.spotlight ? ' · Spotlight' : '')
        + (p.anonymous ? ' · Anonymous' : '')
        + ' · ' + (p.comment_count || 0) + ' critique</div></div>'
        + '<div class="row-actions">'
        + '<button class="btn small danger" type="button" data-del-mine="' + p.id + '" data-label="Delete">Delete</button>'
        + '</div></div>';
    }).join('') + '</div>';
    $all('[data-del-mine]', el).forEach(function(btn){
      btn.addEventListener('click', function(){
        confirmButton(btn, 'Tap again to delete', function(){
          api('/api/posts/' + btn.getAttribute('data-del-mine'), { method:'DELETE' })
            .then(function(){ toast('Deleted.'); renderMyWork(); })
            .catch(function(x){ toast(x.message); });
        });
      });
    });
  }).catch(function(x){
    el.innerHTML = '<div class="empty"><b>Could not load.</b><p>' + esc(x.message) + '</p></div>';
  });
}

function renderProfile(){
  var el = document.getElementById('panel-profile');
  el.innerHTML =
    '<div class="profile-name">' + esc(ME.name) + '<span class="eye">.</span></div>'
    + '<p class="lede" style="margin:14px 0 30px">'
    + (ME.role === 'creator' ? 'Creator · ' + esc(ME.craft) : 'Viewer')
    + ' · ' + esc(ME.email) + '</p>'
    + '<p class="note" style="margin:-16px 0 26px">Site account only. This is not SEEN membership.</p>'
    + '<div class="rows" style="max-width:560px">'
    + '<div class="row-item"><div class="grow"><b>'
    + (ME.role === 'creator' ? 'Switch to Viewer' : 'Become a Creator') + '</b>'
    + '<div class="meta">'
    + (ME.role === 'creator'
        ? 'Watch, save and critique. You stop dropping work.'
        : 'Drop your work and get critique.')
    + '</div></div>'
    + '<button class="btn ink small" type="button" id="switchRole">Switch</button></div>'
    + (ME.role === 'creator'
      ? '<div class="row-item"><div class="grow"><b>Drop something new</b>' : '<div hidden><div>')
    + '<div class="meta">The board updates at once.</div></div>'
    + '<button class="btn ink small" type="button" id="profileDrop">Drop work</button></div>'
    + (ME.role === 'creator' ? '' : '</div>')
    + '<div class="row-item"><div class="grow"><b>Need help?</b>'
    + '<div class="meta">SEEN enquiries go to WhatsApp.</div></div>'
    + '<a class="btn small" href="https://wa.me/' + WA + '?text='
    + encodeURIComponent('Hello SEEN, I need help.') + '" target="_blank" rel="noopener">WhatsApp</a></div>'
    + '<div class="row-item"><div class="grow"><b>Log out</b>'
    + '<div class="meta">See you soon.</div></div>'
    + '<button class="btn small" type="button" id="profileLogout">Log out</button></div>'
    + '<div class="row-item"><div class="grow"><b>Delete account</b>'
    + '<div class="meta">Removes your account, your posts and your critique. This cannot be undone.</div></div>'
    + '<button class="btn small danger" type="button" id="deleteAccount" data-label="Delete">Delete</button></div>'
    + '</div>';
  var pd = document.getElementById('profileDrop');
  if(pd) pd.addEventListener('click', function(){ window.__seenShowTab('drop'); });
  document.getElementById('switchRole').addEventListener('click', function(){
    var next = ME.role === 'creator' ? 'viewer' : 'creator';
    api('/api/me', { method:'PATCH', body: JSON.stringify({ role: next }) })
      .then(function(){ location.reload(); })
      .catch(function(x){ toast(x.message); });
  });
  document.getElementById('profileLogout').addEventListener('click', logout);
  var del = document.getElementById('deleteAccount');
  del.addEventListener('click', function(){
    confirmButton(del, 'Tap again to delete everything', function(){
      api('/api/auth/account', { method:'DELETE' }).then(function(){
        ME = null;
        location.href = '/';
      }).catch(function(x){ toast(x.message); });
    });
  });
}

/* ---------------- public spotlight ---------------- */
function publicSpotlight(){
  document.title = 'Spotlight · SEEN.';
  app.innerHTML =
    '<section class="page-head"><div class="wrap">'
    + '<h1>Spotlight<span class="eye">.</span></h1>'
    + '<p>Open to everyone. No account needed to look.</p>'
    + '</div></section>'
    + '<div class="wrap" style="padding-top:34px;padding-bottom:70px" id="spotBody">'
    + '<div class="skel">Loading work…</div></div>'
    + '<footer><div class="wrap">'
    + '<div class="flogo" translate="no">SEEN<span class="eye">.</span></div>'
    + '<p>Main first. Schools next.</p>'
    + '<nav aria-label="Footer"><a href="/signup">Sign up</a><a href="/login">Log in</a>'
    + '<a href="https://wa.me/' + WA + '?text=' + encodeURIComponent('Hello SEEN, I have an enquiry.')
    + '" target="_blank" rel="noopener">SEEN enquiries on WhatsApp</a></nav>'
    + '</div></footer>';
  api('/api/posts').then(function(d){
    var el = document.getElementById('spotBody');
    if(!d.posts.length){
      el.innerHTML = '<div class="empty"><b>The board is empty.</b>'
        + '<p>First finished work lands here.</p>'
        + '<a class="btn red" href="/signup">Create account</a></div>';
      return;
    }
    var spot = d.posts.filter(function(p){ return p.spotlight; });
    var html = '';
    if(spot.length){
      html += '<h2 class="big" style="font-size:clamp(36px,8vw,56px)">In the spotlight<span class="eye">.</span></h2>'
        + '<div class="posts">' + spot.map(function(p){
            return postHtml(p, {critique:true, save:true});
          }).join('') + '</div>';
    }
    html += '<h2 class="big" style="font-size:clamp(36px,8vw,56px);margin-top:44px">All work<span class="eye">.</span></h2>'
      + '<div class="posts">' + d.posts.map(function(p){
          return postHtml(p, {critique:true, save:true});
        }).join('') + '</div>'
      + (ME ? '' : '<p class="note" style="margin-top:10px">'
          + '<a href="/signup"><b>Create an account</b></a> to save or critique. '
          + 'Site membership is not SEEN membership.</p>');
    el.innerHTML = html;
    wireCritique(el);
    wireSave(el);
  }).catch(function(x){
    document.getElementById('spotBody').innerHTML =
      '<div class="empty"><b>Could not load work.</b><p>' + esc(x.message) + '</p></div>';
  });
}

/* ---------------- admin ---------------- */
function admin(){
  document.title = 'Admin · SEEN.';
  app.innerHTML =
    '<section class="page-head"><div class="wrap">'
    + '<h1>Admin<span class="eye">.</span></h1>'
    + '<p>Moderation and uploads. Separate from member accounts.</p>'
    + '</div></section>'
    + '<div class="wrap" id="adminBody"><p class="note" style="margin:30px 0">Loading…</p></div>';
  api('/api/admin/status').then(function(s){
    var el = document.getElementById('adminBody');
    if(s.setup){
      el.innerHTML = '<div class="sheet"><p class="note">First time here. Set the admin password now. This locks after.</p>'
        + '<form id="adminAuth" style="margin-top:16px">'
        + '<label>Admin password<input type="password" name="password" required minlength="8" autocomplete="new-password" placeholder="8 characters or more"></label>'
        + '<div class="err" id="adminErr" aria-live="polite"></div>'
        + '<button class="btn red" type="submit" style="width:100%">Set password</button></form></div>';
      wireAdminAuth('/api/admin/setup');
    } else if(!s.admin){
      el.innerHTML = '<div class="sheet">'
        + '<form id="adminAuth">'
        + '<label>Admin password<input type="password" name="password" required autocomplete="current-password"></label>'
        + '<div class="err" id="adminErr" aria-live="polite"></div>'
        + '<button class="btn red" type="submit" style="width:100%">Sign in</button></form></div>';
      wireAdminAuth('/api/admin/login');
    } else {
      adminHome();
    }
  }).catch(function(x){
    document.getElementById('adminBody').innerHTML =
      '<div class="empty" style="margin:30px 0"><b>Could not load admin.</b><p>' + esc(x.message) + '</p></div>';
  });
}
function wireAdminAuth(url){
  document.getElementById('adminAuth').addEventListener('submit', function(e){
    e.preventDefault();
    var f = new FormData(e.target);
    api(url, { method:'POST', body: JSON.stringify({ password: f.get('password') }) })
      .then(adminHome)
      .catch(function(x){
        document.getElementById('adminErr').textContent = x.message;
      });
  });
}
function adminHome(){
  var el = document.getElementById('adminBody');
  el.innerHTML =
    '<div class="sheet" style="margin-bottom:44px">'
    + '<h2 style="margin:0 0 6px;font-size:30px;font-weight:900;font-style:italic;letter-spacing:-.03em">Upload work<span class="eye">.</span></h2>'
    + '<p class="note" style="margin:0 0 20px">It shows on the board at once.</p>'
    + dropFormHtml('adminUp', true)
    + '</div>'
    + '<h2 class="big" style="font-size:clamp(36px,8vw,56px)">On the board<span class="eye">.</span></h2>'
    + '<div id="adminPosts"><div class="skel">Loading…</div></div>'
    + '<p style="margin:34px 0 80px"><button class="btn" type="button" id="adminLogout">Sign out</button></p>';
  wireDropForm('adminUp', '/api/admin/posts', function(){
    toast('Uploaded to the board.');
    loadAdminPosts();
  });
  document.getElementById('adminLogout').addEventListener('click', function(){
    api('/api/admin/logout', { method:'POST' }).then(admin);
  });
  loadAdminPosts();
}
function loadAdminPosts(){
  var el = document.getElementById('adminPosts');
  if(!el) return;
  api('/api/posts').then(function(d){
    if(!d.posts.length){
      el.innerHTML = '<div class="empty"><b>Nothing on the board.</b><p>Uploads and member drops land here.</p></div>';
      return;
    }
    el.innerHTML = '<div class="rows">' + d.posts.map(function(p){
      return '<div class="row-item" id="admin-row-' + p.id + '"><div class="grow"><b>' + esc(p.title) + '</b>'
        + '<div class="meta">' + esc(byline(p))
        + (p.spotlight ? ' · Spotlight' : '')
        + (p.author_name ? ' · Member post' : ' · Admin post')
        + '</div></div>'
        + '<div class="row-actions">'
        + '<button class="btn small" type="button" data-edit="' + p.id + '">Edit</button>'
        + '<button class="btn small" type="button" data-spot="' + p.id + '">'
        + (p.spotlight ? 'Unspotlight' : 'Spotlight') + '</button>'
        + '<button class="btn small danger" type="button" data-del="' + p.id + '" data-label="Delete">Delete</button>'
        + '</div></div>';
    }).join('') + '</div>';

    $all('[data-del]', el).forEach(function(btn){
      btn.addEventListener('click', function(){
        confirmButton(btn, 'Tap again to delete', function(){
          api('/api/admin/posts/' + btn.getAttribute('data-del'), { method:'DELETE' })
            .then(function(){ toast('Deleted.'); loadAdminPosts(); })
            .catch(function(x){ toast(x.message); });
        });
      });
    });
    $all('[data-spot]', el).forEach(function(btn){
      btn.addEventListener('click', function(){
        var p = d.posts.find(function(x){ return x.id === btn.getAttribute('data-spot'); });
        var payload = Object.assign({}, p, { spotlight: !p.spotlight });
        api('/api/admin/posts/' + p.id, { method:'PUT', body: JSON.stringify(payload) })
          .then(function(){ toast(payload.spotlight ? 'In the spotlight.' : 'Out of the spotlight.'); loadAdminPosts(); })
          .catch(function(x){ toast(x.message); });
      });
    });
    $all('[data-edit]', el).forEach(function(btn){
      btn.addEventListener('click', function(){
        var p = d.posts.find(function(x){ return x.id === btn.getAttribute('data-edit'); });
        var row = document.getElementById('admin-row-' + p.id);
        row.innerHTML = '<form id="editForm" style="flex:1 1 100%">'
          + '<label>Title<input name="title" required maxlength="90" value="' + esc(p.title) + '"></label>'
          + '<label>Craft<select name="craft">' + craftOptions(p.craft) + '</select></label>'
          + '<label>Credits<input name="credits" required maxlength="140" value="' + esc(p.credits) + '"></label>'
          + '<label>Description<textarea name="caption" maxlength="240">' + esc(p.caption || '') + '</textarea></label>'
          + '<label>Link<input name="link_url" type="url" inputmode="url" spellcheck="false" value="' + esc(p.link_url || '') + '"></label>'
          + '<label class="check"><input type="checkbox" name="spotlight"' + (p.spotlight ? ' checked' : '') + '> Spotlight this</label>'
          + '<div class="err" id="editErr" aria-live="polite"></div>'
          + '<div class="row-actions"><button class="btn red small" type="submit">Save</button>'
          + '<button class="btn small" type="button" id="editCancel">Cancel</button></div>'
          + '</form>';
        document.getElementById('editCancel').addEventListener('click', loadAdminPosts);
        document.getElementById('editForm').addEventListener('submit', function(e){
          e.preventDefault();
          var f = new FormData(e.target);
          api('/api/admin/posts/' + p.id, {
            method:'PUT',
            body: JSON.stringify({
              title: f.get('title'), craft: f.get('craft'), credits: f.get('credits'),
              caption: f.get('caption'), link_url: f.get('link_url'),
              spotlight: !!f.get('spotlight')
            })
          }).then(function(){ toast('Saved.'); loadAdminPosts(); })
            .catch(function(x){
              document.getElementById('editErr').textContent = x.message;
            });
        });
      });
    });
  }).catch(function(x){
    el.innerHTML = '<div class="empty"><b>Could not load.</b><p>' + esc(x.message) + '</p></div>';
  });
}

/* ---------------- router ---------------- */
loadMe().then(function(){
  var path = location.pathname;
  if(path === '/join'){ location.replace('/signup'); return; }
  if(path === '/signup'){ authPage('signup'); return; }
  if(path === '/login'){ authPage('login'); return; }
  if(path === '/dashboard'){ dashboard(); return; }
  if(path === '/spotlight'){ publicSpotlight(); return; }
  if(path === '/admin'){ admin(); return; }
  home();
  if(location.hash === '#work'){
    setTimeout(function(){
      var el = document.getElementById('work');
      if(el) el.scrollIntoView();
    }, 60);
  }
});
</script>
</body>
</html>`;
}
module.exports = { page };
