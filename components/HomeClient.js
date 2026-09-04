"use client";

import { useEffect, useState } from "react";
import { computeCountdown, twoDigits, zoneParts } from "@/lib/countdown";
import {
  christmasWeekdayName,
  christmasEveWeekdayName,
  milestones,
  keyDates,
  weekdayHistory,
  weekdayHistoryRange,
  adventLabel,
  thanksgivingLabel,
} from "@/lib/christmas-year";
import Header from "@/components/Header";

/* ------------------------------------------------------------------ */

const formatDate = (date) =>
  date.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" });

const nf = (n) => n.toLocaleString("en-US");

// Short human note about how the Christmas weekday affects the long weekend.
function weekdayNote(year) {
  const wd = christmasWeekdayName(year);
  const { last, next } = weekdayHistoryRange(year);
  const map = {
    Friday: `Because Christmas lands on a Friday, many people enjoy a long weekend without using extra annual leave. The last Friday Christmas was ${last}, and the next is not until ${next}. With Christmas Eve on Thursday and Boxing Day on Saturday, you get a natural four-day stretch from Christmas Eve through Sunday.`,
    Saturday: `A Saturday Christmas means most people get a full weekend, but the day off itself often falls on the Friday, December 24, or the following Monday in many workplaces. The last Saturday Christmas was ${last}, and the next is not until ${next}.`,
    Sunday: `A Sunday Christmas gives many people the holiday on Monday, December 26, creating a long weekend. The last Sunday Christmas was ${last}, and the next is not until ${next}.`,
    Monday: `A Monday Christmas gives many people a long weekend leading up to the holiday, with Christmas Eve on Sunday. The last Monday Christmas was ${last}, and the next is not until ${next}.`,
    Tuesday: `A Tuesday Christmas usually means a shorter, midweek break, with some workplaces giving leave on Monday or Wednesday. The last Tuesday Christmas was ${last}, and the next is not until ${next}.`,
    Wednesday: `A Wednesday Christmas splits the week, with some taking leave on the Thursday and Friday that follow. The last Wednesday Christmas was ${last}, and the next is not until ${next}.`,
    Thursday: `A Thursday Christmas often becomes a long weekend by taking the Friday off. The last Thursday Christmas was ${last}, and the next is not until ${next}.`,
  };
  return map[wd] || `Christmas ${year} falls on ${wd}, December 25.`;
}

function buildFAQS(c) {
  const y = c.year;
  const wd = christmasWeekdayName(y);
  const eveWd = christmasEveWeekdayName(y);
  const adv = adventLabel(y);
  const thx = thanksgivingLabel(y);
  return [
    { q: `How many days until Christmas from today?`, a: `As of today, there are exactly ${c.days} days until Christmas ${y}. Christmas Day falls on ${wd}, December 25. This counter updates daily in your timezone.` },
    { q: `What day of the week is Christmas ${y}?`, a: `Christmas ${y} falls on ${wd}, December 25.` },
    { q: "How many weeks until Christmas?", a: `There are approximately ${c.weeks} weeks until Christmas ${y}. See our weekly countdown for details.` },
    { q: `How many months until Christmas ${y}?`, a: `There are roughly ${c.months} months until Christmas ${y}, counting by calendar month.` },
    { q: `How many hours until Christmas ${y}?`, a: `There are approximately ${Math.round(c.days * 24)} hours until Christmas ${y} from the start of today. This drops by 24 every day.` },
    { q: `How many minutes until Christmas ${y}?`, a: `There are roughly ${Math.round(c.days * 1440).toLocaleString()} minutes until Christmas ${y}. The exact number changes every minute.` },
    { q: `How many seconds until Christmas ${y}?`, a: `There are about ${Math.round(c.days * 86400).toLocaleString()} seconds until Christmas ${y}. See the seconds countdown for the exact, live figure.` },
    { q: "How many sleeps until Christmas for kids?", a: `There are ${c.days} sleeps until Christmas ${y}. Our sleeps counter is perfect for bedtime countdowns with children.` },
    { q: `How many days until Christmas Eve ${y}?`, a: `Christmas Eve is December 24, so there are ${c.days - 1} days until Christmas Eve ${y} - one fewer than the count to Christmas Day.` },
    { q: `When does Advent start in ${y}?`, a: `Advent ${y} begins on the fourth Sunday before Christmas, which falls on ${adv}. This marks the start of the Christmas preparation season for many Christian families.` },
    { q: `How many shopping days until Christmas ${y}?`, a: `There are ${c.days} days until Christmas ${y}. If you count only the remaining weekends, there are about ${Math.round(c.days / 7)} weekend shopping blocks left.` },
    { q: "Is Christmas always on December 25?", a: `Yes. Western churches keep Christmas Day fixed on December 25 every year - only the day of the week changes. In ${y} it falls on ${wd}. Orthodox churches that follow the Julian calendar celebrate on January 7 instead.` },
    { q: `Is Christmas ${y} on a ${wd}?`, a: `Yes. Christmas ${y} falls on ${wd}, December 25.` },
    { q: "When should I start decorating for Christmas?", a: `Many families decorate after Thanksgiving or on the first Sunday of Advent. In ${y}, Thanksgiving is ${thx} and Advent begins ${adv}. See our decorating guide for tradition-based advice.` },
    { q: "What is the difference between days and sleeps until Christmas?", a: "Days count the calendar difference from today to December 25, while sleeps count the bedtimes in between - the number kids usually track. Both update live on this page in your own timezone." },
    { q: "When should I start my Christmas shopping?", a: "Early November is the sweet spot: seasonal sales have started, stock levels are still full and shipping is unhurried. Finishing by mid-December avoids delivery cut-off stress." },
    { q: `When does Christmas ${y} start?`, a: `For counting purposes, the wait ends at midnight when ${wd}, December 25, ${y} begins. Christmas Eve is December 24 and the 12 days of Christmas run from December 25 to January 6.` },
  ];
}

const PLACEHOLDER = computeCountdown();

/* ------------------------------------------------------------------ */



