import { useState } from "react";
import Button from "../components/Button";
import CTA from "../components/CTA";
import "../styles/pages/Subpages.css";
import "../styles/pages/ServicesWings.css";
import "../styles/components/FAQ.css";
import { Link } from "react-router-dom";
import EmojiIcon from "../components/EmojiIcon";
import { PageHeader, FaqSection, Section, RelatedLinks } from "../components/ui";

// How a message travels through an RCS gateway.
const gatewayFlow = [
  <><strong>Your platform sends one API request</strong> with the rich message (text, image or card, suggested replies and actions) and the SMS text to use if RCS is not available.</>,
  <><strong>The gateway checks the recipient&apos;s phone</strong> for RCS support: whether the number is on an RCS-enabled network and can receive messages from your verified business agent.</>,
  <><strong>If RCS is available,</strong> the message goes to the RCS business messaging platform (for most networks, Google&apos;s RBM) and on to the phone&apos;s default messaging app with your brand name, logo and verified badge.</>,
  <><strong>If RCS is not available,</strong> the gateway sends your SMS text over an A2P SMS route instead, so the message still arrives.</>,
  <><strong>Status comes back to you</strong> through one webhook: delivered and read events for RCS, replies and button taps, or the SMS delivery report when fallback was used.</>,
];

// SMS fallback, step by step.
const fallbackSteps = [
  <><strong>Capability check.</strong> Before sending, the gateway checks whether the number can receive RCS from your agent. Phones without RCS, or with RCS switched off, go straight to SMS.</>,
  <><strong>RCS attempt with a time limit.</strong> If the phone supports RCS but is offline, the message waits. You set how long to wait for a delivery receipt before falling back; OTPs need a short limit, marketing messages can wait longer.</>,
  <><strong>SMS sent once.</strong> If the time limit passes without an RCS delivery receipt, the RCS message is revoked where possible and the SMS version is sent, so the person does not get both.</>,
  <><strong>Billed for what was delivered.</strong> A message that falls back is charged as an SMS at the destination&apos;s SMS rate; one delivered over RCS is charged as RCS.</>,
];

// When to use each channel.
const channelRows = [
  ["Reaches", "Every mobile phone", "Phones with RCS on a supporting network; others get the SMS fallback", "People with WhatsApp installed"],
  ["Sender shown as", "Sender ID or number", "Verified brand name, logo and badge", "Verified business profile"],
  ["Content", "Text, 160 GSM-7 characters per part", "Text, images, video, rich cards, carousels, buttons", "Text, media, templates, buttons, lists"],
  ["Needs approval", "Sender ID registration in some countries", "Agent verification and launch per country and operator", "Meta business verification and message templates"],
  ["Best for", "OTPs, alerts, any phone", "Branded alerts, offers and two-way journeys on Android", "Conversations and support where WhatsApp is popular"],
];

// What to prepare before launching an RCS agent.
const setupChecklist = [
  "Agent name, logo and banner image in the sizes the platform requires, plus a short description.",
  "Contact details shown on the profile: website, support phone or email, and a privacy policy URL.",
  "The use case (OTP, transactional, promotional or conversational) and sample messages.",
  "The countries and operators you want to launch on; each launch is approved separately.",
  "An opt-in record for the people you will message, and an opt-out keyword.",
  "Test phones on the target networks to check the agent before launch.",
  "The SMS text for each message, for fallback.",
];

