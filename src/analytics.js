// Google Analytics 4 with lead events. Off unless VITE_GA_ID is set at build
// time (Vercel env var), so nothing loads and nothing is tracked without it.
//
// Events sent:
//   generate_lead  - the enquiry form is submitted (product, volume, page)
//   contact_click  - a WhatsApp, Telegram or email link is clicked (channel, page)
// Page views on in-app navigation are tracked by GA4's enhanced measurement
// ("page changes based on browser history events"), which is on by default.

export const GA_ID = import.meta.env.VITE_GA_ID || "";

// EEA, UK and Switzerland: analytics cookies stay off (consent mode sends
// cookieless pings) because the site has no consent banner.
const CONSENT_REGIONS = [
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IS", "IE", "IT", "LV", "LI",
  "LT", "LU", "MT", "NL", "NO", "PL", "PT", "RO", "SK", "SI", "ES", "SE", "GB", "CH",
];

export function track(name, params = {}) {
  if (GA_ID && typeof window !== "undefined" && window.gtag) {
    window.gtag("event", name, { ...params, page_path: window.location.pathname });
  }
}

function channelFor(href) {
  if (href.startsWith("mailto:")) return "email";
  if (/(^|\/\/)(wa\.me|api\.whatsapp\.com)/.test(href)) return "whatsapp";
  if (/(^|\/\/)t\.me\//.test(href)) return "telegram";
  return null;
}

export function initAnalytics() {
  if (!GA_ID || typeof window === "undefined") return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); }; // eslint-disable-line prefer-rest-params
  const denied = { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" };
  window.gtag("consent", "default", { ...denied, analytics_storage: "denied", region: CONSENT_REGIONS });
  window.gtag("consent", "default", { ...denied, analytics_storage: "granted" });
  window.gtag("js", new Date());
  window.gtag("config", GA_ID);

  // Load the tag on the visitor's first interaction, or 3.5s after the page
  // has loaded, so it never competes with the page while it starts up.
  // Calls made before then wait in dataLayer and are sent once it loads.
  const triggers = ["pointerdown", "keydown", "touchstart", "scroll"];
  let loaded = false;
  const load = () => {
    if (loaded) return;
    loaded = true;
    triggers.forEach((t) => window.removeEventListener(t, load, true));
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
    document.head.appendChild(s);
  };
  triggers.forEach((t) => window.addEventListener(t, load, { once: true, passive: true, capture: true }));
  const later = () => setTimeout(load, 3500);
  if (document.readyState === "complete") later();
  else window.addEventListener("load", later, { once: true });

  document.addEventListener("click", (e) => {
    const a = e.target.closest?.("a[href]");
    if (!a) return;
    const href = a.getAttribute("href");
    const channel = channelFor(href);
    if (channel) track("contact_click", { channel, link_url: href.split("?")[0] });
  }, true);
}
