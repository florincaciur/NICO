import { sitemapUrlsFrom } from "./sitemap-urls.mjs";

const origin = "https://psihoterapeutnicoletaamihaesi.ro";
const deploymentMarker = "style.css?v=20261205b";
const indexablePaths = [
  "/",
  "/despre.html",
  "/servicii.html",
  "/tarife.html",
  "/articole.html",
  "/contact.html",
  "/referinte.html",
  "/psihoterapie-cbt-suceava.html",
  "/psihoterapie-online.html",
  "/psihoterapie-adolescenti-suceava.html",
  "/confidentialitate.html",
  "/termeni.html",
  "/ce-este-psihoterapia.html",
  "/cum-alegi-psihoterapeutul.html",
  "/prima-sedinta-psihoterapie.html",
  "/confidentialitate-psihoterapie.html",
  "/durata-si-progres-psihoterapie.html",
  "/intrebari-psihoterapie.html",
];
const requiredAiAgents = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "Claude-SearchBot",
  "Claude-User",
  "ClaudeBot",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "CCBot",
];
const attempts = Math.max(1, Number.parseInt(process.env.LIVE_AUDIT_ATTEMPTS ?? "1", 10));
const retryDelayMs = Math.max(1000, Number.parseInt(process.env.LIVE_AUDIT_RETRY_MS ?? "10000", 10));

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function cacheBustedUrl(url) {
  const parsed = new URL(url);
  parsed.searchParams.set("deploy-audit", `${Date.now()}-${Math.random().toString(16).slice(2)}`);
  return parsed;
}

async function request(url, options = {}) {
  return fetch(url, {
    headers: {
      "cache-control": "no-cache",
      "user-agent": "NICO-PostDeploy-Audit/1.0",
    },
    ...options,
  });
}

async function getText(url) {
  const response = await request(cacheBustedUrl(url));
  const body = await response.text();
  return { response, body };
}

function canonicalFrom(html) {
  return html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i)?.[1];
}

function robotsFrom(html) {
  return new Set(
    (html.match(/<meta[^>]+name=["']robots["'][^>]+content=["']([^"']+)["']/i)?.[1] ?? "")
      .toLowerCase()
      .split(",")
      .map((directive) => directive.trim()),
  );
}

function validateJsonLd(path, html, errors) {
  const blocks = [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  for (const [index, block] of blocks.entries()) {
    try {
      JSON.parse(block[1]);
    } catch (error) {
      errors.push(`${path}: invalid JSON-LD block ${index + 1}: ${error.message}`);
    }
  }
}

async function waitForDeployment() {
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    const { response, body } = await getText(`${origin}/contact.html`);
    if (response.status === 200 && body.includes(deploymentMarker)) {
      const sitemap = await getText(`${origin}/sitemap.xml`);
      if (sitemap.response.ok && sitemap.body.trimEnd().endsWith("</urlset>")) return;
    }
    if (attempt < attempts) {
      console.log(`Deployment marker not visible yet (${attempt}/${attempts}); retrying.`);
      await delay(retryDelayMs);
    }
  }
  throw new Error(`Deployment marker was not visible after ${attempts} attempt(s)`);
}

await waitForDeployment();

const errors = [];

for (const [source, target] of [
  ["http://psihoterapeutnicoletaamihaesi.ro/", `${origin}/`],
  ["https://www.psihoterapeutnicoletaamihaesi.ro/", `${origin}/`],
]) {
  const response = await request(source, { redirect: "manual" });
  if (![301, 308].includes(response.status)) errors.push(`${source}: expected permanent redirect, got ${response.status}`);
  if (response.headers.get("location") !== target) {
    errors.push(`${source}: expected redirect to ${target}, got ${response.headers.get("location")}`);
  }
}

for (const path of indexablePaths) {
  const { response, body } = await getText(`${origin}${path}`);
  if (response.status !== 200) errors.push(`${path}: expected 200, got ${response.status}`);
  if (!response.headers.get("content-type")?.includes("text/html")) errors.push(`${path}: expected HTML content type`);

  const expectedCanonical = path === "/" ? `${origin}/` : `${origin}${path}`;
  if (canonicalFrom(body) !== expectedCanonical) {
    errors.push(`${path}: expected canonical ${expectedCanonical}, got ${canonicalFrom(body)}`);
  }

  const directives = robotsFrom(body);
  if (!directives.has("follow")) errors.push(`${path}: robots must allow follow`);
  if (!directives.has("index")) errors.push(`${path}: expected index directive`);
  if (directives.has("noindex")) errors.push(`${path}: unexpected noindex directive`);
  if (/\b(noindex|none|nofollow)\b/i.test(response.headers.get("x-robots-tag") ?? "")) errors.push(`${path}: restrictive HTTP robots header`);

  validateJsonLd(path, body, errors);
}

const duplicateHome = await getText(`${origin}/index.html`);
if (duplicateHome.response.status !== 200) errors.push(`/index.html: expected 200 on GitHub Pages, got ${duplicateHome.response.status}`);
if (canonicalFrom(duplicateHome.body) !== `${origin}/`) errors.push("/index.html: canonical must consolidate to the root URL");

const robots = await getText(`${origin}/robots.txt`);
if (robots.response.status !== 200) errors.push(`robots.txt: expected 200, got ${robots.response.status}`);
if (!/User-agent:\s*\*[\s\S]*?Allow:\s*\/(?:\s|$)/i.test(robots.body)) errors.push("robots.txt: wildcard crawlers are not allowed");
for (const agent of requiredAiAgents) {
  if (!new RegExp(`User-agent:\\s*${agent.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`, "i").test(robots.body)) {
    errors.push(`robots.txt: missing ${agent}`);
  }
}

const sitemap = await getText(`${origin}/sitemap.xml`);
if (sitemap.response.status !== 200) errors.push(`sitemap.xml: expected 200, got ${sitemap.response.status}`);
const sitemapUrls = sitemapUrlsFrom(sitemap.body);
const expectedSitemapUrls = indexablePaths.map((path) => (path === "/" ? `${origin}/` : `${origin}${path}`));
for (const url of expectedSitemapUrls) {
  if (!sitemapUrls.includes(url)) errors.push(`sitemap.xml: missing ${url}`);
}
for (const url of sitemapUrls) {
  if (!expectedSitemapUrls.includes(url)) errors.push(`sitemap.xml: unexpected or non-indexable URL ${url}`);
}

for (const file of ["llms.txt", "llms-full.txt"]) {
  const result = await getText(`${origin}/${file}`);
  if (result.response.status !== 200) errors.push(`${file}: expected 200, got ${result.response.status}`);
  if (!result.body.includes(`${origin}/`)) errors.push(`${file}: canonical URL is missing`);
  if (!result.body.includes("Nicoleta Amihăesi")) errors.push(`${file}: professional identity is missing`);
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

console.log(`Live audit passed: ${indexablePaths.length} indexable pages, redirects, sitemap, AI crawlers and LLM files validated.`);
