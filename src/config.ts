export interface Env {
  DOWNLOADS?: R2Bucket;
  UPSTREAM_API_BASE?: string;
  UPSTREAM_WEB_BASE?: string;
  UPSTREAM_WEB_HOST?: string;
  TIMEZONE?: string;
  LANGUAGE?: string;
}

export interface Config {
  apiBase: string;
  webBase: string;
  webHost: string;
  timezone: string;
  language: string;
  userAgent: string;
}

export function getConfig(env: Env): Config {
  const webBase = (env.UPSTREAM_WEB_BASE ?? "https://movieboxhd.net").replace(/\/+$/, "");
  return {
    apiBase: (env.UPSTREAM_API_BASE ?? "https://h5-api.aoneroom.com").replace(/\/+$/, ""),
    webBase,
    webHost: env.UPSTREAM_WEB_HOST ?? new URL(webBase).host,
    timezone: env.TIMEZONE ?? "Asia/Dhaka",
    language: env.LANGUAGE ?? "en",
    userAgent:
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
  };
}
