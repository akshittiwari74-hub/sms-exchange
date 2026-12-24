import { Link } from "react-router-dom";
import { Globe, Cable, FileCheck2, BadgeCheck, ArrowLeftRight, Wallet } from "lucide-react";
import aggregatorFaqs from "../data/aggregatorFaqs.json";
import CTA from "../components/CTA";
import TestCreditsBanner from "../components/TestCreditsBanner";
import "../styles/pages/Subpages.css";
import { PageHeader, Section, FaqSection, RelatedLinks } from "../components/ui";

// Landing page for wholesale buyers. Only states what
// is already offered elsewhere on the site; no new performance figures.

const offer = [
  { Icon: Globe, title: "A2P and OTP termination", text: "Wholesale termination to 60+ countries, quoted per destination and volume." },
  { Icon: Cable, title: "SMPP and REST API", text: "SMPP v3.4/v5.0 transceiver, transmitter or receiver binds over TLS or IPsec VPN, or a REST API with webhooks." },
  { Icon: FileCheck2, title: "Delivery reports you can use", text: "DLRs with operator error codes, as SMPP deliver_sm (with TLVs where available) or webhook callbacks." },
  { Icon: BadgeCheck, title: "Sender ID registration", text: "Help registering sender IDs and templates where a country requires it, such as US 10DLC and Nigeria." },
  { Icon: ArrowLeftRight, title: "P2P exchange and supplier routes", text: "Bilateral P2P traffic exchange with CDR reconciliation, and buying routes from carriers and aggregators." },
  { Icon: Wallet, title: "Flexible settlement", text: "Pay in EUR, USD or USDT. Prepaid to start, with post-paid terms for approved carriers and volume aggregators." },
];

const steps = [
  { title: "Send your destinations", text: "The countries or MCC-MNCs you need, monthly volume per destination, traffic type (OTP, transactional or marketing) and sender ID type." },
  { title: "Verification", text: "We verify your company and use case (KYC) before any route is opened." },
  { title: "Test bind", text: "We whitelist your server IPs and open a test bind or API key with test credits on your destinations. Test on your own handsets." },
  { title: "Rate card and terms", text: "You receive a rate card for your destinations and agree billing, currency, payment terms and SLA." },
  { title: "Go live", text: "Production routes are switched on and monitored by our NOC. Route problems are reported with operator error codes." },
];

const needs = [
  "Company name, website and registration country",
  "Destinations (countries or MCC-MNC) and monthly volume for each",
  "Traffic type: OTP, transactional, marketing or P2P",
  "Sender ID type: alphanumeric, long number or short code",
  "Connection: SMPP (version, bind type, number of sessions) or REST API",
  "Server IP addresses to whitelist",
];

const specs = [
  ["Protocols", "SMPP v3.4 and v5.0; REST API (JSON) with delivery webhooks"],
  ["Bind types", "Transceiver (TRX), transmitter (TX) and receiver (RX)"],
  ["Transport security", "TLS or point-to-point IPsec VPN; IP whitelisting"],
  ["Encodings", "GSM 7-bit, UCS-2 (Unicode) and 8-bit binary"],
  ["Long messages", "UDH concatenation, SAR TLVs or message_payload"],
  ["Throughput", "Set per account and destination, with configurable window size"],
];

export const AggregatorsPage = ({ onOpenInquiriesModal }) => (
  <div className="page-aggregators">
    <PageHeader
      path="/wholesale-sms-for-aggregators"
      eyebrow="For SMS aggregators, CPaaS platforms and carriers"
      title="Wholesale SMS Termination for Aggregators & CPaaS Providers"
      intro="Buy A2P and OTP termination per destination over SMPP or API, test it on your own handsets first, and settle in EUR, USD or USDT. Built for companies that resell SMS on their own platforms."
    >
      <Link to="/contact?topic=Carrier%20SMPP%20Bind#contact" className="btn btn--primary btn--lg">Request a test bind</Link>
      <Link to="/contact?topic=Wholesale%20SMS%20Rates#contact" className="btn btn--secondary btn--lg">Get a rate card</Link>
    </PageHeader>

    <Section id="offer" eyebrow="What you get" title="What we offer wholesale customers">
      <div className="info-grid-3">
        {offer.map(({ Icon, title, text }) => (
          <div key={title} className="info-card">
            <span className="info-icon"><Icon size={22} strokeWidth={1.75} aria-hidden="true" /></span>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </Section>

    <Section id="onboarding" eyebrow="Onboarding" title="From first message to live traffic" alt narrow>
      <div className="prose">
        <ol>
          {steps.map((s) => (
            <li key={s.title}><strong>{s.title}.</strong> {s.text}</li>
          ))}
        </ol>
        <p>
          Before the test, read our guide on <Link to="/insights/international-sms-termination-wholesale-buyers-guide">international SMS termination: how to test a route</Link>. It
          explains what to measure and how to spot fake delivery reports, on our routes or anyone else's.
        </p>
      </div>
    </Section>

    <Section id="what-we-need" eyebrow="To quote you" title="What we need from you" narrow>
      <div className="prose">
        <ul>
          {needs.map((n) => <li key={n}>{n}</li>)}
        </ul>
      </div>
    </Section>

    <Section id="specs" eyebrow="Technical details" title="Connection specifications" alt narrow>
      <div className="prose">
        <ul>
          {specs.map(([k, v]) => <li key={k}><strong>{k}:</strong> {v}</li>)}
        </ul>
        <p>
          Full details are in the <Link to="/api">API and SMPP documentation</Link> and our guide to{" "}
          <Link to="/insights/smpp-tlv-optional-parameters-guide">SMPP TLV parameters</Link>.
        </p>
      </div>
    </Section>

    <TestCreditsBanner source="aggregators" />

    <FaqSection eyebrow="Wholesale FAQ" title="Questions from aggregators and CPaaS providers" items={aggregatorFaqs} badge="Wholesale" />

    <RelatedLinks
      title="Useful before you start"
      links={[
        { to: "/rates", title: "Wholesale SMS rates", desc: "Per-country rates for A2P and OTP traffic" },
        { to: "/sms-interconnection", title: "Sell us your routes", desc: "Interconnection for operators and carriers" },
        { to: "/smpp-provider", title: "SMPP accounts", desc: "Bind settings, security and onboarding" },
        { to: "/insights/what-is-an-sms-aggregator", title: "Choosing an SMS aggregator", desc: "Route types, red flags and a checklist" },
        { to: "/insights/what-is-sms-hubbing-p2p-sms-hub", title: "P2P SMS hubbing explained", desc: "How operators exchange P2P traffic through a hub" },
      ]}
    />

    <CTA onOpenInquiriesModal={onOpenInquiriesModal} defaultProduct="Wholesale SMS Termination" />
  </div>
);

export default AggregatorsPage;
