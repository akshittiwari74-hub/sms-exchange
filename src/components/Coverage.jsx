import "../styles/components/Coverage.css";
import destinations from "../data/destinations.json";

const regionFlags = { Europe: "🌍", "Asia Pacific": "🌏", "Central Asia & Caucasus": "🌏", "Middle East & Africa": "🌍", Americas: "🌎" };
const destinationCount = destinations.reduce((n, r) => n + r.countries.length, 0);

export const Coverage = () => {
  // Counts come from the live route list in src/data/destinations.json.
  const regions = destinations.map((r) => ({
    flag: regionFlags[r.region] || "🌐",
    name: r.region,
    countries: `${r.countries.length} countries`,
    mnoLinks: "Direct & partner routes",
    avgLatency: "Measured in your test",
    connectivity: "SMPP & REST API",
  }));


  return (
    <section id="coverage" className="coverage">
      <div className="coverage-header">
        <p className="stats-eyebrow">Global Reach</p>
        <h2>60+ Countries, Routes Tested on Real Handsets</h2>
        <p>Live routes to {destinationCount} countries across five regions, for transactional, OTP and marketing traffic.</p>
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
