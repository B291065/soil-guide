"use client";

import { useEffect } from "react";

const HEADER_OFFSET = 72;

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function SmoothAnchor() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const glideTo = (targetY: number) => {
      cancelAnimationFrame(frame);
      const root = document.documentElement;
      const previousBehavior = root.style.scrollBehavior;
      root.style.scrollBehavior = "auto";
      const finish = () => {
        root.style.scrollBehavior = previousBehavior;
      };

      const startY = window.scrollY;
      const distance = targetY - startY;

      if (reduceMotion.matches || Math.abs(distance) < 4) {
        window.scrollTo(0, targetY);
        finish();
        return;
      }

      const duration = Math.min(1200, Math.max(500, Math.abs(distance) * 0.55));
      const startTime = performance.now();

      const step = (now: number) => {
        const progress = Math.min(1, (now - startTime) / duration);
        window.scrollTo(0, startY + distance * easeInOutCubic(progress));
        if (progress < 1) {
          frame = requestAnimationFrame(step);
        } else {
          finish();
        }
      };

      frame = requestAnimationFrame(step);
    };

    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const element = event.target as HTMLElement | null;
      const link = element?.closest?.('a[href^="#"]') as
        | HTMLAnchorElement
        | null;
      if (!link) return;

      const id = link.getAttribute("href")?.slice(1);
      if (!id) return;

      const section = document.getElementById(id);
      if (!section) return;

      event.preventDefault();
      const top =
        section.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
      glideTo(Math.max(0, top));
      history.replaceState(null, "", `#${id}`);
    };

    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
