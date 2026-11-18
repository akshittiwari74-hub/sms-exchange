import TopRoutesSpotlight from "../components/TopRoutesSpotlight";
import RouteInspector from "../components/RouteInspector";
import RouteRatesTable from "../components/RouteRatesTable";
import CTA from "../components/CTA";
import "../styles/pages/Subpages.css";
import EmojiIcon from "../components/EmojiIcon";
import { PageHeader, FaqSection, RelatedLinks } from "../components/ui";

export const RatesPage = ({ onOpenInquiriesModal }) => {

  const rateFaqs = [
    {
      q: "What are wholesale Bulk SMS rates based on?",
      a: "Rates are determined by monthly volume commitments, destination country corridors, and routing tier (Tier-1 Direct SS7 routes vs Wholesale Aggregator LCR). We offer volume-tiered rate cards starting with zero monthly commitments."
    },
    {
      q: "What settlement currencies and payment terms does NAMX Telecom accept?",
      a: "We accept settlements in EUR, USD, and USDT (Tether cryptocurrency). Flexible weekly and bi-weekly post-paid credit terms are available for approved carriers and volume aggregators."
    },
    {
      q: "Can I test SMPP v3.4 binds and delivery speed before committing?",
      a: "Yes, we provide free test credits along with dedicated SMPP v3.4/v5.0 transceiver bind credentials so your engineering team can test latency, DLR delivery receipts, and throughput within 15 minutes."
    },
    {
      q: "What is the difference between Direct SS7 and Wholesale LCR routes?",
      a: "Tier-1 Direct SS7 routes feature zero-hop MNO interconnects with 100% handset DLR receipts and sub-2-second latency for time-critical 2FA OTP codes. Wholesale LCR routes optimize cost efficiency for high-volume marketing campaigns."
    },
    {
      q: "Are there any setup fees or hidden interconnect charges?",
      a: "No. There are zero setup fees, zero monthly port maintenance charges, and no hidden minimum commitments. You only pay for messages successfully processed."
    }
  ];

  return (
    <div className="page-rates">
      <PageHeader path="/rates" eyebrow={<>A2P &amp; OTP rate card · EUR</>} title={<>Wholesale SMS Rates by Country</>} intro={<>Per-country wholesale SMS rates for A2P and OTP traffic across 195+ destinations. Compare direct operator and wholesale route tiers, check volume pricing, and request the full rate card for the destinations you send to.</>} />

      {/* Informative Guidance Section */}
      <section className="subpage-info-section">
        <div className="container">
          <div className="info-grid-3">
            <div className="info-card">
              <span className="info-icon"><EmojiIcon char="💎" /></span>
              <h3>Tier-1 Direct SS7 Bulk SMS Routes</h3>
              <p>
                Direct SS7 signaling links with Tier-1 mobile network operators (MNOs). Guarantees sub-2-second delivery for time-critical 2FA OTP codes with handset DLR receipts.
              </p>
            </div>
            <div className="info-card">
              <span className="info-icon"><EmojiIcon char="🌐" /></span>
              <h3>International P2P Bilateral Clearing</h3>
              <p>
                Bilateral P2P messaging traffic swap &amp; rate settlement for carrier partners, MVNOs, and aggregators with transparent CDR reconciliation.
              </p>
            </div>
            <div className="info-card">
              <span className="info-icon"><EmojiIcon char="⚡" /></span>
              <h3>SMPP Bind Volume Discounts</h3>
              <p>
                Automatic LCR rate tier upgrades for high-volume SMPP v3.4/v5.0 binds exceeding 500,000 SMS/month. Settle in EUR, USDT, or USD.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Top Wholesale Routes with Euro Pricing */}
      <TopRoutesSpotlight />

      <RouteInspector />
      <RouteRatesTable />

      {/* Frequently Asked Questions */}
      <FaqSection eyebrow={<>Rate Transparency &amp; Billing</>} title={<>Wholesale SMS Rates &amp; Pricing FAQs</>} intro={<>Clear answers on corridor pricing, currencies, SMPP test credentials, and volume tiering.</>} items={rateFaqs} badge={<>Rates &amp; Billing</>} />

      <RelatedLinks
        title="Before you compare rates"
        links={[
          { to: "/insights/international-sms-termination-wholesale-buyers-guide", title: "Testing a wholesale route", desc: "How to test a supplier with real handsets before sending volume" },
          { to: "/coverage", title: "Global SMS coverage", desc: "Regions, operators and country guides" },
          { to: "/insights/telecom-lcr-least-cost-routing-algorithms-explained", title: "Least-cost routing (LCR)", desc: "Why the cheapest route is rarely the best one" },
        ]}
      />

      <CTA onOpenInquiriesModal={onOpenInquiriesModal} defaultProduct="Wholesale SMS Rates" />
    </div>
  );
};

export default RatesPage;
