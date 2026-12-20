import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { analyseSms, gsmSafe, isGsmChar, SMART_REPLACEMENTS } from "../lib/smsEncoding";
import TestCreditsBanner from "../components/TestCreditsBanner";
import "../styles/pages/Subpages.css";
import "../styles/pages/Tools.css";
import { PageHeader, Section, FaqSection, RelatedLinks } from "../components/ui";

const SAMPLE = "Your MyBrand verification code is 482913. It expires in 5 minutes. Don't share it with anyone.";

const faqs = [
  { q: "How many characters are in one SMS?", a: "160 characters with the GSM-7 alphabet, or 70 characters when the message needs UCS-2 (Unicode), for example for Arabic, Hindi, Chinese or emoji." },
  { q: "Why does a long SMS allow only 153 characters per part?", a: "Each part of a concatenated message carries a User Data Header that tells the phone how to join the parts. It takes 6 bytes, which leaves 153 GSM-7 characters or 67 UCS-2 characters per part." },
  { q: "Why did one character turn my SMS into Unicode?", a: "If any character is outside the GSM-7 alphabet, such as a curly quote, an em dash or an emoji, the whole message has to be sent as UCS-2, which cuts the limit from 160 to 70 characters per message." },
  { q: "Which characters count as two in GSM-7?", a: "Characters from the GSM extension table, ^ { } \\ [ ] ~ | and €, are sent as an escape code plus the character, so each one uses two of the 160 positions." },
  { q: "Am I charged for every part of a long SMS?", a: "Yes. Each part is delivered as a separate message and is normally billed as one, so a 3-part message usually costs three times the per-message rate." },
];

function Highlighted({ text }) {
  return Array.from(text).map((c, i) => {
    if (!isGsmChar(c)) return <mark key={i} className="tool-nongsm" title="Not in GSM-7: forces UCS-2">{c}</mark>;
    if ("^{}\\[~]|€".includes(c)) return <span key={i} className="tool-ext" title="GSM extension character: counts as 2">{c}</span>;
    return c;
  });
}

