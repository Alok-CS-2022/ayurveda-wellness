import assert from "node:assert/strict";
import { test } from "node:test";
import { baseURL, details, packages, published, therapies } from "./routes.mjs";

const request = (path) => fetch(new URL(path, baseURL), { signal: AbortSignal.timeout(15000) });
const body = (html) => html.split("</main>")[0].split('<main id="main-content"')[1];
const prices = (html) => [...html.matchAll(/Rs\. ([\d,]+)/g)].map((match) => match[1]);
const detailLinks = (html, catalog) =>
  [...body(html).matchAll(new RegExp('href="/services/' + catalog + '/([^"]+)"', "g"))]
    .map((match) => match[1]);

test("production routes expose distinct metadata, headings and working inquiry links", async () => {
  const titles = new Set();
  for (const path of published) {
    const response = await request(path);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    titles.add(html.match(/<title>([^<]+)<\/title>/)?.[1]);
    assert.match(html, /<meta name="description" content="[^"]+"/, path);
    assert.match(html, /<meta property="og:title"/, path);
    assert.match(html, /<meta name="twitter:card"/, path);
    assert.equal((html.match(/<main\b/g) ?? []).length, 1, path);
    assert.equal((body(html).match(/<h1\b/g) ?? []).length, 1, path);
    assert.match(html, /href="https:\/\/wa\.me\/9779825911891\?text=/, path);
    const service = details.find(([url]) => url === path);
    if (service) {
      const [, name, price] = service;
      assert.ok(body(html).includes(name.replaceAll("&", "&amp;")), path);
      assert.deepEqual(prices(body(html)), [price], path);
      assert.match(body(html), /Inquire about this (therapy|package) on WhatsApp/, path);
      assert.match(body(html), /href="https:\/\/wa\.me\/9779825911891\?text=/, path);
    }
  }
  assert.equal(titles.size, published.length);
  assert.ok(!titles.has(undefined));
  for (const path of ["/services/therapies/unknown", "/services/packages/unknown", "/blog", "/support", "/contact"]) {
    assert.equal((await request(path)).status, 404, path);
  }
});

test("catalog order and prices match the published fixtures", async () => {
  const [home, therapy, plans] = await Promise.all(["/", "/services/therapies", "/services/packages"]
    .map(async (path) => (await request(path)).text()));
  assert.deepEqual(detailLinks(home, "therapies"), [...therapies, ...therapies].map(([slug]) => slug));
  assert.deepEqual(detailLinks(therapy, "therapies"), [0, 2, 1, 3, 4, 5].map((index) => therapies[index][0]));
  const catalog = body(therapy);
  const labels = [
    "Ayurvedic Massage", "Ayurvedic Massage with Therapy (Cupping, Tens)",
    "Potli Massage Therapy (Whole-body)", "Single Herbal Steam", "Sauna/Steam (Single)",
    "Sauna/Steam (Group)", "Ayurvedic Massage + Herbal Steam", "Ayurvedic Massage + Sauna/Steam",
    "Head Massage + Shiro-Dhara", "Basti + Tens/Cupping + Whole-body + Steam",
    "Shiro-Dhara (7 days package)", "Matra Basti (One week)", "Ayurvedic Facial", "Acupuncture",
    "Leech Therapy", "Kothi/Musa/Khil", "Detox Foot Spa",
  ];
  let position = 0;
  for (const label of labels) {
    const next = catalog.indexOf(">" + label + "<", position);
    assert.ok(next >= position, label);
    position = next + label.length + 1;
  }
  assert.deepEqual(prices(body(therapy)), ["1,200", "1,500", "2,000", "500", "800", "500", "1,500",
    "1,700", "700", "2,000", "8,500", "7,500", "1,500", "500", "500", "500", "300"]);
  for (const html of [home, plans]) assert.deepEqual(detailLinks(html, "packages"), packages.map(([slug]) => slug));
  assert.deepEqual(prices(body(plans)), packages.map(([, , price]) => price));
  assert.match(home, /id="contact"/);
  assert.doesNotMatch(home, /<video[^>]+src=/);
});

test("robots and sitemap describe exactly the public routes when configured", async () => {
  const [robots, sitemap, home] = await Promise.all(["/robots.txt", "/sitemap.xml", "/"].map(async (path) => {
    const response = await request(path);
    assert.equal(response.status, 200, path);
    return response.text();
  }));
  assert.match(robots, /Disallow: \/admin/);
  const entries = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]));
  const origin = process.env.TEST_SITE_URL;
  if (!origin) {
    assert.deepEqual(entries, []);
    assert.doesNotMatch(robots, /Sitemap:/);
    assert.doesNotMatch(home, /rel="canonical"|property="og:image"/);
    return;
  }
  for (const entry of entries) assert.equal(entry.origin, new URL(origin).origin);
  assert.deepEqual(entries.map((url) => url.pathname).sort(), [...published].sort());
  assert.ok(robots.includes(new URL("/sitemap.xml", origin).href));
  const canonical = home.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  assert.ok(canonical);
  assert.equal(new URL(canonical).href, new URL("/", origin).href);
});
