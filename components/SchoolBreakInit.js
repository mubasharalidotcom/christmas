"use client";

import { useEffect } from "react";
import { targetYear } from "@/lib/slug-utils";

/**
 * Initialises the interactive "School break countdown" tool on the
 * how-many-days-until-christmas-break-for-school page.
 *
 * The captured page HTML contains the tool's static structure but not its
 * script (scripts were stripped during capture), so the live default result,
 * the summary and the per-row example countdowns stayed empty. This injects
 * the exact original script (portable, self-contained) plus the config it
 * reads from `window.HDCSchoolBreak`, matching how the live site boots it.
 */
export default function SchoolBreakInit() {
  useEffect(() => {
    if (window.__hdcSchoolBreakInit__) return;
    window.__hdcSchoolBreakInit__ = true;

    // Config the original page sets in a small inline script before the bundle.
    // Default break date tracks the current target year (Dec 21) so the tool
    // stays correct after the December rollover.
    window.HDCSchoolBreak = window.HDCSchoolBreak || {
      defaultDate: `${targetYear()}-12-21`,
      storageKey: "hdc_school_break_countdown_v1",
    };

    const s = document.createElement("script");
    s.src = "/school-break-countdown.js";
    s.async = true;
    document.head.appendChild(s);
  }, []);
  return null;
}
