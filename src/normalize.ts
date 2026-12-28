import type { Pager, UpstreamCaption, UpstreamSeason, UpstreamStream, UpstreamSubject } from "./upstream";
import { b64urlEncode } from "./http";

export function typeName(subjectType: number): string {
  switch (subjectType) {
    case 1: return "movie";
    case 2: return "series";
    case 6: return "music";
    default: return "other";
  }
}

export interface Card {
  id: string;
  type: string;
  title: string;
  description: string | null;
  releaseDate: string | null;
  durationSeconds: number | null;
  genre: string[];
  country: string | null;
  imdbRating: number | null;
  poster: string | null;
  detailPath: string | null;
  hasResource: boolean;
  subtitleLanguages: string[];
}

export function toCard(s: UpstreamSubject): Card {
  return {
    id: s.subjectId,
    type: typeName(s.subjectType),
    title: s.title,
    description: s.description || null,
    releaseDate: s.releaseDate || null,
    durationSeconds: s.duration || null,
    genre: (s.genre ?? "").split(",").map((g) => g.trim()).filter(Boolean),
    country: s.countryName || null,
    imdbRating: s.imdbRatingValue ? Number(s.imdbRatingValue) : null,
    poster: s.cover?.url ?? null,
    detailPath: s.detailPath ?? null,
    hasResource: s.hasResource ?? false,
    subtitleLanguages: (s.subtitles ?? "").split(",").map((x) => x.trim()).filter(Boolean),
  };
}

export interface SeasonInfo {
  season: number;
  maxEpisode: number;
  episodes: number[];
  resolutions: number[];
}

export function toSeasons(seasons: UpstreamSeason[] | undefined): SeasonInfo[] {
  if (!Array.isArray(seasons)) return [];
  return seasons.map((s) => ({
    season: s.se,
    maxEpisode: s.maxEp,
    episodes: s.maxEp > 0 ? Array.from({ length: s.maxEp }, (_, i) => i + 1) : [0],
    resolutions: (s.resolutions ?? []).map((r) => r.resolution).filter((r) => r > 0),
  }));
}

export interface UrlBuilder {
  origin: string;
}

export function maskMediaUrl(b: UrlBuilder, id: string, season: number, episode: number, resolution: string): string {
  const q = new URLSearchParams({ season: String(season), episode: String(episode), resolution });
  return `${b.origin}/api/player/${encodeURIComponent(id)}?${q}`;
}

export function maskSubtitleUrl(b: UrlBuilder, upstreamUrl: string): string {
  return `${b.origin}/api/subtitle?u=${b64urlEncode(upstreamUrl)}`;
}

export function maskImageUrl(b: UrlBuilder, upstreamUrl: string | null): string | null {
  if (!upstreamUrl) return null;
  return `${b.origin}/api/image?u=${b64urlEncode(upstreamUrl)}`;
}

export interface CleanStream {
  id: string;
  format: string;
  resolution: string;
  resolutionNum: number;
  codec: string;
  sizeBytes: number | null;
  durationSeconds: number | null;
  vipLocked: boolean;
  url: string | null;
}

function parseResolution(r: string): number {
  const n = Number(String(r).split(",")[0]);
  return Number.isFinite(n) ? n : 0;
}

export function toStreams(
  streams: UpstreamStream[] | undefined,
  b: UrlBuilder,
  id: string,
  season: number,
  episode: number,
): CleanStream[] {
  return (streams ?? []).map((s) => ({
    id: s.id,
    format: s.format,
    resolution: s.resolutions,
    resolutionNum: parseResolution(s.resolutions),
    codec: s.codecName,
    sizeBytes: s.size ? Number(s.size) : null,
    durationSeconds: s.duration || null,
    vipLocked: s.vipLocked,
    url: s.url && !s.vipLocked ? maskMediaUrl(b, id, season, episode, s.resolutions) : null,
  }));
}

export function pickBestStream(streams: CleanStream[], requested?: string | null): CleanStream | null {
  const playable = streams.filter((s) => s.url);
  if (playable.length === 0) return null;
  const want = (requested ?? "best").replace(/p$/i, "").toLowerCase();
  if (want && want !== "best") {
    const exact = playable.find((s) => s.resolution === want);
    if (exact) return exact;
  }
  return [...playable].sort((a, b) => {
    if (b.resolutionNum !== a.resolutionNum) return b.resolutionNum - a.resolutionNum;
    return a.format === "MP4" ? -1 : 1;
  })[0];
}

export function bestResolutionNum(streams: CleanStream[]): number | null {
  const playable = streams.filter((s) => s.url);
  if (playable.length === 0) return null;
  return Math.max(...playable.map((s) => s.resolutionNum));
}

export interface CleanSubtitle {
  id: string;
  language: string;
  languageName: string;
  url: string;
  sizeBytes: number | null;
}

export function toSubtitles(captions: UpstreamCaption[] | undefined, b: UrlBuilder): CleanSubtitle[] {
  return (captions ?? []).map((c) => ({
    id: c.id,
    language: c.lan,
    languageName: c.lanName,
    url: maskSubtitleUrl(b, c.url),
    sizeBytes: c.size ? Number(c.size) : null,
  }));
}

export interface CleanPage {
  page: number;
  perPage: number;
  total: number | null;
  hasMore: boolean;
}

export function toPager(p: Pager | undefined, fallbackPage: number, fallbackPerPage: number): CleanPage {
  return {
    page: Number(p?.page ?? fallbackPage) || fallbackPage,
    perPage: Number(p?.perPage ?? fallbackPerPage) || fallbackPerPage,
    total: p?.totalCount ?? null,
    hasMore: p?.hasMore ?? false,
  };
}
