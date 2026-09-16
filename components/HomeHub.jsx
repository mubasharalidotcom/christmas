"use client";

import { useEffect, useState } from "react";
import { computeCountdown, twoDigits } from "@/lib/countdown";
import {
  adventLabel,
  thanksgivingLabel,
  christmasWeekdayName,
} from "@/lib/christmas-year";
import { SITE_CONFIG } from "@/lib/site-config";
import Header from "@/components/Header";
import Snowfall from "@/components/Snowfall";

/**
 * Brand hub homepage (redesign 2026-09-15).
 *
 * The homepage is no longer the head-term ranking page: it is the brand's
 * front door — compact live counter, pillar navigation, tools and trust
 * signals. The full countdown experience + deep content + FAQ schema live on
 * /how-many-days-until-christmas/ (see app/how-many-days-until-christmas).
 *
 * `initial` is the server-computed countdown (hydration-safe first paint);
 * the compact widget ticks live after mount.
 */
export default function HomeHub({ initial }) {
  const [live, setLive] = useState(null);

  useEffect(() => {
    setLive(computeCountdown());
    const id = setInterval(() => {
      setLive(computeCountdown());
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const c = live ?? initial;
  const year = c.year;

  const webSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: SITE_CONFIG.name,
    url: `${SITE_CONFIG.domain}/`,
    description: SITE_CONFIG.description,
  };

  const pillars = [
    {
      icon: "⏰",
      title: "Days Countdown",
      desc: `The full live countdown to Christmas ${year} — days, hours, sleeps and more`,
      href: "/how-many-days-until-christmas/",
    },
    {
      icon: "📅",
      title: "Key Christmas Dates",
      desc: "Advent, Christmas Eve, Epiphany and every date that shapes the season",
      href: "/dates/",
    },
    {
      icon: "🎄",
      title: "Traditions & Culture",
      desc: "How Christmas is celebrated around the world, and where it all began",
      href: "/traditions/",
    },
    {
      icon: "📝",
      title: "Planning & Preparation",
      desc: "Budgets, gift lists, recipes and calm timelines for a stress-free holiday",
      href: "/planning/",
    },
  ];

  return (
    <div id="page" className="site">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webSchema).replace(/</g, "\\u003c") }}
      />
      <a className="skip-link screen-reader-text" href="#main">Skip to content</a>
      <Header year={year} />
      <div id="content" className="site-content">
        <main id="main" className="site-main-countdown">
          <div className="entry-content-countdown">

            {/* ---------- HERO: split brand hub layout ---------- */}
            {/* Deliberately different from the countdown pages' centered hero:
                left brand copy + right glass counter card (see hub-home.css). */}
            <section className="hub-hero" aria-labelledby="ccp-main-heading">
              <div className="hub-hero-copy">
                <p className="hub-kicker">Your Christmas command center</p>
                <h1 className="hub-title" id="ccp-main-heading">
                  Live <em>Christmas countdown</em> — days, hours &amp; sleeps until Christmas {year}
                </h1>
                <p className="hub-tagline">
                  Live countdowns, season calendars, traditions and planning tools —
                  timezone-accurate for {c.tzInfo ? c.tzInfo.country : "your location"}, updating every second.
                </p>
                <div className="hub-cta-row">
                  <a className="hdc-authority-button" href="/how-many-days-until-christmas/">
                    How many days until Christmas {year}?
                  </a>
                  <a className="hdc-phase2-secondary-button" href="/christmas-budget-planner/">
                    Budget Planner
                  </a>
                  <a className="hdc-phase2-secondary-button" href="/christmas-countdown-image-maker/">
                    Image Maker
                  </a>
                </div>
                <div className="hub-hero-stats">
                  <div className="hub-hero-stat">
                    <strong>{adventLabel(year)}</strong>
                    <span>Advent begins</span>
                  </div>
                  <div className="hub-hero-stat">
                    <strong>{christmasWeekdayName(year)}</strong>
                    <span>Christmas Day</span>
                  </div>
                  <div className="hub-hero-stat">
                    <strong>{thanksgivingLabel(year)}</strong>
                    <span>Thanksgiving (US)</span>
                  </div>
                </div>
              </div>

              <aside className="hub-counter-card" aria-label="Live Christmas countdown">
                <p className="hub-counter-label">Live countdown</p>
                <div className="ccp-timer">
                  <div className="ccp-timer-unit">
                    <div><span className="ccp-val-days">{twoDigits(c.days)}</span></div>
                    <label>Days</label>
                  </div>
                  <div className="ccp-timer-unit">
                    <div><span className="ccp-val-hours">{twoDigits(c.hours)}</span></div>
                    <label>Hours</label>
                  </div>
                  <div className="ccp-timer-unit">
                    <div><span className="ccp-val-minutes">{twoDigits(c.minutes)}</span></div>
                    <label>Minutes</label>
                  </div>
                  <div className="ccp-timer-unit">
                    <div><span className="ccp-val-seconds">{twoDigits(c.seconds)}</span></div>
                    <label>Seconds</label>
                  </div>
                </div>
                <p className="hub-counter-days">
                  {c.days} sleeps · {Math.floor(c.days / 7)} weeks and {c.days % 7} days to go
                </p>
                <p className="hub-counter-tz">
                  {c.tzInfo
                    ? `${c.tzInfo.flag} ${c.tzInfo.country} (${c.tzInfo.code}) time`
                    : "Syncing to your local timezone…"}
                </p>
              </aside>
            </section>

            {/* ---------- PILLARS (original horizontal tile cards) ---------- */}
            <section className="ccp-home-card" aria-labelledby="hub-pillars-heading">
              <h2 className="hub-section-title" id="hub-pillars-heading">Explore Christmas {year}</h2>
              <div className="hub-pillar-grid">
                {pillars.map((p) => (
                  <a className="hub-pillar-card" href={p.href} key={p.title}>
                    <span className="hub-pillar-icon" aria-hidden="true">{p.icon}</span>
                    <span className="hub-pillar-body">
                      <span className="hub-pillar-title">{p.title}</span>
                      <span className="hub-pillar-desc">{p.desc}</span>
                    </span>
                    <span className="hub-pillar-arrow" aria-hidden="true">→</span>
                  </a>
                ))}
              </div>
            </section>

            {/* ---------- TOOLS (original top-accent cards) ---------- */}
            <section className="ccp-home-card" id="christmas-tools" aria-labelledby="ccp-tools-heading">
              <h2 className="hub-section-title" id="ccp-tools-heading">Interactive Christmas tools</h2>
              <p className="hub-lede">
                Practical, private, browser-based tools — no sign-ups, no uploads.
              </p>
              <div className="hub-tool-grid">
                <article className="hub-tool-card">
                  <span className="hub-tool-icon" aria-hidden="true">📸</span>
                  <h3>Countdown Image Maker</h3>
                  <p>Design and download a personalized Christmas countdown graphic — your photo, your days-left number, ready to share.</p>
                  <a className="hub-tool-link" href="/christmas-countdown-image-maker/">Launch Image Maker →</a>
                </article>
                <article className="hub-tool-card">
                  <span className="hub-tool-icon" aria-hidden="true">💰</span>
                  <h3>Budget Planner</h3>
                  <p>Set a holiday budget, see your weekly savings goal, and track gifts privately — everything stays in your browser.</p>
                  <a className="hub-tool-link" href="/christmas-budget-planner/">Launch Budget Planner →</a>
                </article>
                <article className="hub-tool-card">
                  <span className="hub-tool-icon" aria-hidden="true">🌍</span>
                  <h3>Worldwide Christmas Clock</h3>
                  <p>Watch the countdown hit zero across 20 countries — see which timezone celebrates Christmas first, live.</p>
                  <a className="hub-tool-link" href="/worldwide-christmas-countdown/">Explore World Clocks →</a>
                </article>
              </div>
              <nav className="hdc-phase2-resource-links" aria-label="Christmas countdown resources">
                <span>Essential Resources:</span>
                <a href={`/christmas-countdown-calendar-${year}/`}>{year} Calendar</a>
                <a href={`/how-many-sleeps-until-christmas-${year}/`}>Sleeps Counter</a>
                <a href="/shopping-days-until-christmas/">Shopping Days</a>
                <a href="/how-many-days-until-christmas-break-for-school/">School Break Dates</a>
                <a href="/countdown-methodology/">Methodology</a>
              </nav>
            </section>

            {/* ---------- COUNTDOWN COPY (targets "christmas countdown" cluster) ---------- */}
            <section className="ccp-home-card" aria-labelledby="hub-countdown-heading">
              <h2 className="hub-section-title" id="hub-countdown-heading">
                The Christmas {year} countdown, explained
              </h2>
              <div className="hub-prose">
                <p>
                  A Christmas countdown is a live clock that measures exactly how much time is
                  left until December 25. The card above shows the full breakdown —{" "}
                  <strong>{c.days} days, {c.hours} hours, {c.minutes} minutes and counting</strong> —
                  recalculated every second in your own timezone, so the number you see is the
                  number that is true where you are standing. When people ask{" "}
                  <a href="/how-many-days-until-christmas/">how many days until Christmas</a>,
                  this is the engine that answers.
                </p>
                <p>
                  Different families count differently, and this hub speaks all of those
                  languages. Kids track{" "}
                  <a href={`/how-many-sleeps-until-christmas-${year}/`}>sleeps until Christmas</a>{" "}
                  ({c.days} to go). Planners think in{" "}
                  <a href="/shopping-days-until-christmas/">shopping days</a> and working weeks
                  ({Math.floor(c.days / 7)} weeks and {c.days % 7} days remain). Calendar
                  lovers want the full season at a glance — Advent starts {adventLabel(year)},
                  and Christmas Day {year} falls on a {christmasWeekdayName(year)}. Every one of
                  those views lives on the <a href={`/christmas-countdown-calendar-${year}/`}>
                  {year} countdown calendar</a>.
                </p>
                <p>
                  Because the clock is timezone-aware, Christmas technically arrives 26 times —
                  once per hour as each zone crosses midnight. The{" "}
                  <a href="/worldwide-christmas-countdown/">worldwide countdown clock</a> shows
                  which country celebrates first and how long the wave takes to circle the
                  planet. And when December 25 finally passes, the counter rolls straight over
                  to Christmas {year + 1} — no broken zeroes, no manual reset. For the exact
                  counting rule (today excluded, Christmas Day included, daylight-saving
                  handled), see the <a href="/countdown-methodology/">methodology page</a>.
                </p>
              </div>
            </section>

            {/* ---------- TRUST ---------- */}
            <section className="ccp-home-card" aria-labelledby="ccp-trust-heading">
              <h2 className="hub-section-title" id="ccp-trust-heading">Built on transparent math</h2>
              <p className="hub-lede">
                Every counter on this site runs on one timezone-aware engine: it detects
                your local zone, counts to midnight on December 25 where you are, and handles
                daylight-saving edges correctly. No rounded guesses, no hidden clocks.
                Read exactly how we calculate in the{" "}
                <a href="/countdown-methodology/">countdown methodology</a>, and who stands
                behind the site on the <a href="/about-us/">about page</a>.
              </p>
            </section>

          </div>
        </main>
      </div>
      <Footer year={year} />
      <Snowfall />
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
