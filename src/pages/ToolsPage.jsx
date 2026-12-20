import { Link } from "react-router-dom";
import TestCreditsBanner from "../components/TestCreditsBanner";
import "../styles/pages/Subpages.css";
import "../styles/pages/Tools.css";
import { PageHeader, Section, RelatedLinks } from "../components/ui";

const tools = [
  {
    to: "/tools/sms-character-counter",
    title: "SMS Character Counter",
    text: "See whether a message is GSM-7 or Unicode, how many characters it has and how many SMS parts it will be billed as. Highlights the characters that force Unicode.",
  },
  {
    to: "/tools/sms-cost-calculator",
    title: "SMS Cost Calculator",
    text: "Compare two routes on cost per delivered message, using your volume, message length, rates and measured delivery.",
  },
  {
    to: "/tools/smpp-pdu-decoder",
    title: "SMPP PDU Decoder",
    text: "Paste an SMPP PDU in hex and decode the header, status code, body fields, delivery receipt and TLVs.",
  },
];

export const ToolsPage = () => (
  <div className="page-tools">
    <PageHeader
      path="/tools"
      eyebrow="Free tools"
      title="Free SMS & SMPP Tools"
      intro="Free tools for people who send and buy SMS: count characters and SMS parts, compare routes on real cost, and decode SMPP PDUs. Everything runs in your browser; nothing you paste is sent or stored."
      meta={<>Buying SMS routes? <Link to="/contact?topic=Wholesale%20SMS%20Rates#contact">Get a rate card</Link> or <Link to="/contact?topic=Free%20Test%20Credits#contact">free test credits</Link>.</>}
    />

    <Section id="tools" eyebrow="Tools" title="Choose a tool">
      <div className="tool-cards">
        {tools.map((t) => (
          <Link key={t.to} to={t.to} className="tool-card">
            <h2>{t.title}</h2>
            <p>{t.text}</p>
            <span className="tool-card-link">Open tool →</span>
          </Link>
        ))}
      </div>
    </Section>

    <TestCreditsBanner source="tools-hub" />

    <RelatedLinks
      title="Guides that go with the tools"
      links={[
        { to: "/insights/what-is-smpp-v34-guide", title: "What is SMPP?", desc: "The protocol, PDUs and session lifecycle" },
        { to: "/insights/smpp-error-codes-dlr-troubleshooting-guide", title: "SMPP error codes", desc: "Every command_status and DLR status" },
        { to: "/insights/wholesale-sms-pricing-termination-rates", title: "How SMS pricing works", desc: "Rate cards, billing and cost per delivered message" },
      ]}
    />
  </div>
);

export default ToolsPage;
