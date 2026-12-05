import GlassCard from "./GlassCard";
import Button from "./Button";
import "../styles/components/Services.css";
import EmojiIcon from "./EmojiIcon";

export const Services = () => {
  const products = [
    {
      icon: "BULK",
      title: "Wholesale Bulk SMS Gateway",
      tagline: "High-Volume Carrier Termination",
      desc: "Enterprise Bulk SMS gateway engineered for mass messaging campaigns, transactional broadcasts, and global notification delivery with a delivery report for every message.",
      specs: {
        throughput: "Set per account",
        latency: "Measured in your test",
        protocol: "HTTP REST / Web Portal",
        sla: "SLA agreed per account"
      },
      features: ["Upload & Cleanse Contact Lists", "Personalization Merge Tags", "Timezone-Aware Campaign Scheduling", "A/B Campaign Performance Testing", "Real-Time DLR Status Webhooks", "Sub-Account Role Permissions"],
    },
    {
      icon: "SMPP",
      title: "Bulk SMS SMPP v3.4 / v5.0 Gateway",
      tagline: "Carrier-Grade Protocol Binds",
      desc: "High-capacity SMPP protocol interconnects for telecom aggregators, MNOs, wholesale SMS brokers, and high-volume enterprise senders requiring dedicated transceiver sessions.",
      specs: {
        throughput: "Agreed per bind",
        latency: "Measured in your test",
        protocol: "SMPP v3.4 / v5.0 over TLS",
        sla: "NOC support"
      },
      features: ["Transceiver / Transmitter Binds", "Dedicated Static IP Whitelisting", "Custom DLR Error Code Mapping", "Windowed Acknowledgment", "Active Multi-Bind Load Balancing", "Real-Time Throughput Monitoring"],
    },
    {
      icon: "P2P",
      title: "International P2P Traffic Hubbing",
      tagline: "Bilateral Mobile Messaging Exchange",
      desc: "Global peer-to-peer (P2P) SMS hubbing and bilateral settlement for mobile network operators, MVNOs, and international aggregators.",
      specs: {
        throughput: "Agreed per partner",
        latency: "Measured in your test",
        protocol: "SMPP / HTTP API",
        sla: "Bilateral agreement"
      },
      features: ["Bilateral Clearing & Settlement", "Hub & Direct Operator Connections", "Real-Time HLR Number Portability", "AA.19 Billing Standard Compliant", "Anti-Fraud & Anti-Spam Checks", "Flexible Credit & Swap Terms"],
    },
    {
      icon: "ROUTE",
      title: "Intelligent SMS Routing Engine",
      tagline: "Dynamic Least-Cost Routing (LCR)",
      desc: "Dynamic SMS routing engine that automatically optimizes route selection based on real-time delivery rates, latency benchmarks, and carrier pricing.",
      specs: {
        throughput: "Every message scored",
        latency: "Scores updated continuously",
        protocol: "Adaptive LCR Algorithmic",
        sla: "Automatic Failover Routing"
      },
      features: ["Dynamic Least-Cost Routing (LCR)", "Quality-of-Service (QoS) Tiering", "Real-Time Route Health Scoring", "Instant Automated Route Failover", "Sender ID Whitelist Protection", "Gray Route Detection & Blocking"],
    },
    {
      icon: "API",
      title: "Developer Bulk SMS REST API",
      tagline: "Programmable Messaging Stack",
      desc: "Developer-first Bulk SMS APIs with comprehensive SDKs, OpenAPI specs, Postman collections, and instant webhook callbacks for automated application integration.",
      specs: {
        throughput: "Auto-Scaling Endpoints",
        latency: "Fast JSON responses",
        protocol: "REST / JSON / OpenAPI",
        sla: "Monitored"
      },
      features: ["Node.js, Python, PHP & Java SDKs", "Sandbox Testing Environment", "Idempotency Key Verification", "Detailed Request/Response Logs", "Instant Webhook Retries", "Comprehensive API Docs"],
    },
    {
      icon: "A2P",
      title: "A2P Enterprise SMS Gateway",
      tagline: "High-Priority OTP & Mission-Critical Alerts",
      desc: "Application-to-Person messaging built specifically for time-critical OTPs, two-factor authentication, banking alerts, and transactional notifications.",
      specs: {
        throughput: "Agreed per account",
        latency: "Measured in your test",
        protocol: "HTTP REST / JSON / SMPP",
        sla: "SLA agreed per account"
      },
      features: ["Alpha/Numeric Sender ID", "Real-Time DLR Webhooks", "Concatenated SMS (GSM 03.38)", "Unicode & Multi-language", "Failover Traffic Rerouting", "Anti-Spam Content Filtering"],
    },
  ];

  return (
    <section
      id="products"
      className="services"    >
      <div className="section-heading">
        <p          className="stats-eyebrow"
        >
          Enterprise Telecom Stack
        </p>
        <h2        >
          Wholesale Bulk SMS Services &amp; Messaging Gateway
        </h2>
        <p          className="services-subtext"
        >
          High-throughput Web Broadcast Portal, carrier-grade SMPP binds, and developer REST APIs engineered for enterprises, aggregators, and global businesses.
        </p>
      </div>

      <div className="services-grid">
        {products.map((item, index) => (
          <GlassCard key={item.title} delay={index * 0.06} className="service-card" isHoverable>
            <div className="service-top-row">
              <div className="service-icon"><EmojiIcon char={item.icon} /></div>
              <span className="service-tagline">{item.tagline}</span>
            </div>

            <h3>{item.title}</h3>
            <p className="service-desc">{item.desc}</p>

            <div className="service-specs-grid">
              <div className="spec-box">
                <span className="spec-label">Throughput</span>
                <span className="spec-val">{item.specs.throughput}</span>
              </div>
              <div className="spec-box">
                <span className="spec-label">Avg Latency</span>
                <span className="spec-val">{item.specs.latency}</span>
              </div>
              <div className="spec-box">
                <span className="spec-label">Interface</span>
                <span className="spec-val">{item.specs.protocol}</span>
              </div>
              <div className="spec-box">
                <span className="spec-label">SLA Commitment</span>
                <span className="spec-val">{item.specs.sla}</span>
              </div>
            </div>

            <ul className="service-features-list">
              {item.features.map((feat) => (
                <li key={feat}>
                  <span className="feat-check">✓</span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <div className="service-card-action">
              <Button href="#contact" variant="primary" size="md" external={false} aria-label={`Request proposal for ${item.title}`}>
                Request Proposal
              </Button>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
};

export default Services;
