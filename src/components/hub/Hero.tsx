"use client";

import { MapPin } from "lucide-react";
import { Grain } from "./Grain";
import { PaletteHint } from "./PaletteHint";
import { HeroGreeting, type GreetingBucket } from "./HeroGreeting";

interface HeroShortcut {
  id: string;
  name: string;
  /** editorial index (01..04) shown before the name */
  index: string;
}

interface HeroProps {
  copy: {
    eyebrow: string;
    lead: string;
    meta: string;
    noteLabel: string;
    note: string;
    shortcutsLabel: string;
    shortcutAria: (name: string) => string;
    kbdAria: string;
    greeting: Record<GreetingBucket, string> & { fromPlace: string };
  };
  shortcuts: HeroShortcut[];
}

/**
 * Identity-first hero. Left: the wordmark and what this page is.
 * Right, pushed lower: a short note on why the page exists.
 * No animation here: the hero is above the fold, LCP comes first.
 *
 * Below the meta line sits a small in-page shortcut row: the four product
 * names as anchor links, so the lead's promise ("go straight to it")
 * is literal. These scroll within this page; the cards themselves
 * remain the external links.
 */
export function Hero({ copy, shortcuts }: HeroProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-svh flex-col justify-center overflow-hidden"
    >
      <Grain />

      <div className="relative mx-auto w-full max-w-6xl px-5 pt-20 pb-14 sm:px-8 sm:pt-24 sm:pb-18 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8 lg:items-center">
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
              tabIndex={-1}
              className="font-display text-[clamp(3.4rem,11vw,7rem)] leading-[0.95] font-semibold tracking-[-0.03em] text-ink focus:outline-none"
            >
              aryariap<span aria-hidden="true" className="text-action">.</span>
            </h1>

            <p className="mt-7 max-w-[34rem] text-pretty text-[clamp(1.02rem,2.4vw,1.3rem)] leading-relaxed text-ink/80">
              {copy.lead}
            </p>

            <p className="mt-8 flex items-center gap-2 text-sm text-ink/55">
              <MapPin size={15} strokeWidth={1.75} aria-hidden="true" className="shrink-0 text-action/80" />
              <span>{copy.meta}</span>
            </p>

            <nav aria-label={copy.shortcutsLabel} className="mt-6">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[0.7rem] font-semibold tracking-[0.18em] text-ink/40 uppercase">
                  {copy.shortcutsLabel}
                </p>
                <PaletteHint ariaLabel={copy.kbdAria} />
              </div>
              <ul className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1.5">
                {shortcuts.map((product, i) => (
                  <li key={product.id} className="flex items-center gap-2">
                    {i > 0 && (
                      <span aria-hidden="true" className="text-ink/25 select-none">
                        /
                      </span>
                    )}
                    <a
                      href={`#${product.id}`}
                      aria-label={copy.shortcutAria(product.name)}
                      className="u-grow flex items-baseline gap-1.5 rounded-sm pb-0.5 text-[0.92rem] font-semibold text-ink/70 transition-colors duration-200 hover:text-action focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-action"
                    >
                      <span
                        aria-hidden="true"
                        className="font-display text-[0.72rem] font-medium text-ink/30 italic"
                      >
                        {product.index}
                      </span>
                      {product.name}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Side note, offset slightly for editorial balance */}
          <aside className="lg:col-span-4 lg:col-start-9 lg:mt-6">
            <div className="relative rounded-lg border border-ink/10 bg-surface p-6 sm:p-7">
              <span
                aria-hidden="true"
                className="absolute top-0 right-6 left-6 h-px bg-ink/15"
              />
              <p className="text-[0.7rem] font-semibold tracking-[0.18em] text-action uppercase">
                {copy.noteLabel}
              </p>
              <p className="mt-3 text-pretty text-[0.95rem] leading-relaxed text-ink/75">
                {copy.note}
              </p>
              {/* Letter-style sign-off: greeting follows the real clock in Surabaya */}
              <HeroGreeting
                labels={copy.greeting}
                fromPlace={copy.greeting.fromPlace}
              />
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
