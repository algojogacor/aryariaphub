"use client";

import { useEffect, useRef } from "react";
import { ArrowUp } from "lucide-react";

interface BackToTopProps {
  ariaLabel: string;
  /** short label for the progress ring's tooltip / a11y hint (e.g. "12%") */
  progressAria?: (percent: number) => string;
}

/* Ring geometry — must match the SVG markup below. */
const RING_RADIUS = 18;
const RING_STROKE = 2;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

/**
 * Floating back-to-top control. Appears only after the visitor has
 * scrolled past the hero (tracked with an IntersectionObserver on a
 * sentinel, no scroll handler), hides again at the top, and never
 * shows up in print. Class toggles only: no React state, so language
 * switches never reset it.
 *
 * On click it scrolls up and moves focus to the page wordmark (h1),
 * so keyboard users are not left focused on a button that is about
 * to disappear.
 *
 * Around the arrow sits a thin SVG progress ring that fills with the
 * brand terracotta as the visitor moves down the page. The ring is
 * updated by a single rAF-throttled scroll listener (added only when
 * the button is in the DOM). Under reduced motion the value still
 * updates (instantly), so the ring is informative even without
 * animation; the dash transition is gated to no-preference.
 */
export function BackToTop({ ariaLabel, progressAria }: BackToTopProps) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const sentinelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const btn = btnRef.current;
    const ring = ringRef.current;
    const sentinel = sentinelRef.current;
    if (!btn || !sentinel) return;

    /* Sentinel sits ~80% of the viewport down the document. The moment
       it scrolls out of view, the hero is behind us: show the button. */
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        btn.classList.add("invisible", "opacity-0");
        btn.classList.remove("visible", "opacity-100");
      } else {
        btn.classList.remove("invisible", "opacity-0");
        btn.classList.add("visible", "opacity-100");
      }
    });

    observer.observe(sentinel);

    /* Single rAF-throttled scroll listener drives the ring. We read
       scrollY + boundingRect lazily, so this stays cheap even on long
       pages. */
    let ticking = false;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const updateRing = () => {
      ticking = false;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const raw = max > 0 ? window.scrollY / max : 0;
      const pct = Math.max(0, Math.min(1, raw));
      if (ring) {
        ring.style.strokeDashoffset = String(
          RING_CIRCUMFERENCE * (1 - pct)
        );
      }
      if (labelRef.current && progressAria) {
        labelRef.current.textContent = progressAria(Math.round(pct * 100));
      }
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      if (reducedMotion) {
        updateRing();
      } else {
        window.requestAnimationFrame(updateRing);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    updateRing();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [progressAria]);

  function handleClick() {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });

    /* Move focus to the wordmark so keyboard and screen-reader users
       land somewhere meaningful instead of a vanishing button. */
    window.setTimeout(() => {
      document.getElementById("hero-heading")?.focus?.({ preventScroll: true });
    }, reducedMotion ? 0 : 450);
  }

  return (
    <>
      <span
        ref={sentinelRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-[80vh] left-0 h-px w-px"
      />
      <button
        ref={btnRef}
        type="button"
        onClick={handleClick}
        aria-label={ariaLabel}
        title={ariaLabel}
        className="invisible opacity-0 fixed right-6 bottom-6 z-[45] hidden h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-ink/10 bg-base text-ink/60 shadow-[0_6px_20px_-8px_rgb(26_26_26/0.35)] transition-[opacity,visibility,transform,border-color,color] duration-300 hover:border-action/40 hover:text-action focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action active:scale-95 sm:flex"
      >
        {/* SVG sits behind the arrow; track + progress ring. */}
        <svg
          aria-hidden="true"
          viewBox="0 0 44 44"
          className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
        >
          <circle
            cx="22"
            cy="22"
            r={RING_RADIUS}
            fill="none"
            stroke="currentColor"
            strokeWidth={RING_STROKE}
            className="text-ink/10"
          />
          <circle
            ref={ringRef}
            cx="22"
            cy="22"
            r={RING_RADIUS}
            fill="none"
            stroke="var(--color-action)"
            strokeWidth={RING_STROKE}
            strokeLinecap="round"
            strokeDasharray={RING_CIRCUMFERENCE}
            strokeDashoffset={RING_CIRCUMFERENCE}
            className="hub-btt-ring"
          />
        </svg>
        <ArrowUp
          size={18}
          strokeWidth={2}
          aria-hidden="true"
          className="relative"
        />
        {/* Screen-reader live value for the ring, if a label was passed. */}
        {progressAria && (
          <span ref={labelRef} className="sr-only" aria-live="off" />
        )}
      </button>
    </>
  );
}
