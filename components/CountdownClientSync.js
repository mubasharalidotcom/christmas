"use client";

import { useEffect } from "react";
import { computeCountdown, twoDigits } from "@/lib/countdown";

export default function CountdownClientSync() {
  useEffect(() => {
    // 1. Check if on a content/tool page with a focus card
    const card = document.querySelector(".ccp-focus-card");
    if (!card) return;

    // 2. Inject 4-box live timer if not already present
    let timerWrap = card.querySelector(".ccp-timer");
    if (!timerWrap) {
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
      tzPill.style.cssText = "display: inline-flex; align-items: center; justify-content: center; gap: 0.45rem; padding: 0.35rem 0.95rem; border-radius: 50px; background: rgba(16, 185, 129, 0.12); border: 1px solid rgba(16, 185, 129, 0.3); color: #34d399; font-size: 0.8rem; font-weight: 700; margin: 0.85rem auto 0; text-align: center;";
      card.appendChild(tzPill);
    }

    const daysEl = timerWrap.querySelector(".ccp-val-days");
    const hoursEl = timerWrap.querySelector(".ccp-val-hours");
    const minsEl = timerWrap.querySelector(".ccp-val-minutes");
    const secsEl = timerWrap.querySelector(".ccp-val-seconds");

    const focusNum = card.querySelector(".ccp-focus-number");
    const miniSpan = card.querySelector(".ccp-mini-unit span");
    const path = window.location.pathname.toLowerCase();

    // 3. Ticking loop (every 1 second)
    const tick = () => {
      const cd = computeCountdown();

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
        } else if (path.includes("friday")) {
          focusNum.textContent = String(cd.weekday.fridays);
        } else if (path.includes("monday")) {
          focusNum.textContent = String(cd.weekday.mondays);
        } else if (path.includes("saturday")) {
          focusNum.textContent = String(cd.weekday.saturdays);
        } else if (path.includes("sunday")) {
          focusNum.textContent = String(cd.weekday.sundays);
        } else if (path.includes("weekend")) {
          focusNum.textContent = String(cd.weekday.weekends);
        } else if (path.includes("shopping")) {
          focusNum.textContent = String(cd.days);
        }
      }

      if (miniSpan && focusNum) {
        if (path.includes("second") || path.includes("hour") || path.includes("friday") || path.includes("week") || path.includes("sleep")) {
          miniSpan.textContent = focusNum.textContent;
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
