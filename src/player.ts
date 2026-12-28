export interface EncryptedStream {
  resolution: string;
  resolutionNum: number;
  format: string;
  b: string;
  k: string;
}

export function encryptUrl(url: string): { b: string; k: string } {
  const keyLen = 12;
  const keyBytes = new Uint8Array(keyLen);
  crypto.getRandomValues(keyBytes);
  let k = "";
  for (const byte of keyBytes) k += String.fromCharCode(65 + (byte % 26));
  let xored = "";
  for (let i = 0; i < url.length; i++) {
    xored += String.fromCharCode(url.charCodeAt(i) ^ k.charCodeAt(i % k.length));
  }
  return { b: btoa(xored), k };
}

export function playerPage(origin: string, data: {
  id: string;
  season: number;
  episode: number;
  resolution: string;
  title: string;
  poster: string | null;
  maxResolution: number | null;
  streams: EncryptedStream[];
  autoDownload: boolean;
}): string {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ChitroBox Player</title>
<style>
:root{--bg:#08080d;--panel:#13131d;--border:#23232f;--text:#f2f2f7;--muted:#9a9ab0;--acc:#6c8cff;--acc2:#a78bfa}
*{box-sizing:border-box;margin:0;padding:0}
body{background:var(--bg);color:var(--text);font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;min-height:100vh;display:flex;flex-direction:column;align-items:center;padding:18px 14px 40px}
.bar{width:100%;max-width:980px;display:flex;align-items:center;gap:12px;margin-bottom:14px}
.logo{display:flex;align-items:center;gap:9px;font-weight:800;font-size:16px;color:var(--text);text-decoration:none}
.logo svg{width:26px;height:26px}
.spacer{flex:1}
.pill{background:var(--panel);border:1px solid var(--border);border-radius:999px;padding:5px 14px;font-size:12.5px;color:var(--muted)}
.stage{width:100%;max-width:980px;background:#000;border:1px solid var(--border);border-radius:16px;overflow:hidden;position:relative;box-shadow:0 30px 80px rgba(0,0,0,.5)}
video{width:100%;aspect-ratio:16/9;display:block;background:#000}
.spinner{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:#000;color:var(--muted);font-size:14px;z-index:3;pointer-events:none}
.spinner.hide{display:none}
.ring{width:44px;height:44px;border-radius:50%;border:3px solid #23232f;border-top-color:var(--acc);animation:spin 1s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.pulse{animation:pulse 1.6s ease-in-out infinite}
@keyframes pulse{0%,100%{opacity:.55}50%{opacity:1}}
.bigplay{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:rgba(0,0,0,.45);z-index:4;cursor:pointer;border:0;color:#fff}
.bigplay.show{display:flex}
.bigplay .circ{width:84px;height:84px;border-radius:50%;background:linear-gradient(135deg,var(--acc),var(--acc2));display:flex;align-items:center;justify-content:center;box-shadow:0 14px 44px rgba(108,140,255,.5);transition:transform .15s}
.bigplay:hover .circ{transform:scale(1.08)}
.bigplay .circ svg{width:34px;height:34px;margin-left:5px}
.bigplay .lbl{font-size:14.5px;font-weight:600;text-shadow:0 2px 10px rgba(0,0,0,.8)}
.meta{width:100%;max-width:980px;display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-top:16px}
h1{font-size:20px;font-weight:700;flex:1;min-width:200px}
select,button{padding:10px 16px;border-radius:10px;border:1px solid var(--border);background:var(--panel);color:var(--text);font-size:14px;cursor:pointer;outline:none}
select:hover,button:hover{border-color:var(--acc)}
button.primary{background:linear-gradient(135deg,var(--acc),var(--acc2));border:0;font-weight:600;color:#fff}
.msg{width:100%;max-width:980px;color:var(--muted);font-size:13.5px;margin-top:12px;min-height:20px}
.msg.err{color:#ff6b6b}
.foot{width:100%;max-width:980px;color:var(--muted);font-size:12.5px;margin-top:26px;text-align:center}
.foot a{color:var(--acc)}
</style>
</head>
<body>
<div class="bar">
<a class="logo" href="/">
<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="4" fill="#6c8cff"/><path d="M10 8.5v7l5.5-3.5L10 8.5z" fill="#fff"/></svg>
ChitroBox Player
</a>
<div class="spacer"></div>
<div class="pill" id="qinfo"></div>
</div>
<div class="stage">
<video id="v" controls referrerpolicy="no-referrer" playsinline preload="auto"></video>
<div class="spinner" id="spin"><div class="ring"></div><div class="pulse">Preparing your stream…</div></div>
<button class="bigplay" id="bigplay" aria-label="Play"><span class="circ"><svg viewBox="0 0 24 24" fill="#fff"><path d="M8 5.5v13l11-6.5z"/></svg></span><span class="lbl">Tap to play</span></button>
</div>
<div class="meta">
<h1 id="title"></h1>
<select id="res"></select>
<select id="sub"><option value="">Subtitles: off</option></select>
<button id="dl" class="primary">Download</button>
</div>
<div class="msg" id="msg"></div>
<div class="foot">Served through the ChitroBox API — clean endpoints only · <a href="/docs">Docs</a></div>
<script>
const ORIGIN=${JSON.stringify(origin)};
const DATA=${JSON.stringify({
    id: data.id, season: data.season, episode: data.episode, resolution: data.resolution,
    title: data.title, poster: data.poster, maxResolution: data.maxResolution,
    streams: data.streams, autoDownload: data.autoDownload,
  })};
const $=(x)=>document.getElementById(x);
function dec(blob,key){const raw=atob(blob);let out="";for(let i=0;i<raw.length;i++){out+=String.fromCharCode(raw.charCodeAt(i)^key.charCodeAt(i%key.length))}return out}
let STREAM=null;
let tried=[];
const v=$("v");
const spin=$("spin");
const big=$("bigplay");
$("title").textContent=DATA.title;
$("qinfo").textContent=DATA.maxResolution?("best available: "+DATA.maxResolution+"p"):"masked playback";
if(DATA.poster)v.poster=DATA.poster;
function ordered(){
return DATA.streams.slice().sort((a,b)=>(b.resolutionNum-a.resolutionNum)||(a.format==="MP4"?-1:1));
}
function resolveStream(want){
const all=DATA.streams.slice();
if(!all.length)return null;
const w=(want||"best").replace(/p$/i,"");
if(w!=="best"){const ex=all.find(s=>s.resolution===w);if(ex)return ex}
return ordered()[0];
}
function hideOverlays(){spin.classList.add("hide")}
function showBig(){spin.classList.add("hide");big.classList.add("show")}
function hideBig(){big.classList.remove("show")}
function tryPlay(){
const p=v.play();
if(p&&p.then){p.then(()=>{hideOverlays();hideBig()}).catch(()=>{showBig()})}
else{setTimeout(()=>{if(v.paused)showBig();else{hideOverlays();hideBig()}},400)}
}
function loadStream(s){
if(!s)return;
STREAM=s;
spin.classList.remove("hide");
hideBig();
v.src=dec(s.b,s.k);
tryPlay();
}
function fallbackNext(){
const all=ordered();
const next=all.find(s=>tried.indexOf(s)<0);
if(next){tried.push(next);loadStream(next);return true}
return false;
}
const resSel=$("res");
resSel.innerHTML="";
const o0=document.createElement("option");o0.value="best";o0.textContent="Quality: best";resSel.appendChild(o0);
for(const s of DATA.streams){if(s.resolution.indexOf(",")>=0)continue;const o=document.createElement("option");o.value=s.resolution;o.textContent="Quality: "+s.resolution+"p";resSel.appendChild(o)}
resSel.value=DATA.resolution;
const first=resolveStream(DATA.resolution);
if(first){tried.push(first);loadStream(first)}else{hideOverlays();$("msg").textContent="No playable stream found for this title.";$("msg").className="msg err"}
big.addEventListener("click",e=>{e.preventDefault();hideBig();spin.classList.remove("hide");const p=v.play();if(p&&p.then){p.then(()=>{hideOverlays()}).catch(()=>{hideOverlays();$("msg").textContent="Playback could not start — try another quality below.";$("msg").className="msg err"})}});
v.addEventListener("playing",()=>{hideOverlays();hideBig()});
v.addEventListener("canplay",()=>{if(v.paused&&big.className.indexOf("show")<0)showBig();else if(!v.paused)hideOverlays()});
v.addEventListener("loadeddata",()=>{if(v.paused&&big.className.indexOf("show")<0)showBig()});
v.addEventListener("error",()=>{hideBig();if(!fallbackNext()){hideOverlays();$("msg").textContent="Stream could not start — try another quality.";$("msg").className="msg err"}});
resSel.onchange=()=>{const c=resolveStream(resSel.value);if(c){tried=[c];loadStream(c)}};
fetch("/api/subtitles/"+encodeURIComponent(DATA.id)+"?season="+DATA.season+"&episode="+DATA.episode).then(r=>r.json()).then(j=>{
if(!j.ok)return;
const subSel=$("sub");
for(const s of j.data.subtitles){const o=document.createElement("option");o.value=s.url+"&format=vtt";o.textContent="CC: "+s.languageName;subSel.appendChild(o)}
subSel.onchange=()=>{
for(const t of v.querySelectorAll("track"))t.remove();
if(!subSel.value)return;
const t=document.createElement("track");
t.kind="subtitles";t.label="subtitles";t.srclang="en";t.src=subSel.value;t.default=true;
v.appendChild(t);
};
}).catch(()=>{});
function doDownload(){location.assign("/api/download/"+encodeURIComponent(DATA.id)+"?season="+DATA.season+"&episode="+DATA.episode+"&resolution="+encodeURIComponent(resSel.value))}
$("dl").onclick=doDownload;
if(DATA.autoDownload){setTimeout(doDownload,800)}
</script>
</body>
</html>`;
}
