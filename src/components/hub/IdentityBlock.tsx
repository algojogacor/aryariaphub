"use client";

import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";

interface IdentityBlockProps {
  label: string;
  aria: string;
}

/**
 * The closing pointer to the portfolio.
 * One line, one link, nothing else competing for attention.
 */
export function IdentityBlock({ label, aria }: IdentityBlockProps) {
  return (
    <section aria-label={label} className="border-t border-ink/10">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <a
            href="https://portfolio.aryariap.my.id"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={aria}
            className="group inline-flex max-w-full flex-wrap items-center gap-x-3 gap-y-2 font-display text-[clamp(1.5rem,4.5vw,2.4rem)] font-medium tracking-[-0.02em] text-ink"
          >
            <span className="border-b-2 border-interactive pb-1 transition-colors duration-200 group-hover:border-action group-hover:text-action">
              {label}
            </span>
            <ArrowRight
              strokeWidth={1.75}
              aria-hidden="true"
              className="h-[clamp(1.5rem,4vw,2rem)] w-[clamp(1.5rem,4vw,2rem)] shrink-0 text-interactive transition-all duration-300 group-hover:translate-x-1.5 group-hover:text-action"
            />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
