import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { decodePdu, parseHex, EXAMPLES } from "../lib/smppPdu";
import TestCreditsBanner from "../components/TestCreditsBanner";
import "../styles/pages/Subpages.css";
import "../styles/pages/Tools.css";
import { PageHeader, Section, FaqSection, RelatedLinks } from "../components/ui";

const examples = [
  ["submit_sm", "submit_sm"],
  ["deliver_sm_receipt", "Delivery receipt"],
  ["bind_transceiver", "bind_transceiver"],
  ["submit_sm_resp_throttled", "Throttled response"],
  ["enquire_link", "enquire_link"],
];

const faqs = [
  { q: "What is an SMPP PDU?", a: "A PDU (protocol data unit) is one SMPP packet: a 16-byte header with command_length, command_id, command_status and sequence_number, followed by a command-specific body and optional TLV parameters." },
  { q: "How do I get the hex of an SMPP PDU?", a: "Capture the traffic with Wireshark or tcpdump and copy the TCP payload as hex, or enable hex logging in your SMPP client or gateway. Paste one PDU, starting with its 4-byte command_length." },
  { q: "Is it safe to paste PDUs here?", a: "The decoder runs entirely in your browser and sends nothing to our servers. Passwords in bind PDUs are masked in the output. Avoid pasting production credentials anywhere you don't control." },
  { q: "Which PDUs does the decoder understand?", a: "The header of any SMPP v3.4 PDU, plus the full body of bind requests and responses, submit_sm, deliver_sm (including delivery receipts), their responses, and all TLV optional parameters." },
  { q: "Why does it say command_length doesn't match?", a: "The first 4 bytes say how long the PDU should be. If you pasted extra bytes, only the first PDU is decoded; if bytes are missing, the capture was cut off or the sender calculated the length wrongly, a common TLV bug." },
];

function Rows({ rows }) {
  return (
    <table className="tool-result-table">
      <tbody>
        {rows.map((r, i) => (
          <tr key={i} className={r.tlv ? "is-tlv" : r.text ? "is-text" : ""}>
            <th scope="row">{r.name}</th>
            <td>{r.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export const SmppDecoderPage = () => {
  const [input, setInput] = useState(EXAMPLES.submit_sm);
  const result = useMemo(() => {
    if (!input.trim()) return null;
    try { return decodePdu(parseHex(input)); } catch (e) { return { error: e.message }; }
  }, [input]);

  return (
    <div className="page-tool">
      <PageHeader
        path="/tools/smpp-pdu-decoder"
        eyebrow="Free SMPP tool"
        title="SMPP PDU Decoder: Decode submit_sm, deliver_sm & TLVs"
        intro="Paste an SMPP v3.4 PDU in hex to see every field: header, command, status code, addresses, data coding, message text, delivery receipt and TLV parameters. Runs in your browser."
        meta={<>Need an SMPP connection to test against? <Link to="/contact?topic=Carrier%20SMPP%20Bind#contact">Request a free SMPP test bind</Link>.</>}
      />

      <Section id="tool" eyebrow="Decoder" title="Decode an SMPP PDU" narrow>
        <div className="tool-panel">
          <label className="tool-label" htmlFor="pdu-hex">PDU hex (spaces, line breaks and 0x are ignored)</label>
          <textarea id="pdu-hex" className="tool-textarea tool-textarea--mono" value={input} onChange={(e) => setInput(e.target.value)} spellCheck="false" />
          <div className="tool-buttons">
            {examples.map(([k, label]) => (
              <button key={k} type="button" className="tool-chip" onClick={() => setInput(EXAMPLES[k])}>{label}</button>
            ))}
            <button type="button" className="tool-chip" onClick={() => setInput("")}>Clear</button>
          </div>

          <div aria-live="polite">
            {result?.error && <div className="tool-warn">{result.error}</div>}
            {result && !result.error && (
              <>
                <div className="tool-stats">
                  <div className="tool-stat"><span className="tool-stat-label">Command</span><span className="tool-stat-value tool-stat-value--accent" style={{ fontSize: "1.05rem" }}>{result.name}</span></div>
                  <div className="tool-stat"><span className="tool-stat-label">Status</span><span className="tool-stat-value" style={{ fontSize: "1.05rem" }}>{result.header[2].value.split(" (")[1]?.replace(")", "")}</span></div>
                  <div className="tool-stat"><span className="tool-stat-label">Sequence</span><span className="tool-stat-value">{result.header[3].value}</span></div>
                </div>
                {result.warnings.map((w) => <div key={w} className="tool-warn">{w}</div>)}
                <h3 className="tool-result-heading">Header</h3>
                <Rows rows={result.header} />
                {result.fields.length > 0 && (<><h3 className="tool-result-heading">Body</h3><Rows rows={result.fields} /></>)}
              </>
            )}
          </div>
          <p className="tool-note">Decoding happens in your browser. Nothing is sent or stored.</p>
        </div>
      </Section>

      <Section id="structure" eyebrow="Reference" title="SMPP PDU structure" alt narrow>
        <div className="prose">
          <table>
            <thead><tr><th>Bytes</th><th>Field</th><th>Meaning</th></tr></thead>
            <tbody>
              <tr><td>0–3</td><td><code>command_length</code></td><td>Total PDU length in bytes, including the header and every TLV</td></tr>
              <tr><td>4–7</td><td><code>command_id</code></td><td>The command; responses have the top bit set (0x80000000)</td></tr>
              <tr><td>8–11</td><td><code>command_status</code></td><td>0 in requests; the result code in responses (0 = ESME_ROK)</td></tr>
              <tr><td>12–15</td><td><code>sequence_number</code></td><td>Matches each response to its request</td></tr>
              <tr><td>16+</td><td>Body</td><td>Mandatory fields for the command, then optional TLVs</td></tr>
            </tbody>
          </table>
          <p>
            Status codes are explained in the <Link to="/insights/smpp-error-codes-dlr-troubleshooting-guide">SMPP error code reference</Link>,
            optional parameters in <Link to="/insights/smpp-tlv-optional-parameters-guide">SMPP TLV parameters explained</Link>, and the full
            client set-up in <Link to="/insights/how-to-configure-smpp-v34-bind-guide">how to configure an SMPP bind</Link>.
          </p>
          <h3>Common problems the decoder shows</h3>
          <ul>
            <li><strong>command_length mismatch:</strong> TLVs added without updating the length, so the peer misreads the next PDU.</li>
            <li><strong>Wrong TON/NPI:</strong> an alphanumeric sender sent with TON 1 instead of 5 is often rejected or rewritten.</li>
            <li><strong>registered_delivery = 0:</strong> no delivery receipts will come back.</li>
            <li><strong>Text in two places:</strong> short_message and message_payload both set, which many SMSCs reject.</li>
          </ul>
        </div>
      </Section>

      <TestCreditsBanner source="tool-decoder" title="Test your SMPP client against a live bind" text="We'll open a test SMPP account with free credits on your destinations, so you can check binds, PDUs and delivery receipts end to end." />

      <FaqSection eyebrow="FAQ" title="SMPP decoder questions" items={faqs} badge="SMPP" />

      <RelatedLinks
        title="More free tools"
        links={[
          { to: "/tools/sms-character-counter", title: "SMS character counter", desc: "GSM-7 vs Unicode and SMS parts" },
          { to: "/tools/sms-cost-calculator", title: "SMS cost calculator", desc: "Cost per delivered message, two routes compared" },
          { to: "/smpp-provider", title: "SMPP accounts", desc: "Bind settings, security and onboarding" },
        ]}
      />
    </div>
  );
};

export default SmppDecoderPage;