export const RcsPage = ({ onOpenInquiriesModal, navigate }) => {
  const [activeTab, setActiveTab] = useState("ecommerce");

  const handleNavClick = (e, path) => {
    e.preventDefault();
    if (navigate) navigate(path);
  };

  const simulationPresets = {
    ecommerce: {
      title: "Interactive E-Commerce Card",
      sender: "Apex Retailers",
      subtitle: "Verified Business Sender",
      icon: "🛍️",
      cardTitle: "Summer Flash Collection 2026",
      cardDesc: "Your exclusive 30% discount voucher is now available. Free express delivery on orders placed today.",
      chips: ["Shop Now", "Track Shipment", "Chat Support"]
    },
    banking: {
      title: "Banking Security Alert",
      sender: "First Capital Bank",
      subtitle: "Verified Financial Institution",
      icon: "🛡️",
      cardTitle: "Transaction Security Notice",
      cardDesc: "A card payment of $420.00 was authorized at London Duty Free. If this was not you, tap below immediately.",
      chips: ["✓ It Was Me", "Block Card Now", "Call Anti-Fraud Desk"]
    },
    airline: {
      title: "Flight Check-In & Boarding",
      sender: "SkyGlobal Airways",
      subtitle: "Verified Airline Carrier",
      icon: "✈️",
      cardTitle: "Flight SG-402 · Gate B18",
      cardDesc: "Boarding starts at 14:15. Your digital boarding pass has been generated. Please proceed to Security Terminal 3.",
      chips: ["View Boarding Pass", "Change Seat", "Terminal Map"]
    },
    appointment: {
      title: "Healthcare & Service Booking",
      sender: "Apex Medical Center",
      subtitle: "Verified Health Partner",
      icon: "🩺",
      cardTitle: "Consultation Appointment",
      cardDesc: "Your consultation with Dr. Aris is scheduled for tomorrow at 10:30 AM at Clinic Suite 4B.",
      chips: ["✓ Confirm Booking", "Add to Calendar", "Reschedule Time"]
    }
  };

  const currentSim = simulationPresets[activeTab];

  const rcsSpecs = [
    {
      title: "Google RBM Interconnect",
      tag: "Carrier-Grade Gateway",
      details: [
        "Connectivity to Google Rich Business Messaging (RBM) for verified brand messaging",
                        "High-performance REST API and carrier-grade SMPP v3.4 TLV protocol support"
      ]
    },
    {
      title: "Verified Sender Brand Identity",
      tag: "Anti-Spoofing & Trust",
      details: [
        "Branded Sender Profile featuring official company logo, brand banner, and description",
        "Verified Checkmark badge proving authenticity to protect consumers against SMS phishing",
        "Protects your brand reputation against the spoofing common with SMS sender IDs"
      ]
    },
    {
      title: "Rich Carousels & Interactive Chips",
      tag: "App-Like Experience",
      details: [
        "Deliver up to 10 rich horizontal carousel cards with high-definition imagery and titles",
        "Suggested action chips: Open website URL, Dial phone number, or View GPS location",
        "Calendar sync chips: Add flight or appointment directly to the phone's native calendar",
        "Interactive quick-reply chips allowing single-tap user responses without typing"
      ]
    },
    {
      title: "Automatic SMS Fallback",
      tag: "Reach Non-RCS Phones",
      details: [
        "Real-time capability check detects whether recipient's phone supports RCS",
        "If RCS is inactive (or device offline), the message is sent as a standard SMS instead",
                "Single unified API endpoint automatically manages delivery logic and billing"
      ]
    }
  ];

  const rcsFaqs = [
    {
      q: "What is an RCS gateway?",
      a: "An RCS gateway is the platform that connects your systems to RCS business messaging. You send one API request; the gateway checks whether the phone supports RCS, delivers the rich message through the RCS platform if it does, falls back to SMS if it does not, and returns delivery, read and reply events to your webhook."
    },
    {
      q: "What is RCS Business Messaging and how does it differ from Bulk SMS?",
      a: "RCS (Rich Communication Services) is the next-generation upgrade to SMS. It enables verified sender logos, high-resolution media, interactive carousels, and suggested action chips in the phone's default messaging app, without requiring any third-party app download."
    },
    {
      q: "Does RCS Business Messaging work on iPhones?",
      a: "iPhones on iOS 18 and later support RCS, but receiving business (RBM) messages also depends on the carrier and country. Where an iPhone cannot receive the RCS message, the gateway sends the SMS fallback instead, so the message still arrives."
    },
    {
      q: "Do recipients need to install an app?",
      a: "No. RCS messages arrive in the phone's default messaging app, such as Google Messages on Android. If RCS is not available on the phone, the message is delivered as an ordinary SMS."
    },
    {
      q: "Which countries support RCS business messaging?",
      a: "Availability depends on the country and on each mobile operator, and it changes as more networks launch. Tell us your target countries and we will confirm where RCS can be used and where messages will go out as SMS fallback."
    },
    {
      q: "How long does it take to launch an RCS agent?",
      a: "Brand verification and launch approval are done by the RCS platform and the operators, so timing varies by country. Preparing the agent details, sample messages and opt-in records in advance (see the checklist above) avoids most delays."
    },
    {
      q: "Is RCS more expensive than SMS?",
      a: "It depends on the country and message type. Messages delivered over RCS are billed at the RCS rate, and messages that fall back are billed as SMS at that destination's SMS rate. Ask for a quote with your countries and monthly volume."
    },
    {
      q: "How does the automatic SMS fallback work?",
      a: "Before message transmission, our gateway performs a real-time capability check. If the recipient device is offline or does not support RCS, the message is sent as a standard SMS instead, so phones without RCS still receive it."
    },
    {
      q: "What interactive action chips can be included in RCS messages?",
      a: "RCS supports native action chips such as: Open URL in browser, Dial phone number, View location on Google Maps, Add event to calendar, and Single-tap quick reply options for instant customer feedback."
    },
    {
      q: "Can we connect our existing carrier or CPaaS aggregator platform via SMPP?",
      a: "Yes. In addition to high-concurrency JSON REST APIs, NAMX Telecom provides carrier-grade SMPP v3.4 binds with custom TLV payload parameters for aggregators sending high volumes of RCS traffic."
    }
  ];

  return (
    <div className="page-rcs">
      {/* Hero Banner */}
      <PageHeader path="/rcs-messaging" eyebrow={<>RCS Business Messaging · GSMA Universal Profile</>} title={<>RCS Gateway: RCS Business Messaging with SMS Fallback</>} intro={<>Send verified, branded rich messages (images, cards, carousels and buttons) to the phone&apos;s default messaging app through one API, with automatic SMS fallback for phones without RCS. No app install needed.</>}>
        <Button
          href="/contact"
          onClick={(e) => handleNavClick(e, "/contact")}
          variant="primary"
          size="lg"
        >
          Connect to RCS Gateway
        </Button>
        <a
          href="/whatsapp-business"
          onClick={(e) => handleNavClick(e, "/whatsapp-business")}
          className="wing-btn-secondary"
        >
          Explore WhatsApp Platform ➔
        </a>
      </PageHeader>

      {/* Interactive RCS Simulator Section */}
      <section className="simulator-section">
        <div className="container">
          <div className="section-heading">
            <p className="stats-eyebrow">Interactive Visualizer</p>
            <h2>Experience Verified RCS in Native Inboxes</h2>
            <p>Select a scenario to preview how Rich Communication Services transforms standard SMS into an interactive, branded experience.</p>
          </div>

          <div className="simulator-container">
            {/* Left Controls */}
            <div className="simulator-controls">
              <div className="sim-tab-list">
                <button
                  type="button"
                  className={`sim-tab-btn ${activeTab === "ecommerce" ? "active rcs-active" : ""}`}
                  onClick={() => setActiveTab("ecommerce")}
                >
                  <span className="sim-tab-icon"><EmojiIcon char="🛍️" /></span>
                  <div>
                    <span className="sim-tab-title">E-Commerce Rich Carousel</span>
                    <p className="sim-tab-desc">Rich product hero imagery with single-tap purchase &amp; track chips.</p>
                  </div>
                </button>

                <button
                  type="button"
                  className={`sim-tab-btn ${activeTab === "banking" ? "active rcs-active" : ""}`}
                  onClick={() => setActiveTab("banking")}
                >
                  <span className="sim-tab-icon"><EmojiIcon char="🛡️" /></span>
                  <div>
                    <span className="sim-tab-title">Verified Bank Security Notice</span>
                    <p className="sim-tab-desc">Fraud alerts with verified badge and emergency anti-fraud dialer.</p>
                  </div>
                </button>

                <button
                  type="button"
                  className={`sim-tab-btn ${activeTab === "airline" ? "active rcs-active" : ""}`}
                  onClick={() => setActiveTab("airline")}
                >
                  <span className="sim-tab-icon"><EmojiIcon char="✈️" /></span>
                  <div>
                    <span className="sim-tab-title">Airline Boarding Pass &amp; Gates</span>
                    <p className="sim-tab-desc">Interactive boarding pass, terminal navigation, and seat updates.</p>
                  </div>
                </button>

                <button
                  type="button"
                  className={`sim-tab-btn ${activeTab === "appointment" ? "active rcs-active" : ""}`}
                  onClick={() => setActiveTab("appointment")}
                >
                  <span className="sim-tab-icon"><EmojiIcon char="🩺" /></span>
                  <div>
                    <span className="sim-tab-title">Healthcare &amp; Calendar Booking</span>
                    <p className="sim-tab-desc">Single-tap appointment confirmation and native calendar sync.</p>
                  </div>
                </button>
              </div>
            </div>

            {/* Right Phone Mockup */}
            <div className="phone-mockup-wrapper">
              <div className="phone-device">
                <div className="phone-speaker-notch">
                  <div className="notch-pill"></div>
                </div>

                <div className="phone-screen">
                  {/* RCS Header */}
                  <div className="rcs-app-header">
                    <div className="rcs-brand-logo">NX</div>
                    <div className="rcs-header-text">
                      <div className="rcs-sender-title">
                        {currentSim.sender}
                        <span className="rcs-verified-badge" title="GSMA & Google Verified">✓</span>
                      </div>
                      <p className="rcs-sender-subtitle">{currentSim.subtitle}</p>
                    </div>
                  </div>

                  {/* RCS Chat Body */}
                  <div className="rcs-chat-body">
                    <div className="rcs-card-bubble">
                      <div className="rcs-card-media">
                        <span className="rcs-card-media-icon"><EmojiIcon char={currentSim.icon} /></span>
                        <span className="sim-label">VERIFIED RICH MESSAGE</span>
                      </div>

                      <div className="rcs-card-content">
                        <h4 className="rcs-card-title">{currentSim.cardTitle}</h4>
                        <p className="rcs-card-desc">{currentSim.cardDesc}</p>

                        <div className="rcs-chips-row">
                          {currentSim.chips.map((chip, idx) => (
                            <button key={idx} type="button" className="rcs-action-chip">
                              {chip}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section
        id="what-is-rcs-gateway"
        eyebrow="How it works"
        title="What is an RCS gateway?"
        intro="An RCS gateway connects your platform to RCS business messaging and to SMS through one API. It decides, for each phone, whether the message can go as rich RCS or must go as SMS, and gives you one set of delivery events for both."
        narrow
      >
        <div className="prose">
          <ol>
            {gatewayFlow.map((step, i) => <li key={i}>{step}</li>)}
          </ol>
          <p>
            Aggregators and CPaaS platforms can connect over the REST API or through an{" "}
            <Link to="/smpp-provider">SMPP account</Link> for the SMS side; the fallback traffic uses the same{" "}
            <Link to="/a2p-sms">A2P SMS routes</Link> and <Link to="/rates">per-country rates</Link> as ordinary SMS.
          </p>
        </div>
      </Section>

      {/* Specifications & Architecture Grid */}
      <section className="subpage-info-section">
        <div className="container">
          <div className="section-heading">
            <p className="stats-eyebrow">Enterprise Infrastructure</p>
            <h2>RCS Business Messaging Technical Specifications</h2>
          </div>

          <div className="info-grid-2">
            {rcsSpecs.map((s) => (
              <div key={s.title} className="info-card spec-card">
                <div className="spec-header">
                  <h3>{s.title}</h3>
                  <span className="spec-tag">{s.tag}</span>
                </div>
                <ul className="spec-list">
                  {s.details.map((item, idx) => (
                    <li key={idx}>✓ {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison: SMS vs RCS */}
      <section className="comparison-section">
        <div className="container">
          <div className="section-heading">
            <p className="stats-eyebrow">Direct Comparison</p>
            <h2>Traditional Bulk SMS vs. RCS Business Messaging</h2>
          </div>

          <div className="comparison-table-wrapper">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th>Capability</th>
                  <th>Standard Plain SMS</th>
                  <th>RCS Business Messaging</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Sender Identity</td>
                  <td>Shortcode / Numeric / Alphanumeric</td>
                  <td><span className="badge-tag-pos">Official Verified Logo, Brand Name &amp; Verified Shield</span></td>
                </tr>
                <tr>
                  <td>Media Richness</td>
                  <td>Plain text only (160 GSM chars)</td>
                  <td><span className="badge-tag-pos">High-res images, GIFs, Video &amp; 10-card Carousels</span></td>
                </tr>
                <tr>
                  <td>Action Buttons</td>
                  <td>None (must paste raw hyperlinks)</td>
                  <td><span className="badge-tag-pos">Native suggested chips (Dial, Map, Calendar, URL)</span></td>
                </tr>
                <tr>
                  <td>Recipient App</td>
                  <td>Native SMS Inbox</td>
                  <td><span className="badge-tag-pos">Default messaging app (Google Messages; iPhone where the carrier supports it)</span></td>
                </tr>
                <tr>
                  <td>Delivery Assurance</td>
                  <td>Dependent on carrier routing</td>
                  <td><span className="badge-tag-pos">Automatic fallback to SMS</span></td>
                </tr>
                <tr>
                  <td>Analytics &amp; ROI</td>
                  <td>Carrier delivery receipts only</td>
                  <td><span className="badge-tag-pos">Read timestamps, button click tracking, conversion stats</span></td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Cross-Link Banner */}
          <div className="cross-wing-banner">
            <div className="cross-banner-content">
              <h4>Need Direct Two-Way WhatsApp Conversational Channels?</h4>
              <p>Explore our official Meta WhatsApp Business API platform for verified green-tick messaging, AI customer support, and catalog sales.</p>
            </div>
            <Button
              href="/whatsapp-business"
              onClick={(e) => handleNavClick(e, "/whatsapp-business")}
              variant="secondary"
              size="md"
            >
              Explore WhatsApp Platform ➔
            </Button>
          </div>
        </div>
      </section>

      <Section
        id="sms-fallback"
        eyebrow="Delivery"
        title="How RCS to SMS fallback works"
        intro="Not every phone can receive RCS, so every RCS message also carries an SMS version. Fallback decides which one is delivered, and makes sure the person receives only one."
        narrow
        alt
      >
        <div className="prose">
          <ol>
            {fallbackSteps.map((step, i) => <li key={i}>{step}</li>)}
          </ol>
          <p>
            For one-time passwords, keep the fallback time short so the code is not delayed; our{" "}
            <Link to="/otp-sms">OTP SMS</Link> page covers code delivery in more detail.
          </p>
        </div>
      </Section>

      <Section
        id="rcs-sms-whatsapp"
        eyebrow="Choosing a channel"
        title="RCS vs SMS vs WhatsApp: which should you use?"
        intro="Most businesses use more than one. SMS reaches every phone, RCS adds branding and rich content where it is supported, and WhatsApp suits conversations in markets where people already use it."
      >
        <div className="dlr-table-wrapper">
          <table className="dlr-table">
            <thead>
              <tr><th></th><th>SMS</th><th>RCS</th><th>WhatsApp</th></tr>
            </thead>
            <tbody>
              {channelRows.map(([label, sms, rcs, wa]) => (
                <tr key={label}>
                  <td><strong>{label}</strong></td><td>{sms}</td><td>{rcs}</td><td>{wa}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section
        id="rcs-setup"
        eyebrow="Getting started"
        title="RCS agent setup checklist"
        intro="Your brand sends RCS messages through an agent: a verified business profile approved by the RCS platform and launched on each operator. Prepare these before you start."
        narrow
        alt
      >
        <div className="prose">
          <ol>
            {setupChecklist.map((item, i) => <li key={i}>{item}</li>)}
          </ol>
          <p>
            Send us your countries and use case and we will confirm RCS availability, the launch steps for each
            operator, and SMS fallback rates. <Link to="/contact?topic=RCS%20Business%20Messaging#contact">Ask about RCS</Link>.
          </p>
        </div>
      </Section>

      {/* Frequently Asked Questions (SEO Optimized) */}
      <FaqSection eyebrow={<>Frequently Asked Questions</>} title={<>RCS Gateway FAQs</>} intro={<>RCS gateways, iPhone support, country availability, agent launch, pricing and SMS fallback.</>} items={rcsFaqs} badge={<>RCS Gateway</>} />

      <RelatedLinks
        title="Related"
        links={[
          { to: "/whatsapp-business", title: "WhatsApp Business API", desc: "Verified business messaging on WhatsApp" },
          { to: "/a2p-sms", title: "A2P SMS", desc: "The SMS routes behind RCS fallback" },
          { to: "/otp-sms", title: "OTP SMS", desc: "One-time passwords by SMS, RCS or WhatsApp" },
        ]}
      />

      {/* CTA Section */}
      <CTA onOpenInquiriesModal={onOpenInquiriesModal} defaultProduct="RCS Business Messaging" />
    </div>
  );
};

export default RcsPage;
