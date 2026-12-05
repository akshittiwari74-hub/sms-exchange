import { useState, useMemo } from "react";
import "../styles/components/RouteRatesTable.css";
import EmojiIcon from "./EmojiIcon";

const routesList = [
  // Top Featured Wholesale Corridors (Negotiable on Volume)
  { country: "Spain 🇪🇸", code: "ES", region: "Europe", type: "A2P & OTP", rateEUR: 0.029, status: "Available", topRoute: true },
  { country: "Italy 🇮🇹", code: "IT", region: "Europe", type: "A2P & OTP", rateEUR: 0.033, status: "Available", topRoute: true },
  { country: "Austria 🇦🇹", code: "AT", region: "Europe", type: "A2P & OTP", rateEUR: 0.022, status: "Available", topRoute: true },
  { country: "China 🇨🇳", code: "CN", region: "APAC", type: "A2P & OTP", rateEUR: 0.092, status: "Available", topRoute: true },
  { country: "Denmark 🇩🇰", code: "DK", region: "Europe", type: "A2P & OTP", rateEUR: 0.042, status: "Available", topRoute: true },
  { country: "Mexico 🇲🇽", code: "MX", region: "Americas", type: "A2P & OTP", rateEUR: 0.0025, status: "Available", topRoute: true },
  { country: "Slovakia 🇸🇰", code: "SK", region: "Europe", type: "A2P & OTP", rateEUR: 0.025, status: "Available", topRoute: true },
  { country: "Brazil 🇧🇷", code: "BR", region: "Americas", type: "A2P & OTP", rateEUR: 0.0085, status: "Available", topRoute: true },

  // Additional Europe Corridors
  { country: "United Kingdom 🇬🇧", code: "GB", region: "Europe", type: "A2P & OTP", rateEUR: 0.022, status: "Available" },
  { country: "Germany 🇩🇪", code: "DE", region: "Europe", type: "A2P & OTP", rateEUR: 0.058, status: "Available" },
  { country: "France 🇫🇷", code: "FR", region: "Europe", type: "A2P & OTP", rateEUR: 0.045, status: "Available" },
  { country: "Netherlands 🇳🇱", code: "NL", region: "Europe", type: "A2P & OTP", rateEUR: 0.048, status: "Available" },
  { country: "Switzerland 🇨🇭", code: "CH", region: "Europe", type: "A2P & OTP", rateEUR: 0.062, status: "Available" },
  { country: "Sweden 🇸🇪", code: "SE", region: "Europe", type: "A2P & OTP", rateEUR: 0.044, status: "Available" },
  { country: "Poland 🇵🇱", code: "PL", region: "Europe", type: "A2P & OTP", rateEUR: 0.028, status: "Available" },
  { country: "Portugal 🇵🇹", code: "PT", region: "Europe", type: "A2P & OTP", rateEUR: 0.036, status: "Available" },
  { country: "Ireland 🇮🇪", code: "IE", region: "Europe", type: "A2P & OTP", rateEUR: 0.041, status: "Available" },

  // APAC
  { country: "India 🇮🇳", code: "IN", region: "APAC", type: "DLT-registered A2P", rateEUR: 0.0032, status: "Available" },
  { country: "Japan 🇯🇵", code: "JP", region: "APAC", type: "A2P & OTP", rateEUR: 0.054, status: "Available" },
  { country: "South Korea 🇰🇷", code: "KR", region: "APAC", type: "A2P & OTP", rateEUR: 0.032, status: "Available" },
  { country: "Australia 🇦🇺", code: "AU", region: "APAC", type: "A2P & OTP", rateEUR: 0.035, status: "Available" },
  { country: "Indonesia 🇮🇩", code: "ID", region: "APAC", type: "A2P & OTP", rateEUR: 0.021, status: "Available" },
  { country: "Malaysia 🇲🇾", code: "MY", region: "APAC", type: "A2P & OTP", rateEUR: 0.027, status: "Available" },
  { country: "Thailand 🇹🇭", code: "TH", region: "APAC", type: "A2P & OTP", rateEUR: 0.023, status: "Available" },
  { country: "Vietnam 🇻🇳", code: "VN", region: "APAC", type: "A2P & OTP", rateEUR: 0.019, status: "Available" },
  { country: "Philippines 🇵🇭", code: "PH", region: "APAC", type: "A2P & OTP", rateEUR: 0.025, status: "Available" },
  { country: "Hong Kong 🇭🇰", code: "HK", region: "APAC", type: "A2P & OTP", rateEUR: 0.031, status: "Available" },
  { country: "Taiwan 🇹🇼", code: "TW", region: "APAC", type: "A2P & OTP", rateEUR: 0.029, status: "Available" },

  // Americas & LATAM
  { country: "United States 🇺🇸", code: "US", region: "Americas", type: "10DLC & toll-free", rateEUR: 0.0075, status: "Available" },
  { country: "Canada 🇨🇦", code: "CA", region: "Americas", type: "Short code & long code", rateEUR: 0.0082, status: "Available" },
  { country: "Argentina 🇦🇷", code: "AR", region: "Americas", type: "A2P & OTP", rateEUR: 0.022, status: "Available" },
  { country: "Colombia 🇨🇴", code: "CO", region: "Americas", type: "A2P & OTP", rateEUR: 0.018, status: "Available" },
  { country: "Chile 🇨🇱", code: "CL", region: "Americas", type: "A2P & OTP", rateEUR: 0.024, status: "Available" },
  { country: "Peru 🇵🇪", code: "PE", region: "Americas", type: "A2P & OTP", rateEUR: 0.021, status: "Available" },

  // Middle East
  { country: "United Arab Emirates 🇦🇪", code: "AE", region: "Middle East", type: "Registered sender ID", rateEUR: 0.042, status: "Available" },
  { country: "Saudi Arabia 🇸🇦", code: "SA", region: "Middle East", type: "Registered sender ID", rateEUR: 0.048, status: "Available" },
  { country: "Qatar 🇶🇦", code: "QA", region: "Middle East", type: "A2P & OTP", rateEUR: 0.051, status: "Available" },
  { country: "Kuwait 🇰🇼", code: "KW", region: "Middle East", type: "A2P & OTP", rateEUR: 0.046, status: "Available" },
  { country: "Bahrain 🇧🇭", code: "BH", region: "Middle East", type: "A2P & OTP", rateEUR: 0.043, status: "Available" },
  { country: "Oman 🇴🇲", code: "OM", region: "Middle East", type: "A2P & OTP", rateEUR: 0.047, status: "Available" },
  { country: "Egypt 🇪🇬", code: "EG", region: "Middle East", type: "A2P & OTP", rateEUR: 0.017, status: "Available" },

  // Africa & Global
  { country: "South Africa 🇿🇦", code: "ZA", region: "Africa", type: "A2P & OTP", rateEUR: 0.029, status: "Available" },
  { country: "Nigeria 🇳🇬", code: "NG", region: "Africa", type: "Registered sender ID", rateEUR: 0.018, status: "Available" },
  { country: "Kenya 🇰🇪", code: "KE", region: "Africa", type: "A2P & OTP", rateEUR: 0.022, status: "Available" },
  { country: "Other destinations 🌐", code: "GLOBAL", region: "All", type: "Quoted per country", rateEUR: 0.015, status: "Available" },
];

