'use strict';
/* SEEN front end. One page shell, client routes:
   / landing, /signup, /login, /dashboard, /admin. /join sends to /signup.
   Art direction v2: modern futuristic creative platform. White default, black type, red eye signal. No theme toggle. */
function page(whatsapp, crafts) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>SEEN. Create together. Get seen together.</title>
<meta name="description" content="Creatives drop work, get honest feedback, build together and get seen.">
<meta name="theme-color" content="#ffffff">
<style>
:root{
  color-scheme:light;
  --bg:#ffffff; --panel:#ffffff; --panel2:#f2f3f5; --panel3:#e7e9ed;
  --ink:#0d0f12; --muted:#59616d; --red:#dd0a00; --red2:#ff3b30; --red-ink:#ffffff;
  --line:rgba(13,15,18,.10); --line2:rgba(13,15,18,.18);
  --glass:rgba(255,255,255,.86); --shadow:0 18px 44px rgba(13,15,18,.10);
  --glow:rgba(221,10,0,.16); --ease:cubic-bezier(.23,1,.32,1);
}
*{box-sizing:border-box}
html{-webkit-tap-highlight-color:transparent;-webkit-text-size-adjust:100%;scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);
  font-family:Inter,system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",sans-serif;
  -webkit-font-smoothing:antialiased;line-height:1.5;overflow-x:hidden}
