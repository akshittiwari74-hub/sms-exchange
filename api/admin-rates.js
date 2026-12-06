// Admin API for the rate card (used by /admin).
//
//   GET  /api/admin-rates  -> current src/data/rates.json from GitHub (+ its sha)
//   POST /api/admin-rates  -> { data, sha } validated and committed to GitHub;
//                             Vercel's Git integration then rebuilds the site.
//
// Every request needs the header  Authorization: Bearer <ADMIN_PASSWORD>.
//
// Vercel environment variables:
//   ADMIN_PASSWORD  password for the panel (use a long one)
//   GITHUB_TOKEN    fine-grained token, this repo only, "Contents: Read and write"
//   GITHUB_REPO     optional, default "akshittiwari74-hub/sms-exchange"
//   GITHUB_BRANCH   optional, default "main"

import crypto from "crypto";

const FILE_PATH = "src/data/rates.json";
const REGIONS = ["Europe", "Americas", "APAC", "Middle East", "Africa", "All"];

// Flag emoji from the ISO code (GB -> regional indicators G + B).
const flagFor = (code) =>
  code === "GLOBAL" ? "🌐" : String.fromCodePoint(...[...code].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65));

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function passwordOk(given) {
  const expected = process.env.ADMIN_PASSWORD || "";
  if (!expected || typeof given !== "string") return false;
  const a = crypto.createHash("sha256").update(given).digest();
  const b = crypto.createHash("sha256").update(expected).digest();
  return crypto.timingSafeEqual(a, b);
}

const str = (v, max, { required = false } = {}) => {
  if (v === undefined || v === null || v === "") {
    if (required) throw new Error("is required");
    return undefined;
  }
  if (typeof v !== "string") throw new Error("must be text");
  const t = v.trim();
  if (required && !t) throw new Error("is required");
  if (t.length > max) throw new Error(`must be at most ${max} characters`);
  return t || undefined;
};

// Returns a clean copy of the rate card, or throws with a readable message.
function validate(data) {
  if (!data || typeof data !== "object") throw new Error("No data received.");
  const usdPerEur = Number(data.usdPerEur);
  if (!(usdPerEur >= 0.5 && usdPerEur <= 2)) throw new Error("USD per EUR must be between 0.5 and 2.");
  if (!Array.isArray(data.routes) || data.routes.length === 0) throw new Error("Add at least one route.");
  if (data.routes.length > 400) throw new Error("Too many routes (max 400).");

  const seen = new Set();
  const routes = data.routes.map((r, i) => {
    const where = `Route ${i + 1}${r && r.country ? ` (${String(r.country).slice(0, 40)})` : ""}`;
    try {
      const out = {};
      out.country = str(r.country, 60, { required: true });
      const code = String(r.code || "").trim().toUpperCase();
      if (!/^([A-Z]{2}|GLOBAL)$/.test(code)) throw new Error("code must be a 2-letter country code (e.g. GB) or GLOBAL");
      if (seen.has(code)) throw new Error(`code ${code} is used twice`);
      seen.add(code);
      out.code = code;
      out.flag = flagFor(code);
      if (!REGIONS.includes(r.region)) throw new Error(`region must be one of: ${REGIONS.join(", ")}`);
      out.region = r.region;
      out.type = str(r.type, 40, { required: true });
      const rate = Number(r.rateEUR);
      if (!(rate > 0 && rate < 5)) throw new Error("rate must be a number above 0 and below 5 (EUR per SMS)");
      out.rateEUR = Math.round(rate * 1e6) / 1e6;
      out.status = str(r.status, 30) || "Available";
      out.featured = Boolean(r.featured);
      const network = str(r.network, 120);
      if (network) out.network = network;
      if (r.features !== undefined) {
        if (!Array.isArray(r.features) || r.features.length > 6) throw new Error("features must be a list of up to 6 lines");
        const features = r.features.map((x) => str(x, 80)).filter(Boolean);
        if (features.length) out.features = features;
      }
      const badge = str(r.badge, 40);
      if (badge) out.badge = badge;
      return out;
    } catch (e) {
      throw new Error(`${where}: ${e.message}.`);
    }
  });
  return { updated: new Date().toISOString().slice(0, 10), usdPerEur, routes };
}

async function github(pathname, init = {}) {
  const repo = process.env.GITHUB_REPO || "akshittiwari74-hub/sms-exchange";
  const res = await fetch(`https://api.github.com/repos/${repo}/${pathname}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "rates-admin",
      ...(init.headers || {}),
    },
  });
  const body = await res.json().catch(() => ({}));
  return { status: res.status, body };
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Robots-Tag", "noindex");

  if (req.method !== "GET" && req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }
  if (!process.env.ADMIN_PASSWORD || !process.env.GITHUB_TOKEN) {
    return res.status(503).json({ ok: false, error: "The admin panel is not set up yet (ADMIN_PASSWORD and GITHUB_TOKEN are missing in Vercel)." });
  }

  const auth = req.headers.authorization || "";
  const given = auth.startsWith("Bearer ") ? auth.slice(7) : "";
  if (!passwordOk(given)) {
    await sleep(1500); // slows down password guessing
    return res.status(401).json({ ok: false, error: "Wrong password." });
  }

  const branch = process.env.GITHUB_BRANCH || "main";

  if (req.method === "GET") {
    const { status, body } = await github(`contents/${FILE_PATH}?ref=${encodeURIComponent(branch)}`);
    if (status !== 200) return res.status(502).json({ ok: false, error: `GitHub error ${status}: ${body.message || "could not read rates"}` });
    const data = JSON.parse(Buffer.from(body.content, "base64").toString("utf-8"));
    return res.status(200).json({ ok: true, data, sha: body.sha });
  }

  // POST: validate and commit
  let payload = req.body;
  if (typeof payload === "string") {
    try { payload = JSON.parse(payload); } catch { payload = null; }
  }
  if (!payload || typeof payload.sha !== "string") {
    return res.status(400).json({ ok: false, error: "Reload the panel and try again." });
  }

  let clean;
  try {
    clean = validate(payload.data);
  } catch (e) {
    return res.status(400).json({ ok: false, error: e.message });
  }

  const content = Buffer.from(JSON.stringify(clean, null, 2) + "\n", "utf-8").toString("base64");
  const { status, body } = await github(`contents/${FILE_PATH}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      message: `rates: update rate card from admin panel (${clean.routes.length} routes)`,
      content,
      sha: payload.sha,
      branch,
    }),
  });

  if (status === 409 || status === 422) {
    return res.status(409).json({ ok: false, error: "The rates were changed somewhere else since you opened the panel. Reload, re-apply your change and save again." });
  }
  if (status !== 200 && status !== 201) {
    return res.status(502).json({ ok: false, error: `GitHub error ${status}: ${body.message || "could not save"}` });
  }
  return res.status(200).json({ ok: true, data: clean, sha: body.content?.sha, commit: body.commit?.html_url });
}
