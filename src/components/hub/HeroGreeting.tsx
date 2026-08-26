"use client";

import { useEffect, useState } from "react";
import { Sunrise, Sun, Sunset, Moon } from "lucide-react";

export type GreetingBucket = "morning" | "midday" | "afternoon" | "evening";

const BUCKET_ICONS: Record<GreetingBucket, typeof Sun> = {
  morning: Sunrise,
  midday: Sun,
  afternoon: Sunset,
  evening: Moon,
};

interface HeroGreetingProps {
  labels: Record<GreetingBucket, string>;
  fromPlace: string;
}

/* WIB (Asia/Jakarta) hour → greeting bucket. Indonesian splits the day
   into four parts; English folds the middle two into "afternoon". */
function bucketForHour(hour: number): GreetingBucket {
  if (hour >= 5 && hour <= 10) return "morning";
  if (hour >= 11 && hour <= 14) return "midday";
  if (hour >= 15 && hour <= 17) return "afternoon";
  return "evening";
}

function currentWibBucket(): GreetingBucket | null {
  try {
    const formatted = new Intl.DateTimeFormat("en", {
      hour: "numeric",
      hourCycle: "h23",
      timeZone: "Asia/Jakarta",
    }).format(new Date());
    const hour = Number(formatted);
    if (!Number.isFinite(hour)) return null;
    return bucketForHour(hour % 24);
  } catch {
    return null; // no timezone support: the greeting stays hidden
  }
}

/**
 * A time-aware sign-off under the hero side note, like the closing line
 * of a letter: "Selamat malam · dari Surabaya". The bucket comes from
 * the real clock in Asia/Jakarta (WIB), so it is always factual and
 * pairs with the live WIB clock in the footer.
 *
 * The server renders an empty reserved line (the greeting depends on
 * the visitor's clock), so nothing shifts when the text lands after
 * hydration. Re-checked once a minute so a tab left open stays correct;
 * setState with an unchanged bucket is a no-op. Appears instantly, no
 * animation: this sits above the fold and the first paint stays quiet.
 */
export function HeroGreeting({ labels, fromPlace }: HeroGreetingProps) {
  const [bucket, setBucket] = useState<GreetingBucket | null>(null);

  useEffect(() => {
    const compute = () => setBucket(currentWibBucket());
    compute();
    const timer = window.setInterval(compute, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  if (!bucket) {
    /* Reserved, visually empty line: keeps the card height identical
       before and after hydration (no layout shift). */
    return (
      <p
        aria-hidden="true"
        className="mt-4 min-h-[1.4rem] border-t border-ink/10 pt-3.5"
      />
    );
  }

  const Icon = BUCKET_ICONS[bucket];

  return (
    <p className="mt-4 flex min-h-[1.4rem] items-center gap-2 border-t border-ink/10 pt-3.5 text-[0.85rem] text-ink/70">
      <Icon
        size={14}
        strokeWidth={1.75}
        aria-hidden="true"
        className="shrink-0 text-action/80"
      />
      <span className="font-display italic tracking-[-0.01em] text-ink/80">
        {labels[bucket]}
      </span>
      <span aria-hidden="true" className="text-ink/35">
        ·
      </span>
      <span>{fromPlace}</span>
    </p>
  );
}
