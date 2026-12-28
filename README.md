# ChitroBox — Self-Owned MovieBox API

A complete, self-owned MovieBox-style reverse/masking API written entirely from scratch in TypeScript. Runs on Cloudflare Workers with zero runtime dependencies. Fresh, high-quality, completely comment-free code. Everything MovieBox does — from search to video playback — works through this single API. The default stream is always the highest available resolution (up to 1080p).

This API has no relation to any other third-party API. It talks directly to its content source with its own code, its own server, and its own endpoints. The API is completely open — no keys, no authentication, no setup.

Live deployment: https://chitrobox.xviberx.workers.dev
Live landing page: https://chitrobox.xviberx.workers.dev
Live demo: https://chitrobox.xviberx.workers.dev/demo
Live developer documentation: https://chitrobox.xviberx.workers.dev/docs

## Features

| Endpoint | Description |
|---|---|
| `GET /` | Product landing page |
| `GET /demo` | Built-in demo page with search and highest
-resolution playback |
| `GET /api/health` | Service status |
| `GET /api` | Machine-readable list of all endpoints |
| `GET /api/search?q=avatar&type=&page=&per_page=` | Search movies and series |
| `GET /api/suggest?q=av` | Search suggestions |
| `GET /api/trending` | Hot searches and trending titles (Movie/Series) |
| `GET /api/home` | Home feed |
| `GET /api/browse?genre=&country=&year=&sort=&page=` | Browse and filter |
| `GET /api/ranking` or `?list_id=` | Rankings |
| `GET /api/title/:id` | Full detail: poster, IMDb rating, cast, dubs, trailer, seasons |
| `GET /api/related/:id` | More like this |
| `GET /api/staff/:id` | Actor/staff profile and biography |
| `GET /api/staff/:id/works` | Complete filmography |
| `GET /api/seasons/:id` | Seasons, episodes and available resolutions |
| `GET /api/streams/:id?season=&episode=` | All streams: 360p/480p/720p/1080p plus DASH/HLS |
| `GET /api/subtitles/:id?season=&episode=` | Subtitles in 14+ languages, including Bengali |
| `GET /api/watch?q=avatar` | Everyt
hing in one call |
| `GET /api/player/:id?season=&episode=&resolution=` | Built-in masked player page with quality switching, subtitles and download |
| `GET /api/play/:id?season=&episode=&resolution=` | Redirects to the player page |
| `GET /api/media/:id?season=&episode=&resolution=` | Binary delivery with Range support, highest resolution by default |
| `GET /api/download/:id?season=&episode=&resolution=` | Opens the player in download mode |
| `GET /api/subtitle?u=&format=vtt` | Subtitle proxy with SRT to VTT conversion |
| `GET /api/image?u=` | Poster/image proxy with URL masking |

`:id` accepts either a subjectId (numeric) or a detailPath (for example `avatar-WLDIi21IUBa`).

Every response uses the same envelope:

```json
{ "ok": true, "data": {} }
{ "ok": false, "error": { "message": "...", "status": 404 } }
```

## Maximum Resolution

All stream endpoints default to `resolution=best`, which automatically selects the highest resolution available for that title (up to 1080p). To pin a specific quality,
 pass `resolution=720` or `resolution=1080`. The `streams` response also includes `maxResolution` and `bestStream` fields.

## How It Works

ChitroBox handles everything server-side: session management, quality selection, playback and complete URL masking. None of this is exposed to clients — you only ever call clean API endpoints, and every stream, subtitle and image is served through masked URLs on your own domain. Source links never appear in any response.

## Run Locally

```bash
npm install
npm run dev
```

Then open `http://localhost:8787` in a browser (landing page at `/`, demo at `/demo`, docs at `/docs`).

## Deploy to Cloudflare (Free)

```bash
npx wrangler login
npm run deploy
```

## Project Layout

```
my-api/
├── package.json / tsconfig.json / wrangler.toml
├── README.md
└── src/
    ├── index.ts
    ├── config.ts
    ├── http.ts
    ├── md5.ts
    ├── token.ts
    ├── upstream.ts
    ├── rawhttp.ts
    ├── normalize.ts
    ├── media.ts
    ├── cache.ts
    └── demo.ts
```

There are no external
 runtime packages at all. The entire codebase is yours.

## Known Limitations

- Playback is delivered through the built-in masked player page, which works in any browser, app or WebView.
- Some titles are not available in 1080p; in that case the highest available resolution is served instead.
