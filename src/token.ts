import type { Config } from "./config";
import { md5Hex } from "./md5";
import { rawRequest } from "./rawhttp";

export interface TokenInfo {
  token: string;
  expiresAt: number;
  aid: string;
}

let cached: TokenInfo | null = null;
let inflight: Promise<TokenInfo> | null = null;

function jwtExp(token: string): number {
  try {
    const payload = JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
    if (typeof payload.exp === "number") return payload.exp;
  } catch {
    void 0;
  }
  return Math.floor(Date.now() / 1000) + 3600;
}

export function makeClientToken(): string {
  const ts = Math.floor(Date.now() / 1000);
  const rev = String(ts).split("").reverse().join("");
  return `${ts},${md5Hex(rev)}`;
}

async function fetchNewToken(cfg: Config): Promise<TokenInfo> {
  const url = `${cfg.apiBase}/wefeed-h5api-bff/home?host=${encodeURIComponent(cfg.webHost)}`;
  const res = await rawRequest(url, {
    headers: [
      ["accept", "application/json"],
      ["content-type", "application/json"],
      ["user-agent", cfg.userAgent],
      ["x-client-info", JSON.stringify({ timezone: cfg.timezone })],
      ["x-request-lang", cfg.language],
      ["x-client-token", makeClientToken()],
      ["x-vip-restrict", "0"],
      ["x-no-high-risk-restrict", "0"],
      ["x-watch-restrict", "0"],
      ["x-u-aid", crypto.randomUUID()],
      ["referer", `${cfg.webBase}/`],
    ],
  });
  const xu = res.headers["x-user"];
  if (!xu) throw new Error(`could not establish a session (HTTP ${res.status})`);
  let token: string;
  try {
    token = JSON.parse(xu).token;
  } catch {
    throw new Error("could not read the session");
  }
  if (!token) throw new Error("received an empty session");
  return {
    token,
    expiresAt: jwtExp(token),
    aid: crypto.randomUUID(),
  };
}

export async function getToken(cfg: Config, forceRefresh = false): Promise<TokenInfo> {
  const now = Math.floor(Date.now() / 1000);
  if (!forceRefresh && cached && cached.expiresAt - 300 > now) return cached;
  if (inflight && !forceRefresh) return inflight;
  inflight = fetchNewToken(cfg)
    .then((t) => {
      cached = t;
      inflight = null;
      return t;
    })
    .catch((e) => {
      inflight = null;
      throw e;
    });
  return inflight;
}

export function tokenStatus(): { hasToken: boolean; expiresInSeconds: number | null } {
  if (!cached) return { hasToken: false, expiresInSeconds: null };
  return {
    hasToken: true,
    expiresInSeconds: cached.expiresAt - Math.floor(Date.now() / 1000),
  };
}
