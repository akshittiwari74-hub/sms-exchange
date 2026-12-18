// Static pre-rendering: writes one HTML file per page (with page-specific meta
// tags and JSON-LD), a 404 page, and the sitemap.
//
// Page list:   src/data/routes.js  (static pages)
//              src/data/posts.json (guides under /insights/*)
// JSON-LD:     scripts/schemas.js  (+ generated Article / OTP FAQ schema)

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { execFileSync } from "child_process";
import Beasties from "beasties";
import { pages, SITE, canonicalFor } from "../src/data/routes.js";
import schemas from "./schemas.js";
import { render, ready } from "../dist/server/entry-server.js";
await ready; // load every code-split page before rendering

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");
const distDir = path.join(repoRoot, "dist");
const readJson = (p) => JSON.parse(fs.readFileSync(path.join(repoRoot, p), "utf-8"));

const templatePath = path.join(distDir, "index.html");
if (!fs.existsSync(templatePath)) {
  console.error("dist/index.html not found. Run vite build first.");
  process.exit(1);
}
const template = fs.readFileSync(templatePath, "utf-8");
const posts = readJson("src/data/posts.json");
const otpFaqs = readJson("src/data/otpFaqs.json");
const glossary = readJson("src/data/glossary.json");
const aggregatorFaqs = readJson("src/data/aggregatorFaqs.json");
const supplierFaqs = readJson("src/data/supplierFaqs.json");
const smppFaqs = readJson("src/data/smppFaqs.json");
const a2pFaqs = readJson("src/data/a2pFaqs.json");

// ---------------------------------------------------------------------------
// Per-page JavaScript preloads. Pages are code-split (src/lazyPage.jsx); each
// HTML file gets <link rel="modulepreload"> for its own page chunk so the
// browser fetches it in parallel with the main bundle instead of after it.
// Route -> source file is read from the lazyPage()/routeTable in App.jsx.
// ---------------------------------------------------------------------------
const manifestPath = path.join(distDir, ".vite/manifest.json");
const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf-8"));
const appSource = fs.readFileSync(path.join(repoRoot, "src/App.jsx"), "utf-8");
const pageFiles = Object.fromEntries(
  [...appSource.matchAll(/const (\w+) = lazyPage\(\(\) => import\("\.\/(pages\/\w+)"\)\)/g)].map((m) => [m[1], `src/${m[2]}.jsx`]),
);
const routeFiles = [...appSource.matchAll(/\["([^"]+)", (\w+)[,\]]/g)].map((m) => [m[1], pageFiles[m[2]]]);
const entryKey = Object.keys(manifest).find((k) => manifest[k].isEntry);
// Files the template already loads or preloads
const entryFiles = new Set([
  manifest[entryKey].file,
  ...[...template.matchAll(/(?:src|href)="\/(assets\/[^"]+\.js)"/g)].map((m) => m[1]),
]);

function chunkFiles(key, seen = new Set()) {
  const chunk = manifest[key];
  if (!chunk || seen.has(chunk.file)) return seen;
  seen.add(chunk.file);
  for (const dep of chunk.imports || []) chunkFiles(dep, seen);
  return seen;
}

function preloadTags(routePath) {
  const hit = routeFiles.find(([pattern]) =>
    pattern === routePath || (pattern.endsWith("/:slug") && routePath.startsWith(pattern.slice(0, -5))));
  if (!hit || !manifest[hit[1]]) {
    if (routePath !== "/404") console.warn(`No page chunk found for ${routePath}`);
    return "";
  }
  return [...chunkFiles(hit[1])]
    .filter((f) => !entryFiles.has(f))
    .map((f) => `  <link rel="modulepreload" crossorigin href="/${f}">\n`)
    .join("");
}

// Glossary: a DefinedTermSet built from the same data the page renders.
function glossarySchema(url) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },
          { "@type": "ListItem", position: 2, name: "Glossary", item: url },
        ],
      },
      {
        "@type": "DefinedTermSet",
        "@id": url + "#terms",
        name: "Telecom, SMPP and SMS routing glossary",
        url,
        hasDefinedTerm: glossary.map((t) => ({ "@type": "DefinedTerm", name: t.term, description: t.definition, inDefinedTermSet: url + "#terms" })),
      },
    ],
  };
}

