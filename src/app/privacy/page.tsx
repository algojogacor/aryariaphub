"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import { ArrowLeft, Mail, Instagram, Linkedin } from "lucide-react";
import { copy, featuredMeta, secondaryMeta, type Lang } from "@/lib/i18n";
import { langStore, parseLang } from "@/lib/lang-store";
import { privacyCopy, legalContact } from "@/lib/legal-copy";
import { LanguageToggle } from "@/components/hub/LanguageToggle";
import { DarkModeToggle } from "@/components/hub/DarkModeToggle";
import { ThemeInit } from "@/components/hub/ThemeInit";
import { Footer } from "@/components/hub/Footer";
import { ToastHost } from "@/components/hub/Toast";

interface ViewTransitionCapableDocument {
  startViewTransition?: (callback: () => void) => unknown;
}

function FormattedItem({ text }: { text: string }) {
  const colonIndex = text.indexOf(":");
  if (colonIndex !== -1 && colonIndex < 90) {
    const label = text.slice(0, colonIndex + 1);
    const rest = text.slice(colonIndex + 1);
    return (
      <li className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-action"
        />
        <span className="leading-relaxed text-sm sm:text-base text-ink">
          <strong className="font-semibold text-ink">{label}</strong>
          <span className="text-ink">{rest}</span>
        </span>
      </li>
    );
  }

  return (
    <li className="flex items-start gap-3">
      <span
        aria-hidden="true"
        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-action"
      />
      <span className="leading-relaxed text-sm sm:text-base text-ink">
        {text}
      </span>
    </li>
  );
}

function FormattedParagraph({ text }: { text: string }) {
  const colonIndex = text.indexOf(":");
  if (colonIndex !== -1 && colonIndex < 90) {
    const label = text.slice(0, colonIndex + 1);
    const rest = text.slice(colonIndex + 1);
    return (
      <p className="leading-relaxed text-base sm:text-lg text-ink">
        <strong className="font-semibold text-ink">{label}</strong>
        <span className="text-ink">{rest}</span>
      </p>
    );
  }
  return (
    <p className="leading-relaxed text-base sm:text-lg text-ink">{text}</p>
  );
}

export default function PrivacyPage() {
  const lang = parseLang(
    useSyncExternalStore(
      langStore.subscribe,
      langStore.getSnapshot,
      langStore.getServerSnapshot
    )
  );

  const t = copy[lang];
  const content = privacyCopy[lang];

  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
  }, [t.htmlLang]);

  const handleLangChange = useCallback((next: Lang) => {
    const doc = document as ViewTransitionCapableDocument;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (typeof doc.startViewTransition === "function" && !reducedMotion) {
      doc.startViewTransition(() => {
        flushSync(() => {
          langStore.set(next);
        });
      });
      return;
    }

    langStore.set(next);
  }, []);

  const allLinksText = [
    t.footer.name,
    ...[...featuredMeta, ...secondaryMeta].map((meta) => `${meta.name}: ${meta.url}`),
    `${t.palette.portfolioRow}: https://portfolio.aryariap.my.id`,
  ].join("\n");

  return (
    <div className="flex min-h-svh flex-col bg-base font-body text-ink">
      <ThemeInit />
      <title>{content.metaTitle}</title>

      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-base"
      >
        {t.skipToContent}
      </a>

      {/* Top navigation header */}
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-base/90 backdrop-blur-md transition-colors">
        <div className="mx-auto flex w-full max-w-4xl items-center justify-between px-5 py-3.5 sm:px-8">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 rounded-full py-1 pr-3 text-sm font-medium text-ink transition-colors hover:text-action focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action"
          >
            <ArrowLeft
              size={16}
              className="text-ink/60 transition-transform duration-200 group-hover:-translate-x-1 group-hover:text-action"
            />
            <span className="font-display font-semibold tracking-tight text-ink group-hover:text-action">
              aryariap
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <DarkModeToggle
              ariaLabel={t.toggle.themeToggleAria}
              lightLabel={t.toggle.themeLightAria}
              darkLabel={t.toggle.themeDarkAria}
            />
            <LanguageToggle
              lang={lang}
              onLangChange={handleLangChange}
              labels={t.toggle}
            />
          </div>
        </div>
      </header>

      {/* Screen-reader feedback after switching languages */}
      <span role="status" aria-live="polite" className="sr-only">
        {t.langAnnouncement[lang]}
      </span>

      {/* Main content prose */}
      <main id="content" tabIndex={-1} className="flex-1 focus:outline-none">
        <div className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-8 sm:py-16">
          <div className="mb-10 border-b border-ink/12 pb-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-action/25 bg-action/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-action">
              {content.eyebrow}
            </span>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
              {content.pageTitle}
            </h1>
            <p className="mt-3 text-sm font-medium text-ink/60">
              {content.lastUpdated}
            </p>
          </div>

          <div className="space-y-12">
            {content.sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-24">
                <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                  {section.title}
                </h2>

                <div className="mt-4 space-y-3.5">
                  {section.content.map((paragraph, idx) => (
                    <FormattedParagraph key={idx} text={paragraph} />
                  ))}
                </div>

                {section.subsections && section.subsections.length > 0 && (
                  <div className="mt-6 space-y-5">
                    {section.subsections.map((sub, sIdx) => (
                      <div
                        key={sIdx}
                        className="rounded-2xl border border-ink/12 bg-surface p-6 sm:p-7 shadow-xs"
                      >
                        <h3 className="flex items-center gap-2.5 border-b border-ink/10 pb-3 font-display text-lg font-bold text-ink sm:text-xl">
                          <span
                            aria-hidden="true"
                            className="inline-block h-2 w-2 rotate-45 bg-action"
                          />
                          {sub.title}
                        </h3>
                        <ul className="mt-4 space-y-3">
                          {sub.items.map((item, iIdx) => (
                            <FormattedItem key={iIdx} text={item} />
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            ))}

            {/* Contact Section */}
            <section id="contact" className="scroll-mt-24">
              <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                {content.contactHeading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink sm:text-lg">
                {content.contactLead}
              </p>

              <div className="mt-6 rounded-2xl border border-ink/15 bg-surface p-6 sm:p-8 shadow-xs">
                <div className="font-display text-xl font-bold text-ink">
                  {legalContact.name}
                </div>
                <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                  <a
                    href={`mailto:${legalContact.email}`}
                    className="flex items-center gap-3 rounded-xl border border-ink/12 bg-base p-4 text-sm font-medium text-ink transition-all duration-200 hover:border-action hover:text-action hover:shadow-xs"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface text-action">
                      <Mail size={18} />
                    </div>
                    <span className="truncate">{legalContact.email}</span>
                  </a>

                  <a
                    href={legalContact.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl border border-ink/12 bg-base p-4 text-sm font-medium text-ink transition-all duration-200 hover:border-action hover:text-action hover:shadow-xs"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface text-action">
                      <Instagram size={18} />
                    </div>
                    <span>@aryarizky04</span>
                  </a>

                  <a
                    href={legalContact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl border border-ink/12 bg-base p-4 text-sm font-medium text-ink transition-all duration-200 hover:border-action hover:text-action hover:shadow-xs"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface text-action">
                      <Linkedin size={18} />
                    </div>
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer copy={t.footer} clipboard={t.clipboard} allLinksText={allLinksText} />
      <ToastHost />
    </div>
  );
}
