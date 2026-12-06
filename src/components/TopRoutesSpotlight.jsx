import "../styles/components/TopRoutesSpotlight.css";
import ratesData from "../data/rates.json";

// Featured routes from src/data/rates.json (edited in the admin panel at /admin).
export const TOP_WHOLESALE_ROUTES = ratesData.routes
  .filter((r) => r.featured)
  .map((r) => ({ ...r, features: r.features || [], per1kEUR: `€${(r.rateEUR * 1000).toFixed(2)}` }));

export const TopRoutesSpotlight = () => {
  return (
    <section className="top-routes-section">
      <div className="container">
        {/* Section Heading */}
        <div className="top-routes-header">
          <div className="top-routes-eyebrow">
            <span className="live-pulse-dot" />
            <span>MOST REQUESTED DESTINATIONS</span>
          </div>
          <h2>Top Wholesale Routes &amp; Euro Pricing</h2>
          <p className="top-routes-subtext">
            Our most requested destinations. Test any route on your own handsets before you send live traffic.
          </p>

          {/* Negotiable Volume Banner */}
          <div className="volume-negotiation-banner">
            <div className="negotiation-badge">
              <span>VOLUME CONFIRMATIONS</span>
            </div>
            <div className="negotiation-text">
              <strong>All Rates Are Fully Negotiable Over Volume Commitments!</strong>
              <p>
                Processing 250,000+ or 1,000,000+ SMS/month? Talk to our routing desk about volume pricing.
              </p>
            </div>
            <div className="negotiation-cta">
              <a
                href="https://wa.me/919306529891?text=Hello%20NAMX%20Telecom%2C%20I%20have%20high-volume%20SMS%20traffic%20and%20want%20to%20negotiate%20custom%20Euro%20rates."
                target="_blank"
                rel="noopener noreferrer"
                className="negotiate-btn-accent"
              >
                Negotiate Volume Rate ➔
              </a>
            </div>
          </div>
        </div>

        {/* 8 Top Route Cards Grid */}
        <div className="top-routes-grid">
          {TOP_WHOLESALE_ROUTES.map((route) => (
            <div key={route.code} className="top-route-card">
              {/* Card Header */}
              <div className="top-route-card-header">
                <div className="country-info">
                  <span className="country-flag">{route.flag}</span>
                  <div>
                    <h3 className="country-name">{route.country}</h3>
                    <span className="country-code-pill">{route.code} Corridor</span>
                  </div>
                </div>
                {route.badge && <span className="route-badge-pill">{route.badge}</span>}
              </div>

              {/* Rate Box */}
              <div className="top-route-rate-box">
                <div className="rate-main-row">
                  <span className="rate-currency">€</span>
                  <span className="rate-number">{route.rateEUR.toFixed(4)}</span>
                  <span className="rate-unit">/ SMS</span>
                </div>
                <div className="rate-secondary-row">
                  <span className="rate-per-1k">{route.per1kEUR}</span>
                  <span className="rate-per-1k-label">per 1,000 SMS</span>
                </div>
                <div className="volume-discount-notice">
                  Negotiable for volume &gt; 250k
                </div>
              </div>

              {/* Route Specs */}
              {route.network && (
                <div className="top-route-specs">
                  <div className="spec-row">
                    <span className="spec-label">Networks:</span>
                    <span className="spec-val">{route.network}</span>
                  </div>
                </div>
              )}

              {/* Features List */}
              <ul className="top-route-features">
                {route.features.map((feat, idx) => (
                  <li key={idx}>
                    <span className="feat-check">✓</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              {/* Action Buttons */}
              <div className="top-route-actions">
                <a
                  href={`https://wa.me/919306529891?text=${encodeURIComponent(
                    `Hello NAMX Telecom, I want to discuss volume commitments and negotiate wholesale pricing for ${route.country} (${route.code}) route (Listed: €${route.rateEUR.toFixed(4)}/SMS). What volume discounts are available for our traffic?`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-negotiate-rate"
                  title={`Negotiate volume rate for ${route.country}`}
                >
                  Negotiate Rate
                </a>
                <a
                  href={`https://wa.me/919306529891?text=${encodeURIComponent(
                    `Hello NAMX Telecom, I would like to request test credits and SMPP / API credentials for the ${route.country} (${route.code}) route at €${route.rateEUR.toFixed(4)}/SMS.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-test-route"
                  title={`Request test credits & credentials for ${route.country}`}
                >
                  Test Route
                </a>
              </div>

              {/* Quick Negotiation Channels */}
              <div className="top-route-quick-channels">
                <span className="channels-label">Direct Desk:</span>
                <a
                  href="https://t.me/namxtelecom"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="channel-link"
                  title="Negotiate on Telegram"
                >
                  Telegram
                </a>
                <span className="channel-sep">·</span>
                <a
                  href={`mailto:admin@namxtelecom.site?subject=${encodeURIComponent(
                    `Volume Rate Negotiation - ${route.country} (${route.code})`
                  )}&body=${encodeURIComponent(
                    `Hello NAMX Telecom Team,\n\nI want to negotiate wholesale pricing for the ${route.country} (${route.code}) corridor (Listed: €${route.rateEUR.toFixed(4)}/SMS).\n\nExpected Volume: [e.g. 500k+ SMS/month]\nProtocol: [SMPP v3.4 / REST API]\nCompany:\nContact Number:\n\nPlease share your volume rate card.`
                  )}`}
                  className="channel-link"
                  title="Send RFP via Email"
                >
                  Email RFP
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Volume Commitment Tiers Guidance */}
        <div className="volume-tiers-card">
          <div className="volume-tiers-header">
            <h3>Volume Commitment Discount Matrix</h3>
            <p>Higher volume commitments unlock lower rates and dedicated binds.</p>
          </div>
          <div className="volume-tiers-grid">
            <div className="tier-box">
              <span className="tier-range">Starter Tier</span>
              <h4>10k – 250k SMS/mo</h4>
              <p className="tier-desc">Standard Wholesale Rate</p>
              <span className="tier-highlight">Full API / SMPP v3.4 access</span>
              <a
                href="https://wa.me/919306529891?text=Hello%20NAMX%20Telecom%2C%20I%20am%20interested%20in%20Starter%20Tier%20(up%20to%20250k%2Fmo)%20wholesale%20rates."
                target="_blank"
                rel="noopener noreferrer"
                className="tier-cta-btn"
              >
                Inquire Starter ➔
              </a>
            </div>
            <div className="tier-box featured">
              <span className="tier-pill">Most Popular</span>
              <span className="tier-range">Growth Tier</span>
              <h4>250k – 1M SMS/mo</h4>
              <p className="tier-desc">Negotiable 5% – 10% Discount</p>
              <span className="tier-highlight">Dedicated bind</span>
              <a
                href="https://wa.me/919306529891?text=Hello%20NAMX%20Telecom%2C%20I%20have%20Growth%20Tier%20traffic%20(250k%20-%201M%20SMS%2Fmo)%20and%20want%20to%20lock%20in%20negotiated%20rates."
                target="_blank"
                rel="noopener noreferrer"
                className="tier-cta-btn"
              >
                Lock In Growth Discount ➔
              </a>
            </div>
            <div className="tier-box">
              <span className="tier-range">Carrier Tier</span>
              <h4>1M+ SMS/mo</h4>
              <p className="tier-desc">Custom Bilateral Clearing</p>
              <span className="tier-highlight">Bilateral exchange &amp; custom terms</span>
              <a
                href="https://wa.me/919306529891?text=Hello%20NAMX%20Telecom%2C%20I%20represent%20a%20carrier%20with%201M%2B%20monthly%20traffic.%20I%20want%20to%20negotiate%20bilateral%20clearing%20rates."
                target="_blank"
                rel="noopener noreferrer"
                className="tier-cta-btn"
              >
                Discuss Carrier Clearing ➔
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TopRoutesSpotlight;
