"use client";

import { useEffect, useRef } from "react";
import { ArrowUp } from "lucide-react";

interface BackToTopProps {
  ariaLabel: string;
}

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
 */
export function BackToTop({ ariaLabel }: BackToTopProps) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const sentinelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const btn = btnRef.current;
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
    return () => observer.disconnect();
  }, []);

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
        className="invisible opacity-0 fixed right-5 bottom-5 z-[45] flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-ink/10 bg-base text-ink/60 shadow-[0_6px_20px_-8px_rgb(26_26_26/0.35)] transition-[opacity,visibility,transform,border-color,color] duration-300 hover:border-action/40 hover:text-action focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action active:scale-95 sm:right-6 sm:bottom-6"
      >
        <ArrowUp size={18} strokeWidth={2} aria-hidden="true" />
      </button>
    </>
  );
}