a{color:inherit}
button,input,select,textarea{font:inherit;color:inherit}
button,a,[role="tab"]{touch-action:manipulation}
button,[role="tab"],.btn{user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
:focus-visible{outline:2px solid var(--red);outline-offset:3px;border-radius:8px}
::selection{background:var(--red);color:#fff}
.skip{position:absolute;left:12px;top:-64px;z-index:80;background:var(--ink);color:var(--bg);
  padding:12px 18px;font-weight:700;border-radius:999px;transition:transform 160ms var(--ease)}
.skip:focus{top:12px}
.wrap{max-width:1180px;margin:0 auto;padding:0 20px}
.eye{color:var(--red)}

/* header */
header{position:sticky;top:0;z-index:50;background:var(--glass);
  -webkit-backdrop-filter:blur(18px) saturate(1.5);backdrop-filter:blur(18px) saturate(1.5);
  border-bottom:1px solid var(--line);padding-top:env(safe-area-inset-top,0px)}
.bar{max-width:1180px;margin:0 auto;padding:10px 20px;display:flex;align-items:center;gap:8px;min-height:64px}
.logo{font-weight:900;font-style:italic;font-size:29px;letter-spacing:-.055em;text-decoration:none;line-height:1;padding:7px 2px}
.bar nav{margin-left:auto;display:flex;align-items:center;gap:6px;flex-wrap:wrap;justify-content:flex-end}
.navlink{font-weight:650;font-size:15px;text-decoration:none;padding:11px 12px;min-height:44px;
  display:inline-flex;align-items:center;border-radius:999px;color:var(--muted);
  transition:color 160ms ease,background-color 160ms ease}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:50px;
  padding:13px 24px;border:1px solid var(--line2);border-radius:999px;background:var(--panel);color:var(--ink);
  font-weight:700;font-size:16px;letter-spacing:-.01em;text-decoration:none;cursor:pointer;
  transition:transform 150ms var(--ease),background-color 160ms ease,border-color 160ms ease,box-shadow 200ms ease}
.btn:active{transform:scale(.97)}
.btn.red{background:linear-gradient(180deg,var(--red2),var(--red));border-color:transparent;color:var(--red-ink);
  box-shadow:0 10px 28px var(--glow),inset 0 1px 0 rgba(255,255,255,.28)}
.btn.ink{background:var(--ink);color:var(--bg);border-color:transparent}
.btn.small{min-height:44px;padding:10px 18px;font-size:14px}
.btn[disabled]{opacity:.55;cursor:wait}
.navbtn{min-height:44px;padding:10px 16px;border:1px solid var(--line);border-radius:999px;background:var(--panel);
  font-weight:650;font-size:14px;cursor:pointer;transition:transform 150ms var(--ease),background-color 160ms ease}
.navbtn:active{transform:scale(.97)}
@media(max-width:640px){
  .bar{padding:8px 14px;gap:3px;min-height:60px;flex-wrap:nowrap}
  .logo{font-size:23px}
  .bar nav{flex-wrap:nowrap;gap:2px}
  .navlink{padding:11px 7px;font-size:13.5px;white-space:nowrap}
  .dash-nav{display:none}
  .btn.small{padding:9px 15px;white-space:nowrap}
  .navbtn{padding:9px 12px;font-size:13px;white-space:nowrap}
}
@media(hover:hover) and (pointer:fine){
  .btn:hover{transform:translateY(-1px);border-color:var(--muted)}
  .btn.red:hover{box-shadow:0 14px 34px var(--glow),inset 0 1px 0 rgba(255,255,255,.28)}
  .navlink:hover{color:var(--ink);background:var(--panel2)}
  .navbtn:hover{background:var(--panel2)}
}

/* hero */
.hero{position:relative;overflow:hidden;isolation:isolate;
  background:
    radial-gradient(560px 380px at 88% 8%,var(--glow),transparent 62%),
    radial-gradient(720px 520px at -10% 110%,var(--panel2),transparent 60%),
    var(--bg)}
.hero::before{content:"";position:absolute;inset:0;z-index:-1;opacity:.55;
  background-image:linear-gradient(var(--line) 1px,transparent 1px),linear-gradient(90deg,var(--line) 1px,transparent 1px);
  background-size:72px 72px;
  -webkit-mask-image:radial-gradient(720px 520px at 72% 22%,#000 0%,transparent 72%);
  mask-image:radial-gradient(720px 520px at 72% 22%,#000 0%,transparent 72%)}
.hero::after{content:"";position:absolute;right:-150px;top:-120px;width:min(58vw,460px);aspect-ratio:1;z-index:-1;
  border-radius:50%;border:1px solid var(--line2);
  box-shadow:0 0 0 54px transparent,0 0 90px var(--glow),inset 0 0 90px var(--glow);
  background:radial-gradient(circle at 50% 50%,var(--red) 0 4.5%,transparent 5.5%),
             radial-gradient(circle at 50% 50%,transparent 0 34%,var(--line2) 35%,transparent 36%)}
.hero-in{max-width:1180px;margin:0 auto;padding:44px 20px 56px;display:grid;gap:44px;align-items:center;
  min-height:calc(100svh - 64px)}
@media(min-width:920px){.hero-in{grid-template-columns:1.08fr .92fr;padding-top:72px;padding-bottom:84px}}
.status-pill{display:inline-flex;align-items:center;gap:9px;padding:8px 14px;border:1px solid var(--line);
  border-radius:999px;background:var(--glass);font-weight:650;font-size:13.5px;color:var(--muted)}
.status-pill i{width:8px;height:8px;border-radius:50%;background:var(--red);flex:none;
  box-shadow:0 0 0 0 var(--glow);animation:pulse 2.2s var(--ease) infinite}
@keyframes pulse{0%{box-shadow:0 0 0 0 var(--glow)}70%{box-shadow:0 0 0 10px transparent}100%{box-shadow:0 0 0 0 transparent}}
.hero h1{margin:22px 0 0;font-size:clamp(96px,24vw,236px);line-height:.82;font-weight:900;font-style:italic;
  letter-spacing:-.065em}
.hero .tag{font-size:clamp(30px,6.2vw,54px);font-weight:800;letter-spacing:-.035em;line-height:1.04;
  margin:26px 0 12px;max-width:15ch;text-wrap:balance}
.hero .sub{color:var(--muted);font-size:17.5px;margin:0;max-width:42ch}
.hero .member-note{margin:20px 0 0;padding:13px 16px;border:1px solid var(--line);border-radius:16px;
  background:var(--panel);color:var(--muted);font-size:14.5px;font-weight:600;max-width:46ch}
.hero .member-note b{color:var(--ink)}
.hero-cta{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:28px}
.hero .seework{font-weight:700;padding:13px 8px;min-height:50px;display:inline-flex;align-items:center;
  color:var(--ink);text-underline-offset:5px;text-decoration-color:var(--red);text-decoration-thickness:2px}
.preview{background:var(--panel);border:1px solid var(--line);border-radius:30px;box-shadow:var(--shadow);
  padding:20px;position:relative;overflow:hidden;min-width:0}
.preview::before{content:"";position:absolute;inset:0 0 auto;height:1px;
  background:linear-gradient(90deg,transparent,var(--line2),transparent)}
.preview-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:16px}
.preview-head b{font-size:16px;letter-spacing:-.01em}
.preview-head span{color:var(--muted);font-size:13px;font-weight:650}
.preview-media{border-radius:22px;overflow:hidden;background:var(--panel2);border:1px solid var(--line);
  min-height:250px;display:grid;place-items:center;text-align:center;padding:28px 22px;position:relative}
.preview-media::after{content:"";position:absolute;width:190px;height:190px;border-radius:50%;
  border:1px solid var(--line2);box-shadow:0 0 70px var(--glow);
  background:radial-gradient(circle,var(--red) 0 7%,transparent 8%)}
.preview-media .pm-in{position:relative;z-index:1}
.preview-media b{display:block;font-size:25px;font-weight:800;letter-spacing:-.03em;line-height:1.15}
.preview-media p{color:var(--muted);margin:9px auto 0;max-width:30ch;font-size:15px}
.preview-media img{width:100%;aspect-ratio:4/3;max-height:360px;object-fit:cover;display:block}
.preview-foot{display:flex;gap:8px;flex-wrap:wrap;margin-top:16px}
.mini-chip{padding:8px 13px;border-radius:999px;background:var(--panel2);border:1px solid var(--line);
  font-size:13px;font-weight:650;color:var(--muted)}
.mini-chip.hot{color:var(--red);border-color:var(--glow);background:transparent}
.ticker{border-block:1px solid var(--line);background:var(--panel);overflow:hidden;padding:13px 0}
.ticker-track{display:flex;width:max-content;animation:tick 34s linear infinite;white-space:nowrap;
  font-weight:700;font-size:14.5px;letter-spacing:.02em;color:var(--muted)}
.ticker-track span{padding-right:16px}
.ticker-track .sep{color:var(--red);padding-right:16px}
@keyframes tick{to{transform:translateX(-50%)}}
.rise{animation:rise 240ms var(--ease) both}
.rise.d1{animation-delay:40ms}.rise.d2{animation-delay:80ms}.rise.d3{animation-delay:120ms}.rise.d4{animation-delay:160ms}
@keyframes rise{from{opacity:0;transform:translateY(14px) scale(.995)}to{opacity:1;transform:none}}

/* sections */
section.block{padding-top:72px;padding-bottom:6px}
h2.big{font-size:clamp(38px,8vw,62px);font-weight:850;letter-spacing:-.045em;line-height:1.02;
  margin:0 0 14px;text-wrap:balance}
.lede{font-size:17.5px;color:var(--muted);max-width:48ch;margin:0 0 30px}
.loop{display:grid;gap:12px}
.loop-row{display:grid;grid-template-columns:auto 1fr;gap:18px;align-items:center;padding:24px;
  background:var(--panel);border:1px solid var(--line);border-radius:26px;min-width:0;
  transition:transform 200ms var(--ease),border-color 200ms ease}
.loop-row .verb{font-size:clamp(30px,6vw,44px);font-weight:850;font-style:italic;letter-spacing:-.045em;line-height:1}
.loop-row .verb em{color:var(--red)}
.loop-row p{margin:0;color:var(--muted);font-size:16.5px;max-width:38ch}
.loop-row .glyph{width:52px;height:52px;border-radius:18px;display:grid;place-items:center;flex:none;
  background:var(--panel2);border:1px solid var(--line);color:var(--red)}
.loop-row .glyph svg{width:24px;height:24px}
@media(min-width:860px){
  .loop{grid-template-columns:repeat(3,1fr)}
  .loop-row{grid-template-columns:1fr;align-content:start;min-height:220px}
  .loop-row:nth-child(2){transform:translateY(18px)}
}
@media(hover:hover) and (pointer:fine){.loop-row:hover{border-color:var(--line2);transform:translateY(-3px)}
  .loop-row:nth-child(2):hover{transform:translateY(15px)}}
.chips{display:flex;flex-wrap:wrap;gap:9px}
.chip{padding:11px 17px;border-radius:999px;border:1px solid var(--line);background:var(--panel);
  font-weight:650;font-size:15px;transition:transform 150ms var(--ease),border-color 160ms ease}
.chip:active{transform:scale(.97)}
@media(hover:hover) and (pointer:fine){.chip:hover{border-color:var(--red);transform:translateY(-1px)}}

/* posts */
.posts{display:grid;gap:18px}
@media(min-width:760px){.posts{grid-template-columns:1fr 1fr}}
@media(min-width:1100px){.posts.three{grid-template-columns:1fr 1fr 1fr}}
.post{background:var(--panel);border:1px solid var(--line);border-radius:28px;overflow:hidden;
  box-shadow:var(--shadow);min-width:0;animation:rise 240ms var(--ease) both}
.post img,.post video{width:100%;display:block;aspect-ratio:4/5;max-height:56svh;object-fit:cover;background:#000}
.post audio{width:100%;display:block;padding:28px 16px 8px}
.post .body{padding:20px;min-width:0}
.post h3{margin:0;font-size:23px;font-weight:800;letter-spacing:-.03em;line-height:1.16;overflow-wrap:anywhere}
.meta{color:var(--muted);font-weight:600;font-size:14px;margin-top:8px;overflow-wrap:anywhere}
.cap{margin:11px 0 0;color:var(--muted);line-height:1.55;overflow-wrap:anywhere}
.stamp-tag{display:inline-flex;align-items:center;gap:7px;color:var(--red);border:1px solid var(--glow);
  font-weight:750;font-size:12.5px;padding:6px 12px;border-radius:999px;margin-bottom:13px}
.stamp-tag::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--red)}
.post .actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:18px}
.empty{border:1px solid var(--line);border-radius:28px;padding:48px 26px;text-align:center;
  background:radial-gradient(340px 220px at 50% 0%,var(--glow),transparent 70%),var(--panel)}
.empty::before{content:"";display:block;width:74px;height:74px;margin:0 auto 20px;border-radius:50%;
  border:1px solid var(--line2);box-shadow:0 0 44px var(--glow);
  background:radial-gradient(circle,var(--red) 0 10%,transparent 11%)}
.empty b{display:block;font-size:clamp(27px,6.5vw,38px);font-weight:850;letter-spacing:-.035em;line-height:1.08;margin-bottom:10px}
.empty p{color:var(--muted);margin:0 auto 22px;max-width:40ch}
.skel{border:1px solid var(--line);border-radius:28px;background:var(--panel);padding:24px;
  color:var(--muted);font-weight:650;overflow:hidden;position:relative}
.skel::after{content:"";display:block;height:12px;border-radius:999px;margin-top:16px;
  background:linear-gradient(90deg,var(--panel2) 25%,var(--panel3) 50%,var(--panel2) 75%);
  background-size:200% 100%;animation:shimmer 1.4s linear infinite}
@keyframes shimmer{to{background-position:-200% 0}}

/* rules + final cta + footer */
.rules{margin-top:76px;padding:8px 0 0}
.rule{display:flex;gap:16px;align-items:center;font-size:clamp(23px,5.6vw,38px);font-weight:800;
  letter-spacing:-.035em;line-height:1.15;padding:22px 24px;margin-bottom:12px;
  background:var(--panel);border:1px solid var(--line);border-radius:24px}
.rule .slash{color:var(--red);font-style:italic;flex:none}
.finalwrap{padding-top:64px;padding-bottom:76px}
.finalcta{display:block;border-radius:34px;color:#fff;text-decoration:none;padding:52px 30px;overflow:hidden;position:relative;
  background:radial-gradient(520px 300px at 90% -20%,rgba(255,255,255,.32),transparent 60%),
             linear-gradient(135deg,var(--red2),var(--red) 58%,#a30400);
  box-shadow:0 28px 64px var(--glow)}
.finalcta .huge{display:block;font-size:clamp(48px,12vw,104px);font-weight:900;font-style:italic;
  letter-spacing:-.055em;line-height:.92;transition:transform 200ms var(--ease)}
.finalcta .small-line{display:block;margin-top:18px;font-weight:650;font-size:16.5px;max-width:52ch;color:rgba(255,255,255,.88)}
@media(hover:hover) and (pointer:fine){.finalcta:hover .huge{transform:translateX(8px)}}
.finalcta:active .huge{transform:scale(.985)}
footer{border-top:1px solid var(--line);background:var(--panel);
  padding:44px 0 calc(40px + env(safe-area-inset-bottom,0px))}
footer .flogo{font-size:40px;font-weight:900;font-style:italic;letter-spacing:-.055em}
footer p{color:var(--muted);margin:8px 0 20px}
footer nav{display:flex;gap:8px 20px;flex-wrap:wrap}
footer a{font-weight:650;min-height:44px;display:inline-flex;align-items:center;color:var(--muted);
  text-decoration:none;transition:color 160ms ease}
@media(hover:hover) and (pointer:fine){footer a:hover{color:var(--ink)}}

/* forms, auth, panels */
.page-head{position:relative;overflow:hidden;padding:58px 0 34px;
  background:radial-gradient(560px 320px at 88% -10%,var(--glow),transparent 62%)}
.page-head h1{margin:0;font-size:clamp(52px,13vw,96px);font-weight:900;font-style:italic;letter-spacing:-.06em;line-height:.92}
.page-head p{color:var(--muted);font-size:17px;margin:16px 0 0;max-width:46ch}
.sheet{background:var(--panel);border:1px solid var(--line);border-radius:30px;box-shadow:var(--shadow);
  padding:28px 24px;margin:26px 0 76px;max-width:580px}
form{display:grid;gap:18px}
label{font-weight:700;font-size:15px;display:grid;gap:9px;min-width:0}
input,select,textarea{background:var(--panel2);border:1px solid var(--line);border-radius:16px;
  padding:13px 16px;font-size:16px;width:100%;min-height:52px;
  transition:border-color 160ms ease,box-shadow 180ms ease,background-color 160ms ease}
textarea{min-height:104px;resize:vertical}
input[type="file"]{border-style:dashed;padding:18px 16px}
input:focus,select:focus,textarea:focus{outline:none;border-color:var(--red);
  box-shadow:0 0 0 4px var(--glow);background:var(--panel)}
::placeholder{color:var(--muted);opacity:.8}
.check{display:flex;gap:12px;align-items:center;font-weight:650;min-height:52px;cursor:pointer;
  padding:10px 16px;border:1px solid var(--line);border-radius:16px;background:var(--panel2)}
.check input{width:23px;height:23px;min-height:23px;accent-color:var(--red);flex:none}
.note{color:var(--muted);font-size:15px}
.err{color:var(--red);font-weight:700;min-height:22px}
.err:empty{min-height:0}
.switch-line{margin-top:22px;color:var(--muted)}
.switch-line a{color:var(--ink);font-weight:750;text-underline-offset:4px;text-decoration-color:var(--red)}
.seg{display:flex;flex-wrap:wrap;gap:8px;border:0;padding:0;margin:0}
.seg legend{font-weight:700;font-size:15px;margin-bottom:10px}
.seg label{display:inline-flex}
.seg input{position:absolute;opacity:0;width:1px;height:1px;min-height:1px}
.seg span{display:inline-flex;align-items:center;min-height:48px;padding:11px 19px;border:1px solid var(--line);
  border-radius:999px;background:var(--panel2);font-weight:700;cursor:pointer;
  transition:transform 150ms var(--ease),background-color 160ms ease,color 160ms ease,border-color 160ms ease}
.seg span:active{transform:scale(.97)}
.seg input:checked + span{background:var(--ink);color:var(--bg);border-color:transparent}
.seg input:focus-visible + span{outline:2px solid var(--red);outline-offset:3px}

/* dashboard */
.dash{padding-bottom:132px}
.dash-head{padding:42px 0 4px;display:flex;align-items:end;justify-content:space-between;gap:16px;flex-wrap:wrap}
.dash-head h1{margin:0;font-size:clamp(44px,11vw,76px);font-weight:900;font-style:italic;letter-spacing:-.055em;line-height:.94}
.dash-head p{color:var(--muted);margin:11px 0 0}
.role-pill{display:inline-flex;align-items:center;gap:8px;padding:9px 15px;border-radius:999px;
  border:1px solid var(--line);background:var(--panel);font-weight:700;font-size:13.5px;color:var(--muted)}
.role-pill i{width:8px;height:8px;border-radius:50%;background:var(--red)}
.tabbar{position:fixed;left:14px;right:14px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:48;
  display:grid;grid-template-columns:repeat(4,1fr);padding:6px;border-radius:28px;
  background:var(--glass);border:1px solid var(--line2);box-shadow:var(--shadow);
  -webkit-backdrop-filter:blur(20px) saturate(1.6);backdrop-filter:blur(20px) saturate(1.6)}
.tab-indicator{position:absolute;top:6px;bottom:6px;left:6px;width:calc((100% - 12px)/4);border-radius:22px;
  background:var(--ink);transition:transform 220ms var(--ease);pointer-events:none}
.tabbar button{position:relative;z-index:1;background:none;border:0;cursor:pointer;min-height:58px;
  padding:8px 2px 6px;font-weight:700;font-size:12.5px;color:var(--muted);
  display:grid;justify-items:center;gap:3px;border-radius:22px;
  transition:transform 150ms var(--ease),color 180ms ease}
.tabbar button:active{transform:scale(.96)}
.tabbar button svg{width:22px;height:22px}
.tabbar button[aria-selected="true"]{color:var(--bg)}
@media(min-width:860px){
  .dash{padding-bottom:80px}
  .tabbar{position:sticky;top:84px;left:auto;right:auto;bottom:auto;margin:28px 0 8px;
    max-width:640px;border-radius:999px}
  .tab-indicator{border-radius:999px}
  .tabbar button{min-height:54px;font-size:14.5px;display:flex;align-items:center;justify-content:center;gap:9px}
}
.panel{padding-top:28px;animation:rise 220ms var(--ease) both}
.panel h2{font-size:clamp(29px,7vw,42px);font-weight:850;letter-spacing:-.04em;margin:38px 0 18px}
.panel h2:first-child{margin-top:4px}
.rows{display:grid;gap:12px}
.row-item{border:1px solid var(--line);background:var(--panel);border-radius:24px;padding:20px;
  display:flex;gap:16px;align-items:center;flex-wrap:wrap;box-shadow:0 10px 30px rgba(0,0,0,.06)}
.row-item .grow{flex:1 1 200px;min-width:0}
.row-item b{display:block;font-size:18.5px;font-weight:800;letter-spacing:-.02em;overflow-wrap:anywhere}
.row-item .meta{margin-top:4px}
.row-actions{display:flex;gap:8px;flex-wrap:wrap}
.profile-name{font-size:clamp(42px,11vw,72px);font-weight:900;font-style:italic;letter-spacing:-.05em;
  line-height:.96;overflow-wrap:anywhere}
.danger{color:var(--red);border-color:var(--glow)}
.comments{border-top:1px solid var(--line);margin-top:18px;padding-top:16px;display:grid;gap:14px}
.comment{min-width:0;padding:14px 16px;background:var(--panel2);border:1px solid var(--line);border-radius:18px}
.comment b{font-weight:800}
.comment p{margin:3px 0 0;color:var(--muted);overflow-wrap:anywhere}
.comment-form{display:flex;gap:9px;align-items:end}
.comment-form label{flex:1}
.toast{position:fixed;left:50%;bottom:calc(98px + env(safe-area-inset-bottom,0px));transform:translate(-50%,16px);
  z-index:60;background:var(--ink);color:var(--bg);font-weight:700;padding:14px 22px;border-radius:999px;
  box-shadow:var(--shadow);opacity:0;pointer-events:none;
  transition:opacity 200ms var(--ease),transform 200ms var(--ease);max-width:92vw;text-align:center}
.toast.show{opacity:1;transform:translate(-50%,0)}
@media(min-width:860px){.toast{bottom:30px}}
.backlink{display:inline-flex;align-items:center;min-height:44px;font-weight:700}
.rolepick{display:grid;grid-template-columns:1fr 1fr;gap:12px;border:0;padding:0;margin:0}
.rolepick legend{font-weight:700;font-size:15px;margin-bottom:11px}
.rolepick label{display:block}
.rolepick input{position:absolute;opacity:0;width:1px;height:1px;min-height:1px}
.rolecard{display:block;border:1px solid var(--line);border-radius:24px;padding:22px 18px;min-height:148px;
  cursor:pointer;background:var(--panel2);position:relative;
  transition:transform 160ms var(--ease),border-color 180ms ease,background-color 180ms ease,box-shadow 200ms ease}
.rolecard:active{transform:scale(.97)}
.rolecard::after{content:"";position:absolute;top:16px;right:16px;width:22px;height:22px;border-radius:50%;
  border:2px solid var(--line2);transition:background-color 160ms ease,border-color 160ms ease,box-shadow 180ms ease}
.rolecard b{display:block;font-size:24px;padding-right:28px;font-weight:850;font-style:italic;letter-spacing:-.035em;margin-bottom:8px}
.rolecard span{color:var(--muted);font-size:14.5px;line-height:1.45}
.rolepick input:checked + .rolecard{border-color:var(--red);background:var(--panel);
  box-shadow:0 16px 38px var(--glow)}
.rolepick input:checked + .rolecard::after{background:var(--red);border-color:var(--red);
  box-shadow:inset 0 0 0 5px var(--panel)}
.rolepick input:focus-visible + .rolecard{outline:2px solid var(--red);outline-offset:3px}
.craftpick{display:flex;flex-wrap:wrap;gap:8px}
.craftpick button{min-height:48px;padding:11px 18px;border:1px solid var(--line);border-radius:999px;
  background:var(--panel2);font-weight:700;cursor:pointer;
  transition:transform 150ms var(--ease),background-color 160ms ease,color 160ms ease,border-color 160ms ease}
.craftpick button:active{transform:scale(.97)}
.craftpick button[aria-pressed="true"]{background:var(--ink);color:var(--bg);border-color:transparent}
.filterrow{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 22px}
.member-note{color:var(--muted);font-size:15px}
.member-badge{display:inline-flex;align-items:center;gap:7px;color:#fff;background:var(--ink);
  font-weight:800;font-size:12.5px;padding:6px 12px;border-radius:999px;vertical-align:middle}
.member-badge::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--red2)}
.join-card{margin-top:26px;border:1px solid var(--line);border-radius:28px;background:var(--panel);
  box-shadow:var(--shadow);padding:24px;position:relative;overflow:hidden}
