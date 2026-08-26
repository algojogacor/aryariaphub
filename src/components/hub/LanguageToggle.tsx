"use client";

import type { Lang } from "@/lib/i18n";

interface LanguageToggleProps {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  labels: {
    groupLabel: string;
    english: string;
    indonesian: string;
    ariaEnglish: string;
    ariaIndonesian: string;
  };
}

/**
 * The only persistent UI element on the page.
 * A small fixed EN | ID switch, pinned to the top-right corner.
 */
export function LanguageToggle({ lang, onLangChange, labels }: LanguageToggleProps) {
  return (
    <div
      role="group"
      aria-label={labels.groupLabel}
      /* Solid base: scrolled content passing under the pill would ghost
          through a translucent background as mangled text. */
      className="fixed top-4 right-4 z-50 flex items-center gap-1 rounded-full border border-ink/10 bg-base py-1 pr-1.5 pl-3 shadow-[0_2px_10px_-6px_rgb(26_26_26/0.25)] sm:top-6 sm:right-6"
    >
      <button
        type="button"
        onClick={() => onLangChange("en")}
        aria-pressed={lang === "en"}
        aria-label={labels.ariaEnglish}
        className={`rounded-full px-2.5 py-1 text-xs font-semibold tracking-wide transition-all duration-200 active:scale-95 ${
          lang === "en"
            ? "bg-action text-white"
            : "text-ink/55 hover:bg-ink/5 hover:text-action"
        }`}
      >
        {labels.english}
      </button>

      <span aria-hidden="true" className="text-ink/25 select-none">
        |
      </span>

      <button
        type="button"
        onClick={() => onLangChange("id")}
        aria-pressed={lang === "id"}
        aria-label={labels.ariaIndonesian}
        className={`rounded-full px-2.5 py-1 text-xs font-semibold tracking-wide transition-all duration-200 active:scale-95 ${
          lang === "id"
            ? "bg-action text-white"
            : "text-ink/55 hover:bg-ink/5 hover:text-action"
        }`}
      >
        {labels.indonesian}
      </button>
    </div>
  );
}
