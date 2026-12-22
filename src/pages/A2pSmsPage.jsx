import { Link } from "react-router-dom";
import { KeyRound, BellRing, Truck, Megaphone, Code2, Cable, BadgeCheck, FileCheck2 } from "lucide-react";
import a2pFaqs from "../data/a2pFaqs.json";
import CTA from "../components/CTA";
import TestCreditsBanner from "../components/TestCreditsBanner";
import "../styles/pages/Subpages.css";
import { PageHeader, Section, FaqSection, RelatedLinks } from "../components/ui";

// Commercial landing page for enterprises buying A2P SMS ("A2P SMS provider",
// "A2P messaging service"). Only states what the site already offers.

const useCases = [
  { Icon: KeyRound, title: "OTP and 2FA", text: "Login codes, password resets and transaction confirmations on routes tested for OTP traffic." },
  { Icon: BellRing, title: "Alerts and notifications", text: "Payment, fraud, account and service alerts that customers need to see straight away." },
  { Icon: Truck, title: "Orders and deliveries", text: "Order confirmations, dispatch updates, delivery windows and appointment reminders." },
  { Icon: Megaphone, title: "Marketing", text: "Offers and campaigns to opted-in customers, sent within each country's consent and timing rules." },
];

const connect = [
  { Icon: Code2, title: "REST API", text: "Send from your application over HTTPS with JSON, and receive delivery reports by webhook. The quickest way to integrate." },
  { Icon: Cable, title: "SMPP", text: "SMPP v3.4/v5.0 binds for platforms that already run an SMS gateway or send sustained high volume." },
  { Icon: BadgeCheck, title: "Sender ID registration", text: "Help with sender and template registration where it's required, such as US 10DLC and Nigeria." },
  { Icon: FileCheck2, title: "Delivery reports", text: "A delivery report for every message, with operator error codes, so you can see exactly what happened." },
];

const checklist = [
  "Which destinations you send to, and how many messages a month to each",
  "Which traffic types: OTP, transactional, marketing",
  "The sender ID you want customers to see: brand name, number or short code",
  "Which countries require registration before you can send",
  "How you'll connect: REST API from your app, or SMPP from a gateway",
  "Who receives delivery reports and how failures are handled",
];

export const A2pSmsPage = ({ onOpenInquiriesModal }) => (
  <div className="page-a2p-sms">
    <PageHeader
      path="/a2p-sms"
      eyebrow="A2P messaging for enterprises"
      title="A2P SMS Provider for Enterprises: OTP, Alerts & Notifications"
      intro="Send application-to-person SMS from your platform to customers in 60+ countries over a REST API or SMPP. OTPs, alerts and notifications on routes you can test on your own handsets before going live."
    >
      <Link to="/contact?topic=A2P%20SMS%20Gateway#contact" className="btn btn--primary btn--lg">Get a quote</Link>
      <Link to="/api" className="btn btn--secondary btn--lg">See the API</Link>
    </PageHeader>

    <Section id="what" eyebrow="A2P explained" title="What is A2P SMS?" narrow>
      <div className="prose">
        <p>
          A2P (application-to-person) SMS is any text message sent automatically by a business system to a person: a login code from a bank,
          a delivery update from a retailer, a reminder from a clinic. Mobile operators treat it differently from P2P (person-to-person)
          texting: A2P traffic is charged at business termination rates, often needs a registered sender ID, and is filtered when it's sent
          over routes meant for consumer traffic.
        </p>
        <p>
          That's why the route matters as much as the price. Read <Link to="/insights/a2p-vs-p2p-sms-routing">A2P vs P2P SMS</Link> for
          the full comparison, and how to spot a provider using grey routes.
        </p>
      </div>
    </Section>

    <Section id="use-cases" eyebrow="Use cases" title="What enterprises send over A2P SMS" alt>
      <div className="info-grid-2">
        {useCases.map(({ Icon, title, text }) => (
          <div key={title} className="info-card">
            <span className="info-icon"><Icon size={22} strokeWidth={1.75} aria-hidden="true" /></span>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </Section>

    <Section id="connect" eyebrow="How it works" title="Connect by API or SMPP">
      <div className="info-grid-2">
        {connect.map(({ Icon, title, text }) => (
          <div key={title} className="info-card">
            <span className="info-icon"><Icon size={22} strokeWidth={1.75} aria-hidden="true" /></span>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </Section>

    <Section id="choose" eyebrow="Buying advice" title="How to choose an A2P SMS provider" alt narrow>
      <div className="prose">
        <ul>
          <li><strong>Route quality over headline price:</strong> ask whether each country is delivered direct to the operator or through a partner, and avoid prices far below market.</li>
          <li><strong>Test before you commit:</strong> send real messages to handsets on every major network in your key countries, and check sender ID, speed and content.</li>
          <li><strong>Registration support:</strong> many countries now block unregistered senders, including for OTPs. Check who handles the paperwork.</li>
          <li><strong>Fraud controls:</strong> SMS pumping can multiply your bill overnight. Ask about country restrictions and spending alerts, and read our <Link to="/insights/preventing-artificial-traffic-inflation-ait-sms">guide to stopping SMS pumping</Link>.</li>
          <li><strong>Delivery reports:</strong> you need a receipt per message with error codes, so failed OTPs can be retried or sent another way.</li>
        </ul>
      </div>
    </Section>

    <Section id="checklist" eyebrow="Before you start" title="What to have ready" narrow>
      <div className="prose">
        <ul>
          {checklist.map((c) => <li key={c}>{c}</li>)}
        </ul>
        <p>
          Sending mainly login codes? See our <Link to="/otp-sms">OTP SMS service</Link>. If OTPs aren't arriving today, start with
          the <Link to="/insights/otp-sms-not-received-delivery-troubleshooting-guide">OTP troubleshooting guide</Link>.
          Already running your own SMS gateway? Connect through an <Link to="/smpp-provider">SMPP account</Link> instead of the API. Want your brand name and logo on the message? Send it as <Link to="/rcs-messaging">RCS with SMS fallback</Link>.
          To estimate message parts and monthly cost, use the free <Link to="/tools">SMS tools</Link>.
        </p>
      </div>
    </Section>

    <TestCreditsBanner source="a2p-sms" />

    <FaqSection eyebrow="A2P SMS FAQ" title="Questions from enterprise senders" items={a2pFaqs} badge="A2P SMS" />

    <RelatedLinks
      title="Related pages"
      links={[
        { to: "/otp-sms", title: "OTP SMS", desc: "2FA codes on routes tested for OTP" },
        { to: "/rates", title: "SMS rates by country", desc: "Indicative A2P rates in EUR, USD and USDT" },
        { to: "/coverage", title: "Global coverage", desc: "60+ countries" },
      ]}
    />

    <CTA onOpenInquiriesModal={onOpenInquiriesModal} defaultProduct="A2P SMS Gateway" />
  </div>
);

export default A2pSmsPage;
