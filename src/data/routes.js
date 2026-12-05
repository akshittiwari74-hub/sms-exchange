// Single source of truth for every static page.
// Used by the app (meta tags, breadcrumbs) and scripts/prerender.js (HTML, sitemap).
// Guides under /insights/* are generated from src/data/posts.json.
// Adding a page: add an entry here and a <Route> in App.jsx — the build fails if the Route is missing.

export const SITE = "https://www.namxtelecom.site";

export const pages = [
  {
    "path": "/",
    "label": "Home",
    "title": "Wholesale SMS Provider | A2P & OTP Routes, SMPP Gateway | NAMX Telecom",
    "description": "Wholesale A2P and OTP SMS termination for aggregators, CPaaS platforms and operators: direct operator routes, SMPP v3.4/v5.0 binds and a REST API across 195+ countries. Request a test bind.",
    "keywords": "Wholesale Bulk SMS, SMPP v3.4 Gateway, A2P SMS Routes, SMS Traffic Exchange"
  },
  {
    "path": "/otp-sms",
    "label": "OTP SMS",
    "title": "OTP SMS Service & 2FA Verification API | NAMX Telecom",
    "description": "Send OTP and 2FA verification SMS to 195+ countries over direct operator routes. Number-portability lookup, automatic failover, SMS pumping protection, and WhatsApp/RCS fallback via REST API or SMPP.",
    "keywords": "OTP SMS, OTP SMS API, 2FA SMS, SMS verification API, one-time password SMS, OTP SMS provider"
  },
  {
    "path": "/services",
    "label": "SMS & SMPP",
    "title": "Wholesale SMS Gateway, SMPP Binds & P2P SMS Hubbing | NAMX Telecom",
    "description": "Wholesale SMS and P2P SMS hubbing for aggregators, operators and CPaaS platforms: SMPP v3.4/v5.0 or REST API, bilateral exchange and routes tested on real handsets. Request a free test bind.",
    "keywords": "Bulk SMS Gateway, SMPP Gateway Provider, SMPP v3.4 Binds, SMPP v5.0 Protocol, International P2P SMS Hubbing, Dynamic SMS Routing, Least Cost Routing LCR"
  },
  {
    "path": "/wholesale-sms-for-aggregators",
    "label": "For Aggregators & CPaaS",
    "title": "Wholesale SMS for Aggregators & CPaaS | SMPP Termination | NAMX",
    "description": "Wholesale A2P and OTP SMS termination for aggregators, resellers, CPaaS platforms and carriers: SMPP v3.4/v5.0 or REST API, test binds on your destinations, and settlement in EUR, USD or USDT.",
    "keywords": "wholesale SMS for aggregators, CPaaS SMS supplier, SMS termination provider, wholesale SMPP provider, A2P SMS wholesale, SMS reseller routes"
  },
  {
    "path": "/smpp-provider",
    "label": "SMPP Provider",
    "title": "SMPP Provider: SMPP v3.4 & v5.0 Accounts for A2P SMS | NAMX",
    "description": "Get an SMPP account for wholesale A2P and OTP SMS to 195+ countries: SMPP v3.4/v5.0 binds over TLS or VPN, test binds on your own handsets and a rate card per network.",
    "keywords": "SMPP provider, SMPP account, SMPP connection, SMPP gateway provider, SMPP server, buy SMPP, SMPP v3.4 provider, wholesale SMPP"
  },
  {
    "path": "/a2p-sms",
    "label": "A2P SMS",
    "title": "A2P SMS Provider for Enterprises | OTP, Alerts & API | NAMX",
    "description": "A2P SMS for enterprises: send OTPs, alerts and notifications to 195+ countries over a REST API or SMPP, with sender ID registration help and routes you can test first.",
    "keywords": "A2P SMS provider, A2P SMS service, A2P messaging, enterprise SMS, A2P SMS API, business SMS provider, transactional SMS"
  },
  {
    "path": "/sms-interconnection",
    "label": "SMS Interconnection",
    "title": "SMS Interconnection: Sell Your SMS Routes to NAMX Telecom",
    "description": "Operators, aggregators and wholesale carriers: sell your A2P and OTP SMS routes to NAMX Telecom. Send your rate card, pass a handset test and get live traffic, with settlement in EUR, USD or USDT.",
    "keywords": "SMS interconnection, sell SMS routes, SMS route supplier, SMS termination supplier, bilateral SMS exchange, A2P SMS vendor, SMS carrier partnership"
  },
  {
    "path": "/whatsapp-business",
    "label": "WhatsApp Business",
    "title": "WhatsApp Business API & Official Meta Platform | NAMX Telecom",
    "description": "Official WhatsApp Business Platform & Cloud API. Deliver verified 2FA OTPs, interactive broadcast campaigns, 24/7 AI chatbots, and automated fallback to wholesale SMS.",
    "keywords": "WhatsApp Business API, Meta Cloud API, WhatsApp Gateway, WhatsApp OTP, WhatsApp Verified Green Tick, WhatsApp Messaging Solutions"
  },
  {
    "path": "/rcs-messaging",
    "label": "RCS Messaging",
    "title": "RCS Gateway & RCS Business Messaging API with SMS Fallback | NAMX Telecom",
    "description": "RCS gateway for brands and aggregators: verified sender, rich cards, carousels and action buttons on Android and iPhone (iOS 18+), with automatic SMS fallback for phones without RCS. Talk to our team.",
    "keywords": "RCS Business Messaging, Google RBM, Rich Communication Services, RCS Gateway, Rich SMS, GSMA Universal Profile"
  },
  {
    "path": "/it-services",
    "label": "IT Services",
    "title": "IT Services, Telecom Engineering & Cloud Solutions | NAMX Telecom",
    "description": "Full-suite IT services wing: Custom software development, SMPP gateway engineering, cloud DevOps, AI automation, and managed NOC services.",
    "keywords": "Enterprise IT Services, Custom Software Development, SMPP Gateway Engineering, Cloud DevOps, AI Automation, Telecom NOC Monitoring"
  },
  {
    "path": "/rates",
    "label": "Rates",
    "title": "Wholesale SMS Rates by Country (EUR) | A2P & OTP Rate Card | NAMX Telecom",
    "description": "Wholesale SMS rates per country in EUR for A2P and OTP traffic: direct and wholesale route tiers, volume pricing, and settlement in EUR, USD or USDT. Request the full rate card for your destinations.",
    "keywords": "Wholesale Bulk SMS Rates, International SMS Pricing, Euro SMS Rates, Spain SMS Rate, Mexico Wholesale SMS, SMPP Gateway Rates"
  },
  {
    "path": "/coverage",
    "label": "Coverage",
    "title": "Global SMS Coverage: A2P Termination in 195+ Countries | NAMX",
    "description": "International SMS termination across 195+ countries by region: operators reached, SMPP and API connectivity, and country guides for the USA, UK, UAE, India, Malaysia and Nigeria. Check coverage for your destinations.",
    "keywords": "Global Bulk SMS Coverage, International SMS Routes, SMS Routing Engine, SMS Termination, Wholesale SMS Reach"
  },
  {
    "path": "/bulk-sms-usa",
    "label": "USA",
    "title": "Wholesale SMS USA | 10DLC, Toll-Free & Short Code Routes | NAMX",
    "description": "Wholesale Bulk SMS provider & SMPP v3.4 gateway in the USA. Direct AT&T, Verizon, T-Mobile 10DLC termination, TCR brand vetting, fast OTP delivery & custom quotes.",
    "keywords": "Wholesale Bulk SMS USA, 10DLC SMS Gateway, US SMPP Provider, AT&T Direct SMS, Verizon SMS Termination, T-Mobile TCR Vetting",
    "parent": "/coverage"
  },
  {
    "path": "/bulk-sms-uk",
    "label": "United Kingdom",
    "title": "Wholesale SMS UK | A2P Routes to EE, Vodafone, O2 & Three | NAMX",
    "description": "Wholesale Bulk SMS provider & SMPP gateway in the UK. A2P and OTP routes to EE, Vodafone, O2 and Three, alphanumeric sender IDs and GDPR-compliant processing.",
    "keywords": "Wholesale Bulk SMS UK, UK SMPP Gateway, EE Direct SMS, Vodafone Wholesale SMS, O2 SMS Gateway, UK Alphanumeric Sender ID",
    "parent": "/coverage"
  },
  {
    "path": "/bulk-sms-uae",
    "label": "UAE",
    "title": "Wholesale SMS UAE | A2P Routes to e& and du | NAMX Telecom",
    "description": "Wholesale Bulk SMS service provider & SMPP gateway in the UAE. A2P routes to e& (Etisalat) and du, TDRA sender ID registration, Arabic UCS-2 Unicode & OTP routes.",
    "keywords": "Wholesale Bulk SMS UAE, SMPP Gateway UAE, TDRA SMS Whitelist, Etisalat Bulk SMS, du SMS Gateway, UAE OTP Delivery",
    "parent": "/coverage"
  },
  {
    "path": "/bulk-sms-india",
    "label": "India",
    "title": "Wholesale SMS India | DLT-Compliant A2P & OTP Routes | NAMX",
    "description": "Wholesale Bulk SMS provider in India. A2P and OTP routes to Jio, Airtel, Vi and BSNL, TRAI DLT compliance (PE & Template IDs) and wholesale pricing.",
    "keywords": "Wholesale Bulk SMS India, DLT SMS Gateway, TRAI DLT Compliant SMS, Jio Direct Route, Airtel Bulk SMS, India OTP SMS",
    "parent": "/coverage"
  },
  {
    "path": "/bulk-sms-malaysia",
    "label": "Malaysia",
    "title": "Wholesale SMS Malaysia | Routes to CelcomDigi & Maxis | NAMX",
    "description": "Wholesale Bulk SMS provider in Malaysia. Direct CelcomDigi, Maxis, U Mobile SMS gateway, MCMC anti-scam compliance, fast OTP delivery & custom quotes.",
    "keywords": "Wholesale Bulk SMS Malaysia, CelcomDigi SMS Route, Maxis Wholesale SMS, MCMC Compliant SMS, Malaysia SMPP Gateway",
    "parent": "/coverage"
  },
  {
    "path": "/bulk-sms-nigeria",
    "label": "Nigeria",
    "title": "Wholesale SMS Nigeria | A2P & OTP Routes to MTN, Airtel, Glo | NAMX Telecom",
    "description": "Wholesale A2P and OTP SMS termination to Nigeria: MTN, Airtel, Glo and T2 over SMPP or REST API. Sender ID registration, NCC DND rules and handset-tested routes. Request a Nigeria quote.",
    "keywords": "wholesale SMS Nigeria, bulk SMS Nigeria, Nigeria SMS route, MTN Nigeria SMS, Nigeria OTP SMS, Nigeria SMPP gateway, A2P SMS Nigeria",
    "parent": "/coverage"
  },
  {
    "path": "/industries",
    "label": "Industries",
    "title": "SMS Solutions for Aggregators, CPaaS, Banking & E-commerce | NAMX Telecom",
    "description": "SMS routing by customer type: P2P hubbing and SMPP binds for telecom aggregators and operators, OTP routes for banking and fintech, and transactional SMS for e-commerce, logistics and healthcare.",
    "keywords": "Banking Bulk SMS, 2FA OTP SMS Routing, Telecom Aggregator P2P, E-Commerce Bulk SMS, Healthcare SMS Gateway, Enterprise Bulk SMS"
  },
  {
    "path": "/api",
    "label": "API & SMPP Docs",
    "title": "SMS API & SMPP Documentation: REST and SMPP v3.4/v5.0 | NAMX",
    "description": "Integrate developer REST SMS APIs and SMPP v3.4/v5.0 transceiver binds in 5 minutes. Code samples for cURL, Node.js, Python with real-time DLR webhooks & PDU payloads.",
    "keywords": "REST SMS API, SMPP v3.4 Specs, SMPP v5.0 Protocol, SMPP PDU Payloads, Developer Bulk SMS API, DLR Status Webhooks, SMS Routing API"
  },
  {
    "path": "/insights",
    "label": "Insights",
    "title": "SMS & SMPP Guides for Aggregators and Developers | NAMX Telecom",
    "description": "Read the latest industry insights, technical guides on SMPP configuration, and trends in global A2P SMS routing from NAMX Telecom experts.",
    "keywords": "Telecom Blog, SMPP Guide, SMS Routing Insights"
  },
  {
    "path": "/tools",
    "label": "Free Tools",
    "title": "Free SMS & SMPP Tools: Counter, Cost Calculator, PDU Decoder | NAMX",
    "description": "Free SMS and SMPP tools: count SMS characters and parts, compare routes on cost per delivered message, and decode SMPP PDUs in hex. Runs in your browser.",
    "keywords": "SMS tools, SMPP tools, SMS character counter, SMS cost calculator, SMPP PDU decoder"
  },
  {
    "path": "/tools/sms-character-counter",
    "label": "SMS Character Counter",
    "title": "SMS Character Counter: GSM-7 vs Unicode & SMS Parts | NAMX",
    "description": "Free SMS character counter: see if your message is GSM-7 or Unicode (UCS-2), how many characters and SMS parts it uses, and which characters force Unicode.",
    "keywords": "SMS character counter, SMS length calculator, SMS segment calculator, GSM-7 character counter, UCS-2 SMS length, SMS parts calculator",
    "parent": "/tools"
  },
  {
    "path": "/tools/sms-cost-calculator",
    "label": "SMS Cost Calculator",
    "title": "SMS Cost Calculator: Cost per Delivered Message | NAMX Telecom",
    "description": "Free SMS cost calculator: compare two SMS routes on monthly cost and cost per delivered message, using your volume, SMS parts, rates and measured delivery.",
    "keywords": "SMS cost calculator, bulk SMS cost calculator, SMS pricing calculator, cost per delivered SMS, SMS route comparison",
    "parent": "/tools"
  },
  {
    "path": "/tools/smpp-pdu-decoder",
    "label": "SMPP PDU Decoder",
    "title": "SMPP PDU Decoder: Decode submit_sm, deliver_sm & TLVs | NAMX",
    "description": "Free online SMPP PDU decoder: paste hex to decode the header, command_status, submit_sm and deliver_sm fields, delivery receipts and TLV parameters.",
    "keywords": "SMPP PDU decoder, SMPP decoder online, SMPP hex decoder, decode submit_sm, deliver_sm decoder, SMPP TLV decoder",
    "parent": "/tools"
  },
  {
    "path": "/glossary",
    "label": "Glossary",
    "title": "SMPP & SMS Glossary: TLV, LCR, DLR, A2P & SS7 Explained | NAMX Telecom",
    "description": "Plain definitions of telecom and messaging terms: SMPP, TLV parameters, LCR routing, DLR, A2P and P2P, SMS termination, aggregators, CPaaS, SS7 and more.",
    "keywords": "Telecom Glossary, SMS Dictionary, SS7, SMPP, PDU, A2P"
  },
  {
    "path": "/faq",
    "label": "FAQ",
    "title": "Wholesale SMS & SMPP FAQ: Routing, DLRs & Sender IDs | NAMX Telecom",
    "description": "Answers on wholesale SMS, SMPP v3.4/v5.0 binds, A2P vs P2P traffic, LCR routing, DLR status codes, sender ID registration and onboarding with NAMX Telecom.",
    "keywords": "Bulk SMS FAQ, SMPP Bind Specs, SMPP Window Size, SS7 SMS Routing, LCR Routing Engine, Sender ID Whitelisting, DLR Delivery Status Codes"
  },
  {
    "path": "/contact",
    "label": "Contact",
    "title": "Request Wholesale SMS Rates or an SMPP Test Bind | NAMX Telecom",
    "description": "Contact the NAMX wholesale desk to request a rate card, an SMPP test bind or API credentials, check coverage for your destinations, or discuss becoming a supplier or partner.",
    "keywords": "Contact NAMX Telecom, Wholesale Bulk SMS Quote, SMPP Gateway Onboarding, International P2P Interconnect, Global Telecom NOC, Test SMPP Credentials"
  },
  {
    "path": "/about",
    "label": "About",
    "title": "About NAMX Telecom | Wholesale SMS & OTP Messaging Carrier",
    "description": "Who NAMX Telecom is, what we carry and how we work: OTP and A2P SMS on direct operator routes, SMPP and API connectivity, customer verification, sender registration and contact details.",
    "keywords": "About NAMX Telecom, wholesale SMS provider, OTP SMS carrier, A2P messaging company"
  },
  {
    "path": "/terms",
    "label": "Terms",
    "title": "Terms and Conditions | NAMX Telecom",
    "description": "Enterprise Terms and Conditions, Master Services Agreement (MSA), acceptable messaging policies, SMPP binding SLAs, payment settlement terms, and regulatory compliance guidelines.",
    "keywords": "Terms and Conditions, Telecom MSA, Carrier Service Agreement, SMPP SLA, Bulk SMS Compliance"
  },
  {
    "path": "/privacy",
    "label": "Privacy",
    "title": "Privacy Policy | NAMX Telecom",
    "description": "Privacy Policy and Data Protection standards of NAMX Telecom. Learn how we safeguard carrier metadata, PDU payloads, customer credentials, and adhere to global GDPR frameworks.",
    "keywords": "Privacy Policy, Telecom Data Protection, GDPR Compliance, PDU Payload Purge, Carrier Security"
  }
];

export const pageByPath = Object.fromEntries(pages.map((p) => [p.path, p]));

export const canonicalFor = (path) => SITE + (path === "/" ? "/" : path);
