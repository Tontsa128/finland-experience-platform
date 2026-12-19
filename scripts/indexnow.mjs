#!/usr/bin/env node
/**
 * Notify IndexNow (Bing, Yandex, Seznam, Naver…) about changed URLs so
 * they are crawled quickly instead of waiting for the next sitemap pass.
 *
 * Usage:
 *   node scripts/indexnow.mjs                 # submit every sitemap URL
 *   node scripts/indexnow.mjs <url> [url...]  # submit specific URLs
 *
 * Environment:
 *   NEXT_PUBLIC_SITE_URL  canonical site origin (default: Vercel URL)
 *   INDEXNOW_KEY          override the key (default: key file in public/)
 */
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://finland-experience-platform.vercel.app").replace(/\/$/, "");
const host = new URL(siteUrl).host;

async function findKey() {
  if (process.env.INDEXNOW_KEY) return process.env.INDEXNOW_KEY;
  const files = await readdir(path.resolve("public"));
  const keyFile = files.find((file) => /^[a-f0-9]{32}\.txt$/.test(file));
  if (!keyFile) throw new Error("No IndexNow key file found in public/ and INDEXNOW_KEY is not set.");
  return (await readFile(path.resolve("public", keyFile), "utf8")).trim();
}

async function sitemapUrls() {
  const response = await fetch(siteUrl + "/sitemap.xml");
  if (!response.ok) throw new Error(`Sitemap fetch failed: HTTP ${response.status}`);
  const xml = await response.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
}

const key = await findKey();
const args = process.argv.slice(2);
const urlList = (args.length ? args : await sitemapUrls()).filter((url) => url.startsWith(siteUrl));
if (!urlList.length) throw new Error("No URLs to submit for host " + host);

// IndexNow accepts at most 10,000 URLs per request.
for (let i = 0; i < urlList.length; i += 10000) {
  const batch = urlList.slice(i, i + 10000);
  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host, key, keyLocation: `${siteUrl}/${key}.txt`, urlList: batch }),
  });
  console.log(`IndexNow: submitted ${batch.length} URLs for ${host}, HTTP ${response.status}`);
  if (!response.ok && response.status !== 202) {
    console.error(await response.text());
    process.exitCode = 1;
  }
}