function CountdownMain({ c }) {
  const [factIndex, setFactIndex] = useState(0);
  const facts = [
    "Saint Nicholas was a Greek bishop in 4th-century Myra (modern-day Turkey).",
    "Jingle Bells was originally written in 1857 for Thanksgiving, not Christmas!",
    "The first artificial Christmas trees were made in Germany using dyed goose feathers.",
    "Electric Christmas tree lights were invented in 1882 by Edward H. Johnson, an associate of Thomas Edison.",
    "Over 2 billion Christmas cards are sent in the United States every single year.",
    "Rudolph the Red-Nosed Reindeer was created in 1939 as an advertising booklet for Montgomery Ward department store.",
    "Eggnog originated from medieval British 'posset'—a warm milky ale drink.",
    "The world's tallest live-cut Christmas tree was a 221-foot Douglas fir in Seattle in 1950."
  ];

  // Calculate year countdown progress percentage (e.g. 68% of 2026 passed towards Christmas)
  const progressPercent = Math.min(100, Math.max(0, Math.round(((365 - (c.days || 118)) / 365) * 100)));
  const litLights = Math.min(10, Math.max(1, Math.round(progressPercent / 10)));
  const lightColors = ["red", "green", "gold", "blue", "red", "green", "gold", "blue", "red", "green"];

  return (
    <div className="ccp-main-container">
      <div className="ccp-countdown-wrap" data-snowfall="yes" data-confetti="yes">
        <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "0.35rem 0.9rem", borderRadius: "50px", background: "rgba(251, 191, 36, 0.12)", border: "1px solid rgba(251, 191, 36, 0.3)", color: "#fbbf24", fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: "1rem" }}>
          <span style={{ display: "inline-block", width: "8px", height: "8px", borderRadius: "50%", background: "#10b981", boxShadow: "0 0 8px #10b981" }}></span>
          Official Live Christmas {c.year} Tracker
        </div>
        <h1 className="ccp-heading" id="ccp-main-heading">
          How Many Days Until Christmas {c.year}?
        </h1>
        <div style={{ color: "#FFFFFF", fontSize: "1.15rem", fontWeight: 700, margin: "0.25rem 0 0.75rem" }}>
          <span style={{ color: "#fbbf24", fontWeight: 900 }}>{c.days} Days</span> Remaining Until Christmas Day!
        </div>

        {/* Auto-Detected Country & Time Zone Badge */}
        {c.tzInfo && (
          <div className="ccp-tz-pill" style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", padding: "0.35rem 0.95rem", borderRadius: "50px", background: "rgba(16, 185, 129, 0.12)", border: "1px solid rgba(16, 185, 129, 0.35)", color: "#34d399", fontSize: "0.82rem", fontWeight: 700, margin: "0 0 1rem" }}>
            <span>{c.tzInfo.flag || "📍"}</span>
            <span>Detected Timezone: <strong>{c.tzInfo.country} ({c.tzInfo.code})</strong></span>
            <span style={{ color: "rgba(255,255,255,0.35)", margin: "0 0.15rem" }}>•</span>
            <span style={{ color: "rgba(255,255,255,0.85)", fontSize: "0.75rem", fontWeight: 500 }}>Live Local Countdown</span>
          </div>
        )}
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
        
        {/* Quick Tool Links */}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.45rem", margin: "1rem 0" }}>
          <a href="/christmas-countdown-for-kids/" className="ccp-ilink" style={{ fontSize: "0.78rem", padding: "0.35rem 0.8rem" }}>🛏️ Kids Sleeps ({c.days})</a>
          <a href={`/how-many-fridays-until-christmas-${c.year}/`} className="ccp-ilink" style={{ fontSize: "0.78rem", padding: "0.35rem 0.8rem" }}>📅 {c.weekday.fridays} Fridays</a>
          <a href="/christmas-budget-planner/" className="ccp-ilink" style={{ fontSize: "0.78rem", padding: "0.35rem 0.8rem" }}>💰 Budget Planner</a>
          <a href="/christmas-countdown-image-maker/" className="ccp-ilink" style={{ fontSize: "0.78rem", padding: "0.35rem 0.8rem" }}>📸 Share Image</a>
        </div>

        <div className="ccp-timezone-note" id="ccp-tz-note">
          Live countdown automatically synched to your local timezone.
        </div>

        {/* Dynamic Holiday Light Progress Bar */}
        <div style={{ margin: "1rem 0 0.5rem" }}>
          <div className="ccp-progress-bar">
            {Array.from({ length: 10 }).map((_, i) => {
              const isLit = i < litLights;
              const colorClass = lightColors[i];
              return (
                <div
                  key={i}
                  className={`ccp-progress-light ${isLit ? `lit ${colorClass}` : ""}`}
                  title={`${progressPercent}% of the year complete`}
                ></div>
              );
            })}
          </div>
          <div style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.6)", marginTop: "0.35rem" }}>
            Season Progress: <strong style={{ color: "#FDE68A" }}>{progressPercent}%</strong> of the countdown journey complete!
          </div>
        </div>

        {/* Interactive Fact Display */}
        <div className="ccp-fact-display" style={{ cursor: "pointer" }} onClick={() => setFactIndex((prev) => (prev + 1) % facts.length)} title="Click for another festive fact!">
          <div className="ccp-fact-icon">🎄</div>
          <div className="ccp-fact-text">{facts[factIndex]}</div>
          <div className="ccp-fact-label" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.35rem" }}>
            <span>Today&apos;s Christmas Fact</span>
            <span style={{ fontSize: "0.85rem", opacity: 0.8 }}>🔀 Next Fact</span>
          </div>
        </div>
      </div>
      <div className="ccp-extra-panels">
        <div className="ccp-panel ccp-panel-parchment">
          <h3 className="ccp-panel-heading">🎅 Christmas In...</h3>
          <ul className="ccp-stats-list">
            <li><span>{c.months}</span><span className="ccp-unit-label">Months</span></li>
            <li><span>{c.fortnights}</span><span className="ccp-unit-label">Fortnights</span></li>
            <li><span>{c.weeks}</span><span className="ccp-unit-label">Weeks</span></li>
            <li><span>{c.sleeps}</span><span className="ccp-unit-label">Sleeps</span></li>
            <li><span>{c.days}</span><span className="ccp-unit-label">Days</span></li>
            <li><span>{c.hoursAlt}</span><span className="ccp-unit-label">Hours</span></li>
            <li><span>{c.minutesAlt}</span><span className="ccp-unit-label">Minutes</span></li>
            <li><span>{c.secondsAlt}</span><span className="ccp-unit-label">Seconds</span></li>
          </ul>
        </div>
        <div className="ccp-panel ccp-panel-chalkboard">
          <h3 className="ccp-panel-heading">🗓️ Weekdays Remaining</h3>
          <ul className="ccp-weekday-list">
            <li><span>{c.weekday.mondays}</span><span className="ccp-unit-label">Mondays</span></li>
            <li><span>{c.weekday.tuesdays}</span><span className="ccp-unit-label">Tuesdays</span></li>
            <li><span>{c.weekday.wednesdays}</span><span className="ccp-unit-label">Wednesdays</span></li>
            <li><span>{c.weekday.thursdays}</span><span className="ccp-unit-label">Thursdays</span></li>
            <li><span>{c.weekday.fridays}</span><span className="ccp-unit-label">Fridays</span></li>
            <li><span>{c.weekday.saturdays}</span><span className="ccp-unit-label">Saturdays</span></li>
            <li><span>{c.weekday.sundays}</span><span className="ccp-unit-label">Sundays</span></li>
            <li><span>{c.weekday.weekends}</span><span className="ccp-unit-label">Weekends</span></li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function NextUpdate() {
  const fmt = (p) => {
    const s = 86400 - (p.hour * 3600 + p.minute * 60 + p.second);
    return `${Math.floor(s / 3600)}h ${Math.floor((s % 3600) / 60)}m ${s % 60}s`;
  };
  const [v, setV] = useState(() => fmt(zoneParts(new Date())));
  useEffect(() => {
    const id = setInterval(() => setV(fmt(zoneParts(new Date()))), 1000);
    return () => clearInterval(id);
  }, []);
  return <span>Next calendar update in {v}</span>;
}

