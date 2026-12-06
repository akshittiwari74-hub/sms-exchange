import { useState, useMemo } from "react";
import "../styles/components/RouteRatesTable.css";
import EmojiIcon from "./EmojiIcon";
import ratesData from "../data/rates.json";

// Rates are edited in the admin panel (/admin), which saves src/data/rates.json.
const { routes: routesList, usdPerEur, updated } = ratesData;
const destinationCount = `${Math.floor(routesList.length / 10) * 10}+`;
const updatedLabel = new Date(updated + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

const preparedRoutesList = routesList.map((r) => ({
  ...r,
  country: `${r.country} ${r.flag}`,
  topRoute: r.featured,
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
    if (currency === "USD") return baseEUR * usdPerEur;
    if (currency === "USDT") return baseEUR * usdPerEur;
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
          <p>Indicative wholesale base rates for {destinationCount} destinations. Route type and throughput are confirmed per destination, and you can test any route on your own handsets before sending live traffic.</p>
        </div>

        <div className="routes-table-card">
          {/* Controls Bar */}
          <div className="table-controls-bar">
            {/* Search Input */}
            <div className="table-search-box">
              <span className="search-icon"><EmojiIcon char="🔍" /></span>
              <input
                type="text"
                placeholder={`Search ${destinationCount} countries or codes (e.g. UK, France, DE)...`}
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
            <span>Rates updated {updatedLabel}. Indicative wholesale rates. Contact sales for a full rate card per network (MCC-MNC) and volume pricing.</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RouteRatesTable;
