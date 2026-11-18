import { useState } from "react";
import "../styles/components/TelecomDictionary.css";
import glossary from "../data/glossary.json";

export const TelecomDictionary = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const dictionary = glossary;

  const filtered = dictionary.filter(
    (item) =>
      item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.definition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="telecom-dict-card">
      <div className="dict-header">
        <div>
          <span className="dict-badge">Telecom Glossary</span>
          <h2>Interactive Industry Dictionary &amp; Acronyms</h2>
          <p>Search key telecommunications terms, protocols, and regulatory acronyms.</p>
        </div>

        <div className="dict-search-wrapper">
          <input
            type="text"
            placeholder="Search term (e.g. SS7, SMPP, DLR)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="dict-search-input"
          />
        </div>
      </div>

      <div className="dict-grid">
        {filtered.map((item) => (
          <div key={item.term} className="dict-item">
            <div className="dict-item-top">
              <h3>{item.term}</h3>
              <span className="dict-cat-tag">{item.category}</span>
            </div>
            <p>{item.definition}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TelecomDictionary;