.join-card::before{content:"";position:absolute;inset:0 0 auto;height:1px;
  background:linear-gradient(90deg,transparent,var(--red),transparent)}
.join-card h2{margin:0;font-size:clamp(27px,6.5vw,38px);font-weight:900;font-style:italic;letter-spacing:-.04em;line-height:1.02}
.join-card p{color:var(--muted);margin:10px 0 0;max-width:52ch}
.join-actions{display:flex;gap:9px;flex-wrap:wrap;margin-top:18px}
.join-form{margin-top:22px}
.checklist{display:grid;gap:10px;margin-top:18px}
.check-item{display:flex;gap:12px;align-items:center;padding:15px 17px;border:1px solid var(--line);
  border-radius:18px;background:var(--panel2);font-weight:700}
.check-item .box{width:26px;height:26px;border-radius:50%;border:2px solid var(--line2);flex:none;
  display:grid;place-items:center;font-size:15px;color:#fff}
.check-item.done .box{background:var(--red);border-color:var(--red)}
.check-item.done{border-color:var(--glow)}
.member-grid{display:grid;gap:12px;margin-top:18px}
@media(min-width:760px){.member-grid{grid-template-columns:1fr 1fr}}
.app-links{display:grid;gap:5px;margin-top:10px}
.app-links a{font-weight:700;overflow-wrap:anywhere;text-underline-offset:4px;text-decoration-color:var(--red)}
.review-note{margin-top:14px;padding:14px 16px;border-radius:16px;background:var(--panel2);
  border:1px solid var(--line);color:var(--muted);font-weight:600}
.invite-code{font-size:clamp(24px,6vw,34px);font-weight:900;letter-spacing:.04em;overflow-wrap:anywhere}
@media(prefers-reduced-motion:reduce){
  html{scroll-behavior:auto}
  .ticker-track,.rise,.post,.panel,.status-pill i,.skel::after{animation:none}
  .btn,.navbtn,.tabbar button,.tab-indicator,.finalcta .huge,.toast,.seg span,.rolecard,
  .craftpick button,.loop-row,.chip,.skip{transition:none}
}
</style>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header>
  <div class="bar">
    <a class="logo" href="/" translate="no">SEEN<span class="eye">.</span></a>
    <nav aria-label="Main">
      <a class="navlink spot-nav" href="/spotlight">Spotlight</a>
      <span id="authNav">
        <a class="navlink" href="/login">Log in</a>
        <a class="btn red small" href="/signup">Sign up</a>
      </span>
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

/* header auth state */
function paintAuthNav(){
  var el = document.getElementById('authNav');
  if(ME){
    el.innerHTML = '<a class="navlink dash-nav" href="/dashboard">Dashboard</a>'
      + '<button class="navbtn" id="navLogout" type="button">Log out</button>';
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
    + (p.spotlight ? '<span class="stamp-tag">Spotlight</span> ' : '')
    + ((p.author_membership === 'member' || p.author_membership === 'probation')
        ? '<span class="member-badge">SEEN Member</span>' : '')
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
      }).then(function(d){
        if(d.user) ME = d.user;
        box.dataset.loaded = '';
        loadComments(id, box, btn);
        toast(ME && ME.membership === 'member' ? 'Critique posted. You are now a full SEEN member.' : 'Critique posted.');
      }).catch(function(x){ err.textContent = x.message; });
    });
  }).catch(function(x){
    box.innerHTML = '<p class="err">' + esc(x.message) + '</p>';
  });
}

