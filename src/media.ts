import type { Config } from "./config";
import { CORS_HEADERS } from "./http";

export async function proxyMedia(
  cfg: Config,
  upstreamUrl: string,
  req: Request,
  opts: { download?: boolean; filename?: string } = {},
): Promise<Response> {
  const fwdHeaders: Record<string, string> = {
    "user-agent": cfg.userAgent,
    accept: "*/*",
    referer: `${cfg.webBase}/`,
  };
  const range = req.headers.get("range");
  if (range) fwdHeaders["range"] = range;

  const up = await fetch(upstreamUrl, { headers: fwdHeaders, redirect: "follow" });

  const headers = new Headers(CORS_HEADERS);
  for (const h of ["content-type", "content-length", "content-range", "accept-ranges"]) {
    const v = up.headers.get(h);
    if (v) headers.set(h, v);
  }
  if (!headers.has("accept-ranges")) headers.set("accept-ranges", "bytes");
  headers.set("cache-control", "no-store");

  if (opts.download) {
    const name = (opts.filename ?? "video.mp4").replace(/[^\w.\- ()\[\]]+/g, "_");
    headers.set("content-disposition", `attachment; filename="${name}"`);
  }

  return new Response(up.body, { status: up.status, headers });
}

export function srtToVtt(srt: string): string {
  let body = srt.replace(/^﻿/, "").replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  body = body.replace(/(\d{2}:\d{2}:\d{2}),(\d{3})/g, "$1.$2");
  return "WEBVTT\n\n" + body;
}

export async function proxySubtitle(
  cfg: Config,
  upstreamUrl: string,
  format: "srt" | "vtt",
): Promise<Response> {
  const up = await fetch(upstreamUrl, {
    headers: { "user-agent": cfg.userAgent, accept: "*/*" },
    redirect: "follow",
  });
  if (!up.ok) {
    return new Response(`subtitle source unavailable (${up.status})`, { status: 502, headers: CORS_HEADERS });
  }
  const text = await up.text();
  const isVtt = /^﻿?WEBVTT/.test(text);
  if (format === "vtt") {
    const vtt = isVtt ? text.replace(/^﻿/, "") : srtToVtt(text);
    return new Response(vtt, {
      headers: { "content-type": "text/vtt; charset=utf-8", ...CORS_HEADERS },
    });
  }
  return new Response(text, {
    headers: { "content-type": isVtt ? "text/vtt; charset=utf-8" : "application/x-subrip; charset=utf-8", ...CORS_HEADERS },
  });
}

export async function proxyImage(cfg: Config, upstreamUrl: string): Promise<Response> {
  const up = await fetch(upstreamUrl, {
    headers: { "user-agent": cfg.userAgent, accept: "image/*,*/*", referer: `${cfg.webBase}/` },
    redirect: "follow",
  });
  const headers = new Headers(CORS_HEADERS);
  headers.set("content-type", up.headers.get("content-type") ?? "image/jpeg");
  headers.set("cache-control", "public, max-age=86400");
  const len = up.headers.get("content-length");
  if (len) headers.set("content-length", len);
  return new Response(up.body, { status: up.status, headers });
}
