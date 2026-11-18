import Coverage from "../components/Coverage";
import WhyChooseUs from "../components/WhyChooseUs";
import NetworkStatusWidget from "../components/NetworkStatusWidget";
import CTA from "../components/CTA";
import "../styles/pages/Subpages.css";
import EmojiIcon from "../components/EmojiIcon";
import { PageHeader, RelatedLinks } from "../components/ui";

export const CoveragePage = ({ onOpenInquiriesModal }) => {
  const regionBreakdown = [
    {
      region: "Asia Pacific (APAC)",
      count: "42+ Countries",
      operators: "Singtel, StarHub, M1, Airtel, Jio, Telkomsel, Optus, Telstra, AIS",
      latency: "< 2.1s Avg Delivery",
      flag: "🌏",
    },
    {
      region: "Europe & UK (EU)",
      count: "48+ Countries",
      operators: "Vodafone, EE, O2 UK, Deutsche Telekom, Orange, Telefonica, TIM",
      latency: "< 1.8s Avg Delivery",
      flag: "🇪🇺",
    },
    {
      region: "Middle East & GCC (MENA)",
      count: "18+ Countries",
      operators: "e& (Etisalat), stc, Ooredoo, Zain, Mobily, du, Omantel",
      latency: "< 2.0s Avg Delivery",
      flag: "🕌",
    },
    {
      region: "North America (NAM)",
      count: "10+ Countries",
      operators: "AT&T, Verizon, T-Mobile, Rogers, Bell, Telus, US Cellular",
      latency: "< 1.5s Avg Delivery",
      flag: "🇺🇸",
    },
    {
      region: "Latin America (LATAM)",
      count: "24+ Countries",
      operators: "Claro, Movistar, TIM Brasil, Telcel, Entel, Personal, Tigo",
      latency: "< 2.8s Avg Delivery",
      flag: "🌎",
    },
    {
      region: "Africa (SSA)",
      count: "35+ Countries",
      operators: "MTN Group, Vodacom, Airtel Africa, Orange Africa, Safaricom",
      latency: "< 3.2s Avg Delivery",
      flag: "🌍",
    },
  ];

  return (
    <div className="page-coverage">
      <PageHeader path="/coverage" eyebrow={<>International SMS termination · 195+ countries</>} title={<>Global SMS Coverage &amp; International SMS Termination</>} intro={<>Zero-hop SS7 signaling links, direct operator interconnects, and intelligent LCR SMS routing across 195+ countries and 800+ mobile networks worldwide.</>} />

      {/* Regional Continent Deep Dive */}
      <section className="subpage-info-section">
        <div className="container">
          <div className="section-heading">
            <p className="stats-eyebrow">Continental Network Matrix</p>
            <h2>Global Routing Benchmarks &amp; Operator Reach</h2>
          </div>

          <div className="info-grid-3">
            {regionBreakdown.map((r) => (
              <div key={r.region} className="info-card regional-card">
                <div className="regional-header">
                  <span className="info-icon"><EmojiIcon char={r.flag} /></span>
                  <span className="regional-count">{r.count}</span>
                </div>
                <h3>{r.region}</h3>
                <p><strong>Major Partners:</strong> {r.operators}</p>
                <div className="regional-latency-badge">
                  <span>SLA Latency:</span> {r.latency}
                </div>
              </div>
            ))}
          </div>

          <NetworkStatusWidget />
        </div>
      </section>

      {/* Hub and Spoke SEO Interlinking */}
      <section className="subpage-info-section ui-section--alt">
        <div className="container">
          <div className="section-heading">
            <p className="stats-eyebrow">Local Landing Pages</p>
            <h2>Regional SMPP Gateways &amp; SMS Connectivity</h2>
          </div>
          <div className="ui-chip-row ui-chip-row--center">
            <a href="/bulk-sms-uae" className="btn btn-secondary">🇦🇪 UAE Gateway</a>
            <a href="/bulk-sms-uk" className="btn btn-secondary">🇬🇧 UK Gateway</a>
            <a href="/bulk-sms-usa" className="btn btn-secondary">🇺🇸 USA Gateway</a>
            <a href="/bulk-sms-india" className="btn btn-secondary">🇮🇳 India Gateway</a>
            <a href="/bulk-sms-malaysia" className="btn btn-secondary">🇲🇾 Malaysia Gateway</a>
          </div>
        </div>
      </section>

      <Coverage />
      <RelatedLinks
        title="Planning a new destination?"
        links={[
          { to: "/insights/international-sms-termination-wholesale-buyers-guide", title: "Testing a wholesale route", desc: "Direct vs partner vs grey routes, and how to tell them apart" },
          { to: "/rates", title: "Wholesale SMS rates", desc: "Per-country rates for A2P and OTP traffic" },
          { to: "/contact?topic=International%20Coverage%20Enquiry#contact", title: "Check your destinations", desc: "Ask about specific countries and operators" },
        ]}
      />
      <WhyChooseUs />
      <CTA onOpenInquiriesModal={onOpenInquiriesModal} defaultProduct="International Coverage Enquiry" />
    </div>
  );
};

export default CoveragePage;
