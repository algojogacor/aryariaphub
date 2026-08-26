"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** transition delay in ms, applied only in the IntersectionObserver fallback */
  delay?: number;
}

/**
 * Scroll reveal wrapper.
 *
 * The server renders children with `.scroll-reveal-fallback` (hidden).
 * After mount, exactly one of three things happens:
 *
 * 1. Reduced motion preferred: CSS (and a class toggle) shows content at once.
 * 2. Scroll-driven animations supported: the class swaps to `.scroll-reveal`,
 *    a pure CSS `animation-timeline: view()` reveal. No per-frame JS.
 * 3. Otherwise: an IntersectionObserver adds `.is-visible` once, and the
 *    CSS transition fades the element in.
 *
 * No React state is involved, so re-renders (e.g. language switch) never
 * reset the reveal.
 */
export function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-visible");
      return;
    }

    const supportsScrollTimeline =
      typeof CSS !== "undefined" &&
      typeof CSS.supports === "function" &&
      CSS.supports("animation-timeline", "view()");

    if (supportsScrollTimeline) {
      el.classList.remove("scroll-reveal-fallback");
      el.classList.add("scroll-reveal");
      return;
    }

    if (delay > 0) {
      el.style.transitionDelay = `${delay}ms`;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.classList.add("is-visible");
            observer.disconnect();
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className={`scroll-reveal-fallback ${className}`}>
      {children}
    </div>
  );
}