export const SmsCounterPage = () => {
  const [text, setText] = useState(SAMPLE);
  const [rate, setRate] = useState("0.02");
  const r = useMemo(() => analyseSms(text), [text]);
  const fixable = r.nonGsm.filter((c) => SMART_REPLACEMENTS[c] !== undefined);
  const cost = Number(rate) > 0 ? (Number(rate) * r.parts).toFixed(4) : null;

  return (
    <div className="page-tool">
      <PageHeader
        path="/tools/sms-character-counter"
        eyebrow="Free SMS tool"
        title="SMS Character Counter & Segment Calculator"
        intro="Paste your message to see whether it uses GSM-7 or Unicode (UCS-2), how many characters it has and how many SMS parts you'll be billed for. Characters that force Unicode are highlighted."
        meta={<>Ready to send? <Link to="/contact?topic=Free%20Test%20Credits#contact">Get free test credits</Link> on NAMX routes to 60+ countries.</>}
      />

      <Section id="tool" eyebrow="Counter" title="Count characters and SMS parts" narrow>
        <div className="tool-panel">
          <label className="tool-label" htmlFor="sms-text">Your message</label>
          <textarea id="sms-text" className="tool-textarea" value={text} onChange={(e) => setText(e.target.value)} spellCheck="false" />
          <div className="tool-buttons">
            <button type="button" className="tool-chip" onClick={() => setText(SAMPLE)}>OTP example</button>
            <button type="button" className="tool-chip" onClick={() => setText("Your order #4821 has shipped 📦 Track it here: https://example.com/t/4821")}>With emoji</button>
            <button type="button" className="tool-chip" onClick={() => setText("Prices from €9 [today only] – reply STOP to opt out")}>Extension chars</button>
            <button type="button" className="tool-chip" onClick={() => setText("")}>Clear</button>
          </div>

          <div className="tool-stats" aria-live="polite">
            <div className="tool-stat"><span className="tool-stat-label">Encoding</span><span className="tool-stat-value tool-stat-value--accent">{r.encoding}</span></div>
            <div className="tool-stat"><span className="tool-stat-label">Characters</span><span className="tool-stat-value">{r.characters}</span></div>
            <div className="tool-stat"><span className="tool-stat-label">Length ({r.unitName})</span><span className="tool-stat-value">{r.total}</span></div>
            <div className="tool-stat"><span className="tool-stat-label">SMS parts</span><span className="tool-stat-value tool-stat-value--accent">{r.parts}</span></div>
            <div className="tool-stat"><span className="tool-stat-label">Left in this part</span><span className="tool-stat-value">{r.parts ? r.remaining : r.perPart}</span></div>
          </div>

          {r.parts > 1 && (
            <p className="tool-note">Split into {r.parts} parts of up to {r.perPart} {r.unitName} each: {r.partSizes.join(" + ")}.</p>
          )}
          {r.extensionChars > 0 && (
            <p className="tool-note">{r.extensionChars} GSM extension character{r.extensionChars > 1 ? "s" : ""} (shown in blue) count{r.extensionChars > 1 ? "" : "s"} as 2.</p>
          )}
          {r.nonGsm.length > 0 && (
            <div className="tool-warn">
              <strong>Unicode required.</strong> These characters aren't in GSM-7 and cut the limit to 70 per message: {r.nonGsm.map((c) => JSON.stringify(c)).join(", ")}.
              {fixable.length > 0 && (
                <> <button type="button" className="tool-chip" style={{ marginLeft: 6 }} onClick={() => setText(gsmSafe(text))}>Replace smart quotes &amp; dashes</button></>
              )}
            </div>
          )}

          {text && <div className="tool-preview" aria-label="Message preview"><Highlighted text={text} /></div>}

          <div className="tool-row" style={{ marginTop: 18 }}>
            <div>
              <label className="tool-label" htmlFor="rate">Rate per SMS part (optional)</label>
              <input id="rate" className="tool-input" type="number" min="0" step="0.0001" value={rate} onChange={(e) => setRate(e.target.value)} />
            </div>
            <div>
              <span className="tool-label">Cost of this message</span>
              <div className="tool-stat"><span className="tool-stat-value">{cost !== null ? cost : "–"}</span></div>
            </div>
          </div>
          <p className="tool-note">Your text stays in your browser. Nothing is sent or stored.</p>
        </div>
      </Section>

      <Section id="limits" eyebrow="How it works" title="SMS length limits explained" alt narrow>
        <div className="prose">
          <table>
            <thead><tr><th>Encoding</th><th>Used for</th><th>One SMS</th><th>Per part (long SMS)</th></tr></thead>
            <tbody>
              <tr><td><strong>GSM-7</strong></td><td>Latin letters, digits, common punctuation</td><td>160 characters</td><td>153 characters</td></tr>
              <tr><td><strong>UCS-2</strong></td><td>Any other script, emoji, curly quotes</td><td>70 characters</td><td>67 characters</td></tr>
            </tbody>
          </table>
          <p>
            A message longer than one SMS is split into parts, each with a small header so the phone can join them back together. The phone
            shows one message, but operators deliver and bill each part separately.
          </p>
          <h3>Characters that catch people out</h3>
          <ul>
            <li><strong>Curly quotes and dashes</strong> (’ “ ” – —) pasted from a word processor switch the whole message to UCS-2.</li>
            <li><strong>Emoji</strong> need UCS-2, and most take two of the 70 positions.</li>
            <li><strong>Extension characters</strong> ^ {"{ }"} \ [ ] ~ | € are in GSM-7 but count as two.</li>
            <li><strong>Accented letters:</strong> some (é, è, ü, ñ, à) are in GSM-7; others (á, í, ó, ú, ç, ê) are not.</li>
          </ul>
          <p>
            For OTPs, keep the message in GSM-7 and inside one part: it's cheaper and arrives as a single message on every phone. See our
            guide on <Link to="/insights/otp-sms-not-received-delivery-troubleshooting-guide">why OTP SMS aren't received</Link>, and
            how encoding is set over SMPP in <Link to="/insights/what-is-smpp-v34-guide">What is SMPP?</Link>
          </p>
        </div>
      </Section>

      <TestCreditsBanner source="tool-counter" />

      <FaqSection eyebrow="FAQ" title="SMS length questions" items={faqs} badge="SMS length" />

      <RelatedLinks
        title="More free tools"
        links={[
          { to: "/tools/sms-cost-calculator", title: "SMS cost calculator", desc: "Cost per delivered message, two routes compared" },
          { to: "/tools/smpp-pdu-decoder", title: "SMPP PDU decoder", desc: "Decode submit_sm, deliver_sm and bind PDUs" },
          { to: "/rates", title: "SMS rates by country", desc: "Indicative wholesale rates per destination" },
        ]}
      />
    </div>
  );
};

export default SmsCounterPage;
