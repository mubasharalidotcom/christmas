"use client";

import { useEffect } from "react";

/**
 * Shared mobile-menu toggle initialiser. The homepage wires this up inline;
 * this component makes the same behaviour available on every other page
 * ([slug] dynamic pages and the two interactive tool pages), so the
 * hamburger button (#ccp-menu-toggle) works site-wide.
 */
export default function MobileMenuInit() {
  useEffect(() => {
    const toggle = document.getElementById("ccp-menu-toggle");
    const nav = document.getElementById("site-navigation");
    if (!toggle || !nav) return;
    const setMenu = (open) => {
      nav.classList.toggle("toggled", open);
      toggle.classList.toggle("active", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    };
    const onClick = (e) => {
      const t = e.target.closest("#ccp-menu-toggle");
      if (t) {
        e.preventDefault();
        setMenu(t.getAttribute("aria-expanded") !== "true");
        return;
      }
      if (!nav.classList.contains("toggled")) return;
      const navLink = e.target.closest("#site-navigation a");
      if (navLink || !e.target.closest("#site-navigation")) setMenu(false);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
