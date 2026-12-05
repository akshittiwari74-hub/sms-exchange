import { Link } from "react-router-dom";
import { Gift } from "lucide-react";
import { track } from "../analytics";
import "../styles/components/TestCreditsBanner.css";

// Free-test-credits offer, shown on commercial pages, guides and tools.
// Links to the contact form with the "Free Test Credits" enquiry preselected.
export default function TestCreditsBanner({ title = "Test our routes free before you buy", text, source = "banner" }) {
  return (
    <aside className="test-credits" aria-label="Free test credits">
      <div className="ui-wrap"><div className="test-credits-inner">
        <span className="test-credits-icon" aria-hidden="true"><Gift size={22} strokeWidth={1.75} /></span>
        <div className="test-credits-copy">
          <p className="test-credits-title">{title}</p>
          <p className="test-credits-text">
            {text || "Tell us your destinations and we'll open a test account with free credits over SMPP or API. Check delivery, sender ID and speed on your own handsets, with no commitment."}
          </p>
        </div>
        <Link
          to="/contact?topic=Free%20Test%20Credits#contact"
          className="btn btn--primary btn--md test-credits-btn"
          onClick={() => track("test_credits_click", { source })}
        >
          Get free test credits
        </Link>
      </div></div>
    </aside>
  );
}
