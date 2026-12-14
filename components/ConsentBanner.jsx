"use client";

import { useEffect, useState } from "react";

/**
 * Lightweight cookie-consent banner wired to Google Consent Mode v2.
 *
 * - The consent DEFAULT (denied, unless the visitor already accepted) is set
 *   by a small inline script in app/layout.js BEFORE gtag.js loads, so no
 *   analytics cookies are written without permission.
 * - This banner appears only when no choice is stored yet, and records the
 *   decision in localStorage under `ccp_cookie_consent`.
 * - Accept/Reject call gtag('consent', 'update', ...) so GA4 starts (or stays
 *   blocked) immediately without a page reload.
 *
 * The banner renders only after hydration (no server HTML) so it can never
 * cause a hydration mismatch.
 */

const STORAGE_KEY = "ccp_cookie_consent";

export default function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let stored = null;
    try {
      stored = localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      // Storage blocked (private mode etc.) — show the banner anyway.
    }
    if (stored !== "granted" && stored !== "denied") {
      setVisible(true);
    }
  }, []);

  function decide(choice) {
    try {
      localStorage.setItem(STORAGE_KEY, choice);
    } catch (e) {}

    // Google Consent Mode v2 — analytics (GA4) + advertising (AdSense).
    if (typeof window.gtag === "function") {
      const value = choice === "granted" ? "granted" : "denied";
      window.gtag("consent", "update", {
        analytics_storage: value,
        ad_storage: value,
        ad_user_data: value,
        ad_personalization: value,
      });
    }

    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      aria-describedby="ccp-consent-text"
      style={{
        position: "fixed",
        left: "0.75rem",
        right: "0.75rem",
        bottom: "0.75rem",
        zIndex: 9999,
        maxWidth: "720px",
        margin: "0 auto",
        padding: "1rem 1.15rem",
        borderRadius: "16px",
        background: "rgba(6, 25, 19, 0.96)",
        border: "1px solid rgba(217, 185, 104, 0.35)",
        boxShadow: "0 18px 45px rgba(0, 0, 0, 0.55)",
        color: "#fff",
        fontFamily: "var(--font-body)",
      }}
    >
      <p
        id="ccp-consent-text"
        style={{ margin: "0 0 0.85rem", fontSize: "0.88rem", lineHeight: 1.55, color: "rgba(255,255,255,0.88)" }}
      >
        🍪 We use Google Analytics cookies to understand how visitors use this site, and Google
        AdSense advertising cookies to show ads that keep the countdown tools free. See our{" "}
        <a href="/privacy-policy/" style={{ color: "#D9B968" }}>Privacy Policy</a>.
      </p>
      <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap", justifyContent: "flex-end" }}>
        <button
          type="button"
          onClick={() => decide("denied")}
          style={{
            padding: "0.55rem 1.1rem",
            borderRadius: "50px",
            border: "1px solid rgba(255,255,255,0.25)",
            background: "transparent",
            color: "rgba(255,255,255,0.85)",
            fontSize: "0.88rem",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          Reject
        </button>
        <button
          type="button"
          onClick={() => decide("granted")}
          style={{
            padding: "0.55rem 1.3rem",
            borderRadius: "50px",
            border: "1px solid rgba(217, 185, 104, 0.5)",
            background: "linear-gradient(135deg, #C4A24F, #A5853B)",
            color: "#1a1206",
            fontSize: "0.88rem",
            fontWeight: 800,
            cursor: "pointer",
          }}
        >
          Accept
        </button>
      </div>
    </div>
  );
}
