export function docsPage(origin: string): string {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ChitroBox Docs — Developer Documentation</title>
<style>
:root{--bg:#08080d;--bg2:#0d0d15;--panel:#12121c;--panel2:#171723;--border:#23232f;--text:#f2f2f7;--muted:#9a9ab0;--acc:#6c8cff;--acc2:#a78bfa;--ok:#34d399;--warn:#fbbf24;--err:#ff6b6b;--side-w:265px;--top-h:62px}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth;scroll-padding-top:calc(var(--top-h) + 22px)}
body{background:var(--bg);color:var(--text);font-family:system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;line-height:1.7;font-size:15.5px;overflow-x:hidden;width:100%}
a{color:var(--acc);text-decoration:none}
::selection{background:rgba(108,140,255,.35)}
::-webkit-scrollbar{width:10px;height:10px}
::-webkit-scrollbar-thumb{background:#23232f;border-radius:6px}
::-webkit-scrollbar-track{background:transparent}
.top{position:fixed;top:0;left:0;right:0;height:var(--top-h);background:rgba(8,8,13,.85);backdrop-filter:blur(14px);border-bottom:1px solid var(--border);display:flex;align-items:center;gap:16px;padding:0 20px;z-index:60}
.logo{display:flex;align-items:center;gap:10px;font-weight:800;font-size:16.5px;color:var(--text);white-space:nowrap}
.logo svg{width:28px;height:28px}
.logo small{color:var(--muted);font-weight:500;font-size:12.5px;margin-left:2px}
.spacer{flex:1}
.toplinks{display:flex;gap:10px;align-items:center}
.tbtn{padding:8px 16px;border-radius:9px;font-size:13.5px;font-weight:600;border:1px solid var(--border);background:var(--panel);color:var(--text);transition:.15s}
.tbtn:hover{border-color:var(--acc)}
.tbtn.p{background:linear-gradient(135deg,var(--acc),var(--acc2));border:0;color:#fff}
.tbtn.p:hover{filter:brightness(1.12)}
.menu-btn{display:none;background:var(--panel);border:1px solid var(--border);border-radius:9px;padding:7px 13px;font-size:15px;color:var(--text);cursor:pointer}
.side{position:fixed;top:var(--top-h);bottom:0;left:0;width:var(--side-w);background:var(--bg2);border-right:1px solid var(--border);overflow-y:auto;padding:22px 14px 46px;z-index:50}
.side .gt{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--muted);padding:16px 12px 7px}
.side a{display:flex;align-items:center;gap:9px;padding:7px 12px;border-radius:8px;color:var(--muted);font-size:13.8px;margin:1px 0;border-left:2px solid transparent;transition:.13s}
.side a:hover{background:var(--panel);color:var(--text)}
.side a.active{background:linear-gradient(90deg,rgba(108,140,255,.14),transparent);color:var(--text);border-left-color:var(--acc);font-weight:600}
.side a .dot{width:5px;height:5px;border-radius:50%;background:currentColor;opacity:.5;flex-shrink:0}
.main{margin-left:var(--side-w);padding:calc(var(--top-h) + 40px) 44px 90px;max-width:900px}
.crumbs{font-size:13px;color:var(--muted);margin-bottom:8px}
.crumbs b{color:var(--text);font-weight:600}
h1{font-size:clamp(28px,4.5vw,40px);line-height:1.2;letter-spacing:-.02em;font-weight:800}
.grad{background:linear-gradient(90deg,var(--acc),var(--acc2),#f472b6);-webkit-background-clip:text;background-clip:text;color:transparent}
.lead{color:var(--muted);font-size:17px;margin:12px 0 26px;max-width:640px}
.vpill{display:inline-block;background:linear-gradient(135deg,rgba(108,140,255,.16),rgba(167,139,250,.16));border:1px solid var(--border);color:var(--acc);border-radius:999px;padding:3px 14px;font-size:12.5px;font-weight:600;vertical-align:middle;margin-left:10px}
.chip{display:inline-flex;align-items:center;gap:10px;background:var(--panel);border:1px solid var(--border);border-radius:10px;padding:8px 8px 8px 16px;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:13.5px;color:var(--muted);max-width:100%;flex-wrap:wrap}
.chip b{color:var(--text)}
h2{font-size:24px;margin:52px 0 6px;letter-spacing:-.01em;display:flex;align-items:center;gap:12px}
h2 .num{display:inline-flex;width:30px;height:30px;border-radius:9px;background:linear-gradient(135deg,var(--acc),var(--acc2));color:#fff;font-size:13.5px;font-weight:700;align-items:center;justify-content:center;flex-shrink:0}
h2 + .sub{color:var(--muted);margin-bottom:18px;font-size:14.5px}
h3{font-size:17.5px;margin:30px 0 10px}
p{margin:10px 0}
ul,ol{padding-left:22px;margin:10px 0}
li{margin:6px 0}
code{background:var(--panel2);border:1px solid var(--border);padding:2px 7px;border-radius:6px;font-size:13px;font-family:ui-monospace,Menlo,Consolas,monospace}
.codewrap{position:relative;margin:14px 0}
pre{background:#0a0a12;border:1px solid var(--border);border-radius:12px;padding:18px 18px;overflow-x:auto;font-size:13px;line-height:1.65;max-width:100%}
pre code{background:none;border:0;padding:0;color:#c9d4f5;font-size:13px}
.cbtn{position:absolute;top:10px;right:10px;display:flex;align-items:center;gap:6px;background:#171723;border:1px solid var(--border);color:var(--muted);border-radius:8px;font-size:12px;font-weight:600;padding:6px 12px;cursor:pointer;opacity:0;transition:.15s;font-family:inherit}
.codewrap:hover .cbtn{opacity:1}
.cbtn:hover{color:#fff;border-color:var(--acc)}
.cbtn.done{background:linear-gradient(135deg,var(--acc),var(--acc2));color:#fff;border-color:transparent;opacity:1}
.cbtn svg{width:13px;height:13px}
@media(hover:none){.cbtn{opacity:1}}
table{border-collapse:collapse;width:100%;margin:14px 0;font-size:13.8px;display:block;overflow-x:auto}
th,td{border:1px solid var(--border);padding:9px 13px;text-align:left;vertical-align:top}
th{background:var(--panel);font-weight:600;white-space:nowrap}
td code{white-space:nowrap}
.method{display:inline-block;background:#0f2e1f;color:var(--ok);font-weight:700;font-size:11.5px;border-radius:6px;padding:3px 10px;margin-right:10px;font-family:ui-monospace,Menlo,monospace;vertical-align:middle}
.path{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:16.5px;font-weight:600;vertical-align:middle}
.pill{display:inline-block;background:rgba(108,140,255,.14);color:var(--acc);border:1px solid var(--border);border-radius:20px;font-size:11.5px;font-weight:600;padding:2px 12px;margin-left:10px;vertical-align:middle}
.ep{background:var(--panel);border:1px solid var(--border);border-radius:14px;padding:22px;margin:16px 0}
.ep .desc{color:var(--muted);font-size:14.5px;margin:10px 0 4px}
.hint{border:1px solid rgba(108,140,255,.35);background:rgba(108,140,255,.08);border-radius:12px;padding:14px 18px;margin:16px 0;font-size:14.5px}
.hint.warn{border-color:rgba(251,191,36,.35);background:rgba(251,191,36,.07)}
.hint .t{font-weight:700;font-size:12.5px;text-transform:uppercase;letter-spacing:.05em;color:var(--acc);margin-bottom:4px}
.hint.warn .t{color:var(--warn)}
.steps{counter-reset:step}
.stepc{background:var(--panel);border:1px solid var(--border);border-radius:14px;padding:20px 22px 8px;margin:14px 0;position:relative}
.stepc::before{counter-increment:step;content:counter(step);position:absolute;top:-13px;left:18px;width:28px;height:28px;border-radius:9px;background:linear-gradient(135deg,var(--acc),var(--acc2));color:#fff;font-weight:700;font-size:13.5px;display:flex;align-items:center;justify-content:center}
.stepc h4{font-size:15.5px;margin:4px 0 8px}
.stepc p{color:var(--muted);font-size:14.5px}
.faq{background:var(--panel);border:1px solid var(--border);border-radius:12px;margin:10px 0;overflow:hidden}
.faq summary{padding:15px 18px;cursor:pointer;font-weight:600;font-size:15px;list-style:none;display:flex;justify-content:space-between;align-items:center;gap:12px}
.faq summary::-webkit-details-marker{display:none}
.faq summary::after{content:"+";color:var(--acc);font-size:20px;font-weight:400;transition:.2s}
.faq[open] summary::after{transform:rotate(45deg)}
.faq .fa{padding:0 18px 16px;color:var(--muted);font-size:14.5px}
.faillist{display:flex;flex-wrap:wrap;gap:10px;margin:14px 0}
.failchip{background:var(--panel);border:1px solid var(--border);border-radius:10px;padding:9px 14px;font-size:13px;color:var(--muted)}
.failchip b{color:var(--text);font-family:ui-monospace,Menlo,monospace}
.totop{position:fixed;bottom:26px;right:26px;width:44px;height:44px;border-radius:12px;background:linear-gradient(135deg,var(--acc),var(--acc2));border:0;color:#fff;font-size:18px;cursor:pointer;opacity:0;pointer-events:none;transition:.25s;z-index:70;box-shadow:0 8px 24px rgba(108,140,255,.35)}
.totop.show{opacity:1;pointer-events:auto}
.footer{margin-top:70px;border-top:1px solid var(--border);padding-top:26px;color:var(--muted);font-size:13.5px;display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap}
.reveal{opacity:0;transform:translateY(18px);transition:opacity .55s ease,transform .55s ease}
.reveal.in{opacity:1;transform:none}
@media(max-width:960px){
.side{transform:translateX(-105%);transition:transform .25s;box-shadow:20px 0 60px rgba(0,0,0,.5);width:290px}
.side.open{transform:none}
.main{margin-left:0;padding:calc(var(--top-h) + 28px) 18px 70px}
.menu-btn{display:block}
.toplinks .tbtn:not(.p){display:none}
.top{gap:10px;padding:0 14px}
.logo small{display:none}
.cbtn{opacity:1}
}
@media(max-width:480px){
h1{font-size:26px}
.lead{font-size:15px}
pre{font-size:12px;padding:14px}
.chip{font-size:11.5px}
.path{font-size:14px}
.ep{padding:16px}
}
</style>
</head>
<body>
<header class="top">
<button class="menu-btn" id="menuBtn">☰</button>
<a class="logo" href="/">
<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="4" fill="url(#g)"/><path d="M10 8.5v7l5.5-3.5L10 8.5z" fill="#fff"/><defs><linearGradient id="g" x1="3" y1="3" x2="21" y2="21"><stop stop-color="#6c8cff"/><stop offset="1" stop-color="#a78bfa"/></linearGradient></defs></svg>
ChitroBox <small>Docs</small>
</a>
<div class="spacer"></div>
<div class="toplinks">
<a class="tbtn" href="/">Home</a>
<a class="tbtn" href="${origin}/api">API Index</a>
<a class="tbtn p" href="${origin}/api/health">Status</a>
</div>
</header>
<aside class="side" id="side">
<div class="gt">Getting Started</div>
<a href="#intro" data-s="intro"><span class="dot"></span>Introduction</a>
<a href="#quickstart" data-s="quickstart"><span class="dot"></span>Quickstart in 60 seconds</a>
<a href="#conventions" data-s="conventions"><span class="dot"></span>Conventions</a>
<div class="gt">API Reference</div>
<a href="#discovery" data-s="discovery"><span class="dot"></span>Discovery</a>
<a href="#search" data-s="search"><span class="dot"></span>Search</a>
<a href="#titles" data-s="titles"><span class="dot"></span>Titles &amp; People</a>
<a href="#streams" data-s="streams"><span class="dot"></span>Streams &amp; Playback</a>
<a href="#subtitles" data-s="subtitles"><span class="dot"></span>Subtitles</a>
<a href="#images" data-s="images"><span class="dot"></span>Images</a>
<div class="gt">Guides</div>
<a href="#player" data-s="player"><span class="dot"></span>The Built-In Player</a>
<a href="#errors" data-s="errors"><span class="dot"></span>Error Handling</a>
<a href="#faq" data-s="faq"><span class="dot"></span>FAQ</a>
</aside>
<main class="main">
<div class="crumbs">Docs / <b id="crumbNow">Introduction</b></div>
<h1>ChitroBox <span class="grad">Developer Documentation</span><span class="vpill">v1.0</span></h1>
<p class="lead">Everything you need to build with ChitroBox — a complete, self-owned movie API. Clean endpoints, masked URLs, maximum resolution by default, zero setup.</p>
<div class="chip"><b>Base URL</b><code id="baseUrl">${origin}</code><button class="cbtn" style="position:static;opacity:1" data-copy="baseUrl"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>Copy</button></div>

<section id="intro" class="reveal">
<h2><span class="num">1</span>Introduction</h2>
<p class="sub">What ChitroBox is and what you can build with it.</p>
<p>ChitroBox exposes the complete MovieBox feature set through a single, clean HTTP API: search, detail, streams, playback, subtitles, downloads, people and discovery. One base URL, predictable JSON, and you are ready to build.</p>
<ul>
<li><b>Complete feature set</b> — everything MovieBox offers, through one clean API.</li>
<li><b>Open API</b> — no keys, no authentication, no setup. Call it directly.</li>
<li><b>Maximum resolution by default</b> — every stream endpoint defaults to the best available quality, up to 1080p.</li>
<li><b>Complete URL masking</b> — source links never appear in any response.</li>
<li><b>Consistent JSON</b> — every response uses the same predictable envelope.</li>
</ul>
<h3>Response Envelope</h3>
<p>Every response uses the same predictable shape:</p>
<div class="codewrap"><pre><code>{ "ok": true, "data": {} }</code></pre><button class="cbtn" data-copy-pre><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>Copy</button></div>
<div class="codewrap"><pre><code>{ "ok": false, "error": { "message": "not found", "status": 404 } }</code></pre><button class="cbtn" data-copy-pre><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>Copy</button></div>
<h3>Endpoint Overview</h3>
<table>
<tr><th>Group</th><th>Endpoints</th></tr>
<tr><td>Discovery</td><td><code>/api/health</code> · <code>/api</code> · <code>/api/home</code> · <code>/api/trending</code> · <code>/api/browse</code> · <code>/api/ranking</code></td></tr>
<tr><td>Search</td><td><code>/api/search</code> · <code>/api/suggest</code></td></tr>
<tr><td>Titles &amp; People</td><td><code>/api/title/:id</code> · <code>/api/seasons/:id</code> · <code>/api/related/:id</code> · <code>/api/staff/:id</code> · <code>/api/staff/:id/works</code></td></tr>
<tr><td>Streams &amp; Playback</td><td><code>/api/streams/:id</code> · <code>/api/player/:id</code> · <code>/api/play/:id</code> · <code>/api/download/:id</code> · <code>/api/watch</code></td></tr>
<tr><td>Subtitles</td><td><code>/api/subtitles/:id</code> · <code>/api/subtitle</code></td></tr>
<tr><td>Images</td><td><code>/api/image</code></td></tr>
</table>
</section>

<section id="quickstart" class="reveal">
<h2><span class="num">2</span>Quickstart in 60 seconds</h2>
<p class="sub">Your first five requests — from zero to playback.</p>
<div class="steps">
<div class="stepc"><h4>Check that the service is alive</h4><p>A single GET tells you everything is ready.</p>
<div class="codewrap"><pre><code>curl "${origin}/api/health"</code></pre><button class="cbtn" data-copy-pre><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>Copy</button></div></div>
<div class="stepc"><h4>Search for a title</h4><p>Clean results with ids, ratings and masked posters.</p>
<div class="codewrap"><pre><code>curl "${origin}/api/search?q=avatar&amp;per_page=5"</code></pre><button class="cbtn" data-copy-pre><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>Copy</button></div></div>
<div class="stepc"><h4>Get the full detail</h4><p>Use the <code>id</code> from the search results. Both id forms work.</p>
<div class="codewrap"><pre><code>curl "${origin}/api/title/8906247916759695608"
curl "${origin}/api/title/avatar-WLDIi21IUBa"</code></pre><button class="cbtn" data-copy-pre><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>Copy</button></div></div>
<div class="stepc"><h4>List every stream</h4><p>All qualities from 360p to 1080p, plus <code>maxResolution</code> and <code>bestStream</code>.</p>
<div class="codewrap"><pre><code>curl "${origin}/api/streams/8906247916759695608?season=0&amp;episode=0"</code></pre><button class="cbtn" data-copy-pre><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>Copy</button></div></div>
<div class="stepc"><h4>Play it</h4><p>Open the built-in player — the highest resolution is already selected.</p>
<div class="codewrap"><pre><code>&lt;iframe src="${origin}/api/player/8906247916759695608?season=0&amp;episode=0" allow="autoplay; fullscreen"&gt;&lt;/iframe&gt;</code></pre><button class="cbtn" data-copy-pre><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>Copy</button></div></div>
</div>
<div class="hint"><div class="t">Shortcut</div>Want everything at once? One call to <code>/api/watch?q=avatar</code> returns search, detail, seasons, streams and subtitles together.</div>
</section>

<section id="conventions" class="reveal">
<h2><span class="num">3</span>Conventions</h2>
<p class="sub">Identifiers, pagination, parameters and behaviour shared by every endpoint.</p>
<h3>Identifiers</h3>
<p>Most <code>:id</code> path parameters accept either form — both work interchangeably:</p>
<table>
<tr><th>Form</th><th>Example</th><th>Notes</th></tr>
<tr><td>subjectId</td><td><code>8906247916759695608</code></td><td>numeric, stable</td></tr>
<tr><td>detailPath</td><td><code>avatar-WLDIi21IUBa</code></td><td>human-readable slug</td></tr>
</table>
<h3>Season and Episode</h3>
<ul>
<li>Movies: <code>season=0&amp;episode=0</code> — the default for both parameters.</li>
<li>Series: <code>season=1&amp;episode=1</code> for S1E1, and so on.</li>
<li><code>/api/watch</code> auto-selects S1E1 for series when both are omitted.</li>
</ul>
<h3>Pagination</h3>
<table>
<tr><th>Parameter</th><th>Default</th><th>Range</th><th>Meaning</th></tr>
<tr><td><code>page</code></td><td>1</td><td>1–1000</td><td>page number</td></tr>
<tr><td><code>per_page</code></td><td>20</td><td>1–50</td><td>items per page</td></tr>
</table>
<div class="codewrap"><pre><code>{ "page": 1, "perPage": 20, "total": 316, "hasMore": true }</code></pre><button class="cbtn" data-copy-pre><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>Copy</button></div>
<h3>Resolutions</h3>
<p>Stream endpoints accept <code>resolution=</code> as <code>360</code>, <code>480</code>, <code>720</code>, <code>1080</code> or <code>best</code> — and default to <code>best</code>, the highest available quality. A trailing <code>p</code> is tolerated.</p>
<h3>CORS</h3>
<p>All responses send permissive CORS headers (<code>Access-Control-Allow-Origin: *</code>) and <code>OPTIONS</code> is answered with 204. Call the API directly from any browser page.</p>
</section>

<section id="discovery" class="reveal">
<h2><span class="num">4</span>Discovery</h2>
<p class="sub">Health, index, home feed, trending, browsing and rankings.</p>
<div class="ep">
<span class="method">GET</span><span class="path">/api/health</span>
<p class="desc">Service status and current time.</p>
<div class="codewrap"><pre><code>curl "${origin}/api/health"</code></pre><button class="cbtn" data-copy-pre><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>Copy</button></div>
</div>
<div class="ep">
<span class="method">GET</span><span class="path">/api</span>
<p class="desc">Machine-readable index of every endpoint, the API name and the default resolution policy.</p>
</div>
<div class="ep">
<span class="method">GET</span><span class="path">/api/home</span>
<p class="desc">The home feed — curated sections and trending rows in a clean, normalized format.</p>
</div>
<div class="ep">
<span class="method">GET</span><span class="path">/api/trending</span>
<p class="desc">Hot searches plus trending titles grouped by category.</p>
<div class="codewrap"><pre><code>curl "${origin}/api/trending"</code></pre><button class="cbtn" data-copy-pre><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>Copy</button></div>
<div class="codewrap"><pre><code>{
  "ok": true,
  "data": {
    "hotSearches": ["Lucifer", "Youngins", "Legacies"],
    "categories": [ { "name": "Movie", "items": [ { "id": "...", "title": "...", "type": "movie" } ] } ]
  }
}</code></pre><button class="cbtn" data-copy-pre><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>Copy</button></div>
</div>
<div class="ep">
<span class="method">GET</span><span class="path">/api/browse</span>
<p class="desc">Browse and filter the catalog. Parameters: <code>page</code>, <code>per_page</code>, <code>channel_id</code>, <code>genre</code>, <code>country</code>, <code>year</code>, <code>sort</code>, <code>type</code>.</p>
<div class="codewrap"><pre><code>curl "${origin}/api/browse?genre=Action&amp;year=2025&amp;per_page=10"</code></pre><button class="cbtn" data-copy-pre><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>Copy</button></div>
</div>
<div class="ep">
<span class="method">GET</span><span class="path">/api/ranking</span>
<p class="desc">Without <code>list_id</code> returns the default ranking list; with <code>list_id</code> returns that specific list.</p>
<div class="codewrap"><pre><code>curl "${origin}/api/ranking?per_page=10"
curl "${origin}/api/ranking?list_id=1&amp;page=1"</code></pre><button class="cbtn" data-copy-pre><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>Copy</button></div>
</div>
</section>

<section id="search" class="reveal">
<h2><span class="num">5</span>Search</h2>
<p class="sub">Full-text search and fast autocomplete suggestions.</p>
<div class="ep">
<span class="method">GET</span><span class="path">/api/search</span>
<p class="desc">Parameters: <code>q</code> (required), <code>page</code>, <code>per_page</code> (max 50), <code>type</code> (0 = all, 1 = movie, 2 = series).</p>
<div class="codewrap"><pre><code>curl "${origin}/api/search?q=avatar&amp;per_page=5"</code></pre><button class="cbtn" data-copy-pre><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>Copy</button></div>
<div class="codewrap"><pre><code>{
  "ok": true,
  "data": {
    "query": "avatar",
    "pageInfo": { "page": 1, "perPage": 5, "total": 2, "hasMore": false },
    "items": [
      { "id": "8906247916759695608", "type": "movie", "title": "Avatar", "imdbRating": 7.9, "poster": "...", "detailPath": "avatar-WLDIi21IUBa" }
    ]
  }
}</code></pre><button class="cbtn" data-copy-pre><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>Copy</button></div>
</div>
<div class="ep">
<span class="method">GET</span><span class="path">/api/suggest</span>
<p class="desc">Fast autocomplete while typing. Parameter: <code>q</code> (required).</p>
<div class="codewrap"><pre><code>curl "${origin}/api/suggest?q=av"</code></pre><button class="cbtn" data-copy-pre><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>Copy</button></div>
</div>
</section>

<section id="titles" class="reveal">
<h2><span class="num">6</span>Titles &amp; People</h2>
<p class="sub">Full detail, season maps, related titles, staff profiles and filmographies.</p>
<div class="ep">
<span class="method">GET</span><span class="path">/api/title/:id</span>
<p class="desc">Complete detail — description, release date, duration, genres, country, IMDb rating, cast, dubs and season list.</p>
<div class="codewrap"><pre><code>curl "${origin}/api/title/8906247916759695608"</code></pre><button class="cbtn" data-copy-pre><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>Copy</button></div>
<div class="codewrap"><pre><code>{
  "ok": true,
  "data": {
    "title": { "id": "8906247916759695608", "type": "movie", "title": "Avatar", "description": "...", "releaseDate": "2009-12-18", "imdbRating": 7.9, "detailPath": "avatar-WLDIi21IUBa" },
    "seasons": [ { "season": 0, "maxEpisode": 0, "episodes": [0], "resolutions": [360, 480, 720, 1080] } ],
    "stars": [ { "id": "3965547019544973104", "name": "Sam Worthington", "character": "Jake Sully", "photo": "..." } ]
  }
}</code></pre><button class="cbtn" data-copy-pre><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>Copy</button></div>
</div>
<div class="ep">
<span class="method">GET</span><span class="path">/api/seasons/:id</span>
<p class="desc">Season, episode and resolution map — everything a series browser UI needs.</p>
<div class="codewrap"><pre><code>curl "${origin}/api/seasons/4703349546003449600"</code></pre><button class="cbtn" data-copy-pre><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>Copy</button></div>
</div>
<div class="ep">
<span class="method">GET</span><span class="path">/api/related/:id</span>
<p class="desc">"More like this" recommendations. Supports <code>page</code> and <code>per_page</code> (default 12).</p>
</div>
<div class="ep">
<span class="method">GET</span><span class="path">/api/staff/:id</span>
<p class="desc">Actor or staff profile — name, role, biography and masked photo.</p>
<div class="codewrap"><pre><code>curl "${origin}/api/staff/3965547019544973104"</code></pre><button class="cbtn" data-copy-pre><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>Copy</button></div>
</div>
<div class="ep">
<span class="method">GET</span><span class="path">/api/staff/:id/works</span>
<p class="desc">Complete filmography of a staff member, paginated.</p>
<div class="codewrap"><pre><code>curl "${origin}/api/staff/3965547019544973104/works?per_page=10"</code></pre><button class="cbtn" data-copy-pre><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>Copy</button></div>
</div>
</section>

<section id="streams" class="reveal">
<h2><span class="num">7</span>Streams &amp; Playback</h2>
<p class="sub">Every quality, the built-in player, downloads and the one-call watch endpoint.</p>
<div class="ep">
<span class="method">GET</span><span class="path">/api/streams/:id</span>
<p class="desc">Every stream variant — MP4, DASH and HLS — each with a fully masked URL. Parameters: <code>season</code>, <code>episode</code>.</p>
<div class="codewrap"><pre><code>curl "${origin}/api/streams/8906247916759695608?season=0&amp;episode=0"</code></pre><button class="cbtn" data-copy-pre><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>Copy</button></div>
<div class="codewrap"><pre><code>{
  "id": "8906247916759695608",
  "title": "Avatar",
  "hasResource": true,
  "vipLocked": false,
  "maxResolution": 1080,
  "bestStream": { "format": "MP4", "resolution": "1080", "codec": "h264", "url": ".../api/player/...&amp;resolution=1080" },
  "streams": [ { "resolution": "360" }, { "resolution": "480" }, { "resolution": "720" }, { "resolution": "1080" } ],
  "dash": [ { "format": "DASH", "resolution": "1080,720,480", "codec": "hevc" } ],
  "hls": []
}</code></pre><button class="cbtn" data-copy-pre><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>Copy</button></div>
</div>
<div class="ep">
<span class="method">GET</span><span class="path">/api/player/:id</span><span class="pill">HTML</span>
<p class="desc">The built-in masked player page — video with a quality switcher, subtitle tracks and a download button. Source links never appear in any response or page. Open it directly or embed it in an iframe or WebView.</p>
<div class="codewrap"><pre><code>&lt;iframe src="${origin}/api/player/8906247916759695608?season=0&amp;episode=0" allow="autoplay; fullscreen"&gt;&lt;/iframe&gt;</code></pre><button class="cbtn" data-copy-pre><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>Copy</button></div>
</div>
<div class="ep">
<span class="method">GET</span><span class="path">/api/play/:id</span><span class="pill">302</span>
<p class="desc">Redirects to the player page with the best stream pre-selected. Parameters: <code>season</code>, <code>episode</code>, <code>resolution</code>.</p>
</div>
<div class="ep">
<span class="method">GET</span><span class="path">/api/download/:id</span><span class="pill">MP4</span>
<p class="desc">Returns an MP4 attachment when a file is available. Accepts season, episode and resolution.</p>
</div>
<div class="ep">
<span class="method">GET</span><span class="path">/api/media/:id</span>
<p class="desc">Binary delivery endpoint with Range support. Where direct delivery is not available, the API responds with the player page — source links are never exposed.</p>
</div>
<div class="ep">
<span class="method">GET</span><span class="path">/api/watch</span>
<p class="desc">One call that does everything — search (or accept an id), detail, seasons, streams, subtitles and a ready-to-use play URL. Parameters: <code>q</code> or <code>id</code>, <code>season</code>, <code>episode</code>, <code>resolution</code>.</p>
<div class="codewrap"><pre><code>curl "${origin}/api/watch?q=ironheart&amp;season=1&amp;episode=1"</code></pre><button class="cbtn" data-copy-pre><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>Copy</button></div>
<div class="codewrap"><pre><code>{
  "title": { "title": "Ironheart", "type": "series", "imdbRating": 4.5 },
  "seasons": [ { "season": 1, "maxEpisode": 6, "resolutions": [360, 480, 720, 1080] } ],
  "picked": { "season": 1, "episode": 1 },
  "maxResolution": 1080,
  "bestStream": { "resolution": "1080", "url": "..." },
  "subtitles": [ { "language": "bn", "languageName": "Bengali", "url": "..." } ],
  "playUrl": ".../api/player/4703349546003449600?season=1&amp;episode=1&amp;resolution=1080"
}</code></pre><button class="cbtn" data-copy-pre><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>Copy</button></div>
</div>
</section>

<section id="subtitles" class="reveal">
<h2><span class="num">8</span>Subtitles</h2>
<p class="sub">Every subtitle track, proxied through your domain with SRT to VTT conversion.</p>
<div class="ep">
<span class="method">GET</span><span class="path">/api/subtitles/:id</span>
<p class="desc">All subtitle tracks — typically 12 to 14 languages including Bengali. Parameters: <code>season</code>, <code>episode</code>.</p>
<div class="codewrap"><pre><code>curl "${origin}/api/subtitles/8906247916759695608?season=0&amp;episode=0"</code></pre><button class="cbtn" data-copy-pre><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>Copy</button></div>
<div class="codewrap"><pre><code>{
  "subtitles": [
    {
      "id": "419c564f...",
      "language": "bn",
      "languageName": "Bengali",
      "url": ".../api/subtitle?u=aHR0cHM6Ly9jYWNkbi4uLg..",
      "sizeBytes": 24312
    }
  ]
}</code></pre><button class="cbtn" data-copy-pre><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>Copy</button></div>
</div>
<div class="ep">
<span class="method">GET</span><span class="path">/api/subtitle</span>
<p class="desc">Fetches and converts a subtitle file. Parameters: <code>u</code> (masked subtitle token taken from the subtitles endpoint), <code>format</code> (<code>srt</code> or <code>vtt</code> — SRT is converted to WebVTT on the fly).</p>
<div class="codewrap"><pre><code>curl "${origin}/api/subtitle?u=aHR0cHM6...&amp;format=vtt"</code></pre><button class="cbtn" data-copy-pre><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>Copy</button></div>
<div class="hint"><div class="t">Player ready</div><code>format=vtt</code> output works directly in <code>&lt;track&gt;</code> elements, and both formats are served with UTF-8 and open CORS.</div>
</div>
</section>

<section id="images" class="reveal">
<h2><span class="num">9</span>Images</h2>
<p class="sub">Poster and image proxy with URL masking and caching.</p>
<div class="ep">
<span class="method">GET</span><span class="path">/api/image</span>
<p class="desc">Every <code>poster</code> and <code>photo</code> field already points here. Parameter: <code>u</code> (masked image token taken from any <code>poster</code> or <code>photo</code> field). Responses are cached by the browser for 24 hours with open CORS.</p>
<div class="codewrap"><pre><code>HTTP/2 200
content-type: image/jpeg
cache-control: public, max-age=86400</code></pre><button class="cbtn" data-copy-pre><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>Copy</button></div>
</div>
</section>

<section id="player" class="reveal">
<h2><span class="num">10</span>The Built-In Player</h2>
<p class="sub">A complete masked player, ready to embed anywhere.</p>
<p><code>/api/player/:id</code> is a full streaming experience in a single page — video with a quality switcher (360p to 1080p), a subtitle menu with 14+ languages, a download button and poster artwork. Source links never appear anywhere.</p>
<div class="codewrap"><pre><code>&lt;iframe src="${origin}/api/player/8906247916759695608?season=0&amp;episode=0"
        allow="autoplay; fullscreen" allowfullscreen&gt;&lt;/iframe&gt;</code></pre><button class="cbtn" data-copy-pre><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>Copy</button></div>
<ul>
<li><b>Best quality first</b> — the highest available resolution loads automatically.</li>
<li><b>Quality switcher</b> — change between all available qualities instantly.</li>
<li><b>Subtitles</b> — pick any language from the dropdown; tracks load as WebVTT.</li>
<li><b>Download</b> — one click opens the file for download.</li>
<li><b>Embeddable</b> — works in an iframe, a WebView or any app.</li>
</ul>
</section>

<section id="errors" class="reveal">
<h2><span class="num">11</span>Error Handling</h2>
<p class="sub">Clean, predictable JSON errors — never raw failures.</p>
<div class="codewrap"><pre><code>{
  "ok": false,
  "error": {
    "message": "no playable stream found for this title/episode",
    "status": 404,
    "detail": { "vipLocked": false }
  }
}</code></pre><button class="cbtn" data-copy-pre><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>Copy</button></div>
<table>
<tr><th>Status</th><th>When</th></tr>
<tr><td>400</td><td>Missing or invalid parameter</td></tr>
<tr><td>404</td><td>Unknown route, title not found, or no playable stream</td></tr>
<tr><td>429</td><td>Too many requests — retry with short backoff</td></tr>
<tr><td>500</td><td>Unexpected internal error</td></tr>
<tr><td>502</td><td>Source unreachable — retry with short backoff</td></tr>
</table>
<div class="faillist">
<div class="failchip"><b>400</b> q is required</div>
<div class="failchip"><b>404</b> content not found</div>
<div class="failchip"><b>404</b> no playable stream found</div>
<div class="failchip"><b>400</b> u could not be decoded</div>
<div class="failchip"><b>502</b> subtitle source unavailable</div>
</div>
<div class="hint warn"><div class="t">Tip</div><code>ok: false</code> always means the response is safe to parse — fields under <code>error</code> are stable API.</div>
</section>

<section id="faq" class="reveal">
<h2><span class="num">12</span>FAQ</h2>
<p class="sub">Frequently asked questions.</p>
<details class="faq"><summary>Is any API key required?</summary><div class="fa">No — the API is completely open. No keys, no authentication, no setup. Call any endpoint directly.</div></details>
<details class="faq"><summary>What resolutions can I get?</summary><div class="fa">Up to 1080p. All stored qualities (typically 360p, 480p, 720p, 1080p) are unlocked automatically. If a title is not available in 1080p, the highest available quality is served instead.</div></details>
<details class="faq"><summary>Are source links ever exposed?</summary><div class="fa">No — every stream, subtitle and image URL is fully masked through your own domain. Source links never appear in any API response.</div></details>
<details class="faq"><summary>Does playback work everywhere?</summary><div class="fa">Yes — the built-in masked player page works in any browser, app or WebView, with quality switching, subtitle tracks and downloads included.</div></details>
<details class="faq"><summary>Are subtitles really available in Bengali?</summary><div class="fa">Yes. Popular titles ship 12 to 14 subtitle tracks and Bengali (<code>bn</code>, languageName <code>Bengali</code>) is almost always among them. Add <code>&amp;format=vtt</code> to any subtitle URL for a WebVTT file usable in <code>&lt;track&gt;</code> elements.</div></details>
<details class="faq"><summary>Can I use it from a browser app?</summary><div class="fa">Yes. Every response sends <code>Access-Control-Allow-Origin: *</code> and <code>OPTIONS</code> is handled, so you can call the API directly from any web page.</div></details>
</section>

<div class="footer">
<div><b style="color:var(--text)">ChitroBox</b> — your own MovieBox API. Fast. Open. Fully masked.</div>
<div><a href="/">Home</a> · <a href="${origin}/api">API Index</a> · <a href="${origin}/api/health">Status</a></div>
</div>
</main>
<button class="totop" id="totop">↑</button>
<script>
const COPY_SVG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>';
const CHECK_SVG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m5 13 4 4L19 7"/></svg>';
function copyText(t){
return new Promise((res)=>{
if(navigator.clipboard&&navigator.clipboard.writeText){
navigator.clipboard.writeText(t).then(()=>res(true)).catch(()=>{res(legacyCopy(t))});
}else{res(legacyCopy(t))}
});
}
function legacyCopy(t){
const a=document.createElement("textarea");
a.value=t;a.style.position="fixed";a.style.opacity="0";
document.body.appendChild(a);a.select();
let ok=false;
try{ok=document.execCommand("copy")}catch(e){}
document.body.removeChild(a);
return ok;
}
function wireCopyButtons(){
for(const btn of document.querySelectorAll(".cbtn")){
btn.addEventListener("click",async()=>{
let text="";
if(btn.dataset.copyPre!==undefined||btn.hasAttribute("data-copy-pre")){
const pre=btn.closest(".codewrap").querySelector("pre code");
text=pre.innerText;
}else if(btn.dataset.copy){
text=document.getElementById(btn.dataset.copy).innerText;
}
const ok=await copyText(text);
const orig=btn.innerHTML;
btn.innerHTML=CHECK_SVG+"Copied";
btn.classList.add("done");
setTimeout(()=>{btn.innerHTML=orig;btn.classList.remove("done")},1600);
});
}
}
wireCopyButtons();
const side=document.getElementById("side");
document.getElementById("menuBtn").onclick=()=>side.classList.toggle("open");
for(const a of side.querySelectorAll("a")){
a.addEventListener("click",()=>side.classList.remove("open"));
}
const links=[...side.querySelectorAll("a[data-s]")];
const secs=links.map(a=>document.getElementById(a.dataset.s));
const crumb=document.getElementById("crumbNow");
const names={intro:"Introduction",quickstart:"Quickstart",conventions:"Conventions",discovery:"Discovery",search:"Search",titles:"Titles & People",streams:"Streams & Playback",subtitles:"Subtitles",images:"Images",player:"The Built-In Player",errors:"Error Handling",faq:"FAQ"};
function spy(){
let cur=0;
const y=window.scrollY+140;
for(let i=0;i<secs.length;i++){if(secs[i]&&secs[i].offsetTop<=y)cur=i}
links.forEach((a,i)=>a.classList.toggle("active",i===cur));
crumb.textContent=names[links[cur].dataset.s]||"";
}
window.addEventListener("scroll",spy,{passive:true});
spy();
const totop=document.getElementById("totop");
window.addEventListener("scroll",()=>{totop.classList.toggle("show",window.scrollY>700)},{passive:true});
totop.onclick=()=>window.scrollTo({top:0,behavior:"smooth"});
const io=new IntersectionObserver((es)=>{for(const e of es){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}},{threshold:.06});
for(const el of document.querySelectorAll(".reveal"))io.observe(el);
</script>
</body>
</html>`;
}
