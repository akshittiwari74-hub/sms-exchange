import { Link } from "react-router-dom";
import { Cable, ShieldCheck, FileCheck2, Gauge, Globe, Wrench } from "lucide-react";
import smppFaqs from "../data/smppFaqs.json";
import CTA from "../components/CTA";
import TestCreditsBanner from "../components/TestCreditsBanner";
import "../styles/pages/Subpages.css";
import { PageHeader, Section, FaqSection, RelatedLinks } from "../components/ui";

// Commercial landing page for "SMPP provider / SMPP account / SMPP connection".
// Only states what the site already offers elsewhere; no performance figures.

const offer = [
  { Icon: Cable, title: "SMPP v3.4 and v5.0 binds", text: "Transceiver, transmitter or receiver binds, with as many sessions as your traffic needs, agreed per account." },
  { Icon: ShieldCheck, title: "Secure connections", text: "IP whitelisting on every account, with TLS or a point-to-point IPsec VPN for production binds." },
  { Icon: FileCheck2, title: "Delivery reports you can parse", text: "deliver_sm receipts in the standard text format, plus receipted_message_id, message_state and network_error_code TLVs where available." },
  { Icon: Gauge, title: "Throughput and window size", text: "TPS and window size set per account and destination, so your client never has to guess its limits." },
  { Icon: Globe, title: "195+ destinations", text: "A2P and OTP termination to 250+ operators, with the route type stated per destination and a rate card per MCC-MNC." },
  { Icon: Wrench, title: "Engineers who speak SMPP", text: "Help with TON/NPI, encodings, concatenation, vendor TLVs and DLR mapping during the test bind, not after go-live." },
];

const setup = [
  { title: "Tell us what you send", text: "Destinations, monthly volume, traffic type (OTP, transactional or marketing) and sender ID type." },
  { title: "KYC", text: "We verify your company and use case before an account is opened." },
  { title: "Credentials", text: "You receive a host, port, system_id and password; we whitelist your server IPs and agree TPS, window size and bind type." },
  { title: "Test bind", text: "Bind, send test traffic to your own handsets on each network, and check delivery reports against what arrived." },
  { title: "Go live", text: "Production routes are switched on, with a rate card per destination and billing in EUR, USD or USDT." },
];

const clientSettings = [
  ["SMPP version", "interface_version 0x34 (v3.4); v5.0 on request"],
  ["Bind type", "bind_transceiver recommended (messages and receipts on one session)"],
  ["Sender (alphanumeric)", "source_addr_ton 5, source_addr_npi 0"],
  ["Sender (number)", "source_addr_ton 1, source_addr_npi 1, international format"],
  ["Destination", "dest_addr_ton 1, dest_addr_npi 1, E.164 without the +"],
  ["Delivery receipts", "registered_delivery 1"],
  ["Encoding", "data_coding 0 (GSM 7-bit) or 8 (UCS-2)"],
  ["Long messages", "UDH (esm_class 0x40), SAR TLVs or message_payload"],
  ["Keep-alive", "enquire_link every 30–60 seconds when idle"],
];

const whoFor = [
  { title: "SMS aggregators and resellers", text: "Add destinations to your platform and route by quality and price, with an SMPP connection that is configuration, not development." },
  { title: "CPaaS and messaging platforms", text: "A wholesale supplier for OTP and transactional traffic, with DLRs your routing engine can trust." },
  { title: "Enterprises with an SMS gateway", text: "If you already run Kannel, Jasmin or a commercial SMSC, SMPP is the natural way to connect. Otherwise, our REST API is simpler." },
  { title: "Operators", text: "Termination into 195+ countries over a single bind, alongside interconnection for your own routes." },
];

