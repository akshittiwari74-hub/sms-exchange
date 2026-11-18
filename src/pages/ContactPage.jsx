import CTA from "../components/CTA";
import Coverage from "../components/Coverage";
import "../styles/pages/Subpages.css";
import EmojiIcon from "../components/EmojiIcon";
import { PageHeader, RelatedLinks } from "../components/ui";

export const ContactPage = ({ onOpenInquiriesModal }) => {
  return (
    <div className="page-contact">
      <PageHeader path="/contact" eyebrow={<>Wholesale desk &amp; carrier onboarding</>} title={<>Request Rates, a Test Bind or a Partnership</>} intro={<>Tell us what you need: a rate card, an SMPP test bind, coverage for specific destinations, or a supplier or partner agreement. Choose a topic below, or reach us directly on WhatsApp, Telegram or email.</>} />

      <RelatedLinks
        eyebrow="How can we help?"
        title="Choose an enquiry type"
        links={[
          { to: "/contact?topic=Wholesale%20SMS%20Rates#contact", title: "Request wholesale rates", desc: "A rate card for the destinations you send to" },
          { to: "/contact?topic=Carrier%20SMPP%20Bind#contact", title: "SMPP test bind", desc: "Test routes, DLRs and throughput before you commit" },
          { to: "/contact?topic=International%20Coverage%20Enquiry#contact", title: "Coverage enquiry", desc: "Check specific countries and operators" },
          { to: "/contact?topic=OTP%20SMS%20%2F%202FA%20Verification#contact", title: "OTP and 2FA traffic", desc: "Routes for one-time passwords and verification" },
          { to: "/contact?topic=Become%20a%20Partner%20%2F%20Supplier#contact", title: "Become a partner or supplier", desc: "Offer routes, swap traffic or resell" },
          { to: "/contact?topic=Wholesale%20SMS%20Termination#contact", title: "Become a customer", desc: "Open a wholesale account for your platform" },
        ]}
      />

      {/* Direct NOC Contact Cards */}
      <section className="subpage-info-section">
        <div className="container">
          <div className="info-grid-4">
            <div className="info-card contact-detail-card">
              <span className="info-icon"><EmojiIcon char="📱" /></span>
              <h3>WhatsApp Direct</h3>
              <p>Instant quotes, route testing &amp; 2FA onboarding.</p>
              <a
                href="https://wa.me/919306529891?text=Hello%20NAMX%20Telecom%2C%20I%20would%20like%20to%20inquire%20about%20your%20services"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-btn"
                data-brand="whatsapp"
              >
                +91 93065 29891
              </a>
            </div>

            <div className="info-card contact-detail-card">
              <span className="info-icon"><EmojiIcon char="✈️" /></span>
              <h3>Telegram NOC Desk</h3>
              <p>Instant wholesale route clearing &amp; technical NOC updates.</p>
              <a
                href="https://t.me/namxtelecom"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-btn"
                data-brand="telegram"
              >
                @namxtelecom
              </a>
            </div>

            <div className="info-card contact-detail-card">
              <span className="info-icon"><EmojiIcon char="💼" /></span>
              <h3>Email &amp; MS Teams</h3>
              <p>Direct connectivity desk inquiry &amp; enterprise contracts.</p>
              <a
                href="mailto:admin@namxtelecom.site"
                className="contact-link-btn"
                data-brand="teams"
              >
                admin@namxtelecom.site
              </a>
              <a
                href="mailto:namxtelecom@gmail.com"
                className="contact-link-btn"
                data-brand="teams-alt"
              >
                MS Teams: namxtelecom@gmail.com
              </a>
            </div>

            <div className="info-card contact-detail-card">
              <span className="info-icon"><EmojiIcon char="🏢" /></span>
              <h3>Global Operations Center</h3>
              <p>Network Operations Center (NOC) &amp; Carrier Clearing House.</p>
              <span className="location-badge">International Telecom Hub</span>
            </div>
          </div>
        </div>
      </section>

      <CTA onOpenInquiriesModal={onOpenInquiriesModal} />
      <Coverage />
    </div>
  );
};

export default ContactPage;
