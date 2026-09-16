"use client";

import { useEffect } from "react";
import { computeCountdown, twoDigits } from "@/lib/countdown";

export default function CountdownClientSync() {
  useEffect(() => {
    // 1. Check if on a content/tool page with a focus card
    const card = document.querySelector(".ccp-focus-card");
    if (!card) return;

    const path = window.location.pathname.toLowerCase();
    // Page-type guards: the New Years page counts to Jan 1 (NOT Christmas),
    // and the evergreen weeks-in-a-year page must never have its hero "52"
    // overwritten by the weeks-until-Christmas value.
    // NOTE: declared here (before the injection block) — the block below
    // references isWeeksInYear, so these MUST be initialized first.
    const isNewYears = path.includes("new-years");
    const isWeeksInYear = path.includes("weeks-in-a-year");

    // 2. Inject 4-box live timer if not already present.
    //    Skipped on the evergreen weeks-in-a-year reference page (no
    //    Christmas countdown belongs inside its hero card).
    let timerWrap = card.querySelector(".ccp-timer");
    if (!timerWrap && !isWeeksInYear) {
      timerWrap = document.createElement("div");
      timerWrap.className = "ccp-timer";
      timerWrap.style.cssText = "margin: 1.25rem auto 0.75rem; max-width: 480px;";
      timerWrap.innerHTML = `
        <div class="ccp-timer-unit">
          <div><span class="ccp-val-days">00</span></div>
          <label>Days</label>
        </div>
        <div class="ccp-timer-unit">
          <div><span class="ccp-val-hours">00</span></div>
          <label>Hours</label>
        </div>
        <div class="ccp-timer-unit">
          <div><span class="ccp-val-minutes">00</span></div>
          <label>Minutes</label>
        </div>
        <div class="ccp-timer-unit">
          <div><span class="ccp-val-seconds">00</span></div>
          <label>Seconds</label>
        </div>
      `;

      // Insert before mini-timer or append to card
      const mini = card.querySelector(".ccp-mini-timer");
      if (mini) {
        card.insertBefore(timerWrap, mini);
      } else {
        card.appendChild(timerWrap);
      }
    }

    let tzPill = card.querySelector(".ccp-tz-pill");
    if (!tzPill) {
      tzPill = document.createElement("div");
      tzPill.className = "ccp-tz-pill";
      card.appendChild(tzPill);
    }

    // timerWrap stays null on pages where injection is skipped (e.g. the
    // evergreen weeks-in-a-year reference page) — guard every access.
    const daysEl = timerWrap ? timerWrap.querySelector(".ccp-val-days") : null;
    const hoursEl = timerWrap ? timerWrap.querySelector(".ccp-val-hours") : null;
    const minsEl = timerWrap ? timerWrap.querySelector(".ccp-val-minutes") : null;
    const secsEl = timerWrap ? timerWrap.querySelector(".ccp-val-seconds") : null;

    const focusNum = card.querySelector(".ccp-focus-number");
    const miniSpan = card.querySelector(".ccp-mini-unit span");

    // Client-side New Year countdown — mirrors computeCountdown()'s exact
    // convention (calendar-date `days`, remainder h/m/s to target midnight)
    // in the VISITOR's local timezone, same as the Christmas timers.
    const DAY_MS = 86400000, HOUR_MS = 3600000, MIN_MS = 60000;
    const nyTargetInfo = () => {
      const now = new Date();
      const y = now.getFullYear(), mo = now.getMonth(), d = now.getDate();
      const isNewYearsDay = mo === 0 && d === 1;
      const nyYear = isNewYearsDay ? y : y + 1;
      const calendarToday = new Date(y, mo, d).getTime();
      const calendarTarget = new Date(nyYear, 0, 1).getTime();
      const days = isNewYearsDay ? 0 : Math.max(0, Math.round((calendarTarget - calendarToday) / DAY_MS));
      const remaining = Math.max(0, calendarTarget - now.getTime());
      return {
        nyYear,
        days,
        hours: Math.floor((remaining % DAY_MS) / HOUR_MS),
        minutes: Math.floor((remaining % HOUR_MS) / MIN_MS),
        seconds: Math.floor((remaining % MIN_MS) / 1000),
        weeks: Math.floor(days / 7),
        totalHours: (days * 24).toLocaleString("en-US"),
      };
    };

    // ISO week helpers for the weeks-in-a-year live mini-units.
    const isoWeekOf = (dt) => {
      const dd = new Date(Date.UTC(dt.getUTCFullYear(), dt.getUTCMonth(), dt.getUTCDate()));
      dd.setUTCDate(dd.getUTCDate() + 4 - (dd.getUTCDay() || 7));
      const yearStart = new Date(Date.UTC(dd.getUTCFullYear(), 0, 1));
      return { week: Math.ceil(((dd - yearStart) / 86400000 + 1) / 7), isoYear: dd.getUTCFullYear() };
    };
    const isoWeeksInYear = (yy) => {
      const dow = new Date(Date.UTC(yy, 0, 1)).getUTCDay();
      const leap = (yy % 4 === 0 && yy % 100 !== 0) || yy % 400 === 0;
      return dow === 4 || (leap && dow === 3) ? 53 : 52;
    };

    // 3. Ticking loop (every 1 second)
    const tick = () => {
      const cd = computeCountdown();

      // New Years page: every live surface counts to Jan 1, not Christmas.
      if (isNewYears) {
        const ny = nyTargetInfo();
        if (tzPill && cd.tzInfo && !tzPill.hasAttribute("data-rendered")) {
          tzPill.setAttribute("data-rendered", "true");
          tzPill.innerHTML = `<span>${cd.tzInfo.flag || "📍"}</span> <span>Detected Timezone: <strong>${cd.tzInfo.country} (${cd.tzInfo.code})</strong></span>`;
        }
        if (daysEl) daysEl.textContent = twoDigits(ny.days);
        if (hoursEl) hoursEl.textContent = twoDigits(ny.hours);
        if (minsEl) minsEl.textContent = twoDigits(ny.minutes);
        if (secsEl) secsEl.textContent = twoDigits(ny.seconds);
        if (focusNum) focusNum.textContent = String(ny.days);
        const miniSpans = card.querySelectorAll(".ccp-mini-unit span");
        if (miniSpans[0]) miniSpans[0].textContent = String(ny.weeks);
        if (miniSpans[1]) miniSpans[1].textContent = ny.totalHours;
        return;
      }

      // Weeks-in-a-year page: hero "52" is the evergreen answer — never touch
      // it. Only the two mini-units go live (current ISO week / weeks left),
      // anchored to America/New_York to match the server-rendered tokens.
      if (isWeeksInYear) {
        const aParts = new Intl.DateTimeFormat("en-US", {
          timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit",
        }).formatToParts(new Date());
        const ag = (t) => Number(aParts.find((p) => p.type === t).value);
        const anchorDate = new Date(Date.UTC(ag("year"), ag("month") - 1, ag("day")));
        const { week, isoYear } = isoWeekOf(anchorDate);
        const calYear = ag("year");
        // Late-December edge: ISO week 1 can belong to the NEXT ISO year.
        const weeksLeft = isoYear !== calYear ? 0 : Math.max(0, isoWeeksInYear(calYear) - week);
        const miniSpans = card.querySelectorAll(".ccp-mini-unit span");
        if (miniSpans[0]) miniSpans[0].textContent = String(week);
        if (miniSpans[1]) miniSpans[1].textContent = String(weeksLeft);
        return;
      }

      if (tzPill && cd.tzInfo && !tzPill.hasAttribute("data-rendered")) {
        tzPill.setAttribute("data-rendered", "true");
        tzPill.innerHTML = `<span>${cd.tzInfo.flag || "📍"}</span> <span>Detected Timezone: <strong>${cd.tzInfo.country} (${cd.tzInfo.code})</strong></span>`;
      }

      if (daysEl) daysEl.textContent = twoDigits(cd.days);
      if (hoursEl) hoursEl.textContent = twoDigits(cd.hours);
      if (minsEl) minsEl.textContent = twoDigits(cd.minutes);
      if (secsEl) secsEl.textContent = twoDigits(cd.seconds);

      // Target unit sync
      if (focusNum) {
        if (path.includes("second")) {
          focusNum.textContent = cd.secondsAlt;
        } else if (path.includes("minute")) {
          focusNum.textContent = cd.minutesAlt;
        } else if (path.includes("hour")) {
          focusNum.textContent = cd.hoursAlt;
        } else if (path.includes("sleep")) {
          focusNum.textContent = String(cd.sleeps);
        } else if (path.includes("week-") || path.includes("weeks")) {
          focusNum.textContent = String(cd.weeksR);
        } else if (path.includes("month")) {
          focusNum.textContent = String(cd.monthsR);
        } else if (path.includes("fridays-until")) {
          focusNum.textContent = String(cd.weekday.fridays);
        } else if (path.includes("mondays-until")) {
          focusNum.textContent = String(cd.weekday.mondays);
        } else if (path.includes("tuesdays-until")) {
          focusNum.textContent = String(cd.weekday.tuesdays);
        } else if (path.includes("wednesdays-until")) {
          focusNum.textContent = String(cd.weekday.wednesdays);
        } else if (path.includes("thursdays-until")) {
          focusNum.textContent = String(cd.weekday.thursdays);
        } else if (path.includes("saturdays-until")) {
          focusNum.textContent = String(cd.weekday.saturdays);
        } else if (path.includes("sundays-until")) {
          focusNum.textContent = String(cd.weekday.sundays);
        } else if (path.includes("weekends-until")) {
          focusNum.textContent = String(cd.weekday.weekends);
        } else if (path.includes("shopping-days")) {
          // Server semantics: {{DAYS_MINUS_1}} — counts through Christmas Eve.
          focusNum.textContent = String(Math.max(0, cd.days - 1));
        } else if (path.includes("shopping")) {
          focusNum.textContent = String(cd.days);
        }
      }

      // Mini-unit sync — each page's mini-unit carries its OWN metric; it is
      // NOT a copy of the hero number (weeks page shows days, weekdays page
      // shows Fridays, shopping-days shows weekend sprints, etc.).
      if (miniSpan) {
        if (path.includes("weeks-until")) {
          miniSpan.textContent = String(cd.days); // "Total Days Left"
        } else if (path.includes("weekdays-until")) {
          miniSpan.textContent = String(cd.weekday.fridays); // "Fridays Remaining"
        } else if (path.includes("shopping-days")) {
          miniSpan.textContent = String(cd.weekday.weekends); // "Weekend Shopping Sprints"
        } else if (path.includes("sleep")) {
          miniSpan.textContent = String(cd.sleeps); // "Bedtimes Remaining"
        } else if (path.includes("weekends-until")) {
          miniSpan.textContent = String(cd.weekday.weekends);
        } else if (path.includes("mondays-until")) {
          miniSpan.textContent = String(cd.weekday.mondays);
        } else if (path.includes("tuesdays-until")) {
          miniSpan.textContent = String(cd.weekday.tuesdays);
        } else if (path.includes("wednesdays-until")) {
          miniSpan.textContent = String(cd.weekday.wednesdays);
        } else if (path.includes("thursdays-until")) {
          miniSpan.textContent = String(cd.weekday.thursdays);
        } else if (path.includes("fridays-until")) {
          miniSpan.textContent = String(cd.weekday.fridays);
        } else if (path.includes("saturdays-until")) {
          miniSpan.textContent = String(cd.weekday.saturdays);
        } else if (path.includes("sundays-until")) {
          miniSpan.textContent = String(cd.weekday.sundays);
        }
      }
    };

    tick();
    const timerId = setInterval(tick, 1000);

    // 4. Golden snowfall overlay on inner countdown pages
    if (
      !window.matchMedia ||
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      if (!document.getElementById("ccp-snowfall-canvas")) {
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
        const n = Math.min(40, Math.floor(window.innerWidth / 20));
        const p = [];
        for (let i = 0; i < n; i++)
          p.push({
            x: Math.random() * c.width,
            y: Math.random() * c.height,
            r: Math.random() * 2 + 0.8,
            s: Math.random() * 0.5 + 0.2,
            d: Math.random() * 0.3 - 0.15,
          });
        let animId;
        function draw() {
          if (document.hidden) {
            setTimeout(() => {
              animId = requestAnimationFrame(draw);
            }, 500);
            return;
          }
          ctx.clearRect(0, 0, c.width, c.height);
          ctx.fillStyle = "rgba(255,215,0,0.45)";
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
          animId = requestAnimationFrame(draw);
        }
        draw();
      }
    }

    return () => {
      clearInterval(timerId);
    };
  }, []);

  return null;
}
