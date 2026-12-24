import { Link } from "react-router-dom";
import FAQ from "../components/FAQ";
import WhyChooseUs from "../components/WhyChooseUs";
import CTA from "../components/CTA";
import "../styles/pages/Subpages.css";
import EmojiIcon from "../components/EmojiIcon";
import { PageHeader, RelatedLinks } from "../components/ui";

export const FaqPage = ({ onOpenInquiriesModal }) => {
  return (
    <div className="page-faq">
      <PageHeader path="/faq" eyebrow={<>Wholesale SMS · SMPP · Routing</>} title={<>Wholesale SMS &amp; SMPP FAQ</>} intro={<>Answers for aggregators, CPaaS platforms and enterprises on wholesale SMS, SMPP binds, A2P and P2P traffic, routing, delivery reports, sender ID rules and onboarding.</>}>
        <Link to="/contact?topic=Wholesale%20SMS%20Rates#contact" className="btn btn--primary btn--lg">Get a rate card</Link>
        <Link to="/contact#contact" className="btn btn--secondary btn--lg">Ask us a question</Link>
      </PageHeader>

      <FAQ />

      {/* Compliance Overview */}
      <section className="subpage-info-section">
        <div className="container">
          <div className="info-grid-3">
            <div className="info-card">
              <span className="info-icon"><EmojiIcon char="🛡️" /></span>
              <h3>Anti-Fraud Checks</h3>
              <p>
                No SIM-box or grey routes, handset-tested routes, and monitoring for SMS pumping and sender ID misuse.
              </p>
            </div>
            <div className="info-card">
              <span className="info-icon"><EmojiIcon char="📝" /></span>
              <h3>Sender ID Whitelisting</h3>
              <p>
                Full support for Alphanumeric Sender IDs (up to 11 characters) and Numeric Shortcodes across regulatory bodies (FCC US, Ofcom UK, NCC Nigeria).
              </p>
            </div>
            <div className="info-card">
              <span className="info-icon"><EmojiIcon char="⏱️" /></span>
              <h3>Redundant Infrastructure</h3>
              <p>
                Failover to secondary routes, with route quality monitored by our NOC.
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
          { to: "/insights/international-sms-termination-wholesale-buyers-guide", title: "International SMS termination guide", desc: "A handset-based test plan for new suppliers" },
        ]}
      />

      <WhyChooseUs />
      <CTA onOpenInquiriesModal={onOpenInquiriesModal} />
    </div>
  );
};

export default FaqPage;
