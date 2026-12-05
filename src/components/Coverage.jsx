import "../styles/components/Coverage.css";

export const Coverage = () => {
  const regions = [
    { 
      flag: "🌏", 
      name: "Asia Pacific", 
      countries: "42+ Countries", 
      mnoLinks: "Direct & partner routes",
      avgLatency: "Measured in your test",
      connectivity: "SMPP & REST API" 
    },
    { 
      flag: "🌍", 
      name: "Europe", 
      countries: "48+ Countries", 
      mnoLinks: "Direct & partner routes",
      avgLatency: "Measured in your test",
      connectivity: "SMPP & REST API" 
    },
    { 
      flag: "🕌", 
      name: "Middle East & GCC", 
      countries: "18+ Countries", 
      mnoLinks: "Direct & partner routes",
      avgLatency: "Measured in your test",
      connectivity: "SMPP & REST API" 
    },
    { 
      flag: "🌍", 
      name: "Africa", 
      countries: "35+ Countries", 
      mnoLinks: "Direct & partner routes",
      avgLatency: "Measured in your test",
      connectivity: "SMPP & REST API" 
    },
    { 
      flag: "🗽", 
      name: "North America", 
      countries: "10+ Countries", 
      mnoLinks: "Direct & partner routes",
      avgLatency: "Measured in your test",
      connectivity: "Verified 10DLC & Toll-Free" 
    },
    { 
      flag: "🌎", 
      name: "Latin America", 
      countries: "20+ Countries", 
      mnoLinks: "Direct & partner routes",
      avgLatency: "Measured in your test",
      connectivity: "SMPP & REST API" 
    },
  ];

  return (
    <section id="coverage" className="coverage">
      <div className="coverage-header">
        <p className="stats-eyebrow">Global Reach</p>
        <h2>195+ Countries, Routes Tested on Real Handsets</h2>
        <p>Our telecommunications network spans all major global SMS corridors, with routes for transactional, OTP and marketing traffic.</p>
      </div>

      <div className="coverage-grid">
        {regions.map((region) => (
          <div key={region.name} className="region-card">
            <div className="region-top">
              <span className="region-flag">{region.flag}</span>
              <h3>{region.name}</h3>
            </div>
            <ul className="region-stats-list">
              <li>
                <strong>Markets Served</strong>
                <span className="region-stat-val">{region.countries}</span>
              </li>
              <li>
                <strong>Route Types</strong>
                <span className="region-stat-val">{region.mnoLinks}</span>
              </li>
              <li>
                <strong>Latency</strong>
                <span className="region-stat-val highlight">{region.avgLatency}</span>
              </li>
              <li>
                <strong>Protocol Standard</strong>
                <span className="region-stat-val">{region.connectivity}</span>
              </li>
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Coverage;
