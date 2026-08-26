"use client";

import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { copy, featuredMeta, secondaryMeta, type Lang } from "@/lib/i18n";
import { langStore, parseLang } from "@/lib/lang-store";
import { LanguageToggle } from "@/components/hub/LanguageToggle";
import { DarkModeToggle } from "@/components/hub/DarkModeToggle";
import { ThemeInit } from "@/components/hub/ThemeInit";
import { Hero } from "@/components/hub/Hero";
import { FeaturedProducts } from "@/components/hub/FeaturedProducts";
import { SecondaryProducts } from "@/components/hub/SecondaryProducts";
import { IdentityBlock } from "@/components/hub/IdentityBlock";
import { Footer } from "@/components/hub/Footer";
import { ToastHost } from "@/components/hub/Toast";
import { QuickFind, type PaletteItem } from "@/components/hub/QuickFind";
import { BackToTop } from "@/components/hub/BackToTop";
import { MobileCta } from "@/components/hub/MobileCta";

/* Minimal shape of document.startViewTransition (progressive enhancement) */
interface ViewTransitionCapableDocument {
  startViewTransition?: (callback: () => void) => unknown;
}

export default function Home() {
  const lang = parseLang(
    useSyncExternalStore(
      langStore.subscribe,
      langStore.getSnapshot,
      langStore.getServerSnapshot
    )
  );
  const t = copy[lang];

  /* Keep <html lang> in sync for assistive tech. The tab title is NOT set
     here: React owns the <title> element rendered in the tree below, and an
     imperative document.title write would be clobbered whenever React
     re-asserts the tree title (e.g. the language-snapshot re-render). */
  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
  }, [t.htmlLang]);

  /* Shareable language: a link like ?lang=id opens the hub in Indonesian.
     The param is applied once, after hydration. */
  useEffect(() => {
    try {
      const param = new URLSearchParams(window.location.search).get("lang");
      if (param === "id" || param === "en") langStore.set(param);
    } catch {
      /* no URLSearchParams support: keep the stored choice */
    }
  }, []);

  /* Once the visitor actively switches languages, keep the address bar
     in sync so the URL is always safe to share. Skipped on first render. */
  const firstLangRun = useRef(true);
  useEffect(() => {
    if (firstLangRun.current) {
      firstLangRun.current = false;
      return;
    }
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      window.history.replaceState(null, "", url);
    } catch {
      /* history unavailable: the toggle still works, just no URL sync */
    }
  }, [lang]);

  const handleLangChange = useCallback((next: Lang) => {
    const doc = document as ViewTransitionCapableDocument;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    /* Cross-fade the whole page when the browser supports it and the
       user has not asked for reduced motion. Otherwise: plain swap. */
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

  const featuredProducts = featuredMeta.map((meta) => ({
    ...meta,
    desc: t.featured.desc[meta.id],
    stats: t.featured.stats[meta.id],
  }));

  const secondaryProducts = secondaryMeta.map((meta) => ({
    ...meta,
    desc: t.secondary.desc[meta.id],
  }));

  const shortcuts = [...featuredMeta, ...secondaryMeta].map((meta) => ({
    id: meta.id,
    name: meta.name,
    index: meta.index,
  }));

  /* Plain-text directory of every product: what the copy-all buttons
     put on the clipboard (footer button + palette row). */
  const allLinksText = [
    t.footer.name,
    ...[...featuredMeta, ...secondaryMeta].map((meta) => `${meta.name}: ${meta.url}`),
    `${t.palette.portfolioRow}: https://portfolio.aryariap.my.id`,
  ].join("\n");

  const paletteItems: PaletteItem[] = [
    ...[...featuredProducts, ...secondaryProducts].map((product) => ({
      id: product.id,
      name: product.name,
      domain: product.domain,
      url: product.url,
      kind: "open" as const,
      /* on-page anchor: adds the per-row "copy deep link" action */
      anchorId: product.id,
    })),
    {
      id: "portfolio",
      name: t.palette.portfolioRow,
      domain: "portfolio.aryariap.my.id",
      url: "https://portfolio.aryariap.my.id",
      kind: "open" as const,
    },
    {
      id: "email",
      name: t.palette.emailRow,
      domain: "aryarizkyardhipratama@gmail.com",
      url: "",
      kind: "copy" as const,
      value: "aryarizkyardhipratama@gmail.com",
      successMessage: t.clipboard.emailCopied,
    },
    {
      id: "all-links",
      name: t.palette.allLinksRow,
      domain: "aryariap.my.id",
      url: "",
      kind: "copy" as const,
      value: allLinksText,
      successMessage: t.clipboard.allCopied,
    },
  ];

  return (
    <div className="flex min-h-svh flex-col bg-base font-body text-ink">
      <ThemeInit />

      {/* Tab title follows the language toggle. Rendered in the tree so
          React 19 hoists it into <head> and keeps it authoritative: the
          server sends the English title, and switching languages swaps it
          natively without fighting an imperative write. */}
      <title>{t.metaTitle}</title>

      {/* Keyboard users can jump past the hero straight to the directory */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-base"
      >
        {t.skipToContent}
      </a>

      {/* Top right action controls: dark mode + language toggle */}
      <div className="fixed top-4 right-4 z-50 flex items-center gap-2 sm:top-6 sm:right-6">
        <DarkModeToggle
          ariaLabel={t.toggle.themeToggleAria}
          lightLabel={t.toggle.themeLightAria}
          darkLabel={t.toggle.themeDarkAria}
        />
        <LanguageToggle lang={lang} onLangChange={handleLangChange} labels={t.toggle} />
      </div>

      {/* Screen-reader feedback after switching languages */}
      <span role="status" aria-live="polite" className="sr-only">
        {t.langAnnouncement[lang]}
      </span>

      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        <Hero copy={t.hero} shortcuts={shortcuts} />

        <FeaturedProducts
          products={featuredProducts}
          label={t.featured.label}
          sub={t.featured.sub}
          visitAria={t.featured.visitAria}
          copyAria={t.clipboard.copyAria}
          copiedMessage={t.clipboard.copied}
          deepLinkAria={t.footer.copyDeepLinkAria}
          deepLinkCopied={t.footer.deepLinkCopied}
          statusBadge={t.featured.statusBadge}
          statLabels={t.featured.statLabels}
        />

        <SecondaryProducts
          products={secondaryProducts}
          label={t.secondary.label}
          sub={t.secondary.sub}
          visitAria={t.secondary.visitAria}
          copyAria={t.clipboard.copyAria}
          copiedMessage={t.clipboard.copied}
          deepLinkAria={t.footer.copyDeepLinkAria}
          deepLinkCopied={t.footer.deepLinkCopied}
        />

        <IdentityBlock label={t.identity.label} aria={t.identity.aria} />
      </main>

      <Footer copy={t.footer} clipboard={t.clipboard} allLinksText={allLinksText} />

      <ToastHost />

      {/* Appears after the hero scrolls away; takes you back to the wordmark */}
      <BackToTop
        ariaLabel={t.footer.backToTopAria}
        progressAria={t.footer.scrollProgressAria}
      />

      {/* Phone-only quick actions: jump to the first product, or search */}
      <MobileCta
        searchAria={t.hero.kbdAria}
        primaryLabel={featuredMeta[0].name}
        primaryAria={t.hero.shortcutAria(featuredMeta[0].name)}
        primaryHref={`#${featuredMeta[0].id}`}
      />

      {/* Transient quick finder: summoned by Ctrl K, Cmd K, or "/" */}
      <QuickFind
        label={t.palette.label}
        placeholder={t.palette.placeholder}
        empty={t.palette.empty}
        escKey={t.palette.escKey}
        hints={t.palette.hints}
        items={paletteItems}
        deepLinkAria={t.footer.copyDeepLinkAria}
        deepLinkCopied={t.footer.deepLinkCopied}
      />
    </div>
  );
}
