import type { Config } from "./config";
import { getToken } from "./token";
import { rawRequest } from "./rawhttp";

export interface UpstreamImage {
  url?: string;
  width?: number;
  height?: number;
  [k: string]: unknown;
}

export interface UpstreamStaff {
  staffId?: string;
  staffType?: number | string[];
  name?: string;
  character?: string;
  avatarUrl?: string;
  description?: string;
}

export interface UpstreamSubject {
  subjectId: string;
  subjectType: number;
  title: string;
  description?: string;
  releaseDate?: string;
  duration?: number;
  genre?: string;
  cover?: UpstreamImage;
  countryName?: string;
  imdbRatingValue?: string;
  imdbRatingCount?: number;
  subtitles?: string;
  hasResource?: boolean;
  detailPath?: string;
  staffList?: UpstreamStaff[];
  trailer?: { videoAddress?: { url?: string; duration?: number }; cover?: UpstreamImage };
  dubs?: Array<{ lanName?: string; lanCode?: string; original?: boolean; detailPath?: string; subjectId?: string }>;
  corner?: string;
  [k: string]: unknown;
}

export interface UpstreamSeason {
  se: number;
  maxEp: number;
  allEp?: string;
  resolutions?: Array<{ resolution: number; epNum: number }>;
}

export interface UpstreamDetail {
  subject: UpstreamSubject;
  stars?: UpstreamStaff[];
  resource?: { seasons?: UpstreamSeason[]; source?: string; uploadBy?: string };
  metadata?: Record<string, unknown>;
  accessStrategy?: Record<string, unknown>;
  [k: string]: unknown;
}

export interface UpstreamStream {
  format: string;
  id: string;
  url: string;
  resolutions: string;
  size: string;
  duration: number;
  codecName: string;
  signCookie?: string;
  signHeaderKey?: string;
  vipLocked: boolean;
}

export interface UpstreamPlay {
  streams: UpstreamStream[];
  dash: UpstreamStream[];
  hls: UpstreamStream[];
  hasResource: boolean;
  vipLocked: boolean;
  codecPriority?: string[];
  playConfig?: { adFree?: boolean; maxResolution?: number };
  [k: string]: unknown;
}

export interface UpstreamCaption {
  id: string;
  lan: string;
  lanName: string;
  url: string;
  size?: string;
  delay?: number;
}

export interface Envelope<T> {
  code: number;
  message: string;
  reason?: string;
  data: T;
}

export interface Pager {
  hasMore?: boolean;
  nextPage?: string;
  page?: string;
  perPage?: string;
  totalCount?: number;
}

export class UpstreamError extends Error {
  upstreamCode?: number;
  status: number;
  constructor(message: string, status = 502, upstreamCode?: number) {
    super(message);
    this.name = "UpstreamError";
    this.status = status;
    this.upstreamCode = upstreamCode;
  }
}

const H5SEC = "h5sec ";

interface CallOptions {
  method?: "GET" | "POST";
  body?: unknown;
  h5sec?: boolean;
  referer?: string;
  retried?: boolean;
}

async function call<T>(cfg: Config, path: string, opts: CallOptions = {}): Promise<T> {
  const t = await getToken(cfg, opts.retried === true);
  const headers: Record<string, string> = {
    accept: "application/json",
    "content-type": "application/json",
    "user-agent": cfg.userAgent,
    authorization: `Bearer ${t.token}`,
    "x-client-info": JSON.stringify({ timezone: cfg.timezone }),
    "x-request-lang": cfg.language,
    "x-vip-restrict": "0",
    "x-no-high-risk-restrict": "0",
    "x-watch-restrict": "0",
    "x-u-aid": t.aid,
    referer: opts.referer ?? `${cfg.webBase}/`,
  };
  if (opts.h5sec) headers["x-fetc-url"] = H5SEC;

  const res = await rawRequest(`${cfg.apiBase}${path}`, {
    method: opts.method ?? "GET",
    headers: Object.entries(headers),
    body: opts.body !== undefined ? JSON.stringify(opts.body) : undefined,
  });

  let env: Envelope<T> | null = null;
  try {
    env = JSON.parse(res.body) as Envelope<T>;
  } catch {
    throw new UpstreamError(`service returned an unexpected response (${res.status})`, res.status);
  }

  const tokenDead =
    res.status === 441 ||
    env.code === 441 ||
    /invalid token|miss token|token/i.test(`${env.message} ${env.reason ?? ""}`);
  if (tokenDead && !opts.retried) {
    return call<T>(cfg, path, { ...opts, retried: true });
  }

  if (env.code !== 0) {
    throw new UpstreamError(env.message || env.reason || `service error ${env.code}`, res.status, env.code);
  }
  return env.data;
}

function playReferer(cfg: Config, detailPath: string, subjectId: string): string {
  return `${cfg.webBase}/play/${encodeURIComponent(detailPath)}?id=${encodeURIComponent(subjectId)}&type=%2Fmovie%2Fdetail&lang=${cfg.language}`;
}

