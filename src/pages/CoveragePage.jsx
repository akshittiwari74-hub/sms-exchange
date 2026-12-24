import Coverage from "../components/Coverage";
import WhyChooseUs from "../components/WhyChooseUs";
import CTA from "../components/CTA";
import TestCreditsBanner from "../components/TestCreditsBanner";
import "../styles/pages/Subpages.css";
import { Link } from "react-router-dom";
import { PageHeader, RelatedLinks, Section } from "../components/ui";
import destinations from "../data/destinations.json";

// Country landing pages, linked from the destination list.
const countryPages = { "United Kingdom": "/bulk-sms-uk", "United States": "/bulk-sms-usa", Nigeria: "/bulk-sms-nigeria" };
const destinationCount = destinations.reduce((n, r) => n + r.countries.length, 0);

export const CoveragePage = ({ onOpenInquiriesModal }) => {

  return (
    <div className="page-coverage">
      <PageHeader path="/coverage" eyebrow={<>International SMS termination · 60+ countries</>} title={<>Global SMS Coverage &amp; International SMS Termination</>} intro={<>A2P and OTP SMS termination to 60+ countries, through direct and partner routes tested on real handsets, with quality-based routing for every destination.</>} />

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

      {/* Hub and Spoke SEO Interlinking */}
      <section className="subpage-info-section ui-section--alt">
        <div className="container">
          <div className="section-heading">
            <p className="stats-eyebrow">Local Landing Pages</p>
            <h2>Regional SMPP Gateways &amp; SMS Connectivity</h2>
          </div>
          <div className="ui-chip-row ui-chip-row--center">
            <a href="/bulk-sms-uk" className="btn btn--secondary">🇬🇧 UK Gateway</a>
            <a href="/bulk-sms-usa" className="btn btn--secondary">🇺🇸 USA Gateway</a>
            <a href="/bulk-sms-nigeria" className="btn btn--secondary">🇳🇬 Nigeria Gateway</a>
          </div>
          <p className="destination-guides">
            SMS rules guides for countries without NAMX routes:{" "}
            <Link to="/bulk-sms-uae">UAE (TDRA)</Link>, <Link to="/bulk-sms-india">India (DLT)</Link> and <Link to="/bulk-sms-malaysia">Malaysia (MCMC)</Link>.
          </p>
        </div>
      </section>

      <Coverage />
      <RelatedLinks
        title="Planning a new destination?"
        links={[
          { to: "/insights/international-sms-termination-wholesale-buyers-guide", title: "International SMS termination guide", desc: "Direct vs partner vs grey routes, and how to test a supplier" },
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
