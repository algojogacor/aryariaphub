"use client";

import { MapPin } from "lucide-react";
import { Grain } from "./Grain";

interface HeroProps {
  copy: {
    eyebrow: string;
    lead: string;
    meta: string;
    noteLabel: string;
    note: string;
  };
}

/**
 * Identity-first hero. Left: the wordmark and what this page is.
 * Right, pushed lower: a short note on why the page exists.
 * No animation here: the hero is above the fold, LCP comes first.
 */
export function Hero({ copy }: HeroProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden"
    >
      <Grain />

      <div className="relative mx-auto w-full max-w-6xl px-5 pt-28 pb-16 sm:px-8 sm:pt-36 sm:pb-24 lg:pt-44 lg:pb-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Wordmark and lead */}
          <div className="lg:col-span-7">
            <p className="mb-5 flex items-center gap-3 text-[0.7rem] font-medium tracking-[0.22em] text-ink/55 uppercase sm:text-xs">
              <span
                aria-hidden="true"
                className="inline-block h-px w-8 bg-action"
              />
              {copy.eyebrow}
            </p>

            <h1
              id="hero-heading"
              className="font-display text-[clamp(3.4rem,11vw,7rem)] leading-[0.95] font-semibold tracking-[-0.03em] text-ink"
            >
              aryariap<span aria-hidden="true" className="text-action">.</span>
            </h1>

            <p className="mt-7 max-w-[34rem] text-[clamp(1.02rem,2.4vw,1.3rem)] leading-relaxed text-ink/80">
              {copy.lead}
            </p>

            <p className="mt-8 flex items-center gap-2 text-sm text-ink/55">
              <MapPin size={15} strokeWidth={1.75} aria-hidden="true" className="shrink-0 text-action/80" />
              <span>{copy.meta}</span>
            </p>
          </div>

          {/* Side note, offset lower for an editorial stagger */}
          <aside className="lg:col-span-4 lg:col-start-9 lg:mt-28">
            <div className="rounded-lg border border-ink/10 bg-surface p-6 sm:p-7">
              <p className="text-[0.7rem] font-semibold tracking-[0.18em] text-action uppercase">
                {copy.noteLabel}
              </p>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/75">
                {copy.note}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