// ---------------------------------------------------------------------------
// Route list
// ---------------------------------------------------------------------------
const routes = [
  ...pages.map((p) => ({ ...p, canonical: canonicalFor(p.path), schema: p.path === "/glossary" ? glossarySchema(canonicalFor(p.path)) : schemas[p.path] })),
  ...posts.map((post) => {
    const p = "/insights/" + post.slug;
    return {
      path: p,
      title: post.seoTitle || `${post.title} | NAMX Telecom`,
      description: post.seoDescription || post.excerpt,
      keywords: post.keywords || "",
      canonical: canonicalFor(p),
      lastmod: post.updated || post.date,
      schema: articleSchema(post, canonicalFor(p)),
    };
  }),
];

// Every reference to NAMX Telecom inside page schema points at the single
// Organization entity defined in index.html, so Google sees one company.
const ORG_ID = SITE + "/#organization";
function linkOrganization(node) {
  if (Array.isArray(node)) return node.map(linkOrganization);
  if (!node || typeof node !== "object") return node;
  if (node["@type"] === "Organization" && /NAMX/i.test(node.name || "") && !node["@context"]) return { "@id": ORG_ID };
  return Object.fromEntries(Object.entries(node).map(([k, v]) => [k, linkOrganization(v)]));
}
for (const r of routes) if (r.schema) r.schema = linkOrganization(r.schema);

const otp = routes.find((r) => r.path === "/otp-sms");
if (otp) otp.schema = otpSchema(otp);
const agg = routes.find((r) => r.path === "/wholesale-sms-for-aggregators");
if (agg) agg.schema = aggregatorSchema(agg);
const ic = routes.find((r) => r.path === "/sms-interconnection");
if (ic) ic.schema = interconnectSchema(ic);
const smppRoute = routes.find((r) => r.path === "/smpp-provider");
if (smppRoute) smppRoute.schema = landingSchema(smppRoute, {
  crumb: "SMPP Provider", name: "SMPP accounts for A2P SMS", serviceType: "SMPP SMS connectivity",
  audience: "SMS aggregators, CPaaS platforms, enterprises and operators", faqs: smppFaqs,
});
for (const t of routes.filter((r) => r.path.startsWith("/tools/"))) t.schema = toolSchema(t);
// /rates offers come from the same file as the rate table (edited at /admin).
{
  const rates = JSON.parse(fs.readFileSync(path.join(repoRoot, "src/data/rates.json"), "utf-8"));
  const ratesRoute = routes.find((r) => r.path === "/rates");
  const catalog = ratesRoute?.schema?.["@graph"]?.find((n) => n["@type"] === "OfferCatalog");
  if (catalog) {
    catalog.name = "Wholesale SMS rates by country";
    catalog.itemListElement = rates.routes
      .filter((r) => r.code !== "GLOBAL")
      .map((r) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: `${r.country} A2P SMS termination (${r.type})` },
        price: String(r.rateEUR),
        priceCurrency: "EUR",
      }));
  }
}
const a2pRoute = routes.find((r) => r.path === "/a2p-sms");
if (a2pRoute) a2pRoute.schema = landingSchema(a2pRoute, {
  crumb: "A2P SMS", name: "A2P SMS for enterprises", serviceType: "A2P SMS messaging",
  audience: "Enterprises sending OTPs, alerts and notifications", faqs: a2pFaqs,
});

