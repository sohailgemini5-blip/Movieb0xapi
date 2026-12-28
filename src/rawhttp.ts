import { connect } from "cloudflare:sockets";

export interface RawResponse {
  status: number;
  headers: Record<string, string>;
  body: string;
}

export interface RawRequestOptions {
  method?: string;
  headers: Array<[string, string]>;
  body?: string;
  insecure?: boolean;
}

async function readAll(readable: ReadableStream<Uint8Array>): Promise<Uint8Array> {
  const reader = readable.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    total += value.length;
  }
  const out = new Uint8Array(total);
  let off = 0;
  for (const c of chunks) {
    out.set(c, off);
    off += c.length;
  }
  return out;
}

function dechunk(raw: Uint8Array): Uint8Array {
  const dec = new TextDecoder();
  const parts: Uint8Array[] = [];
  let pos = 0;
  for (;;) {
    let nl = -1;
    for (let i = pos; i < raw.length - 1; i++) {
      if (raw[i] === 13 && raw[i + 1] === 10) {
        nl = i;
        break;
      }
    }
    if (nl < 0) break;
    const sizeStr = dec.decode(raw.subarray(pos, nl)).trim().split(";")[0];
    const size = parseInt(sizeStr, 16);
    if (!Number.isFinite(size) || size === 0) break;
    parts.push(raw.subarray(nl + 2, nl + 2 + size));
    pos = nl + 2 + size + 2;
  }
  let total = 0;
  for (const p of parts) total += p.length;
  const out = new Uint8Array(total);
  let off = 0;
  for (const p of parts) {
    out.set(p, off);
    off += p.length;
  }
  return out;
}

export async function rawRequest(urlStr: string, opts: RawRequestOptions): Promise<RawResponse> {
  const url = new URL(urlStr);
  const host = url.hostname;
  const port = url.port ? Number(url.port) : 443;
  const path = url.pathname + url.search;

  const enc = new TextEncoder();
  const chunks: number[] = [];
  const push = (s: string) => {
    for (const b of enc.encode(s)) chunks.push(b);
  };
  push(`${opts.method ?? "GET"} ${path} HTTP/1.1\r\n`);
  push(`host: ${host}\r\n`);
  push("connection: close\r\n");
  push("accept-encoding: identity\r\n");
  for (const [name, value] of opts.headers) {
    push(`${name}: `);
    for (const ch of value) {
      const cp = ch.codePointAt(0)!;
      if (cp <= 0xff) chunks.push(cp);
      else for (const b of enc.encode(ch)) chunks.push(b);
    }
    push("\r\n");
  }
  const bodyBytes = opts.body ? enc.encode(opts.body) : new Uint8Array(0);
  if (bodyBytes.length > 0) push(`content-length: ${bodyBytes.length}\r\n`);
  push("\r\n");
  for (const b of bodyBytes) chunks.push(b);
  const reqBytes = new Uint8Array(chunks);

  const socket = connect(`${host}:${port}`, {
    secureTransport: opts.insecure ? "off" : "on",
    allowHalfOpen: false,
  });
  const writer = socket.writable.getWriter();
  await writer.write(reqBytes);

  const raw = await readAll(socket.readable);

  let sep = -1;
  for (let i = 0; i < raw.length - 3; i++) {
    if (raw[i] === 13 && raw[i + 1] === 10 && raw[i + 2] === 13 && raw[i + 3] === 10) {
      sep = i;
      break;
    }
  }
  if (sep < 0) throw new Error(`malformed HTTP response: got ${raw.length} bytes`);
  const dec = new TextDecoder();
  const headText = dec.decode(raw.subarray(0, sep));
  let bodyRaw = raw.subarray(sep + 4);

  const lines = headText.split("\r\n");
  const status = Number(lines[0].split(" ")[1]) || 0;
  const headers: Record<string, string> = {};
  for (let i = 1; i < lines.length; i++) {
    const idx = lines[i].indexOf(":");
    if (idx > 0) headers[lines[i].slice(0, idx).trim().toLowerCase()] = lines[i].slice(idx + 1).trim();
  }
  if ((headers["transfer-encoding"] ?? "").toLowerCase().includes("chunked")) {
    bodyRaw = dechunk(bodyRaw);
  }
  return { status, headers, body: dec.decode(bodyRaw) };
}
