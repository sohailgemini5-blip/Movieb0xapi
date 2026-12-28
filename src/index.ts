import { download } from "./download";
import { getConfig, type Env } from "./config";
import { b64urlDecode, fail, intParam, ok, strParam, CORS_HEADERS } from "./http";
import { getToken, tokenStatus } from "./token";
import {
  upBrowse, upCaptions, upDetail, upHome, upPlay, upRanking, upRankingList, upRelated, upSearch,
  upStaff, upStaffWorks, upSuggest, upTrending, UpstreamError, resolveIdentity,
} from "./upstream";
import {
  bestResolutionNum, maskImageUrl, maskMediaUrl, maskSubtitleUrl, pickBestStream, toCard, toPager,
  toSeasons, toStreams, toSubtitles, type UrlBuilder,
} from "./normalize";
import { proxyImage, proxyMedia, proxySubtitle } from "./media";
import { cacheGet, cacheSet } from "./cache";
import { docsPage } from "./docs";
import { landingPage } from "./landing";
import { encryptUrl, playerPage, type EncryptedStream } from "./player";

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const cfg = getConfig(env);
    const origin = url.origin;

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    const q = url.searchParams;
    const b: UrlBuilder = { origin };

    try {
      const p = url.pathname.replace(/\/+$/, "") || "/";

      if (p === "/") {
        return new Response(landingPage(origin), {
          headers: { "content-type": "text/html; charset=utf-8", ...CORS_HEADERS },
        });
      }

      if (p === "/demo" || p === "/demo/") {
        return new Response(null, { status: 302, headers: { location: "/", ...CORS_HEADERS } });
      }

      if (p === "/docs" || p.startsWith("/docs/")) {
        return new Response(docsPage(origin), {
          headers: { "content-type": "text/html; charset=utf-8", ...CORS_HEADERS },
        });
      }

      if (p === "/api") {
        return ok({
          name: "ChitroBox",
          description: "the complete movie API: search, detail, streams, playback, subtitles, downloads",
          defaultResolution: "best (highest available, up to 1080p)",
          endpoints: [
            "/api/health", "/api/search?q=", "/api/suggest?q=", "/api/trending", "/api/home",
            "/api/browse", "/api/ranking?list_id=", "/api/related/:id", "/api/staff/:id",
            "/api/staff/:id/works", "/api/title/:id", "/api/seasons/:id",
            "/api/streams/:id?season=&episode=", "/api/subtitles/:id?season=&episode=",
            "/api/watch?q=|id=", "/api/player/:id", "/api/play/:id", "/api/media/:id",
            "/api/download/:id", "/api/subtitle?u=", "/api/image?u=",
          ],
        });
      }

      if (p === "/api/health") {
        return ok({ status: "ok", time: new Date().toISOString(), token: tokenStatus() });
      }

      if (p === "/api/search") {
        const query = strParam(q, "q");
        if (!query) return fail("q is required, e.g. /api/search?q=avatar");
        const page = intParam(q, "page", 1, 1, 100);
        const perPage = intParam(q, "per_page", 20, 1, 50);
        const type = intParam(q, "type", 0, 0, 6);
        const data = await upSearch(cfg, { q: query, page, perPage, subjectType: type });
        return ok({
          query,
          pageInfo: toPager(data.pager, page, perPage),
          items: (data.items ?? []).map((s) => {
            const c = toCard(s);
            return { ...c, poster: maskImageUrl(b, c.poster) };
          }),
        });
      }

      if (p === "/api/suggest") {
        const query = strParam(q, "q");
        if (!query) return fail("q is required, e.g. /api/suggest?q=av");
        return ok(await upSuggest(cfg, query));
      }

      if (p === "/api/trending") {
        const data = await upTrending(cfg);
        return ok({
          hotSearches: (data.everyoneSearch ?? []).map((x) => x.title),
          categories: (data.hot ?? []).map((h) => ({
            name: h.name ?? h.category ?? null,
            items: (h.items ?? []).map((s) => {
              const c = toCard(s);
              return { ...c, poster: maskImageUrl(b, c.poster) };
            }),
          })),
        });
      }

      if (p === "/api/home") {
        const data = (await upHome(cfg)) as Record<string, unknown>;
        const sections: unknown[] = [];
        const visit = (node: unknown, depth: number) => {
          if (!node || depth > 4) return;
          if (Array.isArray(node)) {
            const items = node.filter((x) => x && typeof x === "object" && (x as Record<string, unknown>).subjectId) as never[];
            if (items.length) sections.push({ items: items.slice(0, 20).map((s) => { const c = toCard(s); return { ...c, poster: maskImageUrl(b, c.poster) }; }) });
            for (const x of node.slice(0, 12)) visit(x, depth + 1);
          } else if (typeof node === "object") {
            for (const v of Object.values(node as Record<string, unknown>)) visit(v, depth + 1);
          }
        };
        visit(data, 0);
        return ok({ sections: sections.slice(0, 12) });
      }

      if (p === "/api/browse") {
        const page = intParam(q, "page", 1, 1, 1000);
        const perPage = intParam(q, "per_page", 20, 1, 50);
        const body: Record<string, unknown> = {
          channelId: intParam(q, "channel_id", 2),
          page,
          perPage,
          sort: strParam(q, "sort") ?? "",
        };
        const genre = strParam(q, "genre"); if (genre) body.genre = genre;
        const country = strParam(q, "country"); if (country) body.country = country;
        const year = strParam(q, "year"); if (year) body.year = year;
        const type = strParam(q, "type"); if (type !== null) body.subjectType = Number(type);
        const data = await upBrowse(cfg, body);
        return ok({
          pageInfo: toPager(data.pager, page, perPage),
          items: (data.items ?? []).map((s) => {
            const c = toCard(s);
            return { ...c, poster: maskImageUrl(b, c.poster) };
          }),
        });
      }

      if (p === "/api/ranking") {
        const listId = strParam(q, "list_id");
        const page = intParam(q, "page", 1, 1, 100);
        const perPage = intParam(q, "per_page", 20, 1, 50);
        if (listId) {
          const raw = (await upRanking(cfg, { listId, page, perPage })) as Record<string, unknown>;
          const sl = raw.subjectList as { pager?: never; items?: never[] } | undefined;
          const items = (sl?.items ?? (raw.items as never[] | undefined) ?? []) as never[];
          return ok({
            items: items.slice(0, perPage).map((s2) => {
              const c = toCard(s2);
              return { ...c, poster: maskImageUrl(b, c.poster) };
            }),
          });
        }
        const data = await upRankingList(cfg, { channelId: intParam(q, "channel_id", 2), page, perPage });
        return ok({
          pageInfo: toPager(data.pager, page, perPage),
          items: (data.items ?? []).map((s) => {
            const c = toCard(s);
            return { ...c, poster: maskImageUrl(b, c.poster) };
          }),
        });
      }

      let m: RegExpMatchArray | null;

      if ((m = p.match(/^\/api\/related\/([^/]+)$/))) {
        const idOrPath = decodeURIComponent(m[1]);
        const page = intParam(q, "page", 1, 1, 100);
        const perPage = intParam(q, "per_page", 12, 1, 50);
        const { subjectId } = await resolveIdentity(cfg, idOrPath);
        const data = await upRelated(cfg, { subjectId, page, perPage });
        return ok({
          items: (data.items ?? []).map((s) => {
            const c = toCard(s);
            return { ...c, poster: maskImageUrl(b, c.poster) };
          }),
        });
      }

      if ((m = p.match(/^\/api\/staff\/([^/]+)\/works$/))) {
        const staffId = decodeURIComponent(m[1]);
        const page = intParam(q, "page", 1, 1, 100);
        const perPage = intParam(q, "per_page", 20, 1, 50);
        const data = await upStaffWorks(cfg, { staffId, page, perPage });
        return ok({
          pageInfo: toPager(data.pager, page, perPage),
          items: (data.items ?? []).map((s) => {
            const c = toCard(s);
            return { ...c, poster: maskImageUrl(b, c.poster) };
          }),
        });
      }

      if ((m = p.match(/^\/api\/staff\/([^/]+)$/))) {
        const staffId = decodeURIComponent(m[1]);
        const data = await upStaff(cfg, staffId);
        const s = data.staff ?? {};
        return ok({
          id: s.staffId ?? staffId,
          name: s.name ?? null,
          role: s.staffType ?? null,
          bio: s.description ?? null,
          photo: maskImageUrl(b, s.avatarUrl ?? null),
        });
      }

      if ((m = p.match(/^\/api\/(title|seasons|streams|subtitles|play|download|view|player)\/([^/]+)$/))) {
        const kind = m[1];
        const idOrPath = decodeURIComponent(m[2]);
        const season = intParam(q, "season", 0, 0, 1000);
        const episode = intParam(q, "episode", 0, 0, 10000);
        const requested = strParam(q, "resolution") ?? "best";

        if (kind === "download" || kind === "view") return await download(request, env.DOWNLOADS, idOrPath, season, episode, requested, kind === "view");

        if (kind === "title") {
          const { detail } = await resolveIdentity(cfg, idOrPath);
          const card = toCard(detail.subject);
          return ok({
            title: { ...card, poster: maskImageUrl(b, card.poster) },
            seasons: toSeasons(detail.resource?.seasons),
            stars: (detail.stars ?? []).map((s) => ({
              id: s.staffId ?? null,
              name: s.name ?? null,
              character: s.character ?? null,
              photo: maskImageUrl(b, s.avatarUrl ?? null),
            })),
            dubs: detail.subject.dubs ?? [],
          });
        }

        if (kind === "seasons") {
          const { detail } = await resolveIdentity(cfg, idOrPath);
          return ok({ id: detail.subject.subjectId, title: detail.subject.title, seasons: toSeasons(detail.resource?.seasons) });
        }

        if (kind === "streams" || kind === "player" || kind === "play") {
          const { subjectId, detailPath, detail } = await resolveIdentity(cfg, idOrPath);
          const play = await upPlay(cfg, { subjectId, detailPath, season, episode });
          const mp4 = toStreams(play.streams, b, subjectId, season, episode);
          const dash = toStreams(play.dash, b, subjectId, season, episode);
          const hls = toStreams(play.hls, b, subjectId, season, episode);
          const all = [...mp4, ...dash, ...hls];
          const best = pickBestStream(all, requested);
          const maxResolution = bestResolutionNum(all);
          const playerUrl = (res: string) =>
            `${origin}/api/player/${encodeURIComponent(subjectId)}?season=${season}&episode=${episode}&resolution=${encodeURIComponent(res)}`;

          if (kind === "play") {
            if (!best) {
              return fail("no playable stream found for this title/episode", 404, { vipLocked: play.vipLocked });
            }
            const target = playerUrl(best.resolution);
            return new Response(null, { status: 302, headers: { location: target, ...CORS_HEADERS } });
          }

          if (kind === "player") {
            const seen = new Set<string>();
            const encStreams: EncryptedStream[] = [];
            for (const s of all.filter((x) => x.url)) {
              if (seen.has(s.resolution)) continue;
              seen.add(s.resolution);
              const direct = s.url ? (play.streams ?? []).concat(play.dash ?? [], play.hls ?? []).find((u) => u.resolutions === s.resolution)?.url : undefined;
              if (!direct) continue;
              const { b: blob, k } = encryptUrl(direct);
              encStreams.push({ resolution: s.resolution, resolutionNum: s.resolutionNum, format: s.format, b: blob, k });
            }
            if (!encStreams.length) {
              return fail("no playable stream found for this title/episode", 404, { vipLocked: play.vipLocked });
            }
            return new Response(
              playerPage(origin, {
                id: subjectId, season, episode, resolution: requested,
                title: detail.subject.title,
                poster: maskImageUrl(b, detail.subject.cover?.url ?? null),
                maxResolution,
                streams: encStreams,
                autoDownload: strParam(q, "dl") !== null,
              }),
              { headers: { "content-type": "text/html; charset=utf-8", ...CORS_HEADERS } },
            );
          }

          return ok({
            id: subjectId,
            detailPath,
            title: detail.subject.title,
            season,
            episode,
            hasResource: play.hasResource,
            vipLocked: play.vipLocked,
            maxResolution,
            bestStream: best,
            streams: mp4,
            dash,
            hls,
          });
        }

        const { subjectId, detailPath } = await resolveIdentity(cfg, idOrPath);
        const play = await upPlay(cfg, { subjectId, detailPath, season, episode });
        const firstWithUrl = (play.streams ?? []).find((s) => s.url) ?? (play.streams ?? [])[0];
        if (!firstWithUrl) return fail("no stream found, so no subtitles either", 404);
        const caps = await upCaptions(cfg, { resourceId: firstWithUrl.id, subjectId, detailPath });
        return ok({ id: subjectId, season, episode, subtitles: toSubtitles(caps.captions, b) });
      }

      if (p === "/api/watch") {
        const query = strParam(q, "q");
        const idParam = strParam(q, "id");
        const season = intParam(q, "season", 0, 0, 1000);
        const episode = intParam(q, "episode", 0, 0, 10000);
        const requested = strParam(q, "resolution") ?? "best";

        let idOrPath = idParam;
        if (!idOrPath && query) {
          const s = await upSearch(cfg, { q: query, page: 1, perPage: 5, subjectType: 0 });
          const first = (s.items ?? []).find((x) => x.hasResource) ?? (s.items ?? [])[0];
          if (!first) return fail("nothing found in search", 404);
          idOrPath = first.subjectId;
        }
        if (!idOrPath) return fail("q= or id= is required");

        const { subjectId, detailPath, detail } = await resolveIdentity(cfg, idOrPath);
        const isSeries = detail.subject.subjectType === 2;
        const seasons = toSeasons(detail.resource?.seasons);
        const se = isSeries && season === 0 ? (seasons[0]?.season ?? 1) : season;
        const ep = isSeries && episode === 0 ? 1 : episode;

        const play = await upPlay(cfg, { subjectId, detailPath, season: se, episode: ep });
        const mp4 = toStreams(play.streams, b, subjectId, se, ep);
        const dash = toStreams(play.dash, b, subjectId, se, ep);
        const hls = toStreams(play.hls, b, subjectId, se, ep);
        const all = [...mp4, ...dash, ...hls];
        const best = pickBestStream(all, requested);
        const maxResolution = bestResolutionNum(all);

        let subtitles: ReturnType<typeof toSubtitles> = [];
        if (best) {
          try {
            const caps = await upCaptions(cfg, { resourceId: best.id, subjectId, detailPath });
            subtitles = toSubtitles(caps.captions, b);
          } catch {
            subtitles = [];
          }
        }

        const card = toCard(detail.subject);
        return ok({
          title: { ...card, poster: maskImageUrl(b, card.poster) },
          seasons,
          picked: { season: se, episode: ep },
          maxResolution,
          bestStream: best,
          streams: mp4,
          subtitles,
          playUrl: best
            ? `${origin}/api/player/${encodeURIComponent(subjectId)}?season=${se}&episode=${ep}&resolution=${encodeURIComponent(best.resolution)}`
            : null,
        });
      }

      if ((m = p.match(/^\/api\/media\/([^/]+)$/))) {
        const idOrPath = decodeURIComponent(m[1]);
        const season = intParam(q, "season", 0, 0, 1000);
        const episode = intParam(q, "episode", 0, 0, 10000);
        const requested = strParam(q, "resolution") ?? "best";

        type Resolved = { url: string; title: string; ext: string; resolution: string };
        const ckey = `media:${idOrPath}:${season}:${episode}:${requested}`;
        let resolved = cacheGet<Resolved>(ckey);
        if (!resolved) {
          const { subjectId, detailPath, detail } = await resolveIdentity(cfg, idOrPath);
          const play = await upPlay(cfg, { subjectId, detailPath, season, episode });
          const mp4 = toStreams(play.streams, b, subjectId, season, episode);
          const dash = toStreams(play.dash, b, subjectId, season, episode);
          const hls = toStreams(play.hls, b, subjectId, season, episode);
          const best = pickBestStream([...mp4, ...dash, ...hls], requested);
          if (!best?.url) {
            return fail("no playable stream found for this title/episode", 404, { vipLocked: play.vipLocked });
          }
          const directSrc = (play.streams ?? []).concat(play.dash ?? [], play.hls ?? []).find((u) => u.resolutions === best.resolution && u.url);
          if (!directSrc?.url) {
            return fail("no playable stream found for this title/episode", 404);
          }
          const ext = best.format === "DASH" ? "mpd" : best.format === "HLS" ? "m3u8" : "mp4";
          resolved = { url: directSrc.url, title: detail.subject.title, ext, resolution: best.resolution };
          cacheSet(ckey, resolved, 10 * 60 * 1000);
        }

        const proxied = await proxyMedia(cfg, resolved.url, request, {});
        if (proxied.status < 400) return proxied;
        try {
          proxied.body?.cancel();
        } catch {
          void 0;
        }
        const accept = request.headers.get("accept") ?? "";
        if (accept.includes("text/html")) {
          return new Response(null, {
            status: 302,
            headers: {
              location: `${origin}/api/player/${encodeURIComponent(idOrPath)}?season=${season}&episode=${episode}&resolution=${encodeURIComponent(requested)}`,
              ...CORS_HEADERS,
            },
          });
        }
        return fail("stream delivery temporarily unavailable, use /api/player/:id to play", 502);
      }

      if (p === "/api/subtitle") {
        const u = strParam(q, "u");
        if (!u) return fail("u= is required (masked subtitle token)");
        let srcUrl: string;
        try {
          srcUrl = b64urlDecode(u);
        } catch {
          return fail("u could not be decoded");
        }
        if (!/^https:\/\//.test(srcUrl)) return fail("invalid subtitle url");
        const format = strParam(q, "format") === "vtt" ? "vtt" : "srt";
        return proxySubtitle(cfg, srcUrl, format);
      }

      if (p === "/api/image") {
        const u = strParam(q, "u");
        if (!u) return fail("u= is required (masked image token)");
        let srcUrl: string;
        try {
          srcUrl = b64urlDecode(u);
        } catch {
          return fail("u could not be decoded");
        }
        if (!/^https:\/\//.test(srcUrl)) return fail("invalid image url");
        return proxyImage(cfg, srcUrl);
      }

      return fail("not found, see /api for the endpoint list", 404);
    } catch (e) {
      if (e instanceof UpstreamError) {
        const status = e.status >= 400 && e.status < 600 ? e.status : 502;
        return fail(`service error: ${e.message}`, status, e.upstreamCode !== undefined ? { code: e.upstreamCode } : undefined);
      }
      const msg = e instanceof Error ? e.message : "unknown error";
      return fail(msg, 500);
    }
  },
};
