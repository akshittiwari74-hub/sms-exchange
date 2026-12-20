import ApiSnippet from "../components/ApiSnippet";
import Services from "../components/Services";
import CTA from "../components/CTA";
import "../styles/pages/Subpages.css";
import { Link } from "react-router-dom";
import { PageHeader, Section, RelatedLinks } from "../components/ui";

// When to use which interface. General protocol facts only.
const chooseRows = [
  ["Best for", "Apps, websites and back-end services", "SMS platforms, aggregators and gateways (Kannel, Jasmin, SMSC)"],
  ["Connection", "One HTTPS request per message", "A persistent TCP session (bind), over TLS or VPN"],
  ["Delivery reports", "Webhook POST to your dlr_url", "deliver_sm PDUs on the same bind"],
  ["Throughput", "Fine for transactional and OTP traffic", "Built for sustained high volume"],
  ["Setup effort", "Minutes: an API key and one request", "Client configuration and IP whitelisting"],
];

const checklist = [
  <>Send numbers in <strong>E.164 format</strong>: a plus sign, the country code and the number without its leading zero, for example +447700900077.</>,
  <>Register your <strong>sender ID</strong> where the destination requires it, such as Nigeria and US 10DLC.</>,
  <>Check the <strong>encoding</strong>: GSM-7 fits 160 characters per message (153 per part when split), Unicode (UCS-2) only 70 (67). Test texts in the <Link to="/tools/sms-character-counter">SMS character counter</Link>.</>,
  <>Set a <strong>dlr_url</strong> and store the message ID we return, so every delivery report can be matched to its message.</>,
  <>Mark one-time passwords with <code>type: otp</code> so they go on OTP-priority routes.</>,
  <>Retry failed OTPs on another channel, and limit sends per number and country to stop SMS pumping.</>,
];

export const ApiPage = ({ onOpenInquiriesModal }) => {
  const dlrCodes = [
    { code: "DELIVRD", status: "Success", desc: "Message successfully delivered to subscriber handset." },
    { code: "UNDELIV", status: "Failed", desc: "Handset unreachable, powered off, or out of network coverage." },
    { code: "EXPIRED", status: "Failed", desc: "Message validity period expired before handset became available." },
    { code: "REJECTD", status: "Blocked", desc: "Blocked by operator spam filter or unregistered Sender ID." },
  ];

  return (
    <div className="page-api">
      <PageHeader path="/api" eyebrow={<>Developer &amp; Carrier Portal</>} title={<>REST SMS API &amp; SMPP Specifications</>} intro={<>Integrate global SMS delivery in minutes with cURL, Node.js, Python SDKs, or establish high-volume SMPP binds with sub-second DLR webhooks.</>}>
        <Link to="/contact?topic=Free%20Test%20Credits#contact" className="btn btn--primary btn--lg">Get API access &amp; test credits</Link>
        <Link to="/rates" className="btn btn--secondary btn--lg">See SMS rates</Link>
      </PageHeader>

      <ApiSnippet />

      {/* DLR Error Code Guide */}
      <section className="subpage-info-section">
        <div className="container">
          <div className="section-heading">
            <p className="stats-eyebrow">DLR Callback Specifications</p>
            <h2>Standard Delivery Report (DLR) Status Codes</h2>
          </div>

          <div className="dlr-table-wrapper">
            <table className="dlr-table">
              <thead>
                <tr>
                  <th>DLR Status Code</th>
                  <th>Delivery State</th>
                  <th>Technical Description</th>
                </tr>
              </thead>
              <tbody>
                {dlrCodes.map((item) => (
                  <tr key={item.code}>
                    <td><span className="dlr-code-badge">{item.code}</span></td>
                    <td><span className={`dlr-state-badge ${item.status.toLowerCase()}`}>{item.status}</span></td>
                    <td>{item.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <Section id="api-or-smpp" eyebrow="Choosing an interface" title="REST SMS API or SMPP: which should you use?" narrow>
        <div className="prose">
          <p>
            Both interfaces reach the same routes and return the same delivery reports. The difference is how you connect.
            Most applications start with the REST API; platforms that already run an SMS gateway, or send sustained volume,
            usually connect over <Link to="/smpp-provider">SMPP</Link>.
          </p>
          <table>
            <thead>
              <tr><th></th><th>REST API</th><th>SMPP v3.4 / v5.0</th></tr>
            </thead>
            <tbody>
              {chooseRows.map(([k, a, b]) => <tr key={k}><td><strong>{k}</strong></td><td>{a}</td><td>{b}</td></tr>)}
            </tbody>
          </table>
          <p>
            The full comparison is in <Link to="/insights/smpp-vs-http-api-wholesale-sms">SMPP vs HTTP API</Link>. Setting up a bind?
            Follow the <Link to="/insights/how-to-configure-smpp-v34-bind-guide">SMPP bind configuration guide</Link>, and decode raw
            PDUs from your logs with the free <Link to="/tools/smpp-pdu-decoder">SMPP PDU decoder</Link>.
          </p>
        </div>
      </Section>

      <Section id="checklist" eyebrow="Before you go live" title="SMS API integration checklist" alt narrow>
        <div className="prose">
          <ul>
            {checklist.map((c, i) => <li key={i}>{c}</li>)}
          </ul>
          <p>
            If messages fail, the <Link to="/insights/smpp-error-codes-dlr-troubleshooting-guide">SMPP error code and DLR reference</Link> and
            the <Link to="/insights/otp-sms-not-received-delivery-troubleshooting-guide">OTP troubleshooting guide</Link> explain each status.
          </p>
        </div>
      </Section>

      <Services />

      <RelatedLinks
        title="Related pages"
        links={[
          { to: "/smpp-provider", title: "SMPP accounts", desc: "SMPP v3.4/v5.0 binds and test binds" },
          { to: "/a2p-sms", title: "A2P SMS for enterprises", desc: "OTP, alerts and notifications" },
          { to: "/tools", title: "Free SMS tools", desc: "Character counter, cost calculator, PDU decoder" },
        ]}
      />

      <CTA onOpenInquiriesModal={onOpenInquiriesModal} />
    </div>
  );
};

export default ApiPage;
