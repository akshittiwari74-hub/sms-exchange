import { Link } from "react-router-dom";
import { RadioTower, Network, Globe, ArrowLeftRight } from "lucide-react";
import supplierFaqs from "../data/supplierFaqs.json";
import CTA from "../components/CTA";
import "../styles/pages/Subpages.css";
import { PageHeader, Section, FaqSection, RelatedLinks } from "../components/ui";

// Landing page for route suppliers: operators, aggregators and carriers who
// want to sell termination to NAMX. Mirrors the aggregator page's structure.

const partners = [
  { Icon: RadioTower, title: "Mobile network operators", text: "A2P termination into your own network, or international A2P and P2P hubbing agreements." },
  { Icon: Network, title: "Aggregators with operator connections", text: "Routes where you hold the operator connection or are one hop from it, for OTP and transactional traffic." },
  { Icon: Globe, title: "Wholesale carriers", text: "Multi-destination route offers, with the route type stated clearly for each destination." },
  { Icon: ArrowLeftRight, title: "Bilateral partners", text: "Terminate our traffic and send us yours: two-way exchange, reconciled with CDRs." },
];

const lookFor = [
  "The route type stated for each destination: direct, through a named partner, or other. Routes described as direct must be direct.",
  "Genuine delivery reports from the operator, with error codes. No generated DLRs.",
  "Sender IDs and message content delivered as sent, unless agreed otherwise.",
  "Stable throughput, with an agreed TPS and window size per bind.",
  "Advance notice of rate changes, as agreed in the contract.",
  "A NOC contact for faults, maintenance and route changes.",
];

const steps = [
  { title: "Send your offer", text: "Your rate card per MCC-MNC (CSV or Excel), the route type for each destination, the traffic types you accept (OTP, transactional, marketing) and your sender ID support." },
  { title: "Company checks", text: "KYC in both directions: company registration, references and contacts." },
  { title: "Technical setup", text: "We connect to your SMPP server (v3.4 or v5.0) or HTTP API from whitelisted IPs, over TLS or VPN, and agree TPS, window size and DLR format." },
  { title: "Test traffic", text: "We send test messages to handsets on each network and compare the results with your DLRs. Only routes that pass go live." },
  { title: "Agreement and go-live", text: "Billing cycle, currency (EUR, USD or USDT), payment terms, rate-change notice and NOC contacts are agreed, then live traffic starts with ongoing quality monitoring." },
];

const specs = [
  ["Protocols", "SMPP v3.4 or v5.0 (we connect as the ESME), or HTTP API"],
  ["Security", "IP whitelisting; TLS or IPsec VPN"],
  ["Delivery reports", "deliver_sm with a standard receipt, plus receipted_message_id, message_state and network_error_code TLVs where available"],
  ["Encodings", "GSM 7-bit and UCS-2 (Unicode), including concatenated messages"],
  ["Rate cards", "Per MCC-MNC, in EUR or USD, with effective dates"],
  ["Billing", "Weekly or monthly cycle; CDR reconciliation on request"],
];

export const InterconnectPage = ({ onOpenInquiriesModal }) => (
  <div className="page-interconnect">
    <PageHeader
      path="/sms-interconnection"
      eyebrow="For operators, aggregators and wholesale carriers"
      title="SMS Interconnection: Sell Your Routes to NAMX Telecom"
      intro="We buy A2P and OTP SMS termination from mobile operators, aggregators and wholesale carriers. Send us your rate card: we test your routes on real handsets, agree terms and send live traffic. Two-way exchange is welcome."
    >
      <Link to="/contact?topic=Become%20a%20Partner%20%2F%20Supplier#contact" className="btn btn--primary btn--lg">Send your rate card</Link>
      <a href="mailto:admin@namxtelecom.site?subject=SMS%20route%20offer" className="btn btn--secondary btn--lg">Email our routing team</a>
    </PageHeader>

    <Section id="partners" eyebrow="Who we work with" title="Who we interconnect with">
      <div className="info-grid-2">
        {partners.map(({ Icon, title, text }) => (
          <div key={title} className="info-card">
            <span className="info-icon"><Icon size={22} strokeWidth={1.75} aria-hidden="true" /></span>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </Section>

    <Section id="requirements" eyebrow="Route quality" title="What we look for in a supplier route" alt narrow>
      <div className="prose">
        <ul>
          {lookFor.map((n) => <li key={n}>{n}</li>)}
        </ul>
        <p>
          We don't buy SIM-box or grey routes, routes that generate delivery reports, or routes that change the sender ID or
          content without agreement. Our guide to <Link to="/insights/fake-dlr-detection-sms-delivery-reports">detecting fake DLRs</Link> explains
          how we check.
        </p>
      </div>
    </Section>

    <Section id="process" eyebrow="Process" title="How interconnection works" narrow>
      <div className="prose">
        <ol>
          {steps.map((s) => (
            <li key={s.title}><strong>{s.title}.</strong> {s.text}</li>
          ))}
        </ol>
      </div>
    </Section>

    <Section id="specs" eyebrow="Technical details" title="Technical requirements" alt narrow>
      <div className="prose">
        <ul>
          {specs.map(([k, v]) => <li key={k}><strong>{k}:</strong> {v}</li>)}
        </ul>
        <p>
          Need termination as well? We sell routes to 195+ countries: see{" "}
          <Link to="/wholesale-sms-for-aggregators">wholesale SMS for aggregators and carriers</Link>.
        </p>
      </div>
    </Section>

    <FaqSection eyebrow="Supplier FAQ" title="Questions from route suppliers" items={supplierFaqs} badge="Suppliers" />

    <RelatedLinks
      title="Useful for suppliers"
      links={[
        { to: "/wholesale-sms-for-aggregators", title: "Buy termination from us", desc: "Two-way partners can also use our routes" },
        { to: "/insights/international-sms-termination-wholesale-buyers-guide", title: "How we test routes", desc: "The handset test plan new routes go through" },
        { to: "/insights/smpp-tlv-optional-parameters-guide", title: "SMPP TLV parameters", desc: "The DLR fields we read from your receipts" },
      ]}
    />

    <CTA onOpenInquiriesModal={onOpenInquiriesModal} defaultProduct="Become a Partner / Supplier" />
  </div>
);

export default InterconnectPage;
