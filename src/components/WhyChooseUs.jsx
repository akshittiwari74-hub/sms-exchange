import GlassCard from "./GlassCard";
import "../styles/components/WhyChooseUs.css";
import EmojiIcon from "./EmojiIcon";

export const WhyChooseUs = () => {
  const reasons = [
    { 
      icon: "🌐",
      title: "Tested Operator Routes", 
      description: "Direct and partner routes, with the route type stated for each destination and every route tested on real handsets before it carries traffic." 
    },
    { 
      icon: "⚡",
      title: "Carrier-Grade SMPP v3.4/v5.0", 
      description: "Dedicated high-TPS binds supporting thousands of messages per second with real-time DLR callback acknowledgments." 
    },
    { 
      icon: "🖥️",
      title: "Route Quality Monitoring", 
      description: "Our NOC monitors delivery rates and latency per route and moves traffic when quality drops." 
    },
    { 
      icon: "💻",
      title: "All-in-One Web Messaging Platform", 
      description: "Feature-packed cloud portal to launch campaigns, upload contacts, manage sender IDs, schedule broadcasts, and view analytics." 
    },
    { 
      icon: "🔁",
      title: "Multi-Region Redundancy & Failover", 
      description: "Traffic is rerouted to an alternative route when a supplier link degrades." 
    },
    { 
      icon: "📊",
      title: "Transparent Billing & CDR Logs", 
      description: "Clear quotes, itemized Call Detail Records (CDR), and real-time delivery reports with zero hidden fees." 
    },
  ];

  return (
    <section className="why-choose">
      <div className="section-heading">
        <p className="stats-eyebrow">Enterprise Reliability</p>
        <h2>Built on Carrier-Grade Telecom Architecture</h2>
        <p className="why-subtext">Engineered to support mission-critical transactional messaging, OTP delivery, and global traffic exchange.</p>
      </div>

      <div className="why-grid">
        {reasons.map((item) => (
          <GlassCard key={item.title} className="why-card" isHoverable>
            <div className="why-icon-box"><EmojiIcon char={item.icon} /></div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </GlassCard>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;
