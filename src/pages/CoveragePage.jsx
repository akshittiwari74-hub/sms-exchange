import Coverage from "../components/Coverage";
import WhyChooseUs from "../components/WhyChooseUs";
import CTA from "../components/CTA";
import TestCreditsBanner from "../components/TestCreditsBanner";
import "../styles/pages/Subpages.css";
import EmojiIcon from "../components/EmojiIcon";
import { Link } from "react-router-dom";
import { PageHeader, RelatedLinks, Section } from "../components/ui";
import destinations from "../data/destinations.json";

// Country landing pages, linked from the destination list.
const countryPages = { "United Kingdom": "/bulk-sms-uk", "United States": "/bulk-sms-usa", Nigeria: "/bulk-sms-nigeria" };
const destinationCount = destinations.reduce((n, r) => n + r.countries.length, 0);

export const CoveragePage = ({ onOpenInquiriesModal }) => {
  const regionBreakdown = [
    {
      region: "Asia Pacific (APAC)",
      count: "42+ Countries",
      operators: "Singtel, StarHub, M1, Airtel, Jio, Telkomsel, Optus, Telstra, AIS",      flag: "🌏",
    },
    {
      region: "Europe & UK (EU)",
      count: "48+ Countries",
      operators: "Vodafone, EE, O2 UK, Deutsche Telekom, Orange, Telefonica, TIM",      flag: "🇪🇺",
    },
    {
      region: "Middle East & GCC (MENA)",
      count: "18+ Countries",
      operators: "e& (Etisalat), stc, Ooredoo, Zain, Mobily, du, Omantel",      flag: "🕌",
    },
    {
      region: "North America (NAM)",
      count: "10+ Countries",
      operators: "AT&T, Verizon, T-Mobile, Rogers, Bell, Telus, US Cellular",      flag: "🇺🇸",
    },
    {
      region: "Latin America (LATAM)",
      count: "24+ Countries",
      operators: "Claro, Movistar, TIM Brasil, Telcel, Entel, Personal, Tigo",      flag: "🌎",
    },
    {
      region: "Africa (SSA)",
      count: "35+ Countries",
      operators: "MTN Group, Vodacom, Airtel Africa, Orange Africa, Safaricom",      flag: "🌍",
    },
  ];

  return (
    <div className="page-coverage">
      <PageHeader path="/coverage" eyebrow={<>International SMS termination · 195+ countries</>} title={<>Global SMS Coverage &amp; International SMS Termination</>} intro={<>A2P and OTP SMS termination to 195+ countries and 250+ mobile operators, through direct and partner routes tested on real handsets, with quality-based routing for every destination.</>} />

      <Section
        id="destinations"
        eyebrow="Live routes"
        title="Countries with active SMS routes"
        intro={<>{destinationCount} destinations with live A2P and OTP SMS routes today, over SMPP or the REST SMS API. Need a country that is not listed? <Link to="/contact?topic=International%20Coverage%20Enquiry#contact">Ask about your destination</Link>.</>}
      >
        {destinations.map((r) => (
          <div key={r.region} className="destination-region">
            <h3>{r.region} <span className="destination-region-count">({r.countries.length})</span></h3>
            <ul className="ui-chip-row ui-chip-row--sm destination-list">
              {r.countries.map((c) => (
                <li key={c.name} className="ui-chip">
                  {countryPages[c.name] ? <Link to={countryPages[c.name]}>{c.name}</Link> : c.name}
                  <span className="destination-dial">{c.dial}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Section>

      {/* Regional Continent Deep Dive */}
      <section className="subpage-info-section">
        <div className="container">
          <div className="section-heading">
            <p className="stats-eyebrow">Continental Network Matrix</p>
            <h2>Operator Reach by Region</h2>
          </div>

          <div className="info-grid-3">
            {regionBreakdown.map((r) => (
              <div key={r.region} className="info-card regional-card">
                <div className="regional-header">
                  <span className="info-icon"><EmojiIcon char={r.flag} /></span>
                  <span className="regional-count">{r.count}</span>
                </div>
                <h3>{r.region}</h3>
                <p><strong>Operators covered:</strong> {r.operators}</p>
              </div>
            ))}
          </div>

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
            <a href="/bulk-sms-uae" className="btn btn--secondary">🇦🇪 UAE Gateway</a>
            <a href="/bulk-sms-uk" className="btn btn--secondary">🇬🇧 UK Gateway</a>
            <a href="/bulk-sms-usa" className="btn btn--secondary">🇺🇸 USA Gateway</a>
            <a href="/bulk-sms-india" className="btn btn--secondary">🇮🇳 India Gateway</a>
            <a href="/bulk-sms-malaysia" className="btn btn--secondary">🇲🇾 Malaysia Gateway</a>
            <a href="/bulk-sms-nigeria" className="btn btn--secondary">🇳🇬 Nigeria Gateway</a>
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
      <TestCreditsBanner source="coverage" />

      <CTA onOpenInquiriesModal={onOpenInquiriesModal} defaultProduct="International Coverage Enquiry" />
    </div>
  );
};

export default CoveragePage;