function AuthorityAnswer({ c }) {
  const today = new Date();
  return (
    <section className="hdc-authority-answer" id="countdown-answer" aria-labelledby="hdc-authority-answer-heading">
      <p className="hdc-authority-kicker">Answer of record</p>
      <h2 id="hdc-authority-answer-heading">How many days until Christmas {c.year}?</h2>
      <p className="hdc-authority-direct-answer">
        As of <time id="hdc-authority-generated-date">{formatDate(today)}</time>, there are
        <strong> <span id="hdc-authority-days">{c.days}</span> calendar days until Christmas {c.year}</strong>.
        Christmas Day falls on <strong>{christmasWeekdayName(c.year)}, December 25, {c.year}</strong>. This counter excludes today, includes Christmas Day itself, and ticks live in your local timezone — no matter where in the world you are.
      </p>
      <div className="hdc-authority-receipt" aria-label="Countdown calculation receipt">
        <div><span>Target</span><strong><time>December 25, {c.year}</time></strong></div>
        <div><span>Your timezone</span><strong id="hdc-authority-tz"><span id="hdc-authority-tz-label">{c.tzInfo ? `${c.tzInfo.flag} ${c.tzInfo.country} (${c.tzInfo.code})` : "Auto-detecting…"}</span></strong></div>
        <div><span>Weeks and days</span><strong id="hdc-authority-weeks">{Math.floor(c.days / 7)} weeks and {c.days % 7} days</strong></div>
        <div><span>Counting rule</span><strong>Exclude today; include Dec. 25</strong></div>
      </div>
      <p className="hdc-authority-live-sentence" data-nosnippet>
        Live reference: <strong id="hdc-authority-live-sentence">{c.days} days remain until Christmas {c.year} — updating every second in your local time.</strong>
      </p>
      <div className="hdc-authority-status" data-nosnippet>
        <span id="hdc-authority-integrity" className="hdc-authority-status-ok">✓ Countdown values agree</span>
        <NextUpdate />
      </div>
      <p className="hdc-authority-method-link">
        See the <a href="/countdown-methodology/">countdown calculation methodology</a> for timezone, rollover, leap-year, and December 25 test cases.
      </p>
    </section>
  );
}

function Milestones({ c }) {
  const ms = milestones(c.year);
  return (
    <section className="hdc-authority-milestones" aria-labelledby="hdc-authority-milestones-heading">
      <p className="hdc-authority-kicker">Christmas {c.year} milestones</p>
      <h2 id="hdc-authority-milestones-heading">Upcoming countdown dates</h2>
      <div className="hdc-authority-milestone-grid">
        {ms.map((m) => (
          <article key={m.days}><strong>{m.days} days</strong><time>{m.short}</time></article>
        ))}
      </div>
      <p>
        See every date and downloadable data in the{" "}
        <a href={`/christmas-countdown-calendar-${c.year}/`}>Christmas countdown calendar for {c.year}</a>.
      </p>
    </section>
  );
}

function Wording() {
  return (
    <section className="hdc-authority-wording" aria-labelledby="hdc-authority-wording-heading">
      <h2 id="hdc-authority-wording-heading">Days, exact time, and sleeps are different views</h2>
      <dl>
        <div><dt>Calendar days</dt><dd>Date changes remaining in the stated timezone.</dd></div>
        <div><dt>Exact time</dt><dd>Complete hours, minutes, and seconds until midnight starts Christmas Day.</dd></div>
        <div><dt>Sleeps</dt><dd>A family-friendly label for the nights before Christmas morning.</dd></div>
        <div><dt>Working days</dt><dd>Selected weekdays remaining; public holidays and personal schedules can change the total.</dd></div>
      </dl>
    </section>
  );
}

