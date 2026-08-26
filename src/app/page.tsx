"use client";

import { useEffect, useState } from "react";
import {
  copy,
  featuredMeta,
  secondaryMeta,
  type Lang,
} from "@/lib/i18n";
import { LanguageToggle } from "@/components/hub/LanguageToggle";
import { Hero } from "@/components/hub/Hero";
import { FeaturedProducts } from "@/components/hub/FeaturedProducts";
import { SecondaryProducts } from "@/components/hub/SecondaryProducts";
import { IdentityBlock } from "@/components/hub/IdentityBlock";
import { Footer } from "@/components/hub/Footer";

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const t = copy[lang];

  /* Keep <html lang> in sync for assistive tech */
  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
  }, [t.htmlLang]);

  function handleLangChange(next: Lang) {
    setLang(next);
  }

  const featuredProducts = featuredMeta.map((meta) => ({
    ...meta,
    desc: t.featured.desc[meta.id],
  }));

  const secondaryProducts = secondaryMeta.map((meta) => ({
    ...meta,
    desc: t.secondary.desc[meta.id],
  }));

  return (
    <div className="flex min-h-svh flex-col bg-base font-body text-ink">
      <LanguageToggle lang={lang} onLangChange={handleLangChange} labels={t.toggle} />

      <main className="flex-1">
        <Hero copy={t.hero} />

        <FeaturedProducts
          products={featuredProducts}
          label={t.featured.label}
          sub={t.featured.sub}
          visitAria={t.featured.visitAria}
        />

        <SecondaryProducts
          products={secondaryProducts}
          label={t.secondary.label}
          sub={t.secondary.sub}
          visitAria={t.secondary.visitAria}
        />

        <IdentityBlock label={t.identity.label} aria={t.identity.aria} />
      </main>

      <Footer copy={t.footer} />
    </div>
  );
}