/* ---------------- landing ---------------- */
function tickerHtml(){
  var items = CRAFTS.map(function(c){ return '<span>' + esc(c) + '</span><span class="sep" aria-hidden="true">●</span>'; }).join('');
  return '<div class="ticker" aria-hidden="true"><div class="ticker-track">'
    + items + items + '</div></div>';
}
function wallHtml(){
  return CRAFTS.map(function(c){
    return '<span class="chip">' + esc(c) + '</span>';
  }).join('');
}
function home(){
  document.title = 'SEEN. Create together. Get seen together.';
  app.innerHTML =
    '<section class="hero"><div class="hero-in">'
    + '<div class="hero-copy">'
    + '<span class="status-pill rise"><i aria-hidden="true"></i>Spotlight is open to everyone</span>'
    + '<h1 class="rise d1" translate="no">SEEN<span class="eye">.</span></h1>'
    + '<p class="tag rise d2">Create together. Get seen together.</p>'
    + '<p class="sub rise d3">Drop your work. Get honest critique. Build with people who get it.</p>'
    + '<div class="hero-cta rise d4">'
    +   '<a class="btn red" href="/signup">Sign up</a>'
    +   '<a class="btn" href="/login">Log in</a>'
    +   '<a class="seework" href="/spotlight">See Spotlight</a>'
    + '</div>'
    + '<p class="member-note rise d4"><b>Heads up:</b> an account makes you a member of this site. It does not make you a member of SEEN.</p>'
    + '</div>'
    + '<aside class="preview rise d3" aria-label="Spotlight preview">'
    +   '<div class="preview-head"><b>Spotlight</b><span>Live board</span></div>'
    +   '<div id="heroPosts"><div class="preview-media"><div class="pm-in"><b>Loading work…</b></div></div></div>'
    +   '<div class="preview-foot"><span class="mini-chip hot">Open to everyone</span>'
    +   '<span class="mini-chip">No account needed to look</span></div>'
    + '</aside>'
    + '</div>' + tickerHtml() + '</section>'

    + '<section class="block wrap" aria-labelledby="loop-h">'
    + '<h2 class="big" id="loop-h">How it runs<span class="eye">.</span></h2>'
    + '<div class="loop">'
    +   '<div class="loop-row"><span class="glyph" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 5v14M5 12h14"/></svg></span><div><span class="verb">Drop<em>.</em></span><p>Post what you are making. Finished or in progress.</p></div></div>'
    +   '<div class="loop-row"><span class="glyph" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 5h16v11H9l-5 4z"/></svg></span><div><span class="verb">Critique<em>.</em></span><p>Honest feedback. Specific, kind, useful. No tearing down.</p></div></div>'
    +   '<div class="loop-row"><span class="glyph" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg></span><div><span class="verb">Publish<em>.</em></span><p>Finished work goes out. Everyone who helped gets credited.</p></div></div>'
    + '</div></section>'

    + '<section class="block wrap" aria-labelledby="who-h">'
    + '<h2 class="big" id="who-h">Who it is for<span class="eye">.</span></h2>'
    + '<div class="chips">' + wallHtml() + '</div>'
    + '<p class="lede" style="margin-top:26px">If you make things, there is a seat here. Shy? Post anonymous.</p>'
    + '</section>'

    + '<section class="block wrap" id="work" aria-labelledby="work-h" style="scroll-margin-top:80px">'
    + '<h2 class="big" id="work-h">Live Spotlight<span class="eye">.</span></h2>'
    + '<p class="lede">Current work first, then everything. Open without an account.</p>'
    + '<div id="posts"><div class="skel">Loading work…</div></div>'
    + '</section>'

    + '<section class="rules" aria-labelledby="rules-h"><div class="wrap">'
    + '<h2 class="big" id="rules-h">The rules<span class="eye">.</span></h2>'
    + '<div class="rule"><span class="slash">/</span>Credit everyone who helped.</div>'
    + '<div class="rule"><span class="slash">/</span>Your work stays yours.</div>'
    + '<div class="rule"><span class="slash">/</span>Shy? Post anonymous.</div>'
    + '<div class="rule"><span class="slash">/</span>No spam. No stealing ideas.</div>'
    + '</div></section>'

    + '<section class="wrap finalwrap"><a class="finalcta" href="/signup">'
    + '<span class="huge">Create account ↗</span>'
    + '<span class="small-line">Site membership is not SEEN membership. For SEEN enquiries, WhatsApp us.</span>'
    + '</a></section>'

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
    var heroEl = document.getElementById('heroPosts');
    if(heroEl){
      heroEl.innerHTML = d.posts.length
        ? '<div class="preview-media" style="padding:0"><div class="pm-in" style="width:100%">'
          + (d.posts[0].media_type === 'image'
              ? '<img src="/api/media/' + d.posts[0].id + '" alt="' + esc(d.posts[0].title) + '">'
              : '<b style="padding:8px 10px">' + esc(d.posts[0].title) + '</b><p>' + esc(byline(d.posts[0])) + '</p>')
          + '</div></div>'
        : '<div class="preview-media"><div class="pm-in"><b>The board is open.</b>'
          + '<p>First finished work lands here. It could be yours.</p></div></div>';
    }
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
        ? 'This makes you a member of this site, not a member of SEEN. SEEN membership is by application after signup.'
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

/* ---------------- SEEN membership ---------------- */
function memberBadge(){
  return (ME && (ME.membership === 'member' || ME.membership === 'probation'))
    ? ' <span class="member-badge">SEEN Member</span>' : '';
}
function membershipCardHtml(){
  var st = ME.membership || 'none';
  if(st === 'pending'){
    return '<div class="join-card"><h2>Application pending review<span class="eye">.</span></h2>'
      + '<p>Your application is in. The SEEN team reviews it. Keep dropping work and giving critique while you wait.</p></div>';
  }
  if(st === 'waitlisted'){
    return '<div class="join-card"><h2>You are on the waitlist<span class="eye">.</span></h2>'
      + '<p>Not yet. Keep building. We review the waitlist again.</p>'
      + (ME.review_note ? '<div class="review-note">' + esc(ME.review_note) + '</div>' : '')
      + inviteRedeemHtml() + '</div>';
  }
  if(st === 'probation' || st === 'member'){
    var pr = ME.membership_progress || {};
    var head = st === 'member'
      ? '<h2>You are SEEN<span class="eye">.</span></h2><p>Full member. Show up weekly, credit everyone, help the next person get seen.</p>'
      : '<h2>Almost in<span class="eye">.</span></h2><p>You are approved. Finish these two and you become a full SEEN member.</p>'
        + '<div class="checklist">'
        + '<div class="check-item' + (pr.critique ? ' done' : '') + '"><span class="box">' + (pr.critique ? '✓' : '') + '</span>Give 1 critique on someone else work</div>'
        + '<div class="check-item' + (pr.drop ? ' done' : '') + '"><span class="box">' + (pr.drop ? '✓' : '') + '</span>Drop 1 piece of your work</div>'
        + '</div>';
    return '<div class="join-card">' + head
      + '<div class="join-actions"><button class="btn red" type="button" id="memberAreaBtn">Open member area</button></div>'
      + '<div id="memberArea" hidden></div></div>';
  }
  return '<div class="join-card"><h2>Apply to join SEEN<span class="eye">.</span></h2>'
    + '<p>Your account makes you a member of this site. SEEN membership is by application and approval.</p>'
    + (st === 'rejected' && ME.review_note
        ? '<div class="review-note">Last review: ' + esc(ME.review_note) + '</div>' : '')
    + (st === 'rejected' ? '<p>Not last time. Improve the work, then apply again.</p>' : '')
    + '<div class="join-actions"><button class="btn red" type="button" id="applyOpen">'
    + (st === 'rejected' ? 'Apply again' : 'Apply to join SEEN') + '</button></div>'
    + '<div id="applyBox" hidden>' + applyFormHtml() + '</div>'
    + inviteRedeemHtml() + '</div>';
}
function inviteRedeemHtml(){
  return '<form id="redeemForm" class="join-form"><label>Have an invite code?'
    + '<input name="code" autocomplete="off" spellcheck="false" placeholder="SEEN-XXXX-XXXX"></label>'
    + '<div class="err" id="redeemErr" aria-live="polite"></div>'
    + '<button class="btn ink" type="submit">Use invite code</button></form>';
}
function applyFormHtml(){
  return '<form id="applyForm" class="join-form">'
    + '<label>Your craft<select name="craft">' + craftOptions(ME.craft) + '</select></label>'
    + '<label>Link to your best work<input name="link1" type="url" inputmode="url" spellcheck="false" placeholder="https://…" required></label>'
    + '<label>More work (optional)<input name="link2" type="url" inputmode="url" spellcheck="false" placeholder="https://…"></label>'
    + '<label>More work (optional)<input name="link3" type="url" inputmode="url" spellcheck="false" placeholder="https://…"></label>'
    + '<label>Instagram (optional)<input name="instagram" autocomplete="off" placeholder="@handle"></label>'
    + '<label>TikTok (optional)<input name="tiktok" autocomplete="off" placeholder="@handle"></label>'
    + '<label>X (optional)<input name="x" autocomplete="off" placeholder="@handle"></label>'
    + '<label>Location or school<input name="location" maxlength="120" placeholder="Nsukka, UNN" required></label>'
    + '<label>Why do you want to join?<textarea name="why" maxlength="600" placeholder="One or two lines." required></textarea></label>'
    + '<label class="check"><input type="checkbox" name="available"> I can show up weekly</label>'
    + '<label class="check"><input type="checkbox" name="rules"> I agree: respect everyone, credit everyone who helped, no stealing ideas, no spam, no drama</label>'
    + '<div class="err" id="applyErr" aria-live="polite"></div>'
    + '<button class="btn red" type="submit" id="applyBtn" style="width:100%">Send application</button>'
    + '</form>';
}
function renderMembershipCard(){
  var el = document.getElementById('membershipCard');
  if(!el || !ME) return;
  el.innerHTML = membershipCardHtml();
  var open = document.getElementById('applyOpen');
  if(open) open.addEventListener('click', function(){
    var box = document.getElementById('applyBox');
    box.hidden = !box.hidden;
    if(!box.hidden) box.scrollIntoView({behavior:'smooth', block:'start'});
  });
  var form = document.getElementById('applyForm');
  if(form) form.addEventListener('submit', function(e){
    e.preventDefault();
    var f = new FormData(form);
    var btn = document.getElementById('applyBtn');
    var err = document.getElementById('applyErr');
    err.textContent = '';
    btn.disabled = true; btn.textContent = 'Sending…';
    api('/api/membership/apply', { method:'POST', body: JSON.stringify({
      craft: f.get('craft'),
      links: [f.get('link1'), f.get('link2'), f.get('link3')],
      socials: { instagram: f.get('instagram'), tiktok: f.get('tiktok'), x: f.get('x') },
      location: f.get('location'), why: f.get('why'),
      available: !!f.get('available'), rules: !!f.get('rules')
    })}).then(function(d){
      ME = d.user;
      renderMembershipCard();
      toast('Application sent. Pending review.');
      window.scrollTo(0, 0);
    }).catch(function(x){
      err.textContent = x.message;
      btn.disabled = false; btn.textContent = 'Send application';
    });
  });
  var redeem = document.getElementById('redeemForm');
  if(redeem) redeem.addEventListener('submit', function(e){
    e.preventDefault();
    var f = new FormData(redeem);
    api('/api/membership/redeem', { method:'POST', body: JSON.stringify({
      code: f.get('code'), craft: ME.craft
    })}).then(function(d){
      ME = d.user;
      toast('Welcome to SEEN. Finish the two steps.');
      location.reload();
    }).catch(function(x){
      document.getElementById('redeemErr').textContent = x.message;
    });
  });
  var areaBtn = document.getElementById('memberAreaBtn');
  if(areaBtn) areaBtn.addEventListener('click', function(){
    var box = document.getElementById('memberArea');
    box.hidden = !box.hidden;
    if(!box.hidden && !box.dataset.loaded) loadMemberArea(box);
  });
}
function loadMemberArea(box){
  box.innerHTML = '<p class="note" style="margin-top:18px">Loading member area…</p>';
  api('/api/membership/members').then(function(d){
    box.dataset.loaded = '1';
    box.innerHTML =
      '<div class="member-grid">'
      + '<div class="row-item"><div class="grow"><b>Weekly rhythm</b>'
      + '<div class="meta">One critique day. One team project. One member spotlight. Monthly showcase of the best collaboration.</div></div></div>'
      + '<div class="row-item"><div class="grow"><b>Shared pages</b>'
      + '<div class="meta">Finished member work goes on the shared SEEN Instagram, TikTok and X. Everyone credited by name.</div></div></div>'
      + '</div>'
      + (d.whatsapp_invite
          ? '<div class="join-actions"><a class="btn red" href="' + esc(d.whatsapp_invite)
            + '" target="_blank" rel="noopener">Join the members WhatsApp</a></div>'
          : '')
      + '<h2 style="margin:28px 0 14px;font-size:28px">Members<span class="eye">.</span></h2>'
      + '<div class="rows">' + d.members.map(function(m){
          return '<div class="row-item"><div class="grow"><b>' + esc(m.name)
            + ' <span class="member-badge">SEEN Member</span></b>'
            + '<div class="meta">' + esc(m.craft) + '</div></div></div>';
        }).join('') + '</div>';
  }).catch(function(x){
    box.innerHTML = '<p class="err">' + esc(x.message) + '</p>';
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
    + '</div><span class="role-pill"><i aria-hidden="true"></i>'
    + (isCreator ? 'Creator' : 'Viewer') + ' account</span>' + memberBadge() + '</div>'
    + '<div id="membershipCard"></div>'
    + '<div class="tabbar" role="tablist" aria-label="Dashboard">'
    + '<span class="tab-indicator" id="tabIndicator" aria-hidden="true"></span>'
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
    var idx = 0;
    tabs.forEach(function(t, i){ if(t[0] === name) idx = i; });
    var ind = document.getElementById('tabIndicator');
    if(ind) ind.style.transform = 'translateX(' + (idx * 100) + '%)';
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
  renderMembershipCard();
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
        .then(function(d){ if(d.user) ME = d.user; form.reset(); syncType(); onDone(); })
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
    + (memberBadge() ? '<p style="margin:14px 0 0">' + memberBadge() + '</p>' : '')
    + '<p class="lede" style="margin:14px 0 30px">'
    + (ME.role === 'creator' ? 'Creator · ' + esc(ME.craft) : 'Viewer')
    + ' · ' + esc(ME.email) + '</p>'
    + '<p class="note" style="margin:-16px 0 26px">'
    + (ME.membership === 'member' ? 'Full SEEN member.'
      : ME.membership === 'probation' ? 'SEEN member on probation. Finish the two steps on your dashboard.'
      : ME.membership === 'pending' ? 'Application pending review.'
      : ME.membership === 'waitlisted' ? 'On the SEEN waitlist.'
      : 'Site account only. This is not SEEN membership. Apply from your dashboard.')
    + '</p>'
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
    '<h2 class="big" style="font-size:clamp(36px,8vw,56px)">Applications<span class="eye">.</span></h2>'
    + '<div id="adminApps"><div class="skel">Loading applications…</div></div>'
    + '<div class="sheet" style="margin:44px 0">'
    + '<h2 style="margin:0 0 6px;font-size:30px;font-weight:900;font-style:italic;letter-spacing:-.03em">Invite codes<span class="eye">.</span></h2>'
    + '<p class="note" style="margin:0 0 18px">One code, one person. They skip the queue and land on probation.</p>'
    + '<div id="inviteOut"></div>'
    + '<button class="btn ink" type="button" id="makeInvite">Generate invite code</button>'
    + '<div id="inviteList" style="margin-top:18px"></div>'
    + '<form id="waInviteForm" style="margin-top:28px">'
    + '<label>Members WhatsApp group invite link'
    + '<input name="whatsapp_invite" type="url" inputmode="url" spellcheck="false" placeholder="https://chat.whatsapp.com/…"></label>'
    + '<p class="note" style="margin:0">Only probation and full members see this. Leave empty to hide it.</p>'
    + '<div class="err" id="waInviteErr" aria-live="polite"></div>'
    + '<button class="btn" type="submit">Save WhatsApp invite</button></form>'
    + '</div>'
    + '<div class="sheet" style="margin-bottom:44px">'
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
  document.getElementById('makeInvite').addEventListener('click', function(){
    api('/api/admin/invites', { method:'POST' }).then(function(d){
      document.getElementById('inviteOut').innerHTML =
        '<div class="review-note" style="margin:0 0 18px">Send this code to one person. It shows once.'
        + '<div class="invite-code">' + esc(d.code) + '</div></div>';
      renderInviteList(d.invites);
    }).catch(function(x){ toast(x.message); });
  });
  document.getElementById('waInviteForm').addEventListener('submit', function(e){
    e.preventDefault();
    var f = new FormData(e.target);
    api('/api/admin/settings', { method:'POST', body: JSON.stringify({
      whatsapp_invite: f.get('whatsapp_invite')
    })}).then(function(){ toast('WhatsApp invite saved.'); })
      .catch(function(x){ document.getElementById('waInviteErr').textContent = x.message; });
  });
  loadAdminApps();
  loadAdminPosts();
}
function renderInviteList(invites){
  var el = document.getElementById('inviteList');
  if(!el) return;
  el.innerHTML = invites && invites.length
    ? '<div class="rows">' + invites.map(function(i){
        return '<div class="row-item"><div class="grow"><b>Code ending ' + esc(i.hint) + '</b>'
          + '<div class="meta">' + (i.used ? 'Used' : 'Not used yet') + '</div></div></div>';
      }).join('') + '</div>'
    : '<p class="note">No invite codes yet.</p>';
}
function loadAdminApps(){
  var el = document.getElementById('adminApps');
  if(!el) return;
  api('/api/admin/applications').then(function(d){
    renderInviteList(d.invites);
    var wa = document.querySelector('#waInviteForm input[name="whatsapp_invite"]');
    if(wa) wa.value = d.whatsapp_invite || '';
    if(!d.applications.length){
      el.innerHTML = '<div class="empty"><b>No applications yet.</b>'
        + '<p>When a creator applies to join SEEN, it lands here.</p></div>';
      return;
    }
    el.innerHTML = '<div class="rows">' + d.applications.map(function(a){
      var ap = a.application || {};
      var socials = ap.socials || {};
      var socialLine = [socials.instagram && 'IG ' + socials.instagram,
        socials.tiktok && 'TikTok ' + socials.tiktok,
        socials.x && 'X ' + socials.x].filter(Boolean).join(' · ');
      var reviewable = a.membership === 'pending' || a.membership === 'waitlisted';
      return '<div class="row-item" id="app-row-' + a.id + '"><div class="grow">'
        + '<b>' + esc(a.name) + '</b>'
        + '<div class="meta">' + esc(ap.craft || a.craft) + ' · ' + esc(a.membership)
        + (ap.location ? ' · ' + esc(ap.location) : '')
        + (ap.submitted_at ? ' · ' + new Date(ap.submitted_at).toLocaleDateString() : '')
        + '</div>'
        + (socialLine ? '<div class="meta">' + esc(socialLine) + '</div>' : '')
        + (ap.why ? '<p class="cap">' + esc(ap.why) + '</p>' : '')
        + '<div class="app-links">' + (ap.links || []).map(function(l){
            return '<a href="' + esc(l) + '" target="_blank" rel="noopener">' + esc(l) + '</a>';
          }).join('') + '</div>'
        + (a.review_note ? '<div class="review-note">Note: ' + esc(a.review_note) + '</div>' : '')
        + (reviewable
            ? '<form data-review="' + a.id + '" style="margin-top:16px">'
              + '<label>Note to applicant (optional)<input name="note" maxlength="300" placeholder="Short and kind."></label>'
              + '<div class="row-actions">'
              + '<button class="btn red small" type="submit" name="action" value="approve">Approve</button>'
              + '<button class="btn small" type="submit" name="action" value="waitlist">Waitlist</button>'
              + '<button class="btn small danger" type="submit" name="action" value="reject">Reject</button>'
              + '</div><div class="err" aria-live="polite"></div></form>'
            : '')
        + '</div></div>';
    }).join('') + '</div>';
    $all('[data-review]', el).forEach(function(form){
      form.addEventListener('submit', function(e){
        e.preventDefault();
        var action = e.submitter && e.submitter.value;
        var f = new FormData(form);
        api('/api/admin/applications/' + form.getAttribute('data-review'), {
          method:'POST', body: JSON.stringify({ action: action, note: f.get('note') })
        }).then(function(){
          toast(action === 'approve' ? 'Approved. They are on probation.'
            : action === 'waitlist' ? 'Waitlisted.' : 'Rejected.');
          loadAdminApps();
        }).catch(function(x){
          $('.err', form).textContent = x.message;
        });
      });
    });
  }).catch(function(x){
    el.innerHTML = '<div class="empty"><b>Could not load applications.</b><p>' + esc(x.message) + '</p></div>';
  });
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
