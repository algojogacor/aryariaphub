"use client";

import { GraduationCap, Scale, Receipt, Shield } from "lucide-react";
import type { ProductMeta } from "@/lib/i18n";

const glyphs = {
  "graduation-cap": GraduationCap,
  scale: Scale,
  receipt: Receipt,
  shield: Shield,
} as const;

interface ProductGlyphProps {
  glyph: ProductMeta["glyph"];
  accent: ProductMeta["accent"];
}

/**
 * Per-product glyph badge. A small rounded-lg tile carrying a Lucide icon
 * in the card's accent color. Featured cards only: their extra weight
 * over the secondary row comes partly from this lockup.
 */
export function ProductGlyph({ glyph, accent }: ProductGlyphProps) {
  const Icon = glyphs[glyph];
  const tone =
    accent === "action"
      ? "text-action group-hover:border-action/45"
      : "text-interactive group-hover:border-interactive/60";

  return (
    <span
      aria-hidden="true"
      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-ink/10 bg-base transition-all duration-300 group-hover:-translate-y-0.5 group-hover:-rotate-3 ${tone}`}
    >
      <Icon size={20} strokeWidth={1.75} />
    </span>
  );
}
