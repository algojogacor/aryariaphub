"use client";

import { useEffect, useRef, useState } from "react";
import { Link2, Check } from "lucide-react";
import { toast } from "./Toast";
import { copyText } from "@/lib/clipboard";

interface DeepLinkButtonProps {
  /** anchor id on this page (e.g. "forunair") — combined with origin + hash */
  anchorId: string;
  ariaLabel: string;
  /** toast message shown after a successful copy */
  successMessage: string;
}

/**
 * Per-card "copy deep link" button. Copies the shareable URL that
 * jumps straight to this card on the hub (e.g.
 * https://aryariap.my.id/#forunair), so a visitor can hand a
 * specific product card to someone instead of the whole page.
 *
 * Rendered as a sibling of the existing CopyButton, above the
 * card's stretched anchor (relative + z-10), so it never nests a
 * button inside a link. Same 40px hit target and visual treatment
 * as the URL copy button, just a different icon.
 *
 * The URL is computed on click from window.location.origin so the
 * button works correctly on preview domains, localhost, and the
 * production domain without hardcoding.
 */
export function DeepLinkButton({
  anchorId,
  ariaLabel,
  successMessage,
}: DeepLinkButtonProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  async function handleClick() {
    const origin =
      typeof window !== "undefined" ? window.location.origin : "";
    const url = `${origin}/#${anchorId}`;
    const ok = await copyText(url);
    if (!ok) return;
    setCopied(true);
    toast(successMessage);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1600);
  }

  const Icon = copied ? Check : Link2;

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={ariaLabel}
      title={ariaLabel}
      className="relative z-10 flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-ink/10 bg-base text-ink/50 transition-all duration-200 hover:border-action/40 hover:text-action hover:-translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action active:scale-95 active:translate-y-0"
    >
      <Icon size={15} strokeWidth={1.75} aria-hidden="true" />
    </button>
  );
}
