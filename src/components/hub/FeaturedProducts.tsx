"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { ProductMeta } from "@/lib/i18n";
import { Reveal } from "./Reveal";
import { CopyButton } from "./CopyButton";
import { DeepLinkButton } from "./DeepLinkButton";
import { ProductGlyph } from "./ProductGlyph";

export interface LocalizedProduct extends ProductMeta {
  desc: string;
  stats?: { platform: string; audience: string; cost: string };
}

interface FeaturedProductCardProps {
  product: LocalizedProduct;
  visitAria: string;
  copyAria: string;
  copiedMessage: string;
  /** aria label for the deep-link copy button */
  deepLinkAria: string;
  /** toast after a deep-link copy */
  deepLinkCopied: string;
  statusBadge: string;
  statLabels: { platform: string; audience: string; cost: string };
  variant?: "tall" | "wide";
}

function accentClasses(accent: ProductMeta["accent"]) {
  return accent === "action" ? "bg-action" : "bg-interactive";
}

/** One key/value stat line: tiny caps label + value, hairline separated */
function StatLine({ label, value }: { label: string; value: string }) {
  return (
    <span className="flex flex-col gap-0.5">
      <span className="text-[0.6rem] font-semibold tracking-[0.16em] text-ink/40 uppercase">
        {label}
      </span>
      <span className="text-[0.82rem] font-semibold text-ink/80">{value}</span>
    </span>
  );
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
  deepLinkAria,
  deepLinkCopied,
  statusBadge,
  statLabels,
  variant = "tall",
}: FeaturedProductCardProps) {
  const isWide = variant === "wide";

  const thumbnailZone = product.thumbnail ? (
    <div
      className={`relative overflow-hidden ${
        isWide
          ? "-mx-6 -mt-6 sm:-mx-8 sm:-mt-8 md:-mx-9 md:-mt-9 mb-6 sm:mb-7 h-44 sm:h-52 md:h-60 rounded-t-2xl md:col-span-12"
          : "-mx-6 -mt-6 sm:-mx-8 sm:-mt-8 mb-6 h-40 sm:h-48 rounded-t-2xl"
      }`}
    >
      <Image
        src={product.thumbnail}
        alt=""
        fill
        placeholder={product.blurDataUrl ? "blur" : "empty"}
        blurDataURL={product.blurDataUrl}
        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
        sizes={
          isWide
            ? "(max-width: 768px) 100vw, 1200px"
            : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
        }
        aria-hidden="true"
      />
      {/* Subtle gradient fade at bottom into card surface color */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-surface via-surface/30 to-transparent pointer-events-none"
        aria-hidden="true"
      />
    </div>
  ) : null;

  const metaBlock = (
    <>
      <div className="flex items-center justify-between gap-4">
        <span className="flex items-center gap-3.5">
          <ProductGlyph glyph={product.glyph} accent={product.accent} />
          <span className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className={`inline-block h-1 w-9 rounded-full transition-all duration-500 ease-out group-hover:w-14 ${accentClasses(product.accent)}`}
            />
            <span className="hub-idx-num font-display text-lg font-medium text-ink/35 italic transition-colors duration-500 group-hover:text-ink/60">
              {product.index}
            </span>
          </span>
        </span>
        <span className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 rounded-lg border border-ink/10 bg-base px-2.5 py-1 text-xs font-medium tracking-[0.02em] whitespace-nowrap text-ink/60 transition-colors duration-200 group-hover:border-ink/20 group-hover:text-ink/80">
            <span
              aria-hidden="true"
              className="relative flex h-1.5 w-1.5"
            >
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/50 [animation-duration:2.4s]"></span>
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-600"></span>
            </span>
            {product.tags}
          </span>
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

  const statsBlock = product.stats ? (
    <dl className="mt-6 flex flex-wrap items-start gap-x-6 gap-y-3 border-t border-ink/10 pt-4">
      <StatLine label={statLabels.platform} value={product.stats.platform} />
      <StatLine label={statLabels.audience} value={product.stats.audience} />
      <StatLine label={statLabels.cost} value={product.stats.cost} />
    </dl>
  ) : null;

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
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5">
      {linkRow}
      <span className="flex items-center gap-2">
        <DeepLinkButton
          anchorId={product.id}
          ariaLabel={deepLinkAria}
          successMessage={deepLinkCopied}
        />
        <CopyButton
          value={product.url}
          ariaLabel={copyAria}
          successMessage={copiedMessage}
        />
      </span>
    </div>
  );

  return (
    <article
      id={product.id}
      className={`card-lift group relative flex h-full scroll-mt-24 flex-col overflow-hidden rounded-2xl border border-ink/10 bg-surface p-6 sm:p-8 ${
        isWide ? "md:grid md:grid-cols-12 md:items-center md:gap-8 md:p-9" : ""
      }`}
    >
      {/* Top accent bar: grows wider on hover, in the card's accent tone */}
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-1 z-10 origin-left scale-x-[0.18] transition-transform duration-500 ease-out group-hover:scale-x-100 ${accentClasses(product.accent)}`}
      />

      <span className="sr-only">{statusBadge}</span>

      {isWide ? (
        <>
          {thumbnailZone}
          <div className="md:col-span-4">
            {metaBlock}
            {statsBlock}
          </div>
          <div className="mt-5 md:col-span-8 md:mt-0">
            <p className="text-pretty text-[0.98rem] leading-relaxed text-ink/75">
              {product.desc}
            </p>
            <div className="mt-6">{actionRow}</div>
          </div>
        </>
      ) : (
        <>
          {thumbnailZone}
          {metaBlock}
          <p className="mt-4 text-pretty text-[0.98rem] leading-relaxed text-ink/75">
            {product.desc}
          </p>
          {statsBlock}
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
  deepLinkAria: (name: string) => string;
  deepLinkCopied: string;
  statusBadge: string;
  statLabels: { platform: string; audience: string; cost: string };
}

/**
 * Asymmetrical editorial grid:
 * - ForUnair takes the wide left column
 * - KontrakPaham sits narrower, pushed lower
 * - GriyaLapor runs full width as a horizontal card
 *
 * The grid carries the `hub-grid-feature` hook so the
 * hover-neighborhood :has() rule can dim sibling cards when one is
 * the focused subject.
 */
export function FeaturedProducts({
  products,
  label,
  sub,
  visitAria,
  copyAria,
  copiedMessage,
  deepLinkAria,
  deepLinkCopied,
  statusBadge,
  statLabels,
}: FeaturedProductsProps) {
  const [forUnair, kontrakPaham, griyaLapor] = products;

  return (
    <section aria-labelledby="featured-heading" className="border-t border-ink/10">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 sm:mb-14">
            <div>
              <p
                id="featured-heading"
                className="flex items-center gap-3 text-[0.7rem] font-semibold tracking-[0.22em] text-action uppercase sm:text-xs"
              >
                <span
                  aria-hidden="true"
                  className="hub-idx-num font-display text-base font-medium italic tracking-[0] text-ink/30 normal-case"
                >
                  01
                </span>
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-2 rotate-45 bg-action"
                />
                {label}
              </p>
              <p className="mt-3 text-balance font-display text-[clamp(1.35rem,3vw,1.8rem)] font-medium tracking-tight text-ink italic">
                {sub}
              </p>
            </div>
            <p className="flex items-center gap-2 text-sm text-ink/45">
              <span
                aria-hidden="true"
                className="relative flex h-2 w-2"
              >
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/50 [animation-duration:2.4s]"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600"></span>
              </span>
              {statusBadge}
            </p>
          </div>
        </Reveal>

        <div className="hub-grid-feature grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-7">
          <Reveal className="md:col-span-7">
            <FeaturedProductCard
              product={forUnair}
              visitAria={visitAria(forUnair.name, forUnair.domain)}
              copyAria={copyAria(forUnair.name)}
              copiedMessage={copiedMessage}
              deepLinkAria={deepLinkAria(forUnair.name)}
              deepLinkCopied={deepLinkCopied}
              statusBadge={statusBadge}
              statLabels={statLabels}
            />
          </Reveal>

          <Reveal className="md:col-span-5 md:mt-16" delay={90}>
            <FeaturedProductCard
              product={kontrakPaham}
              visitAria={visitAria(kontrakPaham.name, kontrakPaham.domain)}
              copyAria={copyAria(kontrakPaham.name)}
              copiedMessage={copiedMessage}
              deepLinkAria={deepLinkAria(kontrakPaham.name)}
              deepLinkCopied={deepLinkCopied}
              statusBadge={statusBadge}
              statLabels={statLabels}
            />
          </Reveal>

          <Reveal className="md:col-span-12" delay={140}>
            <FeaturedProductCard
              product={griyaLapor}
              visitAria={visitAria(griyaLapor.name, griyaLapor.domain)}
              copyAria={copyAria(griyaLapor.name)}
              copiedMessage={copiedMessage}
              deepLinkAria={deepLinkAria(griyaLapor.name)}
              deepLinkCopied={deepLinkCopied}
              statusBadge={statusBadge}
              statLabels={statLabels}
              variant="wide"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
