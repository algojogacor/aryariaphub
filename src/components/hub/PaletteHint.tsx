"use client";

import { useEffect, useRef } from "react";
import { PALETTE_OPEN_EVENT } from "./QuickFind";

interface PaletteHintProps {
  ariaLabel: string;
}

/**
 * Small kbd chip in the hero that reveals the quick finder exists.
 * Server-renders the neutral "Ctrl K" label, then swaps in the Mac
 * symbol after mount (direct textContent write, no re-render).
 * Hidden on small screens: no keyboard, no palette.
 */
export function PaletteHint({ ariaLabel }: PaletteHintProps) {
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = labelRef.current;
    if (!el) return;
    const isApple =
      /mac|iphone|ipad|ipod/i.test(navigator.platform || "") ||
      /macintosh/i.test(navigator.userAgent);
    el.textContent = isApple ? "⌘ K" : "Ctrl K";
  }, []);

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      aria-keyshortcuts="Control+K Meta+K /"
      title={ariaLabel}
      onClick={() => window.dispatchEvent(new CustomEvent(PALETTE_OPEN_EVENT))}
      className="hidden cursor-pointer items-center gap-1.5 rounded-md border border-ink/15 bg-base px-2 py-1 text-[0.68rem] font-semibold tracking-wide text-ink/50 transition-colors duration-200 hover:border-action/40 hover:text-action focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action active:scale-95 sm:inline-flex"
    >
      <span ref={labelRef} suppressHydrationWarning>
        Ctrl K
      </span>
    </button>
  );
}
