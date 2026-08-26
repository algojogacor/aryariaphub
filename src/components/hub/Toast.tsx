"use client";

import { useEffect, useState } from "react";
import { Check } from "lucide-react";

export const TOAST_EVENT = "hub-toast";

/** Fire a toast from anywhere: dispatch(new CustomEvent(TOAST_EVENT, { detail })) */
export function toast(message: string) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(TOAST_EVENT, { detail: message }));
  }
}

interface ToastItem {
  id: number;
  message: string;
}

let toastId = 0;

/**
 * Minimal toast host. Listens for `hub-toast` custom events and shows a
 * short confirmation near the bottom of the screen. No third-party library:
 * one fixed element, polite announcements for screen readers, dismisses
 * itself after a couple of seconds.
 */
export function ToastHost() {
  const [items, setItems] = useState<ToastItem[]>([]);

  useEffect(() => {
    function handle(event: Event) {
      const message = (event as CustomEvent<string>).detail;
      if (!message) return;
      const id = ++toastId;
      setItems((prev) => [...prev.slice(-1), { id, message }]);
      window.setTimeout(() => {
        setItems((prev) => prev.filter((item) => item.id !== id));
      }, 2400);
    }

    window.addEventListener(TOAST_EVENT, handle);
    return () => window.removeEventListener(TOAST_EVENT, handle);
  }, []);

  if (items.length === 0) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-24 z-[60] flex flex-col items-center gap-2 px-4 sm:bottom-8"
    >
      {items.map((item) => (
        <div
          key={item.id}
          className="toast-in relative flex items-center gap-2.5 overflow-hidden rounded-lg bg-ink px-4 py-2.5 text-sm font-medium text-base shadow-[0_10px_30px_-10px_rgb(26_26_26/0.5)]"
        >
          <Check size={15} strokeWidth={2.5} aria-hidden="true" className="text-interactive" />
          <span>{item.message}</span>
          {/* Lifetime bar: drains over the same 2.4s the toast stays */}
          <span
            aria-hidden="true"
            className="toast-drain absolute inset-x-0 bottom-0 h-0.5 bg-interactive/80"
          />
        </div>
      ))}
    </div>
  );
}
