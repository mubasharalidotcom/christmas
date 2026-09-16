"use client";

import { useEffect } from "react";
import { computeCountdown } from "@/lib/countdown";
import Header from "@/components/Header";

import { targetYear } from "@/lib/slug-utils";

export default function ToolPage({ html, configKey, configExtra, script }) {
  const year = targetYear();
  useEffect(() => {
    const c = computeCountdown();
    window[configKey] = {
      days: c.days,
      year: c.year,
      ...(configExtra || {}),
    };
    try {
      // Runs the exact original tool initialisation script against the
      // already-rendered DOM (canvas / planner controls).
      new Function(script)();
    } catch (err) {
      if (typeof console !== "undefined") console.error(err);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div id="page" className="site">
      <a className="skip-link screen-reader-text" href="#main">Skip to content</a>
      <Header year={year} />
      <div id="content" className="site-content">
        <main id="main" className="site-main">
          <div dangerouslySetInnerHTML={{ __html: html }} />
        </main>
      </div>
      <Footer year={year} />
    </div>
  );
}



function Footer({ year }) {
  return (
    <footer id="colophon" className="site-footer">
      <div className="footer-links">
        <a href="/about-us/">About Us</a>
        <span className="footer-sep">·</span>
        <a href="/privacy-policy/">Privacy Policy</a>
        <span className="footer-sep">·</span>
        <a href="/disclaimer/">Disclaimer</a>
        <span className="footer-sep">·</span>
        <a href="/terms-and-conditions/">Terms &amp; Conditions</a>
      </div>
      <div className="footer-copy">© {year} How many days until christmas. All rights reserved.</div>
    </footer>
  );
}
