export function landingPage(origin: string): string {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ChitroBox — Your Own MovieBox API</title>
<meta name="description" content="ChitroBox is a complete, self-owned MovieBox-style API. Search, stream, download — up to 1080p, with subtitles in 14+ languages.">
<style>
:root{--bg:#08080d;--bg2:#0e0e16;--panel:#13131d;--border:#23232f;--text:#f2f2f7;--muted:#9a9ab0;--acc:#6c8cff;--acc2:#a78bfa;--ok:#34d399}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth;scroll-padding-top:80px}
body{background:var(--bg);color:var(--text);font-family:system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;line-height:1.6;overflow-x:hidden;width:100%}
a{color:var(--acc);text-decoration:none}
.wrap{max-width:1120px;margin:0 auto;padding:0 22px}
nav{position:fixed;top:0;left:0;right:0;z-index:50;background:rgba(8,8,13,.82);backdrop-filter:blur(12px);border-bottom:1px solid var(--border)}
.navin{max-width:1120px;margin:0 auto;padding:14px 22px;display:flex;align-items:center;gap:26px;flex-wrap:nowrap}
.logo{display:flex;align-items:center;gap:10px;font-weight:800;font-size:18px;color:var(--text)}
.logo svg{width:30px;height:30px}
.navlinks{display:flex;gap:22px;margin-left:8px;font-size:14.5px}
.navlinks a{color:var(--muted);transition:.15s}
.navlinks a:hover{color:var(--text)}
.navcta{margin-left:auto;display:flex;gap:10px;align-items:center}
.btn{display:inline-block;padding:10px 20px;border-radius:10px;font-weight:600;font-size:14.5px;border:1px solid transparent;cursor:pointer;transition:.15s}
.btn-p{background:linear-gradient(135deg,var(--acc),var(--acc2));color:#fff}
.btn-p:hover{filter:brightness(1.12);transform:translateY(-1px)}
.btn-s{border-color:var(--border);color:var(--text);background:var(--panel)}
.btn-s:hover{border-color:var(--acc)}
.hero{padding:150px 0 70px;text-align:center;position:relative;overflow:hidden}
.hero::before{content:"";position:absolute;top:-200px;left:50%;transform:translateX(-50%);width:900px;height:600px;background:radial-gradient(closest-side,rgba(108,140,255,.22),transparent);pointer-events:none;animation:glow 7s ease-in-out infinite}
@keyframes glow{0%,100%{opacity:.7}50%{opacity:1}}
.orb{position:absolute;border-radius:50%;filter:blur(60px);opacity:.35;pointer-events:none}
.orb1{width:220px;height:220px;background:#6c8cff;top:120px;left:6%;animation:drift 11s ease-in-out infinite}
.orb2{width:180px;height:180px;background:#a78bfa;top:260px;right:8%;animation:drift 13s ease-in-out infinite reverse}
@keyframes drift{0%,100%{transform:translateY(0)}50%{transform:translateY(-26px)}}
.badge{display:inline-block;border:1px solid var(--border);background:var(--panel);color:var(--muted);border-radius:999px;padding:6px 16px;font-size:13.5px;margin-bottom:22px;max-width:100%}
.badge b{color:var(--ok)}
.badge .dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--ok);margin-right:6px;animation:blink 1.6s infinite}
@keyframes blink{0%,100%{opacity:1}50%{opacity:.25}}
h1{font-size:clamp(36px,6vw,62px);line-height:1.12;letter-spacing:-.02em;font-weight:800}
.grad{background:linear-gradient(90deg,var(--acc),var(--acc2),#f472b6,var(--acc));background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:slide 6s linear infinite}
@keyframes slide{to{background-position:300% 0}}
.sub{color:var(--muted);font-size:clamp(16px,2.2vw,19px);max-width:680px;margin:20px auto 30px}
.herobtns{display:flex;gap:14px;justify-content:center;flex-wrap:wrap}
.basechip{margin:30px auto 0;display:inline-flex;align-items:center;gap:12px;background:var(--panel);border:1px solid var(--border);border-radius:12px;padding:10px 12px 10px 18px;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:14.5px;color:var(--muted);max-width:100%;flex-wrap:wrap;justify-content:center}
.basechip b{color:var(--text)}
.copy{background:#1c1c29;border:1px solid var(--border);color:var(--muted);border-radius:8px;padding:6px 14px;font-size:13px;cursor:pointer;transition:.15s}
.copy:hover{color:#fff;border-color:var(--acc)}
.copy.done{background:linear-gradient(135deg,var(--acc),var(--acc2));color:#fff;border-color:transparent}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px;margin:56px 0 0}
.stat{background:var(--panel);border:1px solid var(--border);border-radius:14px;padding:20px 14px;text-align:center;min-width:0;transition:.2s}
.stat:hover{transform:translateY(-4px);border-color:var(--acc)}
.stat .n{font-size:30px;font-weight:800;background:linear-gradient(90deg,var(--acc),var(--acc2));-webkit-background-clip:text;background-clip:text;color:transparent}
.stat .l{color:var(--muted);font-size:13.5px;margin-top:2px}
section{padding:80px 0}
h2{font-size:clamp(26px,4vw,38px);letter-spacing:-.01em;text-align:center}
.lead{color:var(--muted);text-align:center;max-width:640px;margin:12px auto 44px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:18px}
.card{background:var(--panel);border:1px solid var(--border);border-radius:16px;padding:26px;transition:.2s;min-width:0}
.card:hover{border-color:var(--acc);transform:translateY(-4px)}
.ic{width:44px;height:44px;border-radius:12px;background:linear-gradient(135deg,rgba(108,140,255,.18),rgba(167,139,250,.18));display:flex;align-items:center;justify-content:center;margin-bottom:14px}
.ic svg{width:22px;height:22px;stroke:var(--acc);fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.card h3{font-size:17.5px;margin-bottom:8px}
.card p{color:var(--muted);font-size:14.5px}
.phoneband{background:linear-gradient(180deg,var(--bg2),var(--bg));border-top:1px solid var(--border);border-bottom:1px solid var(--border);overflow:hidden}
.phonegrid{display:grid;grid-template-columns:1.1fr .9fr;gap:50px;align-items:center}
.phonegrid .txt h2{text-align:left}
.phonegrid .lead{text-align:left;margin:12px 0 26px}
.plist{list-style:none;display:flex;flex-direction:column;gap:14px}
.plist li{display:flex;gap:12px;align-items:flex-start;color:var(--muted);font-size:15px}
.plist svg{width:20px;height:20px;flex-shrink:0;stroke:var(--ok);fill:none;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;margin-top:3px}
.phonezone{display:flex;justify-content:center;position:relative;padding:30px 0}
.phoneglow{position:absolute;width:340px;height:340px;border-radius:50%;background:radial-gradient(closest-side,rgba(108,140,255,.28),transparent);animation:glow 5s ease-in-out infinite}
.phone{position:relative;width:270px;height:540px;background:#0c0c14;border:2px solid #2b2b3a;border-radius:42px;padding:12px;box-shadow:0 40px 90px rgba(0,0,0,.6),0 0 0 1px rgba(108,140,255,.12);animation:float 5s ease-in-out infinite;z-index:2}
@keyframes float{0%,100%{transform:translateY(0) rotate(-1.5deg)}50%{transform:translateY(-16px) rotate(-1.5deg)}}
.notch{position:absolute;top:12px;left:50%;transform:translateX(-50%);width:110px;height:22px;background:#0c0c14;border-radius:0 0 14px 14px;z-index:5}
.screen{width:100%;height:100%;background:linear-gradient(180deg,#12121c,#0a0a12);border-radius:32px;overflow:hidden;position:relative;display:flex;flex-direction:column}
.sbar{display:flex;justify-content:space-between;padding:10px 16px 4px;font-size:10px;color:var(--muted)}
.appbar{padding:8px 14px;display:flex;align-items:center;gap:8px}
.applogo{width:22px;height:22px;border-radius:6px;background:linear-gradient(135deg,var(--acc),var(--acc2));display:flex;align-items:center;justify-content:center}
.applogo svg{width:12px;height:12px}
.appname{font-weight:700;font-size:12.5px}
.search{margin:8px 14px;background:#1a1a26;border:1px solid #2b2b3a;border-radius:10px;padding:8px 12px;font-size:11.5px;color:var(--text);display:flex;align-items:center;gap:8px}
.search .typed{border-right:2px solid var(--acc);white-space:nowrap;overflow:hidden;animation:typing 3.2s steps(6) infinite}
@keyframes typing{0%{width:0}40%{width:52px}75%{width:52px}90%{width:0}100%{width:0}}
.rtitle{padding:10px 14px 4px;font-size:10.5px;color:var(--muted);text-transform:uppercase;letter-spacing:.06em}
.rrow{display:flex;gap:8px;padding:4px 14px;overflow:hidden}
.rcard{width:66px;flex-shrink:0;animation:popin 6s ease-in-out infinite}
.rcard:nth-child(2){animation-delay:.4s}
.rcard:nth-child(3){animation-delay:.8s}
@keyframes popin{0%{opacity:0;transform:translateY(14px)}8%{opacity:1;transform:translateY(0)}88%{opacity:1}96%{opacity:0;transform:translateY(-8px)}100%{opacity:0}}
.rimg{width:66px;height:92px;border-radius:8px;background:linear-gradient(135deg,#26304d,#3d2f5e);position:relative;overflow:hidden}
.rimg::after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.16) 50%,transparent 70%);transform:translateX(-100%);animation:shine 2.6s ease-in-out infinite}
@keyframes shine{0%{transform:translateX(-100%)}60%,100%{transform:translateX(100%)}}
.rname{font-size:9.5px;margin-top:4px;color:var(--text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rrat{font-size:8.5px;color:var(--muted)}
.player{margin:8px 14px 12px;background:#000;border:1px solid #2b2b3a;border-radius:12px;overflow:hidden;position:relative}
.pimg{height:110px;background:linear-gradient(135deg,#1b2340,#2d2350);position:relative;display:flex;align-items:center;justify-content:center}
.playbtn{width:42px;height:42px;border-radius:50%;background:rgba(108,140,255,.92);display:flex;align-items:center;justify-content:center;animation:pulse2 1.8s ease-in-out infinite;box-shadow:0 0 0 0 rgba(108,140,255,.5)}
@keyframes pulse2{0%{box-shadow:0 0 0 0 rgba(108,140,255,.5)}70%{box-shadow:0 0 0 16px rgba(108,140,255,0)}100%{box-shadow:0 0 0 0 rgba(108,140,255,0)}}
.playbtn svg{width:16px;height:16px;fill:#fff}
.pbar{height:4px;background:#1a1a26;position:relative}
.pfill{height:100%;background:linear-gradient(90deg,var(--acc),var(--acc2));width:0;animation:prog 4.5s linear infinite}
@keyframes prog{0%{width:2%}90%{width:96%}100%{width:96%}}
.pmeta{display:flex;justify-content:space-between;padding:7px 10px;font-size:9.5px;color:var(--muted)}
.pmeta b{color:var(--text)}
.eq{display:flex;gap:2.5px;align-items:flex-end;height:14px}
.eq i{width:3px;background:var(--acc);border-radius:2px;animation:eq 1s ease-in-out infinite}
.eq i:nth-child(2){animation-delay:.18s}
.eq i:nth-child(3){animation-delay:.36s}
.eq i:nth-child(4){animation-delay:.54s}
@keyframes eq{0%,100%{height:4px}50%{height:14px}}
.cc{position:absolute;bottom:34px;left:50%;transform:translateX(-50%);background:rgba(0,0,0,.72);border-radius:6px;padding:3px 10px;font-size:9.5px;white-space:nowrap;animation:ccycle 4.5s ease-in-out infinite}
@keyframes ccycle{0%{opacity:0}12%{opacity:1}60%{opacity:1}75%{opacity:0}100%{opacity:0}}
.ptabs{margin-top:auto;display:flex;justify-content:space-around;padding:10px 0 14px;border-top:1px solid #1c1c28}
.ptabs i{width:20px;height:20px;border-radius:6px;background:#1c1c28;display:block}
.ptabs i.on{background:linear-gradient(135deg,var(--acc),var(--acc2))}
.tryband{background:linear-gradient(180deg,var(--bg2),var(--bg));border-top:1px solid var(--border);border-bottom:1px solid var(--border);overflow:hidden}
.devicewrap{display:flex;align-items:center;justify-content:center;gap:60px;margin-top:46px;flex-wrap:wrap}
.deviceinfo{max-width:400px}
.deviceinfo h3{font-size:30px;line-height:1.2;margin:0 0 18px;letter-spacing:-.5px}
.deviceinfo ul{list-style:none;padding:0;margin:0 0 26px}
.deviceinfo li{color:var(--muted);padding:8px 0 8px 30px;position:relative;font-size:15px}
.deviceinfo li:before{content:"\u2713";position:absolute;left:2px;color:var(--acc2);font-weight:700}
.dhint{color:var(--muted);font-size:13px;line-height:1.6;margin:16px 0 0;max-width:360px}
.device{position:relative;width:376px;aspect-ratio:376/768;background:linear-gradient(160deg,#262633,#0a0a10 55%);border-radius:58px;box-shadow:0 44px 100px rgba(0,0,0,.65),0 0 0 2px #30303f,0 0 90px rgba(108,140,255,.18);flex:0 0 auto;animation:devfloat 7s ease-in-out infinite}
@keyframes devfloat{0%,100%{translate:0 0}50%{translate:0 -10px}}
.dscreen{position:absolute;inset:13px;background:#07070b;border-radius:46px;overflow:hidden;display:flex;flex-direction:column}
.disland{position:absolute;top:23px;left:50%;transform:translateX(-50%);width:116px;height:30px;background:#000;border-radius:20px;z-index:8;box-shadow:inset 0 0 0 1px #1d1d28;cursor:pointer}
.dstatus{display:flex;justify-content:space-between;align-items:center;padding:17px 30px 2px;font-size:13.5px;font-weight:600;color:#dfe3ff;flex:0 0 auto}
.dstatus .si{display:flex;gap:6px;align-items:center}
.dappbar{display:flex;align-items:center;gap:10px;padding:10px 16px 10px;flex:0 0 auto}
.dback{display:none;align-items:center;justify-content:center;width:30px;height:30px;border-radius:9px;background:#16161f;border:0;color:#dfe3ff;font-size:19px;line-height:1;cursor:pointer;padding-bottom:3px}
.dbarlogo{flex:1;font-weight:700;font-size:16.5px;letter-spacing:-.3px;background:linear-gradient(90deg,#8ea2ff,#c4b5fd);-webkit-background-clip:text;background-clip:text;color:transparent}
.dlive{display:flex;align-items:center;gap:5px;font-size:9.5px;font-weight:700;letter-spacing:1.2px;color:#4ade80;background:rgba(74,222,128,.1);border:1px solid rgba(74,222,128,.25);padding:4px 9px;border-radius:20px}
.dlive i{width:6px;height:6px;border-radius:50%;background:#4ade80;animation:pulse 1.6s infinite}
.dbody{flex:1;overflow-y:auto;overflow-x:hidden;padding:2px 14px 14px;scrollbar-width:none}
.dbody::-webkit-scrollbar{display:none}
.dchips{display:flex;gap:8px;overflow-x:auto;padding:10px 0 4px;scrollbar-width:none}
.dchips::-webkit-scrollbar{display:none}
.dchips.static{flex-wrap:wrap;overflow:visible}
.dchip{flex:0 0 auto;background:#14141d;border:1px solid #23232f;color:#c8cbe0;border-radius:20px;padding:7px 13px;font-size:12px;cursor:pointer;white-space:nowrap}
button.dchip:hover{border-color:#6c8cff;color:#fff}
.dchip.on{background:linear-gradient(135deg,#6c8cff,#a78bfa);border-color:transparent;color:#fff}
.drowt{font-weight:700;font-size:14.5px;margin:16px 2px 9px;color:#e8eaff}
.drow{display:flex;gap:10px;overflow-x:auto;padding-bottom:6px;scrollbar-width:none}
.drow::-webkit-scrollbar{display:none}
.dgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:4px}
.dcard{min-width:0}
.dcard{flex:0 0 108px;cursor:pointer}
.dgrid .dcard{flex:none}
.dcard .dimg{width:100%;aspect-ratio:2/3;border-radius:12px;overflow:hidden;background:#15151d;border:1px solid #1e1e2a}
.dcard .dimg img{width:100%;height:100%;object-fit:cover;display:block}
.dcard:hover .dimg{border-color:#6c8cff}
.dct{font-size:12px;font-weight:600;margin:6px 1px 1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#e8eaff}
.dcs{font-size:10.5px;color:#8b8fa3;margin:0 1px}
.dsearch{display:flex;gap:8px;background:#12121a;border:1px solid #23232f;border-radius:13px;padding:5px;margin-top:6px}
.dsearch input{flex:1;background:transparent;border:0;outline:none;color:#fff;font-size:13.5px;padding:8px 10px;min-width:0}
.dsearch button{background:linear-gradient(135deg,#6c8cff,#a78bfa);border:0;color:#fff;border-radius:9px;padding:8px 16px;font-weight:600;font-size:13px;cursor:pointer}
.dmsg{color:#8b8fa3;font-size:13px;text-align:center;padding:26px 10px}
.dmsg.err{color:#ff6b6b}
.dspin{display:flex;justify-content:center;padding:40px 0}
.dspin div{width:26px;height:26px;border-radius:50%;border:3px solid #23232f;border-top-color:#6c8cff;animation:dsp .8s linear infinite}
@keyframes dsp{to{transform:rotate(360deg)}}
.dhero{position:relative;margin:6px -14px 0;height:230px}
.dhero img{width:100%;height:100%;object-fit:cover;display:block}
.dhero .dgrad{position:absolute;inset:0;background:linear-gradient(180deg,rgba(7,7,11,.05),rgba(7,7,11,.55) 65%,#07070b)}
.dhtitle{position:absolute;left:16px;right:16px;bottom:10px;font-size:21px;font-weight:800;letter-spacing:-.4px;text-shadow:0 2px 14px rgba(0,0,0,.7)}
.dmeta{color:#9aa0b5;font-size:12.5px;margin:10px 2px 4px}
.ddesc{color:#b9bed2;font-size:13px;line-height:1.55;margin:10px 2px}
.deps{display:grid;grid-template-columns:repeat(6,1fr);gap:7px;margin-top:4px}
.dep{background:#14141d;border:1px solid #23232f;color:#c8cbe0;border-radius:9px;padding:8px 0;font-size:12.5px;cursor:pointer}
.dep.on{background:linear-gradient(135deg,#6c8cff,#a78bfa);border-color:transparent;color:#fff}
.dbtns{display:flex;gap:9px;margin:16px 0 4px}
.dplay{flex:1;background:linear-gradient(135deg,#6c8cff,#a78bfa);border:0;color:#fff;font-weight:700;font-size:14px;padding:13px 0;border-radius:13px;cursor:pointer;box-shadow:0 8px 24px rgba(108,140,255,.35)}
.dplay:hover{filter:brightness(1.1)}
.ddl{background:#16161f;border:1px solid #23232f;color:#dfe3ff;font-weight:600;font-size:13.5px;padding:13px 16px;border-radius:13px;cursor:pointer}
.dstar{flex:0 0 74px;text-align:center}
.dstar img,.dph{width:64px;height:64px;border-radius:50%;object-fit:cover;background:#15151d;border:1px solid #1e1e2a;margin:0 auto}
.dsn{font-size:11px;font-weight:600;margin-top:6px;color:#e8eaff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dsc{font-size:10px;color:#8b8fa3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dnote{color:#6d7288;font-size:11px;line-height:1.5;margin:16px 2px 4px;text-align:center}
.dtabs{display:flex;border-top:1px solid #17171f;background:#0a0a10;flex:0 0 auto}
.dtabs button{flex:1;background:none;border:0;color:#8b8fa3;padding:11px 0 9px;font-size:10.5px;font-weight:600;display:flex;flex-direction:column;align-items:center;gap:4px;cursor:pointer;letter-spacing:.3px}
.dtabs button.on{color:#8ea2ff}
.dhomebar{width:124px;height:5px;border-radius:3px;background:#3c3c4c;margin:7px auto 9px;flex:0 0 auto}
.dplayer{position:absolute;inset:0;background:#000;display:none;flex-direction:column;z-index:7}
.dphead{display:flex;align-items:center;gap:10px;padding:44px 14px 10px;background:#0a0a10}
.dphead b{flex:1;font-size:14px;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dphead button{background:#1a1a24;color:#dfe3ff;border:0;border-radius:9px;padding:8px 13px;cursor:pointer;font-size:13px}
.dplayer iframe{flex:1;border:0;width:100%;background:#000}
.db{position:absolute;background:#2c2c3a;border-radius:3px}
.db1{left:-3px;top:130px;width:3.5px;height:60px}
.db2{left:-3px;top:202px;width:3.5px;height:60px}
.db3{right:-3px;top:170px;width:3.5px;height:96px}
.doverlay{display:none;position:fixed;inset:0;background:rgba(3,3,7,.92);backdrop-filter:blur(10px);z-index:998}
body.devopen .doverlay{display:block}
body.devopen{overflow:hidden}
body.devopen .device{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%) scale(var(--dscale,1));z-index:999;animation:none;margin:0}
#dvclose{display:none;position:fixed;top:18px;right:18px;z-index:1000;background:#16161f;border:1px solid #2a2a38;color:#dfe3ff;border-radius:12px;padding:11px 18px;font-size:14px;cursor:pointer}
body.devopen #dvclose{display:block}
@media(max-width:960px){.devicewrap{gap:38px}.deviceinfo{max-width:560px;text-align:center}.deviceinfo ul{display:inline-block;text-align:left}.dhint{margin-left:auto;margin-right:auto}}
@media(max-width:480px){.device{width:min(376px,calc(100vw - 44px))}.deviceinfo h3{font-size:25px}.deps{grid-template-columns:repeat(5,1fr)}}
.tphead{display:flex;align-items:center;gap:10px;padding:10px 14px;background:var(--panel);font-size:13.5px}
.tphead b{flex:1}
.tphead button{background:#1c1c29;border:1px solid var(--border);color:var(--muted);border-radius:8px;padding:5px 12px;font-size:12.5px;cursor:pointer}
.tphead button:hover{color:#fff;border-color:var(--acc)}
.steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:18px}
.step{background:var(--panel);border:1px solid var(--border);border-radius:16px;padding:24px;min-width:0;transition:.2s}
.step:hover{transform:translateY(-4px);border-color:var(--acc)}
.step .num{display:inline-flex;width:30px;height:30px;border-radius:50%;background:linear-gradient(135deg,var(--acc),var(--acc2));color:#fff;font-weight:700;align-items:center;justify-content:center;font-size:14px;margin-bottom:12px}
.step h3{font-size:17px;margin-bottom:10px}
pre{background:#0a0a12;border:1px solid var(--border);border-radius:10px;padding:14px 16px;overflow-x:auto;font-size:13px;line-height:1.6;margin:10px 0;max-width:100%;white-space:pre-wrap;word-break:break-word;overflow-wrap:anywhere}
code{font-family:ui-monospace,Menlo,Consolas,monospace}
pre code{color:#c9d4f5}
.dim{color:var(--muted)}
.ok{color:var(--ok)}
.eps{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px}
.ep{display:flex;align-items:center;gap:10px;background:var(--panel);border:1px solid var(--border);border-radius:10px;padding:11px 14px;font-size:13.5px;overflow:hidden;min-width:0;max-width:100%;transition:.15s}
.ep:hover{border-color:var(--acc);transform:translateY(-2px)}
.m{background:#0f2e1f;color:var(--ok);font-weight:700;font-size:11px;border-radius:5px;padding:2px 8px;font-family:ui-monospace,Menlo,monospace;flex-shrink:0}
.ep code{color:var(--text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.qs{background:linear-gradient(180deg,var(--bg2),var(--bg));border-top:1px solid var(--border);border-bottom:1px solid var(--border)}
.qsbox{max-width:820px;margin:0 auto;position:relative}
.qsbox pre{font-size:14.5px;padding:22px 24px}
.qsc{position:relative}
.qsc .copy{position:absolute;top:12px;right:12px;opacity:0;transition:.15s}
.qsc:hover .copy{opacity:1}
.qsc pre{padding-right:90px}
@media(hover:none){.qsc .copy{opacity:1}}
.ctaband{text-align:center;background:radial-gradient(closest-side,rgba(108,140,255,.14),transparent);padding:90px 0}
.ctaband h2{margin-bottom:14px}
.ctaband .herobtns{margin-top:28px}
footer{border-top:1px solid var(--border);padding:36px 0;color:var(--muted);font-size:14px}
.foot{display:flex;justify-content:space-between;gap:18px;flex-wrap:wrap;align-items:center}
.footlinks{display:flex;gap:20px}
.reveal{opacity:0;transform:translateY(26px);transition:opacity .7s ease,transform .7s ease}
.reveal.in{opacity:1;transform:none}
@media(max-width:900px){.phonegrid{grid-template-columns:1fr;gap:20px}.phonegrid .txt h2,.phonegrid .lead{text-align:center}.plist{max-width:420px;margin:0 auto}.phonezone{padding:10px 0 30px}}
@media(max-width:760px){.navlinks{display:none}.hero{padding-top:116px}section{padding:56px 0}.navcta .btn-s{display:none}.navin{padding:12px 16px;gap:12px}.logo{font-size:16px}.logo svg{width:26px;height:26px}.navcta{margin-left:auto}.navcta .btn-p{padding:9px 16px;font-size:13.5px}.badge{font-size:12.5px;padding:6px 13px}.basechip{font-size:12.5px;padding:9px 10px 9px 14px;gap:8px}.stats{grid-template-columns:repeat(2,1fr);gap:10px;margin-top:40px}.stat{padding:16px 10px}.stat .n{font-size:24px}.herobtns .btn{width:100%;max-width:320px}.qsbox pre{font-size:12.5px;padding:16px 14px}.wrap{padding:0 16px}.ctaband{padding:64px 0}footer .foot{flex-direction:column;text-align:center}.orb{display:none}.tryform{flex-direction:column}.tryform input{padding:8px 12px}.tryform button{width:100%}.qsbox pre{padding-right:16px}.qsc .copy{position:static;opacity:1;margin-top:8px}.tgrid{grid-template-columns:repeat(auto-fill,minmax(105px,1fr))}}
@media(max-width:420px){.phone{width:240px;height:480px}.stat .n{font-size:22px}h1{font-size:34px}}
</style>
</head>
<body>
<nav>
<div class="navin">
<a class="logo" href="/">
<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="4" fill="url(#g)"/><path d="M10 8.5v7l5.5-3.5L10 8.5z" fill="#fff"/><defs><linearGradient id="g" x1="3" y1="3" x2="21" y2="21"><stop stop-color="#6c8cff"/><stop offset="1" stop-color="#a78bfa"/></linearGradient></defs></svg>
ChitroBox
</a>
<div class="navlinks">
<a href="#features">Features</a>
<a href="#app">The App</a>
<a href="#try">Try it live</a>
<a href="#endpoints">Endpoints</a>
<a href="#quickstart">Quickstart</a>
<a href="/docs">Docs</a>
</div>
<div class="navcta">
<a class="btn btn-s" href="/api">API Index</a>
<a class="btn btn-p" href="/docs">Read the Docs</a>
</div>
</div>
</nav>
<header class="hero">
<div class="orb orb1"></div>
<div class="orb orb2"></div>
<div class="wrap">
<div class="badge"><span class="dot"></span>Live now — <b>open API</b>, no keys required</div>
<h1>Your own<br><span class="grad">MovieBox API.</span></h1>
<p class="sub">Search, stream and download movies and series through one clean API — no keys, no signup, streaming up to <b>1080p</b> with subtitles in <b>14+ languages</b>.</p>
<div class="herobtns">
<a class="btn btn-p" href="#try">Try It Live</a>
<a class="btn btn-s" href="/docs">Read the Docs</a>
</div>
<div class="basechip"><code id="baseurl">${origin}</code><button class="copy" id="copyBase">Copy</button></div>
<div class="stats">
<div class="stat reveal"><div class="n" data-count="20">0</div><div class="l">Endpoints</div></div>
<div class="stat reveal"><div class="n"><span data-count="1080">0</span>p</div><div class="l">Max resolution</div></div>
<div class="stat reveal"><div class="n"><span data-count="14">0</span>+</div><div class="l">Subtitle languages</div></div>
<div class="stat reveal"><div class="n" data-count="0">0</div><div class="l">API keys needed</div></div>
<div class="stat reveal"><div class="n"><span data-count="100">0</span>%</div><div class="l">Open access</div></div>
</div>
</div>
</header>
<section id="features">
<div class="wrap">
<h2 class="reveal">Everything you need. Nothing you don't.</h2>
<p class="lead reveal">A complete media API surface with the defaults set the way you actually want them.</p>
<div class="grid">
<div class="card reveal"><div class="ic"><svg viewBox="0 0 24 24"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><rect x="4" y="19" width="16" height="2" rx="1"/></svg></div><h3>Maximum Resolution</h3><p>Every stream endpoint defaults to <code>resolution=best</code> — the highest quality available, up to 1080p, selected automatically.</p></div>
<div class="card reveal"><div class="ic"><svg viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg></div><h3>Complete URL Masking</h3><p>Every stream, subtitle and image is served through clean URLs on your own domain. Source links never appear in any response.</p></div>
<div class="card reveal"><div class="ic"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M7 14h4M13 14h4M7 10h10"/></svg></div><h3>Subtitles Everywhere</h3><p>12 to 14 tracks per title — Bengali always included — with instant SRT to WebVTT conversion for any player.</p></div>
<div class="card reveal"><div class="ic"><svg viewBox="0 0 24 24"><path d="m8 3 4 4-4 4"/><path d="m16 21-4-4 4-4"/><path d="M4 11h6a4 4 0 0 1 4 4v0"/><path d="M20 13h-6a4 4 0 0 1-4-4v0"/></svg></div><h3>One-Call Watch API</h3><p><code>/api/watch?q=avatar</code> returns search, detail, seasons, streams and subtitles in a single response. Ship features faster.</p></div>
<div class="card reveal"><div class="ic"><svg viewBox="0 0 24 24"><rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/></svg></div><h3>Built-In Player</h3><p>A full masked player page is included — quality switching, subtitle tracks and download, ready to embed in any app.</p></div>
<div class="card reveal"><div class="ic"><svg viewBox="0 0 24 24"><path d="M12 3 4 7v5c0 5 3.4 8.4 8 9 4.6-.6 8-4 8-9V7l-8-4z"/><path d="m9 12 2 2 4-4"/></svg></div><h3>No Setup at All</h3><p>No keys, no authentication, no signup — call any endpoint directly and get clean, predictable JSON back.</p></div>
</div>
</div>
</section>
<section id="app" class="phoneband">
<div class="wrap">
<div class="phonegrid">
<div class="txt">
<h2 class="reveal">Your app, in your pocket.</h2>
<p class="lead reveal">One API call gives you a complete streaming experience — search, browse, play at the highest quality, with subtitles. Here's what a client app built on ChitroBox looks like.</p>
<ul class="plist reveal">
<li><svg viewBox="0 0 24 24"><path d="m5 13 4 4L19 7"/></svg><span><b>Instant search</b> with suggestions — results arrive with clean metadata and masked artwork.</span></li>
<li><svg viewBox="0 0 24 24"><path d="m5 13 4 4L19 7"/></svg><span><b>Highest quality first</b> — 1080p streams selected automatically, with a quality switcher.</span></li>
<li><svg viewBox="0 0 24 24"><path d="m5 13 4 4L19 7"/></svg><span><b>Subtitles in one tap</b> — 14+ languages including Bengali, delivered as WebVTT.</span></li>
<li><svg viewBox="0 0 24 24"><path d="m5 13 4 4L19 7"/></svg><span><b>Nothing exposed</b> — apps only ever call clean API endpoints; every link stays masked.</span></li>
</ul>
</div>
<div class="phonezone reveal">
<div class="phoneglow"></div>
<div class="phone">
<div class="notch"></div>
<div class="screen">
<div class="sbar"><span>9:41</span><span>ChitroBox</span></div>
<div class="appbar"><div class="applogo"><svg viewBox="0 0 24 24" fill="none"><path d="M10 8.5v7l5.5-3.5L10 8.5z" fill="#fff"/></svg></div><span class="appname">ChitroBox</span></div>
<div class="search"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#9a9ab0" stroke-width="2.4"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg><span class="typed">avatar</span></div>
<div class="rtitle">Trending now</div>
<div class="rrow">
<div class="rcard"><div class="rimg"></div><div class="rname">Avatar</div><div class="rrat">⭐ 7.9</div></div>
<div class="rcard"><div class="rimg" style="background:linear-gradient(135deg,#3d2f5e,#5e2f46)"></div><div class="rname">Ironheart</div><div class="rrat">⭐ 4.5</div></div>
<div class="rcard"><div class="rimg" style="background:linear-gradient(135deg,#2f4a3d,#23505e)"></div><div class="rname">Moon Knight</div><div class="rrat">⭐ 7.3</div></div>
</div>
<div class="rtitle">Continue watching</div>
<div class="player">
<div class="pimg">
<div class="playbtn"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></div>
<div class="cc">I was lying in the VA hospital…</div>
</div>
<div class="pbar"><div class="pfill"></div></div>
<div class="pmeta"><b>Avatar · 1080p</b><div class="eq"><i></i><i></i><i></i><i></i></div></div>
</div>
<div class="ptabs"><i class="on"></i><i></i><i></i><i></i></div>
</div>
</div>
</div>
</div>
</div>
</section>
<section id="try" class="tryband">
<div class="wrap">
<h2 class="reveal">The live trial — a whole app inside a phone</h2>
<p class="lead reveal">This is not a video or a mockup. The device below is a real, working app running on the live API — search, open any title, choose a season and episode and stream it. Everything works, right here.</p>
<div class="devicewrap">
<div class="deviceinfo reveal">
<h3>One phone.<br>The entire platform.</h3>
<ul>
<li>Search the full catalogue in seconds</li>
<li>Open any movie or series page</li>
<li>Pick seasons and episodes</li>
<li>Stream live in up to 1080p</li>
<li>Switch subtitles in 14+ languages</li>
<li>Download with one tap</li>
</ul>
<button class="btn btn-p" id="expandBtn">&#x2922;&nbsp; Use it full screen</button>
<p class="dhint">Everything inside the device is live — real requests, real playback. Tap the notch to expand the phone over the whole screen.</p>
</div>
<div class="device" id="device" title="Tap the notch to open full screen">
<div class="dscreen">
<div class="dstatus"><span id="dclock">9:41</span><span class="si"><svg width="17" height="11" viewBox="0 0 17 11" fill="#dfe3ff"><rect x="0" y="7" width="3" height="4" rx="1"/><rect x="4.5" y="4.5" width="3" height="6.5" rx="1"/><rect x="9" y="2" width="3" height="9" rx="1"/><rect x="13.5" y="0" width="3" height="11" rx="1"/></svg><svg width="25" height="12" viewBox="0 0 25 12"><rect x="0" y="0" width="21" height="12" rx="3.5" fill="none" stroke="#dfe3ff" stroke-opacity="0.5"/><rect x="2" y="2" width="13" height="8" rx="2" fill="#dfe3ff"/><rect x="22" y="3.5" width="2.5" height="5" rx="1" fill="#dfe3ff" fill-opacity="0.6"/></svg></span></div>
<div class="dappbar"><button id="dback" class="dback">&#8249;</button><div class="dbarlogo" id="dbartitle">ChitroBox</div><span class="dlive"><i></i>LIVE</span></div>
<div class="dbody" id="dbody"></div>
<div class="dtabs"><button id="tabHome" class="on"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/></svg><span>Home</span></button><button id="tabSearch"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span>Search</span></button></div>
<div class="dhomebar"></div>
<div class="dplayer" id="dplayer">
<div class="dphead"><button id="dbackp">&#8249; Back</button><b id="dptitle">Player</b></div>
<video id="dframe" controls playsinline style="width:100%;min-height:0;flex:1;background:#000"></video><small id="dnotice" role="status"></small>
</div>
</div>
<div class="disland" id="disland"></div>
<div class="db db1"></div><div class="db db2"></div><div class="db db3"></div>
</div>
</div>
</div>
</section>
<div class="doverlay" id="doverlay"><button id="dvclose">&#10005; Close</button></div>
<section id="how">
<div class="wrap">
<h2 class="reveal">From search to playback in three calls</h2>
<p class="lead reveal">No SDKs, no keys, no setup. Just plain HTTP.</p>
<div class="steps">
<div class="step reveal"><div class="num">1</div><h3>Search</h3>
<pre><code>curl "${origin}/api/search?q=avatar"</code></pre>
<p class="dim">Get clean results with ids, ratings and masked posters.</p></div>
<div class="step reveal"><div class="num">2</div><h3>Pick a stream</h3>
<pre><code>curl "${origin}/api/streams/&lt;id&gt;?season=0&amp;episode=0"</code></pre>
<p class="dim">Every quality from 360p to 1080p, plus <code>maxResolution</code> and <code>bestStream</code>.</p></div>
<div class="step reveal"><div class="num">3</div><h3>Play</h3>
<pre><code>&lt;iframe src="${origin}/api/player/&lt;id&gt;"&gt;</code></pre>
<p class="dim">The built-in player opens with the highest quality already selected.</p></div>
</div>
</div>
</section>
<section id="endpoints">
<div class="wrap">
<h2 class="reveal">20 endpoints, one base URL</h2>
<p class="lead reveal">The complete surface — documented in detail in the <a href="/docs">developer docs</a>.</p>
<div class="eps">
<a class="ep reveal" href="/docs#/search"><span class="m">GET</span><code>/api/search</code></a>
<a class="ep reveal" href="/docs#/search"><span class="m">GET</span><code>/api/suggest</code></a>
<a class="ep reveal" href="/docs#/discovery"><span class="m">GET</span><code>/api/trending</code></a>
<a class="ep reveal" href="/docs#/discovery"><span class="m">GET</span><code>/api/home</code></a>
<a class="ep reveal" href="/docs#/discovery"><span class="m">GET</span><code>/api/browse</code></a>
<a class="ep reveal" href="/docs#/discovery"><span class="m">GET</span><code>/api/ranking</code></a>
<a class="ep reveal" href="/docs#/titles"><span class="m">GET</span><code>/api/title/:id</code></a>
<a class="ep reveal" href="/docs#/titles"><span class="m">GET</span><code>/api/seasons/:id</code></a>
<a class="ep reveal" href="/docs#/titles"><span class="m">GET</span><code>/api/related/:id</code></a>
<a class="ep reveal" href="/docs#/titles"><span class="m">GET</span><code>/api/staff/:id</code></a>
<a class="ep reveal" href="/docs#/titles"><span class="m">GET</span><code>/api/staff/:id/works</code></a>
<a class="ep reveal" href="/docs#/streams"><span class="m">GET</span><code>/api/streams/:id</code></a>
<a class="ep reveal" href="/docs#/streams"><span class="m">GET</span><code>/api/player/:id</code></a>
<a class="ep reveal" href="/docs#/streams"><span class="m">GET</span><code>/api/play/:id</code></a>
<a class="ep reveal" href="/docs#/streams"><span class="m">GET</span><code>/api/download/:id</code></a>
<a class="ep reveal" href="/docs#/streams"><span class="m">GET</span><code>/api/watch</code></a>
<a class="ep reveal" href="/docs#/subtitles"><span class="m">GET</span><code>/api/subtitles/:id</code></a>
<a class="ep reveal" href="/docs#/subtitles"><span class="m">GET</span><code>/api/subtitle</code></a>
<a class="ep reveal" href="/docs#/images"><span class="m">GET</span><code>/api/image</code></a>
<a class="ep reveal" href="/docs#/discovery"><span class="m">GET</span><code>/api/health</code></a>
</div>
</div>
</section>
<section id="quickstart" class="qs">
<div class="wrap">
<h2 class="reveal">Quickstart</h2>
<p class="lead reveal">One request, everything you need:</p>
<div class="qsbox reveal">
<div class="qsc">
<pre><code id="qsCode">curl "${origin}/api/watch?q=ironheart&amp;season=1&amp;episode=1"</code></pre>
<button class="copy" id="copyQs">Copy</button>
</div>
<div class="qsc">
<pre><code>{
  <span class="ok">"ok"</span>: true,
  "data": {
    "title": { "title": "Ironheart", "type": "series", "imdbRating": 4.5 },
    "picked": { "season": 1, "episode": 1 },
    "maxResolution": 1080,
    "bestStream": { "resolution": "1080", "url": "…/api/player/…&amp;resolution=1080" },
    "subtitles": [ { "language": "bn", "languageName": "Bengali" } ],
    "playUrl": "…/api/player/…?season=1&amp;episode=1&amp;resolution=1080"
  }
}</code></pre>
<button class="copy" id="copyResp">Copy</button>
</div>
</div>
</div>
</section>
<div class="ctaband">
<div class="wrap">
<h2 class="reveal">Ready to build?</h2>
<p class="lead reveal">The API is live right now. Explore it, read the docs, or make your first request in seconds.</p>
<div class="herobtns reveal">
<a class="btn btn-p" href="/docs">Read the Docs</a>
<a class="btn btn-s" href="#try">Try It Live</a>
<a class="btn btn-s" href="/docs#/discovery">API Reference</a>
</div>
</div>
</div>
<footer>
<div class="wrap foot">
<div><b style="color:var(--text)">ChitroBox</b> — your own MovieBox API. Fast. Open. Fully masked.</div>
<div class="footlinks">
<a href="/">Home</a>
<a href="/docs">Docs</a>
<a href="/api">API Index</a>
<a href="/api/health">Status</a>
</div>
</div>
</footer>
<script>
function cp(btn,text){const done=()=>{const o=btn.textContent;btn.textContent="Copied!";btn.classList.add("done");setTimeout(()=>{btn.textContent=o;btn.classList.remove("done")},1600)};try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(done).catch(()=>{fallback(text);done()})}else{fallback(text);done()}}catch(e){fallback(text);done()}}
function fallback(text){const t=document.createElement("textarea");t.value=text;t.style.position="fixed";t.style.opacity="0";document.body.appendChild(t);t.select();try{document.execCommand("copy")}catch(e){}document.body.removeChild(t)}
document.getElementById("copyBase").onclick=function(){cp(this,document.getElementById("baseurl").textContent)};
document.getElementById("copyQs").onclick=function(){cp(this,document.getElementById("qsCode").textContent)};
document.getElementById("copyResp").onclick=function(){cp(this,this.closest(".qsc").querySelector("pre code").innerText)};
const io=new IntersectionObserver((es)=>{for(const e of es){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}},{threshold:.12});
for(const el of document.querySelectorAll(".reveal"))io.observe(el);
const cio=new IntersectionObserver((es)=>{for(const e of es){if(!e.isIntersecting)continue;const el=e.target;const target=Number(el.dataset.count||0);const t0=performance.now();const tick=(t)=>{const p=Math.min(1,(t-t0)/1200);el.textContent=String(Math.round(target*(1-Math.pow(1-p,3))));if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick);cio.unobserve(el)}},{threshold:.4});
for(const el of document.querySelectorAll("[data-count]"))cio.observe(el);
const $=(x)=>document.getElementById(x);
async function tapi(path){const r=await fetch(path);const j=await r.json();if(!j.ok)throw new Error(j.error&&j.error.message?j.error.message:"request failed");return j.data}
const D={screen:"home",tab:"home",detail:null,season:0,ep:0,expanded:false};
const dbody=$("dbody"),dplayer=$("dplayer"),dframe=$("dframe");
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\\"":"&quot;"}[c]))}
function spinner(){return '<div class="dspin"><div></div></div>'}
function dbackShow(show,title){$("dback").style.display=show?"flex":"none";$("dbartitle").textContent=title}
function setTab(t){D.tab=t;$("tabHome").classList.toggle("on",t==="home");$("tabSearch").classList.toggle("on",t==="search")}
function dcard(it){return '<div class="dcard" data-id="'+esc(it.id)+'"><div class="dimg">'+(it.poster?'<img loading="lazy" src="'+esc(it.poster)+'">':'')+'</div><div class="dct">'+esc(it.title)+'</div><div class="dcs">'+(it.imdbRating?"&#9733; "+esc(it.imdbRating):esc(it.type||""))+'</div></div>'}
function switchTo(t){if(t==="home")renderHome();else renderSearch()}
async function renderHome(){D.screen="home";setTab("home");dbackShow(false,"ChitroBox");dbody.innerHTML=spinner();dbody.scrollTop=0;
try{const t=await tapi("/api/trending?per_page=14");
let h="";
if(t.hotSearches&&t.hotSearches.length)h+='<div class="dchips">'+t.hotSearches.slice(0,8).map(q=>'<button class="dchip" data-q="'+esc(q)+'">'+esc(q)+'</button>').join("")+'</div>';
for(const c of (t.categories||[])){if(!c.items||!c.items.length)continue;h+='<div class="drowt">'+esc(c.name)+'</div><div class="drow">'+c.items.map(dcard).join("")+'</div>'}
try{const hm=await tapi("/api/home");const secs=(hm.sections||[]).filter(s=>s.items&&s.items.length);const names=["Trending Now","Popular Right Now","New & Noteworthy","Worth Watching"];secs.slice(0,4).forEach((s,i)=>{h+='<div class="drowt">'+names[i]+'</div><div class="drow">'+s.items.slice(0,14).map(dcard).join("")+'</div>'})}catch(e2){}
dbody.innerHTML=h||'<div class="dmsg">Nothing to show right now.</div>';
}catch(e){dbody.innerHTML='<div class="dmsg err">'+esc(e.message)+'</div>'}}
function renderSearch(){D.screen="search";setTab("search");dbackShow(false,"Search");dbody.scrollTop=0;
dbody.innerHTML='<div class="dsearch"><input id="dq" placeholder="Search movies & series…" autocomplete="off"><button id="dgo">Go</button></div><div class="dchips" id="dchips2"></div><div id="dres"></div>';
tapi("/api/trending?per_page=1").then(t=>{const c=$("dchips2");if(c&&t.hotSearches)c.innerHTML=t.hotSearches.slice(0,8).map(q=>'<button class="dchip" data-q="'+esc(q)+'">'+esc(q)+'</button>').join("")}).catch(()=>{});
$("dgo").onclick=()=>{const q=$("dq").value.trim();if(q)runSearch(q)};
$("dq").onkeydown=e=>{if(e.key==="Enter"){const q=$("dq").value.trim();if(q)runSearch(q)}}}
async function runSearch(q){const r=$("dres");if(!r)return;r.innerHTML=spinner();
try{const d=await tapi("/api/search?q="+encodeURIComponent(q)+"&per_page=18");
if(!d.items.length){r.innerHTML='<div class="dmsg">No results for "'+esc(q)+'"</div>';return}
r.innerHTML='<div class="drowt">'+d.items.length+' results for "'+esc(q)+'"</div><div class="dgrid">'+d.items.map(dcard).join("")+'</div>';
}catch(e){r.innerHTML='<div class="dmsg err">'+esc(e.message)+'</div>'}}
async function renderDetail(id){D.screen="detail";dbackShow(true,"Details");dbody.innerHTML=spinner();dbody.scrollTop=0;
try{const d=await tapi("/api/title/"+encodeURIComponent(id));
const t=d.title||{};let seasons=(d.seasons&&d.seasons.length?d.seasons:(t.seasons||[]));const stars=d.stars||[];
const isSeries=seasons.length>0&&seasons[0].season>0;
if(!isSeries)seasons=[];
D.detail={id:t.id||id,title:t.title||"",seasons:seasons,isSeries:isSeries};
D.season=isSeries?seasons[0].season:0;D.ep=isSeries&&seasons[0].episodes.length?seasons[0].episodes[0]:0;
let h='<div class="dhero">'+(t.poster?'<img src="'+esc(t.poster)+'">':'')+'<div class="dgrad"></div><div class="dhtitle">'+esc(t.title)+'</div></div>';
h+='<div class="dmeta">'+[t.releaseDate?esc(String(t.releaseDate).slice(0,4)):"",t.type?esc(t.type):"",t.imdbRating?"&#9733; "+esc(t.imdbRating):"",t.country?esc(t.country):""].filter(Boolean).join(" · ")+'</div>';
if(t.genre&&t.genre.length)h+='<div class="dchips static">'+t.genre.map(g=>'<span class="dchip">'+esc(g)+'</span>').join("")+'</div>';
if(t.description)h+='<p class="ddesc">'+esc(t.description)+'</p>';
if(seasons.length){const s0=seasons[0];
h+='<div class="drowt">Season</div><div class="dchips" id="dseasonpills">'+seasons.map(s=>'<button class="dchip'+(s.season===D.season?" on":"")+'" data-season="'+s.season+'">Season '+s.season+'</button>').join("")+'</div>';
h+='<div class="drowt">Episode</div><div class="deps" id="deps">'+s0.episodes.map(e2=>'<button class="dep'+(e2===D.ep?" on":"")+'" data-ep="'+e2+'">'+e2+'</button>').join("")+'</div>'}
h+='<div class="dbtns"><button class="dplay" id="dplay">&#9654; '+(isSeries?("Play S"+D.season+" E"+D.ep):"Play now")+'</button><button class="ddl" id="ddl">&#11015; Download</button></div>';
if(stars.length)h+='<div class="drowt">Cast</div><div class="drow">'+stars.slice(0,10).map(s=>'<div class="dstar">'+(s.photo?'<img loading="lazy" src="'+esc(s.photo)+'">':'<div class="dph"></div>')+'<div class="dsn">'+esc(s.name)+'</div><div class="dsc">'+esc(s.character||"")+'</div></div>').join("")+'</div>';
h+='<div class="dnote">Streaming runs through the built-in masked player — quality switching, subtitles and download included.</div>';
dbody.innerHTML=h;dbody.scrollTop=0;
$("dplay").onclick=()=>openPlayer(D.detail.id,D.season,D.ep,D.detail.title,false);
$("ddl").onclick=()=>openPlayer(D.detail.id,D.season,D.ep,D.detail.title,true);
}catch(e){dbody.innerHTML='<div class="dmsg err">'+esc(e.message)+'</div>'}}
function updatePlayLabel(){const b=$("dplay");if(b&&D.detail&&D.detail.isSeries)b.innerHTML="&#9654; Play S"+D.season+" E"+D.ep}
dbody.addEventListener("click",e=>{
const q=e.target.closest("[data-q]");if(q){const qq=q.dataset.q;renderSearch();setTimeout(()=>{const inp=$("dq");if(inp){inp.value=qq;runSearch(qq)}},40);return}
const c=e.target.closest("[data-id]");if(c){renderDetail(c.dataset.id);return}
const sp=e.target.closest("[data-season]");if(sp&&D.detail){D.season=Number(sp.dataset.season);const s=D.detail.seasons.find(x=>x.season===D.season)||D.detail.seasons[0];D.ep=s.episodes[0];document.querySelectorAll("#dseasonpills .dchip").forEach(b=>b.classList.toggle("on",Number(b.dataset.season)===D.season));const ec=$("deps");if(ec)ec.innerHTML=s.episodes.map(ep=>'<button class="dep'+(ep===D.ep?" on":"")+'" data-ep="'+ep+'">'+ep+'</button>').join("");updatePlayLabel();return}
const ep=e.target.closest("[data-ep]");if(ep){D.ep=Number(ep.dataset.ep);document.querySelectorAll("#deps .dep").forEach(b=>b.classList.toggle("on",Number(b.dataset.ep)===D.ep));updatePlayLabel();return}
});
function openPlayer(id,s,e2,title,dl){if(dl){window.location.assign("/api/download/"+encodeURIComponent(id)+"?season="+s+"&episode="+e2+"&resolution=best");return}D.screen="player";dplayer.style.display="flex";$("dptitle").textContent=title||"Player";$("dnotice").textContent="";dframe.src="/api/view/"+encodeURIComponent(id)+"?season="+s+"&episode="+e2+"&resolution=best";dframe.play().catch(()=>{})}
dframe.onerror=()=>{if(dframe.hasAttribute("src"))$("dnotice").textContent="Video unavailable for this title or episode."};
$("dbackp").onclick=()=>{dframe.pause();dframe.removeAttribute("src");dframe.load();dplayer.style.display="none";D.screen="detail"};
$("dback").onclick=()=>{if(D.screen==="detail"){switchTo(D.tab)}};
$("tabHome").onclick=()=>switchTo("home");
$("tabSearch").onclick=()=>switchTo("search");
function tickClock(){const el=$("dclock");if(el){const n=new Date();el.textContent=((n.getHours()%12)||12)+":"+String(n.getMinutes()).padStart(2,"0")}}
tickClock();setInterval(tickClock,15000);
const dev=$("device"),ov=$("doverlay");
function devScale(){const w=dev.offsetWidth,h=dev.offsetHeight;const s=Math.min((window.innerHeight*0.92)/h,(window.innerWidth*0.94)/w);dev.style.setProperty("--dscale",s)}
function expand(on){D.expanded=on;document.body.classList.toggle("devopen",on);if(on)devScale();else dev.style.removeProperty("--dscale")}
$("expandBtn").onclick=()=>expand(true);
ov.onclick=e=>{if(e.target===ov)expand(false)};
$("dvclose").onclick=()=>expand(false);
$("disland").onclick=()=>expand(!D.expanded);
window.addEventListener("resize",()=>{if(D.expanded)devScale()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&D.expanded)expand(false)});
renderHome();
</script>
</body>
</html>`;
}
