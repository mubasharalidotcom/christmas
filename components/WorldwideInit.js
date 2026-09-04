"use client";

import { useEffect } from "react";

/**
 * Initialises the interactive "Worldwide Christmas countdown" tool on the
 * worldwide-christmas-countdown page. The captured page HTML contains the
 * tool's static structure but not its script (scripts were stripped during
 * capture), so the per-region days/clock stayed at the 0 placeholder. This
 * injects the ported script, matching how the live site boots it.
 */
export default function WorldwideInit() {
  useEffect(() => {
    if (window.__hdcWorldwideInit__) return;
    window.__hdcWorldwideInit__ = true;
    const s = document.createElement("script");
    s.src = "/worldwide-countdown.js";
    s.async = true;
    document.head.appendChild(s);
  }, []);
  return null;
}
