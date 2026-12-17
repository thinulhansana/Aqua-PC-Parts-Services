#!/usr/bin/env node
/**
 * Verifies that Meta/WhatsApp can fetch the public marketing assets and the
 * Commerce catalog feed. Run after every deploy:
 *
 *   npm run check:marketing
 *   MARKETING_BASE_URL=https://example.com/marketing npm run check:marketing
 *   MARKETING_BASE_URL=http://localhost:3100/marketing META_CATALOG_URL=http://localhost:3100/api/meta/catalog npm run check:marketing
 */
import { readFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const manifestPath = path.join(root, "public", "marketing", "manifest.json");
const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
const base =
  process.env.MARKETING_BASE_URL ||
  manifest.publicBaseUrl ||
  "https://aquapcservices.pages.dev/marketing";
const normalizedBase = base.replace(/\/$/, "");
const siteBase = normalizedBase.replace(/\/marketing$/, "");
const feedUrl =
  process.env.META_CATALOG_URL ||
  (process.env.MARKETING_BASE_URL
    ? `${siteBase}/api/meta/catalog`
    : manifest.catalogFeedUrl);

const results = [];

function isAccessRedirect(status, location) {
  return (
    (status === 301 || status === 302 || status === 303 || status === 307 || status === 308) &&
    typeof location === "string" &&
    location.includes("cloudflareaccess.com")
  );
}

async function request(url, { method = "GET" } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  try {
    return await fetch(url, {
      method,
      redirect: "manual",
      signal: controller.signal,
      headers: {
        "User-Agent": "AquaPC-MarketingCheck/1.0 (+https://aquapcservices.pages.dev)",
        Accept: "*/*",
      },
    });
  } finally {
    clearTimeout(timer);
  }
}

function record(name, url, ok, detail) {
  results.push({ name, url, ok, detail });
  const icon = ok ? "PASS" : "FAIL";
  console.log(`${icon}  ${name}`);
  console.log(`      ${url}`);
  if (detail) console.log(`      ${detail}`);
}

function csvRows(text) {
  let rows = 0;
  let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (ch === '"') {
      if (quoted && text[i + 1] === '"') {
        i += 1;
      } else {
        quoted = !quoted;
      }
    } else if (ch === "\n" && !quoted) {
      rows += 1;
    }
  }
  if (!quoted && text.length && !text.endsWith("\n")) rows += 1;
  return rows;
}

async function checkAsset(name, asset) {
  const url = `${normalizedBase}/${asset.path.replace(/^\//, "")}`;
  try {
    let res = await request(url, { method: "HEAD" });
    if (res.status === 405 || res.status === 501) {
      res = await request(url, { method: "GET" });
    }
    const location = res.headers.get("location");
    const contentType = (res.headers.get("content-type") || "").toLowerCase();
    const length = Number(res.headers.get("content-length") || 0);

    if (isAccessRedirect(res.status, location)) {
      record(
        name,
        url,
        false,
        `Blocked by Cloudflare Access (${res.status} -> ${location}). Add a Bypass policy for /marketing.`
      );
      return;
    }
    if (res.status !== 200) {
      record(name, url, false, `HTTP ${res.status}${location ? ` -> ${location}` : ""}`);
      return;
    }
    if (asset.type && !contentType.startsWith(asset.type.split(";")[0])) {
      record(name, url, false, `Expected ${asset.type}, received ${contentType || "unknown"}`);
      return;
    }
    if (asset.type === "video/mp4" && length > 0 && length > 100 * 1024 * 1024) {
      record(name, url, false, `Video is ${(length / 1024 / 1024).toFixed(1)} MB; Meta prefers < 100 MB.`);
      return;
    }
    record(
      name,
      url,
      true,
      `${contentType}${length ? ` · ${(length / 1024).toFixed(1)} KB` : ""}`
    );
  } catch (err) {
    record(name, url, false, err instanceof Error ? err.message : String(err));
  }
}

async function checkFeed() {
  const url = feedUrl;
  try {
    const res = await request(url);
    const location = res.headers.get("location");
    const contentType = (res.headers.get("content-type") || "").toLowerCase();
    if (isAccessRedirect(res.status, location)) {
      record(
        "Meta Commerce catalog feed",
        url,
        false,
        `Blocked by Cloudflare Access (${res.status} -> ${location}). Add a Bypass policy for /api/meta/catalog.`
      );
      return;
    }
    if (res.status !== 200) {
      record("Meta Commerce catalog feed", url, false, `HTTP ${res.status}${location ? ` -> ${location}` : ""}`);
      return;
    }
    if (!contentType.includes("text/csv")) {
      record("Meta Commerce catalog feed", url, false, `Expected text/csv, received ${contentType || "unknown"}`);
      return;
    }
    const text = await res.text();
    const rows = csvRows(text) - 1;
    const header = text.split(/\r?\n/, 1)[0] || "";
    if (!header.toLowerCase().includes("id") || !header.toLowerCase().includes("title")) {
      record("Meta Commerce catalog feed", url, false, `Unexpected header: ${header.slice(0, 120)}`);
      return;
    }
    if (rows < 1000) {
      record("Meta Commerce catalog feed", url, false, `Only ${rows} data rows; expected 1,736.`);
      return;
    }
    record("Meta Commerce catalog feed", url, true, `text/csv · ${rows} data rows`);
  } catch (err) {
    record("Meta Commerce catalog feed", url, false, err instanceof Error ? err.message : String(err));
  }
}

async function checkStaticCsv() {
  const url = `${siteBase}/meta-commerce-catalog.csv`;
  try {
    let res = await request(url, { method: "HEAD" });
    if (res.status === 405 || res.status === 501) {
      res = await request(url, { method: "GET" });
    }
    const location = res.headers.get("location");
    if (isAccessRedirect(res.status, location)) {
      record("Static catalog CSV fallback", url, false, "Blocked by Cloudflare Access.");
      return;
    }
    record(
      "Static catalog CSV fallback",
      url,
      res.status === 200,
      res.status === 200 ? res.headers.get("content-type") || "OK" : `HTTP ${res.status}`
    );
  } catch (err) {
    record("Static catalog CSV fallback", url, false, err instanceof Error ? err.message : String(err));
  }
}

console.log(`\nAqua PC Marketing asset check`);
console.log(`Base: ${normalizedBase}\n`);

for (const [key, asset] of Object.entries(manifest.assets || {})) {
  await checkAsset(key, asset);
}
await checkFeed();
await checkStaticCsv();

const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} checks passed.`);
if (failed.length) {
  console.error("\nBlocking issues:");
  for (const item of failed) console.error(`- ${item.name}: ${item.detail}`);
  process.exitCode = 1;
} else {
  console.log("All public marketing assets are reachable by Meta.");
}
