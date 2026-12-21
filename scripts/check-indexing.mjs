import assert from "node:assert/strict";

const origin = process.argv[2] ?? "http://localhost:3024";
const canonicalOrigin = "https://www.kspottravel.com";
const locales = ["en"];
const retiredLocales = ["ja", "zh-hant", "zh", "ko", "es"];
const legacyPaths = [
  "/guide/korea-travel-etiquette", "/guide/money-cards-tax-refund",
  "/guide/booking-restaurants-catchtable", "/food/gwangjang-bindaetteok-alley",
  "/shows/vincenzo", "/spots/jumunjin-breakwater", "/shows/twenty-five-twenty-one",
  "/spots/bukchon-hanok-village", "/guide/sim-esim-apps",
];
let requests = 0;
async function get(path) {
  requests++;
  return fetch(new URL(path, origin), { redirect: "manual", signal: AbortSignal.timeout(30000) });
}
async function page(path, expectedCanonical = path, noindex = false) {
  const response = await get(path);
  assert.equal(response.status, 200, path);
  const html = await response.text();
  assert.equal(response.headers.get("x-robots-tag")?.includes("noindex") ?? false, false, path);
  assert.equal(html.match(/<link rel="canonical" href="([^"]+)"/)?.[1], canonicalOrigin + expectedCanonical, path);
  assert.equal(/<meta name="robots" content="[^"]*noindex/.test(html), noindex, path);
  return html;
}
for (const [from, to] of [
  ["/", "/en"], ["/?utm_source=indexing-check", "/en?utm_source=indexing-check"],
  ...legacyPaths.map(path => [path, `/en${path}`]),
  ["/zh/shows%E5%85%A8%E9%83%A8", "/en/shows"],
  ...retiredLocales.flatMap(locale => [[`/${locale}`, "/en"], [`/${locale}/shows/squid-game`, "/en/shows/squid-game"], [`/${locale}/spots?region=gyeonggi`, "/en/spots?region=gyeonggi"]]),
]) {
  const response = await get(from);
  assert.equal(response.status, 308, from);
  const destination = new URL(response.headers.get("location"), origin);
  assert.equal(destination.pathname + destination.search, to, from);
  await page(destination.pathname);
}
for (const locale of locales) {
  await page(`/${locale}`);
  await page(`/${locale}/saved`, `/${locale}/saved`, true);
}
for (const [url, canonical] of [
  ["/en/shows?ott=netflixNetflix", "/en/shows"],
  ["/en/shows?status=trendingTrending", "/en/shows"],
  ["/en/spots?region=gyeonggi", "/en/spots"],
]) await page(url, canonical);
assert.equal((await get("/en/guide/does-not-exist-indexing-check")).status, 404);
const sitemapResponse = await get("/sitemap.xml");
assert.equal(sitemapResponse.status, 200);
const xml = await sitemapResponse.text();
const entries = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(match => match[1]);
const urls = entries.map(entry => entry.match(/<loc>([^<]+)<\/loc>/)?.[1]);
assert.equal(new Set(urls).size, urls.length, "duplicate sitemap URLs");
assert(urls.length > 0);
const counts = Object.fromEntries(locales.map(locale => [locale, 0]));
for (const [index, url] of urls.entries()) {
  const parsed = new URL(url);
  assert.equal(parsed.origin, canonicalOrigin);
  const locale = parsed.pathname.split("/")[1];
  assert(locales.includes(locale), url);
  counts[locale]++;
  assert(!/\/(saved|stamps|community|success)(\/|$)/.test(parsed.pathname), url);
  const alternates = [...entries[index].matchAll(/<xhtml:link[^>]+href="([^"]+)"/g)].map(match => match[1]);
  assert.equal(alternates.length, locales.length + 1, url);
  assert(/hreflang="x-default"/.test(entries[index]), url);
  for (const alternate of alternates) assert.equal(alternate, url, url);
}
assert.equal(new Set(Object.values(counts)).size, 1, "missing language entries");
if (process.argv.includes("--all")) {
  const queue = [...urls];
  await Promise.all(Array.from({ length: 4 }, async () => {
    while (queue.length) {
      const url = queue.shift();
      await page(new URL(url).pathname);
    }
  }));
}
console.log(JSON.stringify({ result: "PASS", origin, requests, sitemapUrls: urls.length, locales: counts, allSitemapPagesChecked: process.argv.includes("--all") }, null, 2));
