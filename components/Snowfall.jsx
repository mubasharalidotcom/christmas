"use client";

import { useEffect } from "react";

/**
 * Golden snowfall overlay (shared brand element).
 * Respects prefers-reduced-motion and pauses while the tab is hidden.
 * The canvas is pointer-events: none (see base.css), so it never blocks UI.
 */
export default function Snowfall() {
  useEffect(() => {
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

    let animId;
    (function draw() {
      if (document.hidden) {
        setTimeout(function () {
          animId = requestAnimationFrame(draw);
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
      animId = requestAnimationFrame(draw);
    })();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return null;
}
