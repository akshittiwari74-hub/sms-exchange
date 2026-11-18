import FAQ from "../components/FAQ";
import WhyChooseUs from "../components/WhyChooseUs";
import CTA from "../components/CTA";
import "../styles/pages/Subpages.css";
import EmojiIcon from "../components/EmojiIcon";
import { PageHeader, RelatedLinks } from "../components/ui";

export const FaqPage = ({ onOpenInquiriesModal }) => {
  return (
    <div className="page-faq">
      <PageHeader path="/faq" eyebrow={<>Wholesale SMS · SMPP · Routing</>} title={<>Wholesale SMS &amp; SMPP FAQ</>} intro={<>Answers for aggregators, CPaaS platforms and enterprises on wholesale SMS, SMPP binds, A2P and P2P traffic, routing, delivery reports, sender ID rules and onboarding.</>} />

      <FAQ />

      {/* Compliance Overview */}
      <section className="subpage-info-section">
        <div className="container">
          <div className="info-grid-3">
            <div className="info-card">
              <span className="info-icon"><EmojiIcon char="🛡️" /></span>
              <h3>SS7 Anti-Fraud Firewall</h3>
              <p>
                Our core signaling network inspects all PDU payloads to prevent grey-route spoofing, SIM-farm bypass, and unauthorized Sender ID hijacking.
              </p>
            </div>
            <div className="info-card">
              <span className="info-icon"><EmojiIcon char="📝" /></span>
              <h3>Sender ID Whitelisting</h3>
              <p>
                Full support for Alphanumeric Sender IDs (up to 11 characters) and Numeric Shortcodes across regulatory bodies (DLT India, TDRA UAE, FCC US, Ofcom UK).
              </p>
            </div>
            <div className="info-card">
              <span className="info-icon"><EmojiIcon char="⏱️" /></span>
              <h3>99.99% SLA Uptime</h3>
              <p>
                Backed by dual-redundant data centers in Frankfurt and London with automatic failover across secondary carrier interconnects.
              </p>
            </div>
          </div>

        </div>
      </section>

      <RelatedLinks
        title="Go deeper"
        links={[
          { to: "/glossary", title: "Telecom glossary", desc: "SMPP, TLV, LCR, DLR, A2P and other terms defined" },
          { to: "/insights/smpp-error-codes-dlr-troubleshooting-guide", title: "SMPP error and DLR codes", desc: "What each command status and DLR state means" },
          { to: "/insights/smpp-tlv-optional-parameters-guide", title: "SMPP TLV parameters", desc: "Optional parameters, encoding and DLR fields" },
          { to: "/insights/how-to-configure-smpp-v34-bind-guide", title: "Configuring an SMPP bind", desc: "Bind types, windowing and enquire_link" },
          { to: "/insights/a2p-vs-p2p-sms-routing", title: "A2P vs P2P routing", desc: "How the two traffic types are routed and priced" },
          { to: "/insights/international-sms-termination-wholesale-buyers-guide", title: "Testing a wholesale route", desc: "A handset-based test plan for new suppliers" },
        ]}
      />

      <WhyChooseUs />
      <CTA onOpenInquiriesModal={onOpenInquiriesModal} />
    </div>
  );
};

export default FaqPage;