// Pages without their own BreadcrumbList get one from the routes.js parent
// chain, matching the visible <Breadcrumbs> trail (e.g. /bulk-sms-uk, /api).
{
  const byPath = Object.fromEntries(pages.map((p) => [p.path, p]));
  for (const r of routes) {
    if (r.path === "/" || !r.path.startsWith("/") || r.path.startsWith("/insights/")) continue;
    if (r.schema && JSON.stringify(r.schema).includes('"BreadcrumbList"')) continue;
    const chain = [];
    for (let p = byPath[r.path]; p; p = p.parent ? byPath[p.parent] : null) chain.unshift(p);
    if (!chain.length) continue;
    const items = [{ name: "Home", item: SITE + "/" }, ...chain.map((p) => ({ name: p.label || p.title, item: canonicalFor(p.path) }))]
      .map((it, i) => ({ "@type": "ListItem", position: i + 1, ...it }));
    const crumbs = { "@type": "BreadcrumbList", itemListElement: items };
    if (!r.schema) r.schema = { "@context": "https://schema.org", "@graph": [crumbs] };
    else if (r.schema["@graph"]) r.schema["@graph"].unshift(crumbs);
    else { const { "@context": _c, ...node } = r.schema; r.schema = { "@context": "https://schema.org", "@graph": [crumbs, node] }; }
  }
}

// Free browser tools: BreadcrumbList + WebApplication (FAQ added from the rendered page).
function toolSchema(route) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },
          { "@type": "ListItem", position: 2, name: "Free Tools", item: SITE + "/tools" },
          { "@type": "ListItem", position: 3, name: route.label, item: route.canonical },
        ],
      },
      {
        "@type": "WebApplication",
        name: route.label,
        description: route.description,
        url: route.canonical,
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Any (runs in the browser)",
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
        provider: { "@id": SITE + "/#organization" },
      },
    ],
  };
}

// Generic commercial landing page: BreadcrumbList + Service + FAQPage.
function landingSchema(route, o) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },
          { "@type": "ListItem", position: 2, name: o.crumb, item: route.canonical },
        ],
      },
      {
        "@type": "Service",
        name: o.name,
        serviceType: o.serviceType,
        description: route.description,
        provider: { "@id": SITE + "/#organization" },
        areaServed: "Worldwide",
        audience: { "@type": "BusinessAudience", audienceType: o.audience },
        url: route.canonical,
      },
      {
        "@type": "FAQPage",
        mainEntity: o.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };
}

// Supplier landing page: BreadcrumbList + FAQPage from the data the page renders.
function interconnectSchema(route) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },
          { "@type": "ListItem", position: 2, name: "SMS Interconnection", item: route.canonical },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: supplierFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };
}

// Wholesale landing page: Service + FAQ built from the data the page renders.
function aggregatorSchema(route) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },
          { "@type": "ListItem", position: 2, name: "For Aggregators & CPaaS", item: route.canonical },
        ],
      },
      {
        "@type": "Service",
        name: "Wholesale SMS termination for aggregators and CPaaS providers",
        serviceType: "Wholesale A2P SMS termination",
        description: route.description,
        provider: { "@id": SITE + "/#organization" },
        areaServed: "Worldwide",
        audience: { "@type": "BusinessAudience", audienceType: "SMS aggregators, CPaaS platforms, resellers and carriers" },
        url: route.canonical,
      },
      {
        "@type": "FAQPage",
        mainEntity: aggregatorFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };
}

function articleSchema(post, url) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },
          { "@type": "ListItem", position: 2, name: "Insights", item: SITE + "/insights" },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
      {
        "@type": "Article",
        headline: post.title.slice(0, 110),
        description: post.excerpt,
        datePublished: post.date,
        dateModified: post.updated || post.date,
        articleSection: post.category,
        image: SITE + "/og-image.png",
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        author: { "@id": SITE + "/#organization" },
        publisher: { "@id": SITE + "/#organization" },
      },
      ...(post.faqs?.length
        ? [{
            "@type": "FAQPage",
            mainEntity: post.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }]
        : []),
    ],
  };
}

function otpSchema(route) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },
          { "@type": "ListItem", position: 2, name: "OTP SMS", item: route.canonical },
        ],
      },
      {
        "@type": "Service",
        name: "OTP SMS & 2FA Verification API",
        serviceType: "OTP SMS / Two-Factor Authentication Messaging",
        description: route.description,
        provider: { "@id": SITE + "/#organization" },
        areaServed: "Worldwide",
        url: route.canonical,
      },
      {
        "@type": "FAQPage",
        mainEntity: otpFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };
}

