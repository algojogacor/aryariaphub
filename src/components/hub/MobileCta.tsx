"use client";

import { useEffect, useRef } from "react";
import { Search } from "lucide-react";
import { PALETTE_OPEN_EVENT } from "./QuickFind";

interface MobileCtaProps {
  /** aria-label for the quick finder trigger */
  searchAria: string;
  /** first product name + its anchor, the primary "go" action */
  primaryLabel: string;
  primaryAria: string;
  primaryHref: string;
}

/**
 * Mobile quick-action bar. On small screens only (below sm), a compact
 * fixed bottom bar appears once the hero has scrolled away: one primary
 * button jumping to the first product card, and a search button that
 * summons the quick finder. On sm and up it renders nothing, and it is
 * suppressed entirely under reduced motion when the sentinel cannot be
 * used (still functional, just not shown during print).
 *
 * Show/hide uses the same IntersectionObserver sentinel pattern as the
 * back-to-top button: classList toggles only, no React state. On phones
 * this bar replaces the back-to-top button (which is sm-only), so the
 * two never collide.
 */
export function MobileCta({
  searchAria,
  primaryLabel,
  primaryAria,
  primaryHref,
}: MobileCtaProps) {
  const barRef = useRef<HTMLDivElement>(null);
  const sentinelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    const sentinel = sentinelRef.current;
    if (!bar || !sentinel) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        bar.classList.add("invisible", "opacity-0", "translate-y-2");
        bar.classList.remove("visible", "opacity-100", "translate-y-0");
      } else {
        bar.classList.remove("invisible", "opacity-0", "translate-y-2");
        bar.classList.add("visible", "opacity-100", "translate-y-0");
      }
    });

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <span
        ref={sentinelRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-[80vh] left-0 h-px w-px"
      />
      <div
        ref={barRef}
        /* Solid base: content scrolling under the bar would otherwise
           ghost through the translucent background. */
        className="mobile-cta invisible opacity-0 translate-y-2 fixed inset-x-4 bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] z-[44] flex items-center gap-2.5 rounded-2xl border border-ink/10 bg-base p-2.5 shadow-[0_14px_40px_-16px_rgb(26_26_26/0.4)] transition-[opacity,visibility,transform] duration-300 sm:hidden"
      >
        <a
          href={primaryHref}
          aria-label={primaryAria}
          className="flex h-11 min-w-0 flex-1 items-center justify-center gap-2 rounded-xl bg-action px-4 text-[0.95rem] font-semibold text-white transition-colors duration-200 hover:bg-action/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action active:scale-[0.98]"
        >
          <span className="truncate">{primaryLabel}</span>
        </a>
        <button
          type="button"
          aria-label={searchAria}
          title={searchAria}
          onClick={() => window.dispatchEvent(new CustomEvent(PALETTE_OPEN_EVENT))}
          className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-ink/12 bg-base text-ink/65 transition-colors duration-200 hover:border-action/40 hover:text-action focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action active:scale-95"
        >
          <Search size={18} strokeWidth={2} aria-hidden="true" />
        </button>
      </div>
    </>
  );
}