export async function upHome(cfg: Config): Promise<unknown> {
  return call(cfg, `/wefeed-h5api-bff/home?host=${encodeURIComponent(cfg.webHost)}`);
}

export async function upSearch(
  cfg: Config,
  p: { q: string; page: number; perPage: number; subjectType: number },
): Promise<{ pager?: Pager; items?: UpstreamSubject[] }> {
  return call(cfg, "/wefeed-h5api-bff/subject/search", {
    method: "POST",
    body: { keyword: p.q, page: p.page, perPage: p.perPage, subjectType: p.subjectType },
  });
}

export async function upSuggest(cfg: Config, keyword: string): Promise<unknown> {
  return call(cfg, "/wefeed-h5api-bff/subject/search-suggest", {
    method: "POST",
    body: { keyword, perPage: 10 },
  });
}

export async function upTrending(cfg: Config): Promise<{
  everyoneSearch?: Array<{ title: string }>;
  hot?: Array<{ category?: string; name?: string; items?: UpstreamSubject[] }>;
}> {
  return call(cfg, "/wefeed-h5api-bff/subject/everyone-search");
}

export async function upBrowse(
  cfg: Config,
  body: Record<string, unknown>,
): Promise<{ pager?: Pager; items?: UpstreamSubject[] }> {
  return call(cfg, "/wefeed-h5api-bff/subject/filter", { method: "POST", body });
}

export async function upRankingList(
  cfg: Config,
  p: { channelId: number; page: number; perPage: number },
): Promise<{ pager?: Pager; items?: UpstreamSubject[] }> {
  return call(cfg, `/wefeed-h5api-bff/rec-ranking-list?channelId=${p.channelId}&page=${p.page}&perPage=${p.perPage}`);
}

export async function upRanking(
  cfg: Config,
  p: { listId: string; page: number; perPage: number },
): Promise<unknown> {
  return call(
    cfg,
    `/wefeed-h5api-bff/ranking-list/content?id=${encodeURIComponent(p.listId)}&page=${p.page}&perPage=${p.perPage}`,
  );
}

export async function upDetail(cfg: Config, idOrPath: string): Promise<UpstreamDetail> {
  const param = /^\d+$/.test(idOrPath)
    ? `subjectId=${encodeURIComponent(idOrPath)}`
    : `detailPath=${encodeURIComponent(idOrPath)}`;
  return call(cfg, `/wefeed-h5api-bff/detail?${param}`, { h5sec: true });
}

export async function upRelated(
  cfg: Config,
  p: { subjectId: string; page: number; perPage: number },
): Promise<{ items?: UpstreamSubject[] }> {
  return call(cfg, `/wefeed-h5api-bff/subject/detail-rec?subjectId=${p.subjectId}&page=${p.page}&perPage=${p.perPage}`);
}

export async function upStaff(
  cfg: Config,
  staffId: string,
): Promise<{ staff?: UpstreamStaff & { description?: string } }> {
  return call(cfg, `/wefeed-h5api-bff/staff-detail?staffId=${encodeURIComponent(staffId)}`);
}

export async function upStaffWorks(
  cfg: Config,
  p: { staffId: string; page: number; perPage: number },
): Promise<{ pager?: Pager; items?: UpstreamSubject[] }> {
  return call(
    cfg,
    `/wefeed-h5api-bff/staff/subject-list?staffId=${p.staffId}&page=${p.page}&perPage=${p.perPage}`,
  );
}

export async function upPlay(
  cfg: Config,
  p: { subjectId: string; detailPath: string; season: number; episode: number },
): Promise<UpstreamPlay> {
  const q = new URLSearchParams({
    subjectId: p.subjectId,
    se: String(p.season),
    ep: String(p.episode),
    detailPath: p.detailPath,
    streamSignType: "1",
  });
  return call(cfg, `/wefeed-h5api-bff/subject/play?${q}`, {
    h5sec: true,
    referer: playReferer(cfg, p.detailPath, p.subjectId),
  });
}

export async function upCaptions(
  cfg: Config,
  p: { resourceId: string; subjectId: string; detailPath: string },
): Promise<{ captions?: UpstreamCaption[] }> {
  const q = new URLSearchParams({
    format: "MP4",
    id: p.resourceId,
    subjectId: p.subjectId,
    detailPath: p.detailPath,
  });
  return call(cfg, `/wefeed-h5api-bff/subject/caption?${q}`);
}

export async function resolveIdentity(
  cfg: Config,
  idOrPath: string,
): Promise<{ subjectId: string; detailPath: string; detail: UpstreamDetail }> {
  const detail = await upDetail(cfg, idOrPath);
  const subjectId = detail.subject?.subjectId;
  const detailPath = (detail.subject?.detailPath as string) ?? (/^\d+$/.test(idOrPath) ? "" : idOrPath);
  if (!subjectId) throw new UpstreamError("content not found", 404);
  return { subjectId, detailPath, detail };
}
