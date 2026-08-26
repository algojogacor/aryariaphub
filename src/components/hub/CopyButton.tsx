"use client";

import { useEffect, useRef, useState } from "react";
import { Copy, Check } from "lucide-react";
import { toast } from "./Toast";
import { copyText } from "@/lib/clipboard";

interface CopyButtonProps {
  value: string;
  ariaLabel: string;
  /** message shown in the toast after a successful copy */
  successMessage: string;
}

/**
 * Small icon button that copies a value and confirms with a toast.
 * Rendered above the card's stretched link (relative + z-index), so it
 * stays a sibling of the anchor instead of nesting a button inside it.
 */
export function CopyButton({ value, ariaLabel, successMessage }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  async function handleClick() {
    const ok = await copyText(value);
    if (!ok) return;
    setCopied(true);
    toast(successMessage);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1600);
  }

  const Icon = copied ? Check : Copy;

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
