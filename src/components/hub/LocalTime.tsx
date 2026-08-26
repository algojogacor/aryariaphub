"use client";

import { useEffect, useRef } from "react";

/**
 * Live local time in Surabaya (Asia/Jakarta, WIB).
 * Updates by writing textContent directly from an interval: no React
 * state involved, so no re-renders and no hydration mismatch. The
 * server renders a neutral placeholder that is replaced on mount.
 */
export function LocalTime() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let formatter: Intl.DateTimeFormat;
    try {
      formatter = new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Asia/Jakarta",
      });
    } catch {
      return; // no timezone support: keep the placeholder
    }

    const tick = () => {
      el.textContent = formatter.format(new Date());
    };

    tick();
    const timer = window.setInterval(tick, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span
      ref={ref}
      suppressHydrationWarning
      title="Surabaya, WIB (UTC+7)"
      className="tabular-nums"
    >
      --:--
    </span>
  );
}
