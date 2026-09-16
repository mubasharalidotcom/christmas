import Link from "next/link";
import { targetYear } from "@/lib/slug-utils";

export default function NotFound() {
  const year = targetYear();
  return (
    <div id="page" className="site">
      <header id="masthead" className="site-header">
        <div className="site-branding">
          <a href="/" className="site-title-link" rel="home">
            <span className="site-title-icon">🎄</span>
            <span className="site-title-text">How many days until christmas</span>
          </a>
        </div>
      </header>
      <div className="ccp-main-container">
        <div className="ccp-countdown-wrap" style={{ textAlign: "center" }}>
          <h1 className="ccp-heading">Page not found</h1>
          <p style={{ color: "#fff" }}>Sorry, that page could not be found.</p>
          <Link href="/" className="hdc-authority-button">
            Back to the countdown
          </Link>
        </div>
      </div>
      <footer id="colophon" className="site-footer">
        <div className="footer-copy">© {year} How many days until christmas. All rights reserved.</div>
      </footer>
    </div>
  );
}
