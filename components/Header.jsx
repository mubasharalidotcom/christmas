"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { targetYear } from "@/lib/slug-utils";

// `year` is passed by every caller ([slug] pages, homepage, tools). The
// targetYear() default is a render-time safety net so the dropdown links can
// never point at a stale year after the December rollover.
export default function Header({ year = targetYear() }) {
  const pathname = usePathname() || "";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navRef = useRef(null);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  // Handle click outside to close dropdown & mobile menu
  useEffect(() => {
    function handleClickOutside(e) {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    }
    function handleKeyDown(e) {
      if (e.key === "Escape") {
        setDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen((prev) => !prev);
  };

  const toggleDropdown = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDropdownOpen((prev) => !prev);
  };

  const isCountdownActive =
    pathname.includes("how-many") ||
    pathname.includes("countdown") ||
    pathname.includes("sleeps") ||
    pathname.includes("dates");

  const countdownLinks = [
    // Head-term page first: the brand hub's primary destination since the
    // 2026-09-15 architecture shift.
    { href: "/how-many-days-until-christmas/", label: "Days Countdown (Live)", icon: "🎄" },
    { href: `/how-many-sleeps-until-christmas-${year}/`, label: "Sleeps Countdown", icon: "😴" },
    { href: `/how-many-weeks-until-christmas-${year}/`, label: "Weeks Countdown", icon: "📅" },
    { href: `/how-many-hours-until-christmas-${year}/`, label: "Hours Countdown", icon: "⏰" },
    { href: `/how-many-minutes-until-christmas-${year}/`, label: "Minutes Countdown", icon: "⏱️" },
    { href: `/how-many-seconds-until-christmas-${year}/`, label: "Seconds Countdown", icon: "⚡" },
    { href: `/how-many-mondays-until-christmas-${year}/`, label: "Mondays Until Christmas", icon: "💼" },
    { href: `/how-many-tuesdays-until-christmas-${year}/`, label: "Tuesdays Until Christmas", icon: "🚀" },
    { href: `/how-many-wednesdays-until-christmas-${year}/`, label: "Wednesdays Until Christmas", icon: "⛰️" },
    { href: `/how-many-thursdays-until-christmas-${year}/`, label: "Thursdays Until Christmas", icon: "🦃" },
    { href: `/how-many-fridays-until-christmas-${year}/`, label: "Fridays Until Christmas", icon: "🎉" },
    { href: `/how-many-weekends-until-christmas-${year}/`, label: "Weekends Countdown", icon: "🏖️" },
    { href: `/how-many-months-until-christmas-${year}/`, label: "Months Countdown", icon: "🗓️" },
    { href: `/how-many-days-until-christmas-eve-${year}/`, label: "Christmas Eve Countdown", icon: "🎅" },
    { href: "/how-many-days-until-new-years/", label: "New Years Countdown", icon: "🎆" },
    { href: "/how-many-weeks-in-a-year/", label: "Weeks in a Year", icon: "📐" },
    { href: "/dates/", label: "Key Holiday Dates Calendar", icon: "📆" },
  ];

  return (
    <header id="masthead" className="site-header" ref={navRef}>
      <div className="site-branding">
        <a href="/" className="site-title-link" rel="home">
          <span className="site-title-icon">🎄</span>
          <span className="site-title-text">How many days until christmas</span>
        </a>
      </div>

      <button
        className={`menu-toggle ${mobileMenuOpen ? "active" : ""}`}
        id="ccp-menu-toggle"
        aria-controls="site-navigation"
        aria-expanded={mobileMenuOpen}
        onClick={toggleMobileMenu}
        aria-label="Toggle Navigation Menu"
        type="button"
      >
        <span className="menu-toggle-bar"></span>
        <span className="menu-toggle-bar"></span>
        <span className="menu-toggle-bar"></span>
      </button>

      <nav
        id="site-navigation"
        className={`main-navigation ${mobileMenuOpen ? "toggled" : ""}`}
        aria-label="Primary Navigation"
      >
        <div className="menu-main-menu-container">
          <ul id="primary-menu" className="menu">
            <li className={`menu-item ${pathname === "/" ? "current-menu-item" : ""}`}>
              <a href="/">Home</a>
            </li>

            <li
              className={`menu-item menu-item-has-children ${
                isCountdownActive ? "current-menu-ancestor" : ""
              } ${dropdownOpen ? "dropdown-open" : ""}`}
              onMouseEnter={() => {
                if (typeof window !== "undefined" && window.innerWidth > 960) {
                  setDropdownOpen(true);
                }
              }}
              onMouseLeave={() => {
                if (typeof window !== "undefined" && window.innerWidth > 960) {
                  setDropdownOpen(false);
                }
              }}
            >
              <button
                type="button"
                className={`nav-dropdown-trigger ${dropdownOpen ? "active" : ""} ${
                  isCountdownActive ? "active-ancestor" : ""
                }`}
                onClick={toggleDropdown}
                aria-expanded={dropdownOpen}
              >
                <span>Countdown</span>
                <svg
                  className={`nav-chevron ${dropdownOpen ? "rotated" : ""}`}
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </button>

              <ul className={`sub-menu ${dropdownOpen ? "is-visible" : ""}`}>
                {countdownLinks.map((item) => {
                  const isActive = pathname === item.href || pathname === item.href.replace(/\/$/, "");
                  return (
                    <li key={item.href} className={`menu-item ${isActive ? "current-menu-item" : ""}`}>
                      <a href={item.href} onClick={() => { setMobileMenuOpen(false); setDropdownOpen(false); }}>
                        <span className="nav-item-icon">{item.icon}</span>
                        <span className="nav-item-text">{item.label}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </li>

            <li className={`menu-item ${pathname.includes("tradition") ? "current-menu-item" : ""}`}>
              <a href="/traditions/">Tradition &amp; Culture</a>
            </li>

            <li className={`menu-item ${pathname.includes("planning") ? "current-menu-item" : ""}`}>
              <a href="/planning/">Planning &amp; Preparation</a>
            </li>

            <li className={`menu-item ${pathname.includes("christmas-budget-planner") ? "current-menu-item" : ""}`}>
              <a href="/christmas-budget-planner/">Budget Planner</a>
            </li>

            <li className={`menu-item ${pathname.includes("contact") ? "current-menu-item" : ""}`}>
              <a href="/contact/">Contact</a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