export const SmppProviderPage = ({ onOpenInquiriesModal }) => (
  <div className="page-smpp-provider">
    <PageHeader
      path="/smpp-provider"
      eyebrow="SMPP accounts for aggregators, platforms and enterprises"
      title="SMPP Provider: SMPP v3.4 & v5.0 Connections for A2P SMS"
      intro="Get an SMPP account for wholesale A2P and OTP SMS to 195+ countries. Bind over TLS or VPN, test every destination on your own handsets, then go live with a rate card per network."
    >
      <Link to="/contact?topic=Carrier%20SMPP%20Bind#contact" className="btn btn--primary btn--lg">Request an SMPP test bind</Link>
      <Link to="/rates" className="btn btn--secondary btn--lg">See SMS rates</Link>
    </PageHeader>

    <Section id="offer" eyebrow="What you get" title="What's included in an SMPP account">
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

    <Section id="who" eyebrow="Who it's for" title="Who uses an SMPP connection" alt>
      <div className="info-grid-2">
        {whoFor.map((w) => (
          <div key={w.title} className="info-card">
            <h3>{w.title}</h3>
            <p>{w.text}</p>
          </div>
        ))}
      </div>
      <div className="prose" style={{ marginTop: 24 }}>
        <p>
          Not sure which to use? Our comparison of <Link to="/insights/smpp-vs-http-api-wholesale-sms">SMPP vs HTTP API</Link> explains
          the trade-offs in throughput, delivery reports and engineering effort.
        </p>
      </div>
    </Section>

    <Section id="setup" eyebrow="Getting connected" title="How to get an SMPP account" narrow>
      <div className="prose">
        <ol>
          {setup.map((s) => (
            <li key={s.title}><strong>{s.title}.</strong> {s.text}</li>
          ))}
        </ol>
        <p>
          The full client configuration, with a code example, is in our step-by-step guide to{" "}
          <Link to="/insights/how-to-configure-smpp-v34-bind-guide">configuring an SMPP bind</Link>.
        </p>
      </div>
    </Section>

    <Section id="settings" eyebrow="Client settings" title="Typical SMPP client settings" alt narrow>
      <div className="prose">
        <table>
          <thead><tr><th>Setting</th><th>Value</th></tr></thead>
          <tbody>
            {clientSettings.map(([k, v]) => <tr key={k}><td><strong>{k}</strong></td><td>{v}</td></tr>)}
          </tbody>
        </table>
        <p>
          Error responses are explained in the <Link to="/insights/smpp-error-codes-dlr-troubleshooting-guide">SMPP error code reference</Link>,
          and optional parameters in <Link to="/insights/smpp-tlv-optional-parameters-guide">SMPP TLV parameters explained</Link>.
          To read a raw PDU from your logs, paste the hex into our free <Link to="/tools/smpp-pdu-decoder">SMPP PDU decoder</Link>.
        </p>
      </div>
    </Section>

    <Section id="choose" eyebrow="Buying advice" title="How to choose an SMPP provider" narrow>
      <div className="prose">
        <ul>
          <li><strong>Ask for the route type per destination:</strong> direct to the operator, through a named partner, or other. A rate card alone doesn't tell you.</li>
          <li><strong>Test on real handsets:</strong> delivery reports come from the supplier's chain and can be generated. Compare them with what actually arrives.</li>
          <li><strong>Check the receipts:</strong> genuine DLRs carry varied operator error codes and realistic delivery times. See <Link to="/insights/fake-dlr-detection-sms-delivery-reports">how to detect fake DLRs</Link>.</li>
          <li><strong>Agree limits up front:</strong> TPS, window size, number of sessions and the vendor-specific error codes you may receive.</li>
          <li><strong>Check registration support:</strong> countries such as India (DLT), the UAE and the USA (10DLC) need sender or template registration before traffic is accepted.</li>
        </ul>
      </div>
    </Section>

    <TestCreditsBanner source="smpp-provider" />

    <FaqSection eyebrow="SMPP FAQ" title="SMPP account questions" items={smppFaqs} badge="SMPP" />

    <RelatedLinks
      title="Related pages"
      links={[
        { to: "/wholesale-sms-for-aggregators", title: "Wholesale SMS for aggregators", desc: "Termination, rate cards and onboarding" },
        { to: "/insights/what-is-smpp-v34-guide", title: "What is SMPP?", desc: "The protocol, PDUs and session lifecycle" },
        { to: "/api", title: "SMPP & API documentation", desc: "Endpoints, PDUs and code samples" },
      ]}
    />

    <CTA onOpenInquiriesModal={onOpenInquiriesModal} defaultProduct="SMPP Connectivity" />
  </div>
);

export default SmppProviderPage;