// ---------------------------------------------------------------------------
// HTML helpers
// ---------------------------------------------------------------------------
const escAttr = (s) => String(s).replace(/&(?!amp;|lt;|gt;|quot;|#)/g, "&amp;").replace(/"/g, "&quot;");
const escText = (s) => String(s).replace(/&(?!amp;|lt;|gt;|quot;|#)/g, "&amp;").replace(/</g, "&lt;");

function setMeta(html, attr, key, value) {
  const re = new RegExp(`<meta ${attr}="${key}"\\s+content="[^"]*"\\s*/?>`, "i");
  return html.replace(re, `<meta ${attr}="${key}" content="${escAttr(value)}" />`);
}

// FAQ schema must match the FAQ visible on the page: rebuild it from the
// rendered accordion (FaqSection / FAQ component). Pages without a visible FAQ
// lose any FAQPage node. Guides render their FAQ as article content and keep
// the schema generated from posts.json.
const decode = (t) => t.replace(/<!-- -->/g, "").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&quot;/g, "\"").replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").trim();
function renderedFaqs(appHtml) {
  const items = [];
  for (const seg of appHtml.split(/class="faq-item(?=[ "])/).slice(1)) {
    const cut = seg.indexOf("class=\"faq-answer\"");
    if (cut < 0) continue;
    const qs = [...seg.slice(0, cut).matchAll(/<span>([\s\S]*?)<\/span>/g)];
    const am = seg.slice(cut).match(/^class="faq-answer"[^>]*><p>([\s\S]*?)<\/p>/);
    if (qs.length && am) items.push({ q: decode(qs[qs.length - 1][1]), a: decode(am[1]) });
  }
  return items;
}
function syncFaqSchema(route, appHtml) {
  if (route.path.startsWith("/insights/")) return route.schema;
  const faqs = renderedFaqs(appHtml);
  const schema = route.schema ? JSON.parse(JSON.stringify(route.schema)) : null;
  const graph = schema ? (schema["@graph"] || [schema]) : [];
  const rest = graph.filter((n) => n["@type"] !== "FAQPage");
  if (faqs.length) rest.push({ "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) });
  if (!rest.length) return null;
  return { "@context": "https://schema.org", "@graph": rest.map((n) => { const c = { ...n }; delete c["@context"]; return c; }) };
}

function buildHtml(route, appHtml) {
  let html = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

  // Homepage-only JSON-LD (FAQ / service) is removed from every other page
  html = route.path === "/"
    ? html.replace(/<!-- HOMEPAGE_ONLY_SCHEMA_(START|END) -->/g, "")
    : html.replace(/<!-- HOMEPAGE_ONLY_SCHEMA_START -->[\s\S]*?<!-- HOMEPAGE_ONLY_SCHEMA_END -->/g, "");

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escText(route.title)}</title>`);
  for (const [attr, key] of [["name", "title"], ["property", "og:title"], ["name", "twitter:title"]]) html = setMeta(html, attr, key, route.title);
  for (const [attr, key] of [["name", "description"], ["property", "og:description"], ["name", "twitter:description"]]) html = setMeta(html, attr, key, route.description);

  if (route.canonical) {
    html = html.replace(/<link rel="canonical" href="[^"]*"\s*\/?>/i, `<link rel="canonical" href="${route.canonical}" />`);
    html = setMeta(html, "property", "og:url", route.canonical);
    html = setMeta(html, "name", "twitter:url", route.canonical);
  }

  route.schema = syncFaqSchema(route, appHtml);
  if (route.schema) {
    html = html.replace("</head>", `  <script type="application/ld+json">\n${JSON.stringify(route.schema, null, 2)}\n  </script>\n</head>`);
  }
  html = html.replace("</head>", `${preloadTags(route.path)}</head>`);
  return html;
}


// ---------------------------------------------------------------------------
// Render every route
// ---------------------------------------------------------------------------
const NOT_FOUND_MARKER = 'data-page="not-found"';
const missing = [];

for (const route of routes) {
  const appHtml = render(route.path);
  if (appHtml.includes(NOT_FOUND_MARKER)) {
    missing.push(route.path);
    continue;
  }
  const outDir = path.join(distDir, route.path.slice(1));
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "index.html"), buildHtml(route, appHtml), "utf-8");
  console.log("Prerendered", route.path);
}

if (missing.length) {
  console.error(`\nThese routes are listed in src/data/routes.js or posts.json but have no <Route> in App.jsx:\n  ${missing.join("\n  ")}`);
  process.exit(1);
}

// 404 page (Vercel serves dist/404.html with a 404 status for unknown URLs)
{
  let html = buildHtml(
    { path: "/404", title: "Page not found | NAMX Telecom", description: "The page you are looking for does not exist.", canonical: null },
    render("/404-page-not-found"),
  );
  html = html.replace(/<link rel="canonical"[^>]*>\s*/i, "");
  html = html.replace(/<meta name="robots" content="[^"]*"\s*\/?>/i, '<meta name="robots" content="noindex, follow" />');
  html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\s*/g, "");
  fs.writeFileSync(path.join(distDir, "404.html"), html, "utf-8");
  console.log("Prerendered 404.html");
}

// ---------------------------------------------------------------------------
// Critical CSS: inline the rules each page's HTML uses, so the first paint
// doesn't wait for the stylesheet; the full stylesheet still loads (without
// blocking) for everything rendered later by JavaScript.
// ---------------------------------------------------------------------------
{
  const beasties = new Beasties({
    path: distDir,
    publicPath: "/",
    preload: "media",
    pruneSource: false,
    reduceInlineStyles: false,
    inlineFonts: false,
    preloadFonts: false,
    keyframes: "critical",
    logLevel: "warn",
  });
  const htmlFiles = [path.join(distDir, "404.html")];
  for (const route of routes) htmlFiles.push(path.join(distDir, route.path.slice(1), "index.html"));
  let before = 0, after = 0;
  for (const file of htmlFiles) {
    const html = fs.readFileSync(file, "utf-8");
    const out = await beasties.process(html);
    before += html.length; after += out.length;
    fs.writeFileSync(file, out, "utf-8");
  }
  console.log(`Critical CSS inlined in ${htmlFiles.length} pages (+${Math.round((after - before) / htmlFiles.length / 1024)} KB per page, uncompressed)`);
}

// ---------------------------------------------------------------------------
// Sitemap with real <lastmod> dates (last git commit touching each page's
// source). Falls back to the committed public/sitemap.xml date, else omitted.
// ---------------------------------------------------------------------------
const pageSources = {
  "/": ["src/pages/HomePage.jsx", "src/components/HomeKnowledge.jsx", "src/components/Hero.jsx", "src/data/posts.json"],
  "/otp-sms": ["src/pages/OtpSmsPage.jsx", "src/data/otpFaqs.json"],
  "/rates": ["src/pages/RatesPage.jsx", "src/components/RouteRatesTable.jsx", "src/components/TopRoutesSpotlight.jsx", "src/data/rates.json"],
  "/coverage": ["src/pages/CoveragePage.jsx", "src/components/Coverage.jsx", "src/data/destinations.json"],
  "/services": ["src/pages/ServicesPage.jsx"],
  "/whatsapp-business": ["src/pages/WhatsAppPage.jsx"],
  "/rcs-messaging": ["src/pages/RcsPage.jsx"],
  "/it-services": ["src/pages/ItServicesPage.jsx"],
  "/industries": ["src/pages/IndustriesPage.jsx"],
  "/api": ["src/pages/ApiPage.jsx", "src/components/ApiSnippet.jsx"],
  "/faq": ["src/pages/FaqPage.jsx", "src/components/FAQ.jsx"],
  "/contact": ["src/pages/ContactPage.jsx"],
  "/about": ["src/pages/AboutPage.jsx"],
  "/wholesale-sms-for-aggregators": ["src/pages/AggregatorsPage.jsx", "src/data/aggregatorFaqs.json"],
  "/sms-interconnection": ["src/pages/InterconnectPage.jsx", "src/data/supplierFaqs.json"],
  "/smpp-provider": ["src/pages/SmppProviderPage.jsx", "src/data/smppFaqs.json"],
  "/a2p-sms": ["src/pages/A2pSmsPage.jsx", "src/data/a2pFaqs.json"],
  "/tools": ["src/pages/ToolsPage.jsx"],
  "/tools/sms-character-counter": ["src/pages/SmsCounterPage.jsx", "src/lib/smsEncoding.js"],
  "/tools/sms-cost-calculator": ["src/pages/SmsCostPage.jsx"],
  "/tools/smpp-pdu-decoder": ["src/pages/SmppDecoderPage.jsx", "src/lib/smppPdu.js"],
  "/glossary": ["src/pages/GlossaryPage.jsx", "src/components/TelecomDictionary.jsx", "src/data/glossary.json"],
  "/insights": ["src/pages/BlogPage.jsx", "src/data/posts.json"],
  "/terms": ["src/pages/TermsPage.jsx"],
  "/privacy": ["src/pages/PrivacyPage.jsx"],
};
const locationSources = ["src/pages/LocationPage.jsx", "src/data/corridors.json"];

function gitDate(files) {
  try {
    const existing = files.filter((f) => fs.existsSync(path.join(repoRoot, f)));
    if (!existing.length) return null;
    const dirty = execFileSync("git", ["status", "--porcelain", "--", ...existing], { cwd: repoRoot, encoding: "utf-8" }).trim();
    if (dirty) return new Date().toISOString().split("T")[0];
    return execFileSync("git", ["log", "-1", "--format=%cs", "--", ...existing], { cwd: repoRoot, encoding: "utf-8" }).trim() || null;
  } catch {
    return null;
  }
}

const previousLastmod = {};
try {
  const prev = fs.readFileSync(path.join(repoRoot, "public/sitemap.xml"), "utf-8");
  for (const m of prev.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)) previousLastmod[m[1]] = m[2];
} catch {
  /* no previous sitemap */
}

let sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
for (const route of routes) {
  const files = route.path.startsWith("/bulk-sms-") ? locationSources : pageSources[route.path];
  const lastmod = route.lastmod || (files && gitDate(files)) || previousLastmod[route.canonical];
  sitemap += `  <url>\n    <loc>${route.canonical}</loc>\n${lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : ""}  </url>\n`;
}
sitemap += "</urlset>\n";
fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemap, "utf-8");
fs.writeFileSync(path.join(repoRoot, "public/sitemap.xml"), sitemap, "utf-8");
console.log(`Sitemap: ${routes.length} URLs`);

// ---------------------------------------------------------------------------
// llms.txt: a plain-text map of the site for AI search assistants
// (https://llmstxt.org). Generated from the same route data as the sitemap.
// ---------------------------------------------------------------------------
{
  const line = (r) => `- [${r.title.replace(/ \| NAMX Telecom$/, "")}](${r.canonical}): ${r.description}`;
  const statics = routes.filter((r) => !r.path.startsWith("/insights/"));
  const guides = routes.filter((r) => r.path.startsWith("/insights/"));
  const txt = [
    "# NAMX Telecom",
    "",
    "> Wholesale SMS carrier and OTP messaging provider. Direct operator routes for OTP, transactional and marketing SMS, SMPP v3.4/v5.0 and REST API connectivity, plus WhatsApp Business and RCS messaging. Contact: admin@namxtelecom.site",
    "",
    "## Pages",
    ...statics.map(line),
    "",
    "## Guides",
    ...guides.map(line),
    "",
  ].join("\n");
  fs.writeFileSync(path.join(distDir, "llms.txt"), txt, "utf-8");
  console.log("llms.txt written");
}

// The build manifest is only needed above; don't publish it.
fs.rmSync(path.join(distDir, ".vite"), { recursive: true, force: true });

// The SSR bundle (and its copy of /public) is only needed to render the pages
// above; without this it would be served publicly under /server/.
fs.rmSync(path.join(distDir, "server"), { recursive: true, force: true });
