import { Link, useParams } from "react-router-dom";
import corridors from "../data/corridors.json";
import posts from "virtual:posts-meta";
import CTA from "../components/CTA";
import TestCreditsBanner from "../components/TestCreditsBanner";
import "../styles/pages/Subpages.css";
import EmojiIcon from "../components/EmojiIcon";
import { PageHeader, Section, FaqSection } from "../components/ui";

export const LocationPage = ({ onOpenInquiriesModal, forcedLocation, navigate }) => {
  const params = useParams();
  const rawKey = (forcedLocation || params?.location || "").toLowerCase().replace("bulk-sms-", "");

  // Fallback if not directly matched in corridors.json
  const data = corridors[rawKey] || {
    country: rawKey ? rawKey.toUpperCase() : "Global",
    flag: "🌐",
    iso: rawKey.toUpperCase(),
    dialCode: "",
    title: `Global Wholesale Bulk SMS & SMPP Gateway Provider in ${rawKey.toUpperCase()}`,
    subtitle: `A2P and OTP SMS termination over SMPP v3.4 binds or REST API for ${rawKey.toUpperCase()}.`,
    regulatoryBody: "National Telecommunications Regulatory Authority",
    senderIdType: "Alphanumeric / Short Code compliant with local telecom regulations",
    avgLatency: "Measured on your own test traffic",
    dlrRate: "Verified per network in your handset test",
    supportedProtocols: "SMPP v3.4 / v5.0 over TLS, REST JSON API",
    defaultEncoding: "GSM 7-bit & UCS-2 Unicode",
    complianceNotes: "Full compliance with national telecommunications anti-spam legislation and consumer protection frameworks.",
    networks: [
      { name: "Primary route", mcc: "---", mnc: "--", marketShare: "Primary", routeType: "A2P termination", tps: "Agreed per bind", latency: "Shown in your test" },
      { name: "Secondary route", mcc: "---", mnc: "--", marketShare: "Secondary", routeType: "A2P termination", tps: "Agreed per bind", latency: "Shown in your test" }
    ],
    faqs: [
      {
        q: `How quickly can I provision an SMPP bind for ${rawKey.toUpperCase()}?`,
        a: "Standard SMPP v3.4/v5.0 transceiver binds with IP whitelisting are set up by our NOC team once KYC is complete, usually the same working day."
      }
    ]
  };

  const relatedPosts = (data.relatedGuides || [])
    .map((slug) => posts.find((p) => p.slug === slug))
    .filter(Boolean);

  const handleNav = (e, path) => {
    e.preventDefault();
    if (navigate) {
      navigate(path);
    }
  };

  // Guide-only pages (guideOnly in corridors.json) explain a country's SMS rules
  // without selling routes there: NAMX has no live route to that country.
  const guideOnly = Boolean(data.guideOnly);

  const corridorLinks = [
    { path: "/bulk-sms-usa", name: "🇺🇸 USA & 10DLC" },
    { path: "/bulk-sms-uk", name: "🇬🇧 United Kingdom" },
    { path: "/bulk-sms-nigeria", name: "🇳🇬 Nigeria & West Africa" },
    { path: "/otp-sms", name: "OTP SMS & 2FA delivery" },
    { path: "/a2p-sms", name: "A2P SMS for enterprises" },
    { path: "/smpp-provider", name: "SMPP connection & test binds" },
    { path: "/coverage", name: "Global coverage" },
  ].filter((l) => l.path !== `/bulk-sms-${rawKey}`);

  return (
    <div className="page-location">
      <PageHeader
        path={`/bulk-sms-${rawKey}`}
        eyebrow={<>{data.flag} {data.country} · {guideOnly ? "SMS regulations guide" : data.eyebrow || <>Direct operator routes &amp; SMPP</>}</>}
        title={data.title}
        intro={data.subtitle}
        meta={guideOnly ? <>NAMX Telecom does not currently offer routes to this country. This page is a guide to its SMS rules; see the <Link to="/coverage#destinations">countries with active routes</Link>.</> : undefined}
      >
        {guideOnly ? (
          <a href="/coverage#destinations" onClick={(e) => handleNav(e, "/coverage")} className="btn btn--primary btn--lg">
            See countries with live routes
          </a>
        ) : (
          <>
            <button type="button" className="btn btn--primary btn--lg" onClick={onOpenInquiriesModal}>
              Request a {data.country} quote
            </button>
            <a href="/coverage" onClick={(e) => handleNav(e, "/coverage")} className="btn btn--secondary btn--lg">
              View global coverage
            </a>
          </>
        )}
      </PageHeader>

      <Section
        id="specs"
        eyebrow={guideOnly ? "Regulation" : "Regulation & protocol specs"}
        title={guideOnly ? `${data.country} SMS regulations at a glance` : `${data.country} telecom interconnect specifications`}
      >
        <div className="info-grid-3">
          <div className="info-card ui-kv">
            <span className="info-icon"><EmojiIcon char="🏛️" /></span>
            <h3>Regulatory authority</h3>
            <p><strong>Governing body:</strong> {data.regulatoryBody}</p>
            <p>{data.complianceNotes}</p>
          </div>
          <div className="info-card ui-kv">
            <span className="info-icon"><EmojiIcon char="🏷️" /></span>
            <h3>Sender ID regulations</h3>
            <p><strong>Supported format:</strong> {data.senderIdType}</p>
            <p>Supported encodings include standard GSM 03.38 7-bit and UCS-2 16-bit Unicode.</p>
          </div>
          {!guideOnly && (
            <div className="info-card ui-kv">
              <span className="info-icon"><EmojiIcon char="⚡" /></span>
              <h3>Network benchmarks</h3>
              <p><strong>Average delivery latency:</strong> {data.avgLatency}</p>
              <p><strong>Handset DLR rate:</strong> {data.dlrRate}</p>
              <p><strong>Protocols:</strong> {data.supportedProtocols}</p>
            </div>
          )}
        </div>
      </Section>

      {data.guideIntro && (
        <Section id="country-guide" eyebrow={`${data.country} A2P SMS guide`} title={`Sending business SMS to ${data.country}: what you need to know`} alt narrow>
          <div className="prose">
            {data.guideIntro.map((para, i) => <p key={i}>{para}</p>)}
            {data.checklist && (
              <>
                <h3>{data.country} SMS compliance checklist</h3>
                <ol>
                  {data.checklist.map((item, i) => <li key={i}>{item}</li>)}
                </ol>
              </>
            )}
          </div>
          {data.numberTypes && (
            <>
              <h3 className="ui-subhead">Sender types in {data.country} compared</h3>
              <div className="dlr-table-wrapper">
                <table className="dlr-table">
                  <thead>
                    <tr><th>Sender type</th><th>Throughput</th><th>Setup time</th><th>Best for</th></tr>
                  </thead>
                  <tbody>
                    {data.numberTypes.map((t) => (
                      <tr key={t.type}>
                        <td><strong>{t.type}</strong></td><td>{t.throughput}</td><td>{t.setup}</td><td>{t.bestFor}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </Section>
      )}

      <Section
        id="operators"
        eyebrow={guideOnly ? "Mobile networks" : "Operator routes"}
        title={guideOnly ? `${data.country} mobile network operators` : `${data.country} mobile network operator routes`}
        intro={guideOnly
          ? `The main mobile networks in ${data.country}, with the MCC-MNC codes used for routing and delivery reports.`
          : data.operatorsIntro || "Direct mobile network operator routes with MCC-MNC mapping, throughput and latency benchmarks."}
      >
        <div className="dlr-table-wrapper">
          <table className="dlr-table">
            <thead>
              <tr>
                <th>Mobile operator</th><th>MCC / MNC</th><th>Market share</th>
                {!guideOnly && <><th>Route tier</th><th>Throughput</th><th>Latency</th></>}
              </tr>
            </thead>
            <tbody>
              {data.networks.map((net) => (
                <tr key={net.name}>
                  <td><strong>{net.name}</strong></td>
                  <td><code>{net.mcc}-{net.mnc}</code></td>
                  <td>{net.marketShare}</td>
                  {!guideOnly && (
                    <>
                      <td>{net.routeType}</td>
                      <td>{net.tps}</td>
                      <td><span className="text-success">{net.latency}</span></td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {relatedPosts.length > 0 && (
        <Section id="related-guides" eyebrow="Further reading" title={`Guides for ${data.country} SMS senders`}>
          <div className="info-grid-3">
            {relatedPosts.map((p) => (
              <article key={p.slug} className="info-card">
                <h3><a href={`/insights/${p.slug}`} onClick={(e) => handleNav(e, `/insights/${p.slug}`)}>{p.title}</a></h3>
                <p>{p.excerpt}</p>
              </article>
            ))}
          </div>
        </Section>
      )}

      <Section id="corridors" eyebrow="More destinations" title={guideOnly ? "Countries with NAMX routes" : "Explore other SMS corridors"} alt>
        <div className="ui-chip-row">
          {corridorLinks.map((link) => (
            <a key={link.path} href={link.path} onClick={(e) => handleNav(e, link.path)} className="ui-chip">
              {link.name}
            </a>
          ))}
        </div>
      </Section>

      <FaqSection
        eyebrow="Technical & regulatory guidance"
        title={`Frequently asked questions: ${data.country} SMS ${guideOnly ? "rules" : "routing"}`}
        items={data.faqs}
        badge={data.country}
      />

      {!guideOnly && <TestCreditsBanner source="location" />}

      <CTA onOpenInquiriesModal={onOpenInquiriesModal} defaultProduct={guideOnly ? "International Coverage Enquiry" : `Wholesale SMS Route - ${data.country}`} />
    </div>
  );
};

export default LocationPage;
