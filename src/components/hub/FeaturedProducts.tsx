"use client";

import { ArrowUpRight } from "lucide-react";
import type { ProductMeta } from "@/lib/i18n";
import { Reveal } from "./Reveal";
import { CopyButton } from "./CopyButton";
import { ProductGlyph } from "./ProductGlyph";

export interface LocalizedProduct extends ProductMeta {
  desc: string;
}

interface FeaturedProductCardProps {
  product: LocalizedProduct;
  visitAria: string;
  copyAria: string;
  copiedMessage: string;
  variant?: "tall" | "wide";
}

function accentClasses(accent: ProductMeta["accent"]) {
  return accent === "action" ? "bg-action" : "bg-interactive";
}

/**
 * Featured product card. The whole card is one link (stretched anchor
 * pattern): clicking anywhere opens the product in a new tab. The copy
 * button sits above the stretched anchor as a positioned sibling.
 */
function FeaturedProductCard({
  product,
  visitAria,
  copyAria,
  copiedMessage,
  variant = "tall",
}: FeaturedProductCardProps) {
  const isWide = variant === "wide";

  const metaBlock = (
    <>
      <div className="flex items-center justify-between gap-4">
        <span className="flex items-center gap-3.5">
          <ProductGlyph glyph={product.glyph} accent={product.accent} />
          <span className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className={`inline-block h-1 w-9 rounded-full ${accentClasses(product.accent)}`}
            />
            <span className="font-display text-lg font-medium text-ink/35 italic">
              {product.index}
            </span>
          </span>
        </span>
        <span className="rounded-lg border border-ink/10 bg-base px-2.5 py-1 text-xs font-medium tracking-[0.02em] whitespace-nowrap text-ink/60 transition-colors duration-200 group-hover:border-ink/20 group-hover:text-ink/80">
          {product.tags}
        </span>
      </div>

      <h2
        className={`mt-5 font-display font-semibold tracking-[-0.02em] text-ink ${
          isWide
            ? "text-[clamp(1.9rem,4vw,2.6rem)]"
            : "text-[clamp(1.9rem,4.5vw,2.75rem)]"
        }`}
      >
        {product.name}
      </h2>
    </>
  );

  const linkRow = (
    <span className="inline-flex items-center gap-1.5 text-[0.92rem] font-semibold text-ink/70 transition-colors duration-200 group-hover:text-action">
      <span className="border-b-2 border-interactive pb-0.5 transition-colors duration-200 group-hover:border-action">
        {product.domain}
      </span>
      <ArrowUpRight
        size={16}
        strokeWidth={2}
        aria-hidden="true"
        className="text-interactive transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-action"
      />
    </span>
  );

  const actionRow = (
    <div className="flex items-center justify-between gap-4">
      {linkRow}
      <CopyButton
        value={product.url}
        ariaLabel={copyAria}
        successMessage={copiedMessage}
      />
    </div>
  );

  return (
    <article
      id={product.id}
      className={`card-lift group relative flex h-full scroll-mt-24 flex-col rounded-2xl border border-ink/10 bg-surface p-6 sm:p-8 ${
        isWide ? "md:grid md:grid-cols-12 md:items-center md:gap-8 md:p-9" : ""
      }`}
    >
      {isWide ? (
        <>
          <div className="md:col-span-4">{metaBlock}</div>
          <div className="mt-5 md:col-span-8 md:mt-0">
            <p className="text-[0.98rem] leading-relaxed text-ink/75">
              {product.desc}
            </p>
            <div className="mt-6">{actionRow}</div>
          </div>
        </>
      ) : (
        <>
          {metaBlock}
          <p className="mt-4 text-[0.98rem] leading-relaxed text-ink/75">
            {product.desc}
          </p>
          <div className="mt-auto pt-7">{actionRow}</div>
        </>
      )}

      {/* Stretched link: the whole card navigates, new tab, safe rel */}
      <a
        href={product.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={visitAria}
        className="absolute inset-0 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-action"
      />
    </article>
  );
}

interface FeaturedProductsProps {
  products: LocalizedProduct[];
  label: string;
  sub: string;
  visitAria: (name: string, domain: string) => string;
  copyAria: (name: string) => string;
  copiedMessage: string;
}

/**
 * Asymmetrical editorial grid:
 * - ForUnair takes the wide left column
 * - KontrakPaham sits narrower, pushed lower
 * - GriyaLapor runs full width as a horizontal card
 */
export function FeaturedProducts({
  products,
  label,
  sub,
  visitAria,
  copyAria,
  copiedMessage,
}: FeaturedProductsProps) {
  const [forUnair, kontrakPaham, griyaLapor] = products;

  return (
    <section aria-labelledby="featured-heading" className="border-t border-ink/10">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <div className="mb-10 sm:mb-14">
            <p
              id="featured-heading"
              className="text-[0.7rem] font-semibold tracking-[0.22em] text-action uppercase sm:text-xs"
            >
              {label}
            </p>
            <p className="mt-3 font-display text-[clamp(1.35rem,3vw,1.8rem)] font-medium tracking-tight text-ink italic">
              {sub}
            </p>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-12 md:gap-7">
          <Reveal className="md:col-span-7">
            <FeaturedProductCard
              product={forUnair}
              visitAria={visitAria(forUnair.name, forUnair.domain)}
              copyAria={copyAria(forUnair.name)}
              copiedMessage={copiedMessage}
            />
          </Reveal>

          <Reveal className="md:col-span-5 md:mt-16" delay={90}>
            <FeaturedProductCard
              product={kontrakPaham}
              visitAria={visitAria(kontrakPaham.name, kontrakPaham.domain)}
              copyAria={copyAria(kontrakPaham.name)}
              copiedMessage={copiedMessage}
            />
          </Reveal>

          <Reveal className="md:col-span-12" delay={140}>
            <FeaturedProductCard
              product={griyaLapor}
              visitAria={visitAria(griyaLapor.name, griyaLapor.domain)}
              copyAria={copyAria(griyaLapor.name)}
              copiedMessage={copiedMessage}
              variant="wide"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
