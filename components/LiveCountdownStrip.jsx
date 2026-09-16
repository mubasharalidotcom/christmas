"use client";

/* ============================================================
   🎄 LIVE COUNTDOWN STRIP — site-wide "departure board"
   Fixed top strip showing the live countdown on EVERY page.
   Server renders accurate initial values (no CLS, no blank
   flash); the client re-computes in the visitor's own timezone
   on mount and ticks every second. Numeric cells carry
   suppressHydrationWarning because server TZ and visitor TZ
   can legitimately differ for the very first paint.
   ============================================================ */
import { useEffect, useState } from "react";

const DAY_MS = 86400000;
const HOUR_MS = 3600000;
const MIN_MS = 60000;

function localCountdown() {
  const now = new Date();
  const y = now.getFullYear();
  const isChristmasDay = now.getMonth() === 11 && now.getDate() === 25;
  const isPast = now.getMonth() === 11 && now.getDate() > 25;
  const targetYear = y + (isPast ? 1 : 0);

  // Calendar-date diff (matches lib/countdown.js methodology)
  const calendarToday = Date.UTC(y, now.getMonth(), now.getDate());
  const calendarTarget = Date.UTC(targetYear, 11, 25);
  const days = Math.max(0, Math.round((calendarTarget - calendarToday) / DAY_MS));

  // Real-time remainder to local midnight of Dec 25
  const target = new Date(targetYear, 11, 25, 0, 0, 0);
  const rem = Math.max(0, target.getTime() - now.getTime());

  return {
    days,
    hours: Math.floor((rem % DAY_MS) / HOUR_MS),
    minutes: Math.floor((rem % HOUR_MS) / MIN_MS),
    seconds: Math.floor((rem % MIN_MS) / 1000),
    year: targetYear,
    isChristmasDay,
  };
}

const pad = (n) => String(n).padStart(2, "0");

export default function LiveCountdownStrip({ initial }) {
  const [t, setT] = useState(initial);

  useEffect(() => {
    // Immediately sync to the visitor's own timezone, then tick.
    setT(localCountdown());
    const id = setInterval(() => setT(localCountdown()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="ccp-live-strip" role="status" aria-label="Live Christmas countdown">
      <span className="ccp-live-route">
        <span className="ccp-live-dot" aria-hidden="true" />
        CHRISTMAS&nbsp;<span className="ccp-live-year">{t.year}</span>
      </span>
      <span className="ccp-live-sep" aria-hidden="true">
        ·
      </span>
      {t.isChristmasDay ? (
        <span className="ccp-live-days">
          🎄 <b>MERRY CHRISTMAS</b>
        </span>
      ) : (
        <span className="ccp-live-days" suppressHydrationWarning>
          T−<b>{t.days}</b>&nbsp;DAYS
        </span>
      )}
      <span className="ccp-live-sep" aria-hidden="true">
        ·
      </span>
      <span className="ccp-live-clock" suppressHydrationWarning>
        <b>{pad(t.hours)}</b>:<b>{pad(t.minutes)}</b>:<b>{pad(t.seconds)}</b>
      </span>
    </div>
  );
}
