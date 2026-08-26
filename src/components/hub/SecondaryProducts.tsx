"use client";

import { ArrowUpRight } from "lucide-react";
import type { ProductMeta } from "@/lib/i18n";
import { Reveal } from "./Reveal";
import { CopyButton } from "./CopyButton";
import { DeepLinkButton } from "./DeepLinkButton";
import type { LocalizedProduct } from "./FeaturedProducts";

interface SecondaryProductsProps {
  products: LocalizedProduct[];
  label: string;
  sub: string;
  visitAria: (name: string, domain: string) => string;
  copyAria: (name: string) => string;
  copiedMessage: string;
  deepLinkAria: (name: string) => string;
  deepLinkCopied: string;
}

/**
 * Secondary products: deliberately lighter than the featured grid.
 * A compact single row, no card background, hairline borders only.
 */
export function SecondaryProducts({
  products,
  label,
  sub,
  visitAria,
  copyAria,
  copiedMessage,
  deepLinkAria,
  deepLinkCopied,
}: SecondaryProductsProps) {
  return (
    <section aria-labelledby="secondary-heading" className="border-t border-ink/10">
      <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <Reveal>
          <div className="mb-8 sm:mb-10">
            <p
              id="secondary-heading"
              className="flex items-center gap-3 text-[0.7rem] font-semibold tracking-[0.22em] text-ink/45 uppercase sm:text-xs"
            >
              <span
                aria-hidden="true"
                className="hub-idx-num font-display text-base font-medium italic tracking-[0] text-ink/30 normal-case"
              >
                02
              </span>
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 rotate-45 bg-ink/30"
              />
              {label}
            </p>
            <p className="mt-3 text-[0.95rem] text-ink/55">{sub}</p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <ul className="flex flex-col gap-3">
            {products.map((product: ProductMeta & { desc: string }) => (
              <li key={product.id}>
                <article id={product.id} className="card-lift group relative flex scroll-mt-24 flex-col gap-3 rounded-lg border border-ink/10 bg-base p-5 transition-colors duration-200 hover:border-ink/25 sm:flex-row sm:items-center sm:gap-6 sm:p-6">
                  <span className="flex shrink-0 items-center gap-3 sm:w-52">
                    <span
                      aria-hidden="true"
                      className="inline-block h-1 w-7 rounded-full bg-interactive transition-all duration-500 ease-out group-hover:w-11"
                    />
                    <span className="hub-idx-num font-display text-base font-medium text-ink/40 italic transition-colors duration-500 group-hover:text-ink/65">
                      {product.index}
                    </span>
                    <h3 className="font-display text-[1.15rem] font-semibold tracking-tight text-ink">
                      {product.name}
                    </h3>
                  </span>

                  <p className="min-w-0 flex-1 text-pretty text-[0.9rem] leading-relaxed text-ink/70">
                    {product.desc}
                  </p>

                  <span className="flex shrink-0 flex-wrap items-center justify-end gap-2 sm:flex-col sm:items-end sm:gap-2">
                    <span className="rounded-lg border border-ink/10 bg-surface px-2.5 py-1 text-xs font-medium tracking-[0.02em] whitespace-nowrap text-ink/55 transition-colors duration-200 group-hover:border-ink/20 group-hover:text-ink/75">
                      {product.tags}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[0.85rem] font-semibold text-ink/70">
                      <span className="border-b-2 border-interactive pb-0.5 transition-colors duration-200 group-hover:border-action">
                        {product.domain}
                      </span>
                      <ArrowUpRight
                        size={14}
                        strokeWidth={2}
                        aria-hidden="true"
                        className="text-interactive transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-action"
                      />
                    </span>
                    {/* Sits above the stretched anchor: a positioned sibling,
                        never a button nested inside a link. Two siblings:
                        deep-link copy + URL copy. */}
                    <span className="flex items-center gap-2">
                      <DeepLinkButton
                        anchorId={product.id}
                        ariaLabel={deepLinkAria(product.name)}
                        successMessage={deepLinkCopied}
                      />
                      <CopyButton
                        value={product.url}
                        ariaLabel={copyAria(product.name)}
                        successMessage={copiedMessage}
                      />
                    </span>
                  </span>

                  {/* Stretched link: whole row navigates, new tab */}
                  <a
                    href={product.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={visitAria(product.name, product.domain)}
                    className="absolute inset-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-action"
                  />
                </article>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
