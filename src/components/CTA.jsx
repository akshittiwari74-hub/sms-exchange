import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Button from "./Button";
import { track } from "../analytics.js";
import { scrollToElement } from "../smoothScroll.js";
import "../styles/components/CTA.css";

// Wholesale enquiry types. Pages preset one via defaultProduct, and links can
// preselect one with /contact?topic=<option>#contact.
export const PRODUCT_OPTIONS = [
  "Wholesale SMS Termination",
  "Free Test Credits",
  "Wholesale SMS Rates",
  "Carrier SMPP Bind",
  "OTP SMS / 2FA Verification",
  "International Coverage Enquiry",
  "Become a Partner / Supplier",
  "Industry SMS Solutions",
  "Enterprise Consultation",
];

export const CTA = ({ defaultProduct = "Wholesale SMS Termination" }) => {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    countryCode: "",
    phone: "",
    isWhatsapp: true,
    isTelegram: false,
    country: "",
    product: defaultProduct,
    volume: "",
    message: "",
  });

  // Preselect the enquiry type from ?topic= (after hydration, so the
  // prerendered HTML and first client render match).
  const { search } = useLocation();
  useEffect(() => {
    const topic = new URLSearchParams(search).get("topic");
    if (!topic || !(PRODUCT_OPTIONS.includes(topic) || document.querySelector(`#form-product-select option[value="${CSS.escape(topic)}"]`))) return;
    setFormData((prev) => ({ ...prev, product: topic }));
    scrollToElement(document.getElementById("contact"));
  }, [search]);

  const [submittedData, setSubmittedData] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Web3Forms key can be set in .env as VITE_WEB3FORMS_KEY or stored locally
  const web3FormsKey = import.meta.env.VITE_WEB3FORMS_KEY || (typeof window !== 'undefined' ? localStorage.getItem("web3forms_key") : "") || "";

  const contacts = [
    { label: "WhatsApp Direct", value: "+91 93065 29891", href: "https://wa.me/919306529891?text=Hello%20NAMX%20Telecom%2C%20I%20would%20like%20to%20inquire%20about%20your%20services", external: true },
    { label: "Telegram Desk", value: "@namxtelecom", href: "https://t.me/namxtelecom", external: true },
    { label: "Microsoft Teams", value: "namxtelecom@gmail.com", href: "mailto:namxtelecom@gmail.com" },
    { label: "Sales Email", value: "admin@namxtelecom.site", href: "mailto:admin@namxtelecom.site" },
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const refId = `#INQ-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;
    const timestamp = new Date().toLocaleString();

    const fullPhoneFormatted = formData.phone ? `${formData.phone} (WhatsApp / phone)` : "Not given";

    const record = {
      id: refId,
      timestamp,
      ...formData,
      fullPhone: fullPhoneFormatted,
    };

    track("generate_lead", { form: "contact", product: formData.product, volume: formData.volume });

    // 1. Save to localStorage
    try {
      const existing = JSON.parse(localStorage.getItem("namx_inquiries") || "[]");
      const updated = [record, ...existing];
      localStorage.setItem("namx_inquiries", JSON.stringify(updated));
    } catch (err) {
      console.error("Failed to save to localStorage:", err);
    }

    // 2. Dispatch to Web3Forms API (if key present or direct dispatch)
    if (web3FormsKey) {
      try {
        await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json",
          },
          body: JSON.stringify({
            access_key: web3FormsKey,
            subject: `New Wholesale Consultation [${refId}] - ${formData.company || formData.name}`,
            from_name: "NAMX Telecom Website",
            to_email: "admin@namxtelecom.site",
            Inquiry_ID: refId,
            Full_Name: formData.name,
            Company: formData.company,
            Email: formData.email,
            Phone_Number: fullPhoneFormatted,
            Country_Code: formData.countryCode,
            WhatsApp_Available: formData.isWhatsapp ? "Yes" : "No",
            Telegram_Available: formData.isTelegram ? "Yes" : "No",
            Target_Country: formData.country,
            Product: formData.product,
            Volume: formData.volume,
            Message: formData.message,
          }),
        });
      } catch (err) {
        console.warn("Web3Forms send notice:", err);
      }
    }

    // 2. Direct SMTP Serverless Dispatch (GoDaddy Secureserver: smtpout.secureserver.net:465)
    try {
      fetch("/api/send-mail", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          refId,
          timestamp,
          name: formData.name,
          company: formData.company,
          email: formData.email,
          phone: formData.phone,
          countryCode: formData.countryCode,
          isWhatsapp: formData.isWhatsapp,
          isTelegram: formData.isTelegram,
          country: formData.country,
          product: formData.product,
          volume: formData.volume,
          message: formData.message,
        }),
      }).catch((err) => console.warn("Direct SMTP API notice:", err));
    } catch (err) {
      console.warn("Direct SMTP API dispatch error:", err);
    }

    // 3. Dispatch to FormSubmit API (Secondary verified destination: namxtelecom@gmail.com with CC to admin@namxtelecom.site)
    try {
      fetch("https://formsubmit.co/ajax/namxtelecom@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({
          _subject: `New Wholesale Consultation [${refId}] - ${formData.company || formData.name}`,
          _cc: "admin@namxtelecom.site",
          _replyto: formData.email,
          _captcha: "false",
          _template: "table",
          Inquiry_Reference: refId,
          Timestamp: timestamp,
          Full_Name: formData.name,
          Company: formData.company,
          Business_Email: formData.email,
          Phone_Number: fullPhoneFormatted,
          WhatsApp_Available: formData.isWhatsapp ? "Yes" : "No",
          Telegram_Available: formData.isTelegram ? "Yes" : "No",
          Target_Country: formData.country,
          Interested_Product: formData.product,
          Monthly_Volume: formData.volume,
          Message: formData.message,
        }),
      }).catch((err) => console.log("FormSubmit primary notice:", err));
    } catch (err) {
      console.warn("FormSubmit primary send notice:", err);
    }

    // Secondary dispatch to admin@namxtelecom.site directly
    try {
      fetch("https://formsubmit.co/ajax/admin@namxtelecom.site", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({
          _subject: `New Wholesale Consultation [${refId}] - ${formData.company || formData.name}`,
          _replyto: formData.email,
          _captcha: "false",
          _template: "table",
          Inquiry_Reference: refId,
          Timestamp: timestamp,
          Full_Name: formData.name,
          Company: formData.company,
          Business_Email: formData.email,
          Phone_Number: fullPhoneFormatted,
          WhatsApp_Available: formData.isWhatsapp ? "Yes" : "No",
          Telegram_Available: formData.isTelegram ? "Yes" : "No",
          Target_Country: formData.country,
          Interested_Product: formData.product,
          Monthly_Volume: formData.volume,
          Message: formData.message,
        }),
      }).catch((err) => console.log("FormSubmit admin notice:", err));
    } catch (err) {
      console.warn("FormSubmit admin send notice:", err);
    }

    // 4. Prepare mailto fallback URL
    const mailSubject = encodeURIComponent(`Consultation Inquiry [${refId}] - ${formData.company || formData.name}`);
    const mailBody = encodeURIComponent(
      `INQUIRY REFERENCE: ${refId}\n` +
      `DATE: ${timestamp}\n\n` +
      `FULL NAME: ${formData.name}\n` +
      `COMPANY: ${formData.company}\n` +
      `EMAIL: ${formData.email}\n` +
      `PHONE: ${fullPhoneFormatted}\n` +
      `COUNTRY: ${formData.country}\n` +
      `INTERESTED PRODUCT: ${formData.product}\n` +
      `ESTIMATED MONTHLY VOLUME: ${formData.volume}\n\n` +
      `REQUIREMENTS / MESSAGE:\n${formData.message}\n`
    );
    const mailtoUrl = `mailto:admin@namxtelecom.site?cc=namxtelecom@gmail.com&subject=${mailSubject}&body=${mailBody}`;

    record.mailtoUrl = mailtoUrl;

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedData(record);
    }, 600);
  };

  const handleResetForm = () => {
    setSubmittedData(null);
    setFormData({
      name: "",
      company: "",
      email: "",
      countryCode: "",
      phone: "",
      isWhatsapp: true,
      isTelegram: false,
      country: "",
      product: defaultProduct,
      volume: "",
      message: "",
    });
  };

  return (
    <section id="contact" className="cta cta--compact">
      <div className="cta-container">
        <div className="cta-content">
          <p className="stats-eyebrow">Contact sales</p>
          <h2>Get rates or a test route</h2>
          <p>Tell us what you need and we will reply by email. Prefer chat? Message us directly.</p>

          <div className="contact-methods-grid">
            {contacts.map((item) => (
              <a
                key={item.label}
                className="contact-method-card"
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
              >
                <span className="contact-method-label">{item.label}</span>
                <span className="contact-method-value">{item.value}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="cta-card-wrapper">
          {submittedData ? (
            <div className="submission-success-card">
              <div className="success-header">
                <span className="success-icon">✓</span>
                <h3>Thanks, we have your enquiry</h3>
                <span className="success-id-badge">{submittedData.id}</span>
              </div>
              <p className="success-text">
                We will reply to <strong>{submittedData.email}</strong>. For a faster answer, message us on WhatsApp or Telegram.
              </p>
              <div className="success-actions">
                <button type="button" className="btn-reset-form" onClick={handleResetForm}>
                  Send another enquiry
                </button>
              </div>
            </div>
          ) : (
            <form className="cta-card" onSubmit={handleSubmit}>
              <h3>Request rates or a test bind</h3>

              <div className="form-grid">
                <label htmlFor="form-full-name">
                  <span>Name *</span>
                  <input id="form-full-name" type="text" name="name" autoComplete="name" required
                    placeholder="Alex Morgan" value={formData.name} onChange={handleChange} />
                </label>

                <label htmlFor="form-business-email">
                  <span>Business email *</span>
                  <input id="form-business-email" type="email" name="email" autoComplete="email" required
                    placeholder="alex@company.com" value={formData.email} onChange={handleChange} />
                </label>

                <label htmlFor="form-company-name">
                  <span>Company *</span>
                  <input id="form-company-name" type="text" name="company" autoComplete="organization" required
                    placeholder="Apex Telecom Ltd" value={formData.company} onChange={handleChange} />
                </label>

                <label htmlFor="form-phone-number">
                  <span>WhatsApp / phone</span>
                  <input id="form-phone-number" type="tel" name="phone" autoComplete="tel"
                    placeholder="+44 7700 900077" value={formData.phone} onChange={handleChange} />
                </label>

                <label htmlFor="form-product-select" className="full-width">
                  <span>I need</span>
                  <select id="form-product-select" name="product" value={formData.product} onChange={handleChange}>
                    {!PRODUCT_OPTIONS.includes(defaultProduct) && <option value={defaultProduct}>{defaultProduct}</option>}
                    {PRODUCT_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                    <option value="SMPP Connectivity">SMPP v3.4 / v5.0 binds</option>
                    <option value="SMS REST API">SMS REST API</option>
                    <option value="P2P Messaging">P2P traffic hubbing</option>
                    <option value="WhatsApp Business API">WhatsApp Business API</option>
                    <option value="RCS Business Messaging">RCS Business Messaging</option>
                    <option value="Web Messaging Platform">Web messaging platform</option>
                    <option value="IT Services &amp; Software Dev">IT services &amp; software development</option>
                  </select>
                </label>
              </div>

              <label htmlFor="form-message-text" className="full-width">
                <span>Message</span>
                <textarea id="form-message-text" name="message" rows="3"
                  placeholder="Destinations, monthly volume, SMPP or API…" value={formData.message} onChange={handleChange} />
              </label>

              <div className="form-submit-row">
                <Button type="submit" variant="primary" size="lg" external={false}>
                  {isSubmitting ? "Sending…" : "Send enquiry"}
                </Button>
                <span className="privacy-note">We only use your details to reply to this enquiry.</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default CTA;