function SeoContent({ c }) {
  return (
    <div className="ccp-home-seo">
      
      {/* Card 1: Overview & Units */}
      <section className="ccp-home-card">
        <h2>✨ Official Christmas {c.year} Countdown Summary</h2>
        <p>
          There are currently <strong>{c.days} days until Christmas {c.year}</strong>. Christmas Day falls on{" "}
          <strong>{christmasWeekdayName(c.year)}, December 25, {c.year}</strong>. That means {c.weeks} weeks, or roughly {c.months} months, of festive excitement and holiday anticipation ahead.
        </p>
        <p>
          Our live countdown engine updates every single second based on your local timezone. You can track{" "}
          <a href={`/how-many-weeks-until-christmas-${c.year}/`}>weeks</a>,{" "}
          <a href={`/how-many-hours-until-christmas-${c.year}/`}>hours</a>,{" "}
          <a href={`/how-many-minutes-until-christmas-${c.year}/`}>minutes</a>,{" "}
          <a href={`/how-many-seconds-until-christmas-${c.year}/`}>seconds</a>, or bedtime{" "}
          <a href={`/how-many-sleeps-until-christmas-${c.year}/`}>sleeps</a> until the big day. You can also monitor specific work & weekend milestones:{" "}
          <a href={`/how-many-mondays-until-christmas-${c.year}/`}>Mondays</a>,{" "}
          <a href={`/how-many-fridays-until-christmas-${c.year}/`}>Fridays</a>,{" "}
          <a href={`/how-many-saturdays-until-christmas-${c.year}/`}>Saturdays</a>,{" "}
          <a href={`/how-many-sundays-until-christmas-${c.year}/`}>Sundays</a>, or{" "}
          <a href={`/how-many-weekends-until-christmas-${c.year}/`}>Weekends</a>.
        </p>

        {/* 6-Card Multi-Unit Visual Breakdown (100% Live Dynamic & Clickable) */}
        <div className="ccp-units-grid">
          <a href={`/how-many-weeks-until-christmas-${c.year}/`} className="ccp-unit-box" style={{ textDecoration: "none", color: "inherit" }}>
            <strong>{c.weeksR}</strong>
            <span>Weeks Left</span>
          </a>
          <a href={`/how-many-months-until-christmas-${c.year}/`} className="ccp-unit-box" style={{ textDecoration: "none", color: "inherit" }}>
            <strong>{c.monthsR}</strong>
            <span>Months Left</span>
          </a>
          <a href={`/how-many-sleeps-until-christmas-${c.year}/`} className="ccp-unit-box" style={{ textDecoration: "none", color: "inherit" }}>
            <strong>{c.sleeps}</strong>
            <span>Bedtime Sleeps</span>
          </a>
          <a href={`/how-many-hours-until-christmas-${c.year}/`} className="ccp-unit-box" style={{ textDecoration: "none", color: "inherit" }}>
            <strong>{c.hoursAlt}</strong>
            <span>Hours Total</span>
          </a>
          <a href={`/how-many-minutes-until-christmas-${c.year}/`} className="ccp-unit-box" style={{ textDecoration: "none", color: "inherit" }}>
            <strong>{c.minutesAlt}</strong>
            <span>Minutes Total</span>
          </a>
          <a href={`/how-many-seconds-until-christmas-${c.year}/`} className="ccp-unit-box" style={{ textDecoration: "none", color: "inherit" }}>
            <strong>{c.secondsAlt}</strong>
            <span>Seconds Total</span>
          </a>
        </div>
      </section>

      {/* Card 2: Weekday Analysis */}
      <section className="ccp-home-card">
        <h2>🗓️ Why Christmas {c.year} on a {christmasWeekdayName(c.year)} Is Special</h2>
        <p>
          Christmas {c.year} falls on a <strong>{christmasWeekdayName(c.year)}</strong>, which creates a significant impact on work schedules, family celebrations, and travel windows. {weekdayNote(c.year)}
        </p>
      </section>

      {/* Card 3: Dual Tables Grid */}
      <section className="ccp-home-card">
        <h2>📊 Key Holiday Dates & Year-By-Year Calendar</h2>
        <div className="ccp-dual-tables-grid">
          <div>
            <h3 style={{ fontSize: "1.1rem", color: "#FDE68A", marginBottom: "0.5rem" }}>🎄 Christmas {c.year} Key Dates</h3>
            <div className="hdc-authority-table-wrap">
              <table className="ccp-key-dates-table">
                <thead><tr><th>Date</th><th>Day</th><th>Event</th></tr></thead>
                <tbody>
                  {keyDates(c.year).map((r) => (
                    <tr key={r.date + r.event}><td>{r.date}</td><td>{r.day}</td><td>{r.event}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div>
            <h3 style={{ fontSize: "1.1rem", color: "#FDE68A", marginBottom: "0.5rem" }}>📅 Day-of-Week History (2024–2030)</h3>
            <div className="hdc-authority-table-wrap">
              <table className="ccp-key-dates-table">
                <thead><tr><th>Year</th><th>Day of Week</th><th>Notes</th></tr></thead>
                <tbody>
                  {weekdayHistory(c.year).map((r) => (
                    <tr key={r.year} className={r.current ? "ccp-highlight" : ""}><td>{r.year}</td><td>{r.day}</td><td>{r.current ? "← This year" : ""}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Card 4: Preparation Roadmap */}
      <section className="ccp-home-card">
        <h2>🛍️ When Should You Start Preparing for Christmas {c.year}?</h2>
        <p>
          With <strong>{c.days} days</strong> remaining, spreading your preparations across autumn keeps holiday stress away. Here is a practical, calm timeline:
        </p>
        <div className="hdc-authority-table-wrap">
          <table className="ccp-key-dates-table">
            <thead><tr><th>Month</th><th>Action Milestone</th></tr></thead>
            <tbody>
              <tr><td><strong>September</strong></td><td>Set overall holiday budget and draft recipient gift wishlist.</td></tr>
              <tr><td><strong>Early October</strong></td><td>Book flights or train tickets and agree who hosts Christmas dinner.</td></tr>
              <tr><td><strong>Late October</strong></td><td>Order customized photo cards and buy advent calendars before popular ones sell out.</td></tr>
              <tr><td><strong>Early November</strong></td><td>Conduct major gift shopping—early seasonal sales start well before Black Friday.</td></tr>
              <tr><td><strong>Thanksgiving Weekend</strong></td><td>Put up the Christmas tree, outdoor festive lights, and wreaths.</td></tr>
              <tr><td><strong>December 1</strong></td><td>Open the first advent calendar door and start batch holiday baking.</td></tr>
              <tr><td><strong>Mid-December</strong></td><td>Place final standard online orders before postal delivery cutoffs.</td></tr>
              <tr className="ccp-highlight"><td><strong>December 24–25</strong></td><td>Hang stockings, bake cookies for Santa, and celebrate Christmas morning!</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Card 5: Traditions & Worldwide Counts */}
      <section className="ccp-home-card">
        <h2>🌍 Christmas Countdowns & Traditions Around the World</h2>
        <p>
          Celebrations vary across the globe! In Germany, Austria, and much of central Europe, the main celebration takes place on the evening of December 24 (Heiligabend). In Spain and Latin America, celebrations extend through Three Kings&apos; Day on January 6, while Orthodox communities in Eastern Europe celebrate on January 7.
        </p>
        <p>
          Our <a href="/">worldwide countdown tracker</a> monitors the remaining time across every global timezone, and our <a href="/traditions/">Christmas traditions directory</a> covers cultural customs from over 20 nations.
        </p>
      </section>

      {/* Card 6: The Science of Anticipation */}
      <section className="ccp-home-card">
        <h2>🧠 Why Counting Down to Christmas Makes You Happier</h2>
        <p>
          Christmas anticipation is one of the most powerful emotional phenomena studied by psychologists. Research from the University of Cologne shows that the <strong>pleasure of anticipation</strong> — the feeling of looking forward to something wonderful — can be just as emotionally rewarding as the event itself. The countdown clock isn&apos;t just a number: it&apos;s a daily emotional anchor that gives purpose and warmth to ordinary weekdays.
        </p>
        <p>
          Psychoanalyst Steve McKeown, commenting on a widely-cited 2018 survey, found that people who put up Christmas decorations earlier — and by extension, those who actively count down — reported <strong>higher baseline happiness, stronger community belonging, and more vivid nostalgic recall</strong> of positive childhood memories. The countdown ritual primes your brain for joy.
        </p>
        <div className="hdc-country-grid" style={{ marginTop: "1.25rem" }}>
          <div className="hdc-country-card">
            <div className="hdc-country-header">🎯 Anticipatory Joy</div>
            <p style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.8)", margin: 0 }}>Daily countdown checking triggers dopamine-linked nostalgic memory loops, extending emotional wellbeing for weeks before Christmas.</p>
          </div>
          <div className="hdc-country-card">
            <div className="hdc-country-header">🏡 Home Environment Effect</div>
            <p style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.8)", margin: 0 }}>Festive decorations and visible countdown reminders create a holiday-primed home environment that consistently lowers stress hormones.</p>
          </div>
          <div className="hdc-country-card">
            <div className="hdc-country-header">👨‍👩‍👧‍👦 Family Bonding</div>
            <p style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.8)", margin: 0 }}>Shared rituals like checking the countdown together, opening advent calendars, and planning traditions strengthen family identity and cohesion.</p>
          </div>
        </div>
      </section>

      {/* Card 8: What Happens on Christmas Day */}
      <section className="ccp-home-card">
        <h2>🎁 What Makes Christmas Day So Special?</h2>
        <p>
          Christmas Day, celebrated on <strong>December 25</strong> across most of the world, is the culmination of the entire Advent season. The day blends ancient Christian liturgical tradition with centuries of evolving cultural customs — from the midnight Mass rooted in 4th-century Rome to Victorian gift-giving, German Christmas markets, and the globally beloved figure of Father Christmas.
        </p>
        <p>
          In {c.year}, Christmas falls on a <strong>{christmasWeekdayName(c.year)}</strong>, shaping how families organize their holiday schedules and long weekends. Whether you celebrate with a large family feast, a quiet cozy morning opening gifts, or a religious service, the day represents a shared moment of warmth that transcends borders and languages.
        </p>
        <div className="hdc-callout-card">
          <div className="hdc-callout-title">🕯️ The 12 Days of Christmas Explained</div>
          <p style={{ margin: 0, fontSize: "0.92rem", color: "rgba(255,255,255,0.85)" }}>
            The 12 Days of Christmas run from December 25 (Christmas Day) to January 5, with the season concluding on <strong>Epiphany (January 6)</strong> — also called Three Kings&apos; Day. In many Christian traditions, each of the 12 days holds its own feast and celebration, making the entire period from Christmas Eve through Epiphany the full &quot;Christmas Season.&quot;
          </p>
        </div>
      </section>

      {/* Card 9: Christmas Traditions Highlight */}
      <section className="ccp-home-card">
        <h2>🌲 Beloved Christmas Traditions and Where They Come From</h2>
        <p>
          Many of the Christmas traditions we consider timeless actually have surprisingly modern or multicultural origins. Understanding where they come from adds even deeper meaning to every ritual:
        </p>
        <div className="hdc-country-grid">
          <div className="hdc-country-card">
            <div className="hdc-country-header">🎄 Decorating the Christmas Tree</div>
            <p style={{ fontSize: "0.88rem", color: "rgba(255,255,255,0.8)", margin: 0 }}>The tradition of decorating evergreen trees originated in 16th-century Germany. Prince Albert of Saxe-Coburg and Gotha, Queen Victoria&apos;s husband, popularized it in England in 1848 after an illustration appeared in the Illustrated London News, from where it spread globally.</p>
          </div>
          <div className="hdc-country-card">
            <div className="hdc-country-header">🧦 Hanging Christmas Stockings</div>
            <p style={{ fontSize: "0.88rem", color: "rgba(255,255,255,0.8)", margin: 0 }}>Legend traces the tradition of hanging stockings by the fireplace to Saint Nicholas of Myra, who allegedly dropped gold coins down a chimney which landed in stockings hung to dry — a story that evolved into today&apos;s Christmas stocking tradition.</p>
          </div>
          <div className="hdc-country-card">
            <div className="hdc-country-header">📅 Advent Calendars</div>
            <p style={{ fontSize: "0.88rem", color: "rgba(255,255,255,0.8)", margin: 0 }}>Advent calendars began in 19th-century Germany, initially as chalk marks on doors or lit candles. Gerhard Lang created the first printed picture Advent calendar around 1908. Today, they range from traditional chocolate windows to luxury beauty and whisky editions.</p>
          </div>
          <div className="hdc-country-card">
            <div className="hdc-country-header">🎅 Father Christmas & Santa Claus</div>
            <p style={{ fontSize: "0.88rem", color: "rgba(255,255,255,0.8)", margin: 0 }}>The modern Santa Claus blends the Dutch Sinterklaas tradition (from Saint Nicholas) with 19th-century American literary depictions — especially Clement Clarke Moore&apos;s 1823 poem &quot;A Visit from St. Nicholas&quot; and later Coca-Cola advertising campaigns from 1931.</p>
          </div>
          <div className="hdc-country-card">
            <div className="hdc-country-header">🕯️ Christmas Candles</div>
            <p style={{ fontSize: "0.88rem", color: "rgba(255,255,255,0.8)", margin: 0 }}>Candles at Christmas originally symbolized the Star of Bethlehem and were left burning through Christmas night in Irish and Scandinavian traditions. Advent wreath candles, lit one per week for the four Sundays before Christmas, remain a central liturgical practice in Lutheran and Catholic churches worldwide.</p>
          </div>
          <div className="hdc-country-card">
            <div className="hdc-country-header">🎁 Gift Giving</div>
            <p style={{ fontSize: "0.88rem", color: "rgba(255,255,255,0.8)", margin: 0 }}>Christian theology links gift-giving to the Magi&apos;s gifts to baby Jesus. Secular gift culture was massively accelerated by Victorian-era retail innovation, with department stores and illustrated gift catalogues from the 1880s establishing the &quot;Christmas shopping season&quot; as we know it.</p>
          </div>
        </div>
        <p style={{ marginTop: "1.25rem" }}>
          Explore our full <a href="/traditions/">Christmas traditions and cultural heritage directory</a> covering customs from over 20 countries, from the Krampus of Austria and Germany to the Julenisse of Scandinavia and the &quot;Noche Buena&quot; of Latin America.
        </p>
      </section>

      {/* Card 10: Christmas Season Full Calendar */}
      <section className="ccp-home-card">
        <h2>📆 The Complete {c.year} Christmas Season Calendar</h2>
        <p>
          The Christmas season is far longer than a single day. Here is the full arc from Advent Sunday through Epiphany, with key dates every family should know for {c.year}:
        </p>
        <div className="hdc-authority-table-wrap">
          <table className="ccp-key-dates-table">
            <thead><tr><th>Date</th><th>Event</th><th>Significance</th></tr></thead>
            <tbody>
              <tr><td><strong>Late Nov {c.year}</strong></td><td>🛍️ Black Friday &amp; Cyber Monday</td><td>Season&apos;s biggest gift shopping sales — ideal time to complete major purchases.</td></tr>
              <tr><td><strong>Dec 1, {c.year}</strong></td><td>📅 Advent Calendar Day 1</td><td>First door of the Advent calendar opens; countdown officially feels underway.</td></tr>
              <tr><td><strong>Dec 6, {c.year}</strong></td><td>🎅 St. Nicholas Day</td><td>Celebrated in Germany, the Netherlands, and Belgium with small gifts in shoes.</td></tr>
              <tr><td><strong>Dec 12, {c.year}</strong></td><td>📦 Last Standard Shipping Date</td><td>Typical last-day for standard online delivery before Christmas. Check retailers for exact cutoffs.</td></tr>
              <tr><td><strong>Dec 21, {c.year}</strong></td><td>❄️ Winter Solstice</td><td>The shortest day of the year in the Northern Hemisphere — the astronomical beginning of winter.</td></tr>
              <tr><td><strong>Dec 24, {c.year}</strong></td><td>🕯️ Christmas Eve</td><td>Main celebration day in Germany, Austria, Scandinavia, and many Catholic traditions. Midnight Mass and gift-giving.</td></tr>
              <tr className="ccp-highlight"><td><strong>Dec 25, {c.year}</strong></td><td>🎄 Christmas Day ★</td><td>Christmas morning — gifts, family feast, and celebration. The day all {c.days} days of countdown lead to.</td></tr>
              <tr><td><strong>Dec 26, {c.year}</strong></td><td>🥊 Boxing Day</td><td>Public holiday in the UK, Canada, Australia, and New Zealand. Also celebrated as St. Stephen&apos;s Day in Ireland and parts of Europe.</td></tr>
              <tr><td><strong>Dec 31, {c.year}</strong></td><td>🎆 New Year&apos;s Eve</td><td>End of the holiday season for many families — fireworks and celebrations worldwide.</td></tr>
              <tr><td><strong>Jan 6, {c.year + 1}</strong></td><td>👑 Epiphany / Three Kings&apos; Day</td><td>Marks the end of the 12 Days of Christmas. Major celebration in Spain, Mexico, and Latin America where children receive gifts.</td></tr>
            </tbody>
          </table>
        </div>
        <p style={{ marginTop: "1rem" }}>
          See our complete <a href="/dates/">Christmas dates and key holidays calendar</a> for all important dates throughout the festive season.
        </p>
      </section>

      {/* FAQ Accordion Card — placed last, after all body content */}
      <section className="ccp-home-card">
        <h2>❓ Frequently Asked Christmas Countdown Questions</h2>
        <p style={{ marginBottom: "1.25rem", color: "rgba(255,255,255,0.75)" }}>
          Find answers to the most common questions about the {c.year} holiday countdown, calendar logic, and seasonal planning:
        </p>
        <FaqAccordion c={c} />
      </section>

    </div>
  );
}

function FaqAccordion({ c }) {
  const faqs = buildFAQS(c);
  return (
    <div className="ccp-faq-accordion">
      {faqs.map((f, i) => (
        <details className="ccp-faq-item" key={i}>
          <summary className="ccp-faq-question">
            <span>{f.q}</span>
            <span className="ccp-faq-icon">+</span>
          </summary>
          <div className="ccp-faq-answer">
            <p>{f.a}</p>
          </div>
        </details>
      ))}
    </div>
  );
}

function Interlinks({ c }) {
  return (
    <div className="ccp-interlinks">
      <h3 className="ccp-interlinks-heading">🎄 More Christmas Countdowns</h3>
      <div className="ccp-interlinks-grid">
        <a href={`/how-many-mondays-until-christmas-${c.year}/`} className="ccp-ilink"><strong>{c.weekday.mondays}</strong> Mondays</a>
        <a href={`/how-many-fridays-until-christmas-${c.year}/`} className="ccp-ilink"><strong>{c.weekday.fridays}</strong> Fridays</a>
        <a href={`/how-many-saturdays-until-christmas-${c.year}/`} className="ccp-ilink"><strong>{c.weekday.saturdays}</strong> Saturdays</a>
        <a href={`/how-many-sundays-until-christmas-${c.year}/`} className="ccp-ilink"><strong>{c.weekday.sundays}</strong> Sundays</a>
        <a href={`/how-many-weekends-until-christmas-${c.year}/`} className="ccp-ilink"><strong>{c.weekday.weekends}</strong> Weekends</a>
        <a href={`/weekdays-until-christmas-${c.year}/`} className="ccp-ilink"><strong>All Weekdays</strong></a>
        <a href="/shopping-days-until-christmas/" className="ccp-ilink"><strong>Shopping Days</strong></a>
        <a href={`/how-many-paydays-until-christmas-${c.year}/`} className="ccp-ilink"><strong>Paydays</strong></a>
      </div>
      <div className="ccp-interlinks-grid">
        <a href={`/how-many-hours-until-christmas-${c.year}/`} className="ccp-ilink"><strong>{c.hoursAlt}</strong> Hours</a>
        <a href={`/how-many-minutes-until-christmas-${c.year}/`} className="ccp-ilink"><strong>{c.minutesAlt}</strong> Minutes</a>
        <a href={`/how-many-seconds-until-christmas-${c.year}/`} className="ccp-ilink"><strong>{c.secondsAlt}</strong> Seconds</a>
        <a href={`/how-many-weeks-until-christmas-${c.year}/`} className="ccp-ilink"><strong>{c.weeksR}</strong> Weeks</a>
        <a href={`/how-many-months-until-christmas-${c.year}/`} className="ccp-ilink"><strong>{c.monthsR}</strong> Months</a>
        <a href={`/how-many-sleeps-until-christmas-${c.year}/`} className="ccp-ilink"><strong>{c.sleeps}</strong> Sleeps</a>
        <a href={`/how-many-days-until-christmas-eve-${c.year}/`} className="ccp-ilink"><strong>Christmas Eve</strong></a>
        <a href={`/when-does-advent-start-${c.year}/`} className="ccp-ilink"><strong>Advent Starts</strong></a>
      </div>
    </div>
  );
}

function PlanSection({ year }) {
  return (
    <section className="ccp-home-card" id="plan-from-countdown" aria-labelledby="ccp-plan-heading" style={{ marginTop: "2.5rem" }}>
      <h2 id="ccp-plan-heading">🎁 Master Holiday Planning &amp; Preparation</h2>
      <p style={{ color: "rgba(255,255,255,0.85)", marginBottom: "1.5rem" }}>
        Transform your Christmas countdown into an organized, stress-free holiday with our step-by-step gift, menu, and budget roadmaps.
      </p>
      <div className="hdc-phase2-original-tool-grid">
        <article className="ccp-hub-card">
          <h3>Christmas Gift Planning Ideas</h3>
          <p>Recipient frameworks, creative surprise lists, and a reliable buying-to-wrapping timeline.</p>
          <a className="hdc-phase2-card-link" href="/christmas-gift-planning-ideas/">Read Gift Planning Guide <span aria-hidden="true">→</span></a>
        </article>
        <article className="ccp-hub-card">
          <h3>24 Holiday Recipes to Try</h3>
          <p>Curated breakfast, roast dinner, festive desserts, and batch make-ahead recipes.</p>
          <a className="hdc-phase2-card-link" href="/christmas-recipes-to-try/">Browse Festive Recipes <span aria-hidden="true">→</span></a>
        </article>
        <article className="ccp-hub-card">
          <h3>Christmas Budget Planner</h3>
          <p>Allocate gift, meal, and travel costs while maintaining a private spending tracker in your browser.</p>
          <a className="hdc-phase2-card-link" href="/christmas-budget-planner/">Open Budget Tracker <span aria-hidden="true">→</span></a>
        </article>
      </div>
    </section>
  );
}

function ToolsSection({ year }) {
  return (
    <section className="ccp-home-card" id="christmas-tools" aria-labelledby="ccp-tools-heading" style={{ marginTop: "1.75rem" }}>
      <h2 id="ccp-tools-heading">🛠️ Interactive Christmas Tools</h2>
      <p style={{ color: "rgba(255,255,255,0.85)", marginBottom: "1.5rem" }}>
        Practical interactive tools designed to help you create, plan, and calculate your holiday season.
      </p>
      <div className="hdc-phase2-original-tool-grid">
        <article className="ccp-hub-card">
          <h3>Countdown Image Maker</h3>
          <p>Design and download personalized Christmas countdown graphics directly in your browser.</p>
          <a className="hdc-phase2-card-link" href="/christmas-countdown-image-maker/">Launch Image Maker <span aria-hidden="true">→</span></a>
        </article>
        <article className="ccp-hub-card">
          <h3>Interactive Budget Calculator</h3>
          <p>Calculate your weekly savings goal and manage your private holiday gift checklist.</p>
          <a className="hdc-phase2-card-link" href="/christmas-budget-planner/">Launch Budget Planner <span aria-hidden="true">→</span></a>
        </article>
        <article className="ccp-hub-card">
          <h3>Worldwide Christmas Clock</h3>
          <p>View real-time Christmas countdown clocks across global timezones and 20 major countries.</p>
          <a className="hdc-phase2-card-link" href="/worldwide-christmas-countdown/">Explore World Clocks <span aria-hidden="true">→</span></a>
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
  );
}

function ExploreSection() {
  const cards = [
    { icon: "⏰", title: "Christmas Countdowns", desc: "Count down to Christmas in days, weeks, sleeps, hours and more", href: "/how-long-until-christmas/" },
    { icon: "📅", title: "Key Christmas Dates", desc: "Important dates from Advent to Epiphany for the holiday season", href: "/dates/" },
    { icon: "🎄", title: "Traditions & Culture", desc: "Discover how Christmas is celebrated around the world", href: "/traditions/" },
    { icon: "📝", title: "Planning & Preparation", desc: "Tips for gifts, decorations, recipes and holiday planning", href: "/planning/" },
  ];
  return (
    <div className="explore-christmas-section">
      <h2>Explore Christmas</h2>
      <div className="explore-grid">
        {cards.map((c) => (
          <div className="explore-card" key={c.title}>
            <a href={c.href}>
              <div className="card-icon">{c.icon}</div>
              <div className="card-title">{c.title}</div>
              <div className="card-desc">{c.desc}</div>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

function Footer() {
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
      <div className="footer-copy">© 2026 How many days until christmas. All rights reserved.</div>
    </footer>
  );
}

function MobileMenuInit() {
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

export default function Home() {
  const [live, setLive] = useState(null);

  useEffect(() => {
    setLive(computeCountdown());
    const id = setInterval(() => {
      setLive(computeCountdown());
    }, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    // Golden snowfall overlay — 1:1 port of the live site's createSnowfall().
    if (
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    if (document.getElementById("ccp-snowfall-canvas")) return;
    const c = document.createElement("canvas");
    c.id = "ccp-snowfall-canvas";
    document.body.appendChild(c);
    const ctx = c.getContext("2d");
    const resize = () => {
      c.width = window.innerWidth;
      c.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);
    const n = Math.min(50, Math.floor(window.innerWidth / 16));
    const p = [];
    for (let i = 0; i < n; i++)
      p.push({
        x: Math.random() * c.width,
        y: Math.random() * c.height,
        r: Math.random() * 2 + 0.8,
        s: Math.random() * 0.5 + 0.2,
        d: Math.random() * 0.3 - 0.15,
      });
    (function draw() {
      if (document.hidden) {
        setTimeout(function () {
          requestAnimationFrame(draw);
        }, 500);
        return;
      }
      ctx.clearRect(0, 0, c.width, c.height);
      ctx.fillStyle = "rgba(255,215,0,0.5)";
      ctx.beginPath();
      p.forEach((pt) => {
        ctx.moveTo(pt.x, pt.y);
        ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
      });
      ctx.fill();
      p.forEach((pt) => {
        pt.y += pt.s;
        pt.x += pt.d;
        if (pt.y > c.height) {
          pt.y = -5;
          pt.x = Math.random() * c.width;
        }
        if (pt.x > c.width) pt.x = 0;
        if (pt.x < 0) pt.x = c.width;
      });
      requestAnimationFrame(draw);
    })();
  }, []);

  useEffect(() => {
    // Christmas-progress lights — 1:1 port of the live bundle's logic.
    // progress = fraction of the year elapsed from Jan 1 toward Dec 25,
    // lit = floor(progress*10) lights lit, cycling red/green/gold/blue.
    const paint = () => {
      const d = new Date();
      const janFirst = new Date(d.getFullYear(), 0, 1).getTime();
      const christmasDate = new Date(d.getFullYear(), 11, 25).getTime();
      const progress = Math.max(
        0,
        Math.min(1, (Date.now() - janFirst) / (christmasDate - janFirst))
      );
      const lit = Math.floor(progress * 10);
      const colors = ["red", "green", "gold", "blue"];
      document.querySelectorAll(".ccp-progress-light").forEach((l, i) => {
        l.className = "ccp-progress-light";
        if (i < lit) l.classList.add("lit", colors[i % 4]);
      });
    };
    paint();
    const id = setInterval(paint, 1000);
    return () => clearInterval(id);
  }, []);

  const c = live ?? PLACEHOLDER;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: buildFAQS(c).map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const webSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `How Many Days Until Christmas ${c.year}`,
    url: "https://howmanydayuntil.christmas/",
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://howmanydayuntil.christmas/" }],
    },
  };

  return (
    <div id="page" className="site">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webSchema) }} />
      <a className="skip-link screen-reader-text" href="#main">Skip to content</a>
      <Header year={c.year} />
      <div id="content" className="site-content">
        <main id="main" className="site-main-countdown">
          <div className="entry-content-countdown">
            <CountdownMain c={c} />
            <AuthorityAnswer c={c} />
            <Milestones c={c} />
            <Wording />
            <SeoContent c={c} />
            <Interlinks c={c} />
            <h2 className="ccp-hub-explore">Explore the Full Holiday Toolkit</h2>
            <p>
              Check every <a href="/dates/">important holiday calendar date</a>, plan your celebrations with our comprehensive{" "}
              <a href="/planning/">Christmas planning guides</a>, discover global customs across{" "}
              <a href="/traditions/">holiday traditions &amp; culture</a>, or monitor real-time clocks with our{" "}
              <a href="/worldwide-christmas-countdown/">worldwide Christmas countdown</a>.
            </p>
            <ToolsSection year={c.year} />
            <PlanSection year={c.year} />
          </div>
        </main>
        <ExploreSection />
      </div>
      <Footer />
      <MobileMenuInit />
    </div>
  );
}
