import { CORS_HEADERS, fail } from "./http";

export async function download(request: Request, store: R2Bucket | undefined, id: string, season: number, episode: number, quality: string, inline = false): Promise<Response> {
  if (!["GET", "HEAD"].includes(request.method)) return fail("method not allowed", 405);
  if (!/^[A-Za-z0-9_-]{1,200}$/.test(id)) return fail("invalid title", 400);
  const levels = [2160, 1440, 1080, 720, 480, 360, 240];
  const selected = quality === "best" ? levels : levels.filter(n => String(n) === quality.replace(/p$/, ""));
  if (!selected.length) return fail("invalid resolution", 400);
  if (!store) return fail("download service not configured", 503);
  for (const level of selected) {
    const key = `${id}/${season}/${episode}/${level}.mp4`;
    const obj = await store.head(key);
    if (!obj) continue;
    if (!obj.size || obj.httpMetadata?.contentType !== "video/mp4") return fail("invalid download file", 502);
    const headers = new Headers({ ...CORS_HEADERS, "Content-Type": "video/mp4", "Content-Length": String(obj.size), "Accept-Ranges": "bytes", "Content-Disposition": `${inline ? "inline" : "attachment"}; filename="${id}-S${season}E${episode}-${level}p.mp4"`, "X-Content-Type-Options": "nosniff" });
    if (request.method === "HEAD") return new Response(null, { headers });
    const raw = request.headers.get("range");
    let range: { offset: number; length: number } | undefined;
    if (raw) {
      const m = /^bytes=(\d*)-(\d*)$/.exec(raw);
      const start = m?.[1] ? Number(m[1]) : Math.max(0, obj.size - Number(m?.[2]));
      const end = m?.[1] && m[2] ? Math.min(obj.size - 1, Number(m[2])) : obj.size - 1;
      if (!m || !(m[1] || m[2]) || !Number.isSafeInteger(start) || start > end) return new Response(null, { status: 416, headers: { ...CORS_HEADERS, "Content-Range": `bytes */${obj.size}` } });
      range = { offset: start, length: end - start + 1 };
      headers.set("Content-Length", String(range.length));
      headers.set("Content-Range", `bytes ${start}-${end}/${obj.size}`);
    }
    const file = await store.get(key, range ? { range } : undefined);
    if (!file) return fail("file unavailable", 404);
    return new Response(file.body, { headers, status: range ? 206 : 200 });
  }
  return fail("no download available for this selection", 404);
}
