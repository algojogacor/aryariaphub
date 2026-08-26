"use client";

import { Share2 } from "lucide-react";
import { toast } from "./Toast";
import { copyText } from "@/lib/clipboard";

interface ShareButtonProps {
  ariaLabel: string;
  /** toast shown when the browser has no Web Share API and we copied instead */
  fallbackToast: string;
}

/**
 * Shares this hub page with the Web Share API (native sheet on mobile and
 * supporting browsers). Where the API is missing, it falls back to copying
 * the page URL and confirms with a toast, so the button always does
 * something useful.
 */
export function ShareButton({ ariaLabel, fallbackToast }: ShareButtonProps) {
  async function handleClick() {
    const url = window.location.href;

    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: document.title, url });
        return; // shared (or dismissed): no toast needed
      } catch {
        return; // user aborted the share sheet: stay quiet
      }
    }

    const ok = await copyText(url);
    if (ok) toast(fallbackToast);
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={ariaLabel}
      title={ariaLabel}
      className="relative z-10 flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-ink/10 bg-base text-ink/50 transition-all duration-200 hover:border-action/40 hover:text-action hover:-translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action active:scale-95 active:translate-y-0"
    >
      <Share2 size={15} strokeWidth={1.75} aria-hidden="true" />
    </button>
  );
}