const preparedRoutesList = routesList.map((r) => ({
  ...r,
  searchKey: `${r.country} ${r.code} ${r.type}`.toLowerCase(),
}));

export const RouteRatesTable = () => {
  const [currency, setCurrency] = useState("EUR"); // "EUR" | "USDT" | "USD"
  const [activeRegion, setActiveRegion] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);

  const INITIAL_LIMIT = 8;

  // Currency multiplier conversion rates
  const getConvertedRate = (baseEUR) => {
    if (currency === "USD") return baseEUR * 1.08;
    if (currency === "USDT") return baseEUR * 1.08;
    return baseEUR; // EUR
  };

  const getSymbol = () => {
    if (currency === "EUR") return "€";
    if (currency === "USDT") return "₮";
    return "$";
  };

  const formatRate = (rateVal) => {
    const sym = getSymbol();
    const converted = getConvertedRate(rateVal);
    const formattedNum = converted.toFixed(4);
    if (currency === "USDT") return `${formattedNum} USDT`;
    return `${sym}${formattedNum}`;
  };

  const formatPerThousand = (rateVal) => {
    const sym = getSymbol();
    const converted = getConvertedRate(rateVal) * 1000;
    const formattedNum = converted.toFixed(2);
    if (currency === "USDT") return `${formattedNum} USDT`;
    return `${sym}${formattedNum}`;
  };

  const filteredRoutes = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return preparedRoutesList.filter((r) => {
      const matchesRegion = activeRegion === "All" || r.region === activeRegion;
      const matchesQuery = !q || r.searchKey.includes(q);
      return matchesRegion && matchesQuery;
    });
  }, [activeRegion, searchQuery]);

  // Determine displayed items: if searching or filtering region, display all matching. Otherwise obey isExpanded.
  const displayedRoutes = useMemo(() => {
    if (searchQuery !== "" || activeRegion !== "All" || isExpanded) {
      return filteredRoutes;
    }
    return filteredRoutes.slice(0, INITIAL_LIMIT);
  }, [filteredRoutes, searchQuery, activeRegion, isExpanded]);

  return (
    <section id="routes-table" className="routes-table-section">
      <div className="container">
        <div className="section-heading">
          <p className="stats-eyebrow">Wholesale Rate Card</p>
          <h2>Wholesale SMS Rates by Destination</h2>
          <p>Indicative wholesale base rates for 40+ destinations. Route type and throughput are confirmed per destination, and you can test any route on your own handsets before sending live traffic.</p>
        </div>

        <div className="routes-table-card">
          {/* Controls Bar */}
          <div className="table-controls-bar">
            {/* Search Input */}
            <div className="table-search-box">
              <span className="search-icon"><EmojiIcon char="🔍" /></span>
              <input
                type="text"
                placeholder="Search 40+ countries or codes (e.g. UK, SG, France, DE)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="table-search-input"
              />
              {searchQuery && (
                <button type="button" className="clear-search-btn" onClick={() => setSearchQuery("")}>
                  ✕
                </button>
              )}
            </div>

            {/* Region Filter Chips */}
            <div className="region-filter-chips">
              {["All", "Europe", "Americas", "APAC", "Middle East", "Africa"].map((reg) => (
                <button
                  key={reg}
                  type="button"
                  className={`region-chip ${activeRegion === reg ? "active" : ""}`}
                  onClick={() => setActiveRegion(reg)}
                >
                  {reg}
                </button>
              ))}
            </div>

            {/* Currency Selector & CSV Export */}
            <div className="rates-toolbar-actions">
              <div className="table-currency-toggle">
                <button
                  type="button"
                  className={`curr-btn ${currency === "EUR" ? "active" : ""}`}
                  onClick={() => setCurrency("EUR")}
                >
                  EUR (€)
                </button>
                <button
                  type="button"
                  className={`curr-btn ${currency === "USDT" ? "active" : ""}`}
                  onClick={() => setCurrency("USDT")}
                >
                  ₮ USDT
                </button>
                <button
                  type="button"
                  className={`curr-btn ${currency === "USD" ? "active" : ""}`}
                  onClick={() => setCurrency("USD")}
                >
                  USD ($)
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  const headers = ["Country", "ISO Code", "Region", "Traffic", `Base Rate (${currency})`, `Per 1k Rate (${currency})`];
                  const rows = filteredRoutes.map((r) => [
                    `"${r.country.replace(/[^\w\s-]/g, '').trim()}"`,
                    `"${r.code}"`,
                    `"${r.region}"`,
                    `"${r.type}"`,
                    `"${formatRate(r.rateEUR)}"`,
                    `"${formatPerThousand(r.rateEUR)}"`
                  ]);
                  const csvData = [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
                  const blob = new Blob([csvData], { type: "text/csv;charset=utf-8;" });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement("a");
                  a.href = url;
                  a.download = `NAMX_Wholesale_SMS_Rate_Sheet_${currency}_2026.csv`;
                  document.body.appendChild(a);
                  a.click();
                  document.body.removeChild(a);
                }}
                className="curr-btn curr-btn--download"
                title="Download full rate card in CSV format"
              >
                Download Rate Sheet (CSV)
              </button>
            </div>
          </div>

          {/* Negotiable Volume Alert Banner */}
          <div className="rates-volume-note">
            <div className="rates-volume-text">
              <span>
                <strong>Volume Confirmations:</strong> All wholesale base rates are negotiable for volumes &gt; 250k / 500k+ SMS/month.
              </span>
            </div>
            <a
              href="https://wa.me/919306529891?text=Hello%20NAMX%20Telecom%2C%20I%20want%20to%20discuss%20volume%20commitments%20and%20negotiate%20wholesale%20rates."
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary btn--sm"
            >
              Negotiate rate
            </a>
          </div>

          {/* Table Container */}
          <div className="table-responsive-wrapper">
            <table className="routes-data-table">
              <thead>
                <tr>
                  <th>Destination Route ({filteredRoutes.length} Available)</th>
                  <th>Traffic</th>
                  <th>Base Rate ({currency})</th>
                  <th>Per 1,000 SMS</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {displayedRoutes.length > 0 ? (
                  displayedRoutes.map((route, idx) => (
                    <tr key={route.code + idx} className={route.topRoute ? "top-route-row" : ""}>
                      <td>
                        <div className="route-name-cell">
                          <strong>{route.country}</strong>
                          <span className="route-code-tag">{route.code}</span>
                          {route.topRoute && (
                            <span className="route-top-tag">
                              Top Route
                            </span>
                          )}
                        </div>
                      </td>
                      <td>
                        <span className="interconnect-type-badge">{route.type}</span>
                      </td>
                      <td>
                        <strong className="rate-primary-val">{formatRate(route.rateEUR)}</strong>
                      </td>
                      <td>
                        <span className="rate-thousand-val">{formatPerThousand(route.rateEUR)}</span>
                      </td>
                      <td>
                        <span className="status-live-tag">{route.status}</span>
                      </td>
                      <td>
                        <a
                          href={`https://wa.me/919306529891?text=${encodeURIComponent(`Hello NAMX, I am interested in testing or negotiating volume rates for ${route.country} (${route.code}) at ${formatRate(route.rateEUR)}/SMS.`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-table-request"
                        >
                          Negotiate
                        </a>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="no-routes-found">
                      No destination routes matching &quot;{searchQuery}&quot;. <a href="#contact">Contact sales for custom route lookup</a>.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Expand / Collapse Button */}
          {searchQuery === "" && activeRegion === "All" && filteredRoutes.length > INITIAL_LIMIT && (
            <div className="expand-routes-bar">
              <button
                type="button"
                className="btn-expand-routes"
                onClick={() => setIsExpanded(!isExpanded)}
              >
                {isExpanded
                  ? "Show Top Corridors Only ↑"
                  : `View All ${filteredRoutes.length} Destination Corridors ↓`}
              </button>
            </div>
          )}

          {/* Table Footer */}
          <div className="table-footer-note">
            <span>Indicative wholesale rates. Contact sales for a full rate card per network (MCC-MNC) and volume pricing.</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RouteRatesTable;
